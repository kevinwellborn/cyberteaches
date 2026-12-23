// AP CSP Classroom Edition "Code it" practice (academy/apcsp/practice/?l=3.1). Students write small Python programs
// from instructions; Check runs each mission's tests (missions-*.js) in the browser with Pyodide in a Web Worker.
// Stars per mission: 3 = passed on the first check, 2 = within three checks, 1 = later or after opening the solution.
// Saved in this browser and, when signed in, to users/{uid}.cspPractice = {stars, code} and the class roster row
// classes/{code}/students/{uid}.cspPractice = {stars} (Teacher Dashboard, AP CSP tab, "Code it practice").
(function(){
'use strict';
const Cloud = window.Cloud, CSPC = window.CSPC, P = CSPC.PRACTICE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const KEY = 'cyberteaches:apcsp:practice';
const IDS = CSPC.practiceIds();
const params = new URLSearchParams(location.search);
let LID = IDS.includes(params.get('l')) ? params.get('l') : IDS[0];
const title = id => (CSPC.OUTLINE.find(o => o.id === id) || {}).title || '';

// ---------- saved data ----------
let data = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch(e){ return {} } })();
['stars', 'code', 'tries', 'sol'].forEach(k => data[k] = data[k] || {});
const saveLocal = () => { try { data.at = Date.now(); localStorage.setItem(KEY, JSON.stringify(data)) } catch(e){} };
let timer = null, dirty = false;
function save(now){
  saveLocal(); dirty = true; clearTimeout(timer);
  if(Cloud && Cloud.user && Cloud.db) timer = setTimeout(push, now ? 100 : 5000);
}
async function push(){
  if(!dirty || !(Cloud && Cloud.user && Cloud.db)) return; dirty = false;
  const u = Cloud.user, fs = firebase.firestore, code = {};
  Object.entries(data.code).forEach(([k, v]) => { code[k] = String(v).slice(0, 4000) });
  try {
    await Cloud.db.collection('users').doc(u.uid).set({cspPractice: {stars: data.stars, code, at: Date.now()}}, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await Cloud.db.collection('classes').doc(cc).collection('students').doc(u.uid).set({
      name: u.displayName || (Cloud.isStudentLogin && Cloud.isStudentLogin(u) ? 'Student' : u.email) || 'Student',
      updatedAt: fs.FieldValue.serverTimestamp(), cspPractice: {stars: data.stars, at: Date.now()}}, {merge: true});
    Cloud.profile = {...Cloud.profile, cspPractice: {stars: data.stars, code}};
    note(inClass() ? 'Saved to your account. Your teacher can see your stars.' : 'Saved to your account.');
  } catch(e){ console.error('Could not save practice', e); dirty = true; note('Could not save to your account. Your work is still saved in this browser.', true) }
}
addEventListener('pagehide', () => { if(dirty) push() });
const inClass = () => !!(Cloud && Cloud.user && Cloud.profile && Cloud.profile.classCode);
function note(t, bad){ const n = $('#savedNote'); if(n){ n.textContent = t; n.className = 'saved' + (bad ? ' bad' : '') } }

// ---------- Python in a Web Worker, with tests ----------
// Each run gets fresh variables; input() reads the run's input lines and echoes them. After the student's code, the
// test code runs with _out (all output), _code and the helpers _has() and _nums().
const HELP = String.raw`
import re as _re
def _has(*xs):
    return all(str(x) in _out for x in xs)
def _nums():
    return [float(x) for x in _re.findall(r"-?\d+(?:\.\d+)?", _out)]
`;
const PY = (() => {
  const URL0 = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const SRC = `importScripts('${URL0}pyodide.js');
const ready = loadPyodide({indexURL: '${URL0}'}).then(p => { postMessage({ready: true}); return p }, e => { postMessage({ready: false}); throw e });
const INP = 'import builtins\\ndef _ct_input(prompt=""):\\n    print(prompt, end="")\\n    if not _ct_lines:\\n        print()\\n        raise EOFError("Your program asked for more input than there is. (Add another line in the Input box.)")\\n    v = _ct_lines.pop(0)\\n    print(v)\\n    return v\\nbuiltins.input = _ct_input';
const last = e => { const s = String(e && e.message || e), t = s.trim().split('\\n').filter(Boolean); const l = t[t.length - 1] || 'Error'; const ln = s.match(/File "<exec>", line (\\d+)/g); return (ln ? 'Line ' + ln[ln.length - 1].match(/\\d+/)[0] + ': ' : '') + l };
onmessage = async ev => {
  const {id, code, runs, help} = ev.data;
  let p; try { p = await ready } catch(e){ postMessage({id, ok: false, out: '', error: 'Python could not load. Check your internet connection and try again.'}); return }
  try { await p.loadPackagesFromImports(code) } catch(e){}
  let out = '';
  for(let i = 0; i < runs.length; i++){
    const r = runs[i]; out = '';
    p.setStdout({write: b => { out += new TextDecoder().decode(b); return b.length }}); p.setStderr({batched: s => { out += s + '\\n' }});
    const g = p.globals.get('dict')();
    try {
      g.set('_ct_lines', p.toPy(r.in || [])); await p.runPythonAsync(INP, {globals: g});
      await p.runPythonAsync(code, {globals: g});
    } catch(e){ g.destroy(); postMessage({id, ok: false, out, error: last(e), run: i, inputs: r.in || []}); return }
    if(r.test){
      g.set('_out', out); g.set('_code', code);
      try { await p.runPythonAsync(help, {globals: g}); await p.runPythonAsync(r.test, {globals: g}) }
      catch(e){ const l = String(e && e.message || e).trim().split('\\n').filter(Boolean).pop() || '';
        g.destroy(); postMessage({id, ok: false, out, fail: /^AssertionError/.test(l) ? (l.replace(/^AssertionError:?\\s*/, '') || 'Not quite yet.') : /^NameError/.test(l) ? 'Your code needs a variable or procedure named ' + ((l.match(/'([^']+)'/) || [])[1] || 'as in the instructions') + '. Check the spelling in the instructions.' : 'Your code is missing something the checker needs: ' + l, run: i, inputs: r.in || []}); return }
    }
    g.destroy();
  }
  postMessage({id, ok: true, out});
};`;
  let w = null, loaded = false, seq = 0; const waits = {};
  const make = () => {
    w = new Worker(URL.createObjectURL(new Blob([SRC], {type: 'text/javascript'})));
    w.onmessage = e => { const d = e.data; if('ready' in d){ loaded = d.ready; return } const f = waits[d.id]; if(f){ delete waits[d.id]; f(d) } };
    w.onerror = () => { Object.keys(waits).forEach(k => { waits[k]({ok: false, error: 'Python could not load. Check your internet connection and try again.'}); delete waits[k] }); w = null; loaded = false };
  };
  return {
    get loaded(){ return loaded }, warm(){ if(!w) make() },
    run(code, runs){
      if(!w) make();
      const id = ++seq, limit = loaded ? 15000 : 90000;
      return new Promise(res => {
        const t = setTimeout(() => { if(!waits[id]) return; delete waits[id]; const was = loaded; w && w.terminate(); w = null; loaded = false;
          res({ok: false, error: was ? 'Your program ran for more than 15 seconds, so it was stopped. Is there a loop that never ends?' : 'Python took too long to load. Check your internet connection and try again.'}) }, limit);
        waits[id] = d => { clearTimeout(t); res(d) };
        w.postMessage({id, code, runs, help: HELP});
      });
    }
  };
})();

// ---------- views ----------
const key = (id, i) => id + '-' + (i + 1);
const starsTxt = n => n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '☆☆☆';
const lessonStars = id => P[id].missions.reduce((t, m, i) => t + (data.stars[key(id, i)] || 0), 0);
let mi = 0;   // current mission
function firstOpen(id){ const i = P[id].missions.findIndex((m, k) => !data.stars[key(id, k)]); return i < 0 ? 0 : i }

function render(){
  const L = P[LID], m = L.missions[mi], k = key(LID, mi), got = data.stars[k] || 0, tries = data.tries[k] || 0;
  const total = L.missions.length * 3, have = lessonStars(LID), next = IDS[IDS.indexOf(LID) + 1];
  document.title = 'Code it: Lesson ' + LID + ' ' + title(LID) + ' · AP CSP | CyberTeaches';
  app.innerHTML = `<p class="pcrumbs"><a href="../#L${LID}">← Lesson ${LID}</a>${IDS.map(id => { const s = lessonStars(id), all = P[id].missions.length * 3;
      return `<a href="?l=${id}" class="${id === LID ? 'on' : ''}${s === all ? ' full' : ''}" title="${esc(title(id))}: ${s} of ${all} stars">${id}${s ? ' ★' : ''}</a>` }).join('')}</p>
    <section class="phero" style="--pu:#D97E16"><div><span class="label" style="color:#FFE3BF">AP CSP · Code it · Lesson ${LID}</span>
      <h1>💻 ${esc(title(LID))}<small>${esc(L.intro)}</small></h1></div>
      <div class="pmeter" style="grid-template-columns:1fr 1fr"><div><b>${have}/${total}</b><span>stars</span></div><div><b>${L.missions.filter((x, i) => data.stars[key(LID, i)]).length}/${L.missions.length}</b><span>missions</span></div></div></section>
    ${Cloud && Cloud.enabled && Cloud.ready && !Cloud.user ? `<p class="note">You are not signed in, so your stars are saved only in this browser. <a href="../../?next=apcsp">Sign in and join your class</a> so your teacher sees them.</p>` : ''}
    <nav class="mtabs" aria-label="Missions">${L.missions.map((x, i) => { const s = data.stars[key(LID, i)] || 0;
      return `<button class="mtab${i === mi ? ' on' : ''}${s ? ' done' : ''}" data-m="${i}" ${i === mi ? 'aria-current="step"' : ''}><span>Mission ${i + 1}</span><b>${esc(x.t)}</b><i>${starsTxt(s)}</i></button>` }).join('')}</nav>
    <div class="card mission">
      <div class="mhead"><h2>Mission ${mi + 1}: ${esc(m.t)}</h2>${got ? `<span class="mstars" title="${got} stars">${starsTxt(got)}</span>` : ''}</div>
      <p class="mtask">${m.task}</p>
      ${L.ap && mi === 0 ? `<details class="apbox"><summary>See it in AP pseudocode</summary><pre>${esc(L.ap)}</pre><p class="muted">The AP exam writes code like this. In Python, ← is =, DISPLAY is print, and lists start at position 0 instead of 1.</p></details>` : ''}
      <div class="ide">
        <div class="idecode"><div class="pybar"><span>🐍 mission${mi + 1}.py</span><span class="spacer"></span><button type="button" class="btn small" id="resetBtn" title="Start over with the starter code">↺ Reset</button></div>
          <div class="edwrap"><pre class="gutter" id="gutter" aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your Python code"></textarea></div></div>
        <div class="ideside">
          <label class="pf"><span>Input for Run (one line per <code>input()</code>)</span><textarea id="inputs" rows="3" spellcheck="false">${esc((m.runs[0] && m.runs[0].in || []).join('\n'))}</textarea></label>
          <div class="runrow"><button type="button" class="btn" id="runBtn">▶ Run</button><button type="button" class="btn primary" id="checkBtn">✔ Check my code</button></div>
          <div class="pf"><span>Output</span><pre class="pyout" id="out" aria-live="polite">Press Run to try your code, then Check when you think it works.</pre></div>
          <div id="fb" aria-live="polite"></div>
        </div></div>
      <div class="mhelp">${tries >= 1 && !got ? `<details class="hint" ${tries >= 2 ? 'open' : ''}><summary>💡 Hint</summary><p><code>${esc(m.hint)}</code></p></details>` : ''}
        ${(tries >= 3 || data.sol[k]) && m.sol ? `<details class="hint" id="solBox"><summary>👀 Show a solution${got ? '' : ' (you will get 1 star for this mission)'}</summary><pre class="codeshot">${esc(m.sol)}</pre></details>` : ''}</div>
    </div>
    <div class="pfoot"><span class="saved" id="savedNote" aria-live="polite"></span><span class="spacer"></span>
      ${mi > 0 ? `<button class="btn" data-m="${mi - 1}">← Mission ${mi}</button>` : ''}
      ${mi < L.missions.length - 1 ? `<button class="btn${got ? ' primary' : ''}" data-m="${mi + 1}">Mission ${mi + 2} →</button>` : next ? `<a class="btn${have === total ? ' primary' : ''}" href="?l=${next}">Next lesson: ${next} →</a>` : ''}
      <a class="btn" href="../#L${LID}">Back to the lesson</a></div>`;
  bind(m, k);
}

function bind(m, k){
  $$('[data-m]').forEach(b => b.onclick = () => { mi = +b.dataset.m; render(); scrollTo(0, 0) });
  const ta = $('#code'), gut = $('#gutter');
  ta.value = data.code[k] != null ? data.code[k] : m.start;
  const paint = () => { gut.textContent = Array.from({length: ta.value.split('\n').length}, (_, i) => i + 1).join('\n') };
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.max(260, ta.scrollHeight + 6) + 'px'; gut.style.height = ta.style.height };
  ta.addEventListener('input', () => { data.code[k] = ta.value; paint(); fit(); save() });
  ta.addEventListener('keydown', e => {
    if(e.key === 'Tab' && !e.shiftKey){ e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) }
    else if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); $('#runBtn').click() }
    else if(e.key === 'Enter'){ const b = ta.value.slice(0, ta.selectionStart), line = b.slice(b.lastIndexOf('\n') + 1);
      let ind = line.match(/^ */)[0]; if(/:\s*(#.*)?$/.test(line)) ind += '    '; e.preventDefault(); ta.setRangeText('\n' + ind, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) }
  });
  paint(); setTimeout(fit, 0); PY.warm();
  $('#resetBtn').onclick = () => { if(!confirm('Start over with the starter code?')) return; delete data.code[k]; save(); render() };
  const sb = $('#solBox'); if(sb) sb.addEventListener('toggle', () => { if(sb.open && !data.sol[k]){ data.sol[k] = true; save() } });
  const out = $('#out'), fb = $('#fb'), runBtn = $('#runBtn'), checkBtn = $('#checkBtn');
  const busy = on => { runBtn.disabled = checkBtn.disabled = on };
  const loading = () => PY.loaded ? 'Running…' : 'Loading Python (first time only, about 10 seconds)…';
  runBtn.onclick = async () => {
    busy(true); fb.innerHTML = ''; out.className = 'pyout'; out.textContent = loading();
    const lines = $('#inputs').value.replace(/\r/g, '').split('\n'); while(lines.length && lines[lines.length - 1] === '') lines.pop();
    const r = await PY.run(ta.value, [{in: lines, test: ''}]); busy(false);
    out.className = 'pyout' + (r.ok ? '' : ' err');
    out.textContent = (r.out || '') + (r.error ? (r.out && !r.out.endsWith('\n') ? '\n' : '') + '⚠ ' + r.error : '') || '(Your program ran but did not print anything.)';
  };
  checkBtn.onclick = async () => {
    busy(true); out.className = 'pyout'; out.textContent = loading(); fb.innerHTML = '';
    const r = await PY.run(ta.value, m.runs); busy(false);
    out.className = 'pyout' + (r.ok ? '' : ' err');
    const inp = r.inputs && r.inputs.length ? ` <small class="muted">(tested with input: ${r.inputs.map(esc).join(', ')})</small>` : '';
    out.textContent = (r.out || '') + (r.error ? (r.out && !r.out.endsWith('\n') ? '\n' : '') + '⚠ ' + r.error : '') || '(no output)';
    if(r.ok){
      const tries = (data.tries[k] || 0) + 1, earned = data.sol[k] ? 1 : tries === 1 ? 3 : tries <= 3 ? 2 : 1;
      if(earned > (data.stars[k] || 0)) data.stars[k] = earned;
      data.tries[k] = tries; save(true);
      fb.innerHTML = `<div class="fbok">🎉 <b>Mission complete!</b> ${starsTxt(data.stars[k])}${earned === 3 ? ' First try!' : ''}</div>`;
      sparkle();
      setTimeout(() => { const y = scrollY; render(); scrollTo(0, y); const f = $('#fb'); if(f) f.innerHTML = `<div class="fbok">🎉 <b>Mission complete!</b> ${starsTxt(data.stars[k])}</div>` }, 1400);
    } else {
      if(!data.stars[k]) data.tries[k] = (data.tries[k] || 0) + 1; save();
      fb.innerHTML = `<div class="fbno">${r.error ? '⚠ Your code stopped with an error. Read the message in the output, fix that line, and check again.' : '🔍 ' + esc(r.fail || 'Not quite yet.')}${inp}</div>`;
      if(!data.stars[k] && (data.tries[k] === 1 || data.tries[k] === 3)){ const y = scrollY, keep = fb.innerHTML, o = out.textContent, oc = out.className; render(); scrollTo(0, y); $('#fb').innerHTML = keep; $('#out').textContent = o; $('#out').className = oc }
    }
  };
}
function sparkle(){
  const b = document.createElement('div'); b.className = 'confetti'; b.setAttribute('aria-hidden', 'true');
  b.innerHTML = Array.from({length: 24}, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .3}s;background:${['#E9B21B', '#2E9363', '#3B5BDB', '#D97E16', '#C2417A'][i % 5]}"></i>`).join('');
  document.body.appendChild(b); setTimeout(() => b.remove(), 1800);
}

