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
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
