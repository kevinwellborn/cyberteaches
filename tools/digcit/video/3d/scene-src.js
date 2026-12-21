// 3D renderer for the Digital Citizenship lesson videos: Jay (kid) and Bit (the CyberTeaches logo robot) in a classroom
// studio, with the lesson board on a big screen. Original characters and set. Driven frame by frame by render.js:
//   make.py <id> --cast E --audio <dir> --export3d <dir>   ->   node 3d/render.js <dir> <out.mp4>
// Build: cd tools/digcit/video/3d && npx esbuild scene-src.js --bundle --minify --format=iife --outfile=scene.js
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const W = 1920, H = 1080;
let POSTER = null;      // wall poster words, from timeline.json (per course)
const col = c => new THREE.Color(c);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const easeBack = u => { u = clamp(u); return 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2 };
const lerp = (a, b, t) => a + (b - a) * t;
const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: col(c), roughness: .55, metalness: 0}, o));
function rng(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }

function mesh(geo, mat, x = 0, y = 0, z = 0, parent){
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m); return m;
}
const sph = (r, ws = 40, hs = 28) => new THREE.SphereGeometry(r, ws, hs);
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 10, 24);

// ---------------------------------------------------------------- Jay
function makeJay(){
  // a middle schooler: teen proportions (head about 1/5.5 of her height), curly shoulder-length hair, hoodie, jeans, sneakers
  const skin = std('#A86B45', {roughness: .55}), skinD = std('#94593A', {roughness: .6}), hair = std('#24160F', {roughness: .8}),
        shirt = std('#F2B33D', {roughness: .75}), shirtD = std('#D99A26', {roughness: .8}), tee = std('#2E9C8F', {roughness: .7}),
        jeans = std('#3A5A8C', {roughness: .8}), shoe = std('#F4F6F8', {roughness: .5}), shoeD = std('#3B5BDB', {roughness: .5}),
        white = std('#FFFFFF', {roughness: .25}), iris = std('#5A3420', {roughness: .3}), dark = std('#120B08', {roughness: .2}),
        mouthM = std('#6B2A30', {roughness: .5}), lip = std('#8A4A40', {roughness: .5}), cheek = std('#D9786A', {roughness: .9, transparent: true, opacity: .3});
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const legs = [];
  for (const s of [-1, 1]){
    const leg = new THREE.Group(); leg.position.set(s * .085, .8, 0); body.add(leg);
    mesh(cap(.068, .6), jeans, 0, -.37, 0, leg);
    mesh(new RoundedBoxGeometry(.12, .085, .25, 4, .035), shoe, 0, -.76, .04, leg);
    mesh(new RoundedBoxGeometry(.125, .025, .255, 3, .01), shoeD, 0, -.795, .04, leg);
    legs.push(leg);
  }
  const torso = new THREE.Group(); torso.position.y = .8; body.add(torso);
  const hb = mesh(cap(.175, .3), shirt, 0, .27, 0, torso); hb.scale.set(1.08, 1, .72);
  mesh(new THREE.CylinderGeometry(.19, .19, .06, 32), shirtD, 0, .02, 0, torso).scale.z = .72;     // waistband
  mesh(new RoundedBoxGeometry(.22, .09, .04, 3, .015), shirtD, 0, .13, .12, torso);              // pocket
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.006, .006, .14, 8), white, s * .04, .44, .125, torso);
  const hood = mesh(new THREE.TorusGeometry(.11, .045, 12, 30), shirt, 0, .56, -.05, torso); hood.rotation.x = Math.PI / 2.4;
  const arms = [];
  for (const s of [-1, 1]){
    const arm = new THREE.Group(); arm.position.set(s * .205, .5, 0); torso.add(arm);
    mesh(cap(.052, .42), shirt, 0, -.25, 0, arm);
    mesh(new THREE.CylinderGeometry(.05, .05, .04, 16), shirtD, 0, -.48, 0, arm);
    const hand = mesh(sph(.045), skin, 0, -.53, 0, arm); hand.scale.set(.85, 1.1, .7);
    arm.rotation.z = s * .1; arms.push(arm);
  }
  const head = new THREE.Group(); head.position.y = 1.36; body.add(head);
  mesh(new THREE.CylinderGeometry(.042, .048, .12, 16), skin, 0, .02, 0, head);
  const skull = mesh(sph(.135, 48, 36), skin, 0, .2, 0, head); skull.scale.set(.92, 1.08, 1);
  skull.scale.set(.9, 1.1, .98);
  for (const s of [-1, 1]){ const e = mesh(sph(.028), skin, s * .125, .19, 0, head); e.scale.set(.5, 1, .8) }
  // curly hair: a cap plus curls around the back and sides down to the shoulders
  const hc = mesh(new THREE.SphereGeometry(.145, 40, 28, 0, Math.PI * 2, 0, Math.PI * .5), hair, 0, .225, -.008, head); hc.rotation.x = -.32;
  const r = rng(21);
  for (let i = 0; i < 70; i++){
    const a = Math.PI * (.12 + r() * 1.76) + Math.PI / 2, y = .02 + r() * .3, rad = .135 + (y < .17 ? .02 : 0) + r() * .02;
    const z = Math.sin(a) * rad * .95, x = Math.cos(a) * rad;
    if (z > .03 && y < .26) continue;                    // keep the face clear
    mesh(sph(.036 + r() * .02, 14, 10), hair, x, y + .05, z - .02, head);
  }
  for (let i = 0; i < 9; i++){ const a = -.9 + i * .22; mesh(sph(.038, 14, 10), hair, Math.sin(a) * .1, .33 + Math.cos(a * 1.4) * .02, .08 - Math.abs(a) * .03, head) }   // fringe
  const face = new THREE.Group(); face.position.set(0, .2, .118); head.add(face);
  const eyes = [];
  for (const s of [-1, 1]){
    const e = new THREE.Group(); e.position.set(s * .047, .012, 0); face.add(e);
    const w = mesh(sph(.026, 24, 16), white, 0, 0, 0, e); w.scale.set(1.3, .95, .45);
    const ir = mesh(sph(.017, 20, 14), iris, 0, -.002, .009, e); ir.scale.set(1, 1, .5);
    mesh(sph(.009, 12, 10), dark, 0, -.002, .015, e).scale.z = .5;
    mesh(sph(.004, 8, 6), std('#FFFFFF', {emissive: col('#FFFFFF'), emissiveIntensity: .7}), .006, .006, .019, e);
    const lid = mesh(new THREE.TorusGeometry(.032, .0035, 6, 20, Math.PI * .7), dark, 0, -.006, .004, e); lid.rotation.z = Math.PI * .15; lid.scale.set(1, .8, 1);   // lashes line
    eyes.push(e);
  }
  const brows = [];
  for (const s of [-1, 1]){ const b = mesh(cap(.0045, .036), hair, s * .05, .066, .002, face); b.rotation.z = Math.PI / 2; b.userData.y = .066; brows.push(b) }
  const nose = mesh(sph(.017, 16, 12), skinD, 0, -.03, .02, face); nose.scale.set(.9, 1.1, .9);
  for (const s of [-1, 1]){ const c = mesh(sph(.025), cheek, s * .075, -.035, -.012, face); c.scale.set(1, .6, .3); c.castShadow = false }
  const smile = mesh(new THREE.TorusGeometry(.032, .006, 8, 24, Math.PI), lip, 0, -.062, .006, face); smile.rotation.z = Math.PI;
  const mouth = mesh(sph(.026, 20, 14), mouthM, 0, -.083, .004, face); mouth.scale.set(1, .5, .35);
  const tongue = mesh(sph(.015), std('#D7656F'), 0, -.09, .012, face); tongue.scale.set(1, .5, .4);
  return {root, body, head, arms, legs, eyes, brows, smile, mouth, tongue, kind: 'kid', headY: 1.58};
}

