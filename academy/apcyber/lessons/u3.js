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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Which port does SSH use by default?","a":["22","25","53","443"],"c":0},
    {"q":"A flood of traffic from thousands of hacked devices is called a…","a":["DDoS attack","Port scan","Evil twin","Phishing attack"],"c":0},
    {"q":"ARP spoofing lets an attacker…","a":["Pretend to be the router on a local network","Guess passwords faster","Break into a locked room","Delete DNS servers"],"c":0},
    {"q":"Which protocol sends passwords in plain text?","a":["Telnet","SSH","HTTPS","WPA3"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Which Wi-Fi security standard is the strongest?","a":["WPA3","WPA2","WEP","Open"],"c":0},
    {"q":"An acceptable use policy is an example of a…","a":["Managerial control","Technical control","Physical control","Network attack"],"c":0},
    {"q":"What does enterprise Wi-Fi give each user?","a":["Their own login","A faster connection","No encryption","A free router"],"c":0},
    {"q":"Removing access the day an employee leaves is part of…","a":["Offboarding","Onboarding","Port scanning","DNS"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Moving from one hacked device to other devices is called…","a":["Lateral movement","Port scanning","Phishing","Encryption"],"c":0},
    {"q":"Where should a public web server go?","a":["DMZ","Staff network","Server zone with student records","Guest Wi-Fi"],"c":0},
    {"q":"Which creates separate networks on the same physical switch?","a":["VLAN","WPA3","DNS","SSH"],"c":0},
    {"q":"Why are IoT devices often put in their own zone?","a":["They are often weak and hard to update","They are faster","They have no IP addresses","They cannot use Wi-Fi"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Most firewalls check rules…","a":["Top to bottom, first match wins","Bottom to top","In random order","Only the last rule"],"c":0},
    {"q":"If no rule matches and the list ends with deny all, the packet is…","a":["Blocked","Allowed","Sent back to the user","Saved for later"],"c":0},
    {"q":"Which port is used by Remote Desktop?","a":["3389","443","53","22"],"c":0},
    {"q":"A firewall that remembers connections and lets replies back in is…","a":["Stateful","Host-based only","Air-gapped","A DMZ"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/apcyber/lessons.js); only the review questions stay
    {"q":"Which tool can block an attack as it happens?","a":["IPS","IDS","A log file","A DMZ"],"c":0},
    {"q":"An alert fires, but nothing bad happened. This is a…","a":["False positive","False negative","True negative","Botnet"],"c":0},
    {"q":"Regular check-ins to the same outside server every few minutes suggest…","a":["Malware beaconing","A firewall update","Normal web browsing","A printer jam"],"c":0},
    {"q":"A SIEM is used to…","a":["Collect and connect logs from many devices","Encrypt Wi-Fi","Assign IP addresses","Replace passwords"],"c":0}
  ] } }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
