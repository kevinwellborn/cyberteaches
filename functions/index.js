// CyberTeaches Cloud Functions: teacher access emails and the help chat.
//  - teacherRequestAlert: a teacher asks for access (teachers/{uid} is created) -> email Kevin, and a "we got it" email to the teacher.
//  - teacherApprovedEmail: Kevin approves on the Admin panel (status becomes 'approved') -> email the teacher.
//  - pilotRequestAlert: the CTE pilot form (/cte/) or the contact form (/about/) adds pilotRequests/{id} -> email Kevin.
//  - helpChat: the "Ask CyberTeaches" chat bubble on every page (assets/help/chat.js). Setup and limits: functions/README.md.
//  - familyAccessEmails: a parent registers a family, or Kevin approves one (families/{uid}.access) -> email Kevin / the parent.
//  - familyKid: an approved parent makes, resets or removes a child login (functions/family-kids.js).
//  - learnHelp: AI learning helpers (functions/learn.js), e.g. feedback on AP practice exam free-response answers.
// Mail goes out through Kevin's Gmail with an app password kept in Secret Manager (GMAIL_APP_PASSWORD),
// never in this repo. Setup steps: functions/README.md.
const {onDocumentCreated, onDocumentUpdated, onDocumentWritten} = require('firebase-functions/v2/firestore');
const {defineSecret} = require('firebase-functions/params');
const logger = require('firebase-functions/logger');
const nodemailer = require('nodemailer');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
const {getAuth} = require('firebase-admin/auth');
const {requestAlert, receivedNote, approvedNote, justApproved, pilotAlert, familyAlert, familyApprovedNote, familyVerifyNote, familyJustRequested, familyJustApproved} = require('./emails');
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
  let data = await toolData(typeof tool.data === 'function' ? tool.data(body.course) : tool.data);
  if (!data) return res.status(503).json({error: learn.MSG.error});
  // Final exams: the written questions' scoring points are only in the encrypted key (functions/final-keys/), not on the site.
  if (name === 'written' && finals.isExam(String(body.review || '').slice(1))) {
    try { data = finals.writtenRubric(String(body.review), data, finals.loadKey(String(body.review).slice(1), await answerSecret())); }
    catch (e) { logger.error('Could not open the final exam key', String(e)); return res.status(503).json({error: learn.MSG.error}); }
  }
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
    if (cls.data().aiOff && body.action !== 'save') return res.status(403).json({error: 'AI helpers are turned off for this class. Turn them on in the class settings to use AI grading.'});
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

