// Source of academy/movie3d.js (3D mission movies for all 28 Rover lessons, with a browser-made soundtrack).
// Build: cd tools/movie3d && npx esbuild movie3d-src.js --bundle --minify --format=iife --outfile=../../academy/movie3d.js
// (needs `npm i three esbuild` in that folder; three.js is bundled so nothing loads from a CDN at school).
import * as THREE from 'three';
import {makeDest} from './dests.js';
import {score, renderWav} from './score.js';

const DUR = 16;   // seconds

// ---------- small helpers ----------
function hash(x, y){ const s = Math.sin(x*127.1 + y*311.7)*43758.5453; return s - Math.floor(s) }
function noise(x, y){
  const xi=Math.floor(x), yi=Math.floor(y), xf=x-xi, yf=y-yi, u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
  const a=hash(xi,yi), b=hash(xi+1,yi), c=hash(xi,yi+1), d=hash(xi+1,yi+1);
  return a + (b-a)*u + (c-a)*v + (a-b-c+d)*u*v;
}
function fbm(x, y){ let s=0, a=1, f=1; for(let i=0;i<5;i++){ s+=a*noise(x*f,y*f); a*=.5; f*=2.03 } return s }
const smooth = (a,b,t)=>{ t=Math.min(1,Math.max(0,(t-a)/(b-a))); return t*t*(3-2*t) };
const lerp = (a,b,t)=>a+(b-a)*t;
const col = c => new THREE.Color(c);

// Height of the ground: rolling dunes, a flat road along z = 0 and a flat pad around the base at x = 32.
function groundH(x, z){
  let h = (fbm(x*.025+7, z*.025+3)-.9)*9 + (fbm(x*.12, z*.12)-.9)*1.2;
  const road = smooth(3, 10, Math.abs(z));          // 0 on the road
  const pad = smooth(10, 22, Math.hypot(x-34, z));  // 0 near the base
  const far = smooth(70, 150, Math.hypot(x, z));
  return h*road*pad + far*far*16*(fbm(x*.01, z*.01));
}

