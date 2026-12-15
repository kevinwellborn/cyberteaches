// Final exams graded on the server, so the answer key is never on the student page (AP Cybersecurity Classroom Edition
// Semester 1 Final, review key ucyf1). The key is functions/final-keys/<key>.enc.json, written by tools/apcyber/final-build.js
// and encrypted with the answer-key secret, which index.js reads from Firestore config/answerKey.secret (the same secret
// approved teachers use for every other answer key). No AI is used for Part A.
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const EXAMS = {cyf1: 'cyf1.enc.json'};   // exam key -> encrypted key file; review field is 'u' + exam key
const isExam = k => Object.prototype.hasOwnProperty.call(EXAMS, k);

// Same format as tools/answer-key/crypt.js: AES-256-GCM, key = PBKDF2-SHA256(secret, salt, 100000).
function decrypt(enc, secret) {
  const salt = Buffer.from(enc.salt, 'base64'), iv = Buffer.from(enc.iv, 'base64'), buf = Buffer.from(enc.data, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', crypto.pbkdf2Sync(secret, salt, 100000, 32, 'sha256'), iv);
  d.setAuthTag(buf.slice(-16));
  return Buffer.concat([d.update(buf.slice(0, -16)), d.final()]).toString('utf8');
}
const cache = {};
function loadKey(exam, secret) {
  if (!isExam(exam) || !secret) return null;
  const c = cache[exam];
  if (c && c.secret === secret) return c.key;
  const file = JSON.parse(fs.readFileSync(path.join(__dirname, 'final-keys', EXAMS[exam]), 'utf8'));
  const key = JSON.parse(decrypt(file.key, secret));
  delete key.src;   // the plain source (for editing) is not needed here
  cache[exam] = {secret, key};
  return key;
}
// answers.mc = 'm1:2,m2:0,m3:-,...' (the choice index in the public file's order, '-' = no answer).
// Returns {score (0-100), right, total, missed: [ids]}.
function grade(key, mcText) {
  const picks = {};
  String(mcText || '').split(',').slice(0, 500).forEach(p => { const m = /^([a-z0-9]{1,8}):(\d|-)$/.exec(p.trim()); if (m) picks[m[1]] = m[2] });
  const ids = Object.keys(key.mc), missed = ids.filter(id => picks[id] !== String(key.mc[id]));
  const right = ids.length - missed.length;
  return {score: Math.round(right / ids.length * 100), right, total: ids.length, missed};
}
// The written questions' scoring points and samples for the learnHelp "written" tool (reviews.json has only placeholders).
function writtenRubric(review, data, key) {
  const rev = data && data[review];
  if (!rev || !key || !Array.isArray(key.written)) return data;
  return {...data, [review]: {...rev, questions: rev.questions.map((q, i) => ({...q, ...(key.written[i] || {})}))}};
}
module.exports = {EXAMS, isExam, decrypt, loadKey, grade, writtenRubric};