// ---------------------------------------------------------------- the kid robot (a small student robot who talks with Bit)
function makeKidBot(){
  const shell = std('#F2B33D', {roughness: .35, metalness: .1}), shellD = std('#D99A26', {roughness: .4, metalness: .1}),
        white = std('#F7F9FC', {roughness: .3}), grey = std('#5B6B7A', {roughness: .4, metalness: .5}),
        screen = std('#13213A', {roughness: .15, metalness: .3}), eyeG = std('#4FD2FF', {emissive: col('#2FB8F0'), emissiveIntensity: .9, roughness: .2}),
        cheekG = std('#FF8FA3', {emissive: col('#FF8FA3'), emissiveIntensity: .8, transparent: true, opacity: .8}),
        red = std('#E8505B', {emissive: col('#E8505B'), emissiveIntensity: .6, roughness: .3}), bag = std('#3B5BDB', {roughness: .6});
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const legs = [];
  for (const s of [-1, 1]){
    const leg = new THREE.Group(); leg.position.set(s * .11, .3, 0); body.add(leg);
    mesh(new THREE.CylinderGeometry(.04, .04, .2, 16), grey, 0, -.12, 0, leg);
    mesh(new RoundedBoxGeometry(.15, .1, .22, 4, .045), white, 0, -.25, .03, leg);
    mesh(new RoundedBoxGeometry(.155, .03, .225, 3, .012), bag, 0, -.29, .03, leg);
    legs.push(leg);
  }
  const torso = new THREE.Group(); torso.position.y = .3; body.add(torso);
  mesh(new RoundedBoxGeometry(.42, .4, .32, 6, .14), shell, 0, .2, 0, torso);
  mesh(new RoundedBoxGeometry(.22, .14, .04, 4, .04), white, 0, .2, .16, torso);           // chest panel
  for (let i = 0; i < 3; i++) mesh(sph(.018, 12, 10), [red, eyeG, std('#7ED957', {emissive: col('#7ED957'), emissiveIntensity: .6})][i], -.06 + i * .06, .2, .18, torso);
  mesh(new RoundedBoxGeometry(.32, .34, .12, 4, .05), bag, 0, .22, -.2, torso);              // backpack
  mesh(new RoundedBoxGeometry(.2, .1, .04, 3, .02), std('#2C47B8', {roughness: .6}), 0, .14, -.27, torso);
  const arms = [];
  for (const s of [-1, 1]){
    const arm = new THREE.Group(); arm.position.set(s * .23, .32, 0); torso.add(arm);
    mesh(new THREE.CylinderGeometry(.03, .03, .2, 12), grey, 0, -.1, 0, arm);
    mesh(sph(.055), shellD, 0, -.22, 0, arm);
    arm.rotation.z = s * .15; arms.push(arm);
  }
  const head = new THREE.Group(); head.position.y = .72; body.add(head);
  mesh(new THREE.CylinderGeometry(.04, .05, .06, 16), grey, 0, .0, 0, head);
  mesh(new RoundedBoxGeometry(.56, .44, .42, 7, .16), shell, 0, .24, 0, head);
  mesh(new RoundedBoxGeometry(.46, .32, .05, 5, .1), screen, 0, .24, .195, head);
  for (const s of [-1, 1]){ const ear = mesh(new THREE.CylinderGeometry(.06, .06, .06, 24), white, s * .29, .24, 0, head); ear.rotation.z = Math.PI / 2 }
  const ant = mesh(new THREE.CylinderGeometry(.012, .012, .16, 8), grey, 0, .53, 0, head);
  const bulb = mesh(sph(.04), red, 0, .62, 0, head);
  const face = new THREE.Group(); face.position.set(0, .25, .225); head.add(face);
  const eyes = [];
  for (const s of [-1, 1]){ const e = mesh(sph(.05, 24, 16), eyeG, s * .1, .03, 0, face); e.scale.set(.85, 1.1, .3); e.castShadow = false; eyes.push(e) }
  for (const s of [-1, 1]){ const c = mesh(sph(.03), cheekG, s * .17, -.05, 0, face); c.scale.set(1.2, .6, .2); c.castShadow = false }
  const smile = mesh(new THREE.TorusGeometry(.05, .011, 8, 30, Math.PI), eyeG, 0, -.05, 0, face); smile.rotation.z = Math.PI;
  const mouth = mesh(new RoundedBoxGeometry(.1, .05, .02, 3, .02), eyeG, 0, -.07, 0, face);
  return {root, body, head, arms, legs, eyes, brows: [], smile, mouth, kind: 'kid', bot: true, bulb, headY: .96};
}

