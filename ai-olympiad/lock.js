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
    const S = g.AIO_STORE || {}, opts = ['course', 'bundle'].map(k => S[k]).filter(o => o && o.link);
    const signIn = state === 'out' ? `<button class="b" type="button" onclick="aioSelfSignIn()">Sign in</button>` : '';
    const note = state === 'none'
      ? `<p>You are signed in as <b>${esc(who)}</b>, but Unit ${u} is not open for this account. If you bought full access, <a href="/ai-olympiad/redeem/">redeem your code</a> while signed in with this account.</p>`
      : state === 'out' ? `<p>Already in a class, or already bought full access? <b>Sign in</b> with the student's account and your units will appear here.</p>` : '';
    const buy = opts.length ? `<div style="border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin:22px 0 4px">
        <p style="margin:0 0 4px"><b>Studying on your own?</b> Get full access to Units 2 to 11: every lesson, exercise, boss round and mock exam.</p>
        <p style="display:flex;gap:12px;flex-wrap:wrap;margin:14px 0 4px">${opts.map((o, i) => `<a class="b${i ? '' : ' pri'}" href="${esc(o.link)}">${esc(o.name)}: $${esc(o.price)}</a>`).join('')}</p>
        <p class="note" style="margin:8px 0 0">One-time payment for 12 months of access. After paying you get a code by email. <a href="/ai-olympiad/access/">What's included</a> · <a href="/ai-olympiad/redeem/">Have a code? Redeem it</a></p></div>`
      : `<p class="note"><a href="/ai-olympiad/redeem/">Have an access code? Redeem it</a></p>`;
    return `<h1>🔒 Unit ${u} is locked</h1><p class="lead">Unit 1 is free for everyone. Unit ${u} and the units after it are open to students in a teacher's class (the AI Olympiad Classroom Edition) and to students with full access.</p>
      ${note}${buy}<p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">${signIn}<a class="b" href="/ai-olympiad/">Start with Unit 1, free</a><a class="b" href="/academy/aiolympiad/">Classroom Edition</a></p>`;
  };
  g.aioSelfSignIn = function(){
    const C = g.Cloud; if(!C || !C.signIn) return;
    C.signIn().catch(e => { console.error(e); alert('Sign-in did not work. If you use a school account, your school may block it. Try again, or sign in from the Classroom Edition.') });
  };
})(window);
