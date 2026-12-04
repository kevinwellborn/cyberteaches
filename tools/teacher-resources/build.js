// Builds teacher resources (slides, classwork, lesson plan) for academy lessons from tools/teacher-resources/lessons.js.
// Run: node tools/teacher-resources/build.js   (writes academy/resources/lesson-N/*.html for every lesson in lessons.js)
// Lesson 1 is hand-written and not generated. Puzzle maps and answers come from academy/course.js and the encrypted answer key,
// and every trace answer and program in the classwork is checked with a small simulator, so the build fails on a wrong answer.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ctx = {};
new Function('ctx', fs.readFileSync(path.join(ROOT, 'academy/course.js'), 'utf8') + ';ctx.UNITS=UNITS;ctx.LEVELS=LEVELS;ctx.ORDER=ORDER;ctx.LEVEL_NAMES=LEVEL_NAMES;ctx.LEVEL_COLORS=LEVEL_COLORS;')(ctx);
// The answer key: the encrypted academy/answer-key.js (needs ANSWER_KEY_SECRET or tools/answer-key/.secret), plus any solutions in the
// git-ignored tools/answer-key/answer-key.json (plain, for puzzles not encrypted yet). Building one lesson only needs its own solutions.
let KEY = {};
try { KEY = require('../answer-key/crypt.js').load() } catch (e) { console.warn('Encrypted answer key not loaded (' + e.message.split('\n')[0] + '); using answer-key.json only') }
const PLAIN_KEY = path.join(ROOT, 'tools/answer-key/answer-key.json');
if (fs.existsSync(PLAIN_KEY)) KEY = { ...KEY, ...JSON.parse(fs.readFileSync(PLAIN_KEY, 'utf8')) };
const { UNITS, LEVELS, ORDER, LEVEL_NAMES, LEVEL_COLORS } = ctx;
const LESSONS = [...require('./lessons.js'), ...require('./lessons-more.js')];
const EASY = require('./lessons-easy.js'), MEDIUM = require('./lessons-medium.js');
const OVERRIDES = { easy: EASY, medium: MEDIUM };   // per-level overrides of the shared lesson content
// Difficulty level being built: 'hard' pages go in lesson-N/, other levels in lesson-N/<level>/ with the same file names.
let CUR_LEVEL = 'hard';
const LV = () => CUR_LEVEL === 'hard' ? '' : ` · ${LEVEL_NAMES[CUR_LEVEL]} level`;
// Every page is tinted in its level's color (green Easy, yellow Medium, red Hard) with a ribbon, so a teacher always knows which level it is for.
const LVBODY = () => { const c = LEVEL_COLORS[CUR_LEVEL]; return `<body class="lv-${CUR_LEVEL}" style="--lv:${c.main};--lv-ink:${c.ink};--lv-soft:${c.soft}">
<div class="lvlrib"><b>${LEVEL_NAMES[CUR_LEVEL]} level</b> · made for the ${LEVEL_NAMES[CUR_LEVEL]} puzzles · <a href="../${CUR_LEVEL === 'hard' ? '' : '../'}#${CUR_LEVEL}">all ${LEVEL_NAMES[CUR_LEVEL]} resources</a></div>` };
// Merge a level's overrides into the shared lesson content (plan and partC merge one level deep).
const withLevel = (L, o) => !o ? L : { ...L, ...o, plan: { ...L.plan, ...(o.plan || {}) }, partC: { ...L.partC, ...(o.partC || {}) } };

