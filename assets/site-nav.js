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
    var ON = false; // turn on once the helpChat function is deployed (functions/README.md). Try it early with ?helpchat=1
    if (!ON && !/[?&]helpchat=1/.test(location.search)) return;
    if (/^\/academy\/quiz\//.test(location.pathname) || document.getElementById('cth-btn')) return;
    var q = '?v=1'; // bump when assets/help/chat.js or chat.css change
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/help/chat.css' + q; document.head.appendChild(css);
    var js = document.createElement('script'); js.src = '/assets/help/chat.js' + q; js.defer = true; document.head.appendChild(js);
  }
  function start() { init(); helpChat(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
