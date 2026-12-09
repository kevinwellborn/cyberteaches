// AP Networking Classroom Edition · Unit 1 browser lab: "Help Desk: Fix the Laptop". Original CyberTeaches scenarios.
// Read by academy/apnetworking/lab.js. Each case is one laptop with one root cause (problem flag):
//   startup = too many startup programs fill memory · malware = a hidden program uses the CPU
//   storage = the drive is almost full · wifi = joined a weak, open look-alike network (evil twin)
// The engine works out every reading (Task Manager, storage, ping, ipconfig, Wi-Fi list) from the flag and what the student
// has fixed, so students must investigate, form a theory, fix the root cause, verify and document, like a real ticket.
(function(APN){
APN.SIM_LABS = APN.SIM_LABS || {};
APN.SIM_LABS[1] = {
  unit: 1, title: 'Help Desk: Fix the Laptop', short: 'Browser lab', device: 'the laptop', screen: 'laptop',
  theoryHints: {hardware: 'Not yet. Replacing the laptop is expensive. Is there evidence that a part is broken, or is something using up a resource?', isp: 'Not yet. Would a problem with the internet provider make programs slow even with Wi-Fi off? Does it affect the whole family?'},
  intro: 'You are on the help desk. Four students bring in four slow laptops. Each laptop has a different root cause. Use the troubleshooting process: ask questions, use the tools on the laptop to collect evidence, choose a theory, fix the root cause, verify the fix, and write up the ticket.',
  causes: [
    ['startup', 'Too many programs open at startup and fill the memory (RAM)'],
    ['malware', 'A hidden malware program is using most of the CPU'],
    ['storage', 'The storage drive is almost full'],
    ['wifi', 'The laptop is on a weak, unsafe look-alike Wi-Fi network'],
    ['hardware', 'The laptop hardware is broken and must be replaced'],
    ['isp', 'The internet service provider (ISP) is down for everyone']
  ],
  cases: [
    { id: 'A', name: 'Jordan\'s laptop', problem: 'startup', avatar: '🧑🏽‍🎓',
      report: 'Every morning my laptop takes forever to get going. For the first 10 minutes everything freezes, even typing in my notes. Later in the day it is a little better.',
      ask: [['When did it start?', 'About a month ago. I have installed a lot of apps since then: two game launchers, a chat app, a music app, a photo editor...'],
        ['Is it slow even with Wi-Fi off?', 'Yes, even typing is slow. Websites are not the only problem.'],
        ['Did you see any strange pop-ups or programs?', 'No, nothing weird. Just all my normal apps.'],
        ['Does it get hot or loud?', 'Not really.']] },
    { id: 'B', name: 'Priya\'s laptop', problem: 'malware', avatar: '👩🏾‍🎓',
      report: 'Since Monday my laptop is super slow and the fan is so loud. It even gets hot when I am just reading a document.',
      ask: [['When did it start?', 'Monday. On Sunday night I downloaded a free video converter from a pop-up ad.'],
        ['Is it slow even with Wi-Fi off?', 'Yes, the whole laptop is slow.'],
        ['Did you see any strange pop-ups or programs?', 'There is a program in the corner called "SysHelperX". I never installed that.'],
        ['Does it get hot or loud?', 'Yes! The fan is loud all the time and the bottom is hot.']] },
    { id: 'C', name: 'Marcus\'s laptop', problem: 'storage', avatar: '👨🏻‍🎓',
      report: 'My laptop is really slow and now it says it cannot save my science project. Updates keep failing too.',
      ask: [['When did it start?', 'It got slower and slower over a few weeks. Yesterday it would not save my project.'],
        ['Is it slow even with Wi-Fi off?', 'Yes, opening files and saving is slow.'],
        ['Did you see any strange pop-ups or programs?', 'Just a warning that says "Low disk space".'],
        ['What do you keep on the laptop?', 'Lots of game recordings and downloaded movies. My photos are already backed up to the cloud, but I kept a copy here too.']] },
    { id: 'D', name: 'Ava\'s laptop', problem: 'wifi', avatar: '👩🏼‍🎓',
      report: 'At home my videos keep buffering and video calls freeze. Websites take forever. My brother\'s laptop works fine on our Wi-Fi.',
      ask: [['When did it start?', 'Two days ago, after the router was restarted. My laptop connected to a network with full bars called Free_Fast_WiFi.'],
        ['Is it slow even with Wi-Fi off?', 'No. Programs and documents open fast. Only the internet is slow.'],
        ['Did you see any strange pop-ups or programs?', 'No.'],
        ['Where do you use the laptop?', 'In my bedroom upstairs. Our router is downstairs in the living room.']] }
  ],
  // Files shown in the Storage app for the storage case (size in GB). keep = the student needs it (deleting costs points).
  files: [['Game_recordings (old)', 82, false], ['Movie_downloads', 64, false], ['Photos (copy, already in the cloud)', 45, false], ['Science_Project_FINAL.docx', 0.002, true], ['School_notes', 1.5, true]],
  wifi: [ // ssid, security, signal dBm, band, good (the family's real network)
    ['Free_Fast_WiFi', 'Open', -81, '2.4 GHz', false], ['Rivera-Home', 'WPA3', -62, '2.4 GHz', true], ['Rivera-Home-5G', 'WPA3', -67, '5 GHz', true], ['Neighbors-Guest-77', 'WPA2', -79, '2.4 GHz', false]
  ]
};
// The case engine: the laptop's state, apps and terminal commands for one case. Called by lab.js for each case with
// x = {C, S, LAB, esc, bar, $, term, useTool, noteFix, restart, terminal}.
APN.SIM_LABS[1].engine = function(x){
const {C, S, LAB, esc, bar, term, useTool, noteFix, restart} = x;
const STARTUP = { startup: [['Security service', 0, true], ['Cloud sync', 380], ['Game launcher (Blaze)', 610], ['Game launcher (Orbit)', 540], ['Chat app', 420], ['Music app', 350], ['Photo editor', 1250], ['Video call app', 460], ['Printer helper', 120]],
  other: [['Security service', 0, true], ['Cloud sync', 380]] };
const list = (C.problem === 'startup' ? STARTUP.startup : STARTUP.other).map(([name, mb, locked]) => ({name, mb, locked: !!locked, on: true}));
Object.assign(S, { startup: list, ended: new Set(), cleanBoot: false, malware: C.problem === 'malware', malwareRunning: true, removed: false, scanned: false,
  deleted: new Set(), trash: new Set(), ssid: C.problem === 'wifi' ? 'Free_Fast_WiFi' : 'Rivera-Home-5G' });
const enabledStartup = () => S.startup.filter(a => a.on && !a.locked).length;
const freeGB = () => {
  const used = C.problem === 'storage' ? 253 - LAB.files.filter(f => S.deleted.has(f[0]) && !S.trash.has(f[0])).reduce((t, f) => t + f[1], 0) : 118;
  return Math.max(0, Math.round((256 - used) * 10) / 10);
};
const goodNet = () => !!(LAB.wifi.find(w => w[0] === S.ssid) || [])[4];
function fixed(){
  if(C.problem === 'startup') return S.cleanBoot;
  if(C.problem === 'malware') return S.removed;
  if(C.problem === 'storage') return freeGB() >= 26;
  if(C.problem === 'wifi') return goodNet();
  return false;
}
function heavy(){ return C.problem === 'startup' && !S.cleanBoot }
function readings(){
  const malOn = S.malware && !S.removed && S.malwareRunning;
  const startupRam = heavy() ? S.startup.filter(a => !a.locked && !S.ended.has(a.name)).reduce((t, a) => t + a.mb, 0) : 0;
  const ram = Math.min(97, Math.round(36 + startupRam / 80));
  const cpu = Math.min(99, 8 + (malOn ? 79 : 0) + (heavy() && startupRam > 2000 ? 15 : 0));
  const disk = C.problem === 'storage' && freeGB() < 26 ? 96 : (heavy() && startupRam > 2000 ? 31 : 4);
  const temp = malOn ? 87 : 52;
  return {cpu, ram, disk, temp};
}
function processes(){
  const ps = [['System', 1.2, 180, 'system'], ['Desktop shell', 0.8, 240, 'system'], ['Security service', 0.6, 160, 'system'], ['Web browser (3 tabs)', 2.1, 610], ['Notes', 0.4, 90]];
  if(heavy()) S.startup.filter(a => !a.locked && !S.ended.has(a.name)).forEach(a => ps.push([a.name, 1.6, a.mb]));
  else S.startup.filter(a => !a.locked && a.on && !S.ended.has(a.name) && a.name === 'Cloud sync').forEach(a => ps.push([a.name, 0.5, a.mb]));
  if(S.malware && !S.removed && S.malwareRunning) ps.push(['SysHelperX (unknown publisher)', 74.3, 220]);
  return ps.sort((a, b) => b[1] - a[1] || b[2] - a[2]);
}
const APPS = {
  taskmgr: { icon: '📊', name: 'Task Manager', draw(){
    useTool('taskmgr'); const r = readings();
    return `<div class="tabs2"><button class="t2${S.tmTab !== 'startup' ? ' on' : ''}" data-tm="proc">Performance and processes</button><button class="t2${S.tmTab === 'startup' ? ' on' : ''}" data-tm="startup">Startup apps</button></div>
      ${S.tmTab === 'startup' ? `<p class="muted small">Programs that open by themselves when the laptop starts. Changes take effect after a restart.</p>
        <table class="simt"><thead><tr><th>Program</th><th>Memory when running</th><th>At startup</th></tr></thead><tbody>${S.startup.map((a, i) => `<tr><td>${esc(a.name)}</td><td>${a.mb ? a.mb + ' MB' : 'small'}</td><td><button class="btn small tog${a.on ? ' on' : ''}" data-st="${i}">${a.on ? 'Enabled' : 'Disabled'}</button></td></tr>`).join('')}</tbody></table>`
      : `<div class="perf"><div><b>CPU</b><span>${r.cpu}%</span>${bar(r.cpu, 80)}</div><div><b>Memory (RAM)</b><span>${r.ram}%</span>${bar(r.ram, 85)}</div><div><b>Disk</b><span>${r.disk}%</span>${bar(r.disk, 85)}</div><div><b>Temperature</b><span>${r.temp} °C</span>${bar(Math.round(r.temp), 80)}</div></div>
        <table class="simt"><thead><tr><th>Process</th><th>CPU</th><th>Memory</th><th></th></tr></thead><tbody>${processes().map(p => `<tr${/unknown/.test(p[0]) ? ' class="warnrow"' : ''}><td>${esc(p[0])}</td><td>${p[1]}%</td><td>${p[2]} MB</td><td><button class="btn small" data-end="${esc(p[0])}">End task</button></td></tr>`).join('')}</tbody></table>`}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.tm){ S.tmTab = b.dataset.tm; return true }
      if(b.dataset.st){ const a = S.startup[+b.dataset.st];
        if(a.locked){ S.harm.push('Tried to turn off the security service at startup'); S.msg = 'Careful: the security service protects the laptop. Leave it on.'; return true }
        a.on = !a.on; return true }
      if(b.dataset.end){ const n = b.dataset.end;
        if(n === 'System' || n === 'Desktop shell'){ S.harm.push('Ended a system process (' + n + ')'); restart('You ended ' + n + ', a process the laptop needs to run. The laptop crashed and restarted. Any unsaved work is lost.'); return true }
        if(n === 'Security service'){ S.harm.push('Ended the security service'); S.msg = 'You stopped the security service. That leaves the laptop unprotected. It started again by itself.'; return true }
        if(/SysHelperX/.test(n)){ S.malwareRunning = false; S.msg = 'SysHelperX stopped... for now. Programs like this usually start again after a restart. Ending a task treats the symptom, not the root cause.'; return true }
        S.ended.add(n); S.msg = n + ' closed. It will open again at the next restart if it is enabled at startup.'; return true }
    } },
  storage: { icon: '💽', name: 'Storage', draw(){
    useTool('storage'); const free = freeGB(), used = 256 - free, pct = Math.round(used / 256 * 100);
    const files = C.problem === 'storage' ? LAB.files : [['School_notes', 1.5, true], ['Photos', 22, false], ['Apps', 64, true]];
    return `<p><b>${free} GB free</b> of 256 GB (${100 - pct}% free)</p>${bar(pct, 90)}
      ${free < 26 && C.problem === 'storage' ? '<p class="warnbox">⚠️ Low disk space. Updates and saving may fail.</p>' : ''}
      <h4>Largest folders and files</h4><table class="simt"><thead><tr><th>Name</th><th>Size</th><th></th></tr></thead><tbody>${files.filter(f => !S.deleted.has(f[0])).map(f => `<tr><td>${esc(f[0])}</td><td>${f[1] < 0.01 ? '2 MB' : f[1] + ' GB'}</td><td>${C.problem === 'storage' ? `<button class="btn small" data-del="${esc(f[0])}">Delete</button>` : ''}</td></tr>`).join('')}</tbody></table>
      <h4>Trash</h4>${S.deleted.size && [...S.deleted].some(n => S.trash.has(n)) ? `<table class="simt"><tbody>${[...S.deleted].filter(n => S.trash.has(n)).map(n => `<tr><td>${esc(n)}</td><td><button class="btn small" data-restore="${esc(n)}">Restore</button></td></tr>`).join('')}</tbody></table><button class="btn small" data-empty="1">Empty trash</button> <span class="muted small">Space is freed only when the trash is emptied.</span>` : '<p class="muted small">The trash is empty.</p>'}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.del){ S.deleted.add(b.dataset.del); S.trash.add(b.dataset.del); const f = LAB.files.find(x => x[0] === b.dataset.del);
        S.msg = f && f[2] ? `Wait: "${f[0]}" is something ${C.name.split('\'')[0]} needs! You can still restore it from the trash.` : `Moved "${b.dataset.del}" to the trash.`; return true }
      if(b.dataset.restore){ S.deleted.delete(b.dataset.restore); S.trash.delete(b.dataset.restore); S.msg = 'Restored "' + b.dataset.restore + '".'; return true }
      if(b.dataset.empty){ [...S.trash].forEach(n => { const f = LAB.files.find(x => x[0] === n); if(f && f[2]) S.harm.push('Permanently deleted ' + n) }); S.trash.clear(); S.msg = 'Trash emptied.'; return true }
    } },
  terminal: x.terminal,
  wifi: { icon: '📶', name: 'Wi-Fi', draw(){
    useTool('wifi');
    return `<p class="muted small">Networks in range. Signal in dBm: closer to 0 is stronger.</p><table class="simt"><thead><tr><th>Network (SSID)</th><th>Security</th><th>Signal</th><th>Band</th><th></th></tr></thead><tbody>${LAB.wifi.map(w => `<tr${w[0] === S.ssid ? ' class="cur"' : ''}><td>${esc(w[0])}${w[0] === S.ssid ? ' <b>(connected)</b>' : ''}</td><td>${w[1] === 'Open' ? '⚠️ Open (no encryption)' : '🔒 ' + w[1]}</td><td>${w[2]} dBm</td><td>${w[3]}</td><td>${w[0] === S.ssid ? '' : `<button class="btn small" data-join="${esc(w[0])}">Connect</button>`}</td></tr>`).join('')}</tbody></table>` },
    act(e){
      const b = e.target.closest('button'); if(!b || !b.dataset.join) return;
      const w = LAB.wifi.find(x => x[0] === b.dataset.join);
      if(w[1] !== 'Open' && !w[4]){ S.msg = `"${w[0]}" asks for a password you do not have. It is not ${C.name.split('\'')[0]}'s network.`; return true }
      S.ssid = w[0]; S.msg = w[1] === 'Open' ? `Connected to ${w[0]}. It is open: anything sent is not encrypted.` : `Connected to ${w[0]} (saved password, ${w[1]}).`; noteFix(); return true;
    } },
  security: { icon: '🛡️', name: 'Security', draw(){
    useTool('security');
    const updFail = C.problem === 'storage' && freeGB() < 26;
    return `<p><b>Anti-malware</b></p>${S.scanned ? (S.malware && !S.removed ? `<p class="warnbox">⚠️ 1 threat found: <b>SysHelperX</b> (trojan). It was installed with "FreeVideoConverter" and uses the CPU to mine cryptocurrency.</p><button class="btn small primary" data-rm="1">Remove threat</button>` : '<p class="okbox">✅ No threats found.</p>') : '<button class="btn small primary" data-scan="1">Run a full scan</button>'}
      <p style="margin-top:14px"><b>Updates</b></p>${updFail ? '<p class="warnbox">⚠️ Update failed: not enough free space on the drive.</p>' : '<p class="okbox">✅ The laptop is up to date.</p>'}` },
    act(e){
      const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.scan){ S.scanned = true; return true }
      if(b.dataset.rm){ S.removed = true; S.msg = 'SysHelperX and FreeVideoConverter were removed.'; noteFix(); return true }
    } }
};
function cmd(cmd, low){
  const twin = !goodNet();
  const gw = twin ? '10.0.0.1' : '192.168.1.1', ip = twin ? '10.0.0.23' : '192.168.1.37';
  if(low === 'ipconfig' || low === 'ipconfig /all'){ useTool('ipconfig');
    term.push('', 'Wireless LAN adapter Wi-Fi:', '   Connected network (SSID) . : ' + S.ssid, '   IPv4 Address. . . . . . . : ' + ip, '   Subnet Mask . . . . . . . : 255.255.255.0', '   Default Gateway . . . . . : ' + gw, ''); return }
  const m = low.match(/^ping\s+(\S+)$/);
  if(low === 'ping'){ term.push('Usage: ping <address or website>, for example ping 192.168.1.1'); return }
  if(!m){ term.push(`'${cmd}' is not a command this laptop knows. Type help.`); return }
  useTool('ping');
  const host = m[1], R = n => n + Math.floor(Math.random() * 3);
  let times;
  if(host === '127.0.0.1' || host === 'localhost') times = [0, 0, 0, 0];
  else if(host === gw) times = twin ? [R(140), null, R(310), R(220)] : [R(2), R(2), R(3), R(2)];
  else if(/^(192\.168\.|10\.)/.test(host)) times = [null, null, null, null];
  else if(/\./.test(host)) times = twin ? [R(260), R(410), null, R(350)] : [R(16), R(14), R(18), R(15)];
  else { term.push(`Ping request could not find host ${host}. Check the name and try again.`); return }
  term.push('', `Pinging ${host}:`);
  times.forEach(t => term.push(t == null ? 'Request timed out.' : `Reply from ${host}: time${t < 1 ? '<1' : '='}${t < 1 ? '' : t}ms`));
  const got = times.filter(t => t != null).length;
  term.push(`Packets: Sent = 4, Received = ${got}, Lost = ${4 - got} (${(4 - got) * 25}% loss)`, '');
}

return {
  apps: APPS, fixed, cmd,
  want: {startup: ['taskmgr'], malware: ['taskmgr', 'security'], storage: ['storage'], wifi: ['ping']}[C.problem],
  help: 'Commands: ipconfig · ping <address or website> (for example: ping 192.168.1.1 or ping cyberteaches.com) · cls',
  toolNames: {taskmgr: 'Task Manager', storage: 'Storage', ping: 'ping', ipconfig: 'ipconfig', wifi: 'Wi-Fi list', security: 'Security'},
  restartLabel: 'Restart', restartMsg: 'The laptop restarted.',
  onRestart(){ S.ended.clear(); S.malwareRunning = true; S.cleanBoot = C.problem === 'startup' && enabledStartup() <= 2 },
  verifyHint(){
    return C.problem === 'startup' && S.startup.filter(a => !a.locked && a.on).length <= 2 ? 'Almost: startup changes take effect after a restart.'
      : (C.problem === 'startup' && S.ended.size) || (C.problem === 'malware' && !S.malwareRunning) ? 'The readings may look better right now, but try a restart: does the problem come back? Ending a task treats the symptom. Fix the root cause.' : '';
  }
};
};
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
