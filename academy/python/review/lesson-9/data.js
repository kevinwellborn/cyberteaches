// Python Quest Unit 6 review (Lesson 16 Store a number + Lesson 17 Change it + Lesson 18 Crafter): study guide content and quiz questions.
// Same format as lesson-7/data.js. tools/review/pycheck.js 9 runs every program question in the game.
(function(){
const U = "while not hero.ahead() == 'vault':\n";
const P = "while not hero.ahead() == 'pit':\n";
const STORE = "steps = 5\nhero.run(steps)";
const CLUE = "hero.run(1)\nsteps = hero.read()\nhero.run(steps)";
const GAP = "hero.run(1)\ngap = hero.read()\nhero.build(gap)\nhero.run(gap + 1)";
const ADD2 = "hero.run(1)\na = hero.read()\nhero.run(2)\nb = hero.read()\nhero.run(1)\nhero.unlock(a + b)\nhero.run(3)";
const DOUBLE = "hero.run(1)\nn = hero.read()\nhero.build(n)\nhero.run(n + 1)\nhero.unlock(n * 2)\nhero.run(3)";
const TWOBR = "hero.run(1)\ngap = hero.read()\nhero.build(gap)\nhero.run(gap + 1)\ngap = hero.read()\nhero.build(gap)\nhero.run(gap + 1)";
const STEPS = "steps = 0\n" + U + "    hero.run(1)\n    steps += 1\nhero.unlock(steps)\nhero.run(3)";
const CRYS = "crystals = 0\n" + U + "    hero.run(1)\n    if hero.here() == 'gem':\n        hero.take()\n        crystals += 1\nhero.unlock(crystals)\nhero.run(3)";
const PLANKS = "planks = 0\n" + P + "    hero.run(1)\n    if hero.here() == 'plank':\n        hero.take()\n        planks += 1\nhero.build(planks)\nhero.run(planks + 1)";
const JUMPS = "jumps = 0\n" + U + "    if hero.ahead() == 'pit':\n        hero.jump()\n        jumps += 1\n    else:\n        hero.run(1)\nhero.unlock(jumps)\nhero.run(3)";
const TOTAL = "total = 0\n" + U + "    hero.run(1)\n    if hero.here() == 'sign':\n        total += hero.read()\nhero.unlock(total)\nhero.run(3)";
const LEFT = "hero.run(1)\nplanks = hero.read()\nhero.run(1)\ngap = hero.read()\nhero.build(gap)\nhero.run(gap + 1)\nplanks -= gap\nhero.build(planks)\nhero.run(planks + 1)";
const LOOPN = "hero.run(1)\nn = hero.read()\nfor i in range(n):\n    hero.run(1)\n    hero.jump()\nhero.run(1)";
const LOGS = "planks = 0\n" + P + "    hero.run(1)\n    if hero.here() == 'log':\n        hero.take()\n        planks += 2\nhero.build(planks)\nhero.run(planks + 1)";
const BIG = "hero.run(1)\na = hero.read()\nhero.run(1)\nb = hero.read()\ngap = b\nif a > b:\n    gap = a\nhero.build(gap)\nhero.run(gap + 1)";
const SCORE = "crystals = 0\n" + U + "    hero.run(1)\n    if hero.here() == 'gem':\n        hero.take()\n        crystals += 1\nhero.unlock(crystals * 10)\nhero.run(3)";

const sky = more => ({theme: 'sky', need: 'var', ...more});
const mine = more => ({theme: 'mine', need: 'var', ...more});
const L_STORE = sky({map: ['.........', '.........', 'S....Dc..', '#########']});
const L_CLUE = sky({map: ['.........', '.........', 'S?...Dc..', '#########'], signs: [4], variants: [{map: ['...........', '...........', 'S?.....Dc..', '###########'], signs: [6]}, {map: ['.......', '.......', 'S?.Dc..', '#######'], signs: [2]}]});
const L_GAP = sky({map: ['.........', '.........', 'S?...Dc..', '##...####'], signs: [3], variants: [{map: ['...........', '...........', 'S?.....Dc..', '##.....####'], signs: [5]}, {map: ['........', '........', 'S?..Dc..', '##..####'], signs: [2]}]});
const L_ADD2 = sky({map: ['...........', '...........', 'S?.?.$.Dc..', '###########'], signs: [2, 5], code: 7, variants: [{signs: [4, 4], code: 8}, {signs: [9, 1], code: 10}]});
const L_DOUBLE = sky({map: ['............', '............', 'S?....$.Dc..', '##...#######'], signs: [3], code: 6, variants: [{map: ['...........', '...........', 'S?...$.Dc..', '##..#######'], signs: [2], code: 4}, {map: ['..............', '..............', 'S?......$.Dc..', '##.....#######'], signs: [5], code: 10}]});
const L_TWOBR = sky({map: ['............', '............', 'S?..?...Dc..', '##..#...####'], signs: [2, 3], variants: [{map: ['............', '............', 'S?....?.Dc..', '##....#.####'], signs: [4, 1]}, {map: ['...............', '...............', 'S?...?.....Dc..', '##...#.....####'], signs: [3, 5]}]});
const L_STEPS = sky({map: ['............', '............', 'S.....$.Dc..', '############'], code: 5, variants: [{map: ['..........', '..........', 'S...$.Dc..', '##########'], code: 3}, {map: ['...............', '...............', 'S........$.Dc..', '###############'], code: 8}]});
const L_CRYS = mine({map: ['.............', '.............', 'S.*.**.$.Dc..', '#############'], code: 3, variants: [{map: ['..............', '..............', 'S*....*.$.Dc..', '##############'], code: 2}, {map: ['............', '............', 'S***.*$.Dc..', '############'], code: 4}]});
const L_PLANKS = sky({map: ['.............', '.............', 'Sb.bb....Dc..', '######...####'], variants: [{map: ['.............', '.............', 'S.b..b...Dc..', '#######..####']}, {map: ['................', '................', 'Sbb.b.b.....Dc..', '########....####']}]});
const L_JUMPS = sky({map: ['.............', '.............', 'S......$.Dc..', '##.##.#######'], code: 2, variants: [{map: ['..............', '..............', 'S.......$.Dc..', '##.#.#.#######'], code: 3}, {map: ['............', '............', 'S.....$.Dc..', '###.########'], code: 1}]});
const L_TOTAL = sky({map: ['.............', '.............', 'S.?.??.$.Dc..', '#############'], signs: [2, 5, 1], code: 8, variants: [{map: ['.............', '.............', 'S?....?$.Dc..', '#############'], signs: [4, 4], code: 8}, {map: ['...........', '...........', 'S????$.Dc..', '###########'], signs: [3, 1, 2, 6], code: 12}]});
const L_LEFT = sky({map: ['.............', '.............', 'S??......Dc..', '###..#...####'], signs: [5, 2], planks: 5, variants: [{map: ['..............', '..............', 'S??.......Dc..', '###....#..####'], signs: [6, 4], planks: 6}, {map: ['............', '............', 'S??.....Dc..', '###.#...####'], signs: [4, 1], planks: 4}]});
const L_LOOPN = sky({map: ['...............', '...............', 'S?.........Dc..', '###.##.##.#####'], signs: [3], variants: [{map: ['............', '............', 'S?......Dc..', '###.##.#####'], signs: [2]}, {map: ['..................', '..................', 'S?............Dc..', '###.##.##.##.#####'], signs: [4]}]});
const L_LOGS = sky({map: ['..............', '..............', 'Sl..l.....Dc..', '######....####'], variants: [{map: ['...........', '...........', 'S.l....Dc..', '#####..####']}, {map: ['.................', '.................', 'Sll..l.......Dc..', '#######......####']}]});
const L_BIG = sky({map: ['...........', '...........', 'S??....Dc..', '###....####'], signs: [2, 4], variants: [{map: ['............', '............', 'S??.....Dc..', '###.....####'], signs: [5, 3]}, {map: ['..........', '..........', 'S??...Dc..', '###...####'], signs: [1, 3]}]});
const L_SCORE = mine({map: ['.............', '.............', 'S*.**..$.Dc..', '#############'], code: 30, variants: [{map: ['............', '............', 'S.*..*$.Dc..', '############'], code: 20}, {map: ['..............', '..............', 'S**..**.$.Dc..', '##############'], code: 40}]});
const one = lv => { const o = {...lv}; delete o.variants; return o };

const REVIEW = {
  unit: 'p9', guideId: 109, quizId: 209, course: 'python',
  name: 'Python Unit 6 review', short: 'Lessons 16-18', title: 'Variables: store and change', lessons: ['Lesson 16', 'Lesson 17', 'Lesson 18'],

  recap: [
    {tag: 'L16', color: '#0E7490', title: 'Store a number', idea: 'A <b>variable</b> is a name for a value, like a labeled box. <b>gap = hero.read()</b> stores the clue in a box called gap. Then <b>hero.build(gap)</b> uses what is in the box.', code: "hero.run(1)\ngap = hero.read()\nhero.build(gap)\nhero.run(gap + 1)"},
    {tag: 'L17', color: '#0F766E', title: 'Change it', idea: 'A variable can <b>change</b>. Start a <b>counter</b> at 0, then <b>crystals += 1</b> adds 1 every time. <b>-=</b> takes away. Use the number at the end, like <b>hero.unlock(crystals)</b>.', code: "crystals = 0\nwhile not hero.ahead() == 'vault':\n    hero.run(1)\n    if hero.here() == 'gem':\n        hero.take()\n        crystals += 1\nhero.unlock(crystals)"},
    {tag: 'L18', color: '#115E59', title: 'Crafter', idea: 'Variables work with <b>loops</b> and <b>ifs</b>. A log makes 2 planks: <b>planks += 2</b>. A clue can set how many rounds: <b>for i in range(n):</b>. Compare numbers with <b>&gt;</b>.', code: "planks = 0\nwhile not hero.ahead() == 'pit':\n    hero.run(1)\n    if hero.here() == 'log':\n        hero.take()\n        planks += 2\nhero.build(planks)"},
  ],

  commands: [
    ['steps = 5', 'Store the number 5 in a variable called steps.'],
    ['gap = hero.read()', 'Read the clue stone ❓ you stand on and store its number in gap.'],
    ['hero.build(gap)', 'Lay that many planks over the gap in front.'],
    ['hero.unlock(a + b)', 'Open the vault 🔒 with a code. Python works out a + b first.'],
    ['crystals += 1', 'Add 1 to the number in crystals.'],
    ['planks -= gap', 'Take the number in gap away from planks.'],
    ['n * 2', 'n times 2. In Python, * means times.'],
    ['if a > b:', 'Do the lines under it only when a is bigger than b.'],
  ],

  vocab: [
    ['variable', 'a name for a value, like a labeled box', 'variable', '📦'],
    ['value', 'what is stored in a variable, like 5', 'valor', '5️⃣'],
    ['assign', 'put a value into a variable with one =', 'asignar', '⬅'],
    ['=', 'one equal sign: "store this in the box"', 'asignación', '='],
    ['clue', 'a number on a clue stone that changes every Run', 'pista', '❓'],
    ['counter', 'a variable that starts at 0 and goes up by 1', 'contador', '🔢'],
    ['+=', 'add to what is already in the variable', 'sumar a', '➕'],
    ['-=', 'take away from what is in the variable', 'restar de', '➖'],
    ['*', 'times (multiply) in Python', 'por', '✖'],
    ['total', 'all the numbers added together', 'total', 'Σ'],
    ['code', 'the secret number that opens a vault', 'código', '🔒'],
    ['update', 'change the value in a variable', 'actualizar', '🔄'],
  ],

  ideas: [
    {title: 'Read the clue',
     text: 'The clue stone says how many steps to the door, and it changes every Run. <b>Store it, then use it.</b>',
     lv: L_CLUE, code: CLUE, note: 'steps holds 4, 6 or 2, so hero.run(steps) is right on every version.'},
    {title: 'Fix the bridge',
     text: 'The clue tells how wide the gap is. Build that many planks, then cross the gap and 1 more step.',
     lv: L_GAP, code: GAP, note: 'gap + 1: Python adds 1 to the number in gap.'},
    {title: 'Two clues, one vault',
     text: 'Keep each clue in its <b>own variable</b>. The vault code is a + b.',
     lv: L_ADD2, code: ADD2, note: 'If you used one name for both, the first clue would be lost.'},
    {title: 'Count the crystals',
     text: 'A <b>counter</b> starts at 0. Every crystal you take adds 1.',
     lv: L_CRYS, code: CRYS, note: 'crystals += 1 is pushed in under the if, so it counts only when you take one.'},
    {title: 'Collect the planks',
     text: 'Count the planks you pick up, then build with exactly that many.',
     lv: L_PLANKS, code: PLANKS, note: 'The loop stops at the edge of the gap. Then planks holds how many you carry.'},
    {title: 'Crafting with logs',
     text: 'A log makes <b>2</b> planks, so add 2 every time.',
     lv: L_LOGS, code: LOGS, note: 'planks += 2 adds two at once.'},
  ],

  fillBank: ['variable', 'value', 'counter', '0', 'clue', 'one', 'two', '+=', '-=', 'times', 'name', 'total'],
  fill: [
    {s: 'A ____ is a name for a value. steps = 5 stores the ____ 5.', a: ['variable', 'value']},
    {s: 'A ____ starts at ____ and goes up by 1.', a: ['counter', '0']},
    {s: 'To store a value, use ____ equal sign. To compare, use ____.', a: ['one', 'two']},
    {s: 'crystals ____ 1 adds one. planks ____ gap takes some away.', a: ['+=', '-=']},
  ],

  quizVocab: [
    {m: 'a name for a value, like a labeled box', opts: ['loop', 'variable', 'sensor'], a: 1},
    {m: 'a variable that starts at 0 and goes up by 1', opts: ['counter', 'clue', 'code'], a: 0},
    {m: 'add to what is already in the variable', opts: ['-=', '==', '+='], a: 2},
    {m: 'times (multiply) in Python', opts: ['*', 'x', '+'], a: 0},
    {m: 'put a value into a variable with one =', opts: ['compare', 'assign', 'indent'], a: 1},
    {m: 'all the numbers added together', opts: ['total', 'value', 'gap'], a: 0},
    {m: 'the secret number that opens a vault', opts: ['clue', 'plank', 'code'], a: 2},
    {m: 'take away from what is in the variable', opts: ['-=', '+=', '='], a: 0},
  ],
  quizFill: [
    {s: 'gap = hero.read() stores the ____ in a ____ called gap.', a: ['clue', 'variable']},
    {s: 'Before the loop, set the counter to ____. Each time you take a log, add ____ planks.', a: ['0', 'two']},
    {s: 'In Python, n * 2 means n ____ 2. All the clues added up make the ____.', a: ['times', 'total']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['A variable is a labeled box: name = value.', 'Read a clue into a variable, then use the name, not the number.', 'Counters start at 0 before the loop and go up with += inside it.', 'Two clues? Use two names, like a and b.', 'One = stores a value. Two == compare.'],

  samples: [
    {lesson: 'Lesson 16', q: 'What does <span class="code">steps = 5</span> do?',
     opts: ['stores the number 5 in a variable called steps', 'checks if steps is the same as 5', 'runs 5 steps'], a: 0,
     why: 'One equal sign stores (assigns) a value.'},
    {lesson: 'Lesson 16', q: 'The door is 5 squares away. Which program wins?',
     lv: L_STORE,
     opts: [{c: "steps = 4\nhero.run(steps)"}, {c: STORE}, {c: "steps = 5\nhero.run(steps - 1)"}], a: 1,
     why: 'steps holds 5, so hero.run(steps) runs 5.'},
    {lesson: 'Lesson 16', q: 'The clue changes every Run. Which program wins every time?',
     lv: L_CLUE,
     opts: [{c: "hero.run(5)"}, {c: "hero.run(1)\nsteps = hero.read()\nhero.run(4)"}, {c: CLUE}], a: 2,
     why: 'Use the variable, so the program follows whatever the clue says.'},
    {lesson: 'Lesson 16', q: 'The bridge is broken and the gap changes every Run. Which program wins every time?',
     lv: L_GAP,
     opts: [{c: GAP}, {c: GAP.replace('hero.run(gap + 1)', 'hero.run(gap)')}, {c: GAP.replace('hero.build(gap)', 'hero.build(3)')}], a: 0,
     why: 'Build gap planks, then run across the gap and 1 more step to the door.'},
    {lesson: 'Lesson 16', q: 'The vault code is the first clue plus the second clue. Which program wins every time?',
     lv: L_ADD2,
     opts: [{c: ADD2.replace('hero.unlock(a + b)', 'hero.unlock(b)')}, {c: ADD2}, {c: ADD2.replace('b = hero.read()', 'a = hero.read()').replace('hero.unlock(a + b)', 'hero.unlock(a + a)')}], a: 1,
     why: 'Keep both clues in two different variables and add them.'},
    {lesson: 'Lesson 16', q: 'The vault code is double the clue. Which program wins every time?',
     lv: L_DOUBLE,
     opts: [{c: DOUBLE.replace('n * 2', 'n + 2')}, {c: DOUBLE.replace('n * 2', 'n')}, {c: DOUBLE}], a: 2,
     why: 'Double means times 2, and * means times.'},
    {lesson: 'Lesson 16', q: 'Two broken bridges. Which program wins every time?',
     lv: L_TWOBR,
     opts: [{c: TWOBR}, {c: TWOBR.replace('gap + 1)\ngap = hero.read()', 'gap + 1)')}, {c: GAP}], a: 0,
     why: 'Read the second clue into gap again. The variable changes to the new number.'},
    {lesson: 'Lesson 17', q: 'crystals is 3. What is in crystals after <span class="code">crystals += 1</span>?',
     opts: ['4', '1', '31'], a: 0,
     why: '+= 1 adds 1 to what is already there: 3 + 1 = 4.'},
    {lesson: 'Lesson 17', q: 'The vault code is how many steps you ran. Which program wins every time?',
     lv: L_STEPS,
     opts: [{c: STEPS.replace("\n    steps += 1", '')}, {c: STEPS}, {c: STEPS.replace('steps += 1', 'steps = 1')}], a: 1,
     why: 'Add 1 every step. steps = 1 puts 1 back in the box every time.'},
    {lesson: 'Lesson 17', q: 'The code is how many crystals you took. Which program wins every time?',
     lv: L_CRYS,
     opts: [{c: CRYS}, {c: CRYS.replace("        crystals += 1\n", '')}, {c: CRYS.replace('crystals = 0', 'crystals = 1')}], a: 0,
     why: 'Start at 0 and add 1 for each crystal you take.'},
    {lesson: 'Lesson 17', kind: 'num', q: 'How many times does the explorer <b>take</b> a crystal when this program runs on this mine?',
     lv: one(L_CRYS), code: CRYS, sol: CRYS, check: 'take', a: 3,
     why: 'Three crystals on this path, so crystals ends at 3.'},
    {lesson: 'Lesson 17', q: 'Count the planks, then build. Which program wins every time?',
     lv: L_PLANKS,
     opts: [{c: PLANKS.replace('hero.build(planks)\nhero.run(planks + 1)', 'hero.build(3)\nhero.run(4)')}, {c: PLANKS.replace("'plank'", "'log'")}, {c: PLANKS}], a: 2,
     why: 'The number of planks changes every Run, so build with the counter.'},
    {lesson: 'Lesson 17', q: 'The code is how many times you jumped. Which program wins every time?',
     lv: L_JUMPS,
     opts: [{c: JUMPS}, {c: JUMPS.replace("        jumps += 1\n    else:\n        hero.run(1)", "    else:\n        hero.run(1)\n        jumps += 1")}, {c: JUMPS.replace("        jumps += 1\n", '')}], a: 0,
     why: 'jumps += 1 goes under the jump, not under the run.'},
    {lesson: 'Lesson 17', q: 'You have 5 planks and build 2. Which line keeps planks right?',
     opts: [{c: 'planks -= 2'}, {c: 'planks += 2'}, {c: 'planks = 2'}], a: 0,
     why: '-= takes away: 5 - 2 = 3 planks left.'},
    {lesson: 'Lesson 18', q: 'The first clue says how many pits. Which program wins every time?',
     lv: L_LOOPN,
     opts: [{c: LOOPN.replace('range(n)', 'range(3)')}, {c: LOOPN}, {c: LOOPN.replace('    hero.run(1)\n    hero.jump()', '    hero.jump()')}], a: 1,
     why: 'range(n) repeats as many times as the clue says.'},
    {lesson: 'Lesson 18', q: 'Each log makes 2 planks. Which program wins every time?',
     lv: L_LOGS,
     opts: [{c: LOGS.replace('planks += 2', 'planks += 1')}, {c: LOGS.replace("'log'", "'plank'")}, {c: LOGS}], a: 2,
     why: 'Add 2 for each log, so the bridge has enough planks.'},
    {lesson: 'Lesson 18', q: 'Build the bridge as wide as the <b>bigger</b> clue. Which program wins every time?',
     lv: L_BIG,
     opts: [{c: BIG}, {c: BIG.replace('a > b', 'a < b')}, {c: "hero.run(1)\na = hero.read()\nhero.run(1)\nb = hero.read()\nhero.build(b)\nhero.run(b + 1)"}], a: 0,
     why: 'Start with b, and switch to a only when a is bigger.'},
  ],

  quiz: [
    {lesson: 'Lesson 16', q: 'A variable is...',
     opts: ['a name for a value', 'a loop that never stops', 'a kind of pit'], a: 0,
     why: 'Like a labeled box that holds a number.'},
    {lesson: 'Lesson 16', q: 'Which line stores the clue in a variable?',
     opts: [{c: 'gap == hero.read()'}, {c: 'gap = hero.read()'}, {c: 'hero.read() = gap'}], a: 1,
     why: 'Name on the left, one equal sign, value on the right.'},
    {lesson: 'Lesson 16', q: 'The clue changes every Run. Which program wins every time?',
     lv: L_CLUE,
     opts: [{c: CLUE}, {c: "hero.run(1)\nsteps = hero.read()\nhero.run(steps - 1)"}, {c: "hero.run(1)\nhero.read()\nhero.run(4)"}], a: 0,
     why: 'Store the clue, then run exactly steps.'},
    {lesson: 'Lesson 16', q: 'The gap changes every Run. Which program wins every time?',
     lv: L_GAP,
     opts: [{c: GAP.replace('hero.build(gap)', 'hero.build(gap - 1)')}, {c: "hero.run(1)\nhero.build(5)\nhero.run(6)"}, {c: GAP}], a: 2,
     why: 'Build as many planks as the gap is wide.'},
    {lesson: 'Lesson 16', q: 'The vault code is the two clues added together. Which program wins every time?',
     lv: L_ADD2,
     opts: [{c: ADD2}, {c: ADD2.replace('a + b', 'a * b')}, {c: ADD2.replace('hero.unlock(a + b)', 'hero.unlock(7)')}], a: 0,
     why: 'Added together means a + b. 7 is right on one version only.'},
    {lesson: 'Lesson 16', q: 'The vault code is double the clue. Which program wins every time?',
     lv: L_DOUBLE,
     opts: [{c: DOUBLE.replace('n * 2', 'n * n')}, {c: DOUBLE}, {c: DOUBLE.replace('n * 2', '6')}], a: 1,
     why: 'n * 2 is double, whatever the clue is.'},
    {lesson: 'Lesson 16', q: 'Two broken bridges. Which program wins every time?',
     lv: L_TWOBR,
     opts: [{c: TWOBR.replace(/hero\.build\(gap\)/g, 'hero.build(2)')}, {c: TWOBR.replace('hero.run(1)\n', 'hero.run(2)\n')}, {c: TWOBR}], a: 2,
     why: 'Stand on each stone, read it into gap, build, cross.'},
    {lesson: 'Lesson 17', q: 'Where should <span class="code">crystals = 0</span> go?',
     opts: ['before the loop, once', 'inside the loop, every round', 'after the vault'], a: 0,
     why: 'Inside the loop it would go back to 0 every round.'},
    {lesson: 'Lesson 17', q: 'The code is how many steps you ran. Which program wins every time?',
     lv: L_STEPS,
     opts: [{c: STEPS.replace('steps += 1', 'steps -= 1')}, {c: STEPS.replace('hero.unlock(steps)', 'hero.unlock(5)')}, {c: STEPS}], a: 2,
     why: 'Add 1 for every step and unlock with the counter.'},
    {lesson: 'Lesson 17', q: 'The code is how many crystals you took. Which program wins every time?',
     lv: L_CRYS,
     opts: [{c: CRYS.replace("        hero.take()\n        crystals += 1", "        hero.take()\n    crystals += 1")}, {c: CRYS}, {c: CRYS.replace('hero.unlock(crystals)', 'hero.unlock(crystals + 1)')}], a: 1,
     why: 'Count only inside the if, when you take a crystal.'},
    {lesson: 'Lesson 17', kind: 'num', q: 'How many times does the explorer <b>take</b> a plank when this program runs on this bridge?',
     lv: one(L_PLANKS), code: PLANKS, sol: PLANKS, check: 'take', a: 3,
     why: 'Three planks before the gap, and the gap is 3 wide.'},
    {lesson: 'Lesson 17', q: 'The code is all the clues added up. Which program wins every time?',
     lv: L_TOTAL,
     opts: [{c: TOTAL}, {c: TOTAL.replace('total += hero.read()', 'total = hero.read()')}, {c: TOTAL.replace('hero.unlock(total)', 'hero.unlock(8)')}], a: 0,
     why: '+= keeps adding. One = would keep only the last clue.'},
    {lesson: 'Lesson 17', q: 'You carry the planks from the first clue. After the first bridge, how many are left?',
     lv: L_LEFT,
     opts: [{c: LEFT.replace('planks -= gap\n', '')}, {c: LEFT}, {c: LEFT.replace('planks -= gap', 'planks += gap')}], a: 1,
     why: 'Planks you built with are gone: planks -= gap.'},
    {lesson: 'Lesson 17', q: 'jumps is 2. What is in jumps after <span class="code">jumps += 1</span> runs two times?',
     opts: ['3', '4', '21'], a: 1,
     why: '2 + 1 = 3, then 3 + 1 = 4.'},
    {lesson: 'Lesson 18', q: 'The clue says how many pits. Which program wins every time?',
     lv: L_LOOPN,
     opts: [{c: LOOPN}, {c: LOOPN.replace('range(n)', 'range(n - 1)')}, {c: LOOPN.replace('n = hero.read()\n', 'n = 3\n')}], a: 0,
     why: 'Loop as many times as the clue, not a fixed number.'},
    {lesson: 'Lesson 18', q: 'Each log makes 2 planks. Which program wins every time?',
     lv: L_LOGS,
     opts: [{c: LOGS.replace('planks += 2', 'planks = 2')}, {c: LOGS}, {c: LOGS.replace('hero.build(planks)', 'hero.build(4)')}], a: 1,
     why: '+= 2 adds two more for every log.'},
    {lesson: 'Lesson 18', q: 'The code is the number of crystals times 10. Which program wins every time?',
     lv: L_SCORE,
     opts: [{c: SCORE.replace('crystals * 10', 'crystals + 10')}, {c: SCORE.replace('crystals * 10', '30')}, {c: SCORE}], a: 2,
     why: 'Times 10 is * 10.'},
    {lesson: 'Lesson 18', q: 'Build as wide as the bigger clue. Which program wins every time?',
     lv: L_BIG,
     opts: [{c: BIG.replace('if a > b:\n    gap = a\n', '')}, {c: BIG}, {c: BIG.replace('gap = b\n', 'gap = a\n').replace('    gap = a', '    gap = b')}], a: 1,
     why: 'gap starts as b. If a is bigger, gap becomes a.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "What is a <b>variable</b>? Explain this code: <code>steps = 2</code> then <code>hero.run(steps)</code>.", "frame": "A variable is ____. steps = 2 ____. hero.run(steps) ____.", "points": [ "Explains that a variable is a name that stores a value", "Explains that steps = 2 stores the number 2 in steps", "Explains that hero.run(steps) uses the stored value, so the explorer runs 2 steps" ], "sample": "A variable is a name that stores a value, like a labeled box. steps = 2 puts the number 2 in the box called steps. hero.run(steps) reads the box, so the explorer runs 2 steps." }, 
 {"q": "A program starts with <code>crystals = 0</code> and has <code>crystals += 1</code> inside a loop. Explain what happens and why it is useful.", "frame": "crystals = 0 ____. crystals += 1 ____. Inside a loop, ____. This is useful because ____.", "points": [ "Explains that crystals = 0 starts the counter at zero", "Explains that crystals += 1 adds 1 to the value stored in crystals each time it runs, so the number grows (1, 2, 3...)", "Gives a use, such as counting how many crystals the explorer took and then using the number, like hero.unlock(crystals)" ], "sample": "crystals = 0 starts a counter at zero. Each time the loop runs, crystals += 1 adds 1 to the number in the box, so it becomes 1, then 2, then 3. At the end the variable holds how many crystals the explorer took, and I can use it, like hero.unlock(crystals)." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
