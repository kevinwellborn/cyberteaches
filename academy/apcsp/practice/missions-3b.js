// AP CSP Classroom Edition "Code it" practice: Unit 3, Lessons 3.9 to 3.17. Format: see missions-1.js.
(function(root){
const CSPC = root.CSPC = root.CSPC || {};
CSPC.PRACTICE = CSPC.PRACTICE || {};
const P = CSPC.PRACTICE;

P['3.9'] = { intro: 'An algorithm is a step-by-step plan. Design your own algorithms with sequencing, selection and iteration.', missions: [
  { t: 'Find the biggest', task: 'Write <code>biggest(nums)</code> that returns the largest number in a list, without using max(). Start with the first number and compare each one.',
    start: 'def biggest(nums):\n    best = nums[0]\n    # look at each number; keep the bigger one\n    return best\n', hint: 'for n in nums: if n > best: best = n',
    sol: 'def biggest(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best\n',
    runs: [{in: [], test: 'assert biggest([3, 8, 2]) == 8 and biggest([-5, -2, -9]) == -2 and biggest([7]) == 7, "biggest should return the largest number."\nassert "max(" not in _code, "Don\'t use max()."'}] },
  { t: 'Count the vowels', task: 'Write <code>vowels(word)</code> that returns how many vowels (a, e, i, o, u) a word has. Capital letters count too.',
    start: 'def vowels(word):\n    count = 0\n    return count\n', hint: 'for letter in word.lower(): if letter in "aeiou": count = count + 1',
    sol: 'def vowels(word):\n    count = 0\n    for letter in word.lower():\n        if letter in "aeiou":\n            count = count + 1\n    return count\n',
    runs: [{in: [], test: 'assert vowels("banana") == 3 and vowels("AEIOU") == 5 and vowels("rhythm") == 0 and vowels("Computer") == 3, "Check your vowel count."'}] },
  { t: 'In order?', task: 'Write <code>is_sorted(nums)</code> that returns True if every number is less than or equal to the next one.',
    start: 'def is_sorted(nums):\n    return True\n', hint: 'for i in range(len(nums) - 1): if nums[i] > nums[i + 1]: return False. After the loop, return True.',
    sol: 'def is_sorted(nums):\n    for i in range(len(nums) - 1):\n        if nums[i] > nums[i + 1]:\n            return False\n    return True\n',
    runs: [{in: [], test: 'assert is_sorted([1, 2, 2, 5]) and is_sorted([]) and is_sorted([4]), "These are sorted."\nassert not is_sorted([1, 3, 2]) and not is_sorted([5, 1]), "These are not sorted."'}] },
  { t: 'FizzBuzz', task: 'Print the numbers 1 to 15, but print <code>Fizz</code> for multiples of 3, <code>Buzz</code> for multiples of 5 and <code>FizzBuzz</code> for multiples of both.',
    start: 'for n in range(1, 16):\n    print(n)\n', hint: 'Check n % 15 == 0 first, then n % 3 == 0, then n % 5 == 0, else print n.',
    sol: 'for n in range(1, 16):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)\n',
    runs: [{in: [], test: 'want = ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]\nassert _out.split() == want, "Expected: " + " ".join(want)'}] }
]};

P['3.10'] = { intro: 'Traverse a list with a loop to add, filter, change and search its items.', ap: 'FOR EACH item IN list\n{\n  total ← total + item\n}', missions: [
  { t: 'Total and average', task: 'Use a loop (FOR EACH) to add up the steps for the week. Print the total and the average.',
    start: 'steps = [4200, 8100, 6500, 10200, 7300, 12000, 5100]\ntotal = 0\n', hint: 'for s in steps: total = total + s. Average = total / len(steps)', sol: 'steps = [4200, 8100, 6500, 10200, 7300, 12000, 5100]\ntotal = 0\nfor s in steps:\n    total = total + s\nprint(total)\nprint(total / len(steps))\n',
    runs: [{in: [], test: 'assert total == 53400, "The total is 53400."\nassert _has(53400) and any(abs(n - 7628.57) < 0.01 for n in _nums()), "Print the total and the average (about 7628.57)."\nassert "for" in _code, "Use a loop."'}] },
  { t: 'Double them', task: 'Make a new list <code>doubled</code> with every price times 2, and print it.',
    start: 'prices = [3, 5, 10, 12]\ndoubled = []\n', hint: 'for p in prices: doubled.append(p * 2)', sol: 'prices = [3, 5, 10, 12]\ndoubled = []\nfor p in prices:\n    doubled.append(p * 2)\nprint(doubled)\n',
    runs: [{in: [], test: 'assert doubled == [6, 10, 20, 24], "doubled should be [6, 10, 20, 24]."'}] },
  { t: 'Filter', task: 'Write <code>positives(nums)</code> that returns a new list with only the numbers greater than 0.',
    start: 'def positives(nums):\n    result = []\n    return result\n', hint: 'for n in nums: if n > 0: result.append(n)', sol: 'def positives(nums):\n    result = []\n    for n in nums:\n        if n > 0:\n            result.append(n)\n    return result\n',
    runs: [{in: [], test: 'assert positives([3, -1, 0, 7, -8]) == [3, 7] and positives([-1]) == [] and positives([]) == [], "positives([3, -1, 0, 7, -8]) should be [3, 7]."'}] },
  { t: 'Linear search', task: 'Write <code>find(items, target)</code> that returns the position (0, 1, 2...) of target in the list, or -1 if it isn\'t there. Don\'t use .index().',
    start: 'def find(items, target):\n    return -1\n', hint: 'for i in range(len(items)): if items[i] == target: return i. After the loop, return -1.', sol: 'def find(items, target):\n    for i in range(len(items)):\n        if items[i] == target:\n            return i\n    return -1\n',
    runs: [{in: [], test: 'assert find(["a", "b", "c"], "c") == 2 and find(["a", "b"], "a") == 0 and find([5, 6], 9) == -1, "find should return the position or -1."\nassert ".index(" not in _code, "Don\'t use .index()."'}] },
  { t: 'Shopping cart', task: 'Two lists go together: <code>prices[i]</code> is the price and <code>qty[i]</code> is how many of item i. Print the cart total.',
    start: 'prices = [2.50, 4.00, 1.25]\nqty = [2, 1, 4]\n', hint: 'for i in range(len(prices)): total = total + prices[i] * qty[i]', sol: 'prices = [2.50, 4.00, 1.25]\nqty = [2, 1, 4]\ntotal = 0\nfor i in range(len(prices)):\n    total = total + prices[i] * qty[i]\nprint(total)\n',
    runs: [{in: [], test: 'assert 14 in _nums(), "The total is 14.00."'}] }
]};

P['3.11'] = { intro: 'Binary search finds an item in a sorted list by checking the middle and throwing away half each time.', missions: [
  { t: 'Count the checks', task: 'Write <code>linear_steps(items, target)</code> that searches from the start and returns how many items it checked before finding target (finding the first item is 1 check).',
    start: 'def linear_steps(items, target):\n    steps = 0\n    return steps\n', hint: 'for x in items: steps = steps + 1, and if x == target: return steps', sol: 'def linear_steps(items, target):\n    steps = 0\n    for x in items:\n        steps = steps + 1\n        if x == target:\n            return steps\n    return steps\n',
    runs: [{in: [], test: 'nums = list(range(1, 1001))\nassert linear_steps(nums, 1) == 1 and linear_steps(nums, 500) == 500 and linear_steps(nums, 1000) == 1000, "Finding 1000 in 1 to 1000 takes 1000 checks."'}] },
  { t: 'Binary search', task: 'Write <code>binary_search(items, target)</code> for a sorted list. Return the position of target, or -1. Keep a low and a high position, check the middle, and move low or high.',
    start: 'def binary_search(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        # if items[mid] is the target, return mid\n        # if it is too small, move low; if too big, move high\n        low = high + 1\n    return -1\n',
    hint: 'if items[mid] == target: return mid / elif items[mid] < target: low = mid + 1 / else: high = mid - 1',
    sol: 'def binary_search(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n',
    runs: [{in: [], test: 'a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nfor i, x in enumerate(a):\n    assert binary_search(a, x) == i, "binary_search should find " + str(x) + " at position " + str(i)\nassert binary_search(a, 7) == -1 and binary_search([], 3) == -1, "Return -1 when the target is missing."'}] },
  { t: 'How fast is it?', task: 'Change your binary search into <code>binary_steps(items, target)</code> that returns how many middles it checked. In a list of 1 to 1000, any number takes 10 checks or fewer. Print the steps to find 999.',
    start: 'def binary_steps(items, target):\n    low = 0\n    high = len(items) - 1\n    steps = 0\n    while low <= high:\n        mid = (low + high) // 2\n        steps = steps + 1\n        # same as binary search, but return steps when found\n        low = high + 1\n    return steps\n\nprint(binary_steps(list(range(1, 1001)), 999))\n',
    hint: 'if items[mid] == target: return steps / elif items[mid] < target: low = mid + 1 / else: high = mid - 1',
    sol: 'def binary_steps(items, target):\n    low = 0\n    high = len(items) - 1\n    steps = 0\n    while low <= high:\n        mid = (low + high) // 2\n        steps = steps + 1\n        if items[mid] == target:\n            return steps\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return steps\n\nprint(binary_steps(list(range(1, 1001)), 999))\n',
    runs: [{in: [], test: 'nums = list(range(1, 1001))\nassert binary_steps(nums, 500) == 1, "500 is the first middle: 1 check."\nassert binary_steps(nums, 250) == 2, "250 is the second middle: 2 checks."\nassert all(1 <= binary_steps(nums, t) <= 10 for t in (1, 250, 999, 1000, 777)), "Every number should take 10 checks or fewer."'}] }
]};

P['3.12'] = { intro: 'A procedure is a named group of code. Call procedures, pass them arguments and use what they return.', missions: [
  { t: 'Built-in procedures', task: 'Call Python\'s built-in procedures on the list: print its length, the highest value, the lowest value, and the sum.',
    start: 'heights = [152, 167, 149, 171, 160]\n', hint: 'len(heights), max(heights), min(heights), sum(heights)', sol: 'heights = [152, 167, 149, 171, 160]\nprint(len(heights))\nprint(max(heights))\nprint(min(heights))\nprint(sum(heights))\n',
    runs: [{in: [], test: 'assert _has(5, 171, 149, 799), "Print 5, 171, 149 and 799."'}] },
  { t: 'Call it three times', task: 'The procedure <code>cheer(name)</code> is written for you. Call it three times with three different names.',
    start: 'def cheer(name):\n    print("Go, " + name + "!")\n\n', hint: 'cheer("Ava") on its own line, then two more.', sol: 'def cheer(name):\n    print("Go, " + name + "!")\n\ncheer("Ava")\ncheer("Ben")\ncheer("Cy")\n',
    runs: [{in: [], test: 'lines = [l for l in _out.splitlines() if l.startswith("Go, ")]\nassert len(lines) >= 3 and len(set(lines)) >= 3, "Call cheer with three different names."'}] },
  { t: 'Use the return value', task: '<code>area(w, h)</code> returns the area of a room. Call it for a 12 by 10 bedroom and a 15 by 20 living room, and print the total area of both (420).',
    start: 'def area(w, h):\n    return w * h\n\n', hint: 'total = area(12, 10) + area(15, 20)', sol: 'def area(w, h):\n    return w * h\n\ntotal = area(12, 10) + area(15, 20)\nprint(total)\n',
    runs: [{in: [], test: 'import re\nassert _has(420), "The total is 420."\nassert len(re.findall(r"area\\s*\\(", _code)) >= 3, "Call area for each room."'}] },
  { t: 'Calls inside calls', task: 'Use the two procedures to print <code>add_one(double(5))</code> (11) and <code>double(add_one(5))</code> (12). Predict before you run!',
    start: 'def double(n):\n    return n * 2\n\ndef add_one(n):\n    return n + 1\n\n', hint: 'print(add_one(double(5))) and print(double(add_one(5)))', sol: 'def double(n):\n    return n * 2\n\ndef add_one(n):\n    return n + 1\n\nprint(add_one(double(5)))\nprint(double(add_one(5)))\n',
    runs: [{in: [], test: 'assert [int(x) for x in _nums()][-2:] == [11, 12], "Print 11, then 12."'}] }
]};

P['3.13'] = { intro: 'Write your own procedures with parameters and return values. This is exactly what the Create task asks for.', ap: 'PROCEDURE area(width, height)\n{\n  RETURN(width * height)\n}', missions: [
  { t: 'Rectangle area procedure', task: 'Write <code>rectangle_area(width, height)</code> that <b>returns</b> the area. Then print rectangle_area(7, 5).',
    start: 'def rectangle_area(width, height):\n    pass\n', hint: 'return width * height', sol: 'def rectangle_area(width, height):\n    return width * height\n\nprint(rectangle_area(7, 5))\n',
    runs: [{in: [], test: 'assert rectangle_area(7, 5) == 35 and rectangle_area(3, 4) == 12 and rectangle_area(0, 9) == 0, "rectangle_area should return width * height."\nassert _has(35), "Print rectangle_area(7, 5)."'}] },
  { t: 'Average procedure', task: 'Write <code>average(nums)</code> that returns the average of a list. If the list is empty, return 0.',
    start: 'def average(nums):\n    pass\n', hint: 'if len(nums) == 0: return 0, else return sum(nums) / len(nums)', sol: 'def average(nums):\n    if len(nums) == 0:\n        return 0\n    return sum(nums) / len(nums)\n',
    runs: [{in: [], test: 'assert average([90, 80, 70]) == 80 and average([5]) == 5 and average([]) == 0, "Check average([90, 80, 70]) = 80 and average([]) = 0."'}] },
  { t: 'Count above a limit', task: 'Write <code>count_above(nums, limit)</code> that returns how many numbers are greater than limit. The parameter limit lets one procedure answer many questions.',
    start: 'def count_above(nums, limit):\n    pass\n', hint: 'count = 0, loop, if n > limit: count = count + 1, return count', sol: 'def count_above(nums, limit):\n    count = 0\n    for n in nums:\n        if n > limit:\n            count = count + 1\n    return count\n',
    runs: [{in: [], test: 'd = [55, 90, 72, 100, 64]\nassert count_above(d, 70) == 3 and count_above(d, 95) == 1 and count_above(d, 100) == 0 and count_above([], 5) == 0, "count_above([55, 90, 72, 100, 64], 70) should be 3."'}] },
  { t: 'Tip calculator', task: 'Write <code>tip(bill, percent)</code> that returns the tip, rounded to 2 decimals. Then ask the user for a bill and print the tip for 15, 18 and 20 percent by calling your procedure three times.',
    start: 'def tip(bill, percent):\n    pass\n', hint: 'return round(bill * percent / 100, 2). Then call tip(bill, 15), tip(bill, 18), tip(bill, 20).',
    sol: 'def tip(bill, percent):\n    return round(bill * percent / 100, 2)\n\nbill = float(input("Bill: "))\nfor p in [15, 18, 20]:\n    print(p, "percent:", tip(bill, p))\n',
    runs: [{in: ['50'], test: 'assert tip(50, 20) == 10 and tip(80, 15) == 12 and tip(10, 18) == 1.8, "tip(50, 20) should be 10."\nassert _has(7.5, 9.0, 10.0), "For a 50 dollar bill print 7.5, 9.0 and 10.0."'}] }
]};

P['3.14'] = { intro: 'Libraries are collections of procedures other people wrote. Import them and use them.', missions: [
  { t: 'Square root', task: 'Import the <code>math</code> library. Ask for a number and print its square root, rounded to 2 decimals.',
    start: 'import math\n', hint: 'math.sqrt(n)', sol: 'import math\nn = float(input("Number: "))\nprint(round(math.sqrt(n), 2))\n',
    runs: [{in: ['144'], test: 'assert _nums()[-1] == 12, "The square root of 144 is 12."'}, {in: ['2'], test: 'assert _nums()[-1] == 1.41, "The square root of 2 is about 1.41."\nassert "math" in _code, "Use the math library."'}] },
  { t: 'Pi from the library', task: 'Use <code>math.pi</code> to print the distance around (circumference) a circle with the radius the user types: 2 × π × r, rounded to 2 decimals.',
    start: 'import math\nr = float(input("Radius: "))\n', hint: 'round(2 * math.pi * r, 2)', sol: 'import math\nr = float(input("Radius: "))\nprint(round(2 * math.pi * r, 2))\n',
    runs: [{in: ['10'], test: 'assert _nums()[-1] == 62.83, "A radius of 10 gives 62.83."\nassert "math.pi" in _code, "Use math.pi."'}] },
  { t: 'Joke machine', task: 'Import <code>random</code> and print one random joke from the list with random.choice.',
    start: 'import random\njokes = ["Why do programmers mix up Halloween and Christmas? Oct 31 = Dec 25.", "There are 10 kinds of people: those who know binary and those who don\'t.", "Why did the computer go to the doctor? It had a virus."]\n',
    hint: 'print(random.choice(jokes))', sol: 'import random\njokes = ["Why do programmers mix up Halloween and Christmas? Oct 31 = Dec 25.", "There are 10 kinds of people: those who know binary and those who don\'t.", "Why did the computer go to the doctor? It had a virus."]\nprint(random.choice(jokes))\n',
    runs: [{in: [], test: 'assert any(j in _out for j in jokes), "Print one of the jokes."\nassert "random.choice" in _code, "Use random.choice."'}] },
  { t: 'Statistics', task: 'Import the <code>statistics</code> library and print the mean and the median of the quiz scores.',
    start: 'import statistics\nscores = [7, 9, 10, 6, 8, 10, 9]\n', hint: 'statistics.mean(scores) and statistics.median(scores)', sol: 'import statistics\nscores = [7, 9, 10, 6, 8, 10, 9]\nprint(statistics.mean(scores))\nprint(statistics.median(scores))\n',
    runs: [{in: [], test: 'assert any(abs(n - 8.428571) < 0.001 for n in _nums()) and 9 in _nums(), "The mean is about 8.43 and the median is 9."'}] }
]};

P['3.15'] = { intro: 'Random numbers make programs unpredictable: games, quizzes, simulations. Every run can be different.', ap: 'roll ← RANDOM(1, 6)', missions: [
  { t: 'Roll a die', task: 'Use <code>random.randint</code> to roll a 6-sided die (1 to 6). Store it in <code>roll</code> and print it.',
    start: 'import random\n', hint: 'roll = random.randint(1, 6)', sol: 'import random\nroll = random.randint(1, 6)\nprint(roll)\n',
    runs: [{in: [], test: 'assert 1 <= roll <= 6, "roll should be 1 to 6."\nassert "randint" in _code, "Use random.randint."'}, {in: [], test: 'assert 1 <= roll <= 6'}, {in: [], test: 'assert 1 <= roll <= 6'}] },
  { t: 'Two dice', task: 'Roll two dice and print the total in a variable named <code>total</code>. It must be between 2 and 12.',
    start: 'import random\n', hint: 'total = random.randint(1, 6) + random.randint(1, 6)', sol: 'import random\ntotal = random.randint(1, 6) + random.randint(1, 6)\nprint(total)\n',
    runs: [{in: [], test: 'assert 2 <= total <= 12, "total should be 2 to 12."\nassert _code.count("randint") >= 2 or "range(2)" in _code, "Roll two separate dice (not randint(2, 12))."'}] },
  { t: 'Flip 100 coins', task: 'Flip a coin 100 times. Count the heads in <code>heads</code> and print it. (It should be near 50, but almost never exactly.)',
    start: 'import random\nheads = 0\n', hint: 'for i in range(100): if random.randint(1, 2) == 1: heads = heads + 1', sol: 'import random\nheads = 0\nfor i in range(100):\n    if random.randint(1, 2) == 1:\n        heads = heads + 1\nprint(heads)\n',
    runs: [{in: [], test: 'assert 25 <= heads <= 75, "heads should be somewhere near 50."'}, {in: [], test: 'assert 25 <= heads <= 75'}] },
  { t: 'Random password', task: 'Make a random 8-character password from the letters and digits in <code>chars</code>, store it in <code>pw</code> and print it.',
    start: 'import random\nchars = "abcdefghijkmnpqrstuvwxyz23456789"\npw = ""\n', hint: 'for i in range(8): pw = pw + random.choice(chars)', sol: 'import random\nchars = "abcdefghijkmnpqrstuvwxyz23456789"\npw = ""\nfor i in range(8):\n    pw = pw + random.choice(chars)\nprint(pw)\n',
    runs: [{in: [], test: 'assert len(pw) == 8 and all(c in chars for c in pw), "pw should be 8 characters from chars."\n_first = pw'}, {in: [], test: 'assert len(pw) == 8'}] }
]};

P['3.16'] = { intro: 'A simulation imitates the real world with a program. Run it many times to see what usually happens.', missions: [
  { t: 'Roll 600 times', task: 'Roll a die 600 times and count the sixes in <code>sixes</code>. You expect about 100. Print it.',
    start: 'import random\nsixes = 0\n', hint: 'for i in range(600): if random.randint(1, 6) == 6: sixes = sixes + 1', sol: 'import random\nsixes = 0\nfor i in range(600):\n    if random.randint(1, 6) == 6:\n        sixes = sixes + 1\nprint(sixes)\n',
    runs: [{in: [], test: 'assert 55 <= sixes <= 145, "In 600 rolls you should get roughly 100 sixes."'}] },
  { t: 'Rainy days', task: 'Write <code>rainy_days(chance, days)</code>: each day it rains when random.randint(1, 100) is at most chance. Return how many days it rained. Print the result for a 30% chance over 365 days.',
    start: 'import random\n\ndef rainy_days(chance, days):\n    count = 0\n    return count\n', hint: 'for d in range(days): if random.randint(1, 100) <= chance: count = count + 1',
    sol: 'import random\n\ndef rainy_days(chance, days):\n    count = 0\n    for d in range(days):\n        if random.randint(1, 100) <= chance:\n            count = count + 1\n    return count\n\nprint(rainy_days(30, 365))\n',
    runs: [{in: [], test: 'r = rainy_days(30, 365)\nassert 60 <= r <= 160, "With a 30% chance, about 110 of 365 days should be rainy."\nassert rainy_days(0, 100) == 0 and rainy_days(100, 50) == 50, "0% means no rain, 100% means rain every day."'}] },
  { t: 'Estimate pi', task: 'Throw 10,000 random darts at a square from 0 to 1. A dart lands inside the quarter circle when x² + y² ≤ 1. Pi is about 4 × (inside ÷ total). Store your estimate in <code>estimate</code> and print it.',
    start: 'import random\ninside = 0\nfor i in range(10000):\n    x = random.random()\n    y = random.random()\n', hint: 'if x * x + y * y <= 1: inside = inside + 1. After the loop: estimate = 4 * inside / 10000',
    sol: 'import random\ninside = 0\nfor i in range(10000):\n    x = random.random()\n    y = random.random()\n    if x * x + y * y <= 1:\n        inside = inside + 1\nestimate = 4 * inside / 10000\nprint(estimate)\n',
    runs: [{in: [], test: 'assert 3.0 <= estimate <= 3.3, "Your estimate should be close to 3.14."'}] }
]};

P['3.17'] = { intro: 'Some algorithms are much faster than others. Count the steps and time your code.', missions: [
  { t: 'Loop or formula?', task: 'Add 1 to n two ways for n = 1000: with a loop (<code>loop_total</code>) and with the formula n × (n + 1) ÷ 2 (<code>formula_total</code>). Print both. The formula takes 1 step; the loop takes 1000.',
    start: 'n = 1000\nloop_total = 0\n', hint: 'for i in range(1, n + 1): loop_total = loop_total + i. formula_total = n * (n + 1) // 2', sol: 'n = 1000\nloop_total = 0\nfor i in range(1, n + 1):\n    loop_total = loop_total + i\nformula_total = n * (n + 1) // 2\nprint(loop_total, formula_total)\n',
    runs: [{in: [], test: 'assert loop_total == 500500 and formula_total == 500500, "Both should be 500500."\nassert "for" in _code or "while" in _code, "Use a loop for loop_total."'}] },
  { t: 'Count the pairs', task: 'Write <code>count_pairs(n)</code> that uses a loop inside a loop to count every (i, j) pair for i and j from 0 to n - 1. For n = 10 it returns 100: the steps grow like n × n.',
    start: 'def count_pairs(n):\n    count = 0\n    return count\n', hint: 'for i in range(n): for j in range(n): count = count + 1', sol: 'def count_pairs(n):\n    count = 0\n    for i in range(n):\n        for j in range(n):\n            count = count + 1\n    return count\n\nprint(count_pairs(10), count_pairs(100))\n',
    runs: [{in: [], test: 'assert count_pairs(10) == 100 and count_pairs(3) == 9 and count_pairs(0) == 0, "count_pairs(10) should be 100."'}] },
  { t: 'Time it', task: 'Use the <code>time</code> library to time how long a loop of 1,000,000 additions takes. Print the time with the word <code>seconds</code>.',
    start: 'import time\nstart = time.time()\ntotal = 0\n', hint: 'Loop for i in range(1000000): total = total + i. Then print(time.time() - start, "seconds")',
    sol: 'import time\nstart = time.time()\ntotal = 0\nfor i in range(1000000):\n    total = total + i\nprint(time.time() - start, "seconds")\n',
    runs: [{in: [], test: 'assert total == 499999500000, "Add up range(1000000)."\nassert "seconds" in _out, "Print the time and the word seconds."'}] }
]};
})(typeof window !== 'undefined' ? window : globalThis);
