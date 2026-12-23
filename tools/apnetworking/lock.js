// Encrypts the AP Networking Classroom Edition classwork answer keys (tools/apnetworking/keys/lesson-1-1.html, written by
// tools/teacher-resources/apnetworking-build.js, plus the Word key lesson-1-1-key.docx) into academy/resources/apnetworking/lesson-1-1/answer-key.enc.json, with the same
// secret as the other answer keys (tools/answer-key/crypt.js: ANSWER_KEY_SECRET or tools/answer-key/.secret).
// Approved teachers open them in the browser (academy/resources/key-lock.js). The plain keys are git-ignored.
//   node tools/apnetworking/lock.js [lesson-1-1 ...]      encrypt all keys, or only the named lessons
//   node tools/apnetworking/lock.js --check                decrypt every committed key to check the secret matches
const fs = require('fs'), path = require('path');
const { encrypt, decrypt } = require('../answer-key/crypt.js');
const KEYS = path.join(__dirname, 'keys'), RES = path.join(__dirname, '../../academy/resources/apnetworking');
const args = process.argv.slice(2);
if (args[0] === '--check') {
  let n = 0;
  for (const d of fs.readdirSync(RES).filter(d => /^lesson-\d-\d+$/.test(d))) {
    const f = path.join(RES, d, 'answer-key.enc.json'); if (!fs.existsSync(f)) { console.log(d + ': no answer key yet'); continue }
    const e = JSON.parse(fs.readFileSync(f, 'utf8')), html = decrypt(e.html); if (!html.includes('page key')) throw new Error(d + ': not an answer key');
    if (!e.docx || Buffer.from(decrypt(e.docx), 'base64').slice(0, 2).toString() !== 'PK') throw new Error(d + ': no Word answer key'); n++;
  }
  console.log('Checked', n, 'answer keys: the secret matches.'); process.exit(0);
}
const files = fs.readdirSync(KEYS).filter(f => /^lesson-\d-\d+\.html$/.test(f) && (!args.length || args.includes(f.replace('.html', ''))));
for (const f of files) {
  const dir = path.join(RES, f.replace('.html', '')); if (!fs.existsSync(dir)) throw new Error('No lesson folder for ' + f);
  const enc = { html: encrypt(fs.readFileSync(path.join(KEYS, f), 'utf8')) }, docx = path.join(KEYS, f.replace('.html', '-key.docx'));
  if (fs.existsSync(docx)) enc.docx = encrypt(fs.readFileSync(docx).toString('base64'));   // Word answer key (KeyLock.download)
  else console.warn(f + ': no Word answer key (run the builder first)');
  fs.writeFileSync(path.join(dir, 'answer-key.enc.json'), JSON.stringify(enc) + '\n');
}
console.log('Locked', files.length, 'answer keys');
