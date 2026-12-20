// AI Foundations Classroom Edition · Unit 1: What AI Is. All writing is original CyberTeaches content, and every person,
// app, chatbot and message below is made up. No live AI is used: every chatbot reply is written in advance.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat ([name, text, me?]), browser, table, paper, note, post ({user, text, pic, likes, comments, ad}),
// settings ({title, rows}), bot ({name, prompt, reply} or {name, turns: [['you'|'ai', text]]}), cards ([[emoji, label, note?]]).
// q/a/items text is raw HTML: write angle brackets only inside scenes or spot lines (those are escaped).
// teacher = the lesson plan, slides and classwork built by tools/teacher-resources/aifound-build.js.
(function(AIF){
AIF.lesson({
  id: '1.1', title: 'AI in Your Day', tagline: 'What AI is, where it hides in your apps, and what it is not',
  goal: 'Explain what artificial intelligence (AI) is, find AI in the apps and tools you use every day, and tell an AI tool apart from a regular program.',
  learn: [
    { h: 'What is AI?', html: `<p><b>Artificial intelligence</b>, or <b>AI</b>, is a computer system that does a job that usually needs human thinking. <b>Artificial</b> means made by people. <b>Intelligence</b> means the ability to learn and solve problems.</p>
      <p>Most AI tools do one of three kinds of jobs:</p>
      <ul><li><b>Recognize</b>: tell what is in a photo, a sound or a sentence (a face, a song, a word you said).</li>
      <li><b>Predict</b>: make a smart guess about what will happen or what you want (traffic, the next word, a song you might like).</li>
      <li><b>Create</b>: make something new, like a paragraph, a picture or a voice.</li></ul>`,
      tip: 'Ask yourself: is this tool recognizing, predicting or creating something? If yes, there is a good chance it uses AI.' },
    { h: 'AI is all around you', html: `<p>You probably used AI before breakfast today. AI is inside many apps and tools, often without the word "AI" anywhere on the screen.</p>`,
      scene: { cards: [['🔓', 'Face unlock', 'recognize'], ['📸', 'Photo search', 'recognize'], ['🗣️', 'Voice assistant', 'recognize'], ['🗺️', 'Traffic and arrival times', 'predict'], ['⌨️', 'Next-word suggestions', 'predict'], ['🎵', 'Song picks for you', 'predict'], ['📧', 'Spam filter', 'recognize'], ['🌍', 'Translation app', 'create'], ['🤖', 'Chatbot', 'create']] } },
    { h: 'AI or a regular program?', html: `<p>Not every computer program is AI. A <b>regular program</b> follows exact steps that a person wrote, and it gives the same answer every time. A calculator, a timer and a light switch app are regular programs.</p>
      <p>An <b>AI tool</b> works with messy, real-world things like photos, voices and writing. It <b>learned patterns from many examples</b>, and it gives its <b>best guess</b>. That means it is usually right, but sometimes it is wrong.</p>`,
      scene: { table: [['', 'Regular program', 'AI tool'], ['Example', 'Calculator: 12 + 30', 'Photo app: "find my dog"'], ['How it works', 'Exact steps a person wrote', 'Patterns learned from many examples'], ['Answer', 'Always the same, always exact', 'A best guess that can be wrong']] } },
    { h: 'AI is a tool, not a person', html: `<p>Some AI tools talk like people, but AI does not think, feel or understand the way you do. It has no feelings, no opinions of its own and no idea whether its answer is true. People build AI, train it and decide how to use it.</p>
      <p>That is why a smart AI user always <b>checks</b> the answer, especially when it matters.</p>`,
      scene: { bot: { name: 'ChatHelper', prompt: 'Do you have feelings? Are you my friend?', reply: 'I am a computer program, so I don\'t have feelings. I can help you practice spelling or brainstorm ideas, but for real friendship, talk to the people in your life.' } } }
  ],
  vocab: [['artificial intelligence (AI)', 'a computer system that does a job that usually needs human thinking, like recognizing, predicting or creating', 'inteligencia artificial (IA)'],
    ['program', 'a set of exact steps that tells a computer what to do', 'programa'],
    ['recognize', 'to tell what something is, like a face in a photo or a word you said', 'reconocer'],
    ['predict', 'to make a smart guess about what will happen or what someone wants', 'predecir'],
    ['pattern', 'something that happens again and again in the same way', 'patrón'],
    ['chatbot', 'a computer program that answers you in a chat, using words', 'chatbot'],
    ['voice assistant', 'an AI tool that listens to your voice and answers or does what you ask', 'asistente de voz']],
  frames: ['AI is a computer system that ___.', 'I think ___ uses AI because it recognizes / predicts / creates ___.', 'A regular program ___, but an AI tool ___.', 'AI can be wrong, so I should ___.'],
  recap: 'AI is a computer system that does jobs that usually need human thinking: it recognizes, predicts or creates. It is in many everyday apps. A regular program follows exact steps; an AI tool learned patterns from examples and gives a best guess that can be wrong. AI is a tool, not a person, so check its answers.',
  challenges: [
    { t: 'sort', q: 'AI tool or regular program? Sort each one.', bins: ['Uses AI', 'Regular program'],
      items: [['A phone that unlocks when it sees your face', 0], ['A calculator that adds 45 + 17', 1], ['A music app that makes a mix "picked for you"', 0],
        ['A microwave timer that counts down from 2:00', 1], ['An email app that moves junk mail to the spam folder', 0], ['A translation app that turns your Spanish sentence into English', 0], ['A flashlight app that turns the light on and off', 1]],
      why: 'Face unlock, song picks, spam filters and translation work with messy real-world input and make best guesses: AI. A calculator, a timer and a flashlight follow exact steps every time: regular programs.' },
    { t: 'mc', q: 'Which sentence best describes <b>artificial intelligence</b>?',
      a: ['A robot that looks and acts exactly like a human', 'A computer system that does jobs that usually need human thinking, like recognizing or predicting', 'Any machine that uses electricity', 'A program that always gives the exact same answer'], c: 1,
      no: { 0: 'Robots in movies are only one idea of AI. Most AI is software inside apps, with no body at all.', 3: 'That describes a regular program. AI gives best guesses that can change and can be wrong.' },
      why: 'AI is a computer system that does jobs that usually need human thinking. Most of it lives inside everyday apps, not in human-shaped robots.' },
    { t: 'multi', q: 'Which of these jobs usually need AI? Choose all that apply.',
      a: ['Finding every photo of your friend Lucia in your camera roll', 'Adding up the prices on a receipt', 'Turning what you say out loud into typed words', 'Guessing how long the drive to school will take with today\'s traffic', 'Showing the time on a clock', 'Printing a page'],
      c: [0, 2, 3], why: 'Recognizing a face, recognizing speech and predicting traffic need AI. Adding numbers, showing the time and printing are exact steps a regular program can do.' },
    { t: 'mc', scene: { bot: { name: 'StudyPal', prompt: 'Are you a real person? Do you get tired of my questions?', reply: 'Not at all! I never get tired. Ask me anything!' } },
      q: 'Jamal is chatting with StudyPal, a made-up chatbot. Which statement is true?',
      a: ['StudyPal is a person typing very fast', 'StudyPal is a computer program that makes up replies; it does not feel tired or happy', 'StudyPal has feelings but hides them', 'StudyPal knows everything, so its answers are always right'], c: 1,
      why: 'A chatbot is a program that produces replies from patterns it learned. It has no feelings, even when it talks like a person, and it can be wrong.' },
    { t: 'spot', title: 'Maya\'s morning', q: 'Here is Maya\'s morning. Tap every moment where she used <b>AI</b>.',
      lines: ['6:30 · Her alarm rings at the time she set last night', '6:35 · Her phone unlocks when it sees her face', '6:50 · A thermometer on the window shows 18°C', '7:00 · Her music app plays a "Made for Maya" mix', '7:10 · The bus app says the bus is 7 minutes away because of traffic', '7:20 · She types 3 × 4 into the calculator', '7:25 · Her keyboard suggests the next word: "tomorrow"'],
      c: [1, 3, 4, 6], hint: 'Look for moments where a tool recognizes something, predicts something or picks something just for her.',
      why: 'Face unlock (recognize), the custom music mix (predict what she likes), the bus arrival time (predict) and next-word suggestions (predict) use AI. The alarm, the thermometer and the calculator do not.' },
    { t: 'sort', q: 'What kind of job is the AI doing? Sort each one.', bins: ['Recognize', 'Predict', 'Create'],
      items: [['A photo app labels a picture "beach"', 0], ['A voice assistant understands "set a timer for 5 minutes"', 0], ['A weather app says it will probably rain tomorrow', 1],
        ['A maps app says you will arrive at 3:42', 1], ['A chatbot writes a short poem about pizza', 2], ['An app makes a picture of a cat in space from your words', 2]],
      why: 'Recognize = tell what something is (a beach, your words). Predict = a smart guess about what will happen (rain, arrival time). Create = make something new (a poem, a picture).' },
    { t: 'mc', q: 'What is the biggest difference between a <b>regular program</b> and an <b>AI tool</b>?',
      a: ['Regular programs are always older', 'A regular program follows exact steps a person wrote; an AI tool learned patterns from examples and makes best guesses', 'AI tools never make mistakes', 'Regular programs only run on phones'], c: 1,
      why: 'A regular program follows exact steps and gives the same answer every time. An AI tool learned from many examples and gives a best guess, which can be wrong.' },
    { t: 'mc', scene: { post: { user: '@KitchenGizmoShop', ad: 'Sponsored', pic: '🍞', text: 'NEW AI Toaster 3000! Push the button and it toasts your bread for exactly 2 minutes. The future is here! 🤖', likes: 230 } },
      q: 'Is the toaster in this made-up ad really using AI?',
      a: ['Yes, because the ad says "AI"', 'No. It only runs a 2-minute timer, which is exact steps, not recognizing, predicting or creating', 'Yes, because it has a button', 'Yes, because it is new'], c: 1,
      why: 'Some companies put "AI" on products to sound exciting. A fixed 2-minute timer is a regular program. A toaster that looked at the bread and stopped when it was golden might use AI.' },
    { t: 'order', q: 'Leo asks his voice assistant, "Will it rain tomorrow?" Put the steps in order.',
      items: ['The microphone records Leo\'s voice', 'AI turns the sounds into words', 'AI figures out what Leo is asking for', 'The app looks up tomorrow\'s forecast', 'The assistant says the answer out loud'],
      why: 'First the sound is recorded, then AI recognizes the words and the question, then the app finds the forecast, and finally the assistant speaks. AI does the recognizing in the middle.' },
    { t: 'type', q: 'Finish it: the letters AI stand for artificial ___.', ans: ['intelligence', 'inteligence', 'intellegence'], ph: 'one word',
      hint: 'It means the ability to learn and solve problems.',
      why: 'AI stands for artificial intelligence: thinking-like abilities made by people.' },
    { t: 'mc', scene: { cards: [['🐈', 'Fluffy white cat', 'Photo app label: "dog" ❌']] },
      q: 'A photo app labeled Nia\'s fluffy white cat as a "dog." What does this show?',
      a: ['The app is broken and does not use AI', 'AI gives a best guess from patterns it learned, and that guess can be wrong', 'Cats are dogs', 'AI is always right, so Nia must be wrong'], c: 1,
      why: 'AI learns patterns from examples. A fluffy white cat may look like many dog photos it learned from, so it guessed wrong. AI is often right, but not always: check it.' },
    { t: 'multi', q: 'Which statements about AI are true? Choose all that apply.',
      a: ['People build AI and decide how it is used', 'AI can make mistakes', 'AI always knows the right answer', 'AI is inside many apps people use every day', 'AI has feelings, just like people', 'Only robots use AI'],
      c: [0, 1, 3], why: 'People build and train AI, it can be wrong, and it is in many everyday apps. It has no feelings, and most AI runs inside apps, not robots.' }
  ],
  teacher: {
    overview: 'Students learn what artificial intelligence is in plain words: a computer system that does jobs that usually need human thinking. They find AI hiding in everyday apps, sort AI jobs into recognize, predict and create, tell AI tools apart from regular programs, and learn the course habit: AI is a tool, not a person, so check its answers. No coding is needed.',
    objectives: ['Define artificial intelligence and give everyday examples.', 'Classify tools as AI or regular programs and explain why.', 'Sort AI jobs into recognize, predict and create.', 'Explain that AI gives best guesses that can be wrong, and is not a person.'],
    skills: [['AI literacy', 'explain what AI is and find it in everyday tools'], ['Critical thinking', 'tell a real AI feature from a regular program or a marketing claim'], ['Communication', 'describe an AI tool using recognize, predict or create']],
    csta: ['3B-AP-08', '2-IC-20', '3A-IC-24'], cte: ['4.0', '2.0', '5.0'],
    wida: ['sort picture cards of everyday tools with a partner using "I think ___ uses AI because ___"', 'explain orally the difference between a regular program and an AI tool using the sentence frames', 'write two sentences about an AI tool they use, naming whether it recognizes, predicts or creates'],
    warmup: { title: 'AI before breakfast', scene: { note: 'List every app or tool you used\nbetween waking up and getting to school.\nCircle the ones you think use AI.' },
      prompt: 'Make your list, circle your guesses, then compare with a partner. Did you circle the same ones?', reveal: 'Face unlock, music and video picks, maps, spam filters, autocorrect and voice assistants all use AI. Most of us use AI many times before school without noticing.' },
    teach: [
      { kicker: 'Big idea', title: 'What is AI?', html: '<p><b>Artificial intelligence (AI)</b> is a computer system that does a job that usually needs human thinking.</p><p>Artificial = made by people. Intelligence = the ability to learn and solve problems.</p>', note: 'Ask: what jobs need human thinking? (Seeing, listening, reading, guessing what happens next, making things.)' },
      { kicker: 'Three jobs', title: 'Recognize, predict, create', cards: [['Recognize', 'Tell what is in a photo, a sound or a sentence'], ['Predict', 'Make a smart guess: traffic, the next word, a song you\'d like'], ['Create', 'Make something new: text, pictures, voices'], ['Everywhere', 'Face unlock, maps, spam filters, chatbots']], note: 'Have students give one example of each job from their own phones or school tools.' },
      { kicker: 'Compare', title: 'AI or a regular program?', cards: [['Regular program', 'Exact steps a person wrote'], ['Same answer', 'A calculator always says 12 + 30 = 42'], ['AI tool', 'Learned patterns from many examples'], ['Best guess', 'Usually right, sometimes wrong']], note: 'Show the made-up "AI Toaster" ad from challenge 8 and ask: is it really AI? Some products use the word for marketing.' },
      { kicker: 'Course habit', title: 'AI is a tool, not a person', cards: [['No feelings', 'It talks like a person but does not feel'], ['No understanding', 'It does not know if its answer is true'], ['People decide', 'People build it, train it and choose how to use it'], ['Check it', 'Always check answers that matter']], note: 'Post "AI is a tool. Check it." on the wall. We will come back to it all course.' }
    ],
    guided: { title: 'AI or not?', items: [['A spam filter moves a fake prize email to junk', 'AI: it recognizes what spam looks like'], ['A stopwatch app counts seconds', 'Not AI: exact steps every time'], ['A video app suggests what to watch next', 'AI: it predicts what you will like'], ['A "smart" lamp that turns on at 7:00 every night', 'Not AI: a fixed schedule (a regular program)']] },
    misconceptions: ['"AI means robots." Most AI is software inside apps, with no body at all.', '"AI is always right because computers don\'t make mistakes." AI gives best guesses from patterns, and it can be wrong.', '"AI thinks and feels like a person." It can sound like a person, but it has no feelings and does not understand like we do.', '"If a product says AI, it uses AI." Some companies use the word for marketing.'],
    career: 'AI product managers decide what an AI feature in an app should do and who it helps. Machine learning engineers build and train AI models. Both start by asking: which job should the AI do, recognize, predict or create?',
    exit: { scene: { cards: [['🎮', 'Game that picks a harder level when you keep winning'], ['⏰', 'Alarm that rings at 7:00'], ['📝', 'App that writes a story from your idea']] },
      qs: ['Which of the three tools use AI? For each one, say if it recognizes, predicts or creates.', 'Which one is a regular program? How do you know?', 'Finish the sentence: AI can be wrong, so I should ___.'], a: 'The game (predicts how hard to make it) and the story app (creates) · the alarm: it follows exact steps at a set time · check its answers (especially when they matter).' },
    classwork: {
      A: { title: 'AI or regular program?', skill: 'AI literacy', instr: 'Write whether each tool uses AI or is a regular program. If it uses AI, write the job: recognize, predict or create.', cols: ['Tool', 'AI or regular program?', 'Job (if AI) and why'],
        rows: [['A phone that unlocks with your face', 'AI', 'Recognize: it tells if the face is yours'], ['A calculator', 'Regular program', 'It follows exact math steps every time'], ['A maps app that estimates when you will arrive', 'AI', 'Predict: it guesses using today\'s traffic'],
          ['A chatbot that writes a thank-you note', 'AI', 'Create: it makes new writing'], ['A timer that beeps after 10 minutes', 'Regular program', 'It counts down the same way every time']] },
      B: { title: 'Is it really AI?', skill: 'Critical thinking', scene: { post: { user: '@SuperSmartGear', ad: 'Sponsored', pic: '🪥', text: 'Meet the AI Toothbrush! It buzzes for exactly 2 minutes, then turns off. Powered by AI! ✨', likes: 87 } },
        qs: [['Does this made-up toothbrush really use AI? Explain using what you know about regular programs and AI tools.', 3, 'No. Buzzing for exactly 2 minutes is a fixed timer: exact steps that are the same every time. It does not recognize, predict or create anything, so it is a regular program. The word "AI" is being used to sound exciting.'], ['Describe a feature that WOULD make a toothbrush use AI.', 2, 'For example: a camera or sensor that recognizes which teeth you missed and tells you to brush there, or that predicts when you need a new brush head from how you brush.']] },
      C: { title: 'Recognize, predict or create?', skill: 'Communication', instr: 'Write the AI job (recognize, predict or create) and explain in one sentence.',
        items: [['A music app plays "songs you might like."', 'Predict: it guesses what you will like from songs you played before.'], ['A school app reads your handwriting and turns it into typed text.', 'Recognize: it tells which letters you wrote.'], ['An app makes a new picture of a dragon from the words "dragon in a library."', 'Create: it makes a new picture that did not exist before.']] },
      D: [
        { q: 'Which tool is most likely using AI?', a: ['A flashlight app', 'A photo app that finds all pictures of your dog', 'A calculator', 'A stopwatch'], c: 1 },
        { q: 'What does an AI tool give you?', a: ['An answer that is always exactly right', 'A best guess based on patterns it learned', 'Only numbers', 'Nothing until a person types the answer in'], c: 1 },
        { q: 'A weather app says it will probably rain tomorrow. What AI job is this?', a: ['Recognize', 'Predict', 'Create', 'It is not AI'], c: 1 },
        { q: 'Which statement about chatbots is true?', a: ['They have feelings like people', 'They are programs that make replies and can be wrong', 'They always tell the truth', 'They are people typing fast'], c: 1 }
      ],
      reflect: ['Write about one AI tool you use. What job does it do (recognize, predict or create)? Is it ever wrong?', 'Answers vary. Look for a real tool (for example, autocorrect or a video app), the right job (predict), and an example of a mistake (a wrong word, a video they did not like).'],
      E: { pics: [['🤖💭 A computer system that does jobs that need human thinking is…', ['artificial intelligence', 'a battery', 'a keyboard'], 0], ['📸🐶 Telling what is in a photo is called…', ['recognize', 'print', 'delete'], 0]],
        bank: ['predict', 'program', 'chatbot', 'pattern'], frames: [['A maps app guesses when you will arrive. It can ___ the time.', 'predict'], ['A calculator follows exact steps. It is a regular ___.', 'program'], ['A program that answers me in a chat is a ___.', 'chatbot'], ['AI learns a ___ from many examples.', 'pattern']] }
    }
  }
});
})(typeof window !== "undefined" ? window.AIF : globalThis.AIF);
