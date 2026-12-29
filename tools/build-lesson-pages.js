// Builds one plain HTML page per lesson so search engines can index each topic on its own URL,
// plus a lessons index for each course and a fresh sitemap.xml.
// Each course also gets a vocabulary page (<course>/vocabulary/) with every key term, and there is a
// vocabulary hub at /vocabulary/. Landing pages for teachers, homeschool and students come from build-landing-pages.js.
// The interactive course (hash routes like #/topic/1.1) stays as is; these pages link back to it.
// Run after editing any content.js or questions.js:  node tools/build-lesson-pages.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://cyberteaches.com/';
const TODAY = new Date().toISOString().slice(0, 10);

const COURSES = [
  { dir: 'apcybersecurity', name: 'AP Cybersecurity', short: 'AP Cybersecurity', unit: 'Unit', units: 'Units',
    files: ['content.js', 'missions.js', 'questions.js', 'images.js'], practice: 'AP-style practice questions' },
  { dir: 'apcsp', name: 'AP Computer Science Principles', short: 'AP CSP', unit: 'Big Idea', units: 'Big Ideas',
    files: ['content.js', 'questions.js', 'labs.js', 'figures.js', 'images.js'], practice: 'AP-style practice questions' },
  { dir: 'apcsa', name: 'AP Computer Science A', short: 'AP CSA', unit: 'Unit', units: 'Units',
    files: ['content.js', 'questions.js', 'book-questions.js', 'labs.js', 'figures.js'], practice: 'AP-style practice questions' },
  { dir: 'securityplus', name: 'CompTIA Security+ SY0-801', short: 'Security+', unit: 'Domain', units: 'Domains',
    files: ['content.js', 'questions.js', 'figures.js', 'images.js'], practice: 'Exam-style practice questions' },
  { dir: 'app-builder', name: 'App Builder: Design and Build Your Own App', short: 'App Builder', unit: 'Module', units: 'Modules',
    files: ['content.js', 'figures.js'], practice: 'Quick check questions' },
];

// App Builder lessons have extra parts (more paragraphs, an example, starter code, steps). Other courses skip these.
const unitName = (course, u) => u.track ? u.title : `${course.unit} ${u.num}${course.unit === 'Domain' ? '.0' : ''}: ${u.title}`;
const unitMark = u => u.track ? '★' : u.num;
function extras(t) {
  return [
    ...(t.more || []).map(p => `<p style="max-width:68ch">${esc(p)}</p>`),
    t.example ? `<section style="margin-top:20px"><h2 style="font-size:22px;margin-bottom:8px">${esc(t.example.title)}</h2><pre class="stim">${esc(t.example.text)}</pre></section>` : '',
    ...(t.tries || []).map(x => `<section style="margin-top:20px"><h2 style="font-size:22px;margin-bottom:4px">Try it: ${esc(x.title)}</h2><p class="muted" style="margin:0 0 8px">${esc(x.intro)}</p><pre class="stim">${esc(x.code)}</pre>${x.challenge ? `<p><b>Challenge:</b> ${esc(x.challenge)}</p>` : ''}</section>`),
    t.steps ? `<section class="card" style="margin-top:20px"><h2 style="font-size:22px;margin-bottom:12px">Do this</h2><ol style="margin:0;padding-left:22px;display:grid;gap:6px">${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>` : '',
    t.together ? `<section class="card" style="margin-top:20px"><h2 style="font-size:22px;margin-bottom:4px">With your class: ${esc(t.together.title)}</h2><p class="muted" style="margin:0 0 12px">${t.together.time ? esc(t.together.time) + '. ' : ''}Working on your own? Do these steps with a friend or someone at home.</p><ol style="margin:0;padding-left:22px;display:grid;gap:6px">${t.together.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>` : '',
    t.cac ? `<p style="margin-top:20px"><b>For the Congressional App Challenge:</b> ${esc(t.cac)}</p>` : '',
  ].filter(Boolean).map(x => '\n        ' + x).join('');
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = t => (t.id.replace('.', '-') + '-' + t.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clip = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…';
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); return m ? m[1] : /^[\w-]{11}$/.test(String(u || '')) ? String(u) : ''; };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

// Load a course's data files the way the browser does: each one adds to window.
// Files that inject their own <style> are caught by a stub document, and that CSS is kept for the pages.
function load(course) {
  const window = { css: [] };
  const document = { createElement: () => ({}), head: { appendChild: el => window.css.push(el.textContent) } };
  for (const f of course.files) new Function('window', 'document', fs.readFileSync(path.join(ROOT, course.dir, f), 'utf8'))(window, document);
  return window;
}

