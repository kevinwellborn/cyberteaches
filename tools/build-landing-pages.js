// Builds the audience landing pages and the vocabulary hub:
//   /cte/  /teachers/  /homeschool/  /learn-to-code/  /learn-cybersecurity/  /vocabulary/
// They exist so people find CyberTeaches when they search in their own words
// ("free cybersecurity curriculum for high school", "homeschool coding curriculum", "coding games for students").
// Called by tools/build-lesson-pages.js (run: node tools/build-lesson-pages.js), which passes the lesson list
// so links to lesson pages always match the generated slugs. Edit the copy here, then rerun that script.
const fs = require('fs');
const path = require('path');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Who runs CyberTeaches, as shown in the footer and the About, Privacy and Terms pages.
// When the LLC is formed, change OPERATOR (e.g. 'CyberTeaches LLC') and POLICY_DATE, then run node tools/build-lesson-pages.js.
const OPERATOR = 'Kevin Wellborn';
const POLICY_DATE = 'December 4, 2026';
const PRIVACY_DATE = 'December 5, 2026'; // privacy policy changed for the AI helpers

module.exports = function build({ ROOT, SITE, vocabHub, lessonIndex }) {
  // Link to a lesson page by course and topic id, e.g. L('apcybersecurity', '1.1').
  const L = (dir, id, text) => {
    const t = (lessonIndex[dir] || []).find(x => x.id === id);
    if (!t) throw new Error(`No lesson ${dir} ${id}`);
    return `<a href="../${t.href}">${esc(text || t.title)}</a>`;
  };

  function layout({ slug, title, desc, h1, eyebrow, lead, ctas, shot, body, faq, crumb }) {
    const url = SITE + slug;
    const data = [
      { '@context': 'https://schema.org', '@type': 'WebPage', name: strip(h1), description: desc, url, inLanguage: 'en',
        isAccessibleForFree: true, isPartOf: { '@type': 'WebSite', name: 'CyberTeaches', url: SITE },
        publisher: { '@type': 'EducationalOrganization', name: 'CyberTeaches', url: SITE, founder: { '@type': 'Person', name: 'Kevin Wellborn' } } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CyberTeaches', item: SITE },
        { '@type': 'ListItem', position: 2, name: crumb, item: url }] },
    ];
    if (faq) data.push({ '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CyberTeaches">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${shot ? shot.src : 'img/home/academy-puzzle.png'}">
<meta name="twitter:card" content="summary_large_image">
${data.map(ld).join('\n')}
<link rel="icon" type="image/png" href="../favicon.png">
<link rel="stylesheet" href="/assets/fonts/inter-plusjakartasans-3f463e.css">
<link rel="stylesheet" href="../assets/landing.css?v=3">
<script async src="/analytics.js?v=2"></script>
</head><body>
<a class="skip" href="#main">Skip to main content</a>
<main id="main">
<section class="hero${shot ? '' : ' solo'}"><div class="wrap">
  <div>
    <span class="eyebrow">${eyebrow}</span>
    <h1>${h1}</h1>
    <p>${lead}</p>
    <div class="ctas">${ctas}</div>
  </div>
  ${shot ? `<a class="shot" href="${shot.href}"><img src="../${shot.src}" alt="${esc(shot.alt)}" width="1200" height="${shot.h}"></a>` : ''}
</div></section>
${body}
${faq ? `<section class="block faq"><div class="wrap">
  <div class="head"><span class="eyebrow">Questions</span><h2>Frequently asked questions</h2></div>
  ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>` : ''}
</main>
</body></html>
`;
    fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
    fs.writeFileSync(path.join(ROOT, slug, 'index.html'), html);
  }

  const card = (c, href, tag, h, p, go) => `<a class="card" style="--c:var(${c})" href="${href}"><span class="tag">${tag}</span><h3>${h}</h3><p>${p}</p><span class="go">${go} →</span></a>`;
  const courseCards = {
    rover: card('--c-acad', '../academy/', 'Block coding · 28 lessons · 840 puzzles', 'Rover Coding', 'Snap blocks together to drive a rover: sequences, repeat loops, repeat until, if / else, variables, functions and lists, then code tank battles. Easy, Medium and Hard levels.', 'Start coding'),
    python: card('--c-py', '../academy/python/', 'Text coding · Python', 'Python Quest', 'Write real Python to guide an explorer through a jungle temple. Commands, for loops and more, with hints and friendly error messages.', 'Play Python Quest'),
    app: card('--c-csp', '../app-builder/', 'Project course · 37 lessons', 'App Builder', 'Find a real problem, design an app, learn variables, if / else, loops and lists, and publish it. Includes a Congressional App Challenge track.', 'Build an app'),
    csp: card('--c-csp', '../apcsp/', 'AP course · 35 lessons', 'AP Computer Science Principles', 'All five Big Ideas with pseudocode, labs, AP-style questions and a free full-length practice exam.', 'Start AP CSP'),
    cyber: card('--c-cyber', '../apcybersecurity/', 'AP course · 24 lessons · 11 labs', 'AP Cybersecurity', 'Social engineering, physical security, networks, devices, cryptography and AI in security, unit by unit, with videos.', 'Start AP Cybersecurity'),
    net: card('--c-net', '../networking/', 'AP course · 4 labs · 2 exams', 'AP Networking', 'How devices connect and move data, from Wi-Fi to IP addresses and routing, with two full practice exams.', 'Start AP Networking'),
    cspClass: card('--c-csp', '../academy/apcsp/', 'AP Classroom Edition · teacher dashboard', 'AP CSP Classroom Edition', 'A free AP Computer Science Principles curriculum for teachers: hands-on challenges, class progress, lesson plans, slides and classwork.', 'See the AP CSP curriculum'),
    cyberClass: card('--c-cyber', '../academy/apcyber/', 'AP Classroom Edition · 24 lessons', 'AP Cybersecurity Classroom Edition', 'A free AP Cybersecurity curriculum for teachers: phishing, firewalls, logs and encryption challenges with lesson plans and a teacher dashboard.', 'See the AP Cybersecurity curriculum'),
    csa: card('--c-csp', '../apcsa/', 'AP course · Java · 2 exams', 'AP Computer Science A', 'Java programming the AP way: objects, loops, classes, arrays and ArrayLists, with two full practice exams.', 'Start AP CSA'),
    aiexp: card('--c-acad', '../ai-explorers/', 'Middle school · AI', 'AI Explorers', 'How AI learns from data and how computers see, with slide-by-slide lessons, XP, badges and boss rounds.', 'Start AI Explorers'),
    sec: card('--c-sec', '../securityplus/', 'Certification · SY0-801 · 27 lessons', 'CompTIA Security+', 'Prepare for the SY0-801 exam domain by domain, with labs and exam-style practice questions.', 'Start Security+'),
  };

  // ---------- Teachers ----------
  layout({
    slug: 'teachers/', crumb: 'For teachers',
    title: 'Free Coding and Cybersecurity Curriculum for Teachers and Schools (Grades 6-12) | CyberTeaches',
    desc: 'Free CS and cybersecurity curriculum for middle and high school: block coding, Python, AP CSP, AP Cybersecurity and Security+ with lesson plans, slides, a teacher dashboard and student logins.',
    eyebrow: 'For teachers',
    h1: 'Free computer science and cybersecurity curriculum for middle and high school',
    lead: 'Ready-to-teach coding and cybersecurity courses with lesson plans, slides, classwork, auto-graded puzzles and a live Teacher Dashboard. Written by a computer science teacher, free for every classroom.',
    ctas: '<a class="btn primary" href="../academy/teacher.html">Open the Teacher Dashboard</a><a class="btn" href="../academy/resources/">Browse teacher resources</a>',
    shot: { src: 'img/home/teacher-dashboard.png', h: 544, href: '../academy/teacher.html', alt: 'CyberTeaches Teacher Dashboard with a class leaderboard and progress' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Courses</span><h2>A course for every class you teach</h2><p>Start middle schoolers with block coding, move to Python and app design, then teach AP Computer Science Principles, AP Cybersecurity, AP Networking or CompTIA Security+.</p></div>
  <div class="grid">${[courseCards.rover, courseCards.python, courseCards.app, courseCards.cspClass, courseCards.cyberClass, courseCards.sec].join('')}</div>
  <p style="margin-top:18px"><a class="btn" href="../courses/">See all free courses</a></p>
  <p style="margin-top:18px">See every lesson before you teach it: <a href="../academy/lessons/">Rover Coding block coding curriculum (28 lessons)</a> · <a href="../academy/python/lessons/">Python Quest curriculum (21 lessons)</a> · <a href="../academy/resources/">lesson plans and slides</a>.</p>
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">Teacher materials</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Every coding lesson comes ready to teach</h2>
    <ul class="checks">
      <li><b>Lesson plans</b> with objectives, timing, vocabulary, CSTA computer science standards, CTE model curriculum standards and WIDA ELL standards.</li>
      <li><b>Slides</b> to project before students start the puzzles.</li>
      <li><b>Printable classwork</b> with an answer key, plus ELL supports: word banks, sentence frames and pictures.</li>
      <li><b>Digital classwork</b> as Word files you can post in Google Classroom.</li>
      <li><b>Three levels</b> (Easy, Medium, Hard) for different grades, ages or experience. Set one per class or per student.</li>
      <li><b>Unit reviews</b> with a study guide and a quiz that reports scores to you.</li>
    </ul>
    <p style="margin-top:22px"><a class="btn" href="../academy/resources/">See the lesson plans and slides</a></p>
  </div>
  <a class="shot" href="../academy/resources/"><img src="../img/landing/teacher-resources.webp" alt="Teacher resources page with a lesson plan, slides and classwork for each lesson" width="1200" height="982" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap split">
  <a class="shot" href="../academy/quiz/host.html"><img src="../img/landing/quiz-battle.webp" alt="Quiz Battle scoreboard on the projector" width="1200" height="726" loading="lazy"></a>
  <div>
    <span class="eyebrow">Engagement</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Games your students ask for</h2>
    <ul class="checks">
      <li><b>Quiz Battle:</b> a live quiz game on the projector. Students join with a PIN from any device.</li>
      <li><b>Duels and Flag Race:</b> head-to-head coding races. Fewest blocks wins. You turn them on per class.</li>
      <li><b>Leaderboards and ranks:</b> all-time and daily class leaderboards with army-style rank badges.</li>
    </ul>
  </div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">Getting started</span><h2>Set up your class in four steps</h2></div>
  <ol class="steps">
    <li><b>Sign in to the Teacher Dashboard</b>Use your Google account or an email and password, and request a free teacher account.</li>
    <li><b>Create a class</b>You get a class code. Students join with it, or you make usernames and passwords for students who do not have email.</li>
    <li><b>Choose a level and unlock lessons</b>Pick Easy, Medium or Hard for the class or for one student, and lock lessons until you are ready.</li>
    <li><b>Watch progress live</b>See stars, scores out of 100 and quiz results for every student and every lesson.</li>
  </ol>
  <p style="margin-top:18px">Homeschool family? The Teacher Dashboard is for school teachers. Parents use the free <a href="../academy/family/">Family Dashboard</a> instead: make a login for each child, assign courses and see their progress. Or use the <a href="../homeschool/">self-study courses</a> with no account.</p>
  <p>Planning a program? See the <a href="../computer-science-curriculum/">computer science curriculum</a>, the <a href="../cybersecurity-curriculum/">cybersecurity curriculum</a>, <a href="../middle-school-coding/">middle school coding</a> and the <a href="../cte-curriculum/">CTE pathway curriculum</a>.</p>
</div></section>

<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Study tools</span><h2>Free AP and certification practice</h2><p>Every AP course has lesson pages with notes, vocabulary and practice questions with answers that students can use on their own.</p></div>
  <div class="chips">
    <a href="../apcybersecurity/exam/">AP Cybersecurity practice exams (2 full-length)</a>
    <a href="../apcsp/exam/">AP CSP full-length practice exam</a>
    <a href="../apcsa/exam/">AP CSA practice exams (Java)</a>
    <a href="../networking/exam-1/">AP Networking practice exams</a>
    <a href="../apcybersecurity/lessons/">AP Cybersecurity lessons</a>
    <a href="../apcsp/lessons/">AP CSP lessons</a>
    <a href="../apcsa/lessons/">AP CSA lessons</a>
    <a href="../securityplus/lessons/">Security+ lessons</a>
    <a href="../vocabulary/">Vocabulary lists for every course</a>
  </div>
</div></section>`,
    faq: [
      ['Is CyberTeaches really free for teachers?', 'Yes. Student lessons and games are free for everyone. Teacher tools (the Teacher Dashboard, the Classroom Editions, answer keys, lesson plans, slides and classwork) are free for verified teachers. There are no third-party ads, and student data is never sold.'],
      ['Does CyberTeaches use AI?', 'Yes, as a helper, never as the answer. On coding puzzles and in the Classroom Editions, students can press "Ask the AI coach" for one hint at a time, or "Explain in my language" to read the goal in their home language. Practice exams offer AI feedback on written answers. Nothing is sent until a student clicks, and nothing is saved.'],
      ['Which grades is it for?', 'Middle and high school, grades 6 to 12. Rover Coding and Python Quest work for beginners, and the AP courses and Security+ are for high school.'],
      ['Do my students need an email address?', 'No. Students can sign in with Google, or you can create a username and password for each student in the Teacher Dashboard.'],
      ['Does it work on Chromebooks and with Google Classroom?', 'Yes. Everything runs in the web browser, so Chromebooks, laptops and tablets work. Digital classwork comes as Word files you can post in Google Classroom, and you can share course links in any LMS.'],
      ['Are the lessons aligned to standards?', 'The coding lesson plans list CSTA K-12 Computer Science Standards, CTE model curriculum standards for the Information Technology cluster (California ICT standards today, more states on request) and WIDA English Language Development Standards. The AP courses follow the College Board course units.'],
      ['Can I use it with Clever?', 'Yes, your school can add CyberTeaches as a link in the Clever Portal.'],
      ['Is there a free AP CSP or AP Cybersecurity curriculum?', 'Yes. The <a href="../academy/apcsp/">AP CSP Classroom Edition</a> and the <a href="../academy/apcyber/">AP Cybersecurity Classroom Edition</a> are free full courses for classes, with hands-on challenges, lesson plans, slides, classwork and the Teacher Dashboard.'],
      ['Can I try it before I sign up?', 'Yes. Rover Coding Lessons 1 to 6 and Python Quest Unit 1 work without an account, so you can play them as a student would. You can also read every lesson on the <a href="../academy/lessons/">Rover Coding curriculum</a> and <a href="../academy/python/lessons/">Python Quest curriculum</a> pages.'],
    ],
  });

  // ---------- CTE programs and districts ----------
  // The page districts are sent to. Free during early access; the Plans section is built so a paid district
  // plan can be switched on later by editing the copy here. Pilot requests go to Firestore pilotRequests
  // (create-only for the public, read by the admin on the Teacher Dashboard).
  const step = (lvl, name, href, note) => `<li><span class="lvl">${lvl}</span>${href ? `<a href="../${href}">${name}</a>` : `<b>${name}</b>`}${note ? `<small>${note}</small>` : ''}</li>`;
  const soon = '<span class="soon">Coming</span>';
  layout({
    slug: 'cte/', crumb: 'For CTE programs',
    title: 'CTE Computer Science and Cybersecurity Pathways for Districts | CyberTeaches',
    desc: 'Career-ready CTE pathways in cybersecurity, software development and networking for middle and high school: lesson plans, labs, a Teacher Dashboard and industry certification prep. Free district pilots.',
    eyebrow: 'For CTE programs and districts',
    h1: 'Career-ready computer science and cybersecurity pathways for your CTE program',
    lead: 'Complete pathways from a first block-coding lesson to AP courses and CompTIA Security+ certification prep. Ready-to-teach lessons, hands-on labs and live progress data your teachers can use on day one. Free for schools and districts during early access.',
    ctas: '<a class="btn primary" href="#pilot">Request a free pilot</a><a class="btn" href="#pathways">See the pathway maps</a>',
    shot: { src: 'img/home/teacher-dashboard.png', h: 544, href: '../academy/teacher.html', alt: 'CyberTeaches Teacher Dashboard with class progress and a leaderboard' },
    body: `
<section class="band"><div class="wrap">
  <div><b>3</b><span>CTE pathways</span></div>
  <div><b>8</b><span>Courses, intro to capstone</span></div>
  <div><b>700+</b><span>Practice and exam questions</span></div>
  <div><b>$0</b><span>During early access</span></div>
</div></section>

<section class="block" id="pathways"><div class="wrap">
  <div class="head"><span class="eyebrow">Pathway maps</span><h2>Introductory, concentrator and capstone courses in every pathway</h2><p>Each pathway follows the course sequence CTE programs already use, and fits the Information Technology career cluster that states use for CTE programs of study. Students can start in middle school and finish with an AP exam or an industry certification.</p></div>
  <div class="grid">
    <div class="card path" style="--c:var(--c-acad)"><span class="tag">1 · Career cluster: Information Technology · Software development</span><h3>Software Development</h3>
      <ol class="seq">${step('Intro', 'Rover Coding, then Python Quest', 'academy/', 'Block coding, then real Python')}${step('Concentrator', 'App Builder and AP CSP Classroom Edition', 'academy/apcsp/', 'Build an app, then the five Big Ideas')}${step('Capstone', 'AP CSA Classroom Edition (Java)', 'academy/apcsa/', 'Java challenges · 2 practice exams')}</ol>
      <p class="cred">Goal: <b>AP CSP and AP CSA exams</b> · <b>Python PCEP</b> ${soon}</p></div>
    <div class="card path" style="--c:var(--c-cyber)"><span class="tag">2 · Career cluster: Information Technology · Networking and cybersecurity</span><h3>Cybersecurity</h3>
      <ol class="seq">${step('Intro', 'Digital Citizenship Classroom Edition', 'academy/digcit/', 'Middle school: online safety, privacy and media literacy')}${step('Intro', 'AP CSP Classroom Edition', 'academy/apcsp/', 'Data, algorithms and the Internet')}${step('Concentrator', 'AP Networking Classroom Edition', 'academy/apnetworking/', 'Troubleshooting labs · 2 practice exams')}${step('Concentrator', 'AP Cybersecurity Classroom Edition', 'academy/apcyber/', 'Labs, cyber range, 2 practice exams')}${step('Capstone', 'CompTIA Security+ prep', 'securityplus/', 'SY0-801 · 27 lessons · 11 labs')}</ol>
      <p class="cred">Goal: <b>AP exams</b> and <b>CompTIA Security+</b></p></div>
    <div class="card path" style="--c:var(--c-sec)"><span class="tag">3 · Career cluster: Information Technology · Data and AI</span><h3>Artificial Intelligence</h3>
      <ol class="seq">${step('Intro', 'AI Foundations Classroom Edition', 'academy/aifound/', 'AI literacy for grades 6-12, no coding')}${step('Intro', 'AI Explorers Classroom Edition', 'academy/aiexplorers/', 'How computers learn, no coding to start')}${step('Bridge', 'Python Quest', 'academy/python/', 'Real Python in 21 lessons')}${step('Advanced', 'AI Olympiad Classroom Edition', 'academy/aiolympiad/', 'Python, data and machine learning')}</ol>
      <p class="cred">Goal: <b>USA AI Olympiad</b> Round 1</p></div>
  </div>
  <p style="margin-top:18px"><a class="btn" href="../cte-curriculum/">See every course in each CTE pathway</a></p>
  <p class="note" style="margin-top:18px">Coding lesson plans already list CSTA computer science standards and WIDA English language development standards. Every Rover Coding lesson plan also lists matching CTE model curriculum standards (today the California ICT anchor and Software and Systems Development standards). Using your own state's standards? Tell us in the pilot form.</p>
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">For CTE directors</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Built for how CTE programs are measured</h2>
    <ul class="checks">
      <li><b>Industry credential prep.</b> Security+ prep is live now, with more CompTIA and Python credentials on the way. Credential attainment counts toward Perkins V program quality.</li>
      <li><b>Concentrator-ready sequences.</b> Two or more courses in one pathway, mapped to introductory, concentrator and capstone levels.</li>
      <li><b>Progress data.</b> Scores out of 100 for every student and lesson, unit quiz results and a CSV download from the Teacher Dashboard.</li>
      <li><b>Competition practice.</b> Skills for SkillsUSA and FBLA cybersecurity and coding events, CyberPatriot and the Congressional App Challenge.</li>
      <li><b>Career connections.</b> Every pathway leads to real jobs: security analyst, software developer, network technician and IT support.</li>
    </ul>
  </div>
  <a class="shot" href="../academy/resources/"><img src="../img/landing/teacher-resources.webp" alt="Teacher resources page with a lesson plan, slides and classwork for each lesson" width="1200" height="982" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap split">
  <a class="shot" href="../academy/quiz/host.html"><img src="../img/landing/quiz-battle.webp" alt="Quiz Battle scoreboard on the projector" width="1200" height="726" loading="lazy"></a>
  <div>
    <span class="eyebrow">For CTE teachers</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Ready to teach, even for new CS teachers</h2>
    <ul class="checks">
      <li><b>Lesson plans, slides and classwork</b> for every coding lesson, with ELL supports and digital copies for Google Classroom.</li>
      <li><b>Different levels</b> (Easy, Medium, Hard) for different grades, ages or experience.</li>
      <li><b>Auto-graded puzzles, labs and practice exams,</b> so teachers spend time helping students, not grading.</li>
      <li><b>Games students ask for:</b> Quiz Battle, Duels, Flag Race and class leaderboards.</li>
    </ul>
  </div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">Student privacy</span><h2>Safe for students, simple for IT</h2></div>
  <div class="grid">
    <div class="card"><h3>No ads, no selling data</h3><p>CyberTeaches shows no ads and never sells student information. Site analytics run with advertising features turned off.</p></div>
    <div class="card"><h3>No student email needed</h3><p>Teachers can create a username and password for each student. Students can also sign in with a school Google account.</p></div>
    <div class="card"><h3>Only the teacher sees progress</h3><p>A student's work is visible only to that student and their teacher. Runs in any browser, including Chromebooks, with nothing to install.</p></div>
  </div>
  <p class="note" style="margin-top:18px">Built with FERPA, COPPA and California student privacy laws (SOPIPA and AB 1584) in mind: read the <a href="../privacy/">student data privacy policy</a> and the one-page <a href="../privacy/districts/">privacy and security summary for district IT reviews</a>. Need a data privacy agreement for your district? Ask in the pilot form.</p>
</div></section>

<section class="block" id="plans"><div class="wrap">
  <div class="head"><span class="eyebrow">Plans</span><h2>Free during early access</h2><p>Every course and tool is free right now. District plans with onboarding and support will come later, and pilot schools help shape them.</p></div>
  <div class="grid two plans">
    <div class="card plan"><span class="tag">For teachers and classrooms</span><h3>Teacher</h3><p class="price">Free</p>
      <ul class="checks"><li>All courses, labs and practice exams</li><li>Lesson plans, slides and classwork</li><li>Teacher Dashboard, class codes and student logins</li><li>Quiz Battle, Duels and leaderboards</li></ul>
      <a class="btn" href="../academy/teacher.html">Open the Teacher Dashboard</a></div>
    <div class="card plan featured"><span class="tag">For schools and districts</span><h3>District pilot</h3><p class="price">Free <small>during early access</small></p>
      <ul class="checks"><li>Everything in Teacher, for every CTE teacher</li><li>Pathway setup that matches your course sequence</li><li>Teacher onboarding session online</li><li>Direct support from the course author</li><li>Early say in district reports and Clever / ClassLink sign-in ${soon}</li></ul>
      <a class="btn primary" href="#pilot">Request a free pilot</a></div>
  </div>
</div></section>

<section class="block alt" id="pilot"><div class="wrap split top">
  <div>
    <span class="eyebrow">Free pilot</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Request a free pilot for your school or district</h2>
    <p>Tell us about your CTE program. We will reply by email, usually within two school days, to set up classes and a short onboarding call.</p>
    <ul class="checks"><li>No cost and no contract</li><li>Start with one teacher or a whole pathway</li><li>Open to schools and districts in every state</li></ul>
  </div>
  <form class="pilot" id="pilotForm" novalidate>
    <label>Your name<input name="name" required maxlength="80" autocomplete="name"></label>
    <label>Work email<input name="email" type="email" required maxlength="120" autocomplete="email"></label>
    <label>Your role<select name="role" required><option value="">Choose one</option><option>CTE director or coordinator</option><option>District administrator</option><option>Principal or assistant principal</option><option>CTE teacher</option><option>Other</option></select></label>
    <div class="two"><label>District<input name="district" required maxlength="120" autocomplete="organization"></label><label>State<input name="state" required maxlength="40" autocomplete="address-level1"></label></div>
    <label>School (optional)<input name="school" maxlength="120"></label>
    <fieldset><legend>Pathways you're interested in</legend>
      <label class="chk"><input type="checkbox" name="pathways" value="Cybersecurity">Cybersecurity</label>
      <label class="chk"><input type="checkbox" name="pathways" value="Software Development">Software Development</label>
      <label class="chk"><input type="checkbox" name="pathways" value="Artificial Intelligence">Artificial Intelligence</label></fieldset>
    <label>About how many students?<select name="students"><option value="">Not sure yet</option><option>Under 50</option><option>50 to 200</option><option>200 to 1,000</option><option>Over 1,000</option></select></label>
    <label>Anything else? (optional)<textarea name="message" rows="3" maxlength="1000"></textarea></label>
    <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn primary" id="pilotGo">Send request</button>
    <p class="formmsg" id="pilotMsg" role="status"></p>
  </form>
</div></section>
<script>
(function(){
  var f = document.getElementById('pilotForm'), msg = document.getElementById('pilotMsg'), go = document.getElementById('pilotGo');
  var URL = 'https://firestore.googleapis.com/v1/projects/cyberteaches-c7316/databases/(default)/documents/pilotRequests?key=AIzaSyA5Hcf67w1ePvj8OY3p-8GO_AxnM93Glj8';
  f.addEventListener('submit', function(e){
    e.preventDefault();
    if (f.website.value) return; // bots fill the hidden field
    var bad = ['name', 'email', 'role', 'district', 'state'].filter(function(k){ return !f[k].value.trim() || !f[k].checkValidity() });
    if (bad.length){ msg.className = 'formmsg err'; msg.textContent = 'Please fill in your name, a valid work email, role, district and state.'; f[bad[0]].focus(); return }
    var s = function(v){ return { stringValue: String(v).trim() } };
    var paths = [].slice.call(f.querySelectorAll('input[name=pathways]:checked')).map(function(c){ return c.value }).join(', ');
    var body = { fields: { name: s(f.name.value), email: s(f.email.value), role: s(f.role.value), district: s(f.district.value), state: s(f.state.value),
      school: s(f.school.value), pathways: s(paths), students: s(f.students.value), message: s(f.message.value), at: s(new Date().toISOString()) } };
    go.disabled = true; msg.className = 'formmsg'; msg.textContent = 'Sending…';
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function(r){ if (!r.ok) throw new Error(r.status); f.reset(); msg.className = 'formmsg ok'; msg.textContent = 'Thank you! Your request was sent. We will email you soon.'; if (window.gtag) gtag('event', 'pilot_request') })
      .catch(function(){ msg.className = 'formmsg err'; msg.textContent = 'Sorry, the request did not go through. Please try again in a minute.' })
      .then(function(){ go.disabled = false });
  });
})();
</script>`,
    faq: [
      ['Is CyberTeaches really free for districts?', 'Yes, during early access every course, lesson plan, lab and the Teacher Dashboard are free for schools and districts. District plans with onboarding and support may be offered later, and pilot schools will hear about them first.'],
      ['Which CTE career cluster does it fit?', 'The pathways fit the Information Technology career cluster that states across the country use for CTE programs of study: software development, networking and cybersecurity, and data and AI, each with introductory, concentrator and capstone courses. In California this is the Information and Communication Technologies (ICT) sector.'],
      ['Which certifications do students prepare for?', 'The Security+ course prepares students for the CompTIA Security+ SY0-801 exam. Prep for CompTIA Tech+, Network+ and the Python Institute PCEP exam is planned. CyberTeaches is not affiliated with CompTIA or the Python Institute.'],
      ['Can middle schools join a pathway?', 'Yes. Rover Coding and Python Quest are introductory courses that work in middle school, with Easy, Medium and Hard levels for different grades, ages or experience.'],
      ['Do students need email accounts?', 'No. Teachers can create a username and password for each student, or students can sign in with a school Google account.'],
      ['Does it work with Clever or Google Classroom?', 'Schools can add CyberTeaches as a link in the Clever Portal today, and digital classwork comes as Word files for Google Classroom. Clever and ClassLink single sign-on are on the roadmap.'],
    ],
  });

  // ---------- Homeschool ----------
  // Kevin 2026-12-27: homeschool families use the self-study courses. We do not open parent / homeschool dashboard
  // accounts, because we cannot verify who they are (the dashboard shows student progress and answer keys).
  layout({
    slug: 'homeschool/', crumb: 'Homeschool',
    title: 'Free Homeschool Computer Science and Cybersecurity Courses (Self-Study) | CyberTeaches',
    desc: 'Free self-study computer science for homeschool students: AP CSP, AP CSA, AP Cybersecurity, AP Networking, Security+ and middle school AI. Self-paced and self-checking, with no account needed.',
    eyebrow: 'For homeschool families',
    h1: 'Free self-study computer science and cybersecurity courses for homeschool students',
    lead: 'Homeschool students learn with our free self-study courses. They work at their own pace, watch the videos, and check their own answers. No class, no account and no approval are needed, and you do not need to know how to code.',
    ctas: '<a class="btn primary" href="#path">Pick a self-study course</a><a class="btn" href="#start">How to start at home</a>',
    shot: { src: 'img/landing/python-quest.webp', h: 750, href: '../academy/python/', alt: 'Python Quest: a student writes Python to move an explorer through a jungle temple' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Why it works at home</span><h2>Built so a parent does not have to be the expert</h2></div>
  <div class="grid">
    <div class="card"><h3>Teaches itself</h3><p>Each lesson explains one idea with videos, pictures and examples, then gives practice right away.</p></div>
    <div class="card"><h3>Checks itself</h3><p>Quick checks, labs and practice exams score themselves, so your student knows what to review.</p></div>
    <div class="card"><h3>Open right away</h3><p>Every self-study course opens with no sign-up. Progress is saved in the browser, and to a Google account if your student signs in.</p></div>
  </div>
</div></section>

<section class="block alt" id="start"><div class="wrap">
  <div class="head"><span class="eyebrow">Getting started</span><h2>How to start at home, step by step</h2><p>Homeschool students use the self-study courses. They are free and open to everyone, with nothing to request.</p></div>
  <ol class="steps">
    <li><b>Pick a course</b>Use the <a href="#path">suggested path</a> below to choose a course that fits your student's age and experience.</li>
    <li><b>Open it and start Lesson 1</b>No account or approval is needed. Your student can sign in with Google to keep progress on any computer, or just use the same browser.</li>
    <li><b>Learn at your own pace</b>Watch the video, read the lesson, try the lab and answer the quick check. Do one lesson a day or a whole unit a week.</li>
    <li><b>Finish with a practice exam</b>The AP courses and Security+ end with full practice exams that score themselves.</li>
    <li><b>Want to try coding games too?</b><a href="../academy/">Rover Coding</a> Lessons 1 to 6 and <a href="../academy/python/">Python Quest</a> Unit 1 are free for everyone with no account.</li>
  </ol>
  <p style="margin-top:22px"><a class="btn primary" href="#path">Choose a self-study course</a></p>
  <p><b>Is there a parent dashboard?</b> Yes. The free <a href="../academy/family/">Family Dashboard</a> lets a parent make a login for each child (up to 4), assign self-study courses and see each child's progress. It is free while we test it, through June 30, 2027. Family accounts never get teacher answer keys or the classroom tests; the Teacher Dashboard stays for teachers we can verify at a school.</p>
</div></section>

<section class="block" id="path"><div class="wrap">
  <div class="head"><span class="eyebrow">Suggested path</span><h2>A homeschool computer science sequence</h2><p>Start where your student is. Middle schoolers can begin with the free coding games and AI Explorers, and high schoolers can go straight to an AP course.</p></div>
  <table class="path">
    <thead><tr><th>Step</th><th>Self-study course</th><th>What your student learns</th></tr></thead>
    <tbody>
      <tr><td>1</td><td><a href="../academy/">Rover Coding</a> and <a href="../academy/python/">Python Quest</a> (free lessons)</td><td>A first taste of coding: Rover Coding Lessons 1 to 6 (block coding puzzles) and Python Quest Unit 1 (typing real Python), with no account.</td></tr>
      <tr><td>2</td><td><a href="../ai-explorers/">AI Explorers</a></td><td>Middle school AI: how AI learns from data and how computers see, with XP, badges and boss rounds.</td></tr>
      <tr><td>3</td><td><a href="../apcsp/">AP Computer Science Principles</a></td><td>A full AP course: data, algorithms, the internet and the impact of computing, with topic videos and a practice exam.</td></tr>
      <tr><td>4</td><td><a href="../apcsa/">AP Computer Science A</a></td><td>Java programming the AP way: objects, loops, classes, arrays and ArrayLists, with two full practice exams.</td></tr>
      <tr><td>5</td><td><a href="../networking/">AP Networking</a></td><td>How devices connect and move data, from Wi-Fi to IP addresses and routing, with labs and two practice exams.</td></tr>
      <tr><td>6</td><td><a href="../apcybersecurity/">AP Cybersecurity</a></td><td>How attacks work and how to defend people, networks, devices and data, with videos and labs.</td></tr>
      <tr><td>7</td><td><a href="../securityplus/">CompTIA Security+</a></td><td>An industry certification for older students who want an IT or cyber career head start.</td></tr>
    </tbody>
  </table>
</div></section>

<section class="block" id="family"><div class="wrap">
  <div class="head"><span class="eyebrow">New · free family account</span><h2>Rover Coding Family Edition</h2><p>Block coding for kids learning at home: 840 new Rover Coding puzzles that are different from the classroom course, three levels (Starter, Explorer and Expert), an optional placement quiz, up to 4 children per family, a parent page that shows each child's progress, and certificates. Lessons 1 to 3 are free to try with no account. A free family account opens all 28 lessons.</p></div>
  <p><a href="/academy/family/rover/">Try Rover Coding Family Edition</a> · <a href="/academy/family/rover/placement/">Placement quiz</a> · <a href="/academy/family/">Register your family (free)</a></p>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">Self-study courses</span><h2>Every course is free</h2></div>
  <div class="grid">${[courseCards.csp, courseCards.csa, courseCards.net, courseCards.cyber, courseCards.sec, courseCards.aiexp].join('')}</div>
</div></section>`,
    faq: [
      ['Is this a complete homeschool computer science curriculum?', 'Yes. The self-study courses cover AP Computer Science Principles, AP Computer Science A, AP Networking, AP Cybersecurity and Security+, and each one has lessons, videos, practice and scored checks.'],
      ['Do I need an account?', 'No. Every self-study course opens without signing up. Your student can sign in with Google to keep progress on any computer.'],
      ['Can we get a parent or homeschool dashboard account?', 'Not at this time. We approve dashboard accounts only for teachers we can verify at a school, because the dashboard shows student progress and answer keys. Homeschool families use the free self-study courses instead.'],
      ['Do I need to know how to code to teach it?', 'No. The lessons explain each idea to your student directly, and the quick checks and practice exams score the answers.'],
      ['What ages is it for?', 'Middle and high school students, roughly ages 11 to 18. Middle schoolers can start with the free coding games and AI Explorers.'],
      ['Can it count as a high school credit?', 'Many families count a full course, such as AP Computer Science Principles or AP Cybersecurity, as one computer science credit. Check the homeschool rules in your state.'],
      ['Can homeschool students take the AP exam?', 'Yes. Homeschool students can take AP Exams at a school that offers them. Contact a local school\'s AP coordinator early in the school year to arrange it.'],
    ],
  });

  // ---------- Students: learn to code ----------
  layout({
    slug: 'learn-to-code/', crumb: 'Learn to code',
    title: 'Learn to Code Free: Coding Games for Middle and High School Students | CyberTeaches',
    desc: 'Free coding games for students: block coding puzzles with a rover, Python Quest adventure, app building and AP CSP. Runs in your browser and on Chromebooks. No download needed.',
    eyebrow: 'For students',
    h1: 'Learn to code free with games',
    lead: 'Drive a rover with code blocks, write real Python in a jungle temple, build your own app, and race your classmates. Everything runs in your browser, even on a Chromebook.',
    ctas: '<a class="btn primary" href="../academy/">Start Rover Coding</a><a class="btn" href="../academy/python/">Play Python Quest</a>',
    shot: { src: 'img/home/academy-puzzle.png', h: 459, href: '../academy/', alt: 'A Rover Coding puzzle: drag blocks like move forward and repeat to collect crystals' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Pick a game</span><h2>Block coding, Python and real apps</h2></div>
  <div class="grid">${[courseCards.rover, courseCards.python, courseCards.app].join('')}</div>
  <div class="chips"><a href="../academy/lessons/">All 28 Rover Coding lessons</a><a href="../academy/lessons/lesson-1-repeat-and-collect/">Lesson 1: your first loop</a><a href="../academy/python/lessons/">All 21 Python Quest lessons</a><a href="../academy/python/lessons/lesson-1-first-steps/">Python Lesson 1: first steps</a></div>
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">What you will learn</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">The big ideas of programming, one level at a time</h2>
    <ul class="checks">
      <li><b>Sequences:</b> computers follow your commands in order.</li>
      <li><b>Loops:</b> <code>repeat</code>, <code>repeat until</code> and Python <code>for</code> loops do the boring parts for you.</li>
      <li><b>Conditionals:</b> <code>if / else</code> lets your program make decisions.</li>
      <li><b>Variables:</b> store a number and change it as your program runs.</li>
      <li><b>Debugging:</b> find the bug, fix it, try again. Fewer blocks earns more stars.</li>
    </ul>
  </div>
  <a class="shot" href="../academy/python/"><img src="../img/landing/python-quest.webp" alt="Python Quest level with Python code on the right" width="1200" height="750" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Play with your class</span><h2>Compete, climb the leaderboard, earn ranks</h2><p>If your teacher turns them on: coding Duels, 4-player Flag Races, Quiz Battle with a game PIN, and daily leaderboards.</p></div>
  <div class="chips"><a href="../academy/quiz/">Join a Quiz Battle</a><a href="../academy/#duel">Duels</a><a href="../apcsp/">AP CSP</a><a href="../apcsp/exam/">AP CSP practice exam</a><a href="../apcsa/">AP CSA (Java)</a><a href="../apcsp/vocabulary/">AP CSP vocabulary</a></div>
</div></section>`,
    faq: [
      ['Is it free?', 'Yes. Every game and course on CyberTeaches is free.'],
      ['Do I need to download anything?', 'No. It runs in a web browser on Chromebooks, Windows, Mac, iPad and phones. Python Quest runs real Python right in the browser.'],
      ['Can I play without an account?', 'Yes. Rover Coding Lessons 1 to 6 and Python Quest Unit 1 are free without signing in. Sign in with Google or with the login your teacher gave you to unlock every lesson and save your stars.'],
      ['I have never coded. Where do I start?', 'Start with Rover Coding on the Easy level. When loops and if / else feel easy, try Python Quest.'],
    ],
  });

  // ---------- Cybersecurity learners ----------
  const topics = [
    ['apcybersecurity', '1.1', 'Social engineering and phishing'], ['apcybersecurity', '1.3', 'Public Wi-Fi safety'],
    ['apcybersecurity', '1.4', 'AI-based attacks'], ['apcybersecurity', '3.4', 'Firewalls'], ['apcybersecurity', '4.2', 'Authentication and MFA'],
    ['apcybersecurity', '5.3', 'Encryption'], ['apcybersecurity', '5.4', 'Public key cryptography'],
    ['securityplus', '1.1', 'CIA triad and security controls'], ['securityplus', '1.3', 'Cryptography and PKI'], ['securityplus', '2.2', 'Threat actors'],
    ['securityplus', '3.1', 'Zero trust and architecture'], ['securityplus', '4.7', 'Incident response'], ['securityplus', '4.8', 'Digital forensics'],
    ['securityplus', '5.2', 'Risk management'], ['securityplus', '5.5', 'Penetration testing'], ['apcsp', '5.6', 'Safe computing'],
  ];
  layout({
    slug: 'learn-cybersecurity/', crumb: 'Learn cybersecurity',
    title: 'Learn Cybersecurity Free: Beginner Course to AP Cybersecurity and Security+ | CyberTeaches',
    desc: 'Free cybersecurity courses for beginners: AP Cybersecurity, AP Networking and CompTIA Security+ SY0-801 with lessons, labs, vocabulary and practice questions. For high school students and career changers.',
    eyebrow: 'For cybersecurity learners',
    h1: 'Learn cybersecurity free, from your first phishing email to Security+',
    lead: 'A clear path for beginners: learn how attacks work and how to stop them in AP Cybersecurity, understand networks in AP Networking, then prepare for the CompTIA Security+ SY0-801 certification.',
    ctas: '<a class="btn primary" href="../apcybersecurity/">Start with AP Cybersecurity</a><a class="btn" href="../securityplus/">Go to Security+</a>',
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">The path</span><h2>Three free courses, beginner to certified</h2><p>No experience needed. Each lesson has notes, a video, key vocabulary and practice questions with explanations.</p></div>
  <div class="grid">${[courseCards.cyber, courseCards.net, courseCards.sec].join('')}</div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">Popular topics</span><h2>Start with a topic</h2><p>Each topic page explains the idea in plain English and ends with practice questions and answers.</p></div>
  <div class="chips">${topics.map(([d, id, text]) => L(d, id, text)).join('')}</div>
</div></section>

<section class="block"><div class="wrap split">
  <div>
    <span class="eyebrow">Hands-on</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Labs, not just reading</h2>
    <ul class="checks">
      <li><b>11 AP Cybersecurity labs</b> and <b>11 Security+ labs</b> where you investigate logs, spot phishing and choose controls.</li>
      <li><b>4 AP Networking labs</b> built on real troubleshooting stories, plus two full practice exams.</li>
      <li><b>Vocabulary lists</b> for <a href="../apcybersecurity/vocabulary/">AP Cybersecurity</a> and <a href="../securityplus/vocabulary/">Security+</a> to review key terms fast.</li>
      <li><b>Video lessons</b> on the <a href="https://www.youtube.com/@cyberteaches" target="_blank" rel="noopener">CyberTeaches YouTube channel</a>.</li>
    </ul>
  </div>
  <a class="card" style="--c:var(--c-sec)" href="../academy/apcyber/"><span class="tag">For teachers</span><h3>AP Cybersecurity Classroom Edition</h3><p>Teaching a class? Hands-on challenges in every lesson, a Teacher Dashboard with lesson locks and progress, plus lesson plans, slides and classwork.</p><span class="go">Open the Classroom Edition →</span></a>
</div></section>`,
    faq: [
      ['Can I learn cybersecurity with no experience?', 'Yes. AP Cybersecurity starts from zero with everyday attacks like phishing and weak passwords, and builds up to networks, devices and cryptography.'],
      ['Is the Security+ course up to date?', 'Yes. It follows the CompTIA Security+ SY0-801 exam objectives across all five domains, including the AI and zero trust topics.'],
      ['Is it free?', 'The courses, labs and practice questions are free. The CompTIA Security+ exam itself is paid and booked through CompTIA.'],
      ['Who is it for?', 'High school students, college students, career changers and anyone who wants to understand how to stay safe online or start an IT or cybersecurity career.'],
    ],
  });

  // ---------- Search-phrase landing pages (2026-12-07) ----------
  // Pages for the words teachers, CTE programs, parents and students type into Google:
  // "CTE computer science curriculum", "ICT pathway curriculum", "free computer science curriculum for high school",
  // "high school cybersecurity curriculum", "middle school coding curriculum", "coding for kids and teens".
  // Each page has its own copy and FAQ (no copy-paste between pages), and links to the real courses.
  const rows = list => `<table class="path"><thead><tr><th>Course</th><th>Level</th><th>What students do</th></tr></thead><tbody>
      ${list.map(([href, name, lvl, what]) => `<tr><td><a href="../${href}">${name}</a></td><td>${lvl}</td><td>${what}</td></tr>`).join('\n      ')}
    </tbody></table>`;
  const curriculumLinks = `<div class="chips">
    <a href="../academy/lessons/">Rover Coding curriculum (28 lessons)</a><a href="../academy/python/lessons/">Python Quest curriculum (21 lessons)</a>
    <a href="../academy/apcsp/">AP CSP Classroom Edition</a><a href="../academy/apcyber/">AP Cybersecurity Classroom Edition</a>
    <a href="../academy/resources/">Lesson plans, slides and classwork</a><a href="../vocabulary/">Vocabulary lists</a></div>`;

  layout({
    slug: 'cte-curriculum/', crumb: 'CTE curriculum',
    title: 'CTE Computer Science and ICT Pathway Curriculum (Free) | CyberTeaches',
    desc: 'Free CTE curriculum for ICT, IT and computer science pathways: software development, cybersecurity and networking courses with lesson plans, labs, standards and certification prep.',
    eyebrow: 'CTE pathway curriculum',
    h1: 'CTE curriculum for ICT, information technology and computer science pathways',
    lead: 'Complete course sequences for Career Technical Education programs in Information and Communication Technologies (ICT), Information Technology and computer science. Introductory, concentrator and capstone courses with lesson plans, slides, labs, auto-graded practice and industry certification prep. Free during early access.',
    ctas: '<a class="btn primary" href="../cte/#pilot">Request a free district pilot</a><a class="btn" href="#sequences">See the course sequences</a>',
    shot: { src: 'img/landing/teacher-resources.webp', h: 982, href: '../academy/resources/', alt: 'Teacher resources with a lesson plan, slides and classwork for each lesson' },
    body: `
<section class="block" id="sequences"><div class="wrap">
  <div class="head"><span class="eyebrow">Course sequences</span><h2>Three CTE pathways, each in order from first course to capstone</h2><p>Use one course as an elective, or the whole sequence as a CTE program of study. Take the courses in the order shown. Pathways fit the Information Technology career cluster that states across the country use for CTE programs of study.</p></div>
  <h3 style="margin:8px 0 12px">1. Software and Systems Development pathway</h3>
  ${rows([
    ['academy/lessons/', '1. Rover Coding', 'Introductory (middle school or high school)', 'Block coding: loops, if / else, variables, functions and lists in 28 lessons.'],
    ['academy/python/lessons/', '2. Python Quest', 'Introductory', 'Real Python in 21 lessons: for and while loops, if / elif / else, variables and functions.'],
    ['app-builder/', '3. App Builder', 'Concentrator', 'Design, build and publish an app for a real problem. Includes a Congressional App Challenge track.'],
    ['academy/apcsp/', '4. AP Computer Science Principles Classroom Edition', 'Concentrator', 'The five Big Ideas, with hands-on challenges and a full practice exam.'],
    ['academy/apcsa/', '5. AP Computer Science A Classroom Edition (Java)', 'Capstone', 'Java objects, loops, classes, arrays and ArrayLists with two practice exams.'],
  ])}
  <h3 style="margin:26px 0 12px">2. Cybersecurity pathway (Networking, Information Support and Services)</h3>
  ${rows([
    ['academy/digcit/', '1. Digital Citizenship Classroom Edition', 'Introductory (middle school)', 'Online safety, privacy, strong passwords, phishing, kindness online and media literacy: the habits every later course builds on.'],
    ['academy/apcsp/', '2. AP Computer Science Principles Classroom Edition', 'Introductory', 'Data, algorithms, programming and how the Internet works: packets, protocols and IP addresses.'],
    ['academy/apnetworking/', '3. AP Networking Classroom Edition', 'Concentrator', 'Wi-Fi, IP addressing, routing and network troubleshooting with browser labs and practice exams.'],
    ['academy/apcyber/', '4. AP Cybersecurity Classroom Edition', 'Concentrator', 'Labs on social engineering, firewalls, logs, authentication and encryption, plus a cyber range and practice exams.'],
    ['securityplus/', '5. CompTIA Security+ prep (SY0-801)', 'Capstone', '27 lessons with labs and exam-style practice questions for an industry certification.'],
  ])}
  <h3 style="margin:26px 0 12px">3. Artificial Intelligence pathway (Software and Systems Development)</h3>
  ${rows([
    ['academy/aifound/', '1. AI Foundations Classroom Edition', 'Introductory (grades 6-12)', 'No-coding AI literacy: how AI learns from data, bias, generative AI and prompts, fact-checking, deepfakes, and using AI honestly and safely.'],
    ['academy/aiexplorers/', '2. AI Explorers Classroom Edition', 'Introductory (middle school)', 'How computers learn from examples, why good data matters, and how pictures become numbers.'],
    ['academy/python/lessons/', '3. Python Quest', 'Bridge', 'Real Python, needed for the next course.'],
    ['academy/aiolympiad/', '4. AI Olympiad Classroom Edition', 'Advanced', 'Python, data and the math behind machine learning, ready for USA AI Olympiad Round 1.'],
  ])}
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">What a CTE program needs</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Standards, credentials and data in one place</h2>
    <ul class="checks">
      <li><b>Standards-aligned lesson plans</b> with CSTA K-12 Computer Science Standards, CTE model curriculum standards (California ICT anchor and pathway standards today) and WIDA ELD standards.</li>
      <li><b>Industry certification prep</b> for CompTIA Security+ now, with more IT and Python credentials planned. Credentials count toward Perkins V program quality.</li>
      <li><b>Work-based skills:</b> debugging, testing, documentation, teamwork and app projects that fit SkillsUSA, FBLA, CyberPatriot and the Congressional App Challenge.</li>
      <li><b>Progress data</b> per student and lesson, with a CSV download for program reports.</li>
      <li><b>ELL and special-education supports:</b> word banks with Spanish, sentence frames, pictures and three levels (Easy, Medium, Hard) for different grades, ages or experience.</li>
    </ul>
    <p style="margin-top:22px"><a class="btn" href="../cte/">For CTE directors and districts</a></p>
  </div>
  <a class="shot" href="../academy/teacher.html"><img src="../img/home/teacher-dashboard.png" alt="Teacher Dashboard with class progress for every lesson" width="1280" height="580" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Look inside</span><h2>Read every lesson before you adopt it</h2><p>All course content, lesson plans and slides are open to preview. Teacher-only answer keys unlock with a free teacher account.</p></div>
  ${curriculumLinks}
</div></section>`,
    faq: [
      ['What is a CTE computer science pathway?', 'A CTE pathway is a sequence of two or more courses in one career area, from an introductory course to a capstone. CyberTeaches has sequences for software development, cybersecurity (with networking) and artificial intelligence that schools use as CTE programs of study.'],
      ['Does it fit our state CTE program?', 'Yes. The sequences fit the Information Technology career cluster used for CTE programs of study across the country. In California they map to the ICT sector pathways Software and Systems Development, Networking, and Information Support and Services. Tell us your state standards in the <a href="../cte/#pilot">pilot form</a>.'],
      ['Is there a cost for districts?', 'No. Every course and tool is free during early access, including district pilots.'],
      ['Can middle schools start the pathway?', 'Yes. Rover Coding and Python Quest are introductory courses that work well in middle school CTE wheels and exploratory classes.'],
    ],
  });

  layout({
    slug: 'computer-science-curriculum/', crumb: 'Computer science curriculum',
    title: 'Free Computer Science Curriculum for Middle and High School | CyberTeaches',
    desc: 'Free K-12 computer science curriculum for grades 6-12: block coding, Python, app design, AP CSP and AP CSA (Java) with lesson plans, slides, classwork and a teacher dashboard.',
    eyebrow: 'Computer science curriculum',
    h1: 'Free computer science curriculum for middle and high school',
    lead: 'A full CS program for grades 6 to 12, from a first block-coding puzzle to AP Computer Science A in Java. Every course runs in the browser, grades itself, and comes with teacher materials. Good for new CS teachers, intro to programming classes, electives, CTE programs and homeschools.',
    ctas: '<a class="btn primary" href="../academy/lessons/">Start with the free coding curriculum</a><a class="btn" href="../teachers/">How to set up a class</a>',
    shot: { src: 'img/home/academy-puzzle.png', h: 459, href: '../academy/lessons/', alt: 'A Rover Coding block coding puzzle' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Scope and sequence</span><h2>One sequence for grades 6 to 12</h2><p>Each course builds on the one before. Students can also start at any course that fits their experience.</p></div>
  ${rows([
    ['academy/lessons/', 'Rover Coding', 'Intro to programming', 'Block-based coding: sequences, loops, conditionals, variables, functions and lists.'],
    ['academy/python/lessons/', 'Python Quest', 'Intro to text coding', 'Python programming for beginners in an adventure game.'],
    ['app-builder/', 'App Builder', 'Project course', 'App design and development, user testing and publishing.'],
    ['academy/apcsp/', 'AP Computer Science Principles', 'AP', 'Creative development, data, algorithms and programming, computer systems and networks, impact of computing.'],
    ['apcsa/', 'AP Computer Science A', 'AP', 'Object-oriented programming in Java.'],
    ['academy/apcyber/', 'AP Cybersecurity', 'AP', 'How attacks work and how to defend people, networks, devices and data.'],
  ])}
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">For CS teachers</span><h2>Ready to teach, even if you are new to computer science</h2></div>
  <div class="grid">
    <div class="card"><h3>Lesson plans and slides</h3><p>Objectives, vocabulary, timing, common mistakes and CSTA standards for every coding lesson, with slides to project.</p></div>
    <div class="card"><h3>Classwork and answer keys</h3><p>Printable ELL-friendly classwork, Word copies for Google Classroom, and teacher-only answer keys.</p></div>
    <div class="card"><h3>Auto-graded practice</h3><p>Puzzles, challenges, quizzes and practice exams score themselves, and the Teacher Dashboard shows every student's progress.</p></div>
  </div>
  ${curriculumLinks}
</div></section>`,
    faq: [
      ['Is this a complete computer science curriculum?', 'Yes. It covers introductory programming (blocks and Python), app development, AP Computer Science Principles, AP Computer Science A and AP Cybersecurity, each with lessons, practice and teacher materials.'],
      ['Which standards does it follow?', 'Coding lesson plans list CSTA K-12 Computer Science Standards, CTE model curriculum standards and WIDA ELD standards. The AP courses follow the College Board course units.'],
      ['What programming languages do students learn?', 'Block-based coding first, then Python, pseudocode for AP CSP, and Java for AP CSA.'],
      ['Is it free?', 'Yes. All courses, lesson plans and the Teacher Dashboard are free.'],
    ],
  });

  layout({
    slug: 'cybersecurity-curriculum/', crumb: 'Cybersecurity curriculum',
    title: 'Free High School Cybersecurity Curriculum with Labs and Lesson Plans | CyberTeaches',
    desc: 'Free cybersecurity curriculum for high school: AP Cybersecurity lessons with hands-on labs, practice exams, Security+ prep, lesson plans, slides and a teacher dashboard.',
    eyebrow: 'Cybersecurity curriculum',
    h1: 'Free cybersecurity curriculum for high school, with labs',
    lead: 'Teach cybersecurity with hands-on labs students enjoy: spot phishing, set firewall rules, read logs, crack weak passwords and encrypt messages. From a first digital-safety lesson to AP Cybersecurity and CompTIA Security+ certification prep.',
    ctas: '<a class="btn primary" href="../academy/apcyber/">See the AP Cybersecurity curriculum</a><a class="btn" href="../apcybersecurity/exam/">Free practice exams</a>',
    shot: { src: 'img/home/teacher-dashboard.png', h: 544, href: '../academy/apcyber/', alt: 'Teacher Dashboard showing class progress in the cybersecurity course' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Courses</span><h2>A cybersecurity sequence for grades 9 to 12</h2></div>
  ${rows([
    ['learn-cybersecurity/', 'Cybersecurity basics', 'Intro', 'Online safety, phishing, strong passwords, MFA and safe Wi-Fi.'],
    ['academy/apcyber/', 'AP Cybersecurity Classroom Edition', 'AP / CTE concentrator', '24 lessons in 5 units: social engineering, physical security, networks, devices, data and applications.'],
    ['apcybersecurity/exam/', 'AP Cybersecurity practice exams', 'Test prep', 'Two full-length practice exams with scenario sets and free-response questions.'],
    ['apcybersecurity/cyber-range/', 'Cyber range guide', 'Labs', 'What a cyber range is, safe free practice ranges for classes, and setup tips for teachers.'],
    ['securityplus/', 'CompTIA Security+ prep', 'Certification', 'SY0-801 exam prep in 27 lessons with labs and practice questions.'],
  ])}
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">Hands-on</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Cyber labs that run in the browser</h2>
    <ul class="checks">
      <li><b>Phishing and fake login pages:</b> find the clues in emails, links and websites.</li>
      <li><b>Firewalls and network segmentation:</b> write rules that block attacks and let good traffic through.</li>
      <li><b>Log analysis:</b> read authentication and web logs to detect attacks.</li>
      <li><b>Passwords, MFA and encryption:</b> see why weak passwords fall and how keys protect data.</li>
      <li><b>No installs:</b> everything works on school Chromebooks, with nothing for IT to set up.</li>
    </ul>
  </div>
  <a class="shot" href="../academy/resources/apcyber/"><img src="../img/landing/teacher-resources.webp" alt="AP Cybersecurity lesson plans, slides and classwork" width="1200" height="982" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Free study tools</span><h2>Lessons, vocabulary and practice</h2></div>
  <div class="chips"><a href="../apcybersecurity/lessons/">AP Cybersecurity lessons</a><a href="../apcybersecurity/vocabulary/">AP Cybersecurity vocabulary</a><a href="../securityplus/lessons/">Security+ lessons</a><a href="../academy/resources/apcyber/">Lesson plans and slides</a><a href="../cte-curriculum/">CTE cybersecurity pathway</a></div>
</div></section>`,
    faq: [
      ['Is there a free AP Cybersecurity curriculum?', 'Yes. The AP Cybersecurity Classroom Edition is a free full course with 24 lessons, labs, lesson plans, slides, classwork and a Teacher Dashboard.'],
      ['Do I need a cybersecurity background to teach it?', 'No. Lessons explain each idea for students, labs check their work, and lesson plans include teacher notes and answer keys.'],
      ['Is it safe to run on a school network?', 'Yes. All labs are simulations in the browser. Students never attack real systems.'],
      ['Can it be part of a CTE cybersecurity pathway?', 'Yes. See the <a href="../cte-curriculum/">CTE pathway curriculum</a>: basics, then AP Cybersecurity, then CompTIA Security+ prep.'],
    ],
  });

  layout({
    slug: 'middle-school-coding/', crumb: 'Middle school coding',
    title: 'Free Middle School Coding Curriculum and Coding Games | CyberTeaches',
    desc: 'Free coding curriculum for middle school: block coding puzzles, Python for beginners and app design, with lesson plans, slides, ELL-friendly classwork and class games. No installs.',
    eyebrow: 'Middle school coding',
    h1: 'Free coding curriculum for middle school',
    lead: 'Middle schoolers learn to code by playing: they drive a rover with blocks, then type real Python in a jungle temple adventure. Teachers get lesson plans, slides, classwork and a live dashboard. Lessons 1 to 6 work right now with no account.',
    ctas: '<a class="btn primary" href="../academy/">Try the first lesson free</a><a class="btn" href="../academy/lessons/">See all 28 lessons</a>',
    shot: { src: 'img/home/academy-puzzle.png', h: 459, href: '../academy/', alt: 'Middle school students drag blocks to drive a rover' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Courses</span><h2>From blocks to Python</h2></div>
  <div class="grid">${[courseCards.rover, courseCards.python, courseCards.app].join('')}<a class="card" style="--c:var(--c-acad)" href="../academy/aiexplorers/"><span class="tag">Artificial intelligence · New</span><h3>AI Explorers</h3><p>How AI really works: learning from examples, good and fair data, and how computers turn pictures into numbers. No coding needed to start. Unit 1 is free.</p><span class="go">Explore AI →</span></a><a class="card" style="--c:var(--c-cyber)" href="../academy/digcit/"><span class="tag">Digital citizenship · New</span><h3>Digital Citizenship</h3><p>Online safety, privacy, strong passwords, spotting scams, kindness online and checking what is real. Interactive challenges, lesson plans and ELL-friendly classwork. Unit 1 is free.</p><span class="go">Be safe and smart online →</span></a></div>
</div></section>

<section class="block alt"><div class="wrap split">
  <div>
    <span class="eyebrow">Made for middle school</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Works for a 6-week wheel, a semester elective or a full year</h2>
    <ul class="checks">
      <li><b>Short lessons</b> of 10 puzzles each, so one lesson fits one class period.</li>
      <li><b>Three levels</b> (Easy, Medium, Hard) for different grades, ages or experience in the same room.</li>
      <li><b>English learners welcome:</b> word banks with Spanish, sentence frames, pictures and an "Explain in my language" button.</li>
      <li><b>Games students ask for:</b> Quiz Battle, coding Duels, Flag Race, class leaderboards and rank badges.</li>
      <li><b>Unit certificates</b> students can print or share with family.</li>
    </ul>
  </div>
  <a class="shot" href="../academy/python/"><img src="../img/landing/python-quest.webp" alt="Python Quest: Python code moves an explorer" width="1200" height="750" loading="lazy"></a>
</div></section>

<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">Topics</span><h2>Computer science concepts students learn</h2></div>
  <div class="chips"><a href="../academy/lessons/lesson-1-repeat-and-collect/">Loops</a><a href="../academy/lessons/lesson-4-repeat-until/">Repeat until</a><a href="../academy/lessons/lesson-7-if-statements-tank-battle/">If statements</a><a href="../academy/lessons/lesson-11-if-else/">If / else</a><a href="../academy/lessons/lesson-14-variables/">Variables</a><a href="../academy/lessons/lesson-17-functions/">Functions</a><a href="../academy/lessons/lesson-21-and-or-not/">And, or, not</a><a href="../academy/lessons/lesson-26-lists/">Lists</a><a href="../academy/python/lessons/lesson-4-loops/">Python for loops</a><a href="../academy/python/lessons/lesson-19-your-own-commands/">Python functions</a></div>
</div></section>`,
    faq: [
      ['What is the best way to teach coding in middle school?', 'Start with block coding so students learn the ideas (loops, if / else, variables) without typing errors, then move to a text language like Python. Rover Coding and Python Quest follow that order.'],
      ['Do students need accounts?', 'Not to start: Rover Coding Lessons 1 to 6 and Python Quest Unit 1 are open to everyone. Teachers can make usernames and passwords for students who do not have email.'],
      ['Does it work on Chromebooks and iPads?', 'Yes. It runs in any modern browser, with nothing to install.'],
      ['Is it free?', 'Yes, for teachers, students and families.'],
    ],
  });

  layout({
    slug: 'coding-for-kids/', crumb: 'Coding for kids and teens',
    title: 'Free Coding for Kids and Teens (Ages 11-18): Games and Lessons | CyberTeaches',
    desc: 'Free coding lessons for kids and teens ages 11 to 18: block coding games, Python for beginners, app building and cybersecurity. Self-paced at home, with free self-study courses and no account needed.',
    eyebrow: 'For parents',
    h1: 'Free coding for kids and teens, at home or at school',
    lead: 'Online coding games and lessons for ages 11 to 18 that kids actually want to play. They start with block puzzles, move to real Python, and can go all the way to AP courses. At home they use our free self-study courses, with no account needed, and you do not need to know how to code.',
    ctas: '<a class="btn primary" href="../academy/">Play Lessons 1-6 free</a><a class="btn" href="../homeschool/#path">See the self-study courses</a>',
    shot: { src: 'img/landing/python-quest.webp', h: 750, href: '../academy/python/', alt: 'A teen writes Python to move an explorer through a jungle temple' },
    body: `
<section class="block"><div class="wrap">
  <div class="head"><span class="eyebrow">By age and experience</span><h2>Where should my child start?</h2></div>
  ${rows([
    ['academy/lessons/', 'Rover Coding', 'New to coding (about ages 11 to 14)', 'Drag-and-drop block coding puzzles with a rover and tank battles. Easy, Medium and Hard levels.'],
    ['academy/python/lessons/', 'Python Quest', 'Ready to type code', 'Real Python in an adventure game, with hints and friendly error messages.'],
    ['app-builder/', 'App Builder', 'Likes making things', 'Plan, design and build a real app.'],
    ['learn-cybersecurity/', 'Cybersecurity basics', 'Curious about hacking and safety', 'How phishing, passwords and attacks work, and how to stay safe online.'],
    ['apcsp/', 'AP courses', 'High schoolers aiming for college credit', 'AP CSP, AP CSA (Java) and AP Cybersecurity with practice exams.'],
  ])}
</div></section>

<section class="block alt"><div class="wrap">
  <div class="head"><span class="eyebrow">Why parents choose it</span><h2>Screen time that builds real skills</h2></div>
  <div class="grid">
    <div class="card"><h3>Free and ad-free</h3><p>No ads, no in-app purchases and no selling data. Lessons 1 to 6 work without an account.</p></div>
    <div class="card"><h3>Self-paced</h3><p>Each lesson teaches itself with pictures, demos and hints, and checks the work. Kids earn stars, ranks and certificates.</p></div>
    <div class="card"><h3>No sign-up needed</h3><p>The self-study courses open right away. Kids can sign in with Google to keep their progress on any computer.</p></div>
  </div>
  <p style="margin-top:18px">Homeschooling? See the <a href="../homeschool/">homeschool computer science curriculum</a> and the <a href="../homeschool/#path">suggested course path</a>.</p>
</div></section>`,
    faq: [
      ['What age is good to start coding?', 'CyberTeaches is made for ages 11 to 18 (grades 6 to 12). Younger beginners who read well can try Rover Coding on the Easy level.'],
      ['Is it really free?', 'Yes. There are no fees, ads or in-app purchases. Optional companion books are sold separately.'],
      ['Do I need a parent account?', 'No. Parent and homeschool dashboard accounts are not available, because we cannot verify family accounts. At home, kids use the free self-study courses and the free lessons, which need no account.'],
      ['Is it safe for kids?', 'Yes. There is no chat with strangers and no ads, and we collect no personal information from children who play without an account. Read the <a href="../privacy/">privacy policy</a>.'],
      ['Do they learn a real programming language?', 'Yes. After block coding, kids type real Python in Python Quest, and older students can learn Java in AP CSA.'],
    ],
  });

  // ---------- Vocabulary hub ----------
  layout({
    slug: 'vocabulary/', crumb: 'Vocabulary',
    title: 'Computer Science and Cybersecurity Vocabulary Lists with Definitions | CyberTeaches',
    desc: `Free vocabulary lists with plain-English definitions: ${vocabHub.map(v => `${v.termCount} ${v.course.short}`).join(', ')} terms. Word walls and study lists for students and teachers.`,
    eyebrow: 'Study lists',
    h1: 'Computer science and cybersecurity vocabulary',
    lead: 'Every key term from every CyberTeaches course, with a short definition and a link to the lesson that teaches it. Use them for word walls, flashcards or test review.',
    ctas: vocabHub.map((v, i) => `<a class="btn${i ? '' : ' primary'}" href="../${v.url}">${esc(v.course.short)}</a>`).join(''),
    body: `
<section class="block"><div class="wrap">
  <div class="grid two">${vocabHub.map(v => `<a class="card" href="../${v.url}"><span class="tag">${v.termCount} terms</span><h3>${esc(v.course.short)} vocabulary</h3><p>${v.sample.map(esc).join(', ')} and more.</p><span class="go">See all ${v.termCount} terms →</span></a>`).join('')}</div>
  <p class="note" style="margin-top:20px">Teaching block coding? Each Rover Coding lesson plan in <a href="../academy/resources/">teacher resources</a> has its own vocabulary list in English and Spanish.</p>
</div></section>`,
  });

  // ---------- About, Privacy, Terms, Accessibility (plain-language policy pages for schools, districts and grants) ----------
  // Contact form topics: [group, [[key, label], ...]]. The key lets a link pick the topic: /about/?topic=bug#contact
  // (the help chat guide and other pages use these). The label is saved as role "Contact: <label>" and is the email subject.
  const CONTACT_TOPICS = [
    ['Help with the site', [['support', 'Technical support (something is not working)'], ['bug', 'Report a bug or a wrong answer'], ['account', 'Account or sign-in help'], ['accessibility', 'Accessibility problem']]],
    ['Teaching', [['teacher', 'Teacher access or class help'], ['resources', 'Teacher resources (slides, classwork, lesson plans, answer keys)'], ['courses', 'Question about a course or lesson'], ['pilot', 'School or district pilot'], ['parent', 'Parent or homeschool question']]],
    ['Privacy', [['privacy', 'Privacy or student data'], ['delete', 'Delete or see my information']]],
    ['Other', [['grant', 'Grant or partnership'], ['idea', 'Idea or feedback'], ['general', 'General question'], ['other', 'Something else']]],
  ];
  const contactLink = '<a href="../about/#contact">contact form</a>';
  const policyHero = (eyebrow, h1, lead, date = POLICY_DATE) => ({ eyebrow, h1, lead: lead + `</p><p class="updated">Last updated ${date}`, ctas: '' });
  const prose = (inner, cls = '') => `<section class="block${cls}"><div class="wrap"><div class="prose">${inner}</div></div></section>`;

  // About + contact form. The form reuses the CTE pilot request collection (pilotRequests) so no rules change is needed:
  // role = "Contact: <topic>", district = school or organization ("Not given" when blank), state = "".
  layout({
    slug: 'about/', crumb: 'About',
    title: 'About CyberTeaches: Free Computer Science and Cybersecurity Courses Made by a Teacher',
    desc: 'CyberTeaches is a free computer science and cybersecurity learning site for grades 6 to 12, built by a California computer science and CTE teacher. Mission, courses, standards, privacy and contact.',
    ...policyHero('About us', 'Made by a teacher, free for every student', 'CyberTeaches gives middle and high school students a clear path from their first block of code to AP courses and industry certifications, with everything a teacher needs to run the class.'),
    body: prose(`
  <h2 style="margin-top:0">Our mission</h2>
  <p>Every student should be able to learn computer science and cybersecurity, no matter which school they attend or what their family can pay. CyberTeaches makes ready-to-teach courses that are free for students and simple for teachers to start, so schools without a CS specialist can still offer a real pathway into technology careers.</p>
  <h2>Who builds CyberTeaches</h2>
  <p>CyberTeaches was founded by ${OPERATOR === 'Kevin Wellborn' ? 'Kevin Wellborn' : `Kevin Wellborn (${esc(OPERATOR)})`}, a computer science and Career Technical Education (CTE) teacher in California. He is the author of study guides for AP Cybersecurity, AP Computer Science Principles and CompTIA Security+, and he writes every lesson, puzzle and practice question on the site. Lessons are tried in his own classroom first and improved from what students actually do.</p>
  <h2>What is on the site</h2>
  <ul>
    <li><a href="../academy/">Rover Coding</a>: block coding with 28 lessons and 840 puzzles at Easy, Medium and Hard levels for different grades, ages or experience.</li>
    <li><a href="../academy/python/">Python Quest</a>: 21 lessons of real Python in a story adventure.</li>
    <li><a href="../app-builder/">App Builder</a>, <a href="../apcsp/">AP Computer Science Principles</a> and <a href="../apcsa/">AP Computer Science A</a>.</li>
    <li><a href="../apcybersecurity/">AP Cybersecurity</a>, <a href="../networking/">AP Networking</a> and <a href="../securityplus/">CompTIA Security+</a> prep.</li>
    <li>For teachers: a <a href="../academy/teacher.html">Teacher Dashboard</a>, class codes, student logins without email, lesson plans, slides, classwork with English learner supports, unit reviews, Quiz Battle and certificates.</li>
  </ul>
  <h2>Standards</h2>
  <p>Lesson plans list the CSTA K-12 Computer Science Standards, the California CTE Model Curriculum Standards for the Information and Communication Technologies sector, and WIDA English Language Development Standards. Classwork includes word banks, sentence frames and pictures for English learners. See <a href="../cte/">CyberTeaches for CTE programs</a>.</p>
  <h2>Free for students</h2>
  <p>Students never pay to learn on CyberTeaches. There are no ads on the site, and student information is never sold. Read the <a href="../privacy/">privacy policy</a>, <a href="../terms/">terms of use</a> and <a href="../accessibility/">accessibility statement</a>.</p>
`) + `
<section class="block alt" id="contact"><div class="wrap split top">
  <div>
    <span class="eyebrow">Contact</span>
    <h2 style="font-size:clamp(26px,3.2vw,34px);margin-top:6px">Questions? Contact CyberTeaches</h2>
    <p>Ask CyberTeaches about anything: technical support, teacher resources, a bug or a wrong answer, signing in, classes, pilots, privacy or something else. We reply by email, usually within two school days.</p>
    <ul class="checks"><li>Reporting a problem? Tell us the page or lesson, what you did and what happened.</li><li>Schools and districts asking for a pilot can also use the <a href="../cte/#pilot">pilot form</a>.</li><li>Parents and students: you can ask us to show or delete the information we keep about you.</li><li>Quick question about how the site works? Try the <b>Help</b> button at the bottom of any page first.</li></ul>
  </div>
  <form class="pilot" id="contactForm" novalidate>
    <label>Your name<input name="name" required maxlength="80" autocomplete="name"></label>
    <label>Email<input name="email" type="email" required maxlength="120" autocomplete="email"></label>
    <label>What is it about?<select name="topic" required><option value="">Choose a topic</option>${CONTACT_TOPICS.map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(([k, t]) => `<option data-k="${k}">${esc(t)}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <label>School, district or organization (optional)<input name="org" maxlength="120" autocomplete="organization"></label>
    <label>Page, lesson or course (optional)<input name="page" maxlength="200" placeholder="For example: Rover Coding Lesson 5, Hard"></label>
    <label>Message<textarea name="message" rows="5" required maxlength="1000"></textarea></label>
    <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn primary" id="contactGo">Send message</button>
    <p class="formmsg" id="contactMsg" role="status"></p>
    <p class="note" style="margin:0">Please don't include a student's grades or other private records. We use your message only to reply.</p>
  </form>
</div></section>
<script>
(function(){
  var f = document.getElementById('contactForm'), msg = document.getElementById('contactMsg'), go = document.getElementById('contactGo');
  // Pick the topic from the link, e.g. /about/?topic=bug#contact (keys in CONTACT_TOPICS in tools/build-landing-pages.js).
  var want = (location.search.match(/[?&]topic=([a-z-]+)/) || [])[1];
  if (want) [].forEach.call(f.topic.options, function(o){ if (o.getAttribute('data-k') === want) f.topic.value = o.value });
  var URL = 'https://firestore.googleapis.com/v1/projects/cyberteaches-c7316/databases/(default)/documents/pilotRequests?key=AIzaSyA5Hcf67w1ePvj8OY3p-8GO_AxnM93Glj8';
  f.addEventListener('submit', function(e){
    e.preventDefault();
    if (f.website.value) return; // bots fill the hidden field
    var bad = ['name', 'email', 'topic', 'message'].filter(function(k){ return !f[k].value.trim() || !f[k].checkValidity() });
    if (bad.length){ msg.className = 'formmsg err'; msg.textContent = 'Please fill in your name, a valid email, a topic and your message.'; f[bad[0]].focus(); return }
    var s = function(v){ return { stringValue: String(v).trim() } };
    var body = { fields: { name: s(f.name.value), email: s(f.email.value), role: s('Contact: ' + f.topic.value), district: s(f.org.value.trim() || 'Not given'),
      state: s(''), message: s((f.page.value.trim() ? 'Page: ' + f.page.value.trim() + '\\n\\n' : '') + f.message.value), at: s(new Date().toISOString()) } };
    go.disabled = true; msg.className = 'formmsg'; msg.textContent = 'Sending…';
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function(r){ if (!r.ok) throw new Error(r.status); var t = f.topic.value; f.reset(); msg.className = 'formmsg ok'; msg.textContent = 'Thank you! Your message was sent to CyberTeaches. We will reply by email, usually within two school days.'; if (window.gtag) gtag('event', 'contact_message', { topic: t }) })
      .catch(function(){ msg.className = 'formmsg err'; msg.textContent = 'Sorry, the message did not go through. Please try again in a minute.' })
      .then(function(){ go.disabled = false });
  });
})();
</script>`,
  });

  // Privacy policy.
  const privToc = [['summary', 'Summary'], ['collect', 'What we collect'], ['use', 'How we use it'], ['never', 'What we never do'], ['see', 'Who can see it'], ['providers', 'Service providers'],
    ['security', 'Security'], ['keep', 'Keeping and deleting'], ['coppa', 'Children under 13 (COPPA)'], ['ferpa', 'Schools (FERPA)'], ['california', 'California'], ['rights', 'Your choices'], ['changes', 'Changes'], ['contact', 'Contact']];
  layout({
    slug: 'privacy/', crumb: 'Privacy policy',
    title: 'Privacy Policy and Student Data Privacy | CyberTeaches',
    desc: 'How CyberTeaches protects student data: what we collect, who can see it, no ads and no selling data, and our COPPA, FERPA and California student privacy (SOPIPA, AB 1584) commitments.',
    ...policyHero('Privacy policy', 'Privacy policy and student data', `This plain-language policy explains what information CyberTeaches (cyberteaches.com), run by ${esc(OPERATOR)}, collects, why, and how we protect it. It applies to the whole site, including the Teacher Dashboard and every course.`, PRIVACY_DATE),
    body: prose(`
  <nav class="toc" aria-label="On this page">${privToc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
  <div class="tldr" id="summary" style="margin-top:22px"><h2>The short version</h2><ul>
    <li>Students can use most of the site without an account. Nothing personal is collected then.</li>
    <li>When students sign in, we keep only what the courses need: a name, a sign-in, the class they joined and their progress.</li>
    <li>A student's work is seen only by the student, their teacher and, for support, the site administrator. Classmates see only a short name and stars on the class leaderboard.</li>
    <li>No ads. We never sell or rent student information, and we never use it for advertising or to build profiles.</li>
    <li>Site analytics never receive names, emails or student IDs, and advertising features are turned off.</li>
    <li>Schools stay in control of student records. Teachers can remove students, and anyone can ask us to delete their information.</li>
  </ul></div>

  <h2 id="collect">What we collect</h2>
  <h3>Everyone, without an account</h3>
  <ul>
    <li><b>Progress on your own device.</b> Lessons played without signing in are saved in your browser (local storage), not on our servers.</li>
    <li><b>Anonymous usage statistics.</b> Google Analytics 4 counts page views, the type of device and browser, and approximate region (city or country), so we know which lessons are used. Google signals and ad personalization are turned off, and we never send names, emails, usernames or student IDs.</li>
    <li><b>Help chat questions.</b> If you use the "Help" chat bubble, your question and the chat so far are sent to our server and to Anthropic's Claude AI to write the answer. We remove email addresses and phone numbers first, and we don't save the questions or answers. To stop misuse we keep only a daily question count under a scrambled code made from your connection, not your IP address itself. The chat can't see your account or progress. Please don't type names, passwords or private information in it.</li>
    <li><b>AI feedback and helpers.</b> If you click an AI button, such as "Get AI feedback" on a practice exam answer or "Ask the AI coach" on a puzzle, the text you wrote (or your puzzle program) is sent to our server and to Anthropic's Claude AI to write the feedback, the same way as the help chat: email addresses and phone numbers are removed first, nothing you wrote or the feedback is saved, and we keep only daily counts under a scrambled code. Nothing is sent unless you click the button. "Explain in my language" sends only which puzzle it is and the language you pick (remembered in your browser), nothing you wrote.</li>
    <li><b>Written quiz answers.</b> Some review quizzes have short written answers. If your teacher grades them with the AI coach, your answers (with email addresses and phone numbers removed) are sent to Anthropic's Claude AI to suggest a score and feedback. The score and feedback are saved with your quiz so you and your teacher can see them, and your teacher can change them.</li>
    <li><b>Teacher helper.</b> Approved teachers can ask the AI for practice questions or a sub plan for a lesson. Only the lesson they pick and an optional short note are sent to Anthropic's Claude AI; no student information is sent, and nothing is saved.</li>
  </ul>
  <h3>Students who sign in</h3>
  <ul>
    <li><b>Sign-in.</b> Either a Google account (we receive the name, email address and an account ID from Google; we recommend school accounts), or a username and password that the teacher creates. Teacher-made logins need no email address.</li>
    <li><b>Class.</b> The class code and class name the student joined. A student is in one class at a time.</li>
    <li><b>Learning progress.</b> Stars and puzzles solved, saved programs and code, review quiz scores, ranks, certificates earned, and results of class games (Duel, Flag Race, tournaments and Quiz Battle nicknames and answers).</li>
  </ul>
  <h3>Teachers</h3>
  <ul>
    <li>Name, email, school, school website and an optional note when asking for teacher access, and the date access was approved.</li>
    <li>The classes a teacher creates, their settings (such as lesson locks and levels), and the student usernames and passwords the teacher creates. The teacher can see those passwords so they can help students sign in.</li>
  </ul>
  <h3>Certificates</h3>
  <p>Some certificates have a QR code. When a student makes one, we store the name printed on it, the course and unit, and the date, so anyone who scans the code can check that it is real. A student or teacher can ask us to remove a certificate record at any time.</p>
  <h3>Forms</h3>
  <p>The <a href="../cte/#pilot">district pilot form</a> and the ${contactLink} collect a name, email, role or topic, organization and message, used only to reply.</p>
  <p>The Congressional Award Tracker has <a href="../award-tracker/privacy.html">its own privacy notice</a>.</p>

  <h2 id="use">How we use information</h2>
  <ul>
    <li>To run the courses: save progress, show the class leaderboard, unlock lessons, give certificates and run class games.</li>
    <li>To let teachers see their own students' progress and scores.</li>
    <li>To approve teacher accounts and email teachers about their request.</li>
    <li>To keep the site secure, fix problems and improve lessons.</li>
    <li>To report total numbers (for example, how many teachers, classes, students and puzzles solved each month) to schools, partners and grant funders. These totals never include names or anything that identifies a student.</li>
  </ul>

  <h2 id="never">What we never do</h2>
  <ul>
    <li>We never sell, rent or trade student or teacher information.</li>
    <li>We show no ads and never use student information for targeted advertising.</li>
    <li>We never build a profile of a student for any purpose other than their schoolwork on CyberTeaches.</li>
    <li>We never use student information to train artificial intelligence models.</li>
    <li>We never share student information with anyone except as described in this policy.</li>
  </ul>

  <h2 id="see">Who can see student information</h2>
  <table><thead><tr><th>Who</th><th>What they can see</th></tr></thead><tbody>
    <tr><td>The student</td><td>Their own progress, code and scores.</td></tr>
    <tr><td>The student's teacher</td><td>The class roster, each student's progress and scores, and the logins the teacher created.</td></tr>
    <tr><td>Classmates</td><td>A short name, stars and wins on the class leaderboard and in class games.</td></tr>
    <tr><td>Site administrator</td><td>Account records, only to support teachers, keep the site secure and count totals.</td></tr>
    <tr><td>Anyone with a certificate's QR link</td><td>The name, course, unit and date on that one certificate.</td></tr>
  </tbody></table>
  <p>We may disclose information if the law requires it (for example, a valid court order), or to protect the safety of a student or the security of the site. If we ever pass CyberTeaches to a new operator, this policy and its promises go with the data, and we will tell teachers first.</p>

  <h2 id="providers">Service providers</h2>
  <p>We use a few trusted services to run the site. They process information only to provide their service to us.</p>
  <ul>
    <li><b>Google Firebase</b> (Google Cloud): sign-in, the database for progress and classes, and server functions.</li>
    <li><b>Google Analytics 4</b>: anonymous usage statistics as described above.</li>
    <li><b>GitHub Pages</b>: hosts the site's pages. Like any web host, it receives your IP address when pages load.</li>
    <li><b>Gmail</b>: sends emails about teacher access requests and family accounts (for example, the parent's email confirmation link).</li>
    <li><b>Anthropic</b> (Claude API): writes the help chat's answers and the AI feedback. It receives only the text you send, does not use it to train its AI models, and keeps it for a short time for safety checks.</li>
    <li><b>YouTube</b>: lesson videos play in privacy-enhanced mode (youtube-nocookie.com). <b>Google Fonts</b> serves the site's fonts.</li>
  </ul>

  <h2 id="security">How we protect information</h2>
  <ul>
    <li>Every page and connection uses HTTPS encryption.</li>
    <li>Database security rules let each person read only what they are allowed to (a student their own work, a teacher their own classes).</li>
    <li>Passwords for Google accounts are never seen by us. Answer keys for teachers are encrypted.</li>
    <li>We collect as little as possible and keep the number of people with administrator access to one.</li>
  </ul>
  <p>If a breach ever exposes personal information, we will notify the affected schools, teachers, students and parents without unreasonable delay, as California law requires.</p>

  <h2 id="keep">Keeping and deleting information</h2>
  <ul>
    <li>We keep a student's progress while their account is in use so they can continue where they left off.</li>
    <li>A teacher can remove a student from a class at any time, which deletes the class copy of their progress and any login the teacher created.</li>
    <li>Students, parents, teachers and schools can ask us to delete an account and its progress with the ${contactLink}. We delete it within 30 days and confirm in writing when a school asks.</li>
    <li>When a school or district stops using CyberTeaches, we delete its students' information on request and can certify the deletion.</li>
  </ul>

  <h2 id="coppa">Children under 13 (COPPA)</h2>
  <p>CyberTeaches is made for students in grades 6 to 12, and some are under 13. We follow the Children's Online Privacy Protection Act (COPPA):</p>
  <ul>
    <li>Children can use most lessons without an account, and we collect no personal information from them then.</li>
    <li>When a school uses CyberTeaches, the school may give consent on behalf of parents for this educational use only. Teachers should use CyberTeaches according to their school's policies.</li>
    <li>Outside school (for example, homeschool), a parent or guardian should create or supervise a child's sign-in. On the <a href="../academy/family/">Family Dashboard</a>, the parent registers with their own email, confirms it, and makes a username and password for each child. Children give no email address. We keep the parent's answers on the registration form (name, email, state, number of children, grades and the courses they are interested in) to run the account, to count which courses families want, and to write to the parent about their account. We don't share them or use them for ads.</li>
    <li>We collect only what is needed for the activity, and we never require a child to give more information to play.</li>
    <li>Parents can review their child's information, ask us to delete it, or stop further collection, through the school or the ${contactLink}.</li>
  </ul>

  <h2 id="ferpa">Schools and student records (FERPA)</h2>
  <p>When a school uses CyberTeaches, student progress may be part of the student's education records under the Family Educational Rights and Privacy Act (FERPA). For that information:</p>
  <ul>
    <li>We act as a "school official" with a legitimate educational interest, under the school's direct control over how the records are used.</li>
    <li>The records belong to the school. We use them only to provide CyberTeaches to that school and never re-disclose them except as the school directs or the law requires.</li>
    <li>We help schools answer parent and eligible student requests to see or correct records.</li>
  </ul>
  <p>Districts can ask for a data privacy agreement with the ${contactLink}.</p>

  <h2 id="california">California student privacy</h2>
  <p>CyberTeaches is run from California and follows the state's student privacy laws.</p>
  <ul>
    <li><b>Student Online Personal Information Protection Act (SOPIPA, Business and Professions Code 22584).</b> We do not use student information for targeted advertising, do not build profiles except for K-12 school purposes, do not sell student information, keep reasonable security, and delete student information when a school or district asks.</li>
    <li><b>AB 1584 (Education Code 49073.1).</b> Pupil records stay the property and under the control of the local education agency. Students keep ownership of the programs and other work they create and can ask for a copy. Parents, guardians and students can review and correct records through their school. We do not use pupil records for anything other than providing CyberTeaches, we notify affected parties of a breach, and we delete and certify deletion when the school's use ends.</li>
    <li><b>California Online Privacy Protection Act (CalOPPA).</b> We do not track visitors across other websites, so we treat browsers the same whether or not they send a Do Not Track or Global Privacy Control signal.</li>
  </ul>

  <h2 id="rights">Your choices</h2>
  <ul>
    <li>Use lessons without an account, or sign in with a teacher-made username that needs no email.</li>
    <li>Ask to see, correct, download or delete your information with the ${contactLink}.</li>
    <li>Block or opt out of Google Analytics with your browser settings or Google's opt-out add-on; the site works the same.</li>
  </ul>

  <h2 id="changes">Changes to this policy</h2>
  <p>When we change this policy, we update the date at the top. We will not make a change that uses student information in a new way without first telling teachers and, where the law requires, getting consent.</p>

  <h2 id="contact">Contact</h2>
  <p>Questions or requests about privacy go to ${esc(OPERATOR)}, CyberTeaches, California, through the ${contactLink}. We reply by email, usually within two school days.</p>
`),
  });

  // Terms of use.
  layout({
    slug: 'terms/', crumb: 'Terms of use',
    title: 'Terms of Use | CyberTeaches',
    desc: 'The plain-language terms for using CyberTeaches: free courses for students, teacher accounts, how materials may be shared, acceptable use and our responsibilities.',
    ...policyHero('Terms of use', 'Terms of use', `These plain-language terms are the rules for using CyberTeaches (cyberteaches.com), run by ${esc(OPERATOR)}. By using the site you agree to them. If you use it for a school, you agree on behalf of your school as allowed by your school's policies.`),
    body: prose(`
  <h2 style="margin-top:0">1. The service</h2>
  <p>CyberTeaches offers free online computer science and cybersecurity courses, games and teacher materials for students in grades 6 to 12 and their teachers. Students never pay to learn on CyberTeaches. Optional paid services for schools, such as district support, may be offered in the future, and we will describe them clearly before anyone is asked to pay.</p>
  <h2>2. Accounts</h2>
  <ul>
    <li><b>Students</b> can play many lessons without an account, sign in with a Google account, or use a username and password from their teacher. Students under 13 should use CyberTeaches through their school or with a parent's permission. See the <a href="../privacy/#coppa">privacy policy</a>.</li>
    <li><b>Teachers</b> ask for access, and we approve real teachers. Teachers should add only students they teach, follow their school's rules for online tools, and keep student passwords private.</li>
    <li>Keep your sign-in safe and tell us through the ${contactLink} if you think someone else used your account.</li>
  </ul>
  <h2>3. Using the site the right way</h2>
  <p>Please don't:</p>
  <ul>
    <li>try to break, overload or get around the security of the site, or read other people's data;</li>
    <li>use cybersecurity skills from the lessons on any system you don't own or don't have permission to test (practice labs on CyberTeaches are the safe place for that);</li>
    <li>bully, harass or post anything hurtful in names, messages or class games;</li>
    <li>pretend to be a teacher or someone else;</li>
    <li>copy the site to sell it, or share teacher answer keys with students.</li>
  </ul>
  <p>We may remove content or pause an account that breaks these rules, and we will tell the teacher when a student account is involved.</p>
  <h2>4. Our materials</h2>
  <ul>
    <li>Lessons, puzzles, questions, slides, lesson plans, classwork, games and the CyberTeaches name and logo belong to ${esc(OPERATOR)}.</li>
    <li>Teachers, students and families may use, print and share the materials with their own students and classes for free, non-commercial teaching. Please keep the CyberTeaches name on them.</li>
    <li>Please don't sell the materials, post answer keys publicly, or republish large parts of the site without written permission.</li>
  </ul>
  <h2>5. Your work</h2>
  <p>Programs, answers and other work students create belong to the student. You let us store and show your work only so the site can run (for example, to save progress and show it to your teacher).</p>
  <h2>6. Other companies' names and links</h2>
  <p>AP® is a trademark of the College Board, which does not endorse this site. CompTIA and Security+ are trademarks of CompTIA. CyberTeaches is not affiliated with the College Board, CompTIA, the Python Institute or The Congressional Award Foundation. Links to other websites, such as YouTube or Amazon, are provided for convenience; those sites have their own terms.</p>
  <h2>7. No guarantees</h2>
  <p>We work hard to keep lessons accurate and the site running, but CyberTeaches is provided "as is" and "as available." We do not promise the site will always be available or error-free, or that using it will lead to a particular exam score, grade or certification.</p>
  <h2>8. Limits on responsibility</h2>
  <p>To the extent the law allows, ${esc(OPERATOR)} is not responsible for indirect or unexpected losses from using CyberTeaches, and because the service is free, our total responsibility for any claim is limited to $100. Nothing in these terms limits rights you have under the law that cannot be waived.</p>
  <h2>9. Ending use</h2>
  <p>You can stop using CyberTeaches at any time and ask us to delete your account. We may change or stop parts of the site; if we ever stop a course schools rely on, we will try to give teachers notice.</p>
  <h2>10. Changes and law</h2>
  <p>We may update these terms and will change the date at the top when we do. California law governs these terms. If part of them can't be enforced, the rest still applies.</p>
  <h2>11. Contact</h2>
  <p>Questions about these terms go to ${esc(OPERATOR)}, CyberTeaches, California, through the ${contactLink}.</p>
`),
  });

  // Accessibility statement.
  layout({
    slug: 'accessibility/', crumb: 'Accessibility',
    title: 'Accessibility Statement | CyberTeaches',
    desc: 'CyberTeaches aims to meet WCAG 2.1 Level AA so every student can learn computer science and cybersecurity. What we support, known limits and how to report a problem.',
    ...policyHero('Accessibility', 'Accessibility statement', 'Every student should be able to learn on CyberTeaches, including students who use a keyboard, a screen reader, zoom or captions. Here is what we do, what we are still working on, and how to tell us about a problem.'),
    body: prose(`
  <h2 style="margin-top:0">Our goal</h2>
  <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA across cyberteaches.com, which is also the standard used by Section 508 and the ADA rules for schools. We check new pages before they go live and fix problems as we find them.</p>
  <h2>What we do</h2>
  <ul>
    <li>Images have text descriptions (alt text), and decorative images are hidden from screen readers.</li>
    <li>Text and buttons are checked for color contrast in both light and dark mode.</li>
    <li>Everything can be reached with a keyboard, with a visible outline that shows where you are, and "Skip to main content" links on main pages.</li>
    <li>Form fields have labels, and error messages are announced to screen readers.</li>
    <li>Pages use headings, landmarks and a set language so assistive technology can navigate them.</li>
    <li>Pages work at 200% zoom and on phones, tablets and Chromebooks.</li>
    <li>Lesson videos are on YouTube, where captions can be turned on.</li>
    <li>Coding puzzles come at Easy, Medium and Hard levels, and classwork includes word banks, sentence frames and pictures for English learners.</li>
  </ul>
  <h2>Known limits</h2>
  <ul>
    <li>Some block coding puzzles are easiest with drag and drop. Every block is also a button that can be added with the keyboard (Tab, then Enter), but the rover's moves on the map are shown visually, so the puzzles are not yet fully usable with a screen reader alone.</li>
    <li>Some timed class games (Quiz Battle, Duel, Flag Race) depend on speed. Teachers can turn these games off and use the untimed lessons and reviews instead.</li>
    <li>Some older printable materials (PDF and Word files) may not be fully tagged for screen readers. Ask us and we will send an accessible version.</li>
  </ul>
  <h2>Report a problem</h2>
  <p>If something on CyberTeaches is hard to use with your device or assistive technology, please tell us with the <a href="../about/?topic=accessibility#contact">contact form</a> and choose "Accessibility problem." Tell us the page and what happened. We aim to reply within two school days and to fix problems or offer another way to get the content as quickly as we can.</p>
  <h2>Technical details</h2>
  <p>CyberTeaches is built with standard HTML, CSS and JavaScript and works in current versions of Chrome, Edge, Safari and Firefox, including on Chromebooks, with screen readers such as ChromeVox, NVDA and VoiceOver.</p>
`),
  });

  console.log('Wrote 10 landing pages.');
};
