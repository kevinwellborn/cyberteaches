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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which best describes the Internet?","a":["A single large computer","A network of networks that uses open protocols","A collection of web pages","A company that provides email"],"c":1},
    {"q":"Which protocol is responsible for reliable, ordered delivery of packets?","a":["IP","HTTP","TCP","UDP"],"c":2},
    {"q":"Which statement about packets is true?","a":["All packets of a message must follow the same path","Packets may arrive out of order and are reassembled by the receiver","Packets contain no information about their destination","A message is always sent as one packet"],"c":1},
    {"q":"What is the relationship between the Internet and the World Wide Web?","a":["They are two names for the same thing","The Web is a system of linked pages that is accessed using the Internet","The Internet is part of the Web","They are not related"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which best describes redundancy in a network?","a":["Using the fewest possible connections","Including extra paths or components so the network works when some fail","Sending every packet twice","Blocking unused devices"],"c":1},
    {"q":"Why is the Internet considered fault tolerant?","a":["It has no failures","There are usually multiple paths between devices, so data can be rerouted","It is owned by one company","It uses only one protocol"],"c":1},
    {"q":"Devices P and Q are joined by exactly two separate paths that share no connections. What is the minimum number of connections that must fail to disconnect them?","a":["1","2","3","0"],"c":1},
    {"q":"What is a tradeoff of adding redundancy?","a":["Lower reliability","Higher cost for equipment","Fewer possible paths","Slower protocols"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which describes parallel computing?","a":["One task at a time, in order","A program split into parts that run at the same time on several processors","Saving files online","A network with one path"],"c":1},
    {"q":"Tasks take 10, 20 and 30 seconds. What is the sequential time?","a":["20 seconds","30 seconds","60 seconds","6,000 seconds"],"c":2},
    {"q":"A sequential solution takes 80 seconds and a parallel one takes 20 seconds. What is the speedup?","a":["4","60","100","0.25"],"c":0},
    {"q":"Why does adding more processors eventually stop making a program much faster?","a":["Processors get tired","Part of the program must run sequentially","Programs cannot use more than two processors","Networks are illegal"],"c":1}
  ] } }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
