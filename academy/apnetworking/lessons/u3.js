// AP Networking Classroom Edition · Unit 3: Managing Many Connections. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(APN){
APN.lesson({
  id: '3.1', title: 'Planning a Network', tagline: 'Choosing the devices, wireless networks and wired connections for a bigger network',
  goal: 'Plan a network for an organization or event: group endpoint devices by role, decide how many wireless access points are needed, and count the switch ports, cables and switches for the wired devices.',
  learn: [
    { h: 'From a home to many connections', html: `<p>In Units 1 and 2 you managed one device and then a home or small office. In Unit 3 the network gets bigger: a school, a clinic, a store or a gaming tournament with hundreds of people. Before anyone buys a cable, a network technician makes a <b>plan</b>.</p>
      <p>The first step is to list the <b>endpoint devices</b> and sort them by <b>role</b>: what each device is for and who uses it.</p>
      <ul><li><b>Phones, tablets and laptops</b> of visitors or players: they move around and need Wi-Fi.</li>
      <li><b>High-performance machines</b>, like gaming PCs or video editing stations: they need fast, steady connections with low delay.</li>
      <li><b>Management and staff computers</b>: they need access to the organization's private systems.</li>
      <li><b>Servers, printers and cameras</b>: they stay in one place and must always be reachable.</li></ul>`,
      tip: 'Grouping devices by role is not just neat paperwork. The groups you make now become the network segments, VLANs and firewall rules you build later in this unit.' },
    { h: 'Wireless networks and WAP capacity', html: `<p>Most organizations run more than one wireless network (more than one <b>SSID</b>):</p>
      <ul><li>A <b>guest network</b> for visitors: internet only, kept away from private systems.</li>
      <li>An <b>internal network</b> for staff devices that need private resources.</li>
      <li>An <b>administrator network</b> for the people who manage the network itself, with the strongest protection.</li></ul>
      <p>A <b>wireless access point (WAP)</b> can only serve so many devices at once. A good planning rule is about <b>30 to 50 mobile devices</b> or about <b>20 computers</b> per WAP. Walls, floors and distance block the signal, so separate rooms need their own WAPs.</p>`,
      scene: { paper: 'Event hall: 240 phones expected\nOne WAP serves up to 40 phones\n240 ÷ 40 = 6 WAPs (round up if there is a remainder)' },
      tip: 'Always round up. If 250 phones need WAPs that serve 40 each, 250 ÷ 40 = 6.25, so you need 7 WAPs, not 6.' },
    { h: 'Wired connections and switch ports', html: `<p>Use <b>wired</b> (Ethernet) connections for devices that need reliability, low delay or big transfers: gaming stations, servers, desktop computers, printers and cameras that stay in one place.</p>
      <p>Every wired device needs a <b>switch port</b>. So does every WAP, because WAPs connect back to the network with a cable. Add one more port for the <b>uplink</b> that connects the switch to the router or to another switch.</p>
      <p><b>Ports needed = wired devices + WAPs + uplinks.</b> If one switch does not have enough ports, add a second switch and connect the two.</p>
      <p>The <b>router</b> connects the network to the internet and connects the separate parts (segments) of the network to each other. For every device, the router is the <b>default gateway</b>.</p>`,
      scene: { table: [['Item', 'Count', 'Switch ports'], ['Gaming PCs (wired)', '16', '16'], ['Judges\' laptops (wired)', '4', '4'], ['Stream server', '1', '1'], ['WAPs', '3', '3'], ['Uplink to router', '1', '1'], ['Total', '', '25']] },
      tip: 'A 24-port switch is not enough for 25 ports. You would need a 48-port switch or two switches connected together.' },
    { h: 'Putting the plan together', html: `<p>A complete equipment plan answers these questions:</p>
      <ol><li>Which devices are there, and what role does each one have?</li>
      <li>Which devices are wired and which use Wi-Fi?</li>
      <li>Which wireless networks (guest, internal, admin) are needed, and how many WAPs?</li>
      <li>How many switch ports, switches and cables?</li>
      <li>Where is the router (the default gateway), and how does it reach the internet?</li></ol>
      <p>Then check the plan against the needs: does every group get the speed, reliability and protection it needs, without paying for more than it needs?</p>`,
      tip: 'On the exam, show your arithmetic for WAPs and switch ports. A correct number with no work shown is hard for a reader to check.' }
  ],
  vocab: [['endpoint role', 'what a device is for and who uses it, like guest phone, gaming PC or server', 'función del dispositivo'],
    ['wireless access point (WAP)', 'a device that connects Wi-Fi devices to the wired network', 'punto de acceso inalámbrico'],
    ['SSID', 'the name of a wireless network', 'SSID (nombre de la red Wi-Fi)'],
    ['guest network', 'a wireless network for visitors with internet access only', 'red de invitados'],
    ['administrator network', 'a protected network used only by the people who manage the network', 'red de administración'],
    ['switch port', 'a connection on a switch where one cable plugs in', 'puerto del switch'],
    ['uplink', 'the cable that connects a switch to a router or to another switch', 'enlace ascendente'],
    ['default gateway', 'the router address a device sends traffic to when it leaves its own network', 'puerta de enlace predeterminada']],
  frames: ['The ___ should be wired because it needs ___.', 'We need ___ WAPs because ___ ÷ ___ = ___.', 'We need ___ switch ports: ___ devices + ___ WAPs + ___ uplink.', 'The guest network keeps ___ away from ___.'],
  recap: 'Plan before you build. Group devices by role, use Wi-Fi for devices that move and wired connections for devices that need speed and reliability. Divide the number of mobile devices by what one WAP can serve and round up. Count switch ports as wired devices + WAPs + uplinks. The router is the default gateway.',
  challenges: [
    { t: 'sort', q: 'Wired or wireless? Sort each device at a gaming tournament.', bins: ['Wired (Ethernet)', 'Wireless (Wi-Fi)'],
      items: [['Tournament gaming PCs', 0], ['Fans\' phones in the stands', 1], ['The server that streams the matches online', 0], ['A referee\'s tablet that moves between tables', 1], ['The scoreboard computer at the main desk', 0], ['Visitors\' laptops in the lobby', 1]],
      why: 'Devices that stay in one place and need speed, low delay or constant reliability (gaming PCs, the stream server, the scoreboard) should be wired. Devices that move with people use Wi-Fi.' },
    { t: 'mc', q: 'A school gym expects 280 phones at an assembly. One WAP can serve up to 40 phones in the open gym. What is the fewest number of WAPs that meets the need?', a: ['5', '6', '7', '8'], c: 2,
      no: { 1: '6 WAPs × 40 phones = 240 phones. That leaves 40 phones without a WAP.' },
      why: '280 ÷ 40 = 7 exactly, so 7 WAPs serve all 280 phones. If the division had a remainder, you would round up.' },
    { t: 'mc', q: 'A library has 130 visitor devices spread across two floors, 70 on the first floor and 60 on the second. One WAP serves up to 40 devices, and the floors block the signal. How many WAPs are needed?', a: ['3', '4', '5', '6'], c: 1,
      no: { 0: '130 ÷ 40 rounds up to 4, not 3. Also, each floor needs its own WAPs because the floors block the signal.' },
      why: 'Plan each floor on its own. First floor: 70 ÷ 40 = 1.75, round up to 2. Second floor: 60 ÷ 40 = 1.5, round up to 2. Total: 4 WAPs.' },
    { t: 'type', q: 'A computer lab has 18 wired desktops, 2 wired printers and 2 WAPs. One more port is needed for the uplink to the router. How many switch ports are needed in total? Type the number.', ans: ['23', 're:^23 ports?$'], ph: 'a number',
      near: ['22', 'Close! Did you count the uplink port to the router?'], hint: 'Ports = wired devices + WAPs + uplinks.',
      why: '18 desktops + 2 printers + 2 WAPs + 1 uplink = 23 ports. A 24-port switch would be enough, with 1 port to spare.' },
    { t: 'sort', q: 'Which wireless network should each person or device join?', bins: ['Guest network', 'Internal (staff) network', 'Administrator network'],
      items: [['A parent\'s phone at the school play', 0], ['A teacher\'s laptop that opens the grade book', 1], ['The IT technician who configures the switches', 2], ['A visiting speaker\'s laptop', 0], ['The front office computer that prints attendance', 1], ['The network manager\'s laptop used to change firewall rules', 2]],
      why: 'Visitors get the guest network (internet only). Staff who need private systems use the internal network. Only the people who manage the network itself use the administrator network.' },
    { t: 'mc', q: 'Why should the gaming PCs at a tournament be wired instead of using Wi-Fi?', a: ['Wired connections cost nothing to install', 'Wired connections give steadier speed and lower delay, with no interference from hundreds of phones', 'Wi-Fi cannot connect to the internet', 'Gaming PCs do not have Wi-Fi adapters'], c: 1,
      why: 'A cable gives each gaming PC a dedicated, steady connection with low delay. Wi-Fi is shared with every phone in the room and can suffer from interference.' },
    { t: 'spot', title: 'Check the equipment plan', q: 'A student wrote this plan for a 200-person conference. Tap every line with a <b>mistake</b>.',
      lines: ['Expected phones and laptops: 200. One WAP serves up to 40 devices.', 'WAPs needed: 200 ÷ 40 = 5.', 'Wired devices: 6 registration computers, 1 printer, 1 presentation server.', 'Switch ports: 6 + 1 + 1 = 8 ports.', 'The visitors and the registration computers share one Wi-Fi network.', 'The router is the default gateway for every device.'],
      c: [3, 4], hint: 'Check the port count against the formula, and check who shares a network.',
      why: 'The port count forgot the 5 WAPs and the uplink: 8 + 5 + 1 = 14 ports. Visitors should be on a separate guest network, not the network the registration computers use. The WAP math (200 ÷ 40 = 5) is correct.' },
    { t: 'multi', q: 'Which devices need a switch port? Choose all that apply.', a: ['A wired printer', 'Each wireless access point', 'A visitor\'s phone on Wi-Fi', 'The uplink to the router', 'A wired security camera'], c: [0, 1, 3, 4],
      why: 'Every cable that ends at the switch needs a port: wired devices, each WAP and the uplink. A phone on Wi-Fi connects to a WAP, not directly to the switch.' },
    { t: 'order', q: 'Put the steps of planning a network in a logical order.',
      items: ['List every device and group it by role', 'Decide which devices are wired and which use Wi-Fi', 'Choose the wireless networks and calculate the number of WAPs', 'Count the switch ports, switches and cables', 'Check the plan against each group\'s needs and the budget'],
      why: 'You cannot count WAPs or ports until you know the devices and how they connect. Checking the plan against the needs comes last, once every number is known.' },
    { t: 'mc', q: 'A switch has 24 ports. A plan needs 30 ports. What is the best solution?', a: ['Plug two devices into each port', 'Add a second switch and connect the two switches with an uplink', 'Move six wired devices to a guest Wi-Fi network', 'Remove the uplink to the router to free a port'], c: 1,
      why: 'Connecting a second switch adds more ports. Each port takes one cable, removing the uplink would cut the network off from the router, and moving wired devices to guest Wi-Fi breaks their needs.' },
    { t: 'type', q: 'What is the name for the router address that devices send traffic to when the traffic leaves their own network? Type the two-word term.', ans: ['default gateway', 'gateway', 'the default gateway'], ph: 'two words',
      near: ['router', 'Yes, it is the router. What is the router called in a device\'s settings?'], hint: 'It appears in ipconfig output.',
      why: 'The default gateway is the router\'s address on the local network. Devices send traffic to it whenever the destination is outside their own network.' },
    { t: 'mc', q: 'AP-style: A clinic is planning its network. It has 8 staff desktops with patient records, 1 printer, 2 WAPs, and a waiting room where patients use their phones. Which plan best meets the clinic\'s needs?',
      a: ['Put every device on one Wi-Fi network to save money', 'Wire the staff desktops and printer, and run an internal network for staff and a separate guest network for patients', 'Wire the patients\' phones so they get steady connections', 'Give patients the internal network password so they can use the printer'], c: 1,
      why: 'The staff desktops and printer stay in one place and handle private records, so they are wired and on the internal network. Patients get a separate guest network with internet only, which keeps them away from patient records.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"One WAP serves 40 phones. How many WAPs are needed for 120 phones?","a":["2","3","4","5"],"c":1},
    {"q":"Which device should be wired?","a":["A visitor's phone","A server that streams video all day","A tablet that moves between rooms","A guest's laptop"],"c":1},
    {"q":"Which wireless network is for visitors with internet access only?","a":["Administrator network","Internal network","Guest network","Server network"],"c":2},
    {"q":"What is the router called in a device's network settings?","a":["The DHCP pool","The default gateway","The SSID","The uplink"],"c":1}
  ] } }
});
APN.lesson({
  id: '3.2', title: 'Switching and Topologies', tagline: 'How data crosses a segmented network, ways to segment it, and how to connect it all',
  goal: 'Explain how data travels within and between network segments, compare ways to segment a network (physical, VLAN, subnet, SSID), choose a topology, and check an AI-generated network design.',
  learn: [
    { h: 'Same segment or different segment?', html: `<p>A big network is split into <b>segments</b>: smaller groups of devices, such as staff, guests and cameras. When a device sends data, it compares the destination's IP address with its own address and <b>subnet mask</b>:</p>
      <ul><li><b>Same segment:</b> the device sends the frame straight to the destination. The <b>switch</b> reads the destination <b>MAC address</b> and forwards the frame out of the right port.</li>
      <li><b>Different segment:</b> the device sends the frame to its <b>default gateway</b> (the router). The router reads the destination IP address, checks its <b>routing table</b> to find the right segment, and sends it on. A switch in that segment delivers it.</li></ul>`,
      scene: { paper: 'Staff laptop 10.0.1.25 → printer 10.0.1.40: same segment → switch delivers by MAC\nStaff laptop 10.0.1.25 → camera 10.0.3.12: different segment → router (gateway 10.0.1.1) → camera switch' },
      tip: 'Switches forward by MAC address inside a segment. Routers forward by IP address between segments.' },
    { h: 'Four ways to segment a network', html: `<ul><li><b>Physical segmentation:</b> separate switches and cables for each group. The strongest isolation, but the most expensive.</li>
      <li><b>VLAN (virtual LAN):</b> one switch is divided into separate virtual networks by assigning ports to VLANs. No new hardware is needed.</li>
      <li><b>Subnetting:</b> each segment gets its own range of IP addresses, so the router can route and filter traffic between ranges.</li>
      <li><b>Multiple SSIDs:</b> one WAP broadcasts several wireless networks (for example, Guest and Staff), and each SSID is mapped to its own VLAN.</li></ul>
      <p>Most organizations combine them: each VLAN gets its own subnet, and each SSID is mapped to a VLAN.</p>`,
      scene: { table: [['VLAN', 'Name', 'Subnet', 'SSID'], ['10', 'Staff', '10.0.1.0/24', 'Staff-WiFi'], ['20', 'Guest', '10.0.2.0/24', 'Guest-WiFi'], ['30', 'Cameras', '10.0.3.0/24', '(wired only)']] },
      tip: 'When a question says "without adding new hardware," the answer is usually VLANs.' },
    { h: 'Topologies', html: `<p>A <b>topology</b> is the layout of how devices and switches connect.</p>
      <ul><li><b>Star:</b> every device connects to one central switch. Cheap and easy to manage, but the central switch is a <b>single point of failure</b>: if it fails, everything on it goes down.</li>
      <li><b>Mesh:</b> devices or switches connect to many others, so traffic can take another path if one link fails. <b>Fault tolerant</b>, but it costs more and needs skilled staff.</li>
      <li><b>Hybrid:</b> a mix, such as stars in each building connected by a mesh of core switches.</li></ul>
      <p>Older bus and ring layouts are rarely used for new networks because one break can bring down the whole network.</p>`,
      tip: 'Choose a topology by the factors in the scenario: budget, how bad an outage would be, and whether there are staff to manage it.' },
    { h: 'Checking an AI-generated design', html: `<p>AI tools can draft a network design quickly, but you must check it. Give the AI a clear prompt: the traffic, the security needs, the need for redundancy and the building layout. Then look for:</p>
      <ul><li><b>Missing segments</b>, such as guests on the same network as staff.</li>
      <li><b>Requirements that are not met</b>, such as no redundancy when the scenario says the network must never go down.</li>
      <li><b>Poor device choices</b>, such as too few WAPs or a switch with too few ports.</li>
      <li><b>Too much complexity</b>, such as a full mesh for a tiny office with no IT staff.</li></ul>`,
      tip: 'Never deploy an AI design you have not checked against the requirements. You are responsible for the network, not the AI.' }
  ],
  vocab: [['segment', 'a smaller part of a network with its own group of devices', 'segmento'],
    ['VLAN', 'virtual LAN: a separate network created on a switch by assigning ports to it', 'VLAN (red virtual)'],
    ['subnetting', 'dividing a block of IP addresses into smaller ranges, one for each segment', 'subred (subnetting)'],
    ['routing table', 'a router\'s list of networks and where to send traffic for each one', 'tabla de enrutamiento'],
    ['topology', 'the layout of how devices and switches are connected', 'topología'],
    ['star topology', 'every device connects to one central switch', 'topología en estrella'],
    ['mesh topology', 'devices connect to many others, so there is more than one path', 'topología en malla'],
    ['single point of failure', 'one part that stops the whole network when it fails', 'punto único de falla']],
  frames: ['The destination is in the same/different segment, so the frame goes to ___.', 'I would use ___ segmentation because ___.', 'A ___ topology fits because ___.', 'The AI design is missing ___, which matters because ___.'],
  recap: 'Inside a segment, switches forward frames by MAC address. Between segments, traffic goes to the default gateway, and the router uses its routing table. Segment with separate hardware, VLANs, subnets or SSIDs mapped to VLANs. Star is cheap but has a single point of failure; mesh is fault tolerant but costly; hybrid mixes them. Always check AI designs against the requirements.',
  challenges: [
    { t: 'mc', scene: { paper: 'Laptop: 10.0.1.25 /24, gateway 10.0.1.1\nDestination: printer at 10.0.1.40' },
      q: 'How does the laptop\'s data reach the printer?', a: ['It goes to the router, which checks its routing table', 'It goes straight across the switch, which forwards it by MAC address', 'It goes to the internet and comes back', 'It cannot reach the printer'], c: 1,
      why: 'Both addresses are in 10.0.1.0/24, the same segment. The laptop sends the frame directly, and the switch forwards it to the printer\'s port using the MAC address.' },
    { t: 'mc', scene: { paper: 'Laptop: 10.0.1.25 /24, gateway 10.0.1.1\nDestination: camera at 10.0.3.12' },
      q: 'Where does the laptop send the data first?', a: ['Directly to the camera\'s MAC address', 'To its default gateway, 10.0.1.1', 'To the DNS server', 'To every device on the network'], c: 1,
      why: 'The camera is in 10.0.3.0, a different segment. Traffic for another segment always goes to the default gateway. The router then uses its routing table to forward it to the camera\'s segment.' },
    { t: 'sort', q: 'Which device does the job? Sort each task.', bins: ['Switch', 'Router'],
      items: [['Forwards a frame by MAC address inside one segment', 0], ['Uses a routing table to send traffic to another network', 1], ['Has many ports that wired devices plug into', 0], ['Acts as the default gateway for a segment', 1], ['Can be divided into VLANs by assigning ports', 0], ['Connects the organization to the internet', 1]],
      why: 'Switches connect devices inside a segment and forward by MAC address (and can be split into VLANs). Routers connect networks, forward by IP address using a routing table, and are the default gateway.' },
    { t: 'sort', q: 'Match each description to the segmentation method.', bins: ['Physical', 'VLAN', 'Subnetting', 'Multiple SSIDs'],
      items: [['Separate switches and cables for the payroll office', 0], ['Switch ports 1 to 12 are Staff, ports 13 to 24 are Cameras, on one switch', 1], ['Staff use 10.0.1.0/24 and guests use 10.0.2.0/24', 2], ['One WAP broadcasts "Staff-WiFi" and "Guest-WiFi"', 3]],
      why: 'Physical uses separate hardware. VLANs divide one switch by port. Subnetting gives each segment its own IP range. Multiple SSIDs give one WAP several wireless networks, each mapped to a VLAN.' },
    { t: 'mc', q: 'A school wants to separate its security cameras from student devices <b>without buying any new hardware</b>. Its switches support VLANs. Which method should it use?', a: ['Physical segmentation with new switches', 'VLANs on the existing switches', 'A mesh topology', 'A second internet connection'], c: 1,
      why: 'VLANs split an existing switch into separate virtual networks, so no new hardware is needed. Physical segmentation would mean buying new switches and cables.' },
    { t: 'mc', q: 'A small bakery has one switch that connects every device. Which is the biggest weakness of this star topology?', a: ['It is too expensive to install', 'The central switch is a single point of failure', 'Devices cannot reach the internet', 'It needs a full-time network engineer'], c: 1,
      why: 'In a star, every device depends on the central switch. If it fails, the whole network goes down. Stars are cheap and simple, which is why small businesses use them.' },
    { t: 'sort', q: 'Choose a topology for each organization.', bins: ['Star', 'Mesh or hybrid with redundant links'],
      items: [['A small family-owned shop with a tight budget and no IT staff', 0], ['A hospital where an outage could put patients at risk', 1], ['A stock trading company that loses money every second it is offline', 1], ['A two-room tutoring center', 0]],
      why: 'Small organizations with small budgets and no IT staff choose a simple star. Organizations where downtime is dangerous or very costly pay for the redundant paths of a mesh or hybrid design.' },
    { t: 'spot', title: 'Check the AI design', q: 'A student asked an AI to design a network for a tournament with players, fans and judges that "must not go down during matches." Tap every line that is a <b>problem</b>.',
      lines: ['VLAN 10 Players: gaming PCs, wired', 'VLAN 20 Judges: judges\' laptops, wired', 'Fans join the same Wi-Fi as the judges for simplicity', 'All switches connect to one core switch with no backup link', 'Each VLAN gets its own subnet', 'Six WAPs for 300 fans (50 per WAP)'],
      c: [2, 3], hint: 'Look for a missing segment and a requirement that is not met.',
      why: 'Fans must be on a separate guest network, not with the judges. The requirement says the network must not go down, but one core switch with no backup link is a single point of failure. The VLANs, subnets and 300 ÷ 50 = 6 WAPs are fine.' },
    { t: 'multi', q: 'Which details should you include in a prompt when you ask an AI to design a LAN? Choose all that apply.', a: ['How much and what kind of traffic the network carries', 'The security needs, such as keeping guests away from staff', 'Whether the network needs redundancy', 'The building layout', 'Your own administrator password'], c: [0, 1, 2, 3],
      why: 'A good prompt describes traffic, security, redundancy and layout so the design can meet the real requirements. Never give an AI tool a password.' },
    { t: 'order', q: 'A laptop in the Staff segment sends data to a server in the Server segment. Put the steps in order.',
      items: ['The laptop sees that the server\'s address is in a different segment', 'The laptop sends the frame to its default gateway', 'The router checks its routing table for the server\'s network', 'The router forwards the packet into the Server segment', 'The switch in the Server segment delivers the frame to the server by MAC address'],
      why: 'The laptop decides where to send the data by comparing addresses, uses the gateway for another segment, the router picks the path with its routing table, and the switch in the destination segment makes the final delivery.' },
    { t: 'type', q: 'What is the name for one part whose failure stops the whole network, like the central switch in a star? Type the term.', ans: ['single point of failure', 'a single point of failure', 'spof'], ph: 'four words',
      near: ['bottleneck', 'A bottleneck slows things down. What do you call a part that stops everything when it fails?'], hint: 'single ___ of ___',
      why: 'A single point of failure is any one part that takes down the whole network when it fails. Redundant links and devices remove single points of failure.' },
    { t: 'mc', q: 'AP-style: A hotel wants guests and staff to share the same WAPs, but guests must never reach the staff booking system. Which design best meets this requirement?',
      a: ['One SSID for everyone with a long password', 'Two SSIDs on the same WAPs, Guest mapped to a guest VLAN and Staff mapped to a staff VLAN, each with its own subnet', 'A mesh topology for the guest rooms', 'Give the booking system a public IP address'], c: 1,
      why: 'Multiple SSIDs let the same WAPs serve both groups. Mapping each SSID to its own VLAN and subnet keeps guest traffic separate, and the router can then block guests from the staff segment.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Inside one segment, a switch forwards frames using which address?","a":["IP address","MAC address","Port number","Website name"],"c":1},
    {"q":"Which method separates groups without new hardware?","a":["Physical segmentation","VLANs","A second router","New cables"],"c":1},
    {"q":"Which topology has a single point of failure at the center?","a":["Star","Mesh","Hybrid with redundant links","Full mesh"],"c":0},
    {"q":"Which is a problem to look for in an AI design?","a":["It uses VLANs","Guests share a network with staff","Each VLAN has its own subnet","It meets every requirement"],"c":1}
  ] } }
});
APN.lesson({
  id: '3.3', title: 'Configuring and Verifying a LAN', tagline: 'Static and DHCP settings, subnet masks and CIDR, and checking that the network works',
  goal: 'Configure devices with static or DHCP settings, convert between subnet masks and CIDR, decide whether two addresses are on the same network, and build and verify a LAN in the right order.',
  learn: [
    { h: 'Static settings and DHCP pools', html: `<p>Every device on a LAN needs three settings: an <b>IP address</b>, a <b>subnet mask</b> and a <b>default gateway</b>.</p>
      <ul><li><b>Static configuration:</b> a technician types the three settings by hand. Used for servers, printers, switches and WAPs, whose addresses must not change.</li>
      <li><b>DHCP:</b> a DHCP server (often the router) hands out settings automatically. A <b>DHCP pool</b> is set up with a range of addresses, the subnet mask, the default gateway and a <b>lease</b> time (how long a device keeps its address).</li></ul>
      <p>Verify a device's settings with <b>ipconfig</b> (Windows) or <b>ip a</b> / <b>ifconfig</b> (Linux and Mac). The MAC address appears as the <b>Physical Address</b>, hardware address or ether address.</p>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ipconfig /all', 'Physical Address. . . . : 3C-52-82-4A-9F-10', 'DHCP Enabled. . . . . . : Yes', 'IPv4 Address. . . . . . : 10.20.1.57', 'Subnet Mask . . . . . . : 255.255.255.0', 'Default Gateway . . . . : 10.20.1.1', 'Lease Obtained. . . . . : Monday 8:02 AM'] } } },
    { h: 'Subnet masks and CIDR', html: `<p>An IPv4 address has 32 bits, written as four numbers (octets) from 0 to 255. The <b>subnet mask</b> says which bits are the <b>network part</b> (1s) and which are the <b>host part</b> (0s).</p>
      <p><b>CIDR notation</b> writes the mask as a slash and the number of 1 bits. <b>/24</b> means 24 network bits: 255.255.255.0.</p>
      <p>The last octet of a mask can only be one of these values. Memorize them:</p>`,
      scene: { table: [['CIDR', 'Mask', 'Block size (256 − last octet)'], ['/24', '255.255.255.0', '256'], ['/25', '255.255.255.128', '128'], ['/26', '255.255.255.192', '64'], ['/27', '255.255.255.224', '32'], ['/28', '255.255.255.240', '16'], ['/29', '255.255.255.248', '8'], ['/30', '255.255.255.252', '4']] },
      tip: 'Each extra bit after /24 halves the block: 256, 128, 64, 32, 16, 8, 4.' },
    { h: 'Same network or not?', html: `<p>Two devices are on the same network when they have the <b>same mask</b> and the <b>same network bits</b>. For masks after /24, use the <b>block size</b>:</p>
      <ol><li>Block size = 256 − the last octet of the mask. For /26, 256 − 192 = <b>64</b>.</li>
      <li>The networks start at multiples of the block size: .0, .64, .128, .192.</li>
      <li>Find the block each address falls in. Same block = same network.</li></ol>
      <p>Example: 192.168.1.130/26 and 192.168.1.190/26. Both are in the block .128 to .191, so they are on the <b>same network</b>. But 192.168.1.60/26 is in .0 to .63, a different network.</p>`,
      tip: 'Devices on different networks need a router to talk to each other, even if they plug into the same switch.' },
    { h: 'Building and verifying a LAN', html: `<p>Order matters when you build a LAN:</p>
      <ol><li><b>Design first:</b> the diagram, segments and IP plan.</li>
      <li><b>Make and test cables</b> with a cable stripper, RJ45 connectors, a crimper and a cable tester. Label every cable. Wear safety glasses when cutting.</li>
      <li><b>Configure the switch</b> through a console cable (VLANs, port settings, a management address).</li>
      <li><b>Configure the router</b> as the default gateway for each segment, and its DHCP pools.</li>
      <li><b>Configure the WAPs</b>: SSID, WPA2 or WPA3 security and an IP address. Set up the internal network first, then a separate <b>guest</b> SSID with no access to internal resources (often with a <b>captive portal</b>, the sign-in page guests see first).</li>
      <li><b>Verify</b> with ipconfig and <b>ping</b> (which uses <b>ICMP</b>): ping the gateway, then a device in another segment, then the internet. For guests, check that the internet works and the internal network does <b>not</b>.</li></ol>`,
      tip: 'Verifying a guest network means testing both what should work and what should be blocked.' }
  ],
  vocab: [['static configuration', 'IP settings typed in by hand that do not change', 'configuración estática'],
    ['DHCP pool', 'the range of addresses a DHCP server hands out, with the mask, gateway and lease time', 'grupo de direcciones DHCP'],
    ['lease', 'how long a device may keep the address DHCP gave it', 'concesión (lease)'],
    ['subnet mask', 'a number that shows which part of an IP address is the network and which is the host', 'máscara de subred'],
    ['CIDR', 'writing a mask as a slash and the number of network bits, like /24', 'notación CIDR'],
    ['block size', '256 minus the last octet of the mask: how many addresses are in each network', 'tamaño de bloque'],
    ['ICMP', 'the protocol that ping uses to test whether a device answers', 'ICMP'],
    ['captive portal', 'a sign-in page a guest must see before using the Wi-Fi', 'portal cautivo']],
  frames: ['/___ means the mask is ___.', 'The block size is 256 − ___ = ___.', '___ and ___ are on the same/different network because ___.', 'To verify, I would ping ___ and expect ___.'],
  recap: 'Devices need an IP address, mask and gateway, set by hand (static) or by a DHCP pool with a lease. Verify with ipconfig. CIDR counts the 1 bits of the mask (/26 = 255.255.255.192). Block size = 256 − last mask octet; addresses in the same block share a network. Build in order: design, cables, switch, router, WAPs, then verify with ping.',
  challenges: [
    { t: 'sort', q: 'Static or DHCP? Sort each device.', bins: ['Static address', 'DHCP address'],
      items: [['The school\'s file server', 0], ['Students\' laptops', 1], ['The network printer everyone prints to', 0], ['Visitors\' phones on the guest Wi-Fi', 1], ['The managed switch in the closet', 0], ['Teachers\' tablets', 1]],
      why: 'Devices that others must always find at the same address (servers, printers, switches) get static addresses. Devices that come and go get addresses from a DHCP pool.' },
    { t: 'mc', q: 'What is the subnet mask for <b>/26</b>?', a: ['255.255.255.0', '255.255.255.128', '255.255.255.192', '255.255.255.224'], c: 2,
      no: { 1: '255.255.255.128 is /25. Each extra bit adds the next value: 128, then 192.' },
      why: '/26 is 24 bits plus 2 more. The last octet has its first two bits on: 128 + 64 = 192. So the mask is 255.255.255.192.' },
    { t: 'type', q: 'Convert the mask <b>255.255.255.240</b> to CIDR notation. Type it with the slash.', ans: ['/28', '28', 're:^/ ?28$'], ph: 'like /24',
      near: ['/27', '/27 is 255.255.255.224. 240 has one more bit turned on.'], hint: '128 + 64 + 32 + 16 = 240',
      why: '240 = 128 + 64 + 32 + 16, which is 4 bits. 24 + 4 = 28, so the mask is /28.' },
    { t: 'mc', q: 'What is the block size for a <b>/27</b> network?', a: ['16', '32', '64', '128'], c: 1,
      why: 'The /27 mask is 255.255.255.224. Block size = 256 − 224 = 32. The networks start at .0, .32, .64, .96 and so on.' },
    { t: 'mc', q: 'Are <b>192.168.1.130/26</b> and <b>192.168.1.190/26</b> on the same network?', a: ['Yes, both are in the block 192.168.1.128 to 192.168.1.191', 'No, because the last octets are different', 'No, because /26 networks hold only 26 addresses', 'Yes, because every address that starts with 192.168.1 is on the same network'], c: 0,
      no: { 3: 'That is only true for /24. With /26 the 192.168.1 addresses are split into four networks.' },
      why: 'Block size for /26 is 64, so the networks are .0, .64, .128 and .192. Both .130 and .190 fall in .128 to .191, the same network.' },
    { t: 'mc', q: 'Are <b>10.0.5.60/26</b> and <b>10.0.5.70/26</b> on the same network?', a: ['Yes, they are only 10 apart', 'No, .60 is in the .0 to .63 block and .70 is in the .64 to .127 block', 'Yes, because they share the same mask', 'No, because 10.0.5 addresses cannot use /26'], c: 1,
      why: 'Block size 64 gives blocks .0 to .63 and .64 to .127. The addresses fall in different blocks, so they are on different networks and need a router to talk, even if they are close in number.' },
    { t: 'order', q: 'Put the steps for building a new LAN in the right order.',
      items: ['Design the diagram, segments and IP plan', 'Make, test and label the cables', 'Configure the switch through the console cable', 'Configure the router as the default gateway and set up DHCP pools', 'Configure the WAPs with SSIDs and security', 'Verify with ipconfig and ping'],
      why: 'Plan before you build, then build from the physical layer up: cables, switch, router, WAPs. Verification comes last, once everything is connected and configured.' },
    { t: 'spot', title: 'Check the DHCP pool', q: 'A technician set up this DHCP pool for the Staff segment, 10.20.1.0/24, whose router is 10.20.1.1. Tap every setting that is <b>wrong</b>.',
      lines: ['Network: 10.20.1.0', 'Subnet mask: 255.255.0.0', 'Default gateway: 10.20.2.1', 'Address range: 10.20.1.100 to 10.20.1.199', 'Lease time: 8 hours', 'DNS server: 10.20.5.53'],
      c: [1, 2], hint: 'The segment is /24 and the router is 10.20.1.1.',
      why: 'A /24 network needs the mask 255.255.255.0, not 255.255.0.0. The gateway must be the router\'s address in this segment, 10.20.1.1, not 10.20.2.1. The range, lease and DNS server are fine.' },
    { t: 'multi', q: 'You just set up a guest SSID. Which tests show it is configured correctly? Choose all that apply.', a: ['A guest phone can open a public website', 'A guest phone cannot ping the staff file server', 'A guest phone sees the captive portal sign-in page', 'A guest phone can open the staff grade book', 'The guest network uses WPA2 or WPA3'], c: [0, 1, 2, 4],
      why: 'A correct guest network gives internet access, blocks internal resources, shows the captive portal and uses current security. If a guest can open the grade book, the guest network is not isolated.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ping 10.20.1.1', 'Reply from 10.20.1.1: time=1ms', '>ping 10.20.3.15', 'Reply from 10.20.3.15: time=2ms', '>ping 8.8.8.8', 'Request timed out.', 'Request timed out.'] } },
      q: 'A technician verifies a new LAN. What do these results show?', a: ['The PC cannot reach its gateway', 'The LAN and routing between segments work, but the path to the internet does not', 'The PC has an APIPA address', 'Every part of the network works'], c: 1,
      why: 'The gateway answers and so does a device in another segment (10.20.3.15), so the LAN and the router work. Only the internet test fails, so check the router\'s internet connection next.' },
    { t: 'type', q: 'Which protocol does the ping command use to test whether a device answers? Type its four-letter name.', ans: ['icmp', 'ICMP'], ph: '4 letters',
      near: ['tcp', 'TCP carries web pages. Ping uses a different protocol made for test and error messages.'], hint: 'Internet Control Message Protocol',
      why: 'Ping sends ICMP echo requests and waits for ICMP echo replies. ICMP carries test and error messages between devices.' },
    { t: 'mc', q: 'AP-style: A printer in the Staff segment (10.20.1.0/24) is given the static address 10.20.1.150. The DHCP pool for that segment is 10.20.1.100 to 10.20.1.199. Which problem is most likely to happen?',
      a: ['The printer will be on a different network from the staff', 'DHCP may give 10.20.1.150 to another device, causing an IP address conflict', 'The printer will get an APIPA address', 'The printer will need a new MAC address'], c: 1,
      why: 'The static address is inside the DHCP pool, so the DHCP server can hand the same address to a laptop. Two devices with one address cause a conflict. Choose a static address outside the pool, like 10.20.1.20, or use a DHCP reservation.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What is the mask for /24?","a":["255.0.0.0","255.255.0.0","255.255.255.0","255.255.255.255"],"c":2},
    {"q":"What is the block size for /26?","a":["26","32","64","192"],"c":2},
    {"q":"Which device should get a static address?","a":["A visitor's phone","A network printer","A student's laptop","A guest tablet"],"c":1},
    {"q":"Which command shows a Windows computer's IP address, mask and gateway?","a":["ping","ipconfig","tracert","nslookup"],"c":1}
  ] } }
});
APN.lesson({
  id: '3.4', title: 'Subnetting and Segmentation Security', tagline: 'Finding the weak spots in a segmented LAN, choosing controls, and carving an address block into subnets',
  goal: 'Identify threats to a segmented LAN and their impact, choose controls that apply least privilege, and divide an address block into subnets with the right size, network address, broadcast address and usable hosts.',
  learn: [
    { h: 'Threats to a segmented LAN', html: `<p>Segmenting a network only helps if the boundaries are built well. Common weak spots:</p>
      <ul><li><b>No separation</b>: guests, cameras and staff on one flat network.</li>
      <li><b>Weak Wi-Fi security</b>: an old protocol or a shared, easy password.</li>
      <li><b>Unknown devices</b> plugged into open switch ports.</li>
      <li><b>Weak firewall rules</b> that allow more than is needed.</li></ul>
      <p>These let attackers <b>intercept</b> data, spread <b>malware</b>, and move from one device to the next (<b>lateral movement</b>). Tie each impact to the CIA triad: stolen records hurt <b>confidentiality</b>, changed records hurt <b>integrity</b>, and a network that stops working hurts <b>availability</b>.</p>`,
      tip: 'In a written answer, connect each impact to the missing separation that allowed it: "Because guests share the staff network, a guest device could reach the payroll server and copy records."' },
    { h: 'Controls and least privilege', html: `<p><b>Least privilege</b> means every user, device and segment gets only the access it needs, and everything else is <b>denied by default</b>. Controls that build strong boundaries:</p>
      <ul><li><b>Separate segments</b>: an isolated guest Wi-Fi, a different IP range and DHCP pool for each segment, and physical separation for the most sensitive systems.</li>
      <li><b>Strong wireless security</b>: a unique SSID per segment, WPA2 or WPA3, and strong passwords.</li>
      <li><b>Control who connects</b>: MAC filtering, shutting down unused switch ports, and DHCP reservations for known devices.</li>
      <li><b>Only essential services</b> are allowed between segments; all other traffic is denied.</li></ul>` },
    { h: 'Subnetting step by step', html: `<p>To split one address block into subnets, plan each segment:</p>
      <ol><li>Count the hosts the segment needs and <b>add 2</b> (the network address and the broadcast address cannot be given to devices).</li>
      <li><b>Round up to the next power of 2</b>: 4, 8, 16, 32, 64, 128, 256. That is the block size.</li>
      <li>Find the <b>host bits</b>: 2<sup>n</sup> = block size. The CIDR is 32 − n.</li>
      <li><b>Usable hosts = 2<sup>n</sup> − 2.</b> The first address is the <b>network address</b>; the last is the <b>broadcast address</b>.</li>
      <li>Place the largest subnet first, and make sure no ranges <b>overlap</b>.</li></ol>`,
      scene: { table: [['Segment', 'Hosts', '+2', 'Block', 'CIDR', 'Range', 'Usable'], ['Guest', '100', '102', '128', '/25', '.0 to .127', '126'], ['Staff', '50', '52', '64', '/26', '.128 to .191', '62'], ['Cameras', '20', '22', '32', '/27', '.192 to .223', '30']] },
      tip: 'The most common mistake is forgetting the +2. A segment with 62 hosts fits in a /26 (62 usable), but a segment with 63 hosts needs a /25.' },
    { h: 'Reading a subnet plan', html: `<p>Once a plan exists, you can check any address against it. For the Staff subnet 192.168.50.128/26:</p>
      <ul><li>Network address: <b>192.168.50.128</b> (identifies the subnet; not given to a device)</li>
      <li>First usable host: 192.168.50.129 (often the gateway)</li>
      <li>Last usable host: 192.168.50.190</li>
      <li>Broadcast address: <b>192.168.50.191</b> (reaches every device in the subnet)</li></ul>
      <p>A device given 192.168.50.191 or an address outside .128 to .191 is configured wrong for the Staff subnet.</p>`,
      tip: 'Broadcast = network address + block size − 1. For .128 with block 64: 128 + 64 − 1 = 191.' }
  ],
  vocab: [['lateral movement', 'an attacker moving from one compromised device to others on the network', 'movimiento lateral'],
    ['least privilege', 'giving each user, device or segment only the access it needs', 'mínimo privilegio'],
    ['deny by default', 'blocking all traffic unless a rule allows it', 'denegar por defecto'],
    ['DHCP reservation', 'a setting that always gives one device the same address based on its MAC', 'reserva DHCP'],
    ['network address', 'the first address of a subnet, which identifies the subnet', 'dirección de red'],
    ['broadcast address', 'the last address of a subnet, which reaches every device in it', 'dirección de difusión (broadcast)'],
    ['usable hosts', 'the addresses in a subnet that can be given to devices: block size minus 2', 'hosts utilizables'],
    ['overlap', 'two subnets that share some of the same addresses, which must never happen', 'superposición']],
  frames: ['Because ___ is not separated, an attacker could ___, which hurts ___.', 'A control that applies least privilege is ___.', '___ hosts + 2 = ___, so the block is ___ and the CIDR is /___.', 'The network address is ___ and the broadcast address is ___.'],
  recap: 'Weak boundaries (no separation, weak Wi-Fi, unknown devices, loose rules) allow interception, malware and lateral movement. Apply least privilege and deny by default. To subnet: hosts + 2, round up to a power of 2, CIDR = 32 − host bits, usable = block − 2, first address = network, last = broadcast, no overlaps, largest first.',
  challenges: [
    { t: 'sort', q: 'Which part of the CIA triad does each impact hurt?', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['A guest device copies student records from the office server', 0], ['Malware changes grades in the grade book', 1], ['An infected camera floods the network and nobody can print or browse', 2], ['An attacker reads staff emails as they cross a flat network', 0], ['Someone edits the price list on the store\'s server', 1], ['The payment system is offline for an hour', 2]],
      why: 'Data that is seen or copied by the wrong people is a confidentiality impact. Data that is changed is an integrity impact. Systems that stop working are an availability impact.' },
    { t: 'mc', q: 'A school puts students, guests, cameras and the office computers on one flat network. A student\'s laptop gets malware. Which impact is the flat network most likely to make worse?', a: ['The malware can spread to the office computers through lateral movement', 'The student\'s laptop battery drains faster', 'The Wi-Fi password gets shorter', 'The malware can only affect the student\'s laptop'], c: 0,
      why: 'With no segments, every device can reach every other device, so malware can move laterally from the laptop to the office computers. Segmentation would contain it.' },
    { t: 'multi', q: 'Which controls apply <b>least privilege</b> to a segmented LAN? Choose all that apply.', a: ['Deny all traffic between segments except the services that are needed', 'Shut down switch ports that are not in use', 'Give every user the administrator Wi-Fi password', 'Keep the guest Wi-Fi isolated from internal segments', 'Allow all traffic between segments so nothing breaks'], c: [0, 1, 3],
      why: 'Least privilege gives only the access that is needed: deny by default, close unused ports and isolate guests. Sharing the admin password or allowing everything gives far more access than needed.' },
    { t: 'mc', q: 'A segment needs <b>50</b> hosts. What is the smallest subnet that fits?', a: ['/27 (30 usable hosts)', '/26 (62 usable hosts)', '/25 (126 usable hosts)', '/24 (254 usable hosts)'], c: 1,
      no: { 0: '/27 has only 32 − 2 = 30 usable hosts, which is fewer than 50.' },
      why: '50 + 2 = 52, which rounds up to 64. 64 = 2⁶, so there are 6 host bits and the CIDR is 32 − 6 = /26, with 64 − 2 = 62 usable hosts.' },
    { t: 'type', q: 'How many usable hosts does a <b>/28</b> subnet have? Type the number.', ans: ['14'], ph: 'a number',
      near: ['16', '16 is the block size. Subtract the network and broadcast addresses.'], hint: 'Usable = block size − 2',
      why: '/28 has 32 − 28 = 4 host bits. 2⁴ = 16 addresses, minus the network and broadcast addresses = 14 usable hosts.' },
    { t: 'mc', q: 'What is the broadcast address of <b>192.168.50.128/26</b>?', a: ['192.168.50.129', '192.168.50.190', '192.168.50.191', '192.168.50.255'], c: 2,
      no: { 1: '.190 is the last usable host. The broadcast address is one more.', 3: '.255 is the broadcast for the whole /24, not for this /26.' },
      why: 'A /26 block has 64 addresses. 128 + 64 − 1 = 191, so the broadcast address is 192.168.50.191.' },
    { t: 'spot', title: 'Check the subnet plan', q: 'A technician wrote this plan for 10.5.5.0/24. Tap every line with a <b>mistake</b>.',
      lines: ['Office: 100 hosts → 10.5.5.0/25 (.0 to .127)', 'Lab: 40 hosts → 10.5.5.128/27 (.128 to .159)', 'Printers: 10 hosts → 10.5.5.192/28 (.192 to .207)', 'Cameras: 12 hosts → 10.5.5.200/28 (.200 to .215)', 'Gateway for the Office: 10.5.5.1', 'Office broadcast: 10.5.5.127'],
      c: [1, 3], hint: 'Check each block size against the hosts + 2, and check for overlaps.',
      why: 'The Lab needs 40 + 2 = 42 addresses, so a /26 (64) is needed; a /27 has only 30 usable hosts. The Cameras range .200 to .215 overlaps the Printers range .192 to .207, and .200 is not even a /28 boundary (they start at multiples of 16). The Office lines are correct.' },
    { t: 'order', q: 'Put the subnetting steps in order.',
      items: ['Count the hosts the segment needs', 'Add 2 for the network and broadcast addresses', 'Round up to the next power of 2 to get the block size', 'Find the CIDR: 32 minus the host bits', 'Write the range from the network address to the broadcast address, with no overlaps'],
      why: 'Start from the need, add the two reserved addresses, find the block size and the CIDR, and then place the range so it does not overlap any other subnet.' },
    { t: 'mc', scene: { table: [['Segment', 'Subnet'], ['Guest', '192.168.50.0/25'], ['Staff', '192.168.50.128/26'], ['Cameras', '192.168.50.192/27']] },
      q: 'A camera is found with the address 192.168.50.230. What does that tell you?', a: ['It is correctly in the Cameras subnet', 'It is outside every subnet in the plan, so it is misconfigured or not an approved device', 'It is in the Staff subnet', 'It is the broadcast address of the Guest subnet'], c: 1,
      why: 'Cameras is .192 to .223 (block 32). The plan ends at .223, so .230 is outside every planned subnet. Find out why: a typo in a static address, or a device that should not be there.' },
    { t: 'sort', q: 'Is each control mainly about <b>separating segments</b> or about <b>controlling who connects</b>?', bins: ['Separating segments', 'Controlling who connects'],
      items: [['A different IP range and DHCP pool for each segment', 0], ['MAC filtering on a switch port', 1], ['An isolated guest Wi-Fi', 0], ['Shutting down unused switch ports', 1], ['Physical separation for the payment system', 0], ['DHCP reservations for known printers', 1]],
      why: 'Segment controls keep groups apart. Connection controls decide which devices are allowed onto the network in the first place. Strong LANs use both.' },
    { t: 'type', q: 'What is the network address of the subnet that contains <b>10.1.1.75/27</b>? Type the full address.', ans: ['10.1.1.64'], ph: 'like 10.1.1.0',
      near: ['10.1.1.0', 'That is the network for /24. With /27 the blocks are 32 addresses wide.'], hint: 'Blocks of 32: .0, .32, .64, .96…',
      why: 'For /27 the block size is 32, so the blocks start at .0, .32, .64 and .96. 75 is in .64 to .95, so the network address is 10.1.1.64.' },
    { t: 'mc', q: 'AP-style: A library has one flat network for patrons\' laptops, staff computers and the checkout system. Which change most directly protects the checkout system while following least privilege?',
      a: ['Give patrons a longer Wi-Fi password', 'Put patrons, staff and the checkout system in separate subnets and deny patron traffic to the checkout system by default', 'Buy faster laptops for the staff', 'Allow all traffic so the checkout system is always reachable'], c: 1,
      why: 'Separate subnets plus deny-by-default rules keep patrons away from the checkout system while staff keep the access they need. A longer password does not separate anyone.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"How many usable hosts does a /27 have?","a":["27","30","32","62"],"c":1},
    {"q":"A segment needs 14 hosts. Which is the smallest subnet that fits?","a":["/26","/27","/28","/29"],"c":2},
    {"q":"What is the first address of a subnet called?","a":["Broadcast address","Gateway","Network address","MAC address"],"c":2},
    {"q":"Which control applies least privilege?","a":["Allow all traffic between segments","Deny traffic by default and allow only needed services","Share one Wi-Fi password with everyone","Leave unused switch ports on"],"c":1}
  ] } }
});
APN.lesson({
  id: '3.5', title: 'Firewall Rules and Filtering', tagline: 'MAC filtering, choosing and placing firewalls, and writing ACL rules in the right order',
  goal: 'Explain how MAC filtering stops unknown devices and MAC flooding, choose a firewall type and placement for a scenario, and write and trace ACL rules using top-down, first-match order.',
  learn: [
    { h: 'MAC filtering and port security', html: `<p><b>MAC filtering</b> lets only approved MAC addresses use a switch port or a wireless network. <b>Port security</b> on a switch can also limit each port to one or two MAC addresses.</p>
      <p>This also stops <b>MAC flooding</b>. A switch remembers which MAC address is on which port in its <b>CAM table</b> (MAC address table). In a MAC flooding attack, an attacker sends frames from thousands of fake MAC addresses until the table overflows. A full table makes the switch <b>fail open</b>: it sends every frame out of every port, like a hub, so the attacker can capture traffic meant for others.</p>`,
      scene: { log: ['Switch# show port-security interface fa0/7', 'Port Security      : Enabled', 'Maximum MAC Addrs  : 1', 'Violation Mode     : Shutdown', 'Last Source Address: 3C:52:82:4A:9F:10', 'Security Violations: 0'] },
      tip: 'MAC addresses can be faked (spoofed), so MAC filtering is one layer of defense, not the only one.' },
    { h: 'Choosing a firewall', html: `<ul><li><b>Stateless</b> firewall: checks each packet on its own against the rules (addresses, ports, protocol). Simple and fast, but it does not remember connections.</li>
      <li><b>Stateful</b> firewall: tracks each connection, so it can allow replies to traffic that was started inside and block unexpected traffic. It also keeps logs.</li>
      <li><b>Next-generation firewall (NGFW)</b>: stateful, plus intrusion prevention and filtering by application (for example, allow a video app but block file sharing).</li></ul>
      <p>Placement matters as much as type:</p>
      <ul><li><b>Perimeter</b> firewall: between the organization and the internet.</li>
      <li><b>Internal</b> firewall: between segments, or around a <b>DMZ (screened subnet)</b>, the segment for public servers like a website, so a hacked web server cannot reach the internal network.</li>
      <li><b>Host-based</b> firewall: on each device, protecting it wherever it goes.</li></ul>`,
      tip: 'A firewall question usually has two decisions: which type, and where it goes. Answer both.' },
    { h: 'ACL rules: top to bottom, first match wins', html: `<p>An <b>access control list (ACL)</b> is the ordered list of rules a firewall or router checks. For each packet:</p>
      <ol><li>Start at the top rule.</li>
      <li>The <b>first rule that matches</b> is applied, and checking stops.</li>
      <li>If no ALLOW rule matches, the <b>DENY ALL</b> rule at the bottom blocks it (deny by default).</li></ol>
      <p>Common choices: allow HTTPS (443), DNS (53) and SSH (22) for administrators; deny insecure HTTP (80), Telnet (23) and FTP (21).</p>`,
      scene: { table: [['Rule', 'Action', 'Protocol', 'Source', 'Destination', 'Port'], ['1', 'ALLOW', 'TCP', 'any', 'web server', '443'], ['2', 'ALLOW', 'UDP', 'any', 'DNS server', '53'], ['3', 'ALLOW', 'TCP', 'admin segment', 'any', '22'], ['4', 'DENY', 'TCP', 'any', 'any', '23'], ['5', 'DENY', 'ALL', 'any', 'any', 'any']] },
      tip: 'Put specific rules above broad ones. A DENY ALL at the top would block everything, because every packet matches it first.' },
    { h: 'Tracing a packet through an ACL', html: `<p>To decide what happens to a packet, read the rules from the top and ask for each one: does the <b>protocol</b>, <b>source</b>, <b>destination</b> and <b>port</b> all match?</p>
      <p>Example with the rules above: a guest laptop opens an SSH session (port 22) to the web server.</p>
      <ul><li>Rule 1: port 443 only. No match.</li>
      <li>Rule 2: UDP 53 only. No match.</li>
      <li>Rule 3: source must be the admin segment. The guest is not. No match.</li>
      <li>Rule 4: port 23 only. No match.</li>
      <li>Rule 5: DENY ALL matches. <b>Denied.</b></li></ul>` }
  ],
  vocab: [['MAC filtering', 'allowing only approved MAC addresses to connect', 'filtrado MAC'],
    ['CAM table', 'the table where a switch remembers which MAC address is on which port', 'tabla CAM (tabla de direcciones MAC)'],
    ['MAC flooding', 'an attack that fills a switch\'s CAM table with fake addresses so it sends frames everywhere', 'inundación MAC'],
    ['stateful firewall', 'a firewall that tracks connections and allows replies to traffic started inside', 'firewall con estado'],
    ['next-generation firewall (NGFW)', 'a stateful firewall that also prevents intrusions and filters by application', 'firewall de nueva generación'],
    ['DMZ (screened subnet)', 'a separate segment for public servers, kept apart from the internal network', 'DMZ (subred protegida)'],
    ['ACL', 'access control list: the ordered list of allow and deny rules', 'lista de control de acceso'],
    ['first match', 'the rule that applies is the first one from the top that matches the packet', 'primera coincidencia']],
  frames: ['Rule ___ matches first, so the packet is allowed/denied.', 'I would use a ___ firewall placed ___ because ___.', 'MAC filtering helps because ___.', 'The DENY ALL rule must go at the bottom because ___.'],
  recap: 'MAC filtering and port security allow only approved devices and stop MAC flooding, which makes a switch fail open. Stateless firewalls check each packet; stateful firewalls track connections and log; NGFWs add intrusion prevention and app filtering. Place them at the perimeter, between internal segments or around a DMZ, and on hosts. ACLs are read top to bottom, the first match wins, and DENY ALL goes last.',
  challenges: [
    { t: 'mc', q: 'An attacker sends frames from thousands of fake MAC addresses until a switch\'s CAM table is full. What happens next?', a: ['The switch shuts down for good', 'The switch fails open and sends frames out of every port, so the attacker can capture other people\'s traffic', 'The switch blocks every device', 'The router assigns new IP addresses'], c: 1,
      why: 'When the CAM table overflows, the switch no longer knows which port each MAC is on, so it floods frames out of every port, like a hub. MAC filtering and port security stop this attack.' },
    { t: 'sort', q: 'Which firewall type fits each description?', bins: ['Stateless', 'Stateful', 'Next-generation (NGFW)'],
      items: [['Checks each packet on its own, with no memory of connections', 0], ['Allows replies to connections started inside and keeps logs', 1], ['Blocks one app while allowing another and includes intrusion prevention', 2], ['The simplest and fastest choice for basic filtering', 0], ['Tracks every connection in a table', 1], ['Inspects traffic deeply enough to recognize the application', 2]],
      why: 'Stateless firewalls look at single packets. Stateful firewalls track connections and log. NGFWs are stateful firewalls with intrusion prevention and application filtering.' },
    { t: 'mc', q: 'A company hosts its public website on its own server. Where should the web server go so that, if it is hacked, the attacker cannot easily reach the staff computers?', a: ['On the staff segment, behind one perimeter firewall', 'In a DMZ (screened subnet), with an internal firewall between it and the staff segment', 'Outside every firewall, directly on the internet', 'On the guest Wi-Fi'], c: 1,
      why: 'A DMZ holds public servers in their own segment. The internal firewall blocks traffic from the DMZ to the staff segment, so a hacked web server cannot be used to reach internal systems.' },
    { t: 'mc', scene: { table: [['Rule', 'Action', 'Protocol', 'Source', 'Destination', 'Port'], ['1', 'ALLOW', 'TCP', 'any', '10.20.5.10', '443'], ['2', 'ALLOW', 'UDP', 'any', '10.20.5.53', '53'], ['3', 'ALLOW', 'TCP', '10.20.1.0/24', 'any', '22'], ['4', 'DENY', 'TCP', 'any', 'any', '23'], ['5', 'DENY', 'ALL', 'any', 'any', 'any']] },
      q: 'A staff laptop (10.20.1.40) tries to reach the web server at 10.20.5.10 on port 80 (HTTP). Which of the following best describes the result?', a: ['It is allowed by rule 1', 'It is allowed by rule 3', 'It is denied by rule 4', 'It is denied by rule 5'], c: 3,
      no: { 1: 'Rule 3 matches the staff source, but only for port 22.' },
      why: 'Rule 1 allows only port 443, rule 2 only UDP 53, rule 3 only port 22, and rule 4 only port 23. Port 80 matches no ALLOW rule, so the DENY ALL in rule 5 blocks it.' },
    { t: 'mc', scene: { table: [['Rule', 'Action', 'Protocol', 'Source', 'Destination', 'Port'], ['1', 'ALLOW', 'TCP', 'any', '10.20.5.10', '443'], ['2', 'ALLOW', 'UDP', 'any', '10.20.5.53', '53'], ['3', 'ALLOW', 'TCP', '10.20.1.0/24', 'any', '22'], ['4', 'DENY', 'TCP', 'any', 'any', '23'], ['5', 'DENY', 'ALL', 'any', 'any', 'any']] },
      q: 'Using the same ACL, a staff laptop (10.20.1.40) opens an SSH session (port 22) to the web server. What happens?', a: ['Allowed by rule 1', 'Allowed by rule 3', 'Denied by rule 4', 'Denied by rule 5'], c: 1,
      why: 'Rule 1 needs port 443 and rule 2 needs UDP 53, so they do not match. Rule 3 matches: TCP, source in 10.20.1.0/24, any destination, port 22. The packet is allowed and checking stops.' },
    { t: 'mc', q: 'An administrator moves the DENY ALL rule from the bottom of an ACL to the top. Which of the following best describes the result?', a: ['Only Telnet traffic is blocked', 'All traffic that reaches the firewall is blocked', 'All traffic is allowed because DENY ALL is ignored at the top', 'Nothing changes, because order does not matter'], c: 1,
      why: 'Rules are read from the top and the first match wins. DENY ALL matches every packet, so at the top it blocks everything and no ALLOW rule below it is ever reached.' },
    { t: 'order', q: 'Put these ACL rules in the correct order from top to bottom.',
      items: ['ALLOW TCP from the admin segment to the switches on port 22', 'ALLOW TCP from any source to the web server on port 443', 'DENY TCP from any source to any destination on port 23 (Telnet)', 'DENY ALL'],
      why: 'Specific allow rules go first so they are reached. Specific deny rules can follow. The broad DENY ALL always goes last, so anything not allowed above is blocked by default.' },
    { t: 'spot', title: 'Review the ACL', q: 'A student wrote this ACL for a school. Tap every rule that is a <b>problem</b>.',
      lines: ['1  DENY ALL', '2  ALLOW TCP any → web server port 443', '3  ALLOW UDP any → DNS server port 53', '4  ALLOW TCP any → any port 23 (Telnet)', '5  ALLOW TCP admin segment → switches port 22'],
      c: [0, 3], hint: 'Think about order, and about protocols that send passwords in plain text.',
      why: 'DENY ALL at the top blocks everything, so it must move to the bottom. Telnet (port 23) sends passwords in plain text and should be denied; administrators should use SSH (port 22) instead, as rule 5 does.' },
    { t: 'multi', q: 'Which statements about MAC filtering are true? Choose all that apply.', a: ['It allows only approved MAC addresses to connect', 'It helps stop MAC flooding attacks', 'It cannot be fooled, because MAC addresses can never be changed', 'It works best as one layer of defense with others', 'It encrypts all traffic on the network'], c: [0, 1, 3],
      why: 'MAC filtering limits which devices connect and helps stop MAC flooding. MAC addresses can be spoofed, so it should be combined with other controls. It does not encrypt anything.' },
    { t: 'sort', q: 'Where should each firewall go?', bins: ['Perimeter', 'Internal (between segments or around a DMZ)', 'Host-based'],
      items: [['Between the company network and the internet', 0], ['Between the public web server segment and the staff segment', 1], ['On a laptop that staff take to coffee shops', 2], ['Between the guest segment and the payroll segment', 1], ['On the router where the ISP line comes in', 0], ['On each server, as a last line of defense', 2]],
      why: 'Perimeter firewalls guard the edge of the network. Internal firewalls control traffic between segments and around the DMZ. Host-based firewalls protect each device wherever it is.' },
    { t: 'type', q: 'In an ACL, rules are read from the top, and the first rule that matches is applied. What is the rule called that goes at the very bottom to block everything else? Type the two words.', ans: ['deny all', 'deny any', 'deny-all', 'implicit deny'], ph: 'two words',
      near: ['deny', 'Deny what? The rule at the bottom blocks everything that is left.'], hint: 'DENY ___',
      why: 'DENY ALL at the bottom is deny by default: anything that no rule above allowed is blocked.' },
    { t: 'mc', q: 'AP-style: A small online store wants to block a file-sharing app on staff computers while allowing its video meeting app, and it also wants protection from intrusion attempts. Which firewall best meets these needs?',
      a: ['A stateless firewall', 'A stateful firewall with only port rules', 'A next-generation firewall (NGFW) at the perimeter', 'MAC filtering on the guest Wi-Fi'], c: 2,
      why: 'Only an NGFW can recognize and filter traffic by application and includes intrusion prevention. Port rules alone cannot tell two apps apart if they use the same ports.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"In an ACL, which rule is applied?","a":["The last rule that matches","The first rule that matches","The most specific rule anywhere","Every rule that matches"],"c":1},
    {"q":"Which firewall tracks connections and keeps logs?","a":["Stateless","Stateful","MAC filter","Hub"],"c":1},
    {"q":"Where should a public web server go?","a":["On the staff segment","In a DMZ","On the guest Wi-Fi","In the payroll office"],"c":1},
    {"q":"What does a MAC flooding attack overflow?","a":["The DHCP pool","The CAM table","The routing table","The DNS cache"],"c":1}
  ] } }
});
APN.lesson({
  id: '3.6', title: 'Fixing a Segmented LAN', tagline: 'Documenting a network, matching evidence to root causes, and fixing and verifying problems',
  goal: 'Document a segmented LAN, use tools like ipconfig, ping, a signal analyzer and a power analyzer to find the root cause of a problem, and choose and verify a solution.',
  learn: [
    { h: 'Document the network first', html: `<p>When something breaks in a big network, good documentation saves hours. A complete network document has:</p>
      <ul><li>A <b>labeled diagram</b> of switches, routers, WAPs and segments.</li>
      <li>Every device's <b>name and role</b>.</li>
      <li>The <b>IP scheme</b>: each subnet, its gateway, its DHCP pool and every static address.</li>
      <li>Each <b>segment and its firewall rules</b>.</li>
      <li>An <b>update log</b>: what changed, when, who changed it and why.</li></ul>
      <p>With this document, a technician can compare what a device <i>should</i> have with what it <i>does</i> have.</p>`,
      tip: 'Most outages start with a change. The update log is often the fastest way to find what broke.' },
    { h: 'Match the evidence to the root cause', html: `<p>Each kind of evidence points to a likely root cause and the tool that shows it:</p>`,
      scene: { table: [['Evidence', 'Likely root cause', 'Tool'], ['169.254.x.x address (APIPA)', 'Device got no address from DHCP (pool full, DHCP down)', 'ipconfig'], ['Gateway or mask does not match the document', 'Wrong static settings', 'ipconfig vs. the IP scheme'], ['Gateway answers but another segment does not', 'A firewall rule blocks the path', 'ping, firewall log'], ['Signal below −70 dBm, or lots of noise', 'Weak Wi-Fi: distance, walls or interference', 'Wi-Fi signal analyzer'], ['Device reboots; outlet reads under 110 V', 'Power problem', 'Power analyzer']] },
      tip: 'Signal strength is measured in dBm, and the numbers are negative. −50 dBm is strong; −80 dBm is weak. Closer to zero is better.' },
    { h: 'Fix the root cause', html: `<ul><li><b>DHCP problem:</b> restart the DHCP service, expand the pool, or shorten the lease time so old addresses are freed.</li>
      <li><b>Wrong gateway or mask:</b> correct the settings to match the IP scheme (or set the device back to DHCP).</li>
      <li><b>Blocked path:</b> reorder or correct the firewall rules, keeping least privilege.</li>
      <li><b>Weak Wi-Fi:</b> move the WAP, clear obstructions, add a WAP, or move away from sources of interference (EMI), like microwaves or motors.</li>
      <li><b>Power problem:</b> move the device to a dedicated circuit or add a <b>UPS</b> (uninterruptible power supply).</li></ul>`,
      tip: 'A complete answer has three parts: the root cause (with the evidence), the solution, and how you will verify it.' },
    { h: 'Verify, then document', html: `<p>After the fix, prove it worked:</p>
      <ul><li>Check the device's settings with <b>ipconfig</b>.</li>
      <li><b>Ping</b> the gateway, a device in another segment that should be reachable, and the internet.</li>
      <li>Check that traffic that should be <b>blocked</b> is still blocked.</li>
      <li>For Wi-Fi, measure the signal again where the users sit.</li></ul>
      <p>Then update the network document and the log: the symptom, the evidence, the root cause, the fix and the result.</p>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ipconfig', 'IPv4 Address . . : 10.0.30.45', 'Subnet Mask . . . : 255.255.255.192', 'Default Gateway . : 10.0.30.1', '>ping 10.0.30.1', 'Reply from 10.0.30.1: time=1ms', '>ping 10.0.10.20', 'Reply from 10.0.10.20: time=2ms'] } } }
  ],
  vocab: [['network documentation', 'the diagram, device list, IP scheme, rules and change log for a network', 'documentación de la red'],
    ['update log', 'a record of every change: what, when, who and why', 'registro de cambios'],
    ['IP scheme', 'the plan of subnets, gateways, DHCP pools and static addresses', 'esquema de direcciones IP'],
    ['dBm', 'the unit for Wi-Fi signal strength; closer to zero is stronger', 'dBm'],
    ['signal analyzer', 'a tool that measures Wi-Fi signal strength and interference', 'analizador de señal'],
    ['power analyzer', 'a tool that measures the voltage and quality of electrical power', 'analizador de energía'],
    ['UPS', 'uninterruptible power supply: a battery that keeps devices running when the power drops', 'SAI (UPS)'],
    ['EMI', 'electromagnetic interference from things like motors and microwaves', 'interferencia electromagnética']],
  frames: ['The evidence ___ points to ___ as the root cause.', 'I would use ___ to confirm it.', 'The solution is ___ because ___.', 'To verify, I would ___ and expect ___.'],
  recap: 'Keep a network document: diagram, devices and roles, IP scheme, segments and rules, and an update log. Match evidence to root causes: APIPA means DHCP, mismatched gateway or mask means wrong settings, a blocked path means a firewall rule, below −70 dBm means weak Wi-Fi, reboots and low voltage mean power. Fix the root cause, verify internal and external access, and document it.',
  challenges: [
    { t: 'sort', q: 'Match each piece of evidence to its most likely root cause.', bins: ['DHCP problem', 'Wrong static settings', 'Firewall rule', 'Weak Wi-Fi'],
      items: [['A laptop shows 169.254.12.80', 0], ['A PC\'s gateway is 10.0.20.1, but its segment\'s gateway is 10.0.30.1', 1], ['A laptop pings its gateway but not the server segment, and the log shows "DENY"', 2], ['A tablet in the back room reads −82 dBm', 3], ['Twenty new laptops joined and the last few get no address', 0], ['A printer\'s mask is 255.255.0.0 in a /24 segment', 1]],
      why: 'APIPA addresses and new devices that get no address mean a DHCP problem. A gateway or mask that does not match the IP scheme means wrong settings. A blocked path with a DENY entry means a firewall rule. A signal far below −70 dBm is weak Wi-Fi.' },
    { t: 'mc', q: 'Which Wi-Fi signal reading is the <b>strongest</b>?', a: ['−85 dBm', '−72 dBm', '−60 dBm', '−48 dBm'], c: 3,
      why: 'dBm readings are negative, and the closer to zero, the stronger the signal. −48 dBm is the strongest; −85 dBm is very weak.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ipconfig', 'IPv4 Address . . : 169.254.201.7', 'Subnet Mask . . . : 255.255.0.0', 'Default Gateway . : '] } },
      q: 'Thirty new laptops arrived this morning, and now several of them show this. The DHCP pool for the segment is 10.0.40.100 to 10.0.40.130 with a 7-day lease. Which solution fixes the root cause?', a: ['Replace the laptops\' network cards', 'Expand the DHCP pool or shorten the lease time', 'Move the WAP closer', 'Add a UPS'], c: 1,
      why: 'The 169.254 addresses mean the laptops got no address from DHCP. A pool of 31 addresses with a 7-day lease filled up when 30 new laptops joined. Expanding the pool (or shortening the lease) frees addresses.' },
    { t: 'mc', scene: { table: [['Segment', 'Subnet', 'Gateway'], ['Judges', '10.0.30.0/26', '10.0.30.1'], ['Players', '10.0.10.0/24', '10.0.10.1']] },
      q: 'Judge-Laptop-3 is set to the static address 10.0.30.70 /26 with gateway 10.0.30.1. It cannot reach anything. What is the root cause?', a: ['The firewall blocks the judges', 'The address 10.0.30.70 is outside the Judges subnet (10.0.30.0 to 10.0.30.63)', 'The Wi-Fi signal is too weak', 'The laptop\'s power supply is failing'], c: 1,
      why: 'A /26 block has 64 addresses, so the Judges subnet is .0 to .63. The laptop\'s address .70 is in a different block, so it is not on the same network as its gateway. Give it a free address in .2 to .62.' },
    { t: 'multi', q: 'Which items belong in a complete network document? Choose all that apply.', a: ['A labeled diagram of the network', 'The IP scheme with subnets, gateways, pools and static addresses', 'Each segment\'s firewall rules', 'An update log of changes', 'Every user\'s personal password'], c: [0, 1, 2, 3],
      why: 'A network document describes the network so anyone can troubleshoot it. Users\' personal passwords never belong in it.' },
    { t: 'order', q: 'A user reports that a printer stopped working. Put the troubleshooting steps in order.',
      items: ['Read the update log to see what changed recently', 'Collect evidence with ipconfig and ping', 'Compare the evidence with the network document to find the root cause', 'Apply the fix', 'Verify the printer works and blocked paths are still blocked', 'Update the network document and the log'],
      why: 'Check what changed, gather evidence, compare it with what should be there, fix the root cause, verify both access and security, and record what you did.' },
    { t: 'spot', title: 'Audit the network document', q: 'A technician\'s network document has these entries. Tap every entry that is <b>incomplete or wrong</b>.',
      lines: ['Diagram: core switch, 3 access switches, router, 6 WAPs, all labeled', 'Staff subnet: 10.1.1.0/24, gateway 10.1.1.1, pool .100 to .199', 'Printer-2: static 10.1.1.150', 'Guest subnet: 10.1.2.0/24, gateway 10.1.2.1, pool .50 to .250', 'Firewall rules: "the usual ones"', 'Update log: Mon 9:15, J. Rivera, added VLAN 40 for cameras, approved by IT manager'],
      c: [2, 4], hint: 'Check static addresses against the pools, and check whether the rules are actually written down.',
      why: 'Printer-2\'s static address 10.1.1.150 is inside the Staff DHCP pool (.100 to .199), which can cause a conflict. "The usual ones" does not document any firewall rules; each rule must be listed. The other entries are complete.' },
    { t: 'mc', q: 'A WAP is mounted next to the break room microwave, and Wi-Fi drops every lunch period. What is the best solution?', a: ['Restart the router every day at lunch', 'Move the WAP away from the microwave to reduce interference', 'Shorten the DHCP lease', 'Add a firewall rule'], c: 1,
      why: 'Microwaves cause electromagnetic interference in the 2.4 GHz band. Moving the WAP away from the source fixes the root cause; restarting the router only treats the symptom.' },
    { t: 'mc', q: 'The core switch reboots several times a day. A power analyzer shows the outlet drops to 102 V whenever the server room air conditioner starts. Which solution fixes the root cause?', a: ['Replace every cable', 'Put the switch on a dedicated circuit or a UPS', 'Change the switch\'s IP address', 'Add another VLAN'], c: 1,
      why: 'Normal outlets in the US supply about 120 V. Drops below 110 V when a large motor starts can make equipment reboot. A dedicated circuit or a UPS gives the switch steady power.' },
    { t: 'type', q: 'What device keeps network equipment running on battery power when the electricity drops? Type its three-letter name.', ans: ['ups', 'UPS', 'uninterruptible power supply'], ph: '3 letters',
      near: ['surge protector', 'A surge protector stops spikes but has no battery. What device keeps things running?'], hint: 'uninterruptible power supply',
      why: 'A UPS has a battery that takes over instantly when the power drops, so switches, routers and servers keep running.' },
    { t: 'mc', scene: { log: ['Mon 08:02  Tech A  Moved ACL rule 7 (DENY ALL) above rule 4 to "clean up the list"', 'Mon 08:15  Help desk  Staff report the file server is unreachable', 'Mon 08:20  Help desk  Staff can still ping their gateway'] },
      q: 'Based on the update log, what is the most likely root cause, and how should it be fixed?', a: ['The DHCP pool is full; expand it', 'The DENY ALL rule was moved above the rule that allowed the file server; move DENY ALL back to the bottom', 'The file server lost power; add a UPS', 'The staff Wi-Fi is weak; add a WAP'], c: 1,
      why: 'The trouble started right after DENY ALL moved above rule 4. The gateway still answers, so the LAN works, but the path to the file server is now blocked by the first-match rule. Move DENY ALL back to the bottom, verify, and log the fix.' },
    { t: 'mc', q: 'AP-style: After fixing a firewall rule so that staff can reach the file server again, which verification is most complete?',
      a: ['Ask one user if it seems better', 'Ping the file server from a staff laptop, confirm the file share opens, and confirm that a guest device still cannot reach the file server', 'Restart the firewall', 'Check that the Wi-Fi signal is above −70 dBm'], c: 1,
      why: 'A complete verification proves the fix works (staff can ping and open the share) and proves the security still works (guests are still blocked). Then update the document and log.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which reading is the weakest Wi-Fi signal?","a":["−45 dBm","−60 dBm","−70 dBm","−85 dBm"],"c":3},
    {"q":"A 169.254 address points to a problem with…","a":["DHCP","DNS","Power","Firewall rules"],"c":0},
    {"q":"Which tool measures voltage at an outlet?","a":["ipconfig","Signal analyzer","Power analyzer","ping"],"c":2},
    {"q":"What should a network update log record?","a":["Users' passwords","What changed, when, who and why","Only the date the network was built","The color of each cable"],"c":1}
  ] } }
});
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
