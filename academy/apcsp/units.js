// AP Computer Science Principles (AP CSP) Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/apcsp/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// Unit and topic names follow the outline of the AP Computer Science Principles course framework (5 Big Ideas); every
// explanation, challenge and question in this course is original CyberTeaches writing. The lesson content is in
// lessons/u1.js ... u6.js (Unit 6 is the Create performance task project unit), which call CSPC.lesson({...}).
(function(root){
  const CSPC = root.CSPC = root.CSPC || {};
  CSPC.NAME = 'AP CSP Classroom Edition';
  CSPC.UNITS = [
    { u: 1, title: 'Creative Development', color: '#2F6FDE', soft: '#E3ECFC',
      blurb: 'Working in teams, what programs do, planning and building a program, and finding and fixing errors.' },
    { u: 2, title: 'Data', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'Binary numbers, compression, and using programs to find patterns and answers in data.' },
    { u: 3, title: 'Algorithms and Programming', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Variables, lists, conditionals, loops, procedures, searching, simulations and the limits of algorithms.' },
    { u: 4, title: 'Computer Systems and Networks', color: '#C2417A', soft: '#F7E0EA',
      blurb: 'How the Internet works, how it keeps working when parts fail, and parallel and distributed computing.' },
    { u: 5, title: 'Impact of Computing', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'Good and harmful effects, the digital divide, bias, crowdsourcing, law and ethics, and staying safe online.' },
    { u: 6, title: 'Create Performance Task', color: '#0F7B78', soft: '#D9EFEE',
      blurb: 'The AP project: plan, build, test and record your own program, then practice the exam-day written responses.' }
  ];
  // Every lesson of the course (one per topic of the free study guide at /apcsp/). Lessons without a unit file entry
  // yet are shown as "Coming soon".
  CSPC.OUTLINE = [
    ['1.1', 'Collaboration'], ['1.2', 'Program Function and Purpose'], ['1.3', 'Program Design and Development'], ['1.4', 'Identifying and Correcting Errors'],
    ['2.1', 'Binary Numbers'], ['2.2', 'Data Compression'], ['2.3', 'Extracting Information from Data'], ['2.4', 'Using Programs with Data'],
    ['3.1', 'Variables and Assignments'], ['3.2', 'Data Abstraction'], ['3.3', 'Mathematical Expressions'], ['3.4', 'Strings'],
    ['3.5', 'Boolean Expressions'], ['3.6', 'Conditionals'], ['3.7', 'Nested Conditionals'], ['3.8', 'Iteration'],
    ['3.9', 'Developing Algorithms'], ['3.10', 'Lists'], ['3.11', 'Binary Search'], ['3.12', 'Calling Procedures'],
    ['3.13', 'Developing Procedures'], ['3.14', 'Libraries'], ['3.15', 'Random Values'], ['3.16', 'Simulations'],
    ['3.17', 'Algorithmic Efficiency'], ['3.18', 'Undecidable Problems'],
    ['4.1', 'The Internet'], ['4.2', 'Fault Tolerance'], ['4.3', 'Parallel and Distributed Computing'],
    ['5.1', 'Beneficial and Harmful Effects'], ['5.2', 'Digital Divide'], ['5.3', 'Computing Bias'], ['5.4', 'Crowdsourcing'],
    ['5.5', 'Legal and Ethical Concerns'], ['5.6', 'Safe Computing'],
    ['6.1', 'Understanding the Create Task'], ['6.2', 'Planning Your Program'], ['6.3', 'Build, Test and Record'], ['6.4', 'Written Response Practice']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  CSPC.LESSONS = CSPC.LESSONS || [];   // full lessons, in course order, added by the unit files
  CSPC.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = CSPC.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) CSPC.LESSONS[at] = L; else CSPC.LESSONS.push(L);
    CSPC.LESSONS.sort((a, b) => CSPC.order(a.id) - CSPC.order(b.id));
    return L;
  };
  CSPC.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  CSPC.unitOf = u => CSPC.UNITS.find(x => x.u === +u);
  CSPC.get = id => CSPC.LESSONS.find(L => L.id === id);
  CSPC.ready = id => !!CSPC.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  CSPC.score = (stars, id) => {
    const L = CSPC.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  CSPC.done = (stars, id) => { const L = CSPC.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  CSPC.solved = (stars, id) => { const L = CSPC.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  CSPC.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  CSPC.count = () => CSPC.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  CSPC.unitDone = (stars, u) => { const ls = CSPC.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === CSPC.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => CSPC.done(stars, L.id)) };

  // Ranks by stars, from a first-day coder to the chief technology officer (35 lessons x 12 challenges x 3 stars = 1260).
  CSPC.RANKS = [
    [0, 'New Coder', '🎒'], [15, 'Code Explorer', '🧭'], [45, 'Bug Hunter', '🐞'], [90, 'Junior Developer', '💻'],
    [150, 'App Builder', '📱'], [230, 'Data Detective', '📊'], [330, 'Algorithm Designer', '🧩'], [450, 'Software Engineer', '⚙️'],
    [590, 'Network Engineer', '🌐'], [750, 'Data Scientist', '🔬'], [920, 'Lead Engineer', '🏗️'], [1100, 'Chief Technology Officer', '👑']
  ];
  CSPC.rank = stars => {
    let i = 0; CSPC.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = CSPC.RANKS[i], next = CSPC.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier (Kevin 2026-12-07): all of Unit 1 is free for everyone. Units 2-5 need a teacher's class (teachers and
  // parents/homeschools register for a free account first). Class lesson locks: classes/{code}.cspOpen = lesson ids the
  // teacher opened; a class that never set it has all of Unit 1 open.
  CSPC.INTRO_VIDEO = 'YzpFw_QF9nA'; // "AP CSP Classroom Edition" intro (CyberTeaches, 2026-12-14; replaced Start Here H68TVGCd5QA)
CSPC.FREE_UNIT = 1;
  CSPC.FIRST = '1.1';
  CSPC.freeIds = () => CSPC.OUTLINE.filter(o => o.unit === CSPC.FREE_UNIT).map(o => o.id);
  CSPC.openList = cls => (cls && Array.isArray(cls.cspOpen)) ? cls.cspOpen.map(String) : CSPC.freeIds();
  // Videos from the CyberTeaches YouTube channel: short = in class (Learn page / Watch slide), long = homework link.
  CSPC.VIDEOS = {
    '1.1': { short: 'xygmP-YHbdg' },   // short = shorter review video (in class), long = "... Explained" (homework)
    '1.2': { short: '7RswqCwS4t0' }, '1.3': { short: 'c0TWsFoZOc4' },
    '1.4': { short: 'yXGbNeXjEHE' },
    '2.1': { short: 'YkUGr4LcWDI' }, '2.2': { short: 'BrvowMxIsMo' }, '2.3': { short: '5h7yF_SltLc' }, '2.4': { short: 'bQG9bvpoyEk' },
    '3.1': { short: 'iugwRoSYVKs' }, '3.2': { short: 'rE5OKReLTQM' }, '3.3': { short: 'FEtYdM11XNE' }, '3.4': { short: '_2_mu2gaSkU' },
    '3.5': { short: 'aQ8RrholY5k' }, '3.6': { short: 'wiKOFHGvx78' }, '3.7': { short: 'G2fFQFAdHvY' }, '3.8': { short: 'LPO_98fEJ0E' },
    '3.9': { short: 'rzQudcB_SMA' }, '3.10': { short: 'ViruKjXtUTs' }, '3.11': { short: 'n6T2wXd-SDs' }, '3.12': { short: '8P5aFsLoNm0' },
    '3.13': { short: 'ZS1dArf--is' }, '3.14': { short: '3AuEhC9JW1A' }, '3.15': { short: 'e91Ix7SsACU' },
    '3.16': { short: 'Q1kVJ-EKp-Q' }, '3.17': { short: 'jZosZAMguk8' }, '3.18': { short: '4zdVcqSkHSI' },
    '4.1': { short: '0VSxXP-VvM8' }, '4.2': { short: 'qFFs5LARHfg' }, '4.3': { short: 'vETiUqJBuAQ' },
    '5.1': { short: 'WW2TPO01hIA' }, '5.2': { short: 'REfLgZH2SfY' }, '5.3': { short: 'mL5kL7om5SM' },
    '5.4': { short: 'DNzoIWqLcUs' }, '5.5': { short: 'NSkxi6UXp9k' }, '5.6': { short: '8wCTBWAAwvs' },
    '6.1': { short: 'hoUmzH8bjSE' }, '6.2': { short: 'QBN5L3T8Iqo' }, '6.3': { short: 'Ws7eFcJ7c9k' }, '6.4': { short: 'LmLWWjUsx44' }
  };
  CSPC.UNIT_VIDEOS = { 1: '03P7zSqePew', 2: 'erTLU5dGASU', 3: 'w4GluXj58RY', 4: 'ocNhWNBNoHo', 5: 'haTm7yLUPyo' };
  // The AI coach for challenges ("Stuck?" hint and "Explain in my language") needs the learnHelp function deployed with
  // assets/ai/apcsp.json support . Rebuild with node tools/ai/build-puzzles.js after challenge edits.
  CSPC.AI_HINTS = true;
})(typeof window !== 'undefined' ? window : globalThis);
