// Python Quest Family Edition: templates per lesson. Each L[n](t, k) returns mk(...) for tier t (0 Starter, 1 Explorer,
// 2 Expert) and level k (1..10). New levels, same ideas as the classroom lessons (see academy/python/levels.js PQ_LESSONS).
'use strict';
const X = require('./python-templates.js');
const {P, gap, build, blockRef, mk, searchN, T, R, ri, pick, chance, shuffle, col, flat, walk, lines, indent, code, render, takeItems, check, plural} = X;
const L = {};
module.exports = L;

// A level made of parts in order; the reference is the counted-out program.
function seq(n, t, k, parts, spec){
  const b = build([{parts}], spec.rescue);
  const ref = code(blockRef(b, {gadgets: spec.gadgets, hp: spec.hp, foes: spec.foes, shield: spec.shield, sword: spec.sword}));
  return mk(n, t, k, {cols: b.cols, ref, ...spec});
}
// A level made of blocks with loops; the reference uses for loops.
function loops(n, t, k, blocks, spec){
  const b = build(blocks, spec.rescue);
  const ref = code(blockRef(b, {gadgets: spec.gadgets, hp: spec.hp, foes: spec.foes, shield: spec.shield, sword: spec.sword}));
  return mk(n, t, k, {cols: b.cols, ref, ...spec});
}
const between = (parts, a = 1, b = 2) => { const out = []; parts.forEach((p, i) => { out.push(p); if(i < parts.length - 1) out.push(gap(a, b)) }); return out };
const n2w = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || String(n);

// ======================= Unit 1: Commands =======================
// Lesson 1 (n 1): First steps. New commands arrive at the same level numbers as the classroom lesson:
// run 1, jump 2, climb 4, take 6, attack 8, drink 9, turn 10.
L[1] = (t, k) => {
  const r = R(), base = {rescue: r};
  switch(k){
    case 1: { const n = T(t, ri(3, 5), ri(6, 8), ri(9, 12));
      return seq(1, t, k, [flat(n - 1)], {...base, rescue: null, goal: 'Run to the temple door. Count the squares first!', tip: 'hero.run(n) runs n squares. Count every square between you and the door, and include the door square.', start: t === 0 ? '# Count the squares to the door!\nhero.run(1)\n' : ''}) }
    case 2: { const n = T(t, 1, 2, 3), parts = []; for(let i = 0; i < n; i++) parts.push(gap(1, 3), P.pit()); parts.push(gap(1, 2));
      return seq(1, t, k, parts, {...base, goal: `Jump over ${n === 1 ? 'the pit' : n2w(n) + ' pits'} to reach the door.`, tip: 'Run right up to the edge of a pit, then hero.jump() jumps 2 squares forward and lands on the other side.', start: t === 0 ? 'hero.run(1)\n' : ''}) }
    case 3: { const f = T(t, [P.spikes()], shuffle([P.spikes(), P.pit()]), shuffle([P.spikes(), P.pit(), P.spikes(), P.pit()]));
      return seq(1, t, k, [gap(1, 2), ...between(f, 1, 2), gap(1, 2)], {...base, goal: 'Spikes hurt! Jump over the spikes' + (t ? ' and the pits.' : '.'), tip: 'hero.jump() clears spikes too. Stop on the square right before the danger, then jump.'}) }
    case 4: { const f = T(t, [P.wall()], [P.wall(), P.wall()], shuffle([P.wall(), P.wall(), P.pit()]));
      return seq(1, t, k, [gap(1, 3), ...between(f, 1, 2), gap(1, 2)], {...base, goal: `Climb over ${f.filter(p => p[0].h === 2).length === 1 ? 'the stone block' : 'the stone blocks'}${t === 2 ? ' and jump the pit' : ''}.`, tip: 'Walk up to a block, then hero.climb(). When you run off the far side, you drop down safely.'}) }
    case 5: { const up = T(t, 2, 3, 3), top = ri(1, 2), stairs = []; for(let i = 0; i < up; i++) stairs.push(col(2 + i)); for(let i = 1; i < top; i++) stairs.push(col(1 + up));
      const parts = [gap(1, 2), stairs, gap(1, 2)]; if(t === 2) parts.push(P.pit(), gap(1, 2));
      return seq(1, t, k, parts, {...base, goal: `Climb the stone stairs one step at a time, then drop down the other side${t === 2 ? ' and jump the pit' : ''}.`, tip: 'Each hero.climb() goes up 1 block. On top, hero.run() walks you off the edge and you land safely.'}) }
    case 6: { const g = T(t, 2, 3, 4), f = []; for(let i = 0; i < g; i++) f.push(P.gem()); if(t >= 1) f.push(P.pit()); if(t === 2) f.push(P.wall());
      return seq(1, t, k, [gap(1, 2), ...between(shuffle(f), 1, 2), gap(1, 2)], {...base, goal: `Take all ${n2w(g)} jade gems. The door only opens when you have every gem.`, tip: 'Stop exactly on a gem and use hero.take(). Then keep going.'}) }
    case 7: { const f = T(t, [[P.key(), gap(1, 2), P.gate()]], [[P.key(), gap(1, 1), P.pit(), gap(1, 1), P.gate()], [P.gem()]], [[P.key(), gap(1, 1), P.gate()], [P.wall()], [P.key(), gap(1, 1), P.gate()], [P.gem()]]);
      return seq(1, t, k, [gap(1, 2), ...between(f.map(x => x.flat()), 1, 2), gap(1, 2)], {...base, goal: 'A locked gate blocks the way. Take the key first: it opens the gate when you run into it.', tip: 'Stop on the key and use hero.take(). Then run through the gate.'}) }
    case 8: { const hp = T(t, 1, 2, 2), n = T(t, 1, 1, 2), f = []; for(let i = 0; i < n; i++) f.push(P.G()); if(t === 2) f.push(P.gem());
      return seq(1, t, k, [gap(1, 2), ...between(shuffle(f), 1, 3), gap(1, 2)], {...base, hp, goal: `A stone guardian${n > 1 ? ' or two' : ''} blocks the path. ${hp === 1 ? 'One hit is enough.' : 'Each one needs ' + hp + ' hits.'}`, tip: `Stand right in front of the guardian and use hero.attack()${hp > 1 ? ' ' + hp + ' times' : ''}. Then run on.`}) }
    case 9: { const f = T(t, [[P.potion(), gap(1, 2), P.G()]], [[P.potion(), gap(1, 1), P.potion(), gap(1, 2), P.G()]], [[P.potion(), gap(1, 1), P.G()], [P.gem()], [P.potion(), gap(1, 1), P.G()], [P.pit()]]);
      return seq(1, t, k, [gap(1, 2), ...between(f.map(x => x.flat()), 1, 2), gap(1, 2)], {...base, hp: T(t, 2, 3, 2), hearts: 1, fixedHearts: true, goal: 'You start with only 1 heart, and a guardian hits back. Drink a potion first for an extra heart.', tip: 'Stop on a potion and use hero.drink(): +1 heart. A guardian hits back each time it is still standing after your attack.'}) }
    case 10: { const back = T(t, ri(2, 3), ri(3, 4), ri(3, 5));
      const right = T(t, [[P.gate()]], [[P.gate()], [P.spikes()], [P.wall()]], [[P.gate()], [P.G()], [P.spikes()], [P.wall()], [P.gem()]]);
      const cols = [col(), col(1, 'k'), ...flat(back - 1), col(1, 'S'), ...gap(1, 2), ...between(right.map(x => x.flat()), 1, 2).flat(), ...gap(1, 2), col(1, 'D'), col(1, 'c'), col()];
      const ki = 1, acts = ['turn', ...Array(back).fill('run'), 'take', 'turn', ...walk(cols, {from: ki, hp: 2, item: takeItems(false)})];
      return mk(1, t, k, {cols, ref: code(lines(acts)), hp: 2, rescue: r, goal: 'The key is behind you! Turn around, get it, then come back and use everything you learned.', tip: 'hero.turn() turns you around. Get the key, turn again, then run, jump, climb and fight your way to the door.', start: 'hero.turn()\n'}) }
  }
};

// The gadget lessons pick features from a pool; tools come before what needs them.
function gadgetParts(t, want){
  const f = [];
  const add = p => f.push(p);
  // want: list of 'sword', 'guardian', 'rope', 'tall', 'key', 'gem', 'potion', 'chest', 'pit', 'spikes', 'wall'
  want.forEach(w => add(w));
  const order = []; const pre = {guardian: 'sword', tall: 'rope', gate: 'key'};
  // put each tool before its first use, everything else shuffled
  const tools = f.filter(w => ['sword', 'rope'].includes(w)), rest = shuffle(f.filter(w => !['sword', 'rope'].includes(w)));
  tools.forEach(tl => { const i = rest.findIndex(w => pre[w] === tl); const at = i < 0 ? ri(0, rest.length) : ri(0, i); rest.splice(at, 0, tl) });
  rest.forEach(w => order.push(w));
  const part = w => w === 'sword' ? [col(1, 'w')] : w === 'guardian' ? P.G() : w === 'rope' ? [col(1, 'r')] : w === 'tall' ? P.tall() : w === 'key' ? [...P.key(), ...gap(1, 2), ...P.gate()]
    : w === 'gem' ? P.gem() : w === 'potion' ? P.potion() : w === 'chest' ? P.chest() : w === 'pit' ? P.pit() : w === 'spikes' ? P.spikes() : w === 'wall' ? P.wall() : w === 'swordtop' ? [col(2, 'w'), col()] : [];
  const g = order.length > 6 ? 1 : 2;
  return [gap(1, g), ...between(order.map(part), 1, g), gap(1, g)];
}
// Lesson 21 (n 21): Gadget hunt. Collect gadgets into the bag with hero.take().
L[21] = (t, k) => {
  const r = R(), base = {gadgets: true, bag: [], rescue: r};
  const W = {
    1: [['sword', 'guardian'], ['sword', 'guardian', 'gem'], ['sword', 'guardian', 'guardian', 'pit']],
    2: [['sword', 'potion', 'guardian'], ['sword', 'potion', 'guardian', 'spikes'], ['sword', 'potion', 'guardian', 'potion', 'guardian']],
    3: [['rope', 'tall'], ['rope', 'tall', 'gem'], ['rope', 'tall', 'tall', 'pit']],
    4: [['key', 'gem'], ['key', 'gem', 'gem', 'pit'], ['key', 'key', 'gem', 'wall']],
    5: [['swordtop', 'guardian'], ['swordtop', 'guardian', 'gem'], ['swordtop', 'guardian', 'spikes', 'guardian']],
    6: [['chest', 'gem'], ['chest', 'gem', 'gem', 'pit'], ['chest', 'gem', 'sword', 'guardian', 'spikes']],
    7: [['sword', 'guardian', 'pit'], ['sword', 'guardian', 'guardian', 'spikes'], ['sword', 'guardian', 'guardian', 'pit', 'spikes', 'gem']],
    8: [['rope', 'tall', 'key'], ['rope', 'tall', 'key', 'chest'], ['rope', 'tall', 'key', 'chest', 'pit', 'tall']],
    9: [['sword', 'guardian', 'rope', 'tall'], ['sword', 'guardian', 'rope', 'tall', 'key', 'gem'], ['sword', 'potion', 'guardian', 'rope', 'tall', 'key', 'gem']],
    10: [['sword', 'potion', 'guardian', 'rope', 'tall', 'gem'], ['sword', 'potion', 'guardian', 'rope', 'tall', 'key', 'gem'], ['sword', 'potion', 'guardian', 'potion', 'guardian', 'rope', 'tall', 'key']],
  }[k][t];
  const has = w => W.includes(w);
  const goal = {
    1: 'A guardian blocks the path, and you have no sword! Pick up the sword 🗡️ first.',
    2: 'Grab the sword and a potion 🧪 for your bag. You start with 1 heart, so drink it before the fight.',
    3: 'That wall is 2 blocks high. Pick up the rope 🪢 and you can climb it.',
    4: 'Gates and gems: take every key and every gem on the way.',
    5: 'Your sword is on top of a stone block. Climb up and take it, then beat the guardian.',
    6: 'A treasure chest! The door stays shut until you open it with hero.take().',
    7: 'Sword first, then fight your way past the guardians and the dangers.',
    8: 'Rope, key and more. Collect each gadget when you stand on it.',
    9: 'A long hunt: sword, rope and more. Plan it one step at a time.',
    10: 'Temple heist! Collect everything, beat the guardian and find the hammer 🔨 for the forge.',
  }[k];
  const tip = {
    1: 'Stand on the sword and use hero.take(). Then walk up to the guardian and hero.attack().',
    2: 'hero.take() puts the potion in your bag. hero.drink() drinks it: +1 heart.',
    3: 'Take the rope with hero.take(). Then walk up to the tall wall and hero.climb() goes up 2 blocks.',
    4: 'Stop on each key and gem and use hero.take().',
    5: 'Climb onto the block, hero.take() the sword, then keep running: you drop down off the block.',
    6: 'Stand on the chest and use hero.take() to open it. Take the gems too.',
    7: 'Each guardian needs 2 hits. Jump the pits and spikes.',
    8: 'The rope climbs 2 blocks. The key opens the gate. The chest must be opened before the door opens.',
    9: 'Write one line at a time and press Run often to check.',
    10: 'Take the potion and drink it before the fight. You have only 1 heart.',
  }[k];
  const spec = {...base, hp: 2, goal, tip};
  if(has('potion')) Object.assign(spec, {hearts: 1, fixedHearts: true});
  if(k === 10) Object.assign(spec, {material: 'hammer', rescue: R(['brother']), theme: 'lava'});
  if(k === 3 || k === 8) spec.theme = 'river';
  return seq(21, t, k, gadgetParts(t, W), spec);
};

// Bugs for Lesson 31 (Commands challenge). Each takes the program's lines and returns them with one bug (or null).
const BUGS = {
  number: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => /^hero\.run\((\d+)\)$/.test(ls[i])); if(i == null) return null; const n = +ls[i].match(/\d+/)[0], m = n > 1 && chance(0.5) ? n - 1 : n + 1; const o = ls.slice(); o[i] = `hero.run(${m})`; return {ls: o, at: i, say: 'a wrong number'} },
  capital: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => /^hero\./.test(ls[i])); if(i == null) return null; const o = ls.slice(); o[i] = 'H' + o[i].slice(1); return {ls: o, at: i, say: 'a capital letter'} },
  brackets: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => /^hero\.(take|jump|climb|attack|drink)\(\)$/.test(ls[i])); if(i == null) return null; const o = ls.slice(); o[i] = o[i].replace('()', ''); return {ls: o, at: i, say: 'missing brackets ( )'} },
  missing: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => /^hero\.(take|jump|climb)\(\)$/.test(ls[i])); if(i == null) return null; const o = ls.slice(); o.splice(i, 1); return {ls: o, at: i, say: 'a missing line', del: true} },
  order: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => i + 1 < ls.length && ls[i] !== ls[i + 1] && !/^Hero|\)$/.test('x') ); if(i == null) return null; const o = ls.slice(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; return {ls: o, at: i, say: 'two lines in the wrong order'} },
  spelling: ls => { const i = shuffle(ls.map((l, i) => i)).find(i => /^hero\.(jump|climb|take)\(\)$/.test(ls[i])); if(i == null) return null; const o = ls.slice(); o[i] = o[i].replace('jump', 'jupm').replace('climb', 'clmb').replace('take', 'taek'); return {ls: o, at: i, say: 'a spelling mistake'} },
};
// Lesson 31 (n 31): Commands challenge. Bug hunt: the start program has bugs to fix.
L[31] = (t, k) => {
  const nb = k === 10 ? t + 2 : T(t, 1, 2, 3) + (k >= 8 && t < 2 ? 1 : 0);
  const gadgets = k >= 5;
  const want = gadgets ? pick([['sword', 'guardian', 'gem'], ['rope', 'tall', 'key'], ['sword', 'potion', 'guardian', 'pit'], ['chest', 'gem', 'spikes'], ['sword', 'guardian', 'rope', 'tall', 'gem']])
    : pick([['pit', 'gem', 'wall'], ['spikes', 'key', 'gem'], ['wall', 'pit', 'spikes'], ['gem', 'gem', 'pit'], ['key', 'wall', 'gem']]);
  if(t === 2) want.push(pick(['pit', 'spikes', 'gem', 'wall']));
  const parts = gadgets ? gadgetParts(t, want) : [gap(1, 2), ...between(shuffle(want).map(w => w === 'key' ? [...P.key(), ...gap(1, 2), ...P.gate()] : P[w]()), 1, 2), gap(1, 2)];
  const b = build([{parts}], true), spec = {gadgets: gadgets || undefined, bag: gadgets ? [] : undefined, hp: 2, rescue: R()};
  if(!gadgets){ delete spec.gadgets; delete spec.bag }
  const good = blockRef(b, {gadgets, hp: 2});
  if(want.includes('potion')) Object.assign(spec, {hearts: 1, fixedHearts: true});
  // add the bugs
  let ls = good.slice(); const says = []; const kinds = shuffle(Object.keys(BUGS)), usedAt = new Set();
  for(const kind of kinds){
    if(says.length >= nb) break;
    if(t === 0 && k <= 2 && !['number', 'missing', 'order'].includes(kind)) continue;
    const r = BUGS[kind](ls); if(!r || usedAt.has(r.at)) continue;
    ls = r.ls; usedAt.add(r.at); says.push(r.say);
  }
  if(says.length < nb) throw new Error('not enough bugs');
  const bad = code(ls);
  const list = says.length === 1 ? says[0] : says.slice(0, -1).join(', ') + ' and ' + says[says.length - 1];
  return mk(31, t, k, {cols: b.cols, ref: code(good), ...spec, fix: true, start: bad, mustFail: bad, gateNext: k === 10 || undefined,
    goal: `🐞 ${k === 10 ? 'Boss bug hunt at the temple exit! ' : ''}The old explorer's notes have ${says.length === 1 ? 'a bug' : n2w(says.length) + ' bugs'}: ${list}. Fix ${says.length === 1 ? 'it' : 'them all'}.`,
    tip: 'Press Run, read what Python says, and watch where the explorer stops. Fix one bug at a time and run again. Start over puts the notes back.'});
};

