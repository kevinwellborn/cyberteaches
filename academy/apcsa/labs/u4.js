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
},
'4.11': {
  title: 'Seating Chart', minutes: 35,
  setup: 'A classroom has 4 rows of 5 desks. A 2D array of Strings stores the student at each desk (null means empty).',
  steps: [
    { kind: 'run', task: 'Predict the four lines of output, then run it.',
      code: 'String[][] seats = new String[4][5];\nseats[0][0] = "Ana";\nseats[3][4] = "Bo";\nSystem.out.println(seats.length);\nSystem.out.println(seats[0].length);\nSystem.out.println(seats[3][4]);\nSystem.out.println(seats[1][2]);',
      answer: '4, 5, Bo, null.' },
    { kind: 'fix', task: 'This code should put "Cy" in the back-right desk but crashes. Fix it.',
      code: 'String[][] seats = new String[4][5];\nseats[seats.length][seats[0].length] = "Cy";',
      hint: 'The last row and last column are one less than the lengths.',
      answer: 'Use seats[seats.length - 1][seats[0].length - 1] = "Cy"; which is seats[3][4].' },
    { kind: 'extend', task: 'Write code that moves the student at seats[0][0] to seats[2][1] and leaves the old desk empty. Print both desks to check.',
      answer: 'seats[2][1] = seats[0][0]; seats[0][0] = null; prints Ana and null.' }
  ],
  frq: {
    prompt: 'A SeatingChart class stores names in a 2D array named seats. Write the method seatStudent. If row and col are both in bounds and that desk is empty (null), put name there and return true. Otherwise return false and change nothing.',
    code: 'public class SeatingChart\n{\n    private String[][] seats;\n\n    public SeatingChart(int rows, int cols) { seats = new String[rows][cols]; }\n\n    /** Seats name at (row, col) if it is in bounds and empty. */\n    public boolean seatStudent(String name, int row, int col)\n    { /* to be implemented */ }\n}',
    parts: [
      { q: 'Write seatStudent.', pts: 4,
        answer: 'public boolean seatStudent(String name, int row, int col)\n{\n    if (row < 0 || row >= seats.length || col < 0 || col >= seats[0].length) return false;\n    if (seats[row][col] != null) return false;\n    seats[row][col] = name;\n    return true;\n}',
        rubric: [[1, 'checks row against 0 and seats.length'], [1, 'checks col against 0 and seats[0].length'], [1, 'checks that the desk is null before seating'], [1, 'sets the desk and returns true, otherwise returns false']] }
    ],
    checklist: ['Test row = seats.length and col = -1: both should return false.', 'Seating two students in the same desk: the second returns false.']
  }
},
'4.12': {
  title: 'Pixel Image', minutes: 40,
  setup: 'A tiny grayscale image is a 2D int array. Each value is a brightness from 0 (black) to 255 (white).',
  steps: [
    { kind: 'run', task: 'Predict the printed picture, then run it.',
      code: 'int[][] img = { {0, 255, 0}, {255, 255, 255}, {0, 255, 0} };\nfor (int r = 0; r < img.length; r++)\n{\n    for (int c = 0; c < img[0].length; c++)\n    {\n        System.out.print(img[r][c] > 128 ? "#" : ".");\n    }\n    System.out.println();\n}',
      answer: 'A plus sign: .#. / ### / .#.' },
    { kind: 'fix', task: 'This code should make the image darker by halving every pixel, but the image does not change. Fix it.',
      code: 'for (int[] row : img)\n{\n    for (int v : row)\n    {\n        v = v / 2;\n    }\n}\nSystem.out.println(img[1][1]);',
      hint: 'Can a for-each variable change an int in the array?',
      answer: 'v is a copy. Use indexes: for (int r = 0; r < img.length; r++) for (int c = 0; c < img[0].length; c++) img[r][c] = img[r][c] / 2; Output: 127.' },
    { kind: 'extend', task: 'Write code that prints the image flipped left to right (mirror), without changing the array.',
      hint: 'Loop the columns from img[0].length - 1 down to 0.',
      answer: 'Outer loop over rows; inner for (int c = img[0].length - 1; c >= 0; c--) print img[r][c]. The plus sign looks the same; try { {0, 0, 255} } to see the change.' }
  ],
  frq: {
    prompt: 'Write the static method invert, which returns a new 2D array the same size as img where every pixel value v becomes 255 - v. The original array must not change. Then write columnAverage, which returns the average brightness (as a double) of column c.',
    code: 'public static int[][] invert(int[][] img)\npublic static double columnAverage(int[][] img, int c)',
    parts: [
      { q: 'Write invert.', pts: 4,
        answer: 'public static int[][] invert(int[][] img)\n{\n    int[][] out = new int[img.length][img[0].length];\n    for (int r = 0; r < img.length; r++)\n        for (int c = 0; c < img[0].length; c++)\n            out[r][c] = 255 - img[r][c];\n    return out;\n}',
        rubric: [[1, 'creates a new array with img.length rows and img[0].length columns'], [1, 'visits every element with nested loops'], [1, 'stores 255 - img[r][c] in the new array'], [1, 'returns the new array and does not change img']] },
      { q: 'Write columnAverage.', pts: 3,
        answer: 'public static double columnAverage(int[][] img, int c)\n{\n    int sum = 0;\n    for (int r = 0; r < img.length; r++) sum += img[r][c];\n    return (double) sum / img.length;\n}',
        rubric: [[1, 'keeps the column fixed and loops over every row'], [1, 'adds the values'], [1, 'returns the sum divided by the number of rows as a double']] }
    ],
    checklist: ['Does invert({ {0, 255} }) give { {255, 0} }?', 'Did you avoid int division in columnAverage?']
  }
},
'4.13': {
  title: 'Minesweeper Counts', minutes: 45,
  setup: 'In a mine game, a 2D boolean array marks mines (true). Each safe cell shows how many mines touch it up, down, left or right.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'boolean[][] mine = { {false, true, false}, {false, false, false}, {true, false, true} };\nint count = 0;\nfor (boolean[] row : mine)\n    for (boolean m : row)\n        if (m) count++;\nSystem.out.println(count + " mines");',
      answer: '"3 mines".' },
    { kind: 'fix', task: 'This code counts the mines next to cell (r, c) but crashes for cells on the edge. Fix it.',
      code: 'int r = 0, c = 0, n = 0;\nif (mine[r - 1][c]) n++;\nif (mine[r + 1][c]) n++;\nif (mine[r][c - 1]) n++;\nif (mine[r][c + 1]) n++;\nSystem.out.println(n);',
      hint: 'Check that each neighbor is in bounds before reading it, and put that check first.',
      answer: 'Add bounds checks first: if (r > 0 && mine[r - 1][c]), if (r < mine.length - 1 && mine[r + 1][c]), if (c > 0 && mine[r][c - 1]), if (c < mine[0].length - 1 && mine[r][c + 1]). For (0, 0) it prints 1.' },
    { kind: 'extend', task: 'Print the whole board: "*" for a mine, otherwise the number of touching mines.',
      answer: 'Nested loops over r and c; print "*" if mine[r][c], else the neighbor count from Level 2. First row: 1 * 1.' }
  ],
  frq: {
    prompt: 'Write the static method countTouching, which returns the number of mines directly above, below, left or right of cell (r, c). Then write safestRow, which returns the index of the row with the fewest mines (the first one if there is a tie).',
    code: 'public static int countTouching(boolean[][] mine, int r, int c)\npublic static int safestRow(boolean[][] mine)',
    parts: [
      { q: 'Write countTouching.', pts: 4,
        answer: 'public static int countTouching(boolean[][] mine, int r, int c)\n{\n    int n = 0;\n    if (r > 0 && mine[r - 1][c]) n++;\n    if (r < mine.length - 1 && mine[r + 1][c]) n++;\n    if (c > 0 && mine[r][c - 1]) n++;\n    if (c < mine[0].length - 1 && mine[r][c + 1]) n++;\n    return n;\n}',
        rubric: [[1, 'checks all four neighbors'], [1, 'checks row bounds before reading up and down'], [1, 'checks column bounds before reading left and right'], [1, 'returns the count']] },
      { q: 'Write safestRow.', pts: 4,
        answer: 'public static int safestRow(boolean[][] mine)\n{\n    int best = 0, bestCount = Integer.MAX_VALUE;\n    for (int r = 0; r < mine.length; r++)\n    {\n        int n = 0;\n        for (boolean m : mine[r]) if (m) n++;\n        if (n < bestCount) { bestCount = n; best = r; }\n    }\n    return best;\n}',
        rubric: [[1, 'counts the mines in each row, resetting for each row'], [1, 'keeps the smallest count seen'], [1, 'uses < so the first row wins a tie'], [1, 'returns the row index, not the count']] }
    ],
    checklist: ['countTouching on a corner cell does not crash.', 'safestRow returns an index from 0 to mine.length - 1.']
  }
},
'4.14': {
  title: 'Search Race', minutes: 40,
  setup: 'You will compare linear search and binary search by counting how many elements each one checks.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'int[] a = {4, 8, 15, 16, 23, 42};\nint checks = 0, found = -1;\nfor (int i = 0; i < a.length && found == -1; i++)\n{\n    checks++;\n    if (a[i] == 23) found = i;\n}\nSystem.out.println(found + " after " + checks + " checks");',
      answer: '"4 after 5 checks".' },
    { kind: 'fix', task: 'This binary search loops forever when the target is not in the array. Fix it.',
      code: 'int low = 0, high = a.length - 1;\nwhile (low <= high)\n{\n    int mid = (low + high) / 2;\n    if (a[mid] == target) return mid;\n    else if (a[mid] < target) low = mid;\n    else high = mid;\n}\nreturn -1;',
      hint: 'If low and high never cross, the loop never stops.',
      answer: 'Use low = mid + 1 and high = mid - 1 so the range always shrinks.' },
    { kind: 'extend', task: 'Make an array of the even numbers from 0 to 1998 (1,000 elements). Count the checks each search needs to find 1998 and to find 7 (not present). Compare.',
      hint: 'Fill it with a[i] = 2 * i.',
      answer: 'Linear: 1,000 checks for 1998 and 1,000 for 7. Binary: about 10 checks for each.' }
  ],
  frq: {
    prompt: 'A sorted array of student IDs is searched often. Write binarySearchCount, which returns the number of elements checked (the number of times mid is computed) when binary search looks for target, whether or not it is found. Then explain why binary search would give a wrong result if the IDs were not sorted.',
    code: 'public static int binarySearchCount(int[] ids, int target)',
    parts: [
      { q: 'Write binarySearchCount.', pts: 4,
        answer: 'public static int binarySearchCount(int[] ids, int target)\n{\n    int low = 0, high = ids.length - 1, count = 0;\n    while (low <= high)\n    {\n        int mid = (low + high) / 2;\n        count++;\n        if (ids[mid] == target) return count;\n        if (ids[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return count;\n}',
        rubric: [[1, 'starts low at 0 and high at ids.length - 1 and loops while low <= high'], [1, 'computes mid and counts each check'], [1, 'moves low or high past mid correctly'], [1, 'returns the count both when found and when not found']] },
      { q: 'Explain why binary search fails on unsorted data.', pts: 1,
        answer: 'Binary search throws away half the array based on order. If the data is not sorted, the target can be in the half it discarded, so it reports "not found" or the wrong position.',
        rubric: [[1, 'explains that discarding half depends on sorted order']] }
    ],
    checklist: ['For {2, 4, 6} and target 4, the count is 1.', 'For {2, 4, 6} and target 5, the count is 2.']
  }
},
'4.15': {
  title: 'Sorting Showdown', minutes: 45,
  setup: 'You will run selection sort and insertion sort, print the array after each pass, and count the work each one does.',
  steps: [
    { kind: 'run', task: 'Predict the array after each pass, then run it.',
      code: 'int[] a = {29, 10, 14, 37, 13};\nfor (int i = 0; i < a.length - 1; i++)\n{\n    int min = i;\n    for (int j = i + 1; j < a.length; j++)\n        if (a[j] < a[min]) min = j;\n    int t = a[i]; a[i] = a[min]; a[min] = t;\n    System.out.println(java.util.Arrays.toString(a));\n}',
      answer: '[10, 29, 14, 37, 13], [10, 13, 14, 37, 29], [10, 13, 14, 37, 29], [10, 13, 14, 29, 37].' },
    { kind: 'fix', task: 'This insertion sort never moves anything into index 0. Find and fix the bug.',
      code: 'for (int i = 1; i < a.length; i++)\n{\n    int key = a[i];\n    int j = i - 1;\n    while (j > 0 && a[j] > key)\n    {\n        a[j + 1] = a[j];\n        j--;\n    }\n    a[j + 1] = key;\n}',
      hint: 'Which index does the while loop never look at?',
      answer: 'j > 0 stops before checking index 0. Use j >= 0. Sorting {29, 10, 14, 37, 13} then gives {10, 13, 14, 29, 37}.' },
    { kind: 'extend', task: 'Add a counter for comparisons (a[j] < a[min] or a[j] > key) to both sorts. Run both on {1, 2, 3, 4, 5} and on {5, 4, 3, 2, 1}. Which sort does less work on already sorted data?',
      answer: 'Selection sort always makes 10 comparisons for 5 elements. Insertion sort makes 4 on sorted data and 10 on reversed data, so it does less work on sorted data.' }
  ],
  frq: {
    prompt: 'A Leaderboard stores scores in an int array. Write sortDescending, which sorts scores from largest to smallest using selection sort. Then write insertScore, which takes an array already sorted from largest to smallest and returns a new array, one longer, with newScore inserted in the correct position.',
    code: 'public static void sortDescending(int[] scores)\npublic static int[] insertScore(int[] sorted, int newScore)',
    parts: [
      { q: 'Write sortDescending using selection sort.', pts: 4,
        answer: 'public static void sortDescending(int[] scores)\n{\n    for (int i = 0; i < scores.length - 1; i++)\n    {\n        int max = i;\n        for (int j = i + 1; j < scores.length; j++)\n            if (scores[j] > scores[max]) max = j;\n        int t = scores[i]; scores[i] = scores[max]; scores[max] = t;\n    }\n}',
        rubric: [[1, 'outer loop over positions i'], [1, 'inner loop finds the index of the largest remaining value'], [1, 'swaps it into position i with a temporary variable'], [1, 'sorts the whole array from largest to smallest']] },
      { q: 'Write insertScore.', pts: 4,
        answer: 'public static int[] insertScore(int[] sorted, int newScore)\n{\n    int[] out = new int[sorted.length + 1];\n    int i = 0;\n    while (i < sorted.length && sorted[i] >= newScore)\n    {\n        out[i] = sorted[i];\n        i++;\n    }\n    out[i] = newScore;\n    for (int k = i; k < sorted.length; k++) out[k + 1] = sorted[k];\n    return out;\n}',
        rubric: [[1, 'creates an array one longer'], [1, 'copies values that belong before newScore'], [1, 'places newScore at the correct index'], [1, 'copies the remaining values shifted by one and returns the new array']] }
    ],
    checklist: ['sortDescending({3, 9, 1}) gives {9, 3, 1}.', 'insertScore({9, 5, 2}, 6) gives {9, 6, 5, 2}.', 'insertScore({9, 5, 2}, 1) adds 1 at the end.']
  }
},
'4.16': {
  title: 'Recursion Workshop', minutes: 45,
  setup: 'You will trace, fix and write small recursive methods, and watch the call stack by printing as calls go down and come back up.',
  steps: [
    { kind: 'run', task: 'Predict the full output, then run it. Which lines print on the way down, and which on the way back up?',
      code: 'public static int sum(int n)\n{\n    System.out.println("call sum(" + n + ")");\n    if (n == 0) return 0;\n    int result = n + sum(n - 1);\n    System.out.println("sum(" + n + ") returns " + result);\n    return result;\n}\n// in main: System.out.println(sum(3));',
      answer: 'call sum(3), call sum(2), call sum(1), call sum(0), sum(1) returns 1, sum(2) returns 3, sum(3) returns 6, then 6. The "call" lines print going down; the "returns" lines print coming back up.' },
    { kind: 'fix', task: 'This method should count down from n to 1 but crashes with StackOverflowError for countDown(3). Fix it.',
      code: 'public static void countDown(int n)\n{\n    System.out.println(n);\n    countDown(n - 1);\n}',
      hint: 'What stops the recursion?',
      answer: 'There is no base case. Add if (n == 0) return; at the top. Output: 3, 2, 1.' },
    { kind: 'extend', task: 'Write a recursive method isPalindrome(String s) that returns true if s reads the same forwards and backwards. Test with "level", "noon" and "java".',
      hint: 'Base case: length 0 or 1. Otherwise compare the first and last characters, then recurse on the middle.',
      answer: 'if (s.length() <= 1) return true; if (!s.substring(0, 1).equals(s.substring(s.length() - 1))) return false; return isPalindrome(s.substring(1, s.length() - 1)); → true, true, false.' }
  ],
  frq: {
    prompt: 'Write the recursive method countChar, which returns how many times the one-letter String ch appears in s. Do not use a loop. Then explain how your method makes progress toward its base case.',
    code: 'public static int countChar(String s, String ch)',
    parts: [
      { q: 'Write countChar recursively.', pts: 4,
        answer: 'public static int countChar(String s, String ch)\n{\n    if (s.length() == 0) return 0;\n    int first = s.substring(0, 1).equals(ch) ? 1 : 0;\n    return first + countChar(s.substring(1), ch);\n}',
        rubric: [[1, 'has a correct base case for the empty String'], [1, 'compares the first character with ch using equals'], [1, 'calls countChar on the rest of the String'], [1, 'adds the results and returns the total, with no loop']] },
      { q: 'Explain how the method makes progress toward its base case.', pts: 1,
        answer: 'Each call passes s.substring(1), which is one character shorter, so the String eventually becomes empty.',
        rubric: [[1, 'states that each call works on a shorter String until it is empty']] }
    ],
    checklist: ['countChar("banana", "a") returns 3.', 'countChar("", "a") returns 0.', 'Did you avoid using a loop?']
  }
},
'4.17': {
  title: 'Divide and Conquer', minutes: 50,
  setup: 'You will run recursive binary search and merge sort, print what each call does, and compare merge sort with the sorts from Lesson 4.15.',
  steps: [
    { kind: 'run', task: 'Predict which calls are made, then run it.',
      code: 'public static int search(int[] a, int t, int low, int high)\n{\n    System.out.println("search " + low + " to " + high);\n    if (low > high) return -1;\n    int mid = (low + high) / 2;\n    if (a[mid] == t) return mid;\n    if (a[mid] < t) return search(a, t, mid + 1, high);\n    return search(a, t, low, mid - 1);\n}\n// int[] a = {1, 4, 9, 16, 25, 36, 49};\n// System.out.println(search(a, 36, 0, 6));',
      answer: 'search 0 to 6, search 4 to 6, then 5. (mid 3 is 16, too small; mid 5 is 36.)' },
    { kind: 'fix', task: 'This merge step should combine two sorted arrays but drops the leftover elements. Fix it.',
      code: 'public static int[] merge(int[] x, int[] y)\n{\n    int[] out = new int[x.length + y.length];\n    int i = 0, j = 0, k = 0;\n    while (i < x.length && j < y.length)\n    {\n        if (x[i] <= y[j]) { out[k] = x[i]; i++; }\n        else { out[k] = y[j]; j++; }\n        k++;\n    }\n    return out;\n}',
      hint: 'When one array runs out, what happens to the rest of the other?',
      answer: 'Add two loops after the while: while (i < x.length) { out[k] = x[i]; i++; k++; } and the same for y. merge({1, 5}, {2, 3, 9}) then gives {1, 2, 3, 5, 9}, not {1, 2, 3, 5, 0}.' },
    { kind: 'extend', task: 'Write mergeSort(int[] a) that returns a sorted copy: if a.length <= 1 return a; otherwise copy each half into a new array, sort each half recursively, and return merge of the two. Test on {8, 3, 5, 1, 9, 2}.',
      hint: 'The left half is indexes 0 to a.length / 2 - 1; the right half is the rest.',
      answer: 'Split into left (length a.length / 2) and right (the rest), copy elements with loops, return merge(mergeSort(left), mergeSort(right)). Result: {1, 2, 3, 5, 8, 9}.' }
  ],
  frq: {
    prompt: 'A library keeps book IDs in a sorted int array. Write the recursive method findFirst, which returns the index of the first occurrence of target in ids[low] to ids[high], or -1 if it is not there. Use binary search: when you find target, keep searching the left half in case an earlier copy exists. Then explain why this is faster than linear search on a large array.',
    code: 'public static int findFirst(int[] ids, int target, int low, int high)',
    parts: [
      { q: 'Write findFirst recursively.', pts: 5,
        answer: 'public static int findFirst(int[] ids, int target, int low, int high)\n{\n    if (low > high) return -1;\n    int mid = (low + high) / 2;\n    if (ids[mid] < target) return findFirst(ids, target, mid + 1, high);\n    if (ids[mid] > target) return findFirst(ids, target, low, mid - 1);\n    int left = findFirst(ids, target, low, mid - 1);\n    return left == -1 ? mid : left;\n}',
        rubric: [[1, 'base case returns -1 when low > high'], [1, 'computes mid and recurses right when ids[mid] < target'], [1, 'recurses left when ids[mid] > target'], [1, 'on a match, searches the left half for an earlier copy'], [1, 'returns the earliest index found, or mid if none earlier']] },
      { q: 'Explain why this is faster than linear search on a large sorted array.', pts: 1,
        answer: 'Each call cuts the range in half, so a million IDs need about 20 steps instead of up to a million.',
        rubric: [[1, 'explains that halving the range each call needs far fewer checks than checking every element']] }
    ],
    checklist: ['findFirst({2, 4, 4, 4, 7}, 4, 0, 4) returns 1.', 'A missing target returns -1.', 'Does every recursive call shrink the range?']
  }
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
