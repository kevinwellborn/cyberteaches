// AP Cybersecurity Classroom Edition: the student course page.
// Routes: #home · #L1.1 (Learn) · #L1.1/3 (challenge 3) · #L1.1/done · #R1 (Unit 1 review: study guide + quiz)
// · #CTF1 (Unit 1 Capture the Flag, ctf-ui.js) · #badges (badge book: case badges + CTF trophies, cases.js)
// Progress is saved in this browser (localStorage) and, when signed in, to the student's account and class roster
// (users/{uid}.cy.stars and classes/{code}/students/{uid}.cy.stars) so the teacher sees it on the Teacher Dashboard.
(function(){
'use strict';
const Cloud = window.Cloud, CY = window.CY;
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const KEY = 'cyberteaches:apcyber';
const uStyle = u => { const x = CY.unitOf(u) || CY.UNITS[0]; return `--u:${x.color};--u-soft:color-mix(in srgb, ${x.color} 14%, var(--panel))` };
const starsTxt = n => n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '☆☆☆';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

// ---------- progress ----------
let data = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch(e){ return {} } })();
data.stars = data.stars || {}; data.learned = data.learned || {}; data.reviews = data.reviews || {}; data.ctf = data.ctf || {};
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
let cloudTimer = null, cloudDirty = false;
function saveCloud(now){
  cloudDirty = true; clearTimeout(cloudTimer);
  const go = () => { if(!cloudDirty || !Cloud || !Cloud.user || !Cloud.saveCy) return; cloudDirty = false;
    Cloud.saveCy({stars: data.stars, reviews: data.reviews, ctf: data.ctf}).catch(e => { console.error('Could not save AP Cybersecurity progress', e); cloudDirty = true }) };
  if(now) go(); else cloudTimer = setTimeout(go, 8000);
}
addEventListener('pagehide', () => saveCloud(true));
document.addEventListener('visibilitychange', () => { if(document.hidden) saveCloud(true) });
function award(c, stars){
  if((data.stars[c.key] || 0) >= stars) return false;
  data.stars[c.key] = stars; saveLocal(); saveCloud(false); return true;
}

// ---------- locks ----------
// Signed out or not in a class: Unit 1 is open. In a class: only the lessons the teacher opened (classes/{code}.cyOpen,
// Lesson 1.1 by default). Approved teachers and the admin see every lesson.
let classDoc = null, staff = false, inClass = false, classOpen = new Set([CY.FIRST]), locksReady = !Cloud || !Cloud.enabled, lockTimer = null, staffPending = false;
const isLocked = id => {
  if(staff) return false;
  if(!inClass) return +id.split('.')[0] !== 1;
  return !classOpen.has(id);
};
const lockMsg = id => !Cloud || !Cloud.user ? 'Unit 1 is open to everyone. The other units open for students in a teacher\'s class: sign in and join your class.'
  : !inClass ? 'Unit 1 is open to everyone. The other units open for students in a teacher\'s class: join your class with the code from your teacher.'
  : 'Your teacher opens each lesson for your class when it is time. Ask your teacher!';

// ---------- home ----------
function lessonRow(o){
  const L = CY.get(o.id);
  if(!L) return `<div class="lessonrow soon"><span class="num">${o.id}</span><span class="t"><b>${esc(o.title)}</b><small>Coming soon</small></span><span class="st">⏳</span></div>`;
  const locked = isLocked(o.id), solved = CY.solved(data.stars, o.id), n = L.challenges.length, done = solved === n;
  const dots = `<span class="dots" aria-hidden="true">${L.challenges.map(c => `<i class="s${data.stars[c.key] || 0}"></i>`).join('')}</span>`;
  if(locked) return `<div class="lessonrow locked" title="${esc(lockMsg(o.id))}"><span class="num">${o.id}</span><span class="t"><b>${esc(L.title)}</b><small>${esc(L.tagline || '')}</small></span><span class="st">🔒 Locked</span></div>`;
  const k = CY.caseOf(o.id);
  return `<a class="lessonrow${done ? ' done' : ''}" href="#L${o.id}"><span class="num">${done && k ? `<span class="minibadge" title="Case closed: ${esc(k.badge)} badge">${k.icon}</span>` : o.id}</span><span class="t"><b>${esc(L.title)}</b><small>${k ? `🗂️ ${esc(k.name)} · ${esc(k.client)}` : esc(L.tagline || '')}</small></span>
    <span class="st">${dots}${solved}/${n}${solved ? `<span class="sc" title="Lesson score out of 100">${CY.score(data.stars, o.id)}</span>` : ''}</span></a>`;
}
// ---------- career path, badges and Capture the Flag (cases.js, ctf.js, ctf-ui.js) ----------
// Promotion banner: shown once when the job title goes up (data.career = the last title index this browser showed).
function promoted(r){
  if(data.career == null || data.career > r.i){ data.career = r.i; saveLocal(); return '' }
  if(r.i === data.career) return '';
  data.career = r.i; saveLocal(); setTimeout(sparkle, 200);
  return `<section class="promo" role="status"><div class="pic">${r.icon}</div><div><span class="label">${esc(CY.AGENCY)} · promotion</span><h2>You were promoted to ${esc(r.name)}!</h2><p>${esc(r.about)} You have closed ${plural(r.cases, 'case')}.</p></div></section>`;
}
// A unit's Capture the Flag opens with the unit's last lesson (Unit 1 for everyone, like the lessons).
const ctfOpen = u => { const last = CY.OUTLINE.filter(o => o.unit === +u).slice(-1)[0]; return !!(CY.ctfOf && CY.ctfOf(u) && last && CY.ready(last.id) && !isLocked(last.id)) };
function ctfRow(u){
  const C = CY.ctfOf && CY.ctfOf(u); if(!C) return '';
  if(!ctfOpen(u)) return `<div class="lessonrow locked review ctfrow"><span class="num">🚩</span><span class="t"><b>Unit ${u} Capture the Flag: ${esc(C.title)}</b><small>Opens with the last lesson of the unit.</small></span><span class="st">🔒 Locked</span></div>`;
  const pts = CY.ctfPoints(data.ctf, u), found = CY.ctfFound(data.ctf, u), n = C.tasks.length;
  return `<a class="lessonrow review ctfrow${found === n ? ' done' : ''}" href="#CTF${u}"><span class="num">🚩</span><span class="t"><b>Unit ${u} Capture the Flag: ${esc(C.title)}</b><small>Find ${n} hidden flags in made-up logs, emails, files and web pages</small></span>
    <span class="st">${found ? `${found}/${n} flags · <span class="sc" title="Points out of ${CY.ctfMax(u)}">${pts}</span>` : `${CY.ctfMax(u)} points`}</span></a>`;
}
function trophyFor(u){ const C = CY.ctfOf(u), f = CY.ctfFound(data.ctf, u), n = C.tasks.length; return f === n ? ['gold', '🏆', 'Gold: every flag'] : f >= Math.ceil(n / 2) ? ['silver', '🥈', 'Silver: half the flags'] : f ? ['bronze', '🥉', 'Bronze: first flag'] : null }
function renderBadges(){
  document.title = 'Badge book | AP Cybersecurity Classroom Edition';
  const r = CY.career(data.stars), got = CY.LESSONS.filter(L => CY.done(data.stars, L.id)).length;
  app.innerHTML = `<div class="lhead"><div><span class="kick" style="color:var(--accent)">${esc(CY.AGENCY)}</span><h1>🏅 Badge book</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
    <section class="rankcard career"><div class="ricon">${r.icon}</div><div class="rk"><span class="label">Your job title</span><h2>${esc(r.name)}</h2><small class="muted">${esc(r.about)}</small></div><div class="cstats"><span><b>${got}</b>/${CY.LESSONS.length} case badges</span></div></section>
    ${CY.UNITS.map(u => { const C = CY.ctfOf && CY.ctfOf(u.u), t = C ? trophyFor(u.u) : null;
      return `<section class="card bbook" style="${uStyle(u.u)}"><h2>Unit ${u.u}: ${esc(u.title)}</h2><div class="bgrid">${CY.OUTLINE.filter(o => o.unit === u.u).map(o => { const k = CY.caseOf(o.id), on = CY.done(data.stars, o.id);
        return `<a class="bcell${on ? ' on' : ''}" href="#L${o.id}" title="${on ? 'Earned' : 'Close this case to earn it'}">${CY.badgeSVG(o.id, on, 84)}<b>${esc(k ? k.badge : o.title)}</b><small>${on ? 'Case closed' : `${CY.solved(data.stars, o.id)}/${(CY.get(o.id) || {challenges: []}).challenges.length} evidence`}</small></a>` }).join('')}
        ${C ? `<a class="bcell trophy ${t ? t[0] + ' on' : ''}" href="#CTF${u.u}" title="Unit ${u.u} Capture the Flag"><span class="tro">${t ? t[1] : '🚩'}</span><b>${esc(C.title)}</b><small>${t ? t[2] : 'Capture the Flag'} · ${CY.ctfFound(data.ctf, u.u)}/${C.tasks.length}</small></a>` : ''}</div></section>` }).join('')}`;
  scrollTo(0, 0);
}
function caseCard(L){
  const k = CY.caseOf(L.id); if(!k) return '';
  const closed = CY.done(data.stars, L.id);
  return `<section class="casefile${closed ? ' closed' : ''}"><div class="tab">🗂️ ${esc(k.no)}</div><div class="cf-in"><div class="cf-badge">${CY.badgeSVG(L.id, closed, 72)}</div><div><span class="label">Client: ${esc(k.client)}</span><h2>${esc(k.name)}</h2><p>${esc(k.brief)}</p>
    <small class="muted">${closed ? `✅ Case closed. You earned the <b>${esc(k.badge)}</b> badge.` : `Learn the facts below, then solve all ${L.challenges.length} challenges (your evidence) to close the case and earn the <b>${esc(k.badge)}</b> badge.`}</small></div></div>${closed ? '<div class="stamp">CLOSED</div>' : ''}</section>`;
}

