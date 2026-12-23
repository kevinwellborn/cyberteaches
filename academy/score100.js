// One score out of 100 for every graded quiz, written (open-ended) answers included (Kevin 2026-12-15).
// A quiz with written answers: multiple choice (and fill-in) = 75 points, written answers = 25 points, total = 100.
// A quiz without written answers: the multiple-choice score is the total, out of 100 (as before).
// Saved scores don't change: the split is worked out when a score is shown, so old scores stay readable, and when the
// teacher changes a written grade on the Teacher Dashboard the total changes with it.
// Students and teachers always see the parts AND the total under them:
//   Multiple choice   54 / 75
//   Written answers   20 / 25
//   Total             74 / 100
(function(){
  const MC = 75, W = 25;
  const sum = a => (a || []).reduce((x, y) => x + (+y || 0), 0);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  // mcPct: the multiple-choice score out of 100 (null = not scored yet).
  // w: the written grade {scores: [..], max: [..], by} or null (not graded yet).
  // hasW: the quiz had written questions. blankW: the student wrote no written answers at all (counts as 0, nothing to grade).
  // opt.mc / opt.w: the split (default 75 / 25; the AP Cyber final keeps its own mcWeight / writtenWeight, also 75 / 25).
  function calc(mcPct, w, hasW, blankW, opt){
    const mcW = (opt && opt.mc) || MC, wW = (opt && opt.w) || (100 - mcW);
    if (mcPct == null) return null;
    mcPct = Math.max(0, Math.min(100, +mcPct));
    if (!hasW) { const t = Math.round(mcPct); return {hasW: false, mc: t, mcMax: 100, wr: null, wrMax: 0, total: t, graded: true} }
    const mcExact = mcPct * mcW / 100, mc = Math.round(mcExact);
    const g = w && w.scores && w.scores.length && w.scores.every(x => x != null);
    if (!g && !blankW) return {hasW: true, mc, mcMax: mcW, wr: null, wrMax: wW, total: mc, graded: false};
    const ws = g ? sum(w.scores) : 0, wm = g ? sum(w.max) : 0;
    // The total is rounded once (so it matches the final exam's server formula), and the written line is what's left,
    // so the two lines always add up to the total.
    const total = Math.round(mcExact + (wm ? ws / wm : 0) * wW);
    return {hasW: true, mc, mcMax: mcW, wr: total - mc, wrMax: wW, wRaw: g ? [ws, wm] : [0, 0], by: g ? w.by : null, blank: !g, total, graded: true};
  }
  // The written answers of a review quiz entry (review.uN): question ids qo0, qo1, …
  const wroteAny = r => !!(r && r.answers && Object.keys(r.answers).some(k => /^qo\d+$/.test(k)));
  // Rover / Python review quiz entry review.uN = {score, best, total, answers, written, open}. open = how many written
  // questions the quiz showed (saved since 2026-12-15). Older entries: written answers in answers = it had them.
  function fromReview(r){
    if (!r || r.best == null && r.score == null) return null;
    const pct = 100 * (r.best != null ? r.best : r.score) / (r.total || 100);
    const hasW = (r.open || 0) > 0 || wroteAny(r) || !!(r.written && r.written.scores);
    return calc(pct, r.written, hasW, hasW && !wroteAny(r));
  }
  // Classroom Edition unit review: rv = data.reviews.uN {best, tries, w (written questions shown, since 2026-12-15)} and
  // we = review.u{prefix}N (the written answers + grade, sent with each check).
  function fromUnit(rv, we){
    if (!rv || rv.best == null) return null;
    const hasW = (rv.w || 0) > 0 || wroteAny(we);
    return calc(rv.best, we && we.written, hasW, hasW && !wroteAny(we));
  }
  const by = c => c.blank ? 'no answers written' : c.by === 'teacher' ? 'graded by your teacher' : 'graded by the AI coach, your teacher can change it';
  // Student result block: the lines and the total under them. o.mcLabel / o.wLabel name the parts, o.mcNote adds a note
  // (for example "18 of 24 right"), o.pendingText replaces the "not graded yet" text.
  function box(c, o){
    if (!c) return '';
    o = o || {};
    const row = (label, val, note, cls) => `<div class="s100-row${cls ? ' ' + cls : ''}"><span>${label}${note ? `<small>${note}</small>` : ''}</span><b>${val}</b></div>`;
    if (!c.hasW) return `<div class="s100">${row(esc(o.mcLabel || 'Multiple choice'), `${c.mc} / 100`, o.mcNote)}${row('Total', `${c.total} / 100`, '', 's100-total')}</div>`;
    return `<div class="s100">${row(esc(o.mcLabel || 'Multiple choice'), `${c.mc} / ${c.mcMax}`, o.mcNote)}`
      + row(esc(o.wLabel || 'Written answers'), c.graded ? `${c.wr} / ${c.wrMax}` : `… / ${c.wrMax}`, c.graded ? (c.blank ? 'no answers written' : `${c.wRaw[0]} of ${c.wRaw[1]} rubric points, ${by(c)}`) : (o.pendingText || 'not graded yet'))
      + row('Total', c.graded ? `${c.total} / 100` : `${c.total} / 100 so far`, c.graded ? '' : `the written answers add up to ${c.wrMax} more points after grading`, 's100-total') + '</div>';
  }
  // Teacher Dashboard cell: the total (big) and the parts (small). Returns '' when there is no score.
  function cell(c){
    if (!c) return '';
    const cls = c.total >= 90 ? 's3' : c.total >= 70 ? 's2' : 's1';
    if (!c.hasW) return `<b class="s100-t ${cls}">${c.total}</b><small class="muted">/100</small>`;
    const tip = `Multiple choice ${c.mc}/${c.mcMax} + written ${c.graded ? c.wr + '/' + c.wrMax : 'not graded yet'} = ${c.total}/100${c.graded ? '' : ' so far'}`;
    return `<span class="s100-cell" title="${esc(tip)}"><b class="s100-t ${cls}">${c.total}${c.graded ? '' : '*'}</b><small class="muted">/100</small><small class="s100-parts">MC ${c.mc}/${c.mcMax} · ✍️ ${c.graded ? c.wr : '…'}/${c.wrMax}</small></span>`;
  }
  // CSV: three columns for each quiz.
  const csvHead = name => [name + ' multiple choice', name + ' written', name + ' total (out of 100)'];
  const csv = c => !c ? ['', '', ''] : !c.hasW ? [c.mc + '/100', 'none', c.total] : [c.mc + '/' + c.mcMax, c.graded ? c.wr + '/' + c.wrMax : 'not graded', c.graded ? c.total : c.total + ' (written not graded)'];
  // The look, once per page.
  if (typeof document !== 'undefined' && !document.getElementById('s100css')) {
    const st = document.createElement('style'); st.id = 's100css';
    st.textContent = `.s100{max-width:440px;margin:10px 0;border:1px solid rgba(127,127,127,.35);border-radius:12px;overflow:hidden;text-align:left}
.s100-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 14px;border-top:1px solid rgba(127,127,127,.2)}
.s100-row:first-child{border-top:0}.s100-row span{display:flex;flex-direction:column}.s100-row small{opacity:.75;font-size:12px;font-weight:400}
.s100-row b{font-size:18px;white-space:nowrap}.s100-total{background:rgba(127,127,127,.12);border-top:2px solid rgba(127,127,127,.5)}.s100-total b{font-size:24px}
.s100-cell{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:2px}.s100-parts{display:block;width:100%;font-size:11px;opacity:.75;white-space:nowrap}
.s100-t{font-size:16px}`;
    (document.head || document.documentElement).appendChild(st);
  }
  window.Score100 = {MC, W, calc, fromReview, fromUnit, box, cell, csv, csvHead, sum};
})();
