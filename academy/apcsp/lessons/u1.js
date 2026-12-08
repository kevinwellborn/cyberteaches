// AP CSP Classroom Edition · Unit 1: Creative Development. All writing is original CyberTeaches content.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat, browser, table, paper, note, code (AP-style pseudocode; lines starting with // are comments).
// q/a/items text is raw HTML: write code with angle brackets only inside scenes or spot lines (those are escaped).
// teacher = the lesson plan, slides and classwork built by tools/teacher-resources/apcsp-build.js.
(function(CSPC){
CSPC.lesson({
  id: '1.1', title: 'Collaboration', tagline: 'Computing innovations, diverse teams, pair programming and feedback',
  goal: 'Explain why computing innovations are built by teams, how diverse perspectives reduce bias, and how pair programming, collaboration tools and feedback make programs better.',
  learn: [
    { h: 'What is a computing innovation?', html: `<p>A <b>computing innovation</b> is a new or improved product, service or idea that has a <b>computer program</b> as a key part of how it works.</p>
      <ul><li><b>Physical:</b> a fitness tracker, a self-driving car, a smart doorbell.</li>
      <li><b>Software:</b> a video game, a photo app, a school learning site.</li>
      <li><b>Ideas and services:</b> online shopping, ride sharing, streaming music.</li></ul>
      <p>A plain paper notebook is not a computing innovation. A notes app that syncs to your phone is.</p>` },
    { h: 'Why teams build better programs', html: `<p>Almost every app you use was built by a <b>team</b>. When people with different backgrounds, skills and experiences work together, they bring <b>diverse perspectives</b>.</p>
      <p>Diverse teams notice problems one person would miss, think of more ideas, and help <b>reduce bias</b> so the program works well for more kinds of people.</p>`,
      tip: 'Example: a team that includes a person who uses a screen reader will notice right away when buttons have no labels.' },
    { h: 'Pair programming', html: `<p>In <b>pair programming</b>, two people work on one program at one computer:</p>
      <ul><li>The <b>driver</b> types the code and focuses on the line being written.</li>
      <li>The <b>navigator</b> reviews each line, catches mistakes and thinks ahead about the plan.</li></ul>
      <p>Partners <b>switch roles often</b>, for example every 10 to 15 minutes, so both people learn and both stay involved.</p>`,
      scene: { chat: [['Navigator', 'Wait, your loop starts at 0, but the list starts at index 1.'], ['Driver', 'Good catch! Changing it to 1 now.'], ['Navigator', 'Next we need to test it with an empty list.']] } },
    { h: 'Working together well', html: `<p>Teams use <b>collaboration tools</b> like shared documents, chat, video calls and shared code that saves every version. These let people work together even when they are in different places.</p>
      <p>Good teammates use <b>interpersonal skills</b>: clear communication, listening, building agreement (consensus), and solving conflicts respectfully.</p>
      <p>Teams also gather <b>feedback</b> from users and teammates, then use it to improve the program. Good feedback is <b>specific</b>, kind, and focused on the work, not the person.</p>`,
      scene: { note: 'Specific: "The Save button is hard to find on a phone. Could it go at the top?"\nNot helpful: "Your app is bad."' } }
  ],
  vocab: [['computing innovation', 'a new or improved product, service or idea that uses a computer program as a key part', 'innovación informática'],
    ['collaboration', 'people working together to reach the same goal', 'colaboración'],
    ['diverse perspectives', 'different points of view from people with different backgrounds and experiences', 'perspectivas diversas'],
    ['bias', 'an unfair preference that can make a program work better for some people than for others', 'sesgo'],
    ['pair programming', 'two people writing one program together: a driver types and a navigator reviews', 'programación en pareja'],
    ['driver', 'in pair programming, the person who types the code', 'conductor (quien escribe)'],
    ['navigator', 'in pair programming, the person who reviews the code and plans ahead', 'navegador (quien revisa)'],
    ['feedback', 'comments from users or teammates used to improve a program', 'retroalimentación']],
  frames: ['A computing innovation is ___ because it uses a program to ___.', 'Diverse teams help because ___.', 'As the navigator, I will ___.', 'My feedback is: ___ could be better because ___.'],
  recap: 'Teams with diverse perspectives build better, less biased computing innovations. Pair up (driver + navigator, switch often), use collaboration tools, and give specific, kind feedback.',
  challenges: [
    { t: 'sort', q: 'Is it a computing innovation? Sort each one.', bins: ['Computing innovation', 'Not a computing innovation'],
      items: [['A smartwatch that counts your steps and heart rate', 0], ['A wooden pencil', 1], ['A music app that suggests songs you might like', 0],
        ['An online store that tracks your package', 0], ['A paper map of your city', 1], ['A plastic water bottle', 1]],
      why: 'A computing innovation needs a computer program as a key part of how it works. The smartwatch, the music app and the online store all depend on programs. The pencil, paper map and bottle do not.' },
    { t: 'mc', q: 'A school is building an app for students to report broken lockers. Which team is most likely to build an app that works well for <b>all</b> students?',
      a: ['Three seniors who are all on the robotics team', 'Students from different grades, including a student who uses a wheelchair and a student who is learning English', 'One expert programmer working alone so there are no disagreements', 'The two fastest typists in the class'], c: 1,
      no: { 2: 'Working alone avoids disagreements, but one person misses problems that other people would notice.' },
      why: 'Diverse perspectives help a team notice needs and problems that a group of very similar people would miss, which reduces bias in the app.' },
    { t: 'sort', q: 'Driver or navigator? Sort each job in pair programming.', bins: ['Driver', 'Navigator'],
      items: [['Types the code on the keyboard', 0], ['Reviews each line as it is written', 1], ['Thinks ahead about the next step of the plan', 1],
        ['Focuses on writing the current line correctly', 0], ['Spots a typo and points it out', 1]],
      why: 'The driver controls the keyboard and focuses on the current line. The navigator watches, reviews, catches mistakes and keeps the big plan in mind.' },
    { t: 'mc', scene: { chat: [['Ana (driver)', 'I\'ve been typing for the whole class period. I think I\'m fast, so I should keep going.'], ['Leo (navigator)', 'Okay... I guess I\'ll just watch.']] },
      q: 'What should Ana and Leo do to follow good pair programming practice?', a: ['Keep going, since Ana types faster', 'Leo should leave and work on his own program', 'Switch roles regularly so both partners drive and navigate', 'Ana should stop talking to Leo so she can focus'], c: 2,
      why: 'Partners should switch roles often. That way both people learn, both stay involved, and both understand the whole program.' },
    { t: 'multi', q: 'Which are benefits of collaboration when developing a program? Choose all that apply.',
      a: ['Teammates catch errors that one person might miss', 'More ideas to choose from', 'Different perspectives help reduce bias', 'The program never has any bugs', 'Team members can share and learn skills from each other', 'Nobody has to communicate'],
      c: [0, 1, 2, 4], why: 'Collaboration brings more ideas, catches more errors, reduces bias and helps people learn from each other. It does not guarantee a program with no bugs, and it needs more communication, not less.' },
    { t: 'spot', title: 'Find the helpful feedback', q: 'A classmate tested your quiz app and left these comments. Tap every comment that is <b>specific, useful feedback</b>.',
      lines: ['This is boring.', 'On question 3, the Next button covers the answer choices on my phone.', 'I like it!', 'The timer starts before the question appears, so I lost 2 seconds every time.', 'You should just make a different app.', 'It would help to show which answer was right after I pick one.'],
      c: [1, 3, 5], hint: 'Useful feedback names a specific part of the app and what happened or what could change.',
      why: 'Helpful feedback is specific: it says where the problem is, what happened, or what to try. Comments like "This is boring" or "I like it!" are too general to act on.' },
    { t: 'mc', q: 'A team is spread across three cities and is writing one program together. Which tool would help them most?',
      a: ['A shared code space that saves every version and shows who changed what', 'Emailing paper printouts of the code', 'Each person writing the whole program alone and picking the best one at the end', 'Waiting until they can meet in person'], c: 0,
      why: 'Online collaboration tools, like a shared code space with version history, let teammates work together from different places and see every change.' },
    { t: 'order', q: 'Put these steps for using feedback to improve a program in a sensible order.',
      items: ['Share a working version of the program with users', 'Collect their feedback', 'Decide which changes matter most', 'Update the program', 'Test the new version and ask for feedback again'],
      why: 'Teams share the program, gather feedback, choose the most important changes, make them, and then test and ask again. Improving a program is a repeating cycle.' },
    { t: 'mc', scene: { chat: [['Maya', 'I think the game should have a timer.'], ['Jordan', 'No, timers stress people out. No timer!'], ['Maya', 'Fine, then I\'m not helping anymore.']] },
      q: 'Which response would best help this team solve the conflict?', a: ['Vote immediately and ignore whoever loses', 'Listen to both reasons, then look for a compromise, like an optional timer', 'Let the person who talks loudest decide', 'Split up and make two separate games'], c: 1,
      why: 'Good teams solve conflict by listening, understanding each reason and building agreement (consensus). An optional timer meets both needs.' },
    { t: 'mc', scene: { code: '// Calculates the total cost of the items in the cart\n// Code for the tax step was adapted from Priya\'s project, with permission\ntotal ← 0\nFOR EACH price IN cart\n{\n   total ← total + price\n}\ntotal ← total * 1.08\nDISPLAY(total)' },
      q: 'The lines that start with // are comments. How do these comments help the team?', a: ['They make the program run faster', 'They explain what the code does and give credit to the person whose code was used', 'They hide the code from other teammates', 'They are required for the program to work'], c: 1,
      why: 'Comments are notes for people, not instructions for the computer. They explain what code does so teammates can understand it, and they give credit when you use or adapt someone else\'s code.' },
    { t: 'type', q: 'In pair programming, which partner reviews the code, catches mistakes and thinks about the plan? Type the role.', ans: ['navigator', 'the navigator'], ph: 'one word',
      near: ['driv', 'The driver types. Which role watches and reviews?'], hint: 'It is like the person in the passenger seat who reads the map.',
      why: 'The navigator reviews each line, catches mistakes and keeps the big plan in mind while the driver types.' },
    { t: 'mc', q: 'AP-style: A company tests its new voice assistant only with employees from one region, who all speak with the same accent. After release, many users say it does not understand them. Which change would most likely have prevented this problem?',
      a: ['Making the app download faster', 'Including people with many different accents and backgrounds when designing and testing the app', 'Adding more colors to the app screen', 'Releasing the app to fewer people'], c: 1,
      why: 'Testing with a diverse group of users brings in different perspectives. That would have shown early that the assistant did not work for many accents, so the team could fix the bias before release.' }
  ],
  teacher: {
    overview: 'Computing innovations are almost always built by teams. Students learn what makes something a computing innovation, why diverse perspectives lead to better and less biased programs, and how developers work together: pair programming with a driver and a navigator, online collaboration tools, interpersonal skills for resolving conflict, and giving and using specific feedback. This lesson sets up the team routines students will use all year.',
    objectives: ['Define a computing innovation and classify examples as physical, software or idea-based.', 'Explain how diverse perspectives on a team help avoid bias and lead to better solutions.',
      'Describe the driver and navigator roles in pair programming and why partners switch often.', 'Choose collaboration tools and interpersonal strategies that fit a team situation.', 'Give specific, kind feedback and explain how teams use feedback to improve a program.'],
    skills: [['Computational solution design', 'investigate the needs of different users before building a solution'], ['Responsible computing', 'collaborate in the development of programs'], ['Computing innovations', 'explain how a computing innovation is designed and who it affects']],
    csta: ['3A-AP-22', '3A-AP-19', '3A-IC-25'], cte: ['9.0', '2.0', '5.0'],
    wida: ['discuss team roles with a partner using the sentence frames', 'explain orally why a diverse team builds a better app', 'write specific feedback using the frame "___ could be better because ___."'],
    warmup: { title: 'Who built it?', scene: { note: 'Think of an app you use every day.\nDid one person build it, or a team?\nWhat kinds of people would you want on that team?' },
      prompt: 'Write your app and three kinds of people you would put on its team. Share with a partner.', reveal: 'Popular apps are built by teams of designers, programmers, testers and people who understand the users. Different kinds of people notice different needs.' },
    teach: [
      { kicker: 'Big idea', title: 'Computing innovations', html: '<p>A <b>computing innovation</b> includes a <b>computer program</b> as a key part of how it works.</p><p>It can be <b>physical</b> (a smartwatch), <b>software</b> (a game) or an <b>idea or service</b> (online shopping).</p>', note: 'Quick check: thumbs up or down. A paper calendar? A calendar app that sends reminders?' },
      { kicker: 'Why teams', title: 'Diverse perspectives reduce bias', cards: [['More ideas', 'Different people think of different solutions'], ['Fewer blind spots', 'Teammates notice problems you would miss'], ['Less bias', 'The program works for more kinds of people'], ['Shared skills', 'People learn from each other']], note: 'Ask: what could go wrong if only one kind of person designs an app used by millions?' },
      { kicker: 'How to pair', title: 'Pair programming', cards: [['Driver', 'Types the code and focuses on the current line'], ['Navigator', 'Reviews each line, catches mistakes, plans ahead'], ['Switch', 'Trade roles every 10 to 15 minutes'], ['Talk', 'Think out loud so your partner can follow']], note: 'Model it: you drive, a student navigates for one minute, then switch.' },
      { kicker: 'Working together', title: 'Tools, skills and feedback', cards: [['Collaboration tools', 'Shared documents, chat, video calls, shared code with version history'], ['Interpersonal skills', 'Communicate, listen, build consensus, resolve conflict'], ['Feedback', 'Specific, kind and about the work, not the person'], ['Give credit', 'Comment where code came from when you use or adapt it']], note: 'AP questions often ask which practice best helps a team. The answer usually involves diverse input, feedback or clear communication.' }
    ],
    guided: { title: 'Helpful or not?', items: [['"Your app is bad."', 'Not helpful: not specific'], ['"The font is too small to read on a phone. Try making it bigger."', 'Helpful: specific with a suggestion'], ['"I couldn\'t find how to log out."', 'Helpful: names a real problem'], ['"Just start over."', 'Not helpful: no reason or detail']] },
    misconceptions: ['"The best programs are made by one genius." Almost all computing innovations are built and improved by teams.', '"The navigator is just watching." The navigator reviews, catches errors and plans, which is real work.', '"Feedback means criticism." Good feedback is specific and kind, and it can point out what works well too.'],
    career: 'Software engineers, UX designers and product managers work in teams every day: they pair program, review each other\'s code, and test their apps with real users before release.',
    exit: { scene: { chat: [['Sam', 'I\'ll type and you just sit there.'], ['Rio', 'Can I help find bugs?']] },
      qs: ['What role should Rio take?', 'Name one benefit of a diverse team.', 'Write one piece of specific feedback for any app you use.'], a: 'Navigator, and they should switch roles often · more ideas, fewer blind spots or less bias · any comment that names a specific part and a change.' },
    classwork: {
      A: { title: 'Computing innovation or not?', skill: 'Computing innovations', instr: 'Decide if each item is a computing innovation. If it is, write what the program does.', cols: ['Item', 'Computing innovation? (yes / no)', 'What the program does'],
        rows: [['A ride-sharing app', 'Yes', 'Matches riders with nearby drivers and shows the route and price'], ['A paper flash card', 'No', 'No program'], ['A smart thermostat', 'Yes', 'Learns your schedule and changes the temperature automatically'],
          ['A video streaming service', 'Yes', 'Stores videos and recommends shows based on what you watched'], ['A bicycle', 'No', 'No program (unless it has a computer, like an e-bike display)']] },
      B: { title: 'Build a diverse team', skill: 'Computational solution design', scene: { note: 'Your class is designing an app that helps students find their bus each afternoon.\nSome students ride different buses, some are new to the school, some are learning English,\nand some have a visual impairment.' },
        qs: [['List three different kinds of people you want on the design team or as testers. Explain why for each.', 3, 'Any three with reasons, for example: a student who rides the bus (knows the real problem), an English learner (checks the app is easy to read or offers other languages), a student with a visual impairment (checks the app works with a screen reader and large text), a new student (checks it is easy to learn).'], ['Describe one problem the app might have if the team were all the same kind of person.', 2, 'For example: the app could be English-only, use tiny text or colors only, or assume everyone already knows the bus numbers, so it would not work well for many students (bias).']] },
      C: { title: 'What should the team do?', skill: 'Responsible computing', instr: 'Write what the team should do and why.',
        items: [['In a pair, one partner has typed the whole time and the other is bored.', 'Switch roles every 10 to 15 minutes so both partners drive and navigate and both learn.'], ['Two teammates disagree about the app\'s color scheme and stop talking.', 'Listen to each other\'s reasons, then build consensus, for example by testing both options with users.'], ['A tester says, "The app is confusing."', 'Ask follow-up questions to get specific feedback: which screen, what they tried, and what they expected.']] },
      D: [
        { q: 'Which of the following best describes a benefit of having people with diverse backgrounds on a programming team?', a: ['The team will finish the program without any bugs.', 'The team is more likely to notice the needs of different users and reduce bias.', 'The team will not need to test the program.', 'The team will need fewer members.'], c: 1 },
        { q: 'In pair programming, what is the main job of the navigator?', a: ['Typing all of the code', 'Reviewing the code as it is written and planning the next steps', 'Testing the program after the driver finishes it', 'Writing a separate version of the program'], c: 1 },
        { q: 'Which of the following is a computing innovation?', a: ['A printed dictionary', 'A wristband that tracks sleep and sends data to an app', 'A wooden chair', 'A paper ticket for a concert'], c: 1 },
        { q: 'A developer uses part of a classmate\'s program in her own project. Which action is most appropriate?', a: ['Use it without telling anyone', 'Change the variable names so no one notices', 'Ask permission and give credit in a comment in the code', 'Delete the classmate\'s copy'], c: 2 }
      ],
      reflect: ['Think of a time you worked in a group. What did one teammate notice that you did not?', 'Answers vary. Look for a specific example of a different perspective that improved the result.'],
      E: { pics: [['👩‍💻⌨️ The person who types the code is the…', ['driver', 'navigator', 'user'], 0], ['👥🌍 A team with people from different backgrounds has…', ['diverse perspectives', 'more bugs', 'no feedback'], 0]],
        bank: ['navigator', 'feedback', 'team', 'bias'], frames: [['The ___ reviews the code and plans ahead.', 'navigator'], ['Most apps are built by a ___, not one person.', 'team'], ['Diverse teams help reduce ___ in programs.', 'bias'], ['Users give ___ so we can improve the app.', 'feedback']] }
    }
  }
});
CSPC.lesson({
  id: '1.2', title: 'Program Function and Purpose', tagline: 'Why programs exist, and how inputs, events and outputs make them work',
  goal: 'Describe the purpose of a computing innovation, and explain how a program behaves by naming its inputs, events and outputs.',
  learn: [
    { h: 'Why do we write programs?', html: `<p>Every computing innovation has a <b>purpose</b>: the reason it was made. Most programs are made to <b>solve a problem</b> (a map app finds the fastest route) or for <b>creative expression</b> (a drawing app or a music maker).</p>
      <p>Knowing the purpose helps developers make good choices and helps users understand what a program is for.</p>` },
    { h: 'What is a program?', html: `<p>A <b>program</b> is a set of instructions, called <b>statements</b>, that a computer follows to do a task. A small piece of a program is called a <b>code segment</b>.</p>
      <p>A program's <b>behavior</b> is what it does while it runs, and how it responds to the user. We usually describe behavior by what goes <b>in</b> and what comes <b>out</b>.</p>`,
      scene: { code: '// A tiny program: ask for a name, then greet the user\nname ← INPUT()\nDISPLAY("Hello, ")\nDISPLAY(name)' } },
    { h: 'Inputs and outputs', html: `<p><b>Input</b> is data sent to a program. It can come from a user or from another program, in many forms:</p>
      <ul><li><b>Text:</b> typing a search.</li><li><b>Tactile (touch):</b> tapping a screen or pressing a button.</li><li><b>Audio:</b> talking to a voice assistant.</li><li><b>Visual:</b> a camera scanning a QR code.</li></ul>
      <p><b>Output</b> is data sent from a program: text or images on the screen, sound, a vibration, or data sent to another device.</p>`,
      tip: 'Outputs usually depend on the inputs and on what the program already knows, like your saved settings.' },
    { h: 'Events drive many programs', html: `<p>An <b>event</b> is an action that makes something happen in a program: a click, a key press, a tap, or a timer going off.</p>
      <p>In <b>event-driven programming</b>, parts of the code run only when their event happens. A game waits for you to press a key; then the code for that key runs. Nothing runs in a fixed order from top to bottom.</p>
      <p class="muted">Real languages write events in different ways. This course shows them as <code>WHEN ... IS CLICKED</code>.</p>`,
      scene: { code: 'WHEN jumpButton IS CLICKED\n{\n   player ← jump(player)\n   DISPLAY("Boing!")\n}' } }
  ],
  vocab: [['purpose', 'the reason a program or computing innovation was made', 'propósito'], ['program', 'a set of instructions (statements) a computer follows', 'programa'],
    ['code segment', 'a small part of a program', 'segmento de código'], ['behavior', 'what a program does while it runs and how it responds to the user', 'comportamiento'],
    ['input', 'data sent to a program, from a user or another program', 'entrada'], ['output', 'data sent from a program, like text, images or sound', 'salida'],
    ['event', 'an action, like a click or key press, that makes code run', 'evento'], ['event-driven', 'a program where code runs when events happen', 'basado en eventos']],
  frames: ['The purpose of this app is to ___.', 'One input is ___. One output is ___.', 'When the user ___, the program ___.'],
  recap: 'Programs have a purpose: to solve a problem or to express creativity. Describe a program\'s behavior with its inputs, events and outputs.',
  challenges: [
    { t: 'sort', q: 'What is the main purpose of each program?', bins: ['Solve a problem', 'Creative expression'],
      items: [['A bus app that shows when your bus will arrive', 0], ['An app for composing your own songs', 1], ['A calculator for splitting a restaurant bill', 0],
        ['A program that turns your photos into cartoon art', 1], ['A homework planner that reminds you of due dates', 0]],
      why: 'Programs that make a task easier or answer a question solve a problem. Programs mainly for making art, music or stories are for creative expression.' },
    { t: 'sort', q: 'Input or output? Sort each one for a smart speaker.', bins: ['Input', 'Output'],
      items: [['You say "What is the weather today?"', 0], ['The speaker answers out loud', 1], ['You press the volume button', 0], ['The light ring glows blue', 1], ['The speaker plays a song', 1]],
      why: 'Inputs go into the program (your voice, a button press). Outputs come out of it (speech, light, music).' },
    { t: 'mc', q: 'A student taps the "Like" button on a photo and the heart turns red. What is the <b>event</b>?', a: ['The heart turning red', 'Tapping the Like button', 'The photo itself', 'The app\'s purpose'], c: 1,
      no: { 0: 'The heart turning red is the output. What action made the code run?' },
      why: 'The tap is the event. It triggers the code that changes the heart to red, which is the output.' },
    { t: 'multi', q: 'Which of these are inputs to a program? Choose all that apply.', a: ['Scanning a QR code with the camera', 'Typing a password', 'Shaking the phone to undo', 'A picture shown on the screen', 'Speaking a voice command', 'A sound the app plays'],
      c: [0, 1, 2, 4], why: 'Camera images, typed text, motion and voice are inputs: data going into the program. A picture on screen and a sound the app plays are outputs.' },
    { t: 'mc', scene: { code: 'WHEN key "space" IS PRESSED\n{\n   score ← score + 1\n   DISPLAY(score)\n}' },
      q: 'When does the code inside this block run?', a: ['Once, when the program starts', 'Over and over, forever', 'Every time the space key is pressed', 'Only when the score reaches 1'], c: 2,
      why: 'This is event-driven code. The statements inside run every time the event happens: a press of the space key.' },
    { t: 'mc', q: 'Which statement best describes a program\'s <b>behavior</b>?', a: ['The color of the computer it runs on', 'How the program works while it runs and how it responds to the user', 'The number of lines of code', 'The name of the programmer'], c: 1,
      why: 'Behavior is what a program does when it runs: how it reacts to inputs and events and what outputs it gives.' },
    { t: 'order', q: 'A user buys a song in a music app. Put what happens in order.',
      items: ['The user taps "Buy"', 'The tap event runs the purchase code', 'The program checks the user\'s account', 'The app displays "Song added to your library"'],
      why: 'An input event (the tap) starts the code, the program does its work, and then it gives an output.' },
    { t: 'spot', title: 'Find the inputs', mono: true, q: 'Tap every line of this program that gets <b>input</b>.',
      lines: ['age ← INPUT()', 'DISPLAY("How many friends are coming?")', 'friends ← INPUT()', 'total ← (friends + 1) * 12', 'DISPLAY("Ticket cost:")', 'DISPLAY(total)'],
      c: [0, 2], hint: 'INPUT() is how the program gets data from the user.',
      why: 'The two lines with INPUT() get data from the user. The DISPLAY lines are outputs, and the line with total is a calculation.' },
    { t: 'mc', q: 'A weather app shows a different forecast in different cities, even though everyone presses the same "Forecast" button. Why?', a: ['The app is broken', 'The output depends on input like the user\'s location, not just on the button press', 'Buttons send random numbers', 'Outputs never depend on inputs'], c: 1,
      why: 'Outputs depend on inputs. Here the program also uses the location (an input from the phone\'s GPS), so each city gets its own forecast.' },
    { t: 'type', q: 'A click, a key press or a timer going off is called an ___. Type the word.', ans: ['event', 'an event', 'events'], ph: 'one word',
      near: ['input', 'Close. It is an input, but the action that triggers code has a special name.'], hint: 'In event-driven programming, code waits for one of these.',
      why: 'An event is an action that triggers code to run.' },
    { t: 'sort', q: 'Match each part of a video game to its role.', bins: ['Input', 'Event', 'Output'],
      items: [['The player moves the joystick to the left', 0], ['A timer reaches zero', 1], ['"Game over" appears on screen', 2], ['The controller vibrates', 2]],
      why: 'Moving the joystick sends data in (input). A timer reaching zero is an event that triggers code. Text on screen and vibration are outputs.' },
    { t: 'mc', q: 'AP-style: Which of the following best explains why it is helpful for a programmer to understand the purpose of a computing innovation?',
      a: ['It makes the program run faster on every computer', 'It helps the programmer design a program that meets the needs of its users', 'It means the program will not need any input', 'It removes the need to test the program'], c: 1,
      why: 'Knowing the purpose (the problem it solves or what it creates) guides design choices so the program actually does what users need.' }
  ],
  teacher: {
    overview: 'Students learn that every computing innovation has a purpose, either solving a problem or enabling creative expression, and that we describe a program by its behavior. They identify inputs in many forms (text, touch, audio, visual), outputs, and events, and read simple event-driven code in AP-style pseudocode. This vocabulary is used in every later unit and on the Create performance task.',
    objectives: ['Describe the purpose of a computing innovation as solving a problem or creative expression.', 'Define program, statement, code segment and behavior.',
      'Identify inputs in different forms (text, tactile, audio, visual) and outputs.', 'Explain how events trigger code in event-driven programs.', 'Describe a program\'s behavior in terms of its inputs, events and outputs.'],
    skills: [['Computational solution design', 'describe the purpose of a program and the problem it solves'], ['Code analysis', 'explain how a code segment behaves when an event happens'], ['Computing innovations', 'identify the inputs and outputs of a computing innovation']],
    csta: ['3A-AP-16', '3A-AP-17', '3A-AP-23'], cte: ['5.0', '4.0', '2.0'],
    wida: ['describe the inputs and outputs of an app to a partner', 'explain orally how an event makes code run', 'write a sentence using "When the user ___, the program ___."'],
    warmup: { title: 'What goes in, what comes out?', scene: { note: 'Think about a vending machine.\nWhat do you put in or press?\nWhat comes out?' },
      prompt: 'List two inputs and two outputs of a vending machine. Then do the same for one app on your phone.', reveal: 'Inputs: money, a button press. Outputs: a snack, change, a message on the screen. Apps work the same way: inputs go in, the program decides, outputs come out.' },
    teach: [
      { kicker: 'Big idea', title: 'Programs have a purpose', html: '<p>Computing innovations are made to <b>solve a problem</b> or for <b>creative expression</b>.</p><p>The purpose guides how the program is designed.</p>', note: 'Ask students to name an app and its purpose in one sentence.' },
      { kicker: 'Words', title: 'Program, code segment, behavior', cards: [['Program', 'A set of instructions (statements) the computer follows'], ['Code segment', 'A small part of a program'], ['Behavior', 'What the program does while it runs'], ['Describe it', 'With its inputs and outputs']], note: 'AP questions describe behavior in words; students must match it to code.' },
      { kicker: 'In and out', title: 'Inputs and outputs', cards: [['Text input', 'Typing a search'], ['Tactile input', 'Tapping, clicking, pressing'], ['Audio / visual input', 'Voice, camera, QR code'], ['Output', 'Screen, sound, vibration, data sent away']], note: 'Have students point to an input and an output in a familiar app.' },
      { kicker: 'Events', title: 'Event-driven programs', cards: [['Event', 'A click, key press, tap or timer'], ['Event-driven', 'Code runs when its event happens'], ['Example', 'WHEN jumpButton IS CLICKED, the jump code runs'], ['Not top to bottom', 'Order depends on what the user does']], note: 'Model a game: students act as code that runs only when you clap (the event).' }
    ],
    guided: { title: 'Input, event or output?', items: [['Typing your name into a form', 'Input'], ['A timer ending a quiz', 'Event'], ['A map showing your route', 'Output'], ['Pressing the "Send" button', 'Event (and tactile input)']] },
    misconceptions: ['"Programs always run top to bottom." Event-driven code runs when events happen.', '"Input only means typing." Touch, voice, camera and sensors are inputs too.', '"Output is only what you see." Sound, vibration and data sent to other programs are outputs too.'],
    career: 'App developers and game designers plan every screen by asking: what can the user do (inputs and events), and what should happen next (outputs)?',
    exit: { scene: { note: 'A fitness app counts your steps and buzzes when you reach 10,000.' },
      qs: ['What is the purpose of the app?', 'Name one input and one output.', 'What event makes the phone buzz?'], a: 'To help people stay active (solve a problem) · input: steps from the motion sensor; output: the buzz or the step count on screen · reaching 10,000 steps.' },
    classwork: {
      A: { title: 'Purpose, inputs and outputs', skill: 'Computing innovations', instr: 'For each program, write its purpose and one input and one output.', cols: ['Program', 'Purpose', 'One input', 'One output'],
        rows: [['A navigation app', 'Solve a problem: find a route', 'The address you type or say', 'Directions on the map and spoken turns'], ['A drawing app', 'Creative expression', 'Finger or stylus on the screen', 'Lines and colors on the screen'],
          ['A school attendance scanner', 'Solve a problem: record who is at school', 'The student ID card scanned by the camera', 'A green check and a saved record'], ['A karaoke app', 'Creative expression and fun', 'The singer\'s voice (audio)', 'Lyrics on screen and a score']] },
      B: { title: 'Read the event code', skill: 'Code analysis', scene: { code: 'WHEN startButton IS CLICKED\n{\n   DISPLAY("Get ready!")\n   seconds ← 3\n}\nWHEN key "r" IS PRESSED\n{\n   seconds ← 0\n   DISPLAY("Reset")\n}' },
        qs: [['Name the two events in this program and what each one does.', 3, 'Clicking startButton displays "Get ready!" and sets seconds to 3. Pressing the r key sets seconds to 0 and displays "Reset".'], ['A user clicks start, then presses r. What is displayed, in order?', 2, '"Get ready!" then "Reset".']] },
      C: { title: 'Describe the behavior', skill: 'Computational solution design', instr: 'Describe what the program does using "When the user ___, the program ___."',
        items: [['A music app with a heart button', 'When the user taps the heart, the program saves the song to the favorites list and turns the heart red.'], ['A quiz game with a timer', 'When the timer reaches zero, the program ends the question and shows the right answer.'], ['A translation app', 'When the user speaks a sentence, the program shows and says the sentence in another language.']] },
      D: [
        { q: 'Which of the following is an example of an event in a program?', a: ['A variable that stores a score', 'A user clicking a button', 'A list of names', 'The program\'s title'], c: 1 },
        { q: 'A photo app lets users add stickers to their pictures for fun. What is the main purpose of this app?', a: ['To solve a math problem', 'Creative expression', 'To store passwords', 'To test hardware'], c: 1 },
        { q: 'Which of the following best describes the output of a program?', a: ['Data sent from the program, such as text on a screen or a sound', 'The code the programmer types', 'The keyboard the user presses', 'The time it takes to write the program'], c: 0 },
        { q: 'A program displays a message only when the user presses the Enter key. Which describes this program?', a: ['It has no inputs', 'It is event-driven', 'It runs only once and stops', 'It has no outputs'], c: 1 }
      ],
      reflect: ['Pick an app you use. Describe its purpose and one event it responds to.', 'Answers vary. Look for a clear purpose (problem or creative expression) and a real event, such as a tap or a key press, with what it triggers.'],
      E: { pics: [['⌨️ Typing your name into an app is an…', ['input', 'output', 'event'], 0], ['🔊 A song playing from the app is an…', ['input', 'output', 'event'], 1]],
        bank: ['input', 'output', 'event', 'purpose'], frames: [['A tap or a click is an ___.', 'event'], ['The ___ of a map app is to find a route.', 'purpose'], ['Text on the screen is an ___.', 'output'], ['My voice command is an ___.', 'input']] }
    }
  }
});

CSPC.lesson({
  id: '1.3', title: 'Program Design and Development', tagline: 'Investigate, design, prototype, test: iterative and incremental development',
  goal: 'Describe how programs are developed in steps that repeat, how teams find out what users need, and how documentation and credit keep a program understandable.',
  learn: [
    { h: 'A development process', html: `<p>Programs are not written all at once. Developers follow a <b>development process</b> with phases like these:</p>
      <ul><li><b>Investigate and reflect:</b> learn what users need and what the program must do.</li><li><b>Design:</b> plan the program, often with sketches, flowcharts or storyboards.</li>
      <li><b>Prototype:</b> build a simple working version.</li><li><b>Test:</b> try it, find problems and gather feedback.</li></ul>
      <p>Then the team goes back and repeats. That is why we call the process a cycle.</p>` },
    { h: 'Iterative and incremental', html: `<p>An <b>iterative</b> process repeats the cycle: build, test, get feedback, improve, and build again. Each pass is an <b>iteration</b>.</p>
      <p>An <b>incremental</b> process builds the program in small pieces. The team finishes and tests one piece, then adds the next, so problems are caught early while the program is small.</p>`,
      tip: 'Most teams do both: they add one small piece at a time and improve each piece through several iterations.' },
    { h: 'Find out what users need', html: `<p>Before building, teams <b>investigate</b> the problem. They collect <b>requirements</b>: what the program must do and any limits it must meet (its <b>constraints</b>, like "must work on a phone" or "must be free").</p>
      <p>Ways to investigate: <b>interviews</b> and <b>surveys</b> of users, <b>observing</b> people use a current tool, and testing <b>prototypes</b> with them.</p>
      <p>The written list of what the program must do is called a <b>program specification</b>.</p>` },
    { h: 'Document and give credit', html: `<p><b>Program documentation</b> is a written description of how a program or code segment works and how to use it. <b>Comments</b> are documentation written inside the code. The computer ignores them; people read them.</p>
      <p>Good documentation helps teammates (and your future self) understand the code. Write it <b>while</b> you build, not only at the end.</p>
      <p>When you use code someone else wrote, <b>give credit</b> in a comment: say where it came from or who wrote it.</p>`,
      scene: { code: '// Finds the highest score in the list scores\n// The loop idea was adapted from the class example by Ms. Lee\nhigh ← scores[1]\nFOR EACH s IN scores\n{\n   IF (s > high)\n   {\n      high ← s\n   }\n}\nDISPLAY(high)' } }
  ],
  vocab: [['development process', 'the steps used to plan, build and improve a program', 'proceso de desarrollo'], ['iterative', 'repeating the cycle of building, testing and improving', 'iterativo'],
    ['incremental', 'building a program in small pieces, one at a time', 'incremental'], ['prototype', 'a simple early version used to test ideas', 'prototipo'],
    ['requirements', 'what a program must do and the limits it must meet', 'requisitos'], ['program specification', 'a written description of what a program must do', 'especificación del programa'],
    ['program documentation', 'a written description of how a program works and how to use it', 'documentación del programa'], ['comment', 'a note in the code for people; the computer ignores it', 'comentario']],
  frames: ['First the team ___, then they ___.', 'This process is iterative because ___.', 'This comment explains ___.'],
  recap: 'Develop programs in cycles: investigate, design, prototype, test, repeat (iterative), adding small pieces at a time (incremental). Document while you build and give credit for code you use.',
  challenges: [
    { t: 'order', q: 'Put the phases of one development cycle in a sensible order.', items: ['Investigate what users need', 'Design a plan', 'Build a prototype', 'Test it and gather feedback'],
      why: 'Teams first find out what is needed, then plan, then build a simple version, then test it. Then the cycle starts again.' },
    { t: 'mc', q: 'A team builds a game, tests it with friends, changes the controls, tests again, and repeats until players are happy. What kind of process is this?', a: ['Iterative', 'Random', 'One-time', 'Event-driven'], c: 0,
      why: 'Repeating the cycle of building, testing and improving is an iterative process.' },
    { t: 'mc', q: 'A developer builds a chat app by first making only the login screen work and testing it, then adding sending messages, then adding photos. What kind of development is this?', a: ['Incremental', 'Undocumented', 'Event-driven', 'Parallel'], c: 0,
      why: 'Building and testing one small piece at a time is incremental development.' },
    { t: 'sort', q: 'Which phase is each activity part of?', bins: ['Investigate', 'Design', 'Prototype', 'Test'],
      items: [['Surveying students about what they want in a club app', 0], ['Drawing a storyboard of each screen', 1], ['Building a simple version that works', 2], ['Watching users try it and noting where they get stuck', 3]],
      why: 'Surveys investigate needs, storyboards are design, a simple working version is a prototype, and watching users try it is testing.' },
    { t: 'multi', q: 'Which are good ways to investigate what users need? Choose all that apply.', a: ['Interview people who will use the program', 'Send a short survey', 'Observe people using the current tool', 'Guess, since you know best', 'Let users try an early prototype'],
      c: [0, 1, 2, 4], why: 'Interviews, surveys, observing users and testing prototypes all collect real information. Guessing skips the users entirely.' },
    { t: 'mc', scene: { code: '// Converts a temperature from Celsius to Fahrenheit\nf ← (c * 9 / 5) + 32\nDISPLAY(f)' },
      q: 'What happens to the first line when the program runs?', a: ['The computer runs it like the other lines', 'The computer ignores it; it is a comment for people', 'It causes an error', 'It is shown to the user'], c: 1,
      why: 'Comments are documentation for people. The computer skips them when the program runs.' },
    { t: 'sort', q: 'Requirement or constraint? Sort each item for a school lunch-ordering app.', bins: ['Requirement (what it must do)', 'Constraint (a limit it must meet)'],
      items: [['Let students choose a lunch from today\'s menu', 0], ['Must work on old school tablets', 1], ['Show the total price before ordering', 0], ['Must be finished before August', 1], ['Must not store students\' home addresses', 1]],
      why: 'Requirements say what the program does. Constraints are limits: devices, deadlines, and rules like what data it may keep.' },
    { t: 'mc', q: 'When is the best time to write program documentation?', a: ['Only after the program is completely finished', 'While the program is being developed', 'Never; good code explains itself', 'Only if the teacher asks'], c: 1,
      no: { 0: 'By the end, it is easy to forget why you made each choice.' },
      why: 'Documenting during development keeps it accurate and helps teammates while the work is happening.' },
    { t: 'spot', title: 'Which comments help?', mono: true, q: 'Tap every comment that gives <b>useful</b> documentation.',
      lines: ['// Stores the number of lives the player has left', '// stuff', '// Code for the shuffle was adapted from an online tutorial by A. Kim', '// This is a line of code', '// Ends the game when lives reach 0'],
      c: [0, 2, 4], hint: 'A useful comment explains what the code does or gives credit.',
      why: 'Useful comments explain purpose ("number of lives left", "ends the game") or give credit for borrowed code. "stuff" and "this is a line of code" tell the reader nothing.' },
    { t: 'mc', q: 'A student uses a function she found on a coding website in her project. What should she do?', a: ['Nothing, since it was free to view', 'Add a comment that says where the code came from and who wrote it', 'Change the variable names so it looks like hers', 'Remove all comments from the project'], c: 1,
      why: 'Acknowledge code from others: a comment naming the source or author gives credit and helps readers know where it came from.' },
    { t: 'type', q: 'A simple early version of a program, built to test ideas, is called a ___. Type the word.', ans: ['prototype', 'a prototype', 'prototypes'], ph: 'one word',
      hint: 'It starts with "proto", which means first.', why: 'A prototype is a simple early version used to test ideas and get feedback.' },
    { t: 'mc', q: 'AP-style: A team is developing an app to help students find study partners. Which action would best help the team understand the needs of the app\'s users?',
      a: ['Writing all of the code before showing anyone', 'Surveying students about how they find study partners now and what they would want', 'Choosing the app\'s colors', 'Making the app work only on the newest phones'], c: 1,
      why: 'Investigating with real users, here by surveying students, reveals their needs before and during development.' }
  ],
  teacher: {
    overview: 'Students learn how programs are developed: a cycle of investigating, designing, prototyping and testing that repeats (iterative) while the program grows in small pieces (incremental). They practice finding user requirements and constraints through interviews, surveys and observation, and learn why program documentation, comments and giving credit for others\' code matter. These are the habits students will use on the Create performance task.',
    objectives: ['Describe the phases of a development process: investigate, design, prototype, test.', 'Explain the difference between iterative and incremental development.',
      'Identify ways to investigate user needs and tell requirements apart from constraints.', 'Explain the purpose of program documentation and comments.', 'Give credit in code for code segments written by someone else.'],
    skills: [['Computational solution design', 'investigate user needs and describe requirements'], ['Algorithms and program development', 'develop a program in increments and iterations'], ['Responsible computing', 'acknowledge code written by others']],
    csta: ['3A-AP-16', '3A-AP-19', '3A-AP-23'], cte: ['5.0', '9.0', '8.0'],
    wida: ['sequence the phases of development with a partner using first, then, next', 'explain orally why a team tests early and often', 'write a useful comment and explain it: "This comment explains ___."'],
    warmup: { title: 'First draft?', scene: { note: 'Think about writing an essay.\nDo you get it perfect on the first try?\nWhat do you do between the first draft and the final copy?' },
      prompt: 'Write the steps you take from an idea to a final essay. Share with a partner.', reveal: 'Plan, draft, get feedback, revise, repeat. Programs are built the same way: in cycles of building, testing and improving.' },
    teach: [
      { kicker: 'Big idea', title: 'Develop in cycles', cards: [['Investigate', 'Learn what users need'], ['Design', 'Plan with sketches or flowcharts'], ['Prototype', 'Build a simple working version'], ['Test', 'Try it and gather feedback'], ['Repeat', 'Improve and go around again']], note: 'Draw the cycle on the board. Ask where feedback comes from.' },
      { kicker: 'Two ideas', title: 'Iterative and incremental', cards: [['Iterative', 'Repeat build, test, improve'], ['Incremental', 'Add one small piece at a time'], ['Together', 'Small pieces, each improved through iterations'], ['Why', 'Catch problems early, while the program is small']], note: 'AP questions describe a team\'s process and ask which kind it is.' },
      { kicker: 'Users first', title: 'Requirements and constraints', cards: [['Requirement', 'What the program must do'], ['Constraint', 'A limit: device, time, cost, rules'], ['Specification', 'The written list of requirements'], ['Investigate', 'Interviews, surveys, observation, prototypes']], note: 'Have students write one requirement and one constraint for a school app.' },
      { kicker: 'For people', title: 'Documentation and credit', cards: [['Documentation', 'Describes how code works and how to use it'], ['Comments', 'Notes in the code; the computer ignores them'], ['When', 'While you build, not just at the end'], ['Credit', 'Name the source of code you didn\'t write']], note: 'Show a bad comment and a good comment side by side.' }
    ],
    guided: { title: 'Iterative or incremental?', items: [['The team adds a new level to the game each week and tests it.', 'Incremental'], ['The team keeps changing the menu after each round of user tests.', 'Iterative'], ['A team surveys users before writing code.', 'Investigate phase'], ['A note in the code says where a function came from.', 'Comment giving credit']] },
    misconceptions: ['"Good programmers get it right the first time." Real development is a cycle of testing and improving.', '"Comments slow the program down." The computer ignores comments.', '"Documentation is written at the end." It is most useful when written during development.'],
    career: 'Product managers interview users and write specifications; developers build in sprints, small increments that are tested and improved every week or two.',
    exit: { scene: { note: 'A team builds a recipe app. Week 1: search recipes. Week 2: save favorites. Week 3: share with friends.\nAfter each week, they test with users and fix what is confusing.' },
      qs: ['Is this process incremental, iterative or both? Why?', 'Name one way the team could find out what users want.', 'Why should they add comments as they go?'], a: 'Both: they add pieces each week (incremental) and improve after each test (iterative) · interviews, surveys, observing users or testing prototypes · so teammates understand the code now and later.' },
    classwork: {
      A: { title: 'Name the phase', skill: 'Algorithms and program development', instr: 'Write the development phase (investigate, design, prototype or test) for each activity.', cols: ['Activity', 'Phase'],
        rows: [['Interviewing the cafeteria staff about lunch lines', 'Investigate'], ['Sketching the screens on paper', 'Design'], ['Building a simple version with only the menu screen', 'Prototype'],
          ['Watching five students use the app and timing them', 'Test'], ['Making a flowchart of what happens after "Order"', 'Design']] },
      B: { title: 'Plan an app', skill: 'Computational solution design', scene: { note: 'Your class wants an app that helps students sign up for after-school clubs.' },
        qs: [['Write two requirements and one constraint for this app.', 3, 'Requirements, for example: list all clubs with meeting times; let students sign up; send a reminder before meetings. Constraint, for example: must work on school Chromebooks; must be ready by September; must not collect home addresses.'], ['Describe one way to investigate what students want before building.', 2, 'For example: survey students about which clubs interest them and how they sign up now; interview club advisors; observe the current paper sign-up.']] },
      C: { title: 'Improve the documentation', skill: 'Responsible computing', instr: 'Each comment is weak. Rewrite it to be useful.',
        items: [['// does stuff  (above code that adds up the prices in a cart)', '// Adds up the prices of all items in the cart to find the total'], ['// x  (above a variable that stores the number of lives left)', '// Number of lives the player has left; the game ends at 0'], ['(no comment above a sorting function copied from a website)', '// Sorting function adapted from [website or author name]']] },
      D: [
        { q: 'Which of the following best describes an iterative development process?', a: ['Writing the whole program once and never changing it', 'Repeating cycles of building, testing and improving the program', 'Letting users write the code', 'Testing the program only after it is released'], c: 1 },
        { q: 'What is the main purpose of comments in a program?', a: ['To make the program run faster', 'To explain the code to people who read it', 'To give the program input', 'To hide errors'], c: 1 },
        { q: 'A developer adds one new feature at a time to an app and tests each feature before starting the next. This is an example of', a: ['incremental development', 'an overflow error', 'event-driven input', 'a constraint'], c: 0 },
        { q: 'Which is the best way to find out the requirements for a new app for librarians?', a: ['Ask librarians what tasks they need help with and watch how they work', 'Copy another app exactly', 'Choose features at random', 'Skip planning and start coding'], c: 0 }
      ],
      reflect: ['Think of something you made more than once to get it right. How was that like iterative development?', 'Answers vary. Look for a cycle: try, get feedback or notice a problem, improve, try again.'],
      E: { pics: [['🔁 Build, test, improve, and repeat. This is…', ['iterative', 'random', 'finished'], 0], ['📝 A note in the code for people is a…', ['comment', 'bug', 'output'], 0]],
        bank: ['prototype', 'comment', 'test', 'iterative'], frames: [['A simple first version is a ___.', 'prototype'], ['We ___ the program to find problems.', 'test'], ['Repeating build, test and improve is ___.', 'iterative'], ['A ___ explains the code to people.', 'comment']] }
    }
  }
});

CSPC.lesson({
  id: '1.4', title: 'Identifying and Correcting Errors', tagline: 'Syntax, logic, run-time and overflow errors, and how to find and fix them',
  goal: 'Name the four kinds of program errors, find the error in a code segment, and choose good test cases and debugging strategies to fix it.',
  learn: [
    { h: 'Four kinds of errors', html: `<ul><li>A <b>syntax error</b> breaks the rules of the programming language, like a missing parenthesis or a misspelled command. The program will not run.</li>
      <li>A <b>logic error</b> is a mistake in the algorithm that makes the program behave wrongly. The program runs, but the answer is wrong.</li>
      <li>A <b>run-time error</b> happens while the program is running, like dividing by zero or asking for a list item that does not exist. The program stops.</li>
      <li>An <b>overflow error</b> happens when a number is too big for the amount of memory the computer gave it.</li></ul>` },
    { h: 'Logic errors hide', html: `<p>Logic errors are the sneakiest, because the program runs without complaining. This program should find the <b>average</b> of three scores:</p>`,
      scene: { code: 'total ← a + b + c\naverage ← total / 2\nDISPLAY(average)' },
      tip: 'It divides by 2 instead of 3. Nothing crashes, but every average is wrong. That is a logic error.' },
    { h: 'Test your program', html: `<p><b>Testing</b> means running the program with chosen inputs and checking that the output is what you <b>expected</b>. Each input + expected output is a <b>test case</b>.</p>
      <p>Good test cases include normal values, <b>boundary</b> values at the edges (like 0, the first and last item, or exactly 100), and values just outside the allowed range.</p>`,
      scene: { table: [['Input (score)', 'Expected output'], ['95', 'A'], ['90', 'A  (boundary)'], ['89', 'B  (just below the boundary)'], ['0', 'F  (lowest possible)']] } },
    { h: 'Debugging strategies', html: `<p><b>Debugging</b> is finding and fixing errors. Useful strategies:</p>
      <ul><li><b>Hand tracing:</b> step through the code on paper and track each variable.</li><li><b>Extra output statements:</b> DISPLAY variables in the middle of the program to see their values.</li>
      <li><b>Visualizations</b> and <b>debugger tools</b> that pause the program and show variables.</li><li><b>Test cases</b> that show exactly which input fails.</li></ul>` }
  ],
  vocab: [['syntax error', 'a mistake in the rules of the language; the program will not run', 'error de sintaxis'], ['logic error', 'a mistake in the algorithm that makes the program give wrong results', 'error lógico'],
    ['run-time error', 'an error that happens while the program runs and stops it', 'error en tiempo de ejecución'], ['overflow error', 'a number too big for the memory set aside for it', 'error de desbordamiento'],
    ['test case', 'an input and the output you expect from it', 'caso de prueba'], ['boundary value', 'a test value at the edge of what is allowed', 'valor límite'],
    ['debugging', 'finding and fixing errors in a program', 'depuración'], ['hand tracing', 'stepping through code on paper and tracking each variable', 'rastreo a mano']],
  frames: ['This is a ___ error because ___.', 'One good test case is ___ because ___.', 'To find the bug, I would ___.'],
  recap: 'Syntax errors stop the program from running, logic errors give wrong results, run-time errors stop it while running, and overflow errors come from numbers that are too big. Test with normal and boundary values, and debug by tracing and displaying variables.',
  challenges: [
    { t: 'sort', q: 'What kind of error is each one?', bins: ['Syntax', 'Logic', 'Run-time', 'Overflow'],
      items: [['DISPLAY("Hi" is missing a closing parenthesis', 0], ['A tip calculator adds the tip instead of multiplying, so the totals are wrong', 1], ['The program divides by a count that is 0 and stops', 2], ['A number gets too big for the memory set aside for it', 3]],
      why: 'Broken language rules = syntax. Wrong results from a working program = logic. Crashing while running = run-time. A number too big for its space = overflow.' },
    { t: 'mc', scene: { code: '// Should display the average of the three scores\ntotal ← a + b + c\naverage ← total / 2\nDISPLAY(average)' },
      q: 'The program runs, but the averages are always too high. What kind of error is this?', a: ['Logic error', 'Syntax error', 'Overflow error', 'Run-time error'], c: 0,
      why: 'It runs without stopping but gives wrong answers, because it divides by 2 instead of 3. That is a logic error.' },
    { t: 'mc', scene: { code: 'nums ← [4, 8, 15]\nDISPLAY(nums[4])' },
      q: 'In AP-style code, list indexes start at 1. What happens when this code runs?', a: ['It displays 15', 'It displays 4', 'A run-time error: there is no item at index 4', 'A syntax error'], c: 2,
      why: 'The list has only 3 items (indexes 1, 2 and 3). Asking for index 4 is a run-time error: the code is written correctly, but it fails while running.' },
    { t: 'spot', title: 'Find the bug', mono: true, q: 'This program should display "Pass" for scores of 60 or more. A score of exactly 60 shows "Fail". Tap the line with the error.',
      lines: ['score ← INPUT()', 'IF (score > 60)', '{', '   DISPLAY("Pass")', '}', 'ELSE', '{', '   DISPLAY("Fail")', '}'],
      c: [1], hint: 'Test the boundary: what happens when score is exactly 60?',
      why: 'score > 60 is false when score is 60, so 60 shows "Fail". The condition should be score ≥ 60. This logic error is found by testing the boundary value.' },
    { t: 'multi', q: 'A program accepts ages from 13 to 18. Which inputs test the <b>boundaries</b> (at the edges or just outside)? Choose all that apply.', a: ['13', '18', '15', '12', '19', '16'],
      c: [0, 1, 3, 4], why: '13 and 18 are the edges, and 12 and 19 are just outside them. Those catch mistakes like < instead of ≤. 15 and 16 are normal values in the middle: still worth testing, but they are not boundaries.' },
    { t: 'mc', q: 'A student wants to know the value of <code>count</code> halfway through a loop. Which strategy helps most?', a: ['Delete the loop', 'Add a DISPLAY(count) statement inside the loop', 'Rename every variable', 'Run the program on a faster computer'], c: 1,
      why: 'Adding extra output statements shows variable values while the program runs, so you can see where things go wrong.' },
    { t: 'type', scene: { code: 'x ← 3\ny ← x + 4\nx ← y * 2\nDISPLAY(x)' },
      q: 'Hand trace this code. What does it display? Type the number.', ans: ['14'], ph: 'a number',
      near: ['^7$', 'That is the value of y. Keep tracing: x changes on line 3.'], hint: 'Track x and y on paper, one line at a time.',
      why: 'x = 3, then y = 3 + 4 = 7, then x = 7 × 2 = 14. Hand tracing follows each variable line by line.' },
    { t: 'order', q: 'Put these debugging steps in a sensible order.', items: ['Notice the output is not what you expected', 'Find a test case that shows the problem every time', 'Trace the code or add DISPLAY statements to find the line with the bug', 'Fix the code', 'Run all the test cases again'],
      why: 'Spot the problem, make it repeatable with a test case, locate it, fix it, and re-test everything to be sure the fix did not break something else.' },
    { t: 'mc', q: 'Which kind of error stops a program from running at all, before any line runs?', a: ['Syntax error', 'Logic error', 'Overflow error', 'Run-time error'], c: 0,
      why: 'A syntax error breaks the language\'s rules, so the program cannot run until it is fixed.' },
    { t: 'mc', scene: { code: '// Should count the numbers in the list that are greater than 10\ncount ← 0\nFOR EACH n IN nums\n{\n   IF (n > 10)\n   {\n      count ← 1\n   }\n}\nDISPLAY(count)' },
      q: 'With nums = [12, 5, 30, 18], the program displays 1 instead of 3. How should the code be fixed?', a: ['Change count ← 1 to count ← count + 1', 'Change n > 10 to n < 10', 'Change count ← 0 to count ← 1', 'Move DISPLAY(count) inside the loop'], c: 0,
      why: 'count ← 1 sets the count back to 1 every time instead of adding to it. count ← count + 1 increases it each time, giving 3.' },
    { t: 'sort', q: 'A shipping program charges $5 for packages under 2 kg and $10 for 2 kg or more. Sort each test value.', bins: ['Boundary value', 'Normal value'],
      items: [['2 kg', 0], ['1.99 kg', 0], ['0.5 kg', 1], ['7 kg', 1]],
      why: '2 kg is exactly at the edge, and 1.99 kg is just below it. Those boundary values catch mistakes like < versus ≤. 0.5 and 7 kg are normal values far from the edge.' },
    { t: 'mc', q: 'AP-style: A programmer tests a program with many different inputs and every output is correct. Which statement is true?',
      a: ['The program is guaranteed to have no errors', 'Testing gives confidence the program works, but cannot prove it has no errors for every possible input', 'The program no longer needs comments', 'Any future change will also be correct'], c: 1,
      why: 'Testing checks the inputs you tried. It increases confidence, but untested inputs could still reveal errors, so good test cases include boundaries and unusual values.' }
  ],
  teacher: {
    overview: 'Students learn to recognize the four kinds of program errors named in AP CSP (syntax, logic, run-time and overflow), to design test cases that include boundary values, and to debug with hand tracing, extra output statements, visualizations and debuggers. They read AP-style pseudocode to locate and fix bugs, a skill they will use on almost every Unit 3 question and on the exam.',
    objectives: ['Identify syntax, logic, run-time and overflow errors.', 'Find and correct an error in a code segment.',
      'Design test cases with normal, boundary and out-of-range inputs and expected outputs.', 'Hand trace a code segment to determine its output.', 'Choose a debugging strategy that fits a situation.'],
    skills: [['Code analysis', 'identify and correct errors in a code segment'], ['Code analysis', 'determine the output of a code segment by tracing it'], ['Algorithms and program development', 'test a program with chosen inputs and expected outputs']],
    csta: ['3A-AP-21', '3A-AP-17', '3A-AP-23'], cte: ['5.0', '10.0', '4.0'],
    wida: ['tell a partner which kind of error each example shows, using the sentence frame', 'explain orally how a boundary test catches a bug', 'write a test case and justify it: "One good test case is ___ because ___."'],
    warmup: { title: 'Spot the mistake', scene: { note: 'A recipe says: "Bake the cookies at 3500 degrees for 10 minutes."\nAnother says: "Mix flour, then sugar, then... (the page ends)"' },
      prompt: 'What is wrong with each recipe? Which one could you still follow, and what would happen?', reveal: 'The first one can be followed but gives a terrible result (like a logic error). The second one can\'t be finished at all (like a syntax error that stops the program).' },
    teach: [
      { kicker: 'Big idea', title: 'Four kinds of errors', cards: [['Syntax', 'Breaks language rules; won\'t run'], ['Logic', 'Runs, but gives wrong results'], ['Run-time', 'Crashes while running (divide by 0, bad index)'], ['Overflow', 'Number too big for its memory']], note: 'Give a quick example of each and have students vote on the type.' },
      { kicker: 'Logic errors', title: 'The program runs, the answer is wrong', html: '<p>Average of three scores, but the code divides by <b>2</b>.</p><p>Common logic errors: wrong operator, &gt; instead of ≥, resetting a counter, wrong order of steps.</p>', note: 'Show the score > 60 example: test with 60 to reveal it.' },
      { kicker: 'Testing', title: 'Test cases and boundaries', cards: [['Test case', 'An input and its expected output'], ['Normal', 'A typical value'], ['Boundary', 'At the edge: 0, first, last, exactly the limit'], ['Out of range', 'Just outside, or invalid input']], note: 'Boundaries catch < versus ≤ bugs, the most common AP debugging question.' },
      { kicker: 'Debugging', title: 'Find and fix', cards: [['Hand trace', 'Track variables on paper'], ['Extra output', 'DISPLAY variables mid-program'], ['Debugger', 'Pause and inspect variables'], ['Re-test', 'Run every test case after a fix']], note: 'Model a trace table on the board with x, y and output columns.' }
    ],
    guided: { title: 'Which kind of error?', items: [['DISPLAY(total is missing a parenthesis.', 'Syntax'], ['A game gives 2 points instead of 1 for each coin.', 'Logic'], ['The program tries to divide by a variable that is 0.', 'Run-time'], ['A counter grows past the largest number the computer can store.', 'Overflow']] },
    misconceptions: ['"If it runs, it is correct." Logic errors run without any warning.', '"A few tests prove the program works." Testing builds confidence but can\'t prove there are no errors.', '"Debugging means starting over." Tracing and test cases usually find the one line to fix.'],
    career: 'Software testers and QA engineers write test cases, including edge cases, for every feature; developers use debuggers every day to pause code and inspect variables.',
    exit: { scene: { code: 'IF (age > 18)\n{\n   DISPLAY("Adult")\n}' },
      qs: ['This should display "Adult" for age 18 and up. What kind of error is it?', 'What test case reveals the bug?', 'How do you fix it?'], a: 'Logic error · age = 18 (expected "Adult", but nothing is displayed) · change the condition to age ≥ 18.' },
    classwork: {
      A: { title: 'Name the error', skill: 'Code analysis', instr: 'Write the kind of error (syntax, logic, run-time or overflow) and explain why.', cols: ['Situation', 'Kind of error', 'Why'],
        rows: [['A program shows the wrong total because it subtracts tax instead of adding it.', 'Logic', 'It runs but gives a wrong result'], ['The command DISPLAY is spelled DISPLY.', 'Syntax', 'It breaks the language rules, so it won\'t run'],
          ['The program asks for item 10 of a list with 5 items and stops.', 'Run-time', 'It fails while running'], ['A step counter reaches a number too large for its memory.', 'Overflow', 'The number is too big for the space set aside'], ['A quiz says 69% is passing when 70% is required.', 'Logic', 'Wrong comparison (> or ≥ mistake) gives wrong results']] },
      B: { title: 'Trace and fix', skill: 'Code analysis', scene: { code: '// Should display the total cost of 3 tickets at $8 each\ntickets ← 3\nprice ← 8\ntotal ← tickets + price\nDISPLAY(total)' },
        qs: [['Hand trace the code. What does it display? What should it display?', 2, 'It displays 11 (3 + 8). It should display 24 (3 × 8).'], ['Name the kind of error and write the corrected line.', 2, 'Logic error. total ← tickets * price']] },
      C: { title: 'Write test cases', skill: 'Algorithms and program development', instr: 'Write one good test case (input and expected output) and say why it is useful.',
        items: [['A program gives free entry to children under 5 and charges everyone else $10.', 'Input 5, expected $10 (boundary); also 4 → free and 0 → free.'], ['A program finds the largest number in a list.', 'Input [3, 9, 2] → 9; also a list where the largest is first or last, like [9, 1, 2], or all negative numbers.'], ['A program accepts passwords of 8 to 20 characters.', 'Input a 7-character password → rejected, and an 8-character one → accepted (boundaries).']] },
      D: [
        { q: 'A program runs without stopping but displays the wrong answer. Which kind of error is most likely?', a: ['Syntax error', 'Logic error', 'Overflow error', 'Run-time error'], c: 1 },
        { q: 'Which test value is most useful for checking a condition that should be true when a score is 50 or more?', a: ['10', '50', '75', '100'], c: 1 },
        { q: 'A program tries to divide a number by zero and stops. What kind of error is this?', a: ['Run-time error', 'Syntax error', 'Logic error', 'Comment error'], c: 0 },
        { q: 'Which strategy is most helpful to see the value of a variable while a program runs?', a: ['Removing all comments', 'Adding a statement that displays the variable', 'Making the program shorter', 'Changing the variable\'s name'], c: 1 }
      ],
      reflect: ['Why are logic errors harder to find than syntax errors?', 'Syntax errors stop the program and are pointed out right away; logic errors let the program run and only show up as wrong results, so you need test cases or tracing to find them.'],
      E: { pics: [['🐞 Finding and fixing mistakes in code is…', ['debugging', 'drawing', 'sorting'], 0], ['✏️ A missing ")" in the code is a…', ['syntax error', 'logic error', 'feature'], 0]],
        bank: ['test', 'logic', 'syntax', 'trace'], frames: [['A wrong answer from a running program is a ___ error.', 'logic'], ['A typo in a command is a ___ error.', 'syntax'], ['I ___ the code on paper to find the bug.', 'trace'], ['I ___ the program with boundary values.', 'test']] }
    }
  }
});

})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
