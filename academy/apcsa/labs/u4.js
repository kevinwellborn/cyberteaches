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
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
