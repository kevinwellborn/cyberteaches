// academy/focus.js: "Left page" tracking and optional full screen for graded quizzes (window.Focus).
// Shared by the Rover and Python Quest review quizzes and study guides, and the unit reviews of the Classroom Editions.
// (The AP Cyber Semester 1 Final keeps its own copy of this logic in academy/apcyber/course.js, PR #298.)
//
// Why: students opened an AI helper in a browser side panel (or another tab or app) to see answers, then closed it.
// A web page can't block other apps or browser panels; it can only notice that it lost the focus. So:
// - Every time the page is hidden (another tab or app) or loses focus (another window, a side panel, the address bar),
//   the time away is counted. Blips under half a second are ignored.
// - The count is kept in localStorage per quiz (reloading doesn't reset it) and sent WITH the score:
//   entry.away (times), awayS (seconds in all), fsx (full-screen exits), awayLog ('m:ss+Ns,...' = minutes into the quiz + time away).
//   Cloud.saveReview / saveGuide add it for the review.uN / review.gN keys; the Classroom Editions add it to data.reviews.uN.
// - Full screen: when the teacher turns on "Full screen for quizzes" (classes/{code}.examFs), a cover asks the student to
//   go (back) to full screen, and each exit is counted.
// The page calls Focus.start(key, {active, fs}) when a student's attempt begins, Focus.data(key) when it sends the score,
// and Focus.finish(key) after it was sent. Focus.pause() / resume() around confirm() boxes (they take the focus).
// Teacher Dashboard helpers: Focus.chip(entry) (small badge for a score cell) and Focus.csv(entry) (4 CSV values).
(function(){
  const MIN_MS = 500, MAX_LOG = 40;
  let cur = null;   // {key, st: {n, ms, fs, log, start}, since, pause, active, fs, entered}
  const C = () => window.Cloud;
  const uid = () => (C() && C().user && C().user.uid) || 'guest';
  const lsKey = k => 'ct-focus-' + uid() + '-' + k;
  const fresh = () => ({n: 0, ms: 0, fs: 0, log: [], start: Date.now()});
  const load = k => { try { const v = JSON.parse(localStorage.getItem(lsKey(k)) || 'null'); return v && typeof v.n === 'number' ? v : null } catch(e){ return null } };
  const store = () => { if(cur) try { localStorage.setItem(lsKey(cur.key), JSON.stringify(cur.st)) } catch(e){} };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const canFs = () => !!(document.documentElement.requestFullscreen && document.fullscreenEnabled !== false);
  const live = () => !!cur && (!cur.active || cur.active());
  const fsMode = () => live() && cur.fs === true && canFs();
  const mmss = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

  // ---------- UI: a small notice at the bottom of the screen, and the full-screen cover ----------
  function css(){
    if(document.getElementById('ctFocusCss')) return;
    const s = document.createElement('style'); s.id = 'ctFocusCss';
    s.textContent = `.ctfocus-note{position:fixed;left:12px;bottom:12px;z-index:2147483000;max-width:min(440px,calc(100vw - 24px));background:#FFF8E6;color:#4A3A00;border:1px solid #E8C35A;border-radius:12px;padding:8px 12px;font:14px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.12)}
.ctfocus-note.warn{background:#FFF0EE;color:#7A1A12;border-color:#E59A92}
.ctfocus-note button{font:inherit;font-size:12px;margin-left:6px;border:0;background:none;color:inherit;text-decoration:underline;cursor:pointer;padding:0}
.ctfocus-note.min{padding:6px 10px}.ctfocus-note.min .ctfocus-txt{display:none}
.ctfocus-gate{position:fixed;inset:0;z-index:2147483001;background:#0F2A2A;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:17px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
.ctfocus-gate[hidden],.ctfocus-note[hidden]{display:none}
.ctfocus-gate div{max-width:520px}.ctfocus-gate h2{font-size:26px;margin:0 0 10px;color:#fff}
.ctfocus-gate button{margin-top:16px;font:inherit;font-weight:700;font-size:18px;padding:12px 22px;border-radius:12px;border:0;background:#F2B705;color:#1B1B1B;cursor:pointer}
@media print{.ctfocus-note,.ctfocus-gate{display:none!important}}`;
    document.head.appendChild(s);
  }
  let noteEl = null, gateEl = null, small = false;
  function ui(){
    if(!document.body) return;
    css();
    if(!noteEl){
      noteEl = document.createElement('div'); noteEl.className = 'ctfocus-note'; noteEl.setAttribute('role', 'status'); noteEl.hidden = true;
      document.body.appendChild(noteEl);
      noteEl.addEventListener('click', ev => { if(ev.target.closest('button')){ small = !small; draw() } });
    }
    if(!gateEl){
      gateEl = document.createElement('div'); gateEl.className = 'ctfocus-gate'; gateEl.hidden = true;
      gateEl.innerHTML = `<div><h2>⛶ This quiz runs in full screen</h2><p>Your teacher set this quiz to full screen. Leaving full screen is recorded, and your teacher sees it.</p><button type="button">Go to full screen</button></div>`;
      document.body.appendChild(gateEl);
      gateEl.querySelector('button').onclick = enterFs;
    }
  }
  function draw(){
    ui(); if(!noteEl) return;
    const on = live(); noteEl.hidden = !on;
    if(gateEl) gateEl.hidden = !(fsMode() && !document.fullscreenElement && !cur.pause);
    if(!on) return;
    const a = cur.st, left = a.n || a.fs;
    noteEl.classList.toggle('warn', !!left); noteEl.classList.toggle('min', small);
    const msg = left
      ? `You left ${[a.n ? `this page <b>${plural(a.n, 'time')}</b>` : '', a.fs ? `full screen <b>${plural(a.fs, 'time')}</b>` : ''].filter(Boolean).join(' and ')}. Your teacher sees this. Stay on this page until you turn it in.`
      : `Stay on this page until you turn it in. Leaving it (another tab, app or window, or a side panel such as an AI helper) is recorded, and your teacher sees it.${fsMode() ? ' Leaving full screen is recorded too.' : ''}`;
    noteEl.innerHTML = `👀 <span class="ctfocus-txt">${msg}</span>${small && left ? ` <b>${a.n + a.fs}</b>` : ''}<button type="button" aria-label="${small ? 'Show the note' : 'Make the note smaller'}">${small ? 'show' : 'hide'}</button>`;
  }
  function enterFs(){ const d = document.documentElement; if(d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(e => console.warn('Full screen', e)) }

  // ---------- counting ----------
  function awayStart(){ if(!live() || cur.pause || cur.since) return; cur.since = Date.now() }
  function awayEnd(){
    if(!cur || !cur.since) return;
    const ms = Date.now() - cur.since, t = cur.since - cur.st.start; cur.since = 0;
    if(ms < MIN_MS || !live()) return;
    const a = cur.st; a.n++; a.ms += ms;
    if(a.log.length < MAX_LOG) a.log.push(`${mmss(Math.max(0, t))}+${Math.round(ms / 1000)}s`);
    store(); draw();
  }
  document.addEventListener('visibilitychange', () => { if(document.hidden) awayStart(); else if(document.hasFocus()) awayEnd() });
  addEventListener('blur', awayStart);
  addEventListener('focus', awayEnd);
  document.addEventListener('fullscreenchange', () => {
    if(document.fullscreenElement){ if(cur) cur.entered = true }
    else if(cur && cur.entered && fsMode() && !cur.pause){ cur.st.fs++; store() }
    draw();
  });
  // Single-page courses change route without reloading: keep the note and the cover in step.
  addEventListener('hashchange', () => setTimeout(draw, 0));
  setInterval(() => { if(cur) draw() }, 1500);

  // The class's "Full screen for quizzes" switch (classes/{code}.examFs), read once per page.
  let clsP = null;
  function classFs(){
    const c = C(), code = c && c.profile && c.profile.classCode;
    if(!code) return Promise.resolve(false);
    if(!clsP) clsP = (c.findClass ? c.findClass(code) : Promise.reject()).catch(() => c.restGet ? c.restGet('classes/' + code) : null)
      .then(d => !!(d && d.examFs)).catch(() => false);
    return clsP;
  }

  const Focus = window.Focus = {
    // Skipped questions (Kevin 2026-12-16): every quiz and study guide can be turned in with skipped questions, but first the student
    // sees which ones they skipped and that it might lower their grade, and must say yes. groups: [{name, nums: [3, 7]}] (name may be '').
    // Returns true when the student says yes. The confirm box is not counted as leaving the page.
    skipText(groups, what, extra){
      const n = groups.reduce((t, g) => t + g.nums.length, 0), qs = k => 'question' + (k > 1 ? 's' : '');
      return `⚠️ You skipped ${n} ${qs(n)}:\n` + groups.filter(g => g.nums.length).map(g => `• ${g.name ? g.name + ': ' : ''}${qs(g.nums.length)} ${g.nums.join(', ')}`).join('\n')
        + `\n\nSkipped questions get 0 points, so this might lower your grade.${extra ? '\n' + extra : ''}\n\nAre you sure you want to submit your ${what || 'answers'}?`;
    },
    // Skipped questions in a quiz made of <ol> lists (the Classroom Edition reviews, the AP Cyber final and its study guide):
    // a choice question (<li> with radio buttons) with none picked, and a written answer (<li> with a <textarea>) left empty.
    // The number is the <li>'s value attribute, or its place in its list. opts.written false: leave out written answers (ungraded practice).
    skipIn(root, opts = {}){
      const mc = [], wr = [], num = li => +li.getAttribute('value') || [...li.parentNode.children].filter(c => c.tagName === 'LI').indexOf(li) + 1;
      (root || document).querySelectorAll('li').forEach(li => {
        const r = li.querySelectorAll('input[type=radio]'), t = li.querySelector('textarea');
        if(r.length){ if(![...r].some(x => x.checked)) mc.push(num(li)) }
        else if(t && !t.value.trim() && opts.written !== false) wr.push(num(li));
      });
      return [{name: wr.length ? 'Multiple choice' : '', nums: mc}, {name: 'Written answers', nums: wr}].filter(g => g.nums.length);
    },
    askSkip(groups, what, extra){
      if(!groups.some(g => g.nums.length)) return true;
      const paused = !!(cur && cur.pause); if(!paused) Focus.pause();
      const ok = confirm(Focus.skipText(groups, what, extra));
      if(!paused) Focus.resume();
      return ok;
    },
    // key: one id per quiz (the same id the score is saved under, e.g. 'u3', 'g3', 'cy-u2').
    // opts.active(): is the quiz on screen and not turned in yet? (default: always). opts.fs: true/false, or leave it out to use the class's switch.
    start(key, opts = {}){
      if(!key) return;
      if(!cur || cur.key !== key){ awayEnd(); cur = {key, st: load(key) || fresh(), since: 0, pause: false, entered: !!document.fullscreenElement} }
      cur.active = opts.active || null;
      if(opts.fs !== undefined) cur.fs = !!opts.fs;
      else { const k = key; classFs().then(v => { if(cur && cur.key === k){ cur.fs = v; draw() } }) }
      store();
      if(document.body) draw(); else addEventListener('DOMContentLoaded', draw);
      if(document.hidden || !document.hasFocus()) awayStart();
    },
    // What to send with the score: {away, awayS, fsx, awayLog}, or null when this quiz was never tracked here.
    data(key){
      const a = cur && cur.key === key ? cur.st : load(key);
      if(!a) return null;
      return {away: a.n || 0, awayS: Math.round((a.ms || 0) / 1000), fsx: a.fs || 0, awayLog: (a.log || []).slice(0, MAX_LOG).join(',')};
    },
    // The score was sent: forget this attempt, stop counting, leave full screen.
    finish(key){
      try { localStorage.removeItem(lsKey(key)) } catch(e){}
      if(cur && cur.key === key){
        cur = null;
        if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      }
      draw();
    },
    pause(){ if(cur){ cur.pause = true; cur.since = 0 } },
    resume(){ if(cur){ cur.pause = false; cur.since = 0; draw() } },
    tracking: key => !!cur && (!key || cur.key === key),
    // ---------- Teacher Dashboard ----------
    // A small badge after a score: nothing if the score was sent before tracking existed, "👀 0" if the student stayed.
    chip(e){
      if(!e || e.away == null) return '';
      const n = e.away || 0, fs = e.fsx || 0, s = e.awayS || 0;
      const tip = `Left the page ${plural(n, 'time')}, ${s} seconds in all${fs ? `, left full screen ${plural(fs, 'time')}` : ''}.${e.awayLog ? ' When (minutes into the quiz + time away): ' + String(e.awayLog).split(',').join(', ') : ''}`;
      if(!n && !fs) return ` <small class="ctfocus-chip" style="color:#2E7D32" title="Stayed on the page the whole time (last turn-in).">👀 0</small>`;
      return ` <small class="ctfocus-chip" style="color:#B42318;font-weight:700;white-space:nowrap" title="${esc(tip)}">⚠️ Left ${n}× (${s}s)${fs ? ` ⛶${fs}` : ''}</small>`;
    },
    csv: e => e && e.away != null ? [e.away || 0, e.awayS || 0, e.fsx || 0, String(e.awayLog || '').split(',').join(' ')] : ['', '', '', ''],
    csvHead: name => [name + ' left page (times)', name + ' seconds away', name + ' full-screen exits', name + ' when left (min:sec+time away)'],
  };
})();
