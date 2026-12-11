// Written (open-ended) questions in each AP CSP Classroom Edition unit review (#R1-#R5), Part 2 of the unit quiz.
// Same format as academy/apcyber/written.js. Students ask the AI coach for feedback (tool "frq", exam "cspclass-N" in
// assets/ai/frq.json); the teacher grades them on the Teacher Dashboard (tool "written", review key "ucspN").
// Added when a unit is finished. After editing: node tools/ai/build-frq.js && node tools/ai/build-reviews.js
(function () {
  const CSPC = window.CSPC = window.CSPC || {};
  CSPC.WRITTEN = {
    1: [
      {q: 'A team of four students is building an app that helps classmates find a seat on the school bus. Explain one way that having teammates with different backgrounds could make the app better. Then describe how the team could use pair programming while writing the code.',
        frame: 'Having teammates with different backgrounds helps because ____. For example, ____. In pair programming, one student ____ while the other ____, and they ____.',
        points: ['Explains a benefit of diverse perspectives, such as noticing needs of different users, more ideas, or reducing bias', 'Gives a concrete example connected to the bus app, such as a student who rides a different bus, uses a wheelchair, or is learning English noticing a problem others would miss', 'Describes pair programming correctly: a driver types the code and a navigator reviews and plans, and partners switch roles regularly'],
        sample: 'Having teammates with different backgrounds helps because each person notices different problems and ideas, which reduces bias in the app. For example, a student who is learning English might notice that the app needs simple words or another language, and a student who uses a wheelchair might ask for a way to find accessible seats. In pair programming, one student is the driver and types the code while the other is the navigator who reviews each line and plans the next step, and they switch roles every 10 or 15 minutes.'},
      {q: 'A program should display "Free shipping" when an order total is 50 dollars or more. It uses the condition IF (total > 50). Name the kind of error in this program, give a test case that would reveal it, and explain how to fix it.',
        frame: 'This is a ____ error because ____. A test case that shows it is a total of ____, because ____. To fix it, ____.',
        points: ['Identifies it as a logic error (the program runs but gives a wrong result)', 'Gives the boundary test case of exactly 50 and explains the expected output ("Free shipping") versus what happens (no free shipping)', 'Explains the fix: change the condition to total >= 50 (total ≥ 50)'],
        sample: 'This is a logic error because the program runs without stopping, but it gives the wrong result for one case. A test case that shows it is a total of exactly 50, because the customer should get free shipping but the condition total > 50 is false when total is 50. To fix it, change the condition to total ≥ 50 so that 50 dollars also gets free shipping.'}
    ],
    2: [
      {q: 'A parking garage uses a 6-bit counter to store how many cars are inside. Explain how many different values the counter can store, and what will happen when car number 64 enters. Then suggest one way to fix the problem.',
        frame: 'With 6 bits the counter can store ____ values, from ____ to ____. When the 64th car enters, ____ because ____. One fix is ____.',
        points: ['States that 6 bits give 2^6 = 64 different values, 0 to 63', 'Explains that 64 does not fit in 6 bits, so an overflow error happens and the stored count is wrong (for example it wraps to 0)', 'Gives a reasonable fix, such as using more bits (7 bits store up to 127) for the counter'],
        sample: 'With 6 bits the counter can store 64 values, from 0 to 63. When the 64th car enters, an overflow error happens because the number 64 needs 7 bits, so the counter shows a wrong value such as 0. One fix is to use more bits for the counter, for example 8 bits, which can count up to 255.'},
      {q: 'A streaming company wants to send movies to phones, and a law office wants to store signed contracts. For each one, choose lossless or lossy compression and explain the tradeoff. Then name one piece of metadata each file could have.',
        frame: 'The streaming company should use ____ compression because ____. The law office should use ____ compression because ____. Metadata for the movie could be ____ and for the contract could be ____.',
        points: ['Chooses lossy for streaming movies and explains the tradeoff: much smaller files and faster streaming, but some quality is lost and the original cannot be restored', 'Chooses lossless for contracts and explains that every detail must be restored exactly, even though the file is reduced less', 'Names a reasonable piece of metadata for each file, such as the movie length or title and the contract date or author'],
        sample: 'The streaming company should use lossy compression because it makes the movie files much smaller so they stream quickly, and losing a little picture quality is acceptable. The law office should use lossless compression because every word and signature must be restored exactly, even though the files will not shrink as much. Metadata for the movie could be its length, and for the contract it could be the date it was signed.'}
    ],
    3: [
      {q: 'A list named temps holds the high temperature for each day of a month. Describe an algorithm, in words or pseudocode, that finds how many days were hotter than 90 degrees. Name the variable you use to count, the kind of loop you use, and the condition you check.',
        frame: 'First I set ____ to 0. Then I use a ____ loop to visit ____. Inside the loop I check IF ____, and when it is true I ____. At the end I display ____.',
        points: ['Starts a counter variable at 0 before the loop', 'Uses a loop that visits every element of the list (for example FOR EACH t IN temps)', 'Checks the condition t > 90 and adds 1 to the counter when it is true, then displays the counter after the loop'],
        sample: 'First I set count to 0. Then I use a FOR EACH loop to visit every temperature t in temps. Inside the loop I check IF (t > 90), and when it is true I set count to count + 1. At the end I display count, which is the number of days hotter than 90 degrees.'},
      {q: 'A school has a list of 2,000 student ID numbers sorted from smallest to largest. Compare linear search and binary search for finding one ID. Explain how each one works, about how many IDs each checks in the worst case, and what would have to be true about the list for binary search to work.',
        frame: 'Linear search works by ____ and in the worst case checks ____ IDs. Binary search works by ____ and in the worst case checks about ____ IDs. Binary search only works if the list is ____.',
        points: ['Explains linear search (check each element in order) with a worst case of 2,000 checks', 'Explains binary search (check the middle, discard the half that cannot contain the target, repeat) with a worst case of about 11 checks', 'States that binary search requires the list to be sorted'],
        sample: 'Linear search works by checking each ID in order from the start, and in the worst case it checks all 2,000 IDs. Binary search works by checking the middle ID, throwing away the half that cannot contain the target, and repeating, so in the worst case it checks about 11 IDs because 2 to the power 11 is 2,048. Binary search only works if the list is sorted, which this list is.'}
    ]
  };
})();
