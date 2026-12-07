// Makes digital, student-only Word copies of a unit review for Google Classroom (like classwork-digital.js):
// maps and block programs become pictures, answers go in shaded boxes, and there is no answer key.
// Usage: node tools/review/digital.js [unit]   (default unit 1; or a folder: lessons-7-10, python/lesson-3; all = every review)
// Needs Playwright and pandoc (it serves the site itself on a free local port).
// Writes academy/review/unit-N/study-guide-digital.docx and quiz-digital.docx
// (Python Quest: academy/python/review/lesson-N/study-guide-digital.docx and quiz-digital.docx)
// (open in Google Docs, then assign with "Make a copy for each student").
const {chromium} = require('playwright'); const fs = require('fs'); const {execFileSync} = require('child_process'); const path = require('path');
const ROOT = path.join(__dirname, '../..'); const arg = String(process.argv[2] || 1);
// Review folders: unit-N / lessons-7-10 (Rover, academy/review/) or python/lesson-N (Python Quest, academy/python/review/).
const ls = d => fs.readdirSync(d).filter(f => fs.existsSync(path.join(d, f, 'quiz.html')));
const DIRS = arg === 'all' ? [...ls(path.join(ROOT, 'academy/review')), ...ls(path.join(ROOT, 'academy/python/review')).map(f => 'python/' + f)]
  : [/^\d+$/.test(arg) ? 'unit-' + arg : arg];
const rel = d => d.startsWith('python/') ? 'academy/python/review/' + d.slice(7) + '/' : 'academy/review/' + d + '/';
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'review-'));
const FINISH = path.join(ROOT, 'tools/teacher-resources/docx-finish.py');

// Turn every outermost map, program and block into a picture, so Word shows exactly what the website shows.
async function picturize(p){
  for (const el of await p.$$('.board, .prog, .rep, .blk, .pqpic')) {
    const outer = await el.evaluate(e => e.isConnected && !e.parentElement.closest('.prog, .rep, .board'));
    if (!outer) continue;
    const box = await el.boundingBox(); if (!box || !box.width) continue;
    const png = (await el.screenshot()).toString('base64');
    await el.evaluate((e, [d, w, h]) => { const i = document.createElement('img'); i.src = 'data:image/png;base64,' + d;
      i.width = Math.round(w * 0.7); i.height = Math.round(h * 0.7); e.replaceWith(i) }, [png, box.width, box.height]);
  }
}
// Page-side helpers, passed in as a string so both pages share them.
const HELPERS = `
  window.box = (lines = 1, label = '') => '<p>BOXTABLE</p><table><tr><td>' + label + '&nbsp;<br>'.repeat(lines - 1) + '&nbsp;</td></tr></table>';
  window.qHtml = (q, i) => {
    const img = [...q.querySelectorAll('.pic img')].map(x => x.outerHTML).join(' &nbsp; ');
    const opts = [...q.querySelectorAll('.opt')].map(o => '<p>&nbsp;&nbsp;&nbsp;<b>' + o.querySelector('.let').textContent + ')</b> ' + [...o.childNodes].filter(n => !(n.classList && (n.classList.contains('let') || n.tagName === 'INPUT'))).map(n => n.outerHTML || n.textContent).join('') + '</p>').join('');
    const qt = q.querySelector('.qt').cloneNode(true); qt.querySelectorAll('.ltag').forEach(t => t.outerHTML = ' <i>(Lesson ' + t.textContent.replace(/\\D/g, '') + ')</i>');
    const pre = [...q.querySelectorAll('.pic pre')].map(x => '<pre>' + x.innerHTML + '</pre>').join('');
    if (q.classList.contains('openq')) { const fr = q.querySelector('.frame');   // Part 4: a written answer in full sentences
      return '<h3>Question ' + (i + 1) + '</h3><p>' + qt.innerHTML + '</p>' + (fr ? '<p>' + fr.innerHTML + '</p>' : '') + box(5, '<b>My answer:</b> ') }
    return '<h3>Question ' + (i + 1) + '</h3><p>' + qt.innerHTML + '</p>' + (img ? '<p>' + img + '</p>' : '') + pre + opts
      + box(1, opts ? '<b>My answer (letter):</b> ' : '<b>My answer (number):</b> ');
  };
  window.code = s => '<span style="font-family:Consolas">' + s + '</span>';
`;

