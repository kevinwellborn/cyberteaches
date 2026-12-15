// Word copies of the AP Cybersecurity Semester 1 Final Study Guide (academy/apcyber/final-guide.js), like the digital classwork:
//   academy/resources/apcyber/final-study-guide/study-guide-digital.docx   student copy (type in the shaded boxes), for Google Classroom
//   academy/resources/apcyber/final-study-guide/answer-key.enc.json       the Word answer key, encrypted (approved teachers; KeyLock)
// The plain key goes to tools/apcyber/keys/final-study-guide-key.docx (git-ignored).
//   node tools/apcyber/final-guide-docx.js     (needs pandoc, python3 and ANSWER_KEY_SECRET or tools/answer-key/.secret)
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os');
const {encrypt} = require('../answer-key/crypt.js');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'academy/resources/apcyber/final-study-guide'), KEYS = path.join(__dirname, 'keys');
const ctx = {window: {}}; vm.createContext(ctx);
for (const f of ['units.js', 'lessons/u1.js', 'lessons/u2.js', 'lessons/u3.js', 'final-guide.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'academy/apcyber', f), 'utf8'), ctx, {filename: f});
const CY = ctx.window.CY, G = CY.FGUIDE;
const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&times;/g, '×').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const mix = (arr, id) => { const a = arr.slice(); let x = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11) || 1; for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) >>> 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const scene = h => h.replace(/<div class="tablewrap">/g, '<p>GRIDTABLE</p><div>').replace(/ class="[^"]*"/g, '').replace(/<u>|<\/u>/g, '');

function html(withKey) {
  const box = (lines, ans) => `<p>BOXTABLE</p><table><tr><td>${withKey && ans ? ans : '&nbsp;<br>'.repeat(lines - 1) + '&nbsp;'}</td></tr></table>`;
  const fill = (main, why) => `<b>${esc(main)}</b>${why ? ' &nbsp;<i>' + esc(why) + '</i>' : ''}`;
  let out = `<h1>AP Cybersecurity · ${esc(G.title)}${withKey ? ' · Answer key' : ''}</h1>
<p>${withKey ? '<b>Teacher answer key.</b> Answers are in red, reasons in gray. Questions match the digital student copy.' : 'CyberTeaches · AP Cybersecurity Classroom Edition · Units 1 to 3. Type your answers in the shaded boxes.'}</p>
${withKey ? '' : '<p><b>Name:</b> ______________________ &nbsp; <b>Date:</b> ____________</p>'}
<h2>Part 1 · Big ideas and words</h2>`;
  for (const u of G.units) {
    const unit = CY.UNITS.find(x => x.u === u);
    out += `<h3>Unit ${u}: ${esc(unit.title)}</h3>`;
    CY.LESSONS.filter(L => L.unit === u).forEach(L => { out += `<p><b>Lesson ${L.id}: ${esc(L.title)}.</b> ${esc(L.recap)}</p><p><i>Words:</i> ${L.vocab.map(w => `<b>${esc(w[0])}</b> (${esc(w[1])})`).join('; ')}</p>` });
  }
  out += `<p>PAGEBREAK</p><h2>Part 2 · Practice questions</h2><p><i>Type the letter of the best answer in the box.</i></p>`;
  let n = 0; const shown = {};
  for (const q of G.mc) {
    if (q.set && !shown[q.set]) { shown[q.set] = 1; const k = G.mc.filter(x => x.set === q.set).length; out += `<p><b>Questions ${n + 1} to ${n + k} are about this scenario.</b></p>${scene(G.sets[q.set])}` }
    n++;
    // A fixed mixed order for the Word copy (the page shuffles for each student), so the right answer is not always A.
    const ord = mix(q.a.map((_, i) => i).filter(i => i !== q.c), q.id), at = [1, 3, 0, 2, 2, 0, 3, 1][n % 8]; ord.splice(at, 0, q.c);
    out += `<p><b>${n}.</b> ${strip(q.q)} <i>(Lesson ${q.l})</i></p>${ord.map((i, k) => `<p>&nbsp;&nbsp;&nbsp;${'ABCD'[k]}) ${esc(strip(q.a[i]))}</p>`).join('')}${box(1, fill('ABCD'[at] + ') ' + strip(q.a[q.c]), strip(q.why)))}`;
  }
  out += `<p>PAGEBREAK</p><h2>Part 3 · Written practice</h2><p><i>Answer every part in full sentences. Use the sentence starter if it helps.</i></p>`;
  G.written.forEach((q, i) => {
    out += `<p><b>${i + 1}.</b> ${esc(q.q)}</p><p><i>Sentence starter:</i> ${esc(q.frame)}</p>${box(8, `${fill(q.sample)}<br>${q.points.map((p, k) => `<i>Point ${k + 1}: ${esc(p)}</i>`).join('<br>')}`)}`;
  });
  return `<!doctype html><html><head><meta charset="utf-8"></head><body>${out}</body></html>`;
}
function docx(h, file, key) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fgdoc-')), f = path.join(tmp, 'g.html');
  fs.writeFileSync(f, h);
  require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/teacher-resources/docx-finish.py'), f, file, ...(key ? ['key'] : [])]);
  fs.rmSync(tmp, {recursive: true, force: true});
}
fs.mkdirSync(OUT, {recursive: true}); fs.mkdirSync(KEYS, {recursive: true});
docx(html(false), path.join(OUT, 'study-guide-digital.docx'), false);
const keyFile = path.join(KEYS, 'final-study-guide-key.docx');
docx(html(true), keyFile, true);
fs.writeFileSync(path.join(OUT, 'answer-key.enc.json'), JSON.stringify({docx: encrypt(fs.readFileSync(keyFile).toString('base64'))}) + '\n');
console.log('wrote', path.relative(ROOT, OUT) + '/study-guide-digital.docx and the locked Word answer key');
