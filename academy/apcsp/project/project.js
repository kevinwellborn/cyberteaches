// AP CSP Classroom Edition: Create Performance Task Project Workspace (academy/apcsp/project/).
// Students plan their program, write and run Python in the browser (or paste code from another tool), check the six
// program requirements, prepare the four Personalized Project Reference code segments, check their video and practice
// the exam-day written responses about their own code. All writing on this page is original CyberTeaches text.
// The same page runs every course project (projects.js, ?p=u1 ... u5, cap): unit projects have three steps (brief and
// plan, build with tasks, check and reflect); the capstone (?p=cap) has the seven Create task steps.
// Saved in this browser (localStorage) and, when signed in, to users/{uid}.cspProjects.{id} and, in a class, to
// classes/{code}/students/{uid}.cspProjects.{id} so the teacher can see it (academy/apcsp/teacher-tab.js, "Course projects").
(function(){
'use strict';
const Cloud = window.Cloud, CSPC = window.CSPC;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const app = $('#app');
const KEY = 'cyberteaches:apcsp:projects';
const PID = new URLSearchParams(location.search).get('p') || 'cap';
const PROJ = CSPC.project(PID) || CSPC.project('cap'), CAP = !!PROJ.capstone;
const MAXCODE = CAP ? 60000 : 20000;

const START = `# My Create task program:
# Purpose:
# Credits: name any code, pictures or data you did not make yourself (including code from AI tools),
# or write "All code written by me."

# 1. Make your list here.


# 2. Write your procedure here: def name(parameter): with a loop and an if inside.


# 3. Get input, call your procedure and show the output.

`;
const START_INPUTS = '';

// ---------- the steps ----------
const STEPS = !CAP ? [
  ['plan', '1', 'Brief and plan', 'What you build and why'],
  ['code', '2', 'Build', 'Tasks, code and run'],
  ['reflect', '3', 'Check and reflect', 'Requirements and a written question']
] : [
  ['plan', '1', 'Plan', 'Purpose, input, output, list and procedure'],
  ['code', '2', 'Build', 'Write and run your program'],
  ['check', '3', 'Requirements', 'The six things your code must have'],
  ['ppr', '4', 'Project Reference', 'Your four code screenshots'],
  ['video', '5', 'Video', 'Record your program running'],
  ['write', '6', 'Written practice', 'Answer questions about your own code'],
  ['submit', '7', 'Submit', 'Final checklist and code PDF']
];
const PLAN = [
  ['title', 'Program name', 'For example: Reading Goal Tracker', 1],
  ['purpose', 'Purpose: why does your program exist? What problem does it solve or what interest does it serve?', 'My program helps ___ because ___.', 3],
  ['users', 'Who will use it?', 'Students who ___', 2],
  ['input', 'Input: what does the user (or a file or a device) give the program?', 'The user types ___', 2],
  ['output', 'Output: what does the program show, and how does it depend on the input?', 'The program displays ___ based on ___', 2],
  ['list', 'Your list: what will it store, and how does it make the program easier to write or change?', 'My list ___ stores ___. Without it I would need ___', 3],
  ['proc', 'Your procedure: name and parameter(s). What job does it do?', 'def ___(___): it ___', 2],
  ['algo', 'The algorithm inside your procedure: where is the sequencing, the selection (if) and the iteration (loop)?', 'First it ___. It loops over ___. Inside the loop, if ___ then ___', 4],
  ['tests', 'Two test cases: two different arguments for your procedure and the result you expect for each', 'Call 1: ___ should give ___. Call 2: ___ should give ___', 3],
  ['partner', 'Partner (optional): who helped you plan or write the code?', 'Name, or "I worked alone"', 1]
];
const REQS = [
  ['input', 'Input', 'The program gets input from a user, a device, a file or online data.'],
  ['list', 'A list', 'A list (or other collection) stores data that the program uses, and makes the program easier to write or change.'],
  ['proc', 'A procedure with a parameter', 'You wrote a procedure (a def in Python) with a name and at least one parameter.'],
  ['algo', 'An algorithm with sequencing, selection and iteration', 'Inside that procedure: steps in order, an if, and a loop.'],
  ['call', 'A call to your procedure', 'Your program calls the procedure you wrote.'],
  ['output', 'Output based on the input', 'The program shows text, a picture, a sound or movement that depends on the input.']
];
const PPR = [
  ['p1', 'i. Your procedure', 'The whole procedure you wrote, from its first line (the name and parameter) to its last line. It shows the algorithm with sequencing, selection and iteration.'],
  ['p2', 'ii. Where you call it', 'The line (or lines) where your program calls that procedure.'],
  ['p3', 'iii. Data going into your list', 'The code that stores data in your list (creating it with values, or adding values to it).'],
  ['p4', 'iv. Your list being used', 'The code that uses the data in your list to do part of the program\'s job.']
];
const VIDEO = [
  'It shows someone giving input to the program.',
  'It shows the program working with that input (at least one important feature).',
  'It shows the output that comes from that input.',
  'It is 1 minute long or less.',
  'The file is 30 MB or less, saved as .mp4, .wmv, .avi or .mov.',
  'There is no voice or narration (text captions are fine).',
  'Nothing in it shows who I am: no name, face, school or email.'
];
const WRITE = !CAP ? (PROJ.write || []).map(([t, q, f], i) => ['w' + i, t, q, f]) : [
  ['w1', 'Written Response 1 · Design and purpose',
    'Describe the group of people your program is for. Then explain one way you changed your program while you were building it because of testing or feedback, and why.',
    'My program is for ___. While building it, I tested ___ and found ___, so I changed ___ because ___.'],
  ['w2a', 'Written Response 2(a) · Your algorithm',
    'Look at your procedure in your Project Reference. Explain in detailed steps how its algorithm works, so another student could write it. Say where it uses selection and where it uses iteration.',
    'First, my procedure ___. Then it loops over ___ (iteration). Each time, it checks IF ___ (selection), and when that is true it ___. At the end it ___.'],
  ['w2b', 'Written Response 2(b) · Errors and testing',
    'Describe two calls to your procedure with different arguments that make different parts of its code run. For each call, give the argument, explain which part of the code runs, and say what result you expect.',
    'In the first call, the argument is ___, so ___ runs and the result is ___. In the second call, the argument is ___, so ___ runs instead and the result is ___.'],
  ['w2c', 'Written Response 2(c) · Your list and your procedure',
    'Explain how your list manages complexity in your program: how would your code have to be written without the list? Then explain how the parameter of your procedure lets it be used in more than one way.',
    'My list ___ stores ___. Without it, I would need ___, and changing the program would mean ___. The parameter ___ lets my procedure ___ for different values, for example ___.']
];

// ---------- data ----------
const blank = () => CAP ? {lang: 'python', tool: '', plan: {}, code: START, inputs: START_INPUTS, reqs: {}, ppr: {}, video: [], wr: {}, step: 'plan'}
  : {lang: 'python', plan: {}, code: PROJ.code, inputs: PROJ.inputs || '', reqs: {}, wr: {}, step: 'plan'};
let store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch(e){ return {} } })();
store.projects = store.projects || {};
let data = Object.assign(blank(), store.projects[PROJ.id] || {});
let cloudTimer = null, dirty = false, saveState = '';
const writeStore = () => { try { store.projects[PROJ.id] = data; localStorage.setItem(KEY, JSON.stringify(store)) } catch(e){} };
const saveLocal = () => { data.at = Date.now(); writeStore() };
const inClass = () => !!(Cloud && Cloud.user && Cloud.profile && Cloud.profile.classCode);
function packed(){
  const st = status(), base = {lang: data.lang, plan: data.plan, code: String(data.code || '').slice(0, MAXCODE), inputs: String(data.inputs || '').slice(0, 2000),
    reqs: data.reqs, wr: data.wr, log: String(data.log || '').slice(0, 4000), submitted: !!data.submitted, status: st, at: data.at || Date.now()};
  if(!CAP) return {...base, lastOut: String(data.lastOut || '').slice(0, 3000)};
  return {...base, tool: String(data.tool || '').slice(0, 80), ppr: data.ppr, video: data.video};
}
function save(soon){
  saveLocal(); dirty = true; clearTimeout(cloudTimer);
  setSaved();
  if(!(Cloud && Cloud.user && Cloud.db)) return;
  cloudTimer = setTimeout(pushCloud, soon ? 200 : 4000);
}
async function pushCloud(){
  if(!dirty || !(Cloud && Cloud.user && Cloud.db)) return;
  dirty = false; saveState = 'saving'; setSaved();
  const p = packed(), u = Cloud.user, fs = firebase.firestore;
  const base = {name: u.displayName || (Cloud.isStudentLogin && Cloud.isStudentLogin(u) ? 'Student' : u.email) || 'Student', updatedAt: fs.FieldValue.serverTimestamp()};
  try {
    const row = {cspProjects: {[PROJ.id]: p}};
    await Cloud.db.collection('users').doc(u.uid).set(row, {merge: true});
    const cc = Cloud.profile && Cloud.profile.classCode;
    if(cc) await Cloud.db.collection('classes').doc(cc).collection('students').doc(u.uid).set({...base, ...row}, {merge: true});
    Cloud.profile = {...Cloud.profile, cspProjects: {...((Cloud.profile || {}).cspProjects || {}), [PROJ.id]: p}};
    saveState = 'saved';
  } catch(e){ console.error('Could not save the project', e); dirty = true; saveState = 'error' }
  setSaved();
}
addEventListener('pagehide', () => { if(dirty) pushCloud() });
function setSaved(){
  const n = $('#savedNote'); if(!n) return;
  const signed = Cloud && Cloud.user;
  n.textContent = !signed ? 'Saved in this browser. Sign in to save to your account.'
    : saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Could not save to your account. Check your internet; your work is still saved in this browser.'
    : dirty ? 'Saved in this browser…' : inClass() ? 'Saved to your account. Your teacher can see it.' : 'Saved to your account.';
  n.className = 'saved' + (saveState === 'error' ? ' bad' : '');
}

