// Digital Citizenship lesson missions (Kevin 2026-12-21, like the Rover Coding missions in academy/missions.js).
// Every lesson is a story mission in Netville, a made-up town where everyone lives online and off. Each solved challenge
// walks Scout (a small yellow helper robot) one stop closer to the mission's place; solving all 12 challenges completes the
// mission and earns its medal. The medal color comes from the lesson's stars: gold = every challenge right on the first
// try, silver = 30 or more of 36 stars, bronze = finished. Progress comes from the normal stars, so nothing new is saved.
// All places, people and stories are original CyberTeaches writing.
(function(DCT){
  if(!DCT) return;
  const M = {
    '1.1': {name: 'Welcome to Netville', place: 'Town Hall', icon: '🏛️', badge: 'Netville Citizen',
      brief: 'The mayor of Netville is looking for new Net Scouts. Each challenge you solve walks you closer to Town Hall, where you take the Safe, Kind, True pledge.'},
    '1.2': {name: 'Clean Up the Trail', place: 'Footprint Park', icon: '👣', badge: 'Trail Keeper',
      brief: 'Footprint Park shows every post people ever made as footprints on the path. Help Netville kids leave a trail they will be proud of.'},
    '1.3': {name: 'Fix the Clock Tower', place: 'Clock Tower', icon: '🕰️', badge: 'Time Balancer',
      brief: 'The town clock is stuck on "just one more video." Build a balanced day, challenge by challenge, to get it ticking again.'},
    '1.4': {name: 'Design a Safe Profile', place: 'Avatar Studio', icon: '🎭', badge: 'Identity Designer',
      brief: 'A new student wants a profile that shows who they are without giving away private details. Meet them at the Avatar Studio.'},
    '2.1': {name: 'Guard the Vault', place: 'Info Vault', icon: '🗄️', badge: 'Vault Guard',
      brief: 'The Netville Info Vault is full of personal details. Decide what stays locked and what is safe to show before the doors open.'},
    '2.2': {name: 'Forge a Master Key', place: 'Key Forge', icon: '🔑', badge: 'Key Smith',
      brief: 'Weak passwords keep breaking at the Key Forge. Collect the parts of a strong passphrase and a 2-step login code.'},
    '2.3': {name: 'Phish Patrol', place: 'Harbor', icon: '🎣', badge: 'Phish Spotter',
      brief: 'A boat full of fishy messages just docked at the harbor. Spot every scam before it reaches the town.'},
    '2.4': {name: 'Safe Play at the Arcade', place: 'Game Arcade', icon: '🕹️', badge: 'Arcade Guardian',
      brief: 'Players at the arcade are getting strange friend requests and "free coin" offers. Help them play safe and know when to get help.'},
    '2.5': {name: 'Tune the Settings Station', place: 'Settings Station', icon: '⚙️', badge: 'Permission Pro',
      brief: 'Apps all over Netville are asking for the camera, the microphone and your location. Switch off what they do not need.'},
    '3.1': {name: 'Calm the Storm', place: 'Kindness Square', icon: '⛈️', badge: 'Storm Spotter',
      brief: 'Mean messages are swirling over Kindness Square like a storm. Learn to tell joking, conflict and bullying apart.'},
    '3.2': {name: 'Stand Up at the Skate Park', place: 'Skate Park', icon: '🛹', badge: 'Upstander',
      brief: 'Someone at the skate park is being picked on online, and everyone is just watching. Find safe ways to step in.'},
    '3.3': {name: 'Fix the Chat Bridge', place: 'Chat Bridge', icon: '🌉', badge: 'Tone Tuner',
      brief: 'Messages crossing the Chat Bridge keep losing their tone and starting fights. Repair it one message at a time.'},
    '3.4': {name: 'Light the Help Tower', place: 'Help Tower', icon: '🗼', badge: 'Help Signaler',
      brief: 'The Help Tower lights up whenever someone blocks, reports or tells a trusted adult. Light it up for a kid who needs help.'},
    '4.1': {name: 'Sort the Newsstand', place: 'Newsstand', icon: '📰', badge: 'Fact Finder',
      brief: 'The wind mixed up every paper at the newsstand. Sort facts, opinions and ads back into the right piles.'},
    '4.2': {name: 'Trace the Rumor', place: 'Town Library', icon: '🔍', badge: 'Source Detective',
      brief: 'A wild rumor is racing around Netville. Follow it back to its source at the Town Library before anyone else shares it.'},
    '4.3': {name: 'Catch the Fakes', place: 'Photo Museum', icon: '🖼️', badge: 'Fake Spotter',
      brief: 'Someone hung edited photos and AI fakes in the Photo Museum. Find every one before the doors open.'},
    '4.4': {name: 'Pop the Bubble', place: 'Feed Factory', icon: '🫧', badge: 'Bubble Breaker',
      brief: 'The Feed Factory only shows people more of the same. Learn how ads and algorithms work and break out of the bubble.'},
    '5.1': {name: 'Return the Lost Art', place: 'Art Gallery', icon: '🎨', badge: 'Rights Ranger',
      brief: 'Art is going missing from the gallery and showing up online without permission. Find out who owns each piece.'},
    '5.2': {name: 'Credit Where It Is Due', place: 'Book Shop', icon: '📚', badge: 'Credit Keeper',
      brief: 'The writers and artists at the Book Shop want their names back on their work. Give credit the right way.'},
    '5.3': {name: 'Train the Helper Bot', place: 'Robot Lab', icon: '🤖', badge: 'AI Ace',
      brief: 'The Robot Lab built a new AI helper. Show it how students can use AI honestly, check its answers and keep secrets safe.'},
    '5.4': {name: 'Light Up Netville', place: 'Festival Stage', icon: '📣', badge: 'Netville Champion',
      brief: 'The whole town is coming to the festival. Plan a campaign that teaches everyone one digital citizenship skill.'}
  };
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const color = L => (DCT.unitOf(L.unit) || DCT.UNITS[0]).color;
  const count = (stars, L) => ({done: L.challenges.filter(c => stars[c.key]).length, total: L.challenges.length});
  // Medal tier for a finished lesson, from its stars (null = not finished).
  function tier(stars, L){
    const n = L.challenges.length, sum = L.challenges.reduce((t, c) => t + (stars[c.key] || 0), 0);
    if(!n || L.challenges.some(c => !stars[c.key])) return null;
    return sum === n * 3 ? 'gold' : sum >= n * 2.5 ? 'silver' : 'bronze';
  }
  const TIER = {gold: ['Gold', '#E9B21B', '#B8860B'], silver: ['Silver', '#C9D1DA', '#8A96A3'], bronze: ['Bronze', '#D68A4C', '#9A5A2A']};
  // Scout: a small yellow helper robot (original drawing).
  const scout = `<svg viewBox="0 0 40 40" aria-hidden="true"><line x1="20" y1="3" x2="20" y2="9" stroke="#14212B" stroke-width="2"/><circle cx="20" cy="3" r="2.6" fill="#E9B21B"/>
    <rect x="8" y="8" width="24" height="17" rx="7" fill="#FFD23F" stroke="#14212B" stroke-width="2"/><rect x="12" y="12" width="16" height="8" rx="4" fill="#14212B"/>
    <circle cx="16.5" cy="16" r="2" fill="#7FF0E0"/><circle cx="23.5" cy="16" r="2" fill="#7FF0E0"/>
    <rect x="11" y="26" width="18" height="10" rx="4" fill="#FFD23F" stroke="#14212B" stroke-width="2"/><rect x="17" y="29" width="6" height="4" rx="1.5" fill="#3B5BDB"/></svg>`;
  function medal(L, t, size){
    const m = M[L.id] || {}, s = size || 72, tr = TIER[t || 'bronze'];
    return `<span class="dmedal${t ? '' : ' none'}" style="--mc:${color(L)};--rb:${tr[1]};--re:${tr[2]};width:${s}px;height:${Math.round(s * 1.25)}px;font-size:${Math.round(s * .5)}px" title="${esc(m.badge || '')}${t ? ' · ' + tr[0] : ''}">
      <i class="rib l"></i><i class="rib r"></i><b>${m.icon || '⭐'}</b></span>`;
  }
  function track(L, done, total, from){
    const pct = x => total ? 6 + x / total * 88 : 0, at = from == null ? done : from;
    const stops = Array.from({length: total}, (_, i) => `<i class="dstop${i < done ? ' on' : ''}" style="left:${pct(i + 1)}%"></i>`).join('');
    return `<div class="dtrack"><div class="droad"><b class="dfill" style="width:${pct(at)}%" data-to="${pct(done)}"></b>${stops}
      <span class="dscout" style="left:${pct(at)}%" data-to="${pct(done)}">${scout}</span></div>
      <span class="dplace${done === total ? ' got' : ''}" style="--mc:${color(L)}" title="${esc(M[L.id].place)}">${M[L.id].icon}</span></div>`;
  }
  function animate(root){
    (root || document).querySelectorAll('.dtrack [data-to]').forEach(el => requestAnimationFrame(() => requestAnimationFrame(() => {
      if(el.classList.contains('dfill')) el.style.width = el.dataset.to + '%'; else el.style.left = el.dataset.to + '%' })));
  }
  // The strip above each challenge. from = solved count before the last answer (to animate one step).
  function strip(stars, L, from){
    const m = M[L.id]; if(!m) return '';
    const c = count(stars, L), left = c.total - c.done;
    return `<div class="dmission${c.done === c.total ? ' won' : ''}" style="--mc:${color(L)}"><div class="dmhead"><span class="dtag">🧭 Mission</span><b>${esc(m.name)}</b>
      <span class="dleft">${left ? `${left} ${left === 1 ? 'challenge' : 'challenges'} to the ${esc(m.place)}` : `Mission complete: ${esc(m.badge)} medal earned`}</span></div>${track(L, c.done, c.total, from)}</div>`;
  }
  function briefing(stars, L){
    const m = M[L.id]; if(!m) return '';
    return `<div class="dbrief" style="--mc:${color(L)}"><span class="dbicon">${m.icon}</span><div><span class="dtag">🧭 Your mission</span><b class="dbname">${esc(m.name)}</b><p>${esc(m.brief)}</p>
      ${track(L, count(stars, L).done, L.challenges.length)}</div></div>`;
  }
  // Lesson done page: the "Mission complete" scene with the medal.
  function complete(stars, L){
    const m = M[L.id], t = tier(stars, L); if(!m || !t) return '';
    const conf = Array.from({length: 18}, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 6) * .12}s;background:${['#E9B21B', color(L), '#8FE3D9', '#C2417A'][i % 4]}"></i>`).join('');
    const tip = t === 'gold' ? 'Every challenge right on the first try. Amazing!' : `Want ${t === 'silver' ? 'gold' : 'a better medal'}? Replay the challenges you missed on the first try.`;
    return `<div class="dmdone" style="--mc:${color(L)}"><div class="dconf" aria-hidden="true">${conf}</div><span class="dtag">🧭 Mission complete!</span><h3>${esc(m.name)}</h3>
      <div class="dscene"><span class="dsplace">${m.icon}</span><span class="dsscout">${scout}</span></div>
      <div class="dearn">${medal(L, t, 76)}<p>You reached the <b>${esc(m.place)}</b>!<br>New medal: <b>${esc(m.badge)}</b> (${TIER[t][0]})<br><small>${tip}</small></p></div></div>`;
  }
  const earned = stars => DCT.LESSONS.filter(L => tier(stars, L)).length;
  // Home page card linking to the medal book.
  function card(stars){
    const got = DCT.LESSONS.filter(L => tier(stars, L)), last = got.slice(-5).reverse();
    return `<a class="dmcard" href="#medals"><div class="dmrow">${last.length ? last.map(L => medal(L, tier(stars, L), 44)).join('') : medal(DCT.LESSONS[0] || {id: '1.1', unit: 1}, null, 44)}</div>
      <div><span class="label">My mission medals</span><h2>${got.length} of ${DCT.LESSONS.length} medals</h2><small class="muted">Every lesson is a mission in Netville. Finish all 12 challenges to earn its medal.</small></div><span class="btn small">Open medal book</span></a>`;
  }
  function book(stars){
    return `<div class="dbook">${DCT.UNITS.map(u => { const ls = DCT.LESSONS.filter(L => L.unit === u.u); if(!ls.length) return '';
      return `<section class="card"><h2>Unit ${u.u}: ${esc(u.title)}</h2><div class="dbgrid">${ls.map(L => { const m = M[L.id] || {}, t = tier(stars, L), c = count(stars, L);
        return `<a class="dbk${t ? ' got' : ''}" href="#L${L.id}" title="${t ? esc(m.badge) + ' (' + TIER[t][0] + ')' : 'Finish Lesson ' + L.id + ' to earn this medal'}">${medal(L, t, 58)}
          <b>${t ? esc(m.badge) : '???'}</b><small>${L.id} · ${esc(m.name)}</small><small>${t ? TIER[t][0] + ' medal' : c.done + ' of ' + c.total + ' challenges'}</small></a>` }).join('')}</div></section>` }).join('')}</div>`;
  }
  // Teacher-resource / check helper: every lesson needs a mission.
  const missing = () => DCT.LESSONS.filter(L => !M[L.id]).map(L => L.id);
  DCT.MISSIONS = M;
  DCT.Missions = {count, tier, medal, strip, briefing, complete, card, book, animate, earned, missing, TIER};
})(window.DCT);
