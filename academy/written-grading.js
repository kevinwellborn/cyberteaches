// Teacher Dashboard: grading the written answers of the Rover, Python and AP Cybersecurity Classroom review quizzes, with the AI coach.
// teacher.html calls WR.chip(student, 'u1', entry) in each quiz score cell. Clicking the chip opens this panel:
// the questions, the student's answers, a score menu for each answer, the AI coach's reasons and feedback.
// "Grade with AI" and "Save my scores" go through the learnHelp Cloud Function (tool "written", functions/learn.js), which
// checks that you are this class's teacher, reads the answers itself and saves the scores on the student's records.
// Students see their scores and the feedback on the quiz page after you publish that quiz's answers.
// Uses teacher.html's globals: roster, current, esc, Cloud. Needs /assets/ai/ai.js (CTAI); hidden while the AI helpers are off.
(function(){
  let qdata = null, loading = null;
  const on = () => !!(window.CTAI && CTAI.on());
  const data = () => qdata ? Promise.resolve(qdata) : (loading = loading || fetch('/assets/ai/reviews.json?v=4').then(r => r.json()).then(d => (qdata = d)));
  const hasWritten = r => !!(r && r.answers && Object.keys(r.answers).some(k => /^qo\d+$/.test(k)));
  const total = a => (a || []).reduce((x, y) => x + y, 0);
  function chip(s, rk, r){
    if (!on() || !hasWritten(r)) return '';
    const w = r.written;
    return w && w.scores
      ? `<button type="button" class="wrbtn done" data-wuid="${esc(s.uid)}" data-wrk="${esc(rk)}" title="Written answers${w.by === 'teacher' ? ', scores set by you' : ', scored by the AI coach. Check them'}. Click to see or change.">✍️ ${total(w.scores)}/${total(w.max)}${w.by === 'teacher' ? '' : ' AI'}</button>`
      : `<button type="button" class="wrbtn" data-wuid="${esc(s.uid)}" data-wrk="${esc(rk)}" title="This student wrote written answers. Click to grade them, with the AI coach if you like.">✍️ Grade</button>`;
  }
  const rowOf = uid => (typeof roster !== 'undefined' ? roster : []).find(x => x.uid === uid);
  const entry = (s, rk) => ((s && s.review) || {})[rk];
  const ungraded = rk => (typeof roster !== 'undefined' ? roster : []).filter(s => hasWritten(entry(s, rk)) && !(entry(s, rk).written || {}).scores);

  let box = null, cur = null;
  function close(){ if (box) { box.remove(); box = null; cur = null; document.removeEventListener('keydown', esc1) } }
  const esc1 = e => { if (e.key === 'Escape') close() };
  async function call(fields){
    const token = await Cloud.user.getIdToken();
    return new Promise((ok, bad) => CTAI.ask('written', {...fields, idToken: token, code: current}, (err, r) => err ? bad(new Error(err)) : ok(r)));
  }
  function status(t, good){ const e = box && box.querySelector('.wr-status'); if (e) { e.textContent = t; e.className = 'wr-status' + (good ? ' good' : '') } }
  function draw(){
    const {uid, rk} = cur, s = rowOf(uid), r = entry(s, rk), rev = qdata[rk];
    if (!s || !rev) { box.querySelector('.wr-body').innerHTML = '<p class="err">Could not find this quiz.</p>'; return }
    const w = (cur.result || (r && r.written)) || {}, left = ungraded(rk).filter(x => x.uid !== uid).length;
    box.querySelector('.wr-head').innerHTML = `<div><span class="label">${esc(rev.name)} · written answers</span><h2>${esc(s.name || s.username || 'Student')}</h2></div>
      <button type="button" class="btn sm wr-x" aria-label="Close">✕</button>`;
    box.querySelector('.wr-body').innerHTML = rev.questions.map((q, i) => {
      const a = (r.answers || {})['qo' + i], max = q.points.length, sc = w.scores ? w.scores[i] : null;
      return `<section class="wr-q"><p class="wr-qt"><b>${i + 1}.</b> ${esc(q.q)}</p>
        <div class="wr-ans">${a ? esc(a) : '<i class="muted">No answer</i>'}</div>
        <div class="wr-row"><label>Score <select data-i="${i}">${['', ...Array.from({length: max + 1}, (_, k) => k)].map(k => `<option value="${k}"${k !== '' && k === sc ? ' selected' : ''}>${k === '' ? 'not graded' : k + ' / ' + max}</option>`).join('')}</select></label>
        ${w.fb && w.fb[i] ? `<span class="wr-fb"><b>Feedback for the student:</b> ${esc(w.fb[i])}</span>` : ''}</div>
        ${w.why && w.why[i] ? `<ul class="wr-why">${String(w.why[i]).split('\n').map((t, k) => `<li title="${esc(q.points[k] || '')}">${esc(t)}</li>`).join('')}</ul>` : ''}
        ${rev.locked ? '<p class="muted">The scoring points are in the locked answer key.</p>' : ''}<details class="wr-key"${rev.locked ? ' hidden' : ''}><summary>Scoring points and sample answer</summary><ol>${q.points.map(p => `<li>${esc(p)}</li>`).join('')}</ol><p><b>Sample:</b> ${esc(q.sample)}</p></details></section>` }).join('');
    box.querySelector('.wr-foot').innerHTML = `<span class="wr-status">${w.by ? (w.by === 'teacher' ? 'Scores set by you.' : 'Scored by the AI coach. Check them and change any score, then Save.') : 'Not graded yet.'}</span>
      <span class="spacer"></span>
      <button type="button" class="btn wr-ai">✨ ${w.scores ? 'Grade again with AI' : 'Grade with AI'}</button>
      <button type="button" class="btn primary wr-save">Save my scores</button>
      <button type="button" class="btn wr-csv" title="Every student's written answers for this quiz, one row per student">⬇ CSV</button><button type="button" class="btn wr-print" title="Every student's answer under each question">🖨 Print all</button>
      ${left ? `<button type="button" class="btn wr-all" title="Grade every student who wrote answers and has no score yet, one after another.">✨ Grade all ${left + (w.scores ? 0 : 1)} not graded</button><button type="button" class="btn wr-next">Next not graded →</button>` : ''}`;
  }
  function open(uid, rk){
    close(); cur = {uid, rk};
    box = document.createElement('div'); box.className = 'wr-modal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<div class="wr-card"><div class="wr-head"></div><div class="wr-body"><p class="muted">Loading…</p></div><div class="wr-foot"></div><p class="wr-note">The AI coach can make mistakes. You have the final say: change any score and press Save. Students see their scores and feedback after you publish this quiz\'s answers.</p></div>';
    document.body.appendChild(box); document.addEventListener('keydown', esc1);
    box.addEventListener('click', onClick);
    data().then(draw, () => { box.querySelector('.wr-body').innerHTML = '<p class="err">Could not load the questions. Check your internet connection.</p>' });
  }
  async function gradeOne(uid, rk){ return call({uid, review: rk, action: 'grade'}) }
  async function onClick(e){
    const t = e.target;
    if (t === box || t.closest('.wr-x')) return close();
    if (t.closest('.wr-ai')) {
      t.disabled = true; status('The AI coach is reading the answers…');
      try { cur.result = await gradeOne(cur.uid, cur.rk); draw(); status('Scored by the AI coach. Check them and change any score, then Save.', true) }
      catch (err) { status(err.message) } finally { t.disabled = false }
      return }
    if (t.closest('.wr-save')) {
      const sel = [...box.querySelectorAll('select[data-i]')], scores = sel.map(x => x.value === '' ? null : +x.value);
      if (scores.some(v => v === null)) { status('Pick a score for every answer first.'); return }
      t.disabled = true; status('Saving…');
      try { cur.result = await call({uid: cur.uid, review: cur.rk, action: 'save', scores}); draw(); status('Saved ✓', true) }
      catch (err) { status(err.message) } finally { t.disabled = false }
      return }
    if (t.closest('.wr-csv')) { downloadCsv(cur.rk); return }
    if (t.closest('.wr-print')) { printSheet(cur.rk, false); return }
    if (t.closest('.wr-next')) { const n = ungraded(cur.rk).find(x => x.uid !== cur.uid); if (n) open(n.uid, cur.rk); return }
    if (t.closest('.wr-all')) {
      const list = ungraded(cur.rk); if (!list.length) return;
      if (!confirm(`Grade ${list.length} student${list.length > 1 ? 's' : ''} with the AI coach? You can check and change every score after.`)) return;
      t.disabled = true; let done = 0, failed = 0;
      for (const s of list) {
        status(`Grading ${done + failed + 1} of ${list.length}: ${s.name || 'Student'}…`);
        try { const r = await gradeOne(s.uid, cur.rk); done++; if (s.uid === cur.uid) cur.result = r }
        catch (err) { failed++; if (/limit|resting|sign in/i.test(err.message)) { status(err.message); break } }
      }
      draw(); status(`Done: ${done} graded${failed ? `, ${failed} could not be graded (try them again)` : ''}. Open each student to check the scores.`, !failed);
      return }
  }
  // One listener for every table (Rover and Python): open the panel from a chip.
  document.addEventListener('click', e => { const b = e.target.closest('.wrbtn'); if (!b) return; e.preventDefault(); e.stopPropagation(); open(b.dataset.wuid, b.dataset.wrk) }, true);
  // Grade every student in the roster who turned in written answers for review key rk and has no score yet (the final exam's
  // "Grade all with AI" button). say(text) shows progress. Returns {done, failed}.
  async function gradeAll(rk, say){
    await data();
    const list = ungraded(rk); let done = 0, failed = 0;
    for (const s of list) {
      say(`Grading ${done + failed + 1} of ${list.length}: ${s.name || 'Student'}…`);
      try { const r = await gradeOne(s.uid, rk); done++; s.review = {...(s.review || {}), [rk]: {...entry(s, rk), written: r}} }
      catch (err) { failed++; if (/limit|resting|sign in|turned off/i.test(err.message)) { say(err.message); return {done, failed, stopped: err.message} } }
    }
    return {done, failed};
  }
  // Locked rubrics (the final exam): the teacher's page decrypts the scoring points and samples and puts them in here.
  async function patch(rk, written){
    await data();
    const rev = qdata[rk]; if (!rev || !Array.isArray(written)) return;
    rev.questions = rev.questions.map((q, i) => ({...q, ...(written[i] || {})})); rev.locked = false;
    if (box && cur && cur.rk === rk) draw();
  }

  // ---------- Download or print the written answers only (Kevin 2026-12-15) ----------
  // One CSV per quiz: a row per student (by name) with each written answer, its score and the feedback, then the written total.
  // Print: the questions with every student's answer under each one (or one student after another), on paper or as a PDF.
  // The rows come from the live roster, so a score a teacher changed shows at once. Works for every quiz with written answers:
  // Rover + Python review quizzes (u1, up3), Classroom Edition unit reviews (ucy1, ucsp2, uapn1 ...) and the AP Cyber final.
  const nm = s => s.name || s.username || 'Student';
  const takers = rk => (typeof roster !== 'undefined' ? roster : []).filter(s => entry(s, rk)).slice().sort((a, b) => nm(a).localeCompare(nm(b)));
  const keysInClass = () => { const ks = new Set(); (typeof roster !== 'undefined' ? roster : []).forEach(s => Object.keys(s.review || {}).forEach(k => { if (/^u/.test(k) && hasWritten(s.review[k])) ks.add(k) })); return [...ks] };
  const quizName = rk => qdata && qdata[rk] ? qdata[rk].name + (qdata[rk].title && qdata[rk].title !== qdata[rk].name ? ': ' + qdata[rk].title : '') : rk;
  const fileName = (rk, ext) => `${(typeof classes !== 'undefined' && (classes.find(c => c.code === current) || {}).name) || current || 'class'} ${quizName(rk)} written answers.${ext}`.replace(/[\\/:*?"<>|]+/g, '-');
  const when = r => r && r.at ? (r.at.toDate ? r.at.toDate() : new Date(r.at)) : null;
  function rowsOf(rk){
    const rev = qdata[rk] || {questions: []}, n = rev.questions.length || Math.max(0, ...takers(rk).map(s => Object.keys((entry(s, rk) || {}).answers || {}).filter(k => /^qo\d+$/.test(k)).length));
    return {rev, n, rows: takers(rk).map(s => { const r = entry(s, rk), w = r.written || {}, a = r.answers || {};
      return {s, r, w, items: Array.from({length: n}, (_, i) => ({a: a['qo' + i] || '', score: w.scores ? w.scores[i] : null, max: w.max ? w.max[i] : (rev.questions[i] ? rev.questions[i].points.length : null), fb: (w.fb || [])[i] || ''}))} })};
  }
  async function csvOf(rk){
    await data(); const {rev, n, rows} = rowsOf(rk);
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const head = ['Student', 'Email or username', ...Array.from({length: n}, (_, i) => { const t = rev.questions[i] ? ': ' + rev.questions[i].q.slice(0, 80) : ''; return [`Q${i + 1} answer${t}`, `Q${i + 1} score`, `Q${i + 1} out of`, `Q${i + 1} feedback`] }).flat(), 'Written points', 'Written out of', 'Graded by', 'Turned in'];
    const lines = [head.map(q).join(',')];
    rows.forEach(({s, r, w, items}) => lines.push([nm(s), s.email || s.username || '', ...items.flatMap(it => [it.a || '(no answer)', it.score ?? '', it.max ?? '', it.fb]),
      w.scores ? total(w.scores) : '', w.max ? total(w.max) : '', w.by ? (w.by === 'teacher' ? 'Teacher' : 'AI coach') : 'Not graded yet', when(r) ? when(r).toLocaleString() : ''].map(q).join(',')));
    return '﻿' + lines.join('\r\n');   // BOM so Excel reads accents and other languages correctly
  }
  async function downloadCsv(rk){
    const t = await csvOf(rk), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([t], {type: 'text/csv;charset=utf-8'})); a.download = fileName(rk, 'csv'); document.body.appendChild(a); a.click(); a.remove();
  }
  async function printSheet(rk, byStudent){
    const win = window.open('', '_blank'); if (!win) { alert('Your browser blocked the print window. Allow pop-ups for this site and try again.'); return }
    await data(); const {rev, n, rows} = rowsOf(rk);
    const sc = it => it.score != null ? `<b>${it.score} / ${it.max}</b>` : '<i>not graded</i>';
    const ans = it => it.a ? `<div class="ans">${esc(it.a)}</div>` : '<div class="ans none">No answer</div>';
    const fb = it => it.fb ? `<div class="fb"><b>Feedback:</b> ${esc(it.fb)}</div>` : '';
    const qt = i => rev.questions[i] ? esc(rev.questions[i].q) : 'Written question ' + (i + 1);
    const body = byStudent
      ? rows.map(({s, w, items}) => `<section class="stu"><h2>${esc(nm(s))} <small>${w.scores ? `Written ${total(w.scores)} / ${total(w.max)}` : 'Not graded yet'}</small></h2>${items.map((it, i) => `<div class="item"><p class="q"><b>${i + 1}.</b> ${qt(i)}</p>${ans(it)}<p class="sc">Score: ${sc(it)}</p>${fb(it)}</div>`).join('')}</section>`).join('')
      : Array.from({length: n}, (_, i) => `<section class="qs"><h2>Question ${i + 1}</h2><p class="q">${qt(i)}</p>${rows.map(({s, items}) => `<div class="item"><p class="who"><b>${esc(nm(s))}</b> <span>${sc(items[i])}</span></p>${ans(items[i])}${fb(items[i])}</div>`).join('')}</section>`).join('');
    win.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(fileName(rk, 'pdf').replace(/\.pdf$/, ''))}</title><style>
body{font:14px/1.45 system-ui,-apple-system,Segoe UI,Arial,sans-serif;color:#111;margin:24px auto;max-width:800px;padding:0 16px}
h1{font-size:22px;margin:0 0 4px}.sub{color:#555;margin:0 0 16px}h2{font-size:17px;margin:22px 0 6px;border-bottom:2px solid #333;padding-bottom:3px}h2 small{font-weight:400;color:#555;font-size:13px;margin-left:8px}
.q{margin:4px 0 8px;font-weight:600}.item{border:1px solid #ccc;border-radius:8px;padding:8px 10px;margin:8px 0;break-inside:avoid}.who{display:flex;justify-content:space-between;margin:0 0 4px}
.ans{white-space:pre-wrap;background:#f6f6f6;border-radius:6px;padding:6px 8px}.ans.none{color:#888;font-style:italic}.fb{margin-top:6px;color:#333;font-size:13px}.sc{margin:6px 0 0}
.stu{break-before:page}.stu:first-of-type{break-before:auto}.bar{margin:0 0 14px}@media print{.bar{display:none}body{margin:0}}</style></head><body>
<div class="bar"><button onclick="print()">🖨 Print or save as PDF</button></div>
<h1>${esc(quizName(rk))}: written answers</h1><p class="sub">${esc((typeof classes !== 'undefined' && (classes.find(c => c.code === current) || {}).name) || current || '')} · ${rows.length} student${rows.length === 1 ? '' : 's'} · ${new Date().toLocaleDateString()}</p>
${rows.length ? body : '<p>No student has turned in this quiz yet.</p>'}</body></html>`);
    win.document.close();
  }
  // A section at the end of every course view on the Teacher Dashboard (teacher.html renderClass): pick a quiz, then CSV or print.
  let pick = null;
  function panel(view){
    if (!view || !on()) return;
    const old = view.querySelector('#wrExport'); if (old) old.remove();
    const ks = keysInClass(); if (!ks.length) return;
    if (!qdata) { data().then(() => panel(view), () => {}); }
    const order = qdata ? Object.keys(qdata) : [];
    ks.sort((a, b) => (order.indexOf(a) + 1 || 999) - (order.indexOf(b) + 1 || 999));
    if (!ks.includes(pick)) pick = ks[ks.length - 1];
    const box = document.createElement('section'); box.id = 'wrExport';   // a section, so foldify() makes its heading a fold
    box.innerHTML = `<div class="toolbar" data-fold="wr-export"><h2>✍️ Written answers: download or print</h2></div>
      <section class="panel"><p class="muted" style="margin:0 0 8px">Only the written (open-ended) questions, with each student's answer, score and feedback. The CSV has one row per student by name; the print view puts every student's answer under each question (or one student per page).</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label>Quiz <select id="wrPick">${ks.map(k => `<option value="${esc(k)}"${k === pick ? ' selected' : ''}>${esc(quizName(k))} (${takers(k).filter(s => hasWritten(entry(s, k))).length} wrote answers)</option>`).join('')}</select></label>
      <button type="button" class="btn" id="wrCsv">⬇ Download CSV</button><button type="button" class="btn" id="wrPrintQ">🖨 Print by question</button><button type="button" class="btn" id="wrPrintS">🖨 Print by student</button></div></section>`;
    view.appendChild(box);
    box.querySelector('#wrPick').onchange = e => { pick = e.target.value };
    box.querySelector('#wrCsv').onclick = () => downloadCsv(pick);
    box.querySelector('#wrPrintQ').onclick = () => printSheet(pick, false);
    box.querySelector('#wrPrintS').onclick = () => printSheet(pick, true);
  }
  window.WR = {chip, open, hasWritten, gradeAll, ungraded, on, patch, panel, csvOf, downloadCsv, printSheet};
})();
