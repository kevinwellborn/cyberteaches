// Shared site header (logo = home, Courses / For teachers / For schools / About menus,
// Join a class for students, Teacher Dashboard), breadcrumbs and the full site footer, added to every page of the site.
//   node tools/site-nav.js          add or refresh the header + footer on every page
//   node tools/site-nav.js --check  list pages that are missing them (exit code 1 if any)
// Safe to run again and again: blocks sit between markers and are replaced each time:
//   <!--ct-nav-head--> in <head> (stylesheet + script), <!--ct-nav--> right after <body>, <!--ct-legal--> before </body>.
// Change the menu or footer here (MENU, FOOTER), bump V, then run this script. Styles: assets/site-nav.css,
// menu behaviour: assets/site-nav.js. tools/build-lesson-pages.js runs this at the end (through site-footer.js).
// Course pages keep their own course toolbar under this header (units, labs, exams...): don't add site-wide
// links like "All courses" to those toolbars, the header has them.
// Skipped: printables (slides, classwork, lesson plans, teacher guides, answer keys, booklets, certificates), redirect pages,
// the Award Tracker app itself and Firebase's sign-in helper pages.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const V = 11; // bump when assets/site-nav.css or assets/site-nav.js change
const SKIP_NAMES = /^(slides|classwork|lesson-plan|teacher-guide(-\d+)?|certificate|booklet|exam-\d-booklet|.*-key)\.html$/;
const SKIP_DIRS = ['.git', 'node_modules', '__', 'functions', 'tools', 'docs'];
// Family Edition pages get their header from academy/index.html when tools/family/build-rover.js builds them.
const SKIP_FILES = ['award-tracker/index.html', 'academy/family/index.html', 'academy/family/rover/index.html'];

