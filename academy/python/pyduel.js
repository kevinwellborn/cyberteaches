// Python Duel: two classmates get the same brand-new temple and 2 minutes. The program with the fewest lines wins;
// a faster time breaks a tie. Same rules, trophies and Firestore data as the Rover Duel (academy/duel.js):
//   classes/{code}/duels/{id}       one duel. Python duels have a NEGATIVE seed, so Rover and Python players never meet.
//   classes/{code}/duelBoard/{uid}  Duel trophies (shared with Rover): 3 + 1 per 10 lesson stars + duel results.
// The teacher turns Duels on per class (classes/{code}.duels), like the Rover Duel. r.blocks holds the number of lines.
(function(){
const DUEL_SECONDS = 120, DUEL_START = 3, DUEL_STARS_PER = 10, DUEL_CUTOFF = 135, DUEL_STALE = 100000, TROPHY = '🏆';

// ---------- the temple: made from the seed, so both players get the same one ----------
function rng(seed){ let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
// Pieces of a temple. Each one starts where the explorer stands and says what to add to the map and to the solution.
//   cells: the squares after the explorer (row 2 of the map), ground: the floor under them ('.' = pit), code: the lines.
const PIECES = {
  pit:   g => ({cells: '.'.repeat(g + 2), ground: '#'.repeat(g) + '.#', code: [`hero.run(${g})`, 'hero.jump()']}),
  wall:  g => ({cells: '.'.repeat(g) + '#', ground: '#'.repeat(g + 1), code: [`hero.run(${g})`, 'hero.climb()']}),
  gem:   g => ({cells: '.'.repeat(g - 1) + '*', ground: '#'.repeat(g), code: [`hero.run(${g})`, 'hero.take()']}),
  guard: g => ({cells: '.'.repeat(g) + 'G', ground: '#'.repeat(g + 1), code: [`hero.run(${g})`, 'hero.attack()', 'hero.run(1)']}),
};
function puzzle(seed){
  const R = rng(Math.abs(seed)), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = a => a[Math.floor(R() * a.length)];
  for(let t = 0; t < 200; t++){
    const kinds = Object.keys(PIECES), n = R() < 0.5 ? 1 : 2, pat = [];
    for(let i = 0; i < n; i++) pat.push(PIECES[pick(kinds)](ri(1, 2)));
    if(n === 2 && pat[0].cells === pat[1].cells) continue;
    const reps = ri(2, n === 1 ? 4 : 3), tail = ri(1, 3);
    let cells = 'S', ground = '#';
    for(let r = 0; r < reps; r++) pat.forEach(p => { cells += p.cells; ground += p.ground });
    cells += '.'.repeat(tail - 1) + 'D'; ground += '#'.repeat(tail);
    if(cells.length > 18 || cells.length < 9) continue;
    const body = pat.flatMap(p => p.code).map(l => '    ' + l);
    const sol = [`for i in range(${reps}):`, ...body, `hero.run(${tail})`].join('\n');
    const level = {id: 'duel', duel: true, lesson: 0, k: 0, num: '⚔', name: 'Duel temple', hp: 1, theme: pick(['jungle', 'river', 'lava']),
      map: ['.'.repeat(cells.length), '.'.repeat(cells.length), cells, ground], par: body.length + 2, sol,
      goal: (cells.includes('*') ? 'Take every gem, then reach the door. ' : 'Reach the door. ') + 'Fewest lines of code wins!',
      tip: 'Look for the part of the temple that happens again and again, and put it inside a for loop.', start: ''};
    if(window.PQ && PQ.simulate){ const res = PQ.simulate({...level}, sol); if(res.result.result !== 'win') continue }
    return level;
  }
  return {id: 'duel', duel: true, lesson: 0, k: 0, num: '⚔', name: 'Duel temple', hp: 1, map: ['.........', '.........', 'S.*.*.*.D', '#########'], par: 4,
    sol: 'for i in range(3):\n    hero.run(2)\n    hero.take()\nhero.run(2)', goal: 'Take every gem, then reach the door. Fewest lines of code wins!', tip: 'Use a for loop.', start: ''};
}

// ---------- screens (index.html passes in what it owns: the play screen, editor and messages) ----------
let ctx = null, duel = null, wait = null, boardStop = null;
const store = {get(){ try { return JSON.parse(localStorage.getItem('pq.duelPending')) } catch(e){ return null } }, set(v){ try { localStorage.setItem('pq.duelPending', JSON.stringify(v)) } catch(e){} }, clear(){ try { localStorage.removeItem('pq.duelPending') } catch(e){} }};
const FV = () => firebase.firestore.FieldValue;
const col = code => Cloud.db.collection('classes').doc(code).collection('duels');
const rowRef = (code, uid) => Cloud.db.collection('classes').doc(code).collection('duelBoard').doc(uid);
const short = () => { const w = String(Cloud.user.displayName || 'Student').trim().split(/\s+/); return (w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : w[0]).slice(0, 40) };
const trophiesOf = (row, stars) => DUEL_START + Math.floor((stars || 0) / DUEL_STARS_PER) + ((row && row.net) || 0) + ((row && row.free) || 0);
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') };
const tsMs = v => v && v.toMillis ? v.toMillis() : 0;
const freeReady = row => !row.lastFree || Date.now() - tsMs(row.lastFree) > 20 * 3600 * 1000;
const isPy = d => (d.data().seed || 0) < 0;
let Cloud = null;

async function myRow(code){
  const me = Cloud.user.uid, ref = rowRef(code, me);
  let s = await ref.get(), row = s.exists ? s.data() : null;
  if(!row){ row = {name: short(), net: 0, free: 0, played: 0, wins: 0, losses: 0, ties: 0, lastDuel: '', updatedAt: FV().serverTimestamp()}; await ref.set(row) }
  let stars = 0;
  try { const b = await Cloud.db.collection('classes').doc(code).collection('board').doc(me).get(); if(b.exists) stars = b.data().stars || 0 } catch(e){}
  return {row, stars, trophies: trophiesOf(row, stars)};
}
const box = () => document.getElementById('duelBox');
const onDuelPage = () => location.hash === '#duel';

async function show(){
  if(duel || (wait && document.querySelector('.duel-spin'))) return;
  const b = box(); if(!b) return;
  const esc = ctx.esc;
  b.innerHTML = '<p>Loading…</p>';
  if(!Cloud){ b.innerHTML = '<h1>⚔ Python Duel</h1><p>Duels need sign-in, which is not available here.</p>'; return }
  if(!Cloud.ready) return;    // index.html calls show() again once sign-in is known
  if(!Cloud.user){ b.innerHTML = '<h1>⚔ Python Duel</h1><p>Sign in and join your class to duel your classmates.</p><a class="btn primary" href="../?next=python">Sign in</a>'; return }
  const code = Cloud.profile && Cloud.profile.classCode;
  if(!code){ b.innerHTML = '<h1>⚔ Python Duel</h1><p>Join your class first. Duels are between classmates.</p><a class="btn primary" href="../?next=python">Join a class</a>'; return }
  let cls = null; try { cls = await Cloud.restGet('classes/' + code) } catch(e){ console.error(e) }
  if(!onDuelPage()) return;
  if(!cls){ b.innerHTML = '<h1>⚔ Python Duel</h1><p>Could not reach your class right now. Check your connection and try again.</p>'; return }
  const pend = store.get();
  if(pend && pend.code === code && await resume(pend)) return;
  if(!onDuelPage()) return;
  if(!cls.duels){ b.innerHTML = '<h1>⚔ Python Duel</h1><p>Your teacher has not turned on Duels for your class yet. Ask your teacher! Meanwhile, keep earning stars: every 10 stars in the Coding Academy gives you a Duel trophy.</p>'; return }
  let me; try { me = await myRow(code) } catch(e){ console.error(e); b.innerHTML = '<h1>⚔ Python Duel</h1><p>Duels are not ready right now. Try again later.</p>'; return }
  if(!onDuelPage()) return;
  b.innerHTML = `<span class="lbl">${esc(Cloud.profile.className || code)} · Python Duel</span>
    <h1>⚔ Duel a classmate in Python</h1>
    <div class="duel-tro"><span class="duel-big">${TROPHY} ${me.trophies}</span><span>Duel trophies<small>${me.row.wins || 0} won · ${me.row.losses || 0} lost · ${me.row.ties || 0} tied</small></span></div>
    <ul class="duel-list">
      <li>You and a classmate get the <b>same new temple</b> and <b>2 minutes</b>.</li>
      <li>Each of you puts in <b>1 trophy</b>. The program with the <b>fewest lines of code</b> wins both. Same number of lines? The faster one wins.</li>
      <li>Solved it? Keep making it shorter until time runs out, or press <b>I'm done</b>. If nobody solves it, you both get your trophy back.</li>
      <li>Duel trophies are shared with the Coding Academy Duel. They never change your stars, points or grade.</li>
    </ul>
    <div class="duel-acts" id="duelActs"></div><p class="duel-err" id="duelErr" role="alert"></p>`;
  const acts = document.getElementById('duelActs'), err = document.getElementById('duelErr');
  const btn = (t, cls2, fn) => { const x = ctx.h('button', 'btn ' + cls2, t); x.onclick = fn; acts.append(x); return x };
  if(me.trophies > 0) btn('⚔ Find an opponent', 'primary', () => find(code));
  else if(freeReady(me.row)) btn('Get your free trophy', 'primary', async e => { e.target.disabled = true;
    try { await rowRef(code, Cloud.user.uid).update({free: FV().increment(1), lastFree: FV().serverTimestamp(), updatedAt: FV().serverTimestamp()}); show() }
    catch(x){ console.error(x); e.target.disabled = false; err.textContent = 'Could not get the free trophy right now. Try again later.' } });
  else err.textContent = 'You are out of trophies. Earn more stars for a trophy, or come back tomorrow for a free one.';
  btn('Duel scoreboard', '', () => scoreboard(code));
  btn('← Lessons', '', () => { location.hash = '' });
}

async function find(code){
  const err = document.getElementById('duelErr'); document.querySelectorAll('#duelActs button').forEach(x => x.disabled = true);
  if(err) err.textContent = 'Looking for a classmate…';
  try { if(await tryJoin(code)) return; await createWaiting(code) }
  catch(e){ console.error(e); if(err) err.textContent = 'Could not start a duel (' + (e.code || e.message) + '). Try again.'; document.querySelectorAll('#duelActs button').forEach(x => x.disabled = false) }
}
async function tryJoin(code, skipId){
  const me = Cloud.user.uid, snap = await col(code).where('state', '==', 'waiting').get(), now = Date.now();
  const open = snap.docs.filter(d => isPy(d) && d.id !== skipId && d.data().players[0] !== me);
  for(const d of open) if(now - tsMs(d.data().createdAt) > DUEL_STALE) d.ref.delete().catch(() => {});
  const fresh = open.filter(d => now - tsMs(d.data().createdAt) <= DUEL_STALE).sort((a, b) => a.id < b.id ? -1 : 1);
  for(const d of fresh){
    try {
      await Cloud.db.runTransaction(async tx => {
        const s = await tx.get(d.ref), x = s.exists && s.data();
        if(!x || x.state !== 'waiting' || x.players.length !== 1) throw Object.assign(new Error('taken'), {taken: true});
        tx.update(d.ref, {players: [...x.players, me], state: 'playing', startedAt: FV().serverTimestamp(), ['names.' + me]: short(), ['stake.' + me]: true});
        tx.update(rowRef(code, me), {name: short(), net: FV().increment(-1), lastDuel: d.id, updatedAt: FV().serverTimestamp()});
      });
      start(code, d.id, Date.now()); return true;
    } catch(e){ if(!e.taken) console.error(e) }
  }
  return false;
}
async function createWaiting(code){
  const me = Cloud.user.uid, ref = col(code).doc();
  await ref.set({level: 'medium', seed: -(1 + Math.floor(Math.random() * 2147483646)), state: 'waiting', players: [me], names: {[me]: short()},
    createdAt: FV().serverTimestamp(), r: {}, done: {}, stake: {}, settled: {}});
  store.set({code, id: ref.id, waiting: true});
  const b = box();
  if(b) b.innerHTML = '<h1>⚔ Waiting for a classmate…</h1><div class="duel-spin" aria-hidden="true"></div><p>Tell a classmate to open <b>Python Quest → ⚔ Duel</b> and press <b>Find an opponent</b>. The duel starts as soon as someone joins.</p><div class="duel-acts"><button class="btn" id="duelCancel">Cancel</button></div>';
  const w = wait = {code, id: ref.id};
  const stopWait = () => { if(w.stop) w.stop(); clearInterval(w.beat); clearInterval(w.merge); window.removeEventListener('pagehide', w.leave); if(wait === w) wait = null };
  w.cancel = async () => { stopWait(); store.clear(); await ref.delete().catch(() => {}) };
  w.leave = () => { ref.delete().catch(() => {}) };
  window.addEventListener('pagehide', w.leave);
  const c = document.getElementById('duelCancel'); if(c) c.onclick = async () => { await w.cancel(); show() };
  w.stop = ref.onSnapshot(s => {
    if(!s.exists){ if(wait === w){ stopWait(); store.clear(); if(onDuelPage()) show() } return }
    if(s.data().state !== 'playing') return;
    stopWait();
    const bt = Cloud.db.batch();
    bt.update(ref, {['stake.' + me]: true});
    bt.update(rowRef(code, me), {name: short(), net: FV().increment(-1), lastDuel: ref.id, updatedAt: FV().serverTimestamp()});
    bt.commit().catch(e => console.error('Stake not saved', e));
    start(code, ref.id, Date.now());
  }, e => console.error(e));
  w.beat = setInterval(() => ref.update({createdAt: FV().serverTimestamp()}).catch(() => {}), 45000);
  w.merge = setInterval(async () => {
    if(wait !== w) return;
    const snap = await col(code).where('state', '==', 'waiting').get().catch(() => null); if(!snap || wait !== w) return;
    const other = snap.docs.find(d => isPy(d) && d.id < ref.id && d.data().players[0] !== me && Date.now() - tsMs(d.data().createdAt) <= DUEL_STALE);
    if(!other) return;
    try { await ref.delete() } catch(e){ return }
    stopWait(); store.clear();
    if(!(await tryJoin(code, ref.id).catch(() => false))) createWaiting(code);
  }, 12000);
}
function leave(){
  if(wait) wait.cancel();
  if(duel){ if(duel.stop) duel.stop(); clearInterval(duel.timer); clearTimeout(duel.endTimer); duel = null; ctx.duelBar(null) }
}
async function resume(p){
  if(p.waiting){ store.clear(); col(p.code).doc(p.id).delete().catch(() => {}); return false }
  let s; try { s = await col(p.code).doc(p.id).get() } catch(e){ return false }
  if(!s.exists){ store.clear(); return false }
  const x = s.data(), me = Cloud.user.uid;
  if(x.state !== 'playing' || !x.players.includes(me) || (x.settled || {})[me]){ store.clear(); return false }
  start(p.code, p.id, p.localStart || Date.now()); return true;
}
function start(code, id, localStart){
  const me = Cloud.user.uid;
  store.set({code, id, localStart});
  if(!onDuelPage()) history.replaceState(null, '', '#duel');
  const d = duel = {code, id, me, data: null, localStart, best: null, done: false, ending: false};
  d.stop = col(code).doc(id).onSnapshot(s => { if(duel !== d || !s.exists) return; d.data = s.data(); onData(d) }, e => console.error(e));
  d.timer = setInterval(() => tick(d), 250);
}
function onData(d){
  const x = d.data, me = d.me, esc = ctx.esc;
  if(!d.puzzle){
    d.puzzle = puzzle(x.seed); d.best = (x.r || {})[me] || null; d.done = !!(x.done || {})[me];
    ctx.openDuel(d.puzzle);
    ctx.duelBar({clock: '2:00', opp: 'Waiting for your opponent…', best: bestText(d), done: () => doneBtn(d), frozen: d.done});
  }
  const op = x.players.find(u => u !== me), oname = op ? (x.names || {})[op] || 'Your opponent' : 'Your opponent', or = op && (x.r || {})[op], od = op && (x.done || {})[op];
  ctx.duelBar({opp: `<b>${esc(oname)}</b>: ${or ? `solved with <b>${or.blocks}</b> line${or.blocks === 1 ? '' : 's'}` : 'not solved yet'}${od ? ' · done' : ''}`});
  if((x.done || {})[me] && od) end(d);
}
const bestText = d => d.best ? `Your best: <b>${d.best.blocks}</b> line${d.best.blocks === 1 ? '' : 's'} at ${mmss(d.best.ms)}` : '';
function tick(d){
  if(duel !== d) return;
  const left = d.localStart + DUEL_SECONDS * 1000 - Date.now();
  ctx.duelBar({clock: mmss(left), low: left <= 30000});
  if(left <= 0) end(d);
}
// index.html calls this when a duel run reaches the door.
function solved(lines){
  const d = duel; if(!d || d.done || d.ending) return null;
  const ms = Date.now() - d.localStart;
  if(ms > DUEL_SECONDS * 1000) return 'Time is up, so this solve does not count.';
  if(d.best && lines >= d.best.blocks) return `Solved with ${lines} lines. Your best is still ${d.best.blocks}. Fewer lines would beat it.`;
  d.best = {blocks: lines, ms}; ctx.duelBar({best: bestText(d)});
  col(d.code).doc(d.id).update({['r.' + d.me]: {blocks: lines, ms}}).catch(e => { console.error(e); ctx.say('fail', 'Your solve could not be saved. Check your connection and run it again.') });
  return `Solved with ${lines} line${lines === 1 ? '' : 's'}! That counts. Make it shorter to beat it, or press I'm done.`;
}
function doneBtn(d){
  if(d.done) return;
  if(!d.best && !confirm('You have not solved it yet. Stop now and give up this duel?')) return;
  d.done = true; ctx.duelBar({frozen: true});
  col(d.code).doc(d.id).update({['done.' + d.me]: true}).catch(e => console.error(e));
}
async function end(d){
  if(d.ending || duel !== d) return; d.ending = true;
  clearInterval(d.timer); ctx.duelBar({frozen: true, doneText: 'Checking the results…'});
  const x0 = d.data || {}, bothDone = x0.done && x0.players && x0.players.every(u => x0.done[u]);
  const waitMs = bothDone ? 0 : Math.max(0, d.localStart + DUEL_CUTOFF * 1000 + 3000 - Date.now());
  if(waitMs){ const until = Date.now() + waitMs; d.endTimer = setInterval(() => ctx.duelBar({doneText: 'Time is up! Results in ' + mmss(until - Date.now()) + '…'}), 500);
    await new Promise(r => setTimeout(r, waitMs)); clearInterval(d.endTimer) }
  if(duel !== d) return;
  let x = x0;
  try { const s = await col(d.code).doc(d.id).get({source: 'server'}); if(s.exists) x = s.data() } catch(e){ console.error(e) }
  const out = outcome(x, d.me), gain = {win: 2, tie: 1, loss: 0}[out];
  let saved = false;
  if((x.stake || {})[d.me] && !(x.settled || {})[d.me]){
    const b = Cloud.db.batch();
    b.update(col(d.code).doc(d.id), {['settled.' + d.me]: true});
    b.update(rowRef(d.code, d.me), {name: short(), net: FV().increment(gain), played: FV().increment(1),
      wins: FV().increment(out === 'win' ? 1 : 0), losses: FV().increment(out === 'loss' ? 1 : 0), ties: FV().increment(out === 'tie' ? 1 : 0),
      lastDuel: d.id, updatedAt: FV().serverTimestamp()});
    try { await b.commit(); saved = true } catch(e){ console.error('Could not settle the duel', e) }
    if(saved) col(d.code).doc(d.id).get({source: 'server'}).then(s => { const y = s.exists && s.data(); if(y && y.players.every(u => (y.settled || {})[u])) return s.ref.delete() }).catch(() => {});
  }
  store.clear();
  if(d.stop) d.stop(); duel = null;
  result(x, d, out, (x.stake || {})[d.me], saved);
}
function outcome(x, me){
  const op = (x.players || []).find(u => u !== me), r = x.r || {}, a = r[me], b = op ? r[op] : null;
  if(!a && !b) return 'tie'; if(a && !b) return 'win'; if(!a && b) return 'loss';
  if(a.blocks !== b.blocks) return a.blocks < b.blocks ? 'win' : 'loss';
  if(a.ms !== b.ms) return a.ms < b.ms ? 'win' : 'loss';
  return 'tie';
}
function result(x, d, out, staked, saved){
  const esc = ctx.esc, op = x.players.find(u => u !== d.me), oname = (x.names || {})[op] || 'Your opponent', r = x.r || {};
  const line = (who, res) => `<tr><td>${esc(who)}</td><td class="n">${res ? res.blocks + ' lines' : 'not solved'}</td><td class="n">${res ? mmss(res.ms) : '–'}</td></tr>`;
  const none = !r[d.me] && !r[op];
  const title = out === 'win' ? 'You won! 🏆' : out === 'loss' ? 'You lost this one' : none ? 'Nobody solved it' : 'It\'s a tie';
  const tro = !staked ? 'Your trophy was not put in, so your trophies did not change.'
    : out === 'win' ? `You won ${esc(oname)}'s trophy and got yours back (+1 ${TROPHY}).`
    : out === 'loss' ? `${esc(oname)} took your trophy (−1 ${TROPHY}). Win it back in the next duel!` : 'You got your trophy back.';
  ctx.duelBar(null);
  ctx.modal(title, `<table class="lb"><thead><tr><th>Player</th><th class="n">Program</th><th class="n">Time</th></tr></thead><tbody>${line('You', r[d.me])}${line(oname, r[op])}</tbody></table>
    <p style="margin-top:12px">${tro}${staked && !saved ? ' (Your trophies could not be saved right now.)' : ''}</p>
    <p style="font-size:14px">Our own solution used ${d.puzzle ? d.puzzle.par : '?'} lines:</p><pre class="duel-sol">${esc(d.puzzle ? d.puzzle.sol : '')}</pre>`,
    out === 'win' ? 'win' : out === 'loss' ? 'lose' : null);
}
function scoreboard(code){
  const me = Cloud.user.uid, p = Cloud.profile || {}, esc = ctx.esc;
  ctx.modal('Duel scoreboard: ' + esc(p.className || code), '<div class="lbwrap" id="dlbBox"><p>Loading…</p></div><p style="margin-top:10px;font-size:14px">Updates live. Everyone starts with 3 trophies and gets 1 more for every 10 Coding Academy stars.</p>', null, () => { if(boardStop){ boardStop(); boardStop = null } });
  if(boardStop) boardStop();
  let board = null, rows = null;
  const draw = () => {
    const b = document.getElementById('dlbBox'); if(!b){ if(boardStop){ boardStop(); boardStop = null } return } if(!board || !rows) return;
    const by = {};
    board.forEach(x => { by[x.uid] = {uid: x.uid, name: x.name, stars: x.stars || 0} });
    rows.forEach(x => { by[x.uid] = {...(by[x.uid] || {uid: x.uid, stars: 0}), ...x, name: x.name || (by[x.uid] || {}).name} });
    const list = Object.values(by).map(x => ({...x, trophies: trophiesOf(x, x.stars), wins: x.wins || 0, losses: x.losses || 0, ties: x.ties || 0}))
      .sort((a, c) => c.trophies - a.trophies || c.wins - a.wins || String(a.name).localeCompare(String(c.name)));
    let place = 0, prev = null;
    b.innerHTML = '<table class="lb"><thead><tr><th>#</th><th>Student</th><th class="n">Trophies</th><th class="n">W-L-T</th></tr></thead><tbody>' + list.map((x, i) => {
      if(x.trophies !== prev){ place = i + 1; prev = x.trophies }
      return `<tr class="${x.uid === me ? 'me' : ''}"><td>${place}</td><td>${esc(x.uid === me ? 'You' : x.name || 'Student')}</td><td class="n">${x.trophies} ${TROPHY}</td><td class="n">${x.wins}-${x.losses}-${x.ties}</td></tr>` }).join('') + '</tbody></table>';
  };
  const cref = Cloud.db.collection('classes').doc(code);
  const a = cref.collection('board').onSnapshot(s => { board = s.docs.map(x => ({uid: x.id, ...x.data()})); draw() }, e => { console.error(e); board = []; draw() });
  const b = cref.collection('duelBoard').onSnapshot(s => { rows = s.docs.map(x => ({uid: x.id, ...x.data()})); draw() }, e => { console.error(e); rows = []; draw() });
  boardStop = () => { a(); b() };
}

window.PQDuel = {puzzle, init(c){ ctx = c; Cloud = window.Cloud }, show, leave, solved, active: () => !!duel};
if(typeof module !== 'undefined') module.exports = window.PQDuel;
})();
