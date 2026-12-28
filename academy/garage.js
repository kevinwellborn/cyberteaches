// Rover coins + Rover shop (Kevin 2026-12-18). Looks only: nothing here changes puzzles, stars or ranks.
// Coins are worked out from puzzle progress (medals and 3-star puzzles), so they can't be typed in.
// What a student bought and is wearing is the "garage": {own:[item ids], paint, wheels, top, sticker, trail}.
// It is kept in this browser (cyberteaches:garage) and, when signed in, in users/{uid}.garage (see cloud.js).
(function(){
  const MEDAL_COINS = {easy:30, medium:40, hard:50};   // each mission medal, once per level
  const STAR3_COINS = 2;                                // each puzzle solved with 3 stars

  // slot -> items. The first item of each slot is free and worn by default.
  const SHOP = {
    model:{title:'Rovers', items:[
      {id:'m-classic', name:'Classic rover', price:0},
      {id:'m-scout', name:'Dune Scout', price:400, about:'6 wheels and headlights'},
      {id:'m-explorer', name:'Science Explorer', price:700, about:'Camera mast, robot arm, 6 rocker wheels'},
      {id:'m-hover', name:'Hover Rover', price:1000, about:'Floats on 4 glowing thrusters'},
      {id:'m-titan', name:'Titan Crawler', price:1500, about:'Armored hull on heavy tracks'}]},
    paint:{title:'Paint', items:[
      {id:'p-orange', name:'Classic orange', price:0, c:'#F2A93B'},
      {id:'p-sky', name:'Sky blue', price:40, c:'#4FA8E8'},
      {id:'p-lime', name:'Lime', price:40, c:'#8BCB3C'},
      {id:'p-red', name:'Racing red', price:60, c:'#E0483B'},
      {id:'p-purple', name:'Purple', price:60, c:'#8C5BD6'},
      {id:'p-pink', name:'Hot pink', price:60, c:'#EC5FA8'},
      {id:'p-white', name:'Moon white', price:80, c:'#EEF2F3'},
      {id:'p-black', name:'Night black', price:100, c:'#3A4246'},
      {id:'p-gold', name:'Gold', price:250, c:'#E9B21B'}]},
    wheels:{title:'Wheels', items:[
      {id:'w-dark', name:'Dark', price:0, c:'#2E3A3D'},
      {id:'w-red', name:'Red', price:30, c:'#B5342A'},
      {id:'w-blue', name:'Blue', price:30, c:'#2363A8'},
      {id:'w-green', name:'Green', price:30, c:'#2E7D4F'},
      {id:'w-white', name:'White', price:50, c:'#C9D2D5'},
      {id:'w-gold', name:'Gold', price:150, c:'#B8860B'}]},
    top:{title:'Gear', items:[
      {id:'t-none', name:'Nothing', price:0},
      {id:'t-antenna', name:'Antenna', price:50},
      {id:'t-flag', name:'Flag', price:60},
      {id:'t-hat', name:'Party hat', price:70},
      {id:'t-solar', name:'Solar panel', price:80},
      {id:'t-dish', name:'Satellite dish', price:100},
      {id:'t-crown', name:'Crown', price:300}]},
    sticker:{title:'Stickers', items:[
      {id:'s-none', name:'No sticker', price:0},
      {id:'s-star', name:'Star', price:30},
      {id:'s-bolt', name:'Lightning', price:30},
      {id:'s-heart', name:'Heart', price:30},
      {id:'s-flame', name:'Flames', price:50}]},
    trail:{title:'Trails', items:[
      {id:'r-plain', name:'Plain dots', price:0, c:''},
      {id:'r-sky', name:'Sky dots', price:40, c:'#4FA8E8'},
      {id:'r-lime', name:'Lime dots', price:40, c:'#8BCB3C'},
      {id:'r-pink', name:'Pink dots', price:40, c:'#EC5FA8'},
      {id:'r-gold', name:'Gold dots', price:100, c:'#E9B21B'},
      {id:'r-rainbow', name:'Rainbow', price:200, c:'conic-gradient(#E0483B,#E9B21B,#8BCB3C,#4FA8E8,#8C5BD6,#E0483B)'}]}
  };
  const SLOTS = Object.keys(SHOP);
  const ITEM = {}; SLOTS.forEach(s=>SHOP[s].items.forEach(i=>{ i.slot=s; ITEM[i.id]=i }));
  // Upgrades for each bought rover model: Mk II (lights + racing stripe), Mk III (gold trim + beacon). Expensive on purpose (Kevin).
  const UPGRADES = {};
  SHOP.model.items.filter(m=>m.price>0).forEach(m=>{
    UPGRADES[m.id]=[2,3].map(k=>({id:m.id+'-'+k, slot:'upgrade', model:m.id, mk:k, name:m.name+' Mk '+(k===2?'II':'III'),
      price:k===2?Math.round(m.price/2):m.price, about:k===2?'Headlights and a racing stripe':'Gold trim and a flashing beacon', req:k===2?m.id:m.id+'-2'}));
    UPGRADES[m.id].forEach(u=>{ ITEM[u.id]=u });
  });
  const KEY = (window.FAM_PREFIX || 'cyberteaches:') + 'garage';   // Family Edition: one garage per child
  const blank = () => ({own:[], model:'m-classic', paint:'p-orange', wheels:'w-dark', top:'t-none', sticker:'s-none', trail:'r-plain'});
  function clean(g){
    const out=blank(); g=g||{};
    out.own=[...new Set((Array.isArray(g.own)?g.own:[]).filter(id=>ITEM[id] && ITEM[id].price>0))];
    out.own=out.own.filter(id=>!ITEM[id].req || out.own.includes(ITEM[id].req));
    SLOTS.forEach(s=>{ const id=g[s]; if(ITEM[id] && ITEM[id].slot===s && (ITEM[id].price===0 || out.own.includes(id))) out[s]=id });
    return out;
  }
  let garage = (()=>{ try{ return clean(JSON.parse(localStorage.getItem(KEY)||'null')) }catch(e){ return blank() } })();
  let cloudTimer=null;
  function save(){
    try{ localStorage.setItem(KEY, JSON.stringify(garage)) }catch(e){}
    clearTimeout(cloudTimer);
    cloudTimer=setTimeout(()=>{ const C=window.Cloud; if(C && C.enabled && C.user && C.db){ const g=JSON.parse(JSON.stringify(garage));
      C.db.collection('users').doc(C.user.uid).set({garage:g},{merge:true}).then(()=>{ C.profile={...(C.profile||{}), garage:g} }).catch(e=>console.error('Could not save the rover shop', e)) } }, 1500);
  }
  // After sign-in: keep everything bought on either side; the account's outfit wins.
  function mergeCloud(g){
    if(!g) return; const c=clean(g);
    const own=[...new Set([...garage.own, ...c.own])];
    const merged={...garage, ...Object.fromEntries(SLOTS.map(s=>[s, c[s]!==blank()[s] ? c[s] : garage[s]])), own};
    const before=JSON.stringify(garage); garage=clean(merged);
    if(JSON.stringify(garage)!==before || JSON.stringify(c)!==JSON.stringify(garage)) save();
  }
  const reset = () => { garage=blank(); try{ localStorage.removeItem(KEY) }catch(e){} };

  // ---------- coins ----------
  function earned(progress){
    progress=progress||{}; let n=0;
    if(typeof levelsOf==='function' && typeof UNITS!=='undefined') UNITS.forEach(u=>Object.keys(MEDAL_COINS).forEach(v=>{
      const lv=levelsOf(v,u.n); if(lv.length && lv.every(l=>progress[l.n]>0)) n+=MEDAL_COINS[v] }));
    if(typeof LEVELS!=='undefined') n += LEVELS.filter(l=>progress[l.n]>=3).length*STAR3_COINS;
    return n;
  }
  const spent = () => garage.own.reduce((s,id)=>s+(ITEM[id]?ITEM[id].price:0),0);
  const balance = progress => Math.max(0, earned(progress)-spent());

  // ---------- drawing ----------
  const W = () => ITEM[garage.wheels].c;
  const TOPS = {
    't-antenna':`<path d="M24 27 31.5 36" stroke="#2E3A3D" stroke-width="1.6" stroke-linecap="round"/><circle cx="32" cy="36.6" r="2.3" fill="#D9443C"/>`,
    't-flag':`<path d="M25 30V38.5" stroke="#2E3A3D" stroke-width="1.4"/><path d="M25.5 38.5h7l-1.8-2.5 1.8-2.5h-7z" transform="translate(0 -4.5)" fill="#2BB3C9" stroke="#2E3A3D" stroke-width=".6"/>`,
    't-hat':`<path d="M15.5 31 20 20.5 24.5 31z" fill="#8C5BD6" stroke="#2E3A3D" stroke-width=".8" stroke-linejoin="round"/><path d="M17 27.5h6M18.3 24.3h3.4" stroke="#E9B21B" stroke-width="1.3"/><circle cx="20" cy="20.3" r="1.6" fill="#E9B21B"/>`,
    't-solar':`<rect x="13" y="22.5" width="14" height="8" rx="1" fill="#2D5DA8" stroke="#2E3A3D" stroke-width=".8"/><path d="M17.7 22.5v8M22.3 22.5v8M13 26.5h14" stroke="#9EC3F0" stroke-width=".6"/>`,
    't-dish':`<ellipse cx="20" cy="26.5" rx="6" ry="4.2" fill="#F4F6F7" stroke="#2E3A3D" stroke-width="1"/><path d="M20 26.5l3.2-2.4" stroke="#2E3A3D" stroke-width="1"/><circle cx="23.4" cy="23.9" r="1.1" fill="#D9443C"/>`,
    't-crown':`<path d="M14 30.5V23l3 3 3-4.5 3 4.5 3-3v7.5z" fill="#E9B21B" stroke="#9A6F06" stroke-width="1" stroke-linejoin="round"/><circle cx="20" cy="27.5" r="1.2" fill="#D9443C"/>`
  };
  const STICKERS = {
    's-star':`<path d="M14.5 20.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#fff" stroke="#2E3A3D" stroke-width=".5"/>`,
    's-bolt':`<path d="M15.5 19.8 12.6 24.5h2.2l-1.3 4 3.5-5.2h-2.3z" fill="#FFE14D" stroke="#2E3A3D" stroke-width=".5" stroke-linejoin="round"/>`,
    's-heart':`<path d="M14.5 27.3c-2.8-1.9-3.3-3.4-2.7-4.6.6-1.1 2.1-1.1 2.7.1.6-1.2 2.1-1.2 2.7-.1.6 1.2.1 2.7-2.7 4.6z" fill="#E0483B" stroke="#fff" stroke-width=".6"/>`,
    's-flame':`<path d="M11.5 31c1-3 2.5-3.5 2-6 2 1.5 2 3 2.5 3.5.3-1 .8-1.5 1.5-2 .5 2 1.5 3 1.5 4.5z" fill="#F27A1A"/><path d="M13.5 31c.5-1.6 1.3-2 1.2-3.3 1 .8 1 1.6 1.3 1.9.2-.5.5-.8.9-1 .3 1 .7 1.6.7 2.4z" fill="#FFE14D"/><path d="M28.5 31c-1-3-2.5-3.5-2-6-2 1.5-2 3-2.5 3.5-.3-1-.8-1.5-1.5-2-.5 2-1.5 3-1.5 4.5z" fill="#F27A1A"/>`
  };
  const mkOf = (g=garage) => g.own.includes(g.model+'-3') ? 3 : g.own.includes(g.model+'-2') ? 2 : 1;
  const W_='var(--wheel)', R_='var(--rover)', EYE='#1C292C', GOLD='#E9B21B';
  const lens=(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1C292C" stroke="${W_}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#3C7DB8"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.22}" fill="#fff"/>`;
  // Each model: top-down, front up, in a 40 x 40 box. hull = outline used for the Mk III gold trim; lights = headlight spots.
  const MODELS = {
    'm-classic':{hull:'M16 10h8a5.5 5.5 0 0 1 5.5 5.5v11a5.5 5.5 0 0 1-5.5 5.5h-8a5.5 5.5 0 0 1-5.5-5.5v-11A5.5 5.5 0 0 1 16 10z', lights:[[14,11],[26,11]],
      draw:()=>`<rect x="6" y="9" width="7" height="23" rx="3.5" fill="${W_}"/><rect x="27" y="9" width="7" height="23" rx="3.5" fill="${W_}"/><rect x="10.5" y="10" width="19" height="22" rx="5.5" fill="${R_}" stroke="${W_}" stroke-width="1.5"/><circle cx="20" cy="16" r="4.4" fill="#fff"/><circle cx="20" cy="15" r="2.2" fill="${EYE}"/>`, nose:true},
    'm-scout':{hull:'M14 6h12l3 4v20l-3 4H14l-3-4V10z', lights:[[15,6.5],[25,6.5]],
      draw:()=>[7,16.5,26].map(y=>`<rect x="5" y="${y}" width="6.5" height="7.5" rx="2.2" fill="${W_}"/><rect x="28.5" y="${y}" width="6.5" height="7.5" rx="2.2" fill="${W_}"/><path d="M6 ${y+2.5}h4.5M6 ${y+5}h4.5M29.5 ${y+2.5}h4.5M29.5 ${y+5}h4.5" stroke="rgba(255,255,255,.25)" stroke-width=".8"/>`).join('')
        +`<path d="M14 6h12l3 4v20l-3 4H14l-3-4V10z" fill="${R_}" stroke="${W_}" stroke-width="1.4" stroke-linejoin="round"/><path d="M14.5 10h11l-1.5 6h-8z" fill="#20343A"/><path d="M16 11h3l-1 3h-2.2z" fill="rgba(255,255,255,.35)"/>${lens(20,13.2,2.4)}<path d="M12.5 22h15M12.5 25h15" stroke="${W_}" stroke-width="1" opacity=".55"/><rect x="15" y="27" width="10" height="5" rx="1" fill="${W_}" opacity=".35"/><circle cx="15" cy="7" r="1.4" fill="#FFF3B0"/><circle cx="25" cy="7" r="1.4" fill="#FFF3B0"/>`},
    'm-explorer':{hull:'M11 9h18v22H11z', lights:[[13,9],[27,9]],
      draw:()=>`<path d="M7 10.5 10 20 7 31.5M33 10.5 30 20 33 31.5" stroke="${W_}" stroke-width="1.6" fill="none"/>`+[6.5,16.5,27.5].map(y=>`<rect x="3.5" y="${y}" width="6" height="7" rx="3" fill="${W_}"/><rect x="30.5" y="${y}" width="6" height="7" rx="3" fill="${W_}"/><circle cx="6.5" cy="${y+3.5}" r="1.2" fill="rgba(255,255,255,.35)"/><circle cx="33.5" cy="${y+3.5}" r="1.2" fill="rgba(255,255,255,.35)"/>`).join('')
        +`<rect x="11" y="9" width="18" height="22" rx="2" fill="${R_}" stroke="${W_}" stroke-width="1.4"/><rect x="13" y="19" width="14" height="9" rx="1" fill="#2D5DA8" stroke="${W_}" stroke-width=".7"/><path d="M17.7 19v9M22.3 19v9M13 23.5h14" stroke="#9EC3F0" stroke-width=".5"/><path d="M16 31l-1.5 4.5h11L24 31" fill="${W_}"/><path d="M16.5 33.5h7" stroke="rgba(255,255,255,.35)" stroke-width=".8"/>`
        +`<path d="M26 11 29.5 4.5 27 2" stroke="${W_}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="26.5" cy="2" r="1.4" fill="${GOLD}"/><rect x="12.5" y="10.5" width="4" height="4" rx="1" fill="${W_}"/>${lens(15,13,3)}`},
    'm-hover':{hull:'M20 3c8 0 13 7 13 17s-5 17-13 17S7 30 7 20 12 3 20 3z', lights:[[16,5],[24,5]],
      draw:()=>[[9,9],[31,9],[9,31],[31,31]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${W_}"/><circle cx="${x}" cy="${y}" r="3.2" fill="#6FE3FF" class="gx-glow"/><circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')
        +`<path d="M20 3c8 0 13 7 13 17s-5 17-13 17S7 30 7 20 12 3 20 3z" fill="${R_}" stroke="${W_}" stroke-width="1.4"/><path d="M12 22c2 6 5 9 8 9s6-3 8-9" fill="none" stroke="${W_}" stroke-width="1" opacity=".5"/><ellipse cx="20" cy="14" rx="6" ry="7.5" fill="#9FD3F2" stroke="${W_}" stroke-width="1.2"/><path d="M17 10.5c1-1.5 2.5-2 4-2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="20" cy="15" r="2.2" fill="${EYE}"/><path d="M14 30h12" stroke="#6FE3FF" stroke-width="1.6" stroke-linecap="round" class="gx-glow"/>`},
    'm-titan':{hull:'M13 6h14l3 3v23l-3 3H13l-3-3V9z', lights:[[14.5,6.5],[25.5,6.5]],
      draw:()=>`<rect x="2.5" y="4" width="8" height="32" rx="3.5" fill="${W_}"/><rect x="29.5" y="4" width="8" height="32" rx="3.5" fill="${W_}"/>`+Array.from({length:9},(_,i)=>`<path d="M3.5 ${7+i*3.3}h6M30.5 ${7+i*3.3}h6" stroke="rgba(255,255,255,.28)" stroke-width="1.1"/>`).join('')
        +`<path d="M13 6h14l3 3v23l-3 3H13l-3-3V9z" fill="${R_}" stroke="${W_}" stroke-width="1.5" stroke-linejoin="round"/><path d="M10.5 13h19M10.5 28h19" stroke="${W_}" stroke-width="1" opacity=".5"/><circle cx="12.5" cy="10" r=".8" fill="${W_}"/><circle cx="27.5" cy="10" r=".8" fill="${W_}"/><circle cx="12.5" cy="31" r=".8" fill="${W_}"/><circle cx="27.5" cy="31" r=".8" fill="${W_}"/>`
        +`<circle cx="20" cy="20.5" r="6.5" fill="${R_}" stroke="${W_}" stroke-width="1.5"/><circle cx="20" cy="20.5" r="3.5" fill="none" stroke="${W_}" stroke-width=".8" opacity=".6"/>${lens(20,20.5,2.3)}<rect x="14" y="6" width="3" height="2.4" rx=".6" fill="#FFF3B0"/><rect x="23" y="6" width="3" height="2.4" rx=".6" fill="#FFF3B0"/>`}
  };
  // The whole rover body for a garage (model, upgrades, gear and stickers). armed = tank lessons: a cannon instead of the nose.
  function body(g=garage, armed=false){
    const M=MODELS[g.model]||MODELS['m-classic'], mk=mkOf(g);
    let out=M.draw();
    if(mk>=2) out+=`<rect x="18.8" y="${g.model==='m-classic'?21.5:g.model==='m-titan'?27.5:g.model==='m-hover'?23:29}" width="2.4" height="${g.model==='m-classic'?9:4.5}" rx="1" fill="#fff" opacity=".7"/>`
      + M.lights.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#FFE14D" opacity=".35"/><circle cx="${x}" cy="${y}" r="1.6" fill="#FFF7C2"/>`).join('');
    if(mk>=3) out+=`<path d="${M.hull}" fill="none" stroke="${GOLD}" stroke-width="1.1" stroke-linejoin="round"/><circle cx="20" cy="${g.model==='m-hover'?33:g.model==='m-classic'?29.5:33.5}" r="1.6" fill="#E0483B" class="gx-pulse"/>`;
    if(armed) out+=`<rect x="17.8" y="0.5" width="4.4" height="13" rx="1.4" fill="${W_}"/>`;
    else if(M.nose) out+=`<path d="M20 2.5 25 8.5H15z" fill="${R_}" stroke="${W_}" stroke-width="1.5" stroke-linejoin="round"/>`;
    return out + overlay(g);
  }
  const overlay = (g=garage) => (STICKERS[g.sticker]||'') + (TOPS[g.top]||'');
  const vars = (g=garage) => `--rover:${ITEM[g.paint].c};--wheel:${ITEM[g.wheels].c}` + (ITEM[g.trail].c?`;--trail:${ITEM[g.trail].c}`:'');
  // Put the rover's look on a board rover: colours on the sprite, extras inside the turning part so they turn with it.
  function dress(sprite, inner){
    if(!sprite) return;
    sprite.setAttribute('style', (sprite.getAttribute('style')||'').replace(/--(rover|wheel|trail):[^;]*;?/g,'') + ';' + vars());
    const svg=inner && inner.querySelector('svg'); if(!svg) return;
    if(!svg.dataset.armed) svg.dataset.armed = (svg.getAttribute('aria-label')||'').includes('tank') ? '1' : '0';
    svg.setAttribute('viewBox','0 0 40 40'); svg.innerHTML=body(garage, svg.dataset.armed==='1');
    svg.style.overflow='visible';
    const board=sprite.closest('.board'); if(board) board.style.setProperty('--trail', ITEM[garage.trail].c || '');
  }
  // A whole rover picture (facing up unless turned), for the shop, mission track and medal book.
  function roverSvg(g=garage, turn=0, cls=''){
    return `<svg class="${cls}" viewBox="-2 -2 44 44" style="${vars(g)};overflow:visible" aria-hidden="true"><g transform="rotate(${turn} 20 20)">${body(g)}</g></svg>`;
  }

  // ---------- shop ----------
  let tab='model', armed=null;
  function swatch(i){
    if(i.slot==='model') return roverSvg({...garage, model:i.id, own:i.id===garage.model?garage.own:[]}, 0, 'gmini');
    if(i.slot==='upgrade') return roverSvg({...garage, model:i.model, own:[i.model, i.model+'-2', ...(i.mk===3?[i.model+'-3']:[])]}, 0, 'gmini');
    if(i.slot==='paint'||i.slot==='wheels') return `<i class="gsw" style="background:${i.c}"></i>`;
    if(i.slot==='trail') return `<i class="gsw gtr" style="background:${i.c||'var(--muted)'}"></i>`;
    const g={...garage, paint:'p-orange', wheels:'w-dark', top:i.slot==='top'?i.id:'t-none', sticker:i.slot==='sticker'?i.id:'s-none'};
    return roverSvg(g, 0, 'gmini');
  }
  function render(box, progress, onChange){
    const bal=balance(progress);
    const it = tab==='model' ? [...SHOP.model.items, ...(UPGRADES[garage.model]||[])] : SHOP[tab].items;
    box.innerHTML=`<div class="gshop">
      <div class="gside"><div class="gstage">${roverSvg(garage, 90, 'gbig')}<div class="gdots"><i></i><i></i><i></i></div></div>
        <p class="gbal">🪙 <b>${bal}</b> Rover coins</p>
        <p class="gnote">Earn coins with mission medals (Easy ${MEDAL_COINS.easy}, Medium ${MEDAL_COINS.medium}, Hard ${MEDAL_COINS.hard}) and ${STAR3_COINS} for every 3-star puzzle. Shop items change how your rover looks, not how it drives.</p></div>
      <div class="gmain"><div class="gtabs" role="tablist">${SLOTS.map(s=>`<button class="gtab${s===tab?' on':''}" role="tab" aria-selected="${s===tab}" data-tab="${s}">${SHOP[s].title}</button>`).join('')}</div>
        <div class="gitems">${it.map(i=>{
          const own=i.price===0||garage.own.includes(i.id), up=i.slot==='upgrade', locked=up && !garage.own.includes(i.req);
          const on = up ? own : garage[i.slot]===i.id, need=i.price-bal;
          const label = up&&own ? '✓ Installed' : on ? '✓ Wearing' : own ? 'Use' : locked ? 'Get Mk II first' : armed===i.id ? `Buy for ${i.price}?` : `🪙 ${i.price}`;
          return `<button class="gitem${on?' on':''}${up?' gup':''}${(!own&&need>0)||locked?' poor':''}${armed===i.id?' armed':''}" data-id="${i.id}" ${!own&&need>0?`title="You need ${need} more coins"`:''}>${swatch(i)}<b>${up?'⬆ ':''}${i.name}</b>${i.about?`<small class="gabout">${i.about}</small>`:''}<small>${label}${!own&&!locked&&need>0?`<br>need ${need} more`:''}</small></button>`;
        }).join('')}</div></div></div>`;
    box.querySelectorAll('.gtab').forEach(b=>b.onclick=()=>{ tab=b.dataset.tab; armed=null; render(box,progress,onChange) });
    box.querySelectorAll('.gitem').forEach(b=>b.onclick=()=>{
      const i=ITEM[b.dataset.id], own=i.price===0||garage.own.includes(i.id);
      if(i.slot==='upgrade' && (own || !garage.own.includes(i.req))){ armed=null; }
      else if(own){ garage[i.slot]=i.id; armed=null; save(); }
      else if(balance(progress)<i.price){ armed=null; }
      else if(armed!==i.id){ armed=i.id; }
      else { garage.own.push(i.id); if(i.slot!=='upgrade') garage[i.slot]=i.id; armed=null; save(); if(window.Sfx) Sfx.play(i.price>=400?'win':'collect'); }
      render(box,progress,onChange); if(onChange) onChange();
      const again=box.querySelector(`.gitem[data-id="${i.id}"]`); if(again) again.focus();
    });
  }

  const css = `
  .gshop{display:grid;grid-template-columns:220px 1fr;gap:16px;text-align:left}
  .gside{display:flex;flex-direction:column;align-items:center;gap:8px}
  .gstage{position:relative;width:200px;height:150px;border-radius:16px;background:radial-gradient(ellipse 90% 20% at 50% 96%,var(--rock-2) 0 98%,transparent 100%),linear-gradient(180deg,var(--accent-soft),var(--panel));display:grid;place-items:center;border:2px solid var(--line)}
  .gbig{width:110px;height:110px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
  .gdots{position:absolute;left:18px;top:50%;display:flex;gap:6px}
  .gdots i{width:8px;height:8px;border-radius:50%;background:var(--trail,var(--muted));opacity:.7}
  .gbal{margin:0!important;font-size:20px;color:var(--ink)!important}
  .gnote{margin:0!important;font-size:13px}
  .gtabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
  .gtab{border:2px solid var(--line);background:var(--panel);border-radius:999px;padding:5px 12px;font-weight:700;cursor:pointer;color:var(--ink)}
  .gtab.on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
  .gitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;max-height:max(220px,calc(100vh - 430px));overflow:auto;padding:2px}
  .gitem{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border:2px solid var(--line);border-radius:12px;background:var(--panel);cursor:pointer;color:var(--ink);font:inherit}
  .gitem b{font-size:13px;line-height:1.2;text-align:center}
  .gitem small{font-size:12px;color:var(--muted);text-align:center;line-height:1.25}
  .gitem.on{border-color:var(--accent);background:var(--accent-soft)}
  .gitem.on small{color:var(--accent);font-weight:800}
  .gitem.armed{border-color:var(--coin);box-shadow:0 0 0 3px rgba(233,178,27,.35)}
  .gitem.armed small{color:var(--ink);font-weight:800}
  .gitem.poor{opacity:.6}
  .gsw{display:block;width:40px;height:40px;border-radius:50%;border:2px solid var(--line)}
  .gtr{width:14px;height:14px;margin:13px 0;box-shadow:20px 0 0 -2px var(--panel),-20px 0 0 -2px var(--panel)}
  .gmini{width:44px;height:44px}
  .gitem small.gabout{font-size:11px;color:var(--muted)}
  .gitem.gup{border-style:dashed}
  .gx-pulse{animation:gxpulse 1s ease-in-out infinite alternate}
  .gx-glow{animation:gxglow 1.2s ease-in-out infinite alternate}
  @keyframes gxpulse{from{opacity:1}to{opacity:.2}}
  @keyframes gxglow{from{opacity:1}to{opacity:.55}}
  @media (prefers-reduced-motion:reduce){ .gx-pulse,.gx-glow{animation:none} }
  .dialog.gshop-dlg{max-width:760px}
  .board .sprite.trail.step i{background:var(--trail,var(--muted))}
  .coinpill{background:var(--coin);color:#2A1E00;border-radius:6px;padding:0 5px;font-size:11px}
  @media (max-width:600px){ .gshop{grid-template-columns:1fr} .gstage{height:120px} }`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  window.Garage = {SHOP, ITEM, UPGRADES, MODELS, body, MEDAL_COINS, STAR3_COINS, earned, spent, balance, dress, roverSvg, vars, overlay, render, mergeCloud, reset,
    get state(){ return garage }};
})();
