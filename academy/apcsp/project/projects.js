// AP CSP Classroom Edition: the course projects (academy/apcsp/project/?p=ID). One meaningful Python project after each
// unit (Unit 3 has three), each using what students just learned and adding a piece of the Create performance task, then
// the Unit 6 capstone ("cap"): the student's own program with every Create task requirement.
// Shared by the project page, the course page (project rows in each unit) and the Teacher Dashboard tab.
// Task checks: code = regexes that must all match the student's code (comments removed); out = regex the output of the
// last run without errors must match. reqs = the Create task requirements this project practices (checked automatically).
// All text and code here is original CyberTeaches writing.
// 2027-28: the College Board replaces the Create task with an AI Create Project. The unit projects teach lasting Python
// skills; only the capstone ("cap") should need to change when the new course framework is final.
(function(root){
const CSPC = root.CSPC = root.CSPC || {};
CSPC.PROJECTS = [
  { id: 'u1', unit: 1, after: '1.4', icon: '🚌', title: 'Field Trip Cost Calculator', tagline: 'Find and fix the bugs in a real program',
    skills: ['Program purpose', 'Input and output', 'Syntax, runtime and logic errors', 'Test cases'],
    brief: `<p>Your class is raising money for a field trip. A classmate started a program that tells the class if they have raised enough, but it has <b>three errors</b>: one <b>syntax error</b>, one <b>runtime error</b> and one <b>logic error</b>.</p>
      <p>Your job: run it, read the error messages, fix every bug, test it, and then add a feature of your own. This is exactly what you will do while building your Create task.</p>`,
    plan: [['purpose', 'In your own words, what is the purpose of this program?', 'It helps ___ find out ___', 2], ['users', 'Who would use it, and what input do they give it?', 'A teacher or class treasurer types ___', 2]],
    code: `# Field Trip Cost Calculator
# Purpose: help a class find out if they have raised enough money for a field trip.
# This program has 3 errors. Run it, read the message, fix one error at a time.

students = input("How many students are going? ")
cost_each = 12
raised = int(input("How much money has the class raised? "))

total = students * cost_each
print("Total cost: $" + str(total))

if raised > total
    print("You have enough money. Have a great trip!")
else:
    print("You still need $" + str(total - raised))
`,
    inputs: '20\n240',
    tasks: [
      { t: 'Run the program. Python stops with a <b>syntax error</b> (a broken rule of the language). Find the line and fix it.', hint: 'Every if line must end with a colon :', code: [/if\s+raised\s*(>|>=)\s*total\s*:/] },
      { t: 'Run it again. Now there is a <b>runtime error</b>: Python can\'t compare a number with text. The number of students is still text. Fix it.', hint: 'Wrap the input in int( ) like the raised line: students = int(input(...))', code: [/students\s*=\s*int\s*\(\s*input/] },
      { t: 'Test with <b>20 students</b> and <b>240 dollars</b> raised. The trip costs exactly 240, so the class has enough, but the program says they still need $0. That is a <b>logic error</b>. Fix the condition.', hint: 'Use >= (greater than or equal to) instead of >', code: [/raised\s*>=\s*total|total\s*<=\s*raised/] },
      { t: 'Run your fixed program with 20 and 240. It should say the class has enough.', out: /enough/i },
      { t: 'Add a feature: ask for the <b>bus cost</b> (one price for the whole bus) with another input() and add it to the total.', hint: 'bus = int(input("How much does the bus cost? ")) then total = students * cost_each + bus', code: [/(input[\s\S]*){3}/, /total\s*=.*\+/] }
    ],
    reqs: ['input', 'output'],
    write: [['Errors and testing', 'Describe one error you fixed. What kind of error was it (syntax, runtime or logic)? How did you find it, and what test case shows that it is fixed now?',
      'The ___ error was on the line ___. I found it because ___. I fixed it by ___. When I test it with ___, the program now shows ___, which is correct.']] },

  { id: 'u2', unit: 2, after: '2.4', icon: '📊', title: 'Data Detective: Sleep Study', tagline: 'Use a program to find patterns in real data',
    skills: ['Lists of data', 'Averages, highest and lowest', 'Counting and filtering', 'Limits of data'],
    brief: `<p>A student tracked how many hours they slept every night for two weeks. Is it enough? Teens need about <b>8 to 10 hours</b>. Write a program that turns the raw numbers into answers.</p>
      <p>Programs help people find patterns in data that are hard to see by looking. You will also think about what the data <b>can't</b> tell us.</p>`,
    plan: [['question', 'What question about the sleep data do you most want to answer?', 'I want to know whether ___', 2], ['guess', 'Look at the numbers. What do you predict the program will show?', 'I think ___ because ___', 2]],
    code: `# Data Detective: Sleep Study
# Hours of sleep for 14 nights in a row.
sleep = [7.5, 6, 8, 5.5, 9, 6.5, 7, 4.5, 8, 7.5, 6, 7, 9.5, 5]

print("Nights tracked:", len(sleep))

# 1. Find the average hours of sleep.

# 2. Count the nights with less than 8 hours.

# 3. Find the most and the least sleep.

`,
    inputs: '',
    tasks: [
      { t: 'Print the <b>average</b> hours of sleep. Add up the list (with a loop or sum()) and divide by the number of nights.', hint: 'total = 0, then for h in sleep: total = total + h. Average = total / len(sleep)', code: [/(sum\s*\(\s*sleep|for\s+\w+\s+in\s+sleep)/, /\/\s*(len\s*\(\s*sleep\s*\)|14)/] },
      { t: 'Count how many nights had <b>less than 8 hours</b> and print the count.', hint: 'Start count = 0. In a loop: if h < 8: count = count + 1', code: [/<\s*8/, /\w+\s*(\+=|=\s*\w+\s*\+)\s*1/] },
      { t: 'Print the <b>most</b> and the <b>least</b> sleep in the list.', hint: 'max(sleep) and min(sleep) do it, or keep track of the biggest value in your loop', code: [/max\s*\(|>\s*\w*(most|big|high)/i, /min\s*\(|<\s*\w*(least|small|low)/i] },
      { t: 'Run it. Your output should show the average (about 6.9).', out: /6\.9/ },
      { t: 'Ask your own question about the data and answer it with code. Ideas: how many nights were 9 hours or more? Was the second week better than the first? (Use sleep[0:7] and sleep[7:14].)', hint: 'Anything new with a loop, an if or a slice counts.', code: [/(>=?\s*9|\[\s*\d*\s*:\s*\d*\s*\]|sleep\s*\[\s*\d)/] },
      { t: 'Bonus: let the user add one more night with input() and append() it to the list before the analysis.', bonus: true, code: [/sleep\.append\s*\(/] }
    ],
    reqs: ['list', 'output'],
    write: [['Patterns and limits', 'What pattern did your program find in the sleep data? Then describe one thing this data can\'t tell us, or one way it could be misleading.',
      'My program found that ___ because ___. One thing this data can\'t tell us is ___, because it only includes ___.']] },

  { id: 'u3a', unit: 3, after: '3.8', icon: '❓', title: 'Quiz Game', tagline: 'Variables, if/else and loops in a game your friends can play',
    skills: ['Variables and assignment', 'Strings', 'Boolean expressions', 'Conditionals and nested conditionals', 'Iteration'],
    brief: `<p>Build a quiz game about a topic <b>you</b> love: a sport, a show, a game, history, music. It keeps score, accepts answers in any capital letters, and gives a final message based on the score.</p>`,
    plan: [['topic', 'What is your quiz about?', 'My quiz is about ___', 1], ['qs', 'Write your questions and their answers.', '1. ___? Answer: ___', 4]],
    code: `# Quiz Game
# Credits: all questions written by me.

score = 0
print("Welcome to my quiz!")

answer = input("Which planet is known as the Red Planet? ")
if answer.lower() == "mars":
    print("Correct!")
    score = score + 1
else:
    print("Not quite. It's Mars.")

# Add more questions here.

print("Your score:", score)
`,
    inputs: 'mars',
    tasks: [
      { t: 'Change the questions to your own topic and ask <b>at least 3 questions</b>. Each correct answer adds 1 to score.', code: [/(input[\s\S]*){3}/, /(score\s*(=\s*score\s*\+|\+=)[\s\S]*){3}/] },
      { t: 'Use <b>and</b> or <b>or</b> in one question so it accepts two correct answers (like "usa" or "united states").', hint: 'if answer.lower() == "usa" or answer.lower() == "united states":', code: [/\bif\b[^\n]*\b(or|and)\b/] },
      { t: 'At the end, show a different message for a high, middle and low score with <b>if</b>, <b>elif</b> and <b>else</b>.', hint: 'if score == 3: ... elif score >= 1: ... else: ...', code: [/\belif\b/, /^\s*else\s*:/m] },
      { t: 'Use a <b>loop</b>: let the player play again (while play == "yes") or give 3 tries for a hard question.', hint: 'play = "yes" / while play == "yes": (your quiz inside, indented) / play = input("Play again? ")', code: [/^\s*(while|for)\b/m] },
      { t: 'Run it and play once. Put your answers in the Input box, one per line.', out: /score/i }
    ],
    reqs: ['input', 'output'],
    write: [['Your algorithm', 'Explain how your program decides which final message to show. Name the variable it uses, describe how that variable changes during the game, and list the conditions.',
      'My program uses the variable ___. It starts at ___ and each time ___, it ___. At the end, if ___, it shows ___; elif ___, ___; else ___.']] },

  { id: 'u3b', unit: 3, after: '3.14', icon: '🎵', title: 'Playlist Manager', tagline: 'A list and your own procedures, the heart of the Create task',
    skills: ['Lists', 'Traversing a list', 'Procedures with parameters', 'Return values', 'Libraries'],
    brief: `<p>Build a playlist manager. Users add songs, see the list, search it and get a random pick. You will write <b>your own procedures with parameters</b> and use a <b>list</b> to manage complexity: exactly what the Create task asks for.</p>`,
    plan: [['list', 'What will your list store? (Songs, or change it: games, books, workouts, shoes…)', 'My list stores ___', 1], ['why', 'How would the program be harder to write without a list?', 'Without the list I would need ___', 2]],
    code: `# Playlist Manager
import random

playlist = ["Song A", "Song B", "Song C"]

def show_songs(song_list):
    number = 1
    for song in song_list:
        print(str(number) + ". " + song)
        number = number + 1

show_songs(playlist)
`,
    inputs: 'My Favorite Song\nSong B',
    tasks: [
      { t: 'Put <b>at least 4</b> real items in the list (songs you like, or change the whole idea).', code: [/=\s*\[[^\]]*("[^"]*"|'[^']*')\s*,[^\]]*,[^\]]*,[^\]]*\]/] },
      { t: 'Let the user <b>add</b> an item with input() and append() it, then show the list again.', code: [/\.append\s*\(/, /input\s*\(/] },
      { t: 'Write a procedure <b>find_song(song_list, title)</b> that loops over the list and <b>returns</b> True if the title is there and False if not. Use an if inside the loop.', hint: 'def find_song(song_list, title): / for song in song_list: / if song.lower() == title.lower(): return True / after the loop: return False', code: [/def\s+\w+\s*\(\s*\w+\s*,\s*\w+\s*\)\s*:/, /\breturn\b/] },
      { t: 'Call your procedure with a title the user types, and print a message that depends on the result.', code: [/if\s+\w+\s*\(/] },
      { t: 'Use the <b>random</b> library to pick a random item: random.choice(playlist).', code: [/random\.(choice|randint|shuffle)/] },
      { t: 'Run it. Type a song to add, then a song to search for.', out: /.+/ }
    ],
    reqs: ['input', 'list', 'proc', 'algo', 'call', 'output'],
    write: [['Your list and your procedure', 'How does your list manage complexity? Explain how your code would have to be written without it. Then explain how the parameter of find_song lets the procedure be used for many different searches.',
      'My list ___ stores ___. Without it, I would need ___ and ___. The parameter ___ lets find_song ___, so I can call it with ___ or ___.']] },

  { id: 'u3c', unit: 3, after: '3.18', icon: '🏀', title: 'Free Throw Simulation', tagline: 'Random numbers answer a real question',
    skills: ['Random values', 'Simulations', 'Procedures with parameters', 'Algorithmic efficiency'],
    brief: `<p>A basketball player makes about <b>70%</b> of free throws. How often would they make <b>8 or more out of 10</b> in a game? Instead of playing hundreds of games, you can <b>simulate</b> them with random numbers.</p>
      <p>Simulations are used for weather, traffic, disease spread and games. They are faster and cheaper than the real thing, but they leave details out.</p>`,
    plan: [['guess', 'Guess: in 1,000 games, how many times does a 70% shooter make 8 or more of 10?', 'I think about ___', 1], ['leaveout', 'What real-life things will your simulation leave out?', 'Being tired, ___', 2]],
    code: `# Free Throw Simulation
import random

def shoot(percent):
    # One free throw: True if it goes in.
    return random.randint(1, 100) <= percent

made = 0
for shot in range(10):
    if shoot(70):
        made = made + 1
print("Made", made, "of 10")
`,
    inputs: '',
    tasks: [
      { t: 'Write a procedure <b>play_game(percent, shots)</b> that shoots <b>shots</b> free throws and <b>returns</b> how many went in.', hint: 'Move the loop into a def with two parameters, use shots in range(shots) and percent in shoot(percent), and return made.', code: [/def\s+\w+\s*\(\s*\w+\s*,\s*\w+\s*\)\s*:/, /range\s*\(\s*[a-z_]\w*\s*\)/, /\breturn\s+\w+/] },
      { t: 'Simulate <b>1,000 games</b> in a loop and count the games with 8 or more made.', code: [/range\s*\(\s*(1000|1_000)\s*\)|=\s*(1000|1_000)\b/, />=\s*8/] },
      { t: 'Print the result as a percent of games.', out: /%|percent/i },
      { t: 'Call your procedure with <b>two different arguments</b> (for example a 70% shooter and a 90% shooter) and compare the results.', code: [/play_game\s*\(\s*\d+[\s\S]*play_game\s*\(\s*\d+|(\w+\s*\(\s*\d{2}\s*,[\s\S]*){2}/] },
      { t: 'Try 100,000 games instead of 1,000. How long does it take? Is the answer more stable? (Write about it below.)', bonus: true, code: [/100000|100_000/] }
    ],
    reqs: ['proc', 'algo', 'call', 'output'],
    write: [['Testing with different arguments', 'Describe two calls to your play_game procedure with different arguments. What results did you get for each, and why are they different? Then name one thing your simulation leaves out of real basketball.',
      'When I call play_game with ___, the result is about ___. When I call it with ___, the result is about ___. They are different because ___. My simulation leaves out ___.']] },

  { id: 'u4', unit: 4, after: '4.3', icon: '📦', title: 'Packet Messenger', tagline: 'Send a message across a pretend Internet that loses packets',
    skills: ['Packets and routing', 'Fault tolerance', 'Lists of lists', 'Procedures that return lists'],
    brief: `<p>On the Internet, a message is cut into small <b>packets</b>. Each packet can take a different route, so they arrive <b>out of order</b>, and sometimes one is <b>lost</b>. Numbers on the packets let the computer put the message back together and ask again for a missing packet.</p>
      <p>Build that system in Python: cut, shuffle, lose one, notice it is missing, resend it and rebuild the message.</p>`,
    plan: [['why', 'Why are packets numbered?', 'So that ___', 2]],
    code: `# Packet Messenger
import random

def make_packets(message, size):
    packets = []
    number = 0
    for start in range(0, len(message), size):
        packets.append([number, message[start:start + size]])
        number = number + 1
    return packets

message = input("Type a message to send: ")
packets = make_packets(message, 4)
print("Packets:", packets)
`,
    inputs: 'Meet me at the library at 3pm',
    tasks: [
      { t: 'Send the packets across the "Internet": <b>shuffle</b> them so they arrive in a random order, and print them.', code: [/random\.shuffle\s*\(/] },
      { t: 'Write a procedure <b>rebuild(packets)</b> that puts the packets back in order by number and <b>returns</b> the whole message.', hint: 'packets.sort() sorts by the first item (the number). Then join the text: for p in packets: text = text + p[1]', code: [/def\s+\w+\s*\(\s*\w+\s*\)\s*:/, /\.sort\s*\(|sorted\s*\(/, /\breturn\b/] },
      { t: 'Lose a packet: remove one random packet from the list with pop() or remove().', code: [/\.(pop|remove)\s*\(/] },
      { t: 'Find the <b>missing number</b>: loop over the numbers 0 to the count and print which one is not there.', code: [/not\s+in\b|missing/i] },
      { t: 'Resend the missing packet, rebuild and print the full message. It should match what you typed.', out: /library/i }
    ],
    reqs: ['input', 'list', 'proc', 'call', 'output'],
    write: [['Fault tolerance', 'Explain how your program shows the idea of fault tolerance on the Internet. What would happen to the message if the packets had no numbers?',
      'My program is fault tolerant because when ___, it ___. The numbers let it ___. Without numbers, ___.']] },

  { id: 'u5', unit: 5, after: '5.6', icon: '🔐', title: 'Password Safety Checker', tagline: 'Help people stay safe online, and think about the impact',
    skills: ['Safe computing', 'Looping over a string', 'Lists for lookups', 'Beneficial and harmful effects', 'Crediting sources'],
    brief: `<p>Weak passwords are one of the easiest ways for accounts to be broken into. Build a checker that scores a password, explains how to make it stronger, and rejects the most common passwords.</p>
      <p>Then think like a computing ethicist: who does it help, who might it leave out, and how should it treat people\'s private data?</p>`,
    plan: [['users', 'Who is your checker for?', 'People who ___', 1], ['privacy', 'How will you protect the user\'s privacy?', 'My program never ___', 2]],
    code: `# Password Safety Checker
# Credits: common password list based on lists published by security researchers.

common = ["123456", "password", "qwerty", "111111", "abc123"]

def strength(pw):
    points = 0
    if len(pw) >= 12:
        points = points + 1
    return points

pw = input("Type a password to check: ")
print("Strength points:", strength(pw))
`,
    inputs: 'Sunny-Day-Tacos-42',
    tasks: [
      { t: 'In strength(), <b>loop over each character</b> of the password and give points for a <b>digit</b>, an <b>uppercase</b> letter and a <b>symbol</b>.', hint: 'for ch in pw: / if ch.isdigit(): has_digit = True / elif ch.isupper(): ...', code: [/for\s+\w+\s+in\s+pw/, /isdigit\s*\(/, /isupper\s*\(/] },
      { t: 'If the password is in the <b>common</b> list, give it 0 points no matter what.', code: [/\bin\s+common\b/] },
      { t: 'Show advice that depends on the score: what the user should add to make it stronger.', code: [/\belif\b|(if[\s\S]*){4}/] },
      { t: 'Use a <b>while</b> loop so the user keeps trying until the password is strong.', code: [/^\s*while\b/m] },
      { t: 'Make sure your program never prints or saves the whole password. Run it.', out: /.+/ },
      { t: 'Add at least 3 more common passwords to the list.', code: [/common\s*=\s*\[([^\]]*,){7}/] }
    ],
    reqs: ['input', 'list', 'proc', 'algo', 'call', 'output'],
    write: [['Impact of your program', 'Describe one beneficial effect and one possible harmful effect of your password checker. Then explain how your program protects the user\'s privacy.',
      'One benefit is ___. A possible harm is ___, for example ___. My program protects privacy by ___.']] },

  { id: 'cap', unit: 6, after: '6.4', icon: '🏆', title: 'Create Task Capstone', tagline: 'Your own program with every Create task requirement', capstone: true,
    skills: ['Everything from Units 1 to 5', 'Input, a list and your own procedure', 'Testing', 'Project Reference', 'Written responses'] }
];
CSPC.project = id => CSPC.PROJECTS.find(p => p.id === id);
CSPC.projectsAfter = lessonId => CSPC.PROJECTS.filter(p => p.after === lessonId);
})(typeof window !== 'undefined' ? window : globalThis);