// ---------- the student's rover in 3D (from the Rover shop garage) ----------
function makeRover(G, o={}){
  const g = G && G.state ? G.state : {model:'m-classic', paint:'p-orange', wheels:'w-dark', top:'t-none', own:[]};
  const I = G ? G.ITEM : {};
  const paint = col(I[g.paint] ? I[g.paint].c : '#F2A93B'), wheelC = col(I[g.wheels] ? I[g.wheels].c : '#2E3A3D');
  const mk = g.own && g.own.includes(g.model+'-3') ? 3 : g.own && g.own.includes(g.model+'-2') ? 2 : 1;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const mBody = new THREE.MeshStandardMaterial({color:paint, roughness:.45, metalness:.35});
  const mDark = new THREE.MeshStandardMaterial({color:wheelC, roughness:.8, metalness:.2});
  const mMetal = new THREE.MeshStandardMaterial({color:'#B8C2C6', roughness:.3, metalness:.9});
  const mGlass = new THREE.MeshStandardMaterial({color:'#1C3A4A', roughness:.1, metalness:.6, emissive:'#0A2230'});
  const mGold = new THREE.MeshStandardMaterial({color:'#E9B21B', roughness:.25, metalness:1});
  const box = (w,h,d,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; body.add(o); return o };
  const wheels = [];
  const wheel = (x,z,r=.42,w=.32)=>{
    const wg = new THREE.Group(); wg.position.set(x, r, z);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,20), mDark); t.rotation.x=Math.PI/2; t.castShadow=true; wg.add(t);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r*.45,r*.45,w+.02,12), mk>=3?mGold:mMetal); hub.rotation.x=Math.PI/2; wg.add(hub);
    for(let i=0;i<6;i++){ const s=new THREE.Mesh(new THREE.BoxGeometry(r*1.9,.05,w+.04), mDark); s.rotation.z=i*Math.PI/6; wg.add(s) }
    root.add(wg); wheels.push(wg); return wg;
  };
  const model = g.model || 'm-classic';
  let lightZ = .55, lightX = 1.25, deckY = .95;
  if(model==='m-hover'){
    const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), mBody); hull.scale.set(1.45,.42,.95); hull.position.y=1.05; hull.castShadow=true; body.add(hull);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.55, 24, 12, 0, Math.PI*2, 0, Math.PI/2), mGlass); dome.position.set(.35,1.3,0); body.add(dome);
    const jet = new THREE.MeshStandardMaterial({color:'#6FE3FF', emissive:'#6FE3FF', emissiveIntensity:2});
    [[.9,.75],[.9,-.75],[-.9,.75],[-.9,-.75]].forEach(([x,z])=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(.32,.09,10,20), mDark); r.rotation.x=Math.PI/2; r.position.set(x,.72,z); body.add(r);
      const d=new THREE.Mesh(new THREE.CircleGeometry(.26,16), jet); d.rotation.x=Math.PI/2; d.position.set(x,.68,z); body.add(d) });
    const glow = new THREE.PointLight('#6FE3FF', 6, 4); glow.position.set(0,.4,0); body.add(glow);
    root.userData.hover = true; deckY = 1.4; lightX = 1.4; lightZ=.4;
  } else if(model==='m-titan'){
    box(2.4,.7,1.5,mBody,0,.95,0); box(1.2,.35,1.1,mBody,-.1,1.45,0);
    const tur = new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.35,20), mBody); tur.position.set(.1,1.75,0); tur.castShadow=true; body.add(tur);
    [-.95,.95].forEach(z=>{ const tr=box(2.7,.75,.45,mDark,0,.45,z); for(let i=0;i<11;i++) box(.08,.78,.47,mMetal,-1.25+i*.25,.45,z) });
    root.userData.tracks = true; deckY = 1.95; lightX=1.22;
  } else {
    const six = model==='m-scout' || model==='m-explorer';
    if(model==='m-explorer'){ box(2.3,.45,1.4,mBody,0,1.05,0); box(1.6,.06,1.1,new THREE.MeshStandardMaterial({color:'#2D5DA8',roughness:.2,metalness:.7}),-.2,1.31,0);
      const mast=box(.08,1.1,.08,mMetal,.85,1.8,.45); const head=box(.28,.22,.4,mBody,.9,2.4,.45); const eye=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),mGlass); eye.position.set(1.05,2.4,.45); body.add(eye);
      const arm=box(.7,.07,.07,mMetal,1.35,1.0,-.45); arm.rotation.z=-.4; deckY=1.35;
      [-1,1].forEach(s=>{ const r=box(2.2,.08,.08,mMetal,0,.85,s*.95); r.rotation.z=.08 });
    } else if(model==='m-scout'){ box(2.2,.55,1.25,mBody,0,1.0,0); box(.8,.32,1.0,mGlass,.55,1.42,0); deckY=1.3; }
    else { box(1.9,.7,1.3,mBody,0,1.05,0); const nose=new THREE.Mesh(new THREE.ConeGeometry(.45,.6,4),mBody); nose.rotation.z=-Math.PI/2; nose.rotation.x=Math.PI/4; nose.position.set(1.2,1.05,0); nose.castShadow=true; body.add(nose);
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.24,20,12), new THREE.MeshStandardMaterial({color:'#fff',roughness:.2})); eye.position.set(.6,1.45,0); body.add(eye);
      const pupil=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10), mGlass); pupil.position.set(.78,1.48,0); body.add(pupil); deckY=1.4; }
    const xs = six ? [-.85,0,.85] : [-.7,.7];
    xs.forEach(x=>{ wheel(x,.85); wheel(x,-.85) });
  }
  if(mk>=2){ [lightZ,-lightZ].forEach(z=>{ const s=new THREE.SpotLight('#FFF1C2', 30, 22, .45, .5); s.position.set(lightX,1.05,z); s.target.position.set(lightX+6,0,z*2); body.add(s); body.add(s.target);
      const l=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8), new THREE.MeshStandardMaterial({color:'#FFF7C2',emissive:'#FFE14D',emissiveIntensity:3})); l.position.set(lightX+.02,1.05,z); body.add(l) }); }
  if(mk>=3){ const b=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8), new THREE.MeshStandardMaterial({color:'#E0483B',emissive:'#E0483B',emissiveIntensity:3})); b.position.set(-.9,deckY+.12,0); body.add(b); root.userData.beacon=b;
    const trim=new THREE.Mesh(new THREE.BoxGeometry(2.0,.05,1.32), mGold); trim.position.set(0,deckY-.06,0); body.add(trim); }
  // gear from the shop
  const top=g.top;
  if(top==='t-antenna'){ box(.04,.9,.04,mMetal,-.7,deckY+.45,.35); const ball=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),new THREE.MeshStandardMaterial({color:'#D9443C'})); ball.position.set(-.7,deckY+.92,.35); body.add(ball) }
  if(top==='t-flag'){ box(.04,1,.04,mMetal,-.8,deckY+.5,-.4); box(.02,.3,.45,new THREE.MeshStandardMaterial({color:'#2BB3C9',side:THREE.DoubleSide}),-.8,deckY+.85,-.18) }
  if(top==='t-crown'){ const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.26,.25,8,1,true),new THREE.MeshStandardMaterial({color:'#E9B21B',metalness:1,roughness:.2,side:THREE.DoubleSide})); c.position.set(0,deckY+.15,0); body.add(c) }
  if(top==='t-hat'){ const c=new THREE.Mesh(new THREE.ConeGeometry(.25,.6,16),new THREE.MeshStandardMaterial({color:'#8C5BD6'})); c.position.set(0,deckY+.3,0); body.add(c) }
  if(top==='t-dish'){ const d=new THREE.Mesh(new THREE.SphereGeometry(.35,16,8,0,Math.PI*2,0,Math.PI/3),new THREE.MeshStandardMaterial({color:'#F4F6F7',side:THREE.DoubleSide,metalness:.4})); d.rotation.x=Math.PI; d.position.set(-.4,deckY+.4,0); body.add(d) }
  if(top==='t-solar'){ box(1.1,.04,.8,new THREE.MeshStandardMaterial({color:'#2D5DA8',metalness:.7,roughness:.2}),-.3,deckY+.05,0) }
  if(o.armed){ const bar=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,1.3,12), mDark); bar.rotation.z=Math.PI/2; bar.position.set(.75, deckY+.35, 0); bar.castShadow=true; body.add(bar);
    const tur=new THREE.Mesh(new THREE.CylinderGeometry(.3,.34,.3,16), mBody); tur.position.set(.1,deckY+.3,0); tur.castShadow=true; body.add(tur); root.userData.muzzle=new THREE.Vector3(1.45, deckY+.35, 0) }
  root.userData.deckY = deckY; root.userData.wheels = wheels;
  if(!o.crate) return root;
  // the supply crate on the back
  const crate = new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7), new THREE.MeshStandardMaterial({color:'#C9A26B', roughness:.9}));
  crate.position.set(-.55, deckY+.25+(top==='t-solar'?.05:0), top==='t-antenna'?-.15:0); crate.castShadow=true; body.add(crate);
  const band = new THREE.Mesh(new THREE.BoxGeometry(.72,.08,.72), new THREE.MeshStandardMaterial({color:'#7A5A34'})); band.position.copy(crate.position); band.position.y+=.1; body.add(band);
  root.userData.crate = crate; root.userData.band = band; root.userData.wheels = wheels;
  return root;
}

