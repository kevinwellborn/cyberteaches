// Class Tournament: the teacher opens a single-elimination tournament for one lesson from the Teacher Dashboard.
// Students join, the teacher starts it, and the app pairs everyone in a bracket (byes in the first round when the
// number of players is not 2, 4, 8, 16...). In each match two students get the same puzzle from that lesson; the first
// one to solve it (inside the block limit) moves on. Puzzles get harder each round:
//   early rounds = the lesson's Easy puzzles, Quarterfinal = Medium, Semifinal = Hard, Final = the hardest Hard puzzles.
// The two semifinal losers play a 3rd-place match during the final. At the end everyone sees a 1st / 2nd / 3rd podium.
// Puzzles come straight from LEVELS in course.js, so a new lesson gets a tournament automatically and every puzzle uses
// only that lesson's blocks. Nothing here changes lesson stars, scores or grades.
// Firestore (few writes: 1 per student to join, 1 per solved match, the teacher writes the bracket):
//   classes/{code}.tourney                       {id, unit} of the open tournament (the teacher writes it)
//   classes/{code}/tourneys/{id}                 unit, state lobby|playing|done, names, round, rounds[], podium, v (teacher only)
//   classes/{code}/tourneys/{id}/entries/{uid}   a student who joined: name, at
//   classes/{code}/tourneys/{id}/matches/{mid}   one match: a, b, n (puzzle), w (winner), blocks, ms
// This file is loaded by academy/index.html (student side) and academy/teacher.html (teacher side).
const TOURNEY_SECONDS = 180;    // match clock; after it the match goes to overtime (the hint opens) until someone solves it
const TOURNEY_MAX = 64;
const TOURNEY_SLACK = 3;        // blocks allowed above the puzzle's goal, unless the puzzle has its own limit
const TIER_NAMES = {easy:'Easy puzzle', medium:'Harder puzzle', hard:'Hard puzzle', hardest:'Hardest puzzle'};
let classTourney = null;        // {id, unit} of the class's open tournament, from the class document (student side)

// ---------- shared: bracket logic ----------
const tRoundName = slots => slots===2 ? 'Final' : slots===4 ? 'Semifinal' : slots===8 ? 'Quarterfinal' : 'Round of '+slots;
const tTier = slots => slots===2 ? 'hardest' : slots===4 ? 'hard' : slots===8 ? 'medium' : 'easy';
const tMatchId = (ri, j) => j==='t' ? 'r'+ri+'t' : 'r'+ri+'m'+j;
const tLoser = m => !m || !m.b || !m.w ? '' : m.w===m.a ? m.b : m.a;
const tRoundDone = R => !!R && R.matches.every(m=>m.w) && (!R.third || !!R.third.w);
const tShuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a };
// How hard a puzzle is: mostly its block goal, then its level and map size. (Inside a level the first puzzles are the
// easy ones, so the level alone is not enough: Lesson 1's Hard puzzle 1 is easier than its Medium puzzle 8.)
const tScore = l => l.ideal*10 + LEVEL_ORDER.indexOf(l.level)*4 + l.map.reduce((s,r)=>s+r.length,0)/12 + (l.maxBlocks?2:0);
// Puzzles of one lesson for a round's difficulty: all the lesson's puzzles from easiest to hardest, cut into
// easy (bottom 40%), medium (next 25%), hard (next 20%) and hardest (top 15%). Drive-mode puzzles are left out.
function tPool(unit, tier){
  const all=LEVELS.filter(l=>l.unit===unit && !l.drive).sort((a,b)=>tScore(a)-tScore(b)), n=all.length;
  const cut={easy:[0,.4], medium:[.4,.65], hard:[.65,.85], hardest:[.85,1]}[tier]||[0,1];
  let lo=Math.floor(cut[0]*n), hi=Math.max(lo+1, Math.floor(cut[1]*n));
  if(tier==='hardest') lo=Math.min(lo, n-2);
  const p=all.slice(Math.max(0,lo), Math.min(n,hi));
  return p.length ? p : all;
}
// A puzzle for the round: not used yet in this tournament and, when possible, harder than the round before.
function tPick(unit, tier, used, above){
  const pool=tPool(unit, tier), fresh=pool.filter(l=>!used.includes(l.n));
  let from=fresh.length?fresh:pool;
  if(above){ const harder=from.filter(l=>tScore(l)>above); if(harder.length) from=harder }
  return from[Math.floor(Math.random()*from.length)].n;
}
const tLimit = l => l.maxBlocks || l.ideal + TOURNEY_SLACK;
function tUsed(rounds){ const u=[]; rounds.forEach(R=>{ u.push(R.n); if(R.third) u.push(R.third.n) }); return u }
// First round: the bracket is the next power of 2; the extra spots are byes (a free pass to round 2), never two in one match.
function tFirstRound(uids, unit){
  const n=uids.length; let P=2; while(P<n) P*=2;
  const byes=P-n, list=tShuffle(uids), matches=[]; let i=0;
  for(let j=0;j<P/2;j++){
    if(j<byes){ const a=list[i++]; matches.push({a, b:'', w:a}) }
    else { const a=list[i++], b=list[i++]; matches.push({a, b, w:''}) }
  }
  const tier=tTier(P);
  return {slots:P, name:tRoundName(P), tier, n:tPick(unit, tier, []), matches:tShuffle(matches)};
}
// The next round pairs the winners of matches 1+2, 3+4, ... The final also gets a 3rd-place match for the semifinal losers.
function tNextRound(prev, unit, rounds){
  const slots=prev.slots/2, tier=tTier(slots), used=tUsed(rounds), matches=[];
  for(let j=0;j<prev.matches.length;j+=2) matches.push({a:prev.matches[j].w, b:prev.matches[j+1].w, w:''});
  const R={slots, name:tRoundName(slots), tier, n:tPick(unit, tier, used, tScore(tPuzzle(prev.n))), matches};
  if(slots===2){
    const losers=prev.matches.map(tLoser).filter(Boolean);
    if(losers.length===2) R.third={a:losers[0], b:losers[1], w:'', n:tPick(unit, 'hard', used.concat([R.n]), tScore(tPuzzle(prev.n)))};
  }
  return R;
}
function tPodium(d){
  const rounds=d.rounds||[], F=rounds[rounds.length-1];
  if(!F || F.slots!==2) return {first:'', second:'', third:''};
  const f=F.matches[0], semi=rounds.find(R=>R.slots===4);
  let third = F.third ? F.third.w : '';
  if(!third && semi){ const ls=semi.matches.map(tLoser).filter(Boolean); if(ls.length===1) third=ls[0] }
  return {first:f.w||'', second:tLoser(f), third:third||''};
}
const tName = (d, u) => !u ? '' : ((d.names||{})[u] || 'Student');

