// Builds assets/ai/reviews.json: the written questions (Part 4, REVIEW.quizOpen) of every Rover Coding and Python Quest
// review quiz, for the AI grading on the Teacher Dashboard (tool "written" in functions/learn.js) and for the dashboard itself.
//   node tools/ai/build-reviews.js           write assets/ai/reviews.json
//   node tools/ai/build-reviews.js --check   exit 1 if it is out of date (run after editing quizOpen in a review's data.js)
// Keys are the quiz's score key: 'u' + REVIEW.unit (u1, u10, up3 ...), the same key as review.u1 on a student's record.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'assets', 'ai', 'reviews.json');
const text = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

function build() {
  const out = {};
  const dirs = [['academy/review', 'Rover Coding (block coding with a rover on a grid)'], ['academy/python/review', 'Python Quest (typed Python that moves an explorer in a temple game)']];
  for (const [dir, course] of dirs) {
    for (const d of fs.readdirSync(path.join(ROOT, dir)).sort()) {
      const f = path.join(ROOT, dir, d, 'data.js');
      if (!fs.existsSync(f)) continue;
      delete require.cache[f];
      const R = require(f);
      if (!R.quizOpen || !R.quizOpen.length) continue;
      const key = 'u' + R.unit;
      if (out[key]) throw new Error('two reviews use ' + key);
      out[key] = {name: R.name, title: R.title, course, lessons: R.lessons, page: `/${dir}/${d}/quiz.html`,
        questions: R.quizOpen.map(q => ({q: text(q.q), frame: q.frame || '', points: q.points, sample: q.sample}))};
    }
  }
  // AP Cybersecurity Classroom Edition unit reviews (#R1-#R5): written questions in academy/apcyber/written.js, saved as review.ucyN.
  {
    const vm = require('vm'), ctx = {window: {}};
    vm.createContext(ctx);
    for (const f of ['academy/apcyber/units.js', 'academy/apcyber/written.js', 'academy/apcyber/final.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
    const CY = ctx.window.CY;
    for (const [u, qs] of Object.entries(CY.WRITTEN)) {
      const unit = CY.UNITS.find(x => x.u === +u);
      out['ucy' + u] = {name: `Unit ${u} Review`, title: unit.title, course: 'AP Cybersecurity Classroom Edition (cybersecurity for high school students)',
        lessons: CY.OUTLINE.filter(o => o.unit === +u).map(o => o.id), page: `/academy/apcyber/#R${u}`,
        questions: qs.map(q => ({q: q.q, frame: q.frame, points: q.points, sample: q.sample}))};
    }
    // Semester final exam Part B (academy/apcyber/final.js), saved as review.ucyf1. The scoring points and samples are only in
    // the encrypted key (tools/apcyber/final-build.js): the learnHelp function puts them in, the dashboard decrypts them for teachers.
    const F = CY.FINAL;
    out['u' + F.key] = {name: F.title, title: 'Units ' + F.units.join(', '), course: 'AP Cybersecurity Classroom Edition (cybersecurity for high school students)',
      lessons: CY.OUTLINE.filter(o => F.units.includes(o.unit)).map(o => o.id), page: `/academy/apcyber/#${F.id}`, locked: true,
      questions: F.written.map(q => ({q: q.q, frame: q.frame, points: Array.from({length: q.n}, (_, k) => `Scoring point ${k + 1} (in the locked answer key)`), sample: ''}))};
  }
  // AP CSP Classroom Edition unit reviews (#R1-#R5): written questions in academy/apcsp/written.js, saved as review.ucspN.
  {
    const vm = require('vm'), ctx = {window: {}};
    vm.createContext(ctx);
    for (const f of ['academy/apcsp/units.js', 'academy/apcsp/written.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
    const CSPC = ctx.window.CSPC;
    for (const [u, qs] of Object.entries(CSPC.WRITTEN)) {
      const unit = CSPC.UNITS.find(x => x.u === +u);
      out['ucsp' + u] = {name: `Unit ${u} Review`, title: unit.title, course: 'AP CSP Classroom Edition (AP Computer Science Principles for high school students)',
        lessons: CSPC.OUTLINE.filter(o => o.unit === +u).map(o => o.id), page: `/academy/apcsp/#R${u}`,
        questions: qs.map(q => ({q: q.q, frame: q.frame, points: q.points, sample: q.sample}))};
    }
  }
  // AP Networking Classroom Edition unit reviews (#R1-#R4): written questions in academy/apnetworking/written.js, saved as review.uapnN.
  {
    const vm = require('vm'), ctx = {window: {}};
    vm.createContext(ctx);
    for (const f of ['academy/apnetworking/units.js', 'academy/apnetworking/written.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
    const APN = ctx.window.APN;
    for (const [u, qs] of Object.entries(APN.WRITTEN)) {
      const unit = APN.UNITS.find(x => x.u === +u);
      out['uapn' + u] = {name: `Unit ${u} Review`, title: unit.title, course: 'AP Networking Classroom Edition (AP Networking for high school students)',
        lessons: APN.OUTLINE.filter(o => o.unit === +u).map(o => o.id), page: `/academy/apnetworking/#R${u}`,
        questions: qs.map(q => ({q: q.q, frame: q.frame, points: q.points, sample: q.sample}))};
    }
  }
  // Digital Citizenship Classroom Edition unit reviews (#R1-#R5): written questions in academy/digcit/written.js, saved as review.udctN.
  {
    const vm = require('vm'), ctx = {window: {}};
    vm.createContext(ctx);
    for (const f of ['academy/digcit/units.js', 'academy/digcit/written.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
    const DCT = ctx.window.DCT;
    for (const [u, qs] of Object.entries(DCT.WRITTEN)) {
      const unit = DCT.UNITS.find(x => x.u === +u);
      out['udct' + u] = {name: `Unit ${u} Review`, title: unit.title, course: 'Digital Citizenship Classroom Edition (digital citizenship for middle school students)',
        lessons: DCT.OUTLINE.filter(o => o.unit === +u).map(o => o.id), page: `/academy/digcit/#R${u}`,
        questions: qs.map(q => ({q: q.q, frame: q.frame, points: q.points, sample: q.sample}))};
    }
  }
  // AI Foundations Classroom Edition unit reviews (#R1-#R5): written questions in academy/aifound/written.js, saved as review.uaifN.
  {
    const vm = require('vm'), ctx = {window: {}};
    vm.createContext(ctx);
    for (const f of ['academy/aifound/units.js', 'academy/aifound/written.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
    const AIF = ctx.window.AIF;
    for (const [u, qs] of Object.entries(AIF.WRITTEN)) {
      const unit = AIF.UNITS.find(x => x.u === +u);
      out['uaif' + u] = {name: `Unit ${u} Review`, title: unit.title, course: 'AI Foundations Classroom Edition (no-code AI literacy for grades 6-12)',
        lessons: AIF.OUTLINE.filter(o => o.unit === +u).map(o => o.id), page: `/academy/aifound/#R${u}`,
        questions: qs.map(q => ({q: q.q, frame: q.frame, points: q.points, sample: q.sample}))};
    }
  }
  return JSON.stringify(out, null, 1) + '\n';
}
const json = build();
if (process.argv.includes('--check')) {
  if ((fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '') !== json) { console.error('assets/ai/reviews.json is out of date: run node tools/ai/build-reviews.js'); process.exit(1); }
  console.log('assets/ai/reviews.json is up to date');
} else {
  fs.writeFileSync(OUT, json);
  console.log('wrote assets/ai/reviews.json:', Object.keys(JSON.parse(json)).join(', '));
}
