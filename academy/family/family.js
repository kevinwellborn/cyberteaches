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
(function(){
  const MAX_KIDS = 4;
  const PICS = ['🦊','🐼','🐯','🐸','🐙','🦄','🐧','🦖','🐝','🚀','⭐','🤖'];
  const CF = 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/';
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
    kid(){ return Fam.kids().find(k => k.id === kidId) || null },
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
  Cloud.save = async ({progress, bonus, programs}) => {
    if(!Cloud.user || !db || !Fam.parent || !kidId) return;
    const vals = Object.values(progress || {}).map(Number).filter(v => v > 0);
    const data = {progress: progress || {}, bonus: bonus || {}, programs: String(programs || '{}').slice(0, 300000),
      stars: vals.reduce((a, b) => a + b, 0), solved: vals.length, updatedAt: firebase.firestore.FieldValue.serverTimestamp()};
    await db.collection('families').doc(Fam.parent.uid).collection('kids').doc(kidId).set(data, {merge: true});
    Cloud.profile = {...Cloud.profile, progress: data.progress, bonus: data.bonus, programs: data.programs};
  };

  // Parent page helpers
  Fam.saveKids = async kids => {
    kids = kids.slice(0, MAX_KIDS).map(k => ({id: k.id, name: String(k.name || '').trim().slice(0, 20), pic: PICS.includes(k.pic) ? k.pic : PICS[0]}));
    await db.collection('families').doc(Fam.parent.uid).set({kids, email: Fam.parent.email || ''}, {merge: true});
    Fam.doc = {...(Fam.doc || {}), kids}; emit();
  };
  Fam.newKidId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  Fam.kidProgress = async id => { const s = await db.collection('families').doc(Fam.parent.uid).collection('kids').doc(id).get(); return s.exists ? s.data() : null };
  Fam.deleteKid = async id => { await db.collection('families').doc(Fam.parent.uid).collection('kids').doc(id).delete().catch(() => {}); await Fam.saveKids(Fam.kids().filter(k => k.id !== id)) };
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
  Fam.signOut = () => { Fam.pick(''); return auth.signOut() };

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
          Fam.parent = u || null; Fam.doc = null; Cloud.user = null; Cloud.profile = null;
          if(!u){ Cloud.ready = Fam.ready = true; emit(); return }
          stopDoc = db.collection('families').doc(u.uid).onSnapshot(async s => {
            Fam.doc = s.exists ? s.data() : {kids: []};
            const k = Fam.kid();
            if(k && Fam.active()){
              if(!Cloud.user || Cloud.user.uid !== u.uid + '_' + k.id){
                let p = null; try { p = await Fam.kidProgress(k.id) } catch(e){ console.error(e) }
                Cloud.profile = {progress: (p && p.progress) || {}, bonus: (p && p.bonus) || {}, programs: (p && p.programs) || '{}'};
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
