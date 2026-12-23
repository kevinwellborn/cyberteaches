// Moved to tools/lessons-split.js (shared by every Classroom Edition course). This wrapper keeps the old commands working:
//   node tools/apcyber/lessons.js [unlock|--check]  =  node tools/lessons-split.js apcyber [unlock|--check]
const split = require('../lessons-split.js');
module.exports = {load: () => split.load('apcyber')};
if (require.main === module) require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../lessons-split.js'), 'apcyber', ...process.argv.slice(2)], {stdio: 'inherit'});
