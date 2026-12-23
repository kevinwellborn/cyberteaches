// AI Olympiad Classroom Edition: units, lesson list, ranks and scoring helpers. Built from the AP CSP Classroom Edition
// (academy/apcsp/units.js); keep the two in step when fixing shared behavior.
// Shared by the course page (academy/aiolympiad/) and the Teacher Dashboard tab. The course gets high school students
// (grade 9 and up) ready for Round 1 of the USA AI Olympiad (USAAIO): Python in Colab, data tools, the math behind
// machine learning and first models. Lessons are 50-minute classes. The lesson content is in lessons/u1.js ...,
// which call AIO.lesson({...}). All writing is original CyberTeaches content; USAAIO is not affiliated with this site.
(function(root){
  const AIO = root.AIO = root.AIO || {};
  AIO.NAME = 'AI Olympiad Classroom Edition';
  AIO.UNITS = [
    { u: 1, title: 'Python for AI', color: '#1F45C4', soft: '#E3E9FB',
      blurb: 'Your first Python in Colab: variables and math, lists, loops and decisions, and functions that make predictions.' },
    { u: 2, title: 'Working with Data', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'NumPy arrays, pandas tables and charts: load a dataset, clean it and find patterns.' },
    { u: 3, title: 'The Math Behind ML', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Vectors, matrices, probability and slopes: the ideas Round 1 asks about without code.' },
    { u: 4, title: 'First Machine Learning', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'Train, test and score your first models with scikit-learn, then a mini mock Round 1.' },
    { u: 5, title: 'More Classical ML', color: '#0E8A8A', soft: '#D9F1F1',
      blurb: 'Intermediate level: scaling and pipelines, cross-validation and tuning, regularization, clustering and PCA.' },
    { u: 6, title: 'Trees, Ensembles and SVMs', color: '#B8456B', soft: '#F7E1E9',
      blurb: 'How trees choose splits, random forests and boosting, support vector machines, and naive Bayes for text.' },
    { u: 7, title: 'Neural Networks', color: '#3D5BA9', soft: '#E1E7F5',
      blurb: 'Neurons, activations, forward passes and backpropagation, built from scratch in NumPy.' },
    { u: 8, title: 'Deep Learning with PyTorch', color: '#C2410C', soft: '#FBE4D8',
      blurb: 'Advanced level: tensors, autograd, nn.Module and the training loop, and tricks that make deep networks train.' },
    { u: 9, title: 'Computer Vision', color: '#4D7C0F', soft: '#E7F1D6',
      blurb: 'Images as numbers, convolutions, CNNs, and transfer learning.' },
    { u: 10, title: 'Language and Transformers', color: '#6D28D9', soft: '#EDE4FB',
      blurb: 'Text as numbers, embeddings, attention and the transformer behind large language models.' },
    { u: 11, title: 'Mock Exams', color: '#334155', soft: '#E2E8F0',
      blurb: 'Full mock rounds in the USAAIO style, with a final review of every unit.' }
  ];
  // Every lesson of the course. Lessons without a unit file entry yet are shown as "Coming soon".
  AIO.OUTLINE = [
    ['1.1', 'What is AI? Your First Python'], ['1.2', 'Variables, Numbers and Math'], ['1.3', 'Lists, Loops and Decisions'], ['1.4', 'Functions: Your First Prediction Model'],
    ['2.1', 'NumPy Arrays'], ['2.2', 'pandas Tables'], ['2.3', 'Cleaning Data'], ['2.4', 'Charts and Patterns'],
    ['3.1', 'Vectors and Matrices'], ['3.2', 'Probability and Statistics'], ['3.3', 'Slopes and Gradient Descent'], ['3.4', 'Measuring Error'],
    ['4.1', 'Training and Testing'], ['4.2', 'Linear Regression'], ['4.3', 'Classification'], ['4.4', 'Mini Mock Round 1'],
    ['5.1', 'Feature Scaling and Pipelines'], ['5.2', 'Cross-Validation and Tuning'], ['5.3', 'Regularization and Curves'], ['5.4', 'Clustering and PCA'],
    ['6.1', 'How Trees Choose Splits'], ['6.2', 'Random Forests and Boosting'], ['6.3', 'Support Vector Machines'], ['6.4', 'Naive Bayes and Text'],
    ['7.1', 'Neurons and Activations'], ['7.2', 'Forward Pass and Loss'], ['7.3', 'Backpropagation'], ['7.4', 'Training a Network'],
    ['8.1', 'Tensors'], ['8.2', 'Autograd'], ['8.3', 'Models and the Training Loop'], ['8.4', 'Making Deep Networks Train'],
    ['9.1', 'Images as Numbers'], ['9.2', 'Convolutions'], ['9.3', 'Convolutional Networks'], ['9.4', 'Transfer Learning'],
    ['10.1', 'Text as Numbers'], ['10.2', 'Embeddings and Sequences'], ['10.3', 'Attention'], ['10.4', 'Transformers and LLMs'],
    ['11.1', 'Mock Round 1: Non-Coding'], ['11.2', 'Mock Round 1: Coding'], ['11.3', 'Mock Round 2'], ['11.4', 'Final Review']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  AIO.LESSONS = AIO.LESSONS || [];   // full lessons, in course order, added by the unit files
  AIO.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = AIO.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) AIO.LESSONS[at] = L; else AIO.LESSONS.push(L);
    AIO.LESSONS.sort((a, b) => AIO.order(a.id) - AIO.order(b.id));
    return L;
  };
  AIO.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  AIO.unitOf = u => AIO.UNITS.find(x => x.u === +u);
  AIO.get = id => AIO.LESSONS.find(L => L.id === id);
  AIO.ready = id => !!AIO.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  AIO.score = (stars, id) => {
    const L = AIO.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  AIO.done = (stars, id) => { const L = AIO.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  AIO.solved = (stars, id) => { const L = AIO.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  AIO.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  AIO.count = () => AIO.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  AIO.unitDone = (stars, u) => { const ls = AIO.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === AIO.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => AIO.done(stars, L.id)) };

  // Ranks by stars, from a first-day coder to a Round 1 qualifier (44 lessons x 12 challenges x 3 stars = 1584).
  AIO.RANKS = [
    [0, 'Rookie', '🎒'], [12, 'Coder', '💻'], [30, 'Debugger', '🐞'], [60, 'Data Explorer', '🧭'],
    [100, 'Pattern Finder', '📊'], [150, 'Model Builder', '🧩'], [220, 'Neural Networker', '🧠'],
    [300, 'ML Engineer', '⚙️'], [400, 'Olympiad Contender', '🥈'], [500, 'Olympiad Ready', '🏆']
  ];
  AIO.rank = stars => {
    let i = 0; AIO.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = AIO.RANKS[i], next = AIO.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier, like the AP Classroom Editions: all of Unit 1 is free for everyone. Later units need a teacher's class.
  // Class lesson locks: classes/{code}.aioOpen = lesson ids the teacher opened; a class that never set it has all of Unit 1 open.
  AIO.INTRO_VIDEO = window.AIO_INTRO_VIDEO || '';
  AIO.FREE_UNIT = 1;
  AIO.FIRST = '1.1';
  AIO.freeIds = () => AIO.OUTLINE.filter(o => o.unit === AIO.FREE_UNIT).map(o => o.id);
  AIO.openList = cls => (cls && Array.isArray(cls.aioOpen)) ? cls.aioOpen.map(String) : AIO.freeIds();
  // Lesson videos come from /ai-olympiad/videos.js (shared with the self-study course).
  AIO.VIDEOS = Object.fromEntries(Object.keys(window.AIO_LESSON_VIDEOS || {}).filter(k => window.aioVid(k)).map(k => [k, { short: window.aioVid(k) }]));
  AIO.UNIT_VIDEOS = {};
  // Round 1 facts shown on the home page (check each year: usaaio.org).
  AIO.ROUND1 = { date: 'February 19, 2027', reg: 'January 31, 2027' };
  AIO.AI_HINTS = false;
})(typeof window !== 'undefined' ? window : globalThis);