// ---------- shared: bracket and podium pictures ----------
(function tourneyStyles(){
  if(typeof document==='undefined' || document.getElementById('tourneyCss')) return;
  const s=document.createElement('style'); s.id='tourneyCss';
  s.textContent=`
.tb-wrap{overflow-x:auto;padding:4px 2px 10px}
.tb{display:flex;gap:18px;min-width:min-content;align-items:stretch}
.tb-col{display:flex;flex-direction:column;min-width:170px;flex:1}
.tb-col h4{margin:0 0 8px;font-family:var(--f-display);font-size:16px;text-align:center}
.tb-col h4 small{display:block;font-family:var(--f-body);font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.tb-col.now h4{color:var(--accent)}
.tb-ms{display:flex;flex-direction:column;justify-content:space-around;flex:1;gap:10px}
.tb-m{border:2px solid var(--line);border-radius:12px;background:var(--panel);overflow:hidden;position:relative}
.tb-m.live{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}
.tb-m.tbd{border-style:dashed;opacity:.65}
.tb-m .tb-tag{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:4px 10px 0}
.tb-p{display:flex;align-items:center;gap:6px;padding:6px 10px;font-weight:700;min-height:34px;border:0;background:none;width:100%;text-align:left;font:inherit;font-weight:700;color:inherit}
.tb-p+.tb-p{border-top:1px solid var(--line)}
.tb-p.win{background:color-mix(in srgb,var(--good,#2E9363) 18%,var(--panel))}
.tb-p.win::after{content:'✓';margin-left:auto;color:var(--good,#2E9363)}
.tb-p.out{color:var(--muted);text-decoration:line-through}
.tb-p.out::after{content:'out';margin-left:auto;font-size:11px;text-decoration:none;text-transform:uppercase;letter-spacing:.06em;background:var(--bad,#C8402F);color:#fff;border-radius:6px;padding:0 6px}
.tb-p.bye{color:var(--muted);font-weight:400;font-style:italic}
.tb-p.me{box-shadow:inset 4px 0 0 var(--accent)}
.tb-p.empty{color:var(--muted);font-weight:400}
button.tb-p{cursor:pointer}button.tb-p:hover{background:var(--accent-soft)}
.tb-champ{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:3px solid var(--coin);border-radius:14px;padding:12px;background:color-mix(in srgb,var(--coin) 14%,var(--panel));font-family:var(--f-display);font-size:20px;font-weight:800}
.tb-champ span{font-size:40px;line-height:1}
.tp{display:flex;justify-content:center;align-items:flex-end;gap:12px;margin:18px auto 8px;max-width:620px;position:relative}
.tp-s{flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0}
.tp-s b{font-family:var(--f-display);font-size:clamp(16px,2.6vw,24px);overflow-wrap:anywhere;margin:4px 0}
.tp-s .tp-medal{font-size:clamp(34px,6vw,54px);line-height:1;animation:tpPop .6s ease-out both}
.tp-step{width:100%;border-radius:12px 12px 0 0;display:flex;align-items:flex-start;justify-content:center;padding-top:8px;font-family:var(--f-display);font-weight:800;font-size:clamp(26px,5vw,44px);color:#fff}
.tp-1 .tp-step{height:170px;background:linear-gradient(#E9B21B,#C9971A)}
.tp-2 .tp-step{height:120px;background:linear-gradient(#A9B4BF,#8B96A1)}
.tp-3 .tp-step{height:85px;background:linear-gradient(#D08A4E,#A9673A)}
.tp-1 .tp-medal{animation-delay:.9s}.tp-2 .tp-medal{animation-delay:.5s}.tp-3 .tp-medal{animation-delay:.1s}
.tp-s.me b{color:var(--accent)}
@keyframes tpPop{from{transform:scale(0) rotate(-30deg);opacity:0}to{transform:none;opacity:1}}
.tconf{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:60}
.tconf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:tconf 3.2s linear forwards}
@keyframes tconf{to{transform:translateY(110vh) rotate(720deg)}}
.tstat{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
.tchip{display:inline-flex;align-items:center;gap:6px;border:2px solid var(--line);border-radius:999px;padding:3px 12px;font-weight:700;background:var(--panel)}
.tchip.out{color:var(--muted);text-decoration:line-through}
.tchip button{border:0;background:none;color:var(--muted);font-size:16px;line-height:1;padding:0 0 0 2px;cursor:pointer}
.tbig{font-family:var(--f-display);font-size:clamp(40px,7vw,72px);font-weight:800;line-height:1}
.tclock{font-family:var(--f-mono);font-variant-numeric:tabular-nums}
.tclock.ot{color:var(--bad,#C8402F)}
.tpanel:fullscreen{overflow:auto;padding:28px;background:var(--bg)}
.tpanel:fullscreen .tb-col{min-width:200px}.tpanel:fullscreen .tb-p{font-size:19px;min-height:42px}
.tlobby-names{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.tlobby-names .tchip{font-size:18px}
`;
  document.head.appendChild(s);
})();

