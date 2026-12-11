// AP CSP Classroom Edition · Unit 5: Impact of Computing. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(CSPC){
CSPC.lesson({
  id: '5.1', title: 'Beneficial and Harmful Effects', tagline: 'Every computing innovation helps some people and can harm others',
  goal: 'Explain how one computing innovation can have both beneficial and harmful effects, including effects its creators never intended.',
  learn: [
    { h: 'Both sides of an innovation', html: `<p>Computing innovations change how people work, learn, shop, travel and talk to each other. The same innovation can be <b>beneficial</b> for some people and <b>harmful</b> for others, or helpful in one way and harmful in another.</p>`,
      scene: { table: [['Innovation', 'A benefit', 'A harm'], ['Social media', 'Keeps friends and families connected', 'Can spread false information and cyberbullying'], ['GPS navigation', 'Finds the fastest route', 'Can reveal where a person is'], ['Online shopping', 'Convenient, with many choices', 'Local stores may lose customers'], ['Video streaming', 'Learning and entertainment anywhere', 'Can take time from sleep and exercise']] } },
    { h: 'Unintended effects', html: `<p>People often use an innovation in ways its creators <b>did not plan</b>. These <b>unintended consequences</b> can be good or bad.</p>
      <ul><li>The World Wide Web was built for scientists to share documents. Today it is used for shopping, school, news and much more.</li>
      <li>A photo app made for sharing pictures with friends can also be used to spread rumors.</li></ul>
      <p>It is <b>not possible</b> for a creator to think of every way an innovation will be used.</p>` },
    { h: 'It depends on who you ask', html: `<p>Whether an effect is beneficial or harmful can depend on the person. A delivery robot is helpful to a busy family and worrying to a delivery worker.</p>
      <p>Rapid sharing of information is also two-sided: it spreads emergency warnings fast, and it spreads mistakes and lies just as fast.</p>` },
    { h: 'Responsible computing', html: `<p>Responsible programmers try to <b>reduce harm</b>: they think about different users, test with many kinds of people, ask "how could this be misused?", and keep improving the product after release.</p>` }
  ],
  vocab: [['computing innovation', 'a new or improved product, service or idea that uses a program', 'innovación informática'],
    ['beneficial effect', 'a result that helps people or society', 'efecto beneficioso'],
    ['harmful effect', 'a result that hurts people or society', 'efecto perjudicial'],
    ['unintended consequence', 'a result the creators did not plan or expect', 'consecuencia no intencionada'],
    ['society', 'people living and working together in a community or country', 'sociedad'],
    ['misuse', 'using something in a wrong or harmful way', 'uso indebido']],
  frames: ['One benefit of ___ is ___.', 'One harm of ___ is ___.', 'An unintended effect was ___.', 'This is helpful for ___ but harmful for ___.'],
  recap: 'Computing innovations have both beneficial and harmful effects, and people use them in ways their creators never intended. The same effect can help one group and hurt another, so responsible programmers think ahead and work to reduce harm.',
  challenges: [
    { t: 'sort', q: 'A city adds an app that shows bus locations in real time. Sort each effect.', bins: ['Beneficial', 'Harmful'],
      items: [['Riders spend less time waiting in the cold', 0], ['Riders without smartphones get less service information than others', 1], ['The city learns which routes need more buses', 0], ['Drivers feel watched every minute of the day', 1], ['People with disabilities can plan trips more easily', 0]],
      why: 'One innovation can save time and improve planning while also leaving some people out or raising privacy worries.' },
    { t: 'mc', q: 'Which statement about computing innovations is true?', a: ['An innovation is either completely good or completely bad', 'A single innovation can have both beneficial and harmful effects', 'Only games have harmful effects', 'Creators can predict every use of their innovation'], c: 1,
      why: 'Almost every innovation helps in some ways and harms in others, and no one can foresee every use.' },
    { t: 'mc', q: 'A company makes small drones to take vacation photos. Later, some people use them to look into neighbors\' windows. What is this an example of?', a: ['An intended benefit', 'An unintended harmful effect', 'Lossless compression', 'A syntax error'], c: 1,
      why: 'The creators planned for photography, not spying. People used the innovation in a way that was not intended.' },
    { t: 'mc', q: 'An online map service was made to give driving directions. Emergency teams now use it to plan rescue routes after storms. What does this show?', a: ['Unintended uses are always harmful', 'An innovation can have beneficial effects its creators did not plan', 'Maps should not be online', 'The service has a bug'], c: 1,
      why: 'Unintended consequences can be positive too. Innovations are often used well beyond their original purpose.' },
    { t: 'multi', q: 'A school starts using an AI tool that grades essays instantly. Which are possible <b>harmful</b> effects? Choose all that apply.',
      a: ['The tool may score some writing styles unfairly', 'Students get feedback in seconds', 'Students may write to please the tool instead of readers', 'Teachers have more time for one-to-one help', 'Student essays are stored by an outside company'], c: [0, 2, 4],
      why: 'Unfair scoring, writing for the machine and data being stored elsewhere are risks. Fast feedback and more teacher time are benefits.' },
    { t: 'mc', q: 'A message about a road closure is shared thousands of times in one hour, but the information is wrong. What does this show about rapid sharing of information?', a: ['It only has benefits', 'The same speed that spreads useful news also spreads false information', 'Sharing is always harmful', 'False information spreads slower than true information'], c: 1,
      why: 'Fast sharing is powerful in both directions: emergency alerts and mistakes travel equally quickly.' },
    { t: 'spot', title: 'Who is affected?', q: 'A grocery store replaces most cashiers with self-checkout machines. Tap every statement that describes a <b>harmful</b> effect for someone.',
      lines: ['Shoppers with a few items check out faster', 'Some cashiers lose their jobs', 'The store can stay open longer hours', 'Shoppers who are not comfortable with technology have a harder time', 'Lines are shorter at busy times'], c: [1, 3],
      hint: 'Think about workers and about shoppers who struggle with the machines.',
      why: 'The same change that helps hurried shoppers can cost jobs and make shopping harder for others. Effects depend on who you ask.' },
    { t: 'order', q: 'A team wants to release an app responsibly. Put these steps in a sensible order.',
      items: ['Decide who will use the app and what they need', 'Think about how the app could be misused or who it could harm', 'Test the app with many different kinds of users', 'Release the app', 'Watch for unexpected effects and update the app'],
      why: 'Responsible development considers users and possible harms before release and keeps watching for unintended effects afterward.' },
    { t: 'mc', q: 'Why can\'t a programmer simply prevent all harmful effects before releasing an innovation?', a: ['Programmers do not care about harm', 'It is not possible to predict every way people will use an innovation', 'Harmful effects are required by law', 'Testing is not allowed'], c: 1,
      why: 'Users are creative. Even careful creators cannot foresee every use, which is why monitoring and updates matter.' },
    { t: 'sort', q: 'Benefit or harm of students having smartphones at school?', bins: ['Benefit', 'Harm'],
      items: [['Quickly looking up facts for a project', 0], ['Being distracted during lessons', 1], ['Contacting family in an emergency', 0], ['Photos shared without permission', 1], ['Using a translation app to understand directions', 0]],
      why: 'The same device supports learning and safety and also creates distraction and privacy problems.' },
    { t: 'type', q: 'What two-word term means a result that the creators of an innovation did not plan? (It starts with "unintended".)', ans: ['unintended consequence', 'unintended consequences', 'unintended effect', 'unintended effects'], ph: 'two words',
      hint: 'unintended c________', why: 'An unintended consequence is a result that was not planned or expected. It can be good or bad.' },
    { t: 'mc', q: 'AP-style: A fitness app publishes a public map of the most popular running routes of its users. Which of the following is the most likely <b>unintended harmful</b> effect?', a: ['Runners discover new routes', 'The map reveals where particular people live or exercise at regular times', 'City planners add water fountains to busy routes', 'The app gains new users'], c: 1,
      why: 'Location data that seems harmless when combined can expose where individuals live and when they are away, a harm the designers may not have considered.' }
  ],
  teacher: {
    overview: 'Students analyze computing innovations from more than one point of view. They identify beneficial and harmful effects of the same innovation, recognize unintended consequences (good and bad), explain why creators cannot predict every use, and describe habits of responsible computing. This supports the AP skill of explaining impacts on society, economy and culture.',
    objectives: ['Identify beneficial and harmful effects of a computing innovation.', 'Explain how an effect can be beneficial for one group and harmful for another.', 'Give an example of an unintended consequence.', 'Explain why not all effects can be predicted.', 'Describe ways developers can reduce harm.'],
    skills: [['Computing innovations', 'explain beneficial and harmful effects of an innovation'], ['Responsible computing', 'consider how an innovation affects different groups'], ['Computational solution design', 'plan for misuse and unintended effects']],
    csta: ['3A-IC-24', '3B-IC-25', '3A-IC-27'], cte: ['8.0', '5.0', '2.0'],
    wida: ['state an opinion with a reason: "One benefit is ___ because ___"', 'complete a two-column chart of benefits and harms', 'discuss "helpful for ___ but harmful for ___" with a partner'],
    warmup: { title: 'Good, bad or both?', scene: { note: 'Think about video games.\nWrite one way they help people.\nWrite one way they can hurt people.' },
      prompt: 'Share with a partner. Did you agree?', reveal: 'Games build problem-solving skills and friendships, and can also take time from sleep or schoolwork. Almost every innovation has both kinds of effects.' },
    teach: [
      { kicker: 'Big idea', title: 'Two sides', html: '<p>One innovation can be <b>beneficial</b> and <b>harmful</b>.</p><p>It can help one group and hurt another.</p>', note: 'Use the table on the Learn page. Ask for a third column: who is affected?' },
      { kicker: 'Surprise', title: 'Unintended consequences', cards: [['Not planned', 'People find new uses'], ['Can be good', 'Maps used for rescue'], ['Can be bad', 'Drones used for spying'], ['Cannot predict all', 'So keep watching']], note: 'Ask students for an app they use in a way it was not designed for.' },
      { kicker: 'Act', title: 'Responsible computing', cards: [['Ask', 'Who could this harm?'], ['Test', 'With many kinds of users'], ['Listen', 'Collect feedback'], ['Improve', 'Update after release']], note: 'AP free-response style: name the innovation, one benefit, one harm, and who is affected.' }
    ],
    guided: { title: 'Benefit, harm or both?', items: [['Self-driving cars', 'Both: fewer crashes, but lost driving jobs'], ['Email', 'Both: fast communication, but spam and scams'], ['Online classes', 'Both: learn anywhere, but need a device and Internet'], ['Facial recognition to unlock a phone', 'Both: convenient, but privacy and accuracy concerns']] },
    misconceptions: ['"Technology is neutral, so it has no effects." Every innovation changes how people live.', '"Unintended means bad." Unintended effects can be beneficial.', '"If creators are careful, nothing bad will happen." Not every use can be predicted.'],
    career: 'Product managers, UX researchers and trust and safety teams study how real people use products so they can increase benefits and reduce harms.',
    exit: { scene: { note: 'A new app lets students anonymously post comments about their school.' }, qs: ['Name one beneficial effect.', 'Name one harmful effect.', 'Name one thing the developers could do to reduce harm.'], a: 'For example honest feedback for the school · for example bullying or false rumors · for example moderation, reporting tools or limits on naming people' },
    classwork: {
      A: { title: 'Two sides', skill: 'Computing innovations', instr: 'Write one benefit and one harm for each innovation.', cols: ['Innovation', 'A benefit', 'A harm'],
        rows: [['Social media', 'Staying connected with friends and family', 'Cyberbullying or false information'], ['Ride-sharing apps', 'Easy, quick transportation', 'Less work for taxi drivers; location tracking'], ['Smart speakers', 'Hands-free help and information', 'They may record private conversations'], ['Online banking', 'Pay bills from anywhere', 'Risk of account theft'], ['AI chatbots', 'Quick answers and tutoring', 'Wrong answers or cheating on schoolwork']] },
      B: { title: 'Case study', skill: 'Responsible computing', scene: { note: 'A town installs cameras that read license plates to find stolen cars.\nLater, the stored data is also used to see who visits certain buildings.' },
        qs: [['What was the intended, beneficial use?', 1, 'Finding stolen cars.'], ['What is the unintended effect, and why could it be harmful? Who is affected?', 3, 'The data is used to track where ordinary people go. It harms privacy for every driver, who did not agree to be tracked.']] },
      C: { title: 'Reduce the harm', skill: 'Computational solution design', instr: 'Suggest one way the developers could reduce each harm.',
        items: [['A game keeps children playing late at night.', 'Add time limits, reminders or parent controls.'], ['A translation app makes more mistakes for some languages.', 'Test with speakers of many languages and improve the data.'], ['A photo app shows the location of every picture.', 'Turn location sharing off by default and ask first.']] },
      D: [
        { q: 'Which statement best describes the effects of computing innovations?', a: ['They are always beneficial', 'They are always harmful', 'They can have both beneficial and harmful effects', 'They have no effect on society'], c: 2 },
        { q: 'A messaging app built for friends is used by scammers to trick people. This is an example of:', a: ['An intended use', 'An unintended harmful effect', 'A beneficial effect', 'Fault tolerance'], c: 1 },
        { q: 'Why is it impossible to remove every harmful effect before an innovation is released?', a: ['Testing is too expensive', 'Creators cannot predict every way it will be used', 'Harm is required', 'Users never change their behavior'], c: 1 },
        { q: 'A tool helps doctors find diseases earlier but sometimes gives false alarms. This shows that:', a: ['The tool should never be used', 'An innovation can be beneficial and harmful at the same time', 'Doctors are not needed', 'Medical tools have no risks'], c: 1 }
      ],
      reflect: ['Choose an app you use often. Who benefits from it, and who might be harmed?', 'Answers vary. Look for at least two different groups of people and a specific effect for each.'],
      E: { pics: [['👍 An effect that helps people is…', ['beneficial', 'harmful', 'binary'], 0], ['😮 A result that nobody planned is…', ['unintended', 'sorted', 'lossless'], 0]],
        bank: ['beneficial', 'harmful', 'both', 'unintended'], frames: [['A ___ effect helps people.', 'beneficial'], ['A ___ effect hurts people.', 'harmful'], ['Most innovations have ___ kinds of effects.', 'both'], ['An ___ effect was not planned.', 'unintended']] }
    }
  }
});
CSPC.lesson({
  id: '5.2', title: 'Digital Divide', tagline: 'Who has access to computing and the Internet, and who does not',
  goal: 'Explain what the digital divide is, what causes it, how it affects people, and how individuals and organizations can reduce it.',
  learn: [
    { h: 'What is the digital divide?', html: `<p>The <b>digital divide</b> is the gap between people who <b>have access</b> to computing devices and the Internet and people who <b>do not</b>.</p>
      <p>It exists between countries, between regions of one country, and between neighbors on the same street.</p>` },
    { h: 'What causes it?', html: `<p>Access depends on several factors:</p>
      <ul><li><b>Socioeconomic:</b> devices and monthly Internet service cost money.</li>
      <li><b>Geographic:</b> rural and remote areas may have no fast Internet lines or cell towers.</li>
      <li><b>Demographic:</b> age, disability, language and education can affect who is able to use technology.</li>
      <li><b>Infrastructure:</b> some countries have less equipment such as cables and reliable electricity.</li></ul>` },
    { h: 'Why it matters', html: `<p>So much of life is now online: homework, job applications, doctor visits, banking and news. People without access can <b>fall behind</b> in school, work and health.</p>`,
      scene: { note: 'Homework: "Watch the video and take the online quiz by Friday."\nAna: fast Internet and a laptop at home.\nBen: one shared phone and slow data.\nSame assignment, very different chances to finish it.' } },
    { h: 'Closing the gap', html: `<p>The digital divide raises questions of <b>equity</b> (fairness). It can be affected by what <b>individuals, organizations and governments</b> do:</p>
      <ul><li>Libraries and schools offer free computers and Wi-Fi.</li><li>Programs lend devices and offer low-cost Internet.</li>
      <li>Governments and companies build networks in rural areas.</li><li>Classes teach digital skills.</li></ul>
      <p>New technology can also <b>widen</b> the divide when only some people can afford or use it.</p>` }
  ],
  vocab: [['digital divide', 'the gap between people who have access to computing and the Internet and people who do not', 'brecha digital'],
    ['access', 'being able to use devices and the Internet', 'acceso'],
    ['socioeconomic', 'about income and social position', 'socioeconómico'],
    ['geographic', 'about where a person lives', 'geográfico'],
    ['demographic', 'about groups of people, such as age or language groups', 'demográfico'],
    ['equity', 'fairness: giving people what they need to have the same opportunities', 'equidad'],
    ['infrastructure', 'the basic equipment a service needs, like cables and cell towers', 'infraestructura'],
    ['broadband', 'a fast, always-on Internet connection', 'banda ancha']],
  frames: ['The digital divide is the gap between ___ and ___.', 'One cause of the digital divide is ___.', 'Without Internet access, a person might not be able to ___.', 'One way to reduce the digital divide is ___.'],
  recap: 'The digital divide is unequal access to computing and the Internet. Money, location, demographics and infrastructure cause it. It limits school, work and health opportunities, and people, organizations and governments can act to reduce it.',
  challenges: [
    { t: 'mc', q: 'What is the digital divide?', a: ['The difference between hardware and software', 'The gap between people who have access to computing and the Internet and people who do not', 'A line that separates two networks', 'A way to divide numbers in binary'], c: 1,
      why: 'The digital divide describes unequal access to devices and the Internet.' },
    { t: 'sort', q: 'What kind of factor causes each access problem?', bins: ['Socioeconomic', 'Geographic', 'Demographic'],
      items: [['A family cannot afford monthly Internet service', 0], ['A mountain village has no cell towers', 1], ['An older adult was never taught to use a smartphone', 2], ['A student\'s home has one old computer shared by five people', 0], ['A farm is 40 miles from the nearest fast Internet line', 1], ['A website is offered only in a language the user does not read', 2]],
      why: 'Cost is socioeconomic, location is geographic, and age, language and similar group factors are demographic.' },
    { t: 'multi', q: 'Which could be harder for a person with <b>no</b> home Internet? Choose all that apply.',
      a: ['Applying for jobs that only accept online applications', 'Turning in homework on a class website', 'Reading a paper book', 'Joining a video visit with a doctor', 'Walking to a neighbor\'s house'], c: [0, 1, 3],
      why: 'Jobs, school and health care increasingly depend on being online. Books and visits in person do not.' },
    { t: 'mc', q: 'A library offers free computers, Wi-Fi and beginner classes. How does this affect the digital divide?', a: ['It widens the divide', 'It helps reduce the divide by giving access and skills to people who lack them', 'It has no effect', 'It replaces the Internet'], c: 1,
      why: 'Free access and training help people who cannot afford devices, service or lessons.' },
    { t: 'mc', q: 'A school moves all homework online and assumes every student has fast Internet at home. What is the most likely result?', a: ['Every student benefits equally', 'Students without reliable access fall behind, widening the divide', 'The digital divide disappears', 'Homework becomes optional'], c: 1,
      why: 'When a service moves online without a plan for people who lack access, the gap grows.' },
    { t: 'sort', q: 'Will the action reduce or widen the digital divide?', bins: ['Reduces the divide', 'Widens the divide'],
      items: [['A program lends laptops to students', 0], ['A government office closes and offers its services only through a phone app', 1], ['A company builds fast Internet in rural towns', 0], ['A college requires an expensive new computer for every class, with no help to pay for it', 1], ['A community center teaches free computer classes', 0]],
      why: 'Giving access, lowering cost and teaching skills reduce the gap. Requiring technology that some cannot get widens it.' },
    { t: 'spot', title: 'Find the causes', q: 'Read about Rosa. Tap every sentence that describes a <b>cause</b> of her limited access.',
      lines: ['Rosa lives on a ranch far from town.', 'She likes science class.', 'The only Internet available there is slow and expensive.', 'Her family shares one phone.', 'She has two brothers.'], c: [0, 2, 3],
      hint: 'Look for location, cost and devices.',
      why: 'Her remote location, slow and costly service and a single shared device all limit her access. Her interests and family size do not.' },
    { t: 'mc', q: 'Who can take actions that affect the digital divide?', a: ['Only governments', 'Only technology companies', 'Individuals, organizations and governments', 'No one: it cannot change'], c: 2,
      why: 'Volunteers, schools, libraries, companies and governments all make choices that widen or reduce the divide.' },
    { t: 'mc', q: 'A new app for booking doctor visits works only on the newest, most expensive phones. Which concern does this raise?', a: ['Overflow errors', 'Equity: people with older phones or no phone are left out', 'Lossy compression', 'Too many users'], c: 1,
      why: 'Designing only for people with the latest devices leaves out others. Good design considers who may be excluded.' },
    { t: 'order', q: 'A town wants to reduce its digital divide. Put these steps in a sensible order.',
      items: ['Find out which neighborhoods lack Internet access and why', 'Choose solutions, such as public Wi-Fi and device loans', 'Put the solutions in place', 'Check whether more people are now connected', 'Adjust the plan for people who are still left out'],
      why: 'Understand the problem, choose and apply solutions, then measure and improve.' },
    { t: 'type', q: 'What word means fairness, giving people what they need so they have the same opportunities? (It starts with "eq".)', ans: ['equity'], ph: 'one word',
      near: ['equal', 'Close. The term used for fairness in access is a little different: eq_ _ _ y.'], hint: 'eq _ _ t y',
      why: 'Equity is about fairness. The digital divide raises issues of equity, access and influence.' },
    { t: 'mc', q: 'AP-style: Which of the following actions is most likely to <b>reduce</b> the digital divide?', a: ['Offering a faster, more expensive Internet plan in cities that already have service', 'Providing low-cost Internet service and devices to households that do not have them', 'Requiring all job applications to be submitted online', 'Releasing a new phone with a larger screen'], c: 1,
      why: 'The divide is about who lacks access. Low-cost service and devices for those households directly close the gap.' }
  ],
  teacher: {
    overview: 'Students define the digital divide and examine the socioeconomic, geographic and demographic factors behind it. They analyze how unequal access affects school, work and health, evaluate which actions reduce or widen the gap, and connect the topic to equity in the design of computing innovations.',
    objectives: ['Define the digital divide.', 'Identify socioeconomic, geographic and demographic causes.', 'Explain how lack of access affects opportunities.', 'Evaluate actions that reduce or widen the divide.', 'Explain that individuals, organizations and governments can affect the divide.'],
    skills: [['Computing innovations', 'explain how access to computing differs among groups'], ['Responsible computing', 'evaluate solutions for equity and access'], ['Data analysis', 'interpret information about access']],
    csta: ['3B-IC-26', '3A-IC-24', '3A-IC-25'], cte: ['8.0', '5.0', '2.0'],
    wida: ['describe causes with "because": "Some people lack access because ___"', 'sort action cards into "reduces" and "widens"', 'write one solution using the frame "One way to reduce the digital divide is ___"'],
    warmup: { title: 'A day offline', scene: { note: 'Imagine you have no Internet and no device for one full week.\nList three things that become harder.' },
      prompt: 'Share your list. Which item would hurt your schoolwork the most?', reveal: 'For many people this is everyday life, not a thought experiment. The gap between people with and without access is called the digital divide.' },
    teach: [
      { kicker: 'Big idea', title: 'The digital divide', html: '<p>The gap between people who <b>have access</b> to computing and the Internet and people who <b>do not</b>.</p>', note: 'Emphasize that it exists inside your own community, not only between countries.' },
      { kicker: 'Causes', title: 'Why the gap exists', cards: [['Socioeconomic', 'Cost of devices and service'], ['Geographic', 'Rural or remote areas'], ['Demographic', 'Age, language, disability'], ['Infrastructure', 'Cables, towers, electricity']], note: 'Have students give a local example of each.' },
      { kicker: 'Act', title: 'Closing the gap', cards: [['Libraries and schools', 'Free devices and Wi-Fi'], ['Low-cost programs', 'Affordable service'], ['Build networks', 'Reach rural areas'], ['Teach skills', 'Digital literacy classes']], note: 'AP questions ask which action reduces the divide. The answer gives access to people who lack it.' }
    ],
    guided: { title: 'Reduce or widen?', items: [['Free Wi-Fi on school buses', 'Reduces'], ['Tickets sold only through a smartphone app', 'Widens'], ['Loaning hotspots from the library', 'Reduces'], ['Online-only tutoring with no in-person option', 'Widens']] },
    misconceptions: ['"Everyone has the Internet now." Many people have no access, or only slow or shared access.', '"The digital divide is only about poor countries." It exists within every country and community.', '"Giving out devices solves everything." People also need service, skills and support.'],
    career: 'Network planners, librarians, nonprofit technologists and policy makers work to bring affordable access and digital skills to more communities.',
    exit: { scene: { note: 'A city offers vaccine appointments only on a website.' }, qs: ['Who might be left out?', 'Which kind of factor is the cause for a person who cannot afford Internet?', 'Suggest one fix.'], a: 'People without Internet, devices or digital skills · socioeconomic · add a phone line or in-person sign-up, or public computers' },
    classwork: {
      A: { title: 'Name the cause', skill: 'Computing innovations', instr: 'Write socioeconomic, geographic or demographic for each situation.', cols: ['Situation', 'Kind of cause'],
        rows: [['An island has no undersea Internet cable', 'Geographic'], ['A family must choose between Internet service and other bills', 'Socioeconomic'], ['A grandparent has never used a touch screen', 'Demographic'], ['A student lives in a canyon with no cell signal', 'Geographic'], ['A job seeker cannot afford a computer', 'Socioeconomic']] },
      B: { title: 'Plan for everyone', skill: 'Responsible computing', scene: { note: 'Next year, your school will give all tests on a website that students open at home.\nA survey shows 1 in 6 students has no reliable Internet at home.' },
        qs: [['Explain how this plan could widen the digital divide.', 2, 'Students without reliable Internet could miss tests or do worse for reasons that have nothing to do with what they know.'], ['Suggest two changes that would make the plan fair.', 3, 'For example: give tests during class, lend hotspots or devices, open the computer lab after school, or offer a paper option.']] },
      C: { title: 'Who can help?', skill: 'Responsible computing', instr: 'Write one action each group could take to reduce the digital divide.',
        items: [['An individual', 'Volunteer to teach computer skills or donate a working device.'], ['A company', 'Offer low-cost plans or build service in areas without it.'], ['A government', 'Pay for rural broadband or free public Wi-Fi.']] },
      D: [
        { q: 'The digital divide refers to differences in:', a: ['The speed of different processors', 'Access to computing devices and the Internet', 'The number of bits in a byte', 'Programming languages'], c: 1 },
        { q: 'Which factor is a geographic cause of the digital divide?', a: ['The cost of a laptop', 'Living far from Internet infrastructure', 'A person\'s age', 'A person\'s language'], c: 1 },
        { q: 'Which action would most likely widen the digital divide?', a: ['Free public Wi-Fi in parks', 'A device loan program at school', 'Moving a public service to an app that needs the newest phones', 'Free digital skills classes'], c: 2 },
        { q: 'Why does the digital divide matter?', a: ['It affects access to education, jobs and services', 'It makes computers slower', 'It only affects video games', 'It does not matter'], c: 0 }
      ],
      reflect: ['Where in your community can someone get free Internet access? Is it enough?', 'Answers vary: libraries, schools, community centers. Look for thoughtful reasons about hours, distance or number of devices.'],
      E: { pics: [['📶❌ The gap in access to technology is the digital…', ['divide', 'drive', 'data'], 0], ['⚖️ A word for fairness is…', ['equity', 'entropy', 'overflow'], 0]],
        bank: ['access', 'cost', 'rural', 'library'], frames: [['Some people do not have ___ to the Internet.', 'access'], ['One cause is the ___ of devices.', 'cost'], ['___ areas may have no fast Internet.', 'rural'], ['A ___ can offer free computers.', 'library']] }
    }
  }
});
CSPC.lesson({
  id: '5.3', title: 'Computing Bias', tagline: 'How unfairness gets into programs and data, and how to reduce it',
  goal: 'Explain how bias can enter computing innovations through data and design choices, recognize biased outcomes, and describe ways to reduce bias.',
  learn: [
    { h: 'What is computing bias?', html: `<p><b>Bias</b> is unfair treatment that favors some people or groups over others. Computing innovations can <b>reflect</b> the biases that already exist in the world, because people write the programs and people create the data.</p>
      <p>A program is not automatically fair just because a computer runs it.</p>` },
    { h: 'Bias in data', html: `<p>Many programs learn from examples. If the examples leave out some groups, or contain unfair decisions from the past, the program <b>repeats</b> that unfairness.</p>`,
      scene: { table: [['What the program learned from', 'Biased result'], ['Photos of mostly light-skinned faces', 'Makes more mistakes on darker-skinned faces'], ['Voices with one accent', 'Does not understand other accents well'], ['Past hiring records that favored one group', 'Recommends that group more often'], ['Health data from adults only', 'Gives poor advice for children']] } },
    { h: 'Bias in design', html: `<p>Bias can be built in at <b>any level</b> of software development: who the designers imagine the user to be, what the program measures, and who tests it.</p>
      <p>A sign-up form that allows only short last names, or an app tested only by right-handed adults, leaves real people out.</p>` },
    { h: 'Reducing bias', html: `<p>Programmers should take action to <b>reduce bias</b>:</p>
      <ul><li>Use data that represents <b>all</b> the people the program will affect.</li><li>Build <b>diverse teams</b> and ask for feedback from many kinds of users.</li>
      <li><b>Test</b> the results for different groups and compare them.</li><li>Let people <b>question and correct</b> the program's decisions.</li></ul>` }
  ],
  vocab: [['bias', 'unfair treatment that favors some people or groups over others', 'sesgo'],
    ['algorithmic bias', 'unfair results produced by a program', 'sesgo algorítmico'],
    ['training data', 'the examples a program learns from', 'datos de entrenamiento'],
    ['representative', 'including all the kinds of people or cases that matter', 'representativo'],
    ['diverse', 'made up of people with different backgrounds and experiences', 'diverso'],
    ['fairness', 'treating people in a just and equal way', 'equidad / justicia']],
  frames: ['This program is biased because ___.', 'The data left out ___.', 'A group that could be harmed is ___.', 'To reduce the bias, the team should ___.'],
  recap: 'Computing innovations can reflect human bias through unrepresentative data and narrow design choices, at any stage of development. Reduce bias with representative data, diverse teams, testing across groups and ways to correct decisions.',
  challenges: [
    { t: 'mc', q: 'A program that reviews job applications learned from ten years of a company\'s hiring decisions, and the company mostly hired people from one neighborhood. What is the likely result?', a: ['The program will be perfectly fair', 'The program will tend to favor applicants from that neighborhood', 'The program will stop working', 'The program will ignore all data'], c: 1,
      why: 'A program that learns from biased past decisions repeats them. The data carried the bias into the software.' },
    { t: 'mc', q: 'Why can a computer program be biased?', a: ['Computers have opinions', 'People write the programs and choose the data, so human bias can be built in', 'Electricity is unfair', 'Only old programs are biased'], c: 1,
      why: 'Programs reflect the choices and data of the people who make them.' },
    { t: 'sort', q: 'Is the data set likely to be representative for an app meant for <b>all students in a state</b>?', bins: ['Representative', 'Likely biased'],
      items: [['Survey answers from students at one private school', 1], ['A random sample of students from every district', 0], ['Data from students who own the newest phone', 1], ['Records from city, suburban and rural schools of all sizes', 0], ['Answers from students in one after-school club', 1]],
      why: 'Representative data includes every kind of student the app will serve. Data from one school, one club or one phone model leaves groups out.' },
    { t: 'multi', q: 'Which actions help <b>reduce</b> bias in a computing innovation? Choose all that apply.',
      a: ['Testing the program with people from many different groups', 'Using data that includes all the kinds of people it will affect', 'Having a diverse team review the design', 'Assuming the computer is always fair', 'Collecting more data from the same single group'], c: [0, 1, 2],
      why: 'Testing across groups, representative data and diverse teams reduce bias. Trusting the computer blindly or adding more of the same data does not.' },
    { t: 'mc', q: 'A voice assistant understands some accents much better than others. What is the most likely cause?', a: ['The microphone is broken', 'It was trained mostly on recordings of a few accents', 'Accents use different electricity', 'The users are speaking incorrectly'], c: 1,
      why: 'If the training data contains few examples of an accent, the program performs worse for people who speak with it.' },
    { t: 'spot', title: 'Find the bias', q: 'A team builds an app to recommend scholarships. Tap every choice that could <b>introduce bias</b>.',
      lines: ['Using data from students at only three wealthy schools', 'Asking students from many backgrounds to test the app', 'Showing scholarships only to students with the newest phones', 'Comparing results for different groups of students', 'Having all design decisions made by people from one background'], c: [0, 2, 4],
      hint: 'Which choices leave some students out?',
      why: 'Narrow data, limiting who sees results and a team with a single point of view can each introduce bias. Broad testing and comparing groups reduce it.' },
    { t: 'mc', q: 'A photo app\'s automatic filter was tested only on the developers\' own faces. Later, users report it works poorly for their skin tones. At which stage was bias introduced?', a: ['Only when users downloaded it', 'During development, in the choice of who and what to test', 'In the phone\'s battery', 'It was not biased'], c: 1,
      why: 'Bias can be embedded at any level of development. Here it entered through narrow testing.' },
    { t: 'mc', q: 'A company says: "Our loan program is run by a computer, so it cannot be unfair." Which response is best?', a: ['That is correct, computers are neutral', 'A program can still be biased if its data or rules reflect unfair patterns', 'Computers should never be used for decisions', 'Unfairness only matters for people, not programs'], c: 1,
      why: 'Automated decisions can hide bias behind the appearance of objectivity. The data and rules must be checked.' },
    { t: 'order', q: 'A team finds that its app gives worse results for one group of users. Put the steps to fix it in a sensible order.',
      items: ['Measure the results separately for each group', 'Find out what is missing or unfair in the data or design', 'Add representative data and change the design', 'Test again with users from every group', 'Keep checking after the update is released'],
      why: 'Measure, find the cause, fix it, retest with everyone, and keep monitoring.' },
    { t: 'sort', q: 'Where did the bias come from?', bins: ['Biased data', 'Biased design choice'],
      items: [['A health app learned only from data about men', 0], ['A form requires a first and last name of at least 3 letters each', 1], ['A translation tool trained mostly on formal writing', 0], ['A game controller is built only for large hands', 1], ['A face unlock feature was trained on few older faces', 0]],
      why: 'Some bias comes from the examples a program learns from. Other bias comes from decisions about how the product must be used.' },
    { t: 'type', q: 'What word describes data that includes all the kinds of people a program will affect? (It starts with "rep".)', ans: ['representative', 'representative data'], ph: 'one word',
      hint: 'rep _ _ _ _ _ _ _ _ _ _ e', why: 'Representative data includes every group that matters, which helps a program work fairly for everyone.' },
    { t: 'mc', q: 'AP-style: A city uses a program to decide where to send road repair crews. The program uses reports submitted through a smartphone app. Which of the following is the most likely source of bias?', a: ['Roads in neighborhoods where fewer people use the app will be reported and repaired less often', 'The program will run too slowly', 'Smartphones cannot take pictures of roads', 'Repair crews will work too fast'], c: 0,
      why: 'The data only comes from people who have and use the app. Neighborhoods with fewer smartphone users are underrepresented, so their roads get less attention.' }
  ],
  teacher: {
    overview: 'Students learn that computing innovations can reflect existing human biases. They trace bias to unrepresentative data and to design and testing decisions made at any level of development, recognize biased outcomes in scenarios, and propose actions that reduce bias, such as representative data, diverse teams and testing across groups.',
    objectives: ['Define bias in computing.', 'Explain how biased or incomplete data leads to biased results.', 'Explain how design and testing choices can introduce bias.', 'Recognize a biased outcome and who it affects.', 'Describe actions that reduce bias.'],
    skills: [['Responsible computing', 'explain how bias exists in computing innovations'], ['Data analysis', 'judge whether data is representative'], ['Computational solution design', 'propose ways to reduce bias']],
    csta: ['3A-IC-25', '3A-IC-24', '3B-IC-25'], cte: ['8.0', '5.0', '9.0'],
    wida: ['explain a cause and effect: "The data left out ___, so ___"', 'sort data set cards into "representative" and "likely biased"', 'suggest a fix using "The team should ___"'],
    warmup: { title: 'The class survey', scene: { note: 'To choose the music for a school dance, the committee asks only the students in the marching band.' },
      prompt: 'Will the playlist be fair for the whole school? Why or why not?', reveal: 'Probably not. The band members may not represent everyone\'s taste. Programs that learn from a narrow group have the same problem.' },
    teach: [
      { kicker: 'Big idea', title: 'Bias in computing', html: '<p>Programs can <b>reflect human bias</b>.</p><p>People write the code and create the data.</p>', note: 'Stress: a computer is not automatically fair.' },
      { kicker: 'Sources', title: 'Where bias comes from', cards: [['Data', 'Missing or unfair examples'], ['Design', 'Who the product assumes you are'], ['Testing', 'Who tried it before release'], ['Any level', 'Bias can enter at every stage']], note: 'Use the table from the Learn page. Ask who is harmed in each row.' },
      { kicker: 'Act', title: 'Reducing bias', cards: [['Representative data', 'Include everyone affected'], ['Diverse teams', 'More points of view'], ['Test by group', 'Compare the results'], ['Appeal', 'Let people correct decisions']], note: 'Link back to Lesson 1.1 on diverse teams and Lesson 2.3 on bias in data.' }
    ],
    guided: { title: 'Biased or not?', items: [['A spell checker trained only on American spelling, used worldwide', 'Biased data'], ['A survey sent to a random sample of all users', 'Representative'], ['A hand dryer sensor tested on only a few skin tones', 'Biased testing'], ['An app reviewed by a team with many backgrounds', 'Reduces bias']] },
    misconceptions: ['"Computers are objective, so their decisions are fair." Programs reflect their data and designers.', '"More data fixes bias." More data from the same narrow group keeps the bias.', '"Bias is always on purpose." Most computing bias is unintentional.'],
    career: 'Data scientists, AI ethicists and UX researchers audit programs for bias before and after release so that products work for everyone.',
    exit: { scene: { note: 'A program that predicts which students need tutoring was trained on data from one large city high school.\nIt will be used in small rural schools.' }, qs: ['Why might it be biased?', 'Who could be harmed?', 'Name one way to reduce the bias.'], a: 'The data does not represent rural schools · rural students who need help but are not flagged, or who are flagged wrongly · add data from rural schools and test the results there' },
    classwork: {
      A: { title: 'Spot the source', skill: 'Responsible computing', instr: 'Write the likely source of bias: data, design or testing.', cols: ['Situation', 'Source of bias'],
        rows: [['A hiring tool learned from past decisions that favored one group', 'Data'], ['An app\'s buttons are too small for people with limited hand control', 'Design'], ['A camera feature was tried only by the engineers', 'Testing'], ['A map app learned from data collected only in big cities', 'Data'], ['A form has no way to enter a name with an accent mark', 'Design']] },
      B: { title: 'Case study', skill: 'Data analysis', scene: { note: 'A music app recommends new songs.\nIt learned from the listening history of its first 10,000 users,\nwho were almost all college students in one country.' },
        qs: [['Explain why the recommendations may be biased.', 2, 'The data represents only one age group in one country, so the app will favor the music that group likes.'], ['Who may get poor recommendations? Give two ways to reduce the bias.', 3, 'Older and younger listeners and people in other countries. Add listening data from many ages and countries, and test the recommendations with those groups.']] },
      C: { title: 'Fix it', skill: 'Computational solution design', instr: 'Suggest one way to reduce the bias.',
        items: [['A speech tool works poorly for children\'s voices.', 'Add recordings of children to the training data and test with children.'], ['An online form allows only one last name.', 'Change the design to accept any name format.'], ['A team of five similar people designs an app for a whole city.', 'Add people with different backgrounds or gather feedback from many residents.']] },
      D: [
        { q: 'Which best explains how bias gets into a computing innovation?', a: ['Computers make random choices', 'It reflects the data and decisions of the people who created it', 'Bias comes only from hardware', 'It cannot happen'], c: 1 },
        { q: 'A program is trained mostly on data from one group. What is the most likely result?', a: ['It works best for that group', 'It works equally well for everyone', 'It works best for other groups', 'It cannot run'], c: 0 },
        { q: 'Which action is most likely to reduce bias?', a: ['Using less data', 'Testing only with the development team', 'Using data that represents all affected groups', 'Hiding how the program works'], c: 2 },
        { q: 'At which stage of software development can bias be introduced?', a: ['Only when collecting data', 'Only when testing', 'Only after release', 'At any stage'], c: 3 }
      ],
      reflect: ['Have you ever used technology that did not work well for you or someone you know? What might have caused it?', 'Answers vary: voice assistants, autocorrect with names, sensors. Look for a link to data or design that left people out.'],
      E: { pics: [['⚖️❌ Unfair treatment of some groups is…', ['bias', 'binary', 'bandwidth'], 0], ['👥🌍 A team with many backgrounds is…', ['diverse', 'sorted', 'lossy'], 0]],
        bank: ['bias', 'data', 'diverse', 'test'], frames: [['___ means some people are treated unfairly.', 'bias'], ['Programs learn from ___.', 'data'], ['A ___ team notices more problems.', 'diverse'], ['We ___ the program with many groups.', 'test']] }
    }
  }
});
CSPC.lesson({
  id: '5.4', title: 'Crowdsourcing', tagline: 'Citizen science and getting help, ideas and money from many people online',
  goal: 'Explain how the Internet lets many people contribute to one project through crowdsourcing and citizen science, and weigh the benefits and limits.',
  learn: [
    { h: 'Many people, one project', html: `<p><b>Crowdsourcing</b> means getting input, information, work or money from a <b>large number of people</b>, usually over the Internet.</p>
      <ul><li>An online encyclopedia written by volunteers.</li><li>Drivers reporting traffic jams in a map app.</li><li>Reviews of restaurants and products.</li><li><b>Crowdfunding:</b> many people each give a little money to start a project.</li></ul>` },
    { h: 'Citizen science', html: `<p><b>Citizen science</b> is scientific research done with help from the public. People who are not scientists use their <b>own devices</b> to collect or analyze data.</p>`,
      scene: { table: [['Project idea', 'What volunteers do'], ['Bird counts', 'Report the birds they see in their neighborhood'], ['Galaxy sorting', 'Look at telescope photos and classify shapes'], ['Weather stations', 'Share rain and temperature readings from home'], ['Earthquake detection', 'Phones sense shaking and send the data']] },
      tip: 'Scientists get far more data, from far more places, than their own team could ever collect.' },
    { h: 'Why it works', html: `<p>The Internet and distributed computing let people in different places work on the same problem. Crowdsourcing offers:</p>
      <ul><li><b>Scale:</b> thousands of people can do what a small team cannot.</li><li><b>Diverse perspectives</b> and local knowledge.</li>
      <li><b>Speed and low cost.</b></li><li><b>Human skills</b> for tasks that are hard for computers, like describing a photo.</li></ul>` },
    { h: 'Limits and risks', html: `<p>Crowdsourced information can be <b>wrong, biased or fake</b>. Good projects check quality by comparing many answers, using moderators and asking experts to review.</p>
      <p>Other concerns: volunteers' <b>privacy</b>, giving <b>credit</b> fairly, and missing voices when the crowd is not diverse (people without Internet access cannot take part).</p>` }
  ],
  vocab: [['crowdsourcing', 'getting input, work or money from many people, usually online', 'colaboración colectiva'],
    ['citizen science', 'scientific research in which members of the public help collect or analyze data', 'ciencia ciudadana'],
    ['crowdfunding', 'raising money for a project from many people online', 'financiación colectiva'],
    ['volunteer', 'a person who helps without being paid', 'voluntario'],
    ['contributor', 'a person who adds information or work to a project', 'colaborador'],
    ['moderator', 'a person who checks what others post or submit', 'moderador'],
    ['reliability', 'how much information can be trusted', 'fiabilidad']],
  frames: ['Crowdsourcing helps because ___.', 'In this citizen science project, volunteers ___.', 'One risk of crowdsourced information is ___.', 'The project can check quality by ___.'],
  recap: 'Crowdsourcing gathers input, work or money from many people online. Citizen science uses the public\'s own devices to collect and analyze data. It gives scale, speed and diverse views, but the results must be checked for errors and bias.',
  challenges: [
    { t: 'mc', q: 'What is crowdsourcing?', a: ['Storing files on a crowd of servers', 'Getting input, work or money from a large number of people, usually over the Internet', 'A way to compress data', 'A crowded computer network'], c: 1,
      why: 'Crowdsourcing uses the contributions of many people to solve a problem or create something.' },
    { t: 'sort', q: 'Is it an example of crowdsourcing?', bins: ['Crowdsourcing', 'Not crowdsourcing'],
      items: [['Thousands of drivers report potholes in an app', 0], ['One author writes a textbook alone', 1], ['Volunteers around the world translate a website', 0], ['A scientist analyzes her own data with one computer', 1], ['People each give 10 dollars online to fund a new game', 0], ['Shoppers write reviews that others read before buying', 0]],
      why: 'Crowdsourcing combines contributions from many people. One person working alone is not crowdsourcing.' },
    { t: 'mc', q: 'Students across the country measure rainfall at home and upload the results for climate researchers. What is this called?', a: ['Citizen science', 'Lossy compression', 'A simulation', 'Parallel computing'], c: 0,
      why: 'Members of the public are collecting scientific data with their own equipment for researchers: citizen science.' },
    { t: 'multi', q: 'Which are benefits of citizen science for researchers? Choose all that apply.',
      a: ['Much more data than a small team could collect', 'Data from many different locations', 'Lower cost', 'A guarantee that every measurement is correct', 'No need to check the data'], c: [0, 1, 2],
      why: 'Citizen science gives scale, coverage and low cost. The data can still contain errors, so it must be checked.' },
    { t: 'mc', q: 'An online encyclopedia lets anyone edit its articles. What is the most important concern?', a: ['Articles might load slowly', 'Some information may be wrong or biased, so it must be checked', 'There are too few articles', 'Only experts can read it'], c: 1,
      why: 'Open contribution brings scale and speed, but quality control such as sources, reviewers and edit histories is needed.' },
    { t: 'mc', q: 'A project asks 20 volunteers to classify each telescope photo and accepts the answer most of them choose. Why?', a: ['To make the project slower', 'Comparing many answers helps catch individual mistakes', 'Because computers cannot store photos', 'To avoid using volunteers'], c: 1,
      why: 'Having several people do the same task and comparing results is a common way to improve the quality of crowdsourced data.' },
    { t: 'spot', title: 'Check the quality', q: 'Tap every method that helps a crowdsourcing project keep its information <b>reliable</b>.',
      lines: ['Ask several people to do the same task and compare answers', 'Accept every submission without looking', 'Have moderators or experts review contributions', 'Let users report mistakes', 'Delete the history of who changed what'], c: [0, 2, 3],
      hint: 'Which methods catch errors?',
      why: 'Comparing answers, expert or moderator review and user reports catch errors. Accepting everything or hiding the history does not.' },
    { t: 'mc', q: 'What makes large crowdsourcing projects possible today?', a: ['Faster printers', 'The Internet, which connects many people in different places', 'Larger keyboards', 'Paper surveys'], c: 1,
      why: 'Widespread Internet access lets huge numbers of people contribute from anywhere.' },
    { t: 'sort', q: 'Benefit or concern of crowdsourcing?', bins: ['Benefit', 'Concern'],
      items: [['Solves big problems quickly', 0], ['Some contributions are wrong or fake', 1], ['Brings in ideas from many backgrounds', 0], ['Volunteers\' personal data might be exposed', 1], ['People without Internet access are left out', 1], ['Costs less than hiring a large team', 0]],
      why: 'Crowdsourcing offers scale, diversity and low cost. It also raises quality, privacy and participation concerns.' },
    { t: 'order', q: 'A scientist starts a citizen science project to track butterflies. Put the steps in order.',
      items: ['Decide what question to answer and what data is needed', 'Build an app where volunteers can upload sightings', 'Volunteers submit photos and locations', 'Check the submissions for mistakes', 'Analyze the data and share the results'],
      why: 'Plan the question, build the tool, collect, check quality, then analyze and share.' },
    { t: 'type', q: 'What is the word for raising money for a project from many people online? (It starts with "crowd".)', ans: ['crowdfunding', 'crowd funding', 'crowd-funding'], ph: 'one word',
      near: ['crowdsourc', 'That is the general idea. Which word is specifically about money?'], hint: 'crowd + another word for giving money to a project',
      why: 'Crowdfunding is crowdsourcing money: many people each contribute a small amount.' },
    { t: 'mc', q: 'AP-style: A research team wants to identify animals in 2 million photos from forest cameras. The team has five members. Which approach best uses crowdsourcing?', a: ['The five members look at every photo themselves', 'The team posts the photos online and asks volunteers to label the animals, with several volunteers checking each photo', 'The team deletes most of the photos', 'The team buys a faster camera'], c: 1,
      why: 'Many volunteers can label far more photos than five people can, and having several volunteers label each photo helps keep the results accurate.' }
  ],
  teacher: {
    overview: 'Students learn how widespread Internet access makes crowdsourcing and citizen science possible. They identify examples, explain the benefits of scale, speed, cost and diverse perspectives, and evaluate the limits: errors, bias, privacy and unequal participation. They also describe methods for checking the quality of crowdsourced data.',
    objectives: ['Define crowdsourcing, citizen science and crowdfunding.', 'Identify examples of crowdsourcing.', 'Explain benefits of crowdsourcing and citizen science.', 'Describe risks such as incorrect or biased contributions.', 'Describe ways to check the quality of crowdsourced data.'],
    skills: [['Computing innovations', 'explain how people collaborate at scale using the Internet'], ['Data analysis', 'judge the reliability of crowdsourced data'], ['Responsible computing', 'consider privacy and credit for contributors']],
    csta: ['3A-IC-27', '3A-IC-24', '3A-DA-11'], cte: ['9.0', '4.0', '5.0'],
    wida: ['give an example using "Many people ___ so that ___"', 'sort cards into "benefit" and "concern"', 'explain how to check data with "One way to check is ___"'],
    warmup: { title: 'Count the birds', scene: { note: 'A scientist wants to know how many robins live in your whole state.\nShe has one helper and three months.' },
      prompt: 'How could she get enough data? Who could help?', reveal: 'Ask thousands of people to report the robins they see in an app. That is citizen science, a kind of crowdsourcing.' },
    teach: [
      { kicker: 'Big idea', title: 'Crowdsourcing', html: '<p>Getting <b>input, work or money</b> from <b>many people</b> online.</p><p>Reviews, traffic reports, shared encyclopedias, crowdfunding.</p>', note: 'Ask students which crowdsourced information they used this week.' },
      { kicker: 'Science', title: 'Citizen science', cards: [['Who', 'Members of the public'], ['How', 'Their own devices'], ['What', 'Collect or analyze data'], ['Why', 'More data from more places']], note: 'Show a real citizen science project site if time allows.' },
      { kicker: 'Think', title: 'Benefits and limits', cards: [['Scale and speed', 'Thousands of helpers'], ['Diverse views', 'Local knowledge'], ['Errors and bias', 'Check the quality'], ['Privacy and credit', 'Protect and thank contributors']], note: 'AP questions ask for a benefit of citizen science or how the Internet enables it.' }
    ],
    guided: { title: 'Crowdsourcing or not?', items: [['Users vote on the best answer in a help forum', 'Crowdsourcing'], ['A company hires one expert to write a report', 'Not crowdsourcing'], ['Volunteers measure air quality with home sensors for a study', 'Citizen science'], ['2,000 people each pledge money for a new board game', 'Crowdfunding']] },
    misconceptions: ['"Crowdsourced information is always wrong." With good checks it can be very accurate.', '"Crowdsourced information is always right." Any contribution may be mistaken or biased.', '"Citizen science needs trained scientists." Its strength is that anyone can take part.'],
    career: 'Scientists, open-source developers and community managers design projects that organize the work of thousands of online volunteers.',
    exit: { scene: { note: 'An app asks hikers to photograph and report trail damage in national parks.' }, qs: ['Is this crowdsourcing? Why?', 'Name one benefit for park rangers.', 'Name one way to check the reports.'], a: 'Yes, many people contribute information online · many more reports from many trails at low cost · compare several reports of the same place, or have a ranger review them' },
    classwork: {
      A: { title: 'What kind?', skill: 'Computing innovations', instr: 'Write crowdsourcing, citizen science or crowdfunding (citizen science and crowdfunding are kinds of crowdsourcing).', cols: ['Example', 'Kind'],
        rows: [['People report flooding on a city map', 'Crowdsourcing'], ['Volunteers count frogs for university researchers', 'Citizen science'], ['Fans give money online to help a band record an album', 'Crowdfunding'], ['Users add missing roads to an open map', 'Crowdsourcing'], ['Home computers analyze protein data for medical research', 'Citizen science']] },
      B: { title: 'Design a project', skill: 'Data analysis', scene: { note: 'Your class wants to find out which streets near school have the most litter.\nYou have 30 students with phones and two weeks.' },
        qs: [['Describe how you would crowdsource the data. What would each student report?', 3, 'Each student photographs and reports litter with the street name and date in a shared form or map.'], ['Name one problem that could make the data unreliable, and how you would fix it.', 2, 'For example students counting differently or reporting the same street twice. Agree on rules and compare several reports for each street.']] },
      C: { title: 'Benefit or concern?', skill: 'Responsible computing', instr: 'Write benefit or concern and explain.',
        items: [['A review site has thousands of honest ratings.', 'Benefit: lots of information from many people.'], ['A company pays for fake five-star reviews.', 'Concern: crowdsourced information can be false.'], ['A project publishes volunteers\' home addresses with their data.', 'Concern: privacy of contributors.']] },
      D: [
        { q: 'Which is the best example of citizen science?', a: ['A scientist publishes a paper', 'Volunteers record the temperature in their yards and share it with researchers', 'A company sells weather apps', 'A student reads a science book'], c: 1 },
        { q: 'What has made large-scale crowdsourcing possible?', a: ['Widespread access to the Internet', 'Faster printers', 'Bigger monitors', 'Longer school days'], c: 0 },
        { q: 'Which is a concern with crowdsourced data?', a: ['There is too little of it', 'Some contributions may be inaccurate or biased', 'It always costs more than expert data', 'It cannot be shared online'], c: 1 },
        { q: 'Why might a project ask several volunteers to complete the same task?', a: ['To waste time', 'To compare answers and catch errors', 'To use more electricity', 'To hide the results'], c: 1 }
      ],
      reflect: ['If you could start a citizen science project in your town, what would you study?', 'Answers vary. Look for a clear question and data that many people could realistically collect.'],
      E: { pics: [['👥➡️📊 Getting help from many people online is…', ['crowdsourcing', 'compression', 'conditionals'], 0], ['🔬🧑‍🤝‍🧑 The public helping with research is citizen…', ['science', 'search', 'sorting'], 0]],
        bank: ['many', 'Internet', 'check', 'volunteers'], frames: [['Crowdsourcing uses ___ people.', 'many'], ['The ___ connects the contributors.', 'Internet'], ['We must ___ the data for mistakes.', 'check'], ['Citizen science uses ___.', 'volunteers']] }
    }
  }
});
CSPC.lesson({
  id: '5.5', title: 'Legal and Ethical Concerns', tagline: 'Intellectual property, copyright, licenses, open source and plagiarism',
  goal: 'Explain how intellectual property is protected and shared, choose legal and ethical ways to use the work of others, and recognize plagiarism.',
  learn: [
    { h: 'Intellectual property and copyright', html: `<p><b>Intellectual property</b> is something a person creates with their mind: a song, a story, a photo, a program. Material created on a computer belongs to its <b>creator</b> or an organization.</p>
      <p><b>Copyright</b> is the legal right of creators to control how their work is copied and shared. It applies automatically, even when there is no © symbol. Using copyrighted work without permission can be <b>illegal</b>.</p>` },
    { h: 'Ways creators share', html: `<p>Creators can choose to share their work more freely:</p>`,
      scene: { table: [['Term', 'What it means'], ['Creative Commons', 'A public license: the creator states in advance how others may use the work (for example with credit, or not for money)'], ['Open source', 'Software whose code is freely available for anyone to use, study, change and share'], ['Open access', 'Research and data that anyone can read online for free'], ['Public domain', 'Work with no copyright restrictions']] },
      tip: 'Always read the license. "Free to see online" does not mean "free to use any way you want".' },
    { h: 'Plagiarism', html: `<p><b>Plagiarism</b> is presenting someone else's work or ideas as your own. It is unethical, and it has serious consequences in school and at work.</p>
      <p>In programming, copying code without credit is plagiarism. When you use or adapt code, images or ideas from others, <b>cite the source</b> and follow its license.</p>`,
      scene: { code: '// Sorting code adapted from an open-source project by J. Rivera\n// License: MIT. Changes: sorts by date instead of name.\nPROCEDURE sortByDate(items)\n{\n   ...\n}' } },
    { h: 'Legal and ethical are different', html: `<p><b>Legal</b> means allowed by law. <b>Ethical</b> means doing what is right. Something can be legal but still unethical.</p>
      <p>Computing raises many such questions: sharing music and movies without permission, collecting more data about users than needed, software that tracks people, and AI tools trained on other people's work.</p>` }
  ],
  vocab: [['intellectual property', 'something created with the mind, such as writing, music, art or code', 'propiedad intelectual'],
    ['copyright', 'the legal right of a creator to control how their work is copied and shared', 'derechos de autor'],
    ['license', 'the rules for how a work may be used', 'licencia'],
    ['Creative Commons', 'public licenses that let creators say in advance how their work may be used', 'Creative Commons'],
    ['open source', 'software whose code anyone may use, study, change and share', 'código abierto'],
    ['open access', 'research and data that is free for anyone to read online', 'acceso abierto'],
    ['plagiarism', 'presenting someone else\'s work as your own', 'plagio'],
    ['cite', 'tell where a work or idea came from', 'citar']],
  frames: ['This work belongs to ___ because ___.', 'I may use this if I ___.', 'This is plagiarism because ___.', 'This is legal, but it may be unethical because ___.'],
  recap: 'Creators own their intellectual property, and copyright protects it. Creative Commons, open source and open access let creators share on stated terms. Always follow the license and cite sources; presenting others\' work as your own is plagiarism.',
  challenges: [
    { t: 'sort', q: 'Match each description to the correct term.', bins: ['Copyright', 'Creative Commons', 'Open source'],
      items: [['A legal right that protects a creator\'s work automatically', 0], ['A public license that says how others may reuse a photo', 1], ['Software code that anyone can read, change and share', 2], ['Stops others from selling copies of a novel without permission', 0], ['A license label such as "free to use with credit"', 1], ['A web browser whose code is published for volunteers to improve', 2]],
      why: 'Copyright protects work by default. Creative Commons licenses tell the public how a work may be reused. Open source makes program code freely available.' },
    { t: 'mc', q: 'A student finds a photo online with no © symbol and no license information. What should the student assume?', a: ['It is free to use for anything', 'It is protected by copyright, so permission is needed or another image should be found', 'Photos cannot be copyrighted', 'It is open source'], c: 1,
      why: 'Copyright applies automatically. With no license that allows reuse, you need permission.' },
    { t: 'mc', q: 'A programmer copies a classmate\'s procedure into a project and turns it in without mentioning the classmate. What is this?', a: ['Open source', 'Plagiarism', 'Crowdsourcing', 'Fair testing'], c: 1,
      why: 'Presenting someone else\'s code as your own is plagiarism. Code that you use or adapt must be credited.' },
    { t: 'multi', q: 'A student wants background music for a video project. Which choices are <b>legal and ethical</b>? Choose all that apply.',
      a: ['Use a song with a Creative Commons license and follow its rules', 'Compose and record original music', 'Download a popular song from a file-sharing site', 'Ask the musician for permission and get a yes', 'Record a hit song from a streaming app and remove the artist\'s name'], c: [0, 1, 3],
      why: 'Licensed music, your own music and music used with permission are fine. Taking a copyrighted song without permission is not.' },
    { t: 'mc', q: 'What does it mean when software is <b>open source</b>?', a: ['It has no rules at all', 'Its source code is freely available for people to use, study, change and share under its license', 'It only runs on open computers', 'It was written by one person'], c: 1,
      no: { 0: 'Open source software still has a license that must be followed.' },
      why: 'Open source code is public and may be reused and improved, following the terms of its license.' },
    { t: 'spot', title: 'Give credit', mono: true, q: 'A student adapted code from an open-source project. Tap every comment line that is a <b>good citation</b>.',
      lines: ['// I wrote all of this myself', '// Timer code adapted from an open-source project by K. Osei', '// Source: the project page, MIT license', '// Changes: added a pause button', '// TODO fix later'], c: [1, 2, 3],
      hint: 'Good credit says whose work it is, where it came from, and what you changed.',
      why: 'A good citation names the author, the source and license, and what was changed. Claiming you wrote it all is false.' },
    { t: 'mc', q: 'A university publishes its research results online so anyone can read them for free. What is this called?', a: ['Open access', 'Plagiarism', 'Copyright violation', 'Lossy sharing'], c: 0,
      why: 'Open access means research and data are freely available online for anyone to read.' },
    { t: 'sort', q: 'Is the action legal and ethical, or a problem?', bins: ['Legal and ethical', 'A problem'],
      items: [['Using an open-source library and following its license', 0], ['Sharing a paid movie on a public website', 1], ['Quoting two sentences from an article and citing the source', 0], ['Copying an essay from a website and changing a few words', 1], ['Using a Creative Commons image and crediting the artist as required', 0]],
      why: 'Following licenses and citing sources is right. Sharing paid content and passing off others\' work as your own are not.' },
    { t: 'mc', q: 'An app\'s terms of service allow it to sell users\' location history, and most users never read the terms. Which statement is best?', a: ['It is illegal, so it cannot happen', 'It may be legal, but it raises ethical concerns', 'It is ethical because it is legal', 'It has no effect on users'], c: 1,
      why: 'Legal and ethical are not the same. An action allowed by a contract can still be unfair to people who did not understand it.' },
    { t: 'order', q: 'A student wants to use an image from the web in a school app. Put the steps in a sensible order.',
      items: ['Find out who created the image', 'Read the license or ask for permission', 'Use the image only in the ways allowed', 'Credit the creator in the app'],
      why: 'Identify the owner, check what is allowed, follow the terms, and give credit.' },
    { t: 'type', q: 'What is the word for presenting someone else\'s work as your own?', ans: ['plagiarism', 'plagiarizing', 'plagiarize'], ph: 'one word',
      hint: 'It starts with "plag".', why: 'Plagiarism is using another person\'s work or ideas without giving credit.' },
    { t: 'mc', q: 'AP-style: A developer wants other programmers to freely use and improve her program, as long as they credit her. Which approach best matches her goal?', a: ['Keep the code secret and sell the program', 'Release the code under an open-source license that requires credit', 'Remove her name from the program', 'Forbid anyone from viewing the code'], c: 1,
      why: 'An open-source license makes the code available for use and improvement, and can require that the original author is credited.' }
  ],
  teacher: {
    overview: 'Students learn that digital work is intellectual property that belongs to its creator. They compare copyright with ways of sharing (Creative Commons, open source, open access), practice choosing legal and ethical uses of other people\'s work, cite reused code, recognize plagiarism, and distinguish what is legal from what is ethical.',
    objectives: ['Define intellectual property and copyright.', 'Compare Creative Commons, open source and open access.', 'Decide whether a use of someone else\'s work is legal and ethical.', 'Cite sources, including reused code.', 'Distinguish legal from ethical concerns.'],
    skills: [['Responsible computing', 'use the work of others legally and ethically'], ['Computing innovations', 'explain how licenses and open sharing affect innovation'], ['Code analysis', 'credit code segments used from other sources']],
    csta: ['3A-IC-28', '3A-AP-20', '3B-IC-28'], cte: ['8.0', '2.0', '5.0'],
    wida: ['explain a choice with "I may use this if I ___"', 'match terms to definitions with cards', 'write a code comment that cites a source'],
    warmup: { title: 'Whose is it?', scene: { note: 'You draw a comic and post it online.\nA week later, a classmate prints it on T-shirts and sells them.' },
      prompt: 'How do you feel? What should your classmate have done first?', reveal: 'The comic is your intellectual property. Your classmate needed your permission. Creators of songs, photos and code have the same rights.' },
    teach: [
      { kicker: 'Big idea', title: 'Intellectual property', html: '<p>What you create <b>belongs to you</b>.</p><p><b>Copyright</b> protects it automatically.</p>', note: 'No © symbol is needed. Assume work is protected unless a license says otherwise.' },
      { kicker: 'Sharing', title: 'Open licenses', cards: [['Creative Commons', 'Creator states how you may reuse'], ['Open source', 'Code free to use and change'], ['Open access', 'Research free to read'], ['Always', 'Read and follow the license']], note: 'Show a Creative Commons label and ask what it allows.' },
      { kicker: 'Do right', title: 'Cite, do not plagiarize', cards: [['Plagiarism', 'Others\' work shown as yours'], ['Cite', 'Who, where, what you changed'], ['Legal', 'Allowed by law'], ['Ethical', 'The right thing to do']], note: 'The AP Create task requires students to cite any code or media they did not create.' }
    ],
    guided: { title: 'Okay or not?', items: [['Using an open-source library and keeping its license notice', 'Okay'], ['Copying a friend\'s code and removing their name', 'Not okay: plagiarism'], ['Using a Creative Commons photo with the required credit', 'Okay'], ['Posting a paid e-book for everyone to download', 'Not okay: copyright violation']] },
    misconceptions: ['"If it is on the Internet, it is free to use." Most online work is copyrighted.', '"Changing a few words makes it mine." It is still plagiarism without credit.', '"Open source means no rules." Open-source licenses have terms that must be followed.'],
    career: 'Software engineers check licenses before adding libraries, and designers, writers and musicians rely on copyright and licenses to be credited and paid.',
    exit: { scene: { note: 'You find a free sound effect labeled: "Creative Commons: use with credit, not for sale."' }, qs: ['Can you use it in a free school game?', 'What must you do?', 'Can you sell the game with it?'], a: 'Yes · credit the creator · not without separate permission' },
    classwork: {
      A: { title: 'Match the term', skill: 'Computing innovations', instr: 'Write the term: copyright, Creative Commons, open source, open access or plagiarism.', cols: ['Description', 'Term'],
        rows: [['Software code anyone can use, study and change', 'Open source'], ['Turning in a copied essay as your own', 'Plagiarism'], ['The legal right of creators over their work', 'Copyright'], ['A license that says "share with credit"', 'Creative Commons'], ['Research papers free for anyone to read', 'Open access']] },
      B: { title: 'Use it the right way', skill: 'Responsible computing', scene: { note: 'For your app you want:\n1) a photo you found with an image search\n2) a sorting procedure from an open-source project\n3) a paragraph from an online encyclopedia' },
        qs: [['For each item, explain what you must do before using it.', 3, 'Photo: find the owner and license or ask permission, or choose a Creative Commons image. Code: follow the open-source license and credit it in a comment. Paragraph: quote or rewrite in your own words and cite the source.'], ['Write a code comment that properly credits the sorting procedure.', 2, 'For example: // Sorting procedure adapted from the open-source project "QuickTools" by A. Chen (MIT license). Changed to sort by name.']] },
      C: { title: 'Legal? Ethical?', skill: 'Responsible computing', instr: 'Write whether each is legal, ethical, both or neither, and explain.',
        items: [['Citing a website you used for a report.', 'Both legal and ethical.'], ['An app collects far more data than it needs, as its long terms of service allow.', 'Possibly legal, but ethically questionable.'], ['Selling copies of a game you did not make.', 'Neither: it violates copyright and is unfair to the creator.']] },
      D: [
        { q: 'Who owns a program that a person writes?', a: ['Anyone who finds it', 'The person or organization that created it', 'The computer maker', 'No one'], c: 1 },
        { q: 'Which lets a creator tell the public in advance how their work may be reused?', a: ['A Creative Commons license', 'Plagiarism', 'An IP address', 'A firewall'], c: 0 },
        { q: 'Which is an example of plagiarism?', a: ['Using an open-source library and crediting it', 'Copying code from a website and claiming you wrote it', 'Writing original code', 'Quoting an article with a citation'], c: 1 },
        { q: 'Which statement is true?', a: ['Anything legal is always ethical', 'An action can be legal and still raise ethical concerns', 'Ethics only matter outside computing', 'Copyright applies only to books'], c: 1 }
      ],
      reflect: ['Why do you think some creators choose to share their work with an open license?', 'Answers vary: to help others learn, to get improvements from the community, to spread their work, while still receiving credit.'],
      E: { pics: [['©️ The right of creators to control copies is…', ['copyright', 'crowdfunding', 'compression'], 0], ['📝❌ Using someone\'s work as your own is…', ['plagiarism', 'permission', 'protocol'], 0]],
        bank: ['creator', 'permission', 'credit', 'license'], frames: [['A work belongs to its ___.', 'creator'], ['Ask for ___ before you use it.', 'permission'], ['Give ___ to the author.', 'credit'], ['Read the ___ to see what is allowed.', 'license']] }
    }
  }
});
CSPC.lesson({
  id: '5.6', title: 'Safe Computing', tagline: 'Personal data, strong authentication, encryption, and attacks to watch for',
  goal: 'Explain what personally identifiable information is and how it is collected, describe authentication and encryption, and recognize common attacks such as phishing and malware.',
  learn: [
    { h: 'Your personal information', html: `<p><b>Personally identifiable information (PII)</b> is information that identifies or describes a person: name, address, birth date, phone number, ID numbers, photos, fingerprints, and health or financial records.</p>
      <p>Websites and apps collect data through searches, purchases, location and <b>cookies</b>. This can make services more useful, but information put online is <b>hard to delete</b>, and small pieces can be <b>combined</b> to learn a lot about you.</p>`,
      scene: { note: 'School name + team photo + "at the gym every day at 4" + first name\n= enough for a stranger to find a specific person.' } },
    { h: 'Authentication', html: `<p><b>Authentication</b> proves who you are. A <b>strong password</b> is long, hard to guess and not reused.</p>
      <p><b>Multifactor authentication (MFA)</b> requires two or more different kinds of proof:</p>
      <ul><li><b>Knowledge:</b> something you know (password, PIN).</li><li><b>Possession:</b> something you have (phone, security key).</li><li><b>Inherence:</b> something you are (fingerprint, face).</li></ul>`,
      tip: 'A password plus a PIN is two of the same kind (both knowledge). A password plus a code sent to your phone is real MFA.' },
    { h: 'Encryption', html: `<p><b>Encryption</b> scrambles data so only someone with the right <b>key</b> can read it. <b>Decryption</b> turns it back.</p>
      <ul><li><b>Symmetric key encryption:</b> the <b>same</b> key encrypts and decrypts. Both sides must share the key secretly.</li>
      <li><b>Public key encryption:</b> a <b>public</b> key that anyone may use encrypts; only the matching <b>private</b> key decrypts.</li></ul>
      <p><b>Digital certificates</b> from certificate authorities confirm that a public key really belongs to a website. This is the trust behind HTTPS.</p>` },
    { h: 'Attacks to watch for', html: `<p>Common threats to people and devices:</p>`,
      scene: { table: [['Threat', 'What it is'], ['Phishing', 'A message that tricks you into giving personal information'], ['Malware', 'Software made to damage a system or take control of it'], ['Virus', 'Malware that copies itself and spreads by attaching to other files'], ['Keylogging', 'Recording every key you press to steal passwords'], ['Rogue access point', 'A fake or unauthorized Wi-Fi point that lets an attacker see network traffic']] },
      tip: 'Defenses: update software, use antivirus scanning, check links before you click, and avoid entering passwords on public Wi-Fi.' }
  ],
  vocab: [['PII', 'personally identifiable information: data that identifies or describes a person', 'información de identificación personal'],
    ['authentication', 'proving who you are', 'autenticación'],
    ['multifactor authentication', 'using two or more different kinds of proof to log in', 'autenticación multifactor'],
    ['encryption', 'scrambling data so only someone with the key can read it', 'cifrado'],
    ['symmetric key encryption', 'one shared key both encrypts and decrypts', 'cifrado de clave simétrica'],
    ['public key encryption', 'a public key encrypts and a matching private key decrypts', 'cifrado de clave pública'],
    ['phishing', 'tricking a person into giving personal information', 'phishing (suplantación)'],
    ['malware', 'software made to damage or take control of a system', 'malware'],
    ['keylogging', 'recording the keys a person presses to steal information', 'registro de teclas'],
    ['rogue access point', 'an unauthorized Wi-Fi access point used to capture network traffic', 'punto de acceso no autorizado']],
  frames: ['This is PII because ___.', 'This login uses ___ factors: ___ and ___.', 'With public key encryption, the ___ key encrypts and the ___ key decrypts.', 'This message is phishing because ___.'],
  recap: 'Protect your PII: data online is hard to delete and can be combined. Use strong passwords and multifactor authentication. Encryption (symmetric or public key) protects data. Watch for phishing, malware, keylogging and rogue access points.',
  challenges: [
    { t: 'sort', q: 'Is it personally identifiable information (PII)?', bins: ['PII', 'Not PII'],
      items: [['Your home address', 0], ['The weather today', 1], ['Your fingerprint', 0], ['Your student ID number', 0], ['The number of students in the country', 1], ['Your medical records', 0]],
      why: 'PII identifies or describes a specific person. General facts about the world do not.' },
    { t: 'sort', q: 'Which kind of authentication factor is each one?', bins: ['Knowledge', 'Possession', 'Inherence'],
      items: [['A password', 0], ['A code sent to your phone', 1], ['A fingerprint scan', 2], ['A PIN', 0], ['A security key you plug in', 1], ['Face recognition', 2]],
      why: 'Knowledge is something you know, possession is something you have, and inherence is something you are.' },
    { t: 'mc', q: 'Which login uses <b>multifactor</b> authentication?', a: ['A password and a PIN', 'A password and a code from an app on your phone', 'Two different passwords', 'A security question and a password'], c: 1,
      no: { 0: 'A password and a PIN are both things you know: one kind of factor.' },
      why: 'MFA needs at least two different kinds of factors. A password (knowledge) plus a phone code (possession) qualifies.' },
    { t: 'mc', scene: { email: { from: 'Account Security <alerts@your-bank-verify.example>', subject: 'URGENT: account locked', body: 'We noticed a problem. Click the link and enter your password and card number within 1 hour or your account will be closed.' } },
      q: 'What kind of attack is this message?', a: ['Phishing', 'Keylogging', 'A rogue access point', 'Encryption'], c: 0,
      why: 'It pretends to be a trusted company and uses urgency to trick you into giving personal information. That is phishing.' },
    { t: 'spot', title: 'Find the warning signs', q: 'Tap every clue that the message below is <b>phishing</b>.',
      lines: ['From: prize-team@free-gift-winner.example', 'Dear Customer,', 'You won! Claim your prize in the next 10 minutes.', 'Enter your password and home address at the link below.', 'Have a nice day.'], c: [0, 1, 2, 3],
      hint: 'Look at the sender, the greeting, the time pressure and what it asks for.',
      why: 'A strange sender address, a generic greeting, urgent pressure and a request for a password and address are classic phishing signs.' },
    { t: 'mc', q: 'In <b>public key encryption</b>, Ana wants to send Ben a secret message. Which key does Ana use to encrypt it?', a: ['Ana\'s private key', 'Ben\'s public key', 'Ben\'s private key', 'No key is needed'], c: 1,
      why: 'Anyone can encrypt with Ben\'s public key, but only Ben\'s private key can decrypt the message.' },
    { t: 'sort', q: 'Symmetric or public key encryption?', bins: ['Symmetric key', 'Public key'],
      items: [['One key both encrypts and decrypts', 0], ['Uses a pair of keys: one public, one private', 1], ['Both sides must share the same secret key first', 0], ['Anyone can encrypt, but only the receiver can decrypt', 1], ['Used to set up secure HTTPS connections with websites you have never visited', 1]],
      why: 'Symmetric encryption uses one shared secret key. Public key encryption uses a public key to encrypt and a private key to decrypt.' },
    { t: 'mc', q: 'A student joins a free Wi-Fi network named "Library_Free_WiFi2" that was set up by a stranger in the parking lot. What is the risk?', a: ['The battery will drain faster', 'It may be a rogue access point, and the stranger could see or change the data sent over it', 'The library will charge a fee', 'There is no risk'], c: 1,
      why: 'A rogue access point is an unauthorized Wi-Fi point. Whoever controls it can capture traffic that passes through it.' },
    { t: 'mc', q: 'A program secretly installed on a computer records every key pressed and sends the record to a criminal. What is this?', a: ['Phishing', 'Keylogging', 'Multifactor authentication', 'Open source'], c: 1,
      why: 'Keylogging records keystrokes to steal passwords and other private information.' },
    { t: 'multi', q: 'Which actions help keep you safe online? Choose all that apply.',
      a: ['Using a long, unique password for each account', 'Turning on multifactor authentication', 'Installing software updates', 'Clicking links in messages from unknown senders', 'Posting your home address and schedule publicly'], c: [0, 1, 2],
      why: 'Strong unique passwords, MFA and updates protect you. Unknown links and public personal details put you at risk.' },
    { t: 'type', q: 'What one-word term means software that is designed to damage a system or take control of it? (It starts with "mal".)', ans: ['malware'], ph: 'one word',
      hint: 'mal + ware', why: 'Malware is malicious software, such as viruses, that damages systems or takes control of them.' },
    { t: 'mc', q: 'AP-style: Which of the following best describes how public key encryption keeps a message private?', a: ['The sender and receiver share one secret key that both keep hidden', 'The message is encrypted with the receiver\'s public key and can only be decrypted with the receiver\'s private key', 'The message is encrypted with the sender\'s private key and anyone can decrypt it', 'The message is compressed so nobody can read it'], c: 1,
      why: 'The public key can be shared openly because it only encrypts. Decryption needs the private key, which the receiver never shares.' }
  ],
  teacher: {
    overview: 'Students learn to protect themselves and their data. They identify personally identifiable information and how it is collected and combined, describe strong passwords and multifactor authentication, compare symmetric and public key encryption and the role of certificates, and recognize phishing, malware, keylogging and rogue access points.',
    objectives: ['Identify PII and explain risks of sharing it.', 'Classify authentication factors and recognize multifactor authentication.', 'Compare symmetric and public key encryption.', 'Recognize phishing, malware, viruses, keylogging and rogue access points.', 'Choose safe computing practices.'],
    skills: [['Responsible computing', 'protect personal data and devices'], ['Computing innovations', 'explain how encryption and authentication provide security'], ['Data analysis', 'recognize how collected data can be combined']],
    csta: ['3A-NI-05', '3A-NI-06', '3A-NI-07', '3A-IC-29', '3A-IC-30'], cte: ['8.0', '10.0', '5.0'],
    wida: ['classify factor cards as "something you know / have / are"', 'explain a phishing clue with "This is suspicious because ___"', 'use the frame "The ___ key encrypts and the ___ key decrypts"'],
    warmup: { title: 'What does the Internet know?', scene: { note: 'A stranger sees these public posts:\n"First day at Lincoln High!"  (photo in a team jersey, number 12)\n"Practice every day until 5."\n"Home alone this weekend."' },
      prompt: 'What could the stranger figure out? Which post is the most risky?', reveal: 'The school, the team, the schedule and when the house is unprotected. Small pieces of personal information can be combined into a detailed picture.' },
    teach: [
      { kicker: 'Big idea', title: 'Protect your PII', html: '<p><b>PII</b> identifies or describes you.</p><p>Online data is <b>hard to delete</b> and can be <b>combined</b>.</p>', note: 'Ask students to list PII they would never post.' },
      { kicker: 'Prove it', title: 'Authentication', cards: [['Knowledge', 'Password, PIN'], ['Possession', 'Phone, security key'], ['Inherence', 'Fingerprint, face'], ['MFA', 'Two or more different kinds']], note: 'Classic AP trap: password + PIN is not multifactor.' },
      { kicker: 'Scramble it', title: 'Encryption', cards: [['Symmetric', 'One shared key'], ['Public key', 'Public encrypts, private decrypts'], ['Certificates', 'Prove who owns a key'], ['HTTPS', 'Encrypted web traffic']], note: 'Act it out with a locked box: anyone can close the padlock (public key); only the owner has the key (private key).' },
      { kicker: 'Watch out', title: 'Attacks', cards: [['Phishing', 'Tricks you into sharing data'], ['Malware and viruses', 'Harmful software'], ['Keylogging', 'Records your typing'], ['Rogue access point', 'Fake Wi-Fi']], note: 'Students who want more can try the AP Cybersecurity Classroom Edition.' }
    ],
    guided: { title: 'Name it', items: [['An email asking you to "verify your password"', 'Phishing'], ['A fingerprint to unlock a phone', 'Inherence factor'], ['The same key locks and unlocks the data', 'Symmetric encryption'], ['Fake "Free Airport WiFi"', 'Rogue access point']] },
    misconceptions: ['"Two passwords are multifactor." The factors must be different kinds.', '"The public key must be kept secret." Only the private key is secret.', '"Deleting a post removes it from the Internet." Copies and records may remain.'],
    career: 'Security analysts, privacy officers and IT administrators protect accounts and data with authentication, encryption and user training.',
    exit: { scene: { note: 'Login: password, then a fingerprint.\nMessage: "Your account is closing! Send your password now."' }, qs: ['Which two factor types does the login use?', 'What attack is the message?', 'Which key decrypts in public key encryption?'], a: 'Knowledge and inherence · phishing · the receiver\'s private key' },
    classwork: {
      A: { title: 'Classify the factor', skill: 'Responsible computing', instr: 'Write knowledge, possession or inherence.', cols: ['Proof', 'Factor type'],
        rows: [['A password', 'Knowledge'], ['A code texted to your phone', 'Possession'], ['A face scan', 'Inherence'], ['The answer to a security question', 'Knowledge'], ['A bank card', 'Possession']] },
      B: { title: 'Spot the phish', skill: 'Responsible computing', scene: { email: { from: 'IT Help <support@school-helpdesk-login.example>', subject: 'Your mailbox is full', body: 'Dear user, your mailbox will be deleted today. Confirm your username and password here to keep your account.' } },
        qs: [['List three clues that this is a phishing message.', 3, 'A strange sender address, a generic greeting, urgency ("deleted today"), and a request for a username and password.'], ['What should you do?', 2, 'Do not click or reply. Report it to a teacher or the real IT office and delete it.']] },
      C: { title: 'Name the threat or defense', skill: 'Computing innovations', instr: 'Write the term and one way to stay safe.',
        items: [['A hidden program records what you type.', 'Keylogging. Keep software updated and run antivirus scans.'], ['A fake Wi-Fi network in a cafe.', 'Rogue access point. Use known networks and avoid logging in on public Wi-Fi.'], ['A file that copies itself into other programs.', 'A virus (malware). Do not open unknown attachments; use antivirus software.']] },
      D: [
        { q: 'Which is an example of personally identifiable information?', a: ['The time of sunrise', 'A person\'s Social Security number', 'The population of a city', 'A recipe'], c: 1 },
        { q: 'Which pair is multifactor authentication?', a: ['A password and a PIN', 'A fingerprint and a face scan', 'A password and a code sent to a phone', 'Two security questions'], c: 2 },
        { q: 'In public key encryption, which key is used to decrypt a message?', a: ['The sender\'s public key', 'The receiver\'s public key', 'The receiver\'s private key', 'No key'], c: 2 },
        { q: 'A technique that tricks a user into providing personal information is called:', a: ['Encryption', 'Phishing', 'Authentication', 'Routing'], c: 1 }
      ],
      reflect: ['What is one change you will make to protect your accounts or personal information?', 'Answers vary: turn on MFA, use unique passwords, post less personal information, check links before clicking.'],
      E: { pics: [['🎣📧 A message that tricks you into giving a password is…', ['phishing', 'sorting', 'routing'], 0], ['🔒 Scrambling data so others cannot read it is…', ['encryption', 'iteration', 'overflow'], 0]],
        bank: ['PII', 'password', 'private', 'phishing'], frames: [['Your address is ___.', 'PII'], ['A strong ___ is long and hard to guess.', 'password'], ['Only the ___ key can decrypt the message.', 'private'], ['A fake "verify your account" email is ___.', 'phishing']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