function renderHome(){
  document.title = 'Free AP Cybersecurity Curriculum for Teachers: Classroom Edition with Labs | CyberTeaches';
  const stars = CY.total(data.stars), r = CY.career(data.stars), pct = r.next ? (r.cases - r.min) / (r.next.at - r.min) * 100 : 100;
  const promo = promoted(r), badges = CY.LESSONS.filter(L => CY.done(data.stars, L.id)).length, trophies = CY.CTF ? CY.CTF.filter(c => CY.ctfFound(data.ctf, c.u)).length : 0;
  const nextL = CY.LESSONS.find(L => !isLocked(L.id) && !CY.done(data.stars, L.id));
  const signedOut = Cloud && Cloud.enabled && Cloud.ready && !Cloud.user;
  app.innerHTML = `<section class="hero">
      <div><span class="label" style="color:#8FE3D9">CyberTeaches · Classroom Edition</span>
        <h1>AP Cybersecurity<small>Hands-on lessons for the classroom</small></h1>
        <p>Think like a defender. Spot phishing, catch fake login pages, read logs, build firewall rules and crack weak passwords, one lesson at a time. Every lesson has a short Learn step and at least 10 challenges.</p>
        <div class="acts">${nextL ? `<a class="btn gold" href="#L${nextL.id}">${CY.solved(data.stars, nextL.id) ? 'Continue' : 'Start'} Lesson ${nextL.id}</a>` : ''}
          <a class="btn" href="../teacher.html">Teacher Dashboard</a><a class="btn" href="../resources/apcyber/">Lesson plans and slides</a></div></div>
      <div class="radar" aria-hidden="true"><div class="sweep"></div><span class="dot" style="left:64%;top:28%"></span><span class="dot" style="left:30%;top:62%;animation-delay:1.3s"></span><span class="dot" style="left:72%;top:70%;animation-delay:2.6s"></span><div class="shield">🛡️</div></div>
    </section>
    <section class="introvid" aria-label="Intro video"><h2>▶ Watch: AP Cybersecurity Classroom Edition in a few minutes</h2><p class="muted">See how the lessons, challenges, stars and the Teacher Dashboard work.</p><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/PnKY5aO0Cv8" title="AP Cybersecurity Classroom Edition intro video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div></section>
    ${promo}<section class="rankcard career"><div class="ricon">${r.icon}</div><div class="rk"><span class="label">${esc(CY.AGENCY)} · your job title</span><h2>${esc(r.name)}</h2>
      <div class="ladder" aria-label="Career path">${CY.CAREER.map((c, k) => `<span class="${k < r.i ? 'past' : k === r.i ? 'now' : ''}" title="${esc(c[1])}: ${c[0]} cases closed">${c[2]}</span>`).join('<i></i>')}</div>
      <div class="bar"><i style="width:${Math.max(2, Math.min(100, pct))}%"></i></div>
      <small class="muted">${r.next ? `Close ${plural(r.next.at - r.cases, 'more case')} to be promoted to ${r.next.icon} ${esc(r.next.name)}. A case closes when you solve every challenge of a lesson.` : 'You reached the top of the career path!'}</small></div>
      <div class="cstats"><span title="Cases closed"><b>${r.cases}</b>/${CY.LESSONS.length} cases</span><span title="Stars earned"><b>${stars}</b> ★</span><a class="btn small" href="#badges">🏅 Badge book <small>${badges + trophies}</small></a></div></section>
    ${signedOut ? `<p class="note">You are not signed in, so your stars are saved only in this browser. <a href="../?next=apcyber">Sign in and join your class</a> so your teacher sees your progress.</p>` : ''}
    ${Cloud && Cloud.user && !inClass && !staff ? `<p class="note">You are signed in but not in a class yet. <a href="../?next=apcyber">Join your class</a> with the code from your teacher. Unit 1 is open to everyone.</p>` : ''}
    <p class="muted" style="margin:0">🗂️ Every lesson is a case. Solve all its challenges to close the case and earn its badge. ⭐ 3 stars = right on the first try · 2 stars = second try · 1 star = solved later. Your lesson score is out of 100. 🚩 Each unit ends with a Capture the Flag.</p>
    ${CY.UNITS.map(u => {
      const os = CY.OUTLINE.filter(o => o.unit === u.u), ls = os.map(o => CY.get(o.id)).filter(Boolean);
      const tot = ls.reduce((t, L) => t + L.challenges.length, 0), sol = ls.reduce((t, L) => t + CY.solved(data.stars, L.id), 0);
      return `<section class="unit" style="${uStyle(u.u)}"><div class="uhead"><span class="ubadge">U${u.u}</span><div><h2>Unit ${u.u}: ${esc(u.title)}</h2><p>${esc(u.blurb)}</p></div>
        <div class="uprog">${tot ? `${sol}/${tot} challenges<div class="bar"><i style="width:${tot ? sol / tot * 100 : 0}%"></i></div>` : 'Coming soon'}</div></div>
        ${os.map(lessonRow).join('')}${reviewRow(u.u)}${ctfRow(u.u)}${certRow(u.u)}</section>${CY.FINAL && u.u === CY.FINAL.units[CY.FINAL.units.length - 1] ? finalRow() : ''}` }).join('')}`;
}

// ---------- unit review: study guide + quiz ----------
// Open when any lesson of the unit is open. Questions: each lesson's classwork multiple-choice questions plus one
// vocabulary question per lesson. Best score is kept (data.reviews.u1 = {best, last, tries, at}) and saved with the stars.
// One total out of 100 for a unit review (academy/score100.js): best multiple-choice try (75) + the graded written
// answers (25) when the quiz had written questions, otherwise the multiple-choice score. review.ucyN holds the written part.
const unitTotal = u => window.Score100 ? Score100.fromUnit(data.reviews['u' + u], ((Cloud && Cloud.profile && Cloud.profile.review) || {})['ucy' + u]) : null;
const reviewOpen = u => CY.LESSONS.some(L => L.unit === u && !isLocked(L.id));
function reviewRow(u){
  const ls = CY.LESSONS.filter(L => L.unit === u); if(!ls.length) return '';
  const r = data.reviews['u' + u];
  if(!reviewOpen(u)) return `<div class="lessonrow locked review"><span class="num">📝</span><span class="t"><b>Unit ${u} Review</b><small>Study guide and unit quiz</small></span><span class="st">🔒 Locked</span></div>`;
  return `<a class="lessonrow review${r && r.best >= 80 ? ' done' : ''}" href="#R${u}"><span class="num">📝</span><span class="t"><b>Unit ${u} Review</b><small>Study guide and a ${reviewQs(u).length}-question unit quiz</small></span>
    <span class="st">${r ? (t => t ? `Total <span class="sc" title="${t.hasW ? `Multiple choice ${t.mc}/${t.mcMax} + written ${t.graded ? t.wr + '/' + t.wrMax : 'not graded yet'}` : 'Best quiz score'} = ${t.total}/100${t.graded ? '' : ' so far'}">${t.total}${t.graded ? '' : '*'}</span>` : `Best <span class="sc" title="Best quiz score out of 100">${r.best}</span>`)(unitTotal(u)) : 'Not taken yet'}</span></a>`;
}
// Unit certificate row: earned when every challenge of the unit is solved.
function certRow(u){
  const ls = CY.LESSONS.filter(L => L.unit === u); if(!ls.length || !reviewOpen(u)) return '';
  const tot = ls.reduce((t, L) => t + L.challenges.length, 0), sol = ls.reduce((t, L) => t + CY.solved(data.stars, L.id), 0), got = sol === tot;
  return `<a class="lessonrow review${got ? ' done' : ''}" href="certificate.html?unit=${u}"><span class="num">🎓</span><span class="t"><b>Unit ${u} certificate</b><small>${got ? 'You earned it! Open it to print or save as a PDF.' : 'Solve every challenge in this unit to earn it.'}</small></span>
    <span class="st">${got ? '🏅 Earned' : `${sol}/${tot}`}</span></a>`;
}
function reviewQs(u){
  const out = [];
  CY.LESSONS.filter(L => L.unit === u).forEach(L => {
    ((L.teacher || {}).classwork || {}).D && L.teacher.classwork.D.forEach((d, i) => out.push({id: L.id + '-d' + i, lesson: L.id, q: d.q, a: d.a, c: d.c}));
    const v = L.vocab[hash(L.id) % L.vocab.length], others = shuffle(L.vocab.filter(w => w !== v), hash(L.id + 'v')).slice(0, 3).map(w => w[0]);
    out.push({id: L.id + '-v', lesson: L.id, q: `Which word means: "${v[1]}"?`, a: [v[0], ...others], c: 0});
  });
  return out;
}
function renderReview(u){
  const unit = CY.unitOf(u), ls = CY.LESSONS.filter(L => L.unit === u), qs = reviewQs(u), r = data.reviews['u' + u];
  document.title = `Unit ${u} Review: ${unit.title} | AP Cybersecurity Classroom Edition`;
  const order = q => shuffle(q.a.map((_, i) => i), hash(q.id + ((r && r.tries) || 0)));
  // Part 2, written answers (academy/apcyber/written.js), only while the AI helpers are on. Drafts stay in this browser;
  // "Check my answers" also sends them to the teacher as review.ucyN.answers (graded on the Teacher Dashboard).
  const wqs = (window.CTAI && CTAI.on() && CY.WRITTEN && CY.WRITTEN[u]) || [], wkey = 'ct-cyw-' + u;
  const wsaved = ((Cloud && Cloud.profile && Cloud.profile.review) || {})['ucy' + u] || {};
  let wdraft = {}; try { wdraft = JSON.parse(localStorage.getItem(wkey) || 'null') || wsaved.answers || {} } catch(e){}
  const wprev = wsaved.written && wsaved.written.scores ? wsaved.written : null;
  app.innerHTML = `<div style="${uStyle(u)}">
    <div class="lhead"><div><span class="kick">UNIT ${u} REVIEW</span><h1>${esc(unit.title)}</h1></div><span class="spacer"></span><button class="btn small" id="printBtn" type="button">🖨️ Print study guide</button><a class="btn small" href="#home">All lessons</a></div>
    <section class="card"><h2>📘 Study guide</h2><p class="muted" style="margin-top:0">Read the big idea and the words for each lesson, then take the unit quiz below. ${r ? (t => t && t.hasW ? `Your total so far: <b>${t.total}</b> out of 100 (best quiz try + written answers${t.graded ? '' : ', not graded yet'}).` : `Your best score so far: <b>${r.best}</b> out of 100 (${plural(r.tries, 'try')}).`)(unitTotal(u)) : ''}</p>
      ${ls.map(L => `<details class="guide" ${ls.length <= 6 ? 'open' : ''}><summary><b>Lesson ${L.id}: ${esc(L.title)}</b></summary>
        <p><b>Big idea:</b> ${esc(L.recap)}</p>
        <ul class="gvocab">${L.vocab.map(w => `<li><b>${esc(w[0])}</b>: ${esc(w[1])}${w[2] ? ` <small lang="es">(${esc(w[2])})</small>` : ''}</li>`).join('')}</ul>
        ${L.frames ? `<p class="muted" style="margin:6px 0 0">Say it: ${L.frames.map(f => '“' + esc(f) + '”').join(' ')}</p>` : ''}</details>`).join('')}</section>
    <section class="card" id="quiz"><h2>📝 Unit ${u} quiz</h2><p class="muted" style="margin-top:0">${qs.length} questions. Choose one answer for each, then check your score. You can try again; your best score is kept.</p>
      <ol class="rq">${qs.map((q, k) => `<li data-k="${k}"><p class="q">${esc(q.q)} <small class="muted">(Lesson ${q.lesson})</small></p>
        <div class="ropts">${order(q).map(i => `<label><input type="radio" name="q${k}" value="${i}"> <span>${esc(q.a[i])}</span></label>`).join('')}</div><p class="rfb"></p></li>`).join('')}</ol>
      ${wqs.length ? `<h3 class="wq-h">✍️ Part 2: Written answers</h3><p class="muted" style="margin-top:0">Answer in your own words, in 2 to 4 sentences. Use the sentence starter if it helps. ${Cloud && Cloud.user ? 'Your answers are sent to your teacher when you check your answers, and your teacher grades them (with help from the AI coach).' : 'Sign in to send your answers to your teacher.'} Press <b>Get AI feedback</b> to see which ideas you have so far.</p>
      ${wprev ? `<div class="wq-grade card"><b>Your written answers were graded</b> <small class="muted">(${wprev.by === 'teacher' ? 'by your teacher' : 'by the AI coach, your teacher can change it'})</small>${r && window.Score100 ? Score100.box(unitTotal(u), {mcLabel: 'Multiple choice (best try)', wLabel: 'Written answers'}) : ''}${wprev.fb.map((f, i) => f ? `<p style="margin:6px 0 0"><b>Question ${i + 1}:</b> ${esc(f)}</p>` : '').join('')}</div>` : ''}
      <ol class="rq wq">${wqs.map((q, i) => `<li><p class="q">${esc(q.q)}</p><p class="muted" style="margin:4px 0"><b>Sentence starter:</b> ${esc(q.frame)}</p>
        <textarea id="wq${i}" rows="5" maxlength="1500" aria-label="Written answer ${i + 1}">${esc(wdraft['qo' + i] || '')}</textarea><div class="ctai-frq" data-part="${i}"></div></li>`).join('')}</ol>` : ''}
      <div class="check"><button class="btn primary" id="rqCheck" type="button">Check my answers</button><span class="muted" id="rqLeft"></span></div>
      <div id="rqResult"></div></section></div>`;
  $('#printBtn').onclick = () => { app.querySelectorAll('details.guide').forEach(d => d.open = true); print() };
  const left = () => { const n = qs.filter((q, k) => !app.querySelector(`input[name="q${k}"]:checked`)).length; $('#rqLeft').textContent = n ? plural(n, 'question') + ' left' : 'All answered'; return n };
  app.querySelector('.rq').onchange = left; left();
  // "Left page" count + the class's full-screen switch (academy/focus.js), saved with this try in data.reviews.uN.
  const fkey = 'cy-r' + u;
  if(!staff && inClass && Cloud && Cloud.user && window.Focus) Focus.start(fkey, {active: () => location.hash === '#R' + u && !!$('#rqCheck') && !$('#rqCheck').disabled});
  const wans = () => { const a = {}; wqs.forEach((q, i) => { const v = $('#wq' + i).value.trim(); if(v) a['qo' + i] = v.slice(0, 1500) }); return a };
  wqs.forEach((q, i) => { $('#wq' + i).oninput = () => { try { localStorage.setItem(wkey, JSON.stringify(wans())) } catch(e){} } });
  if(wqs.length) CTAI.frq(app.querySelector('.wq'), {exam: 'cyclass-' + u, answer: p => $('#wq' + p).value, note: 'The AI coach can make mistakes. Your teacher gives the final grade.'});
  $('#rqCheck').onclick = () => {
    if(window.Focus) Focus.pause();   // the confirm box takes the focus: not leaving the page
    const sk = window.Focus ? Focus.skipIn(app) : [], goOn = !(left() || sk.length) || (window.Focus ? Focus.askSkip(sk, 'answers') : confirm('Some questions have no answer. They get 0 points, so this might lower your grade. Are you sure you want to submit?'));   // lists the skipped questions (Kevin 2026-12-16) if(window.Focus) Focus.resume(); if(!goOn) return;
    let right = 0;
    qs.forEach((q, k) => { const li = app.querySelector(`li[data-k="${k}"]`), sel = app.querySelector(`input[name="q${k}"]:checked`), ok = sel && +sel.value === q.c;
      if(ok) right++; li.classList.toggle('right', !!ok); li.classList.toggle('wrong', !ok);
      li.querySelector('.rfb').innerHTML = ok ? '✅ Right' : `❌ The answer is: <b>${esc(q.a[q.c])}</b>` });
    const score = Math.round(right / qs.length * 100), prev = data.reviews['u' + u] || {best: 0, tries: 0};
    const away = window.Focus && Focus.tracking(fkey) ? Focus.data(fkey) : null;
    data.reviews['u' + u] = {best: Math.max(prev.best || 0, score), last: score, tries: (prev.tries || 0) + 1, at: Date.now(), ...(wqs.length || prev.w ? {w: wqs.length || prev.w} : {}), ...(away || {})};   // w = written questions shown (academy/score100.js)
    if(away) Focus.finish(fkey);
    saveLocal(); saveCloud(true);
    const wa = wans(), sent = Object.keys(wa).length && Cloud && Cloud.user && Cloud.saveReview;
    if(sent) Cloud.saveReview('cy' + u, {score, total: 100, missed: [], answers: wa}).catch(e => { console.error('Could not send the written answers', e); const w = $('#wqSent'); if(w) w.textContent = 'Your written answers could not be sent. Check your internet and press Check again.' });
    const tNow = window.Score100 ? Score100.calc(score, Object.keys(wa).length ? null : wprev, wqs.length > 0, wqs.length > 0 && !Object.keys(wa).length && !wprev) : null;   // this try + the written answers
    $('#rqResult').innerHTML = `<div class="card donebox" style="margin-top:14px"><h2>${score >= 90 ? '🏆' : score >= 70 ? '👍' : '📘'} ${right} of ${qs.length} right</h2>${tNow ? Score100.box(tNow, {mcLabel: 'Multiple choice (this try)', wLabel: 'Written answers', pendingText: sent ? 'sent to your teacher, not graded yet' : 'not sent: sign in to send them to your teacher'}) : `<p><b>${score} / 100</b></p>`}
      <p>${score >= 90 ? 'Excellent! You are ready for the unit test.' : score >= 70 ? 'Good work. Review the questions you missed in the study guide.' : 'Read the study guide again, then try the quiz once more.'} Best multiple-choice try: <b>${data.reviews['u' + u].best}</b> / 100.</p>${sent ? '<p id="wqSent">✍️ Your written answers were sent to your teacher.</p>' : ''}
      <div class="acts"><button class="btn" id="rqAgain" type="button">Try again (new order)</button><a class="btn primary" href="#home">All lessons</a></div></div>`;
    $('#rqCheck').disabled = true; app.querySelectorAll('.rq input, .wq textarea').forEach(i => i.disabled = true);
    $('#rqAgain').onclick = () => renderReview(u);
    $('#rqResult').scrollIntoView({behavior: 'smooth', block: 'center'});
  };
  scrollTo(0, 0);
}

