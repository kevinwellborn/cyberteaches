// AI Foundations Classroom Edition · Unit 2: How Machines Learn. All writing is original CyberTeaches content, and every
// person, app, chatbot and message below is made up. Format: see lessons/u1.js.
(function(AIF){
AIF.lesson({
  id: '2.1', title: 'Training and Testing', tagline: 'Keep some data back to find out if the model really learned',
  goal: 'Explain why data is split into a training set and a test set, calculate accuracy, and explain overfitting in plain words.',
  learn: [
    { h: 'Don\'t test with the answer key', html: `<p>Imagine a teacher gives you the exact test questions to study, then gives you the same test. A perfect score would not prove you learned anything. You might have just memorized.</p>
      <p>AI has the same problem. So builders split their data into two parts:</p>
      <ul><li>the <b>training set</b>: examples the model learns from (often about 80%)</li><li>the <b>test set</b>: examples kept hidden until the end, to check the model on things it has never seen (often about 20%)</li></ul>` },
    { h: 'Accuracy', html: `<p><b>Accuracy</b> is how often the model is right on the test set:</p>
      <p style="text-align:center;font-size:1.15em"><b>accuracy = correct predictions ÷ total predictions</b></p>
      <p>If a model gets 45 of 50 test photos right, its accuracy is 45 ÷ 50 = 0.9, or <b>90%</b>.</p>`,
      scene: { table: [['Test photos', 'Correct', 'Accuracy'], ['50', '45', '90%'], ['20', '15', '75%'], ['10', '10', '100% (small test: be careful!)']] } },
    { h: 'Memorizing is not learning', html: `<p>Sometimes a model scores almost 100% on its training data but does badly on the test set. It memorized details of the training examples instead of learning the real pattern. This is called <b>overfitting</b>.</p>
      <p>Example: a model trained on a few photos of your cat on a red blanket might learn "red blanket = cat." On a new photo of a dog on a red blanket, it says "cat."</p>`,
      tip: 'Big gap between training score and test score? The model probably memorized instead of learned.' },
    { h: 'A fair test', html: `<p>A good test set:</p><ul><li>is <b>never</b> used for training</li><li>is big enough to mean something</li><li>looks like the real world where the AI will be used, with the same variety of people, places and situations</li></ul>` }
  ],
  vocab: [['training set', 'the part of the data a model learns from', 'conjunto de entrenamiento'],
    ['test set', 'data kept hidden from training and used to check the model on new examples', 'conjunto de prueba'],
    ['accuracy', 'how often a model is right: correct predictions divided by total predictions', 'exactitud'],
    ['overfitting', 'when a model memorizes its training examples instead of learning the real pattern, so it does badly on new data', 'sobreajuste'],
    ['memorize', 'to remember exact answers without understanding the idea', 'memorizar'],
    ['evaluate', 'to check how well something works', 'evaluar']],
  frames: ['We keep a test set because ___.', 'The accuracy is ___ because ___ out of ___ were correct.', 'The model is overfitting because ___.', 'A fair test set should ___.'],
  recap: 'Split data into a training set (to learn) and a test set (kept hidden, to check). Accuracy = correct ÷ total on the test set. A model that aces training but fails the test is overfitting: it memorized instead of learning. A fair test set is never trained on, big enough and like the real world.',
  challenges: [
    { t: 'mc', q: 'Why do AI builders keep a <b>test set</b> hidden from training?',
      a: ['To save space', 'To check if the model works on examples it has never seen', 'Because test data is wrong', 'So the model trains faster'], c: 1,
      why: 'Testing on new examples shows whether the model learned the real pattern, not just memorized its training data.' },
    { t: 'type', q: 'A model got 40 of 50 test examples right. What is its accuracy, as a percent?', ans: ['80', '80%', '80 %', '80 percent', '0.8'], ph: 'a number',
      hint: 'Divide 40 by 50, then multiply by 100.',
      why: '40 ÷ 50 = 0.8 = 80%.' },
    { t: 'mc', scene: { table: [['', 'Training score', 'Test score'], ['Model A', '99%', '62%'], ['Model B', '91%', '89%']] },
      q: 'Which model learned the real pattern best?',
      a: ['Model A, because 99% is the highest number', 'Model B, because it does almost as well on new test data as on training data', 'Both are the same', 'Neither: you can\'t tell'], c: 1,
      why: 'Model A memorized: great on training, poor on new data (overfitting). Model B learned a pattern that works on new examples.' },
    { t: 'order', q: 'Put the steps in order.',
      items: ['Collect and label the data', 'Split it into a training set and a test set', 'Train the model on the training set', 'Run the model on the test set', 'Calculate the accuracy and decide if it is good enough'],
      why: 'Split before training, so the test set stays truly new. Then train, test, measure and decide.' },
    { t: 'sort', q: 'Training set or test set? Sort each description.', bins: ['Training set', 'Test set'],
      items: [['The model learns its pattern from these', 0], ['Kept hidden until the end', 1], ['Usually the bigger part, about 80%', 0], ['Used to calculate the final accuracy', 1], ['Shows how the model does on new examples', 1]],
      why: 'The training set teaches the model. The test set stays hidden and measures how well it does on new examples.' },
    { t: 'mc', q: 'A team accidentally put their test photos into the training set too. Then the model scored 100% on the test. What is wrong?',
      a: ['Nothing: 100% is great', 'The test is no longer fair, because the model already saw those photos', 'The photos are blurry', 'The model is too small'], c: 1,
      why: 'If test examples leak into training, the score only shows memory, not learning. It will probably do worse in the real world.' },
    { t: 'mc', scene: { cards: [['🐱', 'cat', 'on red blanket'], ['🐱', 'cat', 'on red blanket'], ['🐶', 'dog', 'on green grass'], ['❓', 'dog on red blanket', 'model says: cat']] },
      q: 'Why did the model call the dog on the red blanket a "cat"?',
      a: ['It is a cat', 'It overfit: it learned "red blanket = cat" from too few, too similar examples', 'Dogs are never on blankets', 'The test set was too big'], c: 1,
      why: 'With few, similar examples, the model picked up a detail (the blanket) instead of the real pattern (the animal). More varied training data helps.' },
    { t: 'multi', q: 'What makes a <b>fair</b> test set? Choose all that apply.',
      a: ['It was never used for training', 'It has enough examples to mean something', 'It looks like the real world where the AI will be used', 'It only has the easiest examples', 'It is the same as the training set'],
      c: [0, 1, 2], why: 'A fair test is hidden from training, large enough and realistic. Easy-only or copied examples make the score look better than it really is.' },
    { t: 'mc', q: 'A model gets 10 out of 10 test photos right. Should the team celebrate and launch the app?',
      a: ['Yes, 100% is perfect', 'Not yet: 10 photos is a very small test, so they should test on many more varied examples', 'No, 100% means it is broken', 'Yes, small tests are best'], c: 1,
      why: 'A tiny test can be lucky. Bigger, more varied test sets give a score you can trust.' },
    { t: 'type', q: 'When a model memorizes its training data and does badly on new data, it is called ___.', ans: ['overfitting', 'over fitting', 'over-fitting', 'overfit'], ph: 'one word',
      hint: 'It starts with "over".',
      why: 'Overfitting: the model fits its training data too closely, like memorizing answers instead of learning.' },
    { t: 'spot', title: 'Test report', q: 'Here is a made-up test report for a handwriting model. Tap every line that shows a <b>problem</b> with the test.',
      lines: ['Test set: 2,000 handwriting samples', 'Test samples were taken out before training began', 'All test samples were written by the same 3 people who wrote the training data', 'Accuracy: 94%', 'Test only includes neat handwriting, no messy samples', 'Labels were checked by two people'],
      c: [2, 4], hint: 'Does the test look like the real world, with many different writers and messy writing?',
      why: 'Using the same 3 writers and only neat samples makes the test too easy and not like the real world. The other lines describe good practice.' },
    { t: 'mc', q: 'A model has 85% test accuracy. Out of 200 new photos, about how many will it get wrong?',
      a: ['About 15', 'About 30', 'About 85', 'None'], c: 1,
      why: '85% right means 15% wrong. 15% of 200 = 30. Even a good model makes mistakes on real data.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What is the test set used for?","a":["Teaching the model","Checking the model on new examples","Storing passwords","Making the model bigger"],"c":1},
    {"q":"30 correct out of 40 is what accuracy?","a":["30%","75%","40%","70%"],"c":1},
    {"q":"A model scores 99% on training data and 55% on test data. This is…","a":["great learning","overfitting","a fair test","too much data"],"c":1},
    {"q":"Which test set can you trust most?","a":["10 easy photos","2,000 varied photos never used in training","The training photos again","5 photos from the internet"],"c":1}
  ] } }
});
AIF.lesson({
  id: '2.2', title: 'When AI Gets It Wrong', tagline: 'False alarms, misses, and deciding which mistake matters more',
  goal: 'Name the two kinds of AI mistakes (false positives and false negatives), read a simple results table, and decide which mistake is worse in a situation.',
  learn: [
    { h: 'Two ways to be wrong', html: `<p>Many AI tools answer a yes-or-no question: Is this email spam? Is there a person in the road? Is this a cat? When the AI is wrong, there are two kinds of mistakes:</p>
      <ul><li><b>False positive</b> (false alarm): the AI says <b>yes</b>, but the real answer is <b>no</b>. A real email from your teacher goes to spam.</li>
      <li><b>False negative</b> (miss): the AI says <b>no</b>, but the real answer is <b>yes</b>. A scam email lands in your inbox.</li></ul>` },
    { h: 'The results table', html: `<p>Builders count all four outcomes in a table. Two boxes are right answers, and two are mistakes.</p>`,
      scene: { table: [['', 'AI says SPAM', 'AI says NOT SPAM'], ['Really spam', '✅ caught (true positive)', '❌ miss (false negative)'], ['Really not spam', '❌ false alarm (false positive)', '✅ correct (true negative)']] } },
    { h: 'Which mistake is worse?', html: `<p>It depends on the situation:</p>
      <ul><li><b>Smoke alarm:</b> a false alarm is annoying, but a miss could be deadly. Better to have more false alarms.</li>
      <li><b>School cheating detector:</b> a false alarm accuses an honest student. That can be worse than missing some cheating.</li></ul>
      <p>Builders often move a <b>threshold</b>, like a sensitivity dial. Turn it up and you catch more, with more false alarms. Turn it down and you get fewer false alarms, but more misses.</p>`,
      tip: 'Ask: who gets hurt by a false alarm, and who gets hurt by a miss?' },
    { h: 'Mistakes affect real people', html: `<p>Accuracy alone can hide problems. A model that is 95% accurate overall might make most of its mistakes on one group of people. Good builders look at <b>which</b> mistakes happen and <b>who</b> they happen to, not just the total score.</p>` }
  ],
  vocab: [['false positive', 'a false alarm: the AI says yes, but the real answer is no', 'falso positivo'],
    ['false negative', 'a miss: the AI says no, but the real answer is yes', 'falso negativo'],
    ['threshold', 'the cut-off point where the AI switches from no to yes, like a sensitivity dial', 'umbral'],
    ['error', 'a mistake', 'error'],
    ['trade-off', 'when getting more of one good thing means getting less of another', 'compensación'],
    ['sensitive', 'quick to notice or react to something', 'sensible']],
  frames: ['This is a false positive because ___.', 'This is a false negative because ___.', 'Here a ___ is worse because ___.', 'If we raise the threshold, ___.'],
  recap: 'Yes-or-no AI makes two kinds of mistakes: false positives (false alarms) and false negatives (misses). A results table counts both. Which one is worse depends on who gets hurt. A threshold trades one mistake for the other, and good builders check which people the mistakes happen to.',
  challenges: [
    { t: 'mc', q: 'A spam filter puts a real email from your coach into the spam folder. What kind of mistake is this?',
      a: ['False positive (false alarm)', 'False negative (miss)', 'True positive', 'Not a mistake'], c: 0,
      why: 'The AI said "spam" (yes), but it was not spam. That is a false positive.' },
    { t: 'mc', q: 'A scam email gets past the spam filter into your inbox. What kind of mistake is this?',
      a: ['False positive', 'False negative (miss)', 'True negative', 'A correct answer'], c: 1,
      why: 'The AI said "not spam" (no), but it really was spam. That is a false negative, a miss.' },
    { t: 'sort', q: 'Sort each mistake.', bins: ['False positive (false alarm)', 'False negative (miss)'],
      items: [['A smoke alarm goes off because of toast', 0], ['A face-unlock phone opens for a stranger who looks a bit like you', 0], ['A security camera does not notice a real break-in', 1],
        ['A plagiarism checker flags an essay a student wrote herself', 0], ['A health app misses a real warning sign', 1], ['A pool camera does not notice a swimmer in trouble', 1]],
      why: 'False positive = said yes when the answer was no (toast, stranger, honest essay). False negative = said no when the answer was yes (break-in, warning sign, swimmer).' },
    { t: 'mc', q: 'For a <b>smoke alarm</b>, which mistake is worse?',
      a: ['A false alarm, because it is loud', 'A miss, because a real fire could go unnoticed and hurt people', 'They are equally bad', 'Neither matters'], c: 1,
      why: 'A false alarm is annoying. A miss could cost lives. So smoke alarms are set to be very sensitive.' },
    { t: 'mc', q: 'For an AI that flags students for <b>cheating</b>, which mistake is usually worse?',
      a: ['A false positive: an honest student is accused', 'A false negative: a cheater is missed', 'They are equally bad', 'Neither, because AI is always right'], c: 0,
      why: 'Wrongly accusing an honest student can hurt their grade and reputation. That is why a teacher must check any flag before acting.' },
    { t: 'mc', scene: { table: [['', 'AI says CAT', 'AI says NOT CAT'], ['Really a cat', '40', '10'], ['Really not a cat', '5', '45']] },
      q: 'How many <b>false positives</b> are in this table?',
      a: ['40', '10', '5', '45'], c: 2,
      why: 'False positives are "AI says cat" but it is really not a cat: 5. The 10 are misses (false negatives).' },
    { t: 'type', scene: { table: [['', 'AI says CAT', 'AI says NOT CAT'], ['Really a cat', '40', '10'], ['Really not a cat', '5', '45']] },
      q: 'Using the same table, what is the accuracy as a percent? (Correct answers are 40 + 45, out of 100.)', ans: ['85', '85%', '85 %', '0.85', '85 percent'], ph: 'a number',
      hint: 'Add the two correct boxes, then divide by the total of all four boxes.',
      why: '40 + 45 = 85 correct out of 100 total = 85%.' },
    { t: 'mc', q: 'A builder turns the spam filter\'s threshold to be MORE sensitive. What will most likely happen?',
      a: ['It catches more spam, but more real emails end up in spam too', 'It makes no mistakes at all', 'It catches less spam', 'Emails arrive faster'], c: 0,
      why: 'More sensitive means more "yes" answers: fewer misses, but more false alarms. That is the trade-off.' },
    { t: 'order', q: 'Put these AI tools in order from "a miss is MOST dangerous" to "a miss is LEAST dangerous."',
      items: ['A car that watches for people crossing the road', 'A medical scan that looks for disease', 'A spam filter', 'A music app guessing songs you will like'],
      why: 'Missing a person in the road or a disease can be life-threatening. A missed spam email is annoying. A missed song is no big deal.' },
    { t: 'multi', q: 'An AI is 95% accurate overall. Why might that still not be good enough? Choose all that apply.',
      a: ['The 5% of mistakes might happen mostly to one group of people', 'The mistakes might be the dangerous kind (misses in a medical test)', '5% of a million uses is 50,000 mistakes', '95% always means perfect'],
      c: [0, 1, 2], why: 'A single accuracy number can hide who gets the mistakes, how serious they are and how many happen at large scale.' },
    { t: 'spot', title: 'Store camera log', q: 'A made-up store camera AI watches for shoplifting. Tap every <b>false positive</b>.',
      lines: ['10:02 · Flagged: customer put snack in bag without paying → really shoplifting', '10:15 · Flagged: customer put own water bottle back in bag → not shoplifting', '10:40 · Not flagged: customer paying at the register → fine', '11:05 · Flagged: employee restocking shelf → not shoplifting', '11:30 · Not flagged: someone hid a toy in a coat → really shoplifting'],
      c: [1, 3], hint: 'A false positive is a flag (yes) when nothing was wrong (no).',
      why: 'The water bottle and the employee were flagged but were not shoplifting: false positives. 11:30 is a false negative (a miss).' },
    { t: 'mc', q: 'Who should decide what happens after a store AI flags someone for shoplifting?',
      a: ['The AI alone, right away', 'A trained person who checks the video first', 'Nobody', 'The other customers'], c: 1,
      why: 'False positives can embarrass or harm innocent people. A human should check before anyone is accused.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"A false positive is…","a":["a miss","a false alarm","a correct answer","a type of data"],"c":1},
    {"q":"Which is a false negative?","a":["A spam filter blocks a real email","A smoke alarm misses a real fire","A camera spots a real cat","A filter allows a real email"],"c":1},
    {"q":"Making an alarm more sensitive usually causes…","a":["more false alarms","more misses","no mistakes","slower alarms"],"c":0},
    {"q":"For a cheating detector, what should happen after a flag?","a":["Automatic zero","A teacher checks the evidence","Nothing","Ban the student"],"c":1}
  ] } }
});
AIF.lesson({
  id: '2.3', title: 'Bias In, Bias Out', tagline: 'Lopsided data makes unfair AI, and how to fix it',
  goal: 'Explain how bias gets into AI through data and design, recognize unfair results, and describe ways to reduce bias.',
  learn: [
    { h: 'What is AI bias?', html: `<p><b>Bias</b> means leaning unfairly toward or against something. <b>AI bias</b> happens when an AI system works better for some groups of people than others, or treats people unfairly, usually without anyone meaning it to.</p>
      <p>AI is not unfair on purpose. It copies the patterns in its data, and the data can be lopsided.</p>` },
    { h: 'Where bias comes from', html: `<ul><li><b>Missing data</b>: a voice assistant trained mostly on adult voices struggles with kids' voices.</li>
      <li><b>Unbalanced data</b>: a skin-check app trained mostly on light skin works worse on dark skin.</li>
      <li><b>Biased history</b>: if past decisions were unfair (who got hired, who got loans), a model trained on them can repeat the unfairness.</li>
      <li><b>Design choices</b>: what the builders chose to measure, test and care about.</li></ul>`,
      scene: { table: [['Group in training data', 'Photos', 'Test accuracy'], ['Group A', '9,000', '97%'], ['Group B', '1,000', '78%']] } },
    { h: 'Bias in, bias out', html: `<p>Like "garbage in, garbage out," <b>bias in, bias out</b>: if the data leans one way, the AI's results will lean the same way. And because AI can make millions of decisions, a small bias can affect a huge number of people.</p>`,
      tip: 'Check results group by group. A good overall score can hide a group that the AI fails.' },
    { h: 'Fixing bias', html: `<ul><li>Collect more <b>balanced</b> data that includes everyone who will use the AI.</li>
      <li>Test accuracy for each group, not just overall.</li>
      <li>Include diverse people on the team that builds and tests the AI.</li>
      <li>Let people report problems, and keep a human in the loop for big decisions.</li></ul>` }
  ],
  vocab: [['bias', 'leaning unfairly toward or against someone or something', 'sesgo'],
    ['AI bias', 'when an AI works better for some groups than others or treats people unfairly', 'sesgo de la IA'],
    ['balanced', 'having fair amounts of each kind or group', 'equilibrado'],
    ['fair', 'treating people equally and justly', 'justo'],
    ['group', 'people who share something, like age, language or skin tone', 'grupo'],
    ['diverse', 'including many different kinds of people or things', 'diverso']],
  frames: ['This AI is biased because ___.', 'The bias probably came from ___.', 'To make it fairer, the team could ___.', 'Bias in, bias out means ___.'],
  recap: 'AI bias is when AI works better for some groups or treats people unfairly. It comes from missing or unbalanced data, unfair past decisions and design choices. Bias in, bias out. Fix it with balanced data, testing each group, diverse teams, ways to report problems and human checks.',
  challenges: [
    { t: 'mc', q: 'What is <b>AI bias</b>?',
      a: ['When an AI is turned off', 'When an AI works better for some groups of people than others, or treats people unfairly', 'When an AI likes certain colors', 'When an AI is very fast'], c: 1,
      why: 'AI bias means unfair results for some groups. It usually comes from the data, not from the AI "wanting" anything.' },
    { t: 'mc', scene: { table: [['Group in training data', 'Photos', 'Test accuracy'], ['Adults', '9,500', '96%'], ['Kids', '500', '71%']] },
      q: 'Why does this made-up face model work worse for kids?',
      a: ['Kids\' faces cannot be recognized', 'Kids were a tiny part of the training data', 'The camera is too high', 'Kids move too much'], c: 1,
      why: 'Only 500 of 10,000 photos were kids. The model had little chance to learn kids\' faces. Bias in, bias out.' },
    { t: 'sort', q: 'Where did the bias come from? Sort each case.', bins: ['Missing or unbalanced data', 'Unfair past decisions in the data'],
      items: [['A voice assistant trained mostly on one accent', 0], ['A hiring AI trained on 20 years of a company hiring mostly men', 1], ['A skin-check app trained mostly on light skin', 0],
        ['A loan AI copying old decisions that turned down certain neighborhoods', 1], ['A hand-dryer sensor tested only on light hands', 0]],
      why: 'Some bias comes from groups being missing in the data. Other bias comes from data that records unfair past choices, which the model learns to repeat.' },
    { t: 'multi', q: 'Which steps help reduce AI bias? Choose all that apply.',
      a: ['Collect balanced data that includes everyone who will use the AI', 'Test accuracy separately for each group', 'Only check the overall accuracy', 'Include diverse people on the building and testing team', 'Let users report problems', 'Hide the results so nobody complains'],
      c: [0, 1, 3, 4], why: 'Balanced data, per-group testing, diverse teams and ways to report problems all help. Only checking the overall score or hiding results lets bias continue.' },
    { t: 'mc', q: 'A hiring AI was trained on a company\'s past hires, who were mostly from one group. What might the AI do?',
      a: ['Pick the best person no matter what', 'Favor applicants who look like past hires, repeating the old pattern', 'Refuse to work', 'Hire everyone'], c: 1,
      why: 'The model learns "people like our past hires are good," even if those past choices were unfair. That repeats old bias at a large scale.' },
    { t: 'type', q: 'Finish the saying: bias in, bias ___.', ans: ['out'], ph: 'one word',
      hint: 'Think of "garbage in, garbage ___."',
      why: 'Bias in, bias out: lopsided data leads to lopsided results.' },
    { t: 'mc', q: 'A model is 94% accurate overall. Why should the team still check each group separately?',
      a: ['They don\'t need to', 'A good overall score can hide a group the AI fails badly', 'To make the model faster', 'Because 94% is too high'], c: 1,
      why: 'If one small group gets most of the mistakes, the overall number still looks good. Checking each group finds the problem.' },
    { t: 'spot', title: 'Dataset report', q: 'A team is building a made-up app that understands spoken homework questions. Tap every line that could cause <b>bias</b>.',
      lines: ['Recordings from students in grades 6 to 12', 'Almost all recordings are from one city', 'Recordings include students who speak English as a new language', 'Only students with a fast internet connection could take part', 'Labels were checked by two teachers', 'No recordings of students with speech differences'],
      c: [1, 3, 5], hint: 'Look for groups of students who are missing or left out.',
      why: 'One city, fast-internet-only and no speech differences all leave groups out, so the app may work worse for them.' },
    { t: 'order', q: 'A team found their app works worse for older adults. Put their fix in order.',
      items: ['Check accuracy for each age group to confirm the problem', 'Collect more data from older adults, with permission', 'Retrain the model with the more balanced data', 'Test again for every age group', 'Keep a way for users to report problems'],
      why: 'Measure the problem, gather balanced data, retrain, test each group again, and keep listening to users.' },
    { t: 'mc', q: 'Why can AI bias be a bigger problem than one biased person?',
      a: ['AI can make millions of decisions quickly, so the bias reaches many more people', 'AI is always more biased than people', 'It can\'t; people are always worse', 'AI bias only affects robots'], c: 0,
      why: 'One unfair rule inside an AI is repeated every time it is used, which can be millions of times.' },
    { t: 'mc', scene: { chat: [['Jules', 'The new photo app keeps tagging my grandma wrong but works for my friends.'], ['Amara', 'Maybe the AI just doesn\'t like her lol']] },
      q: 'What is the most likely real reason?',
      a: ['The AI dislikes her', 'The training data probably had few photos of people like her grandma, so it works worse for her', 'Her grandma is not in the photos', 'Photo apps only work for kids'], c: 1,
      why: 'AI has no feelings. Unequal results usually trace back to unbalanced training data.' },
    { t: 'multi', q: 'Which are examples of AI bias? Choose all that apply.',
      a: ['Automatic soap dispensers that work less well for darker hands', 'A voice assistant that understands some accents much worse than others', 'A calculator that adds correctly for everyone', 'A translation app that turns "the doctor" into "he" and "the nurse" into "she" every time'],
      c: [0, 1, 3], why: 'Unequal performance by skin tone or accent, and stereotypes copied from data, are AI bias. A calculator is a regular program that treats everyone the same.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What usually causes AI bias?","a":["The AI's feelings","Missing or unbalanced data","Too much electricity","Fast computers"],"c":1},
    {"q":"Why test accuracy for each group?","a":["To make the model faster","The overall score can hide a group the AI fails","It is not needed","To use more data"],"c":1},
    {"q":"Which is a fix for bias?","a":["Use less data","Collect balanced data and retest","Hide the results","Only test on the builders"],"c":1},
    {"q":"Why can AI bias affect many people?","a":["AI makes many decisions quickly","AI is always wrong","People cannot use AI","It cannot"],"c":0}
  ] } }
});
AIF.lesson({
  id: '2.4', title: 'Feeds and Recommendations', tagline: 'How apps pick your next video, and how to take back control',
  goal: 'Explain how recommendation systems use your data to predict what you will watch, describe filter bubbles, and use settings and habits to take control of your feed.',
  learn: [
    { h: 'Your feed is a prediction', html: `<p>When a video, music or shopping app shows you "recommended for you," a <b>recommendation system</b> is predicting what you will click, watch or buy. It is one of the most common kinds of AI.</p>
      <p>It learns from <b>signals</b>: what you watch, how long you watch, what you like, skip, search, share and buy, plus what people similar to you enjoyed.</p>`,
      scene: { cards: [['👀', 'Watch time'], ['👍', 'Likes'], ['⏭️', 'Skips'], ['🔎', 'Searches'], ['🔁', 'Shares'], ['👥', 'Similar users']] } },
    { h: 'What is it trying to do?', html: `<p>Most apps earn money from ads, so many recommendation systems are built to keep you watching as long as possible. That is called optimizing for <b>engagement</b>. More engagement means more ads.</p>
      <p>What keeps you watching is not always what is best for you, true or kind. Shocking or angry videos often get lots of clicks.</p>` },
    { h: 'Filter bubbles', html: `<p>If you watch a few videos about one thing, the feed shows you more of it, so you watch more, so it shows even more. Over time, your feed can become a <b>filter bubble</b>: you mostly see one kind of video or one side of an issue, and you may not notice what is missing.</p>`,
      scene: { post: { user: '@FeedFlow', ad: 'Recommended for you', pic: '🛹🛹🛹', text: 'Because you watched "skate tricks" (x12): 47 more skate videos', likes: 0 } } },
    { h: 'Take back control', html: `<ul><li>Use <b>"Not interested"</b> and unfollow buttons. They are signals too.</li><li>Search for new topics on purpose.</li>
      <li>Turn off autoplay, and check the app's settings for history and personalization.</li><li>Notice how you feel. If a feed makes you angry or anxious, change what you feed it.</li></ul>`,
      tip: 'Every click is a vote. The feed counts your votes, so vote on purpose.' }
  ],
  vocab: [['recommendation system', 'an AI that predicts what you will want to watch, read or buy next', 'sistema de recomendación'],
    ['signal', 'a clue an app collects about you, like what you watch, like or skip', 'señal'],
    ['feed', 'the list of posts or videos an app shows you, often picked by AI', 'feed / muro'],
    ['engagement', 'how much people watch, click, like and share', 'interacción'],
    ['filter bubble', 'when a feed keeps showing you the same kind of content, so you miss other views', 'burbuja de filtro'],
    ['personalized', 'changed to fit one person', 'personalizado']],
  frames: ['The app recommended this because ___.', 'One signal the app uses is ___.', 'A filter bubble is ___.', 'To take control of my feed, I can ___.'],
  recap: 'Recommendation systems predict what you will click from signals like watch time, likes, skips, searches and similar users. Many are built for engagement, which keeps you watching for ads. Feeds can turn into filter bubbles. Take control with "Not interested," new searches, settings, turning off autoplay and noticing how you feel.',
  challenges: [
    { t: 'mc', q: 'What is a <b>recommendation system</b>?',
      a: ['A list of rules your teacher writes', 'An AI that predicts what you will want to watch, read or buy next', 'A search bar', 'A type of password'], c: 1,
      why: 'Recommendation systems predict what you will click next, using data about you and people like you.' },
    { t: 'multi', q: 'Which of these are <b>signals</b> a video app can use? Choose all that apply.',
      a: ['How long you watch each video', 'Videos you skip after 2 seconds', 'What you search for', 'What people similar to you watch', 'What you are thinking but never type or click'],
      c: [0, 1, 2, 3], why: 'Watch time, skips, searches and similar users are all signals. Apps can\'t read your thoughts, but they learn a lot from what you do.' },
    { t: 'mc', q: 'Many free apps earn money from ads. What are their recommendation systems often built to do?',
      a: ['Show you the most true information', 'Keep you watching as long as possible (engagement)', 'Help you finish homework', 'Show every video equally'], c: 1,
      why: 'More time watching means more ads shown. That goal, engagement, shapes what the AI recommends.' },
    { t: 'order', q: 'Put the steps of a filter bubble in order.',
      items: ['You watch a few videos about one topic', 'The app predicts you like that topic', 'Your feed shows more of that topic', 'You watch even more of it', 'Your feed is now mostly one kind of video'],
      why: 'Each watch makes the prediction stronger, which shows more of the same, which leads to more watching: a loop that narrows your feed.' },
    { t: 'mc', scene: { post: { user: '@NewsNow', ad: 'Recommended for you', text: 'SHOCKING!!! You won\'t BELIEVE what this celebrity said 😡😡', likes: 98000 } },
      q: 'Why might a feed push posts like this one?',
      a: ['Because it is the most accurate news', 'Shocking or angry posts get lots of clicks and comments, which counts as engagement', 'Because celebrities pay all apps', 'Because the post is short'], c: 1,
      why: 'Strong emotions get clicks. A system built for engagement may promote them, even if they are misleading or make you upset.' },
    { t: 'sort', q: 'Does each action help you <b>take control</b> of your feed, or <b>feed the bubble</b>?', bins: ['Takes control', 'Feeds the bubble'],
      items: [['Tapping "Not interested" on videos you don\'t want', 0], ['Watching every autoplay video to the end', 1], ['Searching for a new hobby on purpose', 0],
        ['Rewatching angry videos you dislike', 1], ['Turning off autoplay', 0], ['Following accounts with different views', 0]],
      why: 'Your actions are signals. "Not interested," new searches, autoplay off and new follows change predictions. Rewatching and endless autoplay strengthen the bubble.' },
    { t: 'type', q: 'When a feed keeps showing you the same kind of content so you miss other views, it is called a filter ___.', ans: ['bubble', 'a bubble'], ph: 'one word',
      hint: 'Think of soap.',
      why: 'A filter bubble: the feed filters out everything except one kind of content.' },
    { t: 'mc', q: 'Priya watched three videos about a diet. Now her feed is full of extreme diet videos that make her feel bad about herself. What is the best step?',
      a: ['Keep watching to see what happens', 'Tap "Not interested," unfollow, search for other topics and talk to a trusted adult if she feels bad', 'Delete her phone', 'Share them with friends'], c: 1,
      why: 'She can change the signals she sends, and her feelings matter. Talking to a trusted adult is smart when content makes her feel bad.' },
    { t: 'spot', title: 'Why am I seeing this?', q: 'A made-up app explains Leo\'s recommendations. Tap every reason that comes from Leo\'s <b>own actions</b>.',
      lines: ['You watched 14 soccer videos this week', 'Popular in your area', 'You searched "how to juggle a ball"', 'People who like the same music as you watch this', 'You liked a video from this channel', 'Sponsored by SportZone'],
      c: [0, 2, 4], hint: 'Look for things Leo did himself: watched, searched, liked.',
      why: 'Watching, searching and liking are Leo\'s own signals. Location popularity, similar users and sponsors are other reasons apps use.' },
    { t: 'mc', q: 'Two classmates search the same question on a video app but see different results. Why?',
      a: ['One of their phones is broken', 'The results are personalized from each person\'s past activity', 'The app is random', 'Only one of them searched correctly'], c: 1,
      why: 'Personalized feeds and results use your own history, so two people can see very different things.' },
    { t: 'multi', q: 'Which are good questions to ask yourself about your feed? Choose all that apply.',
      a: ['How do I feel after scrolling?', 'Am I seeing different views, or just one side?', 'Did I choose this, or did autoplay choose it?', 'How can I get even more of the same?'],
      c: [0, 1, 2], why: 'Checking your feelings, the variety of views and who is choosing helps you stay in control.' },
    { t: 'mc', q: 'Which statement about recommendation systems is true?',
      a: ['They show you what is best for you', 'They predict what you will click, which is not always what is true or good for you', 'They never use your data', 'They only work on shopping apps'], c: 1,
      why: 'They predict clicks and watch time. That is not the same as truth, kindness or what is good for you.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What does a recommendation system predict?","a":["The weather","What you will click or watch next","Your password","Your grades"],"c":1},
    {"q":"Which is a signal?","a":["Your thoughts","How long you watch a video","Your dreams","Nothing"],"c":1},
    {"q":"A filter bubble is…","a":["a soap bubble","when your feed shows mostly one kind of content","a broken app","a privacy setting"],"c":1},
    {"q":"Which action takes control of your feed?","a":["Watching every autoplay video","Tapping \"Not interested\"","Rewatching angry videos","Never searching"],"c":1}
  ] } }
});
})(typeof window !== "undefined" ? window.AIF : globalThis.AIF);