// Bracket: one column per round (rounds not played yet show as empty boxes), the 3rd-place match under the final,
// then the champion. me: highlight this student. pick: the teacher can tap a player in a live match to advance them.
function tBracketHtml(d, me, pick){
  const rounds=d.rounds||[]; if(!rounds.length) return '';
  const P=rounds[0].slots, total=Math.round(Math.log2(P)), cur=d.state==='playing'?d.round:-1;
  const person=(m, side, live, key)=>{
    const u=m[side], other=side==='a'?m.b:m.a;
    if(side==='b' && !u && m.a && rounds[0].matches.includes(m)) return '<div class="tb-p bye">free pass</div>';
    if(!u) return '<div class="tb-p empty">?</div>';
    const cls=['tb-p', m.w===u?'win':'', m.w&&m.w!==u&&other?'out':'', u===me?'me':''].filter(Boolean).join(' ');
    const label=esc(u===me?'You':tName(d,u));
    return pick && live && !m.w && m.a && m.b ? `<button class="${cls}" data-pick="${key}:${u}" title="Move ${esc(tName(d,u))} on (if the other student is absent or stuck)">${label}</button>`
                                              : `<div class="${cls}">${label}</div>`;
  };
  const box=(m, key, live, tag)=>`<div class="tb-m${live&&!m.w&&m.b?' live':''}">${tag?`<span class="tb-tag">${tag}</span>`:''}${person(m,'a',live,key)}${person(m,'b',live,key)}</div>`;
  let html='<div class="tb-wrap"><div class="tb">';
  for(let ri=0; ri<total; ri++){
    const R=rounds[ri], slots=P/Math.pow(2,ri), live=ri===cur;
    html+=`<div class="tb-col${live?' now':''}"><h4>${tRoundName(slots)}<small>${TIER_NAMES[tTier(slots)]}${live?' · now':''}</small></h4><div class="tb-ms">`;
    if(R){ R.matches.forEach((m,j)=>{ html+=box(m, tMatchId(ri,j), live, '') });
      if(R.third) html+=box(R.third, tMatchId(ri,'t'), live, '🥉 3rd place') }
    else for(let j=0;j<slots/2;j++) html+='<div class="tb-m tbd"><div class="tb-p empty">?</div><div class="tb-p empty">?</div></div>';
    html+='</div></div>';
  }
  const pod=d.state==='done'?tPodium(d):null;
  html+=`<div class="tb-col"><h4>Champion<small>🏆</small></h4><div class="tb-ms"><div class="tb-champ"><span>🏆</span>${pod&&pod.first?esc(pod.first===me?'You!':tName(d,pod.first)):'?'}</div></div></div>`;
  return html+'</div></div>';
}
function tPodiumHtml(d, me){
  const p=d.podium||tPodium(d);
  const step=(u, place, medal)=> u ? `<div class="tp-s tp-${place}${u===me?' me':''}"><span class="tp-medal">${medal}</span><b>${esc(u===me?'You':tName(d,u))}</b><div class="tp-step">${place}</div></div>` : '';
  return `<div class="tp" aria-label="Podium">${step(p.second,2,'🥈')}${step(p.first,1,'🥇')}${step(p.third,3,'🥉')}</div>`;
}
function tConfetti(){
  const c=document.createElement('div'); c.className='tconf';
  const cols=['#E9B21B','#2E9363','#3D8BFD','#C8402F','#A066E8','#F2A93B'];
  for(let i=0;i<90;i++){ const p=document.createElement('i'); p.style.left=Math.random()*100+'%'; p.style.background=cols[i%cols.length];
    p.style.animationDelay=(Math.random()*1.4)+'s'; p.style.animationDuration=(2.4+Math.random()*1.8)+'s'; c.appendChild(p) }
  document.body.appendChild(c); setTimeout(()=>c.remove(), 5000);
}
const tUnitTitle = u => { const x=UNITS.find(v=>v.n===u); return 'Lesson '+u+(x?': '+x.title:'') };
const tPuzzle = n => LEVELS[n-1];

// =====================================================================================================
// Student side (academy/index.html): #tourney page. Uses the page's showPuzzle, run/finish, showMsg, h, $, sfx.
// =====================================================================================================
let tny=null;   // {code, id, ref, data, joined, view, stop, poll, match:{key, stop, data}, play:{key, localStart, timer, ot}}
const tRef=(code,id)=>Cloud.db.collection('classes').doc(code).collection('tourneys').doc(id);

