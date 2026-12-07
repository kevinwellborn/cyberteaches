/* Hands-On Labs engine: draws a lab page from window.HOL_LABS[window.HOL_ID] (see data.js).
   Two simulators: 'router' (a plain unbranded home router admin page) and 'cafe' (a laptop on public WiFi).
   Everything runs in the browser. Nothing is sent anywhere; progress is kept in localStorage only. */
(function () {
  const ID = window.HOL_ID, LAB = window.HOL_LABS[ID], LESSONS = window.HOL_LESSONS;
  const root = document.getElementById('lab-root');
  if (!LAB || !root) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const KEY = 'ct-hol-' + ID + '-v1', QKEY = 'ct-hol-' + ID + '-q-v1';
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: still works, just not saved */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const lessonUrl = id => '../../lessons/' + LESSONS[id][0] + '/';
  const lessonLink = id => `<a href="${lessonUrl(id)}">Lesson ${id}: ${esc(LESSONS[id][1])}</a>`;
  const unit = window.HOL_UNITS.find(u => u.n === LAB.unit);
  const labName = l => 'Lab ' + l.num + (l.part ? ', Part ' + l.part : '');

  const CAFE_START = {
    joined: null, remembered: [], safeJoined: false, onBad: false, portalOk: {}, profile: 'Private', autoJoin: true, autoOpen: true,
    vpn: false, killSwitch: false, vpnBeforeBrowse: false, sites: { grades: null, bank: null }, left: false,
    usedHotspot: false, refusedProfile: false, mistakes: []
  };
  const fresh = () => clone(LAB.sim.type === 'cafe' ? CAFE_START : LAB.sim.start);
  const startPageOf = () => LAB.sim.startPage || (LAB.sim.pages && LAB.sim.pages[0].id);
  let S = Object.assign(fresh(), store.get(KEY) || {});
  const ui = { page: startPageOf(), msg: null, hints: {}, fwProg: null, pass: {}, confirmReset: false, site: 'grades' };
  const Q = store.get(QKEY) || { mc: null, frq: {}, shown: {} };
  const save = () => store.set(KEY, S);
  const saveQ = () => store.set(QKEY, Q);
  const mistake = m => { if (!S.mistakes) S.mistakes = []; if (!S.mistakes.includes(m)) S.mistakes.push(m); };

  // ---------- page shell ----------
  const live = [];
  window.HOL_UNITS.forEach(u => u.labs.forEach(l => { if (l.slug) live.push(l); }));
  const idx = live.findIndex(l => l.slug === ID), prev = live[idx - 1], next = live[idx + 1];
  document.title = `Hands-On ${labName(LAB)}: ${LAB.title} | AP Cybersecurity | CyberTeaches`;

  root.style.setProperty('--u', `var(--u${LAB.unit})`);
  root.innerHTML = `
    <div class="crumbs"><a href="../../">AP Cybersecurity</a> / <a href="../">Hands-On Labs</a> / Unit ${LAB.unit}</div>
    <div class="lab-head"><span class="badge">LAB ${esc(LAB.num)}${LAB.part ? ' · PART ' + LAB.part : ''}</span>
      <span class="u-band"><i>${LAB.unit}</i>Unit ${LAB.unit}: ${esc(unit.title)}</span></div>
    <h1 class="lab-title">${esc(LAB.title)}</h1>
    <p class="lede">${esc(LAB.lede)}</p>
    <p class="muted" style="margin:6px 0 0;font-size:15px">AP Cybersecurity learning objectives ${esc(LAB.los)} · Goes with ${LAB.lessons.map(lessonLink).join(' and ')}</p>
    ${unit.safety ? `<div class="note safe" style="margin-top:14px"><b>Safety and ethics.</b> Only test networks and devices you own or have written permission to test. Everything in this lab happens on pretend equipment in your browser.</div>` : ''}

    <div class="sec two">
      <div class="card break"><span class="label">Break it first</span><h2>What goes wrong</h2><p style="margin:0">${esc(LAB.breakIt)}</p></div>
      <div class="card"><span class="label">How this lab works</span><ol class="steps">${LAB.howTo.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
    </div>

    <div class="sec">
      ${LAB.video && LAB.videoAt && Date.now() < Date.parse(LAB.videoAt) ? `<div class="card video-soon"><div><span class="label">The video</span><p style="margin:2px 0 0">The Hands-On Lab video for this page goes live ${esc(new Date(LAB.videoAt).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))} on <a href="https://youtu.be/${esc(LAB.video)}" target="_blank" rel="noopener">YouTube</a>${window.HOL_PLAYLIST ? ` (<a href="https://www.youtube.com/playlist?list=${esc(window.HOL_PLAYLIST)}" target="_blank" rel="noopener">Hands-On Labs playlist</a>)` : ''}. You can do the practice lab now.</p></div></div>`
        : LAB.video ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(LAB.video)}" title="${esc(LAB.title)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><p style="margin:8px 0 0;font-size:14px"><a href="https://youtu.be/${esc(LAB.video)}" target="_blank" rel="noopener">Watch on YouTube</a>${window.HOL_PLAYLIST ? ` · <a href="https://www.youtube.com/playlist?list=${esc(window.HOL_PLAYLIST)}" target="_blank" rel="noopener">All Hands-On Lab videos</a>` : ''}</p>`
        : `<div class="card video-soon"><div><span class="label">The video</span><p style="margin:2px 0 0">The Hands-On Lab video for this page is coming soon on <a href="https://www.youtube.com/@cyberteaches" target="_blank" rel="noopener">YouTube @cyberteaches</a>. You can do the practice lab now.</p></div></div>`}
    </div>

    <div class="sec"><h2>Practice lab</h2>
      <div class="two">
        <div id="sim"></div>
        <aside class="score card" id="score" aria-live="polite"></aside>
      </div>
    </div>

    <div class="sec"><h2>Exam-style questions</h2>
      <p class="muted" style="margin-top:-4px">The same two questions as the end of the video: one review question and one open-ended (free-response) question.</p>
      <div id="questions"></div>
    </div>

    <div class="sec card">
      <span class="label">For teachers</span>
      <h2 style="font-size:22px;margin:4px 0 8px">One-page lab worksheet</h2>
      <p style="margin:0 0 12px">Goal, steps, a blank diagram to label and both questions, ready to print. The answer key has the labels and model answers.</p>
      <a class="btn primary" href="../worksheet/?lab=${ID}">Open the worksheet</a>
      <a class="btn" href="../worksheet/?lab=${ID}&key=1">Answer key</a>
    </div>

    <nav class="pager" aria-label="Labs">
      ${prev ? `<a class="btn" href="../${prev.slug}/">← ${esc(labName(prev))}: ${esc(prev.title)}</a>` : '<a class="btn" href="../">← All Hands-On Labs</a>'}
      ${next ? `<a class="btn" href="../${next.slug}/">${esc(labName(next))}: ${esc(next.title)} →</a>` : '<a class="btn" href="../">All Hands-On Labs →</a>'}
    </nav>`;

  const simEl = document.getElementById('sim'), scoreEl = document.getElementById('score'), qEl = document.getElementById('questions');

  function update() { ({ cafe: renderCafe, panel: renderPanel, router: renderRouter })[LAB.sim.type](); renderScore(); save(); }

  // ---------- score panel ----------
  function renderScore() {
    const done = LAB.fixes.filter(f => safeCheck(f, S)).length, n = LAB.fixes.length;
    const all = done === n;
    const bonusDone = LAB.bonus.filter(f => safeCheck(f, S)).length;
    const doneIds = LAB.fixes.filter(f => safeCheck(f, S)).map(f => f.id);
    const best = store.get('ct-hol-done') || {};
    if (all && !best[ID]) { best[ID] = true; store.set('ct-hol-done', best); }
    scoreEl.innerHTML = `
      <div><span class="label">Security check</span>
        <h3 style="font-size:24px;margin:2px 0 8px">${done} of ${n} fixed</h3>
        <div class="meter-bar"><i style="width:${Math.round(done / n * 100)}%"></i></div></div>
      ${all ? `<p style="margin:0" class="done-mark">All fixed. Now try the Challenge and the exam questions below.</p>` : ''}
      <ul class="fixes">${LAB.fixes.map(f => {
        const ok = doneIds.includes(f.id);
        if (ok) return `<li class="fix ok"><div class="t"><span class="mk">✓</span><span>${esc(f.label)}</span></div><div class="why">${esc(f.why)} ${lessonLink(f.lesson)}</div></li>`;
        return `<li class="fix"><div class="t"><span class="mk"></span><span>${ui.hints[f.id] ? esc(f.label) : 'Something is still unsafe'}</span></div>
          <div class="hint">${ui.hints[f.id] ? esc(f.hint) : `<button class="linkish" data-hint="${f.id}">Show a hint</button>`}</div></li>`;
      }).join('')}</ul>
      ${LAB.bonus.length ? '' : '<!--'}<div><span class="label">Challenge · ${bonusDone} of ${LAB.bonus.length}</span>
        <ul class="fixes" style="margin-top:6px">${LAB.bonus.map(f => {
          const ok = safeCheck(f, S);
          return `<li class="fix${ok ? ' ok' : ''}"><div class="t"><span class="mk">${ok ? '✓' : ''}</span><span>${esc(f.label)}</span></div>${ok ? `<div class="why">${esc(f.why)} ${lessonLink(f.lesson)}</div>` : ''}</li>`;
        }).join('')}</ul></div>${LAB.bonus.length ? '' : '-->'}
      ${S.mistakes && S.mistakes.length ? `<div><span class="label" style="color:var(--bad)">Risky moves</span><ul style="margin:4px 0 0;padding-left:18px">${S.mistakes.map(m => `<li class="oops">${esc(m)}</li>`).join('')}</ul></div>` : ''}
      <div>${ui.confirmReset ? `<span style="font-size:14px">Start over from the beginning?</span> <button class="btn small" data-reset="yes">Yes, start over</button> <button class="btn small" data-reset="no">Cancel</button>`
        : `<button class="btn small" data-reset="ask">Start over</button>`}</div>`;
  }
  function safeCheck(f, s) { try { return !!f.check(s); } catch (e) { return false; } }
  scoreEl.addEventListener('click', e => {
    const h = e.target.closest('[data-hint]');
    if (h) { ui.hints[h.dataset.hint] = true; renderScore(); return; }
    const r = e.target.closest('[data-reset]');
    if (!r) return;
    if (r.dataset.reset === 'ask') ui.confirmReset = true;
    else if (r.dataset.reset === 'no') ui.confirmReset = false;
    else { S = fresh(); ui.confirmReset = false; ui.page = startPageOf(); ui.msg = null; ui.hints = {}; ui.site = 'grades'; termLines = []; }
    update();
  });

  // ---------- router simulator ----------
  const P2 = LAB.part === 2;
  const MODES = [['None', 'None (open network)'], ['WEP', 'WEP'], ['WPA-TKIP', 'WPA-Personal (TKIP)'], ['WPA2-AES', 'WPA2-Personal (AES)'], ['WPA2-WPA3', 'WPA2/WPA3-Personal'], ['WPA3', 'WPA3-Personal']];
  const MENU = [['status', 'Status'], ['wireless', 'Wireless'], ['guest', 'Guest Network'], ['devices', 'Connected Devices'], ['security', 'Security'], ['wps', 'WPS'], ['nat', 'NAT Forwarding'], ['remote', 'Remote Management'], ['wadv', 'Wireless Advanced'], ['firmware', 'Firmware'], ['admin', 'Administration'], ['log', 'System Log']];
  const DEVICES = [
    { name: 'Laptop (this computer)', ip: '192.168.0.101', mac: '3C:22:FB:10:4A:01', since: 'Today 4:02 PM', band: 'Wired' },
    { name: 'Phone', ip: '192.168.0.102', mac: 'F0:99:B6:5E:21:7C', since: 'Today 7:45 AM', band: '5 GHz' },
    { name: 'Smart-TV', ip: '192.168.0.110', mac: '78:BD:BC:02:9A:44', since: 'Yesterday 6:30 PM', band: '2.4 GHz' },
    { name: 'Smart-Plug-2', ip: '192.168.0.117', mac: '50:02:91:C8:33:0F', since: 'Nov 27, 9:12 AM', band: '2.4 GHz' }
  ];
  const INTRUDER = { name: 'Galaxy-A14', ip: '192.168.0.143', mac: 'A4:C3:9F:21:7B:E0', since: 'Today 2:13 AM', band: '2.4 GHz', flag: true };
  const devices = () => P2 ? DEVICES.concat([INTRUDER]) : DEVICES.slice(0, 2);
  const strength = p => { let n = 0; if (p.length >= 8) n++; if (p.length >= 12) n++; if (p.length >= 16) n++; if (/[A-Z]/.test(p) && /[a-z]/.test(p)) n++; if (/\d/.test(p)) n++; if (/[^A-Za-z0-9]/.test(p)) n++; if (/^(admin|password|12345678|qwerty)/i.test(p)) n = 0; return Math.min(n, 5); };
  const sBar = p => { const n = strength(p), c = ['#C8402F', '#C8402F', '#D97E16', '#D9A514', '#2E9363', '#2E9363'][n]; return `<div class="strength"><i style="width:${n * 20}%;background:${c}"></i></div><small style="color:#65717E">${['Very weak', 'Weak', 'Fair', 'OK', 'Strong', 'Very strong'][n]}${p.length < 12 ? ' · use 12 or more characters' : ''}</small>`; };
  const okAddr = a => /^(https?:\/\/)?192\.168\.0\.1\/?$/i.test(a.trim());
  const sw = (name, on, text) => `<label class="switch"><input type="checkbox" name="${name}"${on ? ' checked' : ''}> ${esc(text)}</label>`;
  const row = (label, ctrl) => `<div class="r-row"><span>${esc(label)}</span><span>${ctrl}</span></div>`;
  const msgHtml = page => ui.msg && ui.msg.page === page ? `<span class="r-msg ${ui.msg.ok ? 'ok' : 'err'}">${esc(ui.msg.text)}</span>` : '';
  const saveBtn = page => `<div class="r-actions"><button class="r-btn" data-save="${page}">Save</button>${msgHtml(page)}</div>`;
  let termLines = [];

  function routerPage(p) {
    switch (p) {
      case 'status': {
        const weak = SAFE => SAFE ? 'OK' : 'Check';
        return `<h3>Status</h3><p class="desc">An overview of your router.</p>
          <div class="stat-grid">
            <div class="stat"><b>Internet</b>Connected · WAN IP 203.0.113.24</div>
            <div class="stat"><b>Router address (LAN)</b>192.168.0.1</div>
            <div class="stat"><b>Firmware</b>${esc(S.fw.ver)}</div>
            <div class="stat"><b>2.4 GHz WiFi</b>${esc(S.w24.ssid)} · ${esc(modeName(S.w24.mode))}</div>
            <div class="stat"><b>5 GHz WiFi</b>${esc(S.w5.ssid)} · ${esc(modeName(S.w5.mode))}</div>
            <div class="stat"><b>Guest network</b>${S.guest.on ? 'On' : 'Off'}</div>
            <div class="stat"><b>Connected devices</b>${devices().length}</div>
            <div class="stat"><b>Firewall</b>${S.spi ? 'On' : 'Off'}</div>
          </div>
          <p class="desc" style="margin-top:14px">Lights on the front: Power on · Internet steady white · 2.4 GHz and 5 GHz on.</p>`;
      }
      case 'wireless': {
        const band = (k, label) => { const w = S[k]; return `<div class="r-group"><h4>${label}</h4>
          ${row('Network name (SSID)', `<input type="text" name="${k}-ssid" value="${esc(w.ssid)}" maxlength="32" autocomplete="off">`)}
          ${row('Security', `<select name="${k}-mode">${MODES.map(([v, t]) => `<option value="${v}"${w.mode === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`)}
          ${row('WiFi password', `<input type="text" name="${k}-pass" value="${esc(w.pass)}" maxlength="63" autocomplete="off" data-meter="${k}">${`<div data-meter-out="${k}">${sBar(w.pass)}</div>`}`)}</div>`; };
        return `<h3>Wireless</h3><p class="desc">The network name, security mode and password for each WiFi band. Devices must reconnect after you change them.</p>
          ${band('w24', '2.4 GHz')}${band('w5', '5 GHz')}${saveBtn('wireless')}`;
      }
      case 'guest':
        return `<h3>Guest Network</h3><p class="desc">A separate WiFi network for visitors and smart devices.</p><div class="r-group">
          ${row('Guest network', sw('g-on', S.guest.on, 'Enable'))}
          ${row('Network name', `<input type="text" name="g-ssid" value="${esc(S.guest.ssid)}" maxlength="32" autocomplete="off">`)}
          ${row('Security', `<select name="g-mode"><option>WPA3-Personal</option><option>WPA2/WPA3-Personal</option></select>`)}
          ${row('Password', `<input type="text" name="g-pass" value="${esc(S.guest.pass)}" maxlength="63" autocomplete="off" placeholder="At least 8 characters">`)}
          ${row('Access', sw('g-local', S.guest.local, 'Allow guests to see each other and access my local network'))}</div>${saveBtn('guest')}`;
      case 'devices': {
        const list = devices();
        return `<h3>Connected Devices</h3><p class="desc">Every device the router has given an address to. Block anything you do not recognize.</p>
          <div style="overflow-x:auto"><table class="r-table"><thead><tr><th>Name</th><th>IP address</th><th>MAC address</th><th>Connected since</th><th>Band</th><th></th></tr></thead><tbody>
          ${list.map(d => { const b = S.blocked.includes(d.mac); return `<tr class="${d.flag && !b ? 'flag' : ''}"><td>${esc(d.name)}</td><td>${d.ip}</td><td style="font-family:var(--f-mono);font-size:12.5px">${d.mac}</td><td>${d.since}</td><td>${d.band}</td>
            <td>${d.name.includes('this computer') ? '' : b ? `<span class="blocked">Blocked</span> <button class="r-btn ghost" data-unblock="${d.mac}">Unblock</button>` : `<button class="r-btn danger" data-block="${d.mac}">Block</button>`}</td></tr>`; }).join('')}
          </tbody></table></div>
          ${msgHtml('devices')}
          <div class="r-group" style="margin-top:16px"><h4>DHCP server</h4>
            ${row('DHCP', 'On')}${row('Address pool', '192.168.0.100 to 192.168.0.199')}${row('Lease time', '120 minutes')}${row('Default gateway', '192.168.0.1')}
            <div class="r-row"><span>Pause and predict</span><span>How many devices can this pool hand addresses to?
              <span style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"><input type="text" name="dhcp" value="${esc(S.dhcpGuess)}" style="max-width:120px" inputmode="numeric"><button class="r-btn ghost" data-act="dhcp">Check</button>
              ${S.dhcpGuess !== '' ? (String(S.dhcpGuess).trim() === '100' ? '<span class="r-msg ok">Yes: .100 to .199 is 100 addresses.</span>' : '<span class="r-msg err">Not quite. Count from 100 to 199, including both ends.</span>') : ''}</span></span></div></div>`;
      }
      case 'security':
        return `<h3>Security</h3><p class="desc">The router's built-in firewall and protection settings.</p><div class="r-group">
          ${row('SPI firewall', sw('spi', S.spi, 'Enable'))}
          ${row('DoS protection', sw('dos', S.dos, 'Enable'))}
          ${row('Respond to ping from WAN', sw('pingWan', S.pingWan, 'Answer ping requests from the internet'))}</div>${saveBtn('security')}`;
      case 'wps':
        return `<h3>WPS</h3><p class="desc">WiFi Protected Setup: join the WiFi by pressing the button on the router or typing an 8-digit PIN.</p><div class="r-group">
          ${row('WPS', sw('wps', S.wps, 'Enable'))}${row('Router PIN', '<span style="font-family:var(--f-mono)">4172 5830</span>')}</div>${saveBtn('wps')}`;
      case 'nat':
        return `<h3>NAT Forwarding</h3><p class="desc">Controls which connections from the internet are passed to devices on your network.</p><div class="r-group">
          ${row('UPnP', sw('upnp', S.upnp, 'Let devices open ports on the router automatically'))}
          ${row('Port forwarding rules', 'None')}</div>${saveBtn('nat')}`;
      case 'remote':
        return `<h3>Remote Management</h3><p class="desc">Ways to manage this router other than this web page on your home network.</p><div class="r-group">
          ${row('Remote management', sw('remote', S.remote, 'Allow the admin page from the internet (port 8080, all IP addresses)'))}
          ${row('Telnet', sw('telnet', S.telnet, 'Enable Telnet command line (port 23)'))}
          ${row('SSH', sw('ssh', S.ssh, 'Enable SSH command line (port 22)'))}</div>${saveBtn('remote')}`;
      case 'wadv':
        return `<h3>Wireless Advanced</h3><p class="desc">Signal strength and other radio settings.</p><div class="r-group">
          ${row('Transmit power', `<select name="power">${['High', 'Medium', 'Low'].map(v => `<option${S.power === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`)}
          ${row('Hide network name', sw('hide', S.hide, 'Do not broadcast the SSID'))}
          ${row('Home size', 'Small apartment, router in the living room')}</div>${saveBtn('wadv')}`;
      case 'firmware': {
        const busy = ui.fwProg != null;
        return `<h3>Firmware</h3><p class="desc">Firmware is the software that runs the router.</p><div class="r-group">
          ${row('Current version', esc(S.fw.ver))}
          ${row('Latest version', S.fw.checked ? esc(S.fw.latest) + (S.fw.updated ? ' (installed)' : ' · update available') : 'Not checked yet')}
          ${row('Automatic updates', sw('auto', S.fw.auto, 'Install updates automatically at 3:00 AM'))}</div>
          ${busy ? `<p class="r-msg err">Updating. Do not turn off the router during the update.</p><div class="progress"><i style="width:${ui.fwProg}%"></i></div>` : `
          <div class="r-actions">${!S.fw.checked ? '<button class="r-btn ghost" data-act="fw-check">Check for updates</button>' : ''}
            ${S.fw.checked && !S.fw.updated ? '<button class="r-btn" data-act="fw-update">Update now</button>' : ''}
            <button class="r-btn ghost" data-save="firmware">Save</button>${msgHtml('firmware')}</div>`}`;
      }
      case 'admin':
        return `<h3>Administration</h3><p class="desc">The username and password for this admin page. This is not the WiFi password.</p><div class="r-group">
          ${row('Current password', '<input type="password" name="a-old" autocomplete="off">')}
          ${row('New username', `<input type="text" name="a-user" value="${esc(S.admin.user)}" autocomplete="off">`)}
          ${row('New password', `<input type="password" name="a-new" autocomplete="new-password" data-meter="admin"><div data-meter-out="admin">${sBar('')}</div>`)}
          ${row('Confirm new password', '<input type="password" name="a-new2" autocomplete="new-password">')}</div>${saveBtn('admin')}
          <p class="desc" style="margin-top:10px">This is practice: write your new password down before you save, because the router asks for it again after a restart.</p>`;
      case 'log': {
        const base = [
          ['2026-11-28 18:02:11', 'SYSTEM', 'Router started, firmware ' + (P2 ? '1.1.6' : '1.0.2')],
          ['2026-11-28 18:02:40', 'WAN', 'Internet connected, IP 203.0.113.24'],
          ['2026-11-28 18:30:05', 'DHCP', 'Lease 192.168.0.110 to Smart-TV']
        ];
        const attack = [
          ['2026-11-29 02:11:03', 'WEB', 'admin login FAILED from 192.168.0.143', 1],
          ['2026-11-29 02:11:19', 'WEB', 'admin login FAILED from 192.168.0.143', 1],
          ['2026-11-29 02:11:36', 'WEB', 'admin login FAILED from 192.168.0.143', 1],
          ['2026-11-29 02:14:22', 'DHCP', 'Lease 192.168.0.143 to Galaxy-A14 (A4:C3:9F:21:7B:E0)', 1],
          ['2026-11-29 07:45:10', 'DHCP', 'Lease 192.168.0.102 to Phone'],
          ['2026-11-29 16:02:44', 'WEB', 'admin login OK from 192.168.0.101']
        ];
        const lines = P2 ? base.concat(attack) : base.concat([['2026-11-29 16:02:44', 'WEB', 'admin login OK from 192.168.0.101']]);
        return `<h3>System Log</h3><p class="desc">What the router recorded, oldest first.</p>
          <div class="r-log">${lines.map(l => `<span${l[3] ? ' class="hl"' : ''}>${l[0]}  ${l[1].padEnd(6)}  ${esc(l[2])}</span>`).join('\n')}</div>
          ${P2 ? `<div class="r-group" style="margin-top:14px"><h4>Read the log</h4>
            <div class="r-row"><span>Which IP address tried to guess the admin password?</span><span style="display:flex;gap:8px;flex-wrap:wrap">
              <input type="text" name="logip" value="${esc(S.logIp)}" placeholder="192.168.0.___" style="max-width:200px"><button class="r-btn ghost" data-act="logip">Check</button>
              ${S.logIp ? (S.logIp.trim() === '192.168.0.143' ? '<span class="r-msg ok">Right: three failed admin logins in 33 seconds at 2:11 AM.</span>' : '<span class="r-msg err">Look for the word FAILED.</span>') : ''}</span></div></div>` : ''}`;
      }
    }
    return '';
  }
  const modeName = v => (MODES.find(m => m[0] === v) || [v, v])[1];

  function renderRouter() {
    const url = S.url;
    const atRouter = okAddr(url);
    let page;
    if (!url) page = `<div class="blank"><p style="font-size:18px;margin:0 0 6px">New tab</p><p style="margin:0">Type the router's address in the bar above. It is printed on the sticker.</p></div>`;
    else if (!atRouter) page = `<div class="blank"><p style="font-size:18px;margin:0 0 6px">This site can't be reached</p><p style="margin:0">${esc(url)} did not answer. Check the address on the router's sticker, or find the Default Gateway with ipconfig.</p></div>`;
    else if (!S.loggedIn) page = `<form class="login" data-form="login"><h3>WiFi Router</h3><p style="margin:0;color:#65717E;font-size:14px">Log in to manage your router.</p>
        ${ui.msg && ui.msg.page === 'login' ? `<p class="r-msg ${ui.msg.ok ? 'ok' : 'err'}" style="margin:10px 0 0">${esc(ui.msg.text)}</p>` : ''}
        <label>Username<input name="u" autocomplete="off"></label><label>Password<input name="p" type="password" autocomplete="off"></label>
        <div class="r-actions"><button class="r-btn" type="submit">Log in</button></div>
        <p style="font-size:13px;margin:14px 0 0">${ui.confirmFactory ? `Holding the reset button for 10 seconds puts every setting back to the factory default. <button type="button" class="r-btn danger" data-act="factory">Reset the router</button> <button type="button" class="r-btn ghost" data-act="factory-no">Cancel</button>` : `<a href="#" data-act="forgot">Forgot your password?</a>`}</p></form>`;
    else page = `<div class="r-top"><b>WiFi Router</b><span class="sp"></span><small>Admin: ${esc(S.admin.user)}</small><button data-act="logout">Log out</button></div>
        <div class="r-body"><nav class="r-menu" aria-label="Router menu">${MENU.map(([k, t]) => `<button data-page="${k}" class="${ui.page === k ? 'on' : ''}">${t}</button>`).join('')}</nav>
        <div class="r-main" data-page-body="${ui.page}">${routerPage(ui.page)}</div></div>`;
    simEl.innerHTML = `
      <div class="sticker-wrap">
        <div class="card" style="padding:16px 18px"><span class="label">Your desk</span>
          <p style="margin:4px 0 0">The ISP cable goes into the modem, and an Ethernet cable runs from the modem to the router's <b>WAN</b> port. Your laptop is plugged into a LAN port. The router's Internet light is steady white, so it is online.</p></div>
        <div class="sticker" aria-label="Label on the bottom of the router">
          <div class="s-title">WiFi Router</div>
          <div class="s-row"><span>Web address</span><span>http://192.168.0.1</span></div>
          <div class="s-row"><span>Admin username</span><span>admin</span></div>
          <div class="s-row"><span>Admin password</span><span>admin</span></div>
          <div class="s-row"><span>WiFi name (2.4 GHz)</span><span>HomeNet-4F2A</span></div>
          <div class="s-row"><span>WiFi name (5 GHz)</span><span>HomeNet-4F2A-5G</span></div>
          <div class="s-row"><span>WiFi password</span><span>${window.HOL_STICKER_WIFI}</span></div>
          <div class="s-bar"></div><div class="s-fine">S/N 2241A0F84F2A · Model: Example home router · Input 12V 1.5A</div>
        </div>
      </div>
      <div class="win" role="region" aria-label="Pretend web browser showing the router admin page">
        <form class="chrome" data-form="addr"><span class="dots"><i></i><i></i><i></i></span>
          <span class="addr"><span class="sec-chip">${url ? '⚠ Not secure' : ''}</span><input name="a" value="${esc(url)}" placeholder="Type an address" autocomplete="off" spellcheck="false" aria-label="Address bar"><button type="submit">Go</button></span></form>
        <div class="page">${page}</div>
      </div>
      <details class="term-wrap"${termLines.length ? ' open' : ''}><summary style="cursor:pointer;font-weight:700;margin-top:12px">Command prompt (try ipconfig, ip route, ping 192.168.0.1)</summary>
        <div class="term"><div class="out" id="tout">${termLines.map(esc).join('\n')}</div>
          <form data-form="term"><label for="tin">&gt;</label><input id="tin" name="c" autocomplete="off" spellcheck="false" aria-label="Command"></form></div></details>`;
    const out = document.getElementById('tout'); if (out) out.scrollTop = out.scrollHeight;
  }

  function runCmd(c) {
    const cmd = c.trim(), low = cmd.toLowerCase();
    termLines.push('> ' + cmd);
    const lan = '192.168.0.101';
    if (!cmd) return;
    if (LAB.sim.type === 'panel') {
      S.usedCmd = true;
      if (low === 'clear' || low === 'cls') { termLines = []; return; }
      const r = LAB.sim.cmds(cmd, S);
      termLines.push(...(r || ["'" + cmd.split(/\s+/)[0] + "' is not a command here. Type help."]));
      return;
    }
    if (low === 'help') termLines.push('Commands: ipconfig, ipconfig /all, ip route, ip a, ping <address>, nslookup <name>, clear');
    else if (low === 'ipconfig' || low === 'ipconfig /all') {
      S.usedCmd = true;
      termLines.push('Ethernet adapter Ethernet:', '   IPv4 Address. . . . . . . . . . . : ' + lan, '   Subnet Mask . . . . . . . . . . . : 255.255.255.0', '   Default Gateway . . . . . . . . . : 192.168.0.1');
      if (low.endsWith('/all')) termLines.push('   Physical Address. . . . . . . . . : 3C-22-FB-10-4A-01', '   DHCP Server . . . . . . . . . . . : 192.168.0.1', '   DNS Servers . . . . . . . . . . . : 192.168.0.1');
      termLines.push('The Default Gateway is your router.');
    } else if (low === 'ip route' || low === 'ip r') { S.usedCmd = true; termLines.push('default via 192.168.0.1 dev eth0 proto dhcp', '192.168.0.0/24 dev eth0 proto kernel scope link src ' + lan, '"default via" is your router.'); }
    else if (low === 'ip a' || low === 'ip addr') termLines.push('2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500', '    link/ether 3c:22:fb:10:4a:01', '    inet ' + lan + '/24 brd 192.168.0.255 scope global eth0');
    else if (/^ping\s+/.test(low)) {
      const t = low.replace(/^ping\s+/, '').replace(/^-c\s*\d+\s*/, '');
      if (t === '192.168.0.1') termLines.push('Reply from 192.168.0.1: bytes=32 time=1ms TTL=64', 'Reply from 192.168.0.1: bytes=32 time=1ms TTL=64', 'Reply from 192.168.0.1: bytes=32 time=1ms TTL=64', 'Packets: Sent = 3, Received = 3, Lost = 0');
      else if (/^192\.168\.0\.\d+$/.test(t)) termLines.push('Request timed out.', 'Request timed out.', 'Packets: Sent = 2, Received = 0, Lost = 2');
      else termLines.push('Reply from ' + (/^[\d.]+$/.test(t) ? t : '93.184.215.14') + ': time=18ms', 'Reply from ' + (/^[\d.]+$/.test(t) ? t : '93.184.215.14') + ': time=17ms', 'Packets: Sent = 2, Received = 2, Lost = 0');
    } else if (/^nslookup\s+/.test(low)) termLines.push('Server:  192.168.0.1', 'Name:    ' + cmd.split(/\s+/)[1], 'Address: 185.199.108.153');
    else if (low === 'clear' || low === 'cls') termLines = [];
    else termLines.push("'" + cmd.split(/\s+/)[0] + "' is not a command here. Type help.");
  }

  function readForm(page) {
    const body = simEl.querySelector('[data-page-body]');
    const v = n => { const el = body.querySelector(`[name="${n}"]`); return el ? (el.type === 'checkbox' ? el.checked : el.value) : undefined; };
    let text = 'Saved.', ok = true;
    if (page === 'wireless') {
      const before = S.w24.pass + '|' + S.w5.pass;
      ['w24', 'w5'].forEach(k => { S[k].ssid = v(k + '-ssid').trim(); S[k].mode = v(k + '-mode'); S[k].pass = v(k + '-pass'); });
      if (!S.w24.ssid || !S.w5.ssid) { ok = false; text = 'Each band needs a network name.'; }
      else if (S.w24.mode === 'None' || S.w5.mode === 'None') text = 'Saved. Warning: an open network has no encryption at all.';
      else if ([S.w24, S.w5].some(w => w.pass.length < 8)) { ok = false; text = 'WiFi passwords need at least 8 characters.'; }
      else text = 'Saved. Reconnect your devices with the new name and password.';
      if (S.blocked.length && before !== S.w24.pass + '|' + S.w5.pass) S.wifiChangedAfterBlock = true;
    } else if (page === 'guest') {
      S.guest.on = v('g-on'); S.guest.ssid = v('g-ssid').trim() || 'Router-Guest'; S.guest.pass = v('g-pass'); S.guest.local = v('g-local');
      if (S.guest.on && S.guest.pass.length < 8) { ok = false; text = 'Saved, but the guest network needs a password of at least 8 characters.'; }
      else if (S.guest.on && S.guest.local) text = 'Saved. Warning: guests can still reach your local network.';
    } else if (page === 'security') { S.spi = v('spi'); S.dos = v('dos'); S.pingWan = v('pingWan'); }
    else if (page === 'wps') S.wps = v('wps');
    else if (page === 'nat') S.upnp = v('upnp');
    else if (page === 'remote') { S.remote = v('remote'); S.telnet = v('telnet'); S.ssh = v('ssh'); }
    else if (page === 'wadv') {
      S.power = v('power'); S.hide = v('hide');
      if (S.hide) { S.sawHideNote = true; text = 'Saved. Remember: hiding the name only makes the WiFi harder to spot. Attackers can still find it, so it is an extra layer, not protection.'; }
    } else if (page === 'firmware') S.fw.auto = v('auto');
    else if (page === 'admin') {
      const old = v('a-old'), nu = v('a-user').trim(), np = v('a-new'), np2 = v('a-new2');
      if (old !== S.admin.pass) { ok = false; text = 'The current password is not right.'; }
      else if (!nu) { ok = false; text = 'The username cannot be empty.'; }
      else if (np !== np2) { ok = false; text = 'The new passwords do not match.'; }
      else if (!np && nu === S.admin.user) { ok = false; text = 'Type a new password.'; }
      else {
        S.admin.user = nu; if (np) S.admin.pass = np;
        text = np && np.length < 12 ? 'Saved, but that password is short. Use 12 or more characters.' : np && (np === S.w24.pass || np === S.w5.pass) ? 'Saved, but it is the same as the WiFi password. Make them different.' : 'Saved. Use the new login next time.';
      }
    }
    ui.msg = { page, text, ok };
  }

  simEl.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.dataset.form;
    if (f === 'addr') { S.url = e.target.a.value.trim().replace(/\/$/, ''); ui.msg = null; }
    else if (f === 'login') {
      if (e.target.u.value.trim() === S.admin.user && e.target.p.value === S.admin.pass) { S.loggedIn = true; ui.msg = null; ui.page = 'status'; }
      else ui.msg = { page: 'login', text: 'Wrong username or password.', ok: false };
    } else if (f === 'term') { runCmd(e.target.c.value); update(); const i = document.getElementById('tin'); if (i) i.focus(); return; }
    update();
  });
  simEl.addEventListener('input', e => {
    const k = e.target.dataset && e.target.dataset.meter;
    if (k) { const o = simEl.querySelector(`[data-meter-out="${k}"]`); if (o) o.innerHTML = sBar(e.target.value); }
  });
  simEl.addEventListener('click', e => {
    if (LAB.sim.type !== 'router') return;
    const t = e.target.closest('[data-page],[data-save],[data-act],[data-block],[data-unblock]');
    if (!t) return;
    if (t.dataset.page) { ui.page = t.dataset.page; ui.msg = null; }
    else if (t.dataset.save) { e.preventDefault(); readForm(t.dataset.save); }
    else if (t.dataset.block) { if (!S.blocked.includes(t.dataset.block)) S.blocked.push(t.dataset.block); ui.msg = { page: 'devices', text: 'Blocked. Now change the WiFi password too, so whoever shared it cannot rejoin.', ok: true }; }
    else if (t.dataset.unblock) { S.blocked = S.blocked.filter(m => m !== t.dataset.unblock); ui.msg = null; }
    else {
      const a = t.dataset.act; e.preventDefault();
      if (a === 'logout') { S.loggedIn = false; ui.msg = null; }
      else if (a === 'forgot') ui.confirmFactory = true;
      else if (a === 'factory-no') ui.confirmFactory = false;
      else if (a === 'factory') {
        const keepUrl = S.url; S = clone(window.HOL_LABS['lab-1-part-1'].sim.start); S.url = keepUrl; ui.confirmFactory = false;
        ui.msg = { page: 'login', text: 'The router is back to factory settings: admin / admin again, and every setting is unsafe again.', ok: false };
      }
      else if (a === 'dhcp') S.dhcpGuess = simEl.querySelector('[name="dhcp"]').value;
      else if (a === 'logip') S.logIp = simEl.querySelector('[name="logip"]').value;
      else if (a === 'fw-check') { S.fw.checked = true; ui.msg = { page: 'firmware', text: 'A new version is available.', ok: true }; }
      else if (a === 'fw-update') {
        ui.fwProg = 0; ui.msg = null;
        const tick = setInterval(() => {
          ui.fwProg += 10;
          if (ui.fwProg >= 100) {
            clearInterval(tick); ui.fwProg = null; S.fw.updated = true; S.fw.ver = S.fw.latest; S.loggedIn = false;
            ui.msg = { page: 'login', text: 'Update installed. The router restarted, so log in again.', ok: true };
          }
          update();
        }, 250);
      }
    }
    update();
  });

  // ---------- cafe simulator ----------
  const NETS = [
    { id: 'twin', ssid: 'BeanThere-Guest', sec: 'Open', bars: 4 },
    { id: 'free', ssid: 'Free_Public_WiFi', sec: 'Open', bars: 3 },
    { id: 'real', ssid: 'BeanThere-Guest', sec: 'WPA2', bars: 2, pass: 'cold-brew-2026' },
    { id: 'hot', ssid: 'My-Phone-Hotspot', sec: 'WPA3', bars: 4, mine: true }
  ];
  const net = id => NETS.find(n => n.id === id);
  const barsHtml = n => `<span class="bars" aria-label="Signal ${n} of 4">${[6, 9, 12, 16].map((h, i) => `<i class="${i < n ? 'f' : ''}" style="height:${h}px"></i>`).join('')}</span>`;
  const online = () => S.joined && (S.joined === 'hot' || S.portalOk[S.joined]);

  function cafePage() {
    if (S.left) return `<div class="blank"><p style="font-size:18px;margin:0 0 6px">You left the cafe.</p>
      <p style="margin:0 0 12px">${S.remembered.length ? 'Your laptop still remembers ' + S.remembered.map(id => net(id).ssid + ' (' + net(id).sec.toLowerCase() + ')').join(' and ') + '. An evil twin could copy that name anywhere.' : 'Your laptop does not remember any cafe networks. Nice.'}</p>
      <button class="r-btn ghost" data-c="back">Walk back in</button></div>`;
    const p = ui.page;
    if (p === 'wifi') return `<div class="sticker-wrap" style="padding:16px 16px 0;margin:0">
        <div><h3 style="font-family:inherit;font-size:19px;margin:0 0 4px">WiFi</h3><p class="desc" style="margin:0 0 10px;color:#65717E;font-size:14px">Networks in range at BeanThere Cafe</p>
        <div class="net-list">${NETS.map(n => {
          const on = S.joined === n.id, rem = S.remembered.includes(n.id);
          return `<div class="net"><span>${barsHtml(n.bars)}</span><span><span class="nm">${esc(n.ssid)}</span> ${n.sec === 'Open' ? '' : '🔒'}
            <div class="sub">${n.sec === 'Open' ? 'Open, no password' : 'Secured (' + n.sec + ')'}${n.mine ? ' · your phone' : ''}${on ? ' · <b>Connected</b>' : rem ? ' · saved' : ''}</div>
            ${ui.pass[n.id] ? `<form data-cform="join" data-id="${n.id}" style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><input name="pw" type="text" placeholder="Network password" autocomplete="off" style="border:1px solid #B9C1CA;border-radius:6px;padding:4px 8px"><button class="r-btn" type="submit">Join</button></form>${ui.passErr === n.id ? '<div class="r-msg err">Wrong password.</div>' : ''}` : ''}</span>
            <span class="sp"></span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
            ${on ? `<button class="r-btn ghost" data-c="disc">Disconnect</button>` : `<button class="r-btn" data-c="join" data-id="${n.id}">Connect</button>`}
            ${rem ? `<button class="r-btn ghost" data-c="forget" data-id="${n.id}">Forget</button>` : ''}</span></div>`; }).join('')}</div></div>
        <div class="sign" aria-label="Sign on the cafe counter"><b>BeanThere Cafe</b>Free WiFi for customers<br>Network: <span class="mono">BeanThere-Guest</span><br>Password: <span class="mono">cold-brew-2026</span><br><small style="opacity:.85">We will never ask you to install anything.</small></div></div><div style="height:16px"></div>`;
    if (p === 'settings') {
      if (!S.joined) return `<div class="blank">Connect to a network first, then set it up here.</div>`;
      const n = net(S.joined);
      return `<div class="r-main"><h3>Settings · Network</h3><p class="desc">Settings for ${esc(n.ssid)}${n.sec === 'Open' ? ' (open)' : ''}</p><div class="r-group">
        ${row('Network profile', `<label class="switch"><input type="radio" name="prof" value="Private"${S.profile === 'Private' ? ' checked' : ''}> Private: I trust this network (home, work)</label><br><label class="switch"><input type="radio" name="prof" value="Public"${S.profile === 'Public' ? ' checked' : ''}> Public: shared with strangers (cafe, airport)</label>`)}
        ${row('File and printer sharing', S.profile === 'Public' ? 'Off (Public profile)' : 'On, other devices can find this laptop')}
        ${row('Auto-join', sw('aj', S.autoJoin, 'Connect automatically when in range'))}</div>
        <div class="r-group"><h4>All WiFi networks</h4>${row('Open networks', sw('ao', S.autoOpen, 'Connect to open networks automatically'))}</div>
        <div class="r-actions"><button class="r-btn" data-c="saveset">Save</button>${msgHtml('settings')}</div></div>`;
    }
    if (p === 'vpn') return `<div class="r-main"><h3>VPN</h3><p class="desc">Your school's VPN app. It makes an encrypted tunnel from this laptop to a trusted server.</p>
      <div class="r-group">${row('Status', S.vpn ? '<b style="color:#1E7B4A">Connected · traffic encrypted to the VPN server</b>' : 'Not connected')}
      ${row('Kill switch', sw('ks', S.killSwitch, 'Block all traffic if the VPN drops'))}</div>
      <div class="r-actions">${S.vpn ? '<button class="r-btn ghost" data-c="vpnoff">Disconnect VPN</button>' : '<button class="r-btn" data-c="vpnon">Connect VPN</button>'}<button class="r-btn ghost" data-c="savevpn">Save</button>${msgHtml('vpn')}</div></div>`;
    if (p === 'browser') {
      if (!S.joined) return `<div class="blank">No internet. Connect to a network first.</div>`;
      if (!online()) {
        if (S.joined === 'twin') return `<div class="portal"><h3 style="font-family:inherit;margin:0 0 6px">BeanThere WiFi</h3><p style="margin:0 0 10px">To keep you safe on our network, install the <b>BeanThere Security Certificate</b> to continue.</p>
          <div class="r-actions"><button class="r-btn" data-c="install">Install certificate</button><button class="r-btn ghost" data-c="refuse">Close and disconnect</button></div></div>`;
        return `<div class="portal"><h3 style="font-family:inherit;margin:0 0 6px">${S.joined === 'real' ? 'Welcome to BeanThere Cafe' : 'Free Public WiFi'}</h3><p style="margin:0 0 10px">Please accept the terms of use to get online.</p>
          <div class="r-actions"><button class="r-btn" data-c="accept">Accept and connect</button></div></div>`;
      }
      if (S.vpn) S.vpnBeforeBrowse = true;
      const site = ui.site, SITES = {
        grades: { url: 'https://grades.lincolnhigh.example/login', https: true, title: 'Lincoln High · Grades', user: 'student.id 40817' },
        bank: { url: 'http://mybank-secure-login.example/signin', https: false, title: 'MyBank · Sign in', user: 'saver2009' }
      }, x = SITES[site];
      const dec = S.sites[site];
      return `<div class="lap-bar" style="background:#EEF1F4">${Object.entries(SITES).map(([k, s]) => `<button data-site="${k}" class="${site === k ? 'on' : ''}">${esc(s.title)}</button>`).join('')}</div>
        <div class="chrome" style="background:#F3F5F7"><span class="addr"><span class="sec-chip${x.https ? ' lock' : ''}">${x.https ? '🔒 https' : '⚠ Not secure'}</span><input value="${x.url}" readonly aria-label="Address"></span></div>
        <div class="login" style="margin-top:20px"><h3>${esc(x.title)}</h3>
          <label>Username<input value="${esc(x.user)}" readonly></label><label>Password<input type="password" value="••••••••••" readonly></label>
          ${dec ? `<p class="r-msg ${(dec === 'in') === x.https ? 'ok' : 'err'}" style="margin-top:12px">${dec === 'in' ? (x.https ? 'Signed in over HTTPS' + (S.vpn ? ' and through the VPN.' : '.') : 'You typed a password on a Not secure page. Anyone on this network could read it.') : (x.https ? 'You skipped it. This site uses HTTPS, so it was safe to sign in.' : 'Good call. Do this on a trusted network, over HTTPS.')}</p>` : ''}
          <div class="r-actions"><button class="r-btn" data-c="signin">Sign in</button><button class="r-btn ghost" data-c="nosign">Don't sign in</button></div></div>`;
    }
    return '';
  }

  function renderCafe() {
    const n = S.joined && net(S.joined);
    simEl.innerHTML = `<div class="win" role="region" aria-label="Pretend laptop at a cafe">
      <div class="lap-bar">${[['wifi', 'WiFi'], ['settings', 'Settings'], ['vpn', 'VPN'], ['browser', 'Browser']].map(([k, t]) => `<button data-cp="${k}" class="${ui.page === k ? 'on' : ''}">${t}</button>`).join('')}
        <span class="sp"></span><span class="st">${S.left ? 'Away' : n ? 'WiFi: ' + esc(n.ssid) + (S.vpn ? ' · VPN on' : '') : 'Not connected'}</span>
        ${S.left ? '' : '<button data-c="leave">Leave the cafe</button>'}</div>
      <div class="page">${cafePage()}</div></div>`;
  }

  simEl.addEventListener('click', e => {
    if (LAB.sim.type !== 'cafe') return;
    const t = e.target.closest('[data-cp],[data-c],[data-site]');
    if (!t) return;
    if (t.dataset.cp) { ui.page = t.dataset.cp; ui.msg = null; return update(); }
    if (t.dataset.site) { ui.site = t.dataset.site; return update(); }
    const c = t.dataset.c, id = t.dataset.id;
    const val = n => { const el = simEl.querySelector(`[name="${n}"]${n === 'prof' ? ':checked' : ''}`); return el ? (el.type === 'checkbox' ? el.checked : el.value) : undefined; };
    if (c === 'join') {
      const n = net(id);
      if (n.sec !== 'Open' && !n.mine && !S.remembered.includes(id)) { ui.pass = { [id]: true }; ui.passErr = null; }
      else connect(id);
    } else if (c === 'disc') { S.joined = null; S.onBad = false; S.vpn = false; }
    else if (c === 'forget') { S.remembered = S.remembered.filter(x => x !== id); if (S.joined === id) { S.joined = null; S.onBad = false; S.vpn = false; } }
    else if (c === 'saveset') { S.profile = val('prof') || S.profile; S.autoJoin = val('aj'); S.autoOpen = val('ao'); ui.msg = { page: 'settings', text: 'Saved.', ok: true }; }
    else if (c === 'vpnon') {
      if (!online()) ui.msg = { page: 'vpn', text: S.joined ? 'The VPN cannot reach its server until you are online. Open the Browser to finish joining.' : 'Connect to a network first.', ok: false };
      else { S.vpn = true; ui.msg = { page: 'vpn', text: 'Connected.', ok: true }; }
    } else if (c === 'vpnoff') { S.vpn = false; ui.msg = null; }
    else if (c === 'savevpn') { S.killSwitch = val('ks'); ui.msg = { page: 'vpn', text: 'Saved.', ok: true }; }
    else if (c === 'install') { mistake('Installed a "security certificate" from a WiFi sign-in page. That lets the adversary read even HTTPS traffic.'); S.portalOk.twin = true; }
    else if (c === 'refuse') { S.refusedProfile = true; S.joined = null; S.onBad = false; ui.page = 'wifi'; }
    else if (c === 'accept') S.portalOk[S.joined] = true;
    else if (c === 'signin' || c === 'nosign') {
      S.sites[ui.site] = c === 'signin' ? 'in' : 'no';
      if (c === 'signin' && ui.site === 'bank') mistake('Typed a bank password on a Not secure (http://) page.');
      if (c === 'signin' && S.onBad) mistake('Signed in to a site while connected to an open network that might be an evil twin.');
    } else if (c === 'leave') { S.left = true; S.joined = null; S.onBad = false; S.vpn = false; }
    else if (c === 'back') { S.left = false; ui.page = 'wifi'; }
    update();
  });
  simEl.addEventListener('submit', e => {
    if (e.target.dataset.cform !== 'join') return;
    e.preventDefault();
    const id = e.target.dataset.id, n = net(id);
    if (e.target.pw.value.trim() === n.pass) { ui.pass = {}; ui.passErr = null; connect(id); }
    else ui.passErr = id;
    update();
  });
  function connect(id) {
    S.joined = id; S.vpn = false;
    if (id === 'hot') { S.usedHotspot = true; S.safeJoined = true; S.onBad = false; return; }
    if (!S.remembered.includes(id)) S.remembered.push(id);
    if (id === 'real') { S.safeJoined = true; S.onBad = false; }
    else { S.onBad = true; mistake(id === 'twin' ? 'Joined the open BeanThere-Guest. The real one on the sign is secured: this one is an evil twin.' : 'Joined Free_Public_WiFi, an open network the cafe does not list.'); }
    ui.page = 'browser';
  }

  // ---------- panel simulator: a data-driven device admin page (Labs 3 and up) ----------
  // LAB.sim = { type:'panel', title, addr, who, intro, start, pages:[{ id, label, desc, fields:[...], tests }], cmds(cmd, S) }
  // Field types: select, toggle, text, info, pre, note, ask, table, rules, button. `k` is a dotted path into the settings.
  const getP = (o, p) => p.split('.').reduce((a, k) => a == null ? a : a[k], o);
  const setP = (o, p, v) => { const ks = p.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) a = a[ks[i]]; a[ks[ks.length - 1]] = v; };
  const val = (v, s) => typeof v === 'function' ? v(s) : v;
  const opts = (list, cur) => list.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
  function cell(c, name, v) {
    if (c.type === 'ro') return esc(v);
    if (c.type === 'select') return `<select name="${name}" aria-label="${esc(c.label)}">${opts(c.options, v)}</select>`;
    if (c.type === 'toggle') return `<input type="checkbox" name="${name}" aria-label="${esc(c.label)}"${v ? ' checked' : ''}>`;
    return `<input type="text" name="${name}" value="${esc(v)}" aria-label="${esc(c.label)}" style="max-width:${c.w || 140}px" autocomplete="off" spellcheck="false">`;
  }
  function fieldHtml(f) {
    const v = f.k ? getP(S, f.k) : undefined;
    switch (f.type) {
      case 'select': return row(f.label, `<select name="${f.k}">${opts(val(f.options, S), v)}</select>${f.help ? `<div style="font-size:13px;color:#65717E">${esc(f.help)}</div>` : ''}`);
      case 'toggle': return row(f.label, sw(f.k, v, f.text || 'On'));
      case 'text': return row(f.label, `<input type="text" name="${f.k}" value="${esc(v)}" autocomplete="off" spellcheck="false" placeholder="${esc(f.placeholder || '')}">`);
      case 'info': return row(f.label, val(f.value, S));
      case 'note': return `<p class="desc" style="margin:10px 0">${val(f.value, S)}</p>`;
      case 'pre': return `${f.label ? `<h4 style="margin:12px 0 6px">${esc(f.label)}</h4>` : ''}<div class="r-log">${val(f.value, S)}</div>`;
      case 'button': return `<div class="r-actions"><button class="r-btn${f.ghost ? ' ghost' : ''}" data-pact="${f.id}">${esc(f.text)}</button>${f.status ? `<span class="r-msg ok">${val(f.status, S) || ''}</span>` : ''}</div>`;
      case 'ask': {
        const ans = v == null ? '' : String(v), ok = ans !== '' && f.answer(ans);
        return `<div class="r-group" style="margin-top:12px"><h4>${esc(f.label)}</h4><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">
          ${f.options ? `<select name="${f.k}"><option value="">Choose…</option>${opts(f.options, ans)}</select>` : `<input type="text" name="${f.k}" value="${esc(ans)}" style="max-width:220px;border:1px solid #B9C1CA;border-radius:6px;padding:6px 8px" autocomplete="off">`}
          <button class="r-btn ghost" data-ask="${f.k}">Check</button>${ans !== '' ? `<span class="r-msg ${ok ? 'ok' : 'err'}">${esc(ok ? f.ok : f.no)}</span>` : ''}</div></div>`;
      }
      case 'table': {
        const rows = getP(S, f.k) || [];
        return `${f.label ? `<h4 style="margin:12px 0 6px">${esc(f.label)}</h4>` : ''}<div style="overflow-x:auto"><table class="r-table"><thead><tr>${f.cols.map(c => `<th>${esc(c.label)}</th>`).join('')}</tr></thead><tbody>
          ${rows.map((r, i) => `<tr>${f.cols.map(c => `<td>${cell(c, `${f.k}.${i}.${c.key}`, r[c.key])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      case 'rules': {
        const rows = getP(S, f.k) || [];
        return `${f.label ? `<h4 style="margin:12px 0 6px">${esc(f.label)}</h4>` : ''}<div style="overflow-x:auto"><table class="r-table"><thead><tr><th>#</th>${f.cols.map(c => `<th>${esc(c.label)}</th>`).join('')}<th>Move</th></tr></thead><tbody>
          ${rows.map((r, i) => `<tr><td><b>${i + 1}</b></td>${f.cols.map(c => `<td>${cell(c, `${f.k}.${i}.${c.key}`, r[c.key])}</td>`).join('')}
            <td style="white-space:nowrap"><button class="r-btn ghost" data-rule="up" data-k="${f.k}" data-i="${i}" aria-label="Move rule ${i + 1} up"${i ? '' : ' disabled'}>↑</button> <button class="r-btn ghost" data-rule="down" data-k="${f.k}" data-i="${i}" aria-label="Move rule ${i + 1} down"${i < rows.length - 1 ? '' : ' disabled'}>↓</button> <button class="r-btn danger" data-rule="del" data-k="${f.k}" data-i="${i}" aria-label="Delete rule ${i + 1}">✕</button></td></tr>`).join('')}
          </tbody></table></div><div class="r-actions"><button class="r-btn ghost" data-rule="add" data-k="${f.k}">Add a rule</button><span class="desc" style="margin:0;font-size:13px">Rules are checked top to bottom; the first match wins.</span></div>`;
      }
    }
    return '';
  }
  function testsHtml(pg) {
    if (!pg.tests) return '';
    const rules = getP(S, pg.tests.k) || [];
    return `<div class="r-group" style="margin-top:14px"><h4>Test traffic (uses the saved rules)</h4><table class="r-table"><thead><tr><th>Packet</th><th>Result</th><th>Should be</th></tr></thead><tbody>
      ${pg.tests.list.map(t => { const d = window.HOL_FW.decide(rules, t.pkt), good = d.allow === t.allow;
        return `<tr><td>${esc(t.label)}</td><td><b style="color:${d.allow ? '#1E7B4A' : '#B3392B'}">${d.allow ? 'Allowed' : 'Blocked'}</b> <small style="color:#65717E">${d.i < 0 ? 'no rule matched: implicit deny' : 'by rule ' + (d.i + 1)}</small></td><td>${t.allow ? 'Allowed' : 'Blocked'} ${good ? '✓' : '✗'}</td></tr>`; }).join('')}
      </tbody></table></div>`;
  }
  function renderPanel() {
    const P = LAB.sim, pg = P.pages.find(x => x.id === ui.page) || P.pages[0];
    const hasSave = pg.fields.some(f => ['select', 'toggle', 'text', 'table', 'rules'].includes(f.type));
    simEl.innerHTML = `${P.intro ? `<div class="card" style="padding:14px 18px;margin-bottom:12px"><span class="label">The setup</span><p style="margin:4px 0 0">${P.intro}</p></div>` : ''}
      <div class="win" role="region" aria-label="${esc(P.title)}">
        <div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="addr"><span class="sec-chip lock">🔒</span><input value="${esc(P.addr)}" readonly aria-label="Address"></span></div>
        <div class="page"><div class="r-top"><b>${esc(P.title)}</b><span class="sp"></span><small>${esc(P.who || '')}</small></div>
          <div class="r-body"><nav class="r-menu" aria-label="Menu">${P.pages.map(p => `<button data-page="${p.id}" class="${pg.id === p.id ? 'on' : ''}">${esc(p.label)}</button>`).join('')}</nav>
          <div class="r-main" data-page-body="${pg.id}"><h3>${esc(pg.label)}</h3>${pg.desc ? `<p class="desc">${pg.desc}</p>` : ''}
            ${pg.fields.map(fieldHtml).join('')}${hasSave ? saveBtn(pg.id) : msgHtml(pg.id)}${testsHtml(pg)}</div></div></div></div>
      ${P.cmds ? `<details class="term-wrap"${termLines.length ? ' open' : ''}><summary style="cursor:pointer;font-weight:700;margin-top:12px">${esc(P.termTitle || 'Command line')}</summary>
        <div class="term"><div class="out" id="tout">${termLines.map(esc).join('\n')}</div>
          <form data-form="term"><label for="tin">${esc(P.prompt || '>')}</label><input id="tin" name="c" autocomplete="off" spellcheck="false" aria-label="Command"></form></div></details>` : ''}`;
    const out = document.getElementById('tout'); if (out) out.scrollTop = out.scrollHeight;
  }
  function readPanel() {
    const body = simEl.querySelector('[data-page-body]'); if (!body) return;
    body.querySelectorAll('[name]').forEach(el => {
      if (el.closest('[data-ask-wrap]')) return;
      const n = el.name; if (LAB.sim.pages.some(p => p.fields.some(f => f.type === 'ask' && f.k === n))) return;
      setP(S, n, el.type === 'checkbox' ? el.checked : el.value.trim());
    });
  }
  simEl.addEventListener('click', e => {
    if (LAB.sim.type !== 'panel') return;
    const t = e.target.closest('[data-page],[data-save],[data-rule],[data-ask],[data-pact]');
    if (!t) return;
    const pg = LAB.sim.pages.find(x => x.id === ui.page) || LAB.sim.pages[0];
    if (t.dataset.page) { ui.page = t.dataset.page; ui.msg = null; }
    else if (t.dataset.save) { readPanel(); const m = pg.onSave ? pg.onSave(S) : null; ui.msg = { page: pg.id, text: (m && m.text) || 'Saved.', ok: !m || m.ok !== false }; }
    else if (t.dataset.rule) {
      readPanel();
      const list = getP(S, t.dataset.k), i = +t.dataset.i, a = t.dataset.rule;
      if (a === 'up' && i > 0) [list[i - 1], list[i]] = [list[i], list[i - 1]];
      else if (a === 'down' && i < list.length - 1) [list[i + 1], list[i]] = [list[i], list[i + 1]];
      else if (a === 'del') list.splice(i, 1);
      else if (a === 'add') list.push(clone(pg.newRule || pg.fields.find(f => f.type === 'rules').blank));
      ui.msg = { page: pg.id, text: 'Rules changed and saved.', ok: true };
    } else if (t.dataset.ask) { const el = simEl.querySelector(`[name="${t.dataset.ask}"]`); setP(S, t.dataset.ask, el ? el.value.trim() : ''); }
    else if (t.dataset.pact) { readPanel(); const f = pg.fields.find(x => x.id === t.dataset.pact); const m = f && f.run ? f.run(S) : null; if (m) ui.msg = { page: pg.id, text: m, ok: true }; }
    update();
  });

  // ---------- questions ----------
  function renderQuestions() {
    const { mc, frq } = LAB.questions;
    const L = 'ABCD';
    const picked = Q.mc;
    qEl.innerHTML = `
      <div class="card q"><span class="label">Review question · ${esc(mc.lo)}</span>
        ${mc.stim ? `<div class="stim" style="margin-top:8px">${esc(mc.stim)}</div>` : '<div style="height:8px"></div>'}
        <h3>${esc(mc.q)}</h3>
        <div class="choices">${mc.a.map((t, i) => `<button class="choice${picked != null ? (i === mc.c ? ' right' : i === picked ? ' wrong' : '') : ''}" data-mc="${i}"${picked != null ? ' disabled' : ''}><span class="letter">(${L[i]})</span> ${esc(t)}</button>`).join('')}</div>
        ${picked != null ? `<div class="solution"><h4>${picked === mc.c ? 'Correct.' : 'Not quite.'} The answer is (${L[mc.c]}).</h4><p style="margin:0">${esc(mc.why)}</p>
          <button class="btn small" data-mc-again style="margin-top:10px">Try again</button></div>` : ''}
      </div>
      <div class="card q"><span class="label">Open-ended question · ${esc(frq.lo)}</span>
        <div class="stim" style="margin-top:8px">${esc(frq.stem)}</div>
        ${frq.parts.map((pt, i) => `<div class="frq-part"><h3 style="font-size:17px">${esc(pt.p)}</h3>
          <textarea data-frq="${i}" aria-label="Your answer to part ${'abc'[i]}" placeholder="Write your answer, then compare it with the model answer.">${esc(Q.frq[i] || '')}</textarea>
          ${Q.shown[i] ? `<div class="model"><b>Model answer.</b> ${esc(pt.model)}${pt.rubric && pt.rubric.length ? `<ul>${pt.rubric.map(r => `<li>${esc(r)}</li>`).join('')}</ul><small class="muted">A full-credit answer does both things in the list.</small>` : ''}</div>`
            : `<button class="btn small" data-show="${i}" style="margin-top:6px">Show the model answer</button>`}</div>`).join('')}
      </div>`;
  }
  qEl.addEventListener('click', e => {
    const b = e.target.closest('[data-mc]'); if (b) { Q.mc = +b.dataset.mc; saveQ(); return renderQuestions(); }
    if (e.target.closest('[data-mc-again]')) { Q.mc = null; saveQ(); return renderQuestions(); }
    const s = e.target.closest('[data-show]'); if (s) { Q.shown[s.dataset.show] = true; saveQ(); renderQuestions(); }
  });
  qEl.addEventListener('input', e => { const t = e.target.dataset.frq; if (t != null) { Q.frq[t] = e.target.value; saveQ(); } });

  update();
  renderQuestions();
})();