// ======================= Unit 2: Loops =======================
// Lesson 2 (n 2): for i in range(n):
L[2] = (t, k) => {
  const r = R(), base = {rescue: r};
  const n = T(t, ri(3, 4), ri(4, 5), ri(5, 6));
  const tipLoop = 'Find the part that repeats. Write it once, push it in under for i in range(' + n + '):';
  switch(k){
    case 1: { const a = ri(1, 2); return loops(2, t, k, [{pat: [flat(a), P.pit()], n}, {parts: [gap(1, 2)]}], {...base, goal: `${n2w(n)[0].toUpperCase() + n2w(n).slice(1)} pits in a row, all the same distance apart. Let a loop do the work.`, tip: `Each time: hero.run(${a}), then hero.jump(). ${tipLoop}`, start: 'for i in range(' + n + '):\n    \n'}) }
    case 2: { const sp = t === 0 ? 0 : 1; return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: [P.G(), flat(sp)], n}, {parts: [gap(1, 2)]}], {...base, hp: t === 2 ? 2 : 1, goal: `A line of ${n} stone guardians. ${t === 2 ? 'Each needs 2 hits.' : 'Each falls with one hit.'}`, tip: 'Attack, step forward, and repeat. ' + tipLoop}) }
    case 3: { const a = ri(1, 2); return loops(2, t, k, [{pat: [flat(a - 1), P.gem()], n}, {parts: [gap(1, 2)]}], {...base, goal: `A row of ${n} gems, evenly spaced. Take them all with a loop.`, tip: `Each time: hero.run(${a}), then hero.take(). ${tipLoop}`}) }
    case 4: { const a = ri(0, 1); return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: [P.spikes(), flat(a)], n}, {parts: [gap(0, 1)]}], {...base, goal: `Spike traps, ${n} times in a row.`, tip: `Jump${a ? ', run 1,' : ''} and repeat. Look closely at where you land. ${tipLoop}`}) }
    case 5: { const a = ri(0, 1); return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: [P.wall(), flat(a)], n}, {parts: [gap(0, 1)]}], {...base, goal: `${n} stone blocks to climb, one after another.`, tip: `Climb, then run off the block${a ? ' and 1 more step' : ''}. ${tipLoop}`}) }
    case 6: { // stairs: climb n times, then the door on top
      const w = T(t, 1, 2, 2), gem = t === 2, nn = T(t, 3, 4, 4), cols = [col(1, 'S'), ...flat(ri(1, 2))];
      for(let i = 0; i < nn; i++) for(let j = 0; j < w; j++) cols.push(col(2 + i, gem && j === 0 ? '*' : '.'));
      const top = 1 + nn; cols.push(col(top), col(top, 'D'), col(top, 'c'));
      const pre = walk(cols, {to: cols.findIndex(c => c.h === 2) - 1});
      const body = w === 1 ? ['hero.climb()'] : gem ? ['hero.climb()', 'hero.take()', 'hero.run(1)'] : ['hero.climb()', 'hero.run(1)'];
      const rest = 'hero.run(2)';
      const ref = code([...lines(pre), `for i in range(${nn}):`, ...indent(body), rest]);
      return mk(2, t, k, {cols, ref, ...base, goal: `Climb the temple stairs to the door at the top${gem ? ' and take a gem on every step' : ''}.`, tip: `Each step: ${body.join(', ')}. ${tipLoop.replace(String(n), String(nn))}`}) }
    case 7: { const pat = pick([[P.gem(), P.pit()], [P.spikes(), P.gem()], [P.wall(), P.gem()], [flat(1), P.gem(), P.spikes()]]);
      return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat, n: n - 1}, {parts: [gap(1, 2)]}], {...base, goal: 'A pattern with two things in it repeats. Spot it and loop it.', tip: 'Write the moves for one copy of the pattern, then put them in a for loop.'}) }
    case 8: { const a = [P.pit(), flat(ri(0, 1))], b = [P.wall(), flat(ri(0, 1))];
      return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: a, n: ri(2, 3) + t}, {parts: [gap(1, 2)]}, {pat: b, n: ri(2, 3) + t}, {parts: [gap(1, 2)]}], {...base, goal: 'First a row of pits, then a row of blocks. Use two loops, one after the other.', tip: 'Loop 1 jumps the pits. Loop 2 climbs the blocks. Lines that are not pushed in run after the loop.'}) }
    case 9: { const hp = t === 2 ? 2 : 1; return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: [P.G(), P.gem()], n: n - 1}, {parts: [gap(1, 2)]}], {...base, hp, goal: 'Each guardian guards a gem. Beat it, then take the gem, again and again.', tip: `Inside the loop: attack${hp > 1 ? ' twice' : ''}, run, take.`}) }
    case 10: { const a = pick([[P.pit()], [P.spikes()], [P.gem(), P.pit()]]), b = pick([[P.wall()], [P.G()], [P.wall(), P.gem()]]);
      return loops(2, t, k, [{parts: [gap(1, 2)]}, {pat: a, n: ri(2, 3) + t}, {parts: [gap(1, 2), P.gem(), gap(1, 1)]}, {pat: b, n: ri(2, 3) + (t > 0 ? 1 : 0)}, {parts: [gap(1, 2)]}], {...base, hp: 1, goal: 'The great loop hall: two patterns with something in between. Two loops make it short.', tip: 'Loop, then the lines in the middle, then a second loop. Count each pattern carefully.'}) }
  }
};
// Lesson 22 (n 22): Loop hunt, loops with gadgets.
L[22] = (t, k) => {
  const r = R(), base = {gadgets: true, bag: [], rescue: r};
  const n = T(t, 3, ri(4, 5), ri(5, 6));
  switch(k){
    case 1: return loops(22, t, k, [{parts: [gap(1, 1), [col(1, 'w')]]}, {pat: [flat(ri(0, 1)), P.G()], n}, {parts: [gap(1, 2)]}], {...base, hp: t ? 2 : 1, goal: 'Grab the sword, then a row of guardians.', tip: 'Take the sword first (not in the loop). Then loop the fight.'});
    case 2: return loops(22, t, k, [{parts: [gap(1, 1)]}, {pat: [P.key(), flat(ri(0, 1)), P.gate()], n: n - 1}, {parts: [gap(1, 2)]}], {...base, goal: 'Key, gate, key, gate... Every gate needs its own key.', tip: 'In the loop: run to the key, take it, run through the gate.'});
    case 3: return loops(22, t, k, [{pat: [flat(ri(0, 1)), P.chest()], n}, {parts: [gap(1, 2)]}], {...base, goal: `${n} treasure chests! The door opens when every chest is open.`, tip: 'In the loop: run to the chest, hero.take().'});
    case 4: return loops(22, t, k, [{parts: [gap(0, 1), [col(1, 'r')]]}, {pat: [flat(ri(1, 2)), P.tall()], n: n - 1}, {parts: [gap(0, 1)]}], {...base, theme: 'river', goal: 'Tall walls, again and again. The rope comes first.', tip: 'Take the rope before the loop. Each time: run, climb, run off the wall.'});
    case 5: return loops(22, t, k, [{parts: [gap(1, 1), [col(1, 'w')]]}, {pat: [P.potion(), P.G()], n: n - 1}, {parts: [gap(1, 2)]}], {...base, hp: 2, hearts: 1, fixedHearts: true, goal: 'Before every guardian there is a potion. You start with 1 heart, so drink each one.', tip: 'Take the sword first. In the loop: run, take, drink, attack twice, run.'});
    case 6: { const nn = T(t, 3, 4, 4), cols = [col(1, 'S'), ...flat(ri(1, 2))];
      for(let i = 0; i < nn; i++){ cols.push(col(2 + i, '*')); cols.push(col(2 + i)) }
      const top = 1 + nn; cols.push(col(top, 'D'), col(top, 'c'), col(top));
      const pre = walk(cols, {to: cols.findIndex(c => c.h === 2) - 1});
      const ref = code([...lines(pre), `for i in range(${nn}):`, ...indent(['hero.climb()', 'hero.take()', 'hero.run(1)']), 'hero.run(1)']);
      return mk(22, t, k, {cols, ref, ...base, goal: 'Gems on every step of the stairs. Climb and collect.', tip: 'Each step: climb, take, run 1. Then step into the door.'}) }
    case 7: return loops(22, t, k, [{parts: [gap(1, 1), [col(1, 'w')]]}, {pat: [P.gem(), P.pit(), P.G()], n: n - 2}, {parts: [gap(1, 2)]}], {...base, hp: 1, goal: 'Gem, pit, guardian. The same three things, again and again.', tip: 'Sword first. In the loop: run, take, jump, attack, run.'});
    case 8: return loops(22, t, k, [{parts: [[col(1, 'r')], gap(0, 1)]}, {pat: [P.tall()], n: ri(2, 3)}, {parts: [gap(1, 1)]}, {pat: [P.key(), P.gate()], n: ri(2, 3) + t}, {parts: [gap(1, 2)]}], {...base, theme: 'river', goal: 'First the tall walls, then the gates. Two loops.', tip: 'Take the rope. Loop 1 climbs the walls. Loop 2 takes keys and opens gates.'});
    case 9: return loops(22, t, k, [{parts: [gap(0, 1), [col(1, 'w')]]}, {pat: [P.gem(), P.spikes(), P.G()], n: n - 2}, {parts: [gap(1, 2)]}], {...base, hp: t + 1, goal: 'A gem, spikes and a guardian in every room.', tip: 'Sword first. Then one loop for the rooms.'});
    case 10: return loops(22, t, k, [{parts: [gap(0, 1), [col(1, 'w')], gap(0, 1), [col(1, 'r')]]}, {pat: [P.tall(), P.gem()], n: ri(2, 3)}, {parts: [gap(1, 1)]}, {pat: [P.G(), P.chest()], n: ri(2, 3) + t}, {parts: [gap(1, 2)]}], {...base, hp: 1, theme: 'river', goal: 'The river vault: sword and rope, walls with gems, then guardians with chests.', tip: 'Take both gadgets, then two loops.'});
  }
};
// Lesson 3 (n 3): Sword & shield. sword.attack(n), shield.defend(n), pickaxe.mine().
L[3] = (t, k) => {
  const r = R(), base = {rescue: r};
  const foe = (hp, power = 0) => ({hp, power});
  switch(k){
    case 1: { const f = T(t, [foe(ri(1, 3))], [foe(ri(1, 3)), foe(ri(2, 3))], shuffle([foe(1), foe(2), foe(3)]));
      return seq(3, t, k, [gap(1, 2), ...between(f.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: f, goal: `${f.length === 1 ? 'A temple guard blocks' : f.length + ' temple guards block'} the path. Count the red marks: that is how many swings each one needs.`, tip: 'Stand in front of a guard and use sword.attack(n), where n is its hit points. Your sword swings up to 3 times.'}) }
    case 2: { const f = T(t, [foe(ri(4, 6))], [foe(ri(4, 6)), foe(ri(1, 3))], [foe(ri(4, 6)), foe(ri(4, 6))]);
      return seq(3, t, k, [gap(1, 2), ...between(f.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: f, goal: 'This guard has more than 3 hit points. Your sword swings only up to 3 times at once, so attack more than once.', tip: 'Split it up: for 5 hit points, sword.attack(3) and then sword.attack(2).'}) }
    case 3: { const f = T(t, [foe(ri(2, 3))], [foe(ri(2, 3)), foe(ri(3, 5))], [foe(ri(2, 3)), foe(ri(4, 6)), foe(ri(1, 3))]); const ex = T(t, [P.pit()], [P.spikes(), P.pit()], [P.pit(), P.wall()]);
      return seq(3, t, k, [gap(1, 2), ...between(shuffle([...f.map(() => P.W()), ...ex]), 1, 2), gap(1, 2)], {...base, foes: f, goal: 'Guards and traps on the same path.', tip: 'Jump traps, climb blocks, and use sword.attack(n) on each guard.'}) }
    case 4: { const f = T(t, [foe(6, 2)], [foe(6, 2), foe(5, 2)], [foe(6, 2), foe(ri(7, 9), 2)]);
      return seq(3, t, k, [gap(1, 2), ...between(f.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: f, shield: 2, hearts: 1, fixedHearts: true, goal: 'These guards strike back for 2 if they are still standing. Raise your shield first! You have only 1 heart.', tip: 'shield.defend(2) blocks the next strike. Then sword.attack(3). Raise the shield again before each attack that will not finish the guard.'}) }
    case 5: { const f = T(t, [foe(6, 3)], [foe(6, 3), foe(4, 3)], [foe(6, 3), foe(6, 3)]); const pots = T(t, 1, 2, 2);
      const parts = [gap(1, 1)]; for(let i = 0; i < pots; i++) parts.push(P.potion(), gap(0, 1)); parts.push(...between(f.map(() => P.W()), 1, 2), gap(1, 2));
      return seq(3, t, k, parts, {...base, foes: f, shield: 2, hearts: 1, fixedHearts: true, goal: 'Your shield blocks only 2, but these guards strike for 3. You start with 1 heart, so get ready first.', tip: 'Drink the potions first. Each strike that gets past your shield costs 1 heart.'}) }
    case 6: { const rounds = T(t, 3, 4, ri(4, 5)), hp = rounds * 3, a = ri(1, 3), b = ri(1, 2);
      const cols = [col(1, 'S'), ...flat(a - 1), col(1, 'W'), ...flat(b - 1), col(1, 'D'), col(1, 'c'), col()];
      const ref = code([`hero.run(${a - 1})`, `for i in range(${rounds}):`, '    shield.defend(2)', '    sword.attack(3)', `hero.run(${b + 1})`].filter(l => l !== 'hero.run(0)'));
      return mk(3, t, k, {cols, ref, ...base, foes: [foe(hp, 2)], shield: 2, hearts: 1, fixedHearts: true, goal: `The captain has ${hp} hit points and strikes for 2. Fight in rounds with a loop.`, tip: `Each round: shield.defend(2), then sword.attack(3). How many rounds for ${hp}?`}) }
    case 7: { const hp = T(t, 3, ri(4, 5), 6), f = Array(T(t, 3, 3, 4)).fill(0).map(() => foe(hp, hp > 3 ? 2 : 0));
      return loops(3, t, k, [{pat: [flat(1), P.W()], n: f.length}, {parts: [gap(1, 2)]}], {...base, foes: f, shield: 2, goal: `A row of guards, each with ${hp} hit points.`, tip: 'Write the moves for one guard, then loop them.'}) }
    case 8: { const n = T(t, 3, 4, 4), sp = ri(0, 1);
      return loops(3, t, k, [{parts: [gap(0, 1)]}, {pat: [flat(sp), P.crack(), P.gem()], n}, {parts: [gap(1, 2)]}], {...base, gadgets: true, bag: ['pickaxe'], theme: 'lava', pack: 'gadget', goal: 'Crystals hidden behind cracked blocks. Mine, collect them all, and the door opens.', tip: 'pickaxe.mine() breaks the cracked block in front of you. The pattern repeats: put it in a loop.'}) }
    case 9: { const f = T(t, [foe(5, 2)], [foe(6, 2)], [foe(6, 2), foe(4, 2)]);
      return seq(3, t, k, [gap(0, 1), [col(1, 'w')], gap(0, 1), [col(1, 'h')], gap(1, 2), ...between(f.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: f, gadgets: true, bag: [], shield: 2, hearts: 1, fixedHearts: true, pack: 'gadget', goal: 'No sword and no shield yet! Pick them both up before the fight.', tip: 'hero.take() the sword and the shield. Then shield up and attack.'}) }
    case 10: { const rounds = T(t, 3, 4, 4), a = ri(1, 2), f = [foe(rounds * 3, 2), foe(ri(2, 3))];
      const cols = [col(1, 'S'), ...flat(a), col(1, 'p'), col(), col(1, 'W'), ...flat(1), col(0), col(), col(1, 'W'), col(), col(1, 'D'), col(1, 'c'), col()];
      const ref = code([`hero.run(${a + 1})`, 'hero.drink()', 'hero.run(1)', `for i in range(${rounds}):`, '    shield.defend(2)', '    sword.attack(3)', 'hero.run(2)', 'hero.jump()', `sword.attack(${f[1].hp})`, 'hero.run(3)']);
      return mk(3, t, k, {cols, ref, ...base, foes: f, shield: 2, hearts: 1, fixedHearts: true, material: 'iron', rescue: R(['brother']), goal: 'The iron mine boss! A captain guards the iron ore 🪨. Drink the potion, fight in rounds, then beat the last guard.', tip: `Rounds of shield.defend(2) and sword.attack(3) for ${rounds * 3} hit points. The last guard has ${f[1].hp}.`}) }
  }
};
// Lesson 23 (n 23, bonus): Battle practice with sword and shield in the bag.
L[23] = (t, k) => {
  const r = R(), base = {gadgets: true, bag: ['sword', 'shield'], shield: 2, rescue: r};
  const foe = (hp, power = 0) => ({hp, power});
  const fs = [];
  const size = T(t, 2, 3, 4);
  switch(k){
    case 1: case 2: case 3: { for(let i = 0; i < size; i++) fs.push(foe(k === 1 ? ri(1, 3) : ri(3, 6), k === 3 ? 2 : 0));
      return seq(23, t, k, [gap(1, 2), ...between(fs.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: fs, hearts: k === 3 ? 1 : undefined, fixedHearts: k === 3, goal: k === 1 ? 'Read each guard: red marks are hit points.' : k === 2 ? 'Big guards: split each attack into swings of 3 or less.' : 'They strike back for 2. Shield up before every attack that will not finish the guard. 1 heart only!', tip: 'sword.attack(n) swings up to 3 times. shield.defend(2) blocks 2.'}) }
    case 4: case 5: case 6: { const rounds = T(t, 3, 4, 5) + (k - 4), a = ri(1, 2), b = ri(1, 2);
      const cols = [col(1, 'S'), ...flat(a - 1), col(1, 'W'), ...flat(b - 1), col(1, 'D'), col(1, 'c'), col()];
      const ref = code([...(a > 1 ? [`hero.run(${a - 1})`] : []), `for i in range(${rounds}):`, '    shield.defend(2)', '    sword.attack(3)', `hero.run(${b + 1})`]);
      return mk(23, t, k, {cols, ref, ...base, foes: [foe(rounds * 3, 2)], hearts: 1, fixedHearts: true, goal: `A captain with ${rounds * 3} hit points. Fight in rounds.`, tip: 'Each round: shield up, then attack 3. Count the rounds.'}) }
    case 7: case 8: { const hp = k === 7 ? 6 : 9, n = T(t, 2, 3, 3), f = Array(n).fill(0).map(() => foe(hp, 2));
      return loops(23, t, k, [{pat: [flat(ri(1, 1)), P.W()], n}, {parts: [gap(1, 2)]}], {...base, foes: f, hearts: 1, fixedHearts: true, goal: `A row of ${n} guards with ${hp} hit points each.`, tip: 'Write the fight for one guard, then loop it.'}) }
    case 9: { const f = [foe(ri(4, 6), 3), foe(ri(4, 6), 3)];
      return seq(23, t, k, [gap(1, 1), P.potion(), gap(0, 1), P.potion(), gap(1, 1), ...between(f.map(() => P.W()), 1, 2), gap(1, 2)], {...base, foes: f, hearts: 1, fixedHearts: true, goal: 'Strong guards strike for 3, but your shield blocks only 2. Take the potions into your bag and drink them.', tip: 'hero.take() puts a potion in your bag, hero.drink() drinks it.'}) }
    case 10: { const f = [foe(ri(2, 3)), foe(T(t, 6, 9, 12), 2), foe(ri(4, 6), 2)];
      return seq(23, t, k, [gap(1, 1), P.W(), gap(1, 1), P.pit(), gap(0, 1), P.W(), gap(1, 1), P.spikes(), P.W(), gap(1, 2)], {...base, foes: f, hearts: 2, goal: 'The battle hall: three guards and two traps.', tip: 'Read each guard before you fight it.'}) }
  }
};

// ======================= helpers for levels that change every Run =======================
// A row: start, the features (each an array of columns) in the given order with random floor between them, the door.
// len = columns between the start and the door. min = smallest gap between features, first = smallest gap before the first.
function row(len, feats, opt = {}){
  const min = opt.min != null ? opt.min : 2, first = opt.first != null ? opt.first : 1, last = opt.last != null ? opt.last : 1;
  const fl = feats.reduce((a, f) => a + f.length, 0), gaps = feats.length + 1;
  let free = len - fl - first - last - min * (feats.length - 1);
  if(free < 0) throw new Error('row too short');
  const g = Array(gaps).fill(0); g[0] = first; g[gaps - 1] = last; for(let i = 1; i < gaps - 1; i++) g[i] = min;
  while(free-- > 0) g[ri(0, gaps - 1)]++;
  const cols = [col(1, 'S')];
  feats.forEach((f, i) => { cols.push(...flat(g[i]), ...JSON.parse(JSON.stringify(f))) });
  cols.push(...flat(g[gaps - 1]));
  return cols;
}
const end = (cols, r) => cols.concat(r ? [col(1, 'D'), col(1, 'c'), col()] : [col(1, 'D'), col()]);
// Versions of one level: gen(i) returns {cols, ...fields}. ref is the code, or n => code for a for loop that is searched.
function vary(n, t, k, gen, ref, spec, count = 3){
  const vs = []; for(let i = 0; i < count; i++) vs.push(gen(i));
  const strip = v => { const o = {...v}; delete o.cols; return o };
  const map0 = render(vs[0].cols), variants = vs.slice(1).map(v => ({map: render(v.cols), ...strip(v)}));
  const all = {...spec, ...strip(vs[0])}; delete all.rescue;
  let r = ref;
  if(typeof ref === 'function'){ const base = {id: 'x', lesson: n, k, par: 99, ...all, hearts: 20, map: map0, variants}; r = searchN(base, ref).ref }
  return mk(n, t, k, {map: map0, variants: variants.map(v => Object.keys(v).length === 1 ? v.map : v), ...spec, ...strip(vs[0]), ref: r});
}
// One if: kind -> lines
const CHECK = {
  gem: () => ["if hero.here() == 'gem':", '    hero.take()'],
  key: () => ["if hero.here() == 'key':", '    hero.take()'],
  chest: () => ["if hero.here() == 'chest':", '    hero.take()'],
  pit: () => ["if hero.ahead() == 'pit':", '    hero.jump()'],
  spikes: () => ["if hero.ahead() == 'spikes':", '    hero.jump()'],
  wall: () => ["if hero.ahead() == 'wall':", '    hero.climb()'],
  cracked: () => ["if hero.ahead() == 'cracked':", '    pickaxe.mine()'],
  guardian: hp => ["if hero.ahead() == 'guardian':", ...Array(hp || 1).fill('    hero.attack()')],
  guard: hp => ["if hero.ahead() == 'guard':", `    sword.attack(${hp})`],
  duel: (hp, sh) => ["if hero.guard_move() == 'sword':", `    shield.defend(${sh || 2})`, "if hero.guard_move() == 'shield':", `    sword.attack(${hp})`],
};
const FEAT = {gem: () => P.gem(), key: () => P.key(), gate: () => P.gate(), pit: () => [col(0)], spikes: () => [col(1, '^')], wall: () => [col(2)], tall: () => [col(3)],
  guardian: () => P.G(), guard: () => P.W(), duel: () => P.Y(), cracked: () => P.crack(), chest: () => P.chest(), potion: () => P.potion()};
const forBody = (body, pre = [], post = []) => N => code([...pre, `for i in range(${N}):`, ...indent(body), ...post]);
const moves = len => { const m = []; for(let i = 0; i < len; i++) m.push(m[i - 1] === 'sword' ? 'shield' : pick(['sword', 'shield', 'shield'])); if(!m.includes('sword')) m[0] = 'sword'; if(!m.includes('shield')) m.push('shield'); return m };

// ======================= Unit 3: if =======================
// Lesson 32 (n 32): Look first. if hero.here() / hero.ahead() / hero.guard_move().
L[32] = (t, k) => {
  const r = R(), base = {rescue: r};
  const len = T(t, ri(8, 9), ri(10, 12), ri(13, 15));
  const many = (kind, c) => Array(c).fill(0).map(() => FEAT[kind]());
  const step = ['hero.run(1)'];
  switch(k){
    case 1: { const c = T(t, 2, 3, 4);
      return vary(32, t, k, () => ({cols: end(row(len, many('gem', c), {min: 0}), r)}), forBody([...step, ...CHECK.gem()]), {...base, goal: 'The gems are in different places every time you press Run. Each step, look down: if a gem is here, take it.', tip: "for i in range(n): hero.run(1), then if hero.here() == 'gem': with hero.take() pushed in under the if.", start: t === 0 ? "for i in range(1):\n    hero.run(1)\n    if hero.here() == 'gem':\n        \n" : ''}) }
    case 2: { const c = T(t, 1, 2, 2);
      return vary(32, t, k, () => { const f = []; for(let i = 0; i < c; i++) f.push(P.key(), P.gate()); return {cols: end(row(len, f, {min: 1}), r)} }, forBody([...step, ...CHECK.key()]), {...base, goal: 'Keys are in different places. If a key is here, take it, so the gates open when you reach them.', tip: "Each step: hero.run(1), then if hero.here() == 'key': hero.take()."}) }
    case 3: case 4: { const kind = k === 3 ? 'spikes' : 'pit', c = T(t, 2, 3, 3);
      return vary(32, t, k, () => ({cols: end(row(len, many(kind, c), {min: 3}), r)}), forBody([...CHECK[kind](), ...step]), {...base, goal: `${kind === 'pit' ? 'Pits' : 'Spikes'} in different places every time. If ${kind === 'pit' ? 'a pit' : 'spikes'} ${kind === 'pit' ? 'is' : 'are'} ahead, jump. Then run 1.`, tip: `for i in range(n): if hero.ahead() == '${kind}': hero.jump(). Then hero.run(1), not pushed in under the if.`}) }
    case 5: { const hp = T(t, 4, 6, 9), atk = T(t, 2, 3, 3), a = ri(2, 3), b = ri(2, 3);
      return vary(32, t, k, () => ({cols: end([col(1, 'S'), ...flat(a - 1), col(1, 'Y'), ...flat(b - 1)], r), foes: [{hp, power: 2, moves: moves(ri(3, 4))}]}),
        N => code([`hero.run(${a - 1})`, `for i in range(${N}):`, ...indent(CHECK.duel(atk)), `hero.run(${b + 1})`].filter(l => l !== 'hero.run(0)')),
        {...base, shield: 2, hearts: 2, fixedHearts: true, goal: `A duel guard! Each turn it either swings its sword or hides behind its shield, in a different order every time. It has ${hp} hit points.`, tip: `hero.guard_move() tells you what it will do. If 'sword': shield.defend(2). If 'shield': attack! Put both ifs in a loop.`}) }
    case 6: { const c = T(t, 2, 2, 3);
      return vary(32, t, k, () => ({cols: end(row(len, shuffle([...many('gem', c), ...many('spikes', c - 1)]), {min: 2}), r)}), forBody([...step, ...CHECK.gem(), ...CHECK.spikes()]), {...base, goal: 'Gems and spikes, in new places every time. Take every gem and jump every spike trap.', tip: "Each step: run 1. If a gem is here, take it. If spikes are ahead, jump."}) }
    case 7: { const c = T(t, 1, 2, 2);
      return vary(32, t, k, () => { const f = [P.key(), P.gate()]; for(let i = 1; i < c; i++) f.push(P.key(), P.gate()); const p = many('pit', T(t, 1, 1, 2)); const all = [...f]; p.forEach(x => all.splice(ri(1, all.length), 0, x)); return {cols: end(row(len + 4, all, {min: 1}), r)} },
        forBody([...step, ...CHECK.key(), ...CHECK.pit()]), {...base, theme: 'river', goal: 'Keys, gates and pits, all moving around. Look down for keys and look ahead for pits.', tip: "Each step: run 1, take a key if one is here, jump if a pit is ahead."}) }
    case 8: { const hp = T(t, 4, 6, 6), atk = T(t, 2, 3, 3), c = T(t, 2, 2, 3), a = ri(5, 6), b = ri(2, 3);
      return vary(32, t, k, () => { const pre = row(a + c, many('gem', c), {min: 0, last: 0}); return {cols: end([...pre, col(1, 'Y'), ...flat(b - 1)], r), foes: [{hp, power: 2, moves: moves(ri(3, 4))}]} },
        N => { const pre = []; return code([`for i in range(${a + c}):`, ...indent([...step, ...CHECK.gem()]), `for i in range(${N}):`, ...indent(CHECK.duel(atk)), `hero.run(${b + 1})`]) },
        {...base, shield: 2, hearts: 2, fixedHearts: true, goal: 'Collect the gems on the way, then win the duel. Everything changes every time.', tip: 'Loop 1: run and take gems. Loop 2: the two duel ifs. Then run to the door.'}) }
    case 9: case 10: { const hp = k === 10 ? T(t, 6, 9, 9) : T(t, 4, 6, 6), a = T(t, 6, 7, 8), b = ri(2, 3), pits = T(t, 1, 2, 2) + (k === 10 ? 0 : 0);
      return vary(32, t, k, () => { const pre = row(a, many('pit', pits), {min: 3, first: 1, last: 0}); return {cols: end([...pre, col(1, 'Y'), ...flat(b - 1)], r), foes: [{hp, power: 2, moves: moves(ri(3, 5))}]} },
        forBody([...CHECK.pit(), ...CHECK.duel(hp > 3 ? (hp % 3 === 0 ? 3 : 2) : hp), "if hero.guard_move() == 'none':", '    hero.run(1)']),
        {...base, shield: 2, hearts: 2, fixedHearts: true, goal: k === 10 ? `The jungle champion! Pits in different places, then a champion with ${hp} hit points.` : 'Pits in different places, then a duel guard.', tip: "One loop with every check: if a pit is ahead, jump. The two duel ifs. If hero.guard_move() == 'none', run 1."}) }
  }
};
// The ifs for a list of kinds, in a sensible order: look down first, then look ahead.
const ORDER = ['gem', 'key', 'chest', 'cracked', 'pit', 'spikes', 'wall', 'guardian', 'guard'];
const checksFor = (kinds, hp) => ORDER.filter(x => kinds.includes(x)).flatMap(x => CHECK[x](hp));
const featsFor = (kinds, counts) => { const f = []; kinds.forEach((x, i) => { const c = counts[i]; for(let j = 0; j < c; j++){ if(x === 'key') f.push('key', 'gate'); else f.push(x) } }); return f };
// Build a row from feature names; keys always come before their gate.
function rowFromNames(len, names, opt){
  const keys = names.filter(x => x === 'key').length, other = shuffle(names.filter(x => x !== 'key' && x !== 'gate'));
  for(let i = 0; i < keys; i++){ const at = ri(0, other.length); other.splice(at, 0, 'key'); other.splice(ri(at + 1, other.length), 0, 'gate') }
  return row(len, other.map(x => FEAT[x]()), opt);
}
// Lesson 33 (n 33): Many ifs in one loop.
L[33] = (t, k) => {
  const r = R(), base = {rescue: r};
  const KINDS = {1: ['gem', 'pit'], 2: ['gem', 'spikes'], 3: ['pit', 'spikes'], 4: ['wall', 'pit'], 5: ['guardian', 'gem'], 6: ['key', 'pit'], 7: ['gem', 'pit', 'wall'], 8: ['guardian', 'spikes', 'gem'], 9: ['gem', 'pit', 'wall', 'spikes'], 10: ['key', 'gem', 'pit', 'wall', 'guardian']}[k];
  const per = T(t, 1, 2, 2), counts = KINDS.map((x, i) => k >= 9 ? (t === 2 && i < 2 ? 2 : 1) : (i === 0 ? per : T(t, 1, 1, 2)));
  let names = featsFor(KINDS, counts); while(names.filter(x => x !== 'gate').length + names.filter(x => x === 'key').length > 6) names.splice(names.findIndex((x, i) => names.indexOf(x) !== i), 1);
  const nf = names.filter(x => x !== 'gate').length + names.filter(x => x === 'key').length, len = nf * 3 + 1;
  const body = [...checksFor(KINDS, 1), 'hero.run(1)'];
  const say = {gem: 'take gems', key: 'take keys', pit: 'jump pits', spikes: 'jump spikes', wall: 'climb walls', guardian: 'beat guardians'};
  const list = KINDS.map(x => say[x]); const txt = list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  return vary(33, t, k, () => ({cols: end(rowFromNames(len, names, {min: 2}), r)}), forBody(body), {...base, hp: 1,
    goal: `Everything is in a new place every time you press Run. One loop with ${n2w(KINDS.length)} ifs: ${txt}.`,
    tip: `Inside the loop: ${KINDS.length} ifs, one after the other (not pushed in under each other), then hero.run(1). Python checks every if each time around.`});
};
// Lesson 34 (n 34): Duel practice with gadgets. Tools first, then one loop with all the checks.
L[34] = (t, k) => {
  const r = R(), base = {rescue: r, gadgets: true, bag: []};
  const PLAN = {
    1: {tools: ['w'], kinds: ['guardian'], hp: 2}, 2: {tools: ['w', 'h'], kinds: ['duel']}, 3: {tools: ['x'], kinds: ['cracked', 'gem']},
    4: {tools: ['w'], kinds: ['guardian', 'pit'], hp: 2}, 5: {tools: ['w', 'h'], kinds: ['duel', 'pit']}, 6: {tools: ['x'], kinds: ['cracked', 'pit', 'gem']},
    7: {tools: ['w', 'h'], kinds: ['duel', 'gem']}, 8: {tools: ['w', 'h'], kinds: ['duel', 'pit', 'spikes']}, 9: {tools: ['w', 'h', 'x'], kinds: ['duel', 'cracked', 'gem', 'pit']},
    10: {tools: ['w', 'h', 'x'], kinds: ['duel', 'cracked', 'pit', 'gem'], boss: true}}[k];
  const duel = PLAN.kinds.includes('duel');
  const hp = PLAN.boss ? T(t, 6, 6, 9) : T(t, 2, 4, 6), atk = hp % 3 === 0 ? 3 : 2;
  const names = []; PLAN.kinds.forEach(x => { const c = x === 'duel' ? (k === 7 && t > 0 ? 2 : 1) : PLAN.kinds.length >= 3 ? 1 : T(t, 1, 2, 2); for(let i = 0; i < c; i++) names.push(x) });
  const len = names.length * 3 + 2;
  const pre = [col(1, 'S')]; PLAN.tools.forEach(tl => { pre.push(...flat(ri(0, 1)), col(1, tl)) });
  const toolCode = lines(walk([...pre, col(1, 'D')], {to: pre.length - 1, item: takeItems(true)}));
  const ahead = [...(PLAN.kinds.includes('gem') ? CHECK.gem() : []), ...(PLAN.kinds.includes('cracked') ? CHECK.cracked() : []), ...(PLAN.kinds.includes('pit') ? CHECK.pit() : []), ...(PLAN.kinds.includes('spikes') ? CHECK.spikes() : []), ...(PLAN.kinds.includes('guardian') ? CHECK.guardian(PLAN.hp) : [])];
  const body = duel ? [...ahead, ...CHECK.duel(atk), "if hero.guard_move() == 'none':", '    hero.run(1)'] : [...ahead, 'hero.run(1)'];
  return vary(34, t, k, () => {
    const rest = row(len, names.map(x => x === 'duel' ? P.Y() : FEAT[x]()), {min: 2}).slice(1);
    const nY = names.filter(x => x === 'duel').length;
    return {cols: end([...pre, ...rest], PLAN.boss ? R(['dragon']) : r), ...(duel ? {foes: Array(nY).fill(0).map(() => ({hp, power: 2, moves: moves(ri(3, 5))}))} : {})};
  }, N => code([...toolCode, `for i in range(${N}):`, ...indent(body)]), {...base, hp: PLAN.hp || 1, shield: duel ? 2 : undefined, hearts: duel ? 2 : undefined, fixedHearts: duel,
    ...(PLAN.boss ? {material: 'fire', rescue: R(['dragon'])} : {}),
    goal: (PLAN.boss ? 'The fire crystal 🔥 is behind the champion! ' : '') + `Pick up your ${PLAN.tools.map(x => ({w: 'sword', h: 'shield', x: 'pickaxe'})[x]).join(' and ')} first. Then one loop with every check, because everything moves each time.`,
    tip: duel ? "Take the tools before the loop. In the loop: the ifs for the traps, the two duel ifs, and if hero.guard_move() == 'none': hero.run(1)." : 'Take the tools before the loop. In the loop: one if for each thing, then hero.run(1).'});
};

// ======================= Unit 4: if / else =======================
const IFE = {
  pit: ["if hero.ahead() == 'pit':", '    hero.jump()'], wall: ["if hero.ahead() == 'wall':", '    hero.climb()'], spikes: ["if hero.ahead() == 'spikes':", '    hero.jump()'],
  gem: ["if hero.here() == 'gem':", '    hero.take()'], key: ["if hero.here() == 'key':", '    hero.take()'], chest: ["if hero.here() == 'chest':", '    hero.take()'],
  cracked: ["if hero.ahead() == 'cracked':", '    pickaxe.mine()'],
  guard: hp => ["if hero.ahead() == 'guard':", `    sword.attack(${hp})`], guardian: hp => ["if hero.ahead() == 'guardian':", ...Array(hp || 1).fill('    hero.attack()')],
};
// if / elif / elif / else: the first kind is the if, the rest are elifs, else runs 1.
function chain(kinds, hp){
  const out = [];
  kinds.forEach((x, i) => { const c = typeof IFE[x] === 'function' ? IFE[x](hp) : IFE[x].slice(); if(i > 0) c[0] = 'el' + c[0]; out.push(...c) });
  out.push('else:', '    hero.run(1)');
  return out;
}
function decide(n, t, k, kinds, spec, opt = {}){
  const r = spec.rescue, counts = kinds.map((x, i) => opt.counts ? opt.counts[i] : kinds.length >= 4 ? 1 + (i === 0 && t === 2 ? 1 : 0) : T(t, 1, 2, 2) + (i === 0 && t === 2 ? 1 : 0));
  const names = featsFor(kinds, counts), len = names.length * 2 + T(t, 3, 3, 4);
  const pre = opt.tools ? (() => { const p = [col(1, 'S')]; opt.tools.forEach(tl => p.push(...flat(ri(0, 1)), col(1, tl))); return p })() : null;
  const toolCode = pre ? lines(walk([...pre, col(1, 'D')], {to: pre.length - 1, item: takeItems(true)})) : [];
  const body = chain(opt.order || kinds.filter(x => x !== 'gate'), spec.hp);
  return vary(n, t, k, () => { const rw = rowFromNames(len, names.map(x => x === 'wall2' ? 'wall' : x), {min: 1}); return {cols: end(pre ? [...pre, ...rw.slice(1)] : rw, r), ...(opt.foes ? {foes: opt.foes(names)} : {})} },
    N => code([...toolCode, `for i in range(${N}):`, ...indent(body)]), spec);
}
// Lesson 4 (n 4): if / elif / else. elif arrives at level 4 (like the classroom lesson).
L[4] = (t, k) => {
  const base = {rescue: R()};
  const say = 'Python checks from the top and does the first one that is True. Only one of them happens each time around the loop.';
  switch(k){
    case 1: return decide(4, t, k, ['pit'], {...base, goal: 'Pits in new places every time. If a pit is ahead, jump. Else, run 1.', tip: "if hero.ahead() == 'pit': hero.jump(), else: hero.run(1). Line else: up with its if.", start: t === 0 ? "for i in range(1):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        \n" : ''}, {counts: [T(t, 2, 3, 4)]});
    case 2: return decide(4, t, k, ['wall'], {...base, goal: 'Stone blocks in new places. If a wall is ahead, climb. Else, run 1.', tip: "if hero.ahead() == 'wall': hero.climb(), else: hero.run(1)."}, {counts: [T(t, 2, 3, 4)]});
    case 3: return decide(4, t, k, ['gem'], {...base, goal: 'Gems in new places. If you stand on a gem, take it. Else, run 1.', tip: "if hero.here() == 'gem': hero.take(), else: hero.run(1). Taking a gem uses one turn of the loop."}, {counts: [T(t, 2, 3, 4)]});
    case 4: return decide(4, t, k, ['pit', 'wall'], {...base, goal: 'Pits AND walls. Use if, elif and else to pick one of three moves.', tip: 'if pit: jump. elif wall: climb. else: run 1. ' + say});
    case 5: { const hp = T(t, 2, 3, 3); return decide(4, t, k, ['pit', 'guard'], {...base, hp, goal: `Pits and temple guards with ${hp} hit points. Decide each time: jump, fight or run.`, tip: `if pit: jump. elif guard: sword.attack(${hp}). else: run 1.`}, {foes: names => names.filter(x => x === 'guard').map(() => ({hp, power: 0}))}) }
    case 6: return decide(4, t, k, ['gem', 'pit'], {...base, goal: 'Gems to take and pits to jump, all over the place.', tip: "if hero.here() == 'gem': take. elif hero.ahead() == 'pit': jump. else: run 1."});
    case 7: return decide(4, t, k, ['spikes', 'pit', 'wall'], {...base, goal: 'Spikes, pits and walls. Four choices: two elifs.', tip: 'if spikes: jump. elif pit: jump. elif wall: climb. else: run 1.'});
    case 8: { const hp = T(t, 1, 2, 3); return decide(4, t, k, ['pit', 'wall', 'guard'], {...base, hp, goal: 'Pits, walls and guards. The longest decision yet.', tip: `if pit: jump. elif wall: climb. elif guard: sword.attack(${hp}). else: run 1.`}, {foes: names => names.filter(x => x === 'guard').map(() => ({hp, power: 0}))}) }
    case 9: return decide(4, t, k, ['wall', 'pit', 'spikes'], {...base, goal: 'Up and down the temple steps, with traps on the way.', tip: 'Running off a block is safe. if wall: climb. elif pit: jump. elif spikes: jump. else: run 1.'});
    case 10: { const hp = T(t, 1, 2, 2); return decide(4, t, k, ['gem', 'pit', 'wall', 'guardian'], {...base, hp, rescue: R(['brother']), goal: 'The decision temple: gems, pits, walls and guardians, all in new places.', tip: 'One if, then elifs for every other thing, then else: run 1.'}) }
  }
};
// Lesson 24 (n 24): Decision practice with gadgets.
L[24] = (t, k) => {
  const base = {rescue: R(), gadgets: true, bag: []};
  const P24 = {1: [['x'], ['cracked', 'wall']], 2: [[], ['key', 'pit']], 3: [['w'], ['guardian', 'pit']], 4: [['r'], ['tall', 'pit']], 5: [['x', 'w'], ['cracked', 'guardian']],
    6: [['x'], ['gem', 'cracked', 'wall']], 7: [[], ['chest', 'pit', 'spikes']], 8: [['w', 'x', 'r'], ['guardian', 'cracked', 'tall']], 9: [['w', 'x'], ['gem', 'cracked', 'pit', 'guardian']],
    10: [['w', 'x', 'r'], ['gem', 'cracked', 'tall', 'pit', 'guardian']]}[k];
  const tools = P24[0], kinds = P24[1].map(x => x === 'tall' ? 'tall' : x), order = kinds.map(x => x === 'tall' ? 'wall' : x);
  const spec = {...base, hp: 2, goal: (k === 10 ? 'The hard wood 🪵 for the blade handle is behind this door! ' : '') + (tools.length ? 'Collect your gadgets first. ' : '') + 'Then decide at every step: everything moves around each time.',
    tip: (tools.length ? 'Take the gadgets before the loop. ' : '') + 'In the loop: if, then elif for each other thing, then else: hero.run(1).'};
  if(k === 10) Object.assign(spec, {material: 'wood', rescue: R(['brother'])});
  return decide(24, t, k, kinds, spec, {tools: tools.length ? tools : null, order, counts: kinds.map(() => k >= 9 ? 1 : T(t, 1, 2, 2))});
};
FEAT.tall = () => [col(3)];
IFE.tall = IFE.wall;
// Lesson 35 (n 35): or joins two checks.
L[35] = (t, k) => {
  const r = R(), base = {rescue: r};
  const OR = {
    jump: ["if hero.ahead() == 'pit' or hero.ahead() == 'spikes':", '    hero.jump()'],
    take: ["if hero.here() == 'gem' or hero.here() == 'key':", '    hero.take()'],
    fight: ["if hero.ahead() == 'guard' or hero.ahead() == 'guardian':", '    sword.attack(1)'],
  };
  const plan = {1: ['jump'], 2: ['take', 'jump'], 3: ['fight'], 4: ['jump', 'wall'], 5: ['duel', 'fight'], 6: ['take', 'jump', 'wall'], 7: ['take', 'jump', 'fight'], 8: ['duel', 'jump'], 9: ['take', 'jump', 'fight', 'wall'], 10: ['duel', 'take', 'jump']}[k];
  const names = [];
  const cnt = () => plan.length >= 2 ? 1 : T(t, 1, 2, 2);
  plan.forEach(p => { if(p === 'jump') for(let i = 0; i < cnt(); i++) names.push('pit', 'spikes'); if(p === 'take') for(let i = 0; i < cnt(); i++) names.push('gem', 'key'); if(p === 'fight') for(let i = 0; i < cnt(); i++) names.push('guard', 'guardian'); if(p === 'wall') names.push('wall'); if(p === 'duel') names.push('duel') });
  const duel = plan.includes('duel');
  const body = [];
  plan.filter(p => p !== 'duel').forEach((p, i) => { const c = p === 'wall' ? IFE.wall.slice() : OR[p].slice(); if(i > 0) c[0] = 'el' + c[0]; body.push(...c) });
  if(duel) body.unshift("if hero.guard_move() == 'sword':", '    shield.defend(2)', "elif hero.guard_move() == 'shield':", '    sword.attack(2)'), body[4] = body[4].replace(/^if/, 'elif');
  body.push('else:', '    hero.run(1)');
  const len = (names.length + names.filter(x => x === 'key').length) * 2 + 3;
  const gadget = duel ? {gadgets: true, bag: ['sword', 'shield'], shield: 2, hearts: 3, fixedHearts: true} : {};
  return vary(35, t, k, () => { const rw = rowFromNames(len, names.map(x => x === 'duel' ? 'duel' : x), {min: 1}); const nW = names.filter(x => x === 'guard').length;
    return {cols: end(rw, k === 10 ? true : r), foes: names.filter(x => x === 'guard' || x === 'duel').length ? rw.filter(c => c.o === 'W' || c.o === 'Y').map(c => c.o === 'Y' ? {hp: 4, power: 1, moves: moves(ri(3, 4))} : {hp: 1, power: 0}) : undefined} },
    N => code([`for i in range(${N}):`, ...indent(body)]), {...base, ...gadget, hp: 1, ...(k === 10 ? {rescue: R(['dragon'])} : k === 7 ? {rescue: R(['dragon'])} : {}),
      goal: (k === 7 || k === 10 ? 'A baby dragon is lost in the river temple! ' : '') + 'With or, one if checks two things at once. ' + {jump: 'Pits and spikes both mean jump.', take: 'Gems and keys both mean take.', fight: 'Guards and guardians both fall to one sword swing.', duel: 'And a duel guard to read.', wall: 'Climb the walls.'}[plan[plan.length - 1]],
      tip: "or is True when at least one side is True: if hero.ahead() == 'pit' or hero.ahead() == 'spikes': hero.jump(). Then elif for the next thing, and else: hero.run(1)."});
};

// ======================= Unit 5: while =======================
const W_DOOR = body => code(["while hero.ahead() != 'door':", ...indent(body), 'hero.run(1)']);
// Lesson 5 (n 5): while loops in the Lava Caves.
L[5] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'lava'};
  const L0 = T(t, 6, 8, 10), lens = () => L0 + ri(0, 4);
  const v = (names, extra = {}) => () => ({cols: end(rowFromNames(Math.max(lens(), names.length * 2 + 3), names, {min: 1}), r), ...extra});
  switch(k){
    case 1: return vary(5, t, k, v([]), W_DOOR(['hero.run(1)']), {...base, goal: 'The cave is a different length every time. Keep running while the door is not ahead.', tip: "while hero.ahead() != 'door': hero.run(1). Then one more hero.run(1) to step in. != means is not."});
    case 2: { const c = T(t, 2, 3, 4); return vary(5, t, k, v(Array(c).fill('gem')), code(['while hero.gems_left() > 0:', '    hero.run(1)', ...indent(IFE.gem), "while hero.ahead() != 'door':", '    hero.run(1)', 'hero.run(1)']), {...base, goal: 'Gems in new places. Keep going while there are gems left, then go to the door.', tip: "while hero.gems_left() > 0: run 1 and take a gem if you stand on one. Then a second while loop to the door."}) }
    case 3: case 7: case 10: { const gear = {3: 'flame', 7: 'fire', 10: 'axe'}[k];
      const extra = k === 3 ? [] : k === 7 ? ['gem', 'gem'] : ['gem', 'pit', 'guard'];
      const ref = k === 3 ? code(["while hero.here() != 'chest':", '    hero.run(1)', 'hero.take()', "while hero.ahead() != 'door':", '    hero.run(1)', 'hero.run(1)'])
        : code(["while hero.ahead() != 'door':", ...indent([...IFE.chest, ...(k === 7 ? ['elif hero.here() == \'gem\':', '    hero.take()'] : ['elif hero.here() == \'gem\':', '    hero.take()', "elif hero.ahead() == 'pit':", '    hero.jump()', "elif hero.ahead() == 'guard':", '    sword.attack(2)']), 'else:', '    hero.run(1)']), 'hero.run(1)']);
      return vary(5, t, k, () => { const rw = rowFromNames(Math.max(lens(), 8 + extra.length * 2), ['chest', ...extra], {min: 1}); return {cols: end(rw, r), ...(extra.includes('guard') ? {foes: [{hp: 2, power: 0}]} : {})} }, ref,
        {...base, chest: gear, goal: 'A treasure chest is hidden in the cave' + (extra.length ? ', with gems' + (k === 10 ? ', a pit and a guard' : '') : '') + '. The door stays shut until you open it. ' + (k === 3 ? '' : 'Everything moves each time.'),
          tip: k === 3 ? "while hero.here() != 'chest': hero.run(1). Then hero.take(). Then run while the door is not ahead, and one more step." : "One while loop to the door: open the chest and take gems when you stand on them, otherwise jump, fight or run."}) }
    case 4: return vary(5, t, k, v(Array(T(t, 2, 3, 3)).fill('pit')), W_DOOR([...IFE.pit, 'else:', '    hero.run(1)']), {...base, goal: 'Lava pits in new places, and the cave is a new length every time.', tip: "while hero.ahead() != 'door': if a pit is ahead, jump, else run 1. Then step into the door."});
    case 5: { const c = T(t, 2, 3, 3); return vary(5, t, k, v(Array(c).fill('guard'), {foes: Array(c).fill(0).map(() => ({hp: 2, power: 0}))}), W_DOOR([...IFE.guard(2), 'else:', '    hero.run(1)']), {...base, goal: 'Guards with 2 hit points stand in new spots each time. Keep going until the door is ahead.', tip: "while hero.ahead() != 'door': if a guard is ahead, sword.attack(2), else run 1."}) }
    case 6: return vary(5, t, k, v(['wall', 'pit', ...(t ? ['spikes', 'wall'] : [])]), W_DOOR(chain(['pit', 'spikes', 'wall'])), {...base, goal: 'Walls, pits and spikes, in a cave that changes every time.', tip: 'Inside while: if pit, jump. elif spikes, jump. elif wall, climb. else run 1.'});
    case 8: { const c = T(t, 1, 2, 2); return vary(5, t, k, () => { const rw = rowFromNames(Math.max(lens(), 9), Array(c).fill('guard'), {min: 2}); return {cols: end(rw, r), foes: Array(c).fill(0).map(() => ({hp: 3 * ri(2, 4), power: 2}))} },
      W_DOOR(["if hero.ahead() == 'guard':", "    while hero.ahead() == 'guard':", '        shield.defend(2)', '        sword.attack(3)', 'else:', '    hero.run(1)']), {...base, shield: 2, hearts: 2, fixedHearts: true, goal: 'Captains in new places, and their hit points change every time. Fight each one while it is still standing.', tip: "A while inside a while: while hero.ahead() == 'guard': shield.defend(2), sword.attack(3)."}) }
    case 9: return vary(5, t, k, v(['gem', 'guardian', 'pit', 'wall', ...(t === 2 ? ['gem'] : [])]), W_DOOR(chain(['gem', 'pit', 'wall', 'guardian'], 2)), {...base, hp: 2, goal: 'Gems, guardians, pits and walls in a cave of changing length.', tip: 'One while loop with if, elifs and else inside.'});
  }
};
// Lesson 25 (n 25): While practice with gadgets.
L[25] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'lava', gadgets: true, bag: []};
  const PL = {1: [['x'], ['cracked']], 2: [['w'], ['guardian']], 3: [[], ['gem', 'pit'], 'gems'], 4: [['r'], ['tall', 'pit']], 5: [[], ['key', 'pit']],
    6: [['w', 'h'], ['captain']], 7: [[], ['chest', 'chest', 'pit']], 8: [['w', 'x'], ['guardian', 'cracked']], 9: [['w', 'x', 'r'], ['guardian', 'cracked', 'tall', 'gem']], 10: [['w', 'x', 'r'], ['gem', 'cracked', 'tall', 'pit', 'guardian']]}[k];
  const [tools, kinds, mode] = PL;
  const names = []; kinds.forEach(x => { const c = kinds.length >= 3 ? 1 : kinds.length === 2 ? T(t, 1, 2, 2) : T(t, 1, 2, 3); for(let i = 0; i < c; i++) names.push(x === 'captain' ? 'guard' : x) });
  const len = (names.length + names.filter(x => x === 'key').length) * 2 + T(t, 4, 5, 6);
  const pre = [col(1, 'S')]; tools.forEach(tl => pre.push(...flat(ri(0, 1)), col(1, tl)));
  const toolCode = tools.length ? lines(walk([...pre, col(1, 'D')], {to: pre.length - 1, item: takeItems(true)})) : [];
  let ref;
  if(mode === 'gems') ref = code(['while hero.gems_left() > 0:', ...indent([...IFE.gem, ...IFE.pit.map((l, i) => i ? l : 'el' + l), 'else:', '    hero.run(1)']), "while hero.ahead() != 'door':", '    hero.run(1)', 'hero.run(1)']);
  else if(kinds[0] === 'captain') ref = code([...toolCode, "while hero.ahead() != 'door':", ...indent(["if hero.ahead() == 'guard':", "    while hero.ahead() == 'guard':", '        shield.defend(2)', '        sword.attack(3)', 'else:', '    hero.run(1)']), 'hero.run(1)']);
  else ref = code([...toolCode, "while hero.ahead() != 'door':", ...indent(chain(kinds.map(x => x === 'tall' ? 'wall' : x).filter((x, i, a) => a.indexOf(x) === i), 2)), 'hero.run(1)']);
  return vary(25, t, k, () => { const rw = rowFromNames(len + ri(0, 3), names, {min: 1}); const cols = end(tools.length ? [...pre, ...rw.slice(1)] : rw, r);
    return {cols, ...(kinds[0] === 'captain' ? {foes: names.map(() => ({hp: 3 * ri(2, 3), power: 2}))} : {})} }, ref,
    {...base, hp: 2, ...(kinds[0] === 'captain' ? {shield: 2, hearts: 2, fixedHearts: true} : {}),
      goal: (tools.length ? 'Collect your gadgets, then keep' : 'Keep') + ' going while the door is not ahead. Everything changes every time you press Run' + (mode === 'gems' ? ': take gems while there are gems left.' : '.'),
      tip: mode === 'gems' ? "while hero.gems_left() > 0: take, jump or run. Then a second while loop to the door." : (tools.length ? 'Take the gadgets first. ' : '') + "while hero.ahead() != 'door': with if, elifs and else inside. Then one more hero.run(1)."});
};
// Lesson 36 (n 36): Until (while not ...). Floodgate wheels, the forge, the Temple Blade and the Gate Keeper.
L[36] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'flood'};
  const lenB = T(t, 6, 8, 10);
  switch(k){
    case 1: { const c = T(t, 1, 2, 3); return vary(36, t, k, () => ({cols: end(rowFromNames(lenB + ri(0, 4), Array(c).fill('gem'), {min: 0}), r)}),
      code(["while not hero.ahead() == 'door':", '    hero.run(1)', ...indent(IFE.gem), 'hero.run(1)']), {...base, goal: 'Repeat UNTIL the door is ahead: run 1 and take any gem you land on.', tip: "while not hero.ahead() == 'door': hero.run(1) and if hero.here() == 'gem': hero.take(). Then step in."}) }
    case 2: return vary(36, t, k, () => { const a = ri(1, 4), b = ri(2, 4) + t; const top = [col(3), col(3, 'D'), col(3, 'c'), col(3)]; return {cols: [col(1, 'S'), ...flat(a), col(1, 'r'), ...flat(b), ...top]} },
      code(["while not hero.here() == 'rope':", '    hero.run(1)', 'hero.take()', "while not hero.ahead() == 'wall':", '    hero.run(1)', 'hero.climb()', 'hero.run(1)']),
      {...base, gadgets: true, bag: [], goal: 'The exit is up on a tall wall. Run until you stand on the rope and take it. Then run until the wall, climb and step in.', tip: "while not hero.here() == 'rope': run 1. Take it. while not hero.ahead() == 'wall': run 1. Climb, then run 1."});
    case 3: return vary(36, t, k, () => { const a = ri(1, 4); return {cols: end([col(1, 'S'), ...flat(a), col(1, 'V'), ...flat(ri(1, 3) + t)], r), wheels: [ri(2, 5 + t)]} },
      code(["while not hero.here() == 'wheel':", '    hero.run(1)', 'while not hero.water_off():', '    hero.turn_wheel()', "while not hero.ahead() == 'door':", '    hero.run(1)', 'hero.run(1)']),
      {...base, goal: 'The door is under water! Walk onto the floodgate wheel and turn it until the water is off. It needs a different number of turns every time.', tip: "Walk until you stand on the wheel. Then while not hero.water_off(): hero.turn_wheel(). Then go to the door."});
    case 4: case 5: case 6: { const nW = k === 4 ? T(t, 2, 2, 3) : T(t, 1, 2, 2), extra = k === 4 ? [] : k === 5 ? ['gem', 'pit'] : ['gem', 'gem', 'pit'];
      const body = ['if hero.here() == \'wheel\':', '    while not hero.water_off():', '        hero.turn_wheel()', ...(extra.includes('gem') ? IFE.gem : []), ...(extra.includes('pit') ? [...IFE.pit, 'else:', '    hero.run(1)'] : ['hero.run(1)'])];
      return vary(36, t, k, () => { const rw = rowFromNames(nW * 2 + extra.length * 2 + 4 + ri(0, 2), [...Array(nW).fill('wheel'), ...extra], {min: 1}); return {cols: end(rw, k === 6 ? true : r), wheels: Array(nW).fill(0).map(() => ri(2, 5))} },
        code(["while not hero.ahead() == 'door':", ...indent(body), 'hero.run(1)']), {...base, ...(k === 6 ? {rescue: R(['turtle'])} : {}),
          goal: (k === 6 ? 'A sea turtle is trapped by the rising water! ' : '') + `Shut every floodgate${extra.length ? ', take every gem and jump the pits' : ''}. The wheels move and need different turns every time.`,
          tip: "Until the door is ahead: if you stand on a wheel, turn it until the water is off. " + (extra.length ? 'Take gems, then jump or run.' : 'Then run 1.')}) }
    case 7: case 8: case 9: { const makes = {7: 'pickaxe', 8: 'sword', 9: 'blade'}[k];
      const after = k === 7 ? [col(1, '%', '#'), col()] : k === 8 ? [col(1, 'W'), col()] : [col(0), col()];
      const afterCode = k === 7 ? ['pickaxe.mine()', 'hero.run(3)'] : k === 8 ? ['sword.attack(3)', 'hero.run(3)'] : ['hero.jump()', 'hero.run(1)'];
      return vary(36, t, k, () => ({cols: [col(1, 'S'), ...flat(1), col(1, 'A'), ...flat(1), ...after, col(1, 'D'), col(1, 'c'), col()], heat: ri(2, 4 + t), forge: ri(3, 5 + t)}),
        code(['hero.run(2)', 'while not hero.forge_hot():', '    hero.pump()', 'while not hero.ready():', '    hero.hammer()', 'hero.run(1)', ...afterCode]),
        {...base, theme: 'lava', gadgets: true, bag: [], makes, ...(k === 8 ? {foes: [{hp: 3, power: 0}]} : {}), ...(k === 9 ? {forgesBlade: true, rescue: R(['kids'])} : {}),
          goal: k === 9 ? 'This is it! Your hammer, iron ore, fire crystal and hard wood go into the forge. Heat it until it is hot, hammer until the Temple Blade is ready, then jump the lava to the door.'
            : `Make a ${makes} at the forge: pump until it is hot, then hammer until it is ready. It needs a different number of pumps and hits every time. Then use it!`,
          tip: 'hero.run(2) onto the anvil. while not hero.forge_hot(): hero.pump(). while not hero.ready(): hero.hammer(). ' + (k === 7 ? 'Then mine the cracked block.' : k === 8 ? 'Then beat the guard with sword.attack(3).' : 'Then hero.run(1) and hero.jump().')}) }
    case 10: return vary(36, t, k, () => { const a = ri(3, 6), hp = 5 * ri(2, 3 + t); return {cols: [col(1, 'S'), ...flat(a - 1), col(1, 'K'), ...flat(1), col(1, 'D'), col()], keeperHp: hp, keeperMoves: moves(ri(3, 6))} },
      code(["while not hero.ahead() == 'guard':", '    hero.run(1)', "while hero.ahead() == 'guard':", ...indent(["if hero.guard_move() == 'sword':", '    shield.defend(2)', 'else:', '    sword.attack(5)']), 'hero.run(3)']),
      {...base, theme: 'jungle', blade: true, sword: 5, shield: 2, hearts: 3, fixedHearts: true, keeperWin: true, rescue: undefined, goal: 'Back at the gate with the Temple Blade! Walk until the Gate Keeper is ahead. Then fight until it falls: shield up when it swings, strike with sword.attack(5) when it hides behind its shield.', tip: "while not hero.ahead() == 'guard': run 1. Then while hero.ahead() == 'guard': if hero.guard_move() == 'sword': shield.defend(2), else: sword.attack(5). Then run to the door."});
  }
};
FEAT.wheel = () => [col(1, 'V')];

