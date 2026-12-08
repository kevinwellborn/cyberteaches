// Builds the Python Quest teacher resources: a lesson plan and an ELL-friendly classwork (with a teacher answer key page)
// for every Python lesson in tools/teacher-resources/python-lessons.js.
//   node tools/teacher-resources/python-build.js [lessonTag]      (writes academy/resources/python/lesson-N/*.html)
// Every program in the classwork runs in the real game (academy/python/game.js), so the build stops if an answer is wrong:
// "read the code" answers come from the game, "fix the bug" programs must fail before and win after, "write the code" answers must win.
// The answer key page is encrypted before committing, the same way as Rover's: node tools/answer-key/lock-keys.js lock
// It also writes classwork-digital.docx (typed Word copy for Google Classroom, public) and classwork-key.docx (the same copy
// filled in, which lock-keys.js encrypts for approved teachers). Needs pandoc and Playwright (temple pictures). Full order:
//   node tools/answer-key/lock-keys.js unlock python -> node tools/teacher-resources/python-build.js -> node tools/answer-key/lock-keys.js lock python
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), PY = path.join(ROOT, 'academy/python');
global.window = global; global.performance = global.performance || { now: () => 0 }; global.requestAnimationFrame = () => {};
global.PyRun = require(path.join(PY, 'pyrun.js')); require(path.join(PY, 'levels.js')); require(path.join(PY, 'game.js'));
const LESSONS = require('./python-lessons.js');
const OUT = path.join(ROOT, 'academy/resources/python');
const V = s => fs.readFileSync(path.join(ROOT, 'academy/python/index.html'), 'utf8').match(new RegExp(s + '\\.js\\?v=(\\d+)'))[1];
const VER = { pyrun: V('pyrun'), levels: V('levels'), game: V('game') };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;');
const lines = code => code.split('\n').filter(l => l.trim() && !l.trim().startsWith('#')).length;
const pre = code => `<pre class="py">${esc(code)}</pre>`;
const pic = lv => `<div class="pqpic" data-lv="${attr(JSON.stringify(lv))}"></div>`;
const ERR = [];
const DIGITAL = [], PICS = [];   // Word copies to write, temple pictures they use
function check(cond, msg) { if (!cond) ERR.push(msg) }
const run = (lv, code) => PQ.simulateAll({ par: 99, ...lv }, code).run;
const win = (lv, code) => { const r = run(lv, code); return r.result.result === 'win' };
const plain = s => String(s).replace(/<[^>]+>/g, '');

// Standards (short text in our own words where the source is long; codes match the documents).
const CSTA = {
  '2-AP-10': 'Use flowcharts and/or pseudocode to address complex problems as algorithms.',
  '2-AP-11': 'Create clearly named variables that represent different data types and perform operations on their values.',
  '2-AP-12': 'Design and iteratively develop programs that combine control structures, including nested loops and compound conditionals.',
  '2-AP-13': 'Decompose problems and subproblems into parts to facilitate the design, implementation, and review of programs.',
  '2-AP-14': 'Create procedures with parameters to organize code and make it easier to reuse.',
  '2-AP-17': 'Systematically test and refine programs using a range of test cases.',
  '2-AP-19': 'Document programs in order to make them easier to follow, test, and debug.',
  '3A-AP-15': 'Justify the selection of specific control structures when tradeoffs involve implementation, readability, and program performance.',
  '3A-AP-17': 'Decompose problems into smaller components through systematic analysis, using constructs such as procedures, modules, and/or objects.',
  '3A-AP-18': 'Create artifacts by using procedures within a program, combinations of data and procedures, or independent but interrelated programs.',
};
const CTE_TEXT = {
  '5.2': 'Solve predictable and unpredictable problems using inductive and deductive reasoning.',
  '5.7': 'Use iterative and recursive problem-solving techniques.',
  '5.8': 'Create and use algorithms to solve problems.',
  '5.9': 'Break large problems into smaller parts (decomposition).',
  '5.10': 'Use multiple layers of abstraction.',
  '5.12': 'Use Boolean logic to make decisions.',
  'C4.9': 'Use control structures, functions and variables in programs.',
  'C5.4': 'Test software and projects.',
  'C5.6': 'Debug programs as part of quality assurance.',
};
const ELD = {
  SI: ['ELD-SI.6-8', 'Language for Social and Instructional Purposes: follow and give step-by-step directions, and work with a partner to solve a problem.'],
  SC: ['ELD-SC.6-8.Explain', 'Language for Science: explain how a program works, using sequence words such as first, next and then.'],
  MA: ['ELD-MA.6-8.Explain', 'Language for Mathematics: explain counting and "how many times" with numbers and words.'],
  SCA: ['ELD-SC.6-8.Argue', 'Language for Science: give a reason for a choice ("I used ___ because ___") and respond to a partner\'s idea.'],
  SCC: ['ELD-SC.6-8.Explain', 'Language for Science: explain cause and effect with if … then sentences ("If there is a pit, then the explorer jumps").'],
};

