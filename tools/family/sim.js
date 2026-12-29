// Headless copy of the Rover Coding interpreter (academy/index.html: parseMap, buildBoard's world, exec, doAct, run).
// Used by tools/family/rover-gen.js to prove every Family Edition puzzle can be solved with its reference program.
// Keep the rules in step with academy/index.html if the game changes.
'use strict';
const DX=[0,1,0,-1], DY=[-1,0,1,0];

function parseMap(level){
  const rows=level.map, H=rows.length, W=rows[0].length;
  let start, goal, gate=null; const gems=new Set(), cracks=new Set(), items={}, tanks={};
  rows.forEach((r,y)=>[...r].forEach((c,x)=>{ const k=x+','+y;
    if(c==='S') start={x,y}; if(c==='G') goal={x,y}; if(c==='*') gems.add(k); if(c==='%') cracks.add(k); if(c==='D') gate=k;
    if(c==='b') items[k]='charge'; if(c==='k') items[k]='key'; if(c==='$') items[k]='coin';
    const td='^>v<'.indexOf(c); if(td>=0) tanks[k]=td }));
  const coins=Object.values(items).filter(t=>t==='coin').length;
  return {W,H,start,goal,gems,cracks,items,gate,coins,tanks,keepTanks:!!level.keepTanks,tankCount:level.keepTanks?0:Object.keys(tanks).length,
    rock:(x,y)=> x<0||y<0||x>=W||y>=H||rows[y][x]==='#'};
}

function makeWorld(level){
  const m=parseMap(level), at=k=>k.split(',').map(Number);
  const w={m};
  w.wall=(x,y)=>{ const k=x+','+y; return m.rock(x,y) || (m.cracks.has(k)&&!w.blasted.has(k)) || (k===m.gate&&!w.hasKey) };
  w.blocked=(x,y)=> w.wall(x,y) || w.tanks.has(x+','+y);
  w.trace=(x,y,dir,stopAt)=>{ for(;;){ x+=DX[dir]; y+=DY[dir]; const k=x+','+y;
    if(stopAt && x===stopAt.x && y===stopAt.y) return {x,y,hitStop:true};
    if(w.tanks.has(k)) return {x,y,tank:k};
    if(w.wall(x,y)) return {x,y} } };
  w.fire=()=>{ w.shells--; const r=w.trace(w.x,w.y,w.dir); if(r.tank){ w.tanks.delete(r.tank); return true } return false };
  w.tankAhead=()=>!!w.trace(w.x,w.y,w.dir).tank;
  w.enemyTurn=()=>{ const me={x:w.x,y:w.y};
    for(const [k,t] of w.tanks){ const [tx,ty]=at(k), sees=!!w.trace(tx,ty,t.dir,me).hitStop; if(sees && t.alert) return k; t.alert=sees }
    return null };
  w.enter=()=>{ const k=w.x+','+w.y; if(w.items.has(k)){ const t=m.items[k]; w.items.delete(k); if(t==='charge') w.charges++; if(t==='key') w.hasKey=true; if(t==='coin') w.coins++ } };
  w.reset=()=>{ w.x=m.start.x; w.y=m.start.y; w.dir=level.dir; w.gems=new Set(m.gems); w.vars={steps:0,n:null,item:null}; w.list=[]; w.listAt=-1;
    w.blasted=new Set(); w.items=new Set(Object.keys(m.items)); w.charges=level.charges||0; w.hasKey=false; w.coins=0;
    w.tanks=new Map(Object.entries(m.tanks).map(([k,d])=>[k,{dir:d,alert:false}])); w.shells=level.shells!=null?level.shells:m.tankCount };
  w.reset();
  return w;
}

const countBlocks=list=>list.reduce((s,n)=>s+1+countBlocks(n.body||[])+countBlocks(n.elseBody||[]),0);
const countType=(list,t)=>list.reduce((s,n)=>s+(n.type===t?1:0)+countType(n.body||[],t)+countType(n.elseBody||[],t),0);
const findDef=list=>{ for(const n of list){ if(n.type==='func'||n.type==='funcn') return n } return null };
const usedTypes=(list,set=new Set())=>{ list.forEach(n=>{ set.add(n.type); usedTypes(n.body||[],set); usedTypes(n.elseBody||[],set) }); return set };

