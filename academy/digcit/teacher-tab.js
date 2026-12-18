// Teacher Dashboard tab for the Digital Citizenship Classroom Edition (loaded by academy/teacher.html).
// Uses the dashboard's own globals: classes, current, roster, $, esc, foldify, applyLevelTheme, ago, Cloud.
// Lesson locks: classes/{code}.dctOpen = [lesson ids open to students]; a class that never set it has all of Unit 1 open (the free unit).
// Progress: classes/{code}/students/{uid}.dct.stars = {'1.1-3': 3, ...}.
const dctOpenRows = new Set();   // lessons expanded in the progress table
const dctStars = s => ((s.dct || {}).stars) || {};
const dctRev = (s, u) => (((s.dct || {}).reviews) || {})['u' + u];
// Units with every lesson published (unit reviews and certificates appear then).
const dctUnits = () => DCT.UNITS.filter(u => DCT.LESSONS.filter(L => L.unit === u.u).length === DCT.OUTLINE.filter(o => o.unit === u.u).length);
function dctTable(){
  const lessons = DCT.LESSONS;
  const head1 = lessons.map(L => { const o = dctOpenRows.has(L.id), u = DCT.unitOf(L.unit);
    return `<th class="lesson" colspan="${(o ? L.challenges.length : 0) + 1}" style="background:${u.color}"><button class="lessonbtn" data-cyl="${L.id}" aria-expanded="${o}" title="${o ? 'Hide' : 'Show'} each challenge">${o ? '▾' : '▸'} ${L.id}${o ? ': ' + esc(L.title) : ''}</button></th>` }).join('');
  const head2 = lessons.map(L => (dctOpenRows.has(L.id) ? L.challenges.map(c => `<th title="Challenge ${c.n}">${c.n}</th>`).join('') : '') + `<th class="score" title="Lesson ${L.id}: ${esc(L.title)}. Score out of 100">Score</th>`).join('');
  const rows = roster.map(s => { const st = dctStars(s), tot = DCT.total(st), r = DCT.rank(tot);
    const cells = lessons.map(L => (dctOpenRows.has(L.id) ? L.challenges.map(c => { const v = st[c.key] || 0; return `<td><span class="cell s${v}" title="Challenge ${c.n}: ${v ? v + ' star' + (v > 1 ? 's' : '') : 'not done'}">${v ? '★'.repeat(v) : '·'}</span></td>` }).join('') : '')
      + `<td class="score"><b>${DCT.solved(st, L.id) ? DCT.score(st, L.id) : '·'}</b></td>`).join('');
    return `<tr><td class="name"><b>${esc(s.name)}</b><small>${esc(s.email || (s.username ? 'Username: ' + s.username : ''))}</small></td>${cells}<td><b>${tot}</b> ★</td><td title="Rank">${r.icon} ${esc(r.name)}</td><td class="muted">${ago(s.updatedAt)}</td></tr>` }).join('');
  return `<table><thead><tr><th class="name" rowspan="2">Student</th>${head1}<th rowspan="2">Stars</th><th rowspan="2">Rank</th><th rowspan="2">Last active</th></tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function renderDct(err){
  const view = $('#classview'); if(!view) return;
  const c = classes.find(x => x.code === current) || {code: current, name: current};
  applyLevelTheme('easy');
  const open = new Set(DCT.openList(c)), n = roster.length;
  const started = roster.filter(s => DCT.total(dctStars(s)) > 0).length;
  const short = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
  const board = roster.map(s => ({name: short(s.name), stars: DCT.total(dctStars(s))})).filter(r => r.stars > 0).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  let place = 0, prev = -1;
  const link = new URL('./?class=' + encodeURIComponent(c.code) + '&next=digcit', location.href).href;  // signs the student in, fills in the class code, then opens the course
  view.innerHTML = `<div class="top2">
    <section class="panel"><span class="label">${esc(c.name)} · class code</span><div class="coderow"><div class="code">${esc(c.code)}</div><button class="btn primary" data-copy="${esc(c.code)}" data-copied="Code copied">Copy code</button></div>
      <p class="muted" style="margin:0 0 8px">Same class and code as your other CyberTeaches courses. Students open the <b>Digital Citizenship Classroom Edition</b> . Share this link: it signs students in, fills in the class code and opens the course:</p>
      <div class="linkrow"><code id="cyl">${esc(link)}</code><button class="btn" data-copy="${esc(link)}">Copy link</button></div>
      <p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="resources/digcit/" target="_blank" rel="noopener">📚 Lesson plans, slides and classwork</a><a class="btn" href="digcit/" target="_blank" rel="noopener">💻 Open the course</a><a class="btn" href="../networking/teachers/" target="_blank" rel="noopener">🧪 Team lab keys and setup</a></p></section>
    <section class="panel" data-foldpanel="summary"><span class="label">Digital Citizenship summary</span>
      <p class="foldmini" data-foldmini>${started} of ${n} students started · ${DCT.LESSONS.length} lessons ready</p>
      <div class="stats" data-foldbody><div class="stat"><b>${started}</b><span class="muted">of ${n} students started</span></div>
      ${DCT.LESSONS.map(L => { const d = roster.filter(s => DCT.done(dctStars(s), L.id)).length; return `<div class="stat"><b>${d}</b><span class="muted">finished Lesson ${L.id}</span><div class="bar"><i style="width:${n ? d / n * 100 : 0}%;background:${DCT.unitOf(L.unit).color}"></i></div></div>` }).join('')}</div></section></div>
    <div class="toolbar"><h2>Digital Citizenship lessons open to students</h2><div class="spacer"></div><button class="btn" id="dctUnlockAll">Unlock all</button><button class="btn" id="dctLockAll">Lock all</button></div>
    <p class="muted" style="margin:0 0 8px">New classes start with all of Unit 1 open (Unit 1 is free for everyone). Tap a lesson to open or lock it for this class. Students see a lock and can't open a locked lesson. Their stars are kept. New lessons appear here as they are published.</p>
    <div class="locks" id="dctLocks">${DCT.LESSONS.map(L => { const o = L, u = DCT.unitOf(o.unit), on = open.has(o.id);
      return `<button class="lockbtn${on ? '' : ' off'}" data-dct="${o.id}" data-color="${u.color}" aria-pressed="${on}"><span class="lnum" style="background:${on ? u.color : 'var(--line)'}">${o.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` }).join('')}</div>
    ${DCT.OUTLINE.length > DCT.LESSONS.length ? `<p class="muted" style="margin:8px 0 0">Coming soon: ${DCT.UNITS.filter(u => DCT.OUTLINE.some(o => o.unit === u.u && !DCT.get(o.id))).map(u => 'Unit ' + u.u + ' (' + esc(u.title) + ')').join(', ')}.</p>` : ''}
    <p class="err" id="dctLockErr" role="alert"></p>
    ${DCT.QUIZ ? `    <div class="toolbar"><h2>⚡ Digital Citizenship Quiz Battle</h2></div>
    <p class="muted" style="margin:0 0 8px">A live 10-question quiz game for the projector, one per lesson. Pick a lesson to start a game; students join on their own devices with the game PIN.</p>
    <div class="locks">${DCT.LESSONS.map(L => `<a class="lockbtn" href="quiz/host.html?lesson=dct${L.id}" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${DCT.unitOf(L.unit).color}">${L.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">⚡ Quiz Battle</span></a>`).join('')}</div>` : ''}
    <div class="toolbar"><h2>🛡️ Digital Citizenship progress</h2><div class="spacer"></div><button class="btn" id="dctCsv" ${n ? '' : 'disabled'}>Download CSV</button></div>
    <div class="legend"><span><i class="cell s3">★★★</i> right on the first try</span><span><i class="cell s2">★★</i> second try</span><span><i class="cell s1">★</i> solved later</span><span><i class="cell s0">·</i> not done</span><span>Click a lesson to show or hide each challenge.</span><span><b>Score</b> per lesson out of 100: 3 stars = 100, 2 stars = 90, 1 star = 80 per challenge, not done = 0</span></div>
    <div class="tablewrap" id="dctTable">${err ? '<div class="empty err">Could not load students.</div>' : n ? dctTable() : '<div class="empty">No students yet. Share the class code.</div>'}</div>
    ${n && dctUnits().length ? `<div class="toolbar"><h2>📝 Unit review quiz scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit has a study guide and a unit quiz on the course page (after the unit's lessons). It opens when a lesson in that unit is open. Each score is a total out of 100: the best multiple-choice try counts 75 and the written answers (Part 2) 25; a quiz without written answers is the multiple-choice score. * = written answers not graded yet. ✍️ opens a student's written answers: grade them with the AI coach and change any score, and the total updates.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${dctUnits().map(u => `<th>Unit ${u.u}</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${dctUnits().map(u => { const r = dctRev(s, u.u); const w = window.WR ? WR.chip(s, 'udct' + u.u, (s.review || {})['udct' + u.u]) : ''; const t = window.Score100 ? Score100.fromUnit(r, (s.review || {})['udct' + u.u]) : null; return `<td>${r ? `${t ? Score100.cell(t) : `<b>${r.best}</b>`} <small class="muted">(${r.tries} ${r.tries === 1 ? 'try' : 'tries'})</small>${window.Focus ? Focus.chip(r) : ''}` : w ? '' : '<span class="muted">·</span>'}${w ? ' ' + w : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${n && Object.values(DCT.LABS || {}).some(l => l.sim) ? `<div class="toolbar"><h2>💻 Browser lab scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit's browser lab has 4 help desk cases. A case is scored out of 100 (investigate, theory, fix, verify, document); the lab score is the average of the 4 cases, best tries kept.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${Object.entries(DCT.LABS).filter(([, l]) => l.sim).map(([u, l]) => `<th title="${esc(l.sim)}">Unit ${u} lab</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${Object.entries(DCT.LABS).filter(([, l]) => l.sim).map(([u]) => { const r = (((s.dct || {}).reviews) || {})['lab' + u]; return `<td>${r ? `<b>${r.best}</b> <small class="muted">(${r.done || 0}/4 cases)</small>` : '<span class="muted">·</span>'}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${window.DCT && DCT.PALS ? dctPals(c) : ''}
    ${dctUnits().length ? `<div class="toolbar"><h2>🎓 Digital Citizenship certificates</h2></div>
    <p class="muted" style="margin:0 0 8px">Students earn a unit certificate when they solve every challenge in the unit. They open it from the course page to print or save as a PDF.</p>
    <div class="locks">${dctUnits().map(u => { const ls = DCT.LESSONS.filter(L => L.unit === u.u), got = roster.filter(s => ls.every(L => DCT.done(dctStars(s), L.id))).length;
      return `<a class="lockbtn" href="digcit/certificate.html?unit=${u.u}&preview=1" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${u.color}">U${u.u}</span><span class="ltitle">${esc(u.title)}</span><span class="lstate">🎓 ${got} earned · Preview</span></a>` }).join('')}</div>` : ''}
    ${board.length ? `<div class="toolbar"><h2>Digital Citizenship leaderboard</h2></div><section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th class="l">Student</th><th>Stars</th><th>Rank</th></tr></thead><tbody>${board.map((r, i) => { if(r.stars !== prev){ place = i + 1; prev = r.stars } const rk = DCT.rank(r.stars); return `<tr><td><b>${place === 1 ? '👑' : place}</b></td><td class="l"><b>${esc(r.name)}</b></td><td><b>${r.stars}</b> ⭐</td><td>${rk.icon} ${esc(rk.name)}</td></tr>` }).join('')}</tbody></table></div></section>` : ''}`;
  foldify(view);
  const tw = $('#dctTable'); tw.onclick = e => { const b = e.target.closest('[data-cyl]'); if(!b) return; const id = b.dataset.cyl;
    dctOpenRows.has(id) ? dctOpenRows.delete(id) : dctOpenRows.add(id); const x = tw.scrollLeft; tw.innerHTML = dctTable(); tw.scrollLeft = x; const nb = tw.querySelector(`[data-cyl="${id}"]`); if(nb) nb.focus() };
  // Saved through the SDK and the REST route (school web filters), like the other courses' locks. The whole list is written each time.
  const cref = Cloud.db.collection('classes').doc(c.code); let saves = 0;
  const save = list => { const k = ++saves; let done = false;
    const say = (t, ok) => { const e = $('#dctLockErr'); if(e && k === saves){ e.textContent = t; e.style.color = ok ? '#0B5E3C' : '' } };
    const ok = () => { if(done) return; done = true; clearTimeout(slow); say('Saved ✓ Students will see it when they reload or within a minute.', true) };
    say('Saving…', true);
    const slow = setTimeout(() => { if(!done) say('Still saving… Keep this page open until it says Saved.') }, 8000);
    cref.update({dctOpen: list}).then(ok, e => { console.error(e); if(!done) say('Could not save (' + (e.code || e.message) + '). Try again.') });
    Cloud.restUpdate('classes/' + c.code, {dctOpen: list}).then(ok, e => console.error(e)) };
  const openNow = () => [...document.querySelectorAll('#dctLocks .lockbtn[data-dct]:not(.off)')].map(b => b.dataset.dct);
  const paint = b => { const on = !b.classList.contains('off'); b.setAttribute('aria-pressed', String(on)); b.querySelector('.lnum').style.background = on ? b.dataset.color : 'var(--line)'; b.querySelector('.lstate').textContent = on ? 'Open' : '🔒 Locked' };
  $('#dctLocks').onclick = e => { const b = e.target.closest('.lockbtn[data-dct]'); if(!b) return; b.classList.toggle('off'); paint(b); save(openNow()) };
  $('#dctUnlockAll').onclick = () => { document.querySelectorAll('#dctLocks .lockbtn[data-dct]').forEach(b => { b.classList.remove('off'); paint(b) }); save(openNow()) };
  $('#dctLockAll').onclick = () => { document.querySelectorAll('#dctLocks .lockbtn[data-dct]').forEach(b => { b.classList.add('off'); paint(b) }); save([]) };
  const pb = $('#dctPalsToggle'); if(pb) pb.onclick = () => { const off = !c.palsOff; pb.disabled = true;
    const done = () => { c.palsOff = off; renderDct() };
    cref.update({palsOff: off}).then(done, e => { console.error(e); pb.disabled = false; alertLike('Could not save (' + (e.code || e.message) + '). Try again.') });
    Cloud.restUpdate('classes/' + c.code, {palsOff: off}).then(done, e => console.error(e)) };
  $('#dctCsv').onclick = () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const all = DCT.LESSONS.flatMap(L => L.challenges);
    const lines = [['Student', 'Email or username', ...DCT.LESSONS.map(L => 'Lesson ' + L.id + ' score'), 'Stars', 'Rank', ...dctUnits().flatMap(u => [...(window.Score100 ? Score100.csvHead('Unit ' + u.u + ' review') : ['Unit ' + u.u + ' review best']), ...(window.Focus ? Focus.csvHead('Unit ' + u.u + ' review') : [])]), ...all.map(ch => ch.key)].map(q).join(',')];
    roster.forEach(s => { const st = dctStars(s); lines.push([s.name, s.email || s.username, ...DCT.LESSONS.map(L => DCT.score(st, L.id)), DCT.total(st), DCT.rank(DCT.total(st)).name, ...dctUnits().flatMap(u => [...(window.Score100 ? Score100.csv(Score100.fromUnit(dctRev(s, u.u), (s.review || {})['udct' + u.u])) : [(dctRev(s, u.u) || {}).best ?? '']), ...(window.Focus ? Focus.csv(dctRev(s, u.u)) : [])]), ...all.map(ch => st[ch.key] || 0)].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' Digital Citizenship.csv'; a.click();
  };
}

// CyberPals (digcit/pals.js): each student's collection book and the class's Class Quests, from the roster rows
// (classes/{code}/students/{uid}.dct.pals). classes/{code}.palsOff turns CyberPals off for the class.
const alertLike = t => { const e = $('#dctPalsErr'); if(e) e.textContent = t };
function dctPals(c){
  const P = DCT.PALS, off = !!c.palsOff, rows = roster.map(s => ({s, pals: ((s.dct || {}).pals) || []}));
  const units = DCT.UNITS.filter(u => DCT.LESSONS.some(L => L.unit === u.u));
  const unitIds = u => DCT.OUTLINE.filter(o => o.unit === u).map(o => o.id);
  const quests = units.map(u => ({u, q: P.quest(u.u, rows, unitIds(u.u))}));
  return `<div class="toolbar"><h2>🥚 CyberPals</h2><div class="spacer"></div><button class="btn" id="dctPalsToggle">${off ? 'Turn CyberPals on' : 'Turn CyberPals off'}</button></div>
    <p class="muted" style="margin:0 0 8px">Students hatch an egg each time they finish a lesson and collect 12 original CyberPals in their book. Passing a unit review (80 or more) evolves that unit's pals. Each pal gives a small power (a hint, read aloud, cross out one wrong answer) usable once per lesson. Class Quests: the class gathers pals together; the goal size grows with the number of students playing. ${off ? '<b>CyberPals are off for this class.</b>' : ''}</p>
    <p class="err" id="dctPalsErr" role="alert"></p>
    ${off ? '' : `<section class="panel"><span class="label">Class Quests</span><div class="pquests">${quests.map(({u, q}) => `<div class="pq${q.done ? ' done' : ''}"><b style="color:${u.color}">Unit ${u.u}${q.done ? ' ✓ complete' : ''}</b>${q.goals.map(g => `<div class="pqg"><span>${esc(g.text)}</span><span class="muted">${g.have}/${g.need}</span></div>`).join('')}</div>`).join('')}</div></section>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th><th>Pals found</th><th>Hatched</th><th>Evolved</th><th>Shiny</th><th class="l">Book</th></tr></thead><tbody>${rows.map(({s, pals}) => {
      const found = new Set(pals.map(p => p.s)).size;
      return `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td><td><b>${found}</b> / 12</td><td>${pals.length}</td><td>${pals.filter(p => p.evo).length}</td><td>${pals.filter(p => p.c === 'gold').length || '·'}</td><td class="l"><span class="pbook">${pals.slice(-8).map(p => P.svg(p, 30)).join('')}</span></td></tr>` }).join('') || '<tr><td colspan="6" class="muted">No students yet.</td></tr>'}</tbody></table></div></section>`}`;
}
