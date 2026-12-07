/* Hands-On Labs, Unit 5: Attack and Defense (Labs 13 to 16). Same shape as data.js.
   Every attack here runs on pretend equipment inside the page, with made-up data. Nothing leaves the browser.
   The exam questions and strong answers are word for word from the Hands-On Lab video build. */
(function () {
  const L = window.HOL_LABS;
  const okTxt = (ok, t) => `<span style="color:${ok ? '#1E7B4A' : '#B3392B'};font-weight:600">${t}</span>`;
  const hl = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // ---------------- Lab 13 ----------------
  L['lab-13'] = {
    unit: 5, num: '13', title: 'Evil Twin and Rogue Access Point', los: '1.3.B, 3.1.A, 3.1.C', lessons: ['1.3', '3.1'],
    video: 'BnKvtEjYQYw', videoAt: '2026-12-19T03:00:00Z',
    lede: 'Two fake wireless networks have appeared at Westfield: one in the air copying the student network, and one plugged into a classroom wall jack. Find both in the scans, record the risk, and shut the doors.',
    breakIt: 'A student plugs a small access point into an unused classroom jack. It sits behind the school firewall, so friends in the parking lot connect to it and reach internal servers. Meanwhile, in the library, a fake "Westfield-Student" network pops up a box asking for school passwords.',
    howTo: [
      'Open Wireless Scan and spot the evil twin.',
      'Open Switch Ports and find the rogue access point.',
      'Open Risk Register and record the risk.',
      'Open Defenses and Response and close the doors.'
    ],
    sim: {
      type: 'panel', title: 'Wireless Security', addr: 'https://wids.westfield.example/', who: 'Westfield High · practice network',
      intro: 'Practice setup only. Setting up fake access points near other people is illegal. Look, don\'t touch: everything here is pretend.',
      start: { twinAsk: '', clues: '', portAsk: '', risk: { cia: '', mit: '' }, ps: false, eap: false, wids: false, train: false, power: 'High', resp: { forget: false, pw: false, mfa: false, report: false } },
      pages: [
        { id: 'scan', label: 'Wireless Scan', desc: 'Every network the library sensor can hear.',
          fields: [
            { type: 'pre', value: 'SSID               BSSID              Security          Signal\nWestfield-Student  3C:84:6A:10:22:02  WPA2-Enterprise   -61 dBm\nWestfield-Staff    3C:84:6A:10:22:03  WPA2-Enterprise   -63 dBm\nWestfield-Student  9E:1F:03:77:AB:C4  OPEN              -37 dBm\nWestfield-Guest    3C:84:6A:10:22:04  WPA2-Personal     -62 dBm\n\nAll school access points have BSSIDs starting 3C:84:6A.' },
            { type: 'ask', k: 'twinAsk', label: 'Which BSSID is the evil twin?', answer: v => v.toUpperCase().replace(/-/g, ':') === '9E:1F:03:77:AB:C4', ok: 'Right: same SSID, a BSSID unlike the school\'s, OPEN, and very strong signal (very close).', no: 'Look for the same name twice and compare the details.' },
            { type: 'ask', k: 'clues', label: 'Which clue is NOT a sign of this evil twin?', options: ['Same SSID as a real network', 'BSSID does not start with 3C:84:6A', 'OPEN instead of Enterprise', 'It uses channel 6'], answer: v => v === 'It uses channel 6', ok: 'Right. The other three are all clues.', no: 'Three of these are clues from the scan.' }
          ] },
        { id: 'ports', label: 'Switch Ports', desc: 'MAC addresses learned on each classroom jack (show mac address-table).',
          fields: [
            { type: 'pre', value: 'Port      Room          MACs learned\nGi1/0/11  Room 210      1\nGi1/0/12  Room 211      1\nGi1/0/14  Room 214      9   (8C:3B:AD:51:0E:7A plus 8 phones)\nGi1/0/15  Room 215      1\nGi1/0/16  Room 216      0   (unused)' },
            { type: 'ask', k: 'portAsk', label: 'Which port has the rogue access point?', answer: v => /1\/0\/14$|^14$/.test(v.trim()), ok: 'Right: many devices on one classroom port is a rogue AP passing traffic for its wireless clients.', no: 'A normal classroom jack has one device.' }
          ] },
        { id: 'risk', label: 'Risk Register', desc: 'Vulnerability, exploit, CIA impact, likelihood and impact, mitigation.',
          fields: [
            { type: 'info', label: 'Vulnerability', value: 'Wall jacks accept any device; students\' devices auto-join known names.' },
            { type: 'info', label: 'Exploit', value: 'Rogue AP behind the firewall; evil twin collecting passwords.' },
            { type: 'select', k: 'risk.cia', label: 'CIA impact', options: [['', 'Choose…'], ['a', 'Availability only'], ['ci', 'Confidentiality and integrity (passwords stolen, accounts misused)'], ['none', 'None']] },
            { type: 'select', k: 'risk.mit', label: 'Main mitigation', options: [['', 'Choose…'], ['fw', 'A bigger external firewall'], ['hide', 'Hide all SSIDs'], ['ps', 'Port security + per-user EAP + MFA']] },
            { type: 'info', label: 'Likelihood × impact', value: 'High × High' }
          ] },
        { id: 'def', label: 'Defenses', desc: 'Shut the doors.',
          fields: [
            { type: 'toggle', k: 'ps', label: 'Port security', text: 'On every classroom jack (shut down on an unknown device)' },
            { type: 'toggle', k: 'eap', label: 'Per-user EAP logins', text: 'Devices expect the school\'s authentication server' },
            { type: 'toggle', k: 'wids', label: 'Wireless IDS', text: 'Alert on unknown BSSIDs using school names' },
            { type: 'toggle', k: 'train', label: 'Training', text: 'Verify names, auto-join off, never type passwords in Wi-Fi pop-ups' },
            { type: 'select', k: 'power', label: 'Signal tuning', options: [['High', 'High everywhere'], ['Tuned', 'Tuned to cover the building, not the parking lot']] }
          ] },
        { id: 'resp', label: 'Response', desc: 'One student joined the fake network and typed their password.',
          fields: [
            { type: 'toggle', k: 'resp.forget', label: 'Step 1', text: 'Disconnect and forget the fake network' },
            { type: 'toggle', k: 'resp.pw', label: 'Step 2', text: 'Change the password from a trusted network' },
            { type: 'toggle', k: 'resp.mfa', label: 'Step 3', text: 'Turn on MFA' },
            { type: 'toggle', k: 'resp.report', label: 'Step 4', text: 'Report it to IT' }
          ] }
      ]
    },
    fixes: [
      { id: 'twin', label: 'Find the evil twin', area: 'Wireless Scan', check: s => s.twinAsk.toUpperCase().replace(/-/g, ':') === '9E:1F:03:77:AB:C4', hint: 'Open Wireless Scan.', why: 'Same SSID twice, BSSID unlike the organization\'s, OPEN instead of Enterprise, very strong signal.', lesson: '1.3' },
      { id: 'rogue', label: 'Find the rogue access point', area: 'Switch Ports', check: s => /1\/0\/14$|^14$/.test(s.portAsk.trim()), hint: 'Open Switch Ports.', why: 'A rogue AP creates a wireless way in behind the firewall; find it by the many devices on one port.', lesson: '3.1' },
      { id: 'risk', label: 'Record the risk', area: 'Risk Register', check: s => s.risk.cia === 'ci' && s.risk.mit === 'ps', hint: 'Open Risk Register.', why: 'A risk register records vulnerability, exploit, CIA impact, likelihood and impact, and mitigation.', lesson: '3.1' },
      { id: 'ps', label: 'Turn on port security on every jack', area: 'Defenses', check: s => s.ps, hint: 'Open Defenses.', why: 'Port security shuts the port when an unknown device is connected.', lesson: '3.1' },
      { id: 'eap', label: 'Use per-user EAP logins', area: 'Defenses', check: s => s.eap, hint: 'Open Defenses.', why: 'Devices expect the school\'s authentication server and won\'t trust an open fake.', lesson: '3.1' },
      { id: 'watch', label: 'Add a wireless IDS and training', area: 'Defenses', check: s => s.wids && s.train && s.power === 'Tuned', hint: 'Open Defenses. Detect, teach, and tune the signal.', why: 'A wireless IDS alerts on fakes; trained users don\'t type passwords into Wi-Fi pop-ups.', lesson: '1.3' },
      { id: 'resp', label: 'Respond for the student who joined', area: 'Response', check: s => Object.values(s.resp).every(Boolean), hint: 'Open Response.', why: 'Disconnect and forget it, change passwords from a trusted network, turn on MFA, report it to IT.', lesson: '1.3' }
    ],
    bonus: [
      { id: 'clue', label: 'Tell real clues from noise', check: s => s.clues === 'It uses channel 6', why: 'The channel is not a clue; name, BSSID, security and signal are.', lesson: '1.3' }
    ],
    questions: {
      mc: { lo: '3.1.C', stim: '',
        q: 'A student plugs a small wireless access point into an unused classroom wall jack. Classmates connect to it from the parking lot and reach internal servers. Which control best prevents this?',
        a: ['A stronger external firewall', 'Port security on the wall jacks', 'Hide the school\'s SSIDs', 'Lower the staff Wi-Fi transmit power'], c: 1,
        why: 'Port security shuts the port when an unknown device is connected. The rogue AP is already behind the external firewall; hiding SSIDs or lowering staff power doesn\'t affect the rogue device\'s own network.' },
      frq: { lo: '1.3.B, 3.1.A',
        stem: 'A scan in Westfield\'s library shows a second network named Westfield-Student with BSSID 9E:1F:03:77:AB:C4, OPEN security and a signal of -37 dBm (the real one is WPA2-Enterprise, BSSID 3C:84:6A:10:22:02). Students report a Wi-Fi pop-up asking for their school password. Later, one student\'s account logs in from another country.',
        parts: [
          { p: '(a) Identify the attack, and give two clues from the scan. (1.3.B)', model: 'An evil twin: same SSID with a BSSID that doesn\'t match the school\'s; OPEN instead of WPA2-Enterprise; very strong signal (-37 dBm) means very close.' },
          { p: '(b) Explain how the student\'s password was most likely stolen. (3.1.A)', model: 'The device joined the fake network, which showed a fake login pop-up; the student typed the school password and the adversary captured it.' },
          { p: '(c) Describe two mitigations, and explain how each reduces the risk.', model: 'Per-user EAP logins (devices expect the school\'s authentication server and won\'t trust an open fake); MFA (a stolen password alone can\'t log in). Also acceptable: wireless IDS alerts, training, auto-join off.' }
        ] }
    },
    worksheet: {
      goal: 'Spot an evil twin and a rogue access point, record the risk, and choose mitigations.',
      steps: [
        'Safety first: practice setups only; never test networks you don\'t own; setting up fake access points near others is illegal.',
        'Evil twin: a fake AP that copies a real network\'s name (often open, stronger signal) so devices auto-join; it can read unencrypted traffic and show fake login pages.',
        'Spot it in a wireless scan: same SSID twice, BSSID unlike the organization\'s, OPEN instead of Enterprise, very strong signal.',
        'Rogue AP: an unauthorized AP plugged into an internal jack, creating a wireless way in behind the firewall; find it on the switch by its MAC and the many devices on one port.',
        'Evaluate and record the risk in a risk register: vulnerability, exploit, CIA impact, likelihood and impact, mitigation.',
        'Shut the doors: port security on every jack, per-user EAP logins, a wireless IDS, training (verify names, auto-join off, no passwords in Wi-Fi pop-ups), tuned signal.',
        'If you joined a fake network: disconnect and forget it, change passwords from a trusted network, turn on MFA, report it to IT.'
      ],
      diagram: { h: 160, boxes: [[10, 6, 150, 44, 'A', 'Internet'], [10, 66, 150, 44, 'B', 'School firewall'], [250, 66, 150, 44, 'C', 'Switch'], [490, 10, 170, 44, 'D', 'Rogue AP in a wall jack'], [490, 110, 170, 44, 'E', 'Evil twin (in the air)']],
        arrows: [[85, 50, 85, 66], [160, 88, 250, 88], [400, 80, 490, 36]],
        bank: 'Word bank: Internet · School firewall · Switch · Rogue AP in a wall jack · Evil twin (in the air)',
        ask: 'Label the boxes. Circle the device that is already behind the firewall, and write the control that stops it.' }
    }
  };

  // ---------------- Lab 14 ----------------
  const arpTable = s => s.arp ? 'Interface: 10.0.4.50\n  Internet Address   Physical Address     Type\n  10.0.4.1           9e-1f-03-77-ab-c4    dynamic\n  10.0.4.77          9e-1f-03-77-ab-c4    dynamic\n  10.0.4.20          3c-84-6a-10-44-20    dynamic'
    : 'Interface: 10.0.4.50\n  Internet Address   Physical Address     Type\n  10.0.4.1           3c-84-6a-00-00-01    dynamic\n  10.0.4.77          9e-1f-03-77-ab-c4    dynamic\n  10.0.4.20          3c-84-6a-10-44-20    dynamic';
  const macCount = s => s.flood && !s.ps ? 8192 : 24;
  L['lab-14'] = {
    unit: 5, num: '14', title: 'Flood the Switch, Then Fix It', los: '3.1.A, 3.1.B', lessons: ['3.1', '3.3'],
    video: 'KjNIxZJm5Pw', videoAt: '2026-12-20T03:00:00Z',
    lede: 'In a switch simulator, run two attacks you will read about on the exam, MAC flooding and ARP poisoning, then detect each one and fix it. The simulator is pretend: nothing leaves this page.',
    breakIt: 'One laptop sends thousands of fake MAC addresses until the switch table is full. The switch gives up and floods every frame to every port in the VLAN, so the attacker sees everyone\'s traffic. A minute later, fake ARP replies make the router\'s IP point to the same laptop.',
    howTo: [
      'Open Baseline and record what normal looks like.',
      'Open Simulator and run each attack (simulator only).',
      'Use the command line (arp -a, show mac address-table count) to detect them.',
      'Open Defenses, fix both, and run the attacks again.'
    ],
    sim: {
      type: 'panel', title: 'Switch Simulator', addr: 'sim://lab-14/practice-switch', who: 'Simulator · VLAN 20',
      intro: 'Simulator or practice network only. Never run flooding or poisoning tools on real networks.',
      start: { baseAsk: '', flood: false, arp: false, floodAsk: '', arpAsk: '', ciaAsk: '', ps: false, max: '4', viol: 'protect', https: false, nids: false, seg: false, retest: false },
      pages: [
        { id: 'base', label: 'Baseline', desc: 'Normal for VLAN 20 before any attack.',
          fields: [
            { type: 'pre', value: 'MAC addresses in the switch table .... 24\nRouter 10.0.4.1 ...................... 3c-84-6a-00-00-01\nUnrequested ARP replies per minute ... 0 to 2' },
            { type: 'ask', k: 'baseAsk', label: 'How many MAC addresses are normal in this switch table?', answer: v => v.trim() === '24', ok: 'Recorded. Now you can see what changes.', no: 'Read the first line.' }
          ] },
        { id: 'sim', label: 'Simulator', desc: 'Run each attack inside the simulator, then look at the evidence.',
          fields: [
            { type: 'button', id: 'flood', text: 'Run MAC flooding (simulator)', ghost: true, run: s => { s.flood = true; if (s.ps) s.retest = true; return s.ps ? 'Port security shut port 23 after the 2nd unknown MAC. The table stays normal.' : 'Port 23 sent 8,000 fake MAC addresses. The table is full and the switch floods frames to every port.'; } },
            { type: 'button', id: 'arp', text: 'Run ARP poisoning (simulator)', ghost: true, run: s => { s.arp = true; return 'The laptop at 10.0.4.77 sent 400 fake ARP replies saying it is 10.0.4.1.'; } },
            { type: 'pre', label: 'Switch log', value: s => [s.flood ? (s.ps ? '%PORT_SECURITY-2-PSECURE_VIOLATION: Gi1/0/23 shut down (violation)' : 'port 23 learned 214 MAC addresses in 30 s · table full · flooding frames to all ports in VLAN 20') : '(quiet)', s.arp ? 'nids: 400 unrequested ARP replies from 9e-1f-03-77-ab-c4' : ''].filter(Boolean).join('\n') },
            { type: 'ask', k: 'floodAsk', label: 'Which harm does MAC flooding cause?', options: ['Confidentiality: frames reach ports they shouldn\'t', 'Availability only', 'It changes files on the server', 'None'], answer: v => v.startsWith('Confidentiality'), ok: 'Right.', no: 'Where do the frames go when the table is full?' },
            { type: 'ask', k: 'arpAsk', label: 'In arp -a after the attack, which IP shares a MAC with the router?', answer: v => v.trim() === '10.0.4.77', ok: 'Right: two IPs sharing a MAC is a sign of ARP poisoning.', no: 'Run arp -a in the command line.' },
            { type: 'ask', k: 'ciaAsk', label: 'Which parts of the CIA triad does ARP poisoning harm?', options: ['Confidentiality and integrity', 'Availability only', 'Integrity only', 'None'], answer: v => v === 'Confidentiality and integrity', ok: 'Right: on-path traffic can be read and changed.', no: 'An on-path device can read and change traffic.' }
          ] },
        { id: 'def', label: 'Defenses', desc: 'Match each attack to the protocol it abuses, then fix it.',
          fields: [
            { type: 'toggle', k: 'ps', label: 'Port security', text: 'On for all access ports' },
            { type: 'select', k: 'max', label: 'Maximum MACs per port', options: ['1', '2', '4', '100'] },
            { type: 'select', k: 'viol', label: 'On a violation', options: ['protect', 'restrict', 'shutdown'] },
            { type: 'toggle', k: 'https', label: 'Class portal', text: 'HTTPS only' },
            { type: 'toggle', k: 'nids', label: 'NIDS', text: 'Alert on unrequested ARP replies and duplicate MACs' },
            { type: 'toggle', k: 'seg', label: 'Segmentation', text: 'Lab PCs on their own VLAN' }
          ] }
      ],
      termTitle: 'Command line (try arp -a, show mac address-table count)', prompt: '>',
      cmds(cmd, s) {
        const c = cmd.trim().toLowerCase();
        if (c === 'help') return ['arp -a · show mac address-table count · show port-security'];
        if (c === 'arp -a') return arpTable(s).split('\n');
        if (c === 'show mac address-table count') return ['Mac Entries for Vlan 20:', '  Dynamic Address Count: ' + macCount(s), '  Total Mac Addresses Space Available: ' + (8192 - macCount(s))];
        if (c === 'show port-security') return s.ps ? ['Secure Port  MaxSecureAddr  Violation', 'Gi1/0/1-24   ' + s.max.padEnd(14) + ' ' + s.viol] : ['Port security is not enabled.'];
        return null;
      }
    },
    fixes: [
      { id: 'base', label: 'Record the baseline', area: 'Baseline', check: s => s.baseAsk.trim() === '24', hint: 'Open Baseline.', why: 'Detection starts with the normal number of MAC addresses in the switch table.', lesson: '3.1' },
      { id: 'flood', label: 'Run MAC flooding and name its harm', area: 'Simulator', check: s => s.flood && s.floodAsk.startsWith('Confidentiality'), hint: 'Open Simulator.', why: 'Fake MACs fill the table; the switch floods frames to every port in the VLAN.', lesson: '3.1' },
      { id: 'arp', label: 'Run ARP poisoning and find it with arp -a', area: 'Simulator', check: s => s.arp && s.arpAsk.trim() === '10.0.4.77', hint: 'Open Simulator, then run arp -a.', why: 'Fake ARP replies link the router\'s IP to the attacker\'s MAC: an on-path attack.', lesson: '3.1' },
      { id: 'cia', label: 'Name the CIA harm of ARP poisoning', area: 'Simulator', check: s => s.ciaAsk === 'Confidentiality and integrity', hint: 'Open Simulator.', why: 'On-path traffic can be read (confidentiality) and altered in transit (integrity).', lesson: '3.1' },
      { id: 'ps', label: 'Fix MAC flooding with port security', area: 'Defenses', check: s => s.ps && ['1', '2'].includes(s.max) && s.viol === 'shutdown', hint: 'Open Defenses. Few MACs per port, and shut the port on a violation.', why: 'Port security limits MAC addresses per port.', lesson: '3.3' },
      { id: 'retest', label: 'Run the flood again and watch it fail', area: 'Simulator', check: s => s.retest, hint: 'After turning on port security, run MAC flooding again.', why: 'Re-test after every fix.', lesson: '3.1' },
      { id: 'arpfix', label: 'Limit ARP poisoning', area: 'Defenses', check: s => s.https && s.nids, hint: 'Open Defenses. Make captured traffic unreadable and get an alert.', why: 'HTTPS makes captured traffic unreadable; a NIDS alerts on duplicate MACs.', lesson: '3.1' }
    ],
    bonus: [
      { id: 'seg', label: 'Segment the lab PCs', check: s => s.seg, why: 'Segmentation limits who can get in the middle.', lesson: '3.3' }
    ],
    questions: {
      mc: { lo: '3.1.A', stim: '',
        q: 'A switch log shows that port 23 learned 214 MAC addresses in 30 seconds, and the switch began flooding frames to all ports in VLAN 20. Which attack is this, and which control best prevents it?',
        a: ['MAC flooding; port security', 'ARP poisoning; WPA3', 'Smurf attack; disable SSH', 'DNS poisoning; hide the SSID'], c: 0,
        why: 'Hundreds of MAC addresses on one port is MAC flooding; port security limits MAC addresses per port. The other options name the wrong attack or an unrelated control.' },
      frq: { lo: '3.1.A, 3.1.B',
        stem: 'On a lab PC, arp -a shows the router 10.0.4.1 and the laptop 10.0.4.77 with the same physical address, 9e-1f-03-77-ab-c4. A NIDS logged 400 unrequested ARP replies from that address. Students on this PC log in to a class portal that uses HTTP.',
        parts: [
          { p: '(a) Identify the attack, and cite two pieces of evidence. (3.1.A)', model: 'ARP poisoning: the router\'s IP shares a MAC with 10.0.4.77 instead of its own; 400 unrequested ARP replies from that MAC.' },
          { p: '(b) Explain the risk to the students, naming the parts of the CIA triad affected. (3.1.B)', model: 'Traffic to the router flows through 10.0.4.77 (on-path): HTTP logins can be read (confidentiality) and data altered in transit (integrity).' },
          { p: '(c) Describe two mitigations, and explain how each helps.', model: 'Move the portal to HTTPS (captured traffic unreadable); port security plus NIDS monitoring (block unknown devices, alert on duplicate MACs). Also acceptable: segmentation.' }
        ] }
    },
    worksheet: {
      goal: 'See MAC flooding and ARP poisoning in a simulator, detect each one, and fix it.',
      steps: [
        'Safety: simulator or practice network only; never run flooding or poisoning tools on real networks.',
        'Record the baseline: normal number of MAC addresses in the switch table.',
        'MAC flooding (in a simulator): fake MAC addresses fill the switch table; the switch floods frames to every port in the VLAN; harm: confidentiality.',
        'ARP poisoning (in a simulator): fake ARP replies link the router\'s IP to the attacker\'s MAC (arp -a shows it); an on-path attack; harm: confidentiality and integrity.',
        'Detect: many MACs on one port, a full table; the router\'s IP on a new MAC, unrequested ARP replies, two IPs sharing a MAC (switch logs, NIDS, SIEM).',
        'Fix MAC flooding with port security (maximum MACs per port, violation shutdown).',
        'Limit ARP poisoning with port security, segmentation, encryption (HTTPS, SSH) and monitoring; match each attack to the protocol it abuses.'
      ],
      diagram: { h: 140, boxes: [[10, 46, 140, 48, 'A', 'Attacker laptop 10.0.4.77'], [230, 46, 140, 48, 'B', 'Switch (MAC table)'], [450, 6, 210, 40, 'C', 'Router 10.0.4.1'], [450, 96, 210, 40, 'D', 'Lab PC (arp -a)']],
        arrows: [[150, 70, 230, 70], [370, 60, 450, 26], [370, 80, 450, 116]],
        bank: 'Word bank: Attacker laptop 10.0.4.77 · Switch (MAC table) · Router 10.0.4.1 · Lab PC (arp -a)',
        ask: 'Label the boxes. Write which attack targets the switch and which targets the lab PC\'s ARP table, and one fix for each.' }
    }
  };

  // ---------------- Lab 15 ----------------
  const FILES0 = [
    { name: 'grades.csv', owner: 'mchen', group: 'teachers', mode: 0o666, dir: false },
    { name: 'nurse-visits.csv', owner: 'nurse', group: 'health', mode: 0o644, dir: false },
    { name: 'backup.sh', owner: 'root', group: 'root', mode: 0o777, dir: false },
    { name: 'lunch-menu.pdf', owner: 'office', group: 'staff', mode: 0o644, dir: false },
    { name: 'unit5', owner: 'mchen', group: 'teachers', mode: 0o777, dir: true }
  ];
  const permStr = f => (f.dir ? 'd' : '-') + [6, 3, 0].map(sh => { const b = (f.mode >> sh) & 7; return (b & 4 ? 'r' : '-') + (b & 2 ? 'w' : '-') + (b & 1 ? 'x' : '-'); }).join('');
  function chmod(f, spec) {
    if (/^[0-7]{3}$/.test(spec)) { f.mode = parseInt(spec, 8); return true; }
    const parts = spec.split(',');
    for (const p of parts) {
      const m = p.match(/^([ugoa]*)([+\-=])([rwx]*)$/); if (!m) return false;
      const who = (m[1] || 'a').replace('a', 'ugo'); const bits = (m[3].includes('r') ? 4 : 0) | (m[3].includes('w') ? 2 : 0) | (m[3].includes('x') ? 1 : 0);
      for (const w of who) { const sh = { u: 6, g: 3, o: 0 }[w]; if (m[2] === '+') f.mode |= bits << sh; else if (m[2] === '-') f.mode &= ~(bits << sh); else f.mode = (f.mode & ~(7 << sh)) | (bits << sh); }
    }
    return true;
  }
  const fileOf = (s, n) => s.files.find(f => f.name === n.replace(/\/$/, ''));
  const mode = (s, n) => fileOf(s, n).mode;
  L['lab-15'] = {
    unit: 5, num: '15', title: 'Who Can Open This File?', los: '5.2.A, 5.2.C, 5.2.D', lessons: ['5.2'],
    video: '4tKk1Lh-IS4', videoAt: '2026-12-21T03:00:00Z',
    lede: 'A school\'s shared folder on a Linux server has permissions that let anyone read grades and edit a script that runs as root. Classify the data, fix each file with chmod, and test both sides: the right people can still get in, and nobody else can.',
    breakIt: 'grades.csv is rw-rw-rw-: any account on the server can open it and change a grade. backup.sh is rwxrwxrwx and runs every night as root, so anyone who adds one line to it controls the whole server.',
    howTo: [
      'Open Classify and decide how sensitive each file is.',
      'Use the command line: ls -l, then chmod each file (numeric or symbolic).',
      'Test with sudo -u student cat grades.csv, and as the owner.',
      'Open Access Model and choose how to manage teacher access.'
    ],
    sim: {
      type: 'panel', title: 'Shared Folder', addr: 'ssh://files-linux-02/srv/school/', who: 'Practice Linux server',
      intro: 'Permission strings: type (- file, d directory), then owner, group, others, each with r, w, x. Numbers: r = 4, w = 2, x = 1 (rw- = 6, r-- = 4, --- = 0, so 640). Only change files you own.',
      start: { files: FILES0, cls: { grades: '', nurse: '', menu: '', backup: '' }, model: '', denied: false, ownerOk: false, ask777: '' },
      pages: [
        { id: 'cls', label: 'Classify', desc: 'Classify the data first, then choose permissions.',
          fields: [
            { type: 'select', k: 'cls.grades', label: 'grades.csv', options: [['', 'Choose…'], ['public', 'Public'], ['pii', 'Confidential (PII)'], ['phi', 'Restricted (PHI)'], ['internal', 'Internal script']] },
            { type: 'select', k: 'cls.nurse', label: 'nurse-visits.csv', options: [['', 'Choose…'], ['public', 'Public'], ['pii', 'Confidential (PII)'], ['phi', 'Restricted (PHI)'], ['internal', 'Internal script']] },
            { type: 'select', k: 'cls.menu', label: 'lunch-menu.pdf', options: [['', 'Choose…'], ['public', 'Public'], ['pii', 'Confidential (PII)'], ['phi', 'Restricted (PHI)'], ['internal', 'Internal script']] },
            { type: 'select', k: 'cls.backup', label: 'backup.sh', options: [['', 'Choose…'], ['public', 'Public'], ['pii', 'Confidential (PII)'], ['phi', 'Restricted (PHI)'], ['internal', 'Internal script']] },
            { type: 'note', value: 'Typical permissions: public 644 · confidential PII 640 · restricted PHI 600 · internal script 750 (or 700 for a root-only script).' }
          ] },
        { id: 'perm', label: 'Permissions', desc: 'Live view of ls -l. Change permissions in the command line below.',
          fields: [
            { type: 'pre', value: s => s.files.map(f => `${permStr(f)} 1 ${f.owner.padEnd(6)} ${f.group.padEnd(8)} ${f.name}${f.dir ? '/' : ''}`).join('\n') },
            { type: 'info', label: 'Tests', value: s => [okTxt(s.denied, s.denied ? 'A student was denied grades.csv' : 'Not tested as a student yet'), okTxt(s.ownerOk, s.ownerOk ? 'The owner can still read grades.csv' : 'Not tested as the owner yet')].join('<br>') },
            { type: 'ask', k: 'ask777', label: 'When is chmod 777 the right answer?', options: ['For shared folders', 'For scripts', 'Almost never', 'Whenever something says Permission denied'], answer: v => v === 'Almost never', ok: 'Right: 777 gives everyone everything.', no: 'Think about who gets write access.' }
          ] },
        { id: 'model', label: 'Access Model', desc: 'Least privilege: each user gets only the access their job needs.',
          fields: [{ type: 'select', k: 'model', label: 'Easiest way to manage 40 teachers\' access to grades', options: [['', 'Choose…'], ['dac', 'DAC: each file owner decides who gets in'], ['mac', 'MAC: the system enforces labels nobody can change'], ['rbac', 'RBAC: permissions come from the teachers group (role)']] }] }
      ],
      termTitle: 'Command line (try ls -l, chmod 640 grades.csv, chmod o-rwx unit5, sudo -u student cat grades.csv)', prompt: 'mchen@files-linux-02:/srv/school$',
      cmds(cmd, s) {
        const c = cmd.trim().replace(/\s+/g, ' ');
        if (c === 'help') return ['ls -l · chmod <640|u=rw,g=r,o=> <file> · sudo -u student cat <file> · cat <file>'];
        if (c === 'ls -l' || c === 'ls -la') return ['total 5'].concat(s.files.map(f => `${permStr(f)} 1 ${f.owner.padEnd(6)} ${f.group.padEnd(8)} 4096 Nov 30 ${f.name}${f.dir ? '/' : ''}`));
        let m = c.match(/^(?:sudo )?chmod (\S+) (\S+)$/);
        if (m) { const f = fileOf(s, m[2]); if (!f) return [`chmod: cannot access '${m[2]}': No such file or directory`]; if (!chmod(f, m[1])) return ['chmod: invalid mode: ' + m[1]]; return []; }
        m = c.match(/^sudo -u student cat (\S+)$/);
        if (m) { const f = fileOf(s, m[1]); if (!f) return ['No such file']; const can = f.mode & 4; if (m[1] === 'grades.csv' && !can) s.denied = true; return can ? ['(contents shown: student can read this file)'] : [`cat: ${m[1]}: Permission denied`]; }
        m = c.match(/^cat (\S+)$/);
        if (m) { const f = fileOf(s, m[1]); if (!f) return ['No such file']; const can = f.owner === 'mchen' ? (f.mode >> 6) & 4 : f.mode & 4; if (m[1] === 'grades.csv' && can) s.ownerOk = true; return can ? (m[1] === 'grades.csv' ? ['student,final', 'ben,A', 'maya,B+'] : ['(contents shown)']) : [`cat: ${m[1]}: Permission denied`]; }
        return null;
      }
    },
    fixes: [
      { id: 'cls', label: 'Classify the data', area: 'Classify', check: s => s.cls.grades === 'pii' && s.cls.nurse === 'phi' && s.cls.menu === 'public' && s.cls.backup === 'internal', hint: 'Open Classify.', why: 'Classify the data first: public, confidential PII, restricted PHI, internal.', lesson: '5.2' },
      { id: 'grades', label: 'Fix grades.csv to 640', area: 'Command line', check: s => mode(s, 'grades.csv') === 0o640, hint: 'chmod 640 grades.csv (owner rw, group r, others nothing).', why: '6 = rw for the owner, 4 = r for the group, 0 = nothing for others.', lesson: '5.2' },
      { id: 'nurse', label: 'Fix nurse-visits.csv to 600', area: 'Command line', check: s => mode(s, 'nurse-visits.csv') === 0o600, hint: 'PHI is restricted: only the owner.', why: 'Restricted health information should be readable only by its owner.', lesson: '5.2' },
      { id: 'backup', label: 'Stop anyone from editing backup.sh', area: 'Command line', check: s => [0o700, 0o750, 0o755].includes(mode(s, 'backup.sh')), hint: 'A script that runs as root must not be writable by group or others: 700 or 750.', why: 'Anyone who can edit a script that runs as root can take over the system.', lesson: '5.2' },
      { id: 'unit5', label: 'Close the unit5 folder to others', area: 'Command line', check: s => (mode(s, 'unit5') & 7) === 0 && (mode(s, 'unit5') >> 6) === 7, hint: 'Try the symbolic form: chmod o-rwx unit5', why: 'Symbolic chmod removes just the bits you name.', lesson: '5.2' },
      { id: 'menu', label: 'Keep the public lunch menu readable', area: 'Command line', check: s => mode(s, 'lunch-menu.pdf') === 0o644, hint: 'Least privilege is not "lock everything": public data stays 644.', why: 'Public data should stay readable, but only its owner writes it.', lesson: '5.2' },
      { id: 'test', label: 'Test both sides', area: 'Command line', check: s => s.denied && s.ownerOk && mode(s, 'grades.csv') === 0o640, hint: 'sudo -u student cat grades.csv, then cat grades.csv as the owner.', why: 'An unauthorized user gets Permission denied; the owner still has access.', lesson: '5.2' },
      { id: 'model', label: 'Choose an access-control model for teachers', area: 'Access Model', check: s => s.model === 'rbac', hint: 'Open Access Model.', why: 'RBAC: grant access to the teachers group, so adding or removing a teacher is one group change.', lesson: '5.2' }
    ],
    bonus: [
      { id: '777', label: 'Know when 777 is right', check: s => s.ask777 === 'Almost never', why: 'Avoid 777: almost never correct.', lesson: '5.2' }
    ],
    questions: {
      mc: { lo: '5.2.D',
        stim: 'ls -l shows: -rw-rw-rw- 1 mchen teachers grades.csv.',
        q: 'The teacher (owner) should read and write, the teachers group should only read, and nobody else should have access. Which command?',
        a: ['chmod 777 grades.csv', 'chmod 640 grades.csv', 'chmod 644 grades.csv', 'chmod 600 grades.csv'], c: 1,
        why: '6 = rw for the owner, 4 = r for the group, 0 = nothing for others. 644 lets others read; 600 blocks the group; 777 gives everyone everything.' },
      frq: { lo: '5.2.A, 5.2.C, 5.2.D',
        stem: 'A school\'s shared folder shows: -rw-rw-rw- mchen teachers grades.csv; -rw-r--r-- nurse health nurse-visits.csv; -rwxrwxrwx root root backup.sh. Grades are PII; nurse visits are PHI; backup.sh runs nightly as root.',
        parts: [
          { p: '(a) Explain the risk created by two of these permission settings. (5.2.A)', model: 'grades rw-rw-rw-: anyone can read and change grades (confidentiality + integrity); backup.sh rwxrwxrwx: anyone can edit a script that runs as root (system compromise). Also acceptable: nurse notes readable by all (PHI exposed).' },
          { p: '(b) Write chmod commands that fix grades.csv and nurse-visits.csv, and give the resulting permission strings. (5.2.D)', model: 'chmod 640 grades.csv -> -rw-r-----; chmod 600 nurse-visits.csv -> -rw-------.' },
          { p: '(c) Explain least privilege, and identify an access-control model that would make managing teacher access easier. (5.2.C)', model: 'Least privilege: each user gets only the access their job needs. RBAC: grant access to the teachers group, so adding or removing a teacher is one group change.' }
        ] }
    },
    worksheet: {
      goal: 'Read and set Linux file permissions to match how sensitive the data is, and apply least privilege.',
      steps: [
        'Read a permission string: type (- file, d directory), then owner (u), group (g), others (o), each with r, w, x (file: view/change/run; directory: list/add-delete/enter).',
        'Convert to numbers: r = 4, w = 2, x = 1; add per group (rw- = 6, r-- = 4, --- = 0 -> 640).',
        'Classify the data first: public (644), confidential PII (640), restricted PHI (600), internal script (750); protect data at rest, in transit and in use.',
        'Fix with chmod: numeric (chmod 640 grades.csv) and symbolic (chmod o-rwx unit5/).',
        'Test both sides: an unauthorized user gets \'Permission denied\'; the owner still has access.',
        'Apply least privilege and choose an access-control model: DAC (owner decides), MAC (system-enforced labels), RBAC (permissions from roles/groups).',
        'Avoid 777: almost never correct.'
      ],
      diagram: { h: 120, boxes: [[10, 40, 80, 50, 'A', 'Type (- or d)'], [110, 40, 170, 50, 'B', 'Owner (u): rw- = 6'], [300, 40, 170, 50, 'C', 'Group (g): r-- = 4'], [490, 40, 170, 50, 'D', 'Others (o): --- = 0']],
        arrows: [],
        bank: 'Word bank: Type (- or d) · Owner (u): rw- = 6 · Group (g): r-- = 4 · Others (o): --- = 0',
        ask: 'The string is -rw-r-----. Label each part and write its number. What chmod command sets it?' }
    }
  };

  // ---------------- Lab 16 ----------------
  const STUDENTS = [['ben', 'A'], ['maya', 'B+'], ['luis', 'A-'], ['ava', 'B'], ['noah', 'A'], ['zoe', 'C+'], ['liam', 'B-'], ['emma', 'A']];
  function runQuery(s, input) {
    const sql = s.code === 'param' ? 'SELECT student, grade FROM grades WHERE student = ?   -- input passed separately: [' + input + ']' : "SELECT student, grade FROM grades WHERE student = '" + input + "'";
    let rows = [], err = null;
    if (s.code === 'param') rows = STUDENTS.filter(r => r[0] === input);
    else {
      const q = (input.match(/'/g) || []).length;
      if (/'\s*or\s*'?1'?\s*=\s*'?1/i.test(input)) rows = STUDENTS.slice();
      else if (q % 2 === 1) err = 'ERROR 500: database syntax error near \'' + input + '\'' + (s.generic ? '' : ' (table grades, column student)');
      else rows = STUDENTS.filter(r => r[0] === input);
    }
    if (s.validate && /['";<>]|\.\.\//.test(input)) { rows = []; err = 'Rejected by input validation (400).'; }
    if (err && s.generic) err = 'Something went wrong. Please try again.';
    return { sql, rows, err };
  }
  const LOG0 = [
    '21:02:11 203.0.113.66 GET /grades?student=ben                          200 rows=1',
    "21:04:40 203.0.113.66 GET /grades?student=ben'                         500 database error",
    "21:04:52 203.0.113.66 GET /grades?student=''                           500 database error",
    "21:05:30 203.0.113.66 GET /grades?student=x' OR '1'='1                 200 rows=1840",
    '21:07:02 198.51.100.8 GET /search?q=<script>alert(1)</script>          200 rows=0',
    '21:09:15 198.51.100.8 GET /files?name=../../etc/passwd                 403'
  ];
  L['lab-16'] = {
    unit: 5, num: '16', title: 'Break and Fix a Login Form', los: '5.1.A, 5.1.B, 5.1.C, 5.6.E', lessons: ['5.1', '5.6'],
    video: '5q0G_DEX_q4', videoAt: '2026-12-22T03:00:00Z',
    lede: 'A practice grades app on this page builds its database query by gluing your input into the SQL. Use it normally, break it with SQL injection, find the attack in the log, then fix the code and prove the fix works. The app and every name in it are made up and run only in this page.',
    breakIt: 'Type ben and the app returns one row. Type x\' OR \'1\'=\'1 and it returns every student\'s grade, because the quote ends the text and the always-true condition becomes part of the command.',
    howTo: [
      'Open Practice App and search for ben. Read the SQL it builds.',
      'Try the injection on this practice app only, and watch the row count.',
      'Open Logs and find the attack, plus two other attack types.',
      'Open Code and Layers to fix it, then run both searches again.'
    ],
    sim: {
      type: 'panel', title: 'Grades App (practice)', addr: 'http://localhost/practice-grades', who: 'Local practice app · made-up data',
      intro: 'Attack only your own local practice app with made-up data; never real websites or school portals. This app is part of the page and sends nothing anywhere.',
      start: { q: 'ben', last: null, broke: false, logIp: '', logAtk: '', xss: '', trav: '', code: 'concat', validate: false, dbUser: 'admin', generic: false, alert: false, afterFix: { attack: false, normal: false }, log: LOG0, risk: '' },
      pages: [
        { id: 'app', label: 'Practice App', desc: 'Look up one student\'s grade.',
          fields: [
            { type: 'text', k: 'q', label: 'Student name', placeholder: 'ben' },
            { type: 'button', id: 'run', text: 'Search', run: s => {
              const r = runQuery(s, s.q); s.last = r;
              const n = r.rows.length;
              s.log = s.log.concat([`21:${String(10 + s.log.length).padStart(2, '0')}:00 127.0.0.1    GET /grades?student=${s.q.padEnd(30)} ${r.err ? (/validation/.test(r.err) ? '400' : '500 database error') : '200 rows=' + n}`]);
              if (s.code === 'concat' && n === STUDENTS.length) s.broke = true;
              if (s.code === 'param') { if (/'\s*or\s*'?1/i.test(s.q) && n === 0 && !r.err) s.afterFix.attack = true; if (s.q === 'ben' && n === 1) s.afterFix.normal = true; }
              return r.err ? 'The app returned an error.' : n + (n === 1 ? ' row' : ' rows') + ' returned.';
            } },
            { type: 'pre', label: 'SQL the app sent', value: s => s.last ? hl(s.last.sql) : '(search first)' },
            { type: 'pre', label: 'Result', value: s => !s.last ? '' : s.last.err ? hl(s.last.err) : s.last.rows.length ? 'student  grade\n' + s.last.rows.map(r => r[0].padEnd(8) + ' ' + r[1]).join('\n') : '(0 rows)' }
          ] },
        { id: 'logs', label: 'Logs', desc: 'The app logs who asked, what, and how many rows.',
          fields: [
            { type: 'pre', value: s => hl(s.log.join('\n')) },
            { type: 'ask', k: 'logAtk', label: 'Which attack did 203.0.113.66 make?', options: ['Cross-site scripting', 'SQL injection', 'Directory traversal', 'Buffer overflow'], answer: v => v === 'SQL injection', ok: 'Right: quotes and 500 errors (probing), then one request returning far more rows than normal.', no: 'Look at the quotes and the row count.' },
            { type: 'ask', k: 'logIp', label: 'Which IP made it?', answer: v => v.trim() === '203.0.113.66', ok: 'Right.', no: 'Find the request with rows=1840.' },
            { type: 'ask', k: 'xss', label: 'The <script> request is…', options: ['Cross-site scripting', 'SQL injection', 'Directory traversal'], answer: v => v === 'Cross-site scripting', ok: 'Right: fixed with output encoding.', no: 'Script tags in input are a sign of…' },
            { type: 'ask', k: 'trav', label: 'The ../../etc/passwd request is…', options: ['Cross-site scripting', 'SQL injection', 'Directory traversal'], answer: v => v === 'Directory traversal', ok: 'Right: block ../ in file names.', no: '../ means "go up one folder".' }
          ] },
        { id: 'code', label: 'Code', desc: 'The one line that builds the query.',
          fields: [
            { type: 'pre', value: s => s.code === 'param' ? 'rows = db.query("SELECT student, grade FROM grades WHERE student = ?", [name])' : 'rows = db.query("SELECT student, grade FROM grades WHERE student = \'" + name + "\'")' },
            { type: 'select', k: 'code', label: 'Query style', options: [['concat', 'Join the input into the SQL text'], ['param', 'Parameterized query (input passed separately)']] }
          ] },
        { id: 'layers', label: 'Layers', desc: 'Add layers so one mistake is not the whole story.',
          fields: [
            { type: 'toggle', k: 'validate', label: 'Data validation', text: 'Reject names with quotes, < > or ../' },
            { type: 'select', k: 'dbUser', label: 'App\'s database account', options: [['admin', 'admin (can read every table)'], ['grades_ro', 'grades_reader (read-only, grades table only)']] },
            { type: 'toggle', k: 'generic', label: 'Error messages', text: 'Show a generic error, not database details' },
            { type: 'toggle', k: 'alert', label: 'Monitoring', text: 'Alert when one request returns more than 50 rows' },
            { type: 'select', k: 'risk', label: 'Risk register status', options: [['', 'Choose…'], ['open', 'Open: vulnerable'], ['mitigated', 'Mitigated: parameterized queries + layers, re-tested']] }
          ] }
      ]
    },
    fixes: [
      { id: 'broke', label: 'See the injection return every row (practice app)', area: 'Practice App', check: s => s.broke, hint: 'Search for x\' OR \'1\'=\'1 while the app joins input into the SQL.', why: 'The quote closes the text and adds an always-true condition, so every row is returned.', lesson: '5.1' },
      { id: 'log', label: 'Find the SQL injection in the log', area: 'Logs', check: s => s.logAtk === 'SQL injection' && s.logIp.trim() === '203.0.113.66', hint: 'Open Logs.', why: 'Single quotes and 500 database errors (probing), then one request returning far more rows than normal.', lesson: '5.6' },
      { id: 'others', label: 'Spot the XSS and directory traversal attempts', area: 'Logs', check: s => s.xss === 'Cross-site scripting' && s.trav === 'Directory traversal', hint: 'Open Logs.', why: 'Output encoding stops XSS; blocking ../ stops traversal.', lesson: '5.6' },
      { id: 'param', label: 'Fix the code with a parameterized query', area: 'Code', check: s => s.code === 'param', hint: 'Open Code.', why: 'Parameterized queries keep input as data, never as part of the command.', lesson: '5.1' },
      { id: 'retest', label: 'Prove it: attack returns 0 rows, ben still works', area: 'Practice App', check: s => s.code === 'param' && s.afterFix.attack && s.afterFix.normal, hint: 'After the fix, search the injection again, then ben.', why: 'The attack input returns 0 rows and normal input still works.', lesson: '5.1' },
      { id: 'least', label: 'Give the app a least-privilege database account', area: 'Layers', check: s => s.dbUser === 'grades_ro', hint: 'Open Layers.', why: 'Least privilege for the app\'s database account limits what any successful attack can read.', lesson: '5.1' },
      { id: 'layers', label: 'Add validation, generic errors and an alert', area: 'Layers', check: s => s.validate && s.generic && s.alert, hint: 'Open Layers.', why: 'Data validation, generic error messages, monitoring and alerts.', lesson: '5.1' }
    ],
    bonus: [
      { id: 'risk', label: 'Update the risk register', check: s => s.risk === 'mitigated', why: 'Record the risk: vulnerability, exploit, CIA impact, likelihood/impact, mitigation, status.', lesson: '5.6' }
    ],
    questions: {
      mc: { lo: '5.6.E', stim: '',
        q: 'A web log shows requests from one IP containing single quotes that return 500 database errors. Then the request /grades?student=x\' OR \'1\'=\'1 returns 1,840 rows (normal requests return 1). Which attack is this, and what is the best fix?',
        a: ['Cross-site scripting; block port 443', 'Buffer overflow; add more memory', 'SQL injection; use parameterized queries', 'Directory traversal; hide the SSID'], c: 2,
        why: 'Quotes and database errors followed by one request returning far more records than normal are SQL injection indicators; parameterized queries keep input as data.' },
      frq: { lo: '5.1.B, 5.1.C, 5.6.E',
        stem: 'Westfield\'s library catalog builds its search query by joining the search text directly into the SQL. Tonight\'s log shows one IP sending searches containing single quotes (500 database errors), then one search that returned every patron\'s name and email (2,300 rows; a normal search returns 1-20).',
        parts: [
          { p: '(a) Identify the attack, and cite two pieces of log evidence. (5.6.E)', model: 'SQL injection: searches with single quotes caused 500 database errors (probing); one search returned 2,300 rows instead of 1-20 (success).' },
          { p: '(b) Explain how the way the catalog builds its query made the attack possible. (5.1.B)', model: 'Joining search text into the SQL lets characters like \' and OR change the command itself, e.g. an always-true condition that matches every row.' },
          { p: '(c) Describe two mitigations, and explain how each would reduce the risk. (5.1.C)', model: 'Parameterized queries (search text always treated as data); least privilege for the catalog\'s database account (can\'t read patron emails it doesn\'t need). Also acceptable: input validation, generic error messages, alerts on huge row counts.' }
        ] }
    },
    worksheet: {
      goal: 'See SQL injection on a local practice app, find it in the log, and fix it with parameterized queries and layers.',
      steps: [
        'Safety: attack only your own local practice app with made-up data; never real websites or school portals.',
        'Normal use: input \'ben\' builds WHERE student = \'ben\' and returns one row; the app logs who asked, what, and how many rows.',
        'Break it (practice app only): input x\' OR \'1\'=\'1 closes the quote and adds an always-true condition, so every row is returned (SQL injection).',
        'Find it in the log: single quotes and 500 database errors (probing), then one request returning far more rows than normal; also spot XSS (<script>) and directory traversal (../).',
        'Fix it with a parameterized query (WHERE student = ?, input passed separately): the attack input returns 0 rows and normal input still works.',
        'Add layers: data validation, least privilege for the app\'s database account, generic error messages, monitoring and alerts; output encoding for XSS, length checks for buffer overflow, block ../ for traversal.',
        'Record the risk: vulnerability, exploit, CIA impact, likelihood/impact, mitigation, status.'
      ],
      diagram: { h: 140, boxes: [[10, 46, 130, 48, 'A', 'User input'], [190, 46, 140, 48, 'B', 'App builds query'], [380, 46, 130, 48, 'C', 'Database'], [560, 46, 100, 48, 'D', 'Log']],
        arrows: [[140, 70, 190, 70], [330, 70, 380, 70], [510, 70, 560, 70]],
        bank: 'Word bank: User input · App builds query · Database · Log',
        ask: 'Label the boxes. Write the SQL built for x\' OR \'1\'=\'1 under box B, then the parameterized version.' }
    }
  };
})();
