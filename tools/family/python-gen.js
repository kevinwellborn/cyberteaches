// Python Quest Family Edition level generator.
// Makes NEW levels (not the classroom ones) for all 21 Python Quest lessons x 3 levels (Starter / Explorer / Expert) x 10.
// Every level is built from a reference Python program, and the real game engine (academy/python/game.js + pyrun.js)
// runs that program on every version of the level to prove it wins. par (lines for 3 stars) = the reference's line count.
// Levels that change every Run (variants) are also checked against the "just count the squares" program: it must fail,
// so the lesson's idea (if, while, variables...) is really needed.
//   node tools/family/python-gen.js          writes academy/family/python/levels.js (+ reference programs in git-ignored tools/family/keys/)
//   node tools/family/python-gen.js --check  only verifies (exit 1 on any problem)
// The output is deterministic (seeded), so re-running gives the same levels unless a template changes.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), PY = path.join(ROOT, 'academy/python');
global.window = global; global.performance = global.performance || {now: () => 0}; global.requestAnimationFrame = () => {};
global.PyRun = require(path.join(PY, 'pyrun.js')); require(path.join(PY, 'levels.js')); require(path.join(PY, 'game.js'));

// ---------- seeded random ----------
function rng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296 } }
let R = rng(1);
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = a => a[Math.floor(R() * a.length)];
const chance = p => R() < p;
const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));

// ---------- the world as columns ----------
// A column: h = ground height (0 = a pit), o = what stands on the ground (S D c * k | G W Y ^ p T w h x r % ? $ b l V A K),
// u = what is right above that (for example '#' over a cracked block so it can't be climbed). Maps are side views.
const col = (h = 1, o = '.', u = '.') => ({h, o, u});
const flat = n => Array.from({length: n}, () => col());
function render(cols){
  const H = Math.max(4, Math.max(...cols.map(c => c.h)) + 2);
  const rows = Array.from({length: H}, () => '');
  cols.forEach(c => {
    for(let y = 0; y < H; y++){
      const fromBottom = H - 1 - y;   // 0 = bottom row
      let ch = '.';
      if(fromBottom < c.h) ch = '#';
      else if(fromBottom === Math.max(c.h, 1)) ch = c.o || '.';
      else if(fromBottom === Math.max(c.h, 1) + 1) ch = c.u || '.';
      rows[y] += ch;
    }
  });
  return rows;
}

// ---------- reference programs ----------
// Actions: 'run' 'jump' 'climb' 'take' 'drink' 'attack' 'turn' 'mine' 'wheel' 'pump' 'hammer' or [name, arg] for
// sword / defend / build / unlock. lines() turns a list of actions into Python, joining runs into hero.run(n).
const LINE = {jump: 'hero.jump()', climb: 'hero.climb()', take: 'hero.take()', drink: 'hero.drink()', attack: 'hero.attack()', turn: 'hero.turn()',
  mine: 'pickaxe.mine()', wheel: 'hero.turn_wheel()', pump: 'hero.pump()', hammer: 'hero.hammer()'};
function lines(acts){
  const out = []; let run = 0;
  const flush = () => { if(run){ out.push('hero.run(' + run + ')'); run = 0 } };
  for(const a of acts){
    if(a === 'run'){ run++; continue }
    flush();
    if(Array.isArray(a)){
      const [n, v] = a;
      out.push(n === 'sword' ? `sword.attack(${v})` : n === 'defend' ? `shield.defend(${v})` : n === 'build' ? `hero.build(${v})` : n === 'unlock' ? `hero.unlock(${v})` : n === 'raw' ? v : n === 'runn' ? `hero.run(${v})` : '?' + n);
    } else out.push(LINE[a] || '?' + a);
  }
  flush(); return out;
}
const indent = (ls, n = 1) => ls.map(l => '    '.repeat(n) + l);
const code = ls => ls.join('\n') + '\n';

