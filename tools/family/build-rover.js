// Builds the Rover Coding Family Edition pages from the classroom Rover pages, so both games stay the same game:
//   academy/index.html       -> academy/family/rover/index.html
//   academy/certificate.html -> academy/family/rover/certificate.html
// The copies load the Family Edition puzzles (levels.js, from tools/family/rover-gen.js) and the family account
// (academy/family/family.js) instead of the class sign-in (cloud.js), and drop class-only parts (Quiz Battle, Duel,
// Flag Race, tournaments, teacher review quizzes).
//   node tools/family/build-rover.js           write both pages
//   node tools/family/build-rover.js --check   exit 1 if they are out of date (run after changing academy/index.html)
// Every change below must find its text; if academy/index.html changed so one no longer matches, this stops with an error.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const V = {family:3, levels:1, page:2, css:1};   // bump when that file changes (stale caches broke pages before)
const FREE_LAST = 3;   // Lessons 1..3 are free to try

function sub(s, from, to, all){
  const n = s.split(from).length - 1;
  if(!n) throw new Error('build-rover: text not found: ' + String(from).slice(0, 90));
  return all ? s.split(from).join(to) : s.replace(from, to);
}
function subRe(s, re, to){ if(!re.test(s)) throw new Error('build-rover: pattern not found: ' + re); return s.replace(re, to) }

const TITLE = 'Rover Coding Family Edition: Block Coding for Kids at Home | CyberTeaches';
const DESC = 'Rover Coding Family Edition: 28 lessons and 840 new block coding puzzles for kids and teens learning at home, with stars, ranks, medals and certificates for each child.';
const HEAD_ADD = `<base href="/academy/">\n<meta name="robots" content="noindex">\n`;
const SCRIPTS_BEFORE = `<script src="/academy/family/family.js?v=${V.family}"></script>\n<script src="/academy/family/rover/levels.js?v=${V.levels}"></script>\n`
  + `<script>window.ROVER_LEVEL_NAMES={easy:'Starter',medium:'Explorer',hard:'Expert'};window.ROVER_DEFAULT_LEVEL='easy';</script>\n`;
const EDITION = `<div class="ctn-ed ctn-ed-fam"><div class="ctn-ed-in"><span class="ctn-ed-badge">Family Edition</span><span class="ctn-ed-txt"><b>Rover Coding</b>: the at-home edition with its own puzzles. A free family account covers up to 4 children.</span><a class="ctn-ed-cmp" href="/academy/family/">Parent page</a></div></div>`;

function common(s){
  s = sub(s, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + HEAD_ADD);
  s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '');
  s = subRe(s, /<title>[^<]*<\/title>/, `<title>${TITLE}</title>`);
  s = s.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${DESC}">`);
  s = s.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://cyberteaches.com/academy/family/rover/">');
  s = s.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${TITLE}">`);
  s = s.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${DESC}">`);
  s = s.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="https://cyberteaches.com/academy/family/rover/">');
  s = subRe(s, /<script src="course\.js\?v=\d+"><\/script>/, m => SCRIPTS_BEFORE + m);
  s = subRe(s, /<script src="cloud\.js\?v=\d+"><\/script>\n?/, '');
  s = sub(s, '</style>', '</style>\n<link rel="stylesheet" href="/academy/family/family.css?v=' + V.css + '">');
  s = s.replace(/<div class="ctn-ed ctn-ed-class">[\s\S]*?<\/a><\/div><\/div>/, EDITION);
  // Each child's data lives under its own prefix (family.js sets window.FAM_PREFIX before this page runs)
  s = s.replace(/'cyberteaches:'/g, 'FAM_PREFIX');
  s = s.replace(/'cyberteaches:([a-zA-Z]+)'/g, "FAM_PREFIX+'$1'");
  s = s.replace(/k\.startsWith\(FAM_PREFIX\)/g, 'k.startsWith(FAM_PREFIX)');
  return s;
}

