// CyberTeaches AI learning helpers, browser side. Answers come from the learnHelp Cloud Function
// (functions/index.js + functions/learn.js). Nothing is sent until the student clicks a button, and nothing is saved.
//   CTAI.on()        true when the AI helpers are switched on (ON below, or ?ai=1 to try them early)
//   CTAI.ask(tool, fields, done)   calls the function; done(err, result)
//   CTAI.frq(root, opts)           adds "Get AI feedback" to the free-response cards of a practice exam score report
//   CTAI.hintBox(el, get, note)    adds "Ask the AI coach" to a puzzle; get() -> {course, level, program, result}; note = optional line under the button
//   CTAI.ellBox(el, get)           adds "Explain in my language" to a puzzle; get() -> {course, level}
(function () {
  var ON = true; // learnHelp deployed 2026-12-06. Set false to hide every AI helper button (functions/README.md, "AI learning helpers")
  var ENDPOINT = 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/learnHelp';
  try { var dev = localStorage.getItem('cyberteaches:aiEndpoint'); if (dev && /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(dev)) ENDPOINT = dev; } catch (e) {}
  if (!document.getElementById('ctai-css')) {
    var l = document.createElement('link'); l.id = 'ctai-css'; l.rel = 'stylesheet'; l.href = '/assets/ai/ai.css?v=3';
    document.head.appendChild(l);
  }
  // The teacher can turn AI helpers off for a class; a student in that class gets this flag (academy/cloud.js, classAI).
  function classOff() { try { return !!localStorage.getItem('ct-ai-off'); } catch (e) { return false; } }
  if (classOff()) document.documentElement.classList.add('ctai-off');
  if (!document.getElementById('ctai-off-css')) {
    var st = document.createElement('style'); st.id = 'ctai-off-css';
    st.textContent = 'html.ctai-off [class^="ctai-"],html.ctai-off [class*=" ctai-"]{display:none!important}';
    document.head.appendChild(st);
  }
  function on() { return !classOff() && (ON || /[?&]ai=1/.test(location.search)); }
  function visitor() {
    var k = 'cyberteaches:help:id'; // same id as the help chat, so limits are per browser
    try {
      var v = localStorage.getItem(k);
      if (!v) { v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem(k, v); }
      return v;
    } catch (e) { return 'none'; }
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ask(tool, fields, done) {
    if (classOff()) return done('Your teacher turned off the AI helpers for your class.');
    var body = {tool: tool, visitor: visitor()};
    for (var k in fields) body[k] = fields[k];
    var x = new XMLHttpRequest();
    x.open('POST', ENDPOINT); x.setRequestHeader('Content-Type', 'application/json'); x.timeout = 70000;
    x.onload = function () {
      var r = null; try { r = JSON.parse(x.responseText); } catch (e) {}
      if (x.status === 200 && r && !r.error) done(null, r);
      else done((r && r.error) || 'Sorry, AI feedback is not working right now. Please try again in a moment.');
    };
    x.onerror = x.ontimeout = function () { done('Could not reach AI feedback. Check your internet connection and try again.'); };
    x.send(JSON.stringify(body));
  }

  // opts: {exam: 'apcyber-1', answer: function(part) -> text, check: function(part, pointIndex) -> checkbox or null}
  // Each card needs <div class="ctai-frq" data-part="..."></div> where the button goes.
  function frq(root, opts) {
    if (!on()) return;
    [].forEach.call(root.querySelectorAll('.ctai-frq[data-part]'), function (box) {
      var part = box.getAttribute('data-part');
      box.innerHTML = '<button type="button" class="btn ctai-go"><span aria-hidden="true">✨</span> Get AI feedback</button>'
        + '<span class="ctai-note">An AI coach checks your answer against the scoring points. It can make mistakes.</span><div class="ctai-out" aria-live="polite"></div>';
      var btn = box.querySelector('.ctai-go'), out = box.querySelector('.ctai-out');
      btn.onclick = function () {
        var answer = String(opts.answer(part) || '').trim();
        if (answer.length < 5) { out.innerHTML = '<p class="ctai-err">Write an answer first, then ask for feedback.</p>'; return; }
        btn.disabled = true; btn.lastChild.textContent = ' Checking your answer...';
        out.innerHTML = '<p class="ctai-wait">The AI coach is reading your answer. This takes about 10 seconds.</p>';
        ask('frq', {exam: opts.exam, part: part, answer: answer}, function (err, r) {
          btn.disabled = false; btn.lastChild.textContent = ' Get AI feedback again';
          if (err) { out.innerHTML = '<p class="ctai-err">' + esc(err) + '</p>'; return; }
          var h = '<div class="ctai-card"><div class="ctai-head"><b>AI feedback</b><span class="ctai-score">' + r.score + ' / ' + r.max + ' point' + (r.max > 1 ? 's' : '') + '</span></div><ol class="ctai-pts">';
          r.points.forEach(function (p, i) {
            h += '<li class="' + (p.earned ? 'ok' : 'no') + '"><span class="ctai-mark">' + (p.earned ? '✓ Earned' : '✗ Not yet') + '</span> ' + esc(p.reason) + '</li>';
          });
          h += '</ol>' + (r.strength ? '<p><b>What you did well:</b> ' + esc(r.strength) + '</p>' : '')
            + (r.nextStep ? '<p><b>Next step:</b> ' + esc(r.nextStep) + '</p>' : '')
            + (opts.check ? '<button type="button" class="btn small ctai-use">Check the boxes the AI gave points for</button>' : '')
            + '<p class="ctai-note">' + esc(opts.note || 'Points are numbered in the same order as the scoring guidelines above. You decide your final score.') + '</p></div>';
          out.innerHTML = h;
          var use = out.querySelector('.ctai-use');
          if (use) use.onclick = function () {
            r.points.forEach(function (p, i) {
              var c = opts.check(part, i);
              if (c && c.checked !== p.earned) { c.checked = p.earned; c.dispatchEvent(new Event('change')); }
            });
            use.textContent = 'Boxes updated'; use.disabled = true;
          };
        });
      };
    });
  }
  // The AI hint coach on a Rover or Python puzzle. One hint at a time; the button rests 20 seconds after each hint,
  // so students try the hint before asking again.
  function hintBox(el, get, note) {
    if (!on() || !el) return;
    el.innerHTML = '<div class="ctai-hint"><button type="button" class="btn ctai-ask"><span aria-hidden="true">🤖</span> Ask the AI coach</button>'
      + '<span class="ctai-note">' + esc(note || 'Stuck? The coach looks at your program and gives a hint, not the answer.') + '</span><div class="ctai-hout" aria-live="polite"></div></div>';
    var btn = el.querySelector('.ctai-ask'), out = el.querySelector('.ctai-hout'), label = btn.lastChild;
    btn.onclick = function () {
      var g = get() || {};
      btn.disabled = true; label.textContent = ' Thinking...';
      ask('hint', {course: g.course, level: g.level, program: g.program || '', result: g.result || ''}, function (err, r) {
        if (err) { out.innerHTML = '<p class="ctai-err">' + esc(err) + '</p>'; btn.disabled = false; label.textContent = ' Ask the AI coach'; return; }
        out.innerHTML = '<p class="ctai-tip"><b>🤖 Coach:</b> ' + esc(r.hint) + '</p>';
        var left = 20; label.textContent = ' Try it first (' + left + ')';
        var t = setInterval(function () { left--; if (left <= 0) { clearInterval(t); btn.disabled = false; label.textContent = ' Ask for another hint'; } else label.textContent = ' Try it first (' + left + ')'; }, 1000);
      });
    };
  }
  // Must match LANGS in functions/learn.js (test.js checks). Native names so students can find their own language.
  var LANGS = [['es', 'Español (Spanish)'], ['zh', '中文 (Chinese)'], ['vi', 'Tiếng Việt (Vietnamese)'], ['ar', 'العربية (Arabic)', 1],
    ['tl', 'Tagalog'], ['ko', '한국어 (Korean)'], ['ru', 'Русский (Russian)'], ['uk', 'Українська (Ukrainian)'], ['pt', 'Português (Portuguese)'],
    ['fr', 'Français (French)'], ['ht', 'Kreyòl ayisyen (Haitian Creole)'], ['hi', 'हिन्दी (Hindi)'], ['pa', 'ਪੰਜਾਬੀ (Punjabi)'], ['ur', 'اردو (Urdu)', 1],
    ['fa', 'فارسی (Farsi)', 1], ['so', 'Soomaali (Somali)'], ['hmn', 'Hmoob (Hmong)'], ['ja', '日本語 (Japanese)'], ['am', 'አማርኛ (Amharic)'], ['sw', 'Kiswahili (Swahili)'], ['tr', 'Türkçe (Turkish)']];
  function ellBox(el, get) {
    if (!on() || !el) return;
    var saved = ''; try { saved = localStorage.getItem('cyberteaches:ellLang') || ''; } catch (e) {}
    var opts = '<option value="">🌎 My language…</option>';
    for (var i = 0; i < LANGS.length; i++) opts += '<option value="' + LANGS[i][0] + '"' + (LANGS[i][0] === saved ? ' selected' : '') + '>' + esc(LANGS[i][1]) + '</option>';
    el.innerHTML = '<div class="ctai-ell"><label class="ctai-ellpick"><span class="sr-only">Language</span><select>' + opts + '</select></label>'
      + '<button type="button" class="btn ctai-ask"><span aria-hidden="true">🌎</span> Explain in my language</button><div class="ctai-eout" aria-live="polite"></div></div>';
    var sel = el.querySelector('select'), btn = el.querySelector('.ctai-ask'), out = el.querySelector('.ctai-eout'), label = btn.lastChild;
    btn.onclick = function () {
      var lang = sel.value;
      if (!lang) { out.innerHTML = '<p class="ctai-err">Pick your language first.</p>'; sel.focus(); return; }
      try { localStorage.setItem('cyberteaches:ellLang', lang); } catch (e) {}
      var g = get() || {}, rtl = LANGS.some(function (l) { return l[0] === lang && l[2]; });
      btn.disabled = true; label.textContent = ' Working...';
      ask('ell', {course: g.course, level: g.level, lang: lang}, function (err, r) {
        btn.disabled = false; label.textContent = ' Explain in my language';
        if (err) { out.innerHTML = '<p class="ctai-err">' + esc(err) + '</p>'; return; }
        var w = '';
        for (var i = 0; i < (r.words || []).length; i++) w += '<li><b dir="ltr">' + esc(r.words[i].en) + '</b> = ' + esc(r.words[i].home) + '</li>';
        out.innerHTML = '<div class="ctai-tip" lang="' + lang + '" dir="' + (rtl ? 'rtl' : 'ltr') + '"><p>' + esc(r.explain).replace(/\n+/g, '</p><p>') + '</p>'
          + (w ? '<ul class="ctai-words">' + w + '</ul>' : '') + '</div><p class="ctai-note">Explained by AI. Ask your teacher if something is not clear.</p>';
      });
    };
  }
  window.CTAI = {on: on, ask: ask, frq: frq, hintBox: hintBox, ellBox: ellBox, esc: esc};
})();