// Reuse the course page's own stylesheet so lesson pages look like the course.
function styles(course, extra) {
  const html = fs.readFileSync(path.join(ROOT, course.dir, 'index.html'), 'utf8');
  return html.match(/<style>[\s\S]*?<\/style>/)[0].replace('</style>', `
.static-q{border-top:1px solid var(--line);padding-top:16px}
.static-q ol{margin:10px 0;padding-left:0;list-style:none;display:grid;gap:6px}
.static-q h3{font-family:var(--f-body);font-size:18px;font-weight:700;margin-bottom:10px;line-height:1.4}
.static-q li{white-space:pre-line;background:var(--panel-2);border:1px solid var(--line);border-radius:10px;padding:8px 12px}
.static-q details{margin-top:8px}
.static-q summary{cursor:pointer;font-weight:700;color:var(--accent)}
.lesson-list{display:grid;gap:4px;margin:8px 0 0;padding-left:0;list-style:none}
${extra.join('\n')}
</style>`);
}

function page({ course, css, title, desc, url, depth, body, data, lessonsHref }) {
  const up = '../'.repeat(depth), lessons = lessonsHref || '../'.repeat(depth - 1) || './';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="CyberTeaches">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}yt-banner.jpg">
<meta name="twitter:card" content="summary_large_image">
${data.map(ld).join('\n')}
<link rel="icon" type="image/png" href="${up}../favicon.png">
<link rel="stylesheet" href="/assets/fonts/atkinsonhyperlegible-bricolagegrotesque-jetbrainsmono-bc729d.css">
${styles(course, css)}
<script async src="/analytics.js?v=2"></script>
</head><body>
<div class="wrap">
  <header class="topbar">
    <a class="brand" href="${up}">
      <img class="logo" src="${up}../logo.png" alt="" width="36" height="36">
      ${esc(course.short)}
    </a>
    <span class="spacer"></span>
    <nav class="nav" aria-label="Main">
      <a href="${up}">Interactive course</a>
      <a href="${lessons}">All lessons</a>
      <a href="${up}vocabulary/">Vocabulary</a>
    </nav>
  </header>
  <main>
${body}
  </main>
