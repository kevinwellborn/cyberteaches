// The two teacher access emails. Plain functions, so test.js can check them without Firebase.
const SITE = 'https://cyberteaches.com';
const TEACHER_PAGE = SITE + '/academy/teacher.html';

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
// Names come from the request form: keep them on one line so they can't add mail headers to the subject.
const oneLine = s => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').trim().slice(0, 80);

const wrap = body => `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1f2937;max-width:560px">${body}
<p style="color:#6b7280;font-size:13px;margin-top:28px">CyberTeaches &middot; <a href="${SITE}" style="color:#6b7280">cyberteaches.com</a></p></div>`;
const button = (href, text) => `<p><a href="${href}" style="display:inline-block;background:#16a34a;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">${text}</a></p>`;

// Does the teacher's email domain belong to the school website? Same rule as Cloud.siteMatchesEmail in academy/cloud.js.
function siteMatchesEmail(site, email) {
  let host = ''; try { host = new URL(site).hostname.toLowerCase().replace(/^www\./, ''); } catch (e) { return false; }
  const dom = String(email || '').toLowerCase().split('@')[1] || '';
  if (!host || !dom) return false;
  const reg = h => /\.(k12\.[a-z]{2}\.us|[a-z]{2,3}\.[a-z]{2})$/.test(h) ? h.split('.').slice(-4).join('.') : h.split('.').slice(-2).join('.');
  return host === dom || host.endsWith('.' + dom) || dom.endsWith('.' + host) || reg(host) === reg(dom);
}

// Parent or homeschool family (role saved by the form, or the note prefix used before the rules knew "role").
const isParent = t => !!t && (t.role === 'parent' || /^\[Parent \/ homeschool[\] ]/.test(String(t.notes || '')));

// ['6','7','8','10','Adult'] -> "6-8, 10, College / adult". Same as Cloud.gradesText in academy/cloud.js.
function gradesText(list) {
  const order = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const idx = (Array.isArray(list) ? list : []).map(g => order.indexOf(String(g))).filter(i => i >= 0).sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < idx.length; i++) {
    let j = i; while (j + 1 < idx.length && idx[j + 1] === idx[j] + 1) j++;
    out.push(j - i >= 2 ? order[idx[i]] + '-' + order[idx[j]] : j > i ? order[idx[i]] + ', ' + order[idx[j]] : order[idx[i]]);
    i = j;
  }
  if (Array.isArray(list) && list.includes('Adult')) out.push('College / adult');
  return out.join(', ');
}

// One line per check, for the alert email.
function checks(t, site) {
  const out = [];
  if (!t.website) out.push(isParent(t) ? ['No website given (optional for parents and homeschools)', true] : ['No school website given', false]);
  else {
    out.push(site && site.reachable ? [`Website found${site.title ? ': "' + oneLine(site.title) + '"' : ''}`, true]
      : [`Website not found (${(site && site.reason) || 'not checked'})`, false]);
    out.push(siteMatchesEmail(t.website, t.email) ? ['Email address matches the school website', true]
      : ['Email address does not match the school website (could be a personal email)', false]);
  }
  return out;
}

