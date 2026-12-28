// Rover Coding Family Edition puzzle generator.
// Makes NEW puzzles (not the classroom ones) for all 28 lessons x 3 levels x 10 puzzles, from templates that teach the same
// idea as each classroom lesson. Every puzzle comes from a reference program: the map is built around it, and the headless
// simulator (tools/family/sim.js) runs it to prove the puzzle can be solved at its block goal (ideal = the reference's size).
//   node tools/family/rover-gen.js          writes academy/family/rover/levels.js
//   node tools/family/rover-gen.js --check  only verifies
// The output is deterministic (seeded), so re-running gives the same puzzles unless a template changes.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const {simulate, countBlocks, usedTypes, DX, DY} = require('./sim');

// ---------- seeded random ----------
function rng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296 } }
let R = rng(1);
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = a => a[Math.floor(R() * a.length)];
const chance = p => R() < p;

// ---------- program builders (same node shapes as academy/index.html) ----------
const F = {type:'forward'}, Lt = {type:'left'}, Rt = {type:'right'}, C = {type:'collect'}, X = {type:'fire'}, B = {type:'blast'};
const rep = (n, ...body) => ({type:'repeat', n, body});
const until = (...body) => ({type:'until', body});
const ife = (cond, body, elseBody = []) => ({type:'ifelse', cond, body, elseBody});
const ifl = (cond, op, cond2, body, elseBody = []) => ({type:'iflogic', cond, op, cond2, body, elseBody});
const wh = (cond, ...body) => ({type:'while', cond, body});
const iftank = (...body) => ({type:'iftank', body});
const untilclear = (...body) => ({type:'untilclear', body});
const setv = n => ({type:'set', n}), chg = d => ({type:'change', d}), rv = (...body) => ({type:'repeatvar', body});
const def = (...body) => ({type:'func', body}), call = {type:'call'};
const defn = (...body) => ({type:'funcn', body}), calln = n => ({type:'calln', n}), rn = (...body) => ({type:'repeatn', body});
const add = n => ({type:'listadd', n}), each = (...body) => ({type:'foreach', body}), ritem = (...body) => ({type:'repeatitem', body});
const turn = s => s === 'L' ? Lt : Rt;
const other = s => s === 'L' ? 'R' : 'L';
const clone = o => JSON.parse(JSON.stringify(o));

// ---------- toolboxes (match the classroom lessons) ----------
const TB = {
  r: ['forward','left','right','collect','repeat'],
  u: ['forward','left','right','collect','repeat','until'],
  t7: ['forward','left','right','fire','repeat','iftank','untilclear','until'],
  t8: ['forward','left','right','fire','repeat'],
  ie: ['forward','left','right','until','ifelse','collect','fire'],
  v: ['forward','left','right','repeat','set','change','repeatvar','collect','fire'],
  v16: ['forward','left','right','repeat','until','ifelse','set','change','repeatvar','collect','fire'],
  f: ['forward','left','right','collect','repeat','func','call','fire'],
  f19: ['forward','left','right','fire','repeat','until','ifelse','func','call','collect','set','change','repeatvar'],
  w20: ['forward','left','right','collect','blast','repeat','until','ifelse'],
  w21: ['forward','left','right','collect','blast','repeat','until','ifelse','iflogic'],
  w22: ['forward','left','right','collect','blast','repeat','until','ifelse','iflogic','while'],
  n23: ['forward','left','right','collect','blast','repeat','until','funcn','calln','repeatn'],
  n25: ['forward','left','right','collect','blast','repeat','until','set','change','funcn','calln','repeatn'],
  l26: ['forward','left','right','collect','blast','repeat','until','listadd','foreach','repeatitem'],
  l28: ['forward','left','right','collect','blast','repeat','until','ifelse','listadd','foreach','repeatitem','funcn','calln','repeatn'],
};

// ---------- trace mode: run a program on an open field and build the map around its path ----------
// until blocks carry _k (how many laps the open-field run makes); the flag goes where the run ends.
// Returns null when the path crosses itself or a collect repeats.
function trace(prog, dir){
  const st = {x:0, y:0, dir, steps:0, list:[], item:null, args:[], vars:0};
  const cells = ['0,0'], seen = new Set(['0,0']), gems = [], fires = [], blasts = [], visits = [];
  let bad = false, acts = 0;
  const defn_ = prog.find(n => n.type === 'func' || n.type === 'funcn');
  const run = list => { for(const n of list){ if(bad) return;
    switch(n.type){
      case 'forward': { st.x += DX[st.dir]; st.y += DY[st.dir]; const k = st.x + ',' + st.y; if(seen.has(k)){ bad = true; return } seen.add(k); cells.push(k); acts++; break }
      case 'left': st.dir = (st.dir + 3) % 4; acts++; break;
      case 'right': st.dir = (st.dir + 1) % 4; acts++; break;
      case 'collect': { const k = st.x + ',' + st.y; if(gems.includes(k) || k === '0,0'){ bad = true; return } gems.push(k); acts++; break }
      case 'fire': fires.push({x:st.x, y:st.y, dir:st.dir, at:cells.length}); acts++; break;
      case 'blast': blasts.push({x:st.x + DX[st.dir], y:st.y + DY[st.dir], at:cells.length}); acts++; break;
      case 'repeat': for(let i = 0; i < n.n; i++) run(n.body); break;
      case 'until': for(let i = 0; i < n._k; i++) run(n.body); break;
      case 'set': st.vars = n.n; break;
      case 'change': st.vars = Math.max(0, Math.min(99, st.vars + n.d)); break;
      case 'repeatvar': { const k = st.vars; for(let i = 0; i < k; i++) run(n.body); break }
      case 'func': case 'funcn': break;
      case 'call': run(defn_.body); break;
      case 'calln': { const v = n.n === 'steps' ? st.vars : n.n === 'item' ? st.item : +n.n; st.args.push(v); run(defn_.body); st.args.pop(); break }
      case 'repeatn': { const k = st.args[st.args.length - 1]; for(let i = 0; i < k; i++) run(n.body); break }
      case 'listadd': st.list.push(n.n); break;
      case 'foreach': { const was = st.item; for(const it of [...st.list]){ st.item = it; run(n.body) } st.item = was; break }
      case 'repeatitem': { const k = st.item || 0; for(let i = 0; i < k; i++) run(n.body); break }
      default: throw new Error('trace: ' + n.type);
    } } };
  run(prog);
  if(bad) return null;
  return {cells, gems, fires, blasts, end:{x:st.x, y:st.y}, acts};
}
// The program a student sees: until blocks lose their _k.
const strip = prog => JSON.parse(JSON.stringify(prog, (k, v) => k === '_k' ? undefined : v));

