// CyberTeaches Cloud Functions: teacher access emails and the help chat.
//  - teacherRequestAlert: a teacher asks for access (teachers/{uid} is created) -> email Kevin, and a "we got it" email to the teacher.
//  - teacherApprovedEmail: Kevin approves on the Admin panel (status becomes 'approved') -> email the teacher.
//  - pilotRequestAlert: the CTE pilot form (/cte/) or the contact form (/about/) adds pilotRequests/{id} -> email Kevin.
//  - helpChat: the "Ask CyberTeaches" chat bubble on every page (assets/help/chat.js). Setup and limits: functions/README.md.
//  - learnHelp: AI learning helpers (functions/learn.js), e.g. feedback on AP practice exam free-response answers.
// Mail goes out through Kevin's Gmail with an app password kept in Secret Manager (GMAIL_APP_PASSWORD),
// never in this repo. Setup steps: functions/README.md.
const {onDocumentCreated, onDocumentUpdated} = require('firebase-functions/v2/firestore');
const {defineSecret} = require('firebase-functions/params');
const logger = require('firebase-functions/logger');
const nodemailer = require('nodemailer');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
const {getAuth} = require('firebase-admin/auth');
const {requestAlert, receivedNote, approvedNote, justApproved, pilotAlert} = require('./emails');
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