// Icons for the Semester Final section (drawn here, no image files): a shield with an exam sheet, an open book, a clipboard.
const ICON_FINAL = '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path d="M32 4 8 13v17c0 15 10 26 24 30 14-4 24-15 24-30V13Z" fill="#fff" opacity=".95"/><path d="M32 9 13 16v14c0 12 8 21 19 25 11-4 19-13 19-25V16Z" fill="#C62828"/><rect x="21" y="19" width="22" height="27" rx="3" fill="#fff"/><path d="M25 26h9M25 32h14M25 38h11" stroke="#C62828" stroke-width="2.6" stroke-linecap="round"/><circle cx="43" cy="43" r="8" fill="#F5B300" stroke="#fff" stroke-width="2"/><path d="m39.5 43 2.5 2.5 4.5-5" stroke="#5A1A00" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_BOOK = '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><path d="M4 9c5-2 10-2 16 1v23c-6-3-11-3-16-1Z" fill="#FDE2E1" stroke="#B42318" stroke-width="2" stroke-linejoin="round"/><path d="M36 9c-5-2-10-2-16 1v23c6-3 11-3 16-1Z" fill="#fff" stroke="#B42318" stroke-width="2" stroke-linejoin="round"/><path d="M24 15c3-1 6-1 8 0M24 20c3-1 6-1 8 0M24 25c3-1 6-1 8 0" stroke="#B42318" stroke-width="1.6" stroke-linecap="round"/></svg>';
const ICON_EXAM = '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect x="7" y="6" width="26" height="31" rx="4" fill="#fff" stroke="#B42318" stroke-width="2"/><rect x="14" y="3" width="12" height="6" rx="2" fill="#B42318"/><path d="m12 17 2 2 4-4M12 26l2 2 4-4" stroke="#1E8A57" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 17h8M21 26h8" stroke="#B42318" stroke-width="2" stroke-linecap="round"/></svg>';
// ---------- Semester 1 Final study guide (academy/apcyber/final-guide.js, route #G1) ----------
// Opens like the unit reviews (when a lesson of Units 1-3 is open), unless the teacher closed it (classes/{code}.cyGuideOff).
// Review of each lesson's big idea and words, then a practice set in the final's style with NEW questions (answers and reasons
// show after "Check my answers"), and 2 written practice questions with AI feedback and sample answers.
// The practice score (out of 100) is saved as review.gcyf1 (Cloud.saveGuide, with the "Left page" count from academy/focus.js).
const GX = () => CY.FGUIDE;
const guideOpen = () => staff || (FX() && FX().units.some(reviewOpen) && !(inClass && classDoc && classDoc.cyGuideOff));
const guideEntry = () => (((Cloud && Cloud.profile && Cloud.profile.review) || {})['g' + GX().key]) || null;
function guideRow(){
  if(!GX()) return '';
  const G = GX(), e = guideEntry();
  if(!guideOpen()) return `<div class="lessonrow locked review"><span class="num">${ICON_BOOK}</span><span class="t"><b>${esc(G.title)}</b><small>${inClass && classDoc && classDoc.cyGuideOff ? 'Your teacher has not opened it yet.' : 'Opens with the Unit 1 to 3 lessons.'}</small></span><span class="st">🔒 Locked</span></div>`;
  return `<a class="lessonrow review${e && e.best >= 80 ? ' done' : ''}" href="#G1"><span class="num">${ICON_BOOK}</span><span class="t"><b>${esc(G.title)}</b><small>Review Units ${G.units.join(', ')}: big ideas, words, ${G.mc.length} practice questions and ${G.written.length} written answers</small></span>
    <span class="st">${e ? `Best <span class="sc" title="Best practice score out of 100">${e.best}</span>` : 'Not done yet'}</span></a>`;
}
function renderGuide(){
  const G = GX(), e = guideEntry(), tries = e ? e.tries || 0 : 0, seed = finalUid() + ':g:' + tries;
  document.title = `${G.title} | AP Cybersecurity Classroom Edition`;
  const blocks = [], seen = {};
  G.mc.forEach(q => { if(!q.set){ blocks.push({qs: [q]}); return } if(!seen[q.set]){ seen[q.set] = {set: q.set, qs: []}; blocks.push(seen[q.set]) } seen[q.set].qs.push(q) });
  const order = q => shuffle(q.a.map((_, i) => i), hash(seed + q.id));
  let num = 0;
  const qHtml = q => { const k = num++; return `<li data-id="${q.id}" value="${k + 1}"><div class="q">${q.q} <small class="muted">(Lesson ${q.l})</small></div>
    <div class="ropts">${order(q).map(i => `<label><input type="radio" name="${q.id}" value="${i}"> <span>${q.a[i]}</span></label>`).join('')}</div><p class="rfb"></p></li>` };
  const ai = window.CTAI && CTAI.on(), wkey = 'ct-cyfg-' + finalUid();
  let wdraft = {}; try { wdraft = JSON.parse(localStorage.getItem(wkey) || 'null') || {} } catch(x){}
  const teacherWord = staff ? `<p class="note">For teachers: <a class="btn small" href="../resources/apcyber/final-study-guide/study-guide-digital.docx" download="semester-1-final-study-guide-digital.docx">⬇ Digital copy (Word) for Google Classroom</a> <button class="btn small" id="fgKey" type="button">Answer key (Word)</button></p>` : '';
  app.innerHTML = `<div class="finalwrap"><div class="lhead"><div><span class="kick">AP CYBERSECURITY · UNITS ${G.units.join(', ')}</span><h1>${esc(G.title)}</h1></div><span class="spacer"></span><button class="btn small" id="printBtn" type="button">🖨️ Print</button><a class="btn small" href="#home">All lessons</a></div>
    ${teacherWord}
    <p class="muted">Get ready for the ${esc(FX() ? FX().title : 'final exam')}. Read the big ideas and words, then try the practice questions. They are in the same style as the final (scenarios, logs, rule lists), but they are different questions. ${e ? `Your best practice score: <b>${e.best}</b> out of 100 (${plural(e.tries, 'try')}).` : ''}</p>
    ${G.units.map(u => { const unit = CY.unitOf(u), ls = CY.LESSONS.filter(L => L.unit === u);
      return `<section class="card" style="${uStyle(u)}"><h2>Unit ${u}: ${esc(unit.title)}</h2>${ls.map(L => `<details class="guide"><summary><b>Lesson ${L.id}: ${esc(L.title)}</b></summary>
        <p><b>Big idea:</b> ${esc(L.recap)}</p><ul class="gvocab">${L.vocab.map(w => `<li><b>${esc(w[0])}</b>: ${esc(w[1])}${w[2] ? ` <small lang="es">(${esc(w[2])})</small>` : ''}</li>`).join('')}</ul></details>`).join('')}</section>` }).join('')}
    <section class="card"><h2>📝 Practice: ${G.mc.length} questions</h2><p class="muted" style="margin-top:0">Choose the best answer. Then press <b>Check my answers</b> to see what is right and why. You can try again.</p>
      <ol class="rq fxq">${blocks.map(b => b.set ? `</ol><div class="fxset"><p class="fxsetlab">Questions ${num + 1} to ${num + b.qs.length} are about this scenario.</p>${G.sets[b.set]}<ol class="rq fxq">${b.qs.map(qHtml).join('')}</ol></div><ol class="rq fxq">` : b.qs.map(qHtml).join('')).join('')}</ol>
      <h3 class="wq-h">✍️ Written practice</h3><p class="muted" style="margin-top:0">Answer each part in full sentences. Use the sentence starter if it helps.${ai ? ' Press <b>Get AI feedback</b> to see which ideas you have so far.' : ''} After you check, you can see a sample answer.</p>
      <ol class="rq wq">${G.written.map((q, i) => `<li><p class="q">${esc(q.q)}</p><p class="muted" style="margin:4px 0"><b>Sentence starter:</b> ${esc(q.frame)}</p>
        <textarea id="gw${i}" rows="6" maxlength="1500" aria-label="Written practice ${i + 1}">${esc(wdraft['qo' + i] || '')}</textarea><div class="ctai-frq" data-part="${i}"></div>
        <details class="fgsample" hidden><summary>Sample answer and what earns each point</summary><ol>${q.points.map(p => `<li>${esc(p)}</li>`).join('')}</ol><p><b>Sample:</b> ${esc(q.sample)}</p></details></li>`).join('')}</ol>
      <div class="check"><button class="btn primary" id="fgCheck" type="button">Check my answers</button><span class="muted" id="fgLeft"></span></div><div id="fgResult"></div></section></div>`;
  app.querySelectorAll('.fxq:empty').forEach(o => o.remove());
  $('#printBtn').onclick = () => { app.querySelectorAll('details.guide').forEach(d => d.open = true); print() };
  const kb = $('#fgKey'); if(kb) kb.onclick = () => window.KeyLock ? KeyLock.run(kb, () => KeyLock.download('../resources/apcyber/final-study-guide/', 'semester-1-final-study-guide-answer-key.docx')) : null;
  const left = () => { const n = G.mc.filter(q => !app.querySelector(`input[name="${q.id}"]:checked`)).length; $('#fgLeft').textContent = n ? plural(n, 'question') + ' left' : 'All answered'; return n };
  app.querySelector('.finalwrap .fxq').closest('.card').onchange = left; left();
  G.written.forEach((q, i) => { $('#gw' + i).oninput = () => { const a = {}; G.written.forEach((x, j) => { const v = $('#gw' + j).value.trim(); if(v) a['qo' + j] = v.slice(0, 1500) }); try { localStorage.setItem(wkey, JSON.stringify(a)) } catch(x){} } });
  if(ai) CTAI.frq(app.querySelector('.wq'), {exam: 'cyfguide-1', answer: p => $('#gw' + p).value, note: 'The AI coach can make mistakes. This is practice: it is not graded.'});
  const fkey = 'g' + G.key;   // the same key Cloud.saveGuide uses, so the "Left page" count goes with the score
  if(!staff && inClass && Cloud && Cloud.user && window.Focus) Focus.start(fkey, {active: () => location.hash === '#G1' && !!$('#fgCheck') && !$('#fgCheck').disabled});
  $('#fgCheck').onclick = () => {
    if(window.Focus) Focus.pause();
    const goOn = !left() || (window.Focus ? Focus.askSkip(Focus.skipIn(app, {written: false}), 'answers') : confirm('Some questions have no answer. They get 0 points, so this might lower your grade. Are you sure you want to submit?'));   // lists the skipped questions (Kevin 2026-12-16) if(window.Focus) Focus.resume(); if(!goOn) return;
    let right = 0; const missLessons = {};
    G.mc.forEach(q => { const li = app.querySelector(`li[data-id="${q.id}"]`), sel = app.querySelector(`input[name="${q.id}"]:checked`), ok = sel && +sel.value === q.c;
      if(ok) right++; else missLessons[q.l] = (missLessons[q.l] || 0) + 1;
      li.classList.toggle('right', !!ok); li.classList.toggle('wrong', !ok);
      li.querySelector('.rfb').innerHTML = (ok ? '✅ Right. ' : `❌ The answer is: <b>${q.a[q.c]}</b>. `) + (q.why || '') });
    const score = Math.round(right / G.mc.length * 100);
    app.querySelectorAll('.fgsample').forEach(d => d.hidden = false);
    $('#fgCheck').disabled = true; app.querySelectorAll('.fxq input').forEach(i => i.disabled = true);
    const weak = Object.keys(missLessons).sort((a, b) => CY.order(a) - CY.order(b));
    const save = !staff && Cloud && Cloud.user && Cloud.saveGuide;
    $('#fgResult').innerHTML = `<div class="card donebox" style="margin-top:14px"><h2>${score >= 90 ? '🏆' : score >= 70 ? '👍' : '📘'} ${right} of ${G.mc.length} right: ${score} / 100</h2>
      <p>${score >= 90 ? 'Excellent! You are ready for the final.' : score >= 70 ? 'Good work. Review the lessons below, then try again.' : 'Read the big ideas and words again, then try once more.'}</p>
      ${weak.length ? `<p><b>Review:</b> ${weak.map(id => { const L = CY.get(id); return `<a href="#L${id}">${id} ${esc(L ? L.title : '')}</a>` }).join(', ')}</p>` : ''}
      <p class="muted">Look at the sample written answers under each written question.</p><p id="fgSaved" class="muted">${save ? 'Saving your score…' : staff ? 'Teacher preview: not saved.' : 'Sign in to send your score to your teacher.'}</p>
      <div class="acts"><button class="btn" id="fgAgain" type="button">Try again (new order)</button><a class="btn primary" href="#home">All lessons</a></div></div>`;
    $('#fgAgain').onclick = () => renderGuide();
    if(save) Cloud.saveGuide(G.key, {score, total: 100}).then(() => { if(window.Focus) Focus.finish(fkey); const s = $('#fgSaved'); if(s) s.textContent = '✓ Your score was sent to your teacher.' },
      x => { console.error('Could not save the study guide score', x); const s = $('#fgSaved'); if(s) s.textContent = 'Your score could not be sent. Check your internet and try again.' });
    $('#fgResult').scrollIntoView({behavior: 'smooth', block: 'center'});
  };
  scrollTo(0, 0);
}

