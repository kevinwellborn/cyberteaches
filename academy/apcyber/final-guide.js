// AP Cybersecurity Classroom Edition: Semester 1 Final STUDY GUIDE (Units 1-3), course page route #G1, before the final exam.
// A practice set in the same style as the final (scenario sets + single questions + written answers), but with NEW questions:
// none of these appear on the final exam (academy/apcyber/final.js). Answers are shown after "Check my answers", so they
// are on this page on purpose (it is practice). Score (out of 100) is saved as review.gcyf1 (Cloud.saveGuide) for the teacher.
// mc: {id, u, l, set?, q (HTML), a: [4 choices, HTML], c (right index), why}. written: {q, frame, points, sample}.
// Word copy for Google Classroom + teacher key: node tools/apcyber/final-guide-docx.js
// After editing written: node tools/ai/build-frq.js (AI feedback, exam "cyfguide-1").
(function () {
  const CY = window.CY = window.CY || {};
  CY.FGUIDE = {
    id: 'G1', key: 'cyf1', title: 'Semester 1 Final Study Guide', units: [1, 2, 3],
    sets: {
      SMS: `<p>Dev gets this text message on his phone.</p><div class="xmail"><div><b>From:</b> +1 (555) 0142</div><hr>
<p>PKG-ALERT: Your package is on hold because of an unpaid $1.99 shipping fee. Pay within 12 hours or it will be returned: <u>https://parcel-redeliver.help/track</u></p></div>`,
      CALL: `<p>A school office manager joins a video call. The person on screen looks and sounds like the principal, but the video is a little blurry.</p>
<div class="xmail"><div><b>"Principal":</b> I'm stuck in a meeting with the district. I need you to buy six $100 gift cards for a staff award right now and send me photos of the codes. Please don't tell anyone, it's a surprise.</div></div>`,
      VISIT: `<p>Notes from the front desk and the cameras at Oakridge Middle School on one day.</p>
<div class="tablewrap"><table class="xtab"><tr><th>Time</th><th>Source</th><th>Note</th></tr>
<tr><td>08:05</td><td>Visitor log</td><td>"A. Grant, copier repair" signs in. No work order on file.</td></tr>
<tr><td>08:07</td><td>Camera 2</td><td>The visitor follows a teacher through the staff-only door without a badge.</td></tr>
<tr><td>08:31</td><td>Camera 4</td><td>The visitor stands at the network closet door for 3 minutes. The door is propped open with a box.</td></tr>
<tr><td>08:40</td><td>Visitor log</td><td>No sign-out.</td></tr></table></div>`,
      MAILFW: `<p>Brookside School's mail server is <code>192.0.2.25</code>. Its firewall checks rules from top to bottom, and the first rule that matches is used.</p>
<div class="tablewrap"><table class="xtab"><tr><th>Rule</th><th>Action</th><th>Source</th><th>Destination</th><th>Port</th></tr>
<tr><td>1</td><td>Allow</td><td>Any</td><td>192.0.2.25</td><td>TCP 25 (sending mail between servers)</td></tr>
<tr><td>2</td><td>Allow</td><td>Any</td><td>192.0.2.25</td><td>TCP 993 (reading mail, encrypted)</td></tr>
<tr><td>3</td><td>Deny</td><td>Any</td><td>192.0.2.25</td><td>TCP 143 (reading mail, NOT encrypted)</td></tr>
<tr><td>4</td><td>Allow</td><td>10.5.0.0/16 (staff)</td><td>192.0.2.25</td><td>TCP 22 (SSH)</td></tr>
<tr><td>5</td><td>Deny</td><td>Any</td><td>Any</td><td>Any</td></tr></table></div>`,
      IDS: `<p>The school district's intrusion detection system (IDS) shows these alerts for the student portal web server.</p>
<pre class="xlog">10:02:11 ALERT  85,000 requests/min to portal:443 from 6,200 different IP addresses
10:02:40 ALERT  portal response time 30 s (normal: under 1 s)
10:03:05 INFO   normal traffic from school laptops: 300 requests/min
10:04:30 ALERT  students report "the page won't load"</pre>`
    },
    mc: [
      // ---------- Unit 1 ----------
      {id: 'g1', u: 1, l: '1.1', set: 'SMS', q: 'What kind of attack is this message?', a: ['Smishing (phishing by text message)', 'Tailgating', 'A denial of service attack', 'Dumpster diving'], c: 0,
        why: 'Phishing sent by SMS text is called smishing.'},
      {id: 'g2', u: 1, l: '1.2', set: 'SMS', q: 'Which detail is the strongest sign that the link is fake?', a: ['The domain parcel-redeliver.help is not a real shipping company\'s site', 'The link starts with https://', 'The fee is only $1.99', 'The message uses the word "package"'], c: 0,
        why: 'Check the real domain. HTTPS only means the connection is encrypted; fake sites can have it too.'},
      {id: 'g3', u: 1, l: '1.1', set: 'SMS', q: 'Which pressure lever does "Pay within 12 hours" pull?', a: ['Urgency', 'Authority', 'Friendship', 'Curiosity about a prize'], c: 0,
        why: 'A short deadline rushes people so they don\'t stop and think.'},
      {id: 'g4', u: 1, l: '1.4', set: 'CALL', q: 'Why could this call be fake even though the person looks and sounds like the principal?', a: ['AI can make deepfake video and clone a voice from recordings', 'Video calls are always encrypted', 'Principals never use video calls', 'Gift cards cannot be bought online'], c: 0,
        why: 'Deepfakes and voice clones can copy a real person. Looks and voice are not proof.'},
      {id: 'g5', u: 1, l: '1.4', set: 'CALL', q: 'What is the BEST next step for the office manager?', a: ['End the call and check with the principal using a phone number or office she already knows', 'Buy the gift cards quickly so the principal is not upset', 'Ask the caller to turn the camera on brighter', 'Send only half of the codes'], c: 0,
        why: 'Verify through a separate, trusted channel. Secrecy plus gift cards is a classic scam sign.'},
      {id: 'g6', u: 1, l: '1.3', q: 'A hotel\'s free Wi-Fi asks guests to log in on a web page. Which protection keeps other guests from reading a student\'s traffic on that network?', a: ['A trusted VPN', 'Turning on Bluetooth', 'A longer screen timeout', 'Auto-join for open networks'], c: 0,
        why: 'A VPN encrypts everything between the device and the VPN server.'},
      {id: 'g7', u: 1, l: '1.5', q: 'A spam filter lets a real phishing email reach a student\'s inbox. What is this result called?', a: ['A false negative', 'A false positive', 'A true positive', 'A true negative'], c: 0,
        why: 'The tool said "safe" but it was an attack: a missed attack is a false negative.'},
      {id: 'g8', u: 1, l: '1.5', q: 'Why should a human stay "in the loop" when an AI tool flags attacks?', a: ['AI tools make mistakes, so people check alerts and make the final decision', 'AI tools never make mistakes, so people only watch', 'People are faster than AI at reading millions of logs', 'It makes the AI tool cheaper'], c: 0,
        why: 'AI is fast but can have false positives and false negatives. People decide what to do.'},
      // ---------- Unit 2 ----------
      {id: 'g9', u: 2, l: '2.2', set: 'VISIT', q: 'What physical attack does Camera 2 show at 08:07?', a: ['Tailgating', 'Badge cloning', 'Shoulder surfing', 'Smishing'], c: 0,
        why: 'Following someone through a secure door without using your own badge is tailgating.'},
      {id: 'g10', u: 2, l: '2.2', set: 'VISIT', q: '"Copier repair" with no work order on file is an example of what?', a: ['Impersonation (pretending to be a trusted worker)', 'A firewall rule', 'Integrity', 'A false positive'], c: 0,
        why: 'Attackers often pose as repair or delivery workers to get inside.'},
      {id: 'g11', u: 2, l: '2.3', set: 'VISIT', q: 'Which control would BEST have stopped the visitor at the network closet?', a: ['Keeping the closet locked, with access only for IT staff', 'A bigger visitor log book', 'More lights in the hallway', 'A sign that says "Welcome"'], c: 0,
        why: 'A locked door with least-privilege access is a preventive control. The box propping it open defeated it.'},
      {id: 'g12', u: 2, l: '2.4', set: 'VISIT', q: 'The cameras recorded everything, but no one looked until the next week. What does this show?', a: ['Detective controls only help if someone reviews them and responds', 'Cameras are preventive controls', 'Cameras should be turned off to save storage', 'The visitor log is a corrective control'], c: 0,
        why: 'Detection needs a person to review the evidence and act on it.'},
      {id: 'g13', u: 2, l: '2.1', q: 'Ransomware locks a school\'s attendance system so no one can use it. Which part of the CIA triad is harmed MOST?', a: ['Availability', 'Confidentiality', 'Integrity', 'Authentication'], c: 0,
        why: 'Availability means systems and data can be used when needed.'},
      {id: 'g14', u: 2, l: '2.1', q: 'A risk has likelihood Medium (2) and impact High (3). Using risk = likelihood &times; impact, what is the risk score?', a: ['6', '5', '1', '9'], c: 0,
        why: '2 &times; 3 = 6.'},
      {id: 'g15', u: 2, l: '2.3', q: 'Which control is CORRECTIVE?', a: ['Restoring files from a backup after an attack', 'A "No entry" sign', 'A badge reader on a door', 'A motion sensor alarm'], c: 0,
        why: 'Corrective controls fix things after an event. The sign deters, the badge reader prevents, the sensor detects.'},
      {id: 'g16', u: 2, l: '2.4', q: 'A server room door log shows the same badge used at the main entrance and at a building across town one minute apart. What is the most likely explanation?', a: ['The badge was cloned or shared', 'The building is very small', 'The badge reader has a firewall', 'It is a normal, expected event'], c: 0,
        why: 'One person can\'t be in two places at once. Two copies of the badge are in use.'},
      // ---------- Unit 3 ----------
      {id: 'g17', u: 3, l: '3.4', set: 'MAILFW', q: 'A teacher at home uses an encrypted mail app on port 993. What happens?', a: ['Allowed by Rule 2', 'Denied by Rule 3', 'Denied by Rule 5', 'Allowed by Rule 4'], c: 0,
        why: 'Port 993 to the mail server matches Rule 2 first.'},
      {id: 'g18', u: 3, l: '3.4', set: 'MAILFW', q: 'Someone on the internet tries SSH (port 22) to the mail server. What happens?', a: ['Denied by Rule 5, because Rule 4 only allows staff addresses', 'Allowed by Rule 4', 'Allowed by Rule 1', 'Denied by Rule 3'], c: 0,
        why: 'The source is not 10.5.0.0/16, so Rule 4 doesn\'t match. The deny-all rule catches it (implicit deny).'},
      {id: 'g19', u: 3, l: '3.4', set: 'MAILFW', q: 'Why does Rule 3 deny port 143?', a: ['Port 143 sends mail and passwords without encryption, so the school allows only the encrypted port', 'Port 143 is used for denial of service attacks only', 'Port 143 is the same as port 25', 'Rule 3 is a mistake and should be Allow'], c: 0,
        why: 'Unencrypted mail could be read by an on-path attacker. Port 993 is the encrypted version.'},
      {id: 'g20', u: 3, l: '3.5', set: 'IDS', q: 'What attack do these alerts show?', a: ['A distributed denial of service (DDoS) attack', 'A port scan from one laptop', 'Phishing', 'Data exfiltration'], c: 0,
        why: 'A huge flood of requests from thousands of addresses that makes the site stop working is a DDoS.'},
      {id: 'g21', u: 3, l: '3.1', set: 'IDS', q: 'The 6,200 different addresses are most likely what?', a: ['A botnet of hacked devices', 'The school\'s own laptops', 'One attacker with one computer', 'The firewall\'s rule list'], c: 0,
        why: 'Attackers control many hacked devices (a botnet) to send traffic at the same time.'},
      {id: 'g22', u: 3, l: '3.2', q: 'Which choice is the BEST passphrase for a school\'s Wi-Fi?', a: ['Tall-Penguins-Eat-31-Pancakes!', 'password1', 'SchoolWiFi', '12345678'], c: 0,
        why: 'Long, unusual passphrases are much harder to guess.'},
      {id: 'g23', u: 3, l: '3.3', q: 'A school puts its public website in a DMZ. Why?', a: ['People on the internet can reach the website without reaching the internal network', 'It makes the website load faster', 'It turns off the firewall for the website', 'It encrypts the students\' passwords'], c: 0,
        why: 'A DMZ is a separate zone for public servers, so a break-in there doesn\'t open the inside network.'},
      {id: 'g24', u: 3, l: '3.5', q: 'What is the main difference between an IDS and an IPS?', a: ['An IDS alerts on attacks; an IPS can also block them', 'An IDS blocks attacks; an IPS only watches', 'They are the same tool', 'An IPS is only for physical doors'], c: 0,
        why: 'Detection system = alert. Prevention system = sits in the path and blocks.'}
    ],
    written: [
      {q: 'Jasmine does homework at a busy coffee shop. She sees two networks: "Daily_Grind" and "Daily_Grind_FREE". Explain two risks of using public Wi-Fi like this, and describe two things Jasmine can do to stay safe.',
        frame: 'One risk is ____. Another risk is ____. To stay safe, Jasmine can ____ and ____.',
        points: ['Names one real risk, such as an evil twin (a fake network with a similar name) set up by an attacker', 'Names a second, different risk, such as eavesdropping or an on-path attacker reading or changing traffic on an open network', 'Gives one good protection, such as asking staff which network is real, or using a trusted VPN', 'Gives a second, different protection, such as using only HTTPS sites, turning off auto-join, using her phone hotspot, or not logging in to important accounts'],
        sample: 'One risk is an evil twin: "Daily_Grind_FREE" could be a fake network an attacker set up to catch people. Another risk is eavesdropping, because other people on an open network could read traffic that is not encrypted. To stay safe, Jasmine can ask the staff which network is real and turn on a trusted VPN. She can also turn off auto-join and use her phone hotspot for important accounts.'},
      {q: 'A school keeps its grade server in a closet that is usually unlocked. A camera watches the hallway, but no one reviews the video. Identify one vulnerability and one threat in this story. Then recommend one preventive control and one detective control, and say what each one does.',
        frame: 'One vulnerability is ____. One threat is ____. A preventive control is ____, which ____. A detective control is ____, which ____.',
        points: ['Names a vulnerability (a weakness), such as the unlocked closet or the video no one reviews', 'Names a threat (someone or something that could cause harm), such as a student or intruder changing grades or stealing the server', 'Recommends a fitting preventive control and what it does, such as a lock or badge reader that keeps people out', 'Recommends a fitting detective control and what it does, such as reviewed camera video, an access log, or a door alarm that alerts someone'],
        sample: 'One vulnerability is that the closet is usually unlocked. One threat is a student or intruder who could change grades or steal the server. A preventive control is a badge lock on the closet, which lets only IT staff in. A detective control is reviewing the camera video and a door alarm, which tells someone when the door opens so they can respond.'}
    ]
  };
})();
