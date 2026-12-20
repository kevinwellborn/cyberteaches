// AI Foundations Classroom Edition · browser AI Labs (lab.html?unit=N). Each unit's lab has 4 missions; the data is in
// labs.js (AIF.SIM_LABS[N]). A mission has one hands-on activity and a few check questions. Activity kinds:
//   label     sort items into bins (one try per item)                       {bins, items: [[emoji, text, bin, why?]]}
//   train     pick a few labeled examples, the model (nearest neighbor on two features) is tested on hidden data
//             {feat: [x name, y name], classes: [name, name], max, pool: [{e, n, f: [x, y], y, shown?}], test: [...]}
//   threshold slide a cut-off; see false alarms and misses live              {yes, no, items: [[emoji, text, score, real]], goal: {fn, fp}}
//   prompt    pick a prompt part from each row, send it, read the reply      {parts: [{name, opts: [[text, good, reply]]}], bot}
//   claims    check each claim against the source cards (one try per claim) {answer, claims: [[text, verdict 0/1/2, why]], sources: [[title, text]]}
//   decide    choose an action for each case (one try per case)             {cases: [{scene?, q, a, c, why}]}
//   bot       give each example phrase an intent, then test the helper bot   {intents: [[id, name, reply]], phrases: [[text, intent]], tests: [[text, intent|'fallback']]}
// Scores out of 100: activity 70 + check questions 30. Lab score = average of the 4 missions (best tries kept). Saved with the
// course progress as reviews.labN = {best, done, cases: {A: {best, stars, at}}, at} (localStorage cyberteaches:aifound +
// Cloud.saveAif), so the Teacher Dashboard shows it. Everything in the labs is made up.
(function(){
'use strict';
const Cloud = window.Cloud, AIF = window.AIF;
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const U = +(new URLSearchParams(location.search).get('unit') || 1);
const LAB = (AIF.SIM_LABS || {})[U];
if(!LAB){ app.innerHTML = '<p>This lab is not ready yet. <a href="./">Back to the course</a></p>'; return }
const KEY = 'cyberteaches:aifound', RKEY = 'lab' + U;
document.title = `Unit ${U} AI Lab: ${LAB.title} | AI Foundations Classroom Edition`;

// ---------- progress (shared with the course page) ----------
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)) || {}; d.stars = d.stars || {}; d.learned = d.learned || {}; d.reviews = d.reviews || {}; return d } catch(e){ return {stars: {}, learned: {}, reviews: {}} } };
let data = load();
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
const saveCloud = () => { if(Cloud && Cloud.user && Cloud.saveAif) Cloud.saveAif({stars: data.stars, reviews: data.reviews}).catch(e => console.error('Could not save the lab', e)) };
const labRec = () => data.reviews[RKEY] || {best: 0, done: 0, cases: {}};
function record(id, score){
  data = load();
  const r = labRec(), prev = (r.cases || {})[id];
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : 1;
  r.cases = r.cases || {};
  if(!prev || prev.best < score) r.cases[id] = {best: score, stars, at: Date.now()};
  r.done = Object.keys(r.cases).length;
  r.best = Math.round(LAB.cases.reduce((t, c) => t + ((r.cases[c.id] || {}).best || 0), 0) / LAB.cases.length);
  r.at = Date.now(); r.tries = (r.tries || 0) + 1;
  data.reviews[RKEY] = r; saveLocal(); saveCloud();
  return {stars, newBest: !prev || prev.best < score};
}

