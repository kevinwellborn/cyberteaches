// Checks the AI Foundations Classroom Edition lessons: at least 10 challenges each, valid answers, teacher kit parts.
// Run: node tools/aifound/check.js   (-v also prints how winnable each lab mission is)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), DIR = path.join(ROOT, 'academy/aifound');
require(path.join(DIR, 'units.js'));
require('../lessons-split.js').load('aifound');   // the FULL lessons with the teacher kit (tools/aifound/keys/lessons, git-ignored; restore: node tools/lessons-split.js aifound unlock)
const AIF = globalThis.AIF, VERBOSE = process.argv.includes('-v'); let bad = 0;
const err = (L, m) => { bad++; console.log(L + ': ' + m) };
for (const L of AIF.LESSONS) {
  if (!AIF.OUTLINE.find(o => o.id === L.id)) err(L.id, 'not in AIF.OUTLINE');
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
  const T = L.teacher;
  if (!T) { err(L.id, 'no teacher kit'); continue }
  ['overview', 'objectives', 'csta', 'cte', 'wida', 'warmup', 'teach', 'guided', 'exit', 'classwork', 'misconceptions', 'career'].forEach(k => { if (!T[k]) err(L.id, 'teacher.' + k + ' missing') });
  const W = T.classwork || {};
  ['A', 'B', 'C', 'D', 'E', 'reflect'].forEach(k => { if (!W[k]) err(L.id, 'classwork.' + k + ' missing') });
  (W.D || []).forEach((q, i) => { if (!(q.c >= 0 && q.c < q.a.length)) err(L.id, 'classwork D' + (i + 1) + ' answer out of range') });
  if (W.E) W.E.frames.forEach(([s, a]) => { if (!W.E.bank.includes(a)) err(L.id, 'frame answer "' + a + '" not in the word bank'); if (!s.includes('___')) err(L.id, 'frame without ___') });
}
// Browser AI Labs (labs.js): every mission must be winnable, and every answer index must be valid.
require(path.join(DIR, 'labs.js'));
const lbl = (x) => x.shown != null ? x.shown : x.y;
for (const [u, LAB] of Object.entries(AIF.SIM_LABS || {})) {
  if (LAB.cases.length !== 4) err('Lab ' + u, 'needs 4 missions');
  for (const c of LAB.cases) {
    const id = 'Lab ' + u + c.id + ' (' + c.kind + ')';
    (c.qs || []).forEach((q, i) => { if (!(q.c >= 0 && q.c < q.a.length)) err(id, 'check question ' + (i + 1) + ' answer out of range') });
    if (c.kind === 'label') c.items.forEach(x => { if (!(x[2] >= 0 && x[2] < c.bins.length)) err(id, 'item in a missing bin: ' + x[1]) });
    if (c.kind === 'decide') c.cases.forEach((q, i) => { if (!(q.c >= 0 && q.c < q.a.length)) err(id, 'case ' + (i + 1) + ' answer out of range') });
    if (c.kind === 'claims') c.claims.forEach(x => { if (![0, 1, 2].includes(x[1])) err(id, 'bad verdict: ' + x[0]) });
    if (c.kind === 'prompt') c.parts.forEach(p => { if (p.opts.filter(o => o[1]).length !== 1) err(id, 'part "' + p.name + '" needs exactly one good option') });
    if (c.kind === 'threshold') { const ok = []; for (let t = 0; t <= 100; t += 5) { const fn = c.items.filter(x => x[2] < t && x[3]).length, fp = c.items.filter(x => x[2] >= t && !x[3]).length; if (fn <= c.goal.fn && fp <= c.goal.fp) ok.push(t) } if (!ok.length) err(id, 'no threshold meets the goal'); else if (VERBOSE) console.log(id + ': goal met at threshold ' + ok.join(', ')) }
    if (c.kind === 'train') {
      // Robust nearest neighbor: a tie between examples with different labels counts as wrong (it depends on click order).
      const acc = tr => c.test.filter(x => { let bd = 1e9, labs = new Set(); tr.forEach(t => { const d = (t.f[0] - x.f[0]) ** 2 + (t.f[1] - x.f[1]) ** 2; if (d < bd) { bd = d; labs = new Set([lbl(t)]) } else if (d === bd) labs.add(lbl(t)) }); return labs.size === 1 && labs.has(x.y) }).length / c.test.length;
      let best = 0, n = 0, sum = 0; const P = c.pool, k = c.max;
      const rec = (start, pick) => { if (pick.length >= 2) { const a = acc(pick.map(i => P[i])); best = Math.max(best, a); if (pick.length === k) { n++; sum += a } } if (pick.length === k) return; for (let i = start; i < P.length; i++) rec(i + 1, [...pick, i]) };
      rec(0, []);
      if (best < 1) err(id, 'no training set reaches 100% (best ' + Math.round(best * 100) + '%)');
      if (VERBOSE) console.log(id + ': best ' + Math.round(best * 100) + '%, average of all ' + k + '-example picks ' + Math.round(100 * sum / n) + '%');
    }
    if (c.kind === 'bot') {
      const STOP = new Set('a an the is are do does you your i my me we to of for on in at and or it can what when where how who this that there be am will with have has get any'.split(' '));
      const words = t => String(t).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => w.replace(/(ing|es|s)$/, ''));
      const match = (assign, text) => { const tw = new Set(words(text)); let best = 'fallback', bs = 0; c.intents.forEach(([iid]) => c.phrases.forEach(([p], i) => { if (assign[i] !== iid) return; const sc = words(p).filter(w => tw.has(w)).length; if (sc > bs) { bs = sc; best = iid } })); return best };
      const assign = {}; c.phrases.forEach(([, want], i) => { if (want) assign[i] = want });
      const wrong = c.tests.filter(([t, want]) => match(assign, t) !== want);
      if (wrong.length) err(id, 'the intended answers miss: ' + wrong.map(w => w[0]).join(' | '));
      const all = {}; c.phrases.forEach(([, want], i) => { all[i] = want || c.intents[0][0] });
      if (VERBOSE) console.log(id + ': intended training = 100%; with the extra phrase used: ' + Math.round(100 * c.tests.filter(([t, w]) => match(all, t) === w).length / c.tests.length) + '%');
    }
  }
}
// Every lesson needs a Quiz Battle set (node tools/aifound/quiz-build.js).
const quizSets = fs.readFileSync(path.join(ROOT, 'academy/quiz/aifound-sets.js'), 'utf8');
AIF.LESSONS.forEach(L => { if (!quizSets.includes('"aif' + L.id + '"')) err(L.id, 'no Quiz Battle set: run node tools/aifound/quiz-build.js') });
console.log(AIF.LESSONS.length + ' lessons, ' + AIF.count() + ' challenges, ' + bad + ' problems');
process.exit(bad ? 1 : 0);
