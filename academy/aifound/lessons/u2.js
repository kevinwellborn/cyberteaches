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
  teacher: {
    overview: 'Students learn why builders hold back a test set, calculate accuracy, and spot overfitting: a model that memorizes its training data and fails on new examples. They compare training and test scores, find unfair tests (leaked data, too small, too easy), and turn an accuracy percent into a count of real-world mistakes.',
    objectives: ['Explain the purpose of a training set and a test set.', 'Calculate accuracy from correct and total predictions.', 'Identify overfitting from a gap between training and test scores.', 'Judge whether a test set is fair.'],
    skills: [['Data literacy', 'calculate and interpret accuracy'], ['AI literacy', 'explain training, testing and overfitting'], ['Critical thinking', 'spot an unfair or too-small test']],
    csta: ['2-DA-09', '3A-DA-12', '3B-AP-08'], cte: ['5.0', '4.0', '10.0'],
    wida: ['explain to a partner why studying the exact test questions is not fair, using "It is not fair because ___"', 'calculate accuracy aloud using "___ out of ___ is ___ percent"', 'write a short report sentence about a model using the frames'],
    warmup: { title: 'The leaked test', scene: { note: 'A friend got the exact test questions\nand answers yesterday and scored 100%.\nDid they learn the material? How could the teacher find out?' },
      prompt: 'Discuss with a partner, then share one way the teacher could really check learning.', reveal: 'Give new questions they have never seen. AI builders do the same thing: they test models on a hidden test set.' },
    teach: [
      { kicker: 'Big idea', title: 'Train on some, test on the rest', cards: [['Training set', 'About 80%: the model learns from it'], ['Test set', 'About 20%: hidden until the end'], ['Why', 'Check on examples it has never seen'], ['Never mix', 'Leaked test data = fake score']], note: 'Draw a bar split 80/20 on the board.' },
      { kicker: 'Math', title: 'Accuracy', html: '<p><b>accuracy = correct ÷ total</b></p><p>45 of 50 right → 45 ÷ 50 = 0.9 = <b>90%</b></p><p>90% accuracy on 1,000 photos = about 100 mistakes.</p>', note: 'Do two more examples together: 18 of 20, 30 of 40.' },
      { kicker: 'Careful', title: 'Overfitting', cards: [['Memorizing', 'Great on training data'], ['Not learning', 'Poor on new data'], ['Clue', 'Big gap between scores'], ['Fix', 'More varied data, simpler model']], note: 'Use the red blanket example.' },
      { kicker: 'Fair test', title: 'Can we trust the score?', cards: [['Hidden', 'Never trained on'], ['Big enough', '10 examples can be lucky'], ['Realistic', 'Same variety as real life'], ['Not too easy', 'Include messy, tricky cases']], note: 'Ask: what would a fair test look like for a voice assistant?' }
    ],
    guided: { title: 'Trust the score?', items: [['99% training, 60% test', 'No: overfitting'], ['88% training, 86% test, 5,000 test examples', 'Yes: it learned the pattern'], ['100% on a 6-photo test', 'Not yet: test too small'], ['95% test, but test photos were also used to train', 'No: the test leaked']] },
    misconceptions: ['"A high training score means a great model." Only the test score on new data shows real learning.', '"100% accuracy is always good." It may mean a tiny or leaked test.', '"90% accurate means almost no mistakes." On thousands of examples, 10% wrong is a lot of mistakes.'],
    career: 'Machine learning engineers and quality assurance testers design test sets and decide whether a model is ready. Their test reports decide whether an app launches.',
    exit: { scene: { table: [['', 'Training', 'Test'], ['Model X', '97%', '70%']] },
      qs: ['What is happening with Model X? How do you know?', 'A model got 36 of 40 right. What is its accuracy?', 'Why must the test set be hidden from training?'], a: 'Overfitting: it does much worse on new test data than on training data · 90% · so the score shows how it does on new examples, not memory.' },
    classwork: {
      A: { title: 'Calculate the accuracy', skill: 'Data literacy', instr: 'Calculate each accuracy and decide if you trust the result.', cols: ['Test result', 'Accuracy', 'Trust it? Why?'],
        rows: [['45 correct out of 50', '90%', 'Mostly: decent test size'], ['8 correct out of 10', '80%', 'Not yet: the test is very small'], ['300 correct out of 400', '75%', 'Yes, but it makes many mistakes'],
          ['950 correct out of 1,000', '95%', 'Yes, if the test was hidden and realistic'], ['20 correct out of 20, test photos also used in training', '100%', 'No: the test leaked']] },
      B: { title: 'Model report card', skill: 'Critical thinking', scene: { table: [['Model', 'Training score', 'Test score'], ['SpeedyBot', '100%', '58%'], ['SteadyBot', '90%', '88%']] },
        qs: [['Which model would you choose for a real app? Explain using the words overfitting and test set.', 3, 'SteadyBot. SpeedyBot is overfitting: it memorized its training data (100%) but does badly on the test set of new examples (58%). SteadyBot does about as well on new data, so it learned the real pattern.'], ['What could the SpeedyBot team do to fix it?', 2, 'Use more and more varied training data, use a simpler model, and keep testing on a hidden test set.']] },
      C: { title: 'Design a fair test', skill: 'AI literacy', instr: 'A team built an app that recognizes 10 kinds of trees from leaf photos. Answer each question.',
        items: [['How should they split the data?', 'About 80% for training and 20% for a hidden test set, split before training.'], ['What should be in the test set?', 'Leaf photos from many places, seasons, lighting and cameras, including messy photos.'], ['If accuracy is 90%, how many of 500 real photos will be wrong?', 'About 50.']] },
      D: [
        { q: 'What is the test set used for?', a: ['Teaching the model', 'Checking the model on new examples', 'Storing passwords', 'Making the model bigger'], c: 1 },
        { q: '30 correct out of 40 is what accuracy?', a: ['30%', '75%', '40%', '70%'], c: 1 },
        { q: 'A model scores 99% on training data and 55% on test data. This is…', a: ['great learning', 'overfitting', 'a fair test', 'too much data'], c: 1 },
        { q: 'Which test set can you trust most?', a: ['10 easy photos', '2,000 varied photos never used in training', 'The training photos again', '5 photos from the internet'], c: 1 }
      ],
      reflect: ['Have you ever memorized something for a test instead of really learning it? How is that like overfitting?', 'Answers vary. Look for the connection: memorizing works on the exact questions but fails on new ones, just like an overfit model.'],
      E: { pics: [['📚🔒 Data kept hidden to check the model:', ['test set', 'password', 'label'], 0], ['✅✅✅❌ 3 out of 4 right is 75%', ['accuracy', 'overfitting', 'privacy'], 0]],
        bank: ['training set', 'accuracy', 'overfitting', 'memorize'], frames: [['The model learns from the ___.', 'training set'], ['Correct ÷ total is the ___.', 'accuracy'], ['Doing great on training data but badly on new data is ___.', 'overfitting'], ['To ___ is to remember answers without understanding.', 'memorize']] }
    }
  }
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
  teacher: {
    overview: 'Students learn the two kinds of AI mistakes: false positives (false alarms) and false negatives (misses). They read a results table, compute accuracy from it, and decide which mistake matters more in different situations, from smoke alarms to cheating detectors. They meet the threshold trade-off and the idea that one accuracy number can hide who is hurt.',
    objectives: ['Define and identify false positives and false negatives.', 'Read a 2-by-2 results table and compute accuracy.', 'Decide which mistake is worse in a situation and explain who is affected.', 'Explain how changing a threshold trades one mistake for another.'],
    skills: [['Data literacy', 'read a results table'], ['Ethics', 'weigh harms of different mistakes'], ['Critical thinking', 'look past a single accuracy number']],
    csta: ['3A-IC-24', '2-IC-21', '3A-DA-12'], cte: ['5.0', '8.0', '4.0'],
    wida: ['sort mistake cards as false alarm or miss with a partner using "The AI said ___, but really ___"', 'debate orally which mistake is worse for a smoke alarm using "A ___ is worse because ___"', 'write two sentences explaining a threshold using the word bank'],
    warmup: { title: 'The car alarm', scene: { note: 'A car alarm goes off every time a cat walks by.\nAnother car alarm stays quiet during a real break-in.\nWhich alarm is worse? Why?' },
      prompt: 'Vote, then explain your choice to a partner.', reveal: 'Both are mistakes: a false alarm and a miss. Which is worse depends on who gets hurt. Today we name these two mistakes.' },
    teach: [
      { kicker: 'Two mistakes', title: 'False alarms and misses', cards: [['False positive', 'AI says YES, really NO'], ['Example', 'Teacher\'s email sent to spam'], ['False negative', 'AI says NO, really YES'], ['Example', 'Scam email in your inbox']], note: 'Have students invent one example of each.' },
      { kicker: 'Table', title: 'Count all four outcomes', html: '<p>Rows = what is real. Columns = what the AI said.</p><p>Two boxes are right ✅, two are mistakes ❌.</p><p>Accuracy = right boxes ÷ all boxes.</p>', note: 'Fill in a table together with numbers from the class (for example, a guessing game).' },
      { kicker: 'Which is worse?', title: 'It depends who gets hurt', cards: [['Smoke alarm', 'A miss is worse'], ['Cheating detector', 'A false alarm is worse'], ['Medical test', 'A miss is usually worse'], ['Always', 'A human checks big decisions']], note: 'Ask students to argue the opposite side for one case.' },
      { kicker: 'Trade-off', title: 'The threshold dial', cards: [['More sensitive', 'Fewer misses, more false alarms'], ['Less sensitive', 'Fewer false alarms, more misses'], ['Choose', 'Based on which mistake hurts more'], ['Check groups', 'Who gets the mistakes?']], note: 'Preview the Unit 2 lab where students move a threshold themselves.' }
    ],
    guided: { title: 'False positive or false negative?', items: [['Face unlock opens for your cousin', 'False positive'], ['A fire alarm stays silent during a fire', 'False negative'], ['A spam filter blocks your friend\'s party invite', 'False positive'], ['A weather alert misses a real storm', 'False negative']] },
    misconceptions: ['"All mistakes are equally bad." Which mistake is worse depends on who is harmed.', '"Accuracy tells you everything." It hides the kind of mistakes and who gets them.', '"We can just set the AI to never make mistakes." Moving the threshold trades one kind of mistake for the other.'],
    career: 'Data scientists choose thresholds and report both kinds of mistakes. Product managers and ethics reviewers decide which mistake is acceptable for the people using the product.',
    exit: { scene: { table: [['', 'AI says FIRE', 'AI says NO FIRE'], ['Real fire', '9', '1'], ['No fire', '20', '70']] },
      qs: ['How many false alarms and how many misses?', 'Which of those mistakes is worse here? Why?', 'Should this alarm be more or less sensitive?'], a: '20 false alarms, 1 miss · the miss: a real fire was not detected, which could hurt people · more sensitive (or at least not less), because misses are dangerous.' },
    classwork: {
      A: { title: 'Name the mistake', skill: 'AI literacy', instr: 'Write false positive or false negative, and who could be hurt.', cols: ['What happened', 'Type of mistake', 'Who could be hurt'],
        rows: [['A bank AI blocks your real purchase as "fraud"', 'False positive', 'You: your card stops working'], ['A health app misses signs of an illness', 'False negative', 'The patient: no early treatment'], ['A pool camera misses a swimmer in trouble', 'False negative', 'The swimmer'],
          ['A school filter blocks a homework website', 'False positive', 'Students who need the website'], ['A door camera lets in a stranger as "family"', 'False positive', 'The family: safety risk']] },
      B: { title: 'Read the table', skill: 'Data literacy', scene: { table: [['', 'AI says SICK', 'AI says HEALTHY'], ['Really sick', '18', '2'], ['Really healthy', '8', '72']] },
        qs: [['Find the number of false positives, false negatives, and the accuracy.', 3, 'False positives: 8 (said sick, really healthy). False negatives: 2 (said healthy, really sick). Accuracy: (18 + 72) ÷ 100 = 90%.'], ['Which mistake is worse for this health test, and what should doctors do about it?', 2, 'False negatives are worse: sick people are sent home. Doctors should make the test more sensitive and double-check results, and keep a doctor in the loop.']] },
      C: { title: 'Set the dial', skill: 'Ethics', instr: 'Would you make each AI more sensitive or less sensitive? Explain.',
        items: [['An AI that warns lifeguards about swimmers in trouble', 'More sensitive: a miss could cost a life; false alarms are only annoying.'], ['An AI that suspends game accounts for cheating', 'Less sensitive (and a human check): false alarms punish honest players.'], ['An AI that suggests videos', 'It does not matter much: low stakes either way.']] },
      D: [
        { q: 'A false positive is…', a: ['a miss', 'a false alarm', 'a correct answer', 'a type of data'], c: 1 },
        { q: 'Which is a false negative?', a: ['A spam filter blocks a real email', 'A smoke alarm misses a real fire', 'A camera spots a real cat', 'A filter allows a real email'], c: 1 },
        { q: 'Making an alarm more sensitive usually causes…', a: ['more false alarms', 'more misses', 'no mistakes', 'slower alarms'], c: 0 },
        { q: 'For a cheating detector, what should happen after a flag?', a: ['Automatic zero', 'A teacher checks the evidence', 'Nothing', 'Ban the student'], c: 1 }
      ],
      reflect: ['Think of an AI or alarm in your life. Which mistake would bother you more: a false alarm or a miss? Why?', 'Answers vary. Look for a clear example, a named mistake type, and a reason based on who is affected.'],
      E: { pics: [['🔔🍞 The alarm rings for toast, not a fire:', ['false positive', 'false negative', 'accuracy'], 0], ['🔥🔕 The alarm stays quiet during a real fire:', ['false negative', 'false positive', 'label'], 0]],
        bank: ['threshold', 'trade-off', 'error', 'sensitive'], frames: [['The cut-off point is the ___.', 'threshold'], ['More of one thing means less of another: a ___.', 'trade-off'], ['A mistake is also called an ___.', 'error'], ['A very ___ alarm rings often.', 'sensitive']] }
    }
  }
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
  teacher: {
    overview: 'Students learn what AI bias is, where it comes from (missing or unbalanced data, unfair past decisions, design choices), why a strong overall accuracy can hide a group the AI fails, and how teams reduce bias. Real-world patterns such as soap dispensers, voice assistants and hiring tools are described in general, made-up terms.',
    objectives: ['Define AI bias and recognize examples.', 'Trace bias back to data and design.', 'Explain why accuracy must be checked for each group.', 'Describe steps that reduce bias.'],
    skills: [['Ethics', 'recognize unfair outcomes and their causes'], ['Data literacy', 'compare results across groups'], ['Communication', 'propose fixes with reasons']],
    csta: ['2-IC-21', '3A-IC-25', '3A-IC-24'], cte: ['8.0', '9.0', '5.0'],
    wida: ['compare a two-group results table with a partner using "Group ___ has lower accuracy because ___"', 'explain orally a fix for a biased app using the frames', 'write a short paragraph about bias using the word bank'],
    warmup: { title: 'Designed for whom?', scene: { note: 'Think of something that did not work well for you:\na glove too big, a game too hard for left-handers,\na door too heavy. Who was it designed for?' },
      prompt: 'Share an example. Who was left out when it was designed?', reveal: 'When designers leave groups out, products work worse for them. AI is the same, and it learns who was left out from the data.' },
    teach: [
      { kicker: 'Big idea', title: 'What is AI bias?', cards: [['Bias', 'Leaning unfairly'], ['AI bias', 'Works better for some groups'], ['Not on purpose', 'Copies patterns in data'], ['Big scale', 'Millions of decisions']], note: 'Stress: AI bias is usually an accident, but it still causes real harm.' },
      { kicker: 'Causes', title: 'Where bias comes from', cards: [['Missing data', 'Some groups left out'], ['Unbalanced data', 'Few examples of some groups'], ['Unfair history', 'Old unfair choices in the data'], ['Design choices', 'What builders test and measure']], note: 'Show the Group A / Group B table and ask what happened.' },
      { kicker: 'Look closer', title: 'Check every group', html: '<p>Overall accuracy: <b>94%</b>.</p><p>Group A: 97% · Group B: 78%.</p><p>The overall number hid the problem.</p>', note: 'Do a quick class example with invented numbers.' },
      { kicker: 'Fix it', title: 'Making AI fairer', cards: [['Balanced data', 'Include everyone who will use it'], ['Test each group', 'Not just the total'], ['Diverse teams', 'More people notice problems'], ['Report + review', 'Users report, humans check']], note: 'Preview the Unit 2 lab: students fix an unfair model.' }
    ],
    guided: { title: 'Bias or not?', items: [['An app understands one accent much better than others', 'Bias: unbalanced voice data'], ['A calculator gives everyone the same answer', 'Not bias: a regular program'], ['A hiring AI copies years of one-sided hiring', 'Bias: unfair history in the data'], ['A camera spots everyone equally well in tests of every group', 'Fair results (keep checking)']] },
    misconceptions: ['"Computers can\'t be biased because they are just math." They learn the patterns, including unfair ones, in their data.', '"High overall accuracy means the AI is fair." It can hide a group the AI fails.', '"Bias only happens if someone is mean." Most AI bias comes from missing data and unchecked design choices.'],
    career: 'Responsible AI specialists and fairness researchers test models for bias and design fixes. User researchers make sure products are tested with many kinds of people.',
    exit: { scene: { table: [['Group', 'Accuracy'], ['Speakers of accent A', '95%'], ['Speakers of accent B', '70%']] },
      qs: ['Is this voice app biased? How do you know?', 'What probably caused it?', 'Name one fix.'], a: 'Yes: it works much worse for accent B · too few accent B recordings in the training data · collect more accent B data with permission, retrain, test each group.' },
    classwork: {
      A: { title: 'Find the cause', skill: 'Ethics', instr: 'For each case, write the likely cause of bias and one fix.', cols: ['Case', 'Likely cause', 'One fix'],
        rows: [['A face filter works poorly on darker skin', 'Few darker-skin photos in training', 'Collect balanced photos and test each group'], ['A voice app misunderstands kids', 'Trained mostly on adult voices', 'Add kids\' voices with permission'], ['A hiring AI rates one group lower', 'Trained on unfair past hiring', 'Remove unfair patterns, human review'],
          ['A fitness app\'s step counter is less accurate for wheelchair users', 'No wheelchair users in testing', 'Include and test with wheelchair users'], ['A translation app always makes doctors "he"', 'Stereotypes in the text it learned from', 'Fix outputs and balance the training text']] },
      B: { title: 'The library helper', skill: 'Data literacy', scene: { table: [['Group', 'Questions in training', 'Correct answers in test'], ['English speakers', '18,000', '93%'], ['Spanish speakers', '2,000', '74%']] },
        qs: [['Explain the problem using the words bias and balanced.', 3, 'The library helper AI is biased: it answers Spanish speakers much less accurately (74% versus 93%). The training data was not balanced: it had 18,000 English questions but only 2,000 Spanish ones.'], ['Describe two fixes.', 2, 'Collect many more Spanish questions (with permission) and retrain; test accuracy for each language before launching; include Spanish speakers on the testing team.']] },
      C: { title: 'Ask the right questions', skill: 'Communication', instr: 'Write one question a team should ask about each part of building an AI to find bias.',
        items: [['Data', 'Does our data include everyone who will use this, in fair amounts?'], ['Testing', 'What is the accuracy for each group, not just overall?'], ['After launch', 'How can people report a problem, and who checks big decisions?']] },
      D: [
        { q: 'What usually causes AI bias?', a: ['The AI\'s feelings', 'Missing or unbalanced data', 'Too much electricity', 'Fast computers'], c: 1 },
        { q: 'Why test accuracy for each group?', a: ['To make the model faster', 'The overall score can hide a group the AI fails', 'It is not needed', 'To use more data'], c: 1 },
        { q: 'Which is a fix for bias?', a: ['Use less data', 'Collect balanced data and retest', 'Hide the results', 'Only test on the builders'], c: 1 },
        { q: 'Why can AI bias affect many people?', a: ['AI makes many decisions quickly', 'AI is always wrong', 'People cannot use AI', 'It cannot'], c: 0 }
      ],
      reflect: ['Why does it matter who is on the team that builds an AI? Give an example.', 'Answers vary. Look for the idea that diverse teams notice problems others miss, with an example such as accents, skin tones, disabilities or languages.'],
      E: { pics: [['⚖️ Treating people equally is being…', ['fair', 'biased', 'fast'], 0], ['🧑🏻🧑🏽🧑🏿👵👦 Data with many kinds of people is…', ['diverse', 'empty', 'secret'], 0]],
        bank: ['bias', 'balanced', 'group', 'fair'], frames: [['Leaning unfairly is called ___.', 'bias'], ['Data with fair amounts of each group is ___.', 'balanced'], ['People who share something form a ___.', 'group'], ['We want AI to be ___ to everyone.', 'fair']] }
    }
  }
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
  teacher: {
    overview: 'Students learn that feeds are predictions made by recommendation systems from signals like watch time, likes, skips, searches and similar users. They connect engagement to ad money, see how filter bubbles form, and practice concrete ways to take back control. This closes Unit 2 by connecting how machines learn to the AI students meet every day.',
    objectives: ['Explain how recommendation systems use signals to predict what you will click.', 'Connect engagement goals to the content feeds promote.', 'Describe how a filter bubble forms.', 'Use settings and habits to shape a feed on purpose.'],
    skills: [['AI literacy', 'explain how a recommendation system works'], ['Media literacy', 'notice filter bubbles and engagement bait'], ['Self-management', 'take control of a feed']],
    csta: ['3A-IC-29', '2-IC-20', '3A-IC-24'], cte: ['4.0', '8.0', '2.0'],
    wida: ['list signals an app uses with a partner, using "The app knows I ___"', 'explain orally the steps of a filter bubble in order', 'write two habits to take control of a feed using the word bank'],
    warmup: { title: 'Why this video?', scene: { note: 'Open a video or music app in your mind.\nWhat is the first thing it shows you?\nWhy do you think it picked that for you?' },
      prompt: 'Write the first three recommendations you remember and guess why each was picked.', reveal: 'The app predicted those from your signals: what you watched, liked, skipped and searched, plus what similar people enjoyed.' },
    teach: [
      { kicker: 'Big idea', title: 'Your feed is a prediction', cards: [['Recommendation system', 'Predicts your next click'], ['Signals', 'Watch time, likes, skips, searches'], ['Similar users', 'People like you liked this'], ['Personalized', 'Your feed is different from mine']], note: 'Ask two students to describe their feeds. How different are they?' },
      { kicker: 'Goal', title: 'Built for engagement', cards: [['Free app', 'Earns money from ads'], ['Engagement', 'More watching = more ads'], ['Strong emotions', 'Shocking posts get clicks'], ['Not the same as', 'True, kind or good for you']], note: 'Connect to Digital Citizenship lessons on screen time if your class took them.' },
      { kicker: 'Loop', title: 'Filter bubbles', cards: [['Watch', 'A few videos on one topic'], ['Predict', 'You like that topic'], ['Show more', 'Feed fills with it'], ['Bubble', 'Other views disappear']], note: 'Draw the loop as a circle on the board.' },
      { kicker: 'Control', title: 'Vote on purpose', cards: [['Not interested', 'Teach the feed what you don\'t want'], ['Search new things', 'Break the bubble'], ['Settings', 'Autoplay off, check history'], ['Feelings check', 'How do I feel after scrolling?']], note: 'Have students write one change they will try this week.' }
    ],
    guided: { title: 'What signal?', items: [['You watched a cooking video to the end', 'Watch time: you like cooking'], ['You skipped a video after 1 second', 'Skip: you didn\'t like it'], ['Your friends with similar taste liked a song', 'Similar users'], ['You searched "dog tricks"', 'Search: interest in dogs']] },
    misconceptions: ['"My feed shows what is popular." It shows what the AI predicts YOU will click.', '"The feed is neutral." It is built toward goals like engagement.', '"I can\'t change my feed." Your actions are signals, so you can shape it.'],
    career: 'Recommendation engineers build feeds. Trust and safety and well-being teams study how feeds affect users and push for healthier designs.',
    exit: { scene: { post: { user: '@FeedFlow', ad: 'Recommended for you', text: 'Because you watched 9 prank videos: 30 more prank videos', likes: 0 } },
      qs: ['What signal caused this recommendation?', 'What could happen if this keeps going?', 'Name two ways to change the feed.'], a: 'Watching 9 prank videos (watch history) · a filter bubble: the feed becomes mostly pranks · tap "Not interested," search other topics, turn off autoplay, unfollow.' },
    classwork: {
      A: { title: 'Signals detective', skill: 'AI literacy', instr: 'Name the signal and what the app predicts from it.', cols: ['What you did', 'Signal', 'What the app predicts'],
        rows: [['Watched 5 basketball videos to the end', 'Watch time', 'You like basketball'], ['Skipped every cooking video', 'Skips', 'You don\'t like cooking'], ['Searched "learn guitar"', 'Search', 'You want guitar videos'],
          ['Liked a funny cat video', 'Like', 'You like funny animal videos'], ['Your friends with similar taste watched a new show', 'Similar users', 'You may like the show too']] },
      B: { title: 'Burst the bubble', skill: 'Media literacy', scene: { post: { user: '@FeedFlow', ad: 'Recommended for you', pic: '😡📰😡', text: 'Because you watched "Why everyone is WRONG about video games" (x6): 22 more angry videos about video games', likes: 0 } },
        qs: [['Explain how this feed turned into a filter bubble. Use the words signal and engagement.', 3, 'Watching six angry videos sent strong signals that the user likes this topic and tone. The system, built for engagement, showed more angry videos because they keep people watching, so the feed narrowed to one view.'], ['Give three specific actions to change this feed.', 2, 'Tap "Not interested" on these videos, search for other topics or other views on purpose, turn off autoplay, unfollow channels, or clear watch history.']] },
      C: { title: 'Design a healthier feed', skill: 'Self-management', instr: 'You are designing a video app for students. Answer each question.',
        items: [['What goal would your recommendation system have instead of only engagement?', 'For example: helping students learn, feel good and see different views.'], ['What setting would you give users?', 'For example: autoplay off by default, a daily time reminder, a "show me something new" button.'], ['How would you explain recommendations?', 'A "Why am I seeing this?" button that lists the signals used.']] },
      D: [
        { q: 'What does a recommendation system predict?', a: ['The weather', 'What you will click or watch next', 'Your password', 'Your grades'], c: 1 },
        { q: 'Which is a signal?', a: ['Your thoughts', 'How long you watch a video', 'Your dreams', 'Nothing'], c: 1 },
        { q: 'A filter bubble is…', a: ['a soap bubble', 'when your feed shows mostly one kind of content', 'a broken app', 'a privacy setting'], c: 1 },
        { q: 'Which action takes control of your feed?', a: ['Watching every autoplay video', 'Tapping "Not interested"', 'Rewatching angry videos', 'Never searching'], c: 1 }
      ],
      reflect: ['Look at how you use one app. What signals are you sending? Is there anything you want to change?', 'Answers vary. Look for real signals (watch time, likes, searches) and a specific change.'],
      E: { pics: [['📱▶️▶️▶️ The list of videos an app shows you is your…', ['feed', 'password', 'label'], 0], ['🫧🛹🛹 Seeing the same kind of video over and over:', ['filter bubble', 'false alarm', 'test set'], 0]],
        bank: ['signal', 'engagement', 'personalized', 'recommendation'], frames: [['A clue the app collects about me is a ___.', 'signal'], ['Watching, liking and sharing is called ___.', 'engagement'], ['My feed is changed just for me: it is ___.', 'personalized'], ['"You might like this" is a ___.', 'recommendation']] }
    }
  }
});
})(typeof window !== "undefined" ? window.AIF : globalThis.AIF);
