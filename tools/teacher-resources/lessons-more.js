// Teacher resources content for Lessons 20 onward (see build.js and lessons.js, which has Lessons 1-19 and the shared helpers).
// Same format as lessons.js. New program helpers: Bl blast wall ahead; IL(cond, op, cond2, body, elseBody) if … and / or … else;
// W(cond, body) repeat while; "!ahead" is the opposite check (no path ahead). Puzzle numbers (k) are the Hard puzzles in course.js.
const H = require('./lessons.js').helpers;
const { F, L, R, C, Rp, U, IE, b, fwd, tl, tr, col, rep, cnt, cntA, blocksOf, code, bd, ELD, V, CODE_NOTE, condName, blb } = H;
const Bl = { type: 'blast' };
const IL = (cond, op, cond2, body, elseBody = []) => ({ type: 'iflogic', cond, op, cond2, body, elseBody });
const W = (cond, body) => ({ type: 'while', cond, body });
const VX = {
  obstacle: ['obstacle', 'something that blocks the way', 'obstáculo'],
  crack: ['cracked wall', 'a wall that breaks when the rover blasts it', 'pared agrietada'],
  resource: ['resource', 'something you only have a few of, like charges', 'recurso'],
  key: ['key', 'opens the locked gate when the rover picks it up', 'llave'],
  logic: ['logic', 'joining checks to make one smart decision', 'lógica'],
  and: ['and', 'yes only when both checks are yes', 'y'],
  or: ['or', 'yes when at least one check is yes', 'o'],
  not: ['not', 'flips the answer: yes becomes no, no becomes yes', 'no'],
  boolean: ['Boolean', 'a value that can only be true (yes) or false (no)', 'booleano'],
  whileLoop: ['while loop', 'repeats as long as a check is yes', 'bucle mientras'],
  truev: ['true', 'the answer yes', 'verdadero'],
  falsev: ['false', 'the answer no', 'falso'],
};
const STD = { logic: ['2-AP-10', '2-AP-12', '2-AP-17', '2-AP-19'] };
const TIPS = {
  walls: ['<b>Charge first.</b> Drive onto an orange charge before you blast. The box above the board counts your charges.', '<b>Face the wall.</b> Blast breaks the cracked wall straight ahead. Solid rock never breaks.', '<b>Blast, then drive.</b> After the blast, move forward into the hole.', '<b>Key, then gate.</b> The gold gate stays shut until the rover has the key.'],
  logic: ['<b>Say it as a sentence:</b> "If there is a path left <b>and</b> a path right, turn left."', '<b>and</b> needs both answers to be yes. <b>or</b> needs only one.', '<b>Not flips it.</b> "No path ahead" is yes when the road is blocked.', '<b>Test on paper.</b> Point at a square and answer both checks before you run.'],
  whiles: ['<b>Check first.</b> repeat while asks before every lap. If the answer is no at the start, the blocks inside never run.', '<b>Will it stop?</b> Something inside the loop has to change the answer, or it repeats forever.', '<b>While or until?</b> Until stops when the answer becomes yes; while stops when it becomes no.', '<b>Where does it stop?</b> Look at where the rover is and which way it faces after the loop.'],
};
const DESIGN = {
  walls: 'Draw a road with cracked walls (draw an X on the square), charges (draw a small box) and a flag (⚑). Add a key and a gate if you like. Write the program, then swap with a partner and check that there are enough charges.',
  logic: 'Draw a road with side roads and one crossroads, and a flag (⚑) at the end. Write one program with "if … and …" or "if … or …", then swap with a partner and test it.',
  whiles: 'Draw a spiral or stairs where every side is a different length, with a flag (⚑) at the end. Write a program with repeat while, then swap with a partner and test it.',
};
const LEG = {
  walls: [['B', 'blast wall ahead'], ['if cracked wall ahead [ B ]', 'blast only when there is a wall']],
  logic: [['if path left and path right [ L ]', 'both must be yes'], ['if path left or path right [ C ]', 'one yes is enough'], ['if no path ahead [ … ]', 'not: the opposite check']],
  whiles: [['while path ahead [ F ]', 'repeat while path ahead'], ['while no crystal here [ F ]', 'repeat while no crystal here'], ['until flag [ … ]', 'repeat until at flag']],
};
const truth = `<table style="border-collapse:collapse;font-size:24px;margin-top:10px"><tr><th style="padding:4px 14px">path left</th><th style="padding:4px 14px">path right</th><th style="padding:4px 14px">and</th><th style="padding:4px 14px">or</th></tr>
  ${[['yes', 'yes', 'yes', 'yes'], ['yes', 'no', 'no', 'yes'], ['no', 'yes', 'no', 'yes'], ['no', 'no', 'no', 'no']].map(r => `<tr>${r.map((c, i) => `<td style="padding:4px 14px;text-align:center;border-top:1px solid #ccc${i > 1 ? ';font-weight:700' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;

// ----- Unit 5 (Lessons 23-25): functions with inputs -----
const DN = body => ({ type: 'funcn', body }), CN = n => ({ type: 'calln', n }), RN = body => ({ type: 'repeatn', body });
const { Sv, Ch, RV } = H;
const defnb = b('func', 'define my function (<span class="num">n</span>)'), repnb = b('loop', 'repeat <span class="num">n</span> times'), cnb = b('func', 'call my function with <span class="num">3</span>');
Object.assign(VX, {
  input: ['input', 'a number you give a function when you call it', 'entrada'],
  parameter: ['parameter', 'the name of the input inside the function, like n', 'parámetro'],
});
STD.inputs = ['2-AP-13', '2-AP-14', '2-AP-17', '2-AP-19'];
TIPS.inputs = ['<b>Find the number that changes.</b> The shape stays the same; the number that changes is the input.', '<b>n is the input.</b> Inside the function, repeat n times uses whatever number the call gave.', '<b>Test one call.</b> Call the function once with a small number and watch where the rover stops and which way it faces.', '<b>Count the blocks.</b> The define block, the blocks inside it and every call all count.'];
TIPS.inputs3 = ['<b>Find the start and the change.</b> 1, 2, 3 means set steps to 1 and change by +1.', '<b>Call with steps.</b> Pick "steps" in the call menu so the function gets the number in the box.', '<b>Call, then change.</b> Inside the repeat, call first, then change steps.', '<b>Watch both boxes.</b> steps is the box you change; n shows the number the function got.'];
DESIGN.inputs = 'Draw stairs or a spiral where every part has the same shape but a different size. Write one function with an input n and the calls, then swap with a partner and check.';
DESIGN.inputs3 = 'Draw a pattern that grows or shrinks by the same amount each time (like 1, 2, 3, 4). Write the function, then set, call with steps and change. Swap with a partner and check.';
LEG.inputs = [['function (n) [ repeat n [ F ] R ]', 'define my function (n)'], ['repeat n [ F ]', 'repeat n times'], ['call 3', 'call my function with 3']];
LEG.inputs2 = [...LEG.inputs, ['repeat 3 [ call 2 ]', 'a call inside a repeat']];
LEG.inputs3 = [['call steps', 'call my function with steps'], ['set 1', 'set steps to 1'], ['change +1', 'change steps by +1'], ['repeat n [ F ]', 'repeat n times']];

// ----- Unit 6 (Lessons 26-28): lists -----
const AD = n => ({ type: 'listadd', n }), FE = body => ({ type: 'foreach', body }), RI = body => ({ type: 'repeatitem', body });
const adb = b('list', 'add <span class="num">3</span> to list'), feb = b('list', 'for each item in list');
Object.assign(VX, {
  list: ['list', 'many numbers kept in order', 'lista'],
  item: ['item', 'the number in the list that the loop is on now', 'elemento'],
  element: ['add to list', 'put a number at the end of the list', 'agregar a la lista'],
});
STD.lists = ['2-AP-11', '2-AP-12', '2-AP-13', '2-AP-17'];
TIPS.lists = ['<b>Write the list from the map.</b> One number for each part, in order.', '<b>item changes every lap.</b> Lap 1 uses the first number, lap 2 the second, and so on.', '<b>Use repeat item times</b> inside the loop, not repeat 3 times, so every lap can be different.', '<b>Order matters.</b> If the rover stops too early or too late, check the order of your list.'];
TIPS.lists3 = ['<b>List first.</b> Write the numbers from the map before you build the loop.', '<b>Check inside.</b> A check inside repeat item times runs on every square; after it, once per part.', '<b>A blast does not move.</b> After a blast, the hole is the first square of the next part.', '<b>call my function with item</b> gives the function the number the loop is on.'];
DESIGN.lists = 'Draw stairs, gaps or a spiral where each part is a different size. Write the list and the loop, then swap with a partner and check.';
DESIGN.lists3 = 'Draw a final mission with parts of different lengths, some crystals and one cracked wall. Write the list and the loop with a check, then swap with a partner.';
LEG.lists = [['add 3', 'add 3 to list'], ['for each [ … ]', 'for each item in list'], ['repeat item [ F ]', 'repeat item times']];
LEG.lists2 = [...LEG.lists, ['repeat 2 [ for each [ … ] ]', 'a list loop inside a repeat']];
LEG.lists3 = [...LEG.lists, ['if crystal [ C ]', 'check inside the loop'], ['call item', 'call my function with item']];

module.exports = [

// ===== Lesson 20: Destroy walls =====
{
  n: 20, unitName: 'Logic and walls', notation: 'CB', legend: LEG.walls,
  titleHtml: 'Destroy <em>walls</em>', tagline: 'Pick up charges, blast cracked walls and open the gate.',
  goals: ['Use a <b>charge</b> to blast a <b>cracked wall</b>', 'Pick up a <b>key</b> to open a locked gate', 'Use <b>if cracked wall ahead</b> to blast only when a wall is there'],
  warmup: { time: '3 minutes', title: 'Tickets please', body: `<div class="row"><div class="grow"><p>Every student gets <b>2 paper tickets</b>. Three doors (chairs) block the walk to the board. Each door costs one ticket.</p><p class="big">Can you reach the board?</p><p class="muted">What do you need to plan before you start walking?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">You need <b>3 tickets</b> but have 2. You must <b>pick up</b> another ticket on the way. Charges in the game work the same: count them before you blast.</p></div></div>`, note: 'Hide a spare ticket on the route. Students discover they must collect a resource before they can use it.' },
  review: { title: 'Blocks you know', body: `<div class="row"><div class="grow"><p>${rep('repeat <span class="num">3</span> times', fwd)} ${rep('repeat until at flag', fwd)}</p><p>${rep('if path ahead', fwd, 'logic')}</p><p>New today: ${blb} and a new check: <b>cracked wall ahead</b>.</p></div></div>`, note: 'Everything from Lessons 1 to 19 still works. Today adds one block and one check.' },
  concepts: [
    { kicker: 'Big idea', title: 'Blast the <em>cracked</em> wall', body: `<div class="row">${bd(['#######', '#Sb%.G#', '#######'], 1, 60)}<div class="grow"><p>Drive onto the orange <b>charge</b> to pick it up. Facing the cracked wall, blast it. Then drive through.</p><div class="prog reveal">${blocksOf([F, Bl, Rp(3, [F])])}</div><p class="reveal" style="margin-top:14px">${cnt(4)}</p></div></div>`, note: 'Easy puzzle 20.1. One charge breaks one cracked wall. Solid rock never breaks.' },
    { kicker: 'Big idea', title: 'Keys open <em>gates</em>', body: `<div class="row">${bd(['#####', '#k###', '#SDG#', '#####'], 1, 70)}<div class="grow"><p>The gold gate is locked. Drive over the <b>key</b> first. Then the gate opens like a road.</p><div class="prog reveal">${blocksOf([L, F, Rp(2, [L]), F, L, Rp(2, [F])])}</div></div></div>`, note: 'Easy puzzle 20.3. There is no "use key" block: picking it up is enough.' },
    { kicker: 'Big idea', title: 'Check <em>before</em> you blast', body: `<div class="row">${bd(['#########', '#S.%.%.G#', '#########'], 1, 52)}<div class="grow"><p>You start with 2 charges. Only some squares have a wall. Blasting where there is no wall is a mistake.</p><div class="prog reveal">${blocksOf([U([IE('cracked', [Bl]), F])])}</div><p class="reveal" style="margin-top:14px">${cnt(4)}: check, maybe blast, then move</p></div></div>`, note: 'Easy puzzle 20.6. The new check "cracked wall ahead" is in the if … else menu.' },
  ],
  together: [{ k: 4, ask: 'Each vault has a cracked door. What are the steps for one vault?', note: 'Puzzle 20.4: forward 2 (pick up a charge), turn left, blast, forward 2, collect, turn around, forward 2, turn left. Repeat it 3 times, then forward.' }, { k: 8, ask: 'Walls, roads and corners. In which order do you check?', note: 'Puzzle 20.8: cracked wall ahead? Blast. Else path ahead? Forward. Else turn right. All inside repeat until at flag.' }],
  tips: TIPS.walls, codeTip: 'Count the walls and the charges before you run.',
  exit: { q: 'The rover has 1 charge. A cracked wall is right in front of it, and the flag is on the square just past the wall. Write the program.', a: `${code('B F F')} · 3 blocks` },
  notes: { title: 'The first lesson of Unit 4 (logic and walls): charges, cracked walls, keys and gates. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'The most common mistake is blasting without a charge, or blasting rock.', code: CODE_NOTE },
  trace: [
    { map: ['########', '#Sb%..G#', '########'], dir: 1, prog: [F, Bl, F, F, F, F], q: 'Where does the rover pick up the charge? Does it reach the flag?', answer: 'It picks up the charge on the first square, and yes, it reaches the flag.', why: 'F drives onto the charge, B breaks the wall, then 4 F blocks drive to the flag.', expect: { won: true, blasted: 1 } },
    { map: ['#######', '#S.%.G#', '#######'], dir: 1, prog: [F, Bl, F, F, F], q: 'The rover starts with no charges. What happens at the blast block? Why?', answer: 'The program stops at the blast block.', why: 'There is no charge on this map, so the rover has nothing to blast with.', expectFail: true, expect: { blasted: 0 } },
  ],
  traceInstr: "Draw the rover's path with a pencil. Cross out each cracked wall the rover blasts.",
  writeInstr: 'Use B for blast wall ahead. Count the charges before you write the program.',
  write: [{ k: 2, q: 'Blast every cracked wall and reach the flag. Find the pattern and use a repeat.' }, { k: 6, q: 'You start with charges. Check for a cracked wall before every step.' }],
  partC: { title: 'Blast or not?', pts: 'Decide', instr: 'Read each situation. Write what the rover should do.', colA: 'The situation', colB: 'What should the rover do?',
    rows: [
      { a: 'A cracked wall is in front of the rover. It has 1 charge.', key: `${code('B')} then ${code('F')}: blast the wall, then drive into the hole.` },
      { a: 'Solid rock is in front of the rover. It has 3 charges.', key: 'Turn. Rock never breaks, so blasting rock does not work.' },
      { a: 'A cracked wall is ahead, the rover has 0 charges, and a charge is 2 squares behind it.', key: 'Go back and drive onto the charge first, then come back and blast.' },
      { a: 'The gate is locked and the key is in a side pocket.', key: 'Drive into the pocket to pick up the key, come back, then drive through the gate.' },
    ] },
  design: DESIGN.walls,
  reflect: { q: 'Why is it smart to check "cracked wall ahead" before blasting?', look: 'charges counted and a blast only in front of a cracked wall', key: 'charges are limited, and blasting where there is no wall is a mistake; the check makes the rover blast only when a wall is really there.' },
  vocab: [VX.obstacle, VX.crack, VX.resource, VX.key, V.condition],
  ell: { eld: [ELD.SI, ELD.SCC, ELD.SCA],
    frames: [['If there is a cracked wall ahead, then the rover ____.', 'blasts'], ['The rover needs a ____ to blast a wall.', 'charge'], ['The gate opens when the rover has the ____.', 'key']],
    choices: [
      { text: 'Which wall can the rover blast?', opts: ['Solid rock', 'A cracked wall', 'Any wall'], a: 1 },
      { text: 'The rover has 0 charges. What must it do before it blasts?', opts: ['Pick up a charge', 'Turn around', 'Collect a crystal'], a: 0 },
    ] },
  plan: {
    overview: 'The first lesson of Unit 4. Students meet obstacles and resources: cracked walls block the road and break with <i>blast wall ahead</i>, which uses one <b>charge</b>. Charges are picked up by driving onto them. A gold <b>key</b> opens the locked gate. The new check <i>cracked wall ahead</i> lets the rover blast only when a wall is there.',
    objectives: ['Pick up charges and use blast wall ahead to break cracked walls.', 'Explain that solid rock never breaks and that each blast uses one charge.', 'Pick up a key to open a locked gate.', 'Use if cracked wall ahead inside a loop to blast only where needed.'],
    standards: STD.logic, before: ['Cut paper tickets (2 per student) and hide a spare one for the warm-up.'],
    warmup: '"Tickets please": three doors cost one ticket each, but students start with two, so they must pick one up on the way.',
    direct: 'Model the first blast (Easy puzzle 20.1), the key and gate (Easy puzzle 20.3), and the check before blasting (Easy puzzle 20.6). Stress: charge first, face the wall, blast, then drive.',
    guided: 'Solve puzzle 20.4 (crystal vaults) together, then pairs plan the order of checks for puzzle 20.8 (crack maze) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part A question 2 is a program that fails because there is no charge.',
    code: 'Students solve puzzles 20.1 to 20.10: a first blast, walls in a row, a key and gate, crystal vaults, stairs with walls, checks for cracks, crack stairs, a crack maze, a key mission and a demolition mission.',
    closure: 'Exit ticket: B F F, 3 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can explain when the rover can blast.',
    misconceptions: ['Blasting before picking up a charge.', 'Trying to blast solid rock.', 'Forgetting to drive into the hole after the blast.', 'Thinking the key needs its own block.'],
    support: 'have students count walls and charges on the map and write the numbers down before coding; start with puzzles 20.1 to 20.3.', extension: '3 stars on 20.8 and 20.10; design a map that needs exactly one more charge than it has walls in a row.',
    connections: ['<b>Everyday life:</b> you check that you have a bus pass (a resource) before you get on the bus.', '<b>Careers:</b> game designers balance resources like ammo, coins and keys so a level is fair but still a challenge.'],
    next: 'and, or and not: joining two checks into one smart decision.',
  },
},

// ===== Lesson 21: And, or, not =====
{
  n: 21, unitName: 'Logic and walls', notation: 'CB', legend: LEG.logic,
  titleHtml: 'And, or, <em>not</em>', tagline: 'Join two checks into one smart decision.',
  goals: ['Use <b>and</b>: yes only when both checks are yes', 'Use <b>or</b>: yes when at least one check is yes', 'Use <b>not</b> (the "no …" checks) to flip an answer'],
  warmup: { time: '3 minutes', title: 'Stand up if …', body: `<div class="row"><div class="grow"><p class="big">Stand up if you are wearing <b>black</b> AND you have a <b>pet</b>.</p><p class="big">Now: stand up if you are wearing black OR you have a pet.</p><p class="muted">Which question made more people stand?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0"><b>or</b> makes more people stand: one yes is enough. <b>and</b> needs both answers to be yes.</p></div></div>`, note: 'Add a third round: "Stand up if you are NOT wearing black." Not flips the answer.' },
  concepts: [
    { kicker: 'Big idea', title: '<em>and</em>: both must be yes', body: `<div class="row">${bd(['######', '##.#G#', '#S...#', '####.#', '######'], 1, 60)}<div class="grow"><p>Turn left only at the <b>crossroads</b>, where the road is open on both sides.</p><div class="prog reveal" style="font-size:22px">${blocksOf([U([IL('left', 'and', 'right', [L]), F])])}</div><p class="reveal" style="margin-top:14px">The side road on the left alone does not count.</p></div></div>`, note: 'Easy puzzle 21.1. "Path left" alone would turn into the dead-end side road.' },
    { kicker: 'Big idea', title: '<em>or</em>: one yes is enough', body: `<div class="row">${bd(['#######', '##.####', '#S*.*G#', '####.##', '#######'], 1, 60)}<div class="grow"><p>A crystal waits wherever a side road starts, on the left <b>or</b> on the right.</p><div class="prog reveal" style="font-size:22px">${blocksOf([U([IL('left', 'or', 'right', [C]), F])])}</div></div></div>`, note: 'Easy puzzle 21.3. One check for both sides.' },
    { kicker: 'Big idea', title: 'Yes and no <em>table</em>', body: `<div class="row"><div class="grow"><p>Every check answers <b>yes</b> (true) or <b>no</b> (false).</p>${truth}</div><div class="box" style="width:380px"><p class="big" style="margin:0 0 8px">Not</p><p style="margin:0">"no path ahead" is the opposite of "path ahead". If the road is blocked, it says yes.</p></div></div>`, note: 'Read each row aloud: "path left yes, path right no: and says no, or says yes."' },
    { kicker: 'Big idea', title: '<em>Not</em>: rock or crack?', body: `<div class="row">${bd(['######', '#S.%.#', '####.#', '####G#', '######'], 1, 60)}<div class="grow"><p>A cracked wall and rock both block the road. Turn only at <b>rock</b>: no path ahead <b>and</b> no cracked wall ahead.</p><div class="prog reveal" style="font-size:20px">${blocksOf([U([IL('!ahead', 'and', '!cracked', [R]), IE('cracked', [Bl]), F])])}</div></div></div>`, note: 'Easy puzzle 21.4 (you start with 1 charge). The "no …" checks are in every check menu in this lesson.' },
  ],
  together: [{ k: 1, ask: 'Side roads go up and down, but only one square is a crossroads. Which check is only yes there?', note: 'Puzzle 21.1: if path left and path right, turn left. Then forward. Repeat until at flag.' }, { k: 4, ask: 'Rock means turn, a cracked wall means blast. How can the rover tell them apart?', note: 'Puzzle 21.4: if no path ahead and no cracked wall ahead, turn right. If cracked wall ahead, blast. Then forward.' }],
  tips: TIPS.logic, codeTip: 'Say the check as a sentence before you run it.',
  exit: { q: 'Which check is only yes at a crossroads (open on both sides)? Which check is yes at every side road?', a: '<b>path left and path right</b> · <b>path left or path right</b>' },
  notes: { title: 'Students join two checks with and / or, and use not (the "no …" checks). Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Use the yes and no table whenever students are unsure.', code: CODE_NOTE },
  trace: [
    { map: ['#######', '###.#G#', '#S....#', '####..#', '#######'], dir: 1, prog: [U([IL('left', 'and', 'right', [L]), F])], q: 'Where does the rover turn left? Does it reach the flag?', answer: 'It turns left at the crossroads (the 4th square), then reaches the flag.', why: 'At the side road the left is open but the right is rock, so "and" says no. Only the crossroads is open on both sides.', expect: { won: true } },
    { map: ['#######', '###.#G#', '#S....#', '####..#', '#######'], dir: 1, prog: [U([IE('left', [L]), F])], q: 'This program only checks "path left". What goes wrong?', answer: 'It turns into the first side road and crashes.', why: 'The side road on the left makes "path left" yes, so it turns too early and drives into rock.', expectFail: true },
  ],
  traceInstr: "Draw the rover's path with a pencil. At each square, answer both checks: yes or no.",
  writeInstr: 'Write the checks as words, like <span class="code">if path left and path right [ L ]</span>.',
  write: [{ k: 3, q: 'Collect a crystal at every side road. Use one check with "or".' }, { k: 7, q: 'Blast the cracked walls and turn at the crossroads.' }],
  partC: { title: 'And or or?', pts: 'Logic', instr: 'Write yes or no for each check, then the answer for and and for or.', colA: 'The square', colB: 'and · or',
    rows: [
      { a: 'path left: yes, path right: yes', key: 'and: <b>yes</b> · or: <b>yes</b>' },
      { a: 'path left: yes, path right: no', key: 'and: <b>no</b> · or: <b>yes</b>' },
      { a: 'path left: no, path right: no', key: 'and: <b>no</b> · or: <b>no</b>' },
      { a: 'path ahead: no. What does "no path ahead" say?', key: '<b>yes</b>: not flips the answer.' },
    ] },
  design: DESIGN.logic,
  reflect: { q: 'Why does "path left and path right" find a crossroads when "path left" alone does not?', look: 'both checks named and the and / or difference', key: '"and" is only yes when both sides are open, which only happens at the crossroads; a side road opens only one side.' },
  vocab: [VX.logic, VX.and, VX.or, VX.not, VX.boolean],
  ell: { eld: [ELD.SCC, ELD.SCA, ELD.SI],
    frames: [['With and, ____ answers must be yes.', 'both'], ['With or, ____ yes answer is enough.', 'one'], ['Not makes yes into ____.', 'no']],
    choices: [
      { text: 'path left is yes and path right is no. What does "path left and path right" say?', opts: ['yes', 'no'], a: 1 },
      { text: 'path left is yes and path right is no. What does "path left or path right" say?', opts: ['yes', 'no'], a: 0 },
    ] },
  plan: {
    overview: 'Students learn <b>logic</b>: joining two checks into one decision with the new <i>if … and / or … else</i> block. <b>and</b> is yes only when both checks are yes, <b>or</b> is yes when at least one is yes, and the "no …" checks (<b>not</b>) flip an answer. Students fill in a yes and no table and use it to plan.',
    objectives: ['Predict the answer of an and check and an or check for a square on the map.', 'Use and to find a crossroads, and or to find any side road.', 'Use not (no path ahead, no cracked wall ahead) to tell rock from a cracked wall.', 'Explain a compound check as an if … then sentence.'],
    standards: STD.logic, before: ['Plan three "stand up if …" questions for the warm-up (and, or, not).'],
    warmup: '"Stand up if …": an and question, an or question and a not question. Count how many stand each time.',
    direct: 'Model and at a crossroads (Easy puzzle 21.1), or at side roads (Easy puzzle 21.3), the yes and no table, and not with rock or crack (Easy puzzle 21.4).',
    guided: 'Solve puzzle 21.1 together, then pairs plan the checks for puzzle 21.4 before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part A question 2 shows why one check is not enough. Part C is a yes and no table.',
    code: 'Students solve puzzles 21.1 to 21.10: crossroads, two crossroads, side roads, crack or rock, crystal crossroads, a gate crossroads, crack crossroads, crack or rock with crystals, side roads with walls and a logic mission.',
    closure: 'Exit ticket: path left and path right; path left or path right.',
    success: 'the student solves at least 7 of 10 puzzles and can fill in the and / or table correctly.',
    misconceptions: ['Mixing up and and or (and is the stricter one).', 'Thinking "no path ahead" means the rover should stop.', 'Forgetting that a cracked wall also makes "path ahead" no.', 'Checking from the map\'s point of view instead of the rover\'s.'],
    support: 'print the yes and no table on cards; have students point at a square and answer each check aloud before coding.', extension: '3 stars on 21.8 and 21.10; write the same check two ways (for example "path ahead and no tank ahead" and "not (no path ahead or tank ahead)").',
    connections: ['<b>Math:</b> and / or are like overlapping circles in a Venn diagram: and is the middle, or is both circles.', '<b>Careers:</b> search engines use and / or / not to find pages, like "robots AND space NOT movies".'],
    next: 'repeat while: a loop that keeps going as long as a check is yes.',
  },
},

// ===== Lesson 22: Repeat while =====
{
  n: 22, unitName: 'Logic and walls', notation: 'CB', legend: LEG.whiles,
  titleHtml: 'Repeat <em>while</em>', tagline: 'Keep going as long as the answer is yes.',
  goals: ['Use <b>repeat while</b> to repeat as long as a check is yes', 'Drive to the next rock without counting', 'Tell <b>repeat while</b> and <b>repeat until</b> apart'],
  warmup: { time: '3 minutes', title: 'While the music plays', body: `<div class="row"><div class="grow"><p class="big">Walk around <b>while</b> the music plays. Freeze when it stops.</p><p class="muted">How many steps did you take? Did you need to know before you started?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">No counting needed. You checked "is the music playing?" again and again and stopped when the answer was <b>no</b>. That is a <b>while loop</b>.</p></div></div>`, note: 'Play music for different lengths. Students never know the number of steps in advance.' },
  concepts: [
    { kicker: 'Big idea', title: 'Repeat <em>while</em>', body: `<div class="row">${bd(['#######', '#S....#', '#####.#', '##G...#', '#######'], 1, 60)}<div class="grow"><p>Every side is a different length. Drive <b>while</b> there is a path ahead, then turn.</p><div class="prog reveal" style="font-size:22px">${blocksOf([U([W('ahead', [F]), R])])}</div><p class="reveal" style="margin-top:14px">${cnt(4)}, for any length</p></div></div>`, note: 'Easy puzzle 22.1. The while loop checks before every lap and stops at the rock.' },
    { kicker: 'Big idea', title: 'While <em>no</em> crystal', body: `<div class="row">${bd(['###########', '#S..*.*..G#', '###########'], 1, 50)}<div class="grow"><p>The gaps are all different. Search while there is no crystal here, then collect.</p><div class="prog reveal" style="font-size:22px">${blocksOf([U([W('!crystal', [F]), C])])}</div></div></div>`, note: 'Easy puzzle 22.2. The "no …" checks from Lesson 21 work in repeat while too.' },
    { kicker: 'Careful', title: 'While or <em>until</em>?', body: `<div class="row"><div class="grow"><p><b>repeat until at flag</b> stops when the answer becomes <b>yes</b>.</p><p><b>repeat while path ahead</b> stops when the answer becomes <b>no</b>.</p><p class="reveal">Danger: ${rep('repeat while no crystal here', tl)} never moves the rover, so the answer never changes. It repeats forever!</p></div></div>`, note: 'Ask: what inside the loop changes the answer? If nothing does, it is an infinite loop.' },
  ],
  together: [{ k: 3, ask: 'Cracked walls come in groups of 2 and 3. Which two while loops do you need?', note: 'Puzzle 22.3: repeat while path ahead (forward), then repeat while cracked wall ahead (blast, forward). Repeat until at flag.' }, { k: 8, ask: 'When the rover stops, is it rock or a cracked wall? What do you do for each?', note: 'Puzzle 22.8: repeat while path ahead (forward, if crystal here collect). Then if cracked wall ahead blast, else turn right.' }],
  tips: TIPS.whiles, codeTip: 'Ask: what inside my loop changes the answer?',
  exit: { q: 'Write a program that drives forward to the next rock, however far away it is, then turns right.', a: `${code('while path ahead [ F ] R')} · 3 blocks` },
  notes: { title: 'The last lesson of Unit 4: repeat while. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Celebrate finishing Unit 4! The unit review and certificate come next.', code: CODE_NOTE },
  trace: [
    { map: ['########', '#S....G#', '########'], dir: 1, prog: [W('ahead', [F])], q: 'How many times does the rover move forward? Why does it stop?', answer: '5 times. It reaches the flag.', why: 'There is a path ahead on every square until the flag, and reaching the flag wins.', expect: { won: true } },
    { map: ['#######', '#S..*.#', '###.G##', '#######'], dir: 1, prog: [W('!crystal', [F]), C, R, F], q: 'Where does the rover stop driving? Does it reach the flag?', answer: 'It stops on the crystal, collects it, turns right and moves onto the flag.', why: '"while no crystal here" stops the moment the rover is on the crystal.', expect: { won: true, collected: 1 } },
  ],
  traceInstr: "Draw the rover's path with a pencil. Before every lap of a while loop, answer the check: yes or no.",
  writeInstr: 'Write the while loop as words, like <span class="code">while path ahead [ F ]</span>.',
  write: [{ k: 1, q: 'Every side is a different length. Use repeat while.' }, { k: 5, q: 'A crystal waits at every corner. Use repeat while.' }],
  partC: { title: 'Will it stop?', pts: 'Think it through', instr: 'Read each loop. Does it stop? Write yes or no and why.', colA: 'The loop', colB: 'Does it stop? Why?',
    rows: [
      { a: code('while path ahead [ F ]') + ' on a long road', key: '<b>Yes</b>: the rover reaches a rock and the answer becomes no.' },
      { a: code('while no crystal here [ L ]') + ' with no crystal under the rover', key: '<b>No</b>: turning never moves the rover, so it never finds a crystal. Infinite loop.' },
      { a: code('while cracked wall ahead [ B F ]') + ' with 3 walls in a row and 3 charges', key: '<b>Yes</b>: after the 3rd wall there is no cracked wall ahead.' },
      { a: code('while path ahead [ R ]') + ' in an open square', key: '<b>No</b>: if every side is open, there is always a path ahead. Infinite loop.' },
    ] },
  design: DESIGN.whiles,
  reflect: { q: 'How is repeat while different from repeat 5 times?', look: 'a loop that stops because of a check, not a number', key: 'repeat 5 times always runs 5 laps; repeat while checks before every lap, so it runs as many laps as it needs and stops when the answer becomes no.' },
  vocab: [VX.whileLoop, V.condition, V.infinite, VX.truev, VX.falsev],
  ell: { eld: [ELD.SCC, ELD.SC, ELD.SI],
    frames: [['The loop repeats ____ the answer is yes.', 'while'], ['When the answer is no, the loop ____.', 'stops'], ['A loop that never stops is an ____ loop.', 'infinite']],
    choices: [
      { text: 'When does "repeat while path ahead" stop?', opts: ['When there is a path ahead', 'When there is no path ahead', 'After 5 laps'], a: 1 },
      { text: 'Which loop never stops?', opts: ['while path ahead [ move forward ]', 'while no crystal here [ turn left ]', 'repeat 3 times [ turn left ]'], a: 1 },
    ] },
  plan: {
    overview: 'The last lesson of Unit 4. Students learn the <b>while loop</b>: <i>repeat while</i> checks before every lap and keeps going as long as the answer is yes. It drives to the next rock, blasts a row of cracked walls or searches for a crystal without counting. Students compare while and until, and find infinite loops.',
    objectives: ['Use repeat while with a path, crystal or cracked wall check.', 'Explain that repeat while checks before every lap and stops when the answer is no.', 'Tell repeat while and repeat until apart.', 'Spot an infinite loop and explain why it never stops.'],
    standards: STD.logic, before: ['Have music ready for the warm-up.'],
    warmup: '"While the music plays": walk while the music plays, freeze when it stops. No counting needed.',
    direct: 'Model repeat while path ahead (Easy puzzle 22.1), repeat while no crystal here (Easy puzzle 22.2), and while versus until with an infinite loop example.',
    guided: 'Solve puzzle 22.3 (wall run) together, then pairs plan puzzle 22.8 (while and if) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part C asks which loops stop and which repeat forever.',
    code: 'Students solve puzzles 22.1 to 22.10: drive to the wall, a crystal hunt, a wall run, spiral crystals, corner crystals, a crack spiral, a zigzag, while and if, ledges to climb and a final mission.',
    closure: 'Exit ticket: while path ahead [ F ] R, 3 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can explain when a while loop stops.',
    misconceptions: ['Thinking repeat while runs at least once (it checks first).', 'Mixing up while (stops on no) and until (stops on yes).', 'Writing a loop where nothing inside changes the answer.', 'Forgetting to turn after the while loop stops at a rock.'],
    support: 'act out a while loop: one student is the rover, the class answers the check before every step.', extension: '3 stars on 22.8 and 22.10; rewrite a Lesson 6 puzzle with repeat while and compare.',
    connections: ['<b>Everyday life:</b> "while the pot is boiling, stir" and "while it is raining, keep the umbrella open".', '<b>Careers:</b> game loops run "while the game is not over", checking the player\'s moves many times a second.'],
    next: 'functions with inputs: give your function a number so one function can do short and long jobs.',
  },
},

// ===== Lesson 23: Functions with inputs =====
{
  n: 23, unitName: 'Functions with inputs', notation: 'CB', legend: LEG.inputs,
  titleHtml: 'Functions with <em>inputs</em>', tagline: 'Give your function a number. One function, short and long jobs.',
  goals: ['Explain what an <b>input</b> is: a number you give a function when you call it', 'Use <b>repeat n times</b> inside <b>define my function (n)</b>', 'Call the same function with <b>different numbers</b>'],
  warmup: { time: '3 minutes', title: 'Clap n times', body: `<div class="row"><div class="grow"><p>Our action is: <b>clap n times</b>.</p><p class="big">Clap 3 times! Clap 1 time! Clap 5 times!</p><p class="muted">The action stayed the same. What changed each time?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">Only the <b>number</b> changed. The number we give an action is its <b>input</b>. In code we call it <b>n</b>.</p></div></div>`, note: 'Do one more round where a student calls out the number. Point out that you never had to explain "clap" again, only the number.' },
  review: { title: 'When one function is not enough', body: `<div class="row">${bd(['##########', '#S.**..*G#', '##########'], 1, 52)}<div class="grow"><p>Lesson 17 function: ${code('function [ F F C ]')}. It always moves <b>2</b> squares.</p><p class="reveal">But these crystals are 2, then 1, then 3 squares apart. A function that always moves 2 does not fit. We need a function that can move <b>any</b> number of squares.</p></div></div>`, note: 'This is Easy puzzle 23.2. Let students try the Lesson 17 function first. They find each call needs a different distance.' },
  concepts: [
    { kicker: 'Big idea', title: 'The input <em>n</em>', body: `<div class="row">${bd(['##########', '#S.**..*G#', '##########'], 1, 52)}<div class="grow"><p>${defnb} gets a number called <b>n</b>. Inside it, ${repnb} uses that number.</p><div class="prog reveal">${blocksOf([DN([RN([F]), C]), CN(2), CN(1), CN(3), F])}</div><p class="reveal" style="margin-top:14px">${cnt(10)} → ${cntA(8)}</p></div></div>`, note: 'Easy puzzle 23.2. call my function with 2 means n = 2: move 2, collect. Then n = 1, then n = 3.' },
    { kicker: 'Big idea', title: 'One function, <em>many sizes</em>', body: `<div class="row">${bd(['#########', '####...G#', '###..####', '#S..#####', '#########'], 1, 52)}<div class="grow"><p>Every step of these stairs has the same shape but a different length.</p><div class="prog reveal">${blocksOf([DN([RN([F]), L, F, R]), CN(2), CN(1), CN(3)])}</div><p class="reveal" style="margin-top:14px">The number in each call is the length of that step.</p></div></div>`, note: 'Easy puzzle 23.1. The shape (move, then step up) goes in the function. The number that changes is the input.' },
    { kicker: 'Careful', title: 'Watch the <em>n</em> box', body: `<div class="row"><div class="grow"><p>While a call runs, the <b>n</b> box above the board shows the number the function got.</p><p class="reveal">${cnb} → n is 3 → ${repnb} repeats 3 times.</p><p class="reveal">When the call ends, n is empty again. The next call brings its own number.</p></div></div>`, note: 'A common mistake: students think n keeps the last number. Each call gives n a new number.' },
  ],
  together: [{ k: 4, ask: 'Every step is as tall as it is long. Where does n go?', note: 'Puzzle 23.4: n goes in two places: repeat n times (forward), turn left, repeat n times (forward), turn right. Call it with 2, 3 and 1, then one move to the flag.' }, { k: 6, ask: 'The cracked walls are 1, 2, 3 and 1 squares away. What goes in the function?', note: 'Puzzle 23.6: repeat n times (forward), blast, forward. Call it with 1, 2, 3, 1, then forward to the flag.' }],
  tips: TIPS.inputs, codeTip: 'Find the number that changes. That number is the input.',
  exit: { q: 'Write a function with an input that moves n squares and then turns right. Then call it to drive sides of 3, 3 and 5. How many blocks?', a: `${code('function (n) [ repeat n [ F ] R ] call 3 call 3 call 5')} · 7 blocks` },
  notes: { title: 'Students give a function an input: define my function (n), repeat n times inside it, and call my function with a number. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Ask students to say each call as a sentence: "call with 3 means move 3".', code: CODE_NOTE },
  trace: [
    { map: ['########', '#S.*..*#', '########'], dir: 1, prog: [DN([RN([F]), C]), CN(2), CN(3)], q: 'How many squares does the rover move? How many crystals does it collect?', answer: '5 squares and 2 crystals.', why: 'call with 2 moves 2 and collects; call with 3 moves 3 more and collects.', expect: { won: true, collected: 2 } },
    { map: ['########', '#S.*..*#', '########'], dir: 1, prog: [DN([RN([F]), C]), CN(3), CN(2)], q: 'The calls are swapped: call with 3, then call with 2. What happens? Why?', answer: 'The program stops after 3 moves.', why: 'There is no crystal 3 squares away, so the collect block fails.', expectFail: true },
  ],
  traceInstr: "Draw the rover's path with a pencil. For each call, write the number in n next to the path.",
  writeInstr: 'Write the function first: <span class="code">function (n) [ repeat n [ … ] … ]</span>. Then the calls: <span class="code">call 3</span>.',
  write: [{ k: 1, q: 'Climb stairs where every step is a different length. Use one function with an input.' }, { k: 3, q: 'Drive the growing spiral. Move n squares, then turn right.' }],
  partC: { title: 'Find the input', pts: 'Make each program shorter with a function that has an input.', instr: 'Find the shape that comes back and the number that changes. Write the function and the calls. Count the blocks: the define block, the blocks inside it and every call.', colA: 'Long program', colB: 'Function (n) + calls', colC: 'Blocks before → after',
    rows: [
      { a: code('F F R F F F R F R'), c: '9 → ____', key: `${code('function (n) [ repeat n [ F ] R ] call 2 call 3 call 1')} · 9 → 7` },
      { a: code('F C F F F C F F C'), c: '9 → ____', key: `${code('function (n) [ repeat n [ F ] C ] call 1 call 3 call 2')} · 9 → 7` },
      { a: code('F F L F R F L F R F F F L F R'), c: '15 → ____', key: `${code('function (n) [ repeat n [ F ] L F R ] call 2 call 1 call 3')} · 15 → 9` },
      { a: code('F B F F F B F'), c: '7 → ____', key: `${code('function (n) [ repeat n [ F ] B F ] call 1 call 2')} · 7 → 7: no shorter yet. A function helps more when the shape comes back more times.` },
    ] },
  design: DESIGN.inputs,
  reflect: { q: 'Why is a function with an input better than a function that always moves the same number of squares?', look: 'one function called with different numbers', key: 'the same steps can be used for short and long jobs: the call gives the number, so one function fits every step, side or gap.' },
  vocab: [VX.input, VX.parameter, V.func, V.call, V.reuse],
  ell: { eld: [ELD.SI, ELD.MA, ELD.SC],
    frames: [['I call the function with ____, so the rover moves 3 squares.', '3'], ['The number I give a function is its ____.', 'input'], ['repeat n times uses the number in ____.', 'n']],
    choices: [
      { text: 'call my function with 4 runs the function with n = ?', opts: ['1', '4', 'nothing'], a: 1 },
      { text: 'n is 2. What does repeat n times do?', opts: ['It repeats 2 times', 'It repeats forever', 'Nothing'], a: 0 },
    ] },
  plan: {
    overview: 'The first lesson of Unit 5. Students give a function an <b>input</b>. <i>define my function (n)</i> receives a number n each time it is called, <i>repeat n times</i> inside it uses that number, and <i>call my function with 3</i> runs it with n = 3. One function now fits stairs, gaps and spirals of every size.',
    objectives: ['Explain that an input is a number given to a function when it is called.', 'Use repeat n times inside define my function (n).', 'Call one function with different numbers to solve a puzzle.', 'Count the blocks in a program with a function that has an input.'],
    standards: STD.inputs, before: ['Practice the "clap n times" warm-up.'],
    warmup: '"Clap n times": the action stays the same, only the number changes. That number is the input.',
    direct: 'Show why the Lesson 17 function does not fit Easy puzzle 23.2 (different gaps). Introduce define my function (n), repeat n times and call my function with a number, and count the blocks (10 → 8). Model the stairs (Easy puzzle 23.1) and the n box.',
    guided: 'Solve puzzle 23.4 (big steps, n used twice) together, then pairs plan puzzle 23.6 (wall breaker) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part A question 2 shows calls in the wrong order. Part D is for early finishers.',
    code: 'Students solve puzzles 23.1 to 23.10: stairs of every size, a crystal line, a growing spiral, big steps, crystal groups, a wall breaker, stairs down, crystal stairs, corner crystals and a final mission.',
    closure: 'Exit ticket: function (n) [ repeat n [ F ] R ] call 3 call 3 call 5, 7 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can explain what the number in a call does.',
    misconceptions: ['Using repeat 3 times inside the function instead of repeat n times, so every call does the same thing.', 'Thinking n keeps its number after the call ends.', 'Putting the number in the define block instead of in the call.', 'Forgetting which way the rover faces after each call.'],
    support: 'have students write the number of squares for each part on the map before coding; start with puzzles 23.1 and 23.2.', extension: '3 stars on 23.8 and 23.10; design a map where one function with an input is called at least 5 times.',
    connections: ['<b>Everyday life:</b> a microwave has one "cook" button, and you give it the number of minutes.', '<b>Careers:</b> programmers write functions like drawCircle(size) so one function draws circles of every size.'],
    next: 'more practice with inputs: using n twice, inputs for crystals and walls, and calls inside a repeat.',
  },
},

// ===== Lesson 24: Input practice =====
{
  n: 24, unitName: 'Functions with inputs', notation: 'CB', legend: LEG.inputs2,
  titleHtml: 'Input <em>practice</em>', tagline: 'Use n twice, count crystals and walls with n, and call inside a repeat.',
  goals: ['Use <b>n twice</b> in one function', 'Let n count <b>crystals</b> or <b>cracked walls</b>, not only squares', 'Put a <b>call inside a repeat</b> when the same number comes again'],
  warmup: { time: '3 minutes', title: 'Order up', body: `<div class="row"><div class="grow"><p>The recipe: <b>bread, n slices of cheese, bread</b>.</p><p class="big">Make a sandwich with 1 slice. Now 3 slices. Now 1, 1, 1 for three friends.</p><p class="muted">How can you say "1, 1, 1" faster?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">"Repeat 3 times: make a sandwich with 1." A <b>call</b> can go inside a <b>repeat</b> when the same number comes again.</p></div></div>`, note: 'Draw the sandwich on the board with n slices. The recipe is the function, the number of slices is the input.' },
  review: { title: 'Lesson 23 in one picture', body: `<div class="row"><div class="grow"><p>${blocksOf([DN([RN([F]), L, F, R]), CN(2), CN(1), CN(3)])}</p><p class="reveal">The shape goes in the function. The number that changes goes in the call.</p></div></div>`, note: 'Ask: what is n during the second call? (1)' },
  concepts: [
    { kicker: 'Big idea', title: 'Use <em>n</em> twice', body: `<div class="row">${bd(['#####', '#S*.#', '###.#', '###*#', '###.#', '###G#', '#####'], 1, 46)}<div class="grow"><p>Each side has a crystal right in the middle: move n, collect, move n again, turn.</p><div class="prog reveal">${blocksOf([DN([RN([F]), C, RN([F]), R]), CN(1), CN(2)])}</div></div></div>`, note: 'Easy puzzle 24.5. Both repeats use the same n, so the crystal is always in the middle.' },
    { kicker: 'Big idea', title: 'A call <em>inside</em> a repeat', body: `<div class="row">${bd(['###########', '#S.*.*..*G#', '###########'], 1, 46)}<div class="grow"><p>The first two crystals are both 2 apart. The last one is 3 away.</p><div class="prog reveal">${blocksOf([DN([RN([F]), C]), Rp(2, [CN(2)]), CN(3), F])}</div></div></div>`, note: 'Easy puzzle 24.6. When the same number comes again and again, a repeat around the call saves blocks.' },
    { kicker: 'Big idea', title: 'n can count <em>anything</em>', body: `<div class="row">${bd(['########', '#S%.%%G#', '########'], 1, 52)}<div class="grow"><p>Here n is the number of cracked walls in a group. The rover has 3 charges.</p><div class="prog reveal">${blocksOf([DN([RN([Bl, F]), F]), CN(1), CN(2)])}</div><p class="reveal" style="margin-top:14px">n can be squares, crystals, walls or laps.</p></div></div>`, note: 'Easy puzzle 24.2. Repeat n times (blast, forward), then one more move over the sand.' },
  ],
  together: [{ k: 4, ask: 'A cracked wall blocks the way up at every step. What goes in the function?', note: 'Puzzle 24.4: repeat n times (forward), turn left, blast, forward, turn right. Call it with 2, 3, 1, 2 and 2. The rover has 4 charges.' }, { k: 9, ask: 'The rover starts with 1 charge. Where does it get the others?', note: 'Puzzle 24.9: it drives over charges inside the repeat. The function is repeat n times (forward), blast, forward. Call it with 2, 3, 2, then forward.' }],
  tips: TIPS.inputs, codeTip: 'Say what n counts in this puzzle: squares, crystals or walls?',
  exit: { q: 'Crystals are 2, 2, 2 and then 4 squares apart. Write it with a function, a repeat and a call. How many blocks?', a: `${code('function (n) [ repeat n [ F ] C ] repeat 3 [ call 2 ] call 4')} · 7 blocks` },
  notes: { title: 'Practice with functions that have inputs: n used twice, n counting crystals and walls, and calls inside repeat loops. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Ask students what n counts in each puzzle before they build.', code: CODE_NOTE },
  trace: [
    { map: ['#####', '#S*.#', '###.#', '###*#', '###.#', '###G#', '#####'], dir: 1, prog: [DN([RN([F]), C, RN([F]), R]), CN(1), CN(2)], q: 'How many crystals does the rover collect? Where does it end?', answer: 'It collects 2 crystals and ends on the flag.', why: 'call with 1: move 1, collect, move 1, turn right. call with 2: move 2, collect, move 2 onto the flag.', expect: { won: true, collected: 2 } },
    { map: ['#########', '#S.*.*.*#', '#########'], dir: 1, prog: [DN([RN([F]), C]), Rp(3, [CN(2)])], q: 'How many times does the function run? How many crystals?', answer: '3 times and 3 crystals.', why: 'The repeat runs the call 3 times, and each call moves 2 and collects.', expect: { won: true, collected: 3 } },
  ],
  traceInstr: "Draw the rover's path with a pencil. For each call, write the number in n next to the path.",
  writeInstr: 'Write the function first, then the calls. A call can go inside a repeat: <span class="code">repeat 3 [ call 2 ]</span>.',
  write: [{ k: 1, q: 'Every square of the spiral has a crystal. n is how many crystals on each side.' }, { k: 5, q: 'Each side has a crystal in the middle. Use n twice.' }],
  partC: { title: 'What does the call do?', pts: 'Read the code', instr: 'Read the function and the call. Write what the rover does.', colA: 'The program', colB: 'What does the rover do?',
    rows: [
      { a: `${code('function (n) [ repeat n [ F ] C ]')} then ${code('call 3')}`, key: 'It moves forward 3 squares, then collects.' },
      { a: `${code('function (n) [ repeat n [ B F ] ]')} then ${code('call 2')}`, key: 'It blasts and moves 2 times: it breaks 2 cracked walls in a row (it needs 2 charges).' },
      { a: `${code('function (n) [ repeat n [ F ] R repeat n [ F ] ]')} then ${code('call 2')}`, key: 'It moves 2, turns right, and moves 2 again.' },
      { a: `${code('function (n) [ repeat n [ F ] C ]')} then ${code('repeat 3 [ call 1 ]')}`, key: 'It calls the function 3 times with n = 1: move 1 and collect, three times.' },
    ] },
  design: DESIGN.inputs,
  reflect: { q: 'When would you put a call inside a repeat?', look: 'the same number coming more than once in a row', key: 'when the same call with the same number happens again and again, the repeat runs it for me, so the program has fewer blocks.' },
  vocab: [VX.input, VX.parameter, V.pattern, V.reuse, V.decompose],
  ell: { eld: [ELD.SI, ELD.MA, ELD.SCA],
    frames: [['In this puzzle, n is the number of ____.', 'crystals'], ['I use n ____ times inside the function.', 'two'], ['The same number comes again, so I put the call inside a ____.', 'repeat']],
    choices: [
      { text: 'function (n) [ repeat n [ F ] C ] and call 3. How many squares does the rover move?', opts: ['1', '3', '6'], a: 1 },
      { text: 'Which program calls the function 4 times with n = 2?', opts: ['call 4', 'repeat 4 [ call 2 ]', 'repeat 2 [ call 4 ]'], a: 1 },
    ] },
  plan: {
    overview: 'Practice with functions that have inputs. Students use n twice in one function (move n, collect, move n again), let n count crystals and cracked walls as well as squares, and put a call inside a repeat when the same number comes again and again.',
    objectives: ['Use the input n more than once inside a function.', 'Use n to count squares, crystals or cracked walls.', 'Call a function inside a repeat.', 'Choose the numbers for each call from a map.'],
    standards: STD.inputs, before: ['Draw a sandwich on the board for the warm-up.'],
    warmup: '"Order up": a sandwich recipe with n slices of cheese, then "1, 1, 1" as a repeat.',
    direct: 'Model n used twice (Easy puzzle 24.5), a call inside a repeat (Easy puzzle 24.6) and n counting cracked walls (Easy puzzle 24.2).',
    guided: 'Solve puzzle 24.4 (blast the stairs) together, then pairs plan puzzle 24.9 (charge up) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part C asks students to read functions and calls and say what the rover does.',
    code: 'Students solve puzzles 24.1 to 24.10: a crystal spiral, wall groups, crystal landings, stairs with walls, middle crystals, a call inside a repeat, crystal steps down, square steps down, charges on the way and a final mission.',
    closure: 'Exit ticket: function (n) [ repeat n [ F ] C ] repeat 3 [ call 2 ] call 4, 7 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can say what n counts in a puzzle.',
    misconceptions: ['Using a plain number inside the function where n belongs.', 'Putting the extra move for a gap inside the repeat n times.', 'Calling with the number of squares when n counts crystals.', 'Forgetting that every blast needs a charge.'],
    support: 'have students label each part of the map with its number before building; start with puzzles 24.1 and 24.5.', extension: '3 stars on 24.4 and 24.10; rewrite a Lesson 23 puzzle with a repeat around the calls.',
    connections: ['<b>Everyday life:</b> "add n scoops" on a recipe card works for one bowl or a party.', '<b>Careers:</b> in games, one function like spawnEnemies(n) makes small and big waves.'],
    next: 'call a function with the steps box, so the number can grow or shrink inside a loop.',
  },
},

// ===== Lesson 25: Input challenges =====
{
  n: 25, unitName: 'Functions with inputs', notation: 'CB', legend: LEG.inputs3,
  titleHtml: 'Input <em>challenges</em>', tagline: 'Call your function with steps and let the number grow or shrink.',
  goals: ['Call a function with the variable: <b>call my function with steps</b>', 'Find the <b>start</b> and the <b>change</b> in a growing or shrinking pattern', 'Build growing spirals and stairs with only a few blocks'],
  warmup: { time: '3 minutes', title: 'Growing claps', body: `<div class="row"><div class="grow"><p>Clap 1 time. Then 2 times. Then 3. Then 4.</p><p class="big">What number do you start with? How much does it grow each time?</p><p class="muted">Now try: 5, 4, 3, 2, 1.</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">Start at <b>1</b>, change by <b>+1</b>. Then start at <b>5</b>, change by <b>−1</b>. The steps box holds the number, and the function gets it as its input.</p></div></div>`, note: 'Write "set steps to 1" and "change steps by +1" on the board as students clap.' },
  review: { title: 'The steps box (Lessons 14 to 16)', body: `<div class="row"><div class="grow"><p>${blocksOf([Sv(1), Rp(3, [RV([F]), C, Ch(1)])])}</p><p class="reveal"><b>set</b> puts a number in the box. <b>change</b> adds to it or takes from it. Today the box goes into a <b>call</b>.</p></div></div>`, note: 'Ask: what is in the box after the loop? (4)' },
  concepts: [
    { kicker: 'Big idea', title: 'Call with <em>steps</em>', body: `<div class="row">${bd(['#########', '####...G#', '##...####', '#S.######', '#########'], 1, 50)}<div class="grow"><p>Each step is one longer: 1, 2, 3. The function climbs one step of n squares.</p><div class="prog reveal">${blocksOf([DN([RN([F]), L, F, R]), Sv(1), Rp(3, [CN('steps'), Ch(1)])])}</div><p class="reveal" style="margin-top:14px">steps is 1, 2, 3, so n is 1, 2, 3.</p></div></div>`, note: 'Easy puzzle 25.2. In the call menu, pick "steps": the function gets whatever number is in the box.' },
    { kicker: 'Big idea', title: 'Count <em>down</em>', body: `<div class="row">${bd(['#########', '#S..*.**#', '#########'], 1, 50)}<div class="grow"><p>The crystals get closer: 3, 2, 1 squares apart.</p><div class="prog reveal">${blocksOf([DN([RN([F]), C]), Sv(3), Rp(3, [CN('steps'), Ch(-1)])])}</div></div></div>`, note: 'Easy puzzle 25.8. Start at 3, change by −1.' },
    { kicker: 'Big idea', title: 'Two calls <em>per lap</em>', body: `<div class="row">${bd(['#######', '#G#####', '#.#####', '#.#S..#', '#.###.#', '#.....#', '#######'], 1, 44)}<div class="grow"><p>The spiral sides are 2, 2, 4, 4. Each size comes twice.</p><div class="prog reveal">${blocksOf([DN([RN([F]), R]), Sv(2), Rp(2, [CN('steps'), CN('steps'), Ch(2)])])}</div></div></div>`, note: 'Easy puzzle 25.1. Two calls with the same number, then change steps by +2.' },
  ],
  together: [{ k: 1, ask: 'The spiral sides are 2, 2, 4, 4, 6, 6. What is the start, and what is the change?', note: 'Puzzle 25.1: set steps to 2. Repeat 3 times: call with steps, call with steps, change steps by +2. The function is repeat n times (forward), turn right.' }, { k: 10, ask: 'Growing stairs with a crystal and a cracked wall on each step. What goes in the function, and what goes in the loop?', note: 'Puzzle 25.10: function: repeat n times (forward), collect, turn left, blast, forward, turn right. Main: set steps to 1, repeat 4 times (call with steps, change steps by +1).' }],
  tips: TIPS.inputs3, codeTip: 'Find the start and the change, then call with steps.',
  exit: { q: 'Stairs with steps 1, 2, 3, 4 and 5 long. The function climbs one step of n squares. Write the main program. How many blocks is the main program?', a: `${code('set 1 repeat 5 [ call steps change +1 ]')} · 4 blocks` },
  notes: { title: 'Students call a function with the variable steps and change it in a loop, to grow or shrink spirals, stairs and gaps. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Ask students to say the numbers for every call before they build: "1, 2, 3, 4".', code: CODE_NOTE },
  trace: [
    { map: ['#########', '#S*.*..*#', '#########'], dir: 1, prog: [DN([RN([F]), C]), Sv(1), Rp(3, [CN('steps'), Ch(1)])], q: 'What number is in n at each call? How many crystals does the rover collect?', answer: '1, then 2, then 3. It collects 3 crystals.', why: 'steps starts at 1 and grows by 1 after every call, and each call gives the function the number in steps.', expect: { won: true, collected: 3 } },
    { map: ['#########', '#S*.*..*#', '#########'], dir: 1, prog: [DN([RN([F]), C]), Sv(1), Rp(3, [CN('steps')])], q: 'This program forgot "change steps". What happens? Why?', answer: 'It collects the first crystal, then stops.', why: 'steps stays 1, so every call moves only 1 square, and there is no crystal on the next square.', expectFail: true },
  ],
  traceInstr: "Draw the rover's path with a pencil. Write the number in the steps box before every call.",
  writeInstr: 'Write the function, then the main program with <span class="code">set</span>, <span class="code">call steps</span> and <span class="code">change</span>.',
  write: [{ k: 2, q: 'Each step is one longer than the last. Call the function with steps.' }, { k: 8, q: 'The crystals get closer and closer. Count down with steps.' }],
  partC: { title: 'Start and change', pts: 'Find the pattern', instr: 'For each pattern, write the start (set), the change, and how many times to repeat.', colA: 'The pattern', colB: 'set · change · repeat',
    rows: [
      { a: 'Sides of 1, 2, 3, 4', key: 'set steps to <b>1</b> · change by <b>+1</b> · repeat <b>4</b> times' },
      { a: 'Gaps of 5, 4, 3, 2, 1', key: 'set steps to <b>5</b> · change by <b>−1</b> · repeat <b>5</b> times' },
      { a: 'Sides of 2, 2, 4, 4, 6, 6', key: 'set steps to <b>2</b> · two calls, then change by <b>+2</b> · repeat <b>3</b> times' },
      { a: 'Steps of 3, 5, 7', key: 'set steps to <b>3</b> · change by <b>+2</b> · repeat <b>3</b> times' },
    ] },
  design: DESIGN.inputs3,
  reflect: { q: 'Why call the function with steps instead of typing a number in every call?', look: 'a loop that changes steps between calls', key: 'with steps the calls can go inside a loop, and change makes every call a little bigger or smaller, so a long pattern needs only a few blocks.' },
  vocab: [VX.input, V.variable, V.increase, V.decrease, VX.parameter],
  ell: { eld: [ELD.MA, ELD.SC, ELD.SI],
    frames: [['The pattern starts at ____, so I set steps to it.', '1'], ['Each step is one longer, so I change steps by ____.', '+1'], ['I call the function with ____, so it gets the number in the box.', 'steps']],
    choices: [
      { text: 'steps is 3. What does "call my function with steps" give the function?', opts: ['n = 3', 'n = steps + 1', 'nothing'], a: 0 },
      { text: 'Gaps of 4, 3, 2, 1. Which change?', opts: ['change steps by +1', 'change steps by −1', 'change steps by +4'], a: 1 },
    ] },
  plan: {
    overview: 'The last lesson of Unit 5. Students join two big ideas: variables (Lessons 14 to 16) and functions with inputs. <i>call my function with steps</i> gives the function the number in the steps box, and <i>change steps by</i> between calls grows or shrinks the pattern. Growing spirals, stairs and gaps take only a few blocks.',
    objectives: ['Call a function with the variable steps.', 'Find the start and the change in a growing or shrinking pattern.', 'Use two calls per lap when each size comes twice.', 'Explain how the number in steps becomes n inside the function.'],
    standards: STD.inputs, before: ['Write "set steps to 1" and "change steps by +1" on the board for the warm-up.'],
    warmup: '"Growing claps": 1, 2, 3, 4 claps (start 1, change +1), then 5, 4, 3, 2, 1 (start 5, change −1).',
    direct: 'Model call with steps on growing stairs (Easy puzzle 25.2), counting down (Easy puzzle 25.8) and two calls per lap (Easy puzzle 25.1).',
    guided: 'Solve puzzle 25.1 (growing spiral) together, then pairs plan puzzle 25.10 (final mission) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part C asks for the start, the change and the number of laps for four patterns.',
    code: 'Students solve puzzles 25.1 to 25.10: a growing spiral, growing stairs, crystals farther apart, shrinking stairs, walls farther apart, spiral corners, big growing steps, crystals closer together, a wall spiral and a final mission.',
    closure: 'Exit ticket: set 1 repeat 5 [ call steps change +1 ], 4 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can find the start and the change of a pattern.',
    misconceptions: ['Choosing a number in the call menu instead of steps.', 'Changing steps before the first call, so the first call is already too big.', 'Forgetting change steps, so every call is the same size.', 'Mixing up the steps box and the n box.'],
    support: 'write the numbers for every call on the map first, then find the start and the change; start with puzzles 25.2 and 25.3.', extension: '3 stars on 25.9 and 25.10; design a pattern with a change of +2 or −2.',
    connections: ['<b>Everyday life:</b> training plans grow a little each week: run 1 lap, then 2, then 3.', '<b>Careers:</b> artists who code draw spirals and patterns by calling one drawing function with a growing size.'],
    next: 'lists: keep many numbers in one list and let "for each item in list" call the function with each one.',
  },
},

// ===== Lesson 26: Lists =====
{
  n: 26, unitName: 'Lists', notation: 'CB', legend: LEG.lists,
  titleHtml: '<em>Lists</em>', tagline: 'Keep many numbers in one list. One loop uses them all.',
  goals: ['Explain what a <b>list</b> is: many numbers kept in order', 'Use <b>add … to list</b> to build a list', 'Use <b>for each item in list</b> and <b>repeat item times</b> so every lap can be a different length'],
  warmup: { time: '3 minutes', title: 'The shopping list', body: `<div class="row"><div class="grow"><p>Your list says: <b>2 apples, 1 bread, 3 bananas</b>.</p><p class="big">For each thing on the list: walk to the shelf and pick up that many.</p><p class="muted">How many times do you walk to a shelf? How many things do you pick up each time?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">One walk for <b>each item</b> on the list (3 walks). Each time you pick up the <b>number on the list</b>: 2, then 1, then 3.</p></div></div>`, note: 'Write the list on the board as 2, 1, 3. Act it out with three volunteers.' },
  review: { title: 'Lesson 23: calls with numbers', body: `<div class="row"><div class="grow"><p>${blocksOf([DN([RN([F]), L, F, R]), CN(2), CN(1), CN(3)])}</p><p class="reveal">The numbers 2, 1, 3 are spread over three calls. Today we keep them together in a <b>list</b> and let one loop use them.</p></div></div>`, note: 'Ask: where are the numbers in this program? (in the calls)' },
  concepts: [
    { kicker: 'Big idea', title: 'Make a <em>list</em>', body: `<div class="row">${bd(['#########', '####...G#', '###..####', '#S..#####', '#########'], 1, 52)}<div class="grow"><p>${adb} puts a number at the end of the list. The list for these stairs is <b>[2, 1, 3]</b>.</p><div class="prog reveal">${blocksOf([AD(2), AD(1), AD(3), FE([RI([F]), L, F, R])])}</div></div></div>`, note: 'Easy puzzle 26.1. The adds run first and build the list. Then the loop climbs the stairs.' },
    { kicker: 'Big idea', title: 'One lap for <em>each item</em>', body: `<div class="row"><div class="grow"><p>${feb} runs its blocks once for every number in the list, first to last. The number it is on is called <b>item</b>.</p><table style="border-collapse:collapse;font-size:24px;margin-top:10px"><tr><th style="padding:4px 14px">lap</th><th style="padding:4px 14px">item</th><th style="padding:4px 14px">repeat item times</th></tr>${[[1, 2], [2, 1], [3, 3]].map(([a, i]) => `<tr><td style="padding:4px 14px;text-align:center;border-top:1px solid #ccc">${a}</td><td style="padding:4px 14px;text-align:center;border-top:1px solid #ccc;font-weight:700">${i}</td><td style="padding:4px 14px;text-align:center;border-top:1px solid #ccc">moves ${i}</td></tr>`).join('')}</table></div></div>`, note: 'Read the table aloud with the class while the demo runs. Watch the item box change.' },
    { kicker: 'Big idea', title: 'Gaps in a <em>list</em>', body: `<div class="row">${bd(['#########', '#S.**..*#', '#########'], 1, 52)}<div class="grow"><p>The crystals are 2, 1 and 3 squares apart. The list holds the gaps.</p><div class="prog reveal">${blocksOf([AD(2), AD(1), AD(3), FE([RI([F]), C])])}</div><p class="reveal" style="margin-top:14px">${cnt(9)} → ${cntA(7)}</p></div></div>`, note: 'Easy puzzle 26.2. Without a list: F F C F C F F F C = 9 blocks.' },
  ],
  together: [{ k: 4, ask: 'Every step is as tall as it is long. Where does item go?', note: 'Puzzle 26.4: item goes in two places: repeat item times (forward), turn left, repeat item times (forward), turn right. The list is 2, 3, 1.' }, { k: 5, ask: 'Each part ends at a cracked wall, except the last. What is in the list?', note: 'Puzzle 26.5: the list is 1, 2, 3, 1, 2. The loop: repeat item times (forward), blast, forward. The last part reaches the flag before the blast.' }],
  tips: TIPS.lists, codeTip: 'Write the numbers from the map first. That is your list.',
  exit: { q: 'Crystals are 3, 1 and 2 squares apart (no flag). Write the program with a list. How many blocks?', a: `${code('add 3 add 1 add 2 for each [ repeat item [ F ] C ]')} · 7 blocks` },
  notes: { title: 'Students meet lists: add … to list builds a list of numbers, for each item in list runs once per number, and repeat item times uses the number. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Ask students to say the list out loud before they build it: "two, one, three".', code: CODE_NOTE },
  trace: [
    { map: ['#########', '#S..*.*.#', '#########'], dir: 1, prog: [AD(3), AD(2), FE([RI([F]), C])], q: 'What is in the list? How many crystals does the rover collect?', answer: 'The list is [3, 2]. It collects 2 crystals.', why: 'Lap 1: item is 3, move 3, collect. Lap 2: item is 2, move 2, collect.', expect: { won: true, collected: 2 } },
    { map: ['#########', '#S..*.*.#', '#########'], dir: 1, prog: [AD(2), AD(3), FE([RI([F]), C])], q: 'The numbers are added in the other order. What happens? Why?', answer: 'It stops after 2 moves.', why: 'The first item is 2, and there is no crystal 2 squares away. The order of a list matters.', expectFail: true },
  ],
  traceInstr: "Draw the rover's path with a pencil. Write the list, then the item for each lap.",
  writeInstr: 'Write the adds first, like <span class="code">add 2 add 1</span>. Then <span class="code">for each [ repeat item [ … ] … ]</span>.',
  write: [{ k: 1, q: 'Climb stairs where every step is a different length. Use a list.' }, { k: 3, q: 'Drive the growing spiral. Put the side lengths in a list.' }],
  partC: { title: 'Find the list', pts: 'Write the list for each map.', instr: 'Read each description. Write the list and the loop.', colA: 'The map', colB: 'List + loop',
    rows: [
      { a: 'Crystals 1, 4 and 2 squares apart', key: `${code('add 1 add 4 add 2 for each [ repeat item [ F ] C ]')}` },
      { a: 'Spiral sides of 3, 3, 5, 5', key: `${code('add 3 add 3 add 5 add 5 for each [ repeat item [ F ] R ]')}` },
      { a: 'Stairs up with steps of 2, 2 and 4', key: `${code('add 2 add 2 add 4 for each [ repeat item [ F ] L F R ]')}` },
      { a: 'A list is [5, 1]. How many laps does for each run? What is item on lap 2?', key: '<b>2 laps</b>. On lap 2, item is <b>1</b>.' },
    ] },
  design: DESIGN.lists,
  reflect: { q: 'Why does the order of the numbers in a list matter?', look: 'the list used first to last', key: 'for each item in list goes from the first number to the last, so the numbers must be in the order the rover needs them.' },
  vocab: [VX.list, VX.item, VX.element, V.loop, V.pattern],
  ell: { eld: [ELD.SI, ELD.MA, ELD.SC],
    frames: [['The list has ____ numbers in it.', 'three'], ['On each lap, item is the ____ number in the list.', 'next'], ['First I add the numbers, then the loop runs once for each ____.', 'item']],
    choices: [
      { text: 'The list is [4, 2]. What is item on the first lap?', opts: ['2', '4', '6'], a: 1 },
      { text: 'Which block runs once for every number in the list?', opts: [adb, feb, fwd], a: 1 },
    ] },
  plan: {
    overview: 'The first lesson of Unit 6. Students learn <b>lists</b>: <i>add … to list</i> keeps numbers in order, <i>for each item in list</i> runs once for every number, and <i>repeat item times</i> uses the number the loop is on. One loop can now drive stairs, gaps and spirals of every size.',
    objectives: ['Explain that a list keeps many numbers in order.', 'Build a list with add … to list.', 'Use for each item in list with repeat item times.', 'Explain why the order of the list matters.'],
    standards: STD.lists, before: ['Write a shopping list (2 apples, 1 bread, 3 bananas) on the board.'],
    warmup: '"The shopping list": for each thing on the list, walk to the shelf and pick up that many.',
    direct: 'Compare the Lesson 23 calls with a list. Introduce add … to list, for each item in list and repeat item times on Easy puzzle 26.1, read the lap table, and count the blocks on Easy puzzle 26.2 (9 → 7).',
    guided: 'Solve puzzle 26.4 (big list steps) together, then pairs plan puzzle 26.5 (wall list) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part A question 2 shows a list in the wrong order. Part D is for early finishers.',
    code: 'Students solve puzzles 26.1 to 26.10: list stairs, a crystal list, a list spiral, big list steps, a wall list, crystal groups, stairs down, corner crystals, middle crystals and a final mission.',
    closure: 'Exit ticket: add 3 add 1 add 2 for each [ repeat item [ F ] C ], 7 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can say what item is on each lap.',
    misconceptions: ['Adding the numbers in the wrong order.', 'Using repeat 3 times instead of repeat item times inside the loop.', 'Thinking for each runs a fixed number of times instead of once per number.', 'Putting the add blocks inside the loop.'],
    support: 'have students write the list on the map first (one number per part); start with puzzles 26.1 and 26.2.', extension: '3 stars on 26.9 and 26.10; design a map whose list has at least 5 numbers.',
    connections: ['<b>Everyday life:</b> shopping lists, playlists and class lists keep many things in order.', '<b>Careers:</b> apps keep lists of messages, scores and orders, and loop over them to show each one.'],
    next: 'more list practice: item counting crystals and walls, one list in two loops, and a list loop inside a repeat.',
  },
},

// ===== Lesson 27: List practice =====
{
  n: 27, unitName: 'Lists', notation: 'CB', legend: LEG.lists2,
  titleHtml: 'List <em>practice</em>', tagline: 'Count anything with item, use one list twice, and repeat a list.',
  goals: ['Let item count <b>crystals</b> or <b>cracked walls</b>, not only squares', 'Use <b>one list in two loops</b>', 'Put a <b>list loop inside a repeat</b>'],
  warmup: { time: '3 minutes', title: 'Up and down', body: `<div class="row"><div class="grow"><p>Our list: <b>2, 1, 3</b>.</p><p class="big">For each item: take that many steps forward. Now use the same list again: take that many steps back.</p><p class="muted">Did we need to write the list twice?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">No. Make the list <b>once</b> and use it in <b>two loops</b>: forward, then back.</p></div></div>`, note: 'Have students stand. Call out the items for the first loop, then for the second loop.' },
  review: { title: 'Lesson 26 in one picture', body: `<div class="row"><div class="grow"><p>${blocksOf([AD(2), AD(1), AD(3), FE([RI([F]), L, F, R])])}</p><p class="reveal">The list holds the numbers. The loop runs once for each item.</p></div></div>`, note: 'Ask: what is item on lap 3? (3)' },
  concepts: [
    { kicker: 'Big idea', title: 'item can count <em>anything</em>', body: `<div class="row">${bd(['########', '#S%.%%G#', '########'], 1, 52)}<div class="grow"><p>Here item is the number of cracked walls in a group. The rover has 3 charges.</p><div class="prog reveal">${blocksOf([AD(1), AD(2), FE([RI([Bl, F]), F])])}</div></div></div>`, note: 'Easy puzzle 27.2. Repeat item times (blast, forward), then one more move over the sand.' },
    { kicker: 'Big idea', title: 'One list, <em>two loops</em>', body: `<div class="row">${bd(['#########', '####...##', '###..#.G#', '#S..#####', '#########'], 1, 50)}<div class="grow"><p>The steps down are the same as the steps up: 2, 1.</p><div class="prog reveal" style="font-size:20px">${blocksOf([AD(2), AD(1), FE([RI([F]), L, F, R]), FE([RI([F]), R, F, L])])}</div></div></div>`, note: 'Easy puzzle 27.3. The list is made once. Both loops read it from first to last.' },
    { kicker: 'Big idea', title: 'A list loop in a <em>repeat</em>', body: `<div class="row">${bd(['#########', '######.G#', '####...##', '###..####', '#S..#####', '#########'], 1, 46)}<div class="grow"><p>The steps are 2, 1, then 2, 1 again.</p><div class="prog reveal">${blocksOf([AD(2), AD(1), Rp(2, [FE([RI([F]), L, F, R])])])}</div></div></div>`, note: 'Easy puzzle 27.8. The repeat runs the whole list loop twice.' },
  ],
  together: [{ k: 3, ask: 'The steps down are the same lengths as the steps up. How many lists do you need?', note: 'Puzzle 27.3: one list (2, 1, 3) and two loops: up with left, forward, right; down with right, forward, left.' }, { k: 7, ask: 'The rover starts with 1 charge. Where does it get the others?', note: 'Puzzle 27.7: it drives over charges inside the loop. The list is 2, 3, 2; the loop is repeat item times (forward), blast, forward. Then forward to the flag.' }],
  tips: TIPS.lists, codeTip: 'Say what item counts in this puzzle: squares, crystals or walls?',
  exit: { q: 'The list is [3, 1]. The program is: repeat 2 [ for each [ repeat item [ F ] C ] ]. How many times does the rover collect? How many squares does it move?', a: '<b>4 collects</b> and <b>8 squares</b> (3 + 1 + 3 + 1).' },
  notes: { title: 'Practice with lists: item counting crystals and walls, one list in two loops, and a list loop inside a repeat. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Ask students what item counts in each puzzle before they build.', code: CODE_NOTE },
  trace: [
    { map: ['#######', '###S**#', '#####*#', '#*****#', '#######'], dir: 1, prog: [AD(2), AD(2), AD(4), FE([RI([F, C]), R])], q: 'How many crystals does the rover collect? What does item count here?', answer: '8 crystals. item is the number of crystals on each side.', why: 'Every square has a crystal: 2 + 2 + 4 = 8.', expect: { won: true, collected: 8 } },
    { map: ['#########', '#S.*.*.*#', '#########'], dir: 1, prog: [AD(2), Rp(3, [FE([RI([F]), C])])], q: 'The list has only one number. How many times does the rover collect?', answer: '3 times.', why: 'The repeat runs the list loop 3 times, and the list has one item (2): move 2, collect, three times.', expect: { won: true, collected: 3 } },
  ],
  traceInstr: "Draw the rover's path with a pencil. Write the list, then the item for each lap.",
  writeInstr: 'Write the list first. One list can be used by two loops: <span class="code">for each [ … ] for each [ … ]</span>.',
  write: [{ k: 1, q: 'Every square of the spiral has a crystal. item is how many crystals on each side.' }, { k: 6, q: 'Steps down that are as tall as they are long. Use item twice.' }],
  partC: { title: 'What does the loop do?', pts: 'Read the code', instr: 'Read the list and the loop. Write what the rover does.', colA: 'The program', colB: 'What does the rover do?',
    rows: [
      { a: code('add 2 add 3 for each [ repeat item [ F C ] ]'), key: 'It moves and collects 2 times, then 3 times: 5 crystals in a row.' },
      { a: code('add 1 add 2 for each [ repeat item [ B F ] F ]'), key: 'It blasts 1 wall and steps over the sand, then blasts 2 walls in a row and steps over the sand (3 charges).' },
      { a: code('add 2 for each [ repeat item [ F ] R repeat item [ F ] ]'), key: 'It moves 2, turns right and moves 2 again.' },
      { a: code('add 1 add 1 repeat 2 [ for each [ F C ] ]'), key: 'The loop runs 4 laps in all: move and collect 4 times.' },
    ] },
  design: DESIGN.lists,
  reflect: { q: 'Why make a list once and use it in two loops?', look: 'one list read by two loops', key: 'the numbers are the same, so writing them once saves blocks, and if a number changes I only fix it in one place.' },
  vocab: [VX.list, VX.item, V.reuse, V.pattern, V.decompose],
  ell: { eld: [ELD.SI, ELD.MA, ELD.SCA],
    frames: [['In this puzzle, item is the number of ____.', 'walls'], ['I use the same list in ____ loops.', 'two'], ['The list loop is inside a repeat, so it runs ____ times.', 'two']],
    choices: [
      { text: 'add 2 add 3, then for each [ repeat item [ F C ] ]. How many crystals?', opts: ['2', '5', '6'], a: 1 },
      { text: 'Which program goes through the list two times?', opts: ['for each [ repeat item [ F ] ]', 'repeat 2 [ for each [ repeat item [ F ] ] ]', 'add 2'], a: 1 },
    ] },
  plan: {
    overview: 'Practice with lists. Students let item count crystals and cracked walls as well as squares, use repeat item times twice, use one list in two loops (up and down the same stairs), and put a list loop inside a repeat.',
    objectives: ['Use item to count squares, crystals or cracked walls.', 'Use one list in two different loops.', 'Put a list loop inside a repeat.', 'Write the list for a map.'],
    standards: STD.lists, before: ['Clear space for students to step forward and back in the warm-up.'],
    warmup: '"Up and down": one list (2, 1, 3) used for steps forward, then for steps back.',
    direct: 'Model item counting walls (Easy puzzle 27.2), one list in two loops (Easy puzzle 27.3) and a list loop inside a repeat (Easy puzzle 27.8).',
    guided: 'Solve puzzle 27.3 (up and down) together, then pairs plan puzzle 27.7 (charge up) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part C asks students to read lists and loops and say what the rover does.',
    code: 'Students solve puzzles 27.1 to 27.10: crystal rows, wall groups, up and down, landing crystals, stairs with walls, square steps down, charges on the way, a repeated list, crystal steps down and a final mission.',
    closure: 'Exit ticket: 4 collects and 8 squares.',
    success: 'the student solves at least 7 of 10 puzzles and can say what item counts in a puzzle.',
    misconceptions: ['Making the list twice when two loops can share it.', 'Putting the extra move for a gap inside repeat item times.', 'Thinking the list is empty after the first loop (it is not).', 'Forgetting that every blast needs a charge.'],
    support: 'label each part of the map with its number before building; start with puzzles 27.1 and 27.2.', extension: '3 stars on 27.3 and 27.10; design a map that uses one list in two loops.',
    connections: ['<b>Everyday life:</b> the same playlist can be played in the car and at home.', '<b>Careers:</b> a game keeps one list of levels and uses it for the menu, the map and the save file.'],
    next: 'mix lists with if / else checks and with functions: call my function with item.',
  },
},

// ===== Lesson 28: List challenges =====
{
  n: 28, unitName: 'Lists', notation: 'CB', legend: LEG.lists3,
  titleHtml: 'List <em>challenges</em>', tagline: 'Lists with checks and functions: the last lesson of Rover Coding.',
  goals: ['Put an <b>if … else</b> inside a list loop', 'Use <b>call my function with item</b>', 'Plan big programs: list first, then the loop'],
  warmup: { time: '3 minutes', title: 'Check every stop', body: `<div class="row"><div class="grow"><p>Our bus route list: <b>3 stops, 1 stop, 2 stops</b> between turns.</p><p class="big">At every stop, check: is someone waiting? If yes, open the door.</p><p class="muted">Which part is the list, and which part is the check?</p></div><div class="box" style="width:420px"><p class="big" style="margin:0 0 8px">Answer</p><p class="reveal" style="margin:0">The list tells <b>how far</b> to drive. The <b>if</b> check happens at every stop. Lists and checks work together.</p></div></div>`, note: 'Draw the route with stops. Mark some stops with a stick figure waiting.' },
  review: { title: 'Everything you know', body: `<div class="row"><div class="grow"><p>${blocksOf([AD(2), AD(1), FE([RI([F]), L, F, R])])} ${blocksOf([IE('crystal', [C])])}</p><p class="reveal">Today: put checks <b>inside</b> the list loop, and call a function with item.</p></div></div>`, note: 'Ask: where would a check for crystals go: inside or outside repeat item times?' },
  concepts: [
    { kicker: 'Big idea', title: 'Check <em>every</em> square', body: `<div class="row">${bd(['#######', '###S..#', '#####*#', '#G*.*.#', '#######'], 1, 52)}<div class="grow"><p>Some squares have a crystal. Check after every move.</p><div class="prog reveal" style="font-size:20px">${blocksOf([AD(2), AD(2), AD(4), FE([RI([F, IE('crystal', [C])]), R])])}</div></div></div>`, note: 'Easy puzzle 28.2. The check goes inside repeat item times, so it runs on every square.' },
    { kicker: 'Big idea', title: 'Crack or <em>rock</em>?', body: `<div class="row">${bd(['########', '#S..%..#', '######.#', '###G%..#', '########'], 1, 52)}<div class="grow"><p>At the end of each part: a cracked wall (blast it) or rock (turn right). The rover has 2 charges.</p><div class="prog reveal" style="font-size:20px">${blocksOf([AD(2), AD(3), AD(2), AD(1), AD(2), FE([RI([F]), IE('cracked', [Bl], [R])])])}</div></div></div>`, note: 'Easy puzzle 28.4. After a blast the rover has not moved yet, so the next item counts the hole too.' },
    { kicker: 'Big idea', title: 'Call with <em>item</em>', body: `<div class="row">${bd(['#######', '###S.*#', '#####.#', '#*...*#', '#######'], 1, 52)}<div class="grow"><p>No repeat item times this time. The function gets the item as its input.</p><div class="prog reveal">${blocksOf([DN([RN([F]), C, R]), AD(2), AD(2), AD(4), FE([CN('item')])])}</div></div></div>`, note: 'Easy puzzle 28.5. call my function with item: on each lap, n is the item.' },
  ],
  together: [{ k: 1, ask: 'Each pocket is a different depth. What goes in the list, and what goes in the loop?', note: 'Puzzle 28.1: the list is the depths (2, 1, 3). The loop: forward 2, turn left, repeat item times (forward), collect, turn around, repeat item times (forward), turn left. Then forward to the flag.' }, { k: 10, ask: 'Crystals, cracked walls and corners. What is the plan?', note: 'Puzzle 28.10: the list is the length of each part (3, 3, 4, 2, 4, 2). The loop: repeat item times (forward, if crystal here collect), then if cracked wall ahead blast, else turn right.' }],
  tips: TIPS.lists3, codeTip: 'List first, loop second, checks inside.',
  exit: { q: 'A function climbs one step of n squares. The steps are 2, 3 and 1 long. Write the main program with a list and call my function with item.', a: `${code('add 2 add 3 add 1 for each [ call item ]')} · 5 blocks` },
  notes: { title: 'The last lesson of Rover Coding: lists with if / else checks inside the loop and functions called with item. Plan: warm-up 5 min, slides 15 min, classwork 12 min, coding 15 min, exit ticket 3 min.', tips: 'Celebrate: students have now used every block in the course.', code: CODE_NOTE },
  trace: [
    { map: ['#######', '###S..#', '#####*#', '#G*.*.#', '#######'], dir: 1, prog: [AD(2), AD(2), AD(4), FE([RI([F, IE('crystal', [C])]), R])], q: 'How many crystals does the rover collect? Does it reach the flag?', answer: 'It collects 3 crystals and reaches the flag.', why: 'The check runs after every move, so it collects only where there is a crystal.', expect: { won: true, collected: 3 } },
    { map: ['#######', '###S..#', '#####*#', '#G*.*.#', '#######'], dir: 1, prog: [AD(2), AD(2), AD(4), FE([RI([F]), IE('crystal', [C]), R])], q: 'The check is outside repeat item times. What happens?', answer: 'It misses crystals and does not finish the job.', why: 'The check runs only once per lap, at the corner, so crystals in the middle of a side are left behind.', expect: { won: false } },
  ],
  traceInstr: "Draw the rover's path with a pencil. Write the item for each lap, and circle every square where a check says yes.",
  writeInstr: 'Write the list first. Then the loop, with checks inside it: <span class="code">for each [ repeat item [ F if crystal [ C ] ] … ]</span>.',
  write: [{ k: 3, q: 'Climb the stairs with a function: call my function with item.' }, { k: 6, q: 'Stairs with crystals on some squares. Check every square.' }],
  partC: { title: 'Plan the program', pts: 'Plan it', instr: 'For each map, write the list and say what goes inside the loop.', colA: 'The map', colB: 'List · inside the loop',
    rows: [
      { a: 'Spiral sides of 2, 2, 4, 4 with crystals on some squares', key: 'list <b>2, 2, 4, 4</b> · repeat item times (forward, if crystal here collect), then turn right' },
      { a: 'Parts of 3, 2, 4 squares; each ends at a cracked wall or rock', key: 'list <b>3, 2, 4</b> (count the hole after a blast too) · repeat item times (forward), then if cracked wall ahead blast, else turn right' },
      { a: 'Pockets 1, 3 and 2 deep, 2 squares apart', key: 'list <b>1, 3, 2</b> · forward 2, left, repeat item times (forward), collect, turn around, repeat item times (forward), left' },
      { a: 'A function climbs one step of n squares; steps of 4, 2, 1', key: 'list <b>4, 2, 1</b> · call my function with item' },
    ] },
  design: DESIGN.lists3,
  reflect: { q: 'You have learned every block in Rover Coding. Which block or idea helps you most, and why?', look: 'a block named and a reason', key: 'any block with a clear reason, for example: lists, because one loop can do a different job on every lap.' },
  vocab: [VX.list, VX.item, V.ifelse, V.func, V.algorithm],
  ell: { eld: [ELD.SCC, ELD.SC, ELD.SCA],
    frames: [['The list tells the rover how ____ to drive.', 'far'], ['If there is a crystal here, then the rover ____.', 'collects'], ['The function gets the ____ as its input.', 'item']],
    choices: [
      { text: 'Where does "if crystal here" go to check every square?', opts: ['Inside repeat item times', 'Before the list', 'After the loop'], a: 0 },
      { text: 'The list is [3, 1]. What does call my function with item give the function on lap 2?', opts: ['n = 3', 'n = 1', 'n = 4'], a: 1 },
    ] },
  plan: {
    overview: 'The last lesson of Unit 6 and of Rover Coding. Students mix lists with everything they know: an <i>if … else</i> inside the list loop checks every square or decides between a cracked wall and rock, and <i>call my function with item</i> gives a function the number the loop is on.',
    objectives: ['Put an if … else inside a list loop.', 'Decide where a check goes: inside or outside repeat item times.', 'Call a function with item.', 'Plan a big program: the list first, then the loop, then the checks.'],
    standards: STD.lists, before: ['Draw a bus route with stops on the board for the warm-up.'],
    warmup: '"Check every stop": the list says how far, the check happens at every stop.',
    direct: 'Model a check inside the list loop (Easy puzzle 28.2), crack or rock (Easy puzzle 28.4) and call my function with item (Easy puzzle 28.5).',
    guided: 'Solve puzzle 28.1 (pockets) together, then pairs plan puzzle 28.10 (final mission) before the reveal. Review the tips.',
    classwork: 'Students complete Parts A to C and E in pairs. Part A question 2 shows a check in the wrong place.',
    code: 'Students solve puzzles 28.1 to 28.10: pockets, checks on every square, a function with item, crack or rock, a corner function, crystal check stairs, a wall function, wall or crystal, a landing function and the final mission.',
    closure: 'Exit ticket: add 2 add 3 add 1 for each [ call item ], 5 blocks.',
    success: 'the student solves at least 7 of 10 puzzles and can explain where a check goes in a list loop.',
    misconceptions: ['Putting the check outside repeat item times, so it runs once per lap.', 'Forgetting that a blast does not move the rover, so the next part counts the hole too.', 'Calling the function with a number instead of item.', 'Building the loop before writing the list.'],
    support: 'write the list on the map first and test the loop with one item; start with puzzles 28.2 and 28.3.', extension: '3 stars on 28.1 and 28.10; design a final mission for a partner that uses a list and a check.',
    connections: ['<b>Everyday life:</b> a delivery driver has a list of stops and checks at each one if someone is home.', '<b>Careers:</b> programs loop over lists of data and check each item, like finding every unread message.'],
    next: 'Rover Coding is complete. Try Python Quest to write the same ideas as real code.',
  },
},
];
