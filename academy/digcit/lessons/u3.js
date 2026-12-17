// Digital Citizenship Classroom Edition · Unit 3: Kindness and Community. All writing is original CyberTeaches content, and every
// person, username, app, website and message below is made up. Same format as lessons/u1.js.
(function(DCT){
DCT.lesson({
  id: '3.1', title: 'What Is Cyberbullying?', tagline: 'Teasing, conflict and bullying, the forms cyberbullying takes, and how it feels',
  goal: 'Tell the difference between joking, a one-time conflict and cyberbullying, name common forms of cyberbullying, and explain how it affects people.',
  learn: [
    { h: 'Joking, conflict or bullying?', html: `<p>Not every mean moment online is bullying. It helps to know the difference.</p>
      <ul><li><b>Friendly joking:</b> everyone is laughing, including the person the joke is about, and it stops if someone asks.</li>
      <li><b>Conflict:</b> a disagreement or argument between people with about the same power. It can hurt, but both sides can speak up.</li>
      <li><b>Bullying:</b> hurting someone <b>on purpose</b>, <b>again and again</b>, when there is an <b>imbalance of power</b> (more people, more popular, or the person can't make it stop).</li></ul>`,
      tip: 'If you are not sure whether it is a joke, ask: "Is the other person laughing too? Would it stop if they asked?"' },
    { h: 'What makes it cyberbullying?', html: `<p><b>Cyberbullying</b> is bullying that happens with technology: texts, group chats, games, social media, comments and videos.</p>
      <p>It can feel worse than bullying in person because it can happen <b>24 hours a day</b>, reach a <b>big audience</b> fast, and stay online as <b>screenshots</b> even after it is deleted. Some people also feel braver being mean when they can't see the other person's face.</p>` },
    { h: 'Forms of cyberbullying', html: `<ul><li><b>Harassment:</b> sending mean or threatening messages over and over.</li>
      <li><b>Exclusion:</b> leaving someone out on purpose, like making a group chat about them or kicking them from a game team every time.</li>
      <li><b>Impersonation:</b> pretending to be someone else, like making a fake account in their name.</li>
      <li><b>Outing:</b> sharing someone's private messages, photos or secrets without permission.</li>
      <li><b>Spreading rumors:</b> posting lies or gossip to hurt someone's reputation.</li></ul>`,
      scene: { chat: [['jay_k', 'lol did u see what Pia wore today'], ['mira.b', 'she literally looks like a clown 🤡🤡'], ['jay_k', 'let\'s make a new chat without her and post pics'], ['dev_22', 'haha yes']] } },
    { h: 'How it feels', html: `<p>People who are cyberbullied can feel <b>sad, scared, alone, embarrassed or angry</b>. Some stop wanting to go to school or use their phone. It can affect sleep, grades and friendships.</p>
      <p>Remember: there is a real person behind every screen name. If it would be hurtful to say to someone's face, it is hurtful online too.</p>` }
  ],
  vocab: [['cyberbullying', 'using technology to hurt someone on purpose, again and again', 'ciberacoso'],
    ['conflict', 'a disagreement or argument between people', 'conflicto'],
    ['harassment', 'sending mean or threatening messages over and over', 'acoso'],
    ['exclusion', 'leaving someone out on purpose', 'exclusión'],
    ['impersonation', 'pretending to be another person', 'suplantación de identidad'],
    ['rumor', 'a story passed around that may not be true', 'rumor'],
    ['imbalance of power', 'when one side is stronger, bigger in number or more popular and the other can\'t make it stop', 'desequilibrio de poder']],
  frames: ['This is cyberbullying because ___.', 'This is a conflict, not bullying, because ___.', 'One form of cyberbullying is ___, which means ___.', 'Cyberbullying can make someone feel ___.'],
  recap: 'Cyberbullying is using technology to hurt someone on purpose, again and again, when there is an imbalance of power. It is different from friendly joking or a one-time conflict. Forms include harassment, exclusion, impersonation, outing and rumors. It can follow people everywhere and spread fast, and it really hurts.',
  challenges: [
    { t: 'sort', q: 'Joking, conflict or bullying? Sort each situation.', bins: ['Friendly joking', 'Conflict', 'Cyberbullying'],
      items: [['Two friends tease each other about their favorite team and both laugh', 0], ['Two classmates argue once in a chat about which movie is better', 1], ['A group posts mean comments on the same student\'s photos every day', 2], ['Someone makes a fake account using a classmate\'s name and photo', 2], ['Teammates disagree about a game plan and settle it later', 1], ['A friend sends a silly meme and the friend in it replies "haha 😂"', 0]],
      why: 'Joking is shared fun that stops if asked. Conflict is a disagreement between equals. Bullying is on purpose, repeated, and someone can\'t make it stop.' },
    { t: 'multi', q: 'Which three things are usually part of <b>bullying</b>? Choose all that apply.',
      a: ['It is on purpose', 'It happens again and again', 'Both people are laughing', 'There is an imbalance of power', 'It happens only once by accident'], c: [0, 1, 3],
      why: 'Bullying is on purpose, repeated, and involves an imbalance of power. A one-time accident or shared laughter is not bullying.' },
    { t: 'mc', q: 'Why can cyberbullying sometimes feel <b>worse</b> than bullying in person?',
      a: ['It only happens during school hours', 'It can follow you 24 hours a day and spread to many people fast', 'It is always a joke', 'Nobody can ever see it'], c: 1,
      why: 'Phones go everywhere, so cyberbullying can reach someone at home, at night, and in front of a big audience.' },
    { t: 'sort', q: 'Match each example to its form of cyberbullying.', bins: ['Impersonation', 'Exclusion', 'Outing'],
      items: [['Making a fake profile with a classmate\'s name', 0], ['Logging into someone\'s account and posting as them', 0], ['Making a group chat about a student and leaving them out', 1], ['Kicking the same player from every game lobby on purpose', 1], ['Sharing a friend\'s private message with the whole class', 2], ['Posting a secret someone told you in confidence', 2]],
      why: 'Impersonation is pretending to be someone. Exclusion is leaving someone out on purpose. Outing is sharing private things without permission.' },
    { t: 'spot', title: 'Read the group chat', q: 'Read the chat from the Learn page again. Tap every message that is part of the cyberbullying.',
      lines: ['jay_k: lol did u see what Pia wore today', 'mira.b: she literally looks like a clown 🤡🤡', 'tess: hey did anyone finish the math homework?', 'jay_k: let\'s make a new chat without her and post pics', 'dev_22: haha yes', 'tess: what time is practice?'],
      c: [0, 1, 3, 4], hint: 'Look for the messages about Pia, including the ones that agree.',
      why: 'Making fun of Pia, planning to exclude her and post pictures, and cheering it on ("haha yes") are all part of it. Tess\'s homework and practice messages are not.' },
    { t: 'mc', scene: { post: { user: '@real_sami_t', pic: '🙂 (a photo of Sami copied from his profile)', text: 'I\'m so dumb I failed every test lol', likes: 31, comments: [['@k_lee', 'wait is this really Sami??']] } },
      q: 'Sami did not make this account. Someone copied his photo and wrote this post. What form of cyberbullying is this?',
      a: ['Exclusion', 'A conflict', 'Impersonation', 'Friendly joking'], c: 2,
      why: 'Making an account that pretends to be Sami is impersonation. It can damage his reputation because people think he wrote it.' },
    { t: 'mc', q: 'Ana and Ben argue once in a game chat about who should be team captain. The next day they work it out. What is this?',
      a: ['Cyberbullying', 'A conflict', 'Impersonation', 'Outing'], c: 1,
      why: 'It happened once, between equals, and they solved it. That is a conflict. Conflicts still deserve kindness, but they are not bullying.' },
    { t: 'multi', q: 'Which of these are common <b>feelings</b> for someone who is being cyberbullied? Choose all that apply.',
      a: ['Lonely', 'Scared', 'Embarrassed', 'Proud of the attention', 'Sad'], c: [0, 1, 2, 4],
      why: 'Cyberbullying can make people feel lonely, scared, embarrassed and sad. It is not attention anyone wants.' },
    { t: 'type', q: 'Leaving someone out on purpose, like making a group chat without them to talk about them, is called ___.', ans: ['exclusion', 'excluding', 'excluding them'], ph: 'one word',
      hint: 'It starts with "ex" and means keeping someone out.', why: 'Exclusion is a form of cyberbullying when it is on purpose and repeated.' },
    { t: 'mc', q: 'Someone says, "It\'s not bullying, I was just joking!" What is the best way to check?',
      a: ['If you typed "lol", it is always a joke', 'Ask: is the other person laughing too, and would it stop if they asked?', 'Jokes online never hurt anyone', 'Count how many likes it got'], c: 1,
      why: 'A joke is only a joke if everyone is in on it. If the person is hurt or can\'t make it stop, it isn\'t a joke anymore.' },
    { t: 'mc', q: 'A rumor that a student cheated is posted, then deleted an hour later. Why can it still cause harm?',
      a: ['Deleted posts come back every day', 'People may have taken screenshots and shared it, and many already believed it', 'Rumors are always true', 'It can\'t cause harm once it is deleted'], c: 1,
      why: 'Screenshots and shares can keep a rumor alive long after the post is gone, and the damage to reputation can stay.' },
    { t: 'order', q: 'Put these in order from <b>least</b> serious to <b>most</b> serious.',
      items: ['Two friends laugh together at an inside joke', 'Two classmates have one argument about a game', 'A student gets a few mean comments one day', 'A group sends a student mean messages every day for weeks'],
      why: 'Shared jokes are fine, a single argument is a conflict, and mean comments that keep coming every day from a group are bullying.' }
  ],
  teacher: {
    overview: 'Students learn to tell friendly joking, a one-time conflict and cyberbullying apart using three markers: on purpose, repeated, and an imbalance of power. They identify forms of cyberbullying (harassment, exclusion, impersonation, outing and rumors), explore why online bullying can feel worse than in person, and build empathy for how it feels.',
    objectives: ['Define cyberbullying and its three markers.', 'Tell the difference between joking, conflict and cyberbullying.', 'Name and give examples of five forms of cyberbullying.', 'Describe how cyberbullying can affect a person.'],
    skills: [['Recognize bullying', 'tell joking, conflict and cyberbullying apart'], ['Name the forms', 'identify harassment, exclusion, impersonation, outing and rumors'], ['Empathy', 'describe how cyberbullying affects real people']],
    csta: ['2-IC-22', '2-IC-21'], cte: ['8.0', '2.0', '9.0'],
    wida: ['sort example cards into joking, conflict and bullying with a partner, using "This is ___ because ___"', 'match form names to picture cards and say each word aloud', 'write two sentences about how cyberbullying can feel using the sentence frames'],
    warmup: { title: 'Three messages', scene: { note: 'A. "Nice goal today!! 😄" (from a friend)\nB. "I think your idea is wrong, here is why…" (once, in a class chat)\nC. "Nobody likes you. Quit the team." (the 5th message this week)' },
      prompt: 'Which message is friendly, which is a disagreement, and which could be bullying? Why?', reveal: 'A is friendly. B is a disagreement (conflict). C could be bullying: it is mean, on purpose and keeps happening.' },
    teach: [
      { kicker: 'Big idea', title: 'Joking, conflict or bullying?', cards: [['Joking', 'Everyone laughs, it stops if asked'], ['Conflict', 'A disagreement between equals'], ['Bullying', 'On purpose, again and again'], ['Power', 'One side can\'t make it stop']], note: 'Write the three bullying markers on the board: on purpose, repeated, imbalance of power.' },
      { kicker: 'Online', title: 'Why cyberbullying is different', cards: [['24/7', 'It follows you home'], ['Audience', 'Many people can see it fast'], ['Screenshots', 'It can stay after it is deleted'], ['Distance', 'Some feel braver behind a screen']], note: 'Ask: which one of these do you think makes it hurt the most?' },
      { kicker: 'Forms', title: 'Five forms', html: '<p><b>Harassment</b> · <b>Exclusion</b> · <b>Impersonation</b> · <b>Outing</b> · <b>Rumors</b></p><p>Each one is about hurting someone on purpose.</p>', note: 'Give one quick made-up example for each and have students name the form.' },
      { kicker: 'Empathy', title: 'A real person', html: '<p>Behind every screen name is a real person with real feelings.</p><p>If you wouldn\'t say it to their face, don\'t say it online.</p>', note: 'Keep this discussion general. Remind students not to name real classmates. Share how to reach the counselor.' }
    ],
    guided: { title: 'Name the form', items: [['A fake account with a classmate\'s photo', 'Impersonation'], ['Sharing a friend\'s secret with the class', 'Outing'], ['Ten threatening texts in one night', 'Harassment'], ['A group chat made to talk about one student', 'Exclusion']] },
    misconceptions: ['"It\'s just a joke." It is only a joke if the other person thinks so too and it stops when asked.', '"Every argument is bullying." A one-time disagreement between equals is a conflict, not bullying.', '"If I didn\'t start it, I\'m not part of it." Liking, sharing or laughing along adds to the harm.'],
    career: 'School counselors, social workers and online safety (trust and safety) teams help prevent and respond to cyberbullying. Trust and safety workers at app companies review reports and write the rules for what is allowed.',
    exit: { scene: { chat: [['user_a', 'ur so annoying, nobody wants u here'], ['user_a', 'just leave already'], ['user_a', 'why are u still here??']] },
      qs: ['Is this joking, conflict or cyberbullying?', 'Which marker of bullying can you see?', 'How might the person reading these feel?'], a: 'Cyberbullying (harassment) · it is on purpose and repeated · for example hurt, lonely or scared.' },
    classwork: {
      A: { title: 'Joking, conflict or bullying?', skill: 'Recognize bullying', instr: 'Read each situation. Write joking, conflict or bullying, and explain why.', cols: ['Situation', 'Joking / Conflict / Bullying', 'Why'],
        rows: [['Two friends tease each other about their shoes and both laugh', 'Joking', 'Both are laughing and it would stop if asked'], ['A student gets "you\'re ugly" messages every day from a group', 'Bullying', 'On purpose, repeated, a group against one'], ['Two players argue once about the rules', 'Conflict', 'One disagreement between equals'],
          ['Someone keeps posting a student\'s old embarrassing photo after being asked to stop', 'Bullying', 'Repeated and the student can\'t make it stop'], ['Classmates disagree about a project idea in a shared doc', 'Conflict', 'A disagreement they can work out']] },
      B: { title: 'Read the chat', skill: 'Name the forms', scene: { chat: [['@noah_x', 'I made a new account called "Real_Lily_W" lol'], ['@noah_x', 'gonna post her diary pics from the sleepover'], ['@kat.r', 'omg do it 😂'], ['@zane', 'guys that\'s not cool']] },
        qs: [['Name two forms of cyberbullying in this chat and point to the messages.', 3, 'Impersonation: the fake "Real_Lily_W" account. Outing: posting Lily\'s private diary pictures without permission.'], ['Who in the chat is helping the bullying, and who is not? Explain.', 2, 'Kat is helping by cheering it on. Zane is not: he speaks up that it isn\'t cool.']] },
      C: { title: 'How would it feel?', skill: 'Empathy', instr: 'Write how the person might feel and one way it could affect their life.',
        items: [['Someone spreads a false rumor that Maya stole from a store.', 'Embarrassed and angry. People might not trust her, and she might not want to go to school.'], ['Luis is kicked from every game lobby by the same group.', 'Lonely and left out. He might stop playing a game he loves.'], ['A fake account posts mean things using Ava\'s name.', 'Scared and upset. People might think she wrote it, which hurts her reputation and friendships.']] },
      D: [
        { q: 'Which of these is part of bullying?', a: ['It happens only once', 'It is repeated, on purpose', 'Both people are laughing', 'It is an accident'], c: 1 },
        { q: 'Making a fake account in someone else\'s name is called…', a: ['exclusion', 'impersonation', 'a conflict', 'joking'], c: 1 },
        { q: 'Why can cyberbullying be hard to escape?', a: ['It only happens at school', 'It can follow you 24 hours a day on your devices', 'It always gets deleted', 'Only one person can see it'], c: 1 },
        { q: 'Two classmates argue once about a game and then make up. This is…', a: ['cyberbullying', 'a conflict', 'outing', 'harassment'], c: 1 }
      ],
      reflect: ['Why do you think some people say things online that they would never say in person? What could help them stop?', 'Answers vary. Look for an idea like distance from the screen or audience, and a strategy like "Would I say this to their face?"'],
      E: { pics: [['📱😢 Mean messages sent on purpose, again and again, are…', ['cyberbullying', 'a hobby', 'a password'], 0], ['🚪🙅 Leaving someone out on purpose is…', ['exclusion', 'impersonation', 'joking'], 0]],
        bank: ['cyberbullying', 'conflict', 'rumor', 'impersonation'], frames: [['A one-time argument between equals is a ___.', 'conflict'], ['A story passed around that may not be true is a ___.', 'rumor'], ['Pretending to be someone else online is ___.', 'impersonation'], ['Hurting someone online on purpose, again and again, is ___.', 'cyberbullying']] }
    }
  }
});
DCT.lesson({
  id: '3.2', title: 'Be an Upstander', tagline: 'Bystanders and upstanders, safe ways to help, and supporting the target',
  goal: 'Explain the difference between a bystander and an upstander, choose safe ways to help when someone is cyberbullied, and write a supportive message.',
  learn: [
    { h: 'Bystander or upstander?', html: `<p>When cyberbullying happens, most people are not the bully or the target. They are watching.</p>
      <ul><li>A <b>bystander</b> sees it and does nothing, or joins in by liking, sharing or laughing.</li>
      <li>An <b>upstander</b> sees it and does something to help, in a safe way.</li></ul>
      <p>Bullying often stops faster when someone steps in. Bullies usually want an <b>audience</b>. Upstanders take the audience away.</p>` },
    { h: 'Safe ways to help', html: `<p>You don't have to be brave in front of everyone. There are many ways to help:</p>
      <ul><li><b>Don't join in:</b> don't like, share, forward or laugh.</li>
      <li><b>Reach out privately</b> to the person being hurt: "That wasn't okay. Are you alright?"</li>
      <li><b>Say something</b> if it feels safe: "Not cool. Let's stop."</li>
      <li><b>Change the subject</b> or leave the chat.</li>
      <li><b>Report</b> it on the app and <b>tell a trusted adult</b>.</li></ul>`,
      tip: 'Your safety comes first. If speaking up in public feels unsafe, a private message to the target and telling an adult still help a lot.' },
    { h: 'Why people stay quiet', html: `<p>People don't help for many reasons: "It's not my business," "Someone else will do it," "I'll be the next target," or "Maybe it's just a joke."</p>
      <p>When everyone thinks someone else will act, often <b>nobody</b> does. You can be the one who does.</p>`,
      scene: { chat: [['ryn', 'Omar\'s drawing is so ugly lmao'], ['bee_t', '😂😂'], ['ryn', 'he should quit art club'], ['You', '…', 1]] } },
    { h: 'Words that help', html: `<p>A kind message can make a huge difference to someone who feels alone. Good support messages are <b>kind</b>, <b>specific</b> and <b>private</b> if needed.</p>
      <p><i>"Hey, I saw those comments. That wasn't fair. I really like your art. Want to sit together at lunch?"</i></p>` }
  ],
  vocab: [['bystander', 'someone who sees something wrong happen and does nothing', 'espectador'],
    ['upstander', 'someone who sees something wrong and safely helps', 'persona que defiende o ayuda'],
    ['target', 'the person who is being bullied', 'víctima, la persona afectada'],
    ['support', 'to help and encourage someone', 'apoyar'],
    ['audience', 'the people who are watching', 'público, audiencia'],
    ['speak up', 'to say something when something is wrong', 'alzar la voz']],
  frames: ['A bystander ___, but an upstander ___.', 'One safe way I could help is ___.', 'I could send a private message that says ___.', 'People sometimes stay quiet because ___.'],
  recap: 'A bystander watches or joins in. An upstander helps in a safe way: not joining in, reaching out privately, speaking up, changing the subject, reporting and telling a trusted adult. Bullies want an audience, so upstanders take it away. Your safety comes first, and even small actions help.',
  challenges: [
    { t: 'sort', q: 'Bystander or upstander? Sort each action.', bins: ['Bystander', 'Upstander'],
      items: [['Liking a mean comment', 0], ['Sending the target a kind private message', 1], ['Forwarding an embarrassing photo', 0], ['Reporting the post on the app', 1], ['Scrolling past and saying nothing', 0], ['Telling a teacher what happened', 1]],
      why: 'Liking, forwarding or ignoring helps the bullying continue. Kind messages, reporting and telling an adult are upstander actions.' },
    { t: 'mc', scene: { chat: [['ryn', 'Omar\'s drawing is so ugly lmao'], ['bee_t', '😂😂'], ['ryn', 'he should quit art club']] },
      q: 'You are in this group chat. Which reply is the best <b>upstander</b> choice?',
      a: ['"😂"', '"Lol true"', '"Not cool. His art is actually good. Let\'s drop it."', 'Screenshot it and send it to more people'], c: 2,
      why: 'Calmly saying it isn\'t okay and changing the direction helps. Laughing, agreeing or spreading it adds to the harm.' },
    { t: 'mc', q: 'Why does bullying often stop faster when someone steps in?',
      a: ['Bullies usually want an audience, and upstanders take it away', 'Because apps delete bullying automatically', 'Because the target asks for it', 'It doesn\'t make a difference'], c: 0,
      why: 'Many bullies want attention and laughs. When people refuse to play along, it is less fun to keep going.' },
    { t: 'multi', q: 'Speaking up in the chat feels unsafe for Kim. Which actions could she still take? Choose all that apply.',
      a: ['Send the target a private, kind message', 'Report the posts on the app', 'Tell a trusted adult', 'Join in so she doesn\'t become a target', 'Leave the group chat'], c: [0, 1, 2, 4],
      why: 'There are many safe ways to help that don\'t need public courage. Joining in is never a safe or kind choice.' },
    { t: 'order', q: 'Put these steps in a sensible order for helping a friend who is being cyberbullied in a group chat.',
      items: ['Don\'t like, share or laugh at the mean messages', 'Send your friend a private, kind message', 'Take a screenshot to save what happened', 'Report the messages on the app', 'Tell a trusted adult'],
      why: 'First don\'t add to it, then support your friend, save evidence, report it, and get an adult involved.' },
    { t: 'mc', q: 'In a big group chat, everyone sees a student being made fun of, but nobody helps. Each person thinks, "Someone else will do something." What is the problem?',
      a: ['There is no problem', 'When everyone waits for someone else, nobody acts', 'Big chats can\'t have bullying', 'The target should handle it alone'], c: 1,
      why: 'In a crowd, people often wait for others. Being the one who acts, even in a small way, can change things.' },
    { t: 'spot', title: 'Find the supportive message', q: 'Tap every message that <b>supports</b> the target, Omar.',
      lines: ['"Omar, I saw what they said. You didn\'t deserve that."', '"lol he should quit"', '"Your dragon drawing was the best one in art club."', '"Whatever, it\'s just a joke"', '"Want to work on art together after school?"', '"Screenshot this, it\'s hilarious"'],
      c: [0, 2, 4], hint: 'Look for kind, specific words that make Omar feel less alone.',
      why: 'Kind words, specific praise and an invite to hang out support Omar. The other messages add to the harm or brush it off.' },
    { t: 'mc', q: 'Which private message to the target is the most helpful?',
      a: ['"Just ignore it."', '"Hey, those comments were not okay. I\'m here if you want to talk, and I can help you tell a teacher."', '"Why did you post that drawing anyway?"', '"Don\'t tell anyone I messaged you."'], c: 1,
      why: 'It names the problem, shows support and offers help. Blaming the target or brushing it off doesn\'t help.' },
    { t: 'type', q: 'Someone who sees bullying and safely helps is called an ___.', ans: ['upstander', 'up stander', 'up-stander'], ph: 'one word',
      hint: 'It is the opposite of a bystander.', why: 'Upstanders help by not joining in, supporting the target, reporting and telling a trusted adult.' },
    { t: 'mc', q: 'Your friend is the one posting mean comments about a classmate. What could you do?',
      a: ['Like the comments so your friend isn\'t mad', 'Privately tell your friend it isn\'t okay and ask them to stop', 'Post more comments', 'Nothing, friends can\'t be bullies'], c: 1,
      why: 'Friends listen to friends. A private, honest message can stop bullying without embarrassing anyone.' },
    { t: 'sort', q: 'Helpful or not helpful for the target? Sort each response.', bins: ['Helpful', 'Not helpful'],
      items: [['"I believe you, let\'s tell the counselor together."', 0], ['"You\'re too sensitive."', 1], ['"Sit with us at lunch tomorrow!"', 0], ['"Just fight back and be meaner."', 1], ['"That\'s not your fault."', 0]],
      why: 'Believing, including and reassuring the target helps. Blaming them or telling them to be mean back makes it worse.' },
    { t: 'mc', q: 'What should come <b>first</b> when you decide how to be an upstander?',
      a: ['Getting the most likes', 'Your own safety', 'Winning the argument', 'Finding out who started it'], c: 1,
      why: 'Your safety comes first. If public action feels risky, choose private ways to help and tell a trusted adult.' }
  ],
  teacher: {
    overview: 'Students learn the difference between bystanders and upstanders, why bullying often stops when someone steps in, and why people stay quiet in groups. They practice many safe ways to help, from not joining in and private support messages to reporting and telling a trusted adult, and they write a kind, specific support message.',
    objectives: ['Explain the difference between a bystander and an upstander.', 'List safe ways to help when someone is cyberbullied.', 'Explain why people stay quiet in a group and how to overcome it.', 'Write a kind, specific support message to a target.'],
    skills: [['Upstander actions', 'choose safe ways to help when someone is cyberbullied'], ['Support', 'write kind, specific messages that help a target'], ['Safety first', 'pick private options when public action feels unsafe']],
    csta: ['2-IC-22', '2-IC-21'], cte: ['9.0', '2.0', '8.0'],
    wida: ['sort action cards into bystander and upstander with a partner and explain each choice orally', 'role-play a short support conversation using the sentence frames', 'write a private support message using "I saw ___. You ___. I can ___."'],
    warmup: { title: 'What would you do?', scene: { note: 'You see a mean comment under a classmate\'s video.\nIt already has 12 likes.\nWhat are three things you could do?' },
      prompt: 'List three different things you could do. Star the one that feels safest for you.', reveal: 'Answers vary: don\'t like it, report it, message the classmate privately, tell an adult, post a kind comment. Every one of these helps.' },
    teach: [
      { kicker: 'Big idea', title: 'Bystander or upstander?', cards: [['Bystander', 'Watches, scrolls past or joins in'], ['Upstander', 'Does something to help'], ['Audience', 'Bullies want people watching'], ['Change', 'Upstanders take the audience away']], note: 'Ask: in most bullying, who are there more of, bullies or bystanders?' },
      { kicker: 'Toolkit', title: 'Safe ways to help', cards: [['Don\'t join in', 'No likes, shares or laughs'], ['Reach out', 'A kind private message'], ['Speak up', '"Not cool, let\'s stop"'], ['Report and tell', 'Use the app and a trusted adult']], note: 'Stress that private actions count. Nobody has to be a public hero.' },
      { kicker: 'Groups', title: 'Why people stay quiet', html: '<p>"Someone else will do it." "I\'ll be next." "Maybe it\'s a joke."</p><p>When everyone waits, <b>nobody</b> acts. Be the one who does.</p>', note: 'This is sometimes called the bystander effect. Ask students for times they saw it.' },
      { kicker: 'Words', title: 'Kind, specific, private', html: '<p><i>"Hey, I saw those comments. That wasn\'t fair. I really like your art. Want to sit together at lunch?"</i></p>', note: 'Point out each part: names what happened, takes their side, specific praise, an invitation.' }
    ],
    guided: { title: 'Upstander or bystander?', items: [['Sharing the mean meme "because it\'s funny"', 'Bystander (joins in)'], ['Messaging the target "Are you okay?"', 'Upstander'], ['Reporting the account', 'Upstander'], ['Watching and saying nothing', 'Bystander']] },
    misconceptions: ['"If I don\'t say anything, I\'m not involved." Watching gives bullies an audience; liking or sharing adds harm.', '"Being an upstander means fighting back." Upstanders stay calm and safe; being mean back makes things worse.', '"It only counts if I speak up in public." Private support and telling an adult are just as important.'],
    career: 'Community managers and online moderators keep game and social communities safe and welcoming. They write community rules, review reports and help players who are being harassed.',
    exit: { scene: { post: { user: '@art_by_omar', pic: '🐉 (a dragon drawing)', text: 'My first digital drawing!', likes: 8, comments: [['@ryn', 'my little brother draws better 💀'], ['@bee_t', '😂']] } },
      qs: ['Name one thing a bystander might do here.', 'Name two things an upstander could do.', 'Write a kind comment or private message to Omar.'], a: 'Like the mean comment or scroll past · don\'t like it, report the comment, message Omar privately, tell an adult · for example "This is awesome, I love the colors on the wings!"' },
    classwork: {
      A: { title: 'Bystander or upstander?', skill: 'Upstander actions', instr: 'Write bystander or upstander for each action, then explain.', cols: ['Action', 'Bystander / Upstander', 'Why'],
        rows: [['Forwarding a rumor to a friend', 'Bystander', 'It spreads the rumor further'], ['Reporting a fake account', 'Upstander', 'It helps get the account removed'], ['Sending "Are you okay?" privately', 'Upstander', 'It shows support so the target feels less alone'],
          ['Laughing at a mean post', 'Bystander', 'It gives the bully an audience'], ['Telling the school counselor', 'Upstander', 'An adult can help stop it']] },
      B: { title: 'Help Omar', skill: 'Support', scene: { chat: [['ryn', 'Omar\'s drawing is so ugly lmao'], ['bee_t', '😂😂'], ['ryn', 'he should quit art club']] },
        qs: [['Write a reply you could post in this chat as an upstander.', 2, 'For example: "Not cool. His dragon was really good. Let\'s talk about something else."'], ['Write a private message you could send to Omar.', 3, 'For example: "Hey Omar, I saw what they said. It\'s not true, your art is great. Want to sit together at lunch? I can go with you to talk to Ms. Diaz if you want."']] },
      C: { title: 'Safe choices', skill: 'Safety first', instr: 'For each situation, write a safe way to help.',
        items: [['The bully is an older student and you feel scared to speak up in public.', 'Message the target privately, report the posts and tell a trusted adult.'], ['Your best friend is the one posting mean memes.', 'Privately tell your friend it isn\'t okay and ask them to take it down.'], ['A whole group chat is laughing at one person.', 'Don\'t laugh along, change the subject or leave the chat, and support the person privately.']] },
      D: [
        { q: 'A bystander is someone who…', a: ['safely helps', 'sees bullying and does nothing or joins in', 'is the target', 'is a teacher'], c: 1 },
        { q: 'Which is an upstander action?', a: ['Liking a mean comment', 'Reporting the post and telling a trusted adult', 'Forwarding the post', 'Laughing along'], c: 1 },
        { q: 'Why does bullying often stop when people step in?', a: ['Bullies usually want an audience', 'The app shuts down', 'It never stops', 'The target leaves the internet'], c: 0 },
        { q: 'What should come first when deciding how to help?', a: ['Getting likes', 'Your own safety', 'Being the funniest', 'Finding the bully\'s address'], c: 1 }
      ],
      reflect: ['Think about a time you or someone you know was an upstander, online or in person. What did they do? What made it hard or easy?', 'Answers vary. Look for a specific action and a reason it was hard or easy (fear of being next, support from friends).'],
      E: { pics: [['🙋 Someone who sees bullying and helps is an…', ['upstander', 'bystander', 'audience'], 0], ['👀 People who are watching are the…', ['audience', 'target', 'password'], 0]],
        bank: ['bystander', 'upstander', 'target', 'support'], frames: [['The person who is being bullied is the ___.', 'target'], ['Someone who watches and does nothing is a ___.', 'bystander'], ['Someone who safely helps is an ___.', 'upstander'], ['A kind message can ___ someone who feels alone.', 'support']] }
    }
  }
});
DCT.lesson({
  id: '3.3', title: 'Group Chats and Tone', tagline: 'How text loses tone, emojis and caps, pausing before you send, and group chat manners',
  goal: 'Explain why messages can be misunderstood, rewrite messages so they are clear and kind, and use good group chat habits.',
  learn: [
    { h: 'Text loses tone', html: `<p><b>Tone</b> is the feeling behind words. In person, people hear your voice and see your face. In a text, they only see the words, so it is easy to <b>misunderstand</b>.</p>
      <p>"Fine." could mean "Great!" or "I'm really upset." "Nice job" could be kind or <b>sarcastic</b>. The reader fills in the tone, often with whatever mood they are in.</p>`,
      scene: { chat: [['Leah', 'I can\'t come to the movie Saturday, sorry'], ['Mia', 'k'], ['Leah', 'are you mad at me??']] } },
    { h: 'Caps, emojis and punctuation', html: `<ul><li><b>ALL CAPS</b> often reads like shouting.</li>
      <li>A period at the end of a short reply ("Okay.") can seem cold or annoyed to some people.</li>
      <li><b>Emojis</b> can show tone 😊, but some emojis mean different things to different people. 💀 might mean "that's so funny" to one friend and seem rude to another.</li>
      <li>Lots of "?????" or "!!!!!" can feel like pressure.</li></ul>` },
    { h: 'Pause before you send', html: `<p>When you are upset, take a breath before you hit send. Ask yourself:</p>
      <ul><li>How would this sound if I read it out loud to the person's face?</li>
      <li>Could it be read the wrong way?</li>
      <li>Would I be okay if everyone in the chat, or a teacher, saw it?</li></ul>
      <p>If the talk is getting heated, <b>move it to a call or in person</b>, or wait until you feel calm.</p>`,
      tip: 'You can\'t un-send a screenshot. Pausing for one minute can save a friendship.' },
    { h: 'Group chat manners', html: `<ul><li>Remember <b>everyone</b> in the chat sees your message, and anyone can screenshot it.</li>
      <li>Don't talk about someone who isn't in the chat in ways you wouldn't say to them.</li>
      <li>Don't add people without asking, and don't remove someone just to leave them out.</li>
      <li>Keep private things private: settle a disagreement with one person one-on-one.</li>
      <li>Don't flood the chat late at night. People have notifications on.</li></ul>` }
  ],
  vocab: [['tone', 'the feeling behind words, like friendly, angry or joking', 'tono'],
    ['misunderstand', 'to understand something the wrong way', 'malentender'],
    ['sarcasm', 'saying the opposite of what you mean, often to tease or be mean', 'sarcasmo'],
    ['group chat', 'a message conversation with three or more people', 'chat grupal'],
    ['emoji', 'a small picture used in messages to show a feeling or idea', 'emoji'],
    ['pause', 'to stop for a moment before acting', 'pausar']],
  frames: ['This message could be misunderstood because ___.', 'A clearer, kinder way to say it is ___.', 'Before I send a message when I am upset, I ___.', 'In a group chat, I should remember that ___.'],
  recap: 'Text loses the tone of voice and face, so messages are easy to misunderstand. ALL CAPS, short replies with periods, sarcasm and some emojis can be read the wrong way. Pause before sending when you are upset, move heated talks to a call or in person, and remember that everyone in a group chat sees your message.',
  challenges: [
    { t: 'mc', scene: { chat: [['Leah', 'I can\'t come to the movie Saturday, sorry'], ['Mia', 'k'], ['Leah', 'are you mad at me??']] },
      q: 'Why did Leah think Mia was mad?',
      a: ['Mia used too many emojis', 'Text has no tone of voice, so the short "k" could be read as annoyed', 'Mia wrote in all caps', 'Leah forgot to read the message'], c: 1,
      why: 'Mia may have meant "okay, no problem," but a one-letter reply with no tone can seem cold. A few more words would make it clear.' },
    { t: 'mc', q: 'A message in ALL CAPS, like "WHERE ARE YOU", usually reads like…',
      a: ['whispering', 'shouting', 'a question from a teacher', 'a joke'], c: 1,
      why: 'Capital letters often feel like yelling, even if the sender was just excited or in a hurry.' },
    { t: 'sort', q: 'Clear and kind, or could be misunderstood? Sort each message.', bins: ['Clear and kind', 'Could be misunderstood'],
      items: [['"No worries! Maybe next time 😊"', 0], ['"Fine."', 1], ['"Wow. Great job. 🙄"', 1], ['"Thanks for helping with the project, it looks great!"', 0], ['"WHY DIDN\'T YOU ANSWER"', 1], ['"Can we talk later? I\'m a little upset about earlier."', 0]],
      why: 'Clear, kind messages say what you mean. Short replies, sarcasm with an eye-roll and caps can sound angry even if they weren\'t meant to.' },
    { t: 'mc', q: 'Which rewrite of "nice job 🙄" is the clearest and kindest?',
      a: ['"nice job."', '"NICE JOB"', '"Nice job on the poster! The colors look great."', '"nice job I guess"'], c: 2,
      why: 'Being specific and adding a positive detail removes the sarcastic feeling that the eye-roll emoji added.' },
    { t: 'order', q: 'You just read a message that made you angry. Put these steps in a good order.',
      items: ['Stop and take a deep breath', 'Re-read the message: could it mean something else?', 'Ask yourself how your reply would sound out loud', 'If it is still heated, ask to talk by call or in person', 'Reply calmly, or wait until later'],
      why: 'Pausing, checking for another meaning and thinking about how you sound stops a small misunderstanding from becoming a big fight.' },
    { t: 'multi', q: 'Which are good group chat manners? Choose all that apply.',
      a: ['Ask before adding someone new to the chat', 'Settle a disagreement with one person privately', 'Talk about someone who isn\'t in the chat', 'Remember anyone can screenshot your message', 'Remove someone just to leave them out'], c: [0, 1, 3],
      why: 'Asking first, settling things one-on-one and remembering screenshots are good habits. Gossiping and leaving people out on purpose hurt others.' },
    { t: 'mc', q: 'Two people in a class group chat start arguing. What is the best next step?',
      a: ['Keep arguing so everyone can pick a side', 'Move it to a private chat, call or talk in person', 'Screenshot it and share it', 'Add more people'], c: 1,
      why: 'Arguments in front of a group get worse because people take sides and screenshot. Talking one-on-one helps solve it.' },
    { t: 'spot', title: 'Find the tone problems', q: 'Tap every message in this team group chat that could easily be read as rude or angry.',
      lines: ['Coach Reyes: Practice moved to 4pm tomorrow', 'Jonah: WHY', 'Ava: ok thanks coach!', 'Kai: wow great planning as usual 🙄', 'Lu: I can bring water bottles 💧', 'Nico: whatever.'],
      c: [1, 3, 5], hint: 'Look for caps, eye-rolls, sarcasm and one-word replies with periods.',
      why: '"WHY" reads like shouting, Kai\'s message is sarcastic, and "whatever." sounds annoyed. The coach, Ava and Lu are clear and friendly.' },
    { t: 'mc', q: 'Some emojis mean different things to different people. What should you do if a friend seems hurt by an emoji you sent?',
      a: ['Tell them they\'re wrong', 'Explain what you meant and say sorry for the mix-up', 'Send the same emoji again', 'Leave the chat'], c: 1,
      why: 'Clearing up what you meant and apologizing for the confusion fixes most tone mix-ups quickly.' },
    { t: 'type', q: 'The feeling behind words, like friendly, angry or joking, is called ___.', ans: ['tone'], ph: 'one word',
      hint: 'It rhymes with "phone".', why: 'Text messages lose tone of voice, so you have to choose your words carefully.' },
    { t: 'mc', q: 'It is 11:30 at night. You want to post 20 memes in the class group chat. What is the considerate choice?',
      a: ['Post them all now', 'Wait until a better time, because people may have notifications on', 'Post them in ALL CAPS', 'Add more people first'], c: 1,
      why: 'Late night messages can wake people up. Being considerate is part of good group chat manners.' },
    { t: 'mc', q: 'Before you send a message about someone in a group chat, which question is the best check?',
      a: ['Will this get the most reactions?', 'Would I be okay if that person, or a teacher, read this?', 'Is it shorter than ten words?', 'Did I use an emoji?'], c: 1,
      why: 'Anyone can screenshot a group chat. If you wouldn\'t want the person or a teacher to see it, don\'t send it.' }
  ],
  teacher: {
    overview: 'Students explore why text messages lose tone and how that leads to misunderstandings. They examine how caps, punctuation, sarcasm and emojis change meaning, practice a pause-before-you-send routine, rewrite unclear messages to be clear and kind, and learn group chat manners.',
    objectives: ['Explain why text messages can be misunderstood.', 'Identify how caps, punctuation, sarcasm and emojis change tone.', 'Rewrite messages to be clear and kind.', 'Use a pause routine and group chat manners.'],
    skills: [['Tone', 'notice how words, caps and emojis change the feeling of a message'], ['Rewrite', 'make messages clear and kind'], ['Group chats', 'use considerate group chat habits']],
    csta: ['2-IC-22', '2-IC-20'], cte: ['2.0', '9.0', '8.0'],
    wida: ['read the same short message aloud in different tones with a partner', 'sort message cards into clear and misunderstood and explain using "This could be misunderstood because ___"', 'rewrite two messages using the sentence frames'],
    warmup: { title: 'One word, many tones', scene: { note: 'Read the word "Sure" out loud in three ways:\n1. Happy\n2. Annoyed\n3. Not interested\nNow look at it in a text: "Sure."' },
      prompt: 'Which tone does "Sure." have in a text? How do you know?', reveal: 'You can\'t tell for sure. Text loses the voice and face, so the reader guesses the tone.' },
    teach: [
      { kicker: 'Big idea', title: 'Text loses tone', html: '<p>In person: <b>words + voice + face</b>.</p><p>In a text: <b>words only</b>. The reader guesses the rest.</p>', note: 'Show the "k" chat from the Learn page and ask how Leah felt.' },
      { kicker: 'Signals', title: 'Caps, periods, emojis', cards: [['ALL CAPS', 'Often reads as shouting'], ['"Okay."', 'Can seem cold'], ['🙄 Sarcasm', 'Turns kind words mean'], ['Emojis', 'Mean different things to different people']], note: 'Ask students which emojis they think are often misunderstood.' },
      { kicker: 'Routine', title: 'Pause before you send', cards: [['Breathe', 'Wait a minute when upset'], ['Re-read', 'Could it mean something else?'], ['Out loud', 'Would I say this to their face?'], ['Move it', 'Heated talks go to a call or in person']], note: 'Practice the routine with one made-up angry message.' },
      { kicker: 'Manners', title: 'Group chat habits', cards: [['Everyone sees', 'And anyone can screenshot'], ['Ask first', 'Before adding someone'], ['One-on-one', 'Settle disagreements privately'], ['Timing', 'Don\'t flood the chat late at night']], note: 'Have the class agree on three class group chat norms.' }
    ],
    guided: { title: 'Rewrite it', items: [['"WHERE ARE YOU"', '"Hey, where are you? We\'re at the front door."'], ['"k."', '"Okay, no problem! Next time then."'], ['"wow great idea 🙄"', '"I\'m not sure that will work. Can we try another idea too?"'], ['"whatever"', '"I need a minute to think. Can we talk later?"']] },
    misconceptions: ['"People know what I mean." Without your voice and face, they often don\'t.', '"Emojis always make it clear." Some emojis mean different things to different people.', '"A group chat is private." Everyone in it can see and screenshot your message.'],
    career: 'User experience (UX) writers and communication specialists choose words carefully so apps and messages are clear and friendly. Some messaging apps are designed with tone helpers and "Are you sure?" prompts.',
    exit: { scene: { chat: [['Sam', 'I finished my part of the slides'], ['Dee', 'FINALLY.']] },
      qs: ['How might Sam feel reading Dee\'s reply?', 'What makes Dee\'s reply sound angry?', 'Rewrite Dee\'s reply so it is clear and kind.'], a: 'Hurt, embarrassed or annoyed · all caps plus a period, and "finally" sounds like blame · for example "Thanks Sam! That\'s a big help, now we can finish."' },
    classwork: {
      A: { title: 'What is the tone?', skill: 'Tone', instr: 'Write how each message could be read, and why.', cols: ['Message', 'How it could be read', 'Why'],
        rows: [['"Fine."', 'Upset or annoyed', 'Very short with a period'], ['"STOP TEXTING ME"', 'Angry, shouting', 'All capital letters'], ['"Great job 🙄"', 'Sarcastic, mean', 'The eye-roll emoji changes the meaning'],
          ['"Thanks so much for helping! 😊"', 'Friendly, kind', 'Specific thanks and a smile'], ['"?????"', 'Impatient, pushy', 'Lots of question marks feel like pressure']] },
      B: { title: 'Fix the chat', skill: 'Rewrite', scene: { chat: [['Rosa', 'can u send me the notes from science?'], ['Eli', 'ugh. fine.'], ['Rosa', 'never mind then'], ['Eli', 'WHATEVER']] },
        qs: [['Explain how this chat turned into a misunderstanding.', 2, 'Eli\'s "ugh. fine." sounded annoyed, so Rosa felt bad and pulled back, then Eli replied in caps, which sounded like shouting.'], ['Rewrite Eli\'s two messages so they are clear and kind.', 3, 'For example: "Sure! Sending them now." and later "Sorry, I didn\'t mean to sound annoyed. I was just tired. Here are the notes!"']] },
      C: { title: 'What should they do?', skill: 'Group chats', instr: 'Write the best group chat choice and why.',
        items: [['Jade wants to add a new friend to the team chat.', 'Ask the group first, because everyone should know who can read the chat.'], ['Two people start arguing in the class chat.', 'Move the argument to a private chat or in person so it doesn\'t grow.'], ['Max wants to complain about a classmate who isn\'t in the chat.', 'Don\'t. Anyone can screenshot it, and it could hurt the classmate.']] },
      D: [
        { q: 'Why are texts easy to misunderstand?', a: ['They are always too long', 'They don\'t have tone of voice or facial expressions', 'Phones change the words', 'Nobody reads them'], c: 1 },
        { q: 'A message in ALL CAPS usually reads like…', a: ['shouting', 'whispering', 'a secret', 'a question'], c: 0 },
        { q: 'What should you do before sending a message when you are upset?', a: ['Send it fast', 'Pause, re-read, and think how it sounds', 'Add more caps', 'Send it to everyone'], c: 1 },
        { q: 'Which is good group chat manners?', a: ['Adding people without asking', 'Remembering anyone can screenshot your message', 'Gossiping about someone not in the chat', 'Posting a lot at midnight'], c: 1 }
      ],
      reflect: ['Describe a time a message was misunderstood, by you or someone you know. What could have made it clearer?', 'Answers vary. Look for a cause (short reply, caps, sarcasm, emoji) and a fix (more words, a call, an apology).'],
      E: { pics: [['🗣️❓ The feeling behind words is the…', ['tone', 'password', 'location'], 0], ['😊👍 A small picture in a message is an…', ['emoji', 'email', 'app'], 0]],
        bank: ['tone', 'misunderstand', 'pause', 'group chat'], frames: [['When I am upset, I ___ before I send.', 'pause'], ['A message with three or more people is a ___.', 'group chat'], ['Text has no voice, so people can ___ it.', 'misunderstand'], ['"Fine." can have an angry ___.', 'tone']] }
    }
  }
});
DCT.lesson({
  id: '3.4', title: 'Block, Report, Tell', tagline: 'Blocking, muting and reporting tools, saving evidence, and getting help from trusted adults',
  goal: 'Use blocking, muting and reporting tools, save evidence of cyberbullying, and know when and how to tell a trusted adult.',
  learn: [
    { h: 'Your safety tools', html: `<p>Almost every app and game has tools to protect you:</p>
      <ul><li><b>Mute:</b> hides someone's posts or messages from you. They usually don't know.</li>
      <li><b>Block:</b> stops someone from messaging you, seeing your posts or finding you on that app.</li>
      <li><b>Report:</b> sends the post, message or account to the app's safety team so they can remove it or ban the account.</li>
      <li><b>Restrict</b> or <b>limit:</b> on some apps, makes someone's comments visible only to them.</li></ul>`,
      scene: { settings: { title: 'Options for @bad_vibes_99', rows: [['Mute', false, 'Hide their posts and stories'], ['Block', false, 'They can\'t message you or see your profile'], ['Report', false, 'Send to the safety team'], ['Restrict', false, 'Their comments are only visible to them']] } } },
    { h: 'Don\'t respond, do save', html: `<p>When someone is cyberbullying you, it is tempting to fight back. But mean replies usually make it worse, and can get <b>you</b> in trouble too.</p>
      <p>Instead, <b>save evidence</b> before you block: take <b>screenshots</b> that show the message, the username and the date or time. Keep them somewhere safe. They help adults and apps take action.</p>`,
      tip: 'Don\'t share screenshots of the bullying with friends. That spreads it. Show them only to a trusted adult or the app\'s report team.' },
    { h: 'Tell a trusted adult', html: `<p>Telling an adult is <b>not tattling</b>. Tattling is trying to get someone in trouble for something small. Telling is getting help when someone is being hurt.</p>
      <p>Trusted adults include a parent or guardian, a teacher, a school counselor or a coach. If the first adult doesn't help, <b>tell another one</b>.</p>` },
    { h: 'When it is serious', html: `<p>Some things need an adult <b>right away</b>:</p>
      <ul><li>Threats to hurt someone, including themselves</li>
      <li>Someone asking for or sharing private photos</li>
      <li>Someone you don't know asking to meet up</li>
      <li>Messages that make you feel unsafe or very scared</li></ul>
      <p>Adults can contact the school, the app, and in serious cases the police. If someone is in danger right now, call <b>911</b>.</p>` }
  ],
  vocab: [['block', 'to stop someone from contacting you or seeing your profile on an app', 'bloquear'],
    ['mute', 'to hide someone\'s posts or messages without them knowing', 'silenciar'],
    ['report', 'to tell an app or website about harmful content so they can act', 'denunciar, reportar'],
    ['evidence', 'proof that something happened, like a screenshot', 'evidencia, prueba'],
    ['screenshot', 'a picture of what is on your screen', 'captura de pantalla'],
    ['threat', 'a message saying someone will be hurt', 'amenaza']],
  frames: ['If someone keeps sending me mean messages, I can ___.', 'Before I block someone, I should ___ because ___.', 'Telling an adult is not tattling because ___.', 'A trusted adult I could tell is ___.'],
  recap: 'Use mute, block, restrict and report to protect yourself. Don\'t respond to cyberbullying, but do save evidence with screenshots that show the message, username and time. Tell a trusted adult: telling is getting help, not tattling. Threats, requests for private photos and anything that makes you feel unsafe need an adult right away.',
  challenges: [
    { t: 'sort', q: 'Match each tool to what it does.', bins: ['Mute', 'Block', 'Report'],
      items: [['Hides someone\'s posts from your feed, and they usually don\'t know', 0], ['Stops someone from messaging you or seeing your profile', 1], ['Sends harmful content to the app\'s safety team', 2], ['Can get a fake account removed by the app', 2], ['Quietly takes a break from a friend\'s many posts', 0], ['Stops a stranger who keeps sending you messages', 1]],
      why: 'Mute quietly hides. Block cuts off contact. Report asks the app to take action and remove harmful content.' },
    { t: 'order', q: 'Someone keeps sending you mean messages. Put these steps in a good order.',
      items: ['Don\'t reply to the messages', 'Take screenshots that show the messages, username and time', 'Report the account on the app', 'Block the account', 'Tell a trusted adult'],
      why: 'Don\'t feed it, save evidence first (blocking can hide the messages), report it, block it, and get an adult\'s help.' },
    { t: 'mc', q: 'Why should you take screenshots <b>before</b> you block someone?',
      a: ['So you can share them with all your friends', 'Blocking may hide the messages, and you need evidence for adults and the app', 'Screenshots make the bully stop', 'You don\'t need to'], c: 1,
      why: 'Evidence helps a trusted adult, the school and the app take action. Save it first, but don\'t spread it.' },
    { t: 'multi', q: 'What should a good screenshot of cyberbullying show? Choose all that apply.',
      a: ['The mean message itself', 'The username or account that sent it', 'The date or time', 'Your reply making fun of them', 'Only an emoji you liked'], c: [0, 1, 2],
      why: 'The message, who sent it and when are the key facts adults and apps need.' },
    { t: 'mc', scene: { chat: [['@x_unknown_x', 'u think ur so smart'], ['@x_unknown_x', 'everyone at ur school hates u'], ['@x_unknown_x', 'answer me']] },
      q: 'Which response is best?',
      a: ['"At least I\'m not a loser like you"', 'Save screenshots, block and report the account, and tell a trusted adult', 'Ask them which school you go to', 'Post their messages publicly to embarrass them'], c: 1,
      why: 'Replying feeds the bully and posting it spreads it. Saving evidence, blocking, reporting and telling an adult is the safe path.' },
    { t: 'mc', q: 'Mateo says, "If I tell a teacher, I\'m just a tattletale." What is the best answer?',
      a: ['"You\'re right, keep it to yourself."', '"Telling is getting help when someone is being hurt. That\'s different from tattling."', '"Only tell if it happens 100 times."', '"Adults can\'t do anything about online stuff."'], c: 1,
      why: 'Tattling tries to get someone in trouble over something small. Telling is about safety, and adults can help with online problems.' },
    { t: 'sort', q: 'Tell a trusted adult right away, or handle it with app tools? Sort each situation.', bins: ['Tell an adult right away', 'App tools are a good first step'],
      items: [['A message says someone is going to hurt you after school', 0], ['A stranger in a game asks to meet you in person', 0], ['Someone asks you to send a private photo', 0], ['A friend posts too many memes and you want a break', 1], ['A spam account comments a weird link on your post', 1]],
      why: 'Threats, meet-up requests and requests for private photos are serious: get an adult right away. Muting or reporting works well for annoying or spammy posts.' },
    { t: 'mc', q: 'You told one adult about cyberbullying, but they said "Just ignore it." It keeps happening. What should you do?',
      a: ['Give up, nobody can help', 'Tell another trusted adult, like a school counselor', 'Start bullying back', 'Delete all the evidence'], c: 1,
      why: 'If the first adult doesn\'t help, keep telling until someone does. Counselors and principals can take action.' },
    { t: 'type', q: 'A picture of what is on your screen, used to save evidence, is called a ___.', ans: ['screenshot', 'screen shot', 'screen capture', 'screengrab'], ph: 'one word',
      hint: 'Screen + a word for taking a picture.', why: 'Screenshots save evidence even if the bully deletes the messages later.' },
    { t: 'mc', q: 'Someone made a fake account using your friend\'s name and photo. What is the most helpful action?',
      a: ['Follow it to see what it posts', 'Report the account as impersonation and tell your friend and a trusted adult', 'Comment mean things on it', 'Ignore it, it will go away'], c: 1,
      why: 'Apps take impersonation reports seriously. Your friend and an adult need to know so they can report it too.' },
    { t: 'spot', title: 'Read the report form', q: 'Mila is reporting a mean comment. Tap every part of her report that gives the app <b>useful</b> information.',
      lines: ['Reason: Bullying or harassment', 'Account: @grr_mean_11', 'Details: "This account has posted mean comments on my photos 6 times this week."', 'Details: "they r so dumb lol"', 'Screenshot attached: comment with date and time', 'Mood: 😡😡😡'],
      c: [0, 1, 2, 4], hint: 'Useful information is clear and factual: what, who, how often and proof.',
      why: 'The reason, the account, a clear description and a screenshot help the safety team act. Insults and angry emojis don\'t add facts.' },
    { t: 'mc', q: 'A message makes Ivy feel like she or someone else is in danger <b>right now</b>. What should she do?',
      a: ['Wait until tomorrow to tell someone', 'Tell an adult immediately, or call 911 if someone is in danger right now', 'Reply and ask if it\'s a joke', 'Delete it and forget about it'], c: 1,
      why: 'Danger right now is an emergency. Get an adult immediately, and call 911 if someone could be hurt.' }
  ],
  teacher: {
    overview: 'Students learn the safety tools available in most apps and games (mute, block, restrict and report), why they should not respond to cyberbullying, and how to save useful evidence before blocking. They practice the difference between telling and tattling, identify trusted adults, and recognize serious situations that need an adult right away.',
    objectives: ['Explain what mute, block, restrict and report do.', 'Save useful evidence of cyberbullying before blocking.', 'Explain the difference between telling and tattling.', 'Recognize situations that need a trusted adult right away.'],
    skills: [['Safety tools', 'use mute, block, restrict and report'], ['Evidence', 'save screenshots that show what, who and when'], ['Get help', 'tell a trusted adult and know when it is urgent']],
    csta: ['2-IC-22', '2-NI-05'], cte: ['8.0', '5.0', '2.0'],
    wida: ['match tool names to picture cards and say what each one does', 'act out the "Don\'t reply, save, report, block, tell" steps with a partner', 'write who their trusted adults are using the sentence frames'],
    warmup: { title: 'Which button?', scene: { note: 'Four buttons on a profile:\n🔇 Mute   🚫 Block   🚩 Report   🔒 Restrict\nWhich would you press if a stranger kept sending you messages?' },
      prompt: 'Pick a button and explain your choice. Is there a step you should take before pressing it?', reveal: 'Block (and report). Before blocking, save screenshots as evidence and tell a trusted adult.' },
    teach: [
      { kicker: 'Tools', title: 'Mute, block, report', cards: [['Mute', 'Hide their posts quietly'], ['Block', 'Stop all contact'], ['Report', 'Send to the safety team'], ['Restrict', 'Their comments only they can see']], note: 'If you can, show where these buttons are in a school-approved app, or draw a mock profile on the board.' },
      { kicker: 'Steps', title: 'Don\'t reply, do save', cards: [['Don\'t reply', 'Mean replies make it worse'], ['Screenshot', 'Message, username, date and time'], ['Report + block', 'After you save evidence'], ['Tell', 'A trusted adult']], note: 'Remind students not to share the screenshots with friends.' },
      { kicker: 'Telling', title: 'Telling is not tattling', html: '<p><b>Tattling:</b> getting someone in trouble over something small.</p><p><b>Telling:</b> getting help when someone is being hurt.</p>', note: 'List the school\'s trusted adults and how to reach the counselor.' },
      { kicker: 'Urgent', title: 'Get an adult right away', cards: [['Threats', 'To hurt anyone'], ['Photos', 'Requests for private pictures'], ['Meet-ups', 'Strangers who want to meet'], ['Danger now', 'Call 911']], note: 'Follow your school\'s reporting procedures. Give students the counselor\'s location and any anonymous reporting option.' }
    ],
    guided: { title: 'Which tool?', items: [['A friend posts a lot and you need a break', 'Mute'], ['A stranger keeps messaging you', 'Save evidence, report and block, tell an adult'], ['A fake account uses your name', 'Report as impersonation, tell an adult'], ['A message threatens to hurt someone', 'Tell an adult right away']] },
    misconceptions: ['"If I block them, it\'s over, so I don\'t need to tell anyone." Bullies can make new accounts; adults and apps can do more.', '"Telling is tattling." Telling is getting help when someone is hurt.', '"I should fight back so they stop." Mean replies usually make it worse and can get you in trouble.'],
    career: 'Trust and safety specialists at app and game companies review reports, remove harmful content and ban accounts. Digital forensics workers use evidence like screenshots and logs to find out what happened online.',
    exit: { scene: { sms: { from: '@unknown_user_7', body: 'I know where u live. Watch out tomorrow.' } },
      qs: ['Is this an "app tools" problem or a "tell an adult right away" problem? Why?', 'What should you save before blocking?', 'Name two trusted adults you could tell.'], a: 'Tell an adult right away, because it is a threat · a screenshot showing the message, username and time · for example a parent, a teacher or the school counselor.' },
    classwork: {
      A: { title: 'Which tool?', skill: 'Safety tools', instr: 'Write the best tool or action for each situation and explain why.', cols: ['Situation', 'Tool or action', 'Why'],
        rows: [['A friend posts 30 stories a day and you want a break', 'Mute', 'It hides the posts without hurting their feelings'], ['A stranger keeps sending you messages', 'Save evidence, report and block, tell an adult', 'Stops contact and gets help'], ['A fake account is using your photo', 'Report as impersonation', 'The app can remove it'],
          ['Someone comments a spam link on your post', 'Report and delete the comment', 'It could be a scam that hurts others'], ['A message threatens to hurt you', 'Tell a trusted adult right away', 'Threats are serious and adults can act']] },
      B: { title: 'Help Jamal', skill: 'Evidence', scene: { chat: [['@gr8_gamer', 'ur trash at this game'], ['@gr8_gamer', 'quit or I\'ll post ur address'], ['@gr8_gamer', 'answer me loser']] },
        qs: [['List the steps Jamal should take, in order.', 3, 'Don\'t reply, take screenshots showing the messages, username and time, report the account, block it, and tell a trusted adult.'], ['Which message makes this serious enough to tell an adult right away? Why?', 2, '"quit or I\'ll post ur address", because it is a threat to share private information that could put Jamal in danger.']] },
      C: { title: 'Telling or tattling?', skill: 'Get help', instr: 'Write telling or tattling, and explain.',
        items: [['Ari tells the teacher that a classmate took one extra cookie.', 'Tattling: it is small and nobody is being hurt.'], ['Bea tells the counselor that a group keeps posting mean comments about her friend.', 'Telling: someone is being hurt and needs help.'], ['Cal tells his mom a stranger in a game asked for his address.', 'Telling: it is a safety risk and an adult should know right away.']] },
      D: [
        { q: 'What does blocking someone do?', a: ['Hides their posts quietly', 'Stops them from contacting you or seeing your profile', 'Sends them a warning', 'Deletes your account'], c: 1 },
        { q: 'What should you do before you block someone who is bullying you?', a: ['Reply with something mean', 'Take screenshots as evidence', 'Share the messages with friends', 'Delete the messages'], c: 1 },
        { q: 'Which situation needs a trusted adult right away?', a: ['A friend posts too many memes', 'A stranger asks to meet you in person', 'Someone likes your photo', 'A game update is ready'], c: 1 },
        { q: 'Telling an adult about cyberbullying is…', a: ['tattling', 'getting help when someone is being hurt', 'against the rules', 'never useful'], c: 1 }
      ],
      reflect: ['Who are two trusted adults you could go to if something online made you feel unsafe? What would you say to start the conversation?', 'Answers vary. Look for two named roles (parent, teacher, counselor, coach) and an opening line like "Something happened online and I need help."'],
      E: { pics: [['🚫 Stopping someone from contacting you is called…', ['block', 'post', 'like'], 0], ['📸📱 A picture of your screen is a…', ['screenshot', 'password', 'rumor'], 0]],
        bank: ['block', 'report', 'evidence', 'mute'], frames: [['A screenshot of a mean message is ___.', 'evidence'], ['To hide someone\'s posts quietly, I can ___ them.', 'mute'], ['To tell the app about harmful content, I ___ it.', 'report'], ['To stop a stranger from messaging me, I ___ them.', 'block']] }
    }
  }
});
})(typeof window !== "undefined" ? window.DCT : globalThis.DCT);