// ---------- Final exams graded on the server (functions/final-grade.js) ----------
// The exam page has no answers. When a student turns in (Cloud.saveReview writes review.u<exam>.answers), the page calls
// gradeFinal {idToken, exam}; this reads the student's saved answers, grades Part A with the encrypted key and writes
// score, missed, best and graded (= the try it graded) on users/{uid} and the class roster row. A try is graded once and
// re-asking returns the same result, so the function can't be used to test answers. The class's teacher (or the admin)
// can send {idToken, exam, code} to grade every turned-in try in the class that is not graded yet (if the student's
// page could not reach this function). The key's secret is Firestore config/answerKey.secret, like every answer key.
const finals = require('./final-grade');
let secretCache = null;
async function answerSecret() {
  if (secretCache && Date.now() - secretCache.at < 10 * 60 * 1000) return secretCache.v;
  const d = await getFirestore().doc('config/answerKey').get();
  const v = d.exists ? String(d.data().secret || '') : '';
  if (!v) throw new Error('no answer key secret in config/answerKey');
  secretCache = {v, at: Date.now()};
  return v;
}
exports.gradeFinal = onRequest({region: 'us-central1', maxInstances: 3, concurrency: 20, memory: '256MiB', timeoutSeconds: 60}, async (req, res) => {
  const fail = {error: 'Your exam could not be scored right now. It is saved: your teacher can score it.'};
  if (!cors(req, res, fail, 4000)) return;
  const body = req.body || {}, exam = String(body.exam || ''), rk = 'u' + exam, code = body.code == null ? '' : String(body.code);
  if (!finals.isExam(exam) || (code && !/^[A-Z0-9]{6}$/.test(code))) return res.status(400).json(fail);
  let caller;
  try { caller = await getAuth().verifyIdToken(String(body.idToken || '')); }
  catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
  const db = getFirestore();
  let key;
  try { key = finals.loadKey(exam, await answerSecret()); }
  catch (e) { logger.error('Could not open the final exam key', String(e)); return res.status(503).json(fail); }
  const result = e => ({score: e.score, missed: e.missed || [], graded: e.graded, tries: e.tries});
  // Grades one turned-in try and saves it on both records. Returns the saved fields.
  const gradeRow = async (uid, cc, e) => {
    const g = finals.grade(key, e.answers.mc);
    const add = {score: g.score, missed: g.missed, best: g.score, graded: e.tries || 1, gradedAt: FieldValue.serverTimestamp()};
    const write = {review: {[rk]: add}};
    await Promise.all([db.doc(`users/${uid}`).set(write, {merge: true}), ...(cc ? [db.doc(`classes/${cc}/students/${uid}`).set(write, {merge: true})] : [])]);
    return {...add, tries: e.tries || 1};
  };
  // Not scored yet, in the format of the server-graded page (answers.kv = 2: choice numbers in the public file's order).
  const pending = e => !!(e && e.answers && typeof e.answers.mc === 'string' && e.answers.kv === 2 && e.score == null);
  try {
    if (!code) {   // the student's own try
      const u = await db.doc(`users/${caller.uid}`).get(), e = u.exists && (u.data().review || {})[rk];
      if (!e || !e.answers || typeof e.answers.mc !== 'string') return res.status(404).json({error: 'No turned-in exam was found.'});
      if (!pending(e)) return res.json(result(e));
      // At most 3 graded tries a day per student (a retake is one), so the function can't be used to test answers.
      const lim = db.doc(`finalLimits/${exam}_${caller.uid}`), today = new Date().toISOString().slice(0, 10);
      const over = await db.runTransaction(async tx => { const d = (await tx.get(lim)).data() || {}, n = d.day === today ? d.n || 0 : 0;
        if (n >= 3) return true; tx.set(lim, {day: today, n: n + 1}); return false; });
      if (over) return res.status(429).json({error: 'Your exam is saved. Your teacher will score it.'});
      return res.json(result(await gradeRow(caller.uid, u.data().classCode || '', e)));
    }
    const cls = await db.doc(`classes/${code}`).get();
    if (!cls.exists || (cls.data().teacherUid !== caller.uid && caller.email !== ADMIN_EMAIL)) return res.status(403).json({error: 'Only this class\'s teacher can score it.'});
    const rows = await db.collection(`classes/${code}/students`).get();
    let graded = 0;
    for (const r of rows.docs) { const e = (r.data().review || {})[rk]; if (pending(e)) { await gradeRow(r.id, code, e); graded++; } }
    return res.json({graded});
  } catch (e) {
    logger.error('gradeFinal failed', {exam, err: String(e)});
    return res.status(503).json(fail);
  }
});

