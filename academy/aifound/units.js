// AI Foundations Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/aifound/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// A no-code AI literacy course for grades 6 to 12 (Kevin 2026-12-20): how AI works, how to use it well, and how to use it
// safely and honestly. Step 1 of the AI pathway (AI Foundations -> AI Explorers -> Python Quest -> AI Olympiad). One level
// for everyone, like Digital Citizenship. Built as a copy of the Digital Citizenship Classroom Edition (academy/digcit/).
// Every explanation, challenge and question is original CyberTeaches writing, and every person, app, chatbot and message
// in the challenges is made up. No live AI is used by students: every "chatbot" is scripted. The lesson content is in
// lessons/u1.js ..., which call AIF.lesson({...}).
(function(root){
  const AIF = root.AIF = root.AIF || {};
  AIF.NAME = 'AI Foundations Classroom Edition';
  AIF.UNITS = [
    { u: 1, title: 'What AI Is', color: '#C2417A', soft: '#F7E0EA',
      blurb: 'AI in your day, rules versus learning, data as the teacher, and how AI makes guesses called predictions.' },
    { u: 2, title: 'How Machines Learn', color: '#3B5BDB', soft: '#E5EAFB',
      blurb: 'Training and testing, when AI gets it wrong, bias in data, and how feeds and recommendations pick what you see.' },
    { u: 3, title: 'Generative AI', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'How chatbots write, writing good prompts, made-up answers and fact-checking, and AI pictures, voices and deepfakes.' },
    { u: 4, title: 'Using AI Responsibly', color: '#0E7C86', soft: '#DDF1F2',
      blurb: 'AI and your schoolwork, what you share with AI, AI scams and security, and fair rules for AI.' },
    { u: 5, title: 'AI and Your Future', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'AI on the job, designing an AI solution, building a simple AI helper, and pitching your own AI idea.' }
  ];
  // Every lesson of the course. Lessons without a unit file entry yet are shown as "Coming soon".
  AIF.OUTLINE = [
    ['1.1', 'AI in Your Day'], ['1.2', 'Rules or Learning?'], ['1.3', 'Data Is the Teacher'], ['1.4', 'Patterns and Predictions'],
    ['2.1', 'Training and Testing'], ['2.2', 'When AI Gets It Wrong'], ['2.3', 'Bias In, Bias Out'], ['2.4', 'Feeds and Recommendations'],
    ['3.1', 'How Chatbots Write'], ['3.2', 'Writing Good Prompts'], ['3.3', 'Made-Up Answers and Fact-Checking'], ['3.4', 'AI Pictures, Voices and Deepfakes'],
    ['4.1', 'AI and Your Schoolwork'], ['4.2', 'What You Share with AI'], ['4.3', 'AI Scams and Security'], ['4.4', 'Fairness and Rules for AI'],
    ['5.1', 'AI on the Job'], ['5.2', 'Design an AI Solution'], ['5.3', 'Build a Simple AI Helper'], ['5.4', 'Capstone: Pitch Your AI Idea']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  AIF.LESSONS = AIF.LESSONS || [];   // full lessons, in course order, added by the unit files
  AIF.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = AIF.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) AIF.LESSONS[at] = L; else AIF.LESSONS.push(L);
    AIF.LESSONS.sort((a, b) => AIF.order(a.id) - AIF.order(b.id));
    return L;
  };
  AIF.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  AIF.unitOf = u => AIF.UNITS.find(x => x.u === +u);
  AIF.get = id => AIF.LESSONS.find(L => L.id === id);
  AIF.ready = id => !!AIF.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  AIF.score = (stars, id) => {
    const L = AIF.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  AIF.done = (stars, id) => { const L = AIF.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  AIF.solved = (stars, id) => { const L = AIF.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  AIF.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  AIF.count = () => AIF.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  AIF.unitDone = (stars, u) => { const ls = AIF.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === AIF.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => AIF.done(stars, L.id)) };

  // Ranks by stars (20 lessons x 12 challenges x 3 stars = 720).
  AIF.RANKS = [
    [0, 'AI Trainee', '🎒'], [12, 'Data Labeler', '🏷️'], [36, 'Pattern Spotter', '🔍'], [72, 'Model Tester', '🧪'],
    [120, 'Bias Buster', '⚖️'], [180, 'Prompt Designer', '✍️'], [250, 'Fact Checker', '🔎'], [330, 'AI Analyst', '📊'],
    [420, 'AI Engineer', '🛠️'], [510, 'AI Ethics Lead', '🧭'], [610, 'AI Product Designer', '💡'], [680, 'Chief AI Officer', '🏆']
  ];
  AIF.rank = stars => {
    let i = 0; AIF.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = AIF.RANKS[i], next = AIF.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier (same as the other Classroom Editions): all of Unit 1 is free for everyone. Units 2-5 need a teacher's
  // class (teachers and parents/homeschools register for a free account first). Class lesson locks: classes/{code}.aifOpen =
  // lesson ids the teacher opened; a class that never set it has all of Unit 1 open.
  AIF.INTRO_VIDEO = '';   // No course intro video yet.
  AIF.FREE_UNIT = 1;
  AIF.FIRST = '1.1';
  AIF.freeIds = () => AIF.OUTLINE.filter(o => o.unit === AIF.FREE_UNIT).map(o => o.id);
  AIF.openList = cls => (cls && Array.isArray(cls.aifOpen)) ? cls.aifOpen.map(String) : AIF.freeIds();
  // Videos from the CyberTeaches YouTube channel, one per lesson (watched in class): {'1.1': {short: '<id>'}}. A lesson
  // without a video skips the Watch card, and its slides use a "Read with a partner" step instead.
  // CyberTeaches YouTube videos (playlist "AI Foundations"), scheduled to go public daily at 7 PM Pacific.
  AIF.VIDEOS = {
    '1.1': {short: 'QmauhnUso6k', at: '2026-12-22T19:00:00-08:00'},
    '1.2': {short: 'PwyFDW9IXYg', at: '2026-12-23T19:00:00-08:00'},
    '1.3': {short: '7yuDtp2X-tA', at: '2026-12-24T19:00:00-08:00'},
    '1.4': {short: 'LK1Nm08awww', at: '2026-12-25T19:00:00-08:00'},
    '2.1': {short: 'i6CdlEvh4U4', at: '2026-12-26T19:00:00-08:00'},
    '2.2': {short: 'a4URLYdnMs0', at: '2026-12-27T19:00:00-08:00'},
    '2.3': {short: 'sTq-uQS4OYA', at: '2026-12-28T19:00:00-08:00'},
    '2.4': {short: '4oPb0zX3lS8', at: '2026-12-29T19:00:00-08:00'},
    '3.1': {short: 'qRBgzJx3YUo', at: '2026-12-30T19:00:00-08:00'},
    '3.2': {short: 'sq1H0Q9tjpY', at: '2026-12-31T19:00:00-08:00'},
    '3.3': {short: 'pIzv0QtfWFU', at: '2027-01-01T19:00:00-08:00'},
    '3.4': {short: 'zgyDU5jFpag', at: '2027-01-02T19:00:00-08:00'},
    '4.1': {short: 'vK9H5E79EBw', at: '2027-01-03T19:00:00-08:00'},
    '4.2': {short: 'FbSuUxndcP8', at: '2027-01-04T19:00:00-08:00'},
    '4.3': {short: 'fhreHWsAl6g', at: '2027-01-05T19:00:00-08:00'},
    '4.4': {short: '4G-GYX_wHi0', at: '2027-01-06T19:00:00-08:00'},
    '5.1': {short: 'yOH-5itM_N4', at: '2027-01-07T19:00:00-08:00'},
    '5.2': {short: 'hnVdxn243UA', at: '2027-01-08T19:00:00-08:00'},
    '5.3': {short: 'FK4PMSOFVqk', at: '2027-01-09T19:00:00-08:00'},
    '5.4': {short: '1o4WuO8nlJc', at: '2027-01-10T19:00:00-08:00'},
  };
  AIF.videoLive = (v, now) => !!(v && v.short) && (!v.at || (now || Date.now()) >= Date.parse(v.at));
  AIF.UNIT_VIDEOS = {};
  // The AI coach ("Stuck?" hint and "Explain in my language") needs learnHelp support for course 'aifound'
  // (assets/ai/aifound.json + a functions deploy). Off until then.
  AIF.AI_HINTS = false;
  // Quiz Battle: one 10-question game per lesson in academy/quiz/aifound-sets.js (node tools/aifound/quiz-build.js).
  AIF.QUIZ = true;
})(typeof window !== 'undefined' ? window : globalThis);
