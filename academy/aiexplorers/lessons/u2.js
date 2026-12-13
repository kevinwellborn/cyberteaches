// AI Explorers Classroom Edition · Unit 2: Reading Python. All writing is original CyberTeaches content.
// Middle school (grades 6 to 8). The USA Junior AI Olympiad asks students to READ and trace simple Python and
// pseudocode (writing code is not required), so most challenges are "what does it print?". A few short code
// challenges let students change one or two lines and run real Python (Pyodide) to build confidence.
// Challenge types and scenes: see lessons/u1.js. code = real Python: start, test (asserts; _out = what it printed,
// _code = the code), sol. Learn sections can have run: 'python' for a Try it cell.
(function(AIX){

AIX.lesson({
  id: '2.1', title: 'Values, Variables and print', tagline: 'Read Python like a computer: print, text and numbers, variables and math',
  goal: 'Predict what print shows, tell text from numbers, trace variables as they change, and work out math in Python\'s order.',
  learn: [
    { h: 'Your first line of Python', html: `<p>Python runs code <b>one line at a time, from top to bottom</b>. <code>print()</code> shows something on the screen. That is called <b>output</b>.</p>
      <ul><li>Text goes inside quotes: <code>print("Hi")</code> shows <b>Hi</b>. Text in quotes is called a <b>string</b>.</li>
      <li>Numbers do not need quotes: <code>print(7)</code> shows <b>7</b>.</li>
      <li><code>print("2 + 3")</code> shows <b>2 + 3</b>, but <code>print(2 + 3)</code> shows <b>5</b>. Quotes mean "show exactly this."</li></ul>
      <p>Press <b>Run</b>. The first run takes a few seconds while Python loads.</p>`,
      run: 'print("Hello, AI Explorers!")\nprint(2 + 3)\nprint("2 + 3")' },
    { h: 'Variables store values', html: `<p>A <b>variable</b> is a name that stores a value, like a labeled box. The <code>=</code> sign means <b>store</b>: take the value on the right and put it in the name on the left.</p>
      <p>A variable can change. When you store a new value, the old one is replaced.</p>`,
      scene: { py: 'score = 10\nscore = score + 5\nprint(score)\n# score starts at 10.\n# Then score + 5 is 15, and 15 is stored back in score.\n# Output: 15' },
      tip: 'Read score = score + 5 from right to left: first work out score + 5, then store the answer in score.' },
    { h: 'Math in Python', html: `<p>Python does math like a calculator: <code>+</code> add, <code>-</code> subtract, <code>*</code> multiply, <code>/</code> divide.</p>
      <p>It follows the same order as math class: <b>parentheses first</b>, then <b>* and /</b>, then <b>+ and -</b>. So <code>2 + 3 * 4</code> is 14, but <code>(2 + 3) * 4</code> is 20.</p>
      <p>Dividing with <code>/</code> always gives a decimal: <code>10 / 2</code> is <b>5.0</b>.</p>`,
      run: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(10 / 2)' },
    { h: 'Tracing: be the computer', html: `<p><b>Tracing</b> means running code in your head, one line at a time, and writing down each variable's value. It is the most important skill in this unit, and it is exactly what the junior olympiad asks you to do.</p>`,
      scene: { table: [['Line', 'Code', 'a', 'b'], ['1', 'a = 4', '4', ''], ['2', 'b = a * 2', '4', '8'], ['3', 'a = b - 1', '7', '8'], ['4', 'print(a, b)', 'shows 7 8', '']] } }
  ],
  vocab: [['Python', 'a popular programming language used for AI', 'Python'],
    ['output', 'what a program shows, for example with print()', 'salida'],
    ['string', 'text inside quotes, like "hello"', 'cadena de texto'],
    ['variable', 'a name that stores a value', 'variable'],
    ['assign', 'to store a value in a variable with =', 'asignar'],
    ['value', 'a piece of data, like 7 or "cat"', 'valor'],
    ['order of operations', 'the rule for which math to do first: parentheses, then * and /, then + and -', 'orden de las operaciones'],
    ['trace', 'to run code in your head one line at a time, tracking each variable', 'rastrear']],
  frames: ['This line stores ___ in the variable ___.', 'The program prints ___ because ___.', 'When I trace the code, after line ___ the variable ___ is ___.'],
  recap: 'Python runs top to bottom. print() shows output; text in quotes is shown exactly. A variable stores a value with =, and storing a new value replaces the old one. Python follows the order of operations, and / always gives a decimal. Tracing means running code in your head and tracking each variable.',
  challenges: [
    { t: 'type', scene: { py: 'print("Hi there")' }, q: 'What will this code print? Type the output exactly.', ans: ['Hi there'], ph: 'the output',
      near: ['"', 'The quotes are not shown. Only the text inside them is printed.'], why: 'print shows the text inside the quotes, without the quotes.' },
    { t: 'mc', scene: { py: 'print("4 + 4")' }, q: 'What will this code print?', a: ['4 + 4', '8', '44', 'An error'], c: 0,
      no: { 1: 'Look at the quotes. Text in quotes is shown exactly as written.' }, why: 'Because 4 + 4 is inside quotes, it is a string, so Python shows it exactly: 4 + 4.' },
    { t: 'type', scene: { py: 'print(2 + 3 * 4)' }, q: 'What will this code print?', ans: ['14'], ph: 'a number',
      near: ['^20$', 'Python multiplies before it adds.'], hint: 'Do 3 * 4 first.', why: '3 * 4 = 12 first, then 2 + 12 = 14.' },
    { t: 'type', scene: { py: 'x = 5\nx = x + 3\nprint(x)' }, q: 'What will this code print?', ans: ['8'], ph: 'a number',
      near: ['^5$', 'The second line changes x.'], why: 'x starts at 5. Then x + 3 is 8, and 8 is stored back in x.' },
    { t: 'type', scene: { py: 'a = 4\nb = a * 2\na = b - 1\nprint(a)' }, q: 'Trace the code. What will it print?', ans: ['7'], ph: 'a number',
      near: ['^4$', 'Line 3 gives a a new value.'], hint: 'After line 2, b is 8. What is b - 1?', why: 'a = 4, then b = 8, then a = 8 - 1 = 7.' },
    { t: 'mc', scene: { py: 'print(10 / 2)' }, q: 'What will this code print?', a: ['5.0', '5', '10 / 2', '2'], c: 0,
      why: 'Dividing with / always gives a decimal number in Python, so the answer is 5.0.' },
    { t: 'order', q: 'Put the lines in order so the program prints <code>12</code>.',
      items: ['<code>apples = 5</code>', '<code>apples = apples + 1</code>', '<code>total = apples * 2</code>', '<code>print(total)</code>'],
      why: 'apples starts at 5 and becomes 6. Then total = 6 * 2 = 12, and print shows it. A variable must have a value before it is used.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'This program crashes. Tap the line with the mistake.',
      lines: ['name = "Ada"', 'age = 12', 'print("Name:", name', 'print("Age:", age)'], c: [2],
      hint: 'Count the parentheses on each line.', why: 'Line 3 opens a parenthesis but never closes it. It should end with ).' },
    { t: 'mc', scene: { py: 'cats = 3\ndogs = 4\npets = cats + dogs\ncats = 10\nprint(pets)' }, q: 'What will this code print?', a: ['7', '14', '10', '13'], c: 0,
      hint: 'pets was worked out on line 3. Does changing cats later change pets?',
      why: 'pets became 7 on line 3. Changing cats on line 4 does not go back and change pets.' },
    { t: 'code', title: 'Say hello', q: 'Change the code so it prints exactly <code>Hello, AI!</code>',
      start: 'print("Hello, world!")\n', test: 'assert _out.strip() == "Hello, AI!", "It should print exactly: Hello, AI!"',
      hint: 'Change only the text inside the quotes.', sol: 'print("Hello, AI!")',
      why: 'print shows exactly the text inside the quotes, with the same capital letters and punctuation.' },
    { t: 'code', title: 'Minutes in a day', q: 'Finish the second line so <code>minutes</code> stores the number of minutes in a day (24 hours, 60 minutes each). Let Python do the math.',
      start: 'hours = 24\nminutes = \nprint(minutes)\n', test: 'assert minutes == 1440, f"minutes is {minutes}. Try hours * 60."',
      hint: 'In Python, * means multiply.', sol: 'hours = 24\nminutes = hours * 60\nprint(minutes)',
      why: '24 * 60 = 1440. Using the variable hours makes the code easy to read and change.' },
    { t: 'type', scene: { py: 'n = 6\nn = n * n\nn = n - 6\nprint(n)' }, q: 'Trace carefully. What will this code print?', ans: ['30'], ph: 'a number',
      hint: 'After line 2, n is 36.', why: 'n = 6, then 6 * 6 = 36, then 36 - 6 = 30.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does print("7 * 2") show?', a: ['7 * 2', '14', '72', 'Nothing'], c: 0 },
    { q: 'What does the = sign mean in Python?', a: ['Store the value on the right in the name on the left', 'The two sides are always equal', 'Add two numbers', 'Print a value'], c: 0 },
    { q: 'What is 3 + 2 * 5 in Python?', a: ['13', '25', '10', '30'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '2.2', title: 'If and Else', tagline: 'Comparisons, True and False, and code that makes decisions',
  goal: 'Evaluate comparisons as True or False, trace if, elif and else, and read the same decision written as pseudocode.',
  learn: [
    { h: 'True or False?', html: `<p>A <b>comparison</b> asks a yes-or-no question. Its answer is <code>True</code> or <code>False</code> (these are called <b>Booleans</b>).</p>
      <ul><li><code>&gt;</code> greater than, <code>&lt;</code> less than</li><li><code>&gt;=</code> greater than or equal to, <code>&lt;=</code> less than or equal to</li>
      <li><code>==</code> is equal to (two equal signs!), <code>!=</code> is not equal to</li></ul>
      <p>Remember: one <code>=</code> stores a value. Two <code>==</code> compares.</p>`,
      run: 'print(7 > 3)\nprint(7 < 3)\nprint(5 == 5)\nprint(5 != 5)\nprint(10 >= 10)' },
    { h: 'if and else', html: `<p><code>if</code> runs its indented lines only when the condition is <code>True</code>. <code>else</code> runs when it is <code>False</code>. Exactly one of the two runs.</p>
      <p>The colon <code>:</code> and the <b>indent</b> (4 spaces) show which lines belong to the if or the else.</p>`,
      scene: { py: 'temp = 75\nif temp > 70:\n    print("Wear shorts")\nelse:\n    print("Wear pants")\nprint("Have a nice day")\n# temp > 70 is True, so it prints:\n# Wear shorts\n# Have a nice day' },
      tip: 'The last line is not indented, so it runs every time, no matter what the if decided.' },
    { h: 'More choices with elif', html: `<p><code>elif</code> means "else if." Python checks each condition <b>from top to bottom</b> and runs the <b>first</b> one that is True, then skips the rest.</p>`,
      scene: { py: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep practicing")\n# 85 >= 90 is False. 85 >= 80 is True, so it prints B.' },
      run: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep practicing")' },
    { h: 'Decisions in AI', html: `<p>A simple AI model can be a set of decisions. This rule guesses whether an animal is a cat or a dog, like the data in Unit 1. Real models learn their rules from data instead of a person writing them.</p>
      <p>The same idea is often written in <b>pseudocode</b>, plain steps that look like code:</p>`,
      scene: { code: 'IF sound = "meow"\n    guess ← "cat"\nELSE\n    guess ← "dog"\nDISPLAY guess' } }
  ],
  vocab: [['comparison', 'a question that compares two values, like 5 > 3', 'comparación'],
    ['Boolean', 'a value that is either True or False', 'booleano'],
    ['condition', 'the comparison an if checks', 'condición'],
    ['if statement', 'code that runs only when its condition is True', 'sentencia if'],
    ['else', 'the part that runs when the if condition is False', 'si no (else)'],
    ['elif', 'short for "else if": another condition to check', 'elif (si no, si)'],
    ['indent', 'spaces at the start of a line that show it belongs to an if, else or loop', 'sangría'],
    ['pseudocode', 'plain steps that look like code, used to explain an algorithm', 'pseudocódigo']],
  frames: ['The condition ___ is True because ___.', 'Only the ___ part runs, so the output is ___.', 'In pseudocode, ← means ___.'],
  recap: 'Comparisons give True or False. if runs its indented lines when the condition is True, else runs when it is False. elif checks more conditions in order and only the first True one runs. One = stores, two == compares. Pseudocode writes the same decisions in plain steps.',
  challenges: [
    { t: 'sort', q: 'Is each comparison True or False?', bins: ['True', 'False'],
      items: [['<code>8 &gt; 3</code>', 0], ['<code>2 &gt; 9</code>', 1], ['<code>5 == 5</code>', 0], ['<code>4 != 4</code>', 1], ['<code>10 &gt;= 10</code>', 0], ['<code>7 &lt; 7</code>', 1]],
      why: '8 > 3, 5 == 5 and 10 >= 10 are True. 2 > 9 is False, 4 != 4 is False (they are equal), and 7 < 7 is False (7 is not less than itself).' },
    { t: 'type', scene: { py: 'x = 12\nif x > 10:\n    print("big")\nelse:\n    print("small")' }, q: 'What will this code print?', ans: ['big'], ph: 'the output',
      why: '12 > 10 is True, so the if part runs and prints big.' },
    { t: 'type', scene: { py: 'x = 7\nif x > 10:\n    print("big")\nelse:\n    print("small")' }, q: 'What will this code print?', ans: ['small'], ph: 'the output',
      why: '7 > 10 is False, so the else part runs and prints small.' },
    { t: 'mc', q: 'What is the difference between <code>=</code> and <code>==</code> in Python?',
      a: ['= stores a value; == checks if two values are equal', 'They mean the same thing', '== stores a value; = checks if two values are equal', '== is a typo'], c: 0,
      why: 'One equal sign stores (assigns). Two equal signs compare and give True or False.' },
    { t: 'type', scene: { py: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")' },
      q: 'What will this code print?', ans: ['B'], ph: 'the output', hint: 'Check each condition from the top. Is 85 >= 90?',
      why: '85 >= 90 is False, so Python checks the elif: 85 >= 80 is True, so it prints B and skips the else.' },
    { t: 'mc', scene: { py: 'age = 13\nif age >= 13:\n    print("teen")\nprint("done")' }, q: 'What will this code print?',
      a: ['teen, then done', 'teen only', 'done only', 'Nothing'], c: 0,
      why: '13 >= 13 is True, so teen prints. print("done") is not indented, so it runs every time.' },
    { t: 'mc', scene: { py: 'age = 11\nif age >= 13:\n    print("teen")\nprint("done")' }, q: 'What will this code print now?',
      a: ['done only', 'teen, then done', 'teen only', 'Nothing'], c: 0,
      why: '11 >= 13 is False, so the indented line is skipped. The last line still runs: done.' },
    { t: 'spot', title: 'Find the bugs', mono: true, q: 'This code has two mistakes. Tap both lines.',
      lines: ['level = 3', 'if level = 3', '    print("Level three!")', 'else:', 'print("Another level")'], c: [1, 4],
      hint: 'Look for a missing colon or the wrong equal sign, and a line that should be indented.',
      why: 'Line 2 should be if level == 3: (two equal signs and a colon). Line 5 belongs to the else, so it needs 4 spaces of indent.' },
    { t: 'type', scene: { code: 'sound ← "woof"\nIF sound = "meow"\n    guess ← "cat"\nELSE\n    guess ← "dog"\nDISPLAY guess' },
      q: 'This is pseudocode. In pseudocode, ← means "store" and = means "is equal to". What does it display?', ans: ['dog'], ph: 'the output',
      why: 'sound is "woof", so sound = "meow" is false. The ELSE part stores "dog" in guess, and DISPLAY shows dog.' },
    { t: 'code', title: 'Fix the condition', q: 'A ride lets you on if you are at least 48 inches tall. This code says a 48-inch rider cannot ride. Change one thing so it prints <code>You can ride!</code>',
      start: 'height = 48\nif height > 48:\n    print("You can ride!")\nelse:\n    print("Sorry, not yet")\n',
      test: 'assert _out.strip() == "You can ride!", "With height = 48, it should print: You can ride!"\nassert "height = 48" in _code, "Keep height = 48"',
      hint: '"At least 48" means greater than OR equal to.', sol: 'height = 48\nif height >= 48:\n    print("You can ride!")\nelse:\n    print("Sorry, not yet")',
      why: '"At least 48" includes 48 itself, so the condition needs >=. Small mistakes like > instead of >= are very common bugs.' },
    { t: 'code', title: 'Cat or dog?', q: 'Change the value of <code>weight</code> so this simple model prints <code>dog</code>. Do not change the if.',
      start: 'weight = 4\nif weight > 10:\n    print("dog")\nelse:\n    print("cat")\n',
      test: 'assert _out.strip() == "dog", "It should print dog. What weight makes weight > 10 True?"\nassert "if weight > 10:" in _code, "Keep the if line the same"',
      hint: 'Pick any number bigger than 10.', sol: 'weight = 25\nif weight > 10:\n    print("dog")\nelse:\n    print("cat")',
      why: 'Any weight above 10 makes the condition True, so the model guesses dog. This one-rule model is very simple; real models learn many rules from data.' },
    { t: 'type', scene: { py: 'n = 15\nif n > 20:\n    print("A")\nelif n > 10:\n    print("B")\nelif n > 5:\n    print("C")\nelse:\n    print("D")' },
      q: 'What will this code print?', ans: ['B'], ph: 'the output', near: ['^C$', 'n > 5 is True too, but Python stops at the first True condition.'],
      why: '15 > 20 is False. 15 > 10 is True, so it prints B. Python stops at the first True condition, even though 15 > 5 is also True.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does 9 != 9 give?', a: ['False', 'True', '9', 'An error'], c: 0 },
    { q: 'In an if / elif / else, how many of the parts run?', a: ['Exactly one: the first one whose condition is True, or else the else', 'All of them', 'None of them', 'Only the last one'], c: 0 },
    { q: 'How does Python know which lines belong to an if?', a: ['They are indented under it', 'They are in capital letters', 'They have a # in front', 'They are on the same line'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '2.3', title: 'Loops', tagline: 'Repeat steps with for and range, keep a running total, and loop while something is true',
  goal: 'Trace for loops with range, predict how many times a loop runs, follow a running total, and trace a simple while loop.',
  learn: [
    { h: 'Repeat with for', html: `<p>A <b>loop</b> repeats code. A <code>for</code> loop runs its indented lines once for each value.</p>
      <p><code>range(4)</code> gives the numbers <b>0, 1, 2, 3</b>: it starts at 0 and stops <b>before</b> 4. So the loop runs 4 times.</p>`,
      run: 'for i in range(4):\n    print("Round", i)\nprint("Done!")' },
    { h: 'Start and stop', html: `<p><code>range(start, stop)</code> starts at start and stops <b>before</b> stop. <code>range(2, 6)</code> gives 2, 3, 4, 5.</p>
      <p><code>range(start, stop, step)</code> counts by step: <code>range(0, 10, 3)</code> gives 0, 3, 6, 9.</p>`,
      run: 'for n in range(2, 6):\n    print(n)\nprint("---")\nfor n in range(0, 10, 3):\n    print(n)',
      tip: 'The stop number is never included. range(1, 4) gives 1, 2, 3, not 4.' },
    { h: 'A running total', html: `<p>Loops often build an answer step by step. Start a variable at 0, then add to it each time around. This is called an <b>accumulator</b>.</p>`,
      scene: { table: [['Loop turn', 'i', 'total after this turn'], ['before the loop', '', '0'], ['1st', '1', '1'], ['2nd', '2', '3'], ['3rd', '3', '6'], ['4th', '4', '10']] },
      run: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)' },
    { h: 'Loop while something is true', html: `<p>A <code>while</code> loop keeps going <b>as long as</b> its condition is True. Something inside the loop must change, or it will loop forever.</p>
      <p>Training an AI works like a loop: <b>guess, check the error, adjust, repeat</b>, until the error is small enough.</p>`,
      scene: { py: 'n = 1\nwhile n < 20:\n    n = n * 2\nprint(n)\n# n: 1 -> 2 -> 4 -> 8 -> 16 -> 32\n# 32 < 20 is False, so the loop stops. Output: 32' } }
  ],
  vocab: [['loop', 'code that repeats', 'bucle'],
    ['for loop', 'a loop that runs once for each value, like each number in a range', 'bucle for'],
    ['range', 'a list of numbers to loop over; it stops before the stop number', 'rango'],
    ['iteration', 'one time through a loop', 'iteración'],
    ['accumulator', 'a variable that builds up an answer in a loop, like a running total', 'acumulador'],
    ['while loop', 'a loop that repeats as long as its condition is True', 'bucle while'],
    ['infinite loop', 'a loop that never stops because its condition never becomes False', 'bucle infinito'],
    ['step', 'how much a range counts by each time', 'paso']],
  frames: ['range(___) gives the numbers ___.', 'This loop runs ___ times because ___.', 'After the loop, total is ___.'],
  recap: 'A for loop repeats its indented lines once for each value. range(n) gives 0 up to n - 1; range(start, stop, step) starts at start, counts by step, and stops before stop. An accumulator builds a total in a loop. A while loop repeats as long as its condition is True.',
  challenges: [
    { t: 'mc', q: 'Which numbers does <code>range(5)</code> give?', a: ['0, 1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '5'], c: 0,
      why: 'range(5) starts at 0 and stops before 5.' },
    { t: 'type', scene: { py: 'for i in range(3):\n    print("hi")' }, q: 'How many times does this print <b>hi</b>? Type a number.', ans: ['3', 'three'], ph: 'a number',
      why: 'range(3) gives 0, 1, 2: three values, so the loop runs 3 times.' },
    { t: 'mc', q: 'Which numbers does <code>range(2, 7)</code> give?', a: ['2, 3, 4, 5, 6', '2, 3, 4, 5, 6, 7', '3, 4, 5, 6, 7', '2, 7'], c: 0,
      why: 'It starts at 2 and stops before 7.' },
    { t: 'mc', q: 'Which numbers does <code>range(1, 10, 4)</code> give?', a: ['1, 5, 9', '1, 4, 7, 10', '4, 8', '1, 5, 9, 13'], c: 0,
      why: 'Start at 1 and count by 4: 1, 5, 9. The next would be 13, which is past the stop.' },
    { t: 'type', scene: { py: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)' }, q: 'What will this code print?', ans: ['10'], ph: 'a number',
      near: ['^15$', 'range(1, 5) stops before 5.'], hint: 'Add 1 + 2 + 3 + 4.', why: 'range(1, 5) gives 1, 2, 3, 4, and 1 + 2 + 3 + 4 = 10.' },
    { t: 'type', scene: { py: 'count = 0\nfor n in range(10):\n    if n > 6:\n        count = count + 1\nprint(count)' }, q: 'What will this code print?', ans: ['3'], ph: 'a number',
      hint: 'Which numbers from 0 to 9 are greater than 6?', why: 'Only 7, 8 and 9 are greater than 6, so count goes up 3 times.' },
    { t: 'type', scene: { py: 'n = 1\nwhile n < 20:\n    n = n * 2\nprint(n)' }, q: 'What will this code print?', ans: ['32'], ph: 'a number',
      near: ['^16$', 'When n is 16, 16 < 20 is still True, so the loop runs once more.'], why: 'n goes 1, 2, 4, 8, 16, 32. When n is 32, 32 < 20 is False and the loop stops.' },
    { t: 'order', q: 'Put the lines in order so the program adds up 1 + 2 + 3 and prints <code>6</code>. Indents are shown.',
      items: ['<code>total = 0</code>', '<code>for n in range(1, 4):</code>', '<code>&nbsp;&nbsp;&nbsp;&nbsp;total = total + n</code>', '<code>print(total)</code>'],
      why: 'Start the total at 0 before the loop, add inside the loop (indented), and print after the loop so it prints once.' },
    { t: 'mc', scene: { py: 'for i in range(3):\n    print("A")\nprint("B")' }, q: 'What does this print?', a: ['A, A, A, then B once', 'A, B, A, B, A, B', 'A once, then B three times', 'A, A, A, B, B, B'], c: 0,
      why: 'Only the indented line is inside the loop. print("B") runs once, after the loop ends.' },
    { t: 'spot', title: 'Find the forever loop', mono: true, q: 'This loop never stops. Tap the line that should change n but does not.',
      lines: ['n = 0', 'while n < 5:', '    print(n)', '    n = n'], c: [3],
      hint: 'For the loop to end, n has to get bigger.', why: 'n = n never changes n, so n < 5 stays True forever. It should be n = n + 1.' },
    { t: 'code', title: 'Count to 5', q: 'Change the <code>range</code> so the loop prints the numbers 1, 2, 3, 4, 5, one per line.',
      start: 'for n in range(1, 5):\n    print(n)\n', test: 'assert _out.split() == ["1", "2", "3", "4", "5"], "It should print 1, 2, 3, 4 and 5 on separate lines"',
      hint: 'The stop number is never included.', sol: 'for n in range(1, 6):\n    print(n)',
      why: 'range(1, 6) gives 1 through 5, because it stops before 6.' },
    { t: 'code', title: 'Times table', q: 'Change one number so this loop prints the 7 times table: 7, 14, 21, 28, 35.',
      start: 'for n in range(1, 6):\n    print(n * 2)\n', test: 'assert _out.split() == ["7", "14", "21", "28", "35"], "It should print 7, 14, 21, 28, 35"',
      hint: 'Which number is n multiplied by?', sol: 'for n in range(1, 6):\n    print(n * 7)',
      why: 'n goes 1 to 5, and n * 7 gives 7, 14, 21, 28, 35. Loops let one line do five lines of work.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How many times does for i in range(6): run?', a: ['6', '5', '7', '0'], c: 0 },
    { q: 'Which is the last number in range(3, 8)?', a: ['7', '8', '3', '6'], c: 0 },
    { q: 'What keeps a while loop from running forever?', a: ['Something inside it changes until the condition is False', 'Indenting it', 'Using print', 'Nothing can stop it'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '2.4', title: 'Lists, Functions and Pseudocode', tagline: 'Store many values, count from 0, reuse code with functions, and read pseudocode',
  goal: 'Read items from a list using indexes that start at 0, trace a loop over a list, trace a function call with return, and explain what a piece of pseudocode does.',
  learn: [
    { h: 'Lists hold many values', html: `<p>A <b>list</b> stores many values in order, inside square brackets: <code>scores = [90, 75, 88]</code>.</p>
      <p>Each item has a position called an <b>index</b>, and Python counts from <b>0</b>. So <code>scores[0]</code> is 90, <code>scores[1]</code> is 75, and <code>scores[2]</code> is 88. <code>scores[-1]</code> is the last item.</p>
      <p><code>len(scores)</code> tells how many items there are: 3.</p>`,
      run: 'scores = [90, 75, 88]\nprint(scores[0])\nprint(scores[2])\nprint(scores[-1])\nprint(len(scores))',
      tip: 'Index 0 is the first item. This trips up almost everyone at first, so slow down on list questions.' },
    { h: 'Looping over a list', html: `<p>A <code>for</code> loop can visit every item of a list. This is how AI code works with a whole dataset: one example at a time.</p>`,
      run: 'temps = [68, 75, 81, 59]\nhot = 0\nfor t in temps:\n    if t > 70:\n        hot = hot + 1\nprint(hot, "hot days")' },
    { h: 'Functions', html: `<p>A <b>function</b> is a named set of steps you can use again and again. <code>def</code> defines it. Values go in through <b>parameters</b>, and <code>return</code> sends the answer back.</p>
      <p>The code inside a function does not run until you <b>call</b> it, like <code>double(5)</code>.</p>`,
      scene: { py: 'def double(x):\n    return x * 2\n\nprint(double(5))\nprint(double(3) + 1)\n# double(5) returns 10\n# double(3) returns 6, and 6 + 1 is 7' },
      run: 'def predict(weight):\n    if weight > 10:\n        return "dog"\n    return "cat"\n\nprint(predict(30))\nprint(predict(4))' },
    { h: 'Reading pseudocode', html: `<p>Contest questions and textbooks often describe an <b>algorithm</b> in pseudocode. Read it like code: trace each step and track the variables. Arrows (←) store values, and lists in pseudocode sometimes count from 1, so read the rules given with each question.</p>`,
      scene: { code: 'total ← 0\nFOR EACH n IN [3, 5, 2]\n    total ← total + n\nDISPLAY total\n// total: 0 → 3 → 8 → 10. Displays 10.' } }
  ],
  vocab: [['list', 'many values stored in order inside [ ]', 'lista'],
    ['index', 'the position of an item in a list; Python starts at 0', 'índice'],
    ['element', 'one item in a list', 'elemento'],
    ['len', 'a Python function that tells how many items a list has', 'len (longitud)'],
    ['function', 'a named set of steps you can call again and again', 'función'],
    ['parameter', 'a name for a value that goes into a function', 'parámetro'],
    ['return', 'sends a value back from a function to where it was called', 'devolver (return)'],
    ['algorithm', 'a set of steps to solve a problem', 'algoritmo']],
  frames: ['scores[___] is ___ because Python counts from ___.', 'When I call ___(___), it returns ___.', 'This pseudocode finds ___ by ___.'],
  recap: 'A list stores values in order. Indexes start at 0, [-1] is the last item, and len() counts the items. A for loop can visit each item. A function is defined with def, runs when it is called, and sends back an answer with return. Pseudocode describes an algorithm in plain steps; trace it like code.',
  challenges: [
    { t: 'type', scene: { py: 'pets = ["cat", "dog", "fish"]\nprint(pets[1])' }, q: 'What will this code print?', ans: ['dog'], ph: 'the output',
      near: ['^cat$', 'Python counts from 0. pets[0] is cat.'], why: 'Indexes start at 0: pets[0] is cat, pets[1] is dog.' },
    { t: 'mc', scene: { py: 'nums = [4, 8, 15, 16, 23]\nprint(nums[-1])' }, q: 'What will this code print?', a: ['23', '4', '16', 'An error'], c: 0,
      why: 'Index -1 means the last item: 23.' },
    { t: 'type', scene: { py: 'nums = [4, 8, 15, 16, 23]\nprint(len(nums))' }, q: 'What will this code print?', ans: ['5'], ph: 'a number',
      near: ['^4$', 'len counts the items. The last index is 4, but there are 5 items.'], why: 'There are 5 items. (The last index is 4, because counting starts at 0.)' },
    { t: 'type', scene: { py: 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint(total)' }, q: 'What will this code print?', ans: ['253'], ph: 'a number',
      why: '90 + 75 + 88 = 253.' },
    { t: 'type', scene: { py: 'temps = [68, 75, 81, 59]\nhot = 0\nfor t in temps:\n    if t > 70:\n        hot = hot + 1\nprint(hot)' }, q: 'What will this code print?', ans: ['2'], ph: 'a number',
      why: 'Only 75 and 81 are greater than 70, so hot goes up twice.' },
    { t: 'type', scene: { py: 'def double(x):\n    return x * 2\n\nprint(double(3) + 1)' }, q: 'What will this code print?', ans: ['7'], ph: 'a number',
      near: ['^8$', 'double(3) is worked out first, then 1 is added.'], why: 'double(3) returns 6, then 6 + 1 = 7.' },
    { t: 'mc', scene: { py: 'def predict(weight):\n    if weight > 10:\n        return "dog"\n    return "cat"\n\nprint(predict(4))' }, q: 'What will this code print?',
      a: ['cat', 'dog', '4', 'Nothing'], c: 0,
      why: '4 > 10 is False, so the function skips the first return and returns "cat".' },
    { t: 'type', scene: { code: 'total ← 0\nFOR EACH n IN [3, 5, 2]\n    total ← total + n\nDISPLAY total' }, q: 'What does this pseudocode display?', ans: ['10'], ph: 'a number',
      why: 'total goes 0, then 3, then 8, then 10.' },
    { t: 'mc', scene: { code: 'best ← list[1]\nFOR EACH item IN list\n    IF item > best\n        best ← item\nDISPLAY best' }, q: 'What does this algorithm find?',
      a: ['The largest item in the list', 'The smallest item in the list', 'The number of items', 'The sum of the items'], c: 0,
      hint: 'best only changes when an item is bigger than it.', why: 'best starts as the first item and is replaced every time a bigger item shows up, so at the end it is the largest. Here this pseudocode counts its list from 1.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'This code should print the <b>first</b> color, red, but it prints green. Tap the line with the mistake.',
      lines: ['colors = ["red", "green", "blue"]', 'first = colors[1]', 'print(first)'], c: [1],
      hint: 'What index does the first item have in Python?', why: 'The first item is colors[0]. colors[1] is the second item, green.' },
    { t: 'code', title: 'Pick the item', q: 'Change the index so the code prints <code>blue</code>.',
      start: 'colors = ["red", "green", "blue"]\nprint(colors[0])\n', test: 'assert _out.strip() == "blue", "It should print blue"\nassert "colors = [\\"red\\", \\"green\\", \\"blue\\"]" in _code, "Keep the list the same"',
      hint: 'Count from 0: red is 0, green is 1, blue is ...', sol: 'colors = ["red", "green", "blue"]\nprint(colors[2])',
      why: 'blue is at index 2. colors[-1] works too, because blue is last.' },
    { t: 'code', title: 'Your own prediction', q: 'This function guesses the season from the temperature. Change the number inside <code>predict( )</code> on the last line so it prints <code>summer</code>.',
      start: 'def predict(temp):\n    if temp > 80:\n        return "summer"\n    elif temp < 40:\n        return "winter"\n    return "spring or fall"\n\nprint(predict(60))\n',
      test: 'assert _out.strip() == "summer", "It should print summer. Which temperatures make temp > 80 True?"\nassert "if temp > 80:" in _code, "Keep the function the same"',
      hint: 'Any temperature above 80 works.', sol: 'def predict(temp):\n    if temp > 80:\n        return "summer"\n    elif temp < 40:\n        return "winter"\n    return "spring or fall"\n\nprint(predict(95))',
      why: 'A temperature above 80 makes the first condition True, so the function returns "summer". You just used a tiny rule-based model, written as a function.' }
  ],
  teacher: { classwork: { D: [
    { q: 'For a = [10, 20, 30], what is a[0]?', a: ['10', '20', '30', 'An error'], c: 0 },
    { q: 'What does return do in a function?', a: ['Sends a value back to where the function was called', 'Prints the value', 'Ends the whole program', 'Starts a loop'], c: 0 },
    { q: 'When does the code inside a def run?', a: ['When the function is called', 'Right away, when Python reads def', 'Never', 'Only once a day'], c: 0 }
  ] } }
});

})(window.AIX);