// A small static server for the repo. Firebase is blocked below, so the review pages run as for a guest and every guide opens.
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json'};
const server = require('http').createServer((req, res) => { let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end() }
  res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); res.end(fs.readFileSync(f)) });

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({args: ['--no-proxy-server']}); const p = await b.newPage({viewport: {width: 1000, height: 1300}, deviceScaleFactor: 2});
  await p.route(/fonts\.(googleapis|gstatic)|firebase|gstatic/, r => r.abort());
  for (const dir of DIRS) await one(p, dir);
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });

async function one(p, dir){
  const PY = dir.startsWith('python/');
  const base = `http://127.0.0.1:${server.address().port}/${rel(dir)}`, out = f => path.join(ROOT, rel(dir), f);
  const write = (name, html) => { const f = path.join(TMP, name + '.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"></head><body>${html}</body></html>`);
    execFileSync('python3', [FINISH, f, out(name + '.docx')]); console.log('wrote', out(name + '.docx')) };

  // ---------- study guide ----------
  await p.goto(base, {waitUntil: 'domcontentloaded'}); await p.waitForTimeout(PY ? 1500 : 700); await p.addScriptTag({content: HELPERS});
  await p.evaluate(() => document.querySelectorAll('.idea .board, .idea .prog').forEach(e => e.style.fontSize = '13px'));
  await p.evaluate(() => document.querySelectorAll('.fb, .key, .checkrow, .pts, input').forEach(e => e.remove()));
  await picturize(p);
  write('study-guide-digital', await p.evaluate(() => {
    const R = REVIEW, t = s => document.querySelector(s);
    let h = `<h1>${R.name}: Study Guide (${R.title})</h1>
      <p><b>Name:</b> ______________________ &nbsp; <b>Date:</b> ____________</p>
      <p>Read the big ideas, learn the words, then try the sample questions. Type your answers in the shaded boxes. The quiz has questions just like these.</p>`;
    h += '<h2>1. What you learned</h2>' + [...document.querySelectorAll('#recap .row')].map(r =>
      `<h3>${r.querySelector('.ln').textContent}: ${r.querySelector('h3').textContent}</h3><p>${r.querySelector('p').innerHTML}</p>${r.querySelector('img') ? '<p>' + r.querySelector('img').outerHTML + '</p>' : r.querySelector('pre') ? '<pre>' + r.querySelector('pre').innerHTML + '</pre>' : ''}`).join('');
    if (document.querySelector('#cmds')) h += '<h2>2. Commands you know</h2><p>GRIDTABLE</p><table><tr><th>Command</th><th>What it does</th></tr>'
      + R.commands.map(([c, w]) => `<tr><td>${code(c)}</td><td>${w}</td></tr>`).join('') + '</table>';
    else h += '<h2>2. Blocks you know</h2><p>On paper we write each block with a letter.</p><p>GRIDTABLE</p><table><tr><th>Letter</th><th>Block</th></tr>'
      + [...document.querySelectorAll('#blocks > div')].map(d => `<tr><td>${code(d.querySelector('.code').textContent)}</td><td>${d.querySelector('img').outerHTML}</td></tr>`).join('') + '</table>';
    h += '<h2>3. Word bank</h2><p>GRIDTABLE</p><table><tr><th>Word</th><th>Meaning</th><th>Español</th><th>Picture</th></tr>'
      + R.vocab.map(([w, m, es, pic]) => `<tr><td><b>${w}</b></td><td>${m}</td><td><i>${es}</i></td><td>${pic}</td></tr>`).join('') + '</table>';
    h += '<h3>Vocabulary check</h3><p>What does each word mean? Type the letter in the shaded box.</p>'
      + [...document.querySelectorAll('#vocabq .q')].map((q, i) => qHtml(q, i)).join('');
    h += '<h2>4. Big ideas</h2>' + [...document.querySelectorAll('#ideas .idea')].map(d =>
      `<h3>${d.querySelector('h3').textContent}</h3><p>${d.querySelector('p').innerHTML}</p><p>${[...d.querySelectorAll('img')].map(i => i.outerHTML).join(' &nbsp; ')}</p>${[...d.querySelectorAll('pre')].map(x => '<pre>' + x.innerHTML + '</pre>').join('')}${d.querySelector('.note') ? '<p><i>' + d.querySelector('.note').innerHTML + '</i></p>' : ''}`).join('');
    h += '<h2>5. Say it and write it</h2><p>Finish each sentence. Type the missing words in the box. Use the word bank.</p><p><b>Word bank:</b> '
      + R.fillBank.map(w => `[ ${w} ]`).join(' ') + '</p>'
      + R.fill.map((f, i) => `<p>${i + 1}. ${f.s.replace(/____/g, '______')}</p>` + box(1)).join('');
    h += '<p>PAGEBREAK</p><h2>6. Sample questions</h2><p>Try each question. Type the letter or the number in the shaded box. Check your answers in the online study guide.</p>'
      + [...document.querySelectorAll('#samples .q')].map((q, i) => qHtml(q, i)).join('');
    h += '<h2>Quiz tips</h2>' + R.tips.map(x => `<p>• ${x}</p>`).join('');
    return h;
  }));

  // ---------- quiz ----------
  await p.goto(base + 'quiz.html', {waitUntil: 'domcontentloaded'}); await p.waitForTimeout(PY ? 1500 : 700); await p.addScriptTag({content: HELPERS});
  await p.evaluate(() => { document.querySelectorAll('.fb, .key, .signin, input, textarea, .fillgap').forEach(e => e.remove());
    document.querySelectorAll('#quiz select').forEach(e => e.replaceWith('______')); document.querySelectorAll('#quiz .pts').forEach(e => e.remove()) });
  await picturize(p);
  write('quiz-digital', await p.evaluate(() => {
    const R = REVIEW;
    return `<h1>${R.name}: Quiz (${R.title})</h1>
      <p><b>Name:</b> ______________________ &nbsp; <b>Class:</b> ____________ &nbsp; <b>Date:</b> ____________</p>
      <p>${document.querySelectorAll('#quiz .q').length} questions, 100 points${document.querySelector('#quiz .openq') ? ' (plus Part 4, written answers your teacher grades)' : ''}. For each question, type the letter, the word or the number in the shaded box.</p>
      ${R.course === 'python' ? `<p><b>Commands:</b> ${R.commands.map(c => code(c[0])).join(' &nbsp;·&nbsp; ')}</p>` : `<p><b>Block letters:</b> ${code('F')} move forward &nbsp;·&nbsp; ${code('L')} turn left &nbsp;·&nbsp; ${code('R')} turn right &nbsp;·&nbsp; ${code('C')} collect crystal${JSON.stringify(R).includes(' X') ? ` &nbsp;·&nbsp; ${code('X')} fire cannon` : ''}</p>`}
      <p><b>Word bank:</b> ${R.fillBank.map(w => `[ ${w} ]`).join(' ')}</p>`
      + [...document.querySelectorAll('#quiz .qsec')].map(h => {
        const qs = []; let n = h.nextElementSibling; while (n && !n.classList.contains('qsec')) { if (n.classList.contains('q')) qs.push(n); n = n.nextElementSibling }
        return `<h2>${h.textContent.replace(/\d+ points$/, m => '(' + m + ')')}</h2>` + qs.map((q, i) => q.classList.contains('fillq')
          ? '<h3>Question ' + (i + 1) + '</h3><p>' + q.querySelector('.qt').innerHTML + '</p>' + box(1, '<b>My answers (words):</b> ')
          : qHtml(q, i)).join('') }).join('');
  }));
}
