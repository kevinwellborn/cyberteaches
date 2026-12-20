// Plays every AI Lab mission (academy/aifound/lab.html) in a real browser with the right answers and checks each one
// ends at 100/100 and that the lab score is saved.
//   python3 -m http.server 8765 &   then   PW=$(npm root -g)/playwright node tools/aifound/lab-e2e.js
const path = require('path');
const { chromium } = require(process.env.PW || 'playwright');
globalThis.AIF = {}; const DIR = path.join(__dirname, '../../academy/aifound');
require(path.join(DIR, 'units.js')); require(path.join(DIR, 'labs.js'));
const AIF = globalThis.AIF, B = 'http://localhost:8765';
// The best training set for a train mission (brute force, same nearest-neighbor rule as lab.js).
function bestPick(c){
  const lbl = x => x.shown != null ? x.shown : x.y, P = c.pool;
  const acc = tr => c.test.filter(x => { let bd = 1e9, l = null; tr.forEach(t => { const d = (t.f[0] - x.f[0]) ** 2 + (t.f[1] - x.f[1]) ** 2; if (d < bd) { bd = d; l = lbl(t) } }); return l === x.y }).length;
  let best = null, ba = -1;
  const rec = (s, pick) => { if (pick.length >= 2) { const a = acc(pick.map(i => P[i])); if (a > ba) { ba = a; best = pick } } if (pick.length === c.max) return; for (let i = s; i < P.length; i++) rec(i + 1, [...pick, i]) };
  rec(0, []); return best;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::/.test(m.text())) errs.push(m.text()) });
  await p.route(/firebase|gstatic|googleapis|youtube/, r => r.abort());
  const fails = []; let done = 0;
  for (const [u, LAB] of Object.entries(AIF.SIM_LABS)) {
    await p.goto(`${B}/academy/aifound/lab.html?unit=${u}`); await p.waitForSelector('.casegrid');
    for (const c of LAB.cases) {
      await p.goto(`${B}/academy/aifound/lab.html?unit=${u}#${c.id}`); await p.waitForSelector('.stepcard');
      const click = async s => { await p.locator(s).first().click() };
      if (c.kind === 'label') for (let i = 0; i < c.items.length; i++) await click(`[data-lb="${i}"][data-j="${c.items[i][2]}"]`);
      if (c.kind === 'claims') for (let i = 0; i < c.claims.length; i++) await click(`[data-cl="${i}"][data-j="${c.claims[i][1]}"]`);
      if (c.kind === 'decide') for (let i = 0; i < c.cases.length; i++) await click(`[data-d="${i}"][data-j="${c.cases[i].c}"]`);
      if (c.kind === 'prompt') { for (let i = 0; i < c.parts.length; i++) await click(`[data-pp="${i}"][data-j="${c.parts[i].opts.findIndex(o => o[1])}"]`); await click('[data-act="send"]') }
      if (c.kind === 'train') { for (const i of bestPick(c)) await click(`[data-pool="${i}"]`); await click('[data-act="train"]') }
      if (c.kind === 'threshold') {
        let t = 0; for (; t <= 100; t += 5) { const fn = c.items.filter(x => x[2] < t && x[3]).length, fp = c.items.filter(x => x[2] >= t && !x[3]).length; if (fn <= c.goal.fn && fp <= c.goal.fp) break }
        await p.locator('[data-th]').fill(String(t)); await click('[data-act="lock"]');
      }
      if (c.kind === 'bot') { for (let i = 0; i < c.phrases.length; i++) if (c.phrases[i][1]) await p.locator(`[data-as="${i}"]`).selectOption(c.phrases[i][1]); await click('[data-act="testbot"]') }
      for (let i = 0; i < (c.qs || []).length; i++) await click(`[data-q="${i}"][data-j="${c.qs[i].c}"]`);
      const res = await p.locator('.stepcard.result h3').innerText().catch(() => '');
      if (/100\/100/.test(res)) done++; else fails.push(`Lab ${u}${c.id}: ${res || 'no result'}`);
    }
    await p.goto(`${B}/academy/aifound/lab.html?unit=${u}`); await p.waitForSelector('.casegrid');
    const rec = await p.evaluate(u => (JSON.parse(localStorage.getItem('cyberteaches:aifound')).reviews || {})['lab' + u], u);
    if (!rec || rec.best !== 100 || rec.done !== 4) fails.push(`Lab ${u} saved record: ${JSON.stringify(rec)}`);
  }
  console.log('missions at 100:', done, 'fails', fails, 'page errors', errs);
  await b.close(); process.exit(fails.length || errs.length ? 1 : 0);
})();