</div>
</body></html>
`;
}

function breadcrumbs(items) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
}

const sitemap = ['', 'cte/', 'teachers/', 'homeschool/', 'learn-to-code/', 'learn-cybersecurity/', 'cte-curriculum/', 'computer-science-curriculum/', 'cybersecurity-curriculum/', 'middle-school-coding/', 'coding-for-kids/', 'courses/', 'reviews/', 'vocabulary/', 'about/', 'privacy/', 'privacy/districts/', 'terms/', 'accessibility/', 'app-builder/', 'ai-olympiad/', 'ai-explorers/', 'apcybersecurity/', 'apcybersecurity/exam/', 'apcybersecurity/exam/1/', 'apcybersecurity/exam/2/', 'apcybersecurity/cyber-range/', 'apcsp/', 'apcsp/exam/', 'apcsa/', 'apcsa/exam/', 'apcsa/exam/1/', 'apcsa/exam/2/', 'securityplus/', 'networking/', 'networking/course/', 'networking/exam-1/', 'networking/exam-2/', 'networking/lab-1/', 'networking/lab-2/', 'networking/lab-3/', 'networking/lab-4/', 'networking/syllabus/', 'networking/updates/', 'academy/', 'academy/python/', 'academy/apcyber/', 'academy/apcsp/', 'academy/apcsp/project/', 'academy/apcsp/practice/', 'academy/apcsa/', 'academy/apnetworking/', 'academy/aiolympiad/', 'academy/aiexplorers/', 'academy/digcit/', 'academy/aifound/', 'academy/resources/digcit/', 'academy/resources/aifound/', 'academy/resources/', 'academy/resources/python/', 'academy/resources/apcyber/', 'academy/resources/apcsp/', 'academy/resources/apcsa/', 'academy/resources/apnetworking/', 'apcybersecurity/resources/', 'academy/review/unit-1/', 'academy/review/unit-1/quiz.html', 'academy/review/lessons-7-10/', 'academy/review/lessons-7-10/quiz.html', 'academy/review/unit-2/', 'academy/review/unit-2/quiz.html', 'academy/review/unit-4/', 'academy/review/unit-4/quiz.html', 'academy/review/unit-5/', 'academy/review/unit-5/quiz.html', 'academy/review/unit-6/', 'academy/review/unit-6/quiz.html', 'academy/python/review/lesson-1/', 'academy/python/review/lesson-2/', 'academy/python/review/lesson-3/', 'academy/python/review/lesson-4/', 'academy/python/review/lesson-5/', 'academy/python/review/lesson-6/', 'academy/python/review/lesson-7/', 'academy/python/review/lesson-8/', 'academy/python/review/lesson-9/', 'academy/python/review/lesson-10/', 'congressional-award-tracker/', 'award-tracker/'];

const vocabHub = [], lessonIndex = {};
for (const course of COURSES) {
  const w = load(course);
  const units = w.AP_UNITS;
  const all = units.flatMap(u => u.topics.filter(t => !t.soon).map(t => Object.assign({ unit: u }, t)));
  const videos = (w.AP_VIDEOS && w.AP_VIDEOS.topics) || {};
  // Other CyberTeaches videos for the topic (AP_VIDEOS.more) as links under the main video.
  const moreVids = t => { const ids = ((w.AP_VIDEOS && w.AP_VIDEOS.more) || {})[t.id] || [];
    return ids.length ? `<p style="margin:8px 0 0;font-size:15px">More videos for this topic: ${ids.map((id, i) => `<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Video ${i + 2}</a>`).join(' · ')}</p>` : ''; };
  const skills = w.AP_SKILLS || {};
  const courseUrl = SITE + course.dir + '/';
  lessonIndex[course.dir] = all.map(t => ({ id: t.id, title: t.title, href: course.dir + '/lessons/' + slug(t) + '/' }));
  const indexUrl = courseUrl + 'lessons/';
  const outDir = path.join(ROOT, course.dir, 'lessons');
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  all.forEach((t, i) => {
    const u = t.unit, prev = all[i - 1], next = all[i + 1];
    const url = indexUrl + slug(t) + '/';
    const quiz = t.quiz || [];
    const vid = ytId(videos[t.id]);
    const unitLabel = unitName(course, u);
    const title = `${course.short} ${t.id} ${t.title}: Notes, Vocabulary and Practice | CyberTeaches`;
    const desc = clip(`${course.short} ${t.id} ${t.title}. ${t.summary}`, 158);
    const body = `
    <div class="crumbs"><a href="../../">${esc(course.name)}</a> / <a href="../">All lessons</a> / ${esc(unitLabel)}</div>
    <div class="lesson u-scope" style="--u:var(--u${u.num})">
      <article>
        <span class="u-band"><i>${unitMark(u)}</i>${esc(unitLabel)}</span><br><span class="label u" style="display:inline-block;margin-top:12px">${esc(course.short)} topic ${t.id}</span><br>
        <h1>${esc(t.title)}</h1>
        ${w.AP_IMAGE ? w.AP_IMAGE(t.id, t.title) : ''}
        <p class="summary">${esc(t.summary)}</p>
        ${w.AP_FIGURE ? w.AP_FIGURE(t.id) : ''}${extras(t)}
        ${vid ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}" title="CyberTeaches video: ${esc(t.title)}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : ''}${moreVids(t)}
        <section class="card" style="margin-top:20px">
          <h2 style="font-size:22px;margin-bottom:12px">${esc(t.title)} vocabulary</h2>
          <ul class="terms">${(t.terms || []).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('')}</ul>
        </section>
        ${quiz.length ? `<section class="card quiz">
          <div><h2 style="font-size:22px">${esc(course.practice)}</h2>
          <p class="muted" style="margin:4px 0 0">Try each one, then open the answer. To save your progress, <a href="../../#/topic/${t.id}">take this quiz in the interactive course</a>.</p></div>
          ${quiz.map((q, qi) => `<div class="static-q">
            ${q.s && skills[q.s] ? `<span class="skill">Skill: ${esc(skills[q.s])}</span>` : ''}${q.book ? `<span class="skill">From the book</span>` : ''}${q.pre ? `<p style="margin:0 0 6px">${esc(q.pre)}</p>` : ''}
            ${q.st ? `<pre class="stim">${esc(q.st)}</pre>` : ''}
            <h3>${qi + 1}. ${esc(q.q)}</h3>
            <ol>${q.a.map((a, k) => `<li><b>(${'ABCD'[k]})</b> ${esc(a)}</li>`).join('')}</ol>
            <details><summary>Show answer</summary><p><b>(${'ABCD'[q.c]}) ${esc(q.a[q.c])}</b>${q.why ? ` ${esc(q.why)}` : ''}</p></details>
          </div>`).join('')}
        </section>` : ''}
        <p style="margin-top:20px"><a class="btn primary" href="../../#/topic/${t.id}">Open ${t.id} in the interactive course</a></p>
        <nav class="pager">
          ${prev ? `<a class="btn" href="../${slug(prev)}/">← ${prev.id} ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="btn" href="../${slug(next)}/">${next.id} ${esc(next.title)} →</a>` : '<a class="btn" href="../">All lessons</a>'}
        </nav>
      </article>
      <aside class="side">
        <div class="card unitbox"><span class="label">${u.track ? 'Optional track' : `${esc(course.unit)} ${u.num}`}</span><h3 style="margin:6px 0 10px">${esc(u.title)}</h3>
          <ul class="lesson-list">${u.topics.map(x => `<li><a href="../${slug(x)}/" style="text-decoration:none;color:var(--ink);${x.id === t.id ? 'font-weight:700' : ''}">${x.id} ${esc(x.title)}</a></li>`).join('')}</ul>
        </div>
      </aside>
    </div>`;
    const data = [
      { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${course.short} ${t.id} ${t.title}`,
        description: t.summary, url, inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Lesson',
        teaches: t.title, keywords: (t.terms || []).map(x => x[0]).join(', '),
        isPartOf: { '@type': 'Course', name: course.name, url: courseUrl },
        provider: { '@type': 'Organization', name: 'CyberTeaches', url: SITE } },
      breadcrumbs([['CyberTeaches', SITE], [course.name, courseUrl], ['Lessons', indexUrl], [`${t.id} ${t.title}`, url]]),
    ];
    const dir = path.join(outDir, slug(t));
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), page({ course, css: w.css, title, desc, url, depth: 2, body, data }));
    sitemap.push(course.dir + '/lessons/' + slug(t) + '/');
  });

  const qCount = all.reduce((n, t) => n + (t.quiz || []).length, 0);
  const title = `${course.name} Lessons and Practice Questions | CyberTeaches`;
  const desc = `All ${all.length} free ${course.short} lessons with notes, vocabulary, and ${qCount} ${course.practice.toLowerCase()} with answers, organized by ${course.units.toLowerCase()}.`;
  const body = `
    <section style="margin:12px 0 24px">
      <span class="label">CyberTeaches · Free online course</span>
      <h1 style="margin-top:8px">${esc(course.name)} lessons</h1>
      <p class="muted" style="max-width:62ch">${esc(desc)} Want to track progress? Use the <a href="../">interactive course</a>.</p>
    </section>
    <div class="units">
      ${units.map(u => `<section class="card unit" style="--u:var(--u${u.num})">
        <div class="unit-num" style="background:var(--u)">${unitMark(u)}</div>
        <div>
          <h2>${u.track ? esc(u.title) : `${course.unit} ${u.num}: ${esc(u.title)}`}</h2>
          <p class="blurb">${esc(u.blurb)}</p>
          <ul class="lesson-list">${u.topics.map(t => `<li><a href="${slug(t)}/">${t.id} ${esc(t.title)}</a></li>`).join('')}</ul>
        </div>
      </section>`).join('\n      ')}
    </div>`;
  const data = [breadcrumbs([['CyberTeaches', SITE], [course.name, courseUrl], ['Lessons', indexUrl]])];
  fs.writeFileSync(path.join(outDir, 'index.html'), page({ course, css: w.css, title, desc, url: indexUrl, depth: 1, body, data }));
  sitemap.splice(sitemap.indexOf(course.dir + '/') + 1, 0, course.dir + '/lessons/');

  // Vocabulary page: every term from every lesson, grouped by unit, each linking to its lesson page.
  const termId = k => 'term-' + k.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const seen = new Set();
  const groups = units.map(u => ({ u, items: u.topics.filter(t => !t.soon).flatMap(t => (t.terms || []).map(([k, v]) => ({ k, v, t })))
    .filter(x => !seen.has(x.k.toLowerCase()) && seen.add(x.k.toLowerCase())) })).filter(g => g.items.length);
  const termCount = groups.reduce((n, g) => n + g.items.length, 0);
  const vocabUrl = courseUrl + 'vocabulary/';
  const letters = [...new Set(groups.flatMap(g => g.items.map(x => x.k[0].toUpperCase())))].sort();
  const vTitle = `${course.short} Vocabulary: ${termCount} Key Terms and Definitions | CyberTeaches`;
  const vDesc = clip(`Every ${course.short} vocabulary word with a plain-English definition, organized by ${course.units.toLowerCase()}: ${groups[0].items.slice(0, 6).map(x => x.k).join(', ')} and more. Free study list for students and teachers.`, 158);
  const az = groups.flatMap(g => g.items).slice().sort((a, b) => a.k.localeCompare(b.k));
  const vBody = `
    <div class="crumbs"><a href="../">${esc(course.name)}</a> / Vocabulary</div>
    <section style="margin:12px 0 24px">
      <span class="label">CyberTeaches · Free study list</span>
      <h1 style="margin-top:8px">${esc(course.name)} vocabulary</h1>
      <p class="muted" style="max-width:66ch">All ${termCount} key terms from the free ${esc(course.short)} course, each with a short definition and a link to the lesson that teaches it. Use it as a word wall, a flashcard list, or a quick review before a test.</p>
      <p class="muted" style="max-width:66ch">Jump to A to Z: ${letters.map(l => `<a href="#az-${l}">${l}</a>`).join(' ')}</p>
    </section>
    <div class="units">
      ${groups.map(({ u, items }) => `<section class="card unit" style="--u:var(--u${u.num})">
        <div class="unit-num" style="background:var(--u)">${unitMark(u)}</div>
        <div style="min-width:0">
          <h2>${esc(unitName(course, u))} vocabulary</h2>
          <ul class="terms" style="margin-top:12px">${items.map(x => `<li id="${termId(x.k)}"><b>${esc(x.k)}:</b> ${esc(x.v)} <a href="../lessons/${slug(x.t)}/" style="font-size:14px">${x.t.id} ${esc(x.t.title)} →</a></li>`).join('')}</ul>
        </div>
      </section>`).join('\n      ')}
    </div>
    <section class="card" style="margin-top:24px">
      <h2 style="font-size:22px;margin-bottom:12px">${esc(course.short)} terms A to Z</h2>
      ${letters.map(l => `<p id="az-${l}" style="margin:0 0 8px"><b>${l}</b> · ${az.filter(x => x.k[0].toUpperCase() === l).map(x => `<a href="#${termId(x.k)}">${esc(x.k)}</a>`).join(', ')}</p>`).join('\n      ')}
    </section>
    <p style="margin-top:20px"><a class="btn primary" href="../">Start the free ${esc(course.short)} course</a> <a class="btn" href="../../vocabulary/">Vocabulary for every course</a></p>`;
  const vData = [
    { '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: `${course.short} vocabulary`, url: vocabUrl, description: vDesc,
      inLanguage: 'en', isAccessibleForFree: true,
      hasDefinedTerm: groups.flatMap(g => g.items).map(x => ({ '@type': 'DefinedTerm', name: x.k, description: x.v, url: vocabUrl + '#' + termId(x.k) })) },
    breadcrumbs([['CyberTeaches', SITE], [course.name, courseUrl], ['Vocabulary', vocabUrl]]),
  ];
  fs.rmSync(path.join(ROOT, course.dir, 'vocabulary'), { recursive: true, force: true });
  fs.mkdirSync(path.join(ROOT, course.dir, 'vocabulary'));
  fs.writeFileSync(path.join(ROOT, course.dir, 'vocabulary', 'index.html'),
    page({ course, css: w.css, title: vTitle, desc: vDesc, url: vocabUrl, depth: 1, body: vBody, data: vData, lessonsHref: '../lessons/' }));
  sitemap.splice(sitemap.indexOf(course.dir + '/lessons/') + 1, 0, course.dir + '/vocabulary/');
  vocabHub.push({ course, termCount, url: course.dir + '/vocabulary/', sample: groups.flatMap(g => g.items).slice(0, 8).map(x => x.k) });
}

