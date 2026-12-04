// AP Cybersecurity Classroom Edition · Unit 3: Securing Networks. All writing is original CyberTeaches content.
// Format: see lessons/u1.js.
(function(CY){
CY.lesson({
  id: '3.1', title: 'Network Vulnerabilities and Attacks', tagline: 'Packets, addresses, ports and the attacks that abuse them',
  goal: 'Explain how data moves across a network, and identify denial of service, on-path, spoofing and scanning attacks from clues.',
  learn: [
    { h: 'How a network moves data', html: `<p>Data travels in small pieces called <b>packets</b>. Each packet carries addresses, like a letter:</p>
      <ul><li><b>IP address</b> (like 10.0.4.22): where a device is on the network, used to route packets.</li><li><b>MAC address</b> (like 3C:22:FB:10:9A:01): the hardware ID of a network card, used on the local network.</li><li><b>Port</b> (like 443): which service on the device should get the packet. Web = 80 and 443, SSH = 22, DNS = 53, email = 25.</li></ul>
      <p><b>DNS</b> turns names (like school.org) into IP addresses. <b>ARP</b> finds the MAC address for an IP on the local network.</p>`,
      tip: 'Think of a building: the IP address is the street address, and the port is the apartment number.' },
    { h: 'Attacks on availability', html: `<ul><li><b>Denial of service (DoS):</b> flooding a target with traffic or requests until it cannot serve real users.</li><li><b>Distributed DoS (DDoS):</b> the flood comes from thousands of hacked devices at once (a <b>botnet</b>), so blocking one address does not stop it.</li></ul>` },
    { h: 'Attacks on confidentiality and integrity', html: `<ul><li><b>On-path attack</b> (once called man-in-the-middle): the attacker secretly sits between two devices, reading or changing the traffic.</li><li><b>ARP spoofing:</b> the attacker lies "I am the router" on the local network, so traffic flows through them.</li><li><b>DNS spoofing (poisoning):</b> false DNS answers send a correct name to the attacker's server.</li><li><b>Rogue access point / evil twin:</b> a fake Wi-Fi network with a trusted-looking name.</li><li><b>Sniffing:</b> capturing packets. Unencrypted traffic (HTTP, Telnet, FTP) can be read in plain text.</li></ul>` },
    { h: 'Reconnaissance: scanning', html: `<p>Before attacking, attackers often <b>scan</b>: they probe many addresses or ports to find which devices are up and which services are <b>open</b>. Every open port is a door. Old services that are not needed are easy targets.</p>`,
      scene: { log: ['10:02:11 SYN 203.0.113.9 -> 10.0.4.22:21', '10:02:11 SYN 203.0.113.9 -> 10.0.4.22:22', '10:02:11 SYN 203.0.113.9 -> 10.0.4.22:23', '10:02:11 SYN 203.0.113.9 -> 10.0.4.22:25', '10:02:12 SYN 203.0.113.9 -> 10.0.4.22:80', '10:02:12 SYN 203.0.113.9 -> 10.0.4.22:443'] },
      tip: 'One outside address touching port after port in a second or two is the pattern of a port scan.' }
  ],
  vocab: [['packet', 'a small piece of data sent across a network', 'paquete'], ['IP address', 'a number that shows where a device is on a network', 'dirección IP'],
    ['port', 'a number that names a service on a device', 'puerto'], ['denial of service (DoS)', 'an attack that floods a system so it stops working', 'denegación de servicio'],
    ['botnet', 'a group of hacked devices controlled by an attacker', 'red de bots'], ['on-path attack', 'an attacker secretly sits between two devices', 'ataque de intermediario'],
    ['spoofing', 'faking an address or identity', 'suplantación'], ['port scan', 'probing a device to find open services', 'escaneo de puertos']],
  frames: ['This is a ___ attack because ___.', 'The attacker is pretending to be ___.', 'This harms ___ (confidentiality, integrity or availability).'],
  recap: 'Packets carry IP addresses and ports. DoS harms availability; on-path, spoofing and sniffing harm confidentiality and integrity; scanning is how attackers find doors.',
  challenges: [
    { t: 'sort', q: 'Match each service to its usual port number.', bins: ['22', '53', '443'],
      items: [['SSH (secure remote login)', 0], ['DNS (names to addresses)', 1], ['HTTPS (secure websites)', 2]],
      why: 'SSH = 22, DNS = 53, HTTPS = 443. HTTP (not secure) is 80.' },
    { t: 'mc', q: 'Thousands of hacked smart cameras send traffic to a game server at the same time until players cannot connect. What is this?', a: ['A DDoS attack', 'A port scan', 'ARP spoofing', 'Phishing'], c: 0,
      why: 'Many sources (a botnet) flooding one target is a distributed denial of service. It harms availability.' },
    { t: 'mc', q: 'A student types the correct bank address, but the page that loads is a fake copy on a strange IP address. Which attack is most likely?', a: ['DNS spoofing', 'Tailgating', 'DDoS', 'Shoulder surfing'], c: 0,
      why: 'DNS turns the name into an IP address. A poisoned answer sends the right name to the wrong server.' },
    { t: 'spot', title: 'Firewall log', mono: true, q: 'Tap each line that is part of a port scan.',
      lines: ['09:14:02 ALLOW 10.0.4.51 -> 142.250.1.1:443', '09:14:05 DENY  198.51.100.7 -> 10.0.4.10:21', '09:14:05 DENY  198.51.100.7 -> 10.0.4.10:22', '09:14:05 DENY  198.51.100.7 -> 10.0.4.10:23', '09:14:06 DENY  198.51.100.7 -> 10.0.4.10:3389', '09:14:30 ALLOW 10.0.4.33 -> 10.0.4.2:53'],
      c: [1, 2, 3, 4], hint: 'Look for one outside address trying many different ports very quickly.',
      why: '198.51.100.7 tried ports 21, 22, 23 and 3389 within one second. The other lines are normal web and DNS traffic.' },
    { t: 'sort', q: 'Which part of the CIA triad does each attack mainly harm?', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['Sniffing passwords sent over plain HTTP', 0], ['Flooding a website with fake requests', 2], ['An on-path attacker changes the bank account number in a payment', 1], ['Capturing Wi-Fi traffic at a coffee shop', 0], ['A botnet takes down a school\'s phone system', 2]],
      why: 'Reading traffic = confidentiality. Changing it = integrity. Knocking it offline = availability.' },
    { t: 'mc', q: 'At an airport, you see two Wi-Fi networks: "Airport_Free_WiFi" and "Airport Free WiFi". One was set up by an attacker. What is this called?', a: ['An evil twin (rogue access point)', 'A firewall', 'A VLAN', 'A botnet'], c: 0,
      why: 'An evil twin copies a trusted network name so people connect to the attacker instead.' },
    { t: 'type', q: 'A group of hacked devices that an attacker controls together is called a ___. Type the word.', ans: ['botnet', 'a botnet', 'bot net'], ph: 'one word',
      hint: 'It is made of "bots" working as a "net".', why: 'A botnet is a network of compromised devices used for attacks like DDoS.' },
    { t: 'mc', q: 'Why does ARP spoofing only work on the local network (the same Wi-Fi or switch)?', a: ['ARP is used to find MAC addresses on the local network', 'ARP only works on websites', 'ARP needs a password', 'ARP is the same as DNS'], c: 0,
      why: 'ARP matches IP addresses to MAC addresses inside one local network, so the attacker must be on that network.' },
    { t: 'multi', q: 'Which of these are signs of an on-path attack? Choose all that apply.', a: ['Your browser warns the site\'s certificate is not valid', 'A secure site suddenly loads as "http://" with no lock', 'Two devices on the network claim the same router address', 'Your battery is low', 'The website has a new logo'],
      c: [0, 1, 2], why: 'Certificate warnings, lost encryption and duplicate router addresses (ARP spoofing) all point to someone in the middle.' },
    { t: 'order', q: 'Put a typical network attack in order.', items: ['Scan to find devices and open ports', 'Find an old service with a known weakness', 'Exploit the weakness to get in', 'Move to other devices on the network'],
      why: 'Attackers do reconnaissance first, then find and exploit a weakness, then spread (lateral movement).' },
    { t: 'term', q: 'An attacker sends false answers so "school.org" points to their server. What is this attack called? (two words)', ans: ['DNS spoofing', 'DNS poisoning', 're:^dns (cache )?(spoof|poison)(ing)?$'], ph: 'two words',
      hint: 'Which system turns names into addresses?', why: 'DNS spoofing (poisoning) gives a false address for a real name.' },
    { t: 'mc', q: 'AP-style: Which control would best protect passwords from being read by an attacker sniffing the network?', a: ['Use encrypted protocols such as HTTPS and SSH', 'Use a longer network cable', 'Turn off DNS', 'Use Telnet instead of SSH'], c: 0,
      why: 'Encryption makes captured packets unreadable. Telnet, FTP and HTTP send data in plain text.' }
  ],
  teacher: {
    overview: 'Students learn how packets, IP addresses, MAC addresses and ports work, then identify common network attacks: DoS and DDoS, on-path attacks, ARP and DNS spoofing, evil twins, sniffing and port scans. They connect each attack to the part of the CIA triad it harms.',
    objectives: ['Describe how packets use IP addresses, MAC addresses and ports.', 'Identify DoS/DDoS, on-path, spoofing, evil twin and sniffing attacks from a scenario.', 'Recognize a port scan in a log.', 'Connect each network attack to confidentiality, integrity or availability.'],
    skills: [['Detect attacks', 'recognize attack patterns in logs and scenarios'], ['Analyze risk', 'explain what each attack harms'], ['Mitigate risk', 'name a control for each attack']],
    csta: ['3A-NI-04', '3A-NI-05', '3A-NI-06'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['describe how a packet travels using sequence words (first, next, then)', 'compare two attacks and explain how they are different', 'justify which attack a log shows, using evidence from the log'],
    warmup: { title: 'Sending a letter', scene: { paper: 'To send a letter, you write a street address and an apartment number.\nWhat if someone at the post office...\n1. read your letter?\n2. changed your letter?\n3. filled your mailbox with 10,000 fake letters?' },
      prompt: 'Which part of the CIA triad does each one break?', reveal: '1 = confidentiality (sniffing), 2 = integrity (on-path), 3 = availability (DoS). Networks work like mail: IP address = street, port = apartment.' },
    teach: [
      { kicker: 'How it works', title: 'Packets and addresses', cards: [['IP address', 'Where the device is (10.0.4.22)'], ['MAC address', 'Hardware ID on the local network'], ['Port', 'Which service: 22 SSH, 53 DNS, 80/443 web'], ['DNS', 'Turns names into IP addresses']], note: 'Have students find their own IP address in device settings (no need to share it).' },
      { kicker: 'Availability', title: 'DoS and DDoS', cards: [['DoS', 'One source floods a target'], ['DDoS', 'A botnet of thousands floods it'], ['Defense', 'DDoS protection services, rate limits, extra capacity']], note: 'Analogy: thousands of fake customers lining up so real ones cannot get in.' },
      { kicker: 'Confidentiality + integrity', title: 'Getting in the middle', cards: [['On-path', 'Reads or changes traffic between two devices'], ['ARP spoofing', '"I am the router" lie on the local network'], ['DNS spoofing', 'Right name, wrong address'], ['Evil twin', 'Fake Wi-Fi with a trusted name']], note: 'Encryption (HTTPS, SSH, VPN) is the main defense against reading traffic.' },
      { kicker: 'Reconnaissance', title: 'Port scans', cards: [['Scan', 'Probe many ports or devices quickly'], ['Clue', 'One source, many ports, seconds apart'], ['Defense', 'Close unused ports, firewall, alerts']], note: 'Scanning other people\'s networks without permission is illegal. Only scan in a lab or on a cyber range.' }
    ],
    guided: { title: 'Name the attack', items: [['A fake "Library_WiFi" network appears next to the real one.', 'Evil twin'], ['A website crashes from traffic from 50,000 devices.', 'DDoS'], ['One address tries ports 1 to 1000 in ten seconds.', 'Port scan'], ['A laptop on the network says "I am the router."', 'ARP spoofing']] },
    misconceptions: ['"A DoS attack steals data." DoS mainly harms availability; it usually steals nothing.', '"If I typed the right address, I am on the right site." DNS spoofing can send a correct name to the wrong server; check the lock and certificate warnings.', '"Scanning is harmless, so anyone can do it." Scanning networks without permission is illegal.'],
    career: 'Network security engineers and SOC analysts watch traffic for floods, scans and spoofing, and set up DDoS protection and encryption to stop them.',
    exit: { scene: { log: ['14:00:01 DENY 192.0.2.44 -> 10.0.4.10:21', '14:00:01 DENY 192.0.2.44 -> 10.0.4.10:22', '14:00:01 DENY 192.0.2.44 -> 10.0.4.10:23', '14:00:02 DENY 192.0.2.44 -> 10.0.4.10:80'] }, qs: ['What attack does this log show?', 'What clue tells you?'], a: 'A port scan · one outside address tried many different ports in about one second.' },
    classwork: {
      A: { title: 'Name that attack', skill: 'Detect attacks', instr: 'Write the attack name and the part of the CIA triad it mainly harms.', cols: ['What happened', 'Attack', 'C, I or A?'],
        rows: [['50,000 hacked devices flood a school website.', 'DDoS', 'Availability'], ['A fake "Cafe_Guest" Wi-Fi network collects logins.', 'Evil twin', 'Confidentiality'], ['An attacker changes the amount in a payment while it travels.', 'On-path attack', 'Integrity'], ['A real web address loads a fake site.', 'DNS spoofing', 'Confidentiality / integrity'], ['Passwords are captured from a Telnet session.', 'Sniffing', 'Confidentiality']] },
      B: { title: 'Read the firewall log', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME      ACTION SOURCE         DEST:PORT', '08:31:10  ALLOW  10.0.4.55      142.250.1.1:443', '08:31:15  DENY   203.0.113.20   10.0.4.10:21', '08:31:15  DENY   203.0.113.20   10.0.4.10:22', '08:31:15  DENY   203.0.113.20   10.0.4.10:23', '08:31:16  DENY   203.0.113.20   10.0.4.10:445', '08:31:16  DENY   203.0.113.20   10.0.4.10:3389', '08:32:00  ALLOW  10.0.4.61      10.0.4.2:53'] },
        qs: [['Which lines are suspicious, and what attack do they show?', 3, 'The five DENY lines from 203.0.113.20: one outside address tried ports 21, 22, 23, 445 and 3389 in about one second. This is a port scan.'], ['Why is a scan a warning sign even if every attempt was denied?', 2, 'Scanning is reconnaissance. The attacker is looking for an open door and may come back with a real attack.']] },
      C: { title: 'Choose a defense', skill: 'Mitigate risk', instr: 'Write one control that would help against each attack.',
        items: [['Sniffing on public Wi-Fi', 'Use HTTPS and a VPN; avoid plain-text protocols like Telnet and FTP.'], ['DDoS against a website', 'A DDoS protection service, rate limiting, or extra capacity from a cloud provider.'], ['Port scans from the internet', 'Close unused ports, block them with a firewall, and alert on scans.']] },
      D: [
        { q: 'Which port does SSH use by default?', a: ['22', '25', '53', '443'], c: 0 },
        { q: 'A flood of traffic from thousands of hacked devices is called a…', a: ['DDoS attack', 'Port scan', 'Evil twin', 'Phishing attack'], c: 0 },
        { q: 'ARP spoofing lets an attacker…', a: ['Pretend to be the router on a local network', 'Guess passwords faster', 'Break into a locked room', 'Delete DNS servers'], c: 0 },
        { q: 'Which protocol sends passwords in plain text?', a: ['Telnet', 'SSH', 'HTTPS', 'WPA3'], c: 0 }
      ],
      reflect: ['Why do so many network defenses depend on encryption?', 'If an attacker captures or sits in the middle of encrypted traffic, they cannot read or quietly change it.'],
      E: { pics: [['📦 Data travels in small…', ['packets', 'boxes of paper', 'cables'], 0], ['🌊 Too much traffic that knocks a site offline is a…', ['DoS attack', 'password', 'firewall'], 0]],
        bank: ['port', 'packet', 'scan', 'flood'], frames: [['Data moves in a ___.', 'packet'], ['A web server listens on ___ 443.', 'port'], ['A DoS attack is a ___ of traffic.', 'flood'], ['Attackers ___ to find open ports.', 'scan']] }
    }
  }
});

CY.lesson({
  id: '3.2', title: 'Wireless Security and Network Policies', tagline: 'Wi-Fi encryption, default passwords and the rules that guide people',
  goal: 'Choose secure Wi-Fi settings and explain how managerial controls such as acceptable use and change management protect a network.',
  learn: [
    { h: 'Securing Wi-Fi', html: `<p>Wi-Fi signals go through walls, so anyone nearby can try to connect or listen. Protect wireless networks with:</p>
      <ul><li><b>WPA3</b> encryption (or <b>WPA2</b> if devices are older). <b>WEP</b> and <b>open</b> networks are not safe.</li><li>A <b>long passphrase</b>, not a short word.</li><li><b>Enterprise mode</b> (WPA2/WPA3-Enterprise) for schools and companies: each person logs in with their own account instead of sharing one password.</li><li>A separate <b>guest network</b> for visitors.</li></ul>`,
      tip: 'Personal mode = one shared password. Enterprise mode = everyone has their own login, so one person leaving does not mean changing the password for all.' },
    { h: 'Hardening the router', html: `<ul><li>Change the <b>default admin password</b>. Default usernames and passwords are published online.</li><li>Update the router's <b>firmware</b>.</li><li>Turn off features you do not use, like <b>WPS</b> (push-button pairing, which can be brute-forced) and remote admin from the internet.</li></ul>` },
    { h: 'Managerial controls for networks', html: `<p>People need rules, too. <b>Managerial controls</b> are policies and procedures:</p>
      <ul><li><b>Acceptable use policy (AUP):</b> what users may and may not do on the network.</li><li><b>Change management:</b> network changes are planned, approved, tested and documented before they happen.</li><li><b>Security awareness training:</b> teaches people to spot threats.</li><li><b>Onboarding and offboarding:</b> give access when people join, remove it the day they leave.</li></ul>`,
      scene: { paper: 'Lincoln High Network Acceptable Use Policy (excerpt)\n1. Use your own account. Never share your password.\n2. Do not connect personal routers or hotspots to the school network.\n3. Do not scan, test or attack any network or device.\n4. Report anything suspicious to the IT office.' } }
  ],
  vocab: [['WPA3', 'the newest and strongest Wi-Fi security standard', 'WPA3'], ['passphrase', 'a long password made of several words', 'frase de contraseña'],
    ['default password', 'the factory password that comes with a device', 'contraseña predeterminada'], ['firmware', 'the software built into a device like a router', 'firmware'],
    ['acceptable use policy', 'rules for how people may use a network', 'política de uso aceptable'], ['change management', 'planning and approving changes before they are made', 'gestión de cambios'],
    ['guest network', 'a separate Wi-Fi network for visitors', 'red de invitados']],
  frames: ['This Wi-Fi setting is unsafe because ___.', 'The policy says users must ___.', 'This change should be approved because ___.'],
  recap: 'Use WPA3 (or WPA2) with a long passphrase, enterprise logins and a guest network. Change default passwords and update firmware. Policies like the AUP and change management guide people.',
  challenges: [
    { t: 'order', q: 'Put these Wi-Fi security settings in order from weakest to strongest.', items: ['Open (no password)', 'WEP', 'WPA2', 'WPA3'],
      why: 'Open networks have no encryption, WEP was broken long ago, WPA2 is OK, and WPA3 is the current best standard.' },
    { t: 'mc', q: 'You buy a new router. What should you change first?', a: ['The default admin password', 'The color of the lights', 'The Wi-Fi channel', 'The antenna direction'], c: 0,
      why: 'Default admin passwords are listed online. Anyone could log in and change your settings.' },
    { t: 'sort', q: 'Safe or unsafe Wi-Fi setting?', bins: ['Safe', 'Unsafe'],
      items: [['WPA3 with a long passphrase', 0], ['WEP encryption', 1], ['Admin password left as "admin"', 1], ['A separate guest network for visitors', 0], ['WPS push-button pairing left on', 1], ['Router firmware updated', 0]],
      why: 'WEP, default passwords and WPS are known weaknesses. WPA3, guest networks and updates make Wi-Fi safer.' },
    { t: 'mc', q: 'A school has 2,000 students and staff. Why should it use WPA3-Enterprise instead of one shared Wi-Fi password?', a: ['Each person logs in with their own account, so access can be tracked and removed one by one', 'It makes the signal reach farther', 'It does not need encryption', 'It lets guests use the staff network'], c: 0,
      why: 'Enterprise mode gives each user their own login. When someone leaves, only their account is turned off.' },
    { t: 'sort', q: 'What kind of control is each one?', bins: ['Managerial', 'Technical'],
      items: [['An acceptable use policy', 0], ['WPA3 encryption', 1], ['Security awareness training', 0], ['A firewall', 1], ['Approving network changes before they happen', 0], ['A guest Wi-Fi network', 1]],
      why: 'Policies, training and procedures are managerial. Settings and devices are technical.' },
    { t: 'spot', title: 'Read the AUP violation report', q: 'Tap each action that breaks the acceptable use policy shown in the Learn section.',
      lines: ['Maya logged in with her own account.', 'Jordan shared his password with a friend.', 'Sam plugged a personal hotspot into the lab network.', 'Ava reported a strange pop-up to IT.', 'Leo ran a port scan on the school server "just to see."', 'Kai used the guest Wi-Fi on his phone.'],
      c: [1, 2, 4], hint: 'Check each line against the four rules: own account, no personal routers, no scanning, report problems.',
      why: 'Sharing a password, connecting a personal hotspot and scanning a server all break the policy. Reporting a pop-up is what the policy asks for.' },
    { t: 'mc', q: 'An IT worker changes a firewall setting on Friday afternoon without telling anyone, and the whole school loses internet. Which control would have prevented this?', a: ['Change management', 'A longer Wi-Fi password', 'A guest network', 'Antivirus'], c: 0,
      why: 'Change management means changes are planned, approved, tested and documented, with a way to undo them.' },
    { t: 'type', q: 'A long password made of several words, like "purple-tiger-river-sing", is called a ___. Type the word.', ans: ['passphrase', 'pass phrase', 'a passphrase'], ph: 'one word',
      hint: 'It is a pass + a phrase.', why: 'Passphrases are long and easy to remember, which makes them hard to guess.' },
    { t: 'multi', q: 'An employee quits today. What should offboarding include? Choose all that apply.', a: ['Disable their accounts', 'Collect their badge and laptop', 'Remove their VPN access', 'Give their password to a coworker', 'Leave their account on in case they come back'],
      c: [0, 1, 2], why: 'Offboarding removes all access the day a person leaves. Never share or keep an old account active.' },
    { t: 'order', q: 'Put the steps of change management in order.', items: ['Request the change and explain why', 'Get approval', 'Test the change', 'Make the change at a planned time', 'Document what was changed'],
      why: 'Request, approve, test, carry out and document, so problems are less likely and easy to undo.' },
    { t: 'mc', q: 'Why is WPS (push-button pairing) a risk if left on?', a: ['Its short PIN can be guessed by brute force', 'It makes the router louder', 'It turns off encryption for everyone', 'It blocks guest networks'], c: 0,
      why: 'WPS uses a short PIN that attackers can guess quickly, giving them the Wi-Fi password.' },
    { t: 'mc', q: 'AP-style: Which is the best example of a managerial control for a network?', a: ['A policy requiring approval for all network changes', 'WPA3 encryption on access points', 'A locked network closet', 'An intrusion prevention system'], c: 0,
      why: 'A policy is a managerial control. Encryption and IPS are technical, and a lock is physical.' }
  ],
  teacher: {
    overview: 'Students compare Wi-Fi security options (open, WEP, WPA2, WPA3, personal vs. enterprise), harden a router, and learn managerial controls for networks: acceptable use policies, change management, training, onboarding and offboarding.',
    objectives: ['Rank Wi-Fi security standards from weakest to strongest.', 'List steps to harden a router.', 'Explain the difference between personal and enterprise Wi-Fi.', 'Identify managerial controls and apply an acceptable use policy.', 'Describe the steps of change management.'],
    skills: [['Mitigate risk', 'choose secure wireless settings and policies'], ['Analyze risk', 'find weak settings and policy violations'], ['Detect attacks', 'spot behavior that breaks a policy']],
    csta: ['3A-NI-05', '3A-NI-06', '3A-IC-24'], cte: ['A5.2', 'A5.3', '2.6'],
    wida: ['rank options and explain the order with because statements', 'read a short policy and restate each rule in their own words', 'argue for or against a network change using evidence'],
    warmup: { title: 'Find the weak Wi-Fi', scene: { paper: 'Networks near you:\n📶 CoffeeShop (open, no lock)\n📶 Smith_Home (WEP)\n📶 Lincoln-Staff (WPA3-Enterprise)\n📶 NETGEAR-24 (WPA2, password: password)' },
      prompt: 'Which network would you trust the least? Which the most?', reveal: 'Open and WEP are not safe; WPA2 with "password" is easy to guess. WPA3-Enterprise is the strongest: encryption plus a personal login.' },
    teach: [
      { kicker: 'Mitigate risk', title: 'Wi-Fi security levels', cards: [['Open', 'No encryption, anyone can listen'], ['WEP', 'Broken, can be cracked in minutes'], ['WPA2', 'OK with a strong passphrase'], ['WPA3', 'Current best standard']], note: 'Enterprise mode: every user has their own login (often their school account).' },
      { kicker: 'Mitigate risk', title: 'Harden the router', cards: [['Default password', 'Change it on day one'], ['Firmware', 'Keep it updated'], ['WPS + remote admin', 'Turn them off'], ['Guest network', 'Keep visitors separate']], note: 'Ask: what default passwords have students seen on home devices?' },
      { kicker: 'Managerial controls', title: 'Rules for people', cards: [['AUP', 'What users may and may not do'], ['Change management', 'Request, approve, test, do, document'], ['Training', 'Teach people to spot threats'], ['Offboarding', 'Remove access the day someone leaves']], note: 'Have students read part of the real school AUP if you have one.' }
    ],
    guided: { title: 'Managerial or technical?', items: [['A rule that all changes need approval', 'Managerial'], ['WPA3 on every access point', 'Technical'], ['Yearly phishing training', 'Managerial'], ['A guest Wi-Fi network', 'Technical']] },
    misconceptions: ['"A hidden network name (SSID) is secure." Hidden names are easy to find with free tools; encryption is what matters.', '"WPA2 and WPA3 are the same." WPA3 protects better against password guessing and is the current standard.', '"Policies are just paperwork." Many breaches happen because a policy was missing or ignored.'],
    career: 'Network administrators configure Wi-Fi and routers, while security policy and compliance specialists write AUPs and run change management boards.',
    exit: { scene: { paper: 'A small business uses WPA2 with the password "business1". Everyone, including visitors, uses the same network. The router admin password is still "admin".' }, qs: ['Name two weaknesses.', 'Recommend two fixes.'], a: 'Weak shared password, no guest network, default admin password · WPA3 with a long passphrase (or Enterprise), a separate guest network, change the admin password, update firmware.' },
    classwork: {
      A: { title: 'Rate the settings', skill: 'Analyze risk', instr: 'Write Safe or Unsafe, and explain why in a few words.', cols: ['Setting', 'Safe or Unsafe?', 'Why'],
        rows: [['WEP encryption', 'Unsafe', 'Broken, can be cracked quickly'], ['WPA3 with a 20-character passphrase', 'Safe', 'Strong encryption and a hard-to-guess password'], ['Router admin login: admin / admin', 'Unsafe', 'Default passwords are public'], ['Visitors use a separate guest network', 'Safe', 'Keeps visitors away from internal devices'], ['WPS left turned on', 'Unsafe', 'Short PIN can be brute-forced']] },
      B: { title: 'Policy check', skill: 'Analyze risk · Mitigate risk', scene: { paper: 'Acceptable Use Policy (excerpt)\n1. Use only your own account.\n2. Do not connect personal routers or hotspots.\n3. Do not scan or test any network.\n4. Report suspicious activity to IT.\n\nThis week:\n· Rosa told her friend her password.\n· Eli plugged his own Wi-Fi router into the library wall jack.\n· Nia reported a fake login page to IT.\n· Omar ran a network scanner on the school Wi-Fi.' },
        qs: [['Which students broke the policy? Name the rule each broke.', 3, 'Rosa (rule 1, shared her password), Eli (rule 2, personal router), Omar (rule 3, scanning). Nia followed rule 4.'], ['Why might a personal router on the school network be dangerous?', 2, 'It can create an unsecured way into the network (a rogue access point) that IT does not control or monitor.']] },
      C: { title: 'Change management', skill: 'Mitigate risk', instr: 'Answer each question about this change: "Block all video game websites on the school network starting Monday."',
        items: [['Who should approve this change?', 'The IT manager or change board, and school leaders, since it affects everyone.'], ['How could you test it first?', 'Try it on one lab or a test network and check that school sites still work.'], ['What should be documented?', 'What was changed, when, who approved it, and how to undo it.']] },
      D: [
        { q: 'Which Wi-Fi security standard is the strongest?', a: ['WPA3', 'WPA2', 'WEP', 'Open'], c: 0 },
        { q: 'An acceptable use policy is an example of a…', a: ['Managerial control', 'Technical control', 'Physical control', 'Network attack'], c: 0 },
        { q: 'What does enterprise Wi-Fi give each user?', a: ['Their own login', 'A faster connection', 'No encryption', 'A free router'], c: 0 },
        { q: 'Removing access the day an employee leaves is part of…', a: ['Offboarding', 'Onboarding', 'Port scanning', 'DNS'], c: 0 }
      ],
      reflect: ['Why are policies and training needed even when a network has strong technical controls?', 'People can still share passwords, plug in rogue devices or make unapproved changes. Rules and training guide what people do.'],
      E: { pics: [['📶 The strongest Wi-Fi security is…', ['WPA3', 'open Wi-Fi', 'WEP'], 0], ['📜 Rules for using the network are a…', ['policy', 'packet', 'port'], 0]],
        bank: ['passphrase', 'default', 'policy', 'guest'], frames: [['Change the ___ password on a new router.', 'default'], ['Visitors use the ___ network.', 'guest'], ['A long ___ is hard to guess.', 'passphrase'], ['The ___ says do not share passwords.', 'policy']] }
    }
  }
});

CY.lesson({
  id: '3.3', title: 'Network Segmentation', tagline: 'Zones, VLANs, subnets and DMZs that slow attackers down',
  goal: 'Design a segmented network that keeps important systems apart, and explain how segmentation limits lateral movement.',
  learn: [
    { h: 'Why split a network?', html: `<p>A <b>flat network</b> lets every device talk to every other device. If an attacker breaks into one laptop, they can reach the servers, the cameras and everything else. Moving from one hacked device to the next is called <b>lateral movement</b>.</p>
      <p><b>Segmentation</b> divides the network into separate <b>zones</b>, with rules about which zones can talk to each other. It is like a ship with watertight compartments: one leak does not sink the whole ship.</p>` },
    { h: 'Tools for segmentation', html: `<ul><li><b>Subnet:</b> a range of IP addresses for one zone (for example, 10.0.10.x for students and 10.0.20.x for staff).</li><li><b>VLAN</b> (virtual LAN): a switch setting that groups devices into separate networks even if they share the same switch or building.</li><li><b>DMZ</b> (demilitarized zone): a buffer zone for servers the public must reach, like a website, kept apart from the internal network.</li><li><b>Air gap:</b> a network with no connection to other networks at all, for the most critical systems.</li></ul>`,
      tip: 'Segmentation puts up walls. Firewall rules (next lesson) are the doors in those walls.' },
    { h: 'Designing zones', html: `<p>Group devices by <b>trust</b> and <b>need</b>. A school might use these zones:</p>`,
      scene: { table: [['Zone', 'Who / what', 'Can reach'], ['Guest Wi-Fi', 'Visitors\' phones', 'Internet only'], ['Students', 'Student laptops', 'Internet, learning apps'], ['Staff', 'Teacher laptops', 'Internet, gradebook, printers'], ['IoT', 'Cameras, smart TVs, HVAC', 'Only their own controller'], ['Servers', 'Gradebook, file server', 'Only what each server needs'], ['DMZ', 'Public website', 'Internet; nothing inside']] },
      tip: 'Smart devices (IoT) are often weak and hard to update, so they get their own zone.' }
  ],
  vocab: [['segmentation', 'dividing a network into separate zones', 'segmentación'], ['zone', 'a group of devices with the same trust level', 'zona'],
    ['VLAN', 'a virtual network created on a switch', 'VLAN (red local virtual)'], ['subnet', 'a range of IP addresses for one part of a network', 'subred'],
    ['DMZ', 'a buffer zone for public servers', 'zona desmilitarizada (DMZ)'], ['lateral movement', 'an attacker moving from one device to others', 'movimiento lateral'],
    ['air gap', 'a network with no connection to other networks', 'aislamiento físico (air gap)']],
  frames: ['This device belongs in the ___ zone because ___.', 'Segmentation stops the attacker from ___.', 'The ___ zone should not reach the ___ zone.'],
  recap: 'Segmentation splits a network into zones (subnets, VLANs, a DMZ) so one hacked device cannot reach everything. Group devices by trust and need.',
  challenges: [
    { t: 'mc', q: 'An attacker hacks one student laptop. On a flat network, what can they most likely do next?', a: ['Reach other devices, including servers', 'Nothing, the laptop is cut off', 'Only use the internet', 'Only print documents'], c: 0,
      why: 'On a flat network every device can talk to every other device, so the attacker can move laterally.' },
    { t: 'sort', q: 'Which zone should each device go in?', bins: ['Guest', 'IoT', 'Servers', 'DMZ'],
      items: [['A visitor\'s phone', 0], ['A security camera', 1], ['The gradebook database', 2], ['The school\'s public website', 3], ['A smart thermostat', 1], ['The file server with student records', 2]],
      why: 'Visitors go on guest, smart devices on IoT, internal data on servers, and public-facing servers in the DMZ.' },
    { t: 'type', q: 'An attacker moving from one hacked device to other devices on the network is called ___ movement. Type the missing word.', ans: ['lateral'], ph: 'one word',
      hint: 'It means sideways.', why: 'Lateral movement is sideways spread inside a network. Segmentation makes it harder.' },
    { t: 'mc', q: 'A company runs a public website but does not want internet users anywhere near its internal files. Where should the web server go?', a: ['In a DMZ', 'On the staff network', 'On the same VLAN as the file server', 'On guest Wi-Fi'], c: 0,
      why: 'A DMZ holds servers the public must reach, separated from the internal network.' },
    { t: 'mc', q: 'Two classrooms share one network switch, but the teacher computers and student computers must be on separate networks. What tool fits best?', a: ['VLANs', 'A longer cable', 'A DMZ', 'A stronger Wi-Fi password'], c: 0,
      why: 'VLANs create separate virtual networks on the same physical switch.' },
    { t: 'spot', title: 'Network plan review', q: 'Tap each line in this network plan that is a segmentation mistake.',
      lines: ['Guest Wi-Fi: internet access only.', 'Security cameras: on the same network as the gradebook server.', 'Staff laptops: can reach printers and the gradebook.', 'Public website: on the internal server network.', 'Student laptops: internet and learning apps.', 'Smart TVs in classrooms: can reach staff laptops.'],
      c: [1, 3, 5], hint: 'Look for weak or public devices that can reach important internal systems.',
      why: 'Cameras and smart TVs (IoT) should be isolated, and a public website belongs in a DMZ, not with internal servers.' },
    { t: 'multi', q: 'What are benefits of segmentation? Choose all that apply.', a: ['It limits lateral movement', 'It keeps weak IoT devices away from sensitive data', 'It makes it easier to watch traffic between zones', 'It removes the need for passwords', 'It stops all phishing emails'],
      c: [0, 1, 2], why: 'Segmentation contains attacks and creates checkpoints between zones. It does not replace passwords or stop phishing.' },
    { t: 'mc', q: 'A power plant\'s control system has no connection to the internet or the office network at all. What is this called?', a: ['An air gap', 'A DMZ', 'A guest network', 'A VLAN'], c: 0,
      why: 'An air-gapped network is physically separate. Data can only move by hand, for example on a USB drive, which must also be controlled.' },
    { t: 'order', q: 'Put the steps of segmenting a school network in order.', items: ['List every device and what it needs to reach', 'Group devices into zones by trust and need', 'Create a VLAN or subnet for each zone', 'Write firewall rules for traffic between zones', 'Test and monitor the traffic between zones'],
      why: 'Know your devices, plan the zones, build them, control traffic between them, then check that it works.' },
    { t: 'sort', q: 'Should this connection be allowed?', bins: ['Allow', 'Block'],
      items: [['Guest Wi-Fi → internet', 0], ['Guest Wi-Fi → gradebook server', 1], ['Staff laptop → gradebook server', 0], ['Smart TV → staff laptops', 1], ['Internet → public website in DMZ', 0], ['Public website in DMZ → student records server', 1]],
      why: 'Allow only what each zone needs. Untrusted zones (guest, IoT, DMZ) should not reach sensitive internal systems.' },
    { t: 'mc', q: 'Hackers once broke into a big store\'s payment system through a heating company\'s login. Which control would most directly have limited the damage?', a: ['Separating the vendor\'s access from the payment network', 'A brighter parking lot', 'A longer Wi-Fi name', 'More printers'], c: 0,
      why: 'If the vendor zone could not reach the payment zone, the attackers could not move laterally to the payment systems.' },
    { t: 'mc', q: 'AP-style: Which best describes the purpose of network segmentation?', a: ['To limit how far an attacker can move after getting into one part of the network', 'To make the network faster for gaming', 'To encrypt every email', 'To replace firewalls'], c: 0,
      why: 'Segmentation contains an attack inside one zone. Firewalls are still needed to control traffic between zones.' }
  ],
  teacher: {
    overview: 'Students learn why flat networks are risky, then use subnets, VLANs, DMZs and air gaps to design a segmented school network. They decide which zones may talk to each other and explain how segmentation limits lateral movement.',
    objectives: ['Explain lateral movement and why flat networks are risky.', 'Describe subnets, VLANs, DMZs and air gaps.', 'Place devices into zones based on trust and need.', 'Decide which connections between zones should be allowed.'],
    skills: [['Mitigate risk', 'design zones and choose what may connect'], ['Analyze risk', 'find segmentation mistakes in a plan'], ['Detect attacks', 'explain how an attacker would move through a flat network']],
    csta: ['3A-NI-04', '3A-NI-06', '3A-NI-07'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['classify devices into zones and explain with because', 'describe a network design to a partner using location words (inside, between, apart)', 'evaluate a plan and recommend changes'],
    warmup: { title: 'The ship', scene: { paper: 'Ship A is one big open room inside.\nShip B is split into 10 sealed rooms.\nBoth ships hit a rock and get one hole.' },
      prompt: 'Which ship is more likely to sink? Why?', reveal: 'Ship A floods completely. Ship B floods one room. Networks work the same way: segmentation keeps one hacked device from sinking the whole network.' },
    teach: [
      { kicker: 'Why it matters', title: 'Flat vs. segmented', cards: [['Flat network', 'Every device reaches every device'], ['Lateral movement', 'Attacker hops device to device'], ['Segmented', 'Zones with walls between them']], note: 'Draw both networks on the board and trace an attacker\'s path through each.' },
      { kicker: 'Mitigate risk', title: 'Segmentation tools', cards: [['Subnet', 'An IP range per zone'], ['VLAN', 'Separate networks on one switch'], ['DMZ', 'Buffer for public servers'], ['Air gap', 'No connection at all']], note: 'Walls (segments) + doors (firewall rules) work together.' },
      { kicker: 'Design', title: 'Zones by trust and need', cards: [['Guest', 'Internet only'], ['IoT', 'Isolated, weak devices'], ['Staff / students', 'Only the apps they need'], ['Servers + DMZ', 'Tightly controlled']], note: 'Students build the school network zone table in the classwork.' }
    ],
    guided: { title: 'Which zone?', items: [['A visitor\'s tablet', 'Guest'], ['A smart projector', 'IoT'], ['The payroll database', 'Servers'], ['The school\'s public web page', 'DMZ']] },
    misconceptions: ['"Segmentation means buying more equipment." VLANs are often a setting on switches you already have.', '"Inside the network is safe." Attackers who get in move laterally; zones limit them.', '"A DMZ is fully trusted." A DMZ is less trusted than the internal network, because the public can reach it.'],
    career: 'Network architects design segmented networks, and penetration testers check whether an attacker could move from one zone to another.',
    exit: { scene: { paper: 'A hospital puts patient monitors, visitor Wi-Fi and the patient records server all on one network.' }, qs: ['What is the main risk?', 'How would you segment it?'], a: 'A hacked visitor device or monitor could reach patient records (lateral movement) · separate zones: guest Wi-Fi (internet only), medical devices (isolated), records server (staff only), with firewall rules between.' },
    classwork: {
      A: { title: 'Zone the devices', skill: 'Mitigate risk', instr: 'Write the best zone for each device and what it should be able to reach.', cols: ['Device', 'Zone', 'Can reach'],
        rows: [['Visitor\'s phone', 'Guest', 'Internet only'], ['Hallway security camera', 'IoT', 'Its camera recorder only'], ['Teacher laptop', 'Staff', 'Internet, gradebook, printers'], ['Gradebook database', 'Servers', 'Only the gradebook app / staff'], ['Public school website', 'DMZ', 'Internet; nothing internal']] },
      B: { title: 'Trace the attacker', skill: 'Analyze risk · Detect attacks', scene: { paper: 'Flat network at Westside Middle:\n· 600 student laptops, 60 staff laptops\n· 40 smart TVs, 25 cameras\n· gradebook + file server\n· guest Wi-Fi\nAll on ONE network: 10.0.0.x\n\nAn attacker hacks one smart TV with a default password.' },
        qs: [['Describe what the attacker could reach next and why.', 3, 'Everything: staff laptops, the gradebook and file servers, cameras, because on a flat network every device can reach every other device (lateral movement).'], ['Design at least four zones for Westside, and say what each can reach.', 4, 'Example: Guest (internet only), Students (internet + apps), Staff (internet, gradebook, printers), IoT (TVs/cameras, isolated), Servers (only from Staff/apps).']] },
      C: { title: 'Allow or block?', skill: 'Mitigate risk', instr: 'Write Allow or Block, and give a reason.',
        items: [['Guest Wi-Fi → file server', 'Block: visitors never need internal files.'], ['Staff → gradebook server', 'Allow: teachers need to enter grades.'], ['Smart TV → teacher laptops', 'Block: IoT devices are weak and should be isolated.']] },
      D: [
        { q: 'Moving from one hacked device to other devices is called…', a: ['Lateral movement', 'Port scanning', 'Phishing', 'Encryption'], c: 0 },
        { q: 'Where should a public web server go?', a: ['DMZ', 'Staff network', 'Server zone with student records', 'Guest Wi-Fi'], c: 0 },
        { q: 'Which creates separate networks on the same physical switch?', a: ['VLAN', 'WPA3', 'DNS', 'SSH'], c: 0 },
        { q: 'Why are IoT devices often put in their own zone?', a: ['They are often weak and hard to update', 'They are faster', 'They have no IP addresses', 'They cannot use Wi-Fi'], c: 0 }
      ],
      reflect: ['If an attacker gets into a segmented network, why is the damage smaller?', 'The attacker is stuck inside one zone and cannot easily reach the important systems in other zones.'],
      E: { pics: [['🧱 Splitting a network into parts is…', ['segmentation', 'phishing', 'flooding'], 0], ['🌐 The public website goes in the…', ['DMZ', 'staff zone', 'trash'], 0]],
        bank: ['zone', 'guest', 'wall', 'separate'], frames: [['Visitors use the ___ network.', 'guest'], ['Each ___ has its own devices.', 'zone'], ['Keep cameras ___ from servers.', 'separate'], ['Segmentation builds a ___ between zones.', 'wall']] }
    }
  }
});

CY.lesson({
  id: '3.4', title: 'Firewalls', tagline: 'Rules, ports, first match and implicit deny',
  goal: 'Read and write firewall rules, predict what happens to a packet, and fix rule lists that are too open or in the wrong order.',
  learn: [
    { h: 'What a firewall does', html: `<p>A <b>firewall</b> checks network traffic and decides to <b>allow</b> or <b>deny</b> it, using a list of <b>rules</b>. Each rule looks at things like:</p>
      <ul><li><b>Source:</b> where the traffic comes from (an IP address or zone).</li><li><b>Destination:</b> where it is going.</li><li><b>Port and protocol:</b> which service (TCP 443 = HTTPS, TCP 22 = SSH, UDP 53 = DNS).</li><li><b>Action:</b> allow or deny.</li></ul>` },
    { h: 'How rules are checked', html: `<p>Most firewalls check rules <b>from top to bottom</b> and use the <b>first rule that matches</b>. Then they stop. So <b>order matters</b>: a broad "allow" near the top can make the rules below it useless.</p>
      <p>The last rule is usually <b>deny all</b> (also called <b>implicit deny</b>): anything not allowed is blocked.</p>`,
      scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Any', 'Web server', '443', 'Allow'], ['2', 'IT admins', 'Web server', '22', 'Allow'], ['3', 'Any', 'Any', 'Any', 'Deny']] },
      tip: 'Walk a packet down the list. Stop at the first rule where source, destination and port all match.' },
    { h: 'Good firewall practice', html: `<ul><li><b>Least privilege:</b> open only the ports a service truly needs, only for the sources that need them.</li><li>Put <b>specific rules above general ones</b>.</li><li>End with <b>deny all</b>.</li><li><b>Stateful</b> firewalls remember connections, so replies to allowed traffic come back in automatically.</li><li>Firewalls can sit at the network edge, between zones, or on each device (<b>host-based firewall</b>).</li></ul>` }
  ],
  vocab: [['firewall', 'a system that allows or blocks traffic using rules', 'cortafuegos (firewall)'], ['rule', 'a condition and an action: allow or deny', 'regla'],
    ['source', 'where traffic comes from', 'origen'], ['destination', 'where traffic is going', 'destino'], ['implicit deny', 'blocking anything not allowed by a rule', 'denegación implícita'],
    ['first match', 'the firewall uses the first rule that fits', 'primera coincidencia'], ['stateful firewall', 'a firewall that remembers connections', 'firewall con estado']],
  frames: ['The packet matches rule ___ because ___.', 'This rule is too open because ___.', 'I would move rule ___ above rule ___ because ___.'],
  recap: 'Firewalls check rules top to bottom; the first match wins. Open only what is needed, put specific rules first, and end with deny all.',
  challenges: [
    { t: 'mc', scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Any', 'Web server', '443', 'Allow'], ['2', 'Any', 'Any', 'Any', 'Deny']] },
      q: 'A packet from the internet goes to the web server on port 22. What happens?', a: ['Denied by rule 2', 'Allowed by rule 1', 'Allowed because no rule matches', 'Sent to a person to decide'], c: 0,
      why: 'Rule 1 only matches port 443, so the packet falls through to rule 2, deny all.' },
    { t: 'mc', scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Any', 'Any', 'Any', 'Allow'], ['2', 'Any', 'File server', '445', 'Deny']] },
      q: 'What is wrong with this rule list?', a: ['Rule 1 allows everything, so rule 2 never runs', 'Rule 2 should allow instead', 'There are too few ports', 'Nothing is wrong'], c: 0,
      why: 'First match wins. "Allow any" at the top matches every packet, so the deny rule below it is never reached.' },
    { t: 'sort', q: 'Allowed or denied by these rules? Rules: 1) Allow Any → Web server port 443. 2) Allow Staff → File server port 445. 3) Deny all.', bins: ['Allowed', 'Denied'],
      items: [['Internet → Web server port 443', 0], ['Internet → File server port 445', 1], ['Staff → File server port 445', 0], ['Staff → Web server port 22', 1], ['Guest → Web server port 443', 0], ['Guest → File server port 445', 1]],
      why: 'Check each packet top to bottom. Only exact matches of rules 1 or 2 are allowed; everything else hits deny all.' },
    { t: 'order', q: 'Put the steps a firewall takes to check a packet in order.', items: ['A packet arrives at the firewall', 'Compare it with rule 1', 'If it does not match, compare it with the next rule', 'At the first rule that matches, allow or deny it and stop', 'If no rule matched, deny it (implicit deny)'],
      why: 'Top to bottom, first match wins, and anything left over is denied.' },
    { t: 'type', q: 'The rule at the end of a list that blocks anything not allowed is called implicit ___. Type the missing word.', ans: ['deny'], ph: 'one word',
      hint: 'It is the opposite of allow.', why: 'Implicit deny means "if I did not allow it, block it."' },
    { t: 'mc', q: 'A school web server only needs to serve HTTPS pages. Which inbound ports should be open from the internet?', a: ['Only 443', '22, 80 and 443', 'All ports', '21 and 23'], c: 0,
      why: 'Least privilege: open only what is needed. (Some sites also open 80 just to redirect to 443.)' },
    { t: 'spot', title: 'Firewall rule review', mono: true, q: 'Tap each rule that is too open or risky.',
      lines: ['1  Allow  Any        -> Web server    443', '2  Allow  Any        -> Web server    22', '3  Allow  IT admins  -> File server   22', '4  Allow  Any        -> Any           3389', '5  Allow  Staff      -> Printer       9100', '6  Deny   Any        -> Any           Any'],
      c: [1, 3], hint: 'Which rules let anyone on the internet reach remote-login services?',
      why: 'Rule 2 opens SSH (22) to the whole internet, and rule 4 opens Remote Desktop (3389) to any device. Remote login should only be open to admins.' },
    { t: 'multi', q: 'Which are good firewall practices? Choose all that apply.', a: ['End the rule list with deny all', 'Put specific rules above general ones', 'Open only the ports a service needs', 'Put "allow any any" at the top to avoid problems', 'Never review old rules'],
      c: [0, 1, 2], why: 'Least privilege, specific-first order and implicit deny are the basics. Old rules should be reviewed and removed.' },
    { t: 'mc', q: 'A student opens a website. The firewall allows the outgoing request, and the reply comes back in without a special rule. What kind of firewall is this?', a: ['Stateful', 'Air-gapped', 'Physical', 'Broken'], c: 0,
      why: 'A stateful firewall remembers the outgoing connection and allows the reply to that connection.' },
    { t: 'mc', q: 'Which firewall runs on one laptop and protects only that laptop?', a: ['Host-based firewall', 'Network firewall', 'DMZ', 'VLAN'], c: 0,
      why: 'A host-based firewall (like the one built into Windows or macOS) protects the device it runs on.' },
    { t: 'sort', q: 'Match each port to its service.', bins: ['SSH', 'HTTPS', 'Remote Desktop'],
      items: [['Port 22', 0], ['Port 443', 1], ['Port 3389', 2]],
      why: 'SSH = 22, HTTPS = 443, Remote Desktop (RDP) = 3389.' },
    { t: 'mc', scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Guest Wi-Fi', 'Internal', 'Any', 'Deny'], ['2', 'Guest Wi-Fi', 'Internet', '443', 'Allow'], ['3', 'Any', 'Any', 'Any', 'Deny']] },
      q: 'AP-style: A guest device tries to reach an internet website on port 80. What happens, and why?', a: ['Denied by rule 3, because only port 443 is allowed', 'Allowed by rule 2', 'Denied by rule 1', 'Allowed because it is going to the internet'], c: 0,
      why: 'Rule 1 does not match (not internal), rule 2 does not match (port 80, not 443), so rule 3 denies it.' }
  ],
  teacher: {
    overview: 'Students read firewall rule tables, walk packets through them top to bottom using first-match and implicit deny, find rules that are too open, and reorder rules so specific ones come before general ones. They also compare stateful, network and host-based firewalls.',
    objectives: ['Explain the parts of a firewall rule (source, destination, port, action).', 'Predict the result for a packet using first-match and implicit deny.', 'Identify rules that are too open or in the wrong order.', 'Write a short rule list using least privilege.'],
    skills: [['Mitigate risk', 'write and order firewall rules'], ['Analyze risk', 'find rules that are too open'], ['Detect attacks', 'see which traffic a rule would block']],
    csta: ['3A-NI-04', '3A-NI-06', '3A-NI-07'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['explain the steps of checking a packet using sequence words', 'use if/then sentences to describe what a rule does', 'justify a change to a rule list with evidence'],
    warmup: { title: 'The bouncer', scene: { paper: 'A bouncer at a concert has a list:\n1. Band members: let in.\n2. People with a ticket: let in.\n3. Everyone else: no entry.\n\nA fan without a ticket says "But I love this band!"' },
      prompt: 'What does the bouncer do? What if rule 1 said "Everyone: let in"?', reveal: 'No ticket = rule 3, no entry. If rule 1 let everyone in, rules 2 and 3 would never matter. A firewall works the same way: top to bottom, first match wins.' },
    teach: [
      { kicker: 'How it works', title: 'Parts of a rule', cards: [['Source', 'Who is sending'], ['Destination', 'Where it is going'], ['Port', 'Which service'], ['Action', 'Allow or deny']], note: 'Common ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP.' },
      { kicker: 'Analyze', title: 'First match wins', cards: [['Top to bottom', 'Check rule 1, then 2, then 3...'], ['Stop', 'At the first rule that fully matches'], ['Implicit deny', 'Nothing matched? Blocked.']], note: 'Practice: walk three packets down the table on the slide as a class.' },
      { kicker: 'Mitigate risk', title: 'Good rule lists', cards: [['Least privilege', 'Only needed ports, only needed sources'], ['Specific first', 'Narrow rules above broad ones'], ['Review', 'Remove old rules nobody needs'], ['Types', 'Network, host-based, stateful']], note: 'The AP exam often gives a rule table and asks what happens to a packet or which rule to change.' }
    ],
    guided: { title: 'Walk the packet', items: [['Rules: 1) Allow Any→Web 443  2) Deny all. Packet: Internet→Web 443', 'Allowed by rule 1'], ['Same rules. Packet: Internet→Web 22', 'Denied by rule 2'], ['Rules: 1) Allow Any→Any  2) Deny Any→Server 22. Packet: Internet→Server 22', 'Allowed by rule 1 (rule 2 never reached)'], ['Which rule should come first: Allow IT→22 or Deny Any→22?', 'Allow IT→22 (specific first)']] },
    misconceptions: ['"The firewall checks all rules and picks the best one." Most use the first match, so order matters.', '"No rule matched, so it is allowed." With implicit deny, no match means blocked.', '"A firewall stops every attack." Firewalls do not stop phishing or attacks through allowed ports; they are one layer.'],
    career: 'Firewall engineers and network security administrators write and review rule sets, and auditors check them for rules that are too open.',
    exit: { scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Any', 'Server', '443', 'Allow'], ['2', 'Any', 'Server', '22', 'Allow'], ['3', 'Any', 'Any', 'Any', 'Deny']] }, qs: ['What happens to Internet → Server port 3389?', 'Which rule is too open, and how would you fix it?'], a: 'Denied by rule 3 · rule 2 opens SSH to everyone; change the source to IT admins only.' },
    classwork: {
      A: { title: 'Walk the packets', skill: 'Analyze risk', instr: 'Rules: 1) Allow Any → Web server 443. 2) Allow Staff → File server 445. 3) Allow IT → Any 22. 4) Deny all. Write Allowed or Denied, and the rule number.', cols: ['Packet', 'Allowed or Denied?', 'Rule #'],
        rows: [['Internet → Web server 443', 'Allowed', '1'], ['Internet → File server 445', 'Denied', '4'], ['Staff → File server 445', 'Allowed', '2'], ['IT → File server 22', 'Allowed', '3'], ['Staff → Web server 22', 'Denied', '4']] },
      B: { title: 'Fix the rule list', skill: 'Mitigate risk · Analyze risk', scene: { table: [['#', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Any', 'Any', 'Any', 'Allow'], ['2', 'Any', 'Web server', '443', 'Allow'], ['3', 'Any', 'File server', '3389', 'Allow'], ['4', 'Guest', 'File server', 'Any', 'Deny']] },
        qs: [['Find three problems with this rule list.', 3, 'Rule 1 allows everything, so no other rule matters; rule 3 opens Remote Desktop on the file server to anyone; rule 4 can never run; there is no deny all at the end.'], ['Rewrite the rule list so the website is public, only IT can use Remote Desktop on the file server, and everything else is blocked.', 4, '1) Allow Any → Web server 443. 2) Allow IT → File server 3389. 3) Deny all.']] },
      C: { title: 'Write a rule', skill: 'Mitigate risk', instr: 'Write one firewall rule (source, destination, port, action) for each need.',
        items: [['Everyone on the internet must reach the school website securely.', 'Allow · Any → Web server · 443'], ['Only the IT team may log in to servers with SSH.', 'Allow · IT admins → Servers · 22 (with deny for everyone else below it)'], ['Guest Wi-Fi must never reach internal servers.', 'Deny · Guest → Internal servers · Any (placed above any broader allow)']] },
      D: [
        { q: 'Most firewalls check rules…', a: ['Top to bottom, first match wins', 'Bottom to top', 'In random order', 'Only the last rule'], c: 0 },
        { q: 'If no rule matches and the list ends with deny all, the packet is…', a: ['Blocked', 'Allowed', 'Sent back to the user', 'Saved for later'], c: 0 },
        { q: 'Which port is used by Remote Desktop?', a: ['3389', '443', '53', '22'], c: 0 },
        { q: 'A firewall that remembers connections and lets replies back in is…', a: ['Stateful', 'Host-based only', 'Air-gapped', 'A DMZ'], c: 0 }
      ],
      reflect: ['Why does the order of firewall rules matter?', 'The firewall stops at the first match, so a broad rule near the top can allow (or block) traffic that later rules were meant to handle.'],
      E: { pics: [['🧱 A firewall decides to allow or…', ['deny', 'print', 'delete'], 0], ['🔢 HTTPS uses port…', ['443', '3', '1000000'], 0]],
        bank: ['rule', 'allow', 'deny', 'order'], frames: [['A firewall ___ says allow or deny.', 'rule'], ['The last rule is ___ all.', 'deny'], ['The ___ of the rules matters.', 'order'], ['We ___ port 443 for the website.', 'allow']] }
    }
  }
});

CY.lesson({
  id: '3.5', title: 'Detecting Network Attacks', tagline: 'IDS, IPS, SIEM, logs and the patterns analysts hunt for',
  goal: 'Read network logs and alerts to detect attacks, and compare IDS, IPS and SIEM tools and signature vs. anomaly detection.',
  learn: [
    { h: 'Tools that watch the network', html: `<ul><li><b>IDS</b> (intrusion detection system): watches traffic and <b>alerts</b> when it sees an attack. It does not block.</li><li><b>IPS</b> (intrusion prevention system): watches traffic and can <b>block</b> attacks as they happen.</li><li><b>SIEM</b> (security information and event management): collects logs from firewalls, servers, Wi-Fi and more in one place, connects the clues, and raises alerts.</li><li><b>Packet capture:</b> a recording of the actual packets, for deep investigation.</li></ul>`,
      tip: 'IDS = a smoke alarm (it warns you). IPS = a sprinkler (it acts).' },
    { h: 'Two ways to detect', html: `<ul><li><b>Signature-based:</b> matches traffic against patterns of <b>known</b> attacks, like a "wanted" poster. Fast and accurate for known threats, but misses brand-new ones.</li><li><b>Anomaly-based (behavior):</b> learns what <b>normal</b> looks like and alerts on anything unusual. Can catch new attacks, but creates more <b>false positives</b>.</li></ul>
      <p>A <b>false positive</b> is an alert for something harmless. A <b>false negative</b> is a real attack with no alert, which is worse.</p>` },
    { h: 'Patterns to look for', html: `<ul><li><b>Many failed logins</b> from one address: brute force or password spraying.</li><li><b>One source, many ports:</b> a port scan.</li><li><b>Huge traffic spike</b> to one server: DoS.</li><li><b>Large uploads at night</b> to an unknown address: data being stolen (<b>exfiltration</b>).</li><li><b>Regular "check-ins"</b> every few minutes to the same outside address: malware calling its controller (<b>beaconing</b>).</li></ul>`,
      scene: { log: ['02:10 10.0.20.14 -> 185.199.5.5:443  sent 2 KB', '02:15 10.0.20.14 -> 185.199.5.5:443  sent 2 KB', '02:20 10.0.20.14 -> 185.199.5.5:443  sent 2 KB', '02:25 10.0.20.14 -> 185.199.5.5:443  sent 2 KB', '03:01 10.0.20.14 -> 185.199.5.5:443  sent 4.8 GB'] },
      tip: 'Check-ins every 5 minutes, then a 4.8 GB upload at 3 a.m.: this looks like malware beaconing, then exfiltration.' }
  ],
  vocab: [['IDS', 'a tool that detects attacks and sends alerts', 'sistema de detección de intrusos'], ['IPS', 'a tool that detects and blocks attacks', 'sistema de prevención de intrusos'],
    ['SIEM', 'a system that collects and connects logs from many devices', 'SIEM (gestión de eventos de seguridad)'], ['signature', 'a known pattern of an attack', 'firma'],
    ['anomaly', 'something unusual compared to normal', 'anomalía'], ['false positive', 'an alert for something that is not an attack', 'falso positivo'],
    ['exfiltration', 'secretly sending stolen data out of a network', 'exfiltración']],
  frames: ['This log shows ___ because ___.', 'A ___ would catch this, because ___.', 'This alert is a false positive because ___.'],
  recap: 'IDS alerts, IPS blocks, SIEM connects logs. Signatures catch known attacks; anomaly detection catches unusual ones. Hunt for failed logins, scans, spikes, night uploads and beaconing.',
  challenges: [
    { t: 'mc', q: 'What is the main difference between an IDS and an IPS?', a: ['An IPS can block traffic; an IDS only alerts', 'An IDS is for Wi-Fi only', 'An IPS only reads emails', 'There is no difference'], c: 0,
      why: 'Detection systems alert. Prevention systems also take action, like dropping the bad packets.' },
    { t: 'spot', title: 'Login log', mono: true, q: 'Tap each line that is part of a brute-force attack.',
      lines: ['08:01 LOGIN OK    mrivera   from 10.0.20.31', '08:05 LOGIN FAIL  admin     from 45.33.12.9', '08:05 LOGIN FAIL  admin     from 45.33.12.9', '08:05 LOGIN FAIL  admin     from 45.33.12.9', '08:05 LOGIN FAIL  admin     from 45.33.12.9', '08:07 LOGIN FAIL  jlee      from 10.0.20.40', '08:07 LOGIN OK    jlee      from 10.0.20.40'],
      c: [1, 2, 3, 4], hint: 'One outside address, the same account, many failures in a row.',
      why: '45.33.12.9 failed four times in a minute on "admin": brute force. J. Lee mistyped once, then logged in, which is normal.' },
    { t: 'sort', q: 'Signature-based or anomaly-based detection?', bins: ['Signature-based', 'Anomaly-based'],
      items: [['Matches the exact pattern of a known worm', 0], ['Alerts because a printer suddenly sends data to another country', 1], ['Catches a brand-new attack nobody has seen before', 1], ['Uses a database of known malware patterns', 0], ['Notices a user logging in at 3 a.m. for the first time ever', 1]],
      why: 'Signatures match known patterns. Anomaly detection compares against normal behavior, so it can catch new attacks.' },
    { t: 'mc', q: 'An IDS alerts that a teacher\'s laptop is "attacking" the server. The teacher was just uploading a large video for class. What is this alert?', a: ['A false positive', 'A false negative', 'A true positive', 'A DDoS'], c: 0,
      why: 'The alert fired, but nothing bad happened. That is a false positive.' },
    { t: 'mc', q: 'Which is more dangerous for defenders: a false positive or a false negative?', a: ['A false negative, because a real attack goes unnoticed', 'A false positive, because it wastes paper', 'They are the same', 'Neither matters'], c: 0,
      why: 'False positives waste time, but false negatives mean a real attack is happening with no alert.' },
    { t: 'sort', q: 'Match each log pattern to the attack it suggests.', bins: ['Port scan', 'Brute force', 'Exfiltration', 'DoS'],
      items: [['One address tries ports 1 to 1000 in 20 seconds', 0], ['500 failed logins to one account in 5 minutes', 1], ['A laptop uploads 30 GB to an unknown server at 2 a.m.', 2], ['A web server gets 2 million requests a minute, up from 500', 3]],
      why: 'Many ports = scan. Many failed logins = brute force. Huge night uploads = exfiltration. Traffic spike = DoS.' },
    { t: 'type', q: 'Secretly sending stolen data out of a network is called ___. Type the word.', ans: ['exfiltration', 'data exfiltration'], ph: 'one word',
      hint: 'It starts with "ex", like "exit".', why: 'Exfiltration is stealing data by moving it out of the network.' },
    { t: 'mc', q: 'A company has 40 firewalls, 300 servers and Wi-Fi in 10 buildings. Which tool would help analysts see all the logs in one place and connect related events?', a: ['A SIEM', 'A DMZ', 'A VLAN', 'A guest network'], c: 0,
      why: 'A SIEM collects and correlates logs from many sources, so one attack seen in several places shows up as one story.' },
    { t: 'spot', title: 'Outbound traffic log', mono: true, q: 'Tap each line that looks like malware beaconing or data theft.',
      lines: ['09:00 10.0.20.8  -> 142.250.1.1:443   web 1.2 MB', '01:00 10.0.20.22 -> 91.200.4.4:8080   sent 1 KB', '01:10 10.0.20.22 -> 91.200.4.4:8080   sent 1 KB', '01:20 10.0.20.22 -> 91.200.4.4:8080   sent 1 KB', '10:15 10.0.20.8  -> 10.0.4.2:53       dns', '02:44 10.0.20.22 -> 91.200.4.4:8080   sent 6.1 GB'],
      c: [1, 2, 3, 5], hint: 'Look for regular night check-ins to the same outside address, and a very large upload.',
      why: '10.0.20.22 checks in every 10 minutes at night (beaconing), then uploads 6.1 GB (exfiltration). The other lines are normal web and DNS traffic.' },
    { t: 'order', q: 'Put an analyst\'s steps in order after an alert fires.', items: ['Read the alert and the related logs', 'Decide if it is a real attack or a false positive', 'Contain it (for example, cut the device off the network)', 'Find and remove the cause', 'Write down what happened and how to prevent it'],
      why: 'Investigate, confirm, contain, fix, then document lessons learned.' },
    { t: 'multi', q: 'Which tools help detect network attacks? Choose all that apply.', a: ['IDS', 'SIEM', 'Packet capture', 'A guest Wi-Fi network', 'A longer router password'],
      c: [0, 1, 2], why: 'IDS, SIEM and packet captures are detective tools. Guest networks and passwords are preventive controls.' },
    { t: 'mc', q: 'AP-style: A security team wants to catch attacks that have never been seen before. Which approach is most useful?', a: ['Anomaly-based detection', 'Signature-based detection only', 'Turning off logging', 'Removing the firewall'], c: 0,
      why: 'New attacks have no signature yet, but their unusual behavior can still be noticed.' }
  ],
  teacher: {
    overview: 'Students compare IDS, IPS and SIEM tools, contrast signature-based and anomaly-based detection, explain false positives and false negatives, and read login, firewall and traffic logs to find brute force, scans, DoS, beaconing and exfiltration.',
    objectives: ['Compare IDS, IPS and SIEM.', 'Contrast signature-based and anomaly-based detection.', 'Explain false positives and false negatives.', 'Identify attack patterns in network logs.', 'Order the first steps after an alert.'],
    skills: [['Detect attacks', 'find attack patterns in logs and alerts'], ['Analyze risk', 'judge whether an alert is real'], ['Mitigate risk', 'choose the right detection tool']],
    csta: ['3A-NI-05', '3B-DA-05', '3A-NI-07'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['compare two tools using comparison words (both, but, while)', 'describe a pattern in a log using evidence', 'explain a decision about an alert to a partner'],
    warmup: { title: 'Smoke alarm or sprinkler?', scene: { paper: 'A smoke alarm beeps when it senses smoke.\nA sprinkler sprays water when it senses heat.\nSometimes the smoke alarm beeps because of burnt toast.' },
      prompt: 'Which one only warns you? Which one acts? What is the burnt toast?', reveal: 'Smoke alarm = IDS (warns), sprinkler = IPS (acts), burnt toast = a false positive.' },
    teach: [
      { kicker: 'Detect attacks', title: 'IDS, IPS, SIEM', cards: [['IDS', 'Watches and alerts'], ['IPS', 'Watches and blocks'], ['SIEM', 'Collects and connects logs from everywhere'], ['Packet capture', 'Recording for deep investigation']], note: 'SOC analysts spend most of their day in a SIEM.' },
      { kicker: 'Detect attacks', title: 'Signature vs. anomaly', cards: [['Signature', 'Known patterns, misses new attacks'], ['Anomaly', 'Unusual behavior, catches new attacks'], ['False positive', 'Alert, no attack'], ['False negative', 'Attack, no alert (worst)']], note: 'Ask: why not just use anomaly detection for everything? (Too many false positives.)' },
      { kicker: 'Analyze evidence', title: 'Patterns in logs', cards: [['Failed logins', 'Brute force / spraying'], ['Many ports', 'Port scan'], ['Traffic spike', 'DoS'], ['Night uploads + check-ins', 'Exfiltration + beaconing']], note: 'Practice on the log in the Learn page before the classwork.' }
    ],
    guided: { title: 'What does the log show?', items: [['300 failed logins to "admin" from one address', 'Brute force'], ['One address touches 500 ports in 30 seconds', 'Port scan'], ['A PC contacts the same outside server every 5 minutes all night', 'Beaconing (malware)'], ['A laptop sends 20 GB to an unknown site at 3 a.m.', 'Exfiltration']] },
    misconceptions: ['"An IDS stops attacks." An IDS only alerts; an IPS (or a person) has to act.', '"More alerts means better security." Too many false positives cause alert fatigue, and real alerts get missed.', '"If nothing alerted, nothing happened." False negatives exist; analysts also hunt for threats.'],
    career: 'SOC (security operations center) analysts watch SIEM alerts, decide which are real, and start incident response. Threat hunters search logs for attacks that never set off an alert.',
    exit: { scene: { log: ['01:00 10.0.20.9 -> 77.88.1.2:443 sent 1 KB', '01:05 10.0.20.9 -> 77.88.1.2:443 sent 1 KB', '01:10 10.0.20.9 -> 77.88.1.2:443 sent 1 KB', '01:42 10.0.20.9 -> 77.88.1.2:443 sent 9.3 GB'] }, qs: ['What two patterns do you see?', 'What should the analyst do first?'], a: 'Beaconing (check-ins every 5 minutes) and exfiltration (9.3 GB upload) · contain it: disconnect 10.0.20.9 from the network, then investigate.' },
    classwork: {
      A: { title: 'Compare the tools', skill: 'Detect attacks', instr: 'Fill in what each tool does and one example of when to use it.', cols: ['Tool', 'What it does', 'When to use it'],
        rows: [['IDS', 'Watches traffic and alerts', 'To be warned about attacks without risk of blocking good traffic'], ['IPS', 'Watches traffic and blocks attacks', 'To stop known attacks automatically at the network edge'], ['SIEM', 'Collects and connects logs from many devices', 'To see one attack across firewalls, servers and Wi-Fi'], ['Packet capture', 'Records the actual packets', 'To investigate exactly what happened'], ['Host-based firewall', 'Blocks traffic on one device', 'To protect laptops on any network']] },
      B: { title: 'Investigate the SIEM alerts', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME   SOURCE        EVENT', '07:55  10.0.20.31    login OK (mrivera)', '08:10  45.33.12.9    login FAIL (admin) x 220', '09:30  10.0.20.44    upload 3 MB to google drive', '01:00  10.0.20.22    connect 91.200.4.4:8080 (every 10 min)', '02:44  10.0.20.22    upload 6.1 GB to 91.200.4.4', '11:20  10.0.20.50    IDS: "attack" = teacher video upload to school server'] },
        qs: [['Which events are real attacks? Name each attack.', 3, '45.33.12.9: brute force (220 failed admin logins); 10.0.20.22: beaconing then exfiltration (6.1 GB to an unknown address).'], ['Which event is a false positive, and why?', 2, 'The 11:20 IDS alert: it was a teacher uploading a class video to the school server, not an attack.'], ['What should the team do about 10.0.20.22 first?', 2, 'Contain it: disconnect it from the network, then investigate and remove the malware.']] },
      C: { title: 'Signature or anomaly?', skill: 'Detect attacks', instr: 'Write which detection type would catch it, and why.',
        items: [['A well-known worm from 2017', 'Signature: its pattern is already known.'], ['A brand-new attack never seen before', 'Anomaly: there is no signature yet, but the behavior is unusual.'], ['A student account suddenly downloading every file on the server', 'Anomaly: it is far from that account\'s normal behavior.']] },
      D: [
        { q: 'Which tool can block an attack as it happens?', a: ['IPS', 'IDS', 'A log file', 'A DMZ'], c: 0 },
        { q: 'An alert fires, but nothing bad happened. This is a…', a: ['False positive', 'False negative', 'True negative', 'Botnet'], c: 0 },
        { q: 'Regular check-ins to the same outside server every few minutes suggest…', a: ['Malware beaconing', 'A firewall update', 'Normal web browsing', 'A printer jam'], c: 0 },
        { q: 'A SIEM is used to…', a: ['Collect and connect logs from many devices', 'Encrypt Wi-Fi', 'Assign IP addresses', 'Replace passwords'], c: 0 }
      ],
      reflect: ['Why do defenders need people (analysts) and not just detection tools?', 'Tools make false positives and miss new attacks. People decide which alerts are real, connect clues and respond.'],
      E: { pics: [['🚨 An IDS sends an…', ['alert', 'invoice', 'emoji'], 0], ['🛑 An IPS can…', ['block attacks', 'print logs', 'charge laptops'], 0]],
        bank: ['alert', 'log', 'block', 'normal'], frames: [['An IDS sends an ___.', 'alert'], ['An IPS can ___ bad traffic.', 'block'], ['The ___ shows who logged in.', 'log'], ['Anomaly detection learns what is ___.', 'normal']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