// ---------- programs ----------
const NAMES = { forward: 'F', left: 'L', right: 'R', collect: 'C', fire: 'X', blast: 'B' };
const COND0 = { ahead: 'path ahead', left: 'path left', right: 'path right', crystal: 'crystal here', tank: 'tank ahead', cracked: 'cracked wall ahead' };
const NOT0 = { ahead: 'no path ahead', left: 'no path left', right: 'no path right', crystal: 'no crystal here', tank: 'no tank ahead', cracked: 'no cracked wall ahead' };
const COND = new Proxy({}, { get: (o, c) => typeof c === 'string' && c[0] === '!' ? NOT0[c.slice(1)] : COND0[c] });   // "!ahead" = no path ahead
const LABEL = { forward: ['move', 'move forward'], left: ['move', 'turn left'], right: ['move', 'turn right'], collect: ['act', 'collect crystal'], fire: ['act', 'fire cannon'], blast: ['act', 'blast wall ahead'] };
const signed = d => (d > 0 ? '+' : '') + d;
function txt(p) {
  return p.map(n => {
    if (NAMES[n.type]) return NAMES[n.type];
    if (n.type === 'repeat') return `repeat ${n.n} [ ${txt(n.body)} ]`;
    if (n.type === 'until') return `until flag [ ${txt(n.body)} ]`;
    if (n.type === 'untilclear') return `until no tanks [ ${txt(n.body)} ]`;
    if (n.type === 'set') return `set ${n.n}`;
    if (n.type === 'change') return `change ${signed(n.d)}`;
    if (n.type === 'repeatvar') return `repeat steps [ ${txt(n.body)} ]`;
    if (n.type === 'iftank') return `if tank [ ${txt(n.body)} ]`;
    if (n.type === 'ifelse') return `if ${COND[n.cond]} [ ${txt(n.body)} ]` + (n.elseBody && n.elseBody.length ? ` else [ ${txt(n.elseBody)} ]` : '');
    if (n.type === 'func') return `function [ ${txt(n.body)} ]`;
    if (n.type === 'call') return 'call';
    if (n.type === 'iflogic') return `if ${COND[n.cond]} ${n.op} ${COND[n.cond2]} [ ${txt(n.body)} ]` + (n.elseBody && n.elseBody.length ? ` else [ ${txt(n.elseBody)} ]` : '');
    if (n.type === 'while') return `while ${COND[n.cond]} [ ${txt(n.body)} ]`;
    if (n.type === 'funcn') return `function (n) [ ${txt(n.body)} ]`;
    if (n.type === 'calln') return `call ${n.n}`;
    if (n.type === 'repeatn') return `repeat n [ ${txt(n.body)} ]`;
    if (n.type === 'listadd') return `add ${n.n}`;
    if (n.type === 'foreach') return `for each [ ${txt(n.body)} ]`;
    if (n.type === 'repeatitem') return `repeat item [ ${txt(n.body)} ]`;
    throw new Error('unknown block ' + n.type);
  }).join(' ');
}
const count = p => p.reduce((s, n) => s + 1 + count(n.body || []) + count(n.elseBody || []), 0);
function blocks(p) {
  return p.map(n => {
    if (LABEL[n.type]) return `<span class="blk ${LABEL[n.type][0]}">${LABEL[n.type][1]}</span>`;
    const box = (cls, head, body, extra = '') => `<div class="rep ${cls}"><div class="head">${head}</div><div class="inner">${blocks(body) || '&nbsp;'}</div>${extra}</div>`;
    if (n.type === 'repeat') return box('', `repeat <span class="num">${n.n}</span> times`, n.body);
    if (n.type === 'until') return box('', 'repeat until at flag', n.body);
    if (n.type === 'untilclear') return box('', 'repeat until no tanks left', n.body);
    if (n.type === 'set') return `<span class="blk var">set steps to <span class="num">${n.n}</span></span>`;
    if (n.type === 'change') return `<span class="blk var">change steps by <span class="num">${signed(n.d)}</span></span>`;
    if (n.type === 'repeatvar') return box('', 'repeat <span class="num">steps</span> times', n.body);
    if (n.type === 'iftank') return box('logic', 'if tank ahead', n.body);
    if (n.type === 'ifelse') return box('logic', `if ${COND[n.cond]}`, n.body, `<div class="elsel">else</div><div class="inner">${blocks(n.elseBody || []) || '&nbsp;'}</div>`);
    if (n.type === 'func') return box('func', 'define my function', n.body);
    if (n.type === 'call') return '<span class="blk func">call my function</span>';
    if (n.type === 'iflogic') return box('logic', `if ${COND[n.cond]} <b>${n.op}</b> ${COND[n.cond2]}`, n.body, `<div class="elsel">else</div><div class="inner">${blocks(n.elseBody || []) || '&nbsp;'}</div>`);
    if (n.type === 'while') return box('', `repeat while ${COND[n.cond]}`, n.body);
    if (n.type === 'funcn') return box('func', 'define my function (<span class="num">n</span>)', n.body);
    if (n.type === 'calln') return `<span class="blk func">call my function with <span class="num">${n.n}</span></span>`;
    if (n.type === 'repeatn') return box('', 'repeat <span class="num">n</span> times', n.body);
    if (n.type === 'listadd') return `<span class="blk list">add <span class="num">${n.n}</span> to list</span>`;
    if (n.type === 'foreach') return box('list', 'for each item in list', n.body);
    if (n.type === 'repeatitem') return box('', 'repeat <span class="num">item</span> times', n.body);
    throw new Error('blocks: ' + n.type);
  }).join('');
}

