// Shared code for the unit review pages (study guide and quiz), Rover Coding and Python Quest. Content comes from unit-N/data.js (window.REVIEW).
// Draws programs as blocks and maps as boards (resources.js draws the boards).
(function(){
  const NAMES = {F: ['move', 'move forward'], L: ['move', 'turn left'], R: ['move', 'turn right'], C: ['act', 'collect crystal'], X: ['act', 'fire cannon'], B: ['act', 'blast wall ahead'], call: ['func', 'call my function']};
  const COND0 = {ahead: 'path ahead', left: 'path left', right: 'path right', crystal: 'crystal here', tank: 'tank ahead', cracked: 'cracked wall ahead'};
  // "!ahead" means no path ahead (and so on).
  const COND = new Proxy({}, {get: (o, c) => typeof c === 'string' && c[0] === '!' ? 'no ' + COND0[c.slice(1)] : COND0[c]});
  // Program text: letters, "repeat 3 [ … ]", "until flag [ … ]", "untilclear [ … ]" (repeat until no tanks left),
  // "iftank [ … ]" (if tank ahead) and "if ahead [ … ] else [ … ]" (if / else; ahead, left, right, crystal, tank, cracked).
  // Unit 3 on: "set 3", "change 1", "function [ … ]" (define my function) and "call".
  // Unit 4 on: "B" blast, "ifl left and !right [ … ] else [ … ]", "while ahead [ … ]".
  // Unit 5 on: "defn [ … ]" define my function (n), "calln 3", "repn [ … ]" repeat n times.
  // Unit 6 on: "add 3" add 3 to list, "each [ … ]" for each item in list, "repi [ … ]" repeat item times.
  function parse(src){
    const t = src.replace(/\[/g, ' [ ').replace(/\]/g, ' ] ').trim().split(/\s+/); let i = 0;
    const body = () => { i++; const b = list(); i++; return b };
    const list = () => { const out = []; while(i < t.length && t[i] !== ']'){ const w = t[i++];
      if(w === 'repeat'){ const n = t[i++]; out.push({n, body: body()}) }
      else if(w === 'until'){ i++; out.push({until: true, body: body()}) }
      else if(w === 'untilclear') out.push({clear: true, body: body()});
      else if(w === 'iftank') out.push({iftank: true, body: body()});
      else if(w === 'if'){ const n = {cond: t[i++], body: body()}; if(t[i] === 'else'){ i++; n.elseBody = body() } out.push(n) }
      else if(w === 'ifl'){ const n = {cond: t[i++], op: t[i++], cond2: t[i++], body: body()}; if(t[i] === 'else'){ i++; n.elseBody = body() } out.push(n) }
      else if(w === 'while') out.push({wh: t[i++], body: body()});
      else if(w === 'function') out.push({func: true, body: body()});
      else if(w === 'defn') out.push({funcn: true, body: body()});
      else if(w === 'repn') out.push({repn: true, body: body()});
      else if(w === 'each') out.push({each: true, body: body()});
      else if(w === 'repi') out.push({repi: true, body: body()});
      else if(w === 'calln') out.push({calln: t[i++]});
      else if(w === 'add') out.push({add: t[i++]});
      else if(w === 'set') out.push({set: t[i++]});
      else if(w === 'change') out.push({change: +t[i++]});
      else out.push(w) } return out };
    return list();
  }
  const blk = w => `<span class="blk ${NAMES[w][0]}">${NAMES[w][1]}</span>`;
  const box = (cls, head, body, extra) => `<div class="rep${cls}"><div class="head">${head}</div><div class="inner">${html(body) || '&nbsp;'}</div>${extra || ''}</div>`;
  const elsePart = n => n.elseBody ? `<div class="elsel">else</div><div class="inner">${html(n.elseBody) || '&nbsp;'}</div>` : '';
  const html = p => p.map(n => typeof n === 'string' ? blk(n)
    : n.set != null ? `<span class="blk var">set steps to ${n.set}</span>`
    : n.change != null ? `<span class="blk var">change steps by ${n.change > 0 ? '+' : ''}${n.change}</span>`
    : n.add != null ? `<span class="blk list">add ${n.add} to list</span>`
    : n.calln != null ? `<span class="blk func">call my function with ${n.calln}</span>`
    : n.func ? box(' func', 'define my function', n.body)
    : n.funcn ? box(' func', 'define my function (n)', n.body)
    : n.repn ? box('', 'repeat n times', n.body)
    : n.each ? box(' list', 'for each item in list', n.body)
    : n.repi ? box('', 'repeat item times', n.body)
    : n.wh ? box('', 'repeat while ' + COND[n.wh], n.body)
    : n.op ? box(' logic', `if ${COND[n.cond]} <b>${n.op}</b> ${COND[n.cond2]}`, n.body, elsePart(n))
    : n.cond ? box(' logic', 'if ' + COND[n.cond], n.body, n.elseBody ? `<div class="elsel">else</div><div class="inner">${html(n.elseBody) || '&nbsp;'}</div>` : '')
    : n.iftank ? box(' logic', 'if tank ahead', n.body)
    : n.clear ? box('', 'repeat until no tanks left', n.body)
    : box(n.until ? ' until' : '', n.until ? 'repeat until at flag' : `repeat <span class="num">${n.n}</span> times`, n.body)).join('');
  const prog = src => `<div class="prog" aria-label="Program: ${src.replace(/untilclear/g, 'until no tanks').replace(/iftank/g, 'if tank').replace(/!/g, 'no ').replace(/"/g, '')}">${html(parse(src))}</div>`;
  const board = (rows, dir, cell) => `<div class="board" data-map="${rows.join('|')}" data-dir="${dir}" style="--cell:${cell || 40}px"></div>`;
  // Python Quest pages: o.c is Python code, q.code shows code, q.lv draws a temple (academy/python/review/pyreview.js draws it).
  const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const code = src => `<pre class="pyc">${escH(src)}</pre>`;
  const temple = lv => `<div class="pqpic" data-lv='${JSON.stringify(lv).replace(/'/g, '&#39;')}'></div>`;
  const opt = o => typeof o === 'string' ? `<span class="otext">${o}</span>` : o.c != null ? code(o.c) : o.p ? prog(o.p) : blk(o.b);
  const L = 'ABCD';
  const lessonTag = n => typeof n === 'string' ? `<span class="ltag lp">${n}</span>` : `<span class="ltag l${n}">Lesson ${n}</span>`;
  // One question. mode 'study' (answer in a details box), 'quiz' (radio buttons / number box, checked all at once at the end)
  // or 'practice' (radio buttons / number box with its own Check my answer button; the answer shows only after the student answers, see scored()).
  function question(q, i, mode){
    const name = q.id || `${mode}${i}`;
    const pic = (q.map ? board(q.map, q.dir, q.map[0].length > 9 ? 34 : 40) : '') + (q.lv ? temple(q.lv) : '') + (q.prog ? prog(q.prog) : '') + (q.code ? code(q.code) : '');
    const inputs = mode !== 'study';
    // q.order shows the answer choices in another order (a list of option numbers); each radio keeps its option number as its value.
    const ord = q.opts ? (q.order || q.opts.map((o, k) => k)) : [];
    const answer = q.kind === 'num'
      ? (inputs ? `<label class="numans">Answer: <input type="number" inputmode="numeric" min="0" name="${name}" aria-label="Answer for question ${i + 1}"></label>` : '<div class="numans">Answer: <span class="gap"></span></div>')
      : `<div class="opts">${ord.map((k, pos) => inputs
          ? `<label class="opt"><input type="radio" name="${name}" value="${k}"><b class="let">${L[pos]}</b>${opt(q.opts[k])}</label>`
          : `<div class="opt"><b class="let">${L[pos]}</b>${opt(q.opts[k])}</div>`).join('')}</div>`;
    const right = q.kind === 'num' ? `<b>${q.a}</b>` : `<b>${L[ord.indexOf(q.a)]}</b>`;
    return `<div class="q" id="${name}" data-i="${i}"${q.id ? ` data-id="${q.id}"` : ''}><div class="qn">${i + 1}</div><div class="qb">
      <p class="qt">${q.q} ${q.lesson ? lessonTag(q.lesson) : ''}${q.pts && !(window.Review || {}).hidePts ? `<span class="pts">${q.pts} points</span>` : ''}</p>${pic ? `<div class="pic">${pic}</div>` : ''}${answer}
      ${mode === 'study' ? `<details class="sol"><summary>Check your answer</summary><p>Answer: ${right}. ${q.why}</p></details>`
        : mode === 'practice' ? `${checkRow()}<div class="fb" hidden></div><p class="key">Answer: ${right}. ${q.why}</p>`
        : `<div class="fb" hidden></div><p class="key">Answer: ${right}. ${q.why}</p>`}
    </div></div>`;
  }
  // Answers for scored questions. it = {id, kind 'mc'|'num'|'fill', a, pts, why}; el is the question element (data-id).
  // kind 'open' = a written answer (Part 4 of the quizzes, REVIEW.quizOpen): worth 0 of the 100 quiz points; the teacher
  // grades it on the Teacher Dashboard (with the AI coach's help) and the grade shows here once the answers are published.
  const read = (el, it) => {
    if (it.kind === 'open') { const v = el.querySelector('textarea').value.trim(); return v === '' ? null : v.slice(0, 1500) }
    if (it.kind === 'num') { const f = el.querySelector('input[type=number]'); return f.value.trim() === '' ? null : +f.value }
    if (it.kind === 'fill') { const v = [...el.querySelectorAll('select')].map(x => x.value); return v.some(x => !x) ? null : v }
    const c = el.querySelector('input[type=radio]:checked'); return c ? +c.value : null };
  const write = (el, it, v) => {
    if (v === null || v === undefined) return;
    if (it.kind === 'open') el.querySelector('textarea').value = v;
    else if (it.kind === 'num') el.querySelector('input[type=number]').value = v;
    else if (it.kind === 'fill') el.querySelectorAll('select').forEach((x, k) => { x.value = v[k] || '' });
    else { const r = el.querySelector(`input[type=radio][value="${v}"]`); if (r) r.checked = true } };
  const earnedOf = (it, v) => v === null || v === undefined || it.kind === 'open' ? 0 : it.kind === 'fill'
    ? v.filter((x, k) => x === it.a[k]).length * it.pts / it.a.length : (v === it.a ? it.pts : 0);
  const lock = el => { el.querySelectorAll('input, select, textarea').forEach(f => { f.disabled = true }); const row = el.querySelector('.checkrow'); if (row) row.remove() };
  const pts = n => `${n} point${n === 1 ? '' : 's'}`;
  // Review.hidePts (set by a quiz with written answers): the quiz is 75 + 25 points (academy/score100.js), so the raw points
  // of each question are not shown.
  const ptsTag = n => window.Review.hidePts ? '' : `<b>+${pts(n)}</b>. `;
  // Show right or wrong, the points, the right answer and why. Returns the points earned.
  function reveal(el, it, v){
    if (it.kind === 'open') return revealOpen(el, it, v);
    const earned = earnedOf(it, v); let html;
    if (it.kind === 'fill') {
      const right = it.a.map((x, k) => !!v && v[k] === x), n = right.filter(Boolean).length;
      el.querySelectorAll('select').forEach((x, k) => x.classList.add(right[k] ? 'right' : 'wrong'));
      html = (n === it.a.length ? '✓ All correct! ' : `${n ? '½ ' : '✗ '}You got ${n} of ${it.a.length} blanks. `) + `${ptsTag(earned)}The answer${it.a.length > 1 ? 's are' : ' is'}: <b>${it.a.join('</b>, <b>')}</b>.`;
    } else html = (earned ? '✓ Correct! ' : `✗ ${v === null || v === undefined ? 'No answer.' : 'Not quite.'} The answer is <b>${it.kind === 'num' ? it.a : L[it.order ? it.order.indexOf(it.a) : it.a]}</b>. `) + `${ptsTag(earned)}${it.why || ''}`;
    lock(el);
    el.classList.remove('ok', 'no', 'part'); el.classList.add(earned === it.pts ? 'ok' : earned ? 'part' : 'no');
    const fb = el.querySelector('.fb'); fb.hidden = false; fb.className = 'fb ' + (earned === it.pts ? 'ok' : earned ? 'part' : 'no'); fb.innerHTML = html;
    return earned;
  }
  // A written answer: shows the teacher's grade (it.graded = {score, max, fb}) or that it is not graded yet. Returns 0
  // (written answers are scored on their own, not in the 100 quiz points).
  function revealOpen(el, it, v){
    lock(el); const g = it.graded, fb = el.querySelector('.fb'); fb.hidden = false;
    el.classList.remove('ok', 'no', 'part');
    if (!g) { fb.className = 'fb'; fb.innerHTML = v ? '✍️ Your teacher has not graded this answer yet.' : 'No answer.'; return 0 }
    const c = g.score === g.max ? 'ok' : g.score ? 'part' : 'no'; el.classList.add(c); fb.className = 'fb ' + c;
    fb.innerHTML = `✍️ <b>${g.score} / ${pts(g.max)}</b>${g.fb ? '. ' + escH(g.fb) : ''}`;
    return 0;
  }
  function openQuestion(q, i, id){
    return `<div class="q openq" data-id="${id}"><div class="qn">${i + 1}</div><div class="qb">
      <p class="qt">${q.q} <span class="pts">${window.Review.hidePts ? '' : pts(q.points.length) + ' · '}graded by your teacher</span></p>
      ${q.frame ? `<p class="frame"><b>Sentence starter:</b> <i>${escH(q.frame)}</i></p>` : ''}
      <textarea rows="5" maxlength="1500" aria-label="Your answer to question ${i + 1}" placeholder="Write your answer in full sentences."></textarea>
      <div class="fb" hidden></div><p class="key">Sample answer: ${escH(q.sample)}<br>Points: ${q.points.map(escH).join(' · ')}</p></div></div>`;
  }
  // A fill-in sentence: a menu of bank words for each ____. check adds the study guide's Check my answer button.
  function fillQuestion(f, i, id, bank, points, check){
    let k = 0; const menu = () => `<select aria-label="Blank ${++k}"><option value="">choose…</option>${bank.map(w => `<option>${w}</option>`).join('')}</select><span class="print-only fillgap"></span>`;
    return `<div class="q fillq" data-id="${id}"><div class="qn">${i + 1}</div><div class="qb">
      <p class="qt">${f.s.replace(/____/g, menu)} ${window.Review.hidePts ? '' : `<span class="pts">${pts(points)}</span>`}</p>
      ${check ? checkRow() : ''}<div class="fb" hidden></div><p class="key">Answer: <b>${f.a.join('</b>, <b>')}</b>.</p></div></div>`;
  }

  // Scored practice (study guide): the student answers first, then Check my answer shows the points, the right answer and why.
  // Only the first answer counts: after checking, the question is locked. Answers are kept in this browser (storeKey),
  // so a reload keeps them. items: [{id, kind 'mc'|'num'|'fill', a, pts, why}], each drawn in root as an element with data-id.
  // onUpdate({earned, done, count, total, restoring}) runs after each check.
  function scored({root, items, storeKey, onUpdate}){
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(storeKey) || '{}') || {} } catch (e) {}
    const res = {}, total = items.reduce((t, it) => t + it.pts, 0);
    const report = restoring => onUpdate && onUpdate({earned: Object.values(res).reduce((t, x) => t + x, 0), done: Object.keys(res).length, count: items.length, total, restoring});
    items.forEach(it => {
      const el = root.querySelector(`[data-id="${it.id}"]`); if (!el) return;
      const msg = el.querySelector('.pickmsg');
      const check = () => { if (res[it.id] !== undefined) return; const v = read(el, it);
        if (v === null) { msg.textContent = it.kind === 'num' ? 'Type a number first.' : it.kind === 'fill' ? 'Fill every blank first.' : 'Pick an answer first.'; return }
        saved[it.id] = v; try { localStorage.setItem(storeKey, JSON.stringify(saved)) } catch (e) {}
        res[it.id] = reveal(el, it, v); report(false) };
      el.querySelector('.check1').onclick = check;
      el.querySelectorAll('input, select').forEach(f => { f.addEventListener('input', () => { msg.textContent = '' });
        if (f.type === 'number') f.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check() } }) });
      if (saved[it.id] !== undefined && saved[it.id] !== null) { write(el, it, saved[it.id]); res[it.id] = reveal(el, it, saved[it.id]) }
    });
    report(true);
    return {total, results: res};
  }
  const checkRow = pts => `<div class="checkrow noprint"><button class="btn sm primary check1" type="button">Check my answer</button><span class="pickmsg"></span></div>`;
  // Shuffle that is the same every time for the same seed (so a student's quiz keeps its order when they reload).
  function shuffler(seedText){
    let h = 2166136261; for (const ch of String(seedText)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) }
    const rnd = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
    return list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  }
  // Skipped questions grouped by their part, for Focus.askSkip: [{name: 'Part 1. Vocabulary', nums: ['2', '5']}, ...].
  // The part is the nearest <h2> before the question (quiz) or the heading of its section (study guide); the number is its .qn.
  function skipGroups(els){
    const g = [];
    els.forEach(el => {
      let h = el.previousElementSibling; while (h && h.tagName !== 'H2') h = h.previousElementSibling;
      if (!h) { const sec = el.closest('section'); h = sec && sec.querySelector('h2') }
      const name = h ? [...h.childNodes].filter(n => !(n.classList && n.classList.contains('pts'))).map(n => n.textContent).join('').trim().replace(/^\d+\.\s*/, '') : '';
      const num = ((el.querySelector('.qn') || {}).textContent || '').trim() || '?', last = g[g.length - 1];
      if (last && last.name === name) last.nums.push(num); else g.push({name, nums: [num]});
    });
    return g;
  }
  window.Review = {skipGroups, parse, prog, board, blk, code, temple, question, scored, checkRow, fillQuestion, openQuestion, read, write, earnedOf, lock, reveal, lessonTag, shuffler, LETTERS: L};
})();
