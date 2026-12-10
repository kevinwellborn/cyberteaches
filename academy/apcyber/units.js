// AP Cybersecurity Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/apcyber/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// Unit and topic names follow the outline of the AP Cybersecurity course framework; every explanation, challenge and
// question in this course is original CyberTeaches writing. The lesson content itself is in lessons/u1.js ... u5.js,
// which call CY.lesson({...}).
(function(root){
  const CY = root.CY = root.CY || {};
  CY.NAME = 'AP Cybersecurity Classroom Edition';
  CY.UNITS = [
    { u: 1, title: 'Introduction to Security', color: '#2F6FDE', soft: '#E3ECFC',
      blurb: 'How attackers trick people, fake login pages, public Wi-Fi, and how AI changes both attack and defense.' },
    { u: 2, title: 'Securing Spaces', color: '#2E9363', soft: '#DDF2E7',
      blurb: 'The CIA triad and risk, then attacking, protecting and monitoring buildings and server rooms.' },
    { u: 3, title: 'Securing Networks', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Network attacks, wireless security, segmentation, firewalls and spotting attacks in network logs.' },
    { u: 4, title: 'Securing Devices', color: '#C2417A', soft: '#F7E0EA',
      blurb: 'Malware, passwords and MFA, hardening laptops and phones, and finding a compromised device.' },
    { u: 5, title: 'Securing Applications and Data', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'Web app attacks, access control, encryption and hashing, secure code, and detecting data breaches.' }
  ];
  // Every lesson of the course. ready: false = shown as "Coming soon" until its unit file is published.
  CY.OUTLINE = [
    ['1.1', 'Understanding Social Engineering'], ['1.2', 'Suspicious Website Logins'], ['1.3', 'Best Practices for Public Networks'],
    ['1.4', 'AI-Based Cyber Attacks'], ['1.5', 'AI in Cyber Defense'],
    ['2.1', 'Cyber Foundations'], ['2.2', 'Physical Vulnerabilities and Attacks'], ['2.3', 'Protecting Physical Spaces'], ['2.4', 'Detecting Physical Attacks'],
    ['3.1', 'Network Vulnerabilities and Attacks'], ['3.2', 'Wireless Security and Network Policies'], ['3.3', 'Network Segmentation'],
    ['3.4', 'Firewalls'], ['3.5', 'Detecting Network Attacks'],
    ['4.1', 'Device Vulnerabilities and Attacks'], ['4.2', 'Authentication'], ['4.3', 'Protecting Devices'], ['4.4', 'Detecting Attacks on Devices'],
    ['5.1', 'Application and Data Attacks'], ['5.2', 'Access Controls'], ['5.3', 'Protecting Data with Cryptography'],
    ['5.4', 'Asymmetric Cryptography'], ['5.5', 'Protecting Applications'], ['5.6', 'Detecting Attacks on Data and Applications']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  CY.LESSONS = CY.LESSONS || [];   // full lessons, in course order, added by the unit files
  CY.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = CY.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) CY.LESSONS[at] = L; else CY.LESSONS.push(L);
    CY.LESSONS.sort((a, b) => CY.order(a.id) - CY.order(b.id));
    return L;
  };
  CY.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  CY.unitOf = u => CY.UNITS.find(x => x.u === +u);
  CY.get = id => CY.LESSONS.find(L => L.id === id);
  CY.ready = id => !!CY.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  CY.score = (stars, id) => {
    const L = CY.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  CY.done = (stars, id) => { const L = CY.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  CY.solved = (stars, id) => { const L = CY.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  CY.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  CY.count = () => CY.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  CY.unitDone = (stars, u) => { const ls = CY.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === CY.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => CY.done(stars, L.id)) };

  // Ranks by stars, from the help desk to the CISO.
  CY.RANKS = [
    [0, 'Recruit', '🎒'], [10, 'Trainee', '🔰'], [30, 'Help Desk Tech', '🎧'], [60, 'Junior Analyst', '🔎'],
    [100, 'Security Analyst', '🛡️'], [150, 'SOC Analyst', '🖥️'], [210, 'Incident Responder', '🚨'], [280, 'Threat Hunter', '🕵️'],
    [360, 'Penetration Tester', '🗝️'], [450, 'Security Engineer', '⚙️'], [550, 'Security Architect', '🏛️'], [650, 'Chief Security Officer', '👑']
  ];
  CY.rank = stars => {
    let i = 0; CY.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = CY.RANKS[i], next = CY.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Class lesson locks: classes/{code}.cyOpen = lesson ids the teacher opened. A class that never set it has only Lesson 1.1 open.
  CY.FIRST = '1.1';
  CY.openList = cls => (cls && Array.isArray(cls.cyOpen)) ? cls.cyOpen.map(String) : [CY.FIRST];
  // Videos from the CyberTeaches YouTube channel: short = in class (Watch slide / Learn step), long = homework.
  CY.VIDEOS = {
    '1.1': { short: 'prpLC7ohABg', long: 'XX8NA2dA9QA' }, '1.2': { short: 'j4xlJywICwU', long: 'qnUEGd0f8Nw' },
    '1.3': { short: 'bOFPI8XkjzM', long: '3N3jH85aUtw' }, '1.4': { short: 'xS1c9JsYWkY', long: 'QFn3t6HZzDE' },
    '1.5': { short: 'WWfbUp8B-NI', long: 'eDbiZ9xM-V4' }, '2.1': { short: 'jwJAtdEA494', long: 'fKbkm9IuPqw' },
    '2.2': { short: 'rvqNgftIpow', long: 'Z4Ww5pNqb1U' }, '2.3': { short: '4GrkAyGsWcY', long: 'GGUpd-LAC_w' },
    '2.4': { short: '2NOYEgqdx94', long: 'W2hz-Lgn_70' }, '3.1': { short: 'ctOYN73xNhY', long: 'uFBa-2CK_Gw' },
    '3.2': { short: 'amjrPynONo8', long: '-ItdV9A1p0o' }, '3.3': { short: 'OgzsWc00zaA', long: 'AcuHUfga8hs' },
    '3.4': { short: 'VzvG_ty33xo', long: 'xCtUs05Oies' }, '3.5': { short: 'bafzECoPbzA', long: 'FeykARjypJk' },
    '4.1': { short: 'Vu4mbULHH-Q', long: 'ugByjAs0-IY' }, '4.2': { short: 'okdu8-JsjQE', long: 'NHiDGZR3NFo' },
    '4.3': { short: 'cD7nCjhCT9Q', long: 'QKgNqB3GL4k' }, '4.4': { short: 'UDA4yDvBChk', long: 'A7EDpMbo7nw' },
    '5.1': { short: 'CnPrMU_w0Yc', long: '-SzzS_6paAE' }, '5.2': { short: 'RlW8BpbVx38', long: 'jv58jFElY2w' },
    '5.3': { short: 'XVhPSRG65ys', long: '674fCF6BnWE' }, '5.4': { short: '1IH07yh8wQI', long: '14tG2vUdY6s' },
    '5.5': { short: 'HJ4QXPkBBac', long: 'RRacQ_qQMVU' }, '5.6': { short: 'aKvTQhoxJog', long: '4di1VJ90GDc' }
  };
  CY.UNIT_VIDEOS = { 1: 'M0ve3RCVx5A', 2: 'Ssy4H5yttmY', 3: '10Sb7CDZvqo', 4: '6EQ5pVs1vOY', 5: 'LDIoyKuS6AQ' };
})(typeof window !== 'undefined' ? window : globalThis);
