/* Hands-On Labs: the series plan and the content of every lab that is live.
   The same units, labs and questions are used in the Hands-On Lab videos on YouTube.

   HOL_UNITS  the 5 units and 16 labs (17 videos, because Lab 1 has two parts). A lab with a `slug`
              has its own page at hands-on-labs/<slug>/; a lab without one shows "Coming soon".
   HOL_LABS   full content for a live lab, keyed by slug:
     sim        which simulator to run ('router' or 'cafe') and its starting settings (`start`)
     fixes      what the student must fix. `check(s)` gets the simulator's settings and returns true when fixed.
                `why` is the one-line reason, `lesson` is the AP Cybersecurity lesson it links to.
     bonus      the Challenge part: same shape as fixes, not counted in the main score
     questions  { mc, frq } in the College Board style, the same ones shown at the end of the video
     worksheet  { goal, steps, diagram } for the one-page teacher worksheet (worksheet/?lab=<slug>)
   Set `video` to a YouTube id once the lab's video is public.

   Nothing here is sent anywhere. Progress is kept only in the student's own browser (localStorage). */
(function () {
  const LESSONS = {
    '1.3': ['1-3-best-practices-for-public-networks', 'Best Practices for Public Networks'],
    '3.1': ['3-1-network-vulnerabilities-and-attacks', 'Network Vulnerabilities and Attacks'],
    '3.2': ['3-2-protecting-networks-managerial-controls-and-wireless-security', 'Protecting Networks: Managerial Controls and Wireless Security'],
    '3.3': ['3-3-protecting-networks-segmentation', 'Protecting Networks: Segmentation'],
    '3.4': ['3-4-protecting-networks-firewalls', 'Protecting Networks: Firewalls'],
    '3.5': ['3-5-detecting-network-attacks', 'Detecting Network Attacks'],
    '4.2': ['4-2-authentication', 'Authentication'],
    '4.3': ['4-3-protecting-devices', 'Protecting Devices'],
    '4.4': ['4-4-detecting-attacks-on-devices', 'Detecting Attacks on Devices'],
    '5.1': ['5-1-application-and-data-vulnerabilities-and-attacks', 'Application and Data Vulnerabilities and Attacks'],
    '5.2': ['5-2-protecting-applications-and-data-managerial-controls-and-access-controls', 'Protecting Applications and Data: Managerial Controls and Access Controls'],
    '5.6': ['5-6-detecting-attacks-on-data-and-applications', 'Detecting Attacks on Data and Applications']
  };

  const HOL_UNITS = [
    { n: 1, title: 'Your Home Network', blurb: 'Set up a home WiFi router from the box, lock it down, then take your laptop to a cafe and stay safe on public WiFi.',
      labs: [
        { num: '1', part: 1, title: 'Set Up Your Home WiFi Router', does: 'Connect, log in, admin password, firmware, WPA3', los: '3.2.A, 3.2.B, 4.3.C', slug: 'lab-1-part-1' },
        { num: '1', part: 2, title: 'Lock Down Your Home Router', does: 'Guest network, devices, WPS, UPnP, remote management, firewall, logs', los: '3.2.B, 3.3.B, 3.4.B, 3.5.E', slug: 'lab-1-part-2' },
        { num: '2', title: 'Stay Safe on Public WiFi', does: 'Spot an evil twin, HTTPS, VPN, check your connection', los: '1.3.A, 1.3.B, 1.3.C', slug: 'lab-2' }
      ] },
    { n: 2, title: 'Build a Bigger Network', blurb: 'Grow from one home router to a school network with a switch, access points, DHCP and VLANs.',
      labs: [
        { num: '3', title: 'WiFi for a 200-Person School', does: 'Router, switch, access points, DHCP pool that runs out', los: '3.2.A, 3.2.B, 3.3.A, 3.3.B' , slug: 'lab-3' },
        { num: '4', title: 'Split the Network with VLANs', does: 'Staff, student and guest segments, subnets', los: '3.3.A, 3.3.B' , slug: 'lab-4' },
        { num: '5', title: 'Secure the Router and Switch', does: 'SSH instead of Telnet, port security, MAC filtering, config audit', los: '3.2.A' , slug: 'lab-5' }
      ] },
    { n: 3, title: 'Firewalls', blurb: 'Read and write firewall rules, decide where the firewall goes, and turn on the firewall on your own device.',
      labs: [
        { num: '6', title: 'Read and Write Firewall Rules', does: 'Rule list, allow and deny, order of rules', los: '3.4.B, 3.4.D' , slug: 'lab-6' },
        { num: '7', title: 'Where the Firewall Goes', does: 'Firewall types, screened subnet (DMZ) for a web server', los: '3.4.A, 3.4.C' , slug: 'lab-7' },
        { num: '8', title: "Turn On Your Device's Firewall", does: 'Host firewall on Windows and Linux, updates', los: '4.3.C, 4.3.D' , slug: 'lab-8' }
      ] },
    { n: 4, title: 'Watch and Detect', blurb: 'See traffic, read logs, catch a password attack and check whether a file has been changed.',
      labs: [
        { num: '9', title: 'See the Traffic', does: 'Packet capture: Telnet password in plain text vs SSH', los: '3.1.A, 3.1.B, 3.5.A', slug: 'lab-9' },
        { num: '10', title: 'Find the Attack in the Logs', does: 'Network log reading, IDS alert, choosing a detection method', los: '3.5.A to 3.5.E', slug: 'lab-10' },
        { num: '11', title: 'Catch a Password Attack', does: 'Failed-login logs, lockout settings, MFA', los: '4.2.B, 4.2.D, 4.4.D', slug: 'lab-11' },
        { num: '12', title: 'Has This File Been Changed?', does: "Check a file's hash on Windows and Linux", los: '5.6.D', slug: 'lab-12' }
      ] },
    { n: 5, title: 'Attack and Defense', safety: true, blurb: 'See an attack on a practice network, find it in the logs, then fix it. Practice equipment only.',
      labs: [
        { num: '13', title: 'Evil Twin and Rogue Access Point', does: 'See the attack in a simulator, then defend', los: '1.3.B, 3.1.A, 3.1.C', slug: 'lab-13' },
        { num: '14', title: 'Flood the Switch, Then Fix It', does: 'MAC flooding and ARP poisoning, then port security', los: '3.1.A, 3.1.B', slug: 'lab-14' },
        { num: '15', title: 'Who Can Open This File?', does: 'Linux permissions and chmod, least privilege', los: '5.2.A, 5.2.C, 5.2.D', slug: 'lab-15' },
        { num: '16', title: 'Break and Fix a Login Form', does: 'SQL injection on a practice app, find it in the log, fix it', los: '5.1.A to 5.1.C, 5.6.E', slug: 'lab-16' }
      ] }
  ];


  // Firewall helper used by the rule labs: rules are checked top to bottom, the first match decides,
  // and traffic that matches no rule is blocked (implicit deny).
  const ipNum = ip => String(ip).split('.').reduce((a, b) => a * 256 + (+b || 0), 0);
  function inNet(ip, net) {
    if (net == null || net === '' || /^any$/i.test(net)) return true;
    if (!/^\d{1,3}(\.\d{1,3}){3}(\/\d{1,2})?$/.test(String(net).trim())) return false;
    const [n, b] = String(net).trim().split('/'), bits = b == null ? 32 : +b;
    if (bits === 0) return true;
    const mask = bits >= 32 ? 0xFFFFFFFF : (0xFFFFFFFF << (32 - bits)) >>> 0;
    return ((ipNum(ip) & mask) >>> 0) === ((ipNum(n) & mask) >>> 0);
  }
  const anyish = v => v == null || v === '' || /^(any|all)$/i.test(String(v).trim());
  function matches(r, p) {
    if (r.dir && !/^any$/i.test(r.dir) && p.dir && r.dir !== p.dir) return false;
    if (!anyish(r.proto) && p.proto && String(r.proto).toUpperCase() !== String(p.proto).toUpperCase()) return false;
    if (!inNet(p.src, r.src) || !inNet(p.dst, r.dst) || !inNet(p.remote, r.remote)) return false;
    if (!anyish(r.port) && String(r.port).trim() !== String(p.port)) return false;
    return true;
  }
  const HOL_FW = {
    inNet,
    decide(rules, p) {
      for (let i = 0; i < (rules || []).length; i++) if (matches(rules[i], p)) return { i, allow: /^(permit|allow)$/i.test(rules[i].act) };
      return { i: -1, allow: false };
    }
  };

  // ---- shared helpers for the checks ----
  const SAFE_MODES = ['WPA3', 'WPA2-WPA3', 'WPA2-AES'];
  const STICKER_WIFI = 'cobalt-river-4182';
  const PERSONAL = /(\d+\s*\w*\s*(st|street|ave|avenue|rd|road|dr|drive|ln|lane|ct|court|blvd|way)\b)|family|house|home of|apt|apartment/i;
  const longPass = p => typeof p === 'string' && p.length >= 12;

  // Router settings straight out of the box. Every security setting starts wrong.
  const ROUTER_BOX = {
    loggedIn: false, url: '', addrTyped: '',
    admin: { user: 'admin', pass: 'admin' },
    fw: { ver: '1.0.2 Build 20240315', latest: '1.1.6 Build 20260918', checked: false, updated: false, auto: false },
    w24: { ssid: 'HomeNet-4F2A', mode: 'WPA-TKIP', pass: STICKER_WIFI },
    w5: { ssid: 'HomeNet-4F2A-5G', mode: 'WEP', pass: STICKER_WIFI },
    power: 'High', hide: false,
    guest: { on: false, ssid: 'Router-Guest', pass: '', local: true },
    wps: true, upnp: true, remote: true, telnet: true, ssh: false,
    spi: false, dos: false, pingWan: true,
    blocked: [], logIp: '', dhcpGuess: '', wifiChangedAfterBlock: false
  };
  // Part 2 continues from a finished Part 1.
  const ROUTER_PART2 = Object.assign(JSON.parse(JSON.stringify(ROUTER_BOX)), {
    loggedIn: true, url: '192.168.0.1',
    admin: { user: 'admin', pass: 'Quiet-Library-Lamp-27' },
    fw: { ver: '1.1.6 Build 20260918', latest: '1.1.6 Build 20260918', checked: true, updated: true, auto: true },
    w24: { ssid: 'Room-204-Study', mode: 'WPA3', pass: 'pancakes-on-a-tuesday' },
    w5: { ssid: 'Room-204-Study-5G', mode: 'WPA3', pass: 'pancakes-on-a-tuesday' }
  });

  const HOL_LABS = {
    'lab-1-part-1': {
      unit: 1, num: '1', part: 1, title: 'Set Up Your Home WiFi Router', los: '3.2.A, 3.2.B, 4.3.C', lessons: ['3.2', '4.3'],
      video: 'PVY74kX6jj8',
      lede: 'A brand-new router is on your desk. Connect it, log in to its admin page, and change the settings that matter most. This practice router runs only in your browser, so nothing you do here touches a real network.',
      breakIt: 'This router just came out of the box. Its admin login is admin / admin, printed on the sticker and on the internet. Anyone who joins the WiFi could log in and change everything, from the WiFi password to where your traffic goes. In 2016 the Mirai malware took over hundreds of thousands of cameras and routers that still used factory passwords, then used them together to knock big websites offline.',
      howTo: [
        'Read the sticker. It shows the router address and the default logins.',
        'Type the router address into the browser bar and log in. Stuck? Open the command prompt and type ipconfig.',
        'Go down the menu and fix every unsafe setting. Press Save on each page.',
        'Watch the security check. When all six are fixed, try the Challenge, then the exam questions.'
      ],
      sim: { type: 'router', start: ROUTER_BOX, startPage: 'status' },
      fixes: [
        { id: 'admin', label: 'Change the admin password', area: 'Administration',
          check: s => s.admin.pass !== 'admin' && longPass(s.admin.pass) && s.admin.pass !== s.w24.pass && s.admin.pass !== s.w5.pass,
          hint: 'Open Administration. The admin password controls the router itself. Use at least 12 characters, and make it different from the WiFi password.',
          why: 'A default login is the first thing an adversary tries. Banning default accounts is a router policy rule.', lesson: '3.2' },
        { id: 'fw', label: 'Update the firmware', area: 'Firmware',
          check: s => s.fw.updated,
          hint: 'Open Firmware and check for updates.',
          why: 'Firmware updates patch security holes that attackers already know about.', lesson: '4.3' },
        { id: 'sec24', label: 'Use WPA3 on the 2.4 GHz network', area: 'Wireless',
          check: s => SAFE_MODES.includes(s.w24.mode),
          hint: 'Open Wireless and look at the security mode for 2.4 GHz.',
          why: 'WEP and the original WPA can be cracked. WPA3 is best; WPA2/WPA3, or at least WPA2 with AES, is acceptable.', lesson: '3.2' },
        { id: 'sec5', label: 'Use WPA3 on the 5 GHz network', area: 'Wireless',
          check: s => SAFE_MODES.includes(s.w5.mode),
          hint: 'Open Wireless. There are two bands, and each one has its own security mode.',
          why: 'Each band is its own network. A weak 5 GHz network is still a way in.', lesson: '3.2' },
        { id: 'wifipass', label: 'Set a long WiFi password', area: 'Wireless',
          check: s => [s.w24, s.w5].every(w => longPass(w.pass) && w.pass !== STICKER_WIFI && w.pass !== s.admin.pass),
          hint: 'Open Wireless. The WiFi password from the sticker has been seen by anyone who held the box. Use 12 or more characters on both bands.',
          why: 'A long passphrase is much harder to guess, and the printed one is no longer secret.', lesson: '3.2' },
        { id: 'ssid', label: 'Rename the WiFi without personal details', area: 'Wireless',
          check: s => s.w24.ssid.trim() && s.w5.ssid.trim() && s.w24.ssid !== ROUTER_BOX.w24.ssid && s.w5.ssid !== ROUTER_BOX.w5.ssid && !PERSONAL.test(s.w24.ssid + ' ' + s.w5.ssid),
          hint: 'Open Wireless. The default name tells everyone which router you have. Do not use your name or address, because the whole street can see it.',
          why: 'A default network name reveals the router model, and a personal name tells strangers whose network it is.', lesson: '3.2' }
      ],
      bonus: [
        { id: 'auto', label: 'Turn on automatic firmware updates', check: s => s.fw.auto,
          why: 'Automatic updates install patches even when nobody remembers to check.', lesson: '4.3' },
        { id: 'user', label: 'Change the admin username too', check: s => s.admin.user && s.admin.user.toLowerCase() !== 'admin',
          why: 'An attacker now has to guess the username as well as the password.', lesson: '3.2' },
        { id: 'gw', label: 'Find the router address with ipconfig or ip route', check: s => !!s.usedCmd,
          why: 'The Default Gateway is your router. Only log in to a router you own or have permission to manage.', lesson: '3.2' }
      ],
      questions: {
        mc: { lo: '3.2.B',
          stim: 'Router settings page\n  Network name (SSID) ...... Garcia-Family-1427-Maple\n  Security mode ............ WPA-Personal (TKIP)\n  Firmware ................. 1.0.2 (update available)\n  Admin password ........... admin',
          q: 'Which of the following changes would best protect the family\'s network from someone parked outside who wants to read their WiFi traffic?',
          a: ['Rename the WiFi network so it does not include the family\'s address', 'Change the security mode to WPA3, or WPA2 with AES', 'Install the available firmware update', 'Change the admin password to a long passphrase'],
          c: 1,
          why: 'Reading traffic over the air is stopped by strong WiFi encryption, and the original WPA has known vulnerabilities. (A), (C) and (D) are all good fixes, but none of them stops the specific threat in the question. Exam tip: watch for choices that are true but do not fix the problem described.' },
        frq: { lo: '3.2.A, 3.2.B, 4.3.C',
          stem: 'A student sets up a new home router and changes only the WiFi password. The admin login is still the default on the sticker, and the firmware has not been updated.',
          parts: [
            { p: '(a) Identify one way an adversary could take advantage of the default admin login.',
              model: 'Anyone who joins the network can type the router address and log in with the default username and password, which are printed on the sticker and published online. The adversary could then change the WiFi password and lock the family out, turn off wireless security, or change the DNS server so the family\'s traffic is sent to fake websites.',
              rubric: ['Names the default login as something an adversary can find (sticker, online lists)', 'Names a harmful change the adversary could make once logged in'] },
            { p: '(b) Explain why updating the router\'s firmware improves its security.',
              model: 'Firmware is the software that runs the router. Updates patch vulnerabilities that have been found since the router was made. Attackers scan for routers running old firmware with known holes, so updating removes holes the attacker already knows how to use.',
              rubric: ['Says updates fix (patch) vulnerabilities', 'Connects it to attackers exploiting known holes in old versions'] },
            { p: '(c) Describe one wireless security setting the student should choose, and explain how it protects the network.',
              model: 'Choose WPA3 (or WPA2/WPA3, or at least WPA2 with AES) with a long passphrase. It encrypts the traffic sent over the air, so someone nearby who captures the radio signals cannot read it, and WPA3 also makes it much harder to guess the WiFi password offline.',
              rubric: ['Names WPA3 or WPA2 with AES (not WEP or the original WPA)', 'Explains that it encrypts wireless traffic so eavesdroppers cannot read it'] }
          ] }
      },
      challengeText: 'Find your own router\'s address with ipconfig (Windows) or ip route (Linux). Only ever log in to a router you own or have permission to manage.',
      worksheet: {
        goal: 'Set up a new home WiFi router safely: connect it, log in, and fix the default settings that put a home network at risk.',
        steps: [
          'Connect: ISP cable into the modem, modem into the router\'s WAN or Internet port, then power.',
          'Read the lights. The Internet light should be steady green or white.',
          'Find the router address on the sticker, or with ipconfig (Default Gateway) or ip route (default via).',
          'Log in to the admin page with the default login from the sticker.',
          'Change the admin password to a long passphrase that is different from the WiFi password.',
          'Update the firmware, and turn on automatic updates if the router has them.',
          'Rename the WiFi (no name or address) and set WPA3 or WPA2/WPA3 on both bands with a long WiFi password.'
        ],
        diagram: 'home'
      }
    },

    'lab-1-part-2': {
      unit: 1, num: '1', part: 2, title: 'Lock Down Your Home Router', los: '3.2.B, 3.3.B, 3.4.B, 3.5.E', lessons: ['3.2', '3.3', '3.4', '3.5'],
      video: 'c-cXDHTMc_E',
      lede: 'Same router as Part 1, now hardened setting by setting, top to bottom of the admin page. You are already logged in with the new admin password from Part 1.',
      breakIt: 'Your WiFi password is strong now. So who is the device called Galaxy-A14 that connected at 2:13 in the morning? Maybe a friend you gave the password to last summer. Maybe not. Find out who is on your network and close the doors you did not know were open.',
      howTo: [
        'Open Connected Devices and find the device you do not recognize.',
        'Go down the menu: Guest Network, WPS, NAT Forwarding, Remote Management, Security, Wireless Advanced and System Log.',
        'Fix every unsafe setting and press Save on each page.',
        'Read the System Log and answer its question. Then try the Challenge and the exam questions.'
      ],
      sim: { type: 'router', start: ROUTER_PART2, startPage: 'devices' },
      fixes: [
        { id: 'guest', label: 'Make a guest network that cannot reach your devices', area: 'Guest Network',
          check: s => s.guest.on && s.guest.pass.length >= 8 && !s.guest.local,
          hint: 'Open Guest Network. Turn it on, give it its own password, and make sure guests cannot access your local network.',
          why: 'Visitors and cheap smart devices live on their own segment, so a hacked smart plug cannot reach your laptop.', lesson: '3.3' },
        { id: 'block', label: 'Block the unknown device', area: 'Connected Devices',
          check: s => s.blocked.includes('A4:C3:9F:21:7B:E0'),
          hint: 'Open Connected Devices. One device is not yours and connected in the middle of the night.',
          why: 'Every device has an IP address and a MAC address. Block anything you do not recognize, then change the WiFi password.', lesson: '3.2' },
        { id: 'wps', label: 'Turn off WPS', area: 'WPS',
          check: s => !s.wps,
          hint: 'Open WPS. It is a push-button or 8-digit PIN shortcut for joining the WiFi.',
          why: 'The WPS PIN is checked in two halves, so it can be guessed in hours, and then the attacker gets your real WiFi password.', lesson: '3.2' },
        { id: 'upnp', label: 'Turn off UPnP', area: 'NAT Forwarding',
          check: s => !s.upnp,
          hint: 'Open NAT Forwarding. One setting lets devices open ports on the router by themselves.',
          why: 'UPnP lets any device inside, including malware, open a door to the internet without asking you.', lesson: '3.4' },
        { id: 'remote', label: 'Turn off remote management', area: 'Remote Management',
          check: s => !s.remote,
          hint: 'Open Remote Management. Can someone on the internet reach your admin page?',
          why: 'At home you almost never need to manage the router from the internet, so close that door.', lesson: '3.2' },
        { id: 'telnet', label: 'Turn off Telnet', area: 'Remote Management',
          check: s => !s.telnet,
          hint: 'Open Remote Management and look at the command-line services.',
          why: 'Telnet sends the admin password in plain text. Disable unnecessary services; use SSH if you need a command line.', lesson: '3.2' },
        { id: 'spi', label: 'Turn on the firewall', area: 'Security',
          check: s => s.spi,
          hint: 'Open Security.',
          why: 'The SPI firewall lets replies to things you asked for come back in and drops traffic nobody asked for.', lesson: '3.4' },
        { id: 'dos', label: 'Turn on DoS protection', area: 'Security',
          check: s => s.dos,
          hint: 'Open Security.',
          why: 'DoS protection drops floods of junk traffic before they slow down or crash the router.', lesson: '3.4' },
        { id: 'ping', label: 'Stop answering ping from the internet', area: 'Security',
          check: s => !s.pingWan,
          hint: 'Open Security. Does the router wave hello to scanners on the internet?',
          why: 'Not answering ping from the WAN makes the router harder for internet scanners to find.', lesson: '3.4' },
        { id: 'power', label: 'Lower the WiFi signal so it does not reach the street', area: 'Wireless Advanced',
          check: s => s.power !== 'High',
          hint: 'Open Wireless Advanced. This is a small home.',
          why: 'If the WiFi reaches the street, people parked outside can attack it. Lower power and a central router keep it inside.', lesson: '3.2' },
        { id: 'log', label: 'Find the attacker in the log', area: 'System Log',
          check: s => (s.logIp || '').trim() === '192.168.0.143',
          hint: 'Open System Log and read the lines around 2 AM.',
          why: 'Three failed admin logins in a row from one address means someone is guessing the admin password. Logs show what happened.', lesson: '3.5' }
      ],
      bonus: [
        { id: 'rewifi', label: 'Change the WiFi password after blocking the device', check: s => s.wifiChangedAfterBlock,
          why: 'Blocking stops one device, but whoever shared the password can still give it out. A new password kicks everyone off.', lesson: '3.2' },
        { id: 'dhcp', label: 'Predict: how many devices can the DHCP pool serve?', check: s => String(s.dhcpGuess).trim() === '100',
          why: '.100 to .199 is 100 addresses. In Lab 3, a school with 200 people, this pool becomes a real problem.', lesson: '3.3' },
        { id: 'hide', label: 'Know the trap: hiding the network name is not protection', check: s => !!s.sawHideNote,
          why: 'Hiding the name and MAC filtering are extra layers only. A skilled attacker can still find a hidden network. That is defense in depth.', lesson: '3.2' }
      ],
      questions: {
        mc: { lo: '3.3.B',
          stim: 'Connected devices\n  Laptop          192.168.0.101\n  Phone           192.168.0.102\n  Smart-TV        192.168.0.110\n  Smart-Plug-2    192.168.0.117\n  Visitor-Phone   192.168.0.131',
          q: 'A family wants to make sure that if the cheap smart plug is hacked, the adversary cannot reach the family laptop. Which of the following would best meet this goal?',
          a: ['Turn on WPS so devices connect faster', 'Move the smart plug, smart TV and visitors to a guest network that cannot access the local network', 'Hide the main network\'s name', 'Lower the router\'s transmit power'],
          c: 1,
          why: 'Putting devices in separate segments stops a compromised device from reaching the others. Hiding the name (C) and lowering power (D) make the network harder to find from outside, but do nothing once a device inside is compromised. WPS (A) weakens security.' },
        frq: { lo: '3.2.A, 3.4.B, 3.5.E',
          stem: 'A home router\'s log shows:\n  02:11:03  admin login FAILED from 192.168.0.143\n  02:11:19  admin login FAILED from 192.168.0.143\n  02:11:36  admin login FAILED from 192.168.0.143\n  02:14:22  DHCP lease 192.168.0.143  Galaxy-A14\nRemote management and Telnet are both enabled.',
          parts: [
            { p: '(a) Describe what the log entries suggest is happening.',
              model: 'One device on the home network, 192.168.0.143 (named Galaxy-A14), tried to log in to the router\'s admin page three times in about 30 seconds in the middle of the night and failed each time. This suggests someone who already has the WiFi password is trying to guess the admin password.',
              rubric: ['Says the failed logins all come from one device on the network', 'Concludes someone is guessing (brute-forcing) the admin password'] },
            { p: '(b) Explain why enabling Telnet makes the router\'s admin password easier to steal.',
              model: 'Telnet sends everything, including the username and password, in plain text. Anyone who can capture the traffic between the computer and the router can read the password. SSH does the same job but encrypts the session.',
              rubric: ['Says Telnet is not encrypted (plain text)', 'Says an eavesdropper capturing traffic can read the password'] },
            { p: '(c) Identify two settings the owner should change, and explain how each one reduces the risk.',
              model: 'Turn off remote management, so the admin page cannot be reached from the internet at all. Turn off Telnet (use SSH if a command line is needed), so the password is never sent in plain text. Other good answers: block 192.168.0.143 and change the WiFi password so the device is kicked off; turn on the firewall.',
              rubric: ['Names two settings that address this situation', 'Explains how each one reduces the risk'] }
          ] }
      },
      challengeText: 'Find out how many devices the DHCP pool can serve, and change the WiFi password after you block the unknown device.',
      worksheet: {
        goal: 'Harden a home router: separate guests, find unknown devices, close services you do not need, and read the log.',
        steps: [
          'Turn on a guest network with its own password, and do not let guests access the local network.',
          'Check Connected Devices. Block anything you do not recognize, then change the WiFi password.',
          'Turn off WPS and UPnP.',
          'Turn off remote management and Telnet.',
          'Turn on the SPI firewall and DoS protection. Stop answering ping from the internet.',
          'Lower the transmit power for a small home. Know that hiding the network name is not real protection.',
          'Read the System Log and find the device that tried to guess the admin password.'
        ],
        diagram: 'guest'
      }
    },

    'lab-2': {
      unit: 1, num: '2', title: 'Stay Safe on Public WiFi', los: '1.3.A, 1.3.B, 1.3.C', lessons: ['1.3'],
      video: 'rJ5WRYX4QvQ', videoAt: '2026-12-08T03:00:00Z',
      lede: 'You are at a cafe with your laptop and you need to check your grades. Pick the right network, set up your laptop for a public place, and decide which sites are safe to sign in to. This practice laptop runs only in your browser.',
      breakIt: 'Two networks at the cafe have exactly the same name. One has a stronger signal and no password. An adversary sitting two tables away set it up, and every page you open on it goes through their laptop first. That is an evil twin.',
      howTo: [
        'Read the sign on the counter. It shows the real network name and password.',
        'Open WiFi and join the right network (or use cellular data through your phone hotspot).',
        'Open Settings and set this network up for a public place.',
        'Turn on the VPN, then open Browser and decide which sites are safe to sign in to.',
        'When you are done, press Leave the cafe.'
      ],
      sim: { type: 'cafe', startPage: 'wifi' },
      fixes: [
        { id: 'net', label: 'Join the real cafe network, not the evil twin', area: 'WiFi',
          check: s => s.safeJoined && !s.onBad,
          hint: 'Compare the network list with the sign on the counter. Same name is not enough: look at the lock.',
          why: 'An evil twin copies the real name, often with a stronger signal and no password. Confirm the exact name and security with the staff or the sign.', lesson: '1.3' },
        { id: 'profile', label: 'Set the network to Public', area: 'Settings',
          check: s => s.profile === 'Public',
          hint: 'Open Settings. Is this network trusted like your home, or shared with strangers?',
          why: 'A Public profile turns off file sharing and hides your laptop from other people on the same network.', lesson: '1.3' },
        { id: 'auto', label: 'Turn off auto-join', area: 'Settings',
          check: s => !s.autoJoin && !s.autoOpen,
          hint: 'Open Settings. Two settings let your laptop connect by itself.',
          why: 'Evil twins use the names of networks you joined before. Auto-join connects you without asking.', lesson: '1.3' },
        { id: 'vpn', label: 'Turn on the VPN before you browse', area: 'VPN',
          check: s => s.vpnBeforeBrowse,
          hint: 'Open VPN and connect before you open the Browser.',
          why: 'A VPN encrypts all of your traffic to a trusted server, so others on the cafe network see only scrambled data.', lesson: '1.3' },
        { id: 'https', label: 'Only sign in on HTTPS sites', area: 'Browser',
          check: s => s.sites.grades === 'in' && s.sites.bank === 'no',
          hint: 'Open Browser. Look at the address bar of each site before you type a password.',
          why: 'HTTPS encrypts what you send to the site. On a plain http:// page, anyone in the middle can read your password.', lesson: '1.3' },
        { id: 'leave', label: 'Forget the cafe network when you leave', area: 'WiFi',
          check: s => s.left && !s.remembered.length,
          hint: 'Before you press Leave the cafe, open WiFi and forget the networks you joined here.',
          why: 'A remembered public network is a name an evil twin can copy later, anywhere.', lesson: '1.3' }
      ],
      bonus: [
        { id: 'hotspot', label: 'Use cellular data (your phone hotspot) instead', check: s => s.usedHotspot,
          why: 'Cellular data through your own WPA3 hotspot is not shared with strangers at all.', lesson: '1.3' },
        { id: 'kill', label: 'Turn on the VPN kill switch', check: s => s.killSwitch,
          why: 'If the VPN drops, the kill switch stops traffic instead of sending it unprotected.', lesson: '1.3' },
        { id: 'portal', label: 'Refuse to install anything from a WiFi sign-in page', check: s => s.refusedProfile,
          why: 'A real cafe portal asks you to accept terms. A page that asks you to install a certificate or profile is a warning sign.', lesson: '1.3' }
      ],
      questions: {
        mc: { lo: '1.3.B',
          stim: 'Networks in range at the cafe\n  BeanThere-Guest    secured (WPA2)   signal: 2 of 4\n  BeanThere-Guest    open             signal: 4 of 4\n  Free_Public_WiFi   open             signal: 3 of 4\n\nSign on the counter:\n  WiFi: BeanThere-Guest   Password: on the receipt',
          q: 'A student wants to check their grades at the cafe. Which of the following is the best choice?',
          a: ['Join the open BeanThere-Guest, because the stronger signal means it is closer to the cafe\'s router', 'Join the secured BeanThere-Guest with the password from the receipt, turn on a VPN, and check that the grades site uses HTTPS', 'Join either BeanThere-Guest network, because both have the cafe\'s name', 'Join Free_Public_WiFi and use a private browsing window'],
          c: 1,
          why: 'Two networks with the same name and different security is a classic evil twin sign, and a strong signal only means the access point is close, maybe at the next table. (B) matches the sign and adds two layers. Private browsing (D) only stops your own browser from keeping history; it does not encrypt anything.' },
        frq: { lo: '1.3.A, 1.3.B, 1.3.C',
          stem: 'At an airport, a traveler\'s laptop connects by itself to an open network named Airport_Free_WiFi. Later the traveler learns that the real airport network is called AIRPORT-GUEST and that someone nearby was running Airport_Free_WiFi from a laptop.',
          parts: [
            { p: '(a) Identify one way the adversary could use this fake network to steal information.',
              model: 'All of the traveler\'s traffic passes through the adversary\'s laptop, so the adversary can read anything sent without encryption, such as a password typed on an http:// page. The adversary could also show a fake sign-in page that collects the traveler\'s email password.',
              rubric: ['Says traffic passes through the adversary\'s device', 'Names information that could be stolen (passwords, messages) and how'] },
            { p: '(b) Explain how a VPN would protect the traveler even on the fake network.',
              model: 'A VPN creates an encrypted tunnel from the laptop to a trusted VPN server. The adversary still carries the traffic, but sees only scrambled data and cannot read or change what is inside.',
              rubric: ['Says the VPN encrypts the traffic (tunnel)', 'Explains the adversary cannot read it even though they carry it'] },
            { p: '(c) Describe two other practices that reduce the risk on public WiFi, and explain how each one helps.',
              model: 'Turn off auto-join, so the laptop does not connect to a network just because the name looks familiar or it is open. Confirm the exact network name with staff or a sign before joining. Other good answers: only sign in on HTTPS sites, set the network to Public to turn off file sharing, use cellular data instead of public WiFi, forget the network afterwards.',
              rubric: ['Names two different practices', 'Explains how each one reduces the risk'] }
          ] }
      },
      challengeText: 'Use cellular data through your phone hotspot, turn on the VPN kill switch, and refuse any WiFi page that asks you to install something.',
      worksheet: {
        goal: 'Use public WiFi safely: spot an evil twin, protect your traffic with HTTPS and a VPN, and set up your device for a public place.',
        steps: [
          'Ask staff or read the sign for the exact network name. Same name is not enough: check that it is secured.',
          'Never install a certificate, profile or app from a WiFi sign-in page.',
          'Set the network to Public so file sharing is off.',
          'Turn off auto-join and "connect to open networks automatically".',
          'Turn on a VPN before you browse, or use cellular data instead.',
          'Only sign in on HTTPS sites. Save banking for a trusted network.',
          'Forget the network when you leave.'
        ],
        diagram: 'cafe'
      }
    }
  };

  window.HOL_LESSONS = LESSONS;
  window.HOL_UNITS = HOL_UNITS;
  window.HOL_LABS = HOL_LABS;
  window.HOL_STICKER_WIFI = STICKER_WIFI;
  // YouTube playlist "Hands-On Labs | AP Cybersecurity". Empty = no playlist link.
  window.HOL_PLAYLIST = 'PLEk5AloZhbCM';
  window.HOL_FW = HOL_FW;
})();
