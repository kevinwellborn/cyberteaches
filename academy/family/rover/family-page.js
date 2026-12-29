// Rover Coding Family Edition: changes to the Rover game page for families (loaded last by academy/family/rover/index.html,
// which tools/family/build-rover.js builds from academy/index.html). The game itself is the same; this swaps the class and
// student sign-in parts for the parent account, child profiles and the Family plan (academy/family/family.js).
(function(){
  const HUB = '/academy/family/';
  // Kevin 2026-12-29: a free family registration (approved once the parent's email is confirmed) opens Lessons 4 to 28.
  const PRICE = 'A family account is free: a parent registers on the parent page and confirms their email, and every lesson opens for up to 4 children.';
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
      const s = h('button', 'btn', F.child ? 'My courses' : 'Switch child'); s.onclick = () => go(F.child ? '' : '#kids'); a.appendChild(s);
      return;
    }
    const b = h('button', 'btn primary', F.roverOpen() ? 'Pick who is playing' : 'Register your family (free)'); b.onclick = () => go(F.roverOpen() ? '#kids' : ''); a.appendChild(b);
  };
  window.openSignIn = () => go('?signin=1');
  window.openJoin = () => go('#kids');
  window.signInMsg = function(unit){
    const F = window.Family, open = F.parent && F.roverOpen();
    showMsg(open ? 'Pick who is playing' : 'Open with a free family account',
      open ? '<p>Choose a child on the parent page, then come back to keep playing.</p>'
        : `<p>${LOCK_ICO} Lessons 1 to ${FREE_LAST} are free to try. <b>Lesson ${unit > 100 ? '' : unit}</b> and the rest of the course open with a free family account.</p><p>${PRICE} Every child gets their own stars, ranks, medals and certificates. Children with a family login sign in on the parent page.</p>`,
      [['Not now', false], [open ? 'Open the parent page' : 'Go to the parent page', true, () => go(open ? '#kids' : '')]]);
  };

  // A small banner on the home page: who is playing, or how to get the full course.
  const banner = () => {
    const app = $('#app'); if(!app || !$('.hero', app) || $('.fam-banner', app)) return;
    const F = window.Family; let html;
    if(Cloud.user){ const k = F.kid(); html = `<b>${k ? k.pic + ' ' + esc(k.name) : ''}</b> is playing. Stars save to your family account. <a href="${HUB}">Parent page</a>` }
    else if(F.parent && F.roverOpen()) html = `Your family account is ready. <a href="${HUB}#kids">Pick who is playing</a> to save stars and open every lesson.`;
    else if(F.parent) html = `Lessons 1 to ${FREE_LAST} are free. <a href="${HUB}">Finish your free family registration</a> to open all ${UNITS.length} lessons for up to 4 children.`;
    else html = `Try Lessons 1 to ${FREE_LAST} free. Parents: <a href="${HUB}">register your family free</a> to open all ${UNITS.length} lessons and save each child's stars. Kids with a family login: <a href="${HUB}">sign in here</a>.`;
    const b = h('div', 'fam-banner', html); app.insertBefore(b, app.children[1] || null);
  };
  const home = window.showHome;
  window.showHome = function(){ home.apply(this, arguments); banner(); extras() };

  // ---- Family self-study setup (same as the other parent/homeschool courses): placement quiz + AI help with a parent's OK ----
  // Rover is for younger children, so in the Family Edition the AI coach and "Explain in my language" stay off until a
  // parent turns them on for this device (localStorage ctfam:ai-ok). The classroom page (academy/index.html) is unchanged.
  const AIKEY = 'ctfam:ai-ok', PLACEKEY = 'rover-placement-v1';
  const aiOk = () => { try { return localStorage.getItem(AIKEY) === '1' } catch(e){ return false } };
  const isParent = () => { const F = window.Family, p = F && F.parent; return !!(p && !(F.isChildLogin && F.isChildLogin(p))) };
  const st = document.createElement('style');
  st.textContent = '.fam-ai-off{margin:10px 0;padding:10px 14px;border-radius:12px;border:1px dashed var(--line);font-size:15px;color:var(--muted)}'
    + '.fam-ai-off .btn{margin-left:8px}.fam-ai-err{color:#b3261e;min-height:1.2em;margin:6px 0 0}.fam-extra{margin:-6px 0 14px;font-size:15px;color:var(--muted)}'
    + '.fam-extra a,.fam-extra .linkbtn{color:var(--accent);font-weight:700}';
  document.head.appendChild(st);
  const CTAI = window.CTAI, pending = [];
  const COACH_NOTE = 'Stuck? The coach looks at your program and gives a hint, not the answer. Ask a grown-up if something is not clear.';
  if(CTAI){
    const hint = CTAI.hintBox, ell = CTAI.ellBox;
    const renderAll = () => { pending.splice(0).forEach(p => { if(!p.el.isConnected) return; p.el.innerHTML = ''; p.kind === 'hint' ? hint.call(CTAI, p.el, p.get, COACH_NOTE) : ell.call(CTAI, p.el, p.get) }) };
    CTAI.hintBox = function(el, get){
      if(!el || !CTAI.on()) return;
      if(aiOk()) return hint.call(CTAI, el, get, COACH_NOTE);
      pending.push({kind:'hint', el, get});
      el.innerHTML = '<div class="fam-ai-off"><span aria-hidden="true">🤖</span> The AI coach and "Explain in my language" are off. A parent can turn them on.<button type="button" class="btn">Parent: turn on</button></div>';
      el.querySelector('button').onclick = () => parentOk(renderAll);
    };
    CTAI.ellBox = function(el, get){ if(!el || !CTAI.on()) return; if(aiOk()) return ell.call(CTAI, el, get); pending.push({kind:'ell', el, get}) };
  }
  function parentOk(done){
    const F = window.Family;
    if(!isParent()){
      showMsg('Ask a parent', '<p>A parent turns on AI help while signed in to the parent account on this device.</p>',
        [['Not now', false], ['Parent sign in', true, () => go('?signin=1')]]);
      return;
    }
    const email = String(F.parent.email || '').trim().toLowerCase();
    showMsg('For parents: AI help',
      '<p>The <b>AI coach</b> gives your child one hint at a time about their own program (not the answer). <b>Explain in my language</b> explains the puzzle in another language.</p>'
      + '<p>To write the answer, the puzzle number and your child\'s blocks are sent to an AI service. No name, email or account is sent, and nothing is saved.</p>'
      + (email ? '<p>To turn it on for this device, type the email of your parent account.</p>' + studentInput('famAiEmail', 'Parent account email', 'type="email" maxlength="120" autocapitalize="none"') : '')
      + '<p class="fam-ai-err" id="famAiErr" aria-live="polite"></p>',
      [['Cancel', false], ['Turn on AI help', true, () => {
        if(email){ const v = ($('#famAiEmail') || {}).value || ''; if(v.trim().toLowerCase() !== email){ $('#famAiErr').textContent = 'That is not the email of the parent account.'; return false } }
        try { localStorage.setItem(AIKEY, '1') } catch(e){}
        if(done) done(); if($('.hero')) extras();
      }]]);
  }
  // Home page: the placement quiz, and (for the parent) whether AI help is on for this device.
  function extras(){
    const app = $('#app'); if(!app || !$('.hero', app)) return;
    let box = $('.fam-extra', app); if(!box){ box = h('p', 'fam-extra'); const b = $('.fam-banner', app); b ? b.after(box) : app.insertBefore(box, app.children[1] || null) }
    let place = null; try { place = JSON.parse(localStorage.getItem(PLACEKEY) || 'null') } catch(e){}
    const START = [0, 1, 4, 7, 11, 14, 17, 20, 23, 26];
    const lesson = place && place.v === 1 ? START[place.start] : 0;
    let html = lesson ? `Placement quiz: start with <a href="${location.pathname}#lesson-${lesson}">Lesson ${lesson}</a> · <a href="/academy/family/rover/placement/">see the result</a>`
      : 'Not sure where to start? Take the optional <a href="/academy/family/rover/placement/">placement quiz</a> (16 questions).';
    if(isParent()) html += ` · AI help on this device: <b>${aiOk() ? 'on' : 'off'}</b> <button type="button" class="linkbtn">${aiOk() ? 'Turn off' : 'Turn on'}</button>`;
    box.innerHTML = html;
    const t = $('.linkbtn', box);
    if(t) t.onclick = () => { if(aiOk()){ try { localStorage.removeItem(AIKEY) } catch(e){} extras() } else parentOk() };
  }
  // #lesson-N (links from the placement quiz): open the first puzzle of Lesson N at the child's level.
  const lessonLink = () => {
    const m = location.hash.match(/^#lesson-(\d+)$/); if(!m) return;
    const l = (typeof levelsOf === 'function' ? levelsOf(curLevel, +m[1]) : [])[0];
    location.replace(location.pathname + location.search + (l ? '#puzzle-' + l.n : '#home'));
  };
  window.addEventListener('hashchange', lessonLink); lessonLink();
  Cloud.onChange(() => { if($('.hero')){ banner(); extras() } });
})();