// The pilot and contact forms need no sign-in, so a bot could fill them over and over. Cap the alerts per day
// (every entry still shows on the Admin panel), and never email the sender (see pilotAlert in emails.js).
const PILOT_EMAILS_PER_DAY = 40;
exports.pilotRequestAlert = onDocumentCreated({...opts, document: 'pilotRequests/{id}', maxInstances: 1}, async event => {
  const p = event.data && event.data.data();
  if (!p) return;
  const ref = getFirestore().doc(`mailUsage/pilot_${new Date().toISOString().slice(0, 10)}`);
  const n = await getFirestore().runTransaction(async tx => {
    const c = ((await tx.get(ref)).data() || {}).count || 0;
    tx.set(ref, {count: c + 1}, {merge: true});
    return c + 1;
  });
  if (n > PILOT_EMAILS_PER_DAY) { logger.warn('Daily pilot/contact email cap reached, not emailing', {id: event.params.id, n}); return; }
  await send(ADMIN_EMAIL, pilotAlert(p));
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
// All AI features share the monthly spending cap (help.LIMITS.monthlyDollars, on helpUsage/{YYYY-MM}.costMicros).
// t: {prefix, limits: {perMinute, perDay, sitePerDay}, field, msg}. The help chat uses prefix '' and field 'questions'.
// Returns '' when the question may go ahead, or the message to show.
const CHAT = {prefix: '', limits: help.LIMITS, field: 'questions', msg: {resting: help.MSG.resting, doneToday: help.MSG.doneToday, busy: help.MSG.busyVisitor}};
async function takeTurn(visitorId, ipId, t = CHAT) {
  const db = getFirestore(), d = day(), month = d.slice(0, 7), minute = Math.floor(Date.now() / 60000);
  const expireAt = new Date(Date.now() + 2 * 86400000); // for an optional Firestore TTL policy on helpLimits
  const refs = {v: db.doc(`helpLimits/${t.prefix}v_${visitorId}_${d}`), ip: db.doc(`helpLimits/${t.prefix}ip_${ipId}_${d}`),
    day: db.doc(`helpUsage/${d}`), month: db.doc(`helpUsage/${month}`)};
  return db.runTransaction(async tx => {
    const [v, ip, sd, sm] = (await tx.getAll(refs.v, refs.ip, refs.day, refs.month)).map(s => s.data() || {});
    if ((sm.costMicros || 0) >= help.LIMITS.monthlyDollars * 1e6) return t.msg.resting;
    if ((sd[t.field] || 0) >= t.limits.sitePerDay) return t.msg.resting;
    const perMin = (doc, max) => (doc.minute === minute ? doc.minuteCount || 0 : 0) >= max;
    if ((v.count || 0) >= t.limits.perDay || (ip.count || 0) >= IP_LIMITS.perDay) return t.msg.doneToday;
    if (perMin(v, t.limits.perMinute) || perMin(ip, IP_LIMITS.perMinute)) return t.msg.busy;
    const bump = doc => ({count: (doc.count || 0) + 1, minute, minuteCount: (doc.minute === minute ? doc.minuteCount || 0 : 0) + 1, expireAt});
    tx.set(refs.v, bump(v));
    tx.set(refs.ip, bump(ip));
    tx.set(refs.day, {[t.field]: FieldValue.increment(1)}, {merge: true});
    tx.set(refs.month, {[t.field]: FieldValue.increment(1)}, {merge: true});
    return '';
  });
}

// costMicros is the total for every AI feature (the cap); name + 'CostMicros' is that feature's share.
async function addCost(micros, name) {
  const db = getFirestore(), d = day(), add = {costMicros: FieldValue.increment(micros)};
  if (name) add[name + 'CostMicros'] = FieldValue.increment(micros);
  await Promise.all([db.doc(`helpUsage/${d}`), db.doc(`helpUsage/${d.slice(0, 7)}`)].map(r => r.set(add, {merge: true})));
}

let client;
// Only our own pages may call the AI functions. Returns false when the request has been answered already.
function cors(req, res, errorBody, maxBytes) {
  const origin = req.get('origin') || '';
  const emulator = process.env.FUNCTIONS_EMULATOR === 'true';
  const allowed = ORIGINS.includes(origin) || (emulator && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  if (allowed) { res.set('Access-Control-Allow-Origin', origin); res.set('Vary', 'Origin'); }
  if (req.method === 'OPTIONS') {
    if (!allowed) { res.status(403).end(); return false; }
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '3600');
    res.status(204).end(); return false;
  }
  if (!allowed) { res.status(403).json(errorBody); return false; }
  if (req.method !== 'POST' || !req.is('application/json')) { res.status(405).json(errorBody); return false; }
  if (Number(req.get('content-length') || 0) > maxBytes) { res.status(413).json(errorBody); return false; }
  return true;
}
// Hashed ids for the limits: the school's address, and this browser at that address. No IP address is stored.
function who(req, body, key) {
  // Google's front end adds the real address as the LAST X-Forwarded-For entry (anything before it can be typed by the visitor).
  const ip = (String(req.get('x-forwarded-for') || '').split(',').pop() || '').trim() || req.ip || 'unknown';
  const browser = /^[a-z0-9]{8,40}$/i.test(String(body.visitor || '')) ? body.visitor : 'none';
  return {ipId: hash(key, 'ip:' + ip), visitorId: hash(key, 'v:' + ip + ':' + browser)};
}

exports.helpChat = onRequest({region: 'us-central1', secrets: [ANTHROPIC_API_KEY], maxInstances: 3, concurrency: 20,
  memory: '256MiB', timeoutSeconds: 30}, async (req, res) => {
  if (!cors(req, res, {reply: help.MSG.error}, 16000)) return;

  const body = req.body || {};
  const clean = help.cleanMessages(body.messages);
  if (clean.error) return res.status(400).json({reply: clean.error});

  const key = ANTHROPIC_API_KEY.value();
  const {ipId, visitorId} = who(req, body, key);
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
    await addCost(help.costMicros(r.usage), 'help').catch(e => logger.warn('Could not save the help chat cost', String(e)));
    if (r.stop_reason === 'refusal') return res.json({reply: help.MSG.declined});
    const reply = r.content.filter(b => b.type === 'text').map(b => b.text).join('').trim();
    logger.info('Help chat answer', {inTokens: r.usage.input_tokens, outTokens: r.usage.output_tokens, cacheRead: r.usage.cache_read_input_tokens || 0});
    return res.json({reply: reply || help.MSG.error});
  } catch (e) {
    logger.error('Help chat API error', {status: e.status, type: e.error && e.error.error && e.error.error.type});
    return res.status(502).json({reply: help.MSG.error});
  }
});

// ---------------- AI learning helpers ----------------
// learnHelp runs the tools in learn.js: frq (AP exam free-response feedback), hint (puzzle coach), ell (explain a
// puzzle in the student's home language) for anyone; written (grading review quiz written answers, the class's teacher
// only); teacher (practice questions and sub plans, approved teachers only).
// The browser sends {tool, visitor, ...the tool's fields}. Each tool's question data is read from the live site
// (assets/ai/<file>), so the browser never sends a question, rubric or prompt of its own. Same key, limits style,
// shared monthly cap and privacy as the help chat: answers are never saved or logged.
const learn = require('./learn');
const DATA_BASE = process.env.LEARN_DATA_BASE || 'https://cyberteaches.com/assets/ai/'; // LEARN_DATA_BASE only for local tests
const dataCache = {};
async function toolData(file) {
  const c = dataCache[file];
  if (c && Date.now() - c.at < 10 * 60 * 1000) return c.data;
  try {
    const r = await fetch(DATA_BASE + file, {signal: AbortSignal.timeout(5000)});
    if (!r.ok) throw new Error('status ' + r.status);
    dataCache[file] = {data: await r.json(), at: Date.now()};
  } catch (e) { logger.warn('Could not load ' + file + ', using the last copy', String(e)); }
  return dataCache[file] && dataCache[file].data;
}

exports.learnHelp = onRequest({region: 'us-central1', secrets: [ANTHROPIC_API_KEY], maxInstances: 3, concurrency: 20,
  memory: '256MiB', timeoutSeconds: 60}, async (req, res) => {
  if (!cors(req, res, {error: learn.MSG.error}, 24000)) return;
  const body = req.body || {};
  const name = String(body.tool || '');
  const tool = Object.prototype.hasOwnProperty.call(learn.TOOLS, name) ? learn.TOOLS[name] : null;
  if (!tool) return res.status(400).json({error: learn.MSG.error});
  const data = await toolData(typeof tool.data === 'function' ? tool.data(body.course) : tool.data);
  if (!data) return res.status(503).json({error: learn.MSG.error});
  // Teacher-only tools: the caller must be signed in as the class's teacher (or the admin). The student's answers are read
  // here, never taken from the browser, and the result is saved on the student's records for the dashboard and the quiz page.
  let teacher = null, row = null;
  if (tool.teacherOnly) {
    const code = String(body.code || ''), uid = String(body.uid || ''), rk = String(body.review || '');
    if (!/^[A-Z0-9]{6}$/.test(code) || !/^[A-Za-z0-9_-]{6,128}$/.test(uid) || !/^u[a-z0-9]{1,6}$/.test(rk)) return res.status(400).json({error: learn.MSG.error});
    try { teacher = await getAuth().verifyIdToken(String(body.idToken || '')); }
    catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
    const db = getFirestore();
    const [cls, stu] = await Promise.all([db.doc(`classes/${code}`).get(), db.doc(`classes/${code}/students/${uid}`).get()]);
    if (!cls.exists || (cls.data().teacherUid !== teacher.uid && teacher.email !== ADMIN_EMAIL)) return res.status(403).json({error: 'Only this class\'s teacher can grade it.'});
    const r = stu.exists && (stu.data().review || {})[rk];
    if (!r || !r.answers) return res.status(404).json({error: 'This student has not turned in this quiz.'});
    row = {code, uid, rk, r};
    body.answers = r.answers;
  }
  // Approved-teacher tools: signed in, and Kevin approved the teacher (teachers/{uid}.status, same check as the rules).
  if (tool.approvedTeacher) {
    try { teacher = await getAuth().verifyIdToken(String(body.idToken || '')); }
    catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
    const t = await getFirestore().doc(`teachers/${teacher.uid}`).get().catch(() => null);
    if (teacher.email !== ADMIN_EMAIL && !(t && t.exists && t.data().status === 'approved')) return res.status(403).json({error: 'The teacher helper is for approved teachers.'});
  }
  const prep = tool.prepare(body, data);
  if (prep.error) return res.status(400).json({error: prep.error});
  const saveWritten = async result => {
    const w = {...result, by: result.by || 'ai', at: FieldValue.serverTimestamp()};
    const add = {review: {[row.rk]: {written: w}}}, db = getFirestore();
    await Promise.all([db.doc(`classes/${row.code}/students/${row.uid}`).set(add, {merge: true}), db.doc(`users/${row.uid}`).set(add, {merge: true})]);
    return {...result, by: w.by};
  };
  if (tool.teacherOnly && body.action === 'save') {
    const max = prep.items.map(x => x.q.points.length), scores = learn.teacherScores(body.scores, max);
    if (!scores) return res.status(400).json({error: 'Each score must be a whole number from 0 to that question\'s points.'});
    const old = row.r.written || {};
    try { return res.json(await saveWritten({scores, max, fb: old.fb || max.map(() => ''), why: old.why || max.map(() => ''), by: 'teacher'})); }
    catch (e) { logger.error('Could not save written scores', String(e)); return res.status(503).json({error: 'Could not save. Please try again.'}); }
  }
  if (tool.teacherOnly && prep.nothing) {
    try { return res.json(await saveWritten(tool.finish(null, prep))); }
    catch (e) { logger.error('Could not save written scores', String(e)); return res.status(503).json({error: 'Could not save. Please try again.'}); }
  }

  const key = ANTHROPIC_API_KEY.value();
  // Answers that depend only on public site data (prep.cacheKey) are kept in learnCache, so the same question is paid
  // for once. The key includes the puzzle data, so a changed puzzle gets a fresh answer.
  const cacheRef = prep.cacheKey ? getFirestore().doc('learnCache/' + name + '_' + crypto.createHash('sha256').update(prep.cacheKey).digest('hex').slice(0, 40)) : null;
  if (cacheRef) {
    const hit = await cacheRef.get().catch(() => null);
    if (hit && hit.exists && hit.data().out) return res.json(hit.data().out);
  }
  const {ipId, visitorId} = teacher ? {ipId: hash(key, 'tip:' + teacher.uid), visitorId: hash(key, 't:' + teacher.uid)} : who(req, body, key);
  let stop;
  try { stop = await takeTurn(visitorId, ipId, {prefix: name + '_', limits: tool.limits, field: name, msg: learn.MSG}); }
  catch (e) { logger.error('AI helper limit check failed', String(e)); return res.status(503).json({error: learn.MSG.error}); }
  if (stop) return res.status(429).json({error: stop});

  client = client || new Anthropic({apiKey: key, timeout: 20000, maxRetries: 1});
  try {
    const r = await client.messages.create(learn.request(tool, prep), {timeout: 45000});
    await addCost(help.costMicros(r.usage), name).catch(e => logger.warn('Could not save the AI helper cost', String(e)));
    const out = tool.finish(learn.parseOutput(r), prep);
    logger.info('AI helper answer', {tool: name, ok: !!out, stop: r.stop_reason, inTokens: r.usage.input_tokens, outTokens: r.usage.output_tokens});
    if (!out) return res.status(502).json({error: learn.MSG.error});
    if (cacheRef) await cacheRef.set({out, at: FieldValue.serverTimestamp()}).catch(e => logger.warn('Could not cache the AI answer', String(e)));
    if (!row) return res.json(out);
    try { return res.json(await saveWritten(out)); }
    catch (e) { logger.error('Could not save written scores', String(e)); return res.status(503).json({error: 'Graded, but could not save. Please try again.'}); }
  } catch (e) {
    logger.error('AI helper API error', {tool: name, status: e.status, type: e.error && e.error.error && e.error.error.type});
    return res.status(502).json({error: learn.MSG.error});
  }
});

// ---------------- AI Olympiad full access (functions/store.js) ----------------
// stripeWebhook: Stripe calls it after a Payment Link checkout. We check Stripe's signature, make one access code per
// paid order (aioOrders/{session id} stops repeats when Stripe retries), and email the code to the buyer and a note to Kevin.
// redeemAioCode: a signed-in student turns a code into 12 months of access (entitlements/{uid}).
// Setup (Stripe keys, product ids, webhook): functions/README.md, "AI Olympiad full access".
const {defineString} = require('firebase-functions/params');
const store = require('./store');
const STRIPE_SECRET_KEY = defineSecret('STRIPE_SECRET_KEY');
const STRIPE_WEBHOOK_SECRET = defineSecret('STRIPE_WEBHOOK_SECRET');
const AIO_STRIPE_PRODUCTS = defineString('AIO_STRIPE_PRODUCTS', {default: '', description: 'course=prod_...,bundle=prod_...'});
let stripeClient;
const stripe = () => stripeClient || (stripeClient = require('stripe')(STRIPE_SECRET_KEY.value()));

exports.stripeWebhook = onRequest({region: 'us-central1', secrets: [STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, GMAIL_APP_PASSWORD],
  maxInstances: 2, memory: '256MiB', timeoutSeconds: 60}, async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  let event;
  try { event = stripe().webhooks.constructEvent(req.rawBody, req.get('stripe-signature') || '', STRIPE_WEBHOOK_SECRET.value()); }
  catch (e) { logger.warn('Stripe signature check failed', {message: e.message}); return res.status(400).send('Bad signature'); }
  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') return res.json({ignored: event.type});
  const s = event.data.object;
  if (s.payment_status !== 'paid') return res.json({waiting: s.payment_status});
  const items = await stripe().checkout.sessions.listLineItems(s.id, {limit: 20});
  const kind = store.kindOf(items.data.map(li => li.price && li.price.product).filter(Boolean), store.parseProducts(AIO_STRIPE_PRODUCTS.value()));
  if (!kind) { logger.info('Checkout is not an AI Olympiad product', {session: s.id}); return res.json({ignored: 'product'}); }
  const email = (s.customer_details && s.customer_details.email) || s.customer_email || '';
  const name = (s.customer_details && s.customer_details.name) || '';
  const db = getFirestore(), orderRef = db.doc(`aioOrders/${s.id}`);
  const code = await db.runTransaction(async tx => {
    const o = await tx.get(orderRef);
    if (o.exists) return null;   // Stripe sent this one before
    let c, ref;
    for (let i = 0; i < 5; i++) { c = store.newCode(); ref = db.doc(`aioCodes/${c}`); if (!(await tx.get(ref)).exists) break; }
    tx.set(ref, {kind, order: s.id, email, name, createdAt: new Date(), usedBy: null});
    tx.set(orderRef, {code: c, kind, email, name, amount: s.amount_total, currency: s.currency, livemode: !!s.livemode, createdAt: new Date()});
    return c;
  });
  if (!code) return res.json({duplicate: true});
  const to = usable(email);
  if (to) await send(to, {...store.codeEmail({code, kind, name}), replyTo: ADMIN_EMAIL}).catch(e => logger.error('Could not email the access code', {order: s.id, message: e.message}));
  else logger.warn('Paid order has no usable email', {order: s.id});
  await send(ADMIN_EMAIL, store.saleAlert({code, kind, email, name, amount: s.amount_total, currency: s.currency})).catch(e => logger.warn('Could not send the sale alert', e));
  res.json({ok: true});
});

