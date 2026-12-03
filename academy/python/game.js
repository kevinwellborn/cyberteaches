// Python Quest: the side-view world. PQ.simulate(level, source) runs the student's Python against the level
// and returns a list of events (what the explorer did), which PQ.Player then acts out on a canvas.
// All art is drawn in code, so the game needs no image downloads.
(function(root){
  const PQ = root.PQ = {};

  // ---------- world ----------
  function load(level){
    const rows = level.map, H = rows.length, W = Math.max(...rows.map(r => r.length));
    const w = {W, H, solid: [], items: {}, gates: {}, guards: {}, spikes: {}, door: null, hero: null,
      hearts: level.hearts || 3, maxHearts: 5, keys: 0, gems: 0, gemsTotal: 0, chests: 0, opened: [],
      sword: level.sword || 3, shieldMax: level.gadgets && !(level.bag || []).includes('shield') ? 0 : (level.shield || 0), block: 0, captive: null, freed: false, armed: false,
      gadgets: !!level.gadgets, bag: (level.bag || []).slice(), cracked: {}, wheels: {}, forge: null, blade: !!level.blade, signs: {}, vaults: {}, bridge: {}, planks: level.planks != null ? level.planks : null};
    if(level.blade) w.sword = level.sword || 5;   // the Temple Blade swings up to 5 times
    let fi = 0, wi = 0, si = 0, vi = 0;
    for(let y = 0; y < H; y++){
      w.solid.push([]);
      for(let x = 0; x < W; x++){
        const c = rows[y][x] || '.', k = x + ',' + y;
        w.solid[y].push(c === '#');
        if(c === 'S' || c === 's') w.hero = {x, y, dir: c === 'S' ? 1 : -1};
        if(c === 'D') w.door = {x, y};
        if(c === '*'){ w.items[k] = 'gem'; w.gemsTotal++ }
        if(c === 'k') w.items[k] = 'key';
        if(c === 'T'){ w.items[k] = 'chest'; w.chests++ }   // treasure chest: open it with hero.take() (the door stays shut until you do)
        if(c === 'p') w.items[k] = 'potion';
        if(c === '|') w.gates[k] = true;
        if(c === 'G') w.guards[k] = {hp: level.hp || 2, max: level.hp || 2, power: 1};
        if(c === 'W' || c === 'Y'){   // temple guard with a sword: level.foes = [{hp, power}, ...] in reading order
          const f = (level.foes || [])[fi++] || {}, hp = f.hp || level.hp || 3;
          w.guards[k] = {hp, max: hp, power: f.power != null ? f.power : (level.power || 0), warrior: true}; w.armed = true;
          // Y = duel guard with a sword AND a shield. Each round it either swings its sword or raises its shield (f.moves, in order).
          // Swing: block it with shield.defend(). Shield up: smash it with sword.attack(). After a swing always comes a shield.
          if(c === 'Y'){ Object.assign(w.guards[k], {duel: true, moves: f.moves || ['shield'], mi: 0}); if(!w.guards[k].power) w.guards[k].power = level.power || 1; if(!w.shieldMax && !w.gadgets) w.shieldMax = level.shield || 2 }
        }
        if(c === 'K'){   // the Gate Keeper: stone armor that only the Temple Blade (level.blade) can break
          const hp = level.keeperHp || 9; w.guards[k] = {hp, max: hp, power: 2, warrior: true, keeper: true, name: level.bossName || null}; w.armed = true;
          // Lesson 15: with level.keeperMoves it fights like a duel guard (swings its great sword or raises its stone shield)
          if(level.keeperMoves) Object.assign(w.guards[k], {duel: true, moves: level.keeperMoves, mi: 0});
        }
        // Lesson 15 (Flooding temple): V = floodgate wheel. Turn it with hero.turn_wheel() until hero.water_off() is True.
        // level.wheels = [turns, ...] in reading order (or level.wheel for all). The door stays under water until every wheel is shut.
        if(c === 'V'){ w.wheels[k] = {need: (level.wheels || [])[wi++] || level.wheel || 3, turns: 0} }
        // Lesson 15 (the forge): A = anvil and forge. hero.pump() heats it until hero.forge_hot(), then hero.hammer() until hero.ready().
        // level.heat = pumps needed, level.forge = hammer hits, level.makes = what comes out ('blade' = the Temple Blade, 'pickaxe', 'sword').
        // Unit 6 (variables): ? = clue stone with a number (level.signs, reading order; hero.read() while standing on it),
        // b = a plank to pick up with hero.take() (hero.build(n) lays n planks over a gap), $ = vault door (hero.unlock(code), level.codes or level.code).
        if(c === '?') w.signs[k] = (level.signs || [])[si++] != null ? level.signs[si - 1] : 3;
        if(c === 'b'){ w.items[k] = 'plank'; if(w.planks == null) w.planks = 0 }
        if(c === 'l'){ w.items[k] = 'log'; if(w.planks == null) w.planks = 0 }   // a log: crafted into 2 planks when you take it
        if(c === '$') w.vaults[k] = {code: (level.codes || [])[vi++] != null ? level.codes[vi - 1] : level.code};
        if(c === 'A') w.forge = {x, y, heat: 0, heatNeed: level.heat != null ? level.heat : 3, hits: 0, need: level.forge || 4, makes: level.makes || 'blade', done: false};
        if(c === 'c') w.captive = {x, y, who: (level.rescue && level.rescue.who) || 'monkey'};
        if(c === '^') w.spikes[k] = true;
        // gadgets: picked up with hero.take() into the bag (hotbar)
        if(c === 'w') w.items[k] = 'sword';
        if(c === 'h') w.items[k] = 'shield';
        if(c === 'x') w.items[k] = 'pickaxe';
        if(c === 'r') w.items[k] = 'rope';
        if(c === '%') w.cracked[k] = true;   // cracked block: solid until pickaxe.mine()
        if('wxhr'.includes(c) && c !== '.') w.gadgets = true;
      }
    }
    return w;
  }
  const snap = w => ({hero: {...w.hero}, items: {...w.items}, gates: {...w.gates}, guards: JSON.parse(JSON.stringify(w.guards)),
    hearts: w.hearts, keys: w.keys, gems: w.gems, block: w.block, freed: w.freed, chests: w.chests, opened: w.opened.slice(),
    bag: w.bag.slice(), cracked: {...w.cracked}, shieldMax: w.shieldMax, wheels: JSON.parse(JSON.stringify(w.wheels)), forge: w.forge && {...w.forge}, blade: w.blade, vaults: {...w.vaults}, bridge: {...w.bridge}, planks: w.planks, fn: w.calls && w.calls.length ? w.calls[w.calls.length - 1] : null});
  const wheelsShut = w => Object.values(w.wheels || {}).every(v => v.turns >= v.need);
  const doorOpen = w => w.gems === w.gemsTotal && !w.chests && wheelsShut(w) && !(w.forge && !w.forge.done);
  // Why the door is still shut, as a story hint
  const shutWhy = w => w.chests ? 'open the treasure chest first with hero.take().' : w.gems < w.gemsTotal ? 'take every gem first (' + (w.gemsTotal - w.gems) + ' left).'
    : !wheelsShut(w) ? 'it is still under water! Stand on the floodgate wheel and turn it with hero.turn_wheel() until hero.water_off() is True.'
    : 'finish at the forge first: pump until hero.forge_hot(), then hammer until hero.ready().';
  PQ.shutWhy = shutWhy;
  PQ.doorOpen = doorOpen;
  PQ.load = load;

  // ---------- simulation ----------
  PQ.simulate = function(level, source, opts = {}){
    const w = load(level), events = [], prints = [];
    const S = (x, y) => y >= w.H ? false : y < 0 || x < 0 || x >= w.W ? true : w.solid[y][x] || !!w.cracked[x + ',' + y];
    const key = (x, y) => x + ',' + y;
    let actions = 0;
    const ev = (a, line, extra) => { events.push({a, line, ...extra, s: snap(w)}); };
    const end = (result, msg, line) => { throw new PyRun.Stop({result, msg, line}) };
    const act = line => { if(++actions > 300) end('fail', 'The explorer is worn out: more than 300 moves! Is there a loop that never stops?', line) };
    const win = line => {
      if(w.captive){ w.freed = true; const r = level.rescue || {}; ev('win', line, {rescue: r.name || 'your friend'}); end('win', 'You rescued ' + (r.name || 'your friend') + '!', line) }
      ev('win', line); end('win', 'You made it through the door!', line);
    };
    const fall = line => {
      const h = w.hero; let n = 0;
      while(!S(h.x, h.y + 1) && h.y < w.H){ h.y++; n++ }
      if(n) ev('fall', line, {n});
      if(h.y >= w.H && w.built){ ev('die', line, {why: 'pit'}); end('lose', 'Whoosh! The explorer fell through the gap: the bridge was too short. Build one plank for every square of the gap.', line) }
      if(h.y >= w.H){ ev('die', line, {why: 'pit'}); end('lose', (level.theme === 'sky' ? 'Whoosh! The explorer fell off the sky bridge.' : level.theme === 'lava' ? 'Too hot! The explorer fell into the lava.' : level.theme === 'sea' ? 'Whoosh! The explorer sank into a deep trench.' : 'Aaah! The explorer fell into a pit.') + ' Stop at the edge and use hero.jump().', line) }
    };
    const arrive = line => {
      const h = w.hero, k = key(h.x, h.y);
      fall(line);
      if(w.spikes[key(h.x, h.y)]){ ev('die', line, {why: 'spikes'}); end('lose', 'Ouch, spikes! Stop before them and use hero.jump().', line) }
      if(w.door && h.x === w.door.x && h.y === w.door.y){ if(doorOpen(w)) win(line); else w.shutSeen = true }
      return k;
    };
    const num = (v, line, def, like) => {
      if(v === undefined) return def;
      if(typeof v !== 'number' || !Number.isInteger(v)) end('error', 'Line ' + line + ': put a whole number inside ( ), like ' + (like || 'hero.run(3)') + '.', line);
      return v;
    };
    const hero = {
      __methods: true,
      run(line, n){
        n = num(n, line, 1);
        if(n < 0) end('error', 'Line ' + line + ': the explorer can\'t run a negative number of steps. Use hero.turn() to go the other way.', line);
        if(n > 50) end('error', 'Line ' + line + ': that\'s too many steps at once (50 is the most).', line);
        for(let i = 0; i < n; i++){
          act(line);
          const h = w.hero, nx = h.x + h.dir, k = key(nx, h.y);
          if(nx < 0 || nx >= w.W){ ev('bump', line, {what: 'edge'}); end('fail', 'Line ' + line + ': the explorer reached the edge of the map.', line) }
          if(w.cracked[k]){ ev('bump', line, {what: 'wall'}); end('fail', 'Line ' + line + ': a cracked block is in the way. ' + (w.bag.includes('pickaxe') ? 'Mine it with pickaxe.mine().' : 'Find the pickaxe ⛏️ to mine it.'), line) }
          if(S(nx, h.y)){ ev('bump', line, {what: 'wall'}); end('fail', 'Line ' + line + ': bonk! A stone block is in the way. Try hero.climb().', line) }
          if(w.guards[k] && w.guards[k].keeper){ ev('bump', line, {what: 'guard'}); end('fail', 'Line ' + line + ': ' + (level.bossName ? 'the ' + level.bossName.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) + ' blocks the way' : 'the Gate Keeper blocks the exit') + ' and will not move. ' + (w.blade ? 'Stand in front of it and fight with the Temple Blade: sword.attack(' + w.sword + ').' : 'Stand in front of it and try your sword: sword.attack(3).'), line) }
          if(w.guards[k]){ const g = w.guards[k]; ev('bump', line, {what: 'guard'}); end('fail', g.warrior ? 'Line ' + line + ': a temple guard blocks the way. It has ' + g.hp + ' hit point' + (g.hp === 1 ? '' : 's') + ', so use sword.attack(' + Math.min(g.hp, w.sword) + ').' : 'Line ' + line + ': a stone guardian blocks the way. Use hero.attack() to defeat it.', line) }
          if(w.vaults[k]){ ev('bump', line, {what: 'gate'}); end('fail', 'Line ' + line + ': the vault door is locked. Stand in front of it and use hero.unlock( ) with the right code number.', line) }
          if(w.gates[k]){
            if(!w.keys){ ev('bump', line, {what: 'gate'}); end('fail', 'Line ' + line + ': the gate is locked. Take the key first with hero.take().', line) }
            w.keys--; delete w.gates[k]; ev('open', line, {x: nx, y: h.y});
          }
          const from = {x: h.x, y: h.y}; h.x = nx; ev('step', line, {from});
          arrive(line);
        }
        return null;
      },
      jump(line){
        act(line);
        const h = w.hero, mx = h.x + h.dir, nx = h.x + 2 * h.dir;
        if(S(mx, h.y) || w.gates[key(mx, h.y)] || w.vaults[key(mx, h.y)] || w.guards[key(mx, h.y)]){
          ev('bump', line, {what: 'wall'}); end('fail', 'Line ' + line + ': something tall is in the way, so the explorer can\'t jump over it.', line);
        }
        if(nx < 0 || nx >= w.W){ ev('bump', line, {what: 'edge'}); end('fail', 'Line ' + line + ': can\'t jump off the edge of the map.', line) }
        if(S(nx, h.y) || w.gates[key(nx, h.y)] || w.guards[key(nx, h.y)]){ ev('bump', line, {what: 'wall'}); end('fail', 'Line ' + line + ': there is no room to land there. Get closer first.', line) }
        const from = {x: h.x, y: h.y}; h.x = nx; ev('jump', line, {from});
        arrive(line); return null;
      },
      climb(line){
        act(line);
        const h = w.hero, nx = h.x + h.dir;
        if(!S(nx, h.y)){ ev('shrug', line); end('fail', 'Line ' + line + ': there is no block right in front to climb. Run up to it first.', line) }
        let up = 1;
        if(S(nx, h.y - 1) && w.bag.includes('rope') && !S(nx, h.y - 2) && !S(h.x, h.y - 1) && !S(h.x, h.y - 2)) up = 2;   // the rope reaches 2 blocks up
        else if(S(nx, h.y - 1) || S(h.x, h.y - 1)){ ev('bump', line, {what: 'wall'}); end('fail', 'Line ' + line + ': that wall is too high. The explorer can climb only 1 block at a time' + (w.gadgets && !w.bag.includes('rope') ? '. A rope 🪢 would help!' : '.'), line) }
        const from = {x: h.x, y: h.y}; h.x = nx; h.y -= up; ev('climb', line, {from});
        arrive(line); return null;
      },
      turn(line){ act(line); w.hero.dir *= -1; ev('turn', line); return null },
      take(line){
        act(line);
        const h = w.hero, k = key(h.x, h.y), it = w.items[k];
        if(it === 'chest'){ delete w.items[k]; w.chests--; w.opened.push(k); ev('take', line, {item: it, reward: level.chest || null}) }
        else if(it === 'plank'){ delete w.items[k]; w.planks++; ev('take', line, {item: it}) }
        else if(it === 'log'){ delete w.items[k]; w.planks += 2; ev('take', line, {item: it, crafted: 2}) }
        else if(it === 'gem' || it === 'key'){
          delete w.items[k]; if(it === 'gem') w.gems++; else w.keys++;
          ev('take', line, {item: it});
          if(w.door && h.x === w.door.x && h.y === w.door.y && doorOpen(w)) win(line);
        } else if(it === 'sword' || it === 'shield' || it === 'pickaxe' || it === 'rope' || (it === 'potion' && w.gadgets)){
          delete w.items[k]; w.bag.push(it);
          if(it === 'shield') w.shieldMax = level.shield || 2;
          if(it === 'sword') w.armed = true;
          ev('take', line, {item: it});
        } else ev('shrug', line, {say: it === 'potion' ? 'Drink potions with hero.drink()' : 'Nothing to take here'});
        return null;
      },
      drink(line){
        act(line);
        const h = w.hero, k = key(h.x, h.y);
        if(w.items[k] === 'potion'){ delete w.items[k]; w.hearts = Math.min(w.maxHearts, w.hearts + 1); ev('drink', line) }
        else if(w.bag.includes('potion')){ w.bag.splice(w.bag.indexOf('potion'), 1); w.hearts = Math.min(w.maxHearts, w.hearts + 1); ev('drink', line) }
        else ev('shrug', line, {say: 'No potion here'});
        return null;
      },
      attack(line){
        if(w.gadgets && !w.bag.includes('sword') && !w.bag.includes('blade')) end('error', 'Line ' + line + ': you don\'t have a sword yet! You need a sword to fight a guard. Find the sword 🗡️ in this temple, stand on it and pick it up with hero.take(), then attack.', line);
        return hit(line, 1, 'hero.attack()');
      },
      // Sensors for later lessons (if / while)
      ahead(line){
        const h = w.hero, nx = h.x + h.dir, k = key(nx, h.y);
        if(nx < 0 || nx >= w.W) return 'edge';
        if(w.cracked[k]) return 'cracked';
        if(S(nx, h.y)) return 'wall';
        if(w.guards[k]) return w.guards[k].warrior ? 'guard' : 'guardian';
        if(w.gates[k]) return 'gate';
        if(w.spikes[k]) return 'spikes';
        if(!S(nx, h.y + 1) && (h.y + 1 >= w.H || !S(nx, h.y + 2))) return h.y + 1 >= w.H || !anyBelow(nx, h.y) ? 'pit' : 'drop';
        if(w.door && w.door.x === nx && w.door.y === h.y) return 'door';
        if(w.wheels[k]) return 'wheel';
        if(w.vaults[k]) return 'vault';
        if(w.signs[k] != null && !w.items[k]) return 'sign';
        if(w.forge && w.forge.x === nx && w.forge.y === h.y) return 'forge';
        return w.items[k] || 'floor';
      },
      here(line){ const k = key(w.hero.x, w.hero.y), it = w.items[k]; return it || (w.door && w.door.x === w.hero.x && w.door.y === w.hero.y ? 'door' : w.wheels[k] ? 'wheel' : w.signs[k] != null ? 'sign' : w.forge && w.forge.x === w.hero.x && w.forge.y === w.hero.y ? 'forge' : 'floor') },
      // Lesson 15: floodgate wheels. water_off() is True when the wheel you stand on is shut (or there is no wheel under you).
      turn_wheel(line){
        act(line);
        const v = w.wheels[key(w.hero.x, w.hero.y)];
        if(!v){ ev('shrug', line, {say: 'No wheel here'}); end('fail', 'Line ' + line + ': there is no floodgate wheel here. Walk onto the wheel first, then turn it.', line) }
        if(v.turns >= v.need){ ev('shrug', line, {say: 'It is shut tight!'}); end('fail', 'Line ' + line + ': creak! This floodgate is already shut, and one more turn would break the wheel. Turn it only while it is open: while not hero.water_off():', line) }
        v.turns++; ev('wheel', line, {shut: v.turns >= v.need});
        return null;
      },
      water_off(line){ const v = w.wheels[key(w.hero.x, w.hero.y)]; return !v || v.turns >= v.need },
      // Lesson 15: the forge. Heat it with pump(), then shape the metal with hammer() until ready().
      pump(line){
        act(line);
        const f = atForge(line, 'pump the bellows');
        if(f.heat >= f.heatNeed){ ev('shrug', line, {say: 'Too hot!'}); end('fail', 'Line ' + line + ': whoosh! The forge is already hot, and more air would melt the metal. Pump only until it is hot: while not hero.forge_hot():', line) }
        f.heat++; ev('pump', line, {hot: f.heat >= f.heatNeed}); return null;
      },
      forge_hot(line){ return !!w.forge && w.forge.heat >= w.forge.heatNeed },
      hammer(line){
        act(line);
        const f = atForge(line, 'hammer');
        if(f.heat < f.heatNeed){ ev('shrug', line, {say: 'The metal is cold'}); end('fail', 'Line ' + line + ': clonk! The metal is still cold and hard. Heat the forge first: pump until hero.forge_hot() is True.', line) }
        if(f.done){ ev('shrug', line, {say: 'It is ready!'}); end('fail', 'Line ' + line + ': crack! It was already ready, and one more hit would break it. Hammer only until it is ready: while not hero.ready():', line) }
        f.hits++;
        if(f.hits >= f.need){
          f.done = true; w.bag.push(f.makes);
          if(f.makes === 'blade'){ w.blade = true; w.sword = 5; w.armed = true }
          if(f.makes === 'sword') w.armed = true;
          ev('hammer', line, {made: f.makes});
        } else ev('hammer', line);
        return null;
      },
      ready(line){ return !!w.forge && w.forge.done },
      // Unit 6 (variables)
      read(line){
        const k = key(w.hero.x, w.hero.y);
        if(w.signs[k] == null){ ev('shrug', line, {say: 'No clue stone here'}); end('fail', 'Line ' + line + ': there is no clue stone here. Walk onto the stone with the number ❓ first, then read it.', line) }
        ev('read', line, {n: w.signs[k]}); return w.signs[k];
      },
      build(line, n){
        act(line);
        n = num(n, line, undefined, 'hero.build(3)');
        if(n === undefined) end('error', 'Line ' + line + ': put the number of planks inside ( ), like hero.build(3).', line);
        if(n < 1) end('error', 'Line ' + line + ': build at least 1 plank, like hero.build(1).', line);
        const h = w.hero, gy = h.y + 1;
        if(w.planks != null && n > w.planks){ ev('shrug', line, {say: 'Not enough planks'}); end('fail', 'Line ' + line + ': you have only ' + w.planks + ' plank' + (w.planks === 1 ? '' : 's') + ', not ' + n + '. ' + (Object.values(w.items).some(v => v === 'plank' || v === 'log') ? 'Pick up every plank 🪵 with hero.take() and count them.' : 'Some planks are used up already: take them away with -=.'), line) }
        if(S(h.x + h.dir, gy)){ ev('shrug', line, {say: 'No gap here'}); end('fail', 'Line ' + line + ': there is no gap right in front of you. Walk to the edge first, then build.', line) }
        const cells = [];
        for(let i = 1; i <= n; i++){
          const x = h.x + i * h.dir;
          if(x < 0 || x >= w.W || S(x, gy)){ ev('shrug', line, {say: 'Too many planks!'}); end('fail', 'Line ' + line + ': too many planks! The gap is only ' + (i - 1) + ' square' + (i === 2 ? '' : 's') + ' wide, so plank ' + i + ' hit the other side. Use hero.build(' + (i - 1) + ').', line) }
          cells.push(x);
        }
        cells.forEach(x => { w.solid[gy][x] = true; w.bridge[key(x, gy)] = true });
        if(w.planks != null) w.planks -= n;
        w.built = true; ev('build', line, {n}); return null;
      },
      unlock(line, code){
        act(line);
        const h = w.hero, k = key(h.x + h.dir, h.y), v = w.vaults[k];
        if(!v){ ev('shrug', line, {say: 'No vault here'}); end('fail', 'Line ' + line + ': there is no vault door right in front of you. Walk up to it first.', line) }
        if(code === undefined) end('error', 'Line ' + line + ': put the code number inside ( ), like hero.unlock(code).', line);
        if(code !== v.code){ ev('shrug', line, {say: 'Wrong code!'}); end('fail', 'Line ' + line + ': beep! ' + PyRun.repr(code) + ' is the wrong code. ' + (level.codeHint || 'Read the clue stones and store the numbers in variables.'), line) }
        delete w.vaults[k]; ev('open', line, {x: h.x + h.dir, y: h.y, vault: true}); return null;
      },
      health(line){ return w.hearts },
      has_key(line){ return w.keys > 0 },
      has(line, what){ return what === 'key' ? w.keys > 0 : w.bag.includes(what) },
      gems_left(line){ return w.gemsTotal - w.gems },
      // What the duel guard in front is about to do: 'sword' (it will swing) or 'shield' (it hides behind its shield). 'none' if no duel guard is ahead.
      guard_move(line){ const g = w.guards[key(w.hero.x + w.hero.dir, w.hero.y)]; return g && g.duel ? duelMove(g) : 'none' },
    };
    function duelMove(g){ return g.moves[g.mi % g.moves.length] }
    function atForge(line, what){
      const f = w.forge;
      if(!f || f.x !== w.hero.x || f.y !== w.hero.y){ ev('shrug', line, {say: 'No forge here'}); end('fail', 'Line ' + line + ': you can only ' + what + ' at the forge. Walk onto the anvil 🔥 first.', line) }
      return f;
    }
    // One attack of n sword swings at whatever stands in front. A guard that is still standing strikes back.
    function hit(line, n, how){
      act(line);
      const h = w.hero, k = key(h.x + h.dir, h.y), g = w.guards[k];
      if(!g){ ev('attack', line, {miss: true, swings: n}); return null }
      if(g.keeper && !w.blade){
        ev('attack', line, {hit: k, swings: n, bounce: true}); ev('shrug', line, {say: 'Clang! It didn\'t even scratch it!'});
        end('story', 'Clang! Your short sword just bounces off the Gate Keeper\'s stone armor. A normal sword is too weak for this guard.', line);
      }
      if(g.duel && duelMove(g) === 'sword'){
        // the guard was swinging: it strikes first and your attack bounces off its blade
        g.mi++; ev('attack', line, {swings: n, parried: true});
        const dmg = g.power - Math.min(w.block, g.power); w.block = 0;
        if(dmg){ w.hearts -= dmg; ev('hurt', line, {dmg, from: k}) }
        if(w.hearts <= 0){ ev('die', line, {why: 'guard'}); end('lose', 'Line ' + line + ': the guard was swinging its sword (hero.guard_move() said \'sword\'), so it struck first. When it swings, raise your shield: shield.defend(' + Math.min(g.power, w.shieldMax || 2) + ').', line) }
        return null;
      }
      if(n > g.hp){
        ev('shrug', line, {say: 'Too many swings!'});
        end('fail', 'Line ' + line + ': too many swings! That guard has only ' + g.hp + ' hit point' + (g.hp === 1 ? '' : 's') + ' left, so use sword.attack(' + g.hp + '). Count the red marks above the guard.', line);
      }
      g.hp -= n;
      if(g.duel) g.mi++;
      if(g.hp <= 0){ delete w.guards[k]; ev('attack', line, {hit: k, ko: true, swings: n}); return null }
      ev('attack', line, {hit: k, swings: n});
      if(g.power && !g.duel){
        const blocked = Math.min(w.block, g.power), dmg = g.power - blocked; w.block = 0;
        if(blocked) ev('block', line, {n: blocked, from: k});
        if(dmg){ w.hearts -= dmg; ev('hurt', line, {dmg, from: k}) }
        if(w.hearts <= 0){
          ev('die', line, {why: 'guard'});
          end('lose', g.warrior ? 'Line ' + line + ': the guard still had ' + g.hp + ' hit point' + (g.hp === 1 ? '' : 's') + ' and struck back for ' + g.power + '. ' + (!w.shieldMax && Object.values(w.items).includes('shield') ? 'Pick up the shield 🛡️ with hero.take() and raise it first.' : !w.shieldMax && (Object.values(w.items).includes('potion') || w.bag.includes('potion')) ? 'Get an extra heart first: find the potion 🧪 and use hero.drink().' : w.shieldMax ? 'Raise your shield first: shield.defend(' + Math.min(g.power, w.shieldMax) + ')' + (w.shieldMax < g.power ? ', and get more hearts before the fight.' : '.') : 'Take away all its hit points in one attack.')
            : 'The guardian won this time. Drink a potion first to get more hearts.', line);
        }
      }
      return null;
    }
    const sword = {
      __methods: true, __name: 'sword',
      attack(line, n){
        if(w.gadgets && !w.bag.includes('sword') && !w.bag.includes('blade')) end('error', 'Line ' + line + ': you don\'t have a sword yet! You need a sword to fight a guard. Find the sword 🗡️ in this temple, stand on it and pick it up with hero.take(), then attack.', line);
        n = num(n, line, 1, 'sword.attack(3)');
        if(n < 1) end('error', 'Line ' + line + ': swing at least 1 time, like sword.attack(1).', line);
        if(n > w.sword) end('error', 'Line ' + line + ': your sword can swing at most ' + w.sword + ' times in one attack. Split it up: sword.attack(' + w.sword + ') and then sword.attack(' + (n - w.sword) + ').', line);
        return hit(line, n, 'sword.attack(' + n + ')');
      }
    };
    const shield = {
      __methods: true, __name: 'shield',
      defend(line, n){
        act(line);
        n = num(n, line, 1, 'shield.defend(2)');
        if(!w.shieldMax) end('error', 'Line ' + line + (w.gadgets ? ': you don\'t have a shield yet! Find the shield 🛡️ and pick it up with hero.take().' : ': you don\'t have a shield yet. You will find one in a later level.'), line);
        if(n < 1) end('error', 'Line ' + line + ': block at least 1, like shield.defend(1).', line);
        if(n > w.shieldMax) end('error', 'Line ' + line + ': your shield can block at most ' + w.shieldMax + '. Use shield.defend(' + w.shieldMax + ').', line);
        w.block = n; ev('defend', line, {n});
        const dk = key(w.hero.x + w.hero.dir, w.hero.y), dg = w.guards[dk];
        if(dg && dg.duel){
          // a duel guard takes its turn: a swing hits the shield; a raised shield just waits
          const mv = duelMove(dg); dg.mi++;
          if(mv === 'sword'){
            const blocked = Math.min(w.block, dg.power), dmg = dg.power - blocked; w.block = 0;
            if(blocked) ev('block', line, {n: blocked, from: dk});
            if(dmg){ w.hearts -= dmg; ev('hurt', line, {dmg, from: dk}); if(w.hearts <= 0){ ev('die', line, {why: 'guard'}); end('lose', 'Line ' + line + ': that swing was too strong for your shield.', line) } }
          } else { w.block = 0; ev('shrug', line, {say: 'It is hiding behind its shield: attack!'}) }
        }
        return null;
      }
    };
    const pickaxe = {
      __methods: true, __name: 'pickaxe',
      mine(line){
        act(line);
        if(!w.bag.includes('pickaxe')) end('error', 'Line ' + line + ': you don\'t have a pickaxe yet! Find the pickaxe ⛏️ and pick it up with hero.take().', line);
        const h = w.hero, nx = h.x + h.dir, k = key(nx, h.y);
        if(!w.cracked[k]){ ev('attack', line, {miss: true, swings: 1}); end('fail', 'Line ' + line + ': there is no cracked block right in front to mine. Walk up to it first.', line) }
        delete w.cracked[k]; ev('mine', line, {x: nx, y: h.y}); return null;
      }
    };
    ['defence', 'defense'].forEach(n => Object.defineProperty(shield, n, {value: shield.defend}));   // common spellings work too (hidden from suggestions)
    const anyBelow = (x, y) => { for(let yy = y + 1; yy < w.H; yy++) if(S(x, yy)) return true; return false };
    // Your own functions (Lesson 6): show which one is running. level.need = 'def' means the level must be solved with your own function.
    w.calls = []; const called = {};
    const onCall = (name, line, args) => { called[name] = (called[name] || 0) + 1; w.calls.push(name + '(' + args.map(a => PyRun.repr(a)).join(', ') + ')'); ev('call', line, {name}) };
    const onReturn = () => { w.calls.pop() };
    ev('start', 0);
    let result;
    try {
      PyRun.run(source, {globals: {hero, sword, shield, pickaxe}, maxSteps: 20000, onCall, onReturn, print: (s, line) => { prints.push(s); ev('print', line, {text: s}) }});
      const h = w.hero;
      if(w.door && h.x === w.door.x && h.y === w.door.y && !doorOpen(w))
        result = {result: 'fail', msg: 'The door is still shut: ' + shutWhy(w)};
      else if(w.shutSeen) result = {result: 'fail', msg: 'The explorer passed the door, but it was shut: ' + shutWhy(w)};
      else {
        const dx = w.door ? w.door.x - h.x : 0, far = Math.abs(dx);
        result = {result: 'fail', msg: events.length <= 1 ? 'Write some commands, then press Run.' : 'The program ended before the explorer reached the door' + (w.door && far && w.door.y === h.y ? ': it is ' + far + ' square' + (far === 1 ? '' : 's') + ' ' + (dx > 0 ? 'to the right' : 'to the left') + '.' : '.') + (w.captive && !w.freed ? ' Your friend is still waiting in the cage by the door.' : '')};
      }
    } catch(e){
      if(e instanceof PyRun.Stop) result = e.reason;
      else if(e && e.py) result = {result: 'error', msg: e.message, line: e.line};
      else { console.error(e); result = {result: 'error', msg: 'Something went wrong: ' + e.message} }
    }
    if(result.result === 'error' && events.length > 1) result.partial = true;
    if(level.need === 'def' && result.result === 'win'){
      const defs = [...source.matchAll(/^\s*def\s+([A-Za-z_]\w*)/gm)].map(m => m[1]);
      const needArgs = level.needParam && !/^\s*def\s+\w+\s*\(\s*\w/m.test(source);
      if(!defs.length) result = {result: 'fail', msg: 'The explorer made it, but this level is about functions! Make your own command with def, like  def hop():  and then call it.'};
      else if(!defs.some(d => called[d])) result = {result: 'fail', msg: 'You made the function ' + defs[0] + '(), but never called it. Write ' + defs[0] + '() on its own line (not pushed in) to run it.'};
      else if(needArgs) result = {result: 'fail', msg: 'The explorer made it! Now give your function a parameter, like  def dash(steps):  so one function works for every distance.'};
    }
    // level.need = 'return': the level must be solved with your own function that gives back a value with return (Lesson 21).
    if(level.need === 'return' && result.result === 'win'){
      const defs = [...source.matchAll(/^\s*def\s+([A-Za-z_]\w*)/gm)].map(m => m[1]);
      if(!defs.length) result = {result: 'fail', msg: 'The explorer made it, but this level is about return! Make a function that gives back an answer, like  def double(n):  with  return n * 2  inside.'};
      else if(!/^\s+return\b/m.test(source)) result = {result: 'fail', msg: 'Your function ' + defs[0] + '() does its job, but it never gives back an answer. Add a return line inside it, like  return n * 2.'};
      else if(!defs.some(d => called[d])) result = {result: 'fail', msg: 'You made the function ' + defs[0] + '(), but never called it. Use it where you need the answer, like hero.unlock(' + defs[0] + '(n)).'};
    }
    // level.need = 'var': the level must store a value in a variable and use it (Unit 6).
    if(level.need === 'var' && result.result === 'win'){
      const names = [...source.matchAll(/^\s*([A-Za-z_]\w*)\s*(?:=(?!=)|\+=|-=)/gm)].map(m => m[1]).filter(n => n !== 'i');
      const used = names.filter(n => (source.match(new RegExp('\\b' + n + '\\b', 'g')) || []).length > 1);
      if(!names.length) result = {result: 'fail', msg: 'The explorer made it, but this level is about variables! Store the number in a variable first, like steps = ' + (level.varHint || '5') + ', then use the name: hero.run(steps).'};
      else if(!used.length) result = {result: 'fail', msg: 'You stored a number in ' + names[0] + ', but never used it. Put the name inside ( ), like hero.run(' + names[0] + ').'};
    }
    // A misspelled sensor word ('Pit', 'gaurd') is never equal, so the if silently does nothing. Point it out.
    if(result.result === 'fail' || result.result === 'lose'){
      const WORDS = ['pit', 'drop', 'wall', 'cracked', 'spikes', 'guard', 'guardian', 'gate', 'door', 'floor', 'edge', 'gem', 'key', 'potion', 'sword', 'shield', 'pickaxe', 'rope', 'chest', 'none', 'wheel', 'forge', 'blade', 'sign', 'vault', 'plank', 'log'];
      const bad = [...source.matchAll(/(?:==|!=)\s*(['"])([^'"\n]*)\1|(['"])([^'"\n]*)\3\s*(?:==|!=)/g)].map(m => m[2] != null ? m[2] : m[4]).find(q => q && !WORDS.includes(q) && /^[A-Za-z ]+$/.test(q));
      if(bad){ const c = PyRun.closest && PyRun.closest(bad.toLowerCase().trim(), WORDS); result.msg += ' Check the word \'' + bad + '\': hero.ahead() and hero.here() never say that.' + (c ? ' Did you mean \'' + c + '\'?' : ' They say words like \'pit\', \'wall\', \'guard\' or \'gem\'.') }
    }
    return {events, result, prints, lines: PyRun.countLines(source)};
  };

  // Some levels change every time: level.variants = [map, map...] or [{map, foes, hp}...]. The program must win on every version.
  PQ.versions = level => [level].concat((level.variants || []).map(v => Array.isArray(v) ? {...level, map: v} : {...level, ...v}));
  PQ.simulateAll = (level, source, pick) => {
    const vs = PQ.versions(level), runs = vs.map(v => PQ.simulate(v, source));
    let i = runs.findIndex(r => r.result.result !== 'win');
    if(i < 0) i = pick != null ? pick % vs.length : Math.floor(Math.random() * vs.length);
    const run = runs[i];
    if(vs.length > 1 && run.result.result !== 'win' && run.result.result !== 'error' && i > 0) run.result.msg = 'Version ' + (i + 1) + ' of this temple: ' + run.result.msg + ' Your code has to work on every version, so ' + (level.lesson === 36 ? 'repeat until it is done with while not ... instead of counting.' : [37, 38, 39].includes(level.lesson) ? 'read the clues into variables (and count with them) instead of typing fixed numbers.' : 'let the explorer look with hero.ahead() instead of counting.');
    return {run, level: vs[i], index: i, count: vs.length};
  };
  PQ.starsFor = (level, lines) => lines <= level.par ? 3 : lines <= level.par + 2 ? 2 : 1;

  // ---------- drawing ----------
  const T = 48;   // tile size in canvas pixels (the canvas is scaled to fit)
  const C = {
    sky1: '#0E2A22', sky2: '#1F4B36', far: '#173A2B', far2: '#22513A',
    stone: '#7C8A78', stoneHi: '#9DAA93', stoneLo: '#566352', mortar: '#4A5547', moss: '#4E9A3A', moss2: '#6DBB4B',
    vine: '#3E8A2E', leaf: '#5FB043', pit: '#08140F', water: '#1E6A73', waterHi: '#4FB3BC',
    gold: '#F2C14A', goldLo: '#B8860B', jade: '#38C98A', jadeHi: '#B6F5D6', jadeLo: '#1D8A5B',
    wood: '#7A4E2A', woodLo: '#55341A', potion: '#E2445C', glass: '#CFE8F0',
    guard: '#8E8B7E', guardLo: '#5E5B50', eye: '#FF9F2E',
    hat: '#7B5530', hatLo: '#5A3C20', skin: '#C98B5B', scarf: '#F07F2D', shirt: '#2B8C8C', pants: '#C9B48A', boot: '#4A3020', blade: '#DDE6EA'
  };
  PQ.colors = C;
  // World themes: each one swaps some colors and the background details. level.theme = 'jungle' (default) | 'lava' | 'river' | 'sea'
  const BASE = {...C, skyPit: false, riverHigh: false};   // flags a theme sets must be reset when the next level uses another theme
  const THEMES = {
    jungle: {},
    river: {water: '#2A86A8', waterHi: '#8FD8EE', pit: '#0D2A33', riverHigh: true},
    lava: {sky1: '#140706', sky2: '#3B1209', far: '#26100B', far2: '#3A160D', stone: '#5E5250', stoneHi: '#7D6E6A', stoneLo: '#3A302E', mortar: '#2A211F',
           moss: '#B9410E', moss2: '#F2702A', vine: '#6B2A12', leaf: '#C2410C', pit: '#2A0A04', water: '#F26B1D', waterHi: '#FFD54A', guard: '#6E6560', guardLo: '#4A423E'},
    flood: {sky1: '#0B2230', sky2: '#164257', far: '#123447', far2: '#1A4A60', stone: '#6E8790', stoneHi: '#93AEB5', stoneLo: '#4A5F66', mortar: '#3A4D53',
            moss: '#3E8E7E', moss2: '#5FB3A0', vine: '#2F6F63', leaf: '#4FA08C', pit: '#06202B', water: '#1F6F8B', waterHi: '#7FD0E6', riverHigh: true},
    sky: {sky1: '#6FB8E6', sky2: '#CDEBFA', far: '#A9D8F2', far2: '#BFE3F7', stone: '#B8A27A', stoneHi: '#D6C49C', stoneLo: '#8C7854', mortar: '#7A6848',
          moss: '#5FB043', moss2: '#7FCB5A', vine: '#4E9A3A', leaf: '#6DBB4B', pit: '#BFE6FA', water: '#E9F6FD', waterHi: '#FFFFFF', skyPit: true},
    mine: {sky1: '#120E1F', sky2: '#2A1F45', far: '#1E1733', far2: '#2B2148', stone: '#5B5470', stoneHi: '#7A7294', stoneLo: '#3C3650', mortar: '#2E2940',
           moss: '#7C5CC4', moss2: '#A78BFA', vine: '#4C3A80', leaf: '#8B6FD6', pit: '#07050D', water: '#1A1430', waterHi: '#6D5BB0', jade: '#C084FC', jadeLo: '#7E22CE', jadeHi: '#F3E8FF'},
    sea: {sky1: '#04263B', sky2: '#0B5470', far: '#0A3A52', far2: '#0E4B66', stone: '#5C8A8C', stoneHi: '#86B3B0', stoneLo: '#3E6466', mortar: '#2F5052',
          moss: '#D9705A', moss2: '#F29E7E', vine: '#2E8B57', leaf: '#3FAE6B', pit: '#021521', water: '#032336', waterHi: '#0C4A6E'},
  };
  PQ.themes = Object.keys(THEMES);
  let theme = 'jungle';
  function useTheme(name){ theme = THEMES[name] ? name : 'jungle'; Object.assign(C, BASE, THEMES[theme]) }

  function drawBackground(g, W, H, t){
    const gr = g.createLinearGradient(0, 0, 0, H * T); gr.addColorStop(0, C.sky1); gr.addColorStop(1, C.sky2);
    g.fillStyle = gr; g.fillRect(0, 0, W * T, H * T);
    // light shafts
    g.save(); g.globalAlpha = 0.07; g.fillStyle = '#E8F5C8';
    for(let i = 0; i < 3; i++){ const x = (i * 5 + 2) * T; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + T * 1.2, 0); g.lineTo(x + T * 3, H * T); g.lineTo(x + T * 1.6, H * T); g.fill() }
    g.restore();
    // distant temple pillars and jungle leaves
    g.fillStyle = C.far;
    for(let x = 0; x < W * T; x += T * 3){ g.fillRect(x + T * 0.9, T * 0.4, T * 0.5, H * T) ; g.fillRect(x + T * 0.7, T * 0.4, T * 0.9, T * 0.18) }
    g.fillStyle = C.far2;
    for(let x = -T; x < W * T + T; x += T * 0.9){
      const y = T * 0.15 + Math.sin(x * 0.07) * 6;
      g.beginPath(); g.ellipse(x, y, T * 0.7, T * 0.35, Math.sin(x) * 0.4, 0, Math.PI * 2); g.fill();
    }
    if(theme === 'lava'){
      // rock spikes hanging from the ceiling, a red glow from below and drifting embers
      g.fillStyle = '#1E0A06';
      for(let x = 0; x < W * T; x += T * 0.8){ const len = T * (0.3 + ((x * 7) % 5) / 9); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + T * 0.4, 0); g.lineTo(x + T * 0.2, len); g.fill() }
      const glow = g.createLinearGradient(0, H * T * 0.5, 0, H * T); glow.addColorStop(0, 'rgba(255,90,20,0)'); glow.addColorStop(1, 'rgba(255,90,20,.28)');
      g.fillStyle = glow; g.fillRect(0, 0, W * T, H * T);
      for(let i = 0; i < W * 2; i++){ const x = (i * 97) % (W * T), y = H * T - ((t / 14 + i * 53) % (H * T)); g.fillStyle = i % 3 ? '#FFB347' : '#FF6A2A'; g.globalAlpha = 0.5 + 0.5 * Math.sin(t / 200 + i); g.fillRect(x + Math.sin(t / 400 + i) * 6, y, 3, 3) }
      g.globalAlpha = 1; return;
    }
    if(theme === 'sky'){
      // Sky Bridges: soft clouds drifting past, far below and far above
      for(let i = 0; i < W + 2; i++){ const cx = ((i * 157 + t / 40) % ((W + 4) * T)) - 2 * T, cy = T * (0.5 + (i * 53 % (H * 10)) / 10 * 0.9);
        g.fillStyle = 'rgba(255,255,255,' + (0.45 + (i % 3) * 0.12) + ')'; g.beginPath(); g.arc(cx, cy, 16, 0, Math.PI * 2); g.arc(cx + 18, cy - 6, 20, 0, Math.PI * 2); g.arc(cx + 38, cy, 15, 0, Math.PI * 2); g.fill() }
      return;
    }
    if(theme === 'mine'){
      // Crystal Mine: glowing crystals in the walls and wooden mine beams
      g.fillStyle = '#3A2A18'; for(let x = T; x < W * T; x += T * 4){ g.fillRect(x, 0, 8, H * T); g.fillRect(x - 10, T * 0.3, T * 0.9, 7) }
      for(let i = 0; i < W * 1.5; i++){ const x = (i * 113) % (W * T), y = T * (0.4 + (i * 41 % (H * 10)) / 10 * 0.8), a = 0.4 + 0.3 * Math.sin(t / 500 + i);
        g.fillStyle = 'rgba(192,132,252,' + a + ')'; g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 5, y); g.lineTo(x, y + 5); g.lineTo(x - 5, y); g.fill() }
      return;
    }
    if(theme === 'flood'){
      // the Flooding temple: water drips from cracks in the ceiling and little streams run down the walls
      g.strokeStyle = 'rgba(127,208,230,.35)'; g.lineWidth = 2;
      for(let i = 0; i < W * 2; i++){ const x = (i * 89 + 17) % (W * T), y = (t / 4 + i * 61) % (H * T); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 7); g.stroke() }
      g.fillStyle = 'rgba(127,208,230,.18)';
      for(let x = T * 1.2; x < W * T; x += T * 3.1){ g.fillRect(x, 0, 3, H * T) }
      return;
    }
    if(theme === 'sea'){
      // swaying seaweed and rising bubbles, light ripples on top
      g.strokeStyle = 'rgba(160,220,255,.12)'; g.lineWidth = 3;
      for(let x = 0; x < W * T; x += T * 1.5){ g.beginPath(); g.moveTo(x, 8 + Math.sin(t / 600 + x) * 3); g.quadraticCurveTo(x + T * 0.4, 2, x + T, 8 + Math.sin(t / 600 + x + 1) * 3); g.stroke() }
      for(let x = T * 0.3; x < W * T; x += T * 1.7){
        g.strokeStyle = C.vine; g.lineWidth = 4; g.beginPath(); g.moveTo(x, H * T);
        for(let k = 1; k <= 5; k++) g.lineTo(x + Math.sin(t / 500 + x + k) * 6, H * T - k * T * 0.28); g.stroke();
      }
      g.fillStyle = 'rgba(200,240,255,.55)';
      for(let i = 0; i < W * 1.5; i++){ const x = (i * 131) % (W * T) + Math.sin(t / 300 + i) * 4, y = H * T - ((t / 10 + i * 71) % (H * T)); g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, Math.PI * 2); g.fill() }
      return;
    }
    // fireflies drifting between the pillars
    for(let i = 0; i < W; i++){
      const fx = (i * 173 + Math.sin(t / 1300 + i) * 30) % (W * T), fy = T * (0.6 + (i * 37 % (H * 10)) / 10 * 0.8) + Math.sin(t / 900 + i * 2) * 10, a = 0.5 + 0.5 * Math.sin(t / 380 + i * 1.7);
      g.fillStyle = 'rgba(220,255,140,' + (0.12 * a) + ')'; g.beginPath(); g.arc(fx, fy, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(235,255,170,' + (0.8 * a) + ')'; g.beginPath(); g.arc(fx, fy, 1.6, 0, Math.PI * 2); g.fill();
    }
    // hanging vines from the top
    g.strokeStyle = C.vine; g.lineWidth = 2;
    for(let x = T * 0.5; x < W * T; x += T * 2.3){
      const len = T * (0.6 + ((x * 13) % 7) / 7), sway = Math.sin(t / 900 + x) * 3;
      g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + sway, len / 2, x + sway * 1.5, len); g.stroke();
      g.fillStyle = C.leaf; g.beginPath(); g.ellipse(x + sway * 1.5, len, 4, 7, 0.5, 0, Math.PI * 2); g.fill();
    }
  }
  function drawStone(g, w, x, y){
    const px = x * T, py = y * T, top = y === 0 || !w.solid[y - 1][x];
    g.fillStyle = C.stone; g.fillRect(px, py, T, T);
    g.fillStyle = C.stoneLo; g.fillRect(px, py + T - 4, T, 4);
    g.fillStyle = C.stoneHi; g.fillRect(px, py, T, 3);
    g.strokeStyle = C.mortar; g.lineWidth = 2;
    g.beginPath(); g.moveTo(px, py + T / 2); g.lineTo(px + T, py + T / 2);
    const off = (x + y) % 2 ? T / 2 : T / 4;
    g.moveTo(px + off, py); g.lineTo(px + off, py + T / 2); g.moveTo(px + ((off + T / 2) % T), py + T / 2); g.lineTo(px + ((off + T / 2) % T), py + T); g.stroke();
    // carved spiral on some blocks
    if((x * 7 + y * 3) % 5 === 0){ g.strokeStyle = C.stoneLo; g.lineWidth = 1.5; g.beginPath(); g.arc(px + T * 0.7, py + T * 0.72, 5, 0, Math.PI * 1.6); g.stroke() }
    if(top){
      g.fillStyle = C.moss; g.fillRect(px, py, T, 6);
      g.fillStyle = C.moss2; for(let i = 0; i < 4; i++){ g.beginPath(); g.arc(px + 6 + i * 12, py + 4, 4, Math.PI, 0); g.fill() }
      // vines on a climbable side face (block 1 high with open air beside it and above)
      [-1, 1].forEach(d => {
        const nx = x + d;
        if(nx >= 0 && nx < w.W && !w.solid[y][nx] && y + 1 < w.H && w.solid[y + 1][nx]){
          const vx = d < 0 ? px + 3 : px + T - 3;
          g.strokeStyle = C.vine; g.lineWidth = 3; g.beginPath(); g.moveTo(vx, py + 4);
          for(let k = 1; k <= 4; k++) g.lineTo(vx + (k % 2 ? 3 : -3) * -d, py + k * T / 4);
          g.stroke();
          g.fillStyle = C.leaf; for(let k = 1; k < 4; k++){ g.beginPath(); g.ellipse(vx + 5 * -d, py + k * T / 4, 5, 3, 0.6 * d, 0, Math.PI * 2); g.fill() }
        }
      });
    }
  }
  function drawPit(g, w, x, t){
    const px = x * T, py = (w.H - 1) * T;
    g.fillStyle = C.pit; g.fillRect(px, py, T, T);
    if(C.skyPit){ g.fillStyle = 'rgba(255,255,255,.75)'; const cx = px + ((t / 30 + x * 19) % T); g.beginPath(); g.arc(cx, py + T * 0.75, 10, 0, Math.PI * 2); g.arc(cx + 12, py + T * 0.7, 12, 0, Math.PI * 2); g.fill(); return }
    const top = theme === 'lava' ? 0.45 : C.riverHigh ? 0.35 : 0.62;
    g.fillStyle = C.water; g.fillRect(px, py + T * top, T, T * (1 - top));
    g.strokeStyle = C.waterHi; g.lineWidth = 2; g.beginPath();
    for(let i = 0; i <= T; i += 4) g.lineTo(px + i, py + T * top + Math.sin((i + t / 120) * 0.35) * 2);
    g.stroke();
    if(theme === 'lava'){ g.fillStyle = '#FFE08A'; for(let i = 0; i < 2; i++){ const bx = px + ((t / 9 + i * 23 + x * 17) % T), r = 2 + Math.sin(t / 150 + i + x) * 1.5; g.beginPath(); g.arc(bx, py + T * (top + 0.2), Math.max(0.5, r), 0, Math.PI * 2); g.fill() } }
  }
  function drawSpikes(g, x, y){
    const px = x * T, py = y * T + T;
    g.fillStyle = '#B9C2B4'; g.strokeStyle = '#5E665A'; g.lineWidth = 1.5;
    for(let i = 0; i < 4; i++){ g.beginPath(); g.moveTo(px + 3 + i * 11, py); g.lineTo(px + 8.5 + i * 11, py - 20); g.lineTo(px + 14 + i * 11, py); g.closePath(); g.fill(); g.stroke() }
  }
  function drawDoor(g, x, y, open, t, op = 1){
    const px = x * T, py = y * T;
    g.fillStyle = C.stoneLo; g.fillRect(px - 6, py - T * 0.9, T + 12, T * 1.9);
    g.fillStyle = C.stoneHi; g.fillRect(px - 10, py - T * 1.0, T + 20, 10);
    const gl = g.createLinearGradient(0, py - T * 0.7, 0, py + T);
    gl.addColorStop(0, open ? '#FFE9A0' : '#2A3A30'); gl.addColorStop(1, open ? '#F2A93B' : '#16221B');
    g.fillStyle = gl; g.beginPath(); g.moveTo(px + 4, py + T); g.lineTo(px + 4, py - T * 0.35); g.arc(px + T / 2, py - T * 0.35, T / 2 - 4, Math.PI, 0); g.lineTo(px + T - 4, py + T); g.fill();
    if(open){
      g.save(); g.globalAlpha = (0.25 + 0.15 * Math.sin(t / 300)) * op; g.fillStyle = '#FFE9A0'; g.beginPath(); g.arc(px + T / 2, py + T * 0.1, T * 0.9, 0, Math.PI * 2); g.fill();
      // light rays spinning slowly out of the doorway
      g.globalAlpha = 0.12 * op; g.translate(px + T / 2, py + T * 0.1); g.rotate(t / 4000);
      for(let i = 0; i < 8; i++){ g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.lineTo(T * 1.5, -6); g.lineTo(T * 1.5, 6); g.fill() }
      g.restore();
      if(op < 1){   // the stone slab is still sliding up
        g.save(); g.beginPath(); g.rect(px - 6, py - T * 0.9, T + 12, T * 1.9); g.clip();
        const sy = -op * T * 1.9; g.fillStyle = '#2A3A30'; g.fillRect(px + 4, py - T * 0.8 + sy, T - 8, T * 1.8);
        g.fillStyle = C.jade; g.beginPath(); g.arc(px + T / 2, py + T * 0.15 + sy, 6, 0, Math.PI * 2); g.fill(); g.restore();
      }
    }
    else { g.fillStyle = C.jade; g.beginPath(); g.arc(px + T / 2, py + T * 0.15, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0B1A12'; g.fillRect(px + T / 2 - 1.5, py + T * 0.12, 3, 7) }
    // carved sun on the lintel
    g.fillStyle = C.gold; g.beginPath(); g.arc(px + T / 2, py - T * 0.95, 5, 0, Math.PI * 2); g.fill();
  }
  function drawCracked(g, w, x, y){
    const px = x * T, py = y * T;
    g.fillStyle = C.stone; g.fillRect(px, py, T, T);
    g.fillStyle = C.stoneLo; g.fillRect(px, py + T - 4, T, 4);
    g.fillStyle = C.stoneHi; g.fillRect(px, py, T, 3);
    g.strokeStyle = '#1F1A14'; g.lineWidth = 2.5; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(px + 8, py + 4); g.lineTo(px + 20, py + 18); g.lineTo(px + 14, py + 28); g.lineTo(px + 26, py + 44);
    g.moveTo(px + 20, py + 18); g.lineTo(px + 34, py + 14); g.lineTo(px + 42, py + 24); g.moveTo(px + 14, py + 28); g.lineTo(px + 5, py + 34); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(px + 10, py + 4); g.lineTo(px + 22, py + 18); g.stroke();
  }
  function drawItem(g, kind, x, y, t){
    const cx = x * T + T / 2, by = y * T + T - 6 + Math.sin(t / 250 + x) * 2;
    if(kind === 'gem' && theme === 'sea'){
      // in the Sunken Temple, gems are pearls resting in an open shell
      g.fillStyle = '#F4A6B8'; g.strokeStyle = '#C2577A'; g.lineWidth = 1.5;
      g.beginPath(); g.ellipse(cx, by - 4, 13, 5, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      const pg = g.createRadialGradient(cx - 3, by - 15, 1, cx, by - 12, 9); pg.addColorStop(0, '#FFFFFF'); pg.addColorStop(1, '#D9E3F0');
      g.fillStyle = pg; g.beginPath(); g.arc(cx, by - 12, 8, 0, Math.PI * 2); g.fill();
      if(Math.sin(t / 200 + x) > 0.7){ g.fillStyle = '#fff'; g.fillRect(cx + 7, by - 23, 2, 6); g.fillRect(cx + 5, by - 21, 6, 2) }
    } else if(kind === 'gem'){
      g.fillStyle = C.jade; g.strokeStyle = C.jadeLo; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx, by - 26); g.lineTo(cx + 11, by - 15); g.lineTo(cx, by - 2); g.lineTo(cx - 11, by - 15); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = C.jadeHi; g.beginPath(); g.moveTo(cx - 3, by - 21); g.lineTo(cx + 3, by - 17); g.lineTo(cx - 4, by - 13); g.fill();
      if(Math.sin(t / 200 + x) > 0.7){ g.fillStyle = '#fff'; g.fillRect(cx + 7, by - 27, 2, 6); g.fillRect(cx + 5, by - 25, 6, 2) }
    } else if(kind === 'key'){
      g.strokeStyle = C.gold; g.lineWidth = 4; g.beginPath(); g.arc(cx - 7, by - 14, 6, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(cx - 1, by - 14); g.lineTo(cx + 13, by - 14); g.moveTo(cx + 9, by - 14); g.lineTo(cx + 9, by - 8); g.moveTo(cx + 13, by - 14); g.lineTo(cx + 13, by - 9); g.stroke();
    } else if(kind === 'chest' || kind === 'open'){
      const y0 = y * T + T, open = kind === 'open';
      if(open){ g.save(); g.globalAlpha = 0.35 + 0.2 * Math.sin(t / 200); g.fillStyle = '#FFE9A0'; g.beginPath(); g.arc(cx, y0 - 22, 20, 0, Math.PI * 2); g.fill(); g.restore() }
      g.fillStyle = C.woodLo; g.fillRect(cx - 16, y0 - 20, 32, 20);
      g.fillStyle = C.wood; g.fillRect(cx - 14, y0 - 18, 28, 16);
      g.fillStyle = C.gold; g.fillRect(cx - 16, y0 - 12, 32, 3); g.fillRect(cx - 3, y0 - 15, 6, 7);
      g.fillStyle = C.woodLo;
      if(open){ g.fillRect(cx - 16, y0 - 34, 32, 8); g.fillStyle = C.gold; g.fillRect(cx - 16, y0 - 28, 32, 2) }
      else { g.beginPath(); g.moveTo(cx - 16, y0 - 20); g.quadraticCurveTo(cx, y0 - 34, cx + 16, y0 - 20); g.fill(); g.fillStyle = C.gold; g.fillRect(cx - 2, y0 - 27, 4, 8) }
      if(!open && Math.sin(t / 220 + x) > 0.8){ g.fillStyle = '#fff'; g.fillRect(cx + 9, y0 - 31, 2, 6); g.fillRect(cx + 7, y0 - 29, 6, 2) }
    } else if(kind === 'sword'){
      g.save(); g.translate(cx, by - 14); g.rotate(-Math.PI / 4);
      g.fillStyle = '#DDE6EA'; g.fillRect(-3, -22, 6, 26); g.beginPath(); g.moveTo(-3, -22); g.lineTo(0, -28); g.lineTo(3, -22); g.fill();
      g.fillStyle = '#9FB0B8'; g.fillRect(0, -22, 3, 26);
      g.fillStyle = C.gold; g.fillRect(-9, 4, 18, 4); g.fillStyle = C.woodLo; g.fillRect(-2.5, 8, 5, 9); g.fillStyle = C.gold; g.fillRect(-3, 17, 6, 4);
      g.restore();
      if(Math.sin(t / 200 + x) > 0.7){ g.fillStyle = '#fff'; g.fillRect(cx + 10, by - 30, 2, 6); g.fillRect(cx + 8, by - 28, 6, 2) }
    } else if(kind === 'shield'){
      g.fillStyle = C.woodLo; g.beginPath(); g.moveTo(cx - 14, by - 28); g.lineTo(cx + 14, by - 28); g.lineTo(cx + 13, by - 12); g.quadraticCurveTo(cx, by + 2, cx, by + 2); g.quadraticCurveTo(cx, by + 2, cx - 13, by - 12); g.closePath(); g.fill();
      g.fillStyle = '#2F6FDE'; g.beginPath(); g.moveTo(cx - 10, by - 25); g.lineTo(cx + 10, by - 25); g.lineTo(cx + 9, by - 13); g.lineTo(cx, by - 3); g.lineTo(cx - 9, by - 13); g.closePath(); g.fill();
      g.fillStyle = C.gold; g.fillRect(cx - 2, by - 24, 4, 19); g.fillRect(cx - 9, by - 17, 18, 4);
    } else if(kind === 'pickaxe'){
      g.save(); g.translate(cx, by - 14); g.rotate(Math.PI / 5);
      g.fillStyle = C.wood; g.fillRect(-2.5, -12, 5, 28); g.fillStyle = C.woodLo; g.fillRect(0, -12, 2.5, 28);
      g.fillStyle = '#AEBBC2'; g.beginPath(); g.moveTo(-17, -9); g.quadraticCurveTo(0, -20, 17, -9); g.lineTo(13, -6); g.quadraticCurveTo(0, -14, -13, -6); g.closePath(); g.fill();
      g.fillStyle = '#7C8A92'; g.fillRect(-4, -15, 8, 7);
      g.restore();
    } else if(kind === 'rope'){
      g.strokeStyle = '#C79A5B'; g.lineWidth = 4;
      for(let i = 0; i < 3; i++){ g.beginPath(); g.ellipse(cx, by - 12 - i * 3, 13 - i * 2, 7 - i, 0, 0, Math.PI * 2); g.stroke() }
      g.strokeStyle = '#8C6A3C'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(cx, by - 12, 13, 7, 0, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#C79A5B'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 11, by - 9); g.quadraticCurveTo(cx + 18, by - 2, cx + 14, by + 3); g.stroke();
    } else if(kind === 'log'){
      // a log: each one is crafted into 2 planks
      g.fillStyle = C.woodLo; g.beginPath(); g.ellipse(cx + 13, by - 9, 5, 8, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = C.wood; g.fillRect(cx - 14, by - 17, 27, 16);
      g.fillStyle = '#E8C99A'; g.beginPath(); g.ellipse(cx - 14, by - 9, 5, 8, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.woodLo; g.lineWidth = 1; g.beginPath(); g.arc(cx - 14, by - 9, 3, 0, Math.PI * 2); g.stroke();
    } else if(kind === 'plank'){
      // a small stack of wooden planks
      for(let i = 0; i < 3; i++){ g.fillStyle = i % 2 ? C.woodLo : C.wood; g.fillRect(cx - 16 + i * 2, by - 6 - i * 6, 30, 5); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(cx - 12 + i * 2, by - 5 - i * 6, 2, 3); g.fillRect(cx + 8 + i * 2, by - 5 - i * 6, 2, 3) }
    } else if(kind === 'blade'){
      // the Temple Blade: a long silver-blue blade with a glowing fire crystal in the hilt
      g.save(); g.translate(cx, by - 14); g.rotate(-Math.PI / 4);
      g.fillStyle = 'rgba(125,211,252,' + (0.3 + 0.2 * Math.sin(t / 200)) + ')'; g.beginPath(); g.ellipse(0, -10, 9, 22, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#E0F2FE'; g.fillRect(-3.5, -26, 7, 30); g.beginPath(); g.moveTo(-3.5, -26); g.lineTo(0, -33); g.lineTo(3.5, -26); g.fill();
      g.fillStyle = '#7DD3FC'; g.fillRect(0, -26, 3.5, 30);
      g.fillStyle = C.gold; g.fillRect(-11, 4, 22, 4); g.fillStyle = C.woodLo; g.fillRect(-2.5, 8, 5, 9);
      g.fillStyle = '#FF7A1A'; g.beginPath(); g.arc(0, 6, 3.5, 0, Math.PI * 2); g.fill();
      g.restore();
    } else if(kind === 'potion'){
      g.fillStyle = C.glass; g.fillRect(cx - 4, by - 30, 8, 8);
      g.fillStyle = C.wood; g.fillRect(cx - 5, by - 33, 10, 4);
      g.fillStyle = C.potion; g.beginPath(); g.arc(cx, by - 12, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(cx - 4, by - 16, 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; heart(g, cx, by - 11, 4);
    }
  }
  // Clue stone (Unit 6): a stone tablet with a number carved in it. hero.read() reads it.
  function drawSign(g, x, y, n){
    const px = x * T + T / 2, by = y * T + T;
    g.fillStyle = '#7A6848'; g.fillRect(px - 3, by - 14, 6, 14);
    g.fillStyle = '#9AA59A'; g.strokeStyle = '#5E665A'; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(px - 13, by - 38, 26, 26, 5) : g.rect(px - 13, by - 38, 26, 26); g.fill(); g.stroke();
    g.font = 'bold 16px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#1C292C'; g.fillText(String(n), px, by - 19); g.textAlign = 'left';
  }
  // Vault door (Unit 6): a round steel door with a number dial. hero.unlock(code) opens it.
  function drawVault(g, x, y, t){
    const px = x * T + T / 2, py = y * T + T / 2;
    g.fillStyle = '#4B5563'; g.fillRect(x * T + 2, y * T - 4, T - 4, T + 4);
    g.fillStyle = '#9CA3AF'; g.strokeStyle = '#374151'; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 18, 0, Math.PI * 2); g.fill(); g.stroke();
    g.save(); g.translate(px, py); g.rotate(Math.sin(t / 900) * 0.4); g.strokeStyle = '#1F2937'; g.lineWidth = 2;
    for(let i = 0; i < 8; i++){ g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(10, 0); g.lineTo(15, 0); g.stroke() }
    g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.fill(); g.restore();
    g.font = 'bold 11px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#FDE68A'; g.fillText('CODE ?', px, y * T - 8); g.textAlign = 'left';
  }
  // A plank of the bridge the explorer built over a gap
  function drawPlank(g, x, y){
    const px = x * T, py = y * T;
    g.fillStyle = C.wood; g.fillRect(px - 1, py, T + 2, 10); g.fillStyle = C.woodLo; g.fillRect(px - 1, py + 8, T + 2, 3);
    g.fillStyle = '#3A2A10'; g.fillRect(px + 5, py + 3, 3, 3); g.fillRect(px + T - 8, py + 3, 3, 3);
    g.strokeStyle = '#C79A5B'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py - 14); g.lineTo(px + T, py - 14); g.stroke();   // rope rail
  }
  // Floodgate wheel (Lesson 15): a brass wheel on a post. Water pours from the pipe above until it is shut. Dots = turns done / turns needed.
  function drawWheel(g, x, y, v, t, spin, H){
    const px = x * T + T / 2, by = y * T + T, shut = v.turns >= v.need;
    if(!shut){
      // water pouring out of the pipe in the ceiling
      g.fillStyle = '#4A5F66'; g.fillRect(px - 7, 0, 14, 10);
      const gr = g.createLinearGradient(px - 5, 0, px + 5, 0); gr.addColorStop(0, 'rgba(127,208,230,.5)'); gr.addColorStop(0.5, 'rgba(200,240,255,.85)'); gr.addColorStop(1, 'rgba(127,208,230,.5)');
      g.fillStyle = gr; g.fillRect(px - 5, 10, 10, by - 26);
      g.fillStyle = 'rgba(220,245,255,.8)'; for(let i = 0; i < 4; i++){ const yy = 10 + ((t / 3 + i * 30) % Math.max(10, by - 36)); g.fillRect(px - 3 + (i % 2) * 4, yy, 2, 6) }
    } else { g.fillStyle = '#4A5F66'; g.fillRect(px - 7, 0, 14, 10); g.fillStyle = '#2E3D42'; g.fillRect(px - 5, 8, 10, 4) }
    g.fillStyle = '#5A4630'; g.fillRect(px - 3, by - 26, 6, 26);
    g.save(); g.translate(px, by - 30); g.rotate(spin + v.turns * Math.PI / 3);
    g.strokeStyle = shut ? '#38C98A' : '#C98A2B'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 13, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 3; for(let i = 0; i < 3; i++){ g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.stroke() }
    g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, 4, 0, Math.PI * 2); g.fill();
    g.restore();
    const n = v.need, w0 = n * 8; for(let i = 0; i < n; i++){ g.fillStyle = i < v.turns ? '#38C98A' : 'rgba(0,0,0,.45)'; g.fillRect(px - w0 / 2 + i * 8, by - 58, 6, 5) }
    if(shut){ g.font = 'bold 11px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#B7F7D5'; g.fillText('SHUT', px, by - 62); g.textAlign = 'left' }
  }
  // The forge (Lesson 15): a stone furnace with bellows and an anvil. Fire grows with each pump; marks show hammer hits.
  function drawForge(g, f, t, hit){
    const px = f.x * T + T / 2, by = f.y * T + T, heat = f.heatNeed ? Math.min(1, f.heat / f.heatNeed) : 1;
    // furnace behind
    g.fillStyle = '#4A3F3C'; g.fillRect(px - 22, by - 44, 26, 44); g.fillStyle = '#2A2220'; g.fillRect(px - 18, by - 30, 18, 16);
    const fl = 4 + heat * 12;
    for(let i = 0; i < 3; i++){ g.fillStyle = ['#FF6A2A', '#FFB347', '#FFE08A'][i]; g.beginPath(); g.moveTo(px - 16 + i * 2, by - 14); g.quadraticCurveTo(px - 9, by - 14 - fl * (1 - i * 0.25) - Math.sin(t / 90 + i) * 3, px - 2 - i * 2, by - 14); g.fill() }
    if(heat >= 1){ g.fillStyle = 'rgba(255,140,40,' + (0.18 + 0.08 * Math.sin(t / 150)) + ')'; g.beginPath(); g.arc(px - 9, by - 22, 26, 0, Math.PI * 2); g.fill() }
    g.fillStyle = '#5E5250'; g.fillRect(px - 24, by - 48, 30, 5);
    // bellows on the side
    g.fillStyle = '#7B5530'; g.beginPath(); g.moveTo(px - 30, by - 8); g.lineTo(px - 22, by - 14 + Math.sin(t / 200) * 1.5); g.lineTo(px - 22, by - 4); g.closePath(); g.fill();
    // anvil in front with the metal on it
    g.fillStyle = '#2E3138'; g.fillRect(px + 2, by - 6, 16, 6); g.fillRect(px + 6, by - 14, 8, 8);
    g.fillStyle = '#4B4F57'; g.beginPath(); g.moveTo(px - 2, by - 20); g.lineTo(px + 22, by - 20); g.lineTo(px + 18, by - 14); g.lineTo(px + 2, by - 14); g.closePath(); g.fill();
    if(!f.done){ g.fillStyle = heat >= 1 ? (hit ? '#FFF3B0' : '#FF8A3D') : '#8B95A3'; g.fillRect(px + 3, by - 24, 16, 4) }
    const n = f.need, w0 = n * 8; for(let i = 0; i < n; i++){ g.fillStyle = i < f.hits ? '#F2C14A' : 'rgba(0,0,0,.45)'; g.fillRect(px - w0 / 2 + i * 8, by - 62, 6, 5) }
    if(f.heatNeed){ g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(px - 20, by - 54, 40, 4); g.fillStyle = heat >= 1 ? '#FF6A2A' : '#FFB347'; g.fillRect(px - 20, by - 54, 40 * heat, 4) }
    if(f.done){ g.font = 'bold 11px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#FFE08A'; g.fillText('READY', px, by - 66); g.textAlign = 'left' }
  }
  function heart(g, x, y, r){ g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 2, y - r * 0.5, x - r * 0.6, y - r * 1.8, x, y - r * 0.6); g.bezierCurveTo(x + r * 0.6, y - r * 1.8, x + r * 2, y - r * 0.5, x, y + r); g.fill() }
  PQ.heart = heart;
  function drawGate(g, x, y){
    const px = x * T, py = y * T;
    g.fillStyle = C.woodLo; g.fillRect(px + 4, py - 6, T - 8, 6);
    g.fillStyle = C.wood; for(let i = 0; i < 4; i++) g.fillRect(px + 7 + i * 10, py, 6, T);
    g.fillStyle = C.woodLo; g.fillRect(px + 4, py + T * 0.3, T - 8, 5); g.fillRect(px + 4, py + T * 0.7, T - 8, 5);
    g.fillStyle = C.gold; g.fillRect(px + T / 2 - 5, py + T * 0.42, 10, 10); g.fillStyle = '#3A2A10'; g.fillRect(px + T / 2 - 1, py + T * 0.45, 2, 5);
  }
  function drawGuard(g, x, y, gd, t, hitFlash){
    const px = x * T + T / 2, by = y * T + T;
    g.save(); if(hitFlash) g.translate(Math.sin(t / 20) * 3, 0);
    g.fillStyle = C.guardLo; g.fillRect(px - 15, by - 10, 12, 10); g.fillRect(px + 3, by - 10, 12, 10);
    g.fillStyle = hitFlash ? '#E9D9B0' : C.guard; g.fillRect(px - 17, by - 42, 34, 34);
    g.fillRect(px - 13, by - 58, 26, 18);
    g.fillStyle = C.moss; g.fillRect(px - 17, by - 42, 34, 4); g.fillRect(px - 13, by - 58, 26, 3);
    g.fillStyle = C.guardLo; g.fillRect(px - 17, by - 28, 34, 3);
    // carved face, glowing eyes facing left
    g.fillStyle = C.eye; g.fillRect(px - 10, by - 52, 6, 4); g.fillRect(px + 1, by - 52, 6, 4);
    g.fillStyle = C.guardLo; g.fillRect(px - 8, by - 45, 14, 2);
    // stone club
    g.fillStyle = C.woodLo; g.fillRect(px - 26, by - 46, 4, 26); g.fillStyle = C.guardLo; g.fillRect(px - 30, by - 54, 12, 12);
    g.restore();
    // strength pips
    for(let i = 0; i < gd.max; i++){ g.fillStyle = i < gd.hp ? C.eye : 'rgba(0,0,0,.35)'; g.fillRect(px - gd.max * 5 + i * 10, by - 70, 8, 5) }
  }

  // Temple guard: red tunic, bronze mask, jade crest, curved sword. Faces the explorer.
  // Red marks above = hit points left. The blade badge = how hard it strikes back.
  function drawWarrior(g, x, y, gd, t, hitFlash, face, lunge){
    const px = x * T + T / 2, by = y * T + T;
    g.save(); g.translate(px + (hitFlash ? Math.sin(t / 20) * 3 : 0) + lunge * face * 9, by); g.scale(face, 1);
    g.fillStyle = '#3B2A1E'; g.fillRect(-9, -16, 6, 16); g.fillRect(3, -16, 6, 16);
    g.fillStyle = '#2A1C12'; g.fillRect(-10, -3, 8, 3); g.fillRect(3, -3, 8, 3);
    g.fillStyle = hitFlash ? '#F3D9B0' : '#A8322D'; g.beginPath(); g.moveTo(-12, -14); g.lineTo(12, -14); g.lineTo(9, -38); g.lineTo(-9, -38); g.closePath(); g.fill();
    g.fillStyle = C.gold; g.fillRect(-12, -22, 24, 3); g.fillRect(-2, -38, 4, 16);
    g.strokeStyle = '#7A2420'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -35); g.lineTo(-10, -22); g.stroke();
    g.fillStyle = C.jade; g.beginPath(); g.moveTo(-4, -54); g.lineTo(-16, -66); g.lineTo(-11, -52); g.closePath(); g.fill();
    g.fillStyle = C.goldLo; g.fillRect(-8, -54, 16, 16);
    g.fillStyle = C.gold; g.fillRect(-8, -54, 16, 4); g.fillRect(-8, -42, 16, 2);
    g.fillStyle = '#1A0E08'; g.fillRect(1, -48, 5, 3); g.fillRect(-5, -48, 4, 3);
    const stance = gd.duel ? gd.moves[gd.mi % gd.moves.length] : null;
    const ang = lunge ? -0.2 + lunge * 1.2 : stance === 'sword' ? -1.5 + Math.sin(t / 120) * 0.12 : -0.6 + Math.sin(t / 500) * 0.08;
    g.strokeStyle = '#7A2420'; g.beginPath(); g.moveTo(6, -35); const hx = 6 + Math.cos(ang) * 11, hy = -35 + Math.sin(ang) * 11 + 8; g.lineTo(hx, hy); g.stroke();
    g.strokeStyle = C.blade; g.lineWidth = 3.5; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx + 10, hy - 6, hx + 14, hy - 20); g.stroke();
    g.fillStyle = C.gold; g.fillRect(hx - 3, hy - 2, 6, 3);
    if(stance === 'shield'){
      // big round shield held up in front
      g.fillStyle = '#2B6CB0'; g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.arc(9, -30, 12, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = C.gold; g.beginPath(); g.arc(9, -30, 3.5, 0, Math.PI * 2); g.fill();
    } else if(stance === 'sword'){ g.fillStyle = '#5B7FA6'; g.beginPath(); g.ellipse(-12, -28, 4, 9, 0, 0, Math.PI * 2); g.fill() }   // shield lowered on its back
    g.restore();
    if(stance){
      // what it is about to do, in words a student can read before coding
      const lab = stance === 'sword' ? '⚔ sword' : '🛡 shield', col = stance === 'sword' ? '#C53030' : '#2B6CB0';
      g.font = 'bold 12px system-ui, sans-serif'; const tw = g.measureText(lab).width + 12, bx = px - tw / 2, byy = by - 104 - (Math.ceil(gd.max / 6) - 1) * 7;
      g.fillStyle = col; g.fillRect(bx, byy, tw, 18); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(lab, bx + 6, byy + 13);
    }
    const per = Math.min(gd.max, 6), rows = Math.ceil(gd.max / 6);
    for(let i = 0; i < gd.max; i++){ const r = Math.floor(i / 6), c = i % 6; g.fillStyle = i < gd.hp ? '#EF5B50' : 'rgba(0,0,0,.35)'; g.fillRect(px - per * 4.5 + c * 9, by - 78 - (rows - 1 - r) * 7, 7, 5) }
    if(gd.power){
      const bx = px + per * 4.5 + 3, byy = by - 84 - (rows - 1) * 7;
      g.fillStyle = 'rgba(11,26,20,.85)'; g.fillRect(bx, byy, 26, 15);
      g.strokeStyle = C.blade; g.lineWidth = 2; g.beginPath(); g.moveTo(bx + 4, byy + 12); g.lineTo(bx + 11, byy + 4); g.stroke();
      g.font = 'bold 12px system-ui, sans-serif'; g.fillStyle = '#FFD3CF'; g.textAlign = 'left'; g.fillText(gd.power, bx + 14, byy + 12);
    }
  }
  // The Gate Keeper: a tall stone knight with a great sword who stands in front of the exit. Only the Temple Blade can break its armor.
  function drawKeeper(g, x, y, gd, t, hitFlash, face, lunge){
    const px = x * T + T / 2, by = y * T + T, breathe = Math.sin(t / 700) * 1.2;
    g.save(); g.translate(px + (hitFlash ? Math.sin(t / 18) * 2 : 0) + lunge * face * 8, by); g.scale(face * 1.25, 1.25);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(0, 0, 16, 3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4B4F57'; g.fillRect(-10, -18, 8, 18); g.fillRect(2, -18, 8, 18);
    g.fillStyle = '#2E3138'; g.fillRect(-11, -4, 10, 4); g.fillRect(1, -4, 10, 4);
    g.translate(0, -breathe);
    g.fillStyle = hitFlash ? '#E6EEF5' : gd.name ? '#2F7F7A' : '#6B7280'; g.beginPath(); g.moveTo(-14, -16); g.lineTo(14, -16); g.lineTo(12, -44); g.lineTo(-12, -44); g.closePath(); g.fill();
    g.strokeStyle = '#3F444D'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-12, -30); g.lineTo(12, -30); g.moveTo(0, -44); g.lineTo(0, -16); g.stroke();
    g.fillStyle = C.gold; g.fillRect(-14, -20, 28, 3);
    g.fillStyle = '#8B95A3'; g.beginPath(); g.arc(-13, -42, 6, 0, Math.PI * 2); g.arc(13, -42, 6, 0, Math.PI * 2); g.fill();   // shoulder plates
    // helmet with a glowing visor and a red crest
    g.fillStyle = '#7C8593'; g.fillRect(-9, -62, 18, 18); g.beginPath(); g.arc(0, -62, 9, Math.PI, 0); g.fill();
    g.fillStyle = '#B91C1C'; for(let i = 0; i < 5; i++){ g.beginPath(); g.ellipse(-6 + i * 3, -73 + Math.abs(i - 2), 2, 5, -0.4 + i * 0.2, 0, Math.PI * 2); g.fill() }
    const glow = 0.6 + 0.4 * Math.sin(t / 260);
    g.fillStyle = 'rgba(255,90,40,' + glow + ')'; g.fillRect(-6, -56, 12, 3);
    g.fillStyle = 'rgba(255,140,60,' + glow * 0.3 + ')'; g.beginPath(); g.arc(0, -55, 9, 0, Math.PI * 2); g.fill();
    // great sword planted in front
    const ang = lunge ? -1.2 + lunge * 1.6 : 0;
    g.save(); g.translate(10, -30); g.rotate(ang);
    g.fillStyle = '#4A3020'; g.fillRect(-2, -8, 4, 10); g.fillStyle = C.gold; g.fillRect(-8, 2, 16, 3);
    g.fillStyle = '#C7D2DB'; g.beginPath(); g.moveTo(-3, 5); g.lineTo(3, 5); g.lineTo(2, 34); g.lineTo(0, 38); g.lineTo(-2, 34); g.closePath(); g.fill();
    g.restore();
    g.restore();
    const stance = gd.duel ? gd.moves[gd.mi % gd.moves.length] : null;
    if(stance === 'shield'){ g.save(); g.translate(px + face * 14, by - 40); g.fillStyle = '#5B6470'; g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, 4, 0, Math.PI * 2); g.fill(); g.restore() }
    // hit points (only once it can be hurt) and what it is about to do
    if(gd.duel || gd.hp < gd.max){ const per = Math.min(gd.max, 10), rows = Math.ceil(gd.max / 10);
      for(let i = 0; i < gd.max; i++){ const r = Math.floor(i / 10), c = i % 10; g.fillStyle = i < gd.hp ? '#EF5B50' : 'rgba(0,0,0,.35)'; g.fillRect(px - per * 4.5 + c * 9, by - 120 - (rows - 1 - r) * 7, 7, 5) } }
    if(stance){ const lab = stance === 'sword' ? '⚔ sword' : '🛡 shield', col = stance === 'sword' ? '#C53030' : '#2B6CB0';
      g.font = 'bold 12px system-ui, sans-serif'; const tw = g.measureText(lab).width + 12; g.fillStyle = col; g.fillRect(px - tw / 2, by - 146, tw, 18); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(lab, px - tw / 2 + 6, by - 133) }
    g.font = 'bold 11px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(11,26,20,.85)';
    const nm = gd.name || 'GATE KEEPER', lw = g.measureText(nm).width + 10; g.fillRect(px - lw / 2, by - 104, lw, 15);
    g.fillStyle = '#FFD3A0'; g.fillText(nm, px, by - 93); g.textAlign = 'left';
  }
  // A friend waiting in a bamboo cage. who: monkey | parrot | brother | kids | cub | turtle | dragon
  function drawCaptive(g, cp, freed, t){
    const px = cp.x * T + T / 2, by = cp.y * T + T, hop = freed ? Math.abs(Math.sin(t / 160)) * 6 : 0;
    g.save(); g.translate(px, by - hop);
    const who = cp.who;
    if(who === 'monkey' || who === 'cub'){
      const fur = who === 'monkey' ? '#8A5A33' : '#D9A441', face = who === 'monkey' ? '#E3B98A' : '#F2DDA6';
      g.strokeStyle = fur; g.lineWidth = 3; g.beginPath(); g.moveTo(8, -8); g.quadraticCurveTo(18, -14, 14, -24); g.stroke();
      g.fillStyle = fur; g.beginPath(); g.ellipse(0, -10, 9, 9, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(0, -24, 8, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(-8, -28, 3.5, 0, Math.PI * 2); g.arc(8, -28, 3.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = face; g.beginPath(); g.ellipse(0, -22, 5, 4, 0, 0, Math.PI * 2); g.fill();
      if(who === 'cub'){ g.fillStyle = '#5A3A10'; [[-6, -12], [5, -8], [0, -14], [-3, -6]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 1.6, 0, Math.PI * 2); g.fill() }) }
      g.fillStyle = '#1C1410'; g.fillRect(-3, -26, 2, 2); g.fillRect(2, -26, 2, 2);
    } else if(who === 'dragon'){
      // Ember, the baby dragon (Lesson 12): red-orange body, little wings that flap when freed, a curly tail.
      const body = '#E2553A', belly = '#FFC48A', wing = '#F08A4B', flap = freed ? Math.sin(t / 90) * 0.5 : 0;
      g.strokeStyle = body; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(7, -7); g.quadraticCurveTo(18, -6, 16, -15); g.stroke();
      g.fillStyle = '#FFB020'; g.beginPath(); g.moveTo(16, -15); g.lineTo(20, -19); g.lineTo(14, -18); g.fill();
      g.fillStyle = wing; [-1, 1].forEach(sd => { g.save(); g.translate(sd * 4, -16); g.rotate(sd * (0.5 + flap)); g.beginPath(); g.moveTo(0, 0); g.lineTo(sd * 13, -9); g.lineTo(sd * 10, 1); g.lineTo(sd * 6, -2); g.closePath(); g.fill(); g.restore() });
      g.fillStyle = body; g.beginPath(); g.ellipse(0, -10, 8, 9, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = belly; g.beginPath(); g.ellipse(-1, -8, 4.5, 6, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = body; g.beginPath(); g.ellipse(-3, -24, 8, 7, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(-10, -22, 5, 3.5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#FFE08A'; g.beginPath(); g.moveTo(-6, -30); g.lineTo(-8, -36); g.lineTo(-3, -31); g.moveTo(0, -30); g.lineTo(1, -36); g.lineTo(3, -30); g.fill();
      g.fillStyle = '#1C1410'; g.beginPath(); g.arc(-5, -25, 1.6, 0, Math.PI * 2); g.fill(); g.fillRect(-13, -23, 1.5, 1.5);
      if(freed && Math.sin(t / 300) > 0.6){ g.fillStyle = 'rgba(255,170,40,.8)'; g.beginPath(); g.moveTo(-15, -22); g.lineTo(-24, -26); g.lineTo(-22, -20); g.lineTo(-25, -17); g.closePath(); g.fill() }
    } else if(who === 'turtle'){
      const sh = '#2F855A', shHi = '#68D391', skin = '#A3D9A5';
      g.fillStyle = skin; g.beginPath(); g.ellipse(-13, -7, 5, 3, -0.4, 0, Math.PI * 2); g.ellipse(12, -5, 5, 3, 0.4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(-15, -16, 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = sh; g.beginPath(); g.ellipse(0, -12, 13, 9, 0, Math.PI, 0); g.lineTo(13, -9); g.lineTo(-13, -9); g.fill();
      g.strokeStyle = shHi; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-6, -9); g.lineTo(-3, -18); g.lineTo(4, -18); g.lineTo(7, -9); g.stroke();
      g.fillStyle = '#1C1410'; g.fillRect(-17, -18, 2, 2);
    } else if(who === 'parrot'){
      g.fillStyle = '#2E8BD6'; g.beginPath(); g.ellipse(2, -8, 4, 9, 0.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#E2445C'; g.beginPath(); g.ellipse(0, -16, 7, 10, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(0, -28, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = C.gold; g.beginPath(); g.ellipse(-3, -16, 4, 7, -0.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#EDE3C8'; g.beginPath(); g.moveTo(-5, -29); g.lineTo(-11, -26); g.lineTo(-5, -24); g.fill();
      g.fillStyle = '#1C1410'; g.fillRect(-3, -31, 2, 2);
    } else {
      const kids = who === 'kids' ? [[-8, 0.8, '#E07B9A'], [8, 0.75, '#6CA6E0']] : [[0, 0.85, C.scarf]];
      kids.forEach(([ox, sc, shirt]) => {
        g.save(); g.translate(ox, 0); g.scale(sc, sc);
        g.strokeStyle = C.pants; g.lineWidth = 5; g.beginPath(); g.moveTo(-3, -16); g.lineTo(-4, 0); g.moveTo(3, -16); g.lineTo(4, 0); g.stroke();
        g.fillStyle = shirt; g.fillRect(-7, -32, 14, 16);
        g.strokeStyle = C.skin; g.lineWidth = 4; const wave = freed ? -2.6 + Math.sin(t / 120) * 0.4 : 0.3;
        g.beginPath(); g.moveTo(6, -29); g.lineTo(6 + Math.sin(wave) * 10, -29 + Math.cos(wave) * 10); g.stroke();
        g.fillStyle = C.skin; g.beginPath(); g.arc(0, -38, 7, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#2A1A10'; g.fillRect(-7, -45, 14, 4); g.fillStyle = '#1C292C'; g.fillRect(-3, -39, 2, 2); g.fillRect(2, -39, 2, 2);
        if(who === 'brother'){ g.fillStyle = C.hat; g.beginPath(); g.ellipse(0, -44, 10, 2.5, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = C.hatLo; g.fillRect(-5, -51, 10, 7) }
        g.restore();
      });
    }
    g.restore();
    // bamboo cage: lifted up once the friend is freed
    g.save(); g.translate(px, by);
    if(freed){ g.globalAlpha = 0.8; g.translate(0, -T * 0.8) }   // cage lifted up
    g.strokeStyle = '#C9A646'; g.lineWidth = 3;
    for(let i = -2; i <= 2; i++){ g.beginPath(); g.moveTo(i * 9, 0); g.lineTo(i * 9, -T + 2); g.stroke() }
    g.fillStyle = '#8A6A22'; g.fillRect(-21, -T, 42, 5); g.fillRect(-21, -4, 42, 4);
    g.restore();
  }

  // The explorer: wide-brim hat, orange scarf, teal shirt, short sword. pose: idle | run | jump | climb | attack | drink | hurt | win | fall
  // Gear the student unlocked: outfit changes colors (and adds goggles or a helmet), weapon changes the blade.
  const OUTFITS = {
    explorer: {},
    ranger: {shirt: '#4D7C0F', hat: '#3F4A1F', hatLo: '#2C3415', scarf: '#FACC15', pants: '#8A7A55'},
    fire: {shirt: '#B91C1C', hat: '#27272A', hatLo: '#18181B', scarf: '#F59E0B', pants: '#44403C', boot: '#7C2D12', goggles: true},
    diver: {shirt: '#0E7490', hat: '#0E7490', hatLo: '#155E75', scarf: '#FBBF24', pants: '#164E63', helmet: true},
  };
  const WEAPONS = {sword: {blade: '#DDE6EA'}, golden: {blade: '#F2C14A', glow: 'rgba(255,215,90,.45)'}, flame: {blade: '#FF7A1A', glow: 'rgba(255,120,30,.55)'}, axe: {blade: '#9CA3AF', axe: true}, trident: {blade: '#7DD3FC', trident: true}};
  PQ.outfits = Object.keys(OUTFITS); PQ.weapons = Object.keys(WEAPONS);
  WEAPONS.temple = {blade: '#BFE9FF', glow: 'rgba(125,211,252,.6)'};   // the Temple Blade, once forged (not a gear choice)
  function drawHero(g, x, y, dir, pose, ph, t, shield, gear){
    const saved = {...C}, wp = gear && gear.noWeapon ? {none: true} : WEAPONS[(gear && gear.weapon) || 'sword'] || WEAPONS.sword, of = OUTFITS[(gear && gear.outfit) || 'explorer'] || {};
    Object.assign(C, of, {blade: wp.blade});
    try { drawHeroBody(g, x, y, dir, pose, ph, t, shield, wp, of) } finally { Object.assign(C, saved) }
  }
  function drawHeroBody(g, x, y, dir, pose, ph, t, shield, wp, of){
    const cx = x * T + T / 2, by = y * T + T;
    g.save(); g.translate(cx, by); g.scale(dir, 1);
    const swing = pose === 'run' ? Math.sin(ph * Math.PI * 2) : 0;
    const bob = pose === 'run' ? Math.abs(Math.sin(ph * Math.PI * 2)) * 2 : pose === 'idle' ? Math.sin(t / 400) * 0.8 : 0;
    g.translate(0, -bob);
    if(pose === 'hurt'){ g.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(t / 50)) }
    // legs
    g.strokeStyle = C.pants; g.lineWidth = 6; g.lineCap = 'round';
    const legA = pose === 'jump' ? -0.9 : pose === 'climb' ? -0.7 : swing * 0.6, legB = pose === 'jump' ? 0.5 : pose === 'climb' ? 0.3 : -swing * 0.6;
    [[legA, -3], [legB, 3]].forEach(([a, ox]) => {
      g.beginPath(); g.moveTo(ox * 0.6, -18); const fx = ox * 0.6 + Math.sin(a) * 14, fy = -18 + Math.cos(a) * 14; g.lineTo(fx, fy); g.stroke();
      g.fillStyle = C.boot; g.fillRect(fx - 3, fy - 2, 8, 5);
    });
    // body
    g.fillStyle = C.shirt; g.beginPath(); g.moveTo(-8, -19); g.lineTo(8, -19); g.lineTo(7, -36); g.lineTo(-7, -36); g.closePath(); g.fill();
    g.fillStyle = C.boot; g.fillRect(-8, -21, 16, 3);   // belt
    // back arm
    g.strokeStyle = C.skin; g.lineWidth = 4;
    const armBack = pose === 'climb' ? -2.6 : pose === 'jump' ? -2.2 : pose === 'win' ? -2.8 : -swing * 0.7;
    g.beginPath(); g.moveTo(-3, -33); g.lineTo(-3 + Math.sin(armBack) * 12, -33 + Math.cos(armBack) * 12); g.stroke();
    // head + scarf
    g.fillStyle = C.skin; g.beginPath(); g.arc(1, -42, 7, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1C292C'; g.fillRect(4, -44, 2, 2);
    g.fillStyle = C.scarf; g.fillRect(-7, -37, 14, 4);
    const flap = Math.sin(t / 150) * 2 + (pose === 'run' ? 3 : 0);
    g.beginPath(); g.moveTo(-6, -36); g.lineTo(-15, -33 + flap * 0.3); g.lineTo(-14, -30 + flap * 0.4); g.lineTo(-6, -33); g.fill();
    // hat
    g.fillStyle = C.hat; g.beginPath(); g.ellipse(1, -47, 13, 3.2, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = C.hatLo; g.fillRect(-6, -55, 13, 8); g.fillStyle = C.hat; g.fillRect(-6, -55, 13, 3);
    if(of.goggles){ g.fillStyle = '#FBBF24'; g.fillRect(-4, -51, 12, 3); g.fillStyle = '#7DD3FC'; g.fillRect(3, -51, 4, 3) }
    if(of.helmet){ g.strokeStyle = 'rgba(200,240,255,.9)'; g.lineWidth = 2; g.fillStyle = 'rgba(160,220,255,.25)'; g.beginPath(); g.arc(1, -44, 12, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = C.gold; g.fillRect(-11, -35, 24, 3) }
    // front arm + sword
    let armF = pose === 'attack' ? (-2.4 + ph * 3.4) : pose === 'climb' ? -2.9 : pose === 'drink' ? -2.4 : pose === 'win' ? -2.8 : swing * 0.7 + 0.2;
    if(pose === 'jump') armF = 1.6;
    const hx = 4 + Math.sin(armF) * 12, hy = -33 + Math.cos(armF) * 12;
    g.strokeStyle = C.skin; g.beginPath(); g.moveTo(4, -33); g.lineTo(hx, hy); g.stroke();
    if(pose === 'drink'){ g.fillStyle = C.potion; g.beginPath(); g.arc(hx, hy - 2, 4, 0, Math.PI * 2); g.fill() }
    else if(!wp.none){
      const sa = pose === 'attack' ? armF + 0.3 : pose === 'climb' ? 0.4 : 0.9;
      const tx = hx + Math.sin(sa) * 18, ty = hy + Math.cos(sa) * -18 * -1 * -1 + (pose === 'attack' ? 0 : -14);
      if(wp.glow){ g.strokeStyle = wp.glow; g.lineWidth = 8; g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke() }
      if(wp.axe || wp.trident){ g.strokeStyle = '#7A4E2A'; g.lineWidth = 3; g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke() }
      else { g.strokeStyle = C.blade; g.lineWidth = 3; g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke() }
      if(wp.axe){ const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; g.fillStyle = C.blade; g.beginPath(); g.moveTo(tx - dx / L * 2, ty - dy / L * 2); g.lineTo(tx + nx * 9 - dx / L * 6, ty + ny * 9 - dy / L * 6); g.lineTo(tx + nx * 9 + dx / L * 3, ty + ny * 9 + dy / L * 3); g.closePath(); g.fill() }
      if(wp.trident){ const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux; g.strokeStyle = C.blade; g.lineWidth = 2; g.beginPath(); g.moveTo(tx - nx * 5, ty - ny * 5); g.lineTo(tx + nx * 5, ty + ny * 5); [-5, 0, 5].forEach(o => { g.moveTo(tx + nx * o, ty + ny * o); g.lineTo(tx + nx * o + ux * 6, ty + ny * o + uy * 6) }); g.stroke() }
      g.fillStyle = C.goldLo; g.fillRect(hx - 3, hy - 2, 6, 3);
    }
    if(shield || pose === 'defend' || pose === 'block'){
      const up = pose === 'defend' || pose === 'block', sx = up ? 11 : 7, sy = up ? -34 : -27;
      g.fillStyle = '#7A4E2A'; g.beginPath(); g.ellipse(sx, sy, 5, 11, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.gold; g.lineWidth = 2; g.stroke(); g.fillStyle = C.gold; g.beginPath(); g.arc(sx, sy, 2.5, 0, Math.PI * 2); g.fill();
      if(pose === 'block' && ph < 0.6){ g.strokeStyle = 'rgba(255,255,255,' + (0.9 - ph) + ')'; g.lineWidth = 3; g.beginPath(); g.arc(sx + 4, sy, 10 + ph * 16, -1, 1); g.stroke() }
    }
    if(pose === 'attack' && ph > 0.3 && ph < 0.8){ g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(4, -33, 26, -1.2, 0.6); g.stroke() }
    g.restore();
  }
  PQ.drawHero = drawHero;

  // ---------- player: animates the events ----------
  const DUR = {mine: 480, start: 200, step: 260, jump: 520, climb: 520, fall: 160, turn: 180, take: 380, drink: 600, attack: 420, hurt: 420, bump: 380, shrug: 600, open: 300, die: 900, win: 1200, print: 120, defend: 380, block: 460, call: 460, wheel: 380, pump: 360, hammer: 440, read: 520, build: 700};
  PQ.Player = class {
    constructor(canvas, hooks = {}){ this.cv = canvas; this.g = canvas.getContext('2d'); this.hooks = hooks; this.speed = 1; this.t0 = performance.now(); this.loop = this.loop.bind(this); requestAnimationFrame(this.loop) }
    setLevel(level){
      this.level = level; this.world = load(level); this.fx = []; this.waterLv = null; this.shake = this.flash = this.land = null; this.doorWas = undefined; this.doorAt = 0; this.events = null; this.i = 0; this.state = snap(this.world); this.cur = null; this.say = null; this.done = null;
      this.cv.width = this.world.W * T; this.cv.height = this.world.H * T + 34;
      if(this.hooks.onState) this.hooks.onState(this.state, this.world);
    }
    reset(){ this.setLevel(this.level) }
    play(events, onDone){ this.events = events; this.i = 0; this.state = events[0].s; this.cur = null; this.done = onDone; this.say = null; this.next() }
    stop(){ this.events = null; this.cur = null }
    destroy(){ this.stop(); this.dead = true }
    // Little effects: dust, sparks, coins, confetti. Each one flies, falls and fades on its own.
    spawn(x, y, o = {}){ (this.fx = this.fx || []).push({x, y, vx: o.vx || 0, vy: o.vy || 0, g: o.g != null ? o.g : 300, life: o.life || 600, age: -(o.delay || 0), r: o.r || 3, c: o.c || '#fff', shape: o.shape || 'dot', spin: Math.random() * 6}); if(this.fx.length > 220) this.fx.splice(0, this.fx.length - 220) }
    puff(x, y, c, n = 4){ for(let i = 0; i < n; i++) this.spawn(x + (Math.random() - 0.5) * 10, y - 2, {vx: (Math.random() - 0.5) * 50, vy: -12 - Math.random() * 22, g: -10, life: 450 + Math.random() * 250, r: 2.5 + Math.random() * 2.5, c: c || 'rgba(214,200,160,.8)', shape: 'puff'}) }
    burst(x, y, colors, n = 10, sp = 120, o = {}){ for(let i = 0; i < n; i++){ const a = Math.random() * Math.PI * 2, v = sp * (0.4 + Math.random() * 0.6); this.spawn(x, y, {vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.4, life: 500 + Math.random() * 400, r: 2 + Math.random() * 2, c: colors[i % colors.length], ...o}) } }
    effects(e, prev){
      const hx = prev.hero.x * T + T / 2, hy = (prev.hero.y + 1) * T, to = e.s.hero, sp = this.speed || 1, dust = theme === 'sea' ? 'rgba(200,240,255,.6)' : theme === 'lava' ? 'rgba(120,90,80,.7)' : 'rgba(214,200,160,.8)';
      if(e.a === 'step') this.puff(hx - prev.hero.dir * 12, hy, dust, 3);
      else if(e.a === 'jump'){ this.puff(hx, hy, dust, 6); for(let i = 0; i < 6; i++) this.spawn(to.x * T + T / 2 + (Math.random() - 0.5) * 16, (to.y + 1) * T - 2, {vx: (Math.random() - 0.5) * 70, vy: -20 - Math.random() * 20, g: -10, life: 500, r: 3, c: dust, shape: 'puff', delay: 500 / sp}); this.land = {at: performance.now() + 500 / sp} }
      else if(e.a === 'climb') this.puff(hx + prev.hero.dir * 18, hy - T * 0.6, dust, 4);
      else if(e.a === 'fall'){ this.land = {at: performance.now() + 160 / sp}; for(let i = 0; i < 6; i++) this.spawn(to.x * T + T / 2 + (Math.random() - 0.5) * 16, (to.y + 1) * T - 2, {vx: (Math.random() - 0.5) * 80, vy: -20, g: -10, life: 500, r: 3, c: dust, shape: 'puff', delay: 150 / sp}) }
      else if(e.a === 'take'){
        if(e.item === 'chest') this.burst(hx, hy - 24, ['#F2C14A', '#FFE08A', '#B8860B'], 16, 150, {shape: 'coin'});
        else if(e.item === 'gem') this.burst(hx, hy - 20, [C.jadeHi, '#fff', C.jade], 10, 90, {shape: 'star', g: 40});
        else this.burst(hx, hy - 20, ['#fff', C.gold], 8, 80, {shape: 'star', g: 40});
      }
      else if(e.a === 'attack' && e.hit){
        const [gx, gy] = e.hit.split(',').map(Number), sx = gx * T + T / 2 - prev.hero.dir * 14, sy = gy * T + T * 0.35, d = 380 / sp;
        for(let k = 0; k < (e.swings || 1); k++) this.burst(sx, sy, e.bounce ? ['#FFE08A', '#fff', '#FFB347'] : ['#fff', '#FFE08A'], e.bounce ? 14 : 7, e.bounce ? 160 : 110, {delay: d * (0.45 + k), g: 200, life: 380});
        this.shake = {at: performance.now() + d * 0.45, until: performance.now() + d * 0.45 + (e.bounce ? 380 : 200), mag: e.bounce ? 5 : e.ko ? 4 : 2.5};
        if(e.bounce) this.say = {text: 'CLANG!', until: performance.now() + 1200 / sp, x: gx, y: gy - 0.4, big: true};
        if(e.ko) for(let i = 0; i < 12; i++) this.spawn(gx * T + T / 2 + (Math.random() - 0.5) * 30, gy * T + T * 0.6, {vx: (Math.random() - 0.5) * 60, vy: -30 - Math.random() * 40, g: -20, life: 700, r: 5 + Math.random() * 4, c: 'rgba(230,230,220,.75)', shape: 'puff', delay: d * (e.swings || 1) * 0.8});
      }
      else if(e.a === 'hammer'){ this.burst(hx + prev.hero.dir * 10, hy - 22, ['#FFE08A', '#FF8A3D', '#fff'], e.made ? 26 : 10, e.made ? 160 : 110, {shape: 'star'}); this.shake = {at: performance.now() + 150 / sp, until: performance.now() + 300 / sp, mag: e.made ? 4 : 2} }
      else if(e.a === 'build') this.puff(hx + prev.hero.dir * T, hy + 6, 'rgba(214,190,140,.8)', 8);
      else if(e.a === 'pump') this.burst(hx - 9, hy - 30, ['#FF6A2A', '#FFB347'], 6, 60, {g: -60});
      else if(e.a === 'wheel'){ this.puff(hx, hy - 10, 'rgba(200,240,255,.7)', e.shut ? 10 : 3); if(e.shut) this.burst(hx, hy - 40, ['#7FD0E6', '#fff'], 12, 90, {shape: 'star'}) }
      else if(e.a === 'mine') this.shake = {at: performance.now() + 120 / sp, until: performance.now() + 320 / sp, mag: 2.5};
      else if(e.a === 'hurt' && e.dmg){ this.shake = {at: performance.now(), until: performance.now() + 300 / sp, mag: 4}; this.flash = {until: performance.now() + 260 / sp} }
      else if(e.a === 'drink') this.burst(hx, hy - 30, ['#FF8FA3', '#fff', C.potion], 10, 70, {shape: 'heart', g: -40});
      else if(e.a === 'open') this.burst(hx + prev.hero.dir * T, hy - 30, ['#FFE08A', '#fff'], 10, 100, {shape: 'star'});
      else if(e.a === 'win'){ const cols = ['#F2C14A', '#38C98A', '#EF5B50', '#7DD3FC', '#C084FC', '#fff']; for(let i = 0; i < 40; i++) this.spawn(Math.random() * this.world.W * T, -10 - Math.random() * 40, {vx: (Math.random() - 0.5) * 40, vy: 40 + Math.random() * 60, g: 30, life: 2200, r: 3 + Math.random() * 2, c: cols[i % cols.length], shape: 'confetti', delay: Math.random() * 400}) }
    }
    drawFx(g, dt){
      if(!this.fx || !this.fx.length) return;
      const s = dt / 1000;
      this.fx = this.fx.filter(p => (p.age += dt) < p.life);
      this.fx.forEach(p => {
        if(p.age < 0) return;
        p.vy += p.g * s; p.x += p.vx * s; p.y += p.vy * s; p.spin += s * 8;
        const a = Math.max(0, 1 - p.age / p.life);
        g.globalAlpha = p.shape === 'puff' ? a * 0.8 : a; g.fillStyle = p.c;
        if(p.shape === 'puff'){ g.beginPath(); g.arc(p.x, p.y, p.r * (1 + (1 - a) * 1.4), 0, Math.PI * 2); g.fill() }
        else if(p.shape === 'star'){ g.save(); g.translate(p.x, p.y); g.rotate(p.spin); g.fillRect(-p.r * 1.6, -0.8, p.r * 3.2, 1.6); g.fillRect(-0.8, -p.r * 1.6, 1.6, p.r * 3.2); g.restore() }
        else if(p.shape === 'coin'){ g.beginPath(); g.ellipse(p.x, p.y, p.r * Math.abs(Math.cos(p.spin)) + 0.6, p.r, 0, 0, Math.PI * 2); g.fill() }
        else if(p.shape === 'confetti'){ g.save(); g.translate(p.x, p.y); g.rotate(p.spin); g.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25); g.restore() }
        else if(p.shape === 'heart') heart(g, p.x, p.y, p.r * 0.9);
        else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill() }
      });
      g.globalAlpha = 1;
    }
    next(){
      if(!this.events) return;
      if(this.i >= this.events.length){ const d = this.done; this.done = null; this.events = null; if(d) d(); return }
      const e = this.events[this.i++], prev = this.state;
      const base = e.a === 'attack' ? DUR.attack * (0.6 + 0.4 * (e.swings || 1)) : e.a === 'hurt' && e.from ? 520 : (DUR[e.a] || 250);
      this.cur = {e, prev, start: performance.now(), dur: base / this.speed};
      this.effects(e, prev);
      if(e.a === 'win' && this.level && this.level.material){ const m = (root.PQ_MATERIALS || []).find(x => x.id === this.level.material); if(m) this.say = {text: m.icon + ' ' + m.name + ' found!', until: performance.now() + 2600 / this.speed, x: prev.hero.x, y: prev.hero.y, big: true} }
      if(e.a === 'hammer' && e.made){ const nm = {blade: '⚔️ The Temple Blade is ready!', pickaxe: '⛏️ A new pickaxe!', sword: '🗡️ A new sword!'}; this.say = {text: nm[e.made] || 'Ready!', until: performance.now() + 2200 / this.speed, x: prev.hero.x, y: prev.hero.y, big: e.made === 'blade'} }
      if(e.a === 'take' && e.crafted) this.say = {text: '🪵 +' + e.crafted + ' planks', until: performance.now() + 1100 / this.speed, x: prev.hero.x, y: prev.hero.y};
      if(e.a === 'read') this.say = {text: '❓ It says ' + e.n, until: performance.now() + 1300 / this.speed, x: prev.hero.x, y: prev.hero.y};
      if(e.a === 'wheel' && e.shut) this.say = {text: '💧 Floodgate shut!', until: performance.now() + 1400 / this.speed, x: prev.hero.x, y: prev.hero.y};
      if(e.a === 'take' && e.reward){ const gi = (root.PQ_GEAR || []).find(x => x.id === e.reward); this.say = {text: '🎁 ' + (gi ? gi.name : 'Treasure') + '!', until: performance.now() + 1800 / this.speed, x: prev.hero.x, y: prev.hero.y} }
      if(e.a === 'shrug' && e.say) this.say = {text: e.say, until: performance.now() + 1400 / this.speed, x: prev.hero.x, y: prev.hero.y};
      if(this.hooks.onEvent) this.hooks.onEvent(e);
    }
    loop(now){
      if(this.dead) return;
      requestAnimationFrame(this.loop);
      if(this.cur && now - this.cur.start >= this.cur.dur){ this.state = this.cur.e.s; if(this.hooks.onState) this.hooks.onState(this.state, this.world); this.cur = null; this.next() }
      this.draw(now);
    }
    draw(t){
      const g = this.g, w = this.world; if(!w) return;
      const s = this.cur ? this.cur.prev : this.state;
      const dt = Math.min(50, t - (this.lastT || t)); this.lastT = t;
      g.save(); g.translate(0, 34);
      if(this.shake && t >= this.shake.at && t < this.shake.until){ const m = this.shake.mag * (1 - (t - this.shake.at) / (this.shake.until - this.shake.at)); g.translate((Math.random() - 0.5) * 2 * m, (Math.random() - 0.5) * 2 * m) }
      useTheme(this.level && this.level.theme);
      drawBackground(g, w.W, w.H, t);
      for(let x = 0; x < w.W; x++) if(!w.solid[w.H - 1][x]) drawPit(g, w, x, t);
      for(let y = 0; y < w.H; y++) for(let x = 0; x < w.W; x++) if(w.solid[y][x]) drawStone(g, w, x, y);
      Object.keys(s.cracked || {}).forEach(k => { const [x, y] = k.split(',').map(Number); drawCracked(g, w, x, y) });
      Object.keys(w.spikes).forEach(k => { const [x, y] = k.split(',').map(Number); drawSpikes(g, x, y) });
      if(w.door){
        const open = s.gems === w.gemsTotal && !s.chests && Object.values(s.wheels || {}).every(v => v.turns >= v.need) && !(s.forge && !s.forge.done);
        if(open && this.doorWas === false) this.doorAt = t;   // it just opened: slide the slab up
        this.doorWas = open;
        const op = this.doorAt ? Math.min(1, (t - this.doorAt) / 700) : 1;
        drawDoor(g, w.door.x, w.door.y, open, t, op);
        if(op < 1) for(let i = 0; i < 2; i++) this.puff(w.door.x * T + T * Math.random(), w.door.y * T + T, '#B9B39A', 1);
      }
      (s.opened || []).forEach(k => { const [x, y] = k.split(',').map(Number); drawItem(g, 'open', x, y, t) });
      Object.keys(s.gates).forEach(k => { const [x, y] = k.split(',').map(Number); drawGate(g, x, y) });
      Object.entries(s.wheels || {}).forEach(([k, v]) => { const [x, y] = k.split(',').map(Number), turning = this.cur && this.cur.e.a === 'wheel' && this.cur.e.s.hero.x === x && this.cur.e.s.hero.y === y; drawWheel(g, x, y, turning ? this.cur.e.s.wheels[k] : v, t, turning ? Math.min(1, (t - this.cur.start) / this.cur.dur) * Math.PI / 3 - Math.PI / 3 : 0, w.H) });
      Object.entries(w.signs || {}).forEach(([k, n]) => { const [x, y] = k.split(',').map(Number); drawSign(g, x, y, n) });
      Object.keys(s.vaults || {}).forEach(k => { const [x, y] = k.split(',').map(Number); drawVault(g, x, y, t) });
      { const bnow = this.cur && this.cur.e.a === 'build' ? this.cur.e.s.bridge : s.bridge; Object.keys(bnow || {}).forEach(k => { const [x, y] = k.split(',').map(Number); drawPlank(g, x, y) }) }
      if(s.forge) drawForge(g, this.cur && (this.cur.e.a === 'pump' || this.cur.e.a === 'hammer') ? this.cur.e.s.forge : s.forge, t, this.cur && this.cur.e.a === 'hammer');
      Object.entries(s.items).forEach(([k, it]) => { const [x, y] = k.split(',').map(Number); drawItem(g, it, x, y, t) });
      const hitKey = this.cur && this.cur.e.a === 'attack' && this.cur.e.hit;
      const strikeKey = this.cur && (this.cur.e.a === 'hurt' || this.cur.e.a === 'block') && this.cur.e.from;
      const pNow = this.cur ? Math.min(1, (t - this.cur.start) / this.cur.dur) : 0;
      Object.entries(s.guards).forEach(([k, gd]) => {
        const [x, y] = k.split(',').map(Number), flash = hitKey === k && (t - this.cur.start) > this.cur.dur * 0.4;
        if(gd.keeper) drawKeeper(g, x, y, gd, t, flash, s.hero.x < x ? -1 : 1, strikeKey === k ? Math.sin(pNow * Math.PI) : 0);
        else if(gd.warrior) drawWarrior(g, x, y, gd, t, flash, s.hero.x < x ? -1 : 1, strikeKey === k ? Math.sin(pNow * Math.PI) : 0);
        else drawGuard(g, x, y, gd, t, flash);
      });
      if(w.captive) drawCaptive(g, w.captive, s.freed || (this.cur && this.cur.e.a === 'win') || (!this.cur && this.state.freed), t);
      // hero position + pose
      let hx = s.hero.x, hy = s.hero.y, dir = s.hero.dir, pose = 'idle', ph = 0;
      if(this.cur){
        const e = this.cur.e, p = Math.min(1, (t - this.cur.start) / this.cur.dur), to = e.s.hero; ph = p;
        if(e.a === 'step'){ hx = s.hero.x + (to.x - s.hero.x) * p; pose = 'run' }
        else if(e.a === 'jump'){ hx = s.hero.x + (to.x - s.hero.x) * p; hy = s.hero.y - Math.sin(p * Math.PI) * 1.1; pose = 'jump' }
        else if(e.a === 'climb'){ const a = Math.min(1, p * 1.6), b = Math.max(0, p * 2 - 1); hy = s.hero.y - a * (s.hero.y - to.y); hx = s.hero.x + (to.x - s.hero.x) * b; pose = 'climb' }
        else if(e.a === 'fall'){ hy = s.hero.y + (to.y - s.hero.y) * p * p; pose = 'jump' }
        else if(e.a === 'mine' || e.a === 'hammer'){ pose = 'attack'; ph = p }
        else if(e.a === 'build'){ pose = 'attack'; ph = (p * 3) % 1 }
        else if(e.a === 'wheel' || e.a === 'pump'){ pose = 'defend'; hy = s.hero.y + Math.sin(p * Math.PI) * 0.06 }
        else if(e.a === 'attack'){ pose = 'attack'; ph = (p * (e.swings || 1)) % 1 }
        else if(e.a === 'defend' || e.a === 'block') pose = e.a;
        else if(e.a === 'drink') pose = 'drink';
        else if(e.a === 'hurt') pose = 'hurt';
        else if(e.a === 'win'){ pose = 'win'; hy = s.hero.y - Math.abs(Math.sin(p * Math.PI * 2)) * 0.25 }
        else if(e.a === 'turn'){ dir = p < 0.5 ? s.hero.dir : to.dir }
        else if(e.a === 'bump'){ hx = s.hero.x + Math.sin(p * Math.PI) * 0.18 * s.hero.dir; pose = p < 0.5 ? 'run' : 'hurt' }
        else if(e.a === 'die'){ if(e.why === 'pit'){ pose = 'jump' } else { pose = 'hurt' } }
        else if(e.a === 'take'){ pose = 'idle'; hy = s.hero.y + Math.sin(p * Math.PI) * 0.12 }
      } else if(this.events === null && this.lastPose) pose = this.lastPose;
      // Inside one of your own functions (Lesson 6): a soft sea-glass glow around the explorer, and the function's name above.
      const fnNow = this.cur ? this.cur.e.s.fn : (this.events ? this.state.fn : null);
      if(fnNow){
        const cx = hx * T + T / 2, cy = hy * T + T * 0.45, pul = 0.5 + 0.5 * Math.sin(t / 180);
        const gr = g.createRadialGradient(cx, cy, 4, cx, cy, T * 0.75);
        gr.addColorStop(0, 'rgba(94,234,212,' + (0.30 + 0.15 * pul) + ')'); gr.addColorStop(1, 'rgba(94,234,212,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, T * 0.75, 0, Math.PI * 2); g.fill();
      }
      const shieldUp = (this.cur ? this.cur.e.s.block : this.state.block) > 0;
      if(!(this.cur && this.cur.e.a === 'die' && this.cur.e.why === 'pit')){
        // soft shadow on the ground under the explorer (smaller while in the air)
        let gy = Math.ceil(hy - 0.001); while(gy < w.H - 1 && !w.solid[gy + 1][Math.round(hx)]) gy++;
        const air = Math.max(0, gy - hy);
        if(gy < w.H - 1){ g.fillStyle = 'rgba(0,0,0,' + (0.28 - Math.min(0.2, air * 0.15)) + ')'; g.beginPath(); g.ellipse(hx * T + T / 2, (gy + 1) * T - 1, 13 - Math.min(7, air * 6), 3, 0, 0, Math.PI * 2); g.fill() }
      }
      // squash a little when landing, stretch when taking off
      let sq = 0; if(this.land && t >= this.land.at && t < this.land.at + 180) sq = Math.sin((t - this.land.at) / 180 * Math.PI) * 0.12;
      if(pose === 'jump' && this.cur && this.cur.e.a === 'jump' && ph < 0.2) sq = -Math.sin(ph / 0.2 * Math.PI) * 0.1;
      if(sq){ g.save(); g.translate(hx * T + T / 2, (hy + 1) * T); g.scale(1 + sq, 1 - sq); g.translate(-(hx * T + T / 2), -(hy + 1) * T) }
      if(pose === 'run'){ g.save(); g.translate(hx * T + T / 2, (hy + 1) * T); g.transform(1, 0, -0.08 * dir, 1, 0, 0); g.translate(-(hx * T + T / 2), -(hy + 1) * T) }
      if(!(this.cur && this.cur.e.a === 'die' && this.cur.e.why === 'pit')) { const sb = (this.cur ? this.cur.e.s : this.state); drawHero(g, hx, hy, dir, pose, ph, t, shieldUp, sb.blade ? {...(this.gear || {}), weapon: 'temple'} : w.gadgets && !(sb.bag || []).includes('sword') ? {...(this.gear || {}), noWeapon: true} : this.gear) }
      {
        // Flooding temple: knee-deep water while any floodgate is open. It drains as the wheels are shut.
        const wv = Object.values((this.cur ? this.cur.e.s : this.state).wheels || {});
        if(wv.length){
          const open = wv.filter(v => v.turns < v.need).length / wv.length, want = open * T * 0.5;
          this.waterLv = this.waterLv == null ? want : this.waterLv + (want - this.waterLv) * Math.min(1, dt / 400);
          if(this.waterLv > 0.5){ const top = (w.H - 1) * T - this.waterLv;
            g.fillStyle = 'rgba(31,111,139,.45)'; g.beginPath(); g.moveTo(0, (w.H - 1) * T);
            for(let x = 0; x <= w.W * T; x += 12) g.lineTo(x, top + Math.sin(t / 300 + x / 30) * 2.5);
            g.lineTo(w.W * T, (w.H - 1) * T); g.closePath(); g.fill();
            g.strokeStyle = 'rgba(200,240,255,.6)'; g.lineWidth = 1.5; g.beginPath(); for(let x = 0; x <= w.W * T; x += 12) g.lineTo(x, top + Math.sin(t / 300 + x / 30) * 2.5); g.stroke() }
        }
      }
      if(pose === 'run') g.restore();
      if(sq) g.restore();
      this.drawFx(g, dt);
      if(this.cur && this.cur.e.a === 'mine'){
        const p = Math.min(1, (t - this.cur.start) / this.cur.dur), mx = this.cur.e.x * T + T / 2, my = this.cur.e.y * T + T / 2;
        if(p < 0.5){ g.globalAlpha = 1 - p * 2; drawCracked(g, w, this.cur.e.x, this.cur.e.y); g.globalAlpha = 1 }
        for(let i = 0; i < 10; i++){ const a = -Math.PI * (i / 9), sp = 30 + (i * 13) % 20; g.fillStyle = i % 2 ? C.stone : C.stoneLo; g.globalAlpha = Math.max(0, 1 - p); g.fillRect(mx + Math.cos(a) * sp * p - 3, my + Math.sin(a) * sp * p + 60 * p * p - 3, 6, 6) }
        g.globalAlpha = 1;
      }
      if(this.cur && this.cur.e.a === 'die' && this.cur.e.why === 'pit'){
        // splash (water) or burst of embers (lava) where the explorer fell in
        const p = Math.min(1, (t - this.cur.start) / this.cur.dur), sx = this.cur.e.s.hero.x * T + T / 2, sy = (w.H - 1) * T + T * 0.45, hot = theme === 'lava';
        for(let i = 0; i < 14; i++){
          const a = -Math.PI * (0.15 + 0.7 * (i / 13)), sp = (hot ? 34 : 46) * (0.6 + ((i * 37) % 10) / 20);
          const x = sx + Math.cos(a) * sp * p, y = sy + Math.sin(a) * sp * p * 1.4 + 90 * p * p;
          g.globalAlpha = Math.max(0, 1 - p); g.fillStyle = hot ? (i % 2 ? '#FFD54A' : '#F26B1D') : (i % 3 ? C.waterHi : '#FFFFFF');
          g.beginPath(); g.arc(x, y, hot ? 2.5 : 3.2, 0, Math.PI * 2); g.fill();
        }
        g.strokeStyle = hot ? '#FFB02E' : '#FFFFFF'; g.lineWidth = 2; g.globalAlpha = Math.max(0, 0.8 - p);
        g.beginPath(); g.ellipse(sx, sy + 4, 8 + p * 26, 3 + p * 6, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
      }
      if(this.cur && ((this.cur.e.a === 'hurt' && this.cur.e.dmg) || this.cur.e.a === 'block')){
        const p = Math.min(1, (t - this.cur.start) / this.cur.dur), blk = this.cur.e.a === 'block';
        g.font = 'bold 15px system-ui, sans-serif'; g.textAlign = 'center'; g.globalAlpha = 1 - p * 0.7;
        g.fillStyle = blk ? '#CFE8F0' : '#FF6B5E'; g.fillText(blk ? 'blocked ' + this.cur.e.n : '-' + this.cur.e.dmg + (this.cur.e.dmg === 1 ? ' heart' : ' hearts'), hx * T + T / 2, hy * T - 30 - p * 18);
        g.globalAlpha = 1; g.textAlign = 'left';
      }
      if(this.cur && (this.cur.e.a === 'take' || this.cur.e.a === 'drink')){
        const p = (t - this.cur.start) / this.cur.dur; g.fillStyle = this.cur.e.a === 'drink' ? C.potion : C.gold;
        for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2 + p * 3; g.globalAlpha = 1 - p; g.beginPath(); g.arc(hx * T + T / 2 + Math.cos(a) * p * 24, hy * T + T / 2 + Math.sin(a) * p * 24 - 6, 3, 0, Math.PI * 2); g.fill() }
        g.globalAlpha = 1;
      }
      if(fnNow){
        g.font = 'bold 12px ui-monospace, Menlo, monospace'; const label = '📜 ' + fnNow, tw = g.measureText(label).width + 14;
        const bx = Math.max(4, Math.min(w.W * T - tw - 4, hx * T + T / 2 - tw / 2)), byy = hy * T - 44;
        g.fillStyle = 'rgba(15,118,110,.92)'; g.beginPath(); g.roundRect ? g.roundRect(bx, byy, tw, 20, 10) : g.rect(bx, byy, tw, 20); g.fill();
        g.fillStyle = '#ECFEFF'; g.fillText(label, bx + 7, byy + 14);
      }
      if(this.cur && this.cur.e.a === 'call'){
        // calling a function: a ring of sea-glass sparkles bursts out of the explorer
        const p = Math.min(1, (t - this.cur.start) / this.cur.dur), cx = hx * T + T / 2, cy = hy * T + T * 0.45;
        g.strokeStyle = 'rgba(94,234,212,' + (1 - p) + ')'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 8 + p * 30, 0, Math.PI * 2); g.stroke();
        for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2 + p * 2; g.globalAlpha = 1 - p; g.fillStyle = i % 2 ? '#5EEAD4' : '#FDE68A'; g.beginPath(); g.arc(cx + Math.cos(a) * (12 + p * 34), cy + Math.sin(a) * (12 + p * 34), 3, 0, Math.PI * 2); g.fill() }
        g.globalAlpha = 1;
      }
      if(this.say && t < this.say.until){
        const pop = Math.min(1, (this.say.until - t) / 200, 1); g.font = (this.say.big ? 'bold 16px' : 'bold 13px') + ' system-ui, sans-serif'; const tw = g.measureText(this.say.text).width + 16;
        if(this.say.big) g.globalAlpha = Math.max(0, pop);
        const bx = Math.max(4, Math.min(w.W * T - tw - 4, this.say.x * T + T / 2 - tw / 2)), byy = this.say.y * T - 72;
        g.fillStyle = this.say.big ? '#FFE9A0' : 'rgba(255,255,255,.95)'; g.fillRect(bx, byy, tw, this.say.big ? 28 : 24); g.fillStyle = '#1C292C'; g.fillText(this.say.text, bx + 8, byy + (this.say.big ? 19 : 16)); g.globalAlpha = 1;
      }
      g.restore();
      if(this.flash && t < this.flash.until){ g.fillStyle = 'rgba(239,91,80,' + (0.25 * (this.flash.until - t) / 260) + ')'; g.fillRect(0, 34, w.W * T, w.H * T) }
      // status bar: hearts, keys, gems
      const st = (this.cur && this.cur.e.a !== 'hurt' && this.cur.e.a !== 'drink') ? s : (this.cur ? this.cur.e.s : s);
      g.fillStyle = '#0B1A14'; g.fillRect(0, 0, w.W * T, 34);
      g.fillStyle = '#EF5B50';
      for(let i = 0; i < Math.max(st.hearts, 0); i++) heart(g, 18 + i * 22, 17, 6);
      g.fillStyle = 'rgba(255,255,255,.18)';
      for(let i = Math.max(st.hearts, 0); i < 3; i++) heart(g, 18 + i * 22, 17, 6);
      {
        // toolbox (hotbar), always on screen: the gadgets in the bag, or the sword and shield this level gives, plus keys
        const tools = w.gadgets ? (st.bag || []) : [w.armed && 'sword', w.shieldMax && 'shield'].filter(Boolean);
        const bag = tools.concat(Array(st.keys || 0).fill('key')), x0 = 18 + Math.max(3, st.hearts) * 22 + 8, n = Math.max(w.gadgets ? 5 : 3, bag.length);
        for(let i = 0; i < n; i++){
          const sx = x0 + i * 30;
          g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(sx, 3, 28, 28); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; g.strokeRect(sx + 0.5, 3.5, 27, 27);
          if(bag[i]){ g.save(); g.translate(sx + 14 - T * 0.29, 3 + 26 - T * 0.58); g.scale(0.58, 0.58); drawItem(g, bag[i], 0, 0, 0); g.restore() }
          const badge = bag[i] === 'sword' && w.armed ? w.sword : bag[i] === 'shield' ? st.shieldMax : 0;
          if(badge){ g.fillStyle = '#F2C14A'; g.beginPath(); g.arc(sx + 24, 27, 6.5, 0, Math.PI * 2); g.fill(); g.font = 'bold 10px system-ui, sans-serif'; g.fillStyle = '#1C1408'; g.textAlign = 'center'; g.fillText(badge, sx + 24, 30.5); g.textAlign = 'left' }
        }
      }
      g.font = 'bold 15px system-ui, sans-serif'; g.fillStyle = '#E6EEEC'; g.textAlign = 'right';
      let rx = w.W * T - 12;
      if(this.points != null){
        const txt = (this.points + (this.gain && t < this.gain.until ? 0 : 0)).toLocaleString('en-US');
        g.fillStyle = '#FFE08A'; g.fillText(txt, rx, 23); rx -= g.measureText(txt).width + 4;
        g.font = '14px system-ui, sans-serif'; g.fillText('⭐', rx, 23); rx -= 26; g.font = 'bold 15px system-ui, sans-serif'; g.fillStyle = '#E6EEEC';
        if(this.gain && t < this.gain.until){ const p = 1 - (this.gain.until - t) / 1600; g.globalAlpha = Math.max(0, 1 - p); g.fillStyle = '#FFE08A'; g.textAlign = 'right'; g.fillText('+' + this.gain.n, w.W * T - 12, 52 + p * 20); g.globalAlpha = 1; g.fillStyle = '#E6EEEC' }
      }
      if(w.gemsTotal){ g.fillText(st.gems + ' / ' + w.gemsTotal, rx, 23); rx -= g.measureText(st.gems + ' / ' + w.gemsTotal).width + 8; g.fillStyle = C.jade; g.beginPath(); g.moveTo(rx - 7, 8); g.lineTo(rx, 17); g.lineTo(rx - 7, 26); g.lineTo(rx - 14, 17); g.fill(); rx -= 28; g.fillStyle = '#E6EEEC' }
      if(st.planks != null){ const tx = '🪵 ' + st.planks; g.fillText(tx, rx, 23); rx -= g.measureText(tx).width + 10 }
      if(st.keys){ g.fillText('key', rx, 23) }
      g.textAlign = 'left';
    }
  };
})(window);
