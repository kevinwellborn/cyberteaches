// Digital Citizenship Classroom Edition · Unit 1: My Digital Life. All writing is original CyberTeaches content, and every
// person, username, app, school and message below is made up.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat ([name, text, me?]), browser, table, paper, note, post ({user, text, pic, likes, comments, ad}),
// settings ({title, rows: [[label, on, note]]}). q/a/items text is raw HTML: write angle brackets only inside scenes or spot
// lines (those are escaped).
// teacher = removed here. The full lessons (with the teacher kit) are in tools/digcit/keys/lessons (git-ignored,
// encrypted copy tools/digcit/lessons-src.enc.json). Edit those, then run node tools/lessons-split.js digcit.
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following is a responsibility of a digital citizen?","a":["Getting the most followers","Checking that information is true before sharing it","Answering every message right away","Playing online games every day"],"c":1},
    {"q":"Which question is part of the Safe, Kind, True check?","a":["Is it funny?","Will it go viral?","Is it kind to the people in it?","Is it the newest app?"],"c":2},
    {"q":"Who is a digital citizen?","a":["Only people with a social media account","Anyone who uses technology and the internet","Only adults","Only people who build apps"],"c":1},
    {"q":"A message you sent to one friend could be seen by many people. Why?","a":["Messages delete themselves after one day","Others can screenshot, forward or share it","Only teachers can read messages","Apps never save messages"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following is an example of a passive digital footprint?","a":["A photo you post","A comment you write","An app recording your location in the background","A profile bio you type"],"c":2},
    {"q":"Why can a deleted post still cause problems?","a":["Deleted posts come back after a week","Someone may have saved a screenshot or shared it","Deleting is against the rules","Only adults can delete posts"],"c":1},
    {"q":"Which post would most likely build a positive digital footprint?","a":["A video of a science project you built","A joke about a classmate's clothes","A photo of a quiz answer key","A post saying you skipped class"],"c":0},
    {"q":"What is your reputation?","a":["Your password","What other people think of you based on what they see and hear","The number of apps on your phone","Your username"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which feature is designed mainly to keep people using an app longer?","a":["A daily time limit","Autoplay","Do not disturb mode","A sleep reminder"],"c":1},
    {"q":"Which is a sign that screen time may be out of balance?","a":["Video calling a grandparent","Using a timer","Staying up late on a phone and feeling tired at school","Researching for a project"],"c":2},
    {"q":"What does the 20-20-20 rule help with?","a":["Resting your eyes","Getting more followers","Charging your battery","Typing faster"],"c":0},
    {"q":"Which screen activity is an example of creating?","a":["Scrolling a feed","Watching autoplay videos","Making a stop-motion video","Checking notifications"],"c":2}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which username is the safest?","a":["EmmaWilson2012","Emma_CedarMiddle","CosmicCupcake","Emma_age13"],"c":2},
    {"q":"Which detail is OK to share in a public profile?","a":["Your home address","Your favorite book","Your phone number","Your school name"],"c":1},
    {"q":"Someone you met in a game asks you to keep your chats a secret from your parents. What should you do?","a":["Keep the secret","Give them your phone number instead","Stop replying, block them and tell a trusted adult","Ask them for their address"],"c":2},
    {"q":"What is an avatar?","a":["A kind of virus","A character or picture that stands for you online","A password","A type of fake account"],"c":1}
  ] } }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
