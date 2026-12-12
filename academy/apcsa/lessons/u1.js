// AP CSA Classroom Edition · Unit 1: Using Objects and Methods. All writing is original CyberTeaches content.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// teacher = the lesson plan, slides and classwork built by tools/teacher-resources/apcsa-build.js.
(function(CSAC){
CSAC.lesson({
  id: '1.1', title: 'Algorithms, Programming and Compilers', tagline: 'From a step-by-step plan to Java code the computer can run',
  goal: 'Explain what an algorithm is, how Java code is compiled and run, and tell syntax errors, logic errors and exceptions apart.',
  learn: [
    { h: 'Algorithms come first', html: `<p>An <b>algorithm</b> is a step-by-step plan that solves a problem. A recipe, directions to school and the steps to find the biggest number in a list are all algorithms.</p>
      <p>A <b>program</b> is an algorithm written in a programming language, so a computer can follow it. In this course the language is <b>Java</b>.</p>` },
    { h: 'Your first Java program', html: `<p>Every Java program lives inside a <b>class</b>. It starts running at the <b>main method</b>. Each statement ends with a <b>semicolon</b>, and curly braces <code>{ }</code> group code together.</p>`,
      scene: { code: 'public class Hello\n{\n    public static void main(String[] args)\n    {\n        System.out.println("Hello, world!");\n    }\n}' },
      tip: 'Java is case-sensitive: System and system are different words. Only System works here.' },
    { h: 'Compile, then run', html: `<p>You write <b>source code</b> in a <code>.java</code> file. The <b>compiler</b> checks it against Java's rules and translates it into <b>bytecode</b>. The <b>Java Virtual Machine (JVM)</b> then runs the bytecode.</p>
      <p>If the code breaks a rule, the compiler stops and lists the errors. Nothing runs until they are fixed.</p>` },
    { h: 'Three kinds of errors', html: `<ul><li><b>Syntax error</b> (compile-time): breaks the rules of Java, like a missing semicolon. The compiler finds it.</li>
      <li><b>Logic error</b>: the program runs but gives the wrong answer, like using + where you meant *.</li>
      <li><b>Exception</b> (run-time error): the program compiles but crashes while running, like dividing an int by zero.</li></ul>`,
      scene: { table: [['Error', 'When it shows up', 'Example'], ['Syntax error', 'When you compile', 'System.out.println("Hi")  (no semicolon)'], ['Logic error', 'When you check the output', 'average = a + b / 2;'], ['Exception', 'While the program runs', 'int x = 10 / 0;']] } }
  ],
  vocab: [['algorithm', 'a step-by-step plan for solving a problem', 'algoritmo'],
    ['program', 'an algorithm written in a language a computer can run', 'programa'],
    ['compiler', 'a tool that checks source code and translates it into code the computer can run', 'compilador'],
    ['syntax error', 'a mistake in the rules of the language, found when the code is compiled', 'error de sintaxis'],
    ['logic error', 'a mistake that makes a program run but give the wrong result', 'error lógico'],
    ['exception', 'an error that stops a program while it is running', 'excepción'],
    ['main method', 'the method where a Java program starts running', 'método main']],
  frames: ['An algorithm for ___ is: first ___, then ___.', 'This is a ___ error because ___.', 'The compiler finds ___, but it cannot find ___.'],
  recap: 'An algorithm is a plan; a program is that plan in Java. The compiler checks the rules and makes bytecode the JVM runs. Syntax errors stop compiling, logic errors give wrong answers, and exceptions crash a running program.',
  challenges: [
    { t: 'mc', q: 'Which is the best description of an algorithm?', a: ['A step-by-step plan for solving a problem', 'A file that ends in .java', 'A computer that runs Java', 'A list of error messages'], c: 0,
      why: 'An algorithm is the plan itself. It can be written in English, drawn as a flowchart or coded in Java.' },
    { t: 'order', q: 'Put the steps in order, from writing code to seeing it run.',
      items: ['Write the source code in a .java file', 'The compiler checks the code for syntax errors', 'The compiler translates the code into bytecode', 'The Java Virtual Machine runs the bytecode'],
      why: 'Code is written, compiled (checked and translated) and then run by the JVM.' },
    { t: 'sort', q: 'Sort each problem by the kind of error.', bins: ['Syntax error', 'Logic error', 'Exception'],
      items: [['A statement is missing its semicolon', 0], ['The program prints 25 when the right answer is 52', 1], ['The program divides an int by zero while running', 2], ['The word String is typed as string', 0], ['A loop adds the tax twice, so the total is too high', 1], ['The program asks for item 10 of a 5-item list and crashes', 2]],
      why: 'The compiler catches broken rules (syntax). Wrong answers are logic errors. Crashes while running are exceptions.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'This program will not compile. Tap the line with the syntax error.',
      lines: ['public class Greeting', '{', '    public static void main(String[] args)', '    {', '        System.out.println("Good morning")', '    }', '}'], c: [4],
      hint: 'Look at the end of each statement.', why: 'Every Java statement ends with a semicolon. Line 5 is missing one.' },
    { t: 'mc', scene: { code: 'public class Pay\n{\n    public static void main(String[] args)\n    {\n        // pay for 8 hours at $15 an hour\n        System.out.println(8 + 15);\n    }\n}' },
      q: 'This program compiles and prints 23. What kind of error does it have?', a: ['Syntax error', 'Logic error', 'Exception', 'No error'], c: 1,
      why: 'It runs, but the answer is wrong: pay should be 8 * 15 = 120. A wrong answer from code that runs is a logic error.' },
    { t: 'mc', q: 'Where does a Java program start running?', a: ['At the first line of the file', 'At the main method', 'At the last method in the class', 'At the class name'], c: 1,
      why: 'The JVM looks for public static void main(String[] args) and starts there.' },
    { t: 'type', scene: { code: 'System.out.println("Java");' }, q: 'What does this statement print?', ans: ['Java'], ph: 'the output',
      hint: 'The quotes are not printed.', why: 'Text in double quotes is a String. println prints it without the quotes.' },
    { t: 'multi', q: 'Which of these does the compiler catch before the program runs? Choose all that apply.',
      a: ['A missing semicolon', 'A misspelled keyword such as publc', 'A formula that gives the wrong total', 'A missing closing brace }', 'Dividing by zero using a value read while the program runs'], c: [0, 1, 3],
      why: 'Broken rules (semicolons, keywords, braces) are syntax errors the compiler finds. Wrong formulas and run-time division by zero are not caught by the compiler.' },
    { t: 'mc', q: 'A program compiles with no errors. What do we know for sure?', a: ['It gives the right answer', 'It follows the rules of Java', 'It will never crash', 'It runs as fast as possible'], c: 1,
      no: { 0: 'Code that compiles can still have logic errors.', 2: 'Code that compiles can still throw an exception while it runs.' },
      why: 'Compiling only proves the syntax is correct. Testing is how you find logic errors and exceptions.' },
    { t: 'spot', title: 'Case matters', mono: true, q: 'This program has one syntax error. Tap it.',
      lines: ['public class Score', '{', '    public static void main(String[] args)', '    {', '        system.out.println("Score: 10");', '    }', '}'], c: [4],
      hint: 'Java is case-sensitive.', why: 'System must start with a capital S. system is an unknown name, so the compiler reports an error.' },
    { t: 'mc', q: 'What does the Java Virtual Machine (JVM) do?', a: ['Writes the source code for you', 'Runs the bytecode the compiler made', 'Finds logic errors automatically', 'Turns bytecode back into source code'], c: 1,
      why: 'The compiler makes bytecode. The JVM runs it, which lets the same bytecode run on Windows, Mac or Linux.' },
    { t: 'mc', scene: { code: 'int students = 30;\nint groups = 0;\nSystem.out.println(students / groups);' },
      q: 'AP-style: Which best describes what happens when this code segment is run?', a: ['It prints 0', 'It prints 30', 'A compile-time error occurs', 'An ArithmeticException occurs while it runs'], c: 3,
      why: 'The code follows the rules, so it compiles. Dividing an int by zero while it runs throws an ArithmeticException.' }
  ],
  teacher: {
    overview: 'Students meet algorithms and Java programs. They see how source code is compiled into bytecode and run by the JVM, read the parts of a first Java program (class, main method, statements, semicolons), and practice telling syntax errors, logic errors and exceptions apart.',
    objectives: ['Describe an algorithm and write one in plain steps.', 'Name the parts of a simple Java program.', 'Explain what the compiler and the JVM do.', 'Classify errors as syntax errors, logic errors or exceptions.'],
    skills: [['Design Code', 'describe an algorithm in plain steps'], ['Analyze Code', 'identify and classify errors'], ['Document Code and Computing Systems', 'explain how Java code is compiled and run']],
    csta: ['3A-AP-13', '3A-CS-03'], cte: ['10.0', '5.0', '2.0'],
    wida: ['say the three error types with a sentence frame: "This is a ___ error because ___"', 'label the parts of a Java program on a printed code sample', 'write an everyday algorithm with first, next, then and finally'],
    warmup: { title: 'Peanut butter robot', scene: { note: 'Write the steps for making a peanut butter sandwich\nfor a robot that does exactly what you say, and nothing more.' },
      prompt: 'Write 5 or more steps. Trade with a partner. Find one step a robot could get wrong.', reveal: 'Robots (and computers) follow steps exactly. A good algorithm is precise and in the right order. That is what programs are.' },
    teach: [
      { kicker: 'Big idea', title: 'Algorithm → program', html: '<p>An <b>algorithm</b> is a step-by-step plan.</p><p>A <b>program</b> is that plan written in a language like <b>Java</b>.</p>', note: 'Connect to the warm-up: their sandwich steps are an algorithm.' },
      { kicker: 'Anatomy', title: 'A first Java program', cards: [['class', 'Every program is inside one'], ['main', 'Where the program starts'], ['{ }', 'Group code together'], [';', 'Ends every statement']], note: 'Project Hello.java and have students point to each part.' },
      { kicker: 'Under the hood', title: 'Compile, then run', cards: [['Source code', 'The .java file you write'], ['Compiler', 'Checks rules, makes bytecode'], ['Bytecode', 'The .class file'], ['JVM', 'Runs the bytecode']], note: 'If your IDE has a compile button, show a real compiler error message.' },
      { kicker: 'AP skill', title: 'Three kinds of errors', cards: [['Syntax', 'Breaks the rules; found when compiling'], ['Logic', 'Runs, wrong answer'], ['Exception', 'Crashes while running'], ['Testing', 'How we find the last two']], note: 'Show one example of each and have students vote on the type.' }
    ],
    guided: { title: 'Name that error', items: [['System.out.println("Hi")', 'Syntax error: no semicolon'], ['area = length + width;', 'Logic error: should multiply'], ['int r = 7 / 0;', 'Exception: division by zero'], ['Public class Test', 'Syntax error: public must be lowercase']] },
    misconceptions: ['"If it compiles, it works." Compiling only checks the rules; logic errors and exceptions are still possible.', '"The computer understands what I mean." It follows exactly what is written, case and punctuation included.', '"An exception and a syntax error are the same." Syntax errors stop compiling; exceptions happen while running.'],
    career: 'Software developers spend much of their time testing and debugging. Knowing the kind of error is the first step to fixing it fast.',
    exit: { scene: { code: 'public class Exit\n{\n    public static void main(String[] args)\n    {\n        System.out.println("Done")\n    }\n}' }, qs: ['What kind of error does this program have?', 'Which line is wrong, and how do you fix it?', 'Give an example of a logic error.'], a: 'Syntax error · Line 5: add a semicolon after the closing parenthesis · Answers vary, for example adding when you should multiply' },
    classwork: {
      A: { title: 'Name the error', skill: 'Analyze Code', instr: 'Write syntax, logic or exception, and the reason.', cols: ['Problem', 'Error type', 'Reason'],
        rows: [['System.out.println("Hello")', 'Syntax', 'Missing semicolon'], ['int half = 9 / 0;', 'Exception', 'Division by zero while running'], ['Prints the area as length + width', 'Logic', 'Should multiply, not add'], ['string name = "Ana";', 'Syntax', 'String needs a capital S'], ['A grade program gives everyone an A', 'Logic', 'Runs but the result is wrong']] },
      B: { title: 'Fix the program', skill: 'Develop Code', scene: { code: 'public class Welcome\n{\n    public static void main(String[] args)\n    {\n        System.out.println("Welcome to AP CSA")\n        system.out.println("Let\'s code!");\n    }\n}' },
        qs: [['This program has two syntax errors. Name each one and its line.', 2, 'Line 5 is missing a semicolon. Line 6 has system with a lowercase s.'], ['Rewrite lines 5 and 6 correctly.', 2, 'System.out.println("Welcome to AP CSA"); and System.out.println("Let\'s code!");']] },
      C: { title: 'Everyday algorithms', skill: 'Design Code', instr: 'Write the algorithm in 3 to 5 precise steps.',
        items: [['Find the tallest student in a line', 'Answers vary: remember the first student, compare each next student, keep the taller one, report the one you kept'], ['Brush your teeth', 'Answers vary: steps in a clear, precise order'], ['Decide whether a number is even', 'Divide by 2; if the remainder is 0 it is even, otherwise it is odd']] },
      D: [
        { q: 'Which tool translates Java source code into bytecode?', a: ['The JVM', 'The compiler', 'The main method', 'The operating system'], c: 1 },
        { q: 'A program runs but prints the wrong total. What kind of error is this?', a: ['Syntax error', 'Logic error', 'Compile-time error', 'No error'], c: 1 },
        { q: 'Which statement is true about exceptions?', a: ['The compiler always finds them', 'They happen while the program runs', 'They are caused only by missing semicolons', 'They make the program faster'], c: 1 },
        { q: 'Where does every Java program begin running?', a: ['The main method', 'The first comment', 'The class name', 'A println statement'], c: 0 }
      ],
      reflect: ['Think of a time you followed directions that were not precise enough. What went wrong?', 'Answers vary: a recipe, game rules or directions with a missing or unclear step.'],
      E: { pics: [['📝 A step-by-step plan for solving a problem is an…', ['algorithm', 'exception', 'object'], 0], ['🛠️ The tool that checks Java rules and makes bytecode is the…', ['compiler', 'keyboard', 'browser'], 0]],
        bank: ['algorithm', 'compiler', 'semicolon', 'exception'], frames: [['An ___ is a step-by-step plan.', 'algorithm'], ['The ___ checks the code for syntax errors.', 'compiler'], ['Every Java statement ends with a ___.', 'semicolon'], ['An ___ crashes a program while it runs.', 'exception']] }
    }
  }
});

CSAC.lesson({
  id: '1.2', title: 'Variables and Data Types', tagline: 'int, double, boolean and String: picking the right box for a value',
  goal: 'Declare and initialize variables, choose the right data type, and tell primitive types from reference types.',
  learn: [
    { h: 'A variable is a named box', html: `<p>A <b>variable</b> is a named place in memory that stores <b>one value</b>. In Java every variable has a <b>type</b>, and it can only hold values of that type.</p>
      <p>You <b>declare</b> a variable by writing its type and name. You can <b>initialize</b> it (give it a first value) on the same line.</p>`,
      scene: { code: 'int score;           // declare\nscore = 0;           // assign\ndouble price = 4.99; // declare and initialize' } },
    { h: 'The primitive types on the AP exam', html: `<ul><li><code>int</code>: whole numbers like 7, 0 and -42.</li>
      <li><code>double</code>: numbers with decimals like 3.5 and -0.25.</li>
      <li><code>boolean</code>: only <code>true</code> or <code>false</code>.</li></ul>
      <p>Primitive types store the value <b>directly</b> in the variable.</p>`,
      tip: 'Pick the type from the meaning: a count of students is an int, an average is a double, and "is the door locked?" is a boolean.' },
    { h: 'Reference types', html: `<p><code>String</code> and every class are <b>reference types</b>. A reference variable stores the <b>address</b> of an object, not the object itself.</p>
      <p>Strings are written in double quotes: <code>String name = "Ada";</code> The value <code>"42"</code> is a String, not a number.</p>` },
    { h: 'Naming rules', html: `<p>Names can use letters, digits, _ and $, but cannot start with a digit or be a Java keyword like <code>int</code> or <code>class</code>. Java style uses <b>camelCase</b>: <code>livesLeft</code>, <code>totalPrice</code>.</p>
      <p>Add <code>final</code> to make a <b>constant</b> that cannot change: <code>final int MAX_PLAYERS = 4;</code></p>`,
      scene: { table: [['Name', 'Legal?', 'Why'], ['highScore', 'Yes', 'camelCase, starts with a letter'], ['2ndPlace', 'No', 'starts with a digit'], ['class', 'No', 'a Java keyword'], ['total_cost', 'Yes', 'legal, but camelCase is the Java style']] } }
  ],
  vocab: [['variable', 'a named place in memory that stores one value of a given type', 'variable'],
    ['data type', 'the kind of value a variable can hold, such as int or double', 'tipo de dato'],
    ['primitive type', 'a basic type that stores its value directly: int, double or boolean', 'tipo primitivo'],
    ['reference type', 'a type, like String, whose variables store the address of an object', 'tipo de referencia'],
    ['declare', 'create a variable by giving its type and name', 'declarar'],
    ['initialize', 'give a variable its first value', 'inicializar'],
    ['constant', 'a variable marked final whose value cannot change', 'constante']],
  frames: ['I would store ___ in a ___ because ___.', 'The variable ___ has type ___ and value ___.', '___ is a primitive type, but ___ is a reference type.'],
  recap: 'Every Java variable has a type. int holds whole numbers, double holds decimals, boolean holds true or false, and String (a reference type) holds text. Declare with type and name; final makes a constant.',
  challenges: [
    { t: 'sort', q: 'Sort each value by the type that should store it.', bins: ['int', 'double', 'boolean', 'String'],
      items: [['42', 0], ['3.14', 1], ['true', 2], ['"hello"', 3], ['-7', 0], ['"42"', 3], ['false', 2], ['0.5', 1]],
      why: 'Whole numbers are int, decimals are double, true and false are boolean, and anything in double quotes is a String, even "42".' },
    { t: 'mc', q: 'Which type is the best choice for the number of students in a class?', a: ['int', 'double', 'boolean', 'String'], c: 0,
      why: 'A count of people is always a whole number, so int fits.' },
    { t: 'mc', q: 'Which type is the best choice for a student\'s GPA, such as 3.75?', a: ['int', 'double', 'boolean', 'String'], c: 1,
      why: 'A GPA has a decimal part, so it needs a double.' },
    { t: 'mc', q: 'Which line correctly declares and initializes a variable?', a: ['int age = 16;', 'age int = 16;', 'int = 16 age;', 'int age == 16;'], c: 0,
      no: { 3: '== compares two values. A single = stores a value.' },
      why: 'The pattern is type, name, =, value, semicolon.' },
    { t: 'multi', q: 'Which of these are legal Java variable names? Choose all that apply.', a: ['totalScore', '2fast', 'player_1', 'double', '$amount', 'my score'], c: [0, 2, 4],
      why: 'Names can use letters, digits, _ and $ but cannot start with a digit, contain a space or be a keyword like double.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'One line will not compile. Tap it.',
      lines: ['int lives = 3;', 'double speed = 2.5;', 'boolean gameOver = false;', 'int points = 9.5;', 'String player = "Kai";'], c: [3],
      hint: 'Look for a value that does not fit its type.', why: '9.5 has a decimal part, so it cannot be stored in an int without a cast.' },
    { t: 'mc', q: 'Which statement about primitive and reference types is true?', a: ['String is a primitive type', 'A primitive variable stores its value directly', 'A boolean can store the number 1', 'A reference variable stores a copy of every character'], c: 1,
      why: 'int, double and boolean store the value itself. Reference variables, like a String variable, store the address of an object.' },
    { t: 'type', scene: { code: 'final int MAX = 10;' }, q: 'What Java keyword in this line makes MAX a constant that cannot change?', ans: ['final'], ph: 'a keyword',
      why: 'final means the value cannot be changed after it is set. Constant names are usually written in ALL_CAPS.' },
    { t: 'spot', title: 'Constant trouble', mono: true, q: 'Tap the line that causes a compile-time error.',
      lines: ['final double TAX_RATE = 0.08;', 'double price = 20.0;', 'double tax = price * TAX_RATE;', 'TAX_RATE = 0.1;'], c: [3],
      why: 'TAX_RATE is final, so a later assignment to it does not compile.' },
    { t: 'mc', q: 'Which is the best variable name for whether a player has a key?', a: ['k', 'hasKey', 'HASKEY', 'key2'], c: 1,
      why: 'hasKey follows camelCase and reads like a yes or no question, which suits a boolean.' },
    { t: 'mc', q: 'What is stored in boolean isOpen after this line? boolean isOpen = 5 > 3;', a: ['5', '3', 'true', 'false'], c: 2,
      why: '5 > 3 is a comparison that evaluates to true, and that boolean value is stored.' },
    { t: 'mc', q: 'AP-style: A program must store the price of an item (such as 12.99), the quantity bought and whether the item is on sale. Which declarations are most appropriate?',
      a: ['int price; int quantity; int onSale;', 'double price; int quantity; boolean onSale;', 'double price; double quantity; String onSale;', 'String price; int quantity; boolean onSale;'], c: 1,
      why: 'A price has decimals (double), a quantity is a whole number (int), and on sale is yes or no (boolean).' }
  ],
  teacher: {
    overview: 'Students learn that Java variables are typed. They choose between int, double and boolean (the AP primitive types) and String (a reference type), declare and initialize variables, follow naming rules and camelCase style, and use final for constants.',
    objectives: ['Declare and initialize variables of type int, double, boolean and String.', 'Choose the most appropriate type for a value.', 'Explain the difference between primitive and reference types.', 'Apply Java naming rules and use final for constants.'],
    skills: [['Develop Code', 'declare variables of the right type'], ['Analyze Code', 'find type mismatches that do not compile'], ['Design Code', 'choose types that match the data']],
    csta: ['3A-AP-13', '3A-AP-17'], cte: ['10.0', '5.0', '2.0'],
    wida: ['sort picture cards of values into int, double, boolean and String bins and say why', 'use the frame "I would store ___ in a ___ because ___"', 'match each type to an everyday example'],
    warmup: { title: 'Fill out the form', scene: { note: 'A sign-up form asks for:\n- your name\n- your age\n- your height in meters\n- whether you want the newsletter\nWhat kind of answer goes in each box?' },
      prompt: 'For each box, write "words", "whole number", "decimal" or "yes/no".', reveal: 'Name = words (String), age = whole number (int), height = decimal (double), newsletter = yes/no (boolean). Java makes you pick the type of every box.' },
    teach: [
      { kicker: 'Big idea', title: 'Typed variables', html: '<p>A variable is a named box that holds <b>one value</b>.</p><p>In Java the box has a <b>type</b>, and only that type fits.</p>', note: 'Use labeled boxes or cups to show "int" refusing a 9.5.' },
      { kicker: 'AP types', title: 'Four types to know', cards: [['int', 'Whole numbers'], ['double', 'Decimals'], ['boolean', 'true or false'], ['String', 'Text in "quotes"']], note: 'Ask why "42" in quotes is a String, not an int.' },
      { kicker: 'Memory', title: 'Primitive vs reference', html: '<p><b>Primitive</b>: the value is in the box.</p><p><b>Reference</b>: the box holds an <b>address</b> pointing to an object.</p>', note: 'Draw a memory diagram: int x = 5 next to String s = "hi" with an arrow.' },
      { kicker: 'Style', title: 'Names and constants', cards: [['camelCase', 'livesLeft'], ['No digit first', '2nd is illegal'], ['No keywords', 'int, class, double'], ['final', 'A constant: MAX_SIZE']], note: 'Have students fix five badly named variables.' }
    ],
    guided: { title: 'Pick the type', items: [['Number of pets', 'int'], ['Temperature like 98.6', 'double'], ['Is it raining?', 'boolean'], ['Your favorite song title', 'String']] },
    misconceptions: ['"A number in quotes is a number." "42" is a String; 42 is an int.', '"An int can hold 9.5." Decimals need a double.', '"= means equals." A single = stores a value; == compares.'],
    career: 'Choosing the right data type matters in every app: banks use exact amounts, games track whole-number scores, and sensors report decimals.',
    exit: { scene: { code: 'int a = 4;\ndouble b = 2.5;\nboolean c = a > 10;\nString d = "4";' }, qs: ['Which variables are primitive types?', 'What value is stored in c?', 'Why is d not an int?'], a: 'a, b and c · false · It is in double quotes, so it is a String' },
    classwork: {
      A: { title: 'Choose the type', skill: 'Design Code', instr: 'Write the best type and a good camelCase name.', cols: ['Value to store', 'Type', 'Variable name'],
        rows: [['How many laps a runner finished', 'int', 'lapsDone'], ['The price of a movie ticket', 'double', 'ticketPrice'], ['Whether the game is paused', 'boolean', 'isPaused'], ['A user\'s email address', 'String', 'email'], ['The average quiz score', 'double', 'averageScore']] },
      B: { title: 'Fix the declarations', skill: 'Analyze Code', scene: { code: 'int 1stPlace = 10;\ndouble height = 1.75\nboolean ready = "yes";\nint count = 3.0;' },
        qs: [['Each line has an error. Explain each one.', 3, 'A name cannot start with a digit; missing semicolon; a boolean must be true or false, not a String; 3.0 is a double and cannot be stored in an int.'], ['Rewrite all four lines correctly.', 3, 'int firstPlace = 10; double height = 1.75; boolean ready = true; int count = 3;']] },
      C: { title: 'Primitive or reference?', skill: 'Document Code and Computing Systems', instr: 'Write primitive or reference, and explain what the variable stores.',
        items: [['int lives = 3;', 'Primitive: stores the value 3 directly'], ['String team = "Eagles";', 'Reference: stores the address of a String object'], ['boolean done = false;', 'Primitive: stores the value false directly']] },
      D: [
        { q: 'Which type is best for storing a distance like 12.6 miles?', a: ['int', 'double', 'boolean', 'char'], c: 1 },
        { q: 'Which declaration does NOT compile?', a: ['double d = 5;', 'int n = 5;', 'boolean b = true;', 'int m = 5.5;'], c: 3 },
        { q: 'Which is a reference type?', a: ['int', 'double', 'boolean', 'String'], c: 3 },
        { q: 'What does the keyword final do in final int SIZE = 8;?', a: ['Makes SIZE the last variable', 'Prevents SIZE from being changed', 'Makes SIZE a double', 'Prints SIZE'], c: 1 }
      ],
      reflect: ['Name a real app and three values it must store. What type would each be?', 'Answers vary: a music app stores a song title (String), play count (int) and rating (double).'],
      E: { pics: [['🔢 A whole number like 25 is stored in an…', ['int', 'boolean', 'String'], 0], ['✅ A value that is only true or false is a…', ['boolean', 'double', 'String'], 0]],
        bank: ['variable', 'double', 'String', 'final'], frames: [['A ___ stores one value.', 'variable'], ['The number 4.5 is stored in a ___.', 'double'], ['Text in quotes is a ___.', 'String'], ['The keyword ___ makes a constant.', 'final']] }
    }
  }
});

CSAC.lesson({
  id: '1.3', title: 'Expressions and Output', tagline: 'println vs print, + - * / %, and why 7 / 2 is 3',
  goal: 'Predict the output of print and println statements and evaluate arithmetic expressions, including integer division and remainder.',
  learn: [
    { h: 'print and println', html: `<p><code>System.out.println(x)</code> prints x and then moves to a <b>new line</b>. <code>System.out.print(x)</code> prints x and <b>stays</b> on the same line.</p>`,
      scene: { code: 'System.out.print("Hi ");\nSystem.out.print("there");\nSystem.out.println("!");\nSystem.out.println("Bye");' },
      tip: 'Output: Hi there! on the first line, then Bye on the second line.' },
    { h: 'Arithmetic operators', html: `<p>Java uses <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and <code>%</code> (remainder). <code>*</code>, <code>/</code> and <code>%</code> happen before <code>+</code> and <code>-</code>. Operators at the same level go <b>left to right</b>. Parentheses go first.</p>`,
      scene: { table: [['Expression', 'Value'], ['2 + 3 * 4', '14'], ['(2 + 3) * 4', '20'], ['10 - 4 - 3', '3'], ['8 / 2 * 2', '8']] } },
    { h: 'Integer division and remainder', html: `<p>When <b>both</b> numbers are ints, <code>/</code> gives an int and <b>drops the decimal part</b>: <code>7 / 2</code> is <code>3</code>. If either number is a double, the result is a double: <code>7.0 / 2</code> is <code>3.5</code>.</p>
      <p><code>%</code> gives the <b>remainder</b>: <code>7 % 2</code> is <code>1</code>, and <code>12 % 4</code> is <code>0</code>.</p>`,
      tip: 'n % 2 is 0 when n is even. % is great for "every other", "last digit" (n % 10) and wrapping around.' },
    { h: 'Strings and +', html: `<p>When <code>+</code> has a String on either side, it <b>joins</b> (concatenates) instead of adding. Java still works left to right.</p>`,
      scene: { code: 'System.out.println("Sum: " + 2 + 3);   // Sum: 23\nSystem.out.println("Sum: " + (2 + 3)); // Sum: 5\nSystem.out.println(2 + 3 + " apples"); // 5 apples' } }
  ],
  vocab: [['expression', 'a combination of values and operators that Java evaluates to one value', 'expresión'],
    ['operator', 'a symbol for an operation, such as + or %', 'operador'],
    ['integer division', 'dividing two ints, which drops the decimal part', 'división entera'],
    ['remainder', 'what is left over after division, found with %', 'residuo'],
    ['concatenation', 'joining Strings together with +', 'concatenación'],
    ['precedence', 'the order in which operators are evaluated', 'precedencia'],
    ['literal', 'a value written directly in code, such as 5 or "hi"', 'literal']],
  frames: ['First Java evaluates ___ because ___.', '___ / ___ is ___ because both are ints.', 'The remainder of ___ divided by ___ is ___.'],
  recap: 'println ends the line; print does not. * / % come before + -, left to right. int / int drops the decimal. % gives the remainder. + with a String joins text.',
  challenges: [
    { t: 'type', q: 'What is the value of 17 / 5 in Java?', ans: ['3'], ph: 'a number', near: ['^3\\.4', 'Both are ints, so the decimal part is dropped.'],
      why: '17 / 5 is 3.4, but int / int drops the decimal part, giving 3.' },
    { t: 'type', q: 'What is the value of 17 % 5?', ans: ['2'], ph: 'a number',
      why: '5 goes into 17 three times (15) with 2 left over.' },
    { t: 'mc', q: 'What is the value of 2 + 6 * 3 - 4?', a: ['20', '16', '12', '24'], c: 1,
      why: 'Multiply first: 6 * 3 = 18. Then left to right: 2 + 18 = 20, 20 - 4 = 16.' },
    { t: 'mc', scene: { code: 'System.out.print("A");\nSystem.out.println("B");\nSystem.out.print("C");' }, q: 'How does the output look?', a: ['AB then C on the next line', 'A, B and C on three lines', 'ABC on one line', 'A then BC on the next line'], c: 0,
      why: 'print("A") stays on the line, println("B") ends it, and C starts the next line.' },
    { t: 'mc', q: 'What is the value of 9.0 / 2?', a: ['4', '4.5', '4.0', '5'], c: 1,
      why: 'One of the numbers is a double, so Java does decimal division: 4.5.' },
    { t: 'type', scene: { code: 'System.out.println("Total: " + 4 + 5);' }, q: 'What does this print?', ans: ['Total: 45'], ph: 'the output', near: ['Total: ?9', 'Left to right: "Total: " + 4 makes a String first.'],
      why: '"Total: " + 4 is "Total: 4", then + 5 joins again: "Total: 45".' },
    { t: 'type', scene: { code: 'System.out.println(4 + 5 + " total");' }, q: 'What does this print?', ans: ['9 total'], ph: 'the output',
      why: 'Left to right: 4 + 5 adds to 9 (no String yet), then 9 + " total" joins: "9 total".' },
    { t: 'sort', q: 'Sort each expression by its value.', bins: ['0', '1', '2'],
      items: [['10 % 5', 0], ['7 % 3', 1], ['5 / 2', 2], ['1 / 2', 0], ['9 % 4', 1], ['14 % 6', 2]],
      why: '10 % 5 = 0, 1 / 2 = 0 (int division), 7 % 3 = 1, 9 % 4 = 1, 5 / 2 = 2, 14 % 6 = 2.' },
    { t: 'multi', q: 'Which expressions evaluate to 3? Choose all that apply.', a: ['7 / 2', '15 % 4', '10 / 3', '3.5 / 1', '1 + 4 / 2'], c: [0, 1, 2, 4],
      why: '7 / 2 = 3, 15 % 4 = 3, 10 / 3 = 3, and 1 + 4 / 2 = 1 + 2 = 3. 3.5 / 1 is 3.5.' },
    { t: 'mc', q: 'Which expression is true exactly when the int num is even?', a: ['num / 2 == 0', 'num % 2 == 0', 'num % 2 == 1', 'num / 2 == 1'], c: 1,
      why: 'Even numbers leave no remainder when divided by 2.' },
    { t: 'mc', q: 'An int variable n holds 4,827. Which expression gives its last digit, 7?', a: ['n / 10', 'n % 10', 'n / 1000', 'n % 100'], c: 1,
      why: 'n % 10 is the remainder after dividing by 10, which is the ones digit.' },
    { t: 'mc', scene: { code: 'int a = 11;\nint b = 4;\nSystem.out.println(a / b + a % b);' }, q: 'AP-style: What is printed?', a: ['2', '5', '6', '2.75'], c: 1,
      why: 'a / b = 2 (int division) and a % b = 3, so 2 + 3 = 5.' }
  ],
  teacher: {
    overview: 'Students predict output from print and println and evaluate arithmetic expressions with Java precedence. The focus is on the two biggest AP traps: integer division (int / int drops the decimal) and String concatenation evaluated left to right. They also use % for remainders, even checks and digits.',
    objectives: ['Tell the difference between print and println.', 'Evaluate expressions using operator precedence and left-to-right order.', 'Compute integer division and remainder results.', 'Predict output when + mixes Strings and numbers.'],
    skills: [['Analyze Code', 'determine the output of expressions and print statements'], ['Develop Code', 'write expressions with %, / and parentheses'], ['Design Code', 'use % to test for even numbers and digits']],
    csta: ['3A-AP-13', '3B-AP-10'], cte: ['10.0', '5.0', '2.0'],
    wida: ['read an expression aloud step by step: "first ___, then ___"', 'act out remainders by sharing counters into groups', 'explain integer division with "the decimal part is dropped"'],
    warmup: { title: 'Pizza share', scene: { note: '17 slices of pizza are shared by 5 friends.\nEveryone gets the same number of whole slices.\nHow many does each friend get? How many are left?' },
      prompt: 'Write both numbers.', reveal: 'Each friend gets 3 and 2 are left. In Java, 17 / 5 is 3 and 17 % 5 is 2.' },
    teach: [
      { kicker: 'Output', title: 'print vs println', cards: [['println', 'Prints, then new line'], ['print', 'Prints, stays on the line'], ['"text"', 'Quotes are not printed'], ['Empty println()', 'Just a new line']], note: 'Have students predict the output of four statements before running them.' },
      { kicker: 'Order', title: 'Precedence', html: '<p>( ) first, then * / %, then + -.</p><p>Same level: <b>left to right</b>.</p>', note: 'Evaluate 10 - 4 - 3 and 8 / 2 * 2 together to show left to right.' },
      { kicker: 'AP trap', title: 'Integer division', cards: [['7 / 2', '3'], ['7.0 / 2', '3.5'], ['7 % 2', '1'], ['n % 2 == 0', 'n is even']], note: 'Link to the pizza warm-up.' },
      { kicker: 'AP trap', title: 'Strings and +', html: '<p>Once a String appears, + <b>joins</b>.</p><p>"Sum: " + 2 + 3 → "Sum: 23"</p>', note: 'Ask how to make it print Sum: 5 (parentheses).' }
    ],
    guided: { title: 'What is the value?', items: [['20 / 6', '3'], ['20 % 6', '2'], ['3 + 2 * 5', '13'], ['"x" + 1 + 2', '"x12"']] },
    misconceptions: ['"7 / 2 is 3.5 in Java." With two ints it is 3.', '"+ always adds." With a String it joins text.', '"% means percent." It means remainder.'],
    career: 'Integer division and remainders run everywhere: splitting a bill, converting seconds to minutes and seconds, and laying out items in rows on a screen.',
    exit: { scene: { code: 'System.out.println(23 / 4);\nSystem.out.println(23 % 4);\nSystem.out.println("A" + 2 + 3);' }, qs: ['What is printed on line 1?', 'What is printed on line 2?', 'What is printed on line 3?'], a: '5 · 3 · A23' },
    classwork: {
      A: { title: 'Evaluate it', skill: 'Analyze Code', instr: 'Write the value Java computes.', cols: ['Expression', 'Value'],
        rows: [['14 / 4', '3'], ['14 % 4', '2'], ['14.0 / 4', '3.5'], ['5 + 3 * 2', '11'], ['(5 + 3) * 2', '16'], ['"Score " + 5 + 5', 'Score 55']] },
      B: { title: 'Seconds to minutes', skill: 'Develop Code', scene: { code: 'int totalSeconds = 200;\nint minutes = totalSeconds / 60;\nint seconds = totalSeconds % 60;\nSystem.out.println(minutes + " min " + seconds + " sec");' },
        qs: [['What does this code print?', 2, '3 min 20 sec'], ['Change totalSeconds to 125. What is printed now? Show your work.', 2, '125 / 60 = 2 and 125 % 60 = 5, so 2 min 5 sec']] },
      C: { title: 'Use % to solve it', skill: 'Design Code', instr: 'Write an expression using % or /.',
        items: [['True when int n is odd', 'n % 2 == 1 (or n % 2 != 0)'], ['The tens digit of a two-digit int n', 'n / 10'], ['How many full dozens are in int eggs', 'eggs / 12']] },
      D: [
        { q: 'What is the value of 25 / 7?', a: ['3', '3.57', '4', '4.0'], c: 0 },
        { q: 'What is the value of 25 % 7?', a: ['3', '4', '0', '7'], c: 1 },
        { q: 'What is printed by System.out.println("A" + 1 + 2);?', a: ['A3', 'A12', '3A', 'A 1 2'], c: 1 },
        { q: 'Which statement prints text and does NOT move to a new line?', a: ['System.out.println("Hi");', 'System.out.print("Hi");', 'System.out.newline("Hi");', 'System.print("Hi");'], c: 1 }
      ],
      reflect: ['Where in daily life do you use a remainder without thinking about it?', 'Answers vary: sharing snacks, minutes left over after full hours, what day of the week it will be.'],
      E: { pics: [['🍕 17 slices for 5 friends: 2 slices left over is the…', ['remainder', 'product', 'variable'], 0], ['➕ Joining "Hi" + " there" into one String is called…', ['concatenation', 'division', 'casting'], 0]],
        bank: ['remainder', 'println', 'decimal', 'join'], frames: [['% gives the ___.', 'remainder'], ['___ moves to a new line after printing.', 'println'], ['int division drops the ___ part.', 'decimal'], ['With a String, + will ___ text.', 'join']] }
    }
  }
});

CSAC.lesson({
  id: '1.4', title: 'Assignment Statements and Input', tagline: 'The = sign stores a value, and Scanner reads what the user types',
  goal: 'Trace assignment statements, including ones that use a variable\'s own value, and read input from the keyboard with Scanner.',
  learn: [
    { h: 'Assignment stores a value', html: `<p>In Java, <code>=</code> is the <b>assignment operator</b>. It works right to left: Java <b>evaluates the right side first</b>, then stores the result in the variable on the left, replacing the old value.</p>`,
      scene: { code: 'int score = 10;\nscore = score + 5;   // right side is 15, so score becomes 15\nSystem.out.println(score);' },
      tip: 'score = score + 5 is not a math equation. It means "take score, add 5, store it back in score".' },
    { h: 'Copying values', html: `<p>When one primitive variable is assigned to another, the <b>value is copied</b>. The variables are not linked afterward.</p>`,
      scene: { code: 'int a = 5;\nint b = a;   // b gets a copy of 5\na = 10;\nSystem.out.println(b);   // prints 5' } },
    { h: 'Trace tables', html: `<p>To <b>trace</b> code, write each variable's value after every line. This is the most used skill on the AP CSA exam.</p>`,
      scene: { table: [['After line', 'x', 'y'], ['int x = 3;', '3', ''], ['int y = x * 2;', '3', '6'], ['x = y - 1;', '5', '6'], ['y = x + y;', '5', '11']] } },
    { h: 'Reading input with Scanner', html: `<p>The <code>Scanner</code> class reads what the user types. Import it, create one, then call a method for the type you want: <code>nextInt()</code>, <code>nextDouble()</code>, <code>next()</code> (one word) or <code>nextLine()</code> (a whole line).</p>`,
      scene: { code: 'import java.util.Scanner;\n\nScanner input = new Scanner(System.in);\nSystem.out.print("Age: ");\nint age = input.nextInt();\nSystem.out.println("Next year you will be " + (age + 1));' },
      tip: 'Input from the keyboard is not tested on the AP exam, but it makes your practice programs interactive.' }
  ],
  vocab: [['assignment', 'storing a value in a variable with =', 'asignación'],
    ['assignment operator', 'the = sign, which stores the right side in the variable on the left', 'operador de asignación'],
    ['evaluate', 'work out the value of an expression', 'evaluar'],
    ['trace', 'follow code line by line, writing down each variable\'s value', 'rastrear'],
    ['input', 'data a program receives, such as what a user types', 'entrada'],
    ['Scanner', 'a Java class that reads input, such as numbers and words from the keyboard', 'Scanner'],
    ['import', 'a statement that lets a program use a class from a package', 'importar']],
  frames: ['After this line runs, ___ is ___.', 'The right side is evaluated first, so ___.', 'Scanner reads ___ with the method ___.'],
  recap: '= evaluates the right side and stores it on the left, replacing the old value. Assigning one primitive variable to another copies the value. Trace line by line. Scanner reads keyboard input.',
  challenges: [
    { t: 'type', scene: { code: 'int x = 4;\nx = x + 3;\nSystem.out.println(x);' }, q: 'What is printed?', ans: ['7'], ph: 'a number',
      why: 'x starts at 4. The right side, x + 3, is 7, which is stored back in x.' },
    { t: 'mc', scene: { code: 'int a = 5;\nint b = a;\na = 10;\nSystem.out.println(b);' }, q: 'What is printed?', a: ['5', '10', '15', 'a'], c: 0,
      no: { 1: 'b received a copy of 5. Changing a later does not change b.' },
      why: 'int b = a copies the value 5 into b. When a changes to 10, b still holds 5.' },
    { t: 'mc', scene: { code: 'int first = 8;\nint second = 3;\nfirst = second;\nsecond = first;' }, q: 'A student wants to swap the two values, but this code has a bug. What are first and second at the end?', a: ['3 and 3', '8 and 8', '3 and 8', '8 and 3'], c: 0,
      why: 'first = second makes first 3, and the 8 is lost. Then second = first copies 3 again.' },
    { t: 'order', q: 'Put these lines in order so the program correctly swaps the values of a and b.',
      items: ['int temp = a;', 'a = b;', 'b = temp;'],
      why: 'Save a in temp first, copy b into a, then put the saved value into b.' },
    { t: 'type', scene: { code: 'int p = 2;\nint q = p * 3;\np = q + 1;\nq = p - q;\nSystem.out.println(p + " " + q);' }, q: 'What is printed?', ans: ['7 1'], ph: 'two numbers',
      hint: 'Trace: p = 2, q = 6, then p = 7, then q = 7 - 6.', why: 'p = 2, q = 6, p = 6 + 1 = 7, q = 7 - 6 = 1. It prints 7 1.' },
    { t: 'spot', title: 'Find the line', mono: true, q: 'Tap the line where total changes for the last time.',
      lines: ['int total = 0;', 'int bonus = 5;', 'total = total + 10;', 'bonus = bonus * 2;', 'total = total + bonus;', 'System.out.println(total);'], c: [4],
      hint: 'Look for lines with total on the left of =.', why: 'total is assigned on lines 1, 3 and 5. println does not change it.' },
    { t: 'type', scene: { code: 'int total = 0;\nint bonus = 5;\ntotal = total + 10;\nbonus = bonus * 2;\ntotal = total + bonus;\nSystem.out.println(total);' }, q: 'What is printed?', ans: ['20'], ph: 'a number',
      near: ['^15$', 'Check bonus again: it was doubled before it was added.'], why: 'total = 10, bonus = 10, then total = 10 + 10 = 20.' },
    { t: 'mc', q: 'Which statement is NOT legal Java?', a: ['int n = 5;', 'n = n * 2;', '5 = n;', 'n = 7 - n;'], c: 2,
      why: 'The left side of = must be a variable. You cannot store a value into the literal 5.' },
    { t: 'mc', q: 'Which Scanner method reads a whole number typed by the user?', a: ['next()', 'nextInt()', 'nextLine()', 'readInt()'], c: 1,
      why: 'nextInt() reads an int. next() reads one word and nextLine() reads a whole line as a String.' },
    { t: 'mc', q: 'Which line must appear at the top of a file that uses Scanner?', a: ['import java.util.Scanner;', 'import Scanner;', 'include java.Scanner;', 'use java.util.Scanner;'], c: 0,
      why: 'Scanner is in the java.util package, so it must be imported.' },
    { t: 'multi', q: 'Which statements about assignment are true? Choose all that apply.',
      a: ['The right side is evaluated before the value is stored', 'A new assignment replaces the old value', 'After b = a, changing a also changes b (for ints)', 'x = x + 1 increases x by 1', '= checks whether two values are equal'], c: [0, 1, 3],
      why: 'Assignment evaluates the right side, replaces the old value and can use the variable\'s own value. Copies of ints are independent, and == (not =) compares.' },
    { t: 'mc', scene: { code: 'int x = 10;\nint y = 20;\nx = y;\ny = x + 5;' }, q: 'AP-style: What are the values of x and y after this code segment runs?',
      a: ['x is 10, y is 15', 'x is 20, y is 25', 'x is 20, y is 20', 'x is 25, y is 20'], c: 1,
      why: 'x = y makes x 20. Then y = x + 5 makes y 25.' }
  ],
  teacher: {
    overview: 'Students learn that = is assignment, not equality: Java evaluates the right side and replaces the stored value. They trace code with trace tables, see that assigning one int to another copies the value, fix the classic broken swap with a temporary variable, and use Scanner to read keyboard input in their own practice programs.',
    objectives: ['Explain how an assignment statement is evaluated.', 'Trace a code segment and state the final values of its variables.', 'Swap two values using a temporary variable.', 'Read an int, double or String from the keyboard with Scanner.'],
    skills: [['Analyze Code', 'determine the result of code segments by tracing'], ['Develop Code', 'write assignment statements and read input'], ['Design Code', 'use a temporary variable to keep a value']],
    csta: ['3A-AP-13', '3A-AP-16'], cte: ['10.0', '5.0', '2.0'],
    wida: ['read an assignment aloud as "___ gets ___"', 'explain a trace table to a partner using "after this line, ___ is ___"', 'act out a swap with three cups and say each step'],
    warmup: { title: 'Scoreboard', scene: { note: 'A scoreboard shows HOME 12.\nThe home team scores 3 points.\nWhat does the scoreboard show now? What happened to the 12?' },
      prompt: 'Write the new number and explain what happened to the old one.', reveal: 'It shows 15. The old value is replaced. A variable works like a scoreboard: one value at a time, and a new value erases the old one.' },
    teach: [
      { kicker: 'Big idea', title: '= stores a value', html: '<p><b>Right side first</b>, then store on the left.</p><p>The old value is <b>replaced</b>.</p>', note: 'Stress that = is not "equals". Act it out with two students holding number cards.' },
      { kicker: 'AP skill', title: 'Trace tables', html: '<p>One row per line. One column per variable.</p><p>Write the values <b>after</b> each line runs.</p>', note: 'Trace the Learn page example together, then have pairs trace the swap bug.' },
      { kicker: 'Classic', title: 'Swap with temp', cards: [['temp = a', 'Save a'], ['a = b', 'Overwrite a'], ['b = temp', 'Use the saved value'], ['Why', 'Without temp a value is lost']], note: 'Use three cups and two colored tokens to show why the third cup is needed.' },
      { kicker: 'Practice tool', title: 'Scanner input', cards: [['import', 'java.util.Scanner'], ['Create', 'new Scanner(System.in)'], ['Numbers', 'nextInt(), nextDouble()'], ['Text', 'next(), nextLine()']], note: 'Scanner is not on the AP exam. Use it to make practice programs interactive.' }
    ],
    guided: { title: 'What is the value?', items: [['n = 6; n = n - 2;', 'n is 4'], ['a = 1; b = a; a = 9;', 'b is 1'], ['x = 2; x = x * x; x = x * x;', 'x is 16'], ['s = 3; s = s + s * 2;', 's is 9']] },
    misconceptions: ['"= means equals." It stores the value on the right in the variable on the left.', '"b = a links the two variables." For primitives it copies the value once.', '"A variable remembers its old values." It holds only the most recent value.'],
    career: 'Every program updates values: a game updates a score, a bank updates a balance, and a fitness app updates your step count, all with assignment.',
    exit: { scene: { code: 'int a = 3;\nint b = a + 4;\na = b;\nSystem.out.println(a);' }, qs: ['What is printed?', 'What is the value of b at the end?', 'Write one statement that adds 1 to a.'], a: '7 · 7 · a = a + 1;' },
    classwork: {
      A: { title: 'Trace table', skill: 'Analyze Code', instr: 'Fill in the value of each variable after each line runs.', cols: ['Line', 'm', 'n'],
        rows: [['int m = 4;', '4', '(none)'], ['int n = m + 1;', '4', '5'], ['m = n * 2;', '10', '5'], ['n = m - n;', '10', '5'], ['m = m + n;', '15', '5']] },
      B: { title: 'Fix the swap', skill: 'Develop Code', scene: { code: '// Should swap the values of left and right\nint left = 7;\nint right = 2;\nleft = right;\nright = left;' },
        qs: [['What are left and right after this code runs? Why is that wrong?', 2, 'Both are 2. The 7 was overwritten before it was saved, so it is lost.'], ['Rewrite the last two lines (you may add lines) so the values are swapped.', 3, 'int temp = left; left = right; right = temp;']] },
      C: { title: 'Read the input', skill: 'Develop Code', instr: 'Write the Scanner statement that reads the value. Assume Scanner input = new Scanner(System.in); is already written.',
        items: [['A student\'s age as an int', 'int age = input.nextInt();'], ['A price as a double', 'double price = input.nextDouble();'], ['A full sentence', 'String line = input.nextLine();']] },
      D: [
        { q: 'What is printed? int x = 6; x = x - 2; System.out.println(x);', a: ['6', '4', '2', '-2'], c: 1 },
        { q: 'After int a = 9; int b = a; a = 1; run in order, what is the value of b?', a: ['1', '9', '10', '0'], c: 1 },
        { q: 'Which best describes the statement count = count + 1;?', a: ['It checks whether count equals count + 1', 'It increases the value stored in count by 1', 'It creates a second variable', 'It causes an error'], c: 1 },
        { q: 'Why is a temporary variable used when swapping two values?', a: ['To make the program faster', 'To save one value before it is overwritten', 'To change the data type', 'It is not needed'], c: 1 }
      ],
      reflect: ['Where in real life is one value replaced by a newer one, like a variable?', 'Answers vary: a scoreboard, a thermostat setting, a phone battery percentage.'],
      E: { pics: [['⬅️ In Java, the = sign means…', ['store this value', 'is equal to', 'go back'], 0], ['⌨️ The class that reads what a user types is…', ['Scanner', 'String', 'Math'], 0]],
        bank: ['assignment', 'replaces', 'trace', 'Scanner'], frames: [['x = 5; is an ___ statement.', 'assignment'], ['A new assignment ___ the old value.', 'replaces'], ['To ___ code, follow it line by line.', 'trace'], ['___ reads input from the keyboard.', 'Scanner']] }
    }
  }
});

CSAC.lesson({
  id: '1.5', title: 'Casting and Range of Variables', tagline: '(int) and (double) casts, rounding, and what happens past Integer.MAX_VALUE',
  goal: 'Convert between int and double with casts, round a double to the nearest int, and explain integer overflow and the limits of int.',
  learn: [
    { h: 'Widening happens automatically', html: `<p>Java will automatically turn an int into a double, because no information is lost: <code>double d = 7;</code> stores <code>7.0</code>.</p>
      <p>Going the other way can lose the decimal part, so Java makes you ask for it with a <b>cast</b>.</p>` },
    { h: 'Casting with (int) and (double)', html: `<p>A <b>cast</b> puts a type in parentheses before a value. <code>(int)</code> <b>truncates</b>: it cuts off the decimal part, it does not round. <code>(double)</code> turns an int into a double.</p>`,
      scene: { code: 'int a = (int) 3.99;          // 3 (decimal cut off)\nint b = (int) -3.99;         // -3\ndouble c = (double) 7 / 2;   // 3.5\ndouble d = (double) (7 / 2); // 3.0' },
      tip: 'A cast applies to the value right after it. (double) (7 / 2) divides first (giving 3), then casts: 3.0.' },
    { h: 'Rounding to the nearest int', html: `<p>To round a <b>positive</b> double <code>x</code> to the nearest int, add 0.5 and cast: <code>(int) (x + 0.5)</code>. For a <b>negative</b> double, subtract 0.5: <code>(int) (x - 0.5)</code>.</p>`,
      scene: { table: [['x', '(int) x', '(int) (x + 0.5)'], ['2.4', '2', '2'], ['2.5', '2', '3'], ['2.9', '2', '3']] } },
    { h: 'The range of int', html: `<p>An int uses 32 bits, so it has limits: <code>Integer.MAX_VALUE</code> is 2,147,483,647 and <code>Integer.MIN_VALUE</code> is -2,147,483,648.</p>
      <p>Going past the limit causes <b>integer overflow</b>: the value wraps around to the other end, with no error message.</p>`,
      scene: { code: 'int big = Integer.MAX_VALUE;\nbig = big + 1;\nSystem.out.println(big);   // -2147483648' },
      tip: 'Doubles have limits too: they store about 15 to 16 digits, so some decimals like 0.1 are only approximately stored (round-off error).' }
  ],
  vocab: [['cast', 'converting a value to another type by writing the type in parentheses', 'conversión de tipo (cast)'],
    ['truncate', 'cut off the decimal part without rounding', 'truncar'],
    ['widening', 'an automatic conversion that loses no information, like int to double', 'ampliación'],
    ['round', 'change a number to the nearest whole number', 'redondear'],
    ['integer overflow', 'when an int goes past its limit and wraps around', 'desbordamiento de enteros'],
    ['Integer.MAX_VALUE', 'the largest value an int can hold: 2,147,483,647', 'Integer.MAX_VALUE'],
    ['round-off error', 'a small error because a double stores only an approximation', 'error de redondeo']],
  frames: ['(int) ___ is ___ because the decimal part is ___.', 'To round ___, I would write ___.', 'Overflow happens when ___.'],
  recap: 'int to double is automatic. double to int needs (int), which truncates. Round a positive x with (int) (x + 0.5). A cast applies to the value right after it. An int past Integer.MAX_VALUE overflows and wraps around.',
  challenges: [
    { t: 'type', q: 'What is the value of (int) 8.97?', ans: ['8'], ph: 'a number', near: ['^9$', '(int) cuts off the decimal part. It does not round.'],
      why: 'A cast to int truncates: the .97 is dropped, leaving 8.' },
    { t: 'mc', q: 'What is the value of (double) 9 / 2?', a: ['4', '4.0', '4.5', '5.0'], c: 2,
      why: 'The cast makes 9 into 9.0 first. 9.0 / 2 is decimal division: 4.5.' },
    { t: 'mc', q: 'What is the value of (double) (9 / 2)?', a: ['4', '4.0', '4.5', '5.0'], c: 1,
      no: { 2: 'The parentheses make 9 / 2 happen first, as int division.' },
      why: '9 / 2 is int division: 4. Then the cast makes it 4.0.' },
    { t: 'mc', q: 'Which expression rounds the positive double x to the nearest int?', a: ['(int) x', '(int) (x + 0.5)', '(int) x + 0.5', '(double) x + 0.5'], c: 1,
      why: 'Adding 0.5 first pushes values with .5 or more over the next whole number, then the cast truncates.' },
    { t: 'sort', q: 'Sort each expression by its value.', bins: ['3', '3.0', '3.5'],
      items: [['(int) 3.7', 0], ['(double) 3', 1], ['7 / 2.0', 2], ['(int) (2.6 + 0.5)', 0], ['(double) (7 / 2)', 1], ['(double) 7 / 2', 2]],
      why: '(int) 3.7 = 3 and (int) 3.1 = 3. (double) 3 = 3.0 and (double) (7 / 2) = 3.0. 7 / 2.0 and (double) 7 / 2 are both 3.5.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'One line will not compile. Tap it.',
      lines: ['double price = 19.99;', 'double copy = 5;', 'int dollars = price;', 'int cents = (int) (price * 100) % 100;'], c: [2],
      hint: 'Which line puts a double into an int without a cast?', why: 'A double cannot be stored in an int without (int). Line 2 is fine because int to double is automatic.' },
    { t: 'mc', scene: { code: 'int sum = 17;\nint count = 4;\ndouble avg = sum / count;\nSystem.out.println(avg);' }, q: 'What is printed?', a: ['4', '4.0', '4.25', '4.3'], c: 1,
      why: 'sum / count is int division (4) before it is stored. Storing 4 in a double gives 4.0.' },
    { t: 'mc', q: 'Fix the average in the last challenge. Which line stores 4.25 in avg?', a: ['double avg = (double) (sum / count);', 'double avg = (double) sum / count;', 'double avg = (int) sum / count;', 'int avg = sum / count;'], c: 1,
      why: 'Cast before dividing so the division is decimal division: 17.0 / 4 = 4.25.' },
    { t: 'mc', scene: { code: 'int x = Integer.MAX_VALUE;\nx = x + 1;' }, q: 'What happens?', a: ['A compile-time error', 'x becomes Integer.MIN_VALUE (overflow)', 'x becomes 2147483648', 'An exception stops the program'], c: 1,
      why: 'Going past the largest int wraps around to the smallest one. Java gives no error, which makes overflow easy to miss.' },
    { t: 'type', q: 'What is the value of (int) (-4.7)?', ans: ['-4'], ph: 'a number', near: ['^-5$', 'Truncation moves toward zero. It does not round.'],
      why: 'Casting cuts off the decimal part, so -4.7 becomes -4 (toward zero).' },
    { t: 'multi', q: 'Which statements are true? Choose all that apply.',
      a: ['int to double happens automatically', 'Casting a double to int rounds to the nearest whole number', 'Integer.MAX_VALUE is the largest value an int can hold', 'Integer overflow wraps around without an error', 'A double can store every decimal number exactly'], c: [0, 2, 3],
      why: 'Widening is automatic, MAX_VALUE is the limit, and overflow wraps silently. Casting truncates, and doubles store many decimals only approximately.' },
    { t: 'mc', scene: { code: 'double d = 7.8;\nint n = (int) d + 3;\nSystem.out.println(n);' }, q: 'AP-style: What is printed?', a: ['10', '10.8', '11', '11.8'], c: 0,
      why: 'The cast applies to d only: (int) 7.8 is 7, then 7 + 3 = 10.' }
  ],
  teacher: {
    overview: 'Students convert between int and double. They learn that int to double widening is automatic, that (int) truncates toward zero, how parentheses change what a cast applies to, and how to round with (int) (x + 0.5). They also see the limits of int (Integer.MAX_VALUE and MIN_VALUE), integer overflow, and round-off error in doubles.',
    objectives: ['Use (int) and (double) casts and predict their results.', 'Explain why (double) (a / b) and (double) a / b differ.', 'Round a double to the nearest int.', 'Describe the range of int and what integer overflow does.'],
    skills: [['Analyze Code', 'evaluate expressions with casts'], ['Develop Code', 'write a correct average and rounding expression'], ['Document Code and Computing Systems', 'explain the limits of int and double']],
    csta: ['3A-AP-13', '3A-DA-09'], cte: ['10.0', '5.0', '2.0'],
    wida: ['use the frame "(int) ___ is ___ because the decimal part is ___"', 'compare truncate and round with a number line', 'explain overflow with a car odometer picture'],
    warmup: { title: 'Odometer', scene: { note: 'An old car odometer shows 999999 miles.\nThe car drives one more mile.\nWhat does the odometer show now?' },
      prompt: 'Write the number and explain why.', reveal: 'It rolls over to 000000. An int does the same past Integer.MAX_VALUE: it wraps around to the most negative value. That is integer overflow.' },
    teach: [
      { kicker: 'Big idea', title: 'Changing types', cards: [['int → double', 'Automatic (widening)'], ['double → int', 'Needs (int)'], ['(int) 3.99', '3: truncates'], ['(double) 7', '7.0']], note: 'Ask why Java makes you ask for double to int.' },
      { kicker: 'AP trap', title: 'Where the cast goes', html: '<p>(double) 7 / 2 → <b>3.5</b></p><p>(double) (7 / 2) → <b>3.0</b></p>', note: 'A cast applies to the value right after it. Parentheses change the order.' },
      { kicker: 'Skill', title: 'Rounding', html: '<p>Positive x: <b>(int) (x + 0.5)</b></p><p>Negative x: <b>(int) (x - 0.5)</b></p>', note: 'Test 2.4, 2.5 and 2.9 together.' },
      { kicker: 'Limits', title: 'int range and overflow', cards: [['MAX_VALUE', '2,147,483,647'], ['MIN_VALUE', '-2,147,483,648'], ['Overflow', 'Wraps around, no error'], ['double', 'About 15 digits, round-off']], note: 'Connect to the odometer warm-up.' }
    ],
    guided: { title: 'What is the value?', items: [['(int) 6.8', '6'], ['(double) 5 / 2', '2.5'], ['(int) (6.5 + 0.5)', '7'], ['(double) (5 / 2)', '2.0']] },
    misconceptions: ['"(int) rounds." It truncates: (int) 3.9 is 3.', '"Storing int division in a double gives decimals." The division already happened as int division.', '"Java warns you about overflow." It wraps around silently.'],
    career: 'Overflow and rounding bugs have crashed rockets and broken video games. Engineers who handle money, sensors and big counts choose types and casts carefully.',
    exit: { scene: { code: 'int a = 9;\nint b = 4;\ndouble r1 = a / b;\ndouble r2 = (double) a / b;' }, qs: ['What is stored in r1?', 'What is stored in r2?', 'Write an expression that rounds the positive double x to the nearest int.'], a: '2.0 · 2.25 · (int) (x + 0.5)' },
    classwork: {
      A: { title: 'Cast it', skill: 'Analyze Code', instr: 'Write the value of each expression.', cols: ['Expression', 'Value'],
        rows: [['(int) 5.99', '5'], ['(double) 4', '4.0'], ['(double) 11 / 2', '5.5'], ['(double) (11 / 2)', '5.0'], ['(int) (3.6 + 0.5)', '4'], ['(int) -2.8', '-2']] },
      B: { title: 'Fix the average', skill: 'Develop Code', scene: { code: 'int total = 250;\nint tests = 3;\ndouble average = total / tests;\nSystem.out.println(average);' },
        qs: [['What does this print, and why is it wrong?', 2, 'It prints 83.0. total / tests is int division (83) before it is stored, so the .33 is lost.'], ['Rewrite line 3 so average is about 83.33.', 2, 'double average = (double) total / tests;']] },
      C: { title: 'Explain the limits', skill: 'Document Code and Computing Systems', instr: 'Answer in one or two sentences.',
        items: [['What is printed by System.out.println(Integer.MAX_VALUE + 1);?', '-2147483648 (Integer.MIN_VALUE), because of integer overflow'], ['Why does Java need a cast for double to int but not for int to double?', 'double to int can lose the decimal part, so Java makes you ask; int to double loses nothing'], ['How do you round the positive double price to the nearest int?', '(int) (price + 0.5)']] },
      D: [
        { q: 'What is the value of (int) 7.9?', a: ['7', '8', '7.9', '8.0'], c: 0 },
        { q: 'What is the value of (double) 7 / 2?', a: ['3', '3.0', '3.5', '4.0'], c: 2 },
        { q: 'What happens when 1 is added to an int holding Integer.MAX_VALUE?', a: ['A compile error', 'It becomes Integer.MIN_VALUE', 'It stays the same', 'It becomes a double'], c: 1 },
        { q: 'Which expression rounds the positive double x to the nearest int?', a: ['(int) x', '(int) (x + 0.5)', '(int) x + 0.5', 'x + 0.5'], c: 1 }
      ],
      reflect: ['Where could rounding the wrong way cause a problem in the real world?', 'Answers vary: money in a bank account, medicine doses, a game score, grades.'],
      E: { pics: [['✂️ Cutting off the decimal part of 3.9 to get 3 is called…', ['truncating', 'rounding', 'adding'], 0], ['🚗 An odometer rolling from 999999 to 000000 is like…', ['overflow', 'a cast', 'a String'], 0]],
        bank: ['cast', 'truncates', 'round', 'overflow'], frames: [['(int) is a ___.', 'cast'], ['(int) 4.8 ___ to 4.', 'truncates'], ['Add 0.5 to ___ to the nearest int.', 'round'], ['Going past Integer.MAX_VALUE is ___.', 'overflow']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
