// Python Quest Lesson 10 review (Lesson 10 Look before you leap + Lesson 11 Decision practice): study guide content and quiz questions.
// Same format as lesson-1/data.js. lv.variants = other versions of the temple (like the game: a program must win on every version,
// the picture shows the first). Number questions: check 'jump' / 'climb' / 'take' means the answer is how many times that happens
// when the program runs. tools/review/pycheck.js 4 runs all of them in the game.
(function(){
const PITS = "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        hero.run(1)";
const WALLS = "for i in range(20):\n    if hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)";
const PITWALL = "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)";
const GEMS = "for i in range(20):\n    if hero.here() == 'gem':\n        hero.take()\n    hero.run(1)";
const ANY = "for i in range(20):\n    if hero.here() != 'floor':\n        hero.take()\n    hero.run(1)";
const SPIKES = "for i in range(20):\n    if hero.ahead() == 'pit' or hero.ahead() == 'spikes':\n        hero.jump()\n    else:\n        hero.run(1)";
const GUARDS = "for i in range(20):\n    if hero.ahead() == 'guard':\n        sword.attack(2)\n    else:\n        hero.run(1)";
const SWORDG = "for i in range(20):\n    if hero.here() == 'sword':\n        hero.take()\n    if hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)";
const MINE = "for i in range(20):\n    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    elif hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)";
const ROPE = "for i in range(20):\n    if hero.here() == 'rope':\n        hero.take()\n    if hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)";
const CRYSTAL = "for i in range(20):\n    if hero.here() == 'gem':\n        hero.take()\n    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    else:\n        hero.run(1)";
const LAVA = "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.climb()\n    elif hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)";
const E = '............', E13 = '.............', E14 = '..............';

const REVIEW = {
  unit: 'p4', guideId: 104, quizId: 204, course: 'python',
  name: 'Python Lesson 10 review', short: 'Lesson 10', title: 'Look before you leap', lessons: ['Lesson 10', 'Lesson 11'],

  recap: [
    {tag: 'L10', color: '#2F6FDE', title: 'Look, then decide', idea: '<b>hero.ahead()</b> says what is in front of you. <b>if</b> runs its lines only when the <b>condition</b> is <b>True</b>; <b>else</b> runs when it is <b>False</b>.', code: "if hero.ahead() == 'pit':\n    hero.jump()\nelse:\n    hero.run(1)"},
    {tag: 'L10', color: '#2F6FDE', title: 'More than two choices', idea: '<b>elif</b> checks a second thing when the if was False. <b>or</b> joins two checks: True if either one is True.', code: "if hero.ahead() == 'pit':\n    hero.jump()\nelif hero.ahead() == 'wall':\n    hero.climb()\nelse:\n    hero.run(1)"},
    {tag: 'L11', color: '#2459B8', title: 'Decision practice', idea: 'The temple <b>changes</b> every Run, so counting squares fails. <b>hero.here()</b> says what you stand on, and <b>!=</b> means "is not".', code: "if hero.here() != 'floor':\n    hero.take()\nhero.run(1)"},
  ],

  commands: [
    ['hero.ahead()', 'Says what is in the square in front: \'pit\', \'wall\', \'spikes\', \'guard\', \'guardian\', \'cracked\', \'floor\' ...'],
    ['hero.here()', 'Says what you are standing on: \'gem\', \'key\', \'sword\', \'rope\', \'potion\' or \'floor\'.'],
    ["if hero.ahead() == 'pit':", 'Do the lines pushed in under it only when the check is True.'],
    ["elif hero.ahead() == 'wall':", 'else if: checked only when the checks above were False.'],
    ['else:', 'Do the lines under it when every check above was False.'],
    ["hero.ahead() == 'pit' or hero.ahead() == 'spikes'", 'True when either check is True.'],
    ["hero.here() != 'floor'", '!= means "is not": True when you stand on something.'],
  ],

  vocab: [
    ['if', 'run the lines under it only when the condition is True', 'si', '❓ ➜ ✅'],
    ['else', 'run these lines when the if was False', 'si no', '❌ ➜ 🔀'],
    ['elif', 'else if: check another condition when the one above was False', 'si no, si', '❌ ➜ ❓'],
    ['condition', 'a check that is either True or False', 'condición', '✅ / ❌'],
    ['True', 'yes: the check is right', 'verdadero', '✅'],
    ['False', 'no: the check is not right', 'falso', '❌'],
    ['==', 'is equal to (two = signs to check)', 'es igual a', "== 'pit'"],
    ['!=', 'is not equal to', 'no es igual a', "!= 'floor'"],
    ['or', 'joins two checks: True if either one is True', 'o', '🕳️ or ⚠️'],
    ['hero.ahead()', 'says what is in the square in front of you', 'mirar adelante', '👀 ➜'],
    ['hero.here()', 'says what you are standing on', 'aquí', '👇 💎'],
    ['decision', 'a choice the program makes with if, elif and else', 'decisión', '🔀'],
  ],

  ideas: [
    {title: 'Look, then decide',
     text: 'The pits are not evenly spaced, so a plain loop can\'t solve it. Each step, look with <b>hero.ahead()</b>: <b>if</b> a pit, jump, <b>else</b> run 1.',
     lv: {theme: 'river', map: [E, E, 'S.........D.', '##.###.#.###']}, code: PITS, note: 'range(20) is fine: the program stops as soon as the explorer reaches the door.'},
    {title: 'An if without an else',
     text: '<b>hero.here()</b> says what is under your feet. Take a gem only when you stand on one, then run 1 every time.',
     lv: {map: [E, E, 'S.*..**.*.D.', '############']}, code: GEMS, note: 'hero.run(1) is not pushed in under the if, so it runs every time.'},
    {title: 'Three choices with elif',
     text: '<b>elif</b> means "else if". Python checks from the top and does the <b>first</b> one that is True.',
     lv: {map: [E13, E13, 'S..#...#...D.', '#####.###.###']}, code: PITWALL, note: 'pit: jump. wall: climb. Anything else: run 1.'},
    {title: 'Two checks with or',
     text: 'Spikes and pits both need a jump. <b>or</b> joins the two checks into one if.',
     lv: {theme: 'river', map: [E, E, 'S..^....^.D.', '#####.######']}, code: SPIKES, note: 'Write the whole check on both sides of or: hero.ahead() == \'spikes\', not just \'spikes\'.'},
    {title: 'Guard or guardian?',
     text: 'A temple guard needs <b>sword.attack(2)</b>; a stone guardian needs <b>hero.attack()</b>. Look first, then pick the right move.',
     lv: {gadgets: true, bag: ['sword'], hp: 1, foes: [{hp: 2, power: 0}, {hp: 2, power: 0}], map: [E, E, 'S..W.G..W.D.', '############']}, code: "for i in range(20):\n    if hero.ahead() == 'guard':\n        sword.attack(2)\n    elif hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)", note: 'hero.ahead() says \'guard\' for a temple guard and \'guardian\' for a stone guardian.'},
    {title: 'One program for every temple',
     text: 'In Lesson 11 the temple <b>changes</b> every Run. <b>!=</b> means "is not": take anything you stand on.',
     lv: {gadgets: true, bag: [], map: [E, E, 'S.*..k.|*.D.', '############'], variants: [[E, E, 'Sk*...|..*D.', '############']]}, code: ANY, note: 'Keys and gems move around, but this program looks every step, so it wins on every version.'},
  ],

  fillBank: ['if', 'else', 'elif', 'True', 'False', 'ahead', 'here', '==', 'or', 'pit', 'wall', 'changes'],
  fill: [
    {s: 'hero.____() tells what is in front of you, and hero.____() tells what you stand on.', a: ['ahead', 'here']},
    {s: 'When a pit is in front, hero.ahead() == \'pit\' is ____. When the path is clear, it is ____.', a: ['True', 'False']},
    {s: 'To check a second thing I use ____. For everything else I use ____.', a: ['elif', 'else']},
    {s: 'The line if hero.ahead() ____ \'pit\': checks if a ____ is in front.', a: ['==', 'pit']},
  ],

  quizVocab: [
    {m: 'a check that is either True or False', opts: ['condition', 'decision', 'else'], a: 0},
    {m: 'else if: check another condition when the one above was False', opts: ['or', 'elif', '!='], a: 1},
    {m: 'says what you are standing on', opts: ['hero.ahead()', 'if', 'hero.here()'], a: 2},
    {m: 'is not equal to', opts: ['!=', '==', 'False'], a: 0},
    {m: 'joins two checks: True if either one is True', opts: ['else', 'or', 'True'], a: 1},
    {m: 'run these lines when the if was False', opts: ['condition', 'hero.here()', 'else'], a: 2},
    {m: 'says what is in the square in front of you', opts: ['hero.ahead()', 'elif', 'decision'], a: 0},
    {m: 'a choice the program makes with if, elif and else', opts: ['==', 'decision', 'True'], a: 1},
  ],
  quizFill: [
    {s: 'I can join two checks with ____. hero.ahead() says \'____\' when a stone block is in front.', a: ['or', 'wall']},
    {s: 'The temple ____ every Run, so I let the explorer look with an ____ instead of counting squares.', a: ['changes', 'if']},
    {s: 'When the if is ____, Python runs the lines under ____.', a: ['False', 'else']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['Look first: hero.ahead() for what is in front, hero.here() for what you stand on.', 'Use == to check (two = signs) and != for "is not". End every if, elif and else line with a colon.', 'Push the lines in under if, elif and else. A line that is not pushed in runs every time.', 'Python checks if, then each elif, from the top, and does only the first one that is True.', 'If the temple changes every Run, don\'t count squares: put the checks in a loop like for i in range(20).'],

  samples: [
    {lesson: 'Lesson 10', q: 'What does <span class="code">hero.ahead()</span> tell you?',
     opts: ['what is in the square in front of you', 'what you are standing on', 'how many hearts you have'], a: 0,
     why: 'hero.ahead() looks one square ahead. hero.here() tells what you stand on.'},
    {lesson: 'Lesson 10', q: 'The pits move every time you press Run (the picture shows one version). Which program wins every time?',
     lv: {theme: 'river', map: [E, E, 'S.........D.', '##.###.#.###'], variants: [[E, E, 'S.........D.', '###.#.##.###']]},
     opts: [{c: PITS}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.run(1)\n    else:\n        hero.jump()"}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()"}], a: 0,
     why: 'If a pit is ahead, jump; else run 1. Swapping them runs into the pit, and with no else the explorer never moves on clear floor.'},
    {lesson: 'Lesson 10', kind: 'num', q: 'How many times does the explorer <b>jump</b> when this program runs?',
     lv: {theme: 'river', map: [E, E, 'S.........D.', '##.###.#.###']}, code: PITS, sol: PITS, check: 'jump', a: 3,
     why: 'It jumps only when a pit is ahead. There are 3 pits, so 3 jumps.'},
    {lesson: 'Lesson 10', q: 'Which one checks the square you are <b>standing on</b>?',
     opts: [{c: 'hero.here()'}, {c: 'hero.ahead()'}, {c: 'hero.take()'}], a: 0,
     why: 'hero.here() says what is under your feet. hero.take() picks it up, but it does not check anything.'},
    {lesson: 'Lesson 10', q: 'Take every gem, then go through the door. Which program wins?',
     lv: {map: [E, E, 'S.*..**.*.D.', '############']},
     opts: [{c: "for i in range(20):\n    if hero.ahead() == 'gem':\n        hero.take()\n    hero.run(1)"}, {c: GEMS}, {c: "for i in range(20):\n    if hero.here() == 'gem':\n        hero.take()\n        hero.run(1)"}], a: 1,
     why: 'Check here() (under your feet), then run 1 every time. ahead() takes from the wrong square, and pushing run in under the if means the explorer only moves on a gem.'},
    {lesson: 'Lesson 10', q: 'What does <span class="code">elif</span> do?',
     opts: ['checks another condition, only when the checks above were False', 'runs every time, no matter what', 'stops the loop'], a: 0,
     why: 'elif = else if. Python only gets to it when the if above was False.'},
    {lesson: 'Lesson 10', q: 'There are pits AND walls. Which program wins?',
     lv: {map: [E13, E13, 'S..#...#...D.', '#####.###.###']},
     opts: [{c: PITS}, {c: PITWALL}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.jump()\n    else:\n        hero.run(1)"}], a: 1,
     why: 'Three choices: pit jump, wall climb, else run. Without the wall check you bump into the wall, and you can\'t jump over a wall.'},
    {lesson: 'Lesson 10', q: 'Which line is written correctly?',
     opts: [{c: "if hero.ahead() == 'pit':"}, {c: "if hero.ahead() = 'pit':"}, {c: "if hero.ahead() == 'pit'"}], a: 0,
     why: 'Checking uses two = signs, and an if line ends with a colon.'},
    {lesson: 'Lesson 10', q: 'Each guard has 2 hit points. Which program wins?',
     lv: {hp: 2, map: [E, E, 'S..W.W...WD.', '############']},
     opts: [{c: "for i in range(20):\n    if hero.ahead() == 'guard':\n        sword.attack(3)\n    else:\n        hero.run(1)"}, {c: "for i in range(20):\n    if hero.ahead() == 'guardian':\n        sword.attack(2)\n    else:\n        hero.run(1)"}, {c: GUARDS}], a: 2,
     why: 'hero.ahead() says \'guard\' for a temple guard; match its 2 hit points. 3 swings is too many, and \'guardian\' is the stone statue, so that check is never True here.'},
    {lesson: 'Lesson 10', q: 'Spikes and a pit. Which program wins?',
     lv: {theme: 'river', map: [E, E, 'S..^....^.D.', '#####.######']},
     opts: [{c: PITS}, {c: SPIKES}, {c: "for i in range(20):\n    if hero.ahead() == 'spikes':\n        hero.jump()\n    else:\n        hero.run(1)"}], a: 1,
     why: 'Both need a jump, so join the checks with or. Checking only one of them runs you into the other.'},
    {lesson: 'Lesson 10', q: 'Why is <span class="code">for i in range(20):</span> fine even when the door is only 10 steps away?',
     opts: ['the program stops as soon as the explorer reaches the door', 'Python skips the extra rounds at the start', 'range(20) always means 10'], a: 0,
     why: 'Reaching the door ends the run, so extra rounds never happen.'},
    {lesson: 'Lesson 11', q: 'Keys and gems move every time you press Run. A gate needs the key. Which program wins every time?',
     lv: {gadgets: true, bag: [], map: [E, E, 'S.*..k.|*.D.', '############'], variants: [[E, E, 'Sk*...|..*D.', '############']]},
     opts: [{c: GEMS}, {c: 'hero.run(2)\nhero.take()\nhero.run(3)\nhero.take()\nhero.run(3)\nhero.take()\nhero.run(2)'}, {c: ANY}], a: 2,
     why: 'Take anything that is not floor. Only taking gems leaves the key, and counting squares works on one version but not the other.'},
    {lesson: 'Lesson 11', q: 'The sword and the guardians move every Run. You start with no sword. Which program wins every time?',
     lv: {gadgets: true, bag: [], hp: 1, map: [E, E, 'S.w..G...GD.', '############'], variants: [[E, E, 'Sw.G..G...D.', '############']]},
     opts: [{c: SWORDG}, {c: "for i in range(20):\n    if hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)"}, {c: "for i in range(20):\n    if hero.ahead() == 'sword':\n        hero.take()\n    if hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)"}], a: 0,
     why: 'Two ifs: take the sword when you stand on it, then attack guardians. Without taking it there is no sword, and checking ahead() for the sword never picks it up.'},
    {lesson: 'Lesson 11', q: 'Mine cracked blocks, climb solid ones. Which program wins?',
     lv: {gadgets: true, bag: ['pickaxe'], map: [E, '...#.....#..', 'S..%..#..%D.', '############']},
     opts: [{c: "for i in range(20):\n    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    else:\n        hero.run(1)"}, {c: MINE}, {c: "for i in range(20):\n    if hero.ahead() == 'cracked':\n        hero.climb()\n    elif hero.ahead() == 'wall':\n        pickaxe.mine()\n    else:\n        hero.run(1)"}], a: 1,
     why: 'cracked: mine. wall: climb. else: run. Without the wall check you bump into it, and swapping the moves tries to climb a block that is too high.'},
    {lesson: 'Lesson 11', q: '<span class="code">hero.ahead()</span> says <span class="code">\'guardian\'</span>. Which line beats it?',
     opts: [{c: 'hero.attack()'}, {c: 'pickaxe.mine()'}, {c: 'hero.jump()'}], a: 0,
     why: 'A stone guardian takes hero.attack(). A temple guard (\'guard\') takes sword.attack( ).'},
    {lesson: 'Lesson 11', q: 'Two tall walls, and the rope is on the path. Which program wins?',
     lv: {gadgets: true, bag: [], map: [E14, '......#....#..', 'S.r...#....#D.', '##############']},
     opts: [{c: WALLS}, {c: "for i in range(20):\n    if hero.ahead() == 'rope':\n        hero.take()\n    if hero.ahead() == 'wall':\n        hero.climb()\n    else:\n        hero.run(1)"}, {c: ROPE}], a: 2,
     why: 'Take the rope when you stand on it; with the rope, climb goes 2 up. Without it the walls are too high, and checking ahead() for the rope never picks it up.'},
    {lesson: 'Lesson 11', kind: 'num', q: 'How many times does <span class="code">hero.take()</span> run in this crystal mine?',
     lv: {gadgets: true, bag: ['pickaxe'], theme: 'lava', map: [E, '..#...#.....', 'S.%*..%.*.D.', '############']}, code: CRYSTAL, sol: CRYSTAL, check: 'take', a: 2,
     why: 'hero.take() is under if hero.here() == \'gem\', so it runs only on the 2 crystals.'},
  ],

  quiz: [
    {lesson: 'Lesson 10', q: 'What does <span class="code">hero.here()</span> tell you?',
     opts: ['what is in front of you', 'what you are standing on', 'which way you face'], a: 1,
     why: 'hero.here() checks under your feet: \'gem\', \'key\', \'floor\' ...'},
    {lesson: 'Lesson 10', q: 'The pits move every time you press Run (the picture shows one version). Which program wins every time?',
     lv: {theme: 'river', map: [E13, E13, 'S..........D.', '###.#.###.###'], variants: [[E13, E13, 'S..........D.', '##.###.#.####']]},
     opts: [{c: 'hero.run(2)\nhero.jump()\nhero.jump()\nhero.run(2)\nhero.jump()\nhero.run(1)'}, {c: PITS}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    hero.run(1)"}], a: 1,
     why: 'Look every step: pit jump, else run 1. Counting works on one version only, and without else the explorer runs right after a jump and can land in the next pit.'},
    {lesson: 'Lesson 10', kind: 'num', q: 'How many times does the explorer <b>jump</b> when this program runs?',
     lv: {theme: 'river', map: [E14, E14, 'S...........D.', '##.##.#.##.###']}, code: PITS, sol: PITS, check: 'jump', a: 4,
     why: 'One jump for each pit: 4 pits, 4 jumps.'},
    {lesson: 'Lesson 10', q: 'The check after <span class="code">if</span> is False and there is an <span class="code">else</span>. What happens?',
     opts: ['Python runs the lines under else', 'Python runs the lines under if anyway', 'the program stops'], a: 0,
     why: 'if True: the if lines run. If False: the else lines run. Never both.'},
    {lesson: 'Lesson 10', q: 'Take every gem, then go through the door. Which program wins?',
     lv: {map: [E13, E13, 'S.**..*..*.D.', '#############']},
     opts: [{c: "for i in range(20):\n    if hero.here() == 'gem':\n        hero.take()\n        hero.run(1)"}, {c: "for i in range(20):\n    if hero.ahead() == 'gem':\n        hero.take()\n    hero.run(1)"}, {c: GEMS}], a: 2,
     why: 'Check here(), and keep hero.run(1) out of the if so it runs every time.'},
    {lesson: 'Lesson 10', q: 'Stone blocks pop up in odd places. Which program wins?',
     lv: {map: [E, E, 'S..#.#...#D.', '############']},
     opts: [{c: WALLS}, {c: "for i in range(20):\n    if hero.ahead() == 'wall':\n        hero.run(1)\n    else:\n        hero.climb()"}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.climb()\n    else:\n        hero.run(1)"}], a: 0,
     why: 'hero.ahead() says \'wall\' for a block: climb it, else run. Swapping them tries to climb where there is no block, and checking for a pit runs into the wall.'},
    {lesson: 'Lesson 10', q: 'A program has an if and two elifs. More than one check is True. What does Python do?',
     opts: ['runs every part that is True', 'runs only the first part that is True', 'runs only the last part'], a: 1,
     why: 'Python checks from the top and does only the first True one, then skips the rest.'},
    {lesson: 'Lesson 10', q: 'Pits and walls again. Which program wins?',
     lv: {map: [E14, E14, 'S.#...#....#D.', '####.###.#####']},
     opts: [{c: PITS}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.jump()\n    else:\n        hero.run(1)"}, {c: PITWALL}], a: 2,
     why: 'pit jump, wall climb, else run. You can\'t jump over a wall, and without a wall check you bump into it.'},
    {lesson: 'Lesson 10', kind: 'num', q: 'How many times does the explorer <b>climb</b> when this program runs?',
     lv: {map: [E14, E14, 'S..#...#.#..D.', '##############']}, code: WALLS, sol: WALLS, check: 'climb', a: 3,
     why: 'It climbs only when a wall is ahead: 3 walls, 3 climbs.'},
    {lesson: 'Lesson 10', q: 'Each guard has 2 hit points. Which program wins?',
     lv: {hp: 2, map: [E, E, 'S.W...W.W.D.', '############']},
     opts: [{c: GUARDS}, {c: "for i in range(20):\n    if hero.ahead() == 'guard':\n        hero.run(1)\n    else:\n        sword.attack(2)"}, {c: "for i in range(20):\n    if hero.ahead() == 'guard':\n        sword.attack(3)\n    else:\n        hero.run(1)"}], a: 0,
     why: 'Attack only when a guard is ahead, with 2 swings for 2 hit points. Swapping them swings at empty air and never moves, and 3 swings is too many.'},
    {lesson: 'Lesson 10', q: 'Spikes and pits. Which program wins?',
     lv: {theme: 'river', map: [E13, E13, 'S.^...^....D.', '####.###.####']},
     opts: [{c: SPIKES}, {c: "for i in range(20):\n    if hero.ahead() == 'spikes':\n        hero.jump()\n    else:\n        hero.run(1)"}, {c: "for i in range(20):\n    if hero.ahead() == 'pit' or 'spikes':\n        hero.jump()\n    else:\n        hero.run(1)"}], a: 0,
     why: 'Write the whole check on both sides of or. or \'spikes\' alone is always True, so that explorer jumps every step and lands on the spikes.'},
    {lesson: 'Lesson 10', q: 'Which line correctly checks for a wall?',
     opts: [{c: "elif hero.ahead() == 'wall':"}, {c: "elif hero.ahead() == wall:"}, {c: "else hero.ahead() == 'wall':"}], a: 0,
     why: 'The word goes in quotes, and a check uses elif (else never has a check).'},
    {lesson: 'Lesson 11', q: 'Keys and gems move every Run. The gate needs the key. Which program wins every time?',
     lv: {gadgets: true, bag: [], map: [E13, E13, 'S.k.|.*.*..D.', '#############'], variants: [[E13, E13, 'Sk.*..|.*..D.', '#############']]},
     opts: [{c: GEMS}, {c: 'hero.run(2)\nhero.take()\nhero.run(4)\nhero.take()\nhero.run(2)\nhero.take()\nhero.run(3)'}, {c: ANY}], a: 2,
     why: 'Take anything that is not floor. Gems only leaves the key behind, and counting works on one version only.'},
    {lesson: 'Lesson 11', q: 'The sword and the guardians move every Run. You start with no sword. Which program wins every time?',
     lv: {gadgets: true, bag: [], hp: 1, map: [E, E, 'Sw..G..G..D.', '############'], variants: [[E, E, 'S...w.G.G.D.', '############']]},
     opts: [{c: "for i in range(20):\n    if hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)"}, {c: SWORDG}, {c: "for i in range(20):\n    if hero.ahead() == 'sword':\n        hero.take()\n    if hero.ahead() == 'guardian':\n        hero.attack()\n    else:\n        hero.run(1)"}], a: 1,
     why: 'Take the sword when you stand on it (here), then attack guardians. The others never pick up the sword.'},
    {lesson: 'Lesson 11', q: 'Mine cracked blocks, climb solid ones. Which program wins?',
     lv: {gadgets: true, bag: ['pickaxe'], map: [E13, '..#......#...', 'S.%..#...%.D.', '#############']},
     opts: [{c: MINE}, {c: "for i in range(20):\n    if hero.ahead() == 'cracked':\n        hero.climb()\n    elif hero.ahead() == 'wall':\n        pickaxe.mine()\n    else:\n        hero.run(1)"}, {c: WALLS}], a: 0,
     why: 'cracked: mine, wall: climb, else: run. The cracked blocks are too high to climb.'},
    {lesson: 'Lesson 11', kind: 'num', q: 'How many times does <span class="code">hero.take()</span> run?',
     lv: {gadgets: true, bag: [], map: [E, E, 'S.*.k.|*.*D.', '############']}, code: ANY, sol: ANY, check: 'take', a: 4,
     why: 'It takes on every square that is not floor: 3 gems and 1 key.'},
    {lesson: 'Lesson 11', q: 'Lava pits, a wall and stone guardians. Which program wins?',
     lv: {gadgets: true, bag: ['sword'], theme: 'lava', hp: 1, map: [E14, E14, 'S..G..#...G.D.', '####.###.#####']},
     opts: [{c: PITWALL}, {c: "for i in range(20):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    elif hero.ahead() == 'wall':\n        hero.climb()\n    elif hero.ahead() == 'guardian':\n        sword.attack(2)\n    else:\n        hero.run(1)"}, {c: LAVA}], a: 2,
     why: 'One loop, four choices. Without the guardian check you bump into it, and 2 sword swings is too many for a guardian with 1 strength.'},
    {lesson: 'Lesson 11', q: 'Why does a program that counts squares fail in Lesson 11?',
     opts: ['the temple changes every Run, so the counts are wrong on the other versions', 'Python can\'t count past 10', 'hero.run( ) only works inside an if'], a: 0,
     why: 'Each version puts things in new places. Looking with ahead() and here() works on all of them.'},
  ],
  quizVariants: {
    8: [
      {lesson: 'Lesson 10', kind: 'num', q: 'How many times does the explorer <b>climb</b> when this program runs?',
       lv: {map: [E14, E14, 'S....#...#..D.', '##############']}, code: WALLS, sol: WALLS, check: 'climb', a: 2, why: 'It climbs only when a wall is ahead: 2 walls, 2 climbs.'},
      {lesson: 'Lesson 10', kind: 'num', q: 'How many times does the explorer <b>climb</b> when this program runs?',
       lv: {map: [E14, E14, 'S.#..#.#..#.D.', '##############']}, code: WALLS, sol: WALLS, check: 'climb', a: 4, why: 'It climbs only when a wall is ahead: 4 walls, 4 climbs.'},
    ],
    15: [
      {lesson: 'Lesson 11', kind: 'num', q: 'How many times does <span class="code">hero.take()</span> run?',
       lv: {gadgets: true, bag: [], map: [E, E, 'S..k.|.*..D.', '############']}, code: ANY, sol: ANY, check: 'take', a: 2, why: 'It takes on every square that is not floor: 1 key and 1 gem.'},
      {lesson: 'Lesson 11', kind: 'num', q: 'How many times does <span class="code">hero.take()</span> run?',
       lv: {gadgets: true, bag: [], map: [E, E, 'S*k.*|*.*.D.', '############']}, code: ANY, sol: ANY, check: 'take', a: 5, why: 'It takes on every square that is not floor: 4 gems and 1 key.'},
    ],
  },
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "Explain how <b>if / elif / else</b> helps the explorer choose what to do. Use a pit and a wall as your example.", "frame": "if checks ____. elif checks ____. else ____. For a pit, the explorer ____; for a wall, ____.", "points": [ "Explains that if checks the first condition and runs its lines when it is true", "Explains that elif checks another condition only when the first was false, and else runs when none were true", "Uses the example: pit ahead means jump, wall ahead means climb, otherwise run" ], "sample": "The if checks the first question, like if hero.ahead() == 'pit', and the explorer jumps. If that is false, elif checks the next question, like a wall, and the explorer climbs. If nothing matched, else runs, so the explorer just runs one step. Only one of the three choices runs each time." }, 
 {"q": "Why do we use <b>==</b> (two equal signs) in <code>if hero.ahead() == 'pit':</code> and not one equal sign?", "frame": "Two equal signs mean ____. One equal sign means ____.", "points": [ "Explains that == compares two things (asks if they are the same)", "Explains that one = stores (sets) a value in a variable, which is different", "Says the comparison gives True or False, which the if uses to decide" ], "sample": "Two equal signs (==) ask a question: is what is ahead the same as 'pit'? The answer is True or False, and the if uses it to decide. One equal sign (=) does something else: it stores a value in a variable, so it cannot be used to compare." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