// ---------------------------------------------------------------- Bit (logo robot)
function shieldShape(half){
  // a shield outline 0.9 wide, 1.0 tall, origin at bottom tip; half = -1 left, 1 right, 0 whole
  const s = new THREE.Shape(), w = .45, h = 1.0;
  const pts = [];
  for (let i = 0; i <= 24; i++){ const u = i / 24; pts.push([w * Math.sin(u * Math.PI / 2) ** .8, h * (1 - Math.cos(u * Math.PI / 2)) * .62]) }
  const right = [[0, 0], ...pts.slice(1), [w, h * .92], [w * .55, h], [0, h * .97]];
  if (half >= 0){ s.moveTo(0, 0); for (const [x, y] of right) s.lineTo(x, y); s.lineTo(0, 0) }
  else { s.moveTo(0, 0); for (const [x, y] of right) s.lineTo(-x, y); s.lineTo(0, 0) }
  return s;
}
function makeBit(){
  const navy = std('#22406A', {roughness: .35, metalness: .25}), navyD = std('#16304F', {roughness: .3, metalness: .3}),
        teal = std('#2BB59A', {roughness: .3, metalness: .2}), blue = std('#2A8FC0', {roughness: .3, metalness: .2}),
        glow = std('#3CF0C0', {emissive: col('#3CF0C0'), emissiveIntensity: 1.6, roughness: .2}),
        screen = std('#0A1626', {roughness: .15, metalness: .4}), green = std('#3CC59A', {roughness: .4}),
        white = std('#F4F8FB', {roughness: .4}), gold = std('#7ED957', {roughness: .5});
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const ext = {depth: .22, bevelEnabled: true, bevelThickness: .04, bevelSize: .035, bevelSegments: 4, curveSegments: 16};
  const torso = new THREE.Group(); torso.position.y = .25; body.add(torso);
  const L = mesh(new THREE.ExtrudeGeometry(shieldShape(-1), ext), navy, 0, 0, -.11, torso);
  // right half: teal to blue with vertex colors
  const rg = new THREE.ExtrudeGeometry(shieldShape(1), ext); const cols = [], p = rg.attributes.position;
  const ca = col('#30C79F'), cb = col('#2B7FD0');
  for (let i = 0; i < p.count; i++){ const c = ca.clone().lerp(cb, clamp(1 - p.getY(i))); cols.push(c.r, c.g, c.b) }
  rg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  mesh(rg, std('#FFFFFF', {vertexColors: true, roughness: .3, metalness: .15}), 0, 0, -.11, torso);
  // circuits on the navy half
  const cz = .16;
  for (const [x, y0, y1] of [[-.12, .25, .7], [-.22, .3, .62], [-.32, .45, .78]]){
    mesh(new THREE.BoxGeometry(.018, y1 - y0, .01), glow, x, (y0 + y1) / 2, cz, torso);
    mesh(new THREE.TorusGeometry(.025, .009, 8, 20), glow, x, y1 + .03, cz, torso);
  }
  // open book on the teal half
  for (const s of [-1, 1]){ const pg = mesh(new THREE.BoxGeometry(.13, .17, .012), white, .2 + s * .068, .55, cz, torso); pg.rotation.y = -s * .35 }
  mesh(new THREE.BoxGeometry(.012, .17, .02), std('#9FB4C8'), .2, .55, cz + .01, torso);
  // arms
  const arms = [];
  for (const s of [-1, 1]){
    const arm = new THREE.Group(); arm.position.set(s * .42, .75, 0); torso.add(arm);
    mesh(cap(.05, .26), navyD, 0, -.17, 0, arm); mesh(sph(.075), green, 0, -.36, 0, arm);
    arm.rotation.z = s * .25; arms.push(arm);
  }
  // head
  const head = new THREE.Group(); head.position.y = 1.12; body.add(head);
  mesh(new THREE.CylinderGeometry(.07, .09, .12, 20), navyD, 0, .02, 0, head);
  mesh(new RoundedBoxGeometry(.66, .5, .48, 6, .13), navy, 0, .33, 0, head);
  const scr = mesh(new RoundedBoxGeometry(.52, .36, .05, 5, .08), screen, 0, .33, .225, head);
  for (const s of [-1, 1]){ const ear = mesh(new THREE.CylinderGeometry(.075, .075, .07, 24), green, s * .35, .33, 0, head); ear.rotation.z = Math.PI / 2 }
  const face = new THREE.Group(); face.position.set(0, .34, .255); head.add(face);
  const eyes = [];
  for (const s of [-1, 1]){ const e = mesh(new RoundedBoxGeometry(.08, .12, .02, 3, .035), glow, s * .1, .04, 0, face); e.castShadow = false; eyes.push(e) }
  const smile = mesh(new THREE.TorusGeometry(.07, .014, 8, 30, Math.PI), glow, 0, -.05, 0, face); smile.rotation.z = Math.PI;
  const mouth = mesh(new RoundedBoxGeometry(.14, .06, .02, 3, .025), glow, 0, -.08, 0, face);
  const brows = [];
  // graduation cap
  const capG = new THREE.Group(); capG.position.set(0, .6, -.02); head.add(capG);
  mesh(new THREE.CylinderGeometry(.24, .26, .12, 32), navyD, 0, .02, 0, capG);
  const board = mesh(new THREE.BoxGeometry(.72, .035, .72), navyD, 0, .1, 0, capG); board.rotation.y = Math.PI / 4;
  mesh(new THREE.CylinderGeometry(.03, .03, .03, 16), gold, 0, .13, 0, capG);
  const tassel = new THREE.Group(); tassel.position.set(0, .13, 0); capG.add(tassel);
  const cord = mesh(new THREE.BoxGeometry(.33, .012, .012), gold, .165, 0, 0, tassel);
  const hang = new THREE.Group(); hang.position.set(.33, 0, 0); tassel.add(hang);
  mesh(new THREE.CylinderGeometry(.012, .012, .2, 8), gold, 0, -.1, 0, hang);
  mesh(new THREE.ConeGeometry(.04, .1, 12), gold, 0, -.22, 0, hang);
  // hover glow
  const ring = mesh(new THREE.TorusGeometry(.14, .03, 12, 40), glow, 0, .12, 0, body); ring.rotation.x = Math.PI / 2; ring.castShadow = false;
  const light = new THREE.PointLight('#3CF0C0', 1.2, 2.5, 2); light.position.set(0, .05, .1); body.add(light);
  return {root, body, head, arms, eyes, brows, smile, mouth, hang, kind: 'bit', headY: 1.65};
}

