// AP Networking Classroom Edition · Unit 1: Managing My Connections. All writing is original CyberTeaches content.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat, browser, table, paper, note, log, term ({title, prompt, lines}: lines starting with > are typed
// commands). q/a/items text is raw HTML: write angle brackets only inside scenes or spot lines (those are escaped).
// teacher = removed here. The full lessons (with the teacher kit) are in tools/apnetworking/keys/lessons (git-ignored,
// encrypted copy tools/apnetworking/lessons-src.enc.json). Edit those, then run node tools/lessons-split.js apnetworking.
(function(APN){
APN.lesson({
  id: '1.1', title: 'Troubleshooting My Device', tagline: 'A step-by-step troubleshooting process, diagnostic tools and root causes',
  goal: 'Follow a troubleshooting process, use diagnostic tools to find the root cause of a slow or broken device, and choose the best solution.',
  learn: [
    { h: 'Why a process?', html: `<p>When a laptop is slow, it is tempting to guess: "It must be a virus!" A guess can waste time or even make things worse. Network technicians use a <b>troubleshooting process</b>: a set of steps they follow in order, every time.</p>
      <ol><li><b>Identify the problem.</b> Ask questions. What is happening? When did it start? What changed?</li>
      <li><b>Make a theory</b> of the most likely cause. Start with the simple, common causes.</li>
      <li><b>Test the theory</b> with a diagnostic tool. If the test does not prove it, make a new theory.</li>
      <li><b>Plan and fix.</b> Choose a solution and carry it out.</li>
      <li><b>Verify</b> that it works now, and take steps so it does not happen again.</li>
      <li><b>Document</b> what you found, what you did and the result.</li></ol>`,
      tip: 'Change one thing at a time. If you change three things at once and the problem goes away, you will not know which one fixed it.' },
    { h: 'Symptom or root cause?', html: `<p>A <b>symptom</b> is what the user notices: "My laptop takes five minutes to start." The <b>root cause</b> is the real reason behind it: "Twelve programs start up automatically and fill the memory."</p>
      <p>If you only treat the symptom (restart and hope), the problem comes back. If you fix the root cause, it stays fixed.</p>
      <p>A good first question: <b>is it the device or the network?</b> If every website is slow but programs on the laptop are fast, look at the connection. If the whole laptop is slow, even with Wi-Fi off, look at the device.</p>` },
    { h: 'Diagnostic tools', html: `<p><b>Diagnostic tools</b> give you evidence instead of guesses.</p>
      <ul><li><b>Task Manager</b> (Windows) or <b>Activity Monitor</b> (Mac) shows how busy the <b>CPU</b> (processor) is, how full the <b>memory (RAM)</b> is, and which programs use the most.</li>
      <li><b>Storage settings</b> show how much space is left on the drive. A drive that is almost full slows the whole computer.</li>
      <li><b>ping</b> sends small test messages to another device and shows if it answers and how long it takes (in milliseconds, <b>ms</b>).</li>
      <li>A <b>speed test</b> measures how much data your connection moves per second (<b>Mbps</b>).</li></ul>`,
      scene: { table: [['Task Manager', 'Use'], ['CPU', '97%'], ['Memory (RAM)', '94%'], ['Disk', '12%'], ['Top program', 'PhotoEditorPro (31 tabs open)']] } },
    { h: 'From evidence to a solution', html: `<p>Match the evidence to the cause, then pick the solution that fixes the root cause with the least cost and risk.</p>
      <ul><li><b>Memory almost full</b> with many programs open: close programs, turn off startup apps. If it happens every day, add more RAM.</li>
      <li><b>CPU at 100%</b> from a program you do not know: it may be <b>malware</b>. Run a security scan.</li>
      <li><b>Storage almost full:</b> delete or move big files and uninstall programs you do not use.</li>
      <li><b>Very hot and loud fan:</b> clean the vents and keep the laptop on a hard surface.</li>
      <li><b>Old software:</b> install operating system and driver <b>updates</b>.</li></ul>`,
      scene: { term: { title: 'Command Prompt', lines: ['>ping 192.168.1.1', 'Reply from 192.168.1.1: time=3ms', 'Reply from 192.168.1.1: time=2ms', 'Reply from 192.168.1.1: time=3ms', 'Packets: Sent = 3, Received = 3, Lost = 0'] } },
      tip: 'This ping reaches the home router quickly with no lost packets, so the local connection is fine. If the laptop still feels slow, look inside the device.' }
  ],
  vocab: [['troubleshooting', 'finding and fixing the cause of a problem step by step', 'solución de problemas'],
    ['symptom', 'what the user notices, like slowness or an error message', 'síntoma'],
    ['root cause', 'the real reason a problem happens', 'causa raíz'],
    ['diagnostic tool', 'a program or device that gives evidence about what is wrong', 'herramienta de diagnóstico'],
    ['CPU', 'the processor, the part of a computer that runs instructions', 'CPU (procesador)'],
    ['memory (RAM)', 'short-term working space for programs that are open right now', 'memoria (RAM)'],
    ['storage', 'long-term space for files and programs, like an SSD or hard drive', 'almacenamiento'],
    ['ping', 'a command that checks if another device answers and how long it takes', 'ping'],
    ['document', 'to write down what you found, what you did and the result', 'documentar']],
  frames: ['The symptom is ___, but the root cause is ___.', 'My theory is ___ because the evidence shows ___.', 'I will test my theory with ___.', 'The best solution is ___ because ___.'],
  recap: 'Follow the process: identify, theory, test, plan and fix, verify, document. Use tools like Task Manager, storage settings and ping to find the root cause, not just the symptom, then fix the root cause.',
  challenges: [
    { t: 'order', q: 'Put the steps of the troubleshooting process in order.',
      items: ['Identify the problem by asking questions', 'Make a theory of the most likely cause', 'Test the theory with a diagnostic tool', 'Plan and carry out a fix', 'Verify the device works and prevent it from happening again', 'Document what you found and did'],
      why: 'Technicians first understand the problem, then make and test a theory, fix it, check that it worked, and finally write it all down so the next person can learn from it.' },
    { t: 'sort', q: 'Symptom or root cause? Sort each statement.', bins: ['Symptom (what the user notices)', 'Root cause (why it happens)'],
      items: [['"My laptop takes five minutes to start."', 0], ['Twelve programs open automatically at startup', 1], ['"Videos keep freezing."', 0], ['The drive has only 1 GB of free space left', 1], ['"The fan is really loud."', 0], ['Dust is blocking the air vents', 1]],
      why: 'Symptoms are what a user sees or hears. Root causes explain why. Fixing the root cause is what makes the problem go away for good.' },
    { t: 'mc', scene: { chat: [['Jordan', 'My laptop got super slow yesterday.'], ['Help desk', 'Did anything change around that time?'], ['Jordan', 'I installed a free game and a toolbar it came with.']] },
      q: 'Which step of the troubleshooting process is the help desk working on?', a: ['Identify the problem', 'Verify the fix', 'Document the results', 'Plan and carry out a fix'], c: 0,
      no: { 3: 'Not yet! They are still collecting information. Fixing comes after a theory is tested.' },
      why: 'Asking "what changed?" is part of identifying the problem. The new game and toolbar are an important clue for the theory.' },
    { t: 'mc', scene: { table: [['Task Manager', 'Use'], ['CPU', '18%'], ['Memory (RAM)', '96%'], ['Disk', '9%'], ['Open programs', '3 browsers (64 tabs), music app, 2 chat apps, video editor']] },
      q: 'Based on this evidence, what is the most likely root cause of the slowness?', a: ['The CPU is overloaded', 'Memory (RAM) is almost full because too many programs and tabs are open', 'The Wi-Fi signal is weak', 'The drive is broken'], c: 1,
      no: { 0: 'The CPU is only at 18%, so it has plenty of room. Look for the number that is close to 100%.' },
      why: 'Memory is at 96% with many programs open. When RAM is full, the computer has to swap data to the drive, which is much slower. Closing programs and tabs is the first fix.' },
    { t: 'sort', q: 'Which diagnostic tool would you use to check each thing?', bins: ['Task Manager / Activity Monitor', 'Storage settings', 'ping'],
      items: [['Which program is using the most CPU', 0], ['How full the memory (RAM) is', 0], ['How much free space is left on the drive', 1], ['Whether the router answers', 2], ['Which large files take up the most space', 1], ['How many milliseconds a reply from a website takes', 2]],
      why: 'Task Manager (Windows) or Activity Monitor (Mac) shows CPU and memory use by program. Storage settings show drive space. ping checks if another device answers and how long it takes.' },
    { t: 'mc', scene: { term: { title: 'Command Prompt', lines: ['>ping 192.168.1.1', 'Reply from 192.168.1.1: time=2ms', 'Reply from 192.168.1.1: time=3ms', 'Reply from 192.168.1.1: time=2ms', 'Packets: Sent = 3, Received = 3, Lost = 0'] } },
      q: 'Maya says, "Everything on my laptop is slow, even the calculator, and even with Wi-Fi off." She also ran this ping to her home router. What should she look at next?', a: ['The router, because it is probably broken', 'Her internet provider', 'Inside the device: CPU, memory, storage and startup programs', 'Nothing, the laptop is working fine'], c: 2,
      why: 'The router answers quickly with no lost packets, and the laptop is slow even offline. That points to the device itself, not the network.' },
    { t: 'multi', q: 'A laptop has only 2 GB of free space left on a 256 GB drive, and it is very slow. Which solutions fix this root cause? Choose all that apply.',
      a: ['Move old videos and photos to cloud storage or an external drive', 'Uninstall programs that are no longer used', 'Turn the screen brightness down', 'Empty the recycle bin or trash', 'Change the desktop wallpaper'], c: [0, 1, 3],
      why: 'The root cause is a nearly full drive, so the fix is to free up space: move big files, uninstall unused programs and empty the trash. Brightness and wallpaper do not free space.' },
    { t: 'spot', title: 'Spot the clues', q: 'A student wrote notes about a slow school laptop. Tap every line that is a clue that <b>malware</b> may be the root cause.',
      lines: ['The laptop is two years old.', 'An unknown program called "SysHelperX" uses 85% of the CPU.', 'The student downloaded a "free movie" program last week.', 'The keyboard has a sticky key.', 'Pop-up ads appear even when no browser is open.', 'The battery lasts about six hours.'],
      c: [1, 2, 4], hint: 'Look for unknown programs, risky downloads and strange behavior.',
      why: 'An unknown program using lots of CPU, a risky download right before the problem started, and pop-ups with no browser open are all signs of malware. The next step is a security scan.' },
    { t: 'mc', q: 'A technician thinks a slow laptop has too many startup programs. She turns off the startup programs, cleans the vents and installs updates all at the same time. The laptop is faster. What is the problem with how she worked?',
      a: ['She should have replaced the laptop instead', 'She changed several things at once, so she does not know which change fixed the root cause', 'Updates always make computers slower', 'Nothing, this is the best way to troubleshoot'], c: 1,
      why: 'Change one thing at a time and test after each change. Then you know the real root cause and can document it correctly.' },
    { t: 'mc', q: 'The technician closed extra programs and the laptop is fast again. Which action is part of the <b>verify</b> step?',
      a: ['Writing the fix in the help desk ticket', 'Restarting the laptop and opening the programs the user needs to make sure it stays fast', 'Asking the user what happened when the problem started', 'Buying a new laptop'], c: 1,
      no: { 0: 'Writing it down is the document step, which comes after verifying.' },
      why: 'Verifying means checking that the problem is really fixed for the user\'s normal work, and taking steps so it does not come back.' },
    { t: 'type', q: 'Which command checks whether another device answers and shows how long the reply takes, in milliseconds? Type the command.', ans: ['ping'], ph: 'one word',
      near: ['ipconfig', 'ipconfig shows your own address settings. Which command sends a test message to another device?'], hint: 'It sounds like the sound a submarine sonar makes.',
      why: 'ping sends small test messages to another device and reports each reply time in milliseconds and how many messages were lost.' },
    { t: 'mc', q: 'AP-style: Every morning a student\'s laptop is slow for 10 minutes after it starts, and Task Manager shows memory at 95% during that time. After closing apps it is fine. Which solution best fixes the root cause with the least cost?',
      a: ['Buy a new laptop', 'Turn off programs that do not need to open automatically at startup', 'Restart the laptop three times every morning', 'Turn off the Wi-Fi'], c: 1,
      why: 'The evidence points to many programs opening at startup and filling memory. Turning off unneeded startup programs fixes the root cause for free. A new laptop costs money, and restarting only treats the symptom.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following is the first step of a troubleshooting process?","a":["Replace the device","Identify the problem by asking questions and collecting information","Document the solution","Install all available updates"],"c":1},
    {"q":"Task Manager shows CPU 20%, memory 30%, and 2 GB free of a 256 GB drive. What is the most likely cause of slowness?","a":["The CPU is overloaded","Memory is full","The drive is almost full","The Wi-Fi is weak"],"c":2},
    {"q":"A ping to the home router gets 4 replies in 2 to 3 ms with 0 lost. What does this show?","a":["The router is not reachable","The local network connection is working well","The laptop has malware","The drive is full"],"c":1},
    {"q":"Why should a technician change only one thing at a time while troubleshooting?","a":["It is faster to change many things","So they know which change fixed the root cause","Because tools only allow one change","So the user does not notice"],"c":1}
  ] } }
});
APN.lesson({
  id: '1.2', title: 'Getting the Most Out of My Wi-Fi', tagline: 'Connecting securely, and finding what slows a connection down',
  goal: 'Connect a device to wireless securely, measure speed and reliability, and find the bottleneck that slows a connection down.',
  learn: [
    { h: 'Joining Wi-Fi safely', html: `<p>A Wi-Fi network has a name called the <b>SSID</b>. Before you join, check three things:</p>
      <ul><li><b>Is it the real network?</b> Attackers can set up a fake hotspot with a name like "Airport_Free_WiFi" to watch your traffic. This is called an <b>evil twin</b>. Ask staff for the exact name.</li>
      <li><b>Is it encrypted?</b> Networks with <b>WPA2</b> or <b>WPA3</b> scramble the data in the air. <b>WPA3</b> is the newest and strongest. An <b>open</b> network has no password and no encryption, so others nearby may see what you send.</li>
      <li><b>Do you need extra protection?</b> On public Wi-Fi, use websites with <b>HTTPS</b> (the lock in the address bar) or a <b>VPN</b>, which sends your traffic through an encrypted tunnel.</li></ul>`,
      scene: { table: [['Network (SSID)', 'Security', 'Signal'], ['CoffeeHouse-Guest', 'WPA2 (password on the menu)', '▂▄▆█'], ['Free_Fast_WiFi', 'Open (no password)', '▂▄▆█'], ['CoffeeHouse-Staff', 'WPA3', '▂▄▆_']] },
      tip: 'A strong signal does not mean a safe network. "Free_Fast_WiFi" has full bars but no encryption, and nobody at the café set it up.' },
    { h: 'Speed, delay and signal', html: `<p>Three numbers tell you how good a connection is:</p>
      <ul><li><b>Bandwidth</b> (speed): how much data moves each second, measured in <b>Mbps</b> (megabits per second). Higher is better for streaming and downloads.</li>
      <li><b>Latency</b> (delay): how long a message takes to get there and back, measured in <b>ms</b>. Lower is better for video calls and games.</li>
      <li><b>Signal strength:</b> the bars, or a number like <b>-50 dBm</b>. Closer to 0 is stronger: -50 is great, -80 is weak.</li></ul>
      <p>A <b>speed test</b> website measures download speed, upload speed and latency.</p>` },
    { h: 'What weakens Wi-Fi?', html: `<p>Wi-Fi is radio. The signal gets weaker with:</p>
      <ul><li><b>Distance</b> from the router or <b>wireless access point (WAP)</b>.</li>
      <li><b>Obstacles</b> like thick walls, metal, floors and water (even fish tanks).</li>
      <li><b>Interference</b> from other devices on the same radio frequencies, like microwaves, baby monitors and neighbors' networks.</li>
      <li><b>Congestion:</b> many devices sharing the same network at once.</li></ul>
      <p>Most routers use two <b>bands</b>. <b>2.4 GHz</b> reaches farther and goes through walls better but is slower and more crowded. <b>5 GHz</b> is faster but has a shorter range.</p>` },
    { h: 'Find the bottleneck', html: `<p>A <b>bottleneck</b> is the slowest part of the path. Data can only go as fast as the slowest link. Test each part:</p>
      <ol><li><b>The device:</b> is it slow even offline? (Lesson 1.1)</li>
      <li><b>The Wi-Fi:</b> is it fast next to the router but slow far away? Move closer, switch bands, or use an <b>Ethernet cable</b>, which is the most reliable.</li>
      <li><b>The internet plan:</b> if even a wired connection right at the router is slow, the problem is the internet service, or too many people sharing it.</li></ol>`,
      scene: { table: [['Speed test', 'Next to router', 'Back bedroom'], ['Download', '310 Mbps', '18 Mbps'], ['Latency', '9 ms', '64 ms'], ['Signal', '-42 dBm', '-79 dBm']] },
      tip: 'Same internet plan, same laptop, very different results. The weak point here is the Wi-Fi signal in the back bedroom.' }
  ],
  vocab: [['SSID', 'the name of a Wi-Fi network', 'SSID (nombre de la red)'],
    ['encryption', 'scrambling data so only the right device can read it', 'cifrado'],
    ['WPA3', 'the newest and strongest Wi-Fi security standard', 'WPA3'],
    ['evil twin', 'a fake Wi-Fi hotspot that copies a real network\'s name', 'gemelo malvado (red falsa)'],
    ['VPN', 'a service that sends your traffic through an encrypted tunnel', 'VPN (red privada virtual)'],
    ['bandwidth', 'how much data a connection moves each second, in Mbps', 'ancho de banda'],
    ['latency', 'the delay for data to travel there and back, in ms', 'latencia'],
    ['interference', 'other signals or obstacles that weaken a wireless signal', 'interferencia'],
    ['bottleneck', 'the slowest part of a path that limits the whole speed', 'cuello de botella']],
  frames: ['I would join ___ because it uses ___.', 'The bandwidth is ___ and the latency is ___.', 'The bottleneck is ___ because ___.', 'To improve the signal, I would ___.'],
  recap: 'Join only the real network, with WPA2 or WPA3, and use HTTPS or a VPN on public Wi-Fi. Measure bandwidth (Mbps), latency (ms) and signal. Distance, walls, interference and crowding weaken Wi-Fi. Test device, Wi-Fi and internet plan to find the bottleneck.',
  challenges: [
    { t: 'mc', scene: { table: [['Network (SSID)', 'Security'], ['Library-Public', 'WPA2 (password at the front desk)'], ['Library_FREE', 'Open (no password)'], ['Galaxy-Phone-88', 'WPA2']] },
      q: 'You are at the public library. The librarian says the network is "Library-Public." Which should you join?', a: ['Library_FREE, because it does not need a password', 'Library-Public, because it is the real network and it is encrypted', 'Galaxy-Phone-88, because it has security', 'Any of them, they are all the same'], c: 1,
      no: { 0: 'An open network with a similar name could be an evil twin, and it has no encryption.', 2: 'That is somebody\'s phone hotspot, not the library\'s network.' },
      why: 'Join the network the staff named, and prefer one with encryption. A look-alike open network may be a fake hotspot set up to watch traffic.' },
    { t: 'sort', q: 'Safer or riskier? Sort each Wi-Fi choice.', bins: ['Safer', 'Riskier'],
      items: [['Joining a WPA3 network at home', 0], ['Logging in to your bank on an open café network with no VPN', 1], ['Asking hotel staff for the exact network name', 0], ['Joining "Free Airport WiFi!!" because it has full bars', 1], ['Using a VPN on public Wi-Fi', 0], ['Letting your laptop auto-join any open network', 1]],
      why: 'Encrypted networks, confirming the real name and using a VPN lower the risk. Open look-alike networks and auto-joining any network make it easy for an attacker to see or redirect your traffic.' },
    { t: 'sort', q: 'Which measurement is it?', bins: ['Bandwidth', 'Latency', 'Signal strength'],
      items: [['250 Mbps download', 0], ['12 ms ping time', 1], ['-58 dBm', 2], ['Video call has a 2-second delay', 1], ['A movie downloads in 30 seconds', 0], ['Only one bar of Wi-Fi in the garage', 2]],
      why: 'Bandwidth is the amount of data per second (Mbps). Latency is delay (ms). Signal strength is how strong the radio signal is (bars or dBm).' },
    { t: 'mc', q: 'Which signal reading is the <b>strongest</b>?', a: ['-85 dBm', '-72 dBm', '-60 dBm', '-45 dBm'], c: 3,
      no: { 0: 'Careful: these are negative numbers. -85 is the farthest from 0, so it is the weakest.' },
      why: 'Wi-Fi signal in dBm is a negative number. The closer it is to 0, the stronger the signal, so -45 dBm is the strongest.' },
    { t: 'multi', q: 'A student\'s Wi-Fi is weak in their bedroom. Which could be causing it? Choose all that apply.',
      a: ['The router is in the basement at the other end of the house', 'A microwave between the router and the bedroom is running', 'A thick brick wall and a large fish tank are in the way', 'The laptop screen brightness is high', 'Eight family members are streaming video at the same time', 'The laptop has a blue case'], c: [0, 1, 2, 4],
      why: 'Distance, interference (the microwave), obstacles like brick and water, and congestion all weaken or slow Wi-Fi. Screen brightness and case color do not affect the signal.' },
    { t: 'mc', q: 'A gamer sits far from the router behind two walls and needs the most reliable, lowest-latency connection. What is the best choice?',
      a: ['Switch to the 5 GHz band', 'Run an Ethernet cable from the router to the computer', 'Join a neighbor\'s open network', 'Turn the computer off and on'], c: 1,
      no: { 0: '5 GHz is faster up close but has a shorter range and goes through walls poorly, so it may be worse here.' },
      why: 'A wired Ethernet connection is not affected by distance, walls or radio interference, so it gives the most reliable connection and the lowest latency.' },
    { t: 'sort', q: '2.4 GHz or 5 GHz? Sort each feature.', bins: ['2.4 GHz band', '5 GHz band'],
      items: [['Reaches farther', 0], ['Faster speeds up close', 1], ['Goes through walls better', 0], ['Shorter range', 1], ['More crowded, shared with microwaves and many older devices', 0]],
      why: 'The 2.4 GHz band has longer range and goes through walls better, but it is slower and more crowded. The 5 GHz band is faster but has a shorter range.' },
    { t: 'mc', scene: { table: [['Speed test', 'Laptop, next to router', 'Laptop, back bedroom'], ['Download', '295 Mbps', '14 Mbps'], ['Latency', '8 ms', '71 ms'], ['Signal', '-40 dBm', '-81 dBm']] },
      q: 'Where is the bottleneck?', a: ['The internet plan is too slow', 'The laptop is too old', 'The Wi-Fi signal in the back bedroom is too weak', 'The website used for the test is down'], c: 2,
      why: 'Next to the router, the same laptop on the same plan is fast. Only the far room is slow, and its signal is weak (-81 dBm), so the wireless signal is the bottleneck.' },
    { t: 'mc', scene: { table: [['Speed test', 'Desktop on Ethernet, at router'], ['Download', '9 Mbps'], ['Upload', '1 Mbps'], ['Latency', '48 ms'], ['Internet plan', '"Up to 10 Mbps"']] },
      q: 'A family says streaming keeps buffering. The test was run on a wired computer right at the router. What is the most likely bottleneck?', a: ['Wi-Fi interference', 'The internet plan itself is slow', 'The desktop needs more RAM', 'The Ethernet cable is too short'], c: 1,
      why: 'A wired connection at the router removes Wi-Fi problems. The test matches the plan\'s "up to 10 Mbps," so the internet service is the limit. Upgrading the plan, or fewer devices streaming at once, would help.' },
    { t: 'order', q: 'Put these checks in a sensible order to find why a laptop\'s internet feels slow.',
      items: ['Check if the laptop itself is slow even with Wi-Fi off', 'Run a speed test from where the laptop normally sits', 'Run a speed test right next to the router', 'Run a speed test on a wired connection at the router', 'Compare the results to find the slowest link'],
      why: 'Start with the device, then test the Wi-Fi where the user works, then up close, then wired. Each step removes one possible cause until the slowest link, the bottleneck, is left.' },
    { t: 'type', q: 'What is the name of a Wi-Fi network called? Type the four-letter abbreviation.', ans: ['ssid'], ph: '4 letters',
      hint: 'It starts with S and ends with ID (service set identifier).',
      why: 'The SSID (service set identifier) is the name of a Wi-Fi network that you see in the list of networks.' },
    { t: 'mc', q: 'AP-style: A student on hotel Wi-Fi sees two networks, "GrandHotel" (WPA2, password from the front desk) and "GrandHotel-Free" (open). They need to check their school email. Which choice best protects their data?',
      a: ['Join GrandHotel-Free, since it does not need a password', 'Confirm the network name with the front desk, join GrandHotel, and use a VPN or HTTPS sites', 'Join whichever has more bars', 'Turn off the laptop\'s firewall to connect faster'], c: 1,
      why: 'Confirming the real network avoids an evil twin, WPA2 encrypts the wireless link, and a VPN or HTTPS adds encryption all the way to the website.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which Wi-Fi security option gives the strongest protection?","a":["Open (no password)","WEP","WPA2","WPA3"],"c":3},
    {"q":"A connection has high bandwidth but high latency. Which activity will most likely have problems?","a":["Downloading a large file overnight","A live video call","Reading a saved document","Printing a page"],"c":1},
    {"q":"A laptop gets 300 Mbps next to the router but 10 Mbps two rooms away. What is the most likely bottleneck?","a":["The internet plan","The wireless signal in the far room","The laptop's CPU","The website"],"c":1},
    {"q":"Why is an open network with the same name as a real café network risky?","a":["It is always slower","It could be an evil twin, and its traffic is not encrypted","It uses too much battery","It only works on 5 GHz"],"c":1}
  ] } }
});
APN.lesson({
  id: '1.3', title: 'Threats to My Device', tagline: 'Digital and physical attacks, their impacts, and the controls that stop them',
  goal: 'Describe digital and physical attacks on a personal device, explain their impacts, and match each threat to a security control that reduces it.',
  learn: [
    { h: 'Digital attacks', html: `<p>Attackers go after your device and accounts through software and messages:</p>
      <ul><li><b>Phishing:</b> a fake message (email, text, chat) that tricks you into clicking a link, giving a password or opening a file.</li>
      <li><b>Malware:</b> harmful software. Kinds include a <b>virus</b> (attaches to files and spreads when they run), a <b>worm</b> (spreads by itself across a network), a <b>trojan</b> (pretends to be a useful program), <b>spyware</b> (secretly watches what you do) and <b>ransomware</b> (locks your files and demands payment).</li></ul>`,
      scene: { sms: { from: '+1 (555) 013-2291', body: 'DeliverNow: Your package is on hold. Pay a $1.99 fee in 2 hours or it will be returned: delivernow-help.co/pay' } },
      tip: 'Clues: an unexpected message, pressure to act fast, a small payment, and a link that is not the company\'s real website.' },
    { h: 'Physical attacks', html: `<p>Some attacks need the attacker to be near you or your device:</p>
      <ul><li><b>Shoulder surfing:</b> watching your screen or keyboard to see a password or PIN.</li>
      <li><b>Theft or loss:</b> a stolen laptop or phone with no lock gives away everything on it.</li>
      <li><b>Unattended device:</b> leaving a laptop unlocked lets anyone read or send messages as you.</li>
      <li><b>Malicious USB:</b> a "lost" flash drive or a public charging port can carry malware.</li></ul>` },
    { h: 'What is the impact?', html: `<p>The <b>impact</b> is the harm an attack causes. Think about:</p>
      <ul><li><b>Data:</b> files deleted, locked or stolen (photos, schoolwork).</li>
      <li><b>Accounts:</b> someone logs in as you and messages your friends.</li>
      <li><b>Privacy:</b> personal information is shared or sold.</li>
      <li><b>Money:</b> stolen payment information or a ransom demand.</li>
      <li><b>Availability:</b> the device or files cannot be used when you need them.</li></ul>` },
    { h: 'Security controls', html: `<p>A <b>security control</b> is anything that lowers a risk. Match the control to the threat:</p>
      <ul><li><b>Phishing:</b> check the sender and link, go to the real site yourself, report the message.</li>
      <li><b>Malware:</b> antivirus or anti-malware software, <b>updates</b>, install apps only from trusted stores.</li>
      <li><b>Ransomware:</b> regular <b>backups</b> so you can restore files without paying.</li>
      <li><b>Shoulder surfing:</b> a privacy screen, shield the keypad, be aware of who is nearby.</li>
      <li><b>Theft and unattended devices:</b> a screen lock that turns on quickly, a cable lock, and "find my device".</li>
      <li><b>Malicious USB:</b> never plug in unknown drives; use your own charger or a data blocker.</li></ul>`,
      tip: 'No single control stops everything. Using several layers of controls is called defense in depth.' }
  ],
  vocab: [['threat', 'something that could cause harm to a device or its data', 'amenaza'],
    ['phishing', 'a fake message that tricks you into giving information or clicking a link', 'suplantación de identidad (phishing)'],
    ['malware', 'harmful software, like a virus, worm, trojan, spyware or ransomware', 'software malicioso'],
    ['ransomware', 'malware that locks files and demands payment', 'secuestro de datos (ransomware)'],
    ['shoulder surfing', 'watching someone\'s screen or keyboard to steal information', 'mirar por encima del hombro'],
    ['impact', 'the harm an attack causes', 'impacto'],
    ['security control', 'something that lowers a risk, like a screen lock or antivirus', 'control de seguridad'],
    ['backup', 'an extra copy of files kept somewhere else', 'copia de seguridad']],
  frames: ['This is a ___ attack because ___.', 'The impact could be ___.', 'A control that reduces this threat is ___.', 'I know the message is phishing because ___.'],
  recap: 'Digital attacks (phishing and malware such as viruses, worms, trojans, spyware and ransomware) and physical attacks (shoulder surfing, theft, unattended devices, malicious USB) can harm data, accounts, privacy, money and availability. Match each threat to controls, and layer them.',
  challenges: [
    { t: 'sort', q: 'Digital or physical attack? Sort each one.', bins: ['Digital attack', 'Physical attack'],
      items: [['A fake email asks you to "confirm" your school password', 0], ['Someone watches you type your phone PIN on the bus', 1], ['A program you downloaded secretly records your keystrokes', 0], ['A laptop is stolen from a car', 1], ['A text with a fake delivery link', 0], ['A classmate reads your messages on your unlocked laptop', 1]],
      why: 'Digital attacks come through software and messages. Physical attacks need someone near you or your device.' },
    { t: 'spot', title: 'Spot the phishing clues', q: 'Tap every line that is a clue this email is <b>phishing</b>.',
      lines: ['From: StreamFlix Billing <billing@streamflix-accounts-help.net>', 'Subject: URGENT: Your account will be deleted TODAY', 'Hi Customer,', 'We could not process your payment. Update your card within 1 hour.', 'Click here: streamflix-accounts-help.net/update', 'Thanks for watching!'],
      c: [0, 1, 3, 4], hint: 'Look for a strange sender address, urgency, a generic greeting and a link that is not the real site.',
      why: 'The sender and link use a look-alike domain, the subject and body pressure you to act fast, and it asks for card details. A real company would let you log in on its own site.' },
    { t: 'sort', q: 'Match each kind of malware to what it does.', bins: ['Ransomware', 'Spyware', 'Trojan'],
      items: [['Locks your photos and demands payment to unlock them', 0], ['Secretly records which websites you visit', 1], ['Looks like a free game but installs harmful code', 2], ['Shows a countdown: "Pay in 48 hours or lose your files"', 0], ['Sends your keystrokes to an attacker', 1], ['A "free PDF converter" that opens a back door', 2]],
      why: 'Ransomware locks data for money. Spyware watches what you do. A trojan pretends to be useful software to get installed.' },
    { t: 'mc', q: 'A program spreads by itself from computer to computer across a school network, without anyone opening a file. What kind of malware is it?',
      a: ['A worm', 'A trojan', 'Spyware', 'A phishing email'], c: 0,
      no: { 1: 'A trojan needs someone to install it because it looks useful. This one spreads on its own.' },
      why: 'A worm copies itself across a network on its own. A virus needs an infected file to be run.' },
    { t: 'mc', scene: { note: 'In the school library, Ava types her password to log in.\nA student behind her is watching the keyboard closely.' },
      q: 'Which control best reduces this threat?', a: ['Installing antivirus software', 'Making a backup of her files', 'Shielding the keyboard and being aware of who is behind her', 'Using a faster Wi-Fi network'], c: 2,
      why: 'This is shoulder surfing, a physical threat. Covering the keyboard, using a privacy screen and checking who is nearby lower the risk. Antivirus and backups protect against other threats.' },
    { t: 'sort', q: 'Which impact is it?', bins: ['Data loss', 'Account taken over', 'Privacy', 'Money'],
      items: [['Ransomware locks a student\'s project files for good', 0], ['Your friends get strange messages "from you"', 1], ['Your home address and photos get posted online', 2], ['A stolen card number is used to buy gift cards', 3]],
      why: 'Attacks can destroy or lock data, let someone use your accounts, expose private information, or cost money. Naming the impact helps you choose the right control.' },
    { t: 'multi', q: 'Ransomware locked every file on Leo\'s laptop. Which controls would have helped him <b>recover without paying</b> or prevented it? Choose all that apply.',
      a: ['A recent backup on an external drive or cloud service', 'Keeping the operating system and apps updated', 'Not opening unexpected attachments', 'A brighter screen', 'Running anti-malware software', 'Turning up the volume'], c: [0, 1, 2, 4],
      why: 'A backup lets you restore files without paying. Updates, anti-malware and care with attachments help stop ransomware from getting in. Screen brightness and volume do nothing for security.' },
    { t: 'mc', scene: { note: 'In the parking lot, Jay finds a USB drive labeled "Senior Grades - CONFIDENTIAL".' },
      q: 'What should Jay do?', a: ['Plug it into a school computer to find the owner', 'Plug it into his own laptop to see what is on it', 'Not plug it in, and give it to the school office or IT staff', 'Copy the files to his phone'], c: 2,
      why: 'Attackers leave "lost" drives with tempting labels so someone will plug them in and run malware. Hand unknown drives to IT staff instead of plugging them in.' },
    { t: 'sort', q: 'Match each threat to the best control.', bins: ['Screen lock + find my device', 'Backups', 'Check the link, go to the real site'],
      items: [['Phone left on a cafeteria table', 0], ['Ransomware', 1], ['Email says "Reset your password here"', 2], ['Laptop stolen from a backpack', 0], ['Hard drive suddenly fails', 1], ['Text says your bank account is frozen, with a link', 2]],
      why: 'A quick screen lock and "find my device" protect a lost or stolen device. Backups protect against ransomware and failed drives. For phishing, never trust the link: go to the real website yourself.' },
    { t: 'type', q: 'What is the word for watching someone\'s screen or keyboard to steal a password or PIN? (two words)', ans: ['shoulder surfing', 'shoulder-surfing', 'shouldersurfing'], ph: 'two words',
      hint: 'You look over someone\'s ___.',
      why: 'Shoulder surfing means watching a screen or keypad to steal information. A privacy screen and awareness help stop it.' },
    { t: 'mc', q: 'Why do security experts recommend using several controls together, like a screen lock, updates, anti-malware and backups?',
      a: ['Because one control can fail, and layers still protect the device', 'Because it makes the device faster', 'Because one control is against the law', 'Because more controls means no updates are needed'], c: 0,
      why: 'This is defense in depth: if one control fails or is bypassed, the others still reduce the risk.' },
    { t: 'mc', q: 'AP-style: A student gets a text: "Your school account will be locked in 30 minutes. Log in here to keep it: school-login-verify.co". Which is the best response?',
      a: ['Tap the link quickly before the account locks', 'Reply STOP to the message', 'Do not tap the link; go to the school\'s real login page yourself and report the text to IT', 'Forward it to friends to warn them, with the link'], c: 2,
      why: 'Urgency and a look-alike link are signs of phishing. Going to the real site yourself checks the claim safely, and reporting it helps protect others.' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which type of malware locks a user's files and demands payment?","a":["Spyware","Ransomware","A worm","Adware"],"c":1},
    {"q":"Which is an example of a physical attack?","a":["A phishing email","A worm spreading across a network","Shoulder surfing at an ATM","A fake app"],"c":2},
    {"q":"Which control best protects against losing files to ransomware?","a":["A privacy screen","Regular backups stored separately","A stronger Wi-Fi signal","A longer screen timeout"],"c":1},
    {"q":"A message creates urgency and links to a look-alike website. This is most likely…","a":["A software update","Phishing","A backup","A firewall alert"],"c":1}
  ] } }
});
APN.lesson({
  id: '1.4', title: 'Securing My Device', tagline: 'Strong passwords, multifactor authentication, device and wireless security',
  goal: 'Create strong passwords, explain multifactor authentication, and choose settings that secure a device, its accounts and its wireless connections.',
  learn: [
    { h: 'Strong passwords', html: `<p>Attackers use programs that try millions of guesses, and lists of passwords stolen from other websites. A strong password is:</p>
      <ul><li><b>Long:</b> at least 12 to 16 characters. Length matters most.</li>
      <li><b>Hard to guess:</b> no names, birthdays, pet names or "password123".</li>
      <li><b>Unique:</b> a different password for every account, so one leak does not unlock everything.</li></ul>
      <p>A <b>passphrase</b> of several random words, like <b>Cactus-Lantern-River-42</b>, is long and easy to remember. A <b>password manager</b> creates and stores strong, unique passwords for you.</p>`,
      scene: { table: [['Password', 'Problem'], ['maria2011', 'Short, uses a name and a year'], ['Password!', 'One of the most common passwords'], ['Tr0ub!e', 'Too short, even with symbols'], ['Cactus-Lantern-River-42', 'Strong: long, random words']] } },
    { h: 'Multifactor authentication (MFA)', html: `<p><b>Authentication</b> proves you are who you say you are. <b>Multifactor authentication (MFA)</b> asks for two or more different kinds of proof:</p>
      <ul><li><b>Something you know:</b> a password or PIN.</li>
      <li><b>Something you have:</b> your phone with an authenticator app, a code by text, or a security key.</li>
      <li><b>Something you are:</b> a fingerprint or face scan.</li></ul>
      <p>With MFA, a stolen password alone is not enough to get into your account. A password plus a PIN is <b>not</b> MFA, because both are things you know.</p>`,
      tip: 'Never share an MFA code. If someone asks you for the code that was just sent to your phone, it is an attack.' },
    { h: 'Securing the device and accounts', html: `<ul><li><b>Updates:</b> install operating system and app updates; many fix security holes.</li>
      <li><b>Screen lock:</b> a PIN, password or biometric, with a short auto-lock time.</li>
      <li><b>Encryption:</b> turn on device encryption so a stolen drive cannot be read.</li>
      <li><b>Find my device:</b> locate, lock or erase a lost device.</li>
      <li><b>Standard user account:</b> use a regular account for daily work, not an administrator account. This is the idea of <b>least privilege</b>.</li>
      <li><b>App permissions:</b> give apps only the access they need (a flashlight app does not need your contacts).</li></ul>` },
    { h: 'Wireless security on my device', html: `<ul><li>Turn off <b>auto-join</b> for open networks, and <b>forget</b> networks you no longer use.</li>
      <li>Turn off <b>Bluetooth</b> and <b>AirDrop or nearby sharing</b> when you are not using them, or limit them to contacts.</li>
      <li>At home, the router should use <b>WPA3</b> (or WPA2) with a strong Wi-Fi password, and its <b>default admin password</b> should be changed.</li>
      <li>Use a <b>VPN</b> on public Wi-Fi.</li></ul>`,
      scene: { table: [['Setting', 'Before', 'After'], ['Auto-join open networks', 'On', 'Off'], ['Bluetooth', 'On, visible to everyone', 'Off when not in use'], ['Router admin password', 'admin', 'Changed to a long passphrase'], ['Wi-Fi security', 'WPA2', 'WPA3']] } }
  ],
  vocab: [['passphrase', 'a long password made of several words', 'frase de contraseña'],
    ['password manager', 'an app that creates and stores strong, unique passwords', 'gestor de contraseñas'],
    ['authentication', 'proving you are who you say you are', 'autenticación'],
    ['multifactor authentication (MFA)', 'logging in with two or more different kinds of proof', 'autenticación multifactor'],
    ['biometric', 'proof based on your body, like a fingerprint or face', 'biométrico'],
    ['update', 'a new version of software that often fixes security problems', 'actualización'],
    ['encryption', 'scrambling data so only someone with the key can read it', 'cifrado'],
    ['least privilege', 'giving users and apps only the access they need', 'privilegio mínimo']],
  frames: ['A strong password is ___ and ___.', 'This is MFA because it uses something you ___ and something you ___.', 'I would change the setting ___ to ___ because ___.', 'An app should only get access to ___.'],
  recap: 'Use long, unique passwords or passphrases (a password manager helps) and turn on MFA with two different kinds of factors. Keep devices updated, locked and encrypted, use a standard account and limit app permissions. Turn off auto-join and unused Bluetooth, and secure the home router with WPA3 and a new admin password.',
  challenges: [
    { t: 'order', q: 'Order these passwords from <b>weakest</b> (top) to <b>strongest</b> (bottom).',
      items: ['password', 'Jake2010', 'Bl#2kq9', 'maple-orbit-tuesday', 'Cactus-Lantern-River-Snow-42'],
      why: 'A very common word is weakest, then a name and year, then a short password with symbols. Long passphrases of random words are strongest, and more words make it even stronger. Length matters most.' },
    { t: 'mc', q: 'Mia uses the same strong password for her email, gaming and school accounts. A gaming site gets hacked and its passwords leak. What is the biggest risk?',
      a: ['Her gaming scores are reset', 'Attackers can try the same password on her email and school accounts', 'Her password becomes weaker', 'There is no risk because the password is strong'], c: 1,
      why: 'Attackers try leaked passwords on other sites. Unique passwords for every account stop one leak from unlocking everything. A password manager makes this easy.' },
    { t: 'sort', q: 'Which kind of factor is it?', bins: ['Something you know', 'Something you have', 'Something you are'],
      items: [['A password', 0], ['A code from an authenticator app on your phone', 1], ['A fingerprint', 2], ['A PIN', 0], ['A security key you plug in', 1], ['A face scan', 2]],
      why: 'Passwords and PINs are things you know. Phones, apps and security keys are things you have. Fingerprints and faces are things you are.' },
    { t: 'multi', q: 'Which logins use <b>multifactor authentication</b>? Choose all that apply.',
      a: ['A password, then a code sent to your phone', 'A password, then a security question about your first pet', 'A fingerprint, then a PIN', 'A password only, but a very long one', 'A security key, then a password'], c: [0, 2, 4],
      why: 'MFA needs two different kinds of factors. A password plus a security question are both things you know, so that is not MFA. A long password alone is still one factor.' },
    { t: 'mc', scene: { sms: { from: 'Unknown number', body: 'Hi, this is the school help desk. We sent a 6-digit code to your phone to fix your account. Please reply with the code.' } },
      q: 'What should the student do?', a: ['Reply with the code so the help desk can fix the account', 'Never share the code; contact the real help desk and change the password', 'Reply with only half of the code', 'Ignore it and keep using the same password'], c: 1,
      why: 'An MFA code proves it is you. Someone asking for it is trying to log in as you, which means they probably already have the password. Never share codes, and change the password.' },
    { t: 'sort', q: 'Does it make the device more secure or less secure?', bins: ['More secure', 'Less secure'],
      items: [['Turning on automatic updates', 0], ['Setting the screen to lock after 1 minute', 0], ['Using the administrator account for everyday web browsing', 1], ['Turning on device encryption', 0], ['Clicking "Remind me later" on security updates for months', 1], ['Turning off the screen lock because it is annoying', 1]],
      why: 'Updates, a quick screen lock and encryption all protect the device. Browsing as an administrator gives malware more power, and skipping updates or the screen lock leaves holes open.' },
    { t: 'mc', q: 'A free flashlight app asks for access to your contacts, location and microphone. What is the best choice?',
      a: ['Allow everything so the app works', 'Deny those permissions, or pick a different app, since a flashlight does not need them', 'Allow only the microphone', 'Turn off updates for the app'], c: 1,
      why: 'Apps should get only the access they need (least privilege). A flashlight needs none of those, so asking for them is a warning sign.' },
    { t: 'spot', title: 'Find the risky settings', q: 'A student\'s phone settings are listed. Tap every setting that is a <b>security risk</b>.',
      lines: ['Screen lock: 6-digit PIN, locks after 30 seconds', 'Auto-join open Wi-Fi networks: On', 'Software updates: install automatically', 'Bluetooth: On and visible to everyone, all the time', 'Find my device: On', 'Admin password on home router: still "admin"'],
      c: [1, 3, 5], hint: 'Look for settings that let strangers connect or that were never changed from the default.',
      why: 'Auto-joining open networks can connect you to an evil twin, an always-visible Bluetooth connection lets strangers try to connect, and a default router password is easy to guess. The other settings are good.' },
    { t: 'mc', q: 'Why should you change the default admin password on a home router?',
      a: ['It makes the Wi-Fi faster', 'Default passwords are published online, so anyone nearby could log in and change your settings', 'The router stops working after a year if you do not', 'It turns on WPA3 automatically'], c: 1,
      why: 'Default admin passwords like "admin" are listed in manuals and online. An attacker who logs in could change your Wi-Fi settings or send your traffic somewhere else.' },
    { t: 'sort', q: 'Match each problem to the best control.', bins: ['MFA', 'Device encryption', 'Password manager'],
      items: [['A stolen password should not be enough to log in', 0], ['A thief removes the drive from a stolen laptop to read the files', 1], ['You have 40 accounts and cannot remember 40 unique passwords', 2], ['Someone guesses your email password', 0], ['A lost phone should not reveal your photos', 1], ['You keep reusing one password because it is easy', 2]],
      why: 'MFA stops a stolen or guessed password from being enough. Encryption keeps data on a stolen device unreadable. A password manager creates and remembers unique passwords for you.' },
    { t: 'type', q: 'What is the abbreviation for logging in with two or more different kinds of proof, like a password and a phone code?', ans: ['mfa', '2fa'], ph: '3 letters',
      hint: 'Multi-factor authentication.',
      why: 'MFA (multifactor authentication) uses at least two different kinds of factors, such as something you know and something you have. 2FA is MFA with exactly two factors.' },
    { t: 'mc', q: 'AP-style: A student\'s laptop holds school projects and saved logins. It goes to school, the library and coffee shops. Which set of controls best protects it?',
      a: ['A desktop wallpaper of a lock and a louder speaker', 'A strong screen lock with a short timeout, device encryption, automatic updates, MFA on accounts, and no auto-join for open Wi-Fi', 'Leaving Bluetooth visible so friends can share files', 'Using the same password for everything so it is easy to remember'], c: 1,
      why: 'Layered controls protect the device if it is lost or stolen (lock, encryption), close security holes (updates), protect accounts (MFA) and avoid risky networks (no auto-join).' }
  ],
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which password is strongest?","a":["Summer2024!","P@55w0rd","orbit-maple-canyon-violet-31","abc123XYZ"],"c":2},
    {"q":"Which combination is an example of multifactor authentication?","a":["A password and a PIN","A password and a code from a phone app","Two different passwords","A security question and a password"],"c":1},
    {"q":"Why should a user browse the web with a standard account instead of an administrator account?","a":["Standard accounts load pages faster","If malware runs, it has fewer permissions to change the system","Administrator accounts cannot use the internet","Standard accounts do not need passwords"],"c":1},
    {"q":"Which setting best protects the files on a laptop that is stolen and has its drive removed?","a":["A brighter screen","Device encryption","Bluetooth turned on","A longer Wi-Fi password"],"c":1}
  ] } }
});
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