require('./build-landing-pages.js')({ ROOT, SITE, vocabHub, lessonIndex });

// Rover Coding and Python Quest curriculum pages (one page per lesson), listed right after each course home.
const coursePages = require('./build-course-pages.js')({ ROOT, SITE });
for (const [home, base] of [['academy/', 'academy/lessons/'], ['academy/python/', 'academy/python/lessons/']])
  sitemap.splice(sitemap.indexOf(home) + 1, 0, ...coursePages.filter(u => u.startsWith(base) && !(base === 'academy/lessons/' && u.startsWith('academy/python/'))));

// All courses on one page (/courses/), built from each course page's Course data.
require('./build-courses-page.js')({ ROOT, SITE });

// Shared site header + footer (and canonical / breadcrumb data) on every page, before the sitemap dates are read.
require('./site-footer.js')();

// lastmod = the day the page last really changed (its last git commit), so Google trusts the dates and
// re-crawls changed pages first. Pages changed by this run (not committed yet) get today.
const { execFileSync } = require('child_process');
function lastmod(p) {
  const rel = p === '' || p.endsWith('/') ? p + 'index.html' : p;
  try {
    if (execFileSync('git', ['status', '--porcelain', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim()) return TODAY;
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim() || TODAY;
  } catch (e) { return TODAY; }
}
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${lastmod(p)}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`Wrote ${sitemap.length} sitemap URLs.`);

