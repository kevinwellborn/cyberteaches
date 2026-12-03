// Keeps the classwork answer keys teacher-only. For each lesson folder in academy/resources (lesson-N/ = Hard,
// lesson-N/easy/, lesson-N/medium/), "lock" moves the answer key page out of classwork.html and the Word answer key
// (classwork-key.docx) into answer-key.enc.json, encrypted with the same secret as the puzzle answer key (crypt.js).
// The site opens them in the browser for approved teachers only (academy/resources/key-lock.js). "unlock" puts the
// plain files back so the generators can read or rebuild them; always lock again before committing.
//   node tools/answer-key/lock-keys.js lock|unlock [lesson]      (lesson = a number for Rover, or python / lesson-7 for Python Quest)
// Order when classwork changes: node tools/answer-key/lock-keys.js unlock -> build.js -> classwork-digital.js (and KEY=1)
// -> node tools/answer-key/lock-keys.js lock. Needs ANSWER_KEY_SECRET or tools/answer-key/.secret.
const fs = require('fs'), path = require('path');
const { encrypt, decrypt } = require('./crypt.js');
const RES = path.join(__dirname, '../../academy/resources');
const SLOT = '<div id="key-slot"></div>';
const cmd = process.argv[2], only = process.argv[3] ? +process.argv[3] : null;
if (!['lock', 'unlock'].includes(cmd)) { console.error('usage: lock-keys.js lock|unlock [lesson]'); process.exit(1) }
const pyArg = /^(python|lesson-|bonus-)/.test(process.argv[3] || '');   // "python" = every Python lesson, "lesson-7" = one Python lesson
const dirs = fs.readdirSync(RES).filter(d => !pyArg && /^lesson-\d+$/.test(d) && (!only || d === 'lesson-' + only))
  .flatMap(d => ['', 'easy', 'medium'].map(s => path.join(RES, d, s)))
  // Python Quest lessons: academy/resources/python/lesson-N/ and bonus-N/ (one level each). Lock them with: lock-keys.js lock python
  .concat(fs.existsSync(path.join(RES, 'python')) ? fs.readdirSync(path.join(RES, 'python')).filter(d => /^(lesson|bonus)-\d+$/.test(d) && (!process.argv[3] || process.argv[3] === 'python' || d === process.argv[3])).map(d => path.join(RES, 'python', d)) : [])
  .filter(d => fs.existsSync(path.join(d, 'classwork.html')));
let n = 0;
for (const dir of dirs) {
  const htmlFile = path.join(dir, 'classwork.html'), docxFile = path.join(dir, 'classwork-key.docx'), encFile = path.join(dir, 'answer-key.enc.json');
  const rel = path.relative(RES, dir) || '.';
  let html = fs.readFileSync(htmlFile, 'utf8');
  const enc = fs.existsSync(encFile) ? JSON.parse(fs.readFileSync(encFile, 'utf8')) : {};
  if (cmd === 'lock') {
    const i = html.indexOf('<section class="page key">');
    if (i >= 0) { const j = html.indexOf('</section>', i) + '</section>'.length; enc.html = encrypt(html.slice(i, j)); html = html.slice(0, i) + SLOT + html.slice(j) }
    if (fs.existsSync(docxFile)) { enc.docx = encrypt(fs.readFileSync(docxFile).toString('base64')); fs.unlinkSync(docxFile) }
    if (!enc.html || !html.includes(SLOT)) throw new Error(rel + ': no answer key page to lock');
    if (!enc.docx && !rel.startsWith('python')) console.warn(rel + ': no Word answer key yet (run KEY=1 classwork-digital.js, then lock again)');
    fs.writeFileSync(htmlFile, html); fs.writeFileSync(encFile, JSON.stringify(enc) + '\n');
  } else {
    if (enc.html && html.includes(SLOT)) html = html.replace(SLOT, decrypt(enc.html));
    if (enc.docx) fs.writeFileSync(docxFile, Buffer.from(decrypt(enc.docx), 'base64'));
    fs.writeFileSync(htmlFile, html);
  }
  n++;
}
console.log(cmd === 'lock' ? 'Locked' : 'Unlocked', n, 'lesson folders');
