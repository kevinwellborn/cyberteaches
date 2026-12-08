// Python Quest Lesson 19 review (Lesson 19 Your own commands + Lesson 20 Function practice): study guide content and quiz questions.
// Same format as lesson-5/data.js. Number questions: check 'call' = how many times one of your own functions is called,
// check 'jump' / 'climb' / 'take' / 'attack' / 'mine' = how many times that happens when the program runs.
// tools/review/pycheck.js 6 runs all of them in the game.
(function(){
const HOP = "def hop():\n    hero.jump()\n    hero.take()\n\nhop()\nhop()\nhop()\nhero.run(1)";
const DIVE = "def dive():\n    hero.jump()\n    hero.take()\n    hero.run(1)\ndive()\nhero.climb()\ndive()\nhero.climb()\ndive()";
const TWO = "def hop():\n    hero.jump()\n    hero.take()\ndef up():\n    hero.climb()\n    hero.take()\nhop()\nup()\nhop()\nup()\nhop()\nhero.run(1)";
const FIGHT = "def fight():\n    shield.defend(2)\n    sword.attack(3)\n    sword.attack(3)\nhero.run(1)\nfight()\nhero.run(4)\nfight()\nhero.run(4)\nhero.take()\nhero.run(1)\nfight()\nhero.run(3)";
const DASH = "def dash(steps):\n    hero.run(steps)\n    hero.jump()\n    hero.take()\ndash(2)\ndash(4)\ndash(1)\nhero.run(1)";
const UP = "def up(n):\n    for i in range(n):\n        hero.climb()\n    hero.take()\n    hero.run(1)\nup(2)\nup(3)\nup(1)";
const GO = "def go(steps, hits):\n    hero.run(steps)\n    sword.attack(hits)\n    hero.run(2)\n    hero.take()\ngo(1, 2)\ngo(2, 3)\ngo(2, 1)\nhero.run(1)";
const STEP = "def step():\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)\nwhile hero.ahead() != 'door':\n    step()\nhero.run(1)";
const CAPT = "def fight():\n    while hero.ahead() == 'guard':\n        shield.defend(2)\n        sword.attack(3)\nwhile hero.ahead() != 'door':\n    if hero.ahead() == 'guard':\n        fight()\n    else:\n        hero.run(1)\nhero.run(1)";
const GRAB = "def grab():\n    hero.run(2)\n    hero.take()\ngrab()\ngrab()\ngrab()\nhero.run(2)";
const TUNNEL = "def tunnel():\n    pickaxe.mine()\n    hero.run(2)\n    hero.take()\ntunnel()\ntunnel()\ntunnel()\nhero.run(1)";
const TOWER = "hero.run(1)\nhero.take()\ndef tower(gap):\n    hero.run(gap)\n    hero.climb()\n    hero.run(1)\ntower(1)\ntower(3)\ntower(1)";
const UNLOCK = "def unlock():\n    hero.take()\n    hero.run(3)\nhero.run(2)\nunlock()\nunlock()\nunlock()";
const DIG = "def dig(n):\n    for i in range(n):\n        pickaxe.mine()\n        hero.run(1)\n    hero.run(1)\n    hero.take()\ndig(2)\ndig(3)\ndig(1)\nhero.run(1)";
const ROUND = "def round():\n    shield.defend(2)\n    sword.attack(3)\nhero.run(2)\nwhile hero.ahead() == 'guard':\n    round()\nhero.run(3)";
const MINER = "def step():\n    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    elif hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        hero.run(1)\nwhile hero.ahead() != 'door':\n    step()\nhero.run(1)";
const sea = (map, more) => ({theme: 'sea', map, ...more});
const gad = (bag, map, more) => ({gadgets: true, theme: 'sea', bag, map, ...more});
const M_HOP = ['..........', '..........', 'S.*.*.*Dc.', '#.#.#.####'];
const M_DIVE = ['.............', '.............', 'S.*.#.*.#.*Dc', '#.###.###.###'];
const M_TWO = ['...........', '...........', '......*.*Dc', '...*.*#.###', 'S.*#.##.###', '#.##.##.###'];
const M_FIGHT = ['...............', '...............', 'S.W...W..T.W.Dc', '###############'];
const M_DASH = ['................', '................', 'S...*.....*..*Dc', '###.#####.##.###'];
const M_UP = ['...........', '...........', '......*....', '..*...#....', '..#..##.*..', 'S##.###.#Dc', '###########'];
const M_GO = ['..............', '..............', 'S.W*..W*..W*Dc', '##############'];
const STEP_V = [['.............', '.............', 'S...#...#..Dc', '##.###.######'], ['............', '............', 'S.#.....#.Dc', '####.#######'], ['..............', '..............', 'S.....#.....Dc', '###.####.#.###']];
const MINER_V = [['............', '............', 'S.%..%...%Dc', '#######.####'], ['............', '............', 'S...%.%...Dc', '##.######.##'], ['...........', '...........', 'S%%.....%Dc', '#####.#####']];
const F3 = [{hp: 6, power: 2}, {hp: 6, power: 2}, {hp: 6, power: 2}];

const REVIEW = {
  unit: 'p6', guideId: 106, quizId: 206, course: 'python',
  name: 'Python Lesson 19 review', short: 'Lesson 19', title: 'Your own commands', lessons: ['Lesson 19', 'Lesson 20'],

  recap: [
    {tag: 'L19', color: '#0E7490', title: 'Make your own command', idea: '<b>def</b> makes a <b>function</b>: a name for a group of lines. The lines pushed in are its <b>body</b>. Writing def does not move the explorer: you <b>call</b> the function to run it.', code: "def hop():\n    hero.jump()\n    hero.take()\n\nhop()\nhop()"},
    {tag: 'L19', color: '#0E7490', title: 'Parameters', idea: 'A <b>parameter</b> is a name inside the ( ) of def. The value you give in the call is the <b>argument</b>. One function can work for every distance or size.', code: "def dash(steps):\n    hero.run(steps)\n    hero.jump()\n\ndash(2)\ndash(4)"},
    {tag: 'L20', color: '#0B5F75', title: 'Function practice', idea: 'Find the <b>job that repeats</b> (mining, unlocking, fighting), give it a good name, and call it whenever you need it. Functions can hold <b>if</b>, <b>for</b> and <b>while</b> too.', code: "def tunnel():\n    pickaxe.mine()\n    hero.run(2)\n    hero.take()"},
  ],

  commands: [
    ['def hop():', 'Make (define) a new command called hop. The lines pushed in under it are what it does.'],
    ['hop()', 'Call the function: run all the lines inside def hop(). Write it on its own line, not pushed in.'],
    ['def dash(steps):', 'A function with one parameter. steps holds the number you give it.'],
    ['dash(3)', 'Call dash with the argument 3: inside the function, steps is 3.'],
    ['def go(steps, hits):', 'Two parameters, separated by a comma.'],
    ['go(1, 2)', 'Two arguments, in the same order: steps is 1 and hits is 2.'],
    ['pickaxe.mine()', 'Break the cracked block in front (you need the pickaxe in your bag).'],
  ],

  vocab: [
    ['function', 'a named group of lines; your own new command', 'función', '📜 hop()'],
    ['def', 'the Python word that makes (defines) a function', 'definir', 'def ...:'],
    ['call', 'run a function by writing its name and ( )', 'llamar', 'hop() ▶'],
    ['body', 'the lines pushed in under def: what the function does', 'cuerpo', '⇥ lines'],
    ['parameter', 'a name inside the ( ) of def that holds a value', 'parámetro', 'def dash(steps)'],
    ['argument', 'the value you give when you call a function', 'argumento', 'dash(3)'],
    ['define', 'teach Python a new command before you use it', 'definir', '📖'],
    ['reuse', 'use the same lines again without typing them again', 'reutilizar', '♻️'],
    ['name', 'the word you choose for a function, like hop or dig', 'nombre', '🏷️'],
    ['comma', 'separates two parameters or two arguments', 'coma', 'go(1, 2)'],
    ['indent', 'push a line in 4 spaces so it belongs to the def above', 'sangría', '␣␣␣␣'],
    ['pearl', 'a gem in the Sunken Temple; take it with hero.take()', 'perla', '⚪'],
  ],

  ideas: [
    {title: 'Define, then call',
     text: 'The same two moves happen 3 times. Teach Python the command <b>hop</b> once, then call it 3 times.',
     lv: sea(M_HOP), code: HOP, note: 'def only teaches Python the command. The explorer moves when hop() is called.'},
    {title: 'Use it anywhere',
     text: 'A loop repeats lines right away. A function can be used <b>anywhere</b>, with other moves in between.',
     lv: sea(M_DIVE), code: DIVE, note: 'dive() and hero.climb() take turns. A loop alone can\'t do that as clearly.'},
    {title: 'One function, many distances',
     text: 'The <b>parameter</b> steps holds a different number each time: 2, then 4, then 1.',
     lv: sea(M_DASH), code: DASH, note: 'In dash(4), the argument 4 goes into steps, so hero.run(steps) runs 4.'},
    {title: 'A loop inside a function',
     text: 'Coral stairs of 2, 3 and 1 steps. <b>up(n)</b> climbs n times with a for loop, then takes the pearl.',
     lv: sea(M_UP), code: UP, note: 'range(n) uses the parameter, so up(3) climbs 3 times.'},
    {title: 'Two parameters',
     text: 'Each guard is a different distance away and has different hit points. <b>go(steps, hits)</b> handles both.',
     lv: sea(M_GO, {foes: [{hp: 2}, {hp: 3}, {hp: 1}]}), code: GO, note: 'The arguments go in order: go(2, 3) means steps is 2 and hits is 3.'},
    {title: 'A function that decides',
     text: 'The reef changes every Run. <b>step()</b> picks jump, climb or swim, and a while loop calls it until the door.',
     lv: sea(STEP_V[0], {variants: STEP_V.slice(1)}), code: STEP, note: 'The while loop stays short and easy to read: "while the door is not ahead, step."'},
  ],

  fillBank: ['def', 'call', 'body', 'parameter', 'argument', 'above', 'comma', 'colon', 'steps', '3', 'loop', 'once'],
  fill: [
    {s: 'You make a function with the word ____. To run it, you ____ it by writing its name and ( ).', a: ['def', 'call']},
    {s: 'In def dash(steps):, steps is a ____. In dash(3), the 3 is an ____.', a: ['parameter', 'argument']},
    {s: 'The lines pushed in under def are the ____. The def line ends with a ____.', a: ['body', 'colon']},
    {s: 'Put the def ____ the lines that call it. Two parameters are separated by a ____.', a: ['above', 'comma']},
  ],

  quizVocab: [
    {m: 'a named group of lines; your own new command', opts: ['function', 'parameter', 'comma'], a: 0},
    {m: 'run a function by writing its name and ( )', opts: ['define', 'call', 'indent'], a: 1},
    {m: 'a name inside the ( ) of def that holds a value', opts: ['argument', 'body', 'parameter'], a: 2},
    {m: 'the value you give when you call a function', opts: ['argument', 'name', 'def'], a: 0},
    {m: 'the lines pushed in under def: what the function does', opts: ['reuse', 'body', 'call'], a: 1},
    {m: 'the Python word that makes a function', opts: ['for', 'while', 'def'], a: 2},
    {m: 'use the same lines again without typing them again', opts: ['reuse', 'indent', 'parameter'], a: 0},
    {m: 'separates two parameters or two arguments', opts: ['colon', 'comma', 'bracket'], a: 1},
  ],
  quizFill: [
    {s: 'def makes the function, but the explorer moves only when you ____ it. Python must learn it first, so def goes ____ the calls.', a: ['call', 'above']},
    {s: 'In def up(n):, n is a ____. up(3) climbs ____ times.', a: ['parameter', '3']},
    {s: 'A ____ repeats lines right away; a function can be called ____ or many times, anywhere.', a: ['loop', 'once']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['def teaches Python a new command. Nothing happens until you call it with its name and ( ).', 'Put the def at the top, above the calls. Python reads from top to bottom.', 'Push the body in 4 spaces. The calls are not pushed in.', 'Read the call to find the argument: in dash(4), steps is 4.', 'Two parameters? The arguments go in the same order: go(steps, hits) and go(1, 2).'],

  samples: [
    {lesson: 'Lesson 19', q: 'What does <span class="code">def hop():</span> do?',
     opts: ['it makes a new command called hop', 'it makes the explorer hop right now', 'it repeats hop 3 times'], a: 0,
     why: 'def only defines the function. The explorer moves when you call hop().'},
    {lesson: 'Lesson 19', q: 'Jump each trench and take the pearl. Which program wins?',
     lv: sea(M_HOP),
     opts: [{c: "def hop():\n    hero.jump()\n    hero.take()\nhero.run(1)"}, {c: HOP}, {c: "hop()\nhop()\nhop()\nhero.run(1)\n\ndef hop():\n    hero.jump()\n    hero.take()"}], a: 1,
     why: 'Define hop, then call it 3 times. Without calls nothing happens, and calling before the def is an error.'},
    {lesson: 'Lesson 19', q: 'How do you call the function <span class="code">dive</span>?',
     opts: [{c: 'dive()'}, {c: 'def dive'}, {c: 'dive:'}], a: 0,
     why: 'Write the name and ( ) on its own line.'},
    {lesson: 'Lesson 19', kind: 'num', q: 'How many times is a function <b>called</b> when this program runs?',
     lv: sea(M_DIVE), code: DIVE, sol: DIVE, check: 'call', a: 3,
     why: 'dive() appears 3 times below the def, so it is called 3 times.'},
    {lesson: 'Lesson 19', q: 'Dive, climb, dive, climb, dive. Which program wins?',
     lv: sea(M_DIVE),
     opts: [{c: DIVE}, {c: "def dive():\n    hero.jump()\n    hero.take()\n    hero.run(1)\ndive()\ndive()\ndive()"}, {c: "def dive():\nhero.jump()\nhero.take()\nhero.run(1)\ndive()\nhero.climb()\ndive()\nhero.climb()\ndive()"}], a: 0,
     why: 'The climbs go between the calls. The body of a def must be pushed in 4 spaces.'},
    {lesson: 'Lesson 19', q: 'Why use a function when a loop also repeats?',
     opts: ['a function can be used anywhere, with other moves in between', 'loops are not allowed in Python', 'functions make the explorer faster'], a: 0,
     why: 'A loop repeats right away. A function is a named command you can call whenever you need it.'},
    {lesson: 'Lesson 19', q: 'In <span class="code">dash(4)</span>, what is the 4?',
     opts: ['the argument: inside dash, steps is 4', 'the name of the function', 'how many times dash is defined'], a: 0,
     why: 'The value in the call is the argument. The parameter steps holds it.'},
    {lesson: 'Lesson 19', q: 'Trenches at different distances. Which program wins?',
     lv: sea(M_DASH),
     opts: [{c: "def dash(steps):\n    hero.run(steps)\n    hero.jump()\n    hero.take()\ndash(2)\ndash(2)\ndash(2)\nhero.run(1)"}, {c: DASH}, {c: "def dash(steps):\n    hero.run(2)\n    hero.jump()\n    hero.take()\ndash(2)\ndash(4)\ndash(1)\nhero.run(1)"}], a: 1,
     why: 'The body must use the parameter: hero.run(steps). The calls give 2, 4, then 1.'},
    {lesson: 'Lesson 19', kind: 'num', q: 'How many times does the explorer <b>climb</b> when this program runs?',
     lv: sea(M_UP), code: UP, sol: UP, check: 'climb', a: 6,
     why: 'up(2) + up(3) + up(1) = 2 + 3 + 1 = 6 climbs.'},
    {lesson: 'Lesson 19', q: 'Three shark guards, all the same: 6 hit points, strike for 2. You have 2 hearts. Which fight() works?',
     lv: sea(M_FIGHT, {hearts: 2, shield: 2, chest: 'diver', foes: F3}),
     opts: [{c: FIGHT}, {c: FIGHT.replace("    shield.defend(2)\n    sword.attack(3)\n    sword.attack(3)", "    sword.attack(3)\n    sword.attack(3)")}, {c: FIGHT.replace("    shield.defend(2)\n    sword.attack(3)\n    sword.attack(3)", "    sword.attack(3)\n    shield.defend(2)\n    sword.attack(3)")}], a: 0,
     why: 'Shield up first, then attack. The guard strikes after the first attack, so the shield must already be up.'},
    {lesson: 'Lesson 19', q: 'Which line starts a function with two parameters?',
     opts: [{c: 'def go(steps, hits):'}, {c: 'def go(steps hits):'}, {c: 'def go(steps, hits)'}], a: 0,
     why: 'Separate parameters with a comma, and end the def line with a colon.'},
    {lesson: 'Lesson 19', q: 'The reef changes every Run. Which program wins every time?',
     lv: sea(STEP_V[0], {variants: STEP_V.slice(1)}),
     opts: [{c: STEP}, {c: "def step():\n    if hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        hero.run(1)\nwhile hero.ahead() != 'door':\n    step()\nhero.run(1)"}, {c: STEP.replace("while hero.ahead() != 'door':\n    step()\n", '')}], a: 0,
     why: 'step() must handle rocks too (elif wall: climb), and it has to be called in the loop.'},
    {lesson: 'Lesson 20', q: 'A sword, a shield and a potion lie 2 steps apart. Which program fills your bag and wins?',
     lv: gad([], ['..........', '..........', 'S.w.h.p.Dc', '##########']),
     opts: [{c: GRAB}, {c: "def grab():\n    hero.run(2)\n    hero.take()\ngrab()\nhero.run(2)"}, {c: "def grab():\n    hero.run(1)\n    hero.take()\ngrab()\ngrab()\ngrab()\nhero.run(2)"}], a: 0,
     why: 'The gadgets are 2 steps apart, so grab() swims 2, then takes, 3 times. Calling it only once leaves the shield and potion behind.'},
    {lesson: 'Lesson 20', kind: 'num', q: 'How many times does the explorer <b>mine</b> when this program runs?',
     lv: gad(['pickaxe'], ['............', '............', 'S%%*%%%*%*Dc', '############']), code: DIG, sol: DIG, check: 'mine', a: 6,
     why: 'dig(2) + dig(3) + dig(1) = 6 blocks.'},
    {lesson: 'Lesson 20', q: 'Each pearl hides behind a cracked block. Which tunnel() works?',
     lv: gad(['pickaxe'], ['...........', '...........', 'S%*%*%*Dc..', '###########']),
     opts: [{c: "def tunnel():\n    hero.run(2)\n    pickaxe.mine()\n    hero.take()\ntunnel()\ntunnel()\ntunnel()\nhero.run(1)"}, {c: TUNNEL}, {c: "def tunnel():\n    pickaxe.mine()\n    hero.run(2)\ntunnel()\ntunnel()\ntunnel()\nhero.run(1)"}], a: 1,
     why: 'Mine first, then swim, then take. Without take, the pearls stay and the door stays shut.'},
    {lesson: 'Lesson 20', q: 'The captain\'s hit points change every Run. Which program wins every time?',
     lv: gad(['sword', 'shield'], ['........', '........', 'S..W.Dc.', '########'], {hearts: 2, shield: 2, foes: [{hp: 9, power: 2}], variants: [{foes: [{hp: 12, power: 2}]}, {foes: [{hp: 6, power: 2}]}]}),
     opts: [{c: "def round():\n    shield.defend(2)\n    sword.attack(3)\nhero.run(2)\nround()\nround()\nround()\nhero.run(3)"}, {c: "def round():\n    shield.defend(2)\n    sword.attack(3)\nhero.run(2)\nif hero.ahead() == 'guard':\n    round()\nhero.run(3)"}, {c: ROUND}], a: 2,
     why: 'Call round() while the captain stands. Three calls fit only 9 hit points, and if calls it once.'},
    {lesson: 'Lesson 20', q: 'Why is <span class="code">dig(n)</span> better than three functions dig2(), dig3() and dig1()?',
     opts: ['one function with a parameter works for walls of every thickness', 'it is the only way to mine', 'parameters make the pickaxe stronger'], a: 0,
     why: 'The parameter n changes for each call, so you write the lines only once.'},
  ],

  quiz: [
    {lesson: 'Lesson 19', q: 'A function is...',
     opts: ['a loop that repeats forever', 'a named group of lines: your own new command', 'a kind of gem'], a: 1,
     why: 'def gives a name to a group of lines. You run them by calling the name.'},
    {lesson: 'Lesson 19', q: 'Jump each trench and take the pearl. Which program wins?',
     lv: sea(M_HOP),
     opts: [{c: "def hop():\n    hero.jump()\nhero.take()\nhop()\nhop()\nhop()\nhero.run(1)"}, {c: "def hop():\n    hero.jump()\n    hero.take()\nhop()\nhero.run(1)"}, {c: HOP}], a: 2,
     why: 'Both moves belong in the body (pushed in), and hop() is called once per trench: 3 times.'},
    {lesson: 'Lesson 19', q: 'Where should the def go?',
     opts: ['above the lines that call it', 'below the lines that call it', 'it does not matter'], a: 0,
     why: 'Python reads from top to bottom, so it must learn the command before you use it.'},
    {lesson: 'Lesson 19', kind: 'num', q: 'How many times is a function <b>called</b> when this program runs?',
     lv: sea(M_TWO), code: TWO, sol: TWO, check: 'call', a: 5,
     why: 'hop, up, hop, up, hop: 5 calls (3 to hop and 2 to up).'},
    {lesson: 'Lesson 19', q: 'Two functions, hop() and up(). Which program wins?',
     lv: sea(M_TWO),
     opts: [{c: TWO}, {c: TWO.replace('hop()\nup()\nhop()\nup()\nhop()', 'hop()\nhop()\nhop()\nup()\nup()')}, {c: TWO.replace('hop()\nup()\nhop()\nup()\nhop()', 'up()\nhop()\nup()\nhop()\nup()')}], a: 0,
     why: 'Call them in the order the temple needs: hop, up, hop, up, hop.'},
    {lesson: 'Lesson 19', q: 'What happens when this program runs?<br><span class="code">def hop():</span><br><span class="code">&nbsp;&nbsp;&nbsp;&nbsp;hero.jump()</span><br><span class="code">&nbsp;&nbsp;&nbsp;&nbsp;hero.take()</span>',
     opts: ['the explorer does not move: hop is defined but never called', 'the explorer jumps and takes once', 'the explorer hops forever'], a: 0,
     why: 'def only teaches the command. Add hop() below it to run it.'},
    {lesson: 'Lesson 19', q: 'In <span class="code">def dash(steps):</span>, what is <span class="code">steps</span>?',
     opts: ['the function name', 'a parameter: a name for the value given in the call', 'a gadget'], a: 1,
     why: 'A parameter holds the argument. dash(3) makes steps 3.'},
    {lesson: 'Lesson 19', q: 'Trenches at different distances. Which program wins?',
     lv: sea(M_DASH),
     opts: [{c: "def dash(steps):\n    hero.run(steps)\n    hero.jump()\n    hero.take()\ndash()\ndash()\ndash()\nhero.run(1)"}, {c: DASH}, {c: "def dash(steps):\n    hero.run(steps)\n    hero.jump()\n    hero.take()\ndash(1)\ndash(4)\ndash(2)\nhero.run(1)"}], a: 1,
     why: 'Give each call the right argument, in the right order: 2, 4, 1. dash() without a value is an error.'},
    {lesson: 'Lesson 19', kind: 'num', q: 'How many times does the explorer <b>jump</b> when this program runs?',
     lv: sea(M_DASH), code: DASH, sol: DASH, check: 'jump', a: 3,
     why: 'hero.jump() is in the body, so it runs once per call: dash(2), dash(4), dash(1) = 3 jumps.'},
    {lesson: 'Lesson 19', q: 'Coral stairs of 2, 3 and 1 steps. Which program wins?',
     lv: sea(M_UP),
     opts: [{c: UP}, {c: UP.replace('up(2)\nup(3)\nup(1)', 'up(1)\nup(2)\nup(3)')}, {c: UP.replace('    for i in range(n):\n        hero.climb()', '    hero.climb()')}], a: 0,
     why: 'range(n) climbs n times, and the calls follow the stairs: 2, 3, 1.'},
    {lesson: 'Lesson 19', q: 'Each guard is a different distance away with different hit points. Which program wins?',
     lv: sea(M_GO, {foes: [{hp: 2}, {hp: 3}, {hp: 1}]}),
     opts: [{c: GO.replace('go(1, 2)\ngo(2, 3)\ngo(2, 1)', 'go(2, 1)\ngo(3, 2)\ngo(1, 2)')}, {c: GO}, {c: GO.replace('go(1, 2)\ngo(2, 3)\ngo(2, 1)', 'go(1, 2)\ngo(2, 3)')}], a: 1,
     why: 'Arguments go in the same order as the parameters: go(steps, hits). Swapping them, or forgetting a guard, fails.'},
    {lesson: 'Lesson 19', kind: 'num', q: 'How many times does the line <span class="code">sword.attack(hits)</span> run? (The guards have 2, 3 and 1 hit points.)',
     lv: sea(M_GO, {foes: [{hp: 2}, {hp: 3}, {hp: 1}]}), code: GO, sol: GO, check: 'attack', a: 3,
     why: 'It runs once per call: 3 calls, 3 attacks (with 2, then 3, then 1 swings).'},
    {lesson: 'Lesson 20', q: 'Grab the rope (it climbs 2), then pass towers at different distances. Which program wins?',
     lv: gad([], ['..............', '...#....#..#..', 'Sr.#....#..#Dc', '##############']),
     opts: [{c: TOWER.replace('hero.run(1)\nhero.take()\n', '')}, {c: TOWER}, {c: TOWER.replace('tower(1)\ntower(3)\ntower(1)', 'tower(1)\ntower(1)\ntower(1)')}], a: 1,
     why: 'Take the rope first, then tower(1), tower(3), tower(1). Without the rope the towers are too tall.'},
    {lesson: 'Lesson 20', q: 'Each gate has its key just before it. Which program wins?',
     lv: gad([], ['.............', '.............', 'S.k|.k|.k|.Dc', '#############']),
     opts: [{c: "def unlock():\n    hero.run(3)\n    hero.take()\nhero.run(2)\nunlock()\nunlock()\nunlock()"}, {c: "def unlock():\n    hero.take()\n    hero.run(3)\nunlock()\nunlock()\nunlock()"}, {c: UNLOCK}], a: 2,
     why: 'Swim to the first key, then take and swim 3, three times. Running first means you reach the gate without the key.'},
    {lesson: 'Lesson 20', kind: 'num', q: 'How many times does the explorer <b>take</b> something when this program runs?',
     lv: gad(['pickaxe'], ['............', '............', 'S%%*%%%*%*Dc', '############']), code: DIG, sol: DIG, check: 'take', a: 3,
     why: 'hero.take() is in the body, once per call: 3 pearls.'},
    {lesson: 'Lesson 20', q: 'The reef changes every Run. Which step() works every time?',
     lv: gad(['pickaxe'], MINER_V[0], {variants: MINER_V.slice(1)}),
     opts: [{c: MINER.replace("    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    elif", '    if')}, {c: MINER}, {c: MINER.replace("    else:\n        hero.run(1)\n", '')}], a: 1,
     why: 'step() must handle cracked blocks, trenches, and open water. Leave out a case and the explorer gets stuck.'},
    {lesson: 'Lesson 20', q: 'Which is the best name for a function that mines a block and takes the pearl behind it?',
     opts: [{c: 'def tunnel():'}, {c: 'def x():'}, {c: 'def mine block():'}], a: 0,
     why: 'A good name says what it does. Names have no spaces (use _ instead, like mine_block).'},
    {lesson: 'Lesson 20', q: 'You fixed a mistake inside <span class="code">def fight():</span>. What happens to the 3 places that call <span class="code">fight()</span>?',
     opts: ['all 3 calls get the fix', 'only the first call gets the fix', 'you must fix each call too'], a: 0,
     why: 'Every call runs the same body, so you fix it in one place.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "What does <code>def</code> do in Python? Why does nothing happen until you <b>call</b> the function?", "frame": "def ____. Nothing happens until I call it because ____. I call a function by ____.", "points": [ "Explains that def makes (defines) a function: a name for a group of lines", "Explains that defining only teaches Python the steps; the lines run only when the function is called", "Says you call it by writing its name with parentheses, like hop()" ], "sample": "def makes a function, which is a name for a group of lines. Writing def only teaches Python the steps, like writing a recipe, so the explorer does not move yet. The lines run when I call the function by writing its name with parentheses, like hop()." }, 
 {"q": "Why is it helpful to make your own function like <code>hop()</code> when a level has the same moves many times?", "frame": "A function is helpful because ____. For example, ____.", "points": [ "Says you write the repeated steps once and reuse them by calling the function", "Gives a benefit: shorter code, fewer mistakes, easier to read or change in one place", "Gives an example of steps that would go inside the function and how often it is called" ], "sample": "A function lets me write the repeated steps once and then just call it. The code is shorter and easier to read, and if I need to fix the steps I change them in one place. For example, hop() can hold hero.jump() and hero.take(), and I call hop() three times for three pits." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