// ---------- what happens on the way (the rover stops at x = -14 from t = 5.5 to 7.2) ----------
const CRATE = [2,4,5,14,23,25,26];   // missions that carry a supply crate
const glowM = (c, i=2) => new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:i});
function boom(scene){   // an explosion: fireball, flash and flying chunks
  const g=new THREE.Group(); scene.add(g); g.visible=false;
  const ball=new THREE.Mesh(new THREE.SphereGeometry(1,20,12), new THREE.MeshStandardMaterial({color:'#FFB300', emissive:'#FF7A1A', emissiveIntensity:3, transparent:true})); g.add(ball);
  const light=new THREE.PointLight('#FFB060', 0, 40); g.add(light);
  const bits=[]; for(let i=0;i<14;i++){ const b=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3), new THREE.MeshStandardMaterial({color:i%3?'#5A3A2A':'#2E3A3D'})); b.castShadow=true; g.add(b); bits.push({m:b, v:new THREE.Vector3((hash(i,1)-.5)*14, 4+hash(i,2)*8, (hash(i,3)-.5)*14)}) }
  return (at, t, t0)=>{ const k=t-t0; if(k<0){ g.visible=false; return } g.visible=true; g.position.copy(at);
    const s=k<.25 ? k/.25*3.5 : 3.5+k*.8; ball.scale.setScalar(s); ball.material.opacity=Math.max(0,1-k/1.1); ball.visible=k<1.1; light.intensity=Math.max(0, 300*(1-k/.8));
    bits.forEach(b=>{ b.m.position.set(b.v.x*k, Math.max(-at.y+.15, b.v.y*k-9*k*k), b.v.z*k); b.m.rotation.set(k*6,k*4,0) }) };
}
function shot(scene){   // a glowing shell from the rover's cannon
  const s=new THREE.Mesh(new THREE.SphereGeometry(.18,12,8), glowM('#FFE14D',4)); s.visible=false; scene.add(s); const l=new THREE.PointLight('#FFD060',0,8); s.add(l);
  return (from, to, t, t0, t1)=>{ const k=(t-t0)/(t1-t0); s.visible=k>=0&&k<=1; l.intensity=s.visible?20:0; if(s.visible) s.position.lerpVectors(from,to,k) };
}
function makeAct(scene, act, rover){
  const H = x=>groundH(x,0);
  if(act==='crystal'){
    const cs=[-44,-34,-25,-12.6].map((x,i)=>{ const m=glowM(['#2BB3C9','#8FE3EF','#B07CFF','#2BB3C9'][i],.8); const c=new THREE.Mesh(new THREE.OctahedronGeometry(.45,0), m); c.scale.y=1.8; c.castShadow=true; c.position.set(x,H(x)+.9,0); scene.add(c);
      const l=new THREE.PointLight(m.color,6,5); c.add(l); return {c, x, got:null} });
    return e=>cs.forEach(o=>{ o.c.rotation.y=e.t*2; if(o.got==null && e.x>o.x-1.4) o.got=e.t;
      if(o.got!=null){ const k=Math.min(1,(e.t-o.got)/.6); o.c.position.y=H(o.x)+.9+k*2.5; o.c.scale.set(1-k,(1-k)*1.8,1-k); o.c.children[0].intensity=6+k*30; if(k>=1) o.c.visible=false } });
  }
  if(act==='tank'||act==='wall'){
    let target;
    if(act==='tank'){ target=new THREE.Group(); const m=new THREE.MeshStandardMaterial({color:'#B54A3A',roughness:.6,metalness:.3}), d=new THREE.MeshStandardMaterial({color:'#2E3A3D'});
      const add=(geo,mat,x,y,z)=>{ const o=new THREE.Mesh(geo,mat); o.position.set(x,y,z); o.castShadow=true; target.add(o); return o };
      add(new THREE.BoxGeometry(2.6,.8,1.8),m,0,.8,0); add(new THREE.BoxGeometry(2.8,.6,.45),d,0,.45,.95); add(new THREE.BoxGeometry(2.8,.6,.45),d,0,.45,-.95);
      const tur=add(new THREE.CylinderGeometry(.6,.65,.45,16),m,0,1.4,0); const gun=add(new THREE.CylinderGeometry(.1,.12,1.6,10),d,-1,1.45,0); gun.rotation.z=Math.PI/2;
      target.position.set(0,H(0),0); target.scale.setScalar(1.2) }
    else { target=new THREE.Group(); const m=new THREE.MeshStandardMaterial({color:'#A99A80',roughness:1,flatShading:true});
      for(let i=0;i<12;i++){ const b=new THREE.Mesh(new THREE.BoxGeometry(1,1.3,1.6),m); b.position.set(0,.65+Math.floor(i/4)*1.3,-2.4+(i%4)*1.6); b.castShadow=true; target.add(b) }
      const crack=new THREE.Mesh(new THREE.PlaneGeometry(.1,3.6), new THREE.MeshBasicMaterial({color:'#3A2A20'})); crack.position.set(-.52,2,0); crack.rotation.y=-Math.PI/2; target.add(crack);
      target.position.set(-3,H(-3),0) }
    scene.add(target);
    const sh=shot(scene), bm=boom(scene), hit=target.position.clone().add(new THREE.Vector3(0,1.2,0));
    const scorch=new THREE.Mesh(new THREE.CircleGeometry(2.2,20), new THREE.MeshStandardMaterial({color:'#2A1A12',transparent:true,opacity:.7})); scorch.rotation.x=-Math.PI/2; scorch.position.copy(target.position).add(new THREE.Vector3(0,.05,0)); scorch.visible=false; scene.add(scorch);
    return e=>{ const mz=e.rover.localToWorld(e.rover.userData.muzzle.clone()); sh(mz, hit, e.t, 5.9, 6.35); bm(hit, e.t, 6.35);
      target.visible = e.t<6.4; scorch.visible = e.t>=6.4;
      if(e.t>5.9 && e.t<6.0) e.smoke(mz.x,mz.y,mz.z,1,1,0);
      if(act==='tank' && target.children[3]) target.children[3].rotation.y=Math.sin(e.t*1.5)*.4 };
  }
  if(act==='fork'){
    const g=new THREE.Group(); const wood=new THREE.MeshStandardMaterial({color:'#7A5A34'}); const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,3.4,8),wood); post.position.y=1.7; post.castShadow=true; g.add(post);
    const good=new THREE.MeshStandardMaterial({color:'#E9B21B',emissive:'#7CFF8A',emissiveIntensity:0}), bad=new THREE.MeshStandardMaterial({color:'#D9D4C8'});
    const a1=new THREE.Mesh(new THREE.BoxGeometry(.1,.5,1.8),good); a1.position.set(0,3,.7); g.add(a1); const a2=new THREE.Mesh(new THREE.BoxGeometry(.1,.5,1.8),bad); a2.position.set(0,2.3,-.7); g.add(a2);
    g.position.set(-9,H(-9),4); scene.add(g);
    const blk=new THREE.Group(); scene.add(blk); const rm=new THREE.MeshStandardMaterial({color:'#8A4429',flatShading:true}); for(let i=0;i<5;i++){ const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.9+hash(i,7)*.6,0),rm); r.position.set(-6+hash(i,8)*3,H(-6)+.5,-6-i*1.2); r.castShadow=true; blk.add(r) }
    return e=>{ e.rover.rotation.y = e.t>5.5&&e.t<7.2 ? Math.sin((e.t-5.5)/1.7*Math.PI*2)*.35 : 0; good.emissiveIntensity = smooth(6.6,6.9,e.t)*2 };
  }
  if(act==='storm'){
    return e=>{ const k=smooth(3,4.5,e.t)*(1-smooth(8.5,10,e.t)); e.fog.far=lerp(190,32,k); e.fog.near=lerp(45,4,k); e.fog.color.set('#E9A57E').lerp(new THREE.Color('#B9744A'),k);
      e.motes.material.opacity=.35+k*.5; e.motes.material.size=.25+k*.5; const p=e.mp; for(let i=0;i<p.length;i+=3){ p[i]-=(2+k*40)*e.dt; if(p[i]<e.x-60) p[i]+=120 } e.motes.geometry.attributes.position.needsUpdate=true;
      if(k>.2) for(let i=0;i<3;i++) e.smoke(e.x+20, e.h+.5+hash(i,e.t)*3, (hash(e.t,i)-.5)*20, -14, .3, 0) };
  }
  if(act==='build'){
    const parts=[0,1,2].map(i=>{ const m=i===1? new THREE.Mesh(new THREE.TorusGeometry(.35,.14,8,8), glowM('#E9B21B',.4)) : new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5), new THREE.MeshStandardMaterial({color:i?'#4FA8E8':'#9AA3AD',metalness:.7,roughness:.3})); m.castShadow=true; scene.add(m); return m });
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.06,8,40), glowM('#7FE3FF',2)); ring.rotation.x=Math.PI/2; scene.add(ring);
    return e=>parts.forEach((m,i)=>{ const t0=5.6+i*.45, k=smooth(t0,t0+.5,e.t), top=e.rover.localToWorld(new THREE.Vector3(-.4+i*.35, e.rover.userData.deckY+.3, (i-1)*.3));
      m.position.set(top.x, lerp(top.y+14, top.y, k), top.z); m.rotation.set(e.t*3,e.t*2,0); m.visible=e.t>t0-.2;
      ring.position.set(e.x, e.h+.1, 0); ring.scale.setScalar(1+((e.t*1.5)%1)); ring.material.opacity=1; ring.visible=e.t>5.5&&e.t<7.4 });
  }
  return ()=>{};
}
// ---------- what happens at the goal ----------
function makeEnd(scene, end, base){
  const U=base.userData;
  if(end==='grow') return e=>(U.plants||[]).forEach((p,i)=>{ p.scale.setScalar(.35+smooth(11.4+i*.08,12.8+i*.08,e.t)*.95) });
  if(end==='waves'){ const rings=[0,1,2,3].map(()=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(1,.08,8,48), new THREE.MeshBasicMaterial({color:'#9FE7F5',transparent:true,opacity:0,fog:false})); r.rotation.x=Math.PI/2; scene.add(r); return r });
    return e=>{ const at=base.localToWorld((U.waveAt||new THREE.Vector3(0,6,0)).clone()); rings.forEach((r,i)=>{ const k=((e.t-11.3)/1.6+i/4)%1; const on=e.t>11.3; r.position.copy(at); r.scale.setScalar(1+k*14); r.material.opacity=on?(1-k)*.9:0 }) } }
  if(end==='launch'){ const L=U.launch; const flame=new THREE.Mesh(new THREE.ConeGeometry(1,4,16), new THREE.MeshStandardMaterial({color:'#FFB300',emissive:'#FF7A1A',emissiveIntensity:3,transparent:true,opacity:.9}));
    flame.rotation.x=Math.PI; L.add(flame); flame.visible=false; const fl=new THREE.PointLight('#FFB060',0,50); L.add(fl);
    return e=>{ const k=e.t-12; flame.visible=k>-.6; flame.scale.set(1,1+Math.sin(e.t*40)*.15,1); flame.position.y=-1.6; fl.intensity=k>-.6?150:0; L.position.y = .2 + (k>0 ? 2.2*k*k : 0);
      if(k>-.6){ const w=L.localToWorld(new THREE.Vector3(0,-1,0)); for(let i=0;i<4;i++) e.smoke(w.x,Math.max(e.h+.3,w.y),w.z,(hash(i,e.t)-.5)*10,.5+hash(e.t,i)*2,(hash(e.t,i*3)-.5)*10) } } }
  if(end==='tow'){ const B=U.buddy; if(!B) return ()=>{}; const z0=B.rotation.z, x0=B.position.x;
    return e=>{ const k=smooth(11.4,12.3,e.t), m=smooth(12.3,15.5,e.t); B.rotation.z=lerp(z0,0,k); B.position.y=lerp(B.position.y,0,k*.2); B.position.x=x0-m*3.5; B.rotation.y=Math.PI+(m>0&&m<1?Math.sin(e.t*8)*.05:0) } }
  return ()=>{};
}

