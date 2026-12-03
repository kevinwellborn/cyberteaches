# Python Quest structure

This is the standard every Python Quest unit, lesson and level follows. When Kevin and Claude agree on a new idea, it is added here first. Then it is applied to new lessons and backfilled into the old ones.

Last updated: 2026-12-03 (teacher materials)

---

## 1. Course map: 7 units, 3 lessons each

The course follows the same order as Rover Coding (Code Lab). Each subject gets 3 lessons so students learn it well.

| Unit | Subject | Lessons | Material won | Unit story |
|---|---|---|---|---|
| 1 | Commands (sequences) | L1 First steps, L2 Gadget hunt, L3 Command challenge | 🔨 Hammer | Reach the exit... and meet the **Gate Keeper** |
| 2 | Loops (`for` / `range`) | L4 Loops, L5 Loop hunt, L6 Sword & shield (+ ★ Bonus: Battle practice) | 🪨 Iron ore | Earn the **shield** |
| 3 | `if` | L7 Look first, L8 Many ifs, L9 Duel practice | 🔥 Fire crystal | **Guard duel**: read the guard's move |
| 4 | `if / else` | L10 if / else, L11 Decision practice, L12 challenge | 🪵 Hard wood | **Lost pet**: a little dragon follows clues |
| 5 | `while` (covers "until") | L13 Keep going, L14 While practice, L15 Until challenge | ⚒️ Forge the **Temple Blade** | **Flooding temple**, then go back and beat the Gate Keeper |
| 6 | Variables | L16-L18 | crafting | **Broken bridge** (count planks and rope), **Locked vault** (store clue numbers) |
| 7 | Functions (`def`, parameters, `return`) | L19 Your own commands, L20 Function practice, L21 Return values | final gear | **Spellbook**: each function is a spell, final boss |

Rules:
- Student progress is saved by internal lesson numbers and level ids. Display numbers come only from the order of `PQ_LESSONS`. Never renumber ids, or students lose their stars.
- A story can take more than one lesson, so each step stays achievable.
- Each unit ends with a **boss level**. The boss drops the unit's material or gear.

## 2. The story

- **Gate Keeper:** a stone knight with a great sword stands in front of the temple exit. At the end of Unit 1 the explorer meets it, and the normal short sword bounces off ("Clang!"). It says: *come back with a stronger blade*.
- **Quest Map:** on the Python home page. It shows the gate, the 4 material doors (one per unit) and the forge. It marks what the student already has.
- **Materials:** 🔨 hammer (Unit 1 boss), 🪨 iron ore (Unit 2 boss), 🔥 fire crystal (Unit 3 boss) and 🪵 hard wood (Unit 4 boss). The win screen shows "🎁 New material".
- **Forge:** in Unit 5 (L15, level 9) the student uses `while not` loops at the forge tile `A`: `hero.pump()` until `hero.forge_hot()`, then `hero.hammer()` until `hero.ready()` (level fields `heat`, `forge`, `makes`). Floodgate wheels `V`: `hero.turn_wheel()` until `hero.water_off()` (`wheels: [turns...]`); the door stays shut until every wheel is shut and the forge is done. Too many turns, pumps or hits fails, so counting with `for` breaks on the variants. `PQ_BLADE = {forge: '36-9', gate: '36-10'}` drives the Quest Map, the story card and the win messages.
- **Return:** with the Temple Blade, the student goes back to the gate level and beats the Gate Keeper.
- **Game action per concept:**
  - Unit 2 (loops): earn the shield.
  - Units 3-4 (if, if/else): guard duel. If the guard swings its sword, raise your shield. If it raises its shield, attack.
  - Unit 5 (while): forge the sword.
  - Unit 6 (variables): crafting and counting.
  - Unit 7 (functions): spells and combo moves.
- **Rescue a friend** at the end of levels from Lesson 6 on (brother Niko, pets, children).
- **Look and feel:** a blocky crafting-adventure feel with a gadget hotbar, mining and crafting. Everything is our own: own name, hero, art (drawn in code), music and story. No Minecraft names, characters or textures, and no copy of any existing game.
- Extras the coordinator offered (water bucket, leather grip, sharpening stone, magic gem, coal, armor, bow) are **not** in the plan unless Kevin picks them.

