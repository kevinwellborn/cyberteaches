// CyberTeaches backup videos: every YouTube video on the site keeps playing from YouTube, and switches to its
// Bunny Stream copy when YouTube is blocked (school filters) or the video is gone (deleted, private, channel down).
// Loaded by assets/site-nav.js only on pages that show a YouTube video or link.
// The YouTube id -> Bunny id list is assets/video-backup.json (made by tools/video-backup/bunny.js). A video with
// no Bunny copy yet is left alone, so an empty list changes nothing.
// Manual switch (also remembered): ?video=backup or ?video=youtube in the page address, or the
// "Video not playing? Watch the backup copy" link under each video.
(function () {
  if (window.CT_VIDEO_BACKUP_LOADED) return;
  window.CT_VIDEO_BACKUP_LOADED = true;
  var KEY = 'cyberteaches:videoSource';
  var YT = /^https?:\/\/(?:www\.)?(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?(?:.*&)?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  var lib = '', map = {}, mode = 'auto', ytOk = null, waiting = [];

  try {
    var q = new URLSearchParams(location.search).get('video');
    if (q === 'backup' || q === 'youtube' || q === 'auto') localStorage.setItem(KEY, q);
    mode = localStorage.getItem(KEY) || 'auto';
  } catch (e) {}

  function idOf(url) { var m = YT.exec(url || ''); return m ? m[1] : ''; }
  function bunny(id, kind) {
    var b = map[id];
    return b ? 'https://player.mediadelivery.net/' + kind + '/' + encodeURIComponent(b.lib || lib) + '/' + encodeURIComponent(b.id || b) + '?autoplay=false&preload=false' : '';
  }

  // Try to load a picture from YouTube: if it fails or takes too long, YouTube is blocked here.
  function img(src, ms, done) {
    var i = new Image(), t = setTimeout(function () { i.onload = i.onerror = null; done(false, i); }, ms);
    i.onload = function () { clearTimeout(t); done(true, i); };
    i.onerror = function () { clearTimeout(t); done(false, i); };
    i.src = src;
  }
  function checkYouTube(cb) {
    if (mode === 'backup') return cb(false);
    if (mode === 'youtube') return cb(true);
    if (ytOk !== null) return cb(ytOk);
    waiting.push(cb);
    if (waiting.length > 1) return;
    img('https://www.youtube.com/favicon.ico?ct=' + Date.now(), 6000, function (ok) {
      ytOk = ok;
      waiting.splice(0).forEach(function (f) { f(ok); });
    });
  }
  // A removed or private video's thumbnail is YouTube's small grey placeholder (120 px wide).
  function checkVideo(id, cb) {
    if (mode !== 'auto') return cb(true);
    img('https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', 6000, function (ok, i) { cb(ok && i.naturalWidth > 120); });
  }

  function note(el, text, linkText, onClick) {
    var p = document.createElement('p');
    p.className = 'ct-vb-note';
    p.style.cssText = 'margin:6px 0 0;font-size:14px;color:#475569;font-family:system-ui,sans-serif';
    p.appendChild(document.createTextNode(text + ' '));
    var a = document.createElement('a');
    a.href = '#'; a.textContent = linkText; a.style.color = '#0F766E';
    a.addEventListener('click', function (e) { e.preventDefault(); onClick(); });
    p.appendChild(a);
    var box = el.parentNode && el.parentNode.children.length === 1 && el.parentNode !== document.body ? el.parentNode : el;
    box.parentNode.insertBefore(p, box.nextSibling);
    return p;
  }

  function useBackup(f, id) {
    if (f.dataset.ctVb === 'backup') return;
    f.dataset.ctVb = 'backup';
    f.dataset.ctYt = f.src;
    f.src = bunny(id, 'embed');
    var allow = f.getAttribute('allow') || '';
    if (allow.indexOf('autoplay') < 0) f.setAttribute('allow', 'autoplay; ' + allow);
    f.setAttribute('allowfullscreen', '');
    if (f.ctNote) f.ctNote.remove();
    f.ctNote = note(f, 'Playing the CyberTeaches backup copy of this video.', 'Try YouTube instead', function () {
      try { localStorage.setItem(KEY, 'youtube'); } catch (e) {}
      f.ctNote.remove(); f.dataset.ctVb = 'youtube'; f.src = f.dataset.ctYt;
      f.ctNote = note(f, 'Video not playing?', 'Watch the backup copy', function () { try { localStorage.setItem(KEY, 'backup'); } catch (e) {} useBackup(f, id); });
    });
  }

  function frame(f) {
    var id = idOf(f.src);
    if (!id || !map[id] || f.dataset.ctVb) return;
    f.dataset.ctVb = 'youtube';
    f.ctNote = note(f, 'Video not playing?', 'Watch the backup copy', function () {
      try { localStorage.setItem(KEY, 'backup'); } catch (e) {}
      useBackup(f, id);
    });
    checkYouTube(function (ok) {
      if (!ok) return useBackup(f, id);
      checkVideo(id, function (there) { if (!there) useBackup(f, id); });
    });
  }

  function link(a) {
    var id = idOf(a.href);
    if (!id || !map[id] || a.dataset.ctVb) return;
    a.dataset.ctVb = '1';
    checkYouTube(function (ok) {
      function swap() { a.dataset.ctYt = a.href; a.href = bunny(id, 'play'); a.title = 'CyberTeaches backup copy'; }
      if (!ok) return swap();
      checkVideo(id, function (there) { if (!there) swap(); });
    });
  }

  function scan(root) {
    (root || document).querySelectorAll('iframe[src*="youtu"]').forEach(frame);
    (root || document).querySelectorAll('a[href*="youtu"]').forEach(link);
  }

  function start() {
    var st = document.createElement('style');
    st.textContent = '@media print{.ct-vb-note{display:none!important}}';
    document.head.appendChild(st);
    scan();
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 150); })
      .observe(document.body, { childList: true, subtree: true });
  }

  fetch('/assets/video-backup.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.videos || !Object.keys(d.videos).length || !d.library) return;
      lib = String(d.library); map = d.videos;
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
    })
    .catch(function () {});
})();