const REDEEM_TRIES_PER_DAY = 20;
exports.redeemAioCode = onRequest({region: 'us-central1', maxInstances: 3, concurrency: 20, memory: '256MiB', timeoutSeconds: 30}, async (req, res) => {
  if (!cors(req, res, {error: store.MSG.error}, 4000)) return;
  const body = req.body || {};
  let user;
  try { user = await getAuth().verifyIdToken(String(body.idToken || '')); }
  catch (e) { return res.status(401).json({error: store.MSG.signIn}); }
  const code = store.cleanCode(body.code);
  if (!code) return res.status(400).json({error: store.MSG.bad});
  const db = getFirestore(), triesRef = db.doc(`redeemTries/${user.uid}_${new Date().toISOString().slice(0, 10)}`);
  const tries = await db.runTransaction(async tx => {
    const n = ((await tx.get(triesRef)).data() || {}).count || 0;
    tx.set(triesRef, {count: n + 1}, {merge: true});
    return n + 1;
  });
  if (tries > REDEEM_TRIES_PER_DAY) return res.status(429).json({error: store.MSG.tooMany});
  const codeRef = db.doc(`aioCodes/${code}`), entRef = db.doc(`entitlements/${user.uid}`);
  try {
    const until = await db.runTransaction(async tx => {
      const [c, ent] = await Promise.all([tx.get(codeRef), tx.get(entRef)]);
      if (!c.exists) throw Object.assign(new Error('unknown'), {http: 404, msg: store.MSG.unknown});
      const d = c.data(), cur = ent.exists && ent.data().until ? ent.data().until.toDate() : null;
      if (d.usedBy && d.usedBy !== user.uid) throw Object.assign(new Error('used'), {http: 409, msg: store.MSG.used});
      if (d.usedBy === user.uid) return cur;   // pressed Redeem twice: nothing more to add
      const next = store.newUntil(cur);
      tx.update(codeRef, {usedBy: user.uid, usedEmail: user.email || '', usedAt: new Date()});
      tx.set(entRef, {aio: true, until: next, codes: FieldValue.arrayUnion(code), updatedAt: new Date()}, {merge: true});
      return next;
    });
    return res.json({ok: true, until: until ? until.toISOString() : null});
  } catch (e) {
    if (e.http) return res.status(e.http).json({error: e.msg});
    logger.error('Redeem failed', {message: e.message});
    return res.status(500).json({error: store.MSG.error});
  }
});