// Called from watchLocks in index.html whenever the class document arrives (live or polled).
function tourneyClassData(t){
  const before=classTourney?classTourney.id:'', now=t&&t.id?t.id:'';
  const wasDone=!!(classTourney&&classTourney.done);
  classTourney = now ? {id:now, unit:+t.unit||0, done:!!t.done} : null;
  if(before===now){ if(now && wasDone!==classTourney.done && $('.hero')) showHome(); return }
  if(location.hash==='#tourney'){ leaveTourneyPage(); showTourney(); return }
  if(location.hash==='#home' || location.hash===''){ if($('.hero')) showHome() }
  if(now && !classTourney.done && Cloud && Cloud.user && !$('#modal').innerHTML && location.hash!=='#duel' && location.hash!=='#race'){
    showMsg('🏆 Tournament time!', `<p>Your teacher opened a <b>${esc(tUnitTitle(classTourney.unit))}</b> tournament. Join now to play your classmates!</p>`,
      [['Not now',false],['Join the tournament',true,()=>{ location.hash='tourney' }]]);
  }
}
function tTop(){ const top=$('#topRight'); top.innerHTML=''; const b=h('button','btn','Course map'); b.onclick=()=>{ location.hash='home' }; top.appendChild(b) }
function tBox(html){ const app=$('#app'); app.innerHTML=`<section class="duel-lobby tourney-box" style="max-width:${tny&&tny.wide?'1100px':'680px'}">${html}</section>`; return $('.tourney-box',app) }

