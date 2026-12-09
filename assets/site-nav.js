// CyberTeaches shared header: phone menu button, one dropdown open at a time, close on outside click or Escape.
(function () {
  // Full-width footer (and header after a resize) even when the page's <body> has side padding.
  function fit() {
    var b = document.body, s = getComputedStyle(b), r = b.getBoundingClientRect(), w = document.documentElement.clientWidth;
    var ml = -(r.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft)) + 'px';
    var mr = -(w - r.right + parseFloat(s.borderRightWidth) + parseFloat(s.paddingRight)) + 'px';
    document.querySelectorAll('.ctn,.ctf').forEach(function (n) {
      if (n.parentNode !== b) return;
      n.style.marginLeft = ml; n.style.marginRight = mr;
      if (n.classList.contains('ctf')) n.style.marginBottom = -parseFloat(s.paddingBottom) + 'px';
    });
  }
  function init() {
    fit();
    window.addEventListener('resize', fit);
    var nav = document.querySelector('.ctn');
    if (!nav || nav.dataset.ready) return;
    nav.dataset.ready = '1';
    var burger = nav.querySelector('.ctn-burger');
    var dds = nav.querySelectorAll('.ctn-dd');
    function closeAll(except) { dds.forEach(function (d) { if (d !== except) d.removeAttribute('open'); }); }
    dds.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) closeAll(d); }); });
    if (burger) burger.addEventListener('click', function () {
      var open = !nav.classList.contains('ctn-open');
      nav.classList.toggle('ctn-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) closeAll();
    });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var open = nav.querySelector('.ctn-dd[open]');
      if (open) { open.removeAttribute('open'); open.querySelector('summary').focus(); }
    });
  }
  // "Ask CyberTeaches" help chat bubble (assets/help/). Not on live game screens, where it would cover controls.
  function helpChat() {
    var ON = true; // helpChat deployed 2026-12-05. Set false to hide the bubble everywhere
    if (!ON && !/[?&]helpchat=1/.test(location.search)) return;
    if (/^\/academy\/quiz\//.test(location.pathname) || document.getElementById('cth-btn')) return;
    var q = '?v=1'; // bump when assets/help/chat.js or chat.css change
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/help/chat.css' + q; document.head.appendChild(css);
    var js = document.createElement('script'); js.src = '/assets/help/chat.js' + q; js.defer = true; document.head.appendChild(js);
  }
  // A student whose class has an assigned course (academy/assigned.js sets localStorage 'ct-student') gets a
  // "Back to my course" bar on every other page, so the site stays simple for them.
  function studentBack() {
    var st = null; try { st = JSON.parse(localStorage.getItem('ct-student') || 'null'); } catch (e) {}
    if (!st || !st.url || !st.name) return;
    var p = location.pathname, u = st.url;
    var mine = u === '/academy/' ? (p === '/academy/' || p === '/academy/index.html') : p.indexOf(u) === 0;
    if (mine || /^\/academy\/teacher\.html/.test(p) || /[?&](join|class)=/.test(location.search)) return;
    var bar = document.createElement('div');
    bar.className = 'ct-back';
    bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Your course');
    bar.style.cssText = 'position:sticky;top:0;z-index:8000;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 16px;background:#0F766E;color:#fff;font:600 15px/1.3 system-ui,sans-serif;text-align:center';
    var t = document.createElement('span'); t.textContent = 'You are signed in as a student. Your class uses ' + st.name + '.';
    var a = document.createElement('a'); a.href = u; a.textContent = 'Go to my course';
    a.style.cssText = 'background:#fff;color:#0F766E;padding:6px 14px;border-radius:10px;text-decoration:none;font-weight:700';
    bar.appendChild(t); bar.appendChild(a);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  function start() { init(); helpChat(); studentBack(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
