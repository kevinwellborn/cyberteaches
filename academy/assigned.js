// Assigned course: a teacher picks ONE course for each class (classes/{code}.course). A student in that class who
// opens a different course page sees a "Your class uses ..." screen with a button to their course.
// Teachers, the admin, visitors, students with no class and classes with no course (made before this) see every course.
// Load after cloud.js:  <script src="/academy/assigned.js?v=1" data-course="apcyber"></script>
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
    aiolympiad: ['AI Olympiad Classroom Edition', '/academy/aiolympiad/'],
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
  Cloud.onChange(async c => {
    const u = c.user, code = u && c.profile && c.profile.classCode;
    const k = (u ? u.uid : '') + '|' + (code || '');
    if(k === key) return;
    key = k; hide();
    if(!code || joining()) return;
    const cls = await classOf(code);
    if(k !== key || !cls || !COURSES[cls.course] || cls.course === HERE) return;
    if(await isStaff(u)) return;
    if(k === key && !joining()) show(cls, u);
  });
})();