// Builds rows from a set of open cells and marks. Returns null if the map is too big for the board.
function render(open, marks, maxW = 16, maxH = 12){
  const pts = [...open].map(k => k.split(',').map(Number));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs) - 1, y0 = Math.min(...ys) - 1, W = Math.max(...xs) - x0 + 2, H = Math.max(...ys) - y0 + 2;
  if(W > maxW || H > maxH || W < 3 || H < 3) return null;
  const rows = [];
  for(let y = 0; y < H; y++){ let r = ''; for(let x = 0; x < W; x++){ const k = (x + x0) + ',' + (y + y0); r += marks[k] || (open.has(k) ? '.' : '#') } rows.push(r) }
  return rows;
}

// opts: flag (put G at the end), tanks:'face' (tank dirs picked so the reference survives), charges, key
function fromTrace(prog, dir, opts = {}){
  const t = trace(prog, dir); if(!t) return null;
  const open = new Set(t.cells), marks = {};
  t.gems.forEach(k => marks[k] = '*');
  // Cracked walls: the cell ahead of each blast must be on the path (the rover drives through it after).
  for(const b of t.blasts){ const k = b.x + ',' + b.y; if(!open.has(k) || marks[k]) return null; marks[k] = '%' }
  // One charge per blast, on a plain path cell the rover passes before that blast.
  const used = new Set(['0,0', t.end.x + ',' + t.end.y]);
  for(const b of t.blasts){
    const free = t.cells.slice(1, b.at).filter(k => !marks[k] && !used.has(k));
    if(!free.length) return null; const k = pick(free); marks[k] = 'b'; used.add(k);
  }
  // Tanks: each fire shoots down a line. Put the tank 1..3 cells along it, carving the cells between.
  for(const f of t.fires){
    const d = ri(1, opts.far ? 4 : 3); let x = f.x, y = f.y, ok = true;
    for(let i = 1; i <= d; i++){ x += DX[f.dir]; y += DY[f.dir]; const k = x + ',' + y;
      if(i < d){ if(marks[k] && marks[k] !== '.'){ ok = false; break } if(!open.has(k)) open.add(k) }
    }
    const k = x + ',' + y; if(!ok || marks[k] || open.has(k)) return null;
    open.add(k); marks[k] = '^>v<'[pick(opts.tankDirs ? opts.tankDirs(f.dir) : [0,1,2,3])];
  }
  if(opts.key){
    const mid = t.cells.slice(2, -2).filter(k => !marks[k]); if(mid.length < 2) return null;
    const i = ri(0, mid.length - 2), j = ri(i + 1, mid.length - 1); marks[mid[i]] = 'k'; marks[mid[j]] = 'D';
  }
  marks['0,0'] = 'S';
  const ek = t.end.x + ',' + t.end.y;
  // The game is won the moment the rover reaches the flag with every crystal collected, so a crystal on the last
  // square is simply dropped: the rover wins as it drives onto the flag.
  if(opts.flag){ if(marks[ek] === '*') delete marks[ek]; if(marks[ek] && marks[ek] !== '.') return null; marks[ek] = 'G' }
  const map = render(open, marks, opts.maxW, opts.maxH);
  return map && {map, acts:t.acts};
}

// ---------- corridor mode: a winding one-square path for the if / else, while and logic lessons ----------
// turns: 'R' only right, 'L' only left, 'LR' both. Cells never touch the path except the one before, so the
// path sensors (ahead / left / right) see only the real way on.
function corridor(len, turns, segMin = 2, segMax = 5){
  for(let tries = 0; tries < 200; tries++){
    let x = 0, y = 0, dir = ri(0, 3); const startDir = dir, cells = [[0, 0]], seen = new Set(['0,0']); let ok = true, seg = turns === 'S' ? Math.min(len, 13) : ri(segMin, segMax);
    while(cells.length < len && ok){
      if(seg === 0 && turns === 'S'){ ok = cells.length >= 6; break }
      if(seg === 0){ const s = turns === 'LR' ? pick(['L','R']) : turns; dir = s === 'L' ? (dir + 3) % 4 : (dir + 1) % 4; seg = ri(segMin, segMax) }
      const nx = x + DX[dir], ny = y + DY[dir], k = nx + ',' + ny;
      const touches = [0,1,2,3].some(d => { const a = (nx + DX[d]) + ',' + (ny + DY[d]); return seen.has(a) && a !== x + ',' + y });
      if(seen.has(k) || touches){ ok = false; break }
      x = nx; y = ny; seen.add(k); cells.push([x, y]); seg--;
    }
    if(!ok) continue;
    const keys = cells.map(c => c[0] + ',' + c[1]);
    // straight[i]: the path goes straight through cell i (a good spot for a tank or a cracked wall)
    const straight = keys.map((k, i) => i > 0 && i < keys.length - 1 && (cells[i - 1][0] - cells[i][0] === cells[i][0] - cells[i + 1][0]) && (cells[i - 1][1] - cells[i][1] === cells[i][1] - cells[i + 1][1]));
    const dirAt = i => { const a = cells[i], b = cells[i + 1]; return [0,1,2,3].find(d => a[0] + DX[d] === b[0] && a[1] + DY[d] === b[1]) };
    return {keys, cells, startDir, straight, dirAt};
  }
  return null;
}
// marks: {index: char}. The end of the corridor is the flag.
function corridorMap(c, marks, opts = {}){
  const open = new Set(c.keys), m = {};
  Object.entries(marks).forEach(([i, ch]) => m[c.keys[i]] = ch);
  m[c.keys[0]] = 'S'; if(opts.flag !== false) m[c.keys[c.keys.length - 1]] = 'G';
  return render(open, m, opts.maxW, opts.maxH);
}
const sideDirs = d => [(d + 1) % 4, (d + 3) % 4];   // a tank facing across the path never sees down it

