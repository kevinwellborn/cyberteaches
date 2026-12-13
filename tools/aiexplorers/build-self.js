// Builds the self-study page for an AI Explorers unit from its Classroom Edition lessons:
//   node tools/aiexplorers/build-self.js 2      -> ai-explorers/unit-2/index.html
// Template: ai-explorers/index.html (Unit 1, written by hand). The unit's lessons come from
// academy/aiexplorers/lessons/uN.js; boss round questions come from tools/aiexplorers/boss.js.
// Learn sections become reading slides with Try it cells, then the 12 challenges follow as practice slides.
// Units 2 and up are locked (OPEN = []), noindex and kept out of the sitemap: only Unit 1 is free.
// Then run node tools/site-nav.js to add the site header and footer.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const N = +process.argv[2];
if (!(N >= 2)) { console.error('Usage: node tools/aiexplorers/build-self.js UNIT (2 or more)'); process.exit(1) }
global.window = global;
require(path.join(ROOT, 'academy/aiexplorers/units.js'));
require(path.join(ROOT, `academy/aiexplorers/lessons/u${N}.js`));
const AIX = global.AIX, unit = AIX.unitOf(N), lessons = AIX.LESSONS.filter(L => L.unit === N);
const BOSS = require('./boss.js')[N];
if (!BOSS) { console.error(`Add boss round questions for Unit ${N} to tools/aiexplorers/boss.js`); process.exit(1) }

