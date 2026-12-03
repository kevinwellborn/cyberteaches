// Medium level overrides for the teacher resources (see build.js). Same shape as lessons-easy.js: each entry replaces the
// puzzle-based pieces of a lesson (together, write, exit, plan text that names puzzles). Traces, Part C, vocabulary,
// standards, warm-ups, concepts and ELL practice are shared with the Hard level.
// Puzzle numbers (k) refer to the Medium puzzles in academy/course.js.
const code = s => `<span class="code">${s}</span>`;

module.exports = {
1: {
  together: [{ k: 2, ask: 'Count the crystals. What goes in the repeat?', note: 'Puzzle 1.2: four crystals, so repeat 4 [ F C ].' }, { k: 6, ask: 'Two crystals, turn right. Two crystals, turn right. Can a repeat go inside a repeat?', note: 'Puzzle 1.6: the inside repeat collects 2 crystals, the outside repeat does that 3 times with a turn.' }],
  write: [{ k: 3, q: 'The rover faces <b>down</b>. There is an empty square before each crystal. Write the shortest program.' }, { k: 4, q: 'Collect the top row, turn right, and collect the 2 crystals going down.' }],
  exit: { q: 'There are 5 crystals in a row, right next to the rover. Write the shortest program.', a: `${code('repeat 5 [ F C ]')} · 3 blocks` },
  plan: {
    direct: 'Define program and sequence. Introduce the map and blocks; stress that left and right are from the rover\'s point of view. Solve puzzle 1.1 together (F F F C). Show the 8-block program for puzzle 1.2, find the pattern, and replace it with <span class="code">repeat 4 [ F C ]</span> (3 blocks).',
    guided: 'Pairs find the pattern in puzzle 1.3 before the reveal (<span class="code">repeat 2 [ F F C ]</span>), then try a repeat inside a repeat in puzzle 1.6. Review the debugging tips.',
    closure: 'Exit ticket: five crystals in a row. Answer: <span class="code">repeat 5 [ F C ]</span>, 3 blocks.',
    extension: 'aim for 3 stars on every puzzle; try puzzles 1.8 (big steps) and 1.9 (crystal star) and explain the pattern to a partner; swap Part D designs with a partner.',
  },
},
2: {
  together: [{ k: 1, ask: 'Count the crystals. What goes in the repeat?', note: 'Puzzle 2.1: five crystals, one repeat.' }, { k: 5, ask: 'There is a space before each crystal. What is the pattern now?', note: 'Puzzle 2.5: the pattern is F F C. Give pairs a minute first.' }],
  write: [{ k: 6, q: 'The rover faces <b>up</b>. Turn first, then collect the row.' }, { k: 9, q: 'Walk past the empty squares, then collect the 3 crystals. Use two repeats.' }],
  exit: { q: 'There are 6 crystals in a row, right next to the rover. Write the shortest program.', a: `${code('repeat 6 [ F C ]')} · 3 blocks` },
  plan: {
    direct: 'Review the repeat block. Model counting crystals with your finger before setting the repeat number (5 crystals = <span class="code">repeat 5 [ F C ]</span>). Show a turn that happens once, before the repeat (puzzle 2.6), and the crystals that are 3 squares apart (puzzle 2.7).',
    guided: 'Solve puzzle 2.1 together, then pairs find the F F C pattern in puzzle 2.5 before the reveal. Review the debugging tips.',
    closure: 'Exit ticket: six crystals in a row. Answer: <span class="code">repeat 6 [ F C ]</span>, 3 blocks.',
    extension: 'solve puzzles 2.8 and 2.10 (a turn between two repeats) and compare programs with a partner.',
  },
},
3: {
  together: [{ k: 1, ask: 'Crystal, gap, crystal, gap. What is one copy of the pattern?', note: 'Puzzle 3.1: the pattern is F C F.' }, { k: 4, ask: 'Three crystals, turn. Three crystals, turn. How can a repeat go inside a repeat?', note: 'Puzzle 3.4: outer repeat 4, inner repeat 3.' }],
  write: [{ k: 2, q: 'Climb the little steps and collect the crystal on each step.' }, { k: 9, q: 'Collect the bottom row and the column going up. Challenge: use a repeat inside a repeat.' }],
  exit: { q: 'What does this program do? How many blocks is it?', show: code('repeat 4 [ repeat 3 [ F C ] R ]'), a: 'The rover drives around a square, 3 crystals on each side · 5 blocks' },
  plan: {
    direct: 'Show a pattern with a turn in it using puzzle 3.2 (little steps): trace one step with your finger, then repeat it. Introduce a repeat inside a repeat with puzzle 3.4 (small square): the inner repeat does one side, the outer repeat does all four sides.',
    guided: 'Solve puzzle 3.1 together (pattern F C F), then pairs work on puzzle 3.4 before the reveal. Review the debugging tips.',
    extension: 'solve puzzles 3.8 (rectangle) and 3.10 (climbing stairs) and explain the two numbers of a nested repeat to a partner.',
  },
},
4: {
  together: [{ k: 2, ask: 'Collect every crystal on the way to the flag.', note: 'Puzzle 4.2: repeat until at flag [F C].' }, { k: 4, ask: 'Stairs all the way down. What is one step?', note: 'Puzzle 4.4: one step is F R F L.' }],
  write: [{ k: 3, q: 'Drive 3 squares, turn right, then keep going to the flag.' }, { k: 8, q: 'Collect the crystals first, then drive to the flag.' }],
  exit: { q: 'Why is repeat until at flag better than repeat 3 times when you don\'t know how far the flag is?', a: 'It stops by itself at the flag, so it works for any distance. You don\'t need to count.' },
  plan: {
    direct: 'Introduce repeat until at flag with puzzle 4.1. Show an infinite loop (only turning) and ask what is missing. Show "count first, then until" with puzzle 4.3 and a repeat inside the until loop with puzzle 4.7.',
    guided: 'Solve puzzle 4.2 together, then pairs find one step of the stairs in puzzle 4.4 before the reveal.',
    extension: 'try puzzle 4.9 (back and forth) and 4.10 (climb, then dash) and explain the pattern to a partner.',
  },
},
5: {
  together: [{ k: 4, ask: 'The rover faces up, but the flag is to the right. What first?', note: 'Puzzle 5.4: turn right, then repeat until at flag [F].' }, { k: 8, ask: 'Steps down to the flag. What goes inside the loop?', note: 'Puzzle 5.8: F R F L inside the loop.' }],
  write: [{ k: 7, q: 'Drive 2 squares, turn, then keep going to the flag.' }, { k: 10, q: 'Collect the 2 crystals, turn left, then drive to the flag.' }],
  exit: { q: 'The rover faces up. The flag is 8 squares to its right. Write the program.', a: `${code('R until flag [ F ]')} · 3 blocks` },
  plan: {
    direct: 'Review repeat until at flag. Show that the direction matters (puzzles 5.2 and 5.3) and that you can turn first (puzzle 5.4). Show count, then until (puzzle 5.7).',
    guided: 'Solve puzzle 5.4 (turn, then go) together, then pairs find one step of the stairs in puzzle 5.8 before the reveal.',
    extension: 'try puzzle 5.9 (up the stairs) and 5.10 (corner then dash) for 3 stars.',
  },
},
6: {
  together: [{ k: 3, ask: 'Two crystals, a gap, two crystals, a gap… What goes inside the loop?', note: 'Puzzle 6.3: F C F C F.' }, { k: 7, ask: 'Drive around the rock, 3 crystals on each side, and stop at the flag.', note: 'Puzzle 6.7: repeat until at flag [ repeat 3 [F C] R ].' }],
  write: [{ k: 2, q: 'Each step of the stairs is two squares wide. Drive to the flag.' }, { k: 5, q: 'Collect the crystals along the top, then turn and collect down to the flag.' }],
  exit: { q: 'What does this program do?', show: code('until flag [ repeat 3 [ F ] R ]'), a: 'It drives 3 squares and turns right, again and again, until it reaches the flag (a square path).' },
  plan: {
    direct: 'Show a pattern inside repeat until at flag with puzzle 6.3, and "count first, then until" with puzzle 6.5. Show a repeat inside the until loop with puzzle 6.1.',
    guided: 'Solve puzzle 6.3 together, then pairs solve puzzle 6.7 before the reveal.',
    extension: 'try puzzle 6.9 (crystal U-turn) and 6.10 (rectangle to flag) and explain the two repeats to a partner.',
  },
},
7: {
  together: [{ k: 5, ask: 'Some squares have a tank above them, some don\'t. When should the rover fire?', note: 'Puzzle 7.5: repeat 4 [ F L if tank [X] R ]. Firing with no tank wastes a shell.' }, { k: 9, ask: 'Tanks are hidden above some squares. Patrol until no tanks are left.', note: 'Puzzle 7.9: until no tanks [ F L if tank [X] R ].' }],
  write: [{ k: 3, q: 'Drive to the corner, face the tank, and fire. Use a repeat.' }, { k: 4, q: 'Drive along the road, turn twice, and destroy the tank at the end.' }],
  plan: {
    direct: 'Show drive mode (puzzle 7.1), then fire cannon (puzzle 7.2) and driving before firing (puzzle 7.3). Introduce if tank ahead (puzzle 7.5) and repeat until no tanks left (puzzle 7.9).',
    guided: 'Solve puzzle 7.5 together, then pairs solve puzzle 7.9 before the reveal.',
    extension: 'try puzzle 7.6 (auto-pilot) and 7.10 (fortress) and explain to a partner why the rover must keep moving.',
  },
},
8: {
  together: [{ k: 5, ask: 'Drive to the corner, then face the tank.', note: 'Puzzle 8.5: repeat 3 [F], turn left, fire.' }, { k: 10, ask: 'Stop under each tank and fire up. What is the pattern?', note: 'Puzzle 8.10: repeat 3 [ F F L X R ].' }],
  write: [{ k: 4, q: 'The tank is behind the rover. Turn around and fire.' }, { k: 6, q: 'One tank above, one below. Destroy both with 5 blocks.' }],
  plan: {
    direct: 'Model aiming: turn until the rover faces the tank, then fire. Show a turn-around (puzzle 8.4), a drive-then-fire pattern (puzzle 8.5), and tanks in three directions (puzzle 8.7).',
    guided: 'Solve puzzle 8.5 together, then pairs solve puzzle 8.10 before the reveal.',
    extension: 'try puzzle 8.7 (three directions) with a repeat and explain why repeat 3 [ X R ] works.',
  },
},
9: {
  together: [{ k: 2, ask: 'The tanks are below the road this time. Which way does the rover look?', note: 'Puzzle 9.2: turn right to look down, then left to face the road again.' }, { k: 7, ask: 'Two tanks block the road to the flag. Clear them, then drive.', note: 'Puzzle 9.7: until no tanks [X], then until flag [F].' }],
  write: [{ k: 3, q: 'Patrol the road, checking above, until no tanks are left.' }, { k: 10, q: 'Patrol the road, checking below, until no tanks are left.' }],
  plan: {
    direct: 'Model a patrol with puzzle 9.2 and a spin with puzzle 9.5. Show clearing the road then driving on (puzzle 9.7) and checking both sides (puzzle 9.6).',
    guided: 'Solve puzzle 9.2 (tanks below) together, then pairs solve puzzle 9.7 before the reveal.',
    extension: 'try puzzle 9.8 (patrol the corner) with a repeat inside a repeat.',
  },
},
10: {
  together: [{ k: 3, ask: 'A tank above every square. 4 shells. Limit: 9 blocks.', note: 'Puzzle 10.3: repeat 4 [ F L X R ].' }, { k: 9, ask: 'Only some squares have a tank. One shell per tank. What do you need?', note: 'Puzzle 10.9: if tank ahead inside the patrol, so no shells are wasted.' }],
  write: [{ k: 4, q: 'Tanks below every other square. 3 shells. Limit: 10 blocks.', goal: true }, { k: 10, q: 'Clear the top road, turn, clear the side road. 4 shells. Limit: 12 blocks.', goal: true }],
  exit: { q: 'There are 8 tanks in a row and a limit of 4 blocks. Write a program that fits.', a: `${code('repeat 8 [ X ]')} · 2 blocks` },
  plan: {
    direct: 'Introduce the shell and block limits with puzzle 10.1, explain the star rules, and model a nested repeat with puzzle 10.5.',
    guided: 'Solve puzzle 10.3 together, then pairs plan puzzle 10.9 before the reveal.',
    extension: 'try puzzle 10.8 (stop and spin) and 10.10 (final mission) within the block limit.',
  },
},
11: {
  together: [{ k: 3, ask: 'Only some squares have a crystal. When should the rover collect?', note: 'Puzzle 11.3: move forward, then if crystal here, collect.' }, { k: 2, ask: 'The road turns right, then left. What should the rover check?', note: 'Puzzle 11.2: if path ahead [F] else [ if path left [L] else [R] ].' }],
  write: [{ k: 7, q: 'If there is a crystal, collect it. Else, move forward.' }, { k: 4, q: 'Fire at tanks, move when the path is open, and turn right at walls.' }],
  plan: {
    direct: 'Introduce if / else with a road that turns (puzzle 11.1) and show a nested if / else for a road that turns both ways (puzzle 11.2).',
    guided: 'Solve puzzle 11.3 (crystal check) together, then pairs solve puzzle 11.2 before the reveal.',
    extension: 'try puzzle 11.9 (right-hand rule) and 11.10 (grand finale) and explain the order of the checks.',
  },
},
12: {
  together: [{ k: 2, ask: 'This road turns left. What goes in the else part?', note: 'Puzzle 12.2: if path ahead [F] else [L].' }, { k: 5, ask: 'Tanks on the road. Fire or move?', note: 'Puzzle 12.5: if tank ahead [X] else [F].' }],
  write: [{ k: 1, q: 'Turn right at the wall. Reach the flag.' }, { k: 8, q: 'Fire at the tank and turn right at the wall.' }],
  plan: {
    direct: 'Review if / else with one question at a time. Show the crystal check and the corner together (puzzle 12.7) and a road that turns both ways (puzzle 12.6).',
    guided: 'Solve puzzle 12.2 (turn left) together, then pairs solve puzzle 12.5 before the reveal.',
    extension: 'try puzzle 12.9 (zigzag maze) and 12.10 (crystal maze) for 3 stars.',
  },
},
13: {
  together: [{ k: 2, ask: 'Follow the spiral all the way to the flag in the middle.', note: 'Puzzle 13.2: if path ahead [F] else [R], only 4 blocks.' }, { k: 9, ask: 'Crystals, tanks and walls. Which checks, in which order?', note: 'Puzzle 13.9: crystal check, then tank, then path.' }],
  write: [{ k: 3, q: 'Keep your right hand on the wall all the way to the flag.' }, { k: 6, q: 'Fire at tanks on both roads and turn right at walls.' }],
  plan: {
    direct: 'Review if / else inside repeat until at flag. Show the right-hand rule (puzzle 13.3) and discuss ordering checks: crystal, then tank, then path (puzzle 13.9).',
    guided: 'Solve puzzle 13.2 (spiral) together, then pairs plan the checks for puzzle 13.9 before the reveal.',
    extension: 'try puzzle 13.8 (right turns and crystals) and 13.10 (final maze) and explain every check to a partner.',
  },
},
14: {
  together: [{ k: 3, ask: 'Drive 2, turn left, drive 4. Can you do it without setting the box twice?', note: 'Puzzle 14.3: set steps to 2 … change steps by +2 … repeat steps times.' }, { k: 6, ask: 'This spiral gets shorter every lap. What changes in the program?', note: 'Puzzle 14.6: start at 4 and change steps by -1 each lap.' }],
  write: [{ k: 5, q: 'Write the spiral program. Each lap is one square longer.' }, { k: 8, q: 'The rover faces down. Write a program for the growing stairs.' }],
  plan: {
    direct: 'Define variable, set and change with the real box. Show repeat steps times on puzzle 14.1, then the left spiral (14.4): change the box inside the loop and every lap grows.',
    guided: 'Solve puzzle 14.3 together (set 2, change +2), then pairs predict the change block for the shrinking spiral (puzzle 14.6) before the reveal. Review the tips.',
    code: 'Students solve puzzles 14.1 to 14.10: counting, spirals that turn left and right, stairs, crystal spirals and tank patrols with a growing sweep.',
    extension: '3 stars on 14.9 and 14.10; write a program that draws a spiral with change steps by +2.',
  },
},
15: {
  together: [{ k: 4, ask: 'Corner crystals: this spiral turns left. What goes inside the loop, and in what order?', note: 'Puzzle 15.4: repeat steps times (F), collect crystal, turn left, change steps by +1.' }, { k: 9, ask: 'Tank alleys on the right: where does the fire block go?', note: 'Puzzle 15.9: after the drive, turn right, fire, turn left, then change steps by +1.' }],
  plan: {
    code: 'Students solve puzzles 15.1 to 15.10: growing and shrinking gaps, jumps by 2, left and right spirals, stairs going up, crystal rows, a countdown by 2, tank alleys and a cliff to climb down.',
  },
},
16: {
  together: [{ k: 2, ask: 'Each length is used twice. How many repeat steps blocks go inside the loop?', note: 'Puzzle 16.2: two repeat steps times blocks, each followed by a turn left, then change steps by +2.' }, { k: 10, ask: 'Crystals and tanks at once. Where does each check go?', note: 'Puzzle 16.10: if crystal here inside repeat steps times; if tank ahead after it, before the left turn.' }],
  plan: {
    code: 'Students solve puzzles 16.1 to 16.10: left spirals with repeat until, double laps, crystal and tank checks, up-and-down gaps, crystal stairs going up, two-sided tank alleys and a final mission.',
  },
},
17: {
  together: [{ k: 4, ask: 'Each crystal sits in a pocket on the right. What are the steps for one pocket?', note: 'Puzzle 17.4: the function is R F C L L F R. Drive to each pocket, then call.' }, { k: 5, ask: 'Every tank is in an alley on the left. What goes in the function?', note: 'Puzzle 17.5: forward 2, turn left, fire, turn right. Call it 3 times.' }],
  plan: {
    code: 'Students solve puzzles 17.1 to 17.10: crystal hops going down, stairs, a snake road, right-side pockets, tank alleys, deep pockets, two loops with one function, tanks on both sides, crystal hooks and a final mission.',
  },
},
18: {
  together: [{ k: 4, ask: 'Every row has the same crystals. What is the function, and what goes in the loop?', note: 'Puzzle 18.4: the function drives one row. The loop turns left, forward, left at one end and right, forward, right at the other.' }, { k: 7, ask: 'A repeat inside the function, and the function inside a repeat. Where does each go?', note: 'Puzzle 18.7: the function is repeat 2 (forward, collect), turn right, forward, turn left. Main: repeat 3 (call), turn right, repeat 2 (call).' }],
  plan: {
    code: 'Students solve puzzles 18.1 to 18.10: pocket loops, big steps, a tank sweep, crystal rows, hops and turns, crystal guards, loops in and out, double pockets, stairs and landings and a practice mission (most of them turn the other way from the Hard set).',
  },
},
19: {
  together: [{ k: 1, ask: 'Tanks may be on either side. What does the function check, and how do you keep going until the flag?', note: 'Puzzle 19.1: the function looks right and left with if tank ahead. Main: repeat 3 (forward, call), turn left, repeat until at flag (forward, call).' }, { k: 7, ask: 'There is a pocket on each side, but not every pocket has a crystal. What is in the function?', note: 'Puzzle 19.7: peek into the right pocket, check for a crystal, cross to the left pocket, check again, come back.' }],
  plan: {
    code: 'Students solve puzzles 19.1 to 19.10: patrols with tank checks, double laps, row checks, tank corners, rock hurdles, growing pockets, pockets on both sides, tank stairs, crystal check stairs and a final challenge (turning left where the Hard set turns right).',
  },
},
20: {
  together: [{ k: 4, ask: 'Each vault has a cracked door. What are the steps for one vault?', note: 'Puzzle 20.4: forward 2 (pick up a charge), turn right, blast, forward 2, collect, turn around, forward 2, turn right. Repeat it 3 times, then forward.' }, { k: 8, ask: 'Walls, roads and corners. In which order do you check?', note: 'Puzzle 20.8: cracked wall ahead? Blast. Else path ahead? Forward. Else turn left. All inside repeat until at flag.' }],
  plan: {
    code: 'Students solve puzzles 20.1 to 20.10: a first blast, walls in a row, a key and gate, crystal vaults, stairs with walls, checks for cracks, crack stairs, a crack maze, a key mission and a demolition mission (turning the other way from the Hard set).',
  },
},
21: {
  together: [{ k: 1, ask: 'Side roads go up and down, but only one square is a crossroads. Which check is only yes there?', note: 'Puzzle 21.1: if path left and path right, turn right. Then forward. Repeat until at flag.' }, { k: 4, ask: 'Rock means turn, a cracked wall means blast. How can the rover tell them apart?', note: 'Puzzle 21.4: if no path ahead and no cracked wall ahead, turn left. If cracked wall ahead, blast. Then forward.' }],
  plan: {
    code: 'Students solve puzzles 21.1 to 21.10: crossroads, two crossroads, side roads, crack or rock, crystal crossroads, a gate crossroads, crack crossroads, crack or rock with crystals, side roads with walls and a logic mission (turning the other way from the Hard set).',
  },
},
22: {
  together: [{ k: 3, ask: 'Cracked walls come in groups of 2 and 3. Which two while loops do you need?', note: 'Puzzle 22.3: repeat while path ahead (forward), then repeat while cracked wall ahead (blast, forward). Repeat until at flag.' }, { k: 8, ask: 'When the rover stops, is it rock or a cracked wall?', note: 'Puzzle 22.8: repeat while path ahead (forward, if crystal here collect). Then if cracked wall ahead blast, else turn left.' }],
  plan: {
    code: 'Students solve puzzles 22.1 to 22.10: drive to the wall, a crystal hunt, a wall run, spiral crystals, corner crystals, a crack spiral, a zigzag, while and if, ledges and a final mission (turning the other way from the Hard set).',
  },
},
23: {
  together: [{ k: 4, ask: 'Every step is as tall as it is long. Where does n go?', note: 'Puzzle 23.4: n goes in two places: repeat n times (forward), turn right, repeat n times (forward), turn left. Call it with 2, 3 and 1, then one move to the flag.' }, { k: 6, ask: 'The cracked walls are 1, 2, 3 and 1 squares away. What goes in the function?', note: 'Puzzle 23.6: repeat n times (forward), blast, forward. Call it with 1, 2, 3, 1, then forward to the flag.' }],
  plan: {
    code: 'Students solve puzzles 23.1 to 23.10: stairs of every size, a crystal line, a growing spiral, big steps, crystal groups, a wall breaker, stairs down, crystal stairs, corner crystals and a final mission (turning the other way from the Hard set).',
  },
},
24: {
  together: [{ k: 4, ask: 'A cracked wall blocks the way up at every step. What goes in the function?', note: 'Puzzle 24.4: repeat n times (forward), turn right, blast, forward, turn left. Call it with 2, 3, 1, 2 and 2. The rover has 4 charges.' }, { k: 9, ask: 'The rover starts with 1 charge. Where does it get the others?', note: 'Puzzle 24.9: it drives over charges inside the repeat. The function is repeat n times (forward), blast, forward. Call it with 2, 3, 2, then forward.' }],
  plan: {
    code: 'Students solve puzzles 24.1 to 24.10: a crystal spiral, wall groups, crystal landings, stairs with walls, middle crystals, a call inside a repeat, crystal steps down, square steps down, charges on the way and a final mission (turning the other way from the Hard set).',
  },
},
25: {
  together: [{ k: 1, ask: 'The spiral sides are 2, 2, 4, 4, 6, 6. What is the start, and what is the change?', note: 'Puzzle 25.1: set steps to 2. Repeat 3 times: call with steps, call with steps, change steps by +2. The function is repeat n times (forward), turn left.' }, { k: 10, ask: 'Growing stairs with a crystal and a cracked wall on each step. What goes in the function, and what goes in the loop?', note: 'Puzzle 25.10: function: repeat n times (forward), collect, turn right, blast, forward, turn left. Main: set steps to 1, repeat 4 times (call with steps, change steps by +1).' }],
  plan: {
    code: 'Students solve puzzles 25.1 to 25.10: a growing spiral, growing stairs, crystals farther apart, shrinking stairs, walls farther apart, spiral corners, big growing steps, crystals closer together, a wall spiral and a final mission (turning the other way from the Hard set).',
  },
},
26: {
  together: [{ k: 4, ask: 'Every step is as tall as it is long. Where does item go?', note: 'Puzzle 26.4: item goes in two places: repeat item times (forward), turn right, repeat item times (forward), turn left. The list is 2, 3, 1.' }, { k: 5, ask: 'Each part ends at a cracked wall, except the last. What is in the list?', note: 'Puzzle 26.5: the list is 1, 2, 3, 1, 2. The loop: repeat item times (forward), blast, forward. The last part reaches the flag before the blast.' }],
  plan: {
    code: 'Students solve puzzles 26.1 to 26.10: list stairs, a crystal list, a list spiral, big list steps, a wall list, crystal groups, stairs down, corner crystals, middle crystals and a final mission (turning the other way from the Hard set).',
  },
},
27: {
  together: [{ k: 3, ask: 'The steps down are the same lengths as the steps up. How many lists do you need?', note: 'Puzzle 27.3: one list (2, 1, 3) and two loops: up with right, forward, left; down with left, forward, right.' }, { k: 7, ask: 'The rover starts with 1 charge. Where does it get the others?', note: 'Puzzle 27.7: it drives over charges inside the loop. The list is 2, 3, 2; the loop is repeat item times (forward), blast, forward. Then forward to the flag.' }],
  plan: {
    code: 'Students solve puzzles 27.1 to 27.10: crystal rows, wall groups, up and down, landing crystals, stairs with walls, square steps down, charges on the way, a repeated list, crystal steps down and a final mission (turning the other way from the Hard set).',
  },
},
28: {
  together: [{ k: 1, ask: 'Each pocket is a different depth. What goes in the list, and what goes in the loop?', note: 'Puzzle 28.1: the list is the depths (2, 1, 3). The loop: forward 2, turn right, repeat item times (forward), collect, turn around, repeat item times (forward), turn right. Then forward to the flag.' }, { k: 10, ask: 'Crystals, cracked walls and corners. What is the plan?', note: 'Puzzle 28.10: the list is the length of each part (3, 3, 4, 2, 4, 2). The loop: repeat item times (forward, if crystal here collect), then if cracked wall ahead blast, else turn left.' }],
  plan: {
    code: 'Students solve puzzles 28.1 to 28.10: pockets, checks on every square, a function with item, crack or rock, a corner function, crystal check stairs, a wall function, wall or crystal, a landing function and the final mission (turning the other way from the Hard set).',
  },
},
};
