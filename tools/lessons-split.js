// Keeps each Classroom Edition course's teacher kit (lesson plan, slides, classwork AND its answers) out of the student
// course page. The full lesson files are the source; the site only gets a copy without the teacher kit.
//   tools/COURSE/keys/lessons/u1.js ... (git-ignored)   FULL lessons: student content + teacher block. EDIT THESE.
//   -> academy/COURSE/lessons/u1.js ...                  what the site serves: the same lessons, teacher block removed except
//                                                        teacher.classwork.D (the unit review quiz and Quiz Battle grade those
//                                                        questions in the browser, so they are not secret)
//   -> tools/COURSE/lessons-src.enc.json                  the full sources, encrypted with the answer-key secret
//                                                        (tools/answer-key/crypt.js), so any computer with the secret can restore them
// COURSE = apcyber, apcsp, apcsa, apnetworking, aifound or digcit (see COURSES). Commands:
//   node tools/lessons-split.js COURSE|all            build the public files + the encrypted copy (needs ANSWER_KEY_SECRET or tools/answer-key/.secret)
//   node tools/lessons-split.js COURSE|all unlock     write the full sources back from the encrypted copy (on a new computer, before editing)
//   node tools/lessons-split.js COURSE|all --check    check the public files have no teacher kit and match the encrypted sources
// After building, bump ?v= on that course's lessons/uN.js script tags (academy/COURSE/index.html, certificate.html, academy/teacher.html).
// The builders (tools/teacher-resources/COURSE-build.js, tools/COURSE/check.js) read the full sources with load(COURSE).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const COURSES = {apcyber: 'CY', apcsp: 'CSPC', apcsa: 'CSAC', apnetworking: 'APN', aifound: 'AIF', digcit: 'DCT'};   // folder: global name
let C, G, SRC, PUB, ENC;
function use(course) {
  if (!COURSES[course]) throw new Error('Unknown course ' + course + '. Use one of: ' + Object.keys(COURSES).join(', '));
  C = course; G = COURSES[course]; SRC = path.join(ROOT, 'tools', C, 'keys/lessons'); PUB = path.join(ROOT, 'academy', C, 'lessons'); ENC = path.join(ROOT, 'tools', C, 'lessons-src.enc.json');
}
const UNIT = f => /^u\d+\.js$/.test(f);

// Runs units.js + the given lesson files in a sandbox and returns the course global.
function run(dir) {
  const ctx = {window: {}}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'academy', C, 'units.js'), 'utf8'), ctx);
  fs.readdirSync(dir).filter(UNIT).sort().forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, {filename: f}));
  return ctx.window[G];
}
// For the builders: the FULL lessons (with the teacher kit) in globalThis[G], the same way require()-ing the files did.
function load(course) {
  use(course);
  if (!fs.existsSync(SRC) || !fs.readdirSync(SRC).some(UNIT)) throw new Error('No full lesson sources in tools/' + C + '/keys/lessons. Run: node tools/lessons-split.js ' + C + ' unlock');
  require(path.join(ROOT, 'academy', C, 'units.js'));
  fs.readdirSync(SRC).filter(UNIT).sort().forEach(f => require(path.join(SRC, f)));
  return globalThis[G];
}
// The public copy of one source file: each lesson's "  teacher: {" ... "  }" block (it always ends the lesson, right
// before "});") becomes teacher.classwork.D only.
function strip(code, file) {
  const lines = code.split('\n'), out = [], lessons = run1(code, file); let i = 0, n = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l === '  teacher: {') {
      let j = i + 1; while (j < lines.length && !(lines[j] === '  }' && lines[j + 1] === '});')) j++;
      if (j >= lines.length) throw new Error(file + ': teacher block at line ' + (i + 1) + ' does not end with "  }" + "});"');
      const L = lessons[n++], D = ((L.teacher || {}).classwork || {}).D;
      out.push('  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay');
      (D || []).forEach((d, k) => out.push('    ' + JSON.stringify({q: d.q, a: d.a, c: d.c}) + (k < D.length - 1 ? ',' : '')));
      out.push('  ] } }');
      i = j + 1; continue;
    }
    if (/^\/\/ teacher = /.test(l)) { out.push('// teacher = removed here. The full lessons (with the teacher kit) are in tools/' + C + '/keys/lessons (git-ignored,'); out.push('// encrypted copy tools/' + C + '/lessons-src.enc.json). Edit those, then run node tools/lessons-split.js ' + C + '.'); i++; continue }
    out.push(l); i++;
  }
  if (n !== lessons.length) throw new Error(file + ': found ' + n + ' teacher blocks for ' + lessons.length + ' lessons');
  return out.join('\n');
}
function run1(code, file) { const ctx = {window: {[G]: {lesson: L => (ctx.list.push(L), L)}}, list: []}; vm.createContext(ctx); vm.runInContext(code, ctx, {filename: file}); return ctx.list }

