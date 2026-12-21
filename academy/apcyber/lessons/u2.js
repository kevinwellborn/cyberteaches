// AP Cybersecurity Classroom Edition · Unit 2: Securing Spaces. All writing is original CyberTeaches content.
// Format: see lessons/u1.js.
(function(CY){
CY.lesson({
  id: '2.1', title: 'Cyber Foundations', tagline: 'The CIA triad, threats, vulnerabilities, risk and layers of defense',
  goal: 'Use the CIA triad to describe what an attack harms, and explain risk with threats, vulnerabilities, likelihood and impact.',
  learn: [
    { h: 'The CIA triad', html: `<p>Every security goal fits into three ideas, called the <b>CIA triad</b>:</p>
      <ul><li><b>Confidentiality:</b> only the right people can see the data. (A stolen password list breaks it.)</li><li><b>Integrity:</b> data is correct and not changed without permission. (A hacked grade breaks it.)</li><li><b>Availability:</b> systems and data work when people need them. (A website knocked offline breaks it.)</li></ul>`,
      tip: 'Ask: was it seen (confidentiality), changed (integrity), or blocked (availability)?' },
    { h: 'Threats, vulnerabilities and risk', html: `<ul><li>A <b>vulnerability</b> is a weakness, like an unlocked door or an old unpatched laptop.</li><li>A <b>threat</b> is anyone or anything that could use that weakness: a thief, a hacker, a flood.</li><li><b>Risk</b> is how likely the bad thing is, and how bad it would be: <b>risk = likelihood × impact</b>.</li></ul>
      <p>A threat with no vulnerability to use is low risk. A big vulnerability nobody would ever find is low risk too. Defenders spend their time on the highest risks first.</p>` },
    { h: 'Controls and defense in depth', html: `<p>A <b>control</b> is anything that lowers risk. Controls come in three kinds:</p>
      <ul><li><b>Managerial</b> (rules and plans): a password policy, security training.</li><li><b>Technical</b> (technology): a firewall, encryption, MFA.</li><li><b>Physical</b> (the real world): a lock, a fence, a guard.</li></ul>
      <p><b>Defense in depth</b> means layering many controls, so if one fails, the next one still protects you, like a castle with a moat, a wall and guards.</p>` }
  ],
  vocab: [['confidentiality', 'only the right people can see the data', 'confidencialidad'], ['integrity', 'data is correct and not changed without permission', 'integridad'],
    ['availability', 'systems work when people need them', 'disponibilidad'], ['vulnerability', 'a weakness that could be used in an attack', 'vulnerabilidad'],
    ['threat', 'someone or something that could cause harm', 'amenaza'], ['risk', 'how likely harm is and how bad it would be', 'riesgo'], ['control', 'something that lowers risk', 'control (medida de seguridad)']],
  frames: ['This attack harms ___ because the data was ___.', 'The vulnerability is ___ and the threat is ___.', 'This risk is high because ___.'],
  recap: 'Seen = confidentiality, changed = integrity, blocked = availability. Risk = likelihood × impact. Layer your controls.',
  challenges: [
    { t: 'mc', q: 'Ransomware locks every file at a hospital. The files are not stolen or changed, but nobody can open them. Which part of the CIA triad is hit hardest?', a: ['Availability', 'Confidentiality', 'Integrity', 'None of them'], c: 0,
      why: 'The data still exists but cannot be used. Losing access is a loss of availability.' },
    { t: 'sort', q: 'Which part of the CIA triad does each attack harm?', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['A hacker posts the school\'s student addresses online.', 0], ['Someone changes a price on a store website from $90 to $9.', 1], ['A flood of fake traffic knocks the class website offline.', 2], ['A student changes a test score in the gradebook.', 1], ['A stranger reads a doctor\'s notes over her shoulder.', 0], ['A power outage shuts down the library computers.', 2]],
      why: 'Seen by the wrong people = confidentiality. Changed without permission = integrity. Not working when needed = availability.' },
    { t: 'mc', q: 'A school laptop has not been updated in two years. What is that?', a: ['A vulnerability', 'A threat', 'A control', 'An impact'], c: 0,
      why: 'Missing updates is a weakness an attacker could use. That makes it a vulnerability.' },
    { t: 'sort', q: 'Threat or vulnerability?', bins: ['Threat', 'Vulnerability'],
      items: [['A cybercriminal gang', 0], ['A password written on a sticky note', 1], ['A hurricane', 0], ['A door that does not close all the way', 1], ['An angry former employee', 0], ['A website that never got its security patch', 1]],
      why: 'Threats are who or what could cause harm. Vulnerabilities are the weaknesses they could use.' },
    { t: 'mc', scene: { table: [['Risk', 'Likelihood', 'Impact'], ['A: Laptop stolen from a locked office', 'Low', 'Medium'], ['B: Phishing email tricks a staff member', 'High', 'High'], ['C: Meteor hits the data center', 'Very low', 'Very high'], ['D: Printer runs out of paper', 'High', 'Very low']] },
      q: 'Which risk should the school work on first?', a: ['B', 'A', 'C', 'D'], c: 0, keep: true,
      why: 'Risk = likelihood × impact. Phishing is both likely and harmful, so it is the highest risk.' },
    { t: 'sort', q: 'What kind of control is each one?', bins: ['Managerial', 'Technical', 'Physical'],
      items: [['A rule that passwords must be 14 characters', 0], ['A firewall', 1], ['A locked server room door', 2], ['Yearly security awareness training', 0], ['Multi-factor authentication', 1], ['A security guard at the entrance', 2]],
      why: 'Managerial = rules, plans and training. Technical = technology. Physical = things in the real world.' },
    { t: 'mc', q: 'A school uses a firewall, antivirus, MFA, locked doors and staff training all at once. What is this strategy called?', a: ['Defense in depth', 'Least privilege', 'Single point of failure', 'Social engineering'], c: 0,
      why: 'Layering many controls means one failure does not leave everything open. That is defense in depth.' },
    { t: 'type', q: 'Risk depends on two things: how likely something is, and its ___. Type the missing word.', ans: ['impact', 'the impact'], ph: 'one word',
      hint: 'How bad would it be if it happened?', why: 'Risk = likelihood × impact.' },
    { t: 'multi', q: 'Which of these protect integrity (data stays correct)? Choose all that apply.', a: ['Only letting teachers edit grades', 'Keeping a log of every grade change', 'Checking a file\'s hash to see if it was changed', 'Adding a second internet connection', 'Putting a privacy screen on a laptop'],
      c: [0, 1, 2], why: 'Limiting who can edit, logging changes and checking hashes protect integrity. A backup internet line protects availability, and a privacy screen protects confidentiality.' },
    { t: 'order', q: 'Put the steps of handling a risk in order.', items: ['Identify what you need to protect', 'Find the threats and vulnerabilities', 'Rate each risk by likelihood and impact', 'Choose controls for the highest risks first', 'Check again later, because risks change'],
      why: 'Know your assets, find what could go wrong, rate it, fix the biggest risks first, and keep reviewing.' },
    { t: 'spot', title: 'Read the incident report', q: 'Tap each line that describes a vulnerability (a weakness), not the threat or the harm.',
      lines: ['Incident: a thief stole a laptop from the main office.', 'The office door was propped open during lunch.', 'The laptop was not locked to the desk with a cable.', 'The laptop had no disk encryption.', 'The thief sold the laptop online.', 'Student records on the laptop were exposed.'],
      c: [1, 2, 3], hint: 'Look for the weaknesses that made the theft possible or worse.',
      why: 'The propped door, the missing cable lock and the missing encryption are weaknesses. The thief is the threat, and the exposed records are the harm (a loss of confidentiality).' },
    { t: 'mc', q: 'AP-style: A company encrypts its customer database. Which part of the CIA triad does this mainly protect?', a: ['Confidentiality', 'Availability', 'Integrity', 'Accountability'], c: 0,
      why: 'Encryption keeps people who are not allowed from reading the data. That protects confidentiality.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"An attacker floods a school's website with traffic so students cannot reach it. Which security goal is most affected?","a":["Availability","Confidentiality","Integrity","Non-repudiation"],"c":0},
    {"q":"Which statement best describes a vulnerability?","a":["A weakness that could be exploited","A person who attacks systems","A control that stops attacks","The cost of an attack"],"c":0},
    {"q":"A security team rates a risk as very likely but with very low impact. Compared with a risk that is likely and has high impact, it should usually be…","a":["handled after the higher risk","handled first","ignored forever","given the same priority"],"c":0},
    {"q":"Which is an example of a managerial control?","a":["A written acceptable use policy","A firewall","A door lock","Disk encryption"],"c":0}
  ] } }
});

