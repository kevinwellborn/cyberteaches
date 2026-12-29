// Python Quest Family Edition: the level templates for every lesson (used by tools/family/python-gen.js).
// Each template makes one level for (tier t: 0 Starter, 1 Explorer, 2 Expert; k: level 1..10) from the seeded random.
// It returns the map(s), the text and the reference program; mk() checks it in the real game.
'use strict';
const fs = require('fs'), path = require('path');
const G = require('./python-gen.js');
const {col, flat, walk, lines, indent, code, render, takeItems, check, damage, countingWins, rescue, lvName, plural} = G;
const ri = (a, b) => G.ri(a, b), pick = a => G.pick(a), chance = p => G.chance(p), shuffle = a => G.shuffle(a);
const TIERS = ['easy', 'medium', 'hard'];

// ---------- parts of a temple (columns after the start) ----------
const START = () => [col(1, 'S')];
const DOOR = r => r ? [col(1, 'D'), col(1, 'c'), col()] : [col(1, 'D'), col()];
const P = {
  run: n => flat(n), pit: () => [col(0), col()], spikes: () => [col(1, '^'), col()], wall: () => [col(2), col()], tall: () => [col(3), col()],
  item: ch => [col(1, ch)], gate: () => [col(1, '|')], G: () => [col(1, 'G')], W: () => [col(1, 'W')], Y: () => [col(1, 'Y')],
  crack: () => [col(1, '%', '#')], onWall: ch => [col(2, ch), col()],
  gem: () => [col(1, '*')], key: () => [col(1, 'k')], potion: () => [col(1, 'p')], chest: () => [col(1, 'T')],
};
const gap = (a, b) => flat(ri(a, b));
const cat = parts => parts.flat();

// Blocks: {parts: [...]} runs in order, {pat: [...], n} is the same parts n times (a for loop in the reference).
function build(blocks, r){
  const cols = START(), seg = [];
  blocks.forEach(b => {
    if(b.pat){ const from = cols.length - 1, ends = []; for(let i = 0; i < b.n; i++){ cols.push(...JSON.parse(JSON.stringify(cat(b.pat)))); ends.push(cols.length - 1) } seg.push({loop: true, n: b.n, from, ends}) }
    else { const from = cols.length - 1; cols.push(...cat(b.parts || [])); seg.push({from, to: cols.length - 1}) }
  });
  const last = cols.length - 1; cols.push(...DOOR(r));
  return {cols, seg, last};
}
// The reference program for those blocks (loops become for i in range(n):).
function blockRef(b, opt = {}){
  const out = [], o = {hp: opt.hp, foes: opt.foes, shield: opt.shield, sword: opt.sword, item: opt.item || takeItems(opt.gadgets)};
  let foe = 0;
  const countFoes = (from, to) => b.cols.slice(from + 1, to + 1).filter(c => c.o === 'W' || c.o === 'Y').length;
  b.seg.forEach(s => {
    if(s.loop){
      const body = walk(b.cols, {...o, from: s.from, to: s.ends[0], foeStart: foe});
      for(let i = 1; i < s.n; i++){ const again = walk(b.cols, {...o, from: s.ends[i - 1], to: s.ends[i], foeStart: foe + i * countFoes(s.from, s.ends[0])}); if(JSON.stringify(again) !== JSON.stringify(body)) throw new Error('loop body differs') }
      out.push(`for i in range(${s.n}):`, ...indent(lines(body)));
      foe += s.n * countFoes(s.from, s.ends[0]);
    } else if(s.to > s.from){ out.push(...lines(walk(b.cols, {...o, from: s.from, to: s.to, foeStart: foe}))); foe += countFoes(s.from, s.to) }
  });
  out.push(...lines(walk(b.cols, {...o, from: b.last, foeStart: foe})));
  return mergeRuns(out);
}

// hero.run(2) then hero.run(3) on the same level of indent becomes hero.run(5).
function mergeRuns(ls){
  const out = [];
  ls.forEach(l => { const m = /^(\s*)hero\.run\((\d+)\)$/.exec(l), p = out.length && /^(\s*)hero\.run\((\d+)\)$/.exec(out[out.length - 1]);
    if(m && p && m[1] === p[1] && !/^\s*for /.test(out[out.length - 2] || '') ) out[out.length - 1] = m[1] + 'hero.run(' + (+m[2] + +p[2]) + ')'; else out.push(l) });
  return out;
}
// ---------- making and checking one level ----------
const THEME = {1: 'jungle', 21: 'jungle', 31: 'jungle', 2: 'jungle', 22: 'river', 3: 'jungle', 23: 'lava', 32: 'river', 33: 'river', 34: 'jungle',
  4: 'jungle', 24: 'river', 35: 'river', 5: 'lava', 25: 'lava', 36: 'flood', 37: 'sky', 38: 'mine', 39: 'mine', 6: 'sea', 26: 'sea', 40: 'sea'};
