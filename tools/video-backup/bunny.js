#!/usr/bin/env node
// Backup copies of the site's YouTube videos on Bunny Stream (see docs/video-backup.md for Kevin's steps).
// The site plays YouTube first and switches to the Bunny copy when YouTube is blocked or the video is gone
// (assets/video-backup.js). This tool fills the YouTube id -> Bunny id list, assets/video-backup.json.
//
//   node tools/video-backup/bunny.js list               find every YouTube video the site uses -> tools/video-backup/videos.csv
//   node tools/video-backup/bunny.js upload <folder>    upload the matching downloaded video files to Bunny, then add them to the list
//   node tools/video-backup/bunny.js match [folder]     videos already in Bunny (e.g. dragged into the Bunny dashboard): match them by title
//   node tools/video-backup/bunny.js status             how many site videos have a backup copy
//
// <folder> is where the videos were downloaded (Google Takeout or YouTube Studio). A file is matched to a YouTube video by
// the YouTube id in its file name, or by its title (from Takeout's "video metadata" CSV, or asked from YouTube).
// Bunny settings come from the environment or from tools/video-backup/.bunny (git-ignored, never commit it):
//   BUNNY_LIBRARY_ID=123456
//   BUNNY_API_KEY=the video library's API key (Bunny dashboard > Stream > your library > API)
// The API key is a secret: keep it out of the repo, chats and notes. The library id is public (it is in every embed link).
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..', '..');
const MAP = path.join(ROOT, 'assets', 'video-backup.json');
const CSV = path.join(__dirname, 'videos.csv');
const CONF = path.join(__dirname, '.bunny');
const SKIP = new Set(['.git', 'node_modules', 'functions', '.tmp-harness']);
const YT = /(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?(?:[^"'\s<>]*?&(?:amp;)?)?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/g;
const VIDEO_EXT = /\.(mp4|mov|m4v|webm|mkv|avi)$/i;

function conf() {
  const c = {};
  if (fs.existsSync(CONF)) for (const line of fs.readFileSync(CONF, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (m) c[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  const lib = process.env.BUNNY_LIBRARY_ID || c.BUNNY_LIBRARY_ID;
  const key = process.env.BUNNY_API_KEY || c.BUNNY_API_KEY;
  if (!lib || !key) {
    console.error('Missing Bunny settings. Put BUNNY_LIBRARY_ID and BUNNY_API_KEY in ' + path.relative(ROOT, CONF) + ' (git-ignored) or the environment.');
    process.exit(1);
  }
  return { lib: String(lib).trim(), key: key.trim() };
}

function readMap() {
  try { const d = JSON.parse(fs.readFileSync(MAP, 'utf8')); d.videos = d.videos || {}; return d; }
  catch (e) { return { library: '', videos: {} }; }
}
function writeMap(d) {
  const sorted = {};
  for (const k of Object.keys(d.videos).sort()) sorted[k] = d.videos[k];
  fs.writeFileSync(MAP, JSON.stringify({ library: String(d.library || ''), videos: sorted }, null, 2) + '\n');
}

// Every YouTube id used on the site, with the pages / files that use it.
function siteVideos() {
  const found = new Map();
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIP.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(html|js|json|md)$/.test(e.name) && p !== MAP && !p.startsWith(__dirname)) {
        const s = fs.readFileSync(p, 'utf8');
        if (s.indexOf('youtu') < 0) continue;
        let m; YT.lastIndex = 0;
        while ((m = YT.exec(s))) {
          if (!found.has(m[1])) found.set(m[1], new Set());
          found.get(m[1]).add(path.relative(ROOT, p));
        }
      }
    }
  })(ROOT);
  return found;
}

function get(url, headers) {
  return new Promise((res, rej) => {
    https.get(url, { headers: headers || {} }, r => {
      let b = ''; r.setEncoding('utf8');
      r.on('data', c => (b += c));
      r.on('end', () => (r.statusCode < 300 ? res(b) : rej(new Error(r.statusCode + ' ' + b.slice(0, 200)))));
    }).on('error', rej);
  });
}
function api(c, method, p, body, file) {
  return new Promise((res, rej) => {
    const headers = { AccessKey: c.key, Accept: 'application/json' };
    let data = null;
    if (file) { headers['Content-Type'] = 'application/octet-stream'; headers['Content-Length'] = fs.statSync(file).size; }
    else if (body) { data = JSON.stringify(body); headers['Content-Type'] = 'application/json'; headers['Content-Length'] = Buffer.byteLength(data); }
    const req = https.request({ host: 'video.bunnycdn.com', path: '/library/' + encodeURIComponent(c.lib) + p, method, headers }, r => {
      let b = ''; r.setEncoding('utf8');
      r.on('data', x => (b += x));
      r.on('end', () => {
        if (r.statusCode >= 300) return rej(new Error('Bunny ' + method + ' ' + p + ' -> ' + r.statusCode + ' ' + b.slice(0, 300)));
        try { res(b ? JSON.parse(b) : {}); } catch (e) { res({}); }
      });
    });
    req.on('error', rej);
    if (file) {
      const size = fs.statSync(file).size; let sent = 0, last = 0;
      const s = fs.createReadStream(file);
      s.on('data', ch => { sent += ch.length; const pct = Math.floor((sent / size) * 100); if (pct >= last + 10) { last = pct; process.stdout.write(' ' + pct + '%'); } });
      s.on('error', rej);
      s.pipe(req);
    } else { if (data) req.write(data); req.end(); }
  });
}

async function libraryVideos(c) {
  const all = [];
  for (let page = 1; ; page++) {
    const d = await api(c, 'GET', '/videos?page=' + page + '&itemsPerPage=100&orderBy=date');
    all.push(...(d.items || []));
    if (!d.items || !d.items.length || all.length >= (d.totalItems || 0)) break;
  }
  return all;
}

const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '');

// Titles: from a Takeout "video metadata" CSV in the folder, from videos.csv, else asked from YouTube (oEmbed, no key needed).
function parseCsv(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += ch;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
function walkFiles(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, out); else out.push(p);
  }
  return out;
}
function titlesFromCsvs(files) {
  const t = {};
  for (const f of files.filter(f => /\.csv$/i.test(f))) {
    const rows = parseCsv(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
    if (!rows.length) continue;
    const h = rows[0].map(x => x.toLowerCase());
    const iId = h.findIndex(x => /video id|^id$|youtube id/.test(x));
    const iTitle = h.findIndex(x => /title/.test(x));
    if (iId < 0 || iTitle < 0) continue;
    for (const r of rows.slice(1)) if (/^[A-Za-z0-9_-]{11}$/.test(r[iId] || '') && r[iTitle]) t[r[iId]] = r[iTitle];
  }
  return t;
}
async function titleFor(id, known) {
  if (known[id]) return known[id];
  try {
    const d = JSON.parse(await get('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id)));
    return (known[id] = d.title || '');
  } catch (e) { return ''; }
}

function fileFor(id, title, files) {
  const vids = files.filter(f => VIDEO_EXT.test(f));
  const byId = vids.find(f => path.basename(f).includes(id));
  if (byId) return byId;
  const t = norm(title);
  if (!t) return null;
  const base = f => norm(path.basename(f).replace(VIDEO_EXT, '').replace(/\(\d+\)$/, ''));
  return vids.find(f => base(f) === t) || vids.find(f => { const b = base(f); return b.length >= 12 && (t.startsWith(b) || b.startsWith(t)); }) || null;
}

async function cmdList() {
  const found = siteVideos(), known = {};
  const d = readMap();
  if (fs.existsSync(CSV)) Object.assign(known, titlesFromCsvs([CSV]));
  const lines = ['YouTube id,title,backup,used in'];
  for (const [id, pages] of [...found].sort()) {
    const title = await titleFor(id, known);
    lines.push([id, title, d.videos[id] ? 'yes' : '', [...pages].sort().slice(0, 3).join(' ') + (pages.size > 3 ? ' +' + (pages.size - 3) + ' more' : '')]
      .map(x => /[",\n]/.test(x) ? '"' + String(x).replace(/"/g, '""') + '"' : x).join(','));
  }
  fs.writeFileSync(CSV, lines.join('\n') + '\n');
  console.log(found.size + ' YouTube videos on the site -> ' + path.relative(ROOT, CSV));
}

async function cmdUploadOrMatch(upload, folder) {
  const c = conf(), d = readMap();
  if (d.library && d.library !== c.lib) { console.error('assets/video-backup.json uses library ' + d.library + ', settings say ' + c.lib + '. Stop.'); process.exit(1); }
  d.library = c.lib;
  const files = folder ? walkFiles(path.resolve(folder), []) : [];
  const known = Object.assign(fs.existsSync(CSV) ? titlesFromCsvs([CSV]) : {}, titlesFromCsvs(files));
  const ids = [...siteVideos().keys()].sort();
  const lib = await libraryVideos(c);
  let added = 0, missing = [];
  for (const id of ids) {
    if (d.videos[id]) continue;
    const title = await titleFor(id, known);
    // Already in Bunny? (same title, or the YouTube id in its title)
    const have = lib.find(v => (v.title || '').includes(id)) || (title && lib.find(v => norm(v.title) === norm(title) || norm(v.title) === norm(title.replace(VIDEO_EXT, ''))));
    const haveByFile = !have && lib.find(v => { const f = fileFor(id, title, files); return f && norm(v.title) === norm(path.basename(f).replace(VIDEO_EXT, '')); });
    const hit = have || haveByFile;
    if (hit) { d.videos[id] = hit.guid; added++; writeMap(d); console.log('matched  ' + id + '  ' + (title || hit.title)); continue; }
    if (!upload) { missing.push(id + '  ' + (title || '(title unknown)')); continue; }
    const file = fileFor(id, title, files);
    if (!file) { missing.push(id + '  ' + (title || '(title unknown)')); continue; }
    process.stdout.write('upload   ' + id + '  ' + path.basename(file) + ' ...');
    const v = await api(c, 'POST', '/videos', { title: (title || path.basename(file).replace(VIDEO_EXT, '')) + ' [' + id + ']' });
    if (!v.guid) throw new Error('Bunny did not return a video id for ' + id);
    await api(c, 'PUT', '/videos/' + v.guid, null, file);
    d.videos[id] = v.guid; added++; writeMap(d);
    console.log(' done');
  }
  writeMap(d);
  console.log('\n' + added + ' added. ' + Object.keys(d.videos).length + ' of ' + ids.length + ' site videos now have a backup copy.');
  if (missing.length) console.log('No ' + (upload ? 'file' : 'Bunny video') + ' found for ' + missing.length + ':\n  ' + missing.join('\n  '));
  console.log('Next: commit assets/video-backup.json (it holds only public ids, never the API key).');
}

function cmdStatus() {
  const d = readMap(), ids = [...siteVideos().keys()];
  const n = ids.filter(id => d.videos[id]).length;
  console.log(n + ' of ' + ids.length + ' site videos have a backup copy' + (d.library ? ' (Bunny library ' + d.library + ').' : '.'));
}

const [cmd, arg] = process.argv.slice(2);
(async () => {
  if (cmd === 'list') await cmdList();
  else if (cmd === 'upload') { if (!arg) { console.error('Usage: node tools/video-backup/bunny.js upload <folder with the downloaded videos>'); process.exit(1); } await cmdUploadOrMatch(true, arg); }
  else if (cmd === 'match') await cmdUploadOrMatch(false, arg);
  else if (cmd === 'status') cmdStatus();
  else { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 18).map(l => l.replace(/^\/\/ ?/, '')).join('\n')); }
})().catch(e => { console.error(String(e.message || e)); process.exit(1); });
