// Checks the AP Cybersecurity Classroom Edition lessons: at least 10 challenges each, valid answers, teacher kit parts.
// Run: node tools/apcyber/check.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), DIR = path.join(ROOT, 'academy/apcyber');
require(path.join(DIR, 'units.js'));
fs.readdirSync(path.join(DIR, 'lessons')).filter(f => /^u\d\.js$/.test(f)).sort().forEach(f => require(path.join(DIR, 'lessons', f)));
const CY = globalThis.CY; let bad = 0;
const err = (L, m) => { bad++; console.log(L + ': ' + m) };
for (const L of CY.LESSONS) {
  if (!CY.OUTLINE.find(o => o.id === L.id)) err(L.id, 'not in CY.OUTLINE');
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
    if (!['mc', 'multi', 'sort', 'order', 'spot', 'type', 'term'].includes(c.t)) err(id, 'unknown type');
  });
  const T = L.teacher;
  if (!T) { err(L.id, 'no teacher kit'); continue }
  ['overview', 'objectives', 'csta', 'cte', 'wida', 'warmup', 'teach', 'guided', 'exit', 'classwork', 'misconceptions', 'career'].forEach(k => { if (!T[k]) err(L.id, 'teacher.' + k + ' missing') });
  const W = T.classwork || {};
  ['A', 'B', 'C', 'D', 'E', 'reflect'].forEach(k => { if (!W[k]) err(L.id, 'classwork.' + k + ' missing') });
  (W.D || []).forEach((q, i) => { if (!(q.c >= 0 && q.c < q.a.length)) err(L.id, 'classwork D' + (i + 1) + ' answer out of range') });
  if (W.E) W.E.frames.forEach(([s, a]) => { if (!W.E.bank.includes(a)) err(L.id, 'frame answer "' + a + '" not in the word bank'); if (!s.includes('___')) err(L.id, 'frame without ___') });
}
console.log(CY.LESSONS.length + ' lessons, ' + CY.count() + ' challenges, ' + bad + ' problems');
process.exit(bad ? 1 : 0);
