// Teacher Dashboard tab for the AP Cybersecurity Classroom Edition (loaded by academy/teacher.html).
// Uses the dashboard's own globals: classes, current, roster, $, esc, foldify, applyLevelTheme, ago, Cloud.
// Lesson locks: classes/{code}.cyOpen = [lesson ids open to students]; a class that never set it has only Lesson 1.1 open.
// Progress: classes/{code}/students/{uid}.cy.stars = {'1.1-3': 3, ...}.
const cyOpenRows = new Set();   // lessons expanded in the progress table
const cyStars = s => ((s.cy || {}).stars) || {};
const cyRev = (s, u) => (((s.cy || {}).reviews) || {})['u' + u];
const cyUnits = () => CY.UNITS.filter(u => CY.LESSONS.some(L => L.unit === u.u));
function cyTable(){
  const lessons = CY.LESSONS;
  const head1 = lessons.map(L => { const o = cyOpenRows.has(L.id), u = CY.unitOf(L.unit);
    return `<th class="lesson" colspan="${(o ? L.challenges.length : 0) + 1}" style="background:${u.color}"><button class="lessonbtn" data-cyl="${L.id}" aria-expanded="${o}" title="${o ? 'Hide' : 'Show'} each challenge">${o ? '▾' : '▸'} ${L.id}${o ? ': ' + esc(L.title) : ''}</button></th>` }).join('');
  const head2 = lessons.map(L => (cyOpenRows.has(L.id) ? L.challenges.map(c => `<th title="Challenge ${c.n}">${c.n}</th>`).join('') : '') + `<th class="score" title="Lesson ${L.id}: ${esc(L.title)}. Score out of 100">Score</th>`).join('');
  const rows = roster.map(s => { const st = cyStars(s), tot = CY.total(st), r = CY.rank(tot);
    const cells = lessons.map(L => (cyOpenRows.has(L.id) ? L.challenges.map(c => { const v = st[c.key] || 0; return `<td><span class="cell s${v}" title="Challenge ${c.n}: ${v ? v + ' star' + (v > 1 ? 's' : '') : 'not done'}">${v ? '★'.repeat(v) : '·'}</span></td>` }).join('') : '')
      + `<td class="score"><b>${CY.solved(st, L.id) ? CY.score(st, L.id) : '·'}</b></td>`).join('');
    return `<tr><td class="name"><b>${esc(s.name)}</b><small>${esc(s.email || (s.username ? 'Username: ' + s.username : ''))}</small></td>${cells}<td><b>${tot}</b> ★</td><td title="Rank">${r.icon} ${esc(r.name)}</td><td class="muted">${ago(s.updatedAt)}</td></tr>` }).join('');
  return `<table><thead><tr><th class="name" rowspan="2">Student</th>${head1}<th rowspan="2">Stars</th><th rowspan="2">Rank</th><th rowspan="2">Last active</th></tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function renderCyber(err){
  const view = $('#classview'); if(!view) return;
  const c = classes.find(x => x.code === current) || {code: current, name: current};
  applyLevelTheme('easy');
  const open = new Set(CY.openList(c)), n = roster.length;
  const started = roster.filter(s => CY.total(cyStars(s)) > 0).length;
  const short = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
  const board = roster.map(s => ({name: short(s.name), stars: CY.total(cyStars(s))})).filter(r => r.stars > 0).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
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
      return `<button class="lockbtn${on ? '' : ' off'}" data-cy="${o.id}" data-color="${u.color}" aria-pressed="${on}"><span class="lnum" style="background:${on ? u.color : 'var(--line)'}">${o.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` }).join('')}</div>
    ${CY.OUTLINE.length > CY.LESSONS.length ? `<p class="muted" style="margin:8px 0 0">Coming soon: ${CY.UNITS.filter(u => CY.OUTLINE.some(o => o.unit === u.u && !CY.get(o.id))).map(u => 'Unit ' + u.u + ' (' + esc(u.title) + ')').join(', ')}.</p>` : ''}
    <p class="err" id="cyLockErr" role="alert"></p>
    <div class="toolbar"><h2>⚡ AP Cybersecurity Quiz Battle</h2></div>
    <p class="muted" style="margin:0 0 8px">A live 10-question quiz game for the projector, one per lesson. Pick a lesson to start a game; students join on their own devices with the game PIN.</p>
    <div class="locks">${CY.LESSONS.map(L => `<a class="lockbtn" href="quiz/host.html?lesson=cy${L.id}" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${CY.unitOf(L.unit).color}">${L.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">⚡ Quiz Battle</span></a>`).join('')}</div>
    <div class="toolbar"><h2>🛡️ AP Cybersecurity progress</h2><div class="spacer"></div><button class="btn" id="cyCsv" ${n ? '' : 'disabled'}>Download CSV</button></div>
    <div class="legend"><span><i class="cell s3">★★★</i> right on the first try</span><span><i class="cell s2">★★</i> second try</span><span><i class="cell s1">★</i> solved later</span><span><i class="cell s0">·</i> not done</span><span>Click a lesson to show or hide each challenge.</span><span><b>Score</b> per lesson out of 100: 3 stars = 100, 2 stars = 90, 1 star = 80 per challenge, not done = 0</span></div>
    <div class="tablewrap" id="cyTable">${err ? '<div class="empty err">Could not load students.</div>' : n ? cyTable() : '<div class="empty">No students yet. Share the class code.</div>'}</div>
    ${n ? `<div class="toolbar"><h2>📝 Unit review quiz scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit has a study guide and a unit quiz on the course page (after the unit's lessons). It opens when a lesson in that unit is open. Best score out of 100, with the number of tries. ✍️ opens a student's written answers (Part 2): grade them with the AI coach and change any score.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${cyUnits().map(u => `<th>Unit ${u.u}</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${cyUnits().map(u => { const r = cyRev(s, u.u); const w = window.WR ? WR.chip(s, 'ucy' + u.u, (s.review || {})['ucy' + u.u]) : ''; return `<td>${r ? `<b>${r.best}</b> <small class="muted">(${r.tries} ${r.tries === 1 ? 'try' : 'tries'})</small>` : w ? '' : '<span class="muted">·</span>'}${w ? ' ' + w : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    <div class="toolbar"><h2>🎓 AP Cybersecurity certificates</h2></div>
    <p class="muted" style="margin:0 0 8px">Students earn a unit certificate when they solve every challenge in the unit. They open it from the course page to print or save as a PDF.</p>
    <div class="locks">${cyUnits().map(u => { const ls = CY.LESSONS.filter(L => L.unit === u.u), got = roster.filter(s => ls.every(L => CY.done(cyStars(s), L.id))).length;
      return `<a class="lockbtn" href="apcyber/certificate.html?unit=${u.u}&preview=1" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${u.color}">U${u.u}</span><span class="ltitle">${esc(u.title)}</span><span class="lstate">🎓 ${got} earned · Preview</span></a>` }).join('')}</div>
    ${board.length ? `<div class="toolbar"><h2>AP Cybersecurity leaderboard</h2></div><section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th class="l">Student</th><th>Stars</th><th>Rank</th></tr></thead><tbody>${board.map((r, i) => { if(r.stars !== prev){ place = i + 1; prev = r.stars } const rk = CY.rank(r.stars); return `<tr><td><b>${place === 1 ? '👑' : place}</b></td><td class="l"><b>${esc(r.name)}</b></td><td><b>${r.stars}</b> ⭐</td><td>${rk.icon} ${esc(rk.name)}</td></tr>` }).join('')}</tbody></table></div></section>` : ''}`;
  foldify(view);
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
  $('#cyUnlockAll').onclick = () => { document.querySelectorAll('#cyLocks .lockbtn[data-cy]').forEach(b => { b.classList.remove('off'); paint(b) }); save(openNow()) };
  $('#cyLockAll').onclick = () => { document.querySelectorAll('#cyLocks .lockbtn[data-cy]').forEach(b => { b.classList.add('off'); paint(b) }); save([]) };
  $('#cyCsv').onclick = () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const all = CY.LESSONS.flatMap(L => L.challenges);
    const lines = [['Student', 'Email or username', ...CY.LESSONS.map(L => 'Lesson ' + L.id + ' score'), 'Stars', 'Rank', ...cyUnits().map(u => 'Unit ' + u.u + ' review best'), ...all.map(ch => ch.key)].map(q).join(',')];
    roster.forEach(s => { const st = cyStars(s); lines.push([s.name, s.email || s.username, ...CY.LESSONS.map(L => CY.score(st, L.id)), CY.total(st), CY.rank(CY.total(st)).name, ...cyUnits().map(u => (cyRev(s, u.u) || {}).best ?? ''), ...all.map(ch => st[ch.key] || 0)].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' AP Cybersecurity.csv'; a.click();
  };
}
