// AP Networking Classroom Edition · browser labs (lab.html?unit=N). A pretend device (Unit 1: a laptop; Unit 2: a home
// network) whose apps, readings and terminal commands come from the lab's engine in labs/unitN.js (APN.SIM_LABS[N].engine).
// Every reading is worked out from the case's root cause and what the student has done so far. The student works a help desk ticket: ask, investigate, theory, fix, verify, document. Scored out of 100
// per case; the lab score is the average of the cases. Saved with the course progress as reviews.labN =
// {best, done, cases: {A: {best, stars, at}}, at} (localStorage cyberteaches:apnetworking + Cloud.saveApn), so the
// Teacher Dashboard shows it. Lab data: labs/unitN.js (APN.SIM_LABS[N]).
(function(){
'use strict';
const Cloud = window.Cloud, APN = window.APN;
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const U = +(new URLSearchParams(location.search).get('unit') || 1);
const LAB = (APN.SIM_LABS || {})[U];
if(!LAB){ app.innerHTML = '<p>This lab is not ready yet. <a href="./">Back to the course</a></p>'; return }
const KEY = 'cyberteaches:apnetworking', RKEY = 'lab' + U;
document.title = `Unit ${U} Lab: ${LAB.title} | AP Networking Classroom Edition`;

// ---------- progress (shared with the course page) ----------
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)) || {}; d.stars = d.stars || {}; d.learned = d.learned || {}; d.reviews = d.reviews || {}; return d } catch(e){ return {stars: {}, learned: {}, reviews: {}} } };
let data = load();
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
const saveCloud = () => { if(Cloud && Cloud.user && Cloud.saveApn) Cloud.saveApn({stars: data.stars, reviews: data.reviews}).catch(e => console.error('Could not save the lab', e)) };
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

// ---------- one case: the simulated device (state, apps and commands come from the lab's engine) ----------
let C = null, S = null, E = null, openApp = null, APPS = {};
const term = [];
const bar = (v, warn) => `<div class="meter${v >= warn ? ' hot' : ''}"><i style="width:${v}%"></i></div>`;
const TERMINAL = { icon: '⌨️', name: 'Terminal', draw(){
    return `<div class="termbox" id="termOut">${term.map(l => esc(l)).join('\n')}</div><form id="termForm" class="termin"><span>${esc(LAB.prompt || 'C:\\>')}</span><input id="termIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command" placeholder="type a command, like help"></form>` },
    after(){ const f = $('#termForm'), i = $('#termIn'), o = $('#termOut'); o.scrollTop = o.scrollHeight; i.focus();
      f.onsubmit = e => { e.preventDefault(); runCmd(i.value); i.value = ''; draw(); } } };
function newCase(c){
  C = c; openApp = null; term.length = 0; term.push(LAB.termHello || 'CyberTeaches Terminal. Type help to see the commands.');
  S = { asked: new Set(), tools: new Set(), toolsBefore: 0, tries: 0, theoryOk: false, fixedAt: 0, verified: false, harm: [], submitted: null, msg: '' };
  E = LAB.engine({C, S, LAB, esc, bar, $, term, useTool, noteFix, restart, terminal: TERMINAL});
  APPS = E.apps;
}
const fixed = () => E.fixed();
function noteFix(){
  if(fixed()){ if(!S.fixedAt) S.fixedAt = Date.now() } else { S.fixedAt = 0; S.verified = false }
}
function useTool(t){
  S.tools.add(t);
  noteFix();
  if(S.fixedAt && E.want.includes(t)) S.verified = true;
}
function restart(reason){
  const m = E.onRestart && E.onRestart();
  S.msg = reason || m || E.restartMsg || 'Restarted.'; openApp = null; noteFix();
}
function runCmd(raw){
  const cmd = String(raw).trim(), low = cmd.toLowerCase(); term.push((LAB.prompt || 'C:\\>') + ' ' + cmd);
  if(!cmd) return;
  if(low === 'help'){ term.push(E.help); return }
  if(low === 'cls' || low === 'clear'){ term.length = 0; return }
  E.cmd(cmd, low);
}

