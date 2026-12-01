// Checks that the school website a teacher typed really exists: the name resolves to a public address and
// a web server answers. Also reads the page title, so Kevin can see whose site it is.
// Safety: only public addresses are contacted (no private, loopback or cloud metadata addresses), redirects are
// not followed, and at most 64 KB is read with a 6 second limit.
const dns = require('dns').promises;
const net = require('net');

function privateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return privateIp(v.slice(7));
  return v === '::' || v === '::1' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe80');
}

const titleOf = html => {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html || '');
  return m ? m[1].replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 120) : '';
};

async function checkSite(site) {
  let url;
  try { url = new URL(site); } catch (e) { return {reachable: false, reason: 'not a web address'}; }
  if (!/^https?:$/.test(url.protocol) || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)) return {reachable: false, reason: 'not a web address'};
  let addrs;
  try { addrs = await dns.lookup(url.hostname, {all: true}); } catch (e) { return {reachable: false, reason: 'no such website'}; }
  if (!addrs.length || addrs.some(a => privateIp(a.address))) return {reachable: false, reason: 'not a public website'};
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 6000);
  try {
    const res = await fetch(url.href, {redirect: 'manual', signal: ctl.signal, headers: {'user-agent': 'Mozilla/5.0 (CyberTeaches school check)', accept: 'text/html'}});
    let html = '';
    if (res.body && /html/i.test(res.headers.get('content-type') || '')) {
      const reader = res.body.getReader(); let got = 0; const dec = new TextDecoder();
      while (got < 65536) { const {done, value} = await reader.read(); if (done) break; got += value.length; html += dec.decode(value, {stream: true}); if (/<\/title>/i.test(html)) break; }
      reader.cancel().catch(() => {});
    }
    // Any answer from a web server (even "forbidden" to robots, or a redirect) means the site exists.
    return {reachable: true, status: res.status, title: titleOf(html)};
  } catch (e) {
    return {reachable: false, reason: e.name === 'AbortError' ? 'the website did not answer' : 'could not connect'};
  } finally { clearTimeout(timer); }
}

module.exports = {checkSite, privateIp, titleOf};
