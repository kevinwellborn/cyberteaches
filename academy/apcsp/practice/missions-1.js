// AP CSP Classroom Edition "Code it" practice: Units 1 and 2 (Lessons 1.4, 2.1 to 2.4).
// Each lesson has missions. A mission: t (title), task (HTML instructions), start (starter code), hint, sol (one solution),
// runs = [{in: [input lines], test: Python run after the student's code}]. Tests see _out (everything printed),
// _code (the student's code), the student's variables and procedures, and the helpers _has(*values) and _nums().
// All missions are original CyberTeaches writing.
(function(root){
const CSPC = root.CSPC = root.CSPC || {};
CSPC.PRACTICE = CSPC.PRACTICE || {};
const P = CSPC.PRACTICE;
// Lessons with practice, in course order (CSPC.order comes from ../units.js).
CSPC.practiceIds = () => Object.keys(CSPC.PRACTICE).sort((x, y) => (CSPC.order ? CSPC.order(x) - CSPC.order(y) : 0));

P['1.4'] = { intro: 'Programmers spend a lot of time finding and fixing errors. Each program below has a bug. Run it, read the message, and fix it.', missions: [
  { t: 'Fix the syntax error', task: 'This program should print <code>Hello, world!</code> but Python can\'t even start it. Find the broken rule and fix it.',
    start: 'print("Hello, world!"\n', hint: 'Every opening parenthesis ( needs a closing one ).', sol: 'print("Hello, world!")\n',
    runs: [{in: [], test: 'assert _out.strip() == "Hello, world!", "The output should be exactly: Hello, world!"'}] },
  { t: 'Fix the runtime error', task: 'The program asks for your age and shows how old you will be next year. It crashes when it runs. Fix it so 15 gives 16.',
    start: 'age = input("How old are you? ")\nprint("Next year you will be", age + 1)\n', hint: 'input() always gives text. Turn it into a number with int(...).',
    sol: 'age = int(input("How old are you? "))\nprint("Next year you will be", age + 1)\n',
    runs: [{in: ['15'], test: 'assert _has(16), "With 15 the program should show 16."'}, {in: ['9'], test: 'assert _has(10), "With 9 the program should show 10."'}] },
  { t: 'Fix the logic error', task: 'This program finds the average of three numbers. It runs, but the answer is wrong: 3, 6 and 9 should give 6. Fix the math.',
    start: 'a = int(input("First number: "))\nb = int(input("Second number: "))\nc = int(input("Third number: "))\naverage = a + b + c / 3\nprint("Average:", average)\n',
    hint: 'Division happens before addition. Use parentheses so the sum is found first.', sol: 'a = int(input("First number: "))\nb = int(input("Second number: "))\nc = int(input("Third number: "))\naverage = (a + b + c) / 3\nprint("Average:", average)\n',
    runs: [{in: ['3', '6', '9'], test: 'assert 6 in _nums()[3:], "3, 6 and 9 should give an average of 6."'}, {in: ['10', '20', '60'], test: 'assert 30 in _nums()[3:], "10, 20 and 60 should give 30."'}] },
  { t: 'Test the edges', task: 'is_teen(age) should return True for ages 13 to 19 (including 13 and 19) and False for everything else. Test it with the edge cases 12, 13, 19 and 20, then fix the bug.',
    start: 'def is_teen(age):\n    return age > 13 and age < 19\n\nprint(is_teen(12), is_teen(13), is_teen(19), is_teen(20))\n',
    hint: 'Use >= and <= so that 13 and 19 count.', sol: 'def is_teen(age):\n    return age >= 13 and age <= 19\n\nprint(is_teen(12), is_teen(13), is_teen(19), is_teen(20))\n',
    runs: [{in: [], test: 'assert is_teen(13) and is_teen(19) and is_teen(15), "13, 15 and 19 should be True."\nassert not is_teen(12) and not is_teen(20), "12 and 20 should be False."'}] }
]};

P['2.1'] = { intro: 'Computers store every number as bits: 0s and 1s. Write programs that count with bits and convert between binary and decimal.', missions: [
  { t: 'Place values', task: 'The binary number <code>1011</code> has place values 8, 4, 2 and 1. Store its decimal value in a variable named <code>value</code> by adding up the places that have a 1, and print it.',
    start: '# 1011 in binary: 1 eight, 0 fours, 1 two, 1 one\nvalue = 0\nprint(value)\n', hint: 'value = 1*8 + 0*4 + 1*2 + 1*1', sol: 'value = 1*8 + 0*4 + 1*2 + 1*1\nprint(value)\n',
    runs: [{in: [], test: 'assert value == 11, "1011 in binary is 11."\nassert _has(11), "Print the value."'}] },
  { t: 'How many values?', task: 'With n bits you can store 2 to the power n different values. Ask the user for a number of bits and print how many values they can store. (8 bits: 256.)',
    start: 'bits = int(input("How many bits? "))\n', hint: 'In Python, 2 ** bits means 2 to the power bits.', sol: 'bits = int(input("How many bits? "))\nprint(2 ** bits)\n',
    runs: [{in: ['8'], test: 'assert _has(256), "8 bits store 256 values."'}, {in: ['4'], test: 'assert _has(16), "4 bits store 16 values."'}, {in: ['16'], test: 'assert _has(65536), "16 bits store 65536 values."'}] },
  { t: 'Binary to decimal', task: 'Write a procedure <code>to_decimal(bits)</code> that takes text like <code>"1011"</code> and returns its decimal value. Go through the digits one at a time: double the total, then add the digit. (Try it without Python\'s int(text, 2).)',
    start: 'def to_decimal(bits):\n    total = 0\n    for digit in bits:\n        # double the total, then add this digit\n        pass\n    return total\n\nprint(to_decimal("1011"))\n',
    hint: 'Inside the loop: total = total * 2 + int(digit)', sol: 'def to_decimal(bits):\n    total = 0\n    for digit in bits:\n        total = total * 2 + int(digit)\n    return total\n\nprint(to_decimal("1011"))\n',
    runs: [{in: [], test: 'assert to_decimal("1011") == 11, "to_decimal(\'1011\') should be 11."\nassert to_decimal("11111111") == 255, "to_decimal(\'11111111\') should be 255."\nassert to_decimal("0") == 0 and to_decimal("100000") == 32, "Check 0 and 100000 (32)."'}] },
  { t: 'Decimal to binary', task: 'Write <code>to_binary(n)</code> that returns the binary text for a whole number. Divide by 2 again and again: each remainder (n % 2) is the next bit from the right. to_binary(11) is "1011" and to_binary(0) is "0".',
    start: 'def to_binary(n):\n    if n == 0:\n        return "0"\n    bits = ""\n    while n > 0:\n        # put the remainder in front of bits, then divide n by 2\n        n = 0\n    return bits\n\nprint(to_binary(11))\n',
    hint: 'bits = str(n % 2) + bits, then n = n // 2', sol: 'def to_binary(n):\n    if n == 0:\n        return "0"\n    bits = ""\n    while n > 0:\n        bits = str(n % 2) + bits\n        n = n // 2\n    return bits\n\nprint(to_binary(11))\n',
    runs: [{in: [], test: 'assert to_binary(11) == "1011", "to_binary(11) should be \'1011\'."\nassert to_binary(255) == "11111111" and to_binary(0) == "0" and to_binary(6) == "110", "Check 255, 0 and 6."'}] },
  { t: 'Overflow alarm', task: 'An 8-bit number can only hold 0 to 255. Ask for a number and print <code>fits</code> if it fits in 8 bits or <code>overflow</code> if it is too big.',
    start: 'n = int(input("Number: "))\n', hint: 'if n <= 255: print("fits") else: print("overflow")', sol: 'n = int(input("Number: "))\nif n <= 255:\n    print("fits")\nelse:\n    print("overflow")\n',
    runs: [{in: ['255'], test: 'assert "fits" in _out and "overflow" not in _out, "255 fits in 8 bits."'}, {in: ['256'], test: 'assert "overflow" in _out, "256 does not fit in 8 bits."'}, {in: ['7'], test: 'assert "fits" in _out, "7 fits."'}] }
]};

P['2.2'] = { intro: 'Compression makes data smaller. Build a real lossless compressor called run-length encoding, and prove it gets the data back exactly.', missions: [
  { t: 'How much did we save?', task: 'Ask for the original file size and the compressed size (in KB) and print the percent saved. 1000 KB compressed to 250 KB saves 75 percent.',
    start: 'original = int(input("Original size: "))\ncompressed = int(input("Compressed size: "))\n', hint: 'saved = (original - compressed) / original * 100',
    sol: 'original = int(input("Original size: "))\ncompressed = int(input("Compressed size: "))\nsaved = (original - compressed) / original * 100\nprint(saved, "percent saved")\n',
    runs: [{in: ['1000', '250'], test: 'assert 75 in _nums()[2:], "1000 to 250 saves 75 percent."'}, {in: ['500', '400'], test: 'assert 20 in _nums()[2:], "500 to 400 saves 20 percent."'}] },
  { t: 'Count the first run', task: 'In <code>"AAAABBBCCD"</code> the first letter repeats 4 times. Write a loop that counts how many times the first letter repeats at the start of <code>text</code> and print the count.',
    start: 'text = "AAAABBBCCD"\ncount = 0\n', hint: 'Loop over text. While each letter equals text[0], add 1; stop (break) at the first different letter.',
    sol: 'text = "AAAABBBCCD"\ncount = 0\nfor letter in text:\n    if letter == text[0]:\n        count = count + 1\n    else:\n        break\nprint(count)\n',
    runs: [{in: [], test: 'assert count == 4, "The first run in AAAABBBCCD is 4 letters long."'}] },
  { t: 'Compress it', task: 'Write <code>compress(text)</code> that returns the run-length code: each run as its count and its letter. <code>compress("AAAABBBCCD")</code> returns <code>"4A3B2C1D"</code>.',
    start: 'def compress(text):\n    result = ""\n    count = 1\n    for i in range(1, len(text) + 1):\n        # if this letter is the same as the one before, add 1 to count\n        # otherwise, add count and the previous letter to result and start count at 1\n        pass\n    return result\n\nprint(compress("AAAABBBCCD"))\n',
    hint: 'if i < len(text) and text[i] == text[i - 1]: count = count + 1, else: result = result + str(count) + text[i - 1] and count = 1',
    sol: 'def compress(text):\n    result = ""\n    count = 1\n    for i in range(1, len(text) + 1):\n        if i < len(text) and text[i] == text[i - 1]:\n            count = count + 1\n        else:\n            result = result + str(count) + text[i - 1]\n            count = 1\n    return result\n\nprint(compress("AAAABBBCCD"))\n',
    runs: [{in: [], test: 'assert compress("AAAABBBCCD") == "4A3B2C1D", "compress(\'AAAABBBCCD\') should be \'4A3B2C1D\'."\nassert compress("WWWWWWB") == "6W1B" and compress("XYZ") == "1X1Y1Z", "Check WWWWWWB and XYZ."'}] },
  { t: 'Expand it back', task: 'Write <code>expand(code)</code> that undoes compression: <code>expand("4A3B2C1D")</code> returns <code>"AAAABBBCCD"</code>. (Each count is one digit.) Lossless means nothing is lost: expand(compress(text)) gives back the exact text.',
    start: 'def expand(code):\n    result = ""\n    for i in range(0, len(code), 2):\n        # code[i] is the count, code[i + 1] is the letter\n        pass\n    return result\n\nprint(expand("4A3B2C1D"))\n',
    hint: 'result = result + code[i + 1] * int(code[i])', sol: 'def expand(code):\n    result = ""\n    for i in range(0, len(code), 2):\n        result = result + code[i + 1] * int(code[i])\n    return result\n\nprint(expand("4A3B2C1D"))\n',
    runs: [{in: [], test: 'assert expand("4A3B2C1D") == "AAAABBBCCD", "expand(\'4A3B2C1D\') should be \'AAAABBBCCD\'."\nassert expand("6W1B") == "WWWWWWB" and expand("1X1Y1Z") == "XYZ", "Check 6W1B and 1X1Y1Z."'}] }
]};

P['2.3'] = { intro: 'A week of weather readings. Write programs that turn the raw numbers into information.', missions: [
  { t: 'Average temperature', task: 'Print the average of the temperatures in the list.',
    start: 'temps = [68, 75, 81, 79, 88, 92, 71]\n', hint: 'sum(temps) / len(temps), or add them up in a loop', sol: 'temps = [68, 75, 81, 79, 88, 92, 71]\nprint(sum(temps) / len(temps))\n',
    runs: [{in: [], test: 'assert any(abs(n - 79.142857) < 0.01 for n in _nums()), "The average is about 79.14."'}] },
  { t: 'Hot days', task: 'Count how many days were <b>above 80</b> degrees and print the count.',
    start: 'temps = [68, 75, 81, 79, 88, 92, 71]\nhot = 0\n', hint: 'for t in temps: if t > 80: hot = hot + 1', sol: 'temps = [68, 75, 81, 79, 88, 92, 71]\nhot = 0\nfor t in temps:\n    if t > 80:\n        hot = hot + 1\nprint(hot)\n',
    runs: [{in: [], test: 'assert hot == 3, "3 days were above 80."\nassert _has(3), "Print the count."'}] },
  { t: 'The hottest day', task: 'The list <code>days</code> has the day names in the same order. Print the <b>name</b> of the hottest day.',
    start: 'days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]\ntemps = [68, 75, 81, 79, 88, 92, 71]\n', hint: 'Find the position of the biggest temperature (temps.index(max(temps))), then use the same position in days.',
    sol: 'days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]\ntemps = [68, 75, 81, 79, 88, 92, 71]\nprint(days[temps.index(max(temps))])\n',
    runs: [{in: [], test: 'assert "Sat" in _out, "The hottest day is Sat (92)."'}] },
  { t: 'Clean the data', task: 'A broken sensor recorded <code>-999</code> when it missed a reading. Print the average of only the real readings (skip every -999).',
    start: 'temps = [68, -999, 81, 79, -999, 92, 71]\n', hint: 'Add up and count only the values that are not -999, then divide.',
    sol: 'temps = [68, -999, 81, 79, -999, 92, 71]\ntotal = 0\ncount = 0\nfor t in temps:\n    if t != -999:\n        total = total + t\n        count = count + 1\nprint(total / count)\n',
    runs: [{in: [], test: 'assert any(abs(n - 78.2) < 0.01 for n in _nums()), "The average of the real readings is 78.2."'}] }
]};

P['2.4'] = { intro: 'Programs help people process data quickly. Write tools that count, search, tally and sort.', missions: [
  { t: 'Word counter', task: 'Ask the user for a sentence and print how many words it has.',
    start: 'sentence = input("Type a sentence: ")\n', hint: 'sentence.split() makes a list of the words. len() counts them.', sol: 'sentence = input("Type a sentence: ")\nprint(len(sentence.split()))\n',
    runs: [{in: ['I love learning to code'], test: 'assert 5 in _nums(), "That sentence has 5 words."'}, {in: ['Hello there'], test: 'assert 2 in _nums(), "That sentence has 2 words."'}] },
  { t: 'Roster search', task: 'Ask for a name. Print <code>Found</code> if it is in the class list, otherwise <code>Not found</code>. It should not matter if the user types capital letters.',
    start: 'roster = ["maya", "leo", "aisha", "carlos", "jin"]\nname = input("Name: ")\n', hint: 'name.lower() in roster', sol: 'roster = ["maya", "leo", "aisha", "carlos", "jin"]\nname = input("Name: ")\nif name.lower() in roster:\n    print("Found")\nelse:\n    print("Not found")\n',
    runs: [{in: ['Aisha'], test: 'assert "Found" in _out and "Not found" not in _out, "Aisha is in the roster."'}, {in: ['bob'], test: 'assert "Not found" in _out, "bob is not in the roster."'}] },
  { t: 'Survey tally', task: 'Students voted for their favorite lunch. Print how many votes <b>pizza</b>, <b>tacos</b> and <b>salad</b> each got, like <code>pizza 4</code>.',
    start: 'votes = ["pizza", "tacos", "pizza", "salad", "tacos", "pizza", "tacos", "pizza", "salad", "tacos", "tacos"]\n', hint: 'votes.count("pizza") counts one choice. Or loop over ["pizza", "tacos", "salad"].',
    sol: 'votes = ["pizza", "tacos", "pizza", "salad", "tacos", "pizza", "tacos", "pizza", "salad", "tacos", "tacos"]\nfor food in ["pizza", "tacos", "salad"]:\n    print(food, votes.count(food))\n',
    runs: [{in: [], test: 'import re\nfor f, n in [("pizza", 4), ("tacos", 5), ("salad", 2)]:\n    assert re.search(f + r"\\D*" + str(n) + r"\\b", _out), f + " should have " + str(n) + " votes."'}] },
  { t: 'Top three', task: 'Print the <b>three highest</b> scores, from highest to lowest.',
    start: 'scores = [72, 95, 88, 61, 99, 84, 90]\n', hint: 'sorted(scores, reverse=True) sorts from high to low. Take the first three with [0:3].', sol: 'scores = [72, 95, 88, 61, 99, 84, 90]\ntop = sorted(scores, reverse=True)[0:3]\nprint(top)\n',
    runs: [{in: [], test: 'n = [int(x) for x in _nums()]\nassert n[:3] == [99, 95, 90], "The top three are 99, 95, 90, in that order."'}] }
]};
})(typeof window !== 'undefined' ? window : globalThis);
