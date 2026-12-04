// Teacher Resources: every <div class="unit"> heading folds the content under it (up to the next .unit heading).
// Closed by default; what a teacher opens is remembered in localStorage (cyberteaches:resFolds), like the Teacher Dashboard folds.
// Pages call ResFold.apply(root, page[, word]) after they draw their unit lists (safe to call again after a re-render).
(function(){
  const KEY = 'cyberteaches:resFolds';
  const open = (() => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch (e) { return new Set() } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...open])) } catch (e) {} };
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const css = document.createElement('style');
  css.textContent = `
.unit.rf{cursor:pointer;user-select:none;background:var(--panel);border:2px solid var(--line);border-left:10px solid var(--rf,var(--accent));border-radius:14px;padding:12px 14px;margin:12px 0 8px;font-size:20px}
.unit.rf:hover{border-color:var(--rf,var(--accent))}
.unit.rf:focus-visible{outline:3px solid var(--rf,var(--accent));outline-offset:2px}
.unit.rf .rfchev{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--panel-2);border:1px solid var(--line);font-size:13px;transition:transform .15s;flex:none}
.unit.rf.open .rfchev{transform:rotate(90deg)}
.unit.rf .rfmeta{margin-left:auto;font-family:var(--f-body);font-size:13px;font-weight:700;color:var(--muted)}
.unit.rf .rfhint{font-family:var(--f-body);font-size:13px;font-weight:700;color:var(--rf,var(--accent))}
.unit.rf.open .rfhint{display:none}
.rfhide{display:none!important}
.rfall{display:flex;gap:8px;justify-content:flex-end;margin:6px 0 0}
.rfall button{border:2px solid var(--line);background:var(--panel);border-radius:10px;padding:6px 12px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;color:var(--ink)}
.rfall button:hover{border-color:var(--accent)}
@media print{.rfhide{display:block!important}.rfall,.unit.rf .rfchev,.unit.rf .rfhint{display:none}}`;
  document.head.appendChild(css);

  function body(h){ const out = []; for (let e = h.nextElementSibling; e && !e.classList.contains('unit') && !e.classList.contains('rfall') && !('rfstop' in e.dataset); e = e.nextElementSibling) out.push(e); return out }
  function show(h, on){
    h.classList.toggle('open', on); h.setAttribute('aria-expanded', on);
    body(h).forEach(e => e.classList.toggle('rfhide', !on));
  }
  function toggle(h){ const on = !h.classList.contains('open'); show(h, on); on ? open.add(h.dataset.rf) : open.delete(h.dataset.rf); save() }

  function apply(root, page, word){
    word = word || 'lesson';
    root = root || document;
    const heads = [...root.querySelectorAll('.unit')];
    heads.forEach(h => {
      if (!h.dataset.rf) {
        const dot = h.querySelector('i'); if (dot && dot.style.background) h.style.setProperty('--rf', dot.style.background);
        h.dataset.rf = page + ':' + slug(h.dataset.foldName || h.textContent);
        h.classList.add('rf'); h.setAttribute('role', 'button'); h.tabIndex = 0;
        h.insertAdjacentHTML('afterbegin', '<span class="rfchev" aria-hidden="true">▶</span>');
        const n = body(h).reduce((k, e) => k + e.querySelectorAll('.card').length, 0);
        const meta = h.dataset.meta || (n ? n + ' ' + word + (n === 1 ? '' : 's') : '');
        h.insertAdjacentHTML('beforeend', `<span class="rfhint">Show</span>${meta ? `<span class="rfmeta">${meta}</span>` : ''}`);
        h.addEventListener('click', () => toggle(h));
        h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(h) } });
      }
      show(h, open.has(h.dataset.rf));
    });
    // "Open all / Close all" above the first unit
    if (heads.length > 1 && !root.querySelector('.rfall')) {
      const bar = document.createElement('div'); bar.className = 'rfall';
      bar.innerHTML = '<button type="button" data-all="1">Open all</button><button type="button" data-all="0">Close all</button>';
      bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; const on = b.dataset.all === '1';
        [...root.querySelectorAll('.unit.rf')].forEach(h => { show(h, on); on ? open.add(h.dataset.rf) : open.delete(h.dataset.rf) }); save() };
      heads[0].before(bar);
    }
  }
  window.ResFold = {apply};
})();