// ---------- the movie ----------
let current = null;
function play(unit, level, opts={}){
  stop();
  const M = window.Missions && Missions.MISSIONS[unit], MV = window.MissionMovie && MissionMovie.MOVIES[unit];
  if(!M || !MV){ if(opts.onDone) opts.onDone(); return }
  const ov = document.createElement('div'); ov.className='m3-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Mission movie: '+M.name);
  ov.innerHTML = `<div class="m3-box"><div class="m3-stage"><canvas></canvas>
      <div class="m3-title"><small>🚀 Lesson ${unit} mission</small><b>${M.name}</b></div>
      <p class="m3-cap"></p>
      <div class="m3-end">${Missions.badgeSvg(unit, level||'hard', 86)}<div><small>Mission complete</small><b>${M.badge}</b><span>Starring your rover</span></div></div>
      <div class="m3-bars"></div></div>
    <div class="m3-bar"><button class="btn" data-m="replay">↺ Replay</button><button class="btn" data-m="snd" aria-pressed="true">🔊</button><span class="m3-prog"><b></b></span><button class="btn primary" data-m="close">${opts.closeLabel||'Skip'}</button></div></div>`;
  document.body.appendChild(ov);
  const stage = ov.querySelector('.m3-stage'), canvas = ov.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 1.5));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  const scene = new THREE.Scene();
  const horizon = col('#E9A57E'); scene.fog = new THREE.Fog(horizon, 45, 190);
  // sky dome with a soft gradient and a low sun
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({side:THREE.BackSide, depthWrite:false, fog:false,
    uniforms:{top:{value:col('#3A2A55')}, mid:{value:col('#D98A66')}, bot:{value:horizon}, sun:{value:new THREE.Vector3(.35,.2,.9).normalize()}},
    vertexShader:'varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sun; varying vec3 vP; void main(){ float h=vP.y; vec3 c=mix(bot,mid,smoothstep(0.02,0.25,h)); c=mix(c,top,smoothstep(0.25,0.85,h)); float s=max(dot(vP,sun),0.0); c+=vec3(1.0,0.85,0.6)*pow(s,400.0)*2.0+vec3(1.0,0.6,0.35)*pow(s,8.0)*0.35; gl_FragColor=vec4(c,1.0); }'}));
  scene.add(sky);
  // two small moons
  const moonM = new THREE.MeshBasicMaterial({color:'#D7C7B8', fog:false});
  const m1 = new THREE.Mesh(new THREE.SphereGeometry(4,16,10), moonM); m1.position.set(-120,90,-200); scene.add(m1);
  const m2 = new THREE.Mesh(new THREE.SphereGeometry(2,12,8), moonM); m2.position.set(60,70,-230); scene.add(m2);
  scene.add(new THREE.HemisphereLight('#F8D2B0', '#7A3E26', 1.6));
  const sunL = new THREE.DirectionalLight('#FFD2A1', 3.2); sunL.position.set(25,40,70); sunL.castShadow=true;
  sunL.shadow.mapSize.set(2048,2048); Object.assign(sunL.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:200}); sunL.shadow.bias=-.0004; scene.add(sunL); scene.add(sunL.target);
  // ground
  const N=200, size=520, geo=new THREE.PlaneGeometry(size,size,N,N); geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position, colors=[]; const c1=col('#B5623A'), c2=col('#D9875A'), c3=col('#8A4429'), tmp=new THREE.Color();
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i), z=pos.getZ(i), h=groundH(x,z); pos.setY(i,h);
    const n=fbm(x*.08+50,z*.08); tmp.copy(c1).lerp(c2, n*.6).lerp(c3, Math.max(0,(h-2)/18)); if(Math.abs(z)<2.2 && x<30) tmp.lerp(c3,.18); colors.push(tmp.r,tmp.g,tmp.b) }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3)); geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.95, flatShading:false})); ground.receiveShadow=true; scene.add(ground);
  // rocks
  const rockG = new THREE.DodecahedronGeometry(1,1), rockM = new THREE.MeshStandardMaterial({color:'#A45B3A', roughness:1, flatShading:true});
  const rocks = new THREE.InstancedMesh(rockG, rockM, 260); const mtx=new THREE.Matrix4(), q=new THREE.Quaternion(), sc=new THREE.Vector3(), p=new THREE.Vector3();
  for(let i=0,k=0;i<260;i++){ let x,z; do{ k++; x=(hash(k,1)-.5)*160; z=(hash(k,2)-.5)*160 }while(Math.abs(z)<4.5 || Math.hypot(x-34,z)<14);
    const s=.2+Math.pow(hash(i,3),3)*2.2; p.set(x, groundH(x,z)+s*.3, z); q.setFromEuler(new THREE.Euler(hash(i,4)*3,hash(i,5)*3,0)); sc.set(s,s*(.6+hash(i,6)*.5),s); mtx.compose(p,q,sc); rocks.setMatrixAt(i,mtx) }
  rocks.castShadow=true; rocks.receiveShadow=true; scene.add(rocks);
  // mission goal and rover
  const base = makeDest(M.dest); base.position.set(38, 0, -2); scene.add(base); const U = base.userData;
  // how big the goal is, so the closing orbit frames tall or wide places
  const gBox = new THREE.Box3().setFromObject(base), gSize = gBox.getSize(new THREE.Vector3());
  const gH = Math.min(gSize.y, 30), gW = Math.min(Math.max(gSize.x, gSize.z), 40);
  const orbitFar = Math.max(17, gH*1.5 + 6, gW*1.1 + 6), orbitLook = Math.max(2.2, gH*.38), orbitUp = Math.max(6, gH*.45 + 2);
  const rover = makeRover(window.Garage, {armed: MV.act==='tank'||MV.act==='wall', crate: CRATE.includes(unit)}); rover.scale.setScalar(1.15); scene.add(rover);
  const fx = makeAct(scene, MV.act, rover);   // what happens on the way
  const fin = makeEnd(scene, MV.end, base);   // what happens at the goal
  // dust particles kicked up behind the wheels
  const DN=420, dPos=new Float32Array(DN*3), dLife=new Float32Array(DN), dVel=[]; for(let i=0;i<DN;i++){ dLife[i]=0; dVel.push(new THREE.Vector3()) }
  const dGeo=new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos,3));
  const dTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(230,170,120,.9)'); gr.addColorStop(1,'rgba(230,170,120,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c) })();
  const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({size:1.1, map:dTex, transparent:true, depthWrite:false, opacity:.55})); scene.add(dust);
  let dNext=0;
  // floating motes in the air for depth (they blow sideways in a dust storm)
  const mGeo=new THREE.BufferGeometry(), mp=new Float32Array(600*3); for(let i=0;i<600;i++){ mp[i*3]=(hash(i,9)-.5)*120; mp[i*3+1]=hash(i,10)*14; mp[i*3+2]=(hash(i,11)-.5)*80 } mGeo.setAttribute('position', new THREE.BufferAttribute(mp,3));
  const motes = new THREE.Points(mGeo, new THREE.PointsMaterial({size:.25, map:dTex, transparent:true, depthWrite:false, opacity:.35})); scene.add(motes);
  const smoke = (px,py,pz,vx,vy,vz)=>{ const i=dNext++%DN; dLife[i]=1; dPos[i*3]=px; dPos[i*3+1]=py; dPos[i*3+2]=pz; dVel[i].set(vx,vy,vz) };

  const camera = new THREE.PerspectiveCamera(45, 16/9, .1, 600);
  const resize = ()=>{ const w=stage.clientWidth, h=stage.clientHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix() };
  resize(); window.addEventListener('resize', resize);

  // rover path: drive, stop for the action on the way, drive on, stop in front of the goal
  const roverX = t => t<2 ? -60 : t<5.5 ? lerp(-60, -14, smooth(2, 5.5, t)) : t<7.2 ? -14 : t<11 ? lerp(-14, 26, smooth(7.2, 11, t)) : 26;
  const capEl = ov.querySelector('.m3-cap'), titleEl = ov.querySelector('.m3-title'), endEl = ov.querySelector('.m3-end'), progEl = ov.querySelector('.m3-prog b');
  const lines = MV.lines; let capShown=-1, won=false;
  const t0 = performance.now(); let last = 0, raf = 0;
  const camPos = new THREE.Vector3(), look = new THREE.Vector3();
  const frame = (forced)=>{
    const t = forced!=null ? forced : Math.min(DUR, (performance.now()-t0)/1000), dt = Math.min(.05, t-last); last = t;
    // rover
    const x = roverX(t), x2 = roverX(Math.min(DUR,t+.1)), speed = (x2-x)/.1;
    const h = groundH(x, 0), hf = groundH(x+1, 0), hb = groundH(x-1, 0);
    rover.position.set(x, h + (rover.userData.hover ? .6 + Math.sin(t*3)*.08 : 0), 0);
    rover.rotation.z = Math.atan2(hf-hb, 2);
    rover.children[0].position.y = rover.userData.hover ? 0 : Math.sin(t*14)*.025*Math.min(1,speed/6);
    rover.userData.wheels.forEach(w=>{ w.rotation.z -= speed*dt/.42 });
    if(rover.userData.beacon) rover.userData.beacon.material.emissiveIntensity = (Math.sin(t*8)>0) ? 4 : .3;
    // dust behind the rover while it moves
    if(speed>1 && !rover.userData.hover) for(let k=0;k<4;k++){ const i=dNext; smoke(x-1.2, h+.3, (k%2?1:-1)*(.6+hash(i,t)*.4), -1-hash(i,2)*2, .8+hash(i,3)*1.4, (hash(i,4)-.5)*1.5) }
    const env = {t, dt, x, h, scene, rover, smoke, motes, mp, fog:scene.fog, base, camera};
    fx(env); fin(env);
    for(let i=0;i<DN;i++){ if(dLife[i]<=0){ dPos[i*3+1]=-50; continue } dLife[i]-=dt*.45; dPos[i*3]+=dVel[i].x*dt; dPos[i*3+1]+=dVel[i].y*dt; dPos[i*3+2]+=dVel[i].z*dt; dVel[i].y-=.4*dt }
    dGeo.attributes.position.needsUpdate=true;
    // the goal wakes up when the rover arrives
    const arrive = smooth(11.2, 12.4, t);
    U.glow.forEach(m=>m.emissiveIntensity = Math.max(m.userData.base0 ?? (m.userData.base0=m.emissiveIntensity), arrive*2.4)); U.light.intensity = arrive*60;
    if(U.flag){ U.flag.position.y = (U.flagBase||0) + 1.2 + arrive*((U.flagTop||6.3)-1.2);
      const fp=U.flag.geometry.attributes.position; for(let i=0;i<fp.count;i++){ const fx2=fp.getX(i)+.9; fp.setZ(i, Math.sin(fx2*3 - t*6)*.12*fx2) } fp.needsUpdate=true }
    (U.spin||[]).forEach((o,i)=>{ o.rotation.y = Math.sin(t*.5+i)*.5 });
    if(U.beam) U.beam.intensity = arrive*200;
    if(U.bars) U.bars.position.y = -arrive*8.8;
    if(U.vaultDoor) U.vaultDoor.rotation.y = -arrive*1.7;
    if(U.door) U.door.position.y = 1.6 + arrive*3.2;
    if(U.panels||U.drive) (U.drive||[]).forEach(o=>{ o.position.x += smooth(12,16,t)*dt*6 });
    if(U.smokeAt && t>11.5) U.smokeAt.forEach(v=>{ if(hash(t,v.z)>.6){ const w=base.localToWorld(v.clone()); smoke(w.x,w.y,w.z,.6,2.2,.3) } });
    if(rover.userData.crate && t>11.3){ const cr=rover.userData.crate, bd=rover.userData.band, k=smooth(11.3,12.6,t); cr.position.x = -.55 - k*1.6; cr.position.y = Math.max(.25, cr.position.y - dt*1.2*k); bd.position.copy(cr.position); bd.position.y+=.1 }
    // camera: wide sunrise shot, chase cam, low front shot, slow orbit
    if(t<3){ const k=t/3; camPos.set(lerp(-90,-72,k), lerp(22,10,k), lerp(30,18,k)); look.set(lerp(-40,-58,k), lerp(9,3,k), 0) }
    else if(t<7.5){ const k=smooth(3,7.5,t); camPos.set(x - lerp(9,6,k), h + lerp(4,2.4,k), lerp(6,3.5,k)); look.set(x+3, h+1, 0) }
    else if(t<11){ const k=smooth(7.5,11,t); camPos.set(x + lerp(6,10,k), h + .9, lerp(-4,-6,k)); look.set(x, h+1.2, 0) }
    else { const a = -2.3 + (t-11)*.2, up = U.launch ? Math.min(30, U.launch.position.y*.8) : 0, far = U.launch ? 17 + up*.4 : orbitFar;
      camPos.set(29 + Math.cos(a)*far, (U.launch ? 6 : orbitUp) + (t-11)*.5 + up*.3, -1 + Math.sin(a)*far); look.set(31, (U.launch ? 2.2 : orbitLook) + up, -1) }
    camera.position.copy(camPos); camera.lookAt(look);
    sunL.position.set(x+25, 40, 70); sunL.target.position.set(x, 0, 0);
    renderer.render(scene, camera);
    // words on screen
    titleEl.style.opacity = t<.4 ? t/.4 : t<2.6 ? 1 : Math.max(0, 1-(t-2.6)/.5);
    const ci = t<3 ? -1 : t<7.5 ? 0 : t<11 ? 1 : 2;
    if(ci!==capShown){ capShown=ci; capEl.classList.remove('on'); if(ci>=0){ const show=()=>{ capEl.textContent=lines[ci]; capEl.classList.add('on') }; if(opts.manual) show(); else setTimeout(show, 120) } }
    if(t>12.8 && !won){ won=true; endEl.classList.add('on'); ov.querySelector('[data-m="close"]').textContent=opts.doneLabel||'Continue' }
    progEl.style.width = (t/DUR*100)+'%';
    if(t<DUR && forced==null) raf = requestAnimationFrame(()=>frame());
  };
  // soundtrack (follows the site's sound on/off switch; the 🔊 button mutes just the movie)
  let ac = null, mix = null; const sndBtn = ov.querySelector('[data-m="snd"]');
  const sndPaint = on=>{ sndBtn.textContent = on ? '🔊 Music on' : '🔇 Music off'; sndBtn.setAttribute('aria-pressed', String(on)) };
  let soundOn = !(window.Sfx && Sfx.muted); sndPaint(soundOn);
  if(window.Sfx && !opts.manual) Sfx.music(false);   // the puzzle music pauses; the next puzzle starts it again
  if(!opts.manual){ try{ const C = window.AudioContext||window.webkitAudioContext; ac = new C(); mix = ac.createGain(); mix.gain.value = soundOn ? 1 : 0; mix.connect(ac.destination);
    if(ac.state==='suspended') ac.resume(); score(ac, mix, MV, ac.currentTime + .05) }catch(e){ ac = null } }
  sndBtn.onclick = ()=>{ soundOn = !soundOn; sndPaint(soundOn); if(mix) mix.gain.setTargetAtTime(soundOn?1:0, ac.currentTime, .05); };
  if(opts.manual) play.renderAt = t=>frame(t);   // for recording the sample video frame by frame
  else raf = requestAnimationFrame(()=>frame());
  const close = ()=>{ stop(); if(opts.onDone) opts.onDone() };
  ov.querySelector('[data-m="close"]').onclick = close;
  ov.querySelector('[data-m="replay"]').onclick = ()=>{ stop(); play(unit, level, opts) };
  ov.addEventListener('keydown', e=>{ if(e.key==='Escape') close() });
  current = ()=>{ cancelAnimationFrame(raf); if(ac) try{ ac.close() }catch(e){} window.removeEventListener('resize', resize); renderer.dispose(); scene.traverse(o=>{ if(o.geometry) o.geometry.dispose() }); ov.remove(); current=null };
  ov.querySelector('[data-m="close"]').focus();
}
function stop(){ if(current) current() }

