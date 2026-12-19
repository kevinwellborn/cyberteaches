// 3D mission goals for the mission movies. Each builder returns a THREE.Group placed around (0,0,0) with userData:
//   glow   : materials whose emissiveIntensity goes up when the mission is complete
//   light  : a PointLight switched on at the end
//   flag   : a flag mesh that rises and waves (optional)
//   launch : an object that lifts off (ending "launch")
//   plants : meshes that grow (ending "grow")
//   waveAt : where signal rings start (ending "waves")
//   spin   : objects that turn slowly
import * as THREE from 'three';

const M = (c, o={}) => new THREE.MeshStandardMaterial({color:c, roughness:.6, metalness:.2, ...o});
const glowMat = (c='#FFC86B') => M('#2A2A33', {emissive:c, emissiveIntensity:0});
function mesh(g, geo, mat, x=0, y=0, z=0){ const m=new THREE.Mesh(geo, mat); m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; g.add(m); return m }
const box = (g,w,h,d,mat,x,y,z)=>mesh(g,new THREE.BoxGeometry(w,h,d),mat,x,y,z);
const cyl = (g,r1,r2,h,mat,x,y,z,seg=20)=>mesh(g,new THREE.CylinderGeometry(r1,r2,h,seg),mat,x,y,z);
const dome = (g,r,mat,x,z)=>mesh(g,new THREE.SphereGeometry(r,32,16,0,Math.PI*2,0,Math.PI/2),mat,x,0,z);
const sphere = (g,r,mat,x,y,z)=>mesh(g,new THREE.SphereGeometry(r,20,12),mat,x,y,z);
function flagOn(g, x, z, color='#D9443C', h=7){
  cyl(g,.06,.06,h,M('#9AA3AD',{metalness:.8}),x,h/2,z,8);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.1,12,4), M(color,{side:THREE.DoubleSide})); f.position.set(x+.9,1.2,z); g.add(f); g.userData.flag=f; g.userData.flagTop=h-.7;
}
function windows(g, n, r, y, cx=0, cz=0, a0=Math.PI*.6, step=.28){
  for(let i=0;i<n;i++){ const a=a0+i*step; const m=glowMat(); const w=box(g,.2,.5,.7,m,cx+Math.cos(a)*r*-1, y, cz+Math.sin(a)*r); w.lookAt(cx,y,cz); g.userData.glow.push(m) }
}
const WHITE = ()=>M('#E8E4DC'), TEAL = ()=>M('#2E8E8A'), METAL = ()=>M('#9AA3AD',{metalness:.85,roughness:.3}), DARK = ()=>M('#3A4246',{metalness:.6});
function crystal(g, x, y, z, s=1, c='#2BB3C9'){ const m=M(c,{emissive:c,emissiveIntensity:.25,roughness:.15,metalness:.1,transparent:true,opacity:.92}); const o=mesh(g,new THREE.OctahedronGeometry(.5*s,0),m,x,y,z); o.scale.y=1.8; g.userData.glow.push(m); return o }
function miniRover(g, color, x, z, rot=0){
  const r=new THREE.Group(); const b=M(color,{metalness:.35,roughness:.45}), d=M('#2E3A3D');
  box(r,1.9,.6,1.2,b,0,.95,0); sphere(r,.22,M('#fff'),.7,1.35,0);
  [[-.65,.75],[.65,.75],[-.65,-.75],[.65,-.75]].forEach(([wx,wz])=>{ const w=cyl(r,.4,.4,.3,d,wx,.4,wz,16); w.rotation.x=Math.PI/2 });
  r.position.set(x,0,z); r.rotation.y=rot; g.add(r); return r;
}

