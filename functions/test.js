// node functions/test.js : checks the email text without Firebase.
const assert = require('assert');
const {requestAlert, approvedNote, justApproved, TEACHER_PAGE} = require('./emails');

const a = requestAlert({name: 'Ms. <b>Lee</b>', school: 'Lincoln\r\nBcc: x@y.z', email: 'lee@school.org'});
assert(a.subject.includes('Ms. <b>Lee</b>') && !/[\r\n]/.test(a.subject), 'subject is one line');
assert(a.html.includes('Ms. &lt;b&gt;Lee&lt;/b&gt;') && !a.html.includes('<b>Lee</b>'), 'html escapes the name');
assert(a.text.includes(TEACHER_PAGE) && a.replyTo === 'lee@school.org');
assert(requestAlert({}).subject.startsWith('New teacher request: A teacher'));

const n = approvedNote({name: 'Pat'});
assert(n.text.startsWith('Hi Pat,') && n.html.includes(TEACHER_PAGE));
assert(approvedNote({}).text.startsWith('Hi,'));

assert(justApproved({status: 'pending'}, {status: 'approved'}));
assert(justApproved({status: 'rejected'}, {status: 'approved'}));
assert(!justApproved({status: 'approved'}, {status: 'approved'}), 'no second email');
assert(!justApproved({status: 'pending'}, {status: 'rejected'}));
assert(!justApproved({status: 'approved'}, null));
console.log('functions/test.js: all checks passed');
