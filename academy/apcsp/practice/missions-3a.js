// AP CSP Classroom Edition "Code it" practice: Unit 3, Lessons 3.1 to 3.8. Format: see missions-1.js.
(function(root){
const CSPC = root.CSPC = root.CSPC || {};
CSPC.PRACTICE = CSPC.PRACTICE || {};
const P = CSPC.PRACTICE;

P['3.1'] = { intro: 'A variable is a named box that holds a value. Use variables to calculate, store input and change values.', ap: 'width ← 7\nheight ← 5\narea ← width * height\nDISPLAY(area)', missions: [
  { t: 'Area of a rectangle', task: 'Store the width <b>7</b> and the height <b>5</b> in variables named <code>width</code> and <code>height</code>. Calculate the area in a variable named <code>area</code> and print it.',
    start: 'width = 7\n', hint: 'area = width * height', sol: 'width = 7\nheight = 5\narea = width * height\nprint(area)\n',
    runs: [{in: [], test: 'assert width == 7 and height == 5, "Use width = 7 and height = 5."\nassert area == 35, "area should be width * height = 35."\nassert _has(35), "Print the area."'}] },
  { t: 'Any rectangle', task: 'Now ask the user for the width and the height, then print the area. Your program should work for any rectangle.',
    start: 'width = int(input("Width: "))\n', hint: 'Get height the same way, then print(width * height).', sol: 'width = int(input("Width: "))\nheight = int(input("Height: "))\nprint("Area:", width * height)\n',
    runs: [{in: ['7', '5'], test: 'assert 35 in _nums()[2:], "7 by 5 should give 35."'}, {in: ['3', '4'], test: 'assert 12 in _nums()[2:], "3 by 4 should give 12."'}, {in: ['10', '10'], test: 'assert 100 in _nums()[2:], "10 by 10 should give 100."'}] },
  { t: 'Perimeter too', task: 'Ask for the width and height and print <b>both</b> the area and the perimeter (2 × width + 2 × height). Store each result in its own variable: <code>area</code> and <code>perimeter</code>.',
    start: 'width = int(input("Width: "))\nheight = int(input("Height: "))\n', hint: 'perimeter = 2 * width + 2 * height', sol: 'width = int(input("Width: "))\nheight = int(input("Height: "))\narea = width * height\nperimeter = 2 * width + 2 * height\nprint("Area:", area)\nprint("Perimeter:", perimeter)\n',
    runs: [{in: ['7', '5'], test: 'assert area == 35 and perimeter == 24, "7 by 5: area 35, perimeter 24."\nassert _has(35, 24), "Print both."'}, {in: ['2', '9'], test: 'assert area == 18 and perimeter == 22, "2 by 9: area 18, perimeter 22."'}] },
  { t: 'Changing a score', task: 'Assignment replaces a value. Start <code>score</code> at 0. Then, one line at a time: add 10, double it, subtract 5. Print the final score (15). Change score with <code>score = score ...</code>, don\'t just type 15.',
    start: 'score = 0\n', hint: 'score = score + 10, then score = score * 2, then score = score - 5', sol: 'score = 0\nscore = score + 10\nscore = score * 2\nscore = score - 5\nprint(score)\n',
    runs: [{in: [], test: 'import re\nassert score == 15, "The final score should be 15."\nassert len(re.findall(r"score\\s*=\\s*score", _code)) >= 3, "Use score = score ... three times."'}] },
  { t: 'Minutes to hours', task: 'Ask for a number of minutes and print it as hours and minutes. 135 minutes is <code>2 hours 15 minutes</code>.',
    start: 'total = int(input("Minutes: "))\n', hint: '// divides and drops the remainder; % gives the remainder. hours = total // 60, minutes = total % 60',
    sol: 'total = int(input("Minutes: "))\nhours = total // 60\nminutes = total % 60\nprint(hours, "hours", minutes, "minutes")\n',
    runs: [{in: ['135'], test: 'assert _nums()[1:3] == [2, 15], "135 minutes is 2 hours 15 minutes."'}, {in: ['60'], test: 'assert _nums()[1:3] == [1, 0], "60 minutes is 1 hour 0 minutes."'}, {in: ['45'], test: 'assert _nums()[1:3] == [0, 45], "45 minutes is 0 hours 45 minutes."'}] }
]};

P['3.2'] = { intro: 'A list stores many values under one name. (Python counts list positions from 0; AP pseudocode counts from 1.)', ap: 'foods ← ["tacos", "pho", "pizza"]\nDISPLAY(foods[1])\nAPPEND(foods, "sushi")\nDISPLAY(LENGTH(foods))', missions: [
  { t: 'Make a list', task: 'Make a list named <code>foods</code> with <b>5</b> of your favorite foods. Print the list and how many items it has.',
    start: 'foods = ["tacos"]\n', hint: 'foods = ["tacos", "pho", "pizza", "curry", "ramen"] and len(foods)', sol: 'foods = ["tacos", "pho", "pizza", "curry", "ramen"]\nprint(foods)\nprint(len(foods))\n',
    runs: [{in: [], test: 'assert isinstance(foods, list) and len(foods) == 5, "foods should have 5 items."\nassert _has(5), "Print the length too."'}] },
  { t: 'First and last', task: 'Print the <b>first</b> and the <b>last</b> item of the list <code>planets</code>.',
    start: 'planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]\n', hint: 'planets[0] is the first. planets[-1] or planets[len(planets) - 1] is the last.',
    sol: 'planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]\nprint(planets[0])\nprint(planets[-1])\n',
    runs: [{in: [], test: 'assert "Mercury" in _out and "Neptune" in _out, "Print Mercury and Neptune."\nassert "Earth" not in _out, "Print only the first and last items."'}] },
  { t: 'Change the list', task: 'Make these changes to <code>team</code>, then print it: replace the third player with <code>"Zoe"</code>, add <code>"Omar"</code> at the end, and remove the first player.',
    start: 'team = ["Ana", "Ben", "Cam", "Dev"]\n', hint: 'team[2] = "Zoe", team.append("Omar"), team.pop(0)', sol: 'team = ["Ana", "Ben", "Cam", "Dev"]\nteam[2] = "Zoe"\nteam.append("Omar")\nteam.pop(0)\nprint(team)\n',
    runs: [{in: [], test: 'assert team == ["Ben", "Zoe", "Dev", "Omar"], "team should end as [\'Ben\', \'Zoe\', \'Dev\', \'Omar\']."'}] },
  { t: 'Grade book', task: 'Ask for one more grade, add it to the list <code>grades</code>, then print the new average.',
    start: 'grades = [90, 80, 70]\n', hint: 'grades.append(int(input("Grade: "))), then sum(grades) / len(grades)', sol: 'grades = [90, 80, 70]\ngrades.append(int(input("New grade: ")))\nprint(sum(grades) / len(grades))\n',
    runs: [{in: ['100'], test: 'assert len(grades) == 4 and grades[-1] == 100, "Add the new grade to the list."\nassert 85 in _nums()[1:], "With 100 the average is 85."'}, {in: ['60'], test: 'assert 75 in _nums()[1:], "With 60 the average is 75."'}] }
]};

P['3.3'] = { intro: 'Programs do math with + - * / and MOD (% in Python), following the order of operations.', ap: 'remainder ← 17 MOD 5\nc ← (f - 32) * 5 / 9', missions: [
  { t: 'Test average', task: 'Ask for three test scores and print their average.',
    start: '', hint: 'Get three numbers with int(input(...)), then (a + b + c) / 3', sol: 'a = int(input("Test 1: "))\nb = int(input("Test 2: "))\nc = int(input("Test 3: "))\nprint("Average:", (a + b + c) / 3)\n',
    runs: [{in: ['90', '80', '100'], test: 'assert 90 in _nums()[3:], "90, 80, 100 average to 90."'}, {in: ['70', '75', '95'], test: 'assert 80 in _nums()[3:], "70, 75, 95 average to 80."'}] },
  { t: 'MOD', task: 'Ask for two whole numbers a and b and print the remainder of a divided by b (a MOD b). 17 and 5 give 2.',
    start: 'a = int(input("a: "))\nb = int(input("b: "))\n', hint: 'In Python MOD is %: a % b', sol: 'a = int(input("a: "))\nb = int(input("b: "))\nprint(a % b)\n',
    runs: [{in: ['17', '5'], test: 'assert _nums()[2:] and _nums()[-1] == 2, "17 MOD 5 is 2."'}, {in: ['20', '4'], test: 'assert _nums()[-1] == 0, "20 MOD 4 is 0."'}] },
  { t: 'Fahrenheit to Celsius', task: 'Ask for a temperature in Fahrenheit and print it in Celsius: C = (F - 32) × 5 ÷ 9. Round to 1 decimal place.',
    start: 'f = float(input("Fahrenheit: "))\n', hint: 'c = (f - 32) * 5 / 9, then print(round(c, 1))', sol: 'f = float(input("Fahrenheit: "))\nc = (f - 32) * 5 / 9\nprint(round(c, 1))\n',
    runs: [{in: ['212'], test: 'assert _nums()[-1] == 100, "212 F is 100 C."'}, {in: ['32'], test: 'assert _nums()[-1] == 0, "32 F is 0 C."'}, {in: ['98.6'], test: 'assert _nums()[-1] == 37, "98.6 F is 37 C."'}] },
  { t: 'Restaurant bill', task: 'Ask for the price of a meal. Add 8% tax, then a 20% tip on the price before tax. Print the total rounded to 2 decimals. A 50 dollar meal costs 64.',
    start: 'price = float(input("Meal price: "))\n', hint: 'tax = price * 0.08, tip = price * 0.20, total = price + tax + tip', sol: 'price = float(input("Meal price: "))\ntotal = price + price * 0.08 + price * 0.20\nprint(round(total, 2))\n',
    runs: [{in: ['50'], test: 'assert _nums()[-1] == 64, "A 50 dollar meal costs 64."'}, {in: ['12.5'], test: 'assert _nums()[-1] == 16, "A 12.50 meal costs 16."'}] },
  { t: 'Circle area', task: 'Ask for a radius and print the area of the circle (3.14159 × r × r), rounded to 2 decimals.',
    start: 'r = float(input("Radius: "))\n', hint: 'round(3.14159 * r * r, 2)', sol: 'r = float(input("Radius: "))\nprint(round(3.14159 * r * r, 2))\n',
    runs: [{in: ['10'], test: 'assert abs(_nums()[-1] - 314.16) < 0.02, "A radius of 10 gives about 314.16."'}, {in: ['1'], test: 'assert abs(_nums()[-1] - 3.14) < 0.01, "A radius of 1 gives 3.14."'}] }
]};

P['3.4'] = { intro: 'A string is text. Join strings, take pieces of them, and change them.', ap: 'greeting ← CONCAT("Hello, ", name)', missions: [
  { t: 'Greeting', task: 'Ask for a name and print <code>Hello, NAME!</code> using + to join the strings. For Kevin it prints <code>Hello, Kevin!</code>',
    start: 'name = input("Your name: ")\n', hint: 'print("Hello, " + name + "!")', sol: 'name = input("Your name: ")\nprint("Hello, " + name + "!")\n',
    runs: [{in: ['Kevin'], test: 'assert "Hello, Kevin!" in _out, "It should print Hello, Kevin!"'}, {in: ['Rosa'], test: 'assert "Hello, Rosa!" in _out, "It should print Hello, Rosa!"'}] },
  { t: 'Initials', task: 'Ask for a first name and a last name. Print the initials in capital letters with dots: maya lopez gives <code>M.L.</code>',
    start: 'first = input("First name: ")\nlast = input("Last name: ")\n', hint: 'first[0] is the first letter. .upper() makes it a capital.', sol: 'first = input("First name: ")\nlast = input("Last name: ")\nprint(first[0].upper() + "." + last[0].upper() + ".")\n',
    runs: [{in: ['maya', 'lopez'], test: 'assert "M.L." in _out, "maya lopez should give M.L."'}, {in: ['Jin', 'park'], test: 'assert "J.P." in _out, "Jin park should give J.P."'}] },
  { t: 'Backwards', task: 'Ask for a word and print it backwards. <code>stressed</code> becomes <code>desserts</code>.',
    start: 'word = input("Word: ")\n', hint: 'word[::-1] reverses a string. Or build a new string in a loop: back = letter + back', sol: 'word = input("Word: ")\nprint(word[::-1])\n',
    runs: [{in: ['stressed'], test: 'assert "desserts" in _out, "stressed backwards is desserts."'}, {in: ['code'], test: 'assert "edoc" in _out, "code backwards is edoc."'}] },
  { t: 'Username maker', task: 'Make a username: the first 3 letters of the first name, then the whole last name, then the last 2 digits of the birth year, all lowercase. Kevin, Wellborn, 2009 gives <code>kevwellborn09</code>.',
    start: 'first = input("First name: ")\nlast = input("Last name: ")\nyear = input("Birth year: ")\n', hint: 'first[0:3] takes the first 3 letters; year[-2:] takes the last 2 characters; .lower() makes it lowercase.',
    sol: 'first = input("First name: ")\nlast = input("Last name: ")\nyear = input("Birth year: ")\nprint((first[0:3] + last + year[-2:]).lower())\n',
    runs: [{in: ['Kevin', 'Wellborn', '2009'], test: 'assert "kevwellborn09" in _out, "It should be kevwellborn09."'}, {in: ['Ana', 'Diaz', '2011'], test: 'assert "anadiaz11" in _out, "Ana Diaz 2011 should be anadiaz11."'}] }
]};

P['3.5'] = { intro: 'A Boolean is True or False. Combine conditions with and, or and not.', ap: 'canDrive ← age ≥ 16\nisTeen ← (age ≥ 13) AND (age ≤ 19)', missions: [
  { t: 'True or False', task: 'Ask for an age and print the Boolean answer to "Is this person 16 or older?" (just True or False).',
    start: 'age = int(input("Age: "))\n', hint: 'print(age >= 16)', sol: 'age = int(input("Age: "))\nprint(age >= 16)\n',
    runs: [{in: ['16'], test: 'assert "True" in _out, "16 is 16 or older: True."'}, {in: ['15'], test: 'assert "False" in _out, "15: False."'}] },
  { t: 'And', task: 'Write <code>is_teen(age)</code> that returns True only when age is from 13 to 19. Use <b>and</b>.',
    start: 'def is_teen(age):\n    return False\n', hint: 'return age >= 13 and age <= 19', sol: 'def is_teen(age):\n    return age >= 13 and age <= 19\n',
    runs: [{in: [], test: 'assert is_teen(13) and is_teen(19) and is_teen(16), "13, 16 and 19 are teens."\nassert not is_teen(12) and not is_teen(20), "12 and 20 are not."\nassert " and " in _code, "Use and."'}] },
  { t: 'Or', task: 'Write <code>sleep_in(day, holiday)</code>. You can sleep in on "Saturday" or "Sunday", or when holiday is True. Return True or False.',
    start: 'def sleep_in(day, holiday):\n    return False\n', hint: 'return day == "Saturday" or day == "Sunday" or holiday', sol: 'def sleep_in(day, holiday):\n    return day == "Saturday" or day == "Sunday" or holiday\n',
    runs: [{in: [], test: 'assert sleep_in("Saturday", False) and sleep_in("Sunday", False), "Weekends: True."\nassert sleep_in("Monday", True), "A holiday: True."\nassert not sleep_in("Tuesday", False), "A school day: False."'}] },
  { t: 'Not', task: 'A password is valid when it has at least 8 characters and does <b>not</b> contain a space. Write <code>valid(pw)</code> that returns True or False.',
    start: 'def valid(pw):\n    return False\n', hint: 'return len(pw) >= 8 and not (" " in pw)', sol: 'def valid(pw):\n    return len(pw) >= 8 and not (" " in pw)\n',
    runs: [{in: [], test: 'assert valid("tacos4ever"), "tacos4ever is valid."\nassert not valid("short"), "Too short."\nassert not valid("has a space"), "Spaces are not allowed."'}] }
]};

P['3.6'] = { intro: 'An if statement lets a program choose what to do.', ap: 'IF (score ≥ 60)\n{\n  DISPLAY("Pass")\n}\nELSE\n{\n  DISPLAY("Fail")\n}', missions: [
  { t: 'Pass or fail', task: 'Ask for a score. Print <code>Pass</code> if it is 60 or more, otherwise <code>Fail</code>.',
    start: 'score = int(input("Score: "))\n', hint: 'if score >= 60: ... else: ...', sol: 'score = int(input("Score: "))\nif score >= 60:\n    print("Pass")\nelse:\n    print("Fail")\n',
    runs: [{in: ['60'], test: 'assert "Pass" in _out and "Fail" not in _out, "60 passes."'}, {in: ['59'], test: 'assert "Fail" in _out and "Pass" not in _out, "59 fails."'}] },
  { t: 'Even or odd', task: 'Ask for a whole number and print <code>even</code> or <code>odd</code>.',
    start: 'n = int(input("Number: "))\n', hint: 'A number is even when n % 2 == 0.', sol: 'n = int(input("Number: "))\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")\n',
    runs: [{in: ['8'], test: 'assert "even" in _out and "odd" not in _out, "8 is even."'}, {in: ['7'], test: 'assert "odd" in _out, "7 is odd."'}, {in: ['0'], test: 'assert "even" in _out, "0 is even."'}] },
  { t: 'Ticket price', task: 'Movie tickets cost 8 dollars for anyone under 12 and 12 dollars for everyone else. Ask for an age and print the price.',
    start: 'age = int(input("Age: "))\n', hint: 'if age < 12: price = 8 else: price = 12', sol: 'age = int(input("Age: "))\nif age < 12:\n    print(8)\nelse:\n    print(12)\n',
    runs: [{in: ['11'], test: 'assert _nums()[-1] == 8, "Age 11 pays 8."'}, {in: ['12'], test: 'assert _nums()[-1] == 12, "Age 12 pays 12."'}] },
  { t: 'The bigger number', task: 'Write <code>bigger(a, b)</code> that returns the larger of two numbers, using if (not max).',
    start: 'def bigger(a, b):\n    return a\n', hint: 'if a > b: return a, else: return b', sol: 'def bigger(a, b):\n    if a > b:\n        return a\n    else:\n        return b\n',
    runs: [{in: [], test: 'assert bigger(3, 9) == 9 and bigger(9, 3) == 9 and bigger(-1, -5) == -1 and bigger(4, 4) == 4, "bigger should return the larger number."\nassert "max(" not in _code, "Use if, not max()."'}] }
]};

P['3.7'] = { intro: 'Use elif and if statements inside other if statements when there are more than two choices.', ap: 'IF (score ≥ 90)\n{ DISPLAY("A") }\nELSE\n{\n  IF (score ≥ 80)\n  { DISPLAY("B") }\n  ...\n}', missions: [
  { t: 'Letter grade', task: 'Write <code>letter(score)</code> that returns "A" (90 or more), "B" (80 to 89), "C" (70 to 79), "D" (60 to 69) or "F".',
    start: 'def letter(score):\n    if score >= 90:\n        return "A"\n', hint: 'Keep going with elif score >= 80: return "B" ... and end with else: return "F"',
    sol: 'def letter(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    elif score >= 70:\n        return "C"\n    elif score >= 60:\n        return "D"\n    else:\n        return "F"\n',
    runs: [{in: [], test: 'for s, g in [(95, "A"), (90, "A"), (89, "B"), (80, "B"), (75, "C"), (60, "D"), (59, "F"), (0, "F")]:\n    assert letter(s) == g, "letter(" + str(s) + ") should be " + g'}] },
  { t: 'Ticket with a discount', task: 'Write <code>price(age, student)</code>: children under 12 pay 8. Everyone else pays 12, but students (student is True) pay 10.',
    start: 'def price(age, student):\n    return 12\n', hint: 'if age < 12: return 8, else: inside, if student: return 10, else return 12', sol: 'def price(age, student):\n    if age < 12:\n        return 8\n    else:\n        if student:\n            return 10\n        else:\n            return 12\n',
    runs: [{in: [], test: 'assert price(8, True) == 8 and price(8, False) == 8, "Under 12 pays 8."\nassert price(16, True) == 10, "Students pay 10."\nassert price(40, False) == 12, "Adults pay 12."'}] },
  { t: 'Rock, paper, scissors', task: 'Write <code>winner(p1, p2)</code> for "rock", "paper" or "scissors". Return "player 1", "player 2" or "tie". Rock beats scissors, scissors beats paper, paper beats rock.',
    start: 'def winner(p1, p2):\n    if p1 == p2:\n        return "tie"\n', hint: 'Check the three ways player 1 can win with or, then return "player 2" for everything else.',
    sol: 'def winner(p1, p2):\n    if p1 == p2:\n        return "tie"\n    elif (p1 == "rock" and p2 == "scissors") or (p1 == "scissors" and p2 == "paper") or (p1 == "paper" and p2 == "rock"):\n        return "player 1"\n    else:\n        return "player 2"\n',
    runs: [{in: [], test: 'for a, b, w in [("rock", "rock", "tie"), ("rock", "scissors", "player 1"), ("scissors", "rock", "player 2"), ("paper", "rock", "player 1"), ("scissors", "paper", "player 1"), ("paper", "scissors", "player 2")]:\n    assert winner(a, b) == w, "winner(" + a + ", " + b + ") should be " + w'}] },
  { t: 'Leap year', task: 'A year is a leap year if it can be divided by 4, except years divisible by 100 are not, unless they are also divisible by 400. Write <code>is_leap(year)</code>.',
    start: 'def is_leap(year):\n    return False\n', hint: 'if year % 400 == 0: True; elif year % 100 == 0: False; elif year % 4 == 0: True; else False',
    sol: 'def is_leap(year):\n    if year % 400 == 0:\n        return True\n    elif year % 100 == 0:\n        return False\n    elif year % 4 == 0:\n        return True\n    else:\n        return False\n',
    runs: [{in: [], test: 'for y, ok in [(2024, True), (2023, False), (1900, False), (2000, True), (2100, False), (2028, True)]:\n    assert is_leap(y) == ok, str(y) + (" is" if ok else " is not") + " a leap year."'}] }
]};

P['3.8'] = { intro: 'Loops repeat code. Use for to repeat a set number of times and while to repeat until something happens.', ap: 'REPEAT 10 TIMES\n{ ... }\nREPEAT UNTIL (guess = secret)\n{ ... }', missions: [
  { t: 'Count to 10', task: 'Use a loop to print the numbers 1 to 10, one on each line.',
    start: '', hint: 'for i in range(1, 11): print(i)', sol: 'for i in range(1, 11):\n    print(i)\n',
    runs: [{in: [], test: 'assert [int(x) for x in _nums()] == list(range(1, 11)), "Print 1 to 10."\nassert "for" in _code or "while" in _code, "Use a loop."'}] },
  { t: 'Times table', task: 'Ask for a number n and print its times table from 1 to 10, like <code>7 x 3 = 21</code>.',
    start: 'n = int(input("Number: "))\n', hint: 'for i in range(1, 11): print(n, "x", i, "=", n * i)', sol: 'n = int(input("Number: "))\nfor i in range(1, 11):\n    print(n, "x", i, "=", n * i)\n',
    runs: [{in: ['7'], test: 'assert "21" in _out and "70" in _out and "49" in _out, "Show 7 x 1 to 7 x 10."'}, {in: ['12'], test: 'assert "120" in _out and "36" in _out, "Show 12 x 1 to 12 x 10."'}] },
  { t: 'Add them up', task: 'Ask for a number n and print the sum 1 + 2 + ... + n, using a loop.',
    start: 'n = int(input("n: "))\ntotal = 0\n', hint: 'for i in range(1, n + 1): total = total + i', sol: 'n = int(input("n: "))\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint(total)\n',
    runs: [{in: ['10'], test: 'assert _nums()[-1] == 55, "1 to 10 adds to 55."'}, {in: ['100'], test: 'assert _nums()[-1] == 5050, "1 to 100 adds to 5050."'}] },
  { t: 'Countdown', task: 'Ask for a starting number. Use a <b>while</b> loop to count down to 1, then print <code>Liftoff!</code>',
    start: 'n = int(input("Start: "))\n', hint: 'while n > 0: print(n), n = n - 1', sol: 'n = int(input("Start: "))\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Liftoff!")\n',
    runs: [{in: ['5'], test: 'assert [int(x) for x in _nums()[1:]] == [5, 4, 3, 2, 1] and "Liftoff!" in _out, "Count 5, 4, 3, 2, 1, then Liftoff!"\nassert "while" in _code, "Use while."'}] },
  { t: 'Guess the number', task: 'The secret number is 7. Keep asking for a guess until the user gets it, then print how many tries it took, like <code>Got it in 3 tries</code>.',
    start: 'secret = 7\ntries = 0\nguess = 0\n', hint: 'while guess != secret: guess = int(input("Guess: ")), tries = tries + 1', sol: 'secret = 7\ntries = 0\nguess = 0\nwhile guess != secret:\n    guess = int(input("Guess: "))\n    tries = tries + 1\nprint("Got it in", tries, "tries")\n',
    runs: [{in: ['3', '9', '7'], test: 'assert tries == 3 and _nums()[-1] == 3, "3, 9, 7 takes 3 tries."'}, {in: ['7'], test: 'assert tries == 1, "A first guess of 7 takes 1 try."'}] }
]};
})(typeof window !== 'undefined' ? window : globalThis);
