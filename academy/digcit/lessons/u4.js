// Digital Citizenship Classroom Edition · Unit 4: News and Media Literacy. All writing is original CyberTeaches content, and every
// person, username, website, news outlet, product and post below is made up. Same format as lessons/u1.js.
(function(DCT){
DCT.lesson({
  id: '4.1', title: 'Fact, Opinion or Ad?', tagline: 'Facts you can check, opinions people believe, and ads that want something',
  goal: 'Tell facts, opinions and ads apart, spot sponsored content and clickbait, and explain why it matters which one you are reading.',
  learn: [
    { h: 'Three kinds of messages', html: `<ul><li>A <b>fact</b> is something that can be <b>checked and proven</b> true or false: "The library opens at 9 a.m."</li>
      <li>An <b>opinion</b> is what someone <b>thinks or feels</b>. It can't be proven: "The library is the best place to study."</li>
      <li>An <b>ad</b> (advertisement) tries to get you to <b>buy, download, click or believe</b> something. Someone paid for it.</li></ul>
      <p>Many posts mix all three. Your job is to notice which part is which.</p>` },
    { h: 'Opinion clue words', html: `<p>Words like <b>best, worst, should, amazing, terrible, I think, I believe, everyone loves</b> are often clues that you are reading an opinion.</p>
      <p>Opinions are not bad. Reviews and editorials can be helpful. Just don't treat an opinion like a fact.</p>`,
      tip: 'Ask: "Could I check this in a trusted source?" If yes, it is a fact claim (true or false). If no, it is probably an opinion.' },
    { h: 'Ads in disguise', html: `<p>Some ads look like regular posts, videos or news stories. Look for labels like <b>Sponsored</b>, <b>Ad</b>, <b>Promoted</b>, <b>Paid partnership</b> or <b>#ad</b>.</p>
      <p>Ask: <b>Who made this? What do they want me to do? Who benefits if I do it?</b></p>`,
      scene: { post: { user: '@ZoomFuel', ad: 'Sponsored', pic: '⚡🥤 (a can of energy drink)', text: 'Scientists are AMAZED! This drink makes you smarter in 5 minutes. Tap to buy now, only 2 hours left!', likes: '12.4K' } } },
    { h: 'Clickbait', html: `<p><b>Clickbait</b> is a headline or picture made to get you to click, often by making you curious, shocked or scared: "You WON'T BELIEVE what happened next!" or "Doctors HATE this one trick."</p>
      <p>Clickbait often exaggerates or hides what the story is really about. Clicks earn money from ads.</p>` }
  ],
  vocab: [['fact', 'something that can be checked and proven true', 'hecho'],
    ['opinion', 'what someone thinks or feels, which can\'t be proven', 'opinión'],
    ['advertisement', 'a message someone paid for to sell or promote something', 'anuncio, publicidad'],
    ['sponsored', 'paid for by a company, sometimes made to look like a normal post', 'patrocinado'],
    ['clickbait', 'a headline made to trick you into clicking', 'cebo de clics (clickbait)'],
    ['persuade', 'to try to get someone to believe or do something', 'persuadir']],
  frames: ['This is a fact because ___.', 'This is an opinion because the words ___ show what someone thinks.', 'This is an ad because ___.', 'The person who made this wants me to ___.'],
  recap: 'Facts can be checked, opinions are what someone thinks, and ads are paid messages that want you to do something. Opinion words like "best" and "should" are clues. Look for labels like Sponsored and #ad, and watch for clickbait headlines made to get clicks. Ask who made it, what they want and who benefits.',
  challenges: [
    { t: 'sort', q: 'Fact or opinion? Sort each sentence.', bins: ['Fact', 'Opinion'],
      items: [['Water freezes at 32 degrees Fahrenheit', 0], ['Pizza is the best food ever', 1], ['Our school has 640 students', 0], ['Math class is boring', 1], ['The new movie is 2 hours long', 0], ['Everyone should play soccer', 1]],
      why: 'Facts can be checked with a thermometer, school records or a schedule. Opinions use words like best, boring and should.' },
    { t: 'mc', scene: { post: { user: '@ZoomFuel', ad: 'Sponsored', pic: '⚡🥤 (a can of energy drink)', text: 'Scientists are AMAZED! This drink makes you smarter in 5 minutes. Tap to buy now, only 2 hours left!', likes: '12.4K' } },
      q: 'What is this post <b>mainly</b>?',
      a: ['A news story', 'A science fact', 'An ad trying to get you to buy something', 'A friend\'s opinion'], c: 2,
      why: 'It is labeled Sponsored, tells you to buy, and uses pressure ("only 2 hours left"). The "scientists are amazed" claim has no source.' },
    { t: 'multi', q: 'Which words are often clues that a sentence is an <b>opinion</b>? Choose all that apply.',
      a: ['best', 'should', 'measured', 'terrible', 'I think', 'in 2024'], c: [0, 1, 3, 4],
      why: 'Best, should, terrible and I think show judgments or feelings. "Measured" and a year are about things that can be checked.' },
    { t: 'spot', title: 'Find the ad labels', q: 'Tap every label that tells you a post is an ad or paid content.',
      lines: ['Sponsored', 'Posted 2 hours ago', 'Paid partnership with GlowSkin', '#ad', 'Shared by your friend', 'Promoted'],
      c: [0, 2, 3, 5], hint: 'Look for words about payment or promotion.',
      why: 'Sponsored, Paid partnership, #ad and Promoted all mean someone paid for it. The time posted and a friend sharing it don\'t tell you that.' },
    { t: 'mc', q: 'Which headline is the best example of <b>clickbait</b>?',
      a: ['"City Council Votes to Build New Skate Park"', '"You WON\'T BELIEVE What This Kid Found in His Backyard!!! 😱"', '"School Year Will Start on August 20"', '"Rain Expected Tuesday Afternoon"'], c: 1,
      why: 'Clickbait uses shock and curiosity, caps and emojis, and hides the real story so you click.' },
    { t: 'sort', q: 'Fact, opinion or ad? Sort each message.', bins: ['Fact', 'Opinion', 'Ad'],
      items: [['The museum is free on Sundays', 0], ['That museum is the most boring place in town', 1], ['Buy PlayMax headphones today, 30% off! #ad', 2], ['The bus leaves at 3:15', 0], ['I think the bus driver is really nice', 1], ['Download StarRun now, sponsored by StarRun Games', 2]],
      why: 'Facts can be checked, opinions show feelings, and ads are paid and ask you to buy or download.' },
    { t: 'order', q: 'Put these questions in a good order for checking any message you see online.',
      items: ['Who made this?', 'Is it a fact, an opinion or an ad?', 'What do they want me to do or believe?', 'Who benefits if I do it?'],
      why: 'Start with the source, decide what kind of message it is, then think about its goal and who gains.' },
    { t: 'mc', q: 'A video says, "This is the healthiest snack in the world!" and has a link to buy it. What should you think?',
      a: ['It must be true because it\'s in a video', 'It\'s an opinion mixed with an ad, so look for facts from a trusted source', 'It is a proven fact', 'All snacks are healthy'], c: 1,
      why: '"Healthiest in the world" is an opinion, and the buy link shows it is selling something. Check facts somewhere neutral.' },
    { t: 'type', q: 'A headline made to trick you into clicking, like "You won\'t BELIEVE this!", is called ___.', ans: ['clickbait', 'click bait', 'click-bait'], ph: 'one word',
      hint: 'Click + the word for food used to catch fish.', why: 'Clickbait earns money from clicks and ads, even when the story disappoints.' },
    { t: 'mc', q: 'Which sentence is a <b>fact</b>?',
      a: ['Summer is the best season', 'Basketball is more fun than baseball', 'The Pacific Ocean is the largest ocean on Earth', 'Everyone loves this song'], c: 2,
      why: 'The size of oceans can be checked in an atlas or encyclopedia. The others are opinions.' },
    { t: 'mc', q: 'Why do companies sometimes make ads look like regular posts?',
      a: ['So people trust them more and don\'t notice they are ads', 'Because ads are against the law', 'To make them load faster', 'They never do'], c: 0,
      why: 'People often trust a post more when it doesn\'t look like an ad. That is why labels like Sponsored and #ad matter.' },
    { t: 'mc', q: 'Your friend shares a post that says "The school is closed tomorrow!!!" What kind of claim is this, and what should you do?',
      a: ['An opinion, so ignore it', 'A fact claim, so check the school\'s website or messages before believing it', 'An ad, so buy something', 'A fact, so share it with everyone'], c: 1,
      why: 'It can be checked, so it is a fact claim. It could be true or false. Check the school\'s own website or messages.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which sentence is a fact?","a":["Blue is the best color","A week has seven days","Tacos are delicious","Winter is boring"],"c":1},
    {"q":"Which label shows a post is an ad?","a":["Posted 3 hours ago","Sponsored","Shared by a friend","Comments: 12"],"c":1},
    {"q":"Clickbait is…","a":["a type of fishing game","a headline made to trick you into clicking","a fact-checked news story","a private message"],"c":1},
    {"q":"Which word is a clue that a sentence is an opinion?","a":["measured","worst","in 2025","located"],"c":1}
  ] } }
});
DCT.lesson({
  id: '4.2', title: 'Check the Source', tagline: 'Who made it, lateral reading, checking with more than one source, and stopping before you share',
  goal: 'Judge whether a website or post is reliable, use lateral reading to check a claim with other sources, and decide whether to share.',
  learn: [
    { h: 'Who made this?', html: `<p>A <b>source</b> is where information comes from. Some sources are more <b>reliable</b> (trustworthy) than others.</p>
      <ul><li>Is there an <b>author</b> or organization named? Are they an expert on this topic?</li>
      <li>What is the <b>purpose</b>: to inform, to sell, to entertain or to make you angry?</li>
      <li>When was it <b>published</b>? Old news can be shared as if it is new.</li>
      <li>Does it show <b>evidence</b>, like data or links to where facts came from?</li></ul>` },
    { h: 'Read laterally', html: `<p>Professional fact-checkers don't just read one page from top to bottom. They <b>read laterally</b>: they open <b>new tabs</b> and search to find out what <b>other</b> sources say about the website and the claim.</p>
      <p>If several reliable sources (like established news outlets, government or university sites, or encyclopedias) agree, the claim is more likely true. If you only find it on one website, be careful.</p>`,
      tip: 'A website can look very professional and still be fake. Checking what others say about it is more reliable than judging how it looks.' },
    { h: 'Web address clues', html: `<p>The web address can give hints, but it is not proof.</p>
      <ul><li><b>.gov</b> is used by US government sites. <b>.edu</b> is used by colleges.</li>
      <li><b>.com</b> and <b>.org</b> can be used by anyone.</li>
      <li>Watch for look-alikes, like <b>cnn-news24.co</b> pretending to be a real news site.</li></ul>`,
      scene: { browser: { url: 'dailytruth-breaking.co/shock-news', lock: true, html: '<b>BREAKING: Scientists Say Homework Causes Brain Damage!!</b><br><small>By Staff · no date</small><br>Share this before it gets deleted! 🔥' } } },
    { h: 'Stop before you share', html: `<p><b>Misinformation</b> is false information shared by mistake. <b>Disinformation</b> is false information shared <b>on purpose</b> to trick people.</p>
      <p>Both spread when people share without checking. Before you share: <b>Stop. Check the source. Look for other sources. Then decide.</b> If you are not sure, don't share it.</p>` }
  ],
  vocab: [['source', 'where information comes from', 'fuente'],
    ['reliable', 'able to be trusted', 'confiable'],
    ['lateral reading', 'checking a claim by opening new tabs to see what other sources say', 'lectura lateral'],
    ['evidence', 'facts or data that show something is true', 'evidencia'],
    ['misinformation', 'false information shared by mistake', 'información errónea'],
    ['disinformation', 'false information shared on purpose to trick people', 'desinformación'],
    ['author', 'the person who wrote something', 'autor']],
  frames: ['I think this source is (or isn\'t) reliable because ___.', 'To read laterally, I would search for ___.', 'Other sources say ___.', 'Before I share, I will ___.'],
  recap: 'Check who made it, why, when and with what evidence. Read laterally: open new tabs and see what other reliable sources say about the website and the claim. Web addresses give hints but aren\'t proof, and look-alike sites exist. False information spreads when people share without checking, so stop and check before you share.',
  challenges: [
    { t: 'multi', scene: { browser: { url: 'dailytruth-breaking.co/shock-news', lock: true, html: '<b>BREAKING: Scientists Say Homework Causes Brain Damage!!</b><br><small>By Staff · no date</small><br>Share this before it gets deleted! 🔥' } },
      q: 'What are warning signs on this page? Choose all that apply.',
      a: ['No author name, just "Staff"', 'No date', 'It names the scientists and links to their study', 'It pressures you to share before it gets "deleted"', 'The headline uses caps and "!!"'], c: [0, 1, 3, 4],
      why: 'No author, no date, no named scientists or study, pressure to share and a shocking headline are all warning signs.' },
    { t: 'mc', q: 'What is <b>lateral reading</b>?',
      a: ['Reading a page very slowly from top to bottom', 'Opening new tabs to see what other sources say about the website and the claim', 'Reading only the headline', 'Reading the comments'], c: 1,
      why: 'Fact-checkers leave the page and check other sources, because a site can say anything about itself.' },
    { t: 'order', q: 'Put the steps for checking a surprising claim in order.',
      items: ['Stop: don\'t share yet', 'Look at who made it and when', 'Open a new tab and search for the claim', 'See if several reliable sources agree', 'Decide whether to share'],
      why: 'Pause first, check the source, read laterally, compare sources, then decide.' },
    { t: 'sort', q: 'Usually more reliable, or be careful? Sort each source for a school report about volcanoes.', bins: ['Usually more reliable', 'Be careful'],
      items: [['A government geological survey website', 0], ['A random video titled "VOLCANO SECRETS THEY HIDE"', 1], ['A university science department page', 0], ['An anonymous post with no sources', 1], ['An encyclopedia article with references', 0], ['A site selling "volcano protection crystals"', 1]],
      why: 'Experts, schools, government science agencies and referenced encyclopedias are good starting points. Anonymous, sensational or selling sources need extra checking.' },
    { t: 'mc', q: 'A claim appears on one website only. You search, and no reliable news or science sources mention it. What does that suggest?',
      a: ['It is definitely true because it is rare', 'Be careful: it may be false or not proven', 'You should share it so others know', 'Other sources are hiding it'], c: 1,
      why: 'Big true stories are usually reported by many reliable sources. If you can\'t find it anywhere else, be suspicious.' },
    { t: 'mc', q: 'What is the difference between <b>misinformation</b> and <b>disinformation</b>?',
      a: ['There is no difference', 'Misinformation is shared by mistake; disinformation is shared on purpose to trick', 'Misinformation is always true', 'Disinformation is only on TV'], c: 1,
      why: 'Both are false. The difference is intent: a mistake versus a deliberate trick.' },
    { t: 'spot', title: 'Check the web addresses', q: 'Tap every web address that looks like a <b>look-alike</b> or suspicious site.',
      lines: ['weather.gov', 'nationalnews-today24.co', 'library.stateuniversity.edu', 'www.wikipedia.org', 'real-science-facts.info/miracle', 'kidsnews.example-official-site.net'],
      c: [1, 4, 5], hint: 'Look for extra words, numbers and unusual endings that try to look official.',
      why: 'The look-alike addresses add words like "today24", "miracle" and "official-site" to seem real. The others are well-known kinds of addresses (but you should still read laterally).' },
    { t: 'mc', q: 'A website looks very professional, with nice pictures and a logo. Does that prove it is reliable?',
      a: ['Yes, fake sites always look messy', 'No, anyone can make a site look professional, so check what other sources say', 'Yes, if it has a logo', 'Only if it has ads'], c: 1,
      why: 'Design is easy to copy. Lateral reading tells you more than how a site looks.' },
    { t: 'type', q: 'Where information comes from is called its ___.', ans: ['source', 'sources'], ph: 'one word',
      hint: 'It starts with "s" and rhymes with "course".', why: 'Checking the source is the first step in deciding whether to believe something.' },
    { t: 'mc', scene: { post: { user: '@news_fan_88', text: 'Huge storm hitting our city TONIGHT!! 🌪️ (photo)', when: 'shared today', comments: [['@ty_m', 'this photo is from 2019 though?']] } },
      q: 'A commenter says the photo is from 2019. What should you do before sharing?',
      a: ['Share it fast to warn people', 'Check the date and look at a reliable weather source for tonight', 'Ignore the comment', 'Add more emojis and share'], c: 1,
      why: 'Old photos are often shared as if they are new. Check a trusted weather source and the date first.' },
    { t: 'sort', q: 'Share or don\'t share yet? Sort each situation.', bins: ['OK to share', 'Don\'t share yet'],
      items: [['A school schedule change posted on the school\'s official website', 0], ['A shocking claim from an account with no name, found nowhere else', 1], ['A news story you checked and found in three reliable outlets', 0], ['A post that says "share before they delete this!"', 1], ['A screenshot of a "news story" with no link or date', 1]],
      why: 'Share what comes from official or checked sources. Unknown, unchecked or pressuring posts should wait until you check.' },
    { t: 'mc', q: 'Which question helps you find a website\'s <b>purpose</b>?',
      a: ['How many colors does it use?', 'Is it trying to inform, sell, entertain or make me angry?', 'How fast does it load?', 'Does it have a dark mode?'], c: 1,
      why: 'Knowing why something was made helps you judge whether it might be one-sided or misleading.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What is lateral reading?","a":["Reading only headlines","Checking what other sources say by opening new tabs","Reading backwards","Reading the comments only"],"c":1},
    {"q":"Disinformation is…","a":["false information shared on purpose to trick","true information","a mistake anyone can make","an encyclopedia"],"c":0},
    {"q":"Which is a warning sign on a web page?","a":["A named expert author","A recent date","No author and pressure to \"share now\"","Links to sources"],"c":2},
    {"q":"What should you do if you can't find a claim in any reliable source?","a":["Share it anyway","Don't share it yet","Post it twice","Change the headline"],"c":1}
  ] } }
});
DCT.lesson({
  id: '4.3', title: 'Edited Photos and AI Fakes', tagline: 'Photo editing, filters, deepfakes and AI-made images, and how to check them',
  goal: 'Explain how photos and videos can be edited or made by AI, look for clues that media is fake, and check suspicious images before believing or sharing them.',
  learn: [
    { h: 'Not every photo is real', html: `<p>Photos and videos can be changed in many ways:</p>
      <ul><li><b>Filters</b> change colors, smooth skin or add effects.</li>
      <li><b>Editing</b> can remove or add people and objects, or change body shapes.</li>
      <li><b>Cropping</b> can hide part of the story, like the crowd outside the frame.</li>
      <li><b>AI tools</b> can now create brand-new images, voices and videos of things that never happened.</li></ul>
      <p>Not all editing is bad. Fixing the lighting is fine. But edits that <b>trick</b> people can cause harm.</p>` },
    { h: 'Deepfakes', html: `<p>A <b>deepfake</b> is a video, picture or voice made or changed with AI so it looks like a real person said or did something they never did.</p>
      <p>Deepfakes can be used to spread lies, scam people (like a fake voice asking for money) or bully someone. Making a fake image of a real person without permission can hurt them and can even be against the law.</p>`,
      tip: 'Never make or share a fake image or video of a real classmate, teacher or anyone else. It is a form of cyberbullying.' },
    { h: 'Clues something is fake', html: `<p>AI tools get better every year, so clues don't always work. Still, look for:</p>
      <ul><li>Strange <b>hands</b>, fingers, teeth, ears or jewelry</li>
      <li>Blurry or bent <b>backgrounds</b>, signs with <b>scrambled text</b></li>
      <li><b>Lighting</b> or shadows that don't match</li>
      <li>In videos: lips that don't match the words, odd blinking, a robotic voice</li>
      <li>A shocking image with <b>no source</b> or only one account sharing it</li></ul>`,
      scene: { post: { user: '@wow_world_pics', pic: '🦈🌊🏙️ (a giant shark swimming down a city street)', text: 'This happened in the city today!!! NOBODY is talking about it', likes: '88K' } } },
    { h: 'How to check', html: `<ul><li><b>Read laterally:</b> search for the event. Do reliable news sources show it?</li>
      <li>Use a <b>reverse image search</b> (search with the picture) to see where the image first appeared and if it is old or fake.</li>
      <li>Look for <b>labels</b> like "AI-generated" or "Made with AI". Many apps now add them.</li>
      <li>If you can't tell, <b>don't share</b> it as real.</li></ul>` }
  ],
  vocab: [['filter', 'an effect that changes how a photo looks', 'filtro'],
    ['edit', 'to change a photo, video or text', 'editar'],
    ['deepfake', 'a fake video, picture or voice made with AI to look like a real person', 'deepfake, video falso hecho con IA'],
    ['AI-generated', 'made by an artificial intelligence tool, not a camera', 'generado por IA'],
    ['reverse image search', 'searching with a picture to find where it came from', 'búsqueda inversa de imágenes'],
    ['manipulate', 'to change something in a sneaky way to trick people', 'manipular']],
  frames: ['This image might be fake because ___.', 'To check this image, I would ___.', 'A deepfake can cause harm because ___.', 'Editing is okay when ___, but not when ___.'],
  recap: 'Photos and videos can be filtered, edited, cropped or made completely by AI. Deepfakes show real people saying or doing things they never did, and can be used to lie, scam or bully. Look for clues like odd hands, scrambled text and mismatched lighting, but clues don\'t always work. Read laterally, use a reverse image search, look for AI labels, and don\'t share it as real if you can\'t tell.',
  challenges: [
    { t: 'multi', scene: { post: { user: '@wow_world_pics', pic: '🦈🌊🏙️ (a giant shark swimming down a city street)', text: 'This happened in the city today!!! NOBODY is talking about it', likes: '88K' } },
      q: 'What makes you suspicious of this post? Choose all that apply.',
      a: ['The event is shocking and hard to believe', '"Nobody is talking about it" means no other sources show it', 'It has a lot of likes, so it must be true', 'There is no source, place name or photographer', 'The account name looks like a page that collects viral pictures'], c: [0, 1, 3, 4],
      why: 'Shocking events with no source, no other coverage and a viral-picture account are warning signs. Likes don\'t make something true.' },
    { t: 'mc', q: 'What is a <b>deepfake</b>?',
      a: ['A very deep swimming pool photo', 'A fake video, picture or voice made with AI that looks like a real person', 'Any photo with a filter', 'A website that checks facts'], c: 1,
      why: 'Deepfakes use AI to make real people appear to say or do things they never did.' },
    { t: 'sort', q: 'Usually fine, or could trick people? Sort each kind of edit.', bins: ['Usually fine', 'Could trick people'],
      items: [['Making a dark photo a little brighter', 0], ['Adding a person who wasn\'t there to a news photo', 1], ['Adding a funny hat sticker that is clearly a joke', 0], ['Making a fake video of a principal announcing no school', 1], ['Cropping out the empty seats to make a crowd look bigger for a news story', 1], ['A labeled "AI art" picture of a dragon', 0]],
      why: 'Edits that are obvious or labeled are usually fine. Edits that change what really happened and are shown as real can trick people.' },
    { t: 'spot', title: 'Look for AI clues', q: 'A student describes what they notice in a suspicious picture. Tap every clue that the image may be AI-made.',
      lines: ['The person in the photo has six fingers on one hand', 'The sky is blue', 'The store sign has scrambled letters: "BKAREY SHPO"', 'The shadows point in two different directions', 'There are trees in the park', 'An earring melts into the person\'s hair'],
      c: [0, 2, 3, 5], hint: 'Look for things that would be impossible or strange in a real photo.',
      why: 'Extra fingers, scrambled text, mismatched shadows and melting details are common AI mistakes. Blue skies and trees are normal.' },
    { t: 'order', q: 'Put these steps for checking a suspicious image in a good order.',
      items: ['Pause and don\'t share yet', 'Look closely for clues like strange hands or text', 'Look for a label like "AI-generated"', 'Do a reverse image search to find where it came from', 'Check if reliable news sources show it'],
      why: 'Pause, look closely, check for labels, trace the image\'s origin, and read laterally.' },
    { t: 'mc', q: 'Your friend gets a voice message that sounds like their older brother: "I\'m in trouble, send me money with a gift card now!" What could this be?',
      a: ['Definitely the brother, voices can\'t be faked', 'Possibly an AI voice scam, so call the brother on a known number or ask a parent first', 'A normal request to answer right away', 'A game ad'], c: 1,
      why: 'AI can copy voices. Gift cards and urgency are scam clues. Check with the real person using a number you already know.' },
    { t: 'mc', q: 'Someone makes an AI picture of a classmate in an embarrassing situation and shares it as a joke. What is this?',
      a: ['Harmless fun', 'A form of cyberbullying that can seriously hurt the classmate', 'Okay if it gets lots of likes', 'Only a problem if the picture is blurry'], c: 1,
      why: 'Fake images of real people can damage their reputation and feelings. It is cyberbullying and may break school rules or laws.' },
    { t: 'type', q: 'Searching with a picture to find where it came from is called a reverse ___ search.', ans: ['image', 'picture', 'photo'], ph: 'one word',
      hint: 'Another word for picture.', why: 'A reverse image search can show if a picture is old, from a different place, or edited.' },
    { t: 'mc', q: 'Why can\'t we rely <b>only</b> on clues like strange hands to spot AI images?',
      a: ['AI tools get better and fix those mistakes over time', 'Hands are never in photos', 'Clues always work perfectly', 'Only experts can see hands'], c: 0,
      why: 'AI keeps improving, so checking the source and reading laterally is more reliable than looking for mistakes.' },
    { t: 'mc', q: 'A news photo shows a big crowd. A wider photo from the same moment shows the area was mostly empty. What trick was used?',
      a: ['A filter', 'Cropping to hide part of the scene', 'A deepfake voice', 'Nothing, both are the same'], c: 1,
      why: 'Cropping can change the story by hiding what is outside the frame.' },
    { t: 'sort', q: 'Real camera photo clue, or possible AI or editing clue?', bins: ['Supports it being real', 'Possible AI or editing'],
      items: [['Several news outlets show the same event from different angles', 0], ['A label says "Made with AI"', 1], ['A reverse image search finds the original from a known photographer', 0], ['Text on signs is scrambled', 1], ['Only one anonymous account has the picture', 1]],
      why: 'Multiple reliable sources and a known original support a photo being real. AI labels, scrambled text and a single anonymous source are warning signs.' },
    { t: 'mc', q: 'You can\'t tell if a viral video is real or AI. What is the best choice?',
      a: ['Share it and say "real!!"', 'Don\'t share it as real; wait for reliable sources or share it only with a note that it may be fake', 'Comment that it is definitely fake', 'Download it and edit it more'], c: 1,
      why: 'If you can\'t tell, don\'t spread it as real. Reliable sources often report on viral fakes within a day or two.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"A deepfake is…","a":["a type of filter","a fake video, image or voice made with AI","a real news photo","a safe password"],"c":1},
    {"q":"Which is a clue an image may be AI-made?","a":["A blue sky","Scrambled letters on signs","A person smiling","Trees in the background"],"c":1},
    {"q":"A reverse image search helps you…","a":["make the picture brighter","find where a picture came from","add stickers","delete a picture"],"c":1},
    {"q":"If you can't tell whether a video is real, you should…","a":["share it as real","not share it as real","make a copy","add a filter"],"c":1}
  ] } }
});
DCT.lesson({
  id: '4.4', title: 'Influencers, Ads and Algorithms', tagline: 'How free apps make money, influencer deals, recommendation algorithms and filter bubbles',
  goal: 'Explain how free apps earn money, recognize influencer marketing, describe how recommendation algorithms choose what you see, and break out of a filter bubble.',
  learn: [
    { h: 'How "free" apps make money', html: `<p>Most social media and many games are free to download. So how do they make money?</p>
      <ul><li><b>Ads:</b> companies pay to show you ads. More time on the app = more ads seen.</li>
      <li><b>Data:</b> apps collect data about what you like so ads can be <b>targeted</b> to you.</li>
      <li><b>In-app purchases:</b> skins, coins, boosts and subscriptions.</li></ul>
      <p>That is why people say: "If the app is free, <b>your attention and data</b> help pay for it."</p>` },
    { h: 'Influencers', html: `<p>An <b>influencer</b> is someone with many followers who can affect what people buy, think or do. Companies often pay influencers or send free products to promote them.</p>
      <p>Paid posts should be labeled (<b>#ad</b>, <b>Paid partnership</b>), but not everyone follows the rules. An influencer's "honest review" might be paid for.</p>`,
      scene: { post: { user: '@SkylarPlays', pic: '🎮🎧 (Skylar wearing new gaming headphones)', text: 'Obsessed with my new BassBlast headphones!! 😍 Link in bio, code SKY15 for 15% off', likes: '204K', comments: [['@fan_44', 'need these!!']] } } },
    { h: 'Algorithms choose your feed', html: `<p>An <b>algorithm</b> is a set of steps a computer follows. Recommendation algorithms decide which videos and posts you see <b>next</b>, based on what you watch, like, share, search and how long you look at something.</p>
      <p>Their goal is usually to keep you on the app. That can show you cool new things, but it can also push more and more <b>extreme</b> or upsetting content if that is what keeps people watching.</p>` },
    { h: 'Filter bubbles', html: `<p>If you only see what the algorithm thinks you'll like, you can end up in a <b>filter bubble</b>: you mostly see one point of view or one kind of content, and it starts to seem like "everyone" thinks the same.</p>
      <p>Break out by following different kinds of creators and sources, searching on purpose, using "Not interested" buttons, and remembering your feed is <b>not</b> the whole world.</p>`,
      tip: 'Try this: look at a friend\'s feed side by side with yours. They are probably very different. That is the algorithm at work.' }
  ],
  vocab: [['influencer', 'a person with many followers who can affect what people buy or think', 'influencer'],
    ['algorithm', 'a set of steps a computer follows; on apps, it picks what you see', 'algoritmo'],
    ['targeted ad', 'an ad chosen for you based on data about you', 'anuncio dirigido'],
    ['filter bubble', 'when your feed shows you mostly one kind of content or view', 'burbuja de filtros'],
    ['data', 'information collected about what you do', 'datos'],
    ['in-app purchase', 'something you buy inside an app or game', 'compra dentro de la aplicación']],
  frames: ['Free apps make money by ___.', 'I think this influencer post is an ad because ___.', 'The algorithm showed me this because ___.', 'To break out of a filter bubble, I can ___.'],
  recap: 'Free apps make money from ads, data and in-app purchases, so your attention is valuable. Influencers are often paid to promote products, and paid posts should be labeled. Recommendation algorithms choose your feed based on what you watch and like, to keep you on the app. That can create a filter bubble, so follow different sources and remember your feed isn\'t the whole world.',
  challenges: [
    { t: 'multi', q: 'How do many "free" apps make money? Choose all that apply.',
      a: ['Showing ads', 'Collecting data to target ads', 'Selling in-app items like skins or coins', 'The government pays for every download', 'Subscriptions for extra features'], c: [0, 1, 2, 4],
      why: 'Ads, data for targeted ads, in-app purchases and subscriptions are common ways free apps earn money.' },
    { t: 'mc', scene: { post: { user: '@SkylarPlays', pic: '🎮🎧 (Skylar wearing new gaming headphones)', text: 'Obsessed with my new BassBlast headphones!! 😍 Link in bio, code SKY15 for 15% off', likes: '204K', comments: [['@fan_44', 'need these!!']] } },
      q: 'What clue suggests Skylar may be paid to promote these headphones, even without an #ad label?',
      a: ['She has many likes', 'She shares a special discount code and a link to buy', 'She is wearing headphones', 'A fan commented'], c: 1,
      why: 'A personal discount code and buy link usually mean a brand deal. Paid posts are supposed to be labeled, but not all are.' },
    { t: 'mc', q: 'What is a recommendation <b>algorithm</b> on a video app?',
      a: ['A person who picks each video for you by hand', 'A set of computer steps that chooses what you see next based on your activity', 'A virus', 'The app\'s logo'], c: 1,
      why: 'Algorithms use what you watch, like, share and search to pick what comes next, usually to keep you watching.' },
    { t: 'sort', q: 'Which actions <b>teach</b> the algorithm what you like? Sort them.', bins: ['Teaches the algorithm', 'Does not affect your feed'],
      items: [['Watching a video all the way through', 0], ['Liking a post', 0], ['Searching for "skateboard tricks"', 0], ['Reading a paper book offline', 1], ['Re-watching a video three times', 0], ['Talking with a friend at lunch, with no phone', 1]],
      why: 'Watching, liking, searching and re-watching are all data the app uses. Offline activities aren\'t tracked by the app.' },
    { t: 'mc', q: 'Kai watched a few videos about one video game. Now almost his whole feed is about that game and he thinks "everyone" is playing it. What is happening?',
      a: ['A filter bubble: the algorithm keeps showing him more of the same', 'A deepfake', 'A password problem', 'His phone is broken'], c: 0,
      why: 'The algorithm learned what he watched and keeps showing similar content, which can make one thing seem like all there is.' },
    { t: 'multi', q: 'How can you break out of a filter bubble? Choose all that apply.',
      a: ['Follow creators and sources with different views and topics', 'Search on purpose for new topics', 'Use the "Not interested" button', 'Only watch what autoplay shows next', 'Remember your feed isn\'t the whole world'], c: [0, 1, 2, 4],
      why: 'Choosing new sources, searching, giving feedback and remembering the bubble exists all help. Letting autoplay choose keeps you inside it.' },
    { t: 'spot', title: 'Find the ad clues', q: 'Read this influencer video description. Tap every clue that it is promoting a product.',
      lines: ['Morning routine with me! ☀️', 'Thanks to GlowUp Skincare for sending me this!', 'Use my code JAY10 for 10% off', 'My dog Biscuit says hi 🐶', '#ad #partner', 'What\'s your favorite breakfast?'],
      c: [1, 2, 4], hint: 'Look for brand names, codes and labels.',
      why: 'Thanking a brand for free products, a discount code and #ad #partner all show promotion. The other lines are normal chatting.' },
    { t: 'mc', q: 'Why do apps want you to stay on them longer?',
      a: ['More time means more ads seen and more data collected, which earns money', 'Because they are bored', 'Apps don\'t care how long you stay', 'To use less battery'], c: 0,
      why: 'Your attention is what ads pay for. That is why apps use autoplay, endless scroll and notifications.' },
    { t: 'type', q: 'A set of steps a computer follows, like the one that picks your next video, is called an ___.', ans: ['algorithm', 'algorithms'], near: ['^algo', 'Close! Check your spelling: a-l-g-o-r-i-t-h-m.'], ph: 'one word',
      hint: 'It starts with "algo".', why: 'Algorithms power recommendations, search results and targeted ads.' },
    { t: 'mc', q: 'After you search online for soccer cleats, you see soccer cleat ads on many different apps. Why?',
      a: ['Coincidence', 'Your activity was used as data to show you targeted ads', 'Everyone sees the same ads', 'Your friends sent them'], c: 1,
      why: 'Companies use data about what you search and view to target ads to you across apps and websites.' },
    { t: 'sort', q: 'Benefit or drawback of recommendation algorithms? Sort each one.', bins: ['Benefit', 'Drawback'],
      items: [['Helps you find new music you enjoy', 0], ['Can keep you scrolling longer than you planned', 1], ['Shows helpful videos for a hobby you\'re learning', 0], ['Can trap you in a filter bubble', 1], ['Can push more extreme content to keep you watching', 1]],
      why: 'Algorithms can help you discover things you like, but they also have tradeoffs: more screen time, filter bubbles and extreme content.' },
    { t: 'mc', q: 'An influencer you like says a new energy drink is "amazing and totally healthy" in a post marked #ad. What is the smartest way to think about it?',
      a: ['It must be healthy because they said so', 'They are being paid, so check health facts from reliable sources and decide for yourself', 'Buy two to be safe', 'Unfollow everyone'], c: 1,
      why: 'Paid promotion can be honest or not. Use reliable, unpaid sources to check claims, especially about health.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"How do many free apps make money?","a":["They don't","Ads, data and in-app purchases","Only donations","Selling phones"],"c":1},
    {"q":"A recommendation algorithm…","a":["picks what you see next based on your activity","is a type of virus","deletes old videos","writes your posts"],"c":0},
    {"q":"A filter bubble is when…","a":["your phone gets wet","your feed shows mostly one kind of content or view","you use a photo filter","an app crashes"],"c":1},
    {"q":"Which is a clue an influencer post is paid?","a":["A personal discount code","A cute pet","A sunny photo","Lots of comments"],"c":0}
  ] } }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
