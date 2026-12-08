// Kept so older notes and tools/build-lesson-pages.js still work: the shared site header + footer now live in
// tools/site-nav.js (it replaced the small legal footer with the full site footer).
//   node tools/site-footer.js [--check]   same as node tools/site-nav.js [--check]
const run = require('./site-nav.js');
module.exports = run;
if (require.main === module) process.exit(run(process.argv.includes('--check')) ? 1 : 0);
