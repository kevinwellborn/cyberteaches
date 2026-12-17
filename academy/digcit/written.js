// Written (open-ended) questions in each Digital Citizenship Classroom Edition unit review (#R1-#R5), Part 2 of the unit quiz.
// Same format as academy/apnetworking/written.js. Students ask the AI coach for feedback (tool "frq", exam "dctclass-N" in
// assets/ai/frq.json); the teacher grades them on the Teacher Dashboard (tool "written", review key "udctN").
// Added when a unit is finished. After editing: node tools/ai/build-frq.js && node tools/ai/build-reviews.js
(function () {
  const DCT = window.DCT = window.DCT || {};
  DCT.WRITTEN = {
    1: [
      {q: 'A student wants to post this: "Skipping the test tomorrow lol. Meet me at Cedar Park at 3, I\'m always there!" Use the Safe, Kind, True check and what you know about digital footprints to explain two problems with this post. Then rewrite the post, or explain what the student should do instead.',
        frame: 'One problem is ____ because ____. Another problem is ____ because ____. A better post would be ____.',
        points: ['Names a safety problem: the post tells strangers where and when the student will be (Cedar Park at 3, "always there")', 'Names a footprint or reputation problem: bragging about skipping a test could be seen later by teachers, coaches or others and hurt the student\'s reputation', 'Explains that posts can last and spread (screenshots, shares) even if deleted later', 'Gives a rewrite or a better choice that is safe, kind and true (no place or time, nothing about skipping, or not posting at all)'],
        sample: 'One problem is that the post is not safe, because it tells anyone who sees it that the student is at Cedar Park at 3 every day, so a stranger could find them. Another problem is that bragging about skipping a test adds a negative digital footprint. A teacher or coach could see it later, and even if the student deletes it, someone might already have a screenshot. A better post would be "Studying hard for tomorrow\'s test! Wish me luck 📚" with no place or time.'},
      {q: 'Mo spends about five hours a day watching short videos. He is tired at school, his grades are dropping, and he says, "I just can\'t stop." Explain two ways the app may be designed to keep Mo watching, and describe a balance plan with at least three specific changes that could help him.',
        frame: 'The app keeps Mo watching by ____ and ____. To help, Mo could ____, ____ and ____. This would help because ____.',
        points: ['Names a design feature that keeps users watching (autoplay, endless scroll, streaks, notifications or surprise rewards) and explains how it works', 'Names a second design feature, or explains why apps use them (more time on the app means more ads and money)', 'Gives at least three specific changes, such as turning off autoplay or notifications, a time limit or reminder, charging the phone outside the bedroom, homework before videos, or screen-free activities', 'Connects the plan to Mo\'s problems (more sleep, better focus on school work)'],
        sample: 'The app keeps Mo watching with autoplay, so the next video starts before he decides, and an endless feed that never gives him a stopping point. Apps do this because more time watching means more ads. To help, Mo could turn off autoplay and notifications, set a one-hour daily time reminder, and charge his phone in the kitchen at night. This would help because he would get more sleep, so he is not tired at school, and he would have time for homework first.'}
    ]
  };
})();
