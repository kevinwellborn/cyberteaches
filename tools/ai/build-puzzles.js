// Builds assets/ai/rover.json, python.json, apcyber.json, apcsp.json, apnetworking.json, aiolympiad.json, apcspself.json, apcyberself.json, apnetself.json, apcsaself.json, secplusself.json and aixself.json: what the AI hint coach and "Explain in
// my language" need to know about each puzzle or AP Cybersecurity Classroom challenge (tools "hint" and "ell" in
// functions/learn.js). The browser sends only the puzzle id, the student's program and the last
// message; the puzzle itself is looked up here, so the hint coach can't be used for anything else.
//   node tools/ai/build-puzzles.js           write both files
//   node tools/ai/build-puzzles.js --check   exit 1 if either is out of date (run after changing or adding puzzles)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function rover(family) {
  const ctx = {window: {}, document: {documentElement: {dataset: {}, style: {setProperty() {}}}}, console};
  vm.createContext(ctx);
  if (family) vm.runInContext(read('academy/family/rover/levels.js'), ctx);   // Family Edition puzzles replace LEVELS
  vm.runInContext(read('academy/course.js') + '\n;this.__out = {LEVELS, UNITS};', ctx);
  const page = read('academy/index.html');
  const blocks = vm.runInNewContext('(' + /const BLOCKS = (\{[\s\S]*?\n\});/.exec(page)[1] + ')');
  const {LEVELS, UNITS} = ctx.__out, out = {};
  for (const l of LEVELS) {
    if (l.drive) continue;   // drive puzzles are played with the keyboard, not a program
    const u = UNITS.find(x => x.n === l.unit) || {};
    out[l.n] = {lesson: `Lesson ${l.unit}: ${u.title || ''}`.trim(), title: l.title, level: l.level, goal: l.goal, map: l.map,
      dir: ['up', 'right', 'down', 'left'][l.dir || 0], blocks: (l.blocks || []).map(b => (blocks[b] || {}).label || b),
      goalBlocks: l.ideal, maxBlocks: l.maxBlocks || null, charges: l.charges || null, hint: l.hint};
  }
  return out;
}

function python() {
  const ctx = {window: {}, console};
  vm.createContext(ctx);
  vm.runInContext(read('academy/python/levels.js'), ctx);
  const W = ctx.window, out = {};
  for (const l of W.PQ_LEVELS) {
    if (l.duel || !l.id) continue;
    const ls = W.PQ_LESSONS.find(x => x.n === l.lesson) || {};
    out[l.id] = {lesson: `${ls.title || ''}: ${ls.topic || ''}`, intro: ls.intro || '', name: l.name, goal: l.goal, tip: l.tip || '',
      map: l.map || (l.variants || [])[0] || null, changes: !!(l.variants && l.variants.length > 1), par: l.par,
      bag: l.bag || null, hearts: l.hearts || null, guardStrength: l.hp || null, start: l.start || ''};
  }
  return out;
}

