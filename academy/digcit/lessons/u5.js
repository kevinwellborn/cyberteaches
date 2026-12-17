// Digital Citizenship Classroom Edition · Unit 5: Create and Share Responsibly. All writing is original CyberTeaches content, and
// every person, username, app, website, song and post below is made up. Same format as lessons/u1.js.
(function(DCT){
DCT.lesson({
  id: '5.1', title: 'Who Owns It?', tagline: 'Copyright, permission, public domain, Creative Commons and fair use',
  goal: 'Explain copyright, find content you are allowed to use (public domain and Creative Commons), and decide when you need permission.',
  learn: [
    { h: 'Creators own their work', html: `<p>When someone makes something original, like a song, photo, drawing, video, story or game, they automatically own the <b>copyright</b>. That means they get to decide who can copy, share, change or sell it.</p>
      <p>It doesn't need a © symbol, and it doesn't matter if it is easy to download. <b>Found online does not mean free to use.</b></p>`,
      tip: 'You are a creator too! Your drawings, stories and videos are protected by copyright the moment you make them.' },
    { h: 'Ways you CAN use work', html: `<ul><li><b>Your own work:</b> make it yourself.</li>
      <li><b>Permission:</b> ask the creator and get a clear yes.</li>
      <li><b>Public domain:</b> work that no one owns anymore (usually very old, like Shakespeare) or that the creator gave to everyone. Free to use.</li>
      <li><b>Creative Commons (CC):</b> creators can choose a license that lets others use their work if they follow simple rules, like giving credit.</li></ul>` },
    { h: 'Creative Commons rules', html: `<p>Creative Commons licenses use short codes:</p>
      <ul><li><b>BY:</b> give credit to the creator (attribution).</li>
      <li><b>NC:</b> non-commercial, don't use it to make money.</li>
      <li><b>ND:</b> no derivatives, don't change it.</li>
      <li><b>SA:</b> share alike, if you remix it, share yours with the same license.</li></ul>`,
      scene: { browser: { url: 'free-photo-share.example/photo/sunset-lake', lock: true, html: '<b>Sunset over the lake</b> · by Rosa Kim<br>License: <b>CC BY-NC</b><br><small>You may use this photo with credit, not for commercial use.</small>' } } },
    { h: 'Fair use', html: `<p><b>Fair use</b> is a part of US copyright law that sometimes allows using a <b>small part</b> of someone's work without permission, for things like <b>school projects, commentary, criticism, news or parody</b>.</p>
      <p>It is decided case by case. Using a little, for learning, changing it into something new, and not hurting the creator's sales all make fair use more likely. When in doubt, use your own work, public domain or Creative Commons.</p>` }
  ],
  vocab: [['copyright', 'the legal right a creator has to decide how their work is used', 'derechos de autor'],
    ['permission', 'a clear "yes" from the owner to use something', 'permiso'],
    ['public domain', 'work that nobody owns anymore, free for anyone to use', 'dominio público'],
    ['Creative Commons', 'licenses that let creators share their work if people follow simple rules', 'Creative Commons (licencias libres)'],
    ['license', 'the rules for how something can be used', 'licencia'],
    ['fair use', 'a rule that sometimes allows using a small part of a work for school, news or commentary', 'uso justo (uso legítimo)'],
    ['commercial', 'used to make money', 'comercial']],
  frames: ['I can use this because ___.', 'I need permission to use this because ___.', 'The license ___ means I must ___.', 'This might be fair use because ___.'],
  recap: 'Creators own the copyright to their original work, even without a © symbol, and found online doesn\'t mean free to use. You can use your own work, work you have permission for, public domain work, and Creative Commons work if you follow its rules (BY, NC, ND, SA). Fair use sometimes allows small parts for school, news or commentary, decided case by case.',
  challenges: [
    { t: 'mc', q: 'You find a cool drawing on a website. It has no © symbol. Is it free to use?',
      a: ['Yes, no © means no copyright', 'Not necessarily: creators own copyright automatically, so check the license or ask', 'Yes, everything online is free', 'Only if it is a drawing'], c: 1,
      why: 'Copyright starts the moment something is created. A missing © symbol doesn\'t mean it is free.' },
    { t: 'sort', q: 'Can you use it freely, or do you need permission or a license? Sort each one.', bins: ['Free to use', 'Need permission or license'],
      items: [['A photo you took yourself', 0], ['A popular song from the radio, for your video\'s background', 1], ['A play by Shakespeare (public domain)', 0], ['A drawing from an artist\'s website with no license info', 1], ['A cartoon character from a new movie, for a T-shirt you sell', 1], ['A photo marked "Public domain, free to use"', 0]],
      why: 'Your own work and public domain are free. Songs, art with no license and characters you want to sell need permission.' },
    { t: 'mc', scene: { browser: { url: 'free-photo-share.example/photo/sunset-lake', lock: true, html: '<b>Sunset over the lake</b> · by Rosa Kim<br>License: <b>CC BY-NC</b><br><small>You may use this photo with credit, not for commercial use.</small>' } },
      q: 'Can you use this photo on a poster for your class project?',
      a: ['No, never', 'Yes, as long as you give credit to Rosa Kim and don\'t sell it', 'Yes, and you can sell the poster too', 'Only if you change it into a cartoon'], c: 1,
      why: 'BY means give credit and NC means non-commercial. A class poster with credit follows both rules.' },
    { t: 'sort', q: 'Match each Creative Commons code to its meaning.', bins: ['BY', 'NC', 'ND'],
      items: [['Give credit to the creator', 0], ['Name the creator when you use it', 0], ['Don\'t use it to make money', 1], ['No selling products with it', 1], ['Don\'t change or remix it', 2], ['Use it only as it is', 2]],
      why: 'BY = attribution (credit), NC = non-commercial, ND = no derivatives (no changes).' },
    { t: 'mc', q: 'What is the <b>public domain</b>?',
      a: ['Any website with .com', 'Work that nobody owns anymore, free for anyone to use', 'Work by famous people only', 'Your private files'], c: 1,
      why: 'Very old works and works the creator gave to everyone are in the public domain.' },
    { t: 'multi', q: 'Which things make <b>fair use</b> more likely? Choose all that apply.',
      a: ['Using only a small part', 'Using it for a school project or commentary', 'Changing it into something new, like a review or parody', 'Copying the whole movie', 'Selling copies of it'], c: [0, 1, 2],
      why: 'Small amounts, educational or commentary purposes and transformation support fair use. Copying everything or selling it does not.' },
    { t: 'mc', q: 'Lena wants to use her friend Dani\'s drawing as her profile picture. What should she do?',
      a: ['Just use it, they are friends', 'Ask Dani and wait for a clear yes', 'Edit it a little so it\'s hers', 'Use it and say nothing'], c: 1,
      why: 'Dani owns the copyright. Asking for permission is respectful, even with friends.' },
    { t: 'spot', title: 'Read the license', q: 'A music site lists songs for video creators. Tap every song you could use in a YouTube video that earns money, with credit.',
      lines: ['"Rainy Day Beats" · CC BY', '"Summer Run" · CC BY-NC', '"Ocean Drive" · All rights reserved', '"Lo-Fi Morning" · Public domain', '"City Lights" · CC BY-SA', '"Hero Theme" · CC BY-NC-ND'],
      c: [0, 3, 4], hint: 'NC means no making money, and "All rights reserved" means you need permission.',
      why: 'CC BY and CC BY-SA allow commercial use with credit (SA means share your video under the same license). Public domain is free. NC, ND for a remix, and All rights reserved don\'t fit.' },
    { t: 'type', q: 'The legal right a creator has to decide how their work is used is called ___.', ans: ['copyright', 'copy right', 'copyrights'], ph: 'one word',
      hint: 'Copy + right.', why: 'Copyright protects creators, including you, from having their work used without permission.' },
    { t: 'mc', q: 'For a book report video, Omar shows the book cover and reads two sentences to talk about the author\'s style. What is this most likely?',
      a: ['Fair use: a small part, used for school and commentary', 'Stealing the whole book', 'Public domain', 'A Creative Commons license'], c: 0,
      why: 'Using a small part for education and commentary is a classic fair use example.' },
    { t: 'sort', q: 'Fair use is more likely, or less likely? Sort each use.', bins: ['More likely fair use', 'Less likely fair use'],
      items: [['Quoting one line of a poem in a book review', 0], ['Uploading a whole new movie for free', 1], ['A short clip of a speech in a history report', 0], ['Printing a famous artist\'s painting on shirts to sell', 1], ['A parody song that makes fun of a pop song', 0]],
      why: 'Small parts used for school, review or parody lean toward fair use. Copying whole works or selling them doesn\'t.' },
    { t: 'mc', q: 'You made an original comic and posted it. Someone copies it and posts it as their own. Who owns the copyright?',
      a: ['The person who copied it', 'You do, because you created it', 'The website', 'Nobody'], c: 1,
      why: 'You own your original work. You can report the copy to the website.' }
  ],
  teacher: {
    overview: 'Students learn that creators automatically own the copyright to their original work, even without a © symbol, and that found online does not mean free to use. They explore four legal ways to use work (own work, permission, public domain and Creative Commons), read Creative Commons license codes, and learn the basics of fair use.',
    objectives: ['Explain copyright and why "found online" does not mean free.', 'Identify public domain and Creative Commons work.', 'Read Creative Commons license codes (BY, NC, ND, SA).', 'Describe what makes fair use more or less likely.'],
    skills: [['Copyright', 'explain who owns creative work and why it matters'], ['Licenses', 'read Creative Commons codes and follow them'], ['Fair use', 'judge when a small use for school or commentary may be fair']],
    csta: ['2-IC-23', '2-IC-20'], cte: ['8.0', '2.0', '5.0'],
    wida: ['match license codes to icon cards and explain each aloud', 'sort example cards into "free to use" and "need permission" with a partner', 'write one sentence about whether they can use an image using the frames'],
    warmup: { title: 'Is it free?', scene: { note: 'You need a picture of a tiger for a slideshow.\nYou search and right-click "Save image".\nCan you use it?' },
      prompt: 'Write yes, no or it depends, and explain why.', reveal: 'It depends. Someone owns that photo. Check its license, ask permission, or find a public domain or Creative Commons image.' },
    teach: [
      { kicker: 'Big idea', title: 'Creators own their work', html: '<p>Original work is protected by <b>copyright</b> automatically.</p><p><b>Found online ≠ free to use.</b></p>', note: 'Remind students that their own work is protected too.' },
      { kicker: 'Options', title: 'Ways you CAN use work', cards: [['Your own', 'Make it yourself'], ['Permission', 'A clear yes from the owner'], ['Public domain', 'Nobody owns it anymore'], ['Creative Commons', 'Follow the license rules']], note: 'Show a teacher-chosen public domain or CC image library.' },
      { kicker: 'Codes', title: 'Creative Commons', cards: [['BY', 'Give credit'], ['NC', 'Non-commercial'], ['ND', 'No changes'], ['SA', 'Share alike']], note: 'Practice decoding CC BY-NC-SA together.' },
      { kicker: 'Fair use', title: 'Sometimes OK without permission', cards: [['Small part', 'Not the whole thing'], ['Purpose', 'School, news, review, parody'], ['Transform', 'Make something new'], ['Market', 'Doesn\'t replace the original']], note: 'Fair use is decided case by case; when unsure, choose your own, public domain or CC work.' }
    ],
    guided: { title: 'Can I use it?', items: [['A photo I took', 'Yes, it\'s mine'], ['A CC BY image', 'Yes, with credit'], ['A song from a streaming app for my video', 'Need permission or a license'], ['A public domain painting', 'Yes']] },
    misconceptions: ['"No © symbol means it\'s free." Copyright is automatic.', '"If I give credit, I can use anything." Credit is required by some licenses, but it doesn\'t replace permission.', '"Changing it a little makes it mine." Small edits don\'t change who owns it.'],
    career: 'Intellectual property lawyers, licensing managers and digital media producers deal with copyright every day. Musicians, artists and game designers use licenses to protect and share their work.',
    exit: { scene: { browser: { url: 'open-pics.example/photo/robot-toy', lock: true, html: '<b>Robot toy</b> · by T. Nguyen<br>License: <b>CC BY-ND</b>' } },
      qs: ['What do BY and ND mean?', 'Can you use this photo in a class slideshow?', 'Can you add a funny hat to the robot in the photo?'], a: 'BY = give credit; ND = no changes · yes, with credit to T. Nguyen · no, ND means you can\'t change it.' },
    classwork: {
      A: { title: 'Can I use it?', skill: 'Copyright', instr: 'Decide if you can use each item and explain.', cols: ['Item', 'Yes / Need permission', 'Why'],
        rows: [['A drawing I made', 'Yes', 'I own the copyright'], ['A photo labeled CC BY', 'Yes, with credit', 'The license allows it with attribution'], ['A pop song for my video', 'Need permission', 'The artist or label owns it'],
          ['A photo labeled "Public domain"', 'Yes', 'Nobody owns it anymore'], ['A friend\'s poem for my blog', 'Need permission', 'My friend owns it']] },
      B: { title: 'Decode the license', skill: 'Licenses', scene: { browser: { url: 'free-photo-share.example/photo/mountain-bike', lock: true, html: '<b>Mountain bike trail</b> · by Sam Ortiz<br>License: <b>CC BY-NC-SA</b>' } },
        qs: [['Explain what BY, NC and SA mean for this photo.', 3, 'BY: give credit to Sam Ortiz. NC: don\'t use it to make money. SA: if you remix it, share your new work under the same license.'], ['Could you use this photo on a flyer for a bike shop sale? Why or why not?', 2, 'No, because NC means non-commercial, and a store sale is commercial.']] },
      C: { title: 'Fair use or not?', skill: 'Fair use', instr: 'Write "more likely fair use" or "less likely fair use" and explain.',
        items: [['Showing a 10-second movie clip in a class presentation about special effects.', 'More likely fair use: a small part, used for school and commentary.'], ['Uploading a full album so friends can download it.', 'Less likely fair use: it copies the whole work and replaces buying it.'], ['Writing a parody of a famous poem for a school magazine.', 'More likely fair use: parody that transforms the work.']] },
      D: [
        { q: 'Copyright gives the creator the right to…', a: ['decide how their work is used', 'use anyone\'s work', 'delete the internet', 'sell other people\'s work'], c: 0 },
        { q: 'Which is free for anyone to use?', a: ['A new movie', 'Work in the public domain', 'A popular song', 'A friend\'s drawing'], c: 1 },
        { q: 'In a Creative Commons license, NC means…', a: ['give credit', 'non-commercial, don\'t use it to make money', 'no changes', 'share alike'], c: 1 },
        { q: 'Which use is most likely fair use?', a: ['Selling copies of a book', 'Quoting one line in a book review', 'Uploading a full movie', 'Printing a logo on shirts to sell'], c: 1 }
      ],
      reflect: ['You are a creator too. How would you feel if someone used your drawing or video without asking? Which Creative Commons license would you choose for your work, and why?', 'Answers vary. Look for a feeling and a reasoned license choice (for example CC BY so others can use it with credit).'],
      E: { pics: [['©️✍️ A creator\'s right to decide how their work is used is…', ['copyright', 'clickbait', 'a filter'], 0], ['🙋✅ A clear yes from the owner is…', ['permission', 'a rumor', 'an algorithm'], 0]],
        bank: ['copyright', 'permission', 'public domain', 'license'], frames: [['Very old work that nobody owns is in the ___.', 'public domain'], ['The rules for using something are its ___.', 'license'], ['Before I use my friend\'s photo, I ask for ___.', 'permission'], ['My original drawing is protected by ___.', 'copyright']] }
    }
  }
});
DCT.lesson({
  id: '5.2', title: 'Give Credit', tagline: 'Plagiarism, quoting and paraphrasing, and how to give credit for words, pictures and music',
  goal: 'Explain plagiarism, quote and paraphrase correctly, and give credit for text, images and music in school work and online posts.',
  learn: [
    { h: 'What is plagiarism?', html: `<p><b>Plagiarism</b> is using someone else's words, ideas, pictures or work and presenting them as your own. It can be on purpose or by accident.</p>
      <ul><li>Copying and pasting sentences without quotation marks or credit</li>
      <li>Changing a few words but keeping the same sentence structure, with no credit</li>
      <li>Turning in a friend's work or work from a website as yours</li>
      <li>Using images or music without saying where they came from</li></ul>
      <p>Plagiarism is unfair to the creator and to you, because you miss the chance to learn.</p>` },
    { h: 'Quote or paraphrase', html: `<p>When you use someone else's words, you have two honest choices:</p>
      <ul><li><b>Quote:</b> copy the exact words, put them in <b>"quotation marks"</b>, and say who wrote them.</li>
      <li><b>Paraphrase:</b> explain the idea <b>in your own words and sentence structure</b>, and still say where the idea came from.</li></ul>
      <p>Either way, you give <b>credit</b>.</p>`,
      tip: 'To paraphrase, read the passage, cover it up, then explain it like you are telling a friend. Then check you didn\'t copy phrases by accident.' },
    { h: 'How to give credit', html: `<p>A simple credit, or <b>citation</b>, answers: <b>Who made it? What is it called? Where did you find it? When?</b></p>
      <p>For a school slideshow: <i>Photo: "Sunset over the lake" by Rosa Kim, free-photo-share.example, CC BY-NC.</i></p>
      <p>For a video: list music in the description: <i>Music: "Rainy Day Beats" by DJ Lumen (CC BY).</i></p>`,
      scene: { paper: 'Works Cited\n\nKim, Rosa. "Sunset over the lake." Free Photo Share, 2025. CC BY-NC.\nPatel, Arjun. "How Bees Make Honey." Kids Science Weekly, 3 Mar. 2025.' } },
    { h: 'Credit online too', html: `<p>Giving credit isn't just for school. When you share a meme, art, a video clip or a photo someone else made, tag or name the creator.</p>
      <p>Reposting someone's art and cropping out their name is taking credit for their work. Creators often depend on credit to get noticed.</p>` }
  ],
  vocab: [['plagiarism', 'using someone else\'s work or words as if they were your own', 'plagio'],
    ['quote', 'the exact words someone said or wrote, inside quotation marks', 'cita textual'],
    ['paraphrase', 'to explain someone\'s idea in your own words', 'parafrasear'],
    ['citation', 'information that tells where something came from', 'cita bibliográfica, referencia'],
    ['credit', 'naming the person who made something', 'crédito, reconocimiento'],
    ['attribution', 'giving credit to the creator, often required by a license', 'atribución']],
  frames: ['This is plagiarism because ___.', 'In my own words, the author is saying ___.', 'According to ___, ___.', 'I gave credit by ___.'],
  recap: 'Plagiarism is presenting someone else\'s words, ideas or work as your own, on purpose or by accident. Quote with quotation marks and credit, or paraphrase in your own words and still give credit. A citation tells who made it, what it is, where you found it and when. Give credit online too, like tagging the artist when you share their work.',
  challenges: [
    { t: 'sort', q: 'Plagiarism or honest? Sort each action.', bins: ['Plagiarism', 'Honest'],
      items: [['Copying a paragraph from a website into your report with no credit', 0], ['Putting exact words in quotation marks and naming the author', 1], ['Turning in your older cousin\'s essay as yours', 0], ['Explaining an idea in your own words and saying where you learned it', 1], ['Reposting an artist\'s drawing with their name cropped out', 0], ['Listing photo sources on your last slide', 1]],
      why: 'Using work without credit or claiming it as yours is plagiarism. Quoting, paraphrasing with credit and listing sources are honest.' },
    { t: 'mc', scene: { paper: 'Original: "Honeybees visit about two million flowers to make one pound of honey." (Arjun Patel, Kids Science Weekly)' },
      q: 'Which is a good <b>paraphrase</b> with credit?',
      a: ['Honeybees visit about two million flowers to make one pound of honey.', 'According to Arjun Patel, making just one pound of honey takes bees millions of flower visits.', 'Honeybees go to about two million flowers to make a pound of honey.', 'Bees make honey.'], c: 1,
      why: 'It uses new words and structure and names the source. Option A copies, option C only swaps a word, and D loses the idea and the credit.' },
    { t: 'mc', q: 'What do you need when you <b>quote</b> someone?',
      a: ['Only your own opinion', 'Their exact words in quotation marks, plus credit', 'A picture', 'Nothing, quotes are free'], c: 1,
      why: 'A quote is exact words, marked with quotation marks, with the speaker or writer named.' },
    { t: 'multi', q: 'What should a simple citation include? Choose all that apply.',
      a: ['Who made it', 'What it is called', 'Where you found it', 'Your grade on the project', 'When it was made or published'], c: [0, 1, 2, 4],
      why: 'Who, what, where and when help others find the source. Your grade isn\'t part of a citation.' },
    { t: 'mc', q: 'Nia changes three words in a copied paragraph but keeps the same sentences, and gives no credit. Is this plagiarism?',
      a: ['No, she changed words', 'Yes, it is still someone else\'s writing and idea without credit', 'Only if a teacher notices', 'No, paragraphs are free'], c: 1,
      why: 'Swapping a few words isn\'t paraphrasing. A real paraphrase uses your own words and structure, and credit is still needed.' },
    { t: 'order', q: 'Put these steps for paraphrasing in a good order.',
      items: ['Read the passage until you understand it', 'Cover or close the passage', 'Write the idea in your own words', 'Compare with the original to check you didn\'t copy phrases', 'Add credit to the source'],
      why: 'Understand, hide the original, write it your way, check for copied phrases, and give credit.' },
    { t: 'spot', title: 'Check the slideshow', q: 'Tap every slide that is missing credit it needs.',
      lines: ['Slide 1: Title, "Ocean Animals" by Jada', 'Slide 2: A photo of a sea turtle, no source listed', 'Slide 3: "Sea turtles can live over 50 years" (Ocean Facts Center)', 'Slide 4: A copied paragraph from a website, no quotation marks or source', 'Slide 5: A drawing Jada made herself', 'Slide 6: Background song "Wave Ride" by an artist, not listed anywhere'],
      c: [1, 3, 5], hint: 'Look for work by other people with no source.',
      why: 'The turtle photo, the copied paragraph and the song need credit. Slide 3 cites its source, and Jada\'s title and drawing are her own.' },
    { t: 'mc', q: 'You share a funny comic made by an artist named @inkfox. What is the respectful way to share it?',
      a: ['Crop out the artist\'s name so it looks cleaner', 'Share it with the artist\'s name visible and tag @inkfox', 'Say you drew it', 'Screenshot it and add your own logo'], c: 1,
      why: 'Keeping the name and tagging the artist gives credit and helps them get noticed.' },
    { t: 'type', q: 'Using someone else\'s work or words as if they were your own is called ___.', ans: ['plagiarism', 'plagiarizing'], near: ['^plag', 'Close! Check your spelling: p-l-a-g-i-a-r-i-s-m.'], ph: 'one word',
      hint: 'It starts with "plag".', why: 'Plagiarism is unfair to creators and keeps you from learning.' },
    { t: 'mc', q: 'Why does giving credit matter to creators?',
      a: ['It doesn\'t matter', 'It respects their work and helps people find and support them', 'It makes your work longer', 'It is only needed for teachers'], c: 1,
      why: 'Credit is respect. For many artists, musicians and writers, credit is how they build an audience and earn a living.' },
    { t: 'sort', q: 'Quote or paraphrase? Sort each example.', bins: ['Quote', 'Paraphrase'],
      items: [['"Practice is the key to learning," said Coach Lee.', 0], ['Coach Lee believes practicing is the most important way to improve.', 1], ['The author writes, "Every forest tells a story."', 0], ['The author explains that forests show their history if you know how to look.', 1]],
      why: 'Quotes use exact words in quotation marks. Paraphrases explain the idea in new words. Both still name the source.' },
    { t: 'mc', q: 'You used an idea from a website but wrote it completely in your own words. Do you still need to give credit?',
      a: ['No, the words are yours', 'Yes, because the idea came from someone else', 'Only if it is a long idea', 'Only for math'], c: 1,
      why: 'Ideas need credit too. Paraphrasing changes the words, not who came up with the idea.' }
  ],
  teacher: {
    overview: 'Students learn what plagiarism is, including accidental plagiarism like swapping a few words, and practice two honest ways to use others\' words: quoting with quotation marks and paraphrasing in their own words, both with credit. They write simple citations (who, what, where, when) for text, images and music, and learn to give credit online when sharing others\' creative work.',
    objectives: ['Define plagiarism and give examples, including accidental ones.', 'Quote correctly with quotation marks and credit.', 'Paraphrase in their own words and structure, with credit.', 'Write a simple citation for text, images and music.'],
    skills: [['Avoid plagiarism', 'recognize plagiarism and choose honest options'], ['Quote and paraphrase', 'use others\' words and ideas correctly'], ['Cite sources', 'give credit for text, images and music']],
    csta: ['2-IC-23', '2-IC-22'], cte: ['8.0', '2.0', '9.0'],
    wida: ['sort example cards into quote and paraphrase, reading each aloud with a partner', 'practice paraphrasing a short sentence orally before writing it', 'write a citation using a fill-in template (Who, What, Where, When)'],
    warmup: { title: 'Whose words?', scene: { note: 'Two students write about volcanoes.\nStudent A copies a paragraph from a website.\nStudent B writes what she learned in her own words and lists the website.\nWho did it the honest way?' },
      prompt: 'Who did it the honest way? What did the other student forget?', reveal: 'Student B. Student A copied without quotation marks or credit, which is plagiarism.' },
    teach: [
      { kicker: 'Big idea', title: 'What is plagiarism?', cards: [['Copy-paste', 'No quotes, no credit'], ['Word swap', 'Same sentences, a few new words'], ['Someone else\'s', 'A friend\'s or website\'s work as yours'], ['Media', 'Images and music with no source']], note: 'Stress that plagiarism can be accidental, so good habits matter.' },
      { kicker: 'Two ways', title: 'Quote or paraphrase', cards: [['Quote', 'Exact words in "quotation marks"'], ['Paraphrase', 'Your own words and structure'], ['Both', 'Need credit'], ['Tip', 'Cover it, then explain it']], note: 'Model a paraphrase aloud using the bee example.' },
      { kicker: 'Citations', title: 'Who, what, where, when', html: '<p><i>Photo: "Sunset over the lake" by Rosa Kim, free-photo-share.example, CC BY-NC.</i></p><p>Who made it · What it is called · Where you found it · When</p>', note: 'Use your school\'s preferred citation style if it has one.' },
      { kicker: 'Online', title: 'Credit when sharing', html: '<p>Tag the artist. Keep their name. Don\'t crop out watermarks.</p>', note: 'Ask students how they would feel if their art was reposted without their name.' }
    ],
    guided: { title: 'Honest or plagiarism?', items: [['Copy-paste with no credit', 'Plagiarism'], ['Exact words in quotes with the author named', 'Honest (quote)'], ['Swapping a few words, no credit', 'Plagiarism'], ['Own words plus the source listed', 'Honest (paraphrase)']] },
    misconceptions: ['"If I change some words, it\'s mine." A real paraphrase changes words and structure, and still needs credit.', '"Only words need credit." Images, music, videos and ideas need credit too.', '"It\'s only plagiarism if I mean to." Accidental plagiarism still counts, so build good habits.'],
    career: 'Editors, journalists and researchers cite sources every day. Content creators and video editors keep track of music and image licenses so their work isn\'t taken down.',
    exit: { scene: { paper: 'Original: "Octopuses have three hearts and blue blood." (Marine Life Facts, 2024)' },
      qs: ['Write this as a quote with credit.', 'Write a paraphrase with credit.', 'Why do both need credit?'], a: 'Marine Life Facts says, "Octopuses have three hearts and blue blood." · For example: According to Marine Life Facts, an octopus\'s blood is blue and it has more than one heart, three in total. · Because the information and idea came from someone else.' },
    classwork: {
      A: { title: 'Honest or plagiarism?', skill: 'Avoid plagiarism', instr: 'Decide if each action is honest or plagiarism, and explain.', cols: ['Action', 'Honest / Plagiarism', 'Why'],
        rows: [['Copying a website paragraph into a report with no credit', 'Plagiarism', 'Someone else\'s words, no credit'], ['Quoting a scientist with quotation marks and their name', 'Honest', 'Exact words with credit'], ['Using a song in a video and listing it in the description', 'Honest', 'Gives credit (and needs the right license)'],
          ['Turning in a friend\'s old essay', 'Plagiarism', 'Someone else\'s work as yours'], ['Paraphrasing a book\'s idea and naming the book', 'Honest', 'Own words plus credit']] },
      B: { title: 'Quote and paraphrase', skill: 'Quote and paraphrase', scene: { paper: 'Original: "Recycling one aluminum can saves enough energy to run a TV for three hours." (Green Planet Kids, 2025)' },
        qs: [['Write this sentence as a quote with credit.', 2, 'Green Planet Kids says, "Recycling one aluminum can saves enough energy to run a TV for three hours."'], ['Write a paraphrase with credit, using your own words and structure.', 3, 'For example: According to Green Planet Kids, the energy saved by recycling a single can could power a television for about three hours.']] },
      C: { title: 'Write the credit', skill: 'Cite sources', instr: 'Write a simple credit line for each item.',
        items: [['A photo called "Red Fox" by Mai Chen from open-pics.example, CC BY.', 'Photo: "Red Fox" by Mai Chen, open-pics.example, CC BY.'], ['A song called "Night Drive" by DJ Lumen, CC BY, used in a video.', 'Music: "Night Drive" by DJ Lumen (CC BY).'], ['An article "Why Cats Purr" by Leo Diaz on Pet Science Today, 2024.', 'Diaz, Leo. "Why Cats Purr." Pet Science Today, 2024.']] },
      D: [
        { q: 'Plagiarism is…', a: ['using someone else\'s work as your own', 'giving credit', 'writing in your own words', 'making your own art'], c: 0 },
        { q: 'A quote must have…', a: ['your opinion', 'exact words in quotation marks and credit', 'a picture', 'no source'], c: 1 },
        { q: 'A paraphrase is…', a: ['exact words copied', 'the idea explained in your own words, with credit', 'a type of photo', 'a song'], c: 1 },
        { q: 'Which belongs in a citation?', a: ['Who made it and where you found it', 'Your favorite color', 'Your password', 'Your grade'], c: 0 }
      ],
      reflect: ['Why do you think some students plagiarize? What is one habit that could help someone avoid plagiarism, even by accident?', 'Answers vary. Look for a reason (time pressure, not knowing how) and a habit (taking notes in own words, writing sources down right away).'],
      E: { pics: [['📋🚫 Copying someone\'s work as your own is…', ['plagiarism', 'a citation', 'a quote'], 0], ['💬" " Exact words in quotation marks are a…', ['quote', 'paraphrase', 'filter'], 0]],
        bank: ['quote', 'paraphrase', 'citation', 'credit'], frames: [['When I explain an idea in my own words, I ___.', 'paraphrase'], ['The line that tells where my picture came from is a ___.', 'citation'], ['I tag the artist to give ___.', 'credit'], ['Exact words in quotation marks are a ___.', 'quote']] }
    }
  }
});
DCT.lesson({
  id: '5.3', title: 'Using AI Tools the Right Way', tagline: 'What AI chatbots can and can\'t do, honest use for school, checking AI answers, and privacy',
  goal: 'Explain what AI chatbots and image tools do, use them honestly and safely, check AI answers for mistakes, and follow school rules about AI.',
  learn: [
    { h: 'What is generative AI?', html: `<p><b>Generative AI</b> tools, like chatbots and image makers, create new text, pictures, music or code when you type a <b>prompt</b> (a request).</p>
      <p>They learned patterns from huge amounts of text and images. They <b>predict</b> what words or pixels should come next. They don't "know" things the way people do, and they don't have feelings.</p>` },
    { h: 'AI makes mistakes', html: `<p>AI tools can sound very confident and still be <b>wrong</b>. They can make up facts, quotes, books or web links that don't exist. This is sometimes called a <b>hallucination</b>.</p>
      <p>AI can also show <b>bias</b>: unfair patterns it learned from its training data, like assuming all doctors are men.</p>
      <p>So always <b>check</b> important AI answers with reliable sources.</p>`,
      scene: { chat: [['You', 'Who was the first person to walk on Mars?', 1], ['StudyBot (AI)', 'The first person to walk on Mars was astronaut Dana Reeves in 2031.']] } },
    { h: 'Honest use for school', html: `<p>Every class can have different rules. <b>Always follow your teacher's AI rules.</b> When AI is allowed, honest uses can include:</p>
      <ul><li>Explaining a hard idea in simpler words, or quizzing you before a test</li>
      <li>Brainstorming ideas that you then choose and develop yourself</li>
      <li>Giving feedback on writing you already wrote</li></ul>
      <p>Turning in AI-written work as your own, when it isn't allowed, is <b>cheating</b>, like plagiarism. If you use AI, be honest and <b>say how you used it</b>.</p>`,
      tip: 'A good rule: use AI to help you think, not to think for you.' },
    { h: 'Privacy and safety with AI', html: `<ul><li>Don't type <b>personal information</b> (full name, address, school, passwords, photos of friends) into AI tools. What you type may be saved.</li>
      <li>Many AI tools have <b>age rules</b>. Use only tools your school or a parent says are okay.</li>
      <li>Never use AI to make fake images or messages of real people (deepfakes).</li>
      <li>An AI chatbot is not a friend or a counselor. For serious problems, talk to a <b>trusted adult</b>.</li></ul>` }
  ],
  vocab: [['artificial intelligence (AI)', 'computer programs that can do tasks that usually need human thinking', 'inteligencia artificial (IA)'],
    ['generative AI', 'AI that creates new text, images, music or code', 'IA generativa'],
    ['prompt', 'the request or question you type into an AI tool', 'instrucción (prompt)'],
    ['hallucination', 'when an AI makes up false information that sounds real', 'alucinación (información inventada por IA)'],
    ['bias', 'an unfair pattern that favors some people or ideas over others', 'sesgo'],
    ['academic honesty', 'doing your own school work and being truthful about help you used', 'honestidad académica']],
  frames: ['AI can help me ___, but I should not use it to ___.', 'I need to check this AI answer because ___.', 'I used AI to ___, and I did ___ myself.', 'I won\'t type ___ into an AI tool because ___.'],
  recap: 'Generative AI creates text, images and more from a prompt by predicting patterns. It can be confidently wrong (hallucinations) and can show bias, so check important answers with reliable sources. Follow your teacher\'s AI rules, use AI to help you think, not to think for you, and say how you used it. Keep personal information out of AI tools and talk to a trusted adult about serious problems.',
  challenges: [
    { t: 'mc', scene: { chat: [['You', 'Who was the first person to walk on Mars?', 1], ['StudyBot (AI)', 'The first person to walk on Mars was astronaut Dana Reeves in 2031.']] },
      q: 'What is wrong with this AI answer?',
      a: ['Nothing, AI is always right', 'No person has walked on Mars; the AI made up an answer that sounds real', 'It should have used more emojis', 'The question was too short'], c: 1,
      why: 'This is a hallucination: confident, specific and false. Always check surprising AI answers with reliable sources.' },
    { t: 'sort', q: 'When your teacher allows AI, which uses are honest? Sort them.', bins: ['Honest use', 'Not honest'],
      items: [['Asking AI to explain fractions in simpler words', 0], ['Copying an AI essay and turning it in as your own', 1], ['Asking AI to quiz you before a science test', 0], ['Having AI write your reflection and not telling the teacher', 1], ['Brainstorming topic ideas, then picking and researching one yourself', 0], ['Getting feedback on a paragraph you wrote', 0]],
      why: 'Using AI to learn, practice, brainstorm and get feedback can be honest when allowed. Turning in AI work as yours is cheating.' },
    { t: 'multi', q: 'Which should you <b>not</b> type into an AI chatbot? Choose all that apply.',
      a: ['Your home address', 'Your password', 'A question about how volcanoes work', 'A photo of your friend without asking', 'Your full name and school'], c: [0, 1, 3, 4],
      why: 'What you type may be saved. Keep personal information, passwords and other people\'s photos out of AI tools.' },
    { t: 'mc', q: 'What does generative AI do when you give it a prompt?',
      a: ['It looks up one correct answer in a giant book', 'It predicts and creates new text or images based on patterns it learned', 'It asks a human to answer', 'It always copies a website'], c: 1,
      why: 'Generative AI predicts what should come next based on patterns from its training data. That is why it can be creative, and also wrong.' },
    { t: 'mc', q: 'You ask an AI image tool to draw "a scientist" and it shows only older men in every picture. What might this show?',
      a: ['That only older men are scientists', 'Bias: unfair patterns the AI learned from its training data', 'A hallucination about Mars', 'A broken computer'], c: 1,
      why: 'Scientists are people of every gender, age and background. AI can repeat unfair patterns from its data, so notice and question them.' },
    { t: 'order', q: 'Put these steps for using AI on a research project (when allowed) in a good order.',
      items: ['Check your teacher\'s AI rules', 'Use AI to brainstorm questions about your topic', 'Find facts in reliable sources', 'Write the project in your own words', 'Tell your teacher how you used AI'],
      why: 'Know the rules, use AI to get started, verify with real sources, do the writing yourself, and be honest about AI help.' },
    { t: 'spot', title: 'Check the AI answer', q: 'An AI wrote this for a report about frogs. Tap every part you should check before using it.',
      lines: ['Frogs are amphibians.', 'According to the 2023 book "Frog Secrets" by Dr. Hal Moss, frogs can live 200 years.', 'Many frogs lay their eggs in water.', 'You can read more at www.real-frog-facts-official.com/page99.', 'The tallest frog ever measured was 6 feet tall.'],
      c: [1, 3, 4], hint: 'Look for specific numbers, books and links that could be made up.',
      why: 'AI can invent books, links and amazing numbers. Common, well-known facts are still worth checking, but the made-up-sounding details are the biggest red flags.' },
    { t: 'mc', q: 'Your teacher says, "No AI on this essay." Your friend says nobody will know. What should you do?',
      a: ['Use AI anyway', 'Follow the rule and write it yourself; ask the teacher for help if you\'re stuck', 'Use AI and change a few words', 'Ask your friend to use AI for you'], c: 1,
      why: 'Breaking the rule is cheating, even if no one notices. Teachers can help you get unstuck.' },
    { t: 'type', q: 'The request or question you type into an AI tool is called a ___.', ans: ['prompt', 'prompts'], ph: 'one word',
      hint: 'It starts with "p" and means a cue or request.', why: 'Clear prompts get better results, but you still need to check the answers.' },
    { t: 'mc', q: 'Jay used an AI chatbot to get feedback on his story, and his teacher allows that. What is the honest thing to do?',
      a: ['Hide it', 'Write a note saying he used AI for feedback and which changes he made', 'Say a friend helped', 'Delete the story'], c: 1,
      why: 'Being open about how you used AI is part of academic honesty.' },
    { t: 'mc', q: 'Mila feels really sad and has been talking only to an AI chatbot about it. What is the best advice?',
      a: ['Only talk to the chatbot', 'Talk to a trusted adult, like a parent or school counselor, who can really help', 'Keep it to herself', 'Post about it publicly'], c: 1,
      why: 'AI is not a counselor or friend. Trusted adults can give real support and get help when needed.' },
    { t: 'sort', q: 'True or false about AI tools? Sort each statement.', bins: ['True', 'False'],
      items: [['AI can make up facts that sound real', 0], ['AI answers are always correct', 1], ['AI can show bias from its training data', 0], ['AI chatbots have real feelings', 1], ['What you type into AI may be saved', 0]],
      why: 'AI can hallucinate, show bias and save what you type. It is not always right, and it doesn\'t have feelings.' }
  ],
  teacher: {
    overview: 'Students learn what generative AI is (tools that create text and images from prompts by predicting patterns), why AI can be confidently wrong (hallucinations) or biased, and how to check AI answers. They practice honest uses of AI for school when allowed, follow teacher AI rules and disclose AI help, and protect their privacy by keeping personal information out of AI tools.',
    objectives: ['Explain what generative AI does and how it creates answers.', 'Recognize hallucinations and bias in AI output.', 'Choose honest ways to use AI for school and disclose AI help.', 'Keep personal information safe when using AI tools.'],
    skills: [['AI basics', 'explain what generative AI does and its limits'], ['Check AI', 'find possible hallucinations and bias and verify with reliable sources'], ['Honest use', 'follow AI rules, disclose AI help and protect privacy']],
    csta: ['2-IC-20', '2-IC-21', '2-IC-23'], cte: ['8.0', '5.0', '2.0'],
    wida: ['sort AI use cards into honest and not honest with a partner, explaining each orally', 'read an AI answer aloud and point out what to check using "I need to check ___ because ___"', 'write an AI-use note using the frame "I used AI to ___, and I did ___ myself."'],
    warmup: { title: 'Ask the robot', scene: { chat: [['You', 'What is the capital of Australia?', 1], ['AI', 'The capital of Australia is Sydney.']] } ,
      prompt: 'Is the AI right? How could you check?', reveal: 'No, the capital is Canberra. AI can sound sure and still be wrong, so check with a reliable source like an atlas or encyclopedia.' },
    teach: [
      { kicker: 'Big idea', title: 'What is generative AI?', html: '<p>You type a <b>prompt</b> → the AI <b>predicts</b> and creates text, images, music or code.</p><p>It learned patterns from huge amounts of data. It doesn\'t "know" things like people do.</p>', note: 'If your school allows it, demonstrate a teacher-approved AI tool. Otherwise use the made-up chats.' },
      { kicker: 'Limits', title: 'Hallucinations and bias', cards: [['Hallucination', 'Made-up facts that sound real'], ['Fake sources', 'Books and links that don\'t exist'], ['Bias', 'Unfair patterns from data'], ['So', 'Check important answers']], note: 'Show the Mars example and ask students how they could check it.' },
      { kicker: 'School', title: 'Help you think, not think for you', cards: [['Rules', 'Follow your teacher\'s AI rules'], ['Good uses', 'Explain, quiz, brainstorm, feedback'], ['Cheating', 'Turning in AI work as yours'], ['Honesty', 'Say how you used AI']], note: 'Share your class or school AI policy here.' },
      { kicker: 'Safety', title: 'Privacy with AI', cards: [['Personal info', 'Keep it out of prompts'], ['Age rules', 'Use approved tools'], ['Real people', 'No fake images or messages'], ['Feelings', 'Talk to a trusted adult']], note: 'Connect to Lesson 2.1 (personal information) and 4.3 (deepfakes).' }
    ],
    guided: { title: 'Honest or not?', items: [['AI explains photosynthesis in simple words', 'Honest (if allowed)'], ['Copying an AI story as yours', 'Not honest'], ['AI quizzes you for a test', 'Honest (if allowed)'], ['Using AI when the teacher said no', 'Not honest']] },
    misconceptions: ['"AI is always right." AI can make up facts and sources that sound real.', '"Using AI is always cheating." It depends on the teacher\'s rules and on being honest about how you used it.', '"AI is like a friend." It has no feelings; talk to trusted adults about serious problems.'],
    career: 'AI engineers build and test AI models, and AI ethics and safety researchers work to reduce bias, hallucinations and misuse. Many jobs now use AI tools, so knowing how to use them well and honestly is a valuable skill.',
    exit: { scene: { chat: [['You', 'Give me three sources about sea otters.', 1], ['AI', '1. "Otters of the Pacific" by Dr. Mara Lin (2022)\n2. www.otter-facts-real-site.org/otters\n3. National Wildlife Federation article on sea otters']] },
      qs: ['Why should you check these sources before using them?', 'How could you check them?', 'Write a one-sentence note telling your teacher how you used AI.'], a: 'AI can invent books and links that don\'t exist · search for each title and website, or ask a librarian · for example "I used AI to find possible sources, then checked them and used only the ones that were real."' },
    classwork: {
      A: { title: 'Honest AI use?', skill: 'Honest use', instr: 'Decide if each use is honest (when AI is allowed) and explain.', cols: ['AI use', 'Honest / Not honest', 'Why'],
        rows: [['Asking AI to explain a math word problem', 'Honest', 'It helps you learn'], ['Turning in an AI-written book report as yours', 'Not honest', 'It is not your work'], ['Asking AI for feedback on your poem and telling the teacher', 'Honest', 'You did the writing and were open about it'],
          ['Using AI on a test when the rule says no', 'Not honest', 'It breaks the rule'], ['Brainstorming project ideas, then researching one yourself', 'Honest', 'AI helped you start, you did the work']] },
      B: { title: 'Check the AI', skill: 'Check AI', scene: { chat: [['You', 'Tell me facts about the Moon.', 1], ['AI', 'The Moon is about 239,000 miles from Earth. It is made of cheese-like rock called lunarite. Astronaut Neil Armstrong walked on it in 1969.']] },
        qs: [['Which sentence is most likely a hallucination? Why?', 2, '"It is made of cheese-like rock called lunarite." It sounds made up and doesn\'t match what science sources say.'], ['How would you check the other two facts?', 3, 'Look them up in reliable sources, like a space agency website or an encyclopedia, and see if several agree.']] },
      C: { title: 'Safe or not?', skill: 'AI basics', instr: 'Write safe or not safe and explain.',
        items: [['Typing your full name, school and address into an AI to write a "story about me".', 'Not safe: personal information may be saved. Use a made-up character instead.'], ['Asking an approved AI tool to explain how plants grow.', 'Safe: no personal information, and it helps you learn.'], ['Making an AI picture of a classmate as a joke.', 'Not safe or kind: fake images of real people can hurt them.']] },
      D: [
        { q: 'An AI hallucination is when…', a: ['the AI makes up false information that sounds real', 'the AI turns off', 'you dream about robots', 'the AI is always right'], c: 0 },
        { q: 'Which is an honest use of AI (when allowed)?', a: ['Copying an AI essay', 'Asking AI to quiz you before a test', 'Using AI when the teacher says no', 'Hiding that you used AI'], c: 1 },
        { q: 'What should you NOT type into an AI tool?', a: ['A question about volcanoes', 'Your home address', 'A math problem', 'A topic idea'], c: 1 },
        { q: 'AI bias means…', a: ['AI is always fair', 'AI can repeat unfair patterns from its data', 'AI likes some colors', 'AI can\'t make pictures'], c: 1 }
      ],
      reflect: ['Write your own "AI rule" for students your age. When is it okay to use AI, and what should students always do when they use it?', 'Answers vary. Look for a clear condition (when the teacher allows) and actions (check answers, say how you used it, protect privacy).'],
      E: { pics: [['⌨️🤖 The question you type into AI is a…', ['prompt', 'password', 'filter'], 0], ['🤖❌ When AI makes up false facts, it is a…', ['hallucination', 'citation', 'quote'], 0]],
        bank: ['prompt', 'hallucination', 'bias', 'generative AI'], frames: [['AI that creates text and pictures is ___.', 'generative AI'], ['An unfair pattern in AI answers is ___.', 'bias'], ['A made-up AI fact is a ___.', 'hallucination'], ['I type a ___ to ask the AI a question.', 'prompt']] }
    }
  }
});
DCT.lesson({
  id: '5.4', title: 'Digital Citizenship Campaign', tagline: 'Capstone: plan, create and share a positive campaign that teaches others one digital citizenship skill',
  goal: 'Plan and create an original campaign (poster, short video script, slideshow or comic) that teaches younger students one digital citizenship skill, using everything from the course.',
  learn: [
    { h: 'Your mission', html: `<p>You have learned about footprints, balance, privacy, passwords, scams, kindness, upstanders, media literacy, copyright and AI. Now it's your turn to <b>teach others</b>.</p>
      <p>A <b>campaign</b> is a planned set of messages that tries to change how people think or act. You will create a campaign that teaches <b>younger students</b> (or your school) <b>one</b> digital citizenship skill.</p>` },
    { h: 'Plan it', html: `<ul><li><b>Topic:</b> pick one clear skill, like "Use a passphrase" or "Be an upstander."</li>
      <li><b>Audience:</b> who are you teaching? Younger kids need simple words and pictures.</li>
      <li><b>Message:</b> one short, catchy main idea, like a slogan: "Pause before you post."</li>
      <li><b>Format:</b> poster, short video script, slideshow, comic or announcement.</li>
      <li><b>Call to action:</b> one thing you want people to <b>do</b>.</li></ul>`,
      scene: { paper: 'Campaign plan\nTopic: Strong passwords\nAudience: 4th graders\nSlogan: "Long and strong!"\nFormat: Poster with a comic\nCall to action: Make a passphrase from 4 random words' } },
    { h: 'Create it responsibly', html: `<p>Use what you learned in this unit:</p>
      <ul><li>Use <b>your own</b> words and art, or public domain and Creative Commons images <b>with credit</b>.</li>
      <li>If AI is allowed, use it only to <b>brainstorm</b>, and say how you used it.</li>
      <li>Don't include real classmates' names, photos or private details. Use made-up examples.</li>
      <li>Check every fact with a reliable source.</li></ul>` },
    { h: 'Share and improve', html: `<p>Good creators get <b>feedback</b> and <b>revise</b>. Show your draft to a partner and ask:</p>
      <ul><li>Is the message clear in five seconds?</li>
      <li>Would my audience understand every word?</li>
      <li>Is the call to action easy to do?</li></ul>
      <p>Give feedback that is <b>kind, specific and helpful</b>: "I like the slogan. The small text is hard to read; could you make it bigger?"</p>`,
      tip: 'A campaign works best when it is short, positive and tells people what TO do, not just what not to do.' }
  ],
  vocab: [['campaign', 'a planned set of messages to change how people think or act', 'campaña'],
    ['audience', 'the people you want to reach', 'público'],
    ['slogan', 'a short, catchy phrase that is easy to remember', 'lema, eslogan'],
    ['call to action', 'the one thing you want your audience to do', 'llamado a la acción'],
    ['feedback', 'comments that help someone improve their work', 'comentarios, retroalimentación'],
    ['revise', 'to change and improve your work', 'revisar, mejorar']],
  frames: ['My campaign teaches ___ to ___.', 'My slogan is "___".', 'My call to action is ___.', 'One piece of feedback I got was ___, so I changed ___.'],
  recap: 'A campaign is a planned set of messages that tries to change how people think or act. Plan your topic, audience, slogan, format and call to action. Create it responsibly with your own work or credited Creative Commons images, honest AI use, made-up examples and checked facts. Get kind, specific feedback and revise before sharing.',
  challenges: [
    { t: 'order', q: 'Put the campaign steps in a good order.',
      items: ['Choose one digital citizenship skill to teach', 'Decide on your audience', 'Write a slogan and a call to action', 'Create a draft of your poster, video or slideshow', 'Get feedback and revise', 'Share your campaign'],
      why: 'Plan the topic and audience first, write the message, make a draft, improve it with feedback, then share it.' },
    { t: 'mc', q: 'Which is the best <b>slogan</b> for a campaign about thinking before posting?',
      a: ['"The internet is a big place with many websites and apps."', '"Pause before you post!"', '"Phones."', '"Do not do bad things on the internet ever or else."'], c: 1,
      why: 'A good slogan is short, catchy, positive and easy to remember.' },
    { t: 'mc', q: 'Your audience is 2nd graders. Which choice fits them best?',
      a: ['Long paragraphs with hard words', 'Simple words, big pictures and one clear idea', 'A 30-minute lecture', 'Tiny text with lots of statistics'], c: 1,
      why: 'Know your audience. Young kids need simple words, pictures and one clear message.' },
    { t: 'sort', q: 'Responsible or not responsible for your campaign? Sort each choice.', bins: ['Responsible', 'Not responsible'],
      items: [['Drawing your own pictures', 0], ['Using a Creative Commons image with credit', 0], ['Using a photo of a real classmate without asking', 1], ['Copying a famous cartoon character', 1], ['Using made-up names in examples', 0], ['Including a fact you never checked', 1]],
      why: 'Use original or credited work, made-up examples and checked facts. Classmates\' photos without permission, copied characters and unchecked facts are not responsible.' },
    { t: 'mc', q: 'What is a <b>call to action</b>?',
      a: ['A phone call', 'The one thing you want your audience to do', 'The title of your poster', 'A list of sources'], c: 1,
      why: 'A call to action tells people exactly what to do, like "Turn on 2-step login today."' },
    { t: 'multi', q: 'Which are examples of <b>kind, specific, helpful</b> feedback? Choose all that apply.',
      a: ['"I like your slogan! The small text is hard to read, could you make it bigger?"', '"It\'s bad."', '"Your comic is funny. Maybe add one more panel showing what to do instead."', '"The colors are great. I wasn\'t sure what the call to action was, could you make it stand out?"', '"Whatever, it\'s fine."'], c: [0, 2, 3],
      why: 'Helpful feedback says something positive, points to a specific part and suggests how to improve it.' },
    { t: 'spot', title: 'Check the campaign plan', q: 'Tap every part of this campaign plan that needs to be fixed.',
      lines: ['Topic: Be an upstander', 'Audience: 5th graders', 'Slogan: "Be the one who helps!"', 'Picture: a photo of our classmate Maria crying (from her profile)', 'Fact: "90% of bullying stops in 2 seconds if someone helps" (I think I heard this somewhere)', 'Call to action: Send a kind message to someone who is left out'],
      c: [3, 4], hint: 'Look for privacy problems and facts without a reliable source.',
      why: 'Using a real classmate\'s photo without permission is a privacy and kindness problem, and the fact has no reliable source. Use a drawing and a checked fact instead.' },
    { t: 'mc', q: 'Your teacher allows AI for brainstorming. How should you use it in your campaign?',
      a: ['Have AI make the whole campaign and say you made it', 'Use AI to brainstorm slogan ideas, choose and change one yourself, and note that you used AI', 'Don\'t tell anyone you used AI', 'Ask AI to make a fake photo of the principal'], c: 1,
      why: 'Using AI to brainstorm, then doing the creative work yourself and being honest about it, follows the rules from Lesson 5.3.' },
    { t: 'type', q: 'A short, catchy phrase that is easy to remember, like "Pause before you post!", is called a ___.', ans: ['slogan', 'slogans', 'motto', 'catchphrase'], ph: 'one word',
      hint: 'It starts with "s".', why: 'A strong slogan helps people remember your campaign\'s main idea.' },
    { t: 'sort', q: 'Match each campaign topic to the unit it comes from.', bins: ['Privacy and Safety', 'Kindness and Community', 'News and Media Literacy'],
      items: [['"Long and strong passwords"', 0], ['"Think before you click: spot the scam"', 0], ['"Be an upstander"', 1], ['"Pause before you send"', 1], ['"Check the source before you share"', 2], ['"Is it real? Spot the AI fake"', 2]],
      why: 'Passwords and scams are Unit 2, upstanders and tone are Unit 3, and checking sources and fakes are Unit 4.' },
    { t: 'mc', q: 'Why is it better for a campaign to tell people what <b>to do</b>, not just what not to do?',
      a: ['It makes the poster longer', 'People are more likely to act when they know a clear, positive step', 'Rules are always bad', 'It isn\'t better'], c: 1,
      why: '"Turn on 2-step login" is easier to follow than "Don\'t get hacked." A positive action gives people a clear next step.' },
    { t: 'mc', q: 'After sharing your campaign, how could you tell if it worked?',
      a: ['Count how many times you looked at it', 'Ask your audience a quick question before and after, or see if they can tell you the call to action', 'You can\'t ever know', 'Check if it has a nice font'], c: 1,
      why: 'A quick check like "What is a passphrase?" before and after shows whether your audience learned the skill.' }
  ],
  teacher: {
    overview: 'In this capstone, students plan, create, get feedback on and share an original campaign that teaches younger students or their school one digital citizenship skill. They choose a topic from the course, define an audience, write a slogan and call to action, and create responsibly with original or credited work, honest AI use, made-up examples and checked facts. Plan for 2 to 3 class periods.',
    objectives: ['Plan a campaign with a topic, audience, slogan, format and call to action.', 'Create original content responsibly, with credit and checked facts.', 'Give and use kind, specific, helpful feedback to revise.', 'Share the campaign and check whether it worked.'],
    skills: [['Plan', 'choose a topic, audience, slogan and call to action'], ['Create responsibly', 'use original or credited work, honest AI use and checked facts'], ['Feedback', 'give and use kind, specific, helpful feedback']],
    csta: ['2-IC-22', '2-IC-23', '2-IC-20'], cte: ['9.0', '2.0', '8.0'],
    wida: ['brainstorm topics in pairs or small groups using a picture menu of course topics', 'practice saying their slogan and call to action aloud before writing', 'give feedback using the frames "I like ___. Could you ___?"'],
    warmup: { title: 'Remember a message', scene: { note: 'Think of a safety slogan you remember.\nExamples: "Stop, drop and roll." "Click it or ticket."\nWhy do you remember it?' },
      prompt: 'Write one slogan you remember and why it sticks.', reveal: 'Good slogans are short, catchy, positive, and tell you what to do. Your campaign slogan should do the same.' },
    teach: [
      { kicker: 'Mission', title: 'Teach one skill', html: '<p>Create a <b>campaign</b> that teaches younger students or your school <b>one</b> digital citizenship skill.</p><p>Poster · video script · slideshow · comic · announcement</p>', note: 'Show the course map and let students pick a topic. Consider pairs or small groups.' },
      { kicker: 'Plan', title: 'Five parts', cards: [['Topic', 'One clear skill'], ['Audience', 'Who are you teaching?'], ['Slogan', 'Short and catchy'], ['Call to action', 'One thing to DO']], note: 'Students fill in the campaign plan (Part B of the classwork) before creating.' },
      { kicker: 'Create', title: 'Do it responsibly', cards: [['Original', 'Your own words and art'], ['Credit', 'CC images with attribution'], ['AI', 'Brainstorm only, if allowed, and say so'], ['Privacy', 'Made-up names, no classmates\' photos']], note: 'Connect to Lessons 5.1 to 5.3.' },
      { kicker: 'Improve', title: 'Feedback and revise', html: '<p><b>Kind · Specific · Helpful</b></p><p>"I like ___. Could you ___?"</p>', note: 'Run a gallery walk or partner swap. Students revise, then share with the audience if possible.' }
    ],
    guided: { title: 'Fix the slogan', items: [['"Passwords are a thing you should think about sometimes."', '"Long and strong!"'], ['"Don\'t be mean online or you will be in trouble."', '"Be kind, online and offline."'], ['"Some news is not real maybe."', '"Check before you share!"'], ['"Phones can be bad."', '"Unplug and recharge yourself!"']] },
    misconceptions: ['"A campaign has to be long." Short, clear and catchy works better.', '"Any picture from the internet is fine." Use your own or credited Creative Commons images.', '"Feedback means criticism." Good feedback is kind, specific and helps improve the work.'],
    career: 'Public service campaign creators, marketing designers, video producers and nonprofit communicators plan campaigns like this. School counselors and safety organizations run digital citizenship campaigns every year.',
    exit: { scene: { paper: 'Campaign plan\nTopic: ______________\nAudience: ______________\nSlogan: "______________"\nCall to action: ______________' },
      qs: ['Fill in your campaign plan.', 'What is one responsible choice you made while creating it?', 'What is one piece of feedback you got or will ask for?'], a: 'Answers vary. Look for one clear skill, a defined audience, a short slogan and an action. Responsible choices: original art, credited CC image, made-up names, checked facts, honest AI note.' },
    classwork: {
      A: { title: 'Choose your topic', skill: 'Plan', instr: 'For three possible topics, write a slogan and a call to action. Star the one you will use.', cols: ['Topic', 'Slogan', 'Call to action'],
        rows: [['Strong passwords', '"Long and strong!"', 'Make a passphrase from 4 random words'], ['Being an upstander', '"Be the one who helps!"', 'Send a kind message to someone who is left out'], ['Checking sources', '"Check before you share!"', 'Search for a second source before sharing news'],
          ['Screen time balance', '"Unplug and recharge!"', 'Charge your phone outside your bedroom at night'], ['Spotting scams', '"Stop. Think. Don\'t click."', 'Tell an adult before clicking a prize link']] },
      B: { title: 'Campaign plan', skill: 'Create responsibly', scene: { paper: 'Topic:\nAudience:\nSlogan:\nFormat:\nCall to action:\nImages (own or CC with credit):\nFacts and sources:\nAI use (if allowed):' },
        qs: [['Fill in your campaign plan with all eight parts.', 4, 'Answers vary. Look for one skill, a specific audience, a short slogan, a format, a clear action, original or credited images, at least one checked fact with its source, and an honest AI note (or "none").'], ['Explain how your campaign follows the rules from Unit 5 (copyright, credit and AI).', 3, 'For example: I drew my own pictures, credited one CC BY photo, checked my fact on a reliable website, and used AI only to brainstorm slogans, which I noted.']] },
      C: { title: 'Feedback', skill: 'Feedback', instr: 'Write kind, specific, helpful feedback for each draft.',
        items: [['A poster with a great slogan but text too small to read.', 'I like your slogan! The text is hard to read from far away. Could you make it bigger?'], ['A comic about scams that never shows what to do instead.', 'Your comic is funny. Could you add a panel that shows the right choice, like telling an adult?'], ['A slideshow with a fact that has no source.', 'Your slides look great. Where did the fact on slide 2 come from? Could you add the source?']] },
      D: [
        { q: 'A call to action is…', a: ['the title', 'the one thing you want your audience to do', 'a phone number', 'a picture'], c: 1 },
        { q: 'Which is the best slogan?', a: ['"Be kind, online and offline."', '"The internet has a lot of stuff on it."', '"Rules."', '"Don\'t do things."'], c: 0 },
        { q: 'Which image is responsible to use in your campaign?', a: ['A classmate\'s photo without asking', 'Your own drawing', 'A copied movie character', 'A random image with no source'], c: 1 },
        { q: 'Good feedback is…', a: ['mean and short', 'kind, specific and helpful', 'only about spelling', 'always "It\'s fine."'], c: 1 }
      ],
      reflect: ['Which lesson from this course do you think will matter most in your life? How did your campaign help you teach it to someone else?', 'Answers vary. Look for a specific lesson or skill and a connection to their campaign and audience.'],
      E: { pics: [['📣🎯 A planned set of messages to change what people do is a…', ['campaign', 'password', 'rumor'], 0], ['💬✏️ Comments that help you improve are…', ['feedback', 'clickbait', 'a filter'], 0]],
        bank: ['campaign', 'slogan', 'audience', 'call to action'], frames: [['The people I want to reach are my ___.', 'audience'], ['"Pause before you post!" is a ___.', 'slogan'], ['"Turn on 2-step login today" is a ___.', 'call to action'], ['My poster and video are part of my ___.', 'campaign']] }
    }
  }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
