// Python Quest Unit 7 review, part 2 (Lesson 21 Give back an answer: return values, the Throne Room and the Spellbook): study guide content and quiz questions.
// Same format as lesson-7/data.js. tools/review/pycheck.js 10 runs every program question in the game.
(function(){
const DOUBLE = "def double(n):\n    return n * 2\nhero.run(1)\nn = hero.read()\nhero.run(1)\nhero.unlock(double(n))\nhero.run(3)";
const CODEF = "def code(a, b):\n    return a * 10 + b\n";
const CODE = CODEF + "hero.run(1)\na = hero.read()\nhero.run(2)\nb = hero.read()\nhero.run(1)\nhero.unlock(code(a, b))\nhero.run(3)";
const DANGERF = "def danger():\n    return hero.ahead() == 'pit' or hero.ahead() == 'spikes'\n";
const DANGER = DANGERF + "while not hero.ahead() == 'door':\n    if danger():\n        hero.jump()\n    else:\n        hero.run(1)\nhero.run(1)";
const WALL = "def to_wall():\n    steps = 0\n    while not hero.ahead() == 'wall':\n        hero.run(1)\n        steps += 1\n    return steps\nn = to_wall()\nhero.take()\nhero.turn()\nhero.run(n + 1)";
const BRIDGEF = "def bridge():\n    gap = hero.read()\n    hero.build(gap)\n    return gap\n";
const BRIDGE = BRIDGEF + "hero.run(1)\nhero.run(bridge() + 1)\nhero.run(bridge() + 1)";
const BIG = "def bigger(a, b):\n    if a > b:\n        return a\n    return b\nhero.run(1)\na = hero.read()\nhero.run(1)\nb = hero.read()\ngap = bigger(a, b)\nhero.build(gap)\nhero.run(gap + 1)";
const POWER = "def power(n):\n    return n + 1\nhero.run(1)\nn = hero.read()\nhero.run(1)\nsword.attack(power(n))\nhero.run(3)";
const PEARLS = "def count_pearls():\n    pearls = 0\n    while not hero.ahead() == 'vault':\n        hero.run(1)\n        if hero.here() == 'gem':\n            hero.take()\n            pearls += 1\n    return pearls\nhero.unlock(count_pearls())\nhero.run(3)";
const HOP = "def hop():\n    hero.run(1)\n    hero.jump()\nhop()\nhop()\nhop()";
const THRONE = CODEF + "def safe_to_strike():\n    return hero.guard_move() == 'shield'\nhero.run(1)\na = hero.read()\nhero.run(2)\nb = hero.read()\nhero.run(1)\nhero.unlock(code(a, b))\nhero.run(3)\nwhile hero.ahead() == 'guard':\n    if safe_to_strike():\n        sword.attack(5)\n    else:\n        shield.defend(2)\nhero.run(3)";

const sea = more => ({theme: 'sea', need: 'return', ...more});
const L_HOP = {theme: 'sea', need: 'def', map: ['............', '............', 'S........Dc.', '##.##.##.###']};
const L_DOUBLE = sea({signs: [3], code: 6, map: ['.........', '.........', 'S?.$.Dc..', '#########'], variants: [{signs: [5], code: 10}, {signs: [2], code: 4}]});
const L_CODE = sea({signs: [2, 5], code: 25, map: ['...........', '...........', 'S?.?.$.Dc..', '###########'], variants: [{signs: [4, 1], code: 41}, {signs: [7, 7], code: 77}]});
const L_DANGER = sea({map: ['.............', '.............', 'S....^...Dc..', '##.####.#####'], variants: [['............', '............', 'S.....^.Dc..', '###.########'], ['..............', '..............', 'S.^.....^.Dc..', '#####.########']]});
const L_WALL = sea({map: ['.........', '.........', 'cDS....*#', '#########'], variants: [['.......', '.......', 'cDS..*#', '#######'], ['...........', '...........', 'cDS......*#', '###########']]});
const L_BRIDGE = sea({signs: [2, 3], map: ['............', '............', 'S?..?...Dc..', '##..#...####'], variants: [{map: ['............', '............', 'S?....?.Dc..', '##....#.####'], signs: [4, 1]}, {map: ['.............', '.............', 'S?...?...Dc..', '##...#...####'], signs: [3, 3]}]});
const L_BIG = sea({signs: [2, 4], map: ['...........', '...........', 'S??....Dc..', '###....####'], variants: [{map: ['............', '............', 'S??.....Dc..', '###.....####'], signs: [5, 3]}, {map: ['.........', '.........', 'S??..Dc..', '###..####'], signs: [1, 2]}]});
const L_POWER = sea({signs: [2], foes: [{hp: 3, power: 1}], map: ['.........', '.........', 'S?.W.Dc..', '#########'], variants: [{signs: [1], foes: [{hp: 2, power: 1}]}, {signs: [0], foes: [{hp: 1, power: 1}]}]});
const L_PEARLS = sea({code: 3, map: ['.............', '.............', 'S*.**..$.Dc..', '#############'], variants: [{map: ['............', '............', 'S.*..*$.Dc..', '############'], code: 2}, {map: ['..............', '..............', 'S**..**.$.Dc..', '##############'], code: 4}]});
const L_THRONE = sea({blade: true, sword: 5, shield: 2, hearts: 3, bossName: 'CORAL TITAN', keeperHp: 15, keeperMoves: ['sword', 'shield', 'shield', 'sword', 'shield'], signs: [3, 6], code: 36, map: ['..............', '..............', 'S?.?.$..K.Dc..', '##############'], variants: [{signs: [5, 2], code: 52, keeperHp: 10, keeperMoves: ['shield', 'sword', 'shield']}, {signs: [8, 1], code: 81, keeperHp: 20, keeperMoves: ['sword', 'sword', 'shield', 'shield', 'sword', 'shield', 'shield']}]});
const one = lv => { const o = {...lv}; delete o.variants; return o };

const REVIEW = {
  unit: 'p10', guideId: 110, quizId: 210, course: 'python',
  name: 'Python Unit 7 review: return', short: 'Lesson 21', title: 'Give back an answer', lessons: ['Lesson 21'],

  recap: [
    {tag: 'L21', color: '#0F766E', title: 'Give back an answer', idea: '<b>return</b> sends an answer back from a function. Where you call the function, Python puts the answer in its place: <b>hero.unlock(double(n))</b> unlocks with n * 2.', code: "def double(n):\n    return n * 2\nhero.unlock(double(n))"},
    {tag: 'L21', color: '#115E59', title: 'True or False functions', idea: 'A function can give back <b>True</b> or <b>False</b>. Then you can use it in an <b>if</b>: if danger(): jump.', code: "def danger():\n    return hero.ahead() == 'pit' or hero.ahead() == 'spikes'\nif danger():\n    hero.jump()"},
    {tag: 'L21', color: '#134E4A', title: 'Do a job, give back a number', idea: 'A function can do actions <b>and</b> return a number it found, like how many steps it ran or how many pearls it took. Store the answer: <b>n = to_wall()</b>.', code: "def to_wall():\n    steps = 0\n    while not hero.ahead() == 'wall':\n        hero.run(1)\n        steps += 1\n    return steps"},
  ],

  commands: [
    ['def double(n):', 'Make a new function called double with a parameter n.'],
    ['return n * 2', 'Give back n times 2 to whoever called the function.'],
    ['hero.unlock(double(n))', 'Call double(n), then unlock with the answer it gives back.'],
    ['n = to_wall()', 'Call to_wall() and store the number it gives back in n.'],
    ['if danger():', 'Call danger(). Do the lines under it when it gives back True.'],
    ['a * 10 + b', 'a times 10, plus b. Python does * before +.'],
    ['hero.read()', 'Read the clue stone ❓ you stand on.'],
    ['hero.build(gap)', 'Lay that many planks over the gap in front.'],
  ],

  vocab: [
    ['function', 'a named set of commands you make with def', 'función', '🧩'],
    ['def', 'a Python word that starts a new function', 'def', '📝'],
    ['call', 'use a function by writing its name and ( )', 'llamar', '📣'],
    ['return', 'give an answer back from a function', 'devolver', '↩'],
    ['return value', 'the answer a function gives back', 'valor de retorno', '🎁'],
    ['parameter', 'a name in ( ) after def that holds what you pass in', 'parámetro', '📥'],
    ['argument', 'the value you put in ( ) when you call', 'argumento', '🔢'],
    ['True', 'yes: the condition is right', 'verdadero', '✅'],
    ['False', 'no: the condition is not right', 'falso', '❌'],
    ['or', 'True when at least one side is True', 'o', '➰'],
    ['reuse', 'use the same code again without writing it again', 'reutilizar', '♻'],
    ['Spellbook', 'the prize from the Throne Room at the end of Unit 7', 'Libro de hechizos', '📖'],
  ],

  ideas: [
    {title: 'Give back a number',
     text: 'The vault code is double the clue. <b>double(n)</b> gives back n * 2.',
     lv: L_DOUBLE, code: DOUBLE, note: 'hero.unlock(double(n)) is like hero.unlock(6) when the clue is 3.'},
    {title: 'The code machine',
     text: 'Two clues make a two-digit code: <b>a * 10 + b</b>.',
     lv: L_CODE, code: CODE, note: 'Clues 2 and 5 give back 25.'},
    {title: 'Danger check',
     text: 'danger() gives back <b>True</b> when a pit or spikes is ahead.',
     lv: L_DANGER, code: DANGER, note: 'A True/False function reads like plain words inside an if.'},
    {title: 'Count it for me',
     text: 'to_wall() runs to the wall and gives back how many steps it took.',
     lv: L_WALL, code: WALL, note: 'Store the answer in n, then use it to run back.'},
    {title: 'The bridge spell',
     text: 'bridge() reads the clue, builds, and gives back the gap. Use the answer right away.',
     lv: L_BRIDGE, code: BRIDGE, note: 'hero.run(bridge() + 1): build first, then run across.'},
    {title: 'The Throne Room',
     text: 'Two functions beat the Coral Titan: <b>code(a, b)</b> and <b>safe_to_strike()</b>.',
     lv: L_THRONE, code: THRONE, note: 'safe_to_strike() gives back True when the boss hides behind its shield.'},
  ],

  fillBank: ['function', 'return', 'call', 'parameter', 'argument', 'True', 'False', 'def', 'answer', 'store', 'or', 'reuse'],
  fill: [
    {s: 'A ____ starts with def. ____ gives an answer back.', a: ['function', 'return']},
    {s: 'In def double(n):, n is a ____. In double(3), 3 is the ____.', a: ['parameter', 'argument']},
    {s: 'danger() gives back True or ____. Use ____ when either side can be True.', a: ['False', 'or']},
    {s: 'n = to_wall() will ____ the function and ____ its answer in n.', a: ['call', 'store']},
  ],

  quizVocab: [
    {m: 'give an answer back from a function', opts: ['return', 'print', 'read'], a: 0},
    {m: 'the answer a function gives back', opts: ['parameter', 'return value', 'loop'], a: 1},
    {m: 'use a function by writing its name and ( )', opts: ['call', 'define', 'indent'], a: 0},
    {m: 'a Python word that starts a new function', opts: ['for', 'if', 'def'], a: 2},
    {m: 'a name in ( ) after def that holds what you pass in', opts: ['argument', 'parameter', 'counter'], a: 1},
    {m: 'the value you put in ( ) when you call', opts: ['argument', 'variable', 'condition'], a: 0},
    {m: 'True when at least one side is True', opts: ['and', 'not', 'or'], a: 2},
    {m: 'use the same code again without writing it again', opts: ['reuse', 'repeat', 'return'], a: 0},
  ],
  quizFill: [
    {s: 'Without ____, a function gives nothing back. The line with return gives the ____.', a: ['return', 'answer']},
    {s: 'You make a function with ____, then ____ it by name.', a: ['def', 'call']},
    {s: 'safe_to_strike() gives back ____ when the boss shows its shield. Functions let you ____ code.', a: ['True', 'reuse']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['return gives an answer back; the call is replaced by that answer.', 'Use the answer: put the call inside another command, or store it in a variable.', 'A function that gives back True or False fits right after if.', 'return goes inside the function, pushed in under def.', 'Forgot return? The function gives back nothing, and the vault stays shut.'],

  samples: [
    {lesson: 'Lesson 21', q: 'What does <span class="code">return</span> do?',
     opts: ['gives an answer back from a function', 'runs the explorer back to the start', 'repeats the function'], a: 0,
     why: 'The call is replaced by the answer.'},
    {lesson: 'Lesson 21', q: 'Warm-up: which program uses a function to hop over every pit?',
     lv: L_HOP,
     opts: [{c: HOP}, {c: "def hop():\n    hero.run(1)\n    hero.jump()\nhop()"}, {c: "def hop():\n    hero.jump()\nhop()\nhop()\nhop()"}], a: 0,
     why: 'Define hop() once and call it three times.'},
    {lesson: 'Lesson 21', q: 'The vault code is double the clue. Which program wins every time?',
     lv: L_DOUBLE,
     opts: [{c: DOUBLE.replace('return n * 2', 'n * 2')}, {c: DOUBLE}, {c: DOUBLE.replace('hero.unlock(double(n))', 'hero.unlock(n)')}], a: 1,
     why: 'Without return, double(n) gives nothing back.'},
    {lesson: 'Lesson 21', q: 'The clue is 4. What does <span class="code">double(4)</span> give back?',
     opts: ['8', '4', '42'], a: 0,
     why: 'return n * 2: 4 * 2 = 8.'},
    {lesson: 'Lesson 21', q: 'The code is the first clue times 10 plus the second clue. Which program wins every time?',
     lv: L_CODE,
     opts: [{c: CODE.replace('a * 10 + b', 'a + b')}, {c: CODE.replace('code(a, b))', 'code(b, a))')}, {c: CODE}], a: 2,
     why: 'Keep a and b in order: code(a, b).'},
    {lesson: 'Lesson 21', q: 'What does <span class="code">code(3, 6)</span> give back?',
     opts: ['36', '9', '63'], a: 0,
     why: '3 * 10 + 6 = 36.'},
    {lesson: 'Lesson 21', q: 'Pits and spikes move. Which program wins every time?',
     lv: L_DANGER,
     opts: [{c: DANGER}, {c: DANGER.replace(" or hero.ahead() == 'spikes'", '')}, {c: DANGER.replace("return hero.ahead()", "hero.ahead()")}], a: 0,
     why: 'danger() must give back True for pits and for spikes.'},
    {lesson: 'Lesson 21', q: 'The wall moves every Run. Which program brings the crystal back?',
     lv: L_WALL,
     opts: [{c: WALL.replace("    return steps\n", '')}, {c: WALL}, {c: WALL.replace('hero.run(n + 1)', 'hero.run(n)')}], a: 1,
     why: 'Return the steps, then run back n + 1 to reach the door.'},
    {lesson: 'Lesson 21', kind: 'num', q: 'How many times does the explorer <b>take</b> a pearl when this program runs here?',
     lv: one(L_PEARLS), code: PEARLS, sol: PEARLS, check: 'take', a: 3,
     why: 'Three pearls, so count_pearls() gives back 3.'},
    {lesson: 'Lesson 21', q: 'Two broken bridges. Which program wins every time?',
     lv: L_BRIDGE,
     opts: [{c: BRIDGE.replace('    return gap\n', '')}, {c: BRIDGE.replace(/bridge\(\) \+ 1/g, 'bridge()')}, {c: BRIDGE}], a: 2,
     why: 'bridge() builds and gives back the gap. Run gap + 1 to cross.'},
    {lesson: 'Lesson 21', q: 'Build as wide as the bigger clue. Which program wins every time?',
     lv: L_BIG,
     opts: [{c: BIG}, {c: BIG.replace('return a\n    return b', 'return b\n    return a')}, {c: BIG.replace('gap = bigger(a, b)', 'gap = a')}], a: 0,
     why: 'bigger(a, b) gives back the bigger number.'},
    {lesson: 'Lesson 21', q: 'Hit the guard with the clue plus 1. Which program wins every time?',
     lv: L_POWER,
     opts: [{c: POWER.replace('sword.attack(power(n))', 'sword.attack(n)')}, {c: POWER}, {c: POWER.replace('return n + 1', 'return n - 1')}], a: 1,
     why: 'power(n) gives back n + 1, exactly the guard\'s hit points.'},
    {lesson: 'Lesson 21', q: 'Count the pearls. Which program wins every time?',
     lv: L_PEARLS,
     opts: [{c: PEARLS.replace('return pearls', 'return 0')}, {c: PEARLS.replace('hero.unlock(count_pearls())', 'hero.unlock(3)')}, {c: PEARLS}], a: 2,
     why: 'Give back the counter, not a fixed number.'},
    {lesson: 'Lesson 21', q: 'Where must the <span class="code">return</span> line go?',
     opts: ['inside the function, pushed in under def', 'at the left edge, after the function', 'on the same line as def'], a: 0,
     why: 'It belongs to the function.'},
    {lesson: 'Lesson 21', q: 'Which line stores what <span class="code">to_wall()</span> gives back?',
     opts: [{c: 'n = to_wall()'}, {c: 'to_wall() = n'}, {c: 'n == to_wall()'}], a: 0,
     why: 'Name on the left, one =, the call on the right.'},
    {lesson: 'Lesson 21', q: 'The Throne Room changes every Run. Which program wins every time?',
     lv: L_THRONE,
     opts: [{c: THRONE.replace("return hero.guard_move() == 'shield'", "return hero.guard_move() == 'sword'")}, {c: THRONE}, {c: THRONE.replace('hero.unlock(code(a, b))', 'hero.unlock(36)')}], a: 1,
     why: 'Strike when it shows its shield, and work out the code from the clues.'},
    {lesson: 'Lesson 21', q: 'What do you win in the Throne Room?',
     opts: ['the Spellbook', 'the Vault Key', 'a rope'], a: 0,
     why: 'The Spellbook is the Unit 7 prize.'},
  ],

  quiz: [
    {lesson: 'Lesson 21', q: 'A function with return...',
     opts: ['gives an answer back where it was called', 'cannot have parameters', 'runs forever'], a: 0,
     why: 'The answer takes the place of the call.'},
    {lesson: 'Lesson 21', q: 'Which function gives back double the number?',
     opts: [{c: "def double(n):\n    n * 2"}, {c: "def double(n):\n    return n * 2"}, {c: "def double(n):\nreturn n * 2"}], a: 1,
     why: 'return, pushed in under def.'},
    {lesson: 'Lesson 21', q: 'The vault code is double the clue. Which program wins every time?',
     lv: L_DOUBLE,
     opts: [{c: DOUBLE.replace('return n * 2', 'return n + 2')}, {c: DOUBLE.replace('hero.unlock(double(n))', 'hero.unlock(6)')}, {c: DOUBLE}], a: 2,
     why: 'Double is * 2, and the clue changes every Run.'},
    {lesson: 'Lesson 21', q: 'The two-digit code machine. Which program wins every time?',
     lv: L_CODE,
     opts: [{c: CODE}, {c: CODE.replace('return a * 10 + b', 'return a * 10')}, {c: CODE.replace('return a * 10 + b', 'a * 10 + b')}], a: 0,
     why: 'Tens from a, ones from b, and return the answer.'},
    {lesson: 'Lesson 21', q: 'What does <span class="code">code(7, 1)</span> give back?',
     opts: ['8', '71', '17'], a: 1,
     why: '7 * 10 + 1 = 71.'},
    {lesson: 'Lesson 21', q: 'Pits and spikes move. Which program wins every time?',
     lv: L_DANGER,
     opts: [{c: DANGER.replace("hero.ahead() == 'pit' or ", '')}, {c: DANGER}, {c: DANGER.replace('if danger():', 'if not danger():')}], a: 1,
     why: 'Jump when danger() gives back True.'},
    {lesson: 'Lesson 21', q: 'What does danger() give back when a pit is ahead?',
     opts: ['True', 'False', 'pit'], a: 0,
     why: "hero.ahead() == 'pit' is True, and or needs only one True side."},
    {lesson: 'Lesson 21', q: 'The wall moves every Run. Which program wins every time?',
     lv: L_WALL,
     opts: [{c: WALL.replace('return steps', 'return 0')}, {c: WALL.replace('n = to_wall()', 'to_wall()\nn = 4')}, {c: WALL}], a: 2,
     why: 'Give back the counted steps and use them to run back.'},
    {lesson: 'Lesson 21', q: 'Two broken bridges. Which program wins every time?',
     lv: L_BRIDGE,
     opts: [{c: BRIDGE}, {c: BRIDGE.replace('return gap', 'return 2')}, {c: BRIDGE.replace('    hero.build(gap)\n', '')}], a: 0,
     why: 'Build the gap and give it back.'},
    {lesson: 'Lesson 21', kind: 'num', q: 'How many times does the explorer <b>take</b> a pearl here?',
     lv: one({...L_PEARLS, ...L_PEARLS.variants[1]}), code: PEARLS, sol: PEARLS, check: 'take', a: 4,
     why: 'Four pearls on this path.'},
    {lesson: 'Lesson 21', q: 'Build as wide as the bigger clue. Which program wins every time?',
     lv: L_BIG,
     opts: [{c: BIG.replace('if a > b:', 'if a < b:')}, {c: BIG}, {c: BIG.replace('gap = bigger(a, b)', 'gap = b')}], a: 1,
     why: 'Give back a only when a is bigger.'},
    {lesson: 'Lesson 21', q: 'Hit the guard with the clue plus 1. Which program wins every time?',
     lv: L_POWER,
     opts: [{c: POWER}, {c: POWER.replace('return n + 1', 'return n')}, {c: POWER.replace('sword.attack(power(n))', 'sword.attack(3)')}], a: 0,
     why: 'power(n) gives back n + 1.'},
    {lesson: 'Lesson 21', q: 'Count the pearls. Which program wins every time?',
     lv: L_PEARLS,
     opts: [{c: PEARLS.replace("            pearls += 1\n", '')}, {c: PEARLS}, {c: PEARLS.replace('    return pearls', '        return pearls')}], a: 1,
     why: 'Add 1 for each pearl, and return after the loop ends.'},
    {lesson: 'Lesson 21', q: 'A function has no return line. What does it give back?',
     opts: ['nothing (None)', '0 every time', 'the last number it used'], a: 0,
     why: 'Python gives back None.'},
    {lesson: 'Lesson 21', q: 'In <span class="code">def code(a, b):</span>, what are a and b?',
     opts: ['parameters', 'return values', 'loops'], a: 0,
     why: 'Names in ( ) after def are parameters.'},
    {lesson: 'Lesson 21', q: 'Which line uses a True/False function the right way?',
     opts: [{c: 'if danger():'}, {c: 'if danger:'}, {c: 'danger() if:'}], a: 0,
     why: 'Call it with ( ) after if.'},
    {lesson: 'Lesson 21', q: 'The Throne Room changes every Run. Which program wins every time?',
     lv: L_THRONE,
     opts: [{c: THRONE.replace('if safe_to_strike():', 'if not safe_to_strike():')}, {c: THRONE.replace('return a * 10 + b', 'return a + b')}, {c: THRONE}], a: 2,
     why: 'Strike when it is safe, and the code is a * 10 + b.'},
    {lesson: 'Lesson 21', q: 'Why use a function with return instead of writing the math every time?',
     opts: ['you write it once and reuse it, and the name says what it does', 'it makes the program longer', 'Python needs it for every number'], a: 0,
     why: 'Functions let you reuse code and give it a clear name.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "What does <code>return</code> do in a function? How is it different from just doing actions in the function?", "frame": "return ____. It is different from actions because ____.", "points": [ "Explains that return sends a value (an answer) back to the place that called the function", "Explains that the value can be stored in a variable or used in the program", "Explains the difference: actions make the explorer do something, return gives back information (and return ends the function)" ], "sample": "return sends an answer back to the line that called the function. For example, n = count() stores the answer in n, and the program can use it later. Actions like hero.run() make the explorer move, but return gives back information, and the function stops when it returns." }, 
 {"q": "Explain what happens in <code>hero.unlock(double(n))</code> when <code>double</code> is <code>def double(x):</code> with <code>return x * 2</code> pushed in, and n is 4.", "frame": "First Python calls ____. The function returns ____. Then hero.unlock gets ____.", "points": [ "Says Python first calls double with n, so x is 4", "Says the function returns 8 (4 * 2)", "Explains that Python puts the returned answer in place of the call, so hero.unlock(8) runs" ], "sample": "First Python calls double(n), so x is 4. The function multiplies 4 by 2 and returns 8. Python puts the answer 8 where the call was, so the line becomes hero.unlock(8) and the explorer unlocks with 8." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