async function showTourney(){
  if(tny){ tny.view=''; renderTny(); return }
  if(window.Sfx) Sfx.music(false);
  tTop(); applyLevelTheme(curLevel);
  const box=tBox('<p>Loading…</p>');
  if(!Cloud){ box.innerHTML='<h1>🏆 Tournament</h1><p>Tournaments need sign-in, which is not available here.</p>'; return }
  if(!Cloud.ready) return;     // Cloud.onChange calls showTourney again once sign-in is known
  if(!Cloud.user){ box.innerHTML='<h1>🏆 Tournament</h1><p>Sign in and join your class to play in your class tournament.</p>'; const b=h('button','btn primary','Sign in'); b.onclick=()=>openSignIn(joinParam); box.appendChild(b); return }
  const code=Cloud.profile&&Cloud.profile.classCode;
  if(!code){ box.innerHTML='<h1>🏆 Tournament</h1><p>Join your class first. Tournaments are between classmates.</p>'; const b=h('button','btn primary','Join class'); b.onclick=()=>openJoin(joinParam); box.appendChild(b); return }
  let t=classTourney;
  if(!t){ try{ const cls=await Cloud.restGet('classes/'+code); if(cls&&cls.tourney&&cls.tourney.id) t=classTourney={id:cls.tourney.id, unit:+cls.tourney.unit||0, done:!!cls.tourney.done} }catch(e){ console.error(e) } }
  if(location.hash!=='#tourney' || tny) return;
  if(!t){ box.innerHTML='<h1>🏆 Tournament</h1><p>There is no tournament open right now. When your teacher opens one, it shows up here and on the course map.</p>'; return }
  attachTny(code, t.id);
}
function attachTny(code, id){
  const me=Cloud.user.uid, ref=tRef(code,id), T=tny={code, id, ref, data:null, joined:false, view:'', match:null, play:null};
  tBox('<p>Loading the tournament…</p>');
  const take=d=>{ if(tny!==T) return; if(!d){ leaveTourneyPage(); tBox('<h1>🏆 Tournament</h1><p>This tournament was closed by your teacher.</p>'); return }
    if(T.data && (d.v||0)<(T.data.v||0)) return; T.data=d; renderTny() };
  T.stop=ref.onSnapshot(s=>take(s.exists?s.data():null), e=>console.error(e));
  // School filters can stall the live stream: also ask with a plain HTTPS request now and then (the newest version wins).
  T.poll=setInterval(()=>{ if(!document.hidden) Cloud.restGet(`classes/${code}/tourneys/${id}`).then(d=>{ if(d) take(d) }).catch(()=>{}) }, 20000);
  ref.collection('entries').doc(me).get().then(s=>{ if(tny!==T) return; T.joined=s.exists; T.view=''; renderTny() }).catch(e=>console.error(e));
}
function leaveTourneyPage(){
  const T=tny; if(!T) return; tny=null;
  if(T.stop) T.stop(); clearInterval(T.poll);
  if(T.match&&T.match.stop) T.match.stop();
  if(T.play) clearInterval(T.play.timer);
}
// Where this student is right now: lobby, playing a match, waiting (bye / won), out, or the podium.
function tMyMatch(d, me){
  const r=d.round, R=(d.rounds||[])[r]; if(!R) return null;
  const j=R.matches.findIndex(m=>m.a===me||m.b===me);
  if(j>=0) return {m:R.matches[j], key:tMatchId(r,j), R};
  if(R.third && (R.third.a===me||R.third.b===me)) return {m:R.third, key:tMatchId(r,'t'), R, third:true};
  return null;
}
function renderTny(){
  const T=tny; if(!T||!T.data||location.hash!=='#tourney') return;
  const d=T.data, me=Cloud.user.uid, title=`🏆 ${esc(tUnitTitle(d.unit))} tournament`;
  if(d.state==='lobby'){
    const key='lobby:'+T.joined; if(T.view===key) return; T.view=key; T.wide=false;
    const box=tBox(`<span class="label">${esc(Cloud.profile.className||T.code)} · Class tournament</span><h1>${title}</h1>
      <ul class="intro-list">
        <li><span>You play one classmate at a time on the <b>same puzzle</b> from ${esc(tUnitTitle(d.unit))}. The <b>first to solve it</b> moves on.</span></li>
        <li><span>Lose a match and you are out. Win, and you go on to the Quarterfinal, Semifinal and Final. <b>Every round gets harder.</b></span></li>
        <li><span>The top 3 stand on the podium at the end. Tournaments never change your lesson stars or grade.</span></li>
      </ul><div id="tAct"></div><p class="joinerr" id="tErr" role="alert"></p>`);
    const act=$('#tAct',box);
    if(T.joined){
      act.innerHTML='<div class="duel-tro"><span class="duel-big">✅</span><span>You are in!<small>Wait for your teacher to start the tournament.</small></span></div><div class="duel-spin"></div>';
      const lv=h('button','btn','Leave the tournament'); lv.onclick=async()=>{ lv.disabled=true; try{ await T.ref.collection('entries').doc(me).delete(); T.joined=false; T.view=''; renderTny() }catch(e){ console.error(e); lv.disabled=false } };
      act.appendChild(lv);
    } else {
      const jb=h('button','btn primary','🏆 Join the tournament'); jb.onclick=async()=>{ jb.disabled=true; $('#tErr').textContent='Joining…';
        try{ await T.ref.collection('entries').doc(me).set({name:duelName(), at:FV_().serverTimestamp()}); T.joined=true; T.view=''; renderTny() }
        catch(e){ console.error(e); jb.disabled=false; $('#tErr').textContent='Could not join ('+(e.code||e.message)+'). Try again.' } };
      act.appendChild(jb);
    }
    return;
  }
  if(d.state==='done'){
    if(T.view==='done') return; T.view='done'; T.wide=true; stopTPlay();
    const p=d.podium||tPodium(d), place=p.first===me?1:p.second===me?2:p.third===me?3:0;
    const box=tBox(`<span class="label">${esc(Cloud.profile.className||T.code)} · Class tournament</span><h1>${title}</h1>
      <p style="font-size:18px">${place===1?'<b>You are the champion! 🏆</b>':place===2?'<b>You came 2nd!</b> Great tournament.':place===3?'<b>You came 3rd!</b> Well played.':'The tournament is over. Here are the winners!'}</p>
      ${tPodiumHtml(d, me)}<h3 style="margin-top:18px">Bracket</h3>${tBracketHtml(d, me)}`);
    tConfetti(); sfx(place?'win':'click');
    const b=h('button','btn primary','Course map'); b.onclick=()=>{ location.hash='home' }; box.appendChild(b);
    return;
  }
  // playing
  const names=d.names||{};
  if(!(me in names)){ T.wide=true; T.view='late'; tBox(`<h1>${title}</h1><p>The tournament started before you joined. Watch the bracket and cheer on your classmates!</p>${tBracketHtml(d, me)}`); return }
  const mm=tMyMatch(d, me);
  if(!mm){ T.wide=true; stopTPlay(); T.view='out:'+d.v;
    tBox(`<h1>${title}</h1><div class="duel-tro"><span class="duel-big">🎮</span><span>You are out of the tournament<small>Thanks for playing! Watch the rest of the bracket.</small></span></div>${tBracketHtml(d, me)}`); return }
  const {m, key, R}=mm, opp=m.a===me?m.b:m.a;
  watchTMatch(key);
  const w=m.w || (T.match&&T.match.key===key&&T.match.data&&T.match.data.w) || '';
  if(!opp){ T.wide=true; T.view='bye:'+d.v; stopTPlay();
    tBox(`<span class="label">${esc(R.name)}</span><h1>Free pass! 🎟️</h1><p>There was an odd number of players, so you go straight to the next round. Get ready: the next puzzle is harder.</p>${tBracketHtml(d, me)}`); return }
  if(w){ if(T.view==='res:'+key+':'+d.v) return; T.view='res:'+key+':'+d.v; T.wide=true; stopTPlay();
    const won=w===me, semi=R.slots===4 && R.matches.filter(x=>x.b).length===2 && !mm.third, last=R.slots===2;
    const head = won ? (mm.third?'You won 3rd place! 🥉':last?'You won the final! 🏆':'You won the match! 🎉')
                     : (mm.third?'So close!':last?'You came 2nd! 🥈':semi?'Semifinal lost, but not over!':'You are out');
    const body = won ? (last||mm.third?'Wait for your teacher to show the podium.':`You beat <b>${esc(tName(d,opp))}</b>. Wait for your teacher to start the next round. It will be harder!`)
                     : mm.third ? `<b>${esc(tName(d,opp))}</b> solved it first and takes 3rd place. Great tournament!`
                     : last ? `<b>${esc(tName(d,opp))}</b> won the final. Wait for the podium!`
                     : semi ? `<b>${esc(tName(d,opp))}</b> solved it first. You will play for <b>3rd place</b> in the next round. Stay on this page!`
                     : `<b>${esc(tName(d,opp))}</b> solved it first. Thanks for playing! Watch the rest of the bracket.`;
    tBox(`<span class="label">${esc(mm.third?'3rd place match':R.name)}</span><h1>${head}</h1><p>${body}</p>${tBracketHtml(d, me)}`); return }
  // My match is on: show the puzzle (once per match; later snapshots only refresh the header).
  if(T.play && T.play.key===key && $('#tBench')) return;
  startTPlay(T, key, m, R, opp, !!mm.third);
}
function watchTMatch(key){
  const T=tny; if(!T || (T.match&&T.match.key===key)) return;
  if(T.match&&T.match.stop) T.match.stop();
  const M=T.match={key, data:null};
  M.stop=T.ref.collection('matches').doc(key).onSnapshot(s=>{ if(tny!==T||T.match!==M) return; M.data=s.exists?s.data():null;
    if(M.data&&M.data.w && T.play&&T.play.key===key){ const won=M.data.w===Cloud.user.uid; sfx(won?'win':'fail'); stopTPlay(); renderTny() } }, e=>console.error(e));
}
function stopTPlay(){ const T=tny; if(!T||!T.play) return; clearInterval(T.play.timer); T.play=null; stopRun() }
function startTPlay(T, key, m, R, opp, third){
  T.view='play:'+key; T.wide=false;
  const n=third?m.n:R.n, P=tPuzzle(n);
  const head=`<div class="duel-head"><div><span class="label">🏆 ${esc(third?'3rd place match':R.name)} · ${TIER_NAMES[third?'hard':R.tier]} · ${esc(tUnitTitle(P.unit))}</span>
      <h1 style="font-size:clamp(24px,3.4vw,34px)">You vs ${esc(tName(T.data,opp))}</h1><p class="duel-opp">First to solve it moves on. You can use up to ${tLimit(P)} blocks.</p></div>
    <div class="duel-clock tclock" id="tClock" aria-label="Time left">${mmss(TOURNEY_SECONDS*1000)}</div></div>`;
  showPuzzle(n, {tourney:true, head, maxBlocks:tLimit(P)});
  const bench=$('.bench'); if(bench) bench.id='tBench';
  tTop();
  const p=T.play={key, localStart:Date.now(), ot:false};
  const tick=()=>{ if(tny!==T||T.play!==p) return; const left=p.localStart+TOURNEY_SECONDS*1000-Date.now(), el=$('#tClock'); if(!el) return;
    if(left>0){ el.textContent=mmss(left); el.classList.toggle('low', left<=30000); return }
    if(!p.ot){ p.ot=true; el.textContent='Overtime'; el.classList.add('ot'); const hd=$('.hint'); if(hd){ hd.hidden=false; hd.open=true }
      setFb('info','Overtime! Nobody has solved it yet, so keep going. The hint is open now.') } };
  p.timer=setInterval(tick, 250); tick();
}
// Called by finish() in index.html when a tournament run solves the puzzle.
async function tourneySolved(blocks){
  const T=tny; if(!T||!T.play) return;
  const key=T.play.key, ms=Date.now()-T.play.localStart, me=Cloud.user.uid, ref=T.ref.collection('matches').doc(key);
  setFb('info','🏁 Solved! Checking if you were first…');
  try{
    await Cloud.db.runTransaction(async tx=>{
      const s=await tx.get(ref), x=s.exists&&s.data();
      if(!x || x.w) return;
      tx.update(ref, {w:me, blocks, ms:Math.min(ms, 3600000)});
    });
  }catch(e){ console.error(e); if(tny===T&&T.play) setFb('bad','Your answer could not be saved. Check your connection and press Run again.') }
}

