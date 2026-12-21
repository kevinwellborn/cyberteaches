// Checks the AP CSA Classroom Edition lessons: at least 10 challenges each, valid answers, teacher kit parts.
// Run: node tools/apcsa/check.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), DIR = path.join(ROOT, 'academy/apcsa');
require(path.join(DIR, 'units.js'));
require('../lessons-split.js').load('apcsa');   // the FULL lessons with the teacher kit (tools/apcsa/keys/lessons, git-ignored; restore: node tools/lessons-split.js apcsa unlock)
if (fs.existsSync(path.join(DIR, 'labs'))) fs.readdirSync(path.join(DIR, 'labs')).filter(f => /^u\d\.js$/.test(f)).sort().forEach(f => require(path.join(DIR, 'labs', f)));
const CSAC = globalThis.CSAC; let bad = 0;
const err = (L, m) => { bad++; console.log(L + ': ' + m) };
for (const L of CSAC.LESSONS) {
  if (!CSAC.OUTLINE.find(o => o.id === L.id)) err(L.id, 'not in CSAC.OUTLINE');
  if (L.challenges.length < 10) err(L.id, 'fewer than 10 challenges');
  if (!L.vocab || L.vocab.length < 4) err(L.id, 'needs at least 4 vocabulary words');
  L.challenges.forEach(c => {
    const id = L.id + ' #' + c.n + ' (' + c.t + ')';
    if (!c.q) err(id, 'no question');
    if (!c.why) err(id, 'no explanation (why)');
    if (c.t === 'mc' && !(c.c >= 0 && c.c < c.a.length)) err(id, 'answer out of range');
    if (c.t === 'multi' && (!c.c.length || c.c.some(i => i >= c.a.length) || c.c.length === c.a.length)) err(id, 'bad answers');
    if (c.t === 'sort' && c.items.some(it => !(it[1] >= 0 && it[1] < c.bins.length))) err(id, 'item in a missing bin');
    if (c.t === 'sort' && new Set(c.items.map(i => i[1])).size < 2) err(id, 'all items in one bin');
    if (c.t === 'order' && c.items.length < 3) err(id, 'too few steps');
    if (c.t === 'spot' && (!c.c.length || c.c.some(i => i >= c.lines.length))) err(id, 'bad clue lines');
    if ((c.t === 'type' || c.t === 'term') && !(c.ans && c.ans.length)) err(id, 'no accepted answers');
    if (!['mc', 'multi', 'sort', 'order', 'spot', 'type'].includes(c.t)) err(id, 'unknown type');
  });
  if (L.lab) {   // lab: three levels (run, fix, extend), then a free-response question with points, answers and rubrics
    const B = L.lab, F = B.frq || {};
    if (!B.title || !B.setup) err(L.id, 'lab needs a title and setup');
    if (!B.steps || B.steps.map(s => s.kind).join() !== 'run,fix,extend') err(L.id, 'lab steps must be run, fix, extend');
    (B.steps || []).forEach((s, i) => { if (!s.task || !s.answer) err(L.id, 'lab step ' + (i + 1) + ' needs a task and an answer'); if (s.kind !== 'extend' && !s.code) err(L.id, 'lab step ' + (i + 1) + ' needs code') });
    if (!F.prompt || !F.parts || !F.parts.length) err(L.id, 'lab needs a free-response prompt and parts');
    (F.parts || []).forEach((p, i) => { if (!p.q || !(p.pts > 0) || !p.answer || !p.rubric || p.rubric.reduce((t, r) => t + r[0], 0) !== p.pts) err(L.id, 'lab part ' + 'abcd'[i] + ' needs q, pts, answer and a rubric that adds up to pts') });
  }
  const T = L.teacher;
  if (!T) { err(L.id, 'no teacher kit'); continue }
  ['overview', 'objectives', 'csta', 'cte', 'wida', 'warmup', 'teach', 'guided', 'exit', 'classwork', 'misconceptions', 'career'].forEach(k => { if (!T[k]) err(L.id, 'teacher.' + k + ' missing') });
  const W = T.classwork || {};
  ['A', 'B', 'C', 'D', 'E', 'reflect'].forEach(k => { if (!W[k]) err(L.id, 'classwork.' + k + ' missing') });
  (W.D || []).forEach((q, i) => { if (!(q.c >= 0 && q.c < q.a.length)) err(L.id, 'classwork D' + (i + 1) + ' answer out of range') });
  if (W.E) W.E.frames.forEach(([s, a]) => { if (!W.E.bank.includes(a)) err(L.id, 'frame answer "' + a + '" not in the word bank'); if (!s.includes('___')) err(L.id, 'frame without ___') });
}
console.log(CSAC.LESSONS.length + ' lessons, ' + CSAC.count() + ' challenges, ' + CSAC.LESSONS.filter(L => L.lab).length + ' labs, ' + bad + ' problems');
process.exit(bad ? 1 : 0);
