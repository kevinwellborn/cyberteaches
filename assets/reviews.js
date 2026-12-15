// "What teachers say": approved teacher reviews from Firestore publicReviews (public read, only the admin publishes;
// see academy/reviews.js). Fills every <div data-reviews data-limit="6"> on the page and un-hides its
// [data-reviews-section] parent once there is at least one review. Uses the Firestore REST API, so no Firebase SDK is loaded.
(function(){
  var URL = 'https://firestore.googleapis.com/v1/projects/cyberteaches-c7316/databases/(default)/documents/publicReviews'
    + '?pageSize=100&orderBy=approvedAt%20desc&key=AIzaSyA5Hcf67w1ePvj8OY3p-8GO_AxnM93Glj8';
  var boxes = document.querySelectorAll('[data-reviews]');
  if (!boxes.length) return;
  var css = '.ctr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}'
    + '.ctr-card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r,14px);padding:24px;margin:0;display:flex;flex-direction:column;gap:10px;box-shadow:var(--shadow)}'
    + '.ctr-stars{color:#C99212;font-size:20px;letter-spacing:2px;line-height:1}'
    + '.ctr-card blockquote{margin:0;color:var(--ink-2);font-size:15px;line-height:1.6;white-space:pre-line}'
    + '.ctr-card figcaption{margin-top:auto;padding-top:10px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}'
    + '.ctr-card figcaption b{display:block;color:var(--ink);font-size:15px}'
    + '.ctr-teach{display:block;font-size:13px;margin-top:2px}'
    + '.ctr-course{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--teal)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var esc = function(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] }) };
  var str = function(f, k){ return f[k] && f[k].stringValue || '' };
  fetch(URL, {credentials: 'omit'}).then(function(r){ return r.ok ? r.json() : null }).then(function(d){
    var list = ((d && d.documents) || []).map(function(doc){
      var f = doc.fields || {};
      return {rating: Math.max(1, Math.min(5, Number(f.rating && f.rating.integerValue) || 5)), text: str(f, 'text'), name: str(f, 'name'),
        title: str(f, 'title'), role: str(f, 'role'), school: str(f, 'school'), course: str(f, 'courseName'),
        classTaught: str(f, 'classTaught'), grades: str(f, 'gradesText')};
    }).filter(function(r){ return r.text && r.name });
    if (!list.length) return;
    boxes.forEach(function(box){
      var n = Number(box.getAttribute('data-limit')) || list.length;
      box.innerHTML = '<div class="ctr-grid">' + list.slice(0, n).map(function(r){
        var who = [r.role, r.school].filter(Boolean).map(esc).join(', ');
        var teaches = [r.classTaught ? 'Teaches ' + r.classTaught : '', r.grades ? 'Grades ' + r.grades : ''].filter(Boolean).map(esc).join(' · ');
        return '<figure class="ctr-card">' + (r.course ? '<span class="ctr-course">' + esc(r.course) + '</span>' : '')
          + '<span class="ctr-stars" role="img" aria-label="' + r.rating + ' out of 5 stars">' + '★★★★★'.slice(0, r.rating) + '</span>'
          + '<blockquote>' + esc(r.text) + '</blockquote><figcaption><b>' + esc((r.title ? r.title + ' ' : '') + r.name) + '</b>' + who + (teaches ? '<span class="ctr-teach">' + teaches + '</span>' : '') + '</figcaption></figure>';
      }).join('') + '</div>';
      var more = box.parentNode.querySelector('[data-reviews-more]');
      if (more && list.length > n) more.hidden = false;
      var sec = box.closest('[data-reviews-section]'); if (sec) sec.hidden = false;
    });
  }).catch(function(){});
})();