// Every lesson in the public copy must equal its source, apart from the teacher block.
function same(src, pub) {
  const S = run1(src, 'src'), P = run1(pub, 'pub');
  if (S.length !== P.length) return 'lesson count differs';
  for (let k = 0; k < S.length; k++) {
    const a = Object.assign({}, S[k]), b = Object.assign({}, P[k]);
    const D = ((a.teacher || {}).classwork || {}).D || [];
    if (JSON.stringify(D.map(d => ({q: d.q, a: d.a, c: d.c}))) !== JSON.stringify(((b.teacher || {}).classwork || {}).D || [])) return a.id + ': review questions differ';
    if (Object.keys(b.teacher || {}).join() !== 'classwork' || Object.keys(b.teacher.classwork).join() !== 'D') return a.id + ': public teacher block has more than classwork.D';
    delete a.teacher; delete b.teacher;
    if (JSON.stringify(a) !== JSON.stringify(b)) return a.id + ': student content differs';
  }
  return '';
}

function build() {
  const {encrypt} = require('./answer-key/crypt.js');
  const files = fs.readdirSync(SRC).filter(UNIT).sort(), enc = {};
  for (const f of files) {
    const code = fs.readFileSync(path.join(SRC, f), 'utf8'), pub = strip(code, f), bad = same(code, pub);
    if (bad) throw new Error(f + ': ' + bad);
    fs.writeFileSync(path.join(PUB, f), pub); enc[f] = encrypt(code);
  }
  fs.writeFileSync(ENC, JSON.stringify(enc) + '\n');
  console.log(C + ': built', files.length, 'public lesson files without the teacher kit, and', path.relative(ROOT, ENC));
}
function unlock() {
  const {decrypt} = require('./answer-key/crypt.js'), enc = JSON.parse(fs.readFileSync(ENC, 'utf8'));
  fs.mkdirSync(SRC, {recursive: true});
  for (const f in enc) fs.writeFileSync(path.join(SRC, f), decrypt(enc[f]));
  console.log(C + ': wrote', Object.keys(enc).length, 'full lesson files to', path.relative(ROOT, SRC));
}
function check() {
  const {decrypt} = require('./answer-key/crypt.js'), enc = JSON.parse(fs.readFileSync(ENC, 'utf8'));
  const pubs = fs.readdirSync(PUB).filter(UNIT).sort();
  if (pubs.join() !== Object.keys(enc).sort().join()) throw new Error('public files and encrypted sources list different units');
  for (const f of pubs) {
    const pub = fs.readFileSync(path.join(PUB, f), 'utf8'), src = decrypt(enc[f]), bad = same(src, pub);
    if (bad) throw new Error(f + ': ' + bad);
    if (pub !== strip(src, f)) throw new Error(f + ': public file is out of date, run node tools/lessons-split.js ' + C);
    if (fs.existsSync(path.join(SRC, f)) && fs.readFileSync(path.join(SRC, f), 'utf8') !== src) console.warn(f + ': your full source has changes that are not built yet');
  }
  console.log(C + ': checked', pubs.length, 'public lesson files: no teacher kit, they match the encrypted sources.');
}

module.exports = {load, COURSES};
if (require.main === module) {
  const [course, cmd] = process.argv.slice(2);
  if (!course) { console.error('Usage: node tools/lessons-split.js COURSE|all [unlock|--check]'); process.exit(1) }
  for (const c of course === 'all' ? Object.keys(COURSES) : [course]) { use(c); if (cmd === 'unlock') unlock(); else if (cmd === '--check') check(); else build() }
}