// ---------- puzzle text ----------
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const gemsIn = map => map.join('').split('*').length - 1;
const tanksIn = map => (map.join('').match(/[\^>v<]/g) || []).length;
const cracksIn = map => map.join('').split('%').length - 1;
const NAMES = {
  row: ['Ice cave row','Glow worm line','Shell beach','Crystal canal','Moon dust trail','Sunny boardwalk','Pebble path','Comet tail','Coral reef run','Starlight lane','Bubble hall','Frost tunnel'],
  corner: ['Bend in the trail','Elbow cave','Corner camp','Turnaround point','Pocket bend','Hook path','Canyon corner','Reef corner','Snowy corner','Mossy bend'],
  stairs: ['Sand dune steps','Cliff ladder','Waterfall steps','Crater stairs','Terrace hop','Zig and zag','Ladder rocks','Slope slide','Ridge steps','Hill climb'],
  pattern: ['Secret pattern','Echo trail','Drum beat path','Copycat cave','Twin steps','Rhythm road','Loop the loop','Pattern parade','Repeat ridge','Beat the maze','Signal steps','Jumping jacks'],
  nest: ['Box inside a box','Square dance','Garden beds','Tower tour','Block party','Window frames','Crate stack','Fence posts','Brick by brick','Ring road'],
  flag: ['Long voyage','Far flag','Endless tunnel','Lighthouse run','Over the horizon','Base camp','Summit flag','Signal tower','Harbor run','Finish line'],
  tank: ['Guard post','Watch tower','Ambush alley','Fort gate','Outpost','Patrol route','Lookout point','Bunker row','Sentry line','Radar hill','Desert fort','Hidden base'],
  sense: ['Dark tunnel','Mystery maze','Fog path','Night drive','Blind corner','Cave sensors','Twisty trail','Snake path','Smart rover','Feel the way','Robot eyes','Bat cave'],
  vars: ['Growing snail','Snail shell','Whirlpool','Spiral galaxy','Tornado path','Growing steps','Shrinking spiral','Count up','Count down','Number trail','Bigger and bigger','Coil'],
  func: ['My move','Helper steps','Stamp it','Recipe road','Same again','Copy machine','Toolbox trail','Repeat recipe','Call me','Shortcut steps','Magic words','Spell book'],
  walls: ['Crumbly cave','Rock breaker','Mine shaft','Demolition day','Cracked canyon','Boulder road','Quarry run','Blast zone','Rubble road','Treasure vault','Gravel pit','Stone smasher'],
  logic: ['Both or either','Not this way','Two checks','Decision cave','Fork in the road','True or false','Robot logic','And or not','Clever turns','Choice trail'],
  whilep: ['Keep rolling','While the road lasts','Go until wall','Rolling hills','Long halls','Cruise control','Steady drive','Full speed','Road runner','Track ride'],
  input: ['Size it','Big and small','Any length','Stretch path','Number please','Custom side','Ruler road','Measured steps','Pick a size','Dial a distance'],
  list: ['Shopping list','Number train','List trail','Step list','Recipe list','Map notes','Checklist','Code list','Item by item','To do path'],
};
const usedNames = new Set();
function nameFor(kind, k){ const pool = NAMES[kind]; for(let i = 0; i < pool.length; i++){ const n = pool[(k + i) % pool.length]; if(!usedNames.has(n)){ usedNames.add(n); return n } }
  let i = 2; while(usedNames.has(pool[k % pool.length] + ' ' + i)) i++; const n = pool[k % pool.length] + ' ' + i; usedNames.add(n); return n }

// ---------- templates ----------
// Each returns {kind, prog, dir, map, goal, hint, opts?} or null to try again.
const D = () => ri(0, 3);
function rowT(lv){   // repeat (forward x gap, collect)
  const gap = lv === 'easy' ? ri(1, 2) : ri(1, 3), n = lv === 'easy' ? ri(2, 5) : lv === 'medium' ? ri(4, 7) : ri(5, 9);
  const prog = [rep(n, ...Array(gap).fill(F), C)], dir = D(), r = fromTrace(prog, dir); if(!r) return null;
  return {kind:'row', prog, dir, map:r.map, goal:`Collect all ${n} crystals in the row.`,
    hint: gap === 1 ? `Each crystal needs: move forward, collect crystal. Put both inside a repeat set to ${n}.` : `Each crystal needs ${gap} moves forward, then collect crystal. Put those inside one repeat.`};
}
function cornerT(lv){   // repeat a {f,c}; turn; repeat b {f,c}
  const a = ri(2, lv === 'easy' ? 4 : 6), b = ri(2, lv === 'easy' ? 4 : 6), s = pick(['L','R']);
  const prog = [rep(a, F, C), turn(s), rep(b, F, C)], dir = D(), r = fromTrace(prog, dir); if(!r) return null;
  return {kind:'corner', prog, dir, map:r.map, goal:`Collect the ${a + b} crystals around the corner.`,
    hint:`Use one repeat for the first line of crystals, turn ${s === 'L' ? 'left' : 'right'}, then another repeat for the second line.`};
}
function stairsT(lv){   // repeat n {f, (c), s1, f, (c), s2}
  const s = pick(['L','R']), n = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 5 : 4), both = lv !== 'easy' && chance(.6);
  const body = both ? [F, C, turn(s), F, C, turn(other(s))] : [F, turn(s), F, C, turn(other(s))];
  const prog = [rep(n, ...body)], dir = D(), r = fromTrace(prog, dir); if(!r) return null;
  return {kind:'stairs', prog, dir, map:r.map, goal:`Climb the ${n} steps and collect every crystal.`,
    hint:`Build ONE step: ${both ? 'forward, collect, turn, forward, collect, turn back' : 'forward, turn, forward, collect, turn back'}. Then repeat it ${n} times.`};
}
function patternT(lv){   // a random repeated body (no self crossing)
  for(let t = 0; t < 30; t++){
    const len = lv === 'easy' ? ri(3, 4) : lv === 'medium' ? ri(4, 6) : ri(5, 7), body = [];
    let fwd = 0;
    while(body.length < len){ const r_ = R();
      if(r_ < .45){ body.push(F); fwd++ } else if(r_ < .7 && fwd && body[body.length - 1] === F) body.push(C)
      else if(body.length && body[body.length - 1].type !== 'left' && body[body.length - 1].type !== 'right') body.push(pick([Lt, Rt])) }
    if(!body.some(n => n.type === 'collect') || !fwd) continue;
    const n = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 6 : 4), prog = [rep(n, ...body)], dir = D(), r = fromTrace(prog, dir);
    if(!r) continue;
    return {kind:'pattern', prog, dir, map:r.map, goal:`Find the pattern and collect all ${gemsIn(r.map)} crystals.`,
      hint:`The same ${body.length} steps happen ${n} times. Build them once, then put them inside a repeat.`};
  }
  return null;
}
function nestT(lv){   // repeat sides { repeat len {f,c}; turn }
  const len = ri(2, lv === 'hard' ? 4 : 3), sides = lv === 'hard' ? ri(3, 4) : 3, s = pick(['L','R']);
  const prog = [rep(sides, rep(len, F, C), turn(s))], dir = D(), r = fromTrace(prog, dir); if(!r) return null;
  return {kind:'nest', prog, dir, map:r.map, goal:`Collect all ${len * sides} crystals. Try a repeat inside a repeat.`,
    hint:`One side is "forward, collect" ${len} times, then turn ${s === 'L' ? 'left' : 'right'}. Repeat the whole side ${sides} times.`};
}
// until versions: wrap a body in "repeat until at flag" (the open-field run makes k laps)
function untilT(lv, kindBody){
  const s = pick(['L','R']); let body, kind, hint, pre = [];
  const k = lv === 'easy' ? ri(3, 6) : lv === 'medium' ? ri(4, 8) : ri(5, 10);
  if(kindBody === 'row'){ const g = chance(.5) ? 1 : 2; body = g === 1 ? [F, C] : [F, F, C]; kind = 'flag'; hint = `Put ${g === 1 ? '"move forward, collect crystal"' : '"move forward" twice and "collect crystal"'} inside "repeat until at flag". No counting needed.` }
  else if(kindBody === 'plain'){ body = [F]; kind = 'flag'; hint = 'Put one "move forward" inside "repeat until at flag".' }
  else if(kindBody === 'stairs'){ const c = lv !== 'easy' && chance(.6); body = c ? [F, C, turn(s), F, turn(other(s))] : [F, turn(s), F, turn(other(s))]; kind = 'stairs'; hint = `One step is: forward, ${c ? 'collect, ' : ''}turn, forward, turn back. Repeat it until the rover is at the flag.` }
  else if(kindBody === 'pre'){ const a = ri(2, 5); pre = [rep(a, F), turn(s)]; body = [F, C]; kind = 'flag'; hint = `First count: repeat ${a} times move forward, then turn. After that, "repeat until at flag" with forward and collect inside.` }
  else { const p = patternT(lv); if(!p) return null; body = p.prog[0].body; kind = 'pattern'; hint = `Find the steps that repeat, then put them inside "repeat until at flag".` }
  const u = until(...body); u._k = kindBody === 'pre' ? ri(3, 6) : k;
  const prog = [...pre, u], dir = D(), r = fromTrace(prog, dir, {flag:true}); if(!r) return null;
  const g = gemsIn(r.map);
  return {kind, prog, dir, map:r.map, goal: g ? `Collect ${plural(g, 'crystal')} and reach the flag. Don't count the steps!` : 'Reach the flag without counting the steps.', hint};
}

