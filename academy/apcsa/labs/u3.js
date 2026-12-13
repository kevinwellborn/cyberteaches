// AP CSA Classroom Edition · Unit 3 labs. All writing is original CyberTeaches content.
// Same shape as labs/u4.js. Unit 3 labs give light support: students write whole classes,
// building toward AP free-response Question 2 (class design). Parts are 3 to 5 points.
(function(CSAC){
const LABS = {
'3.1': {
  title: 'Design a Class on Paper', minutes: 35,
  setup: 'Good programs start with a plan. You will pick the attributes and behaviors a class needs and leave out details that do not matter.',
  steps: [
    { kind: 'run', task: 'Read this class plan and the code. Predict what prints, then run it.',
      code: '// Plan: Song has a title and a length in seconds. It can report its length in minutes.\npublic class Song\n{\n    private String title;\n    private int seconds;\n    public Song(String t, int s) { title = t; seconds = s; }\n    public double getMinutes() { return seconds / 60.0; }\n}\n// In main:\nSong s = new Song("Intro", 150);\nSystem.out.println(s.getMinutes());',
      answer: '2.5. seconds / 60.0 uses a double, so the division keeps the decimal.' },
    { kind: 'fix', task: 'This plan for a Library Book class mixes in details that do not belong. Cross out what the class should not store, and add one attribute it is missing.',
      code: '// Book attributes: title, author, colorOfLibraryCarpet, isCheckedOut, librarianFavoriteFood\n// Book behaviors: checkOut(), returnBook()',
      hint: 'Ask: does a book need this to do its job in the program?',
      answer: 'Remove colorOfLibraryCarpet and librarianFavoriteFood. A good addition is dueDate (or an id). checkOut and returnBook change isCheckedOut.' },
    { kind: 'extend', task: 'Draw a plan (attributes with types, behaviors with return types) for a GymMember class that tracks visits this month.',
      answer: 'Example: String name, int visits; void checkIn() adds 1 to visits; int getVisits(); boolean isRegular() returns visits >= 8.' }
  ],
  frq: {
    prompt: 'A school club app needs a Club class. Each club has a name and a number of members. A club can add a member, and it can report whether it is "active" (at least 5 members).',
    parts: [
      { q: 'List the instance variables (with types) and the method headers the Club class needs.', pts: 2,
        answer: 'private String name; private int members;\npublic Club(String n)\npublic void addMember()\npublic boolean isActive()',
        rubric: [[1, 'two private instance variables with correct types'], [1, 'constructor and both method headers with correct return types']] },
      { q: 'Write the complete Club class. A new club starts with 0 members.', pts: 3,
        answer: 'public class Club\n{\n    private String name;\n    private int members;\n\n    public Club(String n)\n    {\n        name = n;\n        members = 0;\n    }\n\n    public void addMember()\n    {\n        members++;\n    }\n\n    public boolean isActive()\n    {\n        return members >= 5;\n    }\n}',
        rubric: [[1, 'constructor sets name and starts members at 0'], [1, 'addMember adds 1'], [1, 'isActive returns members >= 5']] }
    ],
    checklist: ['Are your instance variables private?', 'Does every non-void method return a value?']
  }
},
'3.2': {
  title: 'Who Does This Code Affect?', minutes: 30,
  setup: 'Programs affect real people. You will look at code for privacy, fairness and safety problems and suggest fixes.',
  steps: [
    { kind: 'run', task: 'Predict what this sign-up code prints, then run it. What personal data does it show?',
      code: 'String name = "Ana Lee";\nString phone = "555-0142";\nint age = 15;\nSystem.out.println("Welcome " + name + " (" + phone + ", age " + age + ")");',
      answer: 'Welcome Ana Lee (555-0142, age 15). It shows the phone number and age on screen, which other people could see.' },
    { kind: 'fix', task: 'Change the welcome line so it only shows what is needed, and hide all but the last 4 digits of the phone.',
      code: 'String phone = "555-0142";\nSystem.out.println("Phone: " + phone);',
      hint: 'substring can get the last 4 characters.',
      answer: 'System.out.println("Phone: ***-" + phone.substring(phone.length() - 4)); prints Phone: ***-0142.' },
    { kind: 'extend', task: 'A grading app rounds every score down. Write one sentence on who this might hurt, and one change that is fairer.',
      answer: 'Students just below a cutoff (for example 89.9) lose a letter grade. Rounding to the nearest whole number, or telling users the rule, is fairer.' }
  ],
  frq: {
    prompt: 'A homework app stores each student\'s name, email, birthday and home address. It only needs to send reminder emails.',
    parts: [
      { q: 'Identify two pieces of data the app does not need and explain one risk of storing them.', pts: 2,
        answer: 'Birthday and home address are not needed to send reminders. If the data leaks, someone could find where a student lives or use the birthday to guess identity details.',
        rubric: [[1, 'names two unneeded fields (birthday, address)'], [1, 'explains a real risk such as a data leak or identity theft']] },
      { q: 'Write a method maskEmail(String email) that returns the email with every character before "@" replaced by "*" except the first. For "ana@school.org" it returns "a**@school.org".', pts: 3,
        answer: 'public static String maskEmail(String email)\n{\n    int at = email.indexOf("@");\n    String result = email.substring(0, 1);\n    for (int i = 1; i < at; i++)\n    {\n        result += "*";\n    }\n    return result + email.substring(at);\n}',
        rubric: [[1, 'finds the position of "@"'], [1, 'keeps the first character and adds one * per hidden character'], [1, 'appends the rest from "@" and returns the result']] }
    ],
    checklist: ['Does maskEmail("bo@x.com") return "b*@x.com"?', 'Did you explain a risk, not just name the data?']
  }
},
'3.3': {
  title: 'Build Your First Class', minutes: 40,
  setup: 'A class has private instance variables, a constructor and public methods. You will build a class and keep its data safe.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run it.',
      code: 'public class Counter\n{\n    private int count;\n    public Counter() { count = 0; }\n    public void click() { count++; }\n    public int getCount() { return count; }\n}\n// In main:\nCounter c = new Counter();\nc.click(); c.click(); c.click();\nSystem.out.println(c.getCount());',
      answer: '3.' },
    { kind: 'fix', task: 'main tries to change count directly and does not compile. Explain why, and fix main without making count public.',
      code: 'Counter c = new Counter();\nc.count = 10;\nSystem.out.println(c.getCount());',
      hint: 'private means only code inside Counter can use count.',
      answer: 'count is private, so main cannot use it. Call c.click() instead (or add a reset/set method inside Counter).' },
    { kind: 'extend', task: 'Add a reset() method that sets count back to 0, and a method clickBy(int n) that adds n.',
      answer: 'public void reset() { count = 0; }\npublic void clickBy(int n) { count += n; }' }
  ],
  frq: {
    prompt: 'Write a WaterBottle class. A bottle has a capacity in milliliters (set when it is made) and an amount of water, which starts at 0.',
    parts: [
      { q: 'Write the instance variables and the constructor.', pts: 2,
        answer: 'private int capacity;\nprivate int amount;\n\npublic WaterBottle(int cap)\n{\n    capacity = cap;\n    amount = 0;\n}',
        rubric: [[1, 'two private int instance variables'], [1, 'constructor sets capacity from the parameter and amount to 0']] },
      { q: 'Write fill(int ml), which adds ml but never goes over capacity, and drink(int ml), which subtracts ml but never goes below 0. Write getAmount().', pts: 4,
        answer: 'public void fill(int ml)\n{\n    amount += ml;\n    if (amount > capacity) amount = capacity;\n}\n\npublic void drink(int ml)\n{\n    amount -= ml;\n    if (amount < 0) amount = 0;\n}\n\npublic int getAmount()\n{\n    return amount;\n}',
        rubric: [[1, 'fill adds ml'], [1, 'fill caps at capacity'], [1, 'drink subtracts and stops at 0'], [1, 'getAmount returns amount']] }
    ],
    checklist: ['Test: capacity 500, fill(600), drink(100). Is the amount 400?', 'Are all instance variables private?']
  }
},
'3.4': {
  title: 'Start Objects the Right Way', minutes: 35,
  setup: 'Constructors give every new object a good starting state. You will write overloaded constructors and catch a common bug.',
  steps: [
    { kind: 'run', task: 'Predict both lines, then run.',
      code: 'public class Player\n{\n    private String name;\n    private int lives;\n    public Player(String n) { name = n; lives = 3; }\n    public Player(String n, int l) { name = n; lives = l; }\n    public String toString() { return name + ":" + lives; }\n}\n// In main:\nSystem.out.println(new Player("Kai"));\nSystem.out.println(new Player("Mo", 5));',
      answer: 'Kai:3 then Mo:5. Java picks the constructor that matches the arguments.' },
    { kind: 'fix', task: 'This constructor leaves name as null. Find the bug and fix it.',
      code: 'public Player(String name)\n{\n    name = name;\n    lives = 3;\n}',
      hint: 'Which name does "name" mean inside this constructor?',
      answer: 'The parameter hides the instance variable, so name = name does nothing. Use this.name = name; (or rename the parameter).' },
    { kind: 'extend', task: 'Add a no-argument constructor that makes a player named "Guest" with 3 lives.',
      answer: 'public Player() { name = "Guest"; lives = 3; }  (or this("Guest");)' }
  ],
  frq: {
    prompt: 'Write a Rectangle class with int width and int height.',
    parts: [
      { q: 'Write two constructors: Rectangle(int w, int h) and Rectangle(int side), which makes a square.', pts: 2,
        answer: 'public Rectangle(int w, int h)\n{\n    width = w;\n    height = h;\n}\n\npublic Rectangle(int side)\n{\n    width = side;\n    height = side;\n}',
        rubric: [[1, 'two-parameter constructor sets both fields'], [1, 'one-parameter constructor sets both fields to side']] },
      { q: 'Write getArea(), getPerimeter() and isSquare().', pts: 3,
        answer: 'public int getArea() { return width * height; }\npublic int getPerimeter() { return 2 * (width + height); }\npublic boolean isSquare() { return width == height; }',
        rubric: [[1, 'getArea correct'], [1, 'getPerimeter correct'], [1, 'isSquare returns width == height']] }
    ],
    checklist: ['Does new Rectangle(4).getArea() return 16?', 'Does every constructor set every instance variable?']
  }
},
'3.5': {
  title: 'Methods That Do and Methods That Tell', minutes: 40,
  setup: 'Accessors return information, mutators change the object, and toString describes it. You will write all three kinds.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run.',
      code: 'public class Account\n{\n    private double balance;\n    public Account(double b) { balance = b; }\n    public void deposit(double amt) { balance += amt; }\n    public double getBalance() { return balance; }\n    public String toString() { return "$" + balance; }\n}\n// In main:\nAccount a = new Account(20.0);\na.deposit(5.5);\nSystem.out.println(a);',
      answer: '$25.5. Printing an object calls its toString.' },
    { kind: 'fix', task: 'This method does not compile. Fix it.',
      code: 'public double withdraw(double amt)\n{\n    balance -= amt;\n}',
      hint: 'A non-void method must return a value. Does it need to?',
      answer: 'Either change double to void, or add return balance; at the end.' },
    { kind: 'extend', task: 'Make withdraw refuse to go below 0: it returns true if the withdrawal happened and false otherwise.',
      answer: 'public boolean withdraw(double amt)\n{\n    if (amt > balance) return false;\n    balance -= amt;\n    return true;\n}' }
  ],
  frq: {
    prompt: 'Write a StepTracker class. It is made with a daily goal (int). It records steps for one day at a time.',
    parts: [
      { q: 'Write the instance variables and constructor. The tracker must know the goal, the number of days recorded, and how many of those days met the goal.', pts: 2,
        answer: 'private int goal;\nprivate int days;\nprivate int goodDays;\n\npublic StepTracker(int g)\n{\n    goal = g;\n    days = 0;\n    goodDays = 0;\n}',
        rubric: [[1, 'stores goal, days and goodDays (or equivalent) as private'], [1, 'constructor sets goal and starts counts at 0']] },
      { q: 'Write addDay(int steps), goodDays() and toString(), which returns something like "3 of 5 days met 10000".', pts: 3,
        answer: 'public void addDay(int steps)\n{\n    days++;\n    if (steps >= goal) goodDays++;\n}\n\npublic int goodDays() { return goodDays; }\n\npublic String toString()\n{\n    return goodDays + " of " + days + " days met " + goal;\n}',
        rubric: [[1, 'addDay counts the day'], [1, 'addDay counts a good day when steps >= goal'], [1, 'goodDays and toString return the right values']] }
    ],
    checklist: ['Is addDay void and goodDays non-void?', 'Did you test a day exactly at the goal?']
  }
},
'3.6': {
  title: 'Two Names, One Object', minutes: 35,
  setup: 'Object variables hold references. You will see aliasing, pass objects to methods and return new objects.',
  steps: [
    { kind: 'run', task: 'Using the Counter class from 3.3, predict the output, then run.',
      code: 'Counter a = new Counter();\nCounter b = a;\nb.click();\nb.click();\nSystem.out.println(a.getCount());',
      answer: '2. a and b point to the same object (an alias).' },
    { kind: 'fix', task: 'This should make an independent copy, but changes to copy still change original. Fix it.',
      code: 'Counter original = new Counter();\nCounter copy = original;\ncopy.click();\nSystem.out.println(original.getCount()); // should be 0',
      hint: 'You need a second object, made with new.',
      answer: 'Counter copy = new Counter(); then copy.clickBy(original.getCount()); (or write a copy constructor). original stays at 0.' },
    { kind: 'extend', task: 'Write a static method void addTen(Counter c) that clicks c ten times. Show that the change is visible in main.',
      answer: 'public static void addTen(Counter c) { for (int i = 0; i < 10; i++) c.click(); }  The method gets a copy of the reference, so it changes the same object main sees.' }
  ],
  frq: {
    prompt: 'A Point class has private int x and private int y, a constructor Point(int x, int y), and getX() and getY().',
    parts: [
      { q: 'Write a Point method translate(int dx, int dy) that returns a NEW Point moved by dx and dy, without changing this point.', pts: 2,
        answer: 'public Point translate(int dx, int dy)\n{\n    return new Point(x + dx, y + dy);\n}',
        rubric: [[1, 'creates a new Point with new'], [1, 'uses x + dx and y + dy and does not change x or y']] },
      { q: 'Write a static method in another class, closer(Point a, Point b), that returns whichever point is closer to (0, 0). Use x*x + y*y to compare. If tied, return a.', pts: 3,
        answer: 'public static Point closer(Point a, Point b)\n{\n    int da = a.getX() * a.getX() + a.getY() * a.getY();\n    int db = b.getX() * b.getX() + b.getY() * b.getY();\n    if (db < da) return b;\n    return a;\n}',
        rubric: [[1, 'uses getX and getY (not private fields)'], [1, 'computes both squared distances'], [1, 'returns the correct point, a on a tie']] }
    ],
    checklist: ['Outside Point, did you use getters?', 'Does translate leave the original point unchanged?']
  }
},
'3.7': {
  title: 'Shared by the Whole Class', minutes: 35,
  setup: 'A static variable has one copy shared by every object. You will count objects and write static helper methods.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run.',
      code: 'public class Ticket\n{\n    private static int sold = 0;\n    private int number;\n    public Ticket() { sold++; number = sold; }\n    public int getNumber() { return number; }\n    public static int getSold() { return sold; }\n}\n// In main:\nTicket t1 = new Ticket();\nTicket t2 = new Ticket();\nTicket t3 = new Ticket();\nSystem.out.println(t2.getNumber() + " " + Ticket.getSold());',
      answer: '2 3. Each ticket keeps its own number, but sold is shared.' },
    { kind: 'fix', task: 'This static method does not compile. Explain why and fix it.',
      code: 'public static int getNumber()\n{\n    return number;\n}',
      hint: 'Which ticket\'s number would a static method mean?',
      answer: 'A static method has no object, so it cannot use the instance variable number. Remove static.' },
    { kind: 'extend', task: 'Add a static final int MAX = 100 and make the constructor print "Sold out" if sold is already MAX.',
      answer: 'private static final int MAX = 100;  In the constructor: if (sold >= MAX) { System.out.println("Sold out"); } else { sold++; number = sold; }' }
  ],
  frq: {
    prompt: 'Write a Student class where every new student gets a unique id: the first student is 1001, the next 1002, and so on.',
    parts: [
      { q: 'Write the variables and constructor Student(String name).', pts: 3,
        answer: 'private static int nextId = 1001;\nprivate String name;\nprivate int id;\n\npublic Student(String n)\n{\n    name = n;\n    id = nextId;\n    nextId++;\n}',
        rubric: [[1, 'one static counter starting at 1001'], [1, 'instance variables name and id'], [1, 'constructor assigns id then increases the counter']] },
      { q: 'Write getId() and a static method getCount() that returns how many students have been made.', pts: 2,
        answer: 'public int getId() { return id; }\npublic static int getCount() { return nextId - 1001; }',
        rubric: [[1, 'getId is an instance method returning id'], [1, 'getCount is static and returns the right count']] }
    ],
    checklist: ['Does the third student get id 1003?', 'Is the counter static and the id not static?']
  }
},
'3.8': {
  title: 'Where Variables Live', minutes: 30,
  setup: 'A local variable only exists inside its block. You will trace scope and fix scope errors.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run.',
      code: 'public class Scope\n{\n    private int x = 5;\n    public void show()\n    {\n        int x = 9;\n        System.out.println(x);\n        System.out.println(this.x);\n    }\n}\n// In main:\nnew Scope().show();',
      answer: '9 then 5. The local x hides the instance variable, and this.x reaches the instance variable.' },
    { kind: 'fix', task: 'This method does not compile. Fix it so it returns the sum.',
      code: 'public int total(int[] nums)\n{\n    for (int i = 0; i < nums.length; i++)\n    {\n        int sum = 0;\n        sum += nums[i];\n    }\n    return sum;\n}',
      hint: 'Where does sum stop existing? Where should it start?',
      answer: 'Declare int sum = 0; before the loop. Inside the loop it was reset each time and did not exist at return.' },
    { kind: 'extend', task: 'Explain why a parameter named the same as an instance variable is risky, using a one-line example.',
      answer: 'Inside the method the parameter hides the instance variable, so name = name; changes nothing. Use this.name = name;.' }
  ],
  frq: {
    prompt: 'A Thermostat class has private double temp. Its method below is supposed to raise temp by step each time until it reaches target, and return how many steps it took. It has scope errors.',
    code: 'public int warmTo(double target, double step)\n{\n    while (temp < target)\n    {\n        int steps = 0;\n        double temp = temp + step;\n        steps++;\n    }\n    return steps;\n}',
    parts: [
      { q: 'Identify the two scope problems.', pts: 2,
        answer: '1. steps is declared inside the loop, so it resets every time and does not exist at return.\n2. double temp inside the loop makes a new local variable instead of changing the instance variable (and it will not compile, because temp is used before it is set).',
        rubric: [[1, 'steps declared in the wrong place'], [1, 'local temp hides the instance variable']] },
      { q: 'Rewrite warmTo correctly.', pts: 2,
        answer: 'public int warmTo(double target, double step)\n{\n    int steps = 0;\n    while (temp < target)\n    {\n        temp += step;\n        steps++;\n    }\n    return steps;\n}',
        rubric: [[1, 'steps declared before the loop'], [1, 'updates the instance variable temp and returns steps']] }
    ],
    checklist: ['Did you trace temp = 20, target = 21, step = 0.5? (2 steps)', 'Is every variable declared before you use it?']
  }
},
'3.9': {
  title: 'This Object, Right Here', minutes: 35,
  setup: 'this refers to the object running the method. You will use it to set fields, call other constructors and pass the current object.',
  steps: [
    { kind: 'run', task: 'Predict the output, then run.',
      code: 'public class Pet\n{\n    private String name;\n    private int age;\n    public Pet(String name, int age) { this.name = name; this.age = age; }\n    public Pet(String name) { this(name, 0); }\n    public String toString() { return name + " (" + age + ")"; }\n}\n// In main:\nSystem.out.println(new Pet("Rex"));',
      answer: 'Rex (0). this(name, 0) calls the other constructor.' },
    { kind: 'fix', task: 'This class does not compile. Fix it.',
      code: 'public static String describe()\n{\n    return this.name;\n}',
      hint: 'Does a static method have a this?',
      answer: 'A static method has no current object, so this is not allowed. Remove static.' },
    { kind: 'extend', task: 'Add a method boolean olderThan(Pet other) and use this.age in it.',
      answer: 'public boolean olderThan(Pet other) { return this.age > other.age; }' }
  ],
  frq: {
    prompt: 'Write a Team class for a sports league. A team has a name, wins and losses. Teams play games against other teams.',
    parts: [
      { q: 'Write the instance variables and two constructors: Team(String name, int wins, int losses) using this, and Team(String name), which calls the first with 0 wins and 0 losses.', pts: 2,
        answer: 'private String name;\nprivate int wins;\nprivate int losses;\n\npublic Team(String name, int wins, int losses)\n{\n    this.name = name;\n    this.wins = wins;\n    this.losses = losses;\n}\n\npublic Team(String name)\n{\n    this(name, 0, 0);\n}',
        rubric: [[1, 'three-parameter constructor uses this to set fields'], [1, 'one-parameter constructor calls this(name, 0, 0)']] },
      { q: 'Write beat(Team other): this team wins and other loses. Write winPct(), which returns wins / games as a double (0.0 if no games).', pts: 3,
        answer: 'public void beat(Team other)\n{\n    this.wins++;\n    other.losses++;\n}\n\npublic double winPct()\n{\n    int games = wins + losses;\n    if (games == 0) return 0.0;\n    return (double) wins / games;\n}',
        rubric: [[1, 'beat adds a win to this team'], [1, 'beat adds a loss to other'], [1, 'winPct avoids integer division and handles 0 games']] }
    ],
    checklist: ['After a.beat(b), is a 1-0 and b 0-1?', 'Did you cast to double before dividing?']
  }
}
};
Object.entries(LABS).forEach(([id, lab]) => { const L = CSAC.get(id); if (L) L.lab = lab });
})(typeof window !== 'undefined' ? window.CSAC : globalThis.CSAC);
