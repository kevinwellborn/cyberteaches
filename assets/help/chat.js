// "Ask CyberTeaches" help chat bubble. Loaded on every page by assets/site-nav.js.
// Answers come from the helpChat Cloud Function (functions/index.js), which reads assets/help/site-guide.md.
// The conversation stays in this browser tab only (sessionStorage). Nothing is sent until the visitor asks.
(function () {
  if (window.top !== window || document.getElementById('cth-btn')) return;
  // A student whose teacher turned AI helpers off for the class gets no AI chat (academy/cloud.js sets this flag).
  try { if (localStorage.getItem('ct-ai-off')) return; } catch (e) {}
  if (!document.getElementById('cth-off-css')) {
    var st = document.createElement('style'); st.id = 'cth-off-css';
    st.textContent = 'html.ctai-off .cth-btn,html.ctai-off .cth-panel{display:none!important}';
    document.head.appendChild(st);
  }
  var ENDPOINT = 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/helpChat';
  try { var dev = localStorage.getItem('cyberteaches:helpEndpoint'); if (dev && /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(dev)) ENDPOINT = dev; } catch (e) {}
  var KEY = 'cyberteaches:help', MAX = 500;
  var IDEAS = ['What is free?', 'How do I join my class?', 'How do I get a teacher account?', 'How can parents sign up?', 'Which course should I start with?'];
  var HELLO = 'Hi! I can answer questions about CyberTeaches: courses, signing in, classes, teacher and parent accounts. What would you like to know?';

  function load() { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { try { sessionStorage.setItem(KEY, JSON.stringify(list.slice(-20))); } catch (e) {} }
  function visitor() {
    try {
      var v = localStorage.getItem(KEY + ':id');
      if (!v) { v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem(KEY + ':id', v); }
      return v;
    } catch (e) { return 'none'; }
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // Plain text in, safe HTML out: only site paths (/academy/), cyberteaches.com and YouTube links become links.
  function format(text) {
    var h = esc(text);
    h = h.replace(/(^|[\s(])((?:https:\/\/(?:www\.)?(?:cyberteaches\.com|youtube\.com|www\.youtube\.com))?\/[a-z0-9\-_/.]*(?:\?[a-z0-9=&;\-_]*)?(?:#[a-z0-9\-_]*)?)/gi, function (m, pre, url) {
      var trail = (url.match(/[.,;:!?)]+$/) || [''])[0];
      url = url.slice(0, url.length - trail.length);
      if (url.length < 2 || url.indexOf('//') === 0) return m;
      var ext = /^https:\/\/(www\.)?youtube/.test(url);
      return pre + '<a href="' + url + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + url.replace(/^https:\/\/(www\.)?cyberteaches\.com/, '') + '</a>' + trail;
    });
    h = h.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    return h.split(/\n{2,}/).map(function (p) { return '<p>' + p.replace(/\n/g, '<br>') + '</p>'; }).join('');
  }

  var btn = document.createElement('button');
  btn.id = 'cth-btn'; btn.type = 'button'; btn.className = 'cth-btn';
  btn.setAttribute('aria-label', 'Open the help chat'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4.5 3.6A.6.6 0 0 1 3.5 21V18H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm4 7.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm4 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm4 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"/></svg><span>Help</span>';
  // On the course game screens the button is a small round icon that sits under pop-ups, so it doesn't cover the game.
  if (/^\/academy\/(index\.html)?$|^\/academy\/(python|apcyber)\/(index\.html)?$/.test(location.pathname)) btn.classList.add('cth-mini');
  document.body.appendChild(btn);

  var panel, list, form, box, sendBtn, busy = false;
  function build() {
    panel = document.createElement('section');
    panel.className = 'cth-panel'; panel.id = 'cth-panel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Ask CyberTeaches help chat');
    panel.innerHTML = '<header class="cth-head"><div><b>Ask CyberTeaches</b><small>Questions about this website</small></div>'
      + '<button type="button" class="cth-x" aria-label="Close the help chat">&times;</button></header>'
      + '<div class="cth-list" aria-live="polite"></div>'
      + '<form class="cth-form"><label class="cth-sr" for="cth-q">Your question</label>'
      + '<textarea id="cth-q" rows="1" maxlength="' + MAX + '" placeholder="Type your question"></textarea>'
      + '<button type="submit" class="cth-send" aria-label="Send">&#10148;</button></form>'
      + '<p class="cth-note">AI answers can be wrong. Please don\'t type your name, email or passwords. <button type="button" class="cth-clear">Start over</button></p>'
      + '<p class="cth-note cth-human">Need a person? <a href="/about/?topic=general#contact">Contact CyberTeaches</a>.</p>';
    document.body.appendChild(panel);
    list = panel.querySelector('.cth-list'); form = panel.querySelector('form'); box = panel.querySelector('textarea'); sendBtn = panel.querySelector('.cth-send');
    panel.querySelector('.cth-x').addEventListener('click', close);
    panel.querySelector('.cth-clear').addEventListener('click', function () { save([]); render(); box.focus(); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(box.value); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(box.value); } });
    box.addEventListener('input', function () { box.style.height = 'auto'; box.style.height = Math.min(box.scrollHeight, 120) + 'px'; });
    render();
  }
  function bubble(role, html) {
    var d = document.createElement('div');
    d.className = 'cth-msg cth-' + role; d.innerHTML = html;
    list.appendChild(d); list.scrollTop = list.scrollHeight;
    return d;
  }
  function render() {
    list.innerHTML = '';
    bubble('assistant', format(HELLO));
    var msgs = load();
    msgs.forEach(function (m) { bubble(m.role, m.role === 'user' ? '<p>' + esc(m.text) + '</p>' : format(m.text)); });
    if (!msgs.length) {
      var ideas = document.createElement('div'); ideas.className = 'cth-ideas';
      IDEAS.forEach(function (q) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = q;
        b.addEventListener('click', function () { ask(q); });
        ideas.appendChild(b);
      });
      list.appendChild(ideas);
    }
  }
  function ask(q) {
    q = String(q || '').trim().slice(0, MAX);
    if (!q || busy) return;
    var msgs = load(); msgs.push({role: 'user', text: q}); save(msgs);
    var ideas = list.querySelector('.cth-ideas'); if (ideas) ideas.remove();
    bubble('user', '<p>' + esc(q) + '</p>');
    box.value = ''; box.style.height = 'auto';
    busy = true; sendBtn.disabled = true;
    var wait = bubble('assistant cth-wait', '<p><span></span><span></span><span></span><span class="cth-sr">Thinking</span></p>');
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 30000);
    fetch(ENDPOINT, {method: 'POST', headers: {'Content-Type': 'application/json'}, signal: ctrl ? ctrl.signal : undefined,
      body: JSON.stringify({messages: msgs.slice(-8), visitor: visitor(), page: location.pathname})})
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) { return d && d.reply ? String(d.reply) : ''; })
      .catch(function () { return ''; })
      .then(function (reply) {
        clearTimeout(timer); wait.remove(); busy = false; sendBtn.disabled = false;
        if (!reply) { bubble('assistant cth-err', '<p>Sorry, the help chat could not be reached. Check your connection and try again, or <a href="/about/?topic=support#contact">contact CyberTeaches with the contact form</a>.</p>'); return; }
        var m = load(); m.push({role: 'assistant', text: reply}); save(m);
        bubble('assistant', format(reply));
        box.focus();
      });
  }
  function open() {
    if (!panel) build();
    panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.classList.add('cth-hide');
    setTimeout(function () { box.focus(); list.scrollTop = list.scrollHeight; }, 30);
  }
  function close() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.classList.remove('cth-hide'); btn.focus(); }
  btn.addEventListener('click', function () { if (panel && !panel.hidden) close(); else open(); });
})();
