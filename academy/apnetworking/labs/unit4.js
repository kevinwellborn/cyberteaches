// AP Networking Classroom Edition · Unit 4 browser lab: "Store Network Incident Desk". Original CyberTeaches scenarios.
// Read by academy/apnetworking/lab.js. Northgate Grocers (fictional) store network: VLAN 10 registers 10.40.10.0/24,
// VLAN 20 staff 10.40.20.0/24, VLAN 30 guest Wi-Fi 10.40.30.0/24, servers 10.40.2.0/24 (store server 10.40.2.15).
// Each case has one root cause (problem flag):
//   dns = the DHCP scope still hands out the retired DNS server, so names fail but IP addresses work · route = congestion in
//   the primary ISP's network; the fix is to fail over to the backup LTE link by changing route metrics · brute = a guest
//   device brute-forced the svc_backup account and copied data; the fix is a guest-to-server deny rule and securing the
//   account · flat = registers, staff and guest Wi-Fi share one flat network and a guest device floods it; the fix is VLANs.
// Tools: the technician laptop's Terminal (ipconfig /all, ping, tracert, nslookup, sftp), the router (DHCP, routing table,
// firewall), the switch, the IDS console and the incident notes.
(function(APN){
APN.SIM_LABS = APN.SIM_LABS || {};
APN.SIM_LABS[4] = {
  unit: 4, title: 'Store Network Incident Desk', short: 'Browser lab', device: 'the store network', screen: 'network',
  intro: 'You are on the network team for Northgate Grocers, a chain of grocery stores. Four incidents came in from the stores. Each one has a different root cause. Ask questions, collect evidence with the command line (including SFTP), the router, the switch and the IDS console, choose a theory, fix the root cause without hurting availability, verify the fix, and write up the incident.',
  termHello: 'CyberTeaches Terminal on the technician laptop (staff VLAN). Type help to see the commands.',
  causes: [
    ['dns', 'Devices are given a DNS server that no longer exists, so names cannot be resolved'],
    ['route', 'The primary ISP\'s network is congested, so traffic should fail over to the backup link'],
    ['brute', 'An attacker on the guest network guessed a server account\'s password and copied data'],
    ['flat', 'Registers, staff and guest Wi-Fi share one flat network, and a guest device floods it'],
    ['power', 'A power problem keeps rebooting the router'],
    ['cable', 'A cable between the switch and the router is unplugged']
  ],
  theoryHints: {
    power: 'Not yet. Did anything reboot? The evidence shows the network is up but something specific fails or slows down.',
    cable: 'Not yet. A cable problem would stop traffic completely. Look at which things still work and which do not.'
  },
  cases: [
    { id: 'A', name: 'Store 12: "No internet"', problem: 'dns', avatar: '🧾',
      report: 'Since this morning the registers and the office PC say the payment website and email "cannot be found." The store manager says the internet is down, but the music streaming box, which uses a saved IP address, still plays.',
      ask: [['When did it start?', 'This morning at opening. Yesterday everything worked.'],
        ['Did anything change?', 'Head office sent a note last week about "retiring an old server" this weekend. I do not know which one.'],
        ['Is it every device?', 'Every register and the office PC. Phones on mobile data work fine.'],
        ['What exactly does the error say?', '"Server not found" and "DNS_PROBE_FINISHED_NXDOMAIN" on the office PC.']] },
    { id: 'B', name: 'Store 4: slow card payments', problem: 'route', avatar: '💳',
      report: 'Card payments take 10 to 15 seconds to approve, and the lines are out the door. Everything inside the store seems fine. Our ISP says "nothing is wrong on our side."',
      ask: [['When did it start?', 'About an hour ago. It is Saturday, our busiest morning.'],
        ['Is it only payments?', 'Anything that goes out to the internet is slow. The store server and the printer inside the store are fast.'],
        ['Do you have a backup internet link?', 'Yes, head office installed an LTE backup router last year. I have never seen it used.'],
        ['Did anything change in the store?', 'No changes in the store. Nobody has touched the equipment.']] },
    { id: 'C', name: 'Distribution center: strange logins', problem: 'brute', avatar: '🛡️',
      report: 'The inventory team says the database was very slow overnight, and the IDS sent alerts that nobody read until this morning. We need to know what happened and stop it from happening again.',
      ask: [['When did it start?', 'The alerts started around 2:10 a.m.'],
        ['Who uses the svc_backup account?', 'It is the backup software\'s account. Its password is still the one the installer set: backup2019.'],
        ['What is on the guest Wi-Fi?', 'Drivers and visitors use it while trucks are loaded. It is on the same network as the servers.'],
        ['Is the database working now?', 'Yes. We need it running: the morning trucks are being loaded from it right now.']] },
    { id: 'D', name: 'Store 9: registers keep dropping', problem: 'flat', avatar: '🛒',
      report: 'Registers lose their connection to the payment system again and again, mostly when the store is full of shoppers. Staff laptops are slow too. The guest Wi-Fi is popular with customers.',
      ask: [['When did it start?', 'Two weeks ago, after we started advertising free Wi-Fi at the entrance.'],
        ['How is the network set up?', 'One switch. Registers, staff laptops and the guest Wi-Fi access point all plug into it. No VLANs.'],
        ['Is it worse at certain times?', 'Saturdays and after school, when the store is busiest.'],
        ['Did anyone see anything strange?', 'A customer was sitting in the café area with a laptop for hours yesterday, downloading something huge.']] }
  ]
};

const DOCS = {
  dns: ['Sun 22:00  Head office  Retired DNS server 10.40.5.53. New DNS server: 10.40.5.54', 'Sun 22:05  Head office  Updated the DHCP scopes for stores 1 to 11'],
  route: ['Last year  Head office  Installed LTE backup router (next hop 192.0.2.1) as a backup default route, metric 50'],
  brute: ['(no changes logged this month)'],
  flat: ['Two weeks ago  Store 9  Added the guest Wi-Fi access point on switch port fa0/15']
};

// The case engine. x = {C, S, LAB, esc, bar, $, term, useTool, noteFix, restart, terminal} from lab.js.
APN.SIM_LABS[4].engine = function(x){
const {C, S, esc, term, useTool, noteFix} = x;
const P = C.problem;
Object.assign(S, { dns: P === 'dns' ? '10.40.5.53' : '10.40.5.54', renewed: P !== 'dns',
  routes: [{via: '198.51.100.1', name: 'ISP-A (fiber, primary)', metric: 1, on: true}, {via: '192.0.2.1', name: 'ISP-B (LTE backup)', metric: 50, on: true}],
  guestDeny: P !== 'brute', acct: P === 'brute' ? 'weak' : 'strong', lockout: P !== 'brute', dbDown: false, logsDeleted: false,
  vlans: P === 'flat' ? {reg: 1, staff: 1, wap: 1} : {reg: 10, staff: 20, wap: 30}, trunk: P !== 'flat',
  sftp: false, cwd: '/home/analyst', got: new Set(), rtTab: 'dhcp' });

const active = () => { const on = S.routes.filter(r => r.on); return on.length ? on.reduce((a, b) => a.metric <= b.metric ? a : b) : null };
const dnsOk = () => S.dns === '10.40.5.54' && S.renewed;
const segmented = () => S.vlans.reg === 10 && S.vlans.staff === 20 && S.vlans.wap === 30 && S.trunk;
const floodOn = () => P === 'flat' && !segmented();
const vlanBroken = () => !S.trunk && (S.vlans.reg !== 1 || S.vlans.staff !== 1);
function fixed(){
  if(P === 'dns') return dnsOk();
  if(P === 'route') return !!active() && active().via === '192.0.2.1';
  if(P === 'brute') return S.guestDeny && S.acct === 'strong';
  if(P === 'flat') return segmented();
  return false;
}
const NAMES = {'pay.example-processor.com': '203.0.113.25', 'mail.northgate-grocers.example': '203.0.113.80', 'store-server': '10.40.2.15', 'www.example.com': '93.184.215.14'};
// Round-trip time to the internet right now (ms), or null if unreachable.
function wanMs(){
  const r = active(); if(!r || vlanBroken()) return null;
  if(r.via === '192.0.2.1') return 45;
  return P === 'route' ? 190 : floodOn() ? 260 : 14;
}
const row = (k, v, warn) => `<tr${warn ? ' class="warnrow"' : ''}><td>${k}</td><td>${v}</td></tr>`;
const tab = (k, l) => `<button class="t2${S.rtTab === k ? ' on' : ''}" data-rt="${k}">${l}</button>`;
const IDSLOG = P === 'brute' ? ['02:10:33  ALERT  Port scan            src=10.40.30.44  targets=10.40.2.0/24', '02:14:07  ALERT  Failed logins x212   src=10.40.30.44  dst=10.40.2.10  user=svc_backup', '02:19:51  ALERT  Login success        src=10.40.30.44  dst=10.40.2.10  user=svc_backup', '02:23:16  ALERT  Outbound transfer    src=10.40.2.10   dst=203.0.113.200  size=2.4 GB']
  : P === 'flat' ? ['10:02:11  WARN   Traffic spike        src=10.40.0.188 (guest laptop)  480 Mbps sustained', '10:02:40  WARN   Register 3 payment timeout', '10:05:02  WARN   Broadcast storm level high on switch SW-1']
  : ['(no alerts in the last 24 hours)'];

const APPS = {
  terminal: x.terminal,
  router: { icon: '🛜', name: 'Router', draw(){
    const t = S.rtTab; useTool(t === 'dhcp' ? 'dhcp' : t === 'routes' ? 'routes' : 'fw');
    let body = '';
    if(t === 'dhcp') body = `<table class="simt"><tbody>${row('Staff and register scopes', '10.40.10.100 to .200 and 10.40.20.100 to .200')}${row('Default gateway option', 'the VLAN\'s .1 address')}${row('DNS server option', S.dns, S.dns !== '10.40.5.54')}${row('Lease', '8 hours')}</tbody></table>
      <p style="margin-top:8px"><label>DNS server option <select id="dnsSel">${['10.40.5.53', '10.40.5.54', '8.8.8.8'].map(v => `<option${v === S.dns ? ' selected' : ''}>${v}</option>`).join('')}</select></label> <button class="btn small primary" data-dns="1">Save</button></p>`;
    if(t === 'routes') body = `<p class="muted small">Default routes (0.0.0.0/0). The router uses the enabled route with the lowest metric.</p><table class="simt"><thead><tr><th>Destination</th><th>Next hop</th><th>Link</th><th>Metric</th><th>Status</th></tr></thead><tbody>${S.routes.map((r, i) => `<tr${active() === r ? ' class="okrow"' : ''}><td>0.0.0.0/0</td><td>${r.via}</td><td>${esc(r.name)}</td><td><select data-metric="${i}">${[1, 10, 50, 100].map(m => `<option${m === r.metric ? ' selected' : ''}>${m}</option>`).join('')}</select></td><td>${r.on ? (active() === r ? '✔ in use' : 'standby') : 'disabled'} <button class="btn small" data-tog="${i}">${r.on ? 'Disable' : 'Enable'}</button></td></tr>`).join('')}</tbody></table>
      <p style="margin-top:8px"><button class="btn small primary" data-msave="1">Save metrics</button></p>`;
    if(t === 'fw') body = `<p class="muted small">Firewall rules between segments, top to bottom, first match wins.</p><table class="simt"><thead><tr><th>#</th><th>Rule</th></tr></thead><tbody>${[S.guestDeny ? 'DENY guest 10.40.30.0/24 → servers 10.40.2.0/24' : null, P === 'brute' ? 'ALLOW any → servers (installer default)' : 'ALLOW staff and registers → servers', 'ALLOW any → internet (443, 53)', 'DENY ALL'].filter(Boolean).map((r, i) => `<tr${/installer default/.test(r) && !S.guestDeny ? ' class="warnrow"' : ''}><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:8px">${S.guestDeny ? '' : '<button class="btn small primary" data-gdeny="1">Add at the top: DENY guest → servers</button> '}<button class="btn small" data-blockall="1">Block all internet traffic</button></p>`;
    return `<div class="tabs2">${tab('dhcp', 'DHCP')}${tab('routes', 'Routing table')}${tab('fw', 'Firewall')}</div>${body}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.rt){ S.rtTab = b.dataset.rt; return true }
      if(b.dataset.dns){ const v = document.getElementById('dnsSel').value; S.dns = v; S.renewed = false;
        S.msg = v === '10.40.5.54' ? 'Saved. Devices get the new DNS server when they renew their lease (restart them or run ipconfig /renew).' : v === '8.8.8.8' ? 'Saved, but this sends the store\'s lookups to an outside DNS server that cannot resolve Northgate\'s internal names (like store-server). The company\'s DNS server is 10.40.5.54.' : 'Saved. That is the retired server.';
        noteFix(); return true }
      if(b.dataset.msave){ document.querySelectorAll('select[data-metric]').forEach(s => { S.routes[+s.dataset.metric].metric = +s.value });
        const a = active(); S.msg = a ? `Saved. Traffic to the internet now uses ${a.name} (metric ${a.metric}).` : 'Saved. No default route is enabled: the store has no internet.'; noteFix(); return true }
      if(b.dataset.tog){ const r = S.routes[+b.dataset.tog]; r.on = !r.on;
        if(!active()){ S.harm.push('Disabled every default route (no internet for the store)'); r.on = true; S.msg = 'With both routes disabled the store would have no internet at all. The route was turned back on.'; return true }
        S.msg = `${r.name} is ${r.on ? 'enabled' : 'disabled'}. Traffic now uses ${active().name}.`; noteFix(); return true }
      if(b.dataset.gdeny){ S.guestDeny = true; S.msg = 'Rule added at the top: guest devices can no longer reach the servers. Guests can still reach the internet.'; noteFix(); return true }
      if(b.dataset.blockall){ S.harm.push('Blocked all internet traffic for the whole site'); S.msg = 'That would stop payments, email and deliveries for everyone. The rule was removed. Block only what the evidence points to.'; return true }
    } },
  switch: { icon: '🔀', name: 'Switch', draw(){
    useTool('switch');
    const sel = (k, v) => `<select data-vl="${k}">${[1, 10, 20, 30].map(n => `<option value="${n}"${n === v ? ' selected' : ''}>VLAN ${n}${n === 1 ? ' (default)' : n === 10 ? ' REGISTERS' : n === 20 ? ' STAFF' : ' GUEST'}</option>`).join('')}</select>`;
    return `<p class="muted small">Store switch SW-1. ${P === 'flat' ? 'Port traffic right now: fa0/15 (guest WAP) 480 Mbps, registers timing out.' : 'Traffic normal.'}</p>
      <table class="simt"><thead><tr><th>Ports</th><th>Devices</th><th>Mode</th><th>VLAN</th></tr></thead><tbody>
      <tr><td>fa0/1 to fa0/8</td><td>8 registers</td><td>access</td><td>${sel('reg', S.vlans.reg)}</td></tr>
      <tr><td>fa0/9 to fa0/14</td><td>6 staff laptops</td><td>access</td><td>${sel('staff', S.vlans.staff)}</td></tr>
      <tr${floodOn() ? ' class="warnrow"' : ''}><td>fa0/15</td><td>Guest Wi-Fi WAP</td><td>access</td><td>${sel('wap', S.vlans.wap)}</td></tr>
      <tr><td>gi0/1</td><td>Uplink to the router</td><td><select id="upMode"><option${S.trunk ? '' : ' selected'}>access</option><option${S.trunk ? ' selected' : ''}>trunk</option></select></td><td>${S.trunk ? 'all VLANs' : 'VLAN 1 only'}</td></tr></tbody></table>
      <p style="margin-top:8px"><button class="btn small primary" data-vsave="1">Save</button></p>
      <div class="termbox">Switch# show vlan brief\n${[[1, 'default'], [10, 'REGISTERS'], [20, 'STAFF'], [30, 'GUEST']].map(([n, nm]) => { const ps = [['reg', 'Fa0/1-8'], ['staff', 'Fa0/9-14'], ['wap', 'Fa0/15']].filter(([k]) => S.vlans[k] === n).map(p => p[1]).join(', '); return `${String(n).padEnd(5)}${nm.padEnd(11)}${ps || '-'}` }).join('\n')}</div>` },
    act(e){ const b = e.target.closest('button'); if(!b || !b.dataset.vsave) return;
      document.querySelectorAll('select[data-vl]').forEach(s => { S.vlans[s.dataset.vl] = +s.value });
      S.trunk = document.getElementById('upMode').value === 'trunk';
      if(P !== 'flat' && !segmented()){ S.harm.push('Changed a working VLAN setup'); }
      const v = S.vlans;
      S.msg = segmented() ? 'Saved. Registers, staff and guests are in their own VLANs, and the uplink carries all of them to the router, which routes and filters between them.'
        : vlanBroken() ? 'Saved, but the uplink is an access port in VLAN 1, so devices moved to other VLANs cannot reach the router at all. The uplink must carry every VLAN.'
        : (v.reg === v.wap || v.staff === v.wap) ? 'Saved. The guest WAP still shares a VLAN with registers or staff, so its traffic still reaches them.' : 'Saved.';
      noteFix(); return true } },
  ids: { icon: '🚨', name: 'IDS console', draw(){
    useTool('ids');
    return `<p class="muted small">Intrusion detection system alerts (last 24 hours). The IDS alerts; it does not block. Full logs are on the store server (10.40.2.15) in /var/log/ids.</p><div class="termbox">${IDSLOG.map(esc).join('\n')}</div>
      ${P === 'brute' ? `<table class="simt" style="margin-top:8px"><tbody>${row('Account svc_backup', S.acct === 'strong' ? 'Password reset to a long random value ✓' : 'Password: installer default (backup2019)', S.acct !== 'strong')}${row('Account lockout policy', S.lockout ? 'Lock after 5 failed logins ✓' : 'Off', !S.lockout)}</tbody></table>
        <p style="margin-top:8px">${S.acct === 'strong' ? '' : '<button class="btn small primary" data-acct="1">Reset svc_backup to a long random password and update the backup software</button> '}${S.lockout ? '' : '<button class="btn small" data-lock="1">Turn on account lockout</button> '}<button class="btn small" data-dbdown="1">Shut down the database server</button> <button class="btn small" data-dellogs="1">Delete the alert logs</button></p>` : ''}` },
    act(e){ const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.acct){ S.acct = 'strong'; S.msg = 'svc_backup now has a long random password, stored in the backup software only. The stolen password no longer works.'; noteFix(); return true }
      if(b.dataset.lock){ S.lockout = true; S.msg = 'Accounts now lock after 5 failed logins, which stops password guessing.'; return true }
      if(b.dataset.dbdown){ S.harm.push('Shut down the database server during truck loading (hurt availability)'); S.msg = 'The trucks could not be loaded for 20 minutes. Containment should not cause a bigger outage than the attack. The server was started again.'; return true }
      if(b.dataset.dellogs){ S.harm.push('Deleted the alert logs (destroyed the evidence)'); S.msg = 'The logs are the evidence of what happened. They were restored from backup, but deleting evidence is never part of a fix.'; return true }
    } },
  doc: { icon: '📘', name: 'Incident notes', draw(){
    useTool('doc');
    return `<p class="muted small">Company network standards and the change log.</p><table class="simt"><tbody>${row('Company DNS server', '10.40.5.54')}${row('Store VLANs', '10 REGISTERS, 20 STAFF, 30 GUEST')}${row('Guest policy', 'Internet only, never the servers or registers')}${row('Backup internet', 'LTE router 192.0.2.1 (fail over by route metric)')}</tbody></table>
      <p><b>Change log</b></p><div class="termbox">${DOCS[P].map(esc).join('\n')}</div>` }
  }
};

const ping = (host, ms, loss) => { const R = n => n + Math.floor(Math.random() * 4);
  term.push('', `Pinging ${host}:`); const t = [0, 1, 2, 3].map(i => ms == null || (loss && i % 2) ? null : R(ms));
  t.forEach(v => term.push(v == null ? 'Request timed out.' : `Reply from ${host}: time=${v}ms`)); const got = t.filter(v => v != null).length;
  term.push(`Packets: Sent = 4, Received = ${got}, Lost = ${4 - got} (${(4 - got) * 25}% loss)`, '') };
function resolve(name){ if(/^[\d.]+$/.test(name)) return name; if(P === 'dns' && !dnsOk()) return null; if(S.dns === '8.8.8.8' && name === 'store-server') return null; return NAMES[name] || null }
function sftpCmd(cmd, low){
  if(low === 'exit' || low === 'bye'){ S.sftp = false; LABP(); term.push('Connection closed.'); return }
  if(low === 'pwd'){ term.push('Remote working directory: ' + S.cwd); return }
  const cd = cmd.match(/^cd\s+(\S+)$/i); if(cd){ const d = cd[1] === '..' ? S.cwd.replace(/\/[^/]+$/, '') || '/' : cd[1].startsWith('/') ? cd[1] : (S.cwd === '/' ? '' : S.cwd) + '/' + cd[1];
    if(['/', '/home', '/home/analyst', '/var', '/var/log', '/var/log/ids', '/var/log/pos'].includes(d)){ S.cwd = d; } else term.push('Couldn\'t canonicalize: No such file or directory'); return }
  if(low === 'ls'){ term.push(({'/var/log/ids': 'alerts.log', '/var/log/pos': 'payments.log  registers.log', '/var/log': 'ids  pos', '/home/analyst': 'notes.txt'})[S.cwd] || ''); return }
  const g = cmd.match(/^get\s+(\S+)$/i); if(g){ const f = g[1].split('/').pop(), dir = g[1].includes('/') ? g[1].replace(/\/[^/]+$/, '') : S.cwd;
    if(dir === '/var/log/ids' && f === 'alerts.log'){ useTool('sftp'); S.got.add(f); term.push('Fetching /var/log/ids/alerts.log to alerts.log', '--- alerts.log ---', ...IDSLOG); return }
    if(dir === '/var/log/pos' && (f === 'payments.log' || f === 'registers.log')){ useTool('sftp'); S.got.add(f); term.push(`Fetching /var/log/pos/${f} to ${f}`, '--- ' + f + ' ---', ...(P === 'route' ? ['09:58  approve  4,820 ms', '10:01  approve  11,240 ms', '10:03  approve  13,905 ms'] : P === 'flat' ? ['10:02  register 3  timeout', '10:03  register 5  timeout', '10:05  register 3  approve  9,880 ms'] : P === 'dns' ? ['08:01  ERROR  cannot resolve pay.example-processor.com'] : ['(normal)'])); return }
    term.push('File "' + g[1] + '" not found.'); return }
  if(/^put\s+\S+/i.test(cmd)){ term.push('Uploading ' + cmd.split(/\s+/)[1] + ' to ' + S.cwd + '/' + cmd.split(/\s+/)[1].split('/').pop()); return }
  term.push('Invalid command. Use cd, ls, pwd, get, put, exit.');
}
function LABP(){ APN.SIM_LABS[4].prompt = S.sftp ? 'sftp>' : 'C:\\>' }
LABP();
function cmd(cmd, low){
  if(S.sftp) return sftpCmd(cmd, low);
  if(low === 'ipconfig' || low === 'ipconfig /all'){ useTool('ipconfig');
    term.push('', 'Technician laptop (staff VLAN):', '   IPv4 Address. . . . . . . : 10.40.20.61', '   Subnet Mask . . . . . . . : 255.255.255.0', '   Default Gateway . . . . . : 10.40.20.1');
    if(low === 'ipconfig /all') term.push('   DNS Servers . . . . . . . : ' + (S.renewed ? S.dns : (P === 'dns' ? '10.40.5.53' : S.dns)), '   Lease Obtained. . . . . . : today 07:58');
    term.push(''); return }
  if(low === 'ipconfig /renew'){ useTool('ipconfig'); S.renewed = true; noteFix(); term.push('Renewed. DNS Servers: ' + S.dns); return }
  const ns = low.match(/^nslookup\s+(\S+)$/); if(ns){ useTool('nslookup'); const srv = S.renewed ? S.dns : '10.40.5.53', ip = resolve(ns[1]);
    term.push('Server:  ' + srv); if(srv === '10.40.5.53') term.push('DNS request timed out.', '*** Can\'t find ' + ns[1] + ': No response from server'); else if(!ip) term.push('*** ' + srv + ' can\'t find ' + ns[1] + ': Non-existent domain'); else term.push('Name:    ' + ns[1], 'Address: ' + ip); term.push(''); return }
  const sf = cmd.match(/^sftp\s+(\S+)@(\S+)$/i); if(sf){ const host = resolve(sf[2]) || sf[2];
    if(host !== '10.40.2.15'){ term.push('ssh: connect to host ' + sf[2] + ' port 22: Connection timed out'); return }
    S.sftp = true; S.cwd = '/home/' + sf[1].toLowerCase(); LABP(); term.push(sf[1] + '@10.40.2.15\'s password: ********', 'Connected to 10.40.2.15.'); return }
  if(/^(telnet|ftp)\b/.test(low)){ term.push('Blocked by company policy: ' + low.split(' ')[0] + ' sends passwords in plain text. Use ssh or sftp.'); return }
  const tr = low.match(/^(tracert|traceroute)\s+(\S+)$/); if(tr){ useTool('tracert'); const ip = resolve(tr[2]);
    if(!ip){ term.push('Unable to resolve target system name ' + tr[2] + '.'); return }
    const via = active(), lan = /^10\.40\./.test(ip), R = n => n + Math.floor(Math.random() * 3);
    term.push('', 'Tracing route to ' + ip + ':');
    if(lan){ term.push(` 1    ${R(1)} ms    ${R(1)} ms    ${R(1)} ms  10.40.20.1`, ` 2    ${R(1)} ms    ${R(2)} ms    ${R(1)} ms  ${ip}`, '', 'Trace complete.'); return }
    if(!via || vlanBroken()){ term.push(' 1     *        *        *     Request timed out.', ' 2     *        *        *     Request timed out.', '', 'Trace complete.'); return }
    const slow = via.via === '198.51.100.1' && P === 'route', fl = floodOn() ? 80 : 0;
    const hops = via.via === '192.0.2.1' ? [['10.40.20.1', 1], ['192.0.2.1', 3], ['192.0.2.97', 30], ['203.0.113.2', 41], [ip, 45]] : [['10.40.20.1', 1 + fl], ['198.51.100.1', 8 + fl], ['198.51.100.45', 11 + fl], ['203.0.113.2', slow ? 187 : 12 + fl], ['203.0.113.9', slow ? 190 : 13 + fl], [ip, slow ? 194 : 14 + fl]];
    hops.forEach((h, i) => term.push(` ${i + 1}  ${[0, 1, 2].map(() => String(R(h[1])).padStart(5) + ' ms').join('')}  ${h[0]}`)); term.push('', 'Trace complete.'); return }
  if(low === 'ping'){ term.push('Usage: ping <address or name>'); return }
  const m = low.match(/^ping\s+(\S+)$/); if(!m){ term.push(`'${cmd}' is not a command this computer knows. Type help.`); return }
  useTool('ping'); const ip = resolve(m[1]);
  if(!ip){ term.push(`Ping request could not find host ${m[1]}. Please check the name and try again.`); return }
  if(/^10\.40\./.test(ip)) return ping(ip, floodOn() ? 35 : 1, floodOn());
  ping(ip, wanMs(), floodOn());
}

return {
  apps: APPS, fixed, cmd,
  want: {dns: ['nslookup', 'ping'], route: ['tracert', 'ping'], brute: ['ids', 'fw', 'sftp'], flat: ['ping', 'switch', 'tracert']}[P],
  help: 'Commands: ipconfig · ipconfig /all · ipconfig /renew · ping <address or name> · tracert <address or name> · nslookup <name> · sftp analyst@10.40.2.15 (then cd, ls, pwd, get, put, exit) · cls. Names: pay.example-processor.com, mail.northgate-grocers.example, store-server.',
  toolNames: {dhcp: 'DHCP settings', routes: 'Routing table', fw: 'Firewall rules', switch: 'Switch', ids: 'IDS console', doc: 'Incident notes', ipconfig: 'ipconfig', ping: 'ping', tracert: 'tracert', nslookup: 'nslookup', sftp: 'SFTP log download'},
  restartLabel: 'Restart my laptop', restartMsg: '',
  onRestart(){ S.renewed = true; S.sftp = false; LABP(); return 'Your technician laptop restarted and renewed its DHCP lease.' },
  verifyHint(){
    if(P === 'dns' && S.dns === '10.40.5.54' && !S.renewed) return 'Almost: the DHCP scope is fixed, but this laptop still has the old DNS server. Renew its lease (restart it or run ipconfig /renew).';
    if(P === 'dns' && S.dns === '8.8.8.8') return 'Public websites would work, but internal names like store-server would not. Use the company DNS server from the incident notes.';
    if(P === 'route') return 'Traffic still goes through the congested primary ISP. Look at the routing table: which route has the lowest metric?';
    if(P === 'brute' && S.guestDeny && S.acct !== 'strong') return 'The guest device is blocked, but the attacker knows svc_backup\'s password and could use it from anywhere else. Secure the account too.';
    if(P === 'brute' && !S.guestDeny) return 'The account is safer, but guest devices can still reach the servers, against the guest policy. Add the firewall rule.';
    if(P === 'flat' && !S.trunk && !segmented()) return 'Check the uplink: an access port carries only one VLAN. The uplink to the router must carry all of them.';
    if(P === 'flat') return 'The guest WAP must be in its own VLAN, away from the registers and staff.';
    return '';
  }
};
};
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
