// Adds the backup-video script to printable teacher pages (slides, lesson plans) that show YouTube videos.
// Those pages skip the site header (tools/site-nav.js), which is what loads assets/video-backup.js everywhere else.
// The teacher-resource builders call addTag() on what they write; run this file to patch pages already built:
//   node tools/video-backup/tag.js
const fs = require('fs');
const path = require('path');
const TAG = '<script defer src="/assets/video-backup.js?v=1"></script>';

function addTag(html) {
  if (!/youtu/.test(html) || html.includes('/assets/video-backup.js') || html.includes('/assets/site-nav.js')) return html;
  const i = html.lastIndexOf('</body>');
  return i < 0 ? html + TAG : html.slice(0, i) + TAG + html.slice(i);
}
module.exports = { addTag, TAG };

if (require.main === module) {
  const root = path.join(__dirname, '..', '..', 'academy', 'resources');
  let n = 0;
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/^(slides|lesson-plan)\.html$/.test(e.name)) {
        const s = fs.readFileSync(p, 'utf8'), t = addTag(s);
        if (t !== s) { fs.writeFileSync(p, t); n++; }
      }
    }
  })(root);
  console.log('Backup-video script added to ' + n + ' teacher pages.');
}
