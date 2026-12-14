// AP CSA Classroom Edition · Unit 1 labs. All writing is original CyberTeaches content.
// Same shape as labs/u4.js. Unit 1 labs give the most support: short tasks, starter code and sentence starters,
// and small free-response questions (2 to 3 points) so students get used to writing code and explaining it.
(function(CSAC){
const LABS = {
'1.1': {
  title: 'Hello, Compiler', minutes: 30,
  setup: 'You will write, compile and run your first Java program, then meet the two kinds of errors the compiler and the program can show.',
  steps: [
    { kind: 'run', task: 'Type this program exactly, predict what it prints, then run it.',
      code: 'public class Hello\n{\n    public static void main(String[] args)\n    {\n        System.out.println("Hello, AP CSA!");\n        System.out.println("My first program.");\n    }\n}',
      answer: 'It prints "Hello, AP CSA!" on one line and "My first program." on the next.' },
    { kind: 'fix', task: 'This program will not compile. Read the error message, find the two mistakes and fix them.',
      code: 'public class Oops\n{\n    public static void main(String[] args)\n    {\n        System.out.println("Line one")\n        System.out.printn("Line two");\n    }\n}',
      hint: 'One line is missing something at the end. One word is misspelled.',
      answer: 'Add the missing semicolon after println("Line one") and fix printn to println. Both are syntax (compile-time) errors.' },
    { kind: 'extend', task: 'Add three more lines so the program prints your name, your favorite food, and a fun fact, each on its own line.',
      answer: 'Three more System.out.println("..."); statements inside main. Answers vary.' }
  ],
  frq: {
    prompt: 'A student wants a program that prints a 3-line poem. Write the main method body, then explain the difference between a syntax error and a logic error.',
    support: 'Start with: System.out.println("..."); for each line. For part (b): "A syntax error is found by ___. A logic error is when ___."',
    parts: [
      { q: 'Write the three statements that print a 3-line poem (any words).', pts: 2,
        answer: 'System.out.println("Roses are red,");\nSystem.out.println("Java is cool,");\nSystem.out.println("I compile my code.");',
        rubric: [[1, 'uses System.out.println with Strings in double quotes'], [1, 'three statements, each ending with a semicolon, printing three lines']] },
      { q: 'Explain the difference between a syntax error and a logic error.', pts: 1,
        answer: 'A syntax error breaks Java rules, so the compiler finds it and the program does not run. A logic error runs but gives the wrong result.',
        rubric: [[1, 'syntax error: found by the compiler / will not run; logic error: runs but wrong output']] }
    ],
    checklist: ['Does every statement end with a semicolon?', 'Are all Strings inside double quotes?']
  }
},
'1.2': {
  title: 'Pick the Type', minutes: 30,
  setup: 'You will store information about yourself in variables and choose the right type for each value.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'int age = 15;\ndouble height = 1.68;\nboolean likesJava = true;\nString name = "Sam";\nSystem.out.println(name + " is " + age);\nSystem.out.println(height);\nSystem.out.println(likesJava);',
      answer: '"Sam is 15", then 1.68, then true.' },
    { kind: 'fix', task: 'This code has three type mistakes. Fix each declaration so it compiles.',
      code: 'int price = 4.99;\nboolean done = "true";\nString letter = A;',
      hint: 'Decimals need a double. true without quotes is a boolean. Text needs double quotes.',
      answer: 'double price = 4.99; boolean done = true; String letter = "A";' },
    { kind: 'extend', task: 'Add variables for your grade level, your GPA, whether you have a pet, and your favorite color. Print them all in one sentence.',
      answer: 'int grade = 10; double gpa = 3.6; boolean hasPet = false; String color = "blue"; then println with + joining them. Answers vary.' }
  ],
  frq: {
    prompt: 'A game stores a player\'s name, level, health (which can be a decimal), and whether the player is alive. Declare and set one variable for each, then explain why you chose each type.',
    support: 'Use the four types: int, double, boolean, String. For part (b): "I used ___ for ___ because ___."',
    parts: [
      { q: 'Declare and initialize the four variables.', pts: 2,
        answer: 'String name = "Kai";\nint level = 3;\ndouble health = 87.5;\nboolean alive = true;',
        rubric: [[1, 'String for the name and boolean for alive'], [1, 'int for level and double for health, all with valid values']] },
      { q: 'Explain why health is a double and level is an int.', pts: 1,
        answer: 'Health can have a decimal part, so it needs a double. Level is a whole number, so int fits.',
        rubric: [[1, 'connects decimal values to double and whole numbers to int']] }
    ],
    checklist: ['Does every variable have a type, a name and a value?', 'Is the String value in double quotes?']
  }
},
'1.3': {
  title: 'Expression Lab', minutes: 35,
  setup: 'You will predict what Java expressions print, especially integer division, the remainder operator % and joining Strings with +.',
  steps: [
    { kind: 'run', task: 'Predict all five lines first, then run the code and mark the ones you got right.',
      code: 'System.out.println(7 / 2);\nSystem.out.println(7.0 / 2);\nSystem.out.println(7 % 2);\nSystem.out.println("Sum: " + 3 + 4);\nSystem.out.println("Sum: " + (3 + 4));',
      answer: '3, 3.5, 1, "Sum: 34", "Sum: 7".' },
    { kind: 'fix', task: 'This code should print the average of three scores (85.0) but prints 85 with no decimal, and the label is joined wrong. Fix both problems.',
      code: 'int a = 80, b = 90, c = 85;\nSystem.out.println("Average: " + a + b + c / 3);',
      hint: 'Use parentheses and divide by 3.0.',
      answer: 'System.out.println("Average: " + (a + b + c) / 3.0); prints "Average: 85.0".' },
    { kind: 'extend', task: 'Given int totalMinutes = 135, print it as hours and minutes, like "2 hours 15 minutes".',
      hint: 'Use / 60 for hours and % 60 for minutes.',
      answer: 'System.out.println(totalMinutes / 60 + " hours " + totalMinutes % 60 + " minutes");' }
  ],
  frq: {
    prompt: 'A store packs eggs in cartons of 12. Given int eggs, write statements that print how many full cartons there are and how many eggs are left over. Then explain what % does.',
    support: 'Starter code: int eggs = 50; Use eggs / 12 and eggs % 12. For part (b): "The % operator gives ___."',
    parts: [
      { q: 'Write the statements that print the number of full cartons and leftover eggs.', pts: 2,
        answer: 'System.out.println("Cartons: " + eggs / 12);\nSystem.out.println("Left over: " + eggs % 12);',
        rubric: [[1, 'uses integer division eggs / 12 for full cartons'], [1, 'uses eggs % 12 for leftovers and prints both']] },
      { q: 'Explain what the % operator does, using eggs = 50 as an example.', pts: 1,
        answer: '% gives the remainder after division. 50 / 12 is 4 cartons with 2 eggs left, so 50 % 12 is 2.',
        rubric: [[1, 'says % gives the remainder, with a correct example']] }
    ],
    checklist: ['With eggs = 50, do you get 4 cartons and 2 left over?', 'Did you use parentheses where math must happen before joining Strings?']
  }
},
'1.4': {
  title: 'Interactive Calculator', minutes: 35,
  setup: 'You will read input from the keyboard with Scanner and use assignment statements to update values.',
  steps: [
    { kind: 'run', task: 'Run this program. Type your name and age when asked. Predict the output for age 15 before you run it.',
      code: 'import java.util.Scanner;\n\npublic class Greet\n{\n    public static void main(String[] args)\n    {\n        Scanner in = new Scanner(System.in);\n        System.out.print("Name: ");\n        String name = in.nextLine();\n        System.out.print("Age: ");\n        int age = in.nextInt();\n        System.out.println("Hi " + name + ", next year you will be " + (age + 1));\n    }\n}',
      answer: 'For "Ana" and 15 it prints "Hi Ana, next year you will be 16".' },
    { kind: 'fix', task: 'This code should swap the values of x and y, but both end up as 7. Fix it.',
      code: 'int x = 3, y = 7;\nx = y;\ny = x;\nSystem.out.println(x + " " + y);',
      hint: 'Save one value in a third variable first.',
      answer: 'int temp = x; x = y; y = temp; prints "7 3".' },
    { kind: 'extend', task: 'Ask the user for two decimal numbers and print their sum, difference, product and quotient.',
      hint: 'Use in.nextDouble().',
      answer: 'double a = in.nextDouble(); double b = in.nextDouble(); then four println statements with a + b, a - b, a * b, a / b.' }
  ],
  frq: {
    prompt: 'Write a program body that asks for the price of an item and the number bought, then prints the total cost. Then explain what the assignment statement total = price * count; does.',
    support: 'Starter code: Scanner in = new Scanner(System.in); Read a double for price and an int for count. For part (b): "The right side is ___, then ___."',
    parts: [
      { q: 'Write the statements that read the price and count and print the total.', pts: 2,
        answer: 'Scanner in = new Scanner(System.in);\nSystem.out.print("Price: ");\ndouble price = in.nextDouble();\nSystem.out.print("How many: ");\nint count = in.nextInt();\ndouble total = price * count;\nSystem.out.println("Total: " + total);',
        rubric: [[1, 'reads price with nextDouble and count with nextInt'], [1, 'computes price * count and prints it']] },
      { q: 'Explain what total = price * count; does.', pts: 1,
        answer: 'Java evaluates the right side first (price times count) and then stores the result in the variable total.',
        rubric: [[1, 'right side evaluated first, result stored in the variable on the left']] }
    ],
    checklist: ['Did you use nextDouble for a decimal and nextInt for a whole number?', 'Does the total print with a label?']
  }
},
'1.5': {
  title: 'Casting and Rounding', minutes: 35,
  setup: 'You will convert between int and double with casts, round numbers, and see what happens when an int gets too big.',
  steps: [
    { kind: 'run', task: 'Predict all four lines, then run it.',
      code: 'System.out.println((int) 7.9);\nSystem.out.println((double) 7 / 2);\nSystem.out.println((int) (2.6 + 0.5));\nSystem.out.println(Integer.MAX_VALUE + 1);',
      answer: '7 (cast cuts off the decimal), 3.5, 3 (rounding trick), -2147483648 (overflow).' },
    { kind: 'fix', task: 'This code should print the percentage 66.66666666666667 but prints 0.0. Fix it.',
      code: 'int correct = 2, total = 3;\ndouble pct = correct / total * 100;\nSystem.out.println(pct);',
      hint: 'Where does integer division happen?',
      answer: 'correct / total is int division (0). Use (double) correct / total * 100.' },
    { kind: 'extend', task: 'Round 3.14159 to two decimal places using casting only, and print 3.14.',
      hint: 'Multiply by 100, add 0.5, cast to int, then divide by 100.0.',
      answer: 'double r = (int) (3.14159 * 100 + 0.5) / 100.0; prints 3.14.' }
  ],
  frq: {
    prompt: 'A teacher has int points and int possible. Write a statement that stores the percentage, rounded to the nearest whole number, in an int named grade. Then explain why the cast is needed.',
    support: 'Starter code: int points = 47; int possible = 60; Use (double) points / possible * 100, then add 0.5 and cast to int.',
    parts: [
      { q: 'Write the statement that sets grade.', pts: 2,
        answer: 'int grade = (int) ((double) points / possible * 100 + 0.5);',
        rubric: [[1, 'avoids integer division by casting to double'], [1, 'adds 0.5 and casts to int to round to the nearest whole number']] },
      { q: 'Explain why the cast to double is needed.', pts: 1,
        answer: 'Without it, points / possible is int division and gives 0 for 47 / 60, so the grade would be 0.',
        rubric: [[1, 'explains that int division drops the decimal part']] }
    ],
    checklist: ['With 47 out of 60, is grade 78?', 'Did you put the cast before the division?']
  }
},
'1.6': {
  title: 'Score Keeper', minutes: 30,
  setup: 'You will use compound assignment operators (+=, -=, *=, /=, %=) and ++ and -- to keep score in a game.',
  steps: [
    { kind: 'run', task: 'Predict the value of score after each line, then run it and print after each line to check.',
      code: 'int score = 10;\nscore += 5;\nscore *= 2;\nscore -= 6;\nscore /= 4;\nscore++;\nSystem.out.println(score);',
      answer: '15, 30, 24, 6, 7. It prints 7.' },
    { kind: 'fix', task: 'This code should add a bonus of 25 to points, but points stays the same. Fix it.',
      code: 'int points = 100;\nint bonus = 25;\npoints + bonus;\nSystem.out.println(points);',
      hint: 'An expression alone does not store anything.',
      answer: 'points + bonus; does not compile because it is not a statement. Use points += bonus; prints 125.' },
    { kind: 'extend', task: 'Start with int lives = 3 and int coins = 0. Write lines for: collect 10 coins, lose a life, double the coins, gain a life. Print both values at the end.',
      answer: 'coins += 10; lives--; coins *= 2; lives++; prints lives 3 and coins 20.' }
  ],
  frq: {
    prompt: 'A bank account starts with int balance = 200. Write statements using compound operators for: deposit 50, withdraw 30, then add 10% interest (use int math). Then give the final balance and explain what balance += 50 means.',
    support: 'Use +=, -= and *= or += with balance / 10. For part (b): "balance += 50 is the same as ___."',
    parts: [
      { q: 'Write the three statements and give the final balance.', pts: 2,
        answer: 'balance += 50;\nbalance -= 30;\nbalance += balance / 10;\n// final balance is 242',
        rubric: [[1, 'uses compound operators for the deposit and withdrawal'], [1, 'adds 10% interest correctly and gives 242']] },
      { q: 'Explain what balance += 50 means.', pts: 1,
        answer: 'It is the same as balance = balance + 50: add 50 to the current value and store it back in balance.',
        rubric: [[1, 'states the equivalent long form']] }
    ],
    checklist: ['Did you check your answer by tracing each line?', 'Did you use compound operators, not new variables?']
  }
},
'1.7': {
  title: 'Exploring an API', minutes: 30,
  setup: 'An API lists the classes and methods a library gives you. You will read API descriptions and use methods without seeing their code.',
  steps: [
    { kind: 'run', task: 'Predict the output using what each method name suggests, then run it.',
      code: 'String s = "Library";\nSystem.out.println(s.length());\nSystem.out.println(s.toUpperCase());\nSystem.out.println(Math.max(4, 9));\nSystem.out.println(Integer.MAX_VALUE);',
      answer: '7, LIBRARY, 9, 2147483647.' },
    { kind: 'fix', task: 'This code uses the API wrongly and does not compile. Fix both lines.',
      code: 'int n = Math.max(3);\nString t = "hi".toUpperCase;',
      hint: 'Check how many arguments max needs and whether toUpperCase needs parentheses.',
      answer: 'Math.max needs two arguments: Math.max(3, 5). toUpperCase is a method: "hi".toUpperCase().' },
    { kind: 'extend', task: 'Look up the Java API for String (search "Java String API"). Find one method not in this lab, write what it does in your own words, and test it.',
      answer: 'Answers vary, for example indexOf, contains or equalsIgnoreCase, with a working test.' }
  ],
  frq: {
    prompt: 'An API entry says: "static int abs(int a): Returns the absolute value of a." Write a statement that stores the absolute value of int change in an int named distance. Then explain why you can use abs without seeing its code.',
    support: 'It is in the Math class, so call it as Math.abs(...). For part (b): "An API tells me ___, so I do not need ___."',
    parts: [
      { q: 'Write the statement.', pts: 1,
        answer: 'int distance = Math.abs(change);',
        rubric: [[1, 'calls Math.abs with change and stores the result in an int']] },
      { q: 'Explain why you can use abs without seeing its code.', pts: 1,
        answer: 'The API tells me the method name, what to pass in and what it returns. That is procedural abstraction: I only need to know what it does, not how.',
        rubric: [[1, 'mentions that the API gives the name, parameters and return value (abstraction)']] }
    ],
    checklist: ['Did you put Math. before abs?', 'Is the result stored in an int?']
  }
},
'1.8': {
  title: 'Comment Your Code', minutes: 25,
  setup: 'Good comments explain what code does and why. You will add single-line, multi-line and Javadoc comments, and write preconditions.',
  steps: [
    { kind: 'run', task: 'Run this code. What happens to the comments? Predict the output first.',
      code: '// This line is ignored\n/* So are\n   these lines */\nSystem.out.println("Only this prints"); // and this note',
      answer: 'Only "Only this prints" appears. The compiler ignores comments.' },
    { kind: 'fix', task: 'This code does not compile because of a comment mistake. Fix it.',
      code: '/* Compute the area\nint area = 5 * 4;\nSystem.out.println(area);',
      hint: 'How does a multi-line comment end?',
      answer: 'The comment is never closed, so everything after it is a comment. Add */ after "Compute the area". Output: 20.' },
    { kind: 'extend', task: 'Write a Javadoc comment for a method that returns the larger of two ints. Include a description, @param for each parameter and @return.',
      answer: '/** Returns the larger of a and b. @param a the first number @param b the second number @return the larger value */' }
  ],
  frq: {
    prompt: 'A method divides a total among people: public static int share(int total, int people). Write a Javadoc comment for it that includes a precondition, then explain why the precondition matters.',
    support: 'Start with /** and end with */. Include "Precondition: people > 0". For part (b): "Without the precondition, ___."',
    parts: [
      { q: 'Write the Javadoc comment with a precondition.', pts: 2,
        answer: '/**\n * Returns how much each person gets when total is shared equally.\n * Precondition: people > 0\n * @param total the amount to share\n * @param people the number of people\n * @return each person\'s share\n */',
        rubric: [[1, 'describes what the method does with @param and @return'], [1, 'states the precondition people > 0']] },
      { q: 'Explain why the precondition matters.', pts: 1,
        answer: 'If people were 0, the method would divide by zero and throw an ArithmeticException. The precondition tells callers not to do that.',
        rubric: [[1, 'connects people = 0 to division by zero']] }
    ],
    checklist: ['Does your comment start with /** and end with */?', 'Did you name both parameters?']
  }
},
'1.9': {
  title: 'Read the Signature', minutes: 30,
  setup: 'A method signature tells you the method\'s name and parameters. You will read signatures and match calls to them.',
  steps: [
    { kind: 'run', task: 'Predict what each call prints, then add these methods to a class and run them.',
      code: 'public static void greet() { System.out.println("Hi!"); }\npublic static void greet(String name) { System.out.println("Hi, " + name + "!"); }\npublic static int square(int n) { return n * n; }\n\n// in main:\ngreet();\ngreet("Lee");\nSystem.out.println(square(6));',
      answer: '"Hi!", "Hi, Lee!", 36. The two greet methods are overloaded.' },
    { kind: 'fix', task: 'These calls do not match any signature. Fix each call.',
      code: 'greet("Ana", "Bo");\nint x = square("4");\nsquare();',
      hint: 'Match the number and types of arguments to a signature.',
      answer: 'greet("Ana"); int x = square(4); square(5); (any int). Each call must match a parameter list.' },
    { kind: 'extend', task: 'Add an overloaded method greet(String name, int times) that prints the greeting that many times. Call it with ("Mo", 3).',
      answer: 'public static void greet(String name, int times) { for now repeat println times times } (or three println calls). Prints "Hi, Mo!" 3 times.' }
  ],
  frq: {
    prompt: 'Write the signature (header) for a public static method named average that takes three int parameters and returns a double. Then write a call that stores the average of 80, 90 and 85 in a variable.',
    support: 'Pattern: public static returnType name(type a, type b, type c). The call needs the same number of arguments.',
    parts: [
      { q: 'Write the method header.', pts: 1,
        answer: 'public static double average(int a, int b, int c)',
        rubric: [[1, 'correct return type double, name and three int parameters']] },
      { q: 'Write the call that stores the result.', pts: 1,
        answer: 'double avg = average(80, 90, 85);',
        rubric: [[1, 'calls average with three ints and stores the result in a double']] }
    ],
    checklist: ['Does the header have a return type before the name?', 'Does the call pass exactly three ints?']
  }
},
'1.10': {
  title: 'Static Method Toolkit', minutes: 35,
  setup: 'You will call static (class) methods, store their return values and pass results from one method to another.',
  steps: [
    { kind: 'run', task: 'Put these methods in a class named Tools. Predict the output, then run it from main.',
      code: 'public static int doubleIt(int n) { return n * 2; }\npublic static void shout(String s) { System.out.println(s + "!"); }\n\n// in main:\nint a = Tools.doubleIt(5);\nSystem.out.println(a);\nSystem.out.println(Tools.doubleIt(a));\nTools.shout("Done");',
      answer: '10, 20, "Done!".' },
    { kind: 'fix', task: 'This code does not compile. Explain why and fix it.',
      code: 'int b = Tools.shout("Hi");',
      hint: 'What does shout return?',
      answer: 'shout is void, so it returns nothing to store. Call it on its own: Tools.shout("Hi");' },
    { kind: 'extend', task: 'Add a method toFahrenheit(double c) that returns c * 9 / 5 + 32. Print the conversion of 0, 37 and 100 degrees.',
      answer: 'public static double toFahrenheit(double c) { return c * 9 / 5 + 32; } prints 32.0, 98.6 (approximately 98.60000000000001), 212.0.' }
  ],
  frq: {
    prompt: 'A class Geometry has the static method public static double circleArea(double r), which returns the area of a circle. Write code in main that prints the total area of two circles with radius 2.0 and 3.5. Then explain why you call it as Geometry.circleArea and not on an object.',
    support: 'Call it twice and add the results. For part (b): "It is static, so ___."',
    parts: [
      { q: 'Write the code.', pts: 2,
        answer: 'double total = Geometry.circleArea(2.0) + Geometry.circleArea(3.5);\nSystem.out.println(total);',
        rubric: [[1, 'calls circleArea with the class name for both radii'], [1, 'adds the two return values and prints the total']] },
      { q: 'Explain why you call it on the class name.', pts: 1,
        answer: 'circleArea is static, so it belongs to the class, not to an object. You call it with the class name.',
        rubric: [[1, 'connects static to calling on the class name']] }
    ],
    checklist: ['Did you use the return value instead of calling the method and ignoring it?', 'Did you write Geometry. before the method?']
  }
},
'1.11': {
  title: 'Math Class Dice', minutes: 35,
  setup: 'You will use Math.abs, Math.pow, Math.sqrt and Math.random to calculate distances and roll dice.',
  steps: [
    { kind: 'run', task: 'Predict the first three lines. The last line is random: run it several times and write down what you see.',
      code: 'System.out.println(Math.abs(-8));\nSystem.out.println(Math.pow(2, 5));\nSystem.out.println(Math.sqrt(49));\nSystem.out.println((int) (Math.random() * 6) + 1);',
      answer: '8, 32.0, 7.0, then a random int from 1 to 6.' },
    { kind: 'fix', task: 'This should roll a number from 1 to 6, but it always prints 1. Fix it.',
      code: 'int roll = (int) Math.random() * 6 + 1;\nSystem.out.println(roll);',
      hint: 'What does (int) Math.random() give before multiplying?',
      answer: 'The cast applies to Math.random() alone, which is always 0. Use (int) (Math.random() * 6) + 1.' },
    { kind: 'extend', task: 'Compute the distance between points (1, 2) and (4, 6) with the distance formula. Then roll two dice and print their sum.',
      hint: 'distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)).',
      answer: 'Distance is 5.0. Sum of two dice: (int) (Math.random() * 6) + 1 twice, added, giving 2 to 12.' }
  ],
  frq: {
    prompt: 'Write one statement that stores a random int from 10 to 20 (including both) in a variable named temp. Then explain how you chose the numbers in your expression.',
    support: 'Pattern: (int) (Math.random() * howMany) + lowest. There are 11 numbers from 10 to 20.',
    parts: [
      { q: 'Write the statement.', pts: 2,
        answer: 'int temp = (int) (Math.random() * 11) + 10;',
        rubric: [[1, 'multiplies Math.random() by 11 and casts the product to int'], [1, 'adds 10 so the range is 10 to 20']] },
      { q: 'Explain how you chose 11 and 10.', pts: 1,
        answer: 'There are 11 possible values (20 - 10 + 1), and the smallest is 10, so I add 10.',
        rubric: [[1, 'count of values and the lowest value explained']] }
    ],
    checklist: ['Is the cast around the whole product?', 'Can your expression produce 20? Can it produce 21?']
  }
},
'1.12': {
  title: 'Classes and Objects', minutes: 30,
  setup: 'A class is a blueprint; objects are instances made from it. You will create several objects from one class and see that each has its own data.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it. (String and Rectangle from java.awt are classes; each new makes an object.)',
      code: 'import java.awt.Rectangle;\n\nRectangle a = new Rectangle(0, 0, 10, 5);\nRectangle b = new Rectangle(2, 3, 4, 4);\nSystem.out.println(a.getWidth());\nSystem.out.println(b.getWidth());\nSystem.out.println(a.getHeight() * a.getWidth());',
      answer: '10.0, 4.0, 50.0. a and b are two objects of the same class with different data.' },
    { kind: 'fix', task: 'This code tries to call a method on a class name instead of an object. Fix it.',
      code: 'Rectangle box = new Rectangle(0, 0, 3, 3);\nSystem.out.println(Rectangle.getWidth());',
      hint: 'getWidth belongs to a specific rectangle.',
      answer: 'Call it on the object: box.getWidth(), which prints 3.0.' },
    { kind: 'extend', task: 'Create three Rectangle objects of different sizes and print which one has the largest area.',
      answer: 'Compute getWidth() * getHeight() for each and compare with if statements or Math.max. Answers vary.' }
  ],
  frq: {
    prompt: 'Explain the difference between a class and an object using a real-world example, then write two lines of Java that create two different objects from the same class.',
    support: 'Use a blueprint/house or cookie cutter/cookie example. For the code, use new Rectangle(...) or new String("...").',
    parts: [
      { q: 'Explain the difference between a class and an object.', pts: 2,
        answer: 'A class is a blueprint that describes what objects have and can do, like a house plan. An object is one actual thing built from it, like one house. Many objects can come from one class, each with its own data.',
        rubric: [[1, 'class is a blueprint or template'], [1, 'object is an instance with its own data, with an example']] },
      { q: 'Write two lines that create two objects from one class.', pts: 1,
        answer: 'Rectangle r1 = new Rectangle(0, 0, 2, 3);\nRectangle r2 = new Rectangle(5, 5, 8, 1);',
        rubric: [[1, 'two declarations that each use new with the same class']] }
    ],
    checklist: ['Did your example say which part is the class and which is the object?', 'Does each line use new?']
  }
},
'1.13': {
  title: 'References and null', minutes: 30,
  setup: 'Object variables hold references. You will see what happens when two variables refer to one object and when a variable is null.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'import java.awt.Rectangle;\n\nRectangle a = new Rectangle(0, 0, 5, 5);\nRectangle b = a;\nb.setSize(9, 9);\nSystem.out.println(a.getWidth());\nRectangle c = new Rectangle(0, 0, 5, 5);\nSystem.out.println(a == b);\nSystem.out.println(a == c);',
      answer: '9.0 (a and b refer to the same object), true, false (c is a different object).' },
    { kind: 'fix', task: 'This code crashes with NullPointerException. Fix it so it prints 0.',
      code: 'String name = null;\nSystem.out.println(name.length());',
      hint: 'You cannot call a method on null.',
      answer: 'Create an object first: String name = ""; or check if (name != null) before calling length().' },
    { kind: 'extend', task: 'Draw a memory diagram (boxes and arrows) for the code in Level 1, then check it with a partner.',
      answer: 'a and b point to one Rectangle box; c points to a separate Rectangle box.' }
  ],
  frq: {
    prompt: 'Explain what Rectangle b = a; does in memory, and why changing b also changes a. Then write one line that makes b refer to its own new Rectangle instead.',
    support: 'Use the words "reference" and "same object". For the code: b = new Rectangle(...);',
    parts: [
      { q: 'Explain what Rectangle b = a; does.', pts: 2,
        answer: 'It copies the reference in a into b, so both variables point to the same Rectangle object. A change made through b is a change to that one object, so a sees it too.',
        rubric: [[1, 'says the reference is copied, not the object'], [1, 'explains both variables refer to the same object']] },
      { q: 'Write a line that gives b its own Rectangle.', pts: 1,
        answer: 'b = new Rectangle(0, 0, 5, 5);',
        rubric: [[1, 'assigns b a new Rectangle object']] }
    ],
    checklist: ['Did you use the word reference?', 'Does your line use new?']
  }
},
'1.14': {
  title: 'Calling Instance Methods', minutes: 30,
  setup: 'Instance methods are called on an object with the dot operator. You will call void and non-void instance methods and use their return values.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'String word = "programming";\nSystem.out.println(word.length());\nSystem.out.println(word.substring(0, 7));\nSystem.out.println(word.indexOf("g"));\nString up = word.toUpperCase();\nSystem.out.println(word + " " + up);',
      answer: '11, "program", 3, "programming PROGRAMMING" (toUpperCase returns a new String; word is unchanged).' },
    { kind: 'fix', task: 'This code should print the word in capitals, but it prints it unchanged. Fix it.',
      code: 'String s = "hello";\ns.toUpperCase();\nSystem.out.println(s);',
      hint: 'Strings cannot change. What does toUpperCase return?',
      answer: 'Store the result: s = s.toUpperCase(); prints HELLO.' },
    { kind: 'extend', task: 'Given String email = "ana.lee@school.org", print the part before the @ and the part after it, using indexOf and substring.',
      answer: 'int at = email.indexOf("@"); email.substring(0, at) is "ana.lee", email.substring(at + 1) is "school.org".' }
  ],
  frq: {
    prompt: 'Given String full = "Lee, Ana", write statements that print "Ana Lee" using indexOf and substring. Then explain why calling full.substring(5) does not change full.',
    support: 'Find the comma with indexOf(","). The first name starts two characters after the comma.',
    parts: [
      { q: 'Write the statements.', pts: 2,
        answer: 'int comma = full.indexOf(",");\nString last = full.substring(0, comma);\nString first = full.substring(comma + 2);\nSystem.out.println(first + " " + last);',
        rubric: [[1, 'uses indexOf to find the comma'], [1, 'uses substring to get both names and prints "Ana Lee"']] },
      { q: 'Explain why substring does not change full.', pts: 1,
        answer: 'Strings are immutable. substring returns a new String and leaves the original unchanged.',
        rubric: [[1, 'Strings are immutable / substring returns a new String']] }
    ],
    checklist: ['Did you avoid hard-coding positions like 5 and 3?', 'Does it still work for "Kim, Jo"?']
  }
},
'1.15': {
  title: 'String Toolkit', minutes: 40,
  setup: 'You will combine String methods (length, substring, indexOf, equals, compareTo) to build small text tools.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'String a = "apple", b = "banana";\nSystem.out.println(a.compareTo(b) < 0);\nSystem.out.println(a.equals("Apple"));\nSystem.out.println(b.substring(2, 4));\nSystem.out.println(a.substring(a.length() - 1));',
      answer: 'true (apple comes before banana), false (case matters), "na", "e".' },
    { kind: 'fix', task: 'This code should print the initials "A.L." but crashes. Fix it.',
      code: 'String first = "Ana", last = "Lee";\nString init = first.substring(1, 0) + "." + last.substring(0, 1) + ".";\nSystem.out.println(init);',
      hint: 'In substring(start, end), start must not be bigger than end.',
      answer: 'first.substring(1, 0) throws StringIndexOutOfBoundsException. Use first.substring(0, 1). Prints "A.L.".' },
    { kind: 'extend', task: 'Write code that takes a word and prints it with its first letter moved to the end plus "ay" (Pig Latin): "java" becomes "avajay".',
      answer: 'String pig = word.substring(1) + word.substring(0, 1) + "ay";' }
  ],
  frq: {
    prompt: 'Write a static method makeUsername that takes a first name and a last name and returns the first letter of the first name followed by the whole last name, all in lowercase. For example, makeUsername("Ana", "Lee") returns "alee".',
    code: 'public static String makeUsername(String first, String last)',
    support: 'Use substring(0, 1), +, and toLowerCase(). Remember to return the result.',
    parts: [
      { q: 'Write makeUsername.', pts: 3,
        answer: 'public static String makeUsername(String first, String last)\n{\n    String name = first.substring(0, 1) + last;\n    return name.toLowerCase();\n}',
        rubric: [[1, 'gets the first letter with substring(0, 1)'], [1, 'joins it with the last name and makes it lowercase'], [1, 'returns the String']] }
    ],
    checklist: ['Does makeUsername("Bo", "KIM") return "bkim"?', 'Did you return instead of print?']
  }
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
