// CyberTeaches Cloud Functions: teacher access emails and the help chat.
//  - teacherRequestAlert: a teacher asks for access (teachers/{uid} is created) -> email Kevin, and a "we got it" email to the teacher.
//  - teacherApprovedEmail: Kevin approves on the Admin panel (status becomes 'approved') -> email the teacher.
//  - helpChat: the "Ask CyberTeaches" chat bubble on every page (assets/help/chat.js). Setup and limits: functions/README.md.
// Mail goes out through Kevin's Gmail with an app password kept in Secret Manager (GMAIL_APP_PASSWORD),
// never in this repo. Setup steps: functions/README.md.
const {onDocumentCreated, onDocumentUpdated} = require('firebase-functions/v2/firestore');
const {defineSecret} = require('firebase-functions/params');
const logger = require('firebase-functions/logger');
const nodemailer = require('nodemailer');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
const {requestAlert, receivedNote, approvedNote, justApproved} = require('./emails');
const {checkSite} = require('./site-check');
initializeApp();

const ADMIN_EMAIL = 'kevinwellborn714@gmail.com';   // same as ADMIN_EMAIL in academy/cloud.js; also the Gmail that sends
const GMAIL_APP_PASSWORD = defineSecret('GMAIL_APP_PASSWORD');
const opts = {document: 'teachers/{uid}', region: 'us-central1', secrets: [GMAIL_APP_PASSWORD], maxInstances: 2, memory: '256MiB'};

let transport;
function mailer() {
  if (transport) return transport;
  // In the emulator, nothing is sent: the message is printed to the log so it can be checked.
  if (process.env.FUNCTIONS_EMULATOR === 'true') transport = nodemailer.createTransport({jsonTransport: true});
  else transport = nodemailer.createTransport({service: 'gmail', auth: {user: ADMIN_EMAIL, pass: GMAIL_APP_PASSWORD.value()}});
  return transport;
}
async function send(to, msg) {
  const info = await mailer().sendMail({from: `CyberTeaches <${ADMIN_EMAIL}>`, to, ...msg});
  if (process.env.FUNCTIONS_EMULATOR === 'true') logger.info('EMAIL (emulator, not sent)', JSON.parse(info.message));
  else logger.info('Email sent', {to, subject: msg.subject});
}

const usable = e => { const v = String(e || '').trim(); return /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v) ? v : ''; };

exports.teacherRequestAlert = onDocumentCreated(opts, async event => {
  const t = event.data && event.data.data();
  if (!t || t.status !== 'pending') return;
  // Check the school website first, save the result for the Admin panel, and put it in the email.
  const site = t.website ? await checkSite(t.website) : null;
  if (site) await getFirestore().doc(`teachers/${event.params.uid}`).update({siteCheck: {...site, at: new Date()}}).catch(e => logger.warn('Could not save the site check', e));
  await send(ADMIN_EMAIL, requestAlert(t, site));
  const to = usable(t.email);
  if (to) await send(to, receivedNote(t)).catch(e => logger.warn('Could not send the "we got it" email', e));
});

exports.teacherApprovedEmail = onDocumentUpdated(opts, async event => {
  const before = event.data.before.data(), after = event.data.after.data();
  if (!justApproved(before, after)) return;
  const to = usable(after.email);
  if (!to) { logger.warn('Approved teacher has no usable email', {uid: event.params.uid}); return; }
  await send(to, approvedNote(after));
});

// ---------------- Help chat ----------------
// The browser sends the conversation; we check limits, ask Claude with the site guide, and send back the answer.
// The API key stays in Secret Manager (ANTHROPIC_API_KEY). Questions are never saved or logged: Firestore keeps
// only counters (hashed visitor ids, no IP addresses) and the month's spending, which no browser can read.
const {onRequest} = require('firebase-functions/v2/https');
const {FieldValue} = require('firebase-admin/firestore');
const crypto = require('crypto');
const Anthropic = require('@anthropic-ai/sdk');
const help = require('./help');
const ANTHROPIC_API_KEY = defineSecret('ANTHROPIC_API_KEY');
const GUIDE_URL = process.env.HELP_GUIDE_URL || 'https://cyberteaches.com/assets/help/site-guide.md'; // HELP_GUIDE_URL only for local tests
const ORIGINS = ['https://cyberteaches.com', 'https://www.cyberteaches.com', 'https://kevinwellborn.github.io', 'https://cyberteaches-c7316.web.app'];
const IP_LIMITS = {perMinute: 60, perDay: 400}; // a whole school can share one address, so this is looser than per visitor

let guide = {text: '', at: 0};
async function siteGuide() {
  if (guide.text && Date.now() - guide.at < 10 * 60 * 1000) return guide.text;
  try {
    const r = await fetch(GUIDE_URL, {signal: AbortSignal.timeout(5000)});
    if (!r.ok) throw new Error('status ' + r.status);
    const text = (await r.text()).slice(0, 40000);
    if (text.length > 200) guide = {text, at: Date.now()};
  } catch (e) { logger.warn('Could not load the site guide, using the last copy', String(e)); }
  return guide.text;
}

const day = () => new Date().toISOString().slice(0, 10);
const hash = (key, v) => crypto.createHmac('sha256', key).update(v).digest('hex').slice(0, 32);

