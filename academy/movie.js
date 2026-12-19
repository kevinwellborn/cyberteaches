// Mission movies (Kevin 2026-12-18): a short animated cut scene (about 13 seconds) when a mission is completed,
// showing the student's own rover (Rover shop look) carrying out the mission on Mars. Pure SVG + CSS, no video files,
// so it loads instantly at school. Replay any earned mission from the Medal book.
(function(){
  // act = what happens on the way: crystal (collect crystals), tank (blast an enemy tank), wall (blast a cracked wall),
  //       fork (choose the right path), storm (dust storm), build (parts fly in).
  // end = what happens at the goal: glow, launch (lifts off), waves (signals), tow (stuck rover pulled free), grow (plants).
  // lines = [start, on the way, at the goal].
  const MOVIES = {
    1:{act:'crystal', end:'glow', lines:['The Crystal Lab needs samples.','Your rover scoops up crystal after crystal.','The lab lights up. The scientists cheer!']},
    2:{act:'crystal', end:'grow', lines:['The greenhouse plants are wilting.','Your rover gathers crystals to power the grow lights.','The lights turn on and the plants grow tall!']},
    3:{act:'fork', end:'waves', lines:['The radio beacon has gone quiet.','Your rover follows the pattern through the canyon.','The new antenna is in. Earth can hear Mars again!']},
    4:{act:'crystal', end:'glow', lines:['Somewhere out there, a lander touched down.','Your rover keeps driving until it spots the flag.','Found it! The lander is full of supplies.']},
    5:{act:'storm', end:'glow', lines:['The Mars base is running low on food and water.','Your rover hauls the supplies across the dunes.','Delivered! The base crew has everything they need.']},
    6:{act:'fork', end:'tow', lines:['Rover-2 is stuck in the sand dunes.','Your rover finds the way through, one pattern at a time.','Hooked up and pulled free. Both rovers head home!']},
    7:{act:'tank', end:'glow', lines:['Enemy tanks are rolling toward the outpost.','Tank ahead? Fire! Your rover clears the way.','The outpost is safe. Mission accomplished!']},
    8:{act:'tank', end:'glow', lines:['Welcome to the training range, cadet.','Turn, aim, fire. Bullseye!','Training complete. You are ready for real missions!']},
    9:{act:'tank', end:'waves', lines:['Time for the border patrol.','Your rover checks every side path and stops a tank.','The watchtower reports: all clear!']},
    10:{act:'tank', end:'glow', lines:['The supply convoy cannot move. Tanks block the road.','Your rover blasts a clear path.','The trucks roll through. Road open!']},
    11:{act:'storm', end:'glow', lines:['A giant dust storm is coming!','Your rover decides at every turn: left or right?','Safe inside the shelter as the storm roars by.']},
    12:{act:'fork', end:'glow', lines:['Is there water ice in the hidden cave?','At every fork, your rover picks the right path.','Ice found! Fresh water for the whole base.']},
    13:{act:'fork', end:'glow', lines:['The canyon maze is full of dead ends.','If the path is open, go. Else, turn.','The exit gate! Your rover escaped the maze.']},
    14:{act:'build', end:'waves', lines:['The base needs a new comms tower.','Your rover counts every piece, trip after trip.','Tower built. Messages are flying across Mars!']},
    15:{act:'build', end:'glow', lines:['Olympus Mons, the tallest mountain on Mars.','Step by growing step, your rover climbs higher.','Flag planted on the top. What a view!']},
    16:{act:'fork', end:'waves', lines:['A strange signal comes from the spiral crater.','Your rover spirals in closer and closer.','It is a lost probe, still beeping. Signal found!']},
    17:{act:'build', end:'glow', lines:['The rover factory needs a routine.','Define it once, call it again and again.','The factory starts building helper rovers!']},
    18:{act:'build', end:'tow', lines:['A new rover is being built.','Wheels, body, eye and antenna snap into place.','Rover-3 rolls off the line and follows you!']},
    19:{act:'tank', end:'glow', lines:['A secret lab hides behind enemy lines.','Your rover sneaks past and blasts a tank.','The secret plans are yours. Top secret mission done!']},
    20:{act:'wall', end:'glow', lines:['The crystal vault is sealed behind cracked walls.','Charge picked up. Blast the wall!','The vault opens. It is full of crystals!']},
    21:{act:'fork', end:'glow', lines:['The ancient gates only open for smart rovers.','Path ahead AND no tank? Then go!','The gates swing open. Welcome to the ancient city!']},
    22:{act:'storm', end:'launch', lines:['The space port is far, far away.','While the road is open, keep driving.','You made it. A ship lifts off to celebrate!']},
    23:{act:'build', end:'glow', lines:['A storm broke the solar panels.','One repair routine, any number of panels.','The solar farm is back online. Power for everyone!']},
    24:{act:'build', end:'waves', lines:['Messages need to cross the whole desert.','Your rover sets up relay after relay.','The signal reaches the far side of Mars!']},
    25:{act:'crystal', end:'glow', lines:['The rocket needs fuel to fly home.','Your rover fills the depot, load after load.','The fuel tanks are full!']},
    26:{act:'build', end:'glow', lines:['The cargo ship leaves soon.','Your rover follows the list, crate by crate.','Every crate is loaded, in the right order!']},
    27:{act:'fork', end:'waves', lines:['The pilots need a star map.','Your rover follows the numbers on the map.','Star map ready. The way home is clear!']},
    28:{act:'wall', end:'launch', lines:['This is it: the final launch.','Your rover uses everything it has learned.','3, 2, 1... LIFT OFF! The rocket heads home. You are a Mars Legend!']}
  };

  const S = (k)=> window.Missions ? Missions.sceneSvg(k,'mvdestsvg') : '';
  const rover = (turn=90)=> window.Garage ? Garage.roverSvg(undefined, turn, 'mvroversvg') : '';
  const GEM = '<svg viewBox="0 0 24 24"><path d="M12 2 L20 9 L12 22 L4 9Z" fill="var(--gem)"/><path d="M12 2 L15.5 9 L12 22 L8.5 9Z" fill="var(--gem-hi)"/></svg>';
  const TANK = '<svg viewBox="0 0 40 40"><g transform="rotate(-90 20 20)"><rect x="5" y="8" width="8" height="26" rx="3" fill="var(--wheel)"/><rect x="27" y="8" width="8" height="26" rx="3" fill="var(--wheel)"/><rect x="9.5" y="11" width="21" height="21" rx="4" fill="var(--enemy)" stroke="var(--wheel)" stroke-width="1.5"/><rect x="17.5" y="1" width="5" height="16" rx="1.5" fill="var(--wheel)"/><circle cx="20" cy="21.5" r="6" fill="var(--enemy-2)" stroke="var(--wheel)" stroke-width="1.5"/></g></svg>';
  const WALL = '<svg viewBox="0 0 40 60"><rect x="4" y="4" width="32" height="56" rx="3" fill="var(--rock-2)" stroke="var(--wheel)" stroke-width="2"/><path d="M14 8l6 12-5 8 8 10-4 12M26 14l-4 8 6 6" stroke="var(--wheel)" stroke-width="2" fill="none"/></svg>';
  const SIGN = '<svg viewBox="0 0 40 60"><rect x="18" y="14" width="4" height="46" fill="var(--wheel)"/><path d="M4 10h26l6 6-6 6H4z" fill="var(--coin)" stroke="var(--coin-edge)" stroke-width="2"/><path d="M36 28H10l-6 6 6 6h26z" fill="var(--panel)" stroke="var(--wheel)" stroke-width="2"/><path d="M10 16h14" stroke="var(--coin-edge)" stroke-width="2.5"/></svg>';
  const GEAR = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" fill="none" stroke="var(--coin)" stroke-width="3.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="var(--coin)" stroke-width="3"/></svg>';
  const BUDDY = '<svg viewBox="0 0 40 40"><g transform="rotate(90 20 20)"><rect x="6" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="27" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="10.5" y="10" width="19" height="22" rx="5.5" fill="#8BA1A8" stroke="var(--wheel)" stroke-width="1.5"/><circle cx="20" cy="16" r="4.4" fill="#fff"/><circle cx="20" cy="15" r="2.2" fill="#1C292C"/></g></svg>';

  function actHtml(act){
    if(act==='crystal') return [32,42,52].map((x,i)=>`<span class="mv-gem" style="left:${x}%;animation-delay:${4.0+i*0.55}s">${GEM}</span>`).join('');
    if(act==='tank') return `<span class="mv-shell"></span><span class="mv-tank">${TANK}</span><span class="mv-boom" style="left:58%"></span>`;
    if(act==='wall') return `<span class="mv-shell"></span><span class="mv-wall">${WALL}</span><span class="mv-boom" style="left:56%"></span>`;
    if(act==='fork') return `<span class="mv-sign">${SIGN}</span>`;
    if(act==='storm') return `<span class="mv-dust"></span>`;
    if(act==='build') return [0,1,2].map(i=>`<span class="mv-part" style="left:${36+i*8}%;animation-delay:${3.9+i*0.5}s">${GEAR}</span>`).join('');
    return '';
  }

  let stopFn=null;
  // 3D movies (movie3d.js, three.js, ~145 KB zipped) load only when one plays. Missions without a 3D scene keep the 2D movie.
  const THREE_D = Array.from({length:28},(_,i)=>i+1);
  let load3d=null;
  function load3D(){
    if(!load3d) load3d=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='/academy/movie3d.js?v=2'; s.onload=()=>ok(); s.onerror=()=>{ load3d=null; no() }; document.head.appendChild(s) });
    return load3d;
  }
  function play(unit, level, opts={}){
    if(THREE_D.includes(unit) && !opts.flat){
      load3D().then(()=>{ const M3=window.MissionMovie3D; if(M3 && M3.supported() && M3.units.includes(unit)) M3.play(unit, level, opts); else play(unit, level, {...opts, flat:true}) })
        .catch(()=>play(unit, level, {...opts, flat:true}));
      return;
    }
    const m = window.Missions && Missions.MISSIONS[unit], mv = MOVIES[unit];
    if(!m || !mv) { if(opts.onDone) opts.onDone(); return }
    stop();
    const ov=document.createElement('div'); ov.className='mv-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Mission movie: '+m.name);
    const stars=Array.from({length:40},(_,i)=>`<i style="left:${(i*53)%100}%;top:${(i*29)%55}%;animation-delay:${(i%7)*0.4}s"></i>`).join('');
    const conf=Array.from({length:24},(_,i)=>`<i style="left:${(i*41)%100}%;animation-delay:${10.4+(i%8)*0.1}s;background:${['var(--coin)','var(--accent)','var(--gem)','var(--flag)'][i%4]}"></i>`).join('');
    ov.innerHTML=`<div class="mv-box">
      <div class="mv-stage mvact-${mv.act} mv-end-${mv.end}">
        <div class="mv-sky"><div class="mv-stars">${stars}</div><span class="mv-planet"></span><span class="mv-moon"></span></div>
        <div class="mv-hills"></div><div class="mv-ground"></div>
        ${actHtml(mv.act)}
        <span class="mv-dest">${S(m.dest)}<span class="mv-waves"><i></i><i></i><i></i></span><span class="mv-flame"></span></span>
        ${mv.end==='tow'?`<span class="mv-buddy">${BUDDY}</span>`:''}
        <span class="mv-rover">${rover()}</span>
        <div class="mv-conf">${conf}</div>
        <div class="mv-title"><small>🚀 Lesson ${unit} mission</small><b>${m.name}</b></div>
        <p class="mv-cap mv-c1">${mv.lines[0]}</p><p class="mv-cap mv-c2">${mv.lines[1]}</p><p class="mv-cap mv-c3">${mv.lines[2]}</p>
        <div class="mv-endcard">${Missions.badgeSvg(unit, level||'hard', 86)}<div><small>Mission complete</small><b>${m.badge}</b><span>Starring your rover</span></div></div>
      </div>
      <div class="mv-bar"><button class="btn" data-mv="replay">↺ Replay</button><span class="mv-prog"><b></b></span><button class="btn primary" data-mv="close">${opts.closeLabel||'Skip'}</button></div></div>`;
    document.body.appendChild(ov);
    const close=()=>{ stop(); if(opts.onDone) opts.onDone() };
    const timers=[];
    const cl=ov.querySelector('[data-mv="close"]');
    timers.push(setTimeout(()=>{ cl.textContent=opts.doneLabel||'Continue'; if(window.Sfx) Sfx.play('win') }, 10500));
    if(window.Sfx) timers.push(setTimeout(()=>{ if(mv.act==='tank'||mv.act==='wall') Sfx.play(mv.act==='tank'?'boom':'blast'); else if(mv.act==='crystal') Sfx.play('collect') }, mv.act==='crystal'?4000:5000));
    ov.querySelector('[data-mv="replay"]').onclick=()=>{ const o={...opts}; stop(); play(unit, level, o) };
    cl.onclick=close;
    ov.addEventListener('keydown',e=>{ if(e.key==='Escape') close() });
    stopFn=()=>{ timers.forEach(clearTimeout); ov.remove(); stopFn=null };
    cl.focus();
  }
  function stop(){ if(stopFn) stopFn(); if(window.MissionMovie3D) MissionMovie3D.stop() }

  const T=13;   // seconds
  const css = `
  .mv-ov{position:fixed;inset:0;z-index:60;background:rgba(5,10,12,.82);display:grid;place-items:center;padding:16px}
  .mv-box{width:min(920px,100%);background:#0B1416;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.5)}
  .mv-stage{position:relative;aspect-ratio:16/9;overflow:hidden;--sand:#C9774A;--sand2:#A85D36;--far:#8E4B33}
  .mv-sky{position:absolute;inset:0;background:linear-gradient(180deg,#1B1035 0%,#5B2A4A 45%,#D98652 75%)}
  .mv-stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.8;animation:mvtw 2s ease-in-out infinite alternate}
  .mv-planet{position:absolute;right:12%;top:9%;width:9%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 35%,#9FD3F2,#3C7DB8 60%,#234E7A);box-shadow:0 0 30px rgba(120,190,255,.5)}
  .mv-moon{position:absolute;left:16%;top:14%;width:3.5%;aspect-ratio:1;border-radius:50%;background:#D7C7B8}
  .mv-hills{position:absolute;left:0;right:0;bottom:26%;height:28%;background:radial-gradient(ellipse 18% 70% at 10% 100%,var(--far) 98%,transparent 100%),radial-gradient(ellipse 22% 90% at 40% 100%,var(--far) 98%,transparent 100%),radial-gradient(ellipse 16% 60% at 70% 100%,var(--far) 98%,transparent 100%),radial-gradient(ellipse 20% 80% at 95% 100%,var(--far) 98%,transparent 100%);background-size:100% 100%}
  .mv-ground{position:absolute;left:0;right:0;bottom:0;height:30%;background:linear-gradient(180deg,var(--sand),var(--sand2));border-top:3px solid #E2945F}
  .mv-ground::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 40%,rgba(0,0,0,.18) 0 4px,transparent 5px),radial-gradient(circle at 60% 70%,rgba(0,0,0,.18) 0 6px,transparent 7px),radial-gradient(circle at 85% 30%,rgba(0,0,0,.15) 0 3px,transparent 4px);background-size:180px 100%;animation:mvpan ${T}s linear forwards}
  .mv-rover{position:absolute;bottom:22%;left:-14%;width:12%;aspect-ratio:1;animation:mvdrive ${T}s ease-in-out forwards;filter:drop-shadow(0 6px 4px rgba(0,0,0,.35));z-index:3}
  .mv-rover svg{width:100%;height:100%;animation:mvbob .35s ease-in-out infinite alternate}
  .mv-dest{position:absolute;bottom:20%;left:72%;width:24%;aspect-ratio:1;opacity:0;animation:mvdest ${T}s ease-out forwards;z-index:2}
  .mv-dest .mvdestsvg{width:100%;height:100%}
  .mv-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.6);animation:mvtitle ${T}s ease forwards;z-index:5;pointer-events:none}
  .mv-title small{font-size:clamp(12px,2vw,18px);letter-spacing:.12em;text-transform:uppercase;color:#FFD66B}
  .mv-title b{font-size:clamp(26px,6vw,58px);font-weight:900}
  .mv-cap{position:absolute;left:5%;right:5%;bottom:4%;margin:0;text-align:center;color:#fff;font-size:clamp(14px,2.6vw,24px);font-weight:800;background:rgba(0,0,0,.5);border-radius:12px;padding:8px 12px;opacity:0;z-index:6}
  .mv-c1{animation:mvcap1 ${T}s ease forwards}.mv-c2{animation:mvcap2 ${T}s ease forwards}.mv-c3{animation:mvcap3 ${T}s ease forwards}
  .mv-endcard{position:absolute;left:50%;top:10%;transform:translateX(-50%) scale(.3);display:flex;gap:14px;align-items:center;background:rgba(11,20,22,.85);color:#fff;border:3px solid var(--coin);border-radius:18px;padding:10px 18px;opacity:0;animation:mvend ${T}s ease forwards;z-index:7}
  .mv-endcard small{display:block;color:#FFD66B;text-transform:uppercase;letter-spacing:.1em;font-size:12px;font-weight:800}
  .mv-endcard b{display:block;font-size:clamp(18px,3vw,28px)}.mv-endcard span{font-size:13px;opacity:.8}
  .mv-conf{position:absolute;inset:0;pointer-events:none;z-index:6}
  .mv-conf i{position:absolute;top:-12px;width:10px;height:14px;border-radius:2px;opacity:0;animation:mvfall 2.4s ease-in forwards}
  .mv-bar{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#0B1416}
  .mv-prog{flex:1;height:6px;border-radius:99px;background:#24343A;overflow:hidden}.mv-prog b{display:block;height:100%;width:0;background:var(--accent);animation:mvprog ${T}s linear forwards}
  /* on the way */
  .mv-gem{position:absolute;bottom:24%;width:4.5%;aspect-ratio:1;animation:mvgem 1s ease-in forwards;z-index:2}
  .mv-gem svg,.mv-part svg,.mv-tank svg,.mv-wall svg,.mv-sign svg,.mv-buddy svg{width:100%;height:100%}
  .mv-tank{position:absolute;bottom:22%;left:56%;width:10%;aspect-ratio:1;animation:mvgone ${T}s ease forwards;z-index:2}
  .mv-wall{position:absolute;bottom:22%;left:55%;width:6%;aspect-ratio:2/3;animation:mvgone ${T}s ease forwards;z-index:2}
  .mv-shell{position:absolute;bottom:28%;left:36%;width:2%;height:1.2%;border-radius:99px;background:#FFE14D;box-shadow:0 0 10px #FFB300;opacity:0;animation:mvshell ${T}s linear forwards;z-index:2}
  .mv-boom{position:absolute;bottom:20%;width:14%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#FFF3B0 0 20%,#FFB300 40%,#E0483B 65%,transparent 70%);opacity:0;transform:scale(.2);animation:mvboom ${T}s ease-out forwards;z-index:4}
  .mv-sign{position:absolute;bottom:22%;left:46%;width:6%;aspect-ratio:2/3;animation:mvsign ${T}s ease forwards;z-index:1}
  .mv-dust{position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(214,140,90,.55),transparent);background-size:50% 100%;opacity:0;animation:mvdust ${T}s linear forwards;z-index:4}
  .mv-part{position:absolute;top:-10%;width:5%;aspect-ratio:1;animation:mvpart 1.2s ease-in forwards;z-index:4}
  /* at the goal */
  .mv-waves{position:absolute;left:50%;top:20%;width:0;height:0}
  .mv-waves i{position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:3px solid #9FE7F5;opacity:0}
  .mv-end-waves .mv-waves i{animation:mvwave 1.4s ease-out infinite}.mv-end-waves .mv-waves i:nth-child(2){animation-delay:.45s}.mv-end-waves .mv-waves i:nth-child(3){animation-delay:.9s}
  .mv-end-waves .mv-waves{animation:mvshow ${T}s step-end forwards;opacity:0}
  .mv-end-glow .mv-dest,.mv-end-grow .mv-dest,.mv-end-tow .mv-dest{animation:mvdest ${T}s ease-out forwards,mvglow ${T}s ease forwards}
  .mv-end-grow .mv-dest .mvdestsvg{animation:mvgrow ${T}s ease forwards;transform-origin:50% 90%}
  .mv-end-launch .mv-dest{animation:mvdest ${T}s ease-out forwards,mvlaunch ${T}s ease-in forwards}
  .mv-flame{position:absolute;left:38%;bottom:-18%;width:24%;height:30%;border-radius:50% 50% 50% 50%/30% 30% 70% 70%;background:radial-gradient(circle at 50% 20%,#FFF3B0,#FFB300 45%,#E0483B 80%);opacity:0}
  .mv-end-launch .mv-flame{animation:mvflame ${T}s ease forwards}
  .mv-end-tow .mv-dest{display:none}
  .mv-buddy{position:absolute;bottom:22%;left:71%;width:10%;aspect-ratio:1;transform:rotate(-18deg);animation:mvbuddy ${T}s ease-in-out forwards;z-index:2}
  @keyframes mvtw{to{opacity:.2}}
  @keyframes mvbob{to{transform:translateY(-3%)}}
  @keyframes mvpan{to{background-position:-60% 0}}
  @keyframes mvdrive{0%{left:-14%}18%{left:-14%}30%{left:22%}40%{left:30%}52%{left:38%}60%{left:40%}74%{left:58%}100%{left:58%}}
  @keyframes mvdest{0%,46%{opacity:0;transform:translateX(30%)}62%{opacity:1;transform:none}100%{opacity:1;transform:none}}
  @keyframes mvtitle{0%{opacity:0;transform:scale(.8)}5%,16%{opacity:1;transform:none}21%,100%{opacity:0;transform:scale(1.1)}}
  @keyframes mvcap1{0%,20%{opacity:0}23%,40%{opacity:1}43%,100%{opacity:0}}
  @keyframes mvcap2{0%,43%{opacity:0}46%,64%{opacity:1}67%,100%{opacity:0}}
  @keyframes mvcap3{0%,67%{opacity:0}70%,100%{opacity:1}}
  @keyframes mvend{0%,78%{opacity:0;transform:translateX(-50%) scale(.3) rotate(-10deg)}84%,100%{opacity:1;transform:translateX(-50%) scale(1)}}
  @keyframes mvfall{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(480px) rotate(600deg)}}
  @keyframes mvprog{to{width:100%}}
  @keyframes mvgem{0%{transform:none;opacity:1}40%{transform:translateY(-40%) scale(1.3);opacity:1}100%{transform:translateY(-160%) scale(.2);opacity:0}}
  @keyframes mvgone{0%,40%{opacity:1;transform:none}42%{transform:translateX(3%) rotate(4deg)}46%,100%{opacity:0;transform:scale(.6) rotate(20deg)}}
  @keyframes mvshell{0%,33%{opacity:0;left:36%}34%{opacity:1;left:36%}39%{opacity:1;left:57%}40%,100%{opacity:0;left:57%}}
  @keyframes mvboom{0%,39%{opacity:0;transform:scale(.2)}41%{opacity:1;transform:scale(1.2)}50%,100%{opacity:0;transform:scale(1.6)}}
  @keyframes mvsign{0%,30%{transform:none}33%{transform:rotate(-8deg)}36%{transform:rotate(8deg)}39%,100%{transform:none}}
  @keyframes mvdust{0%,22%{opacity:0;background-position:100% 0}30%,55%{opacity:1}64%,100%{opacity:0;background-position:-100% 0}}
  @keyframes mvpart{0%{transform:translateY(0) rotate(0);opacity:1}80%{transform:translateY(560%) rotate(360deg);opacity:1}100%{transform:translateY(600%) rotate(400deg) scale(.3);opacity:0}}
  @keyframes mvwave{0%{transform:scale(.3);opacity:.9}100%{transform:scale(2.4);opacity:0}}
  @keyframes mvshow{0%{opacity:0}66%{opacity:1}100%{opacity:1}}
  @keyframes mvglow{0%,66%{filter:none}72%{filter:drop-shadow(0 0 18px #FFE14D) brightness(1.25)}80%,100%{filter:drop-shadow(0 0 10px #FFE14D)}}
  @keyframes mvgrow{0%,66%{transform:scale(1,.9)}76%,100%{transform:scale(1.08,1.12)}}
  @keyframes mvlaunch{0%,70%{transform:none}100%{transform:translateY(-140%)}}
  @keyframes mvflame{0%,68%{opacity:0;transform:scaleY(.2)}72%,100%{opacity:1;transform:scaleY(1)}}
  @keyframes mvbuddy{0%,72%{transform:rotate(-18deg);left:71%}78%{transform:rotate(0);left:71%}100%{transform:none;left:80%}}
  @media (prefers-reduced-motion:reduce){ .mv-stage *,.mv-stage{animation-duration:.01s!important;animation-delay:0s!important} .mv-c1,.mv-c2{display:none} }`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  window.MissionMovie = {MOVIES, play, stop};
})();
