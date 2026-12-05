// Unit 1 Lesson 1-6 review (Lessons 1-6: repeat and repeat until): study guide content and quiz questions.
// Programs use the classwork letters: F move forward, L turn left, R turn right, C collect crystal,
// "repeat 3 [ F C ]" and "until flag [ F ]" (repeat until at flag). Maps use the game legend:
// # rock, . sand, S rover, * crystal, G flag; dir 0 up, 1 right, 2 down, 3 left.
// Option kinds: plain string (text), {p:'...'} a program drawn as blocks, {b:'F'} one block.
// Question kinds: mc (pick one, a = index) and num (type a number, a = the number).
// tools/review/check.js runs every map question through the game simulator. Run it after any change.
(function(){
const REVIEW = {
  unit: 1, name: 'Unit 1 Lesson 1-6 review', title: 'Loops', lessons: [1, 2, 3, 4, 5, 6],

  // What each lesson taught, with the program shown as its picture.
  recap: [
    {n: 1, title: 'Repeat and collect', idea: 'A <b>program</b> is a list of steps in order. A <b>repeat</b> block runs the blocks inside it again and again.', p: 'repeat 4 [ F C ]'},
    {n: 2, title: 'Repeat practice', idea: '<b>Count first.</b> The number in the repeat matches how many times the pattern happens.', p: 'R repeat 5 [ F C ]'},
    {n: 3, title: 'Repeat patterns', idea: 'Find <b>one copy</b> of the pattern and repeat it. A repeat can go inside a repeat (a <b>nested loop</b>).', p: 'repeat 4 [ repeat 2 [ F C ] R ]'},
    {n: 4, title: 'Repeat until', idea: '<b>Repeat until at flag</b> keeps going and stops by itself at the flag. No counting needed.', p: 'until flag [ F ]'},
    {n: 5, title: 'Repeat until practice', idea: 'Turn to face the flag first, then repeat until. A short pattern can go inside.', p: 'R until flag [ F C ]'},
    {n: 6, title: 'Repeat until patterns', idea: 'Count the part you can count, then use repeat until for the rest. A repeat can go inside repeat until.', p: 'repeat 3 [ F ] R until flag [ F ]'},
  ],

  // Word bank: word, meaning, Spanish, picture (emoji or a program).
  vocab: [
    ['program', 'a list of steps for a computer', 'programa', '📜'],
    ['sequence', 'steps that happen in order, one after another', 'secuencia', '1️⃣ 2️⃣ 3️⃣'],
    ['pattern', 'steps that happen again and again', 'patrón', '🟥🟦 🟥🟦 🟥🟦'],
    ['loop', 'a block that repeats the blocks inside it', 'bucle', '🔁'],
    ['repeat', 'do the same thing again', 'repetir', '🔁 ×3'],
    ['nested loop', 'a loop inside another loop', 'bucle anidado', '🔁 inside 🔁'],
    ['until', 'keep going up to the moment something happens', 'hasta que', '➡️➡️➡️🚩'],
    ['flag', 'the goal square the rover must reach', 'bandera', '🚩'],
    ['infinite loop', 'a loop that never stops', 'bucle infinito', '♾️'],
    ['debug', 'find a mistake and fix it', 'depurar', '🐞🔧'],
    ['algorithm', 'a plan of steps to solve a problem', 'algoritmo', '🗺️'],
    ['efficient', 'does the job with fewer steps', 'eficiente', '⭐⭐⭐'],
  ],

  // Big ideas for the study guide. map/dir draw a board, p draws a program.
  ideas: [
    {title: 'Left and right are from the rover\'s point of view',
     text: 'Look at the way the rover faces. This rover faces <b>down</b>, so its <b>left</b> is the right side of the page.',
     map: ['#####', '#S###', '#.###', '#..G#', '#####'], dir: 2, p: 'F F L F F', note: 'Down, down, then turn left to drive to the right of the page.'},
    {title: 'Count the blocks',
     text: 'A repeat counts as <b>1 block</b>, plus the blocks inside it. Fewer blocks = more stars.',
     p: 'repeat 5 [ F C ]', note: 'F C F C F C F C F C is 10 blocks. With a repeat it is 3 blocks.'},
    {title: 'One copy of the pattern',
     text: 'Underline the part that happens again and again. Build it once, then repeat it.',
     map: ['#######', '#S.####', '##*.###', '###*.##', '####*##', '#######'], dir: 1, p: 'repeat 3 [ F R F C L ]', note: 'One step of the stairs: F R F C L. There are 3 steps.'},
    {title: 'A repeat inside a repeat',
     text: 'The inside repeat does one side. The outside repeat does every side.',
     map: ['#####', '#S**#', '#*#*#', '#***#', '#####'], dir: 1, p: 'repeat 4 [ repeat 2 [ F C ] R ]', note: '4 sides × 2 crystals = 8 crystals with only 5 blocks.'},
    {title: 'Repeat or repeat until?',
     text: 'Use <b>repeat</b> when you can count. Use <b>repeat until at flag</b> when you don\'t know how far it is. The rover checks for the flag after every step and stops the moment it gets there.',
     map: ['##########', '#S......G#', '##########'], dir: 1, p: 'until flag [ F ]', note: 'Works for any distance. Only 2 blocks.'},
    {title: 'Watch out for infinite loops',
     text: 'If the blocks inside never move the rover to the flag, the loop never stops.',
     p: 'until flag [ L ]', note: 'Turning on the spot never reaches the flag. This is an infinite loop.'},
    {title: 'Count first, then until',
     text: 'Use a plain repeat for the part you can count. Use repeat until for the last part.',
     map: ['#######', '#S***.#', '#####.#', '#####G#', '#######'], dir: 1, p: 'repeat 3 [ F C ] F R until flag [ F ]', note: 'Count 3 crystals, move, turn, then go until the flag.'},
  ],

  // Say it and write it: each blank is filled from the word bank (fillBank). The study guide checks them (1 point a blank).
  fillBank: ['moves forward', 'collects', 'turns', 'pattern', 'repeat', 'until', 'flag', 'how many times', 'crashes'],
  fill: [
    {s: 'The rover ____ one square. Then it ____ the crystal.', a: ['moves forward', 'collects']},
    {s: 'F C F C F C is a ____. I build F C once and ____ it 3 times.', a: ['pattern', 'repeat']},
    {s: 'I use repeat ____ at flag because I don\'t know ____ the rover must move.', a: ['until', 'how many times']},
    {s: 'The program has a bug: the rover ____ into a rock. To fix it, I add a block that ____ the rover.', a: ['crashes', 'turns']},
  ],

  // Quiz vocabulary: pick the word for each meaning (the study guide asks the other way round).
  quizVocab: [
    {m: 'steps that happen in order, one after another', opts: ['sequence', 'flag', 'debug'], a: 0},
    {m: 'a block that repeats the blocks inside it', opts: ['algorithm', 'loop', 'flag'], a: 1},
    {m: 'a loop inside another loop', opts: ['infinite loop', 'sequence', 'nested loop'], a: 2},
    {m: 'a loop that never stops', opts: ['infinite loop', 'pattern', 'program'], a: 0},
    {m: 'the goal square the rover must reach', opts: ['loop', 'flag', 'efficient'], a: 1},
    {m: 'find a mistake and fix it', opts: ['repeat', 'until', 'debug'], a: 2},
    {m: 'a plan of steps to solve a problem', opts: ['algorithm', 'nested loop', 'flag'], a: 0},
    {m: 'does the job with fewer steps', opts: ['pattern', 'efficient', 'debug'], a: 1},
  ],
  // Quiz sentences: blanks filled from fillBank, like the study guide.
  quizFill: [
    {s: 'There are 5 crystals in a row, so I ____ F C 5 times. Each time, the rover ____ a crystal.', a: ['repeat', 'collects']},
    {s: 'A rock is right in front of the rover. If the rover ____, it ____ into the rock.', a: ['moves forward', 'crashes']},
    {s: 'R F C R F C R F C is a ____. Each time, the rover ____ right first.', a: ['pattern', 'turns']},
  ],
  // Quiz look-alikes: for these program questions (by place in quiz, from 0) each student gets the original or one of these,
  // with different numbers and a different answer. Picked from the student's account, so it stays the same on reload.
  quizVariants: {
    2: [
      {lesson: 2, kind: 'num', q: 'There are 8 crystals in a row. The program is <span class="code">repeat 3 [ F C ]</span>. How many crystals are <b>left</b>?', map: ['###########', '#S********#', '###########'], dir: 1, prog: 'repeat 3 [ F C ]', a: 5,
       why: 'The repeat runs 3 times and collects 3 crystals. 8 − 3 = 5 are left.'},
      {lesson: 2, kind: 'num', q: 'There are 6 crystals in a row. The program is <span class="code">repeat 4 [ F C ]</span>. How many crystals are <b>left</b>?', map: ['#########', '#S******#', '#########'], dir: 1, prog: 'repeat 4 [ F C ]', a: 2,
       why: 'The repeat runs 4 times and collects 4 crystals. 6 − 4 = 2 are left.'},
    ],
    4: [
      {lesson: 2, kind: 'num', q: 'How many blocks is this program?', prog: 'L repeat 5 [ F F C ]', a: 5,
       why: 'Turn left (1) + repeat (1) + 3 blocks inside = 5 blocks.'},
      {lesson: 2, kind: 'num', q: 'How many blocks is this program?', prog: 'repeat 3 [ F C R ] F F', a: 6,
       why: 'Repeat (1) + 3 blocks inside + 2 move forward blocks after it = 6 blocks.'},
    ],
    6: [
      {lesson: 3, kind: 'num', q: 'How many crystals does this program collect?', prog: 'repeat 3 [ repeat 3 [ F C ] R ]', a: 9,
       why: 'The inside repeat collects 3 crystals. The outside repeat runs it 3 times: 3 × 3 = 9.'},
      {lesson: 3, kind: 'num', q: 'How many crystals does this program collect?', prog: 'repeat 4 [ repeat 3 [ F C ] R ]', a: 12,
       why: 'The inside repeat collects 3 crystals. The outside repeat runs it 4 times: 4 × 3 = 12.'},
    ],
    9: [
      {lesson: 4, kind: 'num', q: 'How many times does <b>move forward</b> run?', map: ['#########', '#S.....G#', '#########'], dir: 1, prog: 'until flag [ F ]', a: 6,
       why: 'The flag is 6 squares away. The loop stops the moment the rover is on the flag.'},
      {lesson: 4, kind: 'num', q: 'How many times does <b>move forward</b> run?', map: ['#############', '#S.........G#', '#############'], dir: 1, prog: 'until flag [ F ]', a: 10,
       why: 'The flag is 10 squares away. The loop stops the moment the rover is on the flag.'},
    ],
  },

  // Quiz points (total 100): each program question, each vocabulary word, each sentence blank.
  quizPoints: {question: 4, vocab: 2, blank: 2},

  // Study guide points (total 100): each sample question, each vocabulary word, each sentence blank.
  points: {sample: 4, vocab: 2, blank: 1},

  tips: ['Find the rover and the way it faces.', 'Trace the program with your finger, one block at a time.', 'Count crystals and steps before you pick a number.', 'Read every answer before you choose.'],

  // ---------- Study guide sample questions (each has a twin in the quiz) ----------
  samples: [
    {lesson: 1, q: 'Which program collects all 3 crystals?', map: ['######', '#S***#', '######'], dir: 1,
     opts: [{p: 'repeat 3 [ C F ]'}, {p: 'repeat 3 [ F C ]'}, {p: 'repeat 2 [ F C ]'}], a: 1,
     why: 'Move first, then collect. The rover starts on an empty square, so collect must come after move forward. 3 crystals means repeat 3.'},
    {lesson: 1, q: 'The rover faces <b>down</b>. Which block turns it to face the <b>right side of the page</b>?', map: ['###', '#S#', '###'], dir: 2,
     opts: [{b: 'L'}, {b: 'R'}, {b: 'F'}], a: 0,
     why: 'Left and right are from the rover\'s point of view. When the rover faces down, its left is the right side of the page.'},
    {lesson: 2, kind: 'num', q: 'There are 6 crystals in a row. The program is <span class="code">repeat 4 [ F C ]</span>. How many crystals are <b>left</b>?', map: ['#########', '#S******#', '#########'], dir: 1, prog: 'repeat 4 [ F C ]', a: 2,
     why: 'The repeat runs 4 times, so it collects 4 crystals. 6 − 4 = 2 are left.'},
    {lesson: 2, q: 'Rewrite <span class="code">F C F C F C F C F C F C</span> with a repeat.',
     opts: [{p: 'repeat 12 [ F C ]'}, {p: 'repeat 6 [ F C ]'}, {p: 'repeat 6 [ F ] C'}], a: 1,
     why: 'One copy of the pattern is F C. It happens 6 times (12 blocks ÷ 2 blocks in each copy = 6).'},
    {lesson: 2, kind: 'num', q: 'How many blocks is this program?', prog: 'repeat 5 [ F F C ]', a: 4,
     why: 'The repeat is 1 block, plus 3 blocks inside: 1 + 3 = 4 blocks.'},
    {lesson: 3, q: 'What is <b>one copy</b> of the pattern in <span class="code">F R F C L F R F C L F R F C L</span>?',
     opts: [{p: 'F R F'}, {p: 'F R F C L'}, {p: 'F C L F R'}], a: 1,
     why: 'F R F C L happens 3 times in a row. So the program is repeat 3 [ F R F C L ].'},
    {lesson: 3, kind: 'num', q: 'How many crystals does this program collect?', prog: 'repeat 3 [ repeat 4 [ F C ] R ]', a: 12,
     why: 'The inside repeat collects 4 crystals. The outside repeat runs it 3 times: 3 × 4 = 12.'},
    {lesson: 3, q: 'Which program collects every crystal?', map: ['######', '#S*###', '##.*##', '###.*#', '######'], dir: 1,
     opts: [{p: 'repeat 2 [ F C R F L ]'}, {p: 'F C repeat 2 [ R F L F C ]'}, {p: 'repeat 3 [ F C ]'}], a: 1,
     why: 'Collect the first crystal, then each step is: turn right, move, turn left, move, collect. That step happens 2 times.'},
    {lesson: 4, kind: 'num', q: 'How many times does <b>move forward</b> run?', map: ['########', '#S....G#', '########'], dir: 1, prog: 'until flag [ F ]', a: 5,
     why: 'The flag is 5 squares away. The loop stops the moment the rover is on the flag.'},
    {lesson: 4, q: 'Which program <b>never stops</b> (an infinite loop)?',
     opts: [{p: 'until flag [ F ]'}, {p: 'until flag [ L ]'}, {p: 'until flag [ F C ]'}], a: 1,
     why: 'Turning left only spins the rover on the spot. It never moves, so it never reaches the flag.'},
    {lesson: 4, q: 'Which loop should you use? <i>"Walk until you reach the door."</i>',
     opts: ['repeat 10 times', 'repeat until', 'no loop'], a: 1,
     why: 'You stop when something happens (you reach the door), not after a number. That is repeat until.'},
    {lesson: 5, q: 'The rover faces <b>up</b>. The flag is to the right. Which program reaches the flag?', map: ['#######', '#S...G#', '#######'], dir: 0,
     opts: [{p: 'until flag [ F ]'}, {p: 'L until flag [ F ]'}, {p: 'R until flag [ F ]'}], a: 2,
     why: 'Turn right first so the rover faces the flag. Then move forward until it reaches the flag.'},
    {lesson: 5, q: 'Which program collects all the crystals and reaches the flag?', map: ['#########', '#S*.*.*G#', '#########'], dir: 1,
     opts: [{p: 'until flag [ F C ]'}, {p: 'until flag [ F C F ]'}, {p: 'until flag [ F ]'}], a: 1,
     why: 'The pattern is crystal, gap: F C F. The empty squares have nothing to collect, so until flag [ F C ] stops with an error.'},
    {lesson: 5, q: 'Which program climbs the stairs to the flag?', map: ['######', '####G#', '###..#', '##..##', '#S.###', '######'], dir: 1,
     opts: [{p: 'until flag [ F R F L ]'}, {p: 'until flag [ F L F R ]'}, {p: 'until flag [ L F ]'}], a: 1,
     why: 'Each step goes up: move, turn left (up), move, turn right. Repeat until the rover reaches the flag.'},
    {lesson: 6, q: 'Which program matches <span class="code">F C F C F C R F F F F</span> when the flag is at the end?',
     opts: [{p: 'repeat 3 [ F C ] R until flag [ F ]'}, {p: 'until flag [ F C R ]'}, {p: 'repeat 3 [ F C R F ]'}], a: 0,
     why: 'Count the first part (3 crystals). Turn once. Then go until the flag for the last part.'},
    {lesson: 6, kind: 'num', q: 'How many times does <b>turn right</b> run before the rover stops?', map: ['######', '#S...#', '#.##.#', '#.##.#', '#G...#', '######'], dir: 1, prog: 'until flag [ repeat 3 [ F ] R ]', a: 2,
     why: 'Right 3, turn. Down 3, turn. Left 3: the rover is on the flag and stops before the third turn.'},
    {lesson: 6, q: 'Which program collects both crystals and reaches the flag?', map: ['######', '#S**.#', '####.#', '####G#', '######'], dir: 1,
     opts: [{p: 'until flag [ F C ]'}, {p: 'repeat 2 [ F C ] R until flag [ F ]'}, {p: 'repeat 2 [ F C ] F R until flag [ F ]'}], a: 2,
     why: 'Count the 2 crystals, move to the corner, turn right, then go until the flag. Turning before the corner makes the rover crash.'},
  ],

  // ---------- Quiz (similar to the samples, never the same) ----------
  quiz: [
    {lesson: 1, q: 'Which program collects all 4 crystals?', map: ['#######', '#S****#', '#######'], dir: 1,
     opts: [{p: 'repeat 4 [ F ]'}, {p: 'repeat 3 [ F C ]'}, {p: 'repeat 4 [ F C ]'}, {p: 'repeat 4 [ C F ]'}], a: 2,
     why: 'Move, then collect, 4 times. repeat 4 [ F ] never collects, and C F tries to collect on the empty start square.'},
    {lesson: 1, q: 'The rover faces <b>left</b>. Which block turns it to face the <b>top of the page</b>?', map: ['###', '#S#', '###'], dir: 3,
     opts: [{b: 'L'}, {b: 'R'}, {b: 'F'}], a: 1,
     why: 'Facing left on the page, the rover\'s right hand points up. So turn right.'},
    {lesson: 2, kind: 'num', q: 'There are 7 crystals in a row. The program is <span class="code">repeat 4 [ F C ]</span>. How many crystals are <b>left</b>?', map: ['##########', '#S*******#', '##########'], dir: 1, prog: 'repeat 4 [ F C ]', a: 3,
     why: 'The repeat runs 4 times and collects 4 crystals. 7 − 4 = 3 are left.'},
    {lesson: 2, q: 'Rewrite <span class="code">F F C F F C F F C F F C</span> with a repeat.',
     opts: [{p: 'repeat 4 [ F F C ]'}, {p: 'repeat 12 [ F F C ]'}, {p: 'repeat 4 [ F C ]'}, {p: 'repeat 3 [ F F C ]'}], a: 0,
     why: 'One copy of the pattern is F F C. It happens 4 times.'},
    {lesson: 2, kind: 'num', q: 'How many blocks is this program?', prog: 'R repeat 6 [ F C ]', a: 4,
     why: 'Turn right (1) + repeat (1) + 2 blocks inside = 4 blocks.'},
    {lesson: 3, q: 'What is <b>one copy</b> of the pattern in <span class="code">F L F C R F L F C R</span>?',
     opts: [{p: 'F L F C R'}, {p: 'F L'}, {p: 'F C R F L'}], a: 0,
     why: 'F L F C R happens 2 times. So the program is repeat 2 [ F L F C R ].'},
    {lesson: 3, kind: 'num', q: 'How many crystals does this program collect?', prog: 'repeat 4 [ repeat 2 [ F C ] L ]', a: 8,
     why: 'The inside repeat collects 2 crystals. The outside repeat runs it 4 times: 4 × 2 = 8.'},
    {lesson: 3, q: 'Which program is the same as <span class="code">F C F C R F C F C R F C F C R</span>?',
     opts: [{p: 'repeat 2 [ repeat 3 [ F C ] R ]'}, {p: 'repeat 3 [ repeat 2 [ F C ] R ]'}, {p: 'repeat 3 [ F C R ]'}], a: 1,
     why: 'One copy is F C F C R, which is repeat 2 [ F C ] R. It happens 3 times.'},
    {lesson: 3, q: 'Which program collects every crystal?', map: ['#######', '#S*####', '##.*###', '###.*##', '####.*#', '#######'], dir: 1,
     opts: [{p: 'F C repeat 3 [ R F L F C ]'}, {p: 'repeat 3 [ F C R F L ]'}, {p: 'F C repeat 3 [ L F R F C ]'}], a: 0,
     why: 'Collect the first crystal. Each step down the stairs is turn right, move, turn left, move, collect. There are 3 steps.'},
    {lesson: 4, kind: 'num', q: 'How many times does <b>move forward</b> run?', map: ['###########', '#S.......G#', '###########'], dir: 1, prog: 'until flag [ F ]', a: 8,
     why: 'The flag is 8 squares away. The loop stops the moment the rover is on the flag.'},
    {lesson: 4, q: 'Which program <b>never stops</b> (an infinite loop)?',
     opts: [{p: 'until flag [ F F ]'}, {p: 'repeat 4 [ R ]'}, {p: 'until flag [ R L ]'}], a: 2,
     why: 'Turn right, then turn left: the rover spins back and never moves. repeat 4 [ R ] stops after 4 turns.'},
    {lesson: 4, q: 'Which loop should you use? <i>"Do 15 jumping jacks."</i>',
     opts: ['repeat 15 times', 'repeat until', 'no loop'], a: 0,
     why: 'You know the number (15), so a plain repeat is the best choice.'},
    {lesson: 5, q: 'The rover faces <b>down</b>. The flag is to the <b>left side of the page</b>. Which program reaches the flag?', map: ['#######', '#G...S#', '#######'], dir: 2,
     opts: [{p: 'L until flag [ F ]'}, {p: 'R until flag [ F ]'}, {p: 'until flag [ R F ]'}], a: 1,
     why: 'Facing down, the rover\'s right is the left side of the page. Turn right once, then go until the flag.'},
    {lesson: 5, q: 'Which program drives down the stairs to the flag?', map: ['######', '#S.###', '##..##', '###..#', '####G#', '######'], dir: 1,
     opts: [{p: 'until flag [ F R F L ]'}, {p: 'until flag [ F L F R ]'}, {p: 'until flag [ R F ]'}], a: 0,
     why: 'Each step: move, turn right (down), move, turn left. Repeat until the rover reaches the flag.'},
    {lesson: 5, q: 'The rover faces <b>left</b>. Which program collects the crystals on the way to the flag?', map: ['###', '#G#', '#*#', '#*#', '#S#', '###'], dir: 3,
     opts: [{p: 'L until flag [ F C ]'}, {p: 'R until flag [ F ]'}, {p: 'R until flag [ F C ]'}], a: 2,
     why: 'Facing left, a right turn faces up. Then move and collect until the flag. R until flag [ F ] reaches the flag but leaves the crystals.'},
    {lesson: 6, q: 'Which program matches <span class="code">F F F L F C F C F C F C</span> when the flag is at the end?',
     opts: [{p: 'until flag [ F F F L ]'}, {p: 'repeat 3 [ F ] L until flag [ F C ]'}, {p: 'repeat 3 [ F L ] until flag [ C ]'}], a: 1,
     why: 'Count the first part (3 moves). Turn left once. Then F C again and again until the flag.'},
    {lesson: 6, kind: 'num', q: 'How many times does <b>move forward</b> run before the rover stops?', map: ['#####', '#S..#', '#.#.#', '#G..#', '#####'], dir: 1, prog: 'until flag [ repeat 2 [ F ] R ]', a: 6,
     why: 'Right 2, turn. Down 2, turn. Left 2: the rover is on the flag. 2 + 2 + 2 = 6.'},
    {lesson: 6, q: 'Which program collects every crystal and reaches the flag?', map: ['##########', '#S.*.*.*G#', '##########'], dir: 1,
     opts: [{p: 'until flag [ F C ]'}, {p: 'repeat 3 [ F F C ]'}, {p: 'until flag [ F F C ]'}], a: 2,
     why: 'Gap, crystal, gap, crystal: one copy is F F C. Repeat until the flag. repeat 3 [ F F C ] collects every crystal but stops before the flag.'},
  ],
};
// Part 4 of the quiz: written answers. The AI coach on the Teacher Dashboard suggests a score (1 point for each item in points)
// and feedback; the teacher can change any score. frame = sentence frame for English learners. assets/ai/reviews.json is built
// from this by node tools/ai/build-reviews.js.
REVIEW.quizOpen = [ 
 {"q": "Why do programmers use a <b>repeat</b> loop instead of putting the same blocks in a row many times? Give an example from the Rover lessons.", "frame": "Programmers use a repeat loop because ____. For example, ____.", "points": [ "Says a loop runs the same blocks again (more than once) so you do not have to write or drag them many times", "Gives a second benefit, such as a shorter program, fewer blocks, fewer mistakes, or easier to change the number of times", "Gives a concrete example, such as repeat 4 times [move forward] or a path with the same steps over and over" ], "sample": "A repeat loop runs the blocks inside it again and again, so I only add the blocks one time. This makes the program shorter and easier to fix, because I can change one number instead of many blocks. For example, repeat 4 times [move forward, collect crystal] collects four crystals in a row." }, 
 {"q": "Explain the difference between <b>repeat 3 times</b> and <b>repeat until at flag</b>. When is repeat until the better choice?", "frame": "Repeat 3 times ____, but repeat until at flag ____. Repeat until is better when ____.", "points": [ "Explains that repeat 3 times runs a set number of times (exactly 3)", "Explains that repeat until keeps running until a condition is true (the rover reaches the flag), so the number of times is not written in the program", "Says repeat until is better when you do not know or do not want to count how many times, or when the path length changes" ], "sample": "Repeat 3 times always runs the blocks inside exactly 3 times. Repeat until at flag keeps running the blocks until the rover is at the flag, and then it stops. Repeat until is better when I do not know how many steps the path has, or when the path is long and counting is hard." }
];

if (typeof module !== 'undefined') module.exports = REVIEW; else window.REVIEW = REVIEW;
})();
