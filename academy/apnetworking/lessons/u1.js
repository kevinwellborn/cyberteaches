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
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
