// CyberPals: the collectible creatures of the Digital Citizenship Classroom Edition (Kevin 2026-12-18).
// Every creature is an original CyberTeaches design drawn here as SVG (no outside art). 12 species x 5 colors, plus a rare
// gold "shiny" of each. A baby hatches from the lesson egg; it evolves at the end of a unit or when the class meets a
// Class Quest goal. Shared by the course page, the Teacher Dashboard and the preview page.
(function(root){
  const DCT = root.DCT = root.DCT || {};
  const P = DCT.PALS = DCT.PALS || {};

  // power types a pal can use once per lesson
  P.POWERS = {
    hint:   {name: 'Hint', icon: '💡', text: 'Shows a hint for one challenge.'},
    sniff:  {name: 'Sniff out', icon: '👃', text: 'Takes away one wrong answer.'},
    shield: {name: 'Shield', icon: '🛡️', text: 'One wrong try does not lower your stars.'},
    voice:  {name: 'Read aloud', icon: '🔊', text: 'Reads the challenge out loud.'},
    spot:   {name: 'Spotlight', icon: '🔦', text: 'Lights up the key words in a challenge.'},
    luck:   {name: 'Shiny luck', icon: '🍀', text: 'Makes this lesson\'s egg 3 times more likely to hatch shiny.'}
  };
  // [key, baby name, evolved name, power, one-line description]
  P.SPECIES = [
    ['lockit',   'Lockit',    'Vaultor',     'shield', 'A padlock bunny that guards your secrets.'],
    ['hootbyte', 'Hootbyte',  'Professowl',  'hint',   'A wise owl who has read every help page.'],
    ['sniffox',  'Sniffox',   'Sleuthfox',   'sniff',  'A fox with a nose for fake messages.'],
    ['pingo',    'Pingo',     'Pingolord',   'spot',   'A penguin with a Wi-Fi antenna that finds the important words.'],
    ['puffle',   'Cloudle',   'Stormcloudle','luck',   'A fluffy cloud that floats above your files.'],
    ['pixi',     'Pixi',      'Pixelion',    'sniff',  'A pixel kitten made of tiny squares.'],
    ['glowbug',  'Glowbug',   'Lumibeetle',  'spot',   'A firefly whose light shows the way.'],
    ['shellwall','Shellwall', 'Fortortoise', 'shield', 'A turtle with a firewall shell.'],
    ['echo',     'Echo',      'Echolyte',    'voice',  'A parrot that repeats things kindly.'],
    ['sparky',   'Sparky',    'Voltdrake',   'luck',   'A tiny dragon full of creative sparks.'],
    ['mossbit',  'Mossbit',   'Bloomwarden', 'hint',   'A leaf sprite that grows good ideas.'],
    ['bloop',    'Bloop',     'Jellyking',   'voice',  'A jellyfish that floats on the data stream.']
  ].map(([key, name, evo, power, blurb], i) => ({key, name, evo, power, blurb, n: i + 1}));
  P.get = key => P.SPECIES.find(s => s.key === key);

  // colors and how often each hatches (weights). Gold "shiny" is a separate 1-in-25 roll.
  P.COLORS = {
    blue:   {name: 'Blue',   main: '#4C8DF6', w: 30},
    green:  {name: 'Green',  main: '#34C27A', w: 28},
    orange: {name: 'Orange', main: '#F59A3C', w: 20},
    red:    {name: 'Red',    main: '#EF5A5A', w: 13},
    purple: {name: 'Purple', main: '#9B6BF2', w: 9},
    gold:   {name: 'Shiny gold', main: '#F2C230', w: 0}
  };
  P.SHINY = 1 / 25;

  // ---------- random hatch ----------
  // Collect-them-all rule: while you are missing a species, the egg always hatches one you do not have yet, so 12 lessons
  // finish the book. After that, any species in a random color (new colors are the fun part).
  P.roll = (owned, rnd = Math.random, luck = 1) => {
    const have = new Set((owned || []).map(p => p.s));
    const missing = P.SPECIES.filter(s => !have.has(s.key));
    const pool = missing.length ? missing : P.SPECIES;
    const s = pool[Math.floor(rnd() * pool.length)].key;
    let c;
    if (rnd() < P.SHINY * luck) c = 'gold';
    else { const cs = Object.entries(P.COLORS).filter(([, v]) => v.w), tot = cs.reduce((t, [, v]) => t + v.w, 0); let r = rnd() * tot;
      c = cs.find(([, v]) => (r -= v.w) < 0)[0] }
    return {s, c};
  };

  // ---------- Class Quest ----------
  // Each unit has a class goal: pals the whole class gathers together in that unit's lessons. The amounts grow with the
  // number of students playing, so a small class and a big class both can finish. When the goal is met, every pal that
  // matches a goal (any lesson) evolves in every student's book.
  P.QUESTS = {
    1: [{s: 'hootbyte'}, {s: 'lockit'}, {c: 'purple'}, {c: 'red'}],
    2: [{s: 'sniffox'}, {s: 'shellwall'}, {c: 'purple'}, {c: 'orange'}],
    3: [{s: 'echo'}, {s: 'puffle'}, {c: 'red'}, {c: 'purple'}],
    4: [{s: 'glowbug'}, {s: 'pingo'}, {c: 'purple'}, {c: 'green'}],
    5: [{s: 'sparky'}, {s: 'mossbit'}, {c: 'red'}, {c: 'purple'}]
  };
  P.goalMatch = (g, p) => (!g.s || g.s === p.s) && (!g.c || g.c === p.c);
  P.goalText = (g, n) => { const sp = g.s && P.get(g.s), col = g.c && P.COLORS[g.c].name.toLowerCase();
    return sp ? `${n} ${col ? col + ' ' : ''}${sp.name}${n === 1 ? '' : 's'}` : `${n} ${col} pal${n === 1 ? '' : 's'} (any kind)` };
  // How many of a goal the class needs: about half of what the class should hatch on average.
  P.need = (g, players, lessons) => {
    const hatches = Math.max(1, players) * lessons, tot = Object.values(P.COLORS).reduce((t, v) => t + v.w, 0);
    const rate = (g.s ? 1 / P.SPECIES.length : 1) * (g.c ? P.COLORS[g.c].w / tot : 1);
    return Math.max(1, Math.round(hatches * rate * .5));
  };
  // rows = [{pals: [{s, c, l}]}] for the class; unitLessons = the unit's lesson ids.
  P.quest = (u, rows, unitLessons) => {
    const ids = new Set(unitLessons), players = rows.filter(r => (r.pals || []).length).length;
    const inUnit = rows.flatMap(r => (r.pals || []).filter(p => ids.has(p.l)));
    const goals = (P.QUESTS[u] || []).map(g => { const need = P.need(g, players, ids.size), have = inUnit.filter(p => P.goalMatch(g, p)).length;
      return {...g, need, have: Math.min(have, need), text: P.goalText(g, need), done: have >= need} });
    return {u, players, goals, done: players > 0 && goals.length > 0 && goals.every(g => g.done)};
  };
  // short strings for the class board: '1.1:lockit:red' (+ ':e' when evolved)
  P.pack = p => [p.l, p.s, p.c].join(':') + (p.evo ? ':e' : '');
  P.unpack = t => { const [l, s, c, e] = String(t).split(':'); return P.get(s) && P.COLORS[c] ? {l, s, c, evo: e === 'e'} : null };

  // ---------- drawing ----------
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
  const pal = c => { const m = (P.COLORS[c] || P.COLORS.blue).main; return {m, d: mix(m, '#1A1033', .38), l: mix(m, '#FFFFFF', .55), xl: mix(m, '#FFFFFF', .82)} };
  const OUT = '#26203A';   // outline
  const st = `stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const eye = (x, y, r = 7, look = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${st}/><circle cx="${x + look}" cy="${y + 1}" r="${r * .58}" fill="${OUT}"/><circle cx="${x + look - r * .25}" cy="${y - r * .2}" r="${r * .22}" fill="#fff"/>`;
  const eyes = (x1, x2, y, r) => eye(x1, y, r) + eye(x2, y, r);
  const blush = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="3" fill="#FF8FA8" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="3" fill="#FF8FA8" opacity=".7"/>`;
  const smile = (x, y, w = 6) => `<path d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y}" fill="none" ${st}/>`;
  const feet = (y, c, x1 = 46, x2 = 74) => `<ellipse cx="${x1}" cy="${y}" rx="9" ry="5" fill="${c}" ${st}/><ellipse cx="${x2}" cy="${y}" rx="9" ry="5" fill="${c}" ${st}/>`;
  const sparkle = (x, y, s = 6, f = '#FFE27A') => `<path d="M${x} ${y - s} L${x + s * .3} ${y - s * .3} L${x + s} ${y} L${x + s * .3} ${y + s * .3} L${x} ${y + s} L${x - s * .3} ${y + s * .3} L${x - s} ${y} L${x - s * .3} ${y - s * .3}Z" fill="${f}" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/>`;
  const crown = (x, y, c = '#FFD34D') => `<path d="M${x - 14} ${y + 8} L${x - 14} ${y - 4} L${x - 7} ${y + 2} L${x} ${y - 8} L${x + 7} ${y + 2} L${x + 14} ${y - 4} L${x + 14} ${y + 8}Z" fill="${c}" ${st}/><circle cx="${x}" cy="${y + 3}" r="2.6" fill="#E64980"/>`;

  // Each species: draw(colors, evolved) returns the SVG inside a 120 x 120 box. Evolved forms are bigger and add parts.
  const D = {
    lockit(k, e){
      return `${e ? `<path d="M22 62 Q4 40 16 24 Q26 44 36 50Z" fill="${k.l}" ${st}/><path d="M98 62 Q116 40 104 24 Q94 44 84 50Z" fill="${k.l}" ${st}/>` : ''}
        <path d="M42 46 V30 Q42 12 60 12 Q78 12 78 30 V46" fill="none" stroke="${OUT}" stroke-width="12" stroke-linecap="round"/>
        <path d="M42 46 V30 Q42 12 60 12 Q78 12 78 30 V46" fill="none" stroke="${e ? '#FFD34D' : '#C9D1DE'}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M30 26 Q26 6 36 4 Q44 10 42 34Z" fill="${k.m}" ${st}/><path d="M90 26 Q94 6 84 4 Q76 10 78 34Z" fill="${k.m}" ${st}/>
        <path d="M34 22 Q33 12 37 9 Q40 14 40 28Z" fill="${k.xl}"/><path d="M86 22 Q87 12 83 9 Q80 14 80 28Z" fill="${k.xl}"/>
        <rect x="26" y="40" width="68" height="62" rx="20" fill="${k.m}" ${st}/>
        <rect x="34" y="70" width="52" height="26" rx="12" fill="${k.xl}"/>
        ${eyes(47, 73, 58, 7.5)}${blush(38, 82, 68)}${smile(60, 66, 5)}
        <circle cx="60" cy="80" r="5" fill="${OUT}"/><path d="M58 82 L56 91 H64 L62 82Z" fill="${OUT}"/>
        ${feet(104, k.d)}${e ? crown(60, 2) : ''}`;
    },
    hootbyte(k, e){
      return `<path d="M30 30 L26 8 L46 24Z" fill="${k.d}" ${st}/><path d="M90 30 L94 8 L74 24Z" fill="${k.d}" ${st}/>
        <ellipse cx="60" cy="64" rx="36" ry="42" fill="${k.m}" ${st}/>
        <path d="M26 60 Q12 80 30 96 Q34 78 32 62Z" fill="${k.d}" ${st}/><path d="M94 60 Q108 80 90 96 Q86 78 88 62Z" fill="${k.d}" ${st}/>
        <ellipse cx="60" cy="80" rx="20" ry="22" fill="${k.xl}"/>
        <path d="M50 74 l5 5 l5 -5 l5 5 l5 -5 M50 86 l5 5 l5 -5 l5 5 l5 -5" fill="none" stroke="${k.l}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="45" cy="46" r="13" fill="${k.xl}" ${st}/><circle cx="75" cy="46" r="13" fill="${k.xl}" ${st}/>
        ${eyes(45, 75, 46, 8)}<path d="M55 56 L65 56 L60 65Z" fill="#F5A524" ${st}/>${feet(106, '#F5A524', 50, 70)}
        ${e ? `<path d="M30 24 L60 10 L90 24 L60 36Z" fill="#2B2F4A" ${st}/><path d="M42 30 V40 Q60 48 78 40 V30" fill="#2B2F4A" ${st}/><path d="M90 24 V40" stroke="#34C27A" stroke-width="3"/><circle cx="90" cy="42" r="3.5" fill="#34C27A"/>
          <rect x="72" y="84" width="26" height="18" rx="2" fill="#FFF" ${st}/><path d="M85 84 V102" ${st}/>` : ''}`;
    },
    sniffox(k, e){
      return `${e ? `<path d="M86 86 Q118 70 112 40 Q100 60 84 70Z" fill="${k.m}" ${st}/><path d="M86 94 Q122 96 118 64 Q104 84 84 82Z" fill="${k.m}" ${st}/>` : ''}
        <path d="M84 92 Q116 88 110 56 Q96 74 82 76Z" fill="${k.m}" ${st}/><path d="M110 56 Q114 66 106 72 Q104 62 110 56Z" fill="#fff"/>
        <path d="M30 40 L22 6 L52 30Z" fill="${k.m}" ${st}/><path d="M90 40 L98 6 L68 30Z" fill="${k.m}" ${st}/>
        <path d="M31 32 L27 14 L44 28Z" fill="${k.xl}"/><path d="M89 32 L93 14 L76 28Z" fill="${k.xl}"/>
        <ellipse cx="60" cy="78" rx="26" ry="26" fill="${k.m}" ${st}/><ellipse cx="60" cy="84" rx="14" ry="16" fill="#fff"/>
        <path d="M24 46 Q60 18 96 46 Q96 70 60 74 Q24 70 24 46Z" fill="${k.m}" ${st}/>
        <path d="M40 60 Q60 80 80 60 Q72 72 60 74 Q48 72 40 60Z" fill="#fff"/>
        ${eyes(46, 74, 50, 6.5)}<ellipse cx="60" cy="62" rx="4.5" ry="3.5" fill="${OUT}"/>${smile(60, 66, 4)}${feet(104, k.d, 48, 72)}
        ${e ? `<path d="M34 34 Q60 14 86 34 L82 26 Q60 10 38 26Z" fill="#8A5A2B" ${st}/><path d="M28 34 H92" ${st}/>` : `<circle cx="24" cy="88" r="9" fill="#DFF3FF" ${st}/><path d="M30 95 L38 103" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`}`;
    },
    pingo(k, e){
      return `<path d="M60 20 V8" ${st}/><circle cx="60" cy="6" r="4" fill="#FFD34D" ${st}/>
        <path d="M50 12 Q60 2 70 12 M44 6 Q60 -8 76 6" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round" opacity="${e ? 1 : .5}"/>
        <ellipse cx="60" cy="62" rx="34" ry="44" fill="${k.d}" ${st}/>
        <path d="M27 58 Q12 74 22 88 Q30 76 30 64Z" fill="${k.d}" ${st}/><path d="M93 58 Q108 74 98 88 Q90 76 90 64Z" fill="${k.d}" ${st}/>
        <ellipse cx="60" cy="72" rx="24" ry="32" fill="${k.xl}"/><path d="M36 40 Q60 22 84 40 Q84 52 60 52 Q36 52 36 40Z" fill="${k.l}"/>
        ${eyes(49, 71, 44, 7)}<path d="M54 54 L66 54 L60 62Z" fill="#F5A524" ${st}/>${blush(40, 80, 56)}${feet(106, '#F5A524', 48, 72)}
        ${e ? `<path d="M28 60 Q16 104 40 104 L32 66Z" fill="#E64980" ${st}/><path d="M92 60 Q104 104 80 104 L88 66Z" fill="#E64980" ${st}/>${crown(60, 18)}` : ''}`;
    },
    puffle(k, e){
      const body = `<path d="M24 82 Q8 80 12 64 Q14 50 30 52 Q30 30 52 30 Q62 14 80 26 Q100 26 98 48 Q114 52 110 70 Q108 84 92 84 Z" fill="${k.l}" ${st}/>`;
      return `${e ? `<path d="M14 54 Q60 -8 106 54" fill="none" stroke="#EF5A5A" stroke-width="5"/><path d="M20 56 Q60 4 100 56" fill="none" stroke="#FFD34D" stroke-width="5"/><path d="M26 58 Q60 16 94 58" fill="none" stroke="#34C27A" stroke-width="5"/>` : ''}
        ${body}<path d="M30 70 Q40 64 52 70 M70 66 Q82 60 94 68" fill="none" stroke="${k.m}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
        ${eyes(48, 74, 58, 7)}${blush(38, 84, 68)}${smile(61, 66, 5)}
        <path d="M44 96 Q40 104 44 108 Q48 104 44 96Z" fill="${k.m}" ${st}/><path d="M76 96 Q72 104 76 108 Q80 104 76 96Z" fill="${k.m}" ${st}/>
        ${e ? `<path d="M58 86 L52 100 H60 L54 116 L70 96 H62 L68 86Z" fill="#FFD34D" ${st}/>` : `<path d="M60 90 Q56 98 60 102 Q64 98 60 90Z" fill="${k.m}" ${st}/>`}`;
    },
    pixi(k, e){
      const sq = (x, y, s, f) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}" ${st}/>`;
      return `${sq(26, 18, 14, k.m)}${sq(32, 12, 8, k.m)}${sq(80, 18, 14, k.m)}${sq(80, 12, 8, k.m)}
        <rect x="22" y="30" width="76" height="56" rx="6" fill="${k.m}" ${st}/>
        <rect x="88" y="70" width="10" height="10" fill="${k.d}"/><rect x="98" y="60" width="10" height="10" fill="${k.m}" ${st}/><rect x="104" y="48" width="10" height="12" fill="${k.m}" ${st}/>
        <rect x="34" y="82" width="52" height="20" rx="4" fill="${k.m}" ${st}/>
        <rect x="40" y="44" width="12" height="14" fill="#fff" ${st}/><rect x="45" y="48" width="6" height="8" fill="${OUT}"/>
        <rect x="68" y="44" width="12" height="14" fill="#fff" ${st}/><rect x="73" y="48" width="6" height="8" fill="${OUT}"/>
        <rect x="56" y="62" width="8" height="5" fill="#FF8FA8"/><path d="M52 70 H56 V73 H64 V70 H68" fill="none" ${st}/>
        <path d="M22 58 H10 M22 64 H12 M98 58 H110 M98 64 H108" ${st}/>
        <rect x="40" y="100" width="12" height="8" fill="${k.d}" ${st}/><rect x="68" y="100" width="12" height="8" fill="${k.d}" ${st}/>
        <rect x="36" y="34" width="6" height="6" fill="${k.xl}"/>
        ${e ? `${sq(34, 0, 10, '#FFD34D')}${sq(55, -2, 10, '#FFD34D')}${sq(76, 0, 10, '#FFD34D')}<rect x="30" y="8" width="60" height="10" fill="#FFD34D" ${st}/>
          <rect x="12" y="76" width="10" height="10" fill="${k.l}" opacity=".8"/><rect x="2" y="66" width="8" height="8" fill="${k.l}" opacity=".6"/><rect x="104" y="88" width="10" height="10" fill="${k.l}" opacity=".8"/>` : ''}`;
    },
    glowbug(k, e){
      const wing = (x, rot, sz) => `<ellipse cx="${x}" cy="44" rx="${sz * .7}" ry="${sz}" fill="#E8F4FF" opacity=".85" transform="rotate(${rot} ${x} 56)" ${st}/>`;
      return `${e ? wing(28, -50, 20) + wing(92, 50, 20) : ''}${wing(36, -28, 18)}${wing(84, 28, 18)}
        <path d="M48 26 Q40 10 30 8 M72 26 Q80 10 90 8" fill="none" ${st}/>
        <circle cx="30" cy="8" r="${e ? 6 : 4.5}" fill="#FFE27A" ${st}/><circle cx="90" cy="8" r="${e ? 6 : 4.5}" fill="#FFE27A" ${st}/>
        <ellipse cx="60" cy="86" rx="22" ry="22" fill="#FFE27A" ${st}/><ellipse cx="60" cy="86" rx="30" ry="30" fill="#FFE27A" opacity="${e ? .35 : .18}"/>
        <path d="M44 84 H76 M46 94 H74" stroke="${k.d}" stroke-width="3"/>
        <circle cx="60" cy="48" r="26" fill="${k.m}" ${st}/>${eyes(50, 70, 46, 7.5)}${blush(40, 80, 56)}${smile(60, 56, 4)}
        <path d="M44 104 L40 112 M76 104 L80 112" ${st}/>`;
    },
    shellwall(k, e){
      const bricks = `<path d="M26 64 H94 M22 78 H98 M44 50 V64 M76 50 V64 M34 64 V78 M60 64 V78 M86 64 V78 M48 78 V92 M72 78 V92" fill="none" stroke="${k.d}" stroke-width="2.6"/>`;
      return `<ellipse cx="102" cy="72" rx="14" ry="12" fill="${k.l}" ${st}/>${eyes(100, 112, 68, 4.5)}${smile(106, 77, 3)}
        <ellipse cx="34" cy="102" rx="9" ry="7" fill="${k.l}" ${st}/><ellipse cx="80" cy="102" rx="9" ry="7" fill="${k.l}" ${st}/>
        <path d="M14 92 Q14 40 56 36 Q94 36 96 92Z" fill="${k.m}" ${st}/>${bricks}<path d="M14 92 H96" ${st}/>
        <path d="M30 50 Q44 42 52 44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
        ${e ? `<path d="M30 40 Q26 22 36 14 Q36 26 44 30 Q44 16 54 8 Q54 24 62 28 Q66 16 74 12 Q72 26 80 40" fill="#FF8A3D" ${st}/><path d="M42 38 Q42 28 48 24 Q50 32 56 34 Q60 26 66 24 Q66 32 70 38" fill="#FFD34D"/>
          <rect x="94" y="56" width="20" height="6" rx="3" fill="#2B2F4A"/>` : ''}`;
    },
    echo(k, e){
      return `<path d="M58 22 Q48 2 36 6 Q50 10 52 26Z" fill="${e ? '#EF5A5A' : k.d}" ${st}/><path d="M64 22 Q66 0 80 0 Q70 10 70 26Z" fill="${e ? '#FFD34D' : k.d}" ${st}/>
        ${e ? `<path d="M54 24 Q30 6 18 18 Q36 18 50 32Z" fill="#34C27A" ${st}/><path d="M70 24 Q94 6 104 18 Q86 18 74 32Z" fill="#4C8DF6" ${st}/>` : ''}
        <path d="M70 92 L80 116 L64 102 L58 118 L54 98Z" fill="${k.d}" ${st}/>
        <ellipse cx="60" cy="64" rx="30" ry="40" fill="${k.m}" ${st}/>
        <path d="M32 60 Q18 82 38 96 Q40 76 40 62Z" fill="${k.d}" ${st}/>
        <ellipse cx="62" cy="80" rx="18" ry="20" fill="${k.xl}"/>
        ${eye(50, 46, 7)}${eye(74, 46, 7)}<path d="M56 54 Q62 52 68 56 Q68 68 60 70 Q62 62 56 60Z" fill="#FFD34D" ${st}/>
        ${feet(106, '#F5A524', 50, 70)}
        ${e ? `<path d="M88 70 L104 60 V84 L88 76Z" fill="#E64980" ${st}/><rect x="84" y="68" width="6" height="10" fill="#E64980" ${st}/>` : `<path d="M94 30 h20 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-12 l-6 6 v-6 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 2 -4Z" fill="#fff" ${st}/><circle cx="101" cy="40" r="1.8" fill="${OUT}"/><circle cx="107" cy="40" r="1.8" fill="${OUT}"/><circle cx="113" cy="40" r="1.8" fill="${OUT}"/>`}`;
    },
    sparky(k, e){
      return `${e ? `<path d="M36 56 Q-4 30 6 6 Q22 28 40 34Z" fill="${k.l}" ${st}/><path d="M84 56 Q124 30 114 6 Q98 28 80 34Z" fill="${k.l}" ${st}/>` : `<path d="M34 62 Q14 46 18 32 Q28 46 40 48Z" fill="${k.l}" ${st}/><path d="M86 62 Q106 46 102 32 Q92 46 80 48Z" fill="${k.l}" ${st}/>`}
        <path d="M82 96 Q110 100 112 80 Q116 76 118 82 Q116 108 84 106Z" fill="${k.m}" ${st}/><path d="M112 80 L120 74 L116 86Z" fill="#FFD34D" ${st}/>
        <path d="M48 24 L52 12 L58 22 L64 10 L68 22 L74 12 L76 26" fill="#FFD34D" ${st}/>
        <ellipse cx="60" cy="76" rx="28" ry="30" fill="${k.m}" ${st}/><ellipse cx="60" cy="84" rx="16" ry="18" fill="${k.xl}"/>
        <path d="M50 76 H70 M50 84 H70 M52 92 H68" stroke="${k.l}" stroke-width="2.4"/>
        <ellipse cx="60" cy="44" rx="28" ry="22" fill="${k.m}" ${st}/>
        ${e ? `<path d="M38 30 Q30 14 36 4 Q40 18 46 24Z" fill="#FFF3D6" ${st}/><path d="M82 30 Q90 14 84 4 Q80 18 74 24Z" fill="#FFF3D6" ${st}/>` : ''}
        ${eyes(49, 71, 42, 7)}<circle cx="55" cy="54" r="1.6" fill="${OUT}"/><circle cx="65" cy="54" r="1.6" fill="${OUT}"/>${smile(60, 57, 6)}${blush(38, 82, 52)}
        ${feet(106, k.d, 46, 74)}${sparkle(104, 26, e ? 8 : 5)}`;
    },
    mossbit(k, e){
      return `<path d="M60 30 Q60 18 60 10" ${st}/><path d="M60 16 Q44 2 34 12 Q46 22 60 18Z" fill="#7ED957" ${st}/><path d="M60 14 Q74 -2 86 6 Q76 20 60 16Z" fill="#7ED957" ${st}/>
        <path d="M60 30 Q96 30 96 70 Q96 104 60 104 Q24 104 24 70 Q24 30 60 30Z" fill="${k.m}" ${st}/>
        <path d="M60 30 Q60 66 60 104" fill="none" stroke="${k.d}" stroke-width="2.4" opacity=".5"/>
        <path d="M60 50 Q44 46 34 54 M60 66 Q78 60 88 66 M60 82 Q44 78 34 86" fill="none" stroke="${k.d}" stroke-width="2.2" opacity=".45"/>
        <path d="M26 70 Q10 64 8 76 Q18 82 28 78Z" fill="${k.l}" ${st}/><path d="M94 70 Q110 64 112 76 Q102 82 92 78Z" fill="${k.l}" ${st}/>
        <ellipse cx="60" cy="68" rx="20" ry="16" fill="${k.xl}"/>${eyes(51, 69, 64, 6.5)}${smile(60, 74, 4)}${blush(44, 76, 74)}${feet(106, k.d, 48, 72)}
        ${e ? [[30, 34, '#FF8FA8'], [44, 22, '#FFD34D'], [76, 22, '#FF8FA8'], [90, 34, '#FFD34D']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="7" fill="${f}" ${st}/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('') : ''}`;
    },
    bloop(k, e){
      const n = e ? 6 : 4, xs = Array.from({length: n}, (_, i) => 32 + i * (56 / (n - 1)));
      return `${xs.map((x, i) => `<path d="M${x} 66 Q${x + (i % 2 ? 8 : -8)} 82 ${x} 96 Q${x + (i % 2 ? -8 : 8)} 106 ${x} 114" fill="none" stroke="${k.d}" stroke-width="5" stroke-linecap="round"/>`).join('')}
        <path d="M18 68 Q18 20 60 20 Q102 20 102 68 Q92 62 82 68 Q72 62 60 68 Q48 62 38 68 Q28 62 18 68Z" fill="${k.m}" ${st}/>
        <path d="M32 40 Q40 28 52 28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
        <circle cx="80" cy="36" r="4" fill="${k.xl}"/><circle cx="88" cy="46" r="2.5" fill="${k.xl}"/>
        ${eyes(48, 72, 48, 7)}${blush(38, 82, 58)}${smile(60, 57, 4)}${e ? crown(60, 14) : ''}`;
    }
  };

  // svg for one pal: {s, c, evo, shiny via c==='gold'}; size in px
  P.svg = (p, size = 120, extra = '') => {
    const sp = D[p.s] || D.lockit, k = pal(p.c), e = !!p.evo;
    const shine = p.c === 'gold' ? sparkle(12, 14, 7) + sparkle(108, 96, 6) + sparkle(104, 18, 5) : '';
    return `<svg viewBox="${e ? '-6 -12 132 134' : '-3 -8 126 128'}" width="${size}" height="${size}" role="img" aria-label="${(P.get(p.s) || {}).name || 'CyberPal'}" ${extra}>${sp(k, e)}${shine}</svg>`;
  };
  P.name = p => { const s = P.get(p.s); return s ? (p.evo ? s.evo : s.name) : '?' };

  // ---------- the egg ----------
  // cracks = how many of the lesson's challenges are done (0..total). More cracks appear as the student goes.
  const CRACKS = ['M60 22 L56 30 L62 36', 'M40 50 L48 54 L44 62', 'M80 48 L72 54 L78 60', 'M62 36 L58 44 L64 50', 'M44 62 L52 68 L48 76',
    'M78 60 L70 66 L74 74', 'M30 78 L38 80 L36 88', 'M90 76 L82 80 L86 88', 'M64 50 L60 60 L66 66', 'M48 76 L56 82 L52 92', 'M74 74 L66 82 L70 92', 'M36 88 L46 96 L60 98 L74 96 L86 88'];
  P.egg = (cracks, total, color = '#4C8DF6', size = 140) => {
    const show = total ? Math.round(cracks / total * CRACKS.length) : 0;
    return `<svg viewBox="0 0 120 130" width="${size}" height="${size * 130 / 120}" role="img" aria-label="Egg, ${cracks} of ${total} challenges done">
      <ellipse cx="60" cy="122" rx="34" ry="6" fill="#000" opacity=".12"/>
      <path d="M60 8 Q100 10 102 74 Q102 118 60 118 Q18 118 18 74 Q20 10 60 8Z" fill="#FFFBF2" stroke="${OUT}" stroke-width="3"/>
      <path d="M26 70 Q40 58 52 70 Q64 82 76 70 Q88 58 100 70 L101 82 Q88 70 76 82 Q64 94 52 82 Q40 70 26 82Z" fill="${color}" opacity=".85"/>
      <circle cx="44" cy="36" r="7" fill="${color}" opacity=".7"/><circle cx="76" cy="30" r="5" fill="${color}" opacity=".7"/><circle cx="82" cy="98" r="6" fill="${color}" opacity=".7"/><circle cx="38" cy="100" r="4" fill="${color}" opacity=".7"/>
      <path d="M34 32 Q40 20 50 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      ${CRACKS.slice(0, show).map(d => `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    </svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