// Walks the explorer from column `from` to the door (or column `to`) and returns the actions. opt.hp = guardian strength,
// opt.foes = temple guards in reading order, opt.item(ch, st) = actions when standing on an item, opt.shield = shield power.
function walk(cols, opt = {}){
  cols = cols.map(c => ({...c}));
  const st = {x: opt.from != null ? opt.from : cols.findIndex(c => c.o === 'S'), acts: [], foe: opt.foeStart || 0, keys: 0};
  const to = opt.to != null ? opt.to : cols.findIndex(c => c.o === 'D');
  const A = a => st.acts.push(a);
  const fight = f => {   // a temple guard (W) or a duel guard (Y): f = {hp, power, moves}
    let hp = f.hp, mi = 0; const sw = opt.sword || 3, sh = opt.shield || 0;
    let guard = 0;
    while(hp > 0){
      if(++guard > 60) throw new Error('fight loop');
      if(f.moves){
        const mv = f.moves[mi % f.moves.length];
        if(mv === 'sword'){ A(['defend', Math.min(f.power, sh || 2)]); mi++ }
        else { const n = Math.min(hp, sw); A(['sword', n]); hp -= n; mi++ }
      } else if(hp <= sw){ A(['sword', hp]); hp = 0 }
      else { if(sh && f.power) A(['defend', Math.min(f.power, sh)]); A(['sword', sw]); hp -= sw }
    }
  };
  while(st.x < to){
    const here = cols[st.x], nx = cols[st.x + 1], h = Math.max(here.h, 1);
    const o = nx.o;
    if(o === 'G'){ for(let i = 0; i < (opt.hp || 2); i++) A('attack'); nx.o = '.'; continue }   // the column is clear now
    if(o === 'W' || o === 'Y'){ fight((opt.foes || [])[st.foe++] || {hp: opt.hp || 3, power: 0}); nx.o = '.'; continue }
    if(o === '%'){ A('mine'); nx.o = '.'; nx.u = '.'; continue }
    if(o === '$'){ A(['unlock', opt.unlock ? opt.unlock(st) : 0]); nx.o = '.'; continue }
    if(nx.h === 0 || o === '^'){
      A('jump'); st.x += 2;
    } else if(nx.h > h){ A('climb'); st.x++ }
    else { A('run'); st.x++ }
    const c = cols[st.x];
    if(c.o !== 'D' && opt.item){ const r = opt.item(c.o, st, c); if(r) r.forEach(A) }
  }
  return st.acts;
}
// Items the explorer picks up on the way (the default for most lessons).
const takeItems = (gadgets) => ch => '*kTwhxrbl'.includes(ch) ? ['take'] : ch === 'p' ? (gadgets ? ['take', 'drink'] : ['drink']) : null;

