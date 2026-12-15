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
  window.WR = {chip, open, hasWritten, gradeAll, ungraded, on, patch};
})();
