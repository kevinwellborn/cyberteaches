// Rover Coding Family Edition: changes to the Rover game page for families (loaded last by academy/family/rover/index.html,
// which tools/family/build-rover.js builds from academy/index.html). The game itself is the same; this swaps the class and
// student sign-in parts for the parent account, child profiles and the Family plan (academy/family/family.js).
(function(){
  const HUB = '/academy/family/';
  const PRICE = 'The Family plan is $79 a year for up to 4 children and every Family Edition course.';
  const go = (q = '') => { location.href = HUB + q };

  // Account corner: the child who is playing, with a way back to the parent page.
  window.renderAccount = function(){
    const a = $('#account'); if(!a) return; a.innerHTML = '';
    if(!Cloud.ready) return;
    const F = window.Family;
    if(!F.parent){ const b = h('button', 'btn', 'Parent sign in'); b.onclick = () => go('?signin=1'); a.appendChild(b); return }
    const k = F.kid();
    if(k && Cloud.user){
      a.appendChild(h('div', 'who', `<span class="avatar fam-pic" aria-hidden="true">${k.pic}</span><span class="who-text"><b>${esc(k.name)}</b><small>Family Edition</small></span>`));
      const s = h('button', 'btn', 'Switch child'); s.onclick = () => go('#kids'); a.appendChild(s);
      return;
    }
    const b = h('button', 'btn primary', F.active() ? 'Pick who is playing' : 'Get the Family plan'); b.onclick = () => go(F.active() ? '#kids' : '#plan'); a.appendChild(b);
  };
  window.openSignIn = () => go('?signin=1');
  window.openJoin = () => go('#kids');
  window.signInMsg = function(unit){
    const F = window.Family, paid = F.parent && F.active();
    showMsg(paid ? 'Pick who is playing' : 'Part of the Family plan',
      paid ? '<p>Choose a child on the parent page, then come back to keep playing.</p>'
        : `<p>${LOCK_ICO} Lessons 1 to ${FREE_LAST} are free to try. <b>Lesson ${unit > 100 ? '' : unit}</b> and the rest of the course are part of the Family plan.</p><p>${PRICE} Every child gets their own stars, ranks, medals and certificates.</p>`,
      [['Not now', false], [paid ? 'Open the parent page' : 'See the Family plan', true, () => go(paid ? '#kids' : '#plan')]]);
  };

  // A small banner on the home page: who is playing, or how to get the full course.
  const banner = () => {
    const app = $('#app'); if(!app || !$('.hero', app) || $('.fam-banner', app)) return;
    const F = window.Family; let html;
    if(Cloud.user){ const k = F.kid(); html = `<b>${k ? k.pic + ' ' + esc(k.name) : ''}</b> is playing. Stars save to your family account. <a href="${HUB}">Parent page</a>` }
    else if(F.parent && F.active()) html = `Your Family plan is active. <a href="${HUB}#kids">Pick who is playing</a> to save stars and open every lesson.`;
    else if(F.parent) html = `Lessons 1 to ${FREE_LAST} are free. <a href="${HUB}#plan">Get the Family plan</a> to open all ${UNITS.length} lessons for up to 4 children.`;
    else html = `Try Lessons 1 to ${FREE_LAST} free. Parents: <a href="${HUB}">sign in or get the Family plan</a> to open all ${UNITS.length} lessons and save each child's stars.`;
    const b = h('div', 'fam-banner', html); app.insertBefore(b, app.children[1] || null);
  };
  const home = window.showHome;
  window.showHome = function(){ home.apply(this, arguments); banner() };
  Cloud.onChange(() => { if($('.hero')) banner() });
})();