// One transaction: check the visitor, the school address and the whole site, then count the question.
// Returns '' when the question may go ahead, or the message to show.
async function takeTurn(visitorId, ipId) {
  const db = getFirestore(), d = day(), month = d.slice(0, 7), minute = Math.floor(Date.now() / 60000);
  const expireAt = new Date(Date.now() + 2 * 86400000); // for an optional Firestore TTL policy on helpLimits
  const refs = {v: db.doc(`helpLimits/v_${visitorId}_${d}`), ip: db.doc(`helpLimits/ip_${ipId}_${d}`),
    day: db.doc(`helpUsage/${d}`), month: db.doc(`helpUsage/${month}`)};
  return db.runTransaction(async tx => {
    const [v, ip, sd, sm] = (await tx.getAll(refs.v, refs.ip, refs.day, refs.month)).map(s => s.data() || {});
    if ((sm.costMicros || 0) >= help.LIMITS.monthlyDollars * 1e6) return help.MSG.resting;
    if ((sd.questions || 0) >= help.LIMITS.sitePerDay) return help.MSG.resting;
    const perMin = (doc, max) => (doc.minute === minute ? doc.minuteCount || 0 : 0) >= max;
    if ((v.count || 0) >= help.LIMITS.perDay || (ip.count || 0) >= IP_LIMITS.perDay) return help.MSG.doneToday;
    if (perMin(v, help.LIMITS.perMinute) || perMin(ip, IP_LIMITS.perMinute)) return help.MSG.busyVisitor;
    const bump = doc => ({count: (doc.count || 0) + 1, minute, minuteCount: (doc.minute === minute ? doc.minuteCount || 0 : 0) + 1, expireAt});
    tx.set(refs.v, bump(v));
    tx.set(refs.ip, bump(ip));
    tx.set(refs.day, {questions: FieldValue.increment(1)}, {merge: true});
    tx.set(refs.month, {questions: FieldValue.increment(1)}, {merge: true});
    return '';
  });
}

async function addCost(micros) {
  const db = getFirestore(), d = day();
  await Promise.all([db.doc(`helpUsage/${d}`), db.doc(`helpUsage/${d.slice(0, 7)}`)]
    .map(r => r.set({costMicros: FieldValue.increment(micros)}, {merge: true})));
}

let client;
exports.helpChat = onRequest({region: 'us-central1', secrets: [ANTHROPIC_API_KEY], maxInstances: 3, concurrency: 20,
  memory: '256MiB', timeoutSeconds: 30}, async (req, res) => {
  const origin = req.get('origin') || '';
  const emulator = process.env.FUNCTIONS_EMULATOR === 'true';
  const allowed = ORIGINS.includes(origin) || (emulator && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  if (allowed) { res.set('Access-Control-Allow-Origin', origin); res.set('Vary', 'Origin'); }
  if (req.method === 'OPTIONS') {
    if (!allowed) return res.status(403).end();
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '3600');
    return res.status(204).end();
  }
  if (!allowed) return res.status(403).json({reply: help.MSG.error});
  if (req.method !== 'POST' || !req.is('application/json')) return res.status(405).json({reply: help.MSG.error});
  if (Number(req.get('content-length') || 0) > 16000) return res.status(413).json({reply: help.MSG.error});

  const body = req.body || {};
  const clean = help.cleanMessages(body.messages);
  if (clean.error) return res.status(400).json({reply: clean.error});

  const key = ANTHROPIC_API_KEY.value();
  // Google's front end adds the real address as the LAST X-Forwarded-For entry (anything before it can be typed by the visitor).
  const ip = (String(req.get('x-forwarded-for') || '').split(',').pop() || '').trim() || req.ip || 'unknown';
  const browser = /^[a-z0-9]{8,40}$/i.test(String(body.visitor || '')) ? body.visitor : 'none';
  const ipId = hash(key, 'ip:' + ip), visitorId = hash(key, 'v:' + ip + ':' + browser);
  let stop;
  try { stop = await takeTurn(visitorId, ipId); } catch (e) { logger.error('Help chat limit check failed', String(e)); return res.status(503).json({reply: help.MSG.error}); }
  if (stop) return res.status(429).json({reply: stop});

  const text = await siteGuide();
  if (!text) return res.status(503).json({reply: help.MSG.error});
  client = client || new Anthropic({apiKey: key, timeout: 20000, maxRetries: 1});
  try {
    const r = await client.messages.create({
      model: help.MODEL,
      max_tokens: help.LIMITS.maxTokens,
      output_config: {effort: 'low'},
      system: help.systemPrompt(text),
      messages: clean.messages,
    });
    await addCost(help.costMicros(r.usage)).catch(e => logger.warn('Could not save the help chat cost', String(e)));
    if (r.stop_reason === 'refusal') return res.json({reply: help.MSG.declined});
    const reply = r.content.filter(b => b.type === 'text').map(b => b.text).join('').trim();
    logger.info('Help chat answer', {inTokens: r.usage.input_tokens, outTokens: r.usage.output_tokens, cacheRead: r.usage.cache_read_input_tokens || 0});
    return res.json({reply: reply || help.MSG.error});
  } catch (e) {
    logger.error('Help chat API error', {status: e.status, type: e.error && e.error.error && e.error.error.type});
    return res.status(502).json({reply: help.MSG.error});
  }
});