// ---------- mission state ----------
let C = null, M = null;   // C = mission data, M = {act: activity score or null, st: activity state, qa: {i: chosen}, done}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
function newMission(c){
  C = c; M = {act: null, st: {}, qa: {}, saved: false};
  const k = c.kind, st = M.st;
  if(k === 'label' || k === 'claims' || k === 'decide') st.pick = {};
  if(k === 'train'){ st.sel = new Set(); st.best = null; st.last = null; st.runs = 0 }
  if(k === 'threshold'){ st.t = 50; st.locks = 0; st.met = false }
  if(k === 'prompt'){ st.pick = {}; st.sends = 0; st.reply = null }
  if(k === 'bot'){ st.assign = {}; st.best = null; st.last = null; st.runs = 0 }
}
// Activity score, or null while the activity is not finished.
function actScore(){
  const k = C.kind, st = M.st;
  if(k === 'label'){ const it = C.items; if(Object.keys(st.pick).length < it.length) return null; return pct(it.filter((x, i) => st.pick[i] === x[2]).length, it.length) }
  if(k === 'claims'){ const it = C.claims; if(Object.keys(st.pick).length < it.length) return null; return pct(it.filter((x, i) => st.pick[i] === x[1]).length, it.length) }
  if(k === 'decide'){ const it = C.cases; if(Object.keys(st.pick).length < it.length) return null; return pct(it.filter((x, i) => st.pick[i] === x.c).length, it.length) }
  if(k === 'train' || k === 'bot') return st.done ? st.best : null;
  if(k === 'threshold') return st.met ? Math.max(50, 100 - 10 * (st.locks - 1)) : st.gaveUp ? 40 : null;
  if(k === 'prompt') return st.allGood ? Math.max(50, 100 - 15 * (st.sends - 1)) : null;
  return null;
}
function total(){
  const a = actScore(); if(a == null) return null;
  const qs = C.qs || []; if(Object.keys(M.qa).length < qs.length) return null;
  if(!qs.length) return a;
  return Math.round(0.7 * a + 0.3 * pct(qs.filter((q, i) => M.qa[i] === q.c).length, qs.length));
}

// ---------- the models ----------
// Nearest neighbor: each test item gets the label of the closest training example (distance on the two features).
function knn(train, x){ let best = null, bd = 1e9; train.forEach(t => { const d = (t.f[0] - x.f[0]) ** 2 + (t.f[1] - x.f[1]) ** 2; if(d < bd){ bd = d; best = t } }); return best ? (best.shown != null ? best.shown : best.y) : null }
// Intent matching: count shared words (minus small words) with each intent's examples; no shared word = fallback.
const STOP = new Set('a an the is are do does you your i my me we to of for on in at and or it can what when where how who this that there be am will with have has get any'.split(' '));
const words = t => String(t).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => w.replace(/(ing|es|s)$/, ''));
function matchIntent(assign, text){
  const tw = new Set(words(text)); let best = 'fallback', bs = 0;
  C.intents.forEach(([id]) => {
    C.phrases.forEach(([p], i) => { if(assign[i] !== id) return; const s = words(p).filter(w => tw.has(w)).length; if(s > bs){ bs = s; best = id } });
  });
  return best;
}