CY.lesson({
  id: '2.2', title: 'Physical Vulnerabilities and Attacks', tagline: 'Tailgating, dumpster diving, badge cloning and stolen laptops',
  goal: 'Recognize physical attacks on people, buildings and devices, and explain why physical access can defeat digital security.',
  learn: [
    { h: 'If they can touch it, they can own it', html: `<p>Firewalls and passwords do not help much if an attacker can walk into the server room, steal a laptop, or plug a device into a computer. That is why <b>physical security</b> is part of cybersecurity.</p>` },
    { h: 'Physical attacks on people and places', html: `<ul><li><b>Tailgating:</b> following an authorized person through a secure door without their permission. (<b>Piggybacking</b> is the same thing, but the person lets you in on purpose.)</li>
      <li><b>Shoulder surfing:</b> watching someone type a password or PIN.</li><li><b>Dumpster diving:</b> searching trash for papers with passwords, names or account numbers.</li>
      <li><b>Impersonation:</b> dressing as a delivery driver, repair worker or inspector to get inside.</li></ul>` },
    { h: 'Physical attacks on devices', html: `<ul><li><b>Theft</b> of laptops, phones and drives, which may hold unencrypted data.</li><li><b>Malicious USB drives:</b> a dropped drive that installs malware when plugged in (baiting). Some look like a USB drive but act like a keyboard and type commands.</li>
      <li><b>Badge cloning:</b> copying the signal from a contactless access card with a hidden reader.</li><li><b>Lock picking</b> and <b>bypassing</b> weak locks or propped doors.</li><li><b>Unattended devices:</b> an unlocked computer someone walked away from.</li></ul>`,
      tip: 'Many physical attacks are also social engineering: they work because people are polite and helpful.' }
  ],
  vocab: [['physical security', 'protecting buildings, rooms and devices in the real world', 'seguridad física'], ['tailgating', 'following someone through a secure door without permission', 'acceso a cuestas'],
    ['piggybacking', 'entering with an authorized person who lets you in', 'piggybacking (entrar con permiso de otro)'], ['dumpster diving', 'searching trash for useful information', 'buscar en la basura'],
    ['badge cloning', 'copying the signal from an access card', 'clonación de tarjetas'], ['impersonation', 'pretending to be someone else', 'suplantación']],
  frames: ['This is a physical attack because ___.', 'The attacker gets in by ___.', 'Digital security fails here because ___.'],
  recap: 'Physical access can defeat digital security. Watch doors, devices, trash and screens.',
  challenges: [
    { t: 'mc', q: 'A person carrying two big boxes follows an employee through a badge-only door before it closes. The employee never noticed. What is this?', a: ['Tailgating', 'Piggybacking', 'Dumpster diving', 'Badge cloning'], c: 0,
      why: 'Following someone in without their knowledge or permission is tailgating. If the employee had held the door on purpose, it would be piggybacking.' },
    { t: 'sort', q: 'Name each physical attack.', bins: ['Tailgating', 'Shoulder surfing', 'Dumpster diving', 'Badge cloning', 'Impersonation'],
      items: [['Reading a teacher\'s password as she types it in the library', 1], ['Digging through recycling bins behind the district office for printed reports', 2], ['A hidden card reader in a backpack copies badges in the elevator', 3], ['Walking in right behind a staff member at the side door', 0], ['Wearing a fake "Internet Repair" vest to reach the network closet', 4]],
      why: 'Each attack uses a different physical trick: following, watching, digging, copying signals or pretending.' },
    { t: 'mc', q: 'Why can stealing a laptop be a data breach, even if the thief only wanted the hardware?', a: ['Files on an unencrypted drive can be read by anyone who has it', 'Laptops send all their files to the thief automatically', 'Stolen laptops delete the cloud', 'It is not a data breach'], c: 0,
      why: 'Without disk encryption, anyone holding the laptop can pull the drive and read the data, so confidentiality is lost.' },
    { t: 'mc', q: 'An employee finds a USB drive labeled "Layoffs 2027" in the parking lot. What should she do?', a: ['Give it to IT or security without plugging it in', 'Plug it in to find the owner', 'Plug it into a home computer instead', 'Throw it away in the office trash'], c: 0,
      why: 'Dropped drives are a classic baiting attack. Plugging it in anywhere could run malware. IT can handle it safely.' },
    { t: 'spot', title: 'Walk the office', q: 'You are checking an office for physical weaknesses. Tap every problem you see.',
      lines: ['The server closet door is propped open with a trash can.', 'Visitors sign in at the front desk and get a badge.', 'A sticky note with "WiFi: Panther2026!" is on a monitor.', 'A laptop is unlocked and logged in at an empty desk.', 'Printed student reports are in the regular recycling bin.', 'The back door closes and locks by itself.'],
      c: [0, 2, 3, 4], hint: 'Four lines are problems. Visitor sign-in and a self-locking door are good.',
      why: 'A propped door, a visible password, an unlocked unattended laptop and sensitive papers in recycling are all weaknesses. Visitor badges and self-locking doors are good controls.' },
    { t: 'mc', q: 'A "fire inspector" with a clipboard asks to see every room, including the server room, but has no appointment. What is the attacker most likely doing?', a: ['Impersonation to gain physical access', 'Badge cloning', 'Dumpster diving', 'Shoulder surfing'], c: 0,
      why: 'Pretending to be an inspector (with a uniform and clipboard) is impersonation. Check with the office before letting anyone in.' },
    { t: 'multi', q: 'Which items in the trash could help an attacker? Choose all that apply.', a: ['A printed staff phone list', 'An old sticky note with a login', 'A bank statement', 'An org chart with names and job titles', 'An empty pizza box', 'A banana peel'],
      c: [0, 1, 2, 3], why: 'Names, phone numbers, logins and account details help attackers plan social engineering or log in. Shred them.' },
    { t: 'mc', q: 'What is the difference between tailgating and piggybacking?', a: ['In piggybacking the authorized person knowingly lets the attacker in', 'Piggybacking only happens at night', 'Tailgating needs a cloned badge', 'There is no difference'], c: 0,
      why: 'Tailgating: the authorized person does not know. Piggybacking: they hold the door or let the person in on purpose.' },
    { t: 'sort', q: 'Is each situation mainly a physical vulnerability, or is it fine?', bins: ['Physical vulnerability', 'Fine'],
      items: [['A computer that locks itself after 2 minutes', 1], ['A server room with a window that opens to the parking lot', 0], ['Backup drives stored in an unlocked desk drawer', 0], ['A shredder next to the printer', 1], ['A badge reader on the server room door', 1], ['An Ethernet port in the public lobby that connects to the staff network', 0]],
      why: 'Open windows, unlocked backups and staff network ports in public areas are weaknesses. Auto-lock, shredders and badge readers are controls.' },
    { t: 'type', q: 'Searching through trash for passwords and documents is called dumpster ___. Type the missing word.', ans: ['diving', 'dumpster diving'], ph: 'one word', why: 'Dumpster diving: looking through trash or recycling for useful information.' },
    { t: 'order', q: 'Order these from the outside of a school building to the most sensitive place.', items: ['The parking lot', 'The front entrance', 'The main hallway', 'The staff workroom', 'The locked server room'],
      why: 'Physical security thinks in zones. Each zone closer to the sensitive core should be harder to reach.' },
    { t: 'mc', q: 'AP-style: A small device that looks like a USB drive acts like a keyboard and types commands when plugged in. What is the best way to reduce this risk?', a: ['Block unknown USB devices and train staff never to plug in found devices', 'Use a longer Wi-Fi password', 'Add more monitors', 'Turn off the screen saver'], c: 0,
      why: 'Device control (blocking unapproved USB devices) plus training stops a malicious USB device from running commands.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"An employee holds a secure door open for a visitor who does not have a badge. Which attack does this allow?","a":["Piggybacking","Dumpster diving","Phishing","Badge cloning"],"c":0},
    {"q":"Why is physical security important to cybersecurity?","a":["Physical access can bypass many digital controls","Physical security replaces passwords","Attackers never use physical methods","It only matters for banks"],"c":0},
    {"q":"An attacker searches a company's trash for printed network diagrams. This is…","a":["Dumpster diving","Shoulder surfing","Tailgating","Malware"],"c":0},
    {"q":"Which control best reduces the impact of a stolen laptop?","a":["Full-disk encryption","A bigger screen","A faster processor","A desktop wallpaper policy"],"c":0}
  ] } }
});

