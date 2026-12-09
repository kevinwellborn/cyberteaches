// AP Networking Classroom Edition · Unit 2: Managing My Shared Connections. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(APN){
APN.lesson({
  id: '2.1', title: 'Troubleshooting a Home Network', tagline: 'Finding the root cause when a home or small office network stops working',
  goal: 'Find the root cause of a home or small office network problem by narrowing down where it is, using lights, ipconfig and ping, and choose the best solution.',
  learn: [
    { h: 'The parts of a home network', html: `<p>A home or small office network is called a <b>SOHO</b> network (small office / home office). Most have the same parts:</p>
      <ul><li>The <b>modem</b> connects your home to your <b>internet service provider (ISP)</b> through a cable, phone line or fiber line.</li>
      <li>The <b>router</b> connects the devices in your home to each other and to the modem. Most home routers are also a <b>switch</b> (wired ports) and a <b>wireless access point</b> (Wi-Fi) in one box.</li>
      <li>The <b>endpoint devices</b>: laptops, phones, game consoles, smart TVs, printers and smart speakers.</li></ul>
      <p>Your router gives every device a <b>private IP address</b> and acts as the <b>default gateway</b>: the door that traffic uses to leave the home network.</p>`,
      scene: { paper: 'ISP ⇄ modem ⇄ router (switch + Wi-Fi) ⇄ laptop, phone, TV, printer' } },
    { h: 'Narrow it down: one device or everyone?', html: `<p>The first question in a SOHO problem is <b>how big is it?</b></p>
      <ul><li><b>One device</b> has a problem, but others work: look at that device (its settings, its Wi-Fi, its cable).</li>
      <li><b>Every device</b> has a problem: look at the shared parts (router, modem, ISP).</li>
      <li><b>Only one website or app</b> fails: the problem is probably that service, not your network.</li></ul>
      <p>Then <b>work from the device outward</b>: device → router → modem → ISP. Each step you prove works rules out part of the path.</p>`,
      tip: 'Indicator lights are free evidence. A modem "Online" or "Internet" light that is off or blinking orange usually means the connection to the ISP is down.' },
    { h: 'Tools for a network problem', html: `<ul><li><b>ipconfig</b> (Windows) or <b>ifconfig / ip a</b> (Mac and Linux) shows the device's IP address, subnet mask and default gateway.</li>
      <li><b>ping</b> the default gateway: if it answers, the device reaches the router. Then ping an address on the internet: if that fails, the problem is past the router.</li>
      <li>An address that starts with <b>169.254</b> is an <b>APIPA</b> address. The device gives itself one when it could not get an address from the router. It means "I could not reach the DHCP server," and the device cannot reach the internet.</li>
      <li>The router's <b>admin page</b> shows whether the internet (WAN) connection is up and which devices are connected.</li></ul>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ipconfig', 'IPv4 Address . . . . : 169.254.88.14', 'Subnet Mask . . . . . : 255.255.0.0', 'Default Gateway . . . : ', '>ping 192.168.1.1', 'Request timed out.', 'Request timed out.'] } },
      tip: 'This laptop has a 169.254 address and no default gateway. It never got an address from the router, so check its Wi-Fi connection or cable first.' },
    { h: 'Common root causes and fixes', html: `<ul><li><b>Loose or unplugged cable</b> (modem to router, or device to router): reseat the cable and check the link lights.</li>
      <li><b>Modem or router frozen</b>: restart them in order. Unplug both, plug in the <b>modem first</b> and wait until it is online, then the router.</li>
      <li><b>Wrong settings on one device</b> (a typed-in IP address or gateway that does not match the network): set it back to get an address automatically.</li>
      <li><b>ISP outage</b>: check the ISP's status page or app on your phone's mobile data. You wait or call the ISP; restarting your router will not help.</li>
      <li><b>Weak Wi-Fi</b> far from the router: move closer, use 5 GHz nearby, or add a mesh point.</li></ul>`,
      tip: 'Use the simplest fix that matches the evidence. Do not reset the router to factory settings unless you have to: it erases the Wi-Fi name, password and every setting.' }
  ],
  vocab: [['SOHO', 'small office / home office: a small network like the one in a home', 'red de oficina pequeña o de casa'],
    ['modem', 'the device that connects a home to the internet service provider', 'módem'],
    ['router', 'the device that connects home devices to each other and to the internet', 'enrutador (router)'],
    ['ISP', 'internet service provider: the company that sells internet service', 'proveedor de internet'],
    ['default gateway', 'the router address a device sends traffic to when it leaves the local network', 'puerta de enlace predeterminada'],
    ['ipconfig', 'a command that shows a device\'s IP address, subnet mask and default gateway', 'ipconfig'],
    ['APIPA', 'a 169.254 address a device gives itself when it cannot get one from the router', 'APIPA (dirección automática)'],
    ['indicator light', 'a small light on a device that shows power, link or internet status', 'luz indicadora']],
  frames: ['The problem affects ___, so I will check ___ first.', 'The ping to the gateway ___, which means ___.', 'The address 169.254 tells me ___.', 'The best fix is ___ because the evidence shows ___.'],
  recap: 'Find out how big the problem is (one device, everyone, one website), then test from the device outward: ipconfig, ping the gateway, ping the internet, check the router and modem lights. Fix the root cause with the simplest solution that matches the evidence.',
  challenges: [
    { t: 'sort', q: 'Where should you look first? Sort each problem by its scope.', bins: ['Look at that one device', 'Look at the router, modem or ISP', 'Probably that website or app'],
      items: [['Only Dad\'s laptop cannot get online; the phones and TV work', 0], ['No device in the house can load any website', 1], ['Everything works except one video game\'s servers', 2], ['The printer stopped printing from every laptop, but the internet works', 0], ['The modem\'s Internet light is off', 1], ['One shopping site shows an error on every device, but other sites load', 2]],
      why: 'If only one device fails, look at that device. If every device fails, look at the shared parts. If only one service fails everywhere, the problem is probably that service, not your network.' },
    { t: 'order', q: 'Ana\'s laptop cannot reach any website. Put the checks in a logical order, from the device outward.',
      items: ['Check whether other devices in the house can get online', 'Run ipconfig on the laptop to see its IP address and gateway', 'Ping the default gateway (the router)', 'Ping an address on the internet', 'Check the modem\'s lights and the router\'s internet (WAN) status'],
      why: 'Start by finding the scope, then test the laptop itself, then the path to the router, then past the router to the internet, and finally the modem and ISP. Each test that works rules out part of the path.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ipconfig', 'IPv4 Address . . . . : 169.254.31.7', 'Subnet Mask . . . . . : 255.255.0.0', 'Default Gateway . . . : '] } },
      q: 'What does this ipconfig output tell you?', a: ['The laptop has a normal home address and should work', 'The laptop could not get an address from the router, so it gave itself an APIPA address', 'The ISP is down for the whole town', 'The laptop has a static address that someone typed in'], c: 1,
      no: { 2: 'An ISP outage would not stop the laptop from getting an address from the router inside the home. Look at the first number of the address.' },
      why: 'A 169.254 address with no default gateway means the device could not reach the DHCP server on the router. Check its Wi-Fi connection or cable, then the router.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ping 192.168.1.1', 'Reply from 192.168.1.1: time=2ms', 'Reply from 192.168.1.1: time=3ms', '>ping 8.8.8.8', 'Request timed out.', 'Request timed out.'] } },
      q: 'Every device in the house shows the same results. The router is 192.168.1.1. Where is the problem most likely?', a: ['The laptop\'s network card', 'The Wi-Fi between the laptop and the router', 'Past the router: the modem, the cable to it, or the ISP', 'The website the user wanted'], c: 2,
      why: 'The router answers, so the device and the home network work. Nothing past the router answers, and every device is affected, so look at the router\'s internet connection, the modem and the ISP.' },
    { t: 'spot', title: 'Read the lights', q: 'A family says the internet is down on every device. Tap every observation that points to the <b>modem or the ISP connection</b>.',
      lines: ['Router: Power light solid green', 'Modem: Online light blinking orange', 'Router: Wi-Fi light solid green', 'Router admin page: Internet (WAN) status "Disconnected"', 'Laptop: connected to the home Wi-Fi with full bars', 'ISP app on a phone (mobile data): no outage reported in the area'],
      c: [1, 3], hint: 'Which lights and screens describe the connection to the internet, not the inside of the home?',
      why: 'A blinking orange Online light on the modem and a WAN status of "Disconnected" both show the link to the ISP is down. No outage reported means the problem is probably at the home, like a loose cable or a frozen modem.' },
    { t: 'order', q: 'The modem and router seem frozen. Put the steps to restart them in the right order.',
      items: ['Unplug the power from the router and the modem', 'Wait about 30 seconds', 'Plug in the modem first and wait until its Online light is steady', 'Plug in the router and wait for it to start', 'Test the internet on a device'],
      why: 'The modem must connect to the ISP before the router asks it for an internet address. Testing at the end verifies the fix.' },
    { t: 'mc', q: 'Only Leo\'s desktop cannot get online. ipconfig shows IP 192.168.0.50 and gateway 192.168.0.1, but every other device has an address like 192.168.1.x with gateway 192.168.1.1. What is the most likely root cause?',
      a: ['The ISP is down', 'Someone typed in (static) settings on the desktop that do not match the home network', 'The router\'s Wi-Fi is turned off', 'The desktop needs more memory'], c: 1,
      no: { 0: 'Every other device works, so the internet connection is fine. The problem is only on one device.' },
      why: 'The desktop is on a different network number (192.168.0) than the router (192.168.1), so it cannot reach the gateway. Setting the desktop back to "obtain an IP address automatically" fixes it.' },
    { t: 'multi', q: 'The modem\'s lights are all normal and the router\'s WAN status is "Connected," but no device gets online. Earlier today someone moved the desk. Which are reasonable next steps? Choose all that apply.',
      a: ['Check that the cable between the router\'s LAN ports and the devices or the Wi-Fi is working', 'Reset the router to factory settings right away', 'Run ipconfig on a device to see if it has a normal address and gateway', 'Ping the router from a device', 'Buy a new modem'], c: [0, 2, 3],
      why: 'With the modem and WAN connection fine, test the inside of the network: do devices have normal addresses, and can they reach the router? A factory reset or a new modem is drastic and not supported by the evidence.' },
    { t: 'mc', q: 'The ISP\'s app (opened on mobile data) shows "Outage in your area. Estimated fix: 4 PM." What is the best action?',
      a: ['Restart the router every 10 minutes until it works', 'Reset the router to factory settings', 'Wait for the ISP to fix it, and use a phone hotspot for urgent work', 'Replace all the Ethernet cables'], c: 2,
      why: 'The root cause is outside the home, so changes to your own equipment will not help. Wait for the ISP, and use another connection like a hotspot if needed.' },
    { t: 'mc', q: 'A student fixed the home internet by reseating the cable from the modem to the router. Which action <b>verifies</b> the fix?',
      a: ['Writing "fixed the cable" in a notebook', 'Checking that the WAN status is Connected and that several devices can load websites', 'Telling the family to call if it breaks again', 'Turning off the Wi-Fi'], c: 1,
      no: { 0: 'Writing it down is the document step, which comes after you verify.' },
      why: 'Verify by checking the evidence that showed the problem (the WAN status and the failed pings) and by testing the users\' normal work on more than one device.' },
    { t: 'type', q: 'Which Windows command shows a device\'s IP address, subnet mask and default gateway? Type the command.', ans: ['ipconfig', 'ipconfig /all'], ph: 'one word',
      near: ['ping', 'ping tests whether another device answers. Which command shows your own address settings?'], hint: 'It starts with "ip".',
      why: 'ipconfig shows the device\'s own address settings. On Mac and Linux, similar commands are ifconfig and ip a.' },
    { t: 'mc', q: 'AP-style: In a small office, every computer can print to the shared printer and open files on the office server, but no computer can load any website. The modem\'s Online light is off. Which is the most likely root cause?',
      a: ['Every computer has a wrong static IP address', 'The connection between the office and the ISP is down', 'The shared printer is broken', 'The office switch has failed'], c: 1,
      no: { 3: 'If the switch had failed, computers could not reach the printer or the server either.' },
      why: 'Local traffic (printer, server) works, so the inside of the network is fine. The modem\'s Online light is off and every computer is affected, so the link to the ISP is the problem.' }
  ],
  teacher: {
    overview: 'Students troubleshoot a home or small office (SOHO) network. They learn the parts of a SOHO network (modem, router with built-in switch and access point, endpoint devices, ISP), narrow a problem by scope (one device, everyone, one service), and test from the device outward with ipconfig, ping to the gateway and to the internet, indicator lights and the router admin page. They recognize APIPA addresses, wrong static settings, frozen equipment, loose cables and ISP outages, and choose the simplest fix that matches the evidence. The Unit 2 browser lab builds directly on this lesson.',
    objectives: ['Name the parts of a SOHO network and what each one does.', 'Narrow a network problem by its scope: one device, every device, or one service.', 'Use ipconfig, ping and indicator lights to find where along the path a connection fails.',
      'Explain what a 169.254 (APIPA) address means.', 'Choose and justify a solution for common SOHO root causes, then verify and document it.'],
    skills: [['Troubleshoot', 'determine the root cause of a SOHO network issue'], ['Troubleshoot', 'determine a solution to a SOHO network issue']],
    csta: ['3A-NI-04', '3A-CS-03', '2-NI-04'], cte: ['5.0', '4.0', '2.0'],
    wida: ['describe the path from a device to the internet using the words modem, router and ISP', 'explain a test result to a partner with the frame "The ping to the gateway ___, which means ___."', 'write a short note that documents the scope, evidence and fix of a network problem'],
    warmup: { title: 'The internet is down!', scene: { note: 'Your little brother yells: "The internet is broken!"\nWhat three questions would you ask him first?\nWhat would you look at before you touch any cables?' },
      prompt: 'Write your three questions. Share with a partner and circle the one that tells you the most.', reveal: 'The most useful question is about scope: is it only his device, every device, or one game or website? The answer tells you where to look first.' },
    teach: [
      { kicker: 'The parts', title: 'Inside a SOHO network', cards: [['ISP', 'The company that brings the internet to the home'], ['Modem', 'Connects the home to the ISP'], ['Router', 'Connects devices; switch + Wi-Fi in one box; the default gateway'], ['Endpoints', 'Laptops, phones, TVs, printers, smart speakers']], note: 'If possible, bring a home router and modem and point out the ports and lights.' },
      { kicker: 'Narrow it down', title: 'How big is the problem?', cards: [['One device', 'Check that device: settings, Wi-Fi, cable'], ['Every device', 'Check router, modem, ISP'], ['One site or app', 'Probably that service']], note: 'Then test from the device outward: device → router → modem → ISP.' },
      { kicker: 'Evidence', title: 'ipconfig, ping, lights', html: '<p><b>ipconfig</b>: my address, mask and gateway. <b>169.254</b> = no address from the router.</p><p><b>ping the gateway</b>: can I reach the router?</p><p><b>ping the internet</b>: can I get past the router?</p><p><b>Lights and admin page</b>: is the WAN connection up?</p>', note: 'Demo ipconfig and ping on the projector. Have students predict the result before you press Enter.' },
      { kicker: 'Decide', title: 'Match the evidence to a fix', cards: [['WAN down, ISP no outage', 'Reseat cables; restart modem, then router'], ['ISP outage', 'Wait or use a hotspot'], ['One device on wrong network', 'Set it to get an address automatically'], ['169.254 address', 'Reconnect Wi-Fi or cable; check the router']], note: 'Remind students: a factory reset erases every setting, so it is a last resort.' }
    ],
    guided: { title: 'Where is the problem?', items: [['ping gateway works; ping internet fails; all devices', 'Past the router: modem, cable or ISP'], ['169.254 address on one laptop only', 'That laptop is not getting an address: check its Wi-Fi or cable'], ['One device has 192.168.0.x; others 192.168.1.x', 'Wrong static settings: set to automatic'], ['Only one game\'s servers fail on every device', 'The game service, not the home network']] },
    misconceptions: ['"The Wi-Fi is down" and "the internet is down" are the same thing. Devices can be connected to Wi-Fi with full bars while the router\'s link to the ISP is down.', '"Resetting the router fixes everything." A factory reset erases every setting and rarely fixes the root cause.', '"Order does not matter when restarting." The modem must be online before the router starts.'],
    career: 'Desktop support technicians and ISP field technicians troubleshoot home and small office networks every day. Phone support agents walk customers through these same checks: lights, restarting in order, and ipconfig.',
    exit: { scene: { term: { title: 'Command Prompt', lines: ['>ping 192.168.1.1', 'Reply from 192.168.1.1: time=3ms', '>ping 8.8.8.8', 'Request timed out.'] } },
      qs: ['The router answers but the internet does not. Where is the problem?', 'Name one thing you would check next.', 'In what order do you restart the modem and router?'], a: 'Past the router (modem, cable to the modem, or ISP) · the modem lights, the WAN status, the ISP outage page · modem first, then the router.' },
    classwork: {
      A: { title: 'Scope it', skill: 'Troubleshoot', instr: 'For each problem, write the scope (one device, every device, or one service) and the first thing you would check.', cols: ['Problem', 'Scope', 'First check'],
        rows: [['Only the smart TV cannot stream; phones and laptops work fine', 'One device', 'The TV\'s Wi-Fi connection or cable, and its network settings'], ['No device can load any website; the modem\'s Online light is off', 'Every device', 'The modem and its cables; the ISP outage page'], ['One messaging app is down on every phone; everything else works', 'One service', 'The app\'s status page; nothing to fix at home'],
          ['A new laptop shows a 169.254 address', 'One device', 'Its Wi-Fi connection (right network and password) or cable'], ['Every device is very slow at 7 PM every night', 'Every device', 'How much bandwidth is being used (streaming, downloads) and the ISP plan speed']] },
      B: { title: 'Read the evidence', skill: 'Troubleshoot', scene: { table: [['Evidence', 'Result'], ['Scope', 'Every device in the house'], ['Laptop ipconfig', 'IP 192.168.1.42, gateway 192.168.1.1'], ['ping 192.168.1.1', '4 replies, 2 ms'], ['ping 8.8.8.8', 'Request timed out (4 of 4)'], ['Modem lights', 'Power green, Online blinking orange'], ['ISP outage page', 'No outage in your area']] },
        qs: [['Where is the root cause most likely? Use three pieces of evidence.', 3, 'Between the router and the ISP, most likely the modem or the cable to it. Evidence: the laptop has a normal address and reaches the router, nothing past the router answers, the modem\'s Online light is blinking orange, and the ISP reports no outage.'], ['Describe the fix, how you would verify it, and what you would document.', 3, 'Fix: check and reseat the cables between the modem and the wall and the router, then restart the modem first and the router second. Verify: the Online light is steady, the WAN status is Connected, and several devices load websites. Document: scope, evidence, steps taken, result.']] },
      C: { title: 'What should the technician do?', skill: 'Troubleshoot', instr: 'Write the next step and why.',
        items: [['A technician wants to factory reset the router because the internet is down. The ISP app shows an outage.', 'Do not reset. The root cause is the ISP outage; wait for the ISP or use a hotspot. A reset erases all settings and will not help.'], ['Only one desktop is offline. It has the address 10.0.0.25 and every other device has 192.168.1.x.', 'Set the desktop back to obtain an IP address automatically (DHCP), then run ipconfig and ping the gateway to verify.'], ['A laptop shows full Wi-Fi bars but cannot load anything. Other devices are fine.', 'Run ipconfig: check for a 169.254 address or wrong settings, make sure it joined the right network, then ping the gateway.']] },
      D: [
        { q: 'A device has the IP address 169.254.12.80. What does this most likely mean?', a: ['It has a normal home address', 'It could not get an address from the DHCP server on the router', 'It is directly on the internet', 'It is the router'], c: 1 },
        { q: 'A ping to the default gateway works, but a ping to an internet address fails on every device. Where is the problem?', a: ['On one laptop', 'Between the router and the internet', 'In the website', 'In the keyboard'], c: 1 },
        { q: 'When restarting home network equipment, which should be turned on first?', a: ['The router', 'The modem', 'The laptop', 'It does not matter'], c: 1 },
        { q: 'Only one device on a home network cannot get online, and all others work. Where should you look first?', a: ['The ISP', 'The modem', 'That one device', 'The power company'], c: 2 }
      ],
      reflect: ['Think about the last time the internet was "down" for you. Was it one device, every device, or one app? What do you think the root cause was?', 'Answers vary. Look for a clear scope and a cause that matches it.'],
      E: { pics: [['📡 This box connects your home to the ISP. It is a…', ['modem', 'printer', 'switch'], 0], ['🔢 169.254.x.x means the device…', ['did not get an address', 'is fast', 'is the router'], 0]],
        bank: ['modem', 'router', 'gateway', 'ipconfig'], frames: [['The ___ connects my home to the ISP.', 'modem'], ['The ___ connects all the devices in my home.', 'router'], ['I type ___ to see my IP address.', 'ipconfig'], ['The router is the default ___.', 'gateway']] }
    }
  }
});
APN.lesson({
  id: '2.2', title: 'MAC and IP Addresses', tagline: 'How devices are identified on a network, and how to document a network',
  goal: 'Explain MAC and IP addresses, recognize types of IPv4 addresses (private, public, loopback, APIPA), and document the devices on a network.',
  learn: [
    { h: 'Two kinds of address', html: `<p>Every device on a network has two important addresses, like a person has a fingerprint and a mailing address.</p>
      <ul><li>A <b>MAC address</b> is a <b>physical address</b> built into the network card by the maker. It is 48 bits, written as 12 <b>hexadecimal</b> digits, like <code>3C:52:82:4A:9F:10</code>. The first half identifies the maker. It is used to deliver data <b>inside the local network</b>.</li>
      <li>An <b>IP address</b> is a <b>logical address</b> given by the network, usually by the router. It can change when the device joins a different network. It is used to send data <b>between networks</b>, like across the internet.</li></ul>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ipconfig /all', 'Physical Address. . . : 3C-52-82-4A-9F-10', 'IPv4 Address. . . . . : 192.168.1.37', 'Subnet Mask . . . . . : 255.255.255.0', 'Default Gateway . . . : 192.168.1.1'] } },
      tip: 'Windows calls the MAC address the "Physical Address" and writes it with dashes. Other systems use colons. It is the same thing.' },
    { h: 'Reading an IPv4 address', html: `<p>An <b>IPv4</b> address has 32 bits, written as four numbers from <b>0 to 255</b> separated by dots, like <code>192.168.1.37</code>. Each number is called an <b>octet</b> (8 bits).</p>
      <p>The <b>subnet mask</b>, like <code>255.255.255.0</code>, shows which part of the address is the <b>network</b> and which part is the <b>host</b> (the device). With this mask, devices whose first three octets match (192.168.1) are on the same local network.</p>
      <p>An address like <code>192.168.1.300</code> is <b>not valid</b>, because 300 is more than 255.</p>` },
    { h: 'Types of IPv4 address', html: `<ul><li><b>Private</b> addresses are used inside homes, schools and businesses and are not used on the internet: <code>10.x.x.x</code>, <code>172.16.x.x</code> to <code>172.31.x.x</code>, and <code>192.168.x.x</code>.</li>
      <li>A <b>public</b> address is used on the internet. Your ISP gives your router one. The router uses <b>NAT</b> (network address translation) so all your devices share that one public address.</li>
      <li><b>Loopback</b>: <code>127.0.0.1</code> always means "this device." Pinging it tests the device's own network software.</li>
      <li><b>APIPA</b>: <code>169.254.x.x</code>, which a device gives itself when no DHCP server answers.</li></ul>`,
      scene: { table: [['Address', 'Type'], ['192.168.1.20', 'Private'], ['10.4.0.9', 'Private'], ['127.0.0.1', 'Loopback'], ['169.254.7.33', 'APIPA'], ['8.8.8.8', 'Public']] } },
    { h: 'Documenting a network', html: `<p>Network <b>documentation</b> is a record of every device so anyone can troubleshoot later. A simple table lists, for each device:</p>
      <ul><li>device name and type (laptop, printer, smart TV)</li><li>MAC address and IP address</li><li>how it connects (Wi-Fi or Ethernet, which port) and where it is</li><li>whether its IP is assigned automatically (dynamic) or set by hand (static)</li></ul>
      <p>You can find this information in <b>ipconfig /all</b> on each device and in the <b>connected devices</b> list on the router's admin page.</p>`,
      tip: 'Documentation also helps security: if a device shows up on the router that is not in your table, find out what it is.' }
  ],
  vocab: [['MAC address', 'a physical address built into a network card, 12 hexadecimal digits', 'dirección MAC'],
    ['IP address', 'a logical address the network gives a device so data can reach it', 'dirección IP'],
    ['IPv4', 'the version of IP that uses four numbers from 0 to 255, like 192.168.1.5', 'IPv4'],
    ['octet', 'one of the four 8-bit numbers in an IPv4 address', 'octeto'],
    ['subnet mask', 'a number like 255.255.255.0 that shows the network part and the host part of an address', 'máscara de subred'],
    ['private address', 'an address used inside a home or business, not on the internet', 'dirección privada'],
    ['public address', 'an address used on the internet', 'dirección pública'],
    ['loopback', 'the address 127.0.0.1, which always means "this device"', 'dirección de bucle invertido (loopback)'],
    ['NAT', 'network address translation: lets many private devices share one public address', 'NAT (traducción de direcciones)']],
  frames: ['The MAC address is ___ and it is used to ___.', 'The IP address ___ is private because ___.', 'This address is not valid because ___.', 'In my network table I write the device\'s ___, ___ and ___.'],
  recap: 'A MAC address is a physical address built into the network card and used inside the local network. An IP address is a logical address from the network used to reach devices across networks. IPv4 addresses can be private, public, loopback (127.0.0.1) or APIPA (169.254). Document each device\'s name, type, MAC, IP and connection.',
  challenges: [
    { t: 'sort', q: 'MAC address or IP address? Sort each description.', bins: ['MAC address', 'IP address'],
      items: [['Built into the network card by the maker', 0], ['Given to the device by the router', 1], ['Written as 12 hexadecimal digits', 0], ['Written as four numbers from 0 to 255', 1], ['Usually stays the same on every network', 0], ['Changes when the device joins a different network', 1]],
      why: 'A MAC address is a physical address set by the maker and used inside the local network. An IP address is a logical address given by the network and used to route data between networks.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ipconfig /all', 'Description . . . . . : Wi-Fi Adapter', 'Physical Address. . . : A4-83-E7-12-6B-C0', 'IPv4 Address. . . . . : 192.168.1.54', 'Subnet Mask . . . . . : 255.255.255.0', 'Default Gateway . . . : 192.168.1.1'] } },
      q: 'Which value is the laptop\'s MAC address?', a: ['192.168.1.54', 'A4-83-E7-12-6B-C0', '255.255.255.0', '192.168.1.1'], c: 1,
      no: { 3: 'That is the default gateway, the router\'s IP address.' },
      why: 'Windows labels the MAC address "Physical Address." It is 12 hexadecimal digits in six pairs.' },
    { t: 'multi', q: 'Which of these are <b>valid</b> IPv4 addresses? Choose all that apply.', a: ['192.168.1.25', '10.0.300.4', '172.16.5.1', '8.8.4.4', '192.168.1', '255.256.0.1'], c: [0, 2, 3],
      why: 'A valid IPv4 address has exactly four numbers, each from 0 to 255. 10.0.300.4 and 255.256.0.1 have numbers above 255, and 192.168.1 has only three numbers.' },
    { t: 'sort', q: 'Sort each IPv4 address by its type.', bins: ['Private', 'Public', 'Loopback', 'APIPA'],
      items: [['192.168.0.15', 0], ['10.20.30.40', 0], ['142.250.72.14', 1], ['127.0.0.1', 2], ['169.254.200.3', 3], ['172.20.1.9', 0]],
      why: 'Private ranges are 10.x, 172.16 to 172.31, and 192.168. 127.0.0.1 is loopback. 169.254 is APIPA. Other addresses, like 142.250.72.14, are public addresses used on the internet.' },
    { t: 'mc', q: 'A home has 9 devices with private addresses like 192.168.1.x, but the ISP gave the home only one public address. How can all 9 devices reach the internet?',
      a: ['Each device secretly has its own public address', 'The router uses NAT to let all the devices share the one public address', 'Only one device can use the internet at a time', 'The modem gives each device a MAC address on the internet'], c: 1,
      why: 'Network address translation (NAT) on the router swaps each device\'s private address for the home\'s public address on the way out, and keeps track of which replies go back to which device.' },
    { t: 'mc', q: 'With the subnet mask 255.255.255.0, which device is on the <b>same local network</b> as a laptop with address 192.168.1.37?',
      a: ['192.168.2.37', '192.168.1.120', '10.0.1.37', '192.169.1.37'], c: 1,
      why: 'With 255.255.255.0, the first three octets are the network part. Only 192.168.1.120 has the same first three octets (192.168.1) as the laptop.' },
    { t: 'mc', q: 'A technician types <code>ping 127.0.0.1</code> on a laptop and gets four replies in less than 1 ms. What has she tested?',
      a: ['That the router works', 'That the laptop\'s own network software (TCP/IP) works', 'That the internet connection works', 'That the printer is on'], c: 1,
      why: '127.0.0.1 is the loopback address, which always means "this device." A reply shows the laptop\'s own network software works, but says nothing about the router or the internet.' },
    { t: 'spot', title: 'Check the documentation', q: 'Here is a family\'s network table. Tap every line with a <b>mistake</b> (an impossible address or a value in the wrong column).',
      lines: ['Laptop-Ana · Wi-Fi · MAC 3C:52:82:4A:9F:10 · IP 192.168.1.37', 'Printer · Ethernet port 2 · MAC 00:1B:44:11:3A:B7 · IP 192.168.1.250', 'Smart TV · Wi-Fi · MAC 192.168.1.60 · IP 192.168.1.60', 'Game console · Ethernet port 1 · MAC 7C:BB:8A:20:5D:01 · IP 192.168.1.301', 'Phone-Leo · Wi-Fi · MAC F0:99:B6:42:7E:2A · IP 192.168.1.45'],
      c: [2, 3], hint: 'Is each MAC 12 hexadecimal digits? Is each IP made of numbers from 0 to 255?',
      why: 'The smart TV row has an IP address in the MAC column, and the game console row has an IP with 301, which is more than 255. Good documentation must be accurate or it misleads the next technician.' },
    { t: 'mc', q: 'The router\'s connected devices list shows a device called "unknown" with a MAC address that is not in the family\'s network table. What should they do first?',
      a: ['Ignore it; routers always list unknown devices', 'Find out what the device is (check every device\'s MAC); if nobody owns it, block it and change the Wi-Fi password', 'Unplug the modem forever', 'Give the device a public IP address'], c: 1,
      why: 'Documentation lets you spot devices that should not be there. First identify it (it may be a new smart plug). If no one owns it, someone may be using the Wi-Fi without permission.' },
    { t: 'type', q: 'How many numbers (octets) does an IPv4 address have? Type the number.', ans: ['4', 'four'], ph: 'a number',
      near: ['6', 'Six pairs is how a MAC address is written. How many dot-separated numbers are in 192.168.1.37?'], hint: 'Count the numbers in 192.168.1.37.',
      why: 'An IPv4 address has four octets, each 8 bits, for 32 bits in total.' },
    { t: 'order', q: 'Put the steps for documenting a home network in a sensible order.',
      items: ['Open the router\'s admin page and view the connected devices list', 'Match each listed device to a real device in the home', 'Run ipconfig /all (or check settings) on each device to confirm its MAC and IP address', 'Record each device\'s name, type, MAC, IP, connection and location in a table', 'Investigate any device that nobody can identify'],
      why: 'Start with the router\'s list of everything connected, match each entry to a real device, confirm the details on each device, record them, and follow up on anything unknown.' },
    { t: 'mc', q: 'AP-style: A laptop moves from home (address 192.168.1.37) to school, where it gets the address 10.12.4.88. Which statement is true?',
      a: ['Both its MAC address and its IP address changed', 'Its IP address changed, but its MAC address stayed the same', 'Its MAC address changed, but its IP address stayed the same', 'Neither address changed'], c: 1,
      why: 'The IP address is logical and given by each network, so it changed. The MAC address is built into the network card, so it stayed the same. (Some phones and laptops can use a random "private" MAC per network for privacy, but the built-in one does not change.)' }
  ],
  teacher: {
    overview: 'Students learn how devices are identified on a network. They compare MAC addresses (physical, 48-bit, hexadecimal, set by the maker, used inside the local network) with IP addresses (logical, given by the network, used between networks). They read IPv4 addresses and subnet masks, decide if an address is valid, and classify addresses as private, public, loopback or APIPA. They learn how NAT lets a home share one public address, and they document a network in a table using the router\'s connected devices list and ipconfig /all.',
    objectives: ['Compare MAC addresses and IP addresses.', 'Read an IPv4 address and decide whether it is valid.', 'Classify IPv4 addresses as private, public, loopback or APIPA.',
      'Use a subnet mask of 255.255.255.0 to decide if two devices are on the same local network.', 'Document the devices on a network in a table.'],
    skills: [['Analyze', 'describe MAC addresses'], ['Analyze', 'describe IP addresses and IPv4 address types'], ['Document', 'document a network']],
    csta: ['3A-NI-04', '3A-NI-05', '3B-NI-03'], cte: ['5.0', '2.0', '11.0'],
    wida: ['compare the two addresses orally using the words physical and logical', 'classify addresses with a partner using the frame "The IP address ___ is private because ___."', 'write a network table and one sentence that explains why it is useful'],
    warmup: { title: 'Fingerprint and mailing address', scene: { note: 'You have a fingerprint and a mailing address.\nWhich one changes if you move to a new city?\nWhich one stays the same your whole life?' },
      prompt: 'Answer both questions, then guess: which one is like a MAC address, and which one is like an IP address?', reveal: 'A MAC address is like a fingerprint: it is built in and stays with the device. An IP address is like a mailing address: it depends on where (which network) the device is right now.' },
    teach: [
      { kicker: 'Two addresses', title: 'MAC vs. IP', cards: [['MAC (physical)', '48 bits, 12 hex digits, set by the maker, used inside the LAN'], ['IP (logical)', 'Given by the network, changes between networks, used to route between networks']], note: 'Have students run ipconfig /all (or check Wi-Fi details on a phone) and find both addresses.' },
      { kicker: 'Read it', title: 'IPv4 and the subnet mask', html: '<p><b>192.168.1.37</b>: four octets, each 0 to 255.</p><p>Mask <b>255.255.255.0</b>: first three octets = network, last octet = host.</p><p>192.168.1.37 and 192.168.1.120: <b>same network</b>. 192.168.2.5: different network.</p>', note: 'Quick check: hold up an address card; students show thumbs up (valid) or down (not valid).' },
      { kicker: 'Types', title: 'Kinds of IPv4 addresses', cards: [['Private', '10.x · 172.16 to 172.31 · 192.168'], ['Public', 'Used on the internet; one per home from the ISP'], ['Loopback', '127.0.0.1 = this device'], ['APIPA', '169.254 = no DHCP answer']], note: 'NAT on the router lets all the private devices share the one public address.' },
      { kicker: 'Document', title: 'A network table', cards: [['Name and type', 'Laptop-Ana, laptop'], ['MAC and IP', 'From ipconfig /all and the router'], ['Connection', 'Wi-Fi or Ethernet port 2; location'], ['Dynamic or static', 'Assigned automatically or set by hand']], note: 'Show a router\'s connected devices page (a screenshot is fine) and build a table together.' }
    ],
    guided: { title: 'Name the address', items: [['A4:83:E7:12:6B:C0', 'MAC address (12 hex digits)'], ['192.168.1.54', 'Private IPv4 address'], ['127.0.0.1', 'Loopback: this device'], ['169.254.9.2', 'APIPA: no address from DHCP']] },
    misconceptions: ['"The IP address is built into the device." The IP address is given by the network; the MAC address is built in.', '"192.168 addresses are on the internet." They are private and only used inside a local network; NAT shares one public address.', '"Any four numbers make an IP address." Each octet must be from 0 to 255.'],
    career: 'Network administrators keep documentation of every device, address and port. Help desk staff use MAC and IP addresses to find a device on the network, and security analysts use them to spot devices that should not be there.',
    exit: { scene: { table: [['Address', 'Type?'], ['172.18.0.5', '?'], ['127.0.0.1', '?'], ['10.1.1.400', '?']] },
      qs: ['What type is 172.18.0.5?', 'What does 127.0.0.1 mean?', 'Is 10.1.1.400 valid? Why?'], a: 'Private · loopback, this device · no, 400 is more than 255.' },
    classwork: {
      A: { title: 'Classify the address', skill: 'Analyze', instr: 'Write the type (private, public, loopback, APIPA, MAC, or not valid) and explain how you know.', cols: ['Address', 'Type', 'How I know'],
        rows: [['192.168.4.12', 'Private', 'It starts with 192.168'], ['169.254.33.8', 'APIPA', 'It starts with 169.254: the device did not get an address from DHCP'], ['8.8.8.8', 'Public', 'Not in a private, loopback or APIPA range'],
          ['00:1A:2B:3C:4D:5E', 'MAC', '12 hexadecimal digits in pairs'], ['192.168.1.256', 'Not valid', '256 is more than 255']] },
      B: { title: 'Document the network', skill: 'Document', scene: { table: [['Router: connected devices', 'MAC', 'IP', 'Connection'], ['Laptop-Ana', '3C:52:82:4A:9F:10', '192.168.1.37', 'Wi-Fi'], ['Printer', '00:1B:44:11:3A:B7', '192.168.1.250', 'Ethernet port 2'], ['Smart-TV', 'B8:27:EB:90:12:44', '192.168.1.60', 'Wi-Fi'], ['unknown', 'D2:41:7A:00:9C:13', '192.168.1.88', 'Wi-Fi']] },
        qs: [['Which device should the family investigate, and why?', 3, 'The "unknown" device (MAC D2:41:7A:00:9C:13, IP 192.168.1.88). It is not named and may not belong to the family; it could be a new device or someone using the Wi-Fi without permission.'], ['Add two columns that would make this table more useful and explain why.', 3, 'For example: location (where the device is, to find it quickly) and dynamic or static address (so you know which addresses never change, like the printer\'s). Device type or owner also work.']] },
      C: { title: 'Same network or not?', skill: 'Analyze', instr: 'The mask is 255.255.255.0. Decide if each pair is on the same local network and explain.',
        items: [['192.168.1.10 and 192.168.1.200', 'Same: the first three octets (192.168.1) match.'], ['192.168.1.10 and 192.168.10.1', 'Different: the third octet is 1 in one and 10 in the other.'], ['10.0.5.4 and 10.0.5.99', 'Same: the first three octets (10.0.5) match.']] },
      D: [
        { q: 'Which address is a MAC address?', a: ['192.168.1.1', '7C:BB:8A:20:5D:01', '255.255.255.0', '127.0.0.1'], c: 1 },
        { q: 'Which IPv4 address is private?', a: ['8.8.8.8', '172.16.4.2', '142.250.72.14', '1.1.1.1'], c: 1 },
        { q: 'What lets many devices in a home share one public IP address?', a: ['APIPA', 'NAT', 'Loopback', 'A MAC address'], c: 1 },
        { q: 'A laptop joins a new network. Which address will most likely change?', a: ['Its MAC address', 'Its IP address', 'Both', 'Neither'], c: 1 }
      ],
      reflect: ['Why would a technician want network documentation before a problem happens instead of after?', 'Answers vary. Look for: it is faster to troubleshoot, you know what is normal, and you can spot unknown devices.'],
      E: { pics: [['🔖 A4:83:E7:12:6B:C0 is a…', ['MAC address', 'IP address', 'password'], 0], ['🏠 192.168.1.20 is a…', ['private address', 'public address', 'MAC address'], 0]],
        bank: ['MAC', 'IP', 'private', 'loopback'], frames: [['The ___ address is built into the network card.', 'MAC'], ['The router gives my device an ___ address.', 'IP'], ['192.168.1.5 is a ___ address.', 'private'], ['127.0.0.1 is the ___ address.', 'loopback']] }
    }
  }
});
APN.lesson({
  id: '2.3', title: 'Upgrading My Network', tagline: 'Choosing devices, cables and wireless, and deciding between dynamic and static addresses',
  goal: 'Choose endpoint devices and transmission media for a home or small office network, and decide which devices should get dynamic or static IP addresses.',
  learn: [
    { h: 'Endpoint devices', html: `<p>An <b>endpoint device</b> is a device at the end of a network connection that people or things use: laptops, desktops, phones, tablets, printers, smart TVs, game consoles, and <b>IoT</b> (Internet of Things) devices like smart speakers, cameras, thermostats and smart plugs.</p>
      <p>When you upgrade a network, ask about each endpoint: <b>What does it need?</b> A game console or video editing desktop needs fast, steady speed. A smart plug needs very little. A security camera sends video all day.</p>`,
      tip: 'More devices means more traffic and more addresses. A home with 30 IoT devices needs a router that can handle them all.' },
    { h: 'Transmission media', html: `<p><b>Transmission media</b> is what carries the data from one device to another.</p>
      <ul><li><b>Copper twisted-pair cable</b> (Ethernet), like <b>Cat5e</b> and <b>Cat6</b>: cheap, fast and reliable, up to about <b>100 meters</b>. Cat5e handles 1 Gbps; Cat6 handles 1 Gbps easily and 10 Gbps over short runs.</li>
      <li><b>Fiber-optic cable</b> sends light through glass: very fast, very long distances, and not affected by <b>electrical interference</b>. It costs more and is harder to install.</li>
      <li><b>Wireless (Wi-Fi)</b>: no cables and lets devices move, but walls, distance and other devices can weaken it. <b>2.4 GHz</b> reaches farther; <b>5 GHz</b> and <b>6 GHz</b> are faster over shorter distances.</li></ul>`,
      scene: { table: [['Media', 'Speed', 'Distance', 'Good for'], ['Cat6 copper', 'Up to 10 Gbps (short)', '≈100 m', 'Desks, consoles, TVs'], ['Fiber optic', 'Very high', 'Kilometers', 'Between buildings, ISP lines'], ['Wi-Fi 5/6 GHz', 'High, shared', 'One or two rooms', 'Phones, laptops'], ['Wi-Fi 2.4 GHz', 'Lower, shared', 'Farther, through walls', 'IoT, far rooms']] } },
    { h: 'Dynamic or static addressing?', html: `<p><b>Dynamic addressing</b>: a <b>DHCP server</b> (on a home router) hands out IP addresses automatically from a range called a <b>pool</b>. Each address is a <b>lease</b> that can change later. This is easy and is right for most devices.</p>
      <p><b>Static addressing</b>: the address is set by hand and never changes. Use it for devices that other devices must always find at the same address: <b>printers, servers, media servers, cameras</b> and the router itself.</p>
      <p>A middle option is a <b>DHCP reservation</b>: the router always gives the same address to one device's MAC address. You get a fixed address without typing settings on the device.</p>`,
      tip: 'A static address must be in the right network and outside the DHCP pool. Otherwise the router might hand the same address to another device, causing an IP address conflict.' },
    { h: 'Planning an upgrade', html: `<p>A good upgrade plan matches each need to the best choice:</p>
      <ul><li>Devices that do not move and need speed (desktop, console, smart TV, media server): <b>wired Ethernet</b>.</li>
      <li>Devices that move (phones, laptops, tablets): <b>Wi-Fi</b>.</li>
      <li>Long run or a run past motors and power lines: <b>fiber</b>.</li>
      <li>Rooms with weak Wi-Fi: a <b>mesh system</b> or another access point.</li>
      <li>Shared devices that others must find (printer, media server): <b>static address or reservation</b>.</li></ul>` }
  ],
  vocab: [['endpoint device', 'a device at the end of a network connection, like a laptop, printer or smart speaker', 'dispositivo final'],
    ['IoT', 'Internet of Things: everyday objects connected to a network, like smart plugs and cameras', 'Internet de las cosas'],
    ['transmission media', 'what carries data between devices: copper cable, fiber or wireless', 'medios de transmisión'],
    ['twisted-pair cable', 'copper Ethernet cable like Cat5e or Cat6', 'cable de par trenzado'],
    ['fiber optic', 'cable that sends data as light through glass', 'fibra óptica'],
    ['interference', 'outside signals or electrical noise that weaken a connection', 'interferencia'],
    ['DHCP', 'a service that gives devices IP addresses automatically', 'DHCP'],
    ['static address', 'an IP address set by hand that does not change', 'dirección estática'],
    ['DHCP reservation', 'a rule that makes the router always give one device the same address', 'reserva DHCP']],
  frames: ['The ___ should use ___ because it needs ___.', 'Fiber is better than copper here because ___.', 'The printer should have a static address because ___.', 'Most devices can use dynamic addresses because ___.'],
  recap: 'Match each endpoint\'s needs to the right transmission media: copper Ethernet for fast, steady, nearby devices; fiber for long runs or interference; Wi-Fi for devices that move. Most devices use dynamic addresses from DHCP; printers, servers and other shared devices use a static address or a DHCP reservation outside the pool.',
  challenges: [
    { t: 'sort', q: 'Endpoint or not? Sort each item.', bins: ['Endpoint device', 'Not an endpoint (network device or media)'],
      items: [['Smart thermostat', 0], ['Wi-Fi router', 1], ['Shared printer', 0], ['Cat6 cable', 1], ['Game console', 0], ['Network switch', 1]],
      why: 'Endpoints are the devices people or things use at the edge of the network. Routers and switches move traffic between devices, and cables are transmission media.' },
    { t: 'sort', q: 'Which transmission media is the best fit for each need?', bins: ['Copper Ethernet (Cat6)', 'Fiber optic', 'Wi-Fi'],
      items: [['A gaming desktop 8 meters from the router', 0], ['A link to a garage office 300 meters away', 1], ['Phones and tablets that move around the house', 2], ['A run past large motors in a workshop with lots of electrical noise', 1], ['A smart TV next to the router that streams 4K video', 0], ['A visitor\'s laptop in the living room', 2]],
      why: 'Copper Ethernet is cheap, fast and steady up to about 100 meters. Fiber handles long distances and is not affected by electrical interference. Wi-Fi is best for devices that move.' },
    { t: 'mc', q: 'A family wants to connect a home office in a shed 250 meters from the house. Why is fiber a better choice than Cat6 copper?',
      a: ['Fiber is cheaper than copper', 'Copper Ethernet works only up to about 100 meters, and fiber can go much farther', 'Fiber does not need any devices at either end', 'Copper cannot carry internet traffic'], c: 1,
      why: 'Twisted-pair Ethernet is limited to about 100 meters per run. Fiber can carry data for kilometers and is not affected by electrical interference.' },
    { t: 'mc', q: 'A smart speaker in a far bedroom keeps dropping off the 5 GHz Wi-Fi. It only needs a little bandwidth. What is a good fix?',
      a: ['Connect it to the 2.4 GHz band, which reaches farther through walls', 'Run fiber to the speaker', 'Give it a public IP address', 'Turn off the router\'s Wi-Fi'], c: 0,
      why: '2.4 GHz travels farther and passes through walls better than 5 GHz. It is slower, but a smart speaker needs very little speed.' },
    { t: 'sort', q: 'Dynamic (DHCP) or static (or reserved) address? Sort each device.', bins: ['Dynamic address from DHCP', 'Static address or DHCP reservation'],
      items: [['A visitor\'s phone', 0], ['The shared printer that every laptop prints to', 1], ['A student\'s laptop', 0], ['A media server that the TVs stream from', 1], ['A tablet', 0], ['A security camera that a recorder connects to', 1]],
      why: 'Devices that others must always find at the same address (printers, servers, cameras) need a fixed address. Everyday devices can use whatever address DHCP gives them.' },
    { t: 'mc', q: 'The printer stops working from every laptop every few weeks. When the technician checks, the printer\'s IP address has changed. What is the best long-term fix?',
      a: ['Buy a new printer', 'Give the printer a DHCP reservation (or a static address outside the pool) so its address never changes', 'Restart the laptops every week', 'Connect the printer to the 2.4 GHz band'], c: 1,
      why: 'The laptops look for the printer at its old address. The printer gets a new dynamic address when its lease changes. A reservation or static address keeps it at the same address.' },
    { t: 'mc', scene: { table: [['Router DHCP settings', 'Value'], ['Router address', '192.168.1.1'], ['DHCP pool', '192.168.1.100 to 192.168.1.199'], ['Subnet mask', '255.255.255.0']] },
      q: 'Which static address is the best choice for a new network printer?', a: ['192.168.1.150', '192.168.1.20', '192.168.2.20', '192.168.1.1'], c: 1,
      no: { 0: '192.168.1.150 is inside the DHCP pool, so the router could give it to another device and cause a conflict.', 3: 'That is the router\'s own address.' },
      why: '192.168.1.20 is on the same network (192.168.1) and outside the DHCP pool (100 to 199), so no other device will be handed that address.' },
    { t: 'multi', q: 'Which are advantages of <b>dynamic</b> addressing with DHCP? Choose all that apply.',
      a: ['New devices get working settings automatically', 'Fewer typing mistakes in address settings', 'Addresses never change', 'Visitors can join without a technician', 'Every device gets a public address'], c: [0, 1, 3],
      why: 'DHCP gives devices an address, mask, gateway and DNS server automatically. That saves time and avoids mistakes. Addresses can change when leases end, which is why shared devices get fixed addresses.' },
    { t: 'spot', title: 'Review the upgrade plan', q: 'A student wrote an upgrade plan for a family. Tap every line that is a <b>poor choice</b>.',
      lines: ['Connect the gaming PC next to the router with a Cat6 cable.', 'Give the shared printer the address 192.168.1.130, which is inside the DHCP pool.', 'Run a 180-meter Cat6 cable to the barn workshop.', 'Phones and laptops will use Wi-Fi.', 'Add a mesh point for the upstairs bedrooms with weak signal.', 'Make a DHCP reservation for the media server.'],
      c: [1, 2], hint: 'Check addresses against the pool, and cable runs against distance limits.',
      why: 'A static address inside the DHCP pool can cause an address conflict, and copper Ethernet only reaches about 100 meters: the barn needs fiber (or a wireless bridge). The other choices match the needs.' },
    { t: 'mc', q: 'Two devices on the same network show "IP address conflict." What does this mean?',
      a: ['Two devices have the same MAC address', 'Two devices are trying to use the same IP address', 'The router has two public addresses', 'The Wi-Fi password is wrong'], c: 1,
      why: 'Each device on a network needs a unique IP address. A conflict often happens when someone sets a static address that DHCP also hands out from its pool.' },
    { t: 'type', q: 'Which service automatically gives devices an IP address, subnet mask and default gateway? Type its four-letter name.', ans: ['DHCP'], ph: 'four letters',
      near: ['DNS', 'DNS turns names into addresses. Which service hands out the addresses?'], hint: 'Dynamic Host Configuration Protocol.',
      why: 'DHCP (Dynamic Host Configuration Protocol) hands out addresses from a pool. On a home network the router is the DHCP server.' },
    { t: 'mc', q: 'AP-style: A small office is adding a file server that all 12 computers will connect to, and a wireless printer. The office manager also wants guests\' phones to connect easily. Which plan is best?',
      a: ['Static addresses for every device, typed in by hand', 'Dynamic addresses for everything, including the server and printer', 'Fixed addresses (static or reserved) for the server and printer, and DHCP for the computers and guest phones', 'Public addresses for every device'], c: 2,
      why: 'Shared devices need addresses that do not change, so give the server and printer static or reserved addresses. Dynamic addressing is easiest for everything else, especially guests.' }
  ],
  teacher: {
    overview: 'Students plan upgrades to a home or small office network. They identify endpoint devices (including IoT) and their needs, compare transmission media (twisted-pair copper like Cat5e and Cat6, fiber optic, and Wi-Fi bands) by speed, distance, cost and interference, and match media to needs. They compare dynamic addressing (DHCP pool and leases) with static addressing and DHCP reservations, choose a static address outside the DHCP pool, and explain IP address conflicts.',
    objectives: ['Identify endpoint devices and describe their network needs.', 'Compare copper, fiber and wireless transmission media by speed, distance, cost and interference.', 'Choose transmission media for a given need.',
      'Compare dynamic (DHCP) and static addressing and explain DHCP reservations.', 'Choose a valid static address outside the DHCP pool and explain IP address conflicts.'],
    skills: [['Analyze', 'identify endpoint devices'], ['Design', 'choose transmission media'], ['Configure', 'compare dynamic and static addressing']],
    csta: ['3A-NI-04', '3A-CS-02', '3B-NI-03'], cte: ['5.0', '4.0', '11.0'],
    wida: ['describe what an endpoint device needs using the words speed and distance', 'justify a choice with the frame "The ___ should use ___ because it needs ___."', 'write a short upgrade plan with at least three choices and reasons'],
    warmup: { title: 'Cable or Wi-Fi?', scene: { note: 'Think about your home or classroom.\nWhich devices use a cable?\nWhich devices use Wi-Fi?\nWhy do you think each one was set up that way?' },
      prompt: 'List two devices on a cable and two on Wi-Fi with a reason for each.', reveal: 'Devices that stay in one place and need fast, steady speed often use cables. Devices that move use Wi-Fi. Upgrading a network means matching each device to the best connection.' },
    teach: [
      { kicker: 'Endpoints', title: 'What does each device need?', cards: [['Gaming PC / console', 'Fast, steady, low delay'], ['Phones and laptops', 'Freedom to move'], ['IoT devices', 'Little bandwidth, many addresses'], ['Cameras', 'Steady upload all day']], note: 'Ask students to count the connected devices in their own home.' },
      { kicker: 'Media', title: 'Copper, fiber, wireless', cards: [['Copper (Cat5e, Cat6)', 'Cheap, fast, ≈100 m'], ['Fiber optic', 'Light in glass; km; no electrical interference'], ['Wi-Fi 2.4 GHz', 'Farther, slower'], ['Wi-Fi 5/6 GHz', 'Faster, shorter range']], note: 'Pass around a Cat6 cable and, if you have one, a fiber patch cable.' },
      { kicker: 'Addressing', title: 'Dynamic vs. static', html: '<p><b>Dynamic (DHCP)</b>: automatic, from a pool, leases can change. Most devices.</p><p><b>Static</b>: set by hand, never changes. Printers, servers, cameras.</p><p><b>Reservation</b>: the router always gives the same address to one MAC.</p>', note: 'Show a router\'s DHCP settings page. Point out the pool range.' },
      { kicker: 'Avoid conflicts', title: 'Choosing a static address', cards: [['Same network', '192.168.1.x if the router is 192.168.1.1'], ['Outside the pool', 'Pool 100 to 199? Use 2 to 99 or 200 to 254'], ['Not the router', '192.168.1.1 is taken'], ['Document it', 'Write it in the network table']], note: 'A conflict happens when two devices end up with the same IP address.' }
    ],
    guided: { title: 'Pick the best choice', items: [['Console next to the router', 'Copper Ethernet (Cat6)'], ['Office 400 m away', 'Fiber optic'], ['Shared printer', 'Static address or DHCP reservation outside the pool'], ['Guest phones', 'Wi-Fi with dynamic addresses']] },
    misconceptions: ['"Wi-Fi is always as fast as a cable." Wi-Fi is shared and weakens with walls and distance; a cable is steadier.', '"Any address works for a static IP." It must be on the right network and outside the DHCP pool.', '"Fiber is always the best." It is fast and long-range but costs more; copper is the better value for short runs.'],
    career: 'Network technicians and low-voltage cabling installers choose and install cables and access points. IT technicians in small offices set up DHCP, reservations and static addresses for printers and servers.',
    exit: { scene: { table: [['DHCP pool', '192.168.1.50 to 192.168.1.150'], ['Router', '192.168.1.1']] },
      qs: ['Name a good static address for a printer.', 'Which media would you use for a 500 m link?', 'Why do phones use dynamic addresses?'], a: 'Any 192.168.1.2 to .49 or .151 to .254 · fiber optic · they move between networks and do not need a fixed address; DHCP sets them up automatically.' },
    classwork: {
      A: { title: 'Match the media', skill: 'Design', instr: 'Choose copper Ethernet, fiber or Wi-Fi for each need and give a reason.', cols: ['Need', 'Media', 'Reason'],
        rows: [['A desktop used for video editing, 6 m from the router', 'Copper Ethernet', 'Fast and steady; short run; cheap'], ['A link between two school buildings 600 m apart', 'Fiber', 'Far beyond the 100 m copper limit'], ['Students\' laptops that move between classrooms', 'Wi-Fi', 'Devices move'],
          ['A security camera on a metal workshop wall next to big motors', 'Fiber (or shielded cable)', 'Electrical interference'], ['A smart speaker in a far bedroom', 'Wi-Fi 2.4 GHz', 'Little bandwidth; 2.4 GHz reaches farther']] },
      B: { title: 'Plan the addresses', skill: 'Configure', scene: { table: [['Router settings', 'Value'], ['Router', '192.168.1.1'], ['DHCP pool', '192.168.1.100 to 192.168.1.200'], ['Devices', '2 laptops, 3 phones, 1 printer, 1 media server, 1 smart TV, guests']] },
        qs: [['Which devices should have fixed addresses? Choose an address for each and explain.', 3, 'The printer and the media server (they must always be found at the same address). For example, printer 192.168.1.20 and media server 192.168.1.21: same network, outside the pool (100 to 200), not the router.'], ['Explain what could go wrong if the printer were given the static address 192.168.1.150.', 3, 'It is inside the DHCP pool, so the router could also give 192.168.1.150 to another device, causing an IP address conflict and printing or connection failures.']] },
      C: { title: 'Fix the plan', skill: 'Design', instr: 'Explain what is wrong and how to fix it.',
        items: [['Run a Cat6 cable 160 m to the barn.', 'Copper Ethernet only reaches about 100 m. Use fiber (or a wireless bridge or a switch in the middle).'], ['Give the media server whatever address DHCP hands out.', 'The address could change and the TVs would lose it. Use a DHCP reservation or a static address outside the pool.'], ['Put every IoT device on 5 GHz in far rooms.', 'Use 2.4 GHz for far, low-bandwidth IoT devices; it reaches farther through walls.']] },
      D: [
        { q: 'Which transmission media is NOT affected by electrical interference?', a: ['Cat5e copper', 'Cat6 copper', 'Fiber optic', '2.4 GHz Wi-Fi'], c: 2 },
        { q: 'About how far can a single twisted-pair Ethernet cable run?', a: ['10 meters', '100 meters', '1,000 meters', '10 kilometers'], c: 1 },
        { q: 'Which device most needs a fixed (static or reserved) IP address?', a: ['A visitor\'s phone', 'A shared network printer', 'A tablet', 'A laptop'], c: 1 },
        { q: 'What can happen if a static address is set inside the DHCP pool?', a: ['Faster Wi-Fi', 'An IP address conflict', 'A new MAC address', 'Nothing'], c: 1 }
      ],
      reflect: ['If you could upgrade one thing about your home or school network, what would it be and why?', 'Answers vary. Look for a clear need and a matching choice of device, media or addressing.'],
      E: { pics: [['💡 This cable sends data as light. It is…', ['fiber optic', 'copper', 'Wi-Fi'], 0], ['🖨️ A shared printer should have a…', ['static address', 'new MAC', 'public address'], 0]],
        bank: ['fiber', 'Wi-Fi', 'DHCP', 'static'], frames: [['___ gives devices addresses automatically.', 'DHCP'], ['A printer needs a ___ address.', 'static'], ['For 500 meters, I use ___.', 'fiber'], ['Phones that move use ___.', 'Wi-Fi']] }
    }
  }
});
APN.lesson({
  id: '2.4', title: 'AI Suggestions and Media Servers', tagline: 'Checking an AI-generated network plan, and setting up a media server safely',
  goal: 'Evaluate an AI-generated network design or suggestion against the real requirements, and configure a home media server with the right address, connection and permissions.',
  learn: [
    { h: 'AI can help, but you check', html: `<p>People now ask AI chatbots things like "Design a network for my house" or "Why is my Wi-Fi slow?" AI tools can give useful ideas fast, but they can also be <b>wrong</b>, out of date, or too general. An AI answer that sounds confident but is false is called a <b>hallucination</b>.</p>
      <p>Before you follow an AI suggestion, evaluate it:</p>
      <ul><li><b>Requirements:</b> does it meet what the user actually asked for (budget, number of devices, rooms, speed)?</li>
      <li><b>Accuracy:</b> are the facts right? Check settings, limits and product features against trusted sources like the device maker's manual.</li>
      <li><b>Security:</b> does it weaken security (for example, "turn off the firewall" or "open all ports")?</li>
      <li><b>Cost and fit:</b> is it more than the user needs, or does it skip something important?</li></ul>`,
      tip: 'Never paste passwords, your public IP address or private details into an AI chatbot when you ask for network help.' },
    { h: 'Spotting problems in an AI plan', html: `<p>Read an AI plan line by line, like a teacher grading a paper.</p>`,
      scene: { chat: [['User', 'Plan a network for my 3-bedroom house. Budget $200. 2 laptops, 4 phones, a printer, a smart TV.'], ['AI assistant', '1. Buy an enterprise rack switch ($900).'], ['AI assistant', '2. Run Cat6 to the smart TV next to the router.'], ['AI assistant', '3. Give the printer a static address inside the DHCP pool.'], ['AI assistant', '4. Turn off the router firewall so devices connect faster.']] },
      tip: 'Line 2 is good. Line 1 breaks the budget and is far more than a home needs. Line 3 can cause an address conflict. Line 4 is unsafe and false: a firewall does not noticeably slow a home network.' },
    { h: 'What is a media server?', html: `<p>A <b>media server</b> stores movies, music and photos in one place and <b>streams</b> them to TVs, phones and laptops on the home network. It can be a computer running media server software or a <b>NAS</b> (network-attached storage) box.</p>
      <p>To set one up well:</p>
      <ul><li>Connect it with <b>wired Ethernet</b> for fast, steady streaming.</li>
      <li>Give it a <b>static address or DHCP reservation</b> so the TVs can always find it.</li>
      <li>Create <b>user accounts</b> and set <b>permissions</b>: for example, family members can read the movie library, but only the parent account can delete files.</li>
      <li>Keep its software <b>updated</b>, and keep backups of photos somewhere else too.</li></ul>`,
      scene: { table: [['Media server setting', 'Value'], ['Connection', 'Ethernet, router port 3'], ['IP address', '192.168.1.21 (reserved)'], ['Library: Movies', 'Family: read only · Parent: full control'], ['Remote access from internet', 'Off']] } },
    { h: 'Inside only, or from anywhere?', html: `<p>Many media servers offer <b>remote access</b> so you can watch from outside the home. That usually means <b>port forwarding</b>: telling the router to send traffic from the internet straight to the server. It is convenient, but it lets anyone on the internet try to reach that server.</p>
      <p>Safer choices: keep remote access <b>off</b> if you do not need it, or use the maker's secure sign-in or a <b>VPN</b> into your home network. Turn off <b>UPnP</b> on the router if you do not need it, because it lets devices open ports by themselves.</p>` }
  ],
  vocab: [['AI-generated', 'made by an artificial intelligence tool, like a chatbot', 'generado por IA'],
    ['hallucination', 'an AI answer that sounds confident but is false', 'alucinación (de la IA)'],
    ['requirement', 'something a design must do or include, like a budget or number of devices', 'requisito'],
    ['media server', 'a device that stores movies, music and photos and streams them to other devices', 'servidor multimedia'],
    ['NAS', 'network-attached storage: a storage box shared on the network', 'almacenamiento en red (NAS)'],
    ['permissions', 'rules about who can read, change or delete files', 'permisos'],
    ['port forwarding', 'a router rule that sends traffic from the internet to one device inside', 'redirección de puertos'],
    ['UPnP', 'a feature that lets devices open ports on the router by themselves', 'UPnP']],
  frames: ['The AI suggestion meets the requirement ___ but not ___.', 'This line is unsafe because ___.', 'I checked the fact by ___.', 'The media server should have ___ because ___.'],
  recap: 'Treat AI network advice as a draft: check it against the requirements, verify the facts, reject anything that weakens security, and check cost and fit. A media server should be wired, have a fixed address, use accounts and permissions, stay updated, and keep remote access off unless it is needed and secured.',
  challenges: [
    { t: 'order', q: 'Put the steps for evaluating an AI-generated network plan in a sensible order.',
      items: ['Write down the user\'s real requirements (budget, devices, rooms)', 'Ask the AI tool for a plan, without sharing passwords or private details', 'Check each suggestion against the requirements', 'Verify facts and settings with trusted sources like the maker\'s manual', 'Remove or fix unsafe or wrong suggestions, then make the final plan'],
      why: 'You need the requirements first so you can judge the plan. Then check fit, verify facts, and fix problems before anyone buys or configures anything.' },
    { t: 'spot', title: 'Grade the AI plan', q: 'A family asked an AI tool to plan their home network ($250 budget, 2 floors, 12 devices). Tap every suggestion that is <b>wrong, unsafe or does not fit</b>.',
      lines: ['Use a Wi-Fi 6 router with a mesh point for the second floor (about $220).', 'Connect the smart TV next to the router with an Ethernet cable.', 'Disable the Wi-Fi password so guests can join easily.', 'Run a single Cat6 cable 250 meters to the mailbox.', 'Give the printer a DHCP reservation.', 'Change the router\'s default admin password.'],
      c: [2, 3], hint: 'Check security and physical limits.',
      why: 'No Wi-Fi password leaves the network open to anyone nearby, and copper Ethernet only runs about 100 meters. The other suggestions fit the budget, the two floors and good practice.' },
    { t: 'mc', scene: { chat: [['User', 'Why is my Wi-Fi slow in the basement?'], ['AI assistant', 'Your router is too old. Buy the newest $600 model.']] },
      q: 'What is the biggest problem with this AI answer?', a: ['It is too short', 'It jumps to an expensive fix without any evidence about the real cause (like distance, walls or the band)', 'AI tools cannot talk about Wi-Fi', 'Nothing, a new router always fixes slow Wi-Fi'], c: 1,
      why: 'Good troubleshooting needs evidence. The basement may just be too far or have concrete walls, which a cheaper mesh point or a different band could fix. The AI did not ask any questions.' },
    { t: 'multi', q: 'Which details should you <b>never</b> paste into an AI chatbot when asking for network help? Choose all that apply.',
      a: ['Your Wi-Fi password', 'The number of devices in your home', 'The router\'s admin password', 'Your home\'s public IP address', 'The size of your house'], c: [0, 2, 3],
      why: 'Passwords and your public IP address could help an attacker if the chat were ever exposed. General details like the number of devices or the size of the house are fine and help the AI give a better answer.' },
    { t: 'mc', q: 'An AI tool says, "Every Cat5e cable supports 10 Gbps at 100 meters." How should you respond?',
      a: ['Trust it, because AI tools are always right', 'Check a trusted source; Cat5e is rated for 1 Gbps, so this is a hallucination', 'Ask a different chatbot and use whichever answer you like', 'Buy Cat5e for everything'], c: 1,
      why: 'AI tools can state wrong facts confidently. Verify technical limits with trusted sources such as cable standards or the maker\'s specifications.' },
    { t: 'sort', q: 'Good media server setup or risky? Sort each choice.', bins: ['Good practice', 'Risky or poor choice'],
      items: [['Connect the media server with Ethernet', 0], ['Let it get any address DHCP hands out', 1], ['Give each family member their own account', 0], ['Forward a port to it from the internet "just in case"', 1], ['Keep its software updated', 0], ['Give every account permission to delete all files', 1]],
      why: 'A good media server is wired, has a fixed address, uses accounts with only the permissions people need, and is kept updated. Port forwarding without a need exposes it to the internet.' },
    { t: 'mc', q: 'The family wants everyone to watch movies from the media server, but only Mom should be able to delete or add files. Which setting does this?',
      a: ['One shared account with full control for everyone', 'Read-only permission for family accounts and full control for Mom\'s account', 'Turn on UPnP', 'Give the server a public IP address'], c: 1,
      why: 'Permissions control who can read, change or delete files. Giving people only the access they need protects the library from accidents and malware.' },
    { t: 'mc', q: 'The smart TV can find the media server on Monday but not on Thursday. The server\'s IP address changed. What should you configure?',
      a: ['A DHCP reservation (or static address) for the media server', 'A new Wi-Fi password', 'Port forwarding', 'A faster internet plan'], c: 0,
      why: 'If the address changes, the TV looks in the wrong place. A reservation keeps the server at the same address every time.' },
    { t: 'mc', q: 'Why is turning on port forwarding to a home media server a security risk?',
      a: ['It slows down the Wi-Fi', 'It lets anyone on the internet try to connect to the server, including attackers', 'It changes the server\'s MAC address', 'It turns off the server\'s hard drive'], c: 1,
      why: 'Port forwarding sends outside traffic straight to a device inside the home. If the server has a weak password or a software flaw, attackers can reach it. Use it only when needed, and prefer a VPN or the maker\'s secure remote sign-in.' },
    { t: 'order', q: 'Put the steps to set up a new home media server in a sensible order.',
      items: ['Connect the server to the router with an Ethernet cable', 'Give it a DHCP reservation so its address stays the same', 'Install updates for its software', 'Create accounts and set permissions for each library', 'Test streaming from a TV and a phone, then document the settings'],
      why: 'Connect it, fix its address, update it before you add data, set up accounts and permissions, then verify that streaming works and record what you did.' },
    { t: 'type', q: 'What is the name for an AI answer that sounds confident but is false? Type the word.', ans: ['hallucination', 'a hallucination', 'hallucinations'], ph: 'one word',
      hint: 'It is the same word used when someone sees something that is not there.',
      why: 'AI tools can produce hallucinations: confident, believable statements that are not true. Always verify important facts.' },
    { t: 'mc', q: 'AP-style: An AI tool suggests a design for a small office. It meets the budget and connects all 10 computers, but it tells the owner to set the Wi-Fi to "open (no password)" and turn on remote admin access to the router from the internet. What is the best evaluation?',
      a: ['Accept it, because it meets the budget and connects all devices', 'Reject the whole design and never use AI tools', 'Keep the parts that meet the requirements, but change the Wi-Fi to WPA3 with a strong password and turn off remote admin from the internet', 'Ask the AI to make the network faster'], c: 2,
      why: 'Evaluate each part. The design meets some requirements, but two suggestions create serious security risks. Keep what works and fix what is unsafe.' }
  ],
  teacher: {
    overview: 'Students evaluate AI-generated network designs and suggestions and configure a home media server. They check AI output against the user\'s requirements, verify facts with trusted sources, catch hallucinations, reject suggestions that weaken security, and protect private details when using AI tools. They then set up a media server or NAS: wired connection, fixed address, user accounts and permissions, updates, and a careful choice about remote access, port forwarding and UPnP.',
    objectives: ['Evaluate an AI-generated network design against requirements, accuracy, security and cost.', 'Identify hallucinations and unsafe suggestions in AI output.', 'Explain what information should never be shared with an AI tool.',
      'Configure a media server with a wired connection, a fixed address and appropriate permissions.', 'Explain the risks of port forwarding and UPnP, and choose safer options for remote access.'],
    skills: [['Evaluate', 'evaluate an AI-generated network design or suggestion'], ['Configure', 'configure a media server']],
    csta: ['3A-IC-24', '3A-NI-06', '3B-NI-03'], cte: ['5.0', '7.0', '11.0'],
    wida: ['evaluate an AI suggestion orally using the words requirement and unsafe', 'explain a judgment with the frame "The AI suggestion meets the requirement ___ but not ___."', 'write a short setup checklist for a media server'],
    warmup: { title: 'Would you trust it?', scene: { note: 'You ask a chatbot: "How do I make my Wi-Fi faster?"\nIt answers: "Turn off your Wi-Fi password. Passwords slow down Wi-Fi."\nWould you do it? Why or why not?' },
      prompt: 'Write yes or no and one reason. Then write one way you could check the answer.', reveal: 'No. The answer is false and unsafe: encryption does not noticeably slow modern Wi-Fi, and an open network lets anyone join. Always check AI answers against trusted sources.' },
    teach: [
      { kicker: 'Evaluate', title: 'Four checks for AI advice', cards: [['Requirements', 'Does it do what the user needs?'], ['Accuracy', 'Are the facts and settings right?'], ['Security', 'Does it weaken protection?'], ['Cost and fit', 'Too much? Missing something?']], note: 'Model grading an AI plan line by line on the board.' },
      { kicker: 'Be careful', title: 'Hallucinations and privacy', html: '<p>A <b>hallucination</b> is a confident but false AI answer.</p><p>Verify with manuals, standards and trusted sites.</p><p><b>Never share</b> passwords or your public IP address with a chatbot.</p>', note: 'If your school allows it, ask a chatbot a networking question live and fact-check it together.' },
      { kicker: 'Media server', title: 'Set it up right', cards: [['Wired', 'Ethernet for steady streaming'], ['Fixed address', 'Reservation or static IP'], ['Accounts', 'Read-only for most, full control for one'], ['Updated', 'Patch the software; back up photos']], note: 'Show a NAS or media server settings page if you have one.' },
      { kicker: 'Remote access', title: 'Think before you forward', cards: [['Port forwarding', 'Opens the server to the whole internet'], ['UPnP', 'Devices open ports by themselves: turn off if not needed'], ['Safer', 'Keep it off, or use a VPN or the maker\'s secure sign-in']], note: 'Connect to Unit 1: an open door is an attack surface.' }
    ],
    guided: { title: 'Accept, fix or reject?', items: [['"Use Ethernet for the TV next to the router."', 'Accept: fits the need'], ['"Static printer address inside the DHCP pool."', 'Fix: move it outside the pool'], ['"Turn off the firewall for speed."', 'Reject: unsafe and false'], ['"Buy a $900 rack switch" for a $200 budget', 'Reject: does not fit the requirements']] },
    misconceptions: ['"AI answers are always correct." AI tools can be confidently wrong; verify important facts.', '"If a suggestion works, it is safe." A plan can work and still be insecure, like an open Wi-Fi network.', '"Remote access is free convenience." Port forwarding exposes the server to the whole internet.'],
    career: 'Network technicians and IT consultants increasingly use AI tools to draft designs and troubleshoot, but they are responsible for checking the results. Home technology installers set up media servers and NAS devices for families and small businesses.',
    exit: { scene: { chat: [['AI assistant', 'Set your media server to a random DHCP address and forward port 32400 so you can watch anywhere.']] },
      qs: ['Name one problem with this suggestion.', 'What address setting should the server have?', 'What is a safer way to watch from outside the home?'], a: 'A random address can change so TVs lose it; port forwarding exposes the server to the internet · a DHCP reservation or static address · keep remote access off, or use a VPN or the maker\'s secure sign-in.' },
    classwork: {
      A: { title: 'Grade the AI plan', skill: 'Evaluate', instr: 'For each AI suggestion, write Accept, Fix or Reject and give a reason. Requirements: $300 budget, 2 floors, 15 devices, a shared printer.', cols: ['AI suggestion', 'Accept / Fix / Reject', 'Reason'],
        rows: [['Wi-Fi 6 router with one mesh point ($240)', 'Accept', 'Meets the budget and covers two floors'], ['Give the printer the address 192.168.1.140 (pool 100 to 200)', 'Fix', 'Inside the DHCP pool: use a reservation or an address outside the pool'], ['Leave the router admin password as "admin"', 'Reject', 'Default passwords are easy to guess'],
          ['Turn on WPA3 with a long passphrase', 'Accept', 'Strong wireless encryption'], ['Buy three extra routers for every room ($450)', 'Reject', 'Over budget and not needed with mesh']] },
      B: { title: 'Configure the media server', skill: 'Configure', scene: { table: [['Requirement', 'Detail'], ['Who uses it', 'Parents, two teens, guests on movie night'], ['Libraries', 'Movies, Music, Family photos'], ['Streams to', 'Living room TV (Ethernet), phones (Wi-Fi)'], ['Router DHCP pool', '192.168.1.100 to 192.168.1.199']] },
        qs: [['Describe the connection, address and permissions you would set. Explain each.', 3, 'Ethernet to the router for steady streaming; a DHCP reservation or static address such as 192.168.1.21 (outside the pool) so devices always find it; accounts for each person: teens and guests read-only, parents full control (only parents can delete family photos).'], ['The family asks for remote access from anywhere. What would you tell them?', 3, 'Port forwarding would expose the server to the internet. If they do not really need it, keep it off. If they do, use the maker\'s secure remote sign-in or a VPN, a strong password, and keep the software updated; turn off UPnP.']] },
      C: { title: 'Check the fact', skill: 'Evaluate', instr: 'Each statement came from an AI tool. Write true or false and how you would check it.',
        items: [['"Copper Ethernet cable can run 500 meters."', 'False: about 100 meters. Check the Ethernet cable standard or a cable maker\'s specifications.'], ['"5 GHz Wi-Fi reaches farther through walls than 2.4 GHz."', 'False: 2.4 GHz reaches farther; 5 GHz is faster at short range. Check the router maker\'s guide.'], ['"A DHCP reservation always gives a device the same IP address."', 'True. Check the router\'s manual or settings page.']] },
      D: [
        { q: 'What is an AI hallucination?', a: ['A picture made by AI', 'A confident AI answer that is false', 'A slow AI answer', 'An AI that refuses to answer'], c: 1 },
        { q: 'Which should you NOT share with an AI chatbot?', a: ['The number of rooms in your house', 'Your Wi-Fi password', 'The type of router you have', 'How many devices you have'], c: 1 },
        { q: 'Which setting best helps TVs always find a media server?', a: ['A DHCP reservation', 'UPnP on', 'An open Wi-Fi network', 'Port forwarding'], c: 0 },
        { q: 'Why is port forwarding to a media server risky?', a: ['It uses more electricity', 'It lets anyone on the internet try to reach the server', 'It deletes files', 'It changes the Wi-Fi name'], c: 1 }
      ],
      reflect: ['Have you ever gotten a wrong answer from an AI tool or a search? How did you find out it was wrong?', 'Answers vary. Look for a specific way to verify information, like a trusted source or testing it.'],
      E: { pics: [['🤖 A confident but false AI answer is a…', ['hallucination', 'password', 'router'], 0], ['🎬 A box that streams movies to the TV is a…', ['media server', 'modem', 'cable'], 0]],
        bank: ['requirements', 'permissions', 'media server', 'verify'], frames: [['I ___ AI answers with a trusted source.', 'verify'], ['A good plan meets the user\'s ___.', 'requirements'], ['The ___ stores our movies and photos.', 'media server'], ['___ decide who can delete files.', 'permissions']] }
    }
  }
});
APN.lesson({
  id: '2.5', title: 'Security Needs of a Home Network', tagline: 'Finding the weak spots in a home or small office network and choosing controls',
  goal: 'Identify vulnerabilities in a home or small office network, explain their possible impact, and choose controls that reduce the risk.',
  learn: [
    { h: 'Common SOHO weak spots', html: `<p>Home and small office networks are attacked because they are often easy targets. Common <b>vulnerabilities</b>:</p>
      <ul><li><b>Default credentials:</b> the router's admin page still uses the password printed in the manual, like "admin."</li>
      <li><b>Outdated firmware:</b> the router's built-in software has known flaws that were fixed in updates nobody installed.</li>
      <li><b>Weak Wi-Fi security:</b> an open network, old WEP or WPA encryption, or a short password.</li>
      <li><b>WPS</b> (push-button or PIN setup): the PIN method can be guessed by attackers.</li>
      <li><b>Remote management</b> or <b>UPnP</b> turned on when not needed.</li>
      <li><b>IoT devices</b> with default passwords or no updates, like cheap cameras and smart plugs.</li></ul>`,
      scene: { table: [['Router admin page', 'Setting'], ['Admin password', 'admin (default)'], ['Firmware', 'v1.0.4 (update available: v1.3.2)'], ['Wi-Fi security', 'WPA2 · password: 12345678'], ['WPS PIN', 'On'], ['Remote management', 'On']] },
      tip: 'Every line on this admin page is a vulnerability. Fixing them costs nothing but a few minutes.' },
    { h: 'What could happen? (impact)', html: `<p>The <b>impact</b> is the harm if someone takes advantage of a vulnerability. Think about the <b>CIA triad</b> from Unit 1:</p>
      <ul><li><b>Confidentiality:</b> a neighbor on your Wi-Fi watches unencrypted traffic, or an attacker views your camera.</li>
      <li><b>Integrity:</b> an attacker who logs into the router changes its DNS settings to send you to fake websites.</li>
      <li><b>Availability:</b> someone using your Wi-Fi uses up the bandwidth, or malware turns your devices into part of a <b>botnet</b> that attacks others and slows your network.</li></ul>`,
      tip: 'An attacker who controls the router controls everything that passes through it. Protect the router first.' },
    { h: 'Controls for a SOHO network', html: `<p>A <b>control</b> is anything that reduces a risk. For a home or small office:</p>
      <ul><li>Change the router's <b>default admin username and password</b> to a strong, unique one.</li>
      <li><b>Update the firmware</b> and turn on automatic updates if available.</li>
      <li>Use <b>WPA3</b> (or WPA2 if a device cannot do WPA3) with a long <b>passphrase</b>.</li>
      <li>Turn off <b>WPS</b>, <b>remote management</b> and <b>UPnP</b> if you do not need them.</li>
      <li>Use a <b>guest network</b> for visitors and for IoT devices.</li>
      <li>Check the <b>connected devices</b> list and your network documentation for anything unknown.</li></ul>` },
    { h: 'Which risk first?', html: `<p>You cannot fix everything at once, so think about <b>risk = likelihood × impact</b>. A default router password is very likely to be tried and gives full control, so it is a top priority. Renaming the Wi-Fi network is nice but does little.</p>
      <p>Controls also come in types: <b>technical</b> (WPA3, firewall, updates), <b>administrative</b> (a rule that guests use the guest network, a password policy), and <b>physical</b> (keeping the router where visitors cannot press its reset button).</p>` }
  ],
  vocab: [['vulnerability', 'a weakness that an attacker could use', 'vulnerabilidad'],
    ['default credentials', 'the username and password a device comes with from the factory', 'credenciales predeterminadas'],
    ['firmware', 'the software built into a device like a router', 'firmware'],
    ['WPA3', 'the newest and strongest Wi-Fi security standard', 'WPA3'],
    ['WPS', 'Wi-Fi Protected Setup: a button or PIN way to join Wi-Fi; the PIN can be guessed', 'WPS'],
    ['impact', 'the harm that happens if a vulnerability is used', 'impacto'],
    ['control', 'something that reduces a risk, like a password, an update or a rule', 'control'],
    ['botnet', 'a group of infected devices controlled by an attacker', 'botnet (red de bots)'],
    ['guest network', 'a separate Wi-Fi network for visitors that keeps them away from your devices', 'red de invitados']],
  frames: ['A vulnerability on this network is ___.', 'If an attacker used it, the impact could be ___.', 'A control that reduces this risk is ___.', 'I would fix ___ first because ___.'],
  recap: 'SOHO networks often have default router passwords, old firmware, weak Wi-Fi security, WPS, remote management, UPnP and unpatched IoT devices. Think about the impact on confidentiality, integrity and availability, then apply controls: strong admin password, firmware updates, WPA3 passphrase, turn off unneeded features, guest network, and check for unknown devices. Fix the highest risks first.',
  challenges: [
    { t: 'spot', title: 'Audit the router', q: 'Here is a family\'s router settings page. Tap every setting that is a <b>vulnerability</b>.',
      lines: ['Admin password: admin', 'Firmware: up to date (installed last week)', 'Wi-Fi security: WEP', 'WPS PIN: On', 'Guest network: On, separate password', 'Remote management from the internet: On'],
      c: [0, 2, 3, 5], hint: 'Look for defaults, old encryption and features that let outsiders in.',
      why: 'A default admin password, old WEP encryption, the WPS PIN and remote management are all ways in. Up-to-date firmware and a separate guest network are good controls.' },
    { t: 'sort', q: 'Vulnerability or control? Sort each item.', bins: ['Vulnerability (a weakness)', 'Control (reduces risk)'],
      items: [['Router still uses the factory admin password', 0], ['Firmware updates are installed automatically', 1], ['Smart camera with no updates for 3 years', 0], ['Guests use a separate guest network', 1], ['Wi-Fi password is "password1"', 0], ['WPS is turned off', 1]],
      why: 'Vulnerabilities are weaknesses an attacker can use. Controls are actions or settings that reduce those risks.' },
    { t: 'sort', q: 'Which part of the CIA triad does each impact hurt most?', bins: ['Confidentiality', 'Integrity', 'Availability'],
      items: [['A neighbor watches the family\'s baby camera feed', 0], ['An attacker changes the router\'s DNS so the bank website goes to a fake site', 1], ['A stranger on the Wi-Fi uses so much bandwidth that video calls fail', 2], ['Infected smart plugs join a botnet and slow the network', 2], ['Someone reads files on an unprotected shared folder', 0], ['Someone changes the family\'s shared spreadsheet', 1]],
      why: 'Confidentiality is about who can see data, integrity about whether data or settings are changed, and availability about whether the network and data can be used when needed.' },
    { t: 'mc', q: 'Which vulnerability should a family fix <b>first</b>?', a: ['The Wi-Fi name is "Smith Family"', 'The router admin page still uses the default password and remote management is on', 'The router is black instead of white', 'The guest network has a long name'], c: 1,
      why: 'A default admin password with remote management on means anyone on the internet could try to log in and take full control of the router. That is very likely and very harmful: the highest risk.' },
    { t: 'mc', q: 'Why is outdated router firmware a vulnerability?', a: ['Old firmware uses more electricity', 'Attackers know about the flaws in old versions, and those flaws were fixed only in updates', 'Old firmware changes the Wi-Fi name', 'It is not a vulnerability'], c: 1,
      why: 'When a maker fixes a security flaw, the details often become public. Routers that never update keep the known flaw, so attackers target them.' },
    { t: 'multi', q: 'Which controls make a home Wi-Fi network harder to break into? Choose all that apply.',
      a: ['Use WPA3 (or WPA2) with a long passphrase', 'Turn off the WPS PIN', 'Name the network after your address', 'Use a guest network for visitors', 'Write the Wi-Fi password on the front door'], c: [0, 1, 3],
      why: 'Strong encryption with a long passphrase, no WPS PIN and a separate guest network all reduce risk. Using your address as the name helps attackers find you, and posting the password defeats it.' },
    { t: 'mc', q: 'A family bought a cheap smart camera. It still uses its default password and the maker no longer releases updates. What is the best control?',
      a: ['Leave it as is; cameras are not a risk', 'Change its password, put it on the guest or IoT network, and plan to replace it with a supported model', 'Give it a public IP address', 'Turn on UPnP so it works better'], c: 1,
      why: 'Unpatched IoT devices are common targets. Change the default password, keep the camera away from computers and phones on a separate network, and replace it when possible.' },
    { t: 'sort', q: 'What type of control is each one?', bins: ['Technical', 'Administrative (a rule or policy)', 'Physical'],
      items: [['WPA3 encryption on the Wi-Fi', 0], ['A house rule: visitors only use the guest network', 1], ['The router is kept in a locked office closet', 2], ['Automatic firmware updates', 0], ['A small office policy that passwords are changed when an employee leaves', 1], ['A cover over the router\'s reset button', 2]],
      why: 'Technical controls are built into technology, administrative controls are rules and policies people follow, and physical controls protect the equipment itself.' },
    { t: 'mc', q: 'An attacker logged into a home router with its default password and changed the DNS server setting. What is the most likely impact?',
      a: ['The Wi-Fi gets a stronger signal', 'Devices may be sent to fake websites that steal passwords', 'The printer runs out of ink', 'The router turns off'], c: 1,
      why: 'DNS turns names into addresses. A malicious DNS server can send the family to look-alike sites, which hurts integrity and can steal credentials.' },
    { t: 'type', q: 'What is the newest and strongest Wi-Fi security standard? Type its name.', ans: ['WPA3', 'WPA 3'], ph: 'like WPA_',
      near: ['WPA2', 'WPA2 is still OK, but there is a newer, stronger version.'], hint: 'It comes after WPA2.',
      why: 'WPA3 is the newest Wi-Fi security standard. Use WPA2 only for older devices that cannot use WPA3, and never WEP or an open network for a home.' },
    { t: 'order', q: 'Put the steps of a home network security check in a sensible order.',
      items: ['Log in to the router and list its current settings', 'Identify each vulnerability (defaults, old firmware, weak Wi-Fi, WPS, remote management)', 'Rank the risks by likelihood and impact', 'Apply controls, starting with the highest risk', 'Verify the new settings and document the changes'],
      why: 'You must know the current state before you can find weaknesses. Rank them, fix the worst first, then verify and document so the next person knows what changed.' },
    { t: 'mc', q: 'AP-style: A small office router has these settings: admin password "admin," firmware two years old, WPA2 with a 20-character passphrase, WPS off. Which change would reduce risk the most?',
      a: ['Change the Wi-Fi name', 'Change the default admin password to a strong unique one', 'Turn WPS on', 'Shorten the Wi-Fi passphrase so it is easier to share'], c: 1,
      why: 'The default admin password is the easiest way for an attacker to take full control of the router. Updating the firmware is the next priority. The Wi-Fi settings are already reasonable.' }
  ],
  teacher: {
    overview: 'Students audit the security of a home or small office network. They identify common SOHO vulnerabilities (default credentials, outdated firmware, weak or old Wi-Fi encryption, WPS, remote management, UPnP, unpatched IoT devices), explain impacts in terms of confidentiality, integrity and availability, and choose controls. They rank risks by likelihood and impact, and sort controls into technical, administrative and physical types.',
    objectives: ['Identify common vulnerabilities in a SOHO network.', 'Explain the impact of a vulnerability using the CIA triad.', 'Choose controls that reduce SOHO risks.',
      'Rank risks by likelihood and impact to decide what to fix first.', 'Classify controls as technical, administrative or physical.'],
    skills: [['Analyze', 'explain the impacts of SOHO vulnerabilities'], ['Secure', 'identify controls for SOHO vulnerabilities']],
    csta: ['3A-NI-05', '3A-NI-06', '3B-NI-04'], cte: ['5.0', '6.0', '11.0'],
    wida: ['describe a router setting as a vulnerability or a control', 'explain an impact with the frame "If an attacker used it, the impact could be ___."', 'write a ranked list of three fixes with reasons'],
    warmup: { title: 'Is your house locked?', scene: { note: 'A house has: a front door with the key under the mat,\na back window that does not close,\nand a spare key given to a neighbor you trust.\nWhich is the biggest problem? Why?' },
      prompt: 'Rank the three from biggest to smallest risk. Compare with a partner.', reveal: 'The key under the mat is easy to find and opens everything, like a default router password. Networks have the same kinds of weak spots, and we fix the biggest risks first.' },
    teach: [
      { kicker: 'Weak spots', title: 'Common SOHO vulnerabilities', cards: [['Default credentials', 'admin / admin on the router or camera'], ['Old firmware', 'Known flaws, never patched'], ['Weak Wi-Fi', 'Open, WEP, short password, WPS PIN'], ['Extra features', 'Remote management, UPnP'], ['IoT devices', 'Default passwords, no updates']], note: 'Show a router admin page (screenshot) and find the weak spots together.' },
      { kicker: 'Impact', title: 'What could happen?', cards: [['Confidentiality', 'Someone sees your traffic or camera'], ['Integrity', 'Someone changes router DNS settings'], ['Availability', 'Bandwidth stolen; botnet slows the network']], note: 'Link back to the CIA triad from Unit 1.' },
      { kicker: 'Controls', title: 'Lock it down', cards: [['Strong admin password', 'Change the default first'], ['Update firmware', 'Automatic if possible'], ['WPA3 + passphrase', 'WPA2 only for older devices'], ['Turn off', 'WPS, remote management, UPnP'], ['Guest network', 'Visitors and IoT']], note: 'Most of these cost nothing.' },
      { kicker: 'Prioritize', title: 'Risk = likelihood × impact', html: '<p>Fix the most likely, most harmful risk first.</p><p><b>Technical</b>: WPA3, updates. <b>Administrative</b>: rules and policies. <b>Physical</b>: lock up the router.</p>', note: 'Have students rank the weak spots on the sample admin page.' }
    ],
    guided: { title: 'Name the vulnerability and the control', items: [['Admin password "admin"', 'Change to a strong unique password'], ['Firmware from 2021, update available', 'Install the update; turn on automatic updates'], ['WEP encryption', 'Switch to WPA3 (or WPA2) with a long passphrase'], ['Camera with default password, no updates', 'Change password, move to guest/IoT network, replace']] },
    misconceptions: ['"Nobody would attack my home network." Automated tools scan the internet for routers with default passwords and known flaws all day.', '"Hiding the Wi-Fi name makes it secure." Hidden names are easy to find; strong encryption and passwords matter.', '"Once set up, a router is safe forever." New flaws are found, so firmware needs updates.'],
    career: 'Cybersecurity technicians and IT support staff audit small business networks, write simple security policies and set up routers securely. Many managed service providers do this for dozens of small offices.',
    exit: { scene: { table: [['Router setting', 'Value'], ['Admin password', 'admin'], ['Wi-Fi', 'WPA2, "sunshine"'], ['Remote management', 'On']] },
      qs: ['Name the biggest vulnerability.', 'What is one possible impact?', 'Name two controls.'], a: 'The default admin password with remote management on · an attacker takes over the router and changes DNS or watches traffic · change the admin password, turn off remote management, use a long passphrase or WPA3, update firmware.' },
    classwork: {
      A: { title: 'Vulnerability, impact, control', skill: 'Secure', instr: 'For each vulnerability, write a possible impact (and the CIA letter) and a control.', cols: ['Vulnerability', 'Impact (C, I or A)', 'Control'],
        rows: [['Router admin password is "admin"', 'Attacker changes router settings (I) or watches traffic (C)', 'Change to a strong, unique admin password'], ['Wi-Fi password is "12345678"', 'Strangers use the Wi-Fi and the bandwidth (A) or see traffic (C)', 'Long passphrase with WPA3'], ['Router firmware never updated', 'Attackers use a known flaw to take control (C, I, A)', 'Update firmware; turn on automatic updates'],
          ['Smart camera with default password', 'Strangers watch the camera (C)', 'Change the password; separate IoT network'], ['Remote management on', 'Anyone on the internet can try to log in (C, I, A)', 'Turn it off']] },
      B: { title: 'Rank the risks', skill: 'Analyze', scene: { table: [['Small office router', 'Setting'], ['Admin password', 'Default'], ['Firmware', '3 years old'], ['Wi-Fi', 'WPA2, 22-character passphrase'], ['WPS PIN', 'On'], ['Guest network', 'Off (visitors use the main Wi-Fi)']] },
        qs: [['Rank the three most serious vulnerabilities and explain your order.', 3, 'For example: 1) default admin password (very likely, full control), 2) old firmware (known flaws), 3) visitors on the main Wi-Fi with no guest network, or the WPS PIN (can be guessed). The Wi-Fi passphrase is already strong.'], ['For your top two, name a control and its type (technical, administrative or physical).', 3, 'Change the admin password (technical, plus an administrative policy to keep it secret); update the firmware and turn on automatic updates (technical). Guest network for visitors (technical) with a rule that visitors use it (administrative).']] },
      C: { title: 'What should they do?', skill: 'Secure', instr: 'Write the best next step and why.',
        items: [['A family finds a device called "unknown" on their router with a MAC address nobody recognizes.', 'Identify it; if no one owns it, block it, change the Wi-Fi passphrase, use WPA3, and turn off the WPS PIN.'], ['A small office still uses WEP because "it works."', 'WEP can be cracked in minutes. Switch to WPA3 (or WPA2) with a long passphrase.'], ['A router has UPnP on, but no one uses gaming or apps that need it.', 'Turn UPnP off to stop devices from opening ports by themselves.']] },
      D: [
        { q: 'Which is a vulnerability?', a: ['WPA3 encryption', 'A router using its default admin password', 'A guest network', 'Automatic updates'], c: 1 },
        { q: 'A stranger using your Wi-Fi slows down your video calls. Which part of the CIA triad is hurt?', a: ['Confidentiality', 'Integrity', 'Availability', 'None'], c: 2 },
        { q: 'Which Wi-Fi security choice is best for a home?', a: ['Open', 'WEP', 'WPA', 'WPA3'], c: 3 },
        { q: 'Which is an administrative control?', a: ['A firewall', 'A rule that visitors use the guest network', 'A locked closet', 'WPA3'], c: 1 }
      ],
      reflect: ['Which vulnerability from this lesson do you think is most common in homes you know? What would you tell the owner?', 'Answers vary. Look for a real vulnerability and a matching control explained in plain language.'],
      E: { pics: [['🔓 The router password is still "admin." This is a…', ['vulnerability', 'control', 'cable'], 0], ['🛡️ Installing updates is a…', ['control', 'vulnerability', 'botnet'], 0]],
        bank: ['vulnerability', 'control', 'firmware', 'WPA3'], frames: [['A weak spot is a ___.', 'vulnerability'], ['Something that reduces risk is a ___.', 'control'], ['The router\'s software is called ___.', 'firmware'], ['The strongest Wi-Fi security is ___.', 'WPA3']] }
    }
  }
});
APN.lesson({
  id: '2.6', title: 'Firewalls and Segmentation', tagline: 'Using firewall rules and separate network groups to protect a home or small office',
  goal: 'Explain how firewalls filter traffic, read and write simple firewall rules, and group devices into segments based on trust and need.',
  learn: [
    { h: 'What a firewall does', html: `<p>A <b>firewall</b> checks network traffic and decides whether to <b>allow</b> or <b>deny</b> it, based on a list of <b>rules</b>. Home routers have a firewall built in, and computers have their own <b>host-based firewall</b> (like Windows Defender Firewall).</p>
      <ul><li><b>Inbound</b> traffic comes from the internet into your network. <b>Outbound</b> traffic goes from your devices out to the internet.</li>
      <li>A good home setup is <b>default deny inbound</b>: block all new connections from the internet unless there is a rule that allows one. Replies to things your devices asked for are allowed.</li>
      <li>Rules can match the <b>source</b>, the <b>destination</b>, and the <b>port</b> (the number for a service, like 443 for HTTPS).</li></ul>`,
      scene: { table: [['#', 'Direction', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Outbound', 'Home devices', 'Any', '443 (HTTPS)', 'Allow'], ['2', 'Inbound', 'Any', 'Media server', '32400', 'Deny'], ['3', 'Inbound', 'Any', 'Any', 'Any', 'Deny (default)']] },
      tip: 'Rules are checked from the top down, and the first rule that matches wins. That is why the "deny everything else" rule goes last.' },
    { h: 'Segmentation', html: `<p><b>Segmentation</b> means splitting one network into separate parts so devices in one part cannot freely reach devices in another. If an attacker or malware gets into one segment, it is much harder to spread.</p>
      <ul><li>A <b>guest network</b> is the simplest segment: visitors get internet access but cannot see your computers, printer or files.</li>
      <li>Many routers let you make an <b>IoT network</b> for smart devices.</li>
      <li>Businesses use <b>VLANs</b> (virtual LANs) to create segments on the same switches. You will build those in Unit 3.</li></ul>`,
      scene: { paper: 'Main network: family laptops, phones, printer, media server\nIoT network: smart TV, camera, smart plugs, speaker\nGuest network: visitors\' phones and laptops' } },
    { h: 'Grouping devices', html: `<p>To decide which devices go together, ask two questions about each one:</p>
      <ul><li><b>How much do we trust it?</b> A family laptop that gets updates is trusted. A cheap camera with no updates, or a visitor's phone, is not.</li>
      <li><b>What does it need to reach?</b> A smart plug needs only the internet. A laptop needs the printer and the media server.</li></ul>
      <p>Put devices with the same trust level and the same needs in the same group. Give each group only the access it needs. This is the idea of <b>least privilege</b>.</p>`,
      tip: 'If one device must reach a device in another group (for example, the smart TV streaming from the media server), add one narrow firewall rule for that, instead of putting everything on one network.' },
    { h: 'Putting it together', html: `<p>A secure home or small office often uses:</p>
      <ul><li>The router firewall with <b>default deny inbound</b> and no port forwarding unless needed.</li>
      <li><b>Host-based firewalls</b> turned on for every computer.</li>
      <li>Segments: main (trusted), IoT, and guest, with <b>client isolation</b> on the guest Wi-Fi so guests cannot reach each other.</li>
      <li>Narrow allow rules only for what is really needed, documented in the network table.</li></ul>` }
  ],
  vocab: [['firewall', 'a device or program that allows or denies traffic based on rules', 'cortafuegos (firewall)'],
    ['rule', 'one line in a firewall that says which traffic to allow or deny', 'regla'],
    ['inbound', 'traffic coming into the network from outside', 'entrante'],
    ['outbound', 'traffic going out of the network', 'saliente'],
    ['port', 'a number that identifies a service, like 443 for HTTPS', 'puerto'],
    ['default deny', 'blocking all traffic unless a rule allows it', 'denegar por defecto'],
    ['segmentation', 'splitting a network into separate parts to limit what can reach what', 'segmentación'],
    ['VLAN', 'virtual LAN: a separate network segment created on a switch', 'VLAN (red virtual)'],
    ['least privilege', 'giving each user or device only the access it needs', 'mínimo privilegio']],
  frames: ['This rule allows/denies ___ traffic from ___ to ___.', 'I would put the ___ on the ___ network because ___.', 'Segmentation helps because ___.', 'The firewall should deny ___ by default because ___.'],
  recap: 'A firewall allows or denies traffic using rules checked from the top down; homes should deny new inbound connections by default. Segmentation splits a network into groups like main, IoT and guest, so a problem in one group cannot easily spread. Group devices by trust and need, give each group only the access it needs, and add narrow rules for exceptions.',
  challenges: [
    { t: 'sort', q: 'Inbound or outbound? Sort each connection (from the point of view of the home network).', bins: ['Inbound (into the home)', 'Outbound (out of the home)'],
      items: [['A laptop opens a website', 1], ['Someone on the internet tries to connect to the home camera', 0], ['A phone uploads photos to the cloud', 1], ['A scanner on the internet probes the router\'s ports', 0], ['A game console connects to a game server', 1], ['A friend outside tries to reach the media server', 0]],
      why: 'Traffic started by a device inside going out is outbound. Traffic started from the internet coming in is inbound. Home firewalls usually block new inbound connections by default.' },
    { t: 'mc', scene: { table: [['#', 'Direction', 'Source', 'Destination', 'Port', 'Action'], ['1', 'Inbound', 'Any', 'Camera', '554', 'Deny'], ['2', 'Outbound', 'Home devices', 'Any', '443', 'Allow'], ['3', 'Inbound', 'Any', 'Any', 'Any', 'Deny']] },
      q: 'What happens to a new connection from the internet to the home printer?', a: ['It is allowed by rule 2', 'It is denied by rule 3 (the default deny rule)', 'It is denied by rule 1', 'No rule matches, so it is allowed'], c: 1,
      why: 'Rule 1 is only about the camera and rule 2 is outbound. The inbound connection to the printer matches rule 3, which denies all other inbound traffic.' },
    { t: 'mc', q: 'Why does the "deny everything" rule go at the <b>bottom</b> of a firewall rule list?',
      a: ['Because the bottom is checked first', 'Because rules are checked from the top and the first match wins; at the top it would block everything', 'Because firewalls ignore the bottom rule', 'It does not matter where it goes'], c: 1,
      why: 'Firewalls check rules in order. If deny-all were first, every packet would match it and the allow rules below it would never be used.' },
    { t: 'sort', q: 'Group the devices in this home. Which network should each one join?', bins: ['Main (trusted) network', 'IoT network', 'Guest network'],
      items: [['Mom\'s work laptop', 0], ['Smart light bulbs', 1], ['A visiting cousin\'s phone', 2], ['The family printer', 0], ['A smart doorbell camera', 1], ['A friend\'s gaming laptop for the weekend', 2]],
      why: 'Trusted family computers and the printer they use go on the main network. Smart devices go on the IoT network because they are less trusted and only need the internet. Visitors\' devices go on the guest network.' },
    { t: 'mc', q: 'A cheap smart plug on the IoT network gets infected with malware. How does segmentation help?',
      a: ['It makes the malware delete itself', 'The infected plug cannot easily reach the family laptops and files on the main network', 'It speeds up the Wi-Fi', 'It does not help at all'], c: 1,
      why: 'Segmentation limits how far an attack can spread. The infected plug is stuck in the IoT segment and cannot freely connect to devices on the main network.' },
    { t: 'multi', q: 'Which statements about a guest network are true? Choose all that apply.',
      a: ['Guests can reach the internet', 'Guests can see the family\'s shared folders and printer by default', 'It keeps visitors\' devices away from the main network', 'With client isolation, guests cannot reach each other\'s devices', 'It removes the need for a Wi-Fi password on the main network'], c: [0, 2, 3],
      why: 'A guest network gives internet access while keeping visitors off the main network. Client isolation also stops guests from reaching each other. The main network still needs strong security.' },
    { t: 'mc', q: 'The smart TV is on the IoT network, but it needs to stream from the media server on the main network. What is the best solution?',
      a: ['Move every device to one network', 'Add one narrow rule that allows the smart TV to reach only the media server on its streaming port', 'Turn off the firewall', 'Give the TV a public IP address'], c: 1,
      why: 'Least privilege: allow only the specific connection that is needed. Merging the networks or turning off the firewall would remove the protection segmentation gives.' },
    { t: 'spot', title: 'Review the firewall plan', q: 'A small office wrote these firewall rules and settings. Tap every line that is <b>risky</b>.',
      lines: ['Deny all inbound connections by default.', 'Allow inbound from Any to the file server on all ports, so staff can work from home.', 'Allow outbound HTTPS (443) from office computers.', 'Guest Wi-Fi: internet only, client isolation on.', 'Turn off the host-based firewall on every laptop because the router has one.', 'Allow the IoT segment to reach the internet only.'],
      c: [1, 4], hint: 'Look for rules that open too much, or protection that is removed.',
      why: 'Opening the file server to the whole internet on all ports invites attacks; staff should use a VPN instead. Host-based firewalls protect laptops when they leave the office or if something gets inside, so they should stay on.' },
    { t: 'mc', q: 'A laptop is used at home, at school and at coffee shops. Why should its <b>host-based</b> firewall stay on, even though the home router has a firewall?',
      a: ['It makes the laptop faster', 'The router\'s firewall only protects it at home; the host firewall protects it on every network', 'Host firewalls replace antivirus', 'It does not need to stay on'], c: 1,
      why: 'Network firewalls protect the network they are part of. A host-based firewall travels with the device and also protects it from other devices on the same network.' },
    { t: 'type', q: 'What is the word for splitting a network into separate parts so devices in one part cannot freely reach another? Type the word.', ans: ['segmentation', 'network segmentation'], ph: 'one word',
      near: ['firewall', 'A firewall filters traffic. What is the word for dividing the network into parts?'], hint: 'It starts with "seg".',
      why: 'Segmentation splits a network into parts like main, IoT and guest. Firewalls then control what can pass between the segments.' },
    { t: 'order', q: 'Put the steps for segmenting a home network in a sensible order.',
      items: ['List every device and what it needs to reach', 'Group devices by trust and need (main, IoT, guest)', 'Create the IoT and guest networks on the router', 'Move each device to its network and add narrow rules for needed exceptions', 'Test that each device still works and that blocked paths are blocked, then document it'],
      why: 'Know the devices and their needs, design the groups, build the segments, move devices with only the needed exceptions, and verify both what should work and what should be blocked.' },
    { t: 'mc', q: 'AP-style: A dental office has staff computers with patient records, a receptionist\'s printer, smart thermostats and a waiting room Wi-Fi for patients. Which design best protects patient records?',
      a: ['One network for everything, with a strong Wi-Fi password', 'Staff computers and printer on the main segment; thermostats on an IoT segment; patients on a guest segment with internet only; default deny inbound', 'Patients and staff on the same network so the printer is easy to use', 'Turn off the firewall so all devices can talk'], c: 1,
      why: 'Group devices by trust and need. Patient records stay on the trusted segment, smart devices and patients are kept away from it, and the firewall blocks new inbound connections.' }
  ],
  teacher: {
    overview: 'Students learn how firewalls and segmentation protect a home or small office network. They tell inbound from outbound traffic, read simple firewall rules (direction, source, destination, port, action), explain top-down rule order and default deny inbound, and compare network and host-based firewalls. They segment a network into main, IoT and guest groups by trust and need, apply least privilege with narrow exceptions, and explain how segmentation limits the spread of an attack. This sets up VLANs and enterprise segmentation in Unit 3.',
    objectives: ['Explain what a firewall does and tell inbound from outbound traffic.', 'Read simple firewall rules and predict whether traffic is allowed, using top-down order and default deny.', 'Compare network firewalls and host-based firewalls.',
      'Group devices into segments (main, IoT, guest) based on trust and need.', 'Apply least privilege by adding narrow rules for needed exceptions.'],
    skills: [['Secure', 'explain firewalls and segmentation'], ['Design', 'group devices on a network']],
    csta: ['3A-NI-06', '3A-NI-05', '3B-NI-04'], cte: ['5.0', '6.0', '11.0'],
    wida: ['explain a firewall rule aloud using the words allow, deny, inbound and outbound', 'justify device groups with the frame "I would put the ___ on the ___ network because ___."', 'write a short segmentation plan with three groups'],
    warmup: { title: 'Who gets in?', scene: { note: 'Your school has: a front office, classrooms, a staff room and a gym.\nWho is allowed in each place?\nWhy doesn\'t every visitor get a key to every room?' },
      prompt: 'Write one rule for visitors and one rule for students. Share with a partner.', reveal: 'Schools group spaces by who needs them and check people at the door. Networks do the same: firewalls are the door check, and segmentation is the separate rooms.' },
    teach: [
      { kicker: 'Firewalls', title: 'Allow or deny', cards: [['Inbound', 'From the internet in'], ['Outbound', 'From your devices out'], ['Rule parts', 'Direction, source, destination, port, action'], ['Default deny inbound', 'Block new connections from outside']], note: 'Show a router\'s firewall page or a sample rule table.' },
      { kicker: 'Rule order', title: 'Top down, first match wins', html: '<p>1. Allow outbound 443 · 2. Deny inbound to camera · 3. <b>Deny all inbound</b></p><p>The catch-all deny goes <b>last</b>.</p><p><b>Host-based firewalls</b> protect each laptop on any network.</p>', note: 'Trace two or three sample connections through the rule list.' },
      { kicker: 'Segmentation', title: 'Separate rooms for devices', cards: [['Main', 'Trusted family or staff computers, printer'], ['IoT', 'Smart TV, camera, plugs: internet only'], ['Guest', 'Visitors, client isolation']], note: 'VLANs do the same thing in businesses (Unit 3).' },
      { kicker: 'Design', title: 'Trust + need = group', cards: [['Trust', 'Updated, owned devices vs. unknown or unpatched'], ['Need', 'What must it reach?'], ['Least privilege', 'Only the access it needs'], ['Exceptions', 'One narrow rule, documented']], note: 'Do the guided practice as a class.' }
    ],
    guided: { title: 'Which group, and why?', items: [['Parent\'s work laptop', 'Main: trusted, needs the printer'], ['Smart doorbell', 'IoT: less trusted, needs only the internet'], ['Visitor\'s tablet', 'Guest: not trusted, internet only'], ['Smart TV that streams from the media server', 'IoT with one narrow rule to the media server']] },
    misconceptions: ['"A firewall blocks everything bad." It only follows its rules; a rule that allows too much lets attacks through.', '"The router firewall means I can turn off the laptop firewall." The host firewall protects the device on every network.', '"A guest network is only for convenience." It is a security segment that keeps visitors away from your devices.'],
    career: 'Network security engineers and firewall administrators write and review firewall rules and design segmented networks. In small businesses, IT technicians set up guest and IoT networks to protect business data.',
    exit: { scene: { table: [['#', 'Direction', 'Destination', 'Action'], ['1', 'Outbound', 'Any', 'Allow'], ['2', 'Inbound', 'Any', 'Deny']] },
      qs: ['Can a laptop open a website?', 'Can someone on the internet reach the printer?', 'Which network should a smart camera join?'], a: 'Yes, rule 1 allows outbound · no, rule 2 denies new inbound connections · the IoT network.' },
    classwork: {
      A: { title: 'Allowed or denied?', skill: 'Secure', instr: 'Use the rules below (checked top to bottom) to decide each connection. Rules: 1) Allow outbound to Any on 443 and 80. 2) Allow inbound from Any to Game console on 3074. 3) Deny all inbound.', cols: ['Connection', 'Allowed or denied?', 'Which rule?'],
        rows: [['A laptop opens an HTTPS website', 'Allowed', 'Rule 1'], ['Someone on the internet connects to the printer', 'Denied', 'Rule 3'], ['A game server connects to the console on port 3074', 'Allowed', 'Rule 2'],
          ['Someone on the internet connects to the console on port 22', 'Denied', 'Rule 3'], ['A phone opens an HTTP website (port 80)', 'Allowed', 'Rule 1']] },
      B: { title: 'Segment the office', skill: 'Design', scene: { table: [['Device', 'Owner / notes'], ['4 staff laptops', 'Company owned, updated'], ['Office printer', 'Used by staff'], ['Accounting PC', 'Payroll and bank records'], ['2 smart TVs (lobby)', 'Show ads'], ['Security camera', 'No updates since 2022'], ['Customer Wi-Fi', 'Up to 20 phones']] },
        qs: [['Group the devices into segments and explain each group.', 3, 'Main/staff: staff laptops, printer, accounting PC (trusted, need each other). IoT: smart TVs and camera (less trusted, internet only; camera unpatched). Guest: customer phones (untrusted, internet only, client isolation). The accounting PC could even get its own segment.'], ['Write two firewall rules for your design and explain them.', 3, 'For example: deny IoT and guest segments to the staff segment (keeps them away from records); deny all new inbound connections from the internet (default deny). Possibly allow the camera to reach only its recorder.']] },
      C: { title: 'Fix the rules', skill: 'Secure', instr: 'Explain what is wrong and how to fix it.',
        items: [['Rule 1: Deny all inbound. Rule 2: Allow inbound to game console on 3074.', 'Rule 2 will never be used because rule 1 matches first. Put the allow rule above the deny-all rule.'], ['Allow inbound from Any to the file server on all ports.', 'Too open. Remove it; staff should use a VPN, or allow only the needed service from known addresses.'], ['All devices, including guests and cameras, are on one network.', 'Create guest and IoT segments; keep trusted computers on the main network.']] },
      D: [
        { q: 'A laptop at home connecting to a website is which kind of traffic?', a: ['Inbound', 'Outbound', 'Loopback', 'Guest'], c: 1 },
        { q: 'Firewall rules are usually checked in what order?', a: ['Bottom to top, last match wins', 'Top to bottom, first match wins', 'Random order', 'Alphabetical order'], c: 1 },
        { q: 'Which device belongs on an IoT network?', a: ['A parent\'s work laptop', 'A smart thermostat', 'The family printer', 'A file server'], c: 1 },
        { q: 'What is the main security benefit of segmentation?', a: ['Faster downloads', 'It limits how far an attack can spread', 'It removes the need for passwords', 'It gives devices public addresses'], c: 1 }
      ],
      reflect: ['Think about the devices in your home. How would you group them into main, IoT and guest networks? Which device was hardest to decide?', 'Answers vary. Look for groups based on trust and need, and a reason for the hardest choice.'],
      E: { pics: [['🧱 This allows or denies traffic. It is a…', ['firewall', 'modem', 'cable'], 0], ['🏘️ Splitting a network into parts is…', ['segmentation', 'ping', 'DHCP'], 0]],
        bank: ['firewall', 'segmentation', 'inbound', 'guest'], frames: [['A ___ allows or denies traffic.', 'firewall'], ['Visitors use the ___ network.', 'guest'], ['Traffic from the internet into my home is ___.', 'inbound'], ['___ keeps groups of devices apart.', 'segmentation']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
