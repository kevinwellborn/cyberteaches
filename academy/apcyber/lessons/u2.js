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
  teacher: {
    overview: 'Students learn the vocabulary that the rest of the course is built on. They classify attacks by the part of the CIA triad they harm, tell threats from vulnerabilities, rank risks with likelihood and impact, sort controls into managerial, technical and physical, and explain defense in depth.',
    objectives: ['Classify an attack by its effect on confidentiality, integrity or availability.', 'Distinguish threats, vulnerabilities and risk.', 'Rank risks using likelihood and impact.', 'Classify controls as managerial, technical or physical.', 'Explain defense in depth with an example.'],
    skills: [['Analyze risk', 'rate risks by likelihood and impact'], ['Mitigate risk', 'choose and layer controls'], ['Detect attacks', 'name what an attack harmed']],
    csta: ['3A-NI-05', '3A-NI-06', '3A-NI-08'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['classify examples into groups and explain the choice to a partner', 'explain cause and effect: what happens when each part of the CIA triad fails', 'argue which risk to fix first, with evidence from a risk table'],
    warmup: { title: 'Seen, changed or blocked?', scene: { paper: '1. Someone reads your private messages.\n2. Someone changes your game score to 0.\n3. You can\'t log in to your game for a whole day.' },
      prompt: 'Which of these would bother you the most? Why?', reveal: 'Each one breaks a different part of the CIA triad: 1 = confidentiality, 2 = integrity, 3 = availability.' },
    teach: [
      { kicker: 'Big idea', title: 'The CIA triad', cards: [['Confidentiality', 'Only the right people see it'], ['Integrity', 'It stays correct'], ['Availability', 'It works when needed']], note: 'Quick check: seen = C, changed = I, blocked = A.' },
      { kicker: 'Analyze risk', title: 'Threat + vulnerability = risk', cards: [['Vulnerability', 'A weakness: unlocked door, old software'], ['Threat', 'Who or what could use it: thief, hacker, flood'], ['Risk', 'Likelihood × impact']], note: 'Example: a house key under the mat (vulnerability) + a burglar (threat).' },
      { kicker: 'Mitigate risk', title: 'Controls in layers', cards: [['Managerial', 'Policies, training, plans'], ['Technical', 'Firewalls, encryption, MFA'], ['Physical', 'Locks, fences, guards'], ['Defense in depth', 'Many layers, so one failure is not the end']], note: 'Use a castle picture: moat, wall, gate, guards, keep.' }
    ],
    guided: { title: 'C, I or A?', items: [['A hacker leaks celebrity photos.', 'Confidentiality'], ['A virus changes numbers in a spreadsheet.', 'Integrity'], ['The school Wi-Fi goes down during a test.', 'Availability'], ['An attacker edits a news site to post fake headlines.', 'Integrity']] },
    misconceptions: ['"Threat and vulnerability mean the same thing." A threat is who or what; a vulnerability is the weakness.', '"Ransomware is only a confidentiality problem." Its main effect is on availability (and often confidentiality too, if data is stolen).', '"One strong control is enough." Every control can fail; layer them.'],
    career: 'Risk analysts and GRC (governance, risk and compliance) specialists build risk registers, rate risks by likelihood and impact, and recommend controls to leaders.',
    exit: { scene: { paper: 'The school\'s gradebook server is in an unlocked closet. Last week a student changed his own grades.' }, qs: ['Which part of the CIA triad was harmed?', 'Name the vulnerability.', 'Name one control.'], a: 'Integrity · the unlocked closet (and weak access control) · a lock on the closet, gradebook permissions, change logs.' },
    classwork: {
      A: { title: 'C, I or A?', skill: 'Analyze risk', instr: 'Write which part of the CIA triad each event harms, and the clue word that told you.', cols: ['Event', 'C, I or A?', 'Clue'],
        rows: [['A hacker steals 5,000 customer emails.', 'Confidentiality', 'steals (seen)'], ['A storm cuts power to the data center for a day.', 'Availability', 'cuts power (blocked)'], ['Malware changes the amounts on bank transfers.', 'Integrity', 'changes'], ['A website is flooded with fake traffic and goes down.', 'Availability', 'goes down'], ['An employee reads salary files she should not see.', 'Confidentiality', 'reads']] },
      B: { title: 'Rank the risks', skill: 'Analyze risk', scene: { table: [['Risk', 'Likelihood', 'Impact'], ['1. Stolen staff password from phishing', 'High', 'High'], ['2. Projector bulb burns out', 'Medium', 'Low'], ['3. Fire in the server room', 'Low', 'High'], ['4. Student guesses a weak Wi-Fi password', 'High', 'Medium']] },
        qs: [['Rank the four risks from highest to lowest. Explain your top choice.', 3, '1, 4, 3, 2 (3 and 4 can be argued). Phishing is both likely and high impact.'], ['Pick one risk and name one managerial, one technical and one physical control for it.', 3, 'Example for risk 1: training (managerial), MFA (technical), locked server room (physical, less direct). Accept reasonable answers.']] },
      C: { title: 'Threat or vulnerability?', skill: 'Analyze risk', instr: 'Name the threat and the vulnerability in each story.',
        items: [['A burglar gets in through a broken back window.', 'Threat: the burglar. Vulnerability: the broken window.'], ['A hacker breaks into a website that never got a security update.', 'Threat: the hacker. Vulnerability: the missing update.'], ['A flood ruins servers kept in the basement.', 'Threat: the flood. Vulnerability: servers stored in the basement.']] },
      D: [
        { q: 'An attacker floods a school\'s website with traffic so students cannot reach it. Which security goal is most affected?', a: ['Availability', 'Confidentiality', 'Integrity', 'Non-repudiation'], c: 0 },
        { q: 'Which statement best describes a vulnerability?', a: ['A weakness that could be exploited', 'A person who attacks systems', 'A control that stops attacks', 'The cost of an attack'], c: 0 },
        { q: 'A security team rates a risk as very likely but with very low impact. Compared with a risk that is likely and has high impact, it should usually be…', a: ['handled after the higher risk', 'handled first', 'ignored forever', 'given the same priority'], c: 0 },
        { q: 'Which is an example of a managerial control?', a: ['A written acceptable use policy', 'A firewall', 'A door lock', 'Disk encryption'], c: 0 }
      ],
      reflect: ['Why is defense in depth better than one very strong control?', 'Any single control can fail or be bypassed. With layers, another control still protects the data when one fails.'],
      E: { pics: [['🔒 Only the right people can see the data. This is…', ['confidentiality', 'availability', 'a threat'], 0], ['🚪 An unlocked door is a…', ['vulnerability', 'firewall', 'password'], 0]],
        bank: ['integrity', 'availability', 'threat', 'risk'], frames: [['A changed grade harms ___.', 'integrity'], ['A website that is down harms ___.', 'availability'], ['A hacker is a ___.', 'threat'], ['___ = likelihood × impact.', 'risk']] }
    }
  }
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
  teacher: {
    overview: 'Students explore how attackers get physical access to people, buildings and devices: tailgating and piggybacking, impersonation, shoulder surfing, dumpster diving, theft, malicious USB devices, badge cloning and unattended computers. They connect each attack to the CIA triad and explain why physical access can defeat digital controls.',
    objectives: ['Explain why physical access can defeat digital security.', 'Identify tailgating, piggybacking, impersonation, shoulder surfing and dumpster diving.', 'Describe physical attacks on devices: theft, malicious USB devices, badge cloning, unattended computers.', 'Find physical vulnerabilities in a described space.'],
    skills: [['Detect attacks', 'recognize physical attack techniques'], ['Analyze risk', 'find physical weaknesses in a space'], ['Mitigate risk', 'suggest a fix for each weakness']],
    csta: ['3A-NI-05', '3A-NI-06'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['describe a space using location words (next to, behind, inside)', 'explain how an attack works with sequence words (first, then, finally)', 'argue which weakness is the most serious, with a reason'],
    warmup: { title: 'Hold the door?', scene: { paper: 'You badge into the school\'s staff entrance. A friendly adult with a coffee and a laptop bag says, "Thanks! Forgot my badge again." and walks in behind you.' },
      prompt: 'What would you do? What could go wrong?', reveal: 'This is tailgating (or piggybacking if you hold the door). Politely ask them to check in at the front office. Being helpful is exactly what the attacker counts on.' },
    teach: [
      { kicker: 'Big idea', title: 'If they can touch it, they can own it', html: '<p>Physical access can defeat passwords, firewalls and antivirus.</p><p>An attacker in the server room can unplug, steal or add a device.</p>', note: 'Ask: what could someone do in 5 minutes alone with an unlocked teacher laptop?' },
      { kicker: 'Attacks on places', title: 'Getting inside', cards: [['Tailgating', 'Following someone in without permission'], ['Piggybacking', 'Being let in on purpose'], ['Impersonation', 'Fake uniform, clipboard or story'], ['Shoulder surfing', 'Watching someone type'], ['Dumpster diving', 'Reading the trash']], note: 'Many of these are social engineering in person.' },
      { kicker: 'Attacks on devices', title: 'Hands on the hardware', cards: [['Theft', 'Laptops, phones and drives'], ['Malicious USB', 'Baiting; devices that act like keyboards'], ['Badge cloning', 'Copying contactless cards'], ['Unattended devices', 'Logged in and left alone']], note: 'Connect to CIA: theft of an unencrypted laptop harms confidentiality.' }
    ],
    guided: { title: 'Name the attack', items: [['Someone reads a PIN at the ATM over your shoulder.', 'Shoulder surfing'], ['A fake delivery driver asks to drop a package in the server room.', 'Impersonation'], ['A worker holds the door for a stranger on purpose.', 'Piggybacking'], ['Printed passwords are found in the recycling.', 'Dumpster diving']] },
    misconceptions: ['"Cybersecurity is only about computers." Doors, trash and people are part of it.', '"Tailgating and piggybacking are different attacks with different goals." The difference is only whether the insider knowingly lets them in.', '"A found USB drive is safe if you just look at the files." Plugging it in can be enough to run an attack.'],
    career: 'Physical penetration testers are hired (with written permission) to test whether they can get into buildings, and security consultants write up what they find.',
    exit: { scene: { paper: 'At a hospital, a man in scrubs follows a nurse through a badge door, finds an empty computer still logged in, and plugs in a USB drive.' }, qs: ['Name two physical attacks in this story.', 'Name one fix.'], a: 'Tailgating, unattended logged-in computer, malicious USB · auto screen lock, challenge people without badges, block USB devices.' },
    classwork: {
      A: { title: 'Name the physical attack', skill: 'Detect attacks', instr: 'Write the attack (tailgating, piggybacking, impersonation, shoulder surfing, dumpster diving, theft, malicious USB or badge cloning) and what the attacker could get.', cols: ['Scenario', 'Attack', 'What could they get?'],
        rows: [['A stranger walks into the staff lounge right behind a teacher who never noticed.', 'Tailgating', 'Access to staff areas and computers'], ['Someone in "phone company" clothes asks to see the network closet.', 'Impersonation', 'Physical access to network equipment'],
          ['A thief grabs a laptop bag from a car.', 'Theft', 'Data on the laptop'], ['A hidden reader copies badges at a crowded event.', 'Badge cloning', 'A working copy of a badge'], ['Old reports with student IDs are in the outdoor recycling bin.', 'Dumpster diving', 'Names and ID numbers']] },
      B: { title: 'Walk the office', skill: 'Analyze risk', scene: { paper: 'Main office, 12:15 p.m.\n· The workroom door to the server closet is propped open.\n· A sticky note on the principal\'s monitor says "Pwd: Tigers#1".\n· A visitor without a badge is waiting by the copier.\n· Printed attendance lists are in the recycling bin.\n· The office manager\'s computer is unlocked; she is at lunch.' },
        qs: [['List four physical weaknesses.', 4, 'Propped server closet door; password on a sticky note; visitor without a badge; sensitive papers in recycling; unlocked unattended computer.'], ['Which one is most serious? Why?', 2, 'Accept a reasoned answer, for example the open server closet: it gives access to equipment that holds everyone\'s data.']] },
      C: { title: 'What should they do?', skill: 'Mitigate risk', instr: 'Write the safest action.',
        items: [['A student finds a USB drive labeled "Test Answers" in the hallway.', 'Do not plug it in. Give it to a teacher or IT.'], ['A worker with no badge asks you to let him into the server room "to fix the Wi-Fi."', 'Do not let him in. Send him to the front office to check in and be escorted.'], ['You need to throw away old printouts with student names.', 'Shred them instead of putting them in the trash or recycling.']] },
      D: [
        { q: 'An employee holds a secure door open for a visitor who does not have a badge. Which attack does this allow?', a: ['Piggybacking', 'Dumpster diving', 'Phishing', 'Badge cloning'], c: 0 },
        { q: 'Why is physical security important to cybersecurity?', a: ['Physical access can bypass many digital controls', 'Physical security replaces passwords', 'Attackers never use physical methods', 'It only matters for banks'], c: 0 },
        { q: 'An attacker searches a company\'s trash for printed network diagrams. This is…', a: ['Dumpster diving', 'Shoulder surfing', 'Tailgating', 'Malware'], c: 0 },
        { q: 'Which control best reduces the impact of a stolen laptop?', a: ['Full-disk encryption', 'A bigger screen', 'A faster processor', 'A desktop wallpaper policy'], c: 0 }
      ],
      reflect: ['Why do physical attacks like tailgating often work on friendly, helpful people?', 'Attackers count on politeness: people hold doors and help with boxes. Being helpful feels right, so people do not question it.'],
      E: { pics: [['🚪🚶 Following someone through a locked door is…', ['tailgating', 'encryption', 'a backup'], 0], ['🗑️📄 Looking in the trash for passwords is…', ['dumpster diving', 'a firewall', 'availability'], 0]],
        bank: ['shred', 'badge', 'USB', 'lock'], frames: [['I ___ papers with names on them.', 'shred'], ['Every visitor needs a ___.', 'badge'], ['I never plug in a found ___ drive.', 'USB'], ['I ___ my computer when I walk away.', 'lock']] }
    }
  }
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
  teacher: {
    overview: 'Students design layered physical security for a building: perimeter controls (fences, lighting, bollards), entry controls (badges, guards, visitor processes), sensitive rooms (locks, access control vestibules, cameras), and device protection (cable locks, locked racks). They classify controls by function (deterrent, preventive, detective, corrective) and apply least privilege to physical access.',
    objectives: ['Describe physical controls for each zone of a building.', 'Classify controls as deterrent, preventive, detective or corrective.', 'Explain how an access control vestibule prevents tailgating.', 'Apply least privilege to physical access.', 'Recommend controls for a server room or classroom.'],
    skills: [['Mitigate risk', 'choose controls for each zone'], ['Analyze risk', 'compare controls by what they do'], ['Detect attacks', 'pick controls that notice intrusions']],
    csta: ['3A-NI-06', '3A-NI-07', '3A-NI-08'], cte: ['A5.2', 'A5.3', '2.6'],
    wida: ['describe a building plan with location and order words', 'explain the purpose of a control: "A ___ stops ___ because ___."', 'argue for a design choice and respond to a partner\'s idea'],
    warmup: { title: 'Protect the cookie jar', scene: { paper: 'You have a jar of cookies at home that your little brother keeps stealing.\nList 3 things you could do to protect it.' },
      prompt: 'Write your three ideas. Then sort them: does each one discourage, stop, notice, or fix?', reveal: 'Example: a "Do not touch" note (deterrent), a lock box (preventive), a camera (detective), buying more cookies (corrective). Buildings use the same four ideas.' },
    teach: [
      { kicker: 'Big idea', title: 'Secure in layers', cards: [['Perimeter', 'Fence, gate, lighting, bollards'], ['Entrance', 'Badges, guards, visitor check-in'], ['Sensitive rooms', 'Locks, vestibules, cameras'], ['Devices', 'Cable locks, locked racks, encryption']], note: 'Draw the zones as rings, like an onion. The server room is the center.' },
      { kicker: 'Control types', title: 'Deter, prevent, detect, correct', cards: [['Deterrent', 'Signs, lights'], ['Preventive', 'Locks, fences, vestibules'], ['Detective', 'Cameras, alarms, logs'], ['Corrective', 'Repairs, restores, new locks']], note: 'A visible camera is both a deterrent and a detective control.' },
      { kicker: 'Mitigate risk', title: 'Vestibules and least privilege', html: '<p><b>Access control vestibule:</b> door 2 opens only after door 1 closes. One person at a time.</p><p><b>Least privilege:</b> each badge opens only the doors its owner needs.</p>', note: 'Ask: which doors should a student ID open? A custodian? The IT manager?' }
    ],
    guided: { title: 'Which type of control?', items: [['A barbed wire fence', 'Preventive'], ['"Beware of dog" sign', 'Deterrent'], ['A motion sensor that alerts a guard', 'Detective'], ['Rebuilding a damaged door with a stronger one', 'Corrective']] },
    misconceptions: ['"A camera stops attacks." A camera deters and detects; it does not physically prevent entry.', '"Everyone should have access everywhere in case of emergencies." Least privilege still applies; emergencies use special procedures.', '"Physical security is only for big companies." Schools protect server closets, records and devices too.'],
    career: 'Physical security managers and facility security officers design building access, manage badge systems and guards, and run security audits.',
    exit: { scene: { paper: 'Your school\'s server closet is in a hallway students use. It has a regular key lock, and five different teachers have keys.' }, qs: ['Name one weakness.', 'Recommend two controls.'], a: 'Too many keys / students nearby / no logging · badge reader for IT only (least privilege), camera, locked rack, move or alarm the room.' },
    classwork: {
      A: { title: 'Classify the control', skill: 'Mitigate risk', instr: 'Write the control type (deterrent, preventive, detective or corrective) and whether it is physical or managerial.', cols: ['Control', 'Type', 'Physical or managerial?'],
        rows: [['Bright lights in the parking lot', 'Deterrent', 'Physical'], ['A badge reader on the IT office door', 'Preventive', 'Physical'], ['Reviewing camera footage each morning', 'Detective', 'Managerial (process)'], ['A rule that visitors are escorted at all times', 'Preventive', 'Managerial'], ['Replacing a broken window with safety glass', 'Corrective', 'Physical']] },
      B: { title: 'Secure the server room', skill: 'Mitigate risk · Analyze risk', scene: { paper: 'Floor plan notes:\n· Server room is next to the student entrance.\n· One wooden door with a key lock; 9 staff have keys.\n· No camera. Window faces the bike racks.\n· The room gets very hot in the afternoon.' },
        qs: [['List three weaknesses in this server room.', 3, 'Next to the student entrance; key lock with 9 key holders; no camera; window to the outside; overheating (availability).'], ['Recommend four controls and name the type of each one.', 4, 'Example: badge reader for IT only (preventive, least privilege), camera (detective/deterrent), cover or secure the window (preventive), proper cooling (availability), locked racks (preventive).']] },
      C: { title: 'Least privilege', skill: 'Mitigate risk', instr: 'Write which areas each person\'s badge should open, and one area it should not.',
        items: [['A science teacher', 'Opens: her classroom, the staff lounge, the science storage room. Not: the server room.'], ['A custodian on the night shift', 'Opens: the hallways and rooms they clean, during their shift. Not: locked records rooms or the server racks.'], ['The district network technician', 'Opens: the server room and network closets. Not: student records offices unless needed.']] },
      D: [
        { q: 'Which control is designed mainly to prevent tailgating into a secure area?', a: ['Access control vestibule', 'Security awareness poster', 'Camera recording', 'Visitor sign-in sheet only'], c: 0 },
        { q: 'A security camera that records an intruder is primarily a…', a: ['Detective control', 'Corrective control', 'Managerial control', 'Compensating password'], c: 0 },
        { q: 'Giving employees badge access only to the rooms they need for their job is an example of…', a: ['Least privilege', 'Defense in depth', 'Social engineering', 'Availability'], c: 0 },
        { q: 'Which is a deterrent control?', a: ['A warning sign about guard dogs', 'Restoring from a backup', 'A locked door', 'An intrusion alarm log'], c: 0 }
      ],
      reflect: ['Why should a server room have several layers of physical protection instead of one strong lock?', 'If one layer fails (a lost key, a propped door), the other layers still protect the servers. That is defense in depth.'],
      E: { pics: [['🔒 A lock on a door is a…', ['preventive control', 'detective control', 'threat'], 0], ['📹 A camera that records is a…', ['detective control', 'password', 'vestibule'], 0]],
        bank: ['badge', 'escort', 'shred', 'fence'], frames: [['A ___ goes around the parking lot.', 'fence'], ['I tap my ___ to open the door.', 'badge'], ['Staff ___ visitors in the building.', 'escort'], ['We ___ old papers.', 'shred']] }
    }
  }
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
  teacher: {
    overview: 'Students act as security analysts reviewing physical evidence: badge logs, camera notes, alarms, visitor logs and tamper-evident seals. They find anomalies (after-hours entries, repeated denials, impossible travel, tailgating), decide which events should trigger alerts, and explain why detective controls only work when someone reviews the evidence.',
    objectives: ['Identify detective physical controls and the evidence they create.', 'Find anomalies in badge and visitor logs.', 'Correlate two sources of evidence (camera and badge log).', 'Decide which events should create alerts.', 'Describe the first steps of responding to a physical alarm.'],
    skills: [['Detect attacks', 'find anomalies in logs'], ['Analyze risk', 'decide which events matter most'], ['Mitigate risk', 'set alert rules and response steps']],
    csta: ['3A-NI-05', '3A-NI-06', '3B-DA-05'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['describe a log entry using time and sequence words', 'explain an anomaly: "This is unusual because ___."', 'argue a conclusion using two pieces of evidence'],
    warmup: { title: 'Who ate the cake?', scene: { paper: 'Kitchen camera: 2:10 a.m., someone opens the fridge.\nDoor log: back door opened 2:05 a.m.\nYour sister\'s phone: unlocked at 2:03 a.m.\nYour dog: asleep on the couch all night.' },
      prompt: 'Who do you think ate the cake? What evidence do you trust most?', reveal: 'Putting several sources together (correlating evidence) tells the story better than one source alone. Security teams do the same with badge logs and cameras.' },
    teach: [
      { kicker: 'Big idea', title: 'Detective controls create evidence', cards: [['Badge logs', 'Who, which door, when'], ['Cameras', 'What actually happened'], ['Alarms and sensors', 'Door forced, held open, glass break'], ['Tamper-evident seals', 'Shows if it was opened'], ['Visitor logs', 'Who visited whom']], note: 'Detection matters because prevention can always fail.' },
      { kicker: 'Detect attacks', title: 'What breaks the pattern?', cards: [['Odd hours', '3 a.m., holidays'], ['Impossible travel', 'Two places one minute apart'], ['Repeated denials', 'Someone trying badges'], ['Mismatch', 'Two people on camera, one swipe']], note: 'Model reading a log line by line: time, badge, door, result.' },
      { kicker: 'Mitigate risk', title: 'Someone has to look', html: '<p>Evidence nobody reviews is just storage.</p><ul class="big"><li>Set <b>alerts</b> for unusual events</li><li><b>Review</b> logs regularly</li><li><b>Preserve</b> evidence for investigations</li></ul>', note: 'Ask students what alert rules they would write for the school.' }
    ],
    guided: { title: 'Normal or investigate?', items: [['Custodian badge at 6 p.m. on a school day', 'Normal (their shift)'], ['Principal badge at the server room at 2 a.m.', 'Investigate'], ['Same badge at two buildings one minute apart', 'Investigate: possible clone'], ['Broken tamper seal on a network switch', 'Investigate']] },
    misconceptions: ['"Cameras stop break-ins." They deter and record, but someone has to review them or get alerts.', '"A granted badge entry means the right person entered." Badges can be lent, stolen or cloned; correlate with video.', '"Detective controls are less important than preventive ones." Both are needed; prevention fails sometimes.'],
    career: 'Security operations center (SOC) analysts and physical security officers monitor alarms and camera feeds, review access logs and start incident response.',
    exit: { scene: { log: ['22:47  1088 K. Diaz  Records room  DENIED', '22:48  1088 K. Diaz  Records room  DENIED', '22:52  1088 K. Diaz  Records room  GRANTED'] }, qs: ['What is suspicious here?', 'What should the security team do next?'], a: 'Late at night, two denials then a grant (maybe guessing a PIN or a borrowed badge) · check camera video, ask K. Diaz, set an after-hours alert for the records room.' },
    classwork: {
      A: { title: 'What evidence does it make?', skill: 'Detect attacks', instr: 'For each detective control, write what evidence it creates and one attack it could help detect.', cols: ['Detective control', 'Evidence it creates', 'Attack it can detect'],
        rows: [['Badge reader log', 'Who opened which door, and when', 'Badge used after hours, cloned badge'], ['Security camera (CCTV)', 'Video of people and events', 'Tailgating, theft'], ['Door-held-open alarm', 'An alert when a door stays open', 'Tailgating, propped door'], ['Tamper-evident seal', 'A broken or peeled seal', 'Someone opened a device or box'], ['Visitor log', 'Visitor names, host, times in and out', 'A visitor who never signed out']] },
      B: { title: 'Investigate the badge log', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME   BADGE  NAME       DOOR           RESULT', '07:50  2001   P. Okafor  Main entrance  GRANTED', '01:12  2014   L. Chen    Server room    GRANTED', '10:05  2020   D. Silva   Lab 3          DENIED', '10:05  2020   D. Silva   Lab 3          DENIED', '10:06  2020   D. Silva   Lab 3          DENIED', '13:40  2014   L. Chen    North campus   GRANTED', '13:41  2014   L. Chen    South campus   GRANTED', '16:30  2001   P. Okafor  Main entrance  GRANTED'] },
        qs: [['Which lines are suspicious? Explain each one.', 3, '01:12 server room (after hours); three denials for D. Silva at Lab 3 (trying to get in without access); L. Chen at two campuses one minute apart (impossible travel, cloned badge).'], ['What should the security team do next?', 3, 'Check the camera video for those times, talk to the badge owners, disable or replace badge 2014, and set alerts for after-hours server room access.']] },
      C: { title: 'Write an alert rule', skill: 'Detect attacks', instr: 'Write a rule that would send an alert for each situation.',
        items: [['Someone enters the server room at night.', 'Alert when the server room door opens between 7 p.m. and 6 a.m.'], ['Someone tries a door again and again.', 'Alert after 3 denied attempts at the same door within 5 minutes.'], ['A door is propped open.', 'Alert when a secure door stays open longer than 30 seconds.']] },
      D: [
        { q: 'The same badge opens doors at two buildings 20 miles apart one minute apart. What is the most likely explanation?', a: ['The badge was cloned', 'The reader is slow', 'The employee drove fast', 'The log is normal'], c: 0 },
        { q: 'A tamper-evident seal on a server case is torn. What does this tell you?', a: ['Someone may have opened the case', 'The server is overheating', 'The badge reader failed', 'Nothing important'], c: 0 },
        { q: 'Why do cameras and logs need someone to review them or send alerts?', a: ['Evidence only helps if someone notices it', 'Cameras stop attacks by themselves', 'Logs delete attackers', 'Reviews make doors stronger'], c: 0 },
        { q: 'Which is a detective control?', a: ['A glass-break sensor', 'A locked fence gate', 'A warning sign', 'A security policy poster'], c: 0 }
      ],
      reflect: ['Why is it important to keep logs and video safe after an incident?', 'They are evidence. If they are deleted or changed, the team cannot prove what happened or who did it.'],
      E: { pics: [['📹 A camera makes…', ['video evidence', 'a password', 'a lock'], 0], ['🚨 An alarm sends an…', ['alert', 'email attachment', 'invoice'], 0]],
        bank: ['log', 'alert', 'camera', 'seal'], frames: [['The badge ___ shows who opened the door.', 'log'], ['The ___ records video of the hallway.', 'camera'], ['The torn ___ shows someone opened the box.', 'seal'], ['The system sends an ___ at night.', 'alert']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