const HEAD = (title, css, color) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../../../../favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap">
<link rel="stylesheet" href="../../resources.css">
<link rel="stylesheet" href="../../${css}">
<link rel="stylesheet" href="../python.css?v=1">
<script async src="/analytics.js?v=1"></script>
</head>
<body class="pyres" style="--lv:${color};--lv-soft:#F4F7F5">
`;

// ---------- one lesson ----------
function build(L) {
  const info = PQ_LESSONS.find(l => l.n === L.n); check(info, 'no lesson ' + L.n);
  const unit = PQ_UNITS.find(u => u.u === info.unit);
  const levels = PQ_LEVELS.filter(l => l.lesson === L.n && !l.review);
  const warm = PQ_LEVELS.filter(l => l.lesson === L.n && l.review);
  const tag = info.label;                                   // "Lesson 7" or "Bonus"
  const folder = info.bonus ? 'bonus-' + L.n : 'lesson-' + info.tag.slice(1);
  const title = `${tag}: ${info.title}`;
  const learnN = PQ_LEARN[L.n] ? L.n : info.practiceOf && PQ_LEARN[info.practiceOf] ? info.practiceOf : null;
  const vid = PQ_VIDEO[L.n];
  let q = 0; const key = { B: [], C: [], D: [] };

  // Part B: read the code. The answer comes from the game.
  const partB = L.read.map(t => {
    q++; const r = run(t.lv, t.code), won = r.result.result === 'win';
    check(won === !!t.wins, `${title} read ${q}: the game says ${won ? 'win' : r.result.msg}, but the lesson file says wins=${!!t.wins}`);
    key.B.push(`<p><b>${q}.</b> <span class="answer">${won ? 'Yes' : 'No'}.</span> ${t.why}</p>`);
    return `<div class="q"><span class="num">${q}</span><div class="task">${pic(t.lv)}<div class="lines">${pre(t.code)}
      <p class="ask">${t.q || 'Does the explorer reach the door? Circle one: <b>Yes</b> / <b>No</b>. If no, what goes wrong?'}</p><div class="ln"></div></div></div></div>`;
  }).join('\n');
  // Part C: fix the bug. The broken code must fail and the fix must win.
  const partC = L.fix.map(t => {
    q++;
    check(!win(t.lv, t.bad), `${title} fix ${q}: the broken program wins, so there is nothing to fix`);
    check(win(t.lv, t.good), `${title} fix ${q}: the fixed program does not win: ${run(t.lv, t.good).result.msg}`);
    key.C.push(`<p><b>${q}.</b> ${t.answer}</p>${pre(t.good)}`);
    return `<div class="q"><span class="num">${q}</span><div class="task">${pic(t.lv)}<div class="lines">${pre(t.bad)}
      <p class="ask">${t.q}</p><div class="ln"></div><div class="ln"></div></div></div></div>`;
  }).join('\n');
  // Part D: write the code. The answer must win (on every version of a changing temple).
  const partD = L.write.map(t => {
    q++; check(win(t.lv, t.sol), `${title} write ${q}: the answer does not win: ${run(t.lv, t.sol).result.msg}`);
    const n = lines(t.sol);
    key.D.push(`<p><b>${q}.</b> ${n} lines${t.alt ? ` <span class="muted">${t.alt}</span>` : ''}</p>${pre(t.sol)}`);
    return `<div class="q"><span class="num">${q}</span><div class="task">${pic(t.lv)}<div class="lines">
      <p class="ask">${t.q}</p>${'<div class="ln"></div>'.repeat(Math.min(7, n + 1))}<p class="small">Lines: ______ (goal: ${n} or fewer)</p></div></div></div>`;
  }).join('\n');

  // Part A (vocabulary) and Part E (language practice)
  const voc = L.vocab, letters = 'abcdefgh', order = [2, 4, 0, 5, 3, 1].filter(i => i < voc.length);
  // The right answer is listed first in the lesson file; turn the options around so it lands in a different place each time.
  const choices = L.choices.map(c => { q++; const k = (q * 2 + L.n) % c.opts.length, opts = c.opts.map((_, i) => c.opts[(i + k) % c.opts.length]);
    return { q, text: c.text, opts, a: (c.a - k + c.opts.length) % c.opts.length } });
  const frames = L.frames.map(f => { q++; return { q, f } });
  const bank = [...new Set(frames.flatMap(x => x.f[1].split(' / ')))].sort();
  choices.forEach(c => check(c.a >= 0 && c.a < c.opts.length, `${title} choice ${c.q}: bad answer`));
  const cmds = L.commands.map(c => `<span><code>${esc(c[0])}</code> ${c[1]}</span>`).join('');

  const page1 = `<section class="page">
  <div class="head">
    <div><span class="label">CyberTeaches · Python Quest · ${esc(tag)} classwork</span><h1>${esc(info.title)}</h1></div>
    <div class="name">Name<div></div>Date<div></div></div>
  </div>
  <div class="key-ref"><b>Commands</b>${cmds}</div>
  <h2>Part A · Words to know <span class="pts">Draw a line from each word to its meaning.</span></h2>
  <div class="match">
    <ol class="mw">${voc.map(v => `<li><b>${esc(v[0])}</b> <span class="es" lang="es">(${v[2]})</span></li>`).join('')}</ol>
    <ol class="mm" type="a">${order.map(i => `<li>${voc[i][1]}</li>`).join('')}</ol>
  </div>
  <h2>Part B · Read the code <span class="pts">Look at the temple. Follow the code one line at a time.</span></h2>
  ${partB}