// ---------- simulator (same rules as the game, without enemy fire) ----------
// opts: {charges, keepTanks}. Map legend as in the game: % cracked wall, b charge, k key, D gate, $ coin.
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], TD = { '^': 0, '>': 1, 'v': 2, '<': 3 };
function simulate(map, dir, prog, opts = {}) {
  const g = map.map(r => [...r]); let x, y; const gems = new Set(), tanks = new Map(), cracks = new Set(), items = new Map(); let goal = null, gate = null;
  g.forEach((r, yy) => r.forEach((c, xx) => { const k = xx + ',' + yy;
    if (c === 'S') { x = xx; y = yy } if (c === '*') gems.add(k); if (c === 'G') goal = k; if (c in TD) tanks.set(k, TD[c]);
    if (c === '%') cracks.add(k); if (c === 'D') gate = k; if (c === 'b') items.set(k, 'charge'); if (c === 'k') items.set(k, 'key'); }));
  let fail = null, steps = 0, collected = 0, destroyed = 0, v = 0, charges = opts.charges || 0, hasKey = false, blasted = 0;   // v: the variable steps
  const list = [], args = []; let item = null; const ran = {};   // ran: how many times each action block ran
  const rock = (a, b) => !g[b] || g[b][a] === undefined || g[b][a] === '#';
  const wall = (a, b) => rock(a, b) || cracks.has(a + ',' + b) || (gate === a + ',' + b && !hasKey);
  const blocked = (a, b) => wall(a, b) || tanks.has(a + ',' + b);
  const atFlag = () => goal === x + ',' + y;
  const hasGoal = gems.size > 0 || tanks.size > 0 || !!goal;
  const won = () => hasGoal && gems.size === 0 && (tanks.size === 0 || !!opts.keepTanks) && (!goal || atFlag());
  const ahead = () => { let a = x, b = y; for (;;) { a += DX[dir]; b += DY[dir]; if (wall(a, b)) return null; if (tanks.has(a + ',' + b)) return a + ',' + b } };
  const crackAhead = () => cracks.has((x + DX[dir]) + ',' + (y + DY[dir]));
  const cond = c => c[0] === '!' ? !cond(c.slice(1)) : c === 'crystal' ? gems.has(x + ',' + y) : c === 'tank' ? !!ahead() : c === 'cracked' ? crackAhead()
    : !blocked(x + DX[(dir + { ahead: 0, left: 3, right: 1 }[c]) % 4], y + DY[(dir + { ahead: 0, left: 3, right: 1 }[c]) % 4]);
  class Stop {}
  const tick = () => { if (++steps > 2000) { fail = 'stuck in a loop'; throw new Stop } };
  function act(t) {
    tick(); ran[t] = (ran[t] || 0) + 1;
    if (t === 'forward') { const a = x + DX[dir], b = y + DY[dir]; if (blocked(a, b)) { fail = 'crashes'; throw new Stop } x = a; y = b;
      const k = x + ',' + y, it = items.get(k); if (it) { items.delete(k); if (it === 'charge') charges++; else hasKey = true } }
    else if (t === 'left') dir = (dir + 3) % 4; else if (t === 'right') dir = (dir + 1) % 4;
    else if (t === 'collect') { const k = x + ',' + y; if (!gems.has(k)) { fail = 'nothing to collect'; throw new Stop } gems.delete(k); collected++ }
    else if (t === 'fire') { const k = ahead(); if (k) { tanks.delete(k); destroyed++ } }
    else if (t === 'blast') { if (!charges) { fail = 'no charges'; throw new Stop } if (!crackAhead()) { fail = 'nothing to blast'; throw new Stop } cracks.delete((x + DX[dir]) + ',' + (y + DY[dir])); charges--; blasted++ }
    if (won()) throw new Stop;
  }
  const findDef = p => { for (const n of p) { if (n.type === 'func' || n.type === 'funcn') return n; for (const k of ['body', 'elseBody']) if (n[k]) { const r = findDef(n[k]); if (r) return r } } return null };
  const def = findDef(prog); let depth = 0;
  function run(p) { for (const n of p) {
    if (n.type === 'func' || n.type === 'funcn') {}
    else if (n.type === 'call' || n.type === 'calln') { if (!def || ++depth > 20) { fail = def ? 'stuck in a loop' : 'no function'; throw new Stop }
      if (n.type === 'calln') args.push(n.n === 'steps' ? v : n.n === 'item' ? (item || 0) : +n.n); run(def.body); if (n.type === 'calln') args.pop(); depth-- }
    else if (n.type === 'repeat') { for (let i = 0; i < n.n; i++) run(n.body) }
    else if (n.type === 'repeatvar') { const k = v; for (let i = 0; i < k; i++) run(n.body) }
    else if (n.type === 'repeatn') { const k = args.length ? args[args.length - 1] : 0; for (let i = 0; i < k; i++) run(n.body) }
    else if (n.type === 'repeatitem') { const k = item || 0; for (let i = 0; i < k; i++) run(n.body) }
    else if (n.type === 'listadd') list.push(n.n);
    else if (n.type === 'foreach') { const was = item; for (const it of [...list]) { tick(); item = it; run(n.body) } item = was }
    else if (n.type === 'set') v = n.n; else if (n.type === 'change') v = Math.max(0, v + n.d);
    else if (n.type === 'until') { while (!atFlag()) { tick(); run(n.body) } }
    else if (n.type === 'untilclear') { while (tanks.size) { tick(); run(n.body) } }
    else if (n.type === 'while') { while (cond(n.cond)) { tick(); run(n.body) } }
    else if (n.type === 'iftank') { if (ahead()) run(n.body) }
    else if (n.type === 'ifelse') run(cond(n.cond) ? n.body : (n.elseBody || []));
    else if (n.type === 'iflogic') { const a = cond(n.cond), b = cond(n.cond2); run((n.op === 'or' ? a || b : a && b) ? n.body : (n.elseBody || [])) }
    else act(n.type);
  } }
  try { run(prog) } catch (e) { if (!(e instanceof Stop)) throw e }
  return { x, y, dir, fail, won: !fail && won(), collected, left: gems.size, destroyed, tanksLeft: tanks.size, atFlag: atFlag(), steps: v, blasted, charges, hasKey, list: list.join(','), ran };
}

// ---------- helpers for page templates ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const board = (map, dir, cell, extra = '') => `<div class="board" data-map="${esc(map.join('|'))}" data-dir="${dir}"${cell ? ` data-cell="${cell}"` : ''}${extra}></div>`;
const lvl = (u, k) => { const l = ORDER.find(l => l.unit === u && l.level === CUR_LEVEL && l.k === k); if (!l) throw new Error(`no ${CUR_LEVEL} puzzle ${u}.${k}`); return l };
const solOf = l => KEY[l.n];
const HEAD = (title, css) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../../../favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap">
<link rel="stylesheet" href="../resources.css">
<link rel="stylesheet" href="../${css}">
<script async src="/analytics.js?v=1"></script>
</head>
${LVBODY()}
`;
const NOTATION = L => `<span><b>F</b> = move forward</span><span><b>L</b> = turn left</span><span><b>R</b> = turn right</span>${L.notation.includes('C') ? '<span><b>C</b> = collect crystal</span>' : ''}${L.notation.includes('X') ? '<span><b>X</b> = fire cannon</span>' : ''}${L.notation.includes('B') ? '<span><b>B</b> = blast wall ahead</span>' : ''}${L.legend.map(t => `<span><b>${esc(t[0])}</b> = ${esc(t[1])}</span>`).join('')}`;

// ---------- slides ----------
function slidesPage(L, u) {
  const S = [];
  const add = (kicker, title, body, note, cls = '') => S.push({ kicker, title, body, note, cls });
  S.push({ raw: `<section class="slide title-slide">
  <span class="label" style="font-size:22px">CyberTeaches Academy · Lesson ${u.n}${LV()}</span>
  <h1 style="margin:18px 0 22px">${L.titleHtml}</h1>
  <p style="font-size:32px;max-width:900px">${L.tagline}</p>
  <div class="foot"><span>cyberteaches.com/academy</span><span>Press → to start</span></div>
  <div class="note">${L.notes.title}</div>