// AP Cybersecurity Classroom Edition challenges, keyed like the course's stars ('1.1-3' = Lesson 1.1, challenge 3).
// Plain text only; the right answer is included so the coach can steer toward it without saying it.
// AP CSP (CSPC) and AP Networking (APN) Classroom Editions use the same challenge format; every lessons/*.js file is read.
function classroom(dir, global) {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  const lessons = fs.readdirSync(path.join(ROOT, 'academy', dir, 'lessons')).filter(f => /^u\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
  for (const f of ['units.js', ...lessons.map(f => 'lessons/' + f)]) vm.runInContext(read(`academy/${dir}/${f}`), ctx);
  const ent = {amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ', rarr: '→', larr: '←', middot: '·', hellip: '…', mdash: '-', ndash: '-'};
  const txt = h => String(h == null ? '' : h).replace(/<br\s*\/?>|<\/(p|li|div|tr)>/gi, '\n').replace(/<[^>]*>/g, '')
    .replace(/&(#?\w+);/g, (m, e) => ent[e] != null ? ent[e] : m).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  const scene = s => {
    if (!s) return '';
    if (s.email) return 'Email\n' + [['From', s.email.from], ['Reply-To', s.email.replyTo], ['To', s.email.to], ['Subject', s.email.subject]]
      .filter(x => x[1]).map(x => x[0] + ': ' + x[1]).join('\n') + '\n' + s.email.body + (s.email.attach ? '\nAttachment: ' + s.email.attach : '');
    if (s.sms) return 'Text message from ' + s.sms.from + ':\n' + s.sms.body;
    if (s.browser) return 'Web page at ' + s.browser.url + (s.browser.lock === false ? ' (Not secure)' : '') + '\n' + txt(s.browser.html || s.browser.body || '');
    if (s.url) return 'Web address: ' + s.url;
    if (s.log) return 'Log:\n' + s.log.join('\n');
    if (s.chat) return 'Chat:\n' + s.chat.map(m => m[0] + ': ' + m[1]).join('\n');
    if (s.term) return (s.term.title || 'Command Prompt') + ' window:\n' + s.term.lines.map(l => l.startsWith('>') ? (s.term.prompt || 'C:\\>') + ' ' + l.slice(1).trim() : l).join('\n');
    if (s.table) return 'Table:\n' + s.table.map(r => r.join(' | ')).join('\n');
    if (s.code) return 'Code:\n' + s.code;
    if (s.note) return s.note;
    if (s.paper) return s.paper;
    return '';
  };
  const TYPES = {mc: 'Choose one', multi: 'Choose all that apply', sort: 'Sort it', order: 'Put in order', spot: 'Spot the clues', type: 'Type the answer', term: 'Terminal command'};
  const out = {};
  for (const L of ctx[global].LESSONS) for (const c of L.challenges) {
    const x = {lesson: `Lesson ${L.id}: ${L.title}`, type: TYPES[c.t] || c.t, title: txt(c.title), scene: scene(c.scene), q: txt(c.q)};
    if (c.t === 'mc') { x.choices = c.a.map(txt); x.answer = txt(c.a[c.c]); }
    else if (c.t === 'multi') { x.choices = c.a.map(txt); x.answer = c.c.map(i => txt(c.a[i])).join('; '); }
    else if (c.t === 'sort') { x.groups = c.bins.map(txt); x.items = c.items.map(i => txt(i[0])); x.answer = c.items.map(i => txt(i[0]) + ' -> ' + txt(c.bins[i[1]])).join('; '); }
    else if (c.t === 'order') { x.items = c.items.map(txt); x.answer = 'Right order: ' + c.items.map(txt).join(' -> '); }
    else if (c.t === 'spot') { x.lines = c.lines.map(String); x.answer = 'Clue lines: ' + c.c.map(i => c.lines[i]).join(' / '); }
    else {
      if (c.out) x.screen = c.out;
      x.answer = 'Accepted: ' + (c.ans || []).map(a => String(a).startsWith('re:') ? 'pattern ' + String(a).slice(3) : a).join(' or ');
    }
    if (c.hint) x.hint = txt(c.hint);
    if (c.why) x.why = txt(c.why);
    out[c.key] = x;
  }
  return out;
}

// AI Olympiad self-study course (ai-olympiad/index.html = Unit 1, ai-olympiad/unit-N/index.html): the Python exercises,
// keyed '<unit>-<exercise id>' ('2-5a' = Unit 2, Exercise 5a). The solution and built-in hint are private: the coach
// uses them to aim its hint and never copies them (the page shows them too, after a hint or two checks).
function aiolympiad() {
  const txt = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const out = {};
  for (let u = 1; u <= 11; u++) {
    const f = u === 1 ? 'ai-olympiad/index.html' : `ai-olympiad/unit-${u}/index.html`;
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    const page = read(f), i = page.indexOf('const L = '), j = page.indexOf('L.forEach(l=>l.blocks.push', i);
    const L = vm.runInNewContext('(' + page.slice(i + 10, j).trim().replace(/;$/, '') + ')');
    L.forEach((l, k) => l.blocks.filter(b => b.t === 'ex').forEach(b => {
      out[u + '-' + b.id] = {lesson: `Unit ${u}, Lesson ${u === 1 ? '' : u + '.'}${k + 1}: ${l.title}`, title: txt(b.title), bug: !!b.bug,
        task: txt(b.task), start: b.start || '', hint: txt(b.hint), solution: b.sol || ''};
    }));
  }
  return out;
}

// AP CSP self-study course (apcsp/): the four AP-style practice questions on each topic page, keyed '<topic>-<n>'
// ('3.10-2' = Topic 3.10, question 2). Same challenge format as the Classroom Editions, so learn.js treats it as one.
// These are the self-study questions (apcsp/questions.js), not the Classroom Edition's.
function apcspself() {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['content.js', 'questions.js']) vm.runInContext(read('apcsp/' + f), ctx);
  const out = {};
  for (const u of ctx.AP_UNITS) for (const t of u.topics) (t.quiz || []).forEach((q, i) => {
    out[t.id + '-' + (i + 1)] = {lesson: `Big Idea ${u.num}: ${u.title}, Topic ${t.id}: ${t.title}`, type: 'Choose one', title: '',
      scene: q.st ? (/[←{}]|PROCEDURE|DISPLAY|REPEAT/.test(q.st) ? 'Code:\n' : '') + q.st : '', q: q.q, choices: q.a.slice(), answer: q.a[q.c], why: q.why || ''};
  });
  return out;
}

// AP Cybersecurity self-study course (apcybersecurity/): the four AP-style practice questions on each topic page, keyed '<topic>-<n>'.
// These are the self-study questions (apcybersecurity/questions.js), not the Classroom Edition's (academy/apcyber/).
function apcyberself() {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['content.js', 'questions.js']) vm.runInContext(read('apcybersecurity/' + f), ctx);
  const out = {};
  for (const u of ctx.AP_UNITS) for (const t of u.topics) (t.quiz || []).forEach((q, i) => {
    out[t.id + '-' + (i + 1)] = {lesson: `Unit ${u.num}: ${u.title}, Topic ${t.id}: ${t.title}`, type: 'Choose one', title: '',
      scene: q.st || '', q: q.q, choices: q.a.slice(), answer: q.a[q.c], why: q.why || ''};
  });
  return out;
}

// AP Networking self-study course (networking/course/): the four practice questions on each topic page, keyed '<topic>-<n>'.
// These are the self-study questions (networking/course/content.js), not the Classroom Edition's (academy/apnetworking/).
function apnetself() {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('networking/course/content.js'), ctx);
  const out = {};
  for (const u of ctx.NET_UNITS) for (const t of u.topics) (t.quiz || []).forEach((q, i) => {
    out[t.id + '-' + (i + 1)] = {lesson: `Unit ${u.num}: ${u.title}, Topic ${t.id}: ${t.title}`, type: 'Choose one', title: '',
      scene: q.st || '', q: q.q, choices: q.a.slice(), answer: q.a[q.c], why: q.why || ''};
  });
  return out;
}

