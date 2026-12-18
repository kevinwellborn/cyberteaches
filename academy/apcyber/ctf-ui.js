// AP Cybersecurity Classroom Edition: the Capture the Flag player (route #CTF1 ... #CTF5 on the course page).
// The CTFs themselves are in ctf.js (generated). This file draws the evidence locker (fake files, emails, web pages and
// tables), the Toolbox (decoders and hashes) and the mission board, checks answers against their hashes, and saves
// results through ctx.save(). Results: data.ctf = {u1: {'c1-1': {p: points, h: 1 if the hint was used, t: time}}}.
// A hint costs 25% of the task's points. Wrong answers cost nothing.
(function(){
'use strict';
const CY = window.CY;
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const HINT_COST = 0.25;

// ---------- SHA-256 (works on plain http and old browsers too, so it does not need crypto.subtle) ----------
function sha256(str){
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const bytes = new TextEncoder().encode(str), len = bytes.length, nb = ((len + 9 + 63) >> 6) << 6, m = new Uint8Array(nb);
  m.set(bytes); m[len] = 0x80; const bits = len * 8; const dv = new DataView(m.buffer);
  dv.setUint32(nb - 4, bits >>> 0); dv.setUint32(nb - 8, Math.floor(bits / 4294967296));
  let h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const w = new Uint32Array(64), rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for(let o = 0; o < nb; o += 64){
    for(let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
    for(let i = 16; i < 64; i++){ const s0 = rotr(w[i-15], 7) ^ rotr(w[i-15], 18) ^ (w[i-15] >>> 3), s1 = rotr(w[i-2], 17) ^ rotr(w[i-2], 19) ^ (w[i-2] >>> 10); w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0 }
    let [a, b, c, d, e, f, g, hh] = h;
    for(let i = 0; i < 64; i++){
      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h = h.map((v, i) => (v + [a, b, c, d, e, f, g, hh][i]) >>> 0);
  }
  return h.map(v => v.toString(16).padStart(8, '0')).join('');
}

// ---------- Toolbox operations ----------
const utf8 = bytes => { try { return new TextDecoder('utf-8', {fatal: false}).decode(bytes) } catch(e){ return String.fromCharCode(...bytes) } };
const shift = (s, n) => s.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + n) % 26 + 26) % 26 + b) });
const OPS = {
  b64d: {name: 'Base64 decode', run: s => { const t = s.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/'); try { return utf8(Uint8Array.from(atob(t + '==='.slice((t.length + 3) % 4)), c => c.charCodeAt(0))) } catch(e){ throw new Error('That is not Base64. Base64 uses only A-Z, a-z, 0-9, + and /, and may end with =.') } }},
  b64e: {name: 'Base64 encode', run: s => btoa(String.fromCharCode(...new TextEncoder().encode(s)))},
  hex: {name: 'Hex to text', run: s => { const t = s.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, ''); if(t.length % 2) throw new Error('Hex comes in pairs (2 characters per letter). One character is missing or extra.'); return utf8(Uint8Array.from(t.match(/../g) || [], x => parseInt(x, 16))) }},
  url: {name: 'URL decode', run: s => { try { return decodeURIComponent(s.replace(/\+/g, ' ')) } catch(e){ return s.replace(/%([0-9a-f]{2})/gi, (m, x) => String.fromCharCode(parseInt(x, 16))) } }},
  rot13: {name: 'ROT13', run: s => shift(s, 13)},
  caesar: {name: 'Caesar shift (decode)', n: true, run: (s, n) => shift(s, -n)},
  rev: {name: 'Reverse text', run: s => [...s].reverse().join('')},
  sha: {name: 'SHA-256 hash', run: s => sha256(s)},
  shaLines: {name: 'SHA-256 of each line', run: s => s.split(/\r?\n/).filter(l => l.length).map(l => sha256(l) + '  ' + l).join('\n')}
};

// ---------- the page ----------
function render(app, u, ctx){
  const C = CY.ctfOf(u), unit = CY.unitOf(u), rec = () => ((ctx.data.ctf = ctx.data.ctf || {})['u' + u] = ctx.data.ctf['u' + u] || {});
  if(!C){ app.innerHTML = '<p>Not found.</p>'; return }
  document.title = `${C.title}: Unit ${u} Capture the Flag | AP Cybersecurity Classroom Edition`;
  const max = CY.ctfMax(u);
  let cur = 0, toolIn = '', toolOp = 'b64d', toolN = 3;
  const folders = []; C.files.forEach((f, i) => { const d = f.path.includes('/') ? f.path.split('/')[0] : ''; let g = folders.find(x => x.d === d); if(!g){ g = {d, files: []}; folders.push(g) } g.files.push(i) });
  app.innerHTML = `<div class="cyctf" style="--u:${unit.color}">
    <div class="lhead"><div><span class="kick">UNIT ${u} · CAPTURE THE FLAG</span><h1>🚩 ${esc(C.title)}</h1></div><span class="spacer"></span><a class="btn small" href="#badges">🏅 Badge book</a><a class="btn small" href="#home">All lessons</a></div>
    <section class="ctf-brief"><div class="ctf-stamp">${esc(C.code)}</div><p>${esc(C.story)}</p>
      <p class="ctf-how">Open the evidence files, use the <b>Toolbox</b> to decode hidden text, and type each answer in the <b>Mission board</b>. Flags look like <code>CT{...}</code>. Wrong answers cost nothing. A hint costs 25% of that mission's points.</p>
      <div class="ctf-score" id="ctfScore"></div></section>
    <div class="ctf-grid"><div class="ctf-main">
      <section class="card ctf-locker"><h2>🗄️ Evidence locker</h2><div class="ctf-files" id="ctfFiles" role="tablist" aria-label="Evidence files">${folders.map(g => `<div class="fold">${g.d ? `<span class="fd">📁 ${esc(g.d)}</span>` : ''}${g.files.map(i => `<button type="button" role="tab" data-f="${i}" class="${i === 0 ? 'on' : ''}">${icon(C.files[i])} ${esc(C.files[i].path.split('/').slice(1).join('/') || C.files[i].path)}</button>`).join('')}</div>`).join('')}</div>
        <div id="ctfView" class="ctf-view" role="tabpanel"></div></section>
      <section class="card ctf-tools"><h2>🧰 Toolbox</h2><p class="muted" style="margin:0 0 8px">Paste text (or press <b>Send to toolbox</b> on a file), pick a tool, and read the result. Chain tools with <b>Use as input</b>.</p>
        <textarea id="tbIn" rows="4" spellcheck="false" aria-label="Toolbox input" placeholder="Paste or type text here"></textarea>
        <div class="tb-row"><label>Tool <select id="tbOp">${Object.entries(OPS).map(([k, o]) => `<option value="${k}">${o.name}</option>`).join('')}</select></label>
          <label id="tbNl" hidden>Shift <input id="tbN" type="number" min="1" max="25" value="3"></label><span class="spacer"></span><button class="btn small" id="tbUse" type="button">⬆ Use as input</button><button class="btn small" id="tbCopy" type="button">Copy result</button></div>
        <pre id="tbOut" class="tb-out" aria-live="polite"></pre></section>
    </div><aside class="ctf-side"><section class="card ctf-missions"><h2>🎯 Mission board</h2><ol id="ctfTasks"></ol></section></aside></div></div>`;
  const $ = s => app.querySelector(s);
  function icon(f){ return f.kind === 'mail' ? '✉️' : f.kind === 'web' ? '🌐' : f.kind === 'csv' ? '📊' : '📄' }
  function score(){
    const pts = CY.ctfPoints(ctx.data.ctf, u), found = CY.ctfFound(ctx.data.ctf, u), n = C.tasks.length;
    $('#ctfScore').innerHTML = `<b>${pts}</b> / ${max} points · <b>${found}</b> of ${n} flags captured<div class="bar"><i style="width:${max ? pts / max * 100 : 0}%"></i></div>${found === n ? '<p class="ctf-win">🏆 Operation complete! Every flag captured. Your trophy is in your badge book.</p>' : ''}`;
  }
  // ----- file viewer -----
  function showFile(i){
    cur = i; const f = C.files[i];
    app.querySelectorAll('#ctfFiles button').forEach(b => { const on = +b.dataset.f === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)) });
    const bar = `<div class="fv-bar"><b>${esc(f.path)}</b><span class="spacer"></span>${f.kind === 'web' ? '<button class="btn small" id="fvSrc" type="button" aria-pressed="false">&lt;/&gt; View source</button>' : ''}<input id="fvFind" type="search" placeholder="Find in file" aria-label="Find in this file"><button class="btn small" id="fvSend" type="button">Send to toolbox</button></div>${f.note ? `<p class="fv-note">${esc(f.note)}</p>` : ''}`;
    $('#ctfView').innerHTML = bar + '<div id="fvBody"></div><p class="fv-count muted" id="fvCount"></p>';
    let src = false;
    const draw = () => {
      const q = ($('#fvFind').value || '').trim().toLowerCase(), body = $('#fvBody');
      if(f.kind === 'web' && !src){
        body.innerHTML = `<div class="scene browser"><div class="bar2"><i></i><i></i><i></i><span class="addr">🔒 ${esc(f.url || '')}</span></div><iframe class="fv-web" sandbox="" title="${esc(f.path)}"></iframe></div>`;
        body.querySelector('iframe').srcdoc = f.body; $('#fvCount').textContent = q ? 'Press "View source" to search the code.' : ''; return }
      if(f.kind === 'csv'){
        const rows = f.body.split('\n').map(r => r.split(',')), head = rows[0], data = rows.slice(1).filter(r => !q || r.join(',').toLowerCase().includes(q));
        body.innerHTML = `<div class="fv-tablewrap"><table class="tablescene"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${data.map(r => `<tr>${r.map(c => `<td>${mark(c, q)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        $('#fvCount').textContent = q ? `${data.length} of ${rows.length - 1} rows match "${q}".` : `${rows.length - 1} rows.`; return }
      const lines = f.body.split('\n'), shown = lines.map((l, k) => [l, k + 1]).filter(([l]) => !q || l.toLowerCase().includes(q));
      body.innerHTML = `<pre class="fv-text${f.kind === 'mail' ? ' mail' : ''}">${shown.map(([l, k]) => `<span class="ln">${k}</span>${mark(l, q)}`).join('\n')}</pre>`;
      $('#fvCount').textContent = q ? `${shown.length} of ${lines.length} lines match "${q}".` : '';
    };
    const mark = (t, q) => { if(!q) return esc(t); const lo = t.toLowerCase(); let out = '', at = 0, k; while((k = lo.indexOf(q, at)) >= 0){ out += esc(t.slice(at, k)) + '<mark>' + esc(t.slice(k, k + q.length)) + '</mark>'; at = k + q.length } return out + esc(t.slice(at)) };
    $('#fvFind').oninput = draw;
    if($('#fvSrc')) $('#fvSrc').onclick = () => { src = !src; $('#fvSrc').setAttribute('aria-pressed', String(src)); $('#fvSrc').innerHTML = src ? '🌐 View page' : '&lt;/&gt; View source'; draw() };
    $('#fvSend').onclick = () => { setIn(f.body); $('#tbIn').scrollIntoView({behavior: 'smooth', block: 'center'}) };
    draw();
  }
  $('#ctfFiles').onclick = e => { const b = e.target.closest('[data-f]'); if(b) showFile(+b.dataset.f) };
  // ----- toolbox -----
  const setIn = v => { $('#tbIn').value = v; toolIn = v; runTool() };
  function runTool(){
    const op = OPS[toolOp], out = $('#tbOut'); $('#tbNl').hidden = !op.n;
    if(!toolIn){ out.textContent = 'The result shows here.'; out.classList.remove('err'); return }
    try { out.textContent = op.run(toolIn, toolN); out.classList.remove('err') } catch(e){ out.textContent = e.message; out.classList.add('err') }
  }
  $('#tbIn').oninput = () => { toolIn = $('#tbIn').value; runTool() };
  $('#tbOp').onchange = () => { toolOp = $('#tbOp').value; runTool() };
  $('#tbN').oninput = () => { toolN = Math.max(0, Math.min(25, parseInt($('#tbN').value, 10) || 0)); runTool() };
  $('#tbUse').onclick = () => { if(!$('#tbOut').classList.contains('err') && toolIn) setIn($('#tbOut').textContent) };
  $('#tbCopy').onclick = () => { const t = $('#tbOut').textContent; if(navigator.clipboard) navigator.clipboard.writeText(t).then(() => { $('#tbCopy').textContent = 'Copied ✓'; setTimeout(() => { $('#tbCopy').textContent = 'Copy result' }, 1500) }, () => {}) };
  // ----- missions -----
  function drawTasks(){
    const r = rec();
    $('#ctfTasks').innerHTML = C.tasks.map((t, i) => { const s = r[t.id] || {}, got = s.p > 0, val = Math.round(t.pts * (s.h ? 1 - HINT_COST : 1));
      return `<li class="mission${got ? ' got' : ''}" data-t="${i}"><div class="mh"><span class="mn">${i + 1}</span><span class="mp">${got ? `🚩 +${s.p}` : `${val} pts`}</span></div>
        <p class="mq">${esc(t.q)}</p>${t.fmt ? `<p class="mf muted">Answer: ${esc(t.fmt)}</p>` : ''}
        ${got ? `<p class="mok">Captured! ${s.h ? '(hint used)' : ''}</p>` : `<form class="mform"><input type="text" autocomplete="off" spellcheck="false" aria-label="Answer for mission ${i + 1}" placeholder="${t.fmt && /CT\{/.test(t.fmt) ? 'CT{...}' : 'Your answer'}"><button class="btn small primary" type="submit">Submit</button></form><p class="mfb" role="status"></p>`}
        ${s.h || got ? `<p class="mhint">💡 ${esc(t.hint)}</p>` : `<button class="btn small mhbtn" type="button">💡 Hint (−${Math.round(t.pts * HINT_COST)} pts)</button>`}</li>` }).join('');
  }
  $('#ctfTasks').onclick = e => { const b = e.target.closest('.mhbtn'); if(!b) return; const t = C.tasks[+b.closest('[data-t]').dataset.t];
    const r = rec(); r[t.id] = {...(r[t.id] || {}), h: 1}; ctx.save(); drawTasks() };
  $('#ctfTasks').onsubmit = e => {
    e.preventDefault(); const li = e.target.closest('[data-t]'), t = C.tasks[+li.dataset.t], inp = li.querySelector('input'), v = inp.value;
    if(!v.trim()) return;
    const ok = t.h.includes(sha256('ctf|' + t.id + '|' + CY.ctfNorm(v, t.norm)));
    const fb = li.querySelector('.mfb');
    if(!ok){ fb.textContent = /^ct\{/i.test(v.trim()) || !/CT\{/.test(t.fmt) ? '❌ Not quite. Check the evidence again.' : '❌ Flags look like CT{...}. Include CT{ and }.'; fb.className = 'mfb no'; li.classList.remove('shake'); void li.offsetWidth; li.classList.add('shake'); return }
    const r = rec(), s = r[t.id] || {}; r[t.id] = {p: Math.round(t.pts * (s.h ? 1 - HINT_COST : 1)), ...(s.h ? {h: 1} : {}), t: Date.now()};
    ctx.save(true); drawTasks(); score(); ctx.celebrate && ctx.celebrate();
    const nli = app.querySelector(`[data-t="${li.dataset.t}"]`); if(nli) nli.classList.add('flash');
  };
  drawTasks(); score(); showFile(0); runTool();
  scrollTo(0, 0);
}
window.CYCTF = {render, sha256, OPS};
})();