</section>` });
  add('Today we will', 'Learning goals', `<ul class="big" style="font-weight:400;font-size:34px">${L.goals.map(g => `<li>${g}</li>`).join('')}</ul>`, 'Read the goals aloud. Students check them off with the exit ticket at the end.');
  add(`Warm-up · ${L.warmup.time}`, L.warmup.title, L.warmup.body, L.warmup.note);
  if (L.review) add('Quick review', L.review.title, L.review.body, L.review.note);
  L.concepts.forEach(c => add(c.kicker, c.title, c.body, c.note));
  L.together.forEach((t, i) => {
    const l = lvl(u.n, t.k), sol = t.sol || solOf(l), map = l.map;
    const cell = Math.max(48, Math.min(110, Math.floor(Math.min(560 / map[0].length, 440 / map.length))));
    add(`${i === 0 ? "Let's try together" : 'Think, pair, share'} · Puzzle ${u.n}.${t.k}`, l.title, `<div class="row">
      ${board(map, l.dir, cell + 'px')}
      <div class="grow"><p>${t.ask || esc(l.goal)}</p>
        <div class="prog reveal" style="font-size:${count(sol) > 6 ? 21 : 26}px">${blocks(sol)}</div>
        <p class="reveal" style="margin-top:16px"><span class="count">${count(sol)} blocks</span>${t.after ? ` <span class="muted">${t.after}</span>` : ''}</p></div></div>`,
      t.note + ' Press → to reveal the answer.');
  });
  add('When it doesn\'t work', 'Debugging tips', `<ul style="font-size:30px">${L.tips.map(t => `<li>${t}</li>`).join('')}</ul>`, L.notes.tips);
  add('Classwork · 12 minutes', 'Unplugged practice', `<div class="row"><div class="grow"><p>Use the worksheet. Write programs with letters:</p>
    <p class="code" style="font-size:28px;line-height:1.5">F = move forward &nbsp; L = turn left &nbsp; R = turn right${L.notation.includes('C') ? '<br>C = collect crystal' : ''}${L.notation.includes('X') ? '<br>X = fire cannon' : ''}${L.notation.includes('B') ? '<br>B = blast wall ahead' : ''}</p>
    ${L.legend.map(t => `<p class="code" style="font-size:26px;margin:0 0 6px">${esc(t[0])}</p>`).join('')}</div>
    <div class="box" style="width:400px"><p class="big" style="margin:0 0 8px">Parts</p><p style="margin:0">A. Trace the rover<br>B. Write the program<br>C. ${L.partC.title}<br>D. Design your own</p></div></div>`,
    `Hand out the Lesson ${u.n} classwork. Students can work in pairs. Part D is a challenge for early finishers. The answer key is on the last page.`);
  S.push({ raw: `<section class="slide title-slide">
  <span class="label" style="font-size:22px">Your turn</span>
  <h1 style="margin:18px 0 22px">Now <em>code</em> it!</h1>
  <p style="font-size:34px">Go to <b>cyberteaches.com/academy</b>, sign in, and solve puzzles <b>${u.n}.1 to ${u.n}.10</b>.</p>
  <p style="font-size:28px;opacity:.85">${L.codeTip}</p>
  <div class="note">${L.notes.code}</div>
</section>` });
  add('Exit ticket', 'Before you go', `<p>${L.exit.q}</p>${L.exit.show ? `<div class="box" style="display:inline-block">${L.exit.show}</div>` : ''}
    <p class="reveal" style="margin-top:20px">${L.exit.a}</p>`, 'Collect answers on sticky notes or in your LMS. Reveal the answer with → after students have written theirs.');
  const html = S.map(s => s.raw || `<section class="slide ${s.cls}">
  <span class="label kicker">${s.kicker}</span>
  <h2>${s.title}</h2>
  ${s.body}
  <div class="note">${s.note}</div>
</section>`).join('\n\n');
  return { html: HEAD(`Lesson ${u.n} Slides · ${u.title}${LV()}`, 'slides.css') + `<div class="deck" id="deck">\n${html}\n</div>