// ---------- Student logins (functions/student-logins.js) ----------
// The class's teacher (or the admin) sets a new password or removes a student login. Passwords are never stored:
// the teacher sees a new one once on the dashboard. "scrub" removes passwords that older versions of the site saved
// in classes/{code}/logins; "scrubAll" (admin only) does that for every class.
const logins = require('./student-logins');
exports.studentLogin = onRequest({region: 'us-central1', maxInstances: 2, concurrency: 20, memory: '256MiB', timeoutSeconds: 120}, async (req, res) => {
  const fail = {error: 'That did not work. Please try again.'};
  if (!cors(req, res, fail, 4000)) return;
  const p = logins.parse(req.body);
  if (p.error) return res.status(400).json(fail);
  let caller;
  try { caller = await getAuth().verifyIdToken(String((req.body || {}).idToken || '')); }
  catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
  const isAdmin = caller.email === ADMIN_EMAIL, db = getFirestore();
  const scrub = async snap => {
    const old = snap.docs.filter(d => d.get('password') !== undefined);
    for (let i = 0; i < old.length; i += 400) {
      const batch = db.batch();
      old.slice(i, i + 400).forEach(d => batch.update(d.ref, {password: FieldValue.delete()}));
      await batch.commit();
    }
    return old.length;
  };
  try {
    if (p.action === 'scrubAll') {
      if (!isAdmin) return res.status(403).json(fail);
      return res.json({ok: true, removed: await scrub(await db.collectionGroup('logins').get())});
    }
    const cls = await db.doc(`classes/${p.code}`).get();
    if (!cls.exists || (cls.data().teacherUid !== caller.uid && !isAdmin)) return res.status(403).json({error: 'Only this class\'s teacher can change its logins.'});
    if (p.action === 'scrub') return res.json({ok: true, removed: await scrub(await db.collection(`classes/${p.code}/logins`).get())});
    const login = await db.doc(`classes/${p.code}/logins/${p.uid}`).get();
    if (!login.exists) return res.status(404).json({error: 'That student login was not found.'});
    let user = null;
    try { user = await getAuth().getUser(p.uid); } catch (e) { if (e.code !== 'auth/user-not-found') throw e; }
    // Only accounts that are this class's teacher-made logins, never a Google or teacher account.
    if (user && !logins.belongsToClass(user.email, p.code)) return res.status(403).json(fail);
    if (p.action === 'reset') {
      if (!user) return res.status(404).json({error: 'That student login was not found.'});
      await getAuth().updateUser(p.uid, {password: p.password});
      await login.ref.update({password: FieldValue.delete(), passwordSetAt: FieldValue.serverTimestamp()});
      return res.json({ok: true});
    }
    // remove: the account, its saved progress, its class rows, then the login row.
    await db.doc(`users/${p.uid}`).delete();
    if (user) await getAuth().deleteUser(p.uid);
    await Promise.all(['students', 'board', 'pyBoard'].map(s => db.doc(`classes/${p.code}/${s}/${p.uid}`).delete()));
    await login.ref.delete();
    return res.json({ok: true});
  } catch (e) {
    logger.error('studentLogin failed', {action: p.action, err: String(e)});
    return res.status(503).json(fail);
  }
});

// ---------- Family Edition yearly plan (Stripe): functions/family.js ----------
const STRIPE_SECRET_KEY = defineSecret('STRIPE_SECRET_KEY');
const STRIPE_WEBHOOK_SECRET = defineSecret('STRIPE_WEBHOOK_SECRET');
const family = require('./family').makeFamily({getAuth, getFirestore, FieldValue, logger, cors, ORIGINS,
  secret: () => STRIPE_SECRET_KEY.value(), webhookSecret: () => STRIPE_WEBHOOK_SECRET.value()});
const famOpts = {region: 'us-central1', maxInstances: 2, concurrency: 20, memory: '256MiB', timeoutSeconds: 60};
exports.familyCheckout = onRequest({...famOpts, secrets: [STRIPE_SECRET_KEY]}, family.checkout);
exports.familyPortal = onRequest({...famOpts, secrets: [STRIPE_SECRET_KEY]}, family.portal);
exports.stripeWebhook = onRequest({...famOpts, secrets: [STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET]}, family.webhook);

// ---------- Family Dashboard: family registration emails and child logins ----------
// Parent registers (access.status becomes 'pending') -> email Kevin. Kevin approves on the Admin panel -> email the parent.
exports.familyAccessEmails = onDocumentWritten({...opts, document: 'families/{uid}'}, async event => {
  const before = event.data.before.exists ? event.data.before.data() : null, after = event.data.after.exists ? event.data.after.data() : null;
  if (!after) return;
  if (familyJustRequested(before, after)) {
    let email = after.email || '';
    try { email = (await getAuth().getUser(event.params.uid)).email || email; } catch (e) { logger.warn('family request: no auth user', {uid: event.params.uid}); }
    await send(ADMIN_EMAIL, familyAlert(after.access, email));
  } else if (familyJustApproved(before, after)) {
    let to = '';
    try { to = usable((await getAuth().getUser(event.params.uid)).email); } catch (e) { logger.warn('approved family: no auth user', {uid: event.params.uid}); }
    if (to) await send(to, familyApprovedNote(after.access));
  }
});
const familyKids = require('./family-kids').makeFamilyKids({getAuth, getFirestore, FieldValue, logger, cors, send, verifyNote: familyVerifyNote});
exports.familyKid = onRequest({region: 'us-central1', secrets: [GMAIL_APP_PASSWORD], maxInstances: 2, concurrency: 20, memory: '256MiB', timeoutSeconds: 60}, familyKids.handle);