// ---------- names and story ----------
const FRIENDS = {
  monkey: ['Pocket', 'Juju', 'Nutmeg', 'Taffy', 'Bingo', 'Mango', 'Pepper', 'Zuzu', 'Kiwi', 'Bolt', 'Twig', 'Doodle', 'Biscuit', 'Fizz', 'Noodle'],
  parrot: ['Sunny', 'Paprika', 'Tango', 'Pico', 'Rio', 'Saffron', 'Feather', 'Mimi', 'Echo', 'Lemon', 'Scarlet', 'Tutti'],
  cub: ['Ash', 'Maple', 'Rusty', 'Ziggy', 'Honey', 'Pebble', 'Sandy', 'Toffee', 'Cocoa', 'Patch', 'Clover'],
  kids: ['the camp kids', 'the twins', 'the scout troop', 'the farm kids', 'the village kids', 'the explorer club', 'the young rangers'],
  brother: ['your cousin Tavi', 'your friend Omar', 'your sister Lina', 'your cousin Bea', 'your friend Kai', 'your brother Rafi'],
  turtle: ['Pebble the turtle', 'Dot the turtle', 'Sprout the turtle', 'Wave the turtle'],
  dragon: ['Cinder the baby dragon', 'Puff the baby dragon', 'Sparky the baby dragon'],
};
const ANIMAL = {monkey: 'the monkey', parrot: 'the parrot', cub: 'the cub'};
function rescue(whoList){
  const who = pick(whoList || ['monkey', 'parrot', 'cub', 'kids', 'monkey', 'parrot']);
  const n = pick(FRIENDS[who]); return {who, name: ANIMAL[who] ? n + ' ' + ANIMAL[who] : n};
}
const NAME_A = ['Mossy', 'Hidden', 'Broken', 'Golden', 'Silent', 'Windy', 'Misty', 'Ancient', 'Crooked', 'Sunny', 'Shadow', 'Echo', 'Tangled', 'Crumbling', 'Secret', 'Rainy', 'Painted', 'Sleepy', 'Rocky', 'Twisty', 'Glowing', 'Lost', 'Muddy', 'Stormy'];
const NAME_B = {
  jungle: ['Path', 'Steps', 'Trail', 'Ruins', 'Courtyard', 'Hall', 'Vines', 'Garden', 'Bridge', 'Passage', 'Shrine', 'Tunnel'],
  river: ['Riverbank', 'Rapids', 'Ford', 'Waterfall', 'Reeds', 'Stepping Stones', 'Delta', 'Creek'],
  lava: ['Cavern', 'Lava Flow', 'Vent', 'Furnace', 'Ash Path', 'Magma Hall', 'Ember Tunnel'],
  flood: ['Floodgate', 'Water Hall', 'Sluice', 'Cistern', 'Drain', 'Pump Room'],
  sky: ['Sky Bridge', 'Cloud Walk', 'Tower', 'Wind Gate', 'Rope Bridge', 'High Road'],
  mine: ['Mine Shaft', 'Crystal Cave', 'Tunnel', 'Dig Site', 'Ore Hall', 'Deep Mine'],
  sea: ['Reef', 'Kelp Forest', 'Trench', 'Lagoon', 'Coral Hall', 'Shipwreck'],
};
const usedNames = new Set();
function lvName(theme, hint){
  for(let i = 0; i < 50; i++){
    const n = hint && i < 20 ? pick(hint) : pick(NAME_A) + ' ' + pick(NAME_B[theme] || NAME_B.jungle);
    if(!usedNames.has(n)){ usedNames.add(n); return n }
  }
  const n = pick(NAME_A) + ' ' + pick(NAME_B[theme] || NAME_B.jungle) + ' ' + ri(2, 99); usedNames.add(n); return n;
}

// ---------- building and checking a level ----------
// Every version must win with the reference. hearts: set to what the reference needs (plus some room on easier levels).
function check(level, ref){
  const vs = PQ.versions(level), bad = [];
  vs.forEach((v, i) => { const r = PQ.simulate(v, ref).result; if(r.result !== 'win') bad.push('version ' + (i + 1) + ': ' + r.msg) });
  return bad;
}
function damage(level, ref){
  let worst = 0;
  PQ.versions(level).forEach(v => { const r = PQ.simulate({...v, hearts: 30}, ref); let d = 0; r.events.forEach(e => { if(e.a === 'hurt') d += e.dmg }); worst = Math.max(worst, d) });
  return worst;
}
// The program that just counts the squares of version 1. For a level with variants it must NOT win every version.
function countingWins(level){
  const vs = PQ.versions(level); if(vs.length < 2) return false;
  let seqRef; try { seqRef = code(lines(walk(colsFromMap(vs[0].map), {hp: vs[0].hp, foes: vs[0].foes, shield: vs[0].shield, item: takeItems(vs[0].gadgets)}))) } catch(e){ return false }
  if(check(vs[0], seqRef).length) return false;   // could not make one: fine
  return check(level, seqRef).length === 0;
}
function colsFromMap(map){
  const H = map.length, W = map[0].length, cols = [];
  for(let x = 0; x < W; x++){
    let h = 0; while(h < H && map[H - 1 - h][x] === '#') h++;
    const y = H - 1 - Math.max(h, 1);
    cols.push(col(h, y >= 0 ? map[y][x] : '.', y - 1 >= 0 ? map[y - 1][x] : '.'));
  }
  return cols;
}

module.exports = {rng, render, col, flat, walk, lines, indent, code, takeItems, check, damage, countingWins, rescue, lvName, colsFromMap,
  setRng: s => { R = rng(s) }, ri: (a, b) => ri(a, b), pick: a => pick(a), chance: p => chance(p), shuffle: a => shuffle(a), plural, usedNames};

if(require.main === module) require('./python-templates.js').main(module.exports);
