// The two teacher access emails. Plain functions, so test.js can check them without Firebase.
const SITE = 'https://cyberteaches.com';
const TEACHER_PAGE = SITE + '/academy/teacher.html';

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
// Names come from the request form: keep them on one line so they can't add mail headers to the subject.
const oneLine = s => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').trim().slice(0, 80);

const wrap = body => `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1f2937;max-width:560px">${body}
<p style="color:#6b7280;font-size:13px;margin-top:28px">CyberTeaches &middot; <a href="${SITE}" style="color:#6b7280">cyberteaches.com</a></p></div>`;
const button = (href, text) => `<p><a href="${href}" style="display:inline-block;background:#16a34a;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">${text}</a></p>`;

// (1) To Kevin when a teacher asks for access.
function requestAlert(t) {
  const name = oneLine(t.name) || 'A teacher', school = oneLine(t.school), email = oneLine(t.email);
  return {
    subject: `New teacher request: ${name}${school ? ' (' + school + ')' : ''}`,
    text: `${name} asked for teacher access on CyberTeaches.\n\nName: ${name}\nSchool: ${school || '-'}\nEmail: ${email || '-'}\n\n` +
      `Approve or reject it on the Admin panel: ${TEACHER_PAGE}\n(Sign in with your admin account.)`,
    html: wrap(`<p><b>${esc(name)}</b> asked for teacher access on CyberTeaches.</p>
<table style="border-collapse:collapse;margin:8px 0 16px"><tr><td style="padding:2px 12px 2px 0;color:#6b7280">Name</td><td>${esc(name)}</td></tr>
<tr><td style="padding:2px 12px 2px 0;color:#6b7280">School</td><td>${esc(school || '-')}</td></tr>
<tr><td style="padding:2px 12px 2px 0;color:#6b7280">Email</td><td>${esc(email || '-')}</td></tr></table>
${button(TEACHER_PAGE, 'Open the Admin panel')}<p style="font-size:14px;color:#6b7280">Sign in with your admin account to approve or reject it.</p>`),
    replyTo: email || undefined
  };
}

// (2) To the teacher when Kevin approves the request.
function approvedNote(t) {
  const name = oneLine(t.name);
  const hi = name ? `Hi ${name},` : 'Hi,';
  return {
    subject: 'You are approved for CyberTeaches teacher access',
    text: `${hi}\n\nGood news: your request for teacher access on CyberTeaches is approved.\n\n` +
      `Sign in here with the same account you used for the request: ${TEACHER_PAGE}\n\n` +
      `You can now create classes, share class codes with your students, track their progress, and open the teacher resources.\n\nKevin Wellborn\nCyberTeaches`,
    html: wrap(`<p>${esc(hi)}</p><p>Good news: your request for teacher access on CyberTeaches is <b>approved</b>.</p>
${button(TEACHER_PAGE, 'Sign in to CyberTeaches')}
<p style="font-size:14px;color:#6b7280">Use the same account you used for the request.</p>
<p>You can now create classes, share class codes with your students, track their progress, and open the teacher resources.</p>
<p>Kevin Wellborn<br>CyberTeaches</p>`)
  };
}

// Send the approval note only when the status changes to approved (not on other edits, not twice).
const justApproved = (before, after) => !!after && after.status === 'approved' && (!before || before.status !== 'approved');

module.exports = {requestAlert, approvedNote, justApproved, esc, oneLine, TEACHER_PAGE};
