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
    var q = '?v=4'; // bump when assets/help/chat.js or chat.css change
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/help/chat.css' + q; document.head.appendChild(css);
    var js = document.createElement('script'); js.src = '/assets/help/chat.js' + q; js.defer = true; document.head.appendChild(js);
  }
  // A student whose class has an assigned course (academy/assigned.js sets localStorage 'ct-student') can only use
  // that course: every other page of the site shows a lock screen with a button back to it.
  // Still open: their own course (and its reviews, labs and certificates), Quiz Battle (join with a game PIN),
  // joining or changing a class (?join / ?class) and the Teacher Dashboard page (it has its own sign-in checks).
  function studentLock() {
    var st = null; try { st = JSON.parse(localStorage.getItem('ct-student') || 'null'); } catch (e) {}
    if (!st || !st.url || !st.name) return;
    var p = location.pathname.replace(/index\.html$/, ''), u = st.url;
    var mine = u === '/academy/'
      ? (p === '/academy/' || /^\/academy\/(review\/|certificate\.html)/.test(p))
      : p.indexOf(u) === 0;
    if (mine || /^\/academy\/(quiz\/|teacher\.html)/.test(p) || /[?&](join|class|next)=/.test(location.search)) return;
    var o = document.createElement('div');
    o.className = 'ct-lock';
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'ct-lock-h');
    o.style.cssText = 'position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:20px;background:#0f172a;font-family:system-ui,sans-serif';
    var box = document.createElement('div');
    box.style.cssText = 'max-width:440px;width:100%;background:#fff;color:#0f172a;border-radius:18px;padding:28px 24px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)';
    var h = document.createElement('h2'); h.id = 'ct-lock-h'; h.textContent = '🔒 This page is locked';
    h.style.cssText = 'margin:0 0 8px;font-size:24px';
    var t = document.createElement('p'); t.textContent = 'Your class uses ' + st.name + '. Your teacher set it up so you can only open your course.';
    t.style.cssText = 'margin:0 0 18px;color:#475569;font-size:16px;line-height:1.5';
    var a = document.createElement('a'); a.href = u; a.textContent = 'Go to my course';
    a.style.cssText = 'display:inline-block;background:#0F766E;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px;font-size:17px';
    var out = document.createElement('p'); out.style.cssText = 'margin:18px 0 0;font-size:14px;color:#64748b';
    var so = document.createElement('a'); so.href = u + (u.indexOf('?') < 0 ? '?' : '&') + 'signout=1'; so.textContent = 'Not you? Sign out';
    so.style.cssText = 'color:#0F766E';
    out.appendChild(so);
    box.appendChild(h); box.appendChild(t); box.appendChild(a); box.appendChild(out); o.appendChild(box);
    document.body.appendChild(o);
    document.documentElement.style.overflow = 'hidden';
    a.focus();
  }
  // Backup videos (assets/video-backup.js): only on pages that show a YouTube video or link, now or later.
  function videoBackup() {
    var sel = 'iframe[src*="youtu"],a[href*="youtube.com/watch"],a[href*="youtu.be/"]';
    function load() {
      if (window.CT_VIDEO_BACKUP_LOADED || document.getElementById('ct-vb')) return true;
      if (!document.querySelector(sel)) return false;
      var s = document.createElement('script'); s.id = 'ct-vb'; s.defer = true; s.src = '/assets/video-backup.js?v=1';
      document.head.appendChild(s);
      return true;
    }
    if (load() || !window.MutationObserver) return;
    var t = 0, mo = new MutationObserver(function () {
      clearTimeout(t); t = setTimeout(function () { if (load()) mo.disconnect(); }, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 60000);
  }
  function start() { init(); studentLock(); helpChat(); videoBackup(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