<div class="notes" id="notes"><b>Teacher notes</b><span id="noteText"></span></div>
<div class="bar"><button id="prev" aria-label="Previous slide">←</button><span id="num" style="color:#fff;font:700 14px var(--f-body);align-self:center;min-width:52px;text-align:center"></span><button id="next" aria-label="Next slide">→</button><button id="nBtn" title="Teacher notes (N)">Notes</button><button id="fBtn" title="Full screen (F)">Full screen</button></div>
<script src="../resources.js"></script>
<script src="../slides.js"></script>
</body></html>
`, count: S.length, slides: S };
}

// ---------- classwork ----------
function check(cond, msg) { if (!cond) throw new Error(msg) }
function classworkPage(L, u) {
  let q = 0; const keyA = [], keyB = [];
  const partA = L.trace.map(t => {
    q++; const r = simulate(t.map, t.dir, t.prog, { charges: t.charges, keepTanks: t.keepTanks });
    check(!r.fail === !t.expectFail && (!t.expect || Object.entries(t.expect).every(([k, v]) => r[k] === v)),
      `Lesson ${u.n} trace ${q}: simulator says ${JSON.stringify(r)}, expected ${JSON.stringify(t.expect)} fail=${!!t.expectFail}`);
    keyA.push(`<p><b>${q}.</b> <span class="answer">${t.answer}</span>${t.why ? ' ' + t.why : ''}</p>`);
    return `<div class="q"><span class="num">${q}</span><div class="task">
    ${board(t.map, t.dir)}
    <div class="lines"><p style="margin:0 0 6px">Program: <span class="code">${esc(txt(t.prog))}</span></p>
      <p style="margin:0">${t.q}</p><div class="ln"></div>${t.lines === 1 ? '' : '<div class="ln"></div>'}</div>
  </div></div>`;
  }).join('\n');
  const partB = L.write.map(w => {
    q++; const map = w.map || lvl(u.n, w.k).map, dir = w.dir != null ? w.dir : lvl(u.n, w.k).dir, sol = w.sol || solOf(lvl(u.n, w.k));
    const wl = w.map ? w : lvl(u.n, w.k), r = simulate(map, dir, sol, { charges: wl.charges, keepTanks: wl.keepTanks }); check(r.won, `Lesson ${u.n} write ${q}: answer does not solve the map ${JSON.stringify(r)}`);
    keyB.push(`<p><b>${q}.</b> <span class="answer code">${esc(txt(sol))}</span> · ${count(sol)} blocks${w.alt ? ` <span style="color:var(--muted)">${w.alt}</span>` : ''}</p>`);
    return `<div class="q"><span class="num">${q}</span><div class="task">
    ${board(map, dir)}
    <div class="lines"><p style="margin:0 0 6px">${w.q}</p><div class="ln"></div><div class="ln"></div><p style="margin:6px 0 0">How many blocks? ______${w.goal ? ` (goal: ${count(sol)})` : ''}</p></div>
  </div></div>`;
  }).join('\n');
  const rowsC = L.partC.rows.map(r => { q++; return { q, ...r } });
  rowsC.forEach(r => { if (r.check) { const s = simulate(r.check.map, r.check.dir, r.check.prog, r.check); check(s.won, `Lesson ${u.n} part C ${r.q}: answer does not solve ${JSON.stringify(s)}`) } });
  const page1 = `<section class="page">
  <div class="head">
    <div><span class="label">CyberTeaches Academy · Lesson ${u.n} classwork${LV()}</span><h1>${esc(u.title)}</h1></div>
    <div class="name">Name<div></div>Date<div></div></div>
  </div>
  <div class="key-ref">${NOTATION(L)}</div>
  <h2>Part A · Trace the rover <span class="pts">Follow the program one block at a time.</span></h2>
  <p class="instr">${L.traceInstr || "Draw the rover's path with a pencil."}</p>
  ${partA}
  <h2>Part B · Write the program <span class="pts">${L.writePts || 'Use the letters above.'}</span></h2>
  <p class="instr">${L.writeInstr}</p>
  ${partB}
</section>`;
  const page2 = `<section class="page">
  <h2 style="margin-top:0">Part C · ${L.partC.title} <span class="pts">${L.partC.pts}</span></h2>
  <p class="instr">${L.partC.instr}</p>
  <table class="pat">
    <thead><tr><th style="width:4%">#</th><th style="width:46%">${L.partC.colA}</th><th>${L.partC.colB}</th>${L.partC.colC ? `<th style="width:15%">${L.partC.colC}</th>` : ''}</tr></thead>
    <tbody>
${rowsC.map(r => `      <tr><td>${r.q}</td><td>${r.a}</td><td class="blank"></td>${L.partC.colC ? `<td>${r.c || ''}</td>` : ''}</tr>`).join('\n')}
    </tbody>
  </table>
  <h2>Part D · Design your own <span class="pts">Challenge</span></h2>
  <p class="instr">${L.design}</p>
  <div class="task">
    <div class="board blank" data-map="........|........|........|........|........" data-cell="40px"></div>
    <div class="lines"><p style="margin:0 0 6px">My program:</p><div class="ln"></div><div class="ln"></div><div class="ln"></div>
      <p style="margin:8px 0 0">Blocks: ______ &nbsp; Partner checked: ______</p></div>
  </div>
  <h2>Reflect</h2>
  <p class="instr" style="margin-bottom:4px">${L.reflect.q}</p>
  <div class="ln"></div><div class="ln"></div>
</section>`;
  // Part E: language practice for English learners (word bank, pictures, sentence frames)
  const V = L.vocab.slice(0, 5), order = [2, 4, 0, 3, 1].filter(i => i < V.length);
  const letters = 'abcdefgh';
  const choices = L.ell.choices.map(c => { q++; return { q, ...c } });
  const frames = L.ell.frames.map(f => { q++; return { q, f } });
  const bank = [...new Set(frames.flatMap(x => x.f[1].split(' / ')))].sort();
  const page3 = `<section class="page">
  <h2 style="margin-top:0">Part E · Words and pictures <span class="pts">Language practice</span></h2>
  <p class="instr">Draw a line from each word to its meaning.</p>
  <div class="match">
    <ol class="mw">${V.map(v => `<li><b>${v[0]}</b> <span class="es" lang="es">(${v[2]})</span></li>`).join('')}</ol>
    <ol class="mm" type="a">${order.map(i => `<li>${V[i][1]}</li>`).join('')}</ol>
  </div>
  <p class="instr" style="margin-top:14px">Circle the best answer.</p>
  ${choices.map(c => `<div class="mc"><p><b>${c.q}.</b> ${c.q2 || c.text}</p><div class="opts">${c.opts.map((o, i) => `<span><b>${letters[i]})</b> ${o}</span>`).join('')}</div></div>`).join('\n  ')}
  <p class="instr" style="margin-top:14px">Finish each sentence. Use the word bank.</p>
  <div class="bank"><b>Word bank:</b> ${bank.map(w => `<span>${w}</span>`).join('')}</div>
  ${frames.map(f => `<p class="frame"><b>${f.q}.</b> ${f.f[0].replace(/____/g, '<span class="gap"></span>')}</p>`).join('\n  ')}
