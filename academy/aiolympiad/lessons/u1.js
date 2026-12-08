// AI Olympiad Classroom Edition · Unit 1: Python for AI. All writing is original CyberTeaches content.
// Challenge types: the AP CSP Classroom Edition types (mc, multi, sort, order, spot, type) plus code:
//   code = the student writes real Python that runs in the browser (Pyodide). start = starting code, test = Python
//   asserts run after the student's code (_out = what it printed, _code = the code itself), sol = a model answer.
// Scenes: py = Python code (lines starting with # are comments), plus the AP CSP scenes (note, table, chat...).
// Learn sections can have run: 'python code' for a Try it cell the student can edit and run.
// q/a/items text is raw HTML: write code with angle brackets only inside scenes, spot lines or code fields.
// teacher.classwork.D = extra multiple-choice questions used in the Unit 1 review quiz.
(function(AIO){
const IND = '&nbsp;&nbsp;&nbsp;&nbsp;';

AIO.lesson({
  id: '1.1', title: 'What is AI? Your First Python', tagline: 'AI, machine learning and deep learning, the Olympiad path, and your first code',
  goal: 'Explain the difference between AI, machine learning and deep learning, describe how USAAIO Round 1 works, and run and fix your first lines of Python.',
  learn: [
    { h: 'AI, machine learning and deep learning', html: `<p><b>Artificial intelligence (AI)</b> is any computer system that does a task we would call smart, like recognizing a face or answering a question.</p>
      <p>Most modern AI is built with <b>machine learning (ML)</b>: instead of a person writing every rule, the computer <b>learns patterns from lots of examples</b> (data).</p>
      <p><b>Deep learning</b> is machine learning with large <b>neural networks</b>. It powers image recognition and chatbots.</p>
      <ul><li><b>AI:</b> a chess program with hand-written rules still counts.</li><li><b>Machine learning:</b> a spam filter trained on millions of emails.</li><li><b>Deep learning:</b> a photo app that finds every picture of your dog.</li></ul>`,
      tip: 'Think of three circles, one inside the other: deep learning is inside machine learning, and machine learning is inside AI.' },
    { h: 'The Olympiad path', html: `<p>The <b>USA AI Olympiad (USAAIO)</b> is a contest for high school students. <b>Round 1</b> is online and has two parts:</p>
      <ul><li><b>Part 1, no coding (60 minutes):</b> multiple-choice and fill-in questions on math and AI ideas.</li>
      <li><b>Part 2, coding (75 minutes):</b> Python problems in <b>Google Colab</b>, a free notebook that runs in your browser.</li></ul>
      <p>Top scorers go to <b>Round 2</b> at Harvard and MIT, then a summer camp where Team USA for the International Olympiad in AI is chosen.</p>`,
      tip: 'Everything in this course is practice for Round 1. The code you write here is the same Python you will write in Colab.' },
    { h: 'Your first code', html: `<p><code>print()</code> shows something on the screen. Text goes inside quotes: <code>print("Hi")</code>. Numbers do not need quotes.</p>
      <p>A <b>variable</b> is a name that stores a value so you can use it later. <code>=</code> means "store the value on the right in the name on the left".</p>
      <p>Press <b>Run</b> below. The first run takes a few seconds while Python loads. Then change the 15 to your age and run it again.</p>`,
      run: 'print("Hello, AI Olympiad!")\ndays = 15 * 365\nprint("I am about", days, "days old")' },
    { h: 'Errors are normal', html: `<p>When Python cannot understand your code, it stops and shows an <b>error</b>. The last line of the error tells you what went wrong, like <code>SyntaxError</code> (the code is not written correctly) or <code>NameError</code> (a name Python does not know).</p>
      <p>Every programmer sees errors all day. Read the message, find the line, fix it, and run again. That loop is called <b>debugging</b>.</p>`,
      scene: { py: 'print("Hello)\n# SyntaxError: unterminated string literal\n# The text needs a quote at the start AND the end.' } }
  ],
  vocab: [['artificial intelligence (AI)', 'a computer system that does a task we would call smart', 'inteligencia artificial'],
    ['machine learning', 'AI that learns patterns from examples (data) instead of following rules a person wrote', 'aprendizaje automático'],
    ['deep learning', 'machine learning that uses large neural networks with many layers', 'aprendizaje profundo'],
    ['data', 'the examples a machine learning model learns from', 'datos'],
    ['Google Colab', 'a free online notebook for writing and running Python, used in USAAIO Round 1', 'Google Colab'],
    ['variable', 'a name that stores a value so the program can use it later', 'variable'],
    ['output', 'what a program shows, for example with print()', 'salida'],
    ['debugging', 'finding and fixing errors in code', 'depuración']],
  frames: ['Machine learning is different from fixed rules because ___.', 'Round 1 has a ___ part and a ___ part.', 'The error says ___, so I will fix ___.'],
  recap: 'AI is the big idea, machine learning learns from data, and deep learning uses big neural networks. Round 1 has a no-code part and a Python part in Colab. print() shows output, variables store values, and errors tell you what to fix.',
  challenges: [
    { t: 'sort', q: 'Does it learn from data, or follow fixed rules a person wrote?', bins: ['Learns from data', 'Follows fixed rules'],
      items: [['Your phone\'s autocomplete suggesting the next word', 0], ['A thermostat that turns on the heat at 68°F', 1], ['A streaming app recommending shows', 0],
        ['A traffic light on a 60-second timer', 1], ['A spam filter trained on millions of emails', 0], ['A calculator', 1]],
      why: 'Autocomplete, recommendations and spam filters learned patterns from huge amounts of data. The thermostat, timer and calculator follow rules a person wrote.' },
    { t: 'mc', q: 'Which statement about AI, machine learning and deep learning is true?',
      a: ['Deep learning is a kind of machine learning, and machine learning is a kind of AI', 'AI is a kind of deep learning', 'Machine learning and AI have nothing to do with each other', 'Deep learning never uses data'], c: 0,
      no: { 1: 'It is the other way around. AI is the biggest circle.' },
      why: 'Think of nested circles: deep learning sits inside machine learning, which sits inside AI.' },
    { t: 'mc', q: 'In USAAIO Round 1, where do students write their Python code for the coding part?',
      a: ['On paper', 'In Google Colab', 'In a spreadsheet', 'There is no coding part'], c: 1,
      why: 'The coding part of Round 1 runs in Google Colab, a free Python notebook in the browser. The other part has no coding.' },
    { t: 'type', scene: { py: 'print(3 + 4 * 2)' }, q: 'What will this code print? Type the output.', ans: ['11'], ph: 'the output',
      near: ['^14$', 'Python does multiplication before addition, like in math class.'], hint: 'Work out 4 * 2 first.',
      why: 'Python follows math order: 4 * 2 = 8 first, then 3 + 8 = 11.' },
    { t: 'type', scene: { py: 'x = 5\nx = x + 2\nprint(x)' }, q: 'What will this code print? Type the output.', ans: ['7'], ph: 'the output',
      near: ['^5$', 'The second line changes x. What is stored in x after it runs?'], hint: 'The right side, x + 2, is worked out first, then stored back in x.',
      why: 'x starts at 5. Then x + 2 is 7, and 7 is stored back in x. So print(x) shows 7.' },
    { t: 'order', q: 'Put the lines in order so the program prints <code>Hi Ada</code>.',
      items: ['<code>name = "Ada"</code>', '<code>greeting = "Hi " + name</code>', '<code>print(greeting)</code>'],
      why: 'A variable has to get its value before it is used. name comes first, then greeting uses name, then print shows greeting.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'This program crashes. Tap the line with the mistake.',
      lines: ['age = 15', 'days = age * 365', 'print("Days:", days', 'print("Done")'], c: [2],
      hint: 'Count the opening and closing parentheses on each line.',
      why: 'Line 3 opens a parenthesis but never closes it. Python needs print("Days:", days) with a ) at the end.' },
    { t: 'code', title: 'Missing quote', q: 'This code should print <code>Hello</code> but it crashes. Run it, read the error, and fix it.',
      start: 'print("Hello)\n', test: 'assert _out.strip() == "Hello", "It should print exactly: Hello"',
      hint: 'Text needs a quote at the start AND the end.', sol: 'print("Hello")',
      why: 'Text (a string) must start and end with a quote. Reading the error message is the fastest way to find a bug.' },
    { t: 'code', title: 'Say hello', q: 'Make the code print exactly <code>Hello, AI Olympiad!</code>',
      start: '# write one line of code below\n', test: 'assert _out.strip() == "Hello, AI Olympiad!", "Your output should be exactly: Hello, AI Olympiad!"',
      hint: 'Put the text inside quotes inside print( ).', sol: 'print("Hello, AI Olympiad!")',
      why: 'print() shows exactly the text inside the quotes, with the same capital letters and punctuation.' },
    { t: 'code', title: 'Hours of sleep', q: 'You sleep 8 hours a night. Store the number of hours you sleep in a year (365 days) in a variable called <code>sleep_hours</code>, then print it.',
      start: 'sleep_hours = \nprint(sleep_hours)\n', test: 'assert "sleep_hours" in dir(), "Create a variable named sleep_hours"\nassert sleep_hours == 2920, f"sleep_hours is {sleep_hours}, but 8 hours times 365 days is something else"',
      hint: 'In Python, * means multiply.', sol: 'sleep_hours = 8 * 365\nprint(sleep_hours)',
      why: '8 * 365 = 2920. Let Python do the math: write the calculation, not the answer you worked out by hand.' },
    { t: 'multi', q: 'Which of these are allowed as Python variable names? Choose all that apply.',
      a: ['<code>sleep_hours</code>', '<code>score2</code>', '<code>2score</code>', '<code>my-score</code>', '<code>_total</code>', '<code>my score</code>'], c: [0, 1, 4],
      why: 'Names can use letters, digits and underscores, but cannot start with a digit. A dash means minus, and a space splits the name in two.' },
    { t: 'code', title: 'Circle area', q: 'The area of a circle is π r². Store the area of a circle with radius 7 in <code>area</code>. Use <code>3.14159</code> for π and <code>**</code> for powers.',
      start: 'r = 7\narea = \nprint(area)\n', test: 'assert abs(area - 153.938) < 0.01, f"area is {area}. Check: 3.14159 * r ** 2"',
      hint: 'r ** 2 means r squared.', sol: 'r = 7\narea = 3.14159 * r ** 2\nprint(area)',
      why: '** is the power operator, so r ** 2 is r squared. Python does the power first, then the multiplication: 3.14159 * 49 ≈ 153.94.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which of these is an example of machine learning?', a: ['A photo app that learned to recognize faces from millions of pictures', 'A light switch', 'A clock that rings at 7:00', 'A paper map'], c: 0 },
    { q: 'What does print("5 + 5") show?', a: ['5 + 5', '10', '55', 'An error'], c: 0 },
    { q: 'In Python, what does ** do?', a: ['Raises to a power', 'Multiplies', 'Starts a comment', 'Divides'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '1.2', title: 'Variables, Numbers and Math', tagline: 'Types, operators, division, remainders and f-strings',
  goal: 'Use int, float and str values, the math operators + - * / // % **, and f-strings to calculate and print results, and fix type errors.',
  learn: [
    { h: 'Three kinds of values', html: `<p>Every value in Python has a <b>type</b>:</p>
      <ul><li><b>int</b>: whole numbers like <code>42</code> and <code>-7</code>.</li>
      <li><b>float</b>: numbers with a decimal point like <code>3.14</code> and <code>0.5</code>.</li>
      <li><b>str</b> (string): text in quotes like <code>"hello"</code>. <code>"42"</code> in quotes is text, not a number.</li></ul>
      <p><code>type(x)</code> tells you the type of x.</p>`,
      run: 'print(type(42))\nprint(type(3.14))\nprint(type("42"))' },
    { h: 'Math operators', html: `<p><code>+ - *</code> work like in math class. Three more matter a lot in AI code:</p>
      <ul><li><code>/</code> divides and always gives a float: <code>10 / 2</code> is <code>5.0</code>.</li>
      <li><code>//</code> divides and drops the remainder: <code>7 // 2</code> is <code>3</code>.</li>
      <li><code>%</code> gives the remainder: <code>7 % 2</code> is <code>1</code>.</li>
      <li><code>**</code> is a power: <code>2 ** 3</code> is <code>8</code>.</li></ul>
      <p>Use parentheses to control the order: <code>(a + b) / 2</code> is an average, <code>a + b / 2</code> is not.</p>`,
      run: 'print(10 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)\nprint((88 + 95) / 2)' },
    { h: 'Text and numbers together', html: `<p>You cannot add text and a number: <code>"Score: " + 90</code> is a <b>TypeError</b>. Two fixes:</p>
      <ul><li>Turn the number into text with <code>str(90)</code>.</li>
      <li>Use an <b>f-string</b>: put <code>f</code> before the quote and the variable inside <code>{ }</code>: <code>f"Score: {score}"</code>.</li></ul>
      <p>In an f-string, <code>{avg:.1f}</code> shows the number with 1 decimal place.</p>`,
      run: 'score = 90\navg = 87.33333\nprint(f"Score: {score}")\nprint(f"Average: {avg:.1f}")' }
  ],
  vocab: [['type', 'the kind of a value, like int, float or str', 'tipo'],
    ['integer (int)', 'a whole number with no decimal point', 'número entero'],
    ['float', 'a number with a decimal point', 'número decimal (float)'],
    ['string (str)', 'text, written inside quotes', 'cadena de texto'],
    ['operator', 'a symbol that does math or compares values, like + or %', 'operador'],
    ['remainder', 'what is left over after dividing; % in Python', 'residuo'],
    ['f-string', 'a string that starts with f and fills in {variables}', 'f-string (cadena con formato)'],
    ['TypeError', 'an error from using a value of the wrong type, like adding text and a number', 'error de tipo']],
  frames: ['The type of ___ is ___ because ___.', '___ // ___ gives ___ and ___ % ___ gives ___.', 'I fixed the TypeError by ___.'],
  recap: 'Values have types: int, float and str. / always gives a float, // drops the remainder, % gives the remainder, and ** is a power. Use parentheses for averages and f-strings to mix text and numbers.',
  challenges: [
    { t: 'sort', q: 'Sort each value by its type.', bins: ['int', 'float', 'str'],
      items: [['<code>42</code>', 0], ['<code>3.14</code>', 1], ['<code>"42"</code>', 2], ['<code>-7</code>', 0], ['<code>0.5</code>', 1], ['<code>"hello"</code>', 2]],
      why: 'Whole numbers are int, numbers with a decimal point are float, and anything in quotes is a str, even "42".' },
    { t: 'type', scene: { py: 'print(7 // 2)' }, q: 'What will this print?', ans: ['3'], ph: 'the output',
      near: ['^3\\.5$', 'That is what / gives. // drops the part after the decimal point.'],
      why: '// divides and drops the remainder: 7 divided by 2 is 3 with 1 left over, so 7 // 2 is 3.' },
    { t: 'type', scene: { py: 'print(17 % 5)' }, q: 'What will this print?', ans: ['2'], ph: 'the output',
      near: ['^3$', '3 is how many times 5 fits. % gives what is left over.'], hint: '5 fits into 17 three times. How much is left?',
      why: '17 = 5 × 3 + 2, so the remainder 17 % 5 is 2.' },
    { t: 'mc', scene: { py: 'print(10 / 2)' }, q: 'What does this print?', a: ['5', '5.0', '5.5', '2'], c: 1,
      no: { 0: 'Close! In Python, / always gives a float.' },
      why: 'The / operator always gives a float, even when the answer is a whole number. 10 / 2 is 5.0.' },
    { t: 'mc', q: 'What is the type of <code>"90"</code>?', a: ['int', 'float', 'str', 'bool'], c: 2,
      why: 'It is in quotes, so it is text (a str), even though it looks like a number.' },
    { t: 'code', title: 'Text plus number', q: 'This should print <code>Score: 90</code> but it crashes with a TypeError. Fix it without changing the value of <code>score</code>.',
      start: 'score = 90\nprint("Score: " + score)\n', test: 'assert score == 90, "Keep score = 90"\nassert "Score: 90" in _out, "It should print: Score: 90"',
      hint: 'Turn the number into text with str(score), or use an f-string.', sol: 'score = 90\nprint(f"Score: {score}")',
      why: 'You cannot + a str and an int. str(score) or an f-string turns the number into text first.' },
    { t: 'order', q: 'Put the lines in order to print the average of two test scores.',
      items: ['<code>a = 88</code>', '<code>b = 95</code>', '<code>avg = (a + b) / 2</code>', '<code>print(f"Average: {avg}")</code>'],
      why: 'Store the values first, then calculate with them, then print the result.' },
    { t: 'code', title: 'Seconds in 3 hours', q: 'Store the number of seconds in 3 hours in <code>seconds</code>.',
      start: 'seconds = \nprint(seconds)\n', test: 'assert seconds == 10800, f"seconds is {seconds}. There are 60 seconds in a minute and 60 minutes in an hour."',
      hint: '3 * 60 * 60', sol: 'seconds = 3 * 60 * 60\nprint(seconds)',
      why: '3 hours × 60 minutes × 60 seconds = 10800 seconds.' },
    { t: 'spot', title: 'Find the errors', mono: true, q: 'Tap every line that will cause an error.',
      lines: ['age = 15', 'print("Age: " + age)', 'print(f"Age: {age}")', 'print("Age: " + str(age))', 'total = age + "1"'], c: [1, 4],
      hint: 'Look for a + between a string and a number.',
      why: 'Lines 2 and 5 try to + a str and an int, which is a TypeError. The f-string and str(age) lines are the fixes.' },
    { t: 'code', title: 'Average test score', q: 'Your scores are 88, 95 and 79. Store their average in <code>avg</code> and print it with one decimal using an f-string.',
      start: 'a = 88\nb = 95\nc = 79\navg = \nprint(f"{avg:.1f}")\n', test: 'assert abs(avg - 87.3333) < 0.01, f"avg is {avg}. Add the three scores, then divide by 3. Watch your parentheses."\nassert "87.3" in _out, "Print the average with one decimal, like 87.3"',
      hint: 'Use parentheses: (a + b + c) / 3', sol: 'a = 88\nb = 95\nc = 79\navg = (a + b + c) / 3\nprint(f"{avg:.1f}")',
      why: 'Without parentheses, Python divides only c by 3. (a + b + c) / 3 adds first, then divides.' },
    { t: 'multi', q: 'Which lines print exactly <code>12</code>? Choose all that apply.',
      a: ['<code>print(3 * 4)</code>', '<code>print(24 // 2)</code>', '<code>print("1" + "2")</code>', '<code>print(2 ** 3 + 4)</code>', '<code>print(24 / 2)</code>', '<code>print("12")</code>'], c: [0, 1, 2, 3, 5],
      why: '"1" + "2" joins two strings into "12", and 2 ** 3 + 4 is 8 + 4. But 24 / 2 prints 12.0, because / always gives a float.' },
    { t: 'code', title: 'Photo folders', q: 'You have 1000 photos and each folder holds 7. Store the number of full folders in <code>folders</code> and the photos left over in <code>leftover</code>.',
      start: 'photos = 1000\nfolders = \nleftover = \nprint(folders, leftover)\n', test: 'assert folders == 142, f"folders is {folders}. Use // to count full folders."\nassert leftover == 6, f"leftover is {leftover}. Use % for the remainder."',
      hint: 'folders uses //, leftover uses %.', sol: 'photos = 1000\nfolders = photos // 7\nleftover = photos % 7\nprint(folders, leftover)',
      why: '1000 // 7 = 142 full folders and 1000 % 7 = 6 photos left over. // and % come up all the time when you split data into batches.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does print(9 % 4) show?', a: ['1', '2', '2.25', '36'], c: 0 },
    { q: 'Which line fixes print("Total: " + 5)?', a: ['print(f"Total: {5}")', 'print("Total: " - 5)', 'print(Total: 5)', 'print("Total: " * 5)'], c: 0 },
    { q: 'What type is 2.0?', a: ['float', 'int', 'str', 'bool'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '1.3', title: 'Lists, Loops and Decisions', tagline: 'Lists and indexes, for loops, if and else, and a spam detector',
  goal: 'Store data in lists, use for loops to go through every item, use if, elif and else to make decisions, and combine them into a simple spam detector.',
  learn: [
    { h: 'Lists hold many values', html: `<p>A <b>list</b> stores many values in order: <code>scores = [88, 92, 79]</code>. Datasets in AI are big lists of examples.</p>
      <ul><li>Each item has an <b>index</b>, starting at <b>0</b>: <code>scores[0]</code> is 88.</li>
      <li>Negative indexes count from the end: <code>scores[-1]</code> is 79.</li>
      <li><code>len(scores)</code> is how many items there are. <code>scores.append(95)</code> adds an item.</li></ul>`,
      run: 'scores = [88, 92, 79]\nprint(scores[0])\nprint(scores[-1])\nscores.append(95)\nprint(len(scores), scores)' },
    { h: 'Loops repeat', html: `<p>A <b>for loop</b> runs the same code for every item in a list. The lines inside the loop are <b>indented</b> with 4 spaces.</p>
      <p><code>range(4)</code> gives 0, 1, 2, 3. It is handy when you need the positions.</p>
      <p>The <b>accumulator</b> pattern starts a total at 0 and adds to it inside the loop.</p>`,
      run: 'total = 0\nfor s in [88, 92, 79]:\n    total = total + s\n    print("running total:", total)\nprint("done:", total)' },
    { h: 'Decisions with if', html: `<p><code>if</code> runs code only when a condition is <b>True</b>. Conditions use <code>== != &lt; &gt; &lt;= &gt;=</code>. Note that <code>==</code> compares and <code>=</code> stores.</p>
      <p><code>elif</code> checks another condition, and <code>else</code> runs when nothing above was True.</p>`,
      run: 'for s in [88, 65, 70]:\n    if s >= 80:\n        print(s, "great")\n    elif s >= 70:\n        print(s, "pass")\n    else:\n        print(s, "try again")' },
    { h: 'Your first classifier', html: `<p>A <b>classifier</b> puts things into groups, like SPAM or OK. Version 0 uses a rule: count the spam words, and if there are 2 or more, call it SPAM.</p>
      <p>Real machine learning goes further: it <b>learns from thousands of labeled examples</b> which words matter and how much. You will build that later in the course.</p>`,
      tip: 'message.lower().split() turns a message into a list of lowercase words.' }
  ],
  vocab: [['list', 'a value that stores many items in order, written with [ ]', 'lista'],
    ['index', 'the position of an item in a list, starting at 0', 'índice'],
    ['loop', 'code that repeats, for example once for each item in a list', 'bucle'],
    ['indent', 'spaces at the start of a line that show it is inside a loop, if or function', 'sangría'],
    ['accumulator', 'a variable that collects a running total in a loop', 'acumulador'],
    ['condition', 'a check that is True or False, like score >= 70', 'condición'],
    ['boolean', 'a True or False value', 'booleano'],
    ['classifier', 'a program or model that puts each example into a group', 'clasificador']],
  frames: ['The item at index ___ is ___.', 'The loop runs ___ times because ___.', 'If ___, the program ___; otherwise it ___.'],
  recap: 'Lists store data in order and start at index 0. A for loop runs indented code for every item, and an accumulator keeps a running total. if, elif and else make decisions. Together they make a simple rule-based classifier.',
  challenges: [
    { t: 'type', scene: { py: 'nums = [4, 8, 15, 16]\nprint(nums[0])' }, q: 'What will this print?', ans: ['4'], ph: 'the output',
      near: ['^8$', 'Python starts counting at 0, not 1.'],
      why: 'Lists start at index 0, so nums[0] is the first item, 4.' },
    { t: 'type', scene: { py: 'nums = [4, 8, 15, 16]\nprint(nums[-1])' }, q: 'What will this print?', ans: ['16'], ph: 'the output',
      why: 'Negative indexes count from the end. nums[-1] is always the last item.' },
    { t: 'mc', q: 'What is <code>len([3, 1, 4, 1, 5])</code>?', a: ['4', '5', '14', '3'], c: 1,
      no: { 0: 'len counts items. Indexes go 0 to 4, but there are 5 items.' },
      why: 'len counts how many items are in the list: 5. The last index is 4 because counting starts at 0.' },
    { t: 'type', scene: { py: 'total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)' }, q: 'What will this print?', ans: ['6'], ph: 'the output',
      near: ['^3$', 'total keeps adding up. What is 1 + 2 + 3?'],
      why: 'The loop adds 1, then 2, then 3 to total, so total ends at 6. print is not indented, so it runs once at the end.' },
    { t: 'mc', q: 'Which numbers does <code>range(4)</code> give?', a: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4'], c: 1,
      why: 'range(4) starts at 0 and stops before 4: 0, 1, 2, 3. That is exactly the indexes of a list with 4 items.' },
    { t: 'code', title: 'Lost indent', q: 'This loop should print 1, 2 and 3 on separate lines, but it crashes. Fix it.',
      start: 'for s in [1, 2, 3]:\nprint(s)\n', test: 'assert _out.split() == ["1", "2", "3"], "It should print 1, 2 and 3 on separate lines"',
      hint: 'Lines inside a loop must be indented with 4 spaces.', sol: 'for s in [1, 2, 3]:\n    print(s)',
      why: 'Python uses indentation to know which lines are inside the loop. Without it you get an IndentationError.' },
    { t: 'order', q: 'Put the lines in order to count the scores of 70 or more.',
      items: ['<code>count = 0</code>', '<code>for s in scores:</code>', `<code>${IND}if s &gt;= 70:</code>`, `<code>${IND}${IND}count = count + 1</code>`, '<code>print(count)</code>'],
      why: 'Start the counter at 0, loop through the scores, check each one, add 1 when it passes, and print once after the loop.' },
    { t: 'code', title: 'Total without sum()', q: 'Use a for loop to add up the numbers in <code>nums</code> and store the result in <code>total</code>. Do not use the built-in <code>sum()</code>.',
      start: 'nums = [12, 7, 30, 1, 50]\ntotal = 0\n# your loop here\n\nprint(total)\n', test: 'assert "sum(" not in _code, "Try it with a loop instead of sum()"\nassert total == 100, f"total is {total}, but the numbers add up to 100"',
      hint: 'for n in nums:\n    total = total + n', sol: 'nums = [12, 7, 30, 1, 50]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)',
      why: 'This is the accumulator pattern. Round 1 coding problems often ask you to write the loop yourself.' },
    { t: 'sort', q: 'Is each condition True or False?', bins: ['True', 'False'],
      items: [['<code>5 &gt; 3</code>', 0], ['<code>10 &gt;= 10</code>', 0], ['<code>"a" == "A"</code>', 1], ['<code>3 != 3</code>', 1], ['<code>7 == 7.0</code>', 0], ['<code>2 &lt; 1</code>', 1]],
      why: '>= includes equal, Python compares letters by case so "a" is not "A", and 7 == 7.0 is True because the values are equal.' },
    { t: 'code', title: 'Who passed?', q: 'Count how many scores are 70 or higher and store the count in <code>passed</code>.',
      start: 'scores = [88, 92, 79, 65, 95, 70, 52]\npassed = 0\n# your loop here\n\nprint(passed)\n', test: 'assert passed == 5, f"passed is {passed}. Remember that 70 counts as a pass (use >=)."',
      hint: 'Inside the loop: if s >= 70: passed = passed + 1', sol: 'scores = [88, 92, 79, 65, 95, 70, 52]\npassed = 0\nfor s in scores:\n    if s >= 70:\n        passed = passed + 1\nprint(passed)',
      why: 'A loop plus an if counts the items that match a condition. Using >= makes 70 count.' },
    { t: 'mc', q: 'Our spam detector counts words from a fixed list. Why does a real machine learning spam filter usually do better?',
      a: ['It learns from thousands of labeled emails which words and patterns matter, and how much', 'It reads every email out loud', 'It never makes mistakes', 'It only checks the first word'], c: 0,
      no: { 2: 'Every model makes some mistakes. The question is how it decides.' },
      why: 'A rule list only knows what a person typed in. A machine learning model learns from labeled examples and can pick up patterns no one wrote down.' },
    { t: 'code', title: 'Spam detector, version 0', q: 'Count how many words in the message are in <code>spam_words</code>. Store the count in <code>count</code>. Then set <code>label</code> to <code>"SPAM"</code> if the count is 2 or more, otherwise <code>"OK"</code>.',
      start: 'spam_words = ["free", "winner", "prize", "click", "urgent"]\nmessage = "URGENT you are a winner click for your free prize"\nwords = message.lower().split()\ncount = 0\n# loop over words here\n\n# set label here\nlabel = ""\nprint(count, label)\n',
      test: 'assert count == 5, f"count is {count}. Check every word with: if w in spam_words"\nassert label == "SPAM", f"label is {label!r}. With 5 spam words it should be SPAM."',
      hint: 'for w in words:\n    if w in spam_words:\n        count = count + 1\nThen: if count >= 2: label = "SPAM" else: label = "OK"',
      sol: 'spam_words = ["free", "winner", "prize", "click", "urgent"]\nmessage = "URGENT you are a winner click for your free prize"\nwords = message.lower().split()\ncount = 0\nfor w in words:\n    if w in spam_words:\n        count = count + 1\nif count >= 2:\n    label = "SPAM"\nelse:\n    label = "OK"\nprint(count, label)',
      why: 'You built a rule-based classifier: a loop counts the clues, and an if turns the count into a label.' }
  ],
  teacher: { classwork: { D: [
    { q: 'colors = ["red", "green", "blue"]. What is colors[1]?', a: ['"green"', '"red"', '"blue"', 'An error'], c: 0 },
    { q: 'Why must the lines inside a for loop be indented?', a: ['Python uses indentation to know which lines are inside the loop', 'To make the code run faster', 'Indentation is only for decoration', 'So the loop runs once'], c: 0 },
    { q: 'What is the difference between = and ==?', a: ['= stores a value, == compares two values', 'They mean the same thing', '== stores a value, = compares', '== is only used for text'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '1.4', title: 'Functions: Your First Prediction Model', tagline: 'def and return, a line model, and measuring error with MSE',
  goal: 'Write functions with def and return, use a line y = m·x + b as a prediction model, and score it with squared error and mean squared error (MSE).',
  learn: [
    { h: 'Functions package code', html: `<p>A <b>function</b> is a named block of code you can use again and again. <code>def</code> creates it, the <b>parameters</b> in parentheses are its inputs, and <code>return</code> sends back the answer.</p>
      <p><code>print</code> only shows a value. <code>return</code> hands it back so other code can use it. A function with no return gives back <code>None</code>.</p>`,
      run: 'def double(x):\n    return x * 2\n\nprint(double(5))\nprint(double(5) + 1)' },
    { h: 'A model is a function', html: `<p>In machine learning, a <b>model</b> is a function that makes a prediction. The simplest model is a line:</p>
      <p style="font-size:20px;text-align:center"><b>ŷ = m · x + b</b></p>
      <p>x is the input (like the size of a house), ŷ ("y-hat") is the prediction (its price), m is the <b>slope</b> and b is the <b>intercept</b>. <b>Training</b> a model means finding the m and b that predict best.</p>`,
      scene: { table: [['Size (100 sq ft)', 'Real price ($1000s)', 'Prediction with m = 20, b = 50'], ['10', '260', '250'], ['15', '340', '350'], ['20', '470', '450'], ['25', '540', '550']] } },
    { h: 'How wrong is the model?', html: `<p>The <b>error</b> is the real value minus the prediction: y − ŷ. We <b>square</b> each error so misses above and below do not cancel out, and big misses count more.</p>
      <p>The <b>mean squared error (MSE)</b> is the average of the squared errors. Lower is better, and 0 is perfect. Round 1 asks about MSE, and every model you train later tries to make it small.</p>`,
      run: 'ys     = [260, 340, 470, 540]\ny_hats = [250, 350, 450, 550]\ntotal = 0\nfor i in range(len(ys)):\n    total += (ys[i] - y_hats[i]) ** 2\nprint("MSE:", total / len(ys))' }
  ],
  vocab: [['function', 'a named block of code that can take inputs and give back a result', 'función'],
    ['parameter', 'an input name in a function definition', 'parámetro'],
    ['return', 'sends a value back from a function to the code that called it', 'devolver (return)'],
    ['model', 'a function that makes predictions from inputs', 'modelo'],
    ['prediction (ŷ)', 'the value a model guesses for an input', 'predicción'],
    ['slope', 'm in y = m·x + b; how much the prediction changes when x goes up by 1', 'pendiente'],
    ['mean squared error (MSE)', 'the average of the squared differences between real values and predictions', 'error cuadrático medio'],
    ['training', 'finding the model settings (like m and b) that make the error small', 'entrenamiento']],
  frames: ['The function ___ takes ___ and returns ___.', 'The model predicts ___ for x = ___.', 'A lower MSE means ___.'],
  recap: 'def makes a function and return gives back its answer. A model is a function that predicts, like ŷ = m·x + b. Squared errors stop misses from cancelling, and MSE is their average: training means making it as small as possible.',
  challenges: [
    { t: 'mc', q: 'What does <code>return</code> do in a function?', a: ['Sends a value back to the code that called the function', 'Prints the value on the screen', 'Starts the function over', 'Deletes the function'], c: 0,
      no: { 1: 'That is what print does. return hands the value back so other code can use it.' },
      why: 'return ends the function and hands its result back, so you can store it, print it or use it in more math.' },
    { t: 'type', scene: { py: 'def double(x):\n    return x * 2\n\nprint(double(5) + 1)' }, q: 'What will this print?', ans: ['11'], ph: 'the output',
      near: ['^10$', 'double(5) is 10. Then what happens?'],
      why: 'double(5) returns 10, and 10 + 1 is 11.' },
    { t: 'code', title: 'Broken function', q: 'This function should return the area of a circle, but it will not even run. Find the bug and fix it.',
      start: 'def area(r)\n    return 3.14 * r ** 2\n\nprint(area(1))\n', test: 'assert abs(area(1) - 3.14) < 1e-9, "area(1) should be 3.14"\nassert abs(area(2) - 12.56) < 1e-9, "area(2) should be 12.56"',
      hint: 'Look at the end of the def line.', sol: 'def area(r):\n    return 3.14 * r ** 2\n\nprint(area(1))',
      why: 'A def line must end with a colon, just like for and if lines.' },
    { t: 'type', scene: { py: 'def show(x):\n    print(x)\n\ny = show(5)\nprint(y)' }, q: 'This prints two lines. The first is 5. What is the <b>second</b> line?', ans: ['None'], ph: 'the second line',
      near: ['^5$', 'show prints 5, but what does it return?'], hint: 'show has no return line.',
      why: 'show prints 5 but never returns anything, so y gets None. This is why model functions must return their prediction.' },
    { t: 'order', q: 'Put the lines in order to make a function that returns the squared error and test it.',
      items: ['<code>def squared_error(y, y_hat):</code>', `<code>${IND}diff = y - y_hat</code>`, `<code>${IND}return diff ** 2</code>`, '<code>print(squared_error(5, 3))</code>'],
      why: 'The def line comes first, the body is indented, return is last inside the function, and the call comes after the function exists.' },
    { t: 'code', title: 'max_value', q: 'Write <code>max_value(nums)</code> that returns the largest number in a list, without using <code>max()</code>.',
      start: 'def max_value(nums):\n    best = nums[0]\n    # loop and update best\n\n    return best\n',
      test: 'assert "max(" not in _code.replace("max_value(", ""), "Try it without the built-in max()"\nassert max_value([3, 9, 2]) == 9, "max_value([3, 9, 2]) should be 9"\nassert max_value([-5, -2, -8]) == -2, "max_value([-5, -2, -8]) should be -2"',
      hint: 'for n in nums:\n    if n > best:\n        best = n', sol: 'def max_value(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best',
      why: 'Start with the first item as the best so far, then replace it whenever you see something bigger. Starting at nums[0] instead of 0 makes it work for negative numbers too.' },
    { t: 'code', title: 'squared_error', q: 'Write <code>squared_error(y, y_hat)</code> that returns (y − y_hat) squared.',
      start: 'def squared_error(y, y_hat):\n    return \n', test: 'assert squared_error(5, 3) == 4, "squared_error(5, 3) should be 4"\nassert squared_error(3, 5) == 4, "squared_error(3, 5) should also be 4"',
      hint: 'Use ** 2', sol: 'def squared_error(y, y_hat):\n    return (y - y_hat) ** 2',
      why: 'Squaring makes every error positive, so a miss of +2 and a miss of −2 both count as 4.' },
    { t: 'type', q: 'A model predicts house prices with ŷ = 20 · x + 50. What does it predict for x = 10?', ans: ['250'], ph: 'a number',
      hint: 'Multiply 20 by 10, then add 50.', why: '20 × 10 + 50 = 250.' },
    { t: 'type', q: 'The real values are 8 and 2. A model predicts 5 and 5. What is the MSE?', ans: ['9', '9.0'], ph: 'a number',
      near: ['^0$', 'The errors are +3 and −3. They cancel only if you forget to square them.'], hint: 'Errors: 8 − 5 = 3 and 2 − 5 = −3. Square each, then average.',
      why: 'Squared errors are 9 and 9, and their average is 9. Without squaring, the errors would cancel to 0 and hide the misses.' },
    { t: 'code', title: 'mse', q: 'Write <code>mse(ys, y_hats)</code>: the mean of the squared errors for two lists of the same length.',
      start: 'def squared_error(y, y_hat):\n    return (y - y_hat) ** 2\n\ndef mse(ys, y_hats):\n    total = 0\n    # loop over positions with range(len(ys))\n\n    return total / len(ys)\n',
      test: 'assert abs(mse([1, 2, 3], [1, 2, 5]) - 4/3) < 1e-9, "mse([1, 2, 3], [1, 2, 5]) should be 4/3"\nassert mse([10, 20], [10, 20]) == 0, "A perfect prediction has mse 0"',
      hint: 'for i in range(len(ys)):\n    total += squared_error(ys[i], y_hats[i])',
      sol: 'def squared_error(y, y_hat):\n    return (y - y_hat) ** 2\n\ndef mse(ys, y_hats):\n    total = 0\n    for i in range(len(ys)):\n        total += squared_error(ys[i], y_hats[i])\n    return total / len(ys)',
      why: 'range(len(ys)) gives every position, so you can pair ys[i] with y_hats[i]. Functions can call other functions you wrote.' },
    { t: 'multi', q: 'Why do we square the errors before averaging? Choose all that apply.',
      a: ['So errors above and below the real value do not cancel out', 'So big misses count much more than small ones', 'So the MSE is never negative', 'So the model trains itself', 'Because Python cannot subtract'], c: [0, 1, 2],
      why: 'Squaring makes every error positive (no cancelling, no negative MSE) and makes a big miss count a lot more than a small one.' },
    { t: 'code', title: 'Score a line', q: 'Write <code>line_mse(xs, ys, m, b)</code>: predict every x with <code>m * x + b</code>, then return the MSE against ys. Then change <code>best_m</code> and <code>best_b</code> to get an MSE under 160 on the house data.',
      start: 'def line_mse(xs, ys, m, b):\n    total = 0\n    for i in range(len(xs)):\n        y_hat = \n        total += (ys[i] - y_hat) ** 2\n    return total / len(xs)\n\nsizes  = [10, 15, 20, 25]\nprices = [260, 340, 470, 540]\nbest_m = 20\nbest_b = 50\nprint(line_mse(sizes, prices, best_m, best_b))\n',
      test: 'assert line_mse([1, 2], [3, 5], 2, 1) == 0, "line_mse([1, 2], [3, 5], 2, 1) should be 0"\nassert line_mse([10, 15, 20, 25], [260, 340, 470, 540], 20, 50) == 175, "With m=20, b=50 the MSE should be 175"\nassert line_mse([10, 15, 20, 25], [260, 340, 470, 540], best_m, best_b) < 160, "Your best_m and best_b give an MSE of 160 or more. Try a slightly smaller m and a bigger b."',
      hint: 'y_hat = m * xs[i] + b. Then try best_m = 19.4 and adjust best_b.',
      sol: 'def line_mse(xs, ys, m, b):\n    total = 0\n    for i in range(len(xs)):\n        y_hat = m * xs[i] + b\n        total += (ys[i] - y_hat) ** 2\n    return total / len(xs)\n\nsizes  = [10, 15, 20, 25]\nprices = [260, 340, 470, 540]\nbest_m = 19.4\nbest_b = 63\nprint(line_mse(sizes, prices, best_m, best_b))',
      why: 'You just trained a model by hand: try settings, measure the MSE, and keep the better ones. Later, gradient descent will do this search for you.' }
  ],
  teacher: { classwork: { D: [
    { q: 'A function has no return line. What does calling it give back?', a: ['None', '0', 'The last printed value', 'An error'], c: 0 },
    { q: 'In ŷ = m · x + b, what is ŷ?', a: ['The prediction', 'The slope', 'The real value', 'The error'], c: 0 },
    { q: 'Model A has MSE 40 and model B has MSE 12 on the same data. Which fits better?', a: ['Model B, because lower MSE means smaller errors', 'Model A, because a bigger number is better', 'They are the same', 'You cannot compare MSE'], c: 0 }
  ] } }
});
})(window.AIO);
