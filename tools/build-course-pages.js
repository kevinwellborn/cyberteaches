// Builds crawlable curriculum pages for the two game courses, so teachers, parents and students can find
// each lesson on Google ("free block coding lesson on loops", "python for loop lesson for middle school"):
//   /academy/lessons/                       Rover Coding curriculum (every unit and lesson)
//   /academy/lessons/lesson-N-<slug>/       one page per Rover lesson: what students learn, new blocks, vocabulary, standards
//   /academy/python/lessons/                Python Quest curriculum
//   /academy/python/lessons/lesson-N-<slug>/ one page per Python Quest lesson
// Content comes from the same files as the game and the teacher resources (academy/course.js, academy/python/levels.js,
// tools/teacher-resources/lessons*.js, python-lessons.js), so the pages stay in step. No puzzle answers are shown.
// Called by tools/build-lesson-pages.js, which adds the returned URLs to sitemap.xml.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const slugify = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clip = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '') + '…';
// Keep simple inline formatting from our own lesson data, drop anything else.
const inline = s => String(s).replace(/<(?!\/?(b|i|code)>)[^>]+>/g, '');

const BLOCK_NAMES = {
  collect: 'collect crystal', repeat: 'repeat _ times', until: 'repeat until at flag', fire: 'fire cannon', iftank: 'if tank ahead',
  untilclear: 'repeat until no tanks left', ifelse: 'if … else', set: 'set steps to', change: 'change steps by', repeatvar: 'repeat steps times',
  func: 'define my function', call: 'call my function', blast: 'blast wall ahead', iflogic: 'if … and / or … else', while: 'repeat while',
  funcn: 'define my function (n)', calln: 'call my function with _', repeatn: 'repeat n times', listadd: 'add _ to list',
  foreach: 'for each item in list', repeatitem: 'repeat item times',
};

function load(file, tail) {
  const ctx = { console, localStorage: { getItem() { return null }, setItem() {} }, navigator: {} };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8') + (tail || ''), ctx);
  return ctx;
}

