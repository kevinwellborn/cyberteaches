// Digital Citizenship Classroom Edition · Unit 1: My Digital Life. All writing is original CyberTeaches content, and every
// person, username, app, school and message below is made up.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat ([name, text, me?]), browser, table, paper, note, post ({user, text, pic, likes, comments, ad}),
// settings ({title, rows: [[label, on, note]]}). q/a/items text is raw HTML: write angle brackets only inside scenes or spot
// lines (those are escaped).
// teacher = the lesson plan, slides and classwork built by tools/teacher-resources/digcit-build.js.
(function(DCT){
DCT.lesson({
  id: '1.1', title: 'What Is a Digital Citizen?', tagline: 'Rights and responsibilities online, and the Safe, Kind, True check',
  goal: 'Explain what a digital citizen is, name rights and responsibilities we have online, and use the Safe, Kind, True check before you post or share.',
  learn: [
    { h: 'Citizens of the internet', html: `<p>A <b>citizen</b> is a member of a community, like a town or a school. Citizens have <b>rights</b> (things they should be able to do) and <b>responsibilities</b> (things they should do for others).</p>
      <p>The internet is a community too. Anyone who uses apps, games, websites or a school laptop is a <b>digital citizen</b>. A good digital citizen is <b>safe</b>, <b>kind</b> and <b>smart</b> online.</p>`,
      tip: 'You are a digital citizen every time you play an online game, send a message or do homework on a school laptop.' },
    { h: 'Rights and responsibilities', html: `<p>Online, you have <b>rights</b>, for example:</p>
      <ul><li>to keep your personal information <b>private</b></li><li>to be treated with <b>respect</b></li><li>to find information and learn</li><li>to speak up and ask for help</li></ul>
      <p>You also have <b>responsibilities</b>:</p>
      <ul><li>treat other people with respect</li><li>protect your own information and other people's</li><li>check that something is true before you share it</li><li>follow the rules, like your school's device rules and an app's age limit</li><li>give credit when you use someone else's work</li></ul>` },
    { h: 'Online is real life', html: `<p>There is a real person behind every username. Words in a chat can hurt just as much as words in the hallway.</p>
      <p>Online, things also <b>spread fast</b> and <b>last a long time</b>. A message for one friend can be forwarded to the whole school in seconds.</p>`,
      scene: { chat: [['Sky', 'lol did you see what Ben wore today 😂'], ['Remi', 'Not cool. He\'s in this group chat too.'], ['Sky', 'oh… sorry Ben, I was joking'], ['Ben', 'It\'s ok. Thanks Remi.']] } },
    { h: 'The Safe, Kind, True check', html: `<p>Before you post, comment or share, stop and ask three questions:</p>
      <ol><li><b>Is it safe?</b> Does it share private information, like where you live or a password?</li>
      <li><b>Is it kind?</b> How would the people in it feel if they saw it?</li>
      <li><b>Is it true?</b> Do you know it is true, or is it a rumor?</li></ol>
      <p>If the answer to any question is "no" or "I'm not sure," don't post it yet.</p>`,
      scene: { note: 'Before I post:\n✅ Is it SAFE?\n✅ Is it KIND?\n✅ Is it TRUE?' } }
  ],
  vocab: [['digital citizen', 'a person who uses technology and the internet, and is part of the online community', 'ciudadano digital'],
    ['community', 'a group of people who share a place or an interest, online or in person', 'comunidad'],
    ['right', 'something every person should be able to have or do, like privacy or respect', 'derecho'],
    ['responsibility', 'something you should do to take care of yourself and others', 'responsabilidad'],
    ['respect', 'treating people the way they want to be treated', 'respeto'],
    ['privacy', 'keeping your personal information to yourself or with people you trust', 'privacidad'],
    ['rumor', 'a story that people pass around without knowing if it is true', 'rumor']],
  frames: ['A digital citizen is someone who ___.', 'One right I have online is ___.', 'One responsibility I have online is ___.', 'Before I post, I ask: is it safe, kind and ___?'],
  recap: 'Everyone online is a digital citizen with rights (privacy, respect) and responsibilities (be kind, protect information, check facts). Before you post, ask: Is it safe? Is it kind? Is it true?',
  challenges: [
    { t: 'sort', q: 'Is this person being a good digital citizen? Sort each action.', bins: ['Good digital citizen', 'Not yet'],
      items: [['Says "good game!" to the other team after losing online', 0], ['Shares a friend\'s password as a joke', 1], ['Checks a news story before sharing it', 0],
        ['Posts a photo of a classmate without asking', 1], ['Logs out of a shared school computer', 0], ['Spreads a rumor in a group chat', 1]],
      why: 'Good digital citizens are kind, protect other people\'s information and check facts. Sharing a password, posting someone\'s photo without asking and spreading rumors can hurt people.' },
    { t: 'mc', q: 'Which sentence best describes a <b>digital citizen</b>?',
      a: ['Only a person who works for a tech company', 'Anyone who uses technology and the internet', 'Only adults who have a social media account', 'A person who has never been online'], c: 1,
      no: { 0: 'You don\'t need a tech job. Playing a game online or using a school laptop already makes you a digital citizen.' },
      why: 'Anyone who uses apps, games, websites or school devices is a digital citizen, including middle school students.' },
    { t: 'sort', q: 'Right or responsibility? Sort each one.', bins: ['A right I have', 'A responsibility I have'],
      items: [['To be treated with respect', 0], ['To treat others with respect', 1], ['To keep my personal information private', 0],
        ['To check facts before I share', 1], ['To find information and learn', 0], ['To give credit when I use someone\'s work', 1]],
      why: 'Rights are what you should get, like privacy and respect. Responsibilities are what you should do for others, like being respectful, checking facts and giving credit.' },
    { t: 'mc', scene: { chat: [['Jordan', 'Our team lost again. Mateo is SO bad at this game 🙄'], ['Jordan', 'Let\'s kick him and tell everyone he cheated'], ['You', '…', 1]] },
      q: 'What is the best reply from a good digital citizen?',
      a: ['"Yes! Let\'s post it everywhere."', '"He didn\'t cheat. Let\'s not say that. We all have bad games."', 'Say nothing and forward the chat to everyone', 'Make a meme about Mateo'], c: 1,
      why: 'Saying he cheated would spread something that isn\'t true and could hurt Mateo. A kind, honest reply stops it.' },
    { t: 'multi', q: 'Kai wants to post a video from the school talent show. Which questions are part of the <b>Safe, Kind, True</b> check? Choose all that apply.',
      a: ['Does the video show our school name or anyone\'s address?', 'Would the people in the video be OK with it being posted?', 'Will this get me the most likes?', 'Is everything I say about the video true?', 'Is my phone the newest model?'],
      c: [0, 1, 3], why: 'Safe = no private details like the school name or an address. Kind = the people in it are OK with it. True = no false claims. Likes and phone models are not part of the check.' },
    { t: 'spot', title: 'Find the unkind messages', q: 'Here is part of a class group chat. Tap every message that is <b>not kind</b>.',
      lines: ['Anyone know what page the homework is on?', 'Page 42, I think!', 'lol only Priya would forget the homework AGAIN', 'Thanks for the help 🙂', 'nobody invite Theo to the study group, he\'s weird', 'Good luck on the test tomorrow everyone'],
      c: [2, 4], hint: 'Look for messages that make fun of someone or leave someone out.',
      why: 'Making fun of Priya and telling people to leave Theo out are unkind. The other messages are helpful or friendly.' },
    { t: 'order', q: 'Lena took a fun photo of her friends at lunch. Put her steps in the best order before she posts it.',
      items: ['Look at the photo for private details, like a school name or a house number', 'Ask her friends if they are OK with the photo being posted', 'Set the post so only her friends can see it', 'Post the photo'],
      why: 'First check the photo is safe, then ask the people in it (kind), then choose who can see it, and only then post.' },
    { t: 'mc', q: 'Which statement about online and in-person words is true?',
      a: ['Words online don\'t matter because they\'re just text', 'Words online can hurt as much as words said in person, and they can spread and last longer', 'Mean comments are OK in games', 'If you use an emoji, nothing can hurt anyone'], c: 1,
      why: 'There is a real person behind every screen. Online words can hurt just as much, and they can be copied, shared and saved.' },
    { t: 'mc', scene: { post: { user: '@gamer_owl22', text: 'Heard that Mr. Diaz is getting fired for yelling at a student!! Share this before it gets deleted!!', likes: 48, comments: [['@sunny.d', 'whoa really??'], ['@k_m', 'who said that']] } },
      q: 'You see this post. What should a responsible digital citizen do?',
      a: ['Share it right away so everyone knows', 'Add a comment saying "I heard that too"', 'Don\'t share it, because there is no proof it is true', 'Screenshot it and send it to the whole class'], c: 2,
      why: 'This is a rumor with no source. "Share before it gets deleted!" is a pressure trick. Sharing it could hurt a real person if it isn\'t true.' },
    { t: 'type', q: 'Finish the check. Before you post, ask: Is it safe? Is it kind? Is it ___?', ans: ['true', 'it true', 'true?'], ph: 'one word',
      hint: 'The third question is about rumors and facts.',
      why: 'The Safe, Kind, True check: Is it safe? Is it kind? Is it true? If any answer is "no" or "not sure," don\'t post it.' },
    { t: 'mc', q: 'In the computer lab, you see that the student before you is still signed in to their email. What should you do?',
      a: ['Read their messages, since they left it open', 'Send a funny email from their account', 'Sign them out without reading anything and let them or the teacher know', 'Change their password'], c: 2,
      why: 'Respecting other people\'s privacy is a responsibility. Sign them out without looking, and let them know so they remember next time.' },
    { t: 'mc', q: 'Where do the rules of good digital citizenship apply?',
      a: ['Only on social media', 'Only on school computers', 'Everywhere online: games, chats, video sites, school apps and more', 'Only when a teacher is watching'], c: 2,
      why: 'Digital citizenship applies in every online space, whether or not anyone is watching.' }
  ],
  teacher: {
    overview: 'Students learn that everyone online is a digital citizen with rights and responsibilities, just like in a town or a school. They connect online actions to real people, see how fast posts spread, and learn a simple routine to use all year: the Safe, Kind, True check before they post, comment or share. This lesson sets the class norms for the rest of the course.',
    objectives: ['Define digital citizen and give examples of the online communities students belong to.', 'Tell apart rights and responsibilities online.', 'Explain why online words have real effects on real people.', 'Use the Safe, Kind, True check to decide whether to post or share something.'],
    skills: [['Responsible use', 'decide whether an online action is safe, kind and true'], ['Online communities', 'name the rights and responsibilities of members of an online community'], ['Communication', 'reply respectfully in a group chat']],
    csta: ['2-IC-20', '2-IC-23'], cte: ['8.0', '2.0', '9.0'],
    wida: ['discuss rights and responsibilities with a partner using the sentence frames', 'explain orally why a post should or should not be shared', 'write one class rule for being a good digital citizen using "A good digital citizen ___."'],
    warmup: { title: 'Where are you online?', scene: { note: 'List three places you go online.\nIt can be a game, an app, a website or a school tool.\nWho else is there?' },
      prompt: 'Write your three places and share them with a partner. Are those places communities?', reveal: 'Every online place with other people is a community. That makes each of us a digital citizen.' },
    teach: [
      { kicker: 'Big idea', title: 'Digital citizens', html: '<p>A <b>digital citizen</b> is anyone who uses technology and the internet.</p><p>Good digital citizens are <b>safe</b>, <b>kind</b> and <b>smart</b> online.</p>', note: 'Ask: is a 6th grader who only plays one online game a digital citizen? (Yes.)' },
      { kicker: 'Rights and responsibilities', title: 'What we get and what we give', cards: [['Right: privacy', 'Keep your personal information to yourself'], ['Right: respect', 'Be treated well online'], ['Responsibility: kindness', 'Treat others with respect'], ['Responsibility: honesty', 'Check facts and give credit']], note: 'Have students give one more right and one more responsibility from their own lives.' },
      { kicker: 'Real people', title: 'Online is real life', cards: [['Real people', 'There is a person behind every username'], ['Fast', 'A message can reach the whole school in seconds'], ['Lasting', 'Screenshots and shares can last for years'], ['Same rules', 'Treat people online the way you would in person']], note: 'Share a short (made-up) example of a joke that spread farther than the sender expected.' },
      { kicker: 'Routine', title: 'The Safe, Kind, True check', cards: [['Safe?', 'No private information like an address or password'], ['Kind?', 'The people in it would be OK seeing it'], ['True?', 'You know it is true, not a rumor'], ['Not sure?', 'Then don\'t post it yet']], note: 'Post this check on the classroom wall. We will use it in every lesson.' }
    ],
    guided: { title: 'Safe, Kind, True?', items: [['A photo of your new puppy', 'OK to post: safe, kind and true'], ['"Lunch is canceled tomorrow!" (you heard it from someone)', 'Not yet: not sure it is true'], ['A video of a friend tripping, without asking', 'Not yet: not kind'], ['A picture of your house with the number showing', 'Not yet: not safe']] },
    misconceptions: ['"Digital citizenship is only about social media." It is about every online space, including games, video sites and school apps.', '"If I delete it, it\'s gone." Others may have already shared or saved it.', '"It\'s only a joke, so it\'s fine." A joke can still hurt a real person, especially when many people see it.'],
    career: 'Community managers, content moderators and trust and safety teams at game and app companies help keep online communities safe and respectful. Their whole job is digital citizenship.',
    exit: { scene: { post: { user: '@mila_draws', text: 'Can\'t believe Sam got detention 😂 everybody share this!', likes: 12 } },
      qs: ['Which part of the Safe, Kind, True check does this post fail?', 'Name one right you have online.', 'Name one responsibility you have online.'], a: 'Kind (and maybe True: it may be a rumor) · privacy, respect, learning, asking for help · be respectful, protect information, check facts, follow rules, give credit.' },
    classwork: {
      A: { title: 'Right or responsibility?', skill: 'Online communities', instr: 'Write whether each one is a right or a responsibility, then give an example from your own online life.', cols: ['Statement', 'Right or responsibility?', 'My example'],
        rows: [['Being treated with respect', 'Right', 'Other players don\'t call me names in a game'], ['Checking facts before sharing', 'Responsibility', 'I look for a trusted source before I forward a story'], ['Keeping my address private', 'Right', 'I don\'t have to put where I live in my profile'],
          ['Giving credit for someone else\'s drawing', 'Responsibility', 'I write the artist\'s name when I use their picture'], ['Following my school\'s device rules', 'Responsibility', 'I only use my school laptop for school work']] },
      B: { title: 'Use the Safe, Kind, True check', skill: 'Responsible use', scene: { post: { user: '@team_rocket_fan', text: 'Our bus driver is the WORST. She drives bus 14 down Maple Road every morning at 7:10. Everyone go tell her!!', likes: 5 } },
        qs: [['Check this post with Safe, Kind and True. Which parts fail? Explain each one.', 3, 'Safe: it shares a route, bus number and time, which tells strangers where students will be. Kind: it attacks a real person and asks others to bother her. True: "the WORST" is an opinion, and there is no proof of anything she did.'], ['Rewrite the post so it passes the check, or explain what the student should do instead.', 2, 'For example: don\'t post it. If there is a real problem, tell a parent or the school office. A kind post could be "Thanks to all the bus drivers who get us to school on time!"']] },
      C: { title: 'What should they do?', skill: 'Communication', instr: 'Write what a good digital citizen would do and why.',
        items: [['A friend sends you a funny but mean picture of a classmate and says "send it to everyone."', 'Don\'t send it. Tell the friend it\'s not cool, because it could hurt the classmate and spread fast.'], ['You see that a classmate left their account open on a shared tablet.', 'Sign them out without looking and let them know, because respecting privacy is a responsibility.'], ['Someone in a game chat asks which school you go to.', 'Don\'t tell them. Keep personal information private, and tell an adult if they keep asking.']] },
      D: [
        { q: 'Which of the following is a responsibility of a digital citizen?', a: ['Getting the most followers', 'Checking that information is true before sharing it', 'Answering every message right away', 'Playing online games every day'], c: 1 },
        { q: 'Which question is part of the Safe, Kind, True check?', a: ['Is it funny?', 'Will it go viral?', 'Is it kind to the people in it?', 'Is it the newest app?'], c: 2 },
        { q: 'Who is a digital citizen?', a: ['Only people with a social media account', 'Anyone who uses technology and the internet', 'Only adults', 'Only people who build apps'], c: 1 },
        { q: 'A message you sent to one friend could be seen by many people. Why?', a: ['Messages delete themselves after one day', 'Others can screenshot, forward or share it', 'Only teachers can read messages', 'Apps never save messages'], c: 1 }
      ],
      reflect: ['Write one rule our class should follow online this year, and explain why it matters.', 'Answers vary. Look for a clear rule (for example, "Ask before you post someone\'s photo") with a reason tied to safety, kindness or truth.'],
      E: { pics: [['🌐👥 Anyone who uses the internet is a…', ['digital citizen', 'robot', 'password'], 0], ['🤝 Treating people the way they want to be treated is…', ['respect', 'a rumor', 'a screenshot'], 0]],
        bank: ['rumor', 'privacy', 'kind', 'responsibility'], frames: [['A story with no proof that people pass around is a ___.', 'rumor'], ['Keeping my address to myself protects my ___.', 'privacy'], ['Before I post, I ask: is it safe, ___ and true?', 'kind'], ['Checking facts before I share is my ___.', 'responsibility']] }
    }
  }
});
DCT.lesson({
  id: '1.2', title: 'My Digital Footprint', tagline: 'The trail you leave online, who can see it, and how to make it positive',
  goal: 'Explain what a digital footprint is, tell active and passive footprints apart, and choose actions that build a positive footprint.',
  learn: [
    { h: 'What is a digital footprint?', html: `<p>When you walk on sand, you leave footprints. When you go online, you leave a <b>digital footprint</b>: a trail of <b>data</b> about what you do.</p>
      <p>Your footprint includes your posts, comments, likes, photos, videos, game chats, searches, the websites you visit and even where your phone has been.</p>` },
    { h: 'Active and passive', html: `<ul><li>An <b>active footprint</b> is data you share <b>on purpose</b>: a post, a comment, a photo, a profile.</li>
      <li>A <b>passive footprint</b> is data collected <b>without you doing anything special</b>: the websites you visit, your location, how long you watch a video, what you click.</li></ul>
      <p>Apps and websites use passive data to choose ads and recommendations for you.</p>`,
      tip: 'If you typed it or uploaded it, it is active. If an app recorded it in the background, it is passive.' },
    { h: 'It lasts a long time', html: `<p>Online, "delete" does not always mean gone. Someone may have taken a <b>screenshot</b>, shared it, or saved a copy. Some sites keep copies of old pages.</p>
      <p>People you may meet later can see your footprint: teachers, coaches, a club you want to join, a college or a future boss. Your footprint is part of your <b>reputation</b>: what people think of you.</p>`,
      scene: { post: { user: '@river.k', text: 'Deleted my post from yesterday, so nobody will ever see it 😅', comments: [['@jj_10', 'too late, I already screenshotted it lol']] } } },
    { h: 'Build a positive footprint', html: `<p>You can make your footprint something you are proud of:</p>
      <ul><li>Share things you made, learned or did to help others.</li><li>Use the Safe, Kind, True check before you post.</li>
      <li>Ask before you post photos of other people. Their footprint matters too.</li><li>Every so often, look at your old posts and remove what you no longer want.</li></ul>` }
  ],
  vocab: [['digital footprint', 'the trail of information you leave about yourself online', 'huella digital'],
    ['data', 'information, like words, pictures, numbers or locations, that computers store', 'datos'],
    ['active footprint', 'information you share online on purpose, like a post or a photo', 'huella activa'],
    ['passive footprint', 'information collected about you without you sharing it on purpose, like your location', 'huella pasiva'],
    ['screenshot', 'a saved picture of what is on a screen', 'captura de pantalla'],
    ['permanent', 'lasting for a very long time or forever', 'permanente'],
    ['reputation', 'what other people think about you, based on what they see and hear', 'reputación']],
  frames: ['My digital footprint includes ___.', 'This is an active footprint because ___.', 'This is a passive footprint because ___.', 'To build a positive footprint, I can ___.'],
  recap: 'Everything you do online leaves a digital footprint. Active data you share on purpose; passive data is collected in the background. It can last a long time and shapes your reputation, so build a footprint you are proud of.',
  challenges: [
    { t: 'sort', q: 'Active or passive footprint? Sort each one.', bins: ['Active (shared on purpose)', 'Passive (collected in the background)'],
      items: [['Posting a video of your science project', 0], ['A map app recording where your phone goes', 1], ['Writing a comment on a friend\'s photo', 0],
        ['A website remembering which pages you clicked', 1], ['Filling out your game profile', 0], ['A video app noting how long you watched each video', 1]],
      why: 'Active footprints are things you post or type on purpose. Passive footprints are recorded by apps and websites while you use them.' },
    { t: 'mc', q: 'What is a <b>digital footprint</b>?',
      a: ['A picture of your shoe that you post online', 'The trail of information you leave online about yourself', 'A password for your account', 'A computer virus'], c: 1,
      why: 'A digital footprint is all the information you leave online: posts, likes, searches, locations and more.' },
    { t: 'mc', scene: { post: { user: '@dash_runner', text: 'This school is the worst and the coaches are clueless 🙄 skipping practice tomorrow lol', likes: 9 } },
      q: 'Dash wants to try out for the high school track team in two years. Why could this post be a problem?',
      a: ['Posts disappear after one week, so it\'s not a problem', 'Coaches could see it later, and it could hurt Dash\'s reputation', 'Only Dash\'s best friend can ever see a post', 'Posts with emojis are always private'], c: 1,
      why: 'Posts can last for years and can be shared. A future coach might see it and think Dash does not respect the team.' },
    { t: 'multi', q: 'Which of these can become part of your digital footprint? Choose all that apply.',
      a: ['A comment you left on a video', 'A photo a friend posted with you tagged in it', 'The places your phone\'s location was turned on', 'A drawing you made on paper and kept in your desk', 'Your search history', 'A thought you never shared with anyone'],
      c: [0, 1, 2, 4], why: 'Comments, tagged photos, location data and searches are all stored online. A paper drawing in your desk and a thought you never shared are not online, so they are not part of it.' },
    { t: 'mc', q: 'Noor posted a mean joke, then deleted it five minutes later. Which statement is most likely true?',
      a: ['Nobody could ever have seen it', 'Someone might have taken a screenshot or shared it before she deleted it', 'Deleting it also deletes it from everyone\'s phone', 'Jokes are never part of a footprint'], c: 1,
      why: 'Deleting a post removes it from your page, but other people may already have saved a screenshot or shared it.' },
    { t: 'spot', title: 'Footprint Trail', q: 'These are old posts from a made-up student, @blaze_07. Tap every post that a <b>future coach or teacher</b> might worry about.',
      lines: ['Finished my first 5K run today! 🏃', 'lol cheated on the math quiz and nobody noticed 😎', 'Helped my little brother build a bird house', 'Whoever sits next to me in science smells so bad 🤢', 'Proud of our team for winning the food drive!', 'gonna fake being sick so I can skip the game'],
      c: [1, 3, 5], hint: 'Look for posts about cheating, being unkind or not being reliable.',
      why: 'Cheating, insulting a classmate and faking sick show dishonesty, unkindness and not being reliable. The other posts help build a positive footprint.' },
    { t: 'sort', q: 'Does each post build a <b>positive</b> or a <b>negative</b> footprint?', bins: ['Positive', 'Negative'],
      items: [['A video of your robot project working', 0], ['Making fun of someone\'s singing', 1], ['Congratulating a friend on winning an art contest', 0],
        ['A photo of a test answer key', 1], ['A post about volunteering at the animal shelter', 0]],
      why: 'Things you made, kindness and helping others build a positive footprint. Teasing someone and sharing answer keys build a negative one.' },
    { t: 'mc', q: 'A weather app records your location every hour, even when you\'re not using it. What kind of footprint is this?',
      a: ['Active, because you typed it', 'Passive, because the app collects it in the background', 'Not a footprint at all', 'A screenshot'], c: 1,
      why: 'You did not post your location on purpose. The app collected it in the background, so it is a passive footprint.' },
    { t: 'order', q: 'Put these steps to <b>clean up your footprint</b> in a sensible order.',
      items: ['Search your own name or username to see what shows up', 'Look through your old posts and photos', 'Delete or hide the ones you no longer want online', 'Set your accounts so only people you know can see them', 'Keep sharing things you are proud of'],
      why: 'First find out what is out there, then review it, remove what you don\'t want, protect your accounts, and keep building a positive footprint.' },
    { t: 'type', q: 'A saved picture of what is on someone\'s screen is called a ___.', ans: ['screenshot', 'screen shot', 'a screenshot', 'screen capture', 'screengrab'], ph: 'one word',
      hint: 'You can take one by pressing buttons on your phone or keyboard.',
      why: 'A screenshot is a saved picture of a screen. It is one reason that deleted posts can still be seen.' },
    { t: 'mc', q: 'Which of these would make the <b>best</b> addition to your digital footprint before applying to a summer coding camp?',
      a: ['A rude comment on a gaming video', 'A short video explaining an app or game you built', 'A post saying school is boring', 'A photo of a friend sleeping in class'], c: 1,
      why: 'Sharing something you made shows your skills and interests. That builds a positive footprint people will be glad to see.' },
    { t: 'mc', scene: { sms: { from: 'Alex', body: 'haha look at this pic of you I posted, you look so weird 😂😂' } },
      q: 'Alex posted an embarrassing photo of you. What is the best first step?',
      a: ['Post an even worse photo of Alex', 'Ask Alex privately and politely to take it down', 'Ignore it and hope nobody sees it', 'Delete your own account'], c: 1,
      no: { 0: 'Getting back at Alex adds to both of your footprints and can start a fight.' },
      why: 'Your footprint includes what others post about you. Ask privately and politely first. If Alex won\'t remove it, ask a trusted adult for help or report it in the app.' }
  ],
  teacher: {
    overview: 'Students learn that every action online adds to a digital footprint, made of active data they share on purpose and passive data that apps collect in the background. They see why posts can last and spread even after being deleted, who might look at a footprint in the future, and how to build a positive footprint that shows their skills and character.',
    objectives: ['Define digital footprint and give examples.', 'Classify examples as active or passive footprints.', 'Explain why online information can be permanent and how it affects reputation.', 'Choose actions that build a positive footprint and clean up a negative one.'],
    skills: [['Privacy', 'tell apart data you share on purpose and data collected about you'], ['Responsible use', 'predict how a post could affect your reputation later'], ['Self-management', 'review and clean up your own online presence']],
    csta: ['2-IC-23', '2-IC-20'], cte: ['8.0', '2.0', '4.0'],
    wida: ['sort footprint examples with a partner and explain using "This is active/passive because ___"', 'describe orally who might see a post in the future', 'write two sentences describing a positive post using the sentence frames'],
    warmup: { title: 'What did you leave?', scene: { note: 'Think about yesterday.\nWhat did you do online?\nWhat information might an app have saved about you?' },
      prompt: 'List everything you did online yesterday. Circle anything you shared on purpose.', reveal: 'The circled items are your active footprint. Everything else (searches, clicks, location) may still have been saved: that is your passive footprint.' },
    teach: [
      { kicker: 'Big idea', title: 'Your digital footprint', html: '<p>A <b>digital footprint</b> is the trail of <b>data</b> you leave online: posts, likes, photos, searches, locations.</p><p>Like footprints in sand, it shows where you have been.</p>', note: 'Ask: can you go online without leaving a footprint? (Almost never.)' },
      { kicker: 'Two kinds', title: 'Active and passive', cards: [['Active', 'Shared on purpose: posts, comments, photos, profiles'], ['Passive', 'Collected in the background: clicks, location, watch time'], ['Who uses it', 'Apps use passive data for ads and recommendations'], ['Both count', 'Both are part of your footprint']], note: 'Quick check: a like = active; a map app saving your route = passive.' },
      { kicker: 'It lasts', title: 'Permanent and public', cards: [['Screenshots', 'Someone can save it before you delete it'], ['Shares', 'Posts spread beyond your friends'], ['Archives', 'Some sites keep copies of old pages'], ['Reputation', 'Coaches, colleges and bosses may look']], note: 'Ask: who might search for your name in five years?' },
      { kicker: 'Take charge', title: 'Build a positive footprint', cards: [['Share what you make', 'Projects, art, things you learned'], ['Use the check', 'Safe, Kind, True before you post'], ['Respect others', 'Ask before posting someone\'s photo'], ['Clean up', 'Review old posts and remove what you don\'t want']], note: 'Students will plan one positive post in Part C of the classwork.' }
    ],
    guided: { title: 'Active or passive?', items: [['Uploading a dance video', 'Active'], ['A shopping site remembering what you looked at', 'Passive'], ['Writing a review of a game', 'Active'], ['Your phone saving where you took a photo', 'Passive']] },
    misconceptions: ['"If I delete it, it\'s gone forever." Screenshots, shares and saved copies can keep it alive.', '"Only my friends can see my posts." Friends can share them, and settings can change.', '"I don\'t post, so I have no footprint." Passive data like searches and location is still collected.'],
    career: 'Social media managers and online reputation specialists help people and companies build a positive online presence. Privacy engineers design apps that collect less data about their users.',
    exit: { scene: { note: 'You search for a video game, watch two trailers,\nand then comment "can\'t wait!!" on one of them.' },
      qs: ['Which part is an active footprint?', 'Which parts are passive footprints?', 'Name one way to build a positive footprint.'], a: 'The comment · the search and which trailers you watched (and for how long) · share something you made, help others, use the Safe, Kind, True check, ask before posting photos of others.' },
    classwork: {
      A: { title: 'Active or passive?', skill: 'Privacy', instr: 'Write whether each item is an active or passive footprint, and explain how you know.', cols: ['Online action', 'Active or passive?', 'How I know'],
        rows: [['Posting a photo of your pet', 'Active', 'I chose to upload it'], ['A website saving which pages you clicked', 'Passive', 'The site recorded it in the background'], ['Commenting on a friend\'s video', 'Active', 'I typed the comment on purpose'],
          ['A game recording how many hours you played', 'Passive', 'The game tracked it while I played'], ['Filling out your profile with a bio', 'Active', 'I typed the bio myself']] },
      B: { title: 'Read the footprint', skill: 'Responsible use', scene: { post: { user: '@jett_skates', text: 'Took my dad\'s phone and posted from his account lol 😂 he has no idea\nAlso: skate park at 4 every day, come find me!', likes: 21, comments: [['@lia', 'dude 😂'], ['@marcos12', 'which skate park?']] } },
        qs: [['List two problems with this post. Explain how each could hurt Jett\'s footprint or safety.', 3, 'Using his dad\'s account without asking is dishonest and hurts his reputation (and his dad\'s). Sharing where he will be every day at 4 tells strangers where to find him, which is not safe.'], ['How could Jett rewrite this post so it builds a positive footprint?', 2, 'For example: post from his own account, share a skate trick he learned or a photo of the ramp, and leave out where and when he will be there.']] },
      C: { title: 'Plan a positive post', skill: 'Self-management', instr: 'Answer each question about your own positive post. You don\'t have to post it.',
        items: [['What is something you made, learned or did to help someone that you are proud of?', 'Answers vary: a project, art, a sport, volunteering, helping family.'], ['Who might see this post in the future, and what would it show them about you?', 'Answers vary: a coach, teacher, college or boss would see skills, effort or kindness.'], ['Does your post pass the Safe, Kind, True check? Explain.', 'Answers vary: no private details, nobody is embarrassed, everything is true.']] },
      D: [
        { q: 'Which of the following is an example of a passive digital footprint?', a: ['A photo you post', 'A comment you write', 'An app recording your location in the background', 'A profile bio you type'], c: 2 },
        { q: 'Why can a deleted post still cause problems?', a: ['Deleted posts come back after a week', 'Someone may have saved a screenshot or shared it', 'Deleting is against the rules', 'Only adults can delete posts'], c: 1 },
        { q: 'Which post would most likely build a positive digital footprint?', a: ['A video of a science project you built', 'A joke about a classmate\'s clothes', 'A photo of a quiz answer key', 'A post saying you skipped class'], c: 0 },
        { q: 'What is your reputation?', a: ['Your password', 'What other people think of you based on what they see and hear', 'The number of apps on your phone', 'Your username'], c: 1 }
      ],
      reflect: ['If someone searched your name or username today, what do you hope they would find? What could you do to make that true?', 'Answers vary. Look for a specific goal (for example, "my art") and an action (share projects, remove old posts, use the check).'],
      E: { pics: [['👣💻 The trail of information you leave online is your…', ['digital footprint', 'password', 'avatar'], 0], ['📸📱 A saved picture of a phone screen is a…', ['screenshot', 'rumor', 'setting'], 0]],
        bank: ['active', 'passive', 'reputation', 'permanent'], frames: [['A post I share on purpose is an ___ footprint.', 'active'], ['My location saved in the background is a ___ footprint.', 'passive'], ['What people think about me is my ___.', 'reputation'], ['Something that lasts a very long time is ___.', 'permanent']] }
    }
  }
});
DCT.lesson({
  id: '1.3', title: 'Screen Time and Balance', tagline: 'Healthy habits, apps designed to keep you watching, and a balanced day',
  goal: 'Describe how apps are designed to hold your attention, spot signs of too much screen time, and make a plan for a balanced day.',
  learn: [
    { h: 'Not all screen time is the same', html: `<p><b>Screen time</b> is the time you spend on phones, tablets, computers, TVs and game consoles. Some screen time is very different from others:</p>
      <ul><li><b>Creating:</b> making a video, coding a game, writing a story.</li><li><b>Learning:</b> homework, research, learning a new skill.</li>
      <li><b>Connecting:</b> video calling your grandma, playing with friends.</li><li><b>Scrolling:</b> watching video after video without really choosing.</li></ul>
      <p>The goal is <b>balance</b>: screens are one part of a day that also has sleep, movement, people and time outside.</p>` },
    { h: 'Apps are designed to keep you', html: `<p>Many apps earn more money when you stay longer, so they use design tricks to hold your attention:</p>
      <ul><li><b>Autoplay:</b> the next video starts by itself.</li><li><b>Endless scroll:</b> the feed never ends.</li>
      <li><b>Streaks:</b> you "lose" something if you skip a day.</li><li><b>Notifications:</b> buzzes and red dots pull you back in.</li>
      <li><b>Surprise rewards:</b> random prizes or likes keep you checking.</li></ul>`,
      tip: 'Knowing the trick is the first step. When you notice autoplay or a streak pulling you in, you can decide for yourself.' },
    { h: 'Signs of too much', html: `<p>Screen time may be out of balance when:</p>
      <ul><li>you stay up late and feel tired at school (most middle schoolers need about 9 or more hours of sleep)</li><li>homework or chores keep getting skipped</li>
      <li>you feel grumpy, anxious or left out after scrolling</li><li>your eyes feel tired or you get headaches</li><li>you lose track of time and it is hard to stop</li></ul>` },
    { h: 'Take control', html: `<p>Small changes make a big difference:</p>
      <ul><li>Turn off notifications you don't need, and turn off autoplay.</li><li>Charge your phone <b>outside your bedroom</b> at night.</li>
      <li>Use a timer or the screen time setting on your device.</li><li>Follow the <b>20-20-20 rule</b>: every 20 minutes, look at something about 20 feet away for 20 seconds.</li>
      <li>Plan screen-free time for sleep, meals, movement and friends.</li></ul>`,
      scene: { settings: { title: 'Settings · Focus', rows: [['Autoplay next video', false, 'Turned off'], ['Notifications during homework', false, '4 pm to 6 pm'], ['Daily time reminder', true, 'After 1 hour']] } } }
  ],
  vocab: [['screen time', 'the time you spend using phones, tablets, computers, TVs and game consoles', 'tiempo de pantalla'],
    ['balance', 'a healthy mix of different activities in your day', 'equilibrio'],
    ['notification', 'an alert from an app, like a buzz, sound or red dot', 'notificación'],
    ['autoplay', 'a setting that starts the next video by itself', 'reproducción automática'],
    ['streak', 'a count of days in a row you used an app, which you lose if you skip a day', 'racha'],
    ['habit', 'something you do so often that you do it without thinking', 'hábito'],
    ['attention', 'what you are focusing on', 'atención']],
  frames: ['I use screens for ___, which is creating / learning / connecting / scrolling.', 'This app keeps me watching with ___.', 'A sign my screen time is out of balance is ___.', 'To keep balance, I will ___.'],
  recap: 'Not all screen time is the same: creating, learning and connecting are different from endless scrolling. Apps use tricks like autoplay, streaks and notifications to hold your attention. Notice them, use settings and timers, and keep a balanced day.',
  challenges: [
    { t: 'sort', q: 'What kind of screen time is it? Sort each one.', bins: ['Creating or learning', 'Scrolling without choosing'],
      items: [['Coding a simple game', 0], ['Watching 40 short videos in a row', 1], ['Researching sharks for a report', 0],
        ['Editing a video of your soccer team', 0], ['Scrolling the same feed for an hour without stopping', 1], ['Learning guitar chords from a lesson video', 0]],
      why: 'Creating and learning use screens as a tool. Endless scrolling is screen time where the app decides what comes next.' },
    { t: 'sort', q: 'Is each feature a design trick to keep you using the app, or a tool that helps you stay in control?', bins: ['Trick to keep you using it', 'Helps you stay in control'],
      items: [['Autoplay starts the next video', 0], ['A daily time limit reminder', 1], ['A streak you lose if you skip a day', 0],
        ['"Do not disturb" mode at bedtime', 1], ['A feed that never ends', 0], ['Turning off notifications for a game', 1]],
      why: 'Autoplay, streaks and endless feeds are designed to keep you on the app. Time reminders, do not disturb and turning off notifications put you back in charge.' },
    { t: 'mc', q: 'Why do many free apps use autoplay and endless scroll?',
      a: ['Because it helps you sleep better', 'Because the longer you stay, the more ads they can show and the more money they make', 'Because the law says every app must have them', 'Because it uses less battery'], c: 1,
      why: 'Many free apps earn money from ads. The longer you stay, the more ads they can show, so they design features that make it hard to stop.' },
    { t: 'mc', scene: { settings: { title: 'Settings · Video app', rows: [['Autoplay next video', true], ['Notifications', true, 'All notifications'], ['Daily time reminder', false], ['Dark mode', true]] } },
      q: 'Zoe keeps watching videos during homework time. Which change to these settings would help her the most?',
      a: ['Turn off dark mode', 'Turn off autoplay and notifications, and turn on a daily time reminder', 'Turn on more notifications', 'Change the app\'s color'], c: 1,
      why: 'Autoplay and notifications pull her back in. Turning them off and adding a time reminder helps her decide when to stop.' },
    { t: 'multi', q: 'Which could be signs that someone\'s screen time is out of balance? Choose all that apply.',
      a: ['Staying up late and feeling tired at school', 'Skipping homework to keep playing', 'Using a video call to talk to a grandparent', 'Feeling grumpy or left out after scrolling', 'Getting headaches or tired eyes', 'Using a timer to stop after one hour'],
      c: [0, 1, 3, 4], why: 'Lost sleep, skipped homework, bad feelings after scrolling and tired eyes are warning signs. Calling family and using a timer are healthy choices.' },
    { t: 'mc', q: 'What is the <b>20-20-20 rule</b>?',
      a: ['Play for 20 hours a week', 'Every 20 minutes, look at something about 20 feet away for 20 seconds', 'Have 20 friends online', 'Charge your phone to 20% every night'], c: 1,
      why: 'Looking far away for a short break every 20 minutes rests your eyes when you use screens.' },
    { t: 'order', q: 'Put this healthy school-night routine in a sensible order.',
      items: ['Finish homework with notifications turned off', 'Eat dinner with no screens at the table', 'Play a game or chat with friends for a set time', 'Put the phone on its charger outside the bedroom', 'Go to sleep on time'],
      why: 'Work first with fewer distractions, then screen-free family time, then fun screen time with a limit, then phone away before bed so it doesn\'t keep you awake.' },
    { t: 'type', q: 'A setting that starts the next video by itself is called ___.', ans: ['autoplay', 'auto play', 'auto-play'], ph: 'one word',
      hint: 'It plays automatically.', why: 'Autoplay starts the next video before you choose to. Turning it off helps you decide when to stop.' },
    { t: 'spot', title: 'Balance check', q: 'Here is Leo\'s Saturday. Tap every part that is <b>out of balance</b> or could hurt his health.',
      lines: ['9:00 Soccer practice with the team', '12:00 Lunch with family', '1:00 to 6:00 Watched videos the whole afternoon without a break', '6:30 Built a website for his class project', '11:45 Still scrolling in bed with the phone', '12:30 Fell asleep with the phone on the pillow'],
      c: [2, 4, 5], hint: 'Look for very long stretches of scrolling and screens at bedtime.',
      why: 'Five hours of nonstop videos and scrolling late in bed are out of balance. Soccer, family lunch and building a website are healthy uses of his day.' },
    { t: 'mc', scene: { sms: { from: 'SnapStreak App', body: '🔥 Your 212-day streak with Mia ends in 1 hour! Don\'t lose it!' } },
      q: 'Ivy is at her cousin\'s birthday party when this notification arrives. What does the streak feature want her to do?',
      a: ['Enjoy the party and forget the app', 'Stop what she is doing and open the app right now', 'Turn off her phone for the night', 'Call Mia on the phone'], c: 1,
      why: 'Streaks use the fear of losing something to pull you back to the app. Ivy can decide that the party matters more than a number.' },
    { t: 'mc', q: 'Which is the <b>best</b> plan for a balanced school night?',
      a: ['Screens all evening, sleep when tired', 'No screens ever, even for homework', 'Homework first, set time for games or videos, and phone charging outside the bedroom', 'Scroll in bed until falling asleep'], c: 2,
      why: 'Balance does not mean no screens. It means making time for homework, fun, people and enough sleep.' },
    { t: 'mc', q: 'Owen says, "I can\'t stop scrolling, so I just have bad willpower." What would you tell him?',
      a: ['"You\'re right, it\'s all your fault."', '"Apps are designed to be hard to stop. Turning off autoplay and using a timer can help."', '"Delete every app forever."', '"Scroll faster so you finish sooner."'], c: 1,
      why: 'Many apps are built by teams to keep people watching. Knowing that, Owen can use settings and timers to take back control.' }
  ],
  teacher: {
    overview: 'Students look at their own screen use and learn that not all screen time is equal: creating, learning and connecting are different from passive scrolling. They identify the attention design features apps use (autoplay, endless scroll, streaks, notifications, surprise rewards), recognize signs that screen time is out of balance, and make a personal plan using device settings, timers and screen-free times.',
    objectives: ['Classify screen time as creating, learning, connecting or scrolling.', 'Identify design features that keep users on an app and explain why companies use them.', 'Recognize signs that screen time is out of balance.', 'Make a plan that uses settings, timers and routines to keep a balanced day.'],
    skills: [['Technology and society', 'explain how app design affects the way people spend their time'], ['Wellness', 'recognize healthy and unhealthy technology habits'], ['Self-management', 'use device settings to control notifications and screen time']],
    csta: ['2-IC-20', '2-IC-21'], cte: ['8.0', '4.0', '5.0'],
    wida: ['describe your own screen time to a partner using "I use screens for ___"', 'explain orally how one design trick works', 'write a balance plan with three "To keep balance, I will ___" sentences'],
    warmup: { title: 'My screen day', scene: { note: 'Yesterday, about how much time did you spend:\n• creating or learning on a screen?\n• connecting with people?\n• scrolling or watching without choosing?' },
      prompt: 'Make a quick guess for each one. Which one was the biggest?', reveal: 'Many people are surprised by how much time goes to scrolling. Today we learn why, and what we can do about it.' },
    teach: [
      { kicker: 'Big idea', title: 'Not all screen time is the same', cards: [['Creating', 'Making videos, art, code, stories'], ['Learning', 'Homework, research, new skills'], ['Connecting', 'Calls and games with people you know'], ['Scrolling', 'Watching whatever comes next']], note: 'Ask: which kind of screen time makes you feel best afterwards?' },
      { kicker: 'Design', title: 'Apps built to keep you', cards: [['Autoplay', 'The next video starts by itself'], ['Endless scroll', 'The feed never ends'], ['Streaks', 'Fear of losing a count'], ['Notifications', 'Buzzes and red dots pull you back']], note: 'Free apps earn money from ads and time spent. That is why these features exist.' },
      { kicker: 'Warning signs', title: 'Out of balance?', cards: [['Sleep', 'Staying up late, tired at school'], ['Skipping', 'Homework and chores left undone'], ['Feelings', 'Grumpy, anxious or left out after scrolling'], ['Body', 'Tired eyes, headaches, not moving']], note: 'Keep this non-judgmental. Everyone struggles with this, including adults.' },
      { kicker: 'Take control', title: 'Tools for balance', cards: [['Settings', 'Turn off autoplay and extra notifications'], ['Bedtime', 'Charge the phone outside the bedroom'], ['Timers', 'Use a time reminder or screen time limits'], ['20-20-20', 'Every 20 minutes, look 20 feet away for 20 seconds']], note: 'If students have devices, show where the screen time and notification settings are.' }
    ],
    guided: { title: 'Trick or tool?', items: [['Autoplay', 'Trick: keeps you watching'], ['Do not disturb at bedtime', 'Tool: puts you in control'], ['A streak counter', 'Trick: fear of losing it'], ['A one-hour time reminder', 'Tool: helps you stop']] },
    misconceptions: ['"All screen time is bad." Creating, learning and connecting can be great uses of screens. Balance is the goal.', '"If I can\'t stop, I just have bad willpower." Apps are designed by experts to be hard to put down.', '"Phones in bed help me fall asleep." Screen light and notifications usually make sleep worse.'],
    career: 'User experience (UX) designers decide how apps look and behave. Ethical designers build features like time reminders that respect people\'s time and health.',
    exit: { scene: { settings: { title: 'Settings', rows: [['Autoplay', true], ['Notifications at night', true], ['Screen time reminder', false]] } },
      qs: ['Which setting would you change first, and why?', 'Name one design trick that keeps people on an app.', 'Name one sign that screen time is out of balance.'], a: 'Any change with a reason, for example turn off autoplay so videos don\'t keep starting · autoplay, endless scroll, streaks, notifications, surprise rewards · tired from staying up late, skipped homework, bad feelings, tired eyes or headaches.' },
    classwork: {
      A: { title: 'Trick or tool?', skill: 'Technology and society', instr: 'Decide if each feature is a trick to keep you on an app or a tool that helps you stay in control. Explain why.', cols: ['Feature', 'Trick or tool?', 'Why'],
        rows: [['The next episode starts in 5 seconds', 'Trick', 'Autoplay keeps you watching without choosing'], ['A reminder after 1 hour of use', 'Tool', 'It helps you notice the time and decide'], ['A red dot showing 9 new messages', 'Trick', 'It pulls you back to check the app'],
          ['Do not disturb from 9 pm to 7 am', 'Tool', 'It stops buzzes so you can sleep'], ['A daily prize for opening the app', 'Trick', 'Rewards make you come back every day']] },
      B: { title: 'Fix the settings', skill: 'Self-management', scene: { settings: { title: 'Settings · Ana\'s phone', rows: [['Autoplay videos', true], ['Game notifications', true, 'Every 10 minutes'], ['Screen time limit', false], ['Phone charges', true, 'Next to her bed']] } },
        qs: [['Ana is always tired at school and forgets her homework. Name two changes she should make and explain how each one helps.', 3, 'For example: turn off autoplay so videos don\'t keep playing; turn off or limit game notifications so they don\'t interrupt homework; turn on a screen time limit; charge the phone outside her bedroom so she sleeps better.'], ['Which change do you think would help her most? Why?', 2, 'Answers vary with a reason. Charging the phone outside the bedroom often helps most because it protects sleep.']] },
      C: { title: 'My balance plan', skill: 'Wellness', instr: 'Write your own plan. Be specific.',
        items: [['One setting I will change on a device I use:', 'Answers vary, for example turn off autoplay or notifications.'], ['One screen-free time in my day:', 'Answers vary, for example dinner or the hour before bed.'], ['One screen activity I want to do more of (creating, learning or connecting):', 'Answers vary, for example coding, drawing apps, calling a relative.']] },
      D: [
        { q: 'Which feature is designed mainly to keep people using an app longer?', a: ['A daily time limit', 'Autoplay', 'Do not disturb mode', 'A sleep reminder'], c: 1 },
        { q: 'Which is a sign that screen time may be out of balance?', a: ['Video calling a grandparent', 'Using a timer', 'Staying up late on a phone and feeling tired at school', 'Researching for a project'], c: 2 },
        { q: 'What does the 20-20-20 rule help with?', a: ['Resting your eyes', 'Getting more followers', 'Charging your battery', 'Typing faster'], c: 0 },
        { q: 'Which screen activity is an example of creating?', a: ['Scrolling a feed', 'Watching autoplay videos', 'Making a stop-motion video', 'Checking notifications'], c: 2 }
      ],
      reflect: ['Which design trick pulls you in the most? What will you try this week to take back control?', 'Answers vary. Look for a named feature (autoplay, streaks, notifications, endless scroll) and a specific action.'],
      E: { pics: [['🔔📱 A buzz or red dot from an app is a…', ['notification', 'footprint', 'rumor'], 0], ['⚖️ A healthy mix of activities in your day is…', ['balance', 'autoplay', 'a streak'], 0]],
        bank: ['autoplay', 'streak', 'habit', 'sleep'], frames: [['The next video starts by itself because of ___.', 'autoplay'], ['A count of days in a row that you lose if you skip is a ___.', 'streak'], ['Something I do without thinking is a ___.', 'habit'], ['I charge my phone outside my room so I can ___.', 'sleep']] }
    }
  }
});
DCT.lesson({
  id: '1.4', title: 'My Online Identity', tagline: 'Usernames, avatars and profiles that show who you are without giving away private details',
  goal: 'Create a safe online identity, decide what to show and what to keep private in a profile, and recognize that people online may not be who they say they are.',
  learn: [
    { h: 'Your online identity', html: `<p>Your <b>online identity</b> is how you show yourself online: your <b>username</b>, your <b>avatar</b> or profile picture, your <b>bio</b>, and what you post.</p>
      <p>You get to choose what to share. A good online identity shows your interests and personality <b>without</b> giving away private details.</p>` },
    { h: 'Safe usernames and avatars', html: `<p>A safe username does <b>not</b> include your full name, birthday, age, school, town or address.</p>
      <ul><li>Safe: <b>PixelPanda</b>, <b>StarChef_Draws</b>, <b>RocketReader</b></li><li>Not safe: <b>MayaLopez2013</b>, <b>JakeLincolnMS</b>, <b>Ava_OakStreet</b></li></ul>
      <p>An <b>avatar</b> (a character or drawing that stands for you) is often safer than a real photo, especially on games and public sites.</p>`,
      tip: 'Use a username that matches something you like, plus a word or number that has nothing to do with your age or address.' },
    { h: 'What to show, what to hide', html: `<p>Think about each part of a profile before you fill it in:</p>
      <ul><li><b>OK to share:</b> hobbies, favorite games or books, things you made.</li><li><b>Keep private:</b> full name, address, phone number, school, birthday, passwords, your daily schedule.</li></ul>
      <p>Set your profile to <b>private</b> or <b>friends only</b> when you can, so strangers can't see everything.</p>`,
      scene: { post: { user: 'StarChef_Draws', pic: '🎨🍰', text: 'Bio: I love drawing, baking and dragon books 🐉', likes: 31 } } },
    { h: 'People can pretend', html: `<p>Online, people can <b>pretend</b> to be someone else. A "13-year-old gamer" could really be an adult. Someone could make a <b>fake account</b> using another person's name or photo.</p>
      <p>Be the same good person online that you are in person, and remember that you can't always know who is on the other side. If someone pretends to be you, <b>report</b> the account and tell a trusted adult.</p>` }
  ],
  vocab: [['online identity', 'how you show yourself online, through your username, picture, profile and posts', 'identidad en línea'],
    ['username', 'the name you use on an app, game or website', 'nombre de usuario'],
    ['avatar', 'a character or picture that stands for you online', 'avatar'],
    ['profile', 'the page about you on an app or website', 'perfil'],
    ['bio', 'a short sentence about you on your profile', 'biografía (bio)'],
    ['personal information', 'details that can identify or find you, like your full name, address or school', 'información personal'],
    ['fake account', 'an account made by someone pretending to be another person', 'cuenta falsa']],
  frames: ['A safe username does not include ___.', 'In my profile, it is OK to share ___.', 'I keep ___ private because ___.', 'If someone pretends to be me online, I will ___.'],
  recap: 'Your online identity is your username, avatar, bio and posts. Show your interests, not your private details: no full name, school, address, birthday or schedule. People online may not be who they say they are, so keep your profile private and report fake accounts.',
  challenges: [
    { t: 'sort', q: 'Is each username safe or not safe? Sort them.', bins: ['Safe username', 'Not safe'],
      items: [['PixelPanda', 0], ['MayaLopez2013', 1], ['RocketReader', 0], ['JakeLincolnMiddle', 1], ['GreenDragon77', 0], ['Ava_OakStreet', 1]],
      why: 'Safe usernames don\'t show your full name, birth year, school or street. MayaLopez2013, JakeLincolnMiddle and Ava_OakStreet give away private details.' },
    { t: 'mc', q: 'Carlos, who is 12, loves soccer and goes to Riverside Middle School. Which username is the <b>safest</b> choice?',
      a: ['Carlos_Riverside12', 'CarlosGarcia', 'GoalKeeperGalaxy', 'Carlos_age12'], c: 2,
      why: 'GoalKeeperGalaxy shows his interest in soccer without giving away his name, age or school.' },
    { t: 'multi', q: 'Mina is filling out her profile on a drawing app. Which things are OK to share? Choose all that apply.',
      a: ['Her favorite thing to draw', 'Her home address', 'Drawings she made', 'Her phone number', 'That she likes cats', 'The time she walks home every day'],
      c: [0, 2, 4], why: 'Hobbies, art and favorite things show her personality. Her address, phone number and daily schedule could help a stranger find her.' },
    { t: 'spot', title: 'Find the private details', q: 'Here is a made-up profile. Tap every line that shares <b>personal information</b> that should stay private.',
      lines: ['Name: Lily Chen', 'Hobbies: piano and volleyball 🏐', 'School: Westwood Middle, 7th grade', 'Favorite book: The Lost Planet', 'Phone: 555-0142', 'Usually at Pine Park after school'],
      c: [0, 2, 4, 5], hint: 'Look for details that could help someone find Lily or contact her.',
      why: 'Her full name, school, phone number and where she is after school could help a stranger find or contact her. Hobbies and a favorite book are fine to share.' },
    { t: 'mc', q: 'Why is an avatar often a safer choice than a real photo on a public game?',
      a: ['Avatars make the game faster', 'Strangers can\'t use an avatar to recognize what you look like', 'Real photos are against every game\'s rules', 'Avatars are always free'], c: 1,
      why: 'A real photo shows strangers what you look like. An avatar still shows your style, but keeps your face private.' },
    { t: 'mc', scene: { chat: [['xX_Skyler_Xx', 'hey ur really good at this game! im 13 too'], ['xX_Skyler_Xx', 'whats ur real name and what school do u go to?'], ['xX_Skyler_Xx', 'dont tell ur parents we talk ok? its our secret']] },
      q: 'What is the <b>biggest</b> warning sign in these messages?',
      a: ['Skyler says you are good at the game', 'Skyler uses a username with an X', 'Skyler asks for private details and asks you to keep it a secret from your parents', 'Skyler types without capital letters'], c: 2,
      why: 'Asking for your real name and school, and asking you to keep it secret from your parents, are big warning signs. Skyler may not be who they say. Stop replying, block, and tell a trusted adult.' },
    { t: 'sort', q: 'Show it or keep it private? Sort each part of a profile.', bins: ['OK to show', 'Keep private'],
      items: [['Favorite video game', 0], ['Birthday with the year', 1], ['A drawing you made', 0], ['Your password', 1], ['Your favorite sports team', 0], ['Your town and street', 1]],
      why: 'Interests and things you make are OK. Your birthday, password and where you live should stay private.' },
    { t: 'type', q: 'A character or drawing that stands for you online, instead of a real photo, is called an ___.', ans: ['avatar', 'an avatar'], ph: 'one word',
      hint: 'Many games let you design one.', why: 'An avatar represents you online without showing your real face.' },
    { t: 'order', q: 'Put the steps for setting up a safe new profile in a sensible order.',
      items: ['Ask a parent or guardian if the app is OK for your age', 'Choose a username with no private details', 'Pick an avatar instead of a real photo', 'Write a bio about your interests only', 'Set the profile to private or friends only'],
      why: 'Check the app is OK first, then build each part of the profile safely, and finish by choosing who can see it.' },
    { t: 'mc', scene: { sms: { from: 'Jaden', body: 'someone made an account with your name and your school photo and is posting mean stuff!!' } },
      q: 'Someone made a fake account pretending to be you. What should you do first?',
      a: ['Make a fake account of them to get even', 'Report the account to the app and tell a trusted adult', 'Ignore it, it will go away', 'Post your password so people know the real you'], c: 1,
      why: 'Pretending to be someone else breaks the rules of most apps. Report the fake account and tell a trusted adult so they can help get it removed.' },
    { t: 'mc', q: 'Which statement about online identity is the <b>best</b> advice?',
      a: ['Act like a totally different, meaner person online', 'Be the same kind person online as in real life, and keep private details private', 'Share everything about yourself so people trust you', 'Never have any online accounts'], c: 1,
      why: 'Your values should be the same online and offline. You can be yourself while still protecting private information.' },
    { t: 'mc', scene: { settings: { title: 'Profile privacy', rows: [['Who can see my posts', false, 'Everyone (public)'], ['Who can message me', false, 'Anyone'], ['Show my location', true]] } },
      q: 'Which settings change would make this profile <b>safest</b>?',
      a: ['Keep everything as it is', 'Posts: friends only, messages: friends only, location: off', 'Turn location on for everyone', 'Let anyone message, but hide posts'], c: 1,
      why: 'Friends-only posts and messages keep strangers out, and turning off location stops the app from showing where you are.' }
  ],
  teacher: {
    overview: 'Students design a safe online identity. They learn what makes a username and avatar safe, decide which profile details are fine to share (interests, creations) and which must stay private (full name, school, address, birthday, schedule, passwords), and use privacy settings. They also learn that people online can pretend to be someone else, how to spot warning signs, and what to do about fake accounts.',
    objectives: ['Create a username and avatar that do not reveal personal information.', 'Sort profile details into "OK to show" and "keep private."', 'Choose privacy settings that limit who can see and contact them.', 'Recognize warning signs that someone online is not who they say, and respond by blocking, reporting and telling a trusted adult.'],
    skills: [['Privacy', 'decide which personal information to share and which to protect'], ['Online safety', 'recognize warning signs from strangers and respond safely'], ['Identity', 'present yourself online in a way that matches your values']],
    csta: ['2-IC-23', '2-NI-05'], cte: ['8.0', '2.0', '5.0'],
    wida: ['explain to a partner why a username is safe or not safe using "A safe username does not include ___"', 'describe orally what to do if someone pretends to be you', 'write a safe profile bio of 1 to 2 sentences'],
    warmup: { title: 'Username detective', scene: { note: 'Here is a username: EmmaJ_2014_Houston\nWhat can you learn about this person from it?' },
      prompt: 'Write everything a stranger could guess from this username.', reveal: 'Her first name, last initial, likely birth year (so her age) and her city. That is a lot of private information in one name!' },
    teach: [
      { kicker: 'Big idea', title: 'Your online identity', html: '<p>Your <b>online identity</b> is your username, avatar, bio and posts.</p><p>You choose what to share. Show your <b>interests</b>, not your <b>private details</b>.</p>', note: 'Ask: how is your online identity like your outfit? (You choose how you present yourself.)' },
      { kicker: 'Names and pictures', title: 'Safe usernames and avatars', cards: [['No real name', 'Skip your full name and last name'], ['No numbers that tell', 'Skip birth year, age and street numbers'], ['No places', 'Skip your school and town'], ['Avatar', 'A character instead of your real photo']], note: 'Have students invent a safe username in 30 seconds and share it with a partner.' },
      { kicker: 'Profiles', title: 'Show or hide?', cards: [['Show', 'Hobbies, favorites, things you made'], ['Hide', 'Full name, address, phone, school'], ['Hide', 'Birthday, passwords, daily schedule'], ['Settings', 'Private or friends only when you can']], note: 'Point out that a daily schedule ("at the park every day at 4") is private information too.' },
      { kicker: 'Be careful', title: 'People can pretend', cards: [['Fake ages', 'A "13-year-old" could be an adult'], ['Warning signs', 'Asks for private info or to keep secrets'], ['Fake accounts', 'Someone uses another person\'s name or photo'], ['What to do', 'Stop, block, report, tell a trusted adult']], note: 'Keep this calm and practical. Most people online are fine, but students should know the warning signs.' }
    ],
    guided: { title: 'Safe or not safe?', items: [['Username: MoonlitMarker', 'Safe: no private details'], ['Username: TylerBrooks_Grade7', 'Not safe: full name and grade'], ['Bio: "I build Lego cities and love space"', 'Safe: interests only'], ['Bio: "Walk home on Elm St every day at 3:15"', 'Not safe: location and schedule']] },
    misconceptions: ['"A private account means nothing can be seen." Friends can still screenshot or share, and some details (like your username and picture) may still be public.', '"I can tell if someone online is lying." People who pretend are often very good at it, which is why we watch for warning signs instead.', '"A fake account of me isn\'t a big deal." It can hurt your reputation. Report it and get help from an adult.'],
    career: 'Identity and access management specialists in cybersecurity protect people\'s accounts and stop impostors. Trust and safety teams at apps remove fake accounts every day.',
    exit: { scene: { note: 'Username idea: Marcus_Lakeview_2013' },
      qs: ['What private information does this username show?', 'Write a safer username for Marcus.', 'Name one warning sign that someone online may not be who they say.'], a: 'His first name, probably his school or town (Lakeview) and his birth year · any username with no name, place or birth year, for example LakeSkater or BlueComet55 · asks for private details, asks to keep secrets from parents, wants to meet, offers gifts, pressures you.' },
    classwork: {
      A: { title: 'Show or keep private?', skill: 'Privacy', instr: 'Decide if each detail is OK to show in a public profile or should be kept private. Explain why.', cols: ['Profile detail', 'Show or keep private?', 'Why'],
        rows: [['"I love drawing dragons"', 'Show', 'It is an interest and doesn\'t help anyone find me'], ['My school\'s name', 'Keep private', 'It tells strangers where I am every day'], ['A photo of my clay project', 'Show', 'It shows what I made, with no private details'],
          ['My birthday with the year', 'Keep private', 'It shows my age and can be used to guess passwords or answers to security questions'], ['"Home alone every day after 3"', 'Keep private', 'It tells strangers my schedule and when I am alone']] },
      B: { title: 'Fix the profile', skill: 'Identity', scene: { post: { user: 'SofiaRamirez_2013', pic: '📷 (real photo in a school sweatshirt)', text: 'Bio: Hi! I\'m Sofia, 7th grade at Hillcrest Middle. I live by the big library on Main St. I love soccer and making slime!', likes: 6 } },
        qs: [['List four pieces of personal information in Sofia\'s profile that she should remove.', 3, 'Her full name (in the username), her birth year (2013), her school (Hillcrest Middle, also on the sweatshirt), her grade, and where she lives (by the library on Main St). The real photo also shows her face.'], ['Rewrite Sofia\'s username and bio so they are safe but still show who she is.', 2, 'For example: username SlimeStriker; bio "I love soccer and making slime!" with an avatar instead of the real photo.']] },
      C: { title: 'What should they do?', skill: 'Online safety', instr: 'Write what the student should do and why.',
        items: [['A new game friend says they are 12 and asks Ty for a photo of himself in his school uniform.', 'Say no, stop replying, block and tell a trusted adult. A school uniform shows his school, and the person may not be who they say.'], ['Jess finds an account using her name and photo that is posting mean comments.', 'Take screenshots for proof, report the fake account to the app, and tell a trusted adult.'], ['Dev wants a username that shows he loves basketball.', 'Use something like HoopsHero or DunkMaster88, with no name, age, school or town.']] },
      D: [
        { q: 'Which username is the safest?', a: ['EmmaWilson2012', 'Emma_CedarMiddle', 'CosmicCupcake', 'Emma_age13'], c: 2 },
        { q: 'Which detail is OK to share in a public profile?', a: ['Your home address', 'Your favorite book', 'Your phone number', 'Your school name'], c: 1 },
        { q: 'Someone you met in a game asks you to keep your chats a secret from your parents. What should you do?', a: ['Keep the secret', 'Give them your phone number instead', 'Stop replying, block them and tell a trusted adult', 'Ask them for their address'], c: 2 },
        { q: 'What is an avatar?', a: ['A kind of virus', 'A character or picture that stands for you online', 'A password', 'A type of fake account'], c: 1 }
      ],
      reflect: ['Design your own safe online identity: write a username and a one-sentence bio, and explain why both are safe.', 'Answers vary. The username and bio should show interests only, with no full name, age, school, town or schedule.'],
      E: { pics: [['🐼🎮 A cartoon character that stands for you in a game is an…', ['avatar', 'address', 'alarm'], 0], ['🏠📍 Your home address is…', ['personal information', 'a hobby', 'a username'], 0]],
        bank: ['username', 'private', 'profile', 'report'], frames: [['The name I use on a game is my ___.', 'username'], ['My school name should stay ___.', 'private'], ['The page about me on an app is my ___.', 'profile'], ['If someone makes a fake account of me, I ___ it.', 'report']] }
    }
  }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