CY.lesson({
  id: '2.3', title: 'Protecting Physical Spaces', tagline: 'Locks, badges, vestibules, guards and the layers of a secure building',
  goal: 'Choose physical controls for a space, and classify controls as deterrent, preventive, detective or corrective.',
  learn: [
    { h: 'Layers from the fence to the server', html: `<p>Good physical security works in <b>zones</b>: the parking lot, the building, the hallways, the offices, and the most sensitive rooms. Each layer adds controls, so it gets harder to reach the core.</p>
      <ul><li><b>Outside:</b> fences, gates, lighting, bollards (posts that stop cars), signs.</li><li><b>Entrances:</b> badge readers, guards, visitor check-in and escorts.</li><li><b>Sensitive rooms:</b> locked doors, <b>access control vestibules</b>, cameras.</li><li><b>Devices:</b> cable locks, locked racks, screen locks, encryption.</li></ul>` },
    { h: 'What each control does', html: `<ul><li><b>Deterrent:</b> discourages an attack. ("Video surveillance in use" sign, bright lights.)</li><li><b>Preventive:</b> stops it. (A lock, a fence, a vestibule.)</li>
      <li><b>Detective:</b> notices it. (A camera recording, a door alarm, badge logs.)</li><li><b>Corrective:</b> fixes things after. (Restoring from a backup, replacing a broken lock.)</li></ul>`,
      tip: 'One control can do two jobs. A visible camera deters and detects.' },
    { h: 'Access control vestibules and least privilege', html: `<p>An <b>access control vestibule</b> (sometimes called a mantrap) is a small space with two doors. The second door opens only after the first one closes, so only one person gets through at a time. That stops tailgating.</p>
      <p><b>Least privilege</b> means people get access only to the rooms they need. A teacher's badge opens classrooms, not the server room.</p>
      <p>Habits matter too: a <b>clean desk</b> policy, <b>shredding</b> papers, and <b>escorting</b> visitors.</p>` }
  ],
  vocab: [['deterrent control', 'a control that discourages an attack', 'control disuasivo'], ['preventive control', 'a control that stops an attack', 'control preventivo'],
    ['detective control', 'a control that notices an attack', 'control de detección'], ['corrective control', 'a control that fixes things after an attack', 'control correctivo'],
    ['access control vestibule', 'a two-door entry that lets one person through at a time', 'vestíbulo de control de acceso'], ['least privilege', 'giving people only the access they need', 'mínimo privilegio']],
  frames: ['This is a ___ control because it ___.', 'To protect the server room, I would add ___.', 'Only ___ should have access to ___.'],
  recap: 'Layer the space in zones. Deter, prevent, detect, correct. Give each badge only the doors it needs.',
  challenges: [
    { t: 'sort', q: 'What does each control mainly do?', bins: ['Deterrent', 'Preventive', 'Detective', 'Corrective'],
      items: [['A "Trespassers will be prosecuted" sign', 0], ['A locked server room door', 1], ['A door alarm that sounds when forced open', 2], ['Replacing a smashed lock and reviewing the footage plan', 3], ['A tall fence with a locked gate', 1], ['Badge logs showing who entered', 2]],
      why: 'Deterrents discourage, preventive controls stop, detective controls notice, corrective controls fix after the fact.' },
    { t: 'mc', q: 'Which control best stops tailgating into a data center?', a: ['An access control vestibule', 'A warning sign', 'Motion-sensor lights', 'A paper visitor log'], c: 0,
      why: 'A vestibule only lets one person through at a time, so nobody can slip in behind someone else.' },
    { t: 'mc', q: 'A sign says "This area is under video surveillance." What kind of control is the sign itself?', a: ['Deterrent', 'Preventive', 'Corrective', 'Technical'], c: 0,
      why: 'The sign discourages attempts but cannot stop anyone. That makes it a deterrent.' },
    { t: 'order', q: 'Order these controls from the outside of a campus in to the server.', items: ['Fence and gate around the parking lot', 'Badge reader at the building entrance', 'Locked door to the IT hallway', 'Access control vestibule at the data center', 'Locked server rack'],
      why: 'Each layer is closer to the most sensitive equipment. That is defense in depth for physical spaces.' },
    { t: 'mc', q: 'A teacher\'s badge opens her classroom and the staff lounge, but not the server room. Which idea is this?', a: ['Least privilege', 'Tailgating', 'Availability', 'Dumpster diving'], c: 0,
      why: 'She has only the access her job needs. That is least privilege.' },
    { t: 'multi', q: 'Which controls protect a laptop in a busy library? Choose all that apply.', a: ['A cable lock to the table', 'Screen lock after a short time', 'Full-disk encryption', 'A privacy screen filter', 'A brighter screen', 'Leaving it logged in so you can come back quickly'],
      c: [0, 1, 2, 3], why: 'A cable lock stops grab-and-go theft, the screen lock and encryption protect data, and a privacy screen stops shoulder surfing.' },
    { t: 'sort', q: 'Managerial or physical control?', bins: ['Managerial', 'Physical'],
      items: [['A clean desk policy', 0], ['Bollards in front of the entrance', 1], ['A rule that visitors must be escorted', 0], ['A locked cabinet for backup drives', 1], ['Security guard on patrol', 1], ['Training staff to challenge people without badges', 0]],
      why: 'Rules and training are managerial. Things you can touch, and guards, are physical controls.' },
    { t: 'spot', title: 'Plan the server room', q: 'A school is redesigning its server room. Tap each idea that would make it MORE secure.',
      lines: ['Put the server room next to the cafeteria with a glass wall so people can see the blinking lights.', 'Use a badge reader so only IT staff can enter.', 'Add a camera that records the door.', 'Keep the door propped open so it does not overheat.', 'Install fire suppression and cooling designed for servers.', 'Lock the server racks inside the room.'],
      c: [1, 2, 4, 5], hint: 'Two ideas make it worse. Remember availability counts too.',
      why: 'Badge access, a camera, proper fire suppression and cooling, and locked racks help. A glass wall in a busy area and a propped door make it worse.' },
    { t: 'type', q: 'A two-door entry where the second door opens only after the first one closes is an access control ___. Type the missing word.', ans: ['vestibule', 'access control vestibule'], ph: 'one word',
      near: ['mantrap', 'Yes, people also call it a mantrap. The newer name is access control ___.'], why: 'An access control vestibule lets only one person through at a time.' },
    { t: 'mc', q: 'Why are bollards placed in front of some building entrances?', a: ['To stop a vehicle from driving through the doors', 'To read badges', 'To record video', 'To cool the server room'], c: 0,
      why: 'Bollards are strong posts that stop cars and trucks. They are a preventive physical control.' },
    { t: 'mc', q: 'A visitor arrives for a meeting. Which process is the most secure?', a: ['Sign in, show ID, get a visitor badge, and be escorted', 'Walk in and find the meeting room', 'Borrow an employee\'s badge', 'Wait outside until someone holds the door'], c: 0,
      why: 'Check-in, ID, a temporary badge and an escort make sure the visitor is expected and supervised.' },
    { t: 'mc', q: 'AP-style: A company wants to discourage break-ins at night and also have evidence if one happens. Which single control best does both?', a: ['Visible security cameras that record', 'A clean desk policy', 'A longer password policy', 'Encrypted email'], c: 0,
      why: 'Visible cameras deter people who see them, and the recordings detect and document what happened.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Which control is designed mainly to prevent tailgating into a secure area?","a":["Access control vestibule","Security awareness poster","Camera recording","Visitor sign-in sheet only"],"c":0},
    {"q":"A security camera that records an intruder is primarily a…","a":["Detective control","Corrective control","Managerial control","Compensating password"],"c":0},
    {"q":"Giving employees badge access only to the rooms they need for their job is an example of…","a":["Least privilege","Defense in depth","Social engineering","Availability"],"c":0},
    {"q":"Which is a deterrent control?","a":["A warning sign about guard dogs","Restoring from a backup","A locked door","An intrusion alarm log"],"c":0}
  ] } }
});

