// Python Quest Unit 5 review, part 2 (Lesson 15 Until: while not, floodgates, the forge and the Gate Keeper): study guide content and quiz questions.
// Same format as lesson-7/data.js. tools/review/pycheck.js 8 runs every program question in the game.
(function(){
const DOOR = "while not hero.ahead() == 'door':\n    hero.run(1)\nhero.run(1)";
const ROPE = "while not hero.here() == 'rope':\n    hero.run(1)\nhero.take()\nwhile not hero.ahead() == 'wall':\n    hero.run(1)\nhero.climb()\nhero.run(1)";
const WHEEL = "hero.run(3)\nwhile not hero.water_off():\n    hero.turn_wheel()\nhero.run(3)";
const WHEEL2 = "hero.run(2)\nwhile not hero.water_off():\n    hero.turn_wheel()\nhero.run(4)\nwhile not hero.water_off():\n    hero.turn_wheel()\nhero.run(3)";
const LEAKS = "while not hero.ahead() == 'door':\n    while not hero.water_off():\n        hero.turn_wheel()\n    if hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        hero.run(1)\nhero.run(1)";
const PIT = "while hero.ahead() != 'pit':\n    hero.run(1)\nhero.jump()";
const FORGE = "hero.run(2)\nwhile not hero.forge_hot():\n    hero.pump()\nfor i in range(3):\n    hero.hammer()\nhero.run(2)\npickaxe.mine()\nhero.run(2)";
const READY = "hero.run(2)\nwhile not hero.forge_hot():\n    hero.pump()\nwhile not hero.ready():\n    hero.hammer()\nhero.run(3)\nsword.attack(3)\nhero.run(3)";
const BLADE = "hero.run(2)\nwhile not hero.forge_hot():\n    hero.pump()\nwhile not hero.ready():\n    hero.hammer()\nhero.run(1)\nhero.jump()";
const KEEPER = "while not hero.ahead() == 'guard':\n    hero.run(1)\nwhile hero.ahead() == 'guard':\n    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    else:\n        sword.attack(5)\nhero.run(3)";

const L_DOOR = {theme: 'flood', map: ['..........', '..........', 'S......Dc.', '##########'], variants: [['......', '......', 'S...Dc', '######'], ['.............', '.............', 'S.........Dc.', '#############']]};
const L_ROPE = {theme: 'flood', bag: [], gadgets: true, map: ['............', '.......Dc...', '......######', 'S.r...######', '############'], variants: [['............', '.........Dc.', '........####', 'S...r...####', '############'], ['............', '.....Dc.....', '....########', 'Sr..########', '############']]};
const L_WHEEL = {theme: 'flood', wheels: [3], map: ['........', '........', 'S..V..Dc', '########'], variants: [{wheels: [5]}, {wheels: [2]}]};
const L_WHEEL2 = {theme: 'flood', wheels: [3, 2], map: ['............', '............', 'S.V...V..Dc.', '############'], variants: [{wheels: [4, 5]}, {wheels: [2, 6]}]};
const L_LEAKS = {theme: 'flood', wheels: [2, 4], map: ['............', '............', 'S..V..V...Dc', '####.##.####'], variants: [{map: ['............', '............', 'S.V...V.V.Dc', '####.####.##'], wheels: [3, 1, 2]}, {map: ['..........', '..........', 'S....V..Dc', '##.####.##'], wheels: [5]}]};
const L_PIT = {theme: 'flood', map: ['..........', '..........', 'S.....Dc..', '#####.####'], variants: [['............', '............', 'S.......Dc..', '#######.####'], ['........', '........', 'S..Dc...', '##.#####']]};
const L_FORGE = {theme: 'lava', gadgets: true, bag: [], heat: 3, forge: 3, makes: 'pickaxe', map: ['.........', '.........', 'S.A..%Dc.', '#########'], variants: [{heat: 5}, {heat: 2}]};
const L_READY = {theme: 'lava', gadgets: true, bag: [], heat: 2, forge: 4, makes: 'sword', foes: [{hp: 3, power: 1}], map: ['..........', '..........', 'S.A...W.Dc', '##########'], variants: [{heat: 4, forge: 6}, {heat: 3, forge: 2}]};
const L_BLADE = {theme: 'lava', gadgets: true, bag: [], heat: 4, forge: 5, makes: 'blade', map: ['.........', '.........', 'S.A..Dc..', '####.####'], variants: [{heat: 6, forge: 7}, {heat: 2, forge: 3}]};
const L_KEEPER = {blade: true, sword: 5, shield: 2, hearts: 3, keeperHp: 10, keeperMoves: ['sword', 'shield', 'sword', 'shield'], map: ['..........', '..........', 'S.....K.D.', '##########'], variants: [{map: ['............', '............', 'S.......K.D.', '############'], keeperHp: 15, keeperMoves: ['shield', 'sword', 'sword', 'shield', 'sword', 'shield', 'shield']}, {map: ['........', '........', 'S...K.D.', '########'], keeperHp: 20, keeperMoves: ['sword', 'shield', 'shield', 'sword', 'shield', 'sword', 'shield']}]};
const one = lv => { const o = {...lv}; delete o.variants; return o };

const REVIEW = {
  unit: 'p8', guideId: 108, quizId: 208, course: 'python',
  name: 'Python Unit 5 review: Until', short: 'Lesson 15', title: 'Until: while not', lessons: ['Lesson 15'],

  recap: [
    {tag: 'L15', color: '#0369A1', title: 'Until', idea: '<b>while not</b> means <b>until</b>. The loop keeps going until the condition becomes True: run until the door is ahead, turn the wheel until the water is off.', code: "while not hero.ahead() == 'door':\n    hero.run(1)\nhero.run(1)"},
    {tag: 'L15', color: '#0E7490', title: 'Floodgates and the forge', idea: 'Some sensors answer <b>True</b> or <b>False</b>. <b>hero.water_off()</b> is True when the wheel is shut. <b>hero.forge_hot()</b> and <b>hero.ready()</b> tell when to stop pumping and hammering.', code: "while not hero.forge_hot():\n    hero.pump()\nwhile not hero.ready():\n    hero.hammer()"},
    {tag: 'L15', color: '#155E75', title: 'The Gate Keeper', idea: 'With the <b>Temple Blade</b> you can fight the Gate Keeper. Keep fighting <b>while</b> it is in front: block when it swings, strike when it hides.', code: "while hero.ahead() == 'guard':\n    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    else:\n        sword.attack(5)"},
  ],

  commands: [
    ["while not hero.ahead() == 'door':", 'Repeat the lines under it until the door is right in front.'],
    ["while hero.ahead() != 'pit':", 'Repeat while what is ahead is not a pit. != means "is not".'],
    ['hero.turn_wheel()', 'Turn the floodgate wheel one turn.'],
    ['hero.water_off()', 'True when the floodgate in front is shut.'],
    ['hero.pump()', 'Pump the bellows to heat the forge.'],
    ['hero.forge_hot()', 'True when the forge is hot enough.'],
    ['hero.hammer()', 'Hit the hot metal once.'],
    ['hero.ready()', 'True when the item on the forge is done.'],
  ],

  vocab: [
    ['while', 'a Python word: repeat the lines under it as long as the condition is True', 'mientras', '🔁'],
    ['not', 'flips True to False and False to True', 'no', '🔄'],
    ['until', 'up to the time something happens', 'hasta que', '⏳'],
    ['!=', 'is not the same as', 'distinto de', '≠'],
    ['condition', 'the question the loop asks every round', 'condición', '¿?'],
    ['True', 'yes: the condition is right', 'verdadero', '✅'],
    ['False', 'no: the condition is not right', 'falso', '❌'],
    ['floodgate', 'a gate with a wheel that stops the water', 'compuerta', '🌊'],
    ['forge', 'a very hot fire for shaping metal', 'forja', '🔥'],
    ['bellows', 'a pump that blows air to make a fire hotter', 'fuelle', '💨'],
    ['infinite loop', 'a loop that never stops', 'bucle infinito', '♾'],
    ['Temple Blade', 'the sword made at the forge that can beat the Gate Keeper', 'Espada del Templo', '🗡'],
  ],

  ideas: [
    {title: 'Run until the door',
     text: 'The hall is a different length every Run. <b>Run until the door is ahead</b>, then 1 more step.',
     lv: L_DOOR, code: DOOR, note: 'You never count the squares. The loop stops by itself.'},
    {title: 'Until the rope, until the wall',
     text: 'Two until loops, one after the other: walk to the rope, take it, walk to the wall, climb.',
     lv: L_ROPE, code: ROPE, note: 'hero.here() checks where you stand, hero.ahead() checks in front.'},
    {title: 'Shut the floodgate',
     text: 'The wheel needs a different number of turns every Run. <b>Turn until the water is off.</b>',
     lv: L_WHEEL, code: WHEEL, note: 'hero.water_off() is False while water still flows, so not makes the loop keep turning.'},
    {title: 'Heat the forge',
     text: 'Pump <b>until the forge is hot</b>, then hammer the new pickaxe.',
     lv: L_FORGE, code: FORGE, note: 'The forge needs 2, 3 or 5 pumps. The until loop does the right number.'},
    {title: 'Hammer until ready',
     text: 'Now the hammering changes too. <b>Two until loops</b> make the Temple Blade.',
     lv: L_BLADE, code: BLADE, note: 'One loop for heat, one for hammering. Then jump the gap.'},
    {title: 'The Gate Keeper',
     text: 'Fight <b>while</b> the Gate Keeper is in front. Block its swings, strike when it hides.',
     lv: L_KEEPER, code: KEEPER, note: 'The Temple Blade hits for 5. The loop ends when the Gate Keeper is beaten.'},
  ],

  fillBank: ['while', 'not', 'until', 'True', 'False', 'stops', 'wheel', 'forge', 'blade', 'condition', 'ahead', 'never'],
  fill: [
    {s: 'while not means ____: the loop keeps going until the condition is ____.', a: ['until', 'True']},
    {s: 'hero.water_off() is ____ while the water still flows, so keep turning the ____.', a: ['False', 'wheel']},
    {s: 'Pump until the ____ is hot. Then hammer until the Temple ____ is ready.', a: ['forge', 'blade']},
    {s: "!= means is ____ the same. A loop that ____ stops is an infinite loop.", a: ['not', 'never']},
  ],

  quizVocab: [
    {m: 'repeat the lines under it as long as the condition is True', opts: ['while', 'if', 'def'], a: 0},
    {m: 'flips True to False and False to True', opts: ['and', 'not', 'or'], a: 1},
    {m: 'is not the same as', opts: ['==', '=', '!='], a: 2},
    {m: 'up to the time something happens', opts: ['until', 'before', 'never'], a: 0},
    {m: 'a gate with a wheel that stops the water', opts: ['vault', 'floodgate', 'bridge'], a: 1},
    {m: 'a very hot fire for shaping metal', opts: ['forge', 'lava', 'torch'], a: 0},
    {m: 'a loop that never stops', opts: ['for loop', 'counter', 'infinite loop'], a: 2},
    {m: 'a pump that blows air to make a fire hotter', opts: ['bellows', 'hammer', 'wheel'], a: 0},
  ],
  quizFill: [
    {s: 'A while loop checks its ____ before every round. When it becomes False, the loop ____.', a: ['condition', 'stops']},
    {s: "while not hero.ahead() == 'door' runs ____ the door is ____.", a: ['until', 'ahead']},
    {s: 'hero.forge_hot() answers True or ____. The Gate Keeper fight goes on ____ it is in front.', a: ['False', 'while']},
  ],

  quizPoints: {question: 4, vocab: 2, blank: 2},
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['while not = until: the loop stops when the condition turns True.', 'Use until loops when you don\'t know how many times: the hall, the wheel and the forge change every Run.', 'Make sure something inside the loop changes the answer, or it never stops.', 'Two jobs? Use two until loops, one after the other.', 'Gate Keeper: block on sword, strike on shield, while it is in front.'],

  samples: [
    {lesson: 'Lesson 15', q: "What does <span class=\"code\">while not hero.ahead() == 'door':</span> mean?",
     opts: ['repeat until the door is ahead', 'repeat only when the door is ahead', 'never repeat'], a: 0,
     why: 'while not means until.'},
    {lesson: 'Lesson 15', q: 'The hall changes every Run. Which program wins every time?',
     lv: L_DOOR,
     opts: [{c: 'hero.run(7)'}, {c: DOOR}, {c: "while hero.ahead() == 'door':\n    hero.run(1)\nhero.run(1)"}], a: 1,
     why: 'Without not, the loop stops at once because the door is not ahead yet.'},
    {lesson: 'Lesson 15', q: 'Walk to the pit and jump. Which program wins every time?',
     lv: L_PIT,
     opts: [{c: PIT}, {c: "while hero.ahead() == 'pit':\n    hero.run(1)\nhero.jump()"}, {c: 'hero.run(4)\nhero.jump()'}], a: 0,
     why: '!= means is not: keep running while it is not a pit.'},
    {lesson: 'Lesson 15', q: 'The rope and the wall move every Run. Which program wins every time?',
     lv: L_ROPE,
     opts: [{c: ROPE.replace('hero.take()\n', '')}, {c: ROPE.replace("hero.here() == 'rope'", "hero.ahead() == 'rope'")}, {c: ROPE}], a: 2,
     why: 'Stop on the rope (here), take it, then walk until the wall is ahead.'},
    {lesson: 'Lesson 15', q: 'What does <span class="code">hero.water_off()</span> answer?',
     opts: ['True or False', 'a number of turns', 'the word wheel'], a: 0,
     why: 'It is a True/False sensor: True when the floodgate is shut.'},
    {lesson: 'Lesson 15', q: 'The wheel needs a different number of turns every Run. Which program wins every time?',
     lv: L_WHEEL,
     opts: [{c: WHEEL.replace('while not hero.water_off():', 'for i in range(3):')}, {c: WHEEL}, {c: WHEEL.replace('while not hero.water_off():', 'while hero.water_off():')}], a: 1,
     why: 'Turn until the water is off. 3 turns is right on one version only.'},
    {lesson: 'Lesson 15', kind: 'num', q: 'How many times does <span class="code">hero.turn_wheel()</span> turn the wheel on this temple?',
     lv: one(L_WHEEL), code: WHEEL, sol: WHEEL, check: 'wheel', a: 3,
     why: 'This wheel needs 3 turns, so the loop runs 3 times.'},
    {lesson: 'Lesson 15', q: 'Two floodgates. Which program wins every time?',
     lv: L_WHEEL2,
     opts: [{c: WHEEL2}, {c: "hero.run(2)\nwhile not hero.water_off():\n    hero.turn_wheel()\nhero.run(7)"}, {c: WHEEL2.replace('hero.run(4)', 'hero.run(3)')}], a: 0,
     why: 'Shut each wheel with its own until loop.'},
    {lesson: 'Lesson 15', q: 'Wheels and pits everywhere. Which program wins every time?',
     lv: L_LEAKS,
     opts: [{c: LEAKS.replace("    while not hero.water_off():\n        hero.turn_wheel()\n", '')}, {c: LEAKS.replace("    if hero.ahead() == 'pit':\n        hero.jump()\n    else:\n        hero.run(1)", "    hero.run(1)")}, {c: LEAKS}], a: 2,
     why: 'Shut any wheel in front, then jump or run.'},
    {lesson: 'Lesson 15', q: 'Why can <span class="code">while not hero.water_off():</span> with nothing inside but <span class="code">hero.run(1)</span> go wrong?',
     opts: ['nothing in the loop shuts the water, so the loop could never stop', 'run is not allowed in a loop', 'not is not a Python word'], a: 0,
     why: 'Something inside the loop must change the answer.'},
    {lesson: 'Lesson 15', q: 'The forge needs a different number of pumps every Run. Which program wins every time?',
     lv: L_FORGE,
     opts: [{c: FORGE.replace('while not hero.forge_hot():', 'for i in range(3):')}, {c: FORGE}, {c: FORGE.replace('hero.pump()', 'hero.hammer()')}], a: 1,
     why: 'Pump until the forge is hot.'},
    {lesson: 'Lesson 15', kind: 'num', q: 'How many times does the explorer <b>pump</b> on this forge?',
     lv: one(L_FORGE), code: FORGE, sol: FORGE, check: 'pump', a: 3,
     why: 'This forge needs 3 pumps.'},
    {lesson: 'Lesson 15', q: 'Heat and hammering both change. Which program wins every time?',
     lv: L_READY,
     opts: [{c: READY}, {c: READY.replace('while not hero.ready():', 'for i in range(4):')}, {c: READY.replace("while not hero.forge_hot():\n    hero.pump()\n", '')}], a: 0,
     why: 'Two until loops: heat it, then hammer until it is ready.'},
    {lesson: 'Lesson 15', q: 'Forge the Temple Blade. Which program wins every time?',
     lv: L_BLADE,
     opts: [{c: BLADE.replace('hero.run(1)\nhero.jump()', 'hero.run(3)')}, {c: BLADE.replace("while not hero.forge_hot():\n    hero.pump()\n", '')}, {c: BLADE}], a: 2,
     why: 'Heat, hammer until ready, then jump the gap.'},
    {lesson: 'Lesson 15', q: 'The Gate Keeper changes every Run. Which program wins every time?',
     lv: L_KEEPER,
     opts: [{c: KEEPER}, {c: KEEPER.replace("    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    else:\n        sword.attack(5)", '    sword.attack(5)')}, {c: KEEPER.replace("'sword':\n        shield", "'shield':\n        shield")}], a: 0,
     why: 'Block when it swings, strike when it hides.'},
    {lesson: 'Lesson 15', q: 'Why is the Temple Blade needed for the Gate Keeper?',
     opts: ['it hits for 5, strong enough to beat the Gate Keeper', 'it opens doors', 'it turns wheels faster'], a: 0,
     why: 'An ordinary sword is not strong enough.'},
    {lesson: 'Lesson 15', q: 'When does <span class="code">while hero.ahead() == \'guard\':</span> stop?',
     opts: ['when no guard is in front any more', 'after one round', 'never'], a: 0,
     why: 'Once the Gate Keeper is beaten, the condition is False.'},
  ],

  quiz: [
    {lesson: 'Lesson 15', q: 'while not means...',
     opts: ['until', 'never', 'only once'], a: 0,
     why: 'The loop keeps going until the condition is True.'},
    {lesson: 'Lesson 15', q: 'Which line says "until a wall is ahead"?',
     opts: [{c: "while hero.ahead() == 'wall':"}, {c: "while not hero.ahead() == 'wall':"}, {c: "if not hero.ahead() == 'wall':"}], a: 1,
     why: 'while not, then the condition, then a colon.'},
    {lesson: 'Lesson 15', q: 'The hall changes every Run. Which program wins every time?',
     lv: L_DOOR,
     opts: [{c: DOOR}, {c: "while not hero.ahead() == 'door':\n    hero.run(1)"}, {c: 'hero.run(4)'}], a: 0,
     why: 'The loop stops in front of the door, so 1 more step goes in.'},
    {lesson: 'Lesson 15', q: 'Walk to the pit and jump. Which program wins every time?',
     lv: L_PIT,
     opts: [{c: "while hero.ahead() != 'wall':\n    hero.run(1)\nhero.jump()"}, {c: "while hero.ahead() != 'pit':\n    hero.jump()\nhero.run(1)"}, {c: PIT}], a: 2,
     why: 'Run while no pit is ahead, then jump.'},
    {lesson: 'Lesson 15', q: 'The rope and the wall move. Which program wins every time?',
     lv: L_ROPE,
     opts: [{c: ROPE}, {c: ROPE.replace('hero.climb()', 'hero.jump()')}, {c: "hero.run(2)\nhero.take()\nhero.run(3)\nhero.climb()\nhero.run(1)"}], a: 0,
     why: 'Until loops find the rope and the wall wherever they are.'},
    {lesson: 'Lesson 15', q: 'The wheel changes every Run. Which program wins every time?',
     lv: L_WHEEL,
     opts: [{c: WHEEL.replace('hero.turn_wheel()', 'hero.run(1)')}, {c: WHEEL.replace('hero.run(3)\nwhile', 'hero.run(2)\nwhile')}, {c: WHEEL}], a: 2,
     why: 'Stand in front of the wheel and turn it until the water is off.'},
    {lesson: 'Lesson 15', q: 'Two floodgates. Which program wins every time?',
     lv: L_WHEEL2,
     opts: [{c: WHEEL2.replace("hero.run(4)\nwhile not hero.water_off():\n    hero.turn_wheel()\nhero.run(3)", 'hero.run(7)')}, {c: WHEEL2}, {c: WHEEL2.replace(/while not hero\.water_off\(\):/g, 'for i in range(3):')}], a: 1,
     why: 'Every wheel needs its own until loop.'},
    {lesson: 'Lesson 15', kind: 'num', q: 'How many times is the wheel turned in all on this temple?',
     lv: one(L_WHEEL2), code: WHEEL2, sol: WHEEL2, check: 'wheel', a: 5,
     why: '3 turns for the first wheel and 2 for the second.'},
    {lesson: 'Lesson 15', q: 'Wheels and pits everywhere. Which program wins every time?',
     lv: L_LEAKS,
     opts: [{c: LEAKS}, {c: LEAKS.replace("'pit'", "'wall'")}, {c: LEAKS.replace('while not hero.water_off():', 'if not hero.water_off():')}], a: 0,
     why: 'An if turns the wheel only once. Some wheels need more turns.'},
    {lesson: 'Lesson 15', q: 'A loop runs forever. What is the most likely bug?',
     opts: ['nothing inside the loop changes the condition', 'the loop has a colon', 'the body is pushed in 4 spaces'], a: 0,
     why: 'If the answer never changes, the loop never stops.'},
    {lesson: 'Lesson 15', q: 'The forge changes every Run. Which program wins every time?',
     lv: L_FORGE,
     opts: [{c: FORGE.replace('while not hero.forge_hot():', 'while hero.forge_hot():')}, {c: FORGE.replace('pickaxe.mine()', 'hero.run(1)')}, {c: FORGE}], a: 2,
     why: 'Pump until hot, hammer, then mine the cracked block.'},
    {lesson: 'Lesson 15', kind: 'num', q: 'How many times does the explorer <b>hammer</b> when this program runs on this forge?',
     lv: one(L_READY), code: READY, sol: READY, check: 'hammer', a: 4,
     why: 'This sword needs 4 hits before hero.ready() is True.'},
    {lesson: 'Lesson 15', q: 'Heat and hammering both change. Which program wins every time?',
     lv: L_READY,
     opts: [{c: READY.replace('hero.hammer()', 'hero.pump()')}, {c: READY}, {c: READY.replace('sword.attack(3)', 'sword.attack(1)')}], a: 1,
     why: 'Hammer until ready, and the new sword hits the guard for 3.'},
    {lesson: 'Lesson 15', q: 'Forge the Temple Blade. Which program wins every time?',
     lv: L_BLADE,
     opts: [{c: BLADE}, {c: BLADE.replace('while not hero.ready():', 'for i in range(5):')}, {c: BLADE.replace('hero.jump()', 'hero.run(2)')}], a: 0,
     why: 'Hammering changes every Run, so hammer until ready.'},
    {lesson: 'Lesson 15', q: 'The Gate Keeper changes every Run. Which program wins every time?',
     lv: L_KEEPER,
     opts: [{c: KEEPER.replace("    if hero.guard_move() == 'sword':\n        shield.defend(2)\n    else:\n        sword.attack(5)", '    sword.attack(5)')}, {c: KEEPER.replace("while hero.ahead() == 'guard':", 'for i in range(4):')}, {c: KEEPER}], a: 2,
     why: 'Fight while it is in front, and block its swings. A fixed 4 rounds is not enough for every version.'},
    {lesson: 'Lesson 15', q: "The Gate Keeper says 'sword'. What should you do?",
     opts: ['shield.defend(2)', 'sword.attack(5)', 'hero.run(1)'], a: 0,
     why: 'It is swinging, so block.'},
    {lesson: 'Lesson 15', q: 'Which job needs an until loop instead of a for loop?',
     opts: ['turning a wheel that needs a different number of turns every Run', 'running exactly 3 squares every time', 'jumping exactly 2 pits that never move'], a: 0,
     why: 'Use until when you don\'t know the number ahead of time.'},
    {lesson: 'Lesson 15', q: 'What does <span class="code">not</span> do to True?',
     opts: ['makes it False', 'keeps it True', 'makes it a number'], a: 0,
     why: 'not flips the answer.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "Explain this loop: <code>while hero.ahead() != 'door':</code> with <code>hero.run(1)</code> pushed in. What does <b>!=</b> mean?", "frame": "!= means ____. This loop keeps ____ until ____.", "points": [ "Explains that != means not equal (is not)", "Explains that the explorer keeps running one step while the thing ahead is not the door", "Says the loop stops when the door is ahead, so it means run until the door (while not = until)" ], "sample": "!= means not equal. The loop keeps running the explorer one step at a time as long as what is ahead is not the door. When the explorer finally sees the door, the condition is False and the loop stops." }, 
 {"q": "Why is \"keep going <b>until</b> you reach something\" a useful way to think about while loops? Give an example from a level.", "frame": "Until is useful because ____. For example, the explorer keeps ____ until ____.", "points": [ "Explains that the explorer repeats an action until a goal is reached, without counting steps", "Connects until to while not (while the goal is not reached)", "Gives a level example, such as run until the door, or attack until the guard is gone" ], "sample": "With until, I do not have to count how many steps there are. I just say keep going until the goal, which in Python is while not reached, like while hero.ahead() != 'door'. For example, the explorer keeps running until it reaches the door, even if the hall is 3 or 12 steps long." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
