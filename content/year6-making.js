/* YEAR 6 COMPUTING, ART, AND DESIGN AND TECHNOLOGY (ages 10 to 11), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',6), {wk:a,back:ab}=KIT.weeks('art',6), {wk:d,back:db}=KIT.weeks('dt',6);
COURSE[6].computing=[
/* ---- autumn term ---- */
c('Inside the computer','What does each part do?','laptop',`
is inside the case|the CPU, the RAM, the graphics card, the motherboard|You do not see them.
is plugged in from outside|a mouse, a printer, a webcam, a memory stick|These are called peripherals.`,`
CPU = does the thinking, billions of steps a second
RAM = holds what you are working on now
SSD = keeps files when the power is off
motherboard = links all the parts
GPU = draws the pictures
operating system = runs the computer, such as Windows`,`
The power goes off. What is lost?|What was only in RAM|All files on the SSD|The CPU|Save often!
What does 3 GHz tell you?|The CPU does 3 billion ticks a second|It weighs 3 kg|It has 3 screens|Giga means a billion.
Which is the biggest?|1 terabyte|1 gigabyte|1 megabyte|1 TB is 1,000 GB.
A photo is 4 MB. How many fit in 1 GB, more or less?|250|4|2,500|1,000 ÷ 4 = 250
Why does a laptop have a fan?|To cool the CPU|To dry it|To make a breeze for you|Hard work makes heat.`),
c('The internet and the web','The internet is the road. The web is one kind of traffic.','globe-with-meridians',`
uses the internet but is not a web page|email, a video call, an online game, a smart speaker|The web is only one thing that uses it.
is part of the World Wide Web|a web page, a link, a browser|You need the web for these.`,`
internet = the network that links the world’s computers
World Wide Web = pages joined by links
ISP = the firm that connects your home
URL = the address of a page
HTTPS = sends pages in secret code
server = a computer that gives out pages`,`
Which came first, the internet or the web?|The internet|The web|They came on the same day|1969 and 1989.
In https://www.kew.org/plants, what is kew.org?|The domain name|The page|The file|It tells you whose site it is.
What does a browser do?|Asks for a page and shows it|Stores the whole web|Makes power|Chrome, Safari and Firefox are browsers.
You click a link and see Error 404. What does it mean?|The page was not found|You have a virus|The web is full|It may have moved.
How many computers does your message pass through?|Many routers on the way|None|Just one|Each one sends it closer.`),
c('Stay safe: scams and tricks','Stop. Think. Check.','locked-with-key',`
is a sign of a scam|act in the next hour, you have won, odd spelling in the address, send a gift card code|They want you to panic.
is a safe way to act|type the address yourself, ask an adult, ring the bank on the number on the card|Take your time.`,`
phishing = a fake message that steals details
ransomware = locks your files and asks for money
two-factor = a password and one more proof
spam = messages you did not ask for
clickbait = a headline made to make you click
data breach = when private data leaks out`,`
Which address looks fake?|paypa1-help.co|paypal.com|bbc.co.uk|The l is a number 1.
A pop-up says “You have 5 viruses! Ring now!” What do you do?|Close it and tell an adult|Ring the number|Pay|Real warnings do not ask you to ring.
Someone says they are your friend and need money fast. What do you do?|Ring your friend on the number you know|Send it|Send half|Their account may be stolen.
Which one is the best second factor?|A code on your phone|Your pet’s name|Your birthday|Only you have your phone.
What do you do if you clicked by mistake?|Tell an adult and change the password|Hide it|Turn off the light|Quick action helps.`),
c('Your data, your rights','Who knows what about you?','eyes',`
is data an app may collect|where you are, who you talk to, what you click, how long you look|It can be used to sell adverts.
is a way to keep control|turn off location, say no to cookies, read what it can access, delete old accounts|You have a choice.`,`
personal data = facts about you
cookie = a small file a site leaves on your device
algorithm = the steps that pick what you see
targeted advert = picked just for you
GDPR = a law about your data
age limit = 13 for most social media`,`
An app for a torch wants your contacts. What do you think?|It does not need them, so say no|That is fine|Give it your address too|Ask: why does it want this?
You search for trainers. Now you see adverts for them. Why?|Sites track what you look at|By magic|The shop saw you|Cookies help them.
If a product is free, how does the firm make money?|From adverts and your data|It does not|From your teacher|You may be the product.
What does the law let you ask a firm to do?|Show or delete the data it has on you|Give you a car|Shut down|This is your right.
Why are most social media for 13 and over?|The law on children’s data|The words are long|It is a joke|There are other risks as well.`),
c('Media: true, false or twisted?','Who made it, and why?','newspaper',`
helps you check a story|look for the first source, read past the headline, check the date, find another report|It takes two minutes.
is a trick in fake stories|a photo from another event, a made-up expert, half a quote|It mixes true with false.`,`
misinformation = false, but shared by mistake
disinformation = false on purpose
deepfake = a fake video made with AI
bias = leaning to one side
echo chamber = you only hear views like yours
fact checker = tests if a claim is true`,`
A video shows a leader saying something shocking. What do you do?|See if trusted news has it too|Share it|Believe it|It may be a deepfake.
How do you find where a photo came from?|Use a reverse image search|Zoom in|Print it|It may be years old.
Why do fake stories spread so fast?|They make us angry or scared|They are long|They are dull|Strong feelings make us share.
Your feed only shows one side. What can you do?|Follow people with other views|Look for longer|Get cross|Step out of the echo chamber.
Who should you tell if you shared a fake by mistake?|The people you sent it to|Nobody|The police|It is fine to say you were wrong.`),
c('Spreadsheets: model and predict','Change one cell, watch the rest.','bar-chart',`
is a function|SUM, AVERAGE, MAX, IF, COUNT|It does a job for you.
is a cell reference|B4, $C$1, A1:A9|It points to a place.`,`
model = a copy of real life in numbers
IF = gives one answer or another
absolute reference = one that stays put, such as $B$1
range = a block of cells
conditional formatting = the colour changes with the value
validation = stops wrong data going in`,`
A2 is 7. What does =IF(A2>5,"Win","Lose") show?|Win|Lose|7|7 is more than 5.
A1:A4 hold 3, 9, 4 and 8. What does =MAX(A1:A4) show?|9|24|4|It finds the biggest.
You copy =A1+B1 down one row. What does it become?|=A2+B2|=A1+B1|=B1+C1|The references move too.
B1 is the price. Why write $B$1?|So it does not move when you copy|To show dollars|To make it bold|It is locked.
A shop sells 40 a day. Which question suits a model?|What if we sell 10% more?|What colour is best?|Who is first?|Change the number and see.`),
c('Variables and lists in a game','Score, lives, speed, bag.','video-game',`
should be a variable in a game|the score, the lives left, the speed, the level|It changes as you play.
should be a list in a game|things in the bag, the high scores, a deck of cards|There are many of them.`,`
global variable = the whole program can use it
local variable = only one sprite or function can use it
state = how things are right now
debug = find and fix mistakes
event = something that starts code
Boolean = true or false`,`
Set speed to 2. Each level, change speed by 0.5. What is it at the start of level 4?|3.5|4|2.5|2, 2.5, 3, 3.5
Lives start at 3. You lose one twice and win one. How many?|2|3|1|3 − 2 + 1 = 2
Why did the score begin at 12 in a new game?|It was not set to 0|It is a prize|The mouse broke|Set it at the green flag.
How do you check that the player has the key?|If bag contains key|If score = key|Say key|Lists can be searched.
How do you store the best score?|If score > best, set best to score|Set best to 0|Add them|Test it with a lower and a higher score.`),
c('Python: numbers, words, input','Type it, run it, fix it.','snake',`
is a string in Python|"cat", "42", "x + 1"|It is in quote marks.
is a number in Python|42, 3.5, −7|It has no quote marks.`,`
variable = a named box for a value
int() = turns text into a whole number
str() = turns a number into text
input() = waits for the user to type
concatenate = join strings together
f-string = puts values inside text`,`
What does print("Hi" * 3) show?|HiHiHi|Hi3|Hi Hi Hi|It repeats with no space.
age = input("Age? ") then print(age + 1). Why does it crash?|input gives text, not a number|1 is too small|age is a bad name|Use int(age) + 1.
What does print(7 // 2) show?|3|3.5|1|// throws away the rest.
What does print(7 % 2) show?|1|3|0|% gives the remainder.
x = 5, then x = x + 2. What is x?|7|5|2|The right side is worked out first.`),
c('Python: if, elif, else','Which way now?','thinking-face',`
is a test that gives true or false|x == 5, age >= 18, name != "Sam"|It compares two things.
is not a test|x = 5, print(x), age + 1|It does something.`,`
two equals signs = checks if both sides are the same
exclamation and equals = checks if the two sides differ
elif = or else, if this is true
indentation = the space that shows what is inside
and = both must be true
or = just one must be true`,`
x = 8. if x > 10: A, elif x > 5: B, else: C. Which runs?|B|A|C|8 is not over 10, but it is over 5.
What is the difference: = and ==?|= sets a value and == compares|None|== is louder|A very common bug.
age = 12. Is age > 10 and age < 12 true?|No|Yes|It crashes|12 is not less than 12.
Which test is true for a teenager?|age >= 13 and age <= 19|age > 13 or age < 19|age == 13|Both must be true.
Your code after if is not indented. What happens?|An error|It works|It runs twice|Python needs the spaces.`),
c('Python: loops','For when you know. While when you do not.','repeat-button',`
suits a for loop|print the 7 times table, draw 4 sides, read each name in a list|You know how many times.
suits a while loop|ask until the password is right, play until lives are 0, roll until you get a 6|You do not know how many times.`,`
for loop = repeats a set number of times
while loop = repeats as long as something is true
range(5) = 0, 1, 2, 3, 4
break = jumps out of a loop
iteration = one go round a loop
infinite loop = never ends`,`
for i in range(1, 4): print(i). What is shown?|1 2 3|1 2 3 4|0 1 2 3|It stops before 4.
total = 0. for n in [2, 4, 6]: total = total + n. What is total?|12|6|246|2 + 4 + 6 = 12
x = 1. while x < 20: x = x * 2. What is x at the end?|32|16|20|1, 2, 4, 8, 16, 32
Which code draws a square with a turtle?|Repeat 4: forward 50, right 90|Repeat 3: forward 50, right 90|Repeat 4: forward 50, right 45|4 sides, 4 right angles.
Why does this never stop: while 1 == 1?|It is always true|1 is too small|It has no print|Press stop!`),
c('Python: functions','Name it once, use it often.','gear',`
is a good function name|draw_star, get_score, is_prime|It says what it does.
is a poor function name|thing, x2, do_it|You cannot tell what it does.`,`
def = makes a new function
call = tell a function to run
argument = a value you put in
return = gives back an answer
library = ready-made code you can import
comment = a note for people, after #`,`
def add(a, b): return a + b. What is add(3, 4)?|7|34|ab|3 + 4 = 7
def f(x): return x * x. What is f(f(2))?|16|4|8|f(2) is 4, and f(4) is 16.
What does import random let you do?|Use random numbers|Copy a friend|Print faster|random.randint(1, 6) is a dice.
You define a function but nothing happens. Why?|You did not call it|It is too short|It is Monday|Write its name with brackets.
Why split a program into functions?|Easier to read, test and use again|It runs in colour|It is longer|This is decomposition.`),
c('Text adventure','You are in a dark cave. Go left or right?','door',`
is something the game must remember|which room you are in, what is in your bag, how many lives you have|Use variables.
is something the player types|go north, take lamp, open door|Check for capitals and spaces.`,`
branching = the story splits
map = a plan of the rooms
input checking = making sure the answer makes sense
lower() = makes text small letters
game loop = ask, act, show, repeat
Zork = a famous text adventure from 1977`,`
The player types NORTH, but you test for north. How do you fix it?|Use lower() on the input|Tell them off|Remove north|Now capitals do not matter.
The player types “banana”. What should the game do?|Say it does not understand and ask again|Crash|End|This is input checking.
Four rooms each have two choices. What will help you plan?|A flowchart or a map|A ruler|A poem|Draw it first.
How do you make the lamp matter?|If lamp in bag, show the secret door|Make it red|Say lamp|Things you find should change the game.
How do you test it?|Try every path, even silly ones|Play once|Do not|Then ask a friend to break it.`),
c('Peer review and testing','Two heads find more bugs.','lady-beetle',`
is a helpful comment|line 12 may loop for ever, this name is not clear, nice use of a function|It is exact and kind.
is not helpful|this is rubbish, mine is better, looks fine|It gives them nothing to fix.`,`
test plan = what you will try and what should happen
expected result = what should happen
actual result = what does happen
boundary = right at the edge
valid = allowed
rubber duck = explain your code out loud to it`,`
A game is for ages 5 to 11. Which ages test the edges?|4, 5, 11 and 12|7 and 8|100|Try each side of the limit.
Input “abc” for an age. What are you testing?|Data that is not valid|Speed|Colour|The program should not crash.
Expected 10, actual 9. What do you do?|Look for the bug|Change what you expected|Smile|It may be off by one.
Why does talking to a rubber duck work?|Saying it slowly shows the mistake|Ducks can code|It squeaks|Really, many coders do it.
How do you change code safely in a team?|Save a version first|Delete the old one|Shout|Then you can go back.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
c('Sensing with a micro:bit','Tilt, light, heat, press.','light-bulb',`
is an input on a micro:bit|button A, the tilt sensor, the light sensor, the compass|It tells the program something.
is an output on a micro:bit|the LED grid, a sound, a radio message|It is what the program does.`,`
accelerometer = feels movement and tilt
threshold = the level that makes it act
calibrate = set it up so it reads right
radio = sends messages between boards
pin = where you join a wire
flash = load your program on to the board`,`
if light < 40, show the moon. Light is 55. What happens?|Nothing|The moon shows|It breaks|55 is not less than 40.
Your step counter counts too many. What do you change?|Raise the threshold|Lower it|Walk less|Small shakes are being counted.
How do you make a dice?|On shake, show a random number from 1 to 6|Show 6|Press A six times|Use pick random.
How do two boards talk only to each other?|Use the same radio group|Shout|Join a wire|Pick a number your friends do not use.
What is the grid of lights?|5 by 5|10 by 10|2 by 2|That is 25 LEDs.`),
c('Design and build a step counter or alarm','Real things sense the world.','alarm-clock',`
goes in the plan|what it senses, what it does, who it is for, how you will test it|Think before you code.
can go wrong|a flat battery, a loose wire, false alarms, a threshold that is too low|Test in the real place.`,`
prototype = a rough working model
false positive = an alarm when nothing is wrong
false negative = no alarm when there should be one
wearable = tech you can put on
user story = I need it so that I can...
iterate = improve it bit by bit`,`
Which mistake is worse for a smoke alarm?|It stays quiet in a fire|It beeps at toast|It is white|A false negative can kill.
You take 100 steps and it says 90. What is the error?|10%|90%|1%|10 out of 100.
It works on the desk but not on a shoe. What do you do?|Test and change it on the shoe|Use the desk|Give up|The real place matters.
Who should try it?|The person it is made for|Only you|No one|Watch and do not help.
What makes a wearable good?|Light, safe and easy to use|Big and heavy|Hot|You should forget it is there.`),
c('Variables in the real world: computer models','Will it rain? Will it spread?','thermometer',`
is something a model can help with|tomorrow’s weather, traffic at rush hour, how a bridge will bend, how a disease spreads|It is safer and cheaper than real life.
is a limit of a model|it leaves things out, wrong data gives wrong answers|It is only as good as its rules.`,`
simulation = a model that runs
assumption = something you take as true
parameter = a number you can set
garbage in, garbage out = bad data gives bad answers
forecast = a guess based on data
supercomputer = does huge sums fast`,`
Each person passes a cold to 2 more. After 3 rounds, how many new people catch it in round 3?|8|6|3|2, 4, 8
Why run a weather model 50 times?|To see how likely each result is|To warm it up|By mistake|If 40 show rain, that is 80%.
A flight simulator is safer because...|a crash hurts nobody|it is slower|it is blue|Pilots train for rare problems.
A model says 0 cars at 8 am. What do you think?|The data may be wrong|Great news|Cars are gone|Always ask if it makes sense.
Which game is a simulation?|One where you run a city|Noughts and crosses|Snap|It copies real life.`),
c('Web design: plan and build','For every eye, every screen.','laptop',`
makes a site easy to use|clear menus, big text, good contrast, alt text|All people can use it.
makes a site hard to use|flashing pictures, tiny grey text, ten fonts, sound that starts by itself|People leave.`,`
wireframe = a plain sketch of the page
home page = the first page you see
navigation = how you move round
responsive = fits any screen
HTML = what is on the page
CSS = how it looks`,`
Which tag makes a list with dots?|<ul>|<ol>|<li>|ul means unordered list.
Which one changes the colour of all paragraphs?|p { color: blue; }|<p>blue</p>|color p blue|This is CSS.
Which screen should you design for first?|A phone|A cinema|A watch|Most people browse on one.
Link text says “click here”. What is better?|Read about otters|Click|Here|A screen reader may read just the links.
Why use headings in the right order?|It helps people and search engines|It is louder|It saves power|h1, then h2, then h3.`),
c('Copyright, credit and code','Sharing is good. Stealing is not.','framed-picture',`
is free for you to use|a photo you took, art with a CC0 licence, a very old painting|Check the licence each time.
needs permission|a pop song, a film clip, a logo, a photo from a news site|Someone owns it.`,`
copyright = the maker’s right
licence = says what you may do
CC BY = use it if you name the maker
open source = code that all may read and use
fair dealing = small uses for study
plagiarism = passing it off as yours`,`
A picture has CC BY-NC. What must you not do?|Sell it|Name the maker|Look at it|NC means no commercial use.
What must you do with CC BY?|Name the maker|Pay £5|Change the colour|BY means credit.
Which one is open source?|Linux|A top-secret app|A printed ticket|Thousands of people help to make it.
You used AI to make a picture. What is honest?|Say so|Sign it as a painting|Hide it|Laws on this are still changing.
You find great code online. What do you do?|Check the licence, credit it and make sure you understand it|Paste and hide it|Sell it|You will need to fix it one day.`),
c('How AI learns','Rules by hand, or patterns from data?','robot',`
uses machine learning|a photo app that finds your dog, a spam filter, a chatbot, a song picker|It learned from examples.
follows fixed rules|a calculator, a traffic light on a timer, a kettle|Someone wrote each step.`,`
training data = examples to learn from
label = tells the computer what the example is
neural network = maths loosely based on the brain
bias = unfair results
hallucination = when a chatbot makes things up
confidence = how sure it says it is`,`
You train it on 100 cats and 2 dogs. What will it do with a dog?|Often say cat|Always say dog|Bark|The data is not balanced.
It says “dog, 51%”. How sure is it?|Hardly sure|Very sure|Certain|Half and half is a coin toss.
A chatbot gives you a fact. What do you do?|Check it in another place|Trust it|Print it|It can sound sure and be wrong.
Which data would make a face scanner unfair?|Photos of just one skin tone|Too many photos|Photos in colour|It would fail for other people.
Who is responsible if an AI makes a bad choice?|The people who made and used it|The robot|Nobody|A computer cannot be blamed.`),
c('AI: help or harm?','Use it, do not let it use you.','balance-scale',`
is a good use of AI|help a doctor spot illness, read text aloud to a blind person, give you quiz questions|It helps people.
is a worrying use of AI|fake voices to trick Gran, cheating in a test, spying on people|It hurts people.`,`
prompt = what you ask
ethics = thinking about right and wrong
automation = machines do the job
transparency = being open about how it works
data centre = where AI runs, using lots of power
human in the loop = a person checks`,`
AI wrote your whole essay. What did you lose?|The chance to learn|A pen|Nothing|Your brain grows by trying.
Which prompt gets the best help?|Give me 5 quiz questions on rivers for age 10|Rivers|Help|Say who, what and how many.
A firm uses AI to choose who gets a job. What must it check?|That it is fair to all|That it is fast|That it is blue|It may copy old unfairness.
Which job is AI worst at?|Comforting a sad child|Sorting photos|Finding a typo|People need people.
What should you never tell a chatbot?|Your full name, address or school|Your favourite colour|A sum|Treat it like a stranger.`),
c('3D design','Think in x, y and z.','ice',`
can be made with a 3D printer|a chess piece, a hearing aid, a spare part, a model bone|It is built layer by layer.
cannot be printed at home yet|a glass of milk, a puppy, a live tree|Not all things are plastic!`,`
CAD = design on a computer
STL = a file for a 3D printer
overhang = a part with nothing under it
support = holds up an overhang
filament = the plastic thread
tolerance = a small gap so parts fit`,`
A peg is 10 mm wide. How wide should the hole be?|A bit over 10 mm|Exactly 10 mm|9 mm|Leave a small gap.
How do you cut a hole in a block?|Use a shape as a hole and group them|Draw a dot|Paint it black|It takes that shape away.
A 40 mm tower prints in 0.2 mm layers. How many layers?|200|80|20|40 ÷ 0.2 = 200
How do you turn a design into something you can hold?|Slice it, then print|Hug the screen|Copy it|The slicer plans each layer.
Which shape needs support when printed?|A T|A cube|A cone, point up|The arms hang in the air.`),
c('Sound, video and podcast project','Plan, record, edit, share.','microphone',`
happens before you record|write a script, book a guest, find a quiet room|This is pre-production.
happens after you record|cut mistakes, add music, write a title, export|This is post-production.`,`
jingle = a short tune for a show
fade = get slowly louder or softer
waveform = a picture of the sound
bit rate = how much data for each second
voice-over = someone speaks over pictures
B-roll = extra shots to cut to`,`
The waveform is flat. What do you hear?|Silence|A shout|A drum|No waves, no sound.
The waveform hits the top and is cut off. What do you hear?|A crackle|Silence|A whisper|It was too loud: this is clipping.
A guest says something private by mistake. What do you do?|Cut it out|Keep it|Put it in the title|Always respect your guest.
How do you hide a cut in a video?|Show B-roll over it|Leave it black|Shout|The sound carries on.
Who can hear a podcast if you add a transcript?|People who are deaf can read it|Nobody|Only you|It helps people who search, too.`),
c('Data on the move','Bits, bytes and how long it takes.','cloud',`
is a unit of data|a bit, a byte, a kilobyte, a gigabyte|Each is bigger than the last.
is a unit of speed for data|Mbps, Gbps, kbps|It is data each second.`,`
bandwidth = how much can pass at once
latency = the wait before it starts
download = from the internet to you
upload = from you to the internet
stream = play as it arrives
buffer = data stored ready to play`,`
A file is 80 megabits and your speed is 20 Mbps. How long?|4 seconds|60 seconds|1,600 seconds|80 ÷ 20 = 4
How many bits are in 5 bytes?|40|5|13|5 × 8 = 40
A game has high latency. What do you notice?|A lag when you press|Bright colours|Loud sound|Gamers call it ping.
Why does the video stop and spin?|The buffer is empty|It is tired|It is over|Data is coming too slowly.
Two people stream and one uploads. Why is it slow?|They share the bandwidth|They are loud|It is night|Think of cars on one road.`),
c('Search and sort like a computer','Guess my number in seven tries.','magnifying-glass-tilted-left',`
is a way to sort|bubble sort, merge sort, insertion sort|It puts a list in order.
is a way to search|linear search, binary search|It finds one item.`,`
algorithm = clear steps to do a job
linear search = look at each one in turn
binary search = halve the list each time
bubble sort = swap neighbours that are in the wrong order
efficient = does the job in fewer steps
sorted = in order`,`
A number from 1 to 100. What is the best first guess?|50|1|99|You throw away half each time.
1,000 names in order. How many looks with binary search, at most?|10|500|1,000|Halve it: 500, 250, 125 and so on.
What must be true before you use binary search?|The list is in order|The list is short|It has names|If not, you cannot throw half away.
Bubble sort 5, 2, 4. After one full pass?|2, 4, 5|5, 4, 2|2, 5, 4|Swap 5 and 2, then 5 and 4.
Why do steps matter?|A huge list could take years the slow way|It is a dance|They do not|Google searches billions of pages.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
c('Networks: draw how it joins up','Star, bus, ring, mesh.','link',`
is part of a home network|a router, a laptop, a smart TV, a games console|They share one link to the internet.
is a risk on a network|a guest with no password, an old router, a shared folder open to all|Lock the door.`,`
LAN = a network in one place
WAN = a network over a big area
switch = joins wired devices
star network = all join to one middle point
mesh network = many paths between points
hotspot = shares a phone’s internet`,`
In a star network, the middle switch fails. What happens?|All lose the link|Just one does|Nothing|It is a single point of failure.
Why is a mesh hard to break?|There are many paths|It has none|It is made of steel|The internet is a bit like this.
Is public Wi-Fi safe for banking?|No, better to use your phone’s data|Yes|Only in cafés|Others may be watching.
What is the internet?|A network of networks|One big computer|A cloud in the sky|LANs joined by WANs.
How is a wired link better?|Steady and fast|You can walk with it|It is prettier|Gamers often use it.`),
c('Secret codes to real encryption','Locks made of maths.','key',`
uses encryption|a bank app, a private chat, a site with https, a contactless card|It keeps data secret.
is easy to break|a Caesar cipher, ROT13, writing backwards|A computer needs less than a second.`,`
plaintext = the message you can read
ciphertext = the scrambled message
key = unlocks the code
Vigenère = a cipher with a key word
public key = a lock that all may use
brute force = try every key`,`
Shift by 3: what is DOG?|GRJ|ALD|EPH|D to G, O to R, G to J.
A PIN has 4 digits. How many are there?|10,000|40|1,000|10 × 10 × 10 × 10
Why does a 12-letter password beat a 6-letter one?|There are hugely more to try|It looks nice|It is twice as good|Each extra letter multiplies the work.
Big primes are used in codes. Why?|It is easy to multiply but hard to undo|They are odd|They are rare|This is the maths behind https.
What does end-to-end mean in a chat app?|Only you and your friend can read it|It has two ends|It is free|Not even the firm can.`),
c('Logic gates: true or false','Every chip is made of tiny yes and no.','gear',`
is a logic gate|AND, OR, NOT, XOR|It takes in 1s and 0s and gives one out.
is an everyday AND|a car starts if the key is in and the belt is on, a safe opens with two keys|Both must be true.`,`
AND = 1 only if both are 1
OR = 1 if either one is 1
NOT = turns 1 to 0 and 0 to 1
truth table = shows every input and what comes out
transistor = a tiny switch in a chip
George Boole = worked out the maths of true and false`,`
What is 1 AND 0?|0|1|10|Both must be 1.
What is 1 OR 0?|1|0|2|One is enough.
What is NOT (1 AND 1)?|0|1|11|1 AND 1 is 1, and NOT flips it.
Two switches in a row must both be on for the lamp. Which gate is that?|AND|OR|NOT|In parallel it would be OR.
How many rows are in a truth table for three inputs?|8|3|6|2 × 2 × 2 = 8`),
c('Quantum, robots and what comes next','What may the world look like when you are 30?','rocket',`
is being tested now|self-driving cars, robot surgery, drones that bring medicine, computers with qubits|Some are in use already.
is still only in stories|time machines, a phone that reads all your thoughts, a robot that truly loves|Maybe one day?`,`
autonomous = acts by itself
drone = flies with no pilot on board
virtual reality = you are inside a made-up world
augmented reality = adds things to the real world
Internet of Things = everyday objects online
qubit = can be 0 and 1 at once`,`
A self-driving car must choose fast. Who should set the rules?|People, with care and laws|The car|Nobody|This is a question of ethics.
A smart fridge is hacked. How?|It had a weak password|It was cold|It ate it|All smart things need updates.
Rwanda uses drones to carry what?|Blood to hospitals|Pizza|Books|They save hours on bad roads.
Which app uses augmented reality?|One that shows a sofa in your room|A calculator|An alarm|It adds to what your camera sees.
Which skill will always help?|Learning new things|Knowing one app|Fast typing only|Tools change. Thinking lasts.`),
c('Project 1: choose a real problem','Who needs help, and with what?','light-bulb',`
is a good project idea|a quiz to help Year 2 learn to tell the time, a bin counter for the school, a map of quiet places|It helps real people.
is too big for six weeks|a new Google, a film with 100 actors, a robot chef|Start small, then grow.`,`
brief = what you must make and why
scope = how big the job is
milestone = a big step you must reach
success criteria = how you will know it works
must have = it fails without this
could have = nice if there is time`,`
What do you do before you design?|Talk to the people who will use it|Pick a font|Draw a logo|You are not the user.
What does MoSCoW help you to do?|Sort jobs into must, should, could and won’t|Speak Russian|Draw|Do the musts first.
You have six weeks and four jobs. What will help?|A timeline|A wish|A new chair|Put the hard bit early.
A friend’s idea is just like yours. What can you do?|Join up|Argue|Give up|Two heads are better than one.
Which is a good success criterion?|8 out of 10 pupils can use it with no help|It is good|I like it|You can measure it.`),
c('Project 2: design it','Sketch, show, change.','pencil',`
belongs in the design|a sketch of each screen, a flowchart, a list of variables, the colours|Then anyone could build it.
can wait until the end|polish, extra levels, a theme tune|Make it work first.`,`
wireframe = a plain sketch of a screen
user interface = what the user sees and touches
flowchart = steps and choices in boxes
pseudocode = code written in plain words
storyboard = pictures in order
consistency = things look and work the same all through`,`
IF score is 10 THEN say well done. What is this?|Pseudocode|Python|HTML|Plan in words before you code.
Where do you put the most important button?|Where the eye goes first, and big|Hidden in a menu|At the back|Try it on a friend.
A tester taps the title, not the button. Why?|The title looks like a button|They are silly|It is broken|Change the design, not the user.
How do you design for someone who cannot use a mouse?|Make it work with keys|Make it smaller|Add a mouse|Try the Tab key.
Which colours have the best contrast?|Black on yellow|Grey on white|Red on green|Road signs know this.`),
c('Project 3: build it bit by bit','Small steps, run it often.','hammer-and-wrench',`
is a good habit when you build|save versions, test each bit, name things clearly, ask for help|You go faster in the end.
is a bad habit when you build|write it all, then run it once, no saves, hide a bug|It will bite you.`,`
module = one part of a program
version control = keeps every old copy
commit = save a version with a note
refactor = tidy code but keep what it does
integrate = join the parts
technical debt = quick fixes you must pay for later`,`
You wrote 60 lines and it breaks. What would have helped?|Test after each few lines|Write 100 more|A new screen|You would know which bit broke it.
Two of you edit the same file. How do you stay safe?|Agree who does which part, and save versions|Race|Use the same name|Then join the parts.
Your code works but is messy. What next?|Tidy it, then test again|Leave it|Delete it|This is called refactoring.
You are stuck for 20 minutes. What do you do?|Take a break or ask|Stay for 3 hours|Cry|Fresh eyes see more.
Which note is best for a saved version?|Fixed the score bug|Stuff|Final final 2|You will thank yourself.`),
c('Project 4: test with real users','Watch, do not tell.','eyes',`
is a good task for a tester|find the high score, start a new game, change the sound|You can see if they manage.
spoils a test|telling them where to click, laughing, only asking your best friend|You will not learn the truth.`,`
usability = how easy it is to use
tester = tries it out
observation = watch and write down
feedback = what they think and feel
priority = which to fix first
bias = when you hope for one answer`,`
Three of five testers get lost on page 2. What do you fix first?|Page 2|The logo|The music|More people hit that problem.
A tester says “It is fine.” What do you ask?|What was the hardest part?|Are you sure?|Is it great?|Open questions get more.
How many testers find most of the problems?|About 5|1|500|After that you hear the same things.
You feel hurt by a comment. What helps?|It is about the work, not me|Shout back|Delete it all|Every maker hears it.
Which is the best proof that it got better?|More testers finish than before|I like it more|It is bigger|Count before and after.`),
c('Project 5: launch and show','Tell the story of what you made.','megaphone',`
goes in your talk|the problem, a live demo, what you learned, what comes next|Keep it to three minutes.
is best left out|every line of code, an excuse, tiny text on a slide|People will switch off.`,`
demo = show it working
pitch = a short talk to win people over
portfolio = a set of your best work
documentation = tells others how it works
credits = thanks to all who helped
legacy = what lives on after you leave`,`
What do you say first?|Have you ever...? Then the problem|Sorry, it is not good|My name has 5 letters|Hook them.
The demo crashes. What do you do?|Show the pictures you kept ready|Run away|Blame the laptop|Always have a plan B.
How can the school keep using it next year?|Write a simple guide|Take it with you|Lock it|That is your legacy.
What did you learn when it went wrong?|How to find and fix a problem|Nothing|To give up|This is the best part of any talk.
How do you end?|Thank you. Any questions?|That is it, I guess|Bye|Smile and wait.`),
c('Digital me at secondary school','New phone, new apps, new choices.','mobile-phone',`
is a wise move|charge it outside your room, keep groups small, ask before you post a friend, take a break|You are in charge.
can lead to trouble|sharing a password to be kind, adding people you do not know, posting when angry|Wait ten minutes first.`,`
group chat = many people in one chat
screenshot = a picture that can last for ever
peer pressure = when friends push you
blackmail = threats to make you do something: never pay, tell an adult
CEOP = you can report online abuse here
digital balance = time on and time off`,`
A group chat turns mean about someone. What do you do?|Say stop or leave, and tell an adult|Join in|Watch|Silence can look like yes.
Someone asks for a private photo. What do you do?|Say no, block and tell an adult|Send one|Send an old one|It is never your fault if they ask.
You get 200 messages in one night. What can you do?|Mute it|Answer them all|Throw the phone|Sleep matters more.
A friend wants your password to keep your streak. What do you say?|No, sorry, I do not share it|OK|Only once|Real friends will get it.
Where can you talk to someone for free, day or night?|Childline: 0800 1111|A game chat|A stranger|You can also chat online.`),
c('Careers in computing','More than typing in the dark.','laptop',`
is a job in computing|game designer, security expert, data scientist, web designer|There are many ways in.
uses computing in another job|a farmer with drones, a vet with scans, a musician with a laptop|Nearly every job does now.`,`
data scientist = finds patterns in data
ethical hacker = paid to find weak spots
UX designer = makes things easy to use
software engineer = plans and builds programs
apprentice = learns while working
teamwork = the skill that all these jobs need`,`
What does an ethical hacker do?|Breaks in with permission, to help fix it|Steals|Sells cars|They are the good side.
Who is right for computing?|Anyone who is curious|Only boys|Only people good at maths|It needs artists, writers and thinkers.
Which women-only team worked out codes and paths with computers?|There were many, at Bletchley Park and NASA|None|One in 2020|They were left out of the story for years.
Which skill is the most use?|Breaking a problem into parts|Typing with one finger|Knowing one game|You have done it all year.
What can you do this summer?|Make a small project you care about|Wait|Nothing|A Scratch game or a web page.`),
c('Computing quiz week','All you know, all mixed up.','trophy',`
is hardware|a screen, a keyboard, a chip, a cable|You can touch it.
is software|a browser, a game, an app, an operating system|It is made of code.`,`
hardware = the parts you can touch
software = the programs
input = goes in
process = is worked on
output = comes out
network = computers joined together`,`
What is 1011 in binary?|11|13|1,011|8 + 0 + 2 + 1 = 11
Which one is a loop?|Repeat 10|If x > 3|Set x to 1|It does it again and again.
Which one is selection?|If touching red|Repeat 4|Wait 1|It makes a choice.
Which is the order for a program?|Plan, build, test, improve|Build, plan, sell|Test, sleep|And then round again.
What is the most important rule online?|Treat people as if they were in the room|Be first|Win|And ask for help when you need it.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].computing.days=1;

COURSE[6].art=[
/* ---- autumn term ---- */
a('Sketchbook like an artist','Test, fail, note, try again.','open-book',`
shows an idea growing|four small sketches, a colour swatch, a crossed-out plan, a note to yourself|Thinking on paper.
is a way to record from life|a two-minute sketch, a rubbing, a photo, a leaf stuck in|Look, then draw.`,`
swatch = a small patch of colour or cloth
study = a careful drawing of one part
refine = make better bit by bit
annotate = write notes beside it
visual journal = a diary in pictures
composition = how things are placed`,`
What did Leonardo keep for 40 years?|Notebooks|Cats|Coins|Over 7,000 pages are left.
Your first idea is good. What do you do?|Try three more|Stop there|Throw it out|The best is often number four.
What is a blind contour drawing?|Draw while you look only at the object|Draw with your eyes shut|Draw in the dark|It trains your eye.
How long should a gesture sketch take?|Under a minute|A day|An hour|Catch the movement.`),
a('War artists: Paul Nash','We are making a new world.','sunrise',`
was a war artist|Paul Nash, Laura Knight, Henry Moore, John Singer Sargent|They showed what war was like.
is seen in Nash’s trench paintings|broken trees, mud like waves, a cold sun|The land itself is hurt.`,`
Paul Nash = painted the ruined fields of the First World War
Laura Knight = painted women at work in the Second
Gassed = a huge painting by Sargent
official war artist = sent by the state to record
symbolism = things that stand for ideas
sombre = dark and serious`,`
Why is the title We Are Making a New World bitter?|It shows a dead land|It is a joke for children|It shows a new town|Nash was angry.
What does Ruby Loftus do in Laura Knight’s picture?|Makes a part for a big gun|Bakes|Drives|It was very hard, skilled work.
What did Henry Moore draw in the Blitz?|People asleep in the Tube|Bombs|Planes|He used wax and ink.
Which colours suit a sad battlefield?|Browns, greys and dull greens|Pink and gold|Bright orange|Colour sets the mood.`),
a('Wax, ink and shadow: Henry Moore','Bodies like hills.','candle',`
is part of the wax-resist method|draw in wax, wash with ink, add pen lines|The wax pushes the ink away.
is true of Henry Moore’s sculpture|big smooth curves, holes right through, people lying down|It can look like land.`,`
wax resist = wax keeps the paint off
Henry Moore = a sculptor from Yorkshire
reclining figure = a person lying back
bronze = a metal for statues
form = shape in three dimensions
section line = a line that goes round a form`,`
Why did Moore put holes in his figures?|To let light and space in|To save stone|By mistake|A hole can be as strong as a solid.
Where can you walk among his big bronzes with sheep?|At his old home in Hertfordshire|In a bank|On the Moon|Sheep like the shade.
How do curved lines make an arm look round?|They wrap round the form|They hide it|They are red|Think of rings on a tube.
What goes first, wax or ink?|Wax|Ink|They go on at once|Ink will not stick to wax.`),
a('Poster power','One picture, three words.','megaphone',`
makes a strong war poster|a bold face, a pointing hand, a short order, two or three colours|You get it at a glance.
is a way to use letters|big capitals, a curve, a gap, a drop shadow|This is typography.`,`
typography = the art of letters
slogan = a short line you recall
Abram Games = made over 100 war posters
stencil = a cut shape to paint through
layout = where things go
Keep Calm = a poster that was hardly used in the war`,`
What did Abram Games aim for?|Maximum meaning, minimum means|Lots of words|Gold paint|Say much with little.
What does a pointing finger do?|Makes you feel it means you|Hides the face|Shows the way out|Kitchener’s poster did this.
Careless talk costs lives. What was it about?|Spies may be listening|Speak up|Phone bills|It used cartoons.
How many typefaces should one poster have?|One or two|Ten|None|Too many look messy.`),
a('Portraits with feeling: Expressionism','Paint how it feels, not how it looks.','crying-face',`
is an Expressionist artist|Edvard Munch, Ernst Kirchner, Franz Marc|They worked around 1900 to 1930.
shows strong feeling|jagged lines, odd colours, a twisted shape, thick paint|It is not meant to be neat.`,`
Expressionism = shows strong feelings
Edvard Munch = painted The Scream
distort = pull out of shape
Franz Marc = painted blue horses
jagged = sharp and uneven
woodcut = a print from carved wood`,`
What is the figure in The Scream doing?|Covering its ears|Singing|Laughing|Munch felt a scream pass through nature.
Where was Munch from?|Norway|Spain|Japan|The sky may be a real red sunset.
What did blue mean to Franz Marc?|Calm spirit|Anger|Food|Yellow was gentle and red was heavy.
Which line looks most tense?|A zigzag|A slow curve|A flat line|Lines have feelings too.`),
a('Käthe Kollwitz and lines of sorrow','A mother’s arms.','red-heart',`
is a tool for deep black|charcoal, compressed charcoal, black chalk, soft graphite|Smudge it, then lift out light.
is a theme in her work|a mother and child, hunger, loss, peace|She lost a son in the war.`,`
charcoal = burnt wood you draw with
lithograph = a print from a flat stone
putty rubber = lifts out light
gesture = what the body says
chiaroscuro = strong light and dark
empathy = feeling with someone else`,`
Where does her statue of a mother and dead son stand?|In Berlin|In Paris|In Rome|It is alone under an open roof.
How do you draw with a rubber?|Lift out light from dark charcoal|Rub it all out|Colour it|Start with a grey page.
What do hands tell us in a picture?|What a person feels|The time|Their age only|Look at how they hold the child.
Who was famous for chiaroscuro?|Caravaggio|Warhol|Mondrian|A beam of light in a dark room.`),
a('Draw the figure','Seven and a half heads tall.','person-standing',`
is right for an adult body|the legs are about half the height, arms reach mid-thigh, elbows at the waist|Measure with heads.
is right for a baby|a big head, short legs, a round tummy|About four heads tall.`,`
proportion = how sizes compare
gesture drawing = a quick sketch of a pose
line of action = the main curve of the body
joint = where the body bends
foreshortening = parts that point at you look short
mannequin = a wooden figure to draw from`,`
How do you check a pose fast?|Hold out a pencil and measure|Guess|Use a stamp|Compare the head to the body.
A hand points at you. How does it look?|Big and short|Long and thin|Tiny|This is foreshortening.
What do you draw first?|The line of action|The shoes|The eyelashes|Big shapes, then small.
About how big is your hand?|From chin to hairline|Half your head|As big as your arm|Try it on your own face.`),
a('Printing: reduction lino','Cut, print, cut again.','printer',`
is a safe way to cut lino|use a bench hook, cut away from you, keep your other hand behind|The tool can slip.
is a step in a reduction print|print the light colour, cut more away, print a darker colour|You cannot go back!`,`
lino = a soft sheet you carve
gouge = the tool that cuts
registration = lining up each colour
reduction print = one block, cut more each time
baren = a pad to press the paper
negative space = the part you cut away`,`
Which colour do you print first?|The lightest|The darkest|Black|Dark covers light.
Why can you never print more of them later?|The block has been cut away|The ink dries|The law says so|It is used up as you go.
You want 10 prints. How many first layers do you make?|12 or more|10|1|Some will go wrong.
What was Picasso’s last colour, most of the time?|The darkest|White|Pink|He made it famous.`),
a('Memory and collage','Torn paper, old maps, faces.','framed-picture',`
could go in a memory collage|a bus ticket, a copy of an old photo, a map, a scrap of cloth|Each has a story.
is a way to join layers|glue, stitches, staples, tape|Choose to hide it or show it.`,`
Kurt Schwitters = made art from litter
Hannah Höch = cut up magazines to say something new
photomontage = photos cut and joined
juxtapose = put unlike things side by side
ephemera = tickets and scraps not meant to last
layer = one thing on top of another`,`
Why use a copy of the photo and not the real one?|You cannot replace it|It is bigger|It is wet|Keep the real one safe.
What happens when you put a big eye on a small body?|It makes us look and think|Nothing|It is a mistake|This is juxtaposition.
How do you make new paper look old?|Stain it with tea|Burn it|Freeze it|Let it dry flat.
Which group began with nonsense, in anger at the war?|Dada|Pop art|The Impressionists|It started in 1916 in Zurich.`),
a('Clay heads and busts','Think of the skull under the skin.','bust-in-silhouette',`
is a clay tool|a wire loop, a wooden knife, a sponge, a needle|Fingers are tools too.
stops clay from cracking|even walls, a hollow inside, slow drying under plastic|Air and rush are the enemy.`,`
bust = head and shoulders
armature = a frame inside
hollow out = take clay from the middle
patina = the colour of old metal
glaze = a glassy coat
maquette = a small test model`,`
Why must a clay head be hollow?|Thick clay can burst in the kiln|To hold sweets|To hear better|Keep walls about 1 cm.
Where do the eyes go?|Half way down the head|At the top|Near the chin|People put them too high.
What are Ife heads from Nigeria known for?|Calm, lifelike faces|Big ears|Glass|They are about 700 years old.
What do you do first?|Get the big egg shape right|Add eyelashes|Paint it|Turn it all the time as you work.`),
a('Wire and Giacometti','Thin as a shadow.','person-running',`
is true of Giacometti’s figures|very tall, very thin, rough skin, big feet|They look alone.
is good for wire work|soft wire, pliers, goggles, a wooden block|Mind the sharp ends.`,`
Alberto Giacometti = a Swiss sculptor of thin people
Alexander Calder = drew in the air with wire
mobile = art that hangs and moves
plinth = the block it stands on
tension = a pull
isolation = being all alone`,`
Who made the first mobiles?|Calder|Giacometti|Moore|He also made a wire circus.
Why are the feet so big?|To hold the thin body up|They had big shoes|By mistake|It roots them to the ground.
How do you make a wire figure run?|Lean it and bend the knees|Make it straight|Lay it down|Look at the line of action.
What does a mobile need?|Balance|Paint|A motor|Start from the bottom and work up.`),
a('Light in the dark: scraper and night scenes','Start with black.','full-moon',`
gives light in a dark picture|a lamp, the Moon, a fire, a phone screen|Where is it coming from?
is a way to draw white on black|scraper board, white pencil, chalk on black paper|You draw the light, not the shade.`,`
nocturne = a night scene
Whistler = painted fireworks over the Thames
Rembrandt = lit faces in dark rooms
scraper board = scratch black away to show white
highlight = the brightest spot
silhouette = a shape with light behind it`,`
A face is lit from below. How does it feel?|Spooky|Friendly|Sleepy|We are used to light from above.
What did Edward Hopper paint in Nighthawks?|People in a late café|Owls|A circus|It feels lonely.
Is the night sky really black?|It is often deep blue or purple|Yes|It is green|Look hard next time.
What do you leave alone on scraper board?|The dark parts|The light parts|All of it|Each scratch adds light.`),
a('Winter gift: book making','Fold, sew, cover.','books',`
is a kind of handmade book|a concertina, a stitched booklet, a flag book, a scroll|You choose how it opens.
is a part of a book|the spine, the cover, the endpaper, a page|Look at one on your shelf.`,`
bone folder = a smooth tool for sharp folds
signature = a set of folded pages
spine = the back edge
endpaper = joins the pages to the cover
pamphlet stitch = a simple three-hole stitch
concertina = folds like a fan`,`
How many pages do you get when you fold 4 sheets in half?|16|8|4|Each fold gives 4 sides.
How many holes does a pamphlet stitch use?|3 or 5|2|10|Start and end in the middle.
Why make a small dummy first?|To check the order and size|To play|To waste paper|Number each page.
Who made books with pictures and poems by hand 200 years ago?|William Blake|Banksy|Moore|He wrote Tyger Tyger.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
a('Scientific drawing: Haeckel and Merian','Draw what is there, not what you think.','butterfly',`
is a rule for a scientific drawing|sharp thin lines, labels, true scale, no guesswork|It must help a scientist.
drew nature with great care|Maria Merian, Ernst Haeckel, Beatrix Potter|They found out new things by looking.`,`
Maria Sibylla Merian = sailed to Surinam to paint insects
Ernst Haeckel = drew sea creatures like jewels
specimen = one thing you study
magnify = make look bigger
symmetry = both sides match
stipple = shade with dots`,`
Drawn 10 cm, real 2 cm. What is the scale?|×5|×2|×20|10 ÷ 2 = 5
What did Merian show that people did not know?|Caterpillars turn into butterflies|Bees read|Moths eat iron|Some still thought insects came from mud.
What else was Beatrix Potter very good at?|Drawing fungi|Football|Bridges|Her work is still used.
How do you draw a shell well?|Find the spiral first|Start with the colour|Trace a circle|Then add bands, then dots.`),
a('Creatures: real and invented','Take a beak, a wing, a tail.','dragon',`
is a mixed-up beast|a griffin, a centaur, a mermaid, a sphinx|Two or more animals in one.
makes an invented creature look real|joints that work, weight on its feet, fur that follows the body, a shadow|Steal from nature.`,`
hybrid = made of two or more kinds
anatomy = how a body is put together
concept art = pictures that plan a film or game
texture = scales, fur or skin
adaptation = a feature that helps it live
silhouette = its shape should be clear in black`,`
Your beast lives in snow. What might it have?|Thick fur and wide feet|Bare thin skin|Big ears|Think like evolution.
How do film artists test a monster?|Is its black shape easy to know?|Is it green?|Is it loud?|Good designs work with no detail.
Who drew a rhino he had never seen, in 1515?|Dürer|Monet|Hockney|He gave it armour plates.
How do you show it is huge?|Draw a tiny person or tree beside it|Write big|Use red|Scale needs something to compare.`),
a('Cubism: many sides at once','Front, side and top, all in one.','puzzle-piece',`
is a Cubist artist|Pablo Picasso, Georges Braque, Juan Gris|They worked in Paris from about 1907.
is seen in a Cubist picture|flat shapes, broken pieces, dull browns, bits of newspaper|You see many views at once.`,`
Cubism = shows many views in one picture
facet = one flat face, as on a gem
Les Demoiselles d’Avignon = Picasso’s shock in 1907
fragment = a broken piece
Juan Gris = made bright, neat Cubist pictures
perspective = Cubists broke its rules`,`
How do you start a Cubist still life?|Draw it from three places on one page|Trace a photo|Draw a cube|Overlap the views.
Why did they use brown and grey at first?|So you look at shape, not colour|They had no paint|It was dark|Colour came back later.
What did African masks give Picasso?|New ways to make a face simple and strong|A hat|Paint|Many artists did not say thank you at the time.
Who made the first collage with real cane pattern?|Picasso|Turner|Morris|It was stuck on an oval picture in 1912.`),
a('Futures and cities: architecture','Draw the city you want to live in.','cityscape',`
is by a famous architect|the Shard by Renzo Piano, the Glass Pyramid by I. M. Pei, the Lotus Temple by Fariborz Sahba|Look them up.
makes a building green|solar panels, a roof garden, thick walls, rain tanks|Good for people and planet.`,`
elevation = one side, drawn flat
floor plan = the rooms from above
Le Corbusier = said a house is a machine to live in
Norman Foster = designed the Gherkin
façade = the front
biophilic = brings nature in`,`
What shape is the Gherkin good at letting past?|Wind|Noise|Buses|Its curve cuts the draught.
In 1:100, a wall is 5 cm. How long is the real wall?|5 m|50 m|50 cm|5 × 100 = 500 cm
Francis Kéré built a school in Burkina Faso. How does it stay cool?|A raised roof lets hot air out|A big fridge|Ice|He used local clay.
Who won the top prize for buildings made of paper and card?|Shigeru Ban|Gaudí|Wren|Light, cheap and kind.`),
a('Street art and Banksy','The wall is the gallery.','brick',`
is a street art method|stencil, spray paint, paste-up, mosaic tiles|It can go up fast.
is a fair question about street art|who owns the wall, is it art or damage, who can see it for free|People do not agree.`,`
Banksy = a street artist whose name is secret
stencil = lets you work fast and repeat
tag = a quick name on a wall
commission = you are asked and paid to do it
satire = uses humour to make a point
Keith Haring = drew in the New York subway`,`
What happened to Girl with Balloon when it was sold?|It shredded itself|It flew off|It sang|The buyer kept it.
What is the difference between a mural and graffiti?|A mural has permission|A mural is small|Graffiti is always bad|The law cares about this.
How many layers for a three-colour stencil?|3|1|9|One for each colour.
Where in Britain did Banksy start?|Bristol|Leeds|Bath|It has a street art festival.`),
a('Abstract: Kandinsky, Hilma af Klint, Mondrian','No thing, just shape and colour.','artist-palette',`
made abstract art|Hilma af Klint, Wassily Kandinsky, Piet Mondrian, Bridget Riley|It does not show a thing.
is found in Mondrian’s late work|black lines, red, blue and yellow blocks, white space|He never used a slanting line.`,`
abstract = does not look like a real thing
Hilma af Klint = made huge abstract works in 1906
Bridget Riley = makes lines seem to move
op art = tricks your eyes
balance = no side feels too heavy
rhythm = shapes that repeat like a beat`,`
Why did Hilma af Klint hide her work?|She thought people were not ready|She lost it|It was stolen|It was to stay hidden for 20 years after she died.
What did Kandinsky feel when he saw colours?|Sounds|Cold|Hunger|Yellow was like a trumpet.
How do you balance one big red block?|Several small dark ones far from it|Another red one on top|Nothing|Think of a see-saw.
How does op art seem to move?|Lines change width bit by bit|It has a motor|It is wet|Your eyes are fooled.`),
a('Hokusai and Hiroshige','The great wave.','water-wave',`
is part of a Japanese woodblock print|flat colour, a strong outline, a cropped view, a red seal|Each colour has its own block.
is a subject Hokusai loved|Mount Fuji, waves, workers, waterfalls|He made 36 views of Fuji, then ten more.`,`
ukiyo-e = pictures of the floating world
Hokusai = made The Great Wave
Hiroshige = made rain and bridges
Prussian blue = a new blue from Europe
woodblock = carved wood for printing
crop = cut off the edge of a view`,`
What tiny thing is in the middle of The Great Wave?|Mount Fuji|A cat|The Sun|It looks like a small wave.
How old was Hokusai when he made it?|About 70|20|10|He said he learned to draw at 73!
Which artist in France copied Hiroshige’s bridge in the rain?|Van Gogh|Turner|Holbein|Many collected Japanese prints.
How are the boats in danger?|The wave is about to crash on them|They are on fire|They are stuck|The men hold on low.`),
a('Colour theory: mood and meaning','Red for danger, red for luck.','rainbow',`
often feels warm and loud|red, orange, hot pink|It jumps out at you.
often feels cool and quiet|pale blue, grey, soft green|It moves back.`,`
hue = the name of a colour
saturation = how strong it is
value = how light or dark it is
triad = three colours equally far apart on the wheel
palette = the colours you pick
clash = colours that fight`,`
What does red mean at a Chinese wedding?|Luck and joy|Danger|Sadness|Colour depends on culture.
What does white mean at some funerals in India?|Mourning|A party|Snow|In Britain it is often black.
Why are fast food signs red and yellow?|They grab you and feel lively|They are cheap|It is the law|Design is full of choices.
You squint at your picture and it is all grey. What is wrong?|The values are too alike|It is too big|It is dry|Add a darker dark and a lighter light.`),
a('Textiles: weave, felt and wrap','From fleece to picture.','thread',`
is a way to make cloth|weaving, knitting, felting|Fibres are joined.
is a way to change cloth|dyeing, printing, stitching, burning tiny holes|It is already made.`,`
warp = threads that go up and down
weft = threads that go across
felt = wool, water, soap and rubbing
loom = holds the warp tight
Magdalena Abakanowicz = made giant hanging cloth forms
Bayeux Tapestry = is really embroidery`,`
Why does wool turn to felt?|Its tiny scales lock together|It melts|It is glued|Warm water and soap help.
What pattern is over one, under one?|Plain weave|Twill|Satin|Jeans are twill: over two, under one.
What can you weave with besides yarn?|Plastic bags, grass and ribbon|Water|Sand|Rough and smooth make it lively.
How long is the Bayeux Tapestry?|About 70 m|7 m|700 m|It tells the story of 1066.`),
a('Photography and light','Paint with your camera.','camera',`
is a camera setting|shutter speed, ISO, aperture, focus|They control the light.
is a kind of photo|portrait, landscape, macro, street|Each has its own tricks.`,`
shutter speed = how long light gets in
aperture = how wide the hole is
macro = very close up
exposure = how light or dark the photo is
golden hour = just after sunrise or before sunset
Vanley Burke = photographed Black life in Birmingham`,`
How do you blur a waterfall into silk?|A slow shutter|A fast shutter|A flash|Use a tripod.
How do you freeze a jumping dog?|A fast shutter|A slow shutter|No light|1/1000 of a second.
How can you write your name with light?|Move a torch in the dark with a slow shutter|Use a pen|Print it|It is called light painting.
What did Cindy Sherman do in her photos?|Dressed up as many characters|Took only cats|Hid|They ask who we are.`),
a('Animation: bring it to life','Squash, stretch, wait... go!','movie-camera',`
is a rule of good animation|squash and stretch, slow in and slow out, a pause before the action|It feels alive.
is a kind of animation|stop motion, hand-drawn, 3D computer, cut-out|Each has its own look.`,`
frame = one picture
key frame = the main poses
onion skin = see the last frame through this one
frame rate = pictures each second
Aardman = made Wallace and Gromit in Bristol
Lotte Reiniger = made cut-out films with shadows`,`
12 frames a second for 15 seconds. How many frames?|180|27|120|12 × 15 = 180
A ball lands. What shape is it for one frame?|Squashed flat|Square|The same|Then it stretches as it flies up.
How do you make it look slow?|Lots of tiny moves|A few big moves|Turn it round|More frames, less change.
How many seconds could a team at Aardman make in a day, more or less?|About 2 or 3|About 600|None|That is why a film takes years.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
a('Identity: who am I?','Not just a face.','mirror',`
could show who you are|your hands, your room, a list of words, a map of places you love|It does not have to be a face.
is an artist who asks about identity|Sonia Boyce, Frida Kahlo, Chila Burman, Kehinde Wiley|They mix the past with now.`,`
identity = what makes you who you are
heritage = what is handed down to you
Kehinde Wiley = paints people of today like old kings
Chila Burman = lights up buildings with neon
Sonia Boyce = won the top prize in Venice in 2022
self-portrait = you, by you`,`
Why does Wiley put flowers behind his sitters?|They grow round them like a royal pattern|He is a gardener|To hide them|He painted Barack Obama this way.
What did Chila Burman cover Tate Britain with?|Neon lights and Hindu gods|Snow|Paper|Her family had an ice-cream van.
How can one object be a portrait of you?|It holds your story|It is your size|It is new|Pick it with care.
What may a cropped face say?|I do not show you all of me|I ran out of paper|I am tall|A choice, not a mistake.`),
a('Portrait painting in layers','Dark to light, big to small.','artist-palette',`
helps you mix skin tones|burnt umber, yellow ochre, a little red, a touch of blue|There is no one skin colour.
is a stage in a portrait|a light sketch, a thin wash, blocks of tone, details last|Do not start with eyelashes!`,`
underpainting = the first thin layer
tone = how light or dark
Lynette Yiadom-Boakye = paints people she makes up
Lucian Freud = used thick paint for skin
glaze = a thin see-through layer
sitter = the person in a portrait`,`
What cools down a skin tone that is too orange?|A touch of blue|More orange|White only|Blue is the opposite.
What is wrong with adding only black for shadows?|It looks dead and dirty|It is too dear|Nothing|Try dark blue and brown.
Where is the lightest light in an eye?|The tiny spark on the pupil’s edge|The white part|The lashes|Put it in last.
How do you keep looking?|Look at the sitter more than the paper|Never look up|Paint from memory|Half the job is seeing.`),
a('Landscape: from here to there','Constable, Turner and you.','national-park',`
is a British landscape artist|John Constable, J. M. W. Turner, Joan Eardley, David Hockney|Each had their own weather.
gives a landscape depth|a path that winds in, paler hills, small far trees|Your eye goes for a walk.`,`
John Constable = painted The Hay Wain
Joan Eardley = painted storms on the Scottish coast
horizon = where sky meets land
viewfinder = a card frame to choose a view
aerial perspective = far things look blue and pale
en plein air = out in the open`,`
What did Constable study for hours?|Clouds|Ants|Coins|He wrote the time and wind on the back.
How did Joan Eardley paint in a gale?|She tied her easel down|She used a phone|She waited|Sand and grass are stuck in the paint.
Horizon high up. What do you see more of?|Land|Sky|Nothing|Low horizon gives a big sky.
How do you pick a view?|Move a card frame until it feels right|Paint it all|Shut your eyes|Leaving things out is a skill.`),
a('Installation: art you walk into','It is all round you.','mirror-ball',`
is an installation|a room full of polka dots, a giant sun in a hall, a crack in a floor|You are inside it.
can change how a room feels|coloured light, sound, mirrors, a low roof|Use all the senses.`,`
installation = art that fills a space
Yayoi Kusama = dots, pumpkins and mirror rooms
Olafur Eliasson = put a giant sun in Tate Modern
Ai Weiwei = 100 million china seeds
immersive = all round you
site-specific = made for one place`,`
What did people do under Eliasson’s sun?|Lay down and stayed|Ran away|Got burnt|It was made of lamps and mist.
What were Ai Weiwei’s sunflower seeds made of?|Painted china|Wood|Real seeds|1,600 people painted them by hand.
Why does Kusama paint dots?|She has seen them all her life|She likes measles|They are easy|It calms her.
You have a corner of the hall. What do you plan first?|How people will move and feel|The price|The label|Then test it with a box model.`),
a('Art and nature: Goldsworthy','Ice, leaves, stone, time.','fallen-leaf',`
is used by Andy Goldsworthy|icicles, leaves, stones, his own shadow|He finds it where he works.
is true of land art|it may last an hour, you keep a photo, it belongs to the place|Letting go is part of it.`,`
Andy Goldsworthy = makes art with what he finds
land art = made in and with the land
ephemeral = lasts a short time
Richard Long = made a line by walking
Spiral Jetty = a huge curl of rock in a lake
cairn = a pile of stones`,`
How did he join icicles?|With water that froze|Glue|Nails|He used spit and patience.
Leaves from green to red. What is this called?|A gradient|A grid|A cast|Sort them first.
What is the kindest rule?|Leave no harm behind|Take it all home|Use plastic|Do not pick rare flowers.
What did Richard Long leave in a field in 1967?|A line made by walking to and fro|A car|A hole|Then he took a photo.`),
a('Fashion and costume design','Clothes that tell you who.','dress',`
is something a costume can show|the time, the job, how rich, what mood|Before the actor speaks.
is a stage of costume design|a mood board, a sketch, a cloth sample, a fitting|It must move, too.`,`
silhouette = the main shape of the clothes
swatch = a small bit of cloth
fitting = trying it on and changing it
Ruth E. Carter = designed the clothes for Black Panther
Vivienne Westwood = made punk fashion
character = who the clothes are for`,`
What did Ruth E. Carter look at for Black Panther?|Real clothes from many African peoples|Only armour|Snow suits|She won an Oscar twice.
A villain’s cloak has sharp points. Why?|Sharp shapes feel dangerous|It was cheap|It is warm|Round shapes feel friendly.
How do designers draw figures?|Very tall, nine heads or more|Very short|With no legs|It shows off the clothes.
How do you make a costume from scraps look rich?|Layers, gold paint and good shape|A price tag|Leave it flat|From the back row it will glow.`),
a('Set and stage design','A whole world in a box.','performing-arts',`
helps to set a scene|a painted backdrop, a lamp, one big prop, a ramp|You need less than you think.
is a job of stage light|show the time of day, point to a person, change the mood|Light is paint.`,`
model box = a tiny stage at 1:25
backdrop = the painted cloth at the back
prop = something an actor uses
wings = the sides you cannot see
sightline = what each seat can see
Es Devlin = designs huge stages`,`
A real door is 200 cm. How tall is it at 1:25?|8 cm|25 cm|20 cm|200 ÷ 25 = 8
How do you show a wood with one thing?|A single bare tree|A photo of a car|A chair|The audience fills in the rest.
Which light looks like cold dawn?|Pale blue from low down|Hot pink|Green|Then warm it up slowly.
Why check the sightlines?|All seats must see the action|To pass time|To save paint|Sit in the corner seats.`),
a('Print and pattern: from West Africa to you','Adinkra, kente, wax print.','blossom',`
is an Adinkra idea|look back to learn, strength, only God, stay together|Each symbol is a proverb.
is a way to make a pattern grow|repeat, turn, flip, change the colour|One stamp can do a lot.`,`
Adinkra = symbols stamped on cloth in Ghana
Sankofa = go back and fetch it
kente = woven strips of bright cloth
calabash = a gourd carved into a stamp
motif = one shape in a pattern
half-drop = each row starts half way down`,`
What does the Sankofa bird do?|Looks back over its tail|Sleeps|Swims|Learn from the past.
What is the ink made from?|Tree bark|Blood|Coal|It is boiled for days.
What would you put in a symbol for your class?|A simple shape with a meaning|A long word|A photo|Make it in five lines or fewer.
How do you keep a pattern straight?|Mark a light grid|Guess|Shut one eye|Chalk brushes off later.`),
a('Paint like the weather: free brushwork','Fast, wet and brave.','cloud',`
makes a lively paint surface|a palette knife, a big brush, a sponge, a flick of the wrist|Let the marks show.
is an artist who loved free paint|Joan Mitchell, Jackson Pollock, Frank Bowling, Helen Frankenthaler|The act of painting is the picture.`,`
Abstract Expressionism = big, free paintings from 1940s New York
Jackson Pollock = dripped paint on the floor
Frank Bowling = pours paint, born in Guyana
Joan Mitchell = painted the feeling of a place
impasto = thick paint that stands up
wet on wet = colours run into each other`,`
How did Pollock paint his drip pictures?|He laid the canvas flat and walked round it|He used a stamp|He slept|He used sticks and tins.
Is it just a mess?|No, he chose the paint, speed and place|Yes|It was the cat|Try it: it is hard to control.
What did Helen Frankenthaler do with thin paint?|Let it soak into raw canvas|Drank it|Boiled it|It is called soak-stain.
How do you paint a storm with no clouds or boats?|Fast dark strokes and splashes|A neat grid|A smiley face|Paint how it moves.`),
a('Art critics: argue about it!','Is it art? Say why.','speech-balloon',`
is a reason you can argue from|how it is made, what it makes me feel, what it says, how new it is|Point to the work.
is just a taste|I hate blue, it is boring, my cat is better|It ends the talk.`,`
Turner Prize = a prize for new art in Britain
Tracey Emin = showed her own bed
Damien Hirst = put a shark in a tank
conceptual art = the idea matters most
critic = writes what they think and why
provenance = the story of who owned it`,`
Someone taped a banana to a wall. It sold for over £90,000. What is the art?|The idea|The banana|The tape|People are still laughing and thinking.
Someone says “My child could do that.” What could you answer?|But would they think of it, and why?|Yes|Go away|Ask what the artist wanted.
Should stolen art go back?|Many say yes, and some has|No one asks|It cannot|Think of the Benin Bronzes.
What do you say first about a picture?|What I can see|What it cost|What I had for lunch|Then think and wonder.`),
a('My final piece 1: idea and plan','What do you want to say?','light-bulb',`
belongs in a plan|a theme, three sketches, a list of materials, a time plan|Then you can begin.
gives you ideas|a walk, a song, a dream, a photo of Gran|Artists steal from life.`,`
brief = what you set out to do
theme = the big idea
stimulus = what sets you off
medium = what it is made with
trial = a small test
risk = daring to try something new`,`
You have ten ideas. How do you choose?|The one you cannot stop thinking about|The first|The easiest|Care makes good work.
What is a trial for?|To find out what goes wrong while it is small|To delay|To show off|Test the glue, the ink, the size.
Your theme is change. What could you show?|A path from Reception to Year 6|A plain cup|A black page with no reason|Make it yours.
Who can you be inspired by?|Any artist you have met this year|No one|Only dead ones|Say who, and how.`),
a('My final piece 2: make and show','Trust your eye.','framed-picture',`
helps when you are stuck|turn it upside down, step back, look in a mirror, take a photo in grey|You see it fresh.
is part of a good show|a clear label, light, space, a guest book|Let the work breathe.`,`
exhibition = a show of art
curate = choose and place the works
statement = a few lines about your work
mount = the border round it
evaluate = say what works and what does not
private view = the first evening, for guests`,`
How do you know when to stop?|When a new mark would not help|When the bell goes|Never|Leave it for a day, then look.
Something spills on it. What could you do?|Use it: make it part of the picture|Bin it|Cry|Many great works began as slips.
What goes in your statement?|What, how and why|Your phone number|Sorry|Fifty words is plenty.
What have you gained since Year 1?|My eye, my hand and my voice|A bigger pencil|Nothing|Look at your old sketchbooks!`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].art.days=1;

COURSE[6].dt=[
/* ---- autumn term ---- */
d('Design thinking','Feel, define, dream, build, test.','light-bulb',`
is a step in design thinking|find out how people feel, say what the problem is, think of lots of ideas, build a rough model|Go round more than once.
kills good ideas|that will never work, we did it before, only one idea|Hold your no until later.`,`
empathise = feel what the user feels
define = say the problem in one line
ideate = think of many ideas
prototype = a rough model
iterate = go round again
brainstorm = lots of ideas with no judging`,`
Which is the best problem to solve?|Grandad cannot open jars|Make something cool|Use this box|Start with a person.
How many ideas in five minutes is good?|As many as you can|One|None|Wild ones may lead to a great one.
What should a first prototype cost?|Almost nothing|A lot|£100|Paper, tape and time.
A test fails. What have you gained?|You know more than before|Nothing|A bin of waste|Fail early, while it is cheap.`),
d('Air raid shelters: strong structures','Will it hold?','house',`
made an Anderson shelter strong|a curved steel roof, soil on top, being half under the ground|It could take a near miss.
is a test for a model shelter|drop a bag of sand from 1 m, load it with books, shake it|Keep the test the same.`,`
corrugated = bent into waves, which makes it stiff
Anderson shelter = steel, in the garden
Morrison shelter = a steel cage under a table
load = the weight on it
frame = the bones of a structure
brace = a slanting part that stops it leaning`,`
Why is corrugated card stronger than flat card?|The waves act like tiny beams|It is thicker paint|It is brown|Look inside a box.
How many people could an Anderson shelter hold?|6|60|1|It was 1.95 m long.
Why put earth on the roof?|It soaks up the blast|To hide the door|To keep cats out|People grew marrows on it!
200 g model holds 5 kg. How many times its own weight?|25|10|5|5,000 ÷ 200 = 25`),
d('Build a frame structure','Measure, cut, join, brace.','hammer-and-wrench',`
is a strong corner joint|a card triangle glued on, a mitre with a pin, a lap joint|More area, more strength.
is a sign of poor work|gaps in the joints, sides of different lengths, a wobble|Measure again.`,`
gusset = a triangle that holds a corner
mitre = a joint cut at 45°
right angle = 90°, check it with a try square
diagonal = from corner to corner
rigid = does not bend
jig = holds parts in place as you make many`,`
How do you know a frame is a true rectangle?|Its two diagonals are equal|It looks fine|It is blue|Builders do this too.
You need 12 pieces of 15 cm. How much wood?|180 cm|27 cm|150 cm|12 × 15 = 180
What does a jig help you to do?|Make many the same|Dance|Paint|Factories use them all the time.
Which is best for one long thin wobbly side?|Add a diagonal|Add paint|Make it longer|Triangles again!`),
d('Wartime food: cook on rations','Woolton pie and carrot cake.','carrot',`
was used in place of something short|carrots for sugar, dried egg for fresh, parsnip for banana|Clever cooks made do.
was hard to find in 1942|bananas, oranges, white bread, real coffee|Ships had more vital loads.`,`
Woolton pie = vegetables with a potato crust
National Loaf = grey, healthy bread
substitute = use one thing for another
Lord Woolton = the Minister of Food
preserve = make food last, as in jam
frugal = with no waste`,`
Why did they use carrots in cake?|They are sweet|They are cheap to ship|They are orange|Try it: it works.
How can you keep food with no fridge?|Dry it, salt it, pickle it or bottle it|Leave it out|Paint it|Germs need water and warmth.
Mock banana was made of...|parsnip with flavouring|wood|real banana|Some children had never seen a real one!
A recipe for 8 needs 600 g of flour. How much for 5?|375 g|300 g|480 g|600 ÷ 8 = 75, and 75 × 5 = 375.`),
d('Plan a menu for a week','Balance, budget, taste.','fork-and-knife',`
gives you protein|eggs, beans, fish, chicken, tofu|It builds and mends you.
gives you fibre|brown bread, peas, apples with skin, oats|It keeps your gut happy.`,`
Eatwell Guide = shows how much of each kind to eat
portion = one share
calcium = for bones and teeth
iron = for red blood cells
budget = the money you can spend
batch cook = make lots and freeze some`,`
You have £25 for 5 dinners. How much for each?|£5|£20|£125|25 ÷ 5 = 5
Which day is not balanced?|Chips, cake and cola|Fish, rice and peas|Bean chilli and salad|Where is the green?
How many portions of fruit and veg a day?|At least 5|1|20|Mix the colours.
How do you waste less?|Plan, make a list and use leftovers|Shop when hungry|Buy double|UK homes bin about a fifth of their food.`),
d('Cook a main meal','You are the chef tonight.','cooking',`
is safe with raw chicken|its own board, wash hands after, cook until no pink is left|Germs spread fast.
is a cooking method|roast, steam, simmer, stir-fry|Each changes the taste.`,`
cross-contamination = germs move from one food to another
core temperature = how hot it is in the middle
marinate = soak in flavour
julienne = cut into thin sticks
reduce = boil until thicker
al dente = with a little bite`,`
How hot must the middle of cooked chicken be?|75 °C|35 °C|50 °C|Use a food probe.
Where does raw meat go in the fridge?|On the bottom shelf|On the top shelf|In the door|So it cannot drip on other food.
Oil in a pan catches fire. What must you never do?|Throw water on it|Turn off the heat|Shout for help|Water makes it burst into flames.
What do you do as you cook?|Taste, clean and look at the clock|Leave the room|Watch TV|Good chefs tidy as they go.`),
d('Textiles: design a waistcoat, bag or cushion','From body to pattern.','thread',`
is a way to shape flat cloth|a dart, a pleat, a gather|It fits a round body.
is a way to add colour|patchwork, fabric paint, beads, appliqué|Plan it on paper.`,`
pattern piece = a paper shape to cut round
seam allowance = extra edge for the seam
dart = a folded wedge that shapes cloth
grain line = the way the threads run
lining = the inside layer
toile = a cheap test version`,`
Why cut along the grain?|So it hangs well and does not twist|It is faster|To save pins|Look for the arrow on the pattern.
Why cut a pattern on folded cloth?|Both sides match|It is thicker|To be neat only|Put the fold line on the fold.
What do you sew first, the pocket or the side seams?|The pocket|The side seams|The hem|It is easier while it is flat.
How can you stop an edge fraying?|Zigzag stitch or pinking shears|Pull it|Wet it|Or fold it in.`),
d('Sew it: machine and hand','Slow foot, steady hands.','scissors',`
is part of a sewing machine|the foot pedal, the bobbin, the presser foot, the needle|Learn the names before you sew.
is safe with a machine|fingers clear of the needle, one person at a time, hair tied back|Watch the edge of the foot, not the needle.`,`
bobbin = holds the thread underneath
presser foot = holds the cloth flat
reverse stitch = locks the start and end
tension = how tight the thread is
tack = loose stitches to hold it for now
hem = a folded, sewn edge`,`
How do you turn a corner?|Stop with the needle down, lift the foot, turn|Pull the cloth hard|Go fast|Then foot down and on you go.
The thread keeps knotting. What do you check?|It is threaded right, top and bottom|The colour|The table|Start again calmly.
Why sew a few stitches back at the start?|So it does not come undone|For luck|To use thread|Do it at the end too.
Your seam is 1 cm. A panel must be 30 cm when done. How wide do you cut?|32 cm|31 cm|30 cm|1 cm for each side.`),
d('Finish and evaluate','Look at it with a cold eye.','thumbs-up',`
is a fair way to test a bag|hang 2 kg in it for a day, open and shut it 50 times, ask the user|Test like real life.
is a fair thing to write|the strap slipped, I would double it, the colours pleased her|Facts and next steps.`,`
durability = how long it lasts
function = what it is for
aesthetics = how it looks
modification = a small change
specification = the list it must meet
sustainable = kind to the planet`,`
Your list says holds 3 kg. It ripped at 2. What do you write?|It did not meet the list, so I would use a double seam|It is fine|3 is too many|Be honest.
Who gives the best feedback on a bag for a baby’s things?|A parent|A baby|A dog|They will use it.
What could make it kinder to the planet?|Old jeans in place of new cloth|More plastic|Extra bags|It is called upcycling.
What do you say to a friend first?|Something that works well|What is wrong|Nothing|Then one thing to try.`),
d('Lights, motors and control','Give your model a brain.','robot',`
is an input device|a button, a light sensor, a tilt switch, a microphone|It tells the program something.
is an output device|a motor, an LED, a buzzer, a screen|It does something.`,`
control = make things happen in order
sequence = one step after another
servo = a motor that turns to an exact angle
relay = a small current switches a big one
interface = joins the computer to the parts
fail-safe = if it breaks, it stays safe`,`
A crossing: car light red, wait 2 s, green man on. Why wait?|So cars can stop|To save power|It is slow|Safety comes first.
Which motor lifts a barrier to just 90°?|A servo|A fan motor|A clock|You can set the angle.
A fairground ride must stop if a bar is open. What is this?|A fail-safe|A bug|A pulley|It protects people.
What do you test first?|Each part by itself|The whole thing with paint on|Nothing|Then join them.`),
d('Make a controlled model','A lift, a gate, a buggy, a lighthouse.','flashlight',`
is part of the build|a strong frame, neat wires, a place for the battery, a cover|Leave room to mend it.
is part of the program|flash for ever, stop at the top, wait for a press|Test as you go.`,`
winch = winds up a rope
limit switch = stops a lift at the top
gearbox = makes a motor slower and stronger
housing = the case
wiring diagram = shows what joins what
debug = find and fix faults`,`
The lift goes up but will not stop. What is missing?|A limit switch|Paint|A roof|It tells the program: you are there.
The motor is fast but weak. What do you add?|Gears|More tape|A bigger switch|Slow and strong.
A lighthouse flashes 1 s on, 4 s off. How many flashes in a minute?|12|60|15|60 ÷ 5 = 12
Why leave a door in the housing?|To change the battery or mend a wire|To look inside for fun|For air|Think of the next person.`),
d('Christmas product: batch production','Make ten, all the same, all good.','christmas-tree',`
speeds up a batch|a template, a jig, one job each, a neat table|This is how a factory thinks.
is a quality check|measure one in five, look for sharp edges, shake it, compare it with the first|Catch it early.`,`
batch = a set made together
one-off = just one
mass production = thousands, non-stop
quality control = check that it is good enough
assembly line = each person does one job
Henry Ford = built cars on a moving line`,`
One person makes 1 in 20 minutes. A line of 4 makes 1 each 4 minutes. Which makes more in an hour?|The line: 15|One person: 3|The same|60 ÷ 4 = 15
What is dull about a line?|You do the same thing all day|You see too much|It is slow|Swap jobs to help.
What did Ford’s line cut the time for a car to?|About 1.5 hours|A day|A week|It had been over 12 hours.
You find 3 bad ones in 20. What per cent is that?|15%|3%|20%|3 ÷ 20 = 15/100`),
d('Enterprise: sell for a cause','Costs, price, profit, smile.','money-bag',`
is a cost|card, ribbon, paint, table hire|You must pay for it.
helps you to sell|a sample to touch, a clear price, a story, a smile|People buy from people.`,`
profit = what is left after costs
loss = when costs are more than sales
break even = no profit and no loss
market research = find out what people want
unit cost = the cost of one
brand = what people think of when they see your name`,`
Costs are £18. You sell 30 at £1.50. What is the profit?|£27|£45|£63|30 × 1.50 = 45, and 45 − 18 = 27.
How many at £1.50 to break even?|12|18|30|18 ÷ 1.50 = 12
You have 10 left at the end. What could you do?|Drop the price a little|Throw them out|Double the price|Some money is better than none.
Why say where the money goes?|People like to help|It is a rule|To talk longer|Be honest and give proof.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
d('Mechanisms: levers, gears, cams, pulleys','Which one does the job?','gear',`
gives you more force|a long lever, a low gear, two pulleys with one rope|You move further but push less.
changes the kind of movement|a cam, a crank and slider, a rack and pinion|Round turns to straight.`,`
mechanical advantage = how much easier it gets
fulcrum = the point a lever turns on
effort = the push you give
load = what you move
rack and pinion = a round gear on a flat one
worm gear = very slow and very strong`,`
Load 60 N at 1 m from the fulcrum. Effort at 3 m. How much effort?|20 N|60 N|180 N|60 × 1 = 20 × 3
Driver 10 teeth, driven 30 teeth. How many turns of the driver for one of the driven?|3|1|30|30 ÷ 10 = 3
Which mechanism steers many cars?|A rack and pinion|A cam|A pulley|The wheel turns and the rack slides.
Two moving pulleys halve the force. What do you pay?|You pull twice as much rope|Nothing|Money|There is no free lunch.`),
d('Automata: tell a story','Turn the handle.','performing-arts',`
makes a cam toy work smoothly|a square frame, a wide guide, a waxed axle, a cam that fits tight|Test before you glue.
is an idea with a story|a shark that chases a boat, a cat that wags, a cook who stirs|Something should surprise you.`,`
snail cam = lifts slowly, then drops
eccentric cam = a circle with its hole off centre
dwell = the time when nothing moves
follower = rides on the cam
linkage = bars joined by pins
bearing = lets an axle turn with little rub`,`
Which cam makes a hammer drop?|A snail cam|A circle|An oval|It falls off the step.
A cam has 3 bumps. How many lifts in one turn?|3|1|6|One for each bump.
Two birds must peck in turn. How do you set the cams?|Half a turn apart|The same|Off the axle|One up, one down.
The follower twists. What do you do?|Use a square rod or a wider foot|Oil the bird|Push harder|A round rod spins.`),
d('Bridges and beams: engineer it','Make a bridge you can trust.','bridge-at-night',`
is a famous bridge|Tower Bridge, the Golden Gate, the Clifton Suspension Bridge, the Forth Bridge|Each solves its own problem.
makes a beam stronger|make it deeper, use an I shape, add a truss|Tall beats wide.`,`
Isambard Kingdom Brunel = designed the Clifton bridge
Emily Roebling = helped to finish the Brooklyn Bridge
cantilever = fixed at one end
truss = triangles in a row
compression = squash
tension = pull
resonance = when a shake grows and grows`,`
Turn a ruler on its edge. What happens?|It hardly bends|It bends more|It snaps|Depth matters most.
Why must soldiers break step on some bridges?|The beat could make it swing|To rest|To be quiet|London’s Millennium Bridge wobbled in 2000!
The Forth Bridge is a cantilever. How did they show it?|Two men with arms out held up a third|With a cake|With a film|It is a famous photo.
Bridge A: 40 g holds 2 kg. B: 80 g holds 3 kg. Which is better for its weight?|A|B|They are the same|50 times against 37.5 times.`),
d('Shelters after a disaster','Fast, cheap, kind.','tent',`
matters in an emergency shelter|quick to put up, light to carry, keeps out rain, safe at night|People may live there for years.
is a good material to use there|bamboo, tarpaulin, local mud bricks, paper tubes|Use what is near.`,`
humanitarian = to help people in need
flat-pack = comes in pieces
modular = add more parts as you need
ventilation = lets air move
dignity = feeling respected
co-design = plan with the people who will use it`,`
Why ask the family first?|They know what they need|To be slow|To fill a form|Privacy may matter more than size.
A truck holds 6,000 kg. Each kit is 40 kg. How many kits?|150|240|60|6,000 ÷ 40 = 150
Hot days and cold nights. What do you add?|Two layers with a gap|A black roof|Holes|Air is a good insulator.
What did one flat-pack shelter have that tents do not?|A door with a lock and a solar lamp|A lift|A garden|Small things give dignity.`),
d('Water: pumps, filters and wells','Clean water changes everything.','droplet',`
is a layer in a sand filter|gravel, sand, charcoal, cloth|Big bits first, then fine.
makes water safe to drink|boil it, strong sunlight in a bottle for a day, chlorine|A clear glass can still hold germs.`,`
filter = holds back the bits
charcoal = traps smells and some poisons
borehole = a deep narrow well
valve = lets water go one way
hand pump = lifts water with a lever
LifeStraw = lets you drink from a stream`,`
Is water from your sand filter safe to drink?|No, germs can still get through|Yes|If it is cold|Boil it too.
How far do some children walk for water each day?|About 6 km|6 m|60 km|Then there is no time for school.
What does a rolling water drum fix?|It rolls 50 litres with no heavy lifting|It cleans it|It cools it|A simple idea with a big effect.
In a pump, why must the valve shut?|So water does not run back|To keep it clean|To make noise|Your heart has valves too.`),
d('Smart materials','They notice and change.','sparkles',`
is a smart material|glass that goes dark in the sun, a mug that changes colour, metal that remembers its shape|It reacts.
is a new material|carbon fibre, graphene, Kevlar, Gore-Tex|People made it for a job.`,`
thermochromic = changes colour with heat
photochromic = changes with light
shape memory alloy = goes back to its first shape
Kevlar = stops a bullet, found by Stephanie Kwolek
graphene = one atom thick and very strong
composite = two materials joined to be better`,`
Where would thermochromic plastic help?|A baby spoon that shows if food is too hot|A window|A shoe|It changes at a set heat.
Which glasses go dark outside?|Photochromic|Thermochromic|Magnetic|Light makes them change.
What is concrete with steel rods?|A composite|An alloy|A fibre|Concrete is good at squash and steel at pull.
How did velcro begin?|With burrs stuck to a dog|In a dream|In space|George de Mestral looked with a microscope.`),
d('Ideas from nature: biomimicry','Nature had a head start.','bird',`
was copied from nature|velcro from burrs, a train nose from a kingfisher, a swimsuit from shark skin|Look closely!
is something nature does well|make no waste, use sunlight, mend itself|We are still learning.`,`
biomimicry = copying nature’s good ideas
kingfisher = its beak shaped a quiet fast train
gecko = its feet gave us new sticky tape
termite mound = showed how to cool a building
lotus leaf = water rolls off and cleans it
honeycomb = strong and light`,`
What problem did the train in Japan have?|A loud boom as it left tunnels|It was slow|It was pink|A beak shape fixed it.
What shape uses least wax for most space?|A hexagon|A circle|A star|Bees knew first.
How does a building in Zimbabwe stay cool with little power?|Air flows as in a termite mound|Ice|It is under the sea|It is the Eastgate Centre.
You need a helmet that takes a knock. Who could you study?|A woodpecker|A worm|A cat|Its skull has a spongy layer.`),
d('Redesign: make it better for everyone','Who cannot use this?','wheelchair-symbol',`
helps someone who is deaf|a doorbell that flashes, subtitles, a buzz in your pocket|Swap sound for sight or touch.
helps someone who cannot see|bumps on the kerb, a talking lift, a white line on a step|Swap sight for sound or touch.`,`
inclusive = works for all kinds of people
accessible = easy to get to and use
barrier = something in the way
tactile = you can feel it
ergonomics = fits the body
universal design = one design for all`,`
OXO made a fat soft peeler for someone with sore hands. Who buys it now?|Everyone|No one|Only chefs|Good for one can be good for all.
How do you test your own kitchen?|Try it with one hand or a blindfold, with care|Look at it|Paint it|You will soon find barriers.
Left-handed scissors have what?|The blades the other way round|A bell|No point|Now they can see the line.
What is the best first question?|What is hard for you?|Do you like it?|Is it nice?|Then listen.`),
d('Design a board game','Rules, luck, choice.','game-die',`
makes a game fun|a real choice, a chance to catch up, a surprise, a short wait for your turn|You want to play again.
makes a game dull|one lucky roll wins, rules no one gets, it takes four hours|Play test it.`,`
mechanic = what you do in a game
token = the piece you move
probability = how likely it is
rulebook = tells you how to play
balance = fair to all players
Monopoly = began as a warning about greedy landlords`,`
Two dice: which total comes up most?|7|2|12|There are six ways to make it.
Playtesters keep asking the same thing. What do you fix?|The rulebook|The players|The box|If many ask, it is not clear.
What is the chance of a 6 on one dice?|1/6|1/2|6|One side out of six.
How do you check the rules?|Give it to a new group and say nothing|Read it to yourself|Ask Mum to nod|Watch what they do.`),
d('Laser, print, build: digital making','From screen to hand.','printer',`
cuts or removes material|a laser cutter, a mill, a drill|This is subtractive.
adds material layer by layer|a 3D printer, a clay printer, icing from a machine|This is additive.`,`
CAD = design with a computer
CAM = make with a computer
laser cutter = cuts with strong light
additive = builds up
subtractive = cuts away
net = a flat shape that folds up`,`
Which is best for a thin wooden puzzle?|A laser cutter|A 3D printer|A loom|It cuts flat sheets fast.
Slots are 3 mm and the wood is 3 mm. It is too loose. Why?|The laser burns a little away|The wood grew|It is magic|Make slots a bit narrower.
What can CAD do that a pencil cannot?|Test it, turn it and change one size at once|Draw|Rub out|And send it round the world.
Why might a clinic in a far village want a 3D printer?|To make spare parts and splints|To print food|To make money|No need to wait for a ship.`),
d('Seasonal cooking: spring','Peas, herbs, eggs, rhubarb.','green-salad',`
is ready in a UK spring|rhubarb, asparagus, spring greens, radishes|Look for it from March to June.
is ready in a UK autumn|apples, pumpkins, blackberries, leeks|Wait for September.`,`
seasonal = ready now, nearby
zest = the coloured skin of a lemon
blanch = boil fast, then cool
whisk = beat air in
garnish = a finishing touch
food miles = how far it came`,`
Why do whisked egg whites make a cake rise?|They are full of air|They are white|They are cold|The air grows as it bakes.
Why put peas in iced water after boiling?|To keep them green and crisp|To clean them|To freeze them|It stops the cooking.
Which part of rhubarb is poison?|The leaves|The stalk|None|Eat only the stalk, cooked with some sugar.
How do you check if an egg is fresh?|It sinks in water|It floats|It rolls|Old eggs have a big air pocket.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
d('Electric vehicles and clean travel','Quiet, fast, plug it in.','high-voltage',`
is good about electric cars|no smoke from a pipe, quiet, fewer moving parts|Cleaner air in towns.
is a problem with electric cars|a dear battery, metals from mines, too few chargers in some places|Every choice has a cost.`,`
battery pack = stores the energy
regenerative braking = slowing down charges the battery
range = how far it goes on one charge
charging point = where you plug in
hydrogen = a fuel that gives only water
emissions = gases sent into the air`,`
A car goes 400 km on 80 kWh. How far on 1 kWh?|5 km|80 km|320 km|400 ÷ 80 = 5
How do brakes give power back?|The motor runs as a generator|They get hot|They squeak|You lose less energy.
Which trip is best with no car at all?|1 km to school|300 km to Gran’s|To carry a piano|Walk, scoot or bike.
When were electric cars first popular?|About 1900|2010|1990|Then petrol got cheap.`),
d('Moon buggy challenge','Rough ground, no puncture.','rocket',`
is a problem on the Moon|no air, sharp dust, very hot then very cold, low gravity|Rubber tyres would not work.
is part of a good rover|wide wheels, a low heavy body, solar panels, a camera|It must not tip or stick.`,`
rover = a vehicle for another world
suspension = lets wheels ride over bumps
chassis = the main frame
traction = grip
payload = what it carries
remote control = steered from far away`,`
What were the wheels of the real Moon buggy made from?|Woven wire|Rubber|Wood|They had thin metal treads on top.
Why does a Mars rover drive itself a bit?|Radio takes many minutes to get there|It is lonely|It is fast|You could not stop it in time.
How do you test for sand?|A tray of dry sand on a slope|A shiny floor|A bath|Change the slope a bit each time.
What helps on big rocks?|Six wheels that move up and down alone|One wheel|Tall thin legs|It is called rocker-bogie.`),
d('Playground design','Swing, slide, share.','ferris-wheel',`
must be in a safe playground|a soft floor, no sharp edges, gaps that cannot trap a head, a fence by the road|There are laws for this.
makes it fun for more children|a wide slide, a swing seat with a back, sound pipes, a quiet corner|All kinds of play.`,`
scale model = small, but in proportion
site plan = the place from above
risk = the chance of harm
risk assessment = look for dangers and fix them
age range = who it is for
maintenance = looking after it`,`
At 1:20, a slide is 3 m. How long is the model?|15 cm|20 cm|60 cm|300 ÷ 20 = 15
Should a playground have no risk at all?|No, a little risk helps you learn|Yes|Only for adults|But no hidden dangers.
What do you ask first?|How do children here play now?|What is cheapest?|What do I like?|Go and watch.
Which floor is softest to fall on?|Deep bark or rubber|Tarmac|Stone|It soaks up the fall.`),
d('Repair café','Mend it, do not bin it.','wrench',`
is a tool for repairs|a screwdriver, pliers, a needle and thread, a tyre patch|Learn to use one this week.
can be mended at home with an adult|a flat bike tyre, a lost button, a wobbly chair, a torn book|You will save money.`,`
repair = make it work again
planned obsolescence = made to break so you buy again
right to repair = a law to help you fix things
spare part = replaces one that broke
lubricate = add oil so it slides
patch = covers a hole`,`
A torch does not work. What is the best order?|Battery, bulb, switch, wires|Buy a new one|Switch, then bin|Start with the easy thing.
Bubbles come from a tube under water. What does it show?|Where the hole is|It is clean|It is cold|Mark it, dry it, rough it, glue, patch.
Why are some phones hard to mend?|They are glued shut|They are small|They are blue|Some makers now sell parts.
What is kintsugi?|Mending a pot with gold so the crack shows|Throwing it out|A sword|The break is part of its story.`),
d('Theatre props and sets for our show','Fake it so the back row believes.','performing-arts',`
is a good stage prop|a light foam rock, a cardboard crown, an empty tea cup|It looks real but is easy to use.
is a bad stage prop|a real knife, a glass jug, a chair that wobbles|Someone may be hurt.`,`
papier mâché = paper and paste
prop = something used on stage
flat = a painted wall on a frame
stage brace = holds a flat up
quick change = swap clothes in seconds
strike = take the set down`,`
How do you make a foam rock look old?|Dark paint first, then dry-brush light|One flat grey|Glitter|Light catches the high bits.
A sword must not hurt. What do you use?|Wood or foam with silver paint|Steel|Glass|Edges must be round.
How do you hold up a painted wall?|A triangle brace with a weight|String|Hope|Tape its feet to the floor.
You need 24 crowns. What will help?|A template and a line of helpers|One tired person|Gold bars|Batch production again.`),
d('Engineering heroes','They asked: what if?','wrench',`
was an engineer or inventor|Isambard Kingdom Brunel, Sarah Guppy, Garrett Morgan, Hertha Ayrton|They solved real problems.
is something an engineer does|draws, tests, works out sums, talks to people|It is a team job.`,`
Sarah Guppy = patented a way to make bridge piles
Garrett Morgan = made a traffic signal and a smoke hood
Hertha Ayrton = made fans that blew gas from trenches
Ellen Ochoa = an engineer who went to space
Trevor Baylis = made the wind-up radio
Roma Agrawal = worked on the Shard`,`
Why did Baylis make a wind-up radio?|To spread health news where there was no power|For fun|For the Queen|It was used all over Africa.
What did Hertha Ayrton’s fan do?|Pushed poison gas out of trenches|Cooled tea|Dried hair|Over 100,000 were sent.
Which kind of engineer works on hearts and hips?|Biomedical|Civil|Marine|Civil engineers build roads and bridges.
What do all these people share?|They did not stop when it failed|They were rich|They were lucky|You can do that too.`),
d('Summer food: street food stall','Small plate, big flavour.','burrito',`
is street food|falafel, tacos, momo, bao|You eat it with your hands.
keeps a stall safe|clean hands, hot food kept hot, a list of allergens, a cool box|Food law is strict.`,`
momo = dumplings from Nepal and Tibet
falafel = fried balls of chickpeas
allergen = food that can make some people ill
hygiene rating = a score from 0 to 5
skewer = food on a stick
sample = a taste for free`,`
How hot must hot food be kept?|Over 63 °C|Over 30 °C|Over 10 °C|Below that, germs grow.
How many main allergens must be listed in the UK?|14|2|50|Nuts, milk, egg and more.
One wrap costs 90p to make. You want to double your money. What price?|£1.80|£0.90|£3.60|2 × 90p
How do you make a queue feel short?|Prepare first, keep the menu small|Go slow|Shut|Three things done well.`),
d('My big project 1: find and plan','A real thing for a real person.','memo',`
goes in the project plan|who it is for, a specification, a cutting list, a week by week plan|Then you can start.
is a good source of ideas|a problem at home, a broken thing, a chat with a neighbour|Look and listen.`,`
client = the person you make it for
cutting list = each part and its size
Gantt chart = shows when each job is done
specification = what it must do
constraint = a limit
contingency = spare time for problems`,`
Your client says “something for pens”. What do you ask?|How many, where, and for whom?|What price is gold?|Nothing|Dig for detail.
You have 6 weeks. How many for making?|About 3|6|0|Leave time to plan and test.
Your list has 14 rules. What do you do?|Mark which ones matter most|Do none|Add 14 more|Must, should, could.
Which drawing helps you cut the parts?|One with sizes in mm|A colour sketch|A map|Check each number twice.`),
d('My big project 2: make','Measure twice, cut once.','hammer-and-wrench',`
is good workshop sense|clear the bench, wear goggles, label parts, tidy as you go|You work faster and safer.
is a way to fix a mistake|fill a gap, sand it down, turn it into a feature, cut that part again|It happens to all makers.`,`
tolerance = how much a size may be off
dry fit = put it together with no glue
clamp = holds it as it dries
finish = sand, paint or varnish
grit = how rough the sandpaper is
varnish = a clear hard coat`,`
Why do a dry fit?|To see if it goes together before you glue|To keep it dry|To rest|Glue does not forgive.
Which paper goes first, 60 grit or 240 grit?|60|240|It does not matter|Rough, then smooth.
You cut a part 5 mm short. What now?|Cut another, or change the design and note it|Hide it|Pull it longer|Write down what you changed.
Glue needs 24 hours. What do you do now?|Clamp it and work on another part|Hold it all night|Go on with it wet|Plan for drying time.`),
d('My big project 3: test, show, pass on','What did you learn?','trophy',`
is proof that it works|a photo of it in use, a test result, words from the client|Show it, do not just say it.
is a next step|make it lighter, try a new material, make two more|No design is ever done.`,`
evaluation = what worked and what did not
client feedback = what they said
patent = protects a new idea
portfolio = your work in one place
reflect = think back
legacy = what you leave behind`,`
Your client uses it upside down. What do you learn?|How they see it, and how to make it clearer|They are wrong|To shout|Watch, and learn.
What is the best photo for your board?|It being used by the client|An empty table|Your shoes|It tells the story.
Which question ends a good evaluation?|What would I do next time?|Can I go?|Who is best?|Be your own coach.
Why keep the ideas you did not use?|They may fit your next project|To fill a bag|For the fire|Designers keep all their notes.`),
d('Ready for the workshop at secondary school','New tools, new rules.','goggles',`
is a machine you may meet in Year 7|a pillar drill, a belt sander, a band saw for staff only, a laser cutter|Learn it one at a time.
is a rule in the workshop|walk, apron on, one at a machine, know the red stop button|Rules save fingers.`,`
pillar drill = makes straight holes
vice = grips the work
emergency stop = the big red button
MDF = board made from wood dust
acrylic = a hard shiny plastic
line bender = heats plastic so it folds`,`
The drill bit is stuck. What do you do first?|Press stop|Pull it|Hold the work tighter|Then tell the teacher.
Where does your tie go near a drill?|Tucked in or off|Over your shoulder|In your mouth|It could wind round.
Which material can you heat and bend?|Acrylic|MDF|Oak|It is a thermoplastic.
What will your new teacher like most?|Someone who asks before touching|Someone who rushes|Someone who hides mistakes|Ask. It is never silly.`),
d('Design quiz and look ahead','Think, make, break, fix.','rocket',`
is a renewable material|bamboo, wool, cork, pine|It grows back.
is not renewable|plastic from oil, steel, glass, copper|It can be recycled, though.`,`
form = the shape and look
function = the job it does
sustainable = does not harm the future
user = the person at the heart of it
innovation = a new idea that works
prototype = try it out`,`
Which comes first in good design?|The user|The logo|The box|Always.
What does LED save next to an old bulb?|About 80 to 90% of the power|Nothing|Half a second|It lasts for years too.
Which one is a lever?|A see-saw|A ramp|A screw|It turns on a fulcrum.
What is the best thing you made this year?|You decide, and say why|The first|The biggest|Take a photo of it for your portfolio.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].dt.days=1;
}
