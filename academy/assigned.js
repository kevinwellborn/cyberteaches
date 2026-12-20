// Assigned course: a teacher picks ONE course for each class (classes/{code}.course). A student in that class who
// opens a different course page sees a "Your class uses ..." screen with a button to their course.
// Teachers, the admin, visitors, students with no class and classes with no course (made before this) see every course.
// Simple student view: on their OWN course page, such students get a plain page: no site menus, breadcrumbs, footer,
// course-kind bar, teacher/parent links or links to other courses; just a small bar with their course, class and Sign out.
// The flag localStorage 'ct-student' = {name, url} lets assets/site-nav.js show "Back to my course" on other pages.
// Load after cloud.js:  <script src="/academy/assigned.js?v=5" data-course="apcyber"></script>
(function(){
  const me = document.currentScript, HERE = me && me.dataset.course;
  const Cloud = window.Cloud;
  if(!HERE || !Cloud || !Cloud.onChange) return;
  const COURSES = {
    rover: ['Rover Coding', '/academy/'],
    python: ['Python Quest', '/academy/python/'],
    apcyber: ['AP Cybersecurity Classroom Edition', '/academy/apcyber/'],
    apcsp: ['AP CSP Classroom Edition', '/academy/apcsp/'],
    apnetworking: ['AP Networking Classroom Edition', '/academy/apnetworking/'],
    digcit: ['Digital Citizenship Classroom Edition', '/academy/digcit/'],
    aifound: ['AI Foundations Classroom Edition', '/academy/aifound/'],
    apcsa: ['AP CSA Classroom Edition', '/academy/apcsa/'],
    aiolympiad: ['AI Olympiad Classroom Edition', '/academy/aiolympiad/'],
    aiexplorers: ['AI Explorers Classroom Edition', '/academy/aiexplorers/'],
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  // On the join page (?join, ?class, ?next) the student is still picking a class: don't cover it.
  const joining = () => HERE === 'rover' && /[?&](join|class|next)=/.test(location.search);
  const cache = {};   // class code -> class data, so moving around the site doesn't read it again
  let key = '';
  const hide = () => { const o = document.getElementById('ct-assigned'); if(o) o.remove(); document.documentElement.style.overflow = '' };
  function show(cls, u){
    hide();
    const [name, url] = COURSES[cls.course];
    const o = document.createElement('div');
    o.id = 'ct-assigned'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'ct-assigned-h');
    o.style.cssText = 'position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.72);font-family:inherit';
    o.innerHTML = `<div style="max-width:460px;width:100%;background:#fff;color:#0f172a;border-radius:18px;padding:28px 24px;box-shadow:0 20px 50px rgba(0,0,0,.3);text-align:center">
      <img src="/logo.png" alt="" width="48" height="48" style="border-radius:10px">
      <h2 id="ct-assigned-h" style="margin:12px 0 8px;font-size:24px">Your class uses ${esc(name)}</h2>
      <p style="margin:0 0 18px;color:#475569;font-size:16px;line-height:1.5">Your teacher picked <b>${esc(name)}</b> for <b>${esc(cls.name || cls.code)}</b>. Go there to do your lessons.</p>
      <a href="${url}" id="ct-assigned-go" style="display:inline-block;background:#0F766E;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px;font-size:17px">Go to ${esc(name)}</a>
      <p style="margin:18px 0 0;font-size:14px;color:#64748b">${Cloud.isStudentLogin(u) ? '' : '<a href="/academy/?join=1" style="color:#0F766E">Change class</a> · '}<button type="button" id="ct-assigned-out" style="background:none;border:0;padding:0;color:#0F766E;text-decoration:underline;font:inherit;cursor:pointer">Sign out</button></p></div>`;
    document.body.appendChild(o);
    document.documentElement.style.overflow = 'hidden';
    o.querySelector('#ct-assigned-out').onclick = () => { hide(); Cloud.signOut() };
    o.querySelector('#ct-assigned-go').focus();
  }
  async function classOf(code){
    if(code in cache) return cache[code];
    let cls = null;
    try { cls = Cloud.restGet ? await Cloud.restGet('classes/' + code) : null }
    catch(e){ try { cls = await Cloud.findClass(code) } catch(e2){ console.error(e2) } }
    if(!cls && Cloud.findClass) try { cls = await Cloud.findClass(code) } catch(e){}
    return cache[code] = cls ? {code, ...cls} : null;
  }
  async function isStaff(u){
    if(Cloud.isAdmin && Cloud.isAdmin(u)) return true;
    if(Cloud.isStudentLogin(u) || !Cloud.restGet) return false;
    try { const t = await Cloud.restGet('teachers/' + u.uid); return !!(t && t.status === 'approved') } catch(e){ return false }
  }
  const OTHER = Object.keys(COURSES).filter(k => k !== 'rover' && k !== HERE);
  const CSS = `html.ct-student .ctn-menu,html.ct-student .ctn-burger,html.ct-student .ctn-cta,html.ct-student .ctn-crumbs,html.ct-student .ctn-ed,
html.ct-student .ctf,html.ct-student .freenote,html.ct-student .guest-note,
html.ct-student a[href*="teacher.html"],html.ct-student a[href*="/resources/"],html.ct-student a[href*="homeschool"],html.ct-student a[href*="apcybersecurity/"],
${OTHER.map(k => `html.ct-student a[href*="${k}/"]`).join(',')}{display:none!important}
.ct-sbar{display:none}
html.ct-student .ct-sbar{display:flex;align-items:center;gap:10px;margin-left:auto;font-size:14px;color:#475569;flex-wrap:wrap;justify-content:flex-end}
.ct-sbar b{color:#0f172a}
.ct-sbar button{font:inherit;font-weight:600;padding:7px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;cursor:pointer}`;
  function studentMode(on, cls, u){
    const root = document.documentElement;
    try { if(on) localStorage.setItem('ct-student', JSON.stringify({name: COURSES[HERE][0], url: COURSES[HERE][1]})); else localStorage.removeItem('ct-student') } catch(e){}
    root.classList.toggle('ct-student', !!on);
    if(on){ const back = document.querySelector('.ct-back,.ct-lock'); if(back){ back.remove(); root.style.overflow = '' } }
    if(!on) return;
    if(!document.getElementById('ct-student-css')){ const st = document.createElement('style'); st.id = 'ct-student-css'; st.textContent = CSS; document.head.appendChild(st) }
    const bar = document.querySelector('.ctn-bar');
    if(bar){
      const brand = bar.querySelector('.ctn-brand'); if(brand){ brand.href = COURSES[HERE][1]; brand.setAttribute('aria-label', COURSES[HERE][0] + ' home') }
      let sb = bar.querySelector('.ct-sbar');
      if(!sb){ sb = document.createElement('div'); sb.className = 'ct-sbar'; bar.appendChild(sb) }
      const who = u.displayName || 'Student';
      sb.innerHTML = `<span><b>${esc(COURSES[HERE][0])}</b> · ${esc(cls.name || cls.code)} · ${esc(who)}</span><button type="button">Sign out</button>`;
      sb.querySelector('button').onclick = () => { studentMode(false); Cloud.signOut() };
    }
  }
  // ?signout=1 (from the lock screen on other pages): sign out here, then show the course signed out.
  let signingOut = /[?&]signout=1/.test(location.search);
  if(signingOut) try { const q = new URLSearchParams(location.search); q.delete('signout'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash) } catch(e){}
  Cloud.onChange(async c => {
    if(signingOut && c.ready){ signingOut = false; studentMode(false); if(c.user){ Cloud.signOut(); return } }
    const u = c.user, code = u && c.profile && c.profile.classCode;
    const k = (u ? u.uid : '') + '|' + (code || '');
    if(!c.ready) return;
    if(k === key) return;
    key = k; hide();
    if(!code){ studentMode(false); return }
    if(joining()) return;
    const cls = await classOf(code);
    if(k !== key) return;
    if(!cls || !COURSES[cls.course]){ studentMode(false); return }
    if(await isStaff(u)){ studentMode(false); return }
    if(k !== key || joining()) return;
    if(cls.course === HERE) studentMode(true, cls, u);
    else { studentMode(false); show(cls, u) }
  });
})();