// Tanks (Lessons 7-10)
function tankLineT(lv, drive){   // fire at side tanks along a route (sequencing / drive)
  for(let t = 0; t < 40; t++){
    const segs = lv === 'easy' ? ri(1, 2) : ri(2, 3), prog = [], dir = D();
    for(let i = 0; i < segs; i++){ const a = ri(1, 3); for(let j = 0; j < a; j++) prog.push(F); const s = pick(['L','R']);
      if(chance(.75)){ prog.push(turn(s), X, turn(other(s))) } if(i < segs - 1) prog.push(turn(pick(['L','R']))), prog.push(F) }
    if(!prog.includes(X)) prog.push(X);
    const r = fromTrace(prog, dir, {tankDirs:d => [d, ...sideDirs(d)]}); if(!r) continue;
    const lvObj = {map:r.map, dir, blocks:TB.t8}; if(!simulate(lvObj, prog).win) continue;
    const n = tanksIn(r.map);
    return {kind:'tank', prog, dir, map:r.map, drive, goal: drive ? `You drive! Arrow keys move and turn, Space fires. Destroy ${plural(n, 'tank')}.` : `Destroy ${plural(n, 'tank')}. Turn to face each one, then fire.`,
      hint: drive ? 'Face a tank before you fire. Tanks only see straight down their cannon, so come at them from the side.' : 'Drive to each spot, turn so the tank is straight ahead, fire, then turn back and keep going.'};
  }
  return null;
}
function tankLoopT(lv){   // repeat n { forward x a; turn; fire; turn back } (Lesson 10 loop patterns)
  for(let t = 0; t < 40; t++){
    const a = ri(1, 3), n = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 5 : 4), s = pick(['L','R']), dir = D();
    const prog = [rep(n, ...Array(a).fill(F), turn(s), X, turn(other(s)))];
    const r = fromTrace(prog, dir, {tankDirs:d => [d, ...sideDirs(d)]}); if(!r) continue;
    if(!simulate({map:r.map, dir, blocks:TB.t8}, prog).win) continue;
    return {kind:'tank', prog, dir, map:r.map, goal:`${plural(n, 'tank')} wait in a row of side tunnels. Destroy them all with a loop.`,
      hint:`At each tunnel the steps are the same: ${a === 1 ? 'move forward' : `move forward ${a} times`}, turn ${s === 'L' ? 'left' : 'right'}, fire, turn back. Repeat them ${n} times.`};
  }
  return null;
}
function tankPatrolT(lv, withRepeat){   // until flag { iftank {fire}; forward } in a straight or bent hall
  for(let t = 0; t < 60; t++){
    const c = corridor(lv === 'easy' ? ri(6, 9) : ri(8, 13), pick(['L','R']), 3, 8); if(!c) continue;
    const spots = c.straight.map((s, i) => s && i > 1 && i < c.keys.length - 2 ? i : -1).filter(i => i > 0);
    const n = Math.min(spots.length, lv === 'easy' ? ri(1, 2) : ri(2, 3)); if(!n) continue;
    const marks = {}; const chosen = []; for(let g = 0; g < 50 && chosen.length < n; g++){ const i = pick(spots); if(!chosen.some(j => Math.abs(j - i) < 2)) chosen.push(i) }
    chosen.forEach(i => marks[i] = '^>v<'[pick(sideDirs(c.dirAt(i)))]);
    const map = corridorMap(c, marks); if(!map) continue;
    const turnsIn = c.straight.slice(1, -1).some(s => !s);
    const prog = turnsIn ? [until(iftank(X), ife('ahead', [F], [pick(['L','R']) === 'L' ? Lt : Rt]))] : [until(iftank(X), F)];
    // For bent halls the turn side must match the corridor's turns
    const tries = turnsIn ? [[until(iftank(X), ife('ahead', [F], [Lt]))], [until(iftank(X), ife('ahead', [F], [Rt]))]] : [prog];
    const lvObj = {map, dir:c.startDir, blocks:TB.t7};
    const ok = tries.find(p => simulate(lvObj, p).win); if(!ok) continue;
    return {kind:'tank', prog:ok, dir:c.startDir, map, blocks: turnsIn ? [...TB.t7, 'ifelse'] : TB.t7,
      goal:`Patrol to the flag. Fire whenever a tank is straight ahead.`,
      hint: turnsIn ? 'Inside "repeat until at flag": "if tank ahead" fire, then if there is a path ahead move forward, else turn.' : 'Inside "repeat until at flag" put "if tank ahead: fire cannon", then "move forward".'};
  }
  return null;
}
function turretT(lv){   // rover in the middle, tanks around: untilclear { iftank {fire}; turn }
  for(let t = 0; t < 40; t++){
    const arms = [0,1,2,3].filter(() => chance(.7)); if(arms.length < (lv === 'easy' ? 2 : 3)) continue;
    const open = new Set(['0,0']), marks = {'0,0':'S'};
    for(const d of arms){ const len = ri(1, lv === 'hard' ? 4 : 3); let x = 0, y = 0;
      for(let i = 1; i <= len; i++){ x += DX[d]; y += DY[d]; open.add(x + ',' + y) } marks[x + ',' + y] = '^>v<'[pick(sideDirs(d))] }
    // extra empty arms so the rover must check
    [0,1,2,3].filter(d => !arms.includes(d)).forEach(d => { if(chance(.5)) open.add(DX[d] + ',' + DY[d]) });
    const map = render(open, marks); if(!map) continue;
    const s = pick(['L','R']), dir = D(), prog = [untilclear(iftank(X), turn(s))];
    if(!simulate({map, dir, blocks:TB.t7}, prog).win) continue;
    return {kind:'tank', prog, dir, map, goal:`Tanks hide in every direction. Spin and fire until no tanks are left.`,
      hint:`Inside "repeat until no tanks left": "if tank ahead: fire cannon", then turn ${s === 'L' ? 'left' : 'right'}.`};
  }
  return null;
}

