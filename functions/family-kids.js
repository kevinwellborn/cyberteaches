// Family Dashboard (Kevin 2026-12-29): approved families make a username and password for each child.
//  - A parent registers on /academy/family/ (families/{uid}.access = {status:'pending', name, kids, ...}).
//  - Approval (Kevin 2026-12-29: automatic): action 'approve' approves a pending family as soon as the parent's email is
//    confirmed (Google sign-in, or the link we email) and they asked for at most AUTO_MAX_KIDS children. Bigger families
//    wait for Kevin on the Admin panel (it could be a class avoiding the teacher check). Kevin can change access.maxKids
//    or reject a family there any time. Families never get teacher access, classes or answer keys.
//  - The parent then makes a login for each child here. No child email: behind the scenes each login is a Firebase
//    email/password account with a made-up address, username.FAMILYCODE@family.cyberteaches.com, that never gets mail.
//    The password is never stored; the parent sees it once.
//  - families/{uid}.logins = {kidId: {login, uid}} is written only here (the parent's page never writes it), so a
//    parent editing nicknames can't lose a login.
//  - Each child account carries custom claims {fam: parentUid, kid: kidId}, which firestore.rules use so the child can
//    read and save only their own progress (families/{parentUid}/kids/{kidId}).
//  - Action 'verify' (Dec 29): emails the parent's confirmation link through the CyberTeaches mailer (Kevin's Gmail,
//    "CyberTeaches"), because Firebase's own email ("Verify your email for project-...") went to spam in testing.
//    Limited: one email a minute, VERIFY_PER_DAY a day (families/{uid}.verifySent, written only here).
// Called by academy/family/family.js (Family.makeLogin, Family.resetLogin, Family.removeLogin, Family.sendVerify).
const FAMILY_DOMAIN = '@family.cyberteaches.com';   // same as FAMILY_DOMAIN in academy/family/family.js
const MAX_KIDS = 6;
const AUTO_MAX_KIDS = 4;                              // Kevin 2026-12-29: at most 4 children per family (the form offers 1 to 4); Kevin can raise one family to 6 on the Admin panel
const FAMILY_URL = 'https://cyberteaches.com/academy/family/';
const FREE_UNTIL = '2027-06-30';                      // free access end shown to parents (nothing locks or charges yet); same as FAMILY_FREE_UNTIL in academy/teacher.html                                   // the most children one family can have (Kevin can set 1 to 6)
const VERIFY_GAP_MS = 60 * 1000, VERIFY_PER_DAY = 5;  // confirmation emails: at most one a minute, five a day
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I, so a child can read the code aloud

