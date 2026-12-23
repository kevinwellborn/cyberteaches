// Optional sign-in (Google, or a student login made by the teacher) and cloud progress (Firebase).
// Does nothing until firebase-config.js provides a config, so the site still works offline.
(function(){
  const cfg = window.FIREBASE_CONFIG;
  const listeners = [];
  const Cloud = window.Cloud = {
    enabled: !!cfg, ready: false, user: null, profile: null, error: null,
    onChange(fn){ listeners.push(fn); fn(Cloud) }
  };
  // Teacher redo for a quiz or study guide (classes/{code}.redo['{uid}_{key}']): '{tries}:{mode}' opens it again while the student's
  // saved tries still equal {tries}; 'a{time}:new' (the ↺ Reopen button, for a cell with no score) while the saved entry is older
  // than {time}. Either way it works once: the next turn-in raises tries and has a newer time.
  Cloud.redoMatch = (redo, r) => {
    if(redo == null || !r) return false;
    const t = String(redo).split(':')[0];
    if(t[0] !== 'a') return +t === r.tries;
    const at = r.at ? (r.at.toMillis ? r.at.toMillis() : r.at.seconds != null ? r.at.seconds * 1000 : +new Date(r.at)) : 0;
    return at < +t.slice(1);
  };
  if(!cfg) return;

  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const load = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s) });
  const classKey = uid => 'ct-class-' + uid;
  const rememberClass = (uid, p) => { try { localStorage.setItem(classKey(uid), JSON.stringify({classCode: p.classCode, className: p.className || p.classCode})) } catch(e){} };
  const recallClass = uid => { try { return JSON.parse(localStorage.getItem(classKey(uid))) || {} } catch(e){ return {} } };
  const emit = () => listeners.forEach(fn => { try { fn(Cloud) } catch(e){ console.error(e) } });
  let auth, db;

  load(SDK + 'firebase-app-compat.js')
    .then(() => Promise.all([load(SDK + 'firebase-auth-compat.js'), load(SDK + 'firebase-firestore-compat.js')]))
    .then(() => {
      firebase.initializeApp(cfg);
      auth = firebase.auth(); db = firebase.firestore();
      // School web filters (e.g. Cisco Umbrella) can hold back Firestore's streaming connection, so logins hang,
      // the class can't be read (students get asked to join again) and live lock changes never arrive.
      // Plain long polling gets through those filters.
      db.settings({experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true});
      Cloud.db = db;
      auth.onAuthStateChanged(async u => {
        Cloud.user = u; Cloud.profile = null; savedStars = savedProgs = null; clearTimeout(progTimer);
        if(u){
          // Retry a slow or dropped network before treating the student as not in a class.
          for(let i = 0; i < 3 && !Cloud.profile; i++){
            try { const snap = await db.collection('users').doc(u.uid).get(); Cloud.profile = snap.exists ? snap.data() : {} }
            catch(e){ console.error(e); if(i < 2) await new Promise(r => setTimeout(r, 1500 * (i + 1))) }
          }
          // Remember the class in this browser, so a student who already joined is never asked again
          // just because the network was too slow to read their account.
          Cloud.profileFailed = !Cloud.profile;
          if(Cloud.profile && Cloud.profile.classCode) rememberClass(u.uid, Cloud.profile);
          if(!Cloud.profile) Cloud.profile = {...recallClass(u.uid)};
          await classAI(u, Cloud.profile.classCode);
          if(!Cloud.profileFailed) syncReviews(u, Cloud.profile);   // in the background; the page doesn't wait
        } else classAI(null);
        Cloud.ready = true; emit();
      });
    })
    .catch(e => { console.error('Sign-in is unavailable', e); Cloud.enabled = false; Cloud.ready = true; emit() });

  // The teacher's "AI helpers" switch (classes/{code}.aiOff). A student in a class with AI turned off gets the flag
  // localStorage 'ct-ai-off', which assets/ai/ai.js and assets/help/chat.js read on every page, even pages without sign-in.
  async function classAI(u, code){
    let off = false;
    if(u && code && isStudentAcct(u)){
      try { const s = await db.collection('classes').doc(code).get(); off = !!(s.exists && s.data().aiOff) } catch(e){ console.error(e); return }
    }
    try { if(off) localStorage.setItem('ct-ai-off', code); else localStorage.removeItem('ct-ai-off') } catch(e){}
    document.documentElement.classList.toggle('ctai-off', off);
  }
  // The admin always sees the AI tools; anyone who joined a class (classCode on their account) follows that class.
  const isStudentAcct = u => !(u.email && u.email.toLowerCase() === ADMIN_EMAIL);
  Cloud.setClassAI = (code, off) => db.collection('classes').doc(code).update({aiOff: !!off});

  Cloud.signIn = async () => {
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({prompt: 'select_account'});
    try { await auth.signInWithPopup(p) }
    catch(e){
      if(e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return auth.signInWithRedirect(p);
      if(e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
      throw e;
    }
  };
  Cloud.signOut = () => auth.signOut();

  // Student logins: teachers make a username and password for each student, so no email or Google account is needed.
  // Behind the scenes each login is a Firebase email/password account with a made-up address that never receives mail.
  const STUDENT_DOMAIN = '@students.cyberteaches.com';
  const loginEmail = (code, username) => (username + '.' + code + STUDENT_DOMAIN).toLowerCase();
  Cloud.isStudentLogin = u => !!(u && u.email && u.email.endsWith(STUDENT_DOMAIN));
  Cloud.signInStudent = (code, username, password) =>
    auth.signInWithEmailAndPassword(loginEmail(code, username.trim()), password);

  // Plain HTTPS calls to Firestore's REST API. School filters that hold back the SDK's connection
  // let these ordinary requests through, so lesson locks and levels still save and arrive.
  // Security rules apply exactly as for the SDK.
  const toVal = v => v === null || v === undefined ? {nullValue: null}
    : typeof v === 'boolean' ? {booleanValue: v}
    : typeof v === 'number' ? (Number.isInteger(v) ? {integerValue: String(v)} : {doubleValue: v})
    : typeof v === 'string' ? {stringValue: v}
    : Array.isArray(v) ? {arrayValue: {values: v.map(toVal)}}
    : {mapValue: {fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toVal(x)]))}};
  const fromVal = v => 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? v.doubleValue
    : 'stringValue' in v ? v.stringValue : 'booleanValue' in v ? v.booleanValue
    : 'arrayValue' in v ? (v.arrayValue.values || []).map(fromVal)
    : 'mapValue' in v ? fromFields(v.mapValue.fields) : 'timestampValue' in v ? v.timestampValue : null;
  const fromFields = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, fromVal(v)]));
  const restBase = () => `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents`;
  const restCall = async (method, path, query, body) => {
    const token = await Cloud.user.getIdToken();
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(restBase() + (path[0] === ':' ? '' : '/') + path + (query ? '?' + query : ''), {method, signal: ctl.signal,
        headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
      const j = await r.json().catch(() => ({}));
      if(!r.ok) throw Object.assign(new Error((j.error && j.error.message) || ('HTTP ' + r.status)), {status: r.status});
      return j;
    } finally { clearTimeout(t) }
  };
  // Read one document: resolves to its data, or null when it doesn't exist.
  Cloud.restGet = (path) => restCall('GET', path).then(j => fromFields(j.fields)).catch(e => { if(e.status === 404) return null; throw e });
  // Change some fields of an existing document. fields: {'a': 1, 'map.key': 'x'}; a value of undefined deletes that field.
  Cloud.restUpdate = (path, fields) => {
    const quote = k => k.split('.').map(s => /^[A-Za-z_][A-Za-z_0-9]*$/.test(s) ? s : '`' + s.replace(/[`\\]/g, '\\$&') + '`').join('.');
    const body = {};
    Object.entries(fields).forEach(([k, v]) => { if(v === undefined) return; const parts = k.split('.'); let o = body;
      parts.slice(0, -1).forEach(p => { o[p] = o[p] || {}; o = o[p] }); o[parts[parts.length - 1]] = v });
    // A POST to :commit (like the SDK's own requests) rather than PATCH, which some web filters refuse.
    return restCall('POST', ':commit', '', {writes: [{
      update: {name: `projects/${cfg.projectId}/databases/(default)/documents/${path}`,
        fields: Object.fromEntries(Object.entries(body).map(([k, v]) => [k, toVal(v)]))},
      updateMask: {fieldPaths: Object.keys(fields).map(quote)},
      currentDocument: {exists: true}}]});
  };

  // Teacher accounts with an email and password, for teachers who don't use Google.
  Cloud.signInTeacher = (email, password) => auth.signInWithEmailAndPassword(email.trim(), password);
  Cloud.createTeacher = async (name, email, password) => {
    const cred = await auth.createUserWithEmailAndPassword(email.trim(), password);
    await cred.user.updateProfile({displayName: name});
    Cloud.user = auth.currentUser; emit();
  };
  Cloud.resetTeacherPassword = email => auth.sendPasswordResetEmail(email.trim());

  // Teacher access: Kevin (the admin) approves each teacher. teachers/{uid} holds the request and its status.
  const ADMIN_EMAIL = 'kevinwellborn714@gmail.com';
  Cloud.isAdmin = u => !!(u && u.email && u.email.toLowerCase() === ADMIN_EMAIL);
  Cloud.watchTeacherStatus = cb => db.collection('teachers').doc(Cloud.user.uid)
    .onSnapshot(s => cb(s.exists ? s.data() : null), e => { console.error(e); cb(null, e) });
  // notes = the optional "Anything else?" box (special requests, questions). Only sent when filled in.
  // role = 'teacher' or 'parent' (parent or homeschool family; website optional for them).
  // extra = {subject, grades, state} from the request form (what they teach, or their children's grades, and where).
  Cloud.requestTeacher = async (name, school, website, notes, role, extra) => {
    const d = {
      name: String(name).trim().slice(0, 60), school: String(school).trim().slice(0, 80), website: String(website || '').trim().slice(0, 120),
      email: Cloud.user.email || '', status: 'pending', requestedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const n = String(notes || '').trim().slice(0, 1000);
    if (n) d.notes = n;
    if (role === 'parent') d.role = 'parent';
    const x = extra || {};
    const subject = String(x.subject || '').trim().slice(0, 80), state = String(x.state || '').trim().slice(0, 40);
    const grades = Cloud.GRADES.filter(g => (x.grades || []).includes(g));
    if (subject) d.subject = subject;
    if (grades.length) d.grades = grades;
    if (state) d.state = state;
    const ref = db.collection('teachers').doc(Cloud.user.uid);
    try { return await ref.set(d) }
    catch (e) {
      // Older Firestore rules don't know these fields yet: send the request anyway, with them at the start of the note.
      if (e.code !== 'permission-denied' || !(d.role || d.subject || d.grades || d.state)) throw e;
      const tag = [d.role ? 'Parent / homeschool' : '', d.subject ? 'Subject: ' + d.subject : '',
        d.grades ? 'Grades: ' + Cloud.gradesText(d.grades) : '', d.state ? 'State: ' + d.state : ''].filter(Boolean).join(' | ');
      delete d.role; delete d.subject; delete d.grades; delete d.state;
      d.notes = ('[' + tag + '] ' + n).trim().slice(0, 1000);
      return ref.set(d);
    }
  };
  // Grades a teacher can pick on the request form (more than one), in order.
  Cloud.GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'Adult'];
  // ['6','7','8','10','Adult'] -> "6-8, 10, Adult" (K counts as the grade before 1).
  Cloud.gradesText = list => {
    const order = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    const idx = (list || []).map(g => order.indexOf(String(g))).filter(i => i >= 0).sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < idx.length; i++) {
      let j = i; while (j + 1 < idx.length && idx[j + 1] === idx[j] + 1) j++;
      out.push(j - i >= 2 ? order[idx[i]] + '-' + order[idx[j]] : j > i ? order[idx[i]] + ', ' + order[idx[j]] : order[idx[i]]);
      i = j;
    }
    if ((list || []).includes('Adult')) out.push('College / adult');
    return out.join(', ');
  };
  // US states (and DC, territories) for the request form, plus a choice for teachers outside the US.
  Cloud.US_STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida',
    'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
    'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina',
    'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah',
    'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming', 'American Samoa', 'Guam', 'Northern Mariana Islands', 'Puerto Rico',
    'U.S. Virgin Islands', 'Outside the US'];
  // School website typed on the request form: adds https:// when missing. Returns '' when it isn't a web address.
  Cloud.normalizeSite = v => {
    v = String(v || '').trim(); if(!v) return '';
    if(!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try { const u = new URL(v); return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname) ? u.href.slice(0, 120) : '' } catch(e) { return '' }
  };
  // Does the teacher's email domain belong to the school website? (lee@lausd.net matches lincoln.lausd.net, and the reverse.)
  Cloud.siteMatchesEmail = (site, email) => {
    let host = ''; try { host = new URL(site).hostname.toLowerCase().replace(/^www\./, '') } catch(e) { return false }
    const dom = String(email || '').toLowerCase().split('@')[1] || '';
    if(!host || !dom) return false;
    const base = h => h.split('.').slice(-2).join('.');   // lausd.net, or k12.ca.us style below
    const reg = h => /\.(k12\.[a-z]{2}\.us|[a-z]{2,3}\.[a-z]{2})$/.test(h) ? h.split('.').slice(-4).join('.') : base(h);
    return host === dom || host.endsWith('.' + dom) || dom.endsWith('.' + host) || reg(host) === reg(dom);
  };
  Cloud.watchTeachers = cb => db.collection('teachers')
    .onSnapshot(s => cb(s.docs.map(d => ({uid: d.id, ...d.data()}))), e => { console.error(e); cb([], e) });
  Cloud.setTeacherStatus = (uid, status) => db.collection('teachers').doc(uid).update({status, decidedAt: firebase.firestore.FieldValue.serverTimestamp()});
  Cloud.removeTeacher = uid => db.collection('teachers').doc(uid).delete();
  Cloud.getConfig = doc => db.collection('config').doc(doc).get().then(s => s.exists ? s.data() : null);
  Cloud.setConfig = (doc, data) => db.collection('config').doc(doc).set(data, {merge: true});

  const who = () => ({
    name: Cloud.user.displayName || (Cloud.isStudentLogin(Cloud.user) ? 'Student' : Cloud.user.email) || 'Student',
    email: Cloud.isStudentLogin(Cloud.user) ? '' : (Cloud.user.email || ''),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  // Saves to the student's own record, and copies stars to their class roster for the teacher.
  // The free Firebase plan allows 20,000 writes a day for the whole site, so: nothing is written when nothing
  // changed, the roster and leaderboard are written only when stars change, and program edits alone
  // (every block dragged) are saved to the student's record at most once a minute.
  let savedStars = null, savedProgs = null, progTimer = null, lastProgSave = 0;
  const starsKey = (progress, bonus) => JSON.stringify([progress || {}, bonus || {}]);
  Cloud.save = async ({progress, bonus, programs}, force) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, sk = starsKey(progress, bonus);
    if(savedStars === null && Cloud.profile){ savedStars = starsKey(Cloud.profile.progress, Cloud.profile.bonus); savedProgs = Cloud.profile.programs || '{}' }
    const starsChanged = force || sk !== savedStars, progsChanged = programs !== savedProgs;
    if(!starsChanged && !progsChanged) return;
    if(!starsChanged){
      const wait = 60000 - (Date.now() - lastProgSave);
      if(wait > 0){ clearTimeout(progTimer); progTimer = setTimeout(() => Cloud.save({progress, bonus, programs}).catch(e => console.error(e)), wait); return }
    }
    clearTimeout(progTimer); lastProgSave = Date.now();
    const base = who();
    await db.collection('users').doc(uid).set({...base, progress, bonus, programs}, {merge: true});
    savedProgs = programs;
    const code = Cloud.profile && Cloud.profile.classCode;
    if(starsChanged && code){
      await db.collection('classes').doc(code).collection('students').doc(uid).set({...base, progress, bonus}, {merge: true});
      await Cloud.saveBoard(code, progress, (Cloud.profile || {}).progress).catch(e => console.error('Could not update the leaderboard', e));
    }
    if(starsChanged) savedStars = sk;
    Cloud.profile = {...Cloud.profile, progress, bonus, programs};
  };

  // Python Quest progress: its own field (py), so the rover course's stars and leaderboard are unchanged.
  // Written only when a level gets more stars (at most a few writes per level), never while typing.
  Cloud.savePy = async ({stars, code, points, pointsBefore}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who();
    await db.collection('users').doc(uid).set({...base, py: {stars, code}}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, py: {stars}}, {merge: true});
    const before = ((Cloud.profile || {}).py || {}).stars;
    Cloud.profile = {...Cloud.profile, py: {stars, code}};
    if(cc && points != null) await Cloud.savePyBoard(cc, stars, points, before, pointsBefore).catch(e => console.error('Could not update the Python leaderboard', e));
  };
  // Python Quest certificate record (certs/{id}) for the QR code's verify page. The rules let a student make one only
  // when every level of the unit is saved as solved in their account. Resolves to the new id.
  Cloud.saveCert = async ({unit, name, date}) => {
    if(!Cloud.user) throw new Error('Not signed in');
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', r = crypto.getRandomValues(new Uint8Array(16));
    const id = Array.from(r, x => abc[x % abc.length]).join('');
    await db.collection('certs').doc(id).set({uid: Cloud.user.uid, course: 'python', unit, name, date, createdAt: firebase.firestore.FieldValue.serverTimestamp()});
    return id;
  };
  Cloud.deleteCert = id => Cloud.user ? db.collection('certs').doc(id).delete() : Promise.resolve();
  // Python Quest class leaderboard (classes/{code}/pyBoard/{uid}): short name, points, levels solved, and today's starting
  // points (dayBase), like the rover board. Written together with the stars, so it adds one write per better score.
  let pyDay = null;
  Cloud.savePyBoard = async (code, stars, points, before, pointsBefore) => {
    const uid = Cloud.user.uid, ref = db.collection('classes').doc(code).collection('pyBoard').doc(uid), key = code + '/' + uid;
    if(!pyDay || pyDay.key !== key){
      pyDay = {key};
      try { const s = await ref.get(); if(s.exists){ pyDay.day = s.data().day; pyDay.dayBase = s.data().dayBase } } catch(e){ console.error(e) }
    }
    const day = Cloud.today();
    if(pyDay.day !== day || !(pyDay.dayBase >= 0)){ pyDay.day = day; pyDay.dayBase = Math.min(points, pointsBefore != null ? pointsBefore : points) }
    const dayBase = Math.min(points, pyDay.dayBase);
    return ref.set({name: shortName(who().name), points, solved: Object.values(stars || {}).filter(v => v > 0).length, day, dayBase,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()});
  };
  Cloud.ensurePyBoard = async (code, stars, points) => {
    const s = await db.collection('classes').doc(code).collection('pyBoard').doc(Cloud.user.uid).get();
    if(!s.exists) return Cloud.savePyBoard(code, stars, points, null, points);
  };
  Cloud.watchPyBoard = (code, cb) => db.collection('classes').doc(code).collection('pyBoard')
    .onSnapshot(s => cb(s.docs.map(d => ({uid: d.id, ...d.data()}))), e => { console.error(e); cb(null, e) });

  // AP Cybersecurity Classroom Edition (academy/apcyber/): stars per challenge in their own field (cy.stars = {'1.1-3': 3, ...}).
  // The course page batches changes (a save at most every few seconds, and when the page is hidden), so a lesson costs only a few writes.
  // AP Cybersecurity Classroom Edition progress: cy.stars (challenge stars) and cy.reviews (unit review quiz {best, last, tries, at}).
  // ctf = Capture the Flag results {u1: {'c1-1': {p: points, h: 1 if the hint was used, t: time}}} (academy/apcyber/ctf.js).
  Cloud.saveCy = async ({stars, reviews, ctf}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), cy = reviews ? {stars, reviews} : {stars};
    if(ctf && Object.keys(ctf).length) cy.ctf = ctf;
    await db.collection('users').doc(uid).set({...base, cy}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, cy}, {merge: true});
    Cloud.profile = {...Cloud.profile, cy: {...((Cloud.profile || {}).cy || {}), ...cy}};
  };

  // AP CSP Classroom Edition (academy/apcsp/): same shape as AP Cybersecurity, in its own field csp = {stars, reviews}.
  Cloud.saveCsp = async ({stars, reviews}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), csp = reviews ? {stars, reviews} : {stars};
    await db.collection('users').doc(uid).set({...base, csp}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, csp}, {merge: true});
    Cloud.profile = {...Cloud.profile, csp: {...((Cloud.profile || {}).csp || {}), ...csp}};
  };

  // AI Olympiad Classroom Edition (academy/aiolympiad/): same shape as AP CSP, in its own field aio = {stars, reviews}.
  Cloud.saveAio = async ({stars, reviews}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), aio = reviews ? {stars, reviews} : {stars};
    await db.collection('users').doc(uid).set({...base, aio}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, aio}, {merge: true});
    Cloud.profile = {...Cloud.profile, aio: {...((Cloud.profile || {}).aio || {}), ...aio}};
  };

  // AI Explorers Classroom Edition (academy/aiexplorers/, middle school AI): same shape, in its own field aix = {stars, reviews}.
  Cloud.saveAix = async ({stars, reviews}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), aix = reviews ? {stars, reviews} : {stars};
    await db.collection('users').doc(uid).set({...base, aix}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, aix}, {merge: true});
    Cloud.profile = {...Cloud.profile, aix: {...((Cloud.profile || {}).aix || {}), ...aix}};
  };

  // AP Networking Classroom Edition (academy/apnetworking/): same shape as AP CSP, in its own field apn = {stars, reviews}.
  Cloud.saveApn = async ({stars, reviews}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), apn = reviews ? {stars, reviews} : {stars};
    await db.collection('users').doc(uid).set({...base, apn}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, apn}, {merge: true});
    Cloud.profile = {...Cloud.profile, apn: {...((Cloud.profile || {}).apn || {}), ...apn}};
  };

  // Digital Citizenship Classroom Edition (academy/digcit/, middle school): same shape, in its own field dct = {stars, reviews}.
  // pals = the student's CyberPals (academy/digcit/pals.js): [{s, c, l, evo, at}], one per finished lesson.
  Cloud.saveDct = async ({stars, reviews, pals}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), dct = reviews ? {stars, reviews} : {stars};
    if(pals) dct.pals = pals;
    await db.collection('users').doc(uid).set({...base, dct}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, dct}, {merge: true});
    Cloud.profile = {...Cloud.profile, dct: {...((Cloud.profile || {}).dct || {}), ...dct}};
  };

  // AI Foundations Classroom Edition (academy/aifound/, grades 6-12): same shape, in its own field aif = {stars, reviews}.
  Cloud.saveAif = async ({stars, reviews}) => {
    if(!Cloud.user) return;
    const uid = Cloud.user.uid, base = who(), aif = reviews ? {stars, reviews} : {stars};
    await db.collection('users').doc(uid).set({...base, aif}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await db.collection('classes').doc(cc).collection('students').doc(uid).set({...base, aif}, {merge: true});
    Cloud.profile = {...Cloud.profile, aif: {...((Cloud.profile || {}).aif || {}), ...aif}};
  };

  // CyberPals Class Quest board (classes/{code}/palBoard/{uid}): a short name and the student's pals as short strings
  // 'lesson:species:color' (+ ':e' when evolved). Classmates and the teacher read it to add up the class goal.
  Cloud.savePalBoard = (code, pals) => db.collection('classes').doc(code).collection('palBoard').doc(Cloud.user.uid)
    .set({name: shortName(who().name), pals, updatedAt: firebase.firestore.FieldValue.serverTimestamp()});
  Cloud.getPalBoard = code => db.collection('classes').doc(code).collection('palBoard').get().then(s => s.docs.map(d => ({uid: d.id, ...d.data()})));

  // Review and study guide scores go to the student's record AND the class roster row the teacher reads, in ONE commit,
  // so the student can never have a score that the teacher doesn't see (2026-12-14: some scores reached users/{uid}
  // but not the roster, or nothing at all, on the school network). If the SDK's commit hasn't finished in 10 seconds
  // (school filters can hold back its connection), the same two writes go as a plain HTTPS request (Cloud.restUpdate's route).
  const reviewRest = (uid, cc, base, key, entry) => {
    const name = p => `projects/${cfg.projectId}/databases/(default)/documents/${p}`;
    const plain = {...entry}; delete plain.at; delete plain.written;   // at = server time below; written is cleared by replacing the map
    const one = p => ({update: {name: name(p), fields: {name: toVal(base.name), email: toVal(base.email), review: {mapValue: {fields: {[key]: toVal(plain)}}}}},
      updateMask: {fieldPaths: ['name', 'email', 'review.' + key]},
      updateTransforms: [{fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME'}, {fieldPath: 'review.' + key + '.at', setToServerValue: 'REQUEST_TIME'}]});
    return restCall('POST', ':commit', '', {writes: [one('users/' + uid), ...(cc ? [one(`classes/${cc}/students/${uid}`)] : [])]});
  };
  const saveReviewKey = async (uid, cc, base, key, entry) => {
    const b = db.batch(), data = {...base, review: {[key]: entry}};
    b.set(db.collection('users').doc(uid), data, {merge: true});
    if(cc) b.set(db.collection('classes').doc(cc).collection('students').doc(uid), data, {merge: true});
    let timer; const slow = new Promise(r => { timer = setTimeout(() => r('slow'), 10000) });
    const sdk = b.commit();
    const first = await Promise.race([sdk.then(() => 'ok'), slow]).finally(() => clearTimeout(timer));
    if(first === 'ok'){ checkRoster(uid, cc, base, key, entry); return }
    sdk.catch(e => console.error('SDK review save', e));   // it may still land later: same values, so no harm
    await reviewRest(uid, cc, base, key, entry);
    checkRoster(uid, cc, base, key, entry);
  };
  // After a save, read the roster row back once (in the background): if the teacher's copy doesn't have this try, write it again.
  // (2026-12-16: a student's page said "turned in" while the teacher's dashboard showed nothing.)
  function checkRoster(uid, cc, base, key, entry){
    if(!cc) return;
    const ref = db.collection('classes').doc(cc).collection('students').doc(uid);
    setTimeout(() => ref.get().then(row => { const have = ((row.exists && row.data().review) || {})[key];
      if(have && (have.tries || 0) >= (entry.tries || 0)) return;
      console.warn('Score missing on the class roster: sending it again');
      return ref.set({...base, review: {[key]: entry}}, {merge: true}) }).catch(e => console.error('Roster check', e)), 3000);
  }
  // Older saves wrote the student's record first and the roster second, so a dropped connection could leave a score
  // the teacher can't see. Once per change, copy the student's review scores to their roster row (a deep merge: the
  // teacher's written-answer grades on the roster stay). Runs when the account loads on any page.
  const reviewSig = r => JSON.stringify(Object.keys(r).sort().map(k => [k, r[k] && r[k].tries, r[k] && r[k].at && r[k].at.seconds]));
  async function syncReviews(u, p){
    const cc = p && p.classCode, r = p && p.review;
    if(!cc || !r || !Object.keys(r).length || !isStudentAcct(u)) return;
    const mark = 'ct-revsync-' + u.uid + '-' + cc, sig = reviewSig(r);
    try { if(localStorage.getItem(mark) === sig) return } catch(e){}
    const ref = db.collection('classes').doc(cc).collection('students').doc(u.uid);
    try {
      const row = await ref.get(), have = (row.exists && row.data().review) || {};
      const missing = Object.keys(r).filter(k => !have[k] || (have[k].tries || 0) < (r[k].tries || 0));
      if(missing.length) await ref.set({review: Object.fromEntries(missing.map(k => [k, r[k]]))}, {merge: true});
      try { localStorage.setItem(mark, sig) } catch(e){}
    } catch(e){ console.error('Could not copy review scores to the class roster', e) }
  }

  // Unit review quiz scores (academy/review/unit-N/quiz.html), in their own field: review.u1 = {score, total, best, tries, missed, at}.
  // Two writes per quiz check (the student's record and, in a class, the roster row the teacher reads). Returns the saved entry.
  // answers ({questionId: answer}) lets the quiz show the student's own answers again once the teacher shares the right ones.
  Cloud.saveReview = async (unit, {score, total, missed, answers, open}) => {
    if(!Cloud.user) return null;
    const uid = Cloud.user.uid, key = 'u' + unit, prev = ((Cloud.profile || {}).review || {})[key] || {};
    const entry = {score, total, missed: (missed || []).slice(0, 50), best: answers ? score : Math.max(score, prev.best || 0), tries: (prev.tries || 0) + 1,
      at: firebase.firestore.FieldValue.serverTimestamp()};
    if(answers) entry.answers = answers;
    if(open) entry.open = open;   // how many written questions the quiz showed: the total is then 75 multiple choice + 25 written (academy/score100.js)
    const away = window.Focus && Focus.data(key); if(away) Object.assign(entry, away);   // "Left page" count (academy/focus.js)
    const base = who();
    // A new turn-in clears the teacher's grade for the written answers (review.uN.written, saved by the learnHelp function).
    const stored = answers ? {...entry, written: firebase.firestore.FieldValue.delete()} : entry;
    const cc = Cloud.profile && Cloud.profile.classCode;
    await saveReviewKey(uid, cc, base, key, stored);
    if(away) Focus.finish(key);
    Cloud.profile = {...Cloud.profile, review: {...((Cloud.profile || {}).review || {}), [key]: {...entry, at: new Date()}}};
    return {...entry, classCode: cc || null};
  };

  // Unit review study guide (academy/review/unit-N/): score out of 100 when every question is answered, or when the student
  // turns it in early ("Turn in my study guide"; skipped = how many questions were left, they count as 0).
  // review.g{unit} = {score (latest), first (the score the teacher sees), best, total, tries, skipped, at}.
  // An early turn-in doesn't fix "first": when the student answers the rest later, the finished score replaces it.
  Cloud.saveGuide = async (unit, {score, total, reset, skipped}) => {
    if(!Cloud.user) return null;
    const uid = Cloud.user.uid, key = 'g' + unit, prev = ((Cloud.profile || {}).review || {})[key] || {};
    const keepFirst = !reset && prev.first != null && !(prev.skipped > 0);
    const entry = {score, total, first: keepFirst ? prev.first : score, best: Math.max(score, prev.best || 0), tries: (prev.tries || 0) + 1,
      skipped: skipped > 0 ? skipped : 0, at: firebase.firestore.FieldValue.serverTimestamp()};
    const away = window.Focus && Focus.data(key); if(away) Object.assign(entry, away);   // "Left page" count (academy/focus.js)
    const base = who();
    const cc = Cloud.profile && Cloud.profile.classCode;
    await saveReviewKey(uid, cc, base, key, entry);
    if(away) Focus.finish(key);
    Cloud.profile = {...Cloud.profile, review: {...((Cloud.profile || {}).review || {}), [key]: {...entry, at: new Date()}}};
    return {...entry, classCode: cc || null};
  };

  // Class leaderboard: classmates can read each other's first name, last initial, stars and puzzles solved, nothing else.
  const shortName = n => { const w = String(n || 'Student').trim().split(/\s+/); return (w.length > 1 ? w[0] + ' ' + w[w.length-1][0] + '.' : w[0]).slice(0, 40) };
  // Today's stars: the row keeps the date (the computer's own day) and the star total it had before the first save that day
  // (dayBase), so stars earned today = stars - dayBase. That needs no extra writes.
  const starSum = p => Object.values(p || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  Cloud.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };
  let boardDay = null;   // {key: code/uid, day, dayBase} from the leaderboard row, read once per visit
  Cloud.saveBoard = async (code, progress, before) => {
    const uid = Cloud.user.uid, ref = db.collection('classes').doc(code).collection('board').doc(uid), key = code + '/' + uid;
    const vals = Object.values(progress || {}).map(Number).filter(v => v > 0), stars = vals.reduce((a, b) => a + b, 0);
    if(!boardDay || boardDay.key !== key){
      boardDay = {key};
      try { const s = await ref.get(); if(s.exists){ boardDay.day = s.data().day; boardDay.dayBase = s.data().dayBase } } catch(e){ console.error(e) }
    }
    const day = Cloud.today();
    if(boardDay.day !== day || !(boardDay.dayBase >= 0)){ boardDay.day = day; boardDay.dayBase = Math.min(stars, starSum(before)) }
    const dayBase = Math.min(stars, boardDay.dayBase);
    return ref.set({
      name: shortName(who().name), stars, solved: vals.length, day, dayBase,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  };
  Cloud.watchBoard = (code, cb) => db.collection('classes').doc(code).collection('board')
    .onSnapshot(s => cb(s.docs.map(d => ({uid: d.id, ...d.data()}))), e => { console.error(e); cb(null, e) });

  Cloud.findClass = async code => {
    const s = await db.collection('classes').doc(code).get();
    return s.exists ? {code, ...s.data()} : null;
  };
  Cloud.joinClass = async (cls, data) => {
    await db.collection('users').doc(Cloud.user.uid).set({classCode: cls.code, className: cls.name || cls.code}, {merge: true});
    Cloud.profile = {...Cloud.profile, classCode: cls.code, className: cls.name || cls.code};
    rememberClass(Cloud.user.uid, Cloud.profile);
    await Cloud.save(data, true);
    emit();
  };

  // Teacher helpers
  Cloud.watchClasses = cb => db.collection('classes').where('teacherUid', '==', Cloud.user.uid)
    .onSnapshot(s => cb(s.docs.map(d => ({code: d.id, ...d.data(), pending: d.metadata.hasPendingWrites}))), e => { console.error(e); cb([], e) });
  Cloud.watchRoster = (code, cb) => db.collection('classes').doc(code).collection('students')
    .onSnapshot(s => cb(s.docs.map(d => ({uid: d.id, ...d.data()}))), e => { console.error(e); cb([], e) });
  // A second Firebase app signs in as a student to set up or change their account,
  // so the teacher stays signed in on the main one.
  let side = null;
  const sideApp = () => {
    if(!side){
      const app = firebase.initializeApp(cfg, 'student-setup');
      side = {auth: app.auth(), db: app.firestore()}; side.db.settings({experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true});
      side.ready = side.auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    }
    return side.ready.then(() => side);
  };
  const asStudent = async (email, password, fn, create) => {
    const s = await sideApp();
    const cred = create ? await s.auth.createUserWithEmailAndPassword(email, password) : await s.auth.signInWithEmailAndPassword(email, password);
    try { return await fn(cred.user, s.db) } finally { await s.auth.signOut() }
  };
  Cloud.watchLogins = (code, cb) => db.collection('classes').doc(code).collection('logins')
    .onSnapshot(s => cb(s.docs.map(d => ({uid: d.id, ...d.data()}))), e => { console.error(e); cb([], e) });
  Cloud.createStudentLogin = async (cls, {name, username, password}) => {
    const uid = await asStudent(loginEmail(cls.code, username), password, async (u, sdb) => {
      await u.updateProfile({displayName: name});
      const at = firebase.firestore.FieldValue.serverTimestamp();
      await sdb.collection('users').doc(u.uid).set({name, email: '', username, classCode: cls.code, className: cls.name || cls.code, updatedAt: at});
      await sdb.collection('classes').doc(cls.code).collection('students').doc(u.uid).set({name, email: '', username, progress: {}, bonus: {}, updatedAt: at});
      return u.uid;
    }, true);
    // The password is NOT saved: the teacher sees it once on the dashboard (to print cards), then only a new one can be made.
    await db.collection('classes').doc(cls.code).collection('logins').doc(uid).set({
      name, username, createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return uid;
  };
  // New passwords and removals run on the server (functions/index.js, studentLogin), so no password has to be kept.
  const LOGIN_FN = 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/studentLogin';
  const loginCall = async body => {
    const idToken = await Cloud.user.getIdToken();
    const r = await fetch(LOGIN_FN, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...body, idToken})});
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok) throw Object.assign(new Error(j.error || ('HTTP ' + r.status)), {status: r.status});
    return j;
  };
  Cloud.resetStudentPassword = (code, login, password) => loginCall({action: 'reset', code, uid: login.uid, password});
  Cloud.removeStudentLogin = (code, login) => loginCall({action: 'remove', code, uid: login.uid});
  // Removes passwords that older versions of the site saved for this class (or, for the admin with no code, every class).
  Cloud.scrubStoredPasswords = code => loginCall(code ? {action: 'scrub', code} : {action: 'scrubAll'});

  Cloud.setClassCourse = (code, course) => db.collection('classes').doc(code).update({course: course || firebase.firestore.FieldValue.delete()});
  Cloud.archiveClass = (code, archived) => db.collection('classes').doc(code).update({archived: !!archived});
  // Deletes a class for good: its student logins (and their accounts), roster, leaderboard, then the class itself.
  Cloud.deleteClass = async (code, onStep) => {
    const ref = db.collection('classes').doc(code);
    const logins = await ref.collection('logins').get();
    let i = 0;
    for(const d of logins.docs){
      if(onStep) onStep(`Removing student login ${++i} of ${logins.size}…`);
      try { await Cloud.removeStudentLogin(code, {uid: d.id, ...d.data()}) }
      catch(e){ console.error(e); await d.ref.delete() }
    }
    if(onStep) onStep('Removing the roster…');
    for(const sub of ['students', 'board', 'duelBoard', 'duels', 'raceBoard', 'races']){
      const s = await ref.collection(sub).get();
      await Promise.all(s.docs.map(d => d.ref.delete()));
    }
    await ref.delete();
  };

  Cloud.createClass = async (name, course) => {
    const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for(let attempt = 0; attempt < 3; attempt++){
      let code = ''; for(let i = 0; i < 6; i++) code += ABC[Math.floor(Math.random() * ABC.length)];
      try {
        await db.collection('classes').doc(code).set({
          name, teacherUid: Cloud.user.uid, teacherName: Cloud.user.displayName || '',
          // course = the one course this class uses (rover, python, apcyber, apcsp, apcsa, apnetworking, aiolympiad, aiexplorers, digcit, aifound); students see only it. Missing = every course (older classes).
          ...(course ? {course} : {}),
          // New classes start with every lesson locked except Lesson 1 (and the review study guides); the teacher unlocks them on the dashboard.
          locked: typeof UNITS !== 'undefined' ? [...UNITS.filter(u => u.n !== 1).map(u => u.n), ...(typeof REVIEWS !== 'undefined' ? REVIEWS.map(q => q.guideId) : [])] : [],
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        return code;
      } catch(e){ if(e.code !== 'permission-denied' || attempt === 2) throw e }  // code taken: try another
    }
  };
})();
