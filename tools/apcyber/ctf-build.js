// Builds the AP Cybersecurity Classroom Edition Capture the Flag (one CTF per unit) from its plain source.
//   tools/apcyber/keys/ctf-src.js (git-ignored): CY.CTF_SRC with the plain answers and teacher walkthrough notes
//   -> academy/apcyber/ctf.js                              the public CTFs: files + tasks, answers only as salted SHA-256
//                                                          hashes (sha256('ctf|' + task id + '|' + normalized answer))
//   -> academy/resources/apcyber/ctf/answer-key.enc.json   {html: teacher answer key page, src: the whole source},
//                                                          encrypted with the answer-key secret (academy/resources/key-lock.js)
// Commands:
//   node tools/apcyber/ctf-build.js           build (needs ANSWER_KEY_SECRET or tools/answer-key/.secret)
//   node tools/apcyber/ctf-build.js unlock    write the plain source back from the encrypted file (to edit it on a new computer)
//   node tools/apcyber/ctf-build.js --check   check every answer matches its hash and the key opens
// After building, bump ?v= on ctf.js in academy/apcyber/index.html and academy/teacher.html.
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const {encrypt, decrypt} = require('../answer-key/crypt.js');
const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(__dirname, 'keys', 'ctf-src.js'), PUB = path.join(ROOT, 'academy/apcyber/ctf.js');
const KEYDIR = path.join(ROOT, 'academy/resources/apcyber/ctf'), ENC = path.join(KEYDIR, 'answer-key.enc.json');
// The answer normalizer, shared word for word with the page (it is written into ctf.js).
const NORM = `(s, kind) => { s = String(s == null ? '' : s).trim().toLowerCase();
    if (kind === 'digits') { s = s.replace(/\\D/g, ''); return s.length === 11 && s[0] === '1' ? s.slice(1) : s }
    if (kind === 'mac') return s.replace(/[\\s]/g, '').replace(/-/g, ':');
    return s.replace(/\\s+/g, ' ').replace(/[.]$/, '') }`;
const norm = eval(NORM);
const sha = s => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const hashOf = (id, a, kind) => sha('ctf|' + id + '|' + norm(a, kind));
const helpers = {
  B64: s => Buffer.from(s, 'utf8').toString('base64'), HEX: s => Buffer.from(s, 'utf8').toString('hex').toUpperCase(),
  ROT13: s => s.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b) }),
  CAESAR: (s, n) => s.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + n) % 26 + b) }),
  REV: s => [...s].reverse().join(''), URLENC: s => [...Buffer.from(s, 'utf8')].map(b => '%' + b.toString(16).toUpperCase().padStart(2, '0')).join(''),
  SHA: sha, R: String.raw
};
const load = code => { const ctx = {window: {}, ...helpers}; vm.createContext(ctx); vm.runInContext(code + '\n;window.CY.CTF_SRC', ctx, {filename: SRC}); return ctx.window.CY.CTF_SRC };
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

