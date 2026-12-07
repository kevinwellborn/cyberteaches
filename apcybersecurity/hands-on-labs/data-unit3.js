/* Hands-On Labs, Unit 3: Firewalls (Labs 6 to 8). Same shape as data.js.
   The exam questions and strong answers are word for word from the Hands-On Lab video build. */
(function () {
  const L = window.HOL_LABS, FW = () => window.HOL_FW;
  const allTests = (lab, page) => s => { const pg = L[lab].sim.pages.find(p => p.id === page); return pg.tests.list.every(t => FW().decide(getRules(s, pg.tests.k), t.pkt).allow === t.allow); };
  const getRules = (s, k) => k.split('.').reduce((a, x) => a && a[x], s) || [];
  const test = (lab, page, n) => s => { const pg = L[lab].sim.pages.find(p => p.id === page), t = pg.tests.list[n]; return FW().decide(getRules(s, pg.tests.k), t.pkt).allow === t.allow; };
  const isDenyAll = r => r && /^deny$/i.test(r.act) && ['proto', 'src', 'dst', 'port', 'remote'].every(k => r[k] == null || /^(any|all)?$/i.test(String(r[k]).trim())) && (!r.dir || /^any$/i.test(r.dir));
  const RCOLS = [
    { key: 'act', label: 'Action', type: 'select', options: ['PERMIT', 'DENY'] }, { key: 'proto', label: 'Protocol', type: 'select', options: ['any', 'TCP', 'UDP'] },
    { key: 'src', label: 'Source', type: 'text', w: 120 }, { key: 'dst', label: 'Destination', type: 'text', w: 110 }, { key: 'port', label: 'Port', type: 'text', w: 60 }
  ];

  // ---------------- Lab 6 ----------------
  const WEB = '10.0.5.10';
  L['lab-6'] = {
    unit: 3, num: '6', title: 'Read and Write Firewall Rules', los: '3.4.B, 3.4.D', lessons: ['3.4'],
    video: '20tSUOrLE2c', videoAt: '2026-12-12T03:00:00Z',
    lede: 'The school\'s web server sits behind a firewall whose rule list was written in a hurry. Read each packet, trace it through the rules, fix the order bugs, and finish with a default deny.',
    breakIt: 'The IT team added a rule to block a network that keeps attacking the school. It does nothing. A broad PERMIT sits above it, and the firewall stops at the first match, so the attacker\'s traffic is allowed before the deny rule is ever checked.',
    howTo: [
      'Open Packets to read a packet header: source, destination, protocol and port.',
      'Open Rules. Trace each test packet top to bottom; the first match decides.',
      'Edit, move, add and delete rules until every test shows the result it should. Rules save as you change them.',
      'End the list with a rule that denies everything else.'
    ],
    sim: {
      type: 'panel', title: 'Firewall', addr: 'https://10.0.0.1/firewall', who: 'Inbound ACL · web server ' + WEB,
      intro: 'Goals for the web server ' + WEB + ': staff PCs (10.0.30.0/24) reach it on HTTPS (443); the IT subnet (10.0.99.0/24) manages it over SSH (22); the attacking network 192.0.2.0/24 gets nothing; nothing else may reach it.',
      start: {
        acl: [
          { act: 'PERMIT', proto: 'TCP', src: 'any', dst: WEB, port: '443' },
          { act: 'DENY', proto: 'any', src: '192.0.2.0/24', dst: 'any', port: 'any' },
          { act: 'PERMIT', proto: 'TCP', src: '10.0.99.0/24', dst: WEB, port: '23' },
          { act: 'PERMIT', proto: 'TCP', src: 'any', dst: WEB, port: '22' }
        ],
        stateful: false, orderAsk: ''
      },
      pages: [
        { id: 'pkt', label: 'Packets', desc: 'Every packet header carries the same four facts a rule can check.',
          fields: [
            { type: 'pre', label: 'A packet header', value: 'Source IP ........ 10.0.30.44   (a staff PC)\nDestination IP ... 10.0.5.10    (the web server)\nProtocol ......... TCP\nPort ............. 443          (HTTPS)' },
            { type: 'info', label: 'Common ports', value: '443 HTTPS · 80 HTTP · 22 SSH · 23 Telnet' },
            { type: 'ask', k: 'orderAsk', label: 'A packet matches rule 2 and rule 5. Which rule decides what happens?', options: ['Rule 2', 'Rule 5', 'Both', 'Neither'], answer: v => v === 'Rule 2', ok: 'Right: rules are checked top to bottom and the first match decides.', no: 'The firewall stops at the first rule that matches.' }
          ] },
        { id: 'rules', label: 'Rules', desc: 'Inbound rules for traffic to the web server. Use any for "match anything".',
          newRule: { act: 'DENY', proto: 'any', src: 'any', dst: 'any', port: 'any' },
          fields: [{ type: 'rules', k: 'acl', cols: RCOLS }],
          tests: { k: 'acl', list: [
            { label: 'Staff PC 10.0.30.44 → ' + WEB + ', TCP 443', pkt: { proto: 'TCP', src: '10.0.30.44', dst: WEB, port: 443 }, allow: true },
            { label: 'IT laptop 10.0.99.5 → ' + WEB + ', TCP 22 (SSH)', pkt: { proto: 'TCP', src: '10.0.99.5', dst: WEB, port: 22 }, allow: true },
            { label: 'Attacker 192.0.2.77 → ' + WEB + ', TCP 443', pkt: { proto: 'TCP', src: '192.0.2.77', dst: WEB, port: 443 }, allow: false },
            { label: 'IT laptop 10.0.99.5 → ' + WEB + ', TCP 23 (Telnet)', pkt: { proto: 'TCP', src: '10.0.99.5', dst: WEB, port: 23 }, allow: false },
            { label: 'Stranger 203.0.113.9 → ' + WEB + ', TCP 22 (SSH)', pkt: { proto: 'TCP', src: '203.0.113.9', dst: WEB, port: 22 }, allow: false },
            { label: 'Stranger 203.0.113.9 → ' + WEB + ', TCP 443', pkt: { proto: 'TCP', src: '203.0.113.9', dst: WEB, port: 443 }, allow: false }
          ] } },
        { id: 'state', label: 'Stateful', desc: 'Replies to requests that started inside.',
          fields: [
            { type: 'toggle', k: 'stateful', label: 'Stateful inspection', text: 'Remember outgoing requests and allow only matching replies' },
            { type: 'note', value: 'A stateless firewall needs broad reply rules (for example, allow all TCP from high ports), which attackers can abuse. A stateful one remembers requests and lets in only the matching replies.' }
          ] }
      ]
    },
    fixes: [
      { id: 't0', label: 'Staff PCs reach the server on HTTPS', area: 'Rules', check: test('lab-6', 'rules', 0),
        hint: 'Open Rules. Is there a PERMIT for TCP 443 from 10.0.30.0/24?', why: 'Write rules from goals: staff HTTPS is a goal, so it gets its own PERMIT.', lesson: '3.4' },
      { id: 't1', label: 'The IT subnet manages the server over SSH', area: 'Rules', check: test('lab-6', 'rules', 1),
        hint: 'Open Rules.', why: 'SSH (22) is encrypted remote management, allowed only from the IT subnet.', lesson: '3.4' },
      { id: 't2', label: 'The attacking network is blocked, even on HTTPS', area: 'Rules', check: test('lab-6', 'rules', 2),
        hint: 'Open Rules. The deny for 192.0.2.0/24 is below a rule that already matched. Specific deny rules go above broad permit rules.', why: 'The first match decides, so a specific deny below a broad permit never runs: an order bug.', lesson: '3.4' },
      { id: 't3', label: 'Telnet is blocked', area: 'Rules', check: test('lab-6', 'rules', 3),
        hint: 'Open Rules. Someone allowed port 23.', why: 'Telnet sends passwords in plain text. It is not one of the goals, so it stays closed.', lesson: '3.4' },
      { id: 't45', label: 'Strangers on the internet get nothing', area: 'Rules', check: s => test('lab-6', 'rules', 4)(s) && test('lab-6', 'rules', 5)(s),
        hint: 'Open Rules. "any" as the source means the whole internet.', why: 'Only the sources named in the goals may connect. Everything else is blocked.', lesson: '3.4' },
      { id: 'deny', label: 'End with a default deny rule', area: 'Rules', check: s => isDenyAll(s.acl[s.acl.length - 1]),
        hint: 'Open Rules. The last rule should be DENY any any any any.', why: 'Traffic that matches no rule is blocked, so anything forgotten stays closed.', lesson: '3.4' }
    ],
    bonus: [
      { id: 'order', label: 'Answer: which rule decides?', check: s => s.orderAsk === 'Rule 2', why: 'Rules are checked top to bottom; later rules are never checked.', lesson: '3.4' },
      { id: 'stateful', label: 'Turn on stateful inspection', check: s => s.stateful, why: 'A stateful firewall remembers requests and allows only matching replies.', lesson: '3.4' },
      { id: 'tight', label: 'Use four rules or fewer', check: s => allTests('lab-6', 'rules')(s) && s.acl.length <= 4, why: 'Short, specific rule lists are easier to audit and leave fewer mistakes.', lesson: '3.4' }
    ],
    questions: {
      mc: { lo: '3.4.B',
        stim: 'Inbound ACL:\n  1 PERMIT TCP any -> 10.0.5.10 port 80\n  2 DENY any 192.0.2.0/24 -> any\n  3 PERMIT TCP 198.51.100.0/24 -> 10.0.5.10 port 22\n  4 DENY any any',
        q: 'Traffic from 192.0.2.77 goes to 10.0.5.10 on TCP port 80. What happens?',
        a: ['Rule 1 permits it', 'Rule 2 denies it', 'Rule 4 denies it', 'No rule matches, so it is permitted'],
        c: 0,
        why: 'Rule 1 is the first match, so rules 2-4 are never checked. Rule 2 would deny the network but comes too late (an order bug). Traffic matching no rule would be blocked by the implicit deny.' },
      frq: { lo: '3.4.B, 3.4.D',
        stem: 'A library wants these inbound rules for its catalog server (10.0.40.20): staff PCs on 10.0.30.0/24 may reach it on HTTPS (443); the IT laptop at 10.0.99.5 may manage it over SSH (22); no other traffic may reach it.',
        parts: [
          { p: '(a) Write an ordered rule list (action, protocol, source, destination, port) that meets these goals. (3.4.D)',
            model: '1 PERMIT TCP 10.0.30.0/24 -> 10.0.40.20 port 443; 2 PERMIT TCP 10.0.99.5 -> 10.0.40.20 port 22; 3 DENY any any any.' },
          { p: '(b) Explain why the order of firewall rules matters, using an example from your list or a mistake someone could make. (3.4.B)',
            model: 'The firewall stops at the first matching rule; if the deny-all rule were first, staff HTTPS would be blocked and rules 1-2 would never run.' },
          { p: '(c) Explain what a default deny (implicit deny) rule does and why it is safer than allowing everything except listed threats. (3.4.B)',
            model: 'Traffic that matches no rule is blocked, so anything forgotten stays closed; allow-all leaves every forgotten port open.' }
        ] }
    },
    worksheet: {
      goal: 'Read packet headers, trace traffic through an ordered firewall rule list, fix order bugs, and write rules from goals ending in a default deny.',
      steps: [
        'Read the packet header: source IP, destination IP, protocol, port (443 HTTPS, 22 SSH, 23 Telnet, 80 HTTP).',
        'A rule has a direction (inbound/outbound), criteria (IP, port, service or application) and an action (permit/deny); the ordered list is an ACL.',
        'Trace traffic: rules are checked top to bottom and the first match decides; later rules are never checked.',
        'Fix order bugs: specific deny rules go above broad permit rules; re-test after every change.',
        'End with a default deny (implicit deny): traffic that matches no rule is blocked.',
        'Write rules from goals (staff HTTPS, IT SSH from the IT subnet, nothing else) and test what should and shouldn\'t work.',
        'Use outbound rules too; a stateful firewall remembers requests and allows only matching replies, while a stateless one needs broad reply rules.'
      ],
      diagram: { h: 150, boxes: [[10, 8, 150, 40, 'A', 'Staff PCs 10.0.30.0/24'], [10, 56, 150, 40, 'B', 'IT subnet 10.0.99.0/24'], [10, 104, 150, 40, 'C', 'Attacker 192.0.2.0/24'], [260, 46, 150, 58, 'D', 'Firewall (ordered rules, first match)'], [510, 50, 150, 50, 'E', 'Web server 10.0.5.10']],
        arrows: [[160, 28, 260, 62], [160, 76, 260, 76], [160, 124, 260, 90], [410, 75, 510, 75]],
        bank: 'Word bank: Staff PCs 10.0.30.0/24 · IT subnet 10.0.99.0/24 · Attacker 192.0.2.0/24 · Firewall (ordered rules, first match) · Web server 10.0.5.10',
        ask: 'Label the boxes. On each arrow, write the port that should get through (or X if nothing should). Then write your rule list in order on the back.' }
    }
  };

  // ---------------- Lab 7 ----------------
  const SCAN = ['2026-11-29 01:02:11 DENY TCP 198.51.100.23:51544 -> 203.0.113.10:21', '2026-11-29 01:02:11 DENY TCP 198.51.100.23:51545 -> 203.0.113.10:22', '2026-11-29 01:02:11 DENY TCP 198.51.100.23:51546 -> 203.0.113.10:23', '2026-11-29 01:02:12 DENY TCP 198.51.100.23:51547 -> 203.0.113.10:25', '…  412 more lines from 198.51.100.23, ports 26 to 3389, in 9 seconds  …', '2026-11-29 01:02:20 DENY TCP 198.51.100.23:51960 -> 203.0.113.10:3389', '2026-11-29 07:45:10 ALLOW TCP 10.0.10.21:50110 -> 142.250.72.14:443'];
  L['lab-7'] = {
    unit: 3, num: '7', title: 'Where the Firewall Goes', los: '3.4.A, 3.4.C', lessons: ['3.4', '3.3'],
    video: 'ziTvWyF2bn0', videoAt: '2026-12-13T03:00:00Z',
    lede: 'A clinic has one firewall and one flat network, and its public appointment website keeps getting attacked. Choose the right type of firewall for each spot, move the website into a screened subnet, and read the firewall log.',
    breakIt: 'The clinic\'s appointment website sits on the same network as the patient-records server. When an attacker breaks into the website, the next machine over holds every patient\'s records, and nothing between them checks the traffic.',
    howTo: [
      'Open Network Map and decide where the website server goes.',
      'Open Edge Firewall and pick the firewall type, then turn on the features that type makes possible.',
      'Open Segments and set a firewall and rule for each boundary.',
      'Open Firewall Log and identify what one source is doing.'
    ],
    sim: {
      type: 'panel', title: 'Network Designer', addr: 'https://10.0.0.5/design', who: 'Riverside Clinic',
      intro: 'Riverside Clinic: staff PCs, guest WiFi, the patient-records server and a public appointment website all share one flat network behind a single firewall at the internet edge.',
      start: {
        web: 'internal', inner: false, edge: 'stateless', ips: false, appBlock: false,
        seg: { records: 'none', guest: 'none' }, deny: false, scanAsk: '', home: 'stateless'
      },
      pages: [
        { id: 'map', label: 'Network Map', desc: 'Where each server lives.',
          fields: [
            { type: 'select', k: 'web', label: 'Appointment website server', options: [['internal', 'Internal network, next to patient records'], ['dmz', 'Screened subnet (DMZ) between the internet and the internal network'], ['guest', 'Guest WiFi segment']] },
            { type: 'toggle', k: 'inner', label: 'Internal firewall', text: 'Add a second firewall between the screened subnet and the internal network (almost nothing inward)' },
            { type: 'pre', label: 'Layout', value: s => `Internet\n   |\n[Edge firewall: ${s.edge.toUpperCase()}]\n   |\n${s.web === 'dmz' ? '[Screened subnet: appointment website]\n   |\n' + (s.inner ? '[Internal firewall]\n   |\n' : '   (no internal firewall)\n   |\n') : ''}Internal network: staff PCs, patient records${s.web === 'internal' ? ', appointment website' : ''}\nGuest WiFi${s.web === 'guest' ? ': appointment website' : ''}` }
          ] },
        { id: 'edge', label: 'Edge Firewall', desc: 'The firewall between the clinic and the internet.',
          fields: [
            { type: 'select', k: 'edge', label: 'Type', options: [['stateless', 'Stateless (checks each packet header, no memory)'], ['stateful', 'Stateful (tracks connections, SPI)'], ['ngfw', 'Next-generation firewall (NGFW)']] },
            { type: 'toggle', k: 'ips', label: 'Intrusion prevention', text: 'Stop exploit attempts in progress (NGFW only)' },
            { type: 'toggle', k: 'appBlock', label: 'Application filtering', text: 'Block the GameApp application even on port 443 (NGFW only)' },
            { type: 'toggle', k: 'deny', label: 'Default deny', text: 'Block anything no rule allows' }
          ],
          onSave: s => { if (s.edge !== 'ngfw' && (s.ips || s.appBlock)) { s.ips = false; s.appBlock = false; return { text: 'Saved, but that firewall type cannot do intrusion prevention or filter by application, so those were turned off.', ok: false }; } return null; } },
        { id: 'seg', label: 'Segments', desc: 'A firewall at every segment boundary, with rules tailored to that segment.',
          fields: [
            { type: 'select', k: 'seg.records', label: 'Patient-records segment', options: [['none', 'No firewall'], ['any', 'Firewall: allow anyone inside'], ['staff', 'Firewall: staff PCs only, on the required ports']] },
            { type: 'select', k: 'seg.guest', label: 'Guest WiFi segment', options: [['none', 'No firewall'], ['web', 'Firewall: outbound web only, nothing internal'], ['all', 'Firewall: allow everything']] },
            { type: 'select', k: 'home', label: 'For comparison: a staff member\'s home router', help: 'Choose the right type for each location.', options: [['stateless', 'Stateless'], ['stateful', 'Stateful (SPI)'], ['ngfw', 'NGFW']] }
          ] },
        { id: 'log', label: 'Firewall Log', desc: 'Edge firewall log, oldest first.',
          fields: [
            { type: 'pre', value: SCAN.join('\n') },
            { type: 'ask', k: 'scanAsk', label: 'What is 198.51.100.23 doing?', options: ['Downloading a large file', 'A port scan', 'Normal web browsing', 'Sending email'], answer: v => v === 'A port scan', ok: 'Right: one source hitting hundreds of ports in seconds is a port scan, and default deny blocks it.', no: 'Look at the destination ports and the times.' }
          ] }
      ]
    },
    fixes: [
      { id: 'dmz', label: 'Put the website in a screened subnet', area: 'Network Map', check: s => s.web === 'dmz',
        hint: 'Open Network Map. The website must accept traffic from anyone. Where would a break-in do the least harm?', why: 'A compromise lands in the screened subnet (DMZ), not next to patient records.', lesson: '3.3' },
      { id: 'inner', label: 'Add the internal firewall behind the screened subnet', area: 'Network Map', check: s => s.web === 'dmz' && s.inner,
        hint: 'Open Network Map. A screened subnet has a firewall on each side.', why: 'The external firewall lets 443 in; the internal firewall lets almost nothing inward.', lesson: '3.4' },
      { id: 'ngfw', label: 'Use a next-generation firewall at the internet edge', area: 'Edge Firewall', check: s => s.edge === 'ngfw',
        hint: 'Open Edge Firewall. Which type can look inside traffic and stop exploits?', why: 'An NGFW adds intrusion prevention, deep packet inspection and filtering by application.', lesson: '3.4' },
      { id: 'ips', label: 'Turn on intrusion prevention', area: 'Edge Firewall', check: s => s.edge === 'ngfw' && s.ips,
        hint: 'Open Edge Firewall. It needs the right firewall type first.', why: 'Intrusion prevention can stop exploit attempts against the website in progress.', lesson: '3.4' },
      { id: 'deny', label: 'Turn on default deny at the edge', area: 'Edge Firewall', check: s => s.deny,
        hint: 'Open Edge Firewall.', why: 'Anything no rule allows is blocked, including port scans.', lesson: '3.4' },
      { id: 'records', label: 'Allow only staff into the patient-records segment', area: 'Segments', check: s => s.seg.records === 'staff',
        hint: 'Open Segments.', why: 'The records segment allows only staff on required ports, so guest devices cannot reach it.', lesson: '3.4' },
      { id: 'guest', label: 'Give guests outbound web only', area: 'Segments', check: s => s.seg.guest === 'web',
        hint: 'Open Segments.', why: 'Guests need the internet and nothing internal.', lesson: '3.4' },
      { id: 'scan', label: 'Identify the attack in the log', area: 'Firewall Log', check: s => s.scanAsk === 'A port scan',
        hint: 'Open Firewall Log.', why: 'One source hitting hundreds of ports in seconds is a port scan.', lesson: '3.4' }
    ],
    bonus: [
      { id: 'app', label: 'Block the game app without blocking HTTPS', check: s => s.edge === 'ngfw' && s.appBlock, why: 'Only an NGFW filters by application type; stateless and stateful firewalls see only port 443.', lesson: '3.4' },
      { id: 'home', label: 'Pick the right firewall for a home router', check: s => s.home === 'stateful', why: 'Stateful (SPI) at home, NGFW at the edge of a school or clinic, simple ACLs between internal subnets.', lesson: '3.4' }
    ],
    questions: {
      mc: { lo: '3.4.A',
        stim: '',
        q: 'A school wants to block one game app that uses port 443 while still allowing normal HTTPS websites. Which can do this?',
        a: ['A stateless firewall', 'A stateful firewall', 'A next-generation firewall', 'Port security on the switch'],
        c: 2,
        why: 'An NGFW filters by application type. Stateless and stateful firewalls only see port 443 for both; port security limits MAC addresses per switch port and is not a firewall.' },
      frq: { lo: '3.4.A, 3.4.C',
        stem: 'A clinic has one firewall at the internet edge and one flat network behind it: staff PCs, guest Wi-Fi, the patient-records server, and a public appointment website all share it. Attackers have recently tried to exploit the website.',
        parts: [
          { p: '(a) Identify where the appointment website server should be placed, and explain why. (3.4.C)',
            model: 'In a screened subnet (DMZ) between the internet and the internal network: it must accept traffic from anyone, so a compromise lands there, not next to patient records.' },
          { p: '(b) Determine where the clinic should place firewalls after segmenting its network, and justify one placement. (3.4.C)',
            model: 'External and internal firewalls around the screened subnet plus a firewall per segment; e.g. the records segment allows only staff on required ports, so guest devices can\'t reach it.' },
          { p: '(c) Identify which type of firewall would best protect the internet edge, and explain one feature that makes it a good choice. (3.4.A)',
            model: 'An NGFW: intrusion prevention can stop exploit attempts in progress (also: deep packet inspection, filtering by application).' }
        ] }
    },
    worksheet: {
      goal: 'Choose the right firewall type for each location, put public servers in a screened subnet, and place a firewall at every segment boundary.',
      steps: [
        'Stateless firewall: filters each packet by its header (IP, port, protocol); no memory; needs broad rules for replies.',
        'Stateful firewall (dynamic packet filtering, e.g. SPI on a home router): tracks connections and lets in only matching replies.',
        'NGFW: stateless + stateful plus intrusion prevention, deep packet inspection and filtering by application (can block a game on port 443 while allowing HTTPS).',
        'Put public-facing servers in a screened subnet (DMZ) with an external firewall (443/25 in) and an internal firewall (almost nothing inward).',
        'Place a firewall at every segment boundary and tailor rules to each segment (servers: staff only; students/guests: outbound web only).',
        'Read the firewall log: one source hitting hundreds of ports in seconds is a port scan; default deny blocks it.',
        'Choose the right type per location: stateful at home, NGFW at the school edge, simple ACLs between internal subnets.'
      ],
      diagram: { h: 160, boxes: [[10, 60, 100, 40, 'A', 'Internet'], [140, 54, 120, 52, 'B', 'External firewall (NGFW)'], [290, 54, 120, 52, 'C', 'Screened subnet: website'], [440, 54, 110, 52, 'D', 'Internal firewall'], [580, 8, 80, 60, 'E', 'Staff + records'], [580, 92, 80, 60, 'F', 'Guest WiFi']],
        arrows: [[110, 80, 140, 80], [260, 80, 290, 80], [410, 80, 440, 80], [550, 70, 580, 40], [550, 90, 580, 120]],
        bank: 'Word bank: Internet · External firewall (NGFW) · Screened subnet: website · Internal firewall · Staff + records · Guest WiFi',
        ask: 'Label the boxes. Next to each firewall, write its type and one rule.' }
    }
  };

  // ---------------- Lab 8 ----------------
  const HCOLS = [
    { key: 'dir', label: 'Direction', type: 'select', options: ['IN', 'OUT', 'ANY'] }, { key: 'act', label: 'Action', type: 'select', options: ['ALLOW', 'DENY'] },
    { key: 'proto', label: 'Protocol', type: 'select', options: ['any', 'TCP', 'UDP'] }, { key: 'port', label: 'Port', type: 'text', w: 60 }, { key: 'remote', label: 'Remote address', type: 'text', w: 120 },
    { key: 'note', label: 'Note', type: 'text', w: 140 }
  ];
  const ufwStatus = u => !u.enabled ? ['Status: inactive'] : ['Status: active', 'Default: ' + (u.defIn ? 'deny' : 'allow') + ' (incoming), allow (outgoing)', '', 'To                         Action      From', '--                         ------      ----']
    .concat(u.ssh === 'it' ? ['22/tcp                     ALLOW IN    10.0.99.0/24'] : u.ssh === 'any' ? ['22/tcp                     ALLOW IN    Anywhere'] : [])
    .concat(u.ftpOut ? ['21/tcp                     DENY OUT    Anywhere'] : []);
  L['lab-8'] = {
    unit: 3, num: '8', title: "Turn On Your Device's Firewall", los: '4.3.C, 4.3.D', lessons: ['4.3'],
    video: '6tpp6lSvze8', videoAt: '2026-12-14T03:00:00Z',
    lede: 'A district HR laptop holds Social Security numbers and salaries. Harden it finding by finding: the Windows firewall and its rules, updates and anti-malware, then a Linux server with ufw and a Mac.',
    breakIt: 'A vendor added one firewall rule to make their software "just work": allow all inbound traffic from anywhere. It sits at the top of the list, so every deny rule below it never runs. The firewall looks on, but it is effectively off.',
    howTo: [
      'Open Windows Firewall: turn on every profile and fix the rule list. Check the test table.',
      'Open Updates: update anti-malware signatures, run a full scan, install patches and turn on automatic updates.',
      'Open the Linux command line below and set up ufw.',
      'Open Mac and turn on its firewall.'
    ],
    sim: {
      type: 'panel', title: 'Device Security', addr: 'https://endpoint.district.example/hr-laptop-07', who: 'HR-LAPTOP-07 and FILES-LINUX-02',
      intro: 'HR-LAPTOP-07 report: anti-malware signatures updated 147 days ago, never fully scanned; 12 security patches pending (3 critical); host firewall rule 1 added by a vendor. The Linux server FILES-LINUX-02 has no host firewall yet. The IT subnet is 10.0.99.0/24.',
      start: {
        prof: { domain: true, priv: true, pub: false },
        rules: [
          { dir: 'IN', act: 'ALLOW', proto: 'any', port: 'any', remote: 'any', note: 'added by vendor' },
          { dir: 'IN', act: 'DENY', proto: 'TCP', port: '3389', remote: 'any', note: 'remote desktop' },
          { dir: 'OUT', act: 'ALLOW', proto: 'any', port: 'any', remote: 'any', note: '' },
          { dir: 'ANY', act: 'DENY', proto: 'any', port: 'any', remote: 'any', note: 'default deny' }
        ],
        av: { sigDays: 147, scanned: false }, patches: 12, autoUpd: false,
        ufw: { enabled: false, defIn: false, ssh: 'none', ftpOut: false },
        mac: { fw: false, stealth: false }
      },
      pages: [
        { id: 'win', label: 'Windows Firewall', desc: 'Windows Security › Firewall &amp; network protection. A host-based firewall is software on one device and protects it anywhere.',
          newRule: { dir: 'IN', act: 'DENY', proto: 'TCP', port: 'any', remote: 'any', note: '' },
          fields: [
            { type: 'toggle', k: 'prof.domain', label: 'Domain network', text: 'Firewall on' },
            { type: 'toggle', k: 'prof.priv', label: 'Private network', text: 'Firewall on' },
            { type: 'toggle', k: 'prof.pub', label: 'Public network', text: 'Firewall on' },
            { type: 'rules', k: 'rules', label: 'Rules (checked in order)', cols: HCOLS }
          ],
          tests: { k: 'rules', list: [
            { label: 'Inbound remote desktop, TCP 3389, from the internet', pkt: { dir: 'IN', proto: 'TCP', port: 3389, remote: '198.51.100.40' }, allow: false },
            { label: 'Inbound file sharing, TCP 445, from the internet', pkt: { dir: 'IN', proto: 'TCP', port: 445, remote: '198.51.100.40' }, allow: false },
            { label: 'Outbound FTP upload, TCP 21, to a server online', pkt: { dir: 'OUT', proto: 'TCP', port: 21, remote: '203.0.113.50' }, allow: false },
            { label: 'Outbound HTTPS website, TCP 443', pkt: { dir: 'OUT', proto: 'TCP', port: 443, remote: '142.250.72.14' }, allow: true }
          ] } },
        { id: 'upd', label: 'Updates', desc: 'Patch fast: the danger window is the time between a patch\'s release and its install.',
          fields: [
            { type: 'info', label: 'Anti-malware signatures', value: s => s.av.sigDays === 0 ? '<b style="color:#1E7B4A">Up to date (today)</b>' : `<b style="color:#B3392B">${s.av.sigDays} days old</b>` },
            { type: 'button', id: 'sig', text: 'Update signatures', ghost: true, run: s => { s.av.sigDays = 0; return 'Signatures updated.'; } },
            { type: 'info', label: 'Full scan', value: s => s.av.scanned ? '<b style="color:#1E7B4A">Completed: no threats found</b>' : 'Never run' },
            { type: 'button', id: 'scan', text: 'Run a full scan', ghost: true, run: s => { if (s.av.sigDays) return 'Update the signatures first, or the scan misses newer malware.'; s.av.scanned = true; return 'Full scan complete.'; } },
            { type: 'info', label: 'Security patches', value: s => s.patches ? `<b style="color:#B3392B">${s.patches} pending (3 critical)</b>` : '<b style="color:#1E7B4A">All installed</b>' },
            { type: 'button', id: 'patch', text: 'Install patches and restart', ghost: true, run: s => { s.patches = 0; return 'Patches installed. The laptop restarted.'; } },
            { type: 'toggle', k: 'autoUpd', label: 'Automatic updates', text: 'Install updates automatically' }
          ] },
        { id: 'mac', label: 'Mac', desc: 'System Settings › Network › Firewall on a teacher\'s Mac.',
          fields: [
            { type: 'toggle', k: 'mac.fw', label: 'Firewall', text: 'Application Firewall on' },
            { type: 'toggle', k: 'mac.stealth', label: 'Stealth mode', text: 'Do not answer pings or connection probes' }
          ] }
      ],
      termTitle: 'Linux command line on FILES-LINUX-02 (try sudo ufw status verbose)', prompt: 'it@files-linux-02:~$',
      cmds(cmd, s) {
        const c = cmd.trim().replace(/\s+/g, ' ').toLowerCase().replace(/^sudo /, ''), u = s.ufw;
        if (c === 'help') return ['ufw status verbose · ufw default deny incoming · ufw allow from 10.0.99.0/24 to any port 22 proto tcp · ufw deny out 21 · ufw enable · apt update · apt upgrade'];
        if (c === 'ufw status' || c === 'ufw status verbose') return ufwStatus(u);
        if (c === 'ufw default deny incoming') { u.defIn = true; return ["Default incoming policy changed to 'deny'", '(be sure to update your rules accordingly)']; }
        if (c === 'ufw default allow incoming') { u.defIn = false; return ["Default incoming policy changed to 'allow'"]; }
        if (/^ufw allow from 10\.0\.99\.0\/24 to any port 22( proto tcp)?$/.test(c)) { u.ssh = 'it'; return ['Rule added']; }
        if (/^ufw allow (22|ssh)(\/tcp)?$/.test(c)) { u.ssh = 'any'; return ['Rule added', 'Note: this allows SSH from anywhere, not just the IT subnet.']; }
        if (/^ufw deny out 21(\/tcp)?$/.test(c)) { u.ftpOut = true; return ['Rule added']; }
        if (c === 'ufw enable') { u.enabled = true; return ['Firewall is active and enabled on system startup']; }
        if (c === 'ufw disable') { u.enabled = false; return ['Firewall stopped and disabled on system startup']; }
        if (c === 'apt update') return ['Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease', 'Reading package lists... Done', '7 packages can be upgraded.'];
        if (c === 'apt upgrade' || c === 'apt upgrade -y') { s.linuxUpg = true; return ['Calculating upgrade... Done', '7 upgraded, 0 newly installed, 0 to remove.']; }
        return null;
      }
    },
    fixes: [
      { id: 'prof', label: 'Turn on all three firewall profiles', area: 'Windows Firewall', check: s => s.prof.domain && s.prof.priv && s.prof.pub,
        hint: 'Open Windows Firewall. One profile is off, and it is the one used at coffee shops.', why: 'The Public profile is the one in use on untrusted networks, so it matters most.', lesson: '4.3' },
      { id: 'rdp', label: 'Block remote desktop from the internet', area: 'Windows Firewall', check: test('lab-8', 'win', 0),
        hint: 'Open Windows Firewall. Rule 1 matches every inbound packet before rule 2 is checked. Remove it or move the deny above it.', why: 'First match wins: an allow-all rule at the top turns the firewall off.', lesson: '4.3' },
      { id: 'smb', label: 'Block inbound file sharing (TCP 445)', area: 'Windows Firewall', check: test('lab-8', 'win', 1),
        hint: 'Open Windows Firewall and check the test table.', why: 'File sharing from outside is a common way for worms to spread.', lesson: '4.3' },
      { id: 'ftp', label: 'Block outbound FTP (TCP 21) to limit exfiltration', area: 'Windows Firewall', check: s => test('lab-8', 'win', 2)(s) && test('lab-8', 'win', 3)(s),
        hint: 'Open Windows Firewall. Add an OUT DENY for TCP 21 above the outbound allow, and keep HTTPS working.', why: 'Outbound rules limit how stolen data can leave the device.', lesson: '4.3' },
      { id: 'av', label: 'Update anti-malware signatures and run a full scan', area: 'Updates', check: s => s.av.sigDays === 0 && s.av.scanned,
        hint: 'Open Updates.', why: 'Signatures let anti-malware recognize known malicious files. Old signatures miss newer malware.', lesson: '4.3' },
      { id: 'patch', label: 'Install patches and turn on automatic updates', area: 'Updates', check: s => !s.patches && s.autoUpd,
        hint: 'Open Updates.', why: 'Patches remove known vulnerabilities that adversaries already know how to exploit.', lesson: '4.3' },
      { id: 'ufw1', label: 'Linux: deny incoming by default and enable ufw', area: 'Linux command line', check: s => s.ufw.enabled && s.ufw.defIn,
        hint: 'Open the Linux command line below: sudo ufw default deny incoming, then sudo ufw enable.', why: 'Default deny means anything you forgot stays closed.', lesson: '4.3' },
      { id: 'ufw2', label: 'Linux: SSH only from the IT subnet, and deny outbound FTP', area: 'Linux command line', check: s => s.ufw.ssh === 'it' && s.ufw.ftpOut,
        hint: 'sudo ufw allow from 10.0.99.0/24 to any port 22 proto tcp, then sudo ufw deny out 21. Check with sudo ufw status verbose.', why: 'Management access only from where admins actually work.', lesson: '4.3' },
      { id: 'mac', label: 'Mac: turn on the firewall and stealth mode', area: 'Mac', check: s => s.mac.fw && s.mac.stealth,
        hint: 'Open Mac.', why: 'Stealth mode stops the Mac from answering scans that look for targets.', lesson: '4.3' }
    ],
    bonus: [
      { id: 'linupd', label: 'Linux: install updates with apt', check: s => !!s.linuxUpg, why: 'Patching applies to servers too: apt update, then apt upgrade.', lesson: '4.3' },
      { id: 'short', label: 'Keep the Windows rule list to four rules or fewer', check: s => s.rules.length <= 4 && L['lab-8'].sim.pages[0].tests.list.every(t => FW().decide(s.rules, t.pkt).allow === t.allow), why: 'Fewer, clearer rules are easier to audit.', lesson: '4.3' }
    ],
    questions: {
      mc: { lo: '4.3.D',
        stim: 'A laptop\'s host firewall rules (checked in order):\n  1 IN ALLOW all from any (added by vendor)\n  2 IN DENY TCP 3389 from any\n  3 OUT ALLOW all to any\n  4 ANY DENY all',
        q: 'Remote desktop connections (TCP 3389) from the internet still reach the laptop. Why?',
        a: ['Host firewalls cannot block inbound traffic', 'Rule 1 allows all inbound traffic before rule 2 is checked', 'Rule 4 allows anything rule 2 missed', 'Outbound rule 3 lets the connection in'],
        c: 1,
        why: 'First match wins: rule 1 matches all inbound traffic, so rule 2 never runs. A is false; rule 4 denies; rule 3 is outbound. Fix: remove rule 1 or move the deny above it.' },
      frq: { lo: '4.3.B, 4.3.C, 4.3.D',
        stem: 'A district HR laptop holds employee Social Security numbers and salaries. Its report shows: anti-malware signatures updated 147 days ago, never fully scanned; 12 security patches pending (3 critical); host firewall rule 1 (added by a vendor): IN ALLOW all from any.',
        parts: [
          { p: '(a) Explain why both updating anti-malware signatures and installing patches are needed. (4.3.B, 4.3.C)',
            model: 'Signatures let anti-malware recognize known malicious files; patches remove known vulnerabilities. Old signatures miss newer malware; missing patches leave holes adversaries already know how to exploit.' },
          { p: '(b) Explain why host firewall rule 1 is a problem. (4.3.D)',
            model: 'It allows every inbound connection from anywhere, and the first match wins, so no later deny rule runs: the firewall is effectively off.' },
          { p: '(c) Write two host firewall rules for this laptop, and explain the purpose of each. (4.3.D)',
            model: 'IN DENY TCP 445 and 3389 from any (no file sharing or remote desktop from outside); OUT DENY TCP 21 to any (limits exfiltration by FTP). Also acceptable: allow admin/SSH only from the IT subnet; end with default deny.' }
        ] }
    },
    worksheet: {
      goal: 'Harden a device with its host-based firewall, patches and anti-malware, on Windows, Linux and Mac.',
      steps: [
        'Know the difference: a network firewall protects a network or segment; a host-based firewall is software on one device, follows ordered ACL rules (first match), and protects it anywhere.',
        'Windows: turn on all three profiles (Domain, Private, Public) with Set-NetFirewallProfile or Windows Security > Firewall & network protection.',
        'Windows: write rules, e.g. block inbound TCP 445 (file sharing) and block outbound TCP 21 (FTP) to limit exfiltration.',
        'Linux: ufw default deny incoming; allow SSH only from the IT subnet; deny outbound FTP; enable; check with ufw status verbose.',
        'Mac: turn on the Application Firewall and stealth mode (System Settings > Network > Firewall).',
        'Patch fast (the danger window between patch release and install); turn on automatic updates (apt update/upgrade, Windows Update).',
        'Harden a device finding by finding: finding -> layer (policy, patching, anti-malware, host firewall) -> fix.'
      ],
      diagram: { h: 150, boxes: [[10, 50, 130, 50, 'A', 'Internet / coffee shop WiFi'], [190, 50, 130, 50, 'B', 'Network firewall'], [370, 6, 140, 40, 'C', 'Host firewall'], [370, 56, 140, 40, 'D', 'Patches + auto updates'], [370, 106, 140, 40, 'E', 'Anti-malware signatures'], [560, 50, 100, 50, 'F', 'HR laptop']],
        arrows: [[140, 75, 190, 75], [320, 70, 370, 26], [320, 75, 370, 76], [320, 80, 370, 126], [510, 26, 560, 66], [510, 76, 560, 76], [510, 126, 560, 86]],
        bank: 'Word bank: Internet / coffee shop WiFi · Network firewall · Host firewall · Patches + auto updates · Anti-malware signatures · HR laptop',
        ask: 'Label the layers. Which layer still protects the laptop when it leaves the school network? Circle it.' }
    }
  };
})();