CY.lesson({
  id: '2.4', title: 'Detecting Physical Attacks', tagline: 'Badge logs, cameras, alarms and tamper-evident seals',
  goal: 'Read badge logs and other evidence to detect a physical attack, and explain why detection needs someone to review it.',
  learn: [
    { h: 'Detection: knowing something happened', html: `<p>No control stops every attack, so defenders also need to <b>detect</b> them. Detective controls create <b>evidence</b>:</p>
      <ul><li><b>Badge (access) logs:</b> who opened which door, and when.</li><li><b>Cameras</b> (CCTV): video of what happened.</li><li><b>Alarms and sensors:</b> door-forced or door-held-open alarms, motion sensors, glass-break sensors.</li><li><b>Tamper-evident seals:</b> stickers or tape that show damage if a device case or box was opened.</li><li><b>Visitor logs:</b> who visited, who they met, and when they left.</li></ul>` },
    { h: 'Reading the clues', html: `<p>Look for things that break the normal pattern:</p>
      <ul><li>A badge used at <b>3 a.m.</b> or on a holiday.</li><li><b>Impossible travel:</b> the same badge at two buildings one minute apart (the badge may be cloned).</li><li><b>Many denied</b> attempts at one door.</li><li>A door <b>held open</b> for a long time (tailgating).</li><li>A person on camera with <b>no badge swipe</b> to match.</li></ul>`,
      scene: { log: ['DATE   TIME   BADGE  NAME        DOOR          RESULT', '03/14  07:58  1042   M. Rivera   Main entrance  GRANTED', '03/14  02:51  1077   J. Patel    Server room    GRANTED', '03/14  09:02  1077   J. Patel    North campus   GRANTED', '03/14  09:03  1077   J. Patel    South campus   GRANTED'] },
      tip: 'In the log above, J. Patel at 2:51 a.m. is unusual, and being at two campuses one minute apart is impossible. Someone may have cloned the badge.' },
    { h: 'Someone has to look', html: `<p>Logs and cameras only help if someone <b>reviews</b> them, or if the system sends an <b>alert</b>. Good programs set rules, such as "alert when the server room opens after hours," and keep evidence safe so it can be used in an investigation.</p>` }
  ],
  vocab: [['detective control', 'a control that notices or records an attack', 'control de detección'], ['access log', 'a record of who opened which door and when', 'registro de acceso'],
    ['CCTV', 'security cameras that record video', 'circuito cerrado de televisión'], ['tamper-evident seal', 'a seal that shows if something was opened', 'sello de seguridad (evidencia de manipulación)'],
    ['alert', 'a warning sent when something unusual happens', 'alerta'], ['evidence', 'facts or records that show what happened', 'evidencia']],
  frames: ['This line is suspicious because ___.', 'The evidence shows ___.', 'The team should be alerted when ___.'],
  recap: 'Detective controls create evidence, but only if someone reviews it or an alert fires. Look for what breaks the normal pattern.',
  challenges: [
    { t: 'spot', title: 'Badge log', mono: true, q: 'Tap each badge log line that should be investigated.',
      lines: ['07:45  1021 A. Lee     Main door     GRANTED', '08:02  1033 R. Gomez   Main door     GRANTED', '02:17  1050 T. Nguyen  Server room   GRANTED', '12:10  1021 A. Lee     Cafeteria     GRANTED', '12:30  1066 S. Brown   Server room   DENIED', '12:31  1066 S. Brown   Server room   DENIED', '12:31  1066 S. Brown   Server room   DENIED', '15:30  1033 R. Gomez   Main door     GRANTED'],
      c: [2, 4, 5, 6], hint: 'Look for odd hours and repeated failures.',
      why: 'A server room entry at 2:17 a.m. and three denied attempts in a row are unusual. Normal school-day entries are not.' },
    { t: 'mc', q: 'Badge 2210 opens a door at the north campus at 10:00, and the south campus (20 minutes away) at 10:01. What is the most likely explanation?', a: ['The badge was cloned or is being shared', 'The employee drove very fast', 'The clock is always right, so nothing is wrong', 'It is a normal pattern'], c: 0,
      why: 'Nobody can be in two places 20 minutes apart within one minute. This impossible travel suggests a copied or shared badge.' },
    { t: 'sort', q: 'What kind of control is each one?', bins: ['Preventive', 'Detective'],
      items: [['A tamper-evident seal on a computer case', 1], ['A lock on the network closet', 0], ['A door-held-open alarm', 1], ['A fence', 0], ['Reviewing the visitor log each week', 1], ['An access control vestibule', 0]],
      why: 'Preventive controls stop the attack. Detective controls notice it or create evidence after it starts.' },
    { t: 'mc', q: 'Why put tamper-evident tape on a server\'s case?', a: ['To show whether someone opened it', 'To stop the case from opening', 'To keep the server cool', 'To encrypt its files'], c: 0,
      why: 'The tape does not stop anyone. It reveals that the case was opened, so it is a detective control.' },
    { t: 'mc', scene: { paper: 'Camera, staff entrance, 07:51: two people enter.\nBadge log, staff entrance, 07:51: one badge swipe (1042, M. Rivera).' },
      q: 'What does this evidence suggest?', a: ['Someone tailgated or piggybacked in behind M. Rivera', 'M. Rivera has two badges', 'The camera is broken', 'Nothing unusual happened'], c: 0,
      why: 'Two people entered but only one badge was used. Comparing the camera with the log reveals tailgating.' },
    { t: 'multi', q: 'Which events should trigger an automatic alert? Choose all that apply.', a: ['The server room door opens at 3 a.m. on a Sunday', 'A secure door is held open for 2 minutes', 'Five denied badge attempts at one door in a minute', 'A glass-break sensor triggers in the records room', 'A teacher badges into her classroom at 7:50 a.m.'],
      c: [0, 1, 2, 3], why: 'After-hours access, long door-held events, repeated denials and glass breaks are all unusual. A teacher entering her room before school is normal.' },
    { t: 'order', q: 'A door-forced alarm goes off at the server room. Put the response in order.', items: ['The alarm alerts the security team', 'Security checks the live camera and sends someone to the door', 'The team secures the area and checks what was touched', 'They save the camera video and badge logs as evidence', 'They write a report and fix whatever failed'],
      why: 'Alert, verify, contain, preserve evidence, then report and correct. Saving evidence early keeps it from being lost.' },
    { t: 'type', q: 'A record of who opened which door and when is called an access ___. Type the missing word.', ans: ['log', 'access log', 'logs'], ph: 'one word', why: 'An access (badge) log records each door event with the badge, time and result.' },
    { t: 'mc', q: 'A school has 40 cameras, but nobody ever watches the video and there are no alerts. What is the biggest problem?', a: ['Attacks may not be noticed until much later, or ever', 'The cameras use too much electricity', 'The video is too clear', 'Cameras are preventive controls'], c: 0,
      why: 'Detective controls only help if someone reviews the evidence or gets an alert. Unwatched video is often found only after the damage is done.' },
    { t: 'spot', title: 'Visitor log', q: 'Tap each visitor log entry that needs follow-up.',
      lines: ['09:00  Dana Cole  · visiting Ms. Park · badge V12 · left 09:45', '10:15  "Mike" (no last name) · visiting IT · badge V13 · left: —', '11:00  Sam Ortiz  · visiting Principal · badge V14 · left 11:30', '13:20  Lee Wang  · visiting (blank) · badge V15 · left 13:25', '14:00  Ana Ruiz  · visiting Counselor · badge V16 · left 14:50'],
      c: [1, 3], hint: 'Look for missing names, missing hosts and visitors who never signed out.',
      why: '"Mike" gave no last name and never signed out, and the 13:20 visitor listed nobody to visit. Both need follow-up.' },
    { t: 'mc', q: 'Which detective control would best notice someone opening a locked cabinet of backup drives?', a: ['A tamper-evident seal or an alarm sensor on the cabinet', 'A "Staff only" sign', 'A strong Wi-Fi password', 'A clean desk policy'], c: 0,
      why: 'A seal or sensor shows or reports that the cabinet was opened. A sign only deters, and the others do not watch the cabinet.' },
    { t: 'mc', q: 'AP-style: Badge logs show an employee\'s badge opening the data center every night at 1 a.m., but the employee works days and has not lost the badge. What should the security team do first?', a: ['Compare camera footage with the badge logs and talk to the employee', 'Ignore it because the badge is valid', 'Delete the logs to save space', 'Give the employee a second badge'], c: 0,
      why: 'Investigate with more evidence: the camera shows who used the badge, and the employee can confirm whether the badge was cloned or lent.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"The same badge opens doors at two buildings 20 miles apart one minute apart. What is the most likely explanation?","a":["The badge was cloned","The reader is slow","The employee drove fast","The log is normal"],"c":0},
    {"q":"A tamper-evident seal on a server case is torn. What does this tell you?","a":["Someone may have opened the case","The server is overheating","The badge reader failed","Nothing important"],"c":0},
    {"q":"Why do cameras and logs need someone to review them or send alerts?","a":["Evidence only helps if someone notices it","Cameras stop attacks by themselves","Logs delete attackers","Reviews make doors stronger"],"c":0},
    {"q":"Which is a detective control?","a":["A glass-break sensor","A locked fence gate","A warning sign","A security policy poster"],"c":0}
  ] } }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
