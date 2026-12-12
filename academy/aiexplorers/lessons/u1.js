// AI Explorers Classroom Edition · Unit 1: What Is AI? All writing is original CyberTeaches content.
// Middle school (grades 6 to 8), no coding needed in this unit.
// Challenge types: mc, multi, sort, order, spot, type (see academy/aiolympiad/lessons/u1.js for the full list, including code).
// Scenes: note, table, chat, code (pseudocode), py, and pix (a grid of pixels, added for this course: pix = rows of
// numbers 0-255 or [r, g, b]; nums: true shows the numbers, nums: 'only' shows numbers without color).
// q/a/items text is raw HTML. teacher.classwork.D = extra multiple-choice questions used in the Unit 1 review quiz.
(function(AIX){

AIX.lesson({
  id: '1.1', title: 'AI Is All Around You', tagline: 'What AI is, where you already use it, and what it can and cannot do',
  goal: 'Explain what artificial intelligence is, find AI in everyday life, and tell what today\'s AI is good at and where it makes mistakes.',
  learn: [
    { h: 'What is AI?', html: `<p><b>Artificial intelligence (AI)</b> is a computer system that does a job we usually think needs a human brain, like recognizing a face, understanding speech or suggesting a song you might like.</p>
      <p>AI is not magic and it is not alive. Under the hood it is <b>math and data</b>: the computer finds <b>patterns</b> in lots of examples and uses them to make a <b>prediction</b>, which is a smart guess.</p>`,
      tip: 'A quick test: does the computer make a guess based on patterns it found? Then it is probably AI. Does it only follow the same steps every time? Then it probably is not.' },
    { h: 'AI in your day', html: `<p>You may use AI many times before lunch:</p>
      <ul><li><b>Face unlock</b> on a phone recognizes your face.</li>
      <li><b>Video and music apps</b> recommend what to watch or hear next.</li>
      <li><b>Voice assistants</b> turn your speech into words and answer questions.</li>
      <li><b>Maps apps</b> predict traffic and the fastest way to go.</li>
      <li><b>Spam filters</b> guess which emails are junk.</li>
      <li><b>Chatbots</b> write answers to questions you type.</li></ul>
      <p>A calculator, a light switch and a microwave timer are not AI. They do exactly what they were built to do, the same way every time.</p>` },
    { h: 'What AI can and cannot do', html: `<p>Today's AI is great at <b>finding patterns fast</b> in huge amounts of data, far more than a person could ever look at.</p>
      <p>But each AI system does a <b>narrow</b> job. A chess AI cannot drive a car. AI does not have feelings, and it can be <b>confidently wrong</b>: a chatbot can make up a fact and say it like it is true.</p>
      <p>The talking robots in movies that think about everything are science fiction, not today's AI.</p>`,
      scene: { chat: [['You', 'How many legs does a spider have?', true], ['ChatBot', 'A spider has 6 legs.']] },
      tip: 'Spiders have 8 legs. The bot sounded sure, and it was wrong. Always check important facts.' },
    { h: 'Using AI wisely', html: `<ul><li><b>Check it.</b> AI can be wrong. Look up important facts in a trusted source.</li>
      <li><b>Protect your privacy.</b> Do not type your full name, address, phone number or passwords into an AI tool.</li>
      <li><b>Be honest.</b> Follow your school's rules about when you may use AI for schoolwork.</li></ul>` }
  ],
  vocab: [['artificial intelligence (AI)', 'a computer system that does a job we usually think needs a human brain', 'inteligencia artificial'],
    ['pattern', 'something that repeats or follows a rule, which a computer can find in data', 'patrón'],
    ['prediction', 'a smart guess about something, based on patterns', 'predicción'],
    ['data', 'facts and examples, like numbers, words, pictures or sounds', 'datos'],
    ['recommendation', 'a suggestion an app makes, like the next video to watch', 'recomendación'],
    ['chatbot', 'an AI program that answers messages you type', 'chatbot'],
    ['narrow AI', 'AI that is built to do one kind of job', 'IA limitada'],
    ['privacy', 'keeping your personal information safe and under your control', 'privacidad']],
  frames: ['I think ___ is AI because it ___.', 'AI is good at ___, but it can make mistakes when ___.', 'Before I trust an AI answer, I should ___.'],
  recap: 'AI is a computer system that does jobs we usually think need a human brain. It finds patterns in data and makes predictions. Today\'s AI does narrow jobs, has no feelings, and can be confidently wrong, so check important facts and protect your privacy.',
  challenges: [
    { t: 'sort', q: 'Does it use AI, or does it just follow the same steps every time?', bins: ['Uses AI', 'No AI'],
      items: [['Face unlock on a phone', 0], ['A calculator', 1], ['A music app suggesting your next song', 0],
        ['A microwave timer', 1], ['A maps app predicting traffic', 0], ['A light switch', 1]],
      why: 'Face unlock, song suggestions and traffic predictions all find patterns and make guesses. The calculator, timer and switch do exactly the same thing every time.' },
    { t: 'mc', q: 'Which is the best description of artificial intelligence?',
      a: ['A computer system that does jobs we usually think need a human brain', 'Any machine that uses electricity', 'A robot that has feelings', 'A website with lots of pages'], c: 0,
      no: { 2: 'Today\'s AI does not have feelings. That is science fiction.' },
      why: 'AI systems do jobs like recognizing faces or understanding speech. They use math and data, not feelings.' },
    { t: 'mc', q: 'AI finds patterns in data and uses them to make a smart guess. What is that smart guess called?',
      a: ['A prediction', 'A password', 'A pixel', 'A program crash'], c: 0,
      why: 'A prediction is a guess based on patterns, like "this email is probably spam" or "you will probably like this song."' },
    { t: 'type', q: 'You watched three cooking videos, and now the app keeps showing you cooking videos. In one word, what did the AI find in what you watched?', ans: ['pattern', 'a pattern', 'patterns'], ph: 'one word',
      hint: 'It is the word for something that repeats.', why: 'The app found a pattern in your viewing history and predicted you want more cooking videos.' },
    { t: 'multi', q: 'Which of these are true about today\'s AI? Choose all that apply.',
      a: ['It can be confidently wrong', 'It finds patterns in data', 'Each system usually does a narrow job', 'It has feelings', 'It is always right', 'It knows everything'], c: [0, 1, 2],
      why: 'AI finds patterns and each system does a narrow job. It has no feelings, and it can be wrong, sometimes while sounding very sure.' },
    { t: 'mc', scene: { chat: [['You', 'What is the capital of Australia?', true], ['ChatBot', 'The capital of Australia is Sydney.']] },
      q: 'The capital of Australia is Canberra. What is the best thing to do when a chatbot gives you an answer for a school report?',
      a: ['Check important facts in a trusted source', 'Copy it, because computers are never wrong', 'Ask the chatbot if it is sure, and believe whatever it says', 'Stop using the internet forever'], c: 0,
      why: 'Chatbots can make mistakes and still sound sure. Check important facts in a trusted source, like an encyclopedia or your textbook.' },
    { t: 'mc', q: 'A program plays chess better than any human. What else can it do?',
      a: ['Probably nothing else: it is narrow AI built for chess', 'Drive a car', 'Write your essay and cook dinner', 'Anything a person can do'], c: 0,
      why: 'Today\'s AI is narrow. A chess AI is built for chess and cannot drive a car or cook.' },
    { t: 'order', q: 'Put the steps in order to show how a video app makes a recommendation.',
      items: ['You watch some videos', 'The app saves what you watched', 'The AI finds patterns in your history and other viewers\' histories', 'The AI predicts what you will like next', 'The app shows you a recommended video'],
      why: 'First there is data (what you watched). The AI finds patterns, makes a prediction, and the app shows the result.' },
    { t: 'spot', title: 'Spot the myths', q: 'Some of these statements about AI are myths. Tap every statement that is NOT true.',
      lines: ['AI finds patterns in data.', 'AI is always right.', 'A chatbot can make up facts.', 'AI has feelings, just like people.', 'Face unlock is an example of AI.', 'AI can do every job a person can do.'], c: [1, 3, 5],
      hint: 'Three are myths. Think about what you learned about narrow AI and confident mistakes.',
      why: 'AI is not always right, it has no feelings, and each AI system does a narrow job, not every job.' },
    { t: 'mc', q: 'Which of these is safe to type into an AI chatbot?',
      a: ['A question about how volcanoes work', 'Your home address', 'Your password', 'Your phone number'], c: 0,
      why: 'Keep personal information private. A question about volcanoes shares nothing about you.' },
    { t: 'type', q: 'AI stands for artificial ___. Type the missing word.', ans: ['intelligence'], ph: 'the missing word',
      hint: 'It means being smart, or able to learn and think.', why: 'AI stands for artificial intelligence.' },
    { t: 'mc', q: 'Which of these is an AI making a prediction?',
      a: ['A spam filter deciding an email is probably junk', 'A clock showing 3:00', 'A light turning on when you flip the switch', 'A ruler measuring 10 centimeters'], c: 0,
      why: 'The spam filter guesses, from patterns in millions of emails, that this email is probably junk. The others just show or do a fixed thing.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which of these uses AI?', a: ['A voice assistant that understands what you say', 'A pencil sharpener', 'A doorbell', 'A paper calendar'], c: 0 },
    { q: 'What does it mean that today\'s AI is "narrow"?', a: ['Each system is built for one kind of job', 'It only works on small screens', 'It can only read short words', 'It never makes mistakes'], c: 0 },
    { q: 'A chatbot tells you a fact for your homework. What should you do?', a: ['Check it in a trusted source', 'Trust it, since AI is never wrong', 'Ignore your teacher\'s rules', 'Share your password with it'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '1.2', title: 'Rules or Learning?', tagline: 'Programs that follow rules, programs that learn from examples, and why both matter',
  goal: 'Tell a rule-based program from one that learns, explain why some problems are too hard for rules, and describe how machine learning trains on labeled examples.',
  learn: [
    { h: 'Programs that follow rules', html: `<p>Most programs follow <b>rules</b> that a person wrote, step by step. A rule often looks like <b>IF</b> something is true <b>THEN</b> do something.</p>
      <p>Rules work great when the job is clear. A thermostat does not need to learn anything: if the room is too cold, it turns on the heat.</p>`,
      scene: { code: '// A thermostat rule\nIF temperature < 68\n    heater ON\nELSE\n    heater OFF' } },
    { h: 'When rules break', html: `<p>Now try to write rules for <b>"Is this a photo of a cat?"</b></p>
      <ul><li>IF it has fur... but so do dogs.</li><li>IF it has pointy ears... but so do foxes.</li><li>IF it has whiskers... but what if the cat is facing away?</li></ul>
      <p>There are too many kinds of cats, poses, colors and backgrounds. Nobody can write rules for all of them. Handwriting, voices and faces are the same: too messy for rules.</p>` },
    { h: 'Learning from examples', html: `<p><b>Machine learning (ML)</b> is a kind of AI where the computer <b>learns the rules from examples</b> instead of a person writing them.</p>
      <ol><li>Collect lots of examples, like thousands of animal photos.</li>
      <li>Give each example its right answer, called a <b>label</b>: "cat" or "not cat".</li>
      <li><b>Train</b> the model: the computer looks for patterns that match examples to labels.</li>
      <li>The trained <b>model</b> can now make predictions on photos it has never seen.</li></ol>`,
      tip: 'A model is what the computer builds when it learns. You can think of it as the computer\'s own set of rules, made from the examples.' },
    { h: 'Testing fairly', html: `<p>How do we know a model really learned? We <b>test</b> it on new examples it did not train on, like a quiz with new questions.</p>
      <p>If we only tested it on its training examples, it could just memorize them, like a student who memorizes the answer key but cannot solve a new problem.</p>` }
  ],
  vocab: [['rule', 'an instruction a person writes, often IF something THEN do something', 'regla'],
    ['machine learning (ML)', 'AI that learns patterns from examples instead of following rules a person wrote', 'aprendizaje automático'],
    ['example', 'one piece of data the computer learns from, like one photo', 'ejemplo'],
    ['label', 'the right answer attached to an example, like "cat"', 'etiqueta'],
    ['train', 'to let a computer learn patterns from labeled examples', 'entrenar'],
    ['model', 'what the computer builds when it learns; it makes predictions', 'modelo'],
    ['test', 'to check a model on new examples it did not train on', 'probar'],
    ['memorize', 'to remember exact answers without learning the pattern', 'memorizar']],
  frames: ['This program follows rules because ___.', 'Rules would not work for ___ because ___.', 'To train a model, first you ___, then you ___.'],
  recap: 'Some programs follow rules a person wrote, like IF too cold THEN heat on. Rules break for messy problems like recognizing cats, voices or handwriting. Machine learning trains a model on many labeled examples, then tests it on new examples to make sure it learned the pattern instead of memorizing.',
  challenges: [
    { t: 'sort', q: 'Does it follow rules a person wrote, or did it learn from examples?', bins: ['Follows rules', 'Learned from examples'],
      items: [['A traffic light that changes every 60 seconds', 0], ['An app that recognizes your handwriting', 1], ['An alarm that rings at 7:00 a.m.', 0],
        ['A voice assistant that understands speech', 1], ['A thermostat that turns on below 68°F', 0], ['A photo app that finds pictures of your dog', 1]],
      why: 'Timers, alarms and thermostats follow simple rules. Handwriting, speech and dog photos are too messy for rules, so those systems learned from examples.' },
    { t: 'mc', q: 'What is machine learning?',
      a: ['AI that learns patterns from examples instead of following rules a person wrote', 'A machine that builds other machines', 'Typing rules into a computer one by one', 'A robot that goes to school'], c: 0,
      why: 'In machine learning, the computer finds the patterns itself by studying many examples.' },
    { t: 'mc', scene: { code: 'IF it is raining\n    show "Bring an umbrella"\nELSE\n    show "Have a nice day"' },
      q: 'Is this program following rules or learning from examples?', a: ['Following rules a person wrote', 'Learning from examples'], c: 0,
      why: 'A person wrote the IF and ELSE rule. The program does not learn anything new.' },
    { t: 'mc', q: 'Why is it so hard to write rules for "Is this a photo of a cat?"',
      a: ['Cats come in too many colors, poses and backgrounds for rules to cover', 'Computers cannot store photos', 'Cats are not real', 'Rules can only be about numbers'], c: 0,
      why: 'Every rule you try (fur, pointy ears, whiskers) has exceptions. There are too many cases, so we let the computer learn from examples instead.' },
    { t: 'order', q: 'Put the steps of machine learning in order.',
      items: ['Collect lots of examples', 'Add a label (the right answer) to each example', 'Train the model on the labeled examples', 'Test the model on new examples', 'Use the model to make predictions'],
      why: 'Data first, then labels, then training. Testing comes before you trust the model for real predictions.' },
    { t: 'mc', scene: { table: [['Color', 'Weight (grams)', 'Label'], ['red', '150', 'apple'], ['yellow', '120', 'banana'], ['red', '160', 'apple'], ['yellow', '115', 'banana'], ['yellow', '118', '?']] },
      q: 'A model learned from the first four fruits. What will it most likely predict for the last fruit?', a: ['banana', 'apple', 'It cannot guess'], c: 0,
      why: 'The new fruit is yellow and weighs about the same as the bananas, so the pattern says banana.' },
    { t: 'type', q: 'In machine learning, the right answer attached to each training example is called its ___. Type the word.', ans: ['label', 'a label', 'labels'], ph: 'one word',
      hint: 'It is like a name tag that says "cat" or "dog".', why: 'Each example gets a label, the right answer, so the model can learn which patterns go with which answer.' },
    { t: 'mc', q: 'Why do we test a model on examples it did NOT train on?',
      a: ['To check it learned the pattern instead of memorizing', 'To make training go faster', 'Because old examples get deleted', 'To give the model a break'], c: 0,
      why: 'A model can memorize its training examples. New examples show whether it can handle things it has never seen.' },
    { t: 'spot', title: 'Find the bad rule', mono: true, q: 'A rule-based spam filter blocked your friend\'s message: <b>"Are you free on Saturday?"</b> Tap the rule that caused it.',
      lines: ['IF sender is in your contacts THEN allow', 'IF message has the word "free" THEN block', 'IF message asks for your password THEN block', 'IF message is empty THEN block'], c: [1],
      hint: 'Which rule matches a word in your friend\'s message?',
      why: 'The rule blocks any message with "free", even a friendly one. Simple rules miss the meaning. ML spam filters learn from millions of labeled emails instead.' },
    { t: 'multi', q: 'Which jobs are a better fit for machine learning than hand-written rules? Choose all that apply.',
      a: ['Recognizing handwriting', 'Understanding spoken words', 'Recommending songs', 'Adding two numbers', 'Converting inches to centimeters', 'Ringing a bell at 3:00 p.m.'], c: [0, 1, 2],
      why: 'Handwriting, speech and taste in music are messy and full of exceptions, so ML learns them from examples. Adding, converting and timing have exact rules.' },
    { t: 'mc', q: 'After training, the computer has built something that can make predictions on new examples. What is it called?',
      a: ['A model', 'A label', 'A pixel', 'A rule book written by a person'], c: 0,
      why: 'Training builds a model. The model uses the patterns it learned to make predictions.' },
    { t: 'type', scene: { code: 'score = 65\nIF score >= 70\n    show "pass"\nELSE\n    show "try again"' },
      q: 'What will this program show? Type it exactly.', ans: ['try again'], ph: 'what it shows',
      near: ['^pass$', 'Is 65 greater than or equal to 70?'], hint: 'Check the IF: is 65 at least 70?',
      why: '65 is less than 70, so the IF is false and the program follows the ELSE: try again.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which of these follows a simple rule instead of learning?', a: ['A timer that beeps after 5 minutes', 'A photo app that recognizes faces', 'A voice assistant', 'A movie recommender'], c: 0 },
    { q: 'What does a label tell the model?', a: ['The right answer for an example', 'How big the computer is', 'The color of the screen', 'How fast to run'], c: 0 },
    { q: 'A model got every training example right but does badly on new examples. What probably happened?', a: ['It memorized instead of learning the pattern', 'It learned perfectly', 'It had too many labels', 'The computer was turned off'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '1.3', title: 'Data: Food for AI', tagline: 'Examples, features and labels, and why good data makes good AI',
  goal: 'Read a data table, name its examples, features and labels, and explain how messy or one-sided data leads to bad predictions.',
  learn: [
    { h: 'Data in a table', html: `<p>AI learns from <b>data</b>: numbers, words, pictures and sounds. We often put data in a <b>table</b>.</p>
      <ul><li>Each <b>row</b> is one <b>example</b>, like one animal.</li>
      <li>Each <b>column</b> is one kind of information about the examples.</li></ul>`,
      scene: { table: [['Weight (kg)', 'Ear shape', 'Sound', 'Label'], ['4', 'pointy', 'meow', 'cat'], ['30', 'floppy', 'woof', 'dog'], ['5', 'pointy', 'meow', 'cat'], ['8', 'pointy', 'woof', 'dog'], ['3', 'pointy', 'meow', 'cat']] } },
    { h: 'Features and labels', html: `<p><b>Features</b> are the clues the model looks at, like weight, ear shape and sound.</p>
      <p>The <b>label</b> is the answer we want the model to learn to predict, like cat or dog.</p>
      <p>After training, the model gets only the features of a new animal and has to predict the label.</p>`,
      tip: 'Features = clues. Label = answer. A good feature actually helps tell the answers apart.' },
    { h: 'Good data, bad data', html: `<p>A model is only as good as its data. People say <b>"garbage in, garbage out."</b></p>
      <ul><li><b>Messy data:</b> typos like "dgo", missing values, or impossible numbers like a weight of −5 kg confuse the model.</li>
      <li><b>Not enough data:</b> a few examples are not enough to find a real pattern.</li>
      <li><b>One-sided data:</b> if every dog photo shows a big golden dog, the model may not recognize a tiny black dog.</li></ul>` },
    { h: 'Fair data and private data', html: `<p>When data leaves out some kinds of people or things, the model can be unfair to them. This is called <b>bias</b>. A face-unlock system trained mostly on adult faces may not work well for kids.</p>
      <p>Data about people belongs to those people. Collecting it should be done with <b>permission</b>, and it should be kept safe.</p>` }
  ],
  vocab: [['example', 'one row of data, like one animal or one photo', 'ejemplo'],
    ['feature', 'a clue a model uses to make a prediction, like weight or color', 'característica'],
    ['label', 'the answer a model learns to predict, like cat or dog', 'etiqueta'],
    ['dataset', 'a collection of examples used to train or test a model', 'conjunto de datos'],
    ['row', 'one line across a table; in a dataset, usually one example', 'fila'],
    ['column', 'one line down a table; one kind of information', 'columna'],
    ['bias', 'when data or a model treats some groups unfairly, often because they were left out', 'sesgo'],
    ['permission', 'being allowed to do something, like collect someone\'s data', 'permiso']],
  frames: ['In this table, each row is ___ and the label is ___.', 'A good feature for this problem would be ___ because ___.', 'This data could be biased because ___.'],
  recap: 'AI learns from data. In a table, each row is an example, the features are the clues, and the label is the answer to predict. Messy, small or one-sided data gives bad or unfair predictions: garbage in, garbage out. Data about people needs permission and care.',
  challenges: [
    { t: 'type', scene: { table: [['Weight (kg)', 'Ear shape', 'Sound', 'Label'], ['4', 'pointy', 'meow', 'cat'], ['30', 'floppy', 'woof', 'dog'], ['5', 'pointy', 'meow', 'cat'], ['8', 'pointy', 'woof', 'dog'], ['3', 'pointy', 'meow', 'cat']] },
      q: 'How many examples (animals) are in this dataset? Type a number.', ans: ['5', 'five'], ph: 'a number',
      near: ['^4$', 'Count the rows of animals, not the columns.'], hint: 'Each row below the header is one example.',
      why: 'There are 5 rows below the header row, so there are 5 examples.' },
    { t: 'mc', scene: { table: [['Weight (kg)', 'Ear shape', 'Sound', 'Label'], ['4', 'pointy', 'meow', 'cat'], ['30', 'floppy', 'woof', 'dog'], ['5', 'pointy', 'meow', 'cat']] },
      q: 'Which column is the label the model learns to predict?', a: ['Label (cat or dog)', 'Weight', 'Ear shape', 'Sound'], c: 0,
      why: 'The label is the answer. Weight, ear shape and sound are features, the clues.' },
    { t: 'multi', q: 'A model predicts whether a student will enjoy a movie. Which of these could be useful features? Choose all that apply.',
      a: ['The movie\'s genre (comedy, action...)', 'How long the movie is', 'Ratings from people with similar taste', 'Whether the student enjoyed it (yes or no)'], c: [0, 1, 2],
      why: 'Genre, length and similar people\'s ratings are clues. "Enjoyed it or not" is the label, the answer to predict.' },
    { t: 'sort', q: 'A model predicts whether a mango is ripe. Sort each item: is it a feature (a clue) or the label (the answer)?', bins: ['Feature', 'Label'],
      items: [['Color of the skin', 0], ['How soft it feels', 0], ['How sweet it smells', 0], ['Days since it was picked', 0], ['Ripe or not ripe', 1]],
      why: 'Color, softness, smell and days since picking are clues. Ripe or not ripe is the answer the model learns to predict.' },
    { t: 'mc', q: 'What does "garbage in, garbage out" mean for AI?',
      a: ['Bad data leads to bad predictions', 'Computers need to empty their trash', 'AI only works on recycling', 'More garbage makes AI smarter'], c: 0,
      why: 'If the data is messy, wrong or one-sided, the model learns the wrong patterns and makes bad predictions.' },
    { t: 'mc', q: 'A face-unlock system was trained almost only on adult faces. It often fails for kids. What is the most likely reason?',
      a: ['Kids were left out of the training data', 'Kids\' phones are broken', 'The model is too good', 'Faces cannot be data'], c: 0,
      why: 'The model never had enough examples of kids\' faces to learn them. This is bias from one-sided data.' },
    { t: 'spot', title: 'Clean the data', mono: true, q: 'Some rows of this pet dataset have problems that would confuse a model. Tap every row with a problem.',
      lines: ['4 kg, pointy ears, cat', '30 kg, floppy ears, dgo', '5 kg, pointy ears, cat', '-5 kg, pointy ears, cat', '8 kg, ____, dog', '12 kg, floppy ears, dog'], c: [1, 3, 4],
      hint: 'Look for a typo, an impossible number and a missing value.',
      why: '"dgo" is a typo, a weight of −5 kg is impossible, and one row is missing the ear shape. Cleaning these makes the data better.' },
    { t: 'type', q: 'A dataset has 10 photos: 7 cats and 3 dogs. What percent of the photos are dogs? Type a number.', ans: ['30', '30%', '30 %'], ph: 'a percent',
      near: ['^70', 'That is the percent of cats.'], hint: '3 out of 10 is the same as how many out of 100?',
      why: '3 out of 10 is 30 out of 100, so 30% are dogs. With so few dogs, the model may be worse at recognizing them.' },
    { t: 'order', q: 'Put the steps for building a good dataset in order.',
      items: ['Decide what question the model should answer', 'Collect lots of examples (with permission)', 'Label each example with the right answer', 'Clean up typos, missing values and impossible numbers', 'Check that every kind of example is included'],
      why: 'Start with the question, then collect, label and clean. Last, check for variety so the model is fair to every group.' },
    { t: 'mc', q: 'A school wants to train a model on students\' photos. What should happen first?',
      a: ['Ask for permission and explain how the photos will be used and kept safe', 'Post the photos online so anyone can use them', 'Take photos without telling anyone', 'Nothing, photos are not data'], c: 0,
      why: 'Data about people belongs to them. Ask permission, explain the purpose, and keep the data safe.' },
    { t: 'mc', q: 'You want a model to recognize all kinds of dogs. Which dataset is best?',
      a: ['10,000 photos of many breeds, sizes and colors, in different places', '10,000 photos of the same golden dog', '5 photos of different dogs', '10,000 photos of cats'], c: 0,
      why: 'You need lots of examples and lots of variety. The same dog over and over teaches only one look, and 5 photos are too few.' },
    { t: 'type', q: 'The clues a model looks at, like weight, color or ear shape, are called ___. Type the word.', ans: ['features', 'feature'], ph: 'one word',
      hint: 'It starts with f.', why: 'Features are the clues. The model uses them to predict the label.' }
  ],
  teacher: { classwork: { D: [
    { q: 'In a data table, what is each row usually?', a: ['One example', 'One feature', 'The label', 'A mistake'], c: 0 },
    { q: 'Which is an example of messy data?', a: ['A height of -3 meters', 'A height of 1.5 meters', 'A label that says "cat"', 'A photo of a dog'], c: 0 },
    { q: 'Why can one-sided data make a model unfair?', a: ['The model never learns about the groups that were left out', 'It makes the computer too hot', 'It deletes the labels', 'It always makes the model perfect'], c: 0 }
  ] } }
});

AIX.lesson({
  id: '1.4', title: 'How Computers See', tagline: 'Pixels, numbers from 0 to 255, colors as red, green and blue, and how image AI finds patterns',
  goal: 'Explain that a digital picture is a grid of pixels stored as numbers, read grayscale and RGB values, and describe how image AI learns patterns from labeled pictures.',
  learn: [
    { h: 'Pictures are made of pixels', html: `<p>Zoom far into any digital photo and you will see tiny colored squares. Each square is a <b>pixel</b>, short for "picture element".</p>
      <p>A picture is a grid of pixels. A picture 8 pixels wide and 6 pixels tall has 8 × 6 = <b>48 pixels</b>. A phone photo can have millions.</p>` },
    { h: 'Pixels are numbers', html: `<p>Computers only store numbers. In a black-and-white (<b>grayscale</b>) picture, each pixel is a number from <b>0 to 255</b>:</p>
      <ul><li><b>0</b> is black.</li><li><b>255</b> is white.</li><li>Numbers in between are grays: 128 is a middle gray.</li></ul>
      <p>Here is a tiny 5 × 5 picture with its numbers. Can you see the shape?</p>`,
      scene: { pix: [[0, 0, 255, 0, 0], [0, 0, 255, 0, 0], [255, 255, 255, 255, 255], [0, 0, 255, 0, 0], [0, 0, 255, 0, 0]], nums: true, alt: 'A 5 by 5 grid: a white plus sign of 255s on a black background of 0s' } },
    { h: 'Color is three numbers', html: `<p>A color pixel stores <b>three</b> numbers, each from 0 to 255: how much <b>Red</b>, <b>Green</b> and <b>Blue</b> light to mix. This is called <b>RGB</b>.</p>
      <ul><li>(255, 0, 0) is red. (0, 255, 0) is green. (0, 0, 255) is blue.</li>
      <li>(0, 0, 0) is black: no light. (255, 255, 255) is white: all the light.</li>
      <li>(255, 255, 0), red plus green light, makes yellow.</li></ul>`,
      scene: { pix: [[[255, 0, 0], [0, 255, 0], [0, 0, 255]], [[0, 0, 0], [255, 255, 255], [255, 255, 0]]], nums: true, alt: 'Six color pixels with their RGB numbers: red, green, blue, black, white and yellow' },
      tip: 'Mixing light is different from mixing paint. With light, red and green make yellow.' },
    { h: 'How image AI finds patterns', html: `<p>To an AI, a cat photo is just a big grid of numbers. So how does it find the cat?</p>
      <ul><li>Where the numbers jump from dark to light, there is an <b>edge</b>.</li>
      <li>Edges join into <b>shapes</b>, like curves and corners.</li>
      <li>Shapes join into <b>parts</b>, like ears and eyes, and parts into <b>objects</b>, like a cat.</li></ul>
      <p>The AI learns which number patterns go with which label by training on thousands of labeled pictures, taken from many angles and in many kinds of light.</p>`,
      scene: { pix: [[30, 30, 30, 220, 220, 220]], nums: true, alt: 'A row of six pixels: three dark (30) then three light (220), with an edge in the middle' } }
  ],
  vocab: [['pixel', 'one tiny square of color in a digital picture', 'píxel'],
    ['grayscale', 'black, white and grays; each pixel is one number from 0 (black) to 255 (white)', 'escala de grises'],
    ['RGB', 'red, green and blue: three numbers from 0 to 255 that make one color pixel', 'RGB (rojo, verde, azul)'],
    ['resolution', 'how many pixels a picture has, like 8 wide by 6 tall', 'resolución'],
    ['edge', 'a place in a picture where the numbers change a lot, like the outline of an object', 'borde'],
    ['computer vision', 'the part of AI that helps computers understand pictures and video', 'visión por computadora'],
    ['image recognition', 'AI that figures out what is in a picture', 'reconocimiento de imágenes'],
    ['grid', 'rows and columns of squares', 'cuadrícula']],
  frames: ['To a computer, a picture is ___.', 'The pixel (0, 0, 0) is ___ because ___.', 'An image AI finds an edge where ___.'],
  recap: 'A digital picture is a grid of pixels. In grayscale, each pixel is a number from 0 (black) to 255 (white). A color pixel is three numbers for red, green and blue. Image AI finds edges where the numbers change a lot, builds them into shapes and objects, and learns these patterns from many labeled pictures.',
  challenges: [
    { t: 'mc', q: 'What is a pixel?', a: ['One tiny square of color in a digital picture', 'A kind of camera', 'A computer virus', 'The name of a photo app'], c: 0,
      why: 'Every digital picture is a grid of tiny squares called pixels.' },
    { t: 'mc', q: 'In a grayscale picture, what color is a pixel with the number 0?', a: ['Black', 'White', 'Red', 'Middle gray'], c: 0,
      no: { 1: 'White is the largest number, 255.' }, why: '0 means no light, which is black. 255 is white.' },
    { t: 'type', q: 'A picture is 8 pixels wide and 6 pixels tall. How many pixels does it have? Type a number.', ans: ['48'], ph: 'a number',
      near: ['^14$', 'You added. A grid has width times height squares.'], hint: 'Multiply width by height.',
      why: '8 × 6 = 48 pixels.' },
    { t: 'mc', scene: { pix: [[255, 0, 0, 0, 255], [0, 255, 0, 255, 0], [0, 0, 255, 0, 0], [0, 255, 0, 255, 0], [255, 0, 0, 0, 255]], nums: 'only', alt: 'A 5 by 5 grid of numbers, 0 and 255, shown without color' },
      q: 'Here are the numbers of a 5 × 5 grayscale picture, without the colors. 255 is white and 0 is black. What white shape is in the picture?',
      a: ['An X', 'A plus sign', 'A square', 'The letter L'], c: 0,
      hint: 'Find where the 255s are: the corners and the center.',
      why: 'The 255s go from corner to corner through the center, making an X. This is how a computer "sees" a picture: as numbers.' },
    { t: 'mc', q: 'Which color is the RGB pixel (255, 0, 0)?', a: ['Red', 'Green', 'Blue', 'White'], c: 0,
      why: 'RGB means red, green, blue. All red, no green, no blue makes red.' },
    { t: 'mc', q: 'Which RGB numbers make a white pixel?', a: ['(255, 255, 255)', '(0, 0, 0)', '(255, 0, 255)', '(100, 100, 100)'], c: 0,
      no: { 1: '(0, 0, 0) means no light at all. That is black.' }, why: 'White is all three colors at full brightness: (255, 255, 255).' },
    { t: 'type', q: 'In a grayscale picture, what is the largest number a pixel can have (the brightest white)? Type a number.', ans: ['255'], ph: 'a number',
      near: ['^256$', 'Counting starts at 0, so the largest value is one less.'], hint: 'The numbers go from 0 to ...',
      why: 'Grayscale pixels go from 0 (black) to 255 (white).' },
    { t: 'sort', q: 'Sort these grayscale pixel numbers: is the pixel dark or light?', bins: ['Dark', 'Light'],
      items: [['12', 0], ['240', 1], ['35', 0], ['200', 1], ['0', 0], ['255', 1]],
      why: 'Numbers close to 0 are dark and numbers close to 255 are light.' },
    { t: 'spot', title: 'Find the edge', mono: true, q: 'Here is one row of pixels, from left to right. Tap the pixel where the picture suddenly changes from light to dark (the start of an edge).',
      lines: ['Pixel 1: 210', 'Pixel 2: 205', 'Pixel 3: 208', 'Pixel 4: 25', 'Pixel 5: 22', 'Pixel 6: 28'], c: [3],
      hint: 'Look for the big jump between two neighbors.',
      why: 'The numbers jump from 208 to 25 at pixel 4. A big jump like that is an edge, the kind of pattern image AI looks for first.' },
    { t: 'order', q: 'Put the steps in order to show how an image AI learns to recognize cats.',
      items: ['Collect thousands of labeled photos ("cat" or "not cat")', 'Turn every photo into a grid of numbers', 'Train the model to find patterns like edges, shapes and ears', 'Test it on new photos it has never seen', 'Use it to recognize cats in new pictures'],
      why: 'Labeled data first, then numbers, then training. Test before you trust it.' },
    { t: 'mc', q: 'Why should the training photos show cats from many angles and in many kinds of light?',
      a: ['So the model learns what a cat looks like in all kinds of pictures', 'So the photos take up more space', 'Because the model only likes bright pictures', 'It does not matter at all'], c: 0,
      why: 'If every photo is a cat facing forward in sunlight, the model may miss a cat lying sideways in the dark. Variety helps it learn the real pattern.' },
    { t: 'type', scene: { pix: [[[0, 0, 255]]], nums: true, alt: 'One color pixel with the RGB numbers 0, 0, 255' },
      q: 'This pixel has the RGB numbers (0, 0, 255). What color is it? Type one word.', ans: ['blue'], ph: 'a color',
      near: ['^red$', 'Red is the first number. Which number is 255 here?'], hint: 'The order is Red, Green, Blue.',
      why: 'No red, no green, full blue: the pixel is blue.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How does a computer store a black-and-white picture?', a: ['As a grid of numbers from 0 to 255', 'As one long word', 'As a sound', 'It cannot store pictures'], c: 0 },
    { q: 'What do the three numbers in an RGB pixel stand for?', a: ['Red, green and blue', 'Row, grid and box', 'Right, gray and black', 'Rows, groups and bytes'], c: 0 },
    { q: 'Where would an image AI most likely find an edge?', a: ['Where pixel numbers jump from dark to light', 'Where all the pixels are the same', 'Only in the top row', 'Only in color pictures'], c: 0 }
  ] } }
});

})(window.AIX);
