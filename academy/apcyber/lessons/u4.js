// AP Cybersecurity Classroom Edition · Unit 4: Securing Devices. All writing is original CyberTeaches content.
// Format: see lessons/u1.js.
(function(CY){
CY.lesson({
  id: '4.1', title: 'Device Vulnerabilities and Attacks', tagline: 'Malware types, unpatched software, zero-days and default passwords',
  goal: 'Identify types of malware by how they spread and what they do, and explain the device weaknesses attackers use.',
  learn: [
    { h: 'Why devices get attacked', html: `<p>Laptops, phones, servers and smart devices hold data and connect to networks, so attackers want them. Common <b>device vulnerabilities</b>:</p>
      <ul><li><b>Unpatched software:</b> old versions with known holes.</li><li><b>Default or weak passwords</b> on devices like cameras and routers.</li><li><b>Unneeded services and apps</b> that add more ways in.</li><li><b>Users running as administrator</b>, so malware gets full control.</li><li><b>Zero-day:</b> a hole the maker does not know about yet, so no patch exists.</li></ul>` },
    { h: 'Types of malware', html: `<p><b>Malware</b> is software built to harm or control a device.</p>
      <ul><li><b>Virus:</b> attaches to a file or program and spreads when that file is opened or shared.</li><li><b>Worm:</b> spreads across networks <b>by itself</b>, with no click needed.</li><li><b>Trojan:</b> pretends to be something useful (a free game, a "cleaner").</li><li><b>Ransomware:</b> encrypts files and demands payment.</li><li><b>Spyware</b> and <b>keyloggers:</b> secretly watch what you do or record every key you type.</li><li><b>Rootkit:</b> hides deep in the system so the attacker stays hidden with full control.</li><li><b>Botnet malware:</b> turns the device into a "bot" for DDoS and spam.</li></ul>`,
      tip: 'Ask two questions: How did it spread? What does it do?' },
    { h: 'How malware gets in', html: `<ul><li>Phishing attachments and links.</li><li>Fake downloads and pirated software.</li><li>Infected USB drives.</li><li>Exploiting unpatched software over the network (worms).</li><li>Malicious apps from unofficial app stores.</li></ul>`,
      scene: { paper: '🎮 FREE_Robux_Generator_2026.exe\nPublisher: Unknown\nSize: 412 KB\n"Run as administrator for best results!"' },
      tip: 'Unknown publisher, too-good-to-be-true offer, asks for admin rights: classic trojan.' }
  ],
  vocab: [['malware', 'software made to harm or control a device', 'malware (software malicioso)'], ['virus', 'malware that attaches to files and spreads when they are opened', 'virus'],
    ['worm', 'malware that spreads across networks by itself', 'gusano'], ['trojan', 'malware hidden inside something that looks useful', 'troyano'],
    ['ransomware', 'malware that locks files and asks for money', 'ransomware (secuestro de datos)'], ['keylogger', 'malware that records the keys you type', 'registrador de teclas'],
    ['patch', 'an update that fixes a security hole', 'parche'], ['zero-day', 'a hole with no patch yet because the maker does not know about it', 'día cero']],
  frames: ['This is a ___ because it ___.', 'The vulnerability is ___.', 'This malware spread by ___.'],
  recap: 'Virus = rides on files. Worm = spreads alone. Trojan = disguised. Ransomware = locks files. Spyware/keylogger = watches. Patch, use strong passwords and avoid admin accounts.',
  challenges: [
    { t: 'mc', q: 'A free "game" download secretly lets an attacker control the computer. What kind of malware is this?', a: ['Trojan', 'Worm', 'Patch', 'Firewall'], c: 0,
      why: 'A trojan hides harmful code inside something that looks useful.' },
    { t: 'sort', q: 'Match each description to its malware type.', bins: ['Virus', 'Worm', 'Trojan', 'Ransomware'],
      items: [['Spreads to every computer on the network with no clicks', 1], ['Encrypts all files and asks for Bitcoin', 3], ['Hides inside a fake PDF reader download', 2], ['Attaches to a document and spreads when it is shared', 0], ['Pops up "Your files are locked! Pay in 48 hours"', 3], ['Jumps between unpatched servers on its own', 1]],
      why: 'Worms spread alone, viruses ride on files, trojans are disguised, and ransomware locks files for money.' },
    { t: 'mc', q: 'An attacker uses a security hole that the software maker does not know about yet, so no patch exists. What is this called?', a: ['A zero-day', 'A firewall', 'A brute-force attack', 'A DMZ'], c: 0,
      why: 'Zero-day means the maker has had zero days to fix it.' },
    { t: 'mc', q: 'Malware records every key a student types, including passwords. What is it?', a: ['A keylogger', 'Ransomware', 'A worm', 'Adware'], c: 0,
      why: 'Keyloggers capture keystrokes so attackers can steal passwords and messages.' },
    { t: 'spot', title: 'Download page', q: 'Tap each warning sign that this download is a trojan.',
      lines: ['File: FREE_Robux_Generator_2026.exe', 'Publisher: Unknown', 'Downloaded from the official Microsoft Store', '"Run as administrator for best results!"', '"Turn off your antivirus first so it installs correctly"', 'Size: 412 KB'],
      c: [0, 1, 3, 4], hint: 'Look for a too-good offer, no trusted publisher, and requests for more power or fewer protections.',
      why: 'Free in-game money, an unknown publisher, asking for admin rights and asking you to turn off antivirus are all red flags. An official store and a file size are not warning signs.' },
    { t: 'sort', q: 'Vulnerability or attack?', bins: ['Vulnerability', 'Attack'],
      items: [['A camera still uses the password "admin"', 0], ['Ransomware encrypts the file server', 1], ['A laptop missing six months of updates', 0], ['A worm spreads through the school', 1], ['Students log in as administrators every day', 0], ['A keylogger steals a teacher\'s password', 1]],
      why: 'Vulnerabilities are weaknesses. Attacks are the harmful actions that use them.' },
    { t: 'type', q: 'An update that fixes a security hole is called a ___. Type the word.', ans: ['patch', 'a patch', 'security patch', 'update'], ph: 'one word',
      hint: 'Like fixing a hole in your jeans.', why: 'Patches fix known vulnerabilities, which is why updating quickly matters.' },
    { t: 'multi', q: 'Which are common ways malware gets onto a device? Choose all that apply.', a: ['Opening a phishing attachment', 'Plugging in a USB drive found in the parking lot', 'Installing pirated software', 'Using a long passphrase', 'Turning on automatic updates'],
      c: [0, 1, 2], why: 'Attachments, found USB drives and pirated software are classic infection routes. Passphrases and updates are protections.' },
    { t: 'mc', q: 'Why is running as an administrator every day risky?', a: ['If malware runs, it gets full control of the device', 'Admin accounts are slower', 'Admin accounts cannot use Wi-Fi', 'It turns off the screen lock'], c: 0,
      why: 'Malware runs with the same permissions as the user. Admin rights let it install, hide and change anything.' },
    { t: 'order', q: 'Put this ransomware attack in order.', items: ['A staff member opens a phishing attachment', 'Malware installs on the laptop', 'It spreads to the file server', 'It encrypts the files', 'A ransom note appears'],
      why: 'Get in, install, spread, encrypt, then demand payment.' },
    { t: 'mc', q: 'Hidden malware gives an attacker deep control and hides itself from normal tools and antivirus. What is it?', a: ['A rootkit', 'Adware', 'A cookie', 'A patch'], c: 0,
      why: 'Rootkits hide deep in the operating system to keep control without being seen.' },
    { t: 'mc', q: 'AP-style: Malware spread to 200,000 computers in one day by exploiting a Windows flaw, without users clicking anything. Which type was it, and what would have prevented it?', a: ['A worm; installing the security patch', 'A trojan; a longer password', 'A virus; a privacy screen', 'Spyware; a guest network'], c: 0,
      why: 'Spreading by itself through a software flaw is a worm. Patching the flaw closes the door.' }
  ],
  teacher: {
    overview: 'Students identify malware types (virus, worm, trojan, ransomware, spyware, keylogger, rootkit, botnet) by how they spread and what they do, and name the device vulnerabilities attackers use: missing patches, default passwords, extra services, admin accounts and zero-days.',
    objectives: ['Classify malware by how it spreads and what it does.', 'Explain device vulnerabilities, including zero-days.', 'Recognize warning signs of a trojan download.', 'Describe the steps of a ransomware attack.'],
    skills: [['Detect attacks', 'name malware from its behavior'], ['Analyze risk', 'find device vulnerabilities'], ['Mitigate risk', 'connect each weakness to a fix']],
    csta: ['3A-NI-05', '3A-NI-06', '3B-NI-04'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['classify malware into groups and explain the choice', 'describe a sequence of events in an attack with sequence words', 'compare two malware types using both, but and while'],
    warmup: { title: 'Too good to be true?', scene: { paper: 'Pop-up: "Congratulations! You won 10,000 free V-Bucks!\nDownload our generator now. Run as administrator."' },
      prompt: 'Would you click it? What could go wrong?', reveal: 'This is a trojan trick: a "free" tool that installs malware. Asking for admin rights gives it full control of the device.' },
    teach: [
      { kicker: 'Analyze risk', title: 'Device vulnerabilities', cards: [['Missing patches', 'Known holes left open'], ['Default passwords', 'Published online'], ['Admin every day', 'Malware gets full control'], ['Zero-day', 'No patch exists yet']], note: 'Ask students when they last updated their phone.' },
      { kicker: 'Detect attacks', title: 'Malware family', cards: [['Virus', 'Rides on files'], ['Worm', 'Spreads alone'], ['Trojan', 'Disguised as useful'], ['Ransomware', 'Locks files for money'], ['Spyware / keylogger', 'Watches and records'], ['Rootkit', 'Hides with deep control']], note: 'Two questions: How did it spread? What does it do?' },
      { kicker: 'How it gets in', title: 'Infection routes', cards: [['Phishing', 'Attachments and links'], ['Downloads', 'Fake or pirated software'], ['USB', 'Found or shared drives'], ['Network', 'Worms exploit unpatched systems']], note: 'Connect back to Unit 1: social engineering is often the first step.' }
    ],
    guided: { title: 'Name the malware', items: [['Spreads by itself across a network', 'Worm'], ['A fake "PC cleaner" that steals data', 'Trojan'], ['Locks files and demands money', 'Ransomware'], ['Records every keystroke', 'Keylogger']] },
    misconceptions: ['"Every malware is a virus." Virus is one type; worms, trojans and ransomware work differently.', '"Phones and Macs cannot get malware." Every operating system can be attacked.', '"Antivirus catches everything." New malware and zero-days can slip past; patching and safe habits matter.'],
    career: 'Malware analysts take malware apart in safe labs to learn how it works and write detection signatures. Vulnerability managers track missing patches across thousands of devices.',
    exit: { scene: { paper: 'A school\'s computers all show: "Your files are encrypted. Pay 2 Bitcoin in 72 hours." It spread from one laptop to 300 computers overnight without anyone clicking.' }, qs: ['What two types of malware behavior do you see?', 'Name one control that could have stopped it.'], a: 'Ransomware (encrypts and demands payment) that spread like a worm (no clicks) · patching, segmentation, backups, endpoint protection.' },
    classwork: {
      A: { title: 'Malware match-up', skill: 'Detect attacks', instr: 'Write how each malware spreads or gets in, and what it does.', cols: ['Malware', 'How it spreads / gets in', 'What it does'],
        rows: [['Virus', 'Attached to files that are opened or shared', 'Damages or changes files, spreads to more files'], ['Worm', 'By itself across networks, using unpatched holes', 'Spreads fast, can carry other malware'], ['Trojan', 'Disguised as a useful download', 'Gives attackers access or steals data'], ['Ransomware', 'Phishing, worms, stolen logins', 'Encrypts files and demands payment'], ['Keylogger', 'Trojans, phishing, infected USB', 'Records keystrokes like passwords']] },
      B: { title: 'Investigate the outbreak', skill: 'Detect attacks · Analyze risk', scene: { paper: 'Incident notes, Oak Valley High\n· Mon 8:10 Ms. Park opens "Invoice_Nov.pdf.exe" from an email.\n· Mon 8:12 Her laptop (admin account, last updated in March) slows down.\n· Mon 9:00 Six other laptops on the same network slow down. Nobody on them clicked anything.\n· Mon 11:30 Files on the shared drive end in ".locked". A note asks for payment.' },
        qs: [['What types of malware behavior happened? Give evidence for each.', 3, 'Trojan/phishing (fake PDF that is really .exe), worm (spread to six laptops with no clicks), ransomware (.locked files and a payment note).'], ['List three vulnerabilities that made this worse.', 3, 'Admin account, missing updates since March, flat network so it spread, shared drive with no backups mentioned, staff not trained to spot fake attachments.']] },
      C: { title: 'Weakness to fix', skill: 'Mitigate risk', instr: 'Write one control that fixes each vulnerability.',
        items: [['A security camera still uses the default password.', 'Change it to a long, unique password; put cameras on their own network.'], ['Laptops are missing updates.', 'Turn on automatic updates and track patch status.'], ['Students use admin accounts.', 'Give them standard accounts; only IT uses admin (least privilege).']] },
      D: [
        { q: 'Which malware spreads by itself without anyone clicking?', a: ['Worm', 'Trojan', 'Keylogger', 'Adware'], c: 0 },
        { q: 'A vulnerability with no patch because the maker does not know about it is…', a: ['A zero-day', 'A firewall', 'A DMZ', 'A hash'], c: 0 },
        { q: 'Malware disguised as a useful program is a…', a: ['Trojan', 'Worm', 'Rootkit', 'Patch'], c: 0 },
        { q: 'What does ransomware usually do?', a: ['Encrypts files and demands payment', 'Speeds up a computer', 'Blocks phishing', 'Updates software'], c: 0 }
      ],
      reflect: ['Why is installing updates quickly one of the most important things you can do?', 'Updates patch known holes. Once a flaw is public, attackers race to use it on devices that have not updated.'],
      E: { pics: [['🐛 Malware that spreads by itself is a…', ['worm', 'patch', 'mouse'], 0], ['🔒💰 Malware that locks files for money is…', ['ransomware', 'a firewall', 'Wi-Fi'], 0]],
        bank: ['patch', 'trojan', 'worm', 'update'], frames: [['A ___ hides inside a fake game.', 'trojan'], ['A ___ spreads with no clicks.', 'worm'], ['A ___ fixes a security hole.', 'patch'], ['I ___ my phone every week.', 'update']] }
    }
  }
});

CY.lesson({
  id: '4.2', title: 'Authentication', tagline: 'Factors, MFA, strong passwords, hashing and password attacks',
  goal: 'Choose strong authentication: identify factors, recognize true MFA, compare password strength, and explain how hashing protects stored passwords.',
  learn: [
    { h: 'Proving who you are', html: `<p><b>Authentication</b> proves you are who you say you are. There are three main <b>factors</b>:</p>
      <ul><li><b>Something you know:</b> a password, PIN or security question.</li><li><b>Something you have:</b> a phone with an app code, a security key, a badge.</li><li><b>Something you are:</b> a fingerprint, face or voice (<b>biometrics</b>).</li></ul>
      <p><b>Multifactor authentication (MFA)</b> uses two or more <b>different kinds</b> of factors. A password plus a PIN is <i>not</i> MFA, because both are something you know.</p>`,
      tip: 'Authentication = who are you? Authorization = what are you allowed to do? (That comes in Unit 5.)' },
    { h: 'Password attacks and strong passwords', html: `<ul><li><b>Brute force:</b> trying every possible combination.</li><li><b>Dictionary attack:</b> trying common words and leaked passwords.</li><li><b>Password spraying:</b> trying one common password on many accounts.</li><li><b>Credential stuffing:</b> using passwords leaked from one site on other sites.</li></ul>
      <p>Defenses: <b>long</b> passphrases (length beats symbols), a <b>unique</b> password for every site, a <b>password manager</b>, MFA, and <b>account lockout</b> after many failures.</p>`,
      scene: { table: [['Password', 'Length', 'Time to brute force (rough idea)'], ['tiger7', '6', 'Instantly'], ['P@ssw0rd!', '9', 'Hours (and it is on leak lists)'], ['purple-otter-ladder-sunrise', '27', 'Longer than the age of the universe']] } },
    { h: 'Storing passwords safely: hashing', html: `<p>Websites should never store your actual password. They store a <b>hash</b>: a one-way fingerprint made by a math function. When you log in, the site hashes what you typed and compares the hashes.</p>
      <ul><li>A hash cannot be turned back into the password.</li><li>The same input always gives the same hash; a tiny change gives a completely different hash.</li><li>A <b>salt</b> (random extra data added before hashing) makes the same password hash differently for each user, which stops precomputed lookup tables.</li></ul>` }
  ],
  vocab: [['authentication', 'proving who you are', 'autenticación'], ['factor', 'a type of proof: know, have or are', 'factor'],
    ['MFA', 'using two or more different kinds of factors', 'autenticación multifactor'], ['biometrics', 'using your body to prove who you are', 'biometría'],
    ['brute force', 'trying every possible password', 'fuerza bruta'], ['password manager', 'an app that makes and stores strong passwords', 'gestor de contraseñas'],
    ['hash', 'a one-way fingerprint of data', 'hash (función resumen)'], ['salt', 'random data added to a password before hashing', 'sal (salt)']],
  frames: ['This is something you ___.', 'This is (or is not) MFA because ___.', 'This password is stronger because ___.'],
  recap: 'Know, have, are. MFA mixes different kinds. Long and unique beats short and clever. Sites store salted hashes, not passwords.',
  challenges: [
    { t: 'sort', q: 'Which factor is each one?', bins: ['Something you know', 'Something you have', 'Something you are'],
      items: [['A password', 0], ['A fingerprint', 2], ['A code from an authenticator app on your phone', 1], ['A PIN', 0], ['Face ID', 2], ['A USB security key', 1]],
      why: 'Know = memorized secrets. Have = a physical object. Are = part of your body.' },
    { t: 'mc', q: 'Which login is true multifactor authentication?', a: ['Password + code from your phone', 'Password + PIN', 'Two different passwords', 'Password + security question'], c: 0,
      why: 'A password (know) plus a phone code (have) uses two different kinds of factors. The others are all "know".' },
    { t: 'order', q: 'Put these passwords in order from weakest to strongest.', items: ['password', 'Tiger2009', 'tiger2009-horse-blue', 'purple-otter-ladder-sunrise-42'],
      why: 'Common words fall first. Length adds far more strength than swapping letters for symbols.' },
    { t: 'sort', q: 'Match each password attack to its description.', bins: ['Brute force', 'Password spraying', 'Credential stuffing'],
      items: [['Trying aaaa, aaab, aaac... until one works', 0], ['Trying "Winter2026!" on 5,000 different accounts', 1], ['Using a leaked password from a game site to log in to email', 2]],
      why: 'Brute force tries everything on one account. Spraying tries one password on many. Stuffing reuses leaked logins.' },
    { t: 'mc', q: 'A student uses the same password for a game site and school email. The game site is hacked. What is the biggest risk?', a: ['Attackers try that password on the school email (credential stuffing)', 'The game gets slower', 'The school Wi-Fi breaks', 'Nothing, the sites are different'], c: 0,
      why: 'Reused passwords let one breach unlock many accounts. Use a unique password for each site.' },
    { t: 'spot', title: 'Login log', mono: true, q: 'Tap each line that shows password spraying.',
      lines: ['10:01 FAIL  ajones    pw=Winter2026!  from 91.10.2.3', '10:01 FAIL  bsmith    pw=Winter2026!  from 91.10.2.3', '10:01 FAIL  cdiaz     pw=Winter2026!  from 91.10.2.3', '10:02 OK    mlee      from 10.0.20.15', '10:02 FAIL  dpark     pw=Winter2026!  from 91.10.2.3', '10:05 FAIL  mlee      from 10.0.20.15'],
      c: [0, 1, 2, 4], hint: 'Spraying = one password, many different accounts, one source.',
      why: 'The same password tried on four accounts from one outside address is spraying. M. Lee\'s one failure from inside is a normal typo.' },
    { t: 'mc', q: 'Why do websites store a hash of your password instead of the password itself?', a: ['If the database is stolen, attackers cannot simply read the passwords', 'Hashes are shorter to type', 'Hashes make logins faster', 'It lets the site email you your password'], c: 0,
      why: 'A hash is one-way. A stolen list of hashes does not directly reveal the passwords.' },
    { t: 'type', q: 'Random data added to a password before it is hashed, so two users with the same password get different hashes, is called a ___. Type the word.', ans: ['salt', 'a salt'], ph: 'one word',
      hint: 'You also add it to food.', why: 'Salting makes precomputed tables useless and hides when two users share a password.' },
    { t: 'mc', q: 'Which tool helps someone use a long, unique password on 80 different websites?', a: ['A password manager', 'A sticky note on the monitor', 'Using one strong password everywhere', 'A shorter password'], c: 0,
      why: 'A password manager creates and remembers unique strong passwords, so you only remember one master passphrase.' },
    { t: 'multi', q: 'Which controls defend against brute-force and spraying attacks? Choose all that apply.', a: ['MFA', 'Account lockout after several failures', 'Long passphrases', 'Writing the password on the desk', 'Using the same password everywhere'],
      c: [0, 1, 2], why: 'MFA, lockouts and long passwords all make guessing fail. Writing down or reusing passwords makes things worse.' },
    { t: 'mc', q: 'A website emails you your old password when you click "Forgot password." What does this tell you?', a: ['It stores passwords in a readable form, not as hashes', 'It is extra secure', 'It uses MFA', 'It uses a salt'], c: 0,
      why: 'If a site can send your password back, it is not hashing it. A safe site sends a reset link instead.' },
    { t: 'mc', q: 'AP-style: Which change would most improve the security of a school\'s staff logins?', a: ['Require MFA with an authenticator app', 'Require passwords to change every week', 'Allow 6-character passwords', 'Add a second security question'], c: 0,
      why: 'MFA blocks most password attacks, even when a password is stolen. Weekly changes lead to weak, predictable passwords.' }
  ],
  teacher: {
    overview: 'Students classify authentication factors, identify true multifactor authentication, compare password strength, recognize brute force, spraying and credential stuffing, and explain why sites store salted password hashes.',
    objectives: ['Classify factors as know, have or are.', 'Decide whether a login method is true MFA.', 'Compare password strength and explain why length matters.', 'Identify password attacks in descriptions and logs.', 'Explain hashing and salting.'],
    skills: [['Mitigate risk', 'choose strong authentication'], ['Detect attacks', 'spot password attacks in logs'], ['Analyze risk', 'judge password and login strength']],
    csta: ['3A-NI-06', '3A-NI-07', '3B-NI-04'], cte: ['A5.3', 'A5.2', '2.6'],
    wida: ['classify factors and explain using because', 'compare passwords using comparative words (stronger, longer, weaker)', 'explain how hashing works using a sequence'],
    warmup: { title: 'Prove it!', scene: { paper: 'You call the bank. They ask you to prove you are you.\nWhat could you give them?' },
      prompt: 'List three different ways to prove who you are.', reveal: 'Answers fall into three groups: something you know (password), have (phone, card), or are (fingerprint, face). Using two different groups is MFA.' },
    teach: [
      { kicker: 'Mitigate risk', title: 'Three factors', cards: [['Know', 'Password, PIN'], ['Have', 'Phone, security key, badge'], ['Are', 'Fingerprint, face'], ['MFA', 'Two or more DIFFERENT kinds']], note: 'Quick poll: is password + PIN MFA? (No.)' },
      { kicker: 'Detect attacks', title: 'Password attacks', cards: [['Brute force', 'Try everything'], ['Dictionary', 'Try common words'], ['Spraying', 'One password, many accounts'], ['Credential stuffing', 'Reuse leaked passwords']], note: 'Demo idea: show a password strength meter (never type real passwords).' },
      { kicker: 'How it works', title: 'Hashing and salting', cards: [['Hash', 'One-way fingerprint'], ['Login check', 'Hash what you type, compare'], ['Salt', 'Random extra data per user'], ['Red flag', 'A site that can email your password back']], note: 'Analogy: a hash is like a smoothie, you cannot turn it back into the fruit.' }
    ],
    guided: { title: 'MFA or not?', items: [['Password + fingerprint', 'MFA (know + are)'], ['Password + PIN', 'Not MFA (both know)'], ['Security key + face scan', 'MFA (have + are)'], ['Two passwords', 'Not MFA (both know)']] },
    misconceptions: ['"Symbols make a password strong." Length matters most; P@ssw0rd! is on every leak list.', '"MFA is any two steps." The factors must be different kinds.', '"Websites can see my password." Good sites only store a salted hash.'],
    career: 'Identity and access management (IAM) engineers set up MFA, single sign-on and password policies for whole organizations.',
    exit: { scene: { paper: 'Login options for the gradebook:\nA) Password only (8 characters)\nB) Password + PIN\nC) Passphrase + code from an authenticator app' }, qs: ['Which option is true MFA?', 'Why are the others weaker?'], a: 'C · A uses one factor and a short password; B uses two "know" factors, so it is not MFA.' },
    classwork: {
      A: { title: 'Factor sort', skill: 'Mitigate risk', instr: 'Write the factor type (know, have or are) and whether each login is MFA.', cols: ['Login method', 'Factor types', 'MFA? (yes/no)'],
        rows: [['Password + fingerprint', 'Know + are', 'Yes'], ['Password + PIN', 'Know + know', 'No'], ['Badge + PIN', 'Have + know', 'Yes'], ['Face scan only', 'Are', 'No'], ['Passphrase + security key', 'Know + have', 'Yes']] },
      B: { title: 'Investigate the logins', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME   RESULT USER      PASSWORD TRIED   SOURCE', '07:58  OK     tnguyen   ********         10.0.20.31', '08:20  FAIL   admin     aaaa1            45.9.1.7', '08:20  FAIL   admin     aaaa2            45.9.1.7', '08:20  FAIL   admin     aaaa3            45.9.1.7', '09:15  FAIL   jlopez    Fall2026!        88.2.3.4', '09:15  FAIL   kwhite    Fall2026!        88.2.3.4', '09:15  FAIL   rshah     Fall2026!        88.2.3.4'] },
        qs: [['Name the two attacks in this log and give evidence for each.', 3, '45.9.1.7: brute force (trying aaaa1, aaaa2, aaaa3 on one account). 88.2.3.4: password spraying (one password, Fall2026!, on many accounts).'], ['Recommend two controls that would stop both attacks.', 2, 'MFA, account lockout / rate limiting, alerts on many failures, blocking the source addresses, long unique passwords.']] },
      C: { title: 'Make it stronger', skill: 'Mitigate risk', instr: 'Explain what is weak about each password habit and how to fix it.',
        items: [['Using "Soccer2010" for every account', 'Short, guessable and reused. Use a long unique passphrase per site with a password manager.'], ['Writing the password on a sticky note on the monitor', 'Anyone nearby can read it. Use a password manager instead.'], ['A site emails your password back to you', 'The site does not hash passwords. Use a unique password there and turn on MFA.']] },
      D: [
        { q: 'A fingerprint is an example of something you…', a: ['Are', 'Know', 'Have', 'Hash'], c: 0 },
        { q: 'Trying one common password on thousands of accounts is…', a: ['Password spraying', 'Brute force on one account', 'Phishing', 'Hashing'], c: 0 },
        { q: 'Which makes a password strongest?', a: ['Length', 'One symbol', 'A capital first letter', 'Your birthday'], c: 0 },
        { q: 'What do safe websites store instead of your password?', a: ['A salted hash', 'The password in plain text', 'Your fingerprint photo', 'Nothing at all'], c: 0 }
      ],
      reflect: ['Why does MFA protect you even if your password is stolen?', 'The attacker still needs the second factor, like your phone or fingerprint, which they do not have.'],
      E: { pics: [['📱 A code on your phone is something you…', ['have', 'are', 'eat'], 0], ['👆 A fingerprint is something you…', ['are', 'have', 'know'], 0]],
        bank: ['long', 'unique', 'phone', 'hash'], frames: [['A strong password is ___.', 'long'], ['Use a ___ password for each site.', 'unique'], ['MFA can send a code to my ___.', 'phone'], ['Websites store a ___ of my password.', 'hash']] }
    }
  }
});

CY.lesson({
  id: '4.3', title: 'Protecting Devices', tagline: 'Hardening, patching, encryption, least privilege and endpoint protection',
  goal: 'Harden a device by shrinking its attack surface, and choose the right protection for laptops, phones and smart devices.',
  learn: [
    { h: 'Hardening: shrink the attack surface', html: `<p>The <b>attack surface</b> is every way an attacker could get into a device. <b>Hardening</b> makes it smaller:</p>
      <ul><li><b>Patch</b> the operating system and apps (turn on automatic updates).</li><li><b>Remove</b> apps and turn off services you do not use.</li><li><b>Change default passwords</b> and settings.</li><li>Use a <b>standard account</b> for daily work, admin only when needed (<b>least privilege</b>).</li><li>Turn on the <b>host-based firewall</b>.</li></ul>`,
      tip: 'Every app, open port and account is a possible door. Fewer doors = fewer ways in.' },
    { h: 'Protecting the data on a device', html: `<ul><li><b>Full-disk encryption</b> (BitLocker, FileVault, phone encryption): a stolen device\'s drive is unreadable without the key.</li><li><b>Screen lock</b> with a short timeout and a PIN or biometric.</li><li><b>Backups</b> so ransomware or a broken device does not mean lost work. The <b>3-2-1 rule</b>: 3 copies, on 2 types of storage, 1 offsite.</li><li><b>Remote wipe</b> for lost phones and laptops.</li></ul>` },
    { h: 'Endpoint protection and managing many devices', html: `<ul><li><b>Antivirus / endpoint protection</b> scans for malware; <b>EDR</b> also watches behavior and can isolate a device.</li><li><b>Application allow listing:</b> only approved programs may run.</li><li><b>Mobile device management (MDM)</b> lets IT push updates, require screen locks and wipe lost devices across a whole school.</li><li><b>IoT devices</b> (cameras, smart TVs): change default passwords, update firmware, put them on their own network.</li></ul>`,
      scene: { table: [['Setting', 'Laptop A', 'Laptop B'], ['Automatic updates', 'On', 'Off (last update March)'], ['Account used daily', 'Standard', 'Administrator'], ['Disk encryption', 'On', 'Off'], ['Screen lock', 'After 5 minutes', 'Never'], ['Extra apps', 'Only school apps', '14 old games and toolbars']] },
      tip: 'Laptop A is hardened. Laptop B has a much bigger attack surface.' }
  ],
  vocab: [['hardening', 'changing settings to make a device harder to attack', 'endurecimiento (bastionado)'], ['attack surface', 'all the ways an attacker could get in', 'superficie de ataque'],
    ['full-disk encryption', 'scrambling the whole drive so only the key opens it', 'cifrado de disco completo'], ['least privilege', 'giving only the access someone needs', 'mínimo privilegio'],
    ['backup', 'an extra copy of data kept somewhere safe', 'copia de seguridad'], ['endpoint protection', 'software that protects a device from malware', 'protección de endpoints'],
    ['MDM', 'a tool to manage and secure many devices at once', 'gestión de dispositivos móviles']],
  frames: ['This device is hardened because ___.', 'To shrink the attack surface, I would ___.', 'Encryption protects ___ if ___.'],
  recap: 'Harden: patch, remove extras, change defaults, standard accounts, firewall. Protect data: encryption, screen lock, 3-2-1 backups, remote wipe. Manage many devices with endpoint protection and MDM.',
  challenges: [
    { t: 'mc', q: 'A laptop with full-disk encryption is stolen while turned off. What does the encryption protect?', a: ['The data on the drive from being read', 'The laptop from being sold', 'The school Wi-Fi password', 'Nothing at all'], c: 0,
      why: 'Without the key, the thief only sees scrambled data.' },
    { t: 'sort', q: 'Does each action make the attack surface smaller or bigger?', bins: ['Smaller', 'Bigger'],
      items: [['Uninstalling apps nobody uses', 0], ['Installing 10 free toolbars', 1], ['Turning off remote desktop when not needed', 0], ['Leaving the camera\'s default password', 1], ['Turning on automatic updates', 0], ['Opening extra ports "just in case"', 1]],
      why: 'Removing extras, closing services and patching shrink the surface. Extra software, defaults and open ports grow it.' },
    { t: 'mc', q: 'Why should students use a standard account instead of an administrator account?', a: ['If malware runs, it gets fewer permissions', 'Standard accounts are faster', 'Standard accounts never need passwords', 'It blocks phishing emails'], c: 0,
      why: 'Least privilege limits what malware can change, install or hide.' },
    { t: 'type', q: 'Making a device harder to attack by updating it, removing extras and changing defaults is called ___. Type the word.', ans: ['hardening', 'device hardening', 'system hardening'], ph: 'one word',
      hint: 'You make the device "harder".', why: 'Hardening shrinks the attack surface.' },
    { t: 'spot', title: 'Laptop audit', q: 'Tap each setting that needs to be fixed.',
      lines: ['Automatic updates: ON', 'Daily account: Administrator', 'Disk encryption: OFF', 'Host firewall: ON', 'Screen lock: Never', 'Antivirus: ON, updated today', 'Installed: 12 old games and a "free VPN" from an unknown site'],
      c: [1, 2, 4, 6], hint: 'Look for anything that is off, set to never, or adds risk.',
      why: 'Admin daily use, no encryption, no screen lock and unknown extra apps all need fixing. Updates, firewall and antivirus are already good.' },
    { t: 'mc', q: 'The 3-2-1 backup rule means 3 copies, on 2 types of storage, with 1 copy…', a: ['Offsite', 'On the same laptop', 'Printed on paper', 'Deleted after a week'], c: 0,
      why: 'An offsite (or offline / cloud) copy survives fire, theft and ransomware that hits the main site.' },
    { t: 'sort', q: 'Match each protection to what it mainly helps with.', bins: ['Stolen device', 'Malware', 'Ransomware recovery'],
      items: [['Full-disk encryption', 0], ['Endpoint protection / EDR', 1], ['Offline backups', 2], ['Remote wipe', 0], ['Application allow listing', 1], ['Testing that backups can be restored', 2]],
      why: 'Encryption and remote wipe protect a lost device\'s data. EDR and allow listing stop malware. Backups bring data back after ransomware.' },
    { t: 'mc', q: 'A school has 3,000 Chromebooks and iPads. Which tool lets IT require screen locks, push updates and wipe lost devices for all of them?', a: ['Mobile device management (MDM)', 'A guest network', 'A port scan', 'A DMZ'], c: 0,
      why: 'MDM manages and secures many devices from one place.' },
    { t: 'multi', q: 'How should a school secure its smart classroom TVs and cameras (IoT)? Choose all that apply.', a: ['Change default passwords', 'Update their firmware', 'Put them on a separate network', 'Connect them to the staff network for convenience', 'Leave remote admin open to the internet'],
      c: [0, 1, 2], why: 'IoT devices are often weak, so change defaults, patch and isolate them.' },
    { t: 'order', q: 'Put these laptops in order from MOST hardened to LEAST hardened.', items: ['Updates on, standard account, encryption on, firewall on', 'Updates on, standard account, encryption on, firewall off', 'Updates on, admin account, encryption off, firewall off', 'Updates off, admin account, encryption off, firewall off, 12 unknown apps'],
      why: 'Each laptop down the list is missing one or more protections, so its attack surface is bigger.' },
    { t: 'mc', q: 'Only programs on an approved list can run on the library computers. What is this control called?', a: ['Application allow listing', 'Port scanning', 'Phishing', 'A DMZ'], c: 0,
      why: 'Allow listing blocks anything not approved, including new malware.' },
    { t: 'mc', q: 'AP-style: Which control best protects student data on a laptop that might be lost or stolen?', a: ['Full-disk encryption with a strong screen lock', 'A brighter screen', 'A larger hard drive', 'Turning off the firewall'], c: 0,
      why: 'Encryption plus a lock means a thief cannot read the data, even by removing the drive.' }
  ],
  teacher: {
    overview: 'Students learn to harden devices by shrinking the attack surface (patching, removing extras, changing defaults, least privilege, host firewalls), protect data with encryption, screen locks, backups and remote wipe, and manage many devices with endpoint protection, allow listing and MDM.',
    objectives: ['Define attack surface and hardening.', 'Audit a device and list settings to fix.', 'Explain full-disk encryption, the 3-2-1 backup rule and remote wipe.', 'Choose protections for laptops, phones and IoT devices.'],
    skills: [['Mitigate risk', 'harden devices and choose protections'], ['Analyze risk', 'audit settings for weaknesses'], ['Detect attacks', 'know which tools watch devices for malware']],
    csta: ['3A-NI-06', '3A-NI-07', '3B-NI-04'], cte: ['A5.3', 'A5.2', '2.6'],
    wida: ['give recommendations with should and because', 'compare two devices using comparative words', 'explain a process in order with sequence words'],
    warmup: { title: 'Lost phone', scene: { paper: 'You leave your phone on the bus.\nIt has no screen lock.\nWhat could a stranger see or do?' },
      prompt: 'List three things a stranger could do. What one setting would have helped most?', reveal: 'Read messages, log in to apps, see photos, reset passwords. A screen lock (plus encryption and remote wipe) protects the data.' },
    teach: [
      { kicker: 'Mitigate risk', title: 'Hardening', cards: [['Patch', 'Turn on automatic updates'], ['Remove extras', 'Fewer apps and services'], ['Defaults', 'Change passwords and settings'], ['Least privilege', 'Standard account daily']], note: 'Attack surface = all the doors. Hardening closes doors.' },
      { kicker: 'Protect data', title: 'If the device is lost or locked', cards: [['Encryption', 'Unreadable without the key'], ['Screen lock', 'Short timeout + PIN/biometric'], ['3-2-1 backups', '3 copies, 2 media, 1 offsite'], ['Remote wipe', 'Erase a lost device']], note: 'Ask: who backs up their phone? Where?' },
      { kicker: 'At scale', title: 'Managing many devices', cards: [['Endpoint protection', 'Scans for malware'], ['EDR', 'Watches behavior, can isolate'], ['Allow listing', 'Only approved apps run'], ['MDM', 'Push settings to thousands of devices']], note: 'Schools use MDM for Chromebooks and iPads.' }
    ],
    guided: { title: 'Fix the device', items: [['Screen lock: never', 'Set a 5-minute lock with a PIN'], ['Daily account: admin', 'Use a standard account'], ['Updates: off', 'Turn on automatic updates'], ['Camera password: admin', 'Change to a long unique password']] },
    misconceptions: ['"Antivirus alone keeps me safe." Hardening, patching and backups are just as important.', '"Encryption slows everything down so much it is not worth it." Modern devices encrypt with little slowdown.', '"Backups on the same computer are enough." Ransomware or theft takes them too; keep one offsite or offline.'],
    career: 'Endpoint and systems administrators harden and manage thousands of devices with MDM and EDR tools.',
    exit: { scene: { paper: 'A teacher\'s laptop: admin account, no screen lock, no encryption, updates off, and a "free PDF converter" from an unknown site.' }, qs: ['Name three fixes.', 'Which fix protects the data if the laptop is stolen?'], a: 'Standard account, screen lock, encryption, updates on, remove the unknown app · full-disk encryption (with a screen lock).' },
    classwork: {
      A: { title: 'Device audit', skill: 'Analyze risk · Mitigate risk', instr: 'For each setting, write OK or Fix, and what to do.', cols: ['Setting', 'OK or Fix?', 'What to do'],
        rows: [['Automatic updates: off', 'Fix', 'Turn on automatic updates'], ['Daily account: standard', 'OK', 'Keep it'], ['Disk encryption: off', 'Fix', 'Turn on BitLocker / FileVault'], ['Screen lock: never', 'Fix', 'Lock after a few minutes with a PIN'], ['Backups: weekly to cloud + external drive', 'OK', 'Test a restore sometimes']] },
      B: { title: 'Harden the classroom', skill: 'Mitigate risk', scene: { paper: 'Room 204 devices:\n· 30 student Chromebooks (no MDM, students can install anything)\n· Teacher laptop (admin account, never updated)\n· Smart TV (default password, on the staff network)\n· Document camera (firmware from 2019)\n· No backups of the teacher\'s files' },
        qs: [['List four problems in Room 204.', 4, 'No MDM / students install anything; teacher uses admin and never updates; smart TV default password on the staff network; old document camera firmware; no backups.'], ['Write a hardening plan with at least four steps.', 4, 'Enroll Chromebooks in MDM with allow listing; give the teacher a standard account and turn on updates; change the TV password and move it to an IoT network; update camera firmware; set up 3-2-1 backups.']] },
      C: { title: 'Pick the protection', skill: 'Mitigate risk', instr: 'Write the best protection for each problem.',
        items: [['A phone might be lost on a field trip.', 'Screen lock + encryption + remote wipe (MDM).'], ['Ransomware could lock the office files.', '3-2-1 backups with an offline or offsite copy, tested regularly.'], ['Students keep installing games on lab computers.', 'Standard accounts and application allow listing.']] },
      D: [
        { q: 'All the ways an attacker could get into a device is called the…', a: ['Attack surface', 'Firewall', 'Hash', 'Backup'], c: 0 },
        { q: 'Which protects a stolen laptop\'s data?', a: ['Full-disk encryption', 'A bigger screen', 'More games', 'An admin account'], c: 0 },
        { q: 'In the 3-2-1 rule, how many copies are offsite?', a: ['1', '2', '3', '0'], c: 0 },
        { q: 'A tool that manages settings on thousands of school tablets is…', a: ['MDM', 'DNS', 'A DMZ', 'A keylogger'], c: 0 }
      ],
      reflect: ['Why is removing software you do not use a security step?', 'Every app can have vulnerabilities. Fewer apps means fewer ways for attackers to get in and fewer things to patch.'],
      E: { pics: [['🔒 A lock screen protects my…', ['phone', 'shoes', 'lunch'], 0], ['💾 An extra copy of my files is a…', ['backup', 'virus', 'port'], 0]],
        bank: ['update', 'encrypt', 'backup', 'lock'], frames: [['I ___ my laptop every week.', 'update'], ['I ___ my drive so thieves cannot read it.', 'encrypt'], ['I keep a ___ of my files.', 'backup'], ['My screen will ___ after 5 minutes.', 'lock']] }
    }
  }
});

CY.lesson({
  id: '4.4', title: 'Detecting Attacks on Devices', tagline: 'Indicators of compromise, event logs, EDR and first response',
  goal: 'Recognize indicators of compromise on a device, read event logs and task lists for clues, and choose the first response steps.',
  learn: [
    { h: 'Signs a device is compromised', html: `<p>An <b>indicator of compromise (IoC)</b> is evidence that a device may be hacked:</p>
      <ul><li>Antivirus or the firewall <b>turned off</b> by itself.</li><li>Unknown programs, browser extensions or <b>startup items</b>.</li><li>Pop-ups, a changed home page, or files with strange new endings (like <b>.locked</b>).</li><li>Very slow performance, high CPU, or the fan running when idle (crypto-mining malware).</li><li>New <b>admin accounts</b> nobody created.</li><li>Connections to unknown outside addresses.</li><li>Login alerts from places you have never been.</li></ul>` },
    { h: 'Where the evidence lives', html: `<ul><li><b>Event logs:</b> logins, failed logins, new accounts, software installs, security tools stopping.</li><li><b>Task manager / process list:</b> what is running and using resources.</li><li><b>Startup items and scheduled tasks:</b> where malware hides to run again after a restart.</li><li><b>EDR alerts:</b> endpoint detection and response tools flag suspicious behavior and can isolate the device.</li><li><b>File integrity checks:</b> compare file hashes to spot changed system files.</li></ul>`,
      scene: { log: ['08:02 Logon success      user: mgarcia', '08:15 Software installed  "PDF Helper Pro" (publisher: unknown)', '08:16 Service stopped     Windows Defender Antivirus', '08:16 Account created     user: support_adm  (added to Administrators)', '08:20 Outbound connection 185.220.10.4:4444'] },
      tip: 'An unknown install, then antivirus stopping, then a new admin account, then a connection out: these clues tell one story.' },
    { h: 'First response', html: `<ol><li><b>Contain:</b> disconnect the device from the network (unplug or turn off Wi-Fi) so it cannot spread or send data. Do not wipe it yet.</li><li><b>Report</b> to IT or the security team.</li><li><b>Preserve evidence:</b> keep logs; investigators may need them.</li><li><b>Eradicate:</b> remove the malware, often by reimaging the device.</li><li><b>Recover:</b> restore from clean backups, change passwords, patch the hole.</li></ol>` }
  ],
  vocab: [['indicator of compromise', 'evidence that a device may be hacked', 'indicador de compromiso'], ['event log', 'a record of what happened on a device', 'registro de eventos'],
    ['process', 'a program that is running', 'proceso'], ['EDR', 'a tool that watches devices and can isolate them', 'EDR (detección y respuesta en endpoints)'],
    ['contain', 'stop an attack from spreading', 'contener'], ['reimage', 'erase a device and reinstall a clean system', 'reinstalar la imagen del sistema'],
    ['persistence', 'how malware makes sure it runs again after a restart', 'persistencia']],
  frames: ['This is an indicator of compromise because ___.', 'The log shows that ___ happened first, then ___.', 'The first step is to ___ because ___.'],
  recap: 'IoCs: security tools off, unknown programs, new admin accounts, strange connections. Check event logs, processes and startup items. Contain first, then report, preserve, remove and recover.',
  challenges: [
    { t: 'multi', q: 'Which are indicators of compromise on a laptop? Choose all that apply.', a: ['Antivirus turned off by itself', 'A new admin account nobody created', 'Files renamed to end in .locked', 'The battery is at 40%', 'A software update installed on Tuesday night as scheduled'],
      c: [0, 1, 2], why: 'Disabled security tools, surprise admin accounts and locked files are evidence of an attack. A normal battery level or a scheduled update is not.' },
    { t: 'spot', title: 'Event log', mono: true, q: 'Tap each event that is suspicious.',
      lines: ['07:55 Logon success       user: jkim', '08:10 Software installed  "Free Screen Recorder" (publisher: unknown)', '08:11 Service stopped     Antivirus real-time protection', '08:30 Logon success       user: jkim', '08:31 Account created     user: helpdesk2 (Administrators)', '09:00 Windows Update      KB5032 installed (publisher: Microsoft)'],
      c: [1, 2, 4], hint: 'Look for unknown software, security tools stopping and accounts nobody expected.',
      why: 'The unknown install, antivirus stopping and a surprise admin account are IoCs. Normal logins and an official Windows update are expected.' },
    { t: 'order', q: 'Put the clues from the Learn log into the order the attack happened.', items: ['An unknown program is installed', 'Antivirus is stopped', 'A hidden admin account is created', 'The laptop connects to an outside server'],
      why: 'The attacker gets in, turns off defenses, keeps access with a new admin account, then talks to their server.' },
    { t: 'mc', q: 'Ransomware is spreading from one lab computer. What is the FIRST thing to do?', a: ['Disconnect that computer from the network', 'Pay the ransom', 'Delete all the logs', 'Restart every computer in the school'], c: 0,
      why: 'Containment stops it from reaching more machines. Keep the logs for the investigation.' },
    { t: 'mc', q: 'A laptop\'s fan runs at full speed and the CPU shows 100% even when nothing is open. A process called "svch0st.exe" is using it. What is the likely cause?', a: ['Crypto-mining malware disguised with a look-alike name', 'A normal Windows update', 'A broken keyboard', 'Low battery'], c: 0,
      why: 'Look-alike names (0 instead of o) and constant high CPU are classic signs of crypto-mining malware.' },
    { t: 'sort', q: 'Normal or suspicious?', bins: ['Normal', 'Suspicious'],
      items: [['A login from your own laptop at 8 a.m.', 0], ['A login alert from another country while you are in class', 1], ['Your browser home page changed to a site you never chose', 1], ['Chrome updating itself', 0], ['A new browser extension you did not install', 1], ['Antivirus scanning on Sunday as scheduled', 0]],
      why: 'Expected, scheduled or self-caused events are normal. Surprise changes and logins you did not make are suspicious.' },
    { t: 'type', q: 'Evidence that a device may be hacked is called an indicator of ___. Type the missing word.', ans: ['compromise'], ph: 'one word',
      hint: 'IoC stands for indicator of c___.', why: 'Indicators of compromise (IoCs) are the clues analysts look for.' },
    { t: 'mc', q: 'Why should you NOT wipe an infected computer right away?', a: ['The evidence would be lost before anyone learns how the attack happened', 'Wiping is illegal', 'Wiping spreads malware', 'It is always better to keep using it'], c: 0,
      why: 'Contain first, preserve evidence, then remove. Otherwise the same hole may be used again.' },
    { t: 'mc', q: 'Which tool watches what programs do on a laptop and can automatically cut the laptop off the network when it sees ransomware behavior?', a: ['EDR (endpoint detection and response)', 'A guest network', 'A password manager', 'A VLAN'], c: 0,
      why: 'EDR watches behavior on endpoints and can isolate a device to contain an attack.' },
    { t: 'sort', q: 'Which response step is each action?', bins: ['Contain', 'Eradicate', 'Recover'],
      items: [['Unplug the network cable', 0], ['Reimage the laptop with a clean system', 1], ['Restore files from a clean backup', 2], ['Turn off the laptop\'s Wi-Fi', 0], ['Remove the malicious startup task', 1], ['Change the user\'s passwords and return the laptop', 2]],
      why: 'Contain = stop the spread. Eradicate = remove the attacker. Recover = get back to normal safely.' },
    { t: 'mc', q: 'Malware added itself to the startup items and a scheduled task so it runs again after every restart. What is this called?', a: ['Persistence', 'Encryption', 'Segmentation', 'Authentication'], c: 0,
      why: 'Persistence is how malware survives restarts. Analysts check startup items and scheduled tasks for it.' },
    { t: 'mc', q: 'AP-style: An analyst sees a new administrator account, disabled antivirus and connections to an unknown IP address on a staff laptop. What should happen first?', a: ['Isolate the laptop from the network', 'Ignore it until the end of the week', 'Delete the event logs to save space', 'Give the new account a stronger password'], c: 0,
      why: 'Several IoCs together mean a likely compromise. Contain first, then investigate.' }
  ],
  teacher: {
    overview: 'Students recognize indicators of compromise on devices, read event logs and process lists to piece together an attack, learn what EDR does, and practice first response: contain, report, preserve evidence, eradicate and recover.',
    objectives: ['List common indicators of compromise.', 'Read an event log and put attack clues in order.', 'Explain what EDR and file integrity checks do.', 'Choose first response steps and explain why containment comes first.'],
    skills: [['Detect attacks', 'find IoCs in logs and device behavior'], ['Analyze evidence', 'build a timeline from clues'], ['Mitigate risk', 'contain and recover from an attack']],
    csta: ['3A-NI-05', '3B-DA-05', '3A-NI-06'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['describe a timeline using sequence words', 'explain evidence using because and so', 'give instructions in order for a response plan'],
    warmup: { title: 'Something is wrong', scene: { paper: 'Your computer suddenly:\n· is very slow\n· has a new toolbar you never installed\n· shows "Antivirus is off"' },
      prompt: 'What do you think happened? What would you do first?', reveal: 'These are indicators of compromise. First: disconnect from the network and tell IT. Do not keep using it or try to "fix" it yourself.' },
    teach: [
      { kicker: 'Detect attacks', title: 'Indicators of compromise', cards: [['Security off', 'Antivirus or firewall disabled'], ['Unknown things', 'Programs, extensions, startup items'], ['New accounts', 'Admins nobody created'], ['Strange traffic', 'Connections to unknown addresses']], note: 'One clue might be nothing; several together tell a story.' },
      { kicker: 'Analyze evidence', title: 'Where to look', cards: [['Event logs', 'Logins, installs, services'], ['Processes', 'What is running and using CPU'], ['Startup / tasks', 'Persistence'], ['EDR', 'Behavior alerts, isolation']], note: 'Walk through the Learn page log as a class and build the timeline.' },
      { kicker: 'Respond', title: 'First response', cards: [['Contain', 'Disconnect from the network'], ['Report + preserve', 'Tell IT, keep the logs'], ['Eradicate', 'Remove malware / reimage'], ['Recover', 'Clean backups, new passwords, patch']], note: 'Students should never try to remove malware on school devices themselves; they report it.' }
    ],
    guided: { title: 'IoC or normal?', items: [['Antivirus turned off by itself', 'IoC'], ['Scheduled Windows update', 'Normal'], ['New admin account "support_adm"', 'IoC'], ['Process "svch0st.exe" at 100% CPU', 'IoC']] },
    misconceptions: ['"Restart it and the malware is gone." Malware uses persistence to come back.', '"Wipe it right away." Contain and preserve evidence first, so the cause can be found and fixed.', '"Slow means hacked." Slowness alone can be normal; look for several IoCs together.'],
    career: 'Incident responders and digital forensics analysts collect evidence from compromised devices, build timelines and guide recovery.',
    exit: { scene: { log: ['09:00 Software installed "Game Booster" (unknown)', '09:01 Service stopped  Antivirus', '09:03 Startup item added  gb_update.exe'] }, qs: ['Name two indicators of compromise.', 'What is the first response step?'], a: 'Unknown software, antivirus stopped, new startup item (persistence) · contain: disconnect the device from the network and report it.' },
    classwork: {
      A: { title: 'IoC checklist', skill: 'Detect attacks', instr: 'Write IoC or Normal, and explain why.', cols: ['What you see', 'IoC or Normal?', 'Why'],
        rows: [['Antivirus disabled, nobody turned it off', 'IoC', 'Malware often turns off security tools'], ['Chrome updated overnight', 'Normal', 'Automatic updates are expected'], ['New admin account "it_helper"', 'IoC', 'Attackers create accounts to keep access'], ['Files now end in ".crypt"', 'IoC', 'Sign of ransomware'], ['Login from your laptop at school', 'Normal', 'Expected place and device']] },
      B: { title: 'Build the timeline', skill: 'Analyze evidence · Detect attacks', scene: { log: ['TIME   EVENT', '10:42  Email attachment opened: "Field_Trip_Form.docm" (user: rbaker)', '10:43  Process started: powershell.exe (hidden window)', '10:44  Service stopped: Antivirus real-time protection', '10:45  Scheduled task created: "Updater" runs at every logon', '10:47  Outbound connection: 203.0.113.66:443 (every 60 seconds)', '11:30  Files renamed: *.docx -> *.docx.locked'] },
        qs: [['Explain what happened, step by step, using the log.', 4, 'A macro document was opened, it ran hidden PowerShell, turned off antivirus, created a scheduled task (persistence), beaconed to 203.0.113.66, then encrypted files (ransomware).'], ['What should the response team do first, and what next?', 3, 'First contain: disconnect the laptop. Then report, preserve the logs, reimage the device, restore files from clean backups, change rbaker\'s passwords, block the address and the macro attachments.']] },
      C: { title: 'Response steps', skill: 'Mitigate risk', instr: 'Write which response step each action is (contain, eradicate or recover), and why it matters.',
        items: [['Turn off the laptop\'s Wi-Fi.', 'Contain: stops spreading and data theft.'], ['Reimage the laptop.', 'Eradicate: removes hidden malware and persistence.'], ['Restore files from last night\'s offline backup.', 'Recover: gets work back without paying a ransom.']] },
      D: [
        { q: 'Evidence that a device may be hacked is called…', a: ['An indicator of compromise', 'A patch', 'A firewall rule', 'A backup'], c: 0 },
        { q: 'What is the first response step for an infected computer?', a: ['Disconnect it from the network', 'Pay the ransom', 'Delete the logs', 'Share the files'], c: 0 },
        { q: 'Malware that adds a startup task so it runs after a restart is using…', a: ['Persistence', 'Encryption', 'MFA', 'Segmentation'], c: 0 },
        { q: 'Which tool can isolate a device automatically when it sees attack behavior?', a: ['EDR', 'DNS', 'A VLAN', 'A password manager'], c: 0 }
      ],
      reflect: ['Why is it important to keep the logs instead of wiping the device right away?', 'Logs show how the attacker got in and what they did, so the hole can be fixed and other devices can be checked.'],
      E: { pics: [['🔌 First, ___ the device from the network.', ['disconnect', 'decorate', 'download'], 0], ['🚫🛡️ Antivirus turned off by itself is a…', ['warning sign', 'good thing', 'game'], 0]],
        bank: ['report', 'disconnect', 'log', 'clue'], frames: [['I ___ the laptop from Wi-Fi.', 'disconnect'], ['I ___ the problem to IT.', 'report'], ['The event ___ shows what happened.', 'log'], ['A new admin account is a ___.', 'clue']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