// Sensor lessons (11-13, 16, 19-22): a winding path the rover feels its way along.
function senseT(lv, opt){
  for(let t = 0; t < 80; t++){
    const turns = opt.turns || (lv === 'easy' ? pick(['L','R']) : 'LR');
    const c = corridor(lv === 'easy' ? ri(7, 11) : lv === 'medium' ? ri(10, 16) : ri(14, 22), turns, 2, 5); if(!c) continue;
    const marks = {}, inner = c.keys.map((k, i) => i).slice(1, -1);
    const free = () => inner.filter(i => !marks[i]);
    if(opt.gems){ const n = Math.min(free().length, ri(opt.gems[0], opt.gems[1])); for(let j = 0; j < n; j++){ const f = free(); if(f.length) marks[pick(f)] = '*' } }
    if(opt.tanks){ const sp = inner.filter(i => c.straight[i] && !marks[i] && i > 1); const n = Math.min(sp.length, ri(opt.tanks[0], opt.tanks[1]));
      for(let j = 0; j < n; j++){ const f = sp.filter(i => !marks[i] && !marks[i - 1] && !marks[i + 1]); if(!f.length) break; const i = pick(f); marks[i] = '^>v<'[pick(sideDirs(c.dirAt(i)))] } }
    if(opt.cracks){ const sp = inner.filter(i => c.straight[i] && !marks[i] && i > 2); const n = Math.min(sp.length, ri(opt.cracks[0], opt.cracks[1]));
      const placed = []; for(let j = 0; j < n; j++){ const f = sp.filter(i => !marks[i] && !marks[i - 1] && !marks[i + 1]); if(!f.length) break; const i = pick(f); marks[i] = '%'; placed.push(i) }
      // a charge before each crack
      for(const i of placed.sort((a, b) => a - b)){ const f = inner.filter(j => j < i && !marks[j]); if(!f.length){ marks[i] = undefined; continue } marks[pick(f)] = 'b' }
      Object.keys(marks).forEach(k => marks[k] === undefined && delete marks[k]);
      if(opt.cracks[0] && !Object.values(marks).includes('%')) continue }
    if(opt.key){ const f = free().filter(i => i > 1 && i < c.keys.length - 2); if(f.length < 2) continue; f.sort((a, b) => a - b); const i = f[ri(0, Math.floor(f.length / 2) - 1)] ?? f[0], j = f[f.length - 1]; if(i >= j) continue; marks[i] = 'k'; marks[j] = 'D' }
    const map = corridorMap(c, marks); if(!map) continue;
    const lvObj = {map, dir:c.startDir, blocks:opt.blocks};
    for(const prog of opt.progs(turns, c)){
      if(!simulate(lvObj, prog).win) continue;
      return {kind:opt.kind || 'sense', prog, dir:c.startDir, map, blocks:opt.blocks, goal:opt.goal(map), hint:opt.hint(turns)};
    }
  }
  return null;
}
const sideName = s => s === 'L' ? 'left' : 'right';
const follow = turns => turns === 'LR' ? [ife('ahead', [F], [ife('left', [Lt], [Rt])]), ife('ahead', [F], [ife('right', [Rt], [Lt])])] : [ife('ahead', [F], [turn(turns)])];
const followTxt = turns => turns === 'LR' ? 'if there is a path ahead, move forward; else check left and turn that way, or turn right' : `if there is a path ahead, move forward, else turn ${sideName(turns)}`;

// Variables (14-16): growing / shrinking spirals and steps
function varT(lv, opt = {}){
  for(let t = 0; t < 40; t++){
    const s = pick(['L','R']), dir = D(), kind = pick(lv === 'easy' ? ['grow','stairs'] : ['grow','shrink','stairs','grow2']);
    let prog, goal, hint;
    if(kind === 'grow'){ const a = ri(1, 2), n = ri(3, lv === 'hard' ? 6 : 5); prog = [setv(a), rep(n, rv(F, C), turn(s), chg(1))];
      hint = `Set steps to ${a}. Then repeat ${n} times: "repeat steps times" (forward, collect), turn ${sideName(s)}, change steps by 1.` }
    else if(kind === 'grow2'){ const a = ri(1, 2), n = ri(3, 5); prog = [setv(a), rep(n, rv(F, C), turn(s), chg(2))];
      hint = `Each side is 2 longer than the one before. Use "change steps by 2" after each turn.` }
    else if(kind === 'shrink'){ const a = ri(4, 6), n = ri(3, Math.min(5, a)); prog = [setv(a), rep(n, rv(F, C), turn(s), chg(-1))];
      hint = `Start big: set steps to ${a}. After each side, change steps by -1 so the next side is shorter.` }
    else { const a = ri(1, 2), n = ri(3, 4); prog = [setv(a), rep(n, rv(F), C, turn(s), F, turn(other(s)), chg(1))];
      hint = `Each step is longer than the last. Inside the repeat: "repeat steps times" forward, collect, turn, forward, turn back, change steps by 1.` }
    if(opt.tank){ const last = prog[1]; last.body.splice(last.body.length - 1, 0); }
    const r = fromTrace(prog, dir); if(!r) continue;
    goal = `The path ${kind === 'shrink' ? 'gets shorter' : 'gets longer'} each time. Collect all ${gemsIn(r.map)} crystals using the variable steps.`;
    return {kind:'vars', prog, dir, map:r.map, goal, hint};
  }
  return null;
}

