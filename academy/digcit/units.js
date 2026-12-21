// Digital Citizenship Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/digcit/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// A middle school course (grades 6 to 8, fine for any beginner) on being safe, kind and smart online. One level for
// everyone (Kevin 2026-12-17: no Easy/Medium/Hard). Built as a copy of the AP Networking Classroom Edition.
// Every explanation, challenge and question is original CyberTeaches writing, and every person, app, website and
// message in the challenges is made up. The lesson content is in lessons/u1.js ..., which call DCT.lesson({...}).
(function(root){
  const DCT = root.DCT = root.DCT || {};
  DCT.NAME = 'Digital Citizenship Classroom Edition';
  DCT.UNITS = [
    { u: 1, title: 'My Digital Life', color: '#3B5BDB', soft: '#E5EAFB',
      blurb: 'What a digital citizen is, the footprint you leave online, healthy screen time, and a safe online identity.' },
    { u: 2, title: 'Privacy and Safety', color: '#0E7C86', soft: '#DDF1F2',
      blurb: 'Private information, strong passwords and 2-step login, scams and phishing, strangers and gaming, and app permissions.' },
    { u: 3, title: 'Kindness and Community', color: '#C2417A', soft: '#F7E0EA',
      blurb: 'What cyberbullying is, being an upstander, tone in group chats, and how to block, report and get help.' },
    { u: 4, title: 'News and Media Literacy', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Fact, opinion or ad, checking sources, edited photos and AI fakes, and how influencers, ads and feeds work.' },
    { u: 5, title: 'Create and Share Responsibly', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'Who owns what you find online, giving credit, using AI tools the right way, and a class campaign project.' }
  ];
  // Every lesson of the course. Lessons without a unit file entry yet are shown as "Coming soon".
  DCT.OUTLINE = [
    ['1.1', 'What Is a Digital Citizen?'], ['1.2', 'My Digital Footprint'], ['1.3', 'Screen Time and Balance'], ['1.4', 'My Online Identity'],
    ['2.1', 'Private or Public?'], ['2.2', 'Strong Passwords and 2-Step Login'], ['2.3', 'Scams and Phishing'], ['2.4', 'Strangers and Online Gaming'],
    ['2.5', 'Privacy Settings and App Permissions'],
    ['3.1', 'What Is Cyberbullying?'], ['3.2', 'Be an Upstander'], ['3.3', 'Group Chats and Tone'], ['3.4', 'Block, Report, Tell'],
    ['4.1', 'Fact, Opinion or Ad?'], ['4.2', 'Check the Source'], ['4.3', 'Edited Photos and AI Fakes'], ['4.4', 'Influencers, Ads and Algorithms'],
    ['5.1', 'Who Owns It?'], ['5.2', 'Give Credit'], ['5.3', 'Using AI Tools the Right Way'], ['5.4', 'Digital Citizenship Campaign']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  DCT.LESSONS = DCT.LESSONS || [];   // full lessons, in course order, added by the unit files
  DCT.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = DCT.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) DCT.LESSONS[at] = L; else DCT.LESSONS.push(L);
    DCT.LESSONS.sort((a, b) => DCT.order(a.id) - DCT.order(b.id));
    return L;
  };
  DCT.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  DCT.unitOf = u => DCT.UNITS.find(x => x.u === +u);
  DCT.get = id => DCT.LESSONS.find(L => L.id === id);
  DCT.ready = id => !!DCT.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  DCT.score = (stars, id) => {
    const L = DCT.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  DCT.done = (stars, id) => { const L = DCT.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  DCT.solved = (stars, id) => { const L = DCT.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  DCT.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  DCT.count = () => DCT.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  DCT.unitDone = (stars, u) => { const ls = DCT.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === DCT.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => DCT.done(stars, L.id)) };

  // Ranks by stars (21 lessons x 12 challenges x 3 stars = 756).
  DCT.RANKS = [
    [0, 'Digital Newcomer', '🎒'], [12, 'Screen Scout', '🔭'], [36, 'Footprint Finder', '👣'], [72, 'Privacy Protector', '🔒'],
    [120, 'Password Pro', '🔑'], [180, 'Phish Spotter', '🎣'], [250, 'Upstander', '🙋'], [330, 'Kindness Captain', '💬'],
    [420, 'Fact Checker', '🔎'], [520, 'Media Detective', '🕵️'], [620, 'Creative Citizen', '🎨'], [700, 'Digital Citizen Hero', '🏆']
  ];
  DCT.rank = stars => {
    let i = 0; DCT.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = DCT.RANKS[i], next = DCT.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier (same as the other Classroom Editions): all of Unit 1 is free for everyone. Units 2-5 need a teacher's
  // class (teachers and parents/homeschools register for a free account first). Class lesson locks: classes/{code}.dctOpen =
  // lesson ids the teacher opened; a class that never set it has all of Unit 1 open.
  DCT.INTRO_VIDEO = '';   // Kevin is making the videos (2026-12-17); add the YouTube ids here when they are up.
  DCT.FREE_UNIT = 1;
  DCT.FIRST = '1.1';
  DCT.freeIds = () => DCT.OUTLINE.filter(o => o.unit === DCT.FREE_UNIT).map(o => o.id);
  DCT.openList = cls => (cls && Array.isArray(cls.dctOpen)) ? cls.dctOpen.map(String) : DCT.freeIds();
  // Videos from the CyberTeaches YouTube channel, one per lesson (watched in class): {'1.1': {short: '<id>', at: '<ISO time>'}}.
  // 3D videos, playlist "Digital Citizenship" (PLZMSoRi2ChAY), scheduled on YouTube one a day at 7 PM Pacific. `at` = that
  // publish time: before it the video is still private, so the lesson shows "Video coming" instead of the player.
  // A lesson without a video skips the Watch card, and its slides use a "Read with a partner" step instead.
  DCT.VIDEOS = {
    '1.1': {short: 'oikfW17xd_c', at: '2026-12-20T19:00:00-08:00'},
    '1.2': {short: 'MvdUmjykbs0', at: '2026-12-21T19:00:00-08:00'},
    '1.3': {short: 'u94f5bw87vU', at: '2026-12-22T19:00:00-08:00'},
    '1.4': {short: 'DlSSNJo6AtU', at: '2026-12-23T19:00:00-08:00'},
    '2.1': {short: 'UO-imq5866k', at: '2026-12-24T19:00:00-08:00'},
    '2.2': {short: 'CX38G12m1Fc', at: '2026-12-25T19:00:00-08:00'},
    '2.3': {short: 'nLbbWDYDXOw', at: '2026-12-26T19:00:00-08:00'},
    '2.4': {short: 'yOf_CYfWxVI', at: '2026-12-27T19:00:00-08:00'},
    '2.5': {short: 'qQVNxnGGU68', at: '2026-12-28T19:00:00-08:00'},
    '3.1': {short: '8YM5i2onyio', at: '2026-12-29T19:00:00-08:00'},
    '3.2': {short: '02Kl7WQjwOI', at: '2026-12-30T19:00:00-08:00'},
    '3.3': {short: 'TjaJOD0qcIU', at: '2026-12-31T19:00:00-08:00'},
    '3.4': {short: 'zbQH7Z4eMas', at: '2027-01-01T19:00:00-08:00'},
    '4.1': {short: 'NdhDTBW6X2U', at: '2027-01-02T19:00:00-08:00'},
    '4.2': {short: 'WTekuJDnD54', at: '2027-01-03T19:00:00-08:00'},
    '4.3': {short: 'un7M6Jjls_c', at: '2027-01-04T19:00:00-08:00'},
    '4.4': {short: 'yoafZS4aAvw', at: '2027-01-05T19:00:00-08:00'},
    '5.1': {short: 'fu82aOBjqD4', at: '2027-01-06T19:00:00-08:00'},
    '5.2': {short: 'dYf8lz5woPM', at: '2027-01-07T19:00:00-08:00'},
    '5.3': {short: 'b1nAegBxIeU', at: '2027-01-08T19:00:00-08:00'},
    '5.4': {short: '3mC0b5XGL4c', at: '2027-01-09T19:00:00-08:00'}
  };
  DCT.videoLive = (v, now) => !!(v && v.short) && (!v.at || (now || Date.now()) >= Date.parse(v.at));
  DCT.UNIT_VIDEOS = {};
  // The AI coach ("Stuck?" hint and "Explain in my language") needs learnHelp support for course 'digcit'
  // (assets/ai/digcit.json + a functions deploy). Off until then.
  DCT.AI_HINTS = false;
  // Quiz Battle: one 10-question game per lesson in academy/quiz/digcit-sets.js (node tools/digcit/quiz-build.js).
  DCT.QUIZ = true;
})(typeof window !== 'undefined' ? window : globalThis);