// ---------------------------------------------------------------- set
function textTexture(lines, w, h, draw){
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function makeSet(scene, unitColor){
  const wallTex = textTexture(0, 512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#F7FAFF'); gr.addColorStop(1, '#E4EEFB'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const wall = mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({map: wallTex, roughness: .95}), 0, 6, -4.6, scene); wall.castShadow = false;
  // wainscot stripe in the unit colour + lower wall
  mesh(new THREE.BoxGeometry(30, .9, .06), std('#C9D6EA', {roughness: .9}), 0, .45, -4.56, scene).castShadow = false;
  mesh(new THREE.BoxGeometry(30, .08, .1), std(unitColor, {roughness: .5}), 0, .92, -4.54, scene).castShadow = false;
  // floor: light wood planks
  const floorTex = textTexture(0, 1024, 1024, (g, w, h) => {
    const r = rng(3);
    for (let i = 0; i < 16; i++){ const y = i * h / 16; for (let x = -((i % 2) * 180); x < w; x += 360){ const v = 222 + Math.floor(r() * 14);
      g.fillStyle = `rgb(${v},${v - 28},${v - 62})`; g.fillRect(x, y, 356, h / 16 - 3) } }
    g.fillStyle = 'rgba(120,80,40,.12)'; for (let i = 0; i < 16; i++) g.fillRect(0, i * h / 16 - 3, w, 3);
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(4, 3);
  const floor = mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({map: floorTex, roughness: .55}), 0, 0, 3, scene);
  floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
  // rug
  const rug = mesh(new THREE.CylinderGeometry(3.6, 3.6, .02, 64), std('#BFD0F2', {roughness: 1}), 0, .01, -.9, scene); rug.scale.z = .45; rug.castShadow = false;
  const rug2 = mesh(new THREE.CylinderGeometry(3.1, 3.1, .025, 64), std('#E3EAF8', {roughness: 1}), 0, .012, -.9, scene); rug2.scale.z = .45; rug2.castShadow = false;
  // logo sign above the screen
  const logo = textTexture(0, 1024, 160, (g, w, h) => { g.fillStyle = '#1D2A4A'; g.font = '800 104px "Bricolage Grotesque", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CyberTeaches', w / 2, h / 2 + 6) });
  const sign = mesh(new THREE.PlaneGeometry(2.6, .41), new THREE.MeshStandardMaterial({map: logo, transparent: true, roughness: .6}), 0, 4.42, -4.55, scene); sign.castShadow = false;
  // bookshelf (right)
  const shelf = new THREE.Group(); shelf.position.set(5.6, 0, -4.1); scene.add(shelf);
  const woodM = std('#B7835A', {roughness: .7});
  mesh(new THREE.BoxGeometry(1.6, 2.4, .5), std('#9C6B47', {roughness: .7}), 0, 1.2, -.05, shelf);
  for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(1.5, .05, .45), woodM, 0, .3 + i * .58, .03, shelf);
  const bc = ['#E25D5D', '#3B5BDB', '#2E9363', '#F2B33D', '#C2417A', '#0E7C86', '#7E57C2'], r = rng(11);
  for (let i = 0; i < 3; i++){ let x = -.68; while (x < .62){ const bw = .07 + r() * .06, bh = .32 + r() * .16;
    const b = mesh(new THREE.BoxGeometry(bw, bh, .3), std(bc[Math.floor(r() * bc.length)], {roughness: .6}), x + bw / 2, .325 + i * .58 + bh / 2, .05, shelf); x += bw + .012 } }
  // plant (left)
  const plant = new THREE.Group(); plant.position.set(-5.4, 0, -3.7); scene.add(plant);
  mesh(new THREE.CylinderGeometry(.32, .24, .55, 32), std('#E9EDF2', {roughness: .5}), 0, .275, 0, plant);
  const leafM = std('#3E9B5F', {roughness: .6}), leafM2 = std('#56B874', {roughness: .6}), r2 = rng(5);
  for (let i = 0; i < 14; i++){ const a = i / 14 * Math.PI * 2, l = mesh(sph(.22, 20, 14), i % 2 ? leafM : leafM2, Math.cos(a) * .2, .85 + r2() * .55, Math.sin(a) * .2, plant);
    l.scale.set(.5, 1.3, .25); l.rotation.set(Math.sin(a) * .5, -a, Math.cos(a) * .5) }
  // window (left wall area) as a glowing panel
  const win = new THREE.Group(); win.position.set(-4.2, 2.6, -4.55); scene.add(win);
  mesh(new THREE.BoxGeometry(1.7, 1.9, .06), std('#FFFFFF', {roughness: .5}), 0, 0, 0, win);
  const sky = textTexture(0, 256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9CCBFF'); gr.addColorStop(1, '#E3F2FF'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, s] of [[70, 80, 30], [100, 70, 38], [135, 82, 28], [190, 160, 22], [212, 152, 28]]){ g.beginPath(); g.arc(x, y, s, 0, 7); g.fill() } });
  mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshBasicMaterial({map: sky}), 0, 0, .035, win);
  mesh(new THREE.BoxGeometry(.05, 1.7, .04), std('#FFFFFF'), 0, 0, .05, win); mesh(new THREE.BoxGeometry(1.5, .05, .04), std('#FFFFFF'), 0, 0, .05, win);
  // right wall poster: a little shield badge
  const badge = textTexture(0, 256, 320, (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = unitColor; g.fillRect(16, 16, w - 32, h - 32);
    g.fillStyle = '#FFFFFF'; g.font = '800 46px "Bricolage Grotesque", sans-serif'; g.textAlign = 'center'; (POSTER || ['Be', 'safe,', 'kind &', 'smart!']).forEach((t, i) => g.fillText(t, w / 2, 120 + i * 50)) });
  mesh(new THREE.BoxGeometry(.9, 1.12, .03), new THREE.MeshStandardMaterial({map: badge, roughness: .7}), 4.1, 2.75, -4.55, scene);
}

// the big screen that shows the board
function makeScreen(scene, aspect){
  const g = new THREE.Group(); g.position.set(0, 2.5, -4.35); scene.add(g);
  const sw = 5.2, sh = sw / aspect;
  mesh(new RoundedBoxGeometry(sw + .22, sh + .22, .14, 6, .08), std('#1D2A4A', {roughness: .35, metalness: .3}), 0, 0, 0, g);
  const pivot = new THREE.Group(); pivot.position.z = .075; g.add(pivot);
  const mk = z => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({transparent: true, toneMapped: false})); m.position.z = z; pivot.add(m); return m };
  const back = mk(.001), front = mk(.002);
  return {g, pivot, back, front, sw, sh};
}

