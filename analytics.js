/* CyberTeaches visitor counting (Google Analytics 4, Firebase project cyberteaches-c7316).
   Loaded with <script async src="/analytics.js?v=2"> on every page, but counts only public information pages
   (see the student-page list below).
   - Never blocks the page: gtag.js loads in the background; if a network
     (e.g. school Cisco Umbrella) blocks it, the site works exactly the same.
   - No ad features: Google signals and ad personalization are turned off,
     and no names, emails or student ids are ever sent. */
(function () {
  var ID = 'G-FQGRZEZTGB';
  try {
    var h = location.hostname;
    // Only count the real site (not local testing or previews).
    if (!/(^|\.)cyberteaches\.com$/.test(h) && !/\.github\.io$/.test(h)) return;
    // No analytics at all on pages students learn on: courses, lessons, practice exams, quizzes, games,
    // the Teacher Dashboard and certificates. Google Analytics runs only on public information pages
    // (home, about, for teachers, curriculum overviews), for school student privacy reviews.
    if (/^\/(academy|apcsa|apcsp|apcybersecurity|ap-cyber|apnetworking|networking|app-builder|securityplus|python|ai-olympiad|vocabulary|tools|rover)(\/|\.html|$)/.test(location.pathname)
      || /^\/teacher\.html$/.test(location.pathname)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    s.onerror = function () {}; // blocked? ignore quietly
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* never break the page */ }
})();
