/* Hands-On Labs, Unit 4: Watch and Detect (Labs 9 to 12). Same shape as data.js.
   The exam questions and strong answers are word for word from the Hands-On Lab video build. */
(function () {
  const L = window.HOL_LABS;
  const okTxt = (ok, t) => `<span style="color:${ok ? '#1E7B4A' : '#B3392B'};font-weight:600">${t}</span>`;
  const hl = s => s.replace(/</g, '&lt;');

  // ---------------- Lab 9 ----------------
  const CAP_TELNET = [
    'No.  Time     Source        Destination   Protocol  Info',
    '41   9.0102   10.0.10.21    10.0.0.3      TCP       51022 → 23 [SYN]',
    '42   9.0108   10.0.0.3      10.0.10.21    TCP       23 → 51022 [SYN, ACK]',
    '45   9.2201   10.0.0.3      10.0.10.21    TELNET    Telnet Data: login:',
    '47   9.8710   10.0.10.21    10.0.0.3      TELNET    Telnet Data: a',
    '49   9.9022   10.0.10.21    10.0.0.3      TELNET    Telnet Data: d',
    '…    …        …             …             TELNET    (one packet per key press)',
    '63   12.410   10.0.0.3      10.0.10.21    TELNET    Telnet Data: Password:'
  ];
  const CAP_SSH = [
    'No.  Time     Source        Destination   Protocol  Info',
    '41   9.0102   10.0.10.21    10.0.0.3      TCP       51044 → 22 [SYN]',
    '44   9.0410   10.0.10.21    10.0.0.3      SSHv2     Client: Key Exchange Init',
    '45   9.0522   10.0.0.3      10.0.10.21    SSHv2     Server: Key Exchange Init',
    '48   9.1300   10.0.10.21    10.0.0.3      SSHv2     Client: Encrypted packet (len=64)',
    '49   9.1410   10.0.0.3      10.0.10.21    SSHv2     Server: Encrypted packet (len=48)',
    '…    …        …             …             SSHv2     Encrypted packet …'
  ];
  L['lab-9'] = {
    unit: 4, num: '9', title: 'See the Traffic', los: '3.1.A, 3.1.B, 3.5.A', lessons: ['3.1', '3.5'],
    video: '3Dk3JJR4y_Y', videoAt: '2026-12-15T03:00:00Z',
    lede: 'Open a packet capture from the school network and read it like an analyst: find a password sent in plain text, compare it with SSH, then find the on-path attack that let someone capture it.',
    breakIt: 'An IT admin logs in to a switch over Telnet. A student laptop on the same network captures the traffic, follows the stream, and reads the admin password letter by letter. No hacking of the password was needed: it crossed the network in plain text.',
    howTo: [
      'Open Capture and read the packet list. The port tells you the service.',
      'Follow the Telnet stream and answer the questions.',
      'Open ARP Table to find who is in the middle.',
      'Open Fixes and close each hole. Then capture again to compare.'
    ],
    sim: {
      type: 'panel', title: 'Packet Analyzer', addr: 'capture://library-vlan/admin-login.pcap', who: 'Westfield High · practice capture',
      intro: 'This is a saved practice capture from a test network. Never capture traffic on networks you don\'t own or have permission to monitor.',
      start: { followed: false, recap: false, portAsk: '', passAsk: '', macAsk: '', telnetOff: false, ssh: false, https: false, ps: false, nids: false, seg: false },
      pages: [
        { id: 'cap', label: 'Capture', desc: 'Each line is one packet: number, time, source, destination, protocol and info.',
          fields: [
            { type: 'pre', value: s => (s.recap && s.telnetOff ? CAP_SSH : CAP_TELNET).join('\n') },
            { type: 'button', id: 'follow', text: 'Follow TCP stream', ghost: true, run: s => { s.followed = true; return 'Stream rebuilt below.'; } },
            { type: 'pre', label: 'Stream', value: s => !s.followed ? '(not followed yet)' : (s.recap && s.telnetOff ? 'SSH-2.0-OpenSSH_9.6\n…\n(encrypted: nothing readable after the key exchange)\nStill visible: who talked to whom, when, and how much.' : 'login: aaddmmiinn\nPassword: Lib-Switch-2026\n\nWestfield ACCESS-SW1\nSW1>') },
            { type: 'note', value: 'The username appears doubled because the switch echoes each letter back. The password is not echoed, but it is still sent in plain text.' },
            { type: 'ask', k: 'portAsk', label: 'Which TCP port shows this is Telnet?', answer: v => v.replace(/\D/g, '') === '23', ok: 'Right: 23 is Telnet (22 is SSH).', no: 'Look at the → in the first packet.' },
            { type: 'ask', k: 'passAsk', label: 'What password did the admin type?', answer: v => v === 'Lib-Switch-2026', ok: 'Right. Anyone with this capture can read it.', no: 'Follow the TCP stream and read the line after Password:' },
            { type: 'button', id: 'recap', text: 'Capture the same login again', run: s => { s.recap = true; s.followed = false; return s.telnetOff ? 'New capture: the login now uses SSH.' : 'New capture: still Telnet. Turn it off on the Fixes page first.'; } }
          ] },
        { id: 'arp', label: 'ARP Table', desc: 'The NIDS view of who answers for each IP address on the library network.',
          fields: [
            { type: 'pre', value: 'IP address     MAC address          Baseline\n10.0.4.1       9e:1f:03:77:ab:c4    3c:84:6a:00:00:01   ← changed\n10.0.4.77      9e:1f:03:77:ab:c4    9e:1f:03:77:ab:c4\n10.0.4.20      3c:84:6a:10:44:20    3c:84:6a:10:44:20\n\nNIDS: 412 unrequested ARP replies from 9e:1f:03:77:ab:c4 in 60 s' },
            { type: 'ask', k: 'macAsk', label: 'Which MAC address is pretending to be the router?', answer: v => v.toLowerCase().replace(/-/g, ':') === '9e:1f:03:77:ab:c4', ok: 'Right: the router\'s IP now maps to the student laptop (10.0.4.77). That is ARP poisoning, an on-path attack.', no: 'Compare the router line with its baseline.' }
          ] },
        { id: 'fix', label: 'Fixes', desc: 'Close each hole the capture revealed.',
          fields: [
            { type: 'toggle', k: 'telnetOff', label: 'Switch management', text: 'Disable Telnet on the switch' },
            { type: 'toggle', k: 'ssh', label: 'SSH', text: 'Manage the switch over SSH' },
            { type: 'toggle', k: 'https', label: 'Grade portal', text: 'Serve the portal over HTTPS only' },
            { type: 'toggle', k: 'ps', label: 'Port security', text: 'On for every library jack' },
            { type: 'toggle', k: 'nids', label: 'NIDS alert', text: 'Alert on duplicate MACs and port-23 logins' },
            { type: 'toggle', k: 'seg', label: 'Segmentation', text: 'Put students and staff on separate VLANs' }
          ] }
      ]
    },
    fixes: [
      { id: 'port', label: 'Identify the service from the port', area: 'Capture', check: s => s.portAsk.replace(/\D/g, '') === '23', hint: 'Open Capture.', why: 'The port reveals the service: 23 Telnet, 22 SSH.', lesson: '3.5' },
      { id: 'pass', label: 'Read the password from the stream', area: 'Capture', check: s => s.passAsk === 'Lib-Switch-2026', hint: 'Open Capture and follow the TCP stream.', why: 'Telnet sends the login in plain text, so a capture shows it.', lesson: '3.1' },
      { id: 'mac', label: 'Find the on-path device', area: 'ARP Table', check: s => s.macAsk.toLowerCase().replace(/-/g, ':') === '9e:1f:03:77:ab:c4', hint: 'Open ARP Table.', why: 'Fake ARP replies linked the router\'s IP to the laptop\'s MAC, so traffic flowed through it (ARP poisoning).', lesson: '3.1' },
      { id: 'ssh', label: 'Disable Telnet and use SSH', area: 'Fixes', check: s => s.telnetOff && s.ssh, hint: 'Open Fixes.', why: 'SSH encrypts the login so a capture can\'t read it.', lesson: '3.1' },
      { id: 'recap', label: 'Capture again and see only encrypted packets', area: 'Capture', check: s => s.recap && s.telnetOff && s.followed, hint: 'After the fix, capture again and follow the stream.', why: 'After the key exchange there are only encrypted packets. Metadata (who, when, how much) is still visible.', lesson: '3.1' },
      { id: 'https', label: 'Move the grade portal to HTTPS', area: 'Fixes', check: s => s.https, hint: 'Open Fixes.', why: 'HTTPS makes captured traffic unreadable.', lesson: '3.1' },
      { id: 'detect', label: 'Stop or catch ARP poisoning', area: 'Fixes', check: s => s.ps && s.nids, hint: 'Open Fixes. One control blocks unknown devices, one raises an alert.', why: 'Port security blocks unknown devices; a NIDS alerts on duplicate MACs.', lesson: '3.5' }
    ],
    bonus: [
      { id: 'seg', label: 'Segment students from staff', check: s => s.seg, why: 'A student laptop on its own VLAN cannot get in the middle of staff traffic.', lesson: '3.1' }
    ],
    questions: {
      mc: { lo: '3.1.B', stim: '',
        q: 'A packet capture on the school network shows an admin logging in to a switch on TCP port 23, and the password is readable. Which change best prevents this?',
        a: ['Require a longer admin password', 'Disable Telnet and manage the switch over SSH', 'Hide the Wi-Fi network\'s SSID', 'Turn on port security'], c: 1,
        why: 'SSH encrypts the login so a capture can\'t read it. A longer password still travels in plain text over Telnet; C and D solve different problems.' },
      frq: { lo: '3.1.A, 3.1.B',
        stem: 'Westfield\'s IT team finds that on the library network, the router\'s IP address (10.0.4.1) now maps to the MAC address of a student laptop. A capture from that laptop contains a teacher\'s username and password for a grade portal that uses HTTP (port 80).',
        parts: [
          { p: '(a) Identify the attack that let the student laptop see the teacher\'s traffic, and explain how it works. (3.1.A)', model: 'ARP poisoning, an on-path attack: fake ARP replies linked the router\'s IP to the laptop\'s MAC, so traffic for the router flowed through the laptop.' },
          { p: '(b) Explain why the teacher\'s password could be read from the capture. (3.1.B)', model: 'HTTP is not encrypted, so the login crossed the network in plain text.' },
          { p: '(c) Describe two changes that would reduce this risk, and explain how each helps.', model: 'Move the portal to HTTPS (captured traffic unreadable); port security plus monitoring (NIDS alert on duplicate MACs) to stop or catch ARP poisoning. Also acceptable: segment students from staff.' }
        ] }
    },
    worksheet: {
      goal: 'Read a packet capture, see why Telnet and HTTP expose passwords, and find the on-path attack that made the capture possible.',
      steps: [
        'Read a packet capture: number, time, source and destination IP, protocol, info; the port reveals the service (23 Telnet, 22 SSH).',
        'Follow the Telnet stream: the login is rebuilt and the password appears in plain text (usernames appear doubled because of the echo).',
        'Compare plain-text bytes with encrypted bytes (xxd vs openssl AES): encrypted data is unreadable.',
        'Capture the same login over SSH: after the key exchange, only \'Encrypted packet\' lines; metadata (who, when, how much) is still visible.',
        'Know how an adversary gets in the middle: ARP poisoning (on-path) and MAC flooding.',
        'Defenders use captures and NIDS to find indicators of compromise (duplicate MACs, port-23 logins).',
        'Fixes: disable Telnet/use SSH, HTTPS everywhere, port security, segmentation, monitoring, WPA3 + VPN.'
      ],
      diagram: { h: 150, boxes: [[10, 52, 130, 46, 'A', 'Teacher PC'], [270, 6, 130, 46, 'B', 'Student laptop (on-path)'], [270, 100, 130, 46, 'C', 'Switch'], [530, 52, 130, 46, 'D', 'Router 10.0.4.1']],
        arrows: [[140, 66, 270, 30], [400, 30, 530, 66], [140, 84, 270, 122], [400, 122, 530, 84]],
        bank: 'Word bank: Teacher PC · Student laptop (on-path) · Switch · Router 10.0.4.1',
        ask: 'Label the boxes. Shade the path traffic takes during ARP poisoning, and write which fix makes that traffic unreadable.' }
    }
  };

  // ---------------- Lab 10 ----------------
  const SIEM = [
    '09:39:58  dhcp       new device 9E:1F:03:77:AB:C4 got 10.0.4.77 (library VLAN)',
    '09:40:12  switch-b2  port 23 learned 214 MAC addresses in 30 s',
    '09:41:05  nids       ARP table: 10.0.4.1 (router) now maps to 9E:1F:03:77:AB:C4 (baseline 3C:84:6A:00:00:01)',
    '09:41:06  nids       380 unrequested ARP replies from 9E:1F:03:77:AB:C4',
    '09:42:30  dns        portal.westfield.example answered with 10.0.4.77 (expected 10.0.40.10)',
    '09:43:02  web-proxy  12 users reached a login page hosted on 10.0.4.77'
  ];
  L['lab-10'] = {
    unit: 4, num: '10', title: 'Find the Attack in the Logs', los: '3.5.A, 3.5.B, 3.5.C, 3.5.D, 3.5.E', lessons: ['3.5'],
    video: 'Lb-Imeis49E', videoAt: '2026-12-16T03:00:00Z',
    lede: 'Something happened on the library network this morning. Use the SIEM to read the timeline, match each piece of evidence to an attack, and choose the right detection method and tools for each part of the school.',
    breakIt: 'Each tool saw only a piece: the switch noticed a lot of new addresses, the NIDS noticed odd ARP replies, the DNS server answered strangely. Nobody connected them, and twelve people typed their passwords into a fake login page.',
    howTo: [
      'Open Baseline to see what normal looks like.',
      'Open Timeline and match each log line to the attack it shows.',
      'Open Detection and choose methods and tools.',
      'Open SIEM and turn on correlation so the next attack is one alert, not six.'
    ],
    sim: {
      type: 'panel', title: 'SIEM', addr: 'https://siem.westfield.example/incidents/2026-11-30', who: 'Westfield High · security team',
      intro: 'A SIEM collects and correlates data from many sources: switches, the NIDS, DNS and the web proxy all send their logs here.',
      start: { a1: '', a2: '', a3: '', a4: '', factory: '', server: '', edge: '', correlate: false, threshold: 'off', baseAsk: '' },
      pages: [
        { id: 'base', label: 'Baseline', desc: 'Normal for the library network, measured over the last 30 days.',
          fields: [
            { type: 'pre', value: 'Router 10.0.4.1 ............ MAC 3C:84:6A:00:00:01\nMAC addresses per port ..... 1 to 2\nARP replies per minute ..... about 20\nportal.westfield.example ... 10.0.40.10' },
            { type: 'ask', k: 'baseAsk', label: 'Anomaly detection compares traffic with what?', options: ['A list of known attack patterns', 'The baseline of normal activity', 'The firewall rule list', 'Last year\'s budget'], answer: v => v === 'The baseline of normal activity', ok: 'Right: anomalies are differences from the baseline. Signatures are known attack patterns.', no: 'Signatures are known patterns. What does anomaly detection need first?' }
          ] },
        { id: 'time', label: 'Timeline', desc: 'Events from every source, in order.',
          fields: [
            { type: 'pre', value: hl(SIEM.join('\n')) },
            { type: 'ask', k: 'a1', label: 'The line "port 23 learned 214 MAC addresses in 30 s" is evidence of…', options: ['MAC flooding', 'ARP poisoning', 'DNS poisoning', 'Phishing'], answer: v => v === 'MAC flooding', ok: 'Right: hundreds of MACs on one port fill the switch table.', no: 'Compare with the baseline of 1 to 2 MACs per port.' },
            { type: 'ask', k: 'a2', label: 'The router\'s IP mapping to a new MAC, plus 380 unrequested ARP replies, is evidence of…', options: ['MAC flooding', 'ARP poisoning', 'DNS poisoning', 'Password spraying'], answer: v => v === 'ARP poisoning', ok: 'Right: an on-path attack.', no: 'Which protocol links IP addresses to MAC addresses?' },
            { type: 'ask', k: 'a3', label: 'The portal name answering with 10.0.4.77 is evidence of…', options: ['MAC flooding', 'ARP poisoning', 'DNS poisoning', 'A port scan'], answer: v => v === 'DNS poisoning', ok: 'Right: users asking for the portal were sent to the attacker.', no: 'Which service turns names into IP addresses?' },
            { type: 'ask', k: 'a4', label: 'Which IP address is the adversary\'s device?', answer: v => v === '10.0.4.77', ok: 'Right: every step of the story points to 10.0.4.77.', no: 'Look at the first line and the last two.' }
          ] },
        { id: 'detect', label: 'Detection', desc: 'Signature: fast, cheap, fewest false positives, misses new attacks. Anomaly: catches new attacks, needs a baseline, more alerts, costlier. Hybrid: most thorough, most expensive.',
          fields: [
            { type: 'select', k: 'factory', label: 'Factory control network (same traffic every day, new malware expected, small budget)', options: [['', 'Choose…'], ['sig', 'Signature-based'], ['anom', 'Anomaly-based'], ['hybrid', 'Hybrid']] },
            { type: 'select', k: 'server', label: 'Grade server segment', help: 'A tool that blocks on a false positive could lock teachers out of grades.', options: [['', 'Choose…'], ['nids', 'NIDS (alerts)'], ['nips', 'NIPS (alerts and blocks)']] },
            { type: 'select', k: 'edge', label: 'Internet edge', help: 'Where speed matters and attacks arrive first.', options: [['', 'Choose…'], ['nids', 'NIDS (alerts)'], ['nips', 'NIPS (alerts and blocks)']] }
          ] },
        { id: 'siem', label: 'SIEM', desc: 'How the SIEM turns events into alerts.',
          fields: [
            { type: 'toggle', k: 'correlate', label: 'Correlation', text: 'Combine related events from many sources into one incident' },
            { type: 'select', k: 'threshold', label: 'ARP alert threshold', options: [['off', 'No alert'], ['100', 'Alert above 100 unrequested ARP replies a minute'], ['5000', 'Alert above 5,000 a minute']] }
          ] }
      ]
    },
    fixes: [
      { id: 'base', label: 'Know what anomaly detection compares against', area: 'Baseline', check: s => s.baseAsk === 'The baseline of normal activity', hint: 'Open Baseline.', why: 'Start from the baseline: what normal looks like.', lesson: '3.5' },
      { id: 'flood', label: 'Match the switch log to MAC flooding', area: 'Timeline', check: s => s.a1 === 'MAC flooding', hint: 'Open Timeline.', why: 'Match evidence to attacks and quote the specific log entry.', lesson: '3.5' },
      { id: 'arp', label: 'Match the NIDS logs to ARP poisoning', area: 'Timeline', check: s => s.a2 === 'ARP poisoning', hint: 'Open Timeline.', why: 'The router\'s IP on a new MAC is an indicator of compromise.', lesson: '3.5' },
      { id: 'dns', label: 'Match the DNS log to DNS poisoning', area: 'Timeline', check: s => s.a3 === 'DNS poisoning', hint: 'Open Timeline.', why: 'New device → ARP poisoning → DNS poisoning → users redirected to a fake login page.', lesson: '3.5' },
      { id: 'who', label: 'Name the adversary\'s device', area: 'Timeline', check: s => s.a4 === '10.0.4.77', hint: 'Open Timeline.', why: 'Correlating sources tells one attack story.', lesson: '3.5' },
      { id: 'factory', label: 'Choose a method for the factory network', area: 'Detection', check: s => s.factory === 'anom', hint: 'Open Detection. Steady traffic, new malware, small budget.', why: 'Consistent traffic gives a clear baseline, and anomaly detection can catch novel attacks.', lesson: '3.5' },
      { id: 'tools', label: 'Place a NIDS and a NIPS', area: 'Detection', check: s => s.server === 'nids' && s.edge === 'nips', hint: 'Open Detection. Which one could block teachers by mistake?', why: 'NIDS on sensitive systems (alerts without blocking), NIPS at the edge where speed matters.', lesson: '3.5' },
      { id: 'siem', label: 'Turn on correlation with a sensible ARP alert', area: 'SIEM', check: s => s.correlate && s.threshold === '100', hint: 'Open SIEM. The attack sent 380 replies a minute.', why: 'A SIEM correlates logs into one alert; organizations set alert thresholds.', lesson: '3.5' }
    ],
    bonus: [],
    questions: {
      mc: { lo: '3.5.C', stim: '',
        q: 'A factory\'s control network sends nearly identical traffic every day. The team expects attackers to use new, never-before-seen malware, and the budget cannot cover a hybrid system. Which detection method best fits?',
        a: ['Signature-based detection', 'Anomaly-based detection', 'Hybrid detection', 'No detection; use a firewall only'], c: 1,
        why: 'Consistent traffic gives a clear baseline, and anomaly detection can catch novel attacks. Signature rarely catches new malware; hybrid is over budget; a firewall alone doesn\'t detect attacks in progress.' },
      frq: { lo: '3.5.A, 3.5.C, 3.5.D, 3.5.E',
        stem: 'Log excerpt, library segment: 09:40:12 switch-b2: port 23 learned 214 MAC addresses in 30 s; 09:41:05 nids: ARP table: 10.0.4.1 (router) now maps to 9E:1F:03:77:AB:C4 (baseline 3C:84:6A:00:00:01); 09:41:06 nids: 380 unrequested ARP replies from 9E:1F:03:77:AB:C4.',
        parts: [
          { p: '(a) Identify the two attacks shown, and quote the log entry that is evidence for each. (3.5.E)', model: 'MAC flooding: \'port 23 learned 214 MAC addresses in 30 s\'; ARP poisoning: \'10.0.4.1 (router) now maps to 9E:1F:03:77:AB:C4 (baseline 3C:84:6A:00:00:01)\' and 380 unrequested ARP replies.' },
          { p: '(b) Explain how a SIEM would help the school\'s security team with events like these. (3.5.A)', model: 'It collects switch and NIDS logs in one place and correlates them into one alert, so analysts see one attack story instead of separate minor events.' },
          { p: '(c) Recommend a NIDS or a NIPS for the school\'s server segment, and justify your choice with one trade-off. (3.5.C, 3.5.D)', model: 'A NIDS: a NIPS acting on a false positive could block teachers from the server that holds grades; a NIDS alerts without blocking (a NIPS fits better at the internet edge where speed matters).' }
        ] }
    },
    worksheet: {
      goal: 'Read a SIEM timeline, match each log entry to an attack, and choose detection methods and tools for each part of a network.',
      steps: [
        'Know the tools: a NIDS analyzes traffic and alerts; a NIPS can also stop the attack; a SIEM collects and correlates data from many sources (AI helps sort events; organizations set alert thresholds).',
        'Start from the baseline: what normal looks like (normal router MAC, normal traffic levels).',
        'Run a detector: anomalies (different from the baseline) and signatures (known attack patterns).',
        'Compare methods: signature (fast, cheap, fewest false positives, misses new attacks), anomaly (catches new attacks, needs a baseline, more alerts, costlier), hybrid (most thorough, most expensive).',
        'Read a SIEM timeline: new device -> ARP poisoning -> DNS poisoning -> users redirected to a fake login page.',
        'Match evidence to attacks (indicators of compromise) and quote the specific log entry.',
        'Choose the detection method by traffic, stakes, budget and adversaries; NIDS on sensitive systems, NIPS at the edge.'
      ],
      diagram: { h: 150, boxes: [[10, 6, 140, 38, 'A', 'Switch logs'], [10, 56, 140, 38, 'B', 'NIDS'], [10, 106, 140, 38, 'C', 'DNS + web proxy'], [270, 46, 140, 58, 'D', 'SIEM (collects, correlates)'], [520, 46, 140, 58, 'E', 'One alert to the analyst']],
        arrows: [[150, 25, 270, 62], [150, 75, 270, 75], [150, 125, 270, 88], [410, 75, 520, 75]],
        bank: 'Word bank: Switch logs · NIDS · DNS + web proxy · SIEM (collects, correlates) · One alert to the analyst',
        ask: 'Label the boxes. Next to each source, write one log line it could send during this attack.' }
    }
  };

  // ---------------- Lab 11 ----------------
  const AUTH_A = ['Nov 30 02:11:04 portal sshd: Failed password for mgarcia from 203.0.113.9', 'Nov 30 02:11:05 portal sshd: Failed password for mgarcia from 203.0.113.9', 'Nov 30 02:11:05 portal sshd: Failed password for mgarcia from 203.0.113.9', '…  214 more failures for mgarcia from 203.0.113.9 until 02:14  …', 'Nov 30 02:14:09 portal sshd: Accepted password for mgarcia from 203.0.113.9'];
  const AUTH_B = ['Nov 30 03:20:01 portal web: Failed login for aadams from 198.51.100.44', 'Nov 30 03:20:02 portal web: Failed login for abrown from 198.51.100.44', 'Nov 30 03:20:02 portal web: Failed login for achen from 198.51.100.44', '…  296 more usernames, one try each, from 198.51.100.44 until 03:25  …', 'Nov 30 03:24:47 portal web: Accepted password for jlee from 198.51.100.44'];
  L['lab-11'] = {
    unit: 4, num: '11', title: 'Catch a Password Attack', los: '4.2.B, 4.2.D, 4.4.D', lessons: ['4.2', '4.4'],
    video: 'cQs9KKLEKXs', videoAt: '2026-12-17T03:00:00Z',
    lede: 'The school portal\'s login log has two incidents from last night. Tell brute force from password spraying, find the accounts that were actually broken into, then harden the login settings and add MFA.',
    breakIt: 'The portal allows 6-character passwords, never locks an account, and has no second factor. An adversary guessed one teacher\'s password in three minutes. Another tried one common password on 300 accounts, and one of them worked.',
    howTo: [
      'Open Logs and read both incidents.',
      'Answer which attack each one is, and which accounts were broken into.',
      'Open Login Settings and MFA and fix them.',
      'Open Response and contain the damage.'
    ],
    sim: {
      type: 'panel', title: 'Portal Admin', addr: 'https://portal.westfield.example/admin/security', who: 'Westfield High · portal',
      start: { tA: '', tB: '', comp: '', ev: '', len: '6', hist: '0', lock: 'never', lockMin: '5', rotate: true, mfa: 'none', blocked: false, reset: false, searched: false },
      pages: [
        { id: 'logs', label: 'Logs', desc: 'auth.log, last night.',
          fields: [
            { type: 'pre', label: 'Incident A', value: AUTH_A.join('\n') },
            { type: 'pre', label: 'Incident B', value: AUTH_B.join('\n') },
            { type: 'ask', k: 'tA', label: 'Incident A is…', options: ['Online brute force', 'Password spraying', 'An offline attack', 'Phishing'], answer: v => v === 'Online brute force', ok: 'Right: one user, many failures from one IP in minutes.', no: 'How many usernames are being tried?' },
            { type: 'ask', k: 'tB', label: 'Incident B is…', options: ['Online brute force', 'Password spraying', 'An offline attack', 'Default-credential guessing'], answer: v => v === 'Password spraying', ok: 'Right: many users, one try each, one source. A lockout of 5 never triggers.', no: 'How many tries does each account get?' },
            { type: 'ask', k: 'comp', label: 'Which accounts were broken into? (type both, separated by a comma)', answer: v => { const x = v.toLowerCase().split(/[\s,]+/).filter(Boolean).sort().join(','); return x === 'jlee,mgarcia'; }, ok: 'Right: look for "Accepted password" lines.', no: 'Search both incidents for "Accepted password".' },
            { type: 'ask', k: 'ev', label: 'On Windows, which Security event ID is a failed login?', options: ['4624', '4625', '4740', '1102'], answer: v => v === '4625', ok: 'Right: 4625 is a failed login and 4740 is a lockout.', no: '4624 is a successful login.' }
          ] },
        { id: 'set', label: 'Login Settings', desc: 'Windows: net accounts. Linux: pam_faillock (deny, unlock_time).',
          fields: [
            { type: 'select', k: 'len', label: 'Minimum password length', options: ['6', '8', '12', '15'] },
            { type: 'select', k: 'hist', label: 'Password history', options: [['0', 'None'], ['5', 'Last 5'], ['10', 'Last 10']] },
            { type: 'select', k: 'lock', label: 'Lock account after', options: [['never', 'Never'], ['5', '5 failed attempts'], ['20', '20 failed attempts']] },
            { type: 'select', k: 'lockMin', label: 'Lockout lasts', options: [['5', '5 minutes'], ['15', '15 minutes'], ['60', '60 minutes']] },
            { type: 'toggle', k: 'rotate', label: 'Forced password changes', text: 'Make everyone change their password every 30 days' }
          ] },
        { id: 'mfa', label: 'MFA', desc: 'Two or more different factor categories: knowledge, possession, biometric.',
          fields: [{ type: 'select', k: 'mfa', label: 'Sign-in requires', options: [['none', 'Password only'], ['question', 'Password + security question'], ['app', 'Password + authenticator app on the user\'s phone']] }],
          onSave: s => s.mfa === 'question' ? { text: 'Saved, but a password plus a security question is still one factor: both are things you know.', ok: false } : null },
        { id: 'resp', label: 'Response', desc: 'Contain the incidents.',
          fields: [
            { type: 'button', id: 'block', text: 'Block 203.0.113.9 and 198.51.100.44', ghost: true, run: s => { s.blocked = true; return 'Both source IPs blocked.'; } },
            { type: 'button', id: 'reset', text: 'Reset passwords for mgarcia and jlee and end their sessions', ghost: true, run: s => { s.reset = true; return 'Passwords reset; sessions ended.'; } },
            { type: 'button', id: 'search', text: 'Search all logs for other successful logins from these IPs', ghost: true, run: s => { s.searched = true; return 'Search complete: no other accounts were accessed.'; } },
            { type: 'info', label: 'Status', value: s => [okTxt(s.blocked, s.blocked ? 'Sources blocked' : 'Sources not blocked'), okTxt(s.reset, s.reset ? 'Passwords reset' : 'Passwords not reset'), okTxt(s.searched, s.searched ? 'Logs searched' : 'Logs not searched')].join('<br>') }
          ] }
      ]
    },
    fixes: [
      { id: 'tA', label: 'Identify incident A', area: 'Logs', check: s => s.tA === 'Online brute force', hint: 'Open Logs.', why: 'One user, many failures from one IP in minutes = brute force (online).', lesson: '4.4' },
      { id: 'tB', label: 'Identify incident B', area: 'Logs', check: s => s.tB === 'Password spraying', hint: 'Open Logs.', why: 'Spraying tries one password per account, so no account reaches the lockout threshold.', lesson: '4.4' },
      { id: 'comp', label: 'Find the accounts that were broken into', area: 'Logs', check: s => s.comp.toLowerCase().split(/[\s,]+/).filter(Boolean).sort().join(',') === 'jlee,mgarcia', hint: 'Open Logs and look for Accepted password.', why: '\'Accepted password\' means the adversary got in: the account is compromised and must be contained.', lesson: '4.4' },
      { id: 'len', label: 'Require at least 15 characters and remember 10 passwords', area: 'Login Settings', check: s => s.len === '15' && s.hist === '10', hint: 'Open Login Settings.', why: 'Minimum length 15+ multiplies the guesses needed.', lesson: '4.2' },
      { id: 'lock', label: 'Lock accounts after 5 failures for 15 minutes', area: 'Login Settings', check: s => s.lock === '5' && s.lockMin === '15', hint: 'Open Login Settings.', why: 'Account lockout after about 5 failures stops guessing after 5 tries.', lesson: '4.2' },
      { id: 'rotate', label: 'Stop forced periodic password changes', area: 'Login Settings', check: s => !s.rotate, hint: 'Open Login Settings. Forced changes lead to Password1, Password2…', why: 'No forced periodic changes: change a password when there is a reason to.', lesson: '4.2' },
      { id: 'mfa', label: 'Turn on real MFA', area: 'MFA', check: s => s.mfa === 'app', hint: 'Open MFA. Pick two different factor categories.', why: 'MFA means a guessed password alone can\'t log in.', lesson: '4.2' },
      { id: 'resp', label: 'Respond: block, reset and search', area: 'Response', check: s => s.blocked && s.reset && s.searched, hint: 'Open Response.', why: 'Block the source IP, reset the password, search for successful logins.', lesson: '4.4' }
    ],
    bonus: [
      { id: 'ev', label: 'Know the Windows event ID for a failed login', check: s => s.ev === '4625', why: 'Failed logins are Security event 4625 and lockouts are 4740; a SIEM can alert on bursts.', lesson: '4.4' }
    ],
    questions: {
      mc: { lo: '4.4.D', stim: '',
        q: 'A school portal\'s log shows 300 different usernames, one failed attempt each, all from 198.51.100.44 within 5 minutes. The lockout threshold is 5 failed attempts. Which attack is this, and why didn\'t lockout stop it?',
        a: ['Brute force; lockout was turned off', 'An offline attack; no logs were made', 'Password spraying; each account got only one try', 'Phishing; the users gave their passwords away'], c: 2,
        why: 'Spraying tries one password per account, so no account reaches 5 failures. Brute force is one user with many tries; an offline attack leaves no log entries; the log shows guessing, not phishing.' },
      frq: { lo: '4.2.D, 4.4.D',
        stem: 'A school portal allows passwords of 6 characters, never locks accounts, and has no MFA. Its log shows 217 failed logins for user mgarcia from 203.0.113.9 between 02:11 and 02:14, followed by "Accepted password for mgarcia from 203.0.113.9" at 02:14.',
        parts: [
          { p: '(a) Identify the type of password attack, and cite the log evidence. (4.4.D)', model: 'Online brute force: one user (mgarcia), 217 failures from one IP (203.0.113.9) in three minutes.' },
          { p: '(b) Explain why the final log line is the most important one for the security team.', model: '\'Accepted password\' means the adversary got in: the account is compromised and must be contained (lock, reset, check what was accessed).' },
          { p: '(c) Identify two login settings the school should change, and explain how each would have helped. (4.2.D)', model: 'Account lockout after about 5 failures would have stopped the guessing after 5 tries; minimum length 15+ multiplies the guesses needed. Also acceptable: MFA, so a guessed password alone can\'t log in.' }
        ] }
    },
    worksheet: {
      goal: 'Tell password attacks apart from their logs, harden login settings, add MFA, and respond to a compromised account.',
      steps: [
        'Read auth.log: one user, many failures from one IP in minutes = brute force (online).',
        'Spot password spraying: many users, one try each, one source; a lockout threshold of 5 never triggers; watch for an \'Accepted password\' line.',
        'On Windows, failed logins are Security event 4625 and lockouts are 4740; a SIEM can alert on bursts.',
        'Harden login settings: minimum length 15, password history 10, lockout after 5 for 15 minutes (net accounts on Windows; pam_faillock deny=5, unlock_time=900 on Linux); no forced periodic changes.',
        'Add MFA: two or more different factor categories (knowledge, possession, biometric); a password plus a security question is still one factor.',
        'Match patterns: brute force, spraying, default-credential guessing, compromised password (odd place/time), offline attack (no logs; reset all passwords after a hash database theft).',
        'Respond: block the source IP, confirm lockout, reset the password, search for successful logins, turn on MFA, add a SIEM alert.'
      ],
      diagram: { h: 150, boxes: [[10, 10, 190, 56, 'A', 'Brute force: 1 user, many tries'], [10, 86, 190, 56, 'B', 'Spraying: many users, 1 try each'], [280, 46, 140, 58, 'C', 'Portal login'], [500, 6, 160, 40, 'D', 'Lockout after 5'], [500, 56, 160, 40, 'E', 'Length 15+'], [500, 106, 160, 40, 'F', 'MFA (2 factor types)']],
        arrows: [[200, 38, 280, 66], [200, 114, 280, 86], [500, 26, 420, 62], [500, 76, 420, 76], [500, 126, 420, 90]],
        bank: 'Word bank: Brute force: 1 user, many tries · Spraying: many users, 1 try each · Portal login · Lockout after 5 · Length 15+ · MFA (2 factor types)',
        ask: 'Label the boxes. Draw a line from each defense to the attack it stops best. Which defense stops both?' }
    }
  };

  // ---------------- Lab 12 ----------------
  const H = { good: '1b4b965507cb27aaadfa16c6d9d1d6e4a83d8c57ca99dc7946247d97c5c1fa1c', bad: '887cf69b2d0c951b924f1831597276629ef9ecdfb4178146ea0966e08032199c', Hello: '185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969', hello: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824' };
  const cur = s => s.restored || !s.week ? H.good : H.bad;
  L['lab-12'] = {
    unit: 4, num: '12', title: 'Has This File Been Changed?', los: '5.6.D', lessons: ['5.6'],
    video: 'Zu_QRNENf2E', videoAt: '2026-12-18T03:00:00Z',
    lede: 'Final grades are exported to grades.csv a week before report cards print. Record the file\'s hash, store it somewhere safe, check it again a week later, and decide what the result does and does not prove.',
    breakIt: 'A week after teachers finalize grades, one B+ quietly becomes an A+. The file looks normal, has the same name and the same size, and nobody notices until a parent asks why report cards don\'t match the gradebook.',
    howTo: [
      'Open the command line below. Try sha256sum on hello.txt and Hello.txt.',
      'Open Record Hash: hash grades.csv while it is correct and choose where to store the hash.',
      'Open A Week Later: re-hash, compare and decide.',
      'Restore from backup and check again.'
    ],
    sim: {
      type: 'panel', title: 'File Integrity', addr: 'files://westfield/grades/2026-fall/', who: 'Westfield High · IT',
      start: { recorded: '', store: '', week: false, compared: '', restored: false, theftAsk: '', triedCase: 0 },
      pages: [
        { id: 'rec', label: 'Record Hash', desc: 'Record the hash when the file is known to be correct.',
          fields: [
            { type: 'info', label: 'grades.csv', value: 'Finalized by teachers Monday 3:10 PM · 41 bytes' },
            { type: 'button', id: 'rec', text: 'Hash grades.csv now (SHA-256)', ghost: true, run: s => { if (s.week) return 'Too late: the file may already have changed. Record the hash at the moment it is known to be correct.'; s.recorded = H.good; return 'Recorded.'; } },
            { type: 'info', label: 'Recorded hash', value: s => s.recorded ? `<code style="font-size:12px;word-break:break-all">${s.recorded}</code>` : 'Not recorded yet' },
            { type: 'select', k: 'store', label: 'Store the recorded hash', options: [['', 'Choose…'], ['same', 'In grades-hash.txt next to grades.csv'], ['email', 'In an email to all teachers'], ['vault', 'On a separate, protected IT server only IT can write to']] }
          ] },
        { id: 'week', label: 'A Week Later', desc: 'Re-hash with the same algorithm and compare.',
          fields: [
            { type: 'button', id: 'adv', text: 'Skip ahead one week', ghost: true, run: s => { if (!s.recorded) return 'Record the hash first.'; s.week = true; return 'It is now the next Monday, report cards print tomorrow.'; } },
            { type: 'info', label: 'grades.csv now', value: s => s.week ? `<code style="font-size:12px;word-break:break-all">${cur(s)}</code>` : 'Skip ahead first' },
            { type: 'info', label: 'Recorded', value: s => s.recorded ? `<code style="font-size:12px;word-break:break-all">${s.recorded}</code>` : '—' },
            { type: 'ask', k: 'compared', label: 'Was grades.csv altered?', options: ['No: the hashes match', 'Yes: the hashes are different'], answer: v => v === 'Yes: the hashes are different', ok: 'Right: any difference means altered. Investigate and restore from backup.', no: 'Compare the two hashes character by character.' },
            { type: 'button', id: 'restore', text: 'Restore grades.csv from Monday\'s backup', ghost: true, run: s => { if (!s.week) return 'Nothing to restore yet.'; s.restored = true; return 'Restored. Hash it again to confirm.'; } },
            { type: 'ask', k: 'theftAsk', label: 'Logs show a device downloaded grades.csv on Wednesday. After restoring, the hash matches. Is the data safe?', options: ['Yes: a matching hash proves nothing happened', 'Not necessarily: hashes detect alteration, not theft'], answer: v => v === 'Not necessarily: hashes detect alteration, not theft', ok: 'Right: a copy has the same hash. Hashes can\'t say who or when; access logs answer that.', no: 'Would a copied file have a different hash?' }
          ] }
      ],
      termTitle: 'Command line (try sha256sum grades.csv, sha256sum hello.txt Hello.txt, Get-FileHash grades.csv -Algorithm SHA256)', prompt: '$',
      cmds(cmd, s) {
        const c = cmd.trim(), low = c.toLowerCase();
        const file = f => { f = f.replace(/^\.\//, ''); if (f === 'grades.csv') return cur(s); if (f === 'hello.txt') return H.hello; if (f === 'Hello.txt') return H.Hello; if (f === 'grades-copy.csv') return H.good; return null; };
        if (low === 'help' || low === 'ls') return ['grades.csv  grades-copy.csv  hello.txt  Hello.txt', 'Commands: sha256sum <files> · shasum -a 256 <file> · Get-FileHash <file> -Algorithm SHA256 · cat <file>'];
        let m = c.match(/^(?:sha256sum|shasum -a 256)\s+(.+)$/);
        if (m) return m[1].split(/\s+/).map(f => { const h = file(f); if (f === 'hello.txt' || f === 'Hello.txt') s.triedCase |= f === 'hello.txt' ? 1 : 2; return h ? `${h}  ${f}` : `sha256sum: ${f}: No such file or directory`; });
        m = c.match(/^get-filehash\s+(\S+)(?:\s+-algorithm\s+sha256)?$/i);
        if (m) { const h = file(m[1]); return h ? ['Algorithm  Hash', '---------  ----', 'SHA256     ' + h.toUpperCase()] : ['Get-FileHash: Cannot find path']; }
        m = c.match(/^cat\s+(\S+)$/);
        if (m) { if (m[1] === 'hello.txt') return ['hello']; if (m[1] === 'Hello.txt') return ['Hello']; if (/grades/.test(m[1])) return ['student,final', 'ben,A', 'maya,' + (cur(s) === H.bad && m[1] === 'grades.csv' ? 'A+' : 'B+'), 'luis,A-']; }
        return null;
      }
    },
    fixes: [
      { id: 'case', label: 'See that one tiny change gives a completely different hash', area: 'Command line', check: s => s.triedCase === 3, hint: 'Run sha256sum hello.txt Hello.txt in the command line.', why: 'Same input gives the same hash; a tiny change gives a completely different hash (SHA-256 = 64 hex characters).', lesson: '5.6' },
      { id: 'rec', label: 'Record the hash while the file is correct', area: 'Record Hash', check: s => s.recorded === H.good, hint: 'Open Record Hash.', why: 'The recorded hash is the "known good" reference you compare against later.', lesson: '5.6' },
      { id: 'store', label: 'Store the hash somewhere else, protected', area: 'Record Hash', check: s => s.store === 'vault', hint: 'Open Record Hash. Could someone who changes the file also change the hash?', why: 'Keep it separate, so an adversary who changes the file can\'t also update the recorded hash.', lesson: '5.6' },
      { id: 'cmp', label: 'Re-hash a week later and decide', area: 'A Week Later', check: s => s.week && s.compared === 'Yes: the hashes are different', hint: 'Open A Week Later.', why: 'Match = unchanged, any difference = altered.', lesson: '5.6' },
      { id: 'restore', label: 'Restore from backup', area: 'A Week Later', check: s => s.restored, hint: 'Open A Week Later.', why: 'When a hash shows alteration, investigate and restore the known-good file.', lesson: '5.6' },
      { id: 'limit', label: 'Know what a matching hash does not prove', area: 'A Week Later', check: s => s.theftAsk === 'Not necessarily: hashes detect alteration, not theft', hint: 'Open A Week Later.', why: 'Hash verification is retrospective and detects alteration, not theft.', lesson: '5.6' }
    ],
    bonus: [],
    questions: {
      mc: { lo: '5.6.D', stim: '',
        q: 'IT recorded the SHA-256 hash of payroll.xlsx on Monday. On Friday the hash is identical. Logs show an unknown device downloaded the file on Wednesday. Which conclusion is best supported?',
        a: ['The file is safe; nothing happened', 'The file was altered on Wednesday', 'The file was not changed, but it may have been copied', 'The hash algorithm is broken'], c: 2,
        why: 'A matching hash proves the file wasn\'t altered, but hashes detect alteration, not theft; the download suggests it may have been copied.' },
      frq: { lo: '5.6.C, 5.6.D',
        stem: 'Each semester, Westfield exports final grades to grades.csv. IT wants to know whether the file is ever altered between the moment teachers finalize it and the moment report cards print a week later.',
        parts: [
          { p: '(a) Describe the steps IT should follow to check whether grades.csv was altered. (5.6.D)', model: 'Hash the file with SHA-256 when finalized and record it; before printing, re-hash with the same algorithm and compare; match = unchanged, any difference = altered (investigate, restore from backup).' },
          { p: '(b) Explain where IT should store the recorded hash, and why. (5.6.D)', model: 'In a separate, protected location, not next to the file, so an adversary who changes the file can\'t also update the recorded hash.' },
          { p: '(c) Explain one limitation of using hash verification to protect the grades. (5.6.C)', model: 'It detects alteration, not theft (a copy has the same hash); it is retrospective and can\'t show who changed the file or when (access logs answer that).' }
        ] }
    },
    worksheet: {
      goal: 'Use file hashes to check whether data was altered, and know what hashing can and cannot prove.',
      steps: [
        'A hash function turns data of any length into a fixed-length digest; same input -> same hash; a tiny change -> a completely different hash (SHA-256 = 64 hex characters).',
        'Prove it: \'Hello\' and \'hello\' hash completely differently; an exact copy has the identical hash.',
        'Record the hash when the file is known to be correct and store it somewhere else.',
        'Re-hash later with the same algorithm and compare (shasum -c / sha256sum -c): match = unchanged, any difference = altered; investigate and restore from backup.',
        'Commands: Windows Get-FileHash file -Algorithm SHA256; Linux sha256sum file; macOS shasum -a 256 file.',
        'Limits: hash verification is retrospective and detects alteration, not theft; it can\'t say who or when (use access logs). Real-time tools: DLP, honeypot files, automated log analysis.',
        'Hashes protect passwords too: systems store salted hashes, which defeat rainbow tables.'
      ],
      diagram: { h: 140, boxes: [[10, 46, 130, 50, 'A', 'grades.csv (Monday)'], [180, 46, 120, 50, 'B', 'SHA-256'], [340, 6, 150, 50, 'C', 'Recorded hash (separate server)'], [340, 86, 150, 50, 'D', 'Hash a week later'], [530, 46, 130, 50, 'E', 'Compare: match = unchanged']],
        arrows: [[140, 71, 180, 71], [300, 62, 340, 36], [300, 80, 340, 108], [490, 36, 530, 62], [490, 108, 530, 80]],
        bank: 'Word bank: grades.csv (Monday) · SHA-256 · Recorded hash (separate server) · Hash a week later · Compare: match = unchanged',
        ask: 'Label the boxes. Then write one thing a matching hash cannot tell you.' }
    }
  };
})();
