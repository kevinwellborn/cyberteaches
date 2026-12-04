// Adds the small legal footer (About · Privacy · Terms · Accessibility · Contact) to every page of the site,
// plus a fallback keyboard-focus outline for pages that don't have one.
//   node tools/site-footer.js          add or refresh the footer on every page
//   node tools/site-footer.js --check  list pages that are missing it (exit code 1 if any)
// Safe to run again and again: the block sits between <!--ct-legal--> markers and is replaced each time.
// tools/build-lesson-pages.js runs this at the end, so rebuilding the SEO pages keeps every footer.
// Pages whose own footer already has the links (class "ct-legal-links": home page, landing pages, lesson pages)
// are skipped, and so are printables (slides, classwork, lesson plans, answer keys, booklets, certificates),
// redirect pages and Firebase's sign-in helper pages.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LINKS = [['about/', 'About'], ['privacy/', 'Privacy'], ['terms/', 'Terms'], ['accessibility/', 'Accessibility'], ['about/#contact', 'Contact']];
const SKIP_NAMES = /^(slides|classwork|lesson-plan|certificate|booklet|exam-\d-booklet|.*-key)\.html$/;
const SKIP_DIRS = ['.git', 'node_modules', '__', 'functions', 'tools', 'docs'];

function block(rel) {
  const up = '../'.repeat(rel.split('/').length - 1);
  return `<!--ct-legal--><style>:where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline:3px solid #2563EB;outline-offset:2px}
.ct-legal{clear:both;margin:28px auto 0;padding:14px 16px 18px;max-width:1100px;border-top:1px solid rgba(128,128,128,.3);font:14px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:inherit;text-align:center}
.ct-legal a{color:inherit;text-decoration:underline;text-underline-offset:2px;margin:0 6px;display:inline-block;padding:2px 0}
@media print{.ct-legal{display:none}}</style>
<footer class="ct-legal" aria-label="Site information">© CyberTeaches · ${LINKS.map(([h, t]) => `<a href="${up}${h}">${t}</a>`).join('')}</footer><!--/ct-legal-->`;
}

function pages(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { if (!SKIP_DIRS.includes(f)) pages(p, out); }
    else if (f.endsWith('.html') && !SKIP_NAMES.test(f)) out.push(p);
  }
  return out;
}

const RE = /<!--ct-legal-->[\s\S]*?<!--\/ct-legal-->\n?/;
function run(check) {
  let added = 0, missing = [];
  for (const p of pages(ROOT)) {
    const rel = path.relative(ROOT, p).split(path.sep).join('/');
    let h = fs.readFileSync(p, 'utf8');
    if (/http-equiv=["']refresh/i.test(h) || !/<\/body>/i.test(h)) continue;
    const own = /class="ct-legal-links"/.test(h.replace(RE, ''));
    if (check) { if (!own && !RE.test(h)) missing.push(rel); continue; }
    const next = own ? h.replace(RE, '') : RE.test(h) ? h.replace(RE, block(rel) + '\n') : h.replace(/<\/body>(?![\s\S]*<\/body>)/i, block(rel) + '\n</body>');
    if (next !== h) { fs.writeFileSync(p, next); added++; }
  }
  if (check) { missing.forEach(m => console.log('missing footer:', m)); console.log(`${missing.length} pages missing the legal footer.`); return missing.length; }
  console.log(`Legal footer updated on ${added} pages.`);
  return 0;
}

module.exports = run;
if (require.main === module) process.exit(run(process.argv.includes('--check')) ? 1 : 0);