// ---------- Semester 1 Final Exam (academy/apcyber/final.js, route #F1) ----------
// Opens only when the teacher opens it for the class (classes/{code}.cyOpen includes 'F1'); teachers and the admin can
// always preview it (with a "Show answer key" switch), but their answers are not saved. One turn-in per student: the
// score goes to review.ucyf1 on the student's record and the class roster (Cloud.saveReview, with the REST fallback for
// school networks). The teacher can allow a retake (classes/{code}.cyRetake[uid] = the tries count it allows).
// Part B written answers are graded on the Teacher Dashboard with the AI coach; the final score appears once they are graded.
const FX = () => CY.FINAL;
const finalOpen = () => staff || (inClass && classOpen.has(FX().id));
const finalLockMsg = () => !Cloud || !Cloud.user ? 'The final exam is for students in a teacher\'s class. Sign in and join your class.'
  : !inClass ? 'The final exam is for students in a teacher\'s class. Join your class with the code from your teacher.'
  : 'Your teacher opens the final exam on exam day.';
const finalEntry = () => (((Cloud && Cloud.profile && Cloud.profile.review) || {})['u' + FX().key]) || null;
const finalUid = () => (Cloud && Cloud.user && Cloud.user.uid) || 'guest';
const finalRetake = e => !!(e && classDoc && classDoc.cyRetake && Cloud && Cloud.user && classDoc.cyRetake[Cloud.user.uid] === e.tries);
const wSum = a => (a || []).reduce((x, y) => x + y, 0);
function finalRow(){
  const F = FX(), e = finalEntry(), open = finalOpen();
  const t = finalCalc(e), fin = t && t.graded ? t.total : null;
  return `<section class="unit finalsec"><div class="uhead"><span class="ubadge">${ICON_FINAL}</span><div><span class="finalpill">⭐ Semester final</span><h2>${esc(F.title)}: Units ${F.units.join(', ').replace(/, (\d)$/, ' and $1')}</h2>
    <p>${F.count()} AP-style multiple-choice questions with scenarios (logs, rules, risk tables) and ${F.written.length} written answers. About ${F.minutes} minutes.</p></div></div>
    ${guideRow()}${open ? `<a class="lessonrow review${e && !finalRetake(e) ? ' done' : ''}" href="#F1"><span class="num">${ICON_EXAM}</span><span class="t"><b>${esc(F.title)}</b><small>${e && !finalRetake(e) ? 'Turned in. Open it to see your score.' : finalRetake(e) ? 'Your teacher allowed a retake.' : staff ? 'Teacher preview: your answers are not saved. Turn on the answer key inside.' : 'Your teacher opened the exam. Take it in one sitting.'}</small></span>
      <span class="st">${e ? (fin != null ? `Total <span class="sc" title="Part A ${t.mc}/${t.mcMax} + Part B ${t.wr}/${t.wrMax} = ${fin}/100">${fin}</span>` : e.score == null ? 'Turned in' : `Part A <span class="sc" title="Multiple choice, out of ${F.mcWeight} points. The total out of 100 comes after Part B is graded.">${t ? t.mc + '/' + t.mcMax : e.score}</span>`) : 'Not taken yet'}</span></a>`
    : `<div class="lessonrow locked review" title="${esc(finalLockMsg())}"><span class="num">${ICON_EXAM}</span><span class="t"><b>${esc(F.title)}</b><small>${esc(finalLockMsg())}</small></span><span class="st">🔒 Locked</span></div>`}</section>`;
}
// Part A blocks: each scenario set stays together (its questions in order), single questions stand alone. The blocks are
// shuffled for each student and turn-in, and so are the choices, so neighbors see different orders.
function finalBlocks(seed){
  const F = FX(), blocks = [], seen = {};
  F.mc.forEach(q => { if(!q.set){ blocks.push({qs: [q]}); return } if(!seen[q.set]){ seen[q.set] = {set: q.set, qs: []}; blocks.push(seen[q.set]) } seen[q.set].qs.push(q) });
  return F.keyView ? blocks : shuffle(blocks, hash(seed + 'blocks'));
}
const finalStoreKey = () => 'ct-cyfinal-' + finalUid();
function renderFinal(){
  const F = FX(), e = finalEntry();
  document.title = `${F.title} | AP Cybersecurity Classroom Edition`;
  if(e && !finalRetake(e) && !staff) return renderFinalResult(e);
  let st = {}; try { st = JSON.parse(localStorage.getItem(finalStoreKey()) || 'null') || {} } catch(x){}
  const tries = e ? e.tries || 0 : 0;
  if(st.tries !== tries){ st = {tries, mc: {}, w: {}} }   // a retake starts blank
  st.mc = st.mc || {}; st.w = st.w || {};
  if(!st.start) return renderFinalIntro(st);
  renderFinalExam(st);
}
function renderFinalIntro(st){
  const F = FX();
  app.innerHTML = `<div class="finalwrap"><div class="lhead"><div><span class="kick">AP CYBERSECURITY CLASSROOM EDITION</span><h1>${esc(F.title)}</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
    <section class="card"><h2>📋 Before you start</h2><ul>
      <li><b>Units ${F.units.join(', ')}</b>: ${F.units.map(u => esc(CY.unitOf(u).title)).join(', ')}.</li>
      <li><b>Part A:</b> ${F.count()} multiple-choice questions (${F.mcWeight} points). Some questions share a scenario, like an email, a log or a firewall rule list.</li>
      <li><b>Part B:</b> ${F.written.length} written answers (${F.writtenWeight} points). Part A + Part B = your total out of 100. Your teacher grades them with help from the AI coach.</li>
      <li><b>Time:</b> about ${F.minutes} minutes. A clock shows the time left. Your answers are saved in this browser as you go, so stay on this computer.</li>
      <li>You turn it in <b>one time</b>. You see your Part A score right away, and your total out of 100 after your teacher grades Part B.</li>
      <li>👀 <b>Stay on this page.</b> Each time you leave it (another tab, another app or window, a side panel or an AI helper) is recorded, with how long, and your teacher sees it.${finalFsOn() ? ' The exam runs in <b>full screen</b>: leaving full screen is recorded too.' : ''}</li></ul>
      ${staff ? `<p class="note">Teacher preview: your answers are not saved. <label><input type="checkbox" id="fxKey"> Show the answer key</label></p>` : ''}
      ${!staff && !(Cloud && Cloud.user) ? '<p class="note">You are not signed in, so your score can\'t go to your teacher.</p>' : ''}
      <div class="check"><button class="btn primary" id="fxStart" type="button">Start the exam</button></div></section></div>`;
  $('#fxStart').onclick = async () => {
    const F = FX(), want = !!($('#fxKey') && $('#fxKey').checked);
    F.keyView = false;
    // Teachers: the answer key is encrypted (academy/apcyber/final-key.js); students' exams are graded by the gradeFinal function.
    if(staff && CY.finalKey){ try { F.K = await CY.finalKey(); F.keyView = want } catch(x){ console.error(x); if(want) alert('The answer key could not be opened. It opens for approved teachers once the answer-key secret is saved (Admin panel).') } }
    st.start = Date.now(); saveFinalLocal(st); renderFinalExam(st) };
  scrollTo(0, 0);
}
function saveFinalLocal(st){ try { localStorage.setItem(finalStoreKey(), JSON.stringify(st)) } catch(x){} }
let finalClock = null;
function renderFinalExam(st){
  const F = FX(), seed = finalUid() + ':' + st.tries, key = !!F.keyView && staff, blocks = finalBlocks(seed);
  const order = q => key ? q.a.map((_, i) => i) : shuffle(q.a.map((_, i) => i), hash(seed + q.id));
  let num = 0;
  const K = F.K, right = q => K ? K.mc[q.id] : -1;
  const qHtml = q => { const k = num++; return `<li data-id="${q.id}" value="${k + 1}"><div class="q">${q.q}</div>
    <div class="ropts">${order(q).map(i => `<label${key && i === right(q) ? ' class="keyright"' : ''}><input type="radio" name="${q.id}" value="${i}"${st.mc[q.id] === i ? ' checked' : ''}> <span>${q.a[i]}</span></label>`).join('')}</div>
    ${key ? `<p class="muted small" style="margin:4px 0 0">✅ ${q.a[right(q)]}. ${K.why[q.id] || ''} <i>(Lesson ${q.l})</i></p>` : ''}</li>` };
  app.innerHTML = `<div class="finalwrap"><div class="lhead"><div><span class="kick">${esc(F.title).toUpperCase()}</span><h1>Part A: Multiple choice</h1></div><span class="spacer"></span>
      <span class="fxclock" id="fxClock" aria-live="off"></span>${staff ? '' : `<button class="btn small" id="fxFs" type="button" title="Show the exam in full screen">⛶ Full screen</button>`}</div>
    ${staff ? '' : `<p class="note fxawaynote" id="fxAway">👀 Leaving this page or clicking outside it is recorded, and your teacher sees it.${st.away && st.away.n ? ` <b>Recorded so far: ${plural(st.away.n, 'time')}.</b>` : ''}</p>`}
    <div class="fxfsgate" id="fxGate" hidden><div class="card"><h2>⛶ Full screen is required</h2><p>Your teacher asked for this exam to run in full screen. Leaving full screen is recorded.</p><button class="btn primary" id="fxGateBtn" type="button">Go back to full screen</button></div></div>
    ${key ? '<p class="note">Answer key view: the right answer is marked green. Students see the questions and choices in a shuffled order.</p>' : ''}
    <section class="card"><p class="muted" style="margin-top:0">Choose the best answer for each question. For a scenario, read it carefully: the questions under it are about that scenario.</p>
      <ol class="rq fxq">${blocks.map(b => b.set ? `</ol><div class="fxset"><p class="fxsetlab">Questions ${num + 1} to ${num + b.qs.length} are about this scenario.</p>${F.sets[b.set]}<ol class="rq fxq">${b.qs.map(qHtml).join('')}</ol></div><ol class="rq fxq">` : b.qs.map(qHtml).join('')).join('')}</ol></section>
    <section class="card"><h2>✍️ Part B: Written answers</h2><p class="muted" style="margin-top:0">Answer every part (a), (b), (c), (d) in your own words, in full sentences. Use the sentence starter if it helps.</p>
      <ol class="rq wq">${F.written.map((q, i) => `<li><p class="q">${esc(q.q)}</p><p class="muted" style="margin:4px 0"><b>Sentence starter:</b> ${esc(q.frame)}</p>
        <textarea id="fw${i}" rows="8" maxlength="1500" aria-label="Written answer ${i + 1}">${esc(st.w['qo' + i] || '')}</textarea>
        ${key ? `<div class="note"><b>Scoring (1 point each):</b><ol>${K.written[i].points.map(p => `<li>${esc(p)}</li>`).join('')}</ol><b>Sample:</b> ${esc(K.written[i].sample)}</div>` : ''}</li>`).join('')}</ol>
      <div class="check"><button class="btn primary" id="fxSubmit" type="button">${staff ? 'Check (preview, not saved)' : 'Turn in my exam'}</button><span class="muted" id="fxLeft"></span></div><p class="err" id="fxErr" role="alert"></p></section></div>`;
  app.querySelectorAll('.fxq:empty').forEach(o => o.remove());
  const left = () => { const n = F.mc.filter(q => st.mc[q.id] == null).length, w = F.written.filter((q, i) => !(st.w['qo' + i] || '').trim()).length;
    $('#fxLeft').textContent = n || w ? `${n ? plural(n, 'question') : ''}${n && w ? ' and ' : ''}${w ? plural(w, 'written answer') : ''} left` : 'All answered'; return n + w };
  app.querySelector('.finalwrap > .card').onchange = (ev => { const t = ev.target; if(t.type === 'radio' && t.closest('.fxq')){ st.mc[t.name] = +t.value; saveFinalLocal(st); left() } });
  F.written.forEach((q, i) => { $('#fw' + i).oninput = ev => { st.w['qo' + i] = ev.target.value.slice(0, 1500); saveFinalLocal(st); left() } });
  left();
  clearInterval(finalClock);
  const tick = () => { const el = $('#fxClock'); if(!el){ clearInterval(finalClock); return }
    const ms = st.start + F.minutes * 60000 - Date.now(), up = ms <= 0, m = Math.floor(Math.abs(ms) / 60000), s = Math.floor(Math.abs(ms) / 1000) % 60;
    el.className = 'fxclock' + (up ? ' up' : ms < 5 * 60000 ? ' low' : '');
    el.textContent = up ? '⏰ Time is up: turn in your exam' : `⏱ ${m}:${String(s).padStart(2, '0')} left` };
  tick(); finalClock = setInterval(tick, 1000);
  fxTrack = staff ? null : {st, since: 0, pause: false};
  if(!staff){
    const fsBtn = $('#fxFs'); if(fsBtn) fsBtn.onclick = () => enterFs();
    $('#fxGateBtn').onclick = () => enterFs();
    if(finalFsOn()){ if(!document.fullscreenElement) enterFs(); fxGate() }
    if(!document.hasFocus() || document.hidden) awayStart();
  }
  $('#fxSubmit').onclick = () => submitFinal(st, left());
  scrollTo(0, 0);
}
async function submitFinal(st, missing){
  const F = FX();
  if(fxTrack) fxTrack.pause = true;   // the confirm box takes the focus: not a page exit
  const go = missing && !staff && window.Focus ? Focus.askSkip(Focus.skipIn(app), 'exam', 'You can\'t change your answers after this.')   // lists the skipped questions (Kevin 2026-12-16)
    : (!missing || confirm(`You still have ${missing} unanswered. Turn in anyway?`)) && (missing || staff || confirm('Turn in your exam? You can\'t change your answers after this.'));
  if(fxTrack){ fxTrack.pause = false; fxTrack.since = 0 }
  if(!go) return;
  const a = st.away || {};
  // kv 2 = choice numbers in this page's order (the server's key matches it). No score here: the page has no answers.
  const answers = {kv: 2, mc: F.mc.map(q => q.id + ':' + (st.mc[q.id] == null ? '-' : st.mc[q.id])).join(','),
    away: a.n || 0, awayS: Math.round((a.ms || 0) / 1000), fsx: a.fs || 0, awayLog: (a.log || []).slice(0, 40).join(',')};
  F.written.forEach((q, i) => { const v = (st.w['qo' + i] || '').trim(); if(v) answers['qo' + i] = v.slice(0, 1500) });
  if(staff || !Cloud || !Cloud.user || !Cloud.saveReview){
    clearInterval(finalClock);
    const K = F.K, missed = K ? F.mc.filter(q => st.mc[q.id] !== K.mc[q.id]).map(q => q.id) : [];
    return renderFinalResult({score: K ? Math.round((F.mc.length - missed.length) / F.mc.length * 100) : null, missed, tries: (st.tries || 0) + 1, answers, preview: true, nokey: !K}) }
  const btn = $('#fxSubmit'), err = $('#fxErr'); btn.disabled = true; err.textContent = ''; btn.textContent = 'Sending…';
  try {
    await Cloud.saveReview(F.key, {score: null, total: 100, missed: [], answers});
    clearInterval(finalClock); fxTrack = null;
    if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    try { localStorage.removeItem(finalStoreKey()) } catch(x){}
    btn.textContent = 'Scoring…';
    await scoreFinal();
    renderFinalResult(finalEntry() || {score: null, missed: [], answers});
  } catch(x){
    console.error('Could not send the final exam', x);
    btn.disabled = false; btn.textContent = 'Try again: turn in my exam';
    err.textContent = 'Your exam could not be sent. Your answers are still saved in this browser. Check your internet and press the button again, or tell your teacher.';
  }
}
// Leaving the exam page: every time the page is hidden (another tab or app) or loses focus (another window, a browser side
// panel such as an AI helper, the address bar), the time away is added to st.away = {n, ms, fs, log: ['m:ss+Ns']} and sent with
// the exam (answers.away, awaySeconds, fsx, awayLog) for the teacher. A web page can't block other apps; it can only notice.
// Short blips under half a second are ignored. Optional full screen (classes/{code}.cyFinalFs): leaving it is counted too.
let fxTrack = null;
const finalFsOn = () => !staff && !!(classDoc && (classDoc.cyFinalFs || classDoc.examFs)) && !!document.documentElement.requestFullscreen;
const fxActive = () => fxTrack && location.hash === '#F1' && $('#fxClock');
function awayStart(){ if(!fxActive() || fxTrack.since || fxTrack.pause) return; fxTrack.since = Date.now() }
function awayEnd(){
  if(!fxTrack || !fxTrack.since) return;
  const ms = Date.now() - fxTrack.since, t = fxTrack.since - fxTrack.st.start; fxTrack.since = 0;
  if(ms < 500 || !fxActive()) return;
  const a = fxTrack.st.away = fxTrack.st.away || {n: 0, ms: 0, fs: 0, log: []};
  a.n++; a.ms += ms; if(a.log.length < 40) a.log.push(`${Math.floor(t / 60000)}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}+${Math.round(ms / 1000)}s`);
  saveFinalLocal(fxTrack.st); awayNote();
}
function awayNote(){ const el = $('#fxAway'), a = fxTrack && fxTrack.st.away; if(el && a) el.innerHTML = `👀 You left ${[a.n ? `the exam page <b>${plural(a.n, 'time')}</b>` : '', a.fs ? `full screen <b>${plural(a.fs, 'time')}</b>` : ''].filter(Boolean).join(' and ')}. This is recorded, and your teacher sees it. Stay on this page until you turn it in.`; if(el) el.classList.add('warn') }
const enterFs = () => { const d = document.documentElement; if(d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(e => console.warn('Full screen', e)) };
function fxGate(){ const g = $('#fxGate'); if(g) g.hidden = !(finalFsOn() && fxActive() && !document.fullscreenElement) }
document.addEventListener('visibilitychange', () => { if(document.hidden) awayStart(); else if(document.hasFocus()) awayEnd() });
addEventListener('blur', awayStart);
addEventListener('focus', awayEnd);
document.addEventListener('fullscreenchange', () => {
  if(!document.fullscreenElement && fxActive() && !fxTrack.pause){ const a = fxTrack.st.away = fxTrack.st.away || {n: 0, ms: 0, fs: 0, log: []}; a.fs = (a.fs || 0) + 1; saveFinalLocal(fxTrack.st); awayNote() }
  fxGate();
});

// Asks the gradeFinal function to score the signed-in student's turned-in try (it returns the saved score if it was scored
// already) and puts the result in Cloud.profile. Returns true when Part A has a score. A failure leaves the exam saved:
// the teacher's dashboard scores it later.
async function scoreFinal(){
  const F = FX(), e = finalEntry();
  if(!e || e.score != null) return !!e;
  if(!CY.gradeFinal || !Cloud.user) return false;
  try {
    const r = await CY.gradeFinal();
    if(r && r.score != null){ Cloud.profile = {...Cloud.profile, review: {...Cloud.profile.review, ['u' + F.key]: {...finalEntry(), score: r.score, best: r.score, missed: r.missed || [], graded: r.graded}}}; return true }
  } catch(x){ console.error('Could not score the final exam', x) }
  return false;
}
// One total out of 100 (academy/score100.js): Part A multiple choice (F.mcWeight = 75 points) + Part B written
// (F.writtenWeight = 25 points), the same formula as F.finalScore. No Part B answers written = 0 for Part B.
function finalCalc(e){
  const F = FX(); if(!e || e.score == null || !window.Score100) return null;
  const w = e.written && e.written.scores ? e.written : null, wrote = !!(e.answers && Object.keys(e.answers).some(k => /^qo\d+$/.test(k)));
  return Score100.calc(e.score, w, true, !wrote, {mc: F.mcWeight, w: F.writtenWeight});
}
function renderFinalResult(e){
  const F = FX(), missed = new Set(e.missed || []), w = e.written && e.written.scores ? e.written : null;
  if(e.score == null && !e.preview){   // turned in, Part A not scored yet
    app.innerHTML = `<div class="finalwrap"><div class="lhead"><div><span class="kick">${esc(F.title).toUpperCase()}</span><h1>You turned in your exam</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
      <section class="card donebox"><p style="font-size:20px"><b>✅ Your answers are saved.</b></p><p id="fxWait">Scoring Part A…</p><div class="acts"><a class="btn primary" href="#home">All lessons</a></div></section></div>`;
    scoreFinal().then(ok => { if(location.hash !== '#F1' || !$('#fxWait')) return; if(ok) renderFinalResult(finalEntry()); else $('#fxWait').textContent = 'Your score is not ready yet. Your teacher will score it, then you will see it here.' });
    scrollTo(0, 0); return;
  }
  if(e.nokey){ app.innerHTML = `<div class="finalwrap"><section class="card donebox"><h2>Teacher preview</h2><p>The answer key could not be opened, so your answers were not checked. Approved teachers see it once the answer-key secret is saved.</p><div class="acts"><button class="btn" id="fxAgain" type="button">Preview again</button><a class="btn primary" href="#home">All lessons</a></div></section></div>`;
    $('#fxAgain').onclick = () => { try { localStorage.removeItem(finalStoreKey()) } catch(x){} renderFinal() }; return }
  const t = finalCalc(e), right = F.mc.length - missed.size;
  const byLesson = {}; F.mc.forEach(q => { if(missed.has(q.id)) byLesson[q.l] = (byLesson[q.l] || 0) + 1 });
  const weak = Object.keys(byLesson).sort((a, b) => CY.order(a) - CY.order(b));
  app.innerHTML = `<div class="finalwrap"><div class="lhead"><div><span class="kick">${esc(F.title).toUpperCase()}</span><h1>${e.preview ? 'Preview result' : 'You turned in your exam'}</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
    <section class="card donebox"><span class="label">Your score</span>
      ${e.nokey ? '<p class="note">Teacher preview without the answer key: answers were not checked.</p>' : ''}
      ${t ? `<div style="display:flex;justify-content:center">${Score100.box(t, {mcLabel: 'Part A: multiple choice', mcNote: `${right} of ${F.mc.length} right`, wLabel: 'Part B: written answers', pendingText: e.preview ? 'graded by the teacher' : 'waiting for your teacher to grade it'})}</div>` : ''}
      ${F.units.map(u => { const qs = F.mc.filter(q => q.u === u), r = qs.filter(q => !missed.has(q.id)).length; return `<p style="margin:4px 0">Unit ${u}: ${esc(CY.unitOf(u).title)}: <b>${r} / ${qs.length}</b></p>` }).join('')}
      ${weak.length ? `<div class="note" style="text-align:left"><b>Study these lessons again:</b> ${weak.map(id => { const L = CY.get(id); return `<a href="#L${id}">${id} ${esc(L ? L.title : '')}</a> (${plural(byLesson[id], 'miss')})` }).join(', ')}</div>` : '<p>🏆 Every multiple-choice answer was right!</p>'}
      ${w ? w.fb.map((f, i) => f ? `<p style="text-align:left;margin:6px 0 0"><b>Written question ${i + 1}:</b> ${w.scores[i]} / ${w.max[i]}. ${esc(f)}</p>` : '').join('') : ''}
      <div class="acts">${e.preview ? '<button class="btn" id="fxAgain" type="button">Preview again</button>' : ''}<a class="btn primary" href="#home">All lessons</a></div></section></div>`;
  if(e.preview) $('#fxAgain').onclick = () => { try { localStorage.removeItem(finalStoreKey()) } catch(x){} renderFinal() };
  scrollTo(0, 0);
}

// ---------- learn ----------
function stepsBar(L, at){
  return `<nav class="steps" aria-label="Lesson steps"><a href="#L${L.id}" class="${at === 0 ? 'on' : ''}" title="Learn">📖</a>${L.challenges.map(c =>
    `<a href="#L${L.id}/${c.n}" class="s${data.stars[c.key] || 0}${at === c.n ? ' on' : ''}" title="Challenge ${c.n}${data.stars[c.key] ? ': ' + data.stars[c.key] + ' stars' : ''}">${c.n}</a>`).join('')}</nav>`;
}
function renderLearn(L){
  const v = CY.VIDEOS[L.id] || {}, u = CY.unitOf(L.unit);
  app.innerHTML = `<div style="${uStyle(L.unit)}">
    <div class="lhead"><div><span class="kick">UNIT ${L.unit} · LESSON ${L.id}</span><h1>${esc(L.title)}</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
    ${stepsBar(L, 0)}
    ${caseCard(L)}
    <div class="grid2"><div>
      <div class="goal"><b>Goal:</b> ${L.goal}</div>
      ${L.learn.map(s => `<section class="card"><h2>${esc(s.h)}</h2>${s.html}${s.scene ? scene(s.scene) : ''}${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ''}</section>`).join('')}
      <div class="check" style="margin-top:18px"><a class="btn primary" href="#L${L.id}/1" id="startBtn">${CY.solved(data.stars, L.id) ? 'Go to the challenges' : 'Start the challenges'} →</a><span class="muted">${L.challenges.length} challenges</span></div>
    </div><aside>
      ${v.short ? `<section class="card"><h2>Watch</h2><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.short}" title="CyberTeaches video for Lesson ${L.id}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>
        ${v.long && v.long !== v.short ? `<p class="muted" style="font-size:15px;margin:0">Want more? Watch the longer video at home: <a href="https://www.youtube.com/watch?v=${v.long}" target="_blank" rel="noopener">${esc(L.title)} explained</a>.</p>` : ''}</section>` : ''}
      <section class="card"><h2>Words to know</h2><div class="vocab">${L.vocab.map(w => `<div><b>${esc(w[0])}</b>${esc(w[1])}${w[2] ? `<br><small lang="es">Español: ${esc(w[2])}</small>` : ''}</div>`).join('')}</div></section>
      ${L.frames ? `<section class="card"><h2>Say it</h2><ul>${L.frames.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>` : ''}
    </aside></div></div>`;
  $('#startBtn').onclick = () => { data.learned[L.id] = 1; saveLocal() };
  scrollTo(0, 0);
}

// ---------- scenes (pictures of messages, pages and logs) ----------
function scene(s){
  if(!s) return '';
  if(s.email){ const m = s.email;
    return `<div class="scene mail"><div class="mh">${[['From', m.from], ['Reply-To', m.replyTo], ['To', m.to], ['Subject', m.subject]].filter(x => x[1]).map(x => `<b>${x[0]}:</b> ${esc(x[1])}`).join('<br>')}</div><div class="mb">${esc(m.body)}</div>${m.attach ? `<span class="att">📎 ${esc(m.attach)}</span>` : ''}</div>` }
  if(s.sms) return `<div class="scene sms"><div class="from">${esc(s.sms.from)}</div><div class="bubble">${esc(s.sms.body)}</div></div>`;
  if(s.browser) return `<div class="scene browser"><div class="bar2"><i></i><i></i><i></i><span class="addr">${s.browser.lock === false ? '⚠️ Not secure · ' : '🔒 '}${esc(s.browser.url)}</span></div><div class="page">${s.browser.html || esc(s.browser.body || '')}</div></div>`;
  if(s.url) return `<div class="scene browser"><div class="bar2"><i></i><i></i><i></i><span class="addr">${esc(s.url)}</span></div></div>`;
  if(s.log) return `<div class="scene log">${esc(s.log.join('\n'))}</div>`;
  if(s.chat) return `<div class="scene chat">${s.chat.map(m => `<div class="m${m[2] ? ' me' : ''}"><b>${esc(m[0])}</b>${esc(m[1])}</div>`).join('')}</div>`;
  if(s.table) return `<div class="scene" style="overflow-x:auto"><table class="tablescene"><thead><tr>${s.table[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(s.paper) return `<div class="scene paper">${esc(s.paper)}</div>`;
  return '';
}

// ---------- challenges ----------
const TYPE_NAMES = {mc: 'Choose one', multi: 'Choose all that apply', sort: 'Sort it', order: 'Put in order', spot: 'Spot the clues', type: 'Type the answer', term: 'Terminal'};
const shuffle = (arr, seed) => { const a = arr.slice(); let s = seed >>> 0 || 1; for(let i = a.length - 1; i > 0; i--){ s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const hash = str => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const norm = v => String(v).toLowerCase().trim().replace(/\s+/g, ' ').replace(/[.!]+$/, '').replace(/^["']|["']$/g, '');
function accepts(c, v){
  const x = norm(v);
  return (c.ans || []).some(a => typeof a === 'string' && a.startsWith('re:') ? new RegExp(a.slice(3), 'i').test(String(v).trim()) : norm(a) === x);
}

function renderChallenge(L, c){
  const tries0 = data.stars[c.key] || 0;
  let tries = 0, solved = false;
  const total = L.challenges.length, nextHref = c.n < total ? `#L${L.id}/${c.n + 1}` : `#L${L.id}/done`;
  app.innerHTML = `<div style="${uStyle(L.unit)}">
    <div class="lhead"><div><span class="kick">${CY.caseOf(L.id) ? `🗂️ ${esc(CY.caseOf(L.id).no)} · ${esc(CY.caseOf(L.id).name).toUpperCase()}` : `LESSON ${L.id} · ${esc(L.title).toUpperCase()}`}</span><h1>Challenge ${c.n} of ${total} <small class="evid">evidence ${CY.solved(data.stars, L.id)}/${total} found</small></h1></div><span class="spacer"></span><a class="btn small" href="#L${L.id}">📖 Learn</a><a class="btn small" href="#home">All lessons</a></div>
    ${stepsBar(L, c.n)}
    <section class="card chal"><div class="meta"><span class="ctype">${TYPE_NAMES[c.t] || 'Challenge'}</span>${tries0 ? `<span class="muted" title="Your best so far">Best: ${starsTxt(tries0)}</span>` : ''}</div>
      ${c.title ? `<h2>${esc(c.title)}</h2>` : ''}
      ${scene(c.scene)}
      <p class="q">${c.q}</p>
      <div id="work"></div>
      <div class="check"><button class="btn primary" id="checkBtn">Check</button><a class="btn" id="nextBtn" href="${nextHref}" hidden>${c.n < total ? 'Next challenge →' : 'Finish lesson →'}</a><span class="muted" id="tryTxt"></span></div>
      <div class="fb" id="fb" aria-live="polite"></div><div class="aihelp" id="aiHelp"></div><div class="aihelp" id="aiEll"></div></section></div>`;
  const work = $('#work'), fb = $('#fb'), checkBtn = $('#checkBtn'), nextBtn = $('#nextBtn');
  let lastMsg = '';
  const say = (ok, html) => { fb.className = 'fb show ' + (ok ? 'ok' : 'no'); fb.innerHTML = html };
  const finish = () => {
    solved = true; const st = tries <= 1 ? 3 : tries === 2 ? 2 : 1; award(c, st);
    say(true, `<span class="earn">${starsTxt(st)}</span><b>${({3: 'Perfect, first try!', 2: 'Nice work, second try.', 1: 'Solved!'})[st]}</b> ${c.why || ''}`);
    checkBtn.hidden = true; nextBtn.hidden = false; nextBtn.focus();
    if(st === 3) sparkle();
  };
  const miss = (msg) => {
    lastMsg = msg || 'Not yet.';
    const hint = tries >= 2 && c.hint ? `<div class="tip" style="margin:8px 0 0">💡 Hint: ${c.hint}</div>` : '';
    say(false, `<b>Not yet.</b> ${msg || 'Look again and try once more.'}${hint}`);
    $('#tryTxt').textContent = tries === 1 ? 'Second try is worth 2 stars.' : 'Keep going: solving it still earns a star.';
  };
  const check = handlers[c.t](c, work);
  checkBtn.onclick = () => { if(solved) return; const r = check(); if(r == null) return; tries++; if(r === true) finish(); else miss(r) };
  // The AI coach (assets/ai/ai.js): a hint about what this student picked so far, and the challenge explained in the
  // student's home language for English learners. The challenge itself is looked up by the server (assets/ai/apcyber.json).
  if(window.CTAI){
    CTAI.hintBox($('#aiHelp'), () => ({course: 'apcyber', level: c.key, program: answerSoFar(c, work), result: lastMsg}), 'Stuck? The coach looks at what you picked and gives a hint, not the answer.');
    CTAI.ellBox($('#aiEll'), () => ({course: 'apcyber', level: c.key}));
  }
  scrollTo(0, 0);
}
// What the student has picked or typed so far, as plain text for the AI coach.
function answerSoFar(c, work){
  const t = el => (el.querySelector('.txt') || el.querySelectorAll('span')[1] || el).textContent.trim();
  if(c.t === 'mc' || c.t === 'multi'){ const s = [...work.querySelectorAll('.opt.sel')].map(t); return s.length ? 'Picked: ' + s.join('; ') : '' }
  if(c.t === 'sort') return [...work.querySelectorAll('.sortitem')].map(r => { const b = r.querySelector('.binbtn.on'); return t(r) + ' -> ' + (b ? b.textContent : '(not sorted yet)') }).join('\n');
  if(c.t === 'order') return 'Current order: ' + [...work.querySelectorAll('li')].map(t).join(' -> ');
  if(c.t === 'spot'){ const s = [...work.querySelectorAll('.spotline.sel')].map(b => b.textContent.trim()); return s.length ? 'Lines picked as clues:\n' + s.join('\n') : '' }
  const inp = work.querySelector('#ans'); return inp && inp.value.trim() ? 'Typed: ' + inp.value.trim() : '';
}

// Each handler draws the challenge into `work` and returns a check() that returns true, an error message, or null (nothing chosen yet).
const handlers = {
  mc(c, work){
    const order = c.keep ? c.a.map((_, i) => i) : shuffle(c.a.map((_, i) => i), hash(c.key));
    work.innerHTML = `<div class="opts">${order.map((i, k) => `<button class="opt" data-i="${i}"><span class="k">${'ABCDEF'[k]}</span><span>${c.a[i]}</span></button>`).join('')}</div>`;
    let pick = null;
    work.onclick = e => { const b = e.target.closest('.opt'); if(!b || b.disabled) return; work.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pick = +b.dataset.i };
    return () => {
      if(pick == null) return null;
      const b = work.querySelector(`.opt[data-i="${pick}"]`);
      if(pick === c.c){ b.classList.add('right'); work.querySelectorAll('.opt').forEach(x => x.disabled = true); return true }
      b.classList.remove('sel'); b.classList.add('wrong'); b.disabled = true; pick = null;
      return (c.no && c.no[b.dataset.i]) || 'That one is not the best answer.';
    };
  },
  multi(c, work){
    const order = shuffle(c.a.map((_, i) => i), hash(c.key));
    work.innerHTML = `<div class="opts">${order.map(i => `<button class="opt" data-i="${i}" aria-pressed="false"><span class="k">☐</span><span>${c.a[i]}</span></button>`).join('')}</div>`;
    const sel = new Set();
    work.onclick = e => { const b = e.target.closest('.opt'); if(!b || b.disabled) return; const i = +b.dataset.i;
      sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('sel', sel.has(i)); b.setAttribute('aria-pressed', sel.has(i)); b.querySelector('.k').textContent = sel.has(i) ? '✓' : '☐' };
    return () => {
      if(!sel.size) return null;
      const right = new Set(c.c), good = [...sel].filter(i => right.has(i)).length, bad = sel.size - good;
      if(good === right.size && !bad){ work.querySelectorAll('.opt').forEach(b => { b.disabled = true; if(right.has(+b.dataset.i)) b.classList.add('right') }); return true }
      return bad ? `${plural(bad, 'choice')} you picked ${bad === 1 ? 'is' : 'are'} not right. ${good < right.size ? 'And there is still more to find.' : ''}` : `Good so far. There ${right.size - good === 1 ? 'is 1 more answer' : 'are ' + (right.size - good) + ' more answers'} to find.`;
    };
  },
  sort(c, work){
    const order = shuffle(c.items.map((_, i) => i), hash(c.key)), pick = {};
    work.innerHTML = order.map(i => `<div class="sortitem" data-i="${i}"><span class="txt">${c.items[i][0]}</span><span class="bins">${c.bins.map((b, k) => `<button class="binbtn" data-b="${k}">${esc(b)}</button>`).join('')}</span></div>`).join('');
    work.onclick = e => { const b = e.target.closest('.binbtn'); if(!b) return; const row = b.closest('.sortitem'); if(row.classList.contains('right') && row.dataset.lock) return;
      pick[row.dataset.i] = +b.dataset.b; row.querySelectorAll('.binbtn').forEach(x => x.classList.toggle('on', x === b)); row.classList.remove('wrong') };
    return () => {
      if(Object.keys(pick).length < c.items.length) return 'Sort every item first.';
      let wrong = 0;
      work.querySelectorAll('.sortitem').forEach(row => { const ok = pick[row.dataset.i] === c.items[row.dataset.i][1]; row.classList.toggle('wrong', !ok); row.classList.toggle('right', ok); if(!ok) wrong++ });
      return wrong ? `${plural(wrong, 'item')} ${wrong === 1 ? 'is' : 'are'} in the wrong group (marked in red).` : true;
    };
  },
  order(c, work){
    let cur = shuffle(c.items.map((_, i) => i), hash(c.key));
    if(cur.every((v, i) => v === i)) cur.reverse();
    const draw = () => { work.innerHTML = `<ol class="orderlist">${cur.map((i, k) => `<li data-i="${i}"><span class="pos">${k + 1}</span><span class="txt">${c.items[i]}</span><span class="mv"><button data-up="${k}" aria-label="Move up" ${k ? '' : 'disabled'}>↑</button><button data-down="${k}" aria-label="Move down" ${k < cur.length - 1 ? '' : 'disabled'}>↓</button></span></li>`).join('')}</ol>` };
    draw();
    work.onclick = e => { const b = e.target.closest('button'); if(!b) return; const k = +(b.dataset.up ?? b.dataset.down), j = b.dataset.up != null ? k - 1 : k + 1;
      [cur[k], cur[j]] = [cur[j], cur[k]]; draw(); const nb = work.querySelector(`[data-${b.dataset.up != null ? 'up' : 'down'}="${j}"]`); if(nb && !nb.disabled) nb.focus() };
    return () => {
      const lis = work.querySelectorAll('li'); let wrong = 0;
      lis.forEach((li, k) => { const ok = +li.dataset.i === k; li.classList.toggle('wrong', !ok); li.classList.toggle('right', ok); if(!ok) wrong++ });
      return wrong ? `${plural(wrong, 'step')} ${wrong === 1 ? 'is' : 'are'} in the wrong place (marked in red).` : true;
    };
  },
  spot(c, work){
    work.innerHTML = `<div class="spot${c.mono ? ' mono' : ''}">${c.lines.map((t, i) => `<button class="spotline" data-i="${i}" aria-pressed="false">${esc(t) || '&nbsp;'}</button>`).join('')}</div><p class="muted" style="font-size:14px;margin:8px 0 0">Tap each line that is a clue. Tap again to unselect.</p>`;
    const sel = new Set();
    work.onclick = e => { const b = e.target.closest('.spotline'); if(!b) return; const i = +b.dataset.i;
      sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('sel', sel.has(i)); b.classList.remove('wrong'); b.setAttribute('aria-pressed', sel.has(i)) };
    return () => {
      if(!sel.size) return null;
      const right = new Set(c.c), good = [...sel].filter(i => right.has(i)), bad = [...sel].filter(i => !right.has(i));
      work.querySelectorAll('.spotline').forEach(b => { const i = +b.dataset.i; b.classList.toggle('wrong', sel.has(i) && !right.has(i)) });
      if(good.length === right.size && !bad.length){ work.querySelectorAll('.spotline').forEach(b => { if(right.has(+b.dataset.i)){ b.classList.remove('sel'); b.classList.add('right') } }); return true }
      return `You found ${good.length} of ${right.size} clues${bad.length ? `, and ${plural(bad.length, 'line')} in red ${bad.length === 1 ? 'is' : 'are'} not a clue` : ''}.`;
    };
  },
  type(c, work){
    work.innerHTML = `<div class="typein"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(c.ph || 'Type your answer')}" aria-label="Your answer"></div>`;
    const inp = $('#ans', work); inp.onkeydown = e => { if(e.key === 'Enter') $('#checkBtn').click() }; setTimeout(() => inp.focus(), 50);
    return () => { if(!inp.value.trim()) return null; if(accepts(c, inp.value)){ inp.disabled = true; return true } return c.near && new RegExp(c.near[0], 'i').test(inp.value) ? c.near[1] : 'That is not it yet.' };
  },
  term(c, work){
    work.innerHTML = `<div class="termq">${c.out ? `<pre>${esc(c.out)}</pre>` : ''}<div class="pr"><span>${esc(c.prompt || 'analyst@lab:~$')}</span><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></div><pre id="tout" style="margin:8px 0 0"></pre></div>`;
    const inp = $('#ans', work); inp.onkeydown = e => { if(e.key === 'Enter') $('#checkBtn').click() }; setTimeout(() => inp.focus(), 50);
    return () => { if(!inp.value.trim()) return null; if(accepts(c, inp.value)){ inp.disabled = true; if(c.result) $('#tout', work).textContent = c.result; return true }
      $('#tout', work).textContent = c.err || 'command not found or wrong option'; return c.near && new RegExp(c.near[0], 'i').test(inp.value) ? c.near[1] : 'Check the command and try again.' };
  }
};

function sparkle(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#0F7B78', '#8FE3D9', '#E9B21B', '#2F6FDE', '#C2417A'];
  for(let i = 0; i < 40; i++){ const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * .4 + 's'; box.appendChild(p) }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2200);
}

