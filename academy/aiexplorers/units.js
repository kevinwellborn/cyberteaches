// AI Explorers Classroom Edition: units, lesson list, ranks and scoring helpers. Copied from the AI Olympiad Classroom
// Edition (academy/aiolympiad/units.js); keep the two in step when fixing shared behavior.
// Shared by the course page (academy/aiexplorers/) and the Teacher Dashboard tab. The course teaches middle school
// students (grades 6 to 8) how AI works, starting with no coding, and builds up to the topics on the USA Junior AI
// Olympiad syllabus (reading simple Python, AI math, machine learning, neural networks and ethics). Lessons are
// 50-minute classes. The lesson content is in lessons/u1.js ..., which call AIX.lesson({...}).
// All writing is original CyberTeaches content; USAAIO is not affiliated with this site.
(function(root){
  const AIX = root.AIX = root.AIX || {};
  AIX.NAME = 'AI Explorers Classroom Edition';
  AIX.UNITS = [
    { u: 1, title: 'What Is AI?', color: '#1F45C4', soft: '#E3E9FB',
      blurb: 'AI all around you, rules versus learning, data as examples, and how computers turn pictures into numbers. No coding needed.' },
    { u: 2, title: 'Reading Python', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'Read and trace simple Python and pseudocode: variables, if and else, loops, lists and functions.' },
    { u: 3, title: 'Math for AI', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Averages and spread, vectors and dot products, and matrices: the math that AI runs on.' },
    { u: 4, title: 'Machine Learning Basics', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'Learning from labeled examples: nearest neighbors, fitting a line, measuring error, and testing fairly.' },
    { u: 5, title: 'More Models', color: '#0E8A8A', soft: '#D9F1F1',
      blurb: 'Decision trees, yes-or-no models, finding groups without labels, and teams of models.' },
    { u: 6, title: 'Neural Nets and Language', color: '#B8456B', soft: '#F7E1E9',
      blurb: 'Neurons and networks, computer vision, words as numbers, transformers and generative AI.' },
    { u: 7, title: 'AI and Us', color: '#334155', soft: '#E2E8F0',
      blurb: 'Fairness, privacy and aligning AI with people, then a mock junior olympiad and a final review.' }
  ];
  // Every lesson of the course. Lessons without a unit file entry yet are shown as "Coming soon".
  AIX.OUTLINE = [
    ['1.1', 'AI Is All Around You'], ['1.2', 'Rules or Learning?'], ['1.3', 'Data: Food for AI'], ['1.4', 'How Computers See'],
    ['2.1', 'Values, Variables and print'], ['2.2', 'If and Else'], ['2.3', 'Loops'], ['2.4', 'Lists, Functions and Pseudocode'],
    ['3.1', 'Averages'], ['3.2', 'Spread and Variance'], ['3.3', 'Vectors and Dot Products'], ['3.4', 'Matrices'],
    ['4.1', 'Learning from Labeled Examples'], ['4.2', 'Nearest Neighbors'], ['4.3', 'Lines and Loss'], ['4.4', 'Training, Testing and Overfitting'],
    ['5.1', 'Decision Trees'], ['5.2', 'Yes-or-No Models'], ['5.3', 'Groups Without Labels'], ['5.4', 'Teams of Models'],
    ['6.1', 'Neurons and Networks'], ['6.2', 'Computer Vision'], ['6.3', 'Words as Numbers'], ['6.4', 'Transformers and Generative AI'],
    ['7.1', 'Fairness and Privacy'], ['7.2', 'Aligning AI with People'], ['7.3', 'Mock Junior Olympiad'], ['7.4', 'Final Review']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  AIX.LESSONS = AIX.LESSONS || [];   // full lessons, in course order, added by the unit files
  AIX.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = AIX.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) AIX.LESSONS[at] = L; else AIX.LESSONS.push(L);
    AIX.LESSONS.sort((a, b) => AIX.order(a.id) - AIX.order(b.id));
    return L;
  };
  AIX.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  AIX.unitOf = u => AIX.UNITS.find(x => x.u === +u);
  AIX.get = id => AIX.LESSONS.find(L => L.id === id);
  AIX.ready = id => !!AIX.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  AIX.score = (stars, id) => {
    const L = AIX.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  AIX.done = (stars, id) => { const L = AIX.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  AIX.solved = (stars, id) => { const L = AIX.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  AIX.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  AIX.count = () => AIX.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  AIX.unitDone = (stars, u) => { const ls = AIX.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === AIX.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => AIX.done(stars, L.id)) };

  // Ranks by stars (28 lessons x 12 challenges x 3 stars = 1008).
  AIX.RANKS = [
    [0, 'Explorer', '🧭'], [12, 'Pattern Spotter', '🔍'], [30, 'Data Detective', '🕵️'], [60, 'Pixel Reader', '🖼️'],
    [100, 'Code Reader', '📜'], [150, 'Math Wizard', '🧮'], [220, 'Model Maker', '🧩'],
    [300, 'Network Builder', '🧠'], [400, 'AI Thinker', '💡'], [500, 'Junior Olympian', '🏆']
  ];
  AIX.rank = stars => {
    let i = 0; AIX.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = AIX.RANKS[i], next = AIX.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier, like the other Classroom Editions: all of Unit 1 is free for everyone. Later units need a teacher's class.
  // Class lesson locks: classes/{code}.aixOpen = lesson ids the teacher opened; a class that never set it has all of Unit 1 open.
  AIX.INTRO_VIDEO = window.AIX_INTRO_VIDEO || '';
  AIX.FREE_UNIT = 1;
  AIX.FIRST = '1.1';
  AIX.freeIds = () => AIX.OUTLINE.filter(o => o.unit === AIX.FREE_UNIT).map(o => o.id);
  AIX.openList = cls => (cls && Array.isArray(cls.aixOpen)) ? cls.aixOpen.map(String) : AIX.freeIds();
  AIX.VIDEOS = {};       // lesson videos: {'1.1': {short: 'YouTube id'}} once they are recorded
  AIX.UNIT_VIDEOS = {};
  AIX.AI_HINTS = false;
})(typeof window !== 'undefined' ? window : globalThis);
