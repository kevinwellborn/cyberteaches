// Rover Coding lesson missions (Kevin 2026-12-18): every lesson is a story mission.
// Each solved puzzle drives the rover one stop closer to the mission goal on a track,
// and solving all 10 puzzles of a lesson (at one level) plays "Mission complete" and earns the mission badge.
// Progress comes from the normal puzzle progress, so nothing new is saved.
(function(){
  // dest = the scene drawn at the end of the track (see SCENES below).
  const MISSIONS = {
    1:{name:'Crystal Survey', dest:'lab', place:'Crystal Lab', badge:'Crystal Collector',
       brief:'Scientists at the Crystal Lab need samples. Every puzzle you solve brings a load of crystals closer to the lab.'},
    2:{name:'Grow the Greenhouse', dest:'greenhouse', place:'Greenhouse', badge:'Green Thumb',
       brief:'The plants in the Mars greenhouse need light. Carry crystals to power the grow lights before the plants wilt.'},
    3:{name:'Fix the Radio Beacon', dest:'beacon', place:'Radio Beacon', badge:'Pattern Scout',
       brief:'The radio beacon went quiet. Drive the new antenna part through the twisty canyon so the base can call Earth again.'},
    4:{name:'Find the Lander', dest:'lander', place:'Landing Site', badge:'Pathfinder',
       brief:'A supply lander touched down somewhere ahead. Nobody knows how far. Keep going until you find its flag.'},
    5:{name:'Supply Run', dest:'base', place:'Mars Base', badge:'Supply Driver',
       brief:'The Mars base is running low on food and water. Deliver the supplies from the lander to the base.'},
    6:{name:'Rescue the Stuck Rover', dest:'stuck', place:'Stuck Rover', badge:'Rescue Ranger',
       brief:'Your friend Rover-2 is stuck in the sand dunes and its battery is low. Reach it and tow it home.'},
    7:{name:'Defend the Outpost', dest:'fort', place:'Outpost', badge:'Outpost Defender',
       brief:'Enemy tanks are rolling toward the outpost. Clear them out, one battle at a time, and keep the outpost safe.'},
    8:{name:'Target Training', dest:'target', place:'Training Range', badge:'Sharp Shooter',
       brief:'Cadets train at the firing range before real missions. Aim, turn and fire your way to the end of the course.'},
    9:{name:'Border Patrol', dest:'tower', place:'Watchtower', badge:'Patrol Captain',
       brief:'Patrol the border road and check every side path for tanks. Reach the watchtower to finish your shift.'},
    10:{name:'Clear the Road', dest:'convoy', place:'Supply Convoy', badge:'Road Commander',
       brief:'A supply convoy is waiting. Clear the road of tanks so the trucks can roll through safely.'},
    11:{name:'Storm Escape', dest:'shelter', place:'Storm Shelter', badge:'Storm Survivor',
       brief:'A giant dust storm is coming. At every turn, decide which way is open and race to the storm shelter.'},
    12:{name:'Ice Cave Explorer', dest:'cave', place:'Ice Cave', badge:'Cave Explorer',
       brief:'Scientists think there is water ice in a hidden cave. Choose the right path at every fork to find it.'},
    13:{name:'Escape the Maze', dest:'gate', place:'Maze Exit', badge:'Maze Master',
       brief:'The old canyon maze is full of dead ends, crystals and tanks. Make smart choices and find the exit gate.'},
    14:{name:'Build the Comms Tower', dest:'dish', place:'Comms Tower', badge:'Number Keeper',
       brief:'Each puzzle carries one more piece of the new comms tower. Keep count, because every trip is a little longer.'},
    15:{name:'Climb the Mountain', dest:'mountain', place:'Mountain Top', badge:'Summit Climber',
       brief:'Olympus Mons is the tallest mountain on Mars. Climb its stairs, step by growing step, and plant a flag on top.'},
    16:{name:'Spiral Crater', dest:'crater', place:'Crater Center', badge:'Crater Diver',
       brief:'A strange signal comes from the middle of a spiral crater. Spiral your way in and find out what it is.'},
    17:{name:'Rover Factory', dest:'factory', place:'Rover Factory', badge:'Function Builder',
       brief:'The rover factory needs a routine it can use again and again. Teach it, and it will start building helpers.'},
    18:{name:'Assembly Line', dest:'newrover', place:'New Rover', badge:'Assembly Chief',
       brief:'The factory is building a brand-new rover. Each puzzle adds a part: wheels, body, eye and antenna.'},
    19:{name:'Secret Lab', dest:'seclab', place:'Secret Lab', badge:'Special Agent',
       brief:'There is a secret lab behind enemy lines. Sneak past the tanks and bring back its plans.'},
    20:{name:'Break Into the Vault', dest:'vault', place:'Crystal Vault', badge:'Wall Breaker',
       brief:'The old crystal vault is behind cracked walls and a locked gate. Blast through, grab the key and open it.'},
    21:{name:'Ancient Gates', dest:'gate', place:'Ancient City', badge:'Logic Master',
       brief:'The gates of an ancient city only open for smart rovers. Combine your checks with and, or and not to get in.'},
    22:{name:'The Long Haul', dest:'port', place:'Space Port', badge:'Long Hauler',
       brief:'The space port is far, far away. Keep driving while the road is open and do not stop until you arrive.'},
    23:{name:'Solar Farm Repair', dest:'solar', place:'Solar Farm', badge:'Repair Expert',
       brief:'A storm broke the solar panels. Your repair routine can fix any number of panels. Just tell it how many.'},
    24:{name:'Signal Relay', dest:'dish', place:'Relay Station', badge:'Signal Pro',
       brief:'Set up relay stations across the desert so messages can travel from the base to the far side of Mars.'},
    25:{name:'Rocket Fuel', dest:'fueltank', place:'Fuel Depot', badge:'Fuel Chief',
       brief:'The rocket needs fuel to fly home. Fill the fuel depot, one growing load at a time.'},
    26:{name:'Cargo List', dest:'cargo', place:'Cargo Bay', badge:'List Keeper',
       brief:'The ship leaves soon. Follow the cargo list and load every crate in the right order.'},
    27:{name:'Star Map', dest:'observatory', place:'Observatory', badge:'Navigator',
       brief:'The pilots need a star map for the trip home. Follow the numbers on the map to reach the observatory.'},
    28:{name:'Final Launch', dest:'rocket', place:'Launch Pad', badge:'Mars Legend',
       brief:'Everything is ready. Use everything you have learned to reach the launch pad and send the rocket home.'}
  };

  // Small scenes (viewBox 0 0 64 64), drawn with the page's colours so dark mode works.
  const W='var(--wheel)', R='var(--rover)', A='var(--accent)', G='var(--gem)', GH='var(--gem-hi)', C='var(--coin)', CE='var(--coin-edge)', F='var(--flag)', E='var(--enemy)', RK='var(--rock-2)';
  const ground = `<ellipse cx="32" cy="58" rx="28" ry="4" fill="${RK}" opacity=".45"/>`;
  const SCENES = {
    lab:`${ground}<path d="M8 56V30h48v26z" fill="${R}" stroke="${W}" stroke-width="2"/><path d="M6 31 32 16l26 15z" fill="${A}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="40" width="12" height="16" rx="2" fill="${W}"/><path d="M14 36l4-6 4 6-4 10z" fill="${G}"/><path d="M44 36l4-6 4 6-4 10z" fill="${GH}"/>`,
    greenhouse:`${ground}<path d="M8 56V36a24 22 0 0 1 48 0v20z" fill="rgba(120,200,255,.35)" stroke="${W}" stroke-width="2"/><path d="M32 14v42M14 26v30M50 26v30" stroke="${W}" stroke-width="1.5"/><path d="M20 56c0-8 2-12 6-14M44 56c0-8-2-12-6-14M32 56c0-10 0-14 0-18" stroke="#2E9363" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="42" r="3" fill="#2E9363"/><circle cx="38" cy="42" r="3" fill="#2E9363"/><circle cx="32" cy="36" r="3.5" fill="#2E9363"/>`,
    beacon:`${ground}<path d="M24 56 32 14l8 42z" fill="none" stroke="${W}" stroke-width="3" stroke-linejoin="round"/><path d="M27 42h10M29 30h6" stroke="${W}" stroke-width="2.5"/><circle cx="32" cy="12" r="4" fill="${F}"/><path d="M22 6a14 14 0 0 0 0 12M42 6a14 14 0 0 1 0 12M16 2a22 22 0 0 0 0 20M48 2a22 22 0 0 1 0 20" stroke="${F}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    lander:`${ground}<path d="M14 56l8-14M50 56l-8-14M32 56V44" stroke="${W}" stroke-width="3" stroke-linecap="round"/><path d="M18 44h28l-4-18H22z" fill="${R}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="34" r="4" fill="#fff" stroke="${W}"/><rect x="46" y="8" width="2.5" height="24" fill="${W}"/><path d="M48.5 9h12l-3 4.5 3 4.5h-12z" fill="${F}"/>`,
    base:`${ground}<path d="M4 56a18 18 0 0 1 36 0z" fill="${R}" stroke="${W}" stroke-width="2"/><path d="M30 56a14 14 0 0 1 28 0z" fill="${A}" stroke="${W}" stroke-width="2"/><rect x="16" y="46" width="10" height="10" rx="2" fill="${W}"/><path d="M38 38v-8M44 36l4-6" stroke="${W}" stroke-width="2"/><circle cx="12" cy="44" r="2.5" fill="#fff"/><circle cx="44" cy="48" r="2.5" fill="#fff"/><rect x="20" y="20" width="2" height="18" fill="${W}"/><path d="M22 21h10l-2.5 3.5 2.5 3.5H22z" fill="${F}"/>`,
    stuck:`${ground}<path d="M6 56c8-10 18-12 26-10s20 6 26 10z" fill="${RK}"/><g transform="rotate(-14 32 38)"><rect x="17" y="28" width="7" height="22" rx="3.5" fill="${W}"/><rect x="40" y="28" width="7" height="22" rx="3.5" fill="${W}"/><rect x="21" y="29" width="22" height="20" rx="5" fill="${R}" stroke="${W}" stroke-width="1.5"/><circle cx="32" cy="36" r="4" fill="#fff"/><circle cx="32" cy="36" r="2" fill="${F}"/></g><text x="50" y="18" font-size="16" font-weight="900" fill="${F}" font-family="sans-serif">!</text>`,
    fort:`${ground}<path d="M8 56V28h8v6h8v-6h16v6h8v-6h8v28z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="14" rx="6" fill="${W}"/><rect x="31" y="8" width="2" height="20" fill="${W}"/><path d="M33 9h12l-3 4.5 3 4.5H33z" fill="${A}"/>`,
    target:`${ground}<path d="M32 56V44" stroke="${W}" stroke-width="3"/><circle cx="32" cy="28" r="18" fill="#fff" stroke="${W}" stroke-width="2"/><circle cx="32" cy="28" r="12.5" fill="${E}"/><circle cx="32" cy="28" r="7.5" fill="#fff"/><circle cx="32" cy="28" r="3" fill="${E}"/>`,
    tower:`${ground}<path d="M22 56 26 22h12l4 34z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><path d="M20 22h24v-8H20z" fill="${R}" stroke="${W}" stroke-width="2"/><path d="M18 14h28L32 4z" fill="${A}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><rect x="28" y="16" width="8" height="4" fill="#fff"/><path d="M36 18l20-6v12z" fill="${C}" opacity=".5"/>`,
    convoy:`${ground}<rect x="4" y="34" width="22" height="16" rx="2" fill="${A}" stroke="${W}" stroke-width="2"/><path d="M26 38h8l5 6v6H26z" fill="${R}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="52" r="4" fill="${W}"/><circle cx="32" cy="52" r="4" fill="${W}"/><rect x="38" y="20" width="22" height="16" rx="2" fill="${C}" stroke="${W}" stroke-width="2" transform="translate(0 14)"/><circle cx="45" cy="52" r="4" fill="${W}"/><circle cx="55" cy="52" r="4" fill="${W}"/>`,
    shelter:`${ground}<path d="M8 56a24 22 0 0 1 48 0z" fill="${R}" stroke="${W}" stroke-width="2"/><rect x="25" y="40" width="14" height="16" rx="7" fill="${W}"/><path d="M2 12c6-2 10 2 16 0M6 22c6-2 10 2 16 0M40 8c6-2 10 2 16 0M44 18c6-2 10 2 16 0" stroke="${RK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    cave:`${ground}<path d="M4 56C6 30 18 14 32 14s26 16 28 42z" fill="${RK}" stroke="${W}" stroke-width="2"/><path d="M18 56c0-14 6-24 14-24s14 10 14 24z" fill="${W}"/><path d="M24 50l4-8 4 8-4 6zM34 48l3-6 3 6-3 5z" fill="rgba(140,210,255,.95)"/><path d="M22 32l2 6 2-6M38 30l2 7 2-7" fill="#fff"/>`,
    gate:`${ground}<rect x="6" y="16" width="12" height="40" fill="${RK}" stroke="${W}" stroke-width="2"/><rect x="46" y="16" width="12" height="40" fill="${RK}" stroke="${W}" stroke-width="2"/><path d="M4 18h56v-8H4z" fill="${C}" stroke="${CE}" stroke-width="2"/><path d="M18 56V30a14 14 0 0 1 28 0v26" fill="none" stroke="${W}" stroke-width="2"/><path d="M24 56V32M32 56V24M40 56V32" stroke="${C}" stroke-width="2.5"/>`,
    dish:`${ground}<path d="M26 56l6-18 6 18z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><path d="M10 22a22 22 0 0 0 36 18z" fill="#fff" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><path d="M28 31l14-14" stroke="${W}" stroke-width="2"/><circle cx="43" cy="16" r="3" fill="${F}"/><path d="M50 10a8 8 0 0 1 4 6M52 4a14 14 0 0 1 8 12" stroke="${F}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    mountain:`${ground}<path d="M2 56 24 16l10 14 8-10 20 36z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><path d="M18 27l6-11 6 9-4-1-3 3z" fill="#fff"/><rect x="23" y="2" width="2" height="15" fill="${W}"/><path d="M25 3h11l-3 4 3 4H25z" fill="${F}"/>`,
    crater:`${ground}<ellipse cx="32" cy="42" rx="28" ry="14" fill="${RK}" stroke="${W}" stroke-width="2"/><path d="M32 42m-20 0a20 9 0 1 0 40 0a16 7 0 1 0-32 0a12 5 0 1 0 24 0a8 3 0 1 0-16 0" fill="none" stroke="${W}" stroke-width="1.6" opacity=".7"/><circle cx="32" cy="42" r="3" fill="${G}"/><path d="M26 22a8 8 0 0 1 12 0M22 16a14 14 0 0 1 20 0" stroke="${G}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    factory:`${ground}<path d="M4 56V30l12 8v-8l12 8v-8l12 8V14h8v8h4v34z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="8" r="4" fill="#fff" opacity=".6"/><circle cx="56" cy="3" r="2.5" fill="#fff" opacity=".4"/><circle cx="22" cy="47" r="6" fill="none" stroke="${C}" stroke-width="3"/><path d="M22 39v3M22 52v3M14 47h3M27 47h3" stroke="${C}" stroke-width="3"/>`,
    newrover:`${ground}<path d="M18 22l4-8M46 22l-4-8" stroke="${C}" stroke-width="2"/><path d="M14 14l2-4M50 14l-2-4M32 8V3" stroke="${C}" stroke-width="2" stroke-linecap="round"/><rect x="15" y="26" width="9" height="28" rx="4" fill="${W}"/><rect x="40" y="26" width="9" height="28" rx="4" fill="${W}"/><rect x="20" y="27" width="24" height="26" rx="6" fill="${A}" stroke="${W}" stroke-width="1.5"/><circle cx="32" cy="35" r="5" fill="#fff"/><circle cx="32" cy="34" r="2.5" fill="${W}"/><path d="M32 12 37 19H27z" fill="${A}" stroke="${W}" stroke-width="1.5" stroke-linejoin="round"/>`,
    seclab:`${ground}<path d="M8 56V26h48v30z" fill="${W}" stroke="${W}" stroke-width="2"/><path d="M6 27 32 12l26 15z" fill="${RK}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="40" width="12" height="16" rx="2" fill="${RK}"/><circle cx="32" cy="34" r="4" fill="${F}"/><text x="12" y="38" font-size="8" font-weight="900" fill="${C}" font-family="sans-serif">TOP</text><text x="40" y="38" font-size="8" font-weight="900" fill="${C}" font-family="sans-serif">SEC</text>`,
    vault:`${ground}<rect x="6" y="12" width="52" height="44" rx="6" fill="${RK}" stroke="${W}" stroke-width="2"/><circle cx="32" cy="34" r="14" fill="${C}" stroke="${CE}" stroke-width="2.5"/><circle cx="32" cy="34" r="4" fill="${CE}"/><path d="M32 20v8M32 40v8M18 34h8M38 34h8" stroke="${CE}" stroke-width="2.5"/><path d="M50 52l2-6 2 6-2 3z" fill="${G}"/>`,
    port:`${ground}<path d="M4 56V40h56v16z" fill="${RK}" stroke="${W}" stroke-width="2"/><path d="M14 40V26h10v14M40 40V20h10v20" fill="${R}" stroke="${W}" stroke-width="2"/><path d="M45 20V8" stroke="${W}" stroke-width="2"/><circle cx="45" cy="7" r="2.5" fill="${F}"/><path d="M28 34 34 4l6 30z" fill="#fff" stroke="${W}" stroke-width="2" stroke-linejoin="round" opacity=".9"/>`,
    solar:`${ground}<g stroke="${W}" stroke-width="1.5"><path d="M4 44l8-16h20l-8 16zM32 44l8-16h20l-8 16z" fill="rgba(60,120,220,.85)"/><path d="M8 36h20M10 32h20M36 36h20M38 32h20M14 28l-6 16M22 28l-6 16M42 28l-6 16M50 28l-6 16" fill="none" stroke="rgba(255,255,255,.6)"/></g><path d="M18 44v12M46 44v12" stroke="${W}" stroke-width="3"/><circle cx="52" cy="10" r="6" fill="${C}"/>`,
    fueltank:`${ground}<rect x="8" y="20" width="22" height="36" rx="10" fill="${F}" stroke="${W}" stroke-width="2"/><rect x="34" y="28" width="22" height="28" rx="10" fill="${C}" stroke="${W}" stroke-width="2"/><path d="M12 34h14M12 42h14M38 40h14" stroke="#fff" stroke-width="2.5" opacity=".7"/><path d="M45 14c-4 6-4 9 0 10 4-1 4-4 0-10z" fill="${C}"/>`,
    cargo:`${ground}<rect x="4" y="38" width="18" height="18" fill="${C}" stroke="${CE}" stroke-width="2"/><rect x="23" y="38" width="18" height="18" fill="${A}" stroke="${W}" stroke-width="2"/><rect x="42" y="38" width="18" height="18" fill="${C}" stroke="${CE}" stroke-width="2"/><rect x="14" y="20" width="18" height="18" fill="${A}" stroke="${W}" stroke-width="2"/><rect x="33" y="20" width="18" height="18" fill="${C}" stroke="${CE}" stroke-width="2"/><path d="M4 47h18M42 47h18M14 29h18M33 29h18" stroke="${W}" stroke-width="1.2" opacity=".5"/>`,
    observatory:`${ground}<rect x="12" y="36" width="40" height="20" fill="${R}" stroke="${W}" stroke-width="2"/><path d="M12 36a20 20 0 0 1 40 0z" fill="#fff" stroke="${W}" stroke-width="2"/><path d="M30 26l16-16 4 4-16 16z" fill="${W}"/><path d="M6 8l1.5 3 3 1.5-3 1.5L6 17l-1.5-3L1.5 12.5l3-1.5zM56 22l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM20 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="${C}"/>`,
    rocket:`${ground}<path d="M32 2c10 8 12 22 10 38H22C20 24 22 10 32 2z" fill="#fff" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="20" r="5" fill="${A}" stroke="${W}" stroke-width="2"/><path d="M22 30l-8 14h9M42 30l8 14h-9" fill="${F}" stroke="${W}" stroke-width="2" stroke-linejoin="round"/><path d="M26 42c2 8 4 12 6 14 2-2 4-6 6-14z" fill="${C}"/>`
  };
  const sceneSvg = (key, cls='') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${SCENES[key]||SCENES.base}</svg>`;
  const ROVER_PLAIN = '<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(90 20 20)"><rect x="6" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="27" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="10.5" y="10" width="19" height="22" rx="5.5" fill="var(--rover)" stroke="var(--wheel)" stroke-width="1.5"/><circle cx="20" cy="16" r="4.4" fill="#fff"/><circle cx="20" cy="15" r="2.2" fill="var(--eye)"/><path d="M20 2.5 25 8.5H15z" fill="var(--rover)" stroke="var(--wheel)" stroke-width="1.5" stroke-linejoin="round"/></g></svg>';

  const ROVER_MINI_FN = () => window.Garage ? Garage.roverSvg(undefined, 90) : ROVER_PLAIN;   // wears the Rover shop look (garage.js)
  // Badge: a shield with the mission scene inside and a ribbon in the level colour.
  function badgeSvg(n, level, size=72){
    const m=MISSIONS[n]; if(!m) return '';
    const lc = typeof levelColor==='function' ? levelColor(level||'hard') : {main:'#C9971A'};
    return `<svg class="mbadge" width="${size}" height="${Math.round(size*1.15)}" viewBox="0 0 80 92" role="img" aria-label="${m.badge} badge">
      <path d="M16 62 8 90l14-6 8 8 6-26zM64 62l8 28-14-6-8 8-6-26z" fill="${lc.main}" stroke="var(--ink)" stroke-opacity=".25"/>
      <path d="M40 2 74 14v26c0 22-15 36-34 42C21 76 6 62 6 40V14z" fill="var(--coin)" stroke="var(--coin-edge)" stroke-width="3"/>
      <path d="M40 9 67 18.5V40c0 18-12 29.5-27 34.5C25 69.5 13 58 13 40V18.5z" fill="var(--panel)"/>
      <g transform="translate(17 16) scale(.72)">${SCENES[m.dest]||SCENES.base}</g>
      <text x="40" y="12.5" text-anchor="middle" font-size="7" font-weight="900" fill="var(--coin-edge)" font-family="Atkinson Hyperlegible,sans-serif">L${n}</text></svg>`;
  }

  // Mission progress at one level: how many of the lesson's puzzles are solved.
  function count(progress, unit, level){
    if(typeof levelsOf!=='function') return {done:0,total:0};
    const lv=levelsOf(level, unit); return {done:lv.filter(l=>(progress||{})[l.n]>0).length, total:lv.length};
  }
  const complete = (progress, unit, level) => { const c=count(progress,unit,level); return c.total>0 && c.done===c.total };

  // The track: start, a stop per puzzle, the destination scene. The rover sits at the last solved stop.
  function track(unit, done, total, opts={}){
    const m=MISSIONS[unit]; if(!m) return '';
    const pct = k => total ? (k/total)*100 : 0;
    const from = opts.from!=null ? opts.from : done;
    const stops = Array.from({length:total},(_,i)=>`<i class="mstop${i<done?' on':''}" style="left:${pct(i+1)}%"></i>`).join('');
    return `<div class="mtrack${opts.big?' big':''}" data-to="${pct(done)}" role="img" aria-label="Mission progress: ${done} of ${total} puzzles solved">
      <div class="mroad"><b class="mfill" style="width:${pct(from)}%"></b>${stops}<span class="mrover" style="left:${pct(from)}%">${ROVER_MINI_FN()}</span></div>
      <span class="mdest${done>=total?' got':''}" title="${m.place}">${sceneSvg(m.dest)}</span></div>`;
  }
  // Slide the rover (and the filled road) from where it was to where it is now.
  function animate(root){
    (root||document).querySelectorAll('.mtrack[data-to]').forEach(t=>{
      const to=t.dataset.to+'%', r=t.querySelector('.mrover'), f=t.querySelector('.mfill');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(r) r.style.left=to; if(f) f.style.width=to }));
    });
  }

  // Strip under the puzzle dots.
  function strip(unit, progress, level){
    const m=MISSIONS[unit]; if(!m) return '';
    const c=count(progress, unit, level), left=c.total-c.done, got=c.done===c.total;
    return `<div class="mission${got?' won':''}"><div class="mhead">
        <span class="mtag">🚀 Mission</span><b>${m.name}</b>
        <span class="mleft">${got?`Complete! You earned the <b>${m.badge}</b> badge.`:`${c.done} of ${c.total} done · ${left} ${left===1?'stop':'stops'} to the ${m.place}`}</span></div>
      ${track(unit, c.done, c.total)}</div>`;
  }
  function briefing(unit){
    const m=MISSIONS[unit]; if(!m) return '';
    return `<div class="mbrief">${sceneSvg(m.dest,'mbscene')}<div><span class="mtag">🚀 Your mission</span><strong class="mbname">${m.name}</strong><p>${m.brief} Solve all 10 puzzles to reach the ${m.place} and earn the <b>${m.badge}</b> badge.</p></div></div>`;
  }
  // Win dialog: one step closer, or the full "Mission complete" scene.
  function winBlock(unit, before, progress, level){
    const m=MISSIONS[unit]; if(!m) return '';
    const c=count(progress, unit, level);
    if(c.done===before) return '';   // replayed a solved puzzle: no change
    if(c.done===c.total){
      const conf=Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%6)*0.12}s;background:${['var(--coin)','var(--accent)','var(--gem)','var(--flag)'][i%4]}"></i>`).join('');
      return `<div class="mdone"><div class="mconf" aria-hidden="true">${conf}</div>
        <span class="mtag">🚀 Mission complete!</span><h3>${m.name}</h3>
        <div class="mscene">${sceneSvg(m.dest,'mscene-dest')}<span class="mscene-rover">${ROVER_MINI_FN()}</span></div>
        <div class="mearn">${badgeSvg(unit, level, 84)}<p>You reached the <b>${m.place}</b>!<br>New badge: <b>${m.badge}</b></p></div></div>`;
    }
    const left=c.total-c.done;
    return `<div class="mwin"><span class="mtag">🚀 ${m.name}</span> One stop closer! <b>${left}</b> ${left===1?'puzzle':'puzzles'} to the ${m.place}.
      ${track(unit, c.done, c.total, {from:before})}</div>`;
  }
  // Course map card: badge if complete, small progress line if started.
  function cardLine(unit, progress, level){
    const m=MISSIONS[unit]; if(!m) return '';
    const c=count(progress, unit, level);
    if(c.done===c.total && c.total) return `<div class="mcard won">${badgeSvg(unit, level, 40)}<span><span class="mtag">Mission complete</span> ${m.name} · <b>${m.badge}</b> badge</span></div>`;
    return `<div class="mcard"><span class="mtag">🚀 Mission</span> ${m.name} <span class="mmini"><b style="width:${c.total?c.done/c.total*100:0}%"></b></span> ${c.done}/${c.total} to the ${m.place}</div>`;
  }

  // Medal book (Kevin 2026-12-18): every mission's medal. Earned ones are in colour with the hardest level done.
  function bestLevel(progress, unit){
    const order = typeof LEVEL_ORDER!=='undefined' ? [...LEVEL_ORDER].reverse() : ['hard','medium','easy'];
    return order.find(v=>complete(progress, unit, v)) || null;
  }
  function earnedCount(progress){ return Object.keys(MISSIONS).filter(n=>bestLevel(progress,+n)).length }
  function medalBook(progress){
    const names = typeof LEVEL_NAMES!=='undefined' ? LEVEL_NAMES : {easy:'Easy',medium:'Medium',hard:'Hard'};
    const cells = Object.keys(MISSIONS).map(Number).map(n=>{
      const m=MISSIONS[n], lv=bestLevel(progress,n);
      return `<figure class="mbk${lv?' got':''}" data-unit="${n}" data-level="${lv||''}" title="${lv?m.badge+' ('+names[lv]+')':'Finish Lesson '+n+' to earn this medal'}">
        ${badgeSvg(n, lv||'hard', 58)}<figcaption><b>${lv?m.badge:'???'}</b><small>L${n} · ${m.name}${lv?' · '+names[lv]:''}</small>${lv&&window.MissionMovie?'<small class="mbk-play">🎬 Watch movie</small>':''}</figcaption></figure>`;
    }).join('');
    return `<p class="mbk-sum"><b>${earnedCount(progress)}</b> of ${Object.keys(MISSIONS).length} medals collected. Finish every puzzle in a lesson to complete its mission and earn its medal. The ribbon shows the hardest level you finished.</p><div class="mbook">${cells}</div>`;
  }

  const css = `
  .mtag{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--accent);margin-right:6px}
  .mission{margin:10px 0 4px;padding:10px 14px 8px;border:2px solid var(--line);border-radius:14px;background:var(--panel)}
  .mission.won{border-color:var(--coin);background:linear-gradient(90deg,rgba(233,178,27,.12),transparent)}
  .mhead{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;font-size:15px}
  .mleft{color:var(--muted);font-size:14px;margin-left:auto}
  .mtrack{display:flex;align-items:center;gap:10px;margin-top:6px}
  .mroad{position:relative;flex:1;height:12px;border-radius:99px;background:repeating-linear-gradient(90deg,var(--line) 0 10px,transparent 10px 16px),var(--panel-2,rgba(0,0,0,.05));margin:14px 18px 14px 6px}
  .mfill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--accent);transition:width 1.1s ease-in-out}
  .mstop{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--panel);border:2px solid var(--line)}
  .mstop.on{background:var(--coin);border-color:var(--coin-edge)}
  .mrover{position:absolute;top:50%;width:34px;height:34px;margin:-19px 0 0 -17px;transition:left 1.1s ease-in-out;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
  .mrover svg{width:100%;height:100%}
  .mdest svg{width:54px;height:54px;display:block}
  .mdest.got svg{animation:mpop 1s ease-in-out infinite alternate}
  .mtrack.big .mdest svg{width:64px;height:64px}
  .mbrief{display:flex;gap:14px;align-items:center;text-align:left;margin:12px 0;padding:12px 14px;border-radius:14px;border:2px dashed var(--accent);background:var(--accent-soft)}
  .mbrief .mbname{display:block;font-size:18px}.mbrief p{margin:4px 0 0!important;color:var(--ink)!important;font-size:15px}
  .mbscene{width:72px;height:72px;flex:none}
  .mwin{margin:0 0 14px;padding:10px 12px;border-radius:12px;background:var(--accent-soft);text-align:left;font-size:15px}
  .mdone{position:relative;overflow:hidden;margin:0 0 14px;padding:12px;border-radius:14px;border:2px solid var(--coin);background:linear-gradient(180deg,rgba(233,178,27,.18),var(--accent-soft))}
  .mdone h3{margin:2px 0 6px;font-size:22px}
  .mscene{position:relative;height:96px;margin:0 auto;max-width:320px;border-bottom:4px solid var(--rock-2)}
  .mscene-dest{position:absolute;right:8px;bottom:-4px;width:96px;height:96px}
  .mscene-rover{position:absolute;bottom:2px;left:0;width:44px;height:44px;animation:mdrive 1.8s ease-out forwards}
  .mscene-rover svg{width:100%;height:100%}
  .mearn{display:flex;gap:12px;align-items:center;justify-content:center;margin-top:10px;animation:mbadgein .6s 1.6s both}
  .mearn p{margin:0!important;text-align:left;color:var(--ink)!important}
  .mbadge{flex:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}
  .mconf{position:absolute;inset:0;pointer-events:none}
  .mconf i{position:absolute;top:-10px;width:8px;height:12px;border-radius:2px;opacity:0;animation:mfall 2.2s 1.5s ease-in forwards}
  .mcard{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;margin:8px 0 4px;font-size:14px;color:var(--muted)}
  .mcard.won{color:var(--ink)}
  .mmini{display:inline-block;width:90px;height:8px;border-radius:99px;background:var(--line);overflow:hidden;vertical-align:middle}
  .mmini b{display:block;height:100%;background:var(--coin)}
  .mbk-sum{text-align:left}
  .mbook{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;max-height:max(240px,calc(100vh - 420px));overflow:auto;padding:4px;text-align:center}
  .mbk{margin:0;padding:8px 4px;border-radius:12px;border:2px solid var(--line);background:var(--panel)}
  .mbk.got{border-color:var(--coin);background:linear-gradient(180deg,rgba(233,178,27,.14),transparent)}
  .mbk:not(.got) .mbadge{filter:grayscale(1) brightness(.75);opacity:.35}
  .mbk figcaption b{display:block;font-size:13px;line-height:1.2}
  .mbk .mbk-play{color:var(--accent);font-weight:800}
  .mbk figcaption small{display:block;font-size:11px;color:var(--muted);line-height:1.25;margin-top:2px}
  .dialog.mbook-dlg{max-width:760px}
  @keyframes mdrive{from{left:0}to{left:calc(100% - 150px)}}
  @keyframes mpop{from{transform:translateY(0)}to{transform:translateY(-4px)}}
  @keyframes mbadgein{from{opacity:0;transform:scale(.4) rotate(-12deg)}to{opacity:1;transform:none}}
  @keyframes mfall{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(230px) rotate(540deg)}}
  @media (max-width:560px){ .mleft{margin-left:0;width:100%} .mbscene{width:56px;height:56px} }
  @media (prefers-reduced-motion:reduce){ .mrover,.mfill{transition:none} .mscene-rover{animation:none;left:calc(100% - 150px)} .mearn{animation:none} .mconf{display:none} }`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  window.Missions = {MISSIONS, count, complete, strip, briefing, winBlock, cardLine, badgeSvg, animate, sceneSvg, medalBook, earnedCount, bestLevel};
})();
