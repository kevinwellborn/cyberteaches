// Student logins made by the teacher: new passwords and removals happen here, on the server, so the site never
// has to keep a student's password. The teacher sees a new password once, when it is made, to print or write down.
// Called by academy/cloud.js (Cloud.resetStudentPassword, Cloud.removeStudentLogin, Cloud.scrubStoredPasswords).
const STUDENT_DOMAIN = '@students.cyberteaches.com';   // same as STUDENT_DOMAIN in academy/cloud.js

// The login address the site makes for a student: username.CODE@students.cyberteaches.com (lower case).
const loginEmail = (code, username) => (String(username) + '.' + String(code) + STUDENT_DOMAIN).toLowerCase();
// Does this sign-in account belong to that class's teacher-made logins?
const belongsToClass = (email, code) => {
  const e = String(email || '').toLowerCase(), c = String(code || '').toLowerCase();
  return !!c && e.endsWith('.' + c + STUDENT_DOMAIN);
};
// A new password: 6 to 64 characters, no spaces at the ends (the dashboard makes word + 2 digits).
const okPassword = p => typeof p === 'string' && p === p.trim() && p.length >= 6 && p.length <= 64;
// Checks the request body. Returns {action, code, uid, password} or {error}.
function parse(body) {
  const b = body || {}, action = String(b.action || '');
  if (action === 'scrubAll') return {action};
  const code = String(b.code || ''), uid = String(b.uid || '');
  if (!['reset', 'remove', 'scrub'].includes(action)) return {error: 'bad action'};
  if (!/^[A-Z0-9]{6}$/.test(code)) return {error: 'bad class code'};
  if (action === 'scrub') return {action, code};
  if (!/^[A-Za-z0-9_-]{6,128}$/.test(uid)) return {error: 'bad student'};
  if (action === 'reset' && !okPassword(b.password)) return {error: 'bad password'};
  return {action, code, uid, password: action === 'reset' ? b.password : undefined};
}

module.exports = {STUDENT_DOMAIN, loginEmail, belongsToClass, okPassword, parse};