module.exports = function build({ ROOT, SITE }) {
  const urls = [];
  const rover = load(path.join(ROOT, 'academy/course.js'), ';this.__X={UNITS,CERT_UNITS}').__X;
  const pq = load(path.join(ROOT, 'academy/python/levels.js'));
  const TR = path.join(ROOT, 'tools/teacher-resources');
  const roverPlans = [...require(path.join(TR, 'lessons.js')), ...require(path.join(TR, 'lessons-more.js'))];
  const pyPlans = require(path.join(TR, 'python-lessons.js'));

  function page({ url, title, desc, crumbs, data, body, image }) {
    const full = SITE + url;
    const all = [...data, { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) }];
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${full}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CyberTeaches">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${full}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
${all.map(ld).join('\n')}
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/landing.css?v=3">
<style>
.lp table{border-collapse:collapse;width:100%;background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:15.5px}
.lp th,.lp td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}
.lp th{background:var(--panel-2);font-family:var(--f-h)}
.lp .free{display:inline-block;background:#E7F6EE;color:#17663F;border:1px solid #A9DDBF;border-radius:99px;padding:3px 10px;font-size:13px;font-weight:700}
.lp .lessons{list-style:none;padding:0;margin:0;display:grid;gap:10px}
.lp .lessons li{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.lp .lessons a{font-weight:700;font-family:var(--f-h)}
.lp .lessons p{margin:4px 0 0;color:var(--muted);font-size:15px}
.lp .pager{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:28px}
.lp code{background:var(--panel-2);padding:1px 6px;border-radius:6px}
</style>
<script async src="/analytics.js?v=1"></script>
</head><body>
<a class="skip" href="#main">Skip to main content</a>
<main id="main" class="lp">
${body}
</main>
</body></html>
`;
    fs.mkdirSync(path.join(ROOT, url), { recursive: true });
    fs.writeFileSync(path.join(ROOT, url, 'index.html'), html);
    urls.push(url);
  }

  const hero = (eyebrow, h1, lead, ctas) => `<section class="hero solo"><div class="wrap"><div>
  <span class="eyebrow">${eyebrow}</span>
  <h1>${h1}</h1>
  <p>${lead}</p>
  <div class="ctas">${ctas}</div>
</div></div></section>`;
  const block = (inner, alt) => `<section class="block${alt ? ' alt' : ''}"><div class="wrap">${inner}</div></section>`;
  const vocabTable = vocab => `<table><thead><tr><th>Word</th><th>What it means</th><th>Spanish</th></tr></thead><tbody>
${vocab.map(([w, m, es]) => `<tr><td><b>${esc(strip(w))}</b></td><td>${esc(strip(m))}</td><td lang="es">${esc(strip(es || ''))}</td></tr>`).join('\n')}
</tbody></table>`;
  const faqBlock = faq => block(`<div class="head"><span class="eyebrow">Questions</span><h2>Frequently asked questions</h2></div>
  ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n  ')}`, true).replace('class="block alt"', 'class="block alt faq"');
  const faqData = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  const provider = { '@type': 'EducationalOrganization', name: 'CyberTeaches', url: SITE };
  const levels = 'Easy, Medium and Hard levels for different grades, ages or experience';

  // ================= Rover Coding =================
  const RBASE = 'academy/lessons/';
  const rLessons = rover.UNITS.map(l => {
    const unit = rover.CERT_UNITS.find(u => l.n >= u.from && l.n <= u.to);
    const plan = roverPlans.find(p => p.n === l.n) || {};
    return { ...l, unit, plan: plan.plan || {}, vocab: plan.vocab || [], free: l.n <= 6,
      url: `${RBASE}lesson-${l.n}-${slugify(strip(l.title))}/` };
  });
  const rFree = '<span class="free">Free, no account needed</span>';
  rLessons.forEach((l, i) => {
    const t = strip(l.title), prev = rLessons[i - 1], next = rLessons[i + 1];
    const blocks = (l.newBlocks || []).map(b => BLOCK_NAMES[b] || b);
    const title = `Lesson ${l.n}: ${t} | Free Block Coding Lesson | Rover Coding`;
    const desc = clip(`Free block coding lesson for middle and high school: ${strip(l.concept)}`, 158);
    const obj = l.plan.objectives || [], std = l.plan.standards || [], miss = l.plan.misconceptions || [];
    const body = `${hero(`Rover Coding · Unit ${l.unit.u}: ${esc(l.unit.title)} · Lesson ${l.n} of ${rLessons.length}`,
      `Lesson ${l.n}: ${esc(t)}`,
      `${inline(l.concept)}`,
      `<a class="btn primary" href="/academy/">${l.free ? 'Play this lesson free' : 'Open Rover Coding'}</a><a class="btn" href="/${RBASE}">All ${rLessons.length} lessons</a>`)}
${block(`<div class="split" style="align-items:start">
  <div>
    <div class="head"><span class="eyebrow">What students do</span><h2>In this lesson</h2></div>
    ${l.free ? `<p>${rFree} Lessons 1 to 6 are open to everyone. Sign in or join a class to save stars and unlock every lesson.</p>` : ''}
    <ul class="checks">${(l.intro || []).map(s => `<li>${inline(s)}</li>`).join('')}</ul>
    <p class="note">10 puzzles at each level, with ${levels}. Each puzzle has a block goal for 3 stars.</p>
  </div>
  <div>
    <div class="head"><span class="eyebrow">New blocks</span><h2>${blocks.length ? 'Blocks this lesson adds' : 'Practice lesson'}</h2></div>
    ${blocks.length ? `<div class="chips">${blocks.map(b => `<span>${esc(b)}</span>`).join('')}</div>` : '<p>No new blocks. Students practice the blocks from the lesson before with new puzzles.</p>'}
    ${obj.length ? `<h3 style="margin-top:22px">Learning objectives</h3><ul class="checks">${obj.map(o => `<li>${inline(o)}</li>`).join('')}</ul>` : ''}
  </div>
</div>`)}
${l.vocab.length ? block(`<div class="head"><span class="eyebrow">Vocabulary</span><h2>Lesson ${l.n} vocabulary words</h2><p>Every lesson plan includes a word bank with Spanish translations for English learners.</p></div>${vocabTable(l.vocab)}`, true) : ''}
${block(`<div class="head"><span class="eyebrow">For teachers and parents</span><h2>Teaching Lesson ${l.n}</h2></div>
  ${l.plan.overview ? `<p>${inline(l.plan.overview)}</p>` : ''}
  ${miss.length ? `<h3 style="margin-top:18px">Common mistakes to watch for</h3><ul class="checks">${miss.slice(0, 4).map(o => `<li>${inline(typeof o === 'string' ? o : (o.text || o[0] || ''))}</li>`).join('')}</ul>` : ''}
  ${std.length ? `<p style="margin-top:16px"><b>CSTA standards:</b> ${std.map(esc).join(', ')}. Lesson plans also list California CTE (ICT) and WIDA standards.</p>` : ''}
  <p>Free teacher materials for this lesson: a lesson plan, slides, printable ELL-friendly classwork, a Word copy for Google Classroom and a teacher-only answer key.</p>
  <div class="ctas" style="margin-top:14px"><a class="btn" href="/academy/resources/">Lesson plans and slides</a><a class="btn" href="/teachers/">Set up a class</a><a class="btn" href="/homeschool/">Use it at home</a></div>
  <nav class="pager" aria-label="Lessons">${prev ? `<a href="/${prev.url}">← Lesson ${prev.n}: ${esc(strip(prev.title))}</a>` : '<span></span>'}${next ? `<a href="/${next.url}">Lesson ${next.n}: ${esc(strip(next.title))} →</a>` : ''}</nav>`)}`;
    page({ url: l.url, title, desc, image: 'img/home/academy-puzzle.png', body,
      crumbs: [['CyberTeaches', ''], ['Rover Coding', 'academy/'], ['Lessons', RBASE], [`Lesson ${l.n}`, l.url]],
      data: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: `Rover Coding Lesson ${l.n}: ${t}`, description: desc,
        url: SITE + l.url, learningResourceType: 'Lesson', educationalLevel: 'Middle school and high school', inLanguage: 'en',
        isAccessibleForFree: true, teaches: [strip(l.unit.title), ...blocks], keywords: l.vocab.map(v => strip(v[0])).join(', '),
        educationalAlignment: std.map(s => ({ '@type': 'AlignmentObject', alignmentType: 'teaches', educationalFramework: 'CSTA K-12 Computer Science Standards', targetName: s })),
        isPartOf: { '@type': 'Course', name: 'Rover Coding', url: SITE + 'academy/' }, provider }] });
  });

  const rFaq = [
    ['Is Rover Coding free?', 'Yes. Lessons 1 to 6 are free for everyone with no account. A free teacher or parent account opens all 28 lessons, the unit reviews, certificates, games and the progress dashboard.'],
    ['What age is Rover Coding for?', 'Middle and high school students (grades 6 to 12) who are new to coding. Every lesson has Easy, Medium and Hard levels for different grades, ages or experience, so younger and older students can use the same lesson.'],
    ['What do students learn?', 'Sequences, repeat loops, repeat until, if statements, if / else, variables, functions, functions with inputs, and / or / not logic, repeat while, and lists. They can also see their blocks as code.'],
    ['Is there a lesson plan for every lesson?', 'Yes. Each lesson has a lesson plan with CSTA, California CTE and WIDA standards, slides, printable ELL-friendly classwork, a Word copy for Google Classroom and a teacher-only answer key.'],
    ['Does it work on Chromebooks?', 'Yes. Rover Coding runs in the web browser on Chromebooks, laptops and tablets, with nothing to install.'],
  ];
  page({ url: RBASE, image: 'img/home/academy-puzzle.png',
    title: 'Free Block Coding Curriculum for Middle and High School: 28 Lessons | Rover Coding',
    desc: 'Free block coding curriculum for middle school: 28 lessons and 840 puzzles on loops, if / else, variables, functions and lists, with lesson plans and slides.',
    crumbs: [['CyberTeaches', ''], ['Rover Coding', 'academy/'], ['Lessons', RBASE]],
    data: [{ '@context': 'https://schema.org', '@type': 'Course', name: 'Rover Coding: Free Block Coding Course', url: SITE + 'academy/',
      description: 'A free block coding course for middle and high school with 28 lessons and 840 puzzles: loops, conditionals, variables, functions and lists.',
      provider, isAccessibleForFree: true, inLanguage: 'en', educationalLevel: 'Middle school and high school',
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT14H' },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free' },
      syllabusSections: rover.CERT_UNITS.map(u => ({ '@type': 'Syllabus', name: `Unit ${u.u}: ${u.title}`, description: u.skills.join('. ') + '.' })) },
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Rover Coding lessons',
        itemListElement: rLessons.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: `Lesson ${l.n}: ${strip(l.title)}`, url: SITE + l.url })) },
      faqData(rFaq)],
    body: `${hero('Rover Coding · Free block coding course',
      'Free block coding curriculum for middle and high school',
      `28 lessons and 840 puzzles that take students from their first loop to functions and lists. Students snap blocks together to drive a rover, collect crystals and win tank battles. Every lesson has ${levels}, plus free lesson plans, slides and classwork for teachers and parents.`,
      `<a class="btn primary" href="/academy/">Try Lessons 1-6 free</a><a class="btn" href="/academy/resources/">Teacher materials</a>`)}
${rover.CERT_UNITS.map((u, i) => block(`<div class="head"><span class="eyebrow">Unit ${u.u} · Lessons ${u.from}-${u.to}</span><h2>${esc(u.title)}</h2><p>${u.skills.map(esc).join('. ')}.</p></div>
  <ul class="lessons">${rLessons.filter(l => l.unit === u).map(l => `<li><a href="/${l.url}">Lesson ${l.n}: ${esc(strip(l.title))}</a> ${l.free ? rFree : ''}<p>${esc(strip(l.concept))}</p></li>`).join('')}</ul>`, i % 2)).join('\n')}
${faqBlock(rFaq)}` });

  // ================= Python Quest =================
  const PBASE = 'academy/python/lessons/';
  const pLessons = pq.PQ_LESSONS.filter(l => !l.bonus).map((l, i) => {
    const plan = pyPlans.find(p => p.n === l.n) || {};
    const unit = pq.PQ_UNITS.find(u => u.u === l.unit);
    const num = i + 1;
    return { ...l, num, unit, plan: plan.plan || {}, vocab: plan.vocab || [], commands: plan.commands || [], free: l.unit === 1,
      url: `${PBASE}lesson-${num}-${slugify(l.title)}/` };
  });
  pLessons.forEach((l, i) => {
    const prev = pLessons[i - 1], next = pLessons[i + 1];
    const topic = strip(l.topic.split('·')[0]);
    const title = `Python Lesson ${l.num}: ${l.title} (${topic}) | Python Quest`;
    const desc = clip(`Free Python lesson for beginners in middle and high school: ${strip(l.intro)}`, 158);
    const obj = l.plan.objectives || [], std = l.plan.csta || [], miss = l.plan.misconceptions || [];
    const body = `${hero(`Python Quest · Unit ${l.unit.u}: ${esc(l.unit.title)} · Lesson ${l.num} of ${pLessons.length}`,
      `Python Lesson ${l.num}: ${esc(l.title)}`,
      `${esc(strip(l.intro))}`,
      `<a class="btn primary" href="/academy/python/">${l.free ? 'Play this lesson free' : 'Open Python Quest'}</a><a class="btn" href="/${PBASE}">All ${pLessons.length} lessons</a>`)}
${block(`<div class="split" style="align-items:start">
  <div>
    <div class="head"><span class="eyebrow">What students learn</span><h2>${esc(topic)}</h2></div>
    ${l.free ? `<p>${rFree} Unit 1 is open to everyone. Sign in or join a class to save progress and unlock every unit.</p>` : ''}
    ${obj.length ? `<ul class="checks">${obj.map(o => `<li>${inline(o)}</li>`).join('')}</ul>` : `<ul class="checks">${l.unit.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`}
    <p class="note">Students type real Python to guide an explorer through a jungle temple, with hints and friendly error messages.</p>
  </div>
  <div>
    ${l.commands.length ? `<div class="head"><span class="eyebrow">Python they type</span><h2>Commands in this lesson</h2></div>
    <table><thead><tr><th>Python</th><th>What it does</th></tr></thead><tbody>${l.commands.map(([c, m]) => `<tr><td><code>${esc(strip(c))}</code></td><td>${esc(strip(m))}</td></tr>`).join('')}</tbody></table>` :
    `<div class="head"><span class="eyebrow">Unit ${l.unit.u} skills</span><h2>${esc(l.unit.title)}</h2></div><ul class="checks">${l.unit.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`}
  </div>
</div>`)}
${l.vocab.length ? block(`<div class="head"><span class="eyebrow">Vocabulary</span><h2>Lesson ${l.num} vocabulary words</h2><p>Every lesson plan includes a word bank with Spanish translations for English learners.</p></div>${vocabTable(l.vocab)}`, true) : ''}
${block(`<div class="head"><span class="eyebrow">For teachers and parents</span><h2>Teaching Python Lesson ${l.num}</h2></div>
  ${l.plan.overview ? `<p>${inline(l.plan.overview)}</p>` : ''}
  ${miss.length ? `<h3 style="margin-top:18px">Common mistakes to watch for</h3><ul class="checks">${miss.slice(0, 4).map(o => `<li>${inline(typeof o === 'string' ? o : (o.text || o[0] || ''))}</li>`).join('')}</ul>` : ''}
  ${std.length ? `<p style="margin-top:16px"><b>CSTA standards:</b> ${std.map(esc).join(', ')}. Lesson plans also list California CTE (ICT) and WIDA standards.</p>` : ''}
  <p>Free teacher materials: a lesson plan, ELL-friendly classwork, a Word copy for Google Classroom and a teacher-only answer key.</p>
  <div class="ctas" style="margin-top:14px"><a class="btn" href="/academy/resources/python/">Python Quest teacher resources</a><a class="btn" href="/teachers/">Set up a class</a><a class="btn" href="/homeschool/">Use it at home</a></div>
  <nav class="pager" aria-label="Lessons">${prev ? `<a href="/${prev.url}">← Lesson ${prev.num}: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="/${next.url}">Lesson ${next.num}: ${esc(next.title)} →</a>` : ''}</nav>`)}`;
    page({ url: l.url, title, desc, image: 'img/landing/python-quest.webp', body,
      crumbs: [['CyberTeaches', ''], ['Python Quest', 'academy/python/'], ['Lessons', PBASE], [`Lesson ${l.num}`, l.url]],
      data: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: `Python Quest Lesson ${l.num}: ${l.title}`, description: desc,
        url: SITE + l.url, learningResourceType: 'Lesson', educationalLevel: 'Middle school and high school', inLanguage: 'en',
        isAccessibleForFree: true, teaches: [topic, l.unit.title], programmingLanguage: 'Python', keywords: l.vocab.map(v => strip(v[0])).join(', '),
        educationalAlignment: std.map(s => ({ '@type': 'AlignmentObject', alignmentType: 'teaches', educationalFramework: 'CSTA K-12 Computer Science Standards', targetName: s })),
        isPartOf: { '@type': 'Course', name: 'Python Quest', url: SITE + 'academy/python/' }, provider }] });
  });

  const pFaq = [
    ['Is Python Quest free?', 'Yes. Unit 1 is free for everyone with no account. A free teacher or parent account opens all 7 units, the reviews, certificates and the progress dashboard.'],
    ['Do students need to know block coding first?', 'No, but it helps. Python Quest follows the same order as Rover Coding (commands, loops, if, if / else, while, variables, functions), so students who finish Rover Coding feel at home.'],
    ['Is it real Python?', 'Yes. Students type real Python code, like for i in range(3): and def dash(steps):, and the game runs it in the browser with friendly error messages.'],
    ['Who is it for?', 'Beginners in middle and high school, in a classroom, a CTE program, a homeschool or on their own.'],
  ];
  page({ url: PBASE, image: 'img/landing/python-quest.webp',
    title: 'Free Python Curriculum for Beginners: 21 Lessons for Middle and High School | Python Quest',
    desc: 'Free Python course for beginners: 21 lessons on for loops, if / else, while loops, variables and functions in a jungle temple game, with lesson plans.',
    crumbs: [['CyberTeaches', ''], ['Python Quest', 'academy/python/'], ['Lessons', PBASE]],
    data: [{ '@context': 'https://schema.org', '@type': 'Course', name: 'Python Quest: Free Python Course for Beginners', url: SITE + 'academy/python/',
      description: 'A free Python course for middle and high school beginners with 21 lessons in 7 units, played as a jungle temple adventure.',
      provider, isAccessibleForFree: true, inLanguage: 'en', educationalLevel: 'Middle school and high school',
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT12H' },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free' },
      syllabusSections: pq.PQ_UNITS.map(u => ({ '@type': 'Syllabus', name: `Unit ${u.u}: ${u.title}`, description: u.skills.join('. ') + '.' })) },
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Python Quest lessons',
        itemListElement: pLessons.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: `Lesson ${l.num}: ${l.title}`, url: SITE + l.url })) },
      faqData(pFaq)],
    body: `${hero('Python Quest · Free Python course',
      'Free Python curriculum for beginners in middle and high school',
      '21 lessons in 7 units. Students type real Python to guide an explorer through a jungle temple: run, jump, climb, collect gadgets and beat guards while they learn loops, decisions, variables and functions. Free lesson plans and classwork for teachers and parents.',
      `<a class="btn primary" href="/academy/python/">Try Unit 1 free</a><a class="btn" href="/academy/resources/python/">Teacher materials</a>`)}
${pq.PQ_UNITS.map((u, i) => block(`<div class="head"><span class="eyebrow">Unit ${u.u}</span><h2>${esc(u.title)}</h2><p>${u.skills.map(esc).join('. ')}.</p></div>
  <ul class="lessons">${pLessons.filter(l => l.unit === u).map(l => `<li><a href="/${l.url}">Lesson ${l.num}: ${esc(l.title)}</a> ${l.free ? rFree : ''}<p>${esc(strip(l.topic))}</p></li>`).join('')}</ul>`, i % 2)).join('\n')}
${faqBlock(pFaq)}` });

  return urls;
};