// ---------- sign-in ----------
let lastUid = null;
if(Cloud) Cloud.onChange(c => {
  const u = c.user, who = $('#who');
  if(u && c.profile && lastUid !== u.uid){
    lastUid = u.uid;
    if(data.owner && data.owner !== u.uid) data = {stars: {}, code: {}, tries: {}, sol: {}};
    const r = c.profile.cspPractice || {}; let more = false;
    Object.entries(r.stars || {}).forEach(([k, s]) => { if((data.stars[k] || 0) < s) data.stars[k] = s });
    Object.entries(r.code || {}).forEach(([k, v]) => { if(data.code[k] == null) data.code[k] = v });
    Object.entries(data.stars).forEach(([k, s]) => { if(((r.stars || {})[k] || 0) < s) more = true });
    data.owner = u.uid; saveLocal(); if(more){ dirty = true; push() }
    render();
  }
  if(!u && lastUid){ lastUid = null; data = {stars: {}, code: {}, tries: {}, sol: {}}; saveLocal(); render() }
  if(who){ who.innerHTML = '';
    if(u) who.insertAdjacentHTML('beforeend', `<span>👤 ${esc(u.displayName || (Cloud.isStudentLogin(u) ? 'Student' : u.email || 'Signed in'))}</span>`);
    else if(c.ready) who.insertAdjacentHTML('beforeend', `<a class="btn small" href="../../?next=apcsp">Sign in to save</a>`); }
});
mi = Math.min(+(params.get('m') || 0) || firstOpen(LID), P[LID].missions.length - 1);
render();
})();
