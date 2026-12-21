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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Which malware spreads by itself without anyone clicking?","a":["Worm","Trojan","Keylogger","Adware"],"c":0},
    {"q":"A vulnerability with no patch because the maker does not know about it is…","a":["A zero-day","A firewall","A DMZ","A hash"],"c":0},
    {"q":"Malware disguised as a useful program is a…","a":["Trojan","Worm","Rootkit","Patch"],"c":0},
    {"q":"What does ransomware usually do?","a":["Encrypts files and demands payment","Speeds up a computer","Blocks phishing","Updates software"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"A fingerprint is an example of something you…","a":["Are","Know","Have","Hash"],"c":0},
    {"q":"Trying one common password on thousands of accounts is…","a":["Password spraying","Brute force on one account","Phishing","Hashing"],"c":0},
    {"q":"Which makes a password strongest?","a":["Length","One symbol","A capital first letter","Your birthday"],"c":0},
    {"q":"What do safe websites store instead of your password?","a":["A salted hash","The password in plain text","Your fingerprint photo","Nothing at all"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"All the ways an attacker could get into a device is called the…","a":["Attack surface","Firewall","Hash","Backup"],"c":0},
    {"q":"Which protects a stolen laptop's data?","a":["Full-disk encryption","A bigger screen","More games","An admin account"],"c":0},
    {"q":"In the 3-2-1 rule, how many copies are offsite?","a":["1","2","3","0"],"c":0},
    {"q":"A tool that manages settings on thousands of school tablets is…","a":["MDM","DNS","A DMZ","A keylogger"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Evidence that a device may be hacked is called…","a":["An indicator of compromise","A patch","A firewall rule","A backup"],"c":0},
    {"q":"What is the first response step for an infected computer?","a":["Disconnect it from the network","Pay the ransom","Delete the logs","Share the files"],"c":0},
    {"q":"Malware that adds a startup task so it runs after a restart is using…","a":["Persistence","Encryption","MFA","Segmentation"],"c":0},
    {"q":"Which tool can isolate a device automatically when it sees attack behavior?","a":["EDR","DNS","A VLAN","A password manager"],"c":0}
  ] } }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