## 2b. Game hooks (everything that makes it fun), by unit

These are the ideas Kevin and Claude talked about since the first Python Quest build (2026-11-18). Each unit uses several of them.

**In every unit**
- **Rescue someone** at the end of levels: a friend waits in a bamboo cage by the door, and reaching the door frees them (they hop for joy).
- **Gems** to collect. The door opens only when all gems are taken or the treasure chest is opened.
- **Treasure chests** with surprise gear inside.
- **Potions** give an extra heart (life).
- **Keys** open gates.
- **Gadget hotbar** (toolbox) with tools for missions: sword, shield, pickaxe (mine cracked blocks), rope (climb 2 high), keys and materials. Some levels start with **no sword**, and the explorer must jump and climb to get it first.
- **Unlockable gear** that shows on the hero, earned by solving big levels and challenges:
  - Outfits: Ranger, Fire suit (with goggles), Diver (with helmet).
  - Weapons: Golden sword, Flame sword, Axe, Trident.
  - New gear comes with new units.
- **Unlock challenges:** a hard bonus level unlocks a gear item or a secret door.
- **Changing temples:** the map changes every Run, so code must look and decide instead of counting.
- **Worlds**, each with its own music and effects:
  - Jungle Temple, River, Lava Caves (embers), Sunken Temple (underwater: bubbles, pearls, diver);
  - new worlds proposed for later units: Sky Bridges and Crystal Mine.
- **Boss level** at the end of each unit, which drops a material for the Temple Blade.

**Who you rescue, unit by unit**

| Unit | World | Rescue | Extra hooks |
|---|---|---|---|
| 1 Commands | Jungle Temple | pet monkey 🐒, parrot 🦜 and brother Niko (boss level) | first gems, keys and potion; meet the Gate Keeper |
| 2 Loops | Jungle and River | little brother Niko | earn the shield; sword & shield objects (`sword.attack(3)`, `shield.defend(2)`) |
| 3 if | Lava Caves | the village kids | guard duel: read `hero.guard_move()` |
| 4 if / else | River | **Lost pet**: a baby dragon 🐉 that follows clues | decide at every fork |
| 5 while | Flooding temple, then Lava forge | a sea turtle 🐢 trapped by rising water | shut the floodgates, forge the Temple Blade, beat the Gate Keeper |
| 6 Variables | Sky Bridges and Crystal Mine | the bridge builders | **Broken bridge** (count planks and rope), **Locked vault** (store clue numbers) |
| 7 Functions | Sunken Temple and Throne Room | **the Prince and Princess** of the temple kingdom 👑 (own characters, final rescue) | **Spellbook**: each function is a spell for the final boss |

## 3. Lesson flow (every lesson)

1. **Warm-up review levels** (about 2), using skills from earlier lessons.
2. **Narrated video**, with a recorded voice (Kokoro TTS, voice af_heart), captions and animated demos. It covers:
   - what the idea is, and how to write it in Python, with a sample;
   - why it helps in the game;
   - **how to pass the levels and what the player needs** (tools, keys, materials, hearts).
3. **Written instructions** (📖 Learn), with:
   - slides, a code sample with its parts labeled, a live demo and a quick quiz;
   - vocabulary.
4. **Game practice**: at least **10 levels**, from easy to hard, with at least 3 levels for each new idea. Every level must be achievable. Each one is tested with a solution and with wrong programs.
5. **Practice lesson** for the unit, in gadget style (collect tools, missions).
6. **Study guide and quiz** after the lesson pair:
   - the study guide is scored out of 100;
   - the quiz is opened by the teacher.

## 4. In every level

- **HUD the player can always see:**
  - lives (hearts);
  - points (stars and score);
  - the **toolbox / gadget hotbar** (sword, shield, pickaxe, rope, keys, materials);
  - gems left.
- **Goal + tip** are written in plain, ELL-friendly English.
- **Stars** are based on lines of code: ★★★ at par or fewer, ★★ up to par + 2, ★ for any win.
- **Failure messages are story hints.** They say what is missing and why. For example: *"You need a sword to fight a guard. Find the sword 🗡️ and pick it up with hero.take()."* Or at the gate: *"A normal sword is too weak. To forge the Temple Blade you need: hammer ✓, iron ore, fire crystal, wood."* Python errors are kid-friendly and point to the line.
- **Variants:** some levels change every Run, so the code must look (`hero.ahead()`) instead of counting.
- **Themes:**
  - Jungle, River, Lava Caves and Sunken Temple, each with its own music;
  - sound effects for every action;
  - 🎵 and 🔊 buttons.