// Runs program on level. Returns {win, fail, steps, actions}.
function simulate(level, program){
  const world=makeWorld(level), m=world.m;
  const pathOpen=rel=>{ const d=(world.dir+rel+4)%4; return !world.blocked(world.x+DX[d], world.y+DY[d]) };
  const crackedAhead=()=>{ const k=(world.x+DX[world.dir])+','+(world.y+DY[world.dir]); return m.cracks.has(k) && !world.blasted.has(k) };
  const atFlag=()=>!!m.goal && world.x===m.goal.x && world.y===m.goal.y;
  const won=()=>world.gems.size===0 && (world.tanks.size===0 || m.keepTanks) && (!m.goal || atFlag());
  const evalCond=c=>{ if(c && c[0]==='!') return !evalCond(c.slice(1));
    return c==='crystal' ? world.gems.has(world.x+','+world.y) : c==='cracked' ? crackedAhead() : c==='tank' ? world.tankAhead() : pathOpen({ahead:0,left:-1,right:1}[c]) };
  const guard=ctx=>{ if(++ctx.loops>400) throw new Error('loop') };
  function* exec(list, ctx){
    for(const n of list){
      if(n.type==='repeat'){ for(let i=0;i<n.n;i++){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='until'){ while(!atFlag()){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='untilclear'){ while(world.tanks.size){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='repeatvar'){ const k=world.vars.steps; for(let i=0;i<k;i++){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='func'||n.type==='funcn'){}
      else if(n.type==='call'){ guard(ctx); const def=findDef(program); if(!def) throw new Error('nodef'); if((ctx.depth||0)>=20) throw new Error('loop'); ctx.depth=(ctx.depth||0)+1; yield* exec(def.body,ctx); ctx.depth-- }
      else if(n.type==='set'){ world.vars.steps=n.n }
      else if(n.type==='change'){ world.vars.steps=Math.max(0,Math.min(99,world.vars.steps+n.d)) }
      else if(n.type==='iftank'){ guard(ctx); if(world.tankAhead()) yield* exec(n.body,ctx) }
      else if(n.type==='ifelse'){ guard(ctx); yield* exec(evalCond(n.cond)?n.body:n.elseBody, ctx) }
      else if(n.type==='iflogic'){ guard(ctx); const a=evalCond(n.cond), b=evalCond(n.cond2), ok= n.op==='or' ? a||b : a&&b; yield* exec(ok?n.body:n.elseBody, ctx) }
      else if(n.type==='while'){ while(evalCond(n.cond)){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='calln'){ guard(ctx); const def=findDef(program); if(!def) throw new Error('nodef'); if((ctx.depth||0)>=20) throw new Error('loop');
        const v= n.n==='steps' ? world.vars.steps : n.n==='item' ? (world.vars.item||0) : +n.n;
        ctx.args=ctx.args||[]; ctx.args.push(v); world.vars.n=v; ctx.depth=(ctx.depth||0)+1; yield* exec(def.body,ctx); ctx.depth--;
        ctx.args.pop(); world.vars.n=ctx.args.length?ctx.args[ctx.args.length-1]:null }
      else if(n.type==='repeatn'){ const k=ctx.args&&ctx.args.length?ctx.args[ctx.args.length-1]:0; for(let i=0;i<k;i++){ guard(ctx); yield* exec(n.body,ctx) } }
      else if(n.type==='listadd'){ world.list.push(n.n) }
      else if(n.type==='foreach'){ const items=[...world.list], was=[world.vars.item, world.listAt];
        for(let i=0;i<items.length;i++){ guard(ctx); world.vars.item=items[i]; world.listAt=i; yield* exec(n.body,ctx) } [world.vars.item, world.listAt]=was }
      else if(n.type==='repeatitem'){ const k=world.vars.item||0; for(let i=0;i<k;i++){ guard(ctx); yield* exec(n.body,ctx) } }
      else yield n.type;
    }
  }
  function doAct(a){
    if(a==='forward'){ const nx=world.x+DX[world.dir], ny=world.y+DY[world.dir]; if(world.blocked(nx,ny)) return {fail:'bump'}; world.x=nx; world.y=ny; world.enter() }
    else if(a==='left') world.dir=(world.dir+3)%4;
    else if(a==='right') world.dir=(world.dir+1)%4;
    else if(a==='blast'){ const nx=world.x+DX[world.dir], ny=world.y+DY[world.dir]; if(!world.charges) return {fail:'no charge'}; if(!crackedAhead()) return {fail:'no crack'}; world.blasted.add(nx+','+ny); world.charges-- }
    else if(a==='fire'){ if(world.shells<=0) return {fail:'no shells'}; world.fire() }
    else if(a==='collect'){ const k=world.x+','+world.y; if(!world.gems.has(k)) return {fail:'no crystal'}; world.gems.delete(k) }
    if(won()) return {win:true};
    if(world.tanks.size && world.enemyTurn()) return {fail:'hit'};
    return {};
  }
  const gen=exec(program,{loops:0}); let steps=0;
  for(;;){
    let r; try{ r=gen.next() }catch(e){ return {fail:'loop', steps} }
    if(r.done) break;
    if(++steps>300) return {fail:'too long', steps};
    const res=doAct(r.value);
    if(res.fail) return {fail:res.fail, steps, at:[world.x,world.y]};
    if(res.win) return {win:true, steps};
  }
  return won() ? {win:true, steps} : {fail:'unfinished', steps, gems:world.gems.size, tanks:world.tanks.size, at:[world.x,world.y]};
}

module.exports = {simulate, parseMap, countBlocks, countType, usedTypes, DX, DY};
