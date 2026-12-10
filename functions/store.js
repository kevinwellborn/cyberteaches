// AI Olympiad full access (Units 2 to 11 of the self-study course), sold with Stripe Payment Links.
// Flow: a parent pays -> Stripe calls stripeWebhook -> we make an access code (aioCodes/{code}) and email it to the buyer
// -> the student signs in on cyberteaches.com/ai-olympiad/redeem/ and types it -> redeemAioCode gives that account
// entitlements/{uid} = {aio: true, until: 12 months later}. The Firestore rules let only functions and the admin write
// entitlements and codes. Plain text and email helpers live here so functions/test.js can check them without Firebase.
const crypto = require('crypto');

const SITE = 'https://cyberteaches.com';
const REDEEM_PAGE = SITE + '/ai-olympiad/redeem/';
const ACCESS_DAYS = 365;
// No 0/O, 1/I/L, so a code read off a phone or paper is easy to type.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

function newCode(rand = crypto.randomBytes) {
  const b = rand(8);
  let s = '';
  for (let i = 0; i < 8; i++) s += ALPHABET[b[i] % ALPHABET.length];
  return 'AIO-' + s.slice(0, 4) + '-' + s.slice(4);
}
// What the student typed -> the stored form, or '' if it can't be a code. Spaces, dashes and lower case are fine.
function cleanCode(v) {
  const s = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^AIO/, '');
  if (s.length !== 8 || [...s].some(c => !ALPHABET.includes(c))) return '';
  return 'AIO-' + s.slice(0, 4) + '-' + s.slice(4);
}
// New end date: 12 months from now, or from the current end date if the student still has time left.
function newUntil(current, now = new Date()) {
  const from = current && current > now ? current : now;
  return new Date(from.getTime() + ACCESS_DAYS * 864e5);
}
// Which purchase is this? Product ids come from the AIO_STRIPE_PRODUCTS setting: "course=prod_x,bundle=prod_y".
function parseProducts(setting) {
  const out = {};
  String(setting || '').split(',').map(x => x.trim()).filter(Boolean).forEach(p => {
    const [k, v] = p.split('=').map(x => x.trim());
    if ((k === 'course' || k === 'bundle') && /^prod_[A-Za-z0-9]+$/.test(v || '')) out[v] = k;
  });
  return out;
}
function kindOf(lineProductIds, products) {
  const kinds = lineProductIds.map(id => products[id]).filter(Boolean);
  return kinds.includes('bundle') ? 'bundle' : kinds.includes('course') ? 'course' : null;
}

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const oneLine = s => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').trim();
const wrap = inner => `<div style="font:16px/1.55 Arial,sans-serif;color:#1B2430;max-width:560px">${inner}<p style="color:#5B6573;font-size:13px">CyberTeaches · ${SITE}</p></div>`;

// Email to the buyer (usually a parent) with the code.
function codeEmail({code, kind, name}) {
  const link = REDEEM_PAGE + '?code=' + encodeURIComponent(code);
  const hi = name ? `Hi ${oneLine(name)},` : 'Hi,';
  const book = kind === 'bundle' ? '\n\nYour copy of the AI Olympiad independent study book will be emailed to you separately.' : '';
  const text = `${hi}

Thank you for buying full access to the CyberTeaches AI Olympiad course (Units 2 to 11, 12 months).

Your access code: ${code}

How the student starts:
1. Open ${link}
2. Sign in with the Google account the student will use.
3. Press Redeem. Units 2 to 11 open right away, on any computer where the student signs in.

The code works once, for one student account. Keep this email in case you need the code again.${book}

Questions? Just reply to this email.

Kevin Wellborn, CyberTeaches`;
  const html = wrap(`<p>${esc(hi)}</p><p>Thank you for buying full access to the CyberTeaches <b>AI Olympiad course</b> (Units 2 to 11, 12 months).</p>
    <p style="font-size:22px;font-weight:700;letter-spacing:1px;background:#F1EEE6;border-radius:10px;padding:14px 18px;display:inline-block">${esc(code)}</p>
    <p><b>How the student starts</b></p><ol><li>Open the redeem page.</li><li>Sign in with the Google account the student will use.</li><li>Press <b>Redeem</b>. Units 2 to 11 open right away, on any computer where the student signs in.</li></ol>
    <p><a href="${esc(link)}" style="display:inline-block;background:#0E7C74;color:#fff;text-decoration:none;border-radius:10px;padding:12px 18px;font-weight:700">Redeem the code</a></p>
    <p>The code works once, for one student account. Keep this email in case you need the code again.${kind === 'bundle' ? ' Your copy of the AI Olympiad independent study book will be emailed to you separately.' : ''}</p>
    <p>Questions? Just reply to this email.</p><p>Kevin Wellborn, CyberTeaches</p>`);
  return {subject: 'Your AI Olympiad course access code', text, html};
}
// Note to Kevin for every sale (bundles need the book sent).
function saleAlert({code, kind, email, name, amount, currency}) {
  const what = kind === 'bundle' ? 'Course + study book bundle' : 'Full course';
  const money = typeof amount === 'number' ? (amount / 100).toFixed(2) + ' ' + String(currency || 'usd').toUpperCase() : '';
  const todo = kind === 'bundle' ? '\n\nTo do: email the study book to the buyer.' : '';
  const text = `New AI Olympiad sale: ${what}${money ? ', ' + money : ''}
Buyer: ${oneLine(name) || '(no name)'} <${oneLine(email)}>
Code: ${code}${todo}`;
  return {subject: oneLine(`AI Olympiad sale: ${what}${kind === 'bundle' ? ' (send the book)' : ''}`), text,
    html: wrap(`<pre style="font:15px/1.5 Arial,sans-serif;white-space:pre-wrap">${esc(text)}</pre>`), replyTo: email || undefined};
}

const MSG = {
  error: 'Something went wrong. Please try again in a minute.',
  signIn: 'Please sign in first, then press Redeem again.',
  bad: 'That code does not look right. Codes look like AIO-7KQ2-M9XD.',
  unknown: 'We could not find that code. Check it against the email and try again.',
  used: 'This code was already used by another account. Each code works for one student. Reply to your receipt email if this is a mistake.',
  tooMany: 'Too many tries today. Please try again tomorrow, or reply to your receipt email for help.'
};

module.exports = {newCode, cleanCode, newUntil, parseProducts, kindOf, codeEmail, saleAlert, MSG, ACCESS_DAYS, REDEEM_PAGE, ALPHABET};