function game(){
  let s = common(read('academy/index.html'));
  // <base> makes relative URLs point at /academy/; keep the address bar on this page when the hash changes
  s = sub(s, "replaceState(null,'','#home')", "replaceState(null,'',location.pathname+location.search+'#home')", true);
  s = subRe(s, /const FREE_UNIT = 1, FREE_LAST = \d+;/, `const FREE_UNIT = 1, FREE_LAST = ${FREE_LAST};`);
  s = sub(s, '\n      CyberTeaches Academy\n    </button>', '\n      Rover Family Edition\n    </button>');
  // Page header: the parent page instead of the teacher links
  s = sub(s, '<a class="btn" href="teacher.html" style="text-decoration:none">Teacher Dashboard</a>', '<a class="btn" href="/academy/family/" style="text-decoration:none">Parent page</a>');
  s = sub(s, '\n    <a class="btn" href="../apcybersecurity/" style="text-decoration:none">AP Cybersecurity (self-study)</a>', '');
  // The tour video shows the classroom course
  s = subRe(s, /\n  const tour=h\('details','tourvid'\);[^\n]*\n[^\n]*\n  app\.appendChild\(tour\);/, '');
  // Home page: family wording, no class-only buttons, no teacher review quizzes
  s = sub(s, '<span class="label">Classroom course · ${UNITS.length} lessons · ${total} puzzles · grades 6 to 12</span>', '<span class="label">Family Edition · ${UNITS.length} lessons · ${total} puzzles · learn at home</span>');
  s = s.replace(/\n *<a class="btn" href="quiz\/"[^\n]*/, '');
  s = s.replace(/\n *<a class="btn" href="python\/"[^\n]*/, '');
  s = s.replace(/\n *<a class="btn" href="apcyber\/"[^\n]*/, '');
  s = s.replace(/\n *\$\{Cloud&&Cloud\.user&&Cloud\.profile&&Cloud\.profile\.classCode\?'<a class="btn" href="#duel"[^\n]*/, '');
  s = s.replace(/\n *\$\{classTourney&&Cloud&&Cloud\.user\?`<a class="btn primary" href="#tourney"[^\n]*/, '');
  s = sub(s, "\n    REVIEWS.filter(r=>r.after===u.n).forEach(r=>reviewCards(r).forEach(c=>units.appendChild(c)));", '');
  s = sub(s, "guestU?'Sign in to unlock'", "guestU?'Free family account'");
  s = sub(s, "card.title='Sign in to unlock'", "card.title='Opens with a free family account'");
  s = subRe(s, /const foot=h\('div','foot', Cloud \? '<span>[^']*<\/span>' : '<span>Progress is saved in this browser\.<\/span>'\)/,
    "const foot=h('div','foot', '<span>Each child\\'s stars save to your family account. <a href=\"/academy/family/\">Parent page</a></span>')");
  // AI hint coach: the family puzzles have their own data file (assets/ai/roverfam.json)
  s = s.replace(/course:'rover'/g, "course:'roverfam'");
  // Certificates: the family copy (it reads this child's progress)
  s = sub(s, '`certificate.html?unit=', '`/academy/family/rover/certificate.html?unit=');
  s = sub(s, '"certificate.html?unit=', '"/academy/family/rover/certificate.html?unit=');
  // The page's own changes for families run last
  s = subRe(s, /\nroute\(\);\n<\/script>/, m => m + `\n<script src="/academy/family/rover/family-page.js?v=${V.page}"></script>`);
  return s;
}

function certificate(){
  let s = common(read('academy/certificate.html'));
  s = sub(s, `<title>${TITLE}</title>`, '<title>Rover Coding Family Edition Certificate · CyberTeaches</title>');
  s = sub(s, 'href="./"', 'href="/academy/family/rover/"', true);
  s = sub(s, 'CyberTeaches · Rover Coding</div>', 'CyberTeaches · Rover Coding Family Edition</div>');
  s = sub(s, '</b> of Rover Coding at the', '</b> of Rover Coding Family Edition at the');
  s = sub(s, "'https://cyberteaches.com/academy/certificate.html?unit='", "'https://cyberteaches.com/academy/family/rover/certificate.html?unit='");
  return s;
}

// The parent page (also the Family plan sales page): tools/family/hub.html with the site header and footer of academy/index.html
function hub(){
  const page = read('academy/index.html'), t = read('tools/family/hub.html');
  const block = (a, b) => { const i = page.indexOf(a), j = page.indexOf(b); if(i < 0 || j < 0) throw new Error('build-rover: block not found: ' + a); return page.slice(i, j + b.length) };
  let nav = block('<!--ct-nav-->', '<!--/ct-nav-->').replace(/<div class="ctn-ed ctn-ed-class">[\s\S]*?<\/a><\/div><\/div>/, '');
  const courseV = (/course\.js\?v=(\d+)/.exec(page) || [])[1];
  let s = t.replace('<!--NAV-HEAD-->', () => block('<!--ct-nav-head-->', '<!--/ct-nav-head-->') + '\n<link rel="stylesheet" href="/academy/family/family.css?v=' + V.css + '">')
    .replace('<!--NAV-->', () => nav).replace('<!--LEGAL-->', () => block('<!--ct-legal-->', '<!--/ct-legal-->'))
    .replace('__FAMV__', V.family).replace('__COURSEV__', courseV);
  if(/<!--(NAV|LEGAL)/.test(s)) throw new Error('build-rover: hub placeholders left');
  return s;
}

const out = {'academy/family/rover/index.html': game(), 'academy/family/rover/certificate.html': certificate(), 'academy/family/index.html': hub()};
let stale = false;
for(const [f, html] of Object.entries(out)){
  const p = path.join(ROOT, f);
  if(process.argv.includes('--check')){ if(!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== html){ console.error(f + ' is out of date: run node tools/family/build-rover.js'); stale = true } }
  else { fs.mkdirSync(path.dirname(p), {recursive:true}); fs.writeFileSync(p, html); console.log('wrote ' + f) }
}
if(stale) process.exit(1);
