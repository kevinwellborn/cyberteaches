// Builds the Python Quest Family Edition pages from the classroom Python Quest pages, so both stay the same game:
//   academy/python/index.html       -> academy/family/python/index.html
//   academy/python/certificate.html -> academy/family/python/certificate.html
// The copies load the Family Edition levels (academy/family/python/levels.js, from tools/family/python-gen.js) after the
// classroom lessons, and the family account (academy/family/family.js) instead of the class sign-in (cloud.js). Class-only
// parts (Duel, class leaderboard, teacher locks, review quizzes, verified certificates) are left out.
//   node tools/family/build-python.js           write both pages
//   node tools/family/build-python.js --check   exit 1 if they are out of date (run after changing academy/python/index.html)
// Every change below must find its text; if the classroom page changed so one no longer matches, this stops with an error.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const V = {family: 3, levels: 1};   // bump when that file changes (stale caches broke pages before)
const HUB = '/academy/family/';

function sub(s, from, to, all){
  const n = s.split(from).length - 1;
  if(!n) throw new Error('build-python: text not found: ' + String(from).slice(0, 90));
  return all ? s.split(from).join(to) : s.replace(from, to);
}
function subRe(s, re, to){ if(!re.test(s)) throw new Error('build-python: pattern not found: ' + re); return s.replace(re, to) }

const TITLE = 'Python Quest Family Edition: Learn Python at Home | CyberTeaches';
const DESC = 'Python Quest Family Edition: 21 lessons and 660 new Python levels in three levels (Starter, Explorer, Expert) for kids and teens learning at home, with ranks and certificates for each child.';
const EDITION = `<div class="ctn-ed ctn-ed-fam"><div class="ctn-ed-in"><span class="ctn-ed-badge">Family Edition</span><span class="ctn-ed-txt"><b>Python Quest</b>: the at-home edition with its own levels. One Family plan covers up to 4 children.</span><a class="ctn-ed-cmp" href="${HUB}">Parent page</a></div></div>`;
const STYLE = `<style>
.ctn-ed-fam{ background:#EFEAFF; color:#2D2470 } .ctn-ed-fam .ctn-ed-badge{ background:#5B4BC4; color:#fff }
.famlv{ display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:14px 0 4px }
.famlv .lbl{ font-weight:700; margin-right:4px }
.famlv button{ border:2px solid var(--line, #D6D9E8); background:var(--panel, #fff); color:inherit; border-radius:999px; padding:6px 14px; font:inherit; font-weight:700; cursor:pointer }
.famlv button.on{ color:#fff; border-color:transparent }
.famlv button[data-t="easy"].on{ background:#2E9363 } .famlv button[data-t="medium"].on{ background:#C98A0B } .famlv button[data-t="hard"].on{ background:#C2413A }
.famlv small{ flex-basis:100%; opacity:.8 }
.fam-banner{ margin:12px 0; padding:10px 14px; border-radius:12px; border:2px solid #5B4BC4; background:rgba(91,75,196,.08) }
</style>`;

function common(s){
  s = sub(s, '<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="noindex">');
  s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '');
  s = subRe(s, /<title>[^<]*<\/title>/, `<title>${TITLE}</title>`);
  s = s.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${DESC}">`);
  s = s.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://cyberteaches.com/academy/family/python/">');
  s = s.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${TITLE}">`);
  s = s.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${DESC}">`);
  s = s.split('href="../../favicon.png"').join('href="/favicon.png"').split('src="../../logo.png"').join('src="/logo.png"');
  // Scripts: the classroom files by full path; the family account before the lessons (it sets FAM_PREFIX), the family levels after them.
  s = s.replace(/<script src="(pyrun|game|sound|pyduel|qrcode)\.js\?v=(\d+)"><\/script>/g, '<script src="/academy/python/$1.js?v=$2"></script>');
  s = subRe(s, /<script src="levels\.js\?v=(\d+)"><\/script>/, (m, v) => `<script src="/academy/firebase-config.js"></script>\n<script src="${HUB}family.js?v=${V.family}"></script>\n<script src="/academy/python/levels.js?v=${v}"></script>\n<script src="${HUB}python/levels.js?v=${V.levels}"></script>`);
  s = subRe(s, /<script src="\.\.\/firebase-config\.js"><\/script>\n?/, '');
  s = subRe(s, /<script src="\.\.\/cloud\.js\?v=\d+"><\/script>\n?/, '');
  s = sub(s, '</style>', '</style>\n' + STYLE);
  s = s.replace(/<div class="ctn-ed ctn-ed-class">[\s\S]*?<\/a><\/div><\/div>/, EDITION);
  // Each child (and each level) keeps its own stars
  s = sub(s, "const KEY = 'cyberteaches:py';", "const KEY = FAM_PREFIX + 'py:' + PQ_FAM_TIER;");
  return s;
}