// ---------- lesson done ----------
function renderDone(L){
  saveCloud(true);
  const solved = CY.solved(data.stars, L.id), n = L.challenges.length, sc = CY.score(data.stars, L.id);
  const i = CY.LESSONS.indexOf(L), next = CY.LESSONS[i + 1];
  const left = L.challenges.filter(c => !data.stars[c.key]);
  const stars = L.challenges.reduce((t, c) => t + (data.stars[c.key] || 0), 0);
  app.innerHTML = `<div style="${uStyle(L.unit)}">${stepsBar(L, -1)}<section class="card donebox">
    <span class="label">Lesson ${L.id} · ${esc(L.title)}</span>
    ${solved === n ? `${CY.caseOf(L.id) ? `<div class="closedbox"><div class="stamp big">CASE CLOSED</div>${CY.badgeSVG(L.id, true, 120)}<p>New badge: <b>${esc(CY.caseOf(L.id).badge)}</b> · ${esc(CY.caseOf(L.id).name)}</p></div>` : ''}<h1 style="margin:8px 0">Lesson complete! 🎉</h1><div class="big">${sc}<small style="font-size:22px">/100</small></div><p>You earned ${stars} of ${n * 3} stars.</p>${promoted(CY.career(data.stars))}`
      : `<h1 style="margin:8px 0">Almost there</h1><p>You solved ${solved} of ${n} challenges. Finish the rest to complete the lesson: ${left.map(c => `<a href="#L${L.id}/${c.n}">${c.n}</a>`).join(', ')}.</p>`}
    ${L.recap ? `<div class="note" style="text-align:left"><b>Remember:</b> ${L.recap}</div>` : ''}
    <div class="acts">${solved === n && next ? (isLocked(next.id) ? `<span class="btn" aria-disabled="true">🔒 Lesson ${next.id} is locked</span>` : `<a class="btn primary" href="#L${next.id}">Next: Lesson ${next.id} →</a>`) : ''}
      ${solved === n && CY.ctfOf && CY.ctfOf(L.unit) && ctfOpen(L.unit) && CY.OUTLINE.filter(o => o.unit === L.unit).slice(-1)[0].id === L.id ? `<a class="btn gold" href="#CTF${L.unit}">🚩 Unit ${L.unit} Capture the Flag</a>` : ''}<a class="btn" href="#badges">🏅 Badge book</a><a class="btn" href="#L${L.id}/1">Replay challenges</a><a class="btn" href="#home">All lessons</a></div></section></div>`;
  if(solved === n) sparkle();
  scrollTo(0, 0);
}

