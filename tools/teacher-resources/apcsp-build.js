// Builds the AP CSP Classroom Edition teacher resources from the lesson data (academy/apcsp/lessons/u*.js):
//   academy/resources/apcsp/index.html                         lesson list + pacing
//   academy/resources/apcsp/lesson-1-1/lesson-plan.html        2-period plan: objectives, CSTA + CA CTE + WIDA, vocabulary, procedure
//   academy/resources/apcsp/lesson-1-1/slides.html             slides with teacher notes and the CyberTeaches video
//   academy/resources/apcsp/lesson-1-1/classwork.html          printable classwork with an ELL page; the answer key is teacher-only
//   academy/resources/apcsp/lesson-1-1/classwork-digital.docx  typed Word copy for Google Classroom (Word key -> tools/apcsp/keys/lesson-1-1-key.docx)
// The answer key page is NOT written into classwork.html. It goes to tools/apcsp/keys/lesson-1-1.html (git-ignored), and
// node tools/apcsp/lock.js encrypts it into lesson-1-1/answer-key.enc.json with the answer-key secret (approved teachers open it).
//   node tools/teacher-resources/apcsp-build.js
const fs = require('fs'), path = require('path');
const { addTag } = require('../video-backup/tag'); // backup videos on slides + lesson plans
const ROOT = path.join(__dirname, '../..'), APC = path.join(ROOT, 'academy/apcsp'), OUT = path.join(ROOT, 'academy/resources/apcsp'), KEYS = path.join(ROOT, 'tools/apcsp/keys');
require(path.join(APC, 'units.js'));
require('../lessons-split.js').load('apcsp');   // the FULL lessons with the teacher kit (tools/apcsp/keys/lessons, git-ignored; restore: node tools/lessons-split.js apcsp unlock)
const CSPC = globalThis.CSPC;
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const strip = h => String(h).replace(/<[^>]+>/g, '');
const slug = id => 'lesson-' + id.replace('.', '-');   // 3.10 -> lesson-3-10
const LV = '--lv:#3B5BDB;--lv-ink:#FFFFFF;--lv-soft:#E4E9FB;--accent:#3B5BDB;--accent-soft:#E4E9FB';
const FONTS = '\n<link rel="stylesheet" href="/assets/fonts/atkinsonhyperlegible-bricolagegrotesque-jetbrainsmono-bc729d.css">';

const CSTA = {
  '3A-CS-01': 'Explain how abstractions hide the underlying implementation details of computing systems embedded in everyday objects.',
  '3A-CS-02': 'Compare levels of abstraction and interactions between application software, system software, and hardware layers.',
  '3A-CS-03': 'Develop guidelines that convey systematic troubleshooting strategies that others can use to identify and fix errors.',
  '3A-NI-04': 'Evaluate the scalability and reliability of networks, by describing the relationship between routers, switches, servers, topology, and addressing.',
  '3A-NI-05': 'Give examples to illustrate how sensitive data can be affected by malware and other attacks.',
  '3A-NI-06': 'Recommend security measures to address various scenarios based on factors such as efficiency, feasibility, and ethical impacts.',
  '3A-NI-07': 'Compare various security measures, considering tradeoffs between the usability and security of a computing system.',
  '3A-DA-09': 'Translate between different bit representations of real-world phenomena, such as characters, numbers, and images.',
  '3A-DA-10': 'Evaluate the tradeoffs in how data elements are organized and where data is stored.',
  '3A-DA-11': 'Create interactive data visualizations using software tools to help others better understand real-world phenomena.',
  '3A-DA-12': 'Create computational models that represent the relationships among different elements of data collected from a phenomenon or process.',
  '3A-AP-14': 'Use lists to simplify solutions, generalizing computational problems instead of repeatedly using simple variables.',
  '3A-AP-18': 'Create artifacts by using procedures within a program, combinations of data and procedures, or independent but interrelated programs.',
  '3A-AP-20': 'Evaluate licenses that limit or restrict use of computational artifacts when using resources such as libraries.',
  '3A-IC-26': 'Demonstrate ways a given algorithm applies to problems across disciplines.',
  '3A-IC-27': 'Use tools and methods for collaboration on a project to increase connectivity of people in different cultures and career fields.',
  '3A-IC-28': 'Explain the beneficial and harmful effects that intellectual property laws can have on innovation.',
  '3A-IC-29': 'Explain the privacy concerns related to the collection and generation of data through automated processes that may not be evident to users.',
  '3A-IC-30': 'Evaluate the social and economic implications of privacy in the context of safety, law, or ethics.',
  '3B-AP-10': 'Use and adapt classic algorithms to solve computational problems.',
  '3B-AP-11': 'Evaluate algorithms in terms of their efficiency, correctness, and clarity.',
  '3B-AP-14': 'Construct solutions to problems using student-created components, such as procedures, modules and/or objects.',
  '3B-AP-16': 'Demonstrate code reuse by creating programming solutions using libraries and APIs.',
  '3B-NI-03': 'Describe the issues that impact network functionality (e.g., bandwidth, load, delay, topology).',
  '3B-DA-07': 'Evaluate the ability of models and simulations to test and support the refinement of hypotheses.',
  '3B-IC-25': 'Evaluate computational artifacts to maximize their beneficial effects and minimize harmful effects on society.',
  '3B-IC-26': 'Evaluate the impact of equity, access, and influence on the distribution of computing resources in a global society.',
  '3B-IC-28': 'Debate laws and regulations that impact the development and use of software.',
  '3A-AP-13': 'Create prototypes that use algorithms to solve computational problems by leveraging prior student knowledge and personal interests.',
  '3A-AP-15': 'Justify the selection of specific control structures when tradeoffs involve implementation, readability, and program performance.',
  '3A-AP-16': 'Design and iteratively develop computational artifacts for practical intent, personal expression, or to address a societal issue by using events to initiate instructions.',
  '3A-AP-17': 'Decompose problems into smaller components through systematic analysis, using constructs such as procedures, modules, and/or objects.',
  '3A-AP-19': 'Systematically design and develop programs for broad audiences by incorporating feedback from users.',
  '3A-AP-21': 'Evaluate and refine computational artifacts to make them more usable and accessible.',
  '3A-AP-22': 'Design and develop computational artifacts working in team roles using collaborative tools.',
  '3A-AP-23': 'Document design decisions using text, graphics, presentations, and/or demonstrations in the development of complex programs.',
  '3A-IC-24': 'Evaluate the ways computing impacts personal, ethical, social, economic, and cultural practices.',
  '3A-IC-25': 'Test and refine computational artifacts to reduce bias and equity deficits.'
};
// California CTE Model Curriculum Standards: anchor standards shared by every sector (titles only; see the CDE for full wording).
const CTE = {
  '2.0': 'Communications: acquire and use accurate vocabulary and communicate clearly in oral, written and visual forms.',
  '4.0': 'Technology: use existing and emerging technology to explore, research and solve problems.',
  '5.0': 'Problem Solving and Critical Thinking: use critical thinking and a systematic approach to solve problems.',
  '8.0': 'Ethics and Legal Responsibilities: practice ethical and legal behavior in the workplace and community.',
  '9.0': 'Leadership and Teamwork: work in teams, share responsibility, and respect the ideas and perspectives of others.',
  '10.0': 'Technical Knowledge and Skills: apply the technical knowledge and skills of the industry sector.'
};

