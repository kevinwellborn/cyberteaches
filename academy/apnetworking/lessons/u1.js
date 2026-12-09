// AP Networking Classroom Edition · Unit 1: Managing My Connections. All writing is original CyberTeaches content.
// Challenge types: mc (c = right index, no = {index: feedback}), multi (c = right indexes), sort (bins + items [text, bin]),
// order (items in the right order), spot (lines + c = clue lines), type (ans = accepted answers, 're:' = regex).
// Scenes: email, sms, chat, browser, table, paper, note, log, term ({title, prompt, lines}: lines starting with > are typed
// commands). q/a/items text is raw HTML: write angle brackets only inside scenes or spot lines (those are escaped).
// teacher = the lesson plan, slides and classwork built by tools/teacher-resources/apnetworking-build.js.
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
  teacher: {
    overview: 'Students learn the troubleshooting process network technicians use for every problem: identify the problem, make a theory, test it, plan and fix, verify, and document. They tell symptoms apart from root causes, decide whether a problem is in the device or the network, and read evidence from diagnostic tools (Task Manager or Activity Monitor, storage settings, ping, speed tests) to find the root cause of a slow device and choose the best solution. This lesson sets up the troubleshooting routine students will use all year, including in the first unit lab.',
    objectives: ['List and order the steps of a troubleshooting process.', 'Tell the difference between a symptom and a root cause.', 'Choose the right diagnostic tool (Task Manager or Activity Monitor, storage settings, ping) to collect evidence.',
      'Use evidence such as CPU, memory and storage readings to find the most likely root cause of a slow device.', 'Choose and justify a solution that fixes the root cause, then verify and document it.'],
    skills: [['Troubleshoot', 'identify problems and choose diagnostic tools'], ['Troubleshoot', 'determine the root cause and a solution'], ['Troubleshoot', 'implement, verify and document a fix']],
    csta: ['3A-CS-03', '2-CS-03', '3A-CS-02'], cte: ['5.0', '4.0', '2.0'],
    wida: ['describe a device problem orally using the words symptom and root cause', 'explain a theory to a partner with the frame "My theory is ___ because the evidence shows ___."', 'write a short help desk note that documents the problem, the fix and the result'],
    warmup: { title: 'What would you try first?', scene: { note: 'Your friend says: "My laptop is SO slow. It must have a virus!"\nWhat questions would you ask before you believe it?\nWhat would you check first?' },
      prompt: 'Write two questions you would ask and one thing you would check. Share with a partner.', reveal: 'Good technicians do not guess. They ask questions (When did it start? What changed? Is it slow offline too?) and collect evidence with tools before they decide on a cause.' },
    teach: [
      { kicker: 'The process', title: 'Six steps, every time', cards: [['1. Identify', 'Ask questions: what, when, what changed?'], ['2. Theory', 'Start with the simple, common causes'], ['3. Test', 'Use a tool to prove or rule out the theory'], ['4. Plan and fix', 'Choose the solution and do it'], ['5. Verify', 'Check it works and prevent it from coming back'], ['6. Document', 'Write what you found, did and the result']], note: 'Have students make a hand motion for each step. Revisit the steps at the start of every troubleshooting activity this year.' },
      { kicker: 'Think deeper', title: 'Symptom vs. root cause', html: '<p>The <b>symptom</b> is what the user notices: <i>"It takes forever to start."</i></p><p>The <b>root cause</b> is why: <i>"Twelve programs start automatically and fill the memory."</i></p><p>Ask early: <b>is it the device or the network?</b></p>', note: 'Quick check: give three statements and have students show 1 finger for symptom, 2 for root cause.' },
      { kicker: 'Evidence', title: 'Diagnostic tools', cards: [['Task Manager / Activity Monitor', 'CPU, memory (RAM) and disk use, by program'], ['Storage settings', 'How much free space is left on the drive'], ['ping', 'Does another device answer? How many ms?'], ['Speed test', 'How many Mbps the connection moves']], note: 'If possible, open Task Manager (Ctrl+Shift+Esc) or Activity Monitor on the projector and read the numbers together.' },
      { kicker: 'Decide', title: 'Match the evidence to a fix', cards: [['Memory near 100%', 'Close programs, turn off startup apps, add RAM'], ['Unknown program, high CPU', 'Possible malware: run a security scan'], ['Drive almost full', 'Move or delete big files, uninstall unused apps'], ['Hot and loud', 'Clean vents, use a hard surface']], note: 'AP questions often ask for the BEST solution: the one that fixes the root cause with the least cost and risk.' }
    ],
    guided: { title: 'Read the evidence', items: [['CPU 22%, Memory 97%, 40 browser tabs', 'Memory is full: close tabs and programs'], ['Unknown "UpdaterPlus" at 90% CPU after a free download', 'Possible malware: run a security scan'], ['3 GB free on a 128 GB drive', 'Storage is almost full: free up space'], ['ping to the router: 3 replies, 2 ms, 0 lost; laptop slow offline', 'The network is fine: look inside the device']] },
    misconceptions: ['"A slow computer always has a virus." Most slowness comes from full memory, full storage, startup programs or old software. Malware is only one possible cause.', '"Restarting fixes everything." Restarting can hide a symptom for a while, but the root cause comes back.', '"Changing a lot of things at once is faster." Change one thing at a time so you know what really fixed it.'],
    career: 'Help desk technicians and IT support specialists follow this process all day: they take a ticket, ask questions, use diagnostic tools, fix the root cause and document the fix so teammates can solve the same problem faster next time.',
    exit: { scene: { table: [['Task Manager', 'Use'], ['CPU', '15%'], ['Memory (RAM)', '35%'], ['Disk', '8%'], ['Free storage', '1.5 GB of 128 GB']] },
      qs: ['What is the most likely root cause?', 'Name one solution.', 'Which step comes right after you fix the problem?'], a: 'The drive is almost full · move or delete large files, uninstall unused programs, empty the trash · verify that it works.' },
    classwork: {
      A: { title: 'Symptom or root cause?', skill: 'Troubleshoot', instr: 'Label each statement S (symptom) or R (root cause). For each symptom, write a possible root cause. For each root cause, write a symptom a user might notice.', cols: ['Statement', 'S or R', 'Matching symptom or root cause'],
        rows: [['"My games lag and stutter."', 'S', 'Memory or CPU is overloaded by programs running in the background'], ['The drive has 1 GB of free space', 'R', '"My laptop is slow and I can\'t save files."'], ['"Pop-up ads appear everywhere."', 'S', 'Malware or adware from a risky download'],
          ['The fan vents are full of dust', 'R', '"The laptop gets very hot and the fan is loud."'], ['"It takes five minutes to start."', 'S', 'Too many programs open automatically at startup']] },
      B: { title: 'Read the evidence', skill: 'Troubleshoot', scene: { table: [['Reading', 'Result'], ['Task Manager: CPU', '91% (top program: "QuickCoinMiner", unknown)'], ['Task Manager: Memory (RAM)', '48%'], ['Storage', '180 GB free of 256 GB'], ['ping to router', '3 replies, 2 ms, 0 lost'], ['User says', 'Slow since installing a free video converter on Monday']] },
        qs: [['What is the most likely root cause? Use two pieces of evidence from the table.', 3, 'Malware (a hidden coin-mining program). Evidence: an unknown program uses 91% of the CPU, and the problem started right after installing a free program. Memory, storage and the network are fine.'], ['Describe the fix, how you would verify it, and what you would document.', 3, 'Fix: run a security scan, remove the unknown program and the free converter. Verify: restart, check Task Manager shows normal CPU, and test the user\'s normal work. Document: the symptom, the evidence, the malware found, the steps taken and the result.']] },
      C: { title: 'What should the technician do?', skill: 'Troubleshoot', instr: 'Write the next step and why.',
        items: [['A user says "the internet is broken," but only one website will not load. Other sites work.', 'Identify the problem better: the internet works, so test that one site (for example, ping it or try another device). The problem is that site, not the whole connection.'], ['A technician fixed a slow laptop and is about to close the ticket without testing.', 'Verify first: restart the laptop and test the programs the user needs, then document the fix.'], ['A laptop is slow only when 30 browser tabs are open. Memory shows 95%.', 'Close tabs and programs not in use. If the user really needs that many, suggest adding more RAM.']] },
      D: [
        { q: 'Which of the following is the first step of a troubleshooting process?', a: ['Replace the device', 'Identify the problem by asking questions and collecting information', 'Document the solution', 'Install all available updates'], c: 1 },
        { q: 'Task Manager shows CPU 20%, memory 30%, and 2 GB free of a 256 GB drive. What is the most likely cause of slowness?', a: ['The CPU is overloaded', 'Memory is full', 'The drive is almost full', 'The Wi-Fi is weak'], c: 2 },
        { q: 'A ping to the home router gets 4 replies in 2 to 3 ms with 0 lost. What does this show?', a: ['The router is not reachable', 'The local network connection is working well', 'The laptop has malware', 'The drive is full'], c: 1 },
        { q: 'Why should a technician change only one thing at a time while troubleshooting?', a: ['It is faster to change many things', 'So they know which change fixed the root cause', 'Because tools only allow one change', 'So the user does not notice'], c: 1 }
      ],
      reflect: ['Think of a time a device or app you used stopped working. What was the symptom? What do you think the root cause was?', 'Answers vary. Look for a clear symptom and a reasonable root cause, ideally with a piece of evidence.'],
      E: { pics: [['🐢💻 "My laptop is slow." This is a…', ['symptom', 'root cause', 'tool'], 0], ['📊 Task Manager shows CPU and memory. It is a…', ['diagnostic tool', 'symptom', 'cable'], 0]],
        bank: ['ping', 'root cause', 'verify', 'memory'], frames: [['The real reason a problem happens is the ___.', 'root cause'], ['I use ___ to see if the router answers.', 'ping'], ['Too many open programs can fill the ___.', 'memory'], ['After the fix, I ___ that the device works.', 'verify']] }
    }
  }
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
  teacher: {
    overview: 'Students learn to connect a device to wireless securely and to measure and improve a connection. They check that a network is the real one (avoiding evil twins), prefer WPA2 or WPA3 encryption, and use HTTPS or a VPN on public Wi-Fi. They read bandwidth (Mbps), latency (ms) and signal strength (dBm), explain how distance, obstacles, interference, congestion and the 2.4 and 5 GHz bands affect Wi-Fi, and use speed tests in different places to find the bottleneck: the device, the Wi-Fi or the internet plan.',
    objectives: ['Choose a secure wireless network and explain why (real SSID, WPA2 or WPA3, VPN or HTTPS on public Wi-Fi).', 'Define bandwidth, latency and signal strength and read their units.', 'Explain how distance, obstacles, interference, congestion and frequency band affect Wi-Fi.',
      'Use speed test results from different places to find the bottleneck.', 'Recommend a fix, such as moving closer, switching bands, using Ethernet or upgrading the plan.'],
    skills: [['Connect and configure', 'determine how to connect a device to a network securely'], ['Secure', 'identify risks of public and open wireless networks'], ['Troubleshoot', 'use evidence to find the cause of a slow connection']],
    csta: ['3B-NI-03', '3A-NI-04', '2-NI-05'], cte: ['5.0', '4.0', '2.0'],
    wida: ['compare two networks orally using "I would join ___ because it uses ___."', 'read and say measurements with their units (Mbps, ms, dBm) with a partner', 'write a short recommendation that names the bottleneck and a fix'],
    warmup: { title: 'Which one would you join?', scene: { table: [['Network', 'Security', 'Signal'], ['Mall-Guest', 'WPA2', '▂▄▆_'], ['FREE MALL WIFI', 'Open', '▂▄▆█']] },
      prompt: 'Which network would you join at the mall, and why? Write one reason.', reveal: 'Mall-Guest is encrypted and may be the real network. "FREE MALL WIFI" has better bars but no encryption and could be a fake hotspot. Ask staff for the real name before joining.' },
    teach: [
      { kicker: 'Connect securely', title: 'Before you join', cards: [['Real name?', 'Ask staff for the exact SSID: look out for evil twins'], ['Encrypted?', 'WPA3 is best, WPA2 is OK, open means no encryption'], ['Public Wi-Fi?', 'Use HTTPS sites or a VPN'], ['Auto-join?', 'Turn off auto-join for open networks']], note: 'Show the Wi-Fi list on your own device and point out which networks are open and which are encrypted.' },
      { kicker: 'Measure', title: 'Three numbers', cards: [['Bandwidth', 'Data per second, in Mbps: higher is better'], ['Latency', 'Delay there and back, in ms: lower is better'], ['Signal', 'Bars or dBm: closer to 0 is stronger'], ['Speed test', 'Measures download, upload and latency']], note: 'Quick check: is -40 dBm or -80 dBm stronger? Students often think -80 is bigger.' },
      { kicker: 'Radio', title: 'What weakens Wi-Fi', cards: [['Distance', 'Farther from the router or WAP'], ['Obstacles', 'Walls, metal, floors, water'], ['Interference', 'Microwaves, baby monitors, nearby networks'], ['Bands', '2.4 GHz: farther, slower. 5 GHz: faster, shorter range']], note: 'If you can, run a speed test at the front of the room and the back hallway and compare.' },
      { kicker: 'Troubleshoot', title: 'Find the bottleneck', html: '<p>Data moves only as fast as the <b>slowest link</b>.</p><ol><li><b>Device</b> slow offline?</li><li><b>Wi-Fi</b> fast up close, slow far away?</li><li><b>Internet plan</b> slow even wired at the router?</li></ol>', note: 'AP questions often give a table of speed tests in different places. Teach students to compare one change at a time.' }
    ],
    guided: { title: 'Name the bottleneck', items: [['Fast next to router, slow upstairs, -82 dBm upstairs', 'Wi-Fi signal: move closer, add a WAP or use Ethernet'], ['Slow everywhere, even wired at the router, plan is 10 Mbps', 'Internet plan: upgrade or reduce streaming at once'], ['Fast on phone, slow on one old laptop even offline', 'The device: check CPU, memory, storage'], ['Slow only when the microwave runs', 'Interference: switch to 5 GHz or move the router']] },
    misconceptions: ['"More bars means a safe network." Signal strength says nothing about whether a network is real or encrypted.', '"-80 dBm is stronger than -50 dBm." Signal is a negative number: closer to 0 is stronger.', '"5 GHz is always better." It is faster up close, but 2.4 GHz reaches farther and goes through walls better.'],
    career: 'Wireless technicians and network support specialists run site surveys and speed tests to find weak spots and bottlenecks, then decide where to place access points or when to run cable.',
    exit: { scene: { table: [['Speed test', 'Kitchen (near router)', 'Garage'], ['Download', '220 Mbps', '6 Mbps'], ['Signal', '-45 dBm', '-84 dBm']] },
      qs: ['Where is the bottleneck?', 'Name one fix.', 'Why should you avoid an open network called "Free WiFi"?'], a: 'The weak Wi-Fi signal in the garage · move closer, add an access point or extender, or use Ethernet · it could be an evil twin and it has no encryption.' },
    classwork: {
      A: { title: 'Choose the network', skill: 'Connect and configure', instr: 'For each place, write which network you would join and why. If none is safe enough, say what you would do instead.', cols: ['Place and networks', 'Join which one?', 'Why'],
        rows: [['Home: "Rivera-Home" (WPA3), "Rivera-Guest" (WPA2)', 'Rivera-Home', 'It is your own network and WPA3 is the strongest security'], ['Café: "Bean-Guest" (WPA2, password on menu), "Bean_Free" (open)', 'Bean-Guest', 'It is the café\'s real network and it is encrypted. Bean_Free could be an evil twin.'], ['Airport: only "Airport-WiFi" (open, staff confirm it is real)', 'Airport-WiFi with a VPN', 'It is real but not encrypted, so use a VPN or only HTTPS sites'],
          ['Hotel: "Hotel-Lobby" (WPA2) and "Hotel-Lobby2" (open, staff never heard of it)', 'Hotel-Lobby', 'Hotel-Lobby2 is not run by the hotel and has no encryption'], ['Friend\'s house: "Kim_5G" (WPA2) and "Kim_2.4" (WPA2); you are far upstairs', 'Kim_2.4', 'Both are encrypted; 2.4 GHz reaches farther through floors']] },
      B: { title: 'Find the bottleneck', skill: 'Troubleshoot', scene: { table: [['Test', 'Download', 'Latency', 'Signal'], ['Laptop, upstairs office', '11 Mbps', '58 ms', '-80 dBm'], ['Laptop, next to router', '280 Mbps', '9 ms', '-41 dBm'], ['Desktop, Ethernet at router', '300 Mbps', '7 ms', 'wired'], ['Internet plan', 'Up to 300 Mbps', '', '']] },
        qs: [['Where is the bottleneck? Use two pieces of evidence from the table.', 3, 'The Wi-Fi signal upstairs. Evidence: next to the router and wired, speeds match the 300 Mbps plan, but upstairs the speed drops to 11 Mbps with a weak -80 dBm signal and higher latency.'], ['Recommend two fixes and explain which is most reliable.', 3, 'For example: move the router to a central spot, add a wireless access point or mesh unit upstairs, or run an Ethernet cable to the office. Ethernet is most reliable because walls, distance and interference do not affect it.']] },
      C: { title: 'What would you tell them?', skill: 'Secure', instr: 'Write your advice and why.',
        items: [['A classmate always joins whatever network has the most bars.', 'Bars do not show safety. Join only the real network (ask staff) with WPA2 or WPA3, and avoid open look-alikes.'], ['Your aunt shops online on the café\'s open network.', 'Use the café\'s encrypted network if there is one, or use a VPN and only HTTPS sites. Better yet, wait until home or use mobile data.'], ['Video calls freeze only when someone uses the microwave.', 'The microwave interferes with 2.4 GHz. Switch the device to 5 GHz, move the router, or use Ethernet.']] },
      D: [
        { q: 'Which Wi-Fi security option gives the strongest protection?', a: ['Open (no password)', 'WEP', 'WPA2', 'WPA3'], c: 3 },
        { q: 'A connection has high bandwidth but high latency. Which activity will most likely have problems?', a: ['Downloading a large file overnight', 'A live video call', 'Reading a saved document', 'Printing a page'], c: 1 },
        { q: 'A laptop gets 300 Mbps next to the router but 10 Mbps two rooms away. What is the most likely bottleneck?', a: ['The internet plan', 'The wireless signal in the far room', 'The laptop\'s CPU', 'The website'], c: 1 },
        { q: 'Why is an open network with the same name as a real café network risky?', a: ['It is always slower', 'It could be an evil twin, and its traffic is not encrypted', 'It uses too much battery', 'It only works on 5 GHz'], c: 1 }
      ],
      reflect: ['Where in your home or school is the Wi-Fi weakest? What do you think causes it?', 'Answers vary. Look for a specific place and a cause such as distance, walls, floors, interference or many users.'],
      E: { pics: [['📶 The name of a Wi-Fi network is the…', ['SSID', 'VPN', 'latency'], 0], ['🐢 The slowest link that limits the whole connection is the…', ['bottleneck', 'bandwidth', 'router'], 0]],
        bank: ['latency', 'bandwidth', 'encryption', 'interference'], frames: [['Data per second, in Mbps, is ___.', 'bandwidth'], ['Delay, in ms, is ___.', 'latency'], ['A microwave can cause Wi-Fi ___.', 'interference'], ['WPA3 uses ___ to protect data in the air.', 'encryption']] }
    }
  }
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
  teacher: {
    overview: 'Students identify the security needs of a personal device. They tell digital attacks (phishing and malware such as viruses, worms, trojans, spyware and ransomware) apart from physical attacks (shoulder surfing, theft, unattended devices and malicious USB drives or charging ports), describe the impact each can have on data, accounts, privacy, money and availability, and match threats to security controls, layering them for defense in depth.',
    objectives: ['Classify attacks on a personal device as digital or physical.', 'Spot the clues in a phishing message.', 'Describe what viruses, worms, trojans, spyware and ransomware do.',
      'Explain the impact of an attack on data, accounts, privacy, money or availability.', 'Choose security controls that reduce a given threat and explain defense in depth.'],
    skills: [['Secure', 'identify vulnerabilities and the impacts of attacks'], ['Secure', 'choose controls that reduce a risk'], ['Collaborate', 'discuss and justify security choices with a team']],
    csta: ['3A-NI-05', '2-NI-05', '3A-NI-06'], cte: ['8.0', '5.0', '2.0'],
    wida: ['classify attacks aloud as digital or physical with a partner', 'explain a phishing clue using "I know the message is phishing because ___."', 'write a sentence that names a threat, its impact and a control'],
    warmup: { title: 'Would you tap it?', scene: { sms: { from: '+1 (555) 010-7734', body: 'Congrats! You won a $500 GameStore gift card. Claim in 10 min: gamestore-prize.win/claim' } },
      prompt: 'Would you tap the link? Write two clues that something is wrong.', reveal: 'Clues: you did not enter a contest, it pressures you with a 10-minute deadline, and the link is not the store\'s real website. This is phishing.' },
    teach: [
      { kicker: 'Digital', title: 'Phishing and malware', cards: [['Phishing', 'Fake messages that trick you into clicking or sharing'], ['Virus / worm', 'A virus spreads through files; a worm spreads by itself'], ['Trojan / spyware', 'Pretends to be useful / secretly watches you'], ['Ransomware', 'Locks files and demands payment']], note: 'Have students share (without names) a scam text or email they have seen.' },
      { kicker: 'Physical', title: 'Attacks up close', cards: [['Shoulder surfing', 'Watching your screen or keypad'], ['Theft or loss', 'A stolen device with no lock gives away everything'], ['Unattended device', 'Unlocked laptop = anyone can act as you'], ['Malicious USB', '"Lost" drives and public charging ports']], note: 'Demo: how many seconds does it take your laptop to lock on its own? Set it to a short time.' },
      { kicker: 'Impact', title: 'What could go wrong?', cards: [['Data', 'Deleted, locked or stolen files'], ['Accounts', 'Someone posts or buys as you'], ['Privacy', 'Personal info shared or sold'], ['Money and availability', 'Stolen payments, ransom, device unusable']], note: 'AP questions often ask for the MOST LIKELY impact of a described attack.' },
      { kicker: 'Controls', title: 'Match the control to the threat', cards: [['Phishing', 'Check sender and link, go to the real site, report'], ['Malware', 'Anti-malware, updates, trusted app stores'], ['Ransomware and failure', 'Regular backups'], ['Theft and snooping', 'Screen lock, find my device, privacy screen']], note: 'End with defense in depth: no single control stops everything.' }
    ],
    guided: { title: 'Threat → impact → control', items: [['A fake login page steals a password', 'Account takeover → check links, use MFA (next lesson)'], ['Ransomware locks schoolwork', 'Data loss → backups, updates, anti-malware'], ['Unlocked laptop left in the library', 'Someone acts as you → quick screen lock'], ['Someone watches you type a PIN', 'Stolen PIN → shield the keypad, privacy screen']] },
    misconceptions: ['"Only computers get malware." Phones and tablets can get malware too, mostly from fake apps and links.', '"Antivirus stops everything." Antivirus does not stop phishing or shoulder surfing; you need several controls.', '"Paying the ransom gets files back." Paying does not guarantee it; backups are the reliable fix.'],
    career: 'Security analysts and IT support staff train users to spot phishing, choose and manage controls like anti-malware and backups, and respond when a device is attacked.',
    exit: { scene: { note: 'A student leaves their phone unlocked on a lunch table.\nWhile they are gone, someone posts a mean message from their account.' },
      qs: ['Is this a digital or physical attack?', 'What is the impact?', 'Name one control that would have prevented it.'], a: 'Physical (unattended device) · their account was used to post as them · a screen lock that turns on quickly (and never leaving the device unattended).' },
    classwork: {
      A: { title: 'Name the threat', skill: 'Secure', instr: 'For each situation, write the threat, whether it is digital (D) or physical (P), and one control.', cols: ['Situation', 'Threat (D or P)', 'One control'],
        rows: [['A "free movie app" secretly installs a program that sends your files to a stranger', 'Trojan (D)', 'Install apps only from trusted stores; anti-malware'], ['Someone films you entering your phone PIN', 'Shoulder surfing (P)', 'Shield the screen, privacy screen, be aware of people nearby'], ['An email says "Your account is locked, click here"', 'Phishing (D)', 'Go to the real site yourself; report the email'],
          ['A laptop is left unlocked in the library', 'Unattended device (P)', 'Quick screen lock; never leave it unattended'], ['A pop-up says your files are encrypted until you pay', 'Ransomware (D)', 'Backups, updates, anti-malware']] },
      B: { title: 'Read the message', skill: 'Secure', scene: { email: { from: 'Brightway School IT <it-support@brightway-schoo1.com>', subject: 'Mailbox full: action required within 24 hours', body: 'Dear Student,\nYour school mailbox is full and will be disabled. Log in at the link below to keep your account.\nbrightway-schoo1.com/keep-account\nIT Department' } },
        qs: [['List three clues that this email is phishing.', 3, 'Any three: the domain uses a number 1 instead of the letter l (schoo1), urgency (24 hours or disabled), a generic greeting (Dear Student), it asks you to log in through a link instead of the real site.'], ['What could the impact be if a student logs in, and what should they do instead?', 3, 'Impact: the attacker gets the password and can read email, send messages as the student, or get into other accounts that use the same password. Instead: do not click; go to the school\'s real login page yourself or ask IT, and report the email.']] },
      C: { title: 'Choose the controls', skill: 'Secure', instr: 'Write two controls for each device owner and explain why.',
        items: [['A student who takes their laptop on the bus every day', 'A screen lock with a short timeout and "find my device," so a lost or stolen laptop cannot be used and can be found.'], ['A parent who keeps all family photos on one old computer', 'Regular backups to the cloud or an external drive, plus updates and anti-malware, so ransomware or a failed drive does not destroy the photos.'], ['A student who charges their phone at airport USB ports', 'Use their own charger and a wall outlet or a USB data blocker, so a malicious port cannot send malware.']] },
      D: [
        { q: 'Which type of malware locks a user\'s files and demands payment?', a: ['Spyware', 'Ransomware', 'A worm', 'Adware'], c: 1 },
        { q: 'Which is an example of a physical attack?', a: ['A phishing email', 'A worm spreading across a network', 'Shoulder surfing at an ATM', 'A fake app'], c: 2 },
        { q: 'Which control best protects against losing files to ransomware?', a: ['A privacy screen', 'Regular backups stored separately', 'A stronger Wi-Fi signal', 'A longer screen timeout'], c: 1 },
        { q: 'A message creates urgency and links to a look-alike website. This is most likely…', a: ['A software update', 'Phishing', 'A backup', 'A firewall alert'], c: 1 }
      ],
      reflect: ['Which threat from today do you think is most likely to happen to you? What control will you use?', 'Answers vary. Look for a realistic threat and a control that matches it.'],
      E: { pics: [['🎣📧 A fake message that tricks you is…', ['phishing', 'a backup', 'a worm'], 0], ['👀⌨️ Watching someone type a password is…', ['shoulder surfing', 'ransomware', 'encryption'], 0]],
        bank: ['malware', 'backup', 'phishing', 'impact'], frames: [['Harmful software is called ___.', 'malware'], ['A fake email that asks for a password is ___.', 'phishing'], ['A ___ lets you restore files after ransomware.', 'backup'], ['The harm an attack causes is the ___.', 'impact']] }
    }
  }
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
  teacher: {
    overview: 'Students lock down a personal device. They create strong, unique passwords and passphrases and see why a password manager helps; explain multifactor authentication using the three kinds of factors (know, have, are) and why MFA codes must never be shared; secure the device and accounts with updates, a screen lock, encryption, find my device, a standard user account (least privilege) and limited app permissions; and secure wireless use by turning off auto-join and unused Bluetooth and securing the home router with WPA3 and a changed admin password.',
    objectives: ['Judge password strength and create a strong passphrase.', 'Explain why every account needs a unique password and how a password manager helps.', 'Classify authentication factors and identify which logins are truly MFA.',
      'Choose device and account settings that improve security (updates, screen lock, encryption, least privilege, app permissions).', 'Choose wireless settings that reduce risk on a device and a home router.'],
    skills: [['Secure', 'implement controls on a device and its accounts'], ['Secure', 'verify that controls protect the device while keeping access'], ['Connect and configure', 'configure secure wireless settings']],
    csta: ['3A-NI-07', '3A-NI-06', '3B-NI-04'], cte: ['8.0', '4.0', '2.0'],
    wida: ['explain to a partner why a password is weak or strong using "A strong password is ___ and ___."', 'sort authentication factors aloud into know, have and are', 'write two settings you would change on a device and why'],
    warmup: { title: 'How long to crack it?', scene: { table: [['Password', 'Your guess: seconds, days or years?'], ['sunshine', ''], ['Sunsh1ne!', ''], ['sunshine-tractor-violin-cloud', '']] },
      prompt: 'Guess how long a password-guessing program would need for each. Then rank them.', reveal: 'A common word falls in under a second, and swapping letters for symbols barely helps because guessing programs try those swaps. A long passphrase of random words could take far longer than a lifetime. Length matters most.' },
    teach: [
      { kicker: 'Passwords', title: 'Long, unique, hard to guess', cards: [['Long', '12 to 16+ characters; length matters most'], ['Unique', 'A different password for every account'], ['Passphrase', 'Several random words: Cactus-Lantern-River-42'], ['Password manager', 'Creates and remembers strong passwords']], note: 'Have students write a passphrase for a pretend account (never their real one).' },
      { kicker: 'MFA', title: 'Two different kinds of proof', cards: [['Know', 'Password, PIN'], ['Have', 'Phone app code, text code, security key'], ['Are', 'Fingerprint, face'], ['Never share codes', 'Someone asking for your code is attacking you']], note: 'Quick check: password + security question. Is it MFA? (No, both are things you know.)' },
      { kicker: 'Device', title: 'Lock down the device', cards: [['Updates', 'Fix security holes; turn on automatic updates'], ['Lock and encrypt', 'Short auto-lock; encryption protects a stolen drive'], ['Least privilege', 'Standard account for daily use'], ['App permissions', 'Only what the app needs']], note: 'If allowed, show where these settings are on Windows, macOS, Chromebook or a phone.' },
      { kicker: 'Wireless', title: 'Safer wireless habits', cards: [['Auto-join', 'Off for open networks; forget old networks'], ['Bluetooth', 'Off or contacts-only when not in use'], ['Home router', 'WPA3 and a changed admin password'], ['Public Wi-Fi', 'Use a VPN']], note: 'AP questions often ask which control best meets a need while keeping access. Remind students that a control that blocks the user from working is not a good answer.' }
    ],
    guided: { title: 'Fix the setting', items: [['Router admin password is "admin"', 'Change it to a long, unique passphrase'], ['Same password on 12 accounts', 'Unique passwords with a password manager'], ['Screen never locks', 'Auto-lock after a short time with a PIN or biometric'], ['Phone auto-joins any open Wi-Fi', 'Turn off auto-join; use a VPN on public Wi-Fi']] },
    misconceptions: ['"Symbols make a short password strong." Guessing programs try common swaps like 1 for i; length helps far more.', '"A password plus a security question is two-factor." Both are things you know, so it is not MFA.', '"Updates are just new features." Many updates fix security holes that attackers already know about.'],
    career: 'IT administrators set password and MFA rules for whole schools and companies, push out updates, and lock down devices with encryption and least privilege.',
    exit: { scene: { note: 'Login: type your password, then tap "Approve" on your phone app.' },
      qs: ['Is this MFA? Name the two factor types.', 'Give one example of a strong passphrase (not your real one).', 'Name one device setting that protects a lost laptop.'], a: 'Yes: something you know (password) and something you have (phone) · any long string of random words · screen lock, encryption, or find my device.' },
    classwork: {
      A: { title: 'Rate the password', skill: 'Secure', instr: 'Rate each password Weak or Strong and explain why. For each weak one, write a stronger passphrase (made up, not your real one).', cols: ['Password', 'Weak or strong?', 'Why, and a stronger version'],
        rows: [['football', 'Weak', 'A common word. Stronger: football-cobalt-saddle-river'], ['Carlos2009!', 'Weak', 'A name and a year are easy to guess. Stronger: violin-garden-meteor-27'], ['Window-Pepper-Galaxy-Moss', 'Strong', 'Long, random words, hard to guess'],
          ['qwerty123', 'Weak', 'A keyboard pattern on every leaked list. Stronger: lantern-tundra-bicycle-9'], ['P@ss', 'Weak', 'Too short. Stronger: copper-whistle-island-sunset']] },
      B: { title: 'Secure this laptop', skill: 'Secure', scene: { table: [['Setting', 'Current value'], ['Account type for daily use', 'Administrator'], ['Screen lock', 'Never'], ['Updates', 'Paused for 60 days'], ['Device encryption', 'Off'], ['Email login', 'Password only'], ['Auto-join open Wi-Fi', 'On']] },
        qs: [['Choose three settings to change. For each, write the new value and the threat it reduces.', 3, 'Any three, for example: standard account for daily use (malware gets less power); screen lock after 1 to 5 minutes (someone using an unattended laptop); turn updates back on (known security holes); turn on encryption (a thief reading the drive); turn on MFA for email (stolen password); turn off auto-join (evil twin networks).'], ['Which one change would you make first, and why?', 2, 'Answers vary with a reason, for example: turn on updates first because attackers already know the holes they fix, or turn on MFA because email resets every other account.']] },
      C: { title: 'MFA or not?', skill: 'Secure', instr: 'Write whether each login is MFA and name the factor types.',
        items: [['Password, then a code from an authenticator app', 'MFA: something you know + something you have.'], ['PIN, then answering "What city were you born in?"', 'Not MFA: both are things you know.'], ['Face scan on a phone, then a password for the bank app', 'MFA: something you are + something you know.']] },
      D: [
        { q: 'Which password is strongest?', a: ['Summer2024!', 'P@55w0rd', 'orbit-maple-canyon-violet-31', 'abc123XYZ'], c: 2 },
        { q: 'Which combination is an example of multifactor authentication?', a: ['A password and a PIN', 'A password and a code from a phone app', 'Two different passwords', 'A security question and a password'], c: 1 },
        { q: 'Why should a user browse the web with a standard account instead of an administrator account?', a: ['Standard accounts load pages faster', 'If malware runs, it has fewer permissions to change the system', 'Administrator accounts cannot use the internet', 'Standard accounts do not need passwords'], c: 1 },
        { q: 'Which setting best protects the files on a laptop that is stolen and has its drive removed?', a: ['A brighter screen', 'Device encryption', 'Bluetooth turned on', 'A longer Wi-Fi password'], c: 1 }
      ],
      reflect: ['Which account of yours would cause the most harm if someone broke into it? What two controls will you add to it?', 'Answers vary. Look for a specific account (often email) and two matching controls, such as a unique passphrase and MFA.'],
      E: { pics: [['🔑📱 A password plus a phone code is…', ['MFA', 'a backup', 'malware'], 0], ['☝️ A fingerprint is something you…', ['are', 'know', 'have'], 0]],
        bank: ['update', 'passphrase', 'encryption', 'unique'], frames: [['A long password made of several words is a ___.', 'passphrase'], ['Use a ___ password for every account.', 'unique'], ['An ___ often fixes a security hole.', 'update'], ['___ keeps a stolen drive from being read.', 'encryption']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