// Functions (17-19): a helper used at several places
function funcT(lv, opt = {}){
  for(let t = 0; t < 60; t++){
    const s = pick(['L','R']), dir = D(), shape = pick(opt.tank ? ['tank'] : ['bump','hook','corner2']);
    let body;
    if(shape === 'bump') body = [F, turn(s), F, C, turn(other(s)), F];
    else if(shape === 'hook') body = [F, C, F, C, turn(s)];
    else if(shape === 'corner2') body = [F, F, C, turn(s), F, C];
    else body = [F, turn(s), X, turn(other(s))];
    if(lv === 'hard' && shape !== 'tank') body = [...body, F];
    const calls = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 5 : 4), main = [];
    for(let i = 0; i < calls; i++){ main.push(call); if(i < calls - 1 && chance(lv === 'easy' ? .3 : .55)) main.push(pick([F, Lt, Rt])) }
    const prog = [def(...body), ...main];
    const r = fromTrace(prog, dir, {tankDirs:d => [d, ...sideDirs(d)]}); if(!r) continue;
    if(!simulate({map:r.map, dir, blocks:TB.f}, prog).win) continue;
    const g = gemsIn(r.map), tk = tanksIn(r.map);
    return {kind:'func', prog, dir, map:r.map, goal: tk ? `Destroy ${plural(tk, 'tank')}. The same moves happen at each one: put them in a function.` : `Collect all ${g} crystals. The same moves happen ${calls} times: put them in a function and call it.`,
      hint:`Put the moves that repeat inside "define my function". Then use "call my function" each time you need them${main.length > calls ? ', with the extra moves in between' : ''}.`};
  }
  return null;
}

// Functions with inputs (23-25) and lists (26-28)
function inputT(lv, opt = {}){
  for(let t = 0; t < 60; t++){
    const s = pick(['L','R']), dir = D(), withC = chance(.8);
    const body = [rn(F, ...(withC ? [C] : [])), turn(s)];
    let main, hint;
    if(opt.vars){ const a = ri(1, 2), n = ri(3, 5); main = [setv(a), rep(n, calln('steps'), chg(1))]; hint = `Your function takes n and goes n squares${withC ? ', collecting' : ''}, then turns. Call it with steps, and change steps by 1 each time.` }
    else { const k = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 5 : 4); main = []; for(let i = 0; i < k; i++) main.push(calln(ri(1, lv === 'easy' ? 4 : 6)));
      hint = `Define my function (n): "repeat n times" ${withC ? '(forward, collect)' : 'forward'}, then turn ${sideName(s)}. Call it once per side with that side's length.` }
    const prog = [defn(...body), ...main], r = fromTrace(prog, dir); if(!r) continue;
    return {kind:'input', prog, dir, map:r.map, goal:`Each side is a different length. Use one function with an input n${withC ? ` and collect all ${gemsIn(r.map)} crystals` : ''}.`, hint};
  }
  return null;
}
function listT(lv, opt = {}){
  for(let t = 0; t < 60; t++){
    const s = pick(['L','R']), dir = D(), k = ri(lv === 'easy' ? 2 : 3, lv === 'hard' ? 5 : 4), items = [];
    for(let i = 0; i < k; i++) items.push(ri(1, lv === 'easy' ? 4 : 6));
    let prog, hint;
    if(opt.func){ prog = [defn(rn(F, C), turn(s)), ...items.map(add), each(calln('item'))]; hint = 'Put the side lengths in the list. For each item, call my function with item.' }
    else { const withC = chance(.75); prog = [...items.map(add), each(ritem(F, ...(withC ? [C] : [])), turn(s))];
      hint = `Add each side length to the list (${items.join(', ')}). Then "for each item in list": "repeat item times" ${withC ? '(forward, collect)' : 'forward'}, turn ${sideName(s)}.` }
    const r = fromTrace(prog, dir); if(!r) continue;
    const g = gemsIn(r.map);
    return {kind:'list', prog, dir, map:r.map, goal:`Store the side lengths in a list, then loop over it${g ? ` to collect ${plural(g, 'crystal')}` : ' to drive the path'}.`, hint};
  }
  return null;
}
// Walls and keys with simple sequences / loops (20)
function wallLoopT(lv){
  for(let t = 0; t < 60; t++){
    const n = ri(2, lv === 'easy' ? 3 : 5), a = ri(1, 2), dir = D(), key = lv !== 'easy' && chance(.5);
    const prog = [rep(n, ...Array(a).fill(F), B, F)];
    const r = fromTrace(prog, dir, {key}); if(!r) continue;
    if(!simulate({map:r.map, dir, blocks:TB.w20}, prog).win) continue;
    return {kind:'walls', prog, dir, map:r.map, goal:`Blast through ${plural(cracksIn(r.map), 'cracked wall')}. Pick up a charge before each blast.${key ? ' Grab the key to open the gate.' : ''}`,
      hint:`Repeat: ${a === 1 ? 'move forward' : 'move forward twice'} (picking up the charge), blast wall ahead, move forward.`};
  }
  return null;
}