const css = `
.m3-ov{position:fixed;inset:0;z-index:60;background:rgba(5,10,12,.88);display:grid;place-items:center;padding:16px}
.m3-box{width:min(1040px,100%);background:#0B1416;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.m3-stage{position:relative;aspect-ratio:16/9}
.m3-stage canvas{display:block;width:100%;height:100%}
.m3-bars::before,.m3-bars::after{content:"";position:absolute;left:0;right:0;height:6%;background:#000;pointer-events:none}
.m3-bars::before{top:0}.m3-bars::after{bottom:0}
.m3-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.7);pointer-events:none;opacity:0}
.m3-title small{font-size:clamp(12px,2vw,18px);letter-spacing:.14em;text-transform:uppercase;color:#FFD66B}
.m3-title b{font-size:clamp(28px,6.4vw,64px);font-weight:900;letter-spacing:.01em}
.m3-cap{position:absolute;left:8%;right:8%;bottom:9%;margin:0;text-align:center;color:#fff;font-size:clamp(14px,2.4vw,24px);font-weight:800;text-shadow:0 2px 8px rgba(0,0,0,.8);opacity:0;transform:translateY(8px);transition:opacity .5s,transform .5s}
.m3-cap.on{opacity:1;transform:none}
.m3-end{position:absolute;left:50%;top:12%;display:flex;gap:14px;align-items:center;background:rgba(11,20,22,.82);color:#fff;border:3px solid #E9B21B;border-radius:18px;padding:10px 18px;opacity:0;transform:translateX(-50%) scale(.4);transition:opacity .6s,transform .6s cubic-bezier(.2,1.6,.4,1)}
.m3-end.on{opacity:1;transform:translateX(-50%) scale(1)}
.m3-end small{display:block;color:#FFD66B;text-transform:uppercase;letter-spacing:.1em;font-size:12px;font-weight:800}
.m3-end b{display:block;font-size:clamp(18px,3vw,28px)}.m3-end span{font-size:13px;opacity:.8}
.m3-bar{display:flex;align-items:center;gap:12px;padding:10px 14px}
.m3-prog{flex:1;height:6px;border-radius:99px;background:#24343A;overflow:hidden}.m3-prog b{display:block;height:100%;width:0;background:var(--accent,#0F7B78)}`;
const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

// Only missions with a 3D scene so far. Others keep the 2D movie.
window.MissionMovie3D = {play, stop, soundtrack:(unit,dur=DUR)=>renderWav(window.MissionMovie.MOVIES[unit], dur), units:Array.from({length:28},(_,i)=>i+1), supported(){ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')) }catch(e){ return false } }};
