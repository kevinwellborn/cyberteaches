// The final exam's answer key for teachers (answer key view on the course page, scoring points on the Teacher Dashboard).
// The key is encrypted (academy/apcyber/final-key.enc.json, written by tools/apcyber/final-build.js) with the answer-key secret
// that only approved teachers and the admin can read from Firestore (config/answerKey.secret). Students never get it:
// Part A is graded by the gradeFinal Cloud Function. CY.finalKey() -> Promise of {mc: {id: choice}, why: {id: text}, written: [{points, sample}]}.
// CY.gradeFinal(fields) calls the function: {} for the signed-in student's own try, {code} to score a class (teacher).
(function () {
  const CY = window.CY = window.CY || {};
  const FN = 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/gradeFinal';
  let keyP = null;
  CY.finalKey = () => keyP = keyP || (async () => {
    const cfg = await Cloud.getConfig('answerKey'); if (!cfg || !cfg.secret) throw new Error('no-secret');
    const file = await (await fetch('/academy/apcyber/final-key.enc.json?v=' + encodeURIComponent((CY.FINAL && CY.FINAL.kv) || 1))).json(), enc = file.key;
    const b64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0)), te = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', te.encode(cfg.secret), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({name: 'PBKDF2', salt: b64(enc.salt), iterations: 100000, hash: 'SHA-256'}, base, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
    const plain = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: b64(enc.iv)}, k, b64(enc.data))));
    delete plain.src; return plain;
  })().catch(e => { keyP = null; throw e });
  CY.gradeFinal = async (fields = {}) => {
    const idToken = await Cloud.user.getIdToken();
    const r = await fetch(FN, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({idToken, exam: CY.FINAL.key, ...fields}), signal: AbortSignal.timeout(30000)});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || 'Could not score the exam.'), {status: r.status});
    return j;
  };
})();
