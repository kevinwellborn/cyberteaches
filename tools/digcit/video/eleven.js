#!/usr/bin/env node
// Makes the ElevenLabs voice clips for one Digital Citizenship video, on Kevin's Mac (Node 18+, no packages).
//   cd ~/Documents/cyberteaches && node tools/digcit/video/eleven.js 1.1
// The first run asks for the ElevenLabs API key (hidden) and keeps it only in tools/digcit/video/.eleven (git-ignored,
// readable only by you). The voices: Jay = a young girl voice, Bit = a robot voice, picked from the ElevenLabs Voice
// Library and added to "My Voices" once. Override with JAY_VOICE=<voice id> / BIT_VOICE=<voice id>.
// Output: tools/digcit/video/audio/<lesson>/<who>-<hash>.mp3 + voices.json (git-ignored). make.py --audio uses them.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const HERE = __dirname, API = 'https://api.elevenlabs.io/v1';
const lesson = process.argv[2] || '1.1';
const NAMES = { kid: 'Jay', helper: 'Bit' };

function askHidden(q) {
  return new Promise(res => {
    process.stdout.write(q); const s = process.stdin; let v = '';
    s.setRawMode && s.setRawMode(true); s.resume(); s.setEncoding('utf8');
    const on = ch => {
      for (const c of ch) {
        if (c === '\r' || c === '\n') { s.setRawMode && s.setRawMode(false); s.pause(); s.removeListener('data', on); process.stdout.write('\n'); return res(v.trim()) }
        if (c === '\u0003') process.exit(1);
        if (c === '\u007f') v = v.slice(0, -1); else v += c;
      }
    };
    s.on('data', on);
  });
}