// ---------------------------------------------------------------- app
const app = {};
window.setup = async function(dataUrl){
  const T = await (await fetch(dataUrl + '/timeline.json')).json(); app.T = T;
  await document.fonts.load('800 100px "Bricolage Grotesque"').catch(() => 0);
  const renderer = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
  renderer.setSize(W, H); renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = col('#DDE8F6');
  scene.fog = new THREE.Fog('#DDE8F6', 14, 30);
  const camera = new THREE.PerspectiveCamera(32, W / H, .1, 100);
  scene.add(new THREE.HemisphereLight('#FFFFFF', '#D8C7AA', 1.7));
  const key = new THREE.DirectionalLight('#FFF4E6', 2.3); key.position.set(-4, 8, 6); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, {left: -8, right: 8, top: 7, bottom: -3, near: .5, far: 30}); key.shadow.bias = -.0004; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight('#CFE3FF', 1.1); rim.position.set(5, 4, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight('#FFFFFF', .5); fill.position.set(0, 2, 8); scene.add(fill);
  POSTER = T.poster || null; makeSet(scene, T.unit_color);
  const screen = makeScreen(scene, T.board_size[0] / T.board_size[1]);
  const KIDBOT = !/kid=human/.test(location.search);   // the kid robot plays Jay (Kevin 2026-12-19); ?kid=human for the teen Jay
  const jay = KIDBOT ? makeKidBot() : makeJay(), bit = makeBit();
  jay.root.position.set(-2.7, 0, -1.0); jay.root.rotation.y = .38; jay.root.scale.setScalar(KIDBOT ? 1.5 : 1.2);
  if (KIDBOT){ SHOTS.kid = [V(-1.25, 1.75, 1.4), V(-2.7, 1.45, -1.0)]; SHOTS.board = [V(0, 2.2, 6.1), V(0, 2.1, -4.3)] }
  bit.root.position.set(2.7, .25, -1.0); bit.root.rotation.y = -.38; bit.root.scale.setScalar(1.08);
  scene.add(jay.root, bit.root);
  // textures
  const loader = new THREE.TextureLoader(), tex = {};
  await Promise.all([...new Set(T.marks.map(m => m[3]))].map(f => new Promise(res => loader.load(dataUrl + '/' + f, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; tex[f] = t; res() }))));
  const caps = {};
  await Promise.all([...new Set(T.caps.map(c => c[2]))].map(f => new Promise(res => { const im = new Image(); im.onload = () => { caps[f] = im; res() }; im.src = dataUrl + '/' + f })));
  const out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d');
  // blinks
  const r = rng(7), blinks = {kid: [], helper: []};
  for (const w of ['kid', 'helper']) for (let i = 0; i < T.total / 3.2; i++) blinks[w].push(r() * T.total);
  // shots: one per event (board when something is shown or a scene starts, else the speaker), no cuts shorter than 2.2 s
  const shots = [{t: 0, kind: 'open'}];
  for (const e of T.events){
    const sceneStart = T.scene_at[e.scene], boardish = e.show !== null || e.start - sceneStart < 1.2 || T.marks.find(m => m[1] === e.scene)[4] === 'title';
    let kind = boardish ? 'board' : e.who === 'kid' ? 'kid' : 'bit';
    if (!boardish && e.end - e.start > 4.5 && e.who === 'helper') kind = 'two';
    const last = shots[shots.length - 1];
    if (kind !== last.kind && e.start - last.t >= 2.2) shots.push({t: e.start - .12, kind});
    else if (kind === 'board' && last.kind !== 'board' && e.show !== null) shots.push({t: e.start - .12, kind});
  }
  shots.push({t: T.scene_at[T.scene_at.length - 1], kind: 'end'});
  Object.assign(app, {renderer, scene, camera, screen, jay, bit, tex, caps, og, out, blinks, shots});
};