// ======================= Unit 6: Variables =======================
// A tracer builds the map from the explorer's moves (the reference program is written next to it).
function tracer(){
  const c = [col(1, 'S')]; let x = 0;
  const at = i => { while(c.length <= i) c.push(col()); return c[i] };
  const tr = {
    get x(){ return x }, cols: c,
    run(n){ at(x + n); x += n; return tr },
    jump(){ at(x + 2); c[x + 1] = col(0); x += 2; return tr },
    here(ch){ at(x); c[x] = col(1, ch); return tr },
    ahead(ch){ at(x + 1); c[x + 1] = ch === '%' ? col(1, '%', '#') : col(1, ch); return tr },
    gap(w){ at(x + w + 1); for(let i = 1; i <= w; i++) c[x + i] = col(0); return tr },
    walk(n, f){ for(let i = 0; i < n; i++){ x++; at(x); if(f) f(x, i) } return tr },
    done(r){ at(x); c[x] = col(1, 'D'); return c.concat(r ? [col(1, 'c'), col()] : [col()]) },
  };
  return tr;
}
// Random cells along a stretch: returns how many of each were placed. place(ch) at the hero's square.
function scatter(tr, len, items, opt = {}){
  const got = {}; let i = 0;
  const spots = shuffle(Array.from({length: len}, (_, j) => j)).slice(0, items.length).sort((a, b) => a - b);
  for(let j = 0; j < len; j++){
    tr.run(1);
    const s = spots.indexOf(j); if(s >= 0){ const ch = items[s]; tr.here(ch); got[ch] = (got[ch] || 0) + 1 }
  }
  return got;
}
const VAR = {need: 'var'};
// Lesson 37 (n 37): Store a number. steps = 3, n = hero.read(), hero.build(gap), hero.unlock(code).
L[37] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'sky', ...VAR};
  switch(k){
    case 1: { const a = ri(2, 4), reps = T(t, 3, 3, 4), tr = tracer(); for(let i = 0; i < reps; i++){ tr.run(a); if(i < reps - 1) tr.jump() }
      const ls = ['steps = ' + a]; for(let i = 0; i < reps; i++){ ls.push('hero.run(steps)'); if(i < reps - 1) ls.push('hero.jump()') }
      return mk(37, t, k, {cols: tr.done(r), ref: code(ls), ...base, varHint: String(a), goal: `Every part of this sky bridge is ${a} squares long. Store the number once in a variable, then use it ${reps} times.`, tip: `steps = ${a}, then hero.run(steps), hero.jump(), hero.run(steps)... A variable is a name for a number.`, start: 'steps = \n'}) }
    case 2: { const a = ri(2, 3), h = ri(2, 3), reps = T(t, 2, 3, 3), tr = tracer(); for(let i = 0; i < reps; i++){ tr.run(a - 1).ahead('W').run(1) } tr.run(ri(1, 2));
      const ls = ['steps = ' + a, 'hits = ' + h]; for(let i = 0; i < reps; i++) ls.push(`hero.run(${i === 0 ? 'steps - 1' : 'steps'})`, 'sword.attack(hits)');
      const fin = tr.x - (a * reps); ls.push(`hero.run(${fin + 1})`);
      return mk(37, t, k, {cols: tr.done(r), ref: code(ls.map(l => l === 'hero.run(steps - 1)' && a === 1 ? null : l).filter(Boolean)), ...base, foes: Array(reps).fill(0).map(() => ({hp: h, power: 0})), varHint: String(a),
        goal: `Sky guards stand ${a} squares apart, and each has ${h} hit points. Use two variables: one for the steps and one for the hits.`, tip: `steps = ${a} and hits = ${h}. Then hero.run(steps) and sword.attack(hits), again and again.`}) }
    case 3: { const two = t > 0;
      return vary(37, t, k, () => { const tr = tracer(), s = [ri(2, 6)]; tr.run(1).here('?').run(s[0]); if(two){ s.push(ri(2, 5)); tr.here('?').run(s[1]) } return {cols: tr.done(r), signs: s} },
        code(['hero.run(1)', 'n = hero.read()', 'hero.run(n)', ...(two ? ['n = hero.read()', 'hero.run(n)'] : [])]),
        {...base, goal: 'A clue stone ❓ says how far the door is. The number changes every time, so read it into a variable.', tip: 'Stand on the clue stone. n = hero.read() stores its number in n. Then hero.run(n).' + (two ? ' Do it again at the second stone.' : '')}) }
    case 4: case 5: { const two = k === 5 && t > 0;
      return vary(37, t, k, () => { const tr = tracer(), s = []; tr.run(1).here('?'); const e = 2; const w = ri(1, 3 + t); s.push(w); tr.run(e).gap(w).run(w + 1);
        if(k === 5){ tr.run(w); if(two){ const w2 = ri(1, 3); s.push(w2); tr.here('?').run(1).gap(w2).run(w2 + 1) } } else tr.run(2);
        return {cols: tr.done(r), signs: s} },
        code(['hero.run(1)', 'gap = hero.read()', 'hero.run(2)', 'hero.build(gap)', 'hero.run(gap + 1)', ...(k === 5 ? ['hero.run(gap)', ...(two ? ['gap = hero.read()', 'hero.run(1)', 'hero.build(gap)', 'hero.run(gap + 1)'] : [])] : ['hero.run(2)'])]),
        {...base, goal: k === 4 ? 'The sky bridge is broken! The clue stone says how wide the gap is. Build that many planks.' : 'The clue is the gap width. After the bridge, the door is just as far away as the gap is wide.' + (two ? ' Then a second gap!' : ''),
          tip: 'gap = hero.read(), walk to the edge, hero.build(gap), then hero.run(gap + 1) to cross. You can do math with variables.'}) }
    case 6: case 7: case 8: { const sum = k === 8, f = ri(2, 3);
      return vary(37, t, k, () => { const tr = tracer(), a = ri(2, 7), b = ri(1, 6); tr.run(1).here('?'); if(sum) tr.run(2).here('?'); tr.run(2).ahead('$').run(f);
        return {cols: tr.done(r), signs: sum ? [a, b] : [a], code: k === 6 ? a : k === 7 ? a * 2 : a + b} },
        code(['hero.run(1)', sum ? 'a = hero.read()' : 'n = hero.read()', ...(sum ? ['hero.run(2)', 'b = hero.read()'] : []), 'hero.run(2)', `hero.unlock(${k === 6 ? 'n' : k === 7 ? 'n * 2' : 'a + b'})`, `hero.run(${f})`]),
        {...base, codeHint: k === 6 ? 'The vault code is the number on the clue stone.' : k === 7 ? 'The vault code is double the clue: n * 2.' : 'The vault code is the two clues added together: a + b.',
          goal: k === 6 ? 'A vault door 🔒 blocks the way. The clue stone has its code, and the code changes every time.' : k === 7 ? 'The vault code is DOUBLE the clue. In Python, * means times.' : 'Two clue stones. The vault code is the two numbers added together.',
          tip: k === 8 ? 'a = hero.read() at the first stone, b = hero.read() at the second. Walk up to the vault and hero.unlock(a + b).' : `n = hero.read(), walk up to the vault, then hero.unlock(${k === 6 ? 'n' : 'n * 2'}).`}) }
    case 9: { const f = 2;
      return vary(37, t, k, () => { const tr = tracer(), w = ri(1, 3 + t), c = ri(3, 9); tr.run(1).here('?').run(1).gap(w).run(w + 1).here('?').run(2).ahead('$').run(f); return {cols: tr.done(r), signs: [w, c], code: c} },
        code(['hero.run(1)', 'gap = hero.read()', 'hero.run(1)', 'hero.build(gap)', 'hero.run(gap + 1)', 'code = hero.read()', 'hero.run(2)', 'hero.unlock(code)', `hero.run(${f})`]),
        {...base, codeHint: 'The vault code is on the second clue stone.', goal: 'First a broken bridge, then a vault. Each has its own clue stone, and the numbers change every time.', tip: 'gap = hero.read(), build and cross. Then code = hero.read() and hero.unlock(code).'}) }
    case 10: { const f = 2;
      return vary(37, t, k, () => { const tr = tracer(), h = ri(1, 3), w = ri(1, 3), a = ri(2, 5), b = ri(2, 5); tr.run(1).here('?').run(1).ahead('W').run(2).here('?').run(1).gap(w).run(w + 1).here('?').run(2).ahead('$').run(f);
        return {cols: tr.done(r), signs: [h, w, a], foes: [{hp: h, power: 0}], code: a * w} },
        code(['hero.run(1)', 'hits = hero.read()', 'hero.run(1)', 'sword.attack(hits)', 'hero.run(2)', 'gap = hero.read()', 'hero.run(1)', 'hero.build(gap)', 'hero.run(gap + 1)', 'n = hero.read()', 'hero.run(2)', 'hero.unlock(n * gap)', `hero.run(${f})`]),
        {...base, rescue: R(['kids']), codeHint: 'The vault code is the last clue times the gap width.', goal: 'The sky fortress: the first clue is the guard\'s hit points, the second is the gap, and the vault code is the last clue TIMES the gap.', tip: 'hits = hero.read(), sword.attack(hits). gap = hero.read(), build, cross. n = hero.read(), hero.unlock(n * gap).'}) }
  }
};
// Lesson 38 (n 38): Change it. Counters with += and -=.
const UNTIL_VAULT = body => ["while hero.ahead() != 'vault':", ...indent(body)];
L[38] = (t, k) => {
  const r = R(), base = {rescue: r, theme: k <= 3 || k === 7 ? 'sky' : 'mine', ...VAR};
  const len = T(t, 6, 8, 10), f = 2;
  const take = (name, ch, inc = 1) => [`if hero.here() == '${ch}':`, '    hero.take()', `    ${name} += ${inc}`];
  switch(k){
    case 1: return vary(38, t, k, () => { const tr = tracer(), n = ri(1, 3 + t); const g = scatter(tr, len, Array(n).fill('*')); tr.ahead('$').run(f); return {cols: tr.done(r), code: g['*']} },
      code(['crystals = 0', ...UNTIL_VAULT(['hero.run(1)', ...take('crystals', 'gem')]), 'hero.unlock(crystals)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many crystals you took.', goal: 'Crystals in new places every time. Take and count every crystal: the vault code is how many you found.', tip: "crystals = 0 before the loop. Until the vault is ahead: run 1, and if you stand on a crystal, take it and crystals += 1. Then hero.unlock(crystals).", start: t === 0 ? 'crystals = 0\n' : ''});
    case 2: return vary(38, t, k, () => { const tr = tracer(); let jumps = 0; const n = ri(1, 3 + t); const spots = shuffle(Array.from({length: len - 2}, (_, i) => i)).slice(0, n).sort((a, b) => a - b); let j = 0;
        tr.run(1); for(let i = 0; i < len - 2; i++){ if(spots.includes(i) && j < n){ tr.jump(); jumps++; j++ } else tr.run(1) } tr.ahead('$').run(f); return {cols: tr.done(r), code: jumps} },
      code(['jumps = 0', ...UNTIL_VAULT(["if hero.ahead() == 'pit':", '    hero.jump()', '    jumps += 1', 'else:', '    hero.run(1)']), 'hero.unlock(jumps)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many pits you jumped.', goal: 'Count your jumps! The vault code is the number of pits you jumped, and the pits move every time.', tip: 'jumps = 0. Until the vault is ahead: if a pit is ahead, jump and jumps += 1, else run 1.'});
    case 3: return vary(38, t, k, () => { const tr = tracer(), n = ri(1, 3 + t); const g = scatter(tr, len - 2, Array(n).fill('b')); tr.gap(g.b).run(g.b + 1).run(f); return {cols: tr.done(r)} },
      code(['planks = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('planks', 'plank')), 'hero.build(planks)', 'hero.run(planks + 1)', `hero.run(${f})`]),
      {...base, goal: 'Pick up every plank 🪵 on the way and count them. The gap is exactly as wide as the number of planks you find.', tip: 'planks = 0. Until a pit is ahead: run 1, and if you stand on a plank, take it and planks += 1. Then hero.build(planks) and hero.run(planks + 1).'});
    case 4: { const h = T(t, 2, 2, 3); return vary(38, t, k, () => { const tr = tracer(), n = ri(1, 3 + t); let b = 0; const spots = shuffle(Array.from({length: len - 1}, (_, i) => i)).slice(0, n).sort((a, b2) => a - b2);
        for(let i = 0; i < len; i++){ if(spots.includes(i)){ tr.ahead('W').run(1); b++ } else tr.run(1) } tr.ahead('$').run(f); return {cols: tr.done(r), code: b, foes: Array(b).fill(0).map(() => ({hp: h, power: 0}))} },
      code(['beaten = 0', ...UNTIL_VAULT(["if hero.ahead() == 'guard':", `    sword.attack(${h})`, '    beaten += 1', 'else:', '    hero.run(1)']), 'hero.unlock(beaten)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many guards you beat.', goal: `Mine guards with ${h} hit points stand in the tunnel. Beat each one and count them. The vault code is how many you beat.`, tip: `beaten = 0. Until the vault is ahead: if a guard is ahead, sword.attack(${h}) and beaten += 1, else run 1.`}) }
    case 5: return vary(38, t, k, () => { const tr = tracer(), n = T(t, 2, 3, 3), vals = Array(n).fill(0).map(() => ri(1, 9)); scatter(tr, len, Array(n).fill('?')); tr.ahead('$').run(f); return {cols: tr.done(r), signs: vals, code: vals.reduce((a, b) => a + b, 0)} },
      code(['total = 0', ...UNTIL_VAULT(['hero.run(1)', "if hero.here() == 'sign':", '    total += hero.read()']), 'hero.unlock(total)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is all the clues added up.', goal: 'Clue stones in new places. Add up every clue as you go: the total is the vault code.', tip: "total = 0. Until the vault is ahead: run 1, and if you stand on a clue stone, total += hero.read()."});
    case 6: return vary(38, t, k, () => { const tr = tracer(); let g = 0, jumps = 0; for(let i = 0; i < len; i++){ const c = ri(0, 999) / 1000; if(c < 0.25 && i < len - 2){ tr.jump(); jumps++ } else { tr.run(1); if(c < 0.5){ tr.here('*'); g++ } } } tr.ahead('$').run(f); return {cols: tr.done(r), code: g + jumps} },
      code(['crystals = 0', 'jumps = 0', ...UNTIL_VAULT([...take('crystals', 'gem'), "if hero.ahead() == 'pit':", '    hero.jump()', '    jumps += 1', 'else:', '    hero.run(1)']), 'hero.unlock(crystals + jumps)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is crystals plus jumps.', goal: 'Two counters: count the crystals AND the jumps. The vault code is both added together.', tip: 'crystals = 0 and jumps = 0. In the loop: take and count crystals, jump and count pits, or run.'});
    case 7: return vary(38, t, k, () => { const tr = tracer(), n = ri(3, 5 + t); const g = scatter(tr, len, Array(n).fill('b')); const w = ri(1, g.b - 1); tr.run(1).here('?').gap(w).run(w + 1).run(1).ahead('$').run(f); return {cols: tr.done(r), signs: [w], code: g.b - w} },
      code(['planks = 0', "while hero.here() != 'sign':", '    hero.run(1)', ...indent(take('planks', 'plank')), 'gap = hero.read()', 'hero.build(gap)', 'planks -= gap', 'hero.run(gap + 2)', 'hero.unlock(planks)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many planks you have left after the bridge.', goal: 'Collect and count the planks. Build the bridge with as many as the clue says, then the vault code is how many planks you have LEFT.', tip: 'Count planks until you stand on the clue stone. gap = hero.read(), hero.build(gap), then planks -= gap. hero.unlock(planks).'});
    case 8: case 9: { const tot = k === 9;
      return vary(38, t, k, () => { const tr = tracer(); let g = 0; const vals = []; for(let i = 0; i < len; i++){ const c = ri(0, 999) / 1000; if(c < 0.2 && i < len - 2) tr.jump(); else { tr.run(1); if(c < 0.45){ tr.here('*'); g++ } else if(tot && c < 0.6 && vals.length < 3){ tr.here('?'); vals.push(ri(1, 6)) } } }
        tr.ahead('$').run(f); return {cols: tr.done(r), code: g + vals.reduce((a, b) => a + b, 0), ...(tot ? {signs: vals} : {})} },
        code(['crystals = 0', ...(tot ? ['total = 0'] : []), ...UNTIL_VAULT([...take('crystals', 'gem'), ...(tot ? ["if hero.here() == 'sign':", '    total += hero.read()'] : []), "if hero.ahead() == 'pit':", '    hero.jump()', 'else:', '    hero.run(1)']), `hero.unlock(${tot ? 'crystals + total' : 'crystals'})`, `hero.run(${f})`]),
        {...base, codeHint: tot ? 'The code is the crystals plus the total of the clues.' : 'The code is how many crystals you took.', goal: tot ? 'Crystals, clues and pits. The vault code is the number of crystals PLUS the total of the clues.' : 'Crystals and pits in new places every time. Take and count every crystal, jump the pits, then open the vault with your count.', tip: 'Until the vault is ahead: take and count crystals' + (tot ? ', add clues to total' : '') + ', then jump or run.'}) }
    case 10: return vary(38, t, k, () => { const tr = tracer(), n = ri(2, 4); const g = scatter(tr, len - 2, shuffle([...Array(n).fill('b'), '*', '*'].slice(0, n + 1 + t % 2))); tr.gap(g.b).run(g.b + 1); const m = ri(1, 3); for(let i = 0; i < 3; i++){ tr.run(1); if(i < m) tr.here('*') } tr.ahead('$').run(f); return {cols: tr.done(R(['brother'])), code: (g['*'] || 0) + m} },
      code(['planks = 0', 'crystals = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('planks', 'plank')), ...indent(take('crystals', 'gem')), 'hero.build(planks)', 'hero.run(planks + 1)', ...UNTIL_VAULT(['hero.run(1)', ...take('crystals', 'gem')]), 'hero.unlock(crystals)', `hero.run(${f})`]),
      {...base, rescue: R(['brother']), codeHint: 'The code is how many crystals you took in the whole mine.', goal: 'The deep mine: count planks and crystals, build the bridge with your planks, then open the vault with your crystal count.', tip: 'Two counters in the first loop. Build and cross. Keep counting crystals until the vault.'});
  }
};
// Lesson 39 (n 39): Crafter. Variables in range( ), logs crafted into 2 planks, comparing with > and <.
L[39] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'mine', ...VAR};
  const len = T(t, 5, 7, 9), f = 2;
  const take = (name, ch, inc = 1) => [`if hero.here() == '${ch}':`, '    hero.take()', `    ${name} += ${inc}`];
  switch(k){
    case 1: return vary(39, t, k, () => { const tr = tracer(), n = ri(2, 3 + t); tr.run(1).here('?'); for(let i = 0; i < n; i++) tr.jump(); tr.run(2); return {cols: tr.done(r), signs: [n]} },
      code(['hero.run(1)', 'n = hero.read()', 'for i in range(n):', '    hero.jump()', 'hero.run(2)']), {...base, goal: 'The clue stone says how many pits are in a row. Use the number inside range( ).', tip: 'n = hero.read(), then for i in range(n): hero.jump(). A variable works inside range( ) too.'});
    case 2: return vary(39, t, k, () => { const tr = tracer(), n = ri(1, 2 + (t ? 1 : 0)); const g = scatter(tr, len, Array(n).fill('l')); tr.gap(g.l * 2).run(g.l * 2 + 1).run(f); return {cols: tr.done(r)} },
      code(['planks = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('planks', 'log', 2)), 'hero.build(planks)', 'hero.run(planks + 1)', `hero.run(${f})`]),
      {...base, goal: 'Logs! Each log you take is crafted into 2 planks. The gap is as wide as all your planks.', tip: 'planks = 0. Until a pit is ahead: run 1, and if you stand on a log, take it and planks += 2. Then build and cross.'});
    case 3: return vary(39, t, k, () => { const tr = tracer(), a = ri(1, 9); let b = ri(1, 9); if(b === a) b = a + 1; tr.run(1).here('?').run(2).here('?').run(2).ahead('$').run(f); return {cols: tr.done(r), signs: [a, b], code: Math.max(a, b)} },
      code(['hero.run(1)', 'a = hero.read()', 'hero.run(2)', 'b = hero.read()', 'hero.run(2)', 'if a > b:', '    hero.unlock(a)', 'else:', '    hero.unlock(b)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is the BIGGER of the two clues.', goal: 'Two clue stones. The vault code is the bigger number. Compare them!', tip: 'a = hero.read(), b = hero.read(). if a > b: hero.unlock(a), else: hero.unlock(b).'});
    case 4: return vary(39, t, k, () => { const tr = tracer(), n = ri(1, 2 + t); scatter(tr, len, Array(n).fill('*')); for(let i = 0; i < n; i++) tr.jump(); tr.run(2); return {cols: tr.done(r)} },
      code(['gems = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('gems', 'gem')), 'for i in range(gems):', '    hero.jump()', 'hero.run(2)']),
      {...base, goal: 'There is one pit for every gem you find. Count the gems, then use your count in range( ).', tip: 'gems = 0. Count gems until a pit is ahead. Then for i in range(gems): hero.jump().'});
    case 5: { const h = 2; return vary(39, t, k, () => { const tr = tracer(), n = ri(1, 3 + t); let b = 0; const spots = shuffle(Array.from({length: len}, (_, i) => i)).slice(0, n); for(let i = 0; i < len + 1; i++){ if(spots.includes(i)){ tr.ahead('W').run(1); b++ } else tr.run(1) } tr.ahead('$').run(f); return {cols: tr.done(r), code: b, foes: Array(b).fill(0).map(() => ({hp: h, power: 0}))} },
      code(['beaten = 0', ...UNTIL_VAULT(["if hero.ahead() == 'guard':", `    sword.attack(${h})`, '    beaten += 1', 'else:', '    hero.run(1)']), 'hero.unlock(beaten)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many guards you beat.', goal: 'Guards with 2 hit points in new spots. Count the guards you beat: that is the vault code.', tip: 'beaten = 0. Until the vault is ahead: if a guard is ahead, sword.attack(2) and beaten += 1, else run 1.'}) }
    case 6: return vary(39, t, k, () => { const tr = tracer(), n = ri(2, 3 + t); const items = Array(n).fill(0).map(() => pick(['b', 'l'])); const g = scatter(tr, len, items); const w = (g.b || 0) + 2 * (g.l || 0); tr.gap(w).run(w + 1).run(f); return {cols: tr.done(r)} },
      code(['planks = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('planks', 'plank')), ...indent(take('planks', 'log', 2)), 'hero.build(planks)', 'hero.run(planks + 1)', `hero.run(${f})`]),
      {...base, goal: 'Planks give 1, logs give 2. Count every plank you will have, then build the whole bridge.', tip: 'Two ifs in the loop: a plank adds 1, a log adds 2.'});
    case 7: return vary(39, t, k, () => { const tr = tracer(); let g = 0; const vals = []; for(let i = 0; i < len; i++){ tr.run(1); const c = ri(0, 999) / 1000; if(c < 0.35){ tr.here('*'); g++ } else if(c < 0.55 && vals.length < 2){ tr.here('?'); vals.push(ri(1, 5)) } } const tot = vals.reduce((a, b) => a + b, 0); if(g === tot) throw new Error('tie'); tr.ahead('$').run(f); return {cols: tr.done(r), signs: vals, code: Math.max(g, tot)} },
      code(['crystals = 0', 'total = 0', ...UNTIL_VAULT(['hero.run(1)', ...take('crystals', 'gem'), "if hero.here() == 'sign':", '    total += hero.read()']), 'if crystals > total:', '    hero.unlock(crystals)', 'else:', '    hero.unlock(total)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is the bigger one: the crystal count or the clue total.', goal: 'Count crystals and add up clues. The vault code is whichever is BIGGER.', tip: 'Two variables in the loop. After the loop: if crystals > total: unlock(crystals), else: unlock(total).'});
    case 8: return vary(39, t, k, () => { const tr = tracer(), n = ri(2, 3 + t); tr.run(1).here('?'); for(let i = 0; i < n; i++) tr.ahead('G').run(1); tr.run(ri(1, 3)); return {cols: tr.done(r), signs: [n]} },
      code(['hero.run(1)', 'n = hero.read()', 'for i in range(n):', '    hero.attack()', '    hero.run(1)', "while hero.ahead() != 'door':", '    hero.run(1)', 'hero.run(1)']),
      {...base, hp: 1, goal: 'The clue says how many guardians stand in a row. Fight that many times with range(n), then walk to the door.', tip: 'n = hero.read(). for i in range(n): hero.attack(), hero.run(1). Then a while loop to the door.'});
    case 9: return vary(39, t, k, () => { const tr = tracer(), n = ri(1, 2); const g = scatter(tr, len - 2, [...Array(n).fill('l'), '*']); tr.gap(2 * g.l).run(2 * g.l + 1); const m = ri(1, 2); let b = 0; for(let i = 0; i < 4; i++){ if(i % 2 === 0 && b < m){ tr.ahead('W').run(1); b++ } else tr.run(1) } tr.ahead('$').run(f); return {cols: tr.done(r), code: 1 + b, foes: Array(b).fill(0).map(() => ({hp: 2, power: 0}))} },
      code(['planks = 0', 'score = 0', "while hero.ahead() != 'pit':", '    hero.run(1)', ...indent(take('planks', 'log', 2)), ...indent(take('score', 'gem')), 'hero.build(planks)', 'hero.run(planks + 1)', ...UNTIL_VAULT(["if hero.ahead() == 'guard':", '    sword.attack(2)', '    score += 1', 'else:', '    hero.run(1)']), 'hero.unlock(score)', `hero.run(${f})`]),
      {...base, codeHint: 'The code is the gems plus the guards you beat.', goal: 'Craft a bridge from logs, then count gems AND guards in one score. The score opens the vault.', tip: 'planks += 2 for a log, score += 1 for a gem and for each guard you beat.'});
    case 10: return vary(39, t, k, () => { const tr = tracer(); let g = 0; const vals = []; for(let i = 0; i < len; i++){ tr.run(1); const c = ri(0, 999) / 1000; if(c < 0.3){ tr.here('*'); g++ } else if(c < 0.55 && vals.length < 3){ tr.here('?'); vals.push(ri(1, 6)) } } tr.ahead('$').run(2).here('T').run(2);
        return {cols: tr.done(R(['brother'])), signs: vals, code: g + vals.reduce((a, b) => a + b, 0)} },
      code(['crystals = 0', 'total = 0', ...UNTIL_VAULT(['hero.run(1)', ...take('crystals', 'gem'), "if hero.here() == 'sign':", '    total += hero.read()']), 'hero.unlock(crystals + total)', 'hero.run(2)', 'hero.take()', 'hero.run(2)']),
      {...base, vaultKey: true, rescue: R(['brother']), codeHint: 'The code is the number of crystals plus the total of the clues.', goal: 'The great vault holds the Vault Key! Its code is the number of crystals PLUS the total of all clues. Open the vault, then open the chest inside.', tip: 'crystals = 0, total = 0. Count and add on the way. hero.unlock(crystals + total), then run to the chest, take it, and go to the door.'});
  }
};

// ======================= Unit 7: Functions =======================
const DEF = {need: 'def'};
// Lesson 6 (n 6): Your own commands with def (Sunken Temple).
L[6] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'sea', ...DEF};
  switch(k){
    case 1: case 2: case 3: case 4: { // one function, called several times, with other lines in between
      const a = ri(1, 3), reps = T(t, 3, 3, 4), tr = tracer();
      const kind = {1: 'hop', 2: 'grab', 3: 'over', 4: 'swim'}[k];
      const body = {hop: [`hero.run(${a})`, 'hero.jump()'], grab: [`hero.run(${a})`, 'hero.take()'], over: [`hero.run(${a})`, 'hero.climb()', 'hero.run(1)'], swim: [`hero.run(${a})`, 'hero.jump()', 'hero.take()']}[kind];
      const main = [], extra = t === 0 ? [] : ['take', 'attack'];
      for(let i = 0; i < reps; i++){
        if(kind === 'hop'){ tr.run(a).jump() } else if(kind === 'grab'){ tr.run(a).here('*') } else if(kind === 'over'){ tr.run(a); tr.ahead('#'); tr.cols[tr.x + 1] = col(2); tr.run(2) } else { tr.run(a).jump().here('*') }
        main.push(kind + '()');
        if(i < reps - 1 && t > 0 && i % 2 === 0){ const e = pick(kind === 'grab' ? ['spikes', 'guardian'] : ['gem', 'guardian']);
          if(e === 'gem'){ tr.run(1).here('*'); main.push('hero.run(1)', 'hero.take()') } else if(e === 'spikes'){ tr.ahead('^'); tr.run(2); main.push('hero.jump()') } else { tr.ahead('G').run(1); main.push('hero.attack()', 'hero.run(1)') } }
      }
      const fin = ri(1, 2); tr.run(fin); main.push(`hero.run(${fin})`);
      if(k === 4){ /* the chest for the diver helmet: open it right before the door */ }
      const cols = tr.done(r);
      if(k === 4){ const di = cols.findIndex(c => c.o === 'D'); cols.splice(di, 0, col(1, 'T')); main.splice(main.length - 1, 1, `hero.run(${fin + 1})`, 'hero.take()', 'hero.run(1)'); main.splice(main.length - 3, 1, `hero.run(${fin})`); }
      return mk(6, t, k, {cols, ref: code([`def ${kind}():`, ...indent(body), ...main]), ...base, hp: 1, ...(k === 4 ? {chest: 'diver'} : {}),
        goal: {hop: 'The same hop again and again: run, then jump. Make your own command for it!', grab: 'Pearls the same distance apart. Make a command that runs and grabs one.', over: 'Rocks to climb, all the same. Make a command that climbs over one.', swim: 'Run, jump the trench, grab the pearl. Make it one command' + (k === 4 ? ', and open the treasure chest by the door.' : '.')}[kind],
        tip: `def ${kind}(): with the moves pushed in under it. Then call ${kind}() on its own line every time you need it.`, start: t === 0 && k === 1 ? 'def hop():\n    \n' : ''}) }
    case 5: { const steps = Array(T(t, 3, 3, 4)).fill(0).map(() => ri(1, 4)), tr = tracer(); steps.forEach(s => tr.run(s).jump().here('*')); tr.run(1);
      return mk(6, t, k, {cols: tr.done(r), ref: code(['def dash(steps):', '    hero.run(steps)', '    hero.jump()', '    hero.take()', ...steps.map(s => `dash(${s})`), 'hero.run(1)']), ...base, needParam: true,
        goal: 'The trenches are different distances apart. Give your function a parameter: dash(steps) runs that many steps, jumps and takes the pearl.', tip: `def dash(steps): hero.run(steps), hero.jump(), hero.take(). Then dash(${steps.join('), dash(')}) and hero.run(1).`, start: 'def dash(steps):\n    hero.run(steps)\n    \n'}) }
    case 6: { const caps = Array(T(t, 2, 2, 3)).fill(0).map(() => ri(2, 3)), tr = tracer(), main = []; caps.forEach(c => { const a = ri(1, 3); tr.run(a).ahead('W').run(1); main.push(`hero.run(${a})`, ...Array(c).fill('fight()'), 'hero.run(1)') }); tr.run(1); main.push('hero.run(1)');
      return mk(6, t, k, {cols: tr.done(r), ref: code(G_merge(['def fight():', '    shield.defend(2)', '    sword.attack(3)', ...main])), ...base, shield: 2, hearts: 1, fixedHearts: true, foes: caps.map(c => ({hp: c * 3, power: 2})),
        goal: 'Shark captains! One round of a fight is: shield up, then attack 3. Make fight() and call it once for every round.', tip: 'def fight(): shield.defend(2), sword.attack(3). A captain with 6 hit points needs fight() twice.'}) }
    case 7: { const gs = Array(T(t, 3, 3, 4)).fill(0).map(() => [ri(1, 3), ri(1, 3)]), tr = tracer(); gs.forEach(([s, h]) => { tr.run(s).ahead('W').run(1) }); tr.run(1);
      const calls = gs.map(([s, h], i) => `go(${i === 0 ? s : s + 1}, ${h})`);
      return mk(6, t, k, {cols: tr.done(r), ref: code(['def go(steps, hits):', '    hero.run(steps)', '    sword.attack(hits)', ...calls, 'hero.run(2)']), ...base, needParam: true, foes: gs.map(([s, h]) => ({hp: h, power: 0})),
        goal: 'Guards at different distances with different hit points. One function with TWO parameters handles them all.', tip: 'def go(steps, hits): hero.run(steps), sword.attack(hits). Call it with two numbers, like go(2, 3).'}) }
    case 8: return vary(6, t, k, () => { const n = T(t, 1, 2, 2), rw = rowFromNames(T(t, 7, 9, 11) + ri(0, 2), Array(n).fill('guard'), {min: 2}); return {cols: end(rw, r), foes: Array(n).fill(0).map(() => ({hp: 3 * ri(1, 4), power: 2}))} },
      code(['def fight():', "    while hero.ahead() == 'guard':", '        shield.defend(2)', '        sword.attack(3)', "while hero.ahead() != 'door':", "    if hero.ahead() == 'guard':", '        fight()', '    else:', '        hero.run(1)', 'hero.run(1)']),
      {...base, shield: 2, hearts: 2, fixedHearts: true, goal: 'Captains in different spots with different hit points every time. Write fight(): while a guard is ahead, shield up and attack. Use it in your main loop.', tip: "def fight(): while hero.ahead() == 'guard': shield.defend(2), sword.attack(3). Main: while the door is not ahead: if guard, fight(), else run 1."});
    case 9: return vary(6, t, k, () => { const tr = tracer(), n = T(t, 2, 2, 3), s = []; for(let i = 0; i < n; i++){ const w = ri(1, 3); s.push(w); tr.run(1).here('?').run(1).gap(w).run(w + 1) } tr.run(1); return {cols: tr.done(r), signs: s} },
      code(['def cross():', '    hero.run(1)', '    gap = hero.read()', '    hero.run(1)', '    hero.build(gap)', '    hero.run(gap + 1)', ...Array(T(t, 2, 2, 3)).fill('cross()'), 'hero.run(1)']),
      {...base, theme: 'sky', goal: 'Broken bridges with clue stones. Each crossing is the same job: read the clue, build, cross. Put the job in a function.', tip: 'def cross(): run 1, gap = hero.read(), run 1, hero.build(gap), hero.run(gap + 1). Then call cross() for every bridge.'});
    case 10: { const steps = Array(T(t, 2, 3, 3)).fill(0).map(() => ri(1, 3)), tr = tracer(); steps.forEach(s => tr.run(s).jump().here('*')); const a = ri(1, 2); tr.run(a).ahead('W').run(1).run(1).here('T').run(1);
      return mk(6, t, k, {cols: tr.done(R(['brother'])), ref: code(['def dash(steps):', '    hero.run(steps)', '    hero.jump()', '    hero.take()', ...steps.map(s => `dash(${s})`), `hero.run(${a})`, 'shield.defend(2)', 'sword.attack(3)', 'sword.attack(3)', 'hero.run(2)', 'hero.take()', 'hero.run(1)']), ...base, needParam: true, shield: 2, foes: [{hp: 6, power: 2}], chest: 'trident', rescue: R(['brother']),
        goal: 'The sunken treasure! Dash over the trenches with your function, beat the shark captain and open the chest.', tip: 'def dash(steps): run, jump, take. Then fight the captain (6 hit points) and take the chest.'}) }
  }
};
function G_merge(ls){ return X.mergeRuns(ls) }
// Lesson 26 (n 26): Function practice with gadgets.
L[26] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'sea', gadgets: true, bag: [], ...DEF};
  switch(k){
    case 1: case 2: case 3: case 4: {
      const job = {1: ['dig', ['pickaxe.mine()', 'hero.run(2)', 'hero.take()'], 'x'], 2: ['unlock', ['hero.run(1)', 'hero.take()', 'hero.run(2)'], null], 3: ['smash', ['hero.attack()', 'hero.attack()', 'hero.run(1)'], 'w'], 4: ['scale', ['hero.climb()', 'hero.run(1)'], 'r']}[k];
      const [name, body, tool] = job, reps = T(t, 3, 3, 4), tr = tracer(), main = [];
      if(tool){ tr.run(1).here(tool); main.push('hero.run(1)', 'hero.take()') }
      for(let i = 0; i < reps; i++){
        const a = ri(1, 2); tr.run(a); main.push(`hero.run(${a})`);
        if(k === 1){ tr.ahead('%').run(2).here('*') } else if(k === 2){ tr.run(1).here('k').run(1); tr.ahead('|'); tr.run(1) } else if(k === 3){ tr.ahead('G').run(1) } else { tr.cols[tr.x + 1] = col(3); tr.run(2) }
        main.push(name + '()');
      }
      tr.run(1); main.push('hero.run(1)');
      if(k === 2){ for(let i = 0; i < main.length; i++) if(main[i] === 'unlock()') main[i - 1] = main[i - 1].replace(/\d+/, n => +n) }
      return mk(26, t, k, {cols: tr.done(r), ref: code(X.mergeRuns([`def ${name}():`, ...indent(body), ...main])), ...base, hp: 2,
        goal: {1: 'Pearls behind cracked coral. Make dig(): mine, step in, take the pearl.', 2: 'Key, then gate, again and again. Make unlock() for one key and its gate.', 3: 'Coral guardians with 2 hit points. Make smash() to beat one and step forward.', 4: 'Tall reef walls. Take the rope, then make scale() to get over one.'}[k],
        tip: `Take the gadget first (not in the function). def ${name}(): the moves for one, then call ${name}() each time.`}) }
    case 5: { const rows = Array(T(t, 2, 3, 3)).fill(0).map(() => ri(1, 3)), tr = tracer(); tr.run(1).here('x'); rows.forEach(n => { tr.run(ri(1, 2)); for(let i = 0; i < n; i++) tr.ahead('%').run(1) }); tr.run(1);
      const main = ['hero.run(1)', 'hero.take()']; let x = 1; const cs = tr.cols;
      // walk: runs between rows, then mine_row(n)
      let i = 2, rowI = 0; let run = 0;
      for(; i < cs.length; i++){ if(cs[i].o === '%'){ if(run) main.push(`hero.run(${run})`); run = 0; main.push(`mine_row(${rows[rowI]})`); i += rows[rowI] - 1; rowI++ } else run++ }
      main.push(`hero.run(${run})`);
      return mk(26, t, k, {cols: tr.done(r), ref: code(['def mine_row(n):', '    for i in range(n):', '        pickaxe.mine()', '        hero.run(1)', ...main]), ...base, needParam: true,
        goal: 'Rows of cracked coral, each a different length. Give your function a parameter: mine_row(n) mines n blocks in a row.', tip: 'def mine_row(n): for i in range(n): pickaxe.mine(), hero.run(1). Then mine_row(2), mine_row(3)...'}) }
    case 6: { const caps = Array(T(t, 2, 2, 3)).fill(0).map(() => ri(2, 3)), tr = tracer(), main = []; tr.run(1).here('w').run(1).here('h'); main.push('hero.run(1)', 'hero.take()', 'hero.run(1)', 'hero.take()');
      caps.forEach(c => { const a = ri(1, 2); tr.run(a).ahead('W').run(1); main.push(`hero.run(${a})`, ...Array(c).fill('fight()'), 'hero.run(1)') }); tr.run(1); main.push('hero.run(1)');
      return mk(26, t, k, {cols: tr.done(r), ref: code(X.mergeRuns(['def fight():', '    shield.defend(2)', '    sword.attack(3)', ...main])), ...base, shield: 2, hearts: 1, fixedHearts: true, foes: caps.map(c => ({hp: c * 3, power: 2})),
        goal: 'Pick up the sword and shield, then make fight() for one round and call it for every round.', tip: 'def fight(): shield.defend(2), sword.attack(3). A captain with 9 hit points needs 3 rounds.'}) }
    case 7: { const gs = Array(T(t, 2, 3, 3)).fill(0).map(() => [ri(1, 3), ri(1, 3)]), tr = tracer(); tr.run(1).here('x'); gs.forEach(([s, c]) => { tr.run(s); for(let i = 0; i < c; i++) tr.ahead('%').run(1) }); tr.run(1);
      return mk(26, t, k, {cols: tr.done(r), ref: code(['def tunnel(steps, blocks):', '    hero.run(steps)', '    for i in range(blocks):', '        pickaxe.mine()', '        hero.run(1)', 'hero.run(1)', 'hero.take()', ...gs.map(([s, c]) => `tunnel(${s}, ${c})`), 'hero.run(1)']), ...base, needParam: true,
        goal: 'Tunnels: walk some steps, then mine some blocks. Two parameters: tunnel(steps, blocks).', tip: 'def tunnel(steps, blocks): hero.run(steps), then a for loop that mines and steps blocks times.'}) }
    case 8: case 9: case 10: { const kinds = k === 8 ? ['cracked'] : k === 9 ? ['cracked', 'guardian'] : ['cracked', 'guardian', 'gem'];
      const tools = k === 8 ? ['x'] : ['x', 'w'];
      return vary(26, t, k, () => { const pre = [col(1, 'S')]; tools.forEach(tl => pre.push(...flat(ri(0, 1)), col(1, tl))); const names = []; kinds.forEach(x => { for(let i = 0; i < T(t, 1, 2, 2); i++) names.push(x) });
        const rw = rowFromNames(names.length * 2 + 4 + ri(0, 2), names, {min: 1}); return {cols: end([...pre, ...rw.slice(1)], k === 10 ? R(['kids']) : r)} },
        code([...lines(walk([col(1, 'S'), ...tools.flatMap(tl => [col(1, tl)]), col(1, 'D')], {to: tools.length, item: takeItems(true)})).map(l => l), 'def step():', ...indent([...(kinds.includes('gem') ? IFE.gem : []), ...(kinds.includes('gem') ? ['el' + IFE.cracked[0], IFE.cracked[1]] : IFE.cracked), ...(kinds.includes('guardian') ? ['el' + IFE.guardian(2)[0], ...IFE.guardian(2).slice(1)] : []), 'else:', '    hero.run(1)']),
          "while hero.ahead() != 'door':", '    step()', 'hero.run(1)']),
        {...base, hp: 2, ...(k === 10 ? {rescue: R(['kids'])} : {}), goal: 'Everything moves every time. Write step(): one smart move (mine, fight, take or run). Then call it until the door is ahead.', tip: "def step(): if, elif, else for one move. Main: while hero.ahead() != 'door': step(). Then hero.run(1)."}) }
  }
};
// Lesson 40 (n 40): Give back an answer with return.
L[40] = (t, k) => {
  const r = R(), base = {rescue: r, theme: 'sea', need: 'return'};
  const f = 2;
  switch(k){
    case 1: return vary(40, t, k, () => { const tr = tracer(), n = ri(2, 4); tr.run(1).here('?').run(n * 2); return {cols: tr.done(r), signs: [n]} },
      code(['def double(n):', '    return n * 2', 'hero.run(1)', 'n = hero.read()', 'hero.run(double(n))']), {...base, goal: 'The door is DOUBLE the clue away. Write double(n) that gives back n * 2, and use its answer.', tip: 'def double(n): return n * 2. Then hero.run(double(n)). The answer goes right where you called the function.', start: t === 0 ? 'def double(n):\n    return \n' : ''});
    case 2: case 6: return vary(40, t, k, () => { const tr = tracer(), a = ri(1, 9), b = ri(1, 9); tr.run(1).here('?').run(2).here('?').run(2).ahead('$').run(f); return {cols: tr.done(r), signs: [a, b], code: k === 2 ? a + b : a * 10 + b} },
      code(['def code(a, b):', `    return ${k === 2 ? 'a + b' : 'a * 10 + b'}`, 'hero.run(1)', 'x = hero.read()', 'hero.run(2)', 'y = hero.read()', 'hero.run(2)', 'hero.unlock(code(x, y))', `hero.run(${f})`]),
      {...base, codeHint: k === 2 ? 'The code is the two clues added together.' : 'The code is the first clue times 10 plus the second clue.', goal: k === 2 ? 'Write code(a, b) that gives back the vault code: the two clues added together.' : 'The royal vault code is the first clue times 10, plus the second clue (3 and 6 make 36). Write code(a, b) to work it out.', tip: `def code(a, b): return ${k === 2 ? 'a + b' : 'a * 10 + b'}. Then hero.unlock(code(x, y)).`});
    case 3: return vary(40, t, k, () => { const tr = tracer(), w = ri(1, 4); tr.run(1).here('?').run(1).gap(w).run(w + 1).run(w + 1); return {cols: tr.done(r), signs: [w]} },
      code(['def plus_one(n):', '    return n + 1', 'hero.run(1)', 'gap = hero.read()', 'hero.run(1)', 'hero.build(gap)', 'hero.run(plus_one(gap))', 'hero.run(plus_one(gap))']), {...base, theme: 'sky', goal: 'After building the bridge, you need gap + 1 steps to cross, and the door is gap + 1 further. Write plus_one(n).', tip: 'def plus_one(n): return n + 1. Use it twice: hero.run(plus_one(gap)).'});
    case 4: return vary(40, t, k, () => { const tr = tracer(), n = ri(2, 5); tr.run(n).gap(n).run(n + 1).run(1); return {cols: tr.done(r)} },
      code(['def to_pit():', '    steps = 0', "    while hero.ahead() != 'pit':", '        hero.run(1)', '        steps += 1', '    return steps', 'n = to_pit()', 'hero.build(n)', 'hero.run(n + 2)']),
      {...base, theme: 'sky', goal: 'The gap is exactly as wide as the walk to it. Write to_pit(): run until the pit, count the steps and give back the count.', tip: 'Inside to_pit(): steps = 0, a while loop with steps += 1, then return steps. Outside: n = to_pit(), hero.build(n), hero.run(n + 2).'});
    case 5: return vary(40, t, k, () => ({cols: end(rowFromNames(T(t, 7, 9, 11) + ri(0, 3), Array(T(t, 2, 3, 3)).fill(0).map(() => pick(['pit', 'spikes'])), {min: 1}), r)}),
      code(['def safe():', "    return hero.ahead() != 'pit' and hero.ahead() != 'spikes'", "while hero.ahead() != 'door':", '    if safe():', '        hero.run(1)', '    else:', '        hero.jump()', 'hero.run(1)']),
      {...base, goal: 'A function can give back True or False. Write safe() that says if the square ahead is safe to run onto.', tip: "def safe(): return hero.ahead() != 'pit' and hero.ahead() != 'spikes'. Then if safe(): run, else: jump."});
    case 7: return vary(40, t, k, () => { const tr = tracer(), a = ri(1, 9); let b = ri(1, 9); if(a === b) b = a % 9 + 1; tr.run(1).here('?').run(2).here('?').run(2).ahead('$').run(f); return {cols: tr.done(r), signs: [a, b], code: Math.max(a, b)} },
      code(['def bigger(a, b):', '    if a > b:', '        return a', '    return b', 'hero.run(1)', 'x = hero.read()', 'hero.run(2)', 'y = hero.read()', 'hero.run(2)', 'hero.unlock(bigger(x, y))', `hero.run(${f})`]),
      {...base, codeHint: 'The code is the bigger clue.', goal: 'Write bigger(a, b) that gives back the bigger number. The vault code is the bigger clue.', tip: 'def bigger(a, b): if a > b: return a. Then return b. return ends the function right away.'});
    case 8: return vary(40, t, k, () => { const tr = tracer(); const g = scatter(tr, T(t, 6, 8, 10), Array(ri(1, 3 + t)).fill('*')); tr.ahead('$').run(f); return {cols: tr.done(r), code: g['*']} },
      code(['def collect():', '    found = 0', "    while hero.ahead() != 'vault':", '        hero.run(1)', "        if hero.here() == 'gem':", '            hero.take()', '            found += 1', '    return found', 'hero.unlock(collect())', `hero.run(${f})`]),
      {...base, codeHint: 'The code is how many pearls you found.', goal: 'Write collect(): walk to the vault, take and count every pearl, and give back the count. Use it as the code.', tip: 'Inside collect(): found = 0, the loop, then return found. Outside: hero.unlock(collect()).'});
    case 9: return vary(40, t, k, () => { const tr = tracer(), w1 = ri(1, 3), w2 = ri(1, 3); tr.run(1).here('?').run(1).gap(w1).run(w1 + 1).here('?').run(1).gap(w2).run(w2 + 1).run(1); return {cols: tr.done(r), signs: [w1, w2]} },
      code(['def cross():', '    gap = hero.read()', '    hero.run(1)', '    hero.build(gap)', '    hero.run(gap + 1)', '    return gap', 'hero.run(1)', 'a = cross()', 'b = cross()', 'hero.run(1)']),
      {...base, theme: 'sky', goal: 'Write cross(): read the clue, build, cross, and give back the gap width (the bridge keepers want to know).', tip: 'def cross(): gap = hero.read(), hero.run(1), hero.build(gap), hero.run(gap + 1), return gap. Call it twice.'});
    case 10: return vary(40, t, k, () => { const a = ri(1, 9), b = ri(0, 9), hp = 5 * ri(2, 3 + (t > 0 ? 1 : 0)); const tr = tracer(); tr.run(1).here('?').run(2).here('?').run(2).ahead('$').run(3).ahead('K').run(2);
        return {cols: tr.done(true), signs: [a, b], code: a * 10 + b, keeperHp: hp, keeperMoves: moves(ri(3, 5))} },
      code(['def code(a, b):', '    return a * 10 + b', 'def safe_to_strike():', "    return hero.guard_move() == 'shield'", 'hero.run(1)', 'x = hero.read()', 'hero.run(2)', 'y = hero.read()', 'hero.run(2)', 'hero.unlock(code(x, y))', 'hero.run(3)',
        "while hero.ahead() == 'guard':", '    if safe_to_strike():', '        sword.attack(5)', '    else:', '        shield.defend(2)', 'hero.run(2)']),
      {...base, spellbook: true, blade: true, sword: 5, shield: 2, hearts: 3, fixedHearts: true, bossName: 'CORAL TITAN', rescue: {who: 'kids', name: 'the Prince and Princess'}, codeHint: 'The code is the first clue times 10 plus the second clue.',
        goal: 'The Coral Throne! Open the royal vault with code(a, b), then beat the Coral Titan and free the Prince and Princess. Write safe_to_strike() that gives back True when the Titan hides behind its shield.', tip: "def code(a, b): return a * 10 + b. def safe_to_strike(): return hero.guard_move() == 'shield'. In the fight: if safe_to_strike(): sword.attack(5), else: shield.defend(2)."});
  }
};
