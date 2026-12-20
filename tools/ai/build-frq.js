// Builds assets/ai/frq.json: the free-response questions of the AP practice exams, in plain text, for the AI
// feedback function (learnHelp in functions/index.js). The function looks a question up here by exam and part,
// so the browser only sends which question it is and the student's answer, never the question or the rubric.
//   node tools/ai/build-frq.js           write assets/ai/frq.json
//   node tools/ai/build-frq.js --check   exit 1 if the file is out of date (run after editing an exam's free response)
// Keys: apcyber-1, apcyber-2 (part "0".."4"), cyclass-1..5 / cspclass-1..5 (Classroom Edition unit reviews, part "0", "1"), apcsp-1 (part "0".."3"), apcsa-1, apcsa-2 (part "question-part", e.g. "0-1").
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'assets', 'ai', 'frq.json');

function load(files, name) {
  const ctx = {window: {}};
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename: f});
  return ctx.window[name];
}

// HTML to plain text that keeps the shape of tables, lists and logs.
function text(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|pre|h\d|ul|ol|table)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&minus;/g, '-').replace(/&middot;/g, '·').replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function build() {
  const out = {};
  for (const n of [1, 2]) {
    const E = load([`apcybersecurity/exam/data${n}.js`], 'CYB_EXAM'), F = E.frq;
    const context = `${F.title}\n\n${text(F.intro)}\n\n` + F.sources.map(s => `${s.title}\n${text(s.html)}`).join('\n\n');
    const parts = {};
    F.parts.forEach((p, i) => { parts[i] = {title: `Part ${p.label}: ${p.name}`, prompt: text(p.prompt), points: p.pts.map(text), sample: text(p.sample)}; });
    out[`apcyber-${n}`] = {exam: E.name, course: 'AP Cybersecurity', kind: 'written', context, parts};
  }
  {
    const E = load(['apcsp/exam/data.js'], 'CSP_EXAM'), W = E.wr;
    const context = `${W.title}\n\n${text(W.intro)}\n\nPersonalized Project Reference (sample program):\n\n`
      + W.ppr.map(p => `${p[0]} part (${p[1]}): ${p[2]}\n${p[3]}`).join('\n\n');
    const parts = {};
    W.parts.forEach((p, i) => { parts[i] = {title: `${p.q}: ${p.label}`, prompt: text(p.prompt), points: [text(p.rubric)], sample: text(p.sample)}; });
    out['apcsp-1'] = {exam: E.name, course: 'AP Computer Science Principles', kind: 'written', context, parts};
  }
  for (const n of [1, 2]) {
    const E = load(['apcsa/exam/common.js', `apcsa/exam/exam${n}.js`], 'CSA_EXAM');
    const parts = {};
    E.frq.forEach((f, qi) => f.parts.forEach((p, pi) => {
      parts[`${qi}-${pi}`] = {title: `${f.q}${p.label ? ' part ' + p.label : ''}: ${f.label}`,
        context: `${f.q}: ${f.label}\n\n${text(f.intro)}${f.code ? '\n\n' + f.code : ''}`,
        prompt: text(p.prompt), points: p.pts.map(text), sample: p.sample};
    }));
    out[`apcsa-${n}`] = {exam: E.name, course: 'AP Computer Science A (Java)', kind: 'java', context: '', parts};
  }
  {
    // AP Cybersecurity Classroom Edition: the written questions of each unit review (academy/apcyber/written.js).
    const CY = load(['academy/apcyber/units.js', 'academy/apcyber/written.js'], 'CY');
    for (const [u, qs] of Object.entries(CY.WRITTEN)) {
      const unit = CY.UNITS.find(x => x.u === +u);
      const parts = {};
      qs.forEach((q, i) => { parts[i] = {title: `Written question ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
      out[`cyclass-${u}`] = {exam: `AP Cybersecurity Classroom Edition, Unit ${u} Review: ${unit.title}`, course: 'AP Cybersecurity', kind: 'written', context: 'A unit review question. The scenario is in the question itself.', parts};
    }
  }
  {
    // AP Cybersecurity Classroom Edition: Semester 1 Final Study Guide written practice (academy/apcyber/final-guide.js).
    const CY = load(['academy/apcyber/units.js', 'academy/apcyber/final-guide.js'], 'CY'), G = CY.FGUIDE;
    const parts = {};
    G.written.forEach((q, i) => { parts[i] = {title: `Written practice ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
    out['cyfguide-1'] = {exam: `AP Cybersecurity Classroom Edition, ${G.title} (Units 1-3)`, course: 'AP Cybersecurity', kind: 'written', context: 'A study guide practice question. The scenario is in the question itself.', parts};
  }
  {
    // AP CSP Classroom Edition: the written questions of each unit review (academy/apcsp/written.js).
    const CSPC = load(['academy/apcsp/units.js', 'academy/apcsp/written.js'], 'CSPC');
    for (const [u, qs] of Object.entries(CSPC.WRITTEN)) {
      const unit = CSPC.UNITS.find(x => x.u === +u);
      const parts = {};
      qs.forEach((q, i) => { parts[i] = {title: `Written question ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
      out[`cspclass-${u}`] = {exam: `AP CSP Classroom Edition, Unit ${u} Review: ${unit.title}`, course: 'AP Computer Science Principles', kind: 'written', context: 'A unit review question. The scenario is in the question itself.', parts};
    }
  }
  {
    // AP Networking Classroom Edition: the written questions of each unit review (academy/apnetworking/written.js).
    const APN = load(['academy/apnetworking/units.js', 'academy/apnetworking/written.js'], 'APN');
    for (const [u, qs] of Object.entries(APN.WRITTEN)) {
      const unit = APN.UNITS.find(x => x.u === +u);
      const parts = {};
      qs.forEach((q, i) => { parts[i] = {title: `Written question ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
      out[`apnclass-${u}`] = {exam: `AP Networking Classroom Edition, Unit ${u} Review: ${unit.title}`, course: 'AP Networking', kind: 'written', context: 'A unit review question. The scenario is in the question itself.', parts};
    }
  }
  {
    // Digital Citizenship Classroom Edition (middle school): the written questions of each unit review (academy/digcit/written.js).
    const DCT = load(['academy/digcit/units.js', 'academy/digcit/written.js'], 'DCT');
    for (const [u, qs] of Object.entries(DCT.WRITTEN)) {
      const unit = DCT.UNITS.find(x => x.u === +u);
      const parts = {};
      qs.forEach((q, i) => { parts[i] = {title: `Written question ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
      out[`dctclass-${u}`] = {exam: `Digital Citizenship Classroom Edition, Unit ${u} Review: ${unit.title}`, course: 'Digital Citizenship (middle school)', kind: 'written', context: 'A unit review question for a middle school student. The scenario is in the question itself.', parts};
    }
  }
  {
    // AI Foundations Classroom Edition (grades 6-12 AI literacy): the written questions of each unit review (academy/aifound/written.js).
    const AIF = load(['academy/aifound/units.js', 'academy/aifound/written.js'], 'AIF');
    for (const [u, qs] of Object.entries(AIF.WRITTEN)) {
      const unit = AIF.UNITS.find(x => x.u === +u);
      const parts = {};
      qs.forEach((q, i) => { parts[i] = {title: `Written question ${i + 1}`, prompt: q.q, points: q.points, sample: q.sample}; });
      out[`aifclass-${u}`] = {exam: `AI Foundations Classroom Edition, Unit ${u} Review: ${unit.title}`, course: 'AI Foundations (AI literacy, grades 6-12)', kind: 'written', context: 'A unit review question for a middle or high school student. The scenario is in the question itself.', parts};
    }
  }
  return JSON.stringify(out, null, 1) + '\n';
}

const json = build();
if (process.argv.includes('--check')) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (now !== json) { console.error('assets/ai/frq.json is out of date: run node tools/ai/build-frq.js'); process.exit(1); }
  console.log('assets/ai/frq.json is up to date');
} else {
  fs.mkdirSync(path.dirname(OUT), {recursive: true});
  fs.writeFileSync(OUT, json);
  const d = JSON.parse(json);
  console.log('wrote assets/ai/frq.json:', Object.entries(d).map(([k, v]) => `${k} (${Object.keys(v.parts).length} parts)`).join(', '), `${(json.length / 1024).toFixed(0)} KB`);
}
