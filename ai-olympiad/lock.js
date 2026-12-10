// AI Olympiad self-study, Units 2 and up. The lessons are not in these pages: they load from Firestore after sign-in
// (/academy/aiolympiad/paid.js), and the Firestore rules decide who may read them. Each unit page calls
// aioSelfStart(unit, stub, boot): boot(lessons, open) runs the page once, with the full lessons or with the stub
// (titles only, everything locked). aioSelfLock(unit) is the lock screen.
(function(g){
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  let state = 'out';   // out = signed out, none = signed in but this unit is not open for them, offline = no sign-in
  g.aioSelfStart = function(u, stub, boot){
    let booted = false, tried = null;
    const go = (L, open) => { if(booted) return; booted = true; boot(L, open) };
    const C = g.Cloud;
    if(!C || !C.enabled || !g.AIO || !g.AIO.loadSelf){ state = 'offline'; return go(stub, false) }
    // Slow or blocked sign-in (some school filters): show the locked page instead of "Loading" forever.
    setTimeout(() => { if(!booted){ state = 'offline'; go(stub, false) } }, 20000);
    C.onChange(c => {
      if(!c.ready) return;
      if(!c.user){ state = 'out'; return go(stub, false) }
      if(booted && tried !== c.user.uid){ location.reload(); return }   // signed in from the lock screen
      if(tried === c.user.uid) return;
      tried = c.user.uid;
      g.AIO.loadSelf(u).then(L => { if(L && L.length) go(L, true); else { state = 'none'; go(stub, false) } });
    });
  };
  g.aioSelfLock = function(u){
    const C = g.Cloud, who = C && C.user ? (C.user.displayName || C.user.email || 'your account') : '';
    const signIn = state === 'out' ? `<button class="b pri" type="button" onclick="aioSelfSignIn()">Sign in</button>` : '';
    const note = state === 'none'
      ? `<p>You are signed in as <b>${esc(who)}</b>, but Unit ${u} is not open for this account yet.</p>`
      : state === 'out' ? `<p>Already in a class? <b>Sign in</b> with the account you use in class, and the units your teacher opened will appear here.</p>` : '';
    return `<h1>🔒 Unit ${u} is locked</h1><p class="lead">Unit 1 is free for everyone. Unit ${u} and the units after it are open to students in a teacher's class, in the AI Olympiad Classroom Edition.</p>
      ${note}<p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">${signIn}<a class="b${signIn ? '' : ' pri'}" href="/academy/aiolympiad/">Open the Classroom Edition</a><a class="b" href="/ai-olympiad/">Start with Unit 1, free</a></p>`;
  };
  g.aioSelfSignIn = function(){
    const C = g.Cloud; if(!C || !C.signIn) return;
    C.signIn().catch(e => { console.error(e); alert('Sign-in did not work. If you use a school account, your school may block it. Try again, or sign in from the Classroom Edition.') });
  };
})(window);