const loginEmail = (code, username) => (String(username) + '.' + String(code) + FAMILY_DOMAIN).toLowerCase();
const okUsername = u => typeof u === 'string' && /^[a-z0-9_]{3,20}$/.test(u);
const okPassword = p => typeof p === 'string' && p === p.trim() && p.length >= 6 && p.length <= 64;
const okKidId = k => typeof k === 'string' && /^[a-z0-9]{6,20}$/.test(k);
const newCode = () => Array.from({length: 6}, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
// How many child logins this family may make. 0 until Kevin approves.
function allowedKids(fam) {
  const a = (fam || {}).access || {};
  if (a.status !== 'approved') return 0;
  const n = Number(a.maxKids || a.kids || 1);
  return Math.max(1, Math.min(MAX_KIDS, Math.floor(n) || 1));
}
// Checks the request body. Returns {action, kidId, username, password} or {error}.
function parse(body) {
  const b = body || {}, action = String(b.action || '');
  if (action === 'approve' || action === 'verify') return {action};
  if (!['create', 'reset', 'remove'].includes(action)) return {error: 'bad action'};
  const kidId = String(b.kidId || '');
  if (!okKidId(kidId)) return {error: 'bad child'};
  const username = String(b.username || '').trim().toLowerCase();
  if (action === 'create' && !okUsername(username)) return {error: 'Usernames are 3 to 20 letters, numbers or _ (no spaces).'};
  if (action !== 'remove' && !okPassword(b.password)) return {error: 'Passwords are 6 to 64 characters, with no spaces at the start or end.'};
  return {action, kidId, username: action === 'create' ? username : undefined, password: action === 'remove' ? undefined : b.password};
}

// May this parent get another confirmation email now? sent = families/{uid}.verifySent {at (ms), day, n}.
function verifyAllowed(sent, now) {
  const s = sent || {}, day = new Date(now).toISOString().slice(0, 10);
  if (s.at && now - Number(s.at) < VERIFY_GAP_MS) return {ok: false, why: 'wait'};
  const n = s.day === day ? Number(s.n) || 0 : 0;
  if (n >= VERIFY_PER_DAY) return {ok: false, why: 'day'};
  return {ok: true, next: {at: now, day, n: n + 1}};
}

// deps: {getAuth, getFirestore, FieldValue, logger, cors, send, verifyNote}
function makeFamilyKids(deps) {
  const {getAuth, getFirestore, FieldValue, logger, cors, send, verifyNote} = deps;
  const fail = {error: 'That did not work. Please try again in a minute.'};

  // The family's sign-in code, made once. familyCodes/{code} -> {uid} keeps codes unique (only this file reads it).
  async function familyCode(db, uid, fam) {
    if (fam.code) return fam.code;
    for (let i = 0; i < 8; i++) {
      const code = newCode();
      try {
        await db.doc(`familyCodes/${code}`).create({uid, at: FieldValue.serverTimestamp()});
        await db.doc(`families/${uid}`).set({code}, {merge: true});
        return code;
      } catch (e) { if (e.code !== 6 && e.code !== 'already-exists' && !/already exists/i.test(String(e.message))) throw e; }
    }
    throw new Error('no free family code');
  }

  async function handle(req, res) {
    if (!cors(req, res, fail, 4000)) return;
    const p = parse(req.body);
    if (p.error) return res.status(400).json({error: p.error === 'bad action' || p.error === 'bad child' ? fail.error : p.error});
    let caller;
    try { caller = await getAuth().verifyIdToken(String((req.body || {}).idToken || '')); }
    catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
    if (caller.fam) return res.status(403).json({error: 'Only a parent can do this.'});
    const db = getFirestore(), famRef = db.doc(`families/${caller.uid}`);
    try {
      const fam = (await famRef.get()).data() || {};
      if (p.action === 'approve') {
        const a = fam.access || {};
        if (a.status === 'approved') return res.json({ok: true, status: 'approved'});
        if (a.status !== 'pending') return res.json({ok: true, status: a.status || 'none'});
        if (!caller.email_verified) return res.json({ok: true, status: 'pending', why: 'verify'});
        if ((Number(a.kids) || 1) > AUTO_MAX_KIDS) return res.json({ok: true, status: 'pending', why: 'review'});
        await famRef.update({'access.status': 'approved', 'access.maxKids': Math.max(1, Math.min(MAX_KIDS, Number(a.kids) || 1)),
          'access.until': FREE_UNTIL, 'access.auto': true, 'access.decidedAt': FieldValue.serverTimestamp()});
        return res.json({ok: true, status: 'approved'});
      }
      if (p.action === 'verify') {
        if (caller.email_verified) return res.json({ok: true, verified: true});
        const a = fam.access || {};
        if (!a.status) return res.status(400).json({error: 'Please register your family first.'});
        const email = String(caller.email || '');
        if (!email) return res.status(400).json(fail);
        const ok = verifyAllowed(fam.verifySent, Date.now());
        if (!ok.ok) return res.status(429).json({error: ok.why === 'wait' ? 'We just sent it. Please wait a minute, and check your spam or junk folder.' : 'We sent several emails today. Please check your spam or junk folder, or email us.'});
        await famRef.set({verifySent: ok.next}, {merge: true});
        const link = await getAuth().generateEmailVerificationLink(email, {url: FAMILY_URL});
        await send(email, verifyNote(link, a));
        return res.json({ok: true, sent: true});
      }
      const kids = Array.isArray(fam.kids) ? fam.kids : [];
      const kid = kids.find(k => k && k.id === p.kidId);
      if (!kid) return res.status(404).json({error: 'That child was not found. Reload the page and try again.'});
      const logins = fam.logins || {}, mine = logins[p.kidId] || null;

      if (p.action === 'create') {
        const max = allowedKids(fam);
        if (!max) return res.status(403).json({error: 'Child logins open once your family is approved.'});
        if (mine) return res.status(409).json({error: 'This child already has a login. Use New password instead.'});
        if (Object.keys(logins).length >= max) return res.status(403).json({error: `Your family can have ${max} child login${max === 1 ? '' : 's'}. Email us if you need more.`});
        const code = await familyCode(db, caller.uid, fam);
        let user;
        try { user = await getAuth().createUser({email: loginEmail(code, p.username), password: p.password, displayName: String(kid.name || 'Student').slice(0, 20)}); }
        catch (e) {
          if (e.code === 'auth/email-already-exists') return res.status(409).json({error: 'Your family already uses that username. Pick another one.'});
          throw e;
        }
        await getAuth().setCustomUserClaims(user.uid, {fam: caller.uid, kid: p.kidId});
        await famRef.set({logins: {[p.kidId]: {login: p.username, uid: user.uid}}}, {merge: true});
        await db.doc(`families/${caller.uid}/kids/${p.kidId}`).set({name: String(kid.name || '').slice(0, 20), pic: String(kid.pic || '').slice(0, 8)}, {merge: true});
        return res.json({ok: true, code, username: p.username});
      }

      // reset and remove: only this family's own child login
      let user = null;
      if (mine && mine.uid) { try { user = await getAuth().getUser(mine.uid); } catch (e) { if (e.code !== 'auth/user-not-found') throw e; } }
      const claims = (user && user.customClaims) || {};
      if (user && (claims.fam !== caller.uid || claims.kid !== p.kidId)) return res.status(403).json(fail);
      if (p.action === 'reset') {
        if (!user) return res.status(404).json({error: 'This child has no login yet.'});
        await getAuth().updateUser(user.uid, {password: p.password});
        return res.json({ok: true});
      }
      if (user) await getAuth().deleteUser(user.uid);
      await famRef.update({[`logins.${p.kidId}`]: FieldValue.delete()});
      return res.json({ok: true});
    } catch (e) {
      logger.error('familyKid failed', {action: p.action, err: String(e)});
      return res.status(503).json(fail);
    }
  }
  return {handle};
}

module.exports = {verifyAllowed, VERIFY_PER_DAY, AUTO_MAX_KIDS, FREE_UNTIL, makeFamilyKids, parse, allowedKids, loginEmail, okUsername, okPassword, FAMILY_DOMAIN, MAX_KIDS};
