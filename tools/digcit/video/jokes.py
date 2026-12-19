# Short original jokes between Jay and Bit, inserted into each lesson script. pos: 'end' = end of that scene.
import json
K=lambda t:['kid',t]; H=lambda t:['helper',t]
J={
'1.1':[(0,[K("Wait, do I need a passport to visit the internet?"),H("Nope! But you do need good manners. They never expire.")]),
       (3,[K("Do robots have responsibilities too?"),H("Of course! Mine is to never drink juice near a keyboard."),K("Because you'd short-circuit?"),H("Because it's sticky!")]),
       (7,[H("Be a good digital citizen, {kid}. Or I'll tell my mom."),K("Robots have moms?"),H("Sure. She's a toaster.")])],
'1.2':[(1,[H("Don't worry. Digital footprints don't get sand in your shoes."),K("The best kind!")]),
       (3,[K("So the internet is like an elephant. It never forgets!"),H("And it's much harder to fit in your backpack.")]),
       (5,[K("{helper}, do robots leave footprints?"),H("Only when I step in oil."),K("That's an oily footprint, {helper}."),H("Details, details.")])],
'1.3':[(0,[H("Midnight? Even my battery goes to sleep before that!")]),
       (2,[K("So the videos are trying to trick me?"),H("Kind of. Autoplay is like a snack bowl that refills itself. Delicious, but sneaky.")]),
       (5,[K("{helper}, how much screen time do you get?"),H("Um... I am a screen."),K("Then you need a break too!"),H("Fine. Powering down for a nap... Just kidding!")])],
'1.4':[(1,[K("Can my avatar be a taco wearing sunglasses?"),H("A cool taco who keeps private details private? Perfect.")]),
       (2,[H("My first username was Robot Robot Robot."),K("Why three robots?"),H("The first two were taken.")]),
       (5,[K("What's your password, {helper}?"),H("Nice try! I never share my password. Not even with my best friend."),K("Good answer!")])],
'2.1':[(0,[K("But what if they bring pizza?"),H("Pizza is great. Sharing your address online is not.")]),
       (3,[K("So a photo of my cat is fine?"),H("Totally fine. Unless your cat is sitting on your mail."),K("She does that a lot.")]),
       (5,[K("{helper}, where do you live?"),H("Nice try. That's private information."),K("You're learning!"),H("I'm learning? I'm the teacher!")])],
'2.2':[(1,[H("Don't feel bad. My first password was password. My computer laughed at me.")]),
       (3,[K("What about my dog? He can't read."),H("True. But he might drool on your sticky note.")]),
       (5,[K("{helper}, how do robots remember so many passwords?"),H("A password manager. And lots of snacks."),K("Robots eat snacks?"),H("Microchips, of course!")])],
'2.3':[(1,[H("Exactly. And these fishermen don't want trout. They want your password.")]),
       (2,[K("Also, who spells prize like that?"),H("Scammers. They skipped spelling class to practice tricking people.")]),
       (5,[K("{helper}! A prince wants to give me a million coins!"),H("Stop, check, report, and tell, {kid}!"),K("Just kidding. I was testing you."),H("And I passed!")])],
'2.4':[(1,[K("So Super Cool Kid one two three might be a grown-up?"),H("Or a dog. Online, nobody can tell."),K("A dog can't type!"),H("That's what they want you to think.")]),
       (5,[K("{helper}, want to play a game after this?"),H("Sure! Warning: I've never lost at tic-tac-toe."),K("Because you've never played?"),H("Let's just go.")])],
'2.5':[(2,[K("Why would a flashlight want my contacts? To invite them to a light party?"),H("A light party sounds fun. But no.")]),
       (5,[K("{helper}, which permissions do you have?"),H("Only one. Permission to tell jokes."),K("Who gave you that?"),H("Nobody. I just took it."),K("That's exactly what we said not to do!"),H("Oops. Asking now. May I tell jokes?"),K("Permission granted!")])],
'3.1':[(0,[K("Like when my brother calls me Captain Snore?"),H("If you both laugh, and he stops when you ask, that's probably just a brother joke.")]),
       (5,[K("{helper}, does anyone ever tease you?"),H("My vacuum cleaner calls me Tin Can."),K("Does that bother you?"),H("Nope. We both laugh, and it stops when I ask."),K("That's a friendly joke!")])],
'3.2':[(1,[K("Like taking the popcorn away at a bad movie?"),H("Exactly! No audience, no show.")]),
       (5,[K("{helper}, are you an upstander?"),H("I'm more of a hover-stander. I float. But yes!")])],
'3.3':[(1,[H("Once I texted I'm fine in all caps. My toaster didn't talk to me for a week."),K("Your toaster texts?"),H("Not anymore.")]),
       (5,[K("{helper}, how do you show tone?"),H("I flash my eyes. Like this."),K("That just looks like a blink."),H("It's a very friendly blink.")])],
'3.4':[(5,[K("{helper}, do robots have a block button?"),H("Yes! My favorite block is made of wood."),K("Not that kind of block!"),H("I know. I just really like that one.")])],
'4.1':[(1,[K("Fact: {helper} is a robot. Opinion: {helper} is the coolest robot."),H("Both sound true to me!"),K("Only one is a fact, {helper}.")]),
       (5,[K("{helper}, is that drink really magic?"),H("Fact: it's a drink. Opinion: it's magic. Ad: please buy it."),K("I'll stick with water.")])],
'4.2':[(3,[K("So reading sideways, like a crab?"),H("Like a very smart crab with lots of tabs.")]),
       (5,[K("{helper}, I read online that robots love to dance."),H("I checked, and it's true! An expert agrees!"),K("Which expert?"),H("Me."),K("That's not a reliable source, {helper}!")])],
'4.3':[(1,[K("Could AI make a picture of you surfing?"),H("Probably. But I can't swim. I'd rust.")]),
       (5,[K("{helper}, is that a photo of you on the moon?"),H("Nope. Made with AI. I've never been to the moon."),K("Thanks for telling me!"),H("Always label your fakes!")])],
'4.4':[(3,[K("So the algorithm knows I love cat videos?"),H("It knows. It always knows.")]),
       (5,[K("{helper}, should I become an influencer?"),H("Only if you influence people to be good digital citizens!"),K("Deal!")])],
'5.1':[(1,[K("Even my drawing of you with a mustache?"),H("Even that one. Which I have questions about.")]),
       (5,[K("{helper}, who owns your jokes?"),H("I do. They're original."),K("Then I'll give you credit when I tell them."),H("Finally, some respect!")])],
'5.2':[(1,[H("And if you copy my jokes without credit, I'll be very, very sad. Beep.")]),
       (5,[K("{helper}, how should I cite you?"),H("{helper} the robot. Year: now. Location: right here. Rating: five stars."),K("You can't add a rating!")])],
'5.3':[(1,[K("So you don't know everything?"),H("Shh. Don't tell anyone.")]),
       (5,[H("And I'll grade it!"),K("Can you grade it nicely?"),H("I'll grade it honestly. And nicely.")])],
'5.4':[(2,[H("Long and strong! I love it. Can my slogan be, {helper} is awesome?"),K("That's not a digital citizenship skill."),H("Worth a try.")]),
       (5,[H("I'm so proud of you, {kid}. I might cry."),K("Robots can cry?"),H("Only oil. Don't worry, I brought a napkin.")])],
}
D='/home/user/cyberteaches/tools/digcit/video/scripts'
for id,ins in J.items():
    d=json.load(open(f'{D}/{id}.json'))
    if d.get('jokes'): continue
    for sc,lines in ins:
        assert d['scenes'][sc]['board']['type']!='end', (id,sc)
        d['scenes'][sc]['lines']+=lines
    d['jokes']=True
    json.dump(d,open(f'{D}/{id}.json','w'),indent=1,ensure_ascii=False)
    print(id, sum(len(s['lines']) for s in d['scenes']))