// AP CSA self-study course (apcsa/): the practice questions on each topic page, keyed '<topic>-<n>' in the page's order
// (apcsa/questions.js, then Kevin's book questions from apcsa/book-questions.js). Not the Classroom Edition (academy/apcsa/).
function apcsaself() {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['apcsa/content.js', 'apcsa/questions.js', 'apcsa/book-questions.js']) vm.runInContext(read(f), ctx);
  const out = {};
  for (const u of ctx.AP_UNITS) for (const t of u.topics) (t.quiz || []).forEach((q, i) => {
    out[t.id + '-' + (i + 1)] = {lesson: `Unit ${u.num}: ${u.title}, Topic ${t.id}: ${t.title}`, type: 'Choose one', title: '',
      scene: [q.pre, q.st].filter(Boolean).join('\n'), q: q.q, choices: q.a.slice(), answer: q.a[q.c], why: q.why || ''};
  });
  return out;
}

// CompTIA Security+ self-study course (securityplus/): the exam-style practice questions on each lesson page, keyed '<lesson>-<n>'
// (securityplus/questions.js, all original scenarios). There is no Classroom Edition of Security+.
function secplusself() {
  const ctx = {console};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['securityplus/content.js', 'securityplus/questions.js']) vm.runInContext(read(f), ctx);
  const out = {};
  for (const u of ctx.AP_UNITS) for (const t of u.topics) (t.quiz || []).forEach((q, i) => {
    out[t.id + '-' + (i + 1)] = {lesson: `Domain ${u.num}.0: ${u.title}, Lesson ${t.id}: ${t.title}`, type: 'Choose one', title: '',
      scene: q.st || '', q: q.q, choices: q.a.slice(), answer: q.a[q.c], why: q.why || ''};
  });
  return out;
}

