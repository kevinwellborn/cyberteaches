// AI Foundations Classroom Edition: the student course page, copied from the Digital Citizenship Classroom Edition
// (academy/digcit/course.js) without CyberPals; keep the two in step when fixing shared behavior.
// Routes: #home · #L1.1 (Learn) · #L3.10/3 (challenge 3) · #L1.1/done · #R1 (Unit 1 review: study guide + quiz)
// Progress is saved in this browser (localStorage) and, when signed in, to the student's account and class roster
// (users/{uid}.aif.stars and classes/{code}/students/{uid}.aif.stars) so the teacher sees it on the Teacher Dashboard.
(function(){
'use strict';
const Cloud = window.Cloud, AIF = window.AIF;
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const KEY = 'cyberteaches:aifound';
const uStyle = u => { const x = AIF.unitOf(u) || AIF.UNITS[0]; return `--u:${x.color};--u-soft:color-mix(in srgb, ${x.color} 14%, var(--panel))` };
const starsTxt = n => n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '☆☆☆';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

// ---------- progress ----------
let data = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch(e){ return {} } })();
const blank = d => { d = d || {}; ['stars', 'learned', 'reviews'].forEach(k => d[k] = d[k] || {}); return d };
data = blank(data);
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
let cloudTimer = null, cloudDirty = false;
function saveCloud(now){
  cloudDirty = true; clearTimeout(cloudTimer);
  const go = () => { if(!cloudDirty || !Cloud || !Cloud.user || !Cloud.saveAif) return; cloudDirty = false;
    Cloud.saveAif({stars: data.stars, reviews: data.reviews}).catch(e => { console.error('Could not save AI Foundations progress', e); cloudDirty = true }) };
  if(now) go(); else cloudTimer = setTimeout(go, 8000);
}
addEventListener('pagehide', () => saveCloud(true));
document.addEventListener('visibilitychange', () => { if(document.hidden) saveCloud(true) });
function award(c, stars){
  if((data.stars[c.key] || 0) >= stars) return false;
  data.stars[c.key] = stars; saveLocal(); saveCloud(false); return true;
}

// ---------- locks ----------
// Signed out or not in a class: Unit 1 is open. In a class: only the lessons the teacher opened (classes/{code}.aifOpen,
// Lesson 1.1 by default). Approved teachers and the admin see every lesson.
let staff = false, inClass = false, classOpen = new Set(AIF.freeIds()), locksReady = !Cloud || !Cloud.enabled, lockTimer = null, staffPending = false;
const isLocked = id => {
  if(staff) return false;
  if(!inClass) return +id.split('.')[0] !== AIF.FREE_UNIT;
  return !classOpen.has(id);
};
const lockMsg = id => !Cloud || !Cloud.user ? 'Unit 1 is free for everyone. Units 2 to 5 open in a teacher\'s class: your teacher registers for a free teacher account, then you sign in and join the class.'
  : !inClass ? 'Unit 1 is free for everyone. Units 2 to 5 open in a teacher\'s class: join your class with the code from your teacher.'
  : 'Your teacher opens each lesson for your class when it is time. Ask your teacher!';

