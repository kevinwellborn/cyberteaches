// Builds assets/ai/rover.json and assets/ai/python.json: what the AI hint coach needs to know about each puzzle
// (tool "hint" in functions/learn.js). The browser sends only the puzzle id, the student's program and the last
// message; the puzzle itself is looked up here, so the hint coach can't be used for anything else.
//   node tools/ai/build-puzzles.js           write both files
//   node tools/ai/build-puzzles.js --check   exit 1 if either is out of date (run after changing or adding puzzles)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function rover() {
  const ctx = {window: {}, document: {documentElement: {dataset: {}, style: {setProperty() {}}}}, console};
  vm.createContext(ctx);
  vm.runInContext(read('academy/course.js') + '\n;this.__out = {LEVELS, UNITS};', ctx);
  const page = read('academy/index.html');
  const blocks = vm.runInNewContext('(' + /const BLOCKS = (\{[\s\S]*?\n\});/.exec(page)[1] + ')');
  const {LEVELS, UNITS} = ctx.__out, out = {};
  for (const l of LEVELS) {
    if (l.drive) continue;   // drive puzzles are played with the keyboard, not a program
    const u = UNITS.find(x => x.n === l.unit) || {};
    out[l.n] = {lesson: `Lesson ${l.unit}: ${u.title || ''}`.trim(), title: l.title, level: l.level, goal: l.goal, map: l.map,
      dir: ['up', 'right', 'down', 'left'][l.dir || 0], blocks: (l.blocks || []).map(b => (blocks[b] || {}).label || b),
      goalBlocks: l.ideal, maxBlocks: l.maxBlocks || null, charges: l.charges || null, hint: l.hint};
  }
  return out;
}

function python() {
  const ctx = {window: {}, console};
  vm.createContext(ctx);
  vm.runInContext(read('academy/python/levels.js'), ctx);
  const W = ctx.window, out = {};
  for (const l of W.PQ_LEVELS) {
    if (l.duel || !l.id) continue;
    const ls = W.PQ_LESSONS.find(x => x.n === l.lesson) || {};
    out[l.id] = {lesson: `${ls.title || ''}: ${ls.topic || ''}`, intro: ls.intro || '', name: l.name, goal: l.goal, tip: l.tip || '',
      map: l.map || (l.variants || [])[0] || null, changes: !!(l.variants && l.variants.length > 1), par: l.par,
      bag: l.bag || null, hearts: l.hearts || null, guardStrength: l.hp || null, start: l.start || ''};
  }
  return out;
}

const files = {'assets/ai/rover.json': rover(), 'assets/ai/python.json': python()};
let stale = false;
for (const [f, d] of Object.entries(files)) {
  const json = JSON.stringify(d) + '\n', p = path.join(ROOT, f);
  if (process.argv.includes('--check')) { if ((fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '') !== json) { console.error(f + ' is out of date: run node tools/ai/build-puzzles.js'); stale = true } }
  else { fs.writeFileSync(p, json); console.log(`wrote ${f}: ${Object.keys(d).length} puzzles, ${(json.length / 1024).toFixed(0)} KB`) }
}
if (stale) process.exit(1); else if (process.argv.includes('--check')) console.log('puzzle files are up to date');
