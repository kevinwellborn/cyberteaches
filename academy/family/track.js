// Family Dashboard progress for the self-study course pages (first: AI Olympiad, /ai-olympiad/ and /ai-olympiad/unit-N/;
// the other self-study courses can join the same way). The page sets window.FAM_TRACK = {course, key, unit} and loads this file BEFORE its own script. The page keeps its progress in
// localStorage[key] as before; its save() also calls FamTrack.save(S), and window.FamTrackSum() gives the lesson summary.
//
// When a family child is learning on this device (localStorage ctfam:who = {fam, kid}, set by academy/family/ when a
// child signs in or a parent presses Open course), this file:
//  1. right away (before the page reads its progress): keeps each child's copy separate, so brothers and sisters on one
//     computer never mix progress (the copy in use belongs to ctfam:owner:<key>; the others wait in <key>@<owner>),
//  2. loads the child's saved copy from families/{fam}/kids/{kid}.cp.<course>.u<unit>, merges it with this device's copy (the
//     best of both) and reloads once if that added anything,
//  3. saves the progress back (a few seconds after each change) with a small summary the parent's dashboard shows.
// AI Olympiad only: the placement quiz result (localStorage aio-placement-v1, made by the placement page) is saved too,
// as cp.aiolympiad.placement {at, total, of, start, byUnit}, so the parent sees it.
// Lock (FAM_TRACK.locked, AI Olympiad Units 2 to 11): FamTrack.unlocked is true right away when a family child is set on
// this device, so the page opens; then the sign-in is checked (a child login, or the parent of an approved family) and
// if it fails, ctfam:who is cleared and the page reloads locked. This is a convenience lock, not a strong one: the
// lessons are inside the public page, so a determined visitor can read them in the page source or fake ctfam:who.
// With nobody signed in it does nothing at all, so ordinary self-study visitors load no Firebase.
(function(){
  const T = window.FAM_TRACK; if(!T || !T.key) return;
  let who = null; try { who = JSON.parse(localStorage.getItem('ctfam:who') || 'null') } catch(e){}
  if(!who || !/^[A-Za-z0-9]{10,40}$/.test(who.fam || '') || !/^[a-z0-9]{6,20}$/.test(who.kid || '')) who = null;
  const me = who ? who.fam + ':' + who.kid : '', ownerKey = 'ctfam:owner:' + T.key;
  try {
    const owner = localStorage.getItem(ownerKey) || '';
    if(owner !== me){
      const cur = localStorage.getItem(T.key);
      if(cur != null) localStorage.setItem(T.key + '@' + owner, cur);
      const next = localStorage.getItem(T.key + '@' + me);
      if(next != null) localStorage.setItem(T.key, next); else localStorage.removeItem(T.key);
      localStorage.removeItem(T.key + '@' + me);
      localStorage.setItem(ownerKey, me);
    }
  } catch(e){}
  const FT = window.FamTrack = {who, unlocked: !!who, save(){}};
  const relock = () => { if(!T.locked) return; try { localStorage.removeItem('ctfam:who') } catch(e){} if(!sessionStorage.getItem('ctfam:relocked')){ sessionStorage.setItem('ctfam:relocked', '1'); location.reload() } };
  if(!who) return;

  // The best of two copies of a unit's progress (a = this device, b = saved online).
  const merge = (a, b) => {
    a = a || {}; b = b || {};
    const out = {...b, ...a};
    out.xp = Math.max(+a.xp || 0, +b.xp || 0);
    ['got', 'badges'].forEach(k => { out[k] = {...(b[k] || {}), ...(a[k] || {})} });
    out.first = {...(a.first || {}), ...(b.first || {})};   // the first try happened once: keep the earliest record
    out.boss = {...(b.boss || {})}; Object.entries(a.boss || {}).forEach(([k, v]) => { out.boss[k] = Math.max(+v || 0, +out.boss[k] || 0) });
    out.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort().slice(-400);
    Object.keys(b).forEach(k => { if(/^ex/.test(k) && b[k]) out[k] = true });
    return out;
  };
  const placement = () => { if(course !== 'aiolympiad') return null; try { const p = JSON.parse(localStorage.getItem('aio-placement-v1') || 'null');
    return p && p.at ? {at: String(p.at).slice(0, 30), total: +p.total || 0, of: +p.of || 0, start: +p.start || 1, byUnit: p.byUnit || {}} : null } catch(e){ return null } };
  const read = () => { try { return JSON.parse(localStorage.getItem(T.key) || '{}') } catch(e){ return {} } };
  const field = 'u' + (+T.unit || 0), course = /^[a-z0-9]{2,30}$/.test(T.course || '') ? T.course : 'aiolympiad';
  let ref = null, pending = null, timer = 0, ready = false, kidName = '';

  function badge(text){
    const go = () => {
      let b = document.getElementById('famTrackBadge');
      if(!b){ b = document.createElement('div'); b.id = 'famTrackBadge';
        b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9999;background:#1E1B3A;color:#fff;border-radius:999px;padding:6px 14px;font:600 13px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.25);opacity:.92';
        document.body.appendChild(b) }
      b.textContent = text;
    };
    if(document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  }
  function write(){
    if(!ref || !pending) return;
    const {S, sum} = pending; pending = null;
    let s = JSON.stringify(S);
    if(s.length > 250000){ const slim = {}; Object.keys(S).forEach(k => { if(!/^code/.test(k)) slim[k] = S[k] }); s = JSON.stringify(slim) }   // drop code drafts if huge
    let lessons = []; try { const f = sum || window.FamTrackSum; lessons = (f && f()) || [] } catch(e){}
    const pl = placement();
    const data = {cp: {[course]: {...(pl ? {placement: pl} : {}), [field]: {s, xp: +S.xp || 0, badges: Object.keys(S.badges || {}).length, lessons: lessons.slice(0, 12), at: firebase.firestore.FieldValue.serverTimestamp()}}},
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()};
    ref.set(data, {merge: true}).then(() => badge((kidName ? kidName + ': ' : '') + 'progress saved ✓')).catch(e => { console.error('Family progress not saved', e); badge('Progress saved on this computer only') });
  }
  FT.save = (S, sum) => { pending = {S: JSON.parse(JSON.stringify(S)), sum}; if(!ready) return; clearTimeout(timer); timer = setTimeout(write, 2500) };
  addEventListener('pagehide', () => { if(ready && pending){ clearTimeout(timer); write() } });

  const load = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s) });
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  (window.FIREBASE_CONFIG ? Promise.resolve() : load('/academy/firebase-config.js'))
    .then(() => load(SDK + 'firebase-app-compat.js'))
    .then(() => Promise.all([load(SDK + 'firebase-auth-compat.js'), load(SDK + 'firebase-firestore-compat.js')]))
    .then(() => {
      if(!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
      const auth = firebase.auth(), db = firebase.firestore();
      db.settings({experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true});
      if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('ctfam:emu')){ auth.useEmulator('http://127.0.0.1:9099'); db.useEmulator('127.0.0.1', 8181) }
      const stop = auth.onAuthStateChanged(async u => {
        stop();
        if(!u){ badge('Signed out: progress is saved on this computer only'); relock(); return }
        // Only the child's own login, or their parent, may save for this child.
        let ok = false;
        if(u.uid === who.fam){ try { const f = await db.collection('families').doc(who.fam).get(); ok = f.exists && ((f.data().access || {}).status === 'approved') } catch(e){ console.error(e) } }
        else { try { const t = await u.getIdTokenResult(); ok = t.claims.fam === who.fam && t.claims.kid === who.kid } catch(e){} }
        if(!ok){ badge('Progress is saved on this computer only'); relock(); return }
        sessionStorage.removeItem('ctfam:relocked');
        ref = db.collection('families').doc(who.fam).collection('kids').doc(who.kid);
        try {
          const snap = await ref.get(), d = snap.exists ? snap.data() : {};
          kidName = d.name || '';
          const cp = (d.cp && d.cp[course]) || {}, saved = cp[field] && cp[field].s;
          const local = read();
          if(saved){
            const merged = merge(local, JSON.parse(saved));
            const rk = 'ctfam:reloaded:' + T.key;
            if(JSON.stringify(merged) !== JSON.stringify(local) && !sessionStorage.getItem(rk)){
              localStorage.setItem(T.key, JSON.stringify(merged)); sessionStorage.setItem(rk, '1'); location.reload(); return;
            }
            sessionStorage.removeItem('ctfam:reloaded:' + T.key);
          }
          ready = true;
          badge((kidName ? kidName + ': ' : '') + 'progress saves for your Family Dashboard');
          // Something done here before the save was ready, or a copy newer than the saved one: send it now.
          const pl = placement();
          if(pl && (!cp.placement || cp.placement.at !== pl.at)) ref.set({cp: {[course]: {placement: pl}}}, {merge: true}).catch(e => console.error(e));
          if(pending) write();
          else if(!saved && Object.keys(local).length){ pending = {S: local, sum: null}; write() }
        } catch(e){ console.error('Family progress could not load', e); badge('Progress is saved on this computer only') }
      });
    })
    .catch(e => console.error('Family progress could not start', e));
})();
