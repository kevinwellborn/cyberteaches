// AP CSA Classroom Edition · Unit 2 labs. All writing is original CyberTeaches content.
// Same shape as labs/u4.js. Unit 2 labs give medium support: method headers and a hint or sentence starter,
// with free-response questions of 3 to 4 points that ask students to write whole methods.
(function(CSAC){
const LABS = {
'2.1': {
  title: 'Algorithm Before Code', minutes: 30,
  setup: 'Programmers plan an algorithm in plain steps before coding. You will write steps with sequencing, selection and repetition, then turn them into Java.',
  steps: [
    { kind: 'run', task: 'Read these steps and predict the output, then run the Java version.',
      code: '// Steps: start at 1. While the number is at most 20: if it is a multiple of 5, print it. Add 1.\nint n = 1;\nwhile (n <= 20)\n{\n    if (n % 5 == 0) System.out.println(n);\n    n++;\n}',
      answer: '5, 10, 15, 20.' },
    { kind: 'fix', task: 'These steps should find the largest of three numbers, but they give the wrong answer for 4, 9, 2. Fix the steps and the code.',
      code: '// 1. Remember a as the largest.\n// 2. If b is larger, remember b.\n// 3. If c is larger than a, remember c.\nint a = 4, b = 9, c = 2;\nint big = a;\nif (b > big) big = b;\nif (c > a) big = c;\nSystem.out.println(big);',
      hint: 'Step 3 should compare with the largest so far, not with a.',
      answer: 'Step 3 should be "if c is larger than the largest so far". Code: if (c > big) big = c; prints 9. (The bug shows with values like 4, 9, 5.)' },
    { kind: 'extend', task: 'Write plain steps, then Java, for: print every number from 1 to 30, but print "Fizz" for multiples of 3.',
      answer: 'for n from 1 to 30: if n % 3 == 0 print "Fizz" else print n.' }
  ],
  frq: {
    prompt: 'Write numbered plain-language steps for an algorithm that counts how many numbers from 1 to 100 are divisible by 7. Label which steps are sequencing, selection and repetition. Then write the Java code.',
    support: 'Sentence starters: "Set count to ___." "Repeat for each number ___." "If ___, then ___."',
    parts: [
      { q: 'Write the steps with labels.', pts: 2,
        answer: '1. Set count to 0. (sequencing)\n2. Repeat for each number n from 1 to 100: (repetition)\n3.    If n is divisible by 7, add 1 to count. (selection)\n4. Report count. (sequencing)',
        rubric: [[1, 'steps are correct and in order'], [1, 'correctly labels sequencing, selection and repetition']] },
      { q: 'Write the Java code.', pts: 2,
        answer: 'int count = 0;\nfor (int n = 1; n <= 100; n++)\n{\n    if (n % 7 == 0) count++;\n}\nSystem.out.println(count);   // 14',
        rubric: [[1, 'loops from 1 to 100'], [1, 'counts with n % 7 == 0 and prints the count']] }
    ],
    checklist: ['Does your code print 14?', 'Is every step precise enough for someone else to follow?']
  }
},
'2.2': {
  title: 'True or False?', minutes: 30,
  setup: 'Boolean expressions compare values and give true or false. You will build and test relational expressions.',
  steps: [
    { kind: 'run', task: 'Predict each line, then run it.',
      code: 'int x = 7;\nSystem.out.println(x > 5);\nSystem.out.println(x == 7);\nSystem.out.println(x != 7);\nSystem.out.println(x % 2 == 0);\nboolean teen = x >= 13;\nSystem.out.println(teen);',
      answer: 'true, true, false, false, false.' },
    { kind: 'fix', task: 'This code does not compile. Find and fix the mistake.',
      code: 'int score = 90;\nboolean passed = score = 60;\nSystem.out.println(passed);',
      hint: 'Is = the same as comparing?',
      answer: 'score = 60 is assignment, not a comparison. Use score >= 60; prints true.' },
    { kind: 'extend', task: 'Given String a = "cat" and String b = "ca" + "t", compare them with == and with equals. Print both results and explain why you should use equals.',
      answer: 'equals prints true. == compares references and may print true or false depending on how the Strings were made, so always use equals for String contents.' }
  ],
  frq: {
    prompt: 'Write a static method isEvenAndPositive that returns true if n is even and greater than 0, and false otherwise. Use a single return statement with a Boolean expression.',
    code: 'public static boolean isEvenAndPositive(int n)',
    support: 'You can return a Boolean expression directly: return ___ && ___;',
    parts: [
      { q: 'Write isEvenAndPositive.', pts: 3,
        answer: 'public static boolean isEvenAndPositive(int n)\n{\n    return n % 2 == 0 && n > 0;\n}',
        rubric: [[1, 'checks even with n % 2 == 0'], [1, 'checks n > 0'], [1, 'combines them with && and returns the result']] }
    ],
    checklist: ['isEvenAndPositive(4) is true; (0) is false; (-2) is false.', 'Did you return the expression instead of using if/else?']
  }
},
'2.3': {
  title: 'Ticket Pricing', minutes: 35,
  setup: 'A movie theater charges different prices by age. You will use if and if-else statements to choose the right price.',
  steps: [
    { kind: 'run', task: 'Predict the output for age = 10 and for age = 30, then run it with both.',
      code: 'int age = 10;\ndouble price = 12.0;\nif (age < 13)\n{\n    price = 8.0;\n}\nSystem.out.println("Price: " + price);',
      answer: 'age 10: "Price: 8.0". age 30: "Price: 12.0".' },
    { kind: 'fix', task: 'This code prints "Child" and "Adult" for age 10. Fix it so it prints only one.',
      code: 'int age = 10;\nif (age < 13)\n    System.out.println("Child");\n    System.out.println("Adult");',
      hint: 'Without braces, only one statement belongs to the if. You need else.',
      answer: 'Use if (age < 13) { System.out.println("Child"); } else { System.out.println("Adult"); }' },
    { kind: 'extend', task: 'Add a senior price: 65 and older pay 9.0. Children under 13 pay 8.0, everyone else 12.0. Test with 5, 30 and 70.',
      answer: 'if (age < 13) price = 8.0; else if (age >= 65) price = 9.0; else price = 12.0; → 8.0, 12.0, 9.0.' }
  ],
  frq: {
    prompt: 'Write the static method shippingCost. Orders of $50 or more ship free. Otherwise shipping is $5.99. The method returns the shipping cost for an order total.',
    code: 'public static double shippingCost(double total)',
    support: 'Use if-else and return a value in each branch.',
    parts: [
      { q: 'Write shippingCost.', pts: 3,
        answer: 'public static double shippingCost(double total)\n{\n    if (total >= 50) return 0.0;\n    else return 5.99;\n}',
        rubric: [[1, 'uses total >= 50 (includes exactly 50)'], [1, 'returns 0.0 for free shipping'], [1, 'returns 5.99 otherwise']] }
    ],
    checklist: ['shippingCost(50.0) should be 0.0.', 'shippingCost(49.99) should be 5.99.']
  }
},
'2.4': {
  title: 'Grade Calculator', minutes: 35,
  setup: 'A grade calculator turns a score into a letter. You will use if / else if / else chains and nested ifs.',
  steps: [
    { kind: 'run', task: 'Predict the letter for 95, 85, 72 and 40, then run it with each.',
      code: 'int s = 85;\nString g;\nif (s >= 90) g = "A";\nelse if (s >= 80) g = "B";\nelse if (s >= 70) g = "C";\nelse g = "F";\nSystem.out.println(g);',
      answer: '95 → A, 85 → B, 72 → C, 40 → F.' },
    { kind: 'fix', task: 'This version gives "C" for a score of 95. Fix the order of the conditions.',
      code: 'if (s >= 70) g = "C";\nelse if (s >= 80) g = "B";\nelse if (s >= 90) g = "A";\nelse g = "F";',
      hint: 'In an else-if chain, the first true condition wins.',
      answer: 'Check the highest range first: s >= 90, then s >= 80, then s >= 70.' },
    { kind: 'extend', task: 'Add plus grades: within an A, B or C, a score ending in 7, 8 or 9 (like 88) gets a "+". Use a nested if.',
      hint: 'Use s % 10 >= 7.',
      answer: 'After choosing the letter, if (s < 100 && s >= 70 && s % 10 >= 7) g = g + "+"; 88 → B+, 92 → A.' }
  ],
  frq: {
    prompt: 'A parking garage charges: first hour free; up to 3 hours costs $4; more than 3 hours costs $4 plus $2 for each extra hour; over 10 hours is a flat $20. Write the static method parkingFee for a whole number of hours.',
    code: 'public static int parkingFee(int hours)',
    support: 'Check the ranges in order: hours <= 1, hours <= 3, hours <= 10, else.',
    parts: [
      { q: 'Write parkingFee.', pts: 4,
        answer: 'public static int parkingFee(int hours)\n{\n    if (hours <= 1) return 0;\n    else if (hours <= 3) return 4;\n    else if (hours <= 10) return 4 + 2 * (hours - 3);\n    else return 20;\n}',
        rubric: [[1, 'returns 0 for 1 hour or less'], [1, 'returns 4 for 2 or 3 hours'], [1, 'returns 4 + 2 per hour over 3 for 4 to 10 hours'], [1, 'returns 20 over 10 hours']] }
    ],
    checklist: ['parkingFee(1) = 0, (3) = 4, (5) = 8, (10) = 18, (11) = 20.']
  }
},
'2.5': {
  title: 'Login Rules', minutes: 30,
  setup: 'Apps combine conditions with && (and), || (or) and ! (not). You will write the rules for a login screen.',
  steps: [
    { kind: 'run', task: 'Predict each line, then run it.',
      code: 'String user = "kai";\nString pass = "java123";\nboolean ok = user.equals("kai") && pass.equals("java123");\nboolean locked = false;\nSystem.out.println(ok);\nSystem.out.println(ok && !locked);\nSystem.out.println(user.equals("bo") || pass.length() >= 6);',
      answer: 'true, true, true.' },
    { kind: 'fix', task: 'This code crashes with NullPointerException when name is null. Reorder the condition so it is safe.',
      code: 'String name = null;\nif (name.length() > 0 && name != null)\n{\n    System.out.println("Hello " + name);\n}',
      hint: 'With &&, if the left side is false, Java skips the right side (short-circuit).',
      answer: 'Put the null check first: if (name != null && name.length() > 0). Nothing prints and there is no crash.' },
    { kind: 'extend', task: 'Write a condition for a valid password: at least 8 characters, and it is not equal to "password", and it contains a digit or a "!".',
      hint: 'Use indexOf to check for "!" and a loop or several indexOf checks for digits.',
      answer: 'p.length() >= 8 && !p.equals("password") && (hasDigit || p.indexOf("!") != -1). Answers vary for the digit check.' }
  ],
  frq: {
    prompt: 'A ride lets people on if they are at least 48 inches tall, or if they are at least 42 inches tall and riding with an adult. Write the static method canRide.',
    code: 'public static boolean canRide(int height, boolean withAdult)',
    support: 'One return statement is enough: return ___ || (___ && ___);',
    parts: [
      { q: 'Write canRide.', pts: 3,
        answer: 'public static boolean canRide(int height, boolean withAdult)\n{\n    return height >= 48 || (height >= 42 && withAdult);\n}',
        rubric: [[1, 'allows height >= 48'], [1, 'allows height >= 42 only with an adult'], [1, 'combines with || and returns the result']] }
    ],
    checklist: ['canRide(50, false) true; canRide(44, true) true; canRide(44, false) false; canRide(40, true) false.']
  }
},
'2.6': {
  title: 'De Morgan Detective', minutes: 30,
  setup: 'You will prove that two Boolean expressions are equivalent by testing every combination, then simplify conditions with De Morgan\'s laws.',
  steps: [
    { kind: 'run', task: 'This code prints a truth table for two expressions. Predict whether the columns always match, then run it.',
      code: 'boolean[] vals = {true, false};\nfor (boolean a : vals)\n{\n    for (boolean b : vals)\n    {\n        System.out.println(a + " " + b + " " + !(a && b) + " " + (!a || !b));\n    }\n}',
      answer: 'The last two columns always match (false, true, true, true), so !(a && b) and !a || !b are equivalent.' },
    { kind: 'fix', task: 'A student "simplified" this condition but changed what it means. Find the mistake and fix it.',
      code: '// original: !(age < 13 || age > 19)\n// student\'s version:\nboolean teen = age >= 13 || age <= 19;',
      hint: 'De Morgan: flip each part and switch the operator.',
      answer: 'The operator must switch: age >= 13 && age <= 19. The student\'s version is true for every age.' },
    { kind: 'extend', task: 'Change the truth table code to test whether !(a || b) equals !a && !b, and whether !(a || b) equals !a || !b. Which pair is equivalent?',
      answer: '!(a || b) matches !a && !b in every row. It does not match !a || !b (they differ when exactly one is true).' }
  ],
  frq: {
    prompt: 'A store gives a discount unless the customer is not a member or the cart total is under $20. The code uses if (!(!member || total < 20)). Rewrite the condition without the outer ! using De Morgan\'s law, then write a method that returns the price after a 10% discount when the condition is true.',
    code: 'public static double finalPrice(boolean member, double total)',
    support: 'Flip each part: !(!member) is member, and !(total < 20) is total >= 20. Switch || to &&.',
    parts: [
      { q: 'Write the simplified condition.', pts: 1,
        answer: 'member && total >= 20',
        rubric: [[1, 'correct equivalent: member && total >= 20']] },
      { q: 'Write finalPrice.', pts: 3,
        answer: 'public static double finalPrice(boolean member, double total)\n{\n    if (member && total >= 20) return total * 0.9;\n    return total;\n}',
        rubric: [[1, 'uses the correct condition'], [1, 'returns 90% of total when it applies'], [1, 'returns total unchanged otherwise']] }
    ],
    checklist: ['finalPrice(true, 20.0) = 18.0; finalPrice(false, 50.0) = 50.0; finalPrice(true, 19.99) = 19.99.']
  }
},
'2.7': {
  title: 'Guessing Game', minutes: 40,
  setup: 'A while loop repeats until a condition becomes false. You will build a number-guessing game.',
  steps: [
    { kind: 'run', task: 'Predict how many times the loop body runs and what is printed, then run it.',
      code: 'int n = 1;\nint count = 0;\nwhile (n < 100)\n{\n    n = n * 3;\n    count++;\n}\nSystem.out.println(n + " after " + count);',
      answer: '"243 after 5" (3, 9, 27, 81, 243).' },
    { kind: 'fix', task: 'This loop never ends. Find the bug and fix it.',
      code: 'int countdown = 10;\nwhile (countdown > 0)\n{\n    System.out.println(countdown);\n}\nSystem.out.println("Liftoff!");',
      hint: 'What changes countdown?',
      answer: 'countdown never changes. Add countdown--; inside the loop. Prints 10 to 1, then Liftoff!' },
    { kind: 'extend', task: 'Write a guessing game: pick a secret number from 1 to 50 with Math.random, read guesses with Scanner, print "Higher" or "Lower" until the guess is right, then print how many guesses it took.',
      hint: 'Use while (guess != secret).',
      answer: 'int secret = (int) (Math.random() * 50) + 1; int guess = 0, tries = 0; while (guess != secret) { guess = in.nextInt(); tries++; print Higher/Lower/Correct } then print tries.' }
  ],
  frq: {
    prompt: 'Write the static method stepsToOne. Starting from n, repeat: if n is even, divide it by 2; otherwise set n to 3 * n + 1. Count the steps until n becomes 1, and return the count. Assume n > 0.',
    code: 'public static int stepsToOne(int n)',
    support: 'Use while (n != 1) with an if-else inside, and a counter that starts at 0.',
    parts: [
      { q: 'Write stepsToOne.', pts: 4,
        answer: 'public static int stepsToOne(int n)\n{\n    int steps = 0;\n    while (n != 1)\n    {\n        if (n % 2 == 0) n = n / 2;\n        else n = 3 * n + 1;\n        steps++;\n    }\n    return steps;\n}',
        rubric: [[1, 'loops until n is 1'], [1, 'divides by 2 when even'], [1, 'uses 3 * n + 1 when odd'], [1, 'counts steps and returns the count']] }
    ],
    checklist: ['stepsToOne(1) = 0; stepsToOne(6) = 8.', 'Does your loop change n every pass?']
  }
},
'2.8': {
  title: 'Times Tables', minutes: 35,
  setup: 'A for loop repeats a set number of times. You will print sequences and tables with for loops.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'for (int i = 3; i <= 30; i += 3)\n{\n    System.out.print(i + " ");\n}\nSystem.out.println();\nfor (int k = 5; k > 0; k--) System.out.print(k);',
      answer: '"3 6 9 12 15 18 21 24 27 30 ", then "54321".' },
    { kind: 'fix', task: 'This loop should print 1 to 10 but prints 0 to 9. Fix the header.',
      code: 'for (int i = 0; i < 10; i++)\n{\n    System.out.println(i);\n}',
      hint: 'Change where it starts and where it stops.',
      answer: 'for (int i = 1; i <= 10; i++).' },
    { kind: 'extend', task: 'Ask for a number with Scanner and print its times table from 1 to 12, like "7 x 3 = 21".',
      answer: 'int n = in.nextInt(); for (int i = 1; i <= 12; i++) System.out.println(n + " x " + i + " = " + n * i);' }
  ],
  frq: {
    prompt: 'Write the static method sumOfMultiples that returns the sum of all multiples of k from k up to and including limit. For example, sumOfMultiples(3, 10) returns 3 + 6 + 9 = 18. Assume k > 0.',
    code: 'public static int sumOfMultiples(int k, int limit)',
    support: 'A for loop can start at k and step by k.',
    parts: [
      { q: 'Write sumOfMultiples.', pts: 3,
        answer: 'public static int sumOfMultiples(int k, int limit)\n{\n    int sum = 0;\n    for (int i = k; i <= limit; i += k) sum += i;\n    return sum;\n}',
        rubric: [[1, 'loops over the multiples of k up to limit (inclusive)'], [1, 'adds each multiple to a sum that starts at 0'], [1, 'returns the sum']] }
    ],
    checklist: ['sumOfMultiples(3, 10) = 18; sumOfMultiples(5, 5) = 5; sumOfMultiples(4, 3) = 0.']
  }
},
'2.9': {
  title: 'Number Detective', minutes: 40,
  setup: 'You will combine loops and if statements in standard algorithms: sums, counts, minimum and maximum, divisibility and digits.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'int n = 3907;\nint sum = 0, count = 0;\nwhile (n > 0)\n{\n    int d = n % 10;\n    sum += d;\n    if (d == 0) count++;\n    n /= 10;\n}\nSystem.out.println(sum + " " + count);',
      answer: '"19 1" (7 + 0 + 9 + 3 = 19, one zero digit).' },
    { kind: 'fix', task: 'This code should check whether n is prime but says 9 is prime. Fix it.',
      code: 'int n = 9;\nboolean prime = true;\nfor (int d = 2; d < n; d++)\n{\n    if (n % d == 0) prime = true;\n}\nSystem.out.println(prime);',
      hint: 'What should happen when a divisor is found?',
      answer: 'Set prime = false when n % d == 0. Then 9 prints false. (Also handle n < 2 as not prime.)' },
    { kind: 'extend', task: 'Print all the prime numbers from 2 to 50 by putting your prime check inside another loop.',
      answer: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47.' }
  ],
  frq: {
    prompt: 'Write the static method largestDigit, which returns the largest digit in a positive int n. For example, largestDigit(4817) returns 8. Then write countDivisors, which returns how many numbers from 1 to n divide n evenly.',
    code: 'public static int largestDigit(int n)\npublic static int countDivisors(int n)',
    support: 'Use n % 10 and n / 10 for digits. Use % to test divisibility.',
    parts: [
      { q: 'Write largestDigit.', pts: 3,
        answer: 'public static int largestDigit(int n)\n{\n    int best = 0;\n    while (n > 0)\n    {\n        if (n % 10 > best) best = n % 10;\n        n /= 10;\n    }\n    return best;\n}',
        rubric: [[1, 'gets each digit with % 10 and removes it with / 10'], [1, 'keeps the largest digit seen'], [1, 'returns it']] },
      { q: 'Write countDivisors.', pts: 3,
        answer: 'public static int countDivisors(int n)\n{\n    int c = 0;\n    for (int d = 1; d <= n; d++)\n        if (n % d == 0) c++;\n    return c;\n}',
        rubric: [[1, 'loops d from 1 to n'], [1, 'counts when n % d == 0'], [1, 'returns the count']] }
    ],
    checklist: ['largestDigit(5) = 5; largestDigit(1030) = 3.', 'countDivisors(12) = 6; countDivisors(7) = 2.']
  }
},
'2.10': {
  title: 'Text Analyzer', minutes: 40,
  setup: 'You will loop through Strings one character at a time to count, find, reverse and check text.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'String s = "Mississippi";\nint count = 0;\nfor (int i = 0; i < s.length(); i++)\n{\n    if (s.substring(i, i + 1).equals("s")) count++;\n}\nSystem.out.println(count);',
      answer: '4.' },
    { kind: 'fix', task: 'This code should reverse a word but crashes. Fix it.',
      code: 'String w = "stressed";\nString r = "";\nfor (int i = w.length(); i >= 0; i--)\n{\n    r += w.substring(i, i + 1);\n}\nSystem.out.println(r);',
      hint: 'What is the last valid index?',
      answer: 'Start at w.length() - 1. Prints "desserts".' },
    { kind: 'extend', task: 'Count the vowels in a sentence typed by the user (a, e, i, o, u, upper or lower case).',
      hint: 'Use toLowerCase and "aeiou".indexOf(ch) != -1.',
      answer: 'Loop over each character of s.toLowerCase(); count when "aeiou".indexOf(ch) != -1.' }
  ],
  frq: {
    prompt: 'Write the static method isPalindrome, which returns true if s reads the same forwards and backwards (case matters), such as "level". Then write countWord, which returns how many times word appears in text, counting overlapping matches.',
    code: 'public static boolean isPalindrome(String s)\npublic static int countWord(String text, String word)',
    support: 'For countWord, check every substring of length word.length(), stopping at text.length() - word.length().',
    parts: [
      { q: 'Write isPalindrome.', pts: 3,
        answer: 'public static boolean isPalindrome(String s)\n{\n    for (int i = 0; i < s.length() / 2; i++)\n    {\n        if (!s.substring(i, i + 1).equals(s.substring(s.length() - 1 - i, s.length() - i))) return false;\n    }\n    return true;\n}',
        rubric: [[1, 'compares characters from both ends'], [1, 'returns false at the first mismatch'], [1, 'returns true if all pairs match']] },
      { q: 'Write countWord.', pts: 3,
        answer: 'public static int countWord(String text, String word)\n{\n    int c = 0;\n    for (int i = 0; i <= text.length() - word.length(); i++)\n    {\n        if (text.substring(i, i + word.length()).equals(word)) c++;\n    }\n    return c;\n}',
        rubric: [[1, 'checks every starting index without going out of bounds'], [1, 'compares substrings with equals'], [1, 'counts matches and returns the count']] }
    ],
    checklist: ['isPalindrome("noon") true; ("java") false; ("a") true.', 'countWord("banana", "ana") = 2.']
  }
},
'2.11': {
  title: 'Pattern Printer', minutes: 35,
  setup: 'Nested loops run an inner loop fully for each pass of an outer loop. You will print patterns and grids.',
  steps: [
    { kind: 'run', task: 'Predict the pattern, then run it.',
      code: 'for (int r = 1; r <= 4; r++)\n{\n    for (int c = 1; c <= r; c++)\n    {\n        System.out.print(c);\n    }\n    System.out.println();\n}',
      answer: '1 / 12 / 123 / 1234 (one row per line).' },
    { kind: 'fix', task: 'This should print a 3 by 5 rectangle of # but prints 15 in one line. Fix it.',
      code: 'for (int r = 0; r < 3; r++)\n{\n    for (int c = 0; c < 5; c++)\n    {\n        System.out.print("#");\n    }\n}\nSystem.out.println();',
      hint: 'Where should the line break go?',
      answer: 'Move System.out.println(); inside the outer loop, after the inner loop.' },
    { kind: 'extend', task: 'Print a right-aligned triangle of height 4, using spaces before the stars:\n   *\n  **\n ***\n****',
      hint: 'Each row has (4 - r) spaces and r stars.',
      answer: 'for r 1..4: inner loop prints 4 - r spaces, another prints r stars, then println.' }
  ],
  frq: {
    prompt: 'Write the static method countPairs, which returns how many pairs (i, j) with 1 <= i < j <= n have i + j divisible by 3. For example, countPairs(4) returns 2: (1, 2) and (2, 4).',
    code: 'public static int countPairs(int n)',
    support: 'Outer loop over i from 1 to n; inner loop over j from i + 1 to n.',
    parts: [
      { q: 'Write countPairs.', pts: 4,
        answer: 'public static int countPairs(int n)\n{\n    int c = 0;\n    for (int i = 1; i <= n; i++)\n        for (int j = i + 1; j <= n; j++)\n            if ((i + j) % 3 == 0) c++;\n    return c;\n}',
        rubric: [[1, 'outer loop over i from 1 to n'], [1, 'inner loop starts at i + 1 so each pair is counted once'], [1, 'counts when (i + j) % 3 == 0'], [1, 'returns the count']] }
    ],
    checklist: ['countPairs(4) = 2; countPairs(1) = 0; countPairs(6) = 5.']
  }
},
'2.12': {
  title: 'Counting the Work', minutes: 30,
  setup: 'You will add a counter to loops to measure how many times a statement runs, and compare two ways to solve the same problem.',
  steps: [
    { kind: 'run', task: 'Predict both counts, then run it.',
      code: 'int a = 0, b = 0;\nfor (int i = 0; i < 20; i++) a++;\nfor (int i = 0; i < 20; i++)\n    for (int j = 0; j < 20; j++) b++;\nSystem.out.println(a + " " + b);',
      answer: '"20 400".' },
    { kind: 'fix', task: 'This code should count how many times the inner statement runs, but it resets the counter. Fix it.',
      code: 'for (int i = 0; i < 5; i++)\n{\n    int count = 0;\n    for (int j = 0; j < i; j++) count++;\n}\nSystem.out.println(count);',
      hint: 'Where must count be declared so it keeps its value and is visible after the loop?',
      answer: 'Declare int count = 0; before the outer loop. Then it prints 10 (0 + 1 + 2 + 3 + 4).' },
    { kind: 'extend', task: 'Find the sum 1 + 2 + ... + n two ways: with a loop, and with n * (n + 1) / 2. Count the additions the loop does for n = 10, 100 and 1000.',
      answer: 'Both give the same sums (55, 5050, 500500). The loop does n additions; the formula does a fixed few operations.' }
  ],
  frq: {
    prompt: 'Method A checks every pair (i, j) with nested loops from 1 to n. Method B uses one loop from 1 to n. For n = 50, give the number of times the inner statement runs in each, and explain which method is more efficient and why.',
    support: 'Nested loops each to n run n × n times. One loop to n runs n times.',
    parts: [
      { q: 'Give the counts for n = 50.', pts: 2,
        answer: 'Method A: 50 × 50 = 2,500. Method B: 50.',
        rubric: [[1, 'Method A is 2,500'], [1, 'Method B is 50']] },
      { q: 'Explain which is more efficient and why.', pts: 1,
        answer: 'Method B, because its count grows with n while Method A grows with n × n. Doubling n doubles B\'s work but makes A\'s work four times as large.',
        rubric: [[1, 'chooses B and explains with how the counts grow']] }
    ],
    checklist: ['Did you multiply for nested loops?', 'Did you explain using the counts, not just "it is shorter"?']
  }
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