function game(){
  let s = common(read('academy/python/index.html'));
  s = subRe(s, /<script src="\/academy\/assigned\.js\?v=\d+" data-course="python"><\/script>\n?/, '');
  s = sub(s, ' <a class="btn" href="#duel" id="duelBtn">⚔ Duel a classmate</a>', '');
  s = sub(s, "  if(location.hash === '#duel'){ routeDuel(); return }\n", '');
  s = sub(s, '<span class="crumb"><a href="#" id="homeLink">Python Quest</a></span>', '<span class="crumb"><a href="#" id="homeLink">Python Quest Family Edition</a></span>');
  // The level picker (Starter / Explorer / Expert) above the lessons
  s = sub(s, '<section class="pyrank" id="rankBox"></section>', '<div class="famlv" id="famLevel"></div>\n  <section class="pyrank" id="rankBox"></section>');
  // Voice clips of the lesson videos live with the classroom game
  s = sub(s, "'voice/v' + V.n", "'/academy/python/voice/v' + V.n");
  // Units: Unit 1 is free; Units 2 to 7 open for a child on the Family plan (no teacher locks)
  s = sub(s, 'const unitLocked = n => !staff && !PQ_UNIT_OPEN({pyUnits: [...pyUnits]}, n);', 'const unitLocked = n => PQ_UNIT_OF(n) > 1 && !(Cloud && Cloud.user);');
  s = subRe(s, /const unitMsg = \(\) => [^\n]*\n[^\n]*\n[^\n]*\n/, "const unitMsg = () => !Family.parent ? 'Unit 1 is free to try. Units 2 to 7 are part of the Family plan: a parent signs in on the parent page.' : Family.active() ? 'Pick who is playing on the parent page to open Units 2 to 7.' : 'Unit 1 is free to try. Units 2 to 7 are part of the Family plan ($79 a year for up to 4 children and every Family Edition course).';\n");
  // Leaderboard: families have no class board
  s = subRe(s, /  const p = Cloud && Cloud\.user && Cloud\.profile;\n  if\(p && p\.classCode && Cloud\.watchPyBoard\)[^\n]*\n  else if\(Cloud && Cloud\.ready\)[^\n]*\n/, '');
  // Guest welcome note
  s = subRe(s, /<p class="guest-note"([^>]*)>.*?<\/p>/, `<p class="guest-note"$1><b>👋 Welcome! Unit 1 is free to try.</b> Parents: <a href="${HUB}">sign in or get the Family plan</a> to open all 7 units and save each child&rsquo;s stars.</p>`);
  // Account corner: the child who is playing
  s = subRe(s, /  if\(u\) who\.append\(h\('span', '', '👤 '[^\n]*\n  else if\(c\.ready\)\{ const a = h\('a', 'btn small', 'Sign in to save'\);[^\n]*\n  if\(u && !\(c\.profile && c\.profile\.classCode\) && !staff\)[^\n]*\n/,
    `  if(u){ who.append(h('span', '', esc((u.pic || '⭐') + ' ' + (u.displayName || 'Explorer')))); const sw = h('a', 'btn small', 'Switch child'); sw.href = '${HUB}#kids'; who.append(' ', sw) }
  else if(c.ready){ const a = h('a', 'btn small', Family.parent ? (Family.active() ? 'Pick who is playing' : 'Get the Family plan') : 'Parent sign in'); a.href = '${HUB}' + (Family.parent ? (Family.active() ? '#kids' : '#plan') : '?signin=1'); who.append(a) }
`);
  // Certificates: the family copy
  s = sub(s, "ca.href = 'certificate.html?unit=' + u.u", "ca.href = '/academy/family/python/certificate.html?unit=' + u.u");
  s = sub(s, `<a href="certificate.html?unit=' + curUnit + '"`, `<a href="/academy/family/python/certificate.html?unit=' + curUnit + '"`);
  // AI hint coach: the family levels have their own hint data (assets/ai/pythonfam.json, keyed '<level>:<id>')
  s = s.replace(/course: 'python', level: cur\.id/g, "course: 'pythonfam', level: PQ_FAM_TIER + ':' + cur.id");
  // The level picker and the banner run last
  s = subRe(s, /\nwindow\.addEventListener\('hashchange', route\);\nroute\(\);\n\}\)\(\);/, m => `
// ---------- Family Edition: level picker (each child picks Starter, Explorer or Expert; stars are kept per level) ----------
(function famLevel(){
  const box = $('#famLevel'); if(!box) return;
  const N = window.PQ_LEVEL_NAMES, cur = window.PQ_FAM_TIER;
  box.append(h('span', 'lbl', 'Level:'));
  Object.keys(N).forEach(t => { const b = h('button', t === cur ? 'on' : '', esc(N[t])); b.dataset.t = t; b.onclick = () => { if(t === cur) return; try { localStorage.setItem(FAM_PREFIX + 'pylevel', t) } catch(e){} location.hash = ''; location.reload() }; box.append(b) });
  box.append(h('small', '', 'Starter is a gentle start, Explorer adds more to each level, Expert has the longest temples. Different levels for different ages and experience: stars and progress are saved for each one.'));
})();
function famBanner(){
  const home = $('#home'); if(!home) return; let b = $('.fam-banner'); if(!b){ b = h('div', 'fam-banner'); home.insertBefore(b, $('#famLevel')) }
  const F = window.Family, k = F.kid();
  b.innerHTML = Cloud.user ? '<b>' + esc((k ? k.pic + ' ' + k.name : '')) + '</b> is playing. Stars save to your family account. <a href="${HUB}">Parent page</a>'
    : F.parent && F.active() ? 'Your Family plan is active. <a href="${HUB}#kids">Pick who is playing</a> to save stars and open every unit.'
    : F.parent ? 'Unit 1 is free. <a href="${HUB}#plan">Get the Family plan</a> to open all 7 units for up to 4 children.'
    : 'Try Unit 1 free. Parents: <a href="${HUB}">sign in or get the Family plan</a> to open all 7 units and save each child\\'s stars.';
}
Cloud.onChange(() => { famBanner(); render() });
${m.trim()}`);
  return s;
}

function certificate(){
  let s = common(read('academy/python/certificate.html'));
  s = sub(s, `<title>${TITLE}</title>`, '<title>Python Quest Family Edition Certificate · CyberTeaches</title>');
  s = sub(s, 'href="./"', 'href="/academy/family/python/"', true);
  s = sub(s, 'CyberTeaches · Python Quest</div>', 'CyberTeaches · Python Quest Family Edition</div>');
  s = sub(s, '</b> of Python Quest, writing real Python code.', '</b> of Python Quest Family Edition (${esc(PQ_LEVEL_NAMES[PQ_FAM_TIER])} level), writing real Python code.');
  s = sub(s, "'https://cyberteaches.com/academy/python/certificate.html?unit='", "'https://cyberteaches.com/academy/family/python/certificate.html?unit='");
  // No verified certificate records for families: the QR code opens the certificate online
  s = sub(s, "if(!C || !C.user || !C.saveCert){ certNote = 'Sign in to get a QR code that proves this certificate is real.'; return }", "if(!C || !C.user || !C.saveCert){ certNote = ''; return }");
  return s;
}

const out = {'academy/family/python/index.html': game(), 'academy/family/python/certificate.html': certificate()};
let stale = false;
for(const [f, html] of Object.entries(out)){
  const p = path.join(ROOT, f);
  if(process.argv.includes('--check')){ if(!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== html){ console.error(f + ' is out of date: run node tools/family/build-python.js'); stale = true } }
  else { fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, html); console.log('wrote ' + f) }
}
if(stale) process.exit(1);