const V = (x, y, z) => new THREE.Vector3(x, y, z);
var SHOTS = {
  board: [V(0, 2.3, 6.1), V(0, 2.2, -4.3)],
  two:   [V(0, 1.95, 6.6), V(0, 1.85, -2.6)],
  kid:   [V(-1.15, 1.95, 1.5), V(-2.7, 1.78, -1.0)],
  bit:   [V(1.1, 1.95, 1.6), V(2.7, 1.8, -1.0)],
  end:   [V(0, 2.15, 7.2), V(0, 1.95, -3.2)],
};

function poseCharacter(c, o){
  const t = o.t;
  // mouth
  const m = o.mouth;
  c.mouth.visible = m > 0; c.smile.visible = m === 0;
  if (c.tongue) c.tongue.visible = m > 1;
  c.mouth.scale.y = c.kind === 'kid' && !c.bot ? .2 + m * .2 : .4 + m * .55;
  if (c.kind === 'kid'){ c.mouth.scale.x = .8 + m * .08 }
  // expressions
  const wow = o.expr === 'wow', happy = o.expr === 'happy', q = o.expr === 'question';
  if (c.kind === 'kid'){
    c.brows.forEach((b, i) => { b.position.y = b.userData.y + (wow ? .012 : q ? (i ? .008 : .003) : happy ? .005 : .002) });
    c.smile.scale.set(happy ? 1.25 : 1, happy ? 1.3 : 1, 1);
  } else c.smile.scale.set(happy ? 1.25 : 1, happy ? 1.35 : 1, 1);
  // blink
  const bl = o.blink ? .1 : wow ? 1.15 : 1;
  c.eyes.forEach(e => e.scale.y = bl);
  // body motion
  c.body.position.y = o.oy; c.body.rotation.z = o.tilt; c.head.rotation.z = o.tilt * 1.4;
  c.head.rotation.y = o.look; c.head.rotation.x = o.nod;
  // arms
  const g = o.gesture, wave = o.wave;
  c.arms.forEach((a, i) => {
    const s = i ? 1 : -1;
    let rz = s * (c.kind === 'kid' ? .12 : .25) + Math.sin(t * 1.3 + i) * .03, rx = 0;
    if (wave && i === (c.kind === 'kid' ? 0 : 1)){ rz = s * (2.5 + Math.sin(t * 9) * .35) }
    else if (g > 0 && i === (c.kind === 'kid' ? 1 : 0)){ rz = lerp(rz, s * (c.kind === 'kid' ? 1.2 : 1.35), g); rx = lerp(0, -.5, g) }
    a.rotation.z = rz; a.rotation.x = rx;
  });
  if (c.legs){ c.legs.forEach((l, i) => l.rotation.x = o.walk ? Math.sin(t * 12 + i * Math.PI) * .5 : 0) }
  if (c.hang){ c.hang.rotation.z = Math.sin(t * 2.4) * .15 - o.oy * .5 }
}