// ---------- router ----------
function route(){
  if(location.hash === '#badges') return renderBadges();
  const cf = location.hash.match(/^#CTF(\d)$/);
  if(cf && window.CYCTF && CY.ctfOf(+cf[1])){
    const u = +cf[1];
    if(!ctfOpen(u)){
      if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
      app.innerHTML = `<div class="locknote card"><h1>🔒 Unit ${u} Capture the Flag is locked</h1><p>It opens with the last lesson of Unit ${u}. ${esc(lockMsg('x'))}</p><a class="btn primary" href="#home">All lessons</a></div>`; return }
    return CYCTF.render(app, u, {data, save: now => { saveLocal(); saveCloud(!!now) }, celebrate: sparkle});
  }
  const rv = location.hash.match(/^#R(\d)$/);
  if(rv && CY.LESSONS.some(L => L.unit === +rv[1])){
    if(!reviewOpen(+rv[1])){
      if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
      app.innerHTML = `<div class="locknote card"><h1>🔒 Unit ${rv[1]} Review is locked</h1><p>It opens when your teacher opens a lesson in Unit ${rv[1]}.</p><a class="btn primary" href="#home">All lessons</a></div>`; return }
    return renderReview(+rv[1]);
  }
  if(CY.FGUIDE && location.hash === '#G1'){
    if(!guideOpen()){
      if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
      app.innerHTML = `<div class="locknote card"><h1>🔒 The ${esc(CY.FGUIDE.title)} is locked</h1><p>It opens with the Unit 1 to 3 lessons, when your teacher opens it.</p><a class="btn primary" href="#home">All lessons</a></div>`; return }
    return renderGuide();
  }
  if(CY.FINAL && location.hash === '#F1'){
    if(!finalOpen()){
      if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
      app.innerHTML = `<div class="locknote card"><h1>🔒 The ${esc(CY.FINAL.title)} is locked</h1><p>${esc(finalLockMsg())}</p><a class="btn primary" href="#home">All lessons</a></div>`; return }
    return renderFinal();
  }
  const m = location.hash.match(/^#L(\d\.\d)(?:\/(\d+|done))?$/);
  if(!m){ renderHome(); return }
  const L = CY.get(m[1]);
  if(!L){ location.hash = 'home'; return }
  if(isLocked(L.id)){
    if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
    app.innerHTML = `<div class="locknote card"><h1>🔒 Lesson ${L.id} is locked</h1><p>${esc(lockMsg(L.id))}</p><a class="btn primary" href="#home">All lessons</a></div>`; return;
  }
  if(!m[2]) return renderLearn(L);
  if(m[2] === 'done') return renderDone(L);
  const c = L.challenges[+m[2] - 1];
  if(!c){ location.hash = 'L' + L.id; return }
  renderChallenge(L, c);
}
addEventListener('hashchange', route);

// ---------- sign-in, class and locks ----------
function watchLocks(){
  clearInterval(lockTimer);
  const code = Cloud && Cloud.user && Cloud.profile && Cloud.profile.classCode;
  inClass = !!code;
  if(!code || !Cloud.restGet){ classOpen = new Set([CY.FIRST]); done(); return }
  const check = () => Cloud.restGet('classes/' + code).then(c => {
    classDoc = c || null;
    const next = new Set(CY.openList(c)), same = next.size === classOpen.size && [...next].every(x => classOpen.has(x));
    classOpen = next; if(!locksReady) done(); else if(!same && !/^#L.*\/\d+$/.test(location.hash)) route();
  }).catch(e => { console.error('Could not check lesson locks', e); done() });
  check(); lockTimer = setInterval(() => { if(!document.hidden) check() }, 60000);
  function done(){ if(!locksReady && !staffPending){ locksReady = true; route() } }
}
let lastUid = null;
if(Cloud) Cloud.onChange(c => {
  const u = c.user, who = $('#who');
  if(u && c.profile && lastUid !== u.uid){
    lastUid = u.uid;
    if(data.owner && data.owner !== u.uid) data = {stars: {}, learned: {}, reviews: {}, ctf: {}};
    const cy = c.profile.cy || {};
    let more = false;
    Object.entries(cy.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s){ data.stars[k] = s } });
    Object.entries(data.stars).forEach(([k, s]) => { if(((cy.stars || {})[k] || 0) < s) more = true });
    Object.entries(cy.reviews || {}).forEach(([k, r]) => { if(!data.reviews[k] || (data.reviews[k].best || 0) < (r.best || 0)) data.reviews[k] = r });
    Object.entries(data.reviews).forEach(([k, r]) => { if(((cy.reviews || {})[k] || {}).best !== r.best) more = true });
    // Capture the Flag: keep the better record of each task (more points; a used hint stays used).
    Object.entries(cy.ctf || {}).forEach(([uk, tasks]) => { const mine = data.ctf[uk] = data.ctf[uk] || {};
      Object.entries(tasks || {}).forEach(([id, r]) => { const m = mine[id]; if(!m || (r.p || 0) > (m.p || 0)) mine[id] = r; else if(r.h && !m.h && !(m.p > 0)) m.h = 1 }) });
    Object.entries(data.ctf).forEach(([uk, tasks]) => Object.entries(tasks).forEach(([id, r]) => { const c = ((cy.ctf || {})[uk] || {})[id]; if(!c || (c.p || 0) !== (r.p || 0) || !!c.h !== !!r.h) more = true }));
    data.owner = u.uid; saveLocal();
    if(more) saveCloud(true);   // stars earned in this browser before signing in go to the account
    staff = Cloud.isAdmin(u); staffPending = false;
    if(!staff && !Cloud.isStudentLogin(u) && Cloud.restGet){ staffPending = true;
      Cloud.restGet('teachers/' + u.uid).then(t => { if(lastUid !== u.uid) return; staffPending = false; if(t && t.status === 'approved') staff = true; locksReady = false; watchLocks() }, () => { staffPending = false; watchLocks() }) }
    watchLocks(); route();
  }
  if(!u && lastUid){ lastUid = null; data = {stars: {}, learned: {}, reviews: {}, ctf: {}}; saveLocal(); inClass = false; staff = false; classOpen = new Set([CY.FIRST]); route() }
  if(c.ready && !u && !locksReady){ locksReady = true; route() }
  who.innerHTML = '';
  if(u) who.insertAdjacentHTML('beforeend', `<span>👤 ${esc(u.displayName || (Cloud.isStudentLogin(u) ? 'Student' : u.email || 'Signed in'))}${c.profile && c.profile.className ? ' · ' + esc(c.profile.className) : ''}</span>`);
  else if(c.ready) who.insertAdjacentHTML('beforeend', `<a class="btn small" href="../?next=apcyber" title="Sign in with Google or your student login, join your class, and come back here">Sign in to save</a>`);
  if(u && !(c.profile && c.profile.classCode) && !staff) who.insertAdjacentHTML('beforeend', ` <a class="btn small primary" href="../?next=apcyber" title="Type the class code from your teacher">Join class</a>`);
});
route();
})();