// ---------- scenes (messages, pages, logs) for slides and paper ----------
function scene(s, big){
  if (!s) return '';
  const fs = big ? 'font-size:24px' : '';
  if (s.email) { const m = s.email;
    return `<div class="mail" style="${fs}"><div class="h">${[['From', m.from], ['Reply-To', m.replyTo], ['To', m.to], ['Subject', m.subject]].filter(x => x[1]).map(x => `${x[0]}: ${esc(x[1])}`).join('<br>')}</div><div style="white-space:pre-line">${esc(m.body)}</div>${m.attach ? `<div class="att">📎 ${esc(m.attach)}</div>` : ''}</div>` }
  if (s.sms) return `<div class="mail" style="${fs};max-width:640px"><div class="h">${esc(s.sms.from)}</div><div style="white-space:pre-line">${esc(s.sms.body)}</div></div>`;
  if (s.browser) return `<div class="mail" style="${fs}"><div class="h">${s.browser.lock === false ? '⚠️ Not secure · ' : '🔒 '}${esc(s.browser.url)}</div><div style="white-space:pre-line">${s.browser.html ? strip(s.browser.html) : esc(s.browser.body || '')}</div></div>`;
  if (s.url) return `<div class="mail" style="${fs}"><div class="h" style="border:0;margin:0;padding:0">${esc(s.url)}</div></div>`;
  if (s.log) return `<pre class="logbox">${esc(s.log.join('\n'))}</pre>`;
  if (s.chat) return `<div class="mail" style="${fs}">${s.chat.map(m => `<p style="margin:0 0 6px"><b>${esc(m[0])}:</b> ${esc(m[1])}</p>`).join('')}</div>`;
  if (s.table) return `<table class="pat"><thead><tr>${s.table[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (s.paper) return `<div class="mail" style="${fs};white-space:pre-line">${esc(s.paper)}</div>`;
  if (s.note) return `<div class="mail" style="${fs};white-space:pre-line;background:#FFFBEA">${esc(s.note)}</div>`;
  if (s.code) return `<pre class="logbox" style="${fs}">${esc(s.code)}</pre>`;
  return '';
}
const SCENE_CSS = `.mail{background:#fff;color:#1b2430;border:1.5px solid #9aa8b8;border-radius:10px;padding:10px 14px;line-height:1.5;text-align:left;margin:6px 0 10px}
.mail .h{font:12.5px var(--f-mono,monospace);color:#33475b;border-bottom:1px solid #d5dde6;padding-bottom:6px;margin-bottom:6px}
.mail .att{margin-top:6px;font-size:13px}
.logbox{background:#0B1620;color:#D7E7EF;border-radius:10px;padding:10px 12px;font:13px var(--f-mono,monospace);white-space:pre-wrap;margin:6px 0 10px}`;

const toolbar = (L, here) => `<div class="toolbar">
  <a class="btn" href="../">← AP CSP resources</a><span class="label">Classroom Edition · Lesson ${L.id}</span><span class="spacer"></span>
  ${here !== 'plan' ? '<a class="btn" href="lesson-plan.html">Lesson plan</a>' : ''}${here !== 'slides' ? '<a class="btn" href="slides.html">Slides</a>' : ''}${here !== 'classwork' ? '<a class="btn" href="classwork.html">Classwork</a>' : ''}
  ${here === 'plan' ? '<button class="btn primary" onclick="print()">Print lesson plan</button>' : here === 'classwork' ? '<a class="btn" href="classwork-digital.docx" download="' + slug(L.id) + '-classwork-digital.docx" title="Student copy to type in (Word). Upload to Google Drive and assign in Google Classroom with Make a copy for each student.">⬇ Digital copy (Word)</a><button class="btn" id="pKeyDoc" title="The same Word document with every answer filled in. Approved teachers only.">Answer key (Word)</button><button class="btn" id="pStudents">Print student pages</button><button class="btn primary" id="pAll">Print with answer key</button>' : ''}
</div>`;
const head = (title, css, extra = '') => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../../../../favicon.png">
${FONTS}
<link rel="stylesheet" href="../../resources.css">
${css.map(c => `<link rel="stylesheet" href="../../${c}.css">`).join('\n')}
${extra}
<script async src="/analytics.js?v=2"></script>
</head>`;
const FOOT = 'CyberTeaches · AP CSP Classroom Edition · cyberteaches.com/academy/apcsp · Free to use and adapt for your classes. AP® is a trademark of the College Board, which does not endorse this site.';

// ---------- lesson plan ----------
function lessonPlan(L){
  const T = L.teacher, u = CSPC.unitOf(L.unit), v = CSPC.VIDEOS[L.id] || {}, n = L.challenges.length, half = Math.ceil(n / 2);
  const teachN = T.teach.length, s = {warm: 3, video: 4, teachA: 5, teachB: 4 + teachN, guided: 5 + teachN, online: 6 + teachN, classwork: 7 + teachN, ap: 8 + teachN, exit: 9 + teachN};
  const next = CSPC.OUTLINE[CSPC.OUTLINE.findIndex(o => o.id === L.id) + 1];
  return `${head(`AP CSP Lesson ${L.id} Lesson Plan · ${L.title}`, ['plan'])}
<body style="${LV}">
${toolbar(L, 'plan')}
<article class="page">
  <header class="head">
    <div><span class="label">CyberTeaches · AP CSP Classroom Edition · Unit ${L.unit}: ${esc(u.title)}</span><h1>Lesson ${L.id}: ${esc(L.title)}</h1></div>
    <div class="meta"><b>Time</b> 2 class periods (about 100 minutes)<br><b>Unit</b> ${L.unit} · ${esc(u.title)}<br><b>Online</b> Lesson ${L.id}: Learn step + ${n} challenges${v.short ? ', CyberTeaches video' : ''}</div>
  </header>
  <section class="cols">
    <div>
      <h2>Overview</h2>
      <p>${esc(T.overview)}</p>
      <h2>Learning objectives</h2>
      <p class="muted">Students will be able to:</p>
      <ol>${T.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ol>
      <h2>AP skills practiced</h2>
      <ul>${T.skills.map(([k, d]) => `<li><b>${esc(k)}:</b> ${esc(d)}.</li>`).join('')}</ul>
    </div>
    <div>
      <h2>Computer science standards</h2>
      <p class="muted" style="margin-bottom:6px">CSTA K-12 Computer Science Standards (2017)</p>
      <ul class="std">${T.csta.map(c => `<li><b>${c}</b> ${esc(CSTA[c] || '')}</li>`).join('')}</ul>
      <h2>California CTE standards</h2>
      <p class="muted" style="margin-bottom:6px">California CTE Model Curriculum Standards, anchor standards (used in the Information and Communication Technologies sector, Software and Systems Development pathway). Short summaries; see the CDE standards for full wording.</p>
      <ul class="std">${T.cte.map(c => `<li><b>Anchor ${c}</b> ${esc(CTE[c] || '')}</li>`).join('')}</ul>
      <h2>English language development standards</h2>
      <p class="muted" style="margin-bottom:6px">WIDA ELD Standards Framework (2020), grades 6-8 and 9-12 bands</p>
      <ul class="std"><li><b>ELD-SI</b> Language for Social and Instructional Purposes: ${esc(T.wida[0])}.</li><li><b>ELD-SC.Explain</b> ${esc(T.wida[1][0].toUpperCase() + T.wida[1].slice(1))}.</li><li><b>ELD-SC.Argue</b> ${esc(T.wida[2][0].toUpperCase() + T.wida[2].slice(1))}</li></ul>
    </div>
  </section>
  <h2>Vocabulary</h2>
  <table class="voc"><thead><tr><th>Word</th><th>Student-friendly meaning</th><th>Spanish</th></tr></thead>
    <tbody>${L.vocab.map(w => `<tr><td><b>${esc(w[0])}</b></td><td>${esc(w[1])}</td><td lang="es">${esc(w[2] || '')}</td></tr>`).join('')}</tbody></table>
  <section class="cols">
    <div>
      <h2>Materials</h2>
      <ul>
        <li>Projector and the <a href="slides.html">Lesson ${L.id} slides</a> ${v.short ? '(the class video is built into slide 4)' : ''}</li>
        ${v.short ? `<li>CyberTeaches videos: <a href="https://www.youtube.com/watch?v=${v.short}" target="_blank" rel="noopener">lesson video</a> (in class)${v.long ? ` and <a href="https://www.youtube.com/watch?v=${v.long}" target="_blank" rel="noopener">the longer "explained" video</a> (homework)` : ''}</li>` : ''}
        <li>Printed <a href="classwork.html">Lesson ${L.id} classwork</a>, one per student (answer key for the teacher)</li>
        <li>Student devices signed in at <b>cyberteaches.com/academy/apcsp</b>, Lesson ${L.id} (${n} challenges)</li>
      </ul>
    </div>
    <div>
      <h2>Before class</h2>
      <ul>
        <li>Open Lesson ${L.id} for your class on the <a href="../../../teacher.html">Teacher Dashboard</a> (AP CSP tab). New classes start with all of Unit 1 open (Unit 1 is free for everyone).</li>
        <li>Try the Learn step and the ${n} challenges yourself (about 15 minutes).</li>
        <li>Plan pairs or small teams ahead of time. Many challenges work well as pair discussions before students answer.</li>
      </ul>
    </div>
  </section>
  <h2>Lesson procedure</h2>
  <table class="proc">
    <thead><tr><th style="width:13%">Time</th><th style="width:22%">Stage</th><th>Teacher and student activity</th></tr></thead>
    <tbody>
      <tr><td colspan="3"><b>Day 1</b></td></tr>
      <tr><td>6 min</td><td><b>Warm-up</b><br>${esc(T.warmup.title)} <span class="sl">Slide ${s.warm}</span></td><td>${esc(T.warmup.prompt)} Reveal: ${esc(T.warmup.reveal)}</td></tr>
      <tr><td>10 min</td><td><b>${v.short ? 'Video' : 'Read'}</b><br>${v.short ? 'CyberTeaches ' + L.id : 'Learn step ' + L.id} <span class="sl">Slide ${s.video}</span></td><td>${v.short ? 'Students watch the short video' : 'Students read the first card of the online Learn step with a partner'} and write down two new ideas and one question. Pause to connect it to the warm-up.</td></tr>
      <tr><td>12 min</td><td><b>Direct instruction</b><br><span class="sl">Slides ${s.teachA} to ${s.teachB}</span></td><td>${T.teach.map(t => esc(t.title)).join('; ')}. Use the teacher notes on each slide (press N).</td></tr>
      <tr><td>8 min</td><td><b>Guided practice</b><br>${esc(T.guided.title)} <span class="sl">Slide ${s.guided}</span></td><td>Pairs decide each answer before the reveal. Push for evidence: "I think ___ because ___."</td></tr>
      <tr><td>12 min</td><td><b>Online</b><br>Learn + challenges 1 to ${half} <span class="sl">Slide ${s.online}</span></td><td>Students read the Learn step for Lesson ${L.id} and solve challenges 1 to ${half}. Circulate and ask students to explain the clue behind each answer.</td></tr>
      <tr><td>2 min</td><td><b>Closure</b></td><td>Share one idea from today. ${v.long ? '<b>Homework:</b> watch the longer CyberTeaches video and write one example from it.' : ''}</td></tr>
      <tr><td colspan="3"><b>Day 2</b></td></tr>
      <tr><td>5 min</td><td><b>Review</b></td><td>Review the key idea: ${esc(L.recap)}</td></tr>
      <tr><td>15 min</td><td><b>Online</b><br>Challenges ${half + 1} to ${n} <span class="sl">Slide ${s.online}</span></td><td>Students finish the lesson. Stars show on your Teacher Dashboard right away: 3 stars = right on the first try.</td></tr>
      <tr><td>18 min</td><td><b>Classwork</b><br><span class="sl">Slide ${s.classwork}</span></td><td>Parts A to D in pairs, Part E on their own. Review Part B together; it mirrors stimulus-based AP questions.</td></tr>
      <tr><td>7 min</td><td><b>AP practice</b><br><span class="sl">Slide ${s.ap}</span></td><td>Students answer the AP-style question on the slide, then discuss the most tempting wrong answer.</td></tr>
      <tr><td>5 min</td><td><b>Closure</b><br>Exit ticket <span class="sl">Slide ${s.exit}</span></td><td>${T.exit.qs.map(esc).join(' ')}</td></tr>
    </tbody>
  </table>
  <section class="cols">
    <div>
      <h2>Assessment</h2>
      <ul>
        <li><b>Formative:</b> guided practice, classwork Parts A to D, the exit ticket.</li>
        <li><b>Online:</b> ${n} challenges with instant feedback. The Teacher Dashboard shows each student's stars and a lesson score out of 100 (3 stars = 100, 2 = 90, 1 = 80 per challenge).</li>
        <li><b>Success criteria:</b> students meet the objectives above and explain their reasoning with the lesson vocabulary.</li>
      </ul>
      <h2>Common misconceptions</h2>
      <ul>${T.misconceptions.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
      <h2>Career connection</h2>
      <p>${esc(T.career)}</p>
    </div>
    <div>
      <h2>Differentiation</h2>
      <ul>
        <li><b>Support:</b> pair students for the online challenges; let them use the Words to know card and the Learn step while they work.</li>
        <li><b>Extension:</b> students write a new challenge for a classmate, with a scenario, four choices and an explanation.</li>
        <li><b>Videos:</b> turn on YouTube captions (auto-translate works for many languages); students can rewatch at home.</li>
        <li><b>Accessibility:</b> the online lesson works with keyboard and screen zoom; slides print as handouts.</li>
      </ul>
      <h2>Supports for English learners</h2>
      <ul>
        <li><b>Visuals:</b> annotate the warm-up and Part B pictures on the board with arrows and icons.</li>
        <li><b>Word wall:</b> post the vocabulary with the Spanish words. The online Learn step shows them too.</li>
        <li><b>Partners:</b> pair students to read scenarios aloud; first-language talk is welcome.</li>
        <li><b>Sentence frames:</b> ${L.frames.map(f => '“' + esc(f) + '”').join(' ')}</li>
        <li><b>Classwork Part E</b> uses matching, pictures, a word bank and fill-in sentences.</li>
      </ul>
      <h2>Next lesson</h2>
      <p>${next ? `Lesson ${next.id}: ${esc(next.title)}.` : 'Unit review and test.'}</p>
    </div>
  </section>
  <footer class="pfoot">${FOOT}</footer>
</article>
</body></html>
`;
}

// ---------- slides ----------
function slides(L){
  const T = L.teacher, v = CSPC.VIDEOS[L.id] || {}, n = L.challenges.length, half = Math.ceil(n / 2), D0 = T.classwork.D[0];
  const sl = (body, note, cls = '') => `<section class="slide${cls}">\n${body}\n  <div class="note">${esc(note)}</div>\n</section>`;
  const cards = cs => `<div class="types">${cs.map((c, i) => `<div${i === cs.length - 1 && /trick/i.test(c[0]) ? ' style="background:var(--lv);color:#fff"' : ''}><b>${esc(c[0])}</b>${esc(c[1])}</div>`).join('')}</div>`;
  const out = [
    sl(`  <span class="label" style="font-size:22px">AP CSP · Unit ${L.unit} · Lesson ${L.id}</span>
  <h1 style="margin:18px 0 22px">${esc(L.title)}</h1>
  <p style="font-size:32px;max-width:940px">${esc(L.tagline)}</p>
  <div class="foot"><span>cyberteaches.com/academy/apcsp</span><span>Press → to start</span></div>`, `Two-period lesson. Day 1: warm-up, video, teaching slides, guided practice, Learn step and challenges 1 to ${half}. Day 2: challenges ${half + 1} to ${n}, classwork, AP practice, exit ticket.`, ' title-slide'),
    sl(`  <span class="label kicker">Today we will</span>
  <h2>Learning goals</h2>
  <ul class="big" style="font-weight:400;font-size:32px">${T.objectives.slice(0, 4).map(o => `<li>${esc(o)}</li>`).join('')}</ul>`, 'Read the goals aloud. Students check them off with the exit ticket on Day 2.'),
    sl(`  <span class="label kicker">Warm-up · 5 minutes</span>
  <h2>${esc(T.warmup.title)}</h2>
  ${scene(T.warmup.scene, true)}
  <p style="font-size:28px;margin:14px 0 0">${esc(T.warmup.prompt)}</p>
  <p class="reveal" style="font-size:27px;margin-top:12px">${esc(T.warmup.reveal)}</p>`, 'Students answer on paper or by voting. Click or press → to reveal.'),
    sl(`  <span class="label kicker">${v.short ? 'Watch' : 'Read'}</span>
  <h2>${v.short ? 'CyberTeaches video' : 'Read with a partner'}</h2>
  <div class="row" style="gap:28px;align-items:center">
    ${v.short ? `<div style="flex:0 0 720px;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000"><iframe src="https://www.youtube-nocookie.com/embed/${v.short}" title="CyberTeaches video: AP CSP ${L.id}" style="width:100%;height:100%;border:0" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : ''}
    <div class="grow" style="font-size:26px"><p style="margin-top:0">${v.short ? '<b>While you watch,</b> write down:' : `Open <b>Lesson ${L.id}</b> at cyberteaches.com/academy/apcsp and read the first Learn card. <b>While you read,</b> write down:`}</p><p>1. Two new ideas</p><p>2. One question</p>${v.short ? `<p class="muted" style="font-size:20px">youtu.be/${v.short}</p>` : ''}</div>
  </div>`, `Pause to connect the ${v.short ? 'video' : 'reading'} to the warm-up.${v.long ? ' Homework or review: the longer video youtu.be/' + v.long + '.' : ''}${CSPC.UNIT_VIDEOS[L.unit] ? ' Unit review video before the unit test: youtu.be/' + CSPC.UNIT_VIDEOS[L.unit] + '.' : ''}`),
    ...T.teach.map(t => sl(`  <span class="label kicker">${esc(t.kicker)}</span>
  <h2>${esc(t.title)}</h2>
  ${t.html ? `<div style="font-size:30px">${t.html}</div>` : ''}${t.cards ? cards(t.cards) : ''}`, t.note || '')),
    sl(`  <span class="label kicker">Guided practice · think, pair, share</span>
  <h2>${esc(T.guided.title)}</h2>
  ${T.guided.items.map((it, i) => `<p class="sc"><b>${i + 1}.</b> ${esc(it[0])} <span class="reveal"><span class="tag">${esc(it[1])}</span></span></p>`).join('\n  ')}`, 'Pairs agree on an answer before each reveal. Ask for evidence: "I think ___ because ___."'),
    sl(`  <span class="label kicker">Hands-on</span>
  <h2>Your turn online</h2>
  <p style="font-size:32px">Go to <b>cyberteaches.com/academy/apcsp</b> → Lesson <b>${L.id}</b></p>
  <div class="row" style="gap:24px">
    <div class="box grow"><p class="big" style="margin:0 0 8px">Day 1</p><p style="margin:0">Read the Learn step, then challenges 1 to ${half}.</p></div>
    <div class="box grow"><p class="big" style="margin:0 0 8px">Day 2</p><p style="margin:0">Challenges ${half + 1} to ${n}. Go for 3 stars: right on the first try!</p></div>
  </div>`, 'Students must be signed in and in your class for their stars to show on the Teacher Dashboard. Make sure the lesson is open for the class.'),
    sl(`  <span class="label kicker">Classwork</span>
  <h2>Practice on paper</h2>
  <ul class="big" style="font-weight:400;font-size:32px">
    <li><b>Part A</b> ${esc(T.classwork.A.title)}</li><li><b>Part B</b> ${esc(T.classwork.B.title)}</li><li><b>Part C</b> ${esc(T.classwork.C.title)}</li><li><b>Part D</b> AP-style questions</li><li><b>Part E</b> Words and pictures</li>
  </ul>`, 'Parts A to D in pairs, Part E alone. Review Part B together.'),
    sl(`  <span class="label kicker">AP-style practice</span>
  <h2>Try one</h2>
  <p style="font-size:27px">${esc(D0.q)}</p>
  <ol type="A" style="font-size:27px;line-height:1.6">${D0.a.map(a => `<li>${esc(a)}</li>`).join('')}</ol>
  <p class="reveal" style="font-size:28px"><b>${'ABCD'[D0.c]}.</b> ${esc(D0.a[D0.c])}</p>`, 'Students choose on their own first, then discuss the most tempting wrong answer and why it is wrong.'),
    sl(`  <span class="label kicker">Exit ticket</span>
  <h2>Before you go</h2>
  ${scene(T.exit.scene, true)}
  <p style="font-size:28px;margin-top:16px">${T.exit.qs.map((q, i) => `${i + 1}. ${esc(q)}`).join(' &nbsp; ')}</p>
  <p class="reveal" style="font-size:26px">${esc(T.exit.a)}</p>`, 'Collect answers on sticky notes or in your LMS. Reveal after students write theirs.')
  ];
  return `${head(`AP CSP Lesson ${L.id} Slides · ${L.title}`, ['slides'], `<style>
${SCENE_CSS}
.slide .mail{font-size:24px}.slide .mail .h{font-size:19px}
.tag{display:inline-block;background:var(--lv);color:#fff;font-weight:700;font-size:21px;border-radius:99px;padding:2px 12px;margin-left:6px}
.types{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;font-size:24px}
.types div{border:2px solid #cfd8e3;border-radius:12px;padding:12px 14px;background:var(--lv-soft);color:#10302e}
.types b{display:block;font-size:27px;color:var(--lv)}
.sc{font-size:27px;margin:0 0 12px}
</style>`)}
<body style="${LV}">
<div class="deck" id="deck">

${out.join('\n\n')}

</div>
<div class="notes" id="notes"><b>Teacher notes</b><span id="noteText"></span></div>
<div class="bar"><button id="prev" aria-label="Previous slide">←</button><span id="num" style="color:#fff;font:700 14px var(--f-body);align-self:center;min-width:52px;text-align:center"></span><button id="next" aria-label="Next slide">→</button><button id="nBtn" title="Teacher notes (N)">Notes</button><button id="fBtn" title="Full screen (F)">Full screen</button></div>
<script src="../../resources.js"></script>
<script src="../../slides.js"></script>
</body></html>
`;
}

// ---------- classwork + answer key ----------
const seeded = (n, seed) => { const a = [...Array(n).keys()]; let s = seed; for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
function classwork(L){
  const T = L.teacher, W = T.classwork, A = W.A, B = W.B, C = W.C, E = W.E;
  const words = L.vocab.slice(0, 5), order = seeded(words.length, L.id.charCodeAt(2) * 7 + 3);   // meanings in a mixed order
  const meaningAt = order.map(i => words[i][1]), keyMatch = words.map((w, i) => `${i + 1}–${'abcde'[order.indexOf(i)]}`).join(', ');
  let q = 0;
  const pageA = `<section class="page">
  <div class="head">
    <div><span class="label">AP CSP · Lesson ${L.id} classwork</span><h1>${esc(L.title)}</h1></div>
    <div class="name">Name<div></div>Date<div></div></div>
  </div>
  <div class="key-ref"><span><b>Words:</b> ${esc(L.vocab[0][0])}</span>${L.vocab.slice(1).map(w => `<span>${esc(w[0])}</span>`).join('')}</div>
  <h2>Part A · ${esc(A.title)} <span class="pts">${esc(A.skill)}</span></h2>
  <p class="instr">${esc(A.instr)}</p>
  <table class="pat">
    <thead><tr><th style="width:4%">#</th><th style="width:52%">${esc(A.cols[0])}</th>${A.cols.slice(1).map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${A.rows.map(r => `<tr><td>${++q}</td><td>${esc(r[0])}</td>${r.slice(1).map(() => '<td class="blank"></td>').join('')}</tr>`).join('\n      ')}</tbody>
  </table>
  <h2>Part B · ${esc(B.title)} <span class="pts">${esc(B.skill)}</span></h2>
  ${scene(B.scene)}
  ${B.qs.slice(0, 1).map(x => `<div class="q"><span class="num">${++q}</span><div class="task"><div class="lines"><p style="margin:0 0 6px">${esc(x[0])}</p>${'<div class="ln"></div>'.repeat(x[1])}</div></div></div>`).join('')}
</section>`;
  const pageB = `<section class="page">
  <h2 style="margin-top:0">Part B · continued</h2>
  ${B.qs.slice(1).map(x => `<div class="q"><span class="num">${++q}</span><div class="task"><div class="lines"><p style="margin:0 0 6px">${esc(x[0])}</p>${'<div class="ln"></div>'.repeat(x[1])}</div></div></div>`).join('')}
  <h2>Part C · ${esc(C.title)} <span class="pts">${esc(C.skill)}</span></h2>
  <p class="instr">${esc(C.instr)}</p>
  ${C.items.map(x => `<div class="q"><span class="num">${++q}</span><div class="task"><div class="lines"><p style="margin:0 0 6px">${esc(x[0])}</p><div class="ln"></div><div class="ln"></div></div></div></div>`).join('\n  ')}
</section>`;
  const dStart = q + 1;
  const pageC = `<section class="page">
  <h2 style="margin-top:0">Part D · AP-style questions <span class="pts">Circle one answer.</span></h2>
  ${W.D.map(d => `<div class="mc"><p><b>${++q}.</b> ${esc(d.q)}</p><ol type="A">${d.a.map(a => `<li>${esc(a)}</li>`).join('')}</ol></div>`).join('\n  ')}
  <h2>Reflect</h2>
  <p class="instr" style="margin-bottom:4px">${esc(W.reflect[0])}</p>
  <div class="ln"></div><div class="ln"></div><div class="ln"></div>
</section>`;
  const eStart = q + 1;
  const pageE = `<section class="page">
  <h2 style="margin-top:0">Part E · Words and pictures <span class="pts">Language practice</span></h2>
  <p class="instr">Draw a line from each word to its meaning.</p>
  <div class="match">
    <ol class="mw">${words.map(w => `<li><b>${esc(w[0])}</b> <span class="es" lang="es">(${esc(w[2] || '')})</span></li>`).join('')}</ol>
    <ol class="mm" type="a">${meaningAt.map(m => `<li>${esc(m)}</li>`).join('')}</ol>
  </div>
  <p class="instr" style="margin-top:14px">Circle the best answer.</p>
  ${E.pics.map(p => `<div class="mc"><p><b>${++q}.</b> ${esc(p[0])}</p><div class="opts">${p[1].map((o, i) => `<span><b>${'abc'[i]})</b> ${esc(o)}</span>`).join('')}</div></div>`).join('\n  ')}
  <p class="instr" style="margin-top:14px">Finish each sentence. Use the word bank.</p>
  <div class="bank"><b>Word bank:</b> ${E.bank.map(b => `<span>${esc(b)}</span>`).join('')}</div>
  ${E.frames.map(f => `<p class="frame"><b>${++q}.</b> ${esc(f[0]).replace('___', '<span class="gap"></span>')}</p>`).join('\n  ')}
</section>`;
  // Answer key (teacher only): goes to tools/apcsp/keys/, then encrypted by tools/apcsp/lock.js.
  let k = 0;
  const key = `<section class="page key">
  <div class="head">
    <div><span class="label">Lesson ${L.id} classwork</span><h1>Answer key</h1></div>
    <span class="teacher-tag">Teacher only</span>
  </div>
  <h2 style="margin-top:0">Part A</h2>
  <table class="pat"><thead><tr><th>#</th>${A.cols.slice(1).map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${A.rows.map(r => `<tr><td>${++k}</td>${r.slice(1).map(c => `<td class="answer">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <h2>Part B</h2>
  ${B.qs.map(x => `<p><b>${++k}.</b> ${esc(x[2])}</p>`).join('')}
  <h2>Part C</h2>
  ${C.items.map(x => `<p><b>${++k}.</b> ${esc(x[1])}</p>`).join('')}
  <h2>Part D</h2>
  <p>${W.D.map(d => `<b>${++k}.</b> <span class="answer">${'ABCD'[d.c]}</span>`).join(' · ')}</p>
  <p><b>Reflect:</b> ${esc(W.reflect[1])}</p>
  <h2>Part E</h2>
  <p><b>Matching:</b> ${keyMatch} · ${E.pics.map(p => `<b>${++k + 0}.</b> ${'abc'[p[2]]}`).join(' · ')} · ${E.frames.map(f => `<b>${++k}.</b> ${esc(f[1])}`).join(' · ')}</p>
  <h2>Exit ticket</h2>
  <p>${esc(T.exit.a)}</p>
  <h2>Online challenges</h2>
  <p style="font-size:12.5px">${L.challenges.map(c => `<b>${c.n}.</b> ${esc(onlineAnswer(c))}`).join(' · ')}</p>
</section>`;
  if (k !== q) throw new Error(L.id + ': key numbering does not match');
  const html = `${head(`AP CSP Lesson ${L.id} Classwork · ${L.title}`, ['classwork'], `<style>
${SCENE_CSS}
.mc ol{margin:4px 0 8px 0;padding-left:26px}.mc ol li{margin:2px 0}
</style>`)}
<body style="${LV}">
${toolbar(L, 'classwork')}

${pageA}

${pageB}

${pageC}

${pageE}

<div id="key-slot"></div>

<script src="../../resources.js"></script>
<script src="../../key-lock.js?v=1"></script>
<script>
// The answer key page is encrypted (answer-key.enc.json); KeyLock opens it for approved teachers only.
document.getElementById('pAll').onclick=e=>KeyLock.run(e.target,async()=>{ const slot=document.getElementById('key-slot'); if(slot){ slot.outerHTML=await KeyLock.html('./') } document.body.classList.remove('no-key'); setTimeout(print,500) });
document.getElementById('pKeyDoc').onclick=e=>KeyLock.run(e.target,()=>KeyLock.download('./','${slug(L.id)}-answer-key.docx'));
document.getElementById('pStudents').onclick=()=>{ document.body.classList.add('no-key'); print(); setTimeout(()=>document.body.classList.remove('no-key'),500) };
</script>
</body></html>
`;
  return { html, key };
}
// ---------- digital classwork (Word) ----------
// A typed version of the classwork for Google Classroom: every answer goes in a shaded box (BOXTABLE / ANSWERCELL markers,
// turned into Word borders and shading by docx-finish.py). withKey = the teacher copy with every box filled in
// (answers in red, notes in gray), which lock.js encrypts into answer-key.enc.json (docx) for approved teachers.
function digitalHtml(L, withKey){
  const T = L.teacher, W = T.classwork, A = W.A, B = W.B, C = W.C, E = W.E;
  const words = L.vocab.slice(0, 5), order = seeded(words.length, L.id.charCodeAt(2) * 7 + 3), meaningAt = order.map(i => words[i][1]);
  const fill = (main, why) => withKey ? `<b>${esc(main)}</b>${why ? ' &nbsp;<i>' + esc(why) + '</i>' : ''}` : '';
  const box = (lines, ans) => `<p>BOXTABLE</p><table><tr><td>${withKey && ans ? ans : '&nbsp;<br>'.repeat(lines - 1) + '&nbsp;'}</td></tr></table>`;
  const sceneTxt = sc => !sc ? '' : sc.note ? `<blockquote><p>${esc(sc.note).replace(/\n/g, '<br>')}</p></blockquote>`
    : sc.code ? `<pre>${esc(sc.code)}</pre>` : sc.email ? `<blockquote><p>${[['From', sc.email.from], ['Subject', sc.email.subject]].filter(x => x[1]).map(x => `<b>${x[0]}:</b> ${esc(x[1])}`).join('<br>')}<br>${esc(sc.email.body).replace(/\n/g, '<br>')}</p></blockquote>`
    : sc.chat ? `<blockquote><p>${sc.chat.map(m => `<b>${esc(m[0])}:</b> ${esc(m[1])}`).join('<br>')}</p></blockquote>` : sc.paper ? `<blockquote><p>${esc(sc.paper).replace(/\n/g, '<br>')}</p></blockquote>` : '';
  let q = 0;
  const head = `<h1>AP CSP · Lesson ${L.id}: ${esc(L.title)}${withKey ? ' · Answer key' : ''}</h1>
<p>${withKey ? '<b>Teacher answer key.</b> Answers are in red, notes in gray. Questions match the digital student copy.' : 'CyberTeaches · AP CSP Classroom Edition · Classwork (digital). Type your answers in the shaded boxes.'}</p>
${withKey ? '' : '<p><b>Name:</b> ______________________ &nbsp; <b>Date:</b> ____________</p>'}
<p><b>Words to use:</b> ${L.vocab.map(w => esc(w[0])).join(' · ')}</p>`;
  const partA = `<h2>Part A · ${esc(A.title)}</h2><p><i>${esc(A.instr)}</i></p>
<p>GRIDTABLE</p><table><tr><th>#</th>${A.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${A.rows.map(r => `<tr><td>${++q}</td><td>${esc(r[0])}</td>${r.slice(1).map(c => `<td>ANSWERCELL${withKey ? fill(c) : '&nbsp;'}</td>`).join('')}</tr>`).join('')}</table>`;
  const partB = `<h2>Part B · ${esc(B.title)}</h2>${sceneTxt(B.scene)}${B.qs.map(x => `<p><b>${++q}.</b> ${esc(x[0])}</p>${box(Math.max(2, x[1] + 1), fill(x[2]))}`).join('')}`;
  const partC = `<h2>Part C · ${esc(C.title)}</h2><p><i>${esc(C.instr)}</i></p>${C.items.map(x => `<p><b>${++q}.</b> ${esc(x[0])}</p>${box(3, fill(x[1]))}`).join('')}`;
  const partD = `<h2>Part D · AP-style questions</h2><p><i>Type the letter of the best answer in the box.</i></p>${W.D.map(d => `<p><b>${++q}.</b> ${esc(d.q)}</p>${d.a.map((a, i) => `<p>&nbsp;&nbsp;&nbsp;${'ABCD'[i]}) ${esc(a)}</p>`).join('')}${box(1, fill('ABCD'[d.c] + ') ' + d.a[d.c]))}`).join('')}
<h2>Reflect</h2><p>${esc(W.reflect[0])}</p>${box(4, fill(W.reflect[1]))}`;
  const partE = `<h2>Part E · Words and pictures</h2><p><i>Type the letter of the matching meaning next to each word.</i></p>
<p><b>Meanings</b></p>${meaningAt.map((m, i) => `<p><b>${'abcde'[i]})</b> ${esc(m)}</p>`).join('')}
<p>GRIDTABLE</p><table><tr><th>#</th><th>Word</th><th>Letter</th></tr>${words.map((w, i) => `<tr><td>${i + 1}</td><td><b>${esc(w[0])}</b> (${esc(w[2] || '')})</td><td>ANSWERCELL${withKey ? fill('abcde'[order.indexOf(i)]) : '&nbsp;'}</td></tr>`).join('')}</table>
<p><i>Type the letter of the best answer.</i></p>${E.pics.map(pc => `<p><b>${++q}.</b> ${esc(pc[0])}</p><p>&nbsp;&nbsp;&nbsp;${pc[1].map((o, i) => `${'abc'[i]}) ${esc(o)}`).join(' &nbsp; ')}</p>${box(1, fill('abc'[pc[2]] + ') ' + pc[1][pc[2]]))}`).join('')}
<p><i>Finish each sentence. Use the word bank:</i> ${E.bank.map(b => `[ ${esc(b)} ]`).join(' ')}</p>${E.frames.map(f => `<p><b>${++q}.</b> ${esc(f[0]).replace('___', '______')}</p>${box(1, fill(f[1]))}`).join('')}
${withKey ? `<h2>Exit ticket</h2><p>Answers to the exit ticket on the last slide:</p>${box(1, fill(T.exit.a))}` : ''}`;
  return `<!doctype html><html><head><meta charset="utf-8"></head><body>${head}${partA}${partB}${partC}${partD}<p>PAGEBREAK</p>${partE}</body></html>`;
}
function writeDocx(html, out, withKey){
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'cspdoc-')), f = path.join(tmp, 'c.html');
  fs.writeFileSync(f, html);
  require('child_process').execFileSync('python3', [path.join(__dirname, 'docx-finish.py'), f, out, ...(withKey ? ['key'] : [])]);
  fs.rmSync(tmp, {recursive: true, force: true});
}
function onlineAnswer(c){
  const t = s => strip(s);
  if (c.t === 'mc') return t(c.a[c.c]);
  if (c.t === 'multi') return c.c.map(i => t(c.a[i])).join('; ');
  if (c.t === 'sort') return c.items.map(it => `${t(it[0]).slice(0, 40)}${t(it[0]).length > 40 ? '…' : ''} → ${c.bins[it[1]]}`).join('; ');
  if (c.t === 'order') return c.items.map((x, i) => `${i + 1}) ${t(x)}`).join(' ');
  if (c.t === 'spot') return 'lines ' + c.c.map(i => i + 1).join(', ');
  return String(c.ans[0]);
}

// ---------- Create Task Project Pack (Unit 6) ----------
// A printable student pack for the Create performance task: what to submit, requirement checklist, planning sheet,
// checkpoint log, test cases, video and Project Reference checklists, a practice scoring checklist and practice
// written response prompts. No answers, so it is public. Rules are summarized in our own words (2026-27).
const PACK = {
  submit: [['Program code', 'A PDF of all your code. Credit any code, pictures or data that are not yours in comments.'], ['Video', 'Your program running: input, the program working, output. 1 minute or less, 30 MB or less, no voice, nothing that shows who you are.'], ['Personalized Project Reference', '4 screenshots of your code with no comments: your procedure, a call to it, your list being filled, your list being used.']],
  reqs: ['INPUT from a user, a device, a file or online data', 'A LIST (or other collection) that makes the program easier to write or change', 'A PROCEDURE that I wrote, with a name and at least one PARAMETER', 'An ALGORITHM inside that procedure with SEQUENCING, SELECTION (IF) and ITERATION (a loop)', 'A CALL to my procedure', 'OUTPUT (text, picture, sound or movement) based on the input'],
  rules: ['I may plan and write the program code with a partner.', 'I make my video and my Personalized Project Reference alone.', 'I credit code that is not mine (from a person, a website or an AI tool) in a comment, and I can explain every line.', 'After the official task starts, my teacher cannot help me write, fix or test my code.'],
  plan: ['Program name and who will use it', 'Purpose: why does it exist? What problem or interest?', 'Function: what does it do when it runs?', 'Input', 'Output', 'My list: its name and what it stores', 'Without the list I would need…', 'My procedure: its name and parameter(s)', 'What my procedure does (loop + IF)'],
  checks: [['1. Plan', '1', 'My planning sheet is complete'], ['2. Input and list', '2', 'Input is stored in my list'], ['3. Procedure', '2', 'My procedure has a parameter, an IF and a loop'], ['4. Call and output', '1', 'The call shows the right output'], ['5. Test', '1', 'Two different calls give the results I expected'], ['6. Record', '2', 'Video and 4 screenshots are ready and submitted']],
  video: ['Shows input', 'Shows the program working', 'Shows output', '1 minute or less and 30 MB or less', 'No voice (captions are fine)', 'Nothing that shows who I am'],
  ppr: ['Screenshot 1: my whole procedure (name, parameter, loop, IF)', 'Screenshot 2: a call to my procedure', 'Screenshot 3: data being stored in my list', 'Screenshot 4: the same list being used', 'No comments in any screenshot', 'The text is clear and easy to read', 'I made all four alone'],
  score: [['1', 'Video', 'The video shows input, the program working and output, and follows the rules.'], ['2', 'Program requirements', 'The code has all six requirements.'], ['3', 'Written Response 1', 'I answer the question about my program\'s design, function or purpose clearly and exactly.'], ['4', 'Written Response 2(a)', 'I explain how my algorithm works and answer exactly what is asked about it.'], ['5', 'Written Response 2(b)', 'I describe testing or an error with specific calls, arguments and results.'], ['6', 'Written Response 2(c)', 'I explain how my list or my procedure manages complexity, with specific details.']],
  prompts: [['Practice 1 · Design, function and purpose', 'State the purpose of your program. Then describe what a user does (the input) and what the program shows or does in return (the output).'], ['Practice 2(a) · Algorithm', 'Look at the IF inside your procedure. Explain what it decides. Then describe what your procedure would do differently if that condition were always true.'], ['Practice 2(b) · Errors and testing', 'Describe two calls to your procedure that use different arguments. Give the expected result of each call and explain why the results are different.'], ['Practice 2(c) · Abstraction', 'Explain how your list manages complexity. Describe what your program would need if it could not use a list.']]
};
function projectPack(){
  const u = CSPC.unitOf(6), P = PACK, box = t => `<li style="list-style:none;margin:0 0 5px"><span style="display:inline-block;width:15px;height:15px;border:2px solid #33475b;border-radius:3px;vertical-align:-2px;margin-right:8px"></span>${esc(t)}</li>`;
  const tbl = (heads, rows, w) => `<table class="pk"><thead><tr>${heads.map((h, i) => `<th${w && w[i] ? ` style="width:${w[i]}"` : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c === '' ? '&nbsp;' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const lines = n => `<div class="wl">${'<i></i>'.repeat(n)}</div>`;
  const hd = (k, t) => `<div class="head"><div><span class="label">AP CSP · Create Task Project Pack · ${k}</span><h1>${t}</h1></div><div class="name">Name ____________________<br>Date ____________</div></div>`;
  return `${head('AP CSP Create Performance Task Project Pack · Planning Sheet, Checkpoints and Checklists', ['classwork'], `<style>
:root{--lv:${u.color}}
table.pk{border-collapse:collapse;width:100%;font-size:13.5px;margin:6px 0 12px}
table.pk th,table.pk td{border:1.5px solid #9aa8b8;padding:6px 8px;text-align:left;vertical-align:top}
table.pk th{background:#EAF4F3}
.page h2{margin:14px 0 4px;font-size:18px} .page ul{margin:4px 0 10px;padding:0}
.wl i{display:block;border-bottom:1.5px solid #9aa8b8;height:26px} .wl.tight i{height:19px}
.page .head{display:flex;justify-content:space-between;gap:12px;align-items:flex-end;border-bottom:3px solid ${u.color};padding-bottom:8px;margin-bottom:8px}
.page .head h1{margin:2px 0 0;font-size:26px} .page .name{font-size:13px;white-space:nowrap;line-height:2}
table.plan td:first-child{width:38%;font-weight:700} table.plan td{height:44px}
.small{font-size:12.5px;color:#55606e}
</style>`)}<body class="no-key">
<div class="toolbar">
  <a class="btn" href="../">← AP CSP resources</a><span class="label">Classroom Edition · Unit 6 · Create Task</span><span class="spacer"></span>
  <a class="btn" href="project-pack.docx" download="ap-csp-create-task-project-pack.docx" title="Student copy to type in (Word). Upload to Google Drive and assign in Google Classroom with Make a copy for each student.">⬇ Digital copy (Word)</a>
  <button class="btn primary" onclick="print()">Print the pack</button>
</div>
<section class="page">${hd('Page 1', 'What I build and submit')}
  <p>The <b>Create performance task</b> is your own program. It counts for 30% of your AP CSP score. You get at least 9 hours of class time. You upload three parts to the AP Digital Portfolio before the deadline your teacher gives you.</p>
  <h2>Three parts to submit</h2>${tbl(['Part', 'What it is'], P.submit, ['30%'])}
  <h2>My program must have all six</h2><ul>${P.reqs.map(box).join('')}</ul>
  <h2>Rules I follow</h2><ul>${P.rules.map(box).join('')}</ul>
  <p class="small">This pack is a CyberTeaches study aid written in our own words for the 2026-27 school year. Always follow the current official student directions from the College Board. ${FOOT}</p>
</section>
<section class="page">${hd('Page 2', 'Planning sheet and checkpoints')}
  <h2>My plan</h2><table class="pk plan"><tbody>${P.plan.map(r => `<tr><td>${esc(r)}</td><td>&nbsp;</td></tr>`).join('')}</tbody></table>
  <h2>Checkpoint log</h2>${tbl(['Checkpoint', 'Hours (about)', 'Done when…', 'Date done'], P.checks.map(r => [...r, '']), ['20%', '13%', '', '16%'])}
</section>
<section class="page">${hd('Page 3', 'Test, record and capture')}
  <h2>Test cases for my procedure</h2><p>Choose arguments that make <b>different code run</b>. Write the expected result <b>before</b> you run the call.</p>
  ${tbl(['Call with arguments', 'Expected result', 'Actual result', 'Which code ran? (IF true or false?)'], [['', '', '', ''], ['', '', '', ''], ['', '', '', '']].map(r => r.map(() => '')), ['30%', '18%', '18%'])}
  <h2>One error I found and how I fixed it</h2>${lines(3)}
  <h2>My video</h2><ul>${P.video.map(box).join('')}</ul>
  <h2>My Personalized Project Reference</h2><ul>${P.ppr.map(box).join('')}</ul>
</section>
<section class="page">${hd('Page 4', 'Scoring checklist and written response practice')}
  <h2>Six points (practice checklist)</h2>${tbl(['Point', 'For', 'I earn it when…'], P.score, ['8%', '26%'])}
  <p class="small">A practice checklist in student language, not the official scoring guidelines.</p>
  <h2>Practice written responses about MY program</h2><p>Use only your four screenshots. Name exact parts of your code. Write in full sentences on your own paper or in the Word copy.</p>
  ${P.prompts.map(p => `<p style="margin:6px 0 0"><b>${esc(p[0])}.</b> ${esc(p[1])}</p><div class="wl tight">${'<i></i>'.repeat(2)}</div>`).join('')}
</section>
</body></html>
`;
}
function projectPackDigital(){
  const P = PACK, box = n => `<p>BOXTABLE</p><table><tr><td>${'&nbsp;<br>'.repeat(n - 1)}&nbsp;</td></tr></table>`;
  const grid = (heads, rows) => `<p>GRIDTABLE</p><table><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c === '' ? 'ANSWERCELL&nbsp;' : esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  return `<!doctype html><html><head><meta charset="utf-8"></head><body>
<h1>AP CSP · Create Task Project Pack</h1>
<p>CyberTeaches · AP CSP Classroom Edition · Unit 6 (digital). Type in the shaded boxes. Written in our own words for the 2026-27 school year: always follow the current official student directions.</p>
<p><b>Name:</b> ______________________ &nbsp; <b>Date:</b> ____________</p>
<h2>Three parts to submit</h2>${grid(['Part', 'What it is'], P.submit)}
<h2>My program must have all six (type X when done)</h2>${grid(['Done', 'Requirement'], P.reqs.map(r => ['', r]))}
<h2>Rules I follow</h2>${P.rules.map(r => `<p>• ${esc(r)}</p>`).join('')}
<p>PAGEBREAK</p><h2>My plan</h2>${grid(['Question', 'My plan'], P.plan.map(r => [r, '']))}
<h2>Checkpoint log</h2>${grid(['Checkpoint', 'Hours (about)', 'Done when…', 'Date done'], P.checks.map(r => [...r, '']))}
<p>PAGEBREAK</p><h2>Test cases for my procedure</h2><p>Choose arguments that make different code run. Write the expected result before you run the call.</p>
${grid(['Call with arguments', 'Expected result', 'Actual result', 'Which code ran?'], [0, 1, 2].map(() => ['', '', '', '']))}
<h2>One error I found and how I fixed it</h2>${box(3)}
<h2>My video (type X when done)</h2>${grid(['Done', 'Check'], P.video.map(r => ['', r]))}
<h2>My Personalized Project Reference (type X when done)</h2>${grid(['Done', 'Check'], P.ppr.map(r => ['', r]))}
<p>PAGEBREAK</p><h2>Six points (practice checklist)</h2>${grid(['Point', 'For', 'I earn it when…'], P.score)}
<h2>Practice written responses about MY program</h2><p>Use only your four screenshots. Name exact parts of your code.</p>
${P.prompts.map(p => `<p><b>${esc(p[0])}.</b> ${esc(p[1])}</p>${box(5)}`).join('')}
</body></html>`;
}

// ---------- index ----------
function indexPage(){
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Free AP CSP Lesson Plans, Slides and Classwork | AP CSP Classroom Edition Teacher Resources</title>
<meta name="description" content="Free AP CSP lesson plans with CSTA, California CTE and WIDA standards, slides with teacher notes, and ELL-friendly classwork with teacher-only answer keys.">
<link rel="canonical" href="https://cyberteaches.com/academy/resources/apcsp/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CyberTeaches">
<meta property="og:title" content="Free AP CSP Lesson Plans, Slides and Classwork | AP CSP Classroom Edition Teacher Resources">
<meta property="og:description" content="Free AP CSP lesson plans with CSTA, California CTE and WIDA standards, slides with teacher notes, and ELL-friendly classwork with teacher-only answer keys.">
<meta property="og:url" content="https://cyberteaches.com/academy/resources/apcsp/">
<meta property="og:image" content="https://cyberteaches.com/yt-banner.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../../../favicon.png">
${FONTS}
<link rel="stylesheet" href="../resources.css">
<style>
body{background:#EEF3F5}
.wrap{max-width:1180px;margin:0 auto;padding:0 16px 60px}
.topbar{display:flex;align-items:center;gap:12px;padding-block:16px;flex-wrap:wrap}
.topbar .spacer{flex:1}
.brand{font-family:var(--f-display);font-weight:800;font-size:20px;color:var(--ink);text-decoration:none}
.btn{border:2px solid var(--line);background:var(--panel);border-radius:10px;padding:8px 14px;font-weight:700;display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:var(--ink)}
.btn:hover{border-color:#3B5BDB}
.btn.primary{background:#3B5BDB;border-color:#3B5BDB;color:#fff}
.hero{padding:10px 0 18px}
.hero h1{font-size:clamp(30px,5vw,48px);font-weight:800;letter-spacing:-.02em;margin:8px 0 10px}
.hero p{color:var(--muted);font-size:17px;max-width:70ch;margin:0}
.how{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:0 0 22px}
.how div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;font-size:15px}
.how b{display:block;font-family:var(--f-display);font-size:17px;margin-bottom:2px}
.unit{margin:22px 0 10px;display:flex;align-items:center;gap:10px;font-family:var(--f-display);font-weight:800;font-size:22px}
.unit i{width:14px;height:14px;border-radius:4px;display:inline-block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}
.card{background:var(--panel);border:1px solid var(--line);border-top:10px solid var(--c);border-radius:16px;padding:16px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:start}
.num{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;color:#fff;font-family:var(--f-display);font-weight:800;font-size:16px;background:var(--c)}
.card h2{font-size:19px;margin:2px 0 4px}
.card p{margin:0 0 10px;color:var(--muted);font-size:14px}
.acts{display:flex;gap:8px;flex-wrap:wrap}
.soon{font-size:13px;color:var(--muted);font-weight:700}
table.pace{border-collapse:collapse;width:100%;background:var(--panel);font-size:15px}
table.pace th,table.pace td{border:1px solid var(--line);padding:8px 10px;text-align:left}
table.pace th{background:#F3F6F9}
</style>
<script async src="/analytics.js?v=2"></script>
</head><body>
<div class="wrap">
  <header class="topbar">
    <a class="brand" href="../../apcsp/">💻 AP CSP <small style="font-family:var(--f-body);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#3B5BDB">Classroom Edition · Teacher</small></a>
    <span class="spacer"></span>
    <a class="btn" href="../../teacher.html">Teacher Dashboard</a><a class="btn primary" href="../../apcsp/">Open the course</a>
  </header>
  <section class="hero"><span class="label">Teacher resources</span>
    <h1>Teach AP Computer Science Principles, lesson by lesson</h1>
    <p>Every lesson comes with a two-period lesson plan (CSTA, California CTE and WIDA standards, vocabulary with Spanish), slides with teacher notes and the CyberTeaches video, and printable classwork with an English learner page. Answer keys open only for approved teachers. Students practice online with ${CSPC.count()} hands-on challenges, and you see their stars on the Teacher Dashboard.</p></section>
  <div class="how">
    <div><b>1. Open the lesson</b>On the Teacher Dashboard, AP CSP tab. Unit 1 is free and open in new classes; open Units 2 to 6 lesson by lesson. Unit 6 is the Create performance task project.</div>
    <div><b>2. Teach with the slides</b>Warm-up, video, key ideas and guided practice. Press N for notes.</div>
    <div><b>3. Students practice online</b>A Learn step and at least 10 challenges per lesson, with stars and ranks.</div>
    <div><b>4. Classwork and exit ticket</b>Parts A to D plus a language page. Print the answer key when signed in as a teacher.</div>
  </div>
  ${CSPC.UNITS.map(u => `<div class="unit"><i style="background:${u.color}"></i>Unit ${u.u}: ${esc(u.title)}</div>
  <div class="grid">${CSPC.OUTLINE.filter(o => o.unit === u.u).map(o => { const L = CSPC.get(o.id);
    return `<div class="card" style="--c:${u.color}"><span class="num">${o.id}</span><div><h2>${esc(o.title)}</h2>${L ? `<p>${esc(L.tagline)} · ${L.challenges.length} online challenges</p>
      <div class="acts"><a class="btn" href="${slug(o.id)}/lesson-plan.html">Lesson plan</a><a class="btn" href="${slug(o.id)}/slides.html">Slides</a><a class="btn" href="${slug(o.id)}/classwork.html">Classwork</a></div>` : '<p class="soon">Coming soon</p>'}</div></div>` }).join('')}${u.u === 6 ? `<div class="card" style="--c:${u.color}"><span class="num">📦</span><div><h2>Create Task Project Pack</h2><p>Printable student pack: what to submit, requirement checklist, planning sheet, 9-hour checkpoint log, test cases, video and Project Reference checklists, scoring checklist and practice written responses.</p>
      <div class="acts"><a class="btn" href="create-task/">Open the pack</a><a class="btn" href="create-task/project-pack.docx" download="ap-csp-create-task-project-pack.docx">Word copy</a></div></div></div>` : ''}</div>`).join('\n  ')}
  <div class="unit"><i style="background:#3B5BDB"></i>Pacing guide</div>
  <p class="muted" style="margin:0 0 10px">Each lesson takes about two class periods. Leave a day per unit for review and a unit test.</p>
  <table class="pace"><thead><tr><th>Unit</th><th>Lessons</th><th>Class periods</th></tr></thead><tbody>${CSPC.UNITS.map(u => { const k = CSPC.OUTLINE.filter(o => o.unit === u.u).length; return `<tr><td>Unit ${u.u}: ${esc(u.title)}</td><td>${k}</td><td>${u.u === 6 ? 'about ' + k * 2 + ', plus at least 9 hours of class time for the official task' : 'about ' + (k * 2 + 2)}</td></tr>` }).join('')}</tbody></table>
  <p class="muted" data-rfstop style="margin-top:24px;font-size:14px">${FOOT} Want the free self-study guide with topic videos or a full practice exam? See <a href="../../../apcsp/">cyberteaches.com/apcsp</a> and <a href="../../../apcsp/exam/">the AP CSP practice exam</a>.</p>
</div>
<script src="../fold.js?v=1"></script>
<script>ResFold.apply(document.querySelector('.wrap'), 'apcsp')</script>
</body></html>
`;
}

// ---------- write ----------
fs.mkdirSync(OUT, {recursive: true}); fs.mkdirSync(KEYS, {recursive: true});
fs.writeFileSync(path.join(OUT, 'index.html'), indexPage());
if (CSPC.unitOf(6)) { const d = path.join(OUT, 'create-task'); fs.mkdirSync(d, {recursive: true}); fs.writeFileSync(path.join(d, 'index.html'), projectPack()); writeDocx(projectPackDigital(), path.join(d, 'project-pack.docx'), false) }
for (const L of CSPC.LESSONS) {
  const dir = path.join(OUT, slug(L.id)); fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'lesson-plan.html'), addTag(lessonPlan(L)));
  fs.writeFileSync(path.join(dir, 'slides.html'), addTag(slides(L)));
  const cw = classwork(L);
  fs.writeFileSync(path.join(dir, 'classwork.html'), cw.html);
  fs.writeFileSync(path.join(KEYS, slug(L.id) + '.html'), cw.key);
  // Word: the student digital copy is public; the filled-in key goes to tools/apcsp/keys/ for lock.js (needs pandoc).
  writeDocx(digitalHtml(L, false), path.join(dir, 'classwork-digital.docx'), false);
  writeDocx(digitalHtml(L, true), path.join(KEYS, slug(L.id) + '-key.docx'), true);
}
console.log('Built teacher resources for', CSPC.LESSONS.length, 'lessons. Answer keys in tools/apcsp/keys/ (encrypt with tools/apcsp/lock.js).');
