// Movie soundtrack, made in the browser with Web Audio (no audio files to download).
// Everything is scheduled up front from time 0, so the same score plays live in an
// AudioContext or renders into an OfflineAudioContext for the sample video.
// Music: warm pads (Am - F - C - G), a bass pulse, drums from the chase shot, a swell as the
// rover reaches the goal and a fanfare on "Mission complete". Sound effects follow the movie:
// engine hum while driving, a blast for tank/wall missions, chimes for crystals, wind in the
// storm, sparks while building, a rumble for a launch.

const midi = n => 440*Math.pow(2,(n-69)/12);
const CHORDS = [[57,60,64],[53,57,60],[48,52,55],[55,59,62]];   // Am F C G

export function score(ac, out, mv, at0=0){
  const T = s => at0 + s;
  const noiseBuf = (()=>{ const b=ac.createBuffer(1, ac.sampleRate*2, ac.sampleRate), d=b.getChannelData(0); let s=1; for(let i=0;i<d.length;i++){ s=(s*16807)%2147483647; d[i]=s/1073741823-1 } return b })();
  const master = ac.createGain(); master.gain.value = .9; master.connect(out);
  // a simple reverb from decaying noise gives the score a big "movie" space
  const verb = ac.createConvolver(); { const len=ac.sampleRate*2.6, b=ac.createBuffer(2,len,ac.sampleRate); for(let c=0;c<2;c++){ const d=b.getChannelData(c); let s=7+c; for(let i=0;i<len;i++){ s=(s*16807)%2147483647; d[i]=(s/1073741823-1)*Math.pow(1-i/len,3) } } verb.buffer=b }
  const wet = ac.createGain(); wet.gain.value=.35; verb.connect(wet); wet.connect(master);
  const bus = (g, rev=.5)=>{ const n=ac.createGain(); n.gain.value=g; n.connect(master); if(rev){ const s=ac.createGain(); s.gain.value=rev; n.connect(s); s.connect(verb) } return n };
  const music = bus(1, .6), sfx = bus(1, .25);
  const env = (g, t, a, hold, rel, peak)=>{ g.gain.setValueAtTime(0,T(t)); g.gain.linearRampToValueAtTime(peak,T(t+a)); g.gain.setValueAtTime(peak,T(t+a+hold)); g.gain.exponentialRampToValueAtTime(.0001,T(t+a+hold+rel)) };
  const tone = (type, f, t, dur, vol, dest=music, a=.01, filt)=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.setValueAtTime(f,T(t)); let n=o; if(filt){ const lp=ac.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=filt; o.connect(lp); n=lp } n.connect(g); g.connect(dest); env(g,t,a,Math.max(0,dur-a-.05),.4,vol); o.start(T(t)); o.stop(T(t+dur+.5)); return o };
  const noise = (t, dur, vol, type, freq, dest=sfx, a=.005, q=1)=>{ const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noiseBuf; s.loop=true; f.type=type; f.frequency.setValueAtTime(freq,T(t)); f.Q.value=q; s.connect(f); f.connect(g); g.connect(dest); env(g,t,a,Math.max(0,dur-a-.05),.3,vol); s.start(T(t)); s.stop(T(t+dur+.4)); return {s,f,g} };

  // --- music ---
  const BAR = 2;   // 120 bpm, 4 beats a bar
  for(let b=0;b<6;b++){ const t=b*BAR, ch=CHORDS[b%4];
    // pads: two slightly detuned saws per note through a soft filter
    ch.forEach(n=>[-6,6].forEach(c=>{ const o=tone('sawtooth', midi(n), t, BAR+.3, .022, music, .5, 1100); o.detune.value=c }));
    tone('sine', midi(ch[0]-12), t, BAR+.2, .05, music, .3);
    // bass pulse in eighths once the rover is moving
    if(t>=2) for(let e=0;e<8;e++) tone('triangle', midi(ch[0]-24), t+e*.25, .2, .11, music, .005, 600);
    // a little arpeggio on top from the chase shot on
    if(t>=4) for(let e=0;e<8;e++) tone('triangle', midi(ch[[0,1,2,1][e%4]]+12 + (e>=4?12:0)), t+e*.25, .18, .028, music, .005);
  }
  // drums from the chase shot: kick on 1 and 3, snare on 2 and 4, hats in eighths
  for(let t=3;t<11;t+=.5){ const beat=Math.round((t-3)/.5);
    if(beat%2===0){ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(140,T(t)); o.frequency.exponentialRampToValueAtTime(40,T(t+.15)); o.connect(g); g.connect(music); env(g,t,.002,.02,.25,.5); o.start(T(t)); o.stop(T(t+.4)) }
    if(beat%4===2) noise(t, .12, .16, 'bandpass', 1800, music, .002, .7);
    noise(t+.25, .03, .04, 'highpass', 8000, music, .001);
  }
  // swell into the goal, then a rising fanfare on "Mission complete"
  noise(9.5, 3.2, .05, 'lowpass', 400, music, 3).f.frequency.exponentialRampToValueAtTime(6000, T(12.7));
  [[0,72],[.18,76],[.36,79]].forEach(([d,n])=>{ tone('square', midi(n), 12.8+d, .3, .05, music, .01, 3000); tone('triangle', midi(n), 12.8+d, .3, .08) });
  [69,72,76,81].forEach(n=>{ tone('sawtooth', midi(n), 13.4, 2.4, .035, music, .02, 2600); tone('triangle', midi(n), 13.4, 2.4, .06, music, .02) });
  tone('sine', midi(45), 13.4, 2.5, .2, music, .02);
  { const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(120,T(13.4)); o.frequency.exponentialRampToValueAtTime(35,T(14)); o.connect(g); g.connect(music); env(g,13.4,.003,.05,.8,.6); o.start(T(13.4)); o.stop(T(14.5)) }
  noise(13.4, 1.6, .06, 'highpass', 5000, music, .005);   // cymbal

  // --- sound effects ---
  // engine hum while driving (2-5.5 s and 7.2-11 s), a low filtered saw that rises with speed
  [[2,5.5],[7.2,11]].forEach(([a,b])=>{ const o=ac.createOscillator(), lp=ac.createBiquadFilter(), g=ac.createGain(); o.type='sawtooth'; lp.type='lowpass'; lp.frequency.value=260;
    o.frequency.setValueAtTime(38,T(a)); o.frequency.linearRampToValueAtTime(62,T((a+b)/2)); o.frequency.linearRampToValueAtTime(40,T(b));
    o.connect(lp); lp.connect(g); g.connect(sfx); g.gain.setValueAtTime(0,T(a)); g.gain.linearRampToValueAtTime(.07,T(a+.5)); g.gain.setValueAtTime(.07,T(b-.6)); g.gain.linearRampToValueAtTime(0,T(b)); o.start(T(a)); o.stop(T(b+.1)) });
  const act = mv.act, end = mv.end;
  if(act==='tank' || act==='wall'){
    noise(5.9, .12, .3, 'bandpass', 900, sfx, .002, .8);               // cannon fire
    noise(6.4, 1.4, .55, 'lowpass', 700, sfx, .003);                  // blast
    const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(90,T(6.4)); o.frequency.exponentialRampToValueAtTime(28,T(7.2)); o.connect(g); g.connect(sfx); env(g,6.4,.003,.1,.9,.6); o.start(T(6.4)); o.stop(T(7.6));
  }
  if(act==='crystal') [84,88,91,96,91,96].forEach((n,i)=>tone('sine', midi(n), 6.4+i*.16, .9, .06, sfx, .003));
  if(act==='storm'){ const w=noise(4.8, 3.2, .12, 'bandpass', 500, sfx, 1, 2); w.f.frequency.linearRampToValueAtTime(1200,T(6.3)); w.f.frequency.linearRampToValueAtTime(400,T(8)) }
  if(act==='fork') [0,.25].forEach(d=>tone('square', midi(79+(d?5:0)), 6+d, .12, .03, sfx, .003, 2500));   // "beep beep" as it picks a path
  if(act==='build') [0,1,2].forEach(i=>{ const t=6.1+i*.45; noise(t, .06, .2, 'highpass', 2500+i*500, sfx, .001); tone('square', midi(72+i*4), t, .08, .025, sfx, .002, 3000) });
  // at the goal
  if(end==='launch'){ const r=noise(11.6, 4, .35, 'lowpass', 180, sfx, .4); r.f.frequency.linearRampToValueAtTime(900,T(13.5)) }
  if(end==='glow') [76,81,88].forEach((n,i)=>tone('sine', midi(n), 11.4+i*.2, 1.4, .05, sfx, .01));
  if(end==='waves') noise(11.4, 3.5, .05, 'bandpass', 700, sfx, 1.2, 1.5);
  if(end==='tow' || end==='grow') tone('triangle', midi(60), 11.4, .5, .05, sfx, .02, 1500);
  return master;
}

// Render the whole soundtrack to a WAV file (used to make the sample video).
export async function renderWav(mv, dur){
  const ac = new OfflineAudioContext(2, Math.ceil(44100*dur), 44100);
  score(ac, ac.destination, mv, 0);
  const buf = await ac.startRendering(), n=buf.length, ch=[buf.getChannelData(0), buf.getChannelData(1)];
  const dv = new DataView(new ArrayBuffer(44+n*4)); const w=(o,s)=>{ for(let i=0;i<s.length;i++) dv.setUint8(o+i,s.charCodeAt(i)) };
  w(0,'RIFF'); dv.setUint32(4,36+n*4,true); w(8,'WAVE'); w(12,'fmt '); dv.setUint32(16,16,true); dv.setUint16(20,1,true); dv.setUint16(22,2,true); dv.setUint32(24,44100,true); dv.setUint32(28,44100*4,true); dv.setUint16(32,4,true); dv.setUint16(34,16,true); w(36,'data'); dv.setUint32(40,n*4,true);
  for(let i=0,o=44;i<n;i++) for(let c=0;c<2;c++,o+=2) dv.setInt16(o, Math.max(-1,Math.min(1,ch[c][i]))*32767, true);
  return new Blob([dv], {type:'audio/wav'});
}
