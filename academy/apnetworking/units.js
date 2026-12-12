// AP Networking Classroom Edition: units, lesson list, ranks and scoring helpers.
// Shared by the course page (academy/apnetworking/), the Teacher Dashboard tab and the teacher-resources generator (Node).
// Units and topics follow the order of the AP Networking course framework (4 units, 22 topics), like the self-study
// course at /networking/. Every explanation, challenge and question in this course is original CyberTeaches writing.
// The lesson content is in lessons/u1.js ... u4.js, which call APN.lesson({...}).
(function(root){
  const APN = root.APN = root.APN || {};
  APN.NAME = 'AP Networking Classroom Edition';
  APN.UNITS = [
    { u: 1, title: 'Managing My Connections', color: '#0E7C86', soft: '#DDF1F2',
      blurb: 'One device and its connection: troubleshooting a slow device, getting the best Wi-Fi, threats to my device, and locking it down.' },
    { u: 2, title: 'Managing My Shared Connections', color: '#2F6FDE', soft: '#E3ECFC',
      blurb: 'A small office or home network: fixing connections, MAC and IP addresses, cables and upgrades, AI suggestions, and securing the network.' },
    { u: 3, title: 'Managing Many Connections', color: '#D97E16', soft: '#FBEBD7',
      blurb: 'Bigger networks: planning devices, switching and topologies, configuring IP addresses, subnets, VLANs, firewalls, and fixing a segmented LAN.' },
    { u: 4, title: 'Managing Our Global Connections', color: '#7A4FD0', soft: '#ECE4FA',
      blurb: 'The internet and large networks: the CIA triad, protocols and the OSI model, the command line, routing, IDS/IPS, IPv6 and reliability.' }
  ];
  // Every lesson of the course, one per topic of the course framework. Lessons without a unit file entry yet are shown
  // as "Coming soon".
  APN.OUTLINE = [
    ['1.1', 'Troubleshooting My Device'], ['1.2', 'Getting the Most Out of My Wi-Fi'], ['1.3', 'Threats to My Device'], ['1.4', 'Securing My Device'],
    ['2.1', 'Troubleshooting a Home Network'], ['2.2', 'MAC and IP Addresses'], ['2.3', 'Upgrading My Network'], ['2.4', 'AI Suggestions and Media Servers'],
    ['2.5', 'Security Needs of a Home Network'], ['2.6', 'Firewalls and Segmentation'],
    ['3.1', 'Planning a Network'], ['3.2', 'Switching and Topologies'], ['3.3', 'Configuring and Verifying a LAN'], ['3.4', 'Subnetting and Segmentation Security'],
    ['3.5', 'Firewall Rules and Filtering'], ['3.6', 'Fixing a Segmented LAN'],
    ['4.1', 'When Networks Break: the CIA Triad'], ['4.2', 'Protocols and the OSI Model'], ['4.3', 'The Command Line and SFTP'], ['4.4', 'Routing Across the Internet'],
    ['4.5', 'Monitoring and Defending a Large Network'], ['4.6', 'IPv6 and Reliable Networks']
  ].map(([id, title]) => ({ id, title, unit: +id.split('.')[0] }));
  APN.LESSONS = APN.LESSONS || [];   // full lessons, in course order, added by the unit files
  APN.lesson = L => {
    L.unit = +L.id.split('.')[0];
    L.challenges.forEach((c, i) => { c.n = i + 1; c.key = L.id + '-' + (i + 1) });
    const at = APN.LESSONS.findIndex(x => x.id === L.id);
    if (at >= 0) APN.LESSONS[at] = L; else APN.LESSONS.push(L);
    APN.LESSONS.sort((a, b) => APN.order(a.id) - APN.order(b.id));
    return L;
  };
  APN.order = id => { const [u, t] = String(id).split('.').map(Number); return u * 100 + t };
  APN.unitOf = u => APN.UNITS.find(x => x.u === +u);
  APN.get = id => APN.LESSONS.find(L => L.id === id);
  APN.ready = id => !!APN.get(id);

  // Scoring. stars = {'1.1-3': 3, ...}: 3 stars = right on the first try, 2 = second try, 1 = later.
  // Lesson score out of 100 like the other courses: 3 stars = 100, 2 = 90, 1 = 80 per challenge, not done = 0.
  APN.score = (stars, id) => {
    const L = APN.get(id); if (!L) return 0;
    return Math.round(L.challenges.reduce((t, c) => { const s = (stars || {})[c.key] || 0; return t + (s === 3 ? 100 : s === 2 ? 90 : s === 1 ? 80 : 0) }, 0) / L.challenges.length);
  };
  APN.done = (stars, id) => { const L = APN.get(id); return !!L && L.challenges.every(c => (stars || {})[c.key] > 0) };
  APN.solved = (stars, id) => { const L = APN.get(id); return L ? L.challenges.filter(c => (stars || {})[c.key] > 0).length : 0 };
  APN.total = stars => Object.values(stars || {}).map(Number).filter(v => v > 0).reduce((a, b) => a + b, 0);
  APN.count = () => APN.LESSONS.reduce((t, L) => t + L.challenges.length, 0);
  APN.unitDone = (stars, u) => { const ls = APN.LESSONS.filter(L => L.unit === +u); return ls.length > 0 && ls.length === APN.OUTLINE.filter(o => o.unit === +u).length && ls.every(L => APN.done(stars, L.id)) };

  // Ranks by stars, from a help desk trainee to the chief information officer (22 lessons x 12 challenges x 3 stars = 792).
  APN.RANKS = [
    [0, 'Help Desk Trainee', '🎒'], [12, 'Help Desk Tech', '🎧'], [36, 'Cable Runner', '🔌'], [72, 'Desktop Support', '🖥️'],
    [120, 'Network Technician', '🛠️'], [180, 'Wi-Fi Specialist', '📶'], [250, 'Network Administrator', '🗄️'], [330, 'Security Analyst', '🛡️'],
    [420, 'Network Engineer', '🌐'], [520, 'Senior Network Engineer', '⚙️'], [630, 'Network Architect', '🏗️'], [730, 'Chief Information Officer', '👑']
  ];
  APN.rank = stars => {
    let i = 0; APN.RANKS.forEach((r, k) => { if (stars >= r[0]) i = k });
    const r = APN.RANKS[i], next = APN.RANKS[i + 1];
    return { i, min: r[0], name: r[1], icon: r[2], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };

  // Free tier (same as AP CSP Classroom Edition): all of Unit 1 is free for everyone. Units 2-4 need a teacher's class
  // (teachers and parents/homeschools register for a free account first). Class lesson locks: classes/{code}.apnOpen =
  // lesson ids the teacher opened; a class that never set it has all of Unit 1 open.
  APN.INTRO_VIDEO = 'VHHWw8bSQO4'; // "AP Networking: Start Here" (CyberTeaches)
  APN.FREE_UNIT = 1;
  APN.FIRST = '1.1';
  APN.freeIds = () => APN.OUTLINE.filter(o => o.unit === APN.FREE_UNIT).map(o => o.id);
  APN.openList = cls => (cls && Array.isArray(cls.apnOpen)) ? cls.apnOpen.map(String) : APN.freeIds();
  // Videos from the CyberTeaches "AP Networking Study Guide Videos" playlist: one video per topic (watched in class).
  APN.VIDEOS = {
    '1.1': { short: '6cj6NVQJM5k' }, '1.2': { short: 's9IGZATVupg' }, '1.3': { short: 'CA1tsmrqhh4' }, '1.4': { short: '7M5oex6NXss' },
    '2.1': { short: 'TD8kSN6jMrY' }, '2.2': { short: 'Iwu5jVxhWSs' }, '2.3': { short: 'Vo_nt0S4RHo' }, '2.4': { short: 'hjpBf8YnRUU' },
    '2.5': { short: 'E8ZMFhdeCaI' }, '2.6': { short: 'Knk4_RxHca4' },
    '3.1': { short: 'g4tiOcS9ap0' }, '3.2': { short: 'iF2EID71N5w' }, '3.3': { short: '3pWmihH95PA' }, '3.4': { short: 'PZ-hZbC_wmY' },
    '3.5': { short: '-tQ74DjmtK4' }, '3.6': { short: 'MbVlsRCu8jA' },
    '4.1': { short: 'wq-3JorQ0iM' }, '4.2': { short: 'IfDcWDGdIzY' }, '4.3': { short: 'zHXm1jx2EaI' }, '4.4': { short: 'P5DXiI3nqd8' },
    '4.5': { short: 'TbietugZvTc' }, '4.6': { short: '7VsHr9oyRV0' }
  };
  // Team labs, one per unit, from the self-study course (/networking/), each built on the unit scenario of the course
  // framework. Shown as a "Unit lab" row on the course page and in the teacher kit. Keys and setup notes: /networking/teachers/.
  APN.LABS = {
    1: { n: 1, title: 'The Case of the Sluggish Device', url: '/networking/lab-1/', periods: 3, sim: 'Help Desk: Fix the Laptop', simShort: 'Troubleshoot pretend laptops with real tools', simBlurb: 'Fix pretend laptops with Task Manager, storage, ping, ipconfig and Wi-Fi tools, then verify and write up the ticket', blurb: 'Diagnose a slow laptop from CPU, RAM, storage, Wi-Fi and ping readings, then record a device recovery walkthrough.' },
    2: { n: 2, title: 'Computer Lab Disconnected', url: '/networking/lab-2/', periods: 4, sim: 'Home Network Help Desk', simShort: 'Troubleshoot pretend home networks with real tools', simBlurb: 'Fix four families\' networks with the router admin page, modem lights, ipconfig, ping and a speed test, then verify and write up the ticket', blurb: 'Work six help desk tickets from indicator lights, ipconfig and ping, document the room\'s network, then secure and segment it.' },
    3: { n: 3, title: 'Game Day Network Design', url: '/networking/lab-3/', periods: 5, sim: 'School Network Help Desk', simShort: 'Troubleshoot a pretend school network with real tools', simBlurb: 'Fix four tickets on a school network split into VLANs with ipconfig, ping, the switch, DHCP pools, the firewall ACL and a Wi-Fi analyzer, then verify and write up the ticket', blurb: 'Design a tournament network: devices by role, switches and WAPs, VLANs and subnets, firewall rules, and a simulator build.' },
    4: { n: 4, title: 'Grocery Store Downtime', url: '/networking/lab-4/', periods: 4, sim: 'Store Network Incident Desk', simShort: 'Investigate pretend store network incidents with real tools', simBlurb: 'Solve four incidents at a grocery chain with nslookup, tracert, SFTP, the routing table, the firewall, the switch and the IDS, then verify and write up the incident', blurb: 'Investigate an incident with SFTP, IDS logs and tracert, analyze the CIA impact, and fix a flat network with VLANs.' }
  };
  APN.LAB_KEYS = '/networking/teachers/';
  // sim = a browser lab (lab.html?unit=N, data in labs/unitN.js), scored out of 100 and saved as reviews.labN.
  APN.UNIT_VIDEOS = { 1: 'MVMnDmaN914', 2: 's42axRh3K3I', 3: 'x8lsFXba5Xg', 4: 'jMyvRzbc2Ow' };
  // The AI coach for challenges ("Stuck?" hint and "Explain in my language") needs the learnHelp function deployed with
  // assets/ai/apnetworking.json support. Rebuild with node tools/ai/build-puzzles.js after challenge edits.
  APN.AI_HINTS = true;
})(typeof window !== 'undefined' ? window : globalThis);
