/* Hands-On Labs, Unit 2: Build a Bigger Network (Labs 3 to 5). Same shape as data.js.
   The exam questions and strong answers are word for word from the Hands-On Lab video build. */
(function () {
  const L = window.HOL_LABS;
  const nonDefault = v => v && !/^vlan0*\d+$/i.test(v.trim());
  const lastOctet = n => { const x = parseInt(n, 10); return isNaN(x) ? null : x; };
  const poolSize = r => { const a = lastOctet(r.start), b = lastOctet(r.end); return a == null || b == null || a < 2 || b > 254 || b < a ? 0 : b - a + 1; };
  const NEED = { staff: 60, students: 180, guests: 20 };

  // ---------------- Lab 3 ----------------
  L['lab-3'] = {
    unit: 2, num: '3', title: 'WiFi for a 200-Person School', los: '3.2.A, 3.2.B, 3.3.A, 3.3.B', lessons: ['3.2', '3.3'],
    video: 'SqfmHzvzUSI', videoAt: '2026-12-09T03:00:00Z',
    lede: 'Northgate High is opening with one WiFi network that was set up like a home router. Plan it again on the school\'s wireless controller: place the access point, split the groups, size the address pools, and lock down the logins.',
    breakIt: 'On the first day, 260 devices try to join one network whose address pool holds 100. Phones get addresses first and laptops get nothing. The shared password is on a poster, last year\'s seniors still know it, and a car parked by the front windows picks up the signal at full strength.',
    howTo: [
      'Read the setup and the device counts. Plan for devices, not people.',
      'Open each page of the controller: Access Point, Networks, DHCP and Security.',
      'Fix every setting and press Save on each page.',
      'Open the Policy Audit page to see what still fails. Then try the Challenge and the exam questions.'
    ],
    sim: {
      type: 'panel', title: 'Wireless Controller', addr: 'https://10.0.0.2/controller', who: 'Northgate High · IT admin',
      intro: 'The school has one router (connects to the internet), one switch (wires the building) and a wireless access point that broadcasts WiFi. 60 staff devices, 180 student devices and about 20 guest devices will join each day.',
      start: {
        ap: { place: 'front', power: 'High', beacon: true },
        nets: [
          { group: 'Staff', ssid: 'Northgate-WiFi', subnet: '10.0.0.0/24', sec: 'WPA-TKIP', auth: 'PSK' },
          { group: 'Students', ssid: 'Northgate-WiFi', subnet: '10.0.0.0/24', sec: 'WPA2-AES', auth: 'PSK' },
          { group: 'Guests', ssid: 'Northgate-WiFi', subnet: '10.0.0.0/24', sec: 'WPA-TKIP', auth: 'PSK' }
        ],
        dhcp: [
          { group: 'Staff', start: '100', end: '199', lease: '1 day' },
          { group: 'Students', start: '100', end: '199', lease: '1 day' },
          { group: 'Guests', start: '100', end: '199', lease: '1 day' }
        ],
        wps: true, poolAsk: ''
      },
      pages: [
        { id: 'ap', label: 'Access Point', desc: 'Where the access point sits and how far its signal reaches.',
          fields: [
            { type: 'select', k: 'ap.place', label: 'Location', options: [['front', 'Front office, by the street windows'], ['center', 'Center hallway, middle of the building'], ['lot', 'Gym wall facing the parking lot']] },
            { type: 'select', k: 'ap.power', label: 'Transmit power', options: ['High', 'Medium', 'Low'] },
            { type: 'toggle', k: 'ap.beacon', label: 'Staff network beacon', text: 'Broadcast the staff network name' },
            { type: 'note', value: 'Map: the front office windows are 8 meters from the street. The center hallway reaches every classroom.' }
          ] },
        { id: 'nets', label: 'Networks', desc: 'One network and subnet per group. Subnetting is a segmentation technique.',
          fields: [
            { type: 'table', k: 'nets', cols: [
              { key: 'group', label: 'Group', type: 'ro' },
              { key: 'ssid', label: 'Network name', type: 'text', w: 150 },
              { key: 'subnet', label: 'Subnet', type: 'select', options: ['10.0.0.0/24', '10.0.10.0/24', '10.0.20.0/24', '10.0.30.0/24'] },
              { key: 'sec', label: 'Encryption', type: 'select', options: [['WEP', 'WEP'], ['WPA-TKIP', 'WPA (TKIP)'], ['WPA2-AES', 'WPA2 (AES)'], ['WPA3', 'WPA3']] },
              { key: 'auth', label: 'Login', type: 'select', options: [['PSK', 'Shared passphrase'], ['EAP', 'Per-user EAP (Enterprise)']] }
            ] },
            { type: 'note', value: 'Per-user EAP logins check each person against the school\'s central authentication server. Guests usually use a passphrase from the front desk.' }
          ] },
        { id: 'dhcp', label: 'DHCP', desc: 'Each subnet hands out addresses from its own pool (last number of the address, 2 to 254).',
          fields: [
            { type: 'table', k: 'dhcp', cols: [
              { key: 'group', label: 'Group', type: 'ro' },
              { key: 'start', label: 'Pool start (.x)', type: 'text', w: 70 },
              { key: 'end', label: 'Pool end (.x)', type: 'text', w: 70 },
              { key: 'lease', label: 'Lease time', type: 'select', options: ['1 hour', '8 hours', '1 day'] }
            ] },
            { type: 'info', label: 'Pool sizes now', value: s => s.dhcp.map(r => `${r.group}: ${poolSize(r)} addresses (needs ${NEED[r.group.toLowerCase()]})`).join('<br>') },
            { type: 'ask', k: 'poolAsk', label: 'Pause and predict: how many addresses does a pool from .20 to .250 hold?', answer: v => v === '231', ok: 'Right: 250 minus 20, plus 1.', no: 'Count both ends: 250 - 20 + 1.' }
          ] },
        { id: 'sec', label: 'Security', desc: 'Setup shortcuts that skip the password.',
          fields: [{ type: 'toggle', k: 'wps', label: 'WPS', text: 'Allow push-button and PIN setup on the access point' }] },
        { id: 'audit', label: 'Policy Audit', desc: 'The wireless security policy is a managerial control. The settings you just changed are technical controls.',
          fields: [{ type: 'info', label: 'Audit result', value: s => {
            const rows = [
              ['Access point placed toward the middle, power not at maximum', s.ap.place === 'center' && s.ap.power !== 'High'],
              ['One subnet per group', new Set(s.nets.map(n => n.subnet)).size === 3 && !s.nets.some(n => n.subnet === '10.0.0.0/24')],
              ['WPA3 or WPA2 with AES on every network', s.nets.every(n => n.sec === 'WPA3' || n.sec === 'WPA2-AES')],
              ['Per-user logins for staff and students', s.nets[0].auth === 'EAP' && s.nets[1].auth === 'EAP'],
              ['WPS disabled', !s.wps],
              ['Pools big enough, short guest leases', s.dhcp.every(r => poolSize(r) >= NEED[r.group.toLowerCase()]) && s.dhcp[2].lease === '1 hour']
            ];
            return rows.map(([t, ok]) => `<span style="color:${ok ? '#1E7B4A' : '#B3392B'};font-weight:600">${ok ? 'PASS' : 'FAIL'}</span> ${t}`).join('<br>');
          } }] }
      ]
    },
    fixes: [
      { id: 'place', label: 'Move the access point to the middle of the building', area: 'Access Point', check: s => s.ap.place === 'center',
        hint: 'Open Access Point. Where does the signal end up when the box sits by the street windows?', why: 'A central access point covers the classrooms instead of the street, which hinders war driving.', lesson: '3.2' },
      { id: 'power', label: 'Lower the transmit power', area: 'Access Point', check: s => s.ap.power !== 'High',
        hint: 'Open Access Point.', why: 'Lower power keeps the signal inside the building where it belongs.', lesson: '3.2' },
      { id: 'subnets', label: 'Give staff, students and guests their own subnets', area: 'Networks',
        check: s => new Set(s.nets.map(n => n.subnet)).size === 3 && !s.nets.some(n => n.subnet === '10.0.0.0/24') && new Set(s.nets.map(n => n.ssid.trim().toLowerCase())).size === 3,
        hint: 'Open Networks. Every group shares one name and one subnet. Give each its own name and its own 10.0.x.0 subnet.', why: 'Separate subnets are segmentation: a compromised guest phone cannot easily reach staff laptops.', lesson: '3.3' },
      { id: 'enc', label: 'Use WPA3 or WPA2 with AES on every network', area: 'Networks', check: s => s.nets.every(n => n.sec === 'WPA3' || n.sec === 'WPA2-AES'),
        hint: 'Open Networks and look at the Encryption column.', why: 'WPA3 is best and WPA2 with AES is acceptable. Never WEP, and avoid TKIP (the original WPA).', lesson: '3.2' },
      { id: 'eap', label: 'Use per-user EAP logins for staff and students', area: 'Networks', check: s => s.nets[0].auth === 'EAP' && s.nets[1].auth === 'EAP',
        hint: 'Open Networks. A passphrase on a poster is shared with everyone, forever.', why: 'With EAP each person logs in with their own account, so deleting a graduate\'s account ends their access.', lesson: '3.2' },
      { id: 'wps', label: 'Turn off WPS', area: 'Security', check: s => !s.wps,
        hint: 'Open Security.', why: 'WPS is a shortcut around the password, and its PIN can be guessed.', lesson: '3.2' },
      { id: 'pools', label: 'Make each DHCP pool big enough', area: 'DHCP', check: s => s.dhcp.every(r => poolSize(r) >= NEED[r.group.toLowerCase()]),
        hint: 'Open DHCP. Students need 180 addresses but their pool holds 100.', why: 'When a pool runs out, DHCP has no free addresses and new devices get none.', lesson: '3.3' },
      { id: 'lease', label: 'Use a short lease on the guest network', area: 'DHCP', check: s => s.dhcp[2].lease === '1 hour',
        hint: 'Open DHCP. Guests come and go all day.', why: 'Short leases give a visitor\'s address back to the pool soon after they leave.', lesson: '3.3' }
    ],
    bonus: [
      { id: 'ask', label: 'Predict the size of a .20 to .250 pool', check: s => s.poolAsk === '231', why: 'A pool from .20 to .250 holds 231 addresses.', lesson: '3.3' },
      { id: 'extra', label: 'Size every pool with 20 percent extra', check: s => s.dhcp.every(r => poolSize(r) >= Math.ceil(NEED[r.group.toLowerCase()] * 1.2)),
        why: 'Room to grow: new devices arrive all year (staff 72, students 216, guests 24).', lesson: '3.3' },
      { id: 'beacon', label: 'Turn off the staff network beacon', check: s => !s.ap.beacon,
        why: 'Beacon off for the staff network is a layer, not a lock. Encryption and EAP still do the real work.', lesson: '3.2' }
    ],
    questions: {
      mc: { lo: '3.2.B',
        stim: 'An audit of the staff Wi-Fi shows: Authentication: shared passphrase (changed once a year). Former students still join the staff network.',
        q: 'Which change would best prevent this?',
        a: ['Hide the staff network\'s SSID', 'Require per-user EAP logins to an authentication server', 'Raise the access point\'s transmit power', 'Switch to WPA2-PSK with TKIP'],
        c: 1,
        why: 'With EAP each person logs in with their own account, so deleting a graduate\'s account ends their access. A only hides the network, C extends the signal, D is weaker encryption with the same shared password.' },
      frq: { lo: '3.2.B, 3.3.A, 3.3.B',
        stem: 'Northgate High has one Wi-Fi network, Northgate-WiFi: WPA2 with a shared passphrase printed on a poster, a DHCP pool from 10.0.0.100 to 10.0.0.199, and one access point by the front windows at maximum power. On the first day, 260 devices try to join and many get no address. A car is seen parked outside with a laptop open.',
        parts: [
          { p: '(a) Explain why many devices get no IP address.',
            model: 'The pool holds 100 addresses (.100 to .199) and 260 devices asked; after the last lease DHCP has no free addresses.' },
          { p: '(b) Identify two wireless settings the school should change, and explain how each improves security. (3.2.B)',
            model: 'Per-user EAP logins (WPA2/WPA3-Enterprise) instead of a shared passphrase, so a leaked password can\'t let anyone in; lower the power and move the access point toward the middle so the signal doesn\'t reach the street. Also acceptable: WPA3, beacon off, MAC filtering for staff.' },
          { p: '(c) Describe how creating separate staff, student and guest networks would help the school. (3.3.A, 3.3.B)',
            model: 'Each group gets its own subnet and pool, so phones can\'t use up laptop addresses, and a compromised device in one network can\'t easily reach the others (segmentation).' }
        ] }
    },
    worksheet: {
      goal: 'Plan WiFi for a school of 200+ people: place access points, give each group its own network and subnet, size DHCP pools, and use strong per-user logins.',
      steps: [
        'Know the three boxes: the router connects networks, the switch wires the building, the wireless access point broadcasts Wi-Fi. Plan for devices, not people.',
        'Place access points toward the middle of the building, aim antennas and lower power so the signal doesn\'t reach the street (hinders war driving); beacon off for the staff network is a layer, not a lock.',
        'Create one network and subnet per group (staff 10.0.10.x, students 10.0.20.x, guests 10.0.30.x): subnetting is a segmentation technique.',
        'Size the DHCP pools (a pool from .20 to .250 holds 231 addresses) and use short leases on the guest network.',
        'Choose strong encryption: WPA3 best, WPA2 with AES acceptable; never WEP, avoid TKIP (original WPA), disable WPS.',
        'Use per-user logins with EAP (WPA2/WPA3-Enterprise) to a central authentication server instead of a shared passphrase.',
        'Audit each access point against the wireless security policy (a managerial control); the settings are technical controls.'
      ],
      diagram: { h: 150, boxes: [[10, 52, 110, 46, 'A', 'Internet'], [160, 52, 110, 46, 'B', 'Router'], [310, 52, 110, 46, 'C', 'Switch'], [470, 6, 190, 40, 'D', 'Staff 10.0.10.x (EAP)'], [470, 56, 190, 40, 'E', 'Students 10.0.20.x (EAP)'], [470, 106, 190, 40, 'F', 'Guests 10.0.30.x (short lease)']],
        arrows: [[120, 75, 160, 75], [270, 75, 310, 75], [420, 66, 470, 26], [420, 75, 470, 76], [420, 84, 470, 126]],
        bank: 'Word bank: Internet · Router · Switch · Staff 10.0.10.x (EAP) · Students 10.0.20.x (EAP) · Guests 10.0.30.x (short lease)',
        ask: 'Label each box. Write how many addresses each pool needs, and circle where the access point should go.' }
    }
  };

  // ---------------- Lab 4 ----------------
  const PORTS = [
    ['Gi1/0/1', 'Staff PC, room 104', '10'], ['Gi1/0/2', 'Staff printer', '10'], ['Gi1/0/3', 'Student lab PC 1', '20'], ['Gi1/0/4', 'Student lab PC 2', '20'],
    ['Gi1/0/5', 'Hallway camera', '30'], ['Gi1/0/6', 'Gym camera', '30'], ['Gi1/0/7', 'File server', '40'], ['Gi1/0/8', 'Library smart TV', '50'],
    ['Gi1/0/9', 'Public wall jack, lobby', '50'], ['Gi1/0/10', 'Unused', 'shutdown']
  ];
  const START_VLAN = ['10', '10', '20', '10', '1', '1', '20', '10', '1', '1'];
  const portOk = (s, i) => i === 8 ? (s.ports[8].vlan === '50' || s.ports[8].vlan === 'shutdown') : s.ports[i].vlan === PORTS[i][2];
  const S20 = '10.0.20.0/24';
  L['lab-4'] = {
    unit: 2, num: '4', title: 'Split the Network with VLANs', los: '3.3.A, 3.3.B', lessons: ['3.3'],
    video: 'tgCxcjNi7JE', videoAt: '2026-12-10T03:00:00Z',
    lede: 'Eastside High has one flat network: staff, students, cameras, servers and guests all talk to each other. Split it into VLANs on the switch, put every port where it belongs, and write the rules between segments.',
    breakIt: 'A student lab PC picks up malware. On a flat network it can reach the file server with every grade and the staff PCs in the next room. Nothing stands in the way, so the malware moves sideways from machine to machine. That is lateral movement.',
    howTo: [
      'Open VLANs and create the five segments with readable names.',
      'Open Ports and put each port in the right VLAN. A public jack belongs in Guests or shut down, with port security on.',
      'Open Internet and Rules: cameras get no internet, students reach the learning platform but not the servers.',
      'Use the command line (show vlan brief) to check your work.'
    ],
    sim: {
      type: 'panel', title: 'Switch', addr: 'https://10.0.0.3/', who: 'Eastside High · core switch',
      intro: 'Segment plan: Staff (VLAN 10), Students (20), Cameras (30), Servers (40, highest security zone), Guests (50). Each VLAN gets its own subnet, 10.0.<VLAN>.0/24, and traffic between VLANs goes through the gateway, where rules can check it.',
      start: {
        vlans: [
          { id: '10', name: 'STAFF', on: true }, { id: '20', name: 'VLAN0020', on: true }, { id: '30', name: '', on: false },
          { id: '40', name: '', on: false }, { id: '50', name: '', on: false }
        ],
        ports: PORTS.map((p, i) => ({ port: p[0], desc: p[1], vlan: START_VLAN[i], ps: false })),
        net: { cams: true, guests: true, students: true },
        acl: [
          { act: 'PERMIT', proto: 'any', src: S20, dst: 'any', port: 'any' }
        ]
      },
      pages: [
        { id: 'vlans', label: 'VLANs', desc: 'Create each VLAN and give it a readable name (vlan 10 / name STAFF).',
          fields: [{ type: 'table', k: 'vlans', cols: [{ key: 'id', label: 'VLAN', type: 'ro' }, { key: 'name', label: 'Name', type: 'text', w: 130 }, { key: 'on', label: 'Created', type: 'toggle' }] }] },
        { id: 'ports', label: 'Ports', desc: 'Access ports: switchport mode access / switchport access vlan N. Port security limits each port to one known device.',
          fields: [{ type: 'table', k: 'ports', cols: [
            { key: 'port', label: 'Port', type: 'ro' }, { key: 'desc', label: 'Plugged in', type: 'ro' },
            { key: 'vlan', label: 'VLAN', type: 'select', options: [['1', '1 (default)'], ['10', '10 Staff'], ['20', '20 Students'], ['30', '30 Cameras'], ['40', '40 Servers'], ['50', '50 Guests'], ['shutdown', 'Shut down']] },
            { key: 'ps', label: 'Port security', type: 'toggle' }
          ] }] },
        { id: 'subnets', label: 'Subnets', desc: 'Each VLAN has its own subnet. The gateway (.1) is where rules check traffic between VLANs.',
          fields: [{ type: 'info', label: 'Subnets', value: '10: 10.0.10.0/24 · 20: 10.0.20.0/24 · 30: 10.0.30.0/24 · 40: 10.0.40.0/24 · 50: 10.0.50.0/24' },
            { type: 'info', label: 'Servers', value: 'Learning platform 10.0.40.10 (HTTPS 443) · File server 10.0.40.20 (445)' }] },
        { id: 'internet', label: 'Internet', desc: 'Which segments may reach the internet.',
          fields: [
            { type: 'toggle', k: 'net.cams', label: 'Cameras (VLAN 30)', text: 'Allow internet access' },
            { type: 'toggle', k: 'net.guests', label: 'Guests (VLAN 50)', text: 'Allow internet access' },
            { type: 'toggle', k: 'net.students', label: 'Students (VLAN 20)', text: 'Allow internet access' }
          ] },
        { id: 'rules', label: 'Rules', desc: 'ACL on the gateway for traffic coming from the Students VLAN (10.0.20.0/24). Ports: 443 HTTPS, 445 file sharing.',
          newRule: { act: 'DENY', proto: 'any', src: S20, dst: 'any', port: 'any' },
          fields: [{ type: 'rules', k: 'acl', cols: [
            { key: 'act', label: 'Action', type: 'select', options: ['PERMIT', 'DENY'] }, { key: 'proto', label: 'Protocol', type: 'select', options: ['any', 'TCP', 'UDP'] },
            { key: 'src', label: 'Source', type: 'text', w: 120 }, { key: 'dst', label: 'Destination', type: 'text', w: 120 }, { key: 'port', label: 'Port', type: 'text', w: 60 }
          ] }],
          tests: { k: 'acl', list: [
            { label: 'Student PC 10.0.20.31 → learning platform 10.0.40.10, TCP 443', pkt: { proto: 'TCP', src: '10.0.20.31', dst: '10.0.40.10', port: 443 }, allow: true },
            { label: 'Student PC 10.0.20.31 → file server 10.0.40.20, TCP 445', pkt: { proto: 'TCP', src: '10.0.20.31', dst: '10.0.40.20', port: 445 }, allow: false },
            { label: 'Student PC 10.0.20.31 → a website 142.250.72.14, TCP 443', pkt: { proto: 'TCP', src: '10.0.20.31', dst: '142.250.72.14', port: 443 }, allow: true }
          ] } }
      ],
      termTitle: 'Switch command line (try show vlan brief, show port-security, ping 10.0.40.20 from students)', prompt: 'Switch#',
      cmds(cmd, s) {
        const c = cmd.trim().toLowerCase();
        if (c === 'help' || c === '?') return ['show vlan brief · show port-security · show access-lists · ping <ip> from students|staff'];
        if (c === 'show vlan brief' || c === 'sh vlan br') {
          const out = ['VLAN Name                 Status    Ports', '---- -------------------- --------- ------------------------------'];
          const on = [{ id: '1', name: 'default', on: true }].concat(s.vlans.filter(v => v.on));
          on.forEach(v => out.push(`${v.id.padEnd(4)} ${(v.name || 'VLAN' + v.id.padStart(4, '0')).padEnd(20)} active    ${s.ports.filter(p => p.vlan === v.id).map(p => p.port).join(', ')}`));
          const off = s.ports.filter(p => p.vlan !== '1' && p.vlan !== 'shutdown' && !on.some(v => v.id === p.vlan));
          if (off.length) out.push('% Ports in a VLAN that does not exist yet: ' + off.map(p => p.port + ' (' + p.vlan + ')').join(', '));
          const sd = s.ports.filter(p => p.vlan === 'shutdown'); if (sd.length) out.push('Shut down: ' + sd.map(p => p.port).join(', '));
          return out;
        }
        if (c === 'show port-security') return ['Port      Secure  MaxMAC  Violation'].concat(s.ports.map(p => `${p.port.padEnd(9)} ${p.ps ? 'Yes' : 'No '}     ${p.ps ? '1' : '-'}       ${p.ps ? 'shutdown' : '-'}`));
        if (c === 'show access-lists') return ['Extended IP access list STUDENTS-IN'].concat(s.acl.map((r, i) => `  ${(i + 1) * 10} ${r.act.toLowerCase()} ${r.proto} ${r.src} ${r.dst}${/^any$/i.test(r.port) ? '' : ' eq ' + r.port}`));
        const m = c.match(/^ping\s+([\d.]+)(?:\s+from\s+(students|staff))?$/);
        if (m) {
          const from = m[2] || 'students';
          if (from === 'staff') return [`Sending 5 ICMP echos to ${m[1]} from 10.0.10.21:`, '!!!!!', 'Success rate is 100 percent (5/5)'];
          const d = window.HOL_FW.decide(s.acl, { proto: 'ICMP', src: '10.0.20.31', dst: m[1], port: 'icmp' });
          return [`Sending 5 ICMP echos to ${m[1]} from 10.0.20.31:`, d.allow ? '!!!!!' : 'UUUUU', d.allow ? 'Success rate is 100 percent (5/5)' : 'Success rate is 0 percent (0/5), blocked by ' + (d.i < 0 ? 'implicit deny' : 'rule ' + (d.i + 1))];
        }
        return null;
      }
    },
    fixes: [
      { id: 'vlans', label: 'Create all five VLANs with readable names', area: 'VLANs', check: s => s.vlans.every(v => v.on && nonDefault(v.name)),
        hint: 'Open VLANs. Three are missing, and one still has its default name.', why: 'Each segment needs to exist on the switch before ports can join it, and names make audits readable.', lesson: '3.3' },
      { id: 'staffstu', label: 'Put staff and student ports in the right VLANs', area: 'Ports', check: s => [0, 1, 2, 3].every(i => portOk(s, i)),
        hint: 'Open Ports. One student lab PC is in the staff VLAN.', why: 'A student PC in the staff VLAN can reach everything staff can reach.', lesson: '3.3' },
      { id: 'cams', label: 'Put the cameras in their own VLAN', area: 'Ports', check: s => portOk(s, 4) && portOk(s, 5),
        hint: 'Open Ports. The cameras are still in the default VLAN.', why: 'Cameras and smart devices often have weak software, so they live in their own segment.', lesson: '3.3' },
      { id: 'server', label: 'Put the file server in the Servers VLAN', area: 'Ports', check: s => portOk(s, 6),
        hint: 'Open Ports. The file server is sitting with the students.', why: 'Servers are the highest security zone and should be reachable only through rules.', lesson: '3.3' },
      { id: 'tv', label: 'Give the library smart TV the least access it needs', area: 'Ports', check: s => portOk(s, 7),
        hint: 'Open Ports. The TV needs the internet and nothing internal.', why: 'Guests gets the internet and nothing internal: the least access the TV needs.', lesson: '3.3' },
      { id: 'jacks', label: 'Lock down the public jack and the unused port', area: 'Ports', check: s => portOk(s, 8) && s.ports[8].ps && s.ports[9].vlan === 'shutdown',
        hint: 'Open Ports. A public jack belongs in the guest VLAN or shut down, with port security on. Unused ports should be shut down.', why: 'Anyone can plug into a public jack. Port security also stops MAC flooding.', lesson: '3.3' },
      { id: 'camnet', label: 'Cut the cameras off from the internet', area: 'Internet', check: s => !s.net.cams,
        hint: 'Open Internet.', why: 'Cameras only need to reach the recorder. Without internet they cannot be controlled from outside.', lesson: '3.3' },
      { id: 'acl', label: 'Students reach the learning platform and the internet, not the servers', area: 'Rules',
        check: s => L['lab-4'].sim.pages[4].tests.list.every(t => window.HOL_FW.decide(s.acl, t.pkt).allow === t.allow),
        hint: 'Open Rules. Add a PERMIT for TCP 443 to 10.0.40.10, then a DENY for 10.0.40.0/24, above the broad PERMIT. Check the test table.', why: 'Rules at the gateway block lateral movement between segments while still allowing what each group needs.', lesson: '3.3' }
    ],
    bonus: [
      { id: 'allps', label: 'Turn on port security on every access port in use', check: s => s.ports.slice(0, 9).every(p => p.ps), why: 'Each port accepts only its known device, which stops MAC flooding and rogue devices.', lesson: '3.3' },
      { id: 'staffrule', label: 'Also block students from the staff subnet', check: s => !window.HOL_FW.decide(s.acl, { proto: 'TCP', src: '10.0.20.31', dst: '10.0.10.21', port: 445 }).allow && window.HOL_FW.decide(s.acl, { proto: 'TCP', src: '10.0.20.31', dst: '142.250.72.14', port: 443 }).allow,
        why: 'Students have no reason to reach staff PCs directly.', lesson: '3.3' },
      { id: 'cli', label: 'Check your work with show vlan brief', check: s => !!s.usedCmd, why: 'Real switch admins verify every change from the command line.', lesson: '3.3' }
    ],
    questions: {
      mc: { lo: '3.3.B',
        stim: 'Eastside High\'s segment plan: VLAN 10 Staff (servers, printers, internet), VLAN 20 Students (internet + learning platform), VLAN 30 Cameras (camera recorder only, no internet), VLAN 40 Servers (only from Staff), VLAN 50 Guests (internet only).',
        q: 'A new smart TV for the library needs the internet. Which VLAN should it join?',
        a: ['VLAN 10, Staff', 'VLAN 40, Servers', 'VLAN 50, Guests', 'VLAN 30, Cameras'],
        c: 2,
        why: 'Guests gets the internet and nothing internal: the least access the TV needs. A and B expose staff data or servers to a device with weak software; D has no internet.' },
      frq: { lo: '3.3.A, 3.3.B',
        stem: 'A public library has one flat network. The checkout desk PCs (with patron records), the public computers, visitor Wi-Fi, security cameras, and the server for the library\'s public website all share it.',
        parts: [
          { p: '(a) Identify two ways the library could segment its network, and name what each would separate. (3.3.A)',
            model: 'VLANs with their own subnets to separate checkout PCs, public computers, visitor Wi-Fi and cameras on shared switches; a screened subnet (DMZ) for the public website server, between the internet and the internal network.' },
          { p: '(b) Explain how segmentation would limit the damage if malware infected a public computer. (3.3.B)',
            model: 'The public computers are in their own segment and inter-segment rules deny traffic to the checkout PCs, so the malware can\'t spread (blocks lateral movement).' },
          { p: '(c) Explain why the patron-records segment should have stricter security controls than the visitor Wi-Fi segment. (3.3.B)',
            model: 'Patron records are sensitive personal data, so that segment is a higher-security zone with stricter rules (only staff, specific ports); visitor Wi-Fi only needs internet access.' }
        ] }
    },
    worksheet: {
      goal: 'Split one flat school network into VLANs, put each port in the right segment, and write rules for what each segment may reach.',
      steps: [
        'Decide segments by need and sensitivity: Staff (VLAN 10), Students (20), Cameras (30), Servers (40, highest security zone), Guests (50).',
        'Create the VLANs on the switch with readable names (vlan 10 / name STAFF ...).',
        'Put each port in the right VLAN (switchport mode access / switchport access vlan 10) and check with show vlan brief; fix any port in the wrong VLAN.',
        'Give each VLAN its own subnet (10.0.10.0/24 ...); traffic between VLANs goes through the gateway, where rules can check it.',
        'Write ACL rules between segments (students: HTTPS to the learning platform, deny the server subnet, allow the internet) and test with ping: blocked from Students, allowed from Staff.',
        'Put cameras and smart devices in their own VLAN with no internet access.',
        'Check every port: a public jack belongs in the guest VLAN or shut down, with port security on (stops MAC flooding).'
      ],
      diagram: { h: 160, boxes: [[255, 6, 160, 40, 'A', 'Gateway (rules between VLANs)'], [10, 100, 120, 52, 'B', 'VLAN 10 Staff'], [140, 100, 120, 52, 'C', 'VLAN 20 Students'], [270, 100, 120, 52, 'D', 'VLAN 30 Cameras (no internet)'], [400, 100, 120, 52, 'E', 'VLAN 40 Servers'], [530, 100, 130, 52, 'F', 'VLAN 50 Guests']],
        arrows: [[300, 46, 70, 100], [320, 46, 200, 100], [335, 46, 330, 100], [350, 46, 460, 100], [370, 46, 595, 100]],
        bank: 'Word bank: Gateway (rules between VLANs) · VLAN 10 Staff · VLAN 20 Students · VLAN 30 Cameras (no internet) · VLAN 40 Servers · VLAN 50 Guests',
        ask: 'Label the boxes. Write one device that belongs in each VLAN, and draw an X on the path a student PC must not take.' }
    }
  };

  // ---------------- Lab 5 ----------------
  const runCfg = s => [
    'hostname EDGE-RTR',
    s.r.local ? 'username admin privilege 15 password 0 cisco123' : '! no local accounts',
    s.r.aaa ? 'aaa new-model\naaa authentication login default group tacacs+\ntacacs server CENTRAL address ipv4 10.0.40.5' : '! aaa not configured',
    s.r.sshv === '2' ? 'ip ssh version 2' : 'ip ssh version 1',
    s.r.web ? 'ip http server' : 'no ip http server',
    'line vty 0 4',
    ' transport input ' + (s.r.telnet ? 'telnet ssh' : 'ssh'),
    s.r.keys ? ' login authentication default\n ip ssh pubkey-chain' : ' login authentication default'
  ].join('\n');
  const swCfg = s => [
    'hostname ACCESS-SW1',
    s.w.local ? 'username tech password tech123' : '! no local accounts',
    'interface range Gi1/0/1 - 24',
    ' switchport mode access',
    s.w.ps ? ' switchport port-security\n switchport port-security maximum ' + s.w.max + (s.w.sticky ? '\n switchport port-security mac-address sticky' : '') + '\n switchport port-security violation ' + s.w.viol : ' ! port-security disabled',
    s.w.macf ? 'mac access-list extended KNOWN-DEVICES (applied)' : '! mac-filter off'
  ].join('\n');
  L['lab-5'] = {
    unit: 2, num: '5', title: 'Secure the Router and Switch', los: '3.2.A', lessons: ['3.2', '3.1'],
    video: '37mWYJACzgE', videoAt: '2026-12-11T03:00:00Z',
    lede: 'Read the school\'s written policies, then audit the router, the switch and the VPN line by line. Every setting that breaks a policy gets fixed, and the audit has to pass at the end.',
    breakIt: 'Strangers plug laptops into hallway wall jacks and get straight onto the network. The router still accepts Telnet, so the admin password crosses the network in plain text, and a local account called admin with the password cisco123 works on every device.',
    howTo: [
      'Open Policies and read the three policies. They are managerial controls.',
      'Open Router, Switch and VPN. Compare each setting with the policy and fix it. The running configuration updates as you save.',
      'Open Audit and keep going until every rule passes.'
    ],
    sim: {
      type: 'panel', title: 'Network Config Manager', addr: 'https://10.0.0.4/audit', who: 'Audit: EDGE-RTR, ACCESS-SW1, VPN',
      intro: 'You are auditing the school\'s edge router, one access switch and the staff VPN against the written security policies.',
      start: {
        r: { telnet: true, sshv: '1', web: true, local: true, aaa: false, keys: false },
        w: { local: true, ps: false, max: '4', sticky: false, viol: 'protect', macf: false },
        v: { split: true, mfa: false, roles: false },
        attackAsk: ''
      },
      pages: [
        { id: 'pol', label: 'Policies', desc: 'Written policies are managerial controls: rules people follow and auditors check.',
          fields: [{ type: 'info', label: 'Router policy', value: 'Ban local user accounts. Disable unnecessary services like Telnet. Require a firewall.' },
            { type: 'info', label: 'Switch policy', value: 'Ban local accounts. Turn on port security. Use MAC filtering.' },
            { type: 'info', label: 'VPN policy', value: 'Role-based access. Keys or MFA. No split tunneling.' }] },
        { id: 'router', label: 'Router', desc: 'EDGE-RTR settings.',
          fields: [
            { type: 'toggle', k: 'r.telnet', label: 'Telnet (port 23)', text: 'Allow Telnet logins' },
            { type: 'select', k: 'r.sshv', label: 'SSH version', options: [['1', 'SSH version 1'], ['2', 'SSH version 2']] },
            { type: 'toggle', k: 'r.web', label: 'Web admin page', text: 'ip http server' },
            { type: 'toggle', k: 'r.aaa', label: 'Central login (AAA)', text: 'Log in through the TACACS+/RADIUS server' },
            { type: 'toggle', k: 'r.local', label: 'Local account', text: 'username admin password cisco123' },
            { type: 'toggle', k: 'r.keys', label: 'Key-based SSH', text: 'Use SSH keys for admins' },
            { type: 'pre', label: 'Running configuration', value: s => runCfg(s).split('\n').map(l => /telnet|password 0|version 1|ip http server$/.test(l) ? `<span class="hl">${l.replace(/</g, '&lt;')}</span>` : l.replace(/</g, '&lt;')).join('\n') }
          ],
          onSave: s => s.r.local && !s.r.aaa ? { text: 'Saved. Careful: delete the local account only after central login (AAA) works, or you lock yourself out.', ok: true } : null },
        { id: 'switch', label: 'Switch', desc: 'ACCESS-SW1 settings for the hallway and classroom wall jacks.',
          fields: [
            { type: 'toggle', k: 'w.local', label: 'Local account', text: 'username tech password tech123' },
            { type: 'toggle', k: 'w.ps', label: 'Port security', text: 'On for all access ports' },
            { type: 'select', k: 'w.max', label: 'Maximum MAC addresses', options: ['1', '2', '4'] },
            { type: 'toggle', k: 'w.sticky', label: 'Sticky MAC', text: 'Learn and remember the first device on each port' },
            { type: 'select', k: 'w.viol', label: 'On a violation', options: [['protect', 'protect (drop silently)'], ['restrict', 'restrict (drop and log)'], ['shutdown', 'shutdown (turn the port off)']] },
            { type: 'toggle', k: 'w.macf', label: 'MAC filtering', text: 'Only known device addresses' },
            { type: 'pre', label: 'Running configuration', value: s => swCfg(s).replace(/</g, '&lt;') }
          ] },
        { id: 'vpn', label: 'VPN', desc: 'Staff remote access.',
          fields: [
            { type: 'toggle', k: 'v.split', label: 'Split tunneling', text: 'Send only school traffic through the VPN' },
            { type: 'toggle', k: 'v.mfa', label: 'MFA or keys', text: 'Require MFA or a key at login' },
            { type: 'toggle', k: 'v.roles', label: 'Role-based access', text: 'Each role reaches only what it needs' }
          ] },
        { id: 'audit', label: 'Audit', desc: 'Every line compared with the policy.',
          fields: [{ type: 'info', label: 'Result', value: s => {
            const rows = [
              ['Router: no Telnet; SSH version 2', !s.r.telnet && s.r.sshv === '2'], ['Router: unused web admin page off', !s.r.web],
              ['Router: central login, no local accounts', s.r.aaa && !s.r.local], ['Switch: no local accounts', !s.w.local],
              ['Switch: port security (max 1, sticky, shutdown)', s.w.ps && s.w.max === '1' && s.w.sticky && s.w.viol === 'shutdown'], ['Switch: MAC filtering', s.w.macf],
              ['VPN: no split tunneling', !s.v.split], ['VPN: MFA or keys', s.v.mfa]
            ];
            return rows.map(([t, ok]) => `<span style="color:${ok ? '#1E7B4A' : '#B3392B'};font-weight:600">${ok ? 'PASS' : 'FAIL'}</span> ${t}`).join('<br>');
          } },
          { type: 'ask', k: 'attackAsk', label: 'Which attack does port security on the wall jacks stop?', options: ['Phishing', 'MAC flooding', 'SQL injection', 'Shoulder surfing'], answer: v => v === 'MAC flooding', ok: 'Right. It also stops MAC spoofing and rogue devices at wall jacks.', no: 'Think about what happens at the switch port itself.' }] }
      ]
    },
    fixes: [
      { id: 'telnet', label: 'Turn Telnet off and use SSH version 2', area: 'Router', check: s => !s.r.telnet && s.r.sshv === '2',
        hint: 'Open Router. Policy: disable unnecessary services like Telnet.', why: 'Telnet sends the login unencrypted. SSH v2 encrypts it (transport input ssh).', lesson: '3.2' },
      { id: 'web', label: 'Turn off the unused web admin page', area: 'Router', check: s => !s.r.web,
        hint: 'Open Router.', why: 'Every service left on is another way in. Turn off what nobody uses.', lesson: '3.2' },
      { id: 'aaa', label: 'Replace the router\'s local account with central login', area: 'Router', check: s => s.r.aaa && !s.r.local,
        hint: 'Open Router. Turn on AAA first, then remove the local account.', why: 'Central accounts can be removed in one place when someone leaves; a shared local password cannot.', lesson: '3.2' },
      { id: 'swlocal', label: 'Remove the switch\'s local account', area: 'Switch', check: s => !s.w.local,
        hint: 'Open Switch. Policy: ban local accounts.', why: 'tech/tech123 is weak, guessable and not centrally removable.', lesson: '3.2' },
      { id: 'ps', label: 'Turn on port security: max 1, sticky, shutdown', area: 'Switch', check: s => s.w.ps && s.w.max === '1' && s.w.sticky && s.w.viol === 'shutdown',
        hint: 'Open Switch. One device per wall jack, remember it, and turn the port off if a stranger plugs in.', why: 'Port security stops MAC flooding, spoofing and rogue devices at wall jacks.', lesson: '3.1' },
      { id: 'macf', label: 'Turn on MAC filtering as an extra layer', area: 'Switch', check: s => s.w.macf,
        hint: 'Open Switch.', why: 'MAC filtering is an extra layer only, because MAC addresses can be spoofed.', lesson: '3.2' },
      { id: 'split', label: 'Prohibit VPN split tunneling', area: 'VPN', check: s => !s.v.split,
        hint: 'Open VPN.', why: 'With split tunneling, a staff laptop is on the open internet and the school network at the same time.', lesson: '3.2' },
      { id: 'mfa', label: 'Require MFA or keys on the VPN', area: 'VPN', check: s => s.v.mfa,
        hint: 'Open VPN.', why: 'A stolen password alone is no longer enough to get in.', lesson: '3.2' }
    ],
    bonus: [
      { id: 'keys', label: 'Use key-based SSH logins', check: s => s.r.keys, why: 'Keys cannot be guessed the way passwords can.', lesson: '3.2' },
      { id: 'roles', label: 'Turn on role-based VPN access', check: s => s.v.roles, why: 'Each person reaches only the systems their role needs (least privilege).', lesson: '3.2' },
      { id: 'attack', label: 'Name the attack port security stops', check: s => s.attackAsk === 'MAC flooding', why: 'Port security limits how many MAC addresses a port accepts, so a flood of fake addresses is shut down.', lesson: '3.1' }
    ],
    questions: {
      mc: { lo: '3.2.A',
        stim: 'A switch configuration shows: username tech password tech123; interface port 1-24 port-security disabled; mac-filter off; service ssh enable.',
        q: 'Strangers plug laptops into hallway wall jacks and get on the network. Which control best fixes this?',
        a: ['Switch the Wi-Fi to WPA3', 'Turn on port security and MAC filtering on the switch', 'Disable SSH on the switch', 'Prohibit VPN split tunneling'],
        c: 1,
        why: 'Port security and MAC filtering stop unknown devices at the switch port. A protects Wi-Fi, not wired jacks; D is a VPN rule; C removes the secure way to manage the switch.' },
      frq: { lo: '3.2.A',
        stem: 'A bike shop\'s router configuration includes: username owner password 0 Bikes123; line vty 0 4 / transport input telnet ssh; no firewall rule on the internet interface. The shop\'s written router security policy bans local user accounts, requires unnecessary services to be disabled, and requires a firewall.',
        parts: [
          { p: '(a) Identify two lines that violate the router security policy, and explain the risk of each. (3.2.A)',
            model: 'The local account owner/Bikes123 (breaks the ban on local accounts; weak, guessable, not centrally removable); transport input telnet (unnecessary, unencrypted service). Also acceptable: no firewall on the internet interface.' },
          { p: '(b) Explain why changing Bikes123 to a much longer password would not fix the Telnet problem.',
            model: 'Telnet sends the login unencrypted, so an on-path adversary can read any password regardless of length; disable Telnet and use SSH.' },
          { p: '(c) Classify the written policy and the router settings as managerial or technical controls, and explain the difference. (3.2.A)',
            model: 'The written policy is a managerial control (a rule people follow and auditors check); the router settings that enforce it (SSH only, firewall) are technical controls.' }
        ] }
    },
    worksheet: {
      goal: 'Audit a router, a switch and a VPN against written security policies, fix every line that breaks a rule, and re-audit.',
      steps: [
        'Read the policies (managerial controls): router (ban local user accounts, disable unnecessary services like Telnet, require a firewall), switch (ban local accounts, port security, MAC filtering), VPN (role-based access, keys or MFA, no split tunneling).',
        'Audit the router configuration line by line against the policy.',
        'Turn Telnet off and SSH v2 on (transport input ssh); turn off the unused web admin page; prefer key-based logins.',
        'Replace local accounts with central authentication (AAA with a TACACS+/RADIUS server) and delete the local admin account.',
        'Turn on port security on access ports (maximum 1, sticky MAC, violation shutdown) to stop MAC flooding, spoofing and rogue devices at wall jacks.',
        'Use MAC filtering as an extra layer (MACs can be spoofed); prohibit VPN split tunneling and require MFA or keys.',
        'Re-audit and record that every rule passes.'
      ],
      diagram: { h: 150, boxes: [[10, 54, 120, 44, 'A', 'Internet'], [170, 54, 130, 44, 'B', 'Router: SSH v2 only, AAA'], [340, 54, 130, 44, 'C', 'Switch: port security'], [510, 8, 150, 40, 'D', 'Wall jack (max 1 MAC)'], [510, 104, 150, 40, 'E', 'Login server (TACACS+/RADIUS)']],
        arrows: [[130, 76, 170, 76], [300, 76, 340, 76], [470, 68, 510, 28], [470, 84, 510, 124]],
        bank: 'Word bank: Internet · Router: SSH v2 only, AAA · Switch: port security · Wall jack (max 1 MAC) · Login server (TACACS+/RADIUS)',
        ask: 'Label the boxes. Next to each device, write one policy rule it must follow and the attack that rule prevents.' }
    }
  };
})();
