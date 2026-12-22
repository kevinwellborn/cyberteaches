// Builds Quiz Battle sets for the AI Foundations Classroom Edition from the lesson files (copy of tools/digcit/quiz-build.js).
// Writes academy/quiz/aifound-sets.js (keys aif1.1, aif1.2, …, course 'aifound'). Run after lesson changes:
//   node tools/aifound/quiz-build.js
// Each set has 10 questions: the 4 classwork multiple-choice questions, vocabulary questions,
// the online multiple-choice challenges that need no picture, and "which group?" questions from sort challenges.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), DIR = path.join(ROOT, 'academy/aifound');
require(path.join(DIR, 'units.js'));
fs.readdirSync(path.join(DIR, 'lessons')).filter(f => /^u\d\.js$/.test(f)).sort().forEach(f => require(path.join(DIR, 'lessons', f)));
const CY = globalThis.AIF;   // (named CY to match tools/apcyber/quiz-build.js)

const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hash = str => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const pick = (arr, n, seed) => { const a = arr.slice(); let s = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a.slice(0, n) };
// A question: q is plain text (the quiz escapes it), opts are HTML, a = right index. Right answer moved so it is not always A.
function Q(q, opts, a) {
  q = plain(q); opts = opts.map(o => esc(plain(o)));
  if (opts.every(o => /^\d+$/.test(o))) { // numbers: smallest to largest
    const right = opts[a]; opts = opts.slice().sort((x, y) => x - y); a = opts.indexOf(right);
  } else if (opts.length >= 3) {
    const r = hash(q) % opts.length;
    if (r) { opts = opts.slice(r).concat(opts.slice(0, r)); a = (a - r + opts.length) % opts.length }
  }
  return { q, time: q.length > 110 ? 30 : 20, opts, a };
}

const out = {}; let total = 0;
for (const L of CY.LESSONS) {
  const seed = hash(L.id), qs = [], seen = new Set();
  // Skip a question whose right answer says nearly the same thing as one already in the set.
  const words = t => new Set(plain(t).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w.length >= 3));
  const same = x => { const w = words(x.opts[x.a]); return qs.some(y => { const v = words(y.opts[y.a]);
    const common = [...w].filter(t => v.has(t)).length; return common && common >= Math.min(w.size, v.size) * 0.5 }) };
  const add = (x, force) => { if (x && !seen.has(x.q) && x.opts.length >= 2 && x.opts.length <= 4 && (force || !same(x))) { seen.add(x.q); qs.push(x) } };
  const T = L.teacher || {};
  // 1. Classwork multiple choice (students have not seen these online).
  ((T.classwork || {}).D || []).forEach(d => add(Q(d.q, d.a, d.c), true));
  // 2. Two vocabulary questions.
  pick(L.vocab, 2, seed).forEach(v => {
    const others = pick(L.vocab.filter(w => w !== v), 3, seed + 1).map(w => w[0]);
    add(Q(`Which word means: "${v[1]}"?`, [v[0], ...others], 0));
  });
  // 3. Online multiple-choice challenges that do not need a picture (4 options at most).
  const mcs = L.challenges.filter(c => c.t === 'mc' && !c.scene && !c.keep && c.a.length <= 4);
  for (const c of pick(mcs, mcs.length, seed + 2)) { if (qs.length >= 9) break; add(Q(c.q.replace(/^AP-style:\s*/, ''), c.a, c.c)) }
  // 4. Fill to 10 with "which group?" questions from sort challenges, then more multiple choice.
  const sorts = L.challenges.filter(c => c.t === 'sort' && c.bins.length >= 2 && c.bins.length <= 4);
  const items = [];
  sorts.forEach(c => c.items.forEach(([text, b]) => items.push({ c, text, b })));
  // Sort prompts that read badly once "Sort each…" is cut off get their own question.
  const SORT_Q = {
    'Sort each statement: is it true of rule-based programs or of machine learning models?': 'Is this true of rule-based programs or of machine learning models?',
    'Sort each mistake.': 'Which kind of mistake is this?',
    'A school helper bot has two intents. Sort each question.': 'Which intent should the school helper bot match?',
  };
  const sortQ = it => SORT_Q[plain(it.c.q)] ? Q(`"${plain(it.text).replace(/^"(.*)"$/, '$1')}"${/[.!?]$/.test(plain(it.text).replace(/"$/, '')) ? '' : '.'} ${SORT_Q[plain(it.c.q)]}`, it.c.bins, it.b) : Q(`"${plain(it.text).replace(/^"(.*)"$/, '$1')}"${/[.!?]$/.test(plain(it.text).replace(/"$/, '')) ? '' : '.'} ${plain(it.c.q).replace(/\s*Sort each [^.?]*[.?]$/, '').replace(/each one/g, 'this one').replace(/\s*Sort them\.?$/, '').replace(/\beach ([A-Za-z]+)\b/g, 'this $1').replace(/^Which actions teach/, 'Does this teach').replace(/\bEach ([a-z]+)\b/g, 'This $1')}`, it.c.bins, it.b);
  const sortItems = pick(items, items.length, seed + 3); let sortsUsed = 0;
  const mcQ = c => Q(c.q.replace(/^AP-style:\s*/, ''), c.a, c.c);
  const vocabQ = v => Q(`Which word means: "${v[1]}"?`, [v[0], ...pick(L.vocab.filter(w => w !== v), 3, seed + 4).map(w => w[0])], 0);
  // First without near-repeats, then (only if still short) allow them.
  for (const force of [false, true]) {
    for (const it of sortItems) { if (qs.length >= 10 || sortsUsed >= 3) break; const n = qs.length; add(sortQ(it), force); if (qs.length > n) sortsUsed++ }
    for (const c of mcs) { if (qs.length >= 10) break; add(mcQ(c), force) }
    for (const v of L.vocab) { if (qs.length >= 10) break; add(vocabQ(v), force) }
    for (const it of sortItems) { if (qs.length >= 10) break; add(sortQ(it), force) }
  }
  if (qs.length < 10) throw new Error(L.id + ': only ' + qs.length + ' quiz questions');
  out['aif' + L.id] = { course: 'aifound', id: L.id, title: L.title, label: 'AI Foundations · Lesson ' + L.id, questions: qs.slice(0, 10) };
  total += 10;
}
const js = `// Quiz Battle sets for the AI Foundations Classroom Edition. GENERATED by tools/aifound/quiz-build.js from academy/aifound/lessons/: do not edit by hand.
// Hidden from the default Quiz Battle list; shown with host.html?course=aifound or ?lesson=aif1.1.
(function(){ Object.assign(window.QUIZZES = window.QUIZZES || {}, ${JSON.stringify(out)}); })();
`;
fs.writeFileSync(path.join(ROOT, 'academy/quiz/aifound-sets.js'), js);
console.log(`Wrote ${Object.keys(out).length} AI Foundations quiz sets (${total} questions) to academy/quiz/aifound-sets.js`);
