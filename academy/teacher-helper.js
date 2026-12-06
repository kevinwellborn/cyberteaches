// Teacher helper on the Teacher Dashboard (AI, approved teachers only): extra practice questions with an answer key,
// or a sub plan, for one Rover Coding or Python Quest lesson. Calls the "teacher" tool of the learnHelp Cloud Function
// (functions/learn.js), which checks the teacher's sign-in and approval. Shown only while the AI helpers are on (CTAI.on()).
window.TH = (function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const lists = {};
  async function lessons(course) {
    if (lists[course]) return lists[course];
    const r = await fetch('/assets/ai/' + (course === 'python' ? 'python' : 'rover') + '.json?v=1');
    const data = await r.json(), seen = new Map();
    for (const [k, v] of Object.entries(data)) {
      const n = course === 'python' ? k.split('-')[0] : (/^Lesson (\d+):/.exec(v.lesson) || [])[1];
      if (n && !seen.has(n)) seen.set(n, course === 'python' ? v.lesson : v.lesson);
    }
    return (lists[course] = [...seen.entries()].sort((a, b) => a[0] - b[0]));
  }
  let last = null;
  function render(out) {
    return `<h3 class="th-title">${esc(out.title)}</h3>` + out.sections.map(s => `<h4>${esc(s.heading)}</h4><ul>${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`).join('');
  }
  function plain(out) {
    return out.title + '\n\n' + out.sections.map(s => s.heading + '\n' + s.items.map(t => '- ' + t).join('\n')).join('\n\n');
  }
  function mount(el) {
    if (!el || !window.CTAI || !CTAI.on()) return;
    el.innerHTML = `<details class="panel th" id="thBox"><summary><h2>🤖 Teacher helper (AI)</h2><span class="muted">Extra practice questions or a sub plan for any lesson</span></summary>
      <div class="th-form">
        <label>Course <select id="thCourse"><option value="rover">Rover Coding</option><option value="python">Python Quest</option></select></label>
        <label>Lesson <select id="thLesson"><option value="">Loading…</option></select></label>
        <label id="thLevelL">Level <select id="thLevel"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
        <fieldset><legend>Make</legend><label><input type="radio" name="thKind" value="practice" checked> Practice questions + answer key</label><label><input type="radio" name="thKind" value="subplan"> Sub plan</label></fieldset>
        <label class="th-note">Note for the AI (optional) <input id="thNote" maxlength="300" placeholder="e.g. 45-minute class, many English learners"></label>
        <button class="btn primary" id="thGo" type="button">Make it</button>
      </div>
      <p class="muted" style="margin:6px 0">Made by AI from the lesson's puzzles. Read it before you use it; you can copy it into a doc and edit it. Don't type student names.</p>
      <div id="thOut" aria-live="polite"></div></details>`;
    const $ = s => el.querySelector(s);
    const fill = async () => {
      const c = $('#thCourse').value; $('#thLevelL').style.display = c === 'python' ? 'none' : '';
      try { $('#thLesson').innerHTML = (await lessons(c)).map(([n, name]) => `<option value="${n}">${esc(c === 'python' ? name : name)}</option>`).join(''); }
      catch (e) { $('#thLesson').innerHTML = '<option value="">Could not load lessons</option>'; }
    };
    $('#thBox').addEventListener('toggle', () => { if ($('#thBox').open && !$('#thLesson').value) fill(); }, {once: false});
    $('#thCourse').onchange = fill;
    $('#thGo').onclick = async () => {
      const out = $('#thOut'), go = $('#thGo');
      go.disabled = true; go.textContent = 'Working… (up to a minute)'; out.innerHTML = '';
      try {
        const idToken = await Cloud.user.getIdToken();
        const r = await new Promise((ok, bad) => CTAI.ask('teacher', {idToken, course: $('#thCourse').value, lesson: $('#thLesson').value, level: $('#thLevel').value,
          kind: el.querySelector('input[name=thKind]:checked').value, note: $('#thNote').value}, (err, x) => err ? bad(new Error(err)) : ok(x)));
        last = r;
        out.innerHTML = `<div class="th-actions"><button class="btn" type="button" id="thCopy">📋 Copy</button><button class="btn" type="button" id="thPrint">🖨 Print</button></div><div class="th-doc">${render(r)}</div>`;
        $('#thCopy').onclick = () => navigator.clipboard.writeText(plain(last)).then(() => { $('#thCopy').textContent = '✓ Copied'; });
        $('#thPrint').onclick = () => { const w = window.open('', '_blank'); if (!w) return; w.document.write(`<!doctype html><meta charset="utf-8"><title>${esc(last.title)}</title><style>body{font-family:Inter,Arial,sans-serif;max-width:760px;margin:24px auto;line-height:1.45}h4{margin:18px 0 4px}</style>${render(last)}`); w.document.close(); w.focus(); w.print(); };
      } catch (e) { out.innerHTML = `<p class="err" role="alert">${esc(e.message)}</p>`; }
      go.disabled = false; go.textContent = 'Make it';
    };
  }
  return {mount};
})();