</section>`;
  const page2 = `<section class="page">
  <h2 style="margin-top:0">Part C · Fix the bug <span class="pts">Each program has one mistake.</span></h2>
  ${partC}
  <h2>Part D · Write the code <span class="pts">Write a Python program for the temple.</span></h2>
  ${partD}
</section>`;
  const page3 = `<section class="page">
  <h2 style="margin-top:0">Part E · Words and sentences <span class="pts">Language practice</span></h2>
  <p class="instr">Circle the best answer.</p>
  ${choices.map(c => `<div class="mc"><p><b>${c.q}.</b> ${c.text}</p><div class="opts">${c.opts.map((o, i) => `<span><b>${letters[i]})</b> ${o}</span>`).join('')}</div></div>`).join('\n  ')}
  <p class="instr" style="margin-top:14px">Finish each sentence. Use the word bank.</p>
  <div class="bank"><b>Word bank:</b> ${bank.map(w => `<span>${w}</span>`).join('')}</div>
  ${frames.map(f => `<p class="frame"><b>${f.q}.</b> ${f.f[0].replace(/____/g, '<span class="gap"></span>')}</p>`).join('\n  ')}
  <h2>Talk with a partner</h2>
  <p class="instr">Take turns. Use the sentence frames.</p>
  <ul class="talk">${L.talk.map(t => `<li>“${t}”</li>`).join('')}</ul>
  <h2>Exit ticket</h2>
  <p>${L.exit.q}</p>${L.exit.code ? pre(L.exit.code) : ''}
  <div class="ln"></div><div class="ln"></div>
