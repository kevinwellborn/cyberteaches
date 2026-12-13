// AP CSP Classroom Edition, Unit 6: Create Performance Task (project unit). All text, programs and questions are
// original CyberTeaches writing. The task rules are summarized in our own words from the public AP CSP student
// directions (2026-27 school year); always check the current College Board handouts before the official task starts.
(function(CSPC){
const READLOG = 'minutes ← []\nREPEAT 5 TIMES\n{\n  APPEND(minutes, INPUT())\n}\n\nPROCEDURE countGoalDays(log, goal)\n{\n  count ← 0\n  FOR EACH day IN log\n  {\n    IF (day ≥ goal)\n    {\n      count ← count + 1\n    }\n  }\n  RETURN(count)\n}\n\ngoal ← INPUT()\nDISPLAY(countGoalDays(minutes, goal))';
const PROC = 'PROCEDURE countGoalDays(log, goal)\n{\n  count ← 0\n  FOR EACH day IN log\n  {\n    IF (day ≥ goal)\n    {\n      count ← count + 1\n    }\n  }\n  RETURN(count)\n}';

CSPC.lesson({
  id: '6.1', title: 'Understanding the Create Task', tagline: 'What you build, what you submit and how it is scored',
  goal: 'Describe the three parts of the Create performance task, the program requirements, the rules for working with others, and how the task is scored.',
  learn: [
    { h: 'Your own program', html: `<p>The <b>Create performance task</b> is the project part of the AP CSP exam. You design and build <b>a program of your own choice</b>: a game, a quiz, a calculator, a tracker, a tool for a hobby.</p>
      <p>It counts for <b>30%</b> of your AP score. You get <b>at least 9 hours of class time</b> to work on it.</p>` },
    { h: 'Three things to submit', html: `<p>You upload three parts to the <b>AP Digital Portfolio</b> before the deadline (April 30 in the 2026-27 school year):</p>`,
      scene: { table: [['Part', 'What it is'], ['Program code', 'A PDF of ALL your code'], ['Video', 'Your program running: 1 minute or less, 30 MB or less, no voice'], ['Personalized Project Reference', '4 screenshots of your code: your procedure, its call, your list being filled, your list being used']] } },
    { h: 'What the program must have', html: `<p>Your code must include all six of these:</p>`,
      scene: { note: '1. INPUT from a user, a device, a file or online data\n2. A LIST (or other collection) that makes the program easier to write or change\n3. A PROCEDURE you wrote, with a name and at least one PARAMETER\n4. An ALGORITHM inside that procedure with SEQUENCING, SELECTION and ITERATION\n5. A CALL to your procedure\n6. OUTPUT (text, picture, sound or movement) based on the input' },
      tip: 'Sequencing = steps in order. Selection = IF. Iteration = a loop.' },
    { h: 'Rules for working with others', html: `<p>You <b>may</b> work with a partner to plan and write the <b>program code</b>. The <b>video</b> and the <b>Personalized Project Reference</b> must be made <b>by you alone</b>.</p>
      <p>You may use code from other sources, including AI tools, only if you <b>understand it</b> and <b>credit it in a comment</b> in your program code. Work you did not credit is plagiarism and scores 0.</p>
      <p>Once the official task begins, your teacher <b>cannot</b> help you write or fix your code.</p>` },
    { h: 'Exam day', html: `<p>On exam day you answer <b>written response questions about your own program</b> (60 minutes). You may look at your Personalized Project Reference while you write.</p>
      <p>The whole task is worth <b>6 points</b>: 1 for the video, 1 for the program requirements, and 4 for the written responses.</p>` }
  ],
  vocab: [['Create performance task', 'the AP CSP project: a program you design and build yourself', 'tarea de desempeño Create'],
    ['Personalized Project Reference', 'four screenshots of your procedure and list that you may use on exam day', 'referencia personalizada del proyecto'],
    ['program requirements', 'the six things your code must include', 'requisitos del programa'],
    ['collaboration', 'working with a partner', 'colaboración'],
    ['acknowledge', 'to give credit for work that is not your own', 'reconocer / dar crédito'],
    ['plagiarism', 'presenting the work of others as your own', 'plagio'],
    ['written response', 'a short written answer about your own program on exam day', 'respuesta escrita']],
  frames: ['The three parts I submit are ___, ___ and ___.', 'My program must have ___.', 'I may work with a partner on ___ but not on ___.', 'I must give credit when ___.'],
  recap: 'For the Create task you build your own program and submit the code, a short video and a Personalized Project Reference. The program needs input, a list, your own procedure with a parameter, an algorithm with sequencing, selection and iteration, a call and output. On exam day you write about your own code.',
  challenges: [
    { t: 'mc', q: 'How much of the AP CSP score comes from the Create performance task and its written responses?', a: ['10%', '30%', '50%', '70%'], c: 1,
      why: 'The Create task section is 30% of the score. The multiple-choice section is the other 70%.' },
    { t: 'multi', q: 'Which three parts do you submit for the Create task? Choose all that apply.',
      a: ['Program code as a PDF', 'A video of the program running', 'A Personalized Project Reference', 'A 5-page essay', 'A slideshow'], c: [0, 1, 2],
      why: 'You submit the program code, a video and the Personalized Project Reference. There is no essay or slideshow.' },
    { t: 'sort', q: 'Is each item a <b>program requirement</b> for the Create task?', bins: ['Required', 'Not required'],
      items: [['Input', 0], ['A list or other collection', 0], ['A procedure with a parameter', 0], ['Output', 0], ['At least 500 lines of code', 1], ['Sound effects', 1], ['A login page', 1]],
      why: 'The requirements are input, a list, your own procedure with a parameter, an algorithm with sequencing, selection and iteration, a call, and output. Size and extras are not required.' },
    { t: 'mc', q: 'The algorithm inside your procedure must include which three things?', a: ['Input, output and a list', 'Sequencing, selection and iteration', 'A video, a PDF and a screenshot', 'Addition, subtraction and division'], c: 1,
      why: 'Sequencing (steps in order), selection (IF) and iteration (a loop) must all be inside the procedure you wrote.' },
    { t: 'type', q: 'What is the longest your video may be? Type the number of <b>minutes</b>.', ans: ['1', 'one', '1 minute', 'one minute'], ph: 'a number',
      hint: 'It is short. Plan what to show before you record.', why: 'The video may be at most 1 minute long and at most 30 MB.' },
    { t: 'spot', title: 'Check the video plan', q: 'A student plans this video. Tap every line that <b>breaks a rule</b>.',
      lines: ['Show the user typing input', 'Record my voice explaining the code', 'Show the output on the screen', 'Start with my full name and school', 'Keep it under 1 minute'], c: [1, 3],
      hint: 'Think about sound and about who you are.',
      why: 'The video must not have voice narration and must not show anything that identifies you. Text captions are fine.' },
    { t: 'sort', q: 'With a partner, or on your own?', bins: ['A partner may help', 'Must be done alone'],
      items: [['Planning the program idea', 0], ['Writing and debugging the program code', 0], ['Recording the video', 1], ['Making the Personalized Project Reference', 1], ['Answering the written response questions', 1]],
      why: 'Partners may work together on the program code only. The video, the Personalized Project Reference and the exam-day answers are individual.' },
    { t: 'mc', q: 'You use an AI tool to help write one procedure. What must you do?', a: ['Nothing, AI tools are not allowed at all', 'Understand the code and credit the tool in a comment in your program code', 'Delete the comment so nobody knows', 'Ask your teacher to rewrite it'], c: 1,
      why: 'Code from other sources, including AI tools, must be acknowledged with a comment, and you must be able to explain it in detail.' },
    { t: 'mc', q: 'Which procedure counts as the <b>student-developed procedure</b>?', a: ['A built-in procedure such as DISPLAY', 'An event handler that the tool made for a button click', 'A procedure you named and wrote, with a parameter, such as countGoalDays(log, goal)', 'Any procedure copied from a library'], c: 2,
      why: 'Built-in procedures and event handlers do not count. It must be a procedure you defined yourself.' },
    { t: 'order', q: 'Put the Create task steps in order.',
      items: ['Choose an idea and plan the program', 'Write and test the program code', 'Record the video and make the Personalized Project Reference', 'Submit all three parts as final in the AP Digital Portfolio', 'Answer written response questions on exam day'],
      why: 'Plan, build and test, record and capture, submit, then write about your program on exam day.' },
    { t: 'mc', q: 'The official task has started. A student asks the teacher, "Why does my loop not stop?" What may the teacher do?', a: ['Fix the loop', 'Tell the student which line is wrong', 'Explain the task rules, but not help debug the code', 'Write a new loop for the student'], c: 2,
      why: 'During the official task the teacher may explain requirements and help with technical problems such as saving files, but may not help write, fix or test the code.' },
    { t: 'mc', q: 'How many points is the Create task worth in total, and how many of them come from the written responses?', a: ['6 points, 4 from written responses', '10 points, 5 from written responses', '4 points, 1 from written responses', '6 points, 1 from written responses'], c: 0,
      why: 'There are 6 points: the video, the program requirements, and four written response points.' }
  ],
  teacher: {
    overview: 'Students learn what the Create performance task is before they start it: the three components, the six program requirements, the video and Personalized Project Reference rules, what collaboration and AI use are allowed, and the six scoring points. Teach this lesson before the official administration begins. The rules here are for the 2026-27 school year; from 2027-28 the College Board replaces this task with a redesigned AI Create Project, so check the current student handouts each year.',
    objectives: ['Name the three components of the Create task.', 'List the six program requirements.', 'State the video and Personalized Project Reference rules.', 'Explain what may be done with a partner and what must be individual.', 'Explain how to acknowledge code from other sources.'],
    skills: [['Computational solution design', 'identify what a program must include'], ['Responsible computing', 'acknowledge the work of others'], ['Collaboration', 'describe what partners may do together']],
    csta: ['3A-AP-16', '3A-AP-20', '3A-AP-22'], cte: ['5.0', '8.0', '10.0'],
    wida: ['match each component to a picture: code, video, screenshots', 'use the frame "My program must have ___"', 'sort rule cards into "allowed" and "not allowed"'],
    warmup: { title: 'If you could build anything', scene: { note: 'You have 9 hours to build one small program.\nIt can be a game, a quiz, a tracker or a tool.\nWho would use it? What would it do?' },
      prompt: 'Write one idea and who it is for.', reveal: 'This is exactly the Create task: you choose the idea. Today we learn the rules so your idea can earn every point.' },
    teach: [
      { kicker: 'Big picture', title: 'Three things to submit', cards: [['Program code', 'PDF of all code'], ['Video', '1 minute, no voice'], ['Project Reference', '4 code screenshots'], ['Exam day', 'Write about your code']], note: 'Show the AP Digital Portfolio page if students already have accounts.' },
      { kicker: 'Requirements', title: 'Six things in the code', html: '<p>Input · List · Procedure with a parameter · Algorithm with sequencing, selection, iteration · Call · Output</p>', note: 'Have students say the six aloud. They will use this list as a checklist in the next lessons.' },
      { kicker: 'Rules', title: 'Alone or together?', cards: [['Partner OK', 'Planning and program code'], ['Alone', 'Video and Project Reference'], ['Credit', 'Comment any code that is not yours'], ['Teacher', 'Cannot help with code']], note: 'Be clear that practice projects before the official task CAN get teacher feedback.' }
    ],
    guided: { title: 'Allowed or not?', items: [['Partner helps debug my code', 'Allowed'], ['Partner records my video', 'Not allowed'], ['AI code with a credit comment that I can explain', 'Allowed'], ['Voice narration in the video', 'Not allowed']] },
    misconceptions: ['"A bigger program scores higher." Only the requirements and your explanations are scored.', '"The teacher will check my code before I submit." Not during the official task.', '"AI can write it for me." You must understand, credit and be able to explain every line.'],
    career: 'Software developers work from a list of requirements, give credit for open-source code they reuse, and explain their design to others, just as this task asks.',
    exit: { scene: { note: 'A friend says: "I will add my name to the video, talk over it, and let my partner make my screenshots."' }, qs: ['Name two rules the friend would break.', 'Name the six program requirements.'], a: 'Identifying information, voice narration, and a partner making the Project Reference · input, list, procedure with parameter, algorithm with sequencing/selection/iteration, call, output' },
    classwork: {
      A: { title: 'The three components', skill: 'Computational solution design', instr: 'Complete the table.', cols: ['Component', 'What it shows', 'One rule'],
        rows: [['Program code', 'All of the code', 'PDF; credit code that is not mine in comments'], ['Video', 'Input, the program working, output', '1 minute or less, 30 MB or less, no voice, no name'], ['Personalized Project Reference', 'My procedure, its call, my list filled, my list used', 'No comments in the screenshots; made alone']] },
      B: { title: 'Does it meet the requirements?', skill: 'Computational solution design', scene: { note: 'Maya plans a "Mood Music" program.\nThe user types a mood. The program shows one song.\nShe stores each song in its own variable: song1, song2, song3, song4.\nAll of her code is in one long block with IF statements. She has no procedure.' },
        qs: [['Which program requirements does Maya meet?', 2, 'Input (the typed mood), output (the song) and selection (IF).'], ['Which requirements are missing, and how could she fix them?', 3, 'A list (store the songs in one list), a procedure with a parameter, and iteration. For example pickSongs(mood) could loop through the list and select the songs that match.']] },
      C: { title: 'True or false? Fix it', skill: 'Responsible computing', instr: 'Write true or false. If false, rewrite it.',
        items: [['My partner and I can make one video together.', 'False. Each student records the video alone.'], ['Code from an AI tool must be credited in a comment.', 'True.'], ['The video may be 3 minutes long.', 'False. It may be at most 1 minute.'], ['A built-in procedure counts as my student-developed procedure.', 'False. I must define the procedure myself.']] },
      D: [
        { q: 'Which is required in the student-developed procedure?', a: ['At least 20 lines', 'A parameter', 'A sound', 'A second list'], c: 1 },
        { q: 'Which may be completed with a partner?', a: ['The video', 'The Personalized Project Reference', 'The program code', 'The written responses'], c: 2 },
        { q: 'What may you use while writing your exam-day responses?', a: ['Your full program code', 'Your Personalized Project Reference', 'Your video', 'The Internet'], c: 1 },
        { q: 'What happens to work that uses the code of others without credit?', a: ['It earns extra points', 'It is treated as plagiarism and scores 0', 'Nothing', 'It is scored by the teacher'], c: 1 }
      ],
      reflect: ['What kind of program would you enjoy building, and who would use it?', 'Answers vary. Look for a specific user and a clear thing the program does.'],
      E: { pics: [['🎬 The part that shows the program running is the…', ['video', 'list', 'comment'], 0], ['🤝 Working with a partner is called…', ['collaboration', 'iteration', 'selection'], 0]],
        bank: ['list', 'parameter', 'credit', 'alone'], frames: [['My program must store data in a ___.', 'list'], ['My procedure needs at least one ___.', 'parameter'], ['I give ___ for code that is not mine.', 'credit'], ['I make my video ___.', 'alone']] }
    }
  }
});

CSPC.lesson({
  id: '6.2', title: 'Planning Your Program', tagline: 'Purpose, input and output, a list that helps and a procedure that works',
  goal: 'Plan a Create task program: state its purpose and function, choose the input and output, design a list that manages complexity, and design a procedure with a parameter, selection and iteration.',
  learn: [
    { h: 'Purpose and function', html: `<p>The <b>purpose</b> is <b>why</b> the program exists: the problem it solves or the interest it serves. The <b>function</b> is <b>what the program does</b> when it runs.</p>`,
      scene: { note: 'Program: Reading Log\nPurpose: help a student build a daily reading habit\nFunction: the user enters minutes read on 5 days and a goal;\n          the program shows how many days met the goal' },
      tip: 'Purpose answers "why?". Function answers "what does it do?".' },
    { h: 'Input and output', html: `<p>Decide what goes <b>in</b> and what comes <b>out</b>. The output must <b>depend on the input</b>.</p>
      <p>Reading Log: input = 5 numbers of minutes and a goal. Output = the number of days that met the goal.</p>` },
    { h: 'A list that manages complexity', html: `<p>Your list must make the program <b>easier to write or change</b>. Ask: "What would I have to do <b>without</b> the list?"</p>`,
      scene: { code: 'minutes ← []\nREPEAT 5 TIMES\n{\n  APPEND(minutes, INPUT())\n}' },
      tip: 'Without the list you would need day1, day2, day3, day4, day5 and an IF for each one. With 30 days you would need 30 variables.' },
    { h: 'A procedure with a parameter', html: `<p>Design one procedure that does an important job. It needs a <b>parameter that changes what it does</b>, plus <b>sequencing</b>, <b>selection</b> (IF) and <b>iteration</b> (a loop).</p>`,
      scene: { code: PROC } },
    { h: 'Keep the idea small', html: `<p>A small program that meets every requirement is better than a big one that is not finished. Plan first, then build in small steps and test each step.</p><p>🏆 Plan and build your own program in the <a href="project/?p=cap">Create Task Capstone</a> workspace: you write and run Python right in the browser, and it checks the six requirements for you.</p><p>📦 Use the <a href="../resources/apcsp/create-task/" target="_blank" rel="noopener">Create Task Project Pack</a>: a planning sheet, checkpoint log and checklists you can print or type in.</p>` }
  ],
  vocab: [['purpose', 'why a program exists: the problem it solves', 'propósito'],
    ['function', 'what a program does when it runs', 'función'],
    ['manage complexity', 'make a program easier to write, read or change', 'manejar la complejidad'],
    ['parameter', 'a variable in a procedure that receives a value when the procedure is called', 'parámetro'],
    ['argument', 'the value given to a parameter in a call', 'argumento'],
    ['selection', 'choosing which code runs with IF', 'selección'],
    ['iteration', 'repeating code with a loop', 'iteración']],
  frames: ['The purpose of my program is ___.', 'My program takes ___ as input and gives ___ as output.', 'My list stores ___. Without it I would need ___.', 'My procedure ___ uses the parameter ___ to ___.'],
  recap: 'A good plan states the purpose and function, the input and output, a list that makes the program easier to write, and a procedure whose parameter changes what it does and whose algorithm uses sequencing, selection and iteration.',
  challenges: [
    { t: 'sort', q: 'Purpose or function?', bins: ['Purpose (why)', 'Function (what it does)'],
      items: [['Help new players learn chess openings', 0], ['Shows an opening name and asks for the next move', 1], ['Make saving money easier for teens', 0], ['Adds each deposit to a list and displays the total', 1], ['Lets people practice Spanish words', 0]],
      why: 'The purpose is the reason or problem. The function is what the running program actually does.' },
    { t: 'mc', scene: { code: READLOG }, q: 'What is the <b>input</b> of the Reading Log program?', a: ['The number that is displayed', 'Five numbers of minutes and a goal typed by the user', 'The procedure countGoalDays', 'The variable count'], c: 1,
      why: 'INPUT() is used six times: five values for the list and one goal.' },
    { t: 'mc', scene: { code: READLOG }, q: 'What is the <b>output</b>?', a: ['The list minutes', 'The goal', 'The number of days with at least the goal number of minutes', 'Nothing is displayed'], c: 2,
      why: 'DISPLAY shows the value returned by countGoalDays: how many days met the goal.' },
    { t: 'mc', q: 'Which list <b>manages complexity</b> best?', a: ['A list that stores one value and is never used', 'A list of quiz questions that a loop goes through, instead of one variable and one IF per question', 'A list created at the end of the program', 'A list that copies a single variable'], c: 1,
      why: 'The list lets one loop handle every question. Adding a question means adding one item, not new variables and new code.' },
    { t: 'type', scene: { code: PROC }, q: 'Type the name of the parameter that holds the <b>list</b>.', ans: ['log'], ph: 'one word',
      hint: 'Look inside the parentheses on the first line.', why: 'countGoalDays(log, goal) has two parameters. log receives the list and goal receives the target number.' },
    { t: 'spot', title: 'Find selection and iteration', mono: true, q: 'Tap the line that starts the <b>iteration</b> and the line that starts the <b>selection</b>.',
      lines: ['PROCEDURE countGoalDays(log, goal)', 'count ← 0', 'FOR EACH day IN log', 'IF (day ≥ goal)', 'count ← count + 1', 'RETURN(count)'], c: [2, 3],
      hint: 'One is a loop. One is an IF.',
      why: 'FOR EACH repeats code for every item (iteration). IF chooses whether to add 1 (selection).' },
    { t: 'mc', q: 'Why is <b>goal</b> a good parameter?', a: ['It is never used in the procedure', 'Changing its value changes the result, so one procedure works for any goal', 'It makes the procedure longer', 'It is always 20'], c: 1,
      why: 'A parameter should affect what the procedure does. countGoalDays(minutes, 20) and countGoalDays(minutes, 45) can return different results.' },
    { t: 'type', scene: { code: PROC }, q: 'The list is [30, 10, 45, 20, 5]. What does countGoalDays(list, 20) return?', ans: ['3', 'three'], ph: 'a number',
      hint: 'Count the values that are 20 or more.', why: '30, 45 and 20 are each at least 20, so the count is 3.' },
    { t: 'mc', q: 'A student plans a procedure showTitle() that only displays "Welcome". What is the problem for the Create task?', a: ['Nothing, it is fine', 'It has no parameter, no selection and no iteration', 'It is too long', 'It uses output'], c: 1,
      why: 'The student-developed procedure needs a parameter and an algorithm with sequencing, selection and iteration.' },
    { t: 'order', q: 'Put these planning steps in order.',
      items: ['Decide the purpose and who will use the program', 'Decide the input and the output', 'Design the list and the procedure', 'Build a small first version and test it'],
      why: 'Start with why and who, then what goes in and out, then the data and the algorithm, then build in small steps.' },
    { t: 'multi', q: 'Which ideas could meet <b>all</b> the program requirements? Choose all that apply.',
      a: ['A quiz that stores questions in a list and scores the answers with a procedure', 'A tracker that stores expenses in a list and totals a chosen category with a procedure', 'A page that only displays a picture', 'A game that stores high scores in a list and finds scores above a value with a procedure'], c: [0, 1, 3],
      why: 'The quiz, tracker and game all have input, a list, a procedure with a parameter, and output. A page that only shows a picture has no input, list or procedure.' },
    { t: 'mc', q: 'You have 9 hours. Which plan is wisest?', a: ['A huge game with 20 levels', 'A small program that meets every requirement, built and tested in steps', 'Start coding with no plan', 'Wait until the last hour'], c: 1,
      why: 'Only the requirements and your explanations are scored. A small, finished, tested program earns the points.' }
  ],
  teacher: {
    overview: 'Students plan a Create task program using the example Reading Log program. They separate purpose from function, choose input and output, design a list that manages complexity, and design a procedure with a parameter, selection and iteration. The classwork is a planning sheet that students can reuse for a practice project. During the official task, students must complete their plan without teacher feedback on the idea or code.',
    objectives: ['Tell the difference between purpose and function.', 'Identify program input and output.', 'Explain how a list manages complexity.', 'Design a procedure with a parameter, selection and iteration.', 'Complete a program planning sheet.'],
    skills: [['Computational solution design', 'plan a program that meets requirements'], ['Abstraction in program development', 'design a list and a procedure'], ['Algorithms and program development', 'plan selection and iteration']],
    csta: ['3A-AP-13', '3A-AP-14', '3A-AP-16', '3A-AP-17'], cte: ['5.0', '10.0', '4.0'],
    wida: ['say the purpose with the frame "My program helps ___ to ___"', 'label a code picture with "list", "parameter", "IF" and "loop"', 'draw the input and output of a program as two boxes with an arrow'],
    warmup: { title: 'Five variables or one list?', scene: { code: 'day1 ← INPUT()\nday2 ← INPUT()\nday3 ← INPUT()\nday4 ← INPUT()\nday5 ← INPUT()' },
      prompt: 'What would you have to change to track 30 days?', reveal: 'You would need 30 variables and 30 lines. With a list and a loop you change one number. That is "managing complexity".' },
    teach: [
      { kicker: 'Start here', title: 'Purpose and function', cards: [['Purpose', 'Why? The problem or interest'], ['Function', 'What the program does'], ['Input', 'What goes in'], ['Output', 'What comes out']], note: 'Students mix up purpose and function on the exam more than anything else. Practice with three familiar apps.' },
      { kicker: 'Data', title: 'A list that helps', html: '<p>Ask: <b>what would I do without the list?</b></p><p>If the answer is "many variables and repeated code", the list manages complexity.</p>', note: 'Show the Reading Log list. Ask what changes for 30 days.' },
      { kicker: 'Algorithm', title: 'One strong procedure', cards: [['Parameter', 'Changes what it does'], ['Sequencing', 'Steps in order'], ['Selection', 'IF'], ['Iteration', 'Loop']], note: 'Walk through countGoalDays line by line and label each part.' }
    ],
    guided: { title: 'Plan it together: Pet Feeder', items: [['Purpose', 'Help an owner remember feedings'], ['Input / output', 'Feeding times in; times still to come out'], ['List', 'feedTimes'], ['Procedure', 'countAfter(times, now): loop + IF']] },
    misconceptions: ['"Purpose and function are the same." Purpose is why; function is what it does.', '"Any list is fine." It must be used in a way that makes the program easier to write or change.', '"The parameter can be ignored." It must affect what the procedure does.'],
    career: 'Product designers and developers write a short plan (who it is for, what goes in, what comes out) before any code, so the team builds the right thing.',
    exit: { scene: { note: 'Idea: "Homework Tracker"' }, qs: ['Write a purpose.', 'Name a list it could use.', 'Name a procedure with a parameter.'], a: 'For example: help students finish homework on time · a list of tasks or due days · countDue(tasks, day)' },
    classwork: {
      A: { title: 'My program planning sheet', skill: 'Computational solution design', instr: 'Plan your own program (or the practice idea your teacher gives you). One box per row.', cols: ['Question', 'My plan'],
        rows: [['Program name and who will use it', 'Answers vary. Sample: Reading Log, for students.'], ['Purpose (why?)', 'Sample: help a student build a daily reading habit.'], ['Function (what does it do?)', 'Sample: takes minutes for 5 days and a goal, shows the days that met the goal.'], ['Input and output', 'Sample: input = minutes and a goal; output = number of goal days.'], ['My list: name and what it stores', 'Sample: minutes, the minutes read each day.'], ['My procedure: name, parameter(s), what it does', 'Sample: countGoalDays(log, goal) counts the days at or above the goal.']] },
      B: { title: 'Improve the plan', skill: 'Abstraction in program development', scene: { note: 'Leo plans "Tip Helper".\nInput: the bill amount.\nOutput: the bill plus a 15% tip.\nNo list. One procedure: addTip() with no parameter.' },
        qs: [['What is missing from Leo\'s plan?', 2, 'A list, a parameter, selection and iteration.'], ['Change the plan so it meets every requirement.', 3, 'For example store several bills in a list and write totalWithTip(bills, percent) that loops through the list, adds the tip only to bills above 0 (IF), and returns the total.']] },
      C: { title: 'Purpose or function?', skill: 'Computational solution design', instr: 'Write P for purpose or F for function.',
        items: [['Help runners improve their pace.', 'P'], ['The user enters lap times and the program shows the fastest lap.', 'F'], ['Make it easier to split a bill fairly.', 'P'], ['Displays each person\'s share after the total is typed.', 'F']] },
      D: [
        { q: 'Which best describes the purpose of a program?', a: ['The code in its procedure', 'The problem it solves or the interest it serves', 'The values in its list', 'Its output'], c: 1 },
        { q: 'A list manages complexity when it…', a: ['is never changed', 'replaces many separate variables and repeated code', 'has exactly one item', 'is displayed'], c: 1 },
        { q: 'In countGoalDays(minutes, 20), what is 20?', a: ['A parameter', 'An argument', 'A list', 'A procedure'], c: 1 },
        { q: 'Which must be inside the student-developed procedure?', a: ['Input', 'A video', 'Selection and iteration', 'A second procedure'], c: 2 }
      ],
      reflect: ['Which part of your plan are you least sure about, and what will you try first?', 'Answers vary. Look for a specific part (list, procedure, input) and a first step.'],
      E: { pics: [['❓ WHY a program exists is its…', ['purpose', 'output', 'loop'], 0], ['📋 Many values under one name is a…', ['list', 'call', 'video'], 0]],
        bank: ['purpose', 'function', 'parameter', 'loop'], frames: [['The ___ is why the program exists.', 'purpose'], ['The ___ is what the program does.', 'function'], ['A ___ receives a value in a call.', 'parameter'], ['Iteration uses a ___.', 'loop']] }
    }
  }
});

CSPC.lesson({
  id: '6.3', title: 'Build, Test and Record', tagline: 'Checkpoints, test cases, the video and the Personalized Project Reference',
  goal: 'Build a program in checkpoints, test the procedure with different arguments, and prepare a video and a Personalized Project Reference that follow the rules.',
  learn: [
    { h: 'Build in checkpoints', html: `<p>Do not write everything at once. Build a little, <b>test</b> it, then add the next part.</p>`,
      scene: { table: [['Checkpoint', 'Done when…'], ['1. Plan', 'Planning sheet is complete'], ['2. Input and list', 'Input is stored in the list'], ['3. Procedure', 'Procedure has a parameter, IF and a loop'], ['4. Call and output', 'The call shows the right output'], ['5. Test', 'Two different calls give the expected results'], ['6. Record', 'Video and 4 screenshots are ready']] } },
    { h: 'Test with different arguments', html: `<p>A <b>test case</b> is an input with the <b>result you expect</b>. Call your procedure with <b>two different arguments</b> that make <b>different parts of the code run</b>.</p>`,
      scene: { table: [['Call (list is [30, 10, 45, 20, 5])', 'Expected', 'Why'], ['countGoalDays(minutes, 20)', '3', '30, 45 and 20 meet the goal'], ['countGoalDays(minutes, 60)', '0', 'no day meets the goal, so the IF is never true']] },
      tip: 'You will be asked about calls like these on exam day.' },
    { h: 'The video', html: `<p>Show <b>input</b>, the program <b>working</b>, and <b>output</b>. Keep it to <b>1 minute</b> and <b>30 MB</b>. <b>No voice</b> and nothing that shows <b>who you are</b>. Text captions are fine.</p>` },
    { h: 'The Personalized Project Reference', html: `<p>Take <b>four screenshots</b> of your code:</p>`,
      scene: { note: 'PROCEDURE\n 1. The whole procedure you wrote (name, parameter, loop, IF)\n 2. A place where the procedure is CALLED\n\nLIST\n 3. Where data is STORED in the list\n 4. Where the same list is USED (for example in a loop)' },
      tip: 'The screenshots must have NO comments, and the text must be easy to read. Remove comments from a copy of your code before you capture.' },
    { h: 'Credit your sources', html: `<p>In your <b>program code PDF</b>, add a comment that credits any code, pictures or data you did not make, including code from AI tools. Keep these comments out of the four screenshots.</p><p>📦 The <a href="../resources/apcsp/create-task/" target="_blank" rel="noopener">Create Task Project Pack</a> has a checklist for the video and for the four screenshots.</p>` }
  ],
  vocab: [['checkpoint', 'a small goal you finish and test before moving on', 'punto de control'],
    ['test case', 'an input together with the result you expect', 'caso de prueba'],
    ['expected result', 'what the program should output if it is correct', 'resultado esperado'],
    ['call', 'a line of code that runs a procedure', 'llamada'],
    ['screen capture', 'a picture of what is on the screen', 'captura de pantalla'],
    ['comment', 'a note in code for people, ignored by the computer', 'comentario'],
    ['debug', 'to find and fix errors', 'depurar']],
  frames: ['When I call ___ with ___, I expect ___.', 'My first call tests ___ and my second call tests ___.', 'My video shows ___, ___ and ___.', 'My list is filled at ___ and used at ___.'],
  recap: 'Build in small checkpoints and test each one. Test your procedure with two calls that run different code. The video shows input, the program working and output in 1 minute with no voice. The Personalized Project Reference has four clear screenshots with no comments.',
  challenges: [
    { t: 'order', q: 'Put these build checkpoints in order.',
      items: ['Complete the planning sheet', 'Store the input in the list', 'Write the procedure with a loop and an IF', 'Call the procedure and show the output', 'Record the video and take the screenshots'],
      why: 'Plan, then data, then the algorithm, then the call and output, and only then record a program that works.' },
    { t: 'mc', q: 'What is a <b>test case</b>?', a: ['A folder for your files', 'An input together with the result you expect', 'A kind of loop', 'The video of your program'], c: 1,
      why: 'You choose an input, decide what the correct result is, then run the program and compare.' },
    { t: 'type', scene: { code: PROC }, q: 'The list is [15, 40, 25]. What should countGoalDays(list, 25) return?', ans: ['2', 'two'], ph: 'a number',
      hint: '≥ means "greater than or equal to".', why: '40 and 25 are each at least 25, so the result is 2.' },
    { t: 'mc', scene: { code: PROC }, q: 'The list is [15, 40, 25]. Which pair of calls tests <b>different results</b> of the IF best?', a: ['countGoalDays(list, 25) and countGoalDays(list, 25)', 'countGoalDays(list, 10) and countGoalDays(list, 100)', 'countGoalDays(list, 98) and countGoalDays(list, 99)', 'countGoalDays(list, 1) and countGoalDays(list, 2)'], c: 1,
      why: 'With goal 10 the IF is true for every day (returns 3). With goal 100 it is never true (returns 0). The two calls run the code in different ways.' },
    { t: 'mc', q: 'A student changes ≥ to > by mistake. The list is [20, 30]. What does countGoalDays(list, 20) return now, and what should it return?', a: ['Returns 2, should be 2', 'Returns 1, should be 2', 'Returns 0, should be 1', 'Returns 2, should be 1'], c: 1,
      why: 'With > the value 20 is no longer counted, so the result is 1. The correct result is 2. A test with a value equal to the goal finds this logic error.' },
    { t: 'spot', title: 'Check the video', q: 'Tap every item that the video <b>must</b> show.',
      lines: ['Input to the program', 'The program doing its job', 'Output from the program', 'The student\'s face', 'Every line of code'], c: [0, 1, 2],
      hint: 'Three things: in, working, out.',
      why: 'The video shows input, at least one feature working, and output. It must not identify you, and it does not need to show code.' },
    { t: 'sort', q: 'Which screenshot of the Personalized Project Reference is it?', bins: ['Procedure screenshots', 'List screenshots'],
      items: [['The full procedure countGoalDays with its parameter, loop and IF', 0], ['The line DISPLAY(countGoalDays(minutes, goal))', 0], ['APPEND(minutes, INPUT()) inside the REPEAT loop', 1], ['FOR EACH day IN log, where the list items are read', 1]],
      why: 'Two screenshots are about the procedure (its definition and a call). Two are about the list (data stored, and the same list used).' },
    { t: 'mc', q: 'What must <b>not</b> appear in the Personalized Project Reference screenshots?', a: ['The procedure name', 'Comments', 'A loop', 'The list name'], c: 1,
      why: 'The screenshots must contain code only, with no comments. Including comments can lose the points for the written responses.' },
    { t: 'mc', q: 'You used a free picture from the web in your game. Where do you give credit?', a: ['Nowhere', 'In a comment in the program code PDF', 'By saying it in the video', 'In the Personalized Project Reference screenshots'], c: 1,
      why: 'Credit goes in comments in the program code. The video has no voice, and the screenshots must have no comments.' },
    { t: 'multi', q: 'Which are good habits while building? Choose all that apply.',
      a: ['Test after each small change', 'Save copies of working versions', 'Write all the code first and test at the end', 'Check the requirement list at each checkpoint'], c: [0, 1, 3],
      why: 'Small steps, saved versions and the checklist keep you on track. Testing only at the end makes errors hard to find.' },
    { t: 'type', q: 'How many screenshots are in the Personalized Project Reference?', ans: ['4', 'four'], ph: 'a number',
      hint: 'Two for the procedure and two for the list.', why: 'Four: the procedure, its call, the list being filled, and the list being used.' },
    { t: 'mc', q: 'Your program is done 2 days early. What is the best use of the time?', a: ['Add a big new feature without testing', 'Check every requirement, re-test, re-watch the video and check that the screenshots are clear', 'Delete the comments that give credit', 'Ask a friend to make your screenshots'], c: 1,
      why: 'Use the checklist. Late untested changes can break a working program, credit comments must stay, and the screenshots are individual work.' }
  ],
  teacher: {
    overview: 'Students learn how to carry out the build: six checkpoints across the 9 or more class hours, test cases with two different arguments, the video rules and the four Personalized Project Reference screenshots. Use this lesson with a practice project, where you may give full feedback. During the official administration you may only clarify requirements and solve technical problems. The Create Task Project Pack (linked on the resources page) has a printable checkpoint log and checklists.',
    objectives: ['Build a program in tested checkpoints.', 'Write test cases with expected results.', 'Choose two calls that run different parts of a procedure.', 'Plan a video that follows the rules.', 'Choose the four code segments for the Personalized Project Reference.'],
    skills: [['Code analysis', 'predict results and identify errors'], ['Algorithms and program development', 'build and test in steps'], ['Responsible computing', 'credit sources correctly']],
    csta: ['3A-AP-16', '3A-AP-21', '3A-AP-23', '3A-AP-20'], cte: ['5.0', '10.0', '2.0'],
    wida: ['use the frame "When I call ___ with ___, I expect ___"', 'point to and name the four code segments on a printed program', 'make a caption card for a video: "Input", "Output"'],
    warmup: { title: 'Does it work?', scene: { code: PROC + '\n\nDISPLAY(countGoalDays([20, 30], 20))' },
      prompt: 'What should be displayed? How would you know if the program had an error?', reveal: '2. You know the expected result before you run it. If the program shows something else, there is an error. That is a test case.' },
    teach: [
      { kicker: 'Process', title: 'Six checkpoints', cards: [['1-2', 'Plan, then input and list'], ['3-4', 'Procedure, then call and output'], ['5', 'Test two calls'], ['6', 'Video and screenshots']], note: 'Suggested hours: plan 1, input and list 2, procedure 2, call and output 1, test 1, record 2.' },
      { kicker: 'Testing', title: 'Two calls, different results', html: '<p>Pick arguments so that the IF is <b>true</b> in one call and <b>false</b> in the other.</p><p>Write the expected result <b>before</b> you run it.</p>', note: 'This maps directly to the exam-day question about errors and testing.' },
      { kicker: 'Submit', title: 'Video and Project Reference', cards: [['Video', 'Input, working, output'], ['Limits', '1 minute, 30 MB, no voice, no name'], ['Screenshots', 'Procedure, call, list stored, list used'], ['No comments', 'In the 4 screenshots']], note: 'Practice with the screen recorder and capture tool students will really use.' }
    ],
    guided: { title: 'Expected result?', items: [['[5, 50], goal 10', '1'], ['[5, 50], goal 5', '2'], ['[5, 50], goal 51', '0'], ['[], goal 10', '0: the loop never runs']] },
    misconceptions: ['"If it runs, it works." A program can run and still give wrong results.', '"Comments make my screenshots better." Comments are not allowed in the Project Reference.', '"The video should explain my code." It only shows the program running.'],
    career: 'Quality assurance testers and developers write test cases with expected results before releasing software, and record short demos to show features to clients.',
    exit: { scene: { code: PROC }, qs: ['Write two calls that give different results for the list [10, 20, 30].', 'Name the four screenshots.'], a: 'For example countGoalDays(list, 15) returns 2 and countGoalDays(list, 40) returns 0 · procedure, call, list stored, list used' },
    classwork: {
      A: { title: 'Test cases for countGoalDays', skill: 'Code analysis', instr: 'The list is [30, 10, 45, 20, 5]. Write the expected result of each call.', cols: ['Call', 'Expected result', 'Is the IF ever true?'],
        rows: [['countGoalDays(list, 20)', '3', 'Yes, 3 times'], ['countGoalDays(list, 45)', '1', 'Yes, once'], ['countGoalDays(list, 50)', '0', 'No'], ['countGoalDays(list, 0)', '5', 'Yes, every time']] },
      B: { title: 'Check the submission', skill: 'Responsible computing', scene: { note: 'Sam\'s video is 1 minute 40 seconds. Sam explains the code by voice.\nSam\'s 4 screenshots include the comment "// my teacher helped with this loop".\nSam\'s partner took 2 of the screenshots.' },
        qs: [['List the problems with the video.', 2, 'It is longer than 1 minute and it has voice narration.'], ['List the problems with the Personalized Project Reference and how to fix them.', 3, 'It contains a comment and a partner made part of it. Sam must take all four screenshots alone, from code with the comments removed. (Teacher help with code is also not allowed during the official task.)']] },
      C: { title: 'My checkpoint log', skill: 'Algorithms and program development', instr: 'For each checkpoint, write how you will know it is done.',
        items: [['Input and list', 'Sample: I display the list and see the values I typed.'], ['Procedure', 'Sample: it has a parameter, a loop and an IF, and returns or shows a result.'], ['Test', 'Sample: two calls with different arguments give the results I expected.'], ['Record', 'Sample: the video is under 1 minute with no voice; 4 clear screenshots with no comments.']] },
      D: [
        { q: 'Which two calls best show that a procedure works in different cases?', a: ['The same call twice', 'Two calls whose arguments make different code run', 'Two calls with no arguments', 'A call and a comment'], c: 1 },
        { q: 'Which is allowed in the video?', a: ['Voice narration', 'Your name', 'Text captions', 'A length of 2 minutes'], c: 2 },
        { q: 'Which screenshot shows the list being used?', a: ['Where the list is created', 'A loop that reads each item of the list', 'The title of the program', 'The procedure name'], c: 1 },
        { q: 'Where do you credit code from another source?', a: ['In the video', 'In the Project Reference', 'In comments in the program code', 'Nowhere'], c: 2 }
      ],
      reflect: ['What is one error you found by testing, and how did you fix it?', 'Answers vary. Look for the test input, what went wrong and the change made.'],
      E: { pics: [['🧪 An input with the result you expect is a test…', ['case', 'video', 'list'], 0], ['📸 A picture of your screen is a screen…', ['capture', 'loop', 'call'], 0]],
        bank: ['test', 'expected', 'comments', 'minute'], frames: [['I ___ after each small change.', 'test'], ['I write the ___ result before I run the code.', 'expected'], ['My screenshots have no ___.', 'comments'], ['My video is 1 ___ or less.', 'minute']] }
    }
  }
});

CSPC.lesson({
  id: '6.4', title: 'Written Response Practice', tagline: 'Practice the four kinds of exam-day questions with a sample program',
  goal: 'Answer practice written response questions about program design, an algorithm, errors and testing, and data and procedural abstraction, using a Personalized Project Reference.',
  learn: [
    { h: 'Four kinds of questions', html: `<p>On exam day you answer questions about <b>your own program</b>. You have <b>60 minutes</b> and may look at your Personalized Project Reference. Each kind of question is worth 1 point.</p>`,
      scene: { table: [['Question', 'It is about…'], ['Written Response 1', 'Program design, function and purpose'], ['Written Response 2(a)', 'Your algorithm'], ['Written Response 2(b)', 'Errors and testing'], ['Written Response 2(c)', 'Your list and your procedure (abstraction)']] } },
    { h: 'A sample Project Reference', html: `<p>We will practice with the Reading Log program. These are its four code segments:</p>`,
      scene: { code: '// Procedure\n' + PROC + '\n\n// Call\nDISPLAY(countGoalDays(minutes, goal))\n\n// List: data stored\nAPPEND(minutes, INPUT())\n\n// List: data used\nFOR EACH day IN log' },
      tip: 'The labels here are only for this lesson. A real Project Reference has no comments.' },
    { h: 'Answer the exact question', html: `<p>Read the question twice. Then:</p><p>1. <b>Name</b> the exact part of your code (the list <b>minutes</b>, the parameter <b>goal</b>).<br>2. <b>Say what it does</b> in this program.<br>3. <b>Explain why</b> or what would change.</p>`,
      tip: 'A vague answer like "it makes the program better" earns nothing. Be specific.' },
    { h: 'Strong and weak answers', html: `<p>Question: "How does your list manage complexity?"</p>`,
      scene: { note: 'WEAK:   "The list makes my code shorter and better."\n\nSTRONG: "The list minutes stores the minutes for every day.\nWithout it I would need a variable for each day (day1, day2, ...)\nand a separate IF for each one. To track 30 days I would have to\nadd 25 variables and 25 IF statements. With the list, the same\nFOR EACH loop works for any number of days."' } },
    { h: 'Practice like the real thing', html: `<p>Write in full sentences. Use the words from this course: <b>parameter</b>, <b>argument</b>, <b>selection</b>, <b>iteration</b>, <b>list</b>, <b>call</b>. Check that every part of the question has an answer.</p>` }
  ],
  vocab: [['written response', 'a short written answer about your own program', 'respuesta escrita'],
    ['abstraction', 'hiding details so something is easier to use and think about', 'abstracción'],
    ['data abstraction', 'using a list name for many values', 'abstracción de datos'],
    ['procedural abstraction', 'using a procedure name for many steps', 'abstracción de procedimientos'],
    ['logic error', 'a mistake that makes a program run but give a wrong result', 'error de lógica'],
    ['condition', 'a true-or-false test in an IF or loop', 'condición'],
    ['specific', 'exact and detailed, naming the real parts of the code', 'específico']],
  frames: ['The purpose of the program is ___. It does this by ___.', 'The procedure ___ takes ___ and returns ___.', 'If I call ___ with ___, the result is ___ because ___.', 'Without the list ___, I would need ___.'],
  recap: 'The written responses ask about program design, your algorithm, errors and testing, and abstraction. Name the exact part of your code, say what it does, and explain why. Specific answers earn points; vague ones do not.',
  challenges: [
    { t: 'sort', q: 'Match each practice question to its kind.', bins: ['Design, function, purpose', 'Algorithm', 'Errors and testing', 'Abstraction'],
      items: [['Describe what a user does with your program and what it shows.', 0], ['Explain what happens in your loop for the first item of the list.', 1], ['Describe two calls with different arguments and the result of each.', 2], ['Explain how your list makes the program easier to change.', 3]],
      why: 'Written Response 1 is about design and purpose, 2(a) the algorithm, 2(b) errors and testing, and 2(c) the list and procedure as abstractions.' },
    { t: 'mc', q: 'What may you look at while you write your responses?', a: ['Your full code and your notes', 'Your Personalized Project Reference', 'Your partner\'s answers', 'A search engine'], c: 1,
      why: 'Only the Personalized Project Reference with your four code segments is available.' },
    { t: 'mc', q: 'Which is the <b>strongest</b> answer to "Describe the function of the Reading Log program"?', a: ['It helps people read.', 'It is a program about reading that I made.', 'The user enters the minutes read on five days and a goal, and the program displays how many days met the goal.', 'It uses a list and a procedure.'], c: 2,
      why: 'The function is what the program does: it names the input and the output. "Helps people read" is closer to a purpose and is vague.' },
    { t: 'mc', scene: { code: PROC }, q: 'Practice 2(a): the list is [50, 5]. What happens during the <b>first</b> time through the loop in countGoalDays(list, 20)?', a: ['day is 5, the IF is false, count stays 0', 'day is 50, the IF is true, count becomes 1', 'The procedure returns 2', 'The loop does not run'], c: 1,
      why: 'The first item is 50. Since 50 ≥ 20 is true, count goes from 0 to 1.' },
    { t: 'type', scene: { code: PROC }, q: 'Practice 2(a): suppose the line count ← 0 is moved <b>inside</b> the loop, before the IF. The list is [50, 60, 70] and goal is 20. What is returned?', ans: ['1', 'one'], ph: 'a number',
      hint: 'count is set back to 0 at the start of every pass.', why: 'count is reset each time, so only the last item is counted: 70 ≥ 20 makes count 1. The correct answer would be 3.' },
    { t: 'mc', q: 'Practice 2(b): which answer best describes a test for countGoalDays?', a: ['I ran it and it worked.', 'I call countGoalDays([30, 10], 20). I expect 1 because only 30 is at least 20. Then I call it with goal 40 and expect 0 because no value is at least 40.', 'I looked at the code carefully.', 'My partner said it was right.'], c: 1,
      why: 'A good answer gives the arguments, the expected results and the reason, with two calls that behave differently.' },
    { t: 'mc', q: 'Practice 2(b): the condition is changed to day &gt; goal. Which test would <b>find</b> this error?', a: ['A list where no value equals the goal', 'A list with a value exactly equal to the goal', 'An empty list', 'A goal of 1,000'], c: 1,
      why: 'Only a value equal to the goal behaves differently with > instead of ≥. Tests at the boundary find this kind of logic error.' },
    { t: 'spot', title: 'Find the vague sentences', q: 'A student answers "How does your procedure manage complexity?" Tap every sentence that is <b>too vague</b> to earn credit.',
      lines: ['My procedure makes the program better.', 'countGoalDays holds the loop and the IF in one place.', 'I can call it with any list and any goal instead of writing the loop again.', 'It is very useful and efficient.', 'If the counting rule changes, I fix it in one place.'], c: [0, 3],
      hint: 'Which sentences could be about any program at all?',
      why: 'Strong sentences name the procedure and say exactly what it saves: repeated code and changes in many places.' },
    { t: 'mc', q: 'Practice 2(c): what would the Reading Log need <b>without</b> the list minutes?', a: ['Nothing would change', 'A separate variable for each day and repeated IF statements', 'A second procedure only', 'A longer video'], c: 1,
      why: 'Each day would need its own variable and its own comparison. That is the complexity the list removes.' },
    { t: 'order', q: 'Put the parts of a strong written answer in order.',
      items: ['Read the question twice', 'Name the exact part of your code', 'Say what that part does in your program', 'Explain why, or what would change', 'Check that every part of the question is answered'],
      why: 'Read, name, describe, explain, check.' },
    { t: 'multi', q: 'Which sentences are <b>specific</b> enough for a written response? Choose all that apply.',
      a: ['The parameter goal lets one call count days of 20 minutes and another call count days of 45 minutes.', 'My code is good and works well.', 'The list minutes is filled by APPEND inside a REPEAT 5 TIMES loop.', 'It does stuff with numbers.'], c: [0, 2],
      why: 'Specific sentences name real parts of the code and say what they do.' },
    { t: 'mc', q: 'Another student wants to use countGoalDays to count test scores of at least 70. What must they know?', a: ['Every line inside the procedure', 'Only its name, what the two parameters mean, and what it returns', 'The name of the variable count', 'Nothing can be reused'], c: 1,
      why: 'That is procedural abstraction: you can use a procedure by knowing what it does, without knowing how it does it.' }
  ],
  teacher: {
    overview: 'Students practice the four exam-day written response prompt types with a sample Personalized Project Reference for the Reading Log program: program design, function and purpose; algorithm development; errors and testing; and data and procedural abstraction. All practice questions here are original and are written in the style of the published prompt categories. Students then write answers about their own practice project. The unit review has two more written questions with AI feedback.',
    objectives: ['Name the four kinds of written response questions.', 'Describe program purpose and function precisely.', 'Explain an algorithm and predict the effect of a change.', 'Describe test calls, expected results and an error.', 'Explain how a list and a procedure manage complexity.'],
    skills: [['Code analysis', 'explain how an algorithm works and predict changes'], ['Abstraction in program development', 'explain data and procedural abstraction'], ['Computational solution design', 'describe purpose and function in writing']],
    csta: ['3A-AP-23', '3A-AP-17', '3B-AP-11', '3B-AP-14'], cte: ['2.0', '5.0', '10.0'],
    wida: ['answer with the frame "Without the list ___, I would need ___"', 'underline the exact code words (minutes, goal) in a model answer', 'tell a partner the answer aloud before writing it'],
    warmup: { title: 'Which answer earns the point?', scene: { note: 'Question: How does your list manage complexity?\n\nA: "Lists are good and make code shorter."\nB: "The list minutes holds every day. Without it I would need\n    day1 to day5 and five IF statements."' },
      prompt: 'Choose A or B and say why.', reveal: 'B. It names the list, says what it stores, and says what the program would need without it.' },
    teach: [
      { kicker: 'Exam day', title: 'Four questions, 60 minutes', cards: [['1', 'Design, function, purpose'], ['2(a)', 'Algorithm'], ['2(b)', 'Errors and testing'], ['2(c)', 'List and procedure']], note: 'Students see only their Personalized Project Reference. They cannot open their program.' },
      { kicker: 'Method', title: 'Name it, say what it does, explain', html: '<p><b>Name</b> the exact code part.</p><p><b>Say</b> what it does here.</p><p><b>Explain</b> why, or what would change.</p>', note: 'Model one answer aloud with the Reading Log before students write.' },
      { kicker: 'Quality', title: 'Specific beats vague', cards: [['Vague', '"It makes the code better"'], ['Specific', '"The list minutes replaces day1 to day5"'], ['Vague', '"I tested it"'], ['Specific', '"Goal 40 should return 0"']], note: 'Have partners score each other with the scoring checklist in the Project Pack.' }
    ],
    guided: { title: 'Fix the vague answer', items: [['"It helps with reading."', 'Name the input and output'], ['"The loop loops."', 'Say what it does to each list item'], ['"I tested it a lot."', 'Give two calls and expected results'], ['"The procedure is useful."', 'Say what code it replaces']] },
    misconceptions: ['"Longer answers score higher." Specific answers score; extra words do not.', '"I can describe a program I wish I had built." Answers must match the code in your Project Reference.', '"Purpose and function can be one vague sentence." State each clearly.'],
    career: 'Engineers explain their code in design reviews and documentation. Clear, specific writing about how code works is a daily job skill.',
    exit: { scene: { code: PROC }, qs: ['Describe one call and its expected result.', 'Explain how the parameter goal manages complexity.'], a: 'For example countGoalDays([30, 10], 20) returns 1 because only 30 is at least 20 · one procedure works for any goal, so the loop is not rewritten for each goal' },
    classwork: {
      A: { title: 'Read the Project Reference', skill: 'Code analysis', instr: 'Use the countGoalDays procedure and the Reading Log code segments from the lesson. Complete the table.', cols: ['Find this', 'Answer'],
        rows: [['The procedure name and its parameters', 'countGoalDays, with parameters log and goal'], ['The line with selection', 'IF (day ≥ goal)'], ['The line with iteration', 'FOR EACH day IN log'], ['Where data is stored in the list', 'APPEND(minutes, INPUT())'], ['What the procedure returns', 'count, the number of days at or above the goal']] },
      B: { title: 'Practice written responses', skill: 'Abstraction in program development', scene: { code: PROC },
        qs: [['Practice 2(b): Describe two calls to countGoalDays with different arguments. For each, give the expected result and explain why.', 3, 'Sample: countGoalDays([30, 10, 45], 20) returns 2 because 30 and 45 are at least 20, so the IF is true twice. countGoalDays([30, 10, 45], 50) returns 0 because no value is at least 50, so the IF is never true.'], ['Practice 2(c): Explain how the list minutes manages complexity in the Reading Log. Say what the program would need without it.', 3, 'Sample: minutes stores the minutes for every day under one name. Without it the program would need a separate variable for each day and a separate IF for each one, and adding days would mean adding variables and code. With the list, one FOR EACH loop handles any number of days.']] },
      C: { title: 'Make it specific', skill: 'Computational solution design', instr: 'Rewrite each vague sentence about the Reading Log so it is specific.',
        items: [['"The program is about reading."', 'Sample: The user enters minutes read on five days and a goal, and the program displays the number of days that met the goal.'], ['"The loop goes through stuff."', 'Sample: FOR EACH day IN log looks at each number of minutes in the list, one at a time.'], ['"The procedure is helpful."', 'Sample: countGoalDays can be called with any list and any goal, so the counting code is written only once.']] },
      D: [
        { q: 'Which written response asks about errors and testing?', a: ['Written Response 1', '2(a)', '2(b)', '2(c)'], c: 2 },
        { q: 'Which sentence states a purpose?', a: ['It displays a number.', 'It helps a student build a reading habit.', 'It has a FOR EACH loop.', 'It uses APPEND.'], c: 1 },
        { q: 'The list is [10, 20]. What does countGoalDays(list, 20) return?', a: ['0', '1', '2', '20'], c: 1 },
        { q: 'Using a procedure by knowing what it does, not how, is…', a: ['iteration', 'procedural abstraction', 'a logic error', 'input'], c: 1 }
      ],
      reflect: ['Which of the four question types is hardest for you, and how will you practice it?', 'Answers vary. Look for a named type and a concrete practice step.'],
      E: { pics: [['✍️ A short written answer about your program is a written…', ['response', 'video', 'loop'], 0], ['🎯 An answer that names exact code parts is…', ['specific', 'vague', 'blurry'], 0]],
        bank: ['purpose', 'expected', 'list', 'specific'], frames: [['The ___ is why the program exists.', 'purpose'], ['A test has an input and an ___ result.', 'expected'], ['A ___ stores many values under one name.', 'list'], ['Strong answers are ___.', 'specific']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
