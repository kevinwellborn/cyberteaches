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
];