const L = (href, name, note) => ({ href, name, note });
const MENU = [
  // Courses: one column per CTE pathway (same order as the course map on the home page), each course listed once.
  // A course with both kinds links to its Classroom Edition; that page's edition bar links to the self-study twin.
  { id: 'courses', name: 'Courses', wide: true, groups: [
    { name: 'Software and Systems', kind: 'sw', note: 'Pathway 1', links: [
      L('/academy/', 'Rover Coding', 'Classroom · block coding'),
      L('/academy/python/', 'Python Quest', 'Classroom · real Python'),
      L('/app-builder/', 'App Builder', 'Classroom · build an app'),
      L('/academy/apcsp/', 'AP CSP', 'Classroom · Self-study'),
      L('/academy/apcsa/', 'AP CSA (Java)', 'Classroom · Self-study'),
    ] },
    { name: 'Cybersecurity', kind: 'cy', note: 'Pathway 2', links: [
      L('/academy/digcit/', 'Digital Citizenship', 'Classroom · middle school'),
      L('/academy/apnetworking/', 'AP Networking', 'Classroom · Self-study'),
      L('/academy/apcyber/', 'AP Cybersecurity', 'Classroom · Self-study'),
      L('/securityplus/', 'CompTIA Security+', 'Self-study · certification'),
    ] },
    { name: 'Artificial Intelligence', kind: 'ai', note: 'Pathway 3', links: [
      L('/academy/aifound/', 'AI Foundations', 'Classroom · no coding'),
      L('/academy/aiexplorers/', 'AI Explorers', 'Classroom · Self-study'),
      L('/academy/aiolympiad/', 'AI Olympiad prep', 'Classroom · Self-study'),
      L('/#courses', 'All courses on one map', 'Every pathway, step by step'),
      L('/courses/', 'Every course on one list', 'All free courses, grouped by subject'),
    ] },
    { name: 'Practice', note: 'Use with any course', links: [
      L('/apcybersecurity/exam/', 'AP Cybersecurity practice exams'),
      L('/apcsp/exam/', 'AP CSP practice exam'),
      L('/apcsa/exam/', 'AP CSA practice exams'),
      L('/apcybersecurity/cyber-range/', 'Cyber range practice'),
      L('/academy/quiz/', 'Join Quiz Battle', 'Class game code'),
      L('/#compare', 'Classroom or self-study?', 'Which one is for me'),
    ] },
  ] },
  { id: 'teachers', name: 'For teachers', groups: [
    { name: 'Teach', links: [
      L('/academy/teacher.html', 'Teacher Dashboard', 'Classes, progress, lesson locks'),
      L('/academy/quiz/host.html', 'Host a Quiz Battle'),
      L('/teachers/', 'Guide for teachers'),
    ] },
    { name: 'Plan', links: [
      L('/academy/resources/', 'Teacher resources', 'Slides, classwork, lesson plans'),
      L('/academy/lessons/', 'Rover Coding curriculum', 'All 28 block coding lessons'),
      L('/academy/python/lessons/', 'Python Quest curriculum', 'All 21 Python lessons'),
      L('/vocabulary/', 'Vocabulary lists'),
    ] },
    { name: 'More', links: [
      L('/cte-curriculum/', 'CTE pathway curriculum', 'ICT, IT and CS course sequences'),
      L('/homeschool/', 'Homeschool'),
    ] },
  ] },
  // Kevin 2026-12-28: a tab for parents and homeschools that points them to the courses meant for them.
  // Family Edition is listed as coming soon until Stripe checkout is live (then link /academy/family/).
  { id: 'parents', name: 'Parents<span class="ctn-long"> &amp; homeschool</span>', wide: true, groups: [
    { name: 'Start here', links: [
      L('/homeschool/', 'Homeschool guide', 'Which course fits my child'),
      L('/homeschool/#path', 'Suggested course path', 'Middle school to AP, step by step'),
      L('/coding-for-kids/', 'Coding for kids and teens'),
    ] },
    { name: 'Free self-study courses', links: [
      L('/academy/', 'Rover Coding', 'Lessons 1-6 free · block coding'),
      L('/academy/python/', 'Python Quest', 'Unit 1 free · real Python'),
      L('/ai-explorers/', 'AI Explorers', 'Middle school AI'),
      L('/apcsp/', 'AP CSP (self-study)'),
      L('/apcsa/', 'AP CSA (Java)'),
      L('/networking/', 'AP Networking (self-study)'),
      L('/apcybersecurity/', 'AP Cybersecurity (self-study)'),
      L('/ai-olympiad/', 'AI Olympiad prep (self-study)', 'High school · Unit 1 free, Units 2-11 with a free family account'),
      L('/securityplus/', 'CompTIA Security+', 'For older students'),
    ] },
    { name: 'Family Edition', links: [
      L('/academy/family/', 'Family Dashboard', 'Free · child logins, assign courses, see progress'),
      L('/homeschool/#family', 'Rover Coding Family Edition', 'Coming soon · new puzzles + parent page'),
    ] },
  ] },
  { id: 'districts', name: 'For schools', href: '/cte/' },
  { id: 'about', name: 'About', links: [
    L('/about/', 'About CyberTeaches'),
    L('/about/#contact', 'Contact'),
    L('https://www.youtube.com/@cyberteaches', 'YouTube lessons'),
    L('/congressional-award-tracker/', 'Congressional Award Tracker', 'Free app for students'),
  ] },
];