</section>`;
  const keyE = `<h2>Part E</h2>
  <p><b>Matching:</b> ${V.map((v, i) => `${i + 1}–${letters[order.indexOf(i)]}`).join(', ')}</p>
  ${choices.map(c => `<p><b>${c.q}.</b> <span class="answer">${letters[c.a]}) ${c.opts[c.a].replace(/<[^>]+>/g, '')}</span></p>`).join('\n  ')}
  ${frames.map(f => `<p><b>${f.q}.</b> <span class="answer">${f.f[1]}</span></p>`).join('\n  ')}`;
  const key = `<section class="page key">
  <div class="head">
    <div><span class="label">Lesson ${u.n} classwork${LV()}</span><h1>Answer key</h1></div>
    <span class="teacher-tag">Teacher only</span>
  </div>
  <h2 style="margin-top:0">Lesson timing (50 minutes)</h2>
  <div class="plan">${procedure(L, u).map(p => `<b>${p.time}</b><span>${p.stage}: ${p.short}</span>`).join('')}</div>
  <h2>Part A</h2>
  ${keyA.join('\n  ')}
  <h2>Part B</h2>
  ${keyB.join('\n  ')}
  <h2>Part C</h2>
  <table class="pat">
    <thead><tr><th>#</th><th>Answer</th></tr></thead>
    <tbody>
${rowsC.map(r => `      <tr><td>${r.q}</td><td class="answer">${r.key}</td></tr>`).join('\n')}
    </tbody>
  </table>
  ${keyE}
  <h2>Part D and Reflect</h2>
  <p>Answers vary. Look for a correct start direction, a program a partner can follow, and ${L.reflect.look}. Reflection: ${L.reflect.key}</p>
  <h2>Exit ticket</h2>
  <p>${L.exit.a}</p>
</section>`;
  return HEAD(`Lesson ${u.n} Classwork · ${u.title}${LV()}`, 'classwork.css') + `<div class="toolbar">
  <a class="btn" href="../">← All lessons</a><span class="label">Teacher resources · Lesson ${u.n}${LV()}</span><span class="spacer"></span>
  <a class="btn" href="slides.html">Slides</a><a class="btn" href="lesson-plan.html">Lesson plan</a>
  <a class="btn" href="classwork-digital.docx" download title="Student-only version to type in. Upload to Google Drive and assign in Google Classroom with Make a copy for each student.">Google Classroom (digital)</a>
  <button class="btn" id="pKeyDoc" title="Answer key for the Google Classroom copy: the same Word document with every answer filled in. Approved teachers only.">Answer key (Word)</button>
  <button class="btn" id="pStudents">Print student pages</button>
  <button class="btn primary" id="pAll">Print with answer key</button>
</div>

${page1}

${page2}

${page3}

${key}

<script src="../resources.js"></script>
<script src="../key-lock.js"></script>
<script>
// The answer key page and the Word answer key are encrypted (answer-key.enc.json); KeyLock opens them for approved teachers.
const keyName=location.pathname.replace(/.*\\/lesson-(\\d+)\\/(?:(easy|medium)\\/)?[^/]*$/,(m,n,l)=>'lesson-'+n+'-'+(l||'hard')+'-answer-key.docx');
document.getElementById('pKeyDoc').onclick=e=>KeyLock.run(e.target,()=>KeyLock.download('./',keyName));
document.getElementById('pAll').onclick=e=>KeyLock.run(e.target,async()=>{ const slot=document.getElementById('key-slot'); if(slot) slot.outerHTML=await KeyLock.html('./'); document.body.classList.remove('no-key'); print() });
document.getElementById('pStudents').onclick=()=>{ document.body.classList.add('no-key'); print(); setTimeout(()=>document.body.classList.remove('no-key'),500) };
</script>
</body></html>
`;
}

// ---------- lesson plan ----------
let SLIDE_IDX = null;
function procedure(L, u) {
  const s = SLIDE_IDX; // slide numbers from the built deck
  return [
    { time: '5 min', stage: 'Warm-up', sub: L.warmup.title, slides: `Slide ${s.warm}`, short: `${L.warmup.title} (slide ${s.warm})`, text: L.plan.warmup },
    { time: '10 min', stage: 'Direct instruction', sub: '', slides: `Slides ${s.instrFrom} to ${s.instrTo}`, short: `slides ${s.instrFrom} to ${s.instrTo}`, text: L.plan.direct },
    { time: '5 min', stage: 'Guided practice', sub: 'Think, pair, share', slides: `Slides ${s.guidedFrom} to ${s.guidedTo}`, short: `think, pair, share and debugging tips (slides ${s.guidedFrom} to ${s.guidedTo})`, text: L.plan.guided },
    { time: '12 min', stage: 'Unplugged practice', sub: 'Classwork', slides: `Slide ${s.classwork}`, short: 'this classwork, in pairs. Part D for early finishers', text: L.plan.classwork },
    { time: '15 min', stage: 'Independent practice', sub: 'Code', slides: `Slide ${s.code}`, short: `code puzzles ${u.n}.1 to ${u.n}.10 at cyberteaches.com/academy`, text: L.plan.code },
    { time: '3 min', stage: 'Closure', sub: 'Exit ticket', slides: `Slide ${s.exit}`, short: 'exit ticket (last slide)', text: L.plan.closure },
  ];
}
function planPage(L, u) {
  const next = UNITS.find(x => x.n === u.n + 1);
  const P = L.plan;
  return HEAD(`Lesson ${u.n} Lesson Plan · ${u.title}${LV()}`, 'plan.css') + `<div class="toolbar">
  <a class="btn" href="../">← All lessons</a><span class="label">Teacher resources · Lesson ${u.n}${LV()}</span><span class="spacer"></span>
  <a class="btn" href="slides.html">Slides</a><a class="btn" href="classwork.html">Classwork</a>
  <button class="btn primary" onclick="print()">Print lesson plan</button>
