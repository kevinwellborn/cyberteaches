// Source of academy/movie3d.js (3D mission movie, sample: Lesson 5 "Supply Run").
// Build: cd tools/movie3d && npx esbuild movie3d-src.js --bundle --minify --format=iife --outfile=../../academy/movie3d.js
// (needs `npm i three esbuild` in that folder; three.js is bundled so nothing loads from a CDN at school).
import * as THREE from 'three';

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
function makeRover(G){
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
  // the supply crate on the back
  const crate = new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7), new THREE.MeshStandardMaterial({color:'#C9A26B', roughness:.9}));
  crate.position.set(-.55, deckY+.25+(top==='t-solar'?.05:0), top==='t-antenna'?-.15:0); crate.castShadow=true; body.add(crate);
  const band = new THREE.Mesh(new THREE.BoxGeometry(.72,.08,.72), new THREE.MeshStandardMaterial({color:'#7A5A34'})); band.position.copy(crate.position); band.position.y+=.1; body.add(band);
  root.userData.crate = crate; root.userData.band = band; root.userData.wheels = wheels;
  return root;
}

// ---------- the Mars base ----------
function makeBase(){
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({color:'#E8E4DC', roughness:.6, metalness:.2});
  const teal = new THREE.MeshStandardMaterial({color:'#2E8E8A', roughness:.5, metalness:.3});
  const win = new THREE.MeshStandardMaterial({color:'#223', emissive:'#FFC86B', emissiveIntensity:0});
  const dome = (r,x,z,m)=>{ const d=new THREE.Mesh(new THREE.SphereGeometry(r,32,16,0,Math.PI*2,0,Math.PI/2), m); d.position.set(x,0,z); d.castShadow=true; d.receiveShadow=true; g.add(d); return d };
  dome(4.2, 0, 0, white); dome(2.8, 5.5, 3.5, teal); dome(2.4, -1, -6, white);
  const tube = (x1,z1,x2,z2)=>{ const len=Math.hypot(x2-x1,z2-z1); const t=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,len,14), white); t.rotation.z=Math.PI/2; t.rotation.y=-Math.atan2(z2-z1,x2-x1); t.position.set((x1+x2)/2,.6,(z1+z2)/2); t.castShadow=true; g.add(t) };
  tube(3.6,1.5,4.2,2.6); tube(-.5,-3.8,-.8,-4.2);
  const door = new THREE.Mesh(new THREE.BoxGeometry(.4,2.2,1.6), new THREE.MeshStandardMaterial({color:'#3A4246',metalness:.6})); door.position.set(-4.05,1.1,0); g.add(door);
  const wins=[]; for(let i=0;i<6;i++){ const a=Math.PI*.6+i*.28; const w=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,.7), win); w.position.set(Math.cos(a)*3.6*-1, 2.2, Math.sin(a)*3.6-2.0); w.lookAt(0,2.2,0); g.add(w); wins.push(w) }
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,7,8), new THREE.MeshStandardMaterial({color:'#9AA3AD',metalness:.8})); pole.position.set(-3.5,3.5,5); g.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.1,12,4), new THREE.MeshStandardMaterial({color:'#D9443C', side:THREE.DoubleSide})); flag.position.set(-2.6,1.2,5); g.add(flag);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.2,20,10,0,Math.PI*2,0,Math.PI/3.2), new THREE.MeshStandardMaterial({color:'#F4F6F7',side:THREE.DoubleSide,metalness:.5,roughness:.3})); dish.position.set(4,4.6,-3); dish.rotation.set(Math.PI*.75,0,.4); g.add(dish);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,3.4,8), white); mast.position.set(4,2.4,-3); g.add(mast);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(3,3,.12,32), new THREE.MeshStandardMaterial({color:'#5B5F63',roughness:.9})); pad.position.set(-8,.06,-1); pad.receiveShadow=true; g.add(pad);
  const light = new THREE.PointLight('#FFC86B', 0, 30, 1.6); light.position.set(-5,3,0); g.add(light);
  g.userData = {wins, flag, light, dish};
  return g;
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
    <div class="m3-bar"><button class="btn" data-m="replay">↺ Replay</button><span class="m3-prog"><b></b></span><button class="btn primary" data-m="close">${opts.closeLabel||'Skip'}</button></div></div>`;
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
  // base and rover
  const base = makeBase(); base.position.set(38, 0, -2); scene.add(base);
  const rover = makeRover(window.Garage); rover.scale.setScalar(1.15); scene.add(rover);
  // dust particles kicked up behind the wheels
  const DN=420, dPos=new Float32Array(DN*3), dLife=new Float32Array(DN), dVel=[]; for(let i=0;i<DN;i++){ dLife[i]=0; dVel.push(new THREE.Vector3()) }
  const dGeo=new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos,3));
  const dTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(230,170,120,.9)'); gr.addColorStop(1,'rgba(230,170,120,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c) })();
  const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({size:1.1, map:dTex, transparent:true, depthWrite:false, opacity:.55})); scene.add(dust);
  let dNext=0;
  // floating motes in the air for depth
  const mGeo=new THREE.BufferGeometry(), mp=new Float32Array(600*3); for(let i=0;i<600;i++){ mp[i*3]=(hash(i,9)-.5)*120; mp[i*3+1]=hash(i,10)*14; mp[i*3+2]=(hash(i,11)-.5)*80 } mGeo.setAttribute('position', new THREE.BufferAttribute(mp,3));
  scene.add(new THREE.Points(mGeo, new THREE.PointsMaterial({size:.25, map:dTex, transparent:true, depthWrite:false, opacity:.35})));

  const camera = new THREE.PerspectiveCamera(45, 16/9, .1, 600);
  const resize = ()=>{ const w=stage.clientWidth, h=stage.clientHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix() };
  resize(); window.addEventListener('resize', resize);

  // rover path along the road, slowing to a stop in front of the base door
  const roverX = t => t<2 ? -60 : t<11 ? lerp(-60, 26, smooth(2, 11, t)*.35 + (t-2)/9*.65) : 26;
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
    if(speed>1) for(let k=0;k<4;k++){ const i=dNext++%DN; dLife[i]=1; dPos[i*3]=x-1.2; dPos[i*3+1]=h+.3; dPos[i*3+2]=(k%2?1:-1)*(.6+hash(i,t)*.4); dVel[i].set(-1-hash(i,2)*2, .8+hash(i,3)*1.4, (hash(i,4)-.5)*1.5) }
    for(let i=0;i<DN;i++){ if(dLife[i]<=0){ dPos[i*3+1]=-50; continue } dLife[i]-=dt*.45; dPos[i*3]+=dVel[i].x*dt; dPos[i*3+1]+=dVel[i].y*dt; dPos[i*3+2]+=dVel[i].z*dt; dVel[i].y-=.4*dt }
    dGeo.attributes.position.needsUpdate=true;
    // the base wakes up when the supplies arrive
    const arrive = smooth(11.2, 12.4, t);
    base.userData.wins.forEach(w=>w.material.emissiveIntensity = arrive*2.4); base.userData.light.intensity = arrive*60;
    base.userData.flag.position.y = 1.2 + arrive*5.2;
    const fp=base.userData.flag.geometry.attributes.position; for(let i=0;i<fp.count;i++){ const fx=fp.getX(i)+.9; fp.setZ(i, Math.sin(fx*3 - t*6)*.12*fx) } fp.needsUpdate=true;
    base.userData.dish.rotation.z = .4 + Math.sin(t*.6)*.3;
    if(t>11.3){ const cr=rover.userData.crate, bd=rover.userData.band, k=smooth(11.3,12.6,t); cr.position.x = -.55 - k*1.6; cr.position.y = Math.max(.25, cr.position.y - dt*1.2*k); bd.position.copy(cr.position); bd.position.y+=.1 }
    // camera: wide sunrise shot, chase cam, low front shot, slow orbit
    if(t<3){ const k=t/3; camPos.set(lerp(-90,-72,k), lerp(22,10,k), lerp(30,18,k)); look.set(lerp(-40,-58,k), lerp(9,3,k), 0) }
    else if(t<7.5){ const k=smooth(3,7.5,t); camPos.set(x - lerp(9,6,k), h + lerp(4,2.4,k), lerp(6,3.5,k)); look.set(x+3, h+1, 0) }
    else if(t<11){ const k=smooth(7.5,11,t); camPos.set(x + lerp(6,10,k), h + .9, lerp(-4,-6,k)); look.set(x, h+1.2, 0) }
    else { const a = -2.3 + (t-11)*.2; camPos.set(29 + Math.cos(a)*17, 6 + (t-11)*.5, -1 + Math.sin(a)*17); look.set(31, 2.2, -1) }
    camera.position.copy(camPos); camera.lookAt(look);
    sunL.position.set(x+25, 40, 70); sunL.target.position.set(x, 0, 0);
    renderer.render(scene, camera);
    // words on screen
    titleEl.style.opacity = t<.4 ? t/.4 : t<2.6 ? 1 : Math.max(0, 1-(t-2.6)/.5);
    const ci = t<3 ? -1 : t<7.5 ? 0 : t<11 ? 1 : 2;
    if(ci!==capShown){ capShown=ci; capEl.classList.remove('on'); if(ci>=0){ const show=()=>{ capEl.textContent=lines[ci]; capEl.classList.add('on') }; if(opts.manual) show(); else setTimeout(show, 120) } }
    if(t>12.8 && !won){ won=true; endEl.classList.add('on'); ov.querySelector('[data-m="close"]').textContent=opts.doneLabel||'Continue'; if(window.Sfx) Sfx.play('win') }
    progEl.style.width = (t/DUR*100)+'%';
    if(t<DUR && forced==null) raf = requestAnimationFrame(()=>frame());
  };
  if(opts.manual) play.renderAt = t=>frame(t);   // for recording the sample video frame by frame
  else raf = requestAnimationFrame(()=>frame());
  const close = ()=>{ stop(); if(opts.onDone) opts.onDone() };
  ov.querySelector('[data-m="close"]').onclick = close;
  ov.querySelector('[data-m="replay"]').onclick = ()=>{ stop(); play(unit, level, opts) };
  ov.addEventListener('keydown', e=>{ if(e.key==='Escape') close() });
  current = ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', resize); renderer.dispose(); scene.traverse(o=>{ if(o.geometry) o.geometry.dispose() }); ov.remove(); current=null };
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
window.MissionMovie3D = {play, stop, units:[5], supported(){ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')) }catch(e){ return false } }};