// ---------- home ----------
function lessonRow(o){
  const L = AIF.get(o.id);
  if(!L) return `<div class="lessonrow soon"><span class="num">${o.id}</span><span class="t"><b>${esc(o.title)}</b><small>Coming soon</small></span><span class="st">⏳</span></div>`;
  const locked = isLocked(o.id), solved = AIF.solved(data.stars, o.id), n = L.challenges.length, done = solved === n;
  const dots = `<span class="dots" aria-hidden="true">${L.challenges.map(c => `<i class="s${data.stars[c.key] || 0}"></i>`).join('')}</span>`;
  if(locked) return `<div class="lessonrow locked" title="${esc(lockMsg(o.id))}"><span class="num">${o.id}</span><span class="t"><b>${esc(L.title)}</b><small>${esc(L.tagline || '')}</small></span><span class="st">🔒 Locked</span></div>`;
  return `<a class="lessonrow${done ? ' done' : ''}" href="#L${o.id}"><span class="num">${o.id}</span><span class="t"><b>${esc(L.title)}</b><small>${esc(L.tagline || '')}</small></span>
    <span class="st">${dots}${solved}/${n}${solved ? `<span class="sc" title="Lesson score out of 100">${AIF.score(data.stars, o.id)}</span>` : ''}</span></a>`;
}
function renderHome(){
  document.title = 'Free AI Literacy Curriculum for Grades 6-12: AI Foundations Classroom Edition | CyberTeaches';
  const stars = AIF.total(data.stars), r = AIF.rank(stars), pct = r.next ? (stars - r.min) / (r.next.at - r.min) * 100 : 100;
  const nextL = AIF.LESSONS.find(L => !isLocked(L.id) && !AIF.done(data.stars, L.id));
  const signedOut = Cloud && Cloud.enabled && Cloud.ready && !Cloud.user;
  app.innerHTML = `<section class="hero">
      <div><span class="label" style="color:#F9B8D8">CyberTeaches · Classroom Edition</span>
        <h1>AI Foundations<small>Understand AI, use it well, use it safely</small></h1>
        <p>Find the AI hiding in your apps, train a model with examples, catch a chatbot making things up, spot a deepfake, write better prompts and use AI honestly at school, one lesson at a time. No coding needed. Every lesson has a short Learn step and 12 challenges. All the people, apps and chatbots are made up.</p>
        <div class="acts">${nextL ? `<a class="btn gold" href="#L${nextL.id}">${AIF.solved(data.stars, nextL.id) ? 'Continue' : 'Start'} Lesson ${nextL.id}</a>` : ''}
          <a class="btn" href="../teacher.html">Teacher Dashboard</a><a class="btn" href="../resources/aifound/">Lesson plans and slides</a></div></div>
      <div class="phonecard" aria-hidden="true"><div class="pnotch"></div>
        <div class="pn ok"><b>📸 Photo app</b>Found 12 photos of your dog 🐶 <span>AI</span></div>
        <div class="pn ok"><b>🗺️ Maps</b>Traffic ahead: new route saves 6 min <span>AI</span></div>
        <div class="pn bad"><b>🤖 HelperBot</b>The Moon is made of cheese. <span>Wrong!</span></div>
        <div class="pn ok"><b>🎵 Music</b>Because you liked Lo-fi Study Beats… <span>AI</span></div>
      </div>
    </section>
    ${AIF.INTRO_VIDEO ? `<section class="introvid" aria-label="Intro video"><h2>▶ Watch: Start here with AI Foundations</h2><p class="muted">A short CyberTeaches intro to the course and its five units.</p><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${AIF.INTRO_VIDEO}" title="AI Foundations intro video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div></section>` : ''}
    <section class="rankcard"><div class="ricon">${r.icon}</div><div class="rk"><span class="label">Your rank</span><h2>${esc(r.name)}</h2>
      <div class="bar"><i style="width:${Math.max(2, Math.min(100, pct))}%"></i></div>
      <small class="muted">${r.next ? `Earn ${plural(r.next.at - stars, 'more star')} to become ${r.next.icon} ${esc(r.next.name)}` : 'The highest rank!'}</small></div>
      <div class="stars" title="Stars earned">${stars} ★</div></section>
    ${signedOut ? `<p class="note">You are not signed in, so your stars are saved only in this browser. <a href="../?next=aifound">Sign in and join your class</a> so your teacher sees your progress.</p>` : ''}
    ${Cloud && Cloud.user && !inClass && !staff ? `<p class="note">You are signed in but not in a class yet. <a href="../?next=aifound">Join your class</a> with the code from your teacher. Unit 1 is free for everyone.</p>` : ''}
    ${!staff && !inClass ? `<div class="note freenote"><b>🎁 Unit 1 is free for everyone</b>, no account needed. Units 2 to 5, their reviews and certificates open in a teacher's class. <b>Teachers:</b> <a href="../teacher.html">register for a free teacher account</a>, make a class and share the code. <b>Homeschool:</b> <a href="../../homeschool/#path">use our free self-study courses</a>. <b>Students:</b> <a href="../?next=aifound">sign in and join your class</a>.</div>` : ''}
    <p class="muted" style="margin:0">⭐ 3 stars = right on the first try · 2 stars = second try · 1 star = solved later. Your lesson score is out of 100.</p>
    ${AIF.UNITS.map(u => {
      const os = AIF.OUTLINE.filter(o => o.unit === u.u), ls = os.map(o => AIF.get(o.id)).filter(Boolean);
      const tot = ls.reduce((t, L) => t + L.challenges.length, 0), sol = ls.reduce((t, L) => t + AIF.solved(data.stars, L.id), 0);
      return `<section class="unit" style="${uStyle(u.u)}"><div class="uhead"><span class="ubadge">U${u.u}</span><div><h2>Unit ${u.u}: ${esc(u.title)}</h2><p>${esc(u.blurb)}</p></div>
        <div class="uprog">${tot ? `${sol}/${tot} challenges<div class="bar"><i style="width:${tot ? sol / tot * 100 : 0}%"></i></div>` : 'Coming soon'}</div></div>
        ${os.map(lessonRow).join('')}${labRow(u.u)}${reviewRow(u.u)}${certRow(u.u)}</section>` }).join('')}`;
}

// ---------- unit review: study guide + quiz ----------
// Open when any lesson of the unit is open. Questions: each lesson's classwork multiple-choice questions plus one
// vocabulary question per lesson. Best score is kept (data.reviews.u1 = {best, last, tries, at}) and saved with the stars.
// One total out of 100 for a unit review (academy/score100.js): best multiple-choice try (75) + the graded written
// answers (25) when the quiz had written questions, otherwise the multiple-choice score. review.uaifN holds the written part.
const unitTotal = u => window.Score100 ? Score100.fromUnit(data.reviews['u' + u], ((Cloud && Cloud.profile && Cloud.profile.review) || {})['uaif' + u]) : null;
const reviewOpen = u => AIF.LESSONS.some(L => L.unit === u && !isLocked(L.id));
// The review and the certificate show up once every lesson of the unit is published.
const unitReady = u => AIF.LESSONS.filter(L => L.unit === u).length === AIF.OUTLINE.filter(o => o.unit === u).length;
function reviewRow(u){
  const ls = AIF.LESSONS.filter(L => L.unit === u); if(!ls.length || !unitReady(u)) return '';
  const r = data.reviews['u' + u];
  if(!reviewOpen(u)) return `<div class="lessonrow locked review"><span class="num">📝</span><span class="t"><b>Unit ${u} Review</b><small>Study guide and unit quiz</small></span><span class="st">🔒 Locked</span></div>`;
  return `<a class="lessonrow review${r && r.best >= 80 ? ' done' : ''}" href="#R${u}"><span class="num">📝</span><span class="t"><b>Unit ${u} Review</b><small>Study guide and a ${reviewQs(u).length}-question unit quiz</small></span>
    <span class="st">${r ? (t => t ? `Total <span class="sc" title="${t.hasW ? `Multiple choice ${t.mc}/${t.mcMax} + written ${t.graded ? t.wr + '/' + t.wrMax : 'not graded yet'}` : 'Best quiz score'} = ${t.total}/100${t.graded ? '' : ' so far'}">${t.total}${t.graded ? '' : '*'}</span>` : `Best <span class="sc" title="Best quiz score out of 100">${r.best}</span>`)(unitTotal(u)) : 'Not taken yet'}</span></a>`;
}
// Unit AI Lab (AIF.LABS, set in labs.js): 4 browser missions per unit (lab.html?unit=N). A team-lab link is added only if a lab has a url.
function labRow(u){
  const lab = (AIF.LABS || {})[u]; if(!lab) return '';
  const r = data.reviews['lab' + u], ls = AIF.LESSONS.filter(L => L.unit === u);
  const sim = !lab.sim || !ls.length ? '' : !reviewOpen(u) ? `<div class="lessonrow locked review"><span class="num">💻</span><span class="t"><b>Unit ${u} AI Lab: ${esc(lab.sim)}</b><small>${esc(lab.simShort || '4 hands-on AI missions')}</small></span><span class="st">🔒 Locked</span></div>`
    : `<a class="lessonrow review${r && r.done >= 4 && r.best >= 80 ? ' done' : ''}" href="lab.html?unit=${u}"><span class="num">💻</span><span class="t"><b>Unit ${u} AI Lab: ${esc(lab.sim)}</b><small>${esc(lab.simBlurb || '')}</small></span>
    <span class="st">${r ? `${r.done || 0}/4 missions <span class="sc" title="Lab score out of 100">${r.best || 0}</span>` : 'Not started'}</span></a>`;
  if(!lab.url) return sim;
  return sim + `<a class="lessonrow review" href="${lab.url}" target="_blank" rel="noopener"><span class="num">🧪</span><span class="t"><b>Unit ${u} team lab: ${esc(lab.title)}</b><small>${esc(lab.blurb)} Teams of 4 · about ${lab.periods} class periods · opens in a new tab</small></span>
    <span class="st">Lab ${lab.n} ↗</span></a>`;
}
// Unit certificate row: earned when every challenge of the unit is solved.
function certRow(u){
  const ls = AIF.LESSONS.filter(L => L.unit === u); if(!ls.length || !unitReady(u) || !reviewOpen(u)) return '';
  const tot = ls.reduce((t, L) => t + L.challenges.length, 0), sol = ls.reduce((t, L) => t + AIF.solved(data.stars, L.id), 0), got = sol === tot;
  return `<a class="lessonrow review${got ? ' done' : ''}" href="certificate.html?unit=${u}"><span class="num">🎓</span><span class="t"><b>Unit ${u} certificate</b><small>${got ? 'You earned it! Open it to print or save as a PDF.' : 'Solve every challenge in this unit to earn it.'}</small></span>
    <span class="st">${got ? '🏅 Earned' : `${sol}/${tot}`}</span></a>`;
}
function reviewQs(u){
  const out = [];
  AIF.LESSONS.filter(L => L.unit === u).forEach(L => {
    ((L.teacher || {}).classwork || {}).D && L.teacher.classwork.D.forEach((d, i) => out.push({id: L.id + '-d' + i, lesson: L.id, q: d.q, a: d.a, c: d.c}));
    const v = L.vocab[hash(L.id) % L.vocab.length], others = shuffle(L.vocab.filter(w => w !== v), hash(L.id + 'v')).slice(0, 3).map(w => w[0]);
    out.push({id: L.id + '-v', lesson: L.id, q: `Which word means: "${v[1]}"?`, a: [v[0], ...others], c: 0});
  });
  return out;
}
function renderReview(u){
  const unit = AIF.unitOf(u), ls = AIF.LESSONS.filter(L => L.unit === u), qs = reviewQs(u), r = data.reviews['u' + u];
  document.title = `Unit ${u} Review: ${unit.title} | AI Foundations Classroom Edition`;
  const order = q => shuffle(q.a.map((_, i) => i), hash(q.id + ((r && r.tries) || 0)));
  // Part 2, written answers (academy/aifound/written.js), only while the AI helpers are on. Drafts stay in this browser;
  // "Check my answers" also sends them to the teacher as review.uaifN.answers (graded on the Teacher Dashboard).
  const wqs = (window.CTAI && CTAI.on() && AIF.WRITTEN && AIF.WRITTEN[u]) || [], wkey = 'ct-aifw-' + u;
  const wsaved = ((Cloud && Cloud.profile && Cloud.profile.review) || {})['uaif' + u] || {};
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
  const fkey = 'aif-r' + u;
  if(!staff && inClass && Cloud && Cloud.user && window.Focus) Focus.start(fkey, {active: () => location.hash === '#R' + u && !!$('#rqCheck') && !$('#rqCheck').disabled});
  const wans = () => { const a = {}; wqs.forEach((q, i) => { const v = $('#wq' + i).value.trim(); if(v) a['qo' + i] = v.slice(0, 1500) }); return a };
  wqs.forEach((q, i) => { $('#wq' + i).oninput = () => { try { localStorage.setItem(wkey, JSON.stringify(wans())) } catch(e){} } });
  if(wqs.length) CTAI.frq(app.querySelector('.wq'), {exam: 'aifclass-' + u, answer: p => $('#wq' + p).value, note: 'The AI coach can make mistakes. Your teacher gives the final grade.'});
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
    if(sent) Cloud.saveReview("aif" + u, {score, total: 100, missed: [], answers: wa}).catch(e => { console.error('Could not send the written answers', e); const w = $('#wqSent'); if(w) w.textContent = 'Your written answers could not be sent. Check your internet and press Check again.' });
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

// ---------- learn ----------
function stepsBar(L, at){
  return `<nav class="steps" aria-label="Lesson steps"><a href="#L${L.id}" class="${at === 0 ? 'on' : ''}" title="Learn">📖</a>${L.challenges.map(c =>
    `<a href="#L${L.id}/${c.n}" class="s${data.stars[c.key] || 0}${at === c.n ? ' on' : ''}" title="Challenge ${c.n}${data.stars[c.key] ? ': ' + data.stars[c.key] + ' stars' : ''}">${c.n}</a>`).join('')}</nav>`;
}
function renderLearn(L){
  const v0 = AIF.VIDEOS[L.id] || {}, v = AIF.videoLive(v0) ? v0 : {}, u = AIF.unitOf(L.unit);
  const soon = v0.short && !v.short ? new Date(v0.at).toLocaleString([], {month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'}) : '';
  app.innerHTML = `<div style="${uStyle(L.unit)}">
    <div class="lhead"><div><span class="kick">UNIT ${L.unit} · LESSON ${L.id}</span><h1>${esc(L.title)}</h1></div><span class="spacer"></span><a class="btn small" href="#home">All lessons</a></div>
    ${stepsBar(L, 0)}
    <div class="grid2"><div>
      <div class="goal"><b>Goal:</b> ${L.goal}</div>
      ${L.learn.map(s => `<section class="card"><h2>${esc(s.h)}</h2>${s.html}${s.scene ? scene(s.scene) : ''}${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ''}</section>`).join('')}
      <div class="check" style="margin-top:18px"><a class="btn primary" href="#L${L.id}/1" id="startBtn">${AIF.solved(data.stars, L.id) ? 'Go to the challenges' : 'Start the challenges'} →</a><span class="muted">${L.challenges.length} challenges</span></div>
    </div><aside>
      ${v.short ? `<section class="card"><h2>Watch</h2><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.short}" title="CyberTeaches video for Lesson ${L.id}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>
        ${v.long ? `<p class="muted" style="font-size:15px;margin:0">Want more? Watch the longer video at home: <a href="https://www.youtube.com/watch?v=${v.long}" target="_blank" rel="noopener">${esc(L.title)} explained</a>.</p>` : ''}</section>` : soon ? `<section class="card"><h2>Watch</h2><p class="muted" style="margin:0">🎬 The video for this lesson comes out on ${esc(soon)}.</p></section>` : ''}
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
  // Command prompt / terminal window: {term: {title, lines}}. Lines starting with > are typed commands.
  if(s.term) return `<div class="scene term"><div class="tbar">${esc(s.term.title || 'Command Prompt')}</div><pre>${s.term.lines.map(l => l.startsWith('>') ? `<b>${esc(s.term.prompt || 'C:\\>')} ${esc(l.slice(1).trim())}</b>` : esc(l)).join('\n')}</pre></div>`;
  if(s.log) return `<div class="scene log">${esc(s.log.join('\n'))}</div>`;
  if(s.chat) return `<div class="scene chat">${s.chat.map(m => `<div class="m${m[2] ? ' me' : ''}"><b>${esc(m[0])}</b>${esc(m[1])}</div>`).join('')}</div>`;
  if(s.table) return `<div class="scene" style="overflow-x:auto"><table class="tablescene"><thead><tr>${s.table[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(s.paper) return `<div class="scene paper">${esc(s.paper)}</div>`;
  // AP-style pseudocode, one statement per line. Lines that start with // are shown as comments.
  if(s.code) return `<div class="scene code" role="img" aria-label="Code">${s.code.split('\n').map(l => /^\s*\/\//.test(l) ? `<span class="cm">${esc(l)}</span>` : esc(l)).join('\n')}</div>`;
  // Social media post: {post: {user, text, pic?, likes?, comments?: [[name, text]], ad?: 'Sponsored'}}. All made up.
  if(s.post){ const p = s.post;
    return `<div class="scene post"><div class="ph"><span class="av">${esc((p.user || '?').replace(/^@/, '')[0].toUpperCase())}</span><b>${esc(p.user)}</b>${p.ad ? `<span class="ad">${esc(p.ad)}</span>` : ''}${p.when ? `<small>${esc(p.when)}</small>` : ''}</div>${p.pic ? `<div class="pic">${esc(p.pic)}</div>` : ''}<div class="pt">${esc(p.text)}</div>${p.likes != null ? `<div class="pl">♥ ${esc(p.likes)}</div>` : ''}${(p.comments || []).map(c => `<div class="pc"><b>${esc(c[0])}</b> ${esc(c[1])}</div>`).join('')}</div>` }
  // Phone settings screen: {settings: {title, rows: [[label, on (true/false), small note?]]}}.
  if(s.settings) return `<div class="scene settings"><div class="sh">⚙️ ${esc(s.settings.title || 'Settings')}</div>${s.settings.rows.map(r => `<div class="sr"><span>${esc(r[0])}${r[2] ? `<small>${esc(r[2])}</small>` : ''}</span><i class="tg${r[1] ? ' on' : ''}" aria-label="${r[1] ? 'On' : 'Off'}"></i></div>`).join('')}</div>`;
  if(s.note) return `<div class="scene note">${esc(s.note)}</div>`;
  // Scripted chatbot (no live AI): {bot: {name, prompt, reply}} or {bot: {name, turns: [[who ('you'|'ai'), text]]}}. All made up.
  if(s.bot){ const b = s.bot, turns = b.turns || [['you', b.prompt], ['ai', b.reply]];
    return `<div class="scene bot"><div class="bh">🤖 ${esc(b.name || 'ChatHelper')}</div><div class="bm">${turns.filter(t => t[1]).map(t => t[0] === 'you' ? `<div class="you">${esc(t[1])}</div>` : `<div class="ai"><b>${esc(b.name || 'ChatHelper')}</b>${esc(t[1])}</div>`).join('')}</div></div>` }
  // Picture cards: {cards: [[emoji, label, small note?]]}, for example a set of training examples.
  if(s.cards) return `<div class="scene cards">${s.cards.map(c => `<div class="cd"><span aria-hidden="true">${esc(c[0])}</span>${esc(c[1])}${c[2] ? `<small>${esc(c[2])}</small>` : ''}</div>`).join('')}</div>`;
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
    <div class="lhead"><div><span class="kick">LESSON ${L.id} · ${esc(L.title).toUpperCase()}</span><h1>Challenge ${c.n} of ${total}</h1></div><span class="spacer"></span><a class="btn small" href="#L${L.id}">📖 Learn</a><a class="btn small" href="#home">All lessons</a></div>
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
  checkBtn.onclick = () => { if(solved) return; const r = check(); if(r == null) return;
    tries++; if(r === true) finish(); else miss(r) };
  // The AI coach (assets/ai/ai.js): a hint about what this student picked so far, and the challenge explained in the
  // student's home language for English learners. The challenge itself is looked up by the server (assets/ai/aifound.json).
  if(window.CTAI && AIF.AI_HINTS){
    CTAI.hintBox($('#aiHelp'), () => ({course: 'aifound', level: c.key, program: answerSoFar(c, work), result: lastMsg}), 'Stuck? The coach looks at what you picked and gives a hint, not the answer.');
    CTAI.ellBox($('#aiEll'), () => ({course: 'aifound', level: c.key}));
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
  const solved = AIF.solved(data.stars, L.id), n = L.challenges.length, sc = AIF.score(data.stars, L.id);
  const i = AIF.LESSONS.indexOf(L), next = AIF.LESSONS[i + 1];
  const left = L.challenges.filter(c => !data.stars[c.key]);
  const stars = L.challenges.reduce((t, c) => t + (data.stars[c.key] || 0), 0);
  app.innerHTML = `<div style="${uStyle(L.unit)}">${stepsBar(L, -1)}<section class="card donebox">
    <span class="label">Lesson ${L.id} · ${esc(L.title)}</span>
    ${solved === n ? `<h1 style="margin:8px 0">Lesson complete! 🎉</h1><div class="big">${sc}<small style="font-size:22px">/100</small></div><p>You earned ${stars} of ${n * 3} stars.</p>`
      : `<h1 style="margin:8px 0">Almost there</h1><p>You solved ${solved} of ${n} challenges. Finish the rest to complete the lesson: ${left.map(c => `<a href="#L${L.id}/${c.n}">${c.n}</a>`).join(', ')}.</p>`}
    ${L.recap ? `<div class="note" style="text-align:left"><b>Remember:</b> ${L.recap}</div>` : ''}
    <div class="acts">${solved === n && next ? (isLocked(next.id) ? `<span class="btn" aria-disabled="true">🔒 Lesson ${next.id} is locked</span>` : `<a class="btn primary" href="#L${next.id}">Next: Lesson ${next.id} →</a>`) : ''}
      <a class="btn" href="#L${L.id}/1">Replay challenges</a><a class="btn" href="#home">All lessons</a></div></section></div>`;
  if(solved === n) sparkle();
  scrollTo(0, 0);
}

// ---------- router ----------
function route(){
  const rv = location.hash.match(/^#R(\d)$/);
  if(rv && unitReady(+rv[1])){
    if(!reviewOpen(+rv[1])){
      if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
      app.innerHTML = `<div class="locknote card"><h1>🔒 Unit ${rv[1]} Review is locked</h1><p>It opens when your teacher opens a lesson in Unit ${rv[1]}.</p><a class="btn primary" href="#home">All lessons</a></div>`; return }
    return renderReview(+rv[1]);
  }
  const m = location.hash.match(/^#L(\d\.\d+)(?:\/(\d+|done))?$/);
  if(!m){ renderHome(); return }
  const L = AIF.get(m[1]);
  if(!L){ location.hash = 'home'; return }
  if(isLocked(L.id)){
    if(!locksReady){ app.innerHTML = '<p class="muted">Checking your class…</p>'; return }
    app.innerHTML = `<div class="locknote card"><h1>🔒 Lesson ${L.id} is locked</h1><p>${esc(lockMsg(L.id))}</p>
      ${!inClass ? `<div class="acts"><a class="btn primary" href="../teacher.html">I'm a teacher: register free</a><a class="btn" href="../../homeschool/#path">Homeschool: self-study courses</a><a class="btn" href="../?next=aifound">Student: sign in and join</a><a class="btn" href="#home">All lessons</a></div>` : '<a class="btn primary" href="#home">All lessons</a>'}</div>`; return;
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
  if(!code || !Cloud.restGet){ classOpen = new Set(AIF.freeIds()); done(); return }
  const check = () => Cloud.restGet('classes/' + code).then(c => {
    const next = new Set(AIF.openList(c)), same = next.size === classOpen.size && [...next].every(x => classOpen.has(x));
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
    if(data.owner && data.owner !== u.uid) data = blank();
    const aif = c.profile.aif || {};
    let more = false;
    Object.entries(aif.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s){ data.stars[k] = s } });
    Object.entries(data.stars).forEach(([k, s]) => { if(((aif.stars || {})[k] || 0) < s) more = true });
    Object.entries(aif.reviews || {}).forEach(([k, r]) => { if(!data.reviews[k] || (data.reviews[k].best || 0) < (r.best || 0)) data.reviews[k] = r });
    Object.entries(data.reviews).forEach(([k, r]) => { if(((aif.reviews || {})[k] || {}).best !== r.best) more = true });
    data.owner = u.uid; saveLocal();
    if(more) saveCloud(true);   // stars earned in this browser before signing in go to the account
    staff = Cloud.isAdmin(u); staffPending = false;
    if(!staff && !Cloud.isStudentLogin(u) && Cloud.restGet){ staffPending = true;
      Cloud.restGet('teachers/' + u.uid).then(t => { if(lastUid !== u.uid) return; staffPending = false; if(t && t.status === 'approved') staff = true; locksReady = false; watchLocks() }, () => { staffPending = false; watchLocks() }) }
    watchLocks(); route();
  }
  if(!u && lastUid){ lastUid = null; data = blank(); saveLocal(); inClass = false; staff = false; classOpen = new Set(AIF.freeIds()); route() }
  if(c.ready && !u && !locksReady){ locksReady = true; route() }
  who.innerHTML = '';
  if(u) who.insertAdjacentHTML('beforeend', `<span>👤 ${esc(u.displayName || (Cloud.isStudentLogin(u) ? 'Student' : u.email || 'Signed in'))}${c.profile && c.profile.className ? ' · ' + esc(c.profile.className) : ''}</span>`);
  else if(c.ready) who.insertAdjacentHTML('beforeend', `<a class="btn small" href="../?next=aifound" title="Sign in with Google or your student login, join your class, and come back here">Sign in to save</a>`);
  if(u && !(c.profile && c.profile.classCode) && !staff) who.insertAdjacentHTML('beforeend', ` <a class="btn small primary" href="../?next=aifound" title="Type the class code from your teacher">Join class</a>`);
});
route();
})();
