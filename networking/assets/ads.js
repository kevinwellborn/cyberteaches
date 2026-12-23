/* Feature spots for the AP Networking pages (no ads: the site shows no book or third-party ads).
   Any <div data-ad="strip"></div> on a page becomes one entry from CT_ADS, starting at a random entry each visit.
   Each entry: title, text, cta (button text), url, and either img (an image path) or art (short cover text). */
window.CT_ADS = [
  { title: "AP Networking Classroom Edition", text: "Teaching a class? Challenges in every lesson, a Teacher Dashboard, lesson locks and a teacher kit.", cta: "Open it", url: "/academy/apnetworking/", art: "🖧" },
  { title: "Quiz Battle", text: "Run a live quiz game on the projector. Students answer on any device.", cta: "Host a game", url: "/academy/quiz/host.html", art: "⚡" },
  { title: "Student privacy", text: "No third-party ads, and student data is never sold.", cta: "Read more", url: "/privacy/", art: "🔒" },
  { title: "Free video lessons", text: "Lab walkthroughs and lessons on YouTube @CyberTeaches.", cta: "Subscribe", url: "https://www.youtube.com/@cyberteaches?sub_confirmation=1", art: "▶" }
];
(function () {
  var ads = window.CT_ADS || [];
  if (!ads.length) return;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var i = Math.floor(Math.random() * ads.length);
  document.querySelectorAll('[data-ad]').forEach(function (slot) {
    var a = ads[i++ % ads.length];
    var art = a.img ? '<img class="ad-art" src="' + esc(a.img) + '" alt="">' : '<span class="ad-art" aria-hidden="true">' + esc(a.art || '') + '</span>';
    slot.outerHTML = '<a class="ad ad-' + slot.dataset.ad + '" href="' + esc(a.url) + '" ' + (/^https?:/.test(a.url) ? 'target="_blank" rel="noopener"' : '') + '><span class="ad-tag">Free</span>' + art +
      '<span class="ad-text"><b>' + esc(a.title) + '</b><span class="ad-sub">' + esc(a.text) + '</span></span><span class="ad-cta">' + esc(a.cta) + ' →</span></a>';
  });
})();
