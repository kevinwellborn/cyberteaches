// Builds /courses/: every CyberTeaches course on one page, with an ItemList that points to each course's own page
// (each course page already carries Course data). It helps Google list each course by name and show the course list.
// The card text is each course's own Course "description", so edit it there. Add a new course to GROUPS below.
// Called by tools/build-lesson-pages.js before the site header and footer are added.
const fs = require('fs');
const path = require('path');

const GROUPS = [
  ['Coding for grades 6-12', [['academy', 'Rover Coding (block coding)', 'Grades 6-12'], ['academy/python', 'Python Quest', 'Grades 6-12'], ['app-builder', 'App Builder', 'Grades 6-12']]],
  ['AI courses', [['ai-explorers', 'AI Explorers', 'Grades 6-8'], ['ai-olympiad', 'USA AI Olympiad Prep', 'High school']]],
  ['AP and certification courses', [['apcsp', 'AP Computer Science Principles (AP CSP)', 'High school'], ['apcsa', 'AP Computer Science A (Java)', 'High school'], ['apcybersecurity', 'AP Cybersecurity', 'High school'], ['networking', 'AP Networking', 'High school'], ['securityplus', 'CompTIA Security+ SY0-801', 'High school and adults']]],
  ['Classroom Editions for teachers', [['academy/apcyber', 'AP Cybersecurity Classroom Edition', 'High school'], ['academy/apcsp', 'AP CSP Classroom Edition', 'High school'], ['academy/apcsa', 'AP CSA Classroom Edition', 'High school'], ['academy/apnetworking', 'AP Networking Classroom Edition', 'High school'], ['academy/aifound', 'AI Foundations Classroom Edition', 'Grades 6-12'], ['academy/aiexplorers', 'AI Explorers Classroom Edition', 'Grades 6-8'], ['academy/aiolympiad', 'AI Olympiad Classroom Edition', 'High school'], ['academy/digcit', 'Digital Citizenship Classroom Edition', 'Middle school']]],
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

module.exports = function build({ ROOT, SITE }) {
  const courseData = dir => {
    const html = fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8');
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const d = JSON.parse(m[1]);
      if (d['@type'] === 'Course') return d;
    }
    throw new Error(`No Course data on ${dir}/`);
  };
  const items = [];
  const sections = GROUPS.map(([group, courses], i) => {
    const cards = courses.map(([dir, name, level]) => {
      items.push({ '@type': 'ListItem', position: items.length + 1, url: `${SITE}${dir}/` });
      return `    <a class="card" href="/${dir}/"><span class="tag">${esc(level)} · Free</span><h3>${esc(name)}</h3><p>${esc(courseData(dir).description)}</p></a>`;
    }).join('\n');
    return `<section class="block${i % 2 ? ' alt' : ''}"><div class="wrap">\n  <div class="head"><h2>${esc(group)}</h2></div>\n  <div class="grid">\n${cards}\n  </div>\n</div></section>`;
  }).join('\n');
  const title = 'Free Computer Science, Coding, Cybersecurity and AI Courses for Grades 6-12 | CyberTeaches';
  const desc = `All ${items.length} free CyberTeaches courses in one place: block coding, Python, app building, AI, AP CSP, AP CSA, AP Cybersecurity, AP Networking, Security+ and Digital Citizenship, plus Classroom Editions for teachers.`;
  const url = `${SITE}courses/`;
  const out = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CyberTeaches">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}img/home/teacher-dashboard.png">
<meta name="twitter:card" content="summary_large_image">
${ld({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free CyberTeaches courses', itemListElement: items })}
${ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'CyberTeaches', item: SITE }, { '@type': 'ListItem', position: 2, name: 'All courses', item: url }] })}
<link rel="icon" type="image/png" href="../favicon.png">
<link rel="stylesheet" href="/assets/fonts/inter-plusjakartasans-3f463e.css">
<link rel="stylesheet" href="../assets/landing.css?v=3">
<script async src="/analytics.js?v=2"></script>
</head><body>
<a class="skip" href="#main">Skip to main content</a>
<main id="main">
<section class="hero"><div class="wrap">
  <div>
    <span class="eyebrow">All courses</span>
    <h1>Free computer science, coding, cybersecurity and AI courses for grades 6 to 12</h1>
    <p>Every CyberTeaches course in one place. Students can start any course for free, at school or at home. Teachers get Classroom Editions with a Teacher Dashboard, lesson plans, slides and classwork, free for verified teachers.</p>
    <div class="ctas"><a class="btn primary" href="../teachers/">For teachers</a><a class="btn" href="../coding-for-kids/">For parents and students</a></div>
  </div>
  <a class="shot" href="../academy/"><img src="../img/home/academy-puzzle.png" alt="A Rover Coding puzzle: drag blocks like move forward and repeat to collect crystals" width="1200" height="459"></a>
</div></section>
${sections}
</main>
</body></html>
`;
  fs.mkdirSync(path.join(ROOT, 'courses'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'courses', 'index.html'), out);
  console.log(`Wrote /courses/ with ${items.length} courses.`);
};
