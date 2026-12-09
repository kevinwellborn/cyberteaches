// AP Networking Classroom Edition · browser labs (lab.html?unit=1). A pretend laptop with Task Manager, Storage, Terminal
// (ping, ipconfig), Wi-Fi and Security apps. Every reading is worked out from the case's root cause and what the student
// has done so far. The student works a help desk ticket: ask, investigate, theory, fix, verify, document. Scored out of 100
// per case; the lab score is the average of the cases. Saved with the course progress as reviews.lab1 =
// {best, done, cases: {A: {best, stars, at}}, at} (localStorage cyberteaches:apnetworking + Cloud.saveApn), so the
// Teacher Dashboard shows it. Lab data: labs/unitN.js (APN.SIM_LABS[N]).
(function(){
'use strict';
const Cloud = window.Cloud, APN = window.APN;
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const U = +(new URLSearchParams(location.search).get('unit') || 1);
const LAB = (APN.SIM_LABS || {})[U];
if(!LAB){ app.innerHTML = '<p>This lab is not ready yet. <a href="./">Back to the course</a></p>'; return }
const KEY = 'cyberteaches:apnetworking', RKEY = 'lab' + U;
document.title = `Unit ${U} Lab: ${LAB.title} | AP Networking Classroom Edition`;

// ---------- progress (shared with the course page) ----------
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)) || {}; d.stars = d.stars || {}; d.learned = d.learned || {}; d.reviews = d.reviews || {}; return d } catch(e){ return {stars: {}, learned: {}, reviews: {}} } };
let data = load();
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
const saveCloud = () => { if(Cloud && Cloud.user && Cloud.saveApn) Cloud.saveApn({stars: data.stars, reviews: data.reviews}).catch(e => console.error('Could not save the lab', e)) };
const labRec = () => data.reviews[RKEY] || {best: 0, done: 0, cases: {}};
function record(id, score){
  data = load();
  const r = labRec(), prev = (r.cases || {})[id];
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : 1;
  r.cases = r.cases || {};
  if(!prev || prev.best < score) r.cases[id] = {best: score, stars, at: Date.now()};
  r.done = Object.keys(r.cases).length;
  r.best = Math.round(LAB.cases.reduce((t, c) => t + ((r.cases[c.id] || {}).best || 0), 0) / LAB.cases.length);
  r.at = Date.now(); r.tries = (r.tries || 0) + 1;
  data.reviews[RKEY] = r; saveLocal(); saveCloud();
  return {stars, newBest: !prev || prev.best < score};
}

// ---------- one case: the simulated laptop ----------
let C = null, S = null, openApp = null, term = [];
const STARTUP = { startup: [['Security service', 0, true], ['Cloud sync', 380], ['Game launcher (Blaze)', 610], ['Game launcher (Orbit)', 540], ['Chat app', 420], ['Music app', 350], ['Photo editor', 1250], ['Video call app', 460], ['Printer helper', 120]],
  other: [['Security service', 0, true], ['Cloud sync', 380]] };
function newCase(c){
  C = c; openApp = null; term = ['CyberTeaches Laptop Terminal. Type help to see the commands.'];
  const list = (c.problem === 'startup' ? STARTUP.startup : STARTUP.other).map(([name, mb, locked]) => ({name, mb, locked: !!locked, on: true}));
  S = { startup: list, ended: new Set(), cleanBoot: false, malware: c.problem === 'malware', malwareRunning: true, removed: false, scanned: false,
    deleted: new Set(), trash: new Set(), ssid: c.problem === 'wifi' ? 'Free_Fast_WiFi' : 'Rivera-Home-5G',
    asked: new Set(), tools: new Set(), toolsBefore: 0, tries: 0, theoryOk: false, fixedAt: 0, verified: false, harm: [], submitted: null, msg: '' };
}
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
function noteFix(){
  if(fixed()){ if(!S.fixedAt) S.fixedAt = Date.now() } else { S.fixedAt = 0; S.verified = false }
}
function useTool(t){
  S.tools.add(t);
  noteFix();
  const want = {startup: ['taskmgr'], malware: ['taskmgr', 'security'], storage: ['storage'], wifi: ['ping']}[C.problem];
  if(S.fixedAt && want.includes(t)) S.verified = true;
}
function restart(reason){
  S.ended.clear(); S.malwareRunning = true;
  S.cleanBoot = C.problem === 'startup' && enabledStartup() <= 2;
  if(C.problem !== 'startup') S.cleanBoot = false;
  S.msg = reason || 'The laptop restarted.'; openApp = null; noteFix();
}

