// AP Networking Classroom Edition · Unit 1 browser lab: "Help Desk: Fix the Laptop". Original CyberTeaches scenarios.
// Read by academy/apnetworking/lab.js. Each case is one laptop with one root cause (problem flag):
//   startup = too many startup programs fill memory · malware = a hidden program uses the CPU
//   storage = the drive is almost full · wifi = joined a weak, open look-alike network (evil twin)
// The engine works out every reading (Task Manager, storage, ping, ipconfig, Wi-Fi list) from the flag and what the student
// has fixed, so students must investigate, form a theory, fix the root cause, verify and document, like a real ticket.
(function(APN){
APN.SIM_LABS = APN.SIM_LABS || {};
APN.SIM_LABS[1] = {
  unit: 1, title: 'Help Desk: Fix the Laptop', short: 'Browser lab',
  intro: 'You are on the help desk. Four students bring in four slow laptops. Each laptop has a different root cause. Use the troubleshooting process: ask questions, use the tools on the laptop to collect evidence, choose a theory, fix the root cause, verify the fix, and write up the ticket.',
  causes: [
    ['startup', 'Too many programs open at startup and fill the memory (RAM)'],
    ['malware', 'A hidden malware program is using most of the CPU'],
    ['storage', 'The storage drive is almost full'],
    ['wifi', 'The laptop is on a weak, unsafe look-alike Wi-Fi network'],
    ['hardware', 'The laptop hardware is broken and must be replaced'],
    ['isp', 'The internet service provider (ISP) is down for everyone']
  ],
  cases: [
    { id: 'A', name: 'Jordan\'s laptop', problem: 'startup', avatar: '🧑🏽‍🎓',
      report: 'Every morning my laptop takes forever to get going. For the first 10 minutes everything freezes, even typing in my notes. Later in the day it is a little better.',
      ask: [['When did it start?', 'About a month ago. I have installed a lot of apps since then: two game launchers, a chat app, a music app, a photo editor...'],
        ['Is it slow even with Wi-Fi off?', 'Yes, even typing is slow. Websites are not the only problem.'],
        ['Did you see any strange pop-ups or programs?', 'No, nothing weird. Just all my normal apps.'],
        ['Does it get hot or loud?', 'Not really.']] },
    { id: 'B', name: 'Priya\'s laptop', problem: 'malware', avatar: '👩🏾‍🎓',
      report: 'Since Monday my laptop is super slow and the fan is so loud. It even gets hot when I am just reading a document.',
      ask: [['When did it start?', 'Monday. On Sunday night I downloaded a free video converter from a pop-up ad.'],
        ['Is it slow even with Wi-Fi off?', 'Yes, the whole laptop is slow.'],
        ['Did you see any strange pop-ups or programs?', 'There is a program in the corner called "SysHelperX". I never installed that.'],
        ['Does it get hot or loud?', 'Yes! The fan is loud all the time and the bottom is hot.']] },
    { id: 'C', name: 'Marcus\'s laptop', problem: 'storage', avatar: '👨🏻‍🎓',
      report: 'My laptop is really slow and now it says it cannot save my science project. Updates keep failing too.',
      ask: [['When did it start?', 'It got slower and slower over a few weeks. Yesterday it would not save my project.'],
        ['Is it slow even with Wi-Fi off?', 'Yes, opening files and saving is slow.'],
        ['Did you see any strange pop-ups or programs?', 'Just a warning that says "Low disk space".'],
        ['What do you keep on the laptop?', 'Lots of game recordings and downloaded movies. My photos are already backed up to the cloud, but I kept a copy here too.']] },
    { id: 'D', name: 'Ava\'s laptop', problem: 'wifi', avatar: '👩🏼‍🎓',
      report: 'At home my videos keep buffering and video calls freeze. Websites take forever. My brother\'s laptop works fine on our Wi-Fi.',
      ask: [['When did it start?', 'Two days ago, after the router was restarted. My laptop connected to a network with full bars called Free_Fast_WiFi.'],
        ['Is it slow even with Wi-Fi off?', 'No. Programs and documents open fast. Only the internet is slow.'],
        ['Did you see any strange pop-ups or programs?', 'No.'],
        ['Where do you use the laptop?', 'In my bedroom upstairs. Our router is downstairs in the living room.']] }
  ],
  // Files shown in the Storage app for the storage case (size in GB). keep = the student needs it (deleting costs points).
  files: [['Game_recordings (old)', 82, false], ['Movie_downloads', 64, false], ['Photos (copy, already in the cloud)', 45, false], ['Science_Project_FINAL.docx', 0.002, true], ['School_notes', 1.5, true]],
  wifi: [ // ssid, security, signal dBm, band, good (the family's real network)
    ['Free_Fast_WiFi', 'Open', -81, '2.4 GHz', false], ['Rivera-Home', 'WPA3', -62, '2.4 GHz', true], ['Rivera-Home-5G', 'WPA3', -67, '5 GHz', true], ['Neighbors-Guest-77', 'WPA2', -79, '2.4 GHz', false]
  ]
};
})(typeof window !== 'undefined' ? window.APN : globalThis.APN);
