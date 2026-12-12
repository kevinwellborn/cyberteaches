// AP Networking Classroom Edition · Unit 4: Managing Our Global Connections. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(APN){
APN.lesson({
  id: '4.1', title: 'When Networks Break: the CIA Triad', tagline: 'Reading the evidence of an incident and explaining its impact on people and organizations',
  goal: 'Use evidence like logs, alerts and error reports to decide whether confidentiality, integrity or availability was compromised, and explain the impacts of unreliable connectivity on people, organizations and critical infrastructure.',
  learn: [
    { h: 'The CIA triad', html: `<p>Security professionals describe what a network must protect with the <b>CIA triad</b>:</p>
      <ul><li><b>Confidentiality:</b> only the right people can see the data.</li>
      <li><b>Integrity:</b> the data is accurate and has not been changed without permission.</li>
      <li><b>Availability:</b> the systems and data work when people need them.</li></ul>
      <p>When something goes wrong, the first job is to decide <b>which property was compromised</b>, because that tells you how serious it is and what to do next.</p>`,
      tip: 'One incident can hurt more than one property. An attacker who steals and then deletes records hurts both confidentiality and availability.' },
    { h: 'Evidence for each property', html: `<p>Technicians find the evidence in <b>access logs</b>, <b>firewall and monitoring alerts</b>, <b>error reports</b>, <b>missing or corrupted files</b> and <b>outages</b>.</p>`,
      scene: { table: [['Property', 'Evidence that it was compromised'], ['Confidentiality', 'Unauthorized access, data copied out (exfiltration), exposed passwords'], ['Integrity', 'Unauthorized changes, logs that do not match, corrupted files'], ['Availability', 'No access, slow or dropped connections, very high traffic, errors']] },
      tip: 'Ask: was data seen, changed, or made unreachable? Seen = confidentiality, changed = integrity, unreachable = availability.' },
    { h: 'Reading a log', html: `<p>A log is a list of events with a time, a source and what happened. Read it in order and look for the moment things change.</p>`,
      scene: { log: ['02:10:33  ALERT  Port scan          src=10.30.9.44  targets=10.30.2.0/24', '02:14:07  ALERT  Failed logins x212 src=10.30.9.44  dst=10.30.2.10', '02:19:51  INFO   Login success      user=svc_backup  src=10.30.9.44', '02:23:16  ALERT  Outbound transfer  src=10.30.2.10  dst=203.0.113.200  size=2.4 GB'] },
      tip: 'The first three lines show the attack (a scan, password guessing, a successful login). The last line, 2.4 GB leaving the database server for an outside address, is the evidence that confidentiality was compromised.' },
    { h: 'When connectivity is unreliable', html: `<p>Network problems hurt people, not just computers:</p>
      <ul><li><b>Everyday impacts:</b> delays, errors and lost productivity. They are worse at <b>peak times</b>, like a store's busiest Saturday.</li>
      <li><b>Critical infrastructure:</b> emergency services, power, water, healthcare, food supply and the military depend on networks. An outage there can put lives at risk.</li>
      <li><b>Repeated outages</b> lead to <b>financial loss</b>, <b>reputational damage</b> and <b>lost public trust</b>.</li></ul>`,
      tip: 'In a written answer, describe the impact on the specific people in the scenario: "Customers could not pay, so they left without their groceries, and the store lost sales."' }
  ],
  vocab: [['CIA triad', 'confidentiality, integrity and availability: the three things security protects', 'tríada CIA'],
    ['confidentiality', 'only the right people can see the data', 'confidencialidad'],
    ['integrity', 'the data is accurate and has not been changed without permission', 'integridad'],
    ['availability', 'systems and data work when people need them', 'disponibilidad'],
    ['exfiltration', 'copying data out of a network without permission', 'exfiltración'],
    ['log', 'a list of events with the time, source and what happened', 'registro (log)'],
    ['critical infrastructure', 'systems a society depends on, like power, water, healthcare and emergency services', 'infraestructura crítica'],
    ['reputational damage', 'harm to how much people trust and respect an organization', 'daño a la reputación']],
  frames: ['The evidence ___ shows that ___ was compromised because ___.', 'One impact on ___ is ___.', 'This is worse at peak times because ___.', 'Repeated outages could lead to ___.'],
  recap: 'The CIA triad is confidentiality (only the right people see data), integrity (data is not changed without permission) and availability (systems work when needed). Use logs, alerts, error reports, damaged files and outages as evidence. Unreliable networks cause delays, errors and lost productivity, can endanger lives in critical infrastructure, and repeated outages cost money, reputation and trust.',
  challenges: [
    { t: 'sort', q: 'Which property of the CIA triad was compromised? Sort each piece of evidence.', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['Customer credit card numbers were posted online', 0], ['Prices in the store database were changed overnight by an unknown account', 1], ['The payment system was unreachable for two hours', 2], ['An employee\'s password was found in a public file', 0], ['The audit log does not match the paper records', 1], ['Web pages time out because of a flood of traffic', 2]],
      why: 'Data that was seen or exposed is confidentiality. Data that was changed is integrity. Systems that could not be reached or worked slowly are availability.' },
    { t: 'mc', q: 'A pharmacy\'s audit log shows that prescription quantities were edited overnight by an account that was not on shift, and the edits do not match the paper records. Which of the following properties of the CIA triad was most directly compromised?', a: ['Confidentiality', 'Integrity', 'Availability', 'Redundancy'], c: 1,
      no: { 0: 'Nobody reported data being seen or copied. What happened to the records?' },
      why: 'Unauthorized changes and records that do not match are integrity evidence. Redundancy is not part of the CIA triad.' },
    { t: 'mc', scene: { log: ['02:10:33  ALERT  Port scan          src=10.30.9.44  targets=10.30.2.0/24', '02:14:07  ALERT  Failed logins x212 src=10.30.9.44  dst=10.30.2.10', '02:19:51  INFO   Login success      user=svc_backup  src=10.30.9.44', '02:23:16  ALERT  Outbound transfer  src=10.30.2.10  dst=203.0.113.200  size=2.4 GB'] },
      q: 'Which of the following log entries provides the strongest evidence that the confidentiality of the inventory data was compromised?', a: ['The port scan at 02:10:33', 'The failed logins at 02:14:07', 'The successful login at 02:19:51', 'The outbound transfer at 02:23:16'], c: 3,
      why: 'A 2.4 GB transfer from the database server to an outside address is evidence that data left the network (exfiltration). The earlier entries show the attack, not data leaving.' },
    { t: 'spot', title: 'Read the monitoring log', q: 'A store\'s monitoring log is below. Tap every line that is evidence of an <b>availability</b> problem.',
      lines: ['09:58  INFO   Registers online: 8 of 8', '10:04  WARN   Payment server response time 4,800 ms (normal 200 ms)', '10:06  ERROR  Card reader 3: connection dropped', '10:07  INFO   Employee J. Park logged in to the scheduling app', '10:09  ERROR  Payment server unreachable from registers 1 to 8', '10:15  INFO   Daily backup completed'],
      c: [1, 2, 4], hint: 'Look for slow responses, dropped connections and things that cannot be reached.',
      why: 'A very slow response, a dropped connection and an unreachable payment server all mean the system did not work when needed. A normal login, a normal startup message and a completed backup are not problems.' },
    { t: 'multi', q: 'Which of these are part of critical infrastructure? Choose all that apply.', a: ['A city\'s 911 emergency dispatch system', 'The power grid', 'A hospital\'s patient records network', 'A video game\'s leaderboard', 'A water treatment plant\'s control system'], c: [0, 1, 2, 4],
      why: 'Critical infrastructure includes emergency services, power, water, healthcare, food supply and the military. An outage in a game leaderboard is annoying but does not endanger anyone.' },
    { t: 'mc', q: 'A grocery store\'s payment system goes down. When would the impact most likely be the greatest?', a: ['At 3 a.m. on a Tuesday, when the store is closed', 'At 10 a.m. on a busy Saturday', 'During a fire drill', 'When the store is being painted'], c: 1,
      why: 'Outages hurt most at peak times. On a busy Saturday morning, many customers cannot pay, lines grow, and the store loses the most sales.' },
    { t: 'sort', q: 'Sort each impact of repeated outages at an online bank.', bins: ['Financial loss', 'Reputational damage', 'Lost public trust'],
      items: [['The bank pays fees to customers whose payments failed', 0], ['News stories call the bank "unreliable"', 1], ['Customers move their savings to another bank because they no longer feel safe', 2], ['The bank loses revenue during every outage', 0], ['Online reviews drop from 4.5 stars to 2 stars', 1], ['People doubt the bank can protect their money', 2]],
      why: 'Money lost directly is financial loss. Harm to the bank\'s image is reputational damage. People no longer believing the bank is safe is lost public trust. All three grow with repeated outages.' },
    { t: 'order', q: 'Put these log entries in the order an attack like this usually happens.',
      items: ['A port scan looks for open services', 'Hundreds of failed login attempts on one account', 'A successful login on that account', 'A large outbound transfer to an unknown address'],
      why: 'Attackers first look for targets (scan), then try to get in (password guessing), succeed, and finally steal data (exfiltration). Reading a log in order shows this story.' },
    { t: 'mc', q: 'A ransomware attack locks every file on a clinic\'s server, and staff cannot open patient charts. Which property is most directly compromised?', a: ['Confidentiality', 'Integrity', 'Availability', 'Authentication'], c: 2,
      why: 'The files still exist, but staff cannot use them when they need them. That is availability. If the attackers also copied the files, confidentiality would be compromised too.' },
    { t: 'type', q: 'What is the word for copying data out of a network without permission? Type the word.', ans: ['exfiltration', 'data exfiltration'], ph: 'one word',
      near: ['theft', 'Yes, it is a kind of theft. What is the technical word that starts with "ex"?'], hint: 'It starts with "ex".',
      why: 'Exfiltration means data leaves the network without permission. Large outbound transfers to unknown addresses are a common sign.' },
    { t: 'mc', q: 'A hospital network goes down for an hour. Which impact is the most serious?', a: ['The cafeteria menu screen is blank', 'Doctors cannot see patients\' allergies and test results before treatment', 'Visitors cannot use the guest Wi-Fi', 'The parking lot sign shows the wrong time'], c: 1,
      why: 'Healthcare is critical infrastructure. When doctors cannot see allergies and test results, patients\' safety is at risk. The other impacts are inconvenient but not dangerous.' },
    { t: 'mc', q: 'AP-style: A water utility\'s monitoring system shows that the control settings for a pump were changed at 1:30 a.m. by an account that is normally used only during the day, and the pump then stopped. Which statement best describes the compromise?',
      a: ['Only confidentiality was compromised', 'Integrity was compromised by the unauthorized change, which then compromised availability when the pump stopped', 'Only availability was compromised because no data was stolen', 'Nothing was compromised because the account was a real account'], c: 1,
      why: 'An unauthorized change to the settings is an integrity compromise, and the pump stopping is an availability compromise. Because water is critical infrastructure, the impact on the public could be serious.' }
  ],
  teacher: {
    overview: 'Students begin Unit 4 by connecting network evidence to the CIA triad. They define confidentiality, integrity and availability, sort evidence from access logs, alerts, error reports, damaged files and outages into the property it shows was compromised, and read a short log in order to find the attack and the evidence of harm. They explain the impacts of unreliable connectivity: delays, errors and lost productivity (worse at peak times), danger in critical infrastructure (emergency services, power, water, healthcare, food supply, military), and financial loss, reputational damage and lost public trust from repeated outages.',
    objectives: ['Define confidentiality, integrity and availability.', 'Use evidence from logs, alerts and reports to decide which CIA property was compromised.', 'Read a log in order to identify an attack and its result.',
      'Explain the impacts of unreliable connectivity on people and organizations, including at peak times.', 'Explain why outages in critical infrastructure are especially serious.'],
    skills: [['Analyze', 'match evidence to the CIA triad'], ['Explain', 'describe the impacts of outages']],
    csta: ['3A-NI-05', '3A-IC-24', '3B-NI-04'], cte: ['5.0', '6.0', '11.0'],
    wida: ['explain a piece of evidence with the frame "This shows ___ was compromised because ___."', 'describe an impact using the words delay, lost and trust', 'write a short incident summary with evidence and impact'],
    warmup: { title: 'Seen, changed or gone?', scene: { note: 'Three things happen to your school locker:\n1. Someone reads your diary.\n2. Someone changes your homework answers.\n3. Someone super-glues the lock shut.\nWhich one is worst? Why?' },
      prompt: 'Rank the three and explain your ranking to a partner.', reveal: 'Read = confidentiality, changed = integrity, glued shut = availability. Security teams call these the CIA triad, and every incident hurts one or more of them.' },
    teach: [
      { kicker: 'CIA triad', title: 'What security protects', cards: [['Confidentiality', 'Only the right people see it'], ['Integrity', 'Accurate, not changed without permission'], ['Availability', 'Works when needed']], note: 'Ask for one school example of each.' },
      { kicker: 'Evidence', title: 'Seen, changed or unreachable?', cards: [['Confidentiality', 'Unauthorized access, exfiltration, exposed passwords'], ['Integrity', 'Unauthorized changes, logs that disagree, corruption'], ['Availability', 'No access, slow, dropped, high traffic, errors'], ['Sources', 'Logs, alerts, error reports, files, outages']], note: 'Card sort: 12 evidence cards into C, I or A.' },
      { kicker: 'Logs', title: 'Read the story in order', html: '<p>02:10 Port scan → 02:14 212 failed logins → 02:19 login success → <b>02:23 2.4 GB outbound</b></p><p>The attack, then the harm: <b>exfiltration</b> (confidentiality).</p>', note: 'Point out that the first three lines alone do not prove data left.' },
      { kicker: 'Impacts', title: 'Why outages matter', cards: [['Everyday', 'Delays, errors, lost productivity'], ['Peak times', 'Worst when demand is highest'], ['Critical infrastructure', 'Lives at risk'], ['Repeated', 'Money, reputation, public trust']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Which property, which impact?', items: [['Student records posted online', 'Confidentiality'], ['Grades changed by an unknown account', 'Integrity'], ['Payment system down on Black Friday', 'Availability; worse at peak time'], ['911 dispatch offline for 20 minutes', 'Availability; critical infrastructure, lives at risk']] },
    misconceptions: ['"Every attack is a confidentiality problem." Changed data is integrity and outages are availability.', '"An outage is only a problem for the IT team." It costs customers, money, reputation and sometimes safety.', '"A failed login log entry means data was stolen." Look for evidence that data actually left or changed.'],
    career: 'Security operations center (SOC) analysts and incident responders read logs and alerts, decide what was compromised, and write incident reports for managers. Critical infrastructure security is one of the fastest-growing areas of cybersecurity.',
    exit: { scene: { log: ['14:02 ERROR  Website: 503 Service Unavailable', '14:03 WARN   Incoming traffic 40x normal', '14:20 ERROR  Checkout page timed out'] },
      qs: ['Which CIA property is compromised?', 'Name one impact on the business.', 'Why would this be worse at noon on a holiday sale?'], a: 'Availability · lost sales, frustrated customers or reputational damage · more customers are trying to buy at peak time.' },
    classwork: {
      A: { title: 'Sort the evidence', skill: 'Analyze', instr: 'Write the CIA property each piece of evidence shows was compromised and explain why.', cols: ['Evidence', 'Property', 'Why'],
        rows: [['A spreadsheet of employee addresses was emailed to a stranger', 'Confidentiality', 'Data was seen by someone who should not see it'], ['The website shows a fake message after someone edited the home page', 'Integrity', 'Content was changed without permission'], ['Staff cannot log in to email all morning', 'Availability', 'The system did not work when needed'],
          ['The firewall log and the server log show different times for the same event', 'Integrity', 'Logs that do not match may have been changed'], ['A laptop\'s saved passwords were exported to a USB drive', 'Confidentiality', 'Credentials were exposed']] },
      B: { title: 'The Saturday morning incident', skill: 'Analyze', scene: { log: ['Sat 09:41  WARN   Register 4 payment timeout', 'Sat 09:43  ERROR  Payment server unreachable from all registers', 'Sat 09:44  ALERT  Store network traffic 30x normal from one guest device', 'Sat 11:52  INFO   Payment server reachable again'] },
        qs: [['Which CIA property was compromised? Use the log as evidence.', 2, 'Availability: from 09:43 to 11:52 the payment server was unreachable from all registers.'], ['Explain two impacts on the store and its customers.', 3, 'Customers could not pay and left or waited in long lines (lost sales and lost productivity); the outage happened at a peak time; repeated outages could damage the store\'s reputation and customers\' trust.'], ['What does the 09:44 entry suggest about the root cause?', 2, 'One guest device flooding the network suggests the guest Wi-Fi shares the network with the payment system, so guest traffic can overwhelm it.']] },
      C: { title: 'Explain the impact', skill: 'Explain', instr: 'Explain one impact of each outage on the people involved.',
        items: [['A school\'s attendance system is down on the first day of school', 'Teachers cannot record attendance, the office does not know who is absent, and student safety checks are delayed.'], ['A power company\'s control network is offline during a heat wave', 'Operators cannot balance the grid, which could lead to blackouts that endanger people who need air conditioning or medical devices.'], ['An online store goes down every Friday night for a month', 'Lost sales each time, angry customers, bad reviews and lost trust, so customers shop elsewhere.']] },
      D: [
        { q: 'Which property is compromised when data is changed without permission?', a: ['Confidentiality', 'Integrity', 'Availability', 'Speed'], c: 1 },
        { q: 'Which is evidence of exfiltration?', a: ['A large transfer to an unknown outside address', 'A normal login during work hours', 'A completed backup', 'A printer running out of paper'], c: 0 },
        { q: 'Which is critical infrastructure?', a: ['A music streaming app', 'A water treatment plant', 'A video game', 'A shopping website'], c: 1 },
        { q: 'When is an outage at a store usually worst?', a: ['When the store is closed', 'At its busiest time', 'During inventory counts', 'On a holiday when it is closed'], c: 1 }
      ],
      reflect: ['Which kind of compromise (confidentiality, integrity or availability) would bother you most for your own data, and why?', 'Answers vary. Look for a clear choice tied to a personal example and a reason.'],
      E: { pics: [['🔐 Only the right people can see the data. This is…', ['confidentiality', 'availability', 'speed'], 0], ['⏱️ The system works when you need it. This is…', ['availability', 'integrity', 'privacy'], 0]],
        bank: ['confidentiality', 'integrity', 'availability', 'log'], frames: [['Stolen data hurts ___.', 'confidentiality'], ['Changed data hurts ___.', 'integrity'], ['A system that is down hurts ___.', 'availability'], ['A ___ lists events with times.', 'log']] }
    }
  }
});
APN.lesson({
  id: '4.2', title: 'Protocols and the OSI Model', tagline: 'The rules devices follow to find each other, move data and talk, and the layers that organize them',
  goal: 'Describe what common protocols do (identify, package and verify, interact), place each protocol on the correct OSI layer, compare the OSI and TCP/IP models, and choose a troubleshooting approach.',
  learn: [
    { h: 'Protocols that identify', html: `<p>A <b>protocol</b> is a set of rules that devices follow to communicate. Some protocols help devices <b>find and identify</b> each other:</p>
      <ul><li><b>MAC addresses</b> identify each network card on a local network, and <b>ARP</b> finds the MAC address that goes with an IP address.</li>
      <li><b>IP</b> gives every device an address so packets can be routed between networks.</li>
      <li><b>DHCP</b> hands out IP settings automatically.</li>
      <li><b>DNS</b> turns names like cyberteaches.com into IP addresses.</li></ul>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ping 142.250.72.14', 'Reply from 142.250.72.14: time=14ms', '>ping www.example-news.com', 'Ping request could not find host www.example-news.com.'] } },
      tip: 'If a device can ping an IP address on the internet but cannot reach any website by name, suspect DNS.' },
    { h: 'Protocols that package, verify and interact', html: `<p><b>Package and verify</b> (how data moves):</p>
      <ul><li><b>ICMP</b>: test and error messages; used by ping and traceroute.</li>
      <li><b>TCP</b>: <b>accuracy</b>. It sets up a connection, numbers the data, waits for acknowledgments and resends anything lost. Used for web pages, email and file transfers.</li>
      <li><b>UDP</b>: <b>speed</b>. No connection and no resends. Used for live video calls, online games and DNS lookups, where late data is useless.</li></ul>
      <p><b>Interact</b> (what users do): <b>HTTP/HTTPS</b> (web; HTTPS is encrypted), <b>FTP/SFTP</b> (file transfer; SFTP is encrypted), <b>SMTP</b> (sending email), <b>POP3</b> and <b>IMAP</b> (receiving email).</p>` },
    { h: 'The OSI and TCP/IP models', html: `<p>The <b>OSI model</b> sorts networking into 7 layers. The <b>TCP/IP model</b> groups them into 4.</p>`,
      scene: { table: [['OSI layer', 'Unit of data', 'Examples', 'TCP/IP layer'], ['7, 6, 5 Application, Presentation, Session', 'Data', 'HTTP, HTTPS, DNS, SMTP, SFTP', 'Application'], ['4 Transport', 'Segments', 'TCP, UDP, ports', 'Transport'], ['3 Network', 'Packets', 'IP, ICMP, routers', 'Internet'], ['2 Data link', 'Frames', 'MAC addresses, switches, ARP', 'Network access'], ['1 Physical', 'Bits', 'Cables, signals, Wi-Fi radio', 'Network access']] },
      tip: 'Pair every device and protocol with its layer: switches and MAC addresses at Layer 2, routers and IP at Layer 3, TCP and UDP at Layer 4.' },
    { h: 'Troubleshooting with the models', html: `<ul><li><b>Bottom-up:</b> start at Layer 1 (cables, lights, Wi-Fi signal) and work up. Good when a device has no connection at all.</li>
      <li><b>Top-down:</b> start at the application and work down. Good when one app or website fails but others work.</li>
      <li><b>Middle-out:</b> start at Layer 3 with ping or ipconfig, then go up or down depending on the result. Good when you are not sure where the problem is.</li></ul>`,
      tip: 'Choose the approach that matches the symptom. "No device in the room can connect" suggests bottom-up; "only the email app fails" suggests top-down.' }
  ],
  vocab: [['protocol', 'a set of rules devices follow to communicate', 'protocolo'],
    ['ARP', 'the protocol that finds the MAC address for an IP address on a local network', 'ARP'],
    ['DNS', 'the protocol that turns names like example.com into IP addresses', 'DNS'],
    ['TCP', 'a transport protocol that checks that all data arrives and resends what is lost', 'TCP'],
    ['UDP', 'a fast transport protocol with no connection and no resends', 'UDP'],
    ['OSI model', 'a 7-layer model that organizes how networks work', 'modelo OSI'],
    ['TCP/IP model', 'a 4-layer model: network access, internet, transport, application', 'modelo TCP/IP'],
    ['frame', 'the unit of data at Layer 2, addressed with MAC addresses', 'trama']],
  frames: ['___ is used for ___ because it ___.', '___ works at Layer ___ of the OSI model.', 'I would use the ___ approach because the symptom is ___.', 'The device can ___ but not ___, so the problem is probably ___.'],
  recap: 'Protocols identify (MAC and ARP, IP, DHCP, DNS), package and verify (ICMP, TCP for accuracy, UDP for speed) and interact (HTTP/HTTPS, FTP/SFTP, SMTP, POP3, IMAP). OSI layers: 1 physical (bits), 2 data link (frames, MAC), 3 network (packets, IP), 4 transport (segments, TCP/UDP), 5 to 7 application (data). TCP/IP: network access, internet, transport, application. Troubleshoot bottom-up, top-down or middle-out.',
  challenges: [
    { t: 'mc', q: 'A student\'s laptop can ping 142.250.72.14 but cannot load any website by name. Which of the following protocols is most likely failing?', a: ['ARP', 'DHCP', 'DNS', 'ICMP'], c: 2,
      no: { 3: 'ICMP is what ping uses, and the ping worked.' },
      why: 'The ping proves the laptop has an address and can reach the internet. What fails is turning names into IP addresses, which is DNS.' },
    { t: 'sort', q: 'TCP or UDP? Sort each application by the transport protocol it most likely uses.', bins: ['TCP (accuracy)', 'UDP (speed)'],
      items: [['Downloading a homework file', 0], ['A live video call', 1], ['Loading a web page', 0], ['A fast-paced online game', 1], ['Sending an email', 0], ['Live sports audio streaming', 1]],
      why: 'Files, web pages and email must arrive complete, so they use TCP, which resends lost data. Live calls, games and live audio need speed; late data is useless, so they use UDP.' },
    { t: 'mc', q: 'A switch reads the destination MAC address of each frame to decide which port to forward it out of. At which of the following OSI layers is the switch operating?', a: ['Layer 1, physical', 'Layer 2, data link', 'Layer 3, network', 'Layer 4, transport'], c: 1,
      why: 'Frames and MAC addresses belong to Layer 2, the data link layer. Routers, which use IP addresses, work at Layer 3.' },
    { t: 'sort', q: 'Match each item to its OSI layer.', bins: ['Layer 1 Physical', 'Layer 2 Data link', 'Layer 3 Network', 'Layer 4 Transport'],
      items: [['An Ethernet cable', 0], ['A MAC address', 1], ['An IP address', 2], ['TCP', 3], ['A router', 2], ['A switch', 1], ['UDP', 3], ['Wi-Fi radio signals', 0]],
      why: 'Cables and signals carry bits (Layer 1). MAC addresses and switches handle frames (Layer 2). IP addresses and routers handle packets (Layer 3). TCP and UDP handle segments (Layer 4).' },
    { t: 'sort', q: 'What does each protocol do?', bins: ['Identify', 'Package and verify', 'Interact'],
      items: [['DNS turns a name into an IP address', 0], ['TCP resends data that was lost', 1], ['SMTP sends an email', 2], ['DHCP hands out IP settings', 0], ['ICMP carries ping replies', 1], ['HTTPS loads a secure web page', 2]],
      why: 'Identify protocols help devices find each other (DNS, DHCP, ARP, IP). Package and verify protocols move and check data (TCP, UDP, ICMP). Interact protocols are what users do (web, email, file transfer).' },
    { t: 'mc', q: 'In the TCP/IP model, which layer matches Layer 3 (network) of the OSI model?', a: ['Network access', 'Internet', 'Transport', 'Application'], c: 1,
      why: 'TCP/IP\'s internet layer is OSI Layer 3, where IP and routing work. Network access covers OSI Layers 1 and 2, transport is Layer 4, and application covers Layers 5 to 7.' },
    { t: 'mc', q: 'Nobody in one classroom can connect to anything, wired or wireless, and the switch in the closet has no lights. Which troubleshooting approach fits best?', a: ['Top-down: start with the web browser settings', 'Bottom-up: start with power, cables and the switch', 'Middle-out: start with DNS', 'Ask the users to clear their browser history'], c: 1,
      why: 'A dark switch and no connection for anyone points to the physical layer. Bottom-up starts there: power, cables and link lights.' },
    { t: 'mc', q: 'Everyone in an office can browse the web, but the email app on every computer shows "cannot connect to server." Which approach fits best?', a: ['Bottom-up: replace every cable', 'Top-down: start with the email app and its server settings', 'Middle-out: replace the router', 'Start by checking the Wi-Fi signal'], c: 1,
      why: 'Web browsing works, so Layers 1 to 4 are fine. Only one application fails, so start at the top with the email app, its server settings and protocols like SMTP and IMAP.' },
    { t: 'spot', title: 'Check the protocol map', q: 'A student made this map of protocols and layers. Tap every line that is <b>wrong</b>.',
      lines: ['HTTPS: encrypted web pages · Application layer', 'UDP: resends lost data for accuracy · Transport layer', 'IP: addresses for routing · Network layer (3)', 'MAC address: identifies a network card · Network layer (3)', 'DNS: turns names into IP addresses · Application layer', 'Ethernet cable: carries bits · Physical layer (1)'],
      c: [1, 3], hint: 'Check what UDP does, and check the layer for MAC addresses.',
      why: 'TCP resends lost data; UDP does not. MAC addresses belong to Layer 2, the data link layer, not Layer 3. The other lines are correct.' },
    { t: 'type', q: 'Which transport protocol sets up a connection, waits for acknowledgments and resends anything that is lost? Type its three-letter name.', ans: ['tcp', 'TCP'], ph: '3 letters',
      near: ['udp', 'UDP is the fast one with no resends. Which one checks that everything arrives?'], hint: 'Transmission Control Protocol',
      why: 'TCP numbers the data, waits for acknowledgments and resends lost pieces, so files and web pages arrive complete.' },
    { t: 'order', q: 'You open a web page. Put the OSI layers in the order your data passes through them as your computer sends the request, starting at the top.',
      items: ['Application: the browser makes an HTTPS request', 'Transport: TCP breaks the data into segments with port numbers', 'Network: IP adds source and destination addresses to make packets', 'Data link: frames are addressed to the router\'s MAC address', 'Physical: bits travel over the cable or Wi-Fi signal'],
      why: 'When sending, data moves down the layers from the application to the physical layer. The receiving computer moves it back up the layers in reverse order.' },
    { t: 'mc', q: 'AP-style: A video calling application sends audio in real time. Lost audio data is not useful if it arrives late, so the application should not wait to resend it. Which of the following transport protocols best fits this need?', a: ['TCP', 'UDP', 'SMTP', 'ARP'], c: 1,
      why: 'UDP is connectionless and fast with no resends, which fits real-time audio. TCP acknowledges and resends, adding delay. SMTP sends email and ARP finds MAC addresses; neither is a transport protocol.' }
  ],
  teacher: {
    overview: 'Students learn the protocols that make networks work and organize them with the OSI and TCP/IP models. They describe protocols that identify (MAC and ARP, IP, DHCP, DNS), package and verify (ICMP, TCP for accuracy, UDP for speed) and interact (HTTP/HTTPS, FTP/SFTP, SMTP, POP3, IMAP). They place devices, units of data and protocols on OSI layers 1 to 7, map OSI to the four TCP/IP layers, and choose bottom-up, top-down or middle-out troubleshooting for a symptom.',
    objectives: ['Describe what common protocols do: identify, package and verify, or interact.', 'Compare TCP and UDP and choose one for an application.', 'Place devices, units of data and protocols on the correct OSI layer.',
      'Map the OSI model to the TCP/IP model.', 'Choose a bottom-up, top-down or middle-out troubleshooting approach for a symptom.'],
    skills: [['Analyze', 'match protocols to their jobs and layers'], ['Troubleshoot', 'choose an approach with the models']],
    csta: ['3A-NI-04', '3B-NI-03', '3A-CS-02'], cte: ['5.0', '4.0', '11.0'],
    wida: ['explain a protocol with the frame "___ is used for ___ because ___."', 'name the OSI layers in order using numbers and names', 'write a short justification for a troubleshooting approach'],
    warmup: { title: 'Sending a letter', scene: { note: 'To mail a birthday card you:\nwrite the message, put it in an envelope,\nwrite the address, add a stamp, drop it in a mailbox.\nWhich step would you check first if the card never arrived?' },
      prompt: 'List the steps and circle the one you would check first.', reveal: 'Each step has its own job, like the layers of the OSI model. When something fails, you check the steps in a smart order: that is troubleshooting with a model.' },
    teach: [
      { kicker: 'Identify', title: 'Finding each other', cards: [['MAC and ARP', 'Network card ID; IP → MAC'], ['IP', 'Address for routing'], ['DHCP', 'Automatic IP settings'], ['DNS', 'Name → IP address']], note: 'Hook: ping 8.8.8.8 works but no website loads. Why? (DNS)' },
      { kicker: 'Move and talk', title: 'Package, verify, interact', cards: [['ICMP', 'ping, traceroute'], ['TCP vs UDP', 'Accuracy vs speed'], ['Web and files', 'HTTP/HTTPS, FTP/SFTP'], ['Email', 'SMTP sends; POP3, IMAP receive']], note: 'Students sort apps into TCP or UDP.' },
      { kicker: 'Models', title: 'OSI and TCP/IP', html: '<p>1 Physical (bits) · 2 Data link (frames, MAC) · 3 Network (packets, IP) · 4 Transport (segments, TCP/UDP) · 5 to 7 (data)</p><p>TCP/IP: Network access (1 to 2) · Internet (3) · Transport (4) · Application (5 to 7)</p>', note: 'Layer bingo works well here.' },
      { kicker: 'Troubleshooting', title: 'Pick an approach', cards: [['Bottom-up', 'No connection at all: cables first'], ['Top-down', 'One app fails'], ['Middle-out', 'Start with ping at Layer 3'], ['Match the symptom', 'Justify your choice']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Protocol, layer or approach?', items: [['Turns a name into an IP address', 'DNS'], ['A router works at…', 'Layer 3, network'], ['Live online game', 'UDP'], ['Only one website fails', 'Top-down']] },
    misconceptions: ['"UDP is unreliable, so it is bad." UDP is the right choice when speed matters more than resending.', '"Switches use IP addresses." Switches forward by MAC address at Layer 2; routers use IP at Layer 3.', '"If ping works, the internet works." Ping uses IP addresses; DNS can still be broken.'],
    career: 'Network engineers and help desk technicians use the OSI model every day to narrow down problems. Certifications like CompTIA Network+ test the protocols and layers in this lesson.',
    exit: { scene: { paper: 'A gamer says voice chat cuts out, but file downloads always finish.' },
      qs: ['Which protocol does voice chat likely use?', 'Which protocol do the downloads likely use?', 'At which OSI layer do both work?'], a: 'UDP · TCP · Layer 4, transport.' },
    classwork: {
      A: { title: 'Protocol map', skill: 'Analyze', instr: 'Write what each protocol does and its OSI layer.', cols: ['Protocol or item', 'What it does', 'OSI layer'],
        rows: [['DNS', 'Turns names into IP addresses', 'Application (7)'], ['TCP', 'Reliable delivery with resends', 'Transport (4)'], ['IP', 'Addresses packets for routing', 'Network (3)'],
          ['MAC address', 'Identifies a network card on the local network', 'Data link (2)'], ['Ethernet cable', 'Carries bits as signals', 'Physical (1)']] },
      B: { title: 'One web request, every layer', skill: 'Analyze', scene: { paper: 'A student opens https://www.example-library.org on a school laptop over Wi-Fi.' },
        qs: [['List the protocols used, from looking up the name to loading the page.', 3, 'DNS finds the IP address; TCP sets up a reliable connection; IP routes the packets; HTTPS requests and encrypts the page; ARP/MAC addresses deliver frames to the router; Wi-Fi radio carries the bits.'], ['The laptop can ping 8.8.8.8 but the page will not load by name. Which protocol is likely failing and which approach would you use?', 3, 'DNS. Middle-out or top-down: Layer 3 already works (ping), so check name resolution (nslookup) and the DNS server setting.']] },
      C: { title: 'Choose the approach', skill: 'Troubleshoot', instr: 'Choose bottom-up, top-down or middle-out and justify it.',
        items: [['No device in the library can connect; the switch has no lights', 'Bottom-up: a physical problem (power or cables) is likely.'], ['Only the video app fails; websites and email work', 'Top-down: lower layers work, so start with the app.'], ['A laptop "has no internet" and you do not know why', 'Middle-out: ping the gateway and an internet address first, then go up or down.']] },
      D: [
        { q: 'Which protocol turns names into IP addresses?', a: ['DHCP', 'DNS', 'ARP', 'SMTP'], c: 1 },
        { q: 'Which protocol is best for a live video call?', a: ['TCP', 'UDP', 'FTP', 'POP3'], c: 1 },
        { q: 'At which OSI layer do routers work?', a: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4'], c: 2 },
        { q: 'Which protocol sends email?', a: ['SMTP', 'IMAP', 'DNS', 'ICMP'], c: 0 }
      ],
      reflect: ['Pick an app you use every day. Which protocols do you think it uses, and why would it use TCP or UDP?', 'Answers vary. Look for at least two protocols and a TCP/UDP choice justified by accuracy or speed.'],
      E: { pics: [['📖 Turns a website name into an IP address:', ['DNS', 'UDP', 'MAC'], 0], ['🎮 A fast protocol with no resends, for games:', ['UDP', 'TCP', 'FTP'], 0]],
        bank: ['protocol', 'DNS', 'TCP', 'layer'], frames: [['A ___ is a set of rules for communicating.', 'protocol'], ['___ turns names into IP addresses.', 'DNS'], ['___ resends lost data.', 'TCP'], ['A switch works at ___ 2.', 'layer']] }
    }
  }
});
APN.lesson({
  id: '4.3', title: 'The Command Line and SFTP', tagline: 'Reading the prompt, moving around with paths, and connecting securely with SSH and SFTP',
  goal: 'Use command-line basics (the prompt, pwd, ls, cd, absolute and relative paths, options and arguments), and use SSH and SFTP to work on and move files to and from a remote computer securely.',
  learn: [
    { h: 'Why network analysts use the CLI', html: `<p>A <b>command-line interface (CLI)</b> is a text window where you type commands. Network analysts use it because:</p>
      <ul><li>Commands can be saved in scripts to <b>automate</b> repeated work.</li>
      <li>It uses <b>less memory and network bandwidth</b> than a graphical screen, which matters on servers and slow links.</li>
      <li>Many switches, routers and servers have <b>only</b> a CLI.</li></ul>
      <p><b>Read the prompt first.</b> On Linux, <code>student@store-srv:~$</code> means user <b>student</b> on the computer <b>store-srv</b>, in the folder <b>~</b> (the user's home folder). The <b>$</b> means a normal user. The very top of the Linux file system, the <b>root directory</b>, is <b>/</b>. On Windows the prompt looks like <code>C:\\Users\\student&gt;</code>.</p>`,
      scene: { term: { title: 'student@store-srv', prompt: '$', lines: ['student@store-srv:~$ pwd', '/home/student', 'student@store-srv:~$ ls', 'logs  reports', 'student@store-srv:~$ ls -a', '.  ..  .bashrc  logs  reports'] } },
      tip: 'ls -a shows hidden files, whose names start with a dot. The entries . and .. mean "this folder" and "the folder above."' },
    { h: 'Paths and commands', html: `<ul><li><b>pwd</b> prints the working directory (where you are).</li>
      <li><b>ls</b> lists files; <b>cd</b> changes directory.</li>
      <li>An <b>absolute path</b> starts from the root: <code>/var/log</code>. It works from anywhere.</li>
      <li>A <b>relative path</b> starts from where you are: from <code>/home/student</code>, <code>cd logs</code> goes to <code>/home/student/logs</code>. <code>cd ..</code> goes up one folder.</li></ul>
      <p>A command has three parts: the <b>command</b>, <b>options</b> that start with a dash (<code>-a</code>), and <b>arguments</b> that say what to act on (<code>/var/log</code>). In <code>ls -a /var/log</code>, ls is the command, -a is the option and /var/log is the argument. Use <b>help</b> or <b>man ls</b> to read a command's manual.</p>` },
    { h: 'SSH: a secure remote session', html: `<p><b>SSH (Secure Shell)</b> lets you open a CLI on another computer over the network. Everything, including your password, is <b>encrypted</b>. SSH uses <b>port 22</b>.</p>
      <p>The old <b>Telnet</b> protocol (port 23) does the same job but sends everything, including passwords, in <b>plain text</b>. Never use Telnet on a real network.</p>`,
      scene: { term: { title: 'Terminal', prompt: '$', lines: ['student@laptop:~$ ssh analyst@10.40.2.15', 'analyst@10.40.2.15\'s password: ********', 'analyst@store-srv:~$ pwd', '/home/analyst'] } },
      tip: 'Look at the prompt after you connect: it now shows the remote computer\'s name, so your commands run there.' },
    { h: 'SFTP: moving files securely', html: `<p><b>SFTP</b> transfers files over an SSH connection, so it is encrypted and also uses <b>port 22</b>. Plain <b>FTP</b> (port 21) is not encrypted.</p>
      <ul><li>Connect with <code>sftp user@host</code>. The prompt changes to <code>sftp&gt;</code>.</li>
      <li><b>get</b> file <b>downloads</b> from the remote computer to yours.</li>
      <li><b>put</b> file <b>uploads</b> from your computer to the remote computer.</li>
      <li><b>ls</b>, <b>cd</b> and <b>pwd</b> work on the <b>remote</b> side.</li></ul>`,
      scene: { term: { title: 'Terminal', prompt: 'sftp>', lines: ['$ sftp analyst@10.40.2.15', 'Connected to 10.40.2.15.', 'sftp> cd /var/log/pos', 'sftp> get register.log', 'Fetching /var/log/pos/register.log', 'sftp> put report.txt', 'Uploading report.txt to /var/log/pos/report.txt', 'sftp> exit'] } },
      tip: 'Remember it from your own computer\'s point of view: you GET a file from the server, and you PUT a file onto the server.' }
  ],
  vocab: [['CLI', 'command-line interface: a text window where you type commands', 'interfaz de línea de comandos'],
    ['prompt', 'the text before the cursor that shows the user, computer and folder', 'símbolo del sistema (prompt)'],
    ['root directory', 'the top folder of a Linux file system, written /', 'directorio raíz'],
    ['absolute path', 'a path that starts from the root, like /var/log', 'ruta absoluta'],
    ['relative path', 'a path that starts from the folder you are in, like logs', 'ruta relativa'],
    ['option', 'a part of a command that changes how it works, starting with a dash, like -a', 'opción'],
    ['SSH', 'Secure Shell: an encrypted remote command-line session on port 22', 'SSH'],
    ['SFTP', 'secure file transfer over SSH: get downloads, put uploads', 'SFTP']],
  frames: ['The prompt shows that I am ___ on ___ in the folder ___.', 'I would type ___ to ___.', '___ is an absolute/relative path because ___.', 'I would use SFTP instead of FTP because ___.'],
  recap: 'The CLI automates work, uses fewer resources and is the only interface on many devices. Read the prompt: user, computer, folder (~ is home, / is root). pwd shows where you are, ls lists (ls -a shows hidden files), cd moves; absolute paths start with /, relative paths start where you are. SSH (port 22) encrypts remote sessions; Telnet does not. SFTP uses get to download and put to upload.',
  challenges: [
    { t: 'mc', scene: { term: { title: 'Terminal', prompt: '$', lines: ['analyst@web-01:/var/log$ '] } },
      q: 'What does this prompt tell you?', a: ['User web-01 is on the computer analyst in the home folder', 'User analyst is on the computer web-01 in the folder /var/log', 'The computer is running Windows', 'The user is in the root directory'], c: 1,
      why: 'Linux prompts read user@computer:folder$. So the user is analyst, the computer is web-01, and the current folder is /var/log.' },
    { t: 'type', q: 'Which command prints the folder you are currently in? Type the command.', ans: ['pwd'], ph: 'a command',
      near: ['ls', 'ls lists the files. Which command prints the working directory?'], hint: 'print working directory',
      why: 'pwd stands for print working directory. It shows the full path of the folder you are in.' },
    { t: 'sort', q: 'Absolute or relative? Sort each path.', bins: ['Absolute path', 'Relative path'],
      items: [['/var/log', 0], ['logs', 1], ['/home/student/reports', 0], ['../reports', 1], ['/', 0], ['reports/june', 1]],
      why: 'Absolute paths start at the root, so they begin with /. Relative paths start from the current folder, like logs, reports/june or ../reports.' },
    { t: 'mc', q: 'In the command <code>ls -a /etc</code>, what is <code>-a</code>?', a: ['The command', 'An option', 'An argument', 'The prompt'], c: 1,
      why: 'ls is the command, -a is an option (it starts with a dash and changes how ls works), and /etc is the argument (what to list).' },
    { t: 'mc', scene: { term: { title: 'Terminal', prompt: '$', lines: ['student@store-srv:~$ pwd', '/home/student', 'student@store-srv:~$ cd logs', 'student@store-srv:~/logs$ cd ..', 'student@store-srv:~$ cd /var/log'] } },
      q: 'After the last command, what will pwd print?', a: ['/home/student', '/home/student/logs', '/var/log', '/home/student/var/log'], c: 2,
      no: { 3: 'The path starts with /, so it is absolute: it starts from the root, not from the current folder.' },
      why: 'cd /var/log uses an absolute path, so it goes to /var/log no matter where you were. pwd prints /var/log.' },
    { t: 'mc', q: 'Why should network administrators use SSH instead of Telnet to manage switches?', a: ['SSH is faster on old cables', 'SSH encrypts the session, including the password; Telnet sends everything in plain text', 'Telnet only works on Windows', 'SSH does not need a password'], c: 1,
      why: 'Anyone capturing Telnet traffic can read the password. SSH encrypts the whole session on port 22.' },
    { t: 'mc', q: 'An analyst is connected to a server with SFTP and needs to copy the file alerts.csv from the server to the analyst\'s own computer. Which of the following commands should the analyst use?', a: ['put alerts.csv', 'get alerts.csv', 'ls alerts.csv', 'cd alerts.csv'], c: 1,
      no: { 0: 'put uploads from your computer to the server. This file needs to come the other way.' },
      why: 'get downloads a file from the remote host to your computer. put uploads; ls lists; cd changes folders.' },
    { t: 'order', q: 'An analyst needs to download /var/log/pos/register.log from the store server (10.40.2.15) and then upload a report. Put the commands in order.',
      items: ['sftp analyst@10.40.2.15', 'cd /var/log/pos', 'get register.log', 'put report.txt', 'exit'],
      why: 'Connect with SFTP, move to the folder on the server, download the log with get, upload the report with put, and close the session with exit.' },
    { t: 'sort', q: 'Which port does each protocol use?', bins: ['Port 21', 'Port 22', 'Port 23'],
      items: [['SSH', 1], ['SFTP', 1], ['Telnet', 2], ['FTP', 0]],
      why: 'SSH and SFTP both use port 22, because SFTP runs over SSH. Telnet uses port 23 and FTP uses port 21; both send data in plain text.' },
    { t: 'spot', title: 'Review the session', q: 'A new technician typed these commands to collect a log securely and upload a report. Tap every line that is a <b>mistake</b>.',
      lines: ['$ telnet 10.40.2.15', '$ sftp analyst@10.40.2.15', 'sftp> cd /var/log/pos', 'sftp> put register.log   (to download the log)', 'sftp> put report.txt     (to upload the report)', 'sftp> exit'],
      c: [0, 3], hint: 'Look for an insecure protocol and a command that moves a file the wrong way.',
      why: 'Telnet is not encrypted and should never be used; SFTP or SSH should be used instead. To download the log, the command is get register.log, not put.' },
    { t: 'multi', q: 'Why do network analysts use the CLI? Choose all that apply.', a: ['Commands can be saved in scripts to automate tasks', 'It uses less memory and bandwidth than a graphical screen', 'Many routers and switches have only a CLI', 'It makes typing mistakes impossible', 'It works only on Windows computers'], c: [0, 1, 2],
      why: 'Automation, low overhead and devices that have only a CLI are the main reasons. Typing mistakes are still possible, and the CLI works on Linux, Mac, Windows and network devices.' },
    { t: 'mc', q: 'AP-style: A technician is connected to a clinic\'s server with SFTP and is in the folder /home/tech. The error log is /var/log/rx/errors.log. Which commands download the log to the technician\'s computer?',
      a: ['cd /var/log/rx then get errors.log', 'cd /var/log/rx then put errors.log', 'pwd then put errors.log', 'ls errors.log then exit'], c: 0,
      why: 'Move to the log\'s folder on the server with cd /var/log/rx, then download it with get errors.log. (get /var/log/rx/errors.log also works.) put would upload instead.' }
  ],
  teacher: {
    overview: 'Students use the command line like network analysts. They explain why the CLI is used (automation, less overhead, CLI-only devices), read Linux and Windows prompts (user, host, folder, ~ for home, / for root, $ for a normal user), and use pwd, ls, ls -a and cd with absolute and relative paths. They identify the command, options and arguments, and use help and man. They compare SSH (encrypted, port 22) with Telnet (plain text, port 23) and use SFTP (port 22) with get to download and put to upload, while ls, cd and pwd act on the remote side.',
    objectives: ['Explain why network analysts use a CLI.', 'Read a prompt to identify the user, computer and current folder.', 'Navigate with pwd, ls and cd using absolute and relative paths.',
      'Identify the command, options and arguments in a command line.', 'Use SSH and SFTP securely, choosing get or put correctly.'],
    skills: [['Configure', 'use the CLI'], ['Secure', 'choose SSH and SFTP over Telnet and FTP']],
    csta: ['3A-NI-04', '3A-NI-06', '3A-CS-02'], cte: ['5.0', '4.0', '11.0'],
    wida: ['read a prompt aloud with the frame "I am ___ on ___ in the folder ___."', 'explain get and put using the words download, upload, my computer and the server', 'write the commands for a short task in order'],
    warmup: { title: 'Directions without a map', scene: { note: 'A new student asks how to get to the library.\nOne friend says: "Go to the front door, then walk to Room 120."\nAnother says: "From here, go out this door and turn left."\nWhich directions work from anywhere in the school?' },
      prompt: 'Write which set of directions works from anywhere and why.', reveal: 'Directions from a fixed starting point (the front door) work from anywhere, like an absolute path from /. Directions from "here" only work where you are standing, like a relative path.' },
    teach: [
      { kicker: 'The CLI', title: 'Read the prompt', cards: [['user@host', 'Who and which computer'], ['~', 'Home folder'], ['/', 'Root directory'], ['$ or >', 'Linux user / Windows']], note: 'Open a terminal and point to each part of the prompt.' },
      { kicker: 'Moving around', title: 'pwd, ls, cd', cards: [['pwd', 'Where am I?'], ['ls, ls -a', 'List; include hidden files'], ['cd', 'Change folder; cd .. goes up'], ['Paths', 'Absolute /var/log · relative logs']], note: 'Path scavenger hunt in a prepared folder tree.' },
      { kicker: 'Commands', title: 'Command, option, argument', html: '<p><b>ls</b> <b>-a</b> <b>/var/log</b></p><p>command · option (dash) · argument (what to act on)</p><p>Stuck? <b>help</b> or <b>man ls</b></p>', note: 'Have students label three command lines.' },
      { kicker: 'Secure remote', title: 'SSH and SFTP', cards: [['SSH, port 22', 'Encrypted remote session'], ['Telnet, port 23', 'Plain text: never'], ['SFTP get', 'Download to me'], ['SFTP put', 'Upload to the server']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Which command?', items: [['Show where I am', 'pwd'], ['Show hidden files too', 'ls -a'], ['Download backup.zip with SFTP', 'get backup.zip'], ['Open a secure remote session', 'ssh user@host']] },
    misconceptions: ['"get and put are from the server\'s point of view." They are from yours: you get from the server and put onto it.', '"cd var/log and cd /var/log are the same." The first is relative to where you are; the second starts at the root.', '"SFTP and FTP are the same thing." SFTP runs over SSH and is encrypted; FTP is not.'],
    career: 'System administrators and network analysts spend much of their day in the CLI: connecting with SSH, collecting logs with SFTP, and automating tasks with scripts.',
    exit: { scene: { term: { title: 'Terminal', prompt: '$', lines: ['tech@rx-srv:/home/tech$ '] } },
      qs: ['Which computer is the technician on?', 'Write a command that goes to /var/log using an absolute path.', 'With SFTP, which command uploads notes.txt?'], a: 'rx-srv · cd /var/log · put notes.txt.' },
    classwork: {
      A: { title: 'What does it do?', skill: 'Configure', instr: 'Explain what each command does.', cols: ['Command', 'What it does', 'Runs on (local or remote)'],
        rows: [['pwd', 'Prints the current folder', 'Where the prompt is'], ['ls -a', 'Lists files, including hidden ones', 'Where the prompt is'], ['cd ..', 'Moves up one folder', 'Where the prompt is'],
          ['sftp> get sales.csv', 'Downloads sales.csv from the server', 'Copies from remote to local'], ['sftp> put fix.txt', 'Uploads fix.txt to the server', 'Copies from local to remote']] },
      B: { title: 'Collect the evidence', skill: 'Configure', scene: { paper: 'Store server: 10.40.2.15, user analyst\nEvidence: /var/log/pos/register.log\nYour report to upload: incident-notes.txt\nRule: no plain-text protocols.' },
        qs: [['Write the commands, in order, to connect, download the log and upload your report.', 4, 'sftp analyst@10.40.2.15 → cd /var/log/pos → get register.log → put incident-notes.txt → exit. (get /var/log/pos/register.log also works.)'], ['Explain why you used SFTP instead of FTP or Telnet.', 2, 'SFTP runs over SSH, so the password and the files are encrypted. FTP and Telnet send everything, including the password, in plain text.']] },
      C: { title: 'Fix the command', skill: 'Configure', instr: 'Explain what is wrong and write the correct command.',
        items: [['To download report.pdf with SFTP: put report.pdf', 'put uploads. Use get report.pdf.'], ['To manage a switch remotely: telnet 10.0.0.2', 'Telnet is plain text. Use ssh admin@10.0.0.2.'], ['From /home/student, to reach /var/log: cd var/log', 'That is relative and looks for /home/student/var/log. Use cd /var/log.']] },
      D: [
        { q: 'What does ~ mean in a Linux prompt?', a: ['The root directory', 'The user\'s home folder', 'An error', 'A hidden file'], c: 1 },
        { q: 'Which port do SSH and SFTP use?', a: ['21', '22', '23', '80'], c: 1 },
        { q: 'Which path is absolute?', a: ['logs', '../logs', '/var/log', 'reports/june'], c: 2 },
        { q: 'In SFTP, which command downloads a file?', a: ['put', 'get', 'cd', 'pwd'], c: 1 }
      ],
      reflect: ['Why do you think many network devices have only a CLI and no graphical screen? Give two reasons.', 'Answers vary. Look for low memory and processing needs, remote management over slow links, and automation.'],
      E: { pics: [['⬇️ In SFTP, this command downloads a file:', ['get', 'put', 'ls'], 0], ['🔐 An encrypted remote session uses…', ['SSH', 'Telnet', 'FTP'], 0]],
        bank: ['pwd', 'get', 'put', 'SSH'], frames: [['___ shows the folder I am in.', 'pwd'], ['I ___ a file from the server.', 'get'], ['I ___ a file onto the server.', 'put'], ['___ encrypts a remote session.', 'SSH']] }
    }
  }
});
APN.lesson({
  id: '4.4', title: 'Routing Across the Internet', tagline: 'Gateways, NAT, routing tables, metrics, routing protocols and traceroute',
  goal: 'Explain how data leaves a network through the default gateway and NAT, read a routing table and choose the route with the lowest metric, compare routing protocols, and use traceroute to find where a problem starts.',
  learn: [
    { h: 'Leaving the network: gateways, NAT and hops', html: `<p>When a device sends data to an address on a <b>different network</b>, it sends it to its <b>default gateway</b>, the router. From there the data travels from router to router across the internet. Each router-to-router forward is called a <b>hop</b>.</p>
      <p>Most organizations use <b>private</b> addresses inside (like 192.168.x.x or 10.x.x.x). <b>NAT (Network Address Translation)</b> on the router lets many internal devices share <b>one public IP address</b>. It also <b>hides</b> the internal addresses from the outside world.</p>`,
      scene: { paper: 'Register 192.168.20.31 → gateway 192.168.20.1 (NAT) → appears on the internet as 198.51.100.7 → ISP routers → payment processor' },
      tip: 'If a server outside sees every request from a store coming from the same address, that is NAT at work.' },
    { h: 'Routing tables and metrics', html: `<p>Every router has a <b>routing table</b>. Each entry has a <b>destination network and mask</b>, the <b>next hop</b> (the next router to send to), the <b>interface</b> (the router's port) and a <b>metric</b> (the cost of the route).</p>
      <p>When a router knows more than one route to the same network, it uses the route with the <b>lowest metric</b>. Metrics can change when links get congested, fail or change speed. The route <b>0.0.0.0/0</b> is the <b>default route</b>, used when nothing more specific matches.</p>`,
      scene: { table: [['Destination / mask', 'Next hop', 'Interface', 'Metric'], ['10.8.0.0/16', '172.16.0.2', 'G0/1', '20'], ['10.8.0.0/16', '172.16.0.6', 'G0/2', '110'], ['0.0.0.0/0', '203.0.113.1', 'G0/0', '1']] },
      tip: 'A higher metric does not mean more bandwidth. Lower is better: here traffic for 10.8.0.0/16 goes to 172.16.0.2 (metric 20).' },
    { h: 'Static and dynamic routing protocols', html: `<p><b>Static routes</b> are typed in by an administrator and do not change on their own. <b>Dynamic routing protocols</b> let routers share routes and adjust automatically when links fail.</p>`,
      scene: { table: [['Protocol', 'Type', 'How it picks the best route'], ['RIP', 'Distance vector', 'Fewest hops (hop count)'], ['OSPF', 'Link state', 'Lowest cost, based on bandwidth'], ['IS-IS', 'Link state', 'Lowest cost'], ['BGP', 'Path vector', 'Policies between ISPs and large networks']] },
      tip: 'BGP is the protocol that connects the internet\'s big networks (ISPs) to each other. RIP, OSPF and IS-IS work inside one organization.' },
    { h: 'traceroute: find the hop where trouble starts', html: `<p><b>traceroute</b> (Linux and Mac) or <b>tracert</b> (Windows) lists every hop on the path to a destination, with three timing tests for each hop.</p>
      <ul><li>Times that <b>jump</b> at one hop and stay high mean the delay starts on the link into that hop.</li>
      <li>Rows of <b>*</b> mean that hop did not answer; if every row after it is * too, the path stops there.</li>
      <li>Hop 1 is usually your own gateway; the next hops are your ISP; the last hops are near the destination.</li></ul>`,
      scene: { term: { title: 'Command Prompt', lines: ['>tracert 203.0.113.25', ' 1     1 ms     1 ms     1 ms  192.168.20.1', ' 2     9 ms     8 ms     9 ms  198.51.100.1', ' 3    11 ms    10 ms    12 ms  198.51.100.45', ' 4   187 ms   192 ms   201 ms  203.0.113.2', ' 5   190 ms   195 ms   198 ms  203.0.113.9', ' 6   194 ms   199 ms   197 ms  203.0.113.25'] } },
      tip: 'Here the times stay low through hop 3 and jump to about 190 ms at hop 4. The delay starts between hop 3 and hop 4, outside the store\'s network.' }
  ],
  vocab: [['hop', 'one forward from one router to the next', 'salto'],
    ['NAT', 'Network Address Translation: many private addresses share one public address', 'NAT (traducción de direcciones)'],
    ['public IP address', 'an address that can be reached on the internet', 'dirección IP pública'],
    ['next hop', 'the next router a packet is sent to', 'siguiente salto'],
    ['metric', 'the cost of a route; the lowest metric wins', 'métrica'],
    ['default route', 'the route 0.0.0.0/0, used when no other route matches', 'ruta predeterminada'],
    ['dynamic routing', 'routers share routes automatically with a protocol like OSPF or BGP', 'enrutamiento dinámico'],
    ['traceroute', 'a tool that lists each hop to a destination with its time', 'traceroute (tracert)']],
  frames: ['The router will use the route through ___ because its metric (___) is the lowest.', 'NAT lets ___ share ___.', 'The delay starts between hop ___ and hop ___ because ___.', '___ picks routes by ___.'],
  recap: 'Data for another network goes to the default gateway, then hop by hop across the internet. NAT lets many private addresses share one public address and hides them. Routing tables list destination, next hop, interface and metric; the lowest metric wins, and 0.0.0.0/0 is the default route. RIP uses hop count, OSPF and IS-IS use cost, BGP routes by policy between ISPs. traceroute shows where delay starts or replies stop.',
  challenges: [
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>tracert 203.0.113.25', ' 1     1 ms     1 ms     1 ms  192.168.20.1', ' 2     9 ms     8 ms     9 ms  198.51.100.1', ' 3    11 ms    10 ms    12 ms  198.51.100.45', ' 4   187 ms   192 ms   201 ms  203.0.113.2', ' 5   190 ms   195 ms   198 ms  203.0.113.9', ' 6   194 ms   199 ms   197 ms  203.0.113.25'] } },
      q: 'Based on the output, between which of the following points does the delay begin?', a: ['Between the store computer and hop 1', 'Between hop 2 and hop 3', 'Between hop 3 and hop 4', 'Between hop 5 and hop 6'], c: 2,
      why: 'Times stay near 1 to 12 ms through hop 3, then jump to about 190 ms at hop 4 and stay high. The delay starts on the link into hop 4.' },
    { t: 'mc', q: 'In the same traceroute, which of the following best describes the device at hop 1 (192.168.20.1)?', a: ['The payment processor\'s server', 'The store\'s default gateway', 'A DNS server at the ISP', 'The store computer itself'], c: 1,
      why: 'The first hop is the first router the traffic reaches: the store\'s default gateway. Its private 192.168.x.x address shows it is inside the store.' },
    { t: 'mc', q: 'Store devices use private 192.168.20.x addresses, but the payment processor sees every store request coming from 198.51.100.7. Which of the following best explains this?', a: ['DHCP assigned the payment processor\'s address to the store', 'The store router uses NAT to share one public address', 'DNS translated the private addresses into a domain name', 'ARP replaced the IP addresses with MAC addresses'], c: 1,
      why: 'NAT lets many internal devices share one public IP address and hides the internal addresses from the outside.' },
    { t: 'mc', scene: { table: [['Destination / mask', 'Next hop', 'Interface', 'Metric'], ['10.8.0.0/16', '172.16.0.2', 'G0/1', '20'], ['10.8.0.0/16', '172.16.0.6', 'G0/2', '110'], ['0.0.0.0/0', '203.0.113.1', 'G0/0', '1']] },
      q: 'A packet arrives for 10.8.4.20. Which next hop does the router use?', a: ['172.16.0.2, because metric 20 is the lowest for that network', '172.16.0.6, because metric 110 is larger', '203.0.113.1, because the default route has metric 1', 'Both routes equally'], c: 0,
      no: { 2: 'The default route is used only when no more specific route matches. 10.8.4.20 is in 10.8.0.0/16, which has its own routes.' },
      why: '10.8.4.20 is in 10.8.0.0/16. Two routes match; the router picks the lower metric, 20, through 172.16.0.2.' },
    { t: 'mc', scene: { table: [['Destination / mask', 'Next hop', 'Interface', 'Metric'], ['10.8.0.0/16', '172.16.0.2', 'G0/1', '20'], ['10.8.0.0/16', '172.16.0.6', 'G0/2', '110'], ['0.0.0.0/0', '203.0.113.1', 'G0/0', '1']] },
      q: 'Using the same table, a packet arrives for 8.8.8.8. Where does it go?', a: ['172.16.0.2', '172.16.0.6', '203.0.113.1, using the default route', 'It is dropped'], c: 2,
      why: '8.8.8.8 is not in 10.8.0.0/16, so neither specific route matches. The default route 0.0.0.0/0 sends it to 203.0.113.1, toward the internet.' },
    { t: 'sort', q: 'Match each routing protocol to how it chooses routes.', bins: ['RIP', 'OSPF', 'BGP'],
      items: [['Counts the number of hops', 0], ['Uses a cost based on link bandwidth', 1], ['Uses policies to route between ISPs', 2], ['A distance vector protocol', 0], ['A link state protocol used inside an organization', 1], ['Connects the large networks that make up the internet', 2]],
      why: 'RIP is distance vector and uses hop count. OSPF is link state and uses a bandwidth-based cost. BGP is path vector and routes by policy between ISPs.' },
    { t: 'type', q: 'A router learns two routes to the same network: one with a metric of 30 and one with a metric of 90. Which metric will it use? Type the number.', ans: ['30'], ph: 'a number',
      near: ['90', 'A higher metric means a higher cost. Routers choose the lowest.'], hint: 'Lowest wins.',
      why: 'Routers prefer the route with the lowest metric (cost). The route with metric 30 is used; the metric 90 route is a backup.' },
    { t: 'mc', scene: { term: { title: 'Terminal', lines: ['$ traceroute 203.0.113.80', ' 1  10.0.0.1      1.2 ms   1.1 ms   1.3 ms', ' 2  198.51.100.9  8.4 ms   8.1 ms   8.9 ms', ' 3  * * *', ' 4  * * *', ' 5  * * *'] } },
      q: 'What does this output show?', a: ['The path is fine; stars mean fast replies', 'Replies stop after hop 2, so the path breaks at or after the ISP router at hop 2', 'The problem is the computer\'s own network card', 'The destination answered on hop 5'], c: 1,
      why: 'Rows of * mean no reply. Hops 1 and 2 answer, and nothing after them does, so the path stops at or right after hop 2. The local network (hop 1) is fine.' },
    { t: 'multi', q: 'Which statements about NAT are true? Choose all that apply.', a: ['It lets many devices share one public IP address', 'It hides internal addresses from outside networks', 'It runs on the router at the edge of the network', 'It gives every device its own public IP address', 'It encrypts all internet traffic'], c: [0, 1, 2],
      why: 'NAT on the edge router translates many private addresses to one public address, which also hides the internal addresses. It does not hand out public addresses to each device, and it does not encrypt anything.' },
    { t: 'order', q: 'A laptop at school opens a website on another continent. Put the steps in order.',
      items: ['The laptop sees the destination is on a different network', 'It sends the packet to its default gateway', 'The school router uses NAT to swap in its public address', 'Routers across the internet forward the packet hop by hop, each choosing the lowest-metric route', 'The packet reaches the web server\'s network'],
      why: 'The laptop picks the gateway for another network, the edge router translates the address with NAT, and then each router along the way forwards the packet to the next hop using its routing table.' },
    { t: 'spot', title: 'Check the explanation', q: 'A student wrote these notes about routing. Tap every note that is <b>wrong</b>.',
      lines: ['A hop is one forward from one router to the next.', 'The route with the highest metric is chosen because it has more bandwidth.', '0.0.0.0/0 is the default route, used when nothing else matches.', 'RIP chooses routes by bandwidth cost.', 'Static routes are typed in by an administrator.', 'traceroute shows each hop and how long it takes.'],
      c: [1, 3], hint: 'Check which metric wins, and what RIP counts.',
      why: 'The lowest metric wins, and a metric is a cost, not bandwidth. RIP counts hops; OSPF uses a bandwidth-based cost.' },
    { t: 'mc', q: 'AP-style: Customers at a store report that card payments take more than 10 seconds. A traceroute to the payment processor shows 1 to 12 ms for hops 1 to 3 (the store gateway and the ISP), then about 190 ms from hop 4 onward. Which conclusion is best supported?',
      a: ['The store\'s internal network is causing the delay', 'The delay starts past the store\'s network, between the ISP and the payment processor\'s network, so the store should report it to its ISP or the processor', 'The registers need new network cards', 'The store should restart every register'], c: 1,
      why: 'The store\'s own gateway and the first ISP hops are fast. The jump at hop 4 is outside the store\'s network, so the store should report the hop and timing to whoever owns it.' }
  ],
  teacher: {
    overview: 'Students follow data across the internet. They explain that traffic for another network goes to the default gateway and then hop by hop between routers, and that NAT lets many private addresses share one public address and hides internal addresses. They read routing table entries (destination and mask, next hop, interface, metric), choose the lowest-metric route, use the default route 0.0.0.0/0, compare static and dynamic routing, and match RIP (hop count), OSPF and IS-IS (link state, cost) and BGP (policy between ISPs). They read traceroute and tracert output to find where delay starts or replies stop and who owns that hop.',
    objectives: ['Explain the role of the default gateway and hops in reaching another network.', 'Explain how NAT lets many devices share one public IP address.', 'Read a routing table and choose a route using the lowest metric and the default route.',
      'Compare RIP, OSPF, IS-IS and BGP.', 'Use traceroute output to find where a delay or failure starts.'],
    skills: [['Analyze', 'read routing tables and traceroute'], ['Explain', 'describe NAT and routing protocols']],
    csta: ['3A-NI-04', '3B-NI-03', '3A-CS-02'], cte: ['5.0', '4.0', '11.0'],
    wida: ['explain a route choice with the frame "The router will use ___ because ___."', 'describe a traceroute using the words hop, delay and jump', 'write a short report that names where a delay starts'],
    warmup: { title: 'Road trip', scene: { note: 'You drive from your school to a stadium 300 miles away.\nThe map app shows two routes:\nRoute A: 5 hours. Route B: 7 hours.\nWhich would you take? What could make the app change its mind?' },
      prompt: 'Pick a route and name two things that could change the choice.', reveal: 'You pick the route with the lowest cost (time). Traffic jams or a closed road change the costs. Routers do the same with metrics, and routing protocols update them when links get congested or fail.' },
    teach: [
      { kicker: 'Leaving home', title: 'Gateway, NAT, hops', cards: [['Different network', 'Send to the default gateway'], ['NAT', 'Many private → one public address'], ['Hides', 'Internal addresses stay private'], ['Hop', 'One router-to-router forward']], note: 'Ask: what address does a website see when you visit from school?' },
      { kicker: 'Routing tables', title: 'Lowest metric wins', html: '<p>10.8.0.0/16 via 172.16.0.2 · metric <b>20</b> ✔</p><p>10.8.0.0/16 via 172.16.0.6 · metric 110</p><p>0.0.0.0/0 via 203.0.113.1 · default route</p>', note: 'Stress: metric is a cost, not bandwidth.' },
      { kicker: 'Protocols', title: 'Static and dynamic', cards: [['Static', 'Typed in; does not adapt'], ['RIP', 'Hop count'], ['OSPF, IS-IS', 'Link state, cost'], ['BGP', 'Policy between ISPs']], note: 'Match scenarios to protocols.' },
      { kicker: 'traceroute', title: 'Find the jump', cards: [['Each row', 'One hop, three times'], ['Jump that stays', 'Delay starts on that link'], ['* * *', 'No reply'], ['Who owns it?', 'Us, the ISP or the destination']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Read the route', items: [['Two routes: metric 15 and 40', 'Metric 15'], ['Destination matches no route but 0.0.0.0/0', 'Default route'], ['traceroute: 2 ms, 9 ms, 10 ms, 160 ms, 165 ms', 'Delay starts between hop 3 and hop 4'], ['Routes between ISPs by policy', 'BGP']] },
    misconceptions: ['"A higher metric is better." The lowest metric (cost) wins.', '"The default route is always used first." It is used only when nothing more specific matches.', '"A slow traceroute hop is always our problem." Check who owns the hop: our network, the ISP or the destination.'],
    career: 'Network engineers at ISPs and large companies configure routing protocols like OSPF and BGP. NOC analysts use traceroute daily to find where outages start and who must fix them.',
    exit: { scene: { table: [['Destination', 'Next hop', 'Metric'], ['10.50.0.0/16', '172.20.0.1', '45'], ['10.50.0.0/16', '172.20.0.5', '12'], ['0.0.0.0/0', '198.51.100.1', '1']] },
      qs: ['Which next hop is used for 10.50.3.3?', 'Which next hop is used for 1.1.1.1?', 'What does NAT do?'], a: '172.20.0.5 (metric 12) · 198.51.100.1 (default route) · lets many private addresses share one public address and hides them.' },
    classwork: {
      A: { title: 'Choose the route', skill: 'Analyze', instr: 'Routing table: 10.8.0.0/16 via 172.16.0.2 (metric 20); 10.8.0.0/16 via 172.16.0.6 (metric 110); 192.168.40.0/24 via 172.16.0.10 (metric 5); 0.0.0.0/0 via 203.0.113.1 (metric 1).', cols: ['Destination', 'Next hop', 'Why'],
        rows: [['10.8.9.1', '172.16.0.2', 'Matches 10.8.0.0/16; metric 20 is lower than 110'], ['192.168.40.77', '172.16.0.10', 'Matches 192.168.40.0/24'], ['8.8.4.4', '203.0.113.1', 'No specific match, so the default route'],
          ['10.8.200.5 (after the 172.16.0.2 link fails)', '172.16.0.6', 'The backup route (metric 110) is the only one left'], ['192.168.41.5', '203.0.113.1', 'Not in 192.168.40.0/24, so the default route']] },
      B: { title: 'A payment\'s journey', skill: 'Analyze', scene: { term: { title: 'Command Prompt', lines: ['>tracert pay.example-processor.com', ' 1     1 ms     1 ms     2 ms  192.168.20.1', ' 2     8 ms     9 ms     8 ms  198.51.100.1', ' 3   210 ms   205 ms   215 ms  198.51.100.45', ' 4   212 ms   208 ms   214 ms  203.0.113.2', ' 5   209 ms   211 ms   213 ms  203.0.113.25'] } },
        qs: [['Where does the delay start? Use the output.', 2, 'Between hop 2 and hop 3: times jump from about 8 ms to about 210 ms at hop 3 (198.51.100.45) and stay high.'], ['Who most likely owns the hop where the delay starts, and who should the store contact?', 2, 'Hop 3 is inside the ISP\'s network (198.51.100.x, after the store gateway), so the store should contact its ISP with this output.'], ['Explain why the processor sees the store as one address.', 2, 'The store router uses NAT, so every register\'s private address is translated to the store\'s single public address.']] },
      C: { title: 'Correct the statement', skill: 'Explain', instr: 'Each statement is wrong. Correct it.',
        items: [['"Routers choose the highest metric."', 'Routers choose the lowest metric (the lowest cost).'], ['"BGP is used inside a small office to count hops."', 'BGP routes between ISPs by policy; RIP counts hops.'], ['"NAT gives each laptop its own public address."', 'NAT lets many laptops share one public address.']] },
      D: [
        { q: 'Which route does a router prefer?', a: ['Highest metric', 'Lowest metric', 'Newest route', 'Longest route'], c: 1 },
        { q: 'What is 0.0.0.0/0?', a: ['A broadcast address', 'The default route', 'A private network', 'A MAC address'], c: 1 },
        { q: 'Which protocol uses hop count?', a: ['RIP', 'OSPF', 'BGP', 'IS-IS'], c: 0 },
        { q: 'In traceroute output, what does * * * mean?', a: ['A very fast reply', 'No reply from that hop', 'The destination was reached', 'A NAT address'], c: 1 }
      ],
      reflect: ['Think about how a map app reroutes you around traffic. How is that like dynamic routing? How is it different?', 'Answers vary. Look for lowest cost, updates when conditions change, and one difference (for example, routers share routes with each other automatically).'],
      E: { pics: [['🦘 One forward from router to router is a…', ['hop', 'port', 'frame'], 0], ['🏷️ Many private addresses share one public address with…', ['NAT', 'DNS', 'SSH'], 0]],
        bank: ['hop', 'metric', 'NAT', 'traceroute'], frames: [['The lowest ___ wins.', 'metric'], ['___ shows every hop on the path.', 'traceroute'], ['___ hides internal addresses.', 'NAT'], ['Each router-to-router forward is a ___.', 'hop']] }
    }
  }
});
APN.lesson({
  id: '4.5', title: 'Monitoring and Defending a Large Network', tagline: 'Threats from inside and out, choosing controls, IDS and IPS, and configuring VLANs',
  goal: 'Connect threats like user misuse, physical access and lateral movement to their impacts, choose cost-effective controls by likelihood and impact, read IDS and IPS alerts, and configure and verify VLANs on a switch.',
  learn: [
    { h: 'Threats and their impacts', html: `<p>Large networks face threats from the inside as well as the outside:</p>
      <ul><li><b>User misuse</b> (sharing passwords, installing unapproved software, mishandling data) leads to <b>unauthorized access, data exposure and disruption</b>.</li>
      <li><b>Physical threats</b>, like <b>tailgating</b> (following someone through a secure door) and theft, lead to <b>device access, stolen equipment and tampering</b>.</li>
      <li><b>Lateral movement</b>, an attacker moving from one compromised device to others, leads to <b>widespread compromise, outages and lost administrator control</b>.</li></ul>`,
      tip: 'On the exam, match each impact to the threat that caused it. "A stolen laptop" is physical; "an attacker who spread from a guest device to the servers" is lateral movement.' },
    { h: 'Choosing controls', html: `<p>No organization can stop everything, so it ranks risks by <b>likelihood × impact</b> and picks controls that are <b>cost-effective</b> and <b>scale</b> as it grows.</p>`,
      scene: { table: [['Kind of control', 'Examples'], ['Policies', 'Acceptable use policy (AUP), password and access rules, data handling rules'], ['Physical', 'Fencing, cameras, card readers, access-control vestibules (two-door entries), locked cabinets, cable locks, staff training'], ['Technical', 'Account lockout, least privilege, segmentation, firewalls, monitoring']] },
      tip: 'A $50 cable lock that protects every laptop in a classroom may beat a $50,000 system that protects one rarely used room. Weigh cost against risk.' },
    { h: 'IDS and IPS', html: `<p>An <b>intrusion detection system (IDS)</b> watches traffic and <b>alerts</b>. An <b>intrusion prevention system (IPS)</b> sits <b>inline</b> and <b>blocks</b> the traffic it detects.</p>
      <p>Signs to look for in their logs:</p>
      <ul><li><b>Threat signs:</b> many failed logins, activity after hours, connections to known malicious addresses, attack <b>signatures</b>, port <b>scans</b>.</li>
      <li><b>Performance signs:</b> traffic spikes, drops and timeouts, protocol misuse, failed connections.</li></ul>
      <p>For any log entry, ask two questions: <b>Is this a threat or a performance problem?</b> and <b>What should happen next?</b></p>`,
      scene: { log: ['02:10:33  ALERT  Port scan            src=10.30.9.44  targets=10.30.2.0/24', '02:14:07  ALERT  Failed logins x212   src=10.30.9.44  dst=10.30.2.10', '02:19:51  ALERT  Login success        user=svc_backup  src=10.30.9.44'] } },
    { h: 'Configuring VLANs', html: `<p>To separate a flat network with VLANs:</p>
      <ol><li><b>Plan</b> the VLANs (for example, 10 Registers, 20 Staff, 30 Guest).</li>
      <li><b>Create</b> each VLAN and give it an <b>ID</b> and a <b>name</b>.</li>
      <li><b>Assign ports</b>: <b>access ports</b> carry one VLAN to an end device; <b>trunk ports</b> carry many VLANs between switches or to the router.</li>
      <li><b>Verify</b> with <code>show vlan brief</code>, and with ping and traceroute within and between VLANs.</li></ol>`,
      scene: { term: { title: 'Switch CLI', lines: ['Switch(config)# vlan 10', 'Switch(config-vlan)# name REGISTERS', 'Switch(config)# interface range fa0/1-8', 'Switch(config-if-range)# switchport mode access', 'Switch(config-if-range)# switchport access vlan 10', 'Switch(config)# interface gi0/1', 'Switch(config-if)# switchport mode trunk', 'Switch# show vlan brief'] } } }
  ],
  vocab: [['tailgating', 'following an authorized person through a secure door without using your own access', 'colarse (tailgating)'],
    ['lateral movement', 'an attacker spreading from one compromised device to others', 'movimiento lateral'],
    ['acceptable use policy (AUP)', 'rules that say how people may use the organization\'s technology', 'política de uso aceptable'],
    ['access-control vestibule', 'a small space with two doors where only one opens at a time, to stop tailgating', 'vestíbulo de control de acceso'],
    ['IDS', 'intrusion detection system: watches traffic and alerts', 'sistema de detección de intrusos'],
    ['IPS', 'intrusion prevention system: sits inline and blocks attacks', 'sistema de prevención de intrusos'],
    ['access port', 'a switch port that carries one VLAN to an end device', 'puerto de acceso'],
    ['trunk port', 'a switch port that carries many VLANs between switches or to a router', 'puerto troncal']],
  frames: ['The impact ___ was caused by ___.', 'I would choose ___ because it is likely/high-impact and ___.', 'This log entry is a threat/performance sign because ___.', 'Port ___ should be an access/trunk port because ___.'],
  recap: 'User misuse causes unauthorized access, exposure and disruption; physical threats cause device access, theft and tampering; lateral movement causes widespread compromise and outages. Rank risks by likelihood × impact and choose cost-effective, scalable policy, physical and technical controls. An IDS alerts; an IPS blocks. Configure VLANs: plan, create with ID and name, assign access and trunk ports, verify.',
  challenges: [
    { t: 'sort', q: 'Match each impact to the threat that most likely caused it.', bins: ['User misuse', 'Physical threat', 'Lateral movement'],
      items: [['An employee emails a customer list to a personal account', 0], ['A visitor follows staff through a badge door and takes a laptop', 1], ['Malware spreads from a guest tablet to every server', 2], ['A worker installs unapproved software that slows the network', 0], ['Someone plugs a device into a switch in an unlocked closet', 1], ['An attacker who got into one PC takes over the domain admin account', 2]],
      why: 'Misuse comes from people with access doing the wrong thing. Physical threats need someone to be in the building or near the equipment. Lateral movement is an attacker spreading inside the network.' },
    { t: 'sort', q: 'What kind of control is each one?', bins: ['Policy', 'Physical', 'Technical'],
      items: [['An acceptable use policy everyone signs', 0], ['A card reader on the server room door', 1], ['Locking an account after 5 failed logins', 2], ['Rules for how customer data is handled', 0], ['Cable locks on classroom laptops', 1], ['Segmenting the network with VLANs', 2]],
      why: 'Policies are written rules. Physical controls protect places and equipment. Technical controls are built into the systems.' },
    { t: 'mc', q: 'An IDS alerts every time a known malicious IP address connects to the store\'s server, but the connections still succeed. Which change would stop these connections automatically?', a: ['Adding a second IDS sensor', 'Deploying an inline IPS that blocks the address', 'Increasing the log retention period', 'Moving the server to a mesh topology'], c: 1,
      why: 'An IDS only alerts. An IPS sits inline and blocks matching traffic automatically.' },
    { t: 'mc', scene: { log: ['02:14:07  ALERT  Failed logins x212   src=10.30.9.44  dst=10.30.2.10', '02:19:51  ALERT  Login success        user=svc_backup  src=10.30.9.44'] },
      q: 'Which of the following best describes these two entries together?', a: ['A successful automated password-guessing attack', 'A routine scheduled backup', 'A network congestion problem', 'A failed DHCP lease renewal'], c: 0,
      why: 'Hundreds of failed logins from one source followed by a success on the same source is the signature of a brute-force attack that worked. An account lockout policy would have stopped it.' },
    { t: 'spot', title: 'Threat or performance?', q: 'Tap every log entry that is a <b>threat sign</b> (not just a performance problem).',
      lines: ['03:12  Login from 185.220.101.4 (on the known malicious list)', '09:30  Web server response time 3 s (normal 0.2 s) during a sale', '23:48  Payroll database accessed by an intern\'s account (after hours)', '10:05  Interface gi0/2: 4% packets dropped', '01:20  Port scan from 10.30.9.44 across the server subnet', '14:00  VoIP calls: jitter high during a video meeting'],
      c: [0, 2, 4], hint: 'Threat signs: malicious addresses, after-hours access, scans, many failed logins.',
      why: 'A known malicious address, after-hours access by an account that should not need it, and a port scan are threat signs. Slow responses, dropped packets and jitter are performance signs.' },
    { t: 'mc', q: 'A warehouse has had three laptops stolen from an unlocked break room this year. Which control is the most cost-effective first step?', a: ['A $40,000 facial recognition system for the whole building', 'Cable locks and a lock on the break room door', 'A new firewall', 'A longer Wi-Fi password'], c: 1,
      why: 'The threat is likely (it keeps happening) and physical. Cable locks and a door lock address it directly for little money. A firewall or Wi-Fi password does not stop someone carrying a laptop out.' },
    { t: 'mc', q: 'People keep following employees through the secure entrance without badging in. Which control is designed to stop this?', a: ['An access-control vestibule', 'An acceptable use policy for email', 'A trunk port', 'A stronger Wi-Fi password'], c: 0,
      why: 'Following someone through a door is tailgating. An access-control vestibule has two doors, and only one opens at a time, so each person must badge in.' },
    { t: 'order', q: 'Put the steps for configuring VLANs on a switch in order.',
      items: ['Plan the VLANs and which devices go in each', 'Create each VLAN with an ID and a name', 'Set the ports for end devices as access ports in the right VLAN', 'Set the link to the router or other switch as a trunk port', 'Verify with show vlan brief, ping and traceroute'],
      why: 'Plan first, create the VLANs, assign access ports for devices, set the trunk for the uplink that carries every VLAN, and verify last.' },
    { t: 'sort', q: 'Access port or trunk port?', bins: ['Access port', 'Trunk port'],
      items: [['The port a register plugs into', 0], ['The link between two switches that carries VLANs 10, 20 and 30', 1], ['The port a staff laptop plugs into', 0], ['The uplink to the router that routes between VLANs', 1], ['The port for a security camera', 0]],
      why: 'Access ports connect one end device to one VLAN. Trunk ports carry many VLANs between switches or to the router.' },
    { t: 'type', q: 'Which system watches network traffic and only sends alerts, without blocking anything? Type its three-letter name.', ans: ['ids', 'IDS', 'intrusion detection system'], ph: '3 letters',
      near: ['ips', 'An IPS blocks. Which one only detects and alerts?'], hint: 'intrusion ___ system',
      why: 'An intrusion detection system (IDS) detects and alerts. An intrusion prevention system (IPS) sits inline and blocks.' },
    { t: 'multi', q: 'A grocery store\'s registers, staff laptops and customer Wi-Fi are all on one flat network. Which changes would limit lateral movement? Choose all that apply.', a: ['Put registers, staff and guests in separate VLANs', 'Add firewall rules that deny guest traffic to the register VLAN', 'Use an IPS to block known attack traffic', 'Give everyone the same administrator password', 'Turn off all logging to save space'], c: [0, 1, 2],
      why: 'Segmentation, rules between segments and an IPS all make it harder for an attacker to spread. Shared admin passwords make spreading easier, and turning off logs hides attacks.' },
    { t: 'mc', q: 'AP-style: A distribution center\'s IDS shows a port scan and then hundreds of failed logins, all from 10.30.9.44, a device on the guest Wi-Fi, against the inventory database server. Which control would most directly have prevented the guest device from reaching the database?',
      a: ['Firewall rules that block traffic from the guest VLAN to the server VLAN', 'A longer DHCP lease time on the guest network', 'A faster internet connection', 'Moving the alerts to a separate log file'], c: 0,
      why: 'The source is in the guest segment. Segmentation with rules that deny guest-to-server traffic stops the attack at its source, before any login attempt reaches the database.' }
  ],
  teacher: {
    overview: 'Students defend a large network from the inside out. They connect user misuse, physical threats (tailgating, theft) and lateral movement to their impacts, rank risks by likelihood times impact, and choose cost-effective, scalable policy (AUP, password and access, data handling), physical (fencing, cameras, card readers, vestibules, locked cabinets, cable locks, training) and technical (lockout, least privilege, segmentation, firewalls, monitoring) controls. They compare an IDS (alerts) with an IPS (blocks), sort log entries into threat and performance signs, and configure VLANs: plan, create with ID and name, assign access and trunk ports, and verify with show vlan brief, ping and traceroute.',
    objectives: ['Match impacts to user misuse, physical threats and lateral movement.', 'Choose cost-effective controls using likelihood times impact.', 'Classify controls as policy, physical or technical.',
      'Compare an IDS and an IPS and read their alerts for threat and performance signs.', 'Describe the steps to configure and verify VLANs, including access and trunk ports.'],
    skills: [['Secure', 'choose controls'], ['Analyze', 'read IDS and IPS logs'], ['Configure', 'set up VLANs']],
    csta: ['3A-NI-05', '3A-NI-06', '3B-NI-04'], cte: ['5.0', '6.0', '11.0'],
    wida: ['match an impact to a threat with the frame "___ was caused by ___."', 'justify a control using the words likely, impact and cost', 'write the VLAN steps in order with first, next and last'],
    warmup: { title: 'Locks and lunch money', scene: { note: 'Your school has $1,000 for security this year.\nProblems: phones stolen from the gym, a door that is always propped open,\nand one hacked teacher email last year.\nHow would you spend the money?' },
      prompt: 'Split the $1,000 and explain your choices to a partner.', reveal: 'Security teams rank problems by how likely they are and how bad they would be, then pick the cheapest controls that work. That is likelihood times impact.' },
    teach: [
      { kicker: 'Threats', title: 'Impact → source', cards: [['User misuse', 'Unauthorized access, exposure, disruption'], ['Physical', 'Device access, theft, tampering'], ['Lateral movement', 'Widespread compromise, outages, lost admin control']], note: 'Pairs match impact cards to sources.' },
      { kicker: 'Controls', title: 'Likelihood × impact', cards: [['Policy', 'AUP, passwords, data handling'], ['Physical', 'Card readers, vestibules, cable locks, training'], ['Technical', 'Lockout, least privilege, VLANs, firewalls, monitoring'], ['Choose', 'Cost-effective and scalable']], note: 'Rank controls for a fictional warehouse.' },
      { kicker: 'Monitoring', title: 'IDS alerts, IPS blocks', cards: [['Threat signs', 'Failed logins, after hours, bad IPs, scans'], ['Performance signs', 'Spikes, drops, timeouts'], ['IDS', 'Detects and alerts'], ['IPS', 'Inline; blocks']], note: 'Ask the two questions: threat or performance? what next?' },
      { kicker: 'VLANs', title: 'Plan, create, assign, verify', html: '<p>vlan 10 · name REGISTERS</p><p>Access ports → one VLAN, end devices · Trunk → many VLANs, uplinks</p><p>Verify: <b>show vlan brief</b>, ping, traceroute</p>', note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Name it', items: [['Visitor follows staff through a door', 'Tailgating (physical); vestibule'], ['212 failed logins then success', 'Brute force; account lockout'], ['Watches and alerts only', 'IDS'], ['Switch-to-router link carrying 3 VLANs', 'Trunk port']] },
    misconceptions: ['"An IDS stops attacks." It only alerts; an IPS blocks.', '"The most expensive control is the best." Pick the control that fits the likelihood and impact at a reasonable cost.', '"Every port on a VLAN switch is a trunk." End devices use access ports; only uplinks are trunks.'],
    career: 'SOC analysts monitor IDS and IPS alerts around the clock. Physical security specialists and network administrators work together on controls like card readers, cameras and VLANs.',
    exit: { scene: { log: ['22:41  ALERT  Login to HR server by account "temp-intern" (after hours)', '22:44  ALERT  12 GB transfer from HR server to 203.0.113.77'] },
      qs: ['Threat or performance sign?', 'Which device would have blocked the transfer automatically: IDS or IPS?', 'Name one policy control that applies.'], a: 'Threat (after-hours access and a large transfer out) · IPS · an access policy (least privilege for temporary accounts), data handling rules or an AUP.' },
    classwork: {
      A: { title: 'Choose a control', skill: 'Secure', instr: 'Name the kind of threat and one control that fits. Explain why.', cols: ['Problem', 'Threat type', 'Control and reason'],
        rows: [['Staff share one login for the point-of-sale system', 'User misuse', 'Password and access policy with unique accounts, so actions can be traced'], ['A visitor walks into the server room', 'Physical', 'Card reader and locked door: only authorized staff enter'], ['Malware spread from one PC to 40 others', 'Lateral movement', 'Segmentation and least privilege limit how far it spreads'],
          ['Laptops disappear from a classroom cart', 'Physical', 'Cable locks or a locked cart: cheap and directly stops theft'], ['Hundreds of failed logins on the VPN', 'Outside attack (brute force)', 'Account lockout and MFA stop password guessing']] },
      B: { title: 'Harden the grocery store', skill: 'Configure', scene: { table: [['Device', 'Ports'], ['8 registers', 'fa0/1 to fa0/8'], ['6 staff laptops', 'fa0/9 to fa0/14'], ['Customer Wi-Fi WAP', 'fa0/15'], ['Uplink to router', 'gi0/1']] },
        qs: [['Describe a VLAN plan with IDs and names for this switch.', 2, 'VLAN 10 REGISTERS (fa0/1 to fa0/8), VLAN 20 STAFF (fa0/9 to fa0/14), VLAN 30 GUEST (fa0/15).'], ['Which ports are access ports and which is a trunk? Explain.', 2, 'fa0/1 to fa0/15 are access ports, each carrying one VLAN to a device. gi0/1 is a trunk because it carries all three VLANs to the router.'], ['How would you verify the configuration?', 2, 'show vlan brief to check port assignments; ping within a VLAN (should work) and from guest to register VLAN (should fail if rules deny it); traceroute between VLANs through the router.']] },
      C: { title: 'Read the alerts', skill: 'Analyze', instr: 'Decide whether each entry is a threat sign or a performance sign, and what should happen next.',
        items: [['Port scan from a guest device across the server subnet', 'Threat. Block the device (IPS or firewall) and check the guest segment rules.'], ['Packet drops on the uplink at 4% during peak hours', 'Performance. Check the link\'s capacity and errors; consider upgrading or balancing traffic.'], ['Login from a known malicious IP address', 'Threat. Block the address, reset the account\'s password and check what it accessed.']] },
      D: [
        { q: 'Which system blocks attacks inline?', a: ['IDS', 'IPS', 'DHCP', 'DNS'], c: 1 },
        { q: 'Following someone through a secure door is called…', a: ['Phishing', 'Tailgating', 'Scanning', 'Spoofing'], c: 1 },
        { q: 'Which is a technical control?', a: ['An acceptable use policy', 'A cable lock', 'Account lockout', 'Security training'], c: 2 },
        { q: 'Which port carries many VLANs to the router?', a: ['Access port', 'Trunk port', 'Console port', 'Guest port'], c: 1 }
      ],
      reflect: ['Which control from this lesson would help your school the most for the least money? Explain using likelihood and impact.', 'Answers vary. Look for a specific control tied to a likely, high-impact problem and its low cost.'],
      E: { pics: [['🚨 This watches traffic and sends alerts:', ['IDS', 'UPS', 'VLAN'], 0], ['🚪 Following someone through a locked door is…', ['tailgating', 'routing', 'pinging'], 0]],
        bank: ['IDS', 'IPS', 'VLAN', 'trunk'], frames: [['An ___ sends alerts.', 'IDS'], ['An ___ blocks attacks.', 'IPS'], ['A ___ separates devices on a switch.', 'VLAN'], ['A ___ port carries many VLANs.', 'trunk']] }
    }
  }
});
APN.lesson({
  id: '4.6', title: 'IPv6 and Reliable Networks', tagline: 'Why the internet needs IPv6, how to write IPv6 addresses, and how to keep a network available as it grows',
  goal: 'Explain why IPv6 is needed, describe an IPv6 address, compress and expand IPv6 addresses correctly, and choose redundancy, monitoring, security and update practices that keep a growing network available.',
  learn: [
    { h: 'Why IPv6?', html: `<p>IPv4 addresses are 32 bits long, so there are about <b>4.3 billion</b> of them (2<sup>32</sup>). With phones, laptops, game consoles, cars and smart devices, the world ran short years ago. NAT helped stretch IPv4, but the long-term answer is <b>IPv6</b>.</p>
      <ul><li>IPv6 addresses are <b>128 bits</b> long, so there are 2<sup>128</sup> addresses: enough for every device for the foreseeable future.</li>
      <li>An IPv6 address is written as <b>8 groups of 4 hexadecimal digits</b> (called <b>hextets</b>), separated by <b>colons</b>.</li>
      <li>IPv6 has a <b>simpler header</b>, which helps routers process packets efficiently.</li></ul>`,
      scene: { paper: 'IPv4: 192.168.20.31   (32 bits, 4 decimal numbers, dots)\nIPv6: 2001:0db8:0000:0000:0000:ff00:0042:8329   (128 bits, 8 hextets, colons)' },
      tip: 'Hexadecimal uses the digits 0 to 9 and the letters a to f. Each hextet is 16 bits, and 8 × 16 = 128.' },
    { h: 'Compressing IPv6 addresses', html: `<p>Long IPv6 addresses can be shortened with two rules:</p>
      <ol><li><b>Drop leading zeros</b> in any hextet: <b>0db8 → db8</b>, <b>0042 → 42</b>, <b>0000 → 0</b>. Trailing zeros stay: <b>ff00 stays ff00</b>.</li>
      <li>Replace <b>one</b> run of consecutive all-zero hextets with <b>::</b>. You can use :: only <b>once</b> in an address, or nobody could tell how many zeros each :: stands for.</li></ol>`,
      scene: { table: [['Full address', 'Compressed'], ['2001:0db8:0000:0000:0000:ff00:0042:8329', '2001:db8::ff00:42:8329'], ['fe80:0000:0000:0000:0204:61ff:fe9d:f156', 'fe80::204:61ff:fe9d:f156'], ['2001:0db8:0000:0000:0001:0000:0000:0001', '2001:db8::1:0:0:1']] },
      tip: 'To expand an address, put back the leading zeros and fill the :: with enough 0000 hextets to make 8 in total.' },
    { h: 'Designing for availability', html: `<p>As a network grows, the organization depends on it more. Plan for <b>availability</b> in four ways:</p>
      <ul><li><b>Redundancy:</b> a <b>UPS</b> or generator for power, a secondary router or switch, a backup internet link (mobile or satellite) with automatic failover, and backups of data.</li>
      <li><b>Monitoring and alerting</b>, so problems are found before users call.</li>
      <li><b>Security</b> that protects availability: firewalls, an IPS that blocks floods, and access controls.</li>
      <li><b>Documented updates and patches</b>, tested and recorded, so known holes are closed and changes can be traced.</li></ul>`,
      tip: 'Redundancy removes single points of failure. Ask of every part: "If this one thing fails, does the business stop?" If yes, add a backup.' },
    { h: 'Planning for growth', html: `<p>A good plan looks ahead several years:</p>
      <ul><li>Choose equipment and address plans that can <b>scale</b>: room for more VLANs, subnets and IPv6.</li>
      <li>Remove <b>single points of failure</b> for the systems the business cannot run without.</li>
      <li>Match the cost of each improvement to the cost of an outage: a clinic\'s check-in system deserves a backup internet link; a break room TV does not.</li></ul>`,
      scene: { table: [['Risk', 'Improvement'], ['The only internet link fails', 'Secondary mobile or satellite link with automatic failover'], ['Power flickers', 'UPS on the router, switches and servers'], ['The core switch fails', 'A second core switch with redundant links'], ['Nobody notices a problem until users complain', 'Monitoring with alerts to IT']] } }
  ],
  vocab: [['IPv6', 'the newer version of IP with 128-bit addresses', 'IPv6'],
    ['hextet', 'one group of 4 hexadecimal digits in an IPv6 address (16 bits)', 'hexteto'],
    ['hexadecimal', 'a number system that uses 0 to 9 and a to f', 'hexadecimal'],
    ['leading zeros', 'zeros at the start of a hextet, which can be dropped', 'ceros a la izquierda'],
    ['double colon (::)', 'the shortcut that replaces one run of all-zero hextets, used only once', 'doble dos puntos (::)'],
    ['redundancy', 'a backup part that takes over when the main one fails', 'redundancia'],
    ['failover', 'switching automatically to a backup when the main part fails', 'conmutación por error (failover)'],
    ['patch', 'an update that fixes a bug or security hole', 'parche']],
  frames: ['IPv6 is needed because ___.', 'To compress it, I drop ___ and replace ___ with ::.', 'A single point of failure in this network is ___.', 'I would add ___ to improve availability because ___.'],
  recap: 'IPv4 has about 4.3 billion 32-bit addresses; IPv6 has 128-bit addresses written as 8 hextets in hexadecimal with colons, and a simpler header. Compress by dropping leading zeros (not trailing ones) and replacing one run of all-zero hextets with ::, once. Keep growing networks available with redundancy (UPS, backup router or switch, backup internet link, backups), monitoring, security and documented patches.',
  challenges: [
    { t: 'mc', q: 'Which of the following is the correct compressed form of the IPv6 address <b>2001:0db8:0000:0000:0000:ff00:0042:8329</b>?', a: ['2001:db8::ff:42:8329', '2001:db8::ff00:42:8329', '2001:db8:::ff00:42:8329', '2001:db8::ff00::42:8329'], c: 1,
      no: { 0: 'ff00 has trailing zeros, which must stay. Only leading zeros are dropped.', 3: ':: can be used only once in an address.' },
      why: 'Drop leading zeros (0db8 → db8, 0042 → 42), keep trailing zeros (ff00 stays ff00), and replace the one run of zero hextets with :: once.' },
    { t: 'type', q: 'How many bits are in an IPv6 address? Type the number.', ans: ['128'], ph: 'a number',
      near: ['32', '32 bits is IPv4. IPv6 addresses are four times as long.'], hint: '8 hextets × 16 bits',
      why: 'IPv6 addresses have 128 bits: 8 hextets of 16 bits each. IPv4 addresses have 32 bits.' },
    { t: 'sort', q: 'IPv4 or IPv6? Sort each fact.', bins: ['IPv4', 'IPv6'],
      items: [['32-bit addresses', 0], ['128-bit addresses', 1], ['Written as four decimal numbers with dots', 0], ['Written as 8 hextets in hexadecimal with colons', 1], ['About 4.3 billion addresses', 0], ['Uses :: to shorten runs of zeros', 1]],
      why: 'IPv4 uses 32 bits in dotted decimal and has about 4.3 billion addresses. IPv6 uses 128 bits in colon-separated hexadecimal hextets and can shorten zeros with ::.' },
    { t: 'mc', q: 'Why can :: be used only once in an IPv6 address?', a: ['Because routers cannot read colons', 'Because with two, nobody could tell how many zero hextets each :: stands for', 'Because :: is only for IPv4', 'Because it makes the address longer'], c: 1,
      why: 'An address must have 8 hextets. With one ::, you can work out how many zeros it replaces. With two, there would be more than one way to fill them in.' },
    { t: 'mc', q: 'What is the compressed form of <b>fe80:0000:0000:0000:0204:61ff:fe9d:f156</b>?', a: ['fe80::204:61ff:fe9d:f156', 'fe8::204:61ff:fe9d:f156', 'fe80:0:0:0:204:61ff:fe9d:f156:', 'fe80::0204::61ff:fe9d:f156'], c: 0,
      no: { 1: 'fe80 has a trailing zero, which must stay.' },
      why: 'Replace the three zero hextets with ::, and drop the leading zero in 0204 to get 204. fe80 keeps its trailing zero.' },
    { t: 'spot', title: 'Check the compression', q: 'A student compressed these IPv6 addresses. Tap every answer that is <b>wrong</b>.',
      lines: ['2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1', '2001:0db8:00a0:0000:0000:0000:0000:0001 → 2001:db8:a::1', '2001:0db8:0000:0000:0001:0000:0000:0001 → 2001:db8::1::1', 'abcd:0000:0000:0000:0000:0000:0000:1200 → abcd::12', 'fe80:0000:0000:0000:0000:0000:0000:0001 → fe80::1'],
      c: [1, 2, 3], hint: 'Check for dropped trailing zeros and for :: used twice.',
      why: '00a0 becomes a0, not a (its trailing zero stays), so the answer is 2001:db8:a0::1. Using :: twice is not allowed; the answer is 2001:db8::1:0:0:1. 1200 keeps its trailing zeros: abcd::1200.' },
    { t: 'mc', q: 'A clinic loses its only internet connection several times a month, and patient check-in stops each time. Which change would most directly improve the availability of check-in?', a: ['Adding a secondary internet connection, such as a mobile or satellite link, with automatic failover', 'Changing the Wi-Fi network name', 'Requiring longer passwords for staff accounts', 'Moving the check-in computer closer to the window'], c: 0,
      why: 'The single internet link is a single point of failure. A backup link with automatic failover keeps check-in running when the primary link fails.' },
    { t: 'sort', q: 'Which availability practice is each one?', bins: ['Redundancy', 'Monitoring and alerting', 'Documented updates and patches'],
      items: [['A UPS on the core switch', 0], ['Texts to IT when a server stops answering', 1], ['A log of every patch installed, with the date and who installed it', 2], ['A second router that takes over if the first fails', 0], ['A dashboard that tracks link usage and errors', 1], ['Testing updates on one machine before installing them everywhere', 2]],
      why: 'Redundancy adds backups. Monitoring finds problems early. Documented, tested updates close security holes without surprise outages and leave a record.' },
    { t: 'multi', q: 'Which are single points of failure that redundancy could fix? Choose all that apply.', a: ['One internet link with no backup', 'One core switch that every other switch connects to', 'A server room with no UPS during frequent power flickers', 'Two routers configured for automatic failover', 'Nightly backups stored in a second location'], c: [0, 1, 2],
      why: 'A single internet link, a single core switch and unprotected power can each stop the whole network. Two failover routers and off-site backups are already redundant.' },
    { t: 'type', q: 'Expand the IPv6 address <b>2001:db8::1</b> to its full form with all 8 hextets and leading zeros. Type the full address.', ans: ['2001:0db8:0000:0000:0000:0000:0000:0001'], ph: '8 hextets',
      near: ['2001:0db8:0000:0000:0000:0001', 'Count the hextets. A full IPv6 address has 8.'], hint: 'There are 3 hextets shown, so :: stands for 5 hextets of 0000.',
      why: '2001 and db8 and 1 are 3 hextets, so :: stands for 5 zero hextets. Add the leading zeros: 2001:0db8:0000:0000:0000:0000:0000:0001.' },
    { t: 'order', q: 'Put the steps of a safe update process in order.',
      items: ['Read the patch notes and check which devices need it', 'Test the patch on one device or a test network', 'Schedule the update for a low-traffic time and tell users', 'Install the patch and verify the devices work', 'Record what was installed, when and by whom'],
      why: 'Understand the patch, test it, plan the timing, install and verify, and document it so changes can be traced if anything goes wrong.' },
    { t: 'mc', q: 'AP-style: A grocery chain is planning its network for the next five years. The payment system must stay up even if one part fails, and the chain plans to add many smart devices. Which plan best meets both needs?',
      a: ['Keep one router and one internet link, and use NAT for all new devices', 'Add a secondary router, a backup internet link with failover and UPS power, set up monitoring, and plan IPv6 addressing for the new devices', 'Replace every cable with a faster one', 'Put every device on one flat network for simplicity'], c: 1,
      why: 'Redundant routers, links and power remove single points of failure for payments, monitoring catches problems early, and IPv6 gives room for many new devices.' }
  ],
  teacher: {
    overview: 'Students finish the course by designing for the future. They explain why IPv6 is needed (about 4.3 billion IPv4 addresses), describe an IPv6 address (128 bits, 8 hextets in hexadecimal separated by colons, 2^128 addresses, a simpler header), and compress and expand addresses by dropping leading (not trailing) zeros and using :: once for one run of zero hextets. They plan availability for a growing network: redundancy (UPS or generator, secondary router or switch, mobile or satellite backup link, backups), monitoring and alerting, security that protects availability, and documented updates and patches.',
    objectives: ['Explain why IPv6 is needed and compare it with IPv4.', 'Describe the parts of an IPv6 address.', 'Compress and expand IPv6 addresses correctly.',
      'Identify single points of failure and choose redundancy to remove them.', 'Plan monitoring, security and documented updates to keep a network available as it grows.'],
    skills: [['Analyze', 'compress and expand IPv6 addresses'], ['Design', 'plan for availability and growth']],
    csta: ['3A-NI-04', '3B-NI-03', '3A-NI-06'], cte: ['5.0', '4.0', '11.0'],
    wida: ['explain a compression step with the frame "I drop ___ and replace ___ with ::."', 'name a single point of failure and a backup using the words if, fails and backup', 'write a short availability plan with three improvements'],
    warmup: { title: 'Running out of numbers', scene: { note: 'Your school gives every student a 3-digit ID number (000 to 999).\nThe school grows to 1,500 students.\nWhat goes wrong? How would you fix it for good?' },
      prompt: 'Write the problem and your fix. Share with a partner.', reveal: '3 digits allow only 1,000 IDs. The fix is longer IDs. The internet had the same problem with 32-bit IPv4 addresses, and IPv6 uses 128-bit addresses.' },
    teach: [
      { kicker: 'IPv6', title: 'Why and what', cards: [['IPv4', '32 bits, ≈4.3 billion addresses'], ['IPv6', '128 bits, 2¹²⁸ addresses'], ['Format', '8 hextets, hexadecimal, colons'], ['Bonus', 'Simpler header']], note: 'Count the hextets and bits of a sample address together.' },
      { kicker: 'Compression', title: 'Two rules', html: '<p>1. Drop <b>leading</b> zeros: 0db8 → db8 · ff00 stays ff00</p><p>2. One run of zero hextets → <b>::</b> (once)</p><p>2001:0db8:0000:0000:0000:ff00:0042:8329 → <b>2001:db8::ff00:42:8329</b></p>', note: 'Drill: compress and expand 12 addresses.' },
      { kicker: 'Availability', title: 'Keep it running', cards: [['Redundancy', 'UPS, backup router/switch, backup link, backups'], ['Monitoring', 'Alerts before users call'], ['Security', 'Firewalls, IPS, access control'], ['Patches', 'Tested and documented']], note: 'Ask: if this one thing fails, does the business stop?' },
      { kicker: 'Growth', title: 'Plan five years ahead', cards: [['Scale', 'Room for VLANs, subnets, IPv6'], ['No single points of failure', 'For critical systems'], ['Cost vs outage', 'Spend where downtime hurts'], ['Document', 'Plans and changes']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Compress, expand, protect', items: [['2001:0db8:0000:0000:0000:0000:0000:0001', '2001:db8::1'], ['fe80::1 expanded', 'fe80:0000:0000:0000:0000:0000:0000:0001'], ['One internet link for a pharmacy', 'Add a backup link with failover'], ['Power flickers at the server room', 'UPS']] },
    misconceptions: ['"Drop every zero." Only leading zeros are dropped; ff00 keeps its zeros.', '"Use :: wherever there are zeros." It can be used only once.', '"Redundancy means buying two of everything." Add backups where an outage would really hurt.'],
    career: 'Network architects plan IPv6 rollouts and redundant designs for companies and governments. Site reliability engineers (SREs) design systems to stay available and use monitoring to catch problems early.',
    exit: { scene: { paper: '2001:0db8:0000:0000:00ab:0000:0000:0000' },
      qs: ['Compress this address.', 'How many bits are in it?', 'Name one way to remove a single point of failure.'], a: '2001:db8:0:0:ab:: (the longest run of zero hextets, at the end, becomes ::) · 128 · a backup internet link, a second router or switch, or a UPS.' },
    classwork: {
      A: { title: 'Compress and expand', skill: 'Analyze', instr: 'Fill in the missing form.', cols: ['Full address', 'Compressed', 'Rule used'],
        rows: [['2001:0db8:0000:0000:0000:ff00:0042:8329', '2001:db8::ff00:42:8329', 'Drop leading zeros; :: once'], ['fe80:0000:0000:0000:0204:61ff:fe9d:f156', 'fe80::204:61ff:fe9d:f156', 'Drop leading zeros; :: once'], ['2001:0db8:0000:0000:0001:0000:0000:0001', '2001:db8::1:0:0:1', ':: only once; other zeros become 0'],
          ['2001:0db8:0000:0000:0000:0000:0000:0001', '2001:db8::1', ':: replaces six zero hextets'], ['abcd:0000:0000:0000:0000:0000:0000:1200', 'abcd::1200', 'Trailing zeros stay']] },
      B: { title: 'The urgent-care clinic plan', skill: 'Design', scene: { table: [['Current setup', 'Note'], ['One internet link', 'Down 3 times last quarter'], ['One router, one switch', 'No spares'], ['No UPS', 'Power flickers in storms'], ['No monitoring', 'Staff call IT when things break'], ['Patches installed "when someone remembers"', 'No records']] },
        qs: [['Identify two single points of failure and the impact of each.', 2, 'The single internet link (check-in and electronic records stop when it fails); the single router or switch (the whole clinic network stops if it fails); also no UPS (power flickers take everything down).'], ['Describe four improvements, one for each availability area.', 4, 'Redundancy: backup mobile or satellite link with failover, spare or secondary router and switch, UPS. Monitoring: alerts to IT when devices or links fail. Security: firewall and IPS to block floods. Updates: a tested, documented patch schedule.']] },
      C: { title: 'Fix the mistake', skill: 'Analyze', instr: 'Each compression is wrong. Explain the mistake and write the correct form.',
        items: [['2001:0db8:0000:0000:0000:ff00:0042:8329 → 2001:db8::ff:42:8329', 'ff00 lost its trailing zeros. Correct: 2001:db8::ff00:42:8329.'], ['2001:0db8:0000:0000:0001:0000:0000:0001 → 2001:db8::1::1', ':: was used twice. Correct: 2001:db8::1:0:0:1.'], ['2001:0db8:00a0:0000:0000:0000:0000:0001 → 2001:db8:a::1', '00a0 becomes a0, not a. Correct: 2001:db8:a0::1.']] },
      D: [
        { q: 'How many hextets are in a full IPv6 address?', a: ['4', '6', '8', '16'], c: 2 },
        { q: 'Which zeros can be dropped in a hextet?', a: ['Leading zeros', 'Trailing zeros', 'All zeros', 'No zeros'], c: 0 },
        { q: 'How many times can :: appear in one address?', a: ['Once', 'Twice', 'Three times', 'As many as needed'], c: 0 },
        { q: 'Which change adds redundancy?', a: ['A new Wi-Fi name', 'A backup internet link with failover', 'Brighter monitors', 'Shorter passwords'], c: 1 }
      ],
      reflect: ['Think about something you rely on every day (a phone, a bus route, the school Wi-Fi). What is its single point of failure, and what backup would you add?', 'Answers vary. Look for a clearly named single point of failure and a matching backup.'],
      E: { pics: [['🔢 IPv6 addresses are this many bits long:', ['128', '32', '8'], 0], ['🔋 A backup that takes over when the main part fails is…', ['redundancy', 'a hextet', 'a port'], 0]],
        bank: ['IPv6', 'hextet', '::', 'redundancy'], frames: [['___ has 128-bit addresses.', 'IPv6'], ['One group of 4 hex digits is a ___.', 'hextet'], ['___ can be used only once.', '::'], ['A backup router adds ___.', 'redundancy']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
