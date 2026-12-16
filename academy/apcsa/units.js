// AP Computer Science A (AP CSA, Java) Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/apcsa/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// Units and topics follow the AP Computer Science A course framework (2025-26 revision, 4 units, 53 topics), like the
// self-study course at /apcsa/. Every explanation, challenge and question in this course is original CyberTeaches writing.
// The lesson content is in lessons/u1.js ... u4.js, which call CSAC.lesson({...}).
(function(root){
  const CSAC = root.CSAC = root.CSAC || {};
  CSAC.NAME = 'AP CSA Classroom Edition';
  CSAC.UNITS = [
    { u: 1, title: 'Using Objects and Methods', color: '#2F6FDE', soft: '#E3ECFC',
      blurb: 'First Java programs: variables, types, expressions, casting, calling methods, the Math class, creating objects and working with Strings.' },
    { u: 2, title: 'Selection and Iteration', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'Boolean expressions, if statements, while and for loops, String algorithms, nested loops and counting how often code runs.' },
    { u: 3, title: 'Class Creation', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Designing and writing your own classes: instance variables, constructors, methods, static members, scope and this.' },
    { u: 4, title: 'Data Collections', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'Data ethics, arrays, ArrayLists, 2D arrays, text files, searching and sorting, and recursion.' }
  ];
  // Every lesson of the course, one per topic of the course framework. Lessons without a unit file entry yet are shown
  // as "Coming soon".
  CSAC.OUTLINE = [
    ['1.1', 'Algorithms, Programming and Compilers'], ['1.2', 'Variables and Data Types'], ['1.3', 'Expressions and Output'],
    ['1.4', 'Assignment Statements and Input'], ['1.5', 'Casting and Range of Variables'], ['1.6', 'Compound Assignment Operators'],
    ['1.7', 'APIs and Libraries'], ['1.8', 'Documentation with Comments'], ['1.9', 'Method Signatures'],
    ['1.10', 'Calling Class Methods'], ['1.11', 'The Math Class'], ['1.12', 'Objects: Instances of Classes'],
    ['1.13', 'Object Creation and Storage'], ['1.14', 'Calling Instance Methods'], ['1.15', 'String Manipulation'],
    ['2.1', 'Algorithms with Selection and Repetition'], ['2.2', 'Boolean Expressions'], ['2.3', 'if Statements'],
    ['2.4', 'Nested if Statements'], ['2.5', 'Compound Boolean Expressions'], ['2.6', 'Comparing Boolean Expressions'],
    ['2.7', 'while Loops'], ['2.8', 'for Loops'], ['2.9', 'Selection and Iteration Algorithms'],
    ['2.10', 'String Algorithms'], ['2.11', 'Nested Iteration'], ['2.12', 'Informal Run-Time Analysis'],
    ['3.1', 'Abstraction and Program Design'], ['3.2', 'Impact of Program Design'], ['3.3', 'Anatomy of a Class'],
    ['3.4', 'Constructors'], ['3.5', 'Writing Methods'], ['3.6', 'Passing and Returning Object References'],
    ['3.7', 'Class Variables and Methods'], ['3.8', 'Scope and Access'], ['3.9', 'The this Keyword'],
    ['4.1', 'Ethical and Social Issues Around Data Collection'], ['4.2', 'Introduction to Using Data Sets'], ['4.3', 'Array Creation and Access'],
    ['4.4', 'Array Traversals'], ['4.5', 'Array Algorithms'], ['4.6', 'Using Text Files'],
    ['4.7', 'Wrapper Classes'], ['4.8', 'ArrayList Methods'], ['4.9', 'ArrayList Traversals'],
    ['4.10', 'ArrayList Algorithms'], ['4.11', '2D Array Creation and Access'], ['4.12', '2D Array Traversals'],
    ['4.13', '2D Array Algorithms'], ['4.14', 'Searching Algorithms'], ['4.15', 'Sorting Algorithms'],
    ['4.16', 'Recursion'], ['4.17', 'Recursive Searching and Sorting']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  CSAC.LESSONS = CSAC.LESSONS || [];   // full lessons, in course order, added by the unit files
  CSAC.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = CSAC.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) CSAC.LESSONS[at] = L; else CSAC.LESSONS.push(L);
    CSAC.LESSONS.sort((a, b) => CSAC.order(a.id) - CSAC.order(b.id));
    return L;
  };
  CSAC.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  CSAC.unitOf = u => CSAC.UNITS.find(x => x.u === +u);
  CSAC.get = id => CSAC.LESSONS.find(L => L.id === id);
  CSAC.ready = id => !!CSAC.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  CSAC.score = (stars, id) => {
    const L = CSAC.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  CSAC.done = (stars, id) => { const L = CSAC.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  CSAC.solved = (stars, id) => { const L = CSAC.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  CSAC.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  CSAC.count = () => CSAC.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  CSAC.unitDone = (stars, u) => { const ls = CSAC.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === CSAC.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => CSAC.done(stars, L.id)) };

  // Ranks by stars, from a first-day Java coder to the chief technology officer (53 lessons x 12 challenges x 3 stars = 1908).
  CSAC.RANKS = [
    [0, 'New Coder', '🎒'], [20, 'Hello World', '👋'], [60, 'Bug Hunter', '🐞'], [120, 'Loop Wrangler', '🔁'],
    [200, 'Junior Developer', '💻'], [300, 'Class Builder', '🧱'], [430, 'Object Architect', '🏗️'], [580, 'Array Ace', '📊'],
    [760, 'Software Engineer', '⚙️'], [970, 'Algorithm Designer', '🧩'], [1220, 'Lead Engineer', '🚀'], [1500, 'Chief Technology Officer', '👑']
  ];
  CSAC.rank = stars => {
    let i = 0; CSAC.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = CSAC.RANKS[i], next = CSAC.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier (same as the other AP Classroom Editions): all of Unit 1 is free for everyone. Units 2-4 need a teacher's
  // class. Class lesson locks: classes/{code}.csaOpen = lesson ids the teacher opened; a class that never set it has all
  // of Unit 1 open.
  CSAC.INTRO_VIDEO = 'mPBXiSRlsvI'; // AP CSA Classroom Edition intro video (CyberTeaches playlist)
  CSAC.FREE_UNIT = 1;
  CSAC.FIRST = '1.1';
  CSAC.freeIds = () => CSAC.OUTLINE.filter(o => o.unit === CSAC.FREE_UNIT).map(o => o.id);
  CSAC.openList = cls => (cls && Array.isArray(cls.csaOpen)) ? cls.csaOpen.map(String) : CSAC.freeIds();
  // Videos from the CyberTeaches YouTube channel (the same ones as the self-study course, apcsa/content.js AP_VIDEOS).
  CSAC.VIDEOS = {
    '1.1': { short: 'dFnyu6XmZ5k' }, '1.2': { short: 'Mncr8A07djA' }, '1.3': { short: 'jQ_vLGNIxvE' },
    '1.4': { short: 'aoFOvXRW5eQ' }, '1.5': { short: '9hKQlUgsmBo' }, '1.6': { short: 'QLZkoWGvOzc' }
  };
  CSAC.UNIT_VIDEOS = {};
  // The AI coach ("Stuck?" hint and "Explain in my language") needs assets/ai/apcsa.json and the learnHelp function to
  // know this course. Off until that is built and deployed.
  CSAC.AI_HINTS = false;
})(typeof window !== 'undefined' ? window : globalThis);