// AI Explorers self-study course (ai-explorers/, middle school, no coding): the quick checks, sorting and line puzzles in the
// page's lessons, keyed '<lesson>-<block index>' ('2-7' = Lesson 2, block 7 of L[1].blocks). Paint by numbers and the boss
// rounds have no AI help. Line puzzle lines are listed A to Z, so the order the student must find is only in the private answer.
// The Classroom Edition (academy/aiexplorers/) has its own challenges and no AI help; it is not read here.
function aixself() {
  const txt = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
  const page = read('ai-explorers/index.html'), i = page.indexOf('const L = '), j = page.indexOf('L.forEach(l=>l.blocks.push', i);
  const L = vm.runInNewContext('(' + page.slice(i + 10, j).trim().replace(/;$/, '') + ')');
  const out = {};
  L.forEach((l, n) => l.blocks.forEach((b, k) => {
    const lesson = `Unit 1, Lesson ${n + 1}: ${l.title}`, id = (n + 1) + '-' + k;
    if (b.t === 'quiz') out[id] = {lesson, type: 'Choose one', title: '', scene: b.code ? 'Pseudocode:\n' + b.code : '', q: txt(b.q), choices: b.o.map(txt), answer: txt(b.o[b.a]), why: txt(b.why)};
    if (b.t === 'sort') out[id] = {lesson, type: 'Sort each item into a group', title: txt(b.title), scene: '', q: txt(b.task), groups: b.bins.map(txt), items: b.items.map(x => txt(x[0])),
      answer: b.items.map(x => `${txt(x[0])} -> ${txt(b.bins[x[1]])}`).join('; '), why: txt(b.why)};
    if (b.t === 'order') out[id] = {lesson, type: 'Put the steps in order', title: txt(b.title), scene: '', q: txt(b.task), items: b.lines.map(txt).slice().sort(),
      answer: b.lines.map((x, m) => `${m + 1}. ${txt(x)}`).join(' '), why: ''};
  }));
  return out;
}

const files = {'assets/ai/rover.json': rover(), 'assets/ai/roverfam.json': rover(true), 'assets/ai/python.json': python(), 'assets/ai/apcyber.json': classroom('apcyber', 'CY'),
  'assets/ai/apcsp.json': classroom('apcsp', 'CSPC'), 'assets/ai/apnetworking.json': classroom('apnetworking', 'APN'), 'assets/ai/aiolympiad.json': aiolympiad(),
  'assets/ai/apcspself.json': apcspself(), 'assets/ai/apcyberself.json': apcyberself(), 'assets/ai/apnetself.json': apnetself(),
  'assets/ai/apcsaself.json': apcsaself(), 'assets/ai/secplusself.json': secplusself(), 'assets/ai/aixself.json': aixself()};
let stale = false;
for (const [f, d] of Object.entries(files)) {
  const json = JSON.stringify(d) + '\n', p = path.join(ROOT, f);
  if (process.argv.includes('--check')) { if ((fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '') !== json) { console.error(f + ' is out of date: run node tools/ai/build-puzzles.js'); stale = true } }
  else { fs.writeFileSync(p, json); console.log(`wrote ${f}: ${Object.keys(d).length} puzzles, ${(json.length / 1024).toFixed(0)} KB`) }
}
if (stale) process.exit(1); else if (process.argv.includes('--check')) console.log('puzzle files are up to date');