</section>`;
  const keyPage = `<section class="page key">
  <div class="head">
    <div><span class="label">Python Quest · ${esc(tag)} classwork</span><h1>Answer key</h1></div>
    <span class="teacher-tag">Teacher only</span>
  </div>
  <h2 style="margin-top:0">Part A</h2>
  <p><b>Matching:</b> ${voc.map((v, i) => `${esc(v[0])} – ${letters[order.indexOf(i)]}`).join(', ')}</p>
  <h2>Part B</h2>
  ${key.B.join('\n  ')}
  <h2>Part C</h2>
  ${key.C.join('\n  ')}
  <h2>Part D</h2>
  <p class="muted">Other programs that win are fine too. Fewer lines earn more stars in the game.</p>
  ${key.D.join('\n  ')}
  <h2>Part E</h2>
  ${choices.map(c => `<p><b>${c.q}.</b> <span class="answer">${letters[c.a]}) ${plain(c.opts[c.a])}</span></p>`).join('\n  ')}
  ${frames.map(f => `<p><b>${f.q}.</b> <span class="answer">${f.f[1]}</span></p>`).join('\n  ')}
  <h2>Exit ticket</h2>
  <p>${L.exit.a}</p>
</section>`;
  // ---------- digital classwork (Word) ----------
  // The same questions to type in: answers go in shaded boxes (BOXTABLE / ANSWERCELL markers, finished by docx-finish.py).
  // withKey = teacher copy with every box filled in (answers red, notes gray). Pictures: PIC<n> placeholders, drawn later.
  function digitalHtml(withKey){
    let n = 0; const P = lv => `<p><img src="PIC${PICS.push(lv) - 1}" width="300"></p>`;
    const typeIt = t => String(t).replace(/Circle one:?/gi, 'Type one:').replace(/\bCircle\b/g, 'Type').replace(/\bcircle\b/g, 'type').replace(/Draw a line/g, 'Type the letter');
    const codeBox = c => `<pre>${esc(c)}</pre>`;
    const box = (lines, ans) => `<p>BOXTABLE</p><table><tr><td>${withKey && ans ? ans : '&nbsp;<br>'.repeat(lines - 1) + '&nbsp;'}</td></tr></table>`;
    const red = t => `<b>${t}</b>`, gray = t => t ? ` <i>${plain(t)}</i>` : '';
    const head = `<h1>Python Quest · ${esc(tag)}: ${esc(info.title)}${withKey ? ' · Answer key' : ''}</h1>
<p>${withKey ? '<b>Teacher answer key.</b> Answers are in red, notes in gray. Questions match the digital student copy.' : 'CyberTeaches · Python Quest · Classwork (digital). Type your answers in the shaded boxes.'}</p>
${withKey ? '' : '<p><b>Name:</b> ______________________ &nbsp; <b>Date:</b> ____________</p>'}
<p><b>Commands:</b> ${L.commands.map(c => `<code>${esc(c[0])}</code> ${c[1]}`).join(' · ')}</p>`;
    const partA = `<h2>Part A · Words to know</h2><p><i>Type the letter of the matching meaning next to each word.</i></p>
