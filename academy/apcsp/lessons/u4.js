// AP CSP Classroom Edition · Unit 4: Computer Systems and Networks. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(CSPC){
CSPC.lesson({
  id: '4.1', title: 'The Internet', tagline: 'Networks, packets, routing, protocols and the World Wide Web',
  goal: 'Explain how data travels across the Internet in packets, what protocols like IP, TCP and HTTP do, and how the Internet differs from the World Wide Web.',
  learn: [
    { h: 'A network of networks', html: `<p>A <b>computing device</b> is a machine that can run a program: a laptop, phone, server, router or smart sensor. A <b>computer network</b> is a group of connected devices that can send and receive data.</p>
      <p>The <b>Internet</b> is a network of networks: millions of networks connected together using shared, open rules.</p>` },
    { h: 'Packets and routing', html: `<p>Data is not sent in one piece. It is broken into small <b>packets</b>. Each packet carries part of the data plus <b>metadata</b>, such as where it came from, where it is going, and its position in the message.</p>
      <p><b>Routers</b> pass each packet along a <b>path</b> toward its destination. This is <b>routing</b>. Packets from one message may take <b>different paths</b> and arrive <b>out of order</b>, or not at all. The receiving device puts them back in order.</p>`,
      scene: { note: 'Message: "MEET AT NOON"\nPacket 1 of 3: MEET   → path A → arrives 2nd\nPacket 2 of 3: AT     → path B → arrives 1st\nPacket 3 of 3: NOON   → path A → arrives 3rd\nThe receiver uses the packet numbers to rebuild: MEET AT NOON' } },
    { h: 'Protocols', html: `<p>A <b>protocol</b> is an agreed set of rules for how devices communicate. Because Internet protocols are <b>open</b> (public, not owned by one company), any device from any maker can join.</p>`,
      scene: { table: [['Protocol', 'What it does'], ['IP (Internet Protocol)', 'Gives every device an address (IP address) and guides packets to that address'], ['TCP', 'Makes delivery reliable: numbers packets, checks that all arrive, asks again for missing ones'], ['UDP', 'Sends packets quickly with no checking; good for live video and games'], ['HTTP / HTTPS', 'The rules browsers and web servers use to ask for and send web pages (HTTPS is encrypted)']] } },
    { h: 'Internet or World Wide Web?', html: `<p>They are not the same. The <b>Internet</b> is the network: the devices, cables, wireless links and protocols. The <b>World Wide Web</b> is a system of linked pages, programs and files that <b>uses</b> the Internet, through HTTP.</p>
      <p>Email, video calls and online games also use the Internet but are not the Web.</p>
      <p><b>Bandwidth</b> is the maximum amount of data that can be sent in a fixed time, usually measured in bits per second.</p>`,
      tip: 'The Internet was designed to be scalable: new devices and networks can be added without redesigning it.' }
  ],
  vocab: [['computer network', 'connected computing devices that can send and receive data', 'red de computadoras'],
    ['Internet', 'a network of networks that uses open protocols', 'Internet'],
    ['packet', 'a small piece of data sent across a network, with metadata for delivery', 'paquete'],
    ['routing', 'finding a path for packets from sender to receiver', 'enrutamiento'],
    ['protocol', 'an agreed set of rules for communication', 'protocolo'],
    ['IP address', 'the unique number that identifies a device on the Internet', 'dirección IP'],
    ['bandwidth', 'the maximum amount of data sent in a fixed time, in bits per second', 'ancho de banda'],
    ['World Wide Web', 'linked pages and files that are accessed over the Internet with HTTP', 'World Wide Web (la web)'],
    ['scalable', 'able to grow to handle more devices and more data', 'escalable']],
  frames: ['Data is broken into ___ so that ___.', 'The protocol ___ is used to ___.', 'The Internet is ___, but the World Wide Web is ___.', 'Packets can arrive out of order because ___.'],
  recap: 'The Internet is a network of networks using open protocols. Data travels in packets that are routed along different paths and reassembled. IP addresses devices, TCP makes delivery reliable, HTTP carries the Web, which is only one use of the Internet.',
  challenges: [
    { t: 'sort', q: 'Is each statement about the <b>Internet</b> or the <b>World Wide Web</b>?', bins: ['Internet', 'World Wide Web'],
      items: [['A network of connected networks', 0], ['Linked pages you open in a browser', 1], ['Uses the HTTP protocol to share pages', 1], ['Includes routers, cables and wireless links', 0], ['Also carries email and video calls', 0]],
      why: 'The Internet is the worldwide network itself. The Web is one system that runs on top of it, using HTTP to share linked pages.' },
    { t: 'mc', q: 'Why is data broken into packets before it is sent across the Internet?', a: ['To make the data secret', 'So pieces can travel separately along available paths and be reassembled at the destination', 'Because computers can only store 8 bits', 'To make files larger'], c: 1,
      why: 'Small packets can be routed independently. If a path is busy or broken, packets can take another one, and lost packets can be sent again.' },
    { t: 'sort', q: 'Match each job to its protocol.', bins: ['IP', 'TCP', 'HTTP'],
      items: [['Gives each device an address', 0], ['Asks again for packets that went missing', 1], ['Lets a browser request a web page', 2], ['Puts packets back in the correct order', 1], ['Guides packets toward the destination address', 0]],
      why: 'IP handles addressing and routing. TCP makes delivery reliable and ordered. HTTP is the language of the Web.' },
    { t: 'mc', scene: { note: 'A photo is sent as 4 packets.\nThey arrive in this order: 3, 1, 4, 2.' }, q: 'What happens next?', a: ['The photo is ruined', 'The receiving device uses the packet numbers to put them in order', 'The sender must send the whole photo again', 'The routers fix the order'], c: 1,
      why: 'Packets may arrive out of order because they can take different paths. Their metadata lets the receiver rebuild the data correctly.' },
    { t: 'mc', q: 'What is a protocol?', a: ['A type of cable', 'An agreed set of rules that devices follow to communicate', 'A company that sells Internet service', 'A very fast computer'], c: 1,
      why: 'Protocols are shared rules. Because everyone follows the same open protocols, devices from different makers can communicate.' },
    { t: 'multi', q: 'Which pieces of information are part of a packet\'s <b>metadata</b>? Choose all that apply.',
      a: ['The address it is going to', 'The address it came from', 'Its position in the full message', 'The sender\'s favorite color', 'The price of the router'], c: [0, 1, 2],
      why: 'Packets carry the data plus delivery information: source, destination and order.' },
    { t: 'mc', q: 'A home connection has a bandwidth of 50 megabits per second. What does this measure?', a: ['How many devices are in the house', 'The maximum amount of data that can be sent in one second', 'The length of the cable', 'How many websites can be visited'], c: 1,
      why: 'Bandwidth is the maximum amount of data that can be transmitted in a fixed amount of time, measured in bits per second.' },
    { t: 'order', q: 'Put the steps of loading a web page in order.',
      items: ['You type a web address in the browser', 'The browser sends an HTTP request to the web server\'s IP address', 'The server breaks the page into packets and sends them', 'Routers pass the packets along paths to your device', 'Your device reassembles the packets and the browser shows the page'],
      why: 'A request goes out, the page comes back in packets through routers, and your device rebuilds it.' },
    { t: 'mc', q: 'Why does it matter that Internet protocols are <b>open</b>?', a: ['Anyone can read your private messages', 'Any company can build devices and software that work with everyone else\'s', 'The Internet is free for everyone', 'Packets travel faster'], c: 1,
      no: { 0: 'Open means the rules are public, not that your data is public.' },
      why: 'Open, shared standards let devices from any maker connect and communicate, which is how the Internet could grow so large.' },
    { t: 'spot', title: 'Not the Web', q: 'Tap every activity that uses the Internet but is <b>not</b> part of the World Wide Web.',
      lines: ['Reading a news website in a browser', 'Sending an email from a mail app', 'A video call', 'Clicking a link to another web page', 'An online game sending player positions'], c: [1, 2, 4],
      hint: 'The Web is linked pages reached with HTTP in a browser.',
      why: 'Email, video calls and game data travel over the Internet using other protocols. Web pages and links are the World Wide Web.' },
    { t: 'type', q: 'Which protocol gives every device on the Internet its address? Type the two-letter name.', ans: ['ip', 'internet protocol', 'the internet protocol'], ph: 'two letters',
      near: ['tcp', 'TCP makes delivery reliable. Which protocol handles addresses?'], hint: 'It is in the phrase "___ address".',
      why: 'IP, the Internet Protocol, gives each device an IP address and directs packets to it.' },
    { t: 'mc', q: 'AP-style: Which of the following best explains how data is sent between two devices on the Internet?', a: ['The data travels as one piece along a single fixed wire between the devices', 'The data is broken into packets that may take different paths and arrive out of order, and is reassembled by the receiver', 'The data is stored on the World Wide Web until the receiver asks for it', 'The data is copied to every device on the Internet'], c: 1,
      why: 'Packet switching sends pieces independently along available paths. The receiving device reorders and reassembles them.' }
  ],
  teacher: {
    overview: 'Students build a working model of the Internet: a network of networks where data is split into packets, routed along different paths and reassembled. They learn what protocols are and the jobs of IP, TCP, UDP and HTTP, define bandwidth, and separate the Internet (the network) from the World Wide Web (a system that uses it).',
    objectives: ['Define computing device, computer network and the Internet.', 'Explain how packets and routing move data.', 'Describe the jobs of IP, TCP, UDP and HTTP.', 'Define bandwidth.', 'Distinguish the Internet from the World Wide Web.'],
    skills: [['Computing innovations', 'explain how the Internet works'], ['Abstraction in program development', 'describe the layers of protocols as abstractions'], ['Responsible computing', 'explain why open standards matter']],
    csta: ['3A-NI-04', '3B-NI-03', '3A-CS-01'], cte: ['10.0', '4.0', '2.0'],
    wida: ['sequence the journey of a packet with "first, next, then, finally"', 'match protocol names to their jobs with cards', 'use the frame "The Internet is ___, but the Web is ___"'],
    warmup: { title: 'Pass the note', scene: { note: 'You must send a long message across the room.\nRule: each person can pass only one small slip of paper at a time,\nand slips may be passed along any row.' },
      prompt: 'What would you write on each slip so your friend can rebuild the message?', reveal: 'Who it is for, who sent it, and a number like "2 of 5". Packets carry the same metadata so the receiver can put the message back together.' },
    teach: [
      { kicker: 'Big idea', title: 'A network of networks', html: '<p>The <b>Internet</b> connects millions of networks with <b>open protocols</b>.</p><p>It is <b>scalable</b>: new devices can always join.</p>', note: 'Draw home, school and phone networks, then connect them.' },
      { kicker: 'How data moves', title: 'Packets and routing', cards: [['Packets', 'Small pieces with metadata'], ['Routers', 'Pass packets along a path'], ['Many paths', 'Packets can go different ways'], ['Reassemble', 'Receiver puts them in order']], note: 'Run the pass-the-note activity as a packet simulation. "Lose" one slip to motivate TCP.' },
      { kicker: 'Rules', title: 'Protocols', cards: [['IP', 'Addresses and routing'], ['TCP', 'Reliable, ordered delivery'], ['UDP', 'Fast, no checking'], ['HTTP', 'Web pages']], note: 'AP questions describe a job and ask for the protocol.' },
      { kicker: 'Careful', title: 'Internet ≠ Web', cards: [['Internet', 'The network itself'], ['Web', 'Linked pages using HTTP'], ['Also on the Internet', 'Email, calls, games'], ['Bandwidth', 'Max data per second']], note: 'This distinction is a classic AP question.' }
    ],
    guided: { title: 'Which is it?', items: [['The rules for requesting a web page', 'HTTP'], ['A number such as 172.16.4.9', 'An IP address'], ['The device that forwards packets', 'A router'], ['Maximum bits per second of a connection', 'Bandwidth']] },
    misconceptions: ['"The Internet and the Web are the same." The Web is one service that uses the Internet.', '"A message travels as one piece on one path." It is split into packets that can take different paths.', '"Open protocols mean no privacy." Open means the rules are public so anyone can build compatible devices.'],
    career: 'Network engineers design and maintain the routers and links that carry packets, and web developers use HTTP every day to connect apps to servers.',
    exit: { scene: { note: 'A video is sent as 200 packets. Packet 57 never arrives.' }, qs: ['Which protocol notices and asks for packet 57 again?', 'Why might the packets arrive out of order?', 'Is a video call part of the World Wide Web?'], a: 'TCP · they can take different paths · No, it uses the Internet but not the Web' },
    classwork: {
      A: { title: 'Match the term', skill: 'Computing innovations', instr: 'Write the term for each description: packet, router, protocol, IP address, bandwidth.', cols: ['Description', 'Term'],
        rows: [['A small piece of data with delivery information', 'Packet'], ['A device that forwards packets toward their destination', 'Router'], ['Agreed rules for communication', 'Protocol'], ['A unique number for a device on the Internet', 'IP address'], ['The most data a connection can send per second', 'Bandwidth']] },
      B: { title: 'Follow the packets', skill: 'Computing innovations', scene: { note: 'Maya sends a 3-packet message to Leo.\nPacket 1 goes through routers A, C, D.\nPacket 2 goes through routers A, B, D.\nPacket 3 is lost when router C is unplugged.' },
        qs: [['Why can packets 1 and 2 take different paths?', 2, 'Each packet is routed on its own, and routers choose an available path at that moment.'], ['What happens about packet 3, and which protocol handles it?', 3, 'TCP notices that packet 3 is missing and asks for it again. It is re-sent and can take another path, such as A, B, D.']] },
      C: { title: 'Internet or Web?', skill: 'Computing innovations', instr: 'Write Internet, Web, or both, and explain.',
        items: [['The cables under the ocean', 'Internet: physical parts of the network.'], ['A page of search results with links', 'Web (which runs on the Internet).'], ['A multiplayer game sending moves', 'Internet, not the Web.']] },
      D: [
        { q: 'Which best describes the Internet?', a: ['A single large computer', 'A network of networks that uses open protocols', 'A collection of web pages', 'A company that provides email'], c: 1 },
        { q: 'Which protocol is responsible for reliable, ordered delivery of packets?', a: ['IP', 'HTTP', 'TCP', 'UDP'], c: 2 },
        { q: 'Which statement about packets is true?', a: ['All packets of a message must follow the same path', 'Packets may arrive out of order and are reassembled by the receiver', 'Packets contain no information about their destination', 'A message is always sent as one packet'], c: 1 },
        { q: 'What is the relationship between the Internet and the World Wide Web?', a: ['They are two names for the same thing', 'The Web is a system of linked pages that is accessed using the Internet', 'The Internet is part of the Web', 'They are not related'], c: 1 }
      ],
      reflect: ['List three things you do online. Which ones use the Web, and which use the Internet in another way?', 'Answers vary. Browsing sites is the Web; many apps, games, calls and email use the Internet without the Web.'],
      E: { pics: [['📦 Data is sent in small pieces called…', ['packets', 'lists', 'loops'], 0], ['📜 Rules for communication are a…', ['protocol', 'pixel', 'procedure'], 0]],
        bank: ['packets', 'routers', 'protocol', 'address'], frames: [['Data is broken into ___.', 'packets'], ['___ send packets along a path.', 'routers'], ['A ___ is a set of rules.', 'protocol'], ['Every device has an IP ___.', 'address']] }
    }
  }
});
CSPC.lesson({
  id: '4.2', title: 'Fault Tolerance', tagline: 'How the Internet keeps working when parts of it fail',
  goal: 'Explain how redundancy makes a network fault tolerant, find paths in a network diagram, and identify single points of failure.',
  learn: [
    { h: 'Things break', html: `<p>Cables are cut, routers lose power and servers crash. A system is <b>fault tolerant</b> when it can <b>keep working</b> even if some of its parts fail.</p>
      <p>The Internet was designed to be fault tolerant from the start.</p>` },
    { h: 'Redundancy', html: `<p><b>Redundancy</b> means having <b>extra</b> components, such as more than one path between two devices. If one path fails, packets are <b>rerouted</b> along another.</p>`,
      scene: { note: 'A ———— B\n|        |\nC ———— D\n\nA to D has two paths: A-B-D and A-C-D.\nIf the A-B link fails, data still gets through on A-C-D.' } },
    { h: 'Single point of failure', html: `<p>A <b>single point of failure</b> is one part whose failure stops the whole system, or cuts off some devices. Redundancy removes single points of failure.</p>`,
      scene: { note: 'A ———— B ———— C ———— D\n\nOnly one path from A to D.\nIf any link (or router B or C) fails, A cannot reach D.' } },
    { h: 'The tradeoff', html: `<p>Redundancy needs <b>more equipment</b>, so it <b>costs more</b>. The benefit is <b>reliability</b>, and extra paths also help the network <b>scale</b> by sharing heavy traffic.</p>
      <p>To check fault tolerance in a diagram, ask: "How many connections must fail before these two devices cannot communicate?"</p>` }
  ],
  vocab: [['fault tolerant', 'able to keep working when some parts fail', 'tolerante a fallos'],
    ['redundancy', 'extra components, such as more than one path, used as a backup', 'redundancia'],
    ['single point of failure', 'one part whose failure stops the system', 'punto único de fallo'],
    ['reroute', 'send data along a different path', 'redirigir'],
    ['path', 'the series of connections data travels from sender to receiver', 'ruta'],
    ['reliability', 'how well a system keeps working over time', 'fiabilidad']],
  frames: ['This network is fault tolerant because ___.', 'If ___ fails, data can still travel through ___.', 'The single point of failure is ___.', 'Redundancy costs ___ but gives ___.'],
  recap: 'Fault tolerance means a system keeps working when parts fail. Redundancy, such as multiple paths, makes this possible by rerouting data. It costs more equipment but removes single points of failure.',
  challenges: [
    { t: 'mc', q: 'What does it mean for a network to be <b>fault tolerant</b>?', a: ['It never has any failures', 'It keeps working even when some parts fail', 'It is very fast', 'It has only one path between devices'], c: 1,
      why: 'Fault tolerance does not prevent failures. It lets the system continue to work in spite of them.' },
    { t: 'mc', scene: { note: 'A ———— B\n|        |\nC ———— D' }, q: 'The link between A and B fails. Can A still send data to B?', a: ['No, the only link is broken', 'Yes, along the path A-C-D-B', 'Only if B is restarted', 'Yes, but only half of the data'], c: 1,
      why: 'There is a redundant path: A to C, C to D, D to B. The data is rerouted.' },
    { t: 'type', scene: { note: 'A ———— B\n|        |\nC ———— D' }, q: 'What is the <b>minimum</b> number of links that must fail before A cannot communicate with D?', ans: ['2', 'two'], ph: 'a number',
      hint: 'A has two links. What if both are cut?', why: 'There are two separate paths from A to D (through B and through C). Both must be broken, for example by cutting A-B and A-C.' },
    { t: 'mc', scene: { note: 'A ———— B ———— C ———— D' }, q: 'Which statement about this network is true?', a: ['It is fault tolerant between A and D', 'Any single link failure will stop A from reaching D', 'There are three paths from A to D', 'Router B is not needed'], c: 1,
      why: 'There is only one path. Every link and every middle router is a single point of failure.' },
    { t: 'sort', q: 'Does each design choice add redundancy?', bins: ['Adds redundancy', 'Does not add redundancy'],
      items: [['A second Internet connection from a different provider', 0], ['A backup server that takes over if the main one fails', 0], ['Painting the router a new color', 1], ['A second cable route between two offices', 0], ['Removing an extra link to save money', 1]],
      why: 'Redundancy means extra components that can take over. Removing links or cosmetic changes add nothing.' },
    { t: 'spot', title: 'Find the single point of failure', mono: true, q: 'Devices A, B and C each connect only to router R. Router R connects to the Internet through one link. Tap every item that is a <b>single point of failure</b> for the whole office.',
      lines: ['The cable from A to R', 'Router R', 'The cable from B to R', 'The one link from R to the Internet', 'Device C'], c: [1, 3],
      hint: 'Which parts would cut off everyone if they failed?',
      why: 'If router R or its only Internet link fails, the whole office is offline. One device or one device\'s cable failing affects only that device.' },
    { t: 'mc', q: 'What is the main <b>cost</b> of making a network more fault tolerant?', a: ['Packets become larger', 'More equipment and connections are needed, which costs more money', 'The network can hold fewer devices', 'Protocols must be kept secret'], c: 1,
      why: 'Redundant routers and links are extra hardware to buy and maintain. The tradeoff is cost for reliability.' },
    { t: 'multi', q: 'Which are benefits of redundant paths in a network? Choose all that apply.',
      a: ['Data can be rerouted if a connection fails', 'The network is more reliable', 'Traffic can be shared across paths as the network grows', 'The network needs less equipment', 'Failures can never happen'], c: [0, 1, 2],
      why: 'Extra paths give reliability and help with scaling. They need more equipment, and failures still happen but are tolerated.' },
    { t: 'mc', scene: { note: 'P ———— Q ———— R\n|        |        |\nS ———— T ———— U' }, q: 'Which is a path from P to U that does <b>not</b> use the link Q-R?', a: ['P-Q-R-U', 'P-S-T-U', 'P-Q-R-T-U', 'There is none'], c: 1,
      why: 'P to S, S to T, T to U avoids the Q-R link completely. P-Q-T-U would also work.' },
    { t: 'order', q: 'A router on the usual path fails. Put what happens in order.',
      items: ['A router on the path stops working', 'Nearby routers notice the path is no longer available', 'Packets are sent along a different path', 'The data arrives and is reassembled as usual'],
      why: 'Routing adapts automatically: the failure is detected, packets are rerouted, and the user may never notice.' },
    { t: 'mc', q: 'A hospital must never lose access to patient records. Which design is best?', a: ['One server and one network link, to keep it simple', 'Two servers in different places and two separate network links', 'One very expensive server', 'No network at all'], c: 1,
      why: 'Duplicated servers and links mean no single failure can cut off the records. For critical systems the extra cost is worth it.' },
    { t: 'mc', scene: { note: 'A ———— B ———— C\n|        |        |\nD ———— E ———— F' }, q: 'AP-style: What is the minimum number of connections that must be removed before device A can no longer communicate with device F?', a: ['1', '2', '3', '4'], c: 1,
      why: 'A has only two connections (A-B and A-D). Removing both isolates A. Removing any single connection still leaves a path, so the minimum is 2.' }
  ],
  teacher: {
    overview: 'Students learn why the Internet keeps working when parts fail. They define fault tolerance and redundancy, trace alternate paths in network diagrams, count how many connections must fail to disconnect two devices, identify single points of failure, and weigh the cost of redundancy against reliability.',
    objectives: ['Define fault tolerance and redundancy.', 'Find alternate paths between devices in a diagram.', 'Determine the minimum number of failures that disconnects two devices.', 'Identify single points of failure.', 'Explain the cost and benefits of redundancy.'],
    skills: [['Computing innovations', 'explain how the Internet is fault tolerant'], ['Data analysis', 'reason about paths in a network diagram'], ['Computational solution design', 'recommend a design that removes single points of failure']],
    csta: ['3A-NI-04', '3B-NI-03'], cte: ['10.0', '5.0', '4.0'],
    wida: ['trace a path with a finger and say it: "A to C to D"', 'use the frame "If ___ fails, data can still travel through ___"', 'label a diagram with "redundant path" and "single point of failure"'],
    warmup: { title: 'Road closed', scene: { note: 'The road you take to school is closed for repairs.\nHow do you still get to school?\nWhat if your town had only one road?' },
      prompt: 'Describe your backup route. What is the problem with a one-road town?', reveal: 'You take another road: that is redundancy. A one-road town has a single point of failure. The Internet has many "roads" so data can go around problems.' },
    teach: [
      { kicker: 'Big idea', title: 'Fault tolerance', html: '<p>A <b>fault tolerant</b> system keeps working when some parts fail.</p><p>The Internet does this with <b>redundancy</b>: extra paths.</p>', note: 'Connect to packets from the last lesson: each packet can take a different path.' },
      { kicker: 'Diagrams', title: 'Count the paths', cards: [['Find a path', 'Trace from sender to receiver'], ['Remove a link', 'Is there still a path?'], ['Minimum failures', 'Fewest cuts that disconnect'], ['Tip', 'Check the device with the fewest links']], note: 'Draw the square network and have students find both paths, then the 2-by-3 grid.' },
      { kicker: 'Design', title: 'Single points of failure', cards: [['What', 'One part that stops everything'], ['Fix', 'Add a backup: redundancy'], ['Cost', 'More equipment, more money'], ['Benefit', 'Reliability and scaling']], note: 'AP questions: "minimum number of connections that must be broken" and "which is a benefit of redundancy".' }
    ],
    guided: { title: 'Still connected?', items: [['Square A-B-D-C: cut A-B. A to D?', 'Yes, A-C-D'], ['Square: cut A-B and A-C. A to D?', 'No'], ['Line A-B-C-D: cut B-C. A to D?', 'No'], ['Square: minimum cuts to isolate A', '2']] },
    misconceptions: ['"Fault tolerant means nothing ever fails." It means the system survives failures.', '"More cables always mean faster Internet." The main benefit of redundancy is reliability.', '"Redundancy is wasteful." The extra cost buys the ability to keep working.'],
    career: 'Network architects and cloud engineers design systems with backup links, servers and data centers so that banks, hospitals and streaming services stay online.',
    exit: { scene: { note: 'X ———— Y\n|        |\nW ———— Z' }, qs: ['Give two paths from X to Z.', 'How many links must fail to cut X off from Z?', 'What is the cost of redundancy?'], a: 'X-Y-Z and X-W-Z · 2 · more equipment and money' },
    classwork: {
      A: { title: 'Paths in a network', skill: 'Data analysis', instr: 'Network: A-B, B-C, A-D, D-E, E-C, B-E (each pair is one link). Answer each question.', cols: ['Question', 'Answer'],
        rows: [['One path from A to C', 'A-B-C'], ['A second path from A to C that avoids B', 'A-D-E-C'], ['If link A-B fails, can A reach B?', 'Yes: A-D-E-B'], ['How many links does A have?', '2'], ['Minimum links that must fail to isolate A', '2 (A-B and A-D)']] },
      B: { title: 'Fix the design', skill: 'Computational solution design', scene: { note: 'A small school has 30 classroom computers.\nAll of them connect to ONE switch.\nThe switch connects to ONE router, which has ONE link to the Internet.' },
        qs: [['Name two single points of failure in this design.', 2, 'Any two of: the switch, the router, the single Internet link.'], ['Suggest two changes that add redundancy, and name the tradeoff.', 3, 'For example a second switch or router and a second Internet link from another provider. The tradeoff is higher cost for more reliability.']] },
      C: { title: 'True or false? Fix it', skill: 'Computing innovations', instr: 'Write true or false. If false, rewrite it.',
        items: [['Redundancy means having only the parts you need.', 'False. Redundancy means having extra parts as a backup.'], ['With redundant paths, data can be rerouted when a link fails.', 'True.'], ['A fault tolerant system stops completely when one part fails.', 'False. It keeps working when some parts fail.']] },
      D: [
        { q: 'Which best describes redundancy in a network?', a: ['Using the fewest possible connections', 'Including extra paths or components so the network works when some fail', 'Sending every packet twice', 'Blocking unused devices'], c: 1 },
        { q: 'Why is the Internet considered fault tolerant?', a: ['It has no failures', 'There are usually multiple paths between devices, so data can be rerouted', 'It is owned by one company', 'It uses only one protocol'], c: 1 },
        { q: 'Devices P and Q are joined by exactly two separate paths that share no connections. What is the minimum number of connections that must fail to disconnect them?', a: ['1', '2', '3', '0'], c: 1 },
        { q: 'What is a tradeoff of adding redundancy?', a: ['Lower reliability', 'Higher cost for equipment', 'Fewer possible paths', 'Slower protocols'], c: 1 }
      ],
      reflect: ['Where in your life do you keep a backup in case something fails?', 'Answers vary: a spare key, a second alarm, a saved copy of homework. These are redundancy.'],
      E: { pics: [['🛣️🛣️ Having an extra path is called…', ['redundancy', 'overflow', 'sampling'], 0], ['💥 One part whose failure stops everything is a single point of…', ['failure', 'data', 'sale'], 0]],
        bank: ['working', 'extra', 'rerouted', 'cost'], frames: [['A fault tolerant system keeps ___.', 'working'], ['Redundancy means ___ parts.', 'extra'], ['Data is ___ when a path fails.', 'rerouted'], ['Redundancy has a higher ___.', 'cost']] }
    }
  }
});
CSPC.lesson({
  id: '4.3', title: 'Parallel and Distributed Computing', tagline: 'Sequential, parallel and distributed computing, and how to measure speedup',
  goal: 'Compare sequential, parallel and distributed computing, calculate run times and speedup, and explain why adding processors has limits.',
  learn: [
    { h: 'Three ways to compute', html: `<ul><li><b>Sequential computing:</b> one processor does the tasks <b>one at a time</b>, in order.</li>
      <li><b>Parallel computing:</b> a program is split into parts, and <b>several processors</b> work on different parts <b>at the same time</b>.</li>
      <li><b>Distributed computing:</b> <b>many devices</b>, connected by a network, work together on one problem.</li></ul>` },
    { h: 'Measuring time', html: `<p>A <b>sequential</b> solution takes the <b>sum</b> of all the task times. A <b>parallel</b> solution takes as long as its <b>longest</b> processor, plus any part that must be done sequentially.</p>`,
      scene: { table: [['Task', 'Time'], ['X', '60 seconds'], ['Y', '30 seconds'], ['Z', '30 seconds']] },
      tip: 'Sequential: 60 + 30 + 30 = 120 seconds. With two processors, give X to one (60) and Y + Z to the other (60). Both finish in 60 seconds.' },
    { h: 'Speedup', html: `<p><b>Speedup</b> = sequential time ÷ parallel time. In the example above, 120 ÷ 60 = <b>2</b>: the parallel solution is twice as fast.</p>
      <p>How the tasks are shared matters. If one processor got X + Y (90) and the other only Z (30), the time would be 90 seconds and the speedup only about 1.3.</p>` },
    { h: 'Limits and benefits', html: `<p>Some steps cannot be split and must be done in order. This <b>sequential part</b> limits the speedup: adding more processors helps less and less.</p>
      <p><b>Distributed computing</b> lets people solve problems that are too big for one computer because of time or storage, such as searching the web or folding proteins. It can also <b>scale</b>: add more devices to do more work.</p>`,
      scene: { note: 'Setup (must be sequential): 20 s\nParallel part: 80 s of work\n1 processor:  20 + 80 = 100 s\n2 processors: 20 + 40 = 60 s\n4 processors: 20 + 20 = 40 s\nMany processors: never less than 20 s' } }
  ],
  vocab: [['sequential computing', 'tasks are done one at a time, in order', 'computación secuencial'],
    ['parallel computing', 'a program is split so several processors work at the same time', 'computación paralela'],
    ['distributed computing', 'many networked devices work together on one problem', 'computación distribuida'],
    ['processor', 'the part of a computer that carries out instructions', 'procesador'],
    ['speedup', 'sequential time divided by parallel time', 'aceleración'],
    ['sequential part', 'steps that cannot be split and must be done in order', 'parte secuencial']],
  frames: ['The sequential time is ___ because ___.', 'With ___ processors the time is ___ because ___.', 'The speedup is ___ ÷ ___ = ___.', 'Adding more processors stops helping because ___.'],
  recap: 'Sequential computing does one task at a time. Parallel computing uses several processors at once; distributed computing uses many networked devices. Speedup = sequential time ÷ parallel time, and the sequential part limits it.',
  challenges: [
    { t: 'sort', q: 'Sequential, parallel or distributed?', bins: ['Sequential', 'Parallel', 'Distributed'],
      items: [['One chef cooks three dishes, one after another', 0], ['Three chefs in one kitchen each cook a dish at the same time', 1], ['Thousands of home computers around the world each analyze part of a science data set', 2], ['A single processor runs step 1, then step 2, then step 3', 0], ['A four-core processor splits a photo edit into four parts done at once', 1]],
      why: 'Sequential is one at a time. Parallel uses several processors at once in one system. Distributed spreads the work over many networked devices.' },
    { t: 'type', scene: { table: [['Task', 'Time'], ['X', '60 seconds'], ['Y', '30 seconds'], ['Z', '30 seconds']] }, q: 'One processor runs the three tasks sequentially. How many seconds does it take in total?', ans: ['120', '120 seconds', '120s'], ph: 'a number',
      hint: 'Add all the times.', why: 'Sequential time is the sum: 60 + 30 + 30 = 120 seconds.' },
    { t: 'type', scene: { table: [['Task', 'Time'], ['X', '60 seconds'], ['Y', '30 seconds'], ['Z', '30 seconds']] }, q: 'Two processors run in parallel. Each task must stay on one processor. What is the <b>shortest</b> possible time, in seconds, to finish all three tasks?', ans: ['60', '60 seconds', '60s'], ph: 'a number',
      near: ['^90$', 'Try giving X its own processor.'], hint: 'Balance the work: X alone, and Y with Z.',
      why: 'One processor runs X (60). The other runs Y then Z (30 + 30 = 60). Both finish at 60 seconds.' },
    { t: 'mc', q: 'A sequential solution takes 120 seconds and a parallel solution takes 60 seconds. What is the speedup?', a: ['0.5', '2', '60', '180'], c: 1,
      why: 'Speedup = sequential time ÷ parallel time = 120 ÷ 60 = 2.' },
    { t: 'mc', scene: { table: [['Task', 'Time'], ['A', '50 seconds'], ['B', '20 seconds'], ['C', '40 seconds']] }, q: 'Two processors run these tasks in parallel. Processor 1 runs A. Processor 2 runs B and then C. How long until all tasks are done?', a: ['50 seconds', '60 seconds', '110 seconds', '40 seconds'], c: 1,
      no: { 0: 'Processor 2 is still working after 50 seconds: 20 + 40 = 60.' },
      why: 'The parallel time is the time of the processor that finishes last. Processor 1 takes 50, Processor 2 takes 60, so the answer is 60 seconds.' },
    { t: 'mc', scene: { note: 'Setup (must be sequential): 20 s\nParallel part: 80 s of work that can be split evenly' }, q: 'How long does this program take with <b>4</b> processors?', a: ['25 seconds', '40 seconds', '20 seconds', '100 seconds'], c: 1,
      why: 'The setup still takes 20 seconds. The parallel work takes 80 ÷ 4 = 20 seconds. Total: 40 seconds.' },
    { t: 'mc', scene: { note: 'Setup (must be sequential): 20 s\nParallel part: 80 s of work that can be split evenly' }, q: 'No matter how many processors are added, this program can never finish in less than:', a: ['0 seconds', '20 seconds', '40 seconds', '80 seconds'], c: 1,
      why: 'The sequential part cannot be split, so it always takes 20 seconds. This limits the speedup.' },
    { t: 'multi', q: 'Which statements are true? Choose all that apply.',
      a: ['A parallel solution is limited by its sequential part', 'Distributed computing can solve problems too large for one computer', 'Doubling the processors always makes a program exactly twice as fast', 'A sequential solution\'s time is the sum of its steps', 'Parallel solutions can scale better than sequential ones'], c: [0, 1, 3, 4],
      why: 'Because some work is sequential and tasks may not split evenly, doubling the processors does not always halve the time.' },
    { t: 'order', q: 'A program has a 10-second sequential part and 120 seconds of work that can be split evenly. Order these from <b>slowest</b> to <b>fastest</b>.',
      items: ['1 processor', '2 processors', '4 processors', '12 processors'],
      why: 'The times are 130, 70, 40 and 20 seconds. More processors help, but less and less each time.' },
    { t: 'spot', title: 'Which need many computers?', q: 'Tap every problem that is a good fit for <b>distributed computing</b>.',
      lines: ['Adding two numbers', 'Searching billions of web pages in a fraction of a second', 'Analyzing radio signals from space collected over years', 'Displaying "Hello"', 'Training a huge AI model on enormous data'], c: [1, 2, 4],
      hint: 'Which problems are too big for one computer because of time or storage?',
      why: 'Web search, huge science data sets and large AI training need the combined power and storage of many machines.' },
    { t: 'type', q: 'A task takes 90 seconds sequentially and 30 seconds with a parallel solution. What is the speedup?', ans: ['3', 'three', '3x'], ph: 'a number',
      hint: 'Divide the sequential time by the parallel time.', why: '90 ÷ 30 = 3. The parallel solution is 3 times as fast.' },
    { t: 'mc', scene: { table: [['Task', 'Time'], ['P', '70 seconds'], ['Q', '40 seconds'], ['R', '30 seconds']] }, q: 'AP-style: The tasks can run in any order and do not depend on each other. Using two processors in parallel, what is the minimum time needed to complete all three tasks?', a: ['40 seconds', '70 seconds', '100 seconds', '140 seconds'], c: 1,
      why: 'Give P (70) to one processor and Q + R (40 + 30 = 70) to the other. Both finish in 70 seconds. P alone already needs 70, so nothing shorter is possible.' }
  ],
  teacher: {
    overview: 'Students compare sequential, parallel and distributed computing. They compute sequential time as a sum and parallel time as the longest processor plus any sequential part, calculate speedup, and see why the sequential portion limits the benefit of more processors. They also explain how distributed computing solves problems that are too big for one machine.',
    objectives: ['Define sequential, parallel and distributed computing.', 'Calculate the time of a sequential solution.', 'Calculate the time of a parallel solution for a given assignment of tasks.', 'Calculate speedup.', 'Explain why the sequential part limits speedup and how distributed computing helps with large problems.'],
    skills: [['Code analysis', 'compare the efficiency of sequential and parallel solutions'], ['Computational solution design', 'assign tasks to processors to reduce time'], ['Computing innovations', 'explain how distributed computing enables large-scale solutions']],
    csta: ['3A-CS-02', '3B-AP-11', '3A-NI-04'], cte: ['10.0', '5.0', '4.0'],
    wida: ['compare with "at the same time" and "one after another"', 'explain a calculation: "the parallel time is ___ because the longest processor takes ___"', 'use the frame "The speedup is ___ ÷ ___ = ___"'],
    warmup: { title: 'Clean the classroom', scene: { note: 'Jobs: wipe desks (6 min), sweep (3 min), take out trash (3 min).\nA) One student does everything.\nB) Two students share the jobs.' },
      prompt: 'How long does each plan take? What is the best way to share the jobs?', reveal: 'A takes 12 minutes. B takes 6 minutes if one student wipes desks and the other sweeps and takes out the trash. That is sequential versus parallel, with a speedup of 2.' },
    teach: [
      { kicker: 'Big idea', title: 'Three models', cards: [['Sequential', 'One step at a time'], ['Parallel', 'Several processors at once'], ['Distributed', 'Many networked devices'], ['Why', 'Finish sooner, solve bigger problems']], note: 'Use the cooking examples from the first challenge.' },
      { kicker: 'Calculate', title: 'Time and speedup', cards: [['Sequential time', 'Add all tasks'], ['Parallel time', 'Longest processor + sequential part'], ['Speedup', 'Sequential ÷ parallel'], ['Balance', 'Share tasks evenly']], note: 'Work the X, Y, Z example both ways (balanced and unbalanced).' },
      { kicker: 'Limits', title: 'Not unlimited', html: '<p>The <b>sequential part</b> cannot be split.</p><p>More processors help <b>less and less</b>.</p><p>Distributed computing handles problems too big for one computer.</p>', note: 'Use the 20 s + 80 s example and extend to 8 and 80 processors.' }
    ],
    guided: { title: 'Calculate', items: [['Tasks 20, 20, 40 sequentially', '80 s'], ['Same tasks, 2 processors, best split', '40 s'], ['Speedup for that split', '2'], ['Setup 10 s + 60 s parallel work on 3 processors', '30 s']] },
    misconceptions: ['"Parallel time is the sum divided by the number of processors." It is the time of the longest processor, plus any sequential part.', '"More processors always means proportionally faster." The sequential part limits the gain.', '"Parallel and distributed are the same." Parallel is several processors, often in one computer; distributed is many separate networked devices.'],
    career: 'Cloud engineers and data scientists split giant jobs across thousands of machines to run searches, train AI and process video.',
    exit: { scene: { table: [['Task', 'Time'], ['J', '40 seconds'], ['K', '40 seconds'], ['L', '80 seconds']] }, qs: ['Sequential time?', 'Best time with two processors?', 'Speedup?'], a: '160 seconds · 80 seconds (L alone, J + K together) · 2' },
    classwork: {
      A: { title: 'Time it', skill: 'Code analysis', instr: 'Tasks: A = 30 s, B = 50 s, C = 20 s, D = 40 s. Fill in the table.', cols: ['Plan', 'Time'],
        rows: [['One processor, sequential', '140 s'], ['Processor 1: A, B. Processor 2: C, D', '80 s'], ['Processor 1: B, C. Processor 2: A, D', '70 s'], ['Speedup of the 70-second plan', '140 ÷ 70 = 2'], ['Four processors, one task each', '50 s']] },
      B: { title: 'The limit', skill: 'Code analysis', scene: { note: 'A video program:\nStep 1 (sequential): load the video, 30 s\nStep 2 (can be split evenly): process the frames, 240 s of work' },
        qs: [['Find the total time with 1, 2 and 4 processors.', 3, '1: 270 s. 2: 30 + 120 = 150 s. 4: 30 + 60 = 90 s.'], ['Could 1,000 processors finish in 10 seconds? Explain.', 2, 'No. The sequential step always takes 30 seconds, so the total can never be less than 30 seconds.']] },
      C: { title: 'Which model?', skill: 'Computing innovations', instr: 'Write sequential, parallel or distributed, and explain.',
        items: [['A weather center uses 5,000 connected computers to forecast storms.', 'Distributed: many networked devices on one problem.'], ['A phone with 8 cores applies a filter to a photo quickly.', 'Parallel: several processors in one device at the same time.'], ['A simple calculator adds numbers one step at a time.', 'Sequential: one step after another.']] },
      D: [
        { q: 'Which describes parallel computing?', a: ['One task at a time, in order', 'A program split into parts that run at the same time on several processors', 'Saving files online', 'A network with one path'], c: 1 },
        { q: 'Tasks take 10, 20 and 30 seconds. What is the sequential time?', a: ['20 seconds', '30 seconds', '60 seconds', '6,000 seconds'], c: 2 },
        { q: 'A sequential solution takes 80 seconds and a parallel one takes 20 seconds. What is the speedup?', a: ['4', '60', '100', '0.25'], c: 0 },
        { q: 'Why does adding more processors eventually stop making a program much faster?', a: ['Processors get tired', 'Part of the program must run sequentially', 'Programs cannot use more than two processors', 'Networks are illegal'], c: 1 }
      ],
      reflect: ['Describe a group project. Which parts could be done at the same time, and which had to be done in order?', 'Answers vary. Look for parallel parts (research by different people) and a sequential part (combining and presenting).'],
      E: { pics: [['👩‍🍳👨‍🍳 Several processors working at the same time is…', ['parallel', 'sequential', 'lossy'], 0], ['🌍💻 Many networked computers on one problem is…', ['distributed', 'sorted', 'binary'], 0]],
        bank: ['sequential', 'parallel', 'speedup', 'sum'], frames: [['___ computing does one step at a time.', 'sequential'], ['___ computing uses several processors at once.', 'parallel'], ['___ is sequential time divided by parallel time.', 'speedup'], ['Sequential time is the ___ of all task times.', 'sum']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