## 5. Graphics and motion standard

- All art is drawn in code (no image downloads), so it stays fast on school networks.
- **Hero motion:**
  - smooth run with a body lean;
  - squash and stretch on jumps;
  - a shadow under the hero;
  - dust when running, jumping and landing.
- **Effects:**
  - sparks and screen shake on hits;
  - "CLANG!" when a hit bounces off;
  - a smoke puff when a guard is beaten;
  - coins out of chests and sparkles on gems;
  - hearts when drinking a potion;
  - splashes in water and embers in lava;
  - a red flash when hurt;
  - confetti on a win.
- **World motion:** doors slide open with light rays, vines sway, fireflies or embers or bubbles drift, and guards react when hit.
- **Gear** the student unlocks (outfits and weapons) shows on the hero.

## 6. Teacher side (every lesson)

- **Lesson plan:** objectives, vocabulary, **CSTA + WIDA** standards (California CTE ICT next), steps, and ELL supports.
- **Classwork:** ELL-friendly, with a word bank, sentence frames and pictures. There is a Google Classroom digital version.
- **Answer key:** teacher-only and encrypted, the same way as Rover's (lock-keys.js).
- **How Python materials are built:** add the lesson to `tools/teacher-resources/python-lessons.js` (vocab with Spanish, read / fix / write programs, choices, frames, plan text), run `node tools/teacher-resources/python-build.js` (every program runs in the game, so a wrong answer stops the build), then `node tools/answer-key/lock-keys.js lock python` (needs the answer-key secret) before committing. Teachers find them at academy/resources/python/.
- **Quiz Battle** questions (Kahoot-style). Run `node tools/quiz/check.js`.
- **Duel** support: two students play the same level. The winner uses the fewest lines, then is fastest. It is off by default, like Rover's Duel.
- **Teacher Dashboard:**
  - a Python Quest tab with scores per lesson out of 100 (3★ = 100, 2★ = 90, 1★ = 80);
  - **unit locks** (Kevin, 2026-12-03): Unit 1 is open to everyone, guests included. Units 2 to 7 start locked and open only for students in an approved teacher's class, after the teacher opens them (`classes/{code}.pyUnits`, Teacher Dashboard "Python units open to students"). Teachers and the admin see every unit. Reviews follow their unit. `PQ_UNIT_OF` / `PQ_UNIT_OPEN` in levels.js. Firestore rules: only an approved teacher can change pyUnits, and leaderboard points can't grow past 12,000 + 20,000 per open unit. New units and lessons need nothing extra as long as they have the right `unit`;
  - lesson locks per class (inside an open unit);
  - study guide and quiz scores;
  - CSV export.
- **Unit certificates** (Kevin, 2026-12-03): when a student finishes a unit, a printable certificate with their name and date, the lessons and skills of the unit, the unit's special item as the picture (hammer, iron ore, fire crystal, wood, Temple Blade...), "K.Wellborn" in a handwriting font just above the CyberTeaches logo. Each new unit adds its certificate.
- **Class leaderboard** (important): **All time + Today**, with ranks and points, like Rover's.
- **Difficulty:** Easy / Medium / Hard (green / yellow / red), set per class or student. Never show grade numbers; say "different levels for different grades, ages or experience". The audience is grades 6-12.
- All questions and content are original and copyright-safe.

## 7. Release checklist (every PR)

- [ ] Every level passes the simulator (solution wins, wrong programs fail).
- [ ] Bump `?v=` on changed scripts (levels.js, game.js, pyrun.js, sound.js, questions.js) in python/index.html, the review pages, teacher.html and quiz/host.html.
- [ ] `node tools/review/pycheck.js N` for the study guide and quiz (points total 100).
- [ ] `node tools/quiz/check.js` for Quiz Battle.
- [ ] Rebuild the SEO lesson pages and the sitemap (`node tools/build-lesson-pages.js`).
- [ ] Rebuild the teacher resources and answer keys (unlock, then build, then lock).
- [ ] Screenshots and a short video for Kevin before merge. Merge only when Kevin says "merge".