// spec: {map | cols, ref, name, goal, tip, start, variants:[{map|cols, ...}], hearts, ...level fields}
function mk(L, t, k, spec){
  const {cols, ref, name, goal, tip, start, variants, slack, fixedHearts, nameHint, ...extra} = spec;
  const theme = extra.theme || THEME[L];
  const map = spec.map || render(cols);
  const level = {id: L + '-' + k, lesson: L, k, num: k, name: name || lvName(theme, nameHint), par: 0, goal, tip, start: start || '', map, theme, ...extra};
  delete level.map; level.map = map;
  if(variants && variants.length) level.variants = variants.map(v => { if(Array.isArray(v)) return v; const {cols: vc, ...rest} = v; return vc ? {map: render(vc), ...rest} : rest });
  if(level.theme === 'jungle') delete level.theme;
  if(map.some(r => r.length > 24)) throw new Error('too wide');
  if(!fixedHearts){
    const d = damage(level, ref);
    if(d > 0) level.hearts = Math.min(9, Math.max(level.hearts || 3, d + 1 + (slack != null ? slack : t === 0 ? 1 : 0)));
  }
  const bad = check(level, ref);
  if(bad.length) throw new Error('reference fails: ' + bad[0] + '\n' + ref);
  if(level.variants && !spec.allowCounting && countingWins(level)) throw new Error('counting wins');
  if(spec.mustFail){ const r = check(level, spec.mustFail); if(!r.length) throw new Error('the buggy start wins') }
  level.par = PyRun.countLines(ref);
  delete level.allowCounting; delete level.mustFail;
  return {level, ref};
}
// For loops whose count depends on the version: the smallest n that wins every version.
function searchN(level0, mk){ for(let n = 1; n <= 40; n++){ const ref = mk(n); if(!check(level0, ref).length) return {n, ref} } throw new Error('no n works') }
function verLevel(map, variants, extra){ return {map, variants: variants.map(v => Array.isArray(v) ? v : v.map ? v : v), ...extra} }

const T = (t, a, b, c) => [a, b, c][t];
const R = list => rescue(list);

module.exports = {mergeRuns, START, DOOR, P, gap, cat, build, blockRef, mk, searchN, T, R, TIERS, ri, pick, chance, shuffle, col, flat, walk, lines, indent, code, render, takeItems, check, plural};

// ---------- main ----------
module.exports.main = function(){
  const LESSONS = require('./python-lessons.js');
  const out = {easy: [], medium: [], hard: []}, refs = {easy: {}, medium: {}, hard: {}};
  const only = process.argv.find(a => /^--lesson=/.test(a)), onlyN = only ? +only.split('=')[1] : null;
  const order = PQ_LESSONS.map(l => l.n);
  let problems = 0;
  for(const n of order){
    if(onlyN && n !== onlyN) continue;
    const gen = LESSONS[n]; if(!gen){ console.error('no templates for lesson ' + n); problems++; continue }
    for(let t = 0; t < 3; t++){
      for(let k = 1; k <= 10; k++){
        let made = null, last = '';
        for(let attempt = 0; attempt < 400 && !made; attempt++){
          G.setRng(((n * 131 + t) * 977 + k) * 7919 + attempt * 104729);
          try { made = gen(t, k) } catch(e){ last = e.message }
        }
        if(!made){ console.error(`lesson ${n} ${TIERS[t]} level ${k}: ${last}`); problems++; continue }
        out[TIERS[t]].push(made.level); refs[TIERS[t]][made.level.id] = made.ref;
      }
    }
  }
  const total = out.easy.length + out.medium.length + out.hard.length;
  console.log(total + ' levels' + (problems ? ', ' + problems + ' problems' : ''));
  if(problems) process.exit(1);
  if(process.argv.includes('--check') || onlyN){ if(onlyN && process.argv.includes('--show')) console.log(JSON.stringify({out, refs})); return }
  const file = path.join(__dirname, '..', '..', 'academy/family/python/levels.js');
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, require('./python-out.js')(out));
  const keys = path.join(__dirname, 'keys'); fs.mkdirSync(keys, {recursive: true});
  fs.writeFileSync(path.join(keys, 'python-family-solutions.json'), JSON.stringify(refs, null, 1));
  console.log('wrote academy/family/python/levels.js and tools/family/keys/python-family-solutions.json');
};