async function main() {
  const keyFile = path.join(HERE, '.eleven');
  let key = process.env.ELEVEN_API_KEY || (fs.existsSync(keyFile) ? fs.readFileSync(keyFile, 'utf8').trim() : '');
  if (!key) {
    key = await askHidden('Paste your ElevenLabs API key and press Enter (it stays hidden): ');
    fs.writeFileSync(keyFile, key + '\n', { mode: 0o600 });
  }
  const H = { 'xi-api-key': key, 'Content-Type': 'application/json' };
  const get = async u => { const r = await fetch(API + u, { headers: H }); if (!r.ok) throw new Error(`${u}: ${r.status} ${await r.text()}`); return r.json() };

  try { const me = await get('/user/subscription'); console.log(`ElevenLabs plan: ${me.tier}, characters used ${me.character_count} of ${me.character_limit}`) }
  catch (e) { /* the key may not have the User permission; that's fine */ }

  if (lesson === 'tryout') {
    const dir = path.join(HERE, 'audio', 'tryout'); fs.mkdirSync(dir, { recursive: true }); const seen = new Set(), list = [];
    for (const q of ['robot', 'friendly robot', 'cartoon robot', 'android', 'ai robot']) {
      const r = await get(`/shared-voices?page_size=40&language=en&search=${encodeURIComponent(q)}`);
      for (const v of (r.voices || []).filter(v => /american|^us$|standard|neutral/i.test(v.accent || '')).sort((a, b) => (b.cloned_by_count || 0) - (a.cloned_by_count || 0)))
        if (!seen.has(v.voice_id) && v.preview_url && list.length < 10) { seen.add(v.voice_id); list.push(v) }
    }
    for (const [i, v] of list.entries()) {
      const r = await fetch(v.preview_url); fs.writeFileSync(path.join(dir, `robot-${i + 1}.mp3`), Buffer.from(await r.arrayBuffer()));
      console.log(`robot-${i + 1}: ${v.name} (${v.accent || '?'} accent)`);
    }
    fs.writeFileSync(path.join(dir, 'list.json'), JSON.stringify(list.map((v, i) => ({ n: i + 1, name: v.name, voice_id: v.voice_id, public_owner_id: v.public_owner_id, description: v.description })), null, 1));
    console.log('Done: free preview clips in tools/digcit/video/audio/tryout. Tell Claude "tryout done".'); return;
  }
  // BIT_PICK=<n> from the tryout list: use that library voice for Bit (added to My Voices, then Bit's clips are made again).
  if (process.env.BIT_PICK) {
    const t = JSON.parse(fs.readFileSync(path.join(HERE, 'audio', 'tryout', 'list.json'), 'utf8')).find(x => x.n === +process.env.BIT_PICK);
    const r = await fetch(`${API}/voices/add/${t.public_owner_id}/${t.voice_id}`, { method: 'POST', headers: H, body: JSON.stringify({ new_name: `CyberTeaches Bit ${t.n}` }) });
    if (!r.ok) throw new Error(`Adding ${t.name} failed: ${r.status} ${await r.text()}`);
    process.env.BIT_VOICE = (await r.json()).voice_id; console.log(`Bit voice is now: ${t.name}`);
  }
  // Pick the voices (once): best match from the Voice Library, added to My Voices.
  const outDir = path.join(HERE, 'audio', lesson); fs.mkdirSync(outDir, { recursive: true });
  const vfile = path.join(HERE, 'audio', 'voices.json');
  const voices = fs.existsSync(vfile) ? JSON.parse(fs.readFileSync(vfile, 'utf8')) : {};
  const mine = (await get('/voices')).voices || [];
  async function pick(who, override, searches, want) {
    if (override) return (voices[who] = { id: override, name: process.env.BIT_PICK ? `tryout ${process.env.BIT_PICK}` : override });
    if (voices[who]) return voices[who];
    const have = mine.find(v => v.name === `CyberTeaches ${NAMES[who]}`);
    if (have) return (voices[who] = { id: have.voice_id, name: have.name });
    let best = null;
    for (const s of searches) {
      const r = await get(`/shared-voices?page_size=40&language=en&search=${encodeURIComponent(s)}`);
      const list = (r.voices || []).filter(want).sort((a, b) => (b.cloned_by_count || 0) - (a.cloned_by_count || 0));
      if (list.length) { best = list[0]; break }
    }
    if (!best) throw new Error(`No library voice found for ${who}. Set ${who === 'kid' ? 'JAY_VOICE' : 'BIT_VOICE'}=<voice id> and run again.`);
    const r = await fetch(`${API}/voices/add/${best.public_owner_id}/${best.voice_id}`, { method: 'POST', headers: H, body: JSON.stringify({ new_name: `CyberTeaches ${NAMES[who]}` }) });
    if (!r.ok) throw new Error(`Adding the ${NAMES[who]} voice failed: ${r.status} ${await r.text()}`);
    const added = await r.json();
    return (voices[who] = { id: added.voice_id, name: best.name, library: best.voice_id, about: best.description || '' });
  }
  const young = v => /young|child|kid|teen/i.test(`${v.age} ${v.name} ${v.description}`);
  const kid = await pick('kid', process.env.JAY_VOICE, ['kid girl', 'child girl', 'young girl', 'child'], v => young(v) && !/^male$/i.test(v.gender || ''));
  const bit = await pick('helper', process.env.BIT_VOICE, ['friendly robot', 'robot'], v => /robot|android|droid|ai assistant/i.test(`${v.name} ${v.description} ${v.use_case}`));
  fs.writeFileSync(vfile, JSON.stringify(voices, null, 1));
  console.log(`Jay voice: ${kid.name}\nBit voice: ${bit.name}`);

  if (lesson === 'tryout') return;
  const lines = JSON.parse(fs.readFileSync(path.join(HERE, 'lines', lesson + '.json'), 'utf8'));
  let n = 0, chars = 0;
  for (const L of lines) {
    const v = L.who === 'kid' ? kid : bit;
    const f = path.join(outDir, `${L.who}-${crypto.createHash('md5').update(v.id + '|' + L.text).digest('hex').slice(0, 12)}.mp3`);
    if (fs.existsSync(f)) continue;
    const r = await fetch(`${API}/text-to-speech/${v.id}?output_format=mp3_44100_128`, { method: 'POST', headers: H,
      body: JSON.stringify({ text: L.text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true } }) });
    if (!r.ok) throw new Error(`Voice for "${L.text.slice(0, 40)}..." failed: ${r.status} ${await r.text()}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); n++; chars += L.text.length;
    process.stdout.write(`\r  made ${n} clips`);
  }
  fs.writeFileSync(path.join(outDir, 'voices.json'), JSON.stringify({ kid, helper: bit }, null, 1));
  console.log(`\nDone: ${n} new clips (${chars} characters) in tools/digcit/video/audio/${lesson}. Tell Claude "voices done".`);
}
main().catch(e => { console.error('\nError: ' + e.message); process.exit(1) });
