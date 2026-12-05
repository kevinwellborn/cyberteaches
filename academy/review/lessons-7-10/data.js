// Lesson 7-10 review (tank lessons: if statements, sequencing, if inside loops, loop patterns): study guide content and quiz questions.
// Kevin 2026-12-04: the tank lessons are new content, so they get their own study guide + quiz right after Lesson 10
// (the Unit 2 Lesson 7-13 review after Lesson 13 still covers them together with if / else).
// Programs use the classwork letters: F move forward, L turn left, R turn right, X fire cannon,
// "repeat 3 [ F X ]", "untilclear [ X ]" (repeat until no tanks left), "iftank [ X ]" (if tank ahead).
// Maps use the game legend: # rock, . sand, S rover, ^ > v < enemy tank (the way its cannon points);
// dir 0 up, 1 right, 2 down, 3 left. Shells: one per tank unless shells is set. maxBlocks: the block limit for that question.
// node tools/review/check.js lessons-7-10 runs every map question through the game simulator. Run it after any change.
(function(){
const REVIEW = {
  unit: 10, name: 'Lesson 7-10 review', title: 'If statements and tanks', lessons: [7, 8, 9, 10],

  // What each lesson taught, with the program shown as its picture. c: color of the lesson number.
  recap: [
    {n: 7, c: 'act', title: 'If statements: Tank battle', idea: 'An <b>if statement</b> runs the blocks inside only when its <b>condition</b> is true. <b>If tank ahead</b>, fire.', p: 'iftank [ X ]'},
    {n: 8, c: 'act', title: 'Sequencing: Tank practice', idea: 'The <b>order</b> of the steps matters. Turn to face the tank first, then fire.', p: 'L X'},
    {n: 9, c: 'act', title: 'If inside loops: Tank patrols', idea: 'Put the if <b>inside a loop</b> and the rover checks again at every step. <b>Repeat until no tanks left</b> stops when the job is done.', p: 'untilclear [ F L iftank [ X ] R ]'},
    {n: 10, c: 'act', title: 'Loop patterns: Tank missions', idea: 'Find the <b>pattern</b>, build one copy, and put it in a <b>repeat</b> to stay inside the block limit.', p: 'repeat 3 [ F L X R F ]'},
  ],

  // The blocks section of the study guide: [letters on paper, program drawn as blocks].
  blocks: [['F', 'F'], ['L', 'L'], ['R', 'R'], ['X', 'X'], ['repeat 3 [ … ]', 'repeat 3 [ X ]'],
    ['until no tanks [ … ]', 'untilclear [ X ]'], ['if tank [ … ]', 'iftank [ X ]']],

  // Word bank: word, meaning, Spanish, picture (emoji or a program).
  vocab: [
    ['if statement', 'runs the blocks inside only when its condition is true', 'instrucción si', '❓ ➜ ✅'],
    ['condition', 'a question the program checks; the answer is true or false', 'condición', '❓'],
    ['true', 'yes: the condition is happening right now', 'verdadero', '✅'],
    ['false', 'no: the condition is not happening right now', 'falso', '❌'],
    ['sequence', 'steps that run one after another, in order', 'secuencia', '1️⃣ 2️⃣ 3️⃣'],
    ['order', 'which step comes first, next and last', 'orden', '↪️ ➜ 💥'],
    ['aim', 'turn so the cannon faces the target', 'apuntar', '🎯'],
    ['loop', 'blocks that run again and again', 'bucle', '🔁'],
    ['pattern', 'a group of steps that happens again and again', 'patrón', '🔂'],
    ['patrol', 'a path the rover repeats while it checks for tanks', 'patrulla', '🔁 👀'],
    ['line of fire', 'the straight line in front of a cannon', 'línea de fuego', '🛡️ ➜ ➜ 💥'],
    ['block limit', 'the most blocks a program is allowed to use', 'límite de bloques', '🧱 ≤ 6'],
  ],

  // Big ideas for the study guide. map/dir draw a board, p draws a program.
  ideas: [
    {title: 'An if statement asks a yes or no question',
     text: 'The <b>condition</b> is the question: "is a tank ahead?". <b>True</b> (yes): the blocks inside run. <b>False</b> (no): the rover skips them and goes on.',
     map: ['#S..>#'], dir: 1, p: 'iftank [ X ]', note: 'A tank is in the line of fire, so "tank ahead" is true and the rover fires.'},
    {title: 'A shell stops at the first thing it hits',
     text: 'The shell flies straight and stops at the first tank or rock. A tank behind a rock is not "ahead", so the condition is false.',
     map: ['#S>..>#'], dir: 1, p: 'repeat 2 [ X ]', note: 'The first shell hits the near tank. Now the line of fire is clear, so the second shell reaches the far tank.'},
    {title: 'Sequencing: aim first, then fire',
     text: 'The rover runs blocks in <b>order</b>, from top to bottom. Turn so the cannon faces the tank, then fire. Fire first and the shell flies the wrong way.',
     map: ['###', '#S#', '#v#', '###'], dir: 3, p: 'L X', note: 'Facing left, a left turn points the cannon down at the tank.'},
    {title: 'If inside a loop: check at every step',
     text: 'An if on its own checks once. Put it <b>inside a loop</b> and the rover asks the question again at every square, so it fires only where a tank is.',
     map: ['#########', '#.^..^..#', '#S......#', '#########'], dir: 1, p: 'untilclear [ F L iftank [ X ] R ]', note: 'The rover looks up at every square but fires only twice. The loop stops when no tanks are left.'},
    {title: 'Look both ways',
     text: 'Tanks above and below? Check twice at every square: turn left and check, then turn right twice and check again.',
     map: ['#######', '#..^..#', '#S....#', '#.v...#', '#######'], dir: 1, p: 'untilclear [ F L iftank [ X ] R R iftank [ X ] L ]', note: 'Two ifs in one loop: one looks up, one looks down.'},
    {title: 'Loop patterns fit the block limit',
     text: 'F L X R F written out 3 times is 15 blocks. Find the pattern, build one copy and put it in a <b>repeat</b>: only 6 blocks.',
     map: ['#########', '#.^.^.^.#', '#S......#', '#########'], dir: 1, p: 'repeat 3 [ F L X R F ]', note: 'repeat (1) + 5 blocks inside = 6 blocks.'},
  ],

  // Say it and write it: each blank is filled from the word bank (fillBank). The study guide checks them (1 point a blank).
  fillBank: ['condition', 'false', 'true', 'order', 'turn', 'fire', 'loop', 'checks', 'pattern', 'repeat'],
  fill: [
    {s: 'An if statement checks a ____. The answer is true or ____.', a: ['condition', 'false']},
    {s: 'In a sequence, the ____ matters: first I ____ to face the tank, then I fire.', a: ['order', 'turn']},
    {s: 'With if tank ahead inside a ____, the rover ____ for a tank at every step.', a: ['loop', 'checks']},
    {s: 'I find the ____ and put one copy inside a ____ to stay inside the block limit.', a: ['pattern', 'repeat']},
  ],

  // Quiz vocabulary: pick the word for each meaning (the study guide asks the other way round).
  quizVocab: [
    {m: 'runs the blocks inside only when its condition is true', opts: ['loop', 'if statement', 'pattern'], a: 1},
    {m: 'a question the program checks; the answer is true or false', opts: ['condition', 'sequence', 'patrol'], a: 0},
    {m: 'steps that run one after another, in order', opts: ['block limit', 'aim', 'sequence'], a: 2},
    {m: 'turn so the cannon faces the target', opts: ['aim', 'order', 'false'], a: 0},
    {m: 'blocks that run again and again', opts: ['condition', 'loop', 'line of fire'], a: 1},
    {m: 'a group of steps that happens again and again', opts: ['true', 'patrol', 'pattern'], a: 2},
    {m: 'yes: the condition is happening right now', opts: ['true', 'false', 'order'], a: 0},
    {m: 'the most blocks a program is allowed to use', opts: ['sequence', 'block limit', 'aim'], a: 1},
  ],
  // Quiz sentences: blanks filled from fillBank, like the study guide.
  quizFill: [
    {s: 'When "tank ahead" is ____, the rover will ____ the cannon.', a: ['true', 'fire']},
    {s: 'Put the steps in the right ____: ____ to face the tank, then fire.', a: ['order', 'turn']},
    {s: 'The patrol ____ again at every square because the if is inside a ____.', a: ['checks', 'loop']},
  ],
  // Quiz look-alikes: for these program questions (by place in quiz, from 0) each student gets the original or one of these,
  // with different maps and a different answer. Picked from the student's account, so it stays the same on reload.
  quizVariants: {
    1: [
      {lesson: 7, kind: 'num', q: 'How many times does <b>fire cannon</b> run?', map: ['########', '#...^.^#', '#S.....#', '########'], dir: 1, prog: 'repeat 5 [ F L iftank [ X ] R ]', a: 2,
       why: 'The rover looks up at every square, but the if is true only at the 2 squares with a tank.'},
      {lesson: 7, kind: 'num', q: 'How many times does <b>fire cannon</b> run?', map: ['########', '#.^^^.^#', '#S.....#', '########'], dir: 1, prog: 'repeat 5 [ F L iftank [ X ] R ]', a: 4,
       why: 'The rover looks up at every square, but the if is true only at the 4 squares with a tank.'},
    ],
    10: [
      {lesson: 9, kind: 'num', q: 'How many times does <b>move forward</b> run before the loop stops?', map: ['#########', '#S......#', '#.v....v#', '#########'], dir: 1, prog: 'untilclear [ F R iftank [ X ] L ]', a: 6,
       why: 'The last tank is below the 6th square. When it is destroyed, no tanks are left and the loop stops.'},
      {lesson: 9, kind: 'num', q: 'How many times does <b>move forward</b> run before the loop stops?', map: ['#########', '#S......#', '#..v....#', '#########'], dir: 1, prog: 'untilclear [ F R iftank [ X ] L ]', a: 2,
       why: 'The only tank is below the 2nd square. When it is destroyed, no tanks are left and the loop stops.'},
    ],
  },

  // Quiz points (total 100): each program question, each vocabulary word, each sentence blank.
  quizPoints: {question: 4, vocab: 2, blank: 2},

  // Study guide points (total 100): each sample question, each vocabulary word, each sentence blank.
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['Find the rover, the way it faces, and the way each tank\'s cannon points.', 'For an if, ask: is the condition true or false right now?', 'Trace the program one block at a time, in order. A shell stops at the first tank or rock.', 'Count blocks: a repeat or an if is 1 block, plus the blocks inside.'],

  // ---------- Study guide sample questions (each has a twin in the quiz) ----------
  samples: [
    {lesson: 7, q: 'What does an <b>if statement</b> do?',
     opts: ['runs the blocks inside every time', 'runs the blocks inside only when its condition is true', 'stops the program'], a: 1,
     why: 'An if checks its condition first. The blocks inside run only when the answer is true (yes).'},
    {lesson: 7, kind: 'num', q: 'How many times does <b>fire cannon</b> run?', map: ['#######', '#.^..^#', '#S....#', '#######'], dir: 1, prog: 'repeat 4 [ F L iftank [ X ] R ]', a: 2,
     why: 'The rover looks up at 4 squares, but "tank ahead" is true only at the 2 squares with a tank.'},
    {lesson: 7, q: 'The rover faces right. Is the condition <b>tank ahead</b> true or false?', map: ['#S..>#'], dir: 1,
     opts: ['true', 'false'], a: 0,
     why: 'Nothing blocks the line of fire between the rover and the tank, so a tank is ahead: true.'},
    {lesson: 7, q: 'Tanks are below some squares and you have one shell per tank. Which program destroys both tanks?', map: ['#######', '#S....#', '#.v..v#', '#######'], dir: 1,
     opts: [{p: 'repeat 4 [ F R iftank [ X ] L ]'}, {p: 'repeat 4 [ F R X L ]'}, {p: 'repeat 4 [ F L iftank [ X ] R ]'}], a: 0,
     why: 'Facing right, a right turn looks down at the tanks. The if fires only when a tank is there. Firing every time wastes shells, and turning left looks up at rocks.'},
    {lesson: 7, q: 'In <span class="code">if tank ahead [ fire cannon ]</span>, what is the <b>condition</b>?',
     opts: ['fire cannon', 'tank ahead', 'repeat'], a: 1,
     why: 'The condition is the question the if checks: "is a tank ahead?". Fire cannon is the action that runs when it is true.'},
    {lesson: 8, q: 'Same blocks, different order. The rover faces <b>left</b>. Which program destroys the tank?', map: ['###', '#S#', '#v#', '###'], dir: 3,
     opts: [{p: 'L X'}, {p: 'X L'}, {p: 'R X'}], a: 0,
     why: 'Facing left, a left turn points the cannon down at the tank, then fire. X L fires first, at a rock. R X points up at a rock.'},
    {lesson: 8, q: 'Which order of steps destroys the tank?', map: ['######', '#S...#', '####.#', '####v#', '######'], dir: 1,
     opts: [{p: 'F F F R X'}, {p: 'R F F F X'}, {p: 'F F F X R'}], a: 0,
     why: 'Drive to the corner, turn right to face down, then fire. Turning first crashes into a rock, and firing before the turn hits a rock.'},
    {lesson: 8, q: 'Why does the <b>order</b> of the blocks matter?',
     opts: ['the rover runs the blocks from top to bottom, one at a time', 'the rover runs all the blocks at once', 'the order never matters'], a: 0,
     why: 'A program is a sequence. The rover does the first block, then the next, so a turn must come before the fire it aims.'},
    {lesson: 8, q: 'The rover faces <b>up</b>. Tanks are to its left and right. Which program destroys both?', map: ['#####', '#<S>#', '#####'], dir: 0,
     opts: [{p: 'L X R R X'}, {p: 'L X R X'}, {p: 'X L X'}], a: 0,
     why: 'Turn left and fire, then two right turns face the other tank. One right turn only faces up again.'},
    {lesson: 9, q: 'Why put <b>if tank ahead</b> inside a loop?',
     opts: ['so the rover checks again at every step', 'so it checks only once at the start', 'so the rover moves faster'], a: 0,
     why: 'Inside a loop, the if runs every time around, so the rover checks each square it reaches.'},
    {lesson: 9, kind: 'num', q: 'How many times does <b>move forward</b> run before the loop stops?', map: ['##########', '#S.......#', '#..v...v.#', '##########'], dir: 1, prog: 'untilclear [ F R iftank [ X ] L ]', a: 6,
     why: 'The last tank is below the 6th square. When it is destroyed, no tanks are left and the loop stops.'},
    {lesson: 9, q: 'Tanks are above and below the road. Which patrol destroys both?', map: ['#######', '#..^..#', '#S....#', '#.v...#', '#######'], dir: 1,
     opts: [{p: 'untilclear [ F L iftank [ X ] R R iftank [ X ] L ]'}, {p: 'untilclear [ F L iftank [ X ] R ]'}, {p: 'untilclear [ F R iftank [ X ] L ]'}], a: 0,
     why: 'Check both ways at every square: look up, then turn right twice to look down. A patrol that looks only one way misses a tank and crashes at the end of the road.'},
    {lesson: 9, kind: 'num', q: 'How many times does <b>fire cannon</b> run?', map: ['#########', '#.^.^.^.#', '#S......#', '#########'], dir: 1, prog: 'untilclear [ F L iftank [ X ] R ]', a: 3,
     why: 'The if is true only at the 3 squares with a tank above, so the rover fires 3 times. Then no tanks are left.'},
    {lesson: 10, q: 'The <b>block limit is 6</b>. Which program fits the limit and destroys every tank?', map: ['#########', '#.^.^.^.#', '#S......#', '#########'], dir: 1, maxBlocks: 6,
     opts: [{p: 'repeat 3 [ F L X R F ]'}, {p: 'F L X R F F L X R F F L X R F'}, {p: 'repeat 3 [ F F L X R ]'}], a: 0,
     why: 'One copy of the pattern is F L X R F. In a repeat that is 6 blocks. Written out 3 times it is 15 blocks, over the limit. F F L X R fires at empty squares.'},
    {lesson: 10, kind: 'num', q: 'How many blocks is this program?', prog: 'repeat 4 [ F L X R ]', a: 5,
     why: 'The repeat is 1 block, plus 4 blocks inside: 1 + 4 = 5 blocks.'},
    {lesson: 10, q: 'What is a <b>pattern</b> in a program?',
     opts: ['a group of steps that happens again and again', 'a tank that moves', 'the last block'], a: 0,
     why: 'A pattern is a group of steps that repeats. Build it once and put it in a repeat.'},
    {lesson: 10, q: 'The <b>block limit is 2</b>. Which program destroys all 4 tanks?', map: ['#S>.>>.>#'], dir: 1, maxBlocks: 2,
     opts: [{p: 'repeat 4 [ X ]'}, {p: 'X X X X'}, {p: 'repeat 3 [ X ]'}], a: 0,
     why: '4 tanks need 4 shells. repeat 4 [ X ] is 2 blocks. X X X X is 4 blocks, over the limit, and repeat 3 leaves a tank.'},
  ],

  // ---------- Quiz (similar to the samples, never the same) ----------
  quiz: [
    {lesson: 7, q: 'When do the blocks inside an <b>if statement</b> run?',
     opts: ['only when the condition is true', 'only when the condition is false', 'every time'], a: 0,
     why: 'The if checks its condition. True: the blocks inside run. False: the rover skips them.'},
    {lesson: 7, kind: 'num', q: 'How many times does <b>fire cannon</b> run?', map: ['########', '#..^.^^#', '#S.....#', '########'], dir: 1, prog: 'repeat 5 [ F L iftank [ X ] R ]', a: 3,
     why: 'The rover looks up at every square, but the if is true only at the 3 squares with a tank.'},
    {lesson: 7, q: 'The rover faces right. A rock is between it and the tank. Is <b>tank ahead</b> true or false?', map: ['#S.#>#'], dir: 1,
     opts: ['true', 'false'], a: 1,
     why: 'The line of fire stops at the rock, so no tank is ahead: false.'},
    {lesson: 7, q: 'Tanks are above some squares and you have one shell per tank. Which program destroys both tanks?', map: ['#######', '#..^.^#', '#S....#', '#######'], dir: 1,
     opts: [{p: 'repeat 4 [ F L X R ]'}, {p: 'repeat 4 [ F L iftank [ X ] R ]'}, {p: 'repeat 4 [ F R iftank [ X ] L ]'}], a: 1,
     why: 'Facing right, a left turn looks up at the tanks, and the if fires only when one is there. Firing every time runs out of shells, and a right turn looks down at rocks.'},
    {lesson: 7, q: 'In <span class="code">if tank ahead [ fire cannon ]</span>, which part runs when the condition is true?',
     opts: ['if', 'tank ahead', 'fire cannon'], a: 2,
     why: 'Tank ahead is the condition. Fire cannon is the block inside, the action that runs when it is true.'},
    {lesson: 8, q: 'The rover faces <b>left</b>. The tank is <b>above</b> it. Which program destroys it?', map: ['###', '#^#', '#S#', '###'], dir: 3,
     opts: [{p: 'L X'}, {p: 'R X'}, {p: 'X R'}], a: 1,
     why: 'Facing left, a right turn points the cannon up at the tank, then fire. X R fires first, at a rock.'},
    {lesson: 8, q: 'Which order of steps destroys the tank?', map: ['######', '#S...#', '####.#', '####.#', '####v#', '######'], dir: 1,
     opts: [{p: 'F F F L X'}, {p: 'F F R F X'}, {p: 'F F F R X'}], a: 2,
     why: 'Drive to the end of the road, turn right to face down, then fire. Turning left faces a rock, and turning too early crashes.'},
    {lesson: 8, q: 'What happens if you put <b>fire cannon</b> before the turn that aims at the tank?',
     opts: ['the shell flies the wrong way and misses the tank', 'the rover turns by itself first', 'nothing changes'], a: 0,
     why: 'The rover runs the blocks in order. It fires the way it faces right now, then turns.'},
    {lesson: 8, q: 'The rover faces <b>right</b>. Tanks are above and below it. Which program destroys both?', map: ['###', '#^#', '#S#', '#v#', '###'], dir: 1,
     opts: [{p: 'L X R R X'}, {p: 'L X R X'}, {p: 'R X L X'}], a: 0,
     why: 'Turn left to face up and fire, then two right turns face down. One turn is not enough to face the other tank.'},
    {lesson: 9, q: 'An <b>if tank ahead</b> that is <b>not</b> inside a loop checks how many times?',
     opts: ['once', 'at every step', 'never'], a: 0,
     why: 'Without a loop, every block runs once, so the if checks only once.'},
    {lesson: 9, kind: 'num', q: 'How many times does <b>move forward</b> run before the loop stops?', map: ['#########', '#S......#', '#...v.v.#', '#########'], dir: 1, prog: 'untilclear [ F R iftank [ X ] L ]', a: 5,
     why: 'The last tank is below the 5th square. When it is destroyed, no tanks are left and the loop stops.'},
    {lesson: 9, q: 'Tanks are above and below the road. Which patrol destroys both?', map: ['#######', '#.^...#', '#S....#', '#...v.#', '#######'], dir: 1,
     opts: [{p: 'untilclear [ F R iftank [ X ] L ]'}, {p: 'untilclear [ F L X R R X L ]'}, {p: 'untilclear [ F L iftank [ X ] R R iftank [ X ] L ]'}], a: 2,
     why: 'Look up and down at every square, and fire only if a tank is there. Without the ifs the rover wastes shells; looking one way misses a tank.'},
    {lesson: 9, kind: 'num', q: 'How many times does <b>turn right</b> run?', map: ['##########', '#S.......#', '#.v.v..v.#', '##########'], dir: 1, prog: 'untilclear [ F R iftank [ X ] L ]', a: 6,
     why: 'The rover turns right once at every square it checks. The last tank is below the 6th square, so the loop stops after 6 checks.'},
    {lesson: 9, q: 'In a patrol, the rover reaches a square with <b>no tank</b>. What does <b>if tank ahead</b> do?',
     opts: ['skips fire cannon and the patrol goes on', 'fires anyway', 'stops the loop'], a: 0,
     why: 'The condition is false, so the blocks inside are skipped. The loop keeps going to the next square.'},
    {lesson: 10, q: 'The <b>block limit is 6</b>. Which program fits the limit and destroys every tank?', map: ['#########', '#S......#', '#.v.v.v.#', '#########'], dir: 1, maxBlocks: 6,
     opts: [{p: 'F R X L F F R X L F F R X L F'}, {p: 'repeat 3 [ F R X L F ]'}, {p: 'repeat 3 [ F R X L ]'}], a: 1,
     why: 'One copy of the pattern is F R X L F. In a repeat that is 6 blocks. Written out it is 15 blocks, over the limit. F R X L fires at empty squares.'},
    {lesson: 10, kind: 'num', q: 'How many blocks is this program?', prog: 'F repeat 3 [ L X R F F ]', a: 7,
     why: 'Move forward (1) + repeat (1) + 5 blocks inside = 7 blocks.'},
    {lesson: 10, q: 'Why use a <b>repeat</b> in a mission with a block limit?',
     opts: ['one copy of the pattern inside a repeat uses fewer blocks', 'a repeat gives the rover more shells', 'a repeat turns the rover'], a: 0,
     why: 'Writing the same steps again and again uses many blocks. One copy in a repeat stays inside the limit.'},
    {lesson: 10, q: 'The <b>block limit is 2</b>. Which program destroys all 3 tanks?', map: ['#S.>>..>#'], dir: 1, maxBlocks: 2,
     opts: [{p: 'X X X'}, {p: 'repeat 2 [ X ]'}, {p: 'repeat 3 [ X ]'}], a: 2,
     why: '3 tanks need 3 shells. repeat 3 [ X ] is 2 blocks. X X X is 3 blocks, over the limit, and repeat 2 leaves a tank.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "What does an <b>if</b> block do? Explain it with the tank: what happens when there is a tank ahead, and what happens when there is not?", "frame": "An if block ____. When there is a tank ahead, ____. When there is no tank ahead, ____.", "points": [ "Explains that an if block checks a condition (asks a yes/no question) before doing something", "Says that when the condition is true (tank ahead), the blocks inside run, such as fire cannon", "Says that when the condition is false (no tank), the blocks inside are skipped and the program goes on" ], "sample": "An if block checks a question first and only runs its blocks when the answer is yes. When there is a tank ahead, the rover runs the blocks inside, like fire cannon. When there is no tank ahead, the rover skips those blocks and keeps going with the rest of the program." }, 
 {"q": "Why is it useful to put an <b>if tank ahead</b> block inside a <b>loop</b>? Describe how the rover moves through a path with tanks in different places.", "frame": "Putting an if inside a loop is useful because ____. Each time the loop runs, the rover ____.", "points": [ "Says the loop repeats the check, so the rover checks for a tank at every step", "Explains that the rover fires only when a tank is there and otherwise moves (or keeps going)", "Says the same short program works even when tanks are in different places or you do not know where they are" ], "sample": "Inside a loop, the if block is checked again every time the loop runs. So at every step the rover looks ahead: if there is a tank it fires the cannon, and if not it moves forward. This way one short program works for any path, even when the tanks are in different places." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