// ---------- the course: what each lesson's puzzles are made of ----------
const LESSON_PLAN = {
  1: lv => pick([rowT, rowT, cornerT])(lv),
  2: lv => pick([rowT, cornerT, stairsT])(lv),
  3: lv => pick(lv === 'easy' ? [patternT, stairsT] : [patternT, patternT, nestT, stairsT])(lv),
  4: lv => untilT(lv, pick(['plain','row','row','pre'])),
  5: lv => untilT(lv, pick(['row','plain','stairs'])),
  6: lv => untilT(lv, pick(['stairs','pattern','pattern','pre'])),
  7: (lv, k) => (lv === 'easy' || k <= 3) ? tankLineT(lv, true) : pick([tankPatrolT, turretT])(lv),
  8: lv => tankLineT(lv, false),
  9: lv => pick([tankPatrolT, tankPatrolT, turretT])(lv),
  10: lv => pick([tankLoopT, tankLoopT, turretT])(lv),
  11: lv => pick([
    () => senseT(lv, {blocks:TB.ie, progs:t => follow(t).map(f => [until(f)]), goal:() => 'Feel your way to the flag. Check for a path before each move.', hint:t => `Inside "repeat until at flag": ${followTxt(t)}.`}),
    () => senseT(lv, {turns:'S', blocks:TB.ie, gems:[2, 5], progs:() => [[until(ife('crystal', [C], [F]))]], goal:m => `Some squares have crystals. Collect all ${gemsIn(m)} on the way to the flag.`, hint:() => 'Inside "repeat until at flag": if crystal here, collect crystal, else move forward.'}),
  ])(),
  12: lv => pick([
    () => senseT(lv, {blocks:TB.ie, progs:t => follow(t).map(f => [until(f)]), goal:() => 'A twisty path to the flag. Let the rover decide where to turn.', hint:t => `Inside "repeat until at flag": ${followTxt(t)}.`}),
    () => senseT(lv, {turns:'S', blocks:TB.ie, tanks:[1, 3], progs:() => [[until(ife('tank', [X], [F]))]], goal:m => `Tanks block the hall. Destroy ${plural(tanksIn(m), 'tank')} on the way to the flag.`, hint:() => 'Inside "repeat until at flag": if tank ahead, fire cannon, else move forward.'}),
    () => senseT(lv, {turns:lv === 'easy' ? 'S' : undefined, blocks:TB.ie, gems:[2, 5], progs:t => t === 'S' ? [[until(ife('crystal', [C], [F]))]] : follow(t).map(f => [until(ife('crystal', [C], [f]))]), goal:m => `Collect ${plural(gemsIn(m), 'crystal')} and reach the flag.`, hint:t => t === 'S' ? 'If crystal here: collect, else move forward. Repeat until at flag.' : `If crystal here: collect. Else: ${followTxt(t)}.`}),
  ])(),
  13: lv => senseT(lv, {blocks:TB.ie, gems:[2, 6], tanks:lv === 'easy' ? [0, 0] : [0, 2],
    progs:t => follow(t === 'S' ? 'R' : t).map(f => [until(ife('crystal', [C], [ife('tank', [X], [f])]))]),
    goal:m => `Crystals${tanksIn(m) ? ', tanks' : ''} and twists. Reach the flag with everything done.`,
    hint:t => `Check in order: crystal here? collect. ${'Tank ahead? fire. '}Otherwise ${followTxt(t)}.`}),
  14: lv => varT(lv),
  15: lv => varT(lv),
  16: lv => varT(lv === 'easy' ? 'easy' : 'hard'),
  17: (lv, k) => funcT(lv, {tank: k % 4 === 3}),
  18: (lv, k) => funcT(lv, {tank: k % 3 === 2}),
  19: lv => funcT(lv === 'easy' ? 'easy' : 'hard'),
  20: (lv, k) => k % 2 ? wallLoopT(lv) : lv === 'hard'
    ? senseT(lv, {turns:pick(['L','R']), blocks:TB.w20, cracks:[1, 3], kind:'walls',
        progs:t => [[until(ife('cracked', [B], [ife('ahead', [F], [turn(t)])]))]], goal:m => `A winding mine with ${plural(cracksIn(m), 'cracked wall')}. Blast them and find the flag.`,
        hint:t => `Inside "repeat until at flag": if cracked wall ahead, blast it. Else: if path ahead, move forward, else turn ${sideName(t)}.`})
    : senseT(lv, {turns:'S', blocks:TB.w20, cracks:[1, lv === 'easy' ? 2 : 4], key:lv !== 'easy' && chance(.6), kind:'walls',
        progs:() => [[until(ife('cracked', [B], [F]))]], goal:m => `Blast ${plural(cracksIn(m), 'cracked wall')} on the way to the flag.${m.join('').includes('D') ? ' Pick up the key to open the gate.' : ''}`, hint:() => 'Inside "repeat until at flag": if cracked wall ahead, blast it, else move forward. Charges and keys are picked up as you drive over them.'}),
  21: lv => senseT(lv, {blocks:TB.w21, kind:'logic', gems:lv === 'easy' ? [0, 0] : [1, 4], turns:lv === 'easy' ? pick(['L','R']) : lv === 'medium' ? pick(['L','R','LR']) : 'LR',
    progs:(t, c) => t === 'LR'
      ? [[until(ife('crystal', [C], [ifl('!ahead', 'and', 'left', [Lt], [ife('ahead', [F], [Rt])])]))], [until(ife('crystal', [C], [ifl('!ahead', 'and', 'right', [Rt], [ife('ahead', [F], [Lt])])]))]]
      : lv === 'easy' ? [[until(ifl('!ahead', 'and', t === 'L' ? 'left' : 'right', [turn(t)], [F]))]]
      : [[until(ife('crystal', [C], [ifl('ahead', 'or', t === 'L' ? '!left' : '!right', [F], [turn(t)])]))]],
    goal:m => gemsIn(m) ? `Collect ${plural(gemsIn(m), 'crystal')} and reach the flag using and / or / not checks.` : 'Reach the flag. Use "and" with "not" to pick the right moment to turn.',
    hint:t => t === 'LR' ? 'If crystal here: collect. Else if (no path ahead) AND (path to the left): turn left. Else: path ahead? move forward, otherwise turn right.'
      : `Use one "if … and / or …" block: turn ${sideName(t)} only when there is NO path ahead, otherwise move forward.`}),
  22: lv => pick([
    () => senseT(lv, {blocks:TB.w22, kind:'whilep', turns:lv === 'easy' ? pick(['L','R']) : undefined,
      progs:t => t === 'LR' ? [[until(wh('ahead', F), ife('left', [Lt], [Rt]))], [until(wh('ahead', F), ife('right', [Rt], [Lt]))]] : [[until(wh('ahead', F), turn(t))]],
      goal:() => 'Roll along each hall while there is a path ahead, then turn.', hint:t => t === 'LR' ? 'Inside "repeat until at flag": "repeat while path ahead" move forward. Then turn toward the open side.' : `Inside "repeat until at flag": "repeat while path ahead" move forward, then turn ${sideName(t)}.`}),
    () => senseT(lv, {turns:'S', blocks:TB.w22, kind:'whilep', cracks:[1, 3],
      progs:() => [[until(wh('!cracked', F), B)]], goal:m => `Drive while there is no cracked wall ahead, then blast it. ${plural(cracksIn(m), 'wall')} to break.`, hint:() => 'Inside "repeat until at flag": "repeat while no cracked wall ahead" move forward, then blast wall ahead.'}),
  ])(),
  23: lv => inputT(lv),
  24: lv => inputT(lv),
  25: (lv, k) => inputT(lv, {vars: k % 2 === 0}),
  26: lv => listT(lv),
  27: lv => listT(lv),
  28: (lv, k) => listT(lv, {func: k % 2 === 0}),
};
const LESSON_BLOCKS = {1:TB.r,2:TB.r,3:TB.r,4:TB.u,5:TB.u,6:TB.u,7:TB.t7,8:TB.t8,9:TB.t7,10:[...TB.t8,'iftank','untilclear'],11:TB.ie,12:TB.ie,13:TB.ie,
  14:TB.v,15:TB.v,16:TB.v16,17:TB.f,18:TB.f,19:TB.f19,20:TB.w20,21:TB.w21,22:TB.w22,23:TB.n23,24:TB.n23,25:TB.n25,26:TB.l26,27:TB.l26,28:TB.l28};

