// AP Networking Classroom Edition · Unit 2 browser lab: "Home Network Help Desk". Original CyberTeaches scenarios.
// Read by academy/apnetworking/lab.js. Each case is one home network with one root cause (problem flag):
//   cable = the cable from the modem to the router's WAN port is loose · static = one desktop has typed-in settings for the
//   wrong network · dhcp = the router's DHCP pool is full, so a new laptop gets a 169.254 address · intruder = strangers use
//   the Wi-Fi because the password is weak and the WPS PIN is on.
// The student uses the family laptop (Terminal, network settings, speed test), the router admin page and the modem.
(function(APN){
APN.SIM_LABS = APN.SIM_LABS || {};
APN.SIM_LABS[2] = {
  unit: 2, title: 'Home Network Help Desk', short: 'Browser lab', device: 'the home network', screen: 'network',
  intro: 'You are a home network technician. Four families call with four network problems. Each one has a different root cause. Ask questions, collect evidence with the laptop, the router\'s admin page and the modem, choose a theory, fix the root cause, verify the fix, and write up the ticket.',
  termHello: 'CyberTeaches Terminal. Type help to see the commands.',
  causes: [
    ['cable', 'The cable between the modem and the router is loose or unplugged'],
    ['static', 'One device has typed-in (static) settings that do not match the network'],
    ['dhcp', 'The router ran out of addresses to hand out (the DHCP pool is full)'],
    ['intruder', 'Strangers are using the Wi-Fi because its security is weak'],
    ['isp', 'The internet service provider (ISP) is having an outage'],
    ['hardware', 'The router is broken and must be replaced']
  ],
  theoryHints: {
    isp: 'Not yet. Did you check the ISP\'s outage page and the modem\'s Online light? An outage affects the modem\'s connection, and only the ISP can fix it.',
    hardware: 'Not yet. A new router costs money. Does the evidence show the router is broken, or is a setting, a cable or a device the problem?'
  },
  cases: [
    { id: 'A', name: 'The Kim family', problem: 'cable', avatar: '👨‍👩‍👧',
      report: 'Since this morning nothing in the house can get online. Not the laptops, not the TV, not the phones on Wi-Fi. The Wi-Fi still shows full bars.',
      ask: [['When did it start?', 'This morning. Last night everything worked. I vacuumed behind the TV stand this morning, where the router and the modem are.'],
        ['Is it every device or just one?', 'Every device. Phones work only if we turn off Wi-Fi and use mobile data.'],
        ['Did you check for an ISP outage?', 'I looked at the ISP app on my phone with mobile data. It says there are no outages in our area.'],
        ['Did you restart anything?', 'I restarted the router twice. It did not help.']] },
    { id: 'B', name: 'Leo\'s desktop', problem: 'static', avatar: '🧑🏾‍💻',
      report: 'My desktop cannot get online at all. My sister\'s laptop and all our phones work fine on the same network.',
      ask: [['When did it start?', 'Yesterday. My friend was "speeding up" my desktop for gaming and changed some network settings.'],
        ['Is it every device or just one?', 'Just my desktop. Everything else works.'],
        ['How does it connect?', 'With an Ethernet cable to the router. The light on the port is on.'],
        ['Did you check for an ISP outage?', 'No, but my sister is watching videos right now, so the internet works.']] },
    { id: 'C', name: 'Mia\'s new laptop', problem: 'dhcp', avatar: '👩🏻‍🎓',
      report: 'I got a new laptop for my birthday. It joins our Wi-Fi with the right password, but no websites load. Everything else in the house works.',
      ask: [['When did it start?', 'Today. It is brand new. We also added six new smart plugs and two smart bulbs this week.'],
        ['Is it every device or just one?', 'Only the new laptop. The other devices are fine.'],
        ['Did anyone change the router settings?', 'My uncle set up the router last year and limited it to a few addresses. He said it was "more secure."'],
        ['Is the Wi-Fi password right?', 'Yes, it says Connected. It just says "No internet."']] },
    { id: 'D', name: 'The Okafor family', problem: 'intruder', avatar: '👩🏿‍👦🏿',
      report: 'Our internet is so slow every evening. Video calls freeze and games lag. We pay for 300 Mbps, but it feels like nothing works.',
      ask: [['When did it start?', 'About a month ago. It is worst in the evenings.'],
        ['Is it every device or just one?', 'Every device. Even when only one of us is home.'],
        ['What is the Wi-Fi password?', 'It is 12345678. The router came that way and we wrote it on a sticky note by the front door for guests.'],
        ['How many devices do you have?', 'Two phones, a laptop, a tablet and the TV. Five devices.']] }
  ]
};

const FAMILY = [ // name, MAC, last octet, connection
  ['Family-Laptop', '3C:52:82:4A:9F:10', 42, 'Wi-Fi'], ['Phone-1', 'F0:99:B6:42:7E:2A', 101, 'Wi-Fi'], ['Phone-2', 'A4:83:E7:12:6B:C0', 102, 'Wi-Fi'],
  ['Tablet', '9C:FC:E8:51:20:7D', 103, 'Wi-Fi'], ['Smart-TV', 'B8:27:EB:90:12:44', 104, 'Ethernet port 1']];
const PLUGS = ['Plug-Kitchen', 'Plug-Lamp', 'Plug-Fan', 'Plug-Heater', 'Plug-Desk', 'Plug-Garage', 'Bulb-Porch', 'Bulb-Hall'];
const STRANGERS = [['android-7f2c', 'D2:41:7A:00:9C:13', 120, 3800], ['DESKTOP-K9QX', '5E:10:33:AB:7C:02', 121, 6100], ['unknown', '06:7B:F1:22:8E:55', 122, 2700]];
const WEAK = ['12345678', 'password', 'password1', 'qwerty123', '11111111', 'okafor123', 'welcome1'];

// The case engine. x = {C, S, LAB, esc, bar, $, term, useTool, noteFix, restart, terminal} from lab.js.
APN.SIM_LABS[2].engine = function(x){
const {C, S, esc, term, useTool, noteFix} = x;
const P = C.problem;
Object.assign(S, { cableIn: P !== 'cable', checkedCables: false, manual: P === 'static', poolEnd: P === 'dhcp' ? 109 : 199, dhcpOn: true, renewed: false,
  sec: 'WPA2', pass: P === 'intruder' ? '12345678' : 'Blue-Kite-Rain-42', wps: P === 'intruder', blocked: new Set(), extraJoined: false, rtTab: 'status' });

const wanUp = () => S.cableIn;
const strongPass = () => S.pass.length >= 12 && !WEAK.includes(S.pass.toLowerCase()) && S.sec !== 'Open';
const secured = () => strongPass() && !S.wps;
// The family laptop's address right now: wrong static settings, APIPA, or a normal DHCP address.
function addr(){
  if(S.manual) return {ip: '192.168.0.50', mask: '255.255.255.0', gw: '192.168.0.1', how: 'Manual (static)'};
  if(!S.dhcpOn || (P === 'dhcp' && !(S.poolEnd > 109 && S.renewed))) return {ip: '169.254.37.112', mask: '255.255.0.0', gw: '', how: 'Automatic (DHCP): no answer'};
  return {ip: P === 'dhcp' ? '192.168.1.110' : P === 'static' ? '192.168.1.115' : '192.168.1.42', mask: '255.255.255.0', gw: '192.168.1.1', how: 'Automatic (DHCP)'};
}
const onLan = () => addr().gw === '192.168.1.1';
const strangersOn = () => P === 'intruder' && !secured() ? STRANGERS.filter(s => !S.blocked.has(s[0])).concat(S.extraJoined && !S.blocked.has('Galaxy-Tab-3c') ? [['Galaxy-Tab-3c', '7A:2E:91:C4:05:BB', 123, 3300]] : []) : [];
function devices(){
  const fam = FAMILY.map(f => [...f]);
  if(P === 'static') fam[0] = ['Leo-Desktop', '00:D8:61:3A:77:E2', 115, 'Ethernet port 2'];
  if(P === 'dhcp') { fam.length = 0; [...FAMILY.slice(1), ...PLUGS].slice(0, 10).forEach((f, i) => fam.push(Array.isArray(f) ? [f[0], f[1], 100 + i, f[3]] : [f, '50:02:91:' + (16 + i).toString(16).toUpperCase() + ':A0:' + (40 + i), 100 + i, 'Wi-Fi'])) }
  const list = fam.filter(f => !(P === 'static' && S.manual && f[0] === 'Leo-Desktop')).map(f => ({name: f[0], mac: f[1], ip: '192.168.1.' + f[2], conn: f[3], kbps: f[0] === 'Smart-TV' ? 900 : 120}));
  if(P === 'dhcp' && onLan()) list.push({name: 'Mia-Laptop', mac: '8C:85:90:6E:13:A9', ip: '192.168.1.110', conn: 'Wi-Fi', kbps: 150});
  strangersOn().forEach(s => list.push({name: s[0], mac: s[1], ip: '192.168.1.' + s[2], conn: 'Wi-Fi', kbps: s[3], stranger: true}));
  return list;
}
function fixed(){
  if(P === 'cable') return wanUp();
  if(P === 'static') return !S.manual;
  if(P === 'dhcp') return S.dhcpOn && S.poolEnd > 109 && S.renewed;
  if(P === 'intruder') return secured();
  return false;
}
function speed(){
  if(!onLan() || !wanUp()) return null;
  return strangersOn().length ? {down: 6 + strangersOn().length, up: 2, ping: 140 + 30 * strangersOn().length} : {down: 287, up: 21, ping: 14};
}

const tab = (k, l) => `<button class="t2${S.rtTab === k ? ' on' : ''}" data-rt="${k}">${l}</button>`;
const row = (k, v, warn) => `<tr${warn ? ' class="warnrow"' : ''}><td>${k}</td><td>${v}</td></tr>`;
const APPS = {
  router: { icon: '🛜', name: 'Router admin', draw(){
    const t = S.rtTab; useTool(t === 'status' ? 'status' : t === 'devices' ? 'devices' : t === 'dhcp' ? 'dhcp' : t === 'wifi' ? 'wifisec' : 'admin');
    let body = '';
    if(t === 'status') body = `<table class="simt"><tbody>${row('Internet (WAN) port', wanUp() ? '🟢 Connected, link 1 Gbps' : '🔴 Disconnected: no cable detected', !wanUp())}${row('Public IP address (from the ISP)', wanUp() ? '203.0.113.57' : 'none')}${row('Router address (LAN)', '192.168.1.1')}${row('Firmware', 'Up to date')}${row('Wi-Fi', 'On · ' + (P === 'intruder' ? 'Okafor-Home' : 'Home-WiFi'))}</tbody></table>`;
    if(t === 'devices'){ const d = devices();
      body = `<p class="muted small">${d.length} devices connected right now. Traffic is the amount of data each one is using.</p><table class="simt"><thead><tr><th>Name</th><th>MAC</th><th>IP</th><th>Connection</th><th>Traffic</th><th></th></tr></thead><tbody>${d.map(v => `<tr${v.stranger ? ' class="warnrow"' : ''}><td>${esc(v.name)}</td><td>${v.mac}</td><td>${v.ip}</td><td>${v.conn}</td><td>${v.kbps >= 1000 ? (v.kbps / 1000).toFixed(1) + ' Mbps' : v.kbps + ' kbps'}</td><td><button class="btn small" data-block="${esc(v.name)}">Block</button></td></tr>`).join('')}</tbody></table>` }
    if(t === 'dhcp'){ const used = devices().length, size = S.poolEnd - 99;
      body = `<table class="simt"><tbody>${row('DHCP server', S.dhcpOn ? 'On' : 'Off', !S.dhcpOn)}${row('Address pool', `192.168.1.100 to 192.168.1.${S.poolEnd} (${size} addresses)`)}${row('Addresses in use', `${Math.min(used, size)} of ${size}`, used >= size)}${row('Lease time', '24 hours')}</tbody></table>
        <p style="margin-top:10px"><label>Pool ends at 192.168.1.<select id="poolEnd">${[109, 120, 150, 199].map(n => `<option${n === S.poolEnd ? ' selected' : ''}>${n}</option>`).join('')}</select></label> <button class="btn small primary" data-pool="1">Save pool</button></p>
        <p><button class="btn small" data-dhcp="1">${S.dhcpOn ? 'Turn DHCP server off' : 'Turn DHCP server on'}</button></p>` }
    if(t === 'wifi') body = `<table class="simt"><tbody>${row('Network name (SSID)', P === 'intruder' ? 'Okafor-Home' : 'Home-WiFi')}${row('Security', S.sec, S.sec === 'Open')}${row('Password', S.pass.replace(/./g, '•') + ' (' + S.pass.length + ' characters)', !strongPass())}${row('WPS PIN', S.wps ? 'On' : 'Off', S.wps)}</tbody></table>
      <p style="margin-top:10px"><label>Security <select id="secSel">${['Open', 'WPA2', 'WPA2/WPA3', 'WPA3'].map(v => `<option${v === S.sec ? ' selected' : ''}>${v}</option>`).join('')}</select></label></p>
      <p><label>New Wi-Fi password <input id="newPass" autocomplete="off" placeholder="at least 12 characters"></label></p><p><button class="btn small primary" data-wsave="1">Save Wi-Fi settings</button> <button class="btn small" data-wps="1">${S.wps ? 'Turn WPS off' : 'Turn WPS on'}</button></p>`;
    if(t === 'admin') body = `<table class="simt"><tbody>${row('Admin password', 'Changed from the default ✓')}${row('Remote management', 'Off ✓')}${row('Firmware', 'Up to date ✓')}</tbody></table><p style="margin-top:10px"><button class="btn small" data-reset="1">Factory reset the router</button> <span class="muted small">Erases every setting.</span></p>`;
    return `<div class="tabs2">${tab('status', 'Status')}${tab('devices', 'Connected devices')}${tab('dhcp', 'DHCP')}${tab('wifi', 'Wi-Fi security')}${tab('admin', 'Admin')}</div>${body}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.rt){ S.rtTab = b.dataset.rt; return true }
      if(b.dataset.block){ const n = b.dataset.block;
        if(!strangersOn().some(s => s[0] === n)){ S.harm.push('Blocked a family device (' + n + ')'); S.msg = `${n} belongs to the family. Blocking it would cut them off. It was unblocked.`; return true }
        S.blocked.add(n);
        if(!S.extraJoined && strangersOn().length === 0){ S.extraJoined = true; S.msg = 'Blocked. A minute later a new device, "Galaxy-Tab-3c", joined. Anyone who knows the Wi-Fi password can still connect.' }
        else S.msg = n + ' is blocked.';
        return true }
      if(b.dataset.pool){ const v = +document.getElementById('poolEnd').value; S.poolEnd = v; S.renewed = false;
        S.msg = v > 109 ? `The pool is now 192.168.1.100 to 192.168.1.${v}. Devices that already failed need to ask again for an address.` : 'The pool is still 10 addresses.'; noteFix(); return true }
      if(b.dataset.dhcp){ S.dhcpOn = !S.dhcpOn; if(!S.dhcpOn){ S.harm.push('Turned off the DHCP server'); S.msg = 'DHCP is off. Devices that join now will not get an address and will give themselves 169.254 addresses.' } else S.msg = 'DHCP is on again.'; noteFix(); return true }
      if(b.dataset.wps){ S.wps = !S.wps; S.msg = S.wps ? 'WPS is on. The 8-digit PIN can be guessed by attackers.' : 'WPS is off.'; noteFix(); return true }
      if(b.dataset.wsave){ const sec = document.getElementById('secSel').value, np = document.getElementById('newPass').value.trim();
        if(sec === 'Open'){ S.harm.push('Set the Wi-Fi to Open (no encryption)'); S.msg = 'An open network has no password and no encryption. Anyone nearby can join and see traffic. Security was set back to ' + S.sec + '.'; return true }
        S.sec = sec;
        if(np){ if(np.length < 12) { S.msg = 'Too short. Use a passphrase of at least 12 characters, like four random words and a number.'; return true }
          if(WEAK.includes(np.toLowerCase())) { S.msg = 'That password is on every list of common passwords. Choose a long, unique passphrase.'; return true }
          S.pass = np }
        S.msg = 'Saved: ' + S.sec + (np ? ' with a new ' + np.length + '-character passphrase. Give the family the new password, and keep it off the front door.' : '. The password did not change.');
        noteFix(); return true }
      if(b.dataset.reset){ S.harm.push('Factory reset the router (erased every setting)'); S.msg = 'The router was reset. Every setting, including the Wi-Fi name and password, was erased, and you spent 20 minutes setting it back up from the family\'s notes. The problem is still there.'; return true }
    } },
  modem: { icon: '📟', name: 'Modem and cables', draw(){
    useTool('modem');
    const L = (n, on, c) => `<tr><td>${n}</td><td>${on ? `<span style="color:${c || '#2E9363'}">●</span> ${c === '#D97E16' ? 'blinking orange' : 'solid'}` : '○ off'}</td></tr>`;
    return `<p class="muted small">The modem connects the home to the ISP. Its lights are free evidence.</p><table class="simt"><thead><tr><th>Modem light</th><th>Status</th></tr></thead><tbody>${L('Power', true)}${L('Online (ISP connection)', true)}${L('Ethernet (to the router)', S.cableIn)}</tbody></table>
      <p style="margin-top:8px">ISP outage page (checked on a phone with mobile data): <b>No outages in your area.</b></p>
      <p><button class="btn small" data-cables="1">Check the cables</button> <button class="btn small" data-mrestart="1">Restart the modem</button></p>
      ${S.checkedCables ? (S.cableIn ? '<p class="okbox">All cables are firmly connected.</p>' : '<p class="warnbox">The Ethernet cable from the modem to the router\'s Internet (WAN) port is half pulled out.</p><button class="btn small primary" data-plug="1">Push the cable in until it clicks</button>') : ''}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.cables){ S.checkedCables = true; return true }
      if(b.dataset.plug){ S.cableIn = true; S.msg = 'Click. The modem\'s Ethernet light is on. Give the router a moment to get its internet address.'; noteFix(); return true }
      if(b.dataset.mrestart){ S.msg = S.cableIn ? 'The modem restarted and came back online.' : 'The modem restarted. Its Online light is solid again, but its Ethernet light is still off.'; return true }
    } },
  netset: { icon: '⚙️', name: 'Network settings', draw(){
    useTool('netset'); const a = addr();
    return `<p class="muted small">${P === 'static' ? 'Leo\'s desktop' : P === 'dhcp' ? 'Mia\'s new laptop' : 'The family laptop'}: network adapter settings.</p>
      <table class="simt"><tbody>${row('IP assignment', a.how, S.manual)}${row('IP address', a.ip, !onLan())}${row('Subnet mask', a.mask)}${row('Default gateway', a.gw || '(none)', !onLan())}</tbody></table>
      <p style="margin-top:10px">${S.manual ? '<button class="btn small primary" data-auto="1">Set to obtain an IP address automatically</button>' : ''} <button class="btn small" data-reconnect="1">Disconnect and reconnect</button></p>` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.auto){ S.manual = false; S.renewed = true; S.msg = 'The adapter now gets its settings from the router\'s DHCP server.'; noteFix(); return true }
      if(b.dataset.reconnect){ S.renewed = true; S.msg = 'Reconnected. The device asked the DHCP server for an address again.'; noteFix(); return true }
    } },
  terminal: x.terminal,
  speed: { icon: '🚀', name: 'Speed test', draw(){
    useTool('speed'); const s = speed();
    return s ? `<div class="perf"><div><b>Download</b><span>${s.down} Mbps</span>${x.bar(Math.min(100, Math.round(s.down / 3)), 101)}</div><div><b>Upload</b><span>${s.up} Mbps</span>${x.bar(Math.min(100, s.up * 4), 101)}</div><div><b>Ping</b><span>${s.ping} ms</span></div><div><b>Plan</b><span>300 Mbps</span></div></div>${s.down < 100 ? '<p class="warnbox">Much slower than the 300 Mbps plan.</p>' : '<p class="okbox">Close to the plan speed.</p>'}`
      : '<p class="warnbox">Speed test failed: cannot reach the internet.</p>' } }
};

function cmd(cmd, low){
  const a = addr();
  if(low === 'ipconfig' || low === 'ipconfig /all'){ useTool('ipconfig');
    term.push('', 'Ethernet/Wi-Fi adapter:', '   IPv4 Address. . . . . . . : ' + a.ip, '   Subnet Mask . . . . . . . : ' + a.mask, '   Default Gateway . . . . . : ' + a.gw, ''); return }
  if(low === 'ipconfig /renew'){ useTool('ipconfig'); S.renewed = true; noteFix(); const b = addr();
    term.push(b.gw ? 'Renewed. IPv4 Address: ' + b.ip : 'An error occurred while renewing: unable to contact your DHCP server.'); return }
  if(low === 'ping'){ term.push('Usage: ping <address or website>, for example ping 192.168.1.1'); return }
  const m = low.match(/^ping\s+(\S+)$/);
  if(!m){ term.push(`'${cmd}' is not a command this computer knows. Type help.`); return }
  useTool('ping');
  const host = m[1], R = n => n + Math.floor(Math.random() * 3), slow = strangersOn().length > 0;
  let times, note = '';
  const lan = /^192\.168\.1\.\d+$/.test(host), known = lan && (host === '192.168.1.1' || devices().some(d => d.ip === host));
  if(host === '127.0.0.1' || host === 'localhost') times = [0, 0, 0, 0];
  else if(!onLan()){ if(/^[\d.]+$/.test(host)){ times = [null, null, null, null]; if(S.manual && lan) note = 'Reply from ' + a.ip + ': Destination host unreachable.' } else { term.push(`Ping request could not find host ${host}. Check the name and try again.`); return } }
  else if(lan) times = known ? (slow ? [R(9), R(30), R(14), R(22)] : [R(2), R(2), R(3), R(2)]) : [null, null, null, null];
  else if(/^(10|172|192\.168)\./.test(host)) times = [null, null, null, null];
  else if(!wanUp()){ if(/^[\d.]+$/.test(host)) times = [null, null, null, null]; else { term.push(`Ping request could not find host ${host}. Check the name and try again.`); return } }
  else times = slow ? [R(160), null, R(240), R(190)] : [R(14), R(13), R(16), R(15)];
  term.push('', `Pinging ${host}:`);
  times.forEach(t => term.push(t == null ? (note || 'Request timed out.') : `Reply from ${host}: time${t < 1 ? '<1' : '='}${t < 1 ? '' : t}ms`));
  const got = times.filter(t => t != null).length;
  term.push(`Packets: Sent = 4, Received = ${got}, Lost = ${4 - got} (${(4 - got) * 25}% loss)`, '');
}

return {
  apps: APPS, fixed, cmd,
  want: {cable: ['ping', 'speed', 'status'], static: ['ping', 'ipconfig', 'netset'], dhcp: ['ping', 'ipconfig', 'netset'], intruder: ['devices', 'speed']}[P],
  help: 'Commands: ipconfig · ipconfig /renew · ping <address or website> (for example: ping 192.168.1.1, ping 8.8.8.8 or ping cyberteaches.com) · cls',
  toolNames: {status: 'Router status', devices: 'Connected devices', dhcp: 'DHCP settings', wifisec: 'Wi-Fi security', admin: 'Router admin', modem: 'Modem lights', netset: 'Network settings', ipconfig: 'ipconfig', ping: 'ping', speed: 'Speed test'},
  restartLabel: 'Restart router', restartMsg: '',
  onRestart(){ if(P === 'dhcp' && S.poolEnd > 109) S.renewed = true; return wanUp() ? 'The router restarted. Devices reconnected and asked for addresses again.' : 'The router restarted. Its Internet light is still off.' },
  verifyHint(){
    if(P === 'intruder' && S.blocked.size && !secured()) return 'Blocking devices treats the symptom. Anyone who knows the weak password, or guesses the WPS PIN, can join again. Fix the root cause in the Wi-Fi security settings.';
    if(P === 'intruder' && strongPass() && S.wps) return 'Almost: the strong password helps, but the WPS PIN is still on and can be guessed.';
    if(P === 'dhcp' && S.poolEnd > 109 && !S.renewed) return 'Almost: the laptop still has its old 169.254 address. Make it ask for an address again (reconnect, or ipconfig /renew).';
    if(P === 'cable' && !S.checkedCables) return 'Restarting the router again will not help. What do the router\'s status page and the modem lights say?';
    return '';
  }
};
};
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
