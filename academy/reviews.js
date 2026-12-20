// Teacher reviews (Teacher Dashboard only; never shown to students).
// - After a teacher's first class is about 2 weeks old, a gentle banner asks for a review (star rating, a few sentences,
//   the name / role / school to show, and an unchecked "you may publish it" box). "Maybe later" waits 7 days,
//   "No thanks" stops asking on this browser. A "Share a review" panel on the dashboard lets them write or edit one any time.
// - reviews/{uid}: the teacher's own review (one per teacher). Only that teacher and the admin can read it.
//   Every save goes back to status 'pending' and takes the review off the public site until Kevin approves it again.
// - publicReviews/{uid}: what the public site shows (home page "What teachers say" and /reviews/). Only the admin writes it,
//   and only for reviews whose author ticked the publish box. Nothing about students is ever stored here.
// Firestore rules for both collections are in firestore.rules (paste into the Firebase console).
(function(){
  'use strict';
  const DAYS = 14, LATER_DAYS = 7, MIN_TEXT = 20, MAX_TEXT = 1000;
  const COURSE_NAMES = {rover: 'Rover Coding', python: 'Python Quest', apcyber: 'AP Cybersecurity Classroom Edition', apcsp: 'AP CSP Classroom Edition',
    apcsa: 'AP CSA Classroom Edition', apnetworking: 'AP Networking Classroom Edition', aiolympiad: 'AI Olympiad Classroom Edition', aiexplorers: 'AI Explorers Classroom Edition', digcit: 'Digital Citizenship Classroom Edition', aifound: 'AI Foundations Classroom Edition'};
  const TITLES = ['Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Mx.', 'Coach', 'Professor'];
  const GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'Adult'];
  const gradesText = g => (Cloud.gradesText ? Cloud.gradesText(g) : (g || []).join(', '));
  const e = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const db = () => Cloud.db;
  const uid = () => Cloud.user && Cloud.user.uid;
  const store = {
    key: () => 'cyberteaches:review:' + uid(),
    get(){ try { return JSON.parse(localStorage.getItem(store.key()) || '{}') } catch(x){ return {} } },
    set(v){ try { localStorage.setItem(store.key(), JSON.stringify({...store.get(), ...v})) } catch(x){} }
  };
  const ms = t => t && t.toMillis ? t.toMillis() : (t && t.seconds ? t.seconds * 1000 : 0);

  const css = `
.rv-banner{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:6px 0 12px;padding:14px 18px;border-radius:14px;border:1px solid var(--accent);background:var(--accent-soft)}
.rv-banner p{margin:0;flex:1 1 320px}.rv-banner .rv-acts{display:flex;gap:8px;flex-wrap:wrap}
.rv-dlg{border:1px solid var(--line);border-radius:16px;padding:0;max-width:560px;width:calc(100% - 32px);background:var(--panel);color:var(--ink)}
.rv-dlg::backdrop{background:rgba(0,0,0,.45)}.rv-dlg form{padding:22px;display:grid;gap:12px}
.rv-dlg h2{font-size:24px}.rv-dlg label{font-weight:700;display:grid;gap:4px}.rv-dlg small{font-weight:400;color:var(--muted)}
.rv-dlg input[type=text],.rv-dlg textarea,.rv-dlg select{font:inherit;padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);width:100%;box-sizing:border-box}
.rv-dlg textarea{min-height:120px;resize:vertical}
.rv-stars{display:flex;gap:2px;border:0;padding:0;margin:0}.rv-stars legend{font-weight:700;margin-bottom:4px}
.rv-stars input{position:absolute;opacity:0;width:1px;height:1px}
.rv-stars label{font-size:32px;line-height:1;cursor:pointer;color:var(--line);display:inline}
.rv-stars label.on{color:#E9B21B}.rv-stars input:focus-visible+label{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
.rv-check{display:flex!important;grid-template-columns:none!important;gap:8px!important;align-items:flex-start;font-weight:400!important}
.rv-check input{margin-top:4px;flex:none}
.rv-two{display:grid;grid-template-columns:140px 1fr;gap:10px}
.rv-grades{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:4px 12px}.rv-grades legend{font-weight:700;margin-bottom:4px}
.rv-grades label{display:flex!important;gap:4px;align-items:center;font-weight:400!important}
.rv-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;align-items:center}
.rv-list .rv-item{border-top:1px solid var(--line);padding:12px 0}.rv-list .rv-item:first-child{border-top:0}
.rv-quote{white-space:pre-line;margin:6px 0;max-width:70ch}.rv-gold{color:#B8860B;letter-spacing:1px}`;
  let styled = false;
  const style = () => { if(styled) return; styled = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s) };
  const starsText = n => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);

  // ---------- Data ----------
  const ref = id => db().collection('reviews').doc(id);
  const pubRef = id => db().collection('publicReviews').doc(id);
  async function mine(){ const s = await ref(uid()).get(); return s.exists ? s.data() : null }
  async function save(d){
    const now = firebase.firestore.FieldValue.serverTimestamp(), old = await mine().catch(() => null);
    const data = {rating: d.rating, text: d.text, name: d.name, title: d.title, role: d.role, school: d.school, course: d.course,
      grades: d.grades, classTaught: d.classTaught, publish: d.publish, status: 'pending', updatedAt: now, createdAt: old && old.createdAt ? old.createdAt : now};
    ['course', 'title', 'role', 'school', 'classTaught'].forEach(k => { if(!data[k]) delete data[k] });
    if(!data.grades || !data.grades.length) delete data.grades;
    await ref(uid()).set(data);
    // A changed review leaves the public site until Kevin approves the new words.
    try { await pubRef(uid()).delete() } catch(x){ console.error(x) }
  }

  // ---------- Teacher side ----------
  let classes = [], current = null, box = null, panel = null, bannerShown = false;
  // Called from the dashboard each time its class list changes.
  async function onClasses(list, opts){
    classes = list || [];
    if(!box || !document.body.contains(box)) return;
    const started = classes.map(c => ms(c.createdAt)).filter(Boolean);
    const oldest = started.length ? Math.min(...started) : 0;
    const force = /[?&]review=1\b/.test(location.search);   // teacher.html?review=1 opens the banner now (for testing)
    if(!force && Cloud.isAdmin(Cloud.user)) return;   // Kevin doesn't get asked to review his own site
    if(!force && (!oldest || Date.now() - oldest < DAYS * 864e5)) return;
    const st = store.get();
    if(!force && (st.never || (st.later && Date.now() < st.later))) return;
    if(bannerShown) return;
    if(current === null) current = await mine().catch(() => false);
    if(current && !force) return;   // already wrote one
    bannerShown = true; showBanner();
  }
  function showBanner(){
    style();
    box.innerHTML = `<div class="rv-banner" role="region" aria-label="Review request">
      <p><b>You've been teaching with CyberTeaches for a couple of weeks. How is it going?</b><br>
      Your review matters: it helps other teachers decide if CyberTeaches is right for their students. It takes about 2 minutes.</p>
      <div class="rv-acts"><button class="btn primary" type="button" data-rv="open">Write a review</button>
      <button class="btn" type="button" data-rv="later">Maybe later</button><button class="btn" type="button" data-rv="never">No thanks</button></div></div>`;
    box.onclick = ev => { const b = ev.target.closest('[data-rv]'); if(!b) return;
      if(b.dataset.rv === 'open') openForm();
      if(b.dataset.rv === 'later') { store.set({later: Date.now() + LATER_DAYS * 864e5}); box.innerHTML = '' }
      if(b.dataset.rv === 'never') { store.set({never: true}); box.innerHTML = '' } };
  }
  function renderPanel(){
    if(!panel) return;
    const r = current;
    const state = !r ? '' : r.status === 'approved' ? '<span class="tstat approved">Published on cyberteaches.com</span>'
      : r.status === 'hidden' ? '<span class="tstat">Saved, not published</span>'
      : !r.publish ? '<span class="tstat">Private feedback for Kevin</span>' : '<span class="tstat pending">Waiting for approval</span>';
    panel.innerHTML = `<div class="toolbar"><h2>Share a review</h2><div class="spacer"></div><button class="btn${r ? '' : ' primary'}" type="button" id="rvOpen">${r ? 'Edit my review' : 'Write a review'}</button></div>
      <p class="muted" style="margin:0">Your review helps other teachers decide if CyberTeaches is right for their students. ${r ? 'Your review: <span class="rv-gold">' + starsText(r.rating) + '</span> ' + state : 'Kevin reads every review, and only reviews you allow are posted on the site.'}</p>`;
    panel.querySelector('#rvOpen').onclick = openForm;
  }
  // Mounts the banner slot and the "Share a review" panel on the dashboard (approved teachers and the admin only).
  async function mount(bannerEl, panelEl){
    box = bannerEl; panel = panelEl; bannerShown = false; current = null;
    if(!box || !Cloud.user || Cloud.isStudentLogin(Cloud.user)) return;
    style();
    current = await mine().catch(() => false);
    renderPanel();
    if(classes.length) onClasses(classes);
  }

  // What the teacher told us when they asked for dashboard access (school, grades, subject), to fill in the form.
  let signup = null;
  async function teacherInfo(){
    if(signup) return signup;
    try { const s = await db().collection('teachers').doc(uid()).get(); signup = s.exists ? s.data() : {} } catch(x){ signup = {} }
    return signup;
  }
  async function openForm(){
    style();
    if(current === null || current === false) current = await mine().catch(() => null);
    const t = current ? {} : await teacherInfo();
    const r = current || {name: t.name, school: t.school, grades: t.grades, classTaught: t.subject, role: t.role === 'parent' ? 'Homeschool parent' : ''}, u = Cloud.user;
    const rg = r.grades || [];
    const used = [...new Set(classes.map(c => c.course).filter(Boolean))];
    const opts = Object.entries(COURSE_NAMES).sort((a, b) => (used.includes(b[0]) - used.includes(a[0])));
    const course = r.course || (used.length === 1 ? used[0] : '');
    const d = document.createElement('dialog'); d.className = 'rv-dlg'; d.setAttribute('aria-labelledby', 'rvTitle');
    d.innerHTML = `<form method="dialog" novalidate>
      <h2 id="rvTitle">Review CyberTeaches</h2>
      <p class="muted" style="margin:0">Your review helps other teachers decide if CyberTeaches is right for their students. Kevin reads every one, and only reviews you allow are posted on cyberteaches.com.</p>
      <fieldset class="rv-stars" id="rvStars"><legend>How many stars?</legend>${[1, 2, 3, 4, 5].map(n => `<input type="radio" name="rvRate" id="rvR${n}" value="${n}"${r.rating === n ? ' checked' : ''}><label for="rvR${n}" title="${n} star${n > 1 ? 's' : ''}">★<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${n} star${n > 1 ? 's' : ''}</span></label>`).join('')}</fieldset>
      <label>Your review <small>What has worked in your class? What did your students like? (${MIN_TEXT} to ${MAX_TEXT} characters)</small>
        <textarea id="rvText" maxlength="${MAX_TEXT}" required>${e(r.text || '')}</textarea></label>
      <label>Course <select id="rvCourse"><option value="">The whole site</option>${opts.map(([k, n]) => `<option value="${k}"${k === course ? ' selected' : ''}>${e(n)}</option>`).join('')}</select></label>
      <div class="rv-two"><label>Title <select id="rvHonor"><option value="">None</option>${TITLES.map(x => `<option${x === r.title ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
      <label>Name to show <small>For example "Maria Lopez", "Lopez" or "Maria L."</small><input type="text" id="rvName" maxlength="60" required value="${e(r.name || u.displayName || '')}"></label></div>
      <label>Job title <small>For example "Computer Science Teacher", "CTE Teacher" or "Homeschool parent"</small><input type="text" id="rvRole" maxlength="60" value="${e(r.role || '')}"></label>
      <label>Class you teach <small>For example "AP Computer Science Principles" or "Intro to Cybersecurity"</small><input type="text" id="rvClass" maxlength="80" value="${e(r.classTaught || '')}"></label>
      <fieldset class="rv-grades"><legend>Grades you teach</legend>${GRADES.map(g => `<label><input type="checkbox" value="${g}"${rg.includes(g) ? ' checked' : ''}>${g === 'Adult' ? 'College / adult' : g}</label>`).join('')}</fieldset>
      <label>School <small>Optional. Leave blank to keep it off the site.</small><input type="text" id="rvSchool" maxlength="80" value="${e(r.school || '')}"></label>
      <label class="rv-check"><input type="checkbox" id="rvPub"${r.publish ? ' checked' : ''}><span>Yes, CyberTeaches may post this review on cyberteaches.com with the name, title, job title, class, grades and school above. <small>Leave this unchecked to send it to Kevin as private feedback. You can change your mind any time with Edit my review.</small></span></label>
      <span class="err" id="rvErr" role="alert"></span>
      <div class="rv-row"><button class="btn" type="button" id="rvCancel">Cancel</button><button class="btn primary" type="submit" id="rvSend">Send review</button></div>
    </form>`;
    document.body.appendChild(d);
    const paint = () => { const v = +(d.querySelector('input[name=rvRate]:checked') || {}).value || 0; d.querySelectorAll('.rv-stars label').forEach((l, i) => l.classList.toggle('on', i < v)) };
    d.querySelector('#rvStars').addEventListener('change', paint); paint();
    d.querySelector('#rvCancel').onclick = () => d.close();
    d.addEventListener('close', () => d.remove());
    d.querySelector('form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const q = s => d.querySelector(s), err = q('#rvErr');
      const data = {rating: +(q('input[name=rvRate]:checked') || {}).value || 0, text: q('#rvText').value.trim().slice(0, MAX_TEXT),
        name: q('#rvName').value.trim().slice(0, 60), title: q('#rvHonor').value, classTaught: q('#rvClass').value.trim().slice(0, 80),
        grades: [...d.querySelectorAll('.rv-grades input:checked')].map(x => x.value).filter(g => GRADES.includes(g)), role: q('#rvRole').value.trim().slice(0, 60), school: q('#rvSchool').value.trim().slice(0, 80),
        course: q('#rvCourse').value, publish: q('#rvPub').checked};
      if(!data.rating){ err.textContent = 'Pick 1 to 5 stars.'; return }
      if(data.text.length < MIN_TEXT){ err.textContent = `Write at least ${MIN_TEXT} characters.`; q('#rvText').focus(); return }
      if(!data.name){ err.textContent = 'Type the name to show.'; q('#rvName').focus(); return }
      q('#rvSend').disabled = true; err.textContent = '';
      try {
        await save(data); current = {...data, status: 'pending'};
        store.set({never: true}); if(box) box.innerHTML = '';
        renderPanel();
        d.querySelector('form').innerHTML = `<h2>Thank you!</h2><p>${data.publish ? 'Kevin will read your review and post it on cyberteaches.com soon, so other teachers can see it.' : 'Kevin will read your feedback. It stays private.'}</p><div class="rv-row"><button class="btn primary" type="button" id="rvDone">Close</button></div>`;
        d.querySelector('#rvDone').onclick = () => d.close();
      } catch(x){ console.error(x); err.textContent = 'Could not send. Check your connection and try again. (If this keeps happening, the Firestore rules may not be published yet.)'; q('#rvSend').disabled = false }
    });
    d.showModal();
  }

  // ---------- Admin side: approve, hide or delete ----------
  const fullName = r => (r.title ? r.title + ' ' : '') + (r.name || '');
  const detail = r => [r.classTaught ? 'Teaches ' + r.classTaught : '', r.grades && r.grades.length ? 'Grades ' + gradesText(r.grades) : ''].filter(Boolean).join(' · ');
  let stopAdmin = null;
  function adminMount(el, badge){
    style();
    if(stopAdmin) stopAdmin();
    stopAdmin = db().collection('reviews').onSnapshot(s => {
      const list = s.docs.map(x => ({uid: x.id, ...x.data()}));
      const nWait = list.filter(r => r.status === 'pending' && r.publish).length;
      if(badge) badge.innerHTML = nWait ? `<span class="tstat pending" style="font-size:13px;vertical-align:middle">${nWait} to approve</span>` : '';
      if(!list.length){ el.innerHTML = '<p class="muted">No reviews yet. Teachers are asked about 2 weeks after they make their first class.</p>'; return }
      const order = {pending: 0, approved: 1, hidden: 2};
      list.sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3) || ms(b.updatedAt) - ms(a.updatedAt));
      el.innerHTML = `<div class="rv-list">${list.map(r => `<div class="rv-item">
        <div><span class="rv-gold">${starsText(r.rating || 0)}</span> <b>${e(fullName(r))}</b>${r.role ? ', ' + e(r.role) : ''}${r.school ? ', ' + e(r.school) : ''}${detail(r) ? `<small class="muted"> · ${e(detail(r))}</small>` : ''}
          ${r.course ? `<small class="muted"> · ${e(COURSE_NAMES[r.course] || r.course)}</small>` : ''}
          ${r.status === 'approved' ? '<span class="tstat approved">Published</span>' : r.status === 'hidden' ? '<span class="tstat">Hidden</span>' : r.publish ? '<span class="tstat pending">Waiting</span>' : '<span class="tstat">Private feedback</span>'}
          ${r.publish ? '' : '<small class="muted"> (no permission to publish)</small>'}</div>
        <p class="rv-quote">${e(r.text)}</p>
        <div class="row" style="gap:6px;flex-wrap:wrap">${r.publish && r.status !== 'approved' ? `<button class="btn primary" data-rva="approve" data-uid="${e(r.uid)}">Approve and publish</button>` : ''}
          ${r.status !== 'hidden' && r.publish ? `<button class="btn" data-rva="hide" data-uid="${e(r.uid)}">${r.status === 'approved' ? 'Take off the site' : 'Don\'t publish'}</button>` : ''}
          <button class="btn" data-rva="delete" data-uid="${e(r.uid)}">Delete</button></div></div>`).join('')}</div>`;
      el.onclick = async ev => {
        const b = ev.target.closest('[data-rva]'); if(!b) return;
        const r = list.find(x => x.uid === b.dataset.uid); if(!r) return;
        if(b.dataset.rva === 'delete' && !confirm('Delete this review for good? It also comes off the site.')) return;
        b.disabled = true;
        try {
          const batch = db().batch(), now = firebase.firestore.FieldValue.serverTimestamp();
          if(b.dataset.rva === 'approve'){
            const pub = {rating: r.rating, text: r.text, name: r.name, approvedAt: now};
            ['title', 'role', 'school', 'course', 'classTaught'].forEach(k => { if(r[k]) pub[k] = r[k] });
            if(r.grades && r.grades.length) pub.gradesText = gradesText(r.grades);
            if(r.course && COURSE_NAMES[r.course]) pub.courseName = COURSE_NAMES[r.course];
            batch.set(pubRef(r.uid), pub);
            batch.update(ref(r.uid), {status: 'approved', decidedAt: now});
          } else if(b.dataset.rva === 'hide'){
            batch.delete(pubRef(r.uid)); batch.update(ref(r.uid), {status: 'hidden', decidedAt: now});
          } else { batch.delete(pubRef(r.uid)); batch.delete(ref(r.uid)) }
          await batch.commit();
        } catch(x){ console.error(x); b.disabled = false; alert('Could not save. Check that the Firestore rules are published.') }
      };
    }, x => { console.error(x); el.innerHTML = '<p class="err">Could not load reviews. Check that the Firestore rules are published.</p>' });
  }

  window.Reviews = {mount, onClasses, openForm, adminMount, COURSE_NAMES};
})();