// ---------- drawing ----------
const back = `<a class="btn small" href="#">← All missions</a>`;
function renderPick(){
  const r = labRec();
  app.innerHTML = `<div class="lhead"><div><div class="kick">UNIT ${U} AI LAB</div><h1>${esc(LAB.title)}</h1></div></div>
    <section class="card"><p style="margin-top:0">${LAB.intro}</p><p class="muted small" style="margin-bottom:0">4 missions. Each mission has a hands-on activity (70 points) and quick check questions (30 points). Your lab score is the average of the 4 missions, and your best try counts. ${r.done ? `<b>Your lab score: ${r.best}/100 · ${r.done}/4 missions done.</b>` : ''}</p></section>
    <div class="casegrid">${LAB.cases.map(c => { const cr = (r.cases || {})[c.id]; return `<a class="casecard${cr ? ' done' : ''}" href="#${c.id}"><span class="av" aria-hidden="true">${c.icon}</span><b>Mission ${c.id}: ${esc(c.title)}</b><small>${esc(c.blurb)}</small><span class="cs">${cr ? `${'★'.repeat(cr.stars)}${'☆'.repeat(3 - cr.stars)} Best ${cr.best}/100` : 'Not started'}</span></a>` }).join('')}</div>
    <p><a class="btn" href="./">← Back to the course</a></p>`;
}
function draw(){
  const a = actScore(), tot = total();
  if(tot != null && !M.saved){ M.saved = true; M.res = record(C.id, tot) }
  const qs = C.qs || [];
  app.innerHTML = `<div class="lhead"><div><div class="kick">UNIT ${U} AI LAB · MISSION ${C.id}</div><h1>${C.icon} ${esc(C.title)}</h1></div><span class="spacer"></span>${back}</div>
    <section class="card story"><p style="margin:0">${C.story}</p></section>
    <section class="stepcard${a != null ? ' done' : ''}"><h3><span class="sn">1</span> ${esc(C.task || 'Activity')}</h3>${activity()}</section>
    <section class="stepcard${a == null ? ' todo' : Object.keys(M.qa).length === qs.length ? ' done' : ''}"><h3><span class="sn">2</span> Check your thinking</h3>${a == null ? '<p class="muted small" style="margin:0">Finish step 1 first.</p>' : qs.map((q, i) => mcq(q, i, 'q')).join('')}</section>
    ${tot != null ? `<section class="stepcard result"><h3>🏁 Mission complete: ${tot}/100 ${'★'.repeat(M.res.stars)}${'☆'.repeat(3 - M.res.stars)}</h3>
      <p style="margin:0 0 8px">Activity ${a}/100 (counts 70%)${qs.length ? ` · check questions ${pct(qs.filter((q, i) => M.qa[i] === q.c).length, qs.length)}/100 (counts 30%)` : ''}. ${M.res.newBest ? 'Saved as your best score.' : 'Your best score is kept.'}</p>
      ${C.takeaway ? `<div class="okbox">💡 ${C.takeaway}</div>` : ''}
      <div class="asks" style="margin-top:10px"><button class="btn" data-act="again">Try this mission again</button>${nextBtn()}</div></section>` : ''}`;
}
function nextBtn(){ const i = LAB.cases.indexOf(C), n = LAB.cases[i + 1]; return n ? `<a class="btn primary" href="#${n.id}">Next: Mission ${n.id} →</a>` : `<a class="btn primary" href="#">See your lab score →</a>` }
// One multiple-choice question (one try): prefix 'q' = check question, 'p' = activity pick.
function mcq(q, i, pre, picked){
  const ch = pre === 'q' ? M.qa[i] : picked;
  return `<div class="labq">${q.scene ? sceneHtml(q.scene) : ''}<p class="lq"><b>${q.n || (i + 1) + '.'}</b> ${q.q}</p><div class="labopts">${q.a.map((t, j) => `<button class="opt${ch == null ? '' : j === q.c ? ' right' : j === ch ? ' wrong' : ''}" data-${pre}="${i}" data-j="${j}"${ch == null ? '' : ' disabled'}>${esc(t)}</button>`).join('')}</div>${ch != null && q.why ? `<p class="why ${ch === q.c ? 'ok' : 'no'}">${ch === q.c ? '✅' : '❌'} ${esc(q.why)}</p>` : ''}</div>`;
}
function sceneHtml(s){
  if(s.bot) return `<div class="labbot"><div class="bh">🤖 ${esc(s.bot.name)}</div>${(s.bot.turns || [['you', s.bot.prompt], ['ai', s.bot.reply]]).map(t => `<div class="${t[0] === 'you' ? 'you' : 'ai'}">${esc(t[1])}</div>`).join('')}</div>`;
  if(s.note) return `<div class="labnote">${esc(s.note)}</div>`;
  if(s.msg) return `<div class="labmsg"><b>${esc(s.msg[0])}</b><br>${esc(s.msg[1])}</div>`;
  return '';
}
function activity(){
  const k = C.kind, st = M.st;
  if(k === 'label') return `<p class="small muted" style="margin-top:0">${esc(C.hint || 'Sort each item. You get one try per item.')}</p>${C.items.map((x, i) => {
    const p = st.pick[i];
    return `<div class="lrow${p == null ? '' : p === x[2] ? ' ok' : ' no'}"><span class="le">${x[0]}</span><span class="lt">${esc(x[1])}${p != null && x[3] ? `<small>${esc(x[3])}</small>` : ''}</span><span class="lb">${C.bins.map((b, j) => `<button class="opt${p == null ? '' : j === x[2] ? ' right' : j === p ? ' wrong' : ''}" data-lb="${i}" data-j="${j}"${p == null ? '' : ' disabled'}>${esc(b)}</button>`).join('')}</span></div>` }).join('')}`;
  if(k === 'decide') return C.cases.map((q, i) => mcq(Object.assign({n: 'Case ' + (i + 1) + ':'}, q), i, 'd', st.pick[i])).join('');
  if(k === 'claims') return `<div class="labbot"><div class="bh">🤖 ${esc(C.botName || 'ChatHelper')}</div><div class="you">${esc(C.ask)}</div><div class="ai">${esc(C.answer)}</div></div>
    <h4>📚 Source cards</h4><div class="srcgrid">${C.sources.map(s => `<div class="src"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>
    <h4>Check each claim</h4>${C.claims.map((x, i) => { const p = st.pick[i], V = ['✅ Verified', '❌ False', '❓ Can\'t verify'];
      return `<div class="lrow${p == null ? '' : p === x[1] ? ' ok' : ' no'}"><span class="lt">"${esc(x[0])}"${p != null ? `<small>${esc(x[2])}</small>` : ''}</span><span class="lb">${V.map((b, j) => `<button class="opt${p == null ? '' : j === x[1] ? ' right' : j === p ? ' wrong' : ''}" data-cl="${i}" data-j="${j}"${p == null ? '' : ' disabled'}>${b}</button>`).join('')}</span></div>` }).join('')}`;
  if(k === 'train'){
    const sel = [...st.sel].map(i => C.pool[i]), last = st.last;
    return `<p class="small muted" style="margin-top:0">${esc(C.hint)} Pick up to <b>${C.max}</b> training examples, then press <b>Train and test</b>. The model labels each hidden test item like the training example it is most similar to.</p>
      <div class="pool">${C.pool.map((x, i) => `<button class="poolit${st.sel.has(i) ? ' on' : ''}" data-pool="${i}" aria-pressed="${st.sel.has(i)}"><span class="pe">${x.e}</span><b>${esc(x.n)}</b><small>${esc(C.feat[0])}: ${x.f[0]} · ${esc(C.feat[1])}: ${x.f[1]}</small><span class="tag">label: ${esc(C.classes[x.shown != null ? x.shown : x.y])}</span></button>`).join('')}</div>
      <div class="asks" style="margin:10px 0"><span class="muted small">${sel.length}/${C.max} picked</span><button class="btn primary" data-act="train"${sel.length < 2 ? ' disabled' : ''}>🧠 Train and test</button>${st.runs ? `<button class="btn" data-act="trainok">Use my best model (${st.best}%)</button>` : ''}</div>
      ${last ? `<div class="report"><b>Test results: ${last.acc}% accuracy</b> (${last.right} of ${C.test.length} right) · runs: ${st.runs} · best: ${st.best}%<div class="testgrid">${C.test.map((x, i) => `<span class="${last.got[i] === x.y ? 'ok' : 'no'}" title="${esc(x.n)}">${x.e}<small>${esc(C.classes[last.got[i]])} ${last.got[i] === x.y ? '✅' : '❌'}</small></span>`).join('')}</div>${last.acc < 100 ? `<p class="small muted" style="margin:6px 0 0">${esc(C.tip || 'Look at the mistakes. Which kinds of examples is the model missing? Is any label wrong?')}</p>` : ''}</div>` : ''}
      ${st.done ? `<div class="okbox">Model saved: ${st.best}% on the test set.</div>` : ''}`;
  }
  if(k === 'threshold') return `<p class="small muted" style="margin-top:0">${esc(C.hint)}</p>
      <p><b>Goal:</b> ${esc(C.goalText)}</p>
      <label class="slide"><span>Threshold</span><input type="range" min="0" max="100" step="5" value="${st.t}" data-th${st.met ? ' disabled' : ''} aria-label="Threshold"></label>
      <div id="thlive">${thLive()}</div>`;
  if(k === 'prompt'){
    const ready = C.parts.every((p, i) => st.pick[i] != null), txt = promptText();
    return `<p class="small muted" style="margin-top:0">${esc(C.hint)}</p>${C.parts.map((p, i) => `<div class="prow"><b>${esc(p.name)}</b><div class="labopts">${p.opts.map((o, j) => `<button class="opt${st.pick[i] === j ? ' on' : ''}" data-pp="${i}" data-j="${j}"${st.allGood ? ' disabled' : ''}>${esc(o[0])}</button>`).join('')}</div></div>`).join('')}
      <div class="labnote"><b>${esc(C.label || 'Your prompt')}:</b> ${txt ? esc(txt) : '<span class="muted">pick one part from each row</span>'}</div>
      <div class="asks" style="margin:8px 0">${st.allGood ? '' : `<button class="btn primary" data-act="send"${ready ? '' : ' disabled'}>📨 Send to ${esc(C.bot)}</button>`}<span class="small muted">Sends: ${st.sends}</span></div>
      ${st.reply ? `<div class="labbot"><div class="bh">🤖 ${esc(C.bot)}</div><div class="you">${esc(st.reply.p)}</div><div class="ai">${esc(st.reply.r)}</div></div>${st.allGood ? `<div class="okbox">${esc(C.win)}</div>` : `<p class="why no">${esc(st.reply.fb)}</p>`}` : ''}`;
  }
  if(k === 'bot'){
    const last = st.last;
    return `<p class="small muted" style="margin-top:0">${esc(C.hint)}</p>
      <div class="intents">${C.intents.map(([id, name, reply]) => `<div class="intent"><b>${esc(name)}</b><small>Reply: ${esc(reply)}</small></div>`).join('')}<div class="intent"><b>Fallback</b><small>Reply: ${esc(C.fallback)}</small></div></div>
      <h4>Example phrases (training data)</h4>${C.phrases.map(([p], i) => `<div class="lrow"><span class="lt">"${esc(p)}"</span><span class="lb"><select data-as="${i}" aria-label="Intent for ${esc(p)}"><option value="">— not used —</option>${C.intents.map(([id, name]) => `<option value="${id}"${st.assign[i] === id ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select></span></div>`).join('')}
      <div class="asks" style="margin:10px 0"><button class="btn primary" data-act="testbot">🧪 Test the bot</button>${st.runs ? `<button class="btn" data-act="botok">Use my best bot (${st.best}%)</button>` : ''}</div>
      ${last ? `<div class="report"><b>Test results: ${last.acc}%</b> (${last.right} of ${C.tests.length} right) · best: ${st.best}%${C.tests.map(([t, want], i) => `<div class="small">${last.got[i] === want ? '✅' : '❌'} "${esc(t)}" → <b>${esc(nameOf(last.got[i]))}</b>${last.got[i] === want ? '' : ` (should be ${esc(nameOf(want))})`}</div>`).join('')}</div>` : ''}
      ${st.done ? `<div class="okbox">Bot saved: ${st.best}% on the test questions.</div>` : ''}`;
  }
  return '';
}
function thLive(){
  const st = M.st, t = st.t, it = C.items, says = x => x[2] >= t;
  const tp = it.filter(x => says(x) && x[3]).length, fn = it.filter(x => !says(x) && x[3]).length, fp = it.filter(x => says(x) && !x[3]).length, tn = it.length - tp - fn - fp;
  return `<p class="small" style="margin:2px 0 8px">Threshold <b>${t}</b>: the AI says <b>${esc(C.yes)}</b> when its score is ${t} or more.</p>
      <div class="thlist">${it.slice().sort((a, b) => b[2] - a[2]).map(x => `<span class="thit ${says(x) ? 'y' : 'n'}${says(x) !== x[3] ? ' err' : ''}" title="${esc(x[1])}">${x[0]}<small>${x[2]}</small><small>${says(x) ? esc(C.yes) : esc(C.no)}${says(x) !== x[3] ? (x[3] ? ' · MISS' : ' · FALSE ALARM') : ''}</small></span>`).join('')}</div>
      <table class="simt" style="margin-top:8px"><tr><th></th><th>AI says ${esc(C.yes)}</th><th>AI says ${esc(C.no)}</th></tr><tr><th>Really ${esc(C.yes)}</th><td>✅ ${tp}</td><td class="${fn ? 'bad' : ''}">❌ ${fn} miss${fn === 1 ? '' : 'es'}</td></tr><tr><th>Really ${esc(C.no)}</th><td class="${fp ? 'bad' : ''}">❌ ${fp} false alarm${fp === 1 ? '' : 's'}</td><td>✅ ${tn}</td></tr></table>
      <div class="asks" style="margin-top:10px">${st.met ? `<div class="okbox">Goal met with threshold ${st.lockedAt} (${st.locks} ${st.locks === 1 ? 'try' : 'tries'}).</div>` : `<button class="btn primary" data-act="lock">🔒 Lock in threshold ${t}</button>${st.locks ? `<span class="small muted">${st.msg || ''}</span>` : ''}${st.locks >= 4 && !st.met ? '<button class="btn" data-act="giveup">Move on</button>' : ''}`}</div>`;
}
const promptText = () => C.parts.map((p, i) => M.st.pick[i] != null ? p.opts[M.st.pick[i]][0] : '').filter(t => t && t[0] !== '(').join(' ');
const nameOf = id => id === 'fallback' ? 'Fallback' : (C.intents.find(x => x[0] === id) || [, id])[1];

// ---------- input ----------
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b || b.disabled || !C) return;
  const st = M.st, d = b.dataset, j = +d.j;
  if(d.q != null){ M.qa[+d.q] = j; return draw() }
  if(d.lb != null){ st.pick[+d.lb] = j; return draw() }
  if(d.cl != null){ st.pick[+d.cl] = j; return draw() }
  if(d.d != null){ st.pick[+d.d] = j; return draw() }
  if(d.pp != null){ st.pick[+d.pp] = j; return draw() }
  if(d.pool != null){ if(st.done) return; const i = +d.pool; if(st.sel.has(i)) st.sel.delete(i); else if(st.sel.size < C.max) st.sel.add(i); return draw() }
  const act = d.act;
  if(act === 'again'){ newMission(C); draw(); return scrollTo(0, 0) }
  if(act === 'train'){
    const train = [...st.sel].map(i => C.pool[i]), got = C.test.map(x => knn(train, x)), right = C.test.filter((x, i) => got[i] === x.y).length, acc = pct(right, C.test.length);
    st.runs++; st.last = {got, right, acc}; st.best = Math.max(st.best || 0, acc); if(acc === 100) st.done = true; return draw();
  }
  if(act === 'trainok' || act === 'botok'){ st.done = true; return draw() }
  if(act === 'testbot'){
    const got = C.tests.map(([t]) => matchIntent(st.assign, t)), right = C.tests.filter((x, i) => got[i] === x[1]).length, acc = pct(right, C.tests.length);
    st.runs++; st.last = {got, right, acc}; st.best = Math.max(st.best || 0, acc); if(acc === 100) st.done = true; return draw();
  }
  if(act === 'lock'){
    const it = C.items, says = x => x[2] >= st.t, fn = it.filter(x => !says(x) && x[3]).length, fp = it.filter(x => says(x) && !x[3]).length;
    st.locks++;
    if(fn <= C.goal.fn && fp <= C.goal.fp){ st.met = true; st.lockedAt = st.t }
    else st.msg = `Not yet: ${fn} miss${fn === 1 ? '' : 'es'} (goal: at most ${C.goal.fn}) and ${fp} false alarm${fp === 1 ? '' : 's'} (goal: at most ${C.goal.fp}). Move the threshold and try again.`;
    return draw();
  }
  if(act === 'giveup'){ st.gaveUp = true; return draw() }
  if(act === 'send'){
    st.sends++;
    const ch = C.parts.map((p, i) => p.opts[st.pick[i]]), bad = C.parts.map((p, i) => [p, ch[i]]).filter(([, o]) => !o[1]);
    st.reply = {p: promptText() || '(empty)', r: ch.map(o => o[2]).filter(Boolean).join(' ') || C.vague, fb: bad.length ? `${C.bot} did its best, but the prompt could be better. Look again at: ${bad.map(([p]) => p.name).join(', ')}.` : ''};
    if(!bad.length){ st.allGood = true; st.reply.r = C.goodReply }
    return draw();
  }
});
app.addEventListener('input', e => { const r = e.target.closest('[data-th]'); if(r && C){ M.st.t = +r.value; const l = $('#thlive'); if(l) l.innerHTML = thLive() } });
app.addEventListener('change', e => { const s = e.target.closest('[data-as]'); if(s && C){ if(s.value) M.st.assign[+s.dataset.as] = s.value; else delete M.st.assign[+s.dataset.as] } });