// ---------- scoring ----------
function score(doc){
  const parts = [];
  const inv = (S.asked.size >= 2 ? 10 : S.asked.size ? 5 : 0) + (S.toolsBefore >= 2 ? 10 : S.toolsBefore ? 5 : 0);
  parts.push(['Investigate: asked questions and collected evidence before the theory', inv, 20]);
  parts.push(['Theory: chose the right root cause', S.tries === 1 ? 30 : S.tries === 2 ? 15 : 5, 30]);
  parts.push(['Fix: fixed the root cause without causing harm', Math.max(0, (fixed() ? 25 : 0) - 8 * S.harm.length), 25]);
  parts.push(['Verify: checked the fix with a tool', S.verified ? 10 : 0, 10]);
  const d = ['symptom', 'evidence', 'fix', 'result'].filter(k => (doc[k] || '').trim().length >= 25).length;
  parts.push(['Document: wrote up the ticket', Math.round(d * 3.75), 15]);
  return {parts, total: parts.reduce((t, p) => t + p[1], 0)};
}

// ---------- screens ----------
function renderPick(){
  const r = labRec();
  app.innerHTML = `<div class="lhead"><div><span class="kick">UNIT ${U} · BROWSER LAB</span><h1>${esc(LAB.title)}</h1></div><span class="spacer"></span><a class="btn small" href="./">All lessons</a></div>
    <section class="card"><p>${esc(LAB.intro)}</p><p class="muted small">Each case is scored out of 100: investigate (20), theory (30), fix (25), verify (10), document (15). Your lab score is the average of all ${LAB.cases.length} cases. Your best score on each case is kept.</p>
      <p><b>Lab score: ${r.best || 0}/100</b> · ${r.done || 0} of ${LAB.cases.length} cases done</p></section>
    <div class="casegrid">${LAB.cases.map(c => { const k = (r.cases || {})[c.id];
      return `<a class="casecard${k ? ' done' : ''}" href="#case-${c.id}"><span class="av">${c.avatar}</span><b>Case ${c.id}: ${esc(c.name)}</b><small>${esc(c.report.slice(0, 90))}…</small><span class="cs">${k ? '★'.repeat(k.stars) + '☆'.repeat(3 - k.stars) + ' · best ' + k.best : 'Not started'}</span></a>` }).join('')}</div>
    ${(APN.LABS || {})[U] ? `<p class="muted small">After the browser lab, your teacher may assign the team lab: <a href="${APN.LABS[U].url}" target="_blank" rel="noopener">Lab ${APN.LABS[U].n}: ${esc(APN.LABS[U].title)}</a>.</p>` : ''}`;
}
function step(n, title, body, state){ return `<section class="stepcard ${state}"><h3><span class="sn">${state === 'done' ? '✓' : n}</span>${title}</h3>${state === 'todo' ? '' : body}</section>` }
function draw(){
  const keep = document.activeElement && document.activeElement.id;
  const doc = S.doc || (S.doc = {});
  const a = openApp && APPS[openApp];
  const screen = a ? `<div class="win"><div class="wbar">${a.icon} ${a.name}<span class="spacer"></span><button class="x" data-close="1" aria-label="Close">✕</button></div><div class="wbody">${a.draw()}</div></div>`
    : `<div class="desk"><p>${C.avatar} ${esc(C.name)}</p><p class="muted small">Open an app from the bar below to collect evidence.</p></div>`;
  const theoryDone = S.theoryOk, isFixed = fixed();
  app.innerHTML = `<div class="lhead"><div><span class="kick">UNIT ${U} LAB · CASE ${C.id}</span><h1>${esc(C.name)}</h1></div><span class="spacer"></span><button class="btn small" id="restartCase">Start this case over</button><a class="btn small" href="#">All cases</a></div>
    <div class="labgrid"><div><div class="laptop"><div class="screen">${screen}</div>
      <div class="dock">${Object.entries(APPS).map(([k, x]) => `<button class="dk${openApp === k ? ' on' : ''}" data-app="${k}"><span>${x.icon}</span>${x.name}</button>`).join('')}<button class="dk" data-power="1"><span>🔄</span>${esc(E.restartLabel || 'Restart')}</button></div></div>
      ${S.msg ? `<p class="simmsg" role="status">${esc(S.msg)}</p>` : ''}
      <p class="muted small">Evidence you collected: ${S.tools.size ? [...S.tools].map(t => E.toolNames[t] || t).join(', ') : 'none yet'}</p></div>
    <div class="ticket">
      ${step(1, 'Read the ticket and ask questions', `<div class="report"><b>${C.avatar} ${esc(C.name.split('\'')[0])} says:</b> "${esc(C.report)}"</div><div class="asks">${C.ask.map((q, i) => S.asked.has(i) ? `<p class="ans"><b>${esc(q[0])}</b><br>"${esc(q[1])}"</p>` : `<button class="btn small" data-ask="${i}">${esc(q[0])}</button>`).join('')}</div>`, 'open')}
      ${step(2, 'Collect evidence and choose a theory', `<p class="muted small">Use at least two tools on ${esc(LAB.device)} first. Then choose the most likely root cause.</p>${theoryDone ? `<p class="okbox">✅ ${esc(LAB.causes.find(x => x[0] === C.problem)[1])}</p>` : `<select id="theory"><option value="">Choose the root cause…</option>${LAB.causes.map(x => `<option value="${x[0]}">${esc(x[1])}</option>`).join('')}</select> <button class="btn small primary" id="theoryBtn">Check theory</button>${S.theoryMsg ? `<p class="warnbox">${esc(S.theoryMsg)}</p>` : ''}`}`, theoryDone ? 'done' : 'open')}
      ${step(3, 'Fix the root cause', `<p class="muted small">Use the apps on ${esc(LAB.device)} to fix the root cause, not just the symptom. Some fixes need a restart. Avoid deleting or stopping things the owner needs.</p>`, !theoryDone ? 'todo' : 'open')}
      ${step(4, 'Verify', `<p class="muted small">Check your fix with a tool and look at the readings. Then press the button.</p><button class="btn small primary" id="verifyBtn">I checked: it is fixed</button>${S.verifyMsg ? `<p class="${S.verifyOk ? 'okbox' : 'warnbox'}">${esc(S.verifyMsg)}</p>` : ''}`, !theoryDone ? 'todo' : S.verifyOk ? 'done' : 'open')}
      ${step(5, 'Document the ticket', `<p class="muted small">Write at least one full sentence in each box. Use the readings as evidence.</p>
        ${[['symptom', 'Symptom: what the user noticed', 'The symptom was ___.'], ['evidence', 'Evidence: the readings that showed the root cause', 'The evidence was ___ because it showed ___.'], ['fix', 'Fix: the exact steps you took', 'I fixed it by ___, then ___.'], ['result', 'Verification: how you know it works now', 'After the fix, ___ showed ___.']].map(([k, l, ph]) => `<label class="docf">${l}<textarea id="doc_${k}" rows="2" placeholder="${esc(ph)}">${esc(doc[k] || '')}</textarea></label>`).join('')}
        <button class="btn primary" id="submitBtn">Submit ticket</button>${S.submitMsg ? `<p class="warnbox">${esc(S.submitMsg)}</p>` : ''}`, !S.verifyOk ? 'todo' : 'open')}
      ${S.submitted ? `<section class="stepcard result"><h3>Ticket scored: ${S.submitted.total}/100 ${'★'.repeat(S.submitted.stars)}${'☆'.repeat(3 - S.submitted.stars)}</h3><table class="simt"><tbody>${S.submitted.parts.map(p => `<tr><td>${esc(p[0])}</td><td><b>${p[1]}</b>/${p[2]}</td></tr>`).join('')}</tbody></table>${S.harm.length ? `<p class="warnbox">Points lost for: ${esc(S.harm.join('; '))}.</p>` : ''}<p><a class="btn primary" href="#">Back to all cases</a> <button class="btn" id="againBtn">Try this case again</button></p></section>` : ''}
    </div></div>`;
  bind();
  if(a && a.after) a.after();
  if(keep && keep.startsWith('doc_')){ const el = $('#' + keep); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length) } }
}
function bind(){
  app.querySelectorAll('[data-app]').forEach(b => b.onclick = () => { openApp = b.dataset.app; S.msg = ''; draw() });
  const p = app.querySelector('[data-power]'); if(p) p.onclick = () => { restart(); draw() };
  const x = app.querySelector('[data-close]'); if(x) x.onclick = () => { openApp = null; draw() };
  const w = app.querySelector('.wbody'); if(w && openApp && APPS[openApp].act) w.onclick = e => { if(APPS[openApp].act(e)) draw() };
  app.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => { S.asked.add(+b.dataset.ask); draw() });
  const tb = $('#theoryBtn'); if(tb) tb.onclick = () => {
    const v = $('#theory').value; if(!v){ S.theoryMsg = 'Choose a theory first.'; return draw() }
    if(S.tools.size < 1){ S.theoryMsg = 'Collect evidence first: open at least one tool on ' + LAB.device + '.'; return draw() }
    S.tries++; if(!S.tries || S.tries === 1) S.toolsBefore = S.tools.size;
    if(v === C.problem){ S.theoryOk = true; S.theoryMsg = ''; S.msg = 'Theory confirmed by the evidence. Now fix the root cause.' }
    else S.theoryMsg = (LAB.theoryHints || {})[v] || 'The evidence does not support that theory. Look again at the readings and the answers to your questions.';
    draw() };
  const vb = $('#verifyBtn'); if(vb) vb.onclick = () => {
    noteFix();
    if(!fixed()){ S.verifyOk = false;
      S.verifyMsg = (E.verifyHint && E.verifyHint()) || 'Not yet. The readings still show the problem. Did you fix the root cause, or only the symptom?' }
    else if(!S.verified){ S.verifyOk = false; S.verifyMsg = 'It might be fixed, but you have not checked. Open the tool that showed the problem and look at the reading again.' }
    else { S.verifyOk = true; S.verifyMsg = 'Verified: the readings are back to normal.' }
    draw() };
  app.querySelectorAll('textarea[id^="doc_"]').forEach(t => t.oninput = () => { S.doc[t.id.slice(4)] = t.value });
  const sb = $('#submitBtn'); if(sb) sb.onclick = () => {
    const doc = S.doc || {}, short = ['symptom', 'evidence', 'fix', 'result'].filter(k => (doc[k] || '').trim().length < 25);
    if(short.length >= 3){ S.submitMsg = 'Write at least one full sentence in each box before you submit.'; return draw() }
    const sc = score(doc), rec = record(C.id, sc.total);
    S.submitted = {...sc, stars: rec.stars}; S.submitMsg = ''; draw();
    app.querySelector('.result').scrollIntoView({behavior: 'smooth', block: 'center'}) };
  const rc = $('#restartCase'); if(rc) rc.onclick = () => { newCase(C); draw() };
  const ag = $('#againBtn'); if(ag) ag.onclick = () => { newCase(C); draw(); scrollTo(0, 0) };
}
function route(){
  const m = location.hash.match(/^#case-([A-Z])$/);
  const c = m && LAB.cases.find(x => x.id === m[1]);
  if(!c){ C = null; return renderPick() }
  if(!C || C.id !== c.id) newCase(c);
  draw(); scrollTo(0, 0);
}
addEventListener('hashchange', route);
// Sign-in: merge the account's saved lab result into this browser, and send this browser's result to the account.
if(Cloud && Cloud.onChange) Cloud.onChange(c => {
  const who = $('#who'); if(who){ who.innerHTML = c.user ? `<span>👤 ${esc(c.user.displayName || 'Signed in')}</span>` : c.ready ? '<a class="btn small" href="../?next=apnetworking">Sign in to save</a>' : '' }
  if(!c.user || !c.profile) return;
  data = load();
  const apn = c.profile.apn || {}, mine = data.reviews[RKEY], theirs = (apn.reviews || {})[RKEY];
  Object.entries(apn.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s) data.stars[k] = s });
  if(theirs && (!mine || (mine.best || 0) < (theirs.best || 0))) data.reviews[RKEY] = theirs;
  saveLocal();
  if(mine && (!theirs || (theirs.best || 0) < (mine.best || 0))) saveCloud();
  if(!C) renderPick();
});
route();
})();