const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = t => String(t).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const shuffle = (arr, seed) => { const a = arr.slice(); let s = seed >>> 0 || 1; for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
function sceneHTML(s) {
  if (!s) return '';
  if (s.py) return `<pre class="ro">${esc(s.py)}</pre>`;
  if (s.code) return `<pre class="ro">${esc(s.code)}</pre>`;
  if (s.table) return `<table class="dt"><tr>${s.table[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr>${s.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  if (s.chat) return `<div class="chat">${s.chat.map(m => `<div class="m${m[2] ? ' me' : ''}"><b>${esc(m[0])}</b>${esc(m[1])}</div>`).join('')}</div>`;
  if (s.note) return `<div class="callout"><p>${esc(s.note)}</p></div>`;
  return '';
}
const codeOf = s => s && (s.py || s.code) || undefined;
function challenge(c) {
  const out = [], sc = c.scene;
  if (sc && sc.pix) out.push({ t: 'pix', rows: sc.pix });
  else if (sc && !codeOf(sc)) out.push({ t: 'raw', x: sceneHTML(sc) });
  if (c.t === 'mc') { const ord = shuffle(c.a.map((_, i) => i), hash(c.key)); out.push({ t: 'quiz', kind: sc && sc.py ? 'predict' : undefined, code: codeOf(sc), q: c.q, o: ord.map(i => strip(c.a[i])), a: ord.indexOf(c.c), why: c.why }) }
  else if (c.t === 'type') out.push({ t: 'type', code: codeOf(sc), q: c.q, ans: c.ans, near: c.near, hint: c.hint, ph: c.ph, why: c.why });
  else if (c.t === 'multi') { const ord = shuffle(c.a.map((_, i) => i), hash(c.key)); out.push({ t: 'multi', q: c.q, o: ord.map(i => c.a[i]), c: c.c.map(i => ord.indexOf(i)), why: c.why }) }
  else if (c.t === 'sort') out.push({ t: 'sort', title: c.title || 'Sort it', task: c.q, bins: c.bins, items: c.items.map(([x, b]) => [strip(x), b]), why: c.why });
  else if (c.t === 'order') out.push({ t: 'order', title: c.title || 'Put it in order', task: c.q, lines: c.items.map(strip) });
  else if (c.t === 'spot') out.push({ t: 'spot', title: c.title || 'Spot it', task: c.q, lines: c.lines, c: c.c, mono: c.mono, hint: c.hint, why: c.why });
  else if (c.t === 'code') out.push({ t: 'ex', bug: /fix|bug/i.test(c.title + ' ' + c.q), id: c.key, title: c.title, task: c.q, start: c.start, test: c.test, hint: c.hint, sol: c.sol });
  return out;
}
const L = lessons.map((Ls, i) => {
  const blocks = [];
  Ls.learn.forEach(s => {
    blocks.push({ t: 'h', x: s.h }, { t: 'raw', x: s.html });
    if (s.scene) blocks.push(s.scene.pix ? { t: 'pix', rows: s.scene.pix } : { t: 'raw', x: sceneHTML(s.scene) });
    if (s.run) blocks.push({ t: 'run', code: s.run });
    if (s.tip) blocks.push({ t: 'callout', x: `<p><b>Tip.</b> ${s.tip}</p>` });
  });
  blocks.push({ t: 'h', x: 'Practice' }, { t: 'raw', x: `<p>${Ls.challenges.length} challenges. Trace each program in your head before you answer. Words to know: ${Ls.vocab.map(v => `<b>${esc(v[0])}</b>`).join(', ')}.</p>` });
  Ls.challenges.forEach(c => blocks.push(...challenge(c)));
  blocks.push({ t: 'callout', x: `<p><b>Recap.</b> ${esc(Ls.recap)}</p>` });
  return { id: 'lesson-' + (i + 1), boss: i + 1, title: Ls.title, mins: 50, lead: Ls.tagline + '.', goals: [Ls.goal], blocks };
});
const clean = o => JSON.parse(JSON.stringify(o));

let s = fs.readFileSync(path.join(ROOT, 'ai-explorers/index.html'), 'utf8');
const rep = (a, b) => { if (typeof a === 'string' ? !s.includes(a) : !a.test(s)) throw new Error('Template changed, cannot find: ' + String(a).slice(0, 80)); s = s.replace(a, b) };
const T = `AI Explorers Unit ${N}: ${unit.title} | CyberTeaches`;
rep(/<title>.*?<\/title>/, `<title>${T}</title>\n<meta name="robots" content="noindex">`);
rep(/(<meta name="description" content=")[^"]*/, `$1AI Explorers Unit ${N}, ${unit.title}: ${unit.blurb} Opens in a teacher's class.`);
rep(/(<meta property="og:title" content=")[^"]*/, `$1${T}`);
rep(/(<meta property="og:description" content=")[^"]*/, `$1AI Explorers Unit ${N}, ${unit.title}: ${unit.blurb}`);
s = s.split('https://cyberteaches.com/ai-explorers/').join(`https://cyberteaches.com/ai-explorers/unit-${N}/`);
rep('.py{display:none!important}\n', '');
rep('<a class="crumb" href="#lesson-1">AI Explorers</a>', `<a class="crumb" href="#lesson-1">AI Explorers · Unit ${N}</a>`);
rep(/<aside><div class="u">.*?<\/div>/, `<aside><div class="u">AI Explorers · Unit ${N}: ${esc(unit.title)} · Grades 6 to 8</div>`);
rep('<p style="margin-top:18px"><a href="/academy/aiexplorers/">Teaching a class? AI Explorers Classroom Edition →</a></p>', `<p style="margin-top:18px"><a href="/academy/aiexplorers/">Unit ${N} opens in a teacher's class: Classroom Edition →</a></p>`);
rep('<main id="main"><h1>What Is AI?</h1>', `<main id="main"><h1>${esc(unit.title)}</h1>`);
const a = s.indexOf('const L = ['), b = s.indexOf("L.forEach(l=>l.blocks.push({t:'speed'");
s = s.slice(0, a) + `// Generated by tools/aiexplorers/build-self.js ${N} from academy/aiexplorers/lessons/u${N}.js. Edit the lesson file, then rebuild.\nconst L = ${JSON.stringify(clean(L))};\n\n` + s.slice(b);
rep("const OPEN=['lesson-1','lesson-2','lesson-3','lesson-4'];", "// Locked: only Unit 1 is open to everyone. Units 2 and up open in a teacher's class (Classroom Edition).\nconst OPEN=[];");
rep("const KEY='aix-unit1-v1';", `const KEY='aix-unit${N}-v1';`);
rep(" ['pixel','Pixel artist','Finish the paint-by-numbers picture'],", " ['coder','Code changer','Pass every code challenge in the unit'],");
rep(" ['order','Step master','Solve all four line puzzles'],", " ['order','Step master','Solve every line puzzle in the unit'],");
rep(" ['champ','Unit 1 champion','Earn all 12 stars']];", ` ['champ','Unit ${N} champion','Earn all 12 stars']];`);
rep("  if(Object.keys(S.got).some(k=>k.startsWith('paint:')))award('pixel');", "  if(L.every(l=>l.blocks.filter(b=>b.t==='ex').every(b=>S['ex'+b.id])))award('coder');");
const gen = `const GEN={\n${Object.entries(BOSS).map(([k, f]) => ` ${k}:${f}`).join(',\n')}\n};`;
const g0 = s.indexOf('const GEN={'), g1 = s.indexOf('\n};', g0) + 3;
s = s.slice(0, g0) + gen + s.slice(g1);
rep("return 'AIX1.'+pay+'.'+hash(pay+'|ct-aix-u1');", `return 'AIX${N}.'+pay+'.'+hash(pay+'|ct-aix-u${N}');`);
rep('<p class="lead">Your level, stars and badges for Unit 1.</p>', `<p class="lead">Your level, stars and badges for Unit ${N}.</p>`);
// Lesson numbers like 2.1 instead of 1
s = s.split('<span class="k">Lesson ${i+1}').join(`<span class="k">Lesson ${N}.\${i+1}`);
s = s.split('">Lesson ${i+1} · ${stars(l)').join(`">Lesson ${N}.\${i+1} · \${stars(l)`);
s = s.split('<b>Lesson ${i+1}</b>').join(`<b>Lesson ${N}.\${i+1}</b>`);
s = s.split('<span class="chip">Lesson ${i+1} of ${L.length}</span>').join(`<span class="chip">Lesson ${N}.\${i+1} of \${L.length}</span>`);
s = s.split('<h1>Lesson ${i+1} complete</h1>').join(`<h1>Lesson ${N}.\${i+1} complete</h1>`);
s = s.split('<span class="sl">Lesson ${i+1} · ').join(`<span class="sl">Lesson ${N}.\${i+1} · `);
s = s.split('<span class="m">Coming soon</span>').join('<span class="m">🔒 Locked</span>');
s = s.split('<span class="note">Coming soon</span>').join('<span class="note">🔒 Locked</span>');
rep("  const l=current(),i=L.indexOf(l),sl=slidesOf(l);", `  if(!OPEN.length){document.title='Unit ${N} is locked | CyberTeaches';m.innerHTML=\`<h1>🔒 Unit ${N} is locked</h1><p class="lead">Unit 1 is free for everyone. Unit ${N} and the units after it open in a teacher's class, in the AI Explorers Classroom Edition.</p><p>Ask your teacher for a class code. Your teacher registers for a free teacher account, then you sign in and join the class.</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"><a class="b pri" href="/academy/aiexplorers/">Open the Classroom Edition</a><a class="b" href="/ai-explorers/">Start with Unit 1, free</a></p>\`;m._blocks=[];progress();window.scrollTo(0,0);return}\n  const l=current(),i=L.indexOf(l),sl=slidesOf(l);`);
const dir = path.join(ROOT, `ai-explorers/unit-${N}`);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), s);
console.log(`Wrote ai-explorers/unit-${N}/index.html: ${L.length} lessons, ${L.reduce((t, l) => t + l.blocks.length, 0)} blocks. Run node tools/site-nav.js next.`);
