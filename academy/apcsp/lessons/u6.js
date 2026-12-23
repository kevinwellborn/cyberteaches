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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which is required in the student-developed procedure?","a":["At least 20 lines","A parameter","A sound","A second list"],"c":1},
    {"q":"Which may be completed with a partner?","a":["The video","The Personalized Project Reference","The program code","The written responses"],"c":2},
    {"q":"What may you use while writing your exam-day responses?","a":["Your full program code","Your Personalized Project Reference","Your video","The Internet"],"c":1},
    {"q":"What happens to work that uses the code of others without credit?","a":["It earns extra points","It is treated as plagiarism and scores 0","Nothing","It is scored by the teacher"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which best describes the purpose of a program?","a":["The code in its procedure","The problem it solves or the interest it serves","The values in its list","Its output"],"c":1},
    {"q":"A list manages complexity when it…","a":["is never changed","replaces many separate variables and repeated code","has exactly one item","is displayed"],"c":1},
    {"q":"In countGoalDays(minutes, 20), what is 20?","a":["A parameter","An argument","A list","A procedure"],"c":1},
    {"q":"Which must be inside the student-developed procedure?","a":["Input","A video","Selection and iteration","A second procedure"],"c":2}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which two calls best show that a procedure works in different cases?","a":["The same call twice","Two calls whose arguments make different code run","Two calls with no arguments","A call and a comment"],"c":1},
    {"q":"Which is allowed in the video?","a":["Voice narration","Your name","Text captions","A length of 2 minutes"],"c":2},
    {"q":"Which screenshot shows the list being used?","a":["Where the list is created","A loop that reads each item of the list","The title of the program","The procedure name"],"c":1},
    {"q":"Where do you credit code from another source?","a":["In the video","In the Project Reference","In comments in the program code","Nowhere"],"c":2}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which written response asks about errors and testing?","a":["Written Response 1","2(a)","2(b)","2(c)"],"c":2},
    {"q":"Which sentence states a purpose?","a":["It displays a number.","It helps a student build a reading habit.","It has a FOR EACH loop.","It uses APPEND."],"c":1},
    {"q":"The list is [10, 20]. What does countGoalDays(list, 20) return?","a":["0","1","2","20"],"c":1},
    {"q":"Using a procedure by knowing what it does, not how, is…","a":["iteration","procedural abstraction","a logic error","input"],"c":1}
  ] } }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
