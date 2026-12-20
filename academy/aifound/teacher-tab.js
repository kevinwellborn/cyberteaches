// Teacher Dashboard tab for the AI Foundations Classroom Edition (loaded by academy/teacher.html).
// Uses the dashboard's own globals: classes, current, roster, $, esc, foldify, applyLevelTheme, ago, Cloud.
// Lesson locks: classes/{code}.aifOpen = [lesson ids open to students]; a class that never set it has all of Unit 1 open (the free unit).
// Progress: classes/{code}/students/{uid}.aif.stars = {'1.1-3': 3, ...}.
const aifOpenRows = new Set();   // lessons expanded in the progress table
const aifStars = s => ((s.aif || {}).stars) || {};
const aifRev = (s, u) => (((s.aif || {}).reviews) || {})['u' + u];
// Units with every lesson published (unit reviews and certificates appear then).
const aifUnits = () => AIF.UNITS.filter(u => AIF.LESSONS.filter(L => L.unit === u.u).length === AIF.OUTLINE.filter(o => o.unit === u.u).length);
function aifTable(){
  const lessons = AIF.LESSONS;
  const head1 = lessons.map(L => { const o = aifOpenRows.has(L.id), u = AIF.unitOf(L.unit);
    return `<th class="lesson" colspan="${(o ? L.challenges.length : 0) + 1}" style="background:${u.color}"><button class="lessonbtn" data-cyl="${L.id}" aria-expanded="${o}" title="${o ? 'Hide' : 'Show'} each challenge">${o ? '▾' : '▸'} ${L.id}${o ? ': ' + esc(L.title) : ''}</button></th>` }).join('');
  const head2 = lessons.map(L => (aifOpenRows.has(L.id) ? L.challenges.map(c => `<th title="Challenge ${c.n}">${c.n}</th>`).join('') : '') + `<th class="score" title="Lesson ${L.id}: ${esc(L.title)}. Score out of 100">Score</th>`).join('');
  const rows = roster.map(s => { const st = aifStars(s), tot = AIF.total(st), r = AIF.rank(tot);
    const cells = lessons.map(L => (aifOpenRows.has(L.id) ? L.challenges.map(c => { const v = st[c.key] || 0; return `<td><span class="cell s${v}" title="Challenge ${c.n}: ${v ? v + ' star' + (v > 1 ? 's' : '') : 'not done'}">${v ? '★'.repeat(v) : '·'}</span></td>` }).join('') : '')
      + `<td class="score"><b>${AIF.solved(st, L.id) ? AIF.score(st, L.id) : '·'}</b></td>`).join('');
    return `<tr><td class="name"><b>${esc(s.name)}</b><small>${esc(s.email || (s.username ? 'Username: ' + s.username : ''))}</small></td>${cells}<td><b>${tot}</b> ★</td><td title="Rank">${r.icon} ${esc(r.name)}</td><td class="muted">${ago(s.updatedAt)}</td></tr>` }).join('');
  return `<table><thead><tr><th class="name" rowspan="2">Student</th>${head1}<th rowspan="2">Stars</th><th rowspan="2">Rank</th><th rowspan="2">Last active</th></tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function renderAif(err){
  const view = $('#classview'); if(!view) return;
  const c = classes.find(x => x.code === current) || {code: current, name: current};
  applyLevelTheme('easy');
  const open = new Set(AIF.openList(c)), n = roster.length;
  const started = roster.filter(s => AIF.total(aifStars(s)) > 0).length;
  const short = nm => { const w = String(nm || 'Student').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0] };
  const board = roster.map(s => ({name: short(s.name), stars: AIF.total(aifStars(s))})).filter(r => r.stars > 0).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  let place = 0, prev = -1;
  const link = new URL('./?class=' + encodeURIComponent(c.code) + '&next=aifound', location.href).href;  // signs the student in, fills in the class code, then opens the course
  view.innerHTML = `<div class="top2">
    <section class="panel"><span class="label">${esc(c.name)} · class code</span><div class="coderow"><div class="code">${esc(c.code)}</div><button class="btn primary" data-copy="${esc(c.code)}" data-copied="Code copied">Copy code</button></div>
      <p class="muted" style="margin:0 0 8px">Same class and code as your other CyberTeaches courses. Students open the <b>AI Foundations Classroom Edition</b> . Share this link: it signs students in, fills in the class code and opens the course:</p>
      <div class="linkrow"><code id="cyl">${esc(link)}</code><button class="btn" data-copy="${esc(link)}">Copy link</button></div>
      <p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="resources/aifound/" target="_blank" rel="noopener">📚 Lesson plans, slides and classwork</a><a class="btn" href="aifound/" target="_blank" rel="noopener">💻 Open the course</a></p></section>
    <section class="panel" data-foldpanel="summary"><span class="label">AI Foundations summary</span>
      <p class="foldmini" data-foldmini>${started} of ${n} students started · ${AIF.LESSONS.length} lessons ready</p>
      <div class="stats" data-foldbody><div class="stat"><b>${started}</b><span class="muted">of ${n} students started</span></div>
      ${AIF.LESSONS.map(L => { const d = roster.filter(s => AIF.done(aifStars(s), L.id)).length; return `<div class="stat"><b>${d}</b><span class="muted">finished Lesson ${L.id}</span><div class="bar"><i style="width:${n ? d / n * 100 : 0}%;background:${AIF.unitOf(L.unit).color}"></i></div></div>` }).join('')}</div></section></div>
    <div class="toolbar"><h2>AI Foundations lessons open to students</h2><div class="spacer"></div><button class="btn" id="aifUnlockAll">Unlock all</button><button class="btn" id="aifLockAll">Lock all</button></div>
    <p class="muted" style="margin:0 0 8px">New classes start with all of Unit 1 open (Unit 1 is free for everyone). Tap a lesson to open or lock it for this class. Students see a lock and can't open a locked lesson. Their stars are kept. New lessons appear here as they are published.</p>
    <div class="locks" id="aifLocks">${AIF.LESSONS.map(L => { const o = L, u = AIF.unitOf(o.unit), on = open.has(o.id);
      return `<button class="lockbtn${on ? '' : ' off'}" data-aif="${o.id}" data-color="${u.color}" aria-pressed="${on}"><span class="lnum" style="background:${on ? u.color : 'var(--line)'}">${o.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">${on ? 'Open' : '🔒 Locked'}</span></button>` }).join('')}</div>
    ${AIF.OUTLINE.length > AIF.LESSONS.length ? `<p class="muted" style="margin:8px 0 0">Coming soon: ${AIF.UNITS.filter(u => AIF.OUTLINE.some(o => o.unit === u.u && !AIF.get(o.id))).map(u => 'Unit ' + u.u + ' (' + esc(u.title) + ')').join(', ')}.</p>` : ''}
    <p class="err" id="aifLockErr" role="alert"></p>
    ${AIF.QUIZ ? `    <div class="toolbar"><h2>⚡ AI Foundations Quiz Battle</h2></div>
    <p class="muted" style="margin:0 0 8px">A live 10-question quiz game for the projector, one per lesson. Pick a lesson to start a game; students join on their own devices with the game PIN.</p>
    <div class="locks">${AIF.LESSONS.map(L => `<a class="lockbtn" href="quiz/host.html?lesson=aif${L.id}" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${AIF.unitOf(L.unit).color}">${L.id}</span><span class="ltitle">${esc(L.title)}</span><span class="lstate">⚡ Quiz Battle</span></a>`).join('')}</div>` : ''}
    <div class="toolbar"><h2>🤖 AI Foundations progress</h2><div class="spacer"></div><button class="btn" id="aifCsv" ${n ? '' : 'disabled'}>Download CSV</button></div>
    <div class="legend"><span><i class="cell s3">★★★</i> right on the first try</span><span><i class="cell s2">★★</i> second try</span><span><i class="cell s1">★</i> solved later</span><span><i class="cell s0">·</i> not done</span><span>Click a lesson to show or hide each challenge.</span><span><b>Score</b> per lesson out of 100: 3 stars = 100, 2 stars = 90, 1 star = 80 per challenge, not done = 0</span></div>
    <div class="tablewrap" id="aifTable">${err ? '<div class="empty err">Could not load students.</div>' : n ? aifTable() : '<div class="empty">No students yet. Share the class code.</div>'}</div>
    ${n && aifUnits().length ? `<div class="toolbar"><h2>📝 Unit review quiz scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit has a study guide and a unit quiz on the course page (after the unit's lessons). It opens when a lesson in that unit is open. Each score is a total out of 100: the best multiple-choice try counts 75 and the written answers (Part 2) 25; a quiz without written answers is the multiple-choice score. * = written answers not graded yet. ✍️ opens a student's written answers: grade them with the AI coach and change any score, and the total updates.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${aifUnits().map(u => `<th>Unit ${u.u}</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${aifUnits().map(u => { const r = aifRev(s, u.u); const w = window.WR ? WR.chip(s, 'uaif' + u.u, (s.review || {})['uaif' + u.u]) : ''; const t = window.Score100 ? Score100.fromUnit(r, (s.review || {})['uaif' + u.u]) : null; return `<td>${r ? `${t ? Score100.cell(t) : `<b>${r.best}</b>`} <small class="muted">(${r.tries} ${r.tries === 1 ? 'try' : 'tries'})</small>${window.Focus ? Focus.chip(r) : ''}` : w ? '' : '<span class="muted">·</span>'}${w ? ' ' + w : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${n && Object.values(AIF.LABS || {}).some(l => l.sim) ? `<div class="toolbar"><h2>💻 AI Lab scores</h2></div>
    <p class="muted" style="margin:0 0 8px">Each unit's AI Lab has 4 missions in the browser (train a model, tune a threshold, build a prompt, fact-check, build a helper bot and more). A mission is scored out of 100 (hands-on activity 70 + check questions 30); the lab score is the average of the 4 missions, best tries kept.</p>
    <section class="panel"><div class="tablewrap"><table><thead><tr><th class="l">Student</th>${Object.entries(AIF.LABS).filter(([, l]) => l.sim).map(([u, l]) => `<th title="${esc(l.sim)}">Unit ${u} lab</th>`).join('')}</tr></thead><tbody>${roster.map(s => `<tr><td class="l"><b>${esc(s.name || s.username || 'Student')}</b></td>${Object.entries(AIF.LABS).filter(([, l]) => l.sim).map(([u]) => { const r = (((s.aif || {}).reviews) || {})['lab' + u]; return `<td>${r ? `<b>${r.best}</b> <small class="muted">(${r.done || 0}/4 missions)</small>` : '<span class="muted">·</span>'}</td>` }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${aifUnits().length ? `<div class="toolbar"><h2>🎓 AI Foundations certificates</h2></div>
    <p class="muted" style="margin:0 0 8px">Students earn a unit certificate when they solve every challenge in the unit. They open it from the course page to print or save as a PDF.</p>
    <div class="locks">${aifUnits().map(u => { const ls = AIF.LESSONS.filter(L => L.unit === u.u), got = roster.filter(s => ls.every(L => AIF.done(aifStars(s), L.id))).length;
      return `<a class="lockbtn" href="aifound/certificate.html?unit=${u.u}&preview=1" target="_blank" rel="noopener" style="text-decoration:none"><span class="lnum" style="background:${u.color}">U${u.u}</span><span class="ltitle">${esc(u.title)}</span><span class="lstate">🎓 ${got} earned · Preview</span></a>` }).join('')}</div>` : ''}
    ${board.length ? `<div class="toolbar"><h2>AI Foundations leaderboard</h2></div><section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th class="l">Student</th><th>Stars</th><th>Rank</th></tr></thead><tbody>${board.map((r, i) => { if(r.stars !== prev){ place = i + 1; prev = r.stars } const rk = AIF.rank(r.stars); return `<tr><td><b>${place === 1 ? '👑' : place}</b></td><td class="l"><b>${esc(r.name)}</b></td><td><b>${r.stars}</b> ⭐</td><td>${rk.icon} ${esc(rk.name)}</td></tr>` }).join('')}</tbody></table></div></section>` : ''}`;
  foldify(view);
  const tw = $('#aifTable'); tw.onclick = e => { const b = e.target.closest('[data-cyl]'); if(!b) return; const id = b.dataset.cyl;
    aifOpenRows.has(id) ? aifOpenRows.delete(id) : aifOpenRows.add(id); const x = tw.scrollLeft; tw.innerHTML = aifTable(); tw.scrollLeft = x; const nb = tw.querySelector(`[data-cyl="${id}"]`); if(nb) nb.focus() };
  // Saved through the SDK and the REST route (school web filters), like the other courses' locks. The whole list is written each time.
  const cref = Cloud.db.collection('classes').doc(c.code); let saves = 0;
  const save = list => { const k = ++saves; let done = false;
    const say = (t, ok) => { const e = $('#aifLockErr'); if(e && k === saves){ e.textContent = t; e.style.color = ok ? '#0B5E3C' : '' } };
    const ok = () => { if(done) return; done = true; clearTimeout(slow); say('Saved ✓ Students will see it when they reload or within a minute.', true) };
    say('Saving…', true);
    const slow = setTimeout(() => { if(!done) say('Still saving… Keep this page open until it says Saved.') }, 8000);
    cref.update({aifOpen: list}).then(ok, e => { console.error(e); if(!done) say('Could not save (' + (e.code || e.message) + '). Try again.') });
    Cloud.restUpdate('classes/' + c.code, {aifOpen: list}).then(ok, e => console.error(e)) };
  const openNow = () => [...document.querySelectorAll('#aifLocks .lockbtn[data-aif]:not(.off)')].map(b => b.dataset.aif);
  const paint = b => { const on = !b.classList.contains('off'); b.setAttribute('aria-pressed', String(on)); b.querySelector('.lnum').style.background = on ? b.dataset.color : 'var(--line)'; b.querySelector('.lstate').textContent = on ? 'Open' : '🔒 Locked' };
  $('#aifLocks').onclick = e => { const b = e.target.closest('.lockbtn[data-aif]'); if(!b) return; b.classList.toggle('off'); paint(b); save(openNow()) };
  $('#aifUnlockAll').onclick = () => { document.querySelectorAll('#aifLocks .lockbtn[data-aif]').forEach(b => { b.classList.remove('off'); paint(b) }); save(openNow()) };
  $('#aifLockAll').onclick = () => { document.querySelectorAll('#aifLocks .lockbtn[data-aif]').forEach(b => { b.classList.add('off'); paint(b) }); save([]) };
  $('#aifCsv').onclick = () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const all = AIF.LESSONS.flatMap(L => L.challenges);
    const lines = [['Student', 'Email or username', ...AIF.LESSONS.map(L => 'Lesson ' + L.id + ' score'), 'Stars', 'Rank', ...aifUnits().flatMap(u => [...(window.Score100 ? Score100.csvHead('Unit ' + u.u + ' review') : ['Unit ' + u.u + ' review best']), ...(window.Focus ? Focus.csvHead('Unit ' + u.u + ' review') : [])]), ...all.map(ch => ch.key)].map(q).join(',')];
    roster.forEach(s => { const st = aifStars(s); lines.push([s.name, s.email || s.username, ...AIF.LESSONS.map(L => AIF.score(st, L.id)), AIF.total(st), AIF.rank(AIF.total(st)).name, ...aifUnits().flatMap(u => [...(window.Score100 ? Score100.csv(Score100.fromUnit(aifRev(s, u.u), (s.review || {})['uaif' + u.u])) : [(aifRev(s, u.u) || {}).best ?? '']), ...(window.Focus ? Focus.csv(aifRev(s, u.u)) : [])]), ...all.map(ch => st[ch.key] || 0)].map(q).join(',')) });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/csv'})); a.download = (c.name || c.code) + ' AI Foundations.csv'; a.click();
  };
}