// When they sent the form (requestedAt, a Firestore Timestamp), in Pacific time: "Dec 9, 2026, 10:15 AM PST".
function askedText(ts) {
  const d = ts && typeof ts.toDate === 'function' ? ts.toDate() : ts instanceof Date ? ts : null;
  if (!d || isNaN(d)) return '';
  return d.toLocaleString('en-US', {timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'});
}

// (1) To Kevin when a teacher asks for access. site = the result of checkSite (site-check.js).
function requestAlert(t, site) {
  const parent = isParent(t), who = parent ? 'Parent / homeschool' : 'Teacher';
  const name = oneLine(t.name) || (parent ? 'A parent' : 'A teacher'), school = oneLine(t.school), email = oneLine(t.email), website = oneLine(t.website);
  const list = checks(t, site), schoolLabel = parent ? 'Homeschool / family' : 'School';
  // The optional "Anything else?" box: keep the teacher's line breaks, cap the length.
  const notes = String(t.notes == null ? '' : t.notes).replace(/\r\n?/g, '\n').trim().slice(0, 1000);
  // From the form: subject (teachers), grades (taught, or the children's for parents), state.
  const subject = oneLine(t.subject), grades = gradesText(t.grades), state = oneLine(t.state);
  const gradesLabel = parent ? "Children's grades" : 'Grades';
  const rows = [['Role', who], ['Name', name], [schoolLabel, school]];
  if (!parent || subject) rows.push(['Subject', subject]);
  rows.push([gradesLabel, grades], ['State', state]);
  const asked = askedText(t.requestedAt);
  if (asked) rows.push(['Asked', asked]);
  return {
    subject: `New ${parent ? 'parent / homeschool' : 'teacher'} request: ${name}${school ? ' (' + school + ')' : ''}`,
    text: `${name} asked for ${parent ? 'dashboard' : 'teacher'} access on CyberTeaches.\n\n${rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')}\nWebsite: ${website || '-'}\nEmail: ${email || '-'}\n\n` +
      `Their note:\n${notes || '(No note. They left "Anything else?" blank.)'}\n\n` +
      `Checks:\n${list.map(([l, ok]) => (ok ? '  [ok] ' : '  [!]  ') + l).join('\n')}\n\n` +
      `Approve or reject it on the Admin panel: ${TEACHER_PAGE}\n(Sign in with your admin account. Every teacher's answers are also in the Teacher contact list there.)`,
    html: wrap(`<p><b>${esc(name)}</b> asked for ${parent ? 'dashboard' : 'teacher'} access on CyberTeaches.</p>
<table style="border-collapse:collapse;margin:8px 0 16px">${rows.map(([k, v], i) => `<tr><td style="padding:2px 12px 2px 0;color:#6b7280">${esc(k)}</td><td>${i === 0 ? `<b>${esc(v)}</b>` : esc(v || '-')}</td></tr>`).join('\n')}
<tr><td style="padding:2px 12px 2px 0;color:#6b7280">Website</td><td>${website ? `<a href="${esc(website)}">${esc(website)}</a>` : '-'}</td></tr>
<tr><td style="padding:2px 12px 2px 0;color:#6b7280">Email</td><td>${esc(email || '-')}</td></tr></table>
<p style="margin:0 0 4px"><b>Their note</b></p>${notes ? `<p style="margin:0 0 16px;padding:10px 12px;border-left:4px solid #f59e0b;background:#fffbeb;white-space:pre-line">${esc(notes)}</p>` : `<p style="margin:0 0 16px;padding:10px 12px;border-left:4px solid #d1d5db;background:#f9fafb;color:#6b7280">No note. They left &ldquo;Anything else?&rdquo; blank.</p>`}
<p style="margin:0 0 4px"><b>Checks</b></p><ul style="margin:0 0 16px;padding-left:20px">${list.map(([l, ok]) => `<li style="color:${ok ? '#166534' : '#9a3412'}">${ok ? '&#10003;' : '&#9888;'} ${esc(l)}</li>`).join('')}</ul>
${button(TEACHER_PAGE, 'Open the Admin panel')}<p style="font-size:14px;color:#6b7280">Sign in with your admin account to approve or reject it. Every teacher's answers are also in the Teacher contact list there.</p>`),
    replyTo: email || undefined
  };
}

// (1b) To the teacher right after they ask: we got it, and we approve it once we verify it.
function receivedNote(t) {
  const name = oneLine(t.name), school = oneLine(t.school);
  const hi = name ? `Hi ${name},` : 'Hi,';
  return {
    subject: 'We got your CyberTeaches teacher access request',
    text: `${hi}\n\nThanks for asking for teacher access on CyberTeaches${school ? ' for ' + school : ''}. We got your request.\n\n` +
      `We check each request to make sure it comes from a teacher or a homeschool family, and we approve it once we verify your application, usually within a day. ` +
      `You will get another email when you are approved.\n\nMeanwhile, the teacher resources (slides, classwork and lesson plans) are open to everyone: ${SITE}/academy/resources/\n\nKevin Wellborn\nCyberTeaches`,
    html: wrap(`<p>${esc(hi)}</p><p>Thanks for asking for teacher access on CyberTeaches${school ? ' for <b>' + esc(school) + '</b>' : ''}. We got your request.</p>
<p>We check each request to make sure it comes from a teacher or a homeschool family, and we approve it once we verify your application, usually within a day. You will get another email when you are approved.</p>
<p>Meanwhile, the <a href="${SITE}/academy/resources/">teacher resources</a> (slides, classwork and lesson plans) are open to everyone.</p>
<p>Kevin Wellborn<br>CyberTeaches</p>`)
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
      (isParent(t) ? `You can now create a class for your family, make a username and password for each child (no email needed), follow their progress, and open the teacher resources. How-to: ${SITE}/homeschool/#start` : `You can now create classes, share class codes with your students, track their progress, and open the teacher resources.`) + `\n\nKevin Wellborn\nCyberTeaches`,
    html: wrap(`<p>${esc(hi)}</p><p>Good news: your request for teacher access on CyberTeaches is <b>approved</b>.</p>
${button(TEACHER_PAGE, 'Sign in to CyberTeaches')}
<p style="font-size:14px;color:#6b7280">Use the same account you used for the request.</p>
<p>${isParent(t) ? `You can now create a class for your family, make a username and password for each child (no email needed), follow their progress, and open the teacher resources. See <a href="${SITE}/homeschool/#start">how to get started</a>.` : 'You can now create classes, share class codes with your students, track their progress, and open the teacher resources.'}</p>
<p>Kevin Wellborn<br>CyberTeaches</p>`)
  };
}

// (3) To Kevin when someone sends the CTE pilot form (/cte/#pilot) or the contact form (/about/#contact).
// Both write pilotRequests; the contact form saves role "Contact: <topic>" and district "Not given" when blank.
// Every field the form sent goes in the email. No "we got it" email goes back: these forms need no sign-in, so the
// address is unchecked and anyone could make Kevin's Gmail write to strangers.
const isContact = p => /^Contact:/.test(String((p && p.role) || ''));
function pilotAlert(p) {
  p = p || {};
  const contact = isContact(p);
  const name = oneLine(p.name) || 'Someone', email = oneLine(p.email);
  const topic = contact ? oneLine(String(p.role).replace(/^Contact:\s*/, '')) : '';
  const district = oneLine(p.district), state = oneLine(p.state);
  const org = contact && district === 'Not given' ? '' : district;
  const message = String(p.message == null ? '' : p.message).replace(/\r\n?/g, '\n').trim().slice(0, 1000);
  let sent = oneLine(p.at); const d = new Date(sent);
  if (sent && !isNaN(d)) sent = d.toLocaleString('en-US', {timeZone: 'America/Los_Angeles', dateStyle: 'medium', timeStyle: 'short'}) + ' Pacific';
  const rows = contact
    ? [['Topic', topic], ['Name', name], ['Email', email], ['School / organization', org], ['Sent', sent]]
    : [['Name', name], ['Email', email], ['Role', oneLine(p.role)], ['District', district], ['State', state], ['School', oneLine(p.school)],
       ['Pathways', oneLine(p.pathways)], ['Students', oneLine(p.students)], ['Sent', sent]];
  const where = contact ? (org ? ' (' + org + ')' : '') : [district, state].filter(Boolean).join(', ');
  const subject = contact ? `New contact message: ${topic || 'Something else'} - ${name}${where}` : `New CTE pilot request: ${name}${where ? ' (' + where + ')' : ''}`;
  const what = contact ? 'sent a message with the contact form on cyberteaches.com/about' : 'asked for a CTE pilot with the form on cyberteaches.com/cte';
  const noMsg = contact ? '(No message.)' : '(No message. They left "Anything else?" blank.)';
  return {
    subject: subject.slice(0, 160),
    text: `${name} ${what}.\n\n${rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')}\n\nMessage:\n${message || noMsg}\n\n` +
      `Reply to this email to answer ${name}${email ? ' at ' + email : ''}.\nIt is also on the Admin panel (CTE pilot requests and contact messages): ${TEACHER_PAGE}`,
    html: wrap(`<p><b>${esc(name)}</b> ${what}.</p>
<table style="border-collapse:collapse;margin:8px 0 16px">${rows.map(([k, v]) => `<tr><td style="padding:2px 12px 2px 0;color:#6b7280;vertical-align:top">${esc(k)}</td><td>${k === 'Email' && v ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v || '-')}</td></tr>`).join('\n')}</table>
<p style="margin:0 0 4px"><b>Message</b></p>${message ? `<p style="margin:0 0 16px;padding:10px 12px;border-left:4px solid #f59e0b;background:#fffbeb;white-space:pre-line">${esc(message)}</p>` : `<p style="margin:0 0 16px;padding:10px 12px;border-left:4px solid #d1d5db;background:#f9fafb;color:#6b7280">${esc(noMsg)}</p>`}
<p>Reply to this email to answer ${esc(name)}.</p>${button(TEACHER_PAGE, 'Open the Admin panel')}<p style="font-size:14px;color:#6b7280">It is listed under &ldquo;CTE pilot requests and contact messages&rdquo;. Sign in with your admin account.</p>`),
    replyTo: email || undefined
  };
}

// Send the approval note only when the status changes to approved (not on other edits, not twice).
const justApproved = (before, after) => !!after && after.status === 'approved' && (!before || before.status !== 'approved');

module.exports = {pilotAlert, isContact, isParent, siteMatchesEmail, gradesText, requestAlert, receivedNote, approvedNote, justApproved, esc, oneLine, TEACHER_PAGE};