export const DESTS = {
  lab(g){ const w=WHITE(); box(g,8,4,6,w,0,2,0); const roof=mesh(g,new THREE.ConeGeometry(5.6,2.2,4),TEAL(),0,5.1,0); roof.rotation.y=Math.PI/4; roof.scale.z=.78;
    box(g,.4,2.4,1.6,DARK(),-4.05,1.2,0); for(let i=0;i<4;i++){ const m=glowMat(); box(g,.2,.9,1,m,-4.05,2.6,-2.2+i*1.5*(i>1?1.1:1)); g.userData.glow.push(m) }
    crystal(g,-5.5,1.2,3.2,1.6); crystal(g,-6.2,.9,-3,1.2,'#8FE3EF'); crystal(g,5,1,3.6,1.4,'#B07CFF'); g.userData.waveAt=new THREE.Vector3(0,6,0) },
  greenhouse(g){ const glass=M('#BFE8FF',{transparent:true,opacity:.35,roughness:.05,metalness:.1}); const d=dome(g,5.5,glass,0,0); d.castShadow=false;
    const ribs=METAL(); for(let i=0;i<6;i++){ const t=mesh(g,new THREE.TorusGeometry(5.5,.07,6,40,Math.PI),ribs,0,0,0); t.rotation.y=i*Math.PI/6 }
    g.userData.plants=[]; for(let i=0;i<9;i++){ const a=i*2.1, r=1+((i*37)%30)/10; const p=mesh(g,new THREE.ConeGeometry(.5,1.8,8),M('#3FA85A',{roughness:.8}),Math.cos(a)*r,.9,Math.sin(a)*r); p.scale.setScalar(.35); g.userData.plants.push(p) }
    const lamp=glowMat('#FFF1C2'); box(g,3,.15,.3,lamp,0,4.6,0); g.userData.glow.push(lamp) },
  beacon(g){ const mt=METAL(); [[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]].forEach(([x,z])=>{ const l=cyl(g,.08,.08,10,mt,x*.55,5,z*.55,6); l.rotation.set(z*.06,0,-x*.06) });
    for(let y=1;y<10;y+=1.6) box(g,1.5,.06,1.5,mt,0,y,0); const top=M('#D9443C',{emissive:'#FF5040',emissiveIntensity:0}); sphere(g,.4,top,0,10.3,0); g.userData.glow.push(top);
    box(g,2,1.6,1.6,WHITE(),3,.8,1.5); g.userData.waveAt=new THREE.Vector3(0,10.3,0) },
  lander(g){ const body=M('#D9D4C8',{metalness:.5}); const b=cyl(g,2.2,2.8,2.4,body,0,3,0,8); cyl(g,1.2,2.2,1.4,body,0,4.9,0,8);
    for(let i=0;i<4;i++){ const a=i*Math.PI/2+.4; const l=cyl(g,.1,.1,3.6,METAL(),Math.cos(a)*2.8,1.4,Math.sin(a)*2.8,6); l.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5); cyl(g,.5,.6,.12,METAL(),Math.cos(a)*3.6,.06,Math.sin(a)*3.6,12) }
    const m=glowMat(); box(g,.2,.7,1.1,m,-2.6,3,0); g.userData.glow.push(m); box(g,1,.8,1,M('#C9A26B'),-4,.4,1.5); box(g,1,.8,1,M('#C9A26B'),-4.2,.4,-.4); flagOn(g,3,3.5,'#2BB3C9',6) },
  base(g){ const w=WHITE(), t=TEAL(); dome(g,4.2,w,0,0); dome(g,2.8,t,5.5,3.5); dome(g,2.4,w,-1,-6);
    box(g,.4,2.2,1.6,DARK(),-4.05,1.1,0); windows(g,6,3.6,2.2,0,-2);
    const dish=mesh(g,new THREE.SphereGeometry(1.2,20,10,0,Math.PI*2,0,Math.PI/3.2),M('#F4F6F7',{side:THREE.DoubleSide,metalness:.5,roughness:.3}),4,4.6,-3); dish.rotation.set(Math.PI*.75,0,.4); g.userData.spin=[dish];
    cyl(g,.1,.14,3.4,w,4,2.4,-3,8); cyl(g,3,3,.12,M('#5B5F63',{roughness:.9}),-8,.06,-1,32); flagOn(g,-3.5,5) },
  stuck(g){ const dune=mesh(g,new THREE.SphereGeometry(4,20,10,0,Math.PI*2,0,Math.PI/2),M('#C87A4C',{roughness:1}),0,-.6,0); dune.scale.set(1.4,.5,1.2);
    const r=miniRover(g,'#8BA1A8',-1,0,0); r.rotation.z=-.35; r.position.y=-.2; g.userData.buddy=r; const m=M('#D9443C',{emissive:'#FF3020',emissiveIntensity:0}); sphere(r,.12,m,-.8,1.4,0); g.userData.glow.push(m) },
  fort(g){ const st=M('#8A7466',{roughness:.95}); box(g,9,3.5,.8,st,0,1.75,4); box(g,9,3.5,.8,st,0,1.75,-4); box(g,.8,3.5,8.8,st,4.1,1.75,0); box(g,.8,3.5,3,st,-4.1,1.75,2.9); box(g,.8,3.5,3,st,-4.1,1.75,-2.9);
    for(let i=-4;i<=4;i+=2){ box(g,.8,.8,.8,st,i,3.9,4); box(g,.8,.8,.8,st,i,3.9,-4) } cyl(g,1.6,1.8,6,st,3.6,3,3.6,12); cyl(g,1.6,1.8,6,st,3.6,3,-3.6,12);
    const m=glowMat(); box(g,.15,.6,.6,m,2,4.5,3.6); g.userData.glow.push(m); flagOn(g,0,0,'#0F7B78',8) },
  target(g){ for(let i=0;i<3;i++){ const z=-4+i*4; cyl(g,.08,.08,2.2,METAL(),0,1.1,z,6); const t=new THREE.Group(); t.position.set(0,2.8,z); g.add(t);
      [[1.4,'#fff'],[1.05,'#C8402F'],[.7,'#fff'],[.35,'#C8402F']].forEach(([r,c],k)=>{ const d=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.12+k*.02,32),M(c,{roughness:.5})); d.rotation.z=Math.PI/2; d.castShadow=true; t.add(d) }) }
    const m=glowMat('#FFE14D'); box(g,3,.3,.3,m,-3,.15,6); g.userData.glow.push(m); flagOn(g,2,6,'#E9B21B',5) },
  tower(g){ const st=M('#8A7466'); cyl(g,1.4,1.9,10,st,0,5,0,10); cyl(g,2.4,2.4,2,WHITE(),0,11,0,12); const roof=mesh(g,new THREE.ConeGeometry(2.8,1.6,12),TEAL(),0,12.8,0);
    const m=glowMat(); cyl(g,2.42,2.42,.8,m,0,11.2,0,12); g.userData.glow.push(m); const beam=new THREE.SpotLight('#FFF1C2',0,60,.25,.5); beam.position.set(0,11.5,0); beam.target.position.set(-20,0,10); g.add(beam); g.add(beam.target); g.userData.beam=beam; g.userData.waveAt=new THREE.Vector3(0,13.5,0) },
  convoy(g){ for(let i=0;i<3;i++){ const x=-2+i*6; const tr=new THREE.Group(); tr.position.set(x,0,0); g.add(tr); const c=i===1?'#E9B21B':'#0F7B78';
      box(tr,3.4,1.8,1.9,M(c),-.6,1.5,0); box(tr,1.3,1.3,1.8,M('#D9D4C8'),1.7,1.25,0); box(tr,.1,.6,1.4,M('#1C3A4A',{metalness:.6}),2.35,1.5,0);
      [[-1.6],[0],[1.6]].forEach(([wx])=>[.95,-.95].forEach(wz=>{ const w=cyl(tr,.45,.45,.3,M('#2E3A3D'),wx,.45,wz,14); w.rotation.x=Math.PI/2 }));
      const m=glowMat('#FFF1C2'); box(tr,.06,.2,.3,m,2.37,.95,.6); box(tr,.06,.2,.3,m,2.37,.95,-.6); g.userData.glow.push(m) }
    g.userData.drive=g.children.slice() },
  shelter(g){ const s=mesh(g,new THREE.CylinderGeometry(4,4,9,24,1,false,0,Math.PI),M('#8E949A',{metalness:.5}),0,0,0); s.rotation.z=Math.PI/2; s.rotation.y=Math.PI/2;
    const door=box(g,.3,2.6,2,DARK(),-4.6,1.3,0); for(let i=0;i<3;i++){ const m=glowMat(); box(g,.2,.5,.8,m,-4.55,3,-1.5+i*1.5); g.userData.glow.push(m) } box(g,1.2,1,1.2,M('#C9A26B'),2,0.5,5) },
  cave(g){ const r=mesh(g,new THREE.DodecahedronGeometry(7,1),M('#8A4429',{roughness:1,flatShading:true}),2,1,0); r.scale.set(1,.75,1.1);
    mesh(g,new THREE.CircleGeometry(2.6,20),M('#0B0B10'),-4.2,2.3,0).rotation.y=-Math.PI/2;
    [[-4.6,1,1.4],[-4.7,.8,-1.2],[-5.2,.5,.2],[-3.8,4,1.8]].forEach(([x,y,z],i)=>crystal(g,x,y,z,1.1,i%2?'#BFF4FF':'#8FE3EF')) },
  gate(g){ const st=M('#B28E62',{roughness:.9}); box(g,2,10,2,st,0,5,5); box(g,2,10,2,st,0,5,-5); box(g,2.4,1.6,12.4,st,0,10.6,0);
    const gold=M('#E9B21B',{metalness:1,roughness:.25}); const bars=new THREE.Group(); g.add(bars); for(let z=-3.6;z<=3.6;z+=1.2) cyl(bars,.12,.12,9,gold,0,4.5,z,8); g.userData.bars=bars;
    const m=glowMat('#7FE3FF'); box(g,.3,.8,.8,m,-1.1,10.6,0); g.userData.glow.push(m); for(let i=0;i<3;i++) box(g,5,4+i*2,4,st,6+i*3,2+i,-9+i*7) },
  dish(g){ const d=mesh(g,new THREE.SphereGeometry(4,28,12,0,Math.PI*2,0,Math.PI/3.4),M('#F4F6F7',{side:THREE.DoubleSide,metalness:.5,roughness:.3}),0,6,0); d.rotation.set(Math.PI*.7,0,.3);
    cyl(g,.4,.7,6,WHITE(),0,3,0,10); cyl(g,.12,.12,3,METAL(),0,7.4,-1.6,6).rotation.x=.9; box(g,3,2,2.5,WHITE(),3.5,1,2.5); const m=glowMat('#7FE3FF'); box(g,.15,.6,1,m,2,1.3,2.5); g.userData.glow.push(m);
    g.userData.spin=[d]; g.userData.waveAt=new THREE.Vector3(0,8,0) },
  mountain(g){ const m=mesh(g,new THREE.ConeGeometry(16,18,14,4),M('#9C4E2E',{roughness:1,flatShading:true}),14,9,0); m.receiveShadow=true;
    mesh(g,new THREE.ConeGeometry(4,3.2,14),M('#F1E7DC',{roughness:.9,flatShading:true}),14,16.6,0); flagOn(g,14,0,'#D9443C',4); g.userData.flagBase=17.5 },
  crater(g){ const rim=mesh(g,new THREE.TorusGeometry(8,1.6,10,40),M('#8A4429',{roughness:1,flatShading:true}),4,-.3,0); rim.rotation.x=Math.PI/2; rim.scale.z=.6;
    const probe=new THREE.Group(); probe.position.set(4,0,0); g.add(probe); sphere(probe,.9,METAL(),0,.9,0); const m=M('#2BB3C9',{emissive:'#2BB3C9',emissiveIntensity:0}); sphere(probe,.3,m,0,1.9,0); g.userData.glow.push(m);
    for(let i=0;i<3;i++){ const l=cyl(probe,.05,.05,1.6,METAL(),Math.cos(i*2.1)*.9,.6,Math.sin(i*2.1)*.9,6); l.rotation.z=.6 } g.userData.waveAt=new THREE.Vector3(4,2,0) },
  factory(g){ const w=M('#8E949A',{metalness:.5}); box(g,10,5,7,w,2,2.5,0); for(let i=0;i<3;i++){ const r=mesh(g,new THREE.BoxGeometry(3.4,1.6,7),w,-1.4+i*3.4,5.6,0); r.rotation.z=.35 }
    cyl(g,.6,.7,6,w,5,8,2,12); cyl(g,.6,.7,6,w,5,8,-2,12); const door=box(g,.3,3.2,3.6,M('#E9B21B',{metalness:.6}),-3.1,1.6,0); g.userData.door=door;
    for(let i=0;i<4;i++){ const m=glowMat(); box(g,.2,.8,1,m,-3.1,4,-2.6+i*1.7+(i>1?.2:0)); g.userData.glow.push(m) } g.userData.smokeAt=[new THREE.Vector3(5,11,2),new THREE.Vector3(5,11,-2)];
    g.userData.buddy=miniRover(g,'#4FA8E8',0,0,Math.PI) },
  newrover(g){ cyl(g,4,4,.3,M('#5B5F63'),0,.15,0,32); const arm=box(g,.3,5,.3,METAL(),3,2.5,3); box(g,3,.3,.3,METAL(),1.6,5,3);
    const r=miniRover(g,'#EC5FA8',0,0,Math.PI); r.position.y=.3; g.userData.buddy=r; const m=glowMat('#7FE3FF'); box(g,8,.1,.3,m,0,.32,4); box(g,8,.1,.3,m,0,.32,-4); g.userData.glow.push(m); flagOn(g,-4,-4,'#E9B21B',5) },
  seclab(g){ box(g,8,4.5,6,M('#3A4246',{metalness:.6}),0,2.25,0); box(g,8.4,.4,6.4,M('#2A2E33'),0,4.7,0); box(g,.4,2.4,1.6,M('#1A1E22'),-4.05,1.2,0);
    for(let i=0;i<3;i++){ const m=M('#D9443C',{emissive:'#FF3020',emissiveIntensity:.6}); sphere(g,.18,m,-4.1,3.5,-2+i*2); g.userData.glow.push(m) }
    const d=mesh(g,new THREE.SphereGeometry(1.4,16,8,0,Math.PI*2,0,Math.PI/3),M('#C9CFD2',{side:THREE.DoubleSide}),2,6.2,1.5); d.rotation.x=Math.PI*.8; g.userData.spin=[d];
    const plans=M('#2B6CB0',{emissive:'#4FA8E8',emissiveIntensity:0}); box(g,.1,1.2,1.6,plans,-4.15,2,2.2); g.userData.glow.push(plans) },
  vault(g){ const r=M('#8A4429',{roughness:1,flatShading:true}); const rock=mesh(g,new THREE.DodecahedronGeometry(8,1),r,4,2,0); rock.scale.set(.7,.9,1.2);
    const door=new THREE.Group(); door.position.set(-1.5,4,0); g.add(door); const dm=M('#E9B21B',{metalness:1,roughness:.25}); const d=mesh(door,new THREE.CylinderGeometry(3.2,3.2,.6,32),dm,0,0,0); d.rotation.z=Math.PI/2;
    for(let i=0;i<4;i++){ const s=box(door,.7,4.4,.3,M('#9A6F06',{metalness:1}),-.35,0,0); s.rotation.x=i*Math.PI/4 } g.userData.vaultDoor=door;
    for(let i=0;i<5;i++) crystal(g,-.2,2.2+i*.9,-1.6+i*.8,1,'#8FE3EF') },
  port(g){ box(g,6,4,8,M('#8E949A',{metalness:.5}),2,2,-6); const h=mesh(g,new THREE.CylinderGeometry(4,4,8,20,1,false,0,Math.PI),M('#D9D4C8'),2,0,6); h.rotation.z=Math.PI/2; h.rotation.y=Math.PI/2;
    cyl(g,3,3,.2,M('#5B5F63'),-2,.1,0,32); const L=new THREE.Group(); L.position.set(-2,.2,0); g.add(L); rocket(L,.7); g.userData.launch=L;
    const m=glowMat(); box(g,.2,.6,1,m,-1,2.5,-6); g.userData.glow.push(m) },
  solar(g){ g.userData.panels=[]; for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const m=M('#2D5DA8',{metalness:.7,roughness:.2,emissive:'#4FA8E8',emissiveIntensity:0}); const p=box(g,2.6,.1,1.6,m,-3+c*3,1.6,-4+r*4); p.rotation.z=.45; cyl(g,.08,.08,1.6,METAL(),-3+c*3,.8,-4+r*4,6); g.userData.glow.push(m) }
    box(g,2,2.2,2,WHITE(),7,1.1,4) },
  fueltank(g){ const t=M('#E8E4DC',{metalness:.5}); [[0,-3,3.2],[0,2,2.6],[4.5,0,2]].forEach(([x,z,r])=>{ cyl(g,r,r,6,t,x,3,z,24); dome(g,r,t,x,z).position.y=6; const m=glowMat('#FFB300'); cyl(g,r+.02,r+.02,.4,m,x,2,z,24); g.userData.glow.push(m) });
    const p=cyl(g,.25,.25,8,METAL(),-2.5,1,0,8); p.rotation.x=Math.PI/2 },
  cargo(g){ const cols=['#C9A26B','#E9B21B','#0F7B78','#C9A26B']; for(let i=0;i<8;i++) box(g,1.6,1.6,1.6,M(cols[i%4],{roughness:.85}),-2+(i%4)*1.7,.8+Math.floor(i/4)*1.6,2.5);
    const L=new THREE.Group(); L.position.set(4,0,-3); g.add(L); rocket(L,.8); const m=glowMat(); box(g,1.8,.15,.15,m,-.4,3.4,2.5); g.userData.glow.push(m) },
  observatory(g){ cyl(g,4,4,4,WHITE(),0,2,0,28); const d=dome(g,4,M('#D9D4C8',{metalness:.4}),0,0); d.position.y=4; box(g,1.2,4.2,1,M('#1C2230'),-.4,6,-.5).rotation.y=.2;
    const scope=cyl(g,.45,.6,4,DARK(),-1,7,-1,12); scope.rotation.set(.6,0,.5); const m=glowMat(); for(let i=0;i<3;i++){ box(g,.2,.6,.8,m,-4.05,2.4,-1.5+i*1.5) } g.userData.glow.push(m);
    g.userData.waveAt=new THREE.Vector3(-1.8,9,-2) },
  rocket(g){ cyl(g,4,4,.4,M('#5B5F63'),0,.2,0,32); const tw=METAL(); for(let y=0;y<16;y+=2) box(g,1.4,.12,1.4,tw,3.2,y+1,0); [[2.6,-.6],[3.8,-.6],[2.6,.6],[3.8,.6]].forEach(([x,z])=>cyl(g,.07,.07,16,tw,x,8,z,6));
    const L=new THREE.Group(); L.position.set(0,.4,0); g.add(L); rocket(L,1.15); g.userData.launch=L; flagOn(g,-5,4,'#E9B21B',6) }
};
// A rocket (about 12 units tall at s = 1) for the launch endings.
function rocket(g, s){
  const w=M('#F4F6F7',{metalness:.3,roughness:.35}), r=M('#D9443C'), d=M('#1C3A4A',{metalness:.6});
  cyl(g,1.2*s,1.3*s,8*s,w,0,5*s,0,24); mesh(g,new THREE.ConeGeometry(1.2*s,3*s,24),r,0,10.5*s,0); sphere(g,.5*s,d,0,7*s,1.1*s);
  for(let i=0;i<4;i++){ const f=box(g,.15*s,2.4*s,1.4*s,r,Math.cos(i*Math.PI/2)*1.4*s,1.8*s,Math.sin(i*Math.PI/2)*1.4*s); f.rotation.y=-i*Math.PI/2 }
  cyl(g,.8*s,1*s,.8*s,M('#3A4246',{metalness:.8}),0,.6*s,0,16);
}
export function makeDest(kind){
  const g=new THREE.Group(); g.userData={glow:[]};
  (DESTS[kind]||DESTS.base)(g);
  const light=new THREE.PointLight('#FFC86B',0,34,1.6); light.position.set(-6,4,0); g.add(light); g.userData.light=light;
  return g;
}