</div>

<article class="page">
  <header class="head">
    <div><span class="label">CyberTeaches Academy · Block coding · Grades 6 to 12${LV()}</span><h1>Lesson ${u.n}: ${esc(u.title)}</h1></div>
    <div class="meta"><b>Time</b> 50 minutes<br><b>Unit</b> ${L.unitName}<br><b>Puzzles</b> ${u.n}.1 to ${u.n}.10</div>
  </header>

  <section class="cols">
    <div>
      <h2>Overview</h2>
      ${u.learn ? `<p><b>Today students learn:</b> ${u.learn}</p>\n      ` : ''}<p>${P.overview}</p>
      <h2>Learning objectives</h2>
      <p class="muted">Students will be able to:</p>
      <ol>
${P.objectives.map(o => `        <li>${o}</li>`).join('\n')}
      </ol>
    </div>
    <div>
      <h2>Computer science standards</h2>
      <p class="muted" style="margin-bottom:6px">CSTA K-12 Computer Science Standards (2017)</p>
      <ul class="std">
${P.standards.map(c => `        <li><b>${c}</b> ${STANDARDS[c]}</li>`).join('\n')}
      </ul>
      <h2>California CTE standards</h2>
      <p class="muted" style="margin-bottom:6px">California CTE Model Curriculum Standards, Information and Communication Technologies (ICT) sector: anchor standards and the Software and Systems Development pathway (C). Short summaries; see the CDE standards for full wording.</p>
      <ul class="std">
${CTE[cteType(u.n)].map(c => `        <li><b>ICT ${c}</b> ${CTE_TEXT[c]}</li>`).join('\n')}
      </ul>
      <h2>English language development standards</h2>
      <p class="muted" style="margin-bottom:6px">WIDA ELD Standards Framework (2020), grades 6 to 8 band; the matching 9 to 12 standards apply in high school</p>
      <ul class="std">
${L.ell.eld.map(([c, t]) => `        <li><b>${c}</b> ${t}</li>`).join('\n')}
      </ul>
    </div>
  </section>

  <h2>Vocabulary</h2>
  <table class="voc">
    <thead><tr><th>Word</th><th>Student-friendly meaning</th><th>Spanish</th></tr></thead>
    <tbody>
${L.vocab.map(([w, m, es]) => `      <tr><td><b>${w}</b></td><td>${m}</td><td lang="es">${es}</td></tr>`).join('\n')}
    </tbody>
  </table>

  <section class="cols">
    <div>
      <h2>Materials</h2>
      <ul>
        <li>Projector and the <a href="slides.html">Lesson ${u.n} slides</a></li>
        <li>Printed <a href="classwork.html">Lesson ${u.n} classwork</a>, one per student (answer key for the teacher)</li>
        <li>Student devices with a web browser: cyberteaches.com/academy</li>
        <li>A class on the Teacher Dashboard, with student logins or Google sign-in</li>
      </ul>
    </div>
    <div>
      <h2>Before class</h2>
      <ul>
        <li>Try puzzles ${u.n}.1 to ${u.n}.10 yourself (the answer key is on the Teacher Dashboard).</li>
${P.before.map(b => `        <li>${b}</li>`).join('\n')}
      </ul>
    </div>
  </section>

  <h2>Lesson procedure</h2>
  <table class="proc">
    <thead><tr><th style="width:15%">Time</th><th style="width:22%">Stage</th><th>Teacher and student activity</th></tr></thead>
    <tbody>
${procedure(L, u).map(p => `      <tr><td>${p.time}</td><td><b>${p.stage}</b><br>${p.sub ? p.sub + ' ' : ''}<span class="sl">${p.slides}</span></td><td>${p.text}</td></tr>`).join('\n')}
    </tbody>
  </table>

  <section class="cols">
    <div>
      <h2>Assessment</h2>
      <ul>
        <li><b>Formative:</b> classwork Parts A to C, observation during coding, and the exit ticket.</li>
        <li><b>Progress:</b> the Teacher Dashboard shows stars per puzzle and a Lesson ${u.n} score out of 100 (3 stars = 100, 2 stars = 90, 1 star = 80 per puzzle).</li>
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
        <li><b>Accessibility:</b> blocks can be added by tapping or by dragging, and moved with the ▲▼ buttons.</li>
      </ul>
      <h2>Supports for English learners</h2>
      <ul>
        <li><b>Visuals:</b> post the block pictures and vocabulary on a word wall; point to blocks while you say them.</li>
        <li><b>Gestures:</b> students stand and turn left or right with the rover before coding turns.</li>
        <li><b>Partners:</b> pair students to read programs aloud; first-language talk is welcome.</li>
        <li><b>Sentence frames:</b> ${L.ell.frames.map(f => `“${f[0].replace(/____/g, '___')}”`).join(' ')}</li>
        <li><b>Classwork Part E</b> uses a word bank, pictures and fill-in sentences.</li>
      </ul>
      <h2>Connections</h2>
      <ul>
