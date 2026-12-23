// Teacher Dashboard tab for the AP Cybersecurity Classroom Edition (loaded by academy/teacher.html).
// Uses the dashboard's own globals: classes, current, roster, $, esc, foldify, applyLevelTheme, ago, Cloud.
// Lesson locks: classes/{code}.cyOpen = [lesson ids open to students]; a class that never set it has only Lesson 1.1 open.
// Progress: classes/{code}/students/{uid}.cy.stars = {'1.1-3': 3, ...}.
const cyOpenRows = new Set();   // lessons expanded in the progress table
const cyStars = s => ((s.cy || {}).stars) || {};
const cyRev = (s, u) => (((s.cy || {}).reviews) || {})['u' + u];
// Semester final exam (academy/apcyber/final.js): review.ucyf1 = {score (Part A, out of 100), missed, answers, tries, at, written}.
const cyFin = s => window.CY && CY.FINAL ? ((s.review || {})['u' + CY.FINAL.key] || null) : null;
const cyFinW = e => e && e.written && e.written.scores ? e.written : null;
const cyFinSum = a => (a || []).reduce((x, y) => x + y, 0);
// One total out of 100 (academy/score100.js): Part A multiple choice (mcWeight = 75 points) + Part B written (writtenWeight = 25),
// the same formula as CY.FINAL.finalScore. A student who wrote no Part B answers gets 0 for Part B (nothing to grade).
const cyFinCalc = e => e && e.score != null && window.Score100 ? Score100.calc(e.score, cyFinW(e), true, !(e.answers && Object.keys(e.answers).some(k => /^qo\d+$/.test(k))), {mc: CY.FINAL.mcWeight, w: CY.FINAL.writtenWeight}) : null;
const cyFinScore = e => { const t = cyFinCalc(e); return t && t.graded ? t.total : null };
// Turned in but Part A not scored yet (the gradeFinal function scores it; the page has no answers).
const cyFinPending = e => !!(e && e.score == null && e.answers && e.answers.kv === 2);
const cyFinTried = new Set();   // classes this page already asked the function to score
function cyFinScoreClass(code, quiet){
  cyFinTried.add(code);
  const m = () => document.getElementById('cyFinMsg');
  if(!quiet && m()) m().textContent = 'Scoring Part A…';
  return CY.gradeFinal({code}).then(r => { if(!quiet && m()) m().textContent = `Scored ${r.graded} exam${r.graded === 1 ? '' : 's'}. The table updates in a moment.` },
    e => { console.error('Could not score the final exams', e); if(m()) m().textContent = 'Part A could not be scored right now: ' + e.message + ' Try "Score Part A" again later.' });
}
let cyFinKeyP = null;
// "Left page" on the final exam: answers.away (times), awayS (seconds), fsx (full-screen exits), awayLog ('m:ss+Ns' = minutes into the exam + time away).
function cyAwayCell(e){
  const a = (e && e.answers) || {};
  if(a.away == null) return '<span class="muted" title="Turned in before this was recorded">·</span>';
  const n = a.away || 0, fs = a.fsx || 0;
  if(!n && !fs) return '<span title="Never left the exam page">✓ 0</span>';
  const tip = `Left the page ${n} time${n === 1 ? '' : 's'}, ${a.awayS || 0} seconds in all${fs ? `, left full screen ${fs} time${fs === 1 ? '' : 's'}` : ''}.${a.awayLog ? ' When (minutes into the exam + time away): ' + a.awayLog.split(',').join(', ') : ''}`;
  return `<span class="cell" style="color:#B42318;font-weight:700" title="${esc(tip)}">⚠️ ${n}× <small>(${a.awayS || 0}s)</small>${fs ? ` <small>⛶ ${fs}</small>` : ''}</span>`;
}   // the decrypted rubric goes into the written-answer panel once per page
function cyFinalSection(c){
  const F = CY.FINAL; if(!F || !roster.length) return '';
  const took = roster.filter(s => cyFin(s)), graded = took.filter(s => cyFinScore(cyFin(s)) != null), retake = (c.cyRetake || {});
  const ung = window.WR && WR.on() ? WR.ungraded('u' + F.key).length : 0, pend = roster.filter(s => cyFinPending(cyFin(s))).length;
  if(pend && CY.gradeFinal && !cyFinTried.has(c.code)) setTimeout(() => cyFinScoreClass(c.code, true), 0);
  if(window.WR && CY.finalKey && !cyFinKeyP) cyFinKeyP = CY.finalKey().then(k => WR.patch('u' + F.key, k.written), e => console.warn('Final exam rubric not opened', e));
  const avg = graded.length ? Math.round(graded.reduce((t, s) => t + cyFinScore(cyFin(s)), 0) / graded.length) : null;
  const unitCols = F.units.map(u => ({u, n: F.mc.filter(q => q.u === u).length}));
  return `<div class="toolbar"><h2>🎓 ${esc(F.title)} (Units ${F.units.join(', ')})</h2><div class="spacer"></div>
      ${pend ? `<button class="btn" id="cyFinScore" title="Score Part A for every turned-in exam that has no score yet.">Score Part A (${pend})</button>` : ''}${ung ? `<button class="btn" id="cyFinAll" title="The AI coach scores Part B for every student who turned in and has no written score yet. You can check and change every score.">✨ Grade all ${ung} with AI</button>` : ''}<button class="btn" id="cyFinCsv">Download CSV</button></div>
    <p class="muted" style="margin:0 0 8px">Students see the exam after Unit 3 on the course page once you open it in the lesson locks above (<b>🎓 Final</b>). ${F.count()} multiple-choice questions (Part A, ${F.mcWeight} points) and ${F.written.length} written answers (Part B, ${F.writtenWeight} points), total 100, about ${F.minutes} minutes, one turn-in. Part B is graded here: ✨ Grade all with AI, or ✍️ on a student to check and change any score. The <b>total</b> out of 100 (Part A + Part B) appears when Part B is graded, and changes when you change a Part B score. <a href="apcyber/#F1" target="_blank" rel="noopener">Preview the exam with the answer key</a>.</p>
    ${CY.FGUIDE ? `<p style="margin:0 0 8px"><label><input type="checkbox" id="cyGuideOn" ${c.cyGuideOff ? '' : 'checked'}> <b>📘 ${esc(CY.FGUIDE.title)} open to students</b></label> (open by default once a Unit 1 to 3 lesson is open; new practice questions, not the exam's). <a href="apcyber/#G1" target="_blank" rel="noopener">Open it</a> · <a href="resources/apcyber/final-study-guide/study-guide-digital.docx" download="semester-1-final-study-guide-digital.docx">⬇ Digital copy (Word)</a> · <button class="btn sm" id="cyGuideKey" type="button">Answer key (Word)</button></p>` : ''}
    <p style="margin:0 0 8px"><label><input type="checkbox" id="cyFinFs" ${c.cyFinalFs ? 'checked' : ''}> <b>Full screen exam:</b> students must take the exam in full screen; leaving it is recorded</label>. Leaving the page (another tab, app, window, or a browser side panel such as an AI helper) is always recorded in the <b>Left page</b> column. Hover a number to see when. A web page can't block other apps; it can only notice when the student leaves.</p>
    <p class="muted" id="cyFinMsg" role="status" style="margin:0 0 8px">${took.length} of ${roster.length} turned in · ${graded.length} graded${avg != null ? ` · class average ${avg}` : ''}</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th><th title="Semester 1 Final Study Guide: best practice score out of 100">Study guide</th><th title="Part A multiple choice, out of ${F.mcWeight} points">Part A /${F.mcWeight}</th>${unitCols.map(x => `<th>Unit ${x.u}</th>`).join('')}<th title="Part B written answers, out of ${F.writtenWeight} points">Part B /${F.writtenWeight}</th><th title="Part A + Part B">Total /100</th><th title="Times the student left the exam page (another tab, app, window or side panel) and full-screen exits">Left page</th><th>Turned in</th><th>Retake</th></tr></thead><tbody>${roster.map(s => {
      const e = cyFin(s), fin = cyFinScore(e), missed = new Set((e && e.missed) || []), w = window.WR ? WR.chip(s, 'u' + F.key, e) : '';
      const g = (s.review || {})['g' + F.key], gcell = `<td>${g ? `<b>${g.best}</b> <small class="muted">(${g.tries} ${g.tries === 1 ? 'try' : 'tries'})</small>${window.Focus ? Focus.chip(g) : ''}` : '<span class="muted">·</span>'}</td>`;
      if(!e) return `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${gcell}<td colspan="${5 + unitCols.length}" class="muted">Not turned in</td><td></td></tr>`;
      const right = F.mc.length - missed.size, allowed = retake[s.uid] === e.tries, sc = e.score != null;
      const t = cyFinCalc(e);
      return `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${gcell}
        <td title="${sc ? right + ' of ' + F.mc.length + ' right (' + e.score + '%)' : 'Turned in, not scored yet'}">${sc && t ? `<b>${t.mc}</b> <small class="muted">(${right}/${F.mc.length} right)</small>` : '<span class="muted">Scoring…</span>'}</td>
        ${unitCols.map(x => `<td>${sc ? F.mc.filter(q => q.u === x.u && !missed.has(q.id)).length + '/' + x.n : '·'}</td>`).join('')}
        <td>${t && t.graded ? `<b>${t.wr}</b> <small class="muted">(${t.blank ? 'no answers' : t.wRaw[0] + '/' + t.wRaw[1] + ' pts'})</small> ` : ''}${w || (!t || !t.graded ? '<span class="muted">·</span>' : '')}</td>
        <td><b style="font-size:1.15em">${fin != null ? fin : '…'}</b></td>
        <td>${cyAwayCell(e)}</td>
        <td class="muted">${ago(e.at)}${e.tries > 1 ? ` <small>(try ${e.tries})</small>` : ''}</td>
        <td>${allowed ? '<span class="muted" title="The student can take the exam again. Their new turn-in replaces this one.">Allowed ✓</span>' : `<button class="btn sm" data-cyretake="${esc(s.uid)}" data-tries="${e.tries}" title="Let this student take the exam again. The new turn-in replaces this score.">Allow retake</button>`}</td></tr>` }).join('')}</tbody></table></div></section>`;
}
// ---------- Capture the Flag (academy/apcyber/ctf.js): cy.ctf = {u1: {'c1-1': {p: points, h: 1 if hint used, t}}} ----------
const cyCtf = s => ((s.cy || {}).ctf) || {};
let cyCtfShow = null;   // the projector leaderboard: null = closed, 0 = all units, N = Unit N
const cyCtfShort = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
function cyCtfRows(u){
  return roster.map(s => { const x = cyCtf(s), pts = u ? CY.ctfPoints(x, u) : CY.ctfTotal(x), found = u ? CY.ctfFound(x, u) : (CY.CTF || []).reduce((t, C) => t + CY.ctfFound(x, C.u), 0);
    const last = Math.max(0, ...Object.values(u ? (x['u' + u] || {}) : Object.assign({}, ...Object.values(x))).map(r => (r && r.p > 0 && r.t) || 0));
    return {s, pts, found, last} }).filter(r => r.pts > 0).sort((a, b) => b.pts - a.pts || a.last - b.last);   // ties: who got there first
}
function cyCtfSection(){
  if(!CY.CTF || !roster.length) return '';
  const any = roster.some(s => CY.ctfTotal(cyCtf(s)) > 0);
  return `<div class="toolbar"><h2>🚩 Capture the Flag</h2><div class="spacer"></div><button class="btn" id="cyCtfBoard" type="button">📺 Show leaderboard on the projector</button><button class="btn" id="cyCtfKey" type="button" title="Teacher only: every answer and where to find it">🔑 Answer key</button></div>
    <p class="muted" style="margin:0 0 8px">Each unit ends with a Capture the Flag on the course page (it opens with the unit's last lesson). Students search made-up logs, emails, files and web pages for ${CY.CTF.reduce((t, C) => t + C.tasks.length, 0)} hidden flags and answers, using the Toolbox to decode them. A hint costs 25% of a mission's points; wrong answers cost nothing. Ties go to whoever finished first. Open a CTF to try it yourself: ${CY.CTF.map(C => `<a href="apcyber/#CTF${C.u}" target="_blank" rel="noopener">Unit ${C.u}</a>`).join(' · ')}.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${CY.CTF.map(C => `<th title="${esc(C.title)}: points out of ${CY.ctfMax(C.u)} (flags found)">Unit ${C.u}</th>`).join('')}<th>Total</th><th title="Hints used">Hints</th></tr></thead><tbody>${roster.map(s => { const x = cyCtf(s), hints = Object.values(x).reduce((t, m) => t + Object.values(m || {}).filter(r => r && r.h).length, 0);
      return `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${CY.CTF.map(C => { const f = CY.ctfFound(x, C.u); return `<td>${f ? `<b>${CY.ctfPoints(x, C.u)}</b> <small class="muted">(${f}/${C.tasks.length}${f === C.tasks.length ? ' 🏆' : ''})</small>` : '<span class="muted">·</span>'}</td>` }).join('')}<td><b>${CY.ctfTotal(x) || '·'}</b></td><td>${hints || '<span class="muted">0</span>'}</td></tr>` }).join('')}</tbody></table></div>${any ? '' : '<p class="muted" style="margin:8px 0 0">No flags captured yet.</p>'}</section>`;
}
function cyCtfPaint(){
  let o = document.getElementById('cyCtfOverlay');
  if(cyCtfShow == null){ if(o) o.remove(); return }
  if(!o){ o = document.createElement('div'); o.id = 'cyCtfOverlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Capture the Flag leaderboard');
    o.style.cssText = 'position:fixed;inset:0;z-index:9000;background:radial-gradient(circle at 30% 0,#173A4F,#0D1B2A 70%);color:#EAF2F6;overflow:auto;padding:28px clamp(16px,4vw,56px);font-family:var(--f-body,system-ui)';
    document.body.appendChild(o);
    o.addEventListener('click', e => { const b = e.target.closest('[data-ctfu]'); if(b){ cyCtfShow = +b.dataset.ctfu; cyCtfPaint() } if(e.target.closest('#cyCtfClose')){ cyCtfShow = null; cyCtfPaint() } });
    document.addEventListener('keydown', function k(e){ if(e.key === 'Escape' && document.getElementById('cyCtfOverlay')){ cyCtfShow = null; cyCtfPaint(); document.removeEventListener('keydown', k) } }) }
  const u = cyCtfShow, C = u ? CY.ctfOf(u) : null, rows = cyCtfRows(u).slice(0, 15), medal = ['🥇', '🥈', '🥉'], top = rows[0] ? rows[0].pts : 1;
  o.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:18px"><div style="flex:1;min-width:260px"><div style="color:#8FE3D9;font-weight:800;letter-spacing:.08em;font-size:14px">🚩 CAPTURE THE FLAG · LIVE</div>
      <h1 style="margin:4px 0 0;font-size:clamp(30px,4.6vw,54px);font-family:var(--f-display,system-ui)">${C ? esc(C.title) : 'All operations'}</h1></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">${[0, ...CY.CTF.map(x => x.u)].map(k => `<button type="button" data-ctfu="${k}" style="border:2px solid ${k === u ? '#E9B21B' : 'rgba(255,255,255,.25)'};background:${k === u ? '#E9B21B' : 'transparent'};color:${k === u ? '#2A1E00' : '#fff'};border-radius:10px;padding:7px 12px;font-weight:800;cursor:pointer">${k ? 'Unit ' + k : 'All'}</button>`).join('')}<button type="button" id="cyCtfClose" style="border:2px solid rgba(255,255,255,.4);background:transparent;color:#fff;border-radius:10px;padding:7px 12px;font-weight:800;cursor:pointer">✕ Close</button></div></div>
    ${rows.length ? `<ol style="list-style:none;margin:0;padding:0;display:grid;gap:10px">${rows.map((r, i) => `<li style="display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;background:rgba(255,255,255,${i < 3 ? .12 : .06});border:1px solid rgba(143,227,217,.25);border-radius:14px;padding:10px 16px">
      <span style="font-size:${i < 3 ? 40 : 26}px;text-align:center;font-weight:800">${medal[i] || i + 1}</span>
      <div><div style="font-size:clamp(20px,2.4vw,30px);font-weight:800">${esc(cyCtfShort(r.s.name || r.s.username))}</div><div style="height:10px;border-radius:99px;background:rgba(255,255,255,.12);margin-top:6px;overflow:hidden"><i style="display:block;height:100%;width:${Math.max(3, r.pts / top * 100)}%;background:linear-gradient(90deg,#8FE3D9,#E9B21B);border-radius:99px"></i></div></div>
      <div style="text-align:right"><div style="font-size:clamp(22px,2.6vw,34px);font-weight:800;color:#E9B21B">${r.pts}</div><div style="color:#C9DAE3;font-size:15px">🚩 ${r.found} flag${r.found === 1 ? '' : 's'}</div></div></li>`).join('')}</ol>`
      : `<p style="font-size:24px;color:#C9DAE3;margin-top:40px;text-align:center">No flags captured yet. The first flag puts you on the board!</p>`}
    <p style="color:#8FA9B8;margin-top:16px;font-size:14px">Updates live as students capture flags. First names and last initials only. Press Esc to close.</p>`;
}
function cyCtfWire(c){
  const b = $('#cyCtfBoard'); if(b) b.onclick = () => { cyCtfShow = 0; cyCtfPaint() };
  // The tab opens right away (inside the click, so pop-up blockers allow it), then gets the key once it is decrypted.
  const k = $('#cyCtfKey'); if(k) k.onclick = () => { if(!window.KeyLock) return; const w = window.open('', '_blank');
    if(w) w.document.write('<p style="font-family:sans-serif">Opening the answer key…</p>');
    KeyLock.run(k, async () => {
      if(!w) throw Object.assign(new Error('Your browser blocked the new tab. Allow pop-ups for this site and try again.'), {teacher: true});
      try { const html = await KeyLock.html('resources/apcyber/ctf/'); w.document.open(); w.document.write(html); w.document.close() } catch(e){ w.close(); throw e } }) };
  if(cyCtfShow != null) cyCtfPaint();   // the projector board updates live with the roster
}
const cyUnits = () => CY.UNITS.filter(u => CY.LESSONS.some(L => L.unit === u.u));
function cyTable(){
  const lessons = CY.LESSONS;
  const head1 = lessons.map(L => { const o = cyOpenRows.has(L.id), u = CY.unitOf(L.unit);
    return `<th class="lesson" colspan="${(o ? L.challenges.length : 0) + 1}" style="background:${u.color}"><button class="lessonbtn" data-cyl="${L.id}" aria-expanded="${o}" title="${o ? 'Hide' : 'Show'} each challenge">${o ? '▾' : '▸'} ${L.id}${o ? ': ' + esc(L.title) : ''}</button></th>` }).join('');
  const head2 = lessons.map(L => (cyOpenRows.has(L.id) ? L.challenges.map(c => `<th title="Challenge ${c.n}">${c.n}</th>`).join('') : '') + `<th class="score" title="Lesson ${L.id}: ${esc(L.title)}. Score out of 100">Score</th>`).join('');
  const rows = roster.map(s => { const st = cyStars(s), tot = CY.total(st), r = CY.career(st);
    const cells = lessons.map(L => (cyOpenRows.has(L.id) ? L.challenges.map(c => { const v = st[c.key] || 0; return `<td><span class="cell s${v}" title="Challenge ${c.n}: ${v ? v + ' star' + (v > 1 ? 's' : '') : 'not done'}">${v ? '★'.repeat(v) : '·'}</span></td>` }).join('') : '')
      + `<td class="score"><b>${CY.solved(st, L.id) ? CY.score(st, L.id) : '·'}</b></td>`).join('');
    return `<tr><td class="name"><b>${esc(s.name)}</b><small>${esc(s.email || (s.username ? 'Username: ' + s.username : ''))}</small></td>${cells}<td><b>${tot}</b> ★</td><td title="Cases closed (lessons with every challenge solved)"><b>${r.cases}</b>/${lessons.length}</td><td title="Job title on the SOC career path">${r.icon} ${esc(r.name)}</td><td class="muted">${ago(s.updatedAt)}</td></tr>` }).join('');
  return `<table><thead><tr><th class="name" rowspan="2">Student</th>${head1}<th rowspan="2">Stars</th><th rowspan="2" title="Each lesson is a case. It closes when every challenge is solved, and earns a badge.">Cases</th><th rowspan="2" title="SOC career path: Intern, SOC Analyst (Tier 1, Tier 2), Incident Responder, Threat Hunter, Security Architect, CISO">Job title</th><th rowspan="2">Last active</th></tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function renderCyber(err){
  const view = $('#classview'); if(!view) return;
  const c = classes.find(x => x.code === current) || {code: current, name: current};
  applyLevelTheme('easy');
  const open = new Set(CY.openList(c)), n = roster.length;
  const started = roster.filter(s => CY.total(cyStars(s)) > 0).length;
  const short = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
  const board = roster.map(s => ({name: short(s.name), stars: CY.total(cyStars(s)), st: cyStars(s)})).filter(r => r.stars > 0).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  let place = 0, prev = -1;
  const link = new URL('./?class=' + encodeURIComponent(c.code) + '&next=apcyber', location.href).href;  // signs the student in, fills in the class code, then opens the course
  view.innerHTML = `<div class="top2">
    <section class="panel"><span class="label">${esc(c.name)} · class code</span><div class="coderow"><div class="code">${esc(c.code)}</div><button class="btn primary" data-copy="${esc(c.code)}" data-copied="Code copied">Copy code</button></div>
      <p class="muted" style="margin:0 0 8px">Same class and code as your other CyberTeaches courses. Students open the <b>AP Cybersecurity Classroom Edition</b> . Share this link: it signs students in, fills in the class code and opens the course:</p>
      <div class="linkrow"><code id="cyl">${esc(link)}</code><button class="btn" data-copy="${esc(link)}">Copy link</button></div>
      <p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="resources/apcyber/" target="_blank" rel="noopener">📚 Lesson plans, slides and classwork</a><a class="btn" href="apcyber/" target="_blank" rel="noopener">🛡️ Open the course</a></p></section>
    <section class="panel" data-foldpanel="summary"><span class="label">AP Cybersecurity summary</span>
      <p class="foldmini" data-foldmini>${started} of ${n} students started · ${CY.LESSONS.length} lessons ready</p>
      <div class="stats" data-foldbody><div class="stat"><b>${started}</b><span class="muted">of ${n} students started</span></div>
      ${CY.LESSONS.map(L => { const d = roster.filter(s => CY.done(cyStars(s), L.id)).length; return `<div class="stat"><b>${d}</b><span class="muted">finished Lesson ${L.id}</span><div class="bar"><i style="width:${n ? d / n * 100 : 0}%;background:${CY.unitOf(L.unit).color}"></i></div></div>` }).join('')}</div></section></div>
    <div class="toolbar"><h2>AP Cybersecurity lessons open to students</h2><div class="spacer"></div><button class="btn" id="cyUnlockAll">Unlock all</button><button class="btn" id="cyLockAll">Lock all</button></div>
    <p class="muted" style="margin:0 0 8px">New classes start with only Lesson 1.1 open. Tap a lesson to open or lock it for this class. Students see a lock and can't open a locked lesson. Their stars are kept. New lessons appear here as they are published.</p>
    <div class="locks" id="cyLocks">${CY.LESSONS.map(L => { const o = L, u = CY.unitOf(o.unit), on = open.has(o.id);
      return `<button class="lockbtn${on ? '' : ' off'}" data-cy="${o.id}" data-color="${u.color}" aria-pressed="${on}"><span class="lnum" style="background:${on ? u.color : 'var(--line)'}">${o.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` }).join('')}${CY.FINAL ? (() => { const on = open.has(CY.FINAL.id); return `<button class="lockbtn${on ? '' : ' off'}" data-cy="${CY.FINAL.id}" data-final="1" data-color="#0D1B2A" aria-pressed="${on}" title="Not changed by Unlock all / Lock all. Open it on exam day."><span class="lnum" style="background:${on ? '#0D1B2A' : 'var(--line)'}">🎓</span><span class="ltitle">${esc(CY.FINAL.title)} (Units ${CY.FINAL.units.join(', ')})</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` })() : ''}</div>
    ${CY.OUTLINE.length > CY.LESSONS.length ? `<p class="muted" style="margin:8px 0 0">Coming soon: ${CY.UNITS.filter(u => CY.OUTLINE.some(o => o.unit === u.u && !CY.get(o.id))).map(u => 'Unit ' + u.u + ' (' + esc(u.title) + ')').join(', ')}.</p>` : ''}
    <p class="err" id="cyLockErr" role="alert"></p>
    <div class="toolbar"><h2>⚡ AP Cybersecurity Quiz Battle</h2></div>
    <p class="muted" style="margin:0 0 8px">A live 10-question quiz game for the projector, one per lesson. Pick a lesson to start a game; students join on their own devices with the game PIN.</p>
    <div class="locks">${CY.LESSONS.map(L => `<a class="lockbtn" href="quiz/host.html?lesson=cy${L.id}" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${CY.unitOf(L.unit).color}">${L.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">⚡ Quiz Battle</span></a>`).join('')}</div>
    <div class="toolbar"><h2>🛡️ AP Cybersecurity progress</h2><div class="spacer"></div><button class="btn" id="cyCsv" ${n ? '' : 'disabled'}>Download CSV</button></div>
    <div class="legend"><span><i class="cell s3">★★★</i> right on the first try</span><span><i class="cell s2">★★</i> second try</span><span><i class="cell s1">★</i> solved later</span><span><i class="cell s0">·</i> not done</span><span>Click a lesson to show or hide each challenge.</span><span><b>Score</b> per lesson out of 100: 3 stars = 100, 2 stars = 90, 1 star = 80 per challenge, not done = 0</span></div>
    <div class="tablewrap" id="cyTable">${err ? '<div class="empty err">Could not load students.</div>' : n ? cyTable() : '<div class="empty">No students yet. Share the class code.</div>'}</div>
    ${n ? `<div class="toolbar"><h2>📝 Unit review quiz scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit has a study guide and a unit quiz on the course page (after the unit's lessons). It opens when a lesson in that unit is open. Each score is a total out of 100: the best multiple-choice try counts 75 and the written answers (Part 2) 25; a quiz without written answers is the multiple-choice score. * = written answers not graded yet. ✍️ opens a student's written answers: grade them with the AI coach and change any score, and the total updates.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${cyUnits().map(u => `<th>Unit ${u.u}</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${cyUnits().map(u => { const r = cyRev(s, u.u); const w = window.WR ? WR.chip(s, 'ucy' + u.u, (s.review || {})['ucy' + u.u]) : ''; const t = window.Score100 ? Score100.fromUnit(r, (s.review || {})['ucy' + u.u]) : null; return `<td>${r ? `${t ? Score100.cell(t) : `<b>${r.best}</b>`} <small class="muted">(${r.tries} ${r.tries === 1 ? 'try' : 'tries'})</small>${window.Focus ? Focus.chip(r) : ''}` : w ? '' : '<span class="muted">·</span>'}${w ? ' ' + w : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${cyCtfSection()}
    ${cyFinalSection(c)}
    <div class="toolbar"><h2>🎓 AP Cybersecurity certificates</h2></div>
    <p class="muted" style="margin:0 0 8px">Students earn a unit certificate when they solve every challenge in the unit. They open it from the course page to print or save as a PDF.</p>
    <div class="locks">${cyUnits().map(u => { const ls = CY.LESSONS.filter(L => L.unit === u.u), got = roster.filter(s => ls.every(L => CY.done(cyStars(s), L.id))).length;
      return `<a class="lockbtn" href="apcyber/certificate.html?unit=${u.u}&preview=1" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${u.color}">U${u.u}</span><span class="ltitle">${esc(u.title)}</span><span class="lstate">🎓 ${got} earned · Preview</span></a>` }).join('')}</div>
    ${board.length ? `<div class="toolbar"><h2>AP Cybersecurity leaderboard</h2></div><section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th class="l">Student</th><th>Stars</th><th>Job title</th></tr></thead><tbody>${board.map((r, i) => { if(r.stars !== prev){ place = i + 1; prev = r.stars } const rk = CY.career(r.st); return `<tr><td><b>${place === 1 ? '👑' : place}</b></td><td class="l"><b>${esc(r.name)}</b></td><td><b>${r.stars}</b> ⭐</td><td>${rk.icon} ${esc(rk.name)}</td></tr>` }).join('')}</tbody></table></div></section>` : ''}`;
  foldify(view);
  cyCtfWire(c);
  const tw = $('#cyTable'); tw.onclick = e => { const b = e.target.closest('[data-cyl]'); if(!b) return; const id = b.dataset.cyl;
    cyOpenRows.has(id) ? cyOpenRows.delete(id) : cyOpenRows.add(id); const x = tw.scrollLeft; tw.innerHTML = cyTable(); tw.scrollLeft = x; const nb = tw.querySelector(`[data-cyl="${id}"]`); if(nb) nb.focus() };
  // Saved through the SDK and the REST route (school web filters), like the other courses' locks. The whole list is written each time.
  const cref = Cloud.db.collection('classes').doc(c.code); let saves = 0;
  const save = list => { const k = ++saves; let done = false;
    const say = (t, ok) => { const e = $('#cyLockErr'); if(e && k === saves){ e.textContent = t; e.style.color = ok ? '#0B5E3C' : '' } };
    const ok = () => { if(done) return; done = true; clearTimeout(slow); say('Saved ✓ Students will see it when they reload or within a minute.', true) };
    say('Saving…', true);
    const slow = setTimeout(() => { if(!done) say('Still saving… Keep this page open until it says Saved.') }, 8000);
    cref.update({cyOpen: list}).then(ok, e => { console.error(e); if(!done) say('Could not save (' + (e.code || e.message) + '). Try again.') });
    Cloud.restUpdate('classes/' + c.code, {cyOpen: list}).then(ok, e => console.error(e)) };
  const openNow = () => [...document.querySelectorAll('#cyLocks .lockbtn[data-cy]:not(.off)')].map(b => b.dataset.cy);
  const paint = b => { const on = !b.classList.contains('off'); b.setAttribute('aria-pressed', String(on)); b.querySelector('.lnum').style.background = on ? b.dataset.color : 'var(--line)'; b.querySelector('.lstate').textContent = on ? 'Open' : '🔒 Locked' };
  $('#cyLocks').onclick = e => { const b = e.target.closest('.lockbtn[data-cy]'); if(!b) return; b.classList.toggle('off'); paint(b); save(openNow()) };
  $('#cyUnlockAll').onclick = () => { document.querySelectorAll('#cyLocks .lockbtn[data-cy]:not([data-final])').forEach(b => { b.classList.remove('off'); paint(b) }); save(openNow()) };
  $('#cyLockAll').onclick = () => { document.querySelectorAll('#cyLocks .lockbtn[data-cy]:not([data-final])').forEach(b => { b.classList.add('off'); paint(b) }); save(openNow()) };
  $('#cyCsv').onclick = () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const all = CY.LESSONS.flatMap(L => L.challenges);
    const lines = [['Student', 'Email or username', ...CY.LESSONS.map(L => 'Lesson ' + L.id + ' score'), 'Stars', 'Cases closed', 'Job title', ...(CY.CTF || []).map(x => 'Unit ' + x.u + ' CTF points /' + CY.ctfMax(x.u)), ...cyUnits().flatMap(u => [...(window.Score100 ? Score100.csvHead('Unit ' + u.u + ' review') : ['Unit ' + u.u + ' review best']), ...(window.Focus ? Focus.csvHead('Unit ' + u.u + ' review') : [])]), ...all.map(ch => ch.key)].map(q).join(',')];
    roster.forEach(s => { const st = cyStars(s); lines.push([s.name, s.email || s.username, ...CY.LESSONS.map(L => CY.score(st, L.id)), CY.total(st), CY.casesClosed(st), CY.career(st).name, ...(CY.CTF || []).map(x => CY.ctfPoints(cyCtf(s), x.u)), ...cyUnits().flatMap(u => [...(window.Score100 ? Score100.csv(Score100.fromUnit(cyRev(s, u.u), (s.review || {})['ucy' + u.u])) : [(cyRev(s, u.u) || {}).best ?? '']), ...(window.Focus ? Focus.csv(cyRev(s, u.u)) : [])]), ...all.map(ch => st[ch.key] || 0)].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' AP Cybersecurity.csv'; a.click();
  };
  // Final exam: retake permission (classes/{code}.cyRetake.{uid} = the try it replaces), Grade all with AI, CSV.
  view.querySelectorAll('[data-cyretake]').forEach(b => b.onclick = () => {
    const who = roster.find(x => x.uid === b.dataset.cyretake);
    if(!confirm(`Let ${who ? who.name || 'this student' : 'this student'} take the ${CY.FINAL.title} again? Their next turn-in replaces this score.`)) return;
    b.disabled = true; const map = {...(c.cyRetake || {}), [b.dataset.cyretake]: +b.dataset.tries}; let done = false;
    const ok = () => { if(done) return; done = true; c.cyRetake = map; b.outerHTML = '<span class="muted">Allowed ✓</span>' };
    // The SDK and the REST route (school web filters), like the lesson locks; the whole map is written each time.
    cref.update({cyRetake: map}).then(ok, e => { console.error(e); if(!done){ b.disabled = false; alert('Could not save. Try again.') } });
    Cloud.restUpdate('classes/' + c.code, {cyRetake: map}).then(ok, e => console.error(e));
  });
  const go = $('#cyGuideOn'); if(go) go.onchange = () => { const off = !go.checked; c.cyGuideOff = off;
    cref.update({cyGuideOff: off}).catch(e => console.error(e)); Cloud.restUpdate('classes/' + c.code, {cyGuideOff: off}).catch(e => console.error(e)) };
  const gk = $('#cyGuideKey'); if(gk) gk.onclick = () => window.KeyLock && KeyLock.run(gk, () => KeyLock.download('resources/apcyber/final-study-guide/', 'semester-1-final-study-guide-answer-key.docx'));
  const ff = $('#cyFinFs'); if(ff) ff.onchange = () => { const v = ff.checked; c.cyFinalFs = v;
    cref.update({cyFinalFs: v}).catch(e => console.error(e)); Cloud.restUpdate('classes/' + c.code, {cyFinalFs: v}).catch(e => console.error(e)) };
  const fs = $('#cyFinScore'); if(fs) fs.onclick = () => { fs.disabled = true; cyFinScoreClass(c.code).finally(() => { fs.disabled = false }) };
  const fa = $('#cyFinAll'); if(fa) fa.onclick = async () => {
    const n = WR.ungraded('u' + CY.FINAL.key).length; if(!n) return;
    if(!confirm(`Grade Part B for ${n} student${n > 1 ? 's' : ''} with the AI coach? You can check and change every score after (✍️).`)) return;
    fa.disabled = true; const msg = t => { const m = $('#cyFinMsg'); if(m) m.textContent = t };
    const r = await WR.gradeAll('u' + CY.FINAL.key, msg);
    msg(r.stopped ? r.stopped : `Done: ${r.done} graded${r.failed ? `, ${r.failed} could not be graded (press Grade all again)` : ''}. Press ✍️ on a student to check the scores.`);
    fa.disabled = false;
  };
  const fc = $('#cyFinCsv'); if(fc) fc.onclick = () => {
    const F = CY.FINAL, q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [['Student', 'Email or username', 'Study guide best', ...(window.Focus ? Focus.csvHead('Study guide') : []), 'Part A multiple choice /' + F.mcWeight, 'Part A right', 'Part A percent', ...F.units.map(u => 'Unit ' + u + ' right'), 'Part B written /' + F.writtenWeight, 'Part B rubric points', 'Part B rubric max', 'Total /100', 'Left page (times)', 'Seconds away', 'Full-screen exits', 'When left (min:sec+time away)', 'Tries', ...F.mc.map(x => x.id + ' (L' + x.l + ')')].map(q).join(',')];
    roster.forEach(s => { const e = cyFin(s), w = cyFinW(e), missed = new Set((e && e.missed) || []);
      const ok = e && e.score != null;
      const g = (s.review || {})['g' + F.key];
      lines.push([s.name, s.email || s.username, g ? g.best : '', ...(window.Focus ? Focus.csv(g) : []), (cyFinCalc(e) || {}).mc ?? '', ok ? F.mc.length - missed.size : '', ok ? e.score : '', ...F.units.map(u => ok ? F.mc.filter(x => x.u === u && !missed.has(x.id)).length : ''), (t => t && t.graded ? t.wr : '')(cyFinCalc(e)), w ? cyFinSum(w.scores) : '', w ? cyFinSum(w.max) : '', cyFinScore(e) ?? '', e && e.answers ? e.answers.away ?? '' : '', e && e.answers ? e.answers.awayS ?? '' : '', e && e.answers ? e.answers.fsx ?? '' : '', e && e.answers ? (e.answers.awayLog || '').split(',').join(' ') : '', e ? e.tries : '', ...F.mc.map(x => ok ? (missed.has(x.id) ? 0 : 1) : '')].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' AP Cybersecurity final exam.csv'; a.click();
  };
}
