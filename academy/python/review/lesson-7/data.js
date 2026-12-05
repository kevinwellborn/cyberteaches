// Python Quest Unit 3 review (Lesson 7 Look first + Lesson 8 Many ifs + Lesson 9 Duel practice): study guide content and quiz questions.
// Same format as lesson-6/data.js. tools/review/pycheck.js 7 runs every program question in the game.
(function(){
const GEM = "for i in range(7):\n    hero.run(1)\n    if hero.here() == 'gem':\n        hero.take()\nhero.run(1)";
const PIT = "for i in range(9):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    hero.run(1)";
const WALL = "for i in range(9):\n    if hero.ahead() == 'wall':\n        hero.climb()\n    hero.run(1)";
const DUEL = "hero.run(1)\nfor i in range(3):\n    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    sword.attack(1)\nhero.run(4)";
const DUEL2 = "hero.run(1)\nfor i in range(3):\n    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    if hero.guard_move() == 'shield':\n        sword.attack(1)\nhero.run(4)";
const TWO = "for i in range(8):\n    if hero.here() == 'gem':\n        hero.take()\n    if hero.ahead() == 'pit':\n        hero.jump()\n    hero.run(1)";
const KEYS = "for i in range(8):\n    hero.run(1)\n    if hero.here() == 'key':\n        hero.take()\nhero.run(1)";
const MINE = "for i in range(10):\n    if hero.ahead() == 'cracked':\n        pickaxe.mine()\n    hero.run(1)";
const SPIKE = "for i in range(10):\n    if hero.ahead() == 'pit':\n        hero.jump()\n    if hero.ahead() == 'spikes':\n        hero.jump()\n    hero.run(1)";
const GEAR = "hero.run(1)\nhero.take()\nhero.run(1)\nhero.take()\nhero.run(1)\nfor i in range(3):\n    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    sword.attack(1)\nhero.run(4)";
const GEM_V = [['..........', '..........', 'S.*..*.*Dc', '##########'], ['..........', '..........', 'S*...*..Dc', '##########'], ['..........', '..........', 'S...**.*Dc', '##########']];
const PIT_V = [['............', '............', 'S.........Dc', '##.####.####'], ['............', '............', 'S.........Dc', '####.#######'], ['............', '............', 'S.........Dc', '#.###.###.##']];
const WALL_V = [['............', '............', 'S..#....#.Dc', '############'], ['............', '............', 'S.....#...Dc', '############'], ['............', '............', 'S.#..#..#.Dc', '############']];
const TWO_V = [['............', '............', 'S*.....*..Dc', '###.########'], ['............', '............', 'S.*.*.....Dc', '######.#####'], ['............', '............', 'S*.*.....*Dc', '#####.######']];
const KEY_V = [['...........', '...........', 'S.k.|.k|.Dc', '###########'], ['...........', '...........', 'Sk..|k..|Dc', '###########'], ['...........', '...........', 'S..k|..k|Dc', '###########']];
const MINE_V = [['............', '............', 'S..%...%..Dc', '############'], ['............', '............', 'S.%%......Dc', '############'], ['............', '............', 'S......%..Dc', '############']];
const SPIKE_V = [['............', '............', 'S..^......Dc', '######.#####'], ['............', '............', 'S......^..Dc', '##.#########'], ['............', '............', 'S.^...^...Dc', '#########.##']];
const vs = (V, more) => ({map: V[0], variants: V.slice(1), ...more});
const M_DUEL = ['.......', '.......', 'S.Y..Dc', '#######'];
const duel = moves => ({map: M_DUEL, hearts: 2, shield: 2, foes: [{hp: 3, power: 2, moves}]});
const DUEL_ALL = {...duel(['shield', 'sword', 'shield', 'shield']), variants: [{foes: [{hp: 3, power: 2, moves: ['sword', 'shield', 'sword', 'shield', 'sword', 'shield']}]}, {foes: [{hp: 3, power: 2, moves: ['shield', 'shield', 'sword', 'shield']}]}]};
const M_GEAR = ['.........', '.........', 'Swh.Y..Dc', '#########'];

const REVIEW = {
  unit: 'p7', guideId: 107, quizId: 207, course: 'python',
  name: 'Python Unit 3 review', short: 'Lessons 7-9', title: 'if: look first', lessons: ['Lesson 7', 'Lesson 8', 'Lesson 9'],

  recap: [
    {tag: 'L7', color: '#7C3AED', title: 'Look first', idea: '<b>if</b> asks a question (a <b>condition</b>). When it is <b>True</b>, the lines pushed in under it run. When it is <b>False</b>, Python skips them. Sensors like <b>hero.here()</b> and <b>hero.ahead()</b> give the answer.', code: "if hero.here() == 'gem':\n    hero.take()"},
    {tag: 'L8', color: '#6D28D9', title: 'Many ifs', idea: 'One loop can hold <b>many ifs</b>. Python checks each one, <b>in order</b>, every round: take a gem if there is one, jump if a pit is ahead, then run 1.', code: "for i in range(8):\n    if hero.here() == 'gem':\n        hero.take()\n    if hero.ahead() == 'pit':\n        hero.jump()\n    hero.run(1)"},
    {tag: 'L9', color: '#5B21B6', title: 'Duel practice', idea: 'A <b>duel guard</b> swings its ⚔ sword or hides behind its 🛡 shield. <b>hero.guard_move()</b> tells you which. Block when it swings, strike when it hides. Get your gear first!', code: "if hero.guard_move() == 'sword':\n    shield.defend(2)\nif hero.guard_move() == 'shield':\n    sword.attack(1)"},
  ],

  commands: [
    ["if hero.here() == 'gem':", 'Do the lines pushed in under it only when a gem is where you stand.'],
    ["if hero.ahead() == 'pit':", 'Do the lines under it only when a pit is right in front.'],
    ['hero.here()', "What you stand on: 'gem', 'key', 'sword', 'shield', 'floor'..."],
    ['hero.ahead()', "What is in front: 'pit', 'wall', 'spikes', 'cracked', 'guard', 'floor'..."],
    ['hero.guard_move()', "What the duel guard in front will do: 'sword', 'shield', or 'none'."],
    ['shield.defend(2)', 'Raise your shield to block the next strike.'],
    ['sword.attack(1)', 'Swing your sword at the guard in front.'],
  ],

  vocab: [
    ['if', 'a Python word: do the lines under it only when something is True', 'si', '❓'],
    ['condition', 'the question after if, like hero.ahead() == \'pit\'', 'condición', '¿?'],
    ['True', 'yes: the condition is right', 'verdadero', '✅'],
    ['False', 'no: the condition is not right', 'falso', '❌'],
    ['==', 'two equal signs: "is it the same as?"', 'igual a', '='],
    ['sensor', 'a command that looks and gives an answer, like hero.ahead()', 'sensor', '👀'],
    ['check', 'look to see if something is true', 'comprobar', '🔍'],
    ['decide', 'choose what to do from what you see', 'decidir', '🔀'],
    ['in order', 'one after the other, from top to bottom', 'en orden', '1️⃣2️⃣3️⃣'],
    ['indent', 'push a line in 4 spaces so it belongs to the line above', 'sangría', '␣␣␣␣'],
    ['duel guard', 'a guard that switches between sword and shield', 'guardia de duelo', '⚔🛡'],
    ['quotes', 'the marks around a word, like \'gem\'', 'comillas', "' '"],
  ],

  ideas: [
    {title: 'Look, then take',
     text: 'The gems move every Run. Each step, the explorer runs 1 and asks: <b>is a gem here?</b>',
     lv: vs(GEM_V), code: GEM, note: 'On a gem the condition is True, so hero.take() runs. On floor it is False, so it is skipped.'},
    {title: 'Look ahead',
     text: 'The pits move too. Each round: <b>if a pit is ahead, jump</b>. Then run 1.',
     lv: vs(PIT_V), code: PIT, note: 'hero.ahead() looks at the square in front, so the explorer jumps at the edge.'},
    {title: 'The duel',
     text: 'Each round the guard swings or hides. <b>If it swings, raise your shield</b>, then attack.',
     lv: DUEL_ALL, code: DUEL, note: 'After a sword swing the guard lowers its blade, so the attack after the shield always lands.'},
    {title: 'Two ifs in one loop',
     text: 'Gems <b>and</b> pits, in different places. Python checks both ifs every round.',
     lv: vs(TWO_V), code: TWO, note: 'Both ifs are pushed in under for. Their actions are pushed in again.'},
    {title: 'Both duel moves',
     text: 'Block when it swings, strike when it hides: <b>one if for each move</b>.',
     lv: DUEL_ALL, code: DUEL2, note: 'Only the if whose condition is True runs its line.'},
    {title: 'Gear first',
     text: 'No sword and no shield yet! Take both, then win the duel.',
     lv: {map: M_GEAR, gadgets: true, bag: [], hearts: 2, foes: [{hp: 3, power: 2, moves: ['sword', 'shield', 'shield', 'shield']}]}, code: GEAR, note: 'Without the shield, the guard\'s sword would hit you. Without the sword, you can\'t fight at all.'},
  ],

  fillBank: ['if', 'True', 'False', 'condition', 'sensor', 'order', 'colon', 'quotes', 'shield', 'sword', 'indent', 'loop'],
  fill: [
    {s: 'The lines under an ____ run only when the condition is ____.', a: ['if', 'True']},
    {s: 'hero.ahead() is a ____: it looks and gives an answer. The word it gives goes in ____.', a: ['sensor', 'quotes']},
    {s: 'An if line ends with a ____. Python checks many ifs in ____, from top to bottom.', a: ['colon', 'order']},
    {s: "When hero.guard_move() says 'sword', raise your ____. When it says 'shield', swing your ____.", a: ['shield', 'sword']},
  ],

  quizVocab: [
    {m: 'a Python word: do the lines under it only when something is True', opts: ['if', 'for', 'def'], a: 0},
    {m: 'the question after if', opts: ['colon', 'condition', 'sensor'], a: 1},
    {m: 'a command that looks and gives an answer', opts: ['loop', 'quotes', 'sensor'], a: 2},
    {m: 'two equal signs: "is it the same as?"', opts: ['==', '=', ':'], a: 0},
    {m: 'no: the condition is not right', opts: ['True', 'False', 'None'], a: 1},
    {m: 'one after the other, from top to bottom', opts: ['in order', 'at once', 'never'], a: 0},
    {m: 'push a line in 4 spaces so it belongs to the line above', opts: ['quote', 'call', 'indent'], a: 2},
    {m: 'a guard that switches between sword and shield', opts: ['stone guardian', 'duel guard', 'Gate Keeper'], a: 1},
  ],
  quizFill: [
    {s: 'When the condition is ____, Python skips the lines under the if and goes on. One ____ can hold many ifs.', a: ['False', 'loop']},
    {s: 'Compare a sensor with a word using two equal signs, and put the word in ____. The if line ends with a ____.', a: ['quotes', 'colon']},
    {s: "If the duel guard says 'sword', use your ____ first. Then your ____ gets through.", a: ['shield', 'sword']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['Look first: an if asks a question, then acts only when the answer is True.', 'Use two equal signs (==) and put the word in quotes: \'pit\', \'gem\', \'wall\'.', 'End the if line with a colon and push the action in 4 spaces.', 'Many ifs? Python checks them in order, every round.', 'Duel: block when it swings (\'sword\'), strike when it hides (\'shield\').'],

  samples: [
    {lesson: 'Lesson 7', q: "When do the lines under <span class=\"code\">if hero.here() == 'gem':</span> run?",
     opts: ['only when a gem is where the explorer stands', 'every time, gem or not', 'only at the end of the program'], a: 0,
     why: 'The pushed-in lines run only when the condition is True.'},
    {lesson: 'Lesson 7', q: 'Which line asks "is a pit ahead?" the right way?',
     opts: [{c: "if hero.ahead() == 'pit':"}, {c: "if hero.ahead() = 'pit':"}, {c: "if hero.ahead() == pit"}], a: 0,
     why: 'Two equal signs, the word in quotes, and a colon at the end.'},
    {lesson: 'Lesson 7', q: 'The gems move every Run. Which program wins every time?',
     lv: vs(GEM_V),
     opts: [{c: "hero.run(2)\nhero.take()\nhero.run(3)\nhero.take()\nhero.run(2)\nhero.take()\nhero.run(1)"}, {c: GEM}, {c: GEM.replace('range(7)', 'range(4)')}], a: 1,
     why: 'Counting works on one version only, and 4 rounds stop too early. Check with if on every step.'},
    {lesson: 'Lesson 7', kind: 'num', q: 'How many times does the explorer <b>take</b> a gem when this program runs on this temple?',
     lv: {map: GEM_V[0]}, code: GEM, sol: GEM, check: 'take', a: 3,
     why: 'The if is True on the 3 gem squares only.'},
    {lesson: 'Lesson 7', q: 'The pits move every Run. Which program wins every time?',
     lv: vs(PIT_V),
     opts: [{c: PIT.replace("'pit'", "'wall'")}, {c: PIT.replace("        hero.jump()\n    hero.run(1)", "        hero.jump()\n        hero.run(1)")}, {c: PIT}], a: 2,
     why: 'Check for a pit (not a wall), and keep hero.run(1) lined up with the if, so it runs every round.'},
    {lesson: 'Lesson 7', q: 'Rocks block the path in different places. Which program wins every time?',
     lv: vs(WALL_V),
     opts: [{c: WALL}, {c: WALL.replace('hero.climb()', 'hero.jump()')}, {c: WALL.replace("'wall'", "'Wall'")}], a: 0,
     why: 'Climb walls. The word must match exactly: \'Wall\' with a capital W is never the answer.'},
    {lesson: 'Lesson 7', q: "<span class=\"code\">hero.guard_move()</span> says 'sword'. What should the explorer do first?",
     opts: ['raise the shield', 'attack right away', 'turn around'], a: 0,
     why: 'The guard is swinging, so block first with shield.defend().'},
    {lesson: 'Lesson 7', q: 'Your first duel. Which program wins on every version?',
     lv: DUEL_ALL,
     opts: [{c: "hero.run(1)\nfor i in range(3):\n    sword.attack(1)\nhero.run(4)"}, {c: DUEL}, {c: DUEL.replace("'sword'", "'shield'")}], a: 1,
     why: 'Shield up only when it swings. Attacking without looking gets you hit.'},
    {lesson: 'Lesson 7', q: 'Keys lie in different places. Which program opens both gates every time?',
     lv: vs(KEY_V),
     opts: [{c: KEYS.replace("'key'", "'gem'")}, {c: KEYS.replace('range(8)', 'range(3)')}, {c: KEYS}], a: 2,
     why: 'Check for a key on every square of the path.'},
    {lesson: 'Lesson 8', q: 'A loop has two ifs. How many of them does Python check each round?',
     opts: ['both, one after the other', 'only the first one', 'only the one that is True'], a: 0,
     why: 'Python checks every if, in order. Only the True ones run their lines.'},
    {lesson: 'Lesson 8', q: 'Gems and pits move every Run. Which program wins every time?',
     lv: vs(TWO_V),
     opts: [{c: TWO}, {c: TWO.replace("    if hero.ahead() == 'pit':\n        hero.jump()\n", '')}, {c: TWO.replace("    if hero.here() == 'gem':\n        hero.take()\n", '')}], a: 0,
     why: 'You need both checks: take the gems (the door needs them all) and jump the pits.'},
    {lesson: 'Lesson 8', kind: 'num', q: 'How many times does the explorer <b>jump</b> when this program runs on this temple?',
     lv: {map: TWO_V[0]}, code: TWO, sol: TWO, check: 'jump', a: 1,
     why: 'Only one pit on this version, so the pit if is True once.'},
    {lesson: 'Lesson 8', q: 'Spikes and pits in different places. Which program wins every time?',
     lv: vs(SPIKE_V),
     opts: [{c: SPIKE.replace("    if hero.ahead() == 'spikes':\n        hero.jump()\n", '')}, {c: SPIKE}, {c: SPIKE.replace("    if hero.ahead() == 'pit':\n        hero.jump()\n", '')}], a: 1,
     why: 'Both pits and spikes need a jump, so you need an if for each.'},
    {lesson: 'Lesson 8', q: 'Two ifs for the duel. Which program wins on every version?',
     lv: DUEL_ALL,
     opts: [{c: DUEL2.replace("    if hero.guard_move() == 'shield':\n        sword.attack(1)\n", '')}, {c: DUEL2.replace("'sword':\n        shield", "'shield':\n        shield").replace("'shield':\n        sword", "'sword':\n        sword")}, {c: DUEL2}], a: 2,
     why: 'Block when it says sword, strike when it says shield. Swap them and you get hit.'},
    {lesson: 'Lesson 9', q: 'You start with no sword and no shield. Which program wins?',
     lv: {map: M_GEAR, gadgets: true, bag: [], hearts: 2, foes: [{hp: 3, power: 2, moves: ['sword', 'shield', 'shield', 'shield']}]},
     opts: [{c: GEAR.replace('hero.run(1)\nhero.take()\nhero.run(1)\nhero.take()\nhero.run(1)', 'hero.run(3)')}, {c: GEAR}, {c: GEAR.replace('hero.take()\nhero.run(1)\nhero.take()', 'hero.run(1)\nhero.take()')}], a: 1,
     why: 'Take the sword, then the shield. Without both, the duel fails.'},
    {lesson: 'Lesson 9', q: 'Cracked blocks move every Run, and you have a pickaxe. Which program wins every time?',
     lv: vs(MINE_V, {gadgets: true, bag: ['pickaxe']}),
     opts: [{c: MINE.replace("    if hero.ahead() == 'cracked':\n        pickaxe.mine()", "    pickaxe.mine()")}, {c: MINE.replace("'cracked'", "'wall'")}, {c: MINE}], a: 2,
     why: "Mine only when hero.ahead() says 'cracked'. Mining open floor does not work."},
    {lesson: 'Lesson 9', q: 'What does the fire crystal at the end of Unit 3 do in the story?',
     opts: ['it heats the forge for the Temple Blade', 'it opens the first door', 'it gives an extra heart'], a: 0,
     why: 'The Temple Blade needs a hammer, iron ore, the fire crystal and hard wood.'},
  ],

  quiz: [
    {lesson: 'Lesson 7', q: 'An if statement...',
     opts: ['repeats lines a number of times', 'runs lines only when its condition is True', 'makes a new command'], a: 1,
     why: 'if decides; for repeats; def makes a command.'},
    {lesson: 'Lesson 7', q: 'Why do these temples need if?',
     opts: ['things move every Run, so the explorer must look first', 'if makes the program longer', 'loops are not allowed'], a: 0,
     why: 'One program with if works on every version.'},
    {lesson: 'Lesson 7', q: 'Which line is written correctly?',
     opts: [{c: "if hero.here() == 'gem'"}, {c: "if hero.here() == 'gem':"}, {c: "if hero.here() = 'gem':"}], a: 1,
     why: 'Two equal signs and a colon at the end.'},
    {lesson: 'Lesson 7', q: 'The gems move every Run. Which program wins every time?',
     lv: vs(GEM_V),
     opts: [{c: GEM}, {c: GEM.replace("'gem'", "'key'")}, {c: GEM.replace('range(7)', 'range(4)')}], a: 0,
     why: 'Check for gems, on every square of the path.'},
    {lesson: 'Lesson 7', kind: 'num', q: 'How many times does the explorer <b>climb</b> when this program runs on this temple?',
     lv: {map: WALL_V[2]}, code: WALL, sol: WALL, check: 'climb', a: 3,
     why: 'Three rocks on this version, so the wall if is True 3 times.'},
    {lesson: 'Lesson 7', q: 'The pits move every Run. Which program wins every time?',
     lv: vs(PIT_V),
     opts: [{c: "hero.run(1)\nhero.jump()\nhero.run(4)\nhero.jump()\nhero.run(3)"}, {c: PIT}, {c: PIT.replace("if hero.ahead() == 'pit':", "if hero.here() == 'pit':")}], a: 1,
     why: 'Look ahead for the pit. hero.here() is what you stand on, and you can\'t stand on a pit.'},
    {lesson: 'Lesson 7', q: "The duel guard says 'shield'. What happens if you attack now?",
     opts: ['the attack gets through', 'the guard strikes you first', 'nothing can happen'], a: 0,
     why: 'It is hiding, not swinging, so your attack lands.'},
    {lesson: 'Lesson 7', q: 'A duel guard. Which program wins on every version?',
     lv: DUEL_ALL,
     opts: [{c: DUEL.replace('    if hero.guard_move() == \'sword\':\n        shield.defend(2)\n', '    shield.defend(2)\n')}, {c: DUEL.replace('range(3)', 'range(2)')}, {c: DUEL}], a: 2,
     why: 'Shield up only when it swings. Two rounds are not enough for 3 hit points.'},
    {lesson: 'Lesson 7', q: 'Cracked blocks move every Run. Which program wins every time?',
     lv: vs(MINE_V, {gadgets: true, bag: ['pickaxe']}),
     opts: [{c: MINE}, {c: MINE.replace("        pickaxe.mine()\n    hero.run(1)", "        pickaxe.mine()\n        hero.run(1)")}, {c: MINE.replace("'cracked'", "'crack'")}], a: 0,
     why: 'hero.run(1) must run every round, and the word is \'cracked\'.'},
    {lesson: 'Lesson 8', q: 'How does Python check two ifs inside one loop?',
     opts: ['both, from top to bottom, every round', 'only the first one, once', 'the last one first'], a: 0,
     why: 'Each if is checked in order every time around the loop.'},
    {lesson: 'Lesson 8', q: 'Gems and pits move every Run. Which program wins every time?',
     lv: vs(TWO_V),
     opts: [{c: TWO.replace('range(8)', 'range(5)')}, {c: TWO.replace("'gem'", "'pit'")}, {c: TWO}], a: 2,
     why: 'Enough rounds for the whole path, and the right word in each if.'},
    {lesson: 'Lesson 8', kind: 'num', q: 'How many times does the explorer <b>take</b> a gem when this program runs on this temple?',
     lv: {map: TWO_V[2]}, code: TWO, sol: TWO, check: 'take', a: 3,
     why: 'Three gems on this version.'},
    {lesson: 'Lesson 8', q: 'Spikes and pits in different places. Which program wins every time?',
     lv: vs(SPIKE_V),
     opts: [{c: SPIKE}, {c: SPIKE.replace("'spikes'", "'spike'")}, {c: SPIKE.replace('range(10)', 'range(4)')}], a: 0,
     why: "The word is 'spikes', and the loop needs a round for every square."},
    {lesson: 'Lesson 8', q: 'Two ifs for the duel. Which program wins on every version?',
     lv: DUEL_ALL,
     opts: [{c: DUEL2}, {c: DUEL2.replace("    if hero.guard_move() == 'sword':\n        shield.defend(2)\n", '')}, {c: DUEL2.replace('shield.defend(2)', 'sword.attack(1)')}], a: 0,
     why: 'Block on sword, strike on shield.'},
    {lesson: 'Lesson 8', q: 'Where do the ifs go inside a for loop?',
     opts: ['pushed in 4 spaces, lined up with each other', 'at the left edge, under for', 'on the same line as for'], a: 0,
     why: 'They belong to the loop. Their own actions are pushed in 4 more spaces.'},
    {lesson: 'Lesson 9', q: 'You start with no gear. Which program wins?',
     lv: {map: M_GEAR, gadgets: true, bag: [], hearts: 2, foes: [{hp: 3, power: 2, moves: ['sword', 'shield', 'shield', 'shield']}]},
     opts: [{c: GEAR.replace('hero.run(1)\nhero.take()\nhero.run(1)\nhero.take()\nhero.run(1)', 'hero.run(1)\nhero.take()\nhero.run(2)')}, {c: GEAR.replace('hero.run(1)\nhero.take()\nhero.run(1)\nhero.take()\nhero.run(1)', 'hero.run(2)\nhero.take()\nhero.run(1)')}, {c: GEAR}], a: 2,
     why: 'Take the sword on the first square and the shield on the next one.'},
    {lesson: 'Lesson 9', q: 'Keys lie in different places. Which program wins every time?',
     lv: vs(KEY_V),
     opts: [{c: KEYS.replace('range(8)', 'range(4)')}, {c: KEYS}, {c: KEYS.replace("hero.here() == 'key'", "hero.ahead() == 'key'")}], a: 1,
     why: 'Take a key when you stand on it (hero.here()), on every square up to the last gate.'},
    {lesson: 'Lesson 9', q: 'Which four materials make the Temple Blade?',
     opts: ['hammer, iron ore, fire crystal, hard wood', 'gem, key, potion, rope', 'sword, shield, pickaxe, rope'], a: 0,
     why: 'One material from each unit boss: hammer, iron ore, fire crystal, hard wood.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "Why should the explorer <b>look first</b> with <code>if hero.ahead() == ...</code> instead of always doing the same move?", "frame": "Looking first helps because ____. If the explorer always ____, then ____.", "points": [ "Explains that hero.ahead() checks what is in front before moving", "Explains that the if lets the explorer pick the right action for what it sees (jump a pit, climb a wall, fight a guard)", "Says always doing the same move fails when the level changes or has different things in different places" ], "sample": "hero.ahead() tells the explorer what is in front of it. With an if, it only jumps when there is a pit, and does something else when there is not. If it always jumped, it would fail as soon as the level had a wall or a guard instead of a pit." }, 
 {"q": "Explain what this code does and why: <code>if hero.ahead() == 'pit':</code> then <code>hero.jump()</code> pushed in under it.", "frame": "This code checks ____. If the answer is yes, ____. If the answer is no, ____.", "points": [ "Says it checks whether the thing ahead is a pit", "Says the explorer jumps only when there is a pit ahead", "Says when there is no pit, the jump line is skipped and the program goes on to the next line" ], "sample": "This code checks if there is a pit in front of the explorer. If there is a pit, the explorer jumps over it. If there is no pit, Python skips the jump line and goes on to the next line of the program." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
