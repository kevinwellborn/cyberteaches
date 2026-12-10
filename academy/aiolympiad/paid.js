// AI Olympiad: Units 2 and up are not in the public site files. Their lessons live in Firestore (aioContent/{key}),
// and the Firestore rules let a signed-in person read a unit only if they are an approved teacher (or the admin),
// a student in a class whose teacher opened a lesson in that unit, or a student with full access (entitlements/{uid}).
// Keys: class-u2 ... class-u11 = Classroom Edition lesson files (the same code as lessons/u1.js, run as-is);
//       self-u2 ... self-u11  = self-study unit pages (/ai-olympiad/unit-N/), the lesson list as JSON.
// Kevin uploads them with academy/aiolympiad/admin-content.html. The source files are kept outside the public repo.
(function(g){
  const AIO = g.AIO = g.AIO || {};
  AIO.PAID_UNITS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const loaded = new Set();
  const getDoc = key => {
    const C = g.Cloud;
    if(!C || !C.enabled || !C.user || !C.db) return Promise.resolve(null);
    return C.db.collection('aioContent').doc(key).get()
      .then(s => s.exists ? s.data() : null)
      .catch(e => { if(e && e.code !== 'permission-denied') console.error('Could not load ' + key, e); return null });
  };
  // Classroom Edition: run every unit file this person may read. Resolves to the number of units now loaded.
  // Units that are not open for this person are skipped quietly (the rules say no).
  AIO.loadPaid = (units) => Promise.all((units || AIO.PAID_UNITS).filter(u => !loaded.has(u)).map(u =>
    getDoc('class-u' + u).then(d => {
      if(!d || typeof d.js !== 'string') return;
      try { new Function(d.js)(); loaded.add(u) } catch(e){ console.error('Unit ' + u + ' did not load', e) }
    }))).then(() => loaded.size);
  AIO.paidLoaded = u => loaded.has(+u);
  // Self-study page for one unit: resolves to its lesson list, or null if this person can't open it.
  AIO.loadSelf = u => getDoc('self-u' + u).then(d => {
    if(!d || typeof d.json !== 'string') return null;
    try { return JSON.parse(d.json) } catch(e){ console.error('Unit ' + u + ' did not load', e); return null }
  });
})(typeof window !== 'undefined' ? window : globalThis);