<p><b>Meanings</b></p>${order.map((i, k) => `<p><b>${letters[k]})</b> ${voc[i][1]}</p>`).join('')}
<p>GRIDTABLE</p><table><tr><th>#</th><th>Word</th><th>Letter</th></tr>${voc.map((v, i) => `<tr><td>${i + 1}</td><td><b>${esc(v[0])}</b> (${v[2]})</td><td>ANSWERCELL${withKey ? red(letters[order.indexOf(i)]) : '&nbsp;'}</td></tr>`).join('')}</table>`;
    const partB = `<h2>Part B · Read the code</h2><p><i>Look at the temple. Follow the code one line at a time.</i></p>` + L.read.map(t => { n++; const won = win(t.lv, t.code);
      return `<p><b>${n}.</b></p>${P(t.lv)}${codeBox(t.code)}<p>${typeIt(t.q || 'Does the explorer reach the door? Type <b>Yes</b> or <b>No</b>. If no, what goes wrong?')}</p>${box(2, red(won ? 'Yes.' : 'No.') + gray(t.why))}` }).join('');
    const partC = `<h2>Part C · Fix the bug</h2><p><i>Each program has one mistake. Type the fixed program in the box.</i></p>` + L.fix.map(t => { n++;
      return `<p><b>${n}.</b></p>${P(t.lv)}${codeBox(t.bad)}<p>${typeIt(t.q)}</p>${box(lines(t.good) + 2, red(plain(t.answer)) + codeBox(t.good))}` }).join('');
    const partD = `<h2>Part D · Write the code</h2><p><i>Write a Python program for the temple. Type it in the box.</i></p>` + L.write.map(t => { n++; const k = lines(t.sol);
      return `<p><b>${n}.</b> ${typeIt(t.q)}</p>${P(t.lv)}${box(Math.min(7, k + 1), codeBox(t.sol) + gray(t.alt))}<p><i>Goal: ${k} lines or fewer.</i> Lines I used: ______</p>` }).join('');
    const partE = `<h2>Part E · Words and sentences</h2><p><i>Type the letter of the best answer.</i></p>` + choices.map(c => `<p><b>${c.q}.</b> ${c.text}</p><p>&nbsp;&nbsp;&nbsp;${c.opts.map((o, i) => `<b>${letters[i]})</b> ${o}`).join(' &nbsp; ')}</p>${box(1, red(letters[c.a] + ') ' + plain(c.opts[c.a])))}`).join('') +
      `<p><i>Finish each sentence. Use the word bank:</i> ${bank.map(w => `[ ${w} ]`).join(' ')}</p>` + frames.map(f => `<p><b>${f.q}.</b> ${f.f[0].replace(/____/g, '______')}</p>${box(1, red(f.f[1]))}`).join('') +
      `<h2>Talk with a partner</h2><p><i>Take turns. Use the sentence frames. Then type one sentence you said.</i></p>${L.talk.map(t => `<p>• “${t}”</p>`).join('')}${box(2, '')}
<h2>Exit ticket</h2><p>${typeIt(L.exit.q)}</p>${L.exit.code ? codeBox(L.exit.code) : ''}${box(3, red(plain(L.exit.a)))}`;
    return `<!doctype html><html><head><meta charset="utf-8"></head><body>${head}${partA}${partB}<p>PAGEBREAK</p>${partC}${partD}<p>PAGEBREAK</p>${partE}</body></html>`;
  }
  const scripts = `<script src="../../../python/pyrun.js?v=${VER.pyrun}"></script>
<script src="../../../python/levels.js?v=${VER.levels}"></script>
<script src="../../../python/game.js?v=${VER.game}"></script>
<script src="../../../python/review/pyreview.js?v=1"></script>
<script>PQR.draw()</script>`;
  const classwork = HEAD(`${title} · Python Quest classwork`, 'classwork.css', unit.color) + `<div class="toolbar">
  <a class="btn" href="../">← Python lessons</a><span class="label">Python Quest · ${esc(tag)}</span><span class="spacer"></span>
  <a class="btn" href="lesson-plan.html">Lesson plan</a>
  <a class="btn" href="classwork-digital.docx" download="python-${folder}-classwork-digital.docx" title="Student copy to type in (Word). Upload to Google Drive and assign in Google Classroom with Make a copy for each student.">⬇ Digital copy (Word)</a>
  <button class="btn" id="pKeyDoc" title="The same Word document with every answer filled in. Approved teachers only.">Answer key (Word)</button>
  <button class="btn" id="pStudents">Print student pages</button>
  <button class="btn primary" id="pAll">Print with answer key</button>
</div>

${page1}

${page2}

${page3}

${keyPage}

${scripts}
<script src="../../key-lock.js?v=1"></script>
<script>
// The answer key page is encrypted (answer-key.enc.json); KeyLock opens it for approved teachers.
document.getElementById('pAll').onclick=e=>KeyLock.run(e.target,async()=>{ const slot=document.getElementById('key-slot'); if(slot){ slot.outerHTML=await KeyLock.html('./'); PQR.draw() } document.body.classList.remove('no-key'); setTimeout(print,500) });
document.getElementById('pKeyDoc').onclick=e=>KeyLock.run(e.target,()=>KeyLock.download('./','python-${folder}-answer-key.docx'));
document.getElementById('pStudents').onclick=()=>{ document.body.classList.add('no-key'); print(); setTimeout(()=>document.body.classList.remove('no-key'),500) };
</script>
</body></html>
`;

  // ---------- lesson plan ----------
  const P = L.plan;
  const lvRange = levels.length ? `levels 1 to ${levels.length}` : 'the levels';
  const proc = [
    ['5 min', 'Warm-up', warm.length ? `${warm.length} review levels in the game` : 'Review', P.warmup],
    ['5 min', 'Watch', vid ? 'Narrated video' : 'Teacher demo', P.video || (vid ? `Play the ${tag} video (▶ in the game, with voice and captions). It shows the idea, a code sample, and how to pass the levels and what you need. Stop after each scene and ask: "What does this line do?"` : 'Show the idea with the Learn slides.')],
    ['8 min', 'Learn', learnN ? '📖 Learn slides and quiz' : 'Direct instruction', P.direct],
    ['12 min', 'Classwork', 'In pairs', P.classwork || 'Hand out this classwork. Partners read the code aloud, line by line, before they answer. Part E is language practice: read the word bank together first. Early finishers try Part D without the game.'],
    ['17 min', 'Code', `Game ${lvRange}`, P.code || `Students solve ${lvRange} in Python Quest. Walk around and ask "What will this line do?" before they press Run. Remind them that failure messages are hints: read them, fix one thing, run again.`],
    ['3 min', 'Closure', 'Exit ticket', `Students answer the exit ticket on the classwork. ${P.closure || ''}`],
  ];
  const next = PQ_LESSONS[PQ_LESSONS.indexOf(info) + 1];
  const plan = HEAD(`${title} · Python Quest lesson plan`, 'plan.css', unit.color) + `<div class="toolbar">
  <a class="btn" href="../">← Python lessons</a><span class="label">Python Quest · ${esc(tag)}</span><span class="spacer"></span>
  <a class="btn" href="classwork.html">Classwork</a>
  <a class="btn" href="../../../python/${vid ? "#video-" + L.n : ""}" target="_blank" rel="noopener">Open in the game</a>
  <button class="btn primary" onclick="print()">Print lesson plan</button>
</div>

<article class="page">
  <header class="head">
    <div><span class="label">CyberTeaches · Python Quest · Grades 6 to 12</span><h1>${esc(title)}</h1></div>
    <div class="meta"><b>Time</b> 50 minutes<br><b>Unit ${unit.u}</b> ${esc(unit.title)}<br><b>Topic</b> ${esc(info.topic)}<br><b>Game</b> ${warm.length} warm-ups + ${levels.length} levels</div>
  </header>

  <section class="cols">
    <div>
      <h2>Overview</h2>
      <p>${P.overview}</p>
      <h2>The story</h2>
      <p>${P.story}</p>
      <h2>Learning objectives</h2>
      <p class="muted">Students will be able to:</p>
      <ol>
${P.objectives.map(o => `        <li>${o}</li>`).join('\n')}
      </ol>
      <h2>Key code</h2>
      ${pre(P.sample)}
    </div>
    <div>
      <h2>Computer science standards</h2>
      <p class="muted" style="margin-bottom:6px">CSTA K-12 Computer Science Standards (2017)</p>
      <ul class="std">
${P.csta.map(c => `        <li><b>${c}</b> ${CSTA[c]}</li>`).join('\n')}
      </ul>
      <h2>California CTE standards</h2>
      <p class="muted" style="margin-bottom:6px">California CTE Model Curriculum Standards, ICT sector: anchor standards and the Software and Systems Development pathway (C). Short summaries; see the CDE standards for full wording.</p>
      <ul class="std">
${P.cte.map(c => `        <li><b>ICT ${c}</b> ${CTE_TEXT[c]}</li>`).join('\n')}
      </ul>
      <h2>English language development standards</h2>
      <p class="muted" style="margin-bottom:6px">WIDA ELD Standards Framework (2020), grades 6 to 8 band; the matching 9 to 12 standards apply in high school</p>
      <ul class="std">
${P.eld.map(k => `        <li><b>${ELD[k][0]}</b> ${ELD[k][1]}</li>`).join('\n')}
      </ul>
    </div>
  </section>

  <h2>Vocabulary</h2>
  <table class="voc">
    <thead><tr><th>Word</th><th>Student-friendly meaning</th><th>Spanish</th></tr></thead>
    <tbody>
${voc.map(([w, m, es]) => `      <tr><td><b>${esc(w)}</b></td><td>${m}</td><td lang="es">${es}</td></tr>`).join('\n')}
    </tbody>
  </table>

  <section class="cols">
    <div>
      <h2>Materials</h2>
      <ul>
        <li>Projector, for the video and the 📖 Learn slides in the game</li>
        <li>Printed <a href="classwork.html">${esc(tag)} classwork</a>, one per student (answer key for the teacher)</li>
        <li>Student devices with a web browser: cyberteaches.com/academy/python</li>
        <li>A class on the Teacher Dashboard, so you can watch stars and the class leaderboard live</li>
      </ul>
    </div>
    <div>
      <h2>Before class</h2>
      <ul>
        <li>Play the warm-ups and a few levels yourself. Unlock ${esc(tag)} for your class on the Teacher Dashboard (Python Quest tab).</li>
${(P.before || []).map(b => `        <li>${b}</li>`).join('\n')}
      </ul>
    </div>
  </section>

  <h2>Lesson procedure</h2>
  <table class="proc">
    <thead><tr><th style="width:12%">Time</th><th style="width:22%">Stage</th><th>Teacher and student activity</th></tr></thead>
    <tbody>
${proc.map(p => `      <tr><td>${p[0]}</td><td><b>${p[1]}</b><br><span class="sl">${p[2]}</span></td><td>${p[3]}</td></tr>`).join('\n')}
    </tbody>
  </table>

  <section class="cols">
    <div>
      <h2>Assessment</h2>
      <ul>
        <li><b>Formative:</b> classwork Parts A to E, listening to partners read code, and the exit ticket.</li>
        <li><b>Progress:</b> the Teacher Dashboard (Python Quest tab) shows stars per level and a score out of 100 (3 stars = 100, 2 stars = 90, 1 star = 80). Stars come from lines of code: 3 stars at par or fewer.</li>
        <li><b>Success criteria:</b> ${P.success}</li>
      </ul>
      <h2>Common misconceptions</h2>
      <ul>
${P.misconceptions.map(m => `        <li>${m}</li>`).join('\n')}
      </ul>
    </div>
    <div>
      <h2>Differentiation</h2>
      <ul>
        <li><b>Support:</b> ${P.support}</li>
        <li><b>Extension:</b> ${P.extension}</li>
        <li><b>In the game:</b> the 💡 tip on every level, failure messages that say what is missing and why, and kid-friendly Python errors that point to the line.</li>
      </ul>
      <h2>Supports for English learners</h2>
      <ul>
        <li><b>Video:</b> recorded voice with captions; replay a scene as often as needed.</li>
        <li><b>Visuals:</b> post the vocabulary and the key code on a word wall. Point to each part of a line while you read it aloud.</li>
        <li><b>Partners:</b> one partner reads the code, the other acts it out; first-language talk is welcome.</li>
        <li><b>Sentence frames:</b> ${L.talk.map(f => `“${f}”`).join(' ')}</li>
        <li><b>Classwork Parts A and E</b> use a word bank, Spanish words, pictures and fill-in sentences.</li>
      </ul>
      <h2>Next</h2>
      <p>${next ? `${esc(next.label)}, ${esc(next.title)}${next.soon ? ' (coming soon)' : ''}: ${esc(next.topic)}.` : 'The end of the course.'} ${P.next || ''}</p>
    </div>
  </section>
  <footer class="pfoot">CyberTeaches · Python Quest · cyberteaches.com/academy/python · Free to use and adapt for your classes.</footer>
</article>
</body></html>
`;
  const dir = path.join(OUT, folder); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'classwork.html'), classwork);
  // Word copies (built after every lesson, once the temple pictures are drawn): student copy + filled-in teacher key.
  DIGITAL.push({ dir, html: digitalHtml(false), key: digitalHtml(true) });
  fs.writeFileSync(path.join(dir, 'lesson-plan.html'), plan);
  return { n: L.n, folder, tag: info.tag, label: tag, title: info.title, topic: info.topic, unit: unit.u, color: info.color || unit.color, quiz: !!(global.QUIZZES || {})['py' + L.n], items: q };
}

