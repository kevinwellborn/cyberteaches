// CyberTeaches Cloud Functions: teacher access emails.
//  - teacherRequestAlert: a teacher asks for access (teachers/{uid} is created) -> email Kevin, and a "we got it" email to the teacher.
//  - teacherApprovedEmail: Kevin approves on the Admin panel (status becomes 'approved') -> email the teacher.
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
