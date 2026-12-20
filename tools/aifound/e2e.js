// End-to-end check of the AI Foundations Classroom Edition in a real browser: solves every challenge of the given units as a
// teacher (all lessons open), then opens each unit review, certificate preview and teacher-resource page.
//   python3 -m http.server 8765 &   then   node tools/aifound/e2e.js 2 3
const path = require('path');
const { chromium } = require(process.env.PW || 'playwright');
globalThis.AIF = {}; const DIR = path.join(__dirname, '../../academy/aifound');
require(path.join(DIR, 'units.js')); require('fs').readdirSync(path.join(DIR, 'lessons')).sort().forEach(f => require(path.join(DIR, 'lessons', f)));
const AIF = globalThis.AIF, units = process.argv.slice(2).map(Number), B = 'http://localhost:8765';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::/.test(m.text())) errs.push(m.text()) });
  await p.route(/firebase|gstatic|googleapis|youtube/, r => r.abort());
  await p.route(/aifound\/course\.js/, async r => { const res = await r.fetch(); r.fulfill({ response: res, body: (await res.text()).replace('let staff = false', 'let staff = true') }) });
  let solved = 0, fails = [];
  for (const L of AIF.LESSONS.filter(L => units.includes(L.unit))) {
    await p.goto(`${B}/academy/aifound/#L${L.id}`); await p.waitForSelector('.lhead');
    if (!(await p.locator('section.card').count())) fails.push(L.id + ' learn page empty');
    for (const c of L.challenges) {
      await p.goto(`${B}/academy/aifound/#L${L.id}/${c.n}`); await p.waitForSelector('#checkBtn');
      await p.evaluate(c => {
        const w = document.querySelector('#work'), click = s => w.querySelector(s).click();
        if (c.t === 'mc') click(`.opt[data-i="${c.c}"]`);
        if (c.t === 'multi') c.c.forEach(i => click(`.opt[data-i="${i}"]`));
        if (c.t === 'spot') c.c.forEach(i => click(`.spotline[data-i="${i}"]`));
        if (c.t === 'sort') c.items.forEach((it, i) => click(`.sortitem[data-i="${i}"] .binbtn[data-b="${it[1]}"]`));
        if (c.t === 'type') w.querySelector('#ans').value = c.ans.find(a => !a.startsWith('re:'));
        if (c.t === 'order') for (let k = 0; k < c.items.length; k++) { for (;;) { const lis = [...w.querySelectorAll('li')], at = lis.findIndex(li => +li.dataset.i === k); if (at === k) break; lis[at].querySelector('[data-up]').click() } }
        document.querySelector('#checkBtn').click();
      }, c);
      const ok = await p.locator('#fb.ok').count();
      if (ok) solved++; else fails.push(c.key + ' ' + (await p.locator('#fb').innerText()).slice(0, 80));
    }
  }
  for (const u of units) {
    await p.goto(`${B}/academy/aifound/#R${u}`); await p.waitForTimeout(600);
    const t = await p.locator('#app').innerText(); if (!/review/i.test(t) || /locked/i.test(t)) fails.push('review ' + u + ': ' + t.slice(0, 80));
    console.log('review', u, 'questions:', await p.locator('.rq, .revq, .opt').count());
    await p.goto(`${B}/academy/aifound/certificate.html?unit=${u}&preview=1`); await p.waitForTimeout(800);
    if (!(await p.locator('#cert').innerText()).trim()) fails.push('certificate ' + u + ' empty');
  }
  await p.goto(`${B}/academy/aifound/`); await p.waitForTimeout(500);
  console.log('home rows:', await p.locator('.lessonrow').count(), 'coming soon:', (await p.locator('#app').innerText()).split('Coming soon').length - 1);
  for (const L of AIF.LESSONS.filter(L => units.includes(L.unit))) for (const f of ['lesson-plan', 'slides', 'classwork']) {
    const r = await p.goto(`${B}/academy/resources/aifound/lesson-${L.id.replace('.', '-')}/${f}.html`); if (!r.ok()) fails.push(L.id + ' ' + f + ' ' + r.status()); await p.waitForTimeout(150);
  }
  console.log('solved', solved, 'fails', fails, 'page errors', [...new Set(errs)]);
  await b.close(); process.exit(fails.length || errs.length ? 1 : 0);
})();