const only = process.argv[2];
const built = [];
for (const L of LESSONS) {
  const info = PQ_LESSONS.find(l => l.n === L.n);
  if (only && info.tag !== only && String(L.n) !== only) continue;
  const b = build(L); built.push(b); console.log(b.label, info.title, '->', b.folder, '(' + b.items + ' questions)');
}
// The list for academy/resources/python/index.html
if (!only) fs.writeFileSync(path.join(OUT, 'lessons.js'), '// Built by tools/teacher-resources/python-build.js: the Python lessons that have a lesson plan and classwork.\nwindow.PY_RES = ' + JSON.stringify(built.map(({ items, quiz, ...b }) => b)) + ';\n');
if (ERR.length) { console.error(ERR.join('\n')); console.error(ERR.length + ' problems: fix the lesson file'); process.exit(1) }
console.log(built.length, 'Python lessons built');
writeWord().catch(e => { console.error(e); process.exit(1) });

// Draws every temple picture with the game's own art (a local server + Playwright), then writes the Word copies with pandoc.
async function writeWord(){
  const { chromium } = require('playwright'), http = require('http'), os = require('os'), { execFileSync } = require('child_process');
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'pydoc-'));
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp3': 'audio/mpeg' };
  const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f)) });
  await new Promise(r => server.listen(0, r));
  // Pictures in groups of 8, drawn a group at a time (each picture runs the game's animation loop for a moment).
  const groups = []; for (let i = 0; i < PICS.length; i += 8) groups.push(PICS.slice(i, i + 8));
  const page = `<!doctype html><meta charset="utf-8"><body style="background:#fff">${groups.map(g => `<div class="grp">${g.map(lv => `<div class="pqpic" data-lv="${attr(JSON.stringify(lv))}" style="width:560px;margin:4px"></div>`).join('')}</div>`).join('')}
<script src="/academy/python/pyrun.js"></script><script src="/academy/python/levels.js"></script><script src="/academy/python/game.js"></script><script src="/academy/python/review/pyreview.js"></script>`;
  fs.writeFileSync(path.join(ROOT, 'academy/python/.digital-pics.html'), page);
  const b = await chromium.launch({ args: ['--no-proxy-server'] });   // localhost, not through a proxy
  try {
    const p = await b.newPage({ viewport: { width: 600, height: 800 }, deviceScaleFactor: 2 });
    await p.goto(`http://127.0.0.1:${server.address().port}/academy/python/.digital-pics.html`, { waitUntil: "domcontentloaded" });
    for (let g = 0; g < groups.length; g++) { await p.evaluate(g => PQR.draw(document.querySelectorAll('.grp')[g]), g); await p.waitForTimeout(450) }
    const urls = await p.evaluate(() => [...document.querySelectorAll('.pqpic canvas')].map(c => c.toDataURL('image/png')));
    if (urls.length !== PICS.length) throw new Error(`drew ${urls.length} of ${PICS.length} temple pictures`);
    urls.forEach((u, i) => fs.writeFileSync(path.join(TMP, `pic${i}.png`), Buffer.from(u.split(',')[1], 'base64')));
  } finally { await b.close(); server.close(); fs.rmSync(path.join(ROOT, 'academy/python/.digital-pics.html'), { force: true }) }
  const pics = h => h.replace(/PIC(\d+)/g, (_, i) => path.join(TMP, `pic${i}.png`));
  for (const d of DIGITAL) for (const [html, out, k] of [[d.html, 'classwork-digital.docx', false], [d.key, 'classwork-key.docx', true]]) {
    const f = path.join(TMP, 'c.html'); fs.writeFileSync(f, pics(html));
    execFileSync('python3', [path.join(__dirname, 'docx-finish.py'), f, path.join(d.dir, out), ...(k ? ['key'] : [])], { cwd: TMP });
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('Word copies written for', DIGITAL.length, 'lessons (classwork-digital.docx; classwork-key.docx is locked by lock-keys.js lock python).');
}
