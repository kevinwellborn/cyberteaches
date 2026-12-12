// AP Networking Classroom Edition · Unit 3 browser lab: "School Network Help Desk". Original CyberTeaches scenarios.
// Read by academy/apnetworking/lab.js. A segmented school LAN (VLAN 10 Staff 10.20.1.0/24, VLAN 20 Students 10.20.2.0/24,
// VLAN 30 Cameras 10.20.3.0/24, VLAN 50 Servers 10.20.5.0/24). Each case has one root cause (problem flag):
//   vlan = a teacher PC's switch port is in the Students VLAN · acl = DENY ALL was moved up the firewall ACL, so nobody reaches
//   the servers · dhcp = the Students DHCP pool is too small for 40 new Chromebooks (169.254 addresses) · wifi = the library WAP
//   was put in a closet behind metal shelves (−80 dBm at the tables).
// Tools: the affected device's Terminal, the switch console, the router (DHCP pools and firewall ACL), a Wi-Fi analyzer and
// the network document (IP scheme and update log).
(function(APN){
APN.SIM_LABS = APN.SIM_LABS || {};
APN.SIM_LABS[3] = {
  unit: 3, title: 'School Network Help Desk', short: 'Browser lab', device: 'the school network', screen: 'network',
  intro: 'You are on the district network team. Four tickets came in from Westbrook High, a school network split into VLANs and subnets. Each one has a different root cause. Ask questions, collect evidence with the device\'s Terminal, the switch, the router\'s DHCP and firewall settings, the Wi-Fi analyzer and the network document, choose a theory, fix the root cause, verify the fix, and write up the ticket.',
  termHello: 'CyberTeaches Terminal on the affected device. Type help to see the commands.',
  causes: [
    ['vlan', 'A switch port is assigned to the wrong VLAN'],
    ['acl', 'A firewall rule in the wrong order blocks the path'],
    ['dhcp', 'The DHCP pool for the segment is too small (it ran out of addresses)'],
    ['wifi', 'The wireless access point is in a bad spot, so the signal is weak'],
    ['power', 'A power problem keeps rebooting the equipment'],
    ['isp', 'The internet service provider (ISP) is having an outage']
  ],
  theoryHints: {
    power: 'Not yet. Has any device rebooted, or does the document mention power? A power problem would show up as reboots, not as one kind of traffic failing.',
    isp: 'Not yet. Can the device reach the internet? An ISP outage would stop internet access for every segment, not just one device or one path.'
  },
  cases: [
    { id: 'A', name: 'Room 112\'s teacher PC', problem: 'vlan', avatar: '👩🏽‍🏫',
      report: 'Since this morning my desktop in Room 112 cannot open the grade book. Websites load fine, and the shared student folders open. Every other teacher on my hall can use the grade book.',
      ask: [['When did it start?', 'This morning. The custodians moved furniture last night, and the IT student aide re-patched some cables in the closet.'],
        ['Does anything else fail?', 'Only the grade book and the staff folder. The internet works, and I can open the student shared folder.'],
        ['Is it one device or many?', 'Just my PC. Mr. Diaz next door is in the grade book right now.'],
        ['How does the PC connect?', 'A cable from the wall jack. The light on the jack is on.']] },
    { id: 'B', name: 'The whole staff', problem: 'acl', avatar: '🧑🏻‍💼',
      report: 'Nobody in the building can open the file server or the grade book. Teachers and students can still browse the web. This started first thing this morning.',
      ask: [['When did it start?', 'At 7:30 this morning, when teachers arrived. Last night a new technician did some "cleanup" on the router.'],
        ['Is it every device or just one?', 'Every device in every segment. Staff and students are both affected.'],
        ['Can people reach the internet?', 'Yes. Websites and email work for everyone.'],
        ['Did anyone check the servers?', 'The server team says both servers are running normally and their own console looks fine.']] },
    { id: 'C', name: 'Lab C\'s new Chromebooks', problem: 'dhcp', avatar: '🧑🏾‍🎓',
      report: 'We got 40 new Chromebooks for Lab C. About ten of them work, but the rest connect to the student Wi-Fi and say "No internet." The old Chromebooks still work.',
      ask: [['When did it start?', 'Today, when we unboxed and turned on the new Chromebooks.'],
        ['Do the ones that fail have the right Wi-Fi password?', 'Yes. They say Connected, then No internet.'],
        ['Did anything else change?', 'No changes to the network that I know of. Last week the old laptop cart was moved to the middle school, but those laptops were on this network until Friday.'],
        ['Do the working ones do anything different?', 'No. They are the same model. The first ones we turned on work; the later ones do not.']] },
    { id: 'D', name: 'The library tables', problem: 'wifi', avatar: '👨🏼‍🏫',
      report: 'Students at the back tables of the library keep losing Wi-Fi, and videos buffer forever. At the front desk it works fine. The new library WAP was supposed to fix this.',
      ask: [['When did it start?', 'Two weeks ago, after the library remodel. They installed the WAP during the remodel.'],
        ['Where is the WAP?', 'I am not sure. The contractors put it somewhere out of sight so it would look neat.'],
        ['Is it every device?', 'Every device at the back tables: phones, Chromebooks and the library laptops. Wired computers at the front desk are fine.'],
        ['Does the wired network work?', 'Yes. The wired catalog computers never have problems.']] }
  ]
};

const SEG = { 10: ['STAFF', '10.20.1'], 20: ['STUDENTS', '10.20.2'], 30: ['CAMERAS', '10.20.3'], 50: ['SERVERS', '10.20.5'] };
const ACL0 = [
  {id: 'r1', act: 'ALLOW', src: 'STAFF', dst: 'SERVERS', svc: 'file, grade book, ping'},
  {id: 'r2', act: 'ALLOW', src: 'STUDENTS', dst: 'FILE', svc: 'file server only, ping'},
  {id: 'r3', act: 'DENY', src: 'STUDENTS', dst: 'STAFF', svc: 'all'},
  {id: 'r4', act: 'ALLOW', src: 'ANY', dst: 'INTERNET', svc: 'HTTPS 443, DNS 53'},
  {id: 'r5', act: 'DENY', src: 'ANY', dst: 'ALL', svc: 'all (DENY ALL)'}
];

// The case engine. x = {C, S, LAB, esc, bar, $, term, useTool, noteFix, restart, terminal} from lab.js.
APN.SIM_LABS[3].engine = function(x){
const {C, S, esc, term, useTool, noteFix} = x;
const P = C.problem;
const byId = id => ACL0.find(r => r.id === id);
Object.assign(S, { port12: P === 'vlan' ? 20 : 10, ports: {9: 10, 10: 10, 11: 10, 13: 20, 14: 20, 21: 30},
  acl: (P === 'acl' ? ['r4', 'r5', 'r1', 'r2', 'r3'] : ['r1', 'r2', 'r3', 'r4', 'r5']).map(byId), deleted: [],
  poolEnd: P === 'dhcp' ? 150 : 250, lease: P === 'dhcp' ? '8 days' : '1 day', renewed: P !== 'vlan' && P !== 'dhcp', wap: P === 'wifi' ? 'closet' : 'ceiling', rtTab: 'dhcp' });

// The affected device: which segment it is really on, and its address.
const who = {vlan: 'Rm112-Teacher-PC', acl: 'Staff laptop (Ms. Ortiz)', dhcp: 'Chromebook-C37', wifi: 'Library Chromebook (back table)'}[P];
const homeSeg = P === 'vlan' || P === 'acl' ? 10 : 20;
const realSeg = () => P === 'vlan' ? S.port12 : homeSeg;
const poolSize = () => S.poolEnd - 99;
const poolOk = () => poolSize() >= 81;   // 21 stale leases (old cart) + 20 older Chromebooks + 40 new Chromebooks
let leasedSeg = P === 'vlan' ? 20 : homeSeg;   // the segment the device got its current address in
function addr(){
  if(P === 'dhcp' && !(poolOk() && S.renewed)) return {ip: '169.254.61.18', mask: '255.255.0.0', gw: '', seg: null};
  if(S.renewed) leasedSeg = realSeg();
  const last = {vlan: 144, acl: 57, dhcp: 137, wifi: 88}[P];
  return {ip: SEG[leasedSeg][1] + '.' + last, mask: '255.255.255.0', gw: SEG[leasedSeg][1] + '.1', seg: leasedSeg};
}
// Can the device reach a destination? Same segment = switch; otherwise the router's ACL (top to bottom, first match).
function aclAllows(srcName, dst){
  for(const r of S.acl){
    const srcOk = r.src === 'ANY' || r.src === srcName;
    const dstOk = r.dst === 'ALL' || r.dst === dst || (r.dst === 'SERVERS' && (dst === 'FILE' || dst === 'GRADE')) || (r.dst === 'STAFF' && dst === 'STAFF');
    if(srcOk && dstOk) return r.act === 'ALLOW';
  }
  return false;
}
function reach(host){
  const a = addr(); if(!a.seg) return 'none';
  if(a.seg !== realSeg()) return 'none';   // an address from the old VLAN does not work on the new one
  const wifiBad = P === 'wifi' && S.wap !== 'ceiling';
  const t = TARGETS[host]; if(!t) return /^10\.20\./.test(host) ? 'none' : (aclAllows(SEG[a.seg][0], 'INTERNET') ? (wifiBad ? 'lossy' : 'ok') : 'none');
  if(t.gw) return t.seg === a.seg ? (wifiBad ? 'lossy' : 'ok') : 'none';
  if(t.seg === a.seg) return wifiBad ? 'lossy' : 'ok';
  return aclAllows(SEG[a.seg][0], t.dst) ? (wifiBad ? 'lossy' : 'ok') : 'blocked';
}
const TARGETS = { '10.20.1.1': {gw: 1, seg: 10}, '10.20.2.1': {gw: 1, seg: 20}, '10.20.3.1': {gw: 1, seg: 30}, '10.20.5.1': {gw: 1, seg: 50},
  '10.20.5.10': {seg: 50, dst: 'FILE', name: 'fileserver'}, '10.20.5.20': {seg: 50, dst: 'GRADE', name: 'gradebook'}, '10.20.1.25': {seg: 10, dst: 'STAFF', name: 'staff-printer'} };
const NAMES = {fileserver: '10.20.5.10', gradebook: '10.20.5.20', 'staff-printer': '10.20.1.25'};

function fixed(){
  if(P === 'vlan') return S.port12 === 10 && S.renewed && addr().seg === 10;
  if(P === 'acl') return S.acl[S.acl.length - 1].id === 'r5' && S.acl.length === 5;
  if(P === 'dhcp') return poolOk() && S.renewed;
  if(P === 'wifi') return S.wap === 'ceiling';
  return false;
}
const signal = () => S.wap === 'ceiling' ? {front: -52, tables: -58, back: -61} : S.wap === 'closet' ? {front: -60, tables: -76, back: -82} : {front: -71, tables: -84, back: -88};
const row = (k, v, warn) => `<tr${warn ? ' class="warnrow"' : ''}><td>${k}</td><td>${v}</td></tr>`;
const tab = (k, l) => `<button class="t2${S.rtTab === k ? ' on' : ''}" data-rt="${k}">${l}</button>`;
const PORTS = [[9, 'Rm109 Teacher PC'], [10, 'Rm110 Teacher PC'], [11, 'Rm111 Teacher PC'], [12, 'Rm112 Teacher PC'], [13, 'Lab A student PCs'], [14, 'Lab B student PCs'], [21, 'Hall camera']];
const portVlan = n => n === 12 ? S.port12 : S.ports[n];
const PLAN = {9: 10, 10: 10, 11: 10, 12: 10, 13: 20, 14: 20, 21: 30};

const APPS = {
  terminal: x.terminal,
  switch: { icon: '🔀', name: 'Switch console', draw(){
    useTool('switch');
    return `<p class="muted small">Access switch SW-2 (second floor closet). <code>show vlan brief</code>, and the ports on this hall. Change a port's VLAN with the menu.</p>
      <table class="simt"><thead><tr><th>Port</th><th>Device (from the jack label)</th><th>VLAN</th><th></th></tr></thead><tbody>${PORTS.map(([n, d]) => { const v = portVlan(n);
        return `<tr><td>fa0/${n}</td><td>${esc(d)}</td><td>${v} ${SEG[v][0]}</td><td><select data-port="${n}">${[10, 20, 30].map(k => `<option value="${k}"${k === v ? ' selected' : ''}>${k} ${SEG[k][0]}</option>`).join('')}</select></td></tr>` }).join('')}
        <tr><td>gi0/1</td><td>Uplink to the router</td><td>trunk (10, 20, 30, 50)</td><td></td></tr></tbody></table>
      <p style="margin-top:8px"><button class="btn small primary" data-psave="1">Save port settings</button></p>` },
    act(e){
      const b = e.target.closest('button'); if(!b || !b.dataset.psave) return;
      const msgs = [];
      document.querySelectorAll('select[data-port]').forEach(s => { const n = +s.dataset.port, v = +s.value;
        if(v === portVlan(n)) return;
        if(n === 12){ S.port12 = v; S.renewed = false; msgs.push(`fa0/12 is now in VLAN ${v}.`) }
        else { S.ports[n] = v; if(v !== PLAN[n]){ S.harm.push(`Moved fa0/${n} (${PORTS.find(p => p[0] === n)[1]}) to the wrong VLAN`); msgs.push(`fa0/${n} moved to VLAN ${v}, but the network document puts ${PORTS.find(p => p[0] === n)[1]} in VLAN ${PLAN[n]}. Those users just lost their access.`) } else msgs.push(`fa0/${n} is back in VLAN ${v}.`) } });
      S.msg = msgs.length ? msgs.join(' ') + (msgs.some(m => m.startsWith('fa0/12')) ? ' The PC still has its old address until it asks DHCP again (restart it or run ipconfig /renew).' : '') : 'No changes.';
      noteFix(); return true }
  },
  router: { icon: '🛜', name: 'Router and firewall', draw(){
    const t = S.rtTab; useTool(t === 'dhcp' ? 'dhcp' : 'acl');
    let body = '';
    if(t === 'dhcp'){ const inUse = P === 'dhcp' ? Math.min(poolSize(), 41 + (S.renewed && poolOk() ? 40 : 10)) : 64;
      body = `<table class="simt"><thead><tr><th>VLAN</th><th>Pool</th><th>Gateway</th><th>Lease</th><th>In use</th></tr></thead><tbody>
        <tr><td>10 STAFF</td><td>10.20.1.100 to .220</td><td>10.20.1.1</td><td>1 day</td><td>58 of 121</td></tr>
        <tr${P === 'dhcp' && !poolOk() ? ' class="warnrow"' : ''}><td>20 STUDENTS</td><td>10.20.2.100 to .${S.poolEnd} (${poolSize()} addresses)</td><td>10.20.2.1</td><td>${S.lease}</td><td>${inUse} of ${poolSize()}</td></tr>
        <tr><td>30 CAMERAS</td><td>static only</td><td>10.20.3.1</td><td>n/a</td><td>12 statics</td></tr></tbody></table>
        ${P === 'dhcp' ? '<p class="muted small">Leases held: 51 (21 laptops from the old cart that left on Friday, 20 older Lab C Chromebooks and the first 10 new Chromebooks).</p>' : ''}
        <p style="margin-top:8px"><label>STUDENTS pool ends at 10.20.2.<select id="poolEnd">${[150, 180, 250].map(n => `<option${n === S.poolEnd ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label> Lease <select id="lease">${['8 days', '1 day', '4 hours'].map(n => `<option${n === S.lease ? ' selected' : ''}>${n}</option>`).join('')}</select></label> <button class="btn small primary" data-pool="1">Save</button></p>` }
    if(t === 'acl') body = `<p class="muted small">Firewall ACL between segments. Rules are read top to bottom; the first match wins.</p><table class="simt"><thead><tr><th>#</th><th>Action</th><th>Source</th><th>Destination</th><th>Services</th><th></th></tr></thead><tbody>${S.acl.map((r, i) => `<tr${r.id === 'r5' && i < S.acl.length - 1 ? ' class="warnrow"' : ''}><td>${i + 1}</td><td><b>${r.act}</b></td><td>${r.src}</td><td>${r.dst === 'FILE' ? 'File server' : r.dst}</td><td>${esc(r.svc)}</td><td><button class="btn small" data-up="${i}" aria-label="Move up">↑</button><button class="btn small" data-down="${i}" aria-label="Move down">↓</button><button class="btn small" data-del="${i}">Delete</button></td></tr>`).join('')}</tbody></table>
      ${S.deleted.length ? `<p><button class="btn small" data-restore="1">Restore deleted rules</button></p>` : ''}`;
    return `<div class="tabs2">${tab('dhcp', 'DHCP pools')}${tab('acl', 'Firewall ACL')}</div>${body}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.rt){ S.rtTab = b.dataset.rt; return true }
      if(b.dataset.pool){ const v = +document.getElementById('poolEnd').value, l = document.getElementById('lease').value, grew = v > S.poolEnd;
        if(v < S.poolEnd){ S.harm.push('Shrank the Students DHCP pool'); S.msg = 'A smaller pool means even fewer addresses. Students would lose their connections. The pool was set back.'; return true }
        S.poolEnd = v; S.lease = l;
        S.msg = poolOk() ? `Saved. The Students pool now has ${poolSize()} addresses. Devices that already failed need to ask for an address again.` : l !== '8 days' ? 'Saved. A shorter lease helps over time as old leases expire, but 40 new Chromebooks need more addresses than this pool has right now.' : 'Saved. The pool is the same size.';
        if(grew) S.renewed = false; noteFix(); return true }
      const mv = (i, j) => { if(j < 0 || j >= S.acl.length) return; const a = S.acl; [a[i], a[j]] = [a[j], a[i]]; S.msg = `Rule moved. DENY ALL is now rule ${a.findIndex(r => r.id === 'r5') + 1} of ${a.length}.`; noteFix() };
      if(b.dataset.up){ mv(+b.dataset.up, +b.dataset.up - 1); return true }
      if(b.dataset.down){ mv(+b.dataset.down, +b.dataset.down + 1); return true }
      if(b.dataset.del){ const r = S.acl[+b.dataset.del];
        if(r.id === 'r5'){ S.harm.push('Deleted the DENY ALL rule (no more deny by default)'); S.msg = 'Without DENY ALL, any traffic no rule mentions is allowed, including guests and cameras reaching the servers. The rule was put back where it was.'; return true }
        if(r.id === 'r3'){ S.harm.push('Deleted the rule that keeps students out of the staff segment'); S.msg = 'Students could now reach staff computers. The rule was put back.'; return true }
        S.acl.splice(+b.dataset.del, 1); S.deleted.push(r); S.harm.push('Deleted a needed ALLOW rule (' + r.src + ' to ' + r.dst + ')'); S.msg = 'Deleted. Users who needed that access lose it.'; noteFix(); return true }
      if(b.dataset.restore){ S.deleted.forEach(r => S.acl.splice(S.acl.length - 1, 0, r)); S.deleted = []; S.msg = 'Deleted rules restored above the last rule.'; noteFix(); return true }
    } },
  wifi: { icon: '📶', name: 'Wi-Fi analyzer', draw(){
    useTool('wifi'); const s = signal(), w = v => v < -70;
    const where = {ceiling: 'Ceiling, center of the library', closet: 'Back storage closet, behind metal shelving', lounge: 'Staff lounge, next to the microwave'}[S.wap];
    return `<p class="muted small">Library WAP-LIB on channel 36 (5 GHz). Readings from a Wi-Fi analyzer app at three spots. Closer to 0 dBm is stronger; below −70 dBm is weak.</p>
      <table class="simt"><tbody>${row('WAP location', where, S.wap !== 'ceiling')}${row('Front desk', s.front + ' dBm', w(s.front))}${row('Middle reading tables', s.tables + ' dBm', w(s.tables))}${row('Back computer tables', s.back + ' dBm', w(s.back))}${row('Noise / interference', S.wap === 'lounge' ? 'High (microwave nearby)' : 'Low')}</tbody></table>
      <p style="margin-top:8px">Move the WAP: <button class="btn small" data-wap="ceiling">Ceiling, center of the library</button> <button class="btn small" data-wap="lounge">Staff lounge wall</button> <button class="btn small" data-wap="closet">Back closet</button></p>` },
    act(e){ const b = e.target.closest('button'); if(!b || !b.dataset.wap) return;
      S.wap = b.dataset.wap;
      if(P !== 'wifi' && S.wap !== 'ceiling') S.harm.push('Moved a WAP that was working');
      S.msg = S.wap === 'ceiling' ? 'The WAP is now mounted on the ceiling in the middle of the room, with a clear line to every table.' : S.wap === 'lounge' ? 'The staff lounge is farther away and next to a microwave, a source of interference.' : 'The WAP is back in the closet behind metal shelving.';
      noteFix(); return true } },
  doc: { icon: '📘', name: 'Network document', draw(){
    useTool('doc');
    const log = {vlan: ['Mon 16:40  Student aide  Re-patched cables in closet SW-2 after the furniture move (no ticket)'], acl: ['Mon 18:05  New tech  "Cleaned up" the router ACL: moved the internet rule to the top and DENY ALL up to rule 2'],
      dhcp: ['Fri 15:00  IT  Old laptop cart (21 laptops) moved to the middle school', 'Tue 08:10  IT  40 new Chromebooks received for Lab C'], wifi: ['Two weeks ago  Contractor  Installed WAP-LIB during the library remodel ("out of sight")']}[P];
    return `<table class="simt"><thead><tr><th>VLAN</th><th>Segment</th><th>Subnet</th><th>Gateway</th></tr></thead><tbody>${[10, 20, 30, 50].map(v => `<tr><td>${v}</td><td>${SEG[v][0]}</td><td>${SEG[v][1]}.0/24</td><td>${SEG[v][1]}.1</td></tr>`).join('')}</tbody></table>
      <p class="muted small">Servers: file server 10.20.5.10 (staff and students), grade book 10.20.5.20 (staff only). Staff printer 10.20.1.25. Port plan: teacher PCs in VLAN 10, student labs in VLAN 20, cameras in VLAN 30. Library WAP plan: ceiling, center of the room.</p>
      <p><b>Update log</b></p><div class="termbox">${log.map(esc).join('\n')}</div>` }
  }
};

function cmd(cmd, low){
  const a = addr();
  if(low === 'ipconfig' || low === 'ipconfig /all'){ useTool('ipconfig');
    term.push('', who + ':', '   IPv4 Address. . . . . . . : ' + a.ip, '   Subnet Mask . . . . . . . : ' + a.mask, '   Default Gateway . . . . . : ' + a.gw, ''); return }
  if(low === 'ipconfig /renew'){ useTool('ipconfig'); S.renewed = true; noteFix(); const b = addr();
    term.push(b.gw ? 'Renewed. IPv4 Address: ' + b.ip : 'An error occurred while renewing: unable to contact your DHCP server.'); return }
  if(low === 'ping'){ term.push('Usage: ping <address or name>, for example ping 10.20.1.1 or ping gradebook'); return }
  const m = low.match(/^ping\s+(\S+)$/);
  if(!m){ term.push(`'${cmd}' is not a command this computer knows. Type help.`); return }
  useTool('ping');
  let host = m[1]; if(NAMES[host]) host = NAMES[host];
  if(!/^[\d.]+$/.test(host) && !/\./.test(host)){ term.push(`Ping request could not find host ${m[1]}.`); return }
  const r = reach(host), R = n => n + Math.floor(Math.random() * 3);
  let times;
  if(r === 'ok') times = /^10\.20\./.test(host) ? [R(1), R(1), R(2), R(1)] : [R(14), R(13), R(15), R(14)];
  else if(r === 'lossy') times = [R(40), null, R(95), null];
  else times = [null, null, null, null];
  term.push('', `Pinging ${host}:`);
  times.forEach(t => term.push(t == null ? (r === 'blocked' ? 'Reply from 10.20.' + (addr().seg === 20 ? 2 : 1) + '.1: Destination net prohibited (filtered).' : 'Request timed out.') : `Reply from ${host}: time=${t}ms`));
  const got = times.filter(t => t != null).length;
  term.push(`Packets: Sent = 4, Received = ${got}, Lost = ${4 - got} (${(4 - got) * 25}% loss)`, '');
}

return {
  apps: APPS, fixed, cmd,
  want: {vlan: ['ping', 'ipconfig'], acl: ['ping'], dhcp: ['ipconfig', 'ping', 'dhcp'], wifi: ['wifi', 'ping']}[P],
  help: 'Commands: ipconfig · ipconfig /renew · ping <address or name> (for example: ping 10.20.1.1, ping fileserver, ping gradebook, ping 8.8.8.8) · cls',
  toolNames: {switch: 'Switch console', dhcp: 'DHCP pools', acl: 'Firewall ACL', wifi: 'Wi-Fi analyzer', doc: 'Network document', ipconfig: 'ipconfig', ping: 'ping'},
  restartLabel: 'Restart the device', restartMsg: '',
  onRestart(){ S.renewed = true; return 'The device restarted and asked the DHCP server for an address again.' },
  verifyHint(){
    if(P === 'vlan' && S.port12 === 10 && !S.renewed) return 'Almost: the port is in the right VLAN, but the PC still has its old Students address. Make it ask DHCP again (restart it or run ipconfig /renew).';
    if(P === 'dhcp' && poolOk() && !S.renewed) return 'Almost: the pool is bigger, but this Chromebook still has its 169.254 address. Make it ask for an address again.';
    if(P === 'dhcp' && !poolOk() && S.lease !== '8 days') return 'A shorter lease helps over time, but the pool still cannot fit the 41 older leases plus all 40 new Chromebooks. Make the pool bigger.';
    if(P === 'acl' && S.acl.length < 5) return 'You deleted a rule that people need. Restore it, then fix the rule order.';
    if(P === 'acl') return 'The ACL is still read top to bottom. Where is DENY ALL now, and what does it block before the ALLOW rules are reached?';
    return '';
  }
};
};
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