// ---------- apps ----------
const bar = (v, warn) => `<div class="meter${v >= warn ? ' hot' : ''}"><i style="width:${v}%"></i></div>`;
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
  terminal: { icon: '⌨️', name: 'Terminal', draw(){
    return `<div class="termbox" id="termOut">${term.map(l => esc(l)).join('\n')}</div><form id="termForm" class="termin"><span>C:\\&gt;</span><input id="termIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command" placeholder="type a command, like help"></form>` },
    after(){ const f = $('#termForm'), i = $('#termIn'), o = $('#termOut'); o.scrollTop = o.scrollHeight; i.focus();
      f.onsubmit = e => { e.preventDefault(); runCmd(i.value); i.value = ''; draw(); } } },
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
function runCmd(raw){
  const cmd = String(raw).trim(), low = cmd.toLowerCase(); term.push('C:\\> ' + cmd);
  if(!cmd) return;
  const twin = !goodNet();
  const gw = twin ? '10.0.0.1' : '192.168.1.1', ip = twin ? '10.0.0.23' : '192.168.1.37';
  if(low === 'help'){ term.push('Commands: ipconfig · ping <address or website> (for example: ping 192.168.1.1 or ping cyberteaches.com) · cls'); return }
  if(low === 'cls' || low === 'clear'){ term = []; return }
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

// ---------- scoring ----------
function score(doc){
  const parts = [];
  const inv = (S.asked.size >= 2 ? 10 : S.asked.size ? 5 : 0) + (S.toolsBefore >= 2 ? 10 : S.toolsBefore ? 5 : 0);
  parts.push(['Investigate: asked questions and collected evidence before the theory', inv, 20]);
  parts.push(['Theory: chose the right root cause', S.tries === 1 ? 30 : S.tries === 2 ? 15 : 5, 30]);
  parts.push(['Fix: fixed the root cause without causing harm', Math.max(0, (fixed() ? 25 : 0) - 8 * S.harm.length), 25]);
  parts.push(['Verify: checked the fix with a tool', S.verified ? 10 : 0, 10]);
  const d = ['symptom', 'evidence', 'fix', 'result'].filter(k => (doc[k] || '').trim().length >= 25).length;
  parts.push(['Document: wrote up the ticket', Math.round(d * 3.75), 15]);
  return {parts, total: parts.reduce((t, p) => t + p[1], 0)};
}

// ---------- screens ----------
function renderPick(){
  const r = labRec();
  app.innerHTML = `<div class="lhead"><div><span class="kick">UNIT ${U} · BROWSER LAB</span><h1>${esc(LAB.title)}</h1></div><span class="spacer"></span><a class="btn small" href="./">All lessons</a></div>
    <section class="card"><p>${esc(LAB.intro)}</p><p class="muted small">Each case is scored out of 100: investigate (20), theory (30), fix (25), verify (10), document (15). Your lab score is the average of all ${LAB.cases.length} cases. Your best score on each case is kept.</p>
      <p><b>Lab score: ${r.best || 0}/100</b> · ${r.done || 0} of ${LAB.cases.length} cases done</p></section>
    <div class="casegrid">${LAB.cases.map(c => { const k = (r.cases || {})[c.id];
      return `<a class="casecard${k ? ' done' : ''}" href="#case-${c.id}"><span class="av">${c.avatar}</span><b>Case ${c.id}: ${esc(c.name)}</b><small>${esc(c.report.slice(0, 90))}…</small><span class="cs">${k ? '★'.repeat(k.stars) + '☆'.repeat(3 - k.stars) + ' · best ' + k.best : 'Not started'}</span></a>` }).join('')}</div>
    ${(APN.LABS || {})[U] ? `<p class="muted small">After the browser lab, your teacher may assign the team lab: <a href="${APN.LABS[U].url}" target="_blank" rel="noopener">Lab ${APN.LABS[U].n}: ${esc(APN.LABS[U].title)}</a>.</p>` : ''}`;
}
function step(n, title, body, state){ return `<section class="stepcard ${state}"><h3><span class="sn">${state === 'done' ? '✓' : n}</span>${title}</h3>${state === 'todo' ? '' : body}</section>` }
function draw(){
  const keep = document.activeElement && document.activeElement.id;
  const doc = S.doc || (S.doc = {});
  const a = openApp && APPS[openApp];
  const screen = a ? `<div class="win"><div class="wbar">${a.icon} ${a.name}<span class="spacer"></span><button class="x" data-close="1" aria-label="Close">✕</button></div><div class="wbody">${a.draw()}</div></div>`
    : `<div class="desk"><p>${C.avatar} ${esc(C.name)}</p><p class="muted small">Open an app from the bar below to collect evidence.</p></div>`;
  const theoryDone = S.theoryOk, isFixed = fixed();
  app.innerHTML = `<div class="lhead"><div><span class="kick">UNIT ${U} LAB · CASE ${C.id}</span><h1>${esc(C.name)}</h1></div><span class="spacer"></span><button class="btn small" id="restartCase">Start this case over</button><a class="btn small" href="#">All cases</a></div>
    <div class="labgrid"><div><div class="laptop"><div class="screen">${screen}</div>
      <div class="dock">${Object.entries(APPS).map(([k, x]) => `<button class="dk${openApp === k ? ' on' : ''}" data-app="${k}"><span>${x.icon}</span>${x.name}</button>`).join('')}<button class="dk" data-power="1"><span>🔄</span>Restart</button></div></div>
      ${S.msg ? `<p class="simmsg" role="status">${esc(S.msg)}</p>` : ''}
      <p class="muted small">Evidence you collected: ${S.tools.size ? [...S.tools].map(t => ({taskmgr: 'Task Manager', storage: 'Storage', ping: 'ping', ipconfig: 'ipconfig', wifi: 'Wi-Fi list', security: 'Security'})[t]).join(', ') : 'none yet'}</p></div>
    <div class="ticket">
      ${step(1, 'Read the ticket and ask questions', `<div class="report"><b>${C.avatar} ${esc(C.name.split('\'')[0])} says:</b> "${esc(C.report)}"</div><div class="asks">${C.ask.map((q, i) => S.asked.has(i) ? `<p class="ans"><b>${esc(q[0])}</b><br>"${esc(q[1])}"</p>` : `<button class="btn small" data-ask="${i}">${esc(q[0])}</button>`).join('')}</div>`, 'open')}
      ${step(2, 'Collect evidence and choose a theory', `<p class="muted small">Use at least two tools on the laptop first. Then choose the most likely root cause.</p>${theoryDone ? `<p class="okbox">✅ ${esc(LAB.causes.find(x => x[0] === C.problem)[1])}</p>` : `<select id="theory"><option value="">Choose the root cause…</option>${LAB.causes.map(x => `<option value="${x[0]}">${esc(x[1])}</option>`).join('')}</select> <button class="btn small primary" id="theoryBtn">Check theory</button>${S.theoryMsg ? `<p class="warnbox">${esc(S.theoryMsg)}</p>` : ''}`}`, theoryDone ? 'done' : 'open')}
      ${step(3, 'Fix the root cause', `<p class="muted small">Use the laptop's apps to fix the root cause, not just the symptom. Some fixes need a restart. Avoid deleting or stopping things the owner needs.</p>`, !theoryDone ? 'todo' : 'open')}
      ${step(4, 'Verify', `<p class="muted small">Check your fix with a tool and look at the readings. Then press the button.</p><button class="btn small primary" id="verifyBtn">I checked: it is fixed</button>${S.verifyMsg ? `<p class="${S.verifyOk ? 'okbox' : 'warnbox'}">${esc(S.verifyMsg)}</p>` : ''}`, !theoryDone ? 'todo' : S.verifyOk ? 'done' : 'open')}
      ${step(5, 'Document the ticket', `<p class="muted small">Write at least one full sentence in each box. Use the readings as evidence.</p>
        ${[['symptom', 'Symptom: what the user noticed', 'The symptom was ___.'], ['evidence', 'Evidence: the readings that showed the root cause', 'The evidence was ___ because it showed ___.'], ['fix', 'Fix: the exact steps you took', 'I fixed it by ___, then ___.'], ['result', 'Verification: how you know it works now', 'After the fix, ___ showed ___.']].map(([k, l, ph]) => `<label class="docf">${l}<textarea id="doc_${k}" rows="2" placeholder="${esc(ph)}">${esc(doc[k] || '')}</textarea></label>`).join('')}
        <button class="btn primary" id="submitBtn">Submit ticket</button>${S.submitMsg ? `<p class="warnbox">${esc(S.submitMsg)}</p>` : ''}`, !S.verifyOk ? 'todo' : 'open')}
      ${S.submitted ? `<section class="stepcard result"><h3>Ticket scored: ${S.submitted.total}/100 ${'★'.repeat(S.submitted.stars)}${'☆'.repeat(3 - S.submitted.stars)}</h3><table class="simt"><tbody>${S.submitted.parts.map(p => `<tr><td>${esc(p[0])}</td><td><b>${p[1]}</b>/${p[2]}</td></tr>`).join('')}</tbody></table>${S.harm.length ? `<p class="warnbox">Points lost for: ${esc(S.harm.join('; '))}.</p>` : ''}<p><a class="btn primary" href="#">Back to all cases</a> <button class="btn" id="againBtn">Try this case again</button></p></section>` : ''}
    </div></div>`;
  bind();
  if(a && a.after) a.after();
  if(keep && keep.startsWith('doc_')){ const el = $('#' + keep); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length) } }
}
function bind(){
  app.querySelectorAll('[data-app]').forEach(b => b.onclick = () => { openApp = b.dataset.app; S.msg = ''; draw() });
  const p = app.querySelector('[data-power]'); if(p) p.onclick = () => { restart(); draw() };
  const x = app.querySelector('[data-close]'); if(x) x.onclick = () => { openApp = null; draw() };
  const w = app.querySelector('.wbody'); if(w && openApp && APPS[openApp].act) w.onclick = e => { if(APPS[openApp].act(e)) draw() };
  app.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => { S.asked.add(+b.dataset.ask); draw() });
  const tb = $('#theoryBtn'); if(tb) tb.onclick = () => {
    const v = $('#theory').value; if(!v){ S.theoryMsg = 'Choose a theory first.'; return draw() }
    if(S.tools.size < 1){ S.theoryMsg = 'Collect evidence first: open at least one tool on the laptop.'; return draw() }
    S.tries++; if(!S.tries || S.tries === 1) S.toolsBefore = S.tools.size;
    if(v === C.problem){ S.theoryOk = true; S.theoryMsg = ''; S.msg = 'Theory confirmed by the evidence. Now fix the root cause.' }
    else S.theoryMsg = ({hardware: 'Not yet. Replacing the laptop is expensive. Is there evidence that a part is broken, or is something using up a resource?', isp: 'Not yet. Would a problem with the internet provider make programs slow even with Wi-Fi off? Does it affect the whole family?'})[v] || 'The evidence does not support that theory. Look again at the readings and the answers to your questions.';
    draw() };
  const vb = $('#verifyBtn'); if(vb) vb.onclick = () => {
    noteFix();
    if(!fixed()){ S.verifyOk = false;
      S.verifyMsg = C.problem === 'startup' && S.startup.filter(a => !a.locked && a.on).length <= 2 ? 'Almost: startup changes take effect after a restart.'
        : (C.problem === 'startup' && S.ended.size) || (C.problem === 'malware' && !S.malwareRunning) ? 'The readings may look better right now, but try a restart: does the problem come back? Ending a task treats the symptom. Fix the root cause.'
        : 'Not yet. The readings still show the problem. Did you fix the root cause, or only the symptom?' }
    else if(!S.verified){ S.verifyOk = false; S.verifyMsg = 'It might be fixed, but you have not checked. Open the tool that showed the problem and look at the reading again.' }
    else { S.verifyOk = true; S.verifyMsg = 'Verified: the readings are back to normal.' }
    draw() };
  app.querySelectorAll('textarea[id^="doc_"]').forEach(t => t.oninput = () => { S.doc[t.id.slice(4)] = t.value });
  const sb = $('#submitBtn'); if(sb) sb.onclick = () => {
    const doc = S.doc || {}, short = ['symptom', 'evidence', 'fix', 'result'].filter(k => (doc[k] || '').trim().length < 25);
    if(short.length >= 3){ S.submitMsg = 'Write at least one full sentence in each box before you submit.'; return draw() }
    const sc = score(doc), rec = record(C.id, sc.total);
    S.submitted = {...sc, stars: rec.stars}; S.submitMsg = ''; draw();
    app.querySelector('.result').scrollIntoView({behavior: 'smooth', block: 'center'}) };
  const rc = $('#restartCase'); if(rc) rc.onclick = () => { newCase(C); draw() };
  const ag = $('#againBtn'); if(ag) ag.onclick = () => { newCase(C); draw(); scrollTo(0, 0) };
}
function route(){
  const m = location.hash.match(/^#case-([A-Z])$/);
  const c = m && LAB.cases.find(x => x.id === m[1]);
  if(!c){ C = null; return renderPick() }
  if(!C || C.id !== c.id) newCase(c);
  draw(); scrollTo(0, 0);
}
addEventListener('hashchange', route);
// Sign-in: merge the account's saved lab result into this browser, and send this browser's result to the account.
if(Cloud && Cloud.onChange) Cloud.onChange(c => {
  const who = $('#who'); if(who){ who.innerHTML = c.user ? `<span>👤 ${esc(c.user.displayName || 'Signed in')}</span>` : c.ready ? '<a class="btn small" href="../?next=apnetworking">Sign in to save</a>' : '' }
  if(!c.user || !c.profile) return;
  data = load();
  const apn = c.profile.apn || {}, mine = data.reviews[RKEY], theirs = (apn.reviews || {})[RKEY];
  Object.entries(apn.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s) data.stars[k] = s });
  if(theirs && (!mine || (mine.best || 0) < (theirs.best || 0))) data.reviews[RKEY] = theirs;
  saveLocal();
  if(mine && (!theirs || (theirs.best || 0) < (mine.best || 0))) saveCloud();
  if(!C) renderPick();
});
route();
})();