window.renderAt = function(t){
  const {T, renderer, scene, camera, screen, jay, bit, tex, caps, og, out, blinks, shots} = app;
  const E = T.events;
  const speaking = E.find(e => e.start <= t && t < e.end), last = [...E].reverse().find(e => e.end <= t);
  const endT = T.scene_at[T.scene_at.length - 1], ending = t >= endT;
  // ---- board on the screen
  let mi = 0; while (mi + 1 < T.marks.length && T.marks[mi + 1][0] <= t) mi++;
  const mk = T.marks[mi], prev = mi > 0 ? T.marks[mi - 1] : null, u = t - mk[0];
  screen.pivot.scale.x = 1; screen.front.material.opacity = 0; screen.back.material.opacity = 1;
  if (prev && prev[1] !== mk[1] && u < .6){                       // new scene: the screen flips
    const k = ease(u / .6), half = k < .5;
    screen.pivot.scale.x = Math.max(.002, Math.abs(Math.cos(Math.PI * k)));
    screen.back.material.map = tex[half ? prev[3] : mk[3]];
  } else if (prev && u < .35){                                   // new item: cross-fade
    screen.back.material.map = tex[mk[3]]; screen.front.material.map = tex[prev[3]]; screen.front.material.opacity = 1 - ease(u / .35);
  } else screen.back.material.map = tex[mk[3]];
  screen.back.material.needsUpdate = true; screen.front.material.needsUpdate = true;
  // ---- characters
  for (const [w, c] of [['kid', jay], ['helper', bit]]){
    const o = {t, mouth: 0, blink: blinks[w].some(b => t - b >= 0 && t - b < .13), expr: 'normal', oy: 0, tilt: 0, look: 0, nod: 0, gesture: 0, wave: false, walk: false};
    const me = speaking && speaking.who === w, other = speaking && !me;
    if (me){
      const ix = Math.floor((t - speaking.start) * T.fps); o.mouth = speaking.env[Math.min(ix, speaking.env.length - 1)];
      const txt = speaking.text;
      o.expr = /^(Oof|Uh oh|Wait|Whoa|Wow)/.test(txt) ? 'wow' : /\?\s*$/.test(txt) ? 'question' : txt.includes('!') ? 'happy' : 'normal';
      o.oy = Math.abs(Math.sin(t * 5)) * .012; o.tilt = Math.sin(t * 2.1) * .03 * (w === 'kid' ? 1 : -1);
      const g = speaking.show !== null || (w === 'kid' && txt.endsWith('!'));
      o.gesture = g ? Math.min(1, (t - speaking.start) / .3, (speaking.end - t) / .3 + .2) : 0;
      if (w === 'kid' && txt.includes('!')){ const hu = (t - speaking.start) / .45; if (hu >= 0 && hu <= 1) o.oy += .12 * Math.sin(Math.PI * hu) }
      o.look = w === 'kid' ? .08 : -.08;                                    // face the camera
    } else if (other){
      if (speaking.text.includes('!') && t - speaking.start > .8) o.expr = 'happy';
      o.nod = Math.abs(Math.sin(t * 1.6)) * .06; o.look = w === 'kid' ? .45 : -.45;   // look at the speaker
    } else if (last && t - last.end < .35 && last.who === w && last.text.includes('!')) o.expr = 'happy';
    const lg = E.find(e => e.laugh && t >= e.end && t < e.end + 1.7);     // after a joke: both laugh (bounce + happy face)
    if (lg && !speaking){ const k = (t - lg.end) / 1.7; o.expr = 'happy'; o.mouth = (Math.floor(t * 9) % 2) ? 2 : 0; o.oy += Math.abs(Math.sin(t * 14)) * .07 * (1 - k); o.tilt = Math.sin(t * 9) * .05 * (1 - k); o.look = w === 'kid' ? .2 : -.2 }
    if (ending){ o.expr = 'happy'; o.wave = true; o.mouth = 0; o.look = 0 }
    if (w === 'helper') o.oy += Math.sin(t * 2.2) * .05;
    // entrance
    const base = w === 'kid' ? -2.7 : 2.7; c.root.position.x = base;
    if (t < 1.4){ const k = ease(t / 1.4); c.root.position.x = base + (1 - k) * (w === 'kid' ? -4 : 4);
      if (w === 'kid'){ o.walk = true; o.oy += Math.abs(Math.sin(t * 12)) * .04 } else o.oy += (1 - k) * .8 }
    poseCharacter(c, o);
  }
  // ---- camera
  let si = 0; while (si + 1 < shots.length && shots[si + 1].t <= t) si++;
  const sh = shots[si], st = t - sh.t;
  let pos, look;
  if (sh.kind === 'open'){                                     // crane down onto the room
    const k = ease(t / 3.2); pos = V(lerp(-2.5, 0, k), lerp(4.6, 2.3, k), lerp(11, 6.1, k)); look = V(0, lerp(1.4, 2.2, k), -4.3);
  } else {
    const [p0, l0] = SHOTS[sh.kind]; const k = ease(st / 10) * (sh.kind === 'end' ? 1 : 1);
    const toward = l0.clone().sub(p0).normalize();
    pos = p0.clone().add(toward.multiplyScalar(sh.kind === 'board' ? .25 * k : .35 * k)); look = l0.clone();
    pos.x += Math.sin(t * .35) * (sh.kind === 'board' ? .05 : .08); pos.y += Math.sin(t * .27) * .03;
  }
  camera.position.copy(pos); camera.lookAt(look);
  renderer.render(scene, camera);
  // ---- captions on top
  og.drawImage(renderer.domElement, 0, 0);
  const cp = T.caps.find(c => c[0] <= t && t < c[1]);
  if (cp && !/nocap/.test(location.search)) og.drawImage(caps[cp[2]], (W - 1700) / 2, 910);
  return out.toDataURL('image/jpeg', .93);
};
