// Rover coins + Rover shop (Kevin 2026-12-18). Looks only: nothing here changes puzzles, stars or ranks.
// Coins are worked out from puzzle progress (medals and 3-star puzzles), so they can't be typed in.
// What a student bought and is wearing is the "garage": {own:[item ids], paint, wheels, top, sticker, trail}.
// It is kept in this browser (cyberteaches:garage) and, when signed in, in users/{uid}.garage (see cloud.js).
(function(){
  const MEDAL_COINS = {easy:30, medium:40, hard:50};   // each mission medal, once per level
  const STAR3_COINS = 2;                                // each puzzle solved with 3 stars

  // slot -> items. The first item of each slot is free and worn by default.
  const SHOP = {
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
  const KEY = 'cyberteaches:garage';
  const blank = () => ({own:[], paint:'p-orange', wheels:'w-dark', top:'t-none', sticker:'s-none', trail:'r-plain'});
  function clean(g){
    const out=blank(); g=g||{};
    out.own=[...new Set((Array.isArray(g.own)?g.own:[]).filter(id=>ITEM[id] && ITEM[id].price>0))];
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
  const overlay = (g=garage) => (STICKERS[g.sticker]||'') + (TOPS[g.top]||'');
  const vars = (g=garage) => `--rover:${ITEM[g.paint].c};--wheel:${ITEM[g.wheels].c}` + (ITEM[g.trail].c?`;--trail:${ITEM[g.trail].c}`:'');
  // Put the rover's look on a board rover: colours on the sprite, extras inside the turning part so they turn with it.
  function dress(sprite, inner){
    if(!sprite) return;
    sprite.setAttribute('style', (sprite.getAttribute('style')||'').replace(/--(rover|wheel|trail):[^;]*;?/g,'') + ';' + vars());
    const svg=inner && inner.querySelector('svg'); if(!svg) return;
    svg.querySelectorAll('.gx').forEach(e=>e.remove());
    const g=document.createElementNS('http://www.w3.org/2000/svg','g'); g.setAttribute('class','gx'); g.innerHTML=overlay(); svg.appendChild(g);
    svg.style.overflow='visible';
    const board=sprite.closest('.board'); if(board) board.style.setProperty('--trail', ITEM[garage.trail].c || '');
  }
  // A whole rover picture (facing up unless turned), for the shop, mission track and medal book.
  function roverSvg(g=garage, turn=0, cls=''){
    return `<svg class="${cls}" viewBox="-2 -2 44 44" style="${vars(g)};overflow:visible" aria-hidden="true"><g transform="rotate(${turn} 20 20)"><rect x="6" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="27" y="9" width="7" height="23" rx="3.5" fill="var(--wheel)"/><rect x="10.5" y="10" width="19" height="22" rx="5.5" fill="var(--rover)" stroke="var(--wheel)" stroke-width="1.5"/><circle cx="20" cy="16" r="4.4" fill="#fff"/><circle cx="20" cy="15" r="2.2" fill="#1C292C"/><path d="M20 2.5 25 8.5H15z" fill="var(--rover)" stroke="var(--wheel)" stroke-width="1.5" stroke-linejoin="round"/>${overlay(g)}</g></svg>`;
  }

  // ---------- shop ----------
  let tab='paint', armed=null;
  function swatch(i){
    if(i.slot==='paint'||i.slot==='wheels') return `<i class="gsw" style="background:${i.c}"></i>`;
    if(i.slot==='trail') return `<i class="gsw gtr" style="background:${i.c||'var(--muted)'}"></i>`;
    const g={...garage, paint:'p-orange', wheels:'w-dark', top:i.slot==='top'?i.id:'t-none', sticker:i.slot==='sticker'?i.id:'s-none'};
    return roverSvg(g, 0, 'gmini');
  }
  function render(box, progress, onChange){
    const bal=balance(progress), it=SHOP[tab].items;
    box.innerHTML=`<div class="gshop">
      <div class="gside"><div class="gstage">${roverSvg(garage, 90, 'gbig')}<div class="gdots"><i></i><i></i><i></i></div></div>
        <p class="gbal">🪙 <b>${bal}</b> Rover coins</p>
        <p class="gnote">Earn coins with mission medals (Easy ${MEDAL_COINS.easy}, Medium ${MEDAL_COINS.medium}, Hard ${MEDAL_COINS.hard}) and ${STAR3_COINS} for every 3-star puzzle. Shop items change how your rover looks, not how it drives.</p></div>
      <div class="gmain"><div class="gtabs" role="tablist">${SLOTS.map(s=>`<button class="gtab${s===tab?' on':''}" role="tab" aria-selected="${s===tab}" data-tab="${s}">${SHOP[s].title}</button>`).join('')}</div>
        <div class="gitems">${it.map(i=>{
          const own=i.price===0||garage.own.includes(i.id), on=garage[i.slot]===i.id, need=i.price-bal;
          const label = on ? '✓ Wearing' : own ? 'Use' : armed===i.id ? `Buy for ${i.price}?` : need>0 ? `🪙 ${i.price}` : `🪙 ${i.price}`;
          return `<button class="gitem${on?' on':''}${!own&&need>0?' poor':''}${armed===i.id?' armed':''}" data-id="${i.id}" ${!own&&need>0?`title="You need ${need} more coins"`:''}>${swatch(i)}<b>${i.name}</b><small>${label}${!own&&need>0?`<br>need ${need} more`:''}</small></button>`;
        }).join('')}</div></div></div>`;
    box.querySelectorAll('.gtab').forEach(b=>b.onclick=()=>{ tab=b.dataset.tab; armed=null; render(box,progress,onChange) });
    box.querySelectorAll('.gitem').forEach(b=>b.onclick=()=>{
      const i=ITEM[b.dataset.id], own=i.price===0||garage.own.includes(i.id);
      if(own){ garage[i.slot]=i.id; armed=null; save(); }
      else if(balance(progress)<i.price){ armed=null; }
      else if(armed!==i.id){ armed=i.id; }
      else { garage.own.push(i.id); garage[i.slot]=i.id; armed=null; save(); if(window.Sfx) Sfx.play('collect'); }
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
  .dialog.gshop-dlg{max-width:760px}
  .board .sprite.trail.step i{background:var(--trail,var(--muted))}
  .coinpill{background:var(--coin);color:#2A1E00;border-radius:6px;padding:0 5px;font-size:11px}
  @media (max-width:600px){ .gshop{grid-template-columns:1fr} .gstage{height:120px} }`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  window.Garage = {SHOP, ITEM, MEDAL_COINS, STAR3_COINS, earned, spent, balance, dress, roverSvg, vars, overlay, render, mergeCloud, reset,
    get state(){ return garage }};
})();