## 8. Status (keep up to date)

| Item | State |
|---|---|
| Regroup into 7 units + story + motion (existing lessons) | Live (PR #134) |
| Points, ranks, toolbox HUD, class leaderboard | Live (PR #135); Firestore rules deploy from Kevin's Mac needed |
| L19 functions + L20 practice | Live (PR #136) |
| Unit 3 if (L7-L9) + duel guard + fire crystal + review + Quiz Battle | Live (PR #137) |
| Lesson plans + ELL classwork + encrypted answer keys for all 15 live lessons (academy/resources/python/, built by tools/teacher-resources/python-build.js) | This PR |
| Unit locks: Unit 1 open, Units 2-7 opened per class by an approved teacher (game, reviews, Teacher Dashboard, rules) | Live (PR #140), rules deployed |
| Unit certificates (academy/python/certificate.html?unit=N, `PQ_UNITS` item + skills, `PQ_UNIT_DONE` in levels.js; 🎓 button on the unit header + win message; teacher previews with &preview=1 on the Teacher Dashboard). Every lesson of the unit except Bonus and coming-soon ones must be fully solved. New units: add their item drawing to ITEMS in certificate.html | This PR |
| Python Duel (⚔ on the home page, `#duel`, academy/python/pyduel.js): same new temple for both players, 2 minutes, fewest lines wins, faster breaks a tie. Shares the Rover Duel rules, trophies and teacher on/off switch; Python duels use a negative seed so Rover and Python players never meet | Live (PR #139) |
| L3 Commands challenge (n 31): bug hunt, 12 levels with broken start code (`fix: true`), video + Learn, Quiz Battle py31, lesson plan + classwork; last level (`gateNext`) leads to the Gate Keeper (PQ_STORY.gate now after L3) | Live (PR #143 + answer key) |
| L12 if / else challenge (n 35): `or` (pit or spikes, gem or key, guard or guardian) + master duels, 12 levels with variants, Ember the baby dragon rescue (new `dragon` captive art, game.js v15), video + Learn, Quiz Battle py35, lesson plan + classwork | Live (PR #145 + answer key) |
| L15 Until (n 36): `while not`, Flooding temple floodgates, Shelly the sea turtle, forge (pickaxe, sword, Temple Blade), Gate Keeper return as a duel (`keeperMoves`, `blade: true`, `sword: 5`); new `flood` theme, game.js v16, video + Learn, Quiz Battle py36, lesson plan + classwork | Live (this PR) |
| L16 Store a number (n 37): variables on the Sky Bridges (new `sky` theme): clue stones `?` + `hero.read()` (`signs`), broken bridges + `hero.build(n)` (planks, `b` plank piles, `planks`), vault doors `$` + `hero.unlock(code)` (`code`/`codes`, `codeHint`), `need: 'var'` check; `mine` theme ready for L18; video + Learn, Quiz Battle py37, lesson plan + classwork | Live (this PR) |
| L17 Change it (n 38): counters with += and -=, running totals; plank piles to collect and count, crystals in the Crystal Mine (`mine` theme), steps back; video + Learn, Quiz Battle py38, lesson plan + classwork | Live (this PR) |
| L18 Crafter (n 39): variables in range( ), compare with > and <, logs `l` crafted into 2 planks (`planks += 2`), two counters; last level opens the great vault for the Vault Key (`vaultKey: true`, Unit 6 treasure); video + Learn, Quiz Battle py39, lesson plan + classwork | Live (this PR) |
| L21 Give back an answer (n 40): return values (numbers and True / False), functions that do a job and return (bridge, count_pearls), `need: 'return'` check; Throne Room boss `bossName: 'CORAL TITAN'` (keeper duel), the Prince and Princess, the Spellbook (`spellbook: true`); video + Learn, Quiz Battle py40, lesson plan + classwork | Live (this PR) |
| Reviews for Lesson 15 (review/lesson-8), Unit 6 Lessons 16-18 (review/lesson-9) and Lesson 21 (review/lesson-10): study guide + quiz, checked with pycheck | Live (this PR) |
