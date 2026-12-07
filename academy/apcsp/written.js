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
    ]
  };
})();
