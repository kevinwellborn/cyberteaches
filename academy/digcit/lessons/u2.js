// Digital Citizenship Classroom Edition · Unit 2: Privacy and Safety. All writing is original CyberTeaches content, and every
// person, username, app, website, phone number and message below is made up. Same format as lessons/u1.js.
(function(DCT){
DCT.lesson({
  id: '2.1', title: 'Private or Public?', tagline: 'Personal information, what never to share, and the tradeoffs of going public',
  goal: 'Sort personal information into never share, ask an adult and OK to share, and explain the tradeoffs of making information public.',
  learn: [
    { h: 'What is personal information?', html: `<p><b>Personal information</b> is any detail that could help someone <b>identify</b> you, <b>find</b> you or <b>pretend to be</b> you. Some of it is more risky to share than other parts.</p>
      <ul><li><b>Never share online:</b> passwords and login codes, your home address, your phone number, ID numbers, where you are right now, when you are home alone.</li>
      <li><b>Ask a trusted adult first:</b> your full name, birthday, school name, photos of yourself, your town.</li>
      <li><b>Usually OK:</b> hobbies, favorite books, games, music and food, things you made.</li></ul>`,
      tip: 'A trusted adult is a parent, guardian, teacher, school counselor or another grown-up you know well who will help you.' },
    { h: 'Little pieces add up', html: `<p>One detail may seem harmless. But small pieces can be put together like a puzzle.</p>
      <p>A username with your first name, a photo in your team jersey, and a post that says "walking home after practice" can tell a stranger <b>who you are, where you go and when</b>.</p>`,
      scene: { post: { user: '@ella_runs', pic: '🏃‍♀️ (photo in a Lakeside Lions jersey)', text: 'Practice done! Walking home now 😊', likes: 14 } } },
    { h: 'Photos say more than you think', html: `<p>Before you share a photo, look at the <b>background</b>: house numbers, street signs, school logos, a car license plate, mail with your address.</p>
      <p>Many phones also save the <b>location</b> where a photo was taken inside the photo file. You can turn this off in your camera settings.</p>` },
    { h: 'Public or private: a tradeoff', html: `<p>Making something <b>public</b> lets more people see it. That can be great for sharing a science project or a fundraiser. But it also means you can't control who sees it, saves it or shares it.</p>
      <p>Keeping something <b>private</b> protects you, but fewer people can see it. Before you share, ask: <b>Who needs to see this? What could go wrong if a stranger saw it?</b></p>` }
  ],
  vocab: [['personal information', 'details that can identify you, find you or let someone pretend to be you', 'información personal'],
    ['private', 'kept to yourself or shared only with people you trust', 'privado'],
    ['public', 'able to be seen by anyone', 'público'],
    ['trusted adult', 'a grown-up you know well who will help you, like a parent, teacher or counselor', 'adulto de confianza'],
    ['identify', 'to figure out who someone is', 'identificar'],
    ['location', 'the place where someone or something is', 'ubicación'],
    ['tradeoff', 'giving up one good thing to get another', 'compensación (ventajas y desventajas)']],
  frames: ['I should never share ___ online because ___.', 'I would ask a trusted adult before I share ___.', 'This photo shows private information: ___.', 'A tradeoff of making this public is ___.'],
  recap: 'Personal information can identify you, find you or let someone pretend to be you. Never share passwords, addresses, phone numbers or where you are. Ask a trusted adult before sharing your full name, school or photos. Small details add up, so check photos and think about who really needs to see a post.',
  challenges: [
    { t: 'sort', q: 'Never share, or usually OK? Sort each piece of information.', bins: ['Never share online', 'Usually OK to share'],
      items: [['Your password', 0], ['Your favorite pizza topping', 1], ['Your home address', 0], ['A drawing you made', 1], ['Your phone number', 0], ['The music you like', 1]],
      why: 'Passwords, addresses and phone numbers could let someone get into your accounts or find you. Favorite foods, drawings and music are safe to share.' },
    { t: 'mc', q: 'Which of these is <b>personal information</b>?',
      a: ['Your favorite color', 'The name of the street you live on', 'That you like cats', 'A joke you heard'], c: 1,
      why: 'Your street can help someone find where you live, so it is personal information. The other details don\'t identify or locate you.' },
    { t: 'multi', q: 'Ella posted the photo and message from the Learn page. Which details could help a stranger find her? Choose all that apply.',
      a: ['Her team jersey shows the team name', 'She is walking home right now', 'She likes running', 'Her username has her first name', 'She used a smiley emoji'],
      c: [0, 1, 3], why: 'The team name points to where she practices, "walking home now" tells when she is alone on the street, and her username gives her first name. Liking running and an emoji do not help find her.' },
    { t: 'spot', title: 'Check the background', q: 'Leo wants to post a photo of his new bike. Here is what is in the photo. Tap every detail that shows <b>private information</b>.',
      lines: ['A shiny red bike', 'The house number 4182 on the wall', 'A sunny blue sky', 'A street sign that says Birch Lane', 'Leo\'s dog sitting on the grass', 'A package on the steps with Leo\'s full address on the label'],
      c: [1, 3, 5], hint: 'Look for anything that tells someone where Leo lives.',
      why: 'The house number, street sign and address label together show exactly where Leo lives. He could crop the photo or take it somewhere else.' },
    { t: 'sort', q: 'What should you do before sharing each one? Sort them.', bins: ['Never share online', 'Ask a trusted adult first'],
      items: [['Your full name and school, for a contest entry', 1], ['The code your bank or game sent to your phone', 0], ['A photo of you at the beach', 1], ['That you are home alone tonight', 0], ['Your birthday, for a new app account', 1]],
      why: 'Login codes and being home alone should never go online. A full name, school, photos and birthday are sometimes needed, but a trusted adult should help decide.' },
    { t: 'mc', scene: { chat: [['quizbot_fun', 'Fun quiz! What was the name of your first pet, your mom\'s first name, and the street you grew up on? 🐶'], ['You', '…', 1]] },
      q: 'This "fun quiz" asks questions that some websites use to check who you are when you reset a password. What should you do?',
      a: ['Answer every question, it\'s just for fun', 'Don\'t answer, because the answers could help someone break into accounts', 'Answer with your friend\'s information instead', 'Post the answers publicly so everyone can play'], c: 1,
      why: 'Pet names, parents\' names and old streets are common security questions. "Fun quizzes" can be a trick to collect them.' },
    { t: 'mc', q: 'Your class is raising money for the animal shelter. Making a post <b>public</b> would help more people see it. What is the tradeoff?',
      a: ['There is no tradeoff at all', 'More people can see and help, but you can\'t control who sees, saves or shares it', 'Public posts are deleted after one hour', 'Only your teacher can see public posts'], c: 1,
      why: 'Public means anyone. That helps the fundraiser reach more people, so it should leave out private details like names, the school address or student photos.' },
    { t: 'order', q: 'Put these steps for sharing a photo safely in a sensible order.',
      items: ['Look at the background for addresses, signs or school logos', 'Crop or retake the photo to remove private details', 'Turn off location saving in the camera or remove the location', 'Choose who can see the post', 'Share the photo'],
      why: 'First check the photo, then fix what you find, remove hidden location data, choose your audience, and only then share.' },
    { t: 'type', q: 'A grown-up you know well, like a parent, teacher or counselor, who will help you is called a ___ adult.', ans: ['trusted', 'trusted adult', 'trustworthy'], ph: 'one word',
      hint: 'You can trust them.', why: 'A trusted adult can help you decide what is safe to share and what to do if something goes wrong online.' },
    { t: 'mc', scene: { settings: { title: 'Camera settings', rows: [['Save location in photos', true, 'Adds the place to each photo file'], ['Grid lines', false], ['Flash', false, 'Auto']] } },
      q: 'Which camera setting should Amira turn off before she shares photos taken at home?',
      a: ['Grid lines', 'Save location in photos', 'Flash', 'None of them'], c: 1,
      why: 'Location saving stores where the photo was taken inside the file. Photos taken at home could show where she lives.' },
    { t: 'mc', q: 'Why can small, harmless-looking details still be risky?',
      a: ['Because small details are always false', 'Because many small details can be put together to figure out who you are and where you go', 'Because apps delete small details', 'They are never risky'], c: 1,
      why: 'Like puzzle pieces, a first name, a team, a town and a time can add up to a full picture of your life.' },
    { t: 'mc', scene: { sms: { from: 'Unknown number', body: 'Hi! This is your school office. Please text back your full name, address and birthday to update our records.' } },
      q: 'What is the best response to this text?',
      a: ['Text back all the information quickly', 'Don\'t reply, and check with a parent or call the school office using a number you already know', 'Reply with only your address', 'Forward it to all your friends'], c: 1,
      why: 'A school would not ask for this by text from an unknown number. Check with a trusted adult or contact the school another way.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following should you never share online?","a":["Your favorite sport","A login code sent to your phone","A drawing you made","The name of your favorite book"],"c":1},
    {"q":"Why should you check the background of a photo before posting it?","a":["To make it brighter","It might show private details like an address or street sign","To add more likes","Backgrounds are always fake"],"c":1},
    {"q":"What is a tradeoff of making a post public?","a":["Nobody can see it","More people can see it, but you can't control who saves or shares it","It deletes itself","Only family can see it"],"c":1},
    {"q":"Who is an example of a trusted adult?","a":["A stranger in a game chat","A school counselor","Someone who just followed you","An unknown caller"],"c":1}
  ] } }
});
DCT.lesson({
  id: '2.2', title: 'Strong Passwords and 2-Step Login', tagline: 'Passphrases, one password per account, password managers and login codes',
  goal: 'Make strong, unique passwords, explain why reusing passwords is risky, and describe how 2-step login protects an account.',
  learn: [
    { h: 'Why passwords matter', html: `<p>A <b>password</b> is like the key to your account. If someone gets it, they can read your messages, post as you, spend your game money or lock you out.</p>
      <p>Attackers use computers that can try <b>millions of guesses</b> very fast. They start with common passwords like <b>123456</b>, <b>password</b> and <b>qwerty</b>, and with names, pets and birthdays.</p>` },
    { h: 'Make it long: use a passphrase', html: `<p>The best way to make a strong password is to make it <b>long</b>. A <b>passphrase</b> is a few random words put together, maybe with a number or symbol:</p>
      <ul><li>Weak: <b>Max2013</b> (a pet name and a year)</li><li>Strong: <b>purple-tiger-pancake-rocket7</b></li></ul>
      <p>A long passphrase is easy for you to remember but very hard for a computer to guess.</p>`,
      tip: 'Picture a silly scene with your words, like a purple tiger eating pancakes on a rocket. Silly pictures are easy to remember.' },
    { h: 'One account, one password', html: `<p>Never <b>reuse</b> the same password on different accounts. Websites sometimes get hacked, and stolen passwords are shared online. Attackers then try them on every other site.</p>
      <p>A <b>password manager</b> is an app that remembers your passwords for you, so each one can be long and different. Ask a parent or guardian about using one.</p>
      <p>Don't share passwords with friends, even best friends. Only a parent or guardian should know them.</p>` },
    { h: '2-step login', html: `<p><b>2-step login</b> (also called two-factor or multi-factor authentication) means you need <b>two things</b> to log in: your password <b>and</b> something else, usually a code sent to a phone or shown in an app.</p>
      <p>Even if someone steals your password, they can't get in without the code. That is why you must <b>never share a login code</b> with anyone, even someone who says they are from the app.</p>`,
      scene: { sms: { from: 'GameVault', body: 'Your GameVault login code is 582 019. Never share this code. GameVault staff will never ask for it.' } } }
  ],
  vocab: [['password', 'a secret set of characters that unlocks an account', 'contraseña'],
    ['passphrase', 'a long password made of several random words', 'frase de contraseña'],
    ['account', 'your space on an app, game or website that you log in to', 'cuenta'],
    ['reuse', 'to use the same thing again, like one password on many sites', 'reutilizar'],
    ['password manager', 'an app that safely remembers your passwords for you', 'administrador de contraseñas'],
    ['2-step login', 'logging in with a password plus a second thing, like a code', 'inicio de sesión en dos pasos'],
    ['hacked', 'broken into by someone without permission', 'hackeado']],
  frames: ['A strong password is ___ and ___.', 'Reusing passwords is risky because ___.', '2-step login protects me because ___.', 'I never share my ___.'],
  recap: 'Long passphrases beat short, clever passwords. Use a different password for every account (a password manager helps), share passwords only with a parent or guardian, and turn on 2-step login. Never share a login code with anyone.',
  challenges: [
    { t: 'sort', q: 'Strong or weak? Sort each password.', bins: ['Strong', 'Weak'],
      items: [['123456', 1], ['blue-otter-guitar-moon42', 0], ['password', 1], ['Bella2012', 1], ['sandwich-volcano-jazz-train', 0], ['qwerty', 1]],
      why: 'Long passphrases of random words are strong. Common passwords and a pet name plus a year are some of the first things attackers try.' },
    { t: 'mc', q: 'Which password is the <b>strongest</b>?', a: ['Soccer1', 'Jayden2013', 'pickle-rainbow-tractor-ninja', 'abc123'], c: 2,
      why: 'The passphrase is the longest and is made of random words, so it is the hardest to guess.' },
    { t: 'mc', q: 'Why do attackers try names, pets and birthdays first?',
      a: ['Because they are the longest passwords', 'Because many people use them, and they are easy to find on social media', 'Because websites require them', 'Because they are random'], c: 1,
      why: 'People often use things they know well, and a lot of that information is posted online.' },
    { t: 'mc', scene: { email: { from: 'Snackly Rewards <news@snackly-rewards.example>', subject: 'Important: our website was hacked', body: 'Some customer passwords were stolen. Please change your Snackly password today.' } },
      q: 'Rosa used the same password for Snackly, her email and her game account. What should she do?',
      a: ['Change only the Snackly password', 'Change the password on every account that used it, and give each one a different password', 'Nothing, Snackly will fix it', 'Delete her email account'], c: 1,
      why: 'Attackers will try the stolen password on other sites. Every account that shared it needs a new, unique password.' },
    { t: 'multi', q: 'Which are good password habits? Choose all that apply.',
      a: ['Use a different password for each account', 'Make passwords long, like a passphrase', 'Tell your best friend your password just in case', 'Turn on 2-step login when you can', 'Write your password on a sticky note on your school laptop', 'Ask a parent about a password manager'],
      c: [0, 1, 3, 5], why: 'Unique, long passwords, 2-step login and a password manager protect you. Sharing with friends or sticking the password on the laptop lets others in.' },
    { t: 'mc', scene: { chat: [['GameVault Support ✔', 'Hi! We see a problem with your account. To fix it, send us the 6-digit code we just texted you.']] },
      q: 'Someone saying they are from GameVault support asks for your login code. What should you do?',
      a: ['Send the code, they have a checkmark', 'Never send the code: real staff never ask for it. Report the message and tell a trusted adult', 'Send only half of the code', 'Send your password instead'], c: 1,
      why: 'The code is the second step that protects you. Anyone asking for it is trying to get into your account.' },
    { t: 'order', q: 'Put the steps for making a strong passphrase in order.',
      items: ['Pick three or four random words that have nothing to do with you', 'Put them together with dashes or spaces', 'Add a number or symbol if the site asks for one', 'Check that you did not use it on any other account', 'Save it in a password manager or tell a parent'],
      why: 'Choose random words, join them, meet the site\'s rules, make sure it is unique, and keep it somewhere safe.' },
    { t: 'type', q: 'Logging in with your password plus a code sent to your phone is called 2-___ login.', ans: ['step', '2-step', 'two-step', 'two step', 'factor', 'two-factor'], ph: 'one word',
      hint: 'You need two of them.', why: '2-step login (also called two-factor authentication) needs your password and a second thing, like a code.' },
    { t: 'spot', title: 'Password mistakes', q: 'Tap every habit in Jamal\'s list that is a <b>mistake</b>.',
      lines: ['My game password is my dog\'s name', 'I turned on 2-step login for my email', 'I use the same password for everything', 'My mom knows my passwords', 'I told my friend my password so he could play for me', 'My passwords are long passphrases'],
      c: [0, 2, 4], hint: 'Look for guessable, reused or shared passwords.',
      why: 'A pet name is easy to guess, one password everywhere means one leak opens everything, and sharing with a friend gives them full control. A parent knowing passwords, 2-step login and passphrases are good habits.' },
    { t: 'mc', q: 'A website was hacked and passwords were stolen. Which person is <b>safest</b>?',
      a: ['Ana, who uses one password everywhere', 'Ben, who uses his birthday', 'Cleo, who used a unique passphrase on that site and has 2-step login on', 'Dev, who uses "password"'], c: 2,
      why: 'Cleo\'s stolen password works on no other site, and 2-step login stops anyone using it even on this site.' },
    { t: 'mc', q: 'Your best friend asks for your game password so they can level up your character. What is the best answer?',
      a: ['"Sure, you\'re my best friend."', '"I don\'t share passwords, even with friends. You can play on my turn while I watch!"', 'Give them a fake password', 'Post it in the group chat for everyone'], c: 1,
      why: 'Friends can have arguments, or accidentally share your password. Keeping it private protects both of you.' },
    { t: 'sort', q: 'Who should know your password?', bins: ['OK to know it', 'Should not know it'],
      items: [['Your parent or guardian', 0], ['Your best friend', 1], ['Someone who says they work for the app', 1], ['A password manager app your parent set up', 0], ['A teammate in an online game', 1]],
      why: 'Only you and a parent or guardian (or a password manager you trust) should know your passwords.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which password is the strongest?","a":["Max2013","123456","violet-canoe-sneeze-harbor","password1"],"c":2},
    {"q":"Why is reusing the same password risky?","a":["It makes logging in slower","If one site is hacked, attackers can get into your other accounts","Websites don't allow it","It uses more battery"],"c":1},
    {"q":"What does 2-step login add?","a":["A second password that is the same as the first","A second check, like a code sent to your phone","A faster login","A new username"],"c":1},
    {"q":"Who should know your passwords?","a":["Your best friend","A parent or guardian","Anyone who asks nicely","Your gaming teammates"],"c":1}
  ] } }
});
DCT.lesson({
  id: '2.3', title: 'Scams and Phishing', tagline: 'Red flags in messages, look-alike links, and what to do when something looks fishy',
  goal: 'Spot the red flags of scams and phishing messages, check links safely, and know what to do when a message looks suspicious.',
  learn: [
    { h: 'What is phishing?', html: `<p><b>Phishing</b> (said like "fishing") is when someone sends a fake message to trick you into giving away a password, a code, money or personal information, or into clicking a dangerous link.</p>
      <p>Phishing can arrive as an email, a text, a game chat or a social media message. A <b>scam</b> is any trick to take something from you.</p>` },
    { h: 'Red flags', html: `<ul><li><b>Hurry!</b> "Act now," "your account will be deleted in 1 hour."</li><li><b>Too good to be true:</b> free phones, free game money, you "won" a contest you never entered.</li>
      <li><b>Asks for secrets:</b> your password, a login code, a parent's card number.</li><li><b>Strange sender or link:</b> a look-alike address like <b>gamevau1t.com</b> instead of <b>gamevault.com</b>.</li>
      <li><b>Mistakes:</b> odd spelling, wrong names, "Dear user."</li></ul>`,
      scene: { email: { from: 'GameVault Prizes <winner@gamevau1t-prizes.example>', subject: 'YOU WON 10,000 FREE COINS!!!', body: 'Dear user,\nClaim you\'re prize in the next 30 MINUTES or it expire!\nLog in here: gamevau1t-prizes.example/claim' } } },
    { h: 'Check before you click', html: `<p>Look at the <b>real address</b> of a link before you tap it. On a computer, hover over the link. Look for extra words, swapped letters (1 for l, 0 for o) or a strange ending.</p>
      <p>The safest way: <b>don't use the link</b>. Open the app or type the website you already know yourself, and check your account there.</p>`,
      tip: 'If a message makes you feel rushed, scared or super excited, slow down. That feeling is what the scammer wants.' },
    { h: 'What to do', html: `<ol><li><b>Stop.</b> Don't click, reply or download anything.</li><li><b>Check</b> another way, like opening the real app or asking the person in real life.</li>
      <li><b>Report</b> it with the app's report button, or mark the email as phishing or spam.</li><li><b>Tell</b> a trusted adult, especially if you already clicked or shared something. Then change your password.</li></ol>` }
  ],
  vocab: [['phishing', 'a fake message that tries to trick you into sharing secrets or clicking a bad link', 'suplantación de identidad (phishing)'],
    ['scam', 'a trick to take money, information or something else from you', 'estafa'],
    ['red flag', 'a warning sign that something may be wrong', 'señal de alerta'],
    ['link', 'words or a button you tap to go to a website', 'enlace'],
    ['sender', 'the person or account a message comes from', 'remitente'],
    ['urgent', 'needing to be done right away', 'urgente'],
    ['report', 'to tell the app, website or an adult about a problem', 'reportar']],
  frames: ['One red flag in this message is ___.', 'This link looks fake because ___.', 'Before I click, I ___.', 'If I already clicked, I will ___.'],
  recap: 'Phishing messages try to trick you with hurry, prizes, requests for secrets, strange senders and look-alike links. Stop, check another way, report it and tell a trusted adult. If you clicked, change your password.',
  challenges: [
    { t: 'spot', title: 'Find the red flags', scene: { email: { from: 'StreamBox Support <help@streambox-secure-login.example>', subject: 'URGENT: Your account will be closed', body: 'Dear user,\nWe noticed a problem. Your account will be closed in 1 hour!!\nConfirm your password and your parent\'s card number here: streambox-secure-login.example/fix' } },
      q: 'Tap every red flag in this message.',
      lines: ['The sender address is streambox-secure-login.example, not streambox.example', 'It says "Dear user" instead of your name', 'It says your account will be closed in 1 hour', 'It asks for your password', 'It asks for a parent\'s card number', 'It is written in English'],
      c: [0, 1, 2, 3, 4], hint: 'Look at the sender, the greeting, the hurry and what it asks for.',
      why: 'A strange sender, a general greeting, a short deadline and asking for a password and a card number are all red flags. Being in English is not a red flag.' },
    { t: 'mc', q: 'What is <b>phishing</b>?',
      a: ['A game where you catch fish', 'A fake message that tries to trick you into giving away secrets or clicking a bad link', 'A way to make your password stronger', 'A kind of video app'], c: 1,
      why: 'Phishing uses fake messages as bait, like a fishing hook, to catch passwords, codes, money or personal information.' },
    { t: 'sort', q: 'Real or look-alike? The real website is <b>gamevault.com</b>. Sort each address.', bins: ['Real GameVault address', 'Look-alike (fake)'],
      items: [['gamevault.com', 0], ['gamevau1t.com', 1], ['gamevault.com/account', 0], ['gamevault-free-coins.net', 1], ['gamevaullt.com', 1], ['gamevault.com/help', 0]],
      why: 'The real addresses are exactly gamevault.com, with pages after the slash. The fakes swap a letter (1 for l), add an extra letter, or use a different name and ending.' },
    { t: 'mc', scene: { sms: { from: '+1 555-0177', body: 'Congrats! You were picked to win a new SuperPhone 15! Tap here to claim: superphone-winner.example. Offer ends today!' } },
      q: 'You never entered any contest. What is the best thing to do?',
      a: ['Tap the link quickly before the offer ends', 'Reply with your address so they can mail it', 'Don\'t tap it. Delete or report the text and tell a trusted adult', 'Forward it to friends so they can win too'], c: 2,
      why: 'Winning a contest you never entered is too good to be true. The link could steal information or install something harmful.' },
    { t: 'multi', q: 'Which are red flags of a scam? Choose all that apply.',
      a: ['"Act now or lose your account!"', 'A message from your teacher about tomorrow\'s homework, in the class app', '"Send us your login code to verify"', 'Free game money for "just your password"', 'A link with swapped letters, like paypa1', 'A receipt for something your parent bought, in the real store app'],
      c: [0, 2, 3, 4], why: 'Pressure, requests for codes or passwords, too-good-to-be-true offers and look-alike links are red flags. Normal messages in the real apps you use are not.' },
    { t: 'order', q: 'You get a suspicious message. Put these steps in the best order.',
      items: ['Stop and don\'t click the link', 'Check another way, by opening the real app yourself', 'Report the message as phishing or spam', 'Tell a trusted adult about it'],
      why: 'Stop first so nothing bad happens, check through a safe path, report it so others are protected, and tell an adult.' },
    { t: 'mc', scene: { chat: [['Mia (your friend)', 'omg is this you in this video?? 😱 [link] watch-this-video-now.example/v?id=93kd']] },
      q: 'This message came from your friend Mia\'s account, but it doesn\'t sound like her. What should you do?',
      a: ['Click the link right away to see the video', 'Ask Mia in person or another way if she sent it, and don\'t click the link', 'Send the link to everyone you know', 'Reply with your password to check'], c: 1,
      why: 'Accounts can be taken over and used to send scam links to friends. Check with the real person another way before you click.' },
    { t: 'type', q: 'A warning sign that something may be wrong is called a red ___.', ans: ['flag', 'red flag'], ph: 'one word',
      hint: 'It is a colored cloth that warns of danger.', why: 'Red flags in messages include hurry, prizes, asking for secrets, strange senders and look-alike links.' },
    { t: 'mc', q: 'Oh no, Ben clicked a phishing link and typed his password. What should he do <b>first</b>?',
      a: ['Hope nothing happens', 'Change his password right away (on every account that used it) and tell a trusted adult', 'Delete the email and forget about it', 'Click the link again to check'], c: 1,
      why: 'Changing the password quickly locks the scammer out. A trusted adult can help check the account and turn on 2-step login.' },
    { t: 'sort', q: 'Is each message probably real or probably a scam?', bins: ['Probably real', 'Probably a scam'],
      items: [['A reminder in your school\'s app that the field trip form is due Friday', 0], ['"Your gift card is waiting! Pay a $5 fee to unlock it."', 1], ['"We\'re giving away 1,000 free coins! Enter your password below."', 1], ['Your game shows a new level inside the game itself', 0], ['"Your package can\'t be delivered. Pay here: parcel-fix.example"', 1]],
      why: 'Messages inside apps you already use, about things you expect, are usually real. Fees to unlock prizes, password requests and surprise delivery problems with odd links are scam signs.' },
    { t: 'mc', q: 'Why do scam messages often say "hurry" or "only 1 hour left"?',
      a: ['Because the offer really ends soon', 'So you act quickly without thinking or checking', 'Because computers are fast', 'To be polite'], c: 1,
      why: 'Pressure makes people skip their normal checks. When a message rushes you, slow down.' },
    { t: 'mc', q: 'What is the <b>safest</b> way to check whether a message about your account is real?',
      a: ['Tap the link in the message', 'Call the phone number in the message', 'Open the real app or type the website you already know, and check your account there', 'Reply and ask if it is real'], c: 2,
      why: 'Links and numbers in a fake message lead to the scammer. Going to the real app or site yourself avoids the trap.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which is a red flag of phishing?","a":["A message from your teacher in the class app","\"Your account will be deleted in 1 hour! Log in here.\"","A game update inside the game","A birthday message from your grandma"],"c":1},
    {"q":"The real site is gamevault.com. Which address is a look-alike?","a":["gamevault.com/help","gamevault.com","gamevau1t.com","gamevault.com/account"],"c":2},
    {"q":"What is the safest way to check a message about your account?","a":["Click the link in the message","Reply to the message","Open the real app yourself and check there","Call the number in the message"],"c":2},
    {"q":"You clicked a phishing link and typed your password. What should you do first?","a":["Nothing","Change your password and tell a trusted adult","Click the link again","Post about it"],"c":1}
  ] } }
});
DCT.lesson({
  id: '2.4', title: 'Strangers and Online Gaming', tagline: 'Online friends, warning signs, game scams and when to get help',
  goal: 'Tell the difference between online friends and strangers, recognize warning signs that someone is not safe, avoid game scams, and know how to get help.',
  learn: [
    { h: 'Online friends', html: `<p>Games and apps let you play and talk with people from anywhere. Many of them are kind, and that can be fun.</p>
      <p>But someone you have only met online is still a <b>stranger</b>, even if you have chatted for weeks. You can't see who they really are, and people can <b>pretend</b> to be someone else.</p>` },
    { h: 'Warning signs', html: `<p>Stop chatting and tell a trusted adult if someone online:</p>
      <ul><li>asks for personal information, photos or your location</li><li>asks you to <b>keep secrets</b> from your parents</li>
      <li>offers <b>gifts</b>, game money or skins out of nowhere</li><li>wants to move to a <b>private</b> chat or another app</li>
      <li>says things that make you <b>uncomfortable</b>, or gets angry when you say no</li><li>asks to <b>meet</b> in person</li></ul>
      <p>None of this is your fault. A safe adult will help you.</p>`,
      scene: { chat: [['ShadowWolf99', 'ur the best player on the team 😎 how old r u?'], ['ShadowWolf99', 'i can send u 2000 gems if u add me on another app'], ['ShadowWolf99', 'dont tell ur parents tho they wont get it']] } },
    { h: 'Game scams', html: `<p>Some players try to trick you out of your account or items:</p>
      <ul><li>"Free" game money generators that ask for your password</li><li>Trades where they take your item and never give theirs</li>
      <li>Fake "moderators" who say you will be banned unless you log in through their link</li></ul>
      <p>Only buy or trade inside the real game, and ask a parent before you spend real money.</p>` },
    { h: 'Your safety tools', html: `<ul><li><b>Block</b> someone so they can't contact you.</li><li><b>Mute</b> voice or text chat.</li>
      <li><b>Report</b> them to the game.</li><li>Set chat to <b>friends only</b> or turn it off.</li><li><b>Tell a trusted adult</b>: you will not be in trouble for asking for help.</li></ul>`,
      tip: 'Trust your feelings. If something feels weird, you can leave the chat right away. You don\'t have to be polite to someone who makes you uncomfortable.' }
  ],
  vocab: [['stranger', 'someone you don\'t know in real life, even if you chat online', 'desconocido'],
    ['warning sign', 'a clue that something may be unsafe', 'señal de advertencia'],
    ['secret', 'something someone asks you to keep hidden from others', 'secreto'],
    ['block', 'to stop someone from contacting you', 'bloquear'],
    ['mute', 'to turn off someone\'s voice or messages', 'silenciar'],
    ['uncomfortable', 'feeling uneasy, worried or not OK', 'incómodo'],
    ['in-game purchase', 'spending real money on items inside a game', 'compra dentro del juego']],
  frames: ['Someone I only know online is a ___.', 'A warning sign is when someone ___.', 'If a player makes me uncomfortable, I will ___.', 'Before I spend money in a game, I ___.'],
  recap: 'People you only know online are strangers, even if they seem friendly. Warning signs include asking for personal information or photos, secrets, gifts, private chats and meeting up. Block, mute, report and tell a trusted adult. Avoid "free" game money and trades outside the real game.',
  challenges: [
    { t: 'multi', q: 'Look at ShadowWolf99\'s messages on the Learn page. Which are warning signs? Choose all that apply.',
      a: ['Asking how old you are', 'Offering 2,000 gems for free', 'Asking you to move to another app', 'Asking you not to tell your parents', 'Saying "good game" after a match'],
      c: [0, 1, 2, 3], why: 'Asking your age, offering gifts, moving to another app and asking for secrets are all warning signs. "Good game" is normal and friendly.' },
    { t: 'mc', q: 'Kai has played with "Star_Kid" every day for a month. Star_Kid says they are 12. Which is true?',
      a: ['Star_Kid is definitely 12', 'Star_Kid is still a stranger: Kai can\'t know who they really are', 'After a month, it\'s safe to share an address', 'Online friends never pretend'], c: 1,
      why: 'You can\'t see who is really behind an account. Enjoy playing, but keep private information private.' },
    { t: 'sort', q: 'Normal game chat or warning sign? Sort each message.', bins: ['Normal game chat', 'Warning sign'],
      items: [['"Nice shot! Want to team up next round?"', 0], ['"Send me a picture of yourself"', 1], ['"Let\'s keep our chats a secret, ok?"', 1], ['"gg, that was close!"', 0], ['"What school do you go to?"', 1], ['"Try the blue door, there\'s a key inside"', 0]],
      why: 'Talk about the game is normal. Asking for pictures, secrets or your school are warning signs. Stop, block, report and tell an adult.' },
    { t: 'mc', scene: { chat: [['FreeGems_Official', '🎁 GEM GENERATOR! Get 99,999 gems free. Just enter your username and password at free-gems-now.example']] },
      q: 'What is this message most likely?',
      a: ['A real gift from the game', 'A scam to steal your account', 'A new game level', 'A message from your teacher'], c: 1,
      why: '"Free gem generators" that need your password are scams. Real games never ask for your password through a chat link.' },
    { t: 'order', q: 'A player keeps sending you messages that make you uncomfortable. Put these steps in a good order.',
      items: ['Stop replying', 'Take a screenshot of the messages', 'Block and report the player', 'Tell a trusted adult'],
      why: 'Stop the conversation, save proof, use the game\'s tools to stop and report them, and tell an adult who can help more.' },
    { t: 'mc', q: 'Someone you met in a game asks to meet in person at the mall. What should you do?',
      a: ['Go, but bring a friend', 'Go, because you have talked for a long time', 'Don\'t go. Tell a trusted adult right away', 'Give them your phone number to plan'], c: 2,
      why: 'Never meet someone you only know online without a parent\'s involvement. Asking to meet is a serious warning sign, so tell a trusted adult.' },
    { t: 'type', q: 'To stop someone from contacting you on a game or app, you can ___ them.', ans: ['block', 'block them', 'mute', 'report'], ph: 'one word',
      hint: 'It stops their messages from reaching you.', why: 'Blocking stops someone from contacting you. You can also mute, report and tell a trusted adult.' },
    { t: 'mc', scene: { chat: [['TradeKing', 'trade me ur legendary sword and ill send my dragon after, promise!! just drop it first']] },
      q: 'What is the safest choice?',
      a: ['Drop the sword first, they promised', 'Only trade using the game\'s official trade screen that swaps both items at the same time, or don\'t trade', 'Give them your password so they can do the trade', 'Trade in another app'], c: 1,
      why: '"You go first" trades are a common scam. The official trade screen makes both players give at the same time.' },
    { t: 'mc', q: 'Your little brother wants to buy 50 dollars of game coins with your mom\'s saved card. What is the best advice?',
      a: ['Buy them quickly before she notices', 'Ask your mom first. In-game purchases use real money', 'Use a "free coins" website instead', 'Ask a stranger in the game to buy them'], c: 1,
      why: 'In-game purchases spend real money. Always ask the person who owns the card, and never use "free coins" sites.' },
    { t: 'spot', title: 'Check the settings', scene: { settings: { title: 'Game safety settings', rows: [['Who can message me', true, 'Everyone'], ['Voice chat', true, 'Everyone'], ['Show my online status', true], ['Require a parent PIN for purchases', false]] } },
      q: 'Tap every setting Lily should change to be safer.',
      lines: ['Who can message me: Everyone', 'Voice chat: Everyone', 'Show my online status: On', 'Require a parent PIN for purchases: Off'],
      c: [0, 1, 3], hint: 'Think about strangers contacting her and spending money.',
      why: 'Messages and voice chat should be friends only (or off), and a parent PIN stops surprise purchases. Online status is a lower risk, though she can hide it too.' },
    { t: 'mc', q: 'Why might someone ask you to keep your chats a secret from your parents?',
      a: ['Because they are a really good friend', 'Because they know a parent would see that something is wrong', 'Because parents don\'t like games', 'It\'s a normal thing for players to ask'], c: 1,
      why: 'People who mean harm ask for secrets so no safe adult can step in. A request for secrets is a reason to tell an adult right away.' },
    { t: 'mc', q: 'Zara told her dad that a player was sending creepy messages. She is worried she is in trouble. What is true?',
      a: ['She is in trouble for using the game', 'She did the right thing. It is not her fault, and her dad can help', 'She should have kept it a secret', 'She should stop telling adults things'], c: 1,
      why: 'Telling a trusted adult is the brave, smart choice. The person sending creepy messages is the one doing wrong.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Someone you have chatted with online for a month is…","a":["your best friend you know well","still a stranger, because you can't know who they really are","safe to share your address with","always the age they say"],"c":1},
    {"q":"Which message is a warning sign?","a":["\"gg, nice game\"","\"Let's keep our chats secret from your parents\"","\"Want to team up?\"","\"The key is behind the blue door\""],"c":1},
    {"q":"What is the safest way to trade an item in a game?","a":["Give your item first","Use the game's official trade screen","Trade on another app","Share your password"],"c":1},
    {"q":"A player makes you uncomfortable. What should you do?","a":["Keep chatting to be polite","Stop replying, block, report and tell a trusted adult","Give them what they ask for","Keep it a secret"],"c":1}
  ] } }
});
DCT.lesson({
  id: '2.5', title: 'Privacy Settings and App Permissions', tagline: 'Location, camera, microphone and contacts: what apps really need',
  goal: 'Explain what app permissions are, decide which permissions an app really needs, and choose privacy settings that protect you.',
  learn: [
    { h: 'What are permissions?', html: `<p>When you install or open an app, it may ask for <b>permission</b> to use parts of your device: your <b>location</b>, <b>camera</b>, <b>microphone</b>, <b>contacts</b>, <b>photos</b> or <b>notifications</b>.</p>
      <p>A permission is like a key to one room of your house. You should only hand out keys the app really needs.</p>` },
    { h: 'Does the app need it?', html: `<p>Ask: <b>does this permission match what the app does?</b></p>
      <ul><li>A map app needs your <b>location</b>. A flashlight app does not.</li><li>A video call app needs the <b>camera</b> and <b>microphone</b>. A calculator does not.</li>
      <li>A game rarely needs your <b>contacts</b>.</li></ul>
      <p>If a permission doesn't make sense, choose <b>Don't allow</b>. Most apps still work.</p>`,
      scene: { settings: { title: 'Flashy Flashlight wants to:', rows: [['Use your location', false, 'Doesn\'t need it'], ['Read your contacts', false, 'Doesn\'t need it'], ['Use the camera light', true, 'Needs it to work']] } } },
    { h: 'Only while using the app', html: `<p>For location, many phones let you choose:</p>
      <ul><li><b>Always:</b> the app can see where you are all the time.</li><li><b>Only while using the app:</b> it sees your location only when it is open.</li><li><b>Never</b>.</li></ul>
      <p>"Only while using" is usually the best choice when an app needs your location. You can also turn off <b>precise location</b> so the app only knows your general area.</p>` },
    { h: 'Free apps and your data', html: `<p>Many free apps make money by collecting <b>data</b> about you and showing ads. That is why they may ask for more permissions than they need.</p>
      <p>Check your settings every few months. Look at which apps have which permissions, and turn off the ones you don't need. Ask a parent before downloading new apps.</p>`,
      tip: 'Read the permission request before you tap "Allow." It only takes a few seconds.' }
  ],
  vocab: [['permission', 'allowing an app to use part of your device, like the camera or location', 'permiso'],
    ['privacy settings', 'choices that control who can see your information', 'configuración de privacidad'],
    ['microphone', 'the part of a device that hears sound', 'micrófono'],
    ['contacts', 'the list of people and phone numbers saved on your device', 'contactos'],
    ['precise location', 'your exact spot, not just your general area', 'ubicación precisa'],
    ['data', 'information that apps collect and store', 'datos'],
    ['allow', 'to say yes and give permission', 'permitir']],
  frames: ['This app needs ___ because it ___.', 'This app doesn\'t need ___, so I will choose Don\'t allow.', 'For location, the best choice is ___.', 'Free apps may collect data because ___.'],
  recap: 'Permissions let apps use your location, camera, microphone, contacts and photos. Only allow what matches what the app does, choose "only while using" for location, turn off precise location when you can, and check your settings often. Free apps may collect data to show ads.',
  challenges: [
    { t: 'sort', q: 'Does the app need this permission? Sort each request.', bins: ['Makes sense', 'Doesn\'t make sense'],
      items: [['A map app asks for your location', 0], ['A flashlight app asks for your contacts', 1], ['A video call app asks for the camera', 0], ['A calculator asks for the microphone', 1], ['A photo editor asks for your photos', 0], ['A puzzle game asks for your location all the time', 1]],
      why: 'A permission makes sense when it matches what the app does. Flashlights, calculators and puzzle games don\'t need contacts, a microphone or your location.' },
    { t: 'mc', q: 'What is an app <b>permission</b>?',
      a: ['A rule from your teacher', 'Allowing an app to use part of your device, like the camera or location', 'A password for the app', 'A kind of virus'], c: 1,
      why: 'A permission is your OK for an app to use part of your device or your information.' },
    { t: 'mc', scene: { settings: { title: 'Location for "BusBuddy" (bus tracker)', rows: [['Always', false], ['Only while using the app', true], ['Never', false], ['Precise location', false, 'Uses your general area']] } },
      q: 'Why is this a smart choice for a bus tracking app?',
      a: ['The app can see your exact location all day and night', 'The app gets your general area only while you are using it, which is enough to show nearby buses', 'The app can\'t work at all', 'It turns off the bus'], c: 1,
      why: '"Only while using" plus general location gives the app what it needs, and nothing more.' },
    { t: 'multi', q: 'A new drawing game asks for these permissions. Which should you <b>allow</b>? Choose all that apply.',
      a: ['Save pictures to your photos', 'Read your contacts', 'Use your location always', 'Use the microphone all the time', 'Send notifications only about your drawings'],
      c: [0, 4], why: 'Saving drawings to your photos and drawing-related notifications match the app. A drawing game doesn\'t need your contacts, location or microphone.' },
    { t: 'mc', q: 'Why do some free apps ask for more permissions than they need?',
      a: ['Because they are broken', 'Because collecting data about users can help them show ads and make money', 'Because phones require it', 'They never do'], c: 1,
      why: 'Many free apps earn money from data and ads. Saying no to extra permissions protects your information.' },
    { t: 'order', q: 'Put these steps for a privacy check-up on your phone in order.',
      items: ['Ask a parent or guardian to help', 'Open the privacy or permissions settings', 'Look at which apps can use location, camera, microphone and contacts', 'Turn off permissions apps don\'t need', 'Delete apps you no longer use'],
      why: 'Get help, find the settings, review each permission, remove what isn\'t needed and clean out old apps.' },
    { t: 'type', q: 'The part of a device that hears sound is the ___.', ans: ['microphone', 'mic', 'the microphone'], ph: 'one word',
      hint: 'You speak into it on a call.', why: 'Apps that ask for the microphone can hear what is said near your device, so only allow it for apps that need sound, like calls or voice notes.' },
    { t: 'spot', title: 'Too many permissions', scene: { settings: { title: 'Permissions: "Bubble Pop Fun"', rows: [['Location', true, 'Always'], ['Camera', true], ['Microphone', true], ['Contacts', true], ['Storage for game saves', true]] } },
      q: 'Bubble Pop Fun is a simple bubble-popping game. Tap every permission it <b>doesn\'t need</b>.',
      lines: ['Location: Always', 'Camera', 'Microphone', 'Contacts', 'Storage for game saves'],
      c: [0, 1, 2, 3], hint: 'A bubble game only needs to save your progress.',
      why: 'Popping bubbles needs none of location, camera, microphone or contacts. Saving your game progress makes sense.' },
    { t: 'mc', q: 'An app asks for permission to read your contacts "to find friends." What is a privacy risk?',
      a: ['None at all', 'It uploads names and numbers of people who never agreed to share them', 'It makes the phone louder', 'It changes your password'], c: 1,
      why: 'Your contacts are other people\'s information. Sharing them gives an app data about people who didn\'t say yes.' },
    { t: 'sort', q: 'Which privacy setting choice is safer for a student?', bins: ['Safer choice', 'Riskier choice'],
      items: [['Account: private', 0], ['Location sharing: always', 1], ['Who can message me: friends only', 0], ['Show my exact location on posts', 1], ['Precise location: off', 0]],
      why: 'Private accounts, friends-only messages and general location protect you. Always sharing location and tagging exact places on posts tell strangers where you are.' },
    { t: 'mc', q: 'Sami already allowed a game to use his location "always." Can he change it?',
      a: ['No, permissions are forever', 'Yes, he can change it any time in the phone\'s settings', 'Only by buying a new phone', 'Only the game company can change it'], c: 1,
      why: 'You can review and change permissions in your device settings whenever you want.' },
    { t: 'mc', q: 'Before you download a new app, what is a smart first step?',
      a: ['Allow every permission it asks for', 'Ask a parent or guardian and look at what permissions it wants', 'Download it from any website', 'Give it your password'], c: 1,
      why: 'A trusted adult can help check the app, and looking at the permissions tells you what data it wants.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which app permission makes the most sense?","a":["A calculator using the microphone","A map app using your location","A flashlight app reading your contacts","A puzzle game using the camera"],"c":1},
    {"q":"Which location choice is usually best when an app needs your location?","a":["Always","Only while using the app","Share with everyone","Precise location always"],"c":1},
    {"q":"Why might a free app collect data about you?","a":["To make your phone faster","To show you targeted ads and make money","Because the law says it must","To fix your homework"],"c":1},
    {"q":"Can you change an app's permissions after you allowed them?","a":["No, never","Yes, in the device settings","Only by deleting your account","Only on your birthday"],"c":1}
  ] } }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
