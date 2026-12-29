// CyberTeaches Family Edition: the parent's account, the yearly Family plan and child profiles.
// Loaded by the Family Edition course pages (built by tools/family/build-rover.js) INSTEAD of academy/cloud.js, and by the
// parent page academy/family/index.html.
//
// How it works (Kevin 2026-12-28):
//  - A parent signs in (Google or email + password) and pays for the Family plan ($79 a year) with Stripe. The payment is
//    what tells us a real adult owns the account (we never open accounts for unverified people).
//  - The parent adds up to 4 children as profiles: a nickname and a picture only. Children never get their own login,
//    email or class, so no child personal information is collected.
//  - families/{uid}: {email, kids:[{id, name, pic}], plan:{status, until, ...}}. Only Cloud Functions write plan.
//  - families/{uid}/kids/{kidId}: {name, progress, bonus, programs, stars, solved, updatedAt}: one child's Rover progress.
//  - On this device the chosen child is kept in localStorage ctfam:kid. Each child's game data is kept under its own
//    prefix (window.FAM_PREFIX), so brothers and sisters on one computer never mix stars.
//  - For the game page, window.Cloud looks like academy/cloud.js with no class: Cloud.user is the chosen child (only while
//    the plan is active), Cloud.profile is that child's saved progress, and Cloud.save writes it back.
//
// Family Dashboard (Kevin 2026-12-29), free while testing:
//  - The parent registers the family (families/{uid}.access: name, how many children, grades, state, note). Kevin
//    approves on the Admin panel and sets access.maxKids (how many child logins). Families never get teacher access.
//  - The parent makes a username and password for each child (functions/family-kids.js). A child signs in with the
//    family code + username + password and sees the courses the parent assigned. Child accounts carry the claims
//    {fam, kid}, so they can only read and save families/{fam}/kids/{kid}.
//  - The parent assigns courses (kids/{kid}.courses, for now 'aiolympiad') and sees progress saved by the course pages
//    through academy/family/track.js (kids/{kid}.cp.<course>.u<unit>). Every self-study course can join this way.
//  - localStorage ctfam:who = {fam, kid} tells the course pages which child is learning on this device.
(function(){
  const MAX_KIDS = 6;   // Rover plan: 4 children; approved families: up to the number Kevin allows (at most 6)
  const FAMILY_DOMAIN = '@family.cyberteaches.com';   // same as functions/family-kids.js
  const whoKey = 'ctfam:who';
  const PICS = ['🦊','🐼','🐯','🐸','🐙','🦄','🐧','🦖','🐝','🚀','⭐','🤖'];
  let emu = false; try { emu = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !!localStorage.getItem('ctfam:emu') } catch(e){}
  const CF = emu ? 'http://127.0.0.1:5001/cyberteaches-c7316/us-central1/' : 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/';
  const kidKey = 'ctfam:kid';
  let kidId = ''; try { kidId = localStorage.getItem(kidKey) || '' } catch(e){}
  if(!/^[a-z0-9]{6,20}$/.test(kidId)) kidId = '';
  window.FAM_PREFIX = 'ctfam:' + (kidId || 'guest') + ':';

  const listeners = [], famListeners = [];
  const Fam = window.Family = {
    MAX_KIDS, PICS, kidId, ready:false, parent:null, doc:null, error:null,
    onChange(fn){ famListeners.push(fn); fn(Fam) },
    active(doc){ const p = (doc || Fam.doc || {}).plan || {}; const until = p.until && (p.until.toMillis ? p.until.toMillis() : p.until.seconds != null ? p.until.seconds * 1000 : +new Date(p.until));
      return (p.status === 'active' || p.status === 'trialing' || p.status === 'past_due') && (!until || until > Date.now() - 3 * 864e5) },
    kids(){ return ((Fam.doc || {}).kids || []).slice(0, MAX_KIDS) },
    access(){ return (Fam.doc || {}).access || null },
    loginOf(id){ return ((Fam.doc || {}).logins || {})[id] || null },   // {login, uid}, written only by functions/family-kids.js
    loginCount(){ return Object.keys((Fam.doc || {}).logins || {}).length },
    approved(){ const a = Fam.access(); return !!a && a.status === 'approved' },
    // Child logins allowed (0 until approved) and child profiles allowed.
    maxLogins(){ const a = Fam.access(); return Fam.approved() ? Math.max(1, Math.min(MAX_KIDS, Number(a.maxKids || a.kids) || 1)) : 0 },
    maxKids(){ return Math.max(4, Fam.maxLogins()) },
    child:null,   // when a child is signed in: {fam, kid, name, pic, data}
    isChildLogin: u => !!(u && u.email && u.email.endsWith(FAMILY_DOMAIN)),
    setWho(kid){ try { if(kid && Fam.parent){ localStorage.setItem(whoKey, JSON.stringify({fam: Fam.child ? Fam.child.fam : Fam.parent.uid, kid})) } else localStorage.removeItem(whoKey) } catch(e){} },
    kid(){ if(Fam.child) return {id: Fam.child.kid, name: Fam.child.name, pic: Fam.child.pic}; return Fam.kids().find(k => k.id === kidId) || null },
    // Rover Family Edition opens for a family with an active plan OR an approved (free) family registration (Kevin 2026-12-29).
    roverOpen(){ return !!Fam.child || Fam.active() || Fam.approved() },
    // One child's Rover progress from their kids/{kid} doc: cp.rover (saved since 2026-12-29, also by child logins, whose rules
    // allow only cp) merged with the older top-level fields (the best stars of both).
    roverOf(d){ d = d || {}; const r = (d.cp && d.cp.rover) || {}, progress = {...(d.progress || {})};
      Object.entries(r.progress || {}).forEach(([n, v]) => { if(+v > (+progress[n] || 0)) progress[n] = +v });
      const vals = Object.values(progress).map(Number).filter(v => v > 0);
      return {progress, bonus: {...(d.bonus || {}), ...(r.bonus || {})}, programs: d.programs || '{}', stars: vals.reduce((a, b) => a + b, 0), solved: vals.length} },
    pick(id){ try { if(id) localStorage.setItem(kidKey, id); else localStorage.removeItem(kidKey) } catch(e){} },
  };
  const Cloud = window.Cloud = {
    enabled:true, ready:false, user:null, profile:null, error:null, db:null, family:true,
    onChange(fn){ listeners.push(fn); fn(Cloud) },
    isStudentLogin:() => false, isAdmin:() => false,
    signIn(){ location.href = '/academy/family/?signin=1&back=' + encodeURIComponent(location.pathname + location.hash) },
    signInStudent(){ return Promise.reject(new Error('Family accounts sign in on the parent page.')) },
    signOut(){ return auth ? auth.signOut() : Promise.resolve() },
    findClass(){ return Promise.reject(new Error('Family Edition has no classes.')) },
    joinClass(){ return Promise.reject(new Error('Family Edition has no classes.')) },
    restGet(){ return Promise.reject(new Error('not available')) },
    restUpdate(){ return Promise.reject(new Error('not available')) },
    watchTeacherStatus(cb){ setTimeout(() => cb(null)); return () => {} },
    watchBoard(){ return () => {} },
    saveBoard(){ return Promise.resolve() },
    today(){ const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') },
  };
  const emit = () => { listeners.forEach(fn => { try { fn(Cloud) } catch(e){ console.error(e) } }); famListeners.forEach(fn => { try { fn(Fam) } catch(e){ console.error(e) } }) };

  // Save one child's progress (debounced by the page) and a small summary the parent page shows.
  // Saved in kids/{kid}.cp.rover, which a child login may write too; the parent's device also keeps the programs.
  Cloud.save = async ({progress, bonus, programs}) => {
    if(!Cloud.user || !db) return;
    const t = Fam.child ? {fam: Fam.child.fam, kid: Fam.child.kid} : Fam.parent && kidId ? {fam: Fam.parent.uid, kid: kidId} : null; if(!t) return;
    const vals = Object.values(progress || {}).map(Number).filter(v => v > 0);
    const rover = {progress: progress || {}, bonus: bonus || {}, stars: vals.reduce((a, b) => a + b, 0), solved: vals.length, at: Date.now()};
    const data = {cp: {rover}, updatedAt: firebase.firestore.FieldValue.serverTimestamp()};
    if(!Fam.child) data.programs = String(programs || '{}').slice(0, 300000);
    await db.collection('families').doc(t.fam).collection('kids').doc(t.kid).set(data, {merge: true});
    Cloud.profile = {...Cloud.profile, progress: rover.progress, bonus: rover.bonus, programs: String(programs || '{}')};
  };

  // Parent page helpers
  Fam.saveKids = async kids => {
    kids = kids.slice(0, Fam.maxKids()).map(k => ({id: k.id, name: String(k.name || '').trim().slice(0, 20), pic: PICS.includes(k.pic) ? k.pic : PICS[0],
}));
    await db.collection('families').doc(Fam.parent.uid).set({kids, email: Fam.parent.email || ''}, {merge: true});
    Fam.doc = {...(Fam.doc || {}), kids}; emit();
  };
  Fam.newKidId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  Fam.kidProgress = async id => { const s = await db.collection('families').doc(Fam.parent.uid).collection('kids').doc(id).get(); return s.exists ? s.data() : null };
  // Family Dashboard
  Fam.register = async a => {
    const access = {status: 'pending', agree: true, requestedAt: firebase.firestore.FieldValue.serverTimestamp(),
      name: String(a.name || '').trim().slice(0, 80), kids: Math.max(1, Math.min(4, parseInt(a.kids, 10) || 1)),
      grades: (a.grades || []).slice(0, 14).map(String), state: String(a.state || '').slice(0, 40), interests: (a.interests || []).slice(0, 20).map(x => String(x).slice(0, 30)), note: String(a.note || '').trim().slice(0, 1000)};
    await db.collection('families').doc(Fam.parent.uid).set({access, email: Fam.parent.email || '', ...(Fam.doc && Fam.doc.kids ? {} : {kids: []})}, {merge: true});
  };
  Fam.saveKidDoc = (id, data) => db.collection('families').doc(Fam.parent.uid).collection('kids').doc(id).set(data, {merge: true});
  Fam.assign = (id, courses) => Fam.saveKidDoc(id, {courses: courses.slice(0, 20)});
  // Automatic approval (functions/family-kids.js): approved once the email is confirmed.
  Fam.autoApprove = async () => { if(Fam.parent && !Fam.parent.emailVerified){ await Fam.parent.reload().catch(() => {}); Fam.parent = auth.currentUser }
    await Fam.parent.getIdToken(true); return Fam.call('familyKid', {action: 'approve'}) };
  // The confirmation link comes from CyberTeaches' own mailer (Firebase's default email went to spam). If that function
  // isn't deployed yet (404), fall back to Firebase's email. A "wait a minute" answer is shown to the parent.
  Fam.sendVerify = async () => {
    try { return await Fam.call('familyKid', {action: 'verify'}) }
    catch(e){ if(/wait a minute|several emails|register your family/i.test(e.message)) throw e;
      return Fam.parent.sendEmailVerification({url: location.origin + '/academy/family/'}) }
  };
  Fam.makeLogin = (kidId, username, password) => Fam.call('familyKid', {action: 'create', kidId, username, password});
  Fam.resetLogin = (kidId, password) => Fam.call('familyKid', {action: 'reset', kidId, password});
  Fam.removeLogin = kidId => Fam.call('familyKid', {action: 'remove', kidId});
  Fam.signInChild = (code, username, password) => auth.signInWithEmailAndPassword((String(username).trim() + '.' + String(code).trim() + FAMILY_DOMAIN).toLowerCase(), password);
  Fam.newPassword = () => { const w = ['rocket','planet','comet','tiger','maple','river','pixel','cactus','falcon','robot','lemon','orbit','panda','delta','nova','cobalt'];
    return w[Math.floor(Math.random() * w.length)] + (10 + Math.floor(Math.random() * 90)) };
  Fam.deleteKid = async id => {
    if(Fam.loginOf(id)) await Fam.removeLogin(id); await db.collection('families').doc(Fam.parent.uid).collection('kids').doc(id).delete().catch(() => {}); await Fam.saveKids(Fam.kids().filter(k => k.id !== id)) };
  // Stripe: the Cloud Function makes a Checkout (or billing portal) session and we go there.
  Fam.call = async (name, body = {}) => {
    const idToken = await Fam.parent.getIdToken();
    const r = await fetch(CF + name, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...body, idToken})});
    const j = await r.json().catch(() => ({}));
    if(!r.ok || j.error) throw new Error(j.error || 'That did not work. Please try again.');
    return j;
  };
  Fam.checkout = async () => { const j = await Fam.call('familyCheckout', {back: location.origin + '/academy/family/'}); location.href = j.url };
  Fam.portal = async () => { const j = await Fam.call('familyPortal', {back: location.origin + '/academy/family/'}); location.href = j.url };
  Fam.signInGoogle = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  Fam.signInEmail = (email, pass) => auth.signInWithEmailAndPassword(email, pass);
  Fam.signUpEmail = (email, pass) => auth.createUserWithEmailAndPassword(email, pass);
  Fam.resetPassword = email => auth.sendPasswordResetEmail(email);
  Fam.signOut = () => { Fam.pick(''); Fam.setWho(''); return auth.signOut() };

  let auth, db, stopDoc = null;
  function start(){
    const cfg = window.FIREBASE_CONFIG; if(!cfg){ Cloud.enabled = false; Cloud.ready = Fam.ready = true; emit(); return }
    const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const load = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s) });
    load(SDK + 'firebase-app-compat.js')
      .then(() => Promise.all([load(SDK + 'firebase-auth-compat.js'), load(SDK + 'firebase-firestore-compat.js')]))
      .then(() => {
        if(!firebase.apps.length) firebase.initializeApp(cfg);
        auth = firebase.auth(); db = firebase.firestore();
        // Same school-filter-safe settings as academy/cloud.js
        db.settings({experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true});
        // Local testing only: localStorage ctfam:emu = 1 on localhost uses the Firebase emulators (auth 9099, firestore 8181).
        if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('ctfam:emu')){ auth.useEmulator('http://127.0.0.1:9099'); db.useEmulator('127.0.0.1', 8181) }
        Fam.db = db;
        auth.onAuthStateChanged(u => {
          if(stopDoc){ stopDoc(); stopDoc = null }
          Fam.parent = u || null; Fam.doc = null; Fam.child = null; Cloud.user = null; Cloud.profile = null;
          if(!u){ Cloud.ready = Fam.ready = true; emit(); return }
          if(Fam.isChildLogin(u)){
            // A child signed in: only their own progress doc (and Rover Family Edition as that child).
            u.getIdTokenResult().then(t => {
              const fam = t.claims.fam, kid = t.claims.kid;
              if(!fam || !kid){ Fam.error = new Error('This login is not set up yet. Ask your parent to make it again.'); Cloud.ready = Fam.ready = true; emit(); return }
              try { localStorage.setItem(whoKey, JSON.stringify({fam, kid})) } catch(e){}
              stopDoc = db.collection('families').doc(fam).collection('kids').doc(kid).onSnapshot(s => {
                const d = s.exists ? s.data() : {};
                Fam.child = {fam, kid, name: d.name || u.displayName || 'Student', pic: d.pic || '⭐', data: d};
                // Rover Family Edition: the child plays as themself (stars kept under their own prefix on this device).
                if(!Cloud.user){
                  if(kidId !== kid && document.querySelector('script[src*="/family/rover/levels.js"]')){ Fam.pick(kid); location.reload(); return }
                  Fam.pick(kid); const r = Fam.roverOf(d);
                  Cloud.profile = {progress: r.progress, bonus: r.bonus, programs: '{}'};
                  Cloud.user = {uid: fam + '_' + kid, displayName: Fam.child.name, email: '', pic: Fam.child.pic, family: true};
                }
                Cloud.ready = Fam.ready = true; emit();
              }, e => { console.error(e); Fam.error = e; Cloud.ready = Fam.ready = true; emit() });
            }).catch(e => { console.error(e); Fam.error = e; Cloud.ready = Fam.ready = true; emit() });
            return;
          }
          stopDoc = db.collection('families').doc(u.uid).onSnapshot(async s => {
            Fam.doc = s.exists ? s.data() : {kids: []};
            const k = Fam.kid();
            if(k && (Fam.active() || Fam.approved())){
              if(!Cloud.user || Cloud.user.uid !== u.uid + '_' + k.id){
                let p = null; try { p = await Fam.kidProgress(k.id) } catch(e){ console.error(e) }
                const r = Fam.roverOf(p);
                Cloud.profile = {progress: r.progress, bonus: r.bonus, programs: r.programs};
                Cloud.user = {uid: u.uid + '_' + k.id, displayName: k.name, email: '', pic: k.pic, family: true};
              }
            } else { Cloud.user = null; Cloud.profile = null }
            Cloud.ready = Fam.ready = true; emit();
          }, e => { console.error(e); Fam.error = e; Cloud.ready = Fam.ready = true; emit() });
        });
      })
      .catch(e => { console.error('Family sign-in could not load', e); Cloud.error = e; Cloud.ready = Fam.ready = true; emit() });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start);
})();