// "Who is this course for" bar under the breadcrumbs on every course home page, so visitors never mix up a
// Classroom course (teacher + class: class sign-in, Teacher Dashboard, lesson locks, teacher kit) with a
// self-study course (learn on your own). twin = the same subject in the other kind.
const COMPARE = '/#compare';
const EDITIONS = {
  'academy/apcyber/index.html': { kind: 'class', what: 'AP Cybersecurity Classroom Edition', who: 'for teachers and their students: class sign-in, Teacher Dashboard, lesson locks and a teacher kit.', twin: ['/apcybersecurity/', 'Studying on your own? Free self-study course'] },
  'apcybersecurity/index.html': { kind: 'self', what: 'AP Cybersecurity self-study course', who: 'learn on your own at your pace with videos and labs.', twin: ['/academy/apcyber/', 'Teaching a class? Classroom Edition'] },
  'academy/apcsp/index.html': { kind: 'class', what: 'AP CSP Classroom Edition', who: 'for teachers and their students: class sign-in, Teacher Dashboard, lesson locks and a teacher kit.', twin: ['/apcsp/', 'Studying on your own? Free self-study course'] },
  'academy/apcsa/index.html': { kind: 'class', what: 'AP CSA Classroom Edition', who: 'for teachers and their students: class sign-in, Teacher Dashboard, lesson locks and a teacher kit.', twin: ['/apcsa/', 'Studying on your own? Free self-study course'] },
  'apcsp/index.html': { kind: 'self', what: 'AP CSP self-study course', who: 'learn on your own at your pace with topic videos and quick checks.', twin: ['/academy/apcsp/', 'Teaching a class? Classroom Edition'] },
  'academy/aiolympiad/index.html': { kind: 'class', what: 'AI Olympiad Classroom Edition', who: 'for teachers and their students: class sign-in, Teacher Dashboard, lesson locks and real Python challenges.', twin: ['/ai-olympiad/', 'Studying on your own? Free self-study version'] },
  'academy/aiexplorers/index.html': { kind: 'class', what: 'AI Explorers Classroom Edition', who: 'middle school AI for teachers and their students: class sign-in, Teacher Dashboard and lesson locks.', twin: ['/ai-explorers/', 'Studying on your own? Free self-study version'] },
  'ai-explorers/index.html': { kind: 'self', what: 'AI Explorers self-study course', who: 'middle school AI you learn on your own, at your pace.', twin: ['/academy/aiexplorers/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/index.html': { kind: 'self', what: 'AI Olympiad self-study course', who: 'learn on your own at your pace, with Python you run in the browser.', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-2/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 2', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-3/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 3', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-4/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 4', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-5/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 5', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-6/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 6', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-7/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 7', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-8/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 8', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-9/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 9', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-10/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 10', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'ai-olympiad/unit-11/index.html': { kind: 'self', what: 'AI Olympiad self-study course, Unit 11', who: 'Unit 1 is free; Units 2 to 11 open with a free family account (or in a teacher\'s class).', twin: ['/academy/aiolympiad/', 'Teaching a class? Classroom Edition'] },
  'academy/index.html': { kind: 'class', what: 'Rover Coding', who: 'a classroom course that works with the Teacher Dashboard. Students can also play on their own.' },
  'academy/python/index.html': { kind: 'class', what: 'Python Quest', who: 'a classroom course that works with the Teacher Dashboard. Students can also play on their own.' },
  'app-builder/index.html': { kind: 'class', what: 'App Builder', who: 'a classroom course with a class gradebook. Anyone can also build on their own.' },
  'apcsa/index.html': { kind: 'self', what: 'AP CSA self-study course', who: 'learn Java on your own at your pace.', twin: ['/academy/apcsa/', 'Teaching a class? Classroom Edition'] },
  'networking/course/index.html': { kind: 'self', what: 'AP Networking self-study course', who: 'learn on your own at your pace with a video, key ideas and practice for every topic.', twin: ['/academy/apnetworking/', 'Teaching a class? Classroom Edition'] },
  'networking/index.html': { kind: 'self', what: 'AP Networking self-study course', who: 'learn on your own at your pace.', twin: ['/academy/apnetworking/', 'Teaching a class? Classroom Edition'] },
  'academy/aifound/index.html': { kind: 'class', what: 'AI Foundations Classroom Edition', who: 'no-coding AI literacy for grades 6-12: how AI works, using it well and using it safely, for teachers and their students: class sign-in, Teacher Dashboard and a teacher kit.' },
  'academy/digcit/index.html': { kind: 'class', what: 'Digital Citizenship Classroom Edition', who: 'middle school online safety, privacy, kindness and media literacy for teachers and their students: class sign-in, Teacher Dashboard and a teacher kit.' },
  'academy/apnetworking/index.html': { kind: 'class', what: 'AP Networking Classroom Edition', who: 'for teachers and their students: class sign-in, Teacher Dashboard, lesson locks and a teacher kit.', twin: ['/networking/', 'Studying on your own? Free self-study course'] },
  'securityplus/index.html': { kind: 'self', what: 'Security+ self-study course', who: 'prepare for the exam on your own at your pace.' },
};
function editionBar(rel) {
  const e = EDITIONS[rel];
  if (!e) return '';
  const label = e.kind === 'class' ? 'Classroom course' : 'Self-study course';
  const twin = e.twin ? `<a class="ctn-ed-twin" href="${e.twin[0]}">${esc(e.twin[1])} →</a>` : '';
  return `<div class="ctn-ed ctn-ed-${e.kind}"><div class="ctn-ed-in"><span class="ctn-ed-badge">${label}</span>`
    + `<span class="ctn-ed-txt"><b>${esc(e.what)}</b>: ${esc(e.who)}</span>${twin}<a class="ctn-ed-cmp" href="${COMPARE}">Which one is for me?</a></div></div>`;
}

// Which top menu is highlighted for a page.
function section(rel) {
  if (/^(academy\/resources\/|academy\/teacher\.html|app-builder\/teacher\.html|apcybersecurity\/resources\/|networking\/teachers\/|teachers\/|vocabulary\/|learn-|cte-curriculum\/|computer-science-curriculum\/|cybersecurity-curriculum\/|middle-school-coding\/)/.test(rel)) return 'teachers';
  if (/^(homeschool\/|coding-for-kids\/)/.test(rel)) return 'parents';
  if (/^(academy|apcsp|apcsa|apcybersecurity|ap-cyber|securityplus|networking|apnetworking|app-builder|python)\//.test(rel)) return 'courses';
  if (/^cte\//.test(rel)) return 'districts';
  if (/^(about|privacy|terms|accessibility)\//.test(rel)) return 'about';
  return '';
}

// Breadcrumb names for folders (anything else uses the folder page's own <title>).
const NAMES = {
  'academy/': 'Rover Coding', 'academy/python/': 'Python Quest', 'academy/apcyber/': 'AP Cybersecurity Classroom Edition', 'academy/apcsp/': 'AP CSP Classroom Edition', 'academy/apcsa/': 'AP CSA Classroom Edition', 'academy/aiolympiad/': 'AI Olympiad Classroom Edition', 'academy/digcit/': 'Digital Citizenship Classroom Edition', 'academy/aifound/': 'AI Foundations Classroom Edition', 'academy/aiexplorers/': 'AI Explorers Classroom Edition', 'ai-explorers/': 'AI Explorers', 'academy/apnetworking/': 'AP Networking Classroom Edition',
  'academy/resources/': 'Teacher resources', 'academy/resources/python/': 'Python Quest', 'academy/resources/apcyber/': 'AP Cybersecurity Classroom', 'academy/resources/apcsp/': 'AP CSP Classroom', 'academy/resources/apcsa/': 'AP CSA Classroom', 'academy/resources/digcit/': 'Digital Citizenship Classroom', 'academy/resources/aifound/': 'AI Foundations Classroom', 'academy/resources/apnetworking/': 'AP Networking Classroom',
  'cte-curriculum/': 'CTE pathway curriculum', 'computer-science-curriculum/': 'Computer science curriculum', 'cybersecurity-curriculum/': 'Cybersecurity curriculum', 'middle-school-coding/': 'Middle school coding', 'coding-for-kids/': 'Coding for kids and teens', 'courses/': 'All courses',
  'academy/quiz/': 'Quiz Battle', 'academy/teacher.html': 'Teacher Dashboard', 'academy/quiz/host.html': 'Host',
  'apcybersecurity/': 'AP Cybersecurity (self-study)', 'apcsp/': 'AP CSP (self-study)', 'apcsa/': 'AP CSA (Java)', 'securityplus/': 'Security+',
  'networking/': 'AP Networking', 'networking/course/': 'Self-study lessons', 'networking/course/placement/': 'Placement quiz', 'app-builder/': 'App Builder', 'app-builder/teacher.html': 'Teacher guide',
  'lessons/': 'Lessons', 'exam/': 'Practice exams', 'vocabulary/': 'Vocabulary', 'resources/': 'For teachers', 'cyber-range/': 'Cyber range',
  'cte/': 'For schools', 'teachers/': 'For teachers', 'about/': 'About', 'privacy/': 'Privacy', 'terms/': 'Terms',
  'accessibility/': 'Accessibility', 'homeschool/': 'Homeschool', 'award-tracker/': 'Award Tracker',
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = s => String(s).replace(/&amp;/g, '&').replace(/&middot;/g, '·').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function titleOf(file) {
  try {
    const src = fs.readFileSync(file, 'utf8');
    const h1 = src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const h1t = h1 ? unesc(h1[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim() : '';
    if (h1t && h1t.length <= 60 && !/[${}]/.test(h1t)) return h1t;
    const m = src.match(/<title>([\s\S]*?)<\/title>/i);
    if (!m) return '';
    let t = unesc(m[1]).replace(/\s+/g, ' ').trim();
    t = t.split(/ [|–—] | - | · /)[0].trim();
    return t.length > 70 ? t.slice(0, 67).trim() + '…' : t;
  } catch (e) { return ''; }
}

function crumbs(rel) {
  if (rel === 'index.html') return [];
  const parts = rel.split('/');
  const file = parts.pop();
  const out = [['/', 'Home']];
  let acc = '';
  for (const seg of parts) {
    acc += seg + '/';
    const idx = path.join(ROOT, acc, 'index.html');
    const name = NAMES[acc] || NAMES[seg + '/'] || (fs.existsSync(idx) ? titleOf(idx) : '');
    // /academy/ is the Rover Coding course: only Rover pages (reviews) get it as a parent.
    if (acc === 'academy/' && !/^academy\/(review|lessons)\//.test(rel)) continue;
    if (name && fs.existsSync(idx)) out.push(['/' + acc, name]);
  }
  if (file !== 'index.html') out.push(['/' + rel, NAMES[rel] || titleOf(path.join(ROOT, rel)) || file]);
  if (out.length < 2) return [];
  return out;
}

function linkHtml(l, here) {
  const ext = /^https?:/.test(l.href);
  const cur = !ext && (l.href === here || (l.href.endsWith('/') && l.href + 'index.html' === here));
  return `<a href="${l.href}"${ext ? ' target="_blank" rel="noopener"' : ''}${cur ? ' aria-current="page"' : ''}>${esc(l.name)}${l.note ? `<small>${esc(l.note)}</small>` : ''}</a>`;
}

// Makes the header full width even when the page's <body> has side padding (runs before first paint).
const FIT = '<script>(function(n){var b=document.body;if(!n||n.parentNode!==b)return;var s=getComputedStyle(b),r=b.getBoundingClientRect(),w=document.documentElement.clientWidth;'
  + 'n.style.marginLeft=-(r.left+parseFloat(s.borderLeftWidth)+parseFloat(s.paddingLeft))+"px";n.style.marginRight=-(w-r.right+parseFloat(s.borderRightWidth)+parseFloat(s.paddingRight))+"px";'
  + 'n.style.marginTop=-parseFloat(s.paddingTop)+"px";n.style.marginBottom=s.paddingTop})(document.currentScript.previousElementSibling)</script>';

function header(rel, hasMain, hasSkip) {
  const here = '/' + rel;
  const sec = section(rel);
  const items = MENU.map(m => {
    const on = m.id === sec ? ' ctn-on' : '';
    if (m.href) return `<a class="${on.trim()}" href="${m.href}"${here === m.href + 'index.html' ? ' aria-current="page"' : ''}>${m.name}</a>`;
    const body = m.groups
      ? m.groups.map(g => `<div class="ctn-group${g.kind ? ' ctn-' + g.kind : ''}"><h3>${esc(g.name)}${g.note ? `<small>${esc(g.note)}</small>` : ''}</h3>${g.links.map(l => linkHtml(l, here)).join('')}</div>`).join('')
      : m.links.map(l => linkHtml(l, here)).join('');
    return `<details class="ctn-dd ctn-dd-${m.id}${on}"><summary>${m.name}</summary><div class="ctn-panel${m.wide ? ' ctn-wide ctn-c' + m.groups.length : ''}">${body}</div></details>`;
  }).join('');
  const cr = crumbs(rel);
  const crumbHtml = cr.length ? `<nav class="ctn-crumbs" aria-label="Breadcrumb"><ol>${cr.map(([h, n], i) => i === cr.length - 1
    ? `<li><span aria-current="page">${esc(n)}</span></li>` : `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ol></nav>` : '';
  return `<!--ct-nav--><div class="ctn" role="banner">${hasMain && !hasSkip ? '<a class="ctn-skip" href="#main">Skip to main content</a>' : ''}<div class="ctn-bar">`
    + `<a class="ctn-brand" href="/" aria-label="CyberTeaches home"><img src="/logo.png" alt="" width="32" height="32">CyberTeaches</a>`
    + `<button class="ctn-burger" type="button" aria-expanded="false" aria-controls="ctn-menu"><i aria-hidden="true"></i>Menu</button>`
    + `<nav class="ctn-menu" id="ctn-menu" aria-label="Site"><a class="ctn-home" href="/">Home</a>${items}`
    + `<a class="ctn-cta" href="/academy/teacher.html">Teacher Dashboard</a></nav>`
    + `<a class="ctn-cta ctn-join" href="/academy/?join=1" title="Students: sign in and type the class code from your teacher">Join a class</a>`
    + `<a class="ctn-cta" href="/academy/teacher.html">Teacher Dashboard</a></div>${crumbHtml}${editionBar(rel)}</div>${FIT}<!--/ct-nav-->`;
}

const FOOTER = [
  ['Classroom courses', [['/academy/apcyber/', 'AP Cybersecurity Classroom Edition'], ['/academy/apcsp/', 'AP CSP Classroom Edition'], ['/academy/apcsa/', 'AP CSA Classroom Edition'], ['/academy/aiolympiad/', 'AI Olympiad Classroom Edition'], ['/academy/digcit/', 'Digital Citizenship Classroom Edition'], ['/academy/aifound/', 'AI Foundations Classroom Edition'], ['/academy/aiexplorers/', 'AI Explorers Classroom Edition'], ['/academy/apnetworking/', 'AP Networking Classroom Edition'], ['/academy/', 'Rover Coding'], ['/academy/python/', 'Python Quest'], ['/app-builder/', 'App Builder'], ['/#compare', 'Classroom or self-study?']]],
  ['Self-study courses', [['/apcybersecurity/', 'AP Cybersecurity (self-study)'], ['/apcsp/', 'AP CSP (self-study)'], ['/apcsa/', 'AP CSA (Java)'], ['/networking/', 'AP Networking (self-study)'], ['/ai-olympiad/', 'AI Olympiad prep (self-study)'], ['/securityplus/', 'Security+']]],
  ['Practice', [['/apcybersecurity/exam/', 'AP Cybersecurity exams'], ['/apcsp/exam/', 'AP CSP exam'], ['/apcsa/exam/', 'AP CSA exams'], ['/academy/quiz/', 'Join Quiz Battle'], ['/vocabulary/', 'Vocabulary lists'], ['/learn-cybersecurity/', 'Learn cybersecurity'], ['/learn-to-code/', 'Learn to code']]],
  ['Teachers', [['/academy/teacher.html', 'Teacher Dashboard'], ['/academy/resources/', 'Teacher resources'], ['/teachers/', 'Guide for teachers'], ['/cte/', 'CTE programs and districts'], ['/homeschool/', 'Homeschool']]],
  ['Curriculum', [['/academy/lessons/', 'Block coding curriculum'], ['/academy/python/lessons/', 'Python curriculum'], ['/computer-science-curriculum/', 'Computer science curriculum'], ['/cybersecurity-curriculum/', 'Cybersecurity curriculum'], ['/cte-curriculum/', 'CTE pathway curriculum'], ['/middle-school-coding/', 'Middle school coding'], ['/coding-for-kids/', 'Coding for kids and teens']]],
  ['More', [['/about/', 'About'], ['/about/#contact', 'Contact'], ['/privacy/', 'Student privacy'], ['https://www.youtube.com/@cyberteaches', 'YouTube'], ['/congressional-award-tracker/', 'Congressional Award Tracker']]],
];
function footer() {
  const a = ([h, t]) => `<a href="${h}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
  return `<!--ct-legal--><footer class="ctf" aria-label="Site information"><div class="ctf-in"><div class="ctf-cols">`
    + `<div><a class="ctf-brand" href="/"><img src="/logo.png" alt="" width="30" height="30">CyberTeaches</a><p>Free computer science and cybersecurity courses for grades 6 to 12 from teacher Kevin Wellborn. Questions? <a href="/about/?topic=general#contact">Contact CyberTeaches</a>.</p></div>`
    + FOOTER.map(([h, links]) => `<div><h2>${h}</h2><ul>${links.map(l => `<li>${a(l)}</li>`).join('')}</ul></div>`).join('')
    + `</div><div class="ctf-legal"><span>© CyberTeaches · <span class="ct-legal-links">${[['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/accessibility/', 'Accessibility']].map(a).join('')}</span></span>`
    + `<span>AP® is a trademark of the College Board, which does not endorse this site. CompTIA and Security+ are trademarks of CompTIA.</span></div></div></footer><!--/ct-legal-->`;
}

function pages(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { if (!SKIP_DIRS.includes(f)) pages(p, out); }
    else if (f.endsWith('.html') && !SKIP_NAMES.test(f)) out.push(p);
  }
  return out;
}

const RE_HEAD = /<!--ct-nav-head-->[\s\S]*?<!--\/ct-nav-head-->\n?/;
const RE_NAV = /<!--ct-nav-->[\s\S]*?<!--\/ct-nav-->\n?/;
const RE_FOOT = /<!--ct-legal-->[\s\S]*?<!--\/ct-legal-->\n?/;

// Google search extras for pages that don't have their own: a canonical link (the clean https URL, so
// "index.html", "http://" and "www." copies count as one page) and BreadcrumbList structured data that
// matches the visible breadcrumbs. Pages that already set these (generated lesson pages etc.) keep theirs.
const SITE = 'https://cyberteaches.com';
function seoHead(h, rel) {
  let out = '';
  if (!/<link[^>]+rel=["']canonical["']/i.test(h)) out += `<link rel="canonical" href="${SITE}/${rel.replace(/(^|\/)index\.html$/, '$1')}">`;
  const cr = crumbs(rel);
  if (cr.length && !/BreadcrumbList/.test(h)) {
    const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: cr.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + href })) };
    out += `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
  }
  return out;
}

function apply(h, rel) {
  h = h.replace(RE_HEAD, '').replace(RE_NAV, '').replace(RE_FOOT, '');
  const fonts = /Plus\+Jakarta\+Sans|plusjakartasans/.test(h) ? '' : '<link rel="stylesheet" href="/assets/fonts/inter-plusjakartasans-52323b.css">';
  const head = `<!--ct-nav-head--><link rel="stylesheet" href="/assets/site-nav.css?v=${V}">${fonts}<script defer src="/assets/site-nav.js?v=${V}"></script>${seoHead(h, rel)}<!--/ct-nav-head-->\n`;
  h = h.replace(/<\/head>/i, head + '</head>');
  const hasMain = /id=["']main["']/.test(h);
  const skip = h.match(/(<body[^>]*>\s*)(<a class="skip"[^>]*>[\s\S]*?<\/a>\s*)?/i);
  const nav = header(rel, hasMain, !!skip[2]) + '\n';
  h = h.replace(skip[0], skip[1] + (skip[2] || '') + nav);
  h = h.replace(/<\/body>(?![\s\S]*<\/body>)/i, footer() + '\n</body>');
  return h;
}

function run(check) {
  let changed = 0; const missing = [];
  for (const p of pages(ROOT)) {
    const rel = path.relative(ROOT, p).split(path.sep).join('/');
    if (SKIP_FILES.includes(rel)) continue;
    const h = fs.readFileSync(p, 'utf8');
    if (/http-equiv=["']refresh/i.test(h) || !/<\/body>/i.test(h) || !/<body/i.test(h) || !/<\/head>/i.test(h)) continue;
    if (check) { if (!RE_NAV.test(h) || !RE_FOOT.test(h) || !RE_HEAD.test(h)) missing.push(rel); continue; }
    const next = apply(h, rel);
    if (next !== h) { fs.writeFileSync(p, next); changed++; }
  }
  if (check) { missing.forEach(m => console.log('missing site header/footer:', m)); console.log(`${missing.length} pages missing the site header/footer.`); return missing.length; }
  console.log(`Site header and footer updated on ${changed} pages.`);
  return 0;
}

module.exports = run;
if (require.main === module) process.exit(run(process.argv.includes('--check')) ? 1 : 0);
