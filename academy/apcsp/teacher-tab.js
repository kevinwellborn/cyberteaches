// Teacher Dashboard tab for the AP CSP Classroom Edition (loaded by academy/teacher.html).
// Uses the dashboard's own globals: classes, current, roster, $, esc, foldify, applyLevelTheme, ago, Cloud.
// Lesson locks: classes/{code}.cspOpen = [lesson ids open to students]; a class that never set it has all of Unit 1 open (the free unit).
// Progress: classes/{code}/students/{uid}.csp.stars = {'1.1-3': 3, ...}.
const cspOpenRows = new Set();   // lessons expanded in the progress table
const cspStars = s => ((s.csp || {}).stars) || {};
const cspRev = (s, u) => (((s.csp || {}).reviews) || {})['u' + u];
// Units with every lesson published (unit reviews and certificates appear then).
const cspUnits = () => CSPC.UNITS.filter(u => CSPC.LESSONS.filter(L => L.unit === u.u).length === CSPC.OUTLINE.filter(o => o.unit === u.u).length);
function cspTable(){
  const lessons = CSPC.LESSONS;
  const head1 = lessons.map(L => { const o = cspOpenRows.has(L.id), u = CSPC.unitOf(L.unit);
    return `<th class="lesson" colspan="${(o ? L.challenges.length : 0) + 1}" style="background:${u.color}"><button class="lessonbtn" data-cyl="${L.id}" aria-expanded="${o}" title="${o ? 'Hide' : 'Show'} each challenge">${o ? '▾' : '▸'} ${L.id}${o ? ': ' + esc(L.title) : ''}</button></th>` }).join('');
  const head2 = lessons.map(L => (cspOpenRows.has(L.id) ? L.challenges.map(c => `<th title="Challenge ${c.n}">${c.n}</th>`).join('') : '') + `<th class="score" title="Lesson ${L.id}: ${esc(L.title)}. Score out of 100">Score</th>`).join('');
  const rows = roster.map(s => { const st = cspStars(s), tot = CSPC.total(st), r = CSPC.rank(tot);
    const cells = lessons.map(L => (cspOpenRows.has(L.id) ? L.challenges.map(c => { const v = st[c.key] || 0; return `<td><span class="cell s${v}" title="Challenge ${c.n}: ${v ? v + ' star' + (v > 1 ? 's' : '') : 'not done'}">${v ? '★'.repeat(v) : '·'}</span></td>` }).join('') : '')
      + `<td class="score"><b>${CSPC.solved(st, L.id) ? CSPC.score(st, L.id) : '·'}</b></td>`).join('');
    return `<tr><td class="name"><b>${esc(s.name)}</b><small>${esc(s.email || (s.username ? 'Username: ' + s.username : ''))}</small></td>${cells}<td><b>${tot}</b> ★</td><td title="Rank">${r.icon} ${esc(r.name)}</td><td class="muted">${ago(s.updatedAt)}</td></tr>` }).join('');
  return `<table><thead><tr><th class="name" rowspan="2">Student</th>${head1}<th rowspan="2">Stars</th><th rowspan="2">Rank</th><th rowspan="2">Last active</th></tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
// Course projects (academy/apcsp/project/): classes/{code}/students/{uid}.cspProjects = {u1: {code, plan, wr, status, ...}, ..., cap: {...}}.
const cspProj = (s, id) => ((s.cspProjects || {})[id]) || null;
function cspProjCell(s, P){
  const d = cspProj(s, P.id); if(!d) return '<span class="muted">·</span>';
  const st = d.status || {}, lbl = st.done ? (P.capstone ? '✅ Submitted' : '✅ Turned in') : P.capstone ? `${st.reqs || 0}/6 req` : `${st.tasks || 0}/${st.taskTotal || '?'} tasks`;
  return `<button class="btn small" data-cspp="${esc(P.id)}" data-uid="${esc(s.uid)}" title="Open ${esc(s.name || 'the student')}'s ${esc(P.title)}">${lbl}</button>`;
}
function cspProjView(s, P){
  const d = cspProj(s, P.id) || {}, st = d.status || {}, plan = d.plan || {}, wr = d.wr || {}, ppr = d.ppr || {};
  const planF = P.capstone ? Object.keys(plan) : (P.plan || []).map(x => x[0]);
  const qs = P.capstone ? ['w1', 'w2a', 'w2b', 'w2c'] : (P.write || []).map((w, i) => 'w' + i);
  const qName = (k, i) => P.capstone ? {w1: 'Written Response 1', w2a: 'Written Response 2(a)', w2b: 'Written Response 2(b)', w2c: 'Written Response 2(c)'}[k] : (P.write[i] || [])[0];
  return `<h2 style="margin:0 0 4px">${P.icon} ${esc(P.capstone && st.title ? st.title : P.title)}</h2><p class="muted" style="margin:0 0 10px">${esc(s.name || 'Student')} · ${P.capstone ? `${st.reqs || 0}/6 requirements · ${st.ppr || 0}/4 Project Reference segments · ${st.video || 0}/7 video checks` : `${st.tasks || 0}/${st.taskTotal || 0} tasks`} · ${st.wr || 0}/${st.wrTotal || qs.length} written · ${st.lines || 0} lines${d.at ? ' · last saved ' + new Date(d.at).toLocaleString() : ''}${st.done ? ' · <b>' + (P.capstone ? 'marked as submitted to the AP Digital Portfolio' : 'turned in') + '</b>' : ''}</p>
    ${planF.filter(k => plan[k]).map(k => `<p style="margin:4px 0"><b>${esc(k)}:</b> ${esc(plan[k])}</p>`).join('')}
    ${d.tool ? `<p><b>Tool:</b> ${esc(d.tool)}</p>` : ''}
    <h3 style="margin:12px 0 4px">Code</h3><pre style="max-height:360px;overflow:auto;background:#0F172A;color:#E2E8F0;padding:10px;border-radius:10px;font-size:13px">${esc(d.code || '(no code yet)')}</pre>
    ${d.lastOut ? `<h3 style="margin:12px 0 4px">Output of the last run</h3><pre style="max-height:200px;overflow:auto;background:#0B1222;color:#D1FAE5;padding:10px;border-radius:10px;font-size:13px">${esc(d.lastOut)}</pre>` : ''}
    ${d.log ? `<h3 style="margin:12px 0 4px">Checkpoint log</h3><p style="white-space:pre-wrap">${esc(d.log)}</p>` : ''}
    ${Object.values(ppr).some(Boolean) ? `<h3 style="margin:12px 0 4px">Project Reference segments</h3>${['p1', 'p2', 'p3', 'p4'].filter(k => ppr[k]).map(k => `<pre style="background:#F5F8FA;border:1px solid #D3DCE3;padding:8px;border-radius:8px;font-size:13px">${esc(ppr[k])}</pre>`).join('')}` : ''}
    <h3 style="margin:12px 0 4px">Written answers</h3>${qs.map((k, i) => `<p style="margin:6px 0"><b>${esc(qName(k, i))}:</b><br><span style="white-space:pre-wrap">${wr[k] ? esc(wr[k]) : '<span class="muted">not answered yet</span>'}</span></p>`).join('')}`;
}
// "Code it" practice (academy/apcsp/practice/): classes/{code}/students/{uid}.cspPractice.stars = {'3.1-2': 3, ...}.
function cspPracticeSection(){
  if(!CSPC.PRACTICE || !roster.length) return '';
  const ids = CSPC.practiceIds(), st = s => ((s.cspPractice || {}).stars) || {};
  const got = (s, id) => CSPC.PRACTICE[id].missions.reduce((t, m, i) => t + (st(s)[id + '-' + (i + 1)] || 0), 0);
  return `<div class="toolbar"><h2>💻 Code it practice</h2><div class="spacer"></div><a class="btn" href="apcsp/practice/?l=3.1" target="_blank" rel="noopener">Open the practice</a></div>
    <p class="muted" style="margin:0 0 8px">Short Python missions in every coding lesson (1.4, 2.1 to 2.4, 3.1 to 3.17). Students write code from instructions and the site checks it. Stars per lesson: 3 per mission for a first-try pass, 2 within three checks, 1 later or after opening the solution.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${ids.map(id => `<th title="Lesson ${id}: ${CSPC.PRACTICE[id].missions.length} missions">${id}</th>`).join('')}<th>Total</th></tr></thead>
    <tbody>${roster.map(s => { const all = ids.reduce((t, id) => t + got(s, id), 0); return `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${ids.map(id => { const g = got(s, id), max = CSPC.PRACTICE[id].missions.length * 3; return `<td>${g ? `<b${g === max ? ' style="color:#1E8A57"' : ''}>${g}</b><small class="muted">/${max}</small>` : '<span class="muted">·</span>'}</td>` }).join('')}<td><b>${all}</b> ★</td></tr>` }).join('')}</tbody></table></div></section>`;
}
function cspProjSection(){
  if(!window.CSPC || !CSPC.PROJECTS || !roster.length) return '';
  return `<div class="toolbar"><h2>🛠️ Course projects</h2><div class="spacer"></div><a class="btn" href="apcsp/project/?p=u1" target="_blank" rel="noopener">Open the projects</a></div>
    <p class="muted" style="margin:0 0 8px">One Python project after each unit (three in Unit 3), building step by step to the Unit 6 Create task capstone. Students write and run code in the browser; each task checks itself. Click a status to read the student's code, output and written answers. Once the official Create task starts, the College Board does not allow teachers to help write or fix capstone code.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${CSPC.PROJECTS.map(P => `<th title="${esc(P.title)} (after Lesson ${P.after})">${P.icon} ${P.capstone ? 'Capstone' : P.id.toUpperCase()}</th>`).join('')}</tr></thead>
    <tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${CSPC.PROJECTS.map(P => `<td>${cspProjCell(s, P)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
    <dialog id="cspProjDlg" style="max-width:860px;width:92vw;border:0;border-radius:16px;padding:20px 22px"><div id="cspProjBody"></div><p style="text-align:right;margin:12px 0 0"><button class="btn" id="cspProjClose">Close</button></p></dialog>`;
}
function renderCsp(err){
  const view = $('#classview'); if(!view) return;
  const c = classes.find(x => x.code === current) || {code: current, name: current};
  applyLevelTheme('easy');
  const open = new Set(CSPC.openList(c)), n = roster.length;
  const started = roster.filter(s => CSPC.total(cspStars(s)) > 0).length;
  const short = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
  const board = roster.map(s => ({name: short(s.name), stars: CSPC.total(cspStars(s))})).filter(r => r.stars > 0).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  let place = 0, prev = -1;
  const link = new URL('./?class=' + encodeURIComponent(c.code) + '&next=apcsp', location.href).href;  // signs the student in, fills in the class code, then opens the course
  view.innerHTML = `<div class="top2">
    <section class="panel"><span class="label">${esc(c.name)} · class code</span><div class="coderow"><div class="code">${esc(c.code)}</div><button class="btn primary" data-copy="${esc(c.code)}" data-copied="Code copied">Copy code</button></div>
      <p class="muted" style="margin:0 0 8px">Same class and code as your other CyberTeaches courses. Students open the <b>AP CSP Classroom Edition</b> . Share this link: it signs students in, fills in the class code and opens the course:</p>
      <div class="linkrow"><code id="cyl">${esc(link)}</code><button class="btn" data-copy="${esc(link)}">Copy link</button></div>
      <p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="resources/apcsp/" target="_blank" rel="noopener">📚 Lesson plans, slides and classwork</a><a class="btn" href="apcsp/" target="_blank" rel="noopener">💻 Open the course</a></p></section>
    <section class="panel" data-foldpanel="summary"><span class="label">AP CSP summary</span>
      <p class="foldmini" data-foldmini>${started} of ${n} students started · ${CSPC.LESSONS.length} lessons ready</p>
      <div class="stats" data-foldbody><div class="stat"><b>${started}</b><span class="muted">of ${n} students started</span></div>
      ${CSPC.LESSONS.map(L => { const d = roster.filter(s => CSPC.done(cspStars(s), L.id)).length; return `<div class="stat"><b>${d}</b><span class="muted">finished Lesson ${L.id}</span><div class="bar"><i style="width:${n ? d / n * 100 : 0}%;background:${CSPC.unitOf(L.unit).color}"></i></div></div>` }).join('')}</div></section></div>
    <div class="toolbar"><h2>AP CSP lessons open to students</h2><div class="spacer"></div><button class="btn" id="cspUnlockAll">Unlock all</button><button class="btn" id="cspLockAll">Lock all</button></div>
    <p class="muted" style="margin:0 0 8px">New classes start with all of Unit 1 open (Unit 1 is free for everyone). Tap a lesson to open or lock it for this class. Students see a lock and can't open a locked lesson. Their stars are kept. New lessons appear here as they are published.</p>
    <div class="locks" id="cspLocks">${CSPC.LESSONS.map(L => { const o = L, u = CSPC.unitOf(o.unit), on = open.has(o.id);
      return `<button class="lockbtn${on ? '' : ' off'}" data-csp="${o.id}" data-color="${u.color}" aria-pressed="${on}"><span class="lnum" style="background:${on ? u.color : 'var(--line)'}">${o.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` }).join('')}</div>
    ${CSPC.OUTLINE.length > CSPC.LESSONS.length ? `<p class="muted" style="margin:8px 0 0">Coming soon: ${CSPC.UNITS.filter(u => CSPC.OUTLINE.some(o => o.unit === u.u && !CSPC.get(o.id))).map(u => 'Unit ' + u.u + ' (' + esc(u.title) + ')').join(', ')}.</p>` : ''}
    <p class="err" id="cspLockErr" role="alert"></p>
    ${CSPC.QUIZ ? `    <div class="toolbar"><h2>⚡ AP CSP Quiz Battle</h2></div>
    <p class="muted" style="margin:0 0 8px">A live 10-question quiz game for the projector, one per lesson. Pick a lesson to start a game; students join on their own devices with the game PIN.</p>
    <div class="locks">${CSPC.LESSONS.map(L => `<a class="lockbtn" href="quiz/host.html?lesson=csp${L.id}" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${CSPC.unitOf(L.unit).color}">${L.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">⚡ Quiz Battle</span></a>`).join('')}</div>` : ''}
    <div class="toolbar"><h2>💻 AP CSP progress</h2><div class="spacer"></div><button class="btn" id="cspCsv" ${n ? '' : 'disabled'}>Download CSV</button></div>
    <div class="legend"><span><i class="cell s3">★★★</i> right on the first try</span><span><i class="cell s2">★★</i> second try</span><span><i class="cell s1">★</i> solved later</span><span><i class="cell s0">·</i> not done</span><span>Click a lesson to show or hide each challenge.</span><span><b>Score</b> per lesson out of 100: 3 stars = 100, 2 stars = 90, 1 star = 80 per challenge, not done = 0</span></div>
    <div class="tablewrap" id="cspTable">${err ? '<div class="empty err">Could not load students.</div>' : n ? cspTable() : '<div class="empty">No students yet. Share the class code.</div>'}</div>
    ${cspPracticeSection()}
    ${cspProjSection()}
    ${n && cspUnits().length ? `<div class="toolbar"><h2>📝 Unit review quiz scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit has a study guide and a unit quiz on the course page (after the unit's lessons). It opens when a lesson in that unit is open. Each score is a total out of 100: the best multiple-choice try counts 75 and the written answers (Part 2) 25; a quiz without written answers is the multiple-choice score. * = written answers not graded yet. ✍️ opens a student's written answers: grade them with the AI coach and change any score, and the total updates.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${cspUnits().map(u => `<th>Unit ${u.u}</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${cspUnits().map(u => { const r = cspRev(s, u.u); const w = window.WR ? WR.chip(s, 'ucsp' + u.u, (s.review || {})['ucsp' + u.u]) : ''; const t = window.Score100 ? Score100.fromUnit(r, (s.review || {})['ucsp' + u.u]) : null; return `<td>${r ? `${t ? Score100.cell(t) : `<b>${r.best}</b>`} <small class="muted">(${r.tries} ${r.tries === 1 ? 'try' : 'tries'})</small>${window.Focus ? Focus.chip(r) : ''}` : w ? '' : '<span class="muted">·</span>'}${w ? ' ' + w : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${cspUnits().length ? `<div class="toolbar"><h2>🎓 AP CSP certificates</h2></div>
    <p class="muted" style="margin:0 0 8px">Students earn a unit certificate when they solve every challenge in the unit. They open it from the course page to print or save as a PDF.</p>
    <div class="locks">${cspUnits().map(u => { const ls = CSPC.LESSONS.filter(L => L.unit === u.u), got = roster.filter(s => ls.every(L => CSPC.done(cspStars(s), L.id))).length;
      return `<a class="lockbtn" href="apcsp/certificate.html?unit=${u.u}&preview=1" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${u.color}">U${u.u}</span><span class="ltitle">${esc(u.title)}</span><span class="lstate">🎓 ${got} earned · Preview</span></a>` }).join('')}</div>` : ''}
    ${board.length ? `<div class="toolbar"><h2>AP CSP leaderboard</h2></div><section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th class="l">Student</th><th>Stars</th><th>Rank</th></tr></thead><tbody>${board.map((r, i) => { if(r.stars !== prev){ place = i + 1; prev = r.stars } const rk = CSPC.rank(r.stars); return `<tr><td><b>${place === 1 ? '👑' : place}</b></td><td class="l"><b>${esc(r.name)}</b></td><td><b>${r.stars}</b> ⭐</td><td>${rk.icon} ${esc(rk.name)}</td></tr>` }).join('')}</tbody></table></div></section>` : ''}`;
  foldify(view);
  if($('#cspProjClose')) $('#cspProjClose').onclick = () => $('#cspProjDlg').close();
  if(!view._cspp){ view._cspp = true;   // one listener for the life of the page; the dialog is found again on each click
    view.addEventListener('click', e => { const b = e.target.closest('[data-cspp]'), dlg = $('#cspProjDlg'); if(!b || !dlg) return; const s = roster.find(x => x.uid === b.dataset.uid), P = CSPC.project(b.dataset.cspp);
      if(!s || !P) return; $('#cspProjBody').innerHTML = cspProjView(s, P); if(!dlg.open) dlg.showModal() }) }
  const tw = $('#cspTable'); tw.onclick = e => { const b = e.target.closest('[data-cyl]'); if(!b) return; const id = b.dataset.cyl;
    cspOpenRows.has(id) ? cspOpenRows.delete(id) : cspOpenRows.add(id); const x = tw.scrollLeft; tw.innerHTML = cspTable(); tw.scrollLeft = x; const nb = tw.querySelector(`[data-cyl="${id}"]`); if(nb) nb.focus() };
  // Saved through the SDK and the REST route (school web filters), like the other courses' locks. The whole list is written each time.
  const cref = Cloud.db.collection('classes').doc(c.code); let saves = 0;
  const save = list => { const k = ++saves; let done = false;
    const say = (t, ok) => { const e = $('#cspLockErr'); if(e && k === saves){ e.textContent = t; e.style.color = ok ? '#0B5E3C' : '' } };
    const ok = () => { if(done) return; done = true; clearTimeout(slow); say('Saved ✓ Students will see it when they reload or within a minute.', true) };
    say('Saving…', true);
    const slow = setTimeout(() => { if(!done) say('Still saving… Keep this page open until it says Saved.') }, 8000);
    cref.update({cspOpen: list}).then(ok, e => { console.error(e); if(!done) say('Could not save (' + (e.code || e.message) + '). Try again.') });
    Cloud.restUpdate('classes/' + c.code, {cspOpen: list}).then(ok, e => console.error(e)) };
  const openNow = () => [...document.querySelectorAll('#cspLocks .lockbtn[data-csp]:not(.off)')].map(b => b.dataset.csp);
  const paint = b => { const on = !b.classList.contains('off'); b.setAttribute('aria-pressed', String(on)); b.querySelector('.lnum').style.background = on ? b.dataset.color : 'var(--line)'; b.querySelector('.lstate').textContent = on ? 'Open' : '🔒 Locked' };
  $('#cspLocks').onclick = e => { const b = e.target.closest('.lockbtn[data-csp]'); if(!b) return; b.classList.toggle('off'); paint(b); save(openNow()) };
  $('#cspUnlockAll').onclick = () => { document.querySelectorAll('#cspLocks .lockbtn[data-csp]').forEach(b => { b.classList.remove('off'); paint(b) }); save(openNow()) };
  $('#cspLockAll').onclick = () => { document.querySelectorAll('#cspLocks .lockbtn[data-csp]').forEach(b => { b.classList.add('off'); paint(b) }); save([]) };
  $('#cspCsv').onclick = () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const all = CSPC.LESSONS.flatMap(L => L.challenges);
    const lines = [['Student', 'Email or username', ...CSPC.LESSONS.map(L => 'Lesson ' + L.id + ' score'), 'Stars', 'Rank', ...cspUnits().flatMap(u => [...(window.Score100 ? Score100.csvHead('Unit ' + u.u + ' review') : ['Unit ' + u.u + ' review best']), ...(window.Focus ? Focus.csvHead('Unit ' + u.u + ' review') : [])]), ...all.map(ch => ch.key)].map(q).join(',')];
    roster.forEach(s => { const st = cspStars(s); lines.push([s.name, s.email || s.username, ...CSPC.LESSONS.map(L => CSPC.score(st, L.id)), CSPC.total(st), CSPC.rank(CSPC.total(st)).name, ...cspUnits().flatMap(u => [...(window.Score100 ? Score100.csv(Score100.fromUnit(cspRev(s, u.u), (s.review || {})['ucsp' + u.u])) : [(cspRev(s, u.u) || {}).best ?? '']), ...(window.Focus ? Focus.csv(cspRev(s, u.u)) : [])]), ...all.map(ch => st[ch.key] || 0)].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' AP CSP.csv'; a.click();
  };
}