${P.connections.map(c => `        <li>${c}</li>`).join('\n')}
      </ul>
      <h2>Next lesson</h2>
      <p>${next ? `Lesson ${next.n}, ${esc(next.title)}: ${P.next}` : P.next}</p>
    </div>
  </section>
  <footer class="pfoot">CyberTeaches Academy · cyberteaches.com/academy · Free to use and adapt for your classes.</footer>
</article>
</body></html>
`;
}
// California CTE Model Curriculum Standards, ICT sector (anchor standards + Software and Systems Development pathway C).
// Short summaries in our own words; the codes match the CDE document. Lessons 1-6 loops, 7-10 tank, 11-13 if/else, 14-16 variables, 17-19 functions.
// Lessons 20-22 logic, 23-25 functions with inputs, 26-28 lists.
const cteType = n => n <= 6 ? 'repeat' : n <= 10 ? 'tank' : n <= 13 ? 'ifelse' : n <= 16 ? 'variable' : n <= 19 ? 'function' : n <= 22 ? 'logic' : n <= 25 ? 'function' : 'list';
const CTE = { repeat: ['5.8', '5.9', 'C4.9', 'C5.6'], tank: ['5.7', '5.8', 'C4.9', 'C9.1'], ifelse: ['5.2', '5.12', 'C4.9', 'C5.4'], variable: ['5.8', '5.10', 'C4.4', 'C4.9'], function: ['5.9', '5.10', 'C4.9', 'C5.6'],
  logic: ['5.2', '5.12', 'C4.9', 'C5.6'], list: ['5.8', 'C4.4', 'C4.9', 'C5.6'] };
const CTE_TEXT = {
  '5.2': 'Solve predictable and unpredictable problems using inductive and deductive reasoning.',
  '5.7': 'Use iterative and recursive problem-solving techniques.',
  '5.8': 'Create and use algorithms to solve problems.',
  '5.9': 'Break large problems into smaller parts (decomposition).',
  '5.10': 'Use multiple layers of abstraction.',
  '5.12': 'Use Boolean logic to make decisions.',
  'C4.4': 'Use data types and how data is encoded.',
  'C4.9': 'Use control structures, functions and variables in programs.',
  'C5.4': 'Test software and projects.',
  'C5.6': 'Debug programs as part of quality assurance.',
  'C9.1': 'Develop software for devices such as robots.'
};
const STANDARDS = {
  '2-AP-10': 'Use flowcharts and/or pseudocode to address complex problems as algorithms.',
  '2-AP-11': 'Create clearly named variables that represent different data types and perform operations on their values.',
  '2-AP-12': 'Design and iteratively develop programs that combine control structures, including nested loops and compound conditionals.',
  '2-AP-13': 'Decompose problems and subproblems into parts to facilitate the design, implementation, and review of programs.',
  '2-AP-14': 'Create procedures with parameters to organize code and make it easier to reuse.',
  '2-AP-17': 'Systematically test and refine programs using a range of test cases.',
  '2-AP-19': 'Document programs in order to make them easier to follow, test, and debug.',
};

// ---------- build ----------
const only = process.argv[2] ? +process.argv[2] : null;
// Pages in a level folder (lesson-N/easy/, lesson-N/medium/) link one folder further up to the shared css, js and the lessons index.
const deeper = html => html.replace(/(href|src)="\.\.\//g, '$1="../../');
for (const L0 of LESSONS) for (const level of ['hard', 'easy', 'medium']) {
  if (only && L0.n !== only) continue;
  CUR_LEVEL = level;
  const L = level === 'hard' ? L0 : withLevel(L0, OVERRIDES[level][L0.n]);
  if (level !== 'hard' && !OVERRIDES[level][L0.n]) continue;
  const u = UNITS.find(x => x.n === L.n);
  const sl = L.handSlides ? null : slidesPage(L, u);
  // slide numbers: 1 title, 2 goals, 3 warm-up, then review/concepts, then together puzzles, tips, classwork, code, exit
  const nConcept = (L.review ? 1 : 0) + (L.concepts || []).length;
  SLIDE_IDX = L.handSlides || { warm: 3, instrFrom: 4, instrTo: 3 + nConcept, guidedFrom: 4 + nConcept, guidedTo: 3 + nConcept + L.together.length,
    classwork: sl.count - 2, code: sl.count - 1, exit: sl.count };
  const base = path.join(ROOT, 'academy/resources/lesson-' + L.n), dir = level === 'hard' ? base : path.join(base, level); fs.mkdirSync(dir, { recursive: true });
  const fix = level === 'hard' ? (x => x) : deeper;
  if (sl) fs.writeFileSync(path.join(dir, 'slides.html'), fix(sl.html));
  else if (level !== 'hard') fs.writeFileSync(path.join(dir, 'slides.html'), deeper(fs.readFileSync(path.join(base, 'slides.html'), 'utf8')).replace(/<body[^>]*>\s*(?:<div class="lvlrib">.*?<\/div>\s*)?/s, LVBODY()));   // hand-made deck, shared by every level (its own ribbon is replaced)
  fs.writeFileSync(path.join(dir, 'classwork.html'), fix(classworkPage(L, u)));
  fs.writeFileSync(path.join(dir, 'lesson-plan.html'), fix(planPage(L, u)));
  console.log('Lesson', L.n, level, 'built:', sl ? sl.count : 'hand-made', 'slides');
}
module.exports = { simulate, txt, count };