// =====================================================================================================
// Teacher side (academy/teacher.html): the Tournament panel at the top of a class. The teacher's page runs the bracket:
// it opens the tournament, starts each round, copies match winners into the bracket and shows the podium.
// =====================================================================================================
let TT={code:null, id:null, data:null, entries:[], matches:{}, stops:[], cls:null, busy:false, clock:null};
const tCref=code=>Cloud.db.collection('classes').doc(code);
function ttDetach(){ TT.stops.forEach(f=>f()); clearInterval(TT.clock); TT={code:null, id:null, data:null, entries:[], matches:{}, stops:[], cls:null, busy:false, clock:null} }
function ttAttach(code, id){
  if(TT.code===code && TT.id===id) return;
  ttDetach(); TT.code=code; TT.id=id;
  if(!id) return;
  const ref=tCref(code).collection('tourneys').doc(id), T=TT;
  T.stops.push(ref.onSnapshot(s=>{ if(TT!==T) return; T.data=s.exists?s.data():null; ttSync(); ttRender() }, e=>console.error(e)));
  T.stops.push(ref.collection('entries').onSnapshot(s=>{ if(TT!==T) return; T.entries=s.docs.map(x=>({uid:x.id, ...x.data()})); if(T.data&&T.data.state==='lobby') ttRender() }, e=>console.error(e)));
  T.stops.push(ref.collection('matches').onSnapshot(s=>{ if(TT!==T) return; T.matches={}; s.docs.forEach(x=>{ T.matches[x.id]=x.data() }); ttSync(); ttRender() }, e=>console.error(e)));
  T.clock=setInterval(()=>{ const el=document.getElementById('ttClock'), d=T.data; if(!el||!d||!d.roundAt||!d.roundAt.toMillis) return;
    const s=Math.max(0,Math.floor((Date.now()-d.roundAt.toMillis())/1000)); el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    el.classList.toggle('ot', s>TOURNEY_SECONDS) }, 1000);
}
// Called by renderClass in teacher.html with the class document.
function tourneyPanel(c){
  const box=document.getElementById('tourneyview'); if(!box) return;
  ttAttach(c.code, c.tourney&&c.tourney.id||null);
  TT.cls=c;
  ttRender();
}
// Copy match winners into the bracket (only the teacher writes the tournament document).
function ttSync(){
  const T=TT, d=T.data; if(!d || d.state!=='playing' || T.busy) return;
  const r=d.round, R=d.rounds[r]; if(!R) return;
  let changed=false;
  const rounds=d.rounds.map((x,i)=>i!==r?x:{...x, matches:x.matches.map(m=>({...m})), ...(x.third?{third:{...x.third}}:{})});
  rounds[r].matches.forEach((m,j)=>{ const md=T.matches[tMatchId(r,j)]; if(md&&md.w&&!m.w&&(md.w===m.a||md.w===m.b)){ m.w=md.w; changed=true } });
  const t=rounds[r].third; if(t){ const md=T.matches[tMatchId(r,'t')]; if(md&&md.w&&!t.w&&(md.w===t.a||md.w===t.b)){ t.w=md.w; changed=true } }
  if(!changed) return;
  T.busy=true;
  tCref(T.code).collection('tourneys').doc(T.id).update({rounds, v:(d.v||0)+1}).catch(e=>console.error(e)).finally(()=>{ if(TT===T){ T.busy=false; ttSync() } });
}
async function ttOpen(unit){
  const code=TT.cls.code, cref=tCref(code), ref=cref.collection('tourneys').doc(), FV=firebase.firestore.FieldValue;
  await ttCleanup(code, null);
  const b=Cloud.db.batch();
  b.set(ref, {unit, state:'lobby', round:-1, rounds:[], names:{}, createdAt:FV.serverTimestamp(), v:1});
  b.update(cref, {tourney:{id:ref.id, unit}});
  await b.commit();
  Cloud.restUpdate('classes/'+code, {tourney:{id:ref.id, unit}}).catch(()=>{});   // also through plain HTTPS for school filters
}
// Deletes old tournaments of the class (all but keepId), with their entries and matches.
async function ttCleanup(code, keepId){
  const col=tCref(code).collection('tourneys'), s=await col.get();
  for(const d of s.docs){ if(d.id===keepId) continue;
    for(const sub of ['entries','matches']){ const ss=await d.ref.collection(sub).get(); await Promise.all(ss.docs.map(x=>x.ref.delete())) }
    await d.ref.delete() }
}
async function ttClose(){
  const code=TT.code, FV=firebase.firestore.FieldValue;
  await Promise.all([tCref(code).update({tourney:FV.delete()}), Cloud.restUpdate('classes/'+code, {tourney:undefined}).catch(()=>{})]);
  ttCleanup(code, null).catch(e=>console.error(e));
}
async function ttStart(){
  const T=TT, d=T.data, ref=tCref(T.code).collection('tourneys').doc(T.id), FV=firebase.firestore.FieldValue;
  const list=[...T.entries].sort((a,b)=>((a.at&&a.at.toMillis?a.at.toMillis():0)-(b.at&&b.at.toMillis?b.at.toMillis():0))).slice(0,TOURNEY_MAX);
  if(list.length<2) return;
  const names={}; list.forEach(e=>{ names[e.uid]=String(e.name||'Student').slice(0,40) });
  const R=tFirstRound(list.map(e=>e.uid), d.unit), b=Cloud.db.batch();
  R.matches.forEach((m,j)=>{ if(m.b) b.set(ref.collection('matches').doc(tMatchId(0,j)), {a:m.a, b:m.b, n:R.n, w:''}) });
  b.update(ref, {state:'playing', names, round:0, rounds:[R], roundAt:FV.serverTimestamp(), v:(d.v||0)+1});
  await b.commit();
}
async function ttNext(){
  const T=TT, d=T.data, r=d.round, R=d.rounds[r], ref=tCref(T.code).collection('tourneys').doc(T.id), FV=firebase.firestore.FieldValue;
  if(!tRoundDone(R)) return;
  if(R.slots===2){
    await ref.update({state:'done', podium:tPodium(d), v:(d.v||0)+1});
    const t={id:T.id, unit:d.unit, done:true};   // students' course page then shows "results" instead of inviting them to join
    tCref(T.code).update({tourney:t}).catch(e=>console.error(e)); Cloud.restUpdate('classes/'+T.code, {tourney:t}).catch(()=>{});
    return }
  const N=tNextRound(R, d.unit, d.rounds), b=Cloud.db.batch();
  N.matches.forEach((m,j)=>b.set(ref.collection('matches').doc(tMatchId(r+1,j)), {a:m.a, b:m.b, n:N.n, w:''}));
  if(N.third) b.set(ref.collection('matches').doc(tMatchId(r+1,'t')), {a:N.third.a, b:N.third.b, n:N.third.n, w:''});
  b.update(ref, {round:r+1, rounds:[...d.rounds, N], roundAt:FV.serverTimestamp(), v:(d.v||0)+1});
  await b.commit();
}
async function ttPickWinner(key, u){
  const d=TT.data; if(!confirm(`Move ${tName(d,u)} on to the next round?\n\nUse this when the other student is absent or stuck.`)) return;
  await tCref(TT.code).collection('tourneys').doc(TT.id).collection('matches').doc(key).update({w:u, byTeacher:true});
}
function ttRender(){
  const box=document.getElementById('tourneyview'); if(!box) return;
  const c=TT.cls; if(!c){ box.innerHTML=''; return }
  let panel=document.getElementById('tPanel');
  if(!panel){ box.innerHTML='<section class="panel tpanel" id="tPanel"></section>'; panel=document.getElementById('tPanel') }
  panel.style.cssText='';
  const d=TT.data, guard=fn=>async e=>{ const b=e.currentTarget; b.disabled=true; try{ await fn() }catch(err){ console.error(err); alert('Could not save. Check your connection and try again.') } b.disabled=false };
  const fsBtn='<button class="btn" id="ttFull">Show full screen</button>';
  if(!TT.id || !d){
    if(TT.id && !d){ panel.innerHTML='<p class="muted">Loading the tournament…</p>'; return }
    const was=document.getElementById('ttUnit'), sel=was?+was.value:(TT.lastUnit||1);
    const units=UNITS.map(u=>`<option value="${u.n}"${u.n===sel?' selected':''}>Lesson ${u.n}: ${esc(u.title)}</option>`).join('');
    panel.innerHTML=`<div class="toolbar" style="margin:0 0 6px"><h2>🏆 Class tournament</h2></div>
      <p class="muted" style="margin:0 0 10px">Students play each other one on one in a knockout bracket on puzzles from one lesson. The first to solve the puzzle moves on, and each round gets harder (Easy, then Medium in the Quarterfinal, Hard in the Semifinal and the hardest puzzles in the Final). The top 3 get a podium. Odd numbers of players get a free pass. Nothing changes lesson stars or scores.</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label class="label" for="ttUnit">Lesson</label>
      <select id="ttUnit" style="border:2px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--panel);color:var(--ink);font:inherit;max-width:100%">${units}</select>
      <button class="btn primary" id="ttOpen">Open tournament</button></div>`;
    if(typeof foldify==='function'){ panel.style.padding='0'; panel.style.border='0'; panel.style.background='none'; foldify(panel) }   // Teacher Dashboard: a closed section until a tournament is open
    $('#ttOpen').onclick=guard(()=>{ TT.lastUnit=+$('#ttUnit').value; return ttOpen(TT.lastUnit) });
    return;
  }
  const title=`🏆 ${esc(tUnitTitle(d.unit))} tournament`;
  if(d.state==='lobby'){
    const n=TT.entries.length;
    panel.innerHTML=`<div class="toolbar" style="margin:0 0 6px"><h2>${title}</h2><span class="lvtag" style="--c:#2E9363;--cs:transparent">Open for joining</span><div class="spacer"></div>${fsBtn}</div>
      <p style="margin:0 0 6px">Students: open the course page and press <b>🏆 Tournament</b> (or the pop-up) to join. Class code <b>${esc(c.code)}</b>.</p>
      <div class="tstat"><span class="tbig">${n}</span><span class="muted">student${n===1?'':'s'} joined${n>TOURNEY_MAX?` (the first ${TOURNEY_MAX} will play)`:''}</span></div>
      <div class="tlobby-names">${TT.entries.map(e=>`<span class="tchip">${esc(e.name||'Student')}<button data-kick="${esc(e.uid)}" title="Remove from the tournament" aria-label="Remove ${esc(e.name||'student')}">×</button></span>`).join('')||'<span class="muted">Waiting for students…</span>'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn primary" id="ttStart" ${n<2?'disabled':''}>Start tournament${n>=2?` (${Math.min(n,TOURNEY_MAX)} players)`:''}</button><button class="btn" id="ttCancel">Cancel tournament</button></div>
      ${n<2?'<p class="muted" style="margin:8px 0 0">At least 2 students must join.</p>':''}`;
    $('#ttStart').onclick=guard(ttStart);
    $('#ttCancel').onclick=guard(async()=>{ if(confirm('Cancel this tournament?')) await ttClose() });
    panel.querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>tCref(TT.code).collection('tourneys').doc(TT.id).collection('entries').doc(b.dataset.kick).delete().catch(e=>console.error(e)));
  } else if(d.state==='playing'){
    const r=d.round, R=d.rounds[r], done=tRoundDone(R), P=tPuzzle(R.n);
    const all=R.matches.filter(m=>m.b).concat(R.third?[R.third]:[]), fin=all.filter(m=>m.w).length;
    const out=all.filter(m=>m.w).map(tLoser).filter(Boolean);
    const next=R.slots===2?'Show the podium 🏆':'Start the '+tRoundName(R.slots/2)+' ▶';
    panel.innerHTML=`<div class="toolbar" style="margin:0 0 6px"><h2>${title}</h2><div class="spacer"></div>${fsBtn}<button class="btn" id="ttEnd">End tournament</button></div>
      <div class="tstat"><span class="tchip" style="border-color:var(--accent)">${esc(R.name)}</span><span class="tchip">${TIER_NAMES[R.tier]}: ${esc(P.title)} (puzzle ${P.unit}.${P.k}, ${LEVEL_NAMES[P.level]})</span>
        ${R.third?`<span class="tchip">🥉 3rd place: ${esc(tPuzzle(R.third.n).title)}</span>`:''}<span class="tchip">⏱ <span class="tclock" id="ttClock">0:00</span></span><span class="tchip">${fin} of ${all.length} match${all.length===1?'':'es'} finished</span></div>
      ${tBracketHtml(d, '', true)}
      <div class="tstat"><b>Out this round:</b> ${out.length?out.map(u=>`<span class="tchip out">${esc(tName(d,u))}</span>`).join(''):'<span class="muted">nobody yet</span>'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button class="btn primary" id="ttNext" ${done?'':'disabled'}>${next}</button>
      <span class="muted" style="font-size:14px">${done?'Every match is finished.':'The first student to solve the puzzle wins the match. Is a student absent or stuck after the clock runs out? Tap the other player\'s name to move them on.'}</span></div>`;
    $('#ttNext').onclick=guard(ttNext);
    $('#ttEnd').onclick=guard(async()=>{ if(confirm('End this tournament now? The bracket is deleted.')) await ttClose() });
    panel.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{ const [key,u]=b.dataset.pick.split(':'); ttPickWinner(key,u).catch(e=>{ console.error(e); alert('Could not save. Try again.') }) });
  } else {
    const first=!TT.shownPodium || TT.shownPodium!==TT.id; TT.shownPodium=TT.id;
    panel.innerHTML=`<div class="toolbar" style="margin:0 0 6px"><h2>${title}</h2><span class="lvtag" style="--c:#C9971A;--cs:transparent">Finished</span><div class="spacer"></div>${fsBtn}<button class="btn primary" id="ttNew">New tournament</button></div>
      ${tPodiumHtml(d, '')}<h3 style="margin:14px 0 6px">Bracket</h3>${tBracketHtml(d, '')}`;
    $('#ttNew').onclick=guard(ttClose);
    if(first) tConfetti();
  }
  const fs=$('#ttFull'); if(fs) fs.onclick=()=>{ const el=$('#tPanel'); if(document.fullscreenElement===el) document.exitFullscreen(); else (el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el) };
}