function keyHtml(all) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Capture the Flag answer key | AP Cybersecurity Classroom Edition</title>
<style>body{font-family:Atkinson Hyperlegible,Segoe UI,Arial,sans-serif;max-width:900px;margin:24px auto;padding:0 18px;color:#14212B}h1{margin:0 0 4px}h2{margin:28px 0 6px;border-bottom:3px solid #0F7B78;padding-bottom:4px}
table{border-collapse:collapse;width:100%;font-size:15px}td,th{border:1px solid #D3DCE3;padding:6px 8px;text-align:left;vertical-align:top}th{background:#EEF2F5}code{background:#EEF2F5;padding:1px 5px;border-radius:5px;font-family:JetBrains Mono,Menlo,Consolas,monospace;word-break:break-all}
.muted{color:#5A6874}@media print{h2{break-before:auto}tr{break-inside:avoid}}</style></head><body>
<p class="muted">CyberTeaches · AP Cybersecurity Classroom Edition · TEACHER ONLY</p><h1>Capture the Flag answer key</h1>
<p class="muted">Answers are not case sensitive. Spaces at the ends are ignored. Phone numbers accept any format. Using a hint costs 25% of the task's points.</p>
${all.map(C => `<h2>Unit ${C.u}: ${esc(C.title)} <small class="muted">(${C.tasks.length} tasks, ${C.tasks.reduce((t, x) => t + x.pts, 0)} points)</small></h2>
<table><thead><tr><th>#</th><th>Task</th><th>Answer</th><th>Where and how</th></tr></thead><tbody>${C.tasks.map((t, i) => `<tr><td>${i + 1}</td><td>${esc(t.q)} <span class="muted">(${t.pts} pts)</span></td><td><code>${esc(t.ans[0])}</code>${t.ans.length > 1 ? `<br><small class="muted">Also accepted: ${t.ans.slice(1).map(esc).join(', ')}</small>` : ''}</td><td>${esc(t.how || '')}</td></tr>`).join('')}</tbody></table>`).join('')}
</body></html>`;
}

function build() {
  const code = fs.readFileSync(SRC, 'utf8'), all = load(code);
  const ids = new Set();
  const pub = all.map(C => {
    const paths = new Set();
    C.files.forEach(f => { if (paths.has(f.path)) throw new Error('Duplicate file ' + f.path); paths.add(f.path); if (!['text', 'mail', 'web', 'csv'].includes(f.kind)) throw new Error('Bad kind ' + f.path) });
    return {u: C.u, code: C.code, title: C.title, story: C.story,
      files: C.files.map(f => { const o = {path: f.path, kind: f.kind, body: f.body}; if (f.url) o.url = f.url; if (f.note) o.note = f.note; return o }),
      tasks: C.tasks.map(t => {
        if (ids.has(t.id)) throw new Error('Duplicate task ' + t.id); ids.add(t.id);
        if (!t.ans || !t.ans.length || !t.q || !t.pts || !t.hint) throw new Error('Task ' + t.id + ' needs q, pts, hint and ans');
        const o = {id: t.id, q: t.q, pts: t.pts, fmt: t.fmt || '', hint: t.hint, h: [...new Set(t.ans.map(a => hashOf(t.id, a, t.norm)))]};
        if (t.norm) o.norm = t.norm; return o;
      })};
  });
  // No plain answer may appear in a question, hint or format line (it may appear, encoded or not, inside the evidence files).
  all.forEach(C => C.tasks.forEach(t => t.ans.forEach(a => { if (a.length > 3 && [t.q, t.hint, t.fmt].join(' ').toLowerCase().includes(a.toLowerCase())) throw new Error(t.id + ': answer shows in the question or hint: ' + a) })));
  const out = `// AP Cybersecurity Classroom Edition: Capture the Flag, one per unit. GENERATED by tools/apcyber/ctf-build.js from
// tools/apcyber/keys/ctf-src.js (git-ignored; restore it with: node tools/apcyber/ctf-build.js unlock). Do not edit by hand.
// Answers are stored only as sha256('ctf|' + task id + '|' + CY.ctfNorm(answer, task.norm)). Everything here is made up.
(function(root){
  const CY = root.CY = root.CY || {};
  CY.ctfNorm = ${NORM};
  CY.CTF = ${JSON.stringify(pub, null, 1)};
  CY.ctfOf = u => CY.CTF.find(c => c.u === +u) || null;
  CY.ctfMax = u => { const c = CY.ctfOf(u); return c ? c.tasks.reduce((t, x) => t + x.pts, 0) : 0 };
  // Points for one task, from the student's record {p: points, h: 1 if the hint was used}.
  CY.ctfPoints = (ctf, u) => Object.values(((ctf || {})['u' + u]) || {}).reduce((t, r) => t + ((r && r.p) || 0), 0);
  CY.ctfFound = (ctf, u) => Object.values(((ctf || {})['u' + u]) || {}).filter(r => r && r.p > 0).length;
  CY.ctfTotal = ctf => CY.CTF.reduce((t, c) => t + CY.ctfPoints(ctf, c.u), 0);
})(typeof window !== 'undefined' ? window : globalThis);
`;
  fs.writeFileSync(PUB, out);
  fs.mkdirSync(KEYDIR, {recursive: true});
  fs.writeFileSync(ENC, JSON.stringify({html: encrypt(keyHtml(all)), src: encrypt(code)}) + '\n');
  console.log('Built', all.length, 'CTFs,', ids.size, 'tasks ->', path.relative(ROOT, PUB), '+', path.relative(ROOT, ENC));
  check();
}
function check() {
  const pubCode = fs.readFileSync(PUB, 'utf8'), ctx = {window: {}}; vm.createContext(ctx); vm.runInContext(pubCode, ctx);
  const CY = ctx.window.CY, enc = JSON.parse(fs.readFileSync(ENC, 'utf8')), src = load(decrypt(enc.src));
  let n = 0;
  src.forEach(C => C.tasks.forEach(t => { const p = CY.CTF.find(c => c.u === C.u).tasks.find(x => x.id === t.id);
    t.ans.forEach(a => { if (!p.h.includes(sha('ctf|' + t.id + '|' + CY.ctfNorm(a, t.norm)))) throw new Error(t.id + ': answer does not match ' + a) });
    if (p.h.includes(sha('ctf|' + t.id + '|' + CY.ctfNorm('wrong answer', t.norm)))) throw new Error(t.id + ': accepts anything'); n++ }));
  if (/"ans"|"how"/.test(pubCode)) throw new Error('ctf.js has plain answers');
  if (!decrypt(enc.html).includes('answer key')) throw new Error('The key page did not open');
  console.log('Checked', n, 'tasks: every answer matches, ctf.js has no plain answers, the key opens.');
}
const cmd = process.argv[2];
if (cmd === 'unlock') { fs.mkdirSync(path.dirname(SRC), {recursive: true}); fs.writeFileSync(SRC, decrypt(JSON.parse(fs.readFileSync(ENC, 'utf8')).src)); console.log('Wrote', path.relative(ROOT, SRC)) }
else if (cmd === '--check') check();
else build();