// ---------- build ----------
function classroomMaps(){
  const ctx = {window:{}, console}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../../academy/course.js'), 'utf8') + '\n;this.LEVELS=LEVELS', ctx);
  return new Set(ctx.LEVELS.map(l => l.map.join('/')));
}
const T0 = Date.now();
function build(){
  const classroom = classroomMaps(), out = [], seenMaps = new Set(), problems = [];
  const levels = ['easy','medium','hard'];
  for(let unit = 1; unit <= 28; unit++) for(const lv of levels){
    const got = [];
    for(let k = 0, tries = 0; got.length < 10; tries++){
      if(process.env.GEN_LOG2) console.error("try", unit, lv, tries, got.length);
      if(tries > 4000){ problems.push(`Lesson ${unit} ${lv}: only ${got.length} puzzles`); break }
      R = rng(unit * 1000003 + levels.indexOf(lv) * 7919 + tries * 104729 + 17);
      let p; try{ p = LESSON_PLAN[unit](lv, got.length) }catch(e){ problems.push(`Lesson ${unit} ${lv}: ${e.message}`); break }
      if(!p) continue;
      const key = p.map.join('/'); if(seenMaps.has(key) || classroom.has(key)) continue;
      const blocks = p.blocks || LESSON_BLOCKS[unit];
      const prog = strip(p.prog), ideal = p.drive ? prog.length : countBlocks(prog);
      // The reference must only use blocks from the toolbox, and must win.
      const types = [...usedTypes(prog)]; if(types.some(t => !blocks.includes(t))) continue;
      const lvObj = {map:p.map, dir:p.dir, blocks};
      const res = simulate(lvObj, prog); if(!res.win) continue;
      // Difficulty steps: easy puzzles stay short, hard ones need more.
      const lim = {easy:[2, 9], medium:[3, 12], hard:[4, 16]}[lv]; if(!p.drive && (ideal < lim[0] || ideal > lim[1])) continue;
      if(p.drive && (ideal < 3 || ideal > 24)) continue;
      seenMaps.add(key);
      const L = {unit, level:lv, title:nameFor(p.kind, unit * 3 + got.length), dir:p.dir, ideal, blocks, goal:p.goal, hint:p.hint, map:p.map, ref:prog};
      if(p.drive){ L.drive = true; L.shells = tanksIn(p.map) + 2; L.blocks = ['forward','left','right','fire'] }
      got.push(L);
    }
    if(process.env.GEN_LOG) console.error(unit, lv, got.length, Date.now() - T0);
    // Easiest first inside each lesson and level
    got.sort((a, b) => a.ideal - b.ideal || a.map.length * a.map[0].length - b.map.length * b.map[0].length);
    out.push(...got);
  }
  return {out, problems};
}

if(require.main === module){
  const {out, problems} = build();
  const check = process.argv.includes('--check');
  // Re-verify everything from scratch
  let bad = 0; for(const L of out){ const r = simulate(L, L.ref); if(!r.win){ bad++; console.error('FAIL', L.unit, L.level, L.title, r) } }
  console.log(`${out.length} puzzles, ${bad} failed, ${problems.length} problems`); problems.forEach(p => console.log('  ' + p));
  if(bad || problems.length) process.exitCode = 1;
  if(!check){
    const dest = path.join(__dirname, '../../academy/family/rover/levels.js');
    fs.mkdirSync(path.dirname(dest), {recursive:true});
    // The reference programs stay out of the page (they would be answers); keep only what the game needs.
    const pub = out.map(({ref, ...L}) => L);
    const blockSets = {}; let bi = 0; const code = pub.map(L => { const k = JSON.stringify(L.blocks); if(!blockSets[k]) blockSets[k] = 'B' + (bi++); return {...L, blocks:'@@' + blockSets[k] + '@@'} });
    const body = JSON.stringify(code, null, 0).replace(/\},\{/g, '},\n{').replace(/"@@(B\d+)@@"/g, '$1');
    fs.writeFileSync(dest, `// Rover Coding Family Edition puzzles: made by tools/family/rover-gen.js (do not edit by hand).\n// ${pub.length} puzzles, every one solved by a reference program at its block goal.\n`
      + '(function(){\n' + Object.entries(blockSets).map(([k, v]) => `const ${v}=${k};`).join('\n') + `\nwindow.ROVER_FAMILY_LEVELS=${body};\n})();\n`);
    // Teacher-free answer notes for Kevin: written to a git-ignored file.
    const keys = path.join(__dirname, 'keys'); fs.mkdirSync(keys, {recursive:true});
    fs.writeFileSync(path.join(keys, 'rover-family-solutions.json'), JSON.stringify(out.map((L, i) => ({n:i + 1, unit:L.unit, level:L.level, title:L.title, ideal:L.ideal, ref:L.ref})), null, 1));
    console.log('wrote', path.relative(process.cwd(), dest));
  }
}
module.exports = {build};
module.exports._t = {wallLoopT, untilT, simulate, cornerT, patternT, fromTrace, trace, set R(v){ R = v }, rng, LESSON_PLAN};
