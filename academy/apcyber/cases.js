// AP Cybersecurity Classroom Edition: the SOC career path, case files and agency badges (Kevin 2026-12-18).
// Every lesson is a "case" for the CyberTeaches Security Operations Center (SOC). Solving all of a lesson's challenges
// closes the case and earns its agency badge. Closed cases move the student up the career path, from Intern to CISO.
// Nothing new is saved: a case is closed when CY.done(stars, id) is true. Loaded after units.js and before course.js
// (course page, Teacher Dashboard, certificate page). All case stories are original and made up; any name is fictional.
(function(root){
  const CY = root.CY = root.CY || {};
  CY.AGENCY = 'CyberTeaches SOC';
  // [lesson id, client, case name, brief, badge name, badge icon]
  const C = [
    ['1.1', 'Kestrel Ridge High School', 'The Locked-Out Login', 'Teachers got an email that says their accounts will be locked in one hour. Three teachers clicked the link. Find the tricks in the message and tell the staff what to do next.', 'Phish Spotter', '🎣'],
    ['1.2', 'Harbor Credit Union', 'The Copycat Page', 'Members say the bank\'s login page looks "a little off". Read each web address like a pro and find out which login pages are fakes.', 'URL Detective', '🔗'],
    ['1.3', 'Bean There Café', 'Two Networks, One Name', 'Customers found two Wi-Fi networks with the café\'s name. Since then, some of their accounts were hacked. Find the evil twin and teach customers how to stay safe.', 'Wi-Fi Guardian', '📶'],
    ['1.4', 'Kestrel Ridge Middle School', 'The Fake Principal Call', 'The office got a voicemail in the principal\'s voice asking for gift cards, fast. The principal says it was not them. Investigate deepfakes and AI-written scams.', 'Deepfake Buster', '🎭'],
    ['1.5', 'Northstar Hospital', 'Robot on Night Watch', 'The hospital\'s new AI tool sends hundreds of alerts every night and the staff are tired. Decide which alerts are real, and where people must stay in charge.', 'AI Wrangler', '🤖'],
    ['2.1', 'Kestrel City Library', 'The Risk Report', 'The library board wants to know what to protect first. Use the CIA triad, threats, vulnerabilities and risk to build their plan.', 'Risk Ranker', '⚖️'],
    ['2.2', 'Pinecrest Robotics', 'Who Held the Door?', 'A laptop with design files is gone from a locked office, and nobody swiped a badge. Find out how the thief got in.', 'Door Watcher', '🚪'],
    ['2.3', 'County Records Office', 'Build the Fortress', 'The county is building a new server room. Plan the layers of physical security, from the parking lot to the server rack.', 'Layer Builder', '🏰'],
    ['2.4', 'Riverside Data Center', 'The 2 A.M. Swipe', 'The badge log shows someone entered the server room at 2 a.m. Use logs, cameras, alarms and seals to find out what happened.', 'Night Watch', '🌙'],
    ['3.1', 'Kestrel Ridge School District', 'Knock, Knock, Who\'s Scanning?', 'Someone is knocking on every port of the district network. Learn how packets, addresses and ports work, and which attacks abuse them.', 'Port Patrol', '🔌'],
    ['3.2', 'Sunny Days Daycare', 'The Open Guest Network', 'The daycare\'s Wi-Fi uses old settings and the router still has its default password. Secure the wireless network and write simple rules for staff.', 'Wireless Warden', '📡'],
    ['3.3', 'MegaMart Store #42', 'Wall Off the Cameras', 'Attackers got into a smart camera and then reached the payment system. Split the network into zones so that can\'t happen again.', 'Zone Architect', '🧱'],
    ['3.4', 'Kestrel Ridge High School', 'Rule the Gate', 'The school firewall lets the wrong traffic in. Read the rules from the top, find the mistakes and fix the order.', 'Gatekeeper', '🔥'],
    ['3.5', 'Northstar Hospital', 'Alarm in the SOC', 'The SIEM dashboard just lit up red. Read the logs and alerts and tell real attacks apart from normal traffic.', 'Signal Hunter', '📈'],
    ['4.1', 'Lopez Family Bakery', 'The Slow Laptop', 'The owner\'s laptop is slow, full of pop-ups, and runs a program nobody installed. Find out which kind of malware got in, and how.', 'Malware Tracker', '🦠'],
    ['4.2', 'Kestrel Ridge Athletics', 'Password123', 'Someone took over the coach\'s account and posted fake game times. Find out how the password fell, and set up stronger sign-ins.', 'Key Master', '🔑'],
    ['4.3', 'Kestrel Ridge School District', 'Lock Down the Laptops', 'One thousand new student laptops arrive next week. Harden them before they reach students\' hands.', 'Hardening Hero', '🛡️'],
    ['4.4', 'Northstar Hospital', 'Patient Zero', 'A clinic computer is acting strange. Find the signs of compromise in the logs and lead the first response.', 'First Responder', '🚑'],
    ['5.1', 'Kestrel Ridge Student Store', 'The Leaky Login Box', 'The store\'s website database was copied by an attacker. Find out which web attacks they used.', 'Injection Inspector', '💉'],
    ['5.2', 'Kestrel Ridge High School', 'Who Can See the Grades?', 'A summer intern could open every student\'s grades. Classify the data and give each person only the access they need.', 'Access Keeper', '🗝️'],
    ['5.3', 'Harbor Credit Union', 'The Secret Message', 'The bank must send account data to a partner without anyone else reading it. Pick the right encryption and protect the key.', 'Cipher Smith', '🔐'],
    ['5.4', 'GreenLeaf Online Store', 'Sign Here, Please', 'Shoppers see a "Not secure" warning at checkout. Use public keys, signatures and certificates to make the site trusted again.', 'Seal of Trust', '📜'],
    ['5.5', 'Kestrel Ridge Clubs App', 'Fix the Code', 'The student developers of the clubs app ask you to review their code before launch. Find the weak spots and show them safe fixes.', 'Code Guardian', '🧑‍💻'],
    ['5.6', 'Kestrel City Library', 'The Changed File', 'A file on the library website changed overnight and nobody on the team changed it. Use logs, hashes and baselines to find out what happened.', 'Integrity Inspector', '🧬']
  ];
  CY.CASES = {};
  C.forEach(([id, client, name, brief, badge, icon]) => { CY.CASES[id] = {id, no: 'CASE ' + id.replace('.', '-'), client, name, brief, badge, icon} });
  CY.caseOf = id => CY.CASES[id] || null;
  CY.casesClosed = stars => CY.LESSONS.filter(L => CY.done(stars, L.id)).length;

  // The SOC career path: promotions by cases closed (lessons with every challenge solved). Replaces the old 12 star ranks.
  CY.CAREER = [
    [0, 'Intern', '🎒', 'Learning the ropes in the SOC.'],
    [2, 'SOC Analyst (Tier 1)', '🖥️', 'Watching the alerts and sorting real from fake.'],
    [5, 'SOC Analyst (Tier 2)', '🔎', 'Digging deeper into the alerts Tier 1 sends up.'],
    [9, 'Incident Responder', '🚨', 'First on the scene when an attack is real.'],
    [14, 'Threat Hunter', '🕵️', 'Searching for attackers before any alarm goes off.'],
    [19, 'Security Architect', '🏛️', 'Designing defenses for the whole organization.'],
    [24, 'CISO', '👑', 'Chief Information Security Officer: you lead security for everyone.']
  ];
  CY.career = stars => {
    const n = CY.casesClosed(stars || {});
    let i = 0; CY.CAREER.forEach((r, k) => { if (n >= r[0]) i = k });
    const r = CY.CAREER[i], next = CY.CAREER[i + 1];
    return { i, cases: n, min: r[0], name: r[1], icon: r[2], about: r[3], next: next ? { at: next[0], name: next[1], icon: next[2] } : null };
  };
  // Kept for older callers: the rank now comes from cases closed, so it needs the stars map, not a star total.
  CY.rank = stars => CY.career(typeof stars === 'object' ? stars : {});

  // A badge patch, drawn as SVG: a shield in the unit's color with the case icon. Grey and faded until earned.
  const escX = t => String(t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  CY.badgeSVG = (id, earned, size = 88) => {
    const k = CY.caseOf(id), u = CY.unitOf(+id.split('.')[0]) || {color: '#0F7B78'}, col = earned ? u.color : '#9AA7B2', uid = 'bg' + id.replace('.', '_') + (earned ? 'e' : 'n');
    return `<svg class="cybadge${earned ? ' on' : ''}" viewBox="0 0 100 112" width="${size}" height="${Math.round(size * 1.12)}" role="img" aria-label="${escX(k ? k.badge : 'Badge')}${earned ? '' : ' (not earned yet)'}">
      <defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="${earned ? '#0D1B2A' : '#6B7782'}" stop-opacity=".85"/></linearGradient></defs>
      <path d="M50 3 92 17v35c0 28-18 48-42 57C26 100 8 80 8 52V17Z" fill="${earned ? '#E9B21B' : '#C9D1D8'}"/>
      <path d="M50 10 85 22v30c0 24-15 41-35 49C30 93 15 76 15 52V22Z" fill="url(#${uid})"/>
      <circle cx="50" cy="50" r="23" fill="#fff" opacity="${earned ? .95 : .55}"/>
      <text x="50" y="59" text-anchor="middle" font-size="26" ${earned ? '' : 'opacity=".45" filter="grayscale(1)"'}>${k ? k.icon : '🛡️'}</text>
      <path d="M22 80h56l-5 9H27Z" fill="${earned ? '#fff' : '#E3E8EC'}" opacity=".92"/>
      <text x="50" y="87.5" text-anchor="middle" font-size="7.5" font-weight="800" font-family="Bricolage Grotesque,Trebuchet MS,sans-serif" fill="${earned ? '#0D1B2A' : '#6B7782'}">${escX(id)}</text></svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
