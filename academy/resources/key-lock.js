// Teacher-only answer keys. Each lesson folder has answer-key.enc.json: the classwork's answer key page (html) and the
// Word answer key (docx), encrypted with the same secret as the puzzle answer key (tools/answer-key/lock-keys.js).
// Only approved teachers can read that secret from Firestore (config/answerKey), so only they can open the keys.
//   KeyLock.download(folder, fileName)  -> saves the Word answer key
//   KeyLock.html(folder)                -> the answer key page as HTML (for printing with the classwork)
(function(){
  const me = document.currentScript.src, ACADEMY = new URL('../', me).href;   // this file lives in academy/resources/
  const load = src => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s) });
  let cloud = null, secret = null;
  const ready = () => cloud || (cloud = (window.Cloud ? Promise.resolve() : load(ACADEMY + 'firebase-config.js').then(() => load(ACADEMY + 'cloud.js?v=23')))
    .then(() => new Promise(ok => Cloud.onChange(c => { if (c.ready) ok() }))));
  const fail = msg => { const e = new Error(msg); e.teacher = true; throw e };
  async function getSecret(){
    if (secret) return secret;
    await ready();
    if (!Cloud.enabled) fail('Sign-in is not available right now, so the answer key cannot be opened.');
    if (!Cloud.user) fail('Answer keys are for approved teachers only. Sign in on the Teacher Dashboard in this browser, then try again.');
    let cfg = null;
    try { cfg = await Cloud.getConfig('answerKey') } catch (e) { console.error(e) }
    if (!cfg || !cfg.secret) fail('Answer keys are for approved teachers only. Sign in with your teacher account, or request teacher access on the Teacher Dashboard.');
    return (secret = cfg.secret);
  }
  const b64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0));
  async function decrypt(enc){
    const te = new TextEncoder(), base = await crypto.subtle.importKey('raw', te.encode(await getSecret()), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({name: 'PBKDF2', salt: b64(enc.salt), iterations: 100000, hash: 'SHA-256'}, base, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
    return new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: b64(enc.iv)}, key, b64(enc.data)));
  }
  const files = {};
  const encFor = folder => files[folder] || (files[folder] = fetch(new URL('answer-key.enc.json', new URL(folder, location.href)).href, {cache: 'no-cache'}).then(r => { if (!r.ok) throw new Error('missing'); return r.json() }));
  const KeyLock = window.KeyLock = {
    async html(folder = './'){ return decrypt((await encFor(folder)).html) },
    async download(folder = './', name = 'answer-key.docx'){
      const data = b64(await decrypt((await encFor(folder)).docx));
      const url = URL.createObjectURL(new Blob([data], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    },
    // Runs a key action from a button: shows "Opening…" and a friendly message if it fails.
    async run(btn, action){
      const label = btn.textContent; btn.disabled = true; btn.textContent = 'Opening…';
      try { await action() }
      catch (e) { console.error(e); alertBox(e.teacher ? e.message : 'Could not open the answer key. Check your connection and try again.') }
      finally { btn.disabled = false; btn.textContent = label }
    }
  };
  // A small message box instead of alert(), which some school browsers block.
  function alertBox(msg){
    let d = document.getElementById('keylock-msg');
    if (!d) { d = document.createElement('div'); d.id = 'keylock-msg'; d.setAttribute('role', 'alert');
      d.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:9999;max-width:min(560px,calc(100% - 32px));background:#fff;color:#1d2b28;border:2px solid #B01E2D;border-radius:12px;padding:14px 44px 14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.18);font:15px/1.45 system-ui,sans-serif';
      document.body.appendChild(d) }
    d.innerHTML = '';
    const p = document.createElement('div'); p.textContent = msg; d.appendChild(p);
    const x = document.createElement('button'); x.textContent = '×'; x.setAttribute('aria-label', 'Close');
    x.style.cssText = 'position:absolute;right:8px;top:6px;border:0;background:none;font-size:22px;cursor:pointer;color:#555'; x.onclick = () => d.remove(); d.appendChild(x);
  }
})();
