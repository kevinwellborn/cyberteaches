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
  teacher: {
    overview: 'Students learn to tell facts (can be checked), opinions (what someone thinks) and ads (paid messages that want something) apart. They use opinion clue words, find ad labels like Sponsored and #ad, recognize clickbait, and practice four questions to ask about any message: who made it, what kind is it, what do they want and who benefits.',
    objectives: ['Tell facts, opinions and ads apart.', 'Use clue words to spot opinions.', 'Find labels that show sponsored or paid content.', 'Recognize clickbait and explain why it exists.'],
    skills: [['Fact vs opinion', 'tell checkable facts from opinions'], ['Spot ads', 'find sponsored content and ad labels'], ['Ask questions', 'ask who made it, what they want and who benefits']],
    csta: ['2-IC-20', '2-IC-21'], cte: ['2.0', '5.0', '8.0'],
    wida: ['sort sentence strips into fact, opinion and ad with a partner, reading each aloud', 'underline opinion clue words and say "This is an opinion because ___"', 'write one fact and one opinion about the same topic using the frames'],
    warmup: { title: 'Two sentences', scene: { note: 'A. "Our town has 3 libraries."\nB. "Our town\'s libraries are the best in the state."' },
      prompt: 'Which sentence could you prove? How would you check it?', reveal: 'A can be checked (a town website or map). B is an opinion: "best" is what someone thinks.' },
    teach: [
      { kicker: 'Big idea', title: 'Fact, opinion or ad?', cards: [['Fact', 'Can be checked and proven'], ['Opinion', 'What someone thinks or feels'], ['Ad', 'Paid, wants you to do something'], ['Mixed', 'Many posts have all three']], note: 'Show a made-up product post and have students label each sentence.' },
      { kicker: 'Clues', title: 'Opinion words', html: '<p><b>best · worst · should · amazing · terrible · I think · everyone loves</b></p><p>Ask: "Could I check this in a trusted source?"</p>', note: 'Remind students that opinions can still be useful, like reviews.' },
      { kicker: 'Labels', title: 'Ads in disguise', cards: [['Sponsored', 'Someone paid'], ['#ad', 'Paid post by a creator'], ['Paid partnership', 'Brand deal'], ['Promoted', 'Paid to show more']], note: 'Connect to CSTA 2-IC-20: free apps are often paid for by ads.' },
      { kicker: 'Tricks', title: 'Clickbait', html: '<p>"You WON\'T BELIEVE…" "Doctors HATE this…"</p><p>Clicks = ad money. The story often doesn\'t match the headline.</p>', note: 'Have students rewrite a clickbait headline into an honest one.' }
    ],
    guided: { title: 'Fact, opinion or ad?', items: [['"The game costs $20."', 'Fact'], ['"This game is way too easy."', 'Opinion'], ['"Download now and get 500 free coins! Sponsored"', 'Ad'], ['"The game came out in March."', 'Fact']] },
    misconceptions: ['"If it\'s online, it\'s a fact." Anyone can post anything; facts must be checkable.', '"Opinions are wrong." Opinions aren\'t right or wrong, they just can\'t be proven.', '"I can always tell an ad." Many ads look like normal posts; look for labels.'],
    career: 'Journalists and fact-checkers separate facts from opinions every day. Advertising and marketing workers create ads, and there are rules that paid posts must be labeled.',
    exit: { scene: { post: { user: '@TrailKicks', ad: 'Paid partnership', pic: '👟 (new running shoes)', text: 'These shoes weigh only 7 ounces. Honestly the most comfortable shoes I\'ve ever worn! Use code RUN20 to save.', likes: 905 } },
      qs: ['Find one fact in this post.', 'Find one opinion.', 'How do you know it is an ad?'], a: '"These shoes weigh only 7 ounces" · "the most comfortable shoes I\'ve ever worn" · it says Paid partnership and has a discount code.' },
    classwork: {
      A: { title: 'Fact, opinion or ad?', skill: 'Fact vs opinion', instr: 'Label each message and write your clue.', cols: ['Message', 'Fact / Opinion / Ad', 'Clue'],
        rows: [['The city pool opens June 1', 'Fact', 'It can be checked on the city website'], ['The city pool is the most fun place in summer', 'Opinion', '"most fun" shows a feeling'], ['Get 2 pool passes for $10! Sponsored', 'Ad', 'Labeled Sponsored, wants you to buy'],
          ['Dogs are better than cats', 'Opinion', '"better" is a judgment'], ['A year has 12 months', 'Fact', 'It can be proven with a calendar']] },
      B: { title: 'Read the post', skill: 'Spot ads', scene: { post: { user: '@GlowSkinCo', ad: 'Sponsored', pic: '✨🧴 (a bottle of face cream)', text: 'Dermatologists are SHOCKED! Clear skin in 1 day GUARANTEED. Everyone is buying it, get yours before it\'s gone!', likes: '3.1K' } },
        qs: [['List three clues that this is an ad, not a news story.', 3, 'The Sponsored label, it tells you to buy ("get yours"), and the pressure ("before it\'s gone"). The "shocked" claim has no named source.'], ['Find one claim you would need to check, and explain how you could check it.', 2, '"Clear skin in 1 day guaranteed": look for information from a trusted health source or ask a doctor, not the company selling it.']] },
      C: { title: 'Fix the clickbait', skill: 'Ask questions', instr: 'Rewrite each clickbait headline so it is honest and clear.',
        items: [['"You WON\'T BELIEVE what this school did!!!"', 'For example: "Middle school students plant 200 trees in local park"'], ['"This ONE trick will change your grades FOREVER"', 'For example: "Study tips: short daily review helps students remember more"'], ['"Gamers are FURIOUS about this update 😱"', 'For example: "New game update changes how players earn coins"']] },
      D: [
        { q: 'Which sentence is a fact?', a: ['Blue is the best color', 'A week has seven days', 'Tacos are delicious', 'Winter is boring'], c: 1 },
        { q: 'Which label shows a post is an ad?', a: ['Posted 3 hours ago', 'Sponsored', 'Shared by a friend', 'Comments: 12'], c: 1 },
        { q: 'Clickbait is…', a: ['a type of fishing game', 'a headline made to trick you into clicking', 'a fact-checked news story', 'a private message'], c: 1 },
        { q: 'Which word is a clue that a sentence is an opinion?', a: ['measured', 'worst', 'in 2025', 'located'], c: 1 }
      ],
      reflect: ['Think of an ad you saw online this week that looked like a regular post or video. How did you know it was an ad? What did it want you to do?', 'Answers vary. Look for a specific clue (label, discount code, buy link) and the goal (buy, download, follow).'],
      E: { pics: [['✅📏 Something you can check and prove is a…', ['fact', 'opinion', 'rumor'], 0], ['💭❤️ What someone thinks or feels is an…', ['opinion', 'fact', 'password'], 0]],
        bank: ['fact', 'opinion', 'sponsored', 'clickbait'], frames: [['"The best pizza in town" is an ___.', 'opinion'], ['"The store opens at 9" is a ___.', 'fact'], ['A post a company paid for is ___.', 'sponsored'], ['"You WON\'T BELIEVE this!" is ___.', 'clickbait']] }
    }
  }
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
  teacher: {
    overview: 'Students learn to evaluate sources by asking who made the information, why, when and with what evidence. They practice lateral reading, the method professional fact-checkers use, by opening new tabs to see what other reliable sources say. They learn the difference between misinformation and disinformation and practice a stop-and-check routine before sharing.',
    objectives: ['Judge a source by author, purpose, date and evidence.', 'Use lateral reading to check a claim with other sources.', 'Tell misinformation and disinformation apart.', 'Decide whether to share a post after checking it.'],
    skills: [['Evaluate sources', 'check author, purpose, date and evidence'], ['Lateral reading', 'compare what several reliable sources say'], ['Share responsibly', 'stop and check before sharing']],
    csta: ['2-IC-21', '2-IC-20'], cte: ['5.0', '2.0', '8.0'],
    wida: ['use a checklist with picture icons (who, why, when, evidence) to evaluate a page with a partner', 'explain orally whether a source is reliable using "I think ___ because ___"', 'write a short share or don\'t share decision using the sentence frames'],
    warmup: { title: 'Would you believe it?', scene: { note: 'A post says:\n"New law: summer vacation cancelled for all students starting next year!"\nNo link. No date. Posted by @totally_real_news_1' },
      prompt: 'Would you believe or share this? What would you want to know first?', reveal: 'Don\'t share yet. You\'d want to know who posted it, when, and whether reliable sources (like the school district or news outlets) report it.' },
    teach: [
      { kicker: 'Big idea', title: 'Who made this?', cards: [['Author', 'Who wrote it? Are they an expert?'], ['Purpose', 'Inform, sell, entertain or anger?'], ['Date', 'When was it published?'], ['Evidence', 'Data, links, sources?']], note: 'Model the four questions on the made-up "homework brain damage" page.' },
      { kicker: 'Method', title: 'Read laterally', html: '<p>Don\'t stay on the page. <b>Open new tabs</b> and search:</p><p>What do other reliable sources say about this site and this claim?</p>', note: 'If devices are available, model a real search on a safe, teacher-chosen claim.' },
      { kicker: 'Clues', title: 'Web addresses', cards: [['.gov', 'US government'], ['.edu', 'Colleges'], ['.com .org', 'Anyone can use'], ['Look-alikes', 'Extra words or numbers']], note: 'Stress that a web address is a hint, not proof.' },
      { kicker: 'Sharing', title: 'Mis vs dis', cards: [['Misinformation', 'False, shared by mistake'], ['Disinformation', 'False, shared on purpose'], ['Both', 'Spread when we don\'t check'], ['Routine', 'Stop, check, compare, decide']], note: 'Ask: how could you correct a friend kindly if they shared misinformation?' }
    ],
    guided: { title: 'Reliable or be careful?', items: [['A national weather service page', 'Usually reliable'], ['"miracle-cure-facts.info"', 'Be careful'], ['An anonymous screenshot with no date', 'Be careful'], ['An encyclopedia article with references', 'Usually reliable']] },
    misconceptions: ['"If it looks professional, it\'s true." Anyone can make a polished site; read laterally.', '".org always means trustworthy." Anyone can buy a .org address.', '"Sharing is harmless if I\'m not sure." Unchecked shares spread misinformation.'],
    career: 'Fact-checkers, librarians and research analysts check sources for a living. Librarians teach lateral reading and help people find reliable information.',
    exit: { scene: { browser: { url: 'best-health-tips-now.co/water', lock: true, html: '<b>Drinking 10 Gallons of Water a Day Makes You Taller!</b><br><small>Posted by Admin</small><br>Buy our SuperWater bottles today!' } },
      qs: ['Name two warning signs on this page.', 'What would you search for to read laterally?', 'Would you share it? Why or why not?'], a: 'No real author, a strange claim, selling a product, a look-alike address · for example "drinking water makes you taller" or "best-health-tips-now.co reviews" · no, because the claim is not backed by reliable sources and the page is selling something.' },
    classwork: {
      A: { title: 'Source checklist', skill: 'Evaluate sources', instr: 'Check each source and decide if it is usually reliable or be careful.', cols: ['Source', 'Reliable / Be careful', 'Why'],
        rows: [['A state park website about hiking trails', 'Reliable', 'Official government source'], ['A video called "THE MOON IS FAKE?!"', 'Be careful', 'Shocking title, no evidence'], ['A news story found in three major outlets', 'Reliable', 'Several sources agree'],
          ['An account with no name posting "secret facts"', 'Be careful', 'No author or evidence'], ['A store page saying its own product is the best', 'Be careful', 'Its purpose is to sell']] },
      B: { title: 'Read laterally', skill: 'Lateral reading', scene: { post: { user: '@viral_facts_daily', text: 'Sharks were discovered living in a lake in our state! 🦈 Share to warn everyone!', likes: '22K' } },
        qs: [['What two things would you search to read laterally about this post?', 2, 'For example: "sharks in a lake in [our state]" and "viral_facts_daily reliable" or the state wildlife department website.'], ['If no reliable sources report it, what should you do? Explain.', 3, 'Don\'t share it, because it is probably misinformation. You could kindly tell a friend who shared it that you couldn\'t find it in any reliable source.']] },
      C: { title: 'Mis or dis?', skill: 'Share responsibly', instr: 'Write misinformation or disinformation, and explain.',
        items: [['A grandparent shares an old storm photo, thinking it is from today.', 'Misinformation: it is false but shared by mistake.'], ['A fake account makes a false story about a celebrity to get clicks and money.', 'Disinformation: it was made false on purpose.'], ['A student repeats a rumor they believed was true.', 'Misinformation: they didn\'t mean to spread something false.']] },
      D: [
        { q: 'What is lateral reading?', a: ['Reading only headlines', 'Checking what other sources say by opening new tabs', 'Reading backwards', 'Reading the comments only'], c: 1 },
        { q: 'Disinformation is…', a: ['false information shared on purpose to trick', 'true information', 'a mistake anyone can make', 'an encyclopedia'], c: 0 },
        { q: 'Which is a warning sign on a web page?', a: ['A named expert author', 'A recent date', 'No author and pressure to "share now"', 'Links to sources'], c: 2 },
        { q: 'What should you do if you can\'t find a claim in any reliable source?', a: ['Share it anyway', 'Don\'t share it yet', 'Post it twice', 'Change the headline'], c: 1 }
      ],
      reflect: ['Have you or someone you know ever shared something that turned out to be false? What happened, and what would you do differently now?', 'Answers vary. Look for a specific example and a step from the routine (check the source, read laterally, wait).'],
      E: { pics: [['🔎🗂️ Opening new tabs to check a claim is…', ['lateral reading', 'clickbait', 'muting'], 0], ['📰✅ A source you can trust is…', ['reliable', 'sponsored', 'fake'], 0]],
        bank: ['source', 'reliable', 'evidence', 'misinformation'], frames: [['Where information comes from is its ___.', 'source'], ['Data and links that show something is true are ___.', 'evidence'], ['False information shared by mistake is ___.', 'misinformation'], ['A source I can trust is ___.', 'reliable']] }
    }
  }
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
  teacher: {
    overview: 'Students learn how photos and videos can be filtered, edited, cropped or made entirely by AI, and how deepfakes can be used to lie, scam or bully. They look for common clues of fake media while understanding those clues are not always reliable, and they practice stronger checks: lateral reading, reverse image search and looking for AI labels.',
    objectives: ['Describe ways photos and videos can be edited or generated by AI.', 'Explain what a deepfake is and how it can cause harm.', 'Find clues that an image may be AI-made or edited.', 'Use lateral reading and reverse image search to check an image.'],
    skills: [['Spot edits', 'notice filters, cropping and edits that change the story'], ['AI media', 'explain deepfakes and find clues of AI images'], ['Verify images', 'check images with lateral reading and reverse image search']],
    csta: ['2-IC-20', '2-IC-21'], cte: ['5.0', '8.0', '2.0'],
    wida: ['describe a picture aloud to a partner using "I notice ___. This might be fake because ___"', 'match vocabulary words to picture examples (filter, crop, deepfake)', 'write the steps for checking an image using sequence words (first, next, then)'],
    warmup: { title: 'Real or not?', scene: { note: 'Picture 1: a cat wearing a tiny astronaut helmet on the Moon\nPicture 2: a cat sleeping on a laptop\nPicture 3: a famous singer at a school talent show (shared by one anonymous account)' },
      prompt: 'Which picture would you check before believing it? Why?', reveal: 'Picture 1 is clearly fake (fun if labeled). Picture 3 needs checking: it is surprising and has only one anonymous source. Picture 2 is ordinary.' },
    teach: [
      { kicker: 'Big idea', title: 'Ways media changes', cards: [['Filters', 'Colors, smoothing, effects'], ['Editing', 'Add or remove things'], ['Cropping', 'Hide part of the scene'], ['AI', 'Make brand-new images and voices']], note: 'Show that some edits are fine (brightness) and some trick people.' },
      { kicker: 'Harm', title: 'Deepfakes', html: '<p>AI can make real people seem to say or do things they never did.</p><p>Used for <b>lies</b>, <b>scams</b> and <b>bullying</b>.</p>', note: 'Discuss the voice scam example. Stress: never make fake images of real classmates.' },
      { kicker: 'Clues', title: 'Look closely', cards: [['Hands', 'Extra or odd fingers'], ['Text', 'Scrambled signs'], ['Light', 'Shadows that don\'t match'], ['Source', 'No source, one account']], note: 'Emphasize that clues fade as AI improves; checking the source matters most.' },
      { kicker: 'Verify', title: 'How to check', cards: [['Pause', 'Don\'t share yet'], ['Search', 'Read laterally'], ['Reverse', 'Image search for the original'], ['Labels', '"AI-generated", "Made with AI"']], note: 'If devices are available, demonstrate a reverse image search on a teacher-chosen image.' }
    ],
    guided: { title: 'Fine or could trick?', items: [['Brightening a dark photo', 'Usually fine'], ['A fake video of a principal cancelling school', 'Could trick people'], ['Labeled AI art of a space dragon', 'Usually fine'], ['Adding a celebrity into a party photo and calling it real', 'Could trick people']] },
    misconceptions: ['"Videos can\'t be faked." AI can create realistic fake videos and voices.', '"I can always spot AI." Clues disappear as tools improve; check sources instead.', '"Making a fake of a friend is just a joke." It can be cyberbullying and can break laws.'],
    career: 'Digital forensics experts and newsroom verification teams check whether photos and videos are real. AI safety researchers build tools that label and detect AI-generated media.',
    exit: { scene: { post: { user: '@breaking_clips', pic: '🎤 (video of a famous athlete saying "School is a waste of time")', text: 'Can\'t believe he said this 😳', likes: '41K' } },
      qs: ['Why might this video be a deepfake?', 'Name two ways to check it.', 'What should you do if you can\'t tell?'], a: 'It is surprising, from an unknown account, and AI can fake voices and faces · read laterally for news reports, reverse image search, look for an AI label, check the athlete\'s official account · don\'t share it as real.' },
    classwork: {
      A: { title: 'Fine or tricky?', skill: 'Spot edits', instr: 'Decide if each edit is usually fine or could trick people, and explain.', cols: ['Edit', 'Fine / Could trick', 'Why'],
        rows: [['Adding a sunset filter to a vacation photo', 'Fine', 'It is a style, not a lie about what happened'], ['Erasing litter from a photo for a "clean park" news story', 'Could trick', 'It hides the real situation'], ['A labeled AI picture of a robot dog', 'Fine', 'It is labeled, so nobody is tricked'],
          ['A fake voice message of a coach cancelling a game', 'Could trick', 'People believe it\'s really the coach'], ['Cropping a photo to show only your face', 'Fine', 'It doesn\'t change the facts']] },
      B: { title: 'Investigate the image', skill: 'Verify images', scene: { post: { user: '@viral_now_pics', pic: '🐻🛒 (a bear pushing a shopping cart in a grocery store)', text: 'Seen at the store this morning! 🐻', likes: '120K' } },
        qs: [['List three things you would check before believing this picture.', 3, 'Look for AI clues (hands, text on signs, shadows), do a reverse image search, search for news reports about a bear in a store, look for an AI label.'], ['If a reverse image search shows it was first posted with the label "AI art", what should you do?', 2, 'Don\'t share it as real. If friends are sharing it, kindly let them know it was made with AI.']] },
      C: { title: 'What should they do?', skill: 'AI media', instr: 'Write the best choice and why.',
        items: [['Mia gets a voice message from "her mom" asking for a gift card code right away.', 'Call her mom on her known number first. It could be an AI voice scam.'], ['Ty wants to make a funny AI picture of a classmate.', 'Don\'t. Fake images of real people can hurt them and are a form of cyberbullying.'], ['Zoe sees a shocking video of a politician but can\'t find it on any news site.', 'Don\'t share it as real. It may be a deepfake; wait for reliable sources.']] },
      D: [
        { q: 'A deepfake is…', a: ['a type of filter', 'a fake video, image or voice made with AI', 'a real news photo', 'a safe password'], c: 1 },
        { q: 'Which is a clue an image may be AI-made?', a: ['A blue sky', 'Scrambled letters on signs', 'A person smiling', 'Trees in the background'], c: 1 },
        { q: 'A reverse image search helps you…', a: ['make the picture brighter', 'find where a picture came from', 'add stickers', 'delete a picture'], c: 1 },
        { q: 'If you can\'t tell whether a video is real, you should…', a: ['share it as real', 'not share it as real', 'make a copy', 'add a filter'], c: 1 }
      ],
      reflect: ['AI tools can make amazing art, but also fakes. What is one rule you think everyone should follow when making or sharing AI images?', 'Answers vary. Look for a clear rule such as "Always label AI images" or "Never make fake images of real people without permission."'],
      E: { pics: [['🤖🖼️ A picture made by an AI tool is…', ['AI-generated', 'a screenshot', 'a fact'], 0], ['🎨📷 An effect that changes how a photo looks is a…', ['filter', 'password', 'source'], 0]],
        bank: ['deepfake', 'filter', 'edit', 'reverse image search'], frames: [['A fake AI video of a real person is a ___.', 'deepfake'], ['To find where a picture came from, I use a ___.', 'reverse image search'], ['To change a photo is to ___ it.', 'edit'], ['A sunset effect on my photo is a ___.', 'filter']] }
    }
  }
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
  teacher: {
    overview: 'Students explore how free apps make money through ads, data and in-app purchases, recognize influencer marketing and disclosure labels, and learn how recommendation algorithms decide what appears in their feeds. They weigh benefits and drawbacks of algorithms, identify filter bubbles, and practice strategies to see a wider range of content.',
    objectives: ['Explain three ways free apps make money.', 'Recognize paid influencer posts, labeled or not.', 'Describe how recommendation algorithms choose content.', 'Identify filter bubbles and ways to break out of them.'],
    skills: [['Business models', 'explain how free apps earn money from attention and data'], ['Influencer marketing', 'spot paid promotion and disclosure labels'], ['Algorithms', 'describe how feeds are chosen and break out of filter bubbles']],
    csta: ['2-IC-20', '2-IC-21'], cte: ['8.0', '5.0', '2.0'],
    wida: ['sort app activity cards into "teaches the algorithm" and "does not" with a partner', 'explain orally how a feed is chosen using "The algorithm showed me ___ because ___"', 'write two strategies to break out of a filter bubble using the frames'],
    warmup: { title: 'Free?', scene: { note: 'Popular app downloads: FREE\nIt has 500 employees.\nServers, offices and developers cost money every day.' },
      prompt: 'If the app is free, how do you think it pays its workers and bills?', reveal: 'Ads, data used for targeted ads, in-app purchases and subscriptions. Your attention and data help pay for "free" apps.' },
    teach: [
      { kicker: 'Big idea', title: 'How free apps make money', cards: [['Ads', 'Paid by companies'], ['Data', 'Used to target ads'], ['Purchases', 'Skins, coins, boosts'], ['Attention', 'More time = more money']], note: 'Connect to Lesson 1.3: design features that keep you watching.' },
      { kicker: 'Influencers', title: 'Paid to promote', cards: [['#ad', 'Paid post label'], ['Codes', 'Personal discount codes'], ['Free stuff', '"Thanks for sending me…"'], ['Rules', 'Paid posts should be labeled']], note: 'Ask: does knowing it\'s paid change how much you trust it?' },
      { kicker: 'Algorithms', title: 'Who picks your feed?', html: '<p>Watch · like · share · search · how long you look</p><p>→ the algorithm picks what you see <b>next</b>, usually to keep you on the app.</p>', note: 'Connect to CSTA 2-IC-20: algorithms have benefits and tradeoffs.' },
      { kicker: 'Bubbles', title: 'Filter bubbles', cards: [['Same', 'Mostly one kind of content'], ['Feels like', '"Everyone thinks this"'], ['Break out', 'Follow different sources'], ['Tools', 'Search, "Not interested"']], note: 'Have pairs compare two made-up feeds and describe each bubble.' }
    ],
    guided: { title: 'Ad, algorithm or bubble?', items: [['Seeing ads for shoes you searched for', 'Targeted ad'], ['Your feed is all cat videos after you watched three', 'Algorithm / filter bubble'], ['An influencer\'s discount code', 'Influencer ad'], ['"Not interested" button', 'Way to change the algorithm']] },
    misconceptions: ['"Free apps are free." You pay with your attention and data.', '"My feed shows what\'s popular." It shows what the algorithm predicts you\'ll watch.', '"Influencers only post things they love." Many posts are paid, even if not labeled.'],
    career: 'Data scientists and machine learning engineers build recommendation algorithms. Marketing managers run influencer campaigns, and policy experts write rules about ads and data for kids.',
    exit: { scene: { table: [['Ruby\'s last 5 videos', 'Topic'], ['Video 1', 'Slime recipes'], ['Video 2', 'Slime recipes'], ['Video 3', 'Slime ASMR'], ['Video 4', 'Slime haul (#ad)'], ['Video 5', 'Slime recipes']] },
      qs: ['What has the algorithm learned about Ruby?', 'Which video is an ad?', 'Name one way Ruby could see more variety.'], a: 'She likes slime, so it keeps showing slime · Video 4, the #ad haul · for example search for a new topic, follow different creators, or tap "Not interested".' },
    classwork: {
      A: { title: 'How do they make money?', skill: 'Business models', instr: 'For each example, write how the app or creator makes money.', cols: ['Example', 'How they make money', 'Clue'],
        rows: [['A free game sells new character skins', 'In-app purchases', 'You pay for items inside the game'], ['A video app shows a 15-second ad before videos', 'Ads', 'Companies pay to show the ad'], ['An app shows you ads for the bike you searched', 'Targeted ads using data', 'It used your search'],
          ['An influencer posts with code ZOE20', 'Paid by the brand', 'Personal discount code'], ['A music app charges for no-ads listening', 'Subscription', 'Monthly payment for extra features']] },
      B: { title: 'Read the feed', skill: 'Algorithms', scene: { table: [['Post', 'Topic'], ['1', 'Basketball highlights'], ['2', 'Basketball shoes ad (Sponsored)'], ['3', 'Basketball highlights'], ['4', 'Basketball player interview'], ['5', 'Basketball highlights']] },
        qs: [['What do you think this person watched before? How did the algorithm learn it?', 2, 'Basketball videos. The algorithm learned from what they watched, liked, searched and how long they looked.'], ['Explain one benefit and one drawback of this feed, and one way to add variety.', 3, 'Benefit: they see a lot of what they enjoy. Drawback: a filter bubble, and they may scroll longer than planned. Add variety by searching for new topics or following different creators.']] },
      C: { title: 'Smart viewer', skill: 'Influencer marketing', instr: 'Write what a smart viewer should think or do.',
        items: [['A favorite creator says a snack is "the healthiest ever" with #ad.', 'They are paid, so check health facts in reliable sources before believing it.'], ['Ads for a game you looked at follow you to every app.', 'They are targeted ads using your data. You can change ad settings or ignore them.'], ['Your feed makes it seem like everyone agrees on one idea.', 'It may be a filter bubble. Look for other reliable sources and views.']] },
      D: [
        { q: 'How do many free apps make money?', a: ['They don\'t', 'Ads, data and in-app purchases', 'Only donations', 'Selling phones'], c: 1 },
        { q: 'A recommendation algorithm…', a: ['picks what you see next based on your activity', 'is a type of virus', 'deletes old videos', 'writes your posts'], c: 0 },
        { q: 'A filter bubble is when…', a: ['your phone gets wet', 'your feed shows mostly one kind of content or view', 'you use a photo filter', 'an app crashes'], c: 1 },
        { q: 'Which is a clue an influencer post is paid?', a: ['A personal discount code', 'A cute pet', 'A sunny photo', 'Lots of comments'], c: 0 }
      ],
      reflect: ['Look at (or think about) your own feed. What has the algorithm learned about you? Is there anything you\'d like to see more or less of?', 'Answers vary. Look for specific topics and a plan (search, follow, "Not interested").'],
      E: { pics: [['⭐📱 A person with many followers who promotes things is an…', ['influencer', 'algorithm', 'password'], 0], ['⚙️📋 Steps a computer follows to pick your feed are an…', ['algorithm', 'emoji', 'filter'], 0]],
        bank: ['influencer', 'algorithm', 'filter bubble', 'data'], frames: [['When my feed shows only one kind of content, I am in a ___.', 'filter bubble'], ['The ___ picks which video I see next.', 'algorithm'], ['Apps collect ___ about what I watch and like.', 'data'], ['A creator paid to promote shoes is an ___.', 'influencer']] }
    }
  }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
