// Renders a Digital Citizenship lesson video in 3D. Usage:
//   python3 make.py <id> --cast E --audio <clips> --export3d /tmp/x3d     (timeline, boards, captions, audio)
//   PW=$(npm root -g)/playwright node 3d/render.js /tmp/x3d out.mp4 [seconds]
const http = require('http'), fs = require('fs'), path = require('path'), {spawn} = require('child_process');
const {chromium} = require(process.env.PW || 'playwright');
const [dataDir, outFile, secs] = process.argv.slice(2);
const HERE = __dirname, SITE = path.resolve(HERE, '../../../..');
const types = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2'};
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith('/data/') ? path.join(dataDir, u.slice(6)) : u.startsWith('/site/') ? path.join(SITE, u.slice(6)) : path.join(HERE, u.slice(1) || 'page.html');
  fs.readFile(f, (e, b) => { if (e){ r.writeHead(404); r.end(); return } r.writeHead(200, {'Content-Type': types[path.extname(f)] || 'application/octet-stream'}); r.end(b) });
}).listen(0, async () => {
  const port = srv.address().port;
  const browser = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}});
  page.on('pageerror', e => console.error('page error:', e.message)); page.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()) });
  await page.goto(`http://127.0.0.1:${port}/page.html${process.env.KID ? "?kid=" + process.env.KID : "?x"}${process.env.NOCAP ? "&nocap" : ""}`);
  await page.evaluate(d => window.setup(d), '/data');
  const T = JSON.parse(fs.readFileSync(path.join(dataDir, 'timeline.json'), 'utf8'));
  if (process.env.STILLS){
    for (const t of process.env.STILLS.split(',').map(Number)){ const url = await page.evaluate(t => window.renderAt(t), t); fs.writeFileSync(`${outFile}-${t}.jpg`, Buffer.from(url.split(',')[1], 'base64')) }
    await browser.close(); srv.close(); return;
  }
  if (process.env.FRAMES_DIR){                       // chunked mode: write frames START..END-1 as JPEGs (skips ones already there)
    const T0 = JSON.parse(fs.readFileSync(path.join(dataDir, 'timeline.json'), 'utf8')), N = Math.floor(T0.total * T0.fps), D = process.env.FRAMES_DIR;
    fs.mkdirSync(D, {recursive: true}); const a = +(process.env.START || 0), b = Math.min(N, +(process.env.END || N)), until = Date.now() + 1000 * +(process.env.MAX_SECONDS || 1e9);
    for (let i = a; i < b && Date.now() < until; i++){ const f = path.join(D, String(i).padStart(5, '0') + '.jpg'); if (fs.existsSync(f)) continue;
      const url = await page.evaluate(t => window.renderAt(t), i / T0.fps); fs.writeFileSync(f + '.tmp', Buffer.from(url.split(',')[1], 'base64')); fs.renameSync(f + '.tmp', f) }
    console.log('frames', fs.readdirSync(D).filter(x => x.endsWith('.jpg')).length, '/', N); await browser.close(); srv.close(); return;
  }
  const total = secs ? Math.min(+secs, T.total) : T.total, n = Math.floor(total * T.fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(T.fps), '-i', '-', '-i', path.join(dataDir, 'audio.wav'),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-t', String(total), '-movflags', '+faststart', outFile], {stdio: ['pipe', 'inherit', 'inherit']});
  const t0 = Date.now();
  for (let i = 0; i < n; i++){
    const url = await page.evaluate(t => window.renderAt(t), i / T.fps);
    const buf = Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.error(`frame ${i}/${n}  ${((Date.now() - t0) / 1000 / (i + 1)).toFixed(2)} s/frame`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await browser.close(); srv.close(); console.log(outFile, total.toFixed(1) + 's');
});