function route(){
  const m = location.hash.match(/^#([A-D])$/);
  const c = m && LAB.cases.find(x => x.id === m[1]);
  if(!c){ C = null; return renderPick() }
  if(!C || C.id !== c.id) newMission(c);
  draw(); scrollTo(0, 0);
}
addEventListener('hashchange', route);
// Sign-in: merge the account's saved lab result into this browser, and send this browser's result to the account.
if(Cloud && Cloud.onChange) Cloud.onChange(c => {
  const who = $('#who'); if(who){ who.innerHTML = c.user ? `<span>👤 ${esc(c.user.displayName || 'Signed in')}</span>` : c.ready ? '<a class="btn small" href="../?next=aifound">Sign in to save</a>' : '' }
  if(!c.user || !c.profile) return;
  data = load();
  const aif = c.profile.aif || {}, mine = data.reviews[RKEY], theirs = (aif.reviews || {})[RKEY];
  Object.entries(aif.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s) data.stars[k] = s });
  if(theirs && (!mine || (mine.best || 0) < (theirs.best || 0))) data.reviews[RKEY] = theirs;
  saveLocal();
  if(mine && (!theirs || (theirs.best || 0) < (mine.best || 0))) saveCloud();
  if(!C) renderPick();
});
// For tests (tools/aifound/e2e.js): the lab's data and models.
window.AIFLab = {LAB, knn, matchIntent: (assign, text, c) => { const keep = C; C = c; const r = matchIntent(assign, text); C = keep; return r }};
route();
})();