// ---------- code analysis (Python) ----------
const stripComment = line => { let q = null; for(let i = 0; i < line.length; i++){ const ch = line[i];
  if(q){ if(ch === '\\'){ i++; continue } if(ch === q) q = null } else if(ch === '"' || ch === "'") q = ch; else if(ch === '#') return line.slice(0, i) } return line };
const codeLines = () => String(data.code || '').replace(/\r\n?/g, '\n').split('\n');
function procs(){
  // Every def with at least one parameter: {name, params, start, end, body (array of lines)}
  const L = codeLines(), out = [];
  L.forEach((ln, i) => {
    const m = stripComment(ln).match(/^(\s*)def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:/); if(!m) return;
    const ind = m[1].length, params = m[3].split(',').map(s => s.trim().split(/[=:]/)[0].trim()).filter(p => p && p !== 'self');
    let end = i;
    for(let j = i + 1; j < L.length; j++){ const t = stripComment(L[j]); if(!t.trim()) continue; if(t.match(/^\s*/)[0].length <= ind) break; end = j }
    out.push({name: m[2], params, start: i, end, body: L.slice(i, end + 1)});
  });
  return out;
}
function analyze(){
  if(data.lang !== 'python') return null;
  const L = codeLines(), code = L.map(stripComment).join('\n');
  const ps = procs(), withParam = ps.filter(p => p.params.length);
  const algoP = withParam.find(p => { const b = p.body.slice(1).map(stripComment).join('\n'); return /^\s*(if|elif)\b/m.test(b) && /^\s*(for|while)\b/m.test(b) });
  const best = algoP || withParam[0];
  const called = best ? L.some((ln, i) => (i < best.start || i > best.end) && new RegExp('\\b' + best.name + '\\s*\\(').test(stripComment(ln))) : false;
  return {
    input: /\binput\s*\(|\bopen\s*\(|\bcsv\.|\brequests\.|\bjson\.load/.test(code),
    list: /=\s*\[|\blist\s*\(|\.append\s*\(|=\s*\{/.test(code),
    proc: withParam.length > 0,
    algo: !!algoP,
    call: called,
    output: /\bprint\s*\(|\bplt\.|\bturtle\b/.test(code),
    best, ps
  };
}
// Suggested Project Reference segments from the code (the student can change them).
function suggestPPR(){
  const a = analyze(); if(!a || !a.best) return {};
  const L = codeLines(), b = a.best, clean = arr => arr.map(stripComment).map(s => s.replace(/\s+$/, '')).filter(s => s.trim()).join('\n');
  const outside = L.map((ln, i) => [ln, i]).filter(([, i]) => i < b.start || i > b.end);
  const callLines = outside.filter(([ln]) => new RegExp('\\b' + b.name + '\\s*\\(').test(stripComment(ln))).map(([ln]) => ln);
  const listName = (code => { const m = code.match(/^\s*([A-Za-z_]\w*)\s*=\s*\[/m) || code.match(/^\s*([A-Za-z_]\w*)\.append\s*\(/m); return m ? m[1] : null })(L.map(stripComment).join('\n'));
  let into = [], use = [];
  if(listName){
    const re = new RegExp('\\b' + listName + '\\b');
    L.forEach((ln, i) => { const t = stripComment(ln); if(!re.test(t)) return;
      if(new RegExp('^\\s*' + listName + '\\s*=|' + listName + '\\.(append|insert|extend)\\s*\\(').test(t)) into.push(i); else use.push(i) });
    // Include the loop line around an append, so the screenshot shows how the list is filled.
    into = into.flatMap(i => { const ind = L[i].match(/^\s*/)[0].length; if(!ind) return [i]; for(let j = i - 1; j >= 0; j--){ const t = stripComment(L[j]); if(t.trim() && t.match(/^\s*/)[0].length < ind) return /^\s*(for|while)\b/.test(t) ? [j, i] : [i] } return [i] });
  }
  return {p1: clean(b.body), p2: clean(callLines), p3: clean([...new Set(into)].sort((x, y) => x - y).map(i => L[i])), p4: clean(use.map(i => L[i]))};
}
function reqMet(k){ const a = analyze(); if(!CAP) return !!(a && a[k]); return a ? (a[k] && data.reqs[k] !== false) || data.reqs[k] === true : data.reqs[k] === true }
const REQLIST = CAP ? REQS : REQS.filter(r => (PROJ.reqs || []).includes(r[0]));
// A unit project task is done when every code pattern matches and, for an output task, the last run without errors matches.
function taskDone(t){
  const code = codeLines().map(stripComment).join('\n');
  return (t.code || []).every(re => re.test(code)) && (!t.out || (data.lastOut != null && t.out.test(data.lastOut)));
}
const wrDone = k => String(data.wr[k] || '').trim().split(/\s+/).length >= 25;
function status(){
  const lines = codeLines().filter(l => l.trim()).length, title = String((CAP ? data.plan.title : PROJ.title) || '').slice(0, 80);
  const reqs = REQLIST.filter(r => reqMet(r[0])).length, wr = WRITE.filter(w => wrDone(w[0])).length;
  if(!CAP){ const main = PROJ.tasks.filter(t => !t.bonus);
    return {title, lines, tasks: main.filter(taskDone).length, taskTotal: main.length, reqs, reqTotal: REQLIST.length, wr, wrTotal: WRITE.length, done: !!data.submitted} }
  return {title, lines, reqs, reqTotal: 6, ppr: PPR.filter(p => String(data.ppr[p[0]] || '').trim()).length,
    video: (data.video || []).filter(Boolean).length, wr, wrTotal: WRITE.length, done: !!data.submitted};
}

// ---------- Python in the browser (Pyodide in a Web Worker) ----------
// Each input() call reads the next line of the "Input" box. Code that runs too long is stopped by ending the worker.
const PY = (() => {
  const URL0 = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const SRC = `importScripts('${URL0}pyodide.js');
const ready = loadPyodide({indexURL: '${URL0}'}).then(p => { p.runPython(PRE); postMessage({ready: true}); return p }, e => { postMessage({ready: false, error: String(e && e.message || e)}); throw e });
const PRE = 'import os, warnings\\nos.environ["MPLBACKEND"] = "AGG"\\nwarnings.filterwarnings("ignore")';
const SNAP = 'import sys\\n_imgs = []\\nif "matplotlib.pyplot" in sys.modules:\\n    import io, base64\\n    import matplotlib.pyplot as _plt\\n    for _n in _plt.get_fignums():\\n        _b = io.BytesIO()\\n        _plt.figure(_n).savefig(_b, format="png", dpi=90, bbox_inches="tight")\\n        _imgs.append(base64.b64encode(_b.getvalue()).decode())\\n    _plt.close("all")\\n",".join(_imgs)';
const INP = 'import builtins\\ndef _ct_input(prompt=""):\\n    print(prompt, end="")\\n    if not _ct_lines:\\n        print()\\n        raise EOFError("Your program asked for more input than you typed in the Input box. Add another line there and run it again.")\\n    v = _ct_lines.pop(0)\\n    print(v)\\n    return v\\nbuiltins.input = _ct_input';
const pics = async p => { try { const r = await p.runPythonAsync(SNAP); return r ? String(r).split(',') : [] } catch(e){ return [] } };
const last = e => { const t = String(e && e.message || e).trim().split('\\n').filter(Boolean); const l = t[t.length - 1] || 'Error'; const ln = String(e && e.message || e).match(/line (\\d+)/g); return (ln ? 'Line ' + ln[ln.length - 1].slice(5) + ': ' : '') + l };
onmessage = async ev => {
  const {id, code, inputs} = ev.data; let out = '';
  let p; try { p = await ready } catch(e){ postMessage({id, ok: false, out, error: 'Python could not load. Check your internet connection and try again.'}); return }
  p.setStdout({write: b => { out += new TextDecoder().decode(b); return b.length }}); p.setStderr({batched: s => { out += s + '\\n' }});
  const g = p.globals.get('dict')();
  try { await p.loadPackagesFromImports(code) } catch(e){}
  try {
    g.set('_ct_lines', p.toPy(inputs)); await p.runPythonAsync(INP, {globals: g});
    await p.runPythonAsync(code, {globals: g});
    postMessage({id, ok: true, out, imgs: await pics(p)});
  } catch(e){ postMessage({id, ok: false, out, imgs: await pics(p), error: last(e)}) }
  g.destroy();
};`;
  let w = null, loaded = false, seq = 0; const waits = {};
  const make = () => {
    w = new Worker(URL.createObjectURL(new Blob([SRC], {type: 'text/javascript'})));
    w.onmessage = e => { const d = e.data; if('ready' in d){ loaded = d.ready; return } const f = waits[d.id]; if(f){ delete waits[d.id]; f(d) } };
    w.onerror = () => { Object.keys(waits).forEach(k => { waits[k]({ok: false, error: 'Python could not load. Check your internet connection and try again.'}); delete waits[k] }); w = null; loaded = false };
  };
  return {
    get loaded(){ return loaded },
    warm(){ if(!w) make() },
    stop(){ if(w){ w.terminate(); w = null; loaded = false; Object.keys(waits).forEach(k => { waits[k]({ok: false, error: 'Stopped.'}); delete waits[k] }) } },
    run(code, inputs){
      if(!w) make();
      const id = ++seq, limit = loaded ? 15000 : 90000;
      return new Promise(res => {
        const t = setTimeout(() => { if(!waits[id]) return; delete waits[id]; const was = loaded; w && w.terminate(); w = null; loaded = false;
          res({ok: false, error: was ? 'Your program ran for more than 15 seconds, so it was stopped. Is there a loop that never ends?' : 'Python took too long to load. Check your internet connection and try again.'}) }, limit);
        waits[id] = d => { clearTimeout(t); res(d) };
        w.postMessage({id, code, inputs});
      });
    }
  };
})();

// ---------- rendering ----------
function stepNav(){
  const st = status(), planF = CAP ? PLAN : PROJ.plan || [];
  const done = {plan: planF.filter(p => String(data.plan[p[0]] || '').trim()).length >= (CAP ? 8 : planF.length), code: CAP ? st.lines >= 8 : st.tasks === st.taskTotal,
    check: st.reqs === 6, ppr: st.ppr === 4, video: st.video === VIDEO.length, write: st.wr === 4, submit: !!data.submitted, reflect: !!data.submitted};
  return `<nav class="psteps" aria-label="Project steps">${STEPS.map(([k, n, t, s]) => `<a href="#${k}" class="pstep${data.step === k ? ' on' : ''}${done[k] ? ' done' : ''}" ${data.step === k ? 'aria-current="step"' : ''}><span class="pn">${done[k] ? '✓' : n}</span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</nav>`;
}
function shell(inner){
  const st = status();
  const signedOut = Cloud && Cloud.enabled && Cloud.ready && !Cloud.user;
  const unit = CSPC.unitOf(PROJ.unit) || {color: '#0F7B78'};
  document.title = PROJ.title + ' · AP CSP Course Project | CyberTeaches';
  app.innerHTML = `<p class="pcrumbs"><a href="../#home">← AP CSP Classroom Edition</a> · ${CSPC.PROJECTS.map(x => `<a href="?p=${x.id}" class="${x.id === PROJ.id ? 'on' : ''}" title="${esc(x.title)}">${x.icon} ${x.capstone ? 'Capstone' : 'U' + x.id.slice(1).toUpperCase()}</a>`).join('')}</p>
    <section class="phero" style="--pu:${unit.color}"><div><span class="label" style="color:#CFEFF0">AP CSP · ${CAP ? 'Unit 6 · Final project' : 'Unit ' + PROJ.unit + ' project · after Lesson ' + PROJ.after}</span>
      <h1>${PROJ.icon} ${CAP ? 'Create Task Capstone' : esc(PROJ.title)}<small>${CAP ? 'Plan, build, test and get ready to submit your own program' : esc(PROJ.tagline)}</small></h1>
      <p>${CAP ? 'This is where you do your AP Create performance task project, using everything from the unit projects. Work through the seven steps. Everything you type is saved as you go.' : 'Skills: ' + PROJ.skills.map(esc).join(' · ')}</p></div>
      <div class="pmeter">${CAP ? `<div><b>${st.reqs}/6</b><span>requirements</span></div><div><b>${st.ppr}/4</b><span>code segments</span></div><div><b>${st.wr}/4</b><span>written answers</span></div>`
        : `<div><b>${st.tasks}/${st.taskTotal}</b><span>tasks</span></div><div><b>${st.reqs}/${st.reqTotal}</b><span>Create task skills</span></div><div><b>${st.wr}/${st.wrTotal}</b><span>written</span></div>`}</div></section>
    ${signedOut ? `<p class="note">You are not signed in, so your project is saved only in this browser. <a href="../../?next=apcsp">Sign in and join your class</a> so your work is saved to your account and your teacher can see it.</p>` : ''}
    ${CAP ? `<p class="note rules"><b>📌 AP rules to remember.</b> You may plan and write the program code with a partner, but your video and your Project Reference must be your own work. You may use code from other people or AI tools only if you understand it and credit it in a comment. Once your teacher starts the official task, your teacher can't help you write or fix your code. Always follow the current College Board directions; you submit the real task in the AP Digital Portfolio, not on this site.</p>` : ''}
    ${stepNav()}
    <div class="pbody">${inner}</div>
    <div class="pfoot"><span class="saved" id="savedNote" aria-live="polite"></span><span class="spacer"></span>${prevNext()}</div>`;
  setSaved();
}
function prevNext(){
  const i = STEPS.findIndex(s => s[0] === data.step), p = STEPS[i - 1], n = STEPS[i + 1];
  return `${p ? `<a class="btn" href="#${p[0]}">← ${p[2]}</a>` : ''}${n ? `<a class="btn primary" href="#${n[0]}">Next: ${n[2]} →</a>` : ''}`;
}
const field = (k, label, ph, rows, val, attrs = '') => `<label class="pf"><span>${label}</span>${rows > 1
  ? `<textarea data-k="${k}" rows="${rows}" placeholder="${esc(ph)}" maxlength="2000" ${attrs}>${esc(val)}</textarea>`
  : `<input data-k="${k}" placeholder="${esc(ph)}" maxlength="120" value="${esc(val)}" ${attrs}>`}</label>`;
function bindFields(obj, after){
  $$('.pbody [data-k]').forEach(el => el.addEventListener('input', () => { obj()[el.dataset.k] = el.value; save(); if(after) after(el) }));
}

function renderPlan(){
  if(!CAP) return renderBrief();
  shell(`<div class="card"><h2>1 · Plan your program</h2>
    <p class="muted">Pick an idea that matters to you and keep it small. A small program that meets every requirement beats a big one that isn't finished. Need ideas? A quiz on a topic you love, a workout or reading tracker, a budget helper, a grade calculator, a recipe scaler, a simple game with a high-score list.</p>
    <div class="pgrid">${PLAN.map(([k, l, ph, r]) => field(k, l, ph, r, data.plan[k] || '')).join('')}</div>
    <p class="tip">💡 Look at the six requirements in step 3 while you plan, so your idea has a natural place for a list, a procedure with a parameter, a loop and an if.</p></div>`);
  bindFields(() => data.plan);
}

function renderBrief(){
  const others = CSPC.PROJECTS.filter(x => x.id !== PROJ.id && !x.capstone);
  shell(`<div class="card"><h2>1 · The brief</h2>${PROJ.brief}
    <p class="muted">When you finish, you will have practiced these Create task requirements: ${REQLIST.map(r => '<b>' + r[1] + '</b>').join(', ')}. Your final project in Unit 6 needs all six.</p>
    <h3 style="margin-top:14px">Plan</h3>
    <div class="pgrid">${(PROJ.plan || []).map(([k, l, ph, r]) => field(k, l, ph, r, data.plan[k] || '')).join('')}</div>
    <p class="tip">💡 Make it yours. You may change names, data and messages to fit something you care about, as long as each task still works.</p></div>`);
  bindFields(() => data.plan);
}

function tasksHTML(){
  return `<ol class="tasks">${PROJ.tasks.map((t, i) => { const ok = taskDone(t);
    return `<li class="task${ok ? ' ok' : ''}${t.bonus ? ' bonus' : ''}"><span class="tbox">${ok ? '✓' : i + 1}</span><div>${t.bonus ? '<b>⭐ Bonus.</b> ' : ''}${t.t}${t.hint && !ok ? `<details><summary>Hint</summary><code>${esc(t.hint)}</code></details>` : ''}</div></li>` }).join('')}</ol>`;
}

function renderCode(){
  const py = CAP ? data.lang === 'python' : true;
  shell(`<div class="card"><h2>2 · Build ${CAP ? 'your program' : 'it'}</h2>
    ${!CAP ? `<p class="muted">Do the tasks in order. A task gets a ✓ by itself when your code does it. Press <b>Run</b> often.</p><div id="tasks">${tasksHTML()}</div>` : ''}
    ${CAP ? `<div class="langpick" role="radiogroup" aria-label="Where you write your code">
      <label><input type="radio" name="lang" value="python" ${py ? 'checked' : ''}> Write it here in <b>Python</b></label>
      <label><input type="radio" name="lang" value="other" ${py ? '' : 'checked'}> I use another tool (Snap!, Scratch, App Lab, JavaScript, Java…)</label></div>` : ''}
    ${py ? `<p class="muted">Build in small steps: write a little, press <b>Run</b>, check the result, then add the next part. Each <code>input()</code> in your program reads the next line of the <b>Input</b> box, so type one answer per line there before you run.</p>
    <div class="ide">
      <div class="idecode"><div class="pybar"><span>🐍 main.py</span><span class="spacer"></span><span class="muted" id="lineCount"></span><button type="button" class="btn small" id="dlPy" title="Download your code as a .py file">⬇ .py</button></div>
        <div class="edwrap"><pre class="gutter" id="gutter" aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your Python program" maxlength="${MAXCODE}"></textarea></div></div>
      <div class="ideside">
        <label class="pf"><span>Input (one line for each <code>input()</code>)</span><textarea id="inputs" rows="4" spellcheck="false">${esc(data.inputs || '')}</textarea></label>
        <div class="runrow"><button type="button" class="btn primary" id="runBtn">▶ Run</button><button type="button" class="btn" id="stopBtn" hidden>■ Stop</button></div>
        <div class="pf"><span>Output</span><pre class="pyout" id="out" aria-live="polite">Press Run to see your program's output.</pre><div class="pyimgs" id="imgs"></div></div>
      </div></div>
    <p class="tip">💡 Python here can use lists, loops, functions (def), <code>random</code>, <code>math</code> and even charts with <code>matplotlib</code>. Tab adds 4 spaces; Ctrl+Enter runs.</p>`
    : `<label class="pf"><span>Which tool or language?</span><input id="tool" maxlength="80" placeholder="For example: Snap!, Code.org App Lab, Scratch" value="${esc(data.tool || '')}"></label>
    <p class="muted">Keep building in your tool. Paste a copy of your code here (or a text export of your blocks) every time you finish a checkpoint, so your work and your teacher's view stay up to date, and so you can use it in the next steps.</p>
    <label class="pf"><span>Your program code</span><textarea id="code" class="mono" rows="18" spellcheck="false" maxlength="${MAXCODE}">${esc(data.code === START ? '' : data.code)}</textarea></label>`}
    ${CAP ? `<h3 style="margin-top:18px">Checkpoint log</h3>
    <p class="muted">After each work session, write one line: what you built, what you tested, and what is next. It helps you on Written Response 1 and shows your teacher your progress.</p>
    <label class="pf"><span>My checkpoints</span><textarea id="log" rows="5" maxlength="4000" placeholder="Dec 12: made the scores list and the input loop. Tested with 3 scores, works. Next: write the procedure.">${esc(data.log || '')}</textarea></label>` : `<p style="margin-top:12px"><button class="btn small" id="resetCode">↺ Start over with the starter code</button></p>`}</div>`);
  $$('input[name=lang]').forEach(r => r.onchange = () => { data.lang = r.value; if(r.value === 'other' && data.code === START) data.code = ''; if(r.value === 'python' && !data.code) data.code = START; save(); render() });
  const ta = $('#code');
  if($('#log')) $('#log').oninput = e => { data.log = e.target.value; save() };
  const tasks = () => { const t = $('#tasks'); if(t) t.innerHTML = tasksHTML() };
  if($('#resetCode')) $('#resetCode').onclick = () => { if(!confirm('Replace your code with the starter code? Your changes will be lost.')) return; data.code = PROJ.code; data.lastOut = null; save(); render() };
  if(!py){ ta.oninput = () => { data.code = ta.value; save() }; $('#tool').oninput = e => { data.tool = e.target.value; save() }; return }
  ta.value = data.code || '';
  const gut = $('#gutter');
  const paint = () => { const n = ta.value.split('\n').length; gut.textContent = Array.from({length: n}, (_, i) => i + 1).join('\n'); $('#lineCount').textContent = plural(ta.value.split('\n').filter(l => l.trim()).length, 'line') };
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.max(380, ta.scrollHeight + 6) + 'px'; gut.style.height = ta.style.height };
  let tt = null;
  ta.addEventListener('input', () => { data.code = ta.value; paint(); fit(); save(); clearTimeout(tt); tt = setTimeout(tasks, 400) });
  ta.addEventListener('keydown', e => {
    if(e.key === 'Tab' && !e.shiftKey){ e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) }
    else if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); $('#runBtn').click() }
    else if(e.key === 'Enter'){ const b = ta.value.slice(0, ta.selectionStart), line = b.slice(b.lastIndexOf('\n') + 1);
      let ind = line.match(/^ */)[0]; if(/:\s*$/.test(stripComment(line))) ind += '    '; e.preventDefault(); ta.setRangeText('\n' + ind, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) }
  });
  paint(); setTimeout(fit, 0); PY.warm();
  $('#inputs').oninput = e => { data.inputs = e.target.value; save() };
  $('#dlPy').onclick = () => download((data.plan.title || 'main').replace(/[^\w-]+/g, '_') + '.py', data.code, 'text/x-python');
  const out = $('#out'), imgs = $('#imgs'), runBtn = $('#runBtn'), stopBtn = $('#stopBtn');
  stopBtn.onclick = () => PY.stop();
  runBtn.onclick = async () => {
    runBtn.disabled = true; stopBtn.hidden = false; out.className = 'pyout'; imgs.innerHTML = '';
    out.textContent = PY.loaded ? 'Running…' : 'Loading Python (first time only, about 10 seconds)…';
    const lines = String(data.inputs || '').replace(/\r/g, '').split('\n'); while(lines.length && lines[lines.length - 1] === '') lines.pop();
    const r = await PY.run(ta.value, lines);
    runBtn.disabled = false; stopBtn.hidden = true;
    out.className = 'pyout' + (r.ok ? '' : ' err');
    out.textContent = (r.out || '') + (r.error ? (r.out && !r.out.endsWith('\n') ? '\n' : '') + '⚠ ' + r.error : '') || '(Your program ran but did not print anything.)';
    imgs.innerHTML = (r.imgs || []).filter(Boolean).map(b => `<img alt="Chart made by your program" src="data:image/png;base64,${b}">`).join('');
    if(r.ok){ data.lastOut = r.out || ''; save() } tasks();
  };
}

function renderCheck(){
  const a = analyze();
  shell(`<div class="card"><h2>3 · Check the six program requirements</h2>
    <p class="muted">${a ? 'The checker reads your Python code and marks what it finds. It is a helper, not a grade: read each line and make sure it is really true for your program. If it missed something you have, tick the box yourself.' : 'Tick each requirement when your program has it. Ask yourself the question in each row and point to the exact lines in your code.'}</p>
    <div class="reqs">${REQS.map(([k, t, d]) => { const auto = a ? a[k] : null, on = reqMet(k);
      return `<label class="req${on ? ' ok' : ''}"><input type="checkbox" data-r="${k}" ${on ? 'checked' : ''}><span class="rt"><b>${t}</b><small>${d}</small>${a ? `<em class="${auto ? 'found' : 'miss'}">${auto ? '✓ Found in your code' + (k === 'proc' || k === 'algo' || k === 'call' ? (a.best ? ': ' + esc(a.best.name) + '(' + esc(a.best.params.join(', ')) + ')' : '') : '') : '✗ Not found yet: ' + esc(HINT[k])}</em>` : ''}</span></label>` }).join('')}</div>
    ${a && a.ps.length > 1 ? `<p class="tip">You wrote ${a.ps.length} procedures. For the Project Reference, choose the one that has a parameter, a loop and an if${a.best ? ` (the checker picked <b>${esc(a.best.name)}</b>)` : ''}.</p>` : ''}
    <h3 style="margin-top:16px">Self-check questions</h3>
    <ul class="selfq"><li>Does the <b>output change</b> when the input changes? Run it twice with different input.</li><li>If you took the list away, would the program be <b>harder to write or change</b>? (A list you never use doesn't count.)</li><li>Does the <b>parameter</b> change what the procedure does? (A parameter you never use doesn't count.)</li><li>Did you <b>credit</b> every piece of code, picture or data you didn't make, in a comment?</li></ul></div>`);
  $$('[data-r]').forEach(cb => cb.onchange = () => { const auto = a ? a[cb.dataset.r] : false; data.reqs[cb.dataset.r] = cb.checked === auto ? undefined : cb.checked; if(data.reqs[cb.dataset.r] === undefined) delete data.reqs[cb.dataset.r]; save(); render() });
}
const HINT = {input: 'use input() to ask the user for something', list: 'make a list, for example scores = [] and scores.append(x)', proc: 'write a def with a parameter, for example def count_passing(score_list, passing):',
  algo: 'inside your def, use a loop (for or while) and an if', call: 'call your procedure somewhere outside the def', output: 'use print() to show a result that depends on the input'};

function renderPPR(){
  const sug = suggestPPR(), have = PPR.some(p => String(data.ppr[p[0]] || '').trim());
  shell(`<div class="card"><h2>4 · Your Personalized Project Reference</h2>
    <p class="muted">For the real task you take <b>four screenshots of your own code</b> and upload them. On exam day you get them back to look at while you answer the written questions. Put each code segment in its box below (no comments, no credits), check that the text is big and easy to read, then take a screenshot of each picture card.</p>
    ${data.lang === 'python' && Object.values(sug).some(Boolean) ? `<p><button class="btn" id="fillPPR">✨ ${have ? 'Fill the boxes again from my code' : 'Fill the boxes from my code'}</button> <small class="muted">You can change anything after.</small></p>` : ''}
    <div class="pprs">${PPR.map(([k, t, d]) => `<div class="ppr"><label class="pf"><span><b>${t}</b> · ${d}</span><textarea data-k="${k}" rows="6" class="mono" spellcheck="false" maxlength="6000">${esc(data.ppr[k] || '')}</textarea></label>
      <div class="shot" id="shot-${k}"></div></div>`).join('')}</div>
    <div class="tip">📸 <b>How to take the screenshot:</b> Windows: press <b>Windows + Shift + S</b>. Mac: press <b>Cmd + Shift + 4</b>. Chromebook: <b>Ctrl + Shift + Show windows</b>. Drag around one picture card. The real Project Reference must not include comments or anything that shows who you are, and each screenshot must be readable.</div></div>`);
  const paintShot = k => { const v = String(data.ppr[k] || '').split('\n').map(stripComment).map(s => s.replace(/\s+$/, '')).filter(s => s.trim()).join('\n');
    $('#shot-' + k).innerHTML = v ? `<pre class="codeshot">${esc(v)}</pre>` : `<p class="muted">Your code picture appears here.</p>` };
  PPR.forEach(([k]) => paintShot(k));
  bindFields(() => data.ppr, el => paintShot(el.dataset.k));
  const f = $('#fillPPR'); if(f) f.onclick = () => { if(have && !confirm('Replace what is in the four boxes with segments from your code?')) return; Object.assign(data.ppr, sug); save(true); render() };
}

function renderVideo(){
  data.video = data.video || [];
  shell(`<div class="card"><h2>5 · Record your video</h2>
    <p class="muted">Record your program running. Show the input, the program working, and the output. You can use the free screen recorder on your computer:</p>
    <ul class="selfq"><li><b>Windows:</b> Snipping Tool (Windows + Shift + R) or the Xbox Game Bar (Windows + G).</li><li><b>Mac:</b> press Cmd + Shift + 5 and choose Record Selected Portion.</li><li><b>Chromebook:</b> Screen capture in Quick Settings, then the video icon.</li></ul>
    <p class="muted">Tip for the Python workspace: type your input lines, press Run so the output appears, and record that whole area. Turn the microphone off.</p>
    <h3 style="margin-top:14px">Video checklist</h3>
    <div class="reqs">${VIDEO.map((t, i) => `<label class="req${data.video[i] ? ' ok' : ''}"><input type="checkbox" data-v="${i}" ${data.video[i] ? 'checked' : ''}><span class="rt"><b>${t}</b></span></label>`).join('')}</div></div>`);
  $$('[data-v]').forEach(cb => cb.onchange = () => { data.video[+cb.dataset.v] = cb.checked; save(); render() });
}

function renderWrite(){
  const a = analyze(), names = a && a.best ? [a.best.name, ...a.best.params] : [];
  shell(`<div class="card"><h2>6 · Written response practice</h2>
    <p class="muted">On exam day you have <b>60 minutes</b> to answer questions about <b>your own program</b>, with your Project Reference in front of you. These practice questions are written by CyberTeaches in the style of the four question types; the real questions change every year. Answer in full sentences and name the exact parts of your code.</p>
    ${PPR.some(p => String(data.ppr[p[0]] || '').trim()) ? `<details class="refbox"><summary>📎 Show my Project Reference while I write</summary><div class="pprmini">${PPR.map(([k, t]) => data.ppr[k] ? `<div><small>${t}</small><pre class="codeshot">${esc(String(data.ppr[k]).split('\n').map(stripComment).filter(s => s.trim()).join('\n'))}</pre></div>` : '').join('')}</div></details>` : ''}
    ${WRITE.map(([k, t, q, frame]) => `<section class="wrq"><h3>${t}</h3><p>${q}</p><details><summary>Sentence starter</summary><p class="muted">${esc(frame)}</p></details>
      <textarea data-k="${k}" rows="7" maxlength="3000" aria-label="${esc(t)}">${esc(data.wr[k] || '')}</textarea><div class="wcheck" id="wc-${k}"></div></section>`).join('')}
    <p class="tip">💡 Strong answers <b>name</b> the exact list, procedure and parameter, <b>say what each does</b> in your program, and <b>explain why</b>. Your teacher can read these on the Teacher Dashboard.</p></div>`);
  const check = k => { const v = String(data.wr[k] || ''), words = v.trim() ? v.trim().split(/\s+/).length : 0, el = $('#wc-' + k), tips = [];
    if(words && words < 40) tips.push('Add more detail: most strong answers are 60 to 150 words.');
    if(words && names.length && (k === 'w2a' || k === 'w2b' || k === 'w2c') && !names.some(n => new RegExp('\\b' + n + '\\b').test(v))) tips.push(`Name your procedure or parameter (${names.map(esc).join(', ')}).`);
    if(words && k === 'w2a' && !/\b(if|select)/i.test(v)) tips.push('Say where the selection (the if) is.');
    if(words && k === 'w2a' && !/\b(loop|for|while|iterat|repeat)/i.test(v)) tips.push('Say where the iteration (the loop) is.');
    if(words && k === 'w2b' && !/(second|two|2)/i.test(v)) tips.push('Describe two different calls.');
    if(words && k === 'w2c' && !/without/i.test(v)) tips.push('Explain what the code would look like without the list.');
    el.innerHTML = words ? `<small>${words} words</small>${tips.length ? `<ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>` : '<small class="good"> · Looks complete. Read it once more against the question.</small>'}` : '' };
  WRITE.forEach(([k]) => check(k));
  bindFields(() => data.wr, el => check(el.dataset.k));
}

function renderSubmit(){
  const st = status(), py = data.lang === 'python';
  const items = [
    [st.reqs === 6, `My program has all six requirements (${st.reqs}/6)`, 'check'],
    [st.ppr === 4, `My four Project Reference code segments are ready (${st.ppr}/4)`, 'ppr'],
    [st.video === VIDEO.length, `My video meets every rule (${st.video}/${VIDEO.length})`, 'video'],
    [(t => /credit|source|from|adapted|\bai\b|chatgpt|copilot|i wrote|my own|by me/i.test(t))(codeLines().filter(l => !START.split('\n').includes(l) && /#/.test(l)).join('\n')), 'My code has a comment that credits code, pictures or data I didn\'t make (or says it is all my own)', 'code'],
    [st.wr === 4, `I practiced all four written responses (${st.wr}/4)`, 'write']
  ];
  shell(`<div class="card"><h2>7 · Get ready to submit</h2>
    <p class="muted">You submit the real task in the <b>AP Digital Portfolio</b> (digitalportfolio.collegeboard.org) by your teacher's deadline. The College Board deadline is <b>April 30, 2027, 11:59 PM Eastern</b>. You upload three things: your program code as a PDF, your video, and your Personalized Project Reference.</p>
    <div class="reqs">${items.map(([ok, t, go]) => `<a class="req${ok ? ' ok' : ''}" href="#${go}"><span class="rbox">${ok ? '✓' : ''}</span><span class="rt"><b>${t}</b></span></a>`).join('')}</div>
    <h3 style="margin-top:18px">Make your program code PDF</h3>
    <p class="muted">Your code PDF must include <b>all</b> of your program code, with comments that credit other people's work. ${py ? 'Press the button, then choose <b>Save as PDF</b> in the print window.' : 'Most tools can print or export the code; for blocks, use your tool\'s export or take screenshots of all scripts and put them in one document.'}</p>
    <p style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="printCode" ${String(data.code || '').trim() ? '' : 'disabled'}>🖨 Code PDF (print or save)</button>${py ? '<button class="btn" id="dlPy2">⬇ Download main.py</button>' : ''}<button class="btn" id="printAll">🖨 Print my whole project</button></p>
    <label class="req" style="margin-top:12px"><input type="checkbox" id="doneBox" ${data.submitted ? 'checked' : ''}><span class="rt"><b>I submitted my code, video and Project Reference in the AP Digital Portfolio.</b><small>Your teacher sees this on the Teacher Dashboard.</small></span></label></div>`);
  $('#printCode').onclick = () => printDoc('code');
  $('#printAll').onclick = () => printDoc('all');
  const d = $('#dlPy2'); if(d) d.onclick = () => download('main.py', data.code, 'text/x-python');
  $('#doneBox').onchange = e => { data.submitted = e.target.checked; save(true); render() };
}

function renderReflect(){
  const a = analyze(), st = status(), next = CSPC.PROJECTS[CSPC.PROJECTS.findIndex(x => x.id === PROJ.id) + 1];
  shell(`<div class="card"><h2>3 · Check and reflect</h2>
    <h3>Create task skills in this project</h3>
    <p class="muted">The checker reads your code. These are the same requirements your final project needs.</p>
    <div class="reqs">${REQLIST.map(([k, t, d]) => { const on = reqMet(k);
      return `<div class="req${on ? ' ok' : ''}"><span class="rbox">${on ? '✓' : ''}</span><span class="rt"><b>${t}</b><small>${d}</small><em class="${on ? 'found' : 'miss'}">${on ? '✓ Found in your code' + ((k === 'proc' || k === 'algo' || k === 'call') && a.best ? ': ' + esc(a.best.name) + '(' + esc(a.best.params.join(', ')) + ')' : '') : '✗ Not found yet: ' + esc(HINT[k])}</em></span></div>` }).join('')}</div>
    ${WRITE.map(([k, t, q, frame]) => `<section class="wrq"><h3>✍️ Written practice · ${t}</h3><p>${q}</p><details><summary>Sentence starter</summary><p class="muted">${esc(frame)}</p></details>
      <textarea data-k="${k}" rows="6" maxlength="3000" aria-label="${esc(t)}">${esc(data.wr[k] || '')}</textarea><div class="wcheck" id="wc-${k}"></div></section>`).join('')}
    <div class="finish">${st.tasks === st.taskTotal && st.wr === st.wrTotal
      ? `<label class="req${data.submitted ? ' ok' : ''}"><input type="checkbox" id="doneBox" ${data.submitted ? 'checked' : ''}><span class="rt"><b>🎉 I finished this project. Turn it in to my teacher.</b><small>Your teacher sees your code, output and answers on the Teacher Dashboard.</small></span></label>`
      : `<p class="note">To finish, complete all ${st.taskTotal} tasks (${st.tasks} done) and write at least 25 words for the written question.</p>`}
      ${data.submitted && next ? `<p><a class="btn primary" href="?p=${next.id}">Next project: ${next.icon} ${esc(next.title)} →</a> <small class="muted">It opens with Lesson ${next.after}.</small></p>` : ''}</div></div>`);
  const check = k => { const v = String(data.wr[k] || ''), words = v.trim() ? v.trim().split(/\s+/).length : 0, el = $('#wc-' + k);
    el.innerHTML = words ? `<small>${words} words${words < 25 ? ' · write at least 25' : words < 40 ? ' · add a little more detail' : ' · nice detail'}</small>` : '' };
  WRITE.forEach(([k]) => check(k));
  bindFields(() => data.wr, el => { check(el.dataset.k); if((status().wr === WRITE.length) !== (st.wr === WRITE.length)) { clearTimeout(window._rr); window._rr = setTimeout(render, 800) } });
  const d = $('#doneBox'); if(d) d.onchange = e => { data.submitted = e.target.checked; save(true); render() };
}

function printDoc(kind){
  const code = String(data.code || '');
  const lines = code.replace(/\r\n?/g, '\n').split('\n');
  const codeHtml = `<table class="pc">${lines.map((l, i) => `<tr><td class="n">${i + 1}</td><td><pre>${esc(l) || ' '}</pre></td></tr>`).join('')}</table>`;
  const all = kind === 'all' ? `<h2>Plan</h2>${PLAN.map(([k, l]) => data.plan[k] ? `<p><b>${esc(l.split(':')[0])}:</b> ${esc(data.plan[k])}</p>` : '').join('')}
    ${data.log ? `<h2>Checkpoint log</h2><p style="white-space:pre-wrap">${esc(data.log)}</p>` : ''}
    <h2>Project Reference code segments</h2>${PPR.map(([k, t]) => data.ppr[k] ? `<h3>${t}</h3><pre class="seg">${esc(data.ppr[k])}</pre>` : '').join('')}
    <h2>Written response practice</h2>${WRITE.map(([k, t, q]) => data.wr[k] ? `<h3>${t}</h3><p class="q">${esc(q)}</p><p style="white-space:pre-wrap">${esc(data.wr[k])}</p>` : '').join('')}<h2>Program code</h2>` : '';
  const w = window.open('', '_blank'); if(!w){ alert('Allow pop-ups for this site to print your code.'); return }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(data.plan.title || 'Program code')}</title><style>
    body{font-family:Arial,sans-serif;margin:24px;color:#111} h1{font-size:20px;margin:0 0 4px} h2{font-size:17px;margin:18px 0 6px;border-bottom:1px solid #999} h3{font-size:14px;margin:10px 0 4px} .q{color:#444;font-style:italic}
    table.pc{border-collapse:collapse;width:100%} td{vertical-align:top;padding:0} td.n{color:#888;text-align:right;padding-right:10px;font:12px Consolas,monospace;user-select:none;width:1%}
    pre{margin:0;font:13px/1.45 Consolas,Menlo,monospace;white-space:pre-wrap;word-break:break-word} pre.seg{border:1px solid #bbb;padding:8px;margin-bottom:8px}
    </style></head><body>${kind === 'all' ? `<h1>${esc(data.plan.title || 'My Create task project')}</h1>` : ''}${all}${codeHtml}<script>onload=()=>setTimeout(()=>print(),200)<\/script></body></html>`);
  w.document.close();
}
function download(name, text, type){ const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text || ''], {type})); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000) }
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

const VIEWS = CAP ? {plan: renderPlan, code: renderCode, check: renderCheck, ppr: renderPPR, video: renderVideo, write: renderWrite, submit: renderSubmit}
  : {plan: renderPlan, code: renderCode, reflect: renderReflect};
function render(){ const y = scrollY; (VIEWS[data.step] || renderPlan)(); scrollTo(0, y) }
function route(){
  const k = location.hash.slice(1);
  if(VIEWS[k]){ if(data.step !== k){ data.step = k; saveLocal(); (VIEWS[k])(); scrollTo(0, 0); return } }
  else if(location.hash){ history.replaceState(null, '', '#' + data.step) }
  render();
}
addEventListener('hashchange', route);

// ---------- sign-in ----------
let lastUid = null;
if(Cloud) Cloud.onChange(c => {
  const u = c.user, who = $('#who');
  if(u && c.profile && lastUid !== u.uid){
    lastUid = u.uid;
    const remote = (c.profile.cspProjects || {})[PROJ.id];
    if(store.owner && store.owner !== u.uid){ store = {projects: {}}; data = blank() }
    store.owner = u.uid;
    // Keep whichever copy changed last: the account's or this browser's.
    if(remote && (remote.at || 0) > (data.at || 0)){
      const step = data.step; data = Object.assign(blank(), remote, {step}); delete data.status; data.at = remote.at; writeStore();
    } else { writeStore(); if(data.at && (!remote || (remote.at || 0) < data.at)){ dirty = true; pushCloud() } }
    route();
  }
  if(!u && lastUid){ lastUid = null; store = {projects: {}}; data = blank(); writeStore(); route() }
  if(c.ready) setSaved();
  if(who){ who.innerHTML = '';
    if(u) who.insertAdjacentHTML('beforeend', `<span>👤 ${esc(u.displayName || (Cloud.isStudentLogin(u) ? 'Student' : u.email || 'Signed in'))}${c.profile && c.profile.className ? ' · ' + esc(c.profile.className) : ''}</span>`);
    else if(c.ready) who.insertAdjacentHTML('beforeend', `<a class="btn small" href="../../?next=apcsp">Sign in to save</a>`); }
});
route();
})();
