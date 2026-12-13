// AP CSA Classroom Edition · Unit 4 labs. All writing is original CyberTeaches content.
// One lab per lesson, attached to the lesson by id. Shape (checked by tools/apcsa/check.js):
//   { title, minutes, setup, steps: [run, fix, extend], frq: { prompt, code, support, parts: [{ q, pts, answer, rubric: [[pts, text]] }], checklist } }
// Levels build toward AP free-response questions: predict and run, fix a bug, extend the program, then write code on your own.
// Unit 4 labs use full AP-style free-response parts with little support. Answers and rubrics go only into the locked answer key.
(function(CSAC){
const LABS = {
'4.1': {
  title: 'Privacy Filter', minutes: 40,
  setup: 'A help-desk app saves chat messages. Before a message is stored, the app should hide personal data such as email addresses.',
  steps: [
    { kind: 'run', task: 'Predict what this code prints, then run it. Was your prediction right?',
      code: 'String msg = "Email me at ana@mail.com today";\nint at = msg.indexOf("@");\nSystem.out.println(at);\nSystem.out.println(msg.substring(0, at));',
      answer: 'It prints 15, then "Email me at ana" (everything before the @).' },
    { kind: 'fix', task: 'This code should replace the whole word that contains "@" with "[hidden]", but it crashes when the email is the last word. Find and fix the bug.',
      code: 'String msg = "Write to ben@mail.com";\nint at = msg.indexOf("@");\nint start = msg.lastIndexOf(" ", at) + 1;\nint end = msg.indexOf(" ", at);\nString safe = msg.substring(0, start) + "[hidden]" + msg.substring(end);\nSystem.out.println(safe);',
      hint: 'What does indexOf return when there is no space after the email?',
      answer: 'indexOf(" ", at) returns -1 when the email is last, so substring(-1) crashes. Add: if (end == -1) end = msg.length(); before building safe. Output: "Write to [hidden]".' },
    { kind: 'extend', task: 'Change the program so it hides <b>every</b> email in the message, not just the first one. Test it with "ana@x.com and ben@y.org".',
      hint: 'Repeat while the message still contains "@".',
      answer: 'Wrap the steps in while (msg.indexOf("@") != -1) { ... msg = safe; }. Output: "[hidden] and [hidden]".' }
  ],
  frq: {
    prompt: 'Write a static method hideDigits that returns a copy of a String with every digit character (0 to 9) replaced by "#". For example, hideDigits("Call 555-0142") returns "Call ###-####". Then explain one privacy reason an app might do this.',
    code: 'public static String hideDigits(String s)',
    parts: [
      { q: 'Write hideDigits.', pts: 4,
        answer: 'public static String hideDigits(String s)\n{\n    String out = "";\n    for (int i = 0; i < s.length(); i++)\n    {\n        String ch = s.substring(i, i + 1);\n        if ("0123456789".indexOf(ch) != -1) out += "#";\n        else out += ch;\n    }\n    return out;\n}',
        rubric: [[1, 'traverses every character without going out of bounds'], [1, 'correctly identifies digit characters'], [1, 'builds the new String with # for digits and the original character otherwise'], [1, 'returns the new String']] },
      { q: 'Explain one privacy reason to hide digits before storing a message.', pts: 1,
        answer: 'Digits can be phone numbers, card numbers or ID numbers. Hiding them means a data breach or a curious employee cannot see that personal data.',
        rubric: [[1, 'names a kind of personal data digits can reveal and why hiding it protects users']] }
    ],
    checklist: ['Did you visit every index from 0 to length() - 1?', 'Does a String with no digits come back unchanged?', 'Did you return the result instead of printing it?']
  }
},
'4.2': {
  title: 'Class Survey Data', minutes: 40,
  setup: 'A class survey is stored as one String: each record is "name:hours" and records are separated by commas. You will process this data set.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'String data = "Ana:7,Ben:9,Cy:6";\nint comma = data.indexOf(",");\nString first = data.substring(0, comma);\nSystem.out.println(first);\nSystem.out.println(first.substring(first.indexOf(":") + 1));',
      answer: 'It prints "Ana:7", then "7".' },
    { kind: 'fix', task: 'This loop should add up all the hours but it skips the last record. Fix it.',
      code: 'String data = "Ana:7,Ben:9,Cy:6";\nint total = 0;\nwhile (data.indexOf(",") != -1)\n{\n    String rec = data.substring(0, data.indexOf(","));\n    total += Integer.parseInt(rec.substring(rec.indexOf(":") + 1));\n    data = data.substring(data.indexOf(",") + 1);\n}\nSystem.out.println(total);',
      hint: 'After the loop, what is left in data?',
      answer: 'When the loop ends, data is "Cy:6", which was never added. After the loop add: total += Integer.parseInt(data.substring(data.indexOf(":") + 1)); Output: 22.' },
    { kind: 'extend', task: 'Also count the records and print the average hours as a double. Then add a record with a missing value, "Dee:", and make the program skip it instead of crashing.',
      hint: 'Check whether the part after the colon is empty before calling parseInt.',
      answer: 'Keep a count; only add and count when the value String has length() > 0. Average = (double) total / count = 7.33 for the original data.' }
  ],
  frq: {
    prompt: 'The String data holds records like "Ana:7,Ben:9,Cy:6". Write a static method countAtLeast that returns how many records have hours greater than or equal to min. Assume every record has a value. Then describe one limitation of drawing conclusions from this survey.',
    code: 'public static int countAtLeast(String data, int min)',
    parts: [
      { q: 'Write countAtLeast.', pts: 4,
        answer: 'public static int countAtLeast(String data, int min)\n{\n    int count = 0;\n    data = data + ",";\n    while (data.length() > 0)\n    {\n        int c = data.indexOf(",");\n        String rec = data.substring(0, c);\n        int h = Integer.parseInt(rec.substring(rec.indexOf(":") + 1));\n        if (h >= min) count++;\n        data = data.substring(c + 1);\n    }\n    return count;\n}',
        rubric: [[1, 'processes every record, including the last'], [1, 'extracts the number after the colon'], [1, 'compares with >= min and counts matches'], [1, 'returns the count']] },
      { q: 'Describe one limitation of drawing conclusions about all teens from this class survey.', pts: 1,
        answer: 'One class is a small sample and may not represent all teens (one school, one age, one night).',
        rubric: [[1, 'identifies a valid limitation such as small or unrepresentative sample, self-reported data, or missing values']] }
    ],
    checklist: ['Does your method handle the last record?', 'Did you use >= and not >?', 'Did you return, not print, the count?']
  }
},
'4.3': {
  title: 'Seat Map', minutes: 35,
  setup: 'A small theater sells 8 seats in one row. An array of booleans records which seats are taken.',
  steps: [
    { kind: 'run', task: 'Predict the three lines of output, then run the code.',
      code: 'boolean[] taken = new boolean[8];\ntaken[0] = true;\ntaken[5] = true;\nSystem.out.println(taken.length);\nSystem.out.println(taken[5]);\nSystem.out.println(taken[6]);',
      answer: '8, true, false (new boolean arrays start false).' },
    { kind: 'fix', task: 'This code should mark the last seat as taken but it crashes. Fix it.',
      code: 'boolean[] taken = new boolean[8];\ntaken[taken.length] = true;\nSystem.out.println(taken[7]);',
      hint: 'What is the index of the last element?',
      answer: 'taken.length is 8, which is out of bounds. Use taken[taken.length - 1] = true; Output: true.' },
    { kind: 'extend', task: 'Add a String array names of the same length. When a seat is booked, store the customer\'s name at the same index. Book seat 3 for "Kai" and print who sits in seat 3.',
      answer: 'String[] names = new String[8]; taken[3] = true; names[3] = "Kai"; System.out.println(names[3]); prints Kai. Unbooked seats hold null.' }
  ],
  frq: {
    prompt: 'A Theater class stores seats in a boolean array. Write the method book. If seatNum is a valid index and that seat is free, mark it taken and return true. Otherwise return false and change nothing.',
    code: 'public class Theater\n{\n    private boolean[] taken;\n\n    public Theater(int seats) { taken = new boolean[seats]; }\n\n    /** Returns true and books the seat if seatNum is valid and free; otherwise returns false. */\n    public boolean book(int seatNum)\n    { /* to be implemented */ }\n}',
    parts: [
      { q: 'Write book.', pts: 4,
        answer: 'public boolean book(int seatNum)\n{\n    if (seatNum < 0 || seatNum >= taken.length) return false;\n    if (taken[seatNum]) return false;\n    taken[seatNum] = true;\n    return true;\n}',
        rubric: [[1, 'checks seatNum >= 0 and seatNum < taken.length'], [1, 'checks that the seat is not already taken'], [1, 'sets taken[seatNum] to true only when valid and free'], [1, 'returns true when booked and false otherwise']] }
    ],
    checklist: ['What happens with seatNum = -1? With seatNum = taken.length?', 'Does booking the same seat twice return false the second time?']
  }
},
'4.4': {
  title: 'Temperature Log', minutes: 40,
  setup: 'A weather station records one temperature (in °F) per hour in an int array.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'int[] temps = {58, 61, 65, 70, 68};\nfor (int i = 0; i < temps.length; i++)\n{\n    System.out.print(i + ":" + temps[i] + " ");\n}\nSystem.out.println();\nfor (int t : temps) System.out.print(t - 50 + " ");',
      answer: 'Line 1: 0:58 1:61 2:65 3:70 4:68. Line 2: 8 11 15 20 18.' },
    { kind: 'fix', task: 'This code should convert every temperature to Celsius in the array, but the array does not change. Explain why and fix it.',
      code: 'double[] t = {32.0, 50.0, 212.0};\nfor (double x : t)\n{\n    x = (x - 32) * 5 / 9;\n}\nSystem.out.println(t[2]);',
      hint: 'What is x in an enhanced for loop?',
      answer: 'x is a copy, so the array is unchanged (prints 212.0). Use an indexed loop: for (int i = 0; i < t.length; i++) t[i] = (t[i] - 32) * 5 / 9; Output: 100.0.' },
    { kind: 'extend', task: 'Print each hour where the temperature went <b>up</b> compared with the hour before, like "Hour 1: +3".',
      hint: 'Start at index 1 and compare temps[i] with temps[i - 1].',
      answer: 'for (int i = 1; i < temps.length; i++) if (temps[i] > temps[i - 1]) System.out.println("Hour " + i + ": +" + (temps[i] - temps[i - 1])); prints Hours 1, 2 and 3.' }
  ],
  frq: {
    prompt: 'Write the static method longestRise, which returns the length of the longest run of hours in which each temperature is greater than the one before it. For {58, 61, 65, 70, 68, 69}, the run 58, 61, 65, 70 has 3 rises, so the method returns 3. Assume temps has at least one element.',
    code: 'public static int longestRise(int[] temps)',
    parts: [
      { q: 'Write longestRise.', pts: 5,
        answer: 'public static int longestRise(int[] temps)\n{\n    int best = 0, run = 0;\n    for (int i = 1; i < temps.length; i++)\n    {\n        if (temps[i] > temps[i - 1]) run++;\n        else run = 0;\n        if (run > best) best = run;\n    }\n    return best;\n}',
        rubric: [[1, 'traverses with an index and compares neighbors without going out of bounds'], [1, 'increases the current run when the temperature rises'], [1, 'resets the run when it does not rise'], [1, 'keeps the largest run seen'], [1, 'returns the largest run']] }
    ],
    checklist: ['Test with {5}: the answer is 0.', 'Test with {1, 2, 3}: the answer is 2.', 'Does your loop start at 1 so temps[i - 1] is valid?']
  }
},
'4.5': {
  title: 'Leaderboard Tools', minutes: 45,
  setup: 'A game keeps the scores of the last few rounds in an int array. You will write tools to analyze and rearrange the scores.',
  steps: [
    { kind: 'run', task: 'Predict what this code prints, then run it.',
      code: 'int[] s = {40, 75, 75, 20, 90};\nint max = s[0], idx = 0;\nfor (int i = 1; i < s.length; i++)\n{\n    if (s[i] > max) { max = s[i]; idx = i; }\n}\nSystem.out.println(max + " at " + idx);',
      answer: '90 at 4.' },
    { kind: 'fix', task: 'This code should swap the first and last scores but both end up the same. Fix it.',
      code: 'int[] s = {40, 75, 20, 90};\ns[0] = s[s.length - 1];\ns[s.length - 1] = s[0];\nSystem.out.println(s[0] + " " + s[3]);',
      hint: 'You need to save one value before overwriting it.',
      answer: 'The first assignment loses 40. Use int temp = s[0]; s[0] = s[3]; s[3] = temp; Output: 90 40.' },
    { kind: 'extend', task: 'Write code that reverses the whole array in place, then prints it. Test with an even and an odd length.',
      hint: 'Swap s[i] with s[s.length - 1 - i] while i < s.length / 2.',
      answer: 'for (int i = 0; i < s.length / 2; i++) { int t = s[i]; s[i] = s[s.length - 1 - i]; s[s.length - 1 - i] = t; }' }
  ],
  frq: {
    prompt: 'A round is a "streak" when its score is higher than every score before it. Write the static method countStreaks, which returns the number of streak rounds. The first round always counts. For {40, 75, 75, 20, 90}, rounds 40, 75 and 90 are streaks, so the method returns 3. Then write removeLowest, which returns a new array with one copy of the smallest score removed (order kept). Assume scores has at least two elements.',
    code: 'public static int countStreaks(int[] scores)\npublic static int[] removeLowest(int[] scores)',
    parts: [
      { q: 'Write countStreaks.', pts: 4,
        answer: 'public static int countStreaks(int[] scores)\n{\n    int count = 1, best = scores[0];\n    for (int i = 1; i < scores.length; i++)\n    {\n        if (scores[i] > best)\n        {\n            count++;\n            best = scores[i];\n        }\n    }\n    return count;\n}',
        rubric: [[1, 'counts the first round'], [1, 'keeps the highest score so far'], [1, 'counts only scores strictly greater than all earlier scores and updates the best'], [1, 'returns the count']] },
      { q: 'Write removeLowest.', pts: 5,
        answer: 'public static int[] removeLowest(int[] scores)\n{\n    int low = 0;\n    for (int i = 1; i < scores.length; i++)\n        if (scores[i] < scores[low]) low = i;\n    int[] out = new int[scores.length - 1];\n    int j = 0;\n    for (int i = 0; i < scores.length; i++)\n    {\n        if (i != low) { out[j] = scores[i]; j++; }\n    }\n    return out;\n}',
        rubric: [[1, 'finds the index of a smallest score'], [1, 'creates a new array one element shorter'], [1, 'copies every other element in order'], [1, 'skips exactly one copy of the smallest'], [1, 'returns the new array without changing scores']] }
    ],
    checklist: ['countStreaks({5, 5, 5}) should return 1.', 'removeLowest({3, 1, 1, 4}) should return {3, 1, 4}.', 'Did you avoid changing the original array in removeLowest?']
  }
},
'4.6': {
  title: 'Reading a Scores File', minutes: 40,
  setup: 'Create a text file named scores.txt next to your program with these lines: Ana 92, Ben 78, Cy 85, Dee 64 (one name and score per line, no commas).',
  steps: [
    { kind: 'run', task: 'Predict what this program prints, then run it with your scores.txt.',
      code: 'import java.io.File;\nimport java.io.IOException;\nimport java.util.Scanner;\n\npublic class Scores\n{\n    public static void main(String[] args) throws IOException\n    {\n        Scanner in = new Scanner(new File("scores.txt"));\n        while (in.hasNext())\n        {\n            String name = in.next();\n            int score = in.nextInt();\n            System.out.println(name + ": " + score);\n        }\n        in.close();\n    }\n}',
      answer: 'It prints each line as "Ana: 92", "Ben: 78", "Cy: 85", "Dee: 64".' },
    { kind: 'fix', task: 'This version should print the class average but crashes with InputMismatchException. Find and fix the bug.',
      code: 'Scanner in = new Scanner(new File("scores.txt"));\nint sum = 0, count = 0;\nwhile (in.hasNext())\n{\n    sum += in.nextInt();\n    count++;\n}\nSystem.out.println((double) sum / count);',
      hint: 'What is the first token on each line?',
      answer: 'The first token is a name, so nextInt fails on "Ana" with InputMismatchException. Read the name first: in.next(); then sum += in.nextInt(); Average: 79.75.' },
    { kind: 'extend', task: 'Print the name of the student with the highest score, and count how many scored 80 or more. Then add a line "Eli 99" to the file and run again.',
      answer: 'Keep bestName and bestScore, update when score > bestScore; count++ when score >= 80. Original file: Ana, 2 students. After adding Eli: Eli, 3 students.' }
  ],
  frq: {
    prompt: 'A file has one record per line: a product name (one word) followed by its price as a double, for example "pen 1.25". Write a static method totalOver that reads the file named fileName and returns the total of all prices greater than limit. The method header is shown.',
    code: 'public static double totalOver(String fileName, double limit) throws IOException',
    parts: [
      { q: 'Write totalOver.', pts: 5,
        answer: 'public static double totalOver(String fileName, double limit) throws IOException\n{\n    Scanner in = new Scanner(new File(fileName));\n    double total = 0;\n    while (in.hasNext())\n    {\n        in.next();\n        double price = in.nextDouble();\n        if (price > limit) total += price;\n    }\n    in.close();\n    return total;\n}',
        rubric: [[1, 'creates a Scanner on new File(fileName)'], [1, 'loops while in.hasNext()'], [1, 'reads the name and the price in the right order and types'], [1, 'adds only prices greater than limit'], [1, 'returns the total']] }
    ],
    checklist: ['Did you read the name before the price on every line?', 'Did you use > limit, not >=?', 'Does your method return, not print, the total?']
  }
},
'4.7': {
  title: 'Number Parser', minutes: 35,
  setup: 'Form fields and files give programs numbers as text. You will turn text into numbers and use Integer and Double safely.',
  steps: [
    { kind: 'run', task: 'Predict all four lines, then run it.',
      code: 'String a = "12", b = "30";\nSystem.out.println(a + b);\nSystem.out.println(Integer.parseInt(a) + Integer.parseInt(b));\nInteger boxed = 7;\nint plain = boxed * 2;\nSystem.out.println(plain);\nSystem.out.println(Integer.MAX_VALUE + 1);',
      answer: '"1230", 42, 14, and -2147483648 (the int overflows and wraps around to MIN_VALUE).' },
    { kind: 'fix', task: 'This code crashes with NullPointerException. Explain why and fix it so a missing value counts as 0.',
      code: 'Integer bonus = null;\nint total = 50 + bonus;\nSystem.out.println(total);',
      hint: 'What happens when Java unboxes null?',
      answer: 'Unboxing null has no int value. Fix: int total = 50 + (bonus == null ? 0 : bonus); or use an if statement. Output: 50.' },
    { kind: 'extend', task: 'Given String[] parts = {"8", "x", "15", "", "4"}, add up only the parts that are made entirely of digits. Print the total (27).',
      hint: 'Write a helper that checks each character is a digit before calling parseInt. An empty String is not a number.',
      answer: 'For each part, skip it if it is empty or any character is not 0 to 9; otherwise total += Integer.parseInt(part). Total: 27.' }
  ],
  frq: {
    prompt: 'Write a static method rangeOf that returns the difference between the largest and smallest values in an int array. Use Integer.MIN_VALUE and Integer.MAX_VALUE as starting values. Then explain why starting both at 0 could give a wrong answer. Assume nums has at least one element.',
    code: 'public static int rangeOf(int[] nums)',
    parts: [
      { q: 'Write rangeOf.', pts: 4,
        answer: 'public static int rangeOf(int[] nums)\n{\n    int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;\n    for (int n : nums)\n    {\n        if (n < lo) lo = n;\n        if (n > hi) hi = n;\n    }\n    return hi - lo;\n}',
        rubric: [[1, 'starts lo at Integer.MAX_VALUE and hi at Integer.MIN_VALUE'], [1, 'traverses every element'], [1, 'updates lo and hi correctly'], [1, 'returns hi - lo']] },
      { q: 'Explain why starting lo and hi at 0 could give a wrong answer.', pts: 1,
        answer: 'If every value is positive, lo stays 0 even though 0 is not in the array; if every value is negative, hi stays 0. Either way the range is wrong.',
        rubric: [[1, 'gives a case (all positive or all negative) where 0 is never replaced']] }
    ],
    checklist: ['Test {5}: range 0.', 'Test {-3, -9}: range 6.', 'Did you check every element, including the first?']
  }
},
'4.8': {
  title: 'Playlist Builder', minutes: 40,
  setup: 'A music app stores a playlist as an ArrayList of song titles. You will build and edit a playlist.',
  steps: [
    { kind: 'run', task: 'Predict the list after each line, then run it and print the list after each step to check.',
      code: 'import java.util.ArrayList;\n\nArrayList<String> p = new ArrayList<String>();\np.add("Intro");\np.add("Rise");\np.add("Outro");\np.add(1, "Drop");\np.set(2, "Climb");\nString gone = p.remove(0);\nSystem.out.println(gone + " " + p + " " + p.size());',
      answer: '"Intro [Drop, Climb, Outro] 3". Steps: [Intro, Rise, Outro] → [Intro, Drop, Rise, Outro] → [Intro, Drop, Climb, Outro] → remove Intro.' },
    { kind: 'fix', task: 'This code should move the last song to the front but throws IndexOutOfBoundsException. Fix it.',
      code: 'ArrayList<String> p = new ArrayList<String>();\np.add("A"); p.add("B"); p.add("C");\nString last = p.remove(p.size());\np.add(0, last);\nSystem.out.println(p);',
      hint: 'What is the index of the last element?',
      answer: 'Use p.remove(p.size() - 1). Output: [C, A, B].' },
    { kind: 'extend', task: 'Write code that swaps the songs at positions i and j using get and set (no remove). Test by swapping the first and last songs.',
      hint: 'Save one title in a temp variable first.',
      answer: 'String t = p.get(i); p.set(i, p.get(j)); p.set(j, t);' }
  ],
  frq: {
    prompt: 'A Playlist class keeps song titles in an ArrayList named songs. Write the method moveUp. If index is greater than 0 and less than songs.size(), it swaps the song at index with the song just before it and returns true. Otherwise it changes nothing and returns false.',
    code: 'public class Playlist\n{\n    private ArrayList<String> songs;\n\n    public Playlist() { songs = new ArrayList<String>(); }\n    public void add(String title) { songs.add(title); }\n\n    /** Moves the song at index one place earlier. Returns true if it moved. */\n    public boolean moveUp(int index)\n    { /* to be implemented */ }\n}',
    parts: [
      { q: 'Write moveUp.', pts: 4,
        answer: 'public boolean moveUp(int index)\n{\n    if (index <= 0 || index >= songs.size()) return false;\n    String t = songs.get(index - 1);\n    songs.set(index - 1, songs.get(index));\n    songs.set(index, t);\n    return true;\n}',
        rubric: [[1, 'returns false without changes when index <= 0 or index >= songs.size()'], [1, 'uses get to read both songs'], [1, 'swaps the songs at index and index - 1 correctly'], [1, 'returns true after moving']] }
    ],
    checklist: ['moveUp(0) should return false.', 'For [A, B, C], moveUp(2) gives [A, C, B].', 'Did you avoid losing a title during the swap?']
  }
},
'4.9': {
  title: 'Spam Filter', minutes: 40,
  setup: 'An inbox is an ArrayList of subject lines. You will traverse it and remove spam without missing any.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'ArrayList<String> inbox = new ArrayList<String>();\ninbox.add("Lunch?"); inbox.add("WIN $$$"); inbox.add("Homework"); inbox.add("WIN now");\nint count = 0;\nfor (String s : inbox)\n{\n    if (s.startsWith("WIN")) count++;\n}\nSystem.out.println(count + " of " + inbox.size());',
      answer: '"2 of 4".' },
    { kind: 'fix', task: 'This loop should remove every subject that starts with "WIN", but with two spam messages in a row one is left behind. Run it with inbox = [WIN a, WIN b, Hi] to see the bug, then fix it.',
      code: 'for (int i = 0; i < inbox.size(); i++)\n{\n    if (inbox.get(i).startsWith("WIN"))\n    {\n        inbox.remove(i);\n    }\n}\nSystem.out.println(inbox);',
      hint: 'After remove(i), which element is now at index i?',
      answer: 'Removing shifts the next message into index i, then i++ skips it (output [WIN b, Hi]). Loop backwards: for (int i = inbox.size() - 1; i >= 0; i--), or i-- after removing. Output: [Hi].' },
    { kind: 'extend', task: 'Instead of deleting spam, move it to a second list named junk, keeping the order of both lists.',
      hint: 'Loop forward and only i++ when you keep the message, so junk stays in order.',
      answer: 'int i = 0; while (i < inbox.size()) { if (inbox.get(i).startsWith("WIN")) junk.add(inbox.remove(i)); else i++; }' }
  ],
  frq: {
    prompt: 'Write the static method removeShort, which removes every String in words whose length is less than min, and returns how many were removed. The remaining words must stay in their original order.',
    code: 'public static int removeShort(ArrayList<String> words, int min)',
    parts: [
      { q: 'Write removeShort.', pts: 5,
        answer: 'public static int removeShort(ArrayList<String> words, int min)\n{\n    int removed = 0;\n    for (int i = words.size() - 1; i >= 0; i--)\n    {\n        if (words.get(i).length() < min)\n        {\n            words.remove(i);\n            removed++;\n        }\n    }\n    return removed;\n}',
        rubric: [[1, 'accesses every element with get and a valid index'], [1, 'checks length() < min'], [1, 'removes matching words without skipping any (backward loop or no i++ after a removal)'], [1, 'counts the removals'], [1, 'returns the count and keeps the order of remaining words']] }
    ],
    checklist: ['Test with ["a", "b", "cat"] and min 2: the list becomes [cat] and the method returns 2.', 'Did you avoid removing inside a for-each loop?']
  }
},
'4.10': {
  title: 'Sorted Guest List', minutes: 45,
  setup: 'An event app keeps a guest list and ticket numbers in ArrayLists. You will write algorithms that keep lists clean and sorted.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'ArrayList<Integer> t = new ArrayList<Integer>();\nt.add(3); t.add(8); t.add(12);\nint x = 9;\nint i = 0;\nwhile (i < t.size() && t.get(i) < x) i++;\nt.add(i, x);\nSystem.out.println(i + " " + t);',
      answer: '"2 [3, 8, 9, 12]".' },
    { kind: 'fix', task: 'Insert x = 20 with the code below. It crashes. Explain why and fix it.',
      code: 'int i = 0;\nwhile (t.get(i) < x && i < t.size()) i++;\nt.add(i, x);',
      hint: 'Which condition must be checked first?',
      answer: 'When i reaches t.size(), t.get(i) runs before the size check and throws. Swap the order: while (i < t.size() && t.get(i) < x). Output: [3, 8, 12, 20].' },
    { kind: 'extend', task: 'Write code that builds a new list with each guest name only once, keeping the first time each name appears. Test with [Ana, Bo, Ana, Cy, Bo].',
      hint: 'For each name, check whether the new list already has it before adding.',
      answer: 'ArrayList<String> u = new ArrayList<String>(); for (String g : guests) { boolean seen = false; for (String h : u) if (h.equals(g)) seen = true; if (!seen) u.add(g); } Result: [Ana, Bo, Cy].' }
  ],
  frq: {
    prompt: 'A GuestList class stores names in alphabetical order in an ArrayList named names. Write addGuest, which adds name in the correct alphabetical position if it is not already in the list and returns true, or returns false and changes nothing if it is already there. Use compareTo to compare Strings: a.compareTo(b) < 0 means a comes before b.',
    code: 'public class GuestList\n{\n    private ArrayList<String> names;   // always in alphabetical order\n\n    /** Adds name in order unless it is already in the list. */\n    public boolean addGuest(String name)\n    { /* to be implemented */ }\n}',
    parts: [
      { q: 'Write addGuest.', pts: 5,
        answer: 'public boolean addGuest(String name)\n{\n    int i = 0;\n    while (i < names.size() && names.get(i).compareTo(name) < 0) i++;\n    if (i < names.size() && names.get(i).equals(name)) return false;\n    names.add(i, name);\n    return true;\n}',
        rubric: [[1, 'traverses the list without going out of bounds'], [1, 'uses compareTo to find the first name not before name'], [1, 'detects a duplicate with equals and returns false without adding'], [1, 'inserts at the correct index with add(i, name)'], [1, 'returns true after adding']] }
    ],
    checklist: ['Adding "Bo" to [Ana, Cy] gives [Ana, Bo, Cy].', 'Adding "Zed" adds at the end.', 'Adding "Ana" again returns false.']
  }
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
