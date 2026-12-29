/* YEAR 4 COMPUTING, ART, AND DESIGN AND TECHNOLOGY (ages 8 to 9), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',4), {wk:a,back:ab}=KIT.weeks('art',4), {wk:d,back:db}=KIT.weeks('dt',4);
COURSE[4].computing=[
/* ---- autumn term ---- */
c('Networks of networks','The internet joins networks all over the world.','globe-with-meridians',`
is part of the internet’s hardware|a router, an undersea cable, a server, a phone mast|You can touch it.
is something you use on the internet|a website, an email, a video call|It is a service.`,`
network = computers joined so they can share
router = sends data the right way
server = a computer that stores and sends out web pages
packet = a small piece of a message
internet = a network of networks`,`
How does data cross the ocean?|Mostly through cables on the sea bed|By ship|By whale|Light flashes along thin glass threads.
Why is a message cut into packets?|They can travel different ways and join up again|To save paper|To hide it|If one gets lost, only that part is sent again.
What does a home router do?|Joins your devices to the internet|Cooks|Prints|It often has small flashing lights.
Is the Web the same as the internet?|No, the Web is pages that travel on the internet|Yes|Only on phones|The internet also carries email and games.`),
c('Who made that page?','Anyone can put things on the Web.','newspaper',`
is a clue that a page can be trusted|it names the author, it was updated this year, other sites agree|You can check it.
is a clue to be careful|it has lots of pop-ups, it wants your password, it has spelling mistakes|It may be fake.`,`
content = what is on a page
author = the person who made it
opinion = what someone thinks
fact = something that can be proved
fake news = a made-up story that looks real`,`
The best football team is Leeds. What is this?|An opinion|A fact|A bug|People will disagree.
Water boils at 100 °C at sea level. What is this?|A fact|An opinion|An advert|You can test it.
Who owns the things you make online?|You do|Everyone|Nobody|Others should ask before they use it.
What does Ad next to a search result mean?|Someone paid for it|It is the best|It is about sums|It may still be useful, but be aware.`),
c('Search engines','They follow links and make a giant list.','magnifying-glass-tilted-left',`
is a good set of search words|Viking longship facts, capital of Peru, how do bees make honey|It uses key words.
is a poor set of search words|tell me the thing, stuff, that film with the man|It is not clear.`,`
search engine = finds pages that match your words
web crawler = a program that reads pages and follows links
index = the giant list a search engine makes
ranking = the order of results
key word = an important word to search for`,`
Why put speech marks round search words?|To find that exact phrase|To be polite|To shout|The words must be side by side.
What helps a page come near the top?|Many good sites link to it|It is blue|It is short|The search engine thinks it is useful.
You get millions of results. What do you do?|Add another key word|Read all|Give up|Be more exact.
Is the first result always the best?|No|Yes|Only at school|Look at a few.`),
c('Strong passwords and tricks','Three random words make a strong password.','locked-with-key',`
is a strong password|purple-Tiger-lamp-92, RockCloudSpoon!7|It is long and hard to guess.
is a weak password|1234, password, your own name|It is one of the first a thief will try.`,`
phishing = a fake message that tries to steal your details
two-step check = a code as well as a password
hacker = someone who breaks into computers
scam = a trick to get money or details`,`
A message says You won a phone! Click now. What is it?|Probably a scam|A gift|A friend|Tell an adult.
Should you use one password for everything?|No|Yes|Only for games|If one is stolen, all are open.
Who can you tell your password?|A parent or carer|Your best friend|A player in a game|Real companies never ask for it.
What should you do if your account is hacked?|Tell an adult and change the password|Hide it|Make fun of it|Act fast.`),
c('Your digital footprint','What you post can stay for years.','paw-prints',`
is fine to post|a drawing of a dragon, a book review, a cake recipe|It gives nothing private away.
should be kept off the Web|your address, a photo of a friend who said no, the time you are home alone|It could hurt someone.`,`
digital footprint = the trail you leave online
privacy settings = choose who can see your things
consent = saying yes
screenshot = a picture of what is on the screen
reputation = what people think of you`,`
You delete a post. Can it still be out there?|Yes, someone may have saved it|No|Only on Mondays|Think before you post.
You want to post a photo of Mia. What do you do first?|Ask Mia|Post it|Add a joke|She can say no.
What does a cookie on a website do?|Remembers things about you|Feeds you|Fixes bugs|Some help, and some track you for adverts.
Which is a good test before you post?|Would I show this to Gran?|Is it loud?|Is it quick?|If not, do not post it.`),
c('Kind online','Behind every screen is a person.','handshake',`
is what a good friend does online|sticks up for others, says well done, tells an adult|It helps people feel safe.
is cyberbullying|sending mean messages, leaving someone out on purpose, sharing a mean photo|It hurts, even if you call it a joke.`,`
cyberbullying = being cruel to someone online again and again
report = tell the site about something bad
block = stop someone from sending you messages
bystander = someone who sees it happen`,`
Someone is mean to you in a game. What do you do?|Do not reply, save it, tell an adult|Be mean back|Keep it secret|A screenshot is proof.
You see others being mean to Sam. What can you do?|Send Sam a kind message and tell an adult|Laugh|Join in|Do not just watch.
A person you met in a game wants to meet you. What do you do?|Tell an adult and do not go|Go alone|Send your address|They may not be who they say.
Why is it easy to be misunderstood online?|People cannot see your face|Words are blue|It is too slow|An emoji can help, but be clear.`),
c('Algorithms with numbers','Break a big job into small steps.','clipboard',null,`
algorithm = exact steps to do a job
decompose = break a problem into small parts
abstraction = leave out what does not matter
logic = clear thinking, step by step
flowchart = a diagram of steps with boxes and arrows`,`
Start at 2. Double it 3 times. What do you get?|16|8|6|2, 4, 8, 16.
Start at 20. Take 3 away 4 times. What do you get?|8|12|17|4 × 3 = 12, and 20 − 12 = 8.
In a flowchart, what shape is a yes or no question?|A diamond|A circle|A star|Boxes are for actions.
You plan a party. How do you decompose it?|Food, games, invites, music|Just start|Ask one big question|Small jobs are easier.
A tube map leaves out streets and hills. What is this called?|Abstraction|A bug|A loop|You see only what you need.
Which is faster to find page 80 in a 100-page book?|Open it near the end|Turn each page from 1|Start at the back cover and shut it|Cut the search down.`),
c('Turtle graphics','Tell the turtle to move and turn.','turtle',null,`
FD 50 = go forward 50 steps
RT 90 = turn right 90 degrees
LT 90 = turn left 90 degrees
PU = pen up, so no line is drawn
PD = pen down, so a line is drawn
CS = clear the screen`,`
How many degrees do you turn at each corner of a square?|90|45|360|A square has right angles.
REPEAT 4 [FD 50 RT 90]. What does it draw?|A square|A triangle|A circle|4 equal sides and 4 right turns.
REPEAT 3 [FD 50 RT 120]. What does it draw?|A triangle|A square|A star|360 ÷ 3 = 120
How far do you turn for a hexagon?|60 degrees|90 degrees|6 degrees|360 ÷ 6 = 60
How do you draw a dashed line?|Pen down, move, pen up, move|Turn round|Clear the screen|Then repeat it.`),
c('Loops that count','Say how many times to repeat.','repeat-button',`
is best done with a loop|draw 12 spokes on a wheel, clap 20 times, print a row of stars|The same step comes again and again.
is not a job for a loop|say your name once, turn the light on, pick a hat|It only happens once.`,`
count-controlled loop = repeats a set number of times
infinite loop = repeats for ever
nested loop = a loop inside a loop
iteration = one time round a loop`,`
REPEAT 5 [say hi]. How many times does it say hi?|5|1|10|One each time round.
REPEAT 3 [clap clap]. How many claps?|6|3|5|3 × 2 = 6
REPEAT 2 [ REPEAT 4 [hop] ]. How many hops?|8|6|4|2 × 4 = 8
Why use a loop?|The code is shorter and easy to change|It looks clever|It is slower|Change one number, not 20 lines.
Which loop would you use for falling snow in a game?|Forever|Repeat 1|No loop|It goes on for as long as the game runs.`),
c('Procedures: teach it a new word','Give a set of steps a name.','scroll',null,`
procedure = a named set of steps you can use again
call = tell a procedure to run
TO SQUARE = starts a new procedure called SQUARE
END = marks the last line of a procedure
reuse = use again`,`
You need ten squares. What helps?|A procedure called SQUARE|Ten copies of the code|A bigger screen|Write it once, use it ten times.
There is a mistake in SQUARE. How many places do you fix?|1|10|0|All ten squares use the same steps.
What is a good name for a procedure that draws a flower?|FLOWER|THING|X9|A clear name helps others read it.
REPEAT 6 [SQUARE RT 60]. What does it look like?|Squares in a ring|One line|A triangle|60 × 6 = 360, a full turn.
What must you do after you write a procedure?|Call it|Delete it|Print it|It does nothing until you call it.`),
c('Bugs in patterns','Read the code line by line.','bug',null,`
syntax error = the computer cannot read what you typed
logic error = it runs, but does the wrong thing
trace = follow the code step by step
test = run it to see if it is right
comment = a note for people that the computer skips`,`
REPEAT 4 [FD 50 RT 80] should draw a square. What is wrong?|It should be RT 90|It should be FD 90|It should be REPEAT 80|4 × 90 = 360
FD50 gives an error. Why?|There is no space|It is too far|It is too short|Type FD 50.
REPEAT 3 should draw a square, but one side is missing. Fix it.|REPEAT 4|REPEAT 2|REPEAT 5|A square has 4 sides.
The cat should say hello 3 times, but says it once. What is missing?|A loop|A costume|A sound|Put it inside repeat 3.
How do you find a bug in a long program?|Test small parts|Guess|Start again|Then you know where it is.`),
c('Sound: record and edit','Sound becomes numbers in a computer.','microphone',`
improves a recording|a quiet room, a clear voice, the microphone close by|People can hear each word.
spoils a recording|a fan in the room, whispering far away, paper that rustles|It hides your voice.`,`
input = sound going in through a microphone
output = sound coming out of a speaker
waveform = a picture of a sound
trim = cut off the start or end
layer = put one sound on top of another
fade out = get slowly quieter`,`
What does a tall wave mean?|A loud sound|A high sound|A long sound|Flat means silence.
You want music under your voice. What do you do?|Add a second track|Sing|Delete the voice|Then make the music quieter.
There is silence at the start. What do you do?|Trim it|Fade it|Copy it|Cut that bit off.
How do you say sorry to a listener for a cough in the middle?|Cut it out|Leave it|Cough again|Select it and press delete.`),
c('Make a podcast','Plan, record, edit, share.','headphone',`
belongs in a podcast plan|the topic, who speaks when, questions for a guest, the music|It helps it to flow.
does not belong in a podcast|a long silence, someone’s phone number, a song you did not ask to use|It is dull, unsafe or not allowed.`,`
podcast = a radio-style show you can play any time
script = the words you will say
jingle = a short tune at the start
interview = one person asks and one answers
copyright = the right of a maker to say who may copy`,`
What makes a good opening?|Say who you are and what it is about|Silence|A long list|Hook the listener.
Which question gets the longest answer?|How did you become a vet?|Are you a vet?|Do you like cats?|How and why open people up.
Whose music may you use?|Your own or music that is free to use|Any song|The top ten|Give credit too.
What do you do before you share it?|Listen to it all|Delete it|Send it to strangers|You may hear a mistake.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
c('Loops in Scratch','Repeat, forever and repeat until.','joystick',`
goes well in a forever loop|spin a windmill, check if the cat is touched, move clouds|It must keep happening.
goes well in a repeat 10 loop|jump ten times, draw ten steps, flash ten times|You know how many.`,`
forever = never stops until the program stops
repeat until = goes on until something is true
sprite = a character in Scratch
stage = where the sprites are
costume = one look of a sprite`,`
Which block makes a sprite walk with moving legs?|Next costume in a loop|Hide|Stop all|Two pictures take turns.
Your sprite walks too fast. What do you add?|Wait 0.1 seconds|More steps|A new stage|It slows each step.
Repeat until touching edge: move 5. What does it do?|Walks to the edge and stops|Never moves|Spins|The loop ends when it is true.
Two things must happen at the same time. What do you use?|Two scripts|One long script|A new project|Both can start with the green flag.`),
c('Loops in games','Change a game someone else made.','video-game',null,`
modify = change part of something
remix = make a new version of someone’s project
random = you cannot tell what will come next
score = the points in a game
duplicate = make a copy`,`
You want a fly to show up in new places. Which block helps?|Go to random position|Go to x: 0 y: 0|Stop|Each time it is different.
Pick random 1 to 6 is like...|rolling a dice|a clock|a ruler|Any of the six may come up.
A game is too easy. What could you change?|Make the target smaller or faster|Make it blue|Add a title|Then test it on a friend.
You click a mouse sprite and score 1. What event is that?|When this sprite clicked|When flag clicked|When I start|The event starts the script.
What do you do when you remix?|Say thanks to the first maker|Pretend it is all yours|Hide it|Scratch does this for you.`),
c('Selection: if and else','The program chooses.','cross-mark',`
is a condition|score > 10, touching red?, is the space key pressed|It is true or false.
is an action|play a sound, move 10 steps, say Hello|It does something.`,`
selection = choosing what to do next
condition = something that is true or false
if = do this only when it is true
else = do this when it is not true
Boolean = true or false`,`
IF rain THEN take umbrella ELSE wear cap. It is dry. What do you do?|Wear a cap|Take an umbrella|Stay in|The condition is false.
IF score > 5 THEN say Win. The score is 5. What happens?|Nothing|It says Win|It breaks|5 is not more than 5.
IF touching wall THEN go back to start. Where is this used?|A maze game|A calculator|An email|It stops cheating.
Where do you put an if block that must keep checking?|Inside a forever loop|At the end|On the stage only|Without it, the check happens once.`),
c('Variables','A box with a name that holds a value.','package',null,`
variable = a named box for a value that can change
set = put a new value in the box
change by = add to the value
value = the number or word in the box
timer = a variable that counts seconds`,`
Set score to 0. Change by 5. Change by 5. What is it?|10|5|0|0 + 5 + 5 = 10
Set lives to 3. Change by −1. What is it?|2|4|1|3 − 1 = 2
When should you set the score to 0?|When the game starts|When it ends|Never|Or the old score stays.
What is a good name for a variable that counts coins?|coins|x|my thing|Names should tell you what is inside.
Set score to 7. Set score to 2. What is it?|2|9|7|Set replaces what was there.`),
c('Data logging','Sensors collect data for you.','thermometer',`
can a sensor measure|light, temperature, sound, movement|It turns it into numbers.
can a sensor not measure|a joke, how kind you are, your favourite book|You need to ask a person.`,`
sensor = a device that measures something
data logger = records readings by itself
interval = the time between two readings
reading = one measurement
data = facts and numbers`,`
Why use a data logger at night?|It works while you sleep|It glows|It is warm|It never gets tired.
A logger takes a reading every 10 minutes. How many in one hour?|6|10|60|60 ÷ 10 = 6
The light reading drops to 0 at 8 pm. What happened?|It got dark|It got hot|It rained|Light sensors measure brightness.
You log a classroom’s sound. When is it highest?|At play time indoors|At night|In the holidays|Look for the peak.
What is the best chart for a day of temperatures?|A line graph|A pictogram|A map|It changes over time.`),
c('Questions and data','Good data answers a clear question.','bar-chart',`
is a good question for a data logger|which room gets coldest at night, when is the hall loudest, how fast does tea cool|You can measure it over time.
is a poor question for a data logger|who is the best singer, what is a nice colour, why are we here|A sensor cannot tell.`,`
table = rows and columns of data
record = all the data on one row
field = one kind of data, like age
sort = put in order
filter = show only some of the data`,`
You want to see only the dogs in a list of pets. What do you use?|A filter|A sort|A print|It hides the others.
You want tallest to shortest. What do you use?|Sort|Filter|Delete|Pick the height column.
One reading is 500 °C in a classroom. What do you think?|The sensor made a mistake|It is a hot day|It is normal|Check odd results.
Which chart shows parts of a whole?|A pie chart|A line graph|A tally|The full circle is everyone.`),
c('Spreadsheets','Cells, columns, rows and formulas.','input-numbers',null,`
cell = one box in a spreadsheet
column = goes down and has a letter
row = goes across and has a number
formula = a sum that starts with =
SUM = adds up a list of cells`,`
Which cell is in column C, row 4?|C4|4C|C and 4|The letter comes first.
A1 is 6 and A2 is 4. What does =A1+A2 show?|10|24|64|6 + 4 = 10
A1 is 6 and A2 is 4. What does =A1*A2 show?|24|10|2|The star means multiply.
You change A1. What does the formula do?|Works itself out again|Breaks|Stays the same|That is why formulas are useful.
What does =SUM(A1:A5) do?|Adds five cells|Adds two cells|Finds the biggest|The colon means from A1 to A5.`),
c('Photo editing','Crop, turn, change colour.','camera',`
is a change to a whole photo|make it brighter, turn it black and white, rotate it|All of it changes.
is a change to a part of a photo|remove a bin, copy a bird, blur a face|Only one bit changes.`,`
crop = cut off the edges
rotate = turn it round
clone = copy one part over another
filter = a quick way to change the look
retouch = fix small marks
composition = how things are placed`,`
You want the dog to fill the photo. What do you do?|Crop it|Rotate it|Blur it|Cut away the edges.
The photo is on its side. What do you do?|Rotate it|Crop it|Copy it|Turn it 90 degrees.
How can you hide a bin in the grass?|Clone some grass over it|Shout|Make it red|Paint over it with a copy.
Where is a good place for the main thing?|A bit to one side|Right at the edge|Behind a tree|This is the rule of thirds.`),
c('Real or fake photos?','A photo can be changed to trick you.','framed-picture',`
is an honest reason to edit a photo|fix red eyes, make it brighter, cut off an edge|It does not trick anyone.
is a dishonest reason to edit a photo|show a fake crowd, make a product look better, put someone where they were not|People may believe it.`,`
edit = change something
fake = not real
deepfake = a fake video made by a computer
combine = put two pictures together
credit = say who made it`,`
A shark swims in a flooded street. How can you check?|Search for the same picture elsewhere|Share it|Believe it|Many fakes have been found out before.
Which clue shows a fake photo?|Shadows that point different ways|It is in colour|It is square|There is only one Sun.
Why do some adverts change faces?|To make people look perfect|To save ink|To be funny|Real skin has marks.
AI can make a photo of a person who does not exist. True or false?|True|False|Only in black and white|Look at hands, ears and words for clues.`),
c('Design a web page','Think of the reader.','laptop',`
helps a reader|clear headings, short lines, good colours, pictures with alt text|It is easy to use.
puts a reader off|tiny writing, yellow text on white, ten kinds of font|It is hard to read.`,`
home page = the first page of a site
hyperlink = words or a picture you click to go somewhere
HTML = the code used to make web pages
layout = how things are placed on a page
alt text = words that describe a picture for people who cannot see it`,`
Which HTML tag makes a big heading?|<h1>|<p>|<big dog>|h is for heading.
Which HTML tag makes a paragraph?|<p>|<h1>|<img>|p is for paragraph.
What does a broken link do?|Goes nowhere|Plays music|Makes tea|Test all your links.
Why plan on paper first?|You can see the layout fast|Paper is digital|To save power|It is called a wireframe.`),
c('Code a quiz','Ask, check, score.','speech-balloon',null,`
ask and wait = shows a question and waits
answer = holds what the player typed
join = puts two bits of text together
equals = checks if two things are the same
feedback = tells the player how they did`,`
What do you compare the answer to?|The right answer|The score|The time|IF answer = Paris.
Where does the score go up?|Inside the if|In the else|Before the question|Only for a right answer.
You want to say Hi and the player’s name. Which block?|Join|Hide|Wait|join Hi and answer.
The player types paris with a small p. What is a kind quiz to do?|Accept it|Say wrong|Crash|Scratch does not mind capitals.
How do you ask five questions the same way?|Use a list and a loop|Copy it 500 times|Ask one|The code stays short.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
c('Stop motion and video','Plan shots, film, edit.','clapper-board',`
is a kind of shot|a close-up, a wide shot, a view from above|It is how the camera sees.
is a video edit|add a title, cut a clip, add music|You do it after filming.`,`
storyboard = pictures that plan a film
close-up = shows a face or a small thing
wide shot = shows the whole place
clip = a short piece of video
transition = how one clip changes to the next`,`
You want to show where we are. Which shot?|A wide shot|A close-up|A black screen|You see the whole place.
You want to show a tear. Which shot?|A close-up|A wide shot|A view from a plane|It fills the screen.
The video shakes. What helps?|A tripod|A bigger screen|A louder voice|Or rest your arms on a table.
How many photos for 5 seconds at 10 a second?|50|15|2|5 × 10 = 50`),
c('3D and design tools','Build with shapes on a screen.','ice',null,`
2D = flat, with length and width
3D = has length, width and height
rotate = turn round
group = join shapes so they move as one
zoom = look closer or further away
CAD = drawing and designing with a computer`,`
Which is a 3D shape?|A cube|A square|A circle|It has depth.
How do you make a table in a 3D tool?|One flat box and four thin ones|One ball|Five cones|Then group them.
Who uses CAD at work?|An architect|A bus driver|A singer|They draw buildings.
What can turn a 3D design into a real thing?|A 3D printer|A camera|A mouse|It builds it up in thin layers.
Why look from the top and the side?|To see if parts really touch|For fun|To save time|It may look right from only one side.`),
c('Physical computing','Code that does things in the real world.','robot',`
is an input|a button, a light sensor, a microphone|It tells the computer something.
is an output|a buzzer, an LED, a motor|The computer makes it do something.`,`
micro:bit = a tiny computer you can program
LED = a small light
motor = makes things spin
input = goes into the computer
output = comes out of the computer`,`
A lamp turns on when it is dark. What is the input?|The light sensor|The lamp|The wall|It tells the computer how bright it is.
A lamp turns on when it is dark. What is the output?|The lamp|The sensor|The Sun|It is what changes.
You shake a micro:bit to roll a dice. What senses the shake?|An accelerometer|A speaker|A battery|It feels movement.
What is a step counter?|A program that adds 1 for each shake|A ladder|A ruler|It uses a variable.`),
c('Control: traffic lights','Real systems follow a sequence.','vertical-traffic-light',null,`
sequence = steps in the right order
control system = a computer that runs a machine
delay = a short wait
trigger = something that starts an action
fail-safe = stays safe if it breaks`,`
What comes after red in the UK?|Red and amber|Green|Amber|Then green.
What comes after green?|Amber|Red|Red and amber|It warns you to stop.
What can trigger a crossing?|A person who presses the button|A cloud|A song|It is an input.
Both roads are green at once. What kind of bug is it?|A logic error|A syntax error|No bug|The code runs but it is not safe.
How does a lift know where to go?|You press a button for the floor|It guesses|It listens|The button is an input.`),
c('Artificial intelligence','AI learns from lots of examples.','robot',`
often uses AI|a voice helper, face unlock, a film suggestion, a translation app|It learned from lots of data.
does not use AI|a light switch, a pencil, a wind-up toy|It just does one thing.`,`
artificial intelligence = when a computer does something that seems clever
training data = the examples an AI learns from
bias = being unfair to some people
chatbot = a program that chats
prompt = what you ask an AI`,`
An AI saw only black cats. It sees a white cat. What may happen?|It may get it wrong|It will purr|It will be sure|The examples must be varied.
Is everything a chatbot says true?|No, check it|Yes|Only long answers|It can sound sure and still be wrong.
Should you tell a chatbot your address?|No|Yes|Only at night|Keep private things private.
Does an AI have feelings?|No|Yes|When it rains|It works out likely words.
Who should decide if AI was fair?|People|The AI|Nobody|People made it, and people are responsible.`),
c('Codes and secret messages','Keep a message safe.','detective',null,`
cipher = a way to change letters to hide a message
key = tells you how to unlock a code
encrypt = turn a message into a code
decrypt = turn a code back into a message
Caesar cipher = moves each letter along the alphabet`,`
Move each letter on by 1. What is CAT?|DBU|BZS|TAC|C to D, A to B, T to U.
Each letter moved on by 1. What is EPH?|DOG|FISH|EGG|Go back one: D, O, G.
What does the padlock by a web address mean?|Messages are encrypted|The site is shut|It is a game|It does not prove the site is honest.
What did Morse code use?|Dots and dashes|Pictures|Colours|SOS is ... --- ...
Where did people break secret codes in the war?|Bletchley Park|Hyde Park|Jurassic Park|Alan Turing worked there.`),
c('Binary: ones and zeros','Computers count with just 0 and 1.','bullseye',null,`
binary = counting with only 0 and 1
bit = one 0 or 1
byte = 8 bits
pixel = one tiny dot of a picture
megabyte = about a million bytes`,`
What is binary 1 0?|2|10|1|One 2 and no 1s.
What is binary 1 1?|3|11|2|One 2 and one 1 make 3.
What is binary 1 0 0?|4|100|3|One 4, no 2s and no 1s.
What is 5 in binary?|1 0 1|1 1 1|5 0|4 + 1 = 5
Why do computers use 0 and 1?|A switch is off or on|They cannot count|To save ink|Off is 0 and on is 1.
More pixels make a picture...|sharper|louder|heavier|You see more detail.`),
c('Presentations','Say it, show it, keep it short.','desktop-computer',`
makes a good slide|a few key words, one clear picture, big writing|People listen to you.
makes a poor slide|a wall of text, five moving pictures, a loud sound on each click|People stop listening.`,`
slide = one page of a presentation
bullet point = a short line with a dot
template = a ready-made design
animation = makes things move on a slide
audience = the people who watch`,`
Where should you look when you speak?|At the audience|At the screen|At your feet|They will feel included.
How do you get better?|Practise out loud|Read it once in your head|Skip it|Time yourself too.
Someone cannot see colours well. What helps?|Use labels as well as colours|Use only red and green|Use tiny dots|About 1 in 12 boys is colour-blind.
How do you finish?|Say the main point and ask for questions|Walk off|Shout|People remember the end.`),
c('Working together online','Share a document and write as a team.','busts-in-silhouette',`
helps a team|agree who does what, leave polite comments, save often|All can do their best.
upsets a team|delete a friend’s work, change it and say nothing, do it all yourself|Others feel left out.`,`
collaborate = work together
cloud = files kept on computers you reach by the internet
comment = a note on someone’s work
version history = lets you go back to an old copy
share = let others see or change a file`,`
You deleted a page by mistake. What can save you?|Version history|A new laptop|A magnet|Go back to an older copy.
Where is a file in the cloud?|On a server in a big building|In the sky|In your bag|You need the internet to reach it.
A friend made a mistake. What is a good comment?|Could we check this date?|This is rubbish|Haha|Be kind and clear.
Can two people type at the same time?|Yes, in a shared document|No|Only twins|You see both cursors.`),
c('My game project: plan','Who is it for? What is the goal?','joystick',`
belongs in a game plan|the goal, the rules, the sprites, how you win|It helps you build it.
does not belong in a game plan|what is for lunch, your address, a list of films|It is not about the game.`,`
goal = what the player must do
rule = what the player can and cannot do
prototype = a first simple version
level = one stage of a game
user = the person who plays it`,`
What do you build first?|One simple part that works|All ten levels|The end screen|Then add a bit more.
Your user is 5 years old. What do you change?|Use pictures and easy keys|Use long words|Make it harder|Think about who plays.
How do you win? What are you writing?|A rule or goal|A bug|A sprite|Every game needs one.
What do you do when an idea is too big?|Make it smaller|Give up|Copy a game|Pick the best part.`),
c('My game project: build and test','Test early, test often.','hammer-and-wrench',`
is useful feedback|the cat is too fast, I did not know what to press, I liked the sound|You know what to do next.
is not useful feedback|it is bad, meh, whatever|It does not tell you what to change.`,`
debug = find and fix mistakes
feedback = what others tell you about your work
version = one saved stage of your project
improve = make better
evaluate = say what went well and what did not`,`
A tester gets stuck. Whose fault is it?|Nobody’s, but the game should be clearer|The tester’s|The mouse’s|Add a hint.
How do you save safely?|Save a new version each time|Save over it|Never save|You can go back if it breaks.
Your score never goes up. Where do you look?|The block that changes the score|The stage|The title|Is it inside the right if?
When is a program finished?|When it does what you planned and people can use it|When you are bored|At lunch|You can still add to it later.`),
c('Simulations and models','Try it on a computer before you do it for real.','rocket',`
is a good use of a simulation|train a pilot, test a bridge in a storm, see how a disease spreads|It is safer or cheaper than the real thing.
is not a simulation|a real football match, a cup of tea, a paper book|It is not a computer copy of something real.`,`
simulation = a computer copy of something real
model = a simple version of a real thing
rule = what the model does each time
what if question = change one thing and see
predict = say what will happen`,`
Why train a pilot in a simulator?|Mistakes do not hurt anyone|It is louder|It is slower|They can practise bad weather too.
In a fish tank model you add 100 fish. What do you see?|The food runs out faster|The tank turns to gold|Nothing|You asked a what if question.
Is a simulation always right?|No, it is as good as its rules|Yes|Only on Mondays|It leaves some things out.
Which question can a traffic model answer?|What if we add a lane?|Who is the best driver?|What is my name?|Change it and watch the queue.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].computing.days=1;

COURSE[4].art=[
/* ---- autumn term ---- */
a('Sketchbook habits','A sketchbook is a place to think.','notebook',`
belongs in a sketchbook|quick drawings, colour tests, notes, photos you like|It shows how your idea grew.
is a mark you can make|hatching, stippling, cross-hatching, scribbling|Each one gives a different tone.`,`
hatching = lines side by side
cross-hatching = lines that cross
stippling = many small dots
annotate = add notes to a drawing
observe = look with great care`,`
How do you make hatching look darker?|Put the lines closer|Put them further apart|Use fewer|Less white shows.
Should you rub out every mistake?|No, it shows how you learned|Yes|Tear it out|Leonardo’s notebooks are full of changes.
What is the best way to start a drawing?|Light lines|Hard dark lines|A pen|You can change them.
Who filled notebooks with flying machines?|Leonardo da Vinci|Picasso|Banksy|He wrote them in mirror writing.`),
a('Light, shadow and form','Shading makes a circle into a ball.','full-moon',null,`
form = a shape that looks 3D
highlight = the brightest spot
cast shadow = the shadow on the table
light source = where the light comes from
mid-tone = between light and dark
chiaroscuro = strong light against dark`,`
Light comes from the left. Where is the shadow?|On the right|On the left|There is none|It falls on the far side.
Which pencil is best for dark shading?|6B|4H|HB|B means soft and black.
Which pencil makes a pale hard line?|4H|6B|4B|H means hard.
What turns a triangle into a cone?|Shading on one side|A star|A frame|One side gets darker.
Which artist painted dark rooms with one strong light?|Caravaggio|Monet|Matisse|He came from Italy.`),
a('Still life: Cézanne','Apples, jugs and a tilted table.','red-apple',`
could be in a still life|a bowl of pears, a jug, a skull, flowers|It does not move.
could not be in a still life|a running dog, a storm at sea, a dancer|It is moving.`,`
still life = a picture of things that do not move
composition = how things are placed
Cézanne = a French painter who loved apples
overlap = one thing in front of another
viewpoint = where you look from`,`
What did Cézanne see in nature?|Cylinders, spheres and cones|Only lines|Only dots|He looked for simple shapes.
How do you show that a pear is in front?|It overlaps the apple|It is purple|It floats|Draw the whole pear.
How many things make a pleasing group?|An odd number, such as 3 or 5|Always 2|100|It looks more natural.
Which artist painted soup cans?|Andy Warhol|Cézanne|Van Gogh|It is a modern still life.`),
a('Anglo-Saxon and Celtic art','Knots with no end.','link',`
is found in the Lindisfarne Gospels|knot patterns, bird shapes, gold, a huge first letter|Monks painted it about AD 700.
is found on a Saxon brooch|red garnets, twisted gold wire, animal heads|Rich people wore it.`,`
interlace = lines that weave over and under
border = a pattern round the edge
illumination = bright pictures on a page
symmetry = both sides match
initial = the first letter`,`
How do you draw a knot?|Lines go over, then under|Lines stop|One big dot|Follow one line with your finger.
What did monks use for blue?|Crushed stone or plants|Ink pens|Blueberry jam|Lapis lazuli came from far away.
Why use a grid of dots?|It keeps the knot even|To count|To waste time|Join the dots to make the pattern.
What was gold used for?|To shine like light from God|To weigh it down|To write notes|Candle light made it glow.`),
a('Calligraphy','Beautiful writing from many lands.','pen',`
is used for calligraphy|a brush and ink, a reed pen, a wide nib|It makes thick and thin lines.
is not used for calligraphy|a wax crayon stub, a ruler alone, glue|It cannot make thick and thin lines.`,`
calligraphy = beautiful writing
nib = the metal tip of a pen
stroke = one move of the pen
serif = a small line at the end of a letter
kanji = Japanese signs that stand for words`,`
Where is Arabic calligraphy often seen?|On mosque walls|On trainers|On road signs only|Words from the Qur’an are used as art.
Which way is Arabic written?|Right to left|Left to right|Up|Hebrew is too.
How do you hold a wide nib?|At the same angle all the time|Any way|Upside down|Then thick and thin come by themselves.
What do Chinese artists need most?|Practice and calm|Speed|A big room|Each stroke has an order.`),
a('Colour that talks','Hot, cold, loud, quiet.','artist-palette',null,`
complementary colours = opposite on the colour wheel
harmonious colours = next to each other on the colour wheel
hue = the name of a colour
saturation = how strong a colour is
contrast = a big difference side by side`,`
What is opposite red on the colour wheel?|Green|Orange|Purple|They make each other look brighter.
What is opposite blue?|Orange|Green|Purple|Van Gogh used them together.
What is opposite yellow?|Purple|Red|Green|Think of a crocus.
How do you make a colour less bright?|Add a bit of its opposite|Add water only|Wash the brush|It turns towards grey or brown.
Which colours are harmonious?|Yellow, orange and red|Red and green|Blue and orange|They are neighbours.`),
a('Mark Rothko and big colour','Stand close and feel it.','framed-picture',`
fits a calm painting|soft edges, pale blue, wide spaces|Your eye can rest.
fits an angry painting|jagged lines, dark red, thick paint|It feels sharp and loud.`,`
abstract = does not show a real thing
Rothko = painted huge soft blocks of colour
Kandinsky = painted music as shapes
Pollock = dripped and flicked paint
layer = one coat of paint over another`,`
How did Pollock work?|He put the canvas on the floor and dripped paint|With a ruler|With a camera|It is called action painting.
What does Rothko want you to do?|Stand close and feel|Count the squares|Touch it|Some people cry in front of them.
How do you make a soft edge?|Blend while the paint is wet|Use tape|Cut it|Wet paint mixes.
Is there one right meaning?|No|Yes|Only the title|Say what you see and feel.`),
a('Figures that move','Draw the action, not the details.','person-running',`
helps to show movement|leaning bodies, bent knees, flying hair, blurred lines|It looks as if it will go on.
makes a figure look still|straight legs, arms down, feet together|It looks like a soldier.`,`
proportion = how big one part is next to another
gesture drawing = a very quick drawing of a pose
stick figure = a simple start with lines and circles
joint = where a body bends
Degas = painted dancers and horses`,`
How many heads tall is an adult?|About 7|About 3|About 12|A child is about 5 or 6.
How long should a gesture drawing take?|Under a minute|A day|An hour|Just catch the pose.
Where do you start?|The line of the back|The shoes|The eyelashes|It shows the action.
Who made ballet dancers famous in paint?|Degas|Rothko|Lowry|He also made a statue of one.`),
a('L. S. Lowry','Matchstick people and smoky mills.','factory',`
is in a Lowry picture|factory chimneys, thin people, dogs, white skies|He painted the north of England.
is in a Monet picture|water lilies, a green bridge, soft light|He painted his garden in France.`,`
Lowry = painted factory towns near Manchester
industrial = to do with factories
silhouette = a dark shape with no detail
horizon = where land meets sky
flake white = the paint he used for the sky`,`
How many colours did Lowry mostly use?|5|50|1|Black, red, blue, yellow ochre and white.
How did he show a crowd?|Many small figures at different sizes|One big face|Only dots|The far ones are tiny.
What was his day job?|A rent collector|A king|A pilot|He walked the streets and looked.
What does his work tell us about?|Life for working people|Space|Roman times|He showed what others ignored.`),
a('Printing in layers','Cut, ink, print, cut again.','bookmark-tabs',null,`
lino = a soft sheet you can cut
roller = spreads ink in a thin coat
block = the piece you print from
reduction print = cut more away after each colour
edition = a set of prints from one block
reverse = the other way round`,`
You print yellow, then red. Which colour goes first?|The lightest|The darkest|Any|Dark covers light.
You cut a line in the block. What colour is it on the print?|The colour of the paper|The colour of the ink|Black|Ink does not reach the cut.
How do you keep your fingers safe?|Cut away from your hand|Cut to your thumb|Close your eyes|Keep the other hand behind the tool.
Your print is patchy. What do you do?|Use more even ink and press well|Use less paper|Draw on it|Rub the back with a spoon.
What does 3/20 on a print mean?|The third of 20|It costs £3.20|A date|The artist writes it in pencil.`),
a('Texture and collage: Kurt Schwitters','He made art from rubbish.','scissors',`
has a rough texture|sandpaper, bark, sacking, dry pasta|You can feel bumps.
has a smooth texture|foil, silk, a glossy page|Your finger slides.`,`
texture = how something feels or looks as if it feels
mixed media = many materials in one work
Schwitters = used tickets and scraps
found object = something not made to be art
background = the part behind`,`
What did Schwitters pick up in the street?|Tickets and wrappers|Gold|Cats|He called his art Merz.
What do you do before you glue?|Move the bits about to find the best place|Close the glue|Paint it black|Take a photo to remember.
How do you make paint feel rough?|Add sand|Add water|Add ice|It gives a gritty feel.
Which is mixed media?|Paint, thread and paper|Pencil only|One colour of paint|Mixed means many.`),
a('Viking and Norse design','Dragons that bite their own tails.','dragon',`
is a Viking art idea|a dragon’s head on a ship, a beast with long legs that grips, a rune stone|They loved twisting animals.
is an Ancient Greek art idea|black figures on red pots, tall white columns, marble gods|It comes later in our year.`,`
carve = cut into wood or stone
motif = a shape used again and again
relief = carving that stands out from a flat back
rune stone = a tall stone with letters and pictures
pendant = something that hangs from a necklace`,`
What did many Vikings wear on a chain?|Thor’s hammer|A watch|A shell phone|It was for luck.
What did they carve on ship fronts?|A beast|A flower|A clock|It scared enemies.
What will you use for a relief at school?|Cardboard shapes stuck on card|Water|A photo|Cover it with foil and rub it.
What colours were rune stones?|Painted bright red, black and white|Always grey|Pink|The paint has worn off.`),
a('Winter landscapes','Snow is not just white.','snow-capped-mountain',null,`
foreground = the part nearest to you
middle ground = the part between
background = the part furthest away
Bruegel = painted hunters in the snow
wash = thin watery paint over a big area
bare = with no leaves`,`
What colour are shadows on snow?|Blue|Black|Yellow|The sky lights them.
How do you make far hills look far?|Paler and bluer|Darker and bigger|Red|Air makes them look faint.
Which part do you paint first in watercolour?|The sky|The people|The twigs|Go from big to small and light to dark.
How do you leave snow white in watercolour?|Leave the paper bare|Use black|Paint it grey|The paper is the white.
What do tiny skaters add to a picture?|A story and a sense of size|Noise|Heat|You can see how big the place is.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
a('One-point perspective','All lines meet at one dot.','motorway',null,`
vanishing point = where lines seem to meet
horizon line = at the height of your eyes
perspective = making flat paper look deep
parallel = never meet in real life
Brunelleschi = worked out the rules in Italy`,`
You draw railway tracks. What happens far away?|They seem to meet|They get wider|They turn blue|They go to the vanishing point.
Where is the vanishing point?|On the horizon line|At the bottom|In the corner only|It is at eye level.
How do lamp posts change down a street?|They get shorter and closer together|They get taller|They stay the same|Use lines to the vanishing point.
What tool helps most?|A ruler|A sponge|A stamp|Draw light guide lines.
When were these rules worked out?|In the Renaissance, about 1415|In the Stone Age|In 1999|Artists wanted to copy real life.`),
a('Hockney’s bright world','Pools, trees and iPads.','deciduous-tree',`
is something Hockney used|acrylic paint, photos joined up, an iPad|He loved to try new things.
is something Hockney painted|a splash in a pool, Yorkshire trees, his dogs|He painted what was near him.`,`
Hockney = an artist from Bradford
acrylic = bright paint that dries fast
joiner = a picture made of many photos
digital art = made on a screen
series = a set of pictures on one idea`,`
What is his famous pool painting called?|A Bigger Splash|Sunflowers|The Scream|You see the splash but not the diver.
Why paint the same trees in each season?|To see how light and colour change|He was lost|It was cheap|Monet did this too.
How do you make a joiner?|Take many photos from slightly different places|Cut one photo in half|Paint a photo|Time seems to pass in it.
What colour are his trunks?|Often purple or orange|Always brown|Always grey|He paints what he feels.`),
a('Sculpture with card and wire','Think about it from all sides.','paperclip',`
is a way to join card|slots, tabs, folds, hinges|You may not need glue.
is a way to shape wire|bend it, twist it, coil it, hook it|Use your hands or pliers.`,`
armature = a frame inside a sculpture
three-dimensional = has height, width and depth
base = the bottom that keeps it steady
negative space = the holes and gaps
papier mâché = paper and paste in layers`,`
Your sculpture falls over. What do you do?|Make the base wider|Make the head bigger|Paint it|Keep the weight low.
How many layers of papier mâché make it strong?|About 3 or 4|1|100|Let each one dry.
What is inside a big clay figure?|An armature|Water|Sweets|It holds it up.
Who made thin bronze people?|Giacometti|Monet|Lowry|He squeezed and pinched them.`),
a('Clay: coil pots','Roll, coil, blend.','amphora',null,`
coil = a long clay sausage
score = scratch lines so that clay sticks
slip = runny clay used as glue
kiln = a very hot oven
glaze = a shiny coat like glass
bisque = clay that has been fired once`,`
What do you do before you join two bits?|Score and slip|Wet the table|Dry them|Then press them together.
Why press out air bubbles?|They can burst in the kiln|They smell|They are cold|The pot could crack.
How hot is a kiln?|About 1,000 °C|About 100 °C|About 10 °C|Your oven at home gets to about 250 °C.
How do you make the pot wider?|Use longer coils|Use shorter coils|Use less clay|Put each one a bit further out.
What makes a pot hold water?|Glaze|Paint|Paper|It melts to form glass.`),
a('Textiles: batik and tie-dye','Wax and string keep dye out.','thread',`
keeps dye away|hot wax, tight string, elastic bands|The cloth stays white there.
gives colour|indigo, onion skins, beetroot, turmeric|It is a natural dye.`,`
batik = drawing with wax, then dyeing
tie-dye = tie cloth, then dye it
indigo = a blue dye from a plant
resist = something that keeps dye off
Indonesia = the country most famous for batik`,`
How do you get the wax off at the end?|Iron it through paper|Lick it|Freeze it|The wax melts into the paper.
What pattern does string round a pinch of cloth make?|A ring|A square|A cat|Pull up a point and tie it.
Which dye makes yellow?|Turmeric|Indigo|Beetroot|It is also a spice.
Which cloth takes dye best?|Cotton|Plastic|Foil|It soaks it up.`),
a('Portraits in proportion','Eyes half way down.','grinning-face',null,`
proportion = how sizes compare
portrait = a picture of a person
profile = a side view
expression = what a face shows
Frida Kahlo = painted herself with animals and flowers
Rembrandt = painted himself all through his life`,`
Where are the eyes?|Half way down the head|Near the top|At the bottom|Most people draw them too high.
How wide is the space between the eyes?|About one eye|Three eyes|None|Measure it with your pencil.
Where do the ears line up?|From the eyes to the nose|At the top|On the chin|Look in a mirror.
How do you show surprise?|Raised eyebrows and an open mouth|Low eyebrows|Closed eyes|Try it in a mirror.
What can you put in a portrait to tell a story?|Things the person loves|The price|A map key|Frida used monkeys and parrots.`),
a('Pattern: tessellation and Escher','Shapes that fit with no gaps.','puzzle-piece',`
tessellates|a square, a hexagon, a triangle, a rectangle|It fits together with no gaps.
does not tessellate|a circle, a regular pentagon, a star|It leaves gaps.`,`
tessellation = shapes that fit with no gaps
Escher = made birds that turn into fish
tile = one shape you repeat
rotate = turn round a point
Alhambra = a palace in Spain covered in tiles`,`
How do you make a tile like Escher’s?|Cut a bit from one side and tape it to the other|Cut a circle|Fold it twice|What you take away you add back.
Where can you see hexagons that fit?|In a beehive|On a tyre|In a puddle|Bees use the least wax this way.
What gave Escher his idea?|Tiles in the Alhambra|A football|A film|He filled notebooks with them.
How many squares meet at a point on a tiled floor?|4|3|6|4 × 90° = 360°`),
a('Sound and shape','Can you draw a noise?','musical-notes',`
might you draw for a loud bang|a spiky star, thick black lines, bright red|It is sharp and strong.
might you draw for a soft hum|a long wavy line, pale colours, smooth curves|It is gentle.`,`
rhythm = a pattern that repeats, in sound or pictures
synaesthesia = when someone sees colours as they hear
Kandinsky = said yellow sounds like a trumpet
tempo = the speed of music
line = a mark that goes from one place to another`,`
How could you show fast music?|Many short lines close together|One long line|A blank page|The eye jumps quickly.
How could you show silence?|Empty space|Black scribble|Red dots|Gaps matter as well.
What did Kandinsky call some of his works?|Compositions|Sandwiches|Sums|Like pieces of music.
How do you start?|Listen first with your eyes shut|Paint at once|Write a list|Then let your hand move.`),
a('Art with a message','Art can change minds.','megaphone',`
is a strong poster idea|a few bold words, one big picture, two or three colours|You get it from across the road.
is a weak poster idea|a page of tiny words, pale grey on white, ten pictures|People walk past.`,`
poster = a big sheet with a message
slogan = a short phrase you remember
symbol = a picture that stands for an idea
protest = to say no to something unfair
bold = thick and strong`,`
What does a dove stand for?|Peace|War|Money|It often has an olive branch.
Which famous Picasso painting is about war?|Guernica|The Dream|The Kiss|It is huge, and only black, white and grey.
What makes a good slogan?|It is short and easy to say|It is long|It is secret|Rhyme can help.
Who puts art on walls to make people think?|Banksy|Monet|Bruegel|Nobody knows for sure who it is.`),
a('Women in art','Look who was left out.','woman-artist',null,`
Barbara Hepworth = carved stone with holes in it
Georgia O’Keeffe = painted huge flowers
Yayoi Kusama = fills rooms with dots
Faith Ringgold = made story quilts
Artemisia Gentileschi = painted strong women in the 1600s
Bridget Riley = made lines that seem to move`,`
Why are fewer old paintings by women known?|They were often not allowed to train|They could not paint|They did not want to|Many were forgotten or given men’s names.
What is a story quilt?|A blanket with pictures and words|A long book|A tent|Ringgold told stories of Black families.
How did Hepworth make you see through stone?|She cut holes|She used glass|She painted it|The hole is part of the art.
What is special about Kusama’s mirror rooms?|They seem to go on for ever|They are dark|They are cold|Mirrors repeat the lights.
What can galleries do now?|Show more art by women|Close|Hide paintings|It gives a fuller story.`),
a('Animals in art','From cave walls to blue horses.','horse',`
is an animal artist or work|Franz Marc’s blue horses, Dürer’s hare, Stubbs’s Whistlejacket|Each artist looked with great care.
is a way to show fur|short quick lines, dry brush marks, layers of tone|Follow the way it grows.`,`
Dürer = painted every hair on a hare
Stubbs = studied horses inside and out
Franz Marc = used colour for feeling
Lascaux = a cave in France with painted bulls
anatomy = how a body is made`,`
How old are the paintings at Lascaux?|About 17,000 years|About 100 years|About 1,000 years|They were found by teenagers in 1940.
What did blue mean to Marc?|Spirit and calm|Sadness only|Water|Yellow was gentle and happy.
How do you start to draw an animal?|With simple ovals|With the claws|With the eyes only|Then join them up.
Dürer drew a rhino but had never seen one. How?|From a letter and a sketch|He guessed|He saw a film|He gave it armour!`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
a('Greek pots','Black on red, red on black.','amphora',`
is a pattern on a Greek pot|a key pattern, waves, a row of leaves|It goes round the neck or foot.
is a picture on a Greek pot|a hero in a fight, a runner, a god in a chariot|It tells a story.`,`
amphora = a tall jar with two handles
black-figure = black pictures on red clay
red-figure = red pictures on a black background
Greek key = a pattern like a square maze
frieze = a long band of pictures`,`
How did they add details to black figures?|They scratched them in|With gold pens|With photos|The red clay showed through.
What was an amphora for?|Wine and oil|Shoes|Books|The shape made it easy to pour.
Why are faces shown from the side?|It was the style and is clear to see|They were shy|They had one eye|The eye is often drawn from the front.
How do you copy the look at school?|Orange paint, then black, then scratch|Blue on blue|Chalk on snow|This is called sgraffito.`),
a('Greek sculpture and columns','Marble people, once painted.','classical-building',null,`
marble = a hard smooth stone
Doric = a plain column
Ionic = a column with scrolls at the top
Corinthian = a column with carved leaves
frieze = a band of carving along a building
bust = a statue of a head and shoulders`,`
What did Greek statues look like when they were new?|They were brightly painted|They were white|They were gold only|The paint wore off over time.
Which column has scrolls like a ram’s horns?|Ionic|Doric|Corinthian|I for Ionic, like a curl.
Which column is the most decorated?|Corinthian|Doric|Ionic|It has leaves.
What did sculptors want to show?|A perfect body|Real spots|Old age only|They measured with care.
Which temple stands above Athens?|The Parthenon|The Colosseum|Stonehenge|It was for Athena.`),
a('Impressionists','Paint the light, fast, outside.','sunrise',`
is an Impressionist|Monet, Renoir, Morisot, Pissarro|They painted in France about 1870.
is not an Impressionist|Banksy, Leonardo da Vinci, Warhol|They worked at another time.`,`
Impressionism = painting a quick feeling of light
dab = a short touch of the brush
en plein air = painting outside
Berthe Morisot = painted family life with loose strokes
haystacks = Monet painted them at many times of day`,`
Why was the name a joke at first?|A critic said it was only an impression|It was a clown|It was in Latin|They kept the name.
What new thing helped them to paint outside?|Paint in tubes|Mobile phones|Lamps|You could carry it.
What do you see close up?|Dabs of colour|Perfect lines|Photos|Step back and it makes sense.
What colour did they avoid?|Black|Blue|Yellow|They made darks from other colours.`),
a('Pointillism','Tiny dots that mix in your eye.','bullseye',null,`
Seurat = made huge paintings from dots
pointillism = painting with small dots
optical mixing = your eye blends colours
Signac = painted harbours in dots
pixel = one dot on a screen`,`
Blue and yellow dots look, from far away...|green|red|black|Your eye mixes them.
How long did Seurat’s big park painting take?|About 2 years|2 days|20 years|It is 3 metres wide.
What modern thing works in the same way?|A TV screen|A torch|A drum|It uses red, green and blue dots.
How do you make an area darker?|Add dots of a darker colour|Leave gaps|Use water|Put them close together.
What is a good tool for dots?|A cotton bud|A roller|A comb|Use one for each colour.`),
a('Pop art','Bright, bold and from the shops.','beverage-box',`
is linked to pop art|soup cans, comic strips, bright flat colour, famous faces|It used everyday things.
is linked to old masters|oil lamps, kings in robes, dark rooms|They worked hundreds of years ago.`,`
pop art = art about everyday popular things
Andy Warhol = printed soup cans and film stars
Roy Lichtenstein = made huge comic pictures
Ben-Day dots = the dots in old comics
screen print = push ink through a mesh`,`
Why print the same face many times?|It is like goods on a shelf|He ran out of ideas|It was a mistake|It makes you think about fame.
What do comics use for loud sounds?|Words like POW!|Music|Smells|Big jagged shapes help.
When was pop art new?|The 1950s and 60s|1066|The 1700s|It was the time of rock and roll.
What could you use for pop art today?|A trainer or a phone|A castle|A fossil|Pick a thing people buy.`),
a('Aboriginal art','Stories of the land in dots and lines.','kangaroo',`
is a symbol you may see|circles for a water hole, wavy lines for a river, a U shape for a person|It is like a map from above.
is an old way to paint|ochre on rock, bark painting, hand stencils|It is tens of thousands of years old.`,`
Dreaming = stories of how the world was made
ochre = coloured earth used as paint
stencil = blow paint round your hand
songline = a path across the land told in song
custodian = someone who looks after a story`,`
What does a U shape often mean?|A person who sits|A cup|A magnet|It is the mark left in the sand.
Is it fine to copy a sacred story?|No, it belongs to a people|Yes|Only in pencil|Learn from it and make your own story.
Where does red paint come from?|Red earth|Shops only|Berries only|It is called ochre.
Why see it from above?|It shows the land like a map|Artists can fly|It is easier|Tracks and camps are signs.`),
a('Illustration','Pictures that tell the tale.','open-book',null,`
illustrator = draws for books
Quentin Blake = drew for Roald Dahl
Beatrix Potter = wrote and drew Peter Rabbit
Axel Scheffler = drew the Gruffalo
character = a person or animal in a story
spread = two pages side by side`,`
What does Quentin Blake’s line look like?|Scratchy and lively|Neat and ruled|Very thick|He uses a dip pen.
What do you check before you draw a character?|What the words say|The price|The weather|Green eyes in the book, green eyes in the picture.
How do you show a character is far away?|Draw it small and high up|Draw it huge|Leave it out|Think of perspective.
How do you keep a character the same on each page?|Make a model sheet|Guess|Use new clothes each time|Draw it from all sides first.
Why leave space on the page?|For the words|To save paint|For jam|The designer needs it.`),
a('Photography: light and frame','Look before you click.','camera',`
is a way to frame a photo|through a window, between trees, under an arch|It leads your eye in.
is a thing to avoid in a photo|a pole that grows from a head, a thumb on the lens, a tilted sea|Look at the edges first.`,`
rule of thirds = put the main thing off centre
leading line = a path or fence that pulls your eye in
macro = a very close photo
backlit = the light is behind
Ansel Adams = took photos of mountains`,`
When is outdoor light softest?|Early or late in the day|At noon|At midnight|Photographers call it golden hour.
The Sun is behind your friend. How will the face look?|Dark|Bright|Green|Move so the light falls on the face.
Where would you stand to make a toy look huge?|Down low and close|Up a ladder|Far away|It towers over you.
What does black and white help you see?|Shape and shadow|Colour|Price|Colour can be a distraction.`),
a('Art from nature','Leaves, stones, sticks and time.','fallen-leaf',null,`
Andy Goldsworthy = makes art from leaves and ice
Richard Long = made a line by walking
ephemeral = lasts only a short time
land art = made in and from the land
arrange = put things in order`,`
How do we still see a leaf circle that blew away?|From a photo|We cannot|In a jar|The photo is part of the art.
What rule should you follow outside?|Use what has fallen|Pick rare flowers|Move nests|Leave the place as you found it.
How do you make a colour line of leaves?|Go from green to yellow to red|Mix them up|Paint them blue|Autumn is best for it.
What did Richard Long do in a field?|He walked up and down until a line showed|He dug a pool|He drove a car|The grass was pressed flat.
What tools does Goldsworthy often use?|His hands, thorns and spit|Drills|Glue guns|He sticks icicles with spit.`),
a('Design: logos and letters','A logo must work big and small.','label',`
makes a good logo|a simple shape, two colours, easy to draw|You know it in one second.
makes a poor logo|tiny details, ten colours, long words|It is lost when it is small.`,`
logo = a sign that stands for a company or team
font = a style of letters
brand = what people think of when they see a name
sketch = a quick idea
refine = make small changes to improve`,`
How many ideas should you sketch first?|Lots|One|None|The first is rarely the best.
Which font suits a scary film?|Jagged letters|Bubble letters|Neat school letters|Letters have moods.
Which font suits a baby shop?|Round and soft|Sharp and thin|Broken|It feels gentle.
How do you test a logo?|Make it very small and in black|Shout it|Fold it|It should still be clear.`),
a('Improve and curate','Choose, frame, label, talk.','sparkles',`
is a helpful comment|the sky feels stormy, could the dog be bigger, I like how the lines lead me in|It is about the art and says why.
is not a helpful comment|nice, bad, I do not know|It gives the artist nothing to use.`,`
curator = plans an exhibition
critique = say what works and what could change
theme = the big idea that links the works
label = title, name, date and materials
private view = a party when a show opens`,`
How high do you hang pictures?|At eye level|On the ceiling|On the floor|Think of your visitors.
What should a label say?|Name, title, date and what it is made of|Your phone number|The time|It helps people understand.
How do you choose what to show?|Pick works that fit the theme|Pick the biggest|Close your eyes|Show how you got there too.
What did you learn most this year? What is this for?|To think about your own progress|A test|A joke|Artists look back to move on.`),
a('Maps, cities and imagined places','Draw a place that does not exist.','world-map',`
belongs in a fantasy map|a dragon’s cave, a compass rose, a sea monster, a secret path|It tells a story of the place.
belongs in a real city plan|bus stops, street names, a car park|People need it to find the way.`,`
bird’s-eye view = seen from above
cartographer = a person who makes maps
compass rose = a pretty sign that shows north
Stephen Wiltshire = draws whole cities from memory
detail = a small part that adds interest`,`
What did Stephen Wiltshire do after a helicopter ride?|He drew the whole city from memory|He slept|He wrote a song|He got even the windows right.
How do you make paper look old?|Stain it with cold tea|Paint it blue|Iron it|Crumple it first.
How do you draw mountains on an old-style map?|Small peaks in a row, shaded on one side|A brown square|A number|It is part side view, part plan.
What makes an imagined place feel real?|Names and small details|Nothing on it|One dot|Think who lives there.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].art.days=1;

COURSE[4].dt=[
/* ---- autumn term ---- */
d('Research first','Look at what is there before you design.','magnifying-glass-tilted-left',`
is a way to research|take a product apart, ask users, look in shops, read reviews|You learn what works.
is a design rule|it must be waterproof, it must cost under £2, it must fit a hand|It tells you what your product must do.`,`
research = finding things out
design criteria = a list of what a product must do
target market = the people it is for
prototype = a first model to test
function = the job a thing does`,`
You design a lunch bag. Who do you ask?|People who carry lunch|A cat|Nobody|They know what goes wrong.
Which is a clear design rule?|It must hold 1 kg|It must be nice|It must be good|You can test it.
Why take a pen apart?|To see how it works|To break it|To eat it|Engineers call it reverse engineering.
What comes after research?|Design ideas|The sale|The bin|Then you make and test.`),
d('Drawings that explain','Exploded, cross-section and prototype drawings.','pencil',null,`
exploded diagram = shows the parts pulled apart
cross-section = shows the inside as if cut in half
annotated sketch = a drawing with notes
plan view = seen from above
side view = seen from the side
scale drawing = smaller or bigger, but the same shape`,`
Which drawing shows how parts fit together?|An exploded diagram|A cartoon|A map|Each part sits near its place.
Which drawing shows the wires in a torch?|A cross-section|A plan of a park|A portrait|You see inside.
On a scale of 1 cm to 10 cm, how long is a 30 cm shelf?|3 cm|30 cm|10 cm|30 ÷ 10 = 3
What should notes say?|Materials, sizes and how it joins|Jokes|The date only|Someone else could make it.
You look straight down on a table. What do you see?|A plan view|A side view|The legs only|It looks like a rectangle.`),
d('Shell and frame structures','Strong shapes that do not bend.','building-construction',`
is a frame structure|a tent, a bridge, a bike, a pylon|Thin parts are joined to make a skeleton.
is a shell structure|an egg box, a crash helmet, a drinks can|The outside holds it up.`,`
strut = a part that is pushed
tie = a part that is pulled
brace = a slanted part that stops wobble
triangulate = make strong with triangles
load = the weight on something`,`
A square frame wobbles. What do you add?|A diagonal brace|More paint|A wheel|It makes two triangles.
Which shape cannot be pushed out of shape?|A triangle|A square|A pentagon|Its sides hold each other.
How do you join wood strips at a corner?|With card triangles|With string only|With water|They are called gussets.
Why is a bike frame made of tubes?|They are strong and light|They are cheap to paint|To hold water|Hollow is lighter than solid.`),
d('Saxon homes: thatch and frame','Build a small one that stands.','hut',`
could be the frame|art straws, dowel, lolly sticks|It must be stiff.
could be the thatch|raffia, straw, brown wool|It covers the roof.`,`
thatch = a straw roof
wattle = woven sticks
daub = mud mixed with straw and dung
ridge = the top line of a roof
pitch = how steep a roof is`,`
Why is a thatched roof steep?|So rain runs off|To slide down|To look tall|Flat straw would rot.
Why add straw to mud?|It stops it cracking|It smells nice|To feed cows|Fibres hold it together.
How do you test your model?|Spray it, blow it and add a small weight|Paint it|Look at it|Is it dry inside?
What do we use in place of thatch now?|Tiles|Paper|Glass bottles|Fired clay lasts longer.`),
d('Stitch it stronger','Running, back, over and blanket stitch.','sewing-needle',`
is a kind of stitch|running stitch, back stitch, blanket stitch, cross stitch|Each has its own job.
is a way to fasten cloth|a zip, a button, a popper, Velcro|It opens and shuts.`,`
seam = where two bits of cloth are joined
hem = a folded edge
seam allowance = extra cloth outside the stitches
tack = big loose stitches to hold cloth for a short time
fray = when threads come loose at an edge`,`
Which stitch is strongest for a seam?|Back stitch|Running stitch|Tacking|There are no gaps.
Which stitch neatens an edge?|Blanket stitch|Running stitch|Tacking|It loops round the edge.
Why sew inside out?|The seam is hidden when you turn it|It is dark|To save thread|Turn it round at the end.
Your bag must hold 1 kg. Where will it break first?|Where the handle joins|In the middle|At the label|Sew a cross in a square there.`),
d('Make a book sleeve or purse','Measure, cut, join, decorate.','purse',null,`
template = a shape you draw round
appliqué = sew one cloth shape on another
fastening = keeps it shut
embroidery = pictures made with thread
lining = a layer of cloth inside
mock-up = a paper or cheap cloth version`,`
A phone is 7 cm wide. What width of cloth for each side?|About 9 cm|7 cm|5 cm|Add seam allowance and a bit of room.
What do you sew on first, the pocket or the side seams?|The pocket|The side seams|It does not matter|It is easy while the cloth is flat.
Why make a paper mock-up?|To check the size|To sell it|To write on|Paper is cheap.
Which fastening is easiest for a small child?|Velcro|A tiny hook|A long zip|Think of the user.
How do you put a button in the right place?|Mark it through the hole|Guess|Sew ten|Put a pin where it should go.`),
d('Pneumatic toys','Air can push and pull.','balloon',`
uses air to move|a bouncy castle, a bus door that hisses, a bike pump|Squashed air pushes back.
uses a string to move|a yo-yo, a puppet, a blind|You pull or wind it.`,`
pneumatic = worked by air
syringe = a tube with a plunger
plunger = the part you push
compress = squash into a small space
inflate = fill with air`,`
You push one syringe in. What does the other do?|Moves out|Moves in|Melts|Air passes the push on.
It does not work well. What do you look for?|An air leak|A flat battery|Too much paint|Check the tube is tight.
Can you squash air?|Yes|No|Only cold air|That is why it feels springy.
What is worked by liquid called?|Hydraulic|Pneumatic|Electric|Diggers use oil.`),
d('Levers and linkages','Join levers to change the movement.','wrench',null,`
fixed pivot = joined to the back card, so it only turns
loose pivot = joins two levers and can move about
linkage = two or more levers joined together
linear = moves in a straight line
rotary = goes round and round
oscillating = swings from side to side`,`
A clock pendulum moves in which way?|Oscillating|Rotary|Linear|It swings.
A wheel moves in which way?|Rotary|Linear|Oscillating|Round and round.
A sliding door moves in which way?|Linear|Rotary|Oscillating|In a straight line.
What holds a fixed pivot?|A split pin through the card and back|Glue|Tape on top|It turns but does not move away.
You want two wings to flap at once. What do you need?|A linkage|A wheel|A battery|One push moves both.`),
d('Food: where and when','Eat with the seasons.','jack-o-lantern',`
is in season in autumn|apples, pumpkins, blackberries|It is ready to pick then.
is in season in spring|asparagus, rhubarb, new potatoes|It is one of the first crops.`,`
seasonal = ready at that time of year
grown = plants for food
reared = animals kept for food
caught = fish and shellfish from water
processed = changed before we eat it`,`
Which food is caught?|Cod|Beef|Wheat|It lives in the sea.
Which food is reared?|Chicken|Rice|Prawns from the sea|Farmers look after animals.
Which is the least processed?|A raw carrot|A crisp|A sausage|It is just as it grew.
Why buy in season?|It is fresh and has fewer food miles|It is blue|It is older|It often costs less.
How is wheat turned into flour?|It is milled|It is fried|It is frozen|Grains are ground between rollers.`),
d('Cook: a savoury dish','Chop, fry, simmer, taste.','pot-of-food',`
keeps you safe in a kitchen|oven gloves, a claw grip, handles turned in, a clean board|It stops burns, cuts and germs.
is dangerous in a kitchen|a wet floor, running, raw chicken next to salad|You could be hurt or ill.`,`
simmer = cook gently, just below boiling
dice = cut in small cubes
season = add salt, pepper or herbs
savoury = not sweet
hygiene = keeping clean to stop germs
cross-contamination = germs going from one food to another`,`
Which board do chefs use for raw meat?|A red one|A green one|A white one|Green is for salad and fruit.
What do you do with a hot pan handle?|Turn it to the side|Let it stick out|Hold it bare|Nobody will knock it.
How do you know if soup needs salt?|Taste it with a clean spoon|Guess|Smell the box|Add a little at a time.
What holds onion still as you cut?|A claw grip|One finger|Your chin|Tuck your finger tips in.`),
d('Plan a healthy menu','Look at the Eatwell Guide.','green-salad',`
is a carbohydrate|bread, pasta, rice, potatoes|It gives energy.
is a protein|fish, beans, eggs, tofu|It helps you grow.
is dairy or like dairy|milk, yoghurt, cheese|It keeps bones strong.`,`
carbohydrate = food for energy
protein = food for growing and mending
fibre = helps food move through you
vitamins = tiny things that keep you well
calcium = makes bones and teeth strong`,`
Which part of the plate should be biggest?|Fruit, vegetables and starchy foods|Sweets|Cheese|Together they fill over two thirds.
Which snack has the most fibre?|An apple with its skin|A lolly|A glass of cola|Fibre comes from plants.
A label is red for sugar. What does it mean?|High in sugar|No sugar|Good for you|Green means low.
A guest is vegan. What can they not eat?|Honey, eggs and milk|Beans|Rice|Nothing that comes from animals.`),
d('Christmas lights: a simple circuit','Safe, bright and with a switch.','light-bulb',null,`
circuit = a loop for electricity
switch = opens and shuts the loop
LED = a small bright bulb that stays cool
crocodile clip = joins wires with teeth
series circuit = all parts in one loop
insulate = cover so that electricity cannot leak`,`
Why use LEDs on a card?|They stay cool and use little power|They are heavy|They need the mains|They are safe near paper.
Your LED does not light. What do you try first?|Turn it round|Paint it|Use tape on the bulb|LEDs only work one way.
What can you use to make a paper switch?|Foil on two bits of card|Wool|Wood|Press them together to close it.
Why cover bare wires with tape?|To stop them touching|To make them long|To warm them|It prevents a short circuit.
Where does the battery go in a toy?|Where you can reach it|Sealed inside for ever|On the outside, loose|You will need to change it.`),
d('Test and improve','Be fair. Be honest. Be better.','stopwatch',`
is a fair way to test torches|same dark room, same distance, new batteries in each|Only the torch is different.
is an unfair way to test torches|one in the Sun, one with an old battery, pick by colour|You cannot compare them.`,`
evaluate = judge how good something is
criteria = the rules you judge by
modify = change a bit
user test = watch someone use it
strength = what is good about it
weakness = what could be better`,`
A user holds it upside down. What does that tell you?|The design is not clear|The user is silly|Nothing|Add an arrow or change the shape.
You wrote It must float. It sank. What do you do?|Change it and test again|Cross out the rule|Hide it|That is how design works.
Which is a useful evaluation?|The handle hurts, so I will add foam|It is good|I am done|It says what and how.
Should you tell others what went wrong?|Yes, so they can learn|No|Only if asked|Real engineers share failures.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
d('Longships: hull shapes','Long and narrow or short and wide?','canoe',`
makes a boat go faster|a pointed front, a smooth hull, a narrow shape|Water slides past.
makes a boat more steady|a wide base, a low load, a deep keel|It does not tip.`,`
hull = the body of a boat
keel = a fin or ridge along the bottom
buoyancy = the push up from water
streamlined = shaped to slip through water or air
displace = push water out of the way`,`
Why does a steel ship float?|It is hollow and pushes away a lot of water|Steel is light|It is magic|A solid lump of steel sinks.
You test hull shapes. What stays the same?|The pull and the size of the tank|The shape|Nothing|Only change the shape.
Your boat tips over. Where do you put the load?|Low and in the middle|High on one side|On the mast|It keeps it steady.
What is a good waterproof glue?|Hot glue or PVA for outdoors|Flour paste|Honey|Paste goes soft in water.`),
d('Gears','Teeth that turn each other.','gear',null,`
gear = a wheel with teeth
driver = the gear you turn
follower = the gear that is turned
mesh = when teeth fit together
gear train = a row of gears
idler = a gear in the middle that changes the direction`,`
Two gears touch. One turns clockwise. What does the other do?|Turns anticlockwise|Turns clockwise|Stays still|They always go opposite ways.
A big gear turns a small one. How does the small one turn?|Faster|Slower|The same|It has fewer teeth to get round.
A gear with 20 teeth turns one with 10. How many turns does the small one make for 1 turn?|2|1|10|20 ÷ 10 = 2
Three gears in a row. The first and last turn...|the same way|opposite ways|at random|The middle one swaps it back.
Where do you find gears?|In a bike, a clock and a whisk|In a spoon|In a pillow|They change speed or force.`),
d('Pulleys','A wheel and a rope make lifting easier.','link',`
uses a pulley|a flagpole, a crane, a window blind, a lift|A rope runs over a wheel.
uses a ramp|a skate park, a loading truck, a wheelchair path|You go up a slope.`,`
pulley = a wheel with a groove for a rope
belt = joins two pulleys
effort = the force you put in
load = the thing you lift
winch = winds up a rope`,`
How does one fixed pulley help?|You can pull down to lift up|It makes the load lighter|It adds speed|Your weight helps you.
What do two pulleys do?|Halve the effort|Double the load|Nothing|But you pull twice as much rope.
A crossed belt makes the second wheel turn...|the other way|the same way|not at all|Try it with an elastic band.
What is a good pulley for a model?|A cotton reel|A brick|A straw on its own|The thread sits in the middle.`),
d('Cams: moving toys','A cam turns round, a follower goes up and down.','performing-arts',null,`
cam = a shape on a rod that pushes as it turns
follower = the part that rides on the cam
axle = the rod that turns
crank = a handle to turn it
automaton = a moving toy worked by a handle
eccentric cam = a circle with the hole off centre`,`
A pear-shaped cam makes the toy...|stay down, then rise once|spin fast|fall apart|The point pushes it up.
A snail cam makes the toy...|rise slowly, then drop|stay still|go sideways|The step lets it fall.
A cam with 4 bumps turns once. How many times does the toy go up?|4|1|8|One for each bump.
The follower slips off. What do you do?|Add a guide tube|Turn faster|Use a smaller cam|It keeps the rod straight.
Which movement goes in and which comes out?|Rotary in, up and down out|Linear in, light out|None|A cam changes the kind of movement.`),
d('Build an automaton','Box, handle, cam and a character.','robot',`
is part of the mechanism|the axle, the cam, the follower, the crank|It makes the movement.
is part of the show|the painted bird, the waves, the title|It is what people see.`,`
housing = the box that holds the parts
friction = a rub that slows things down
washer = a flat ring that lets things turn
align = put in a straight line
sequence = the order you make things in`,`
The handle turns, but the cam does not. Why?|The cam slips on the axle|The box is red|It is too neat|Glue it on.
What do you make first?|The box and the mechanism|The painted sky|The title|Check it works before you decorate.
How do you find the right place for the holes?|Measure both sides the same|Guess|Use one hole|Or the axle will be slanted.
How do you cut down friction?|Use smooth straws and washers|Use sandpaper|Add glue|A little wax can help.`),
d('Bridges','Beam, arch, truss, suspension.','bridge-at-night',null,`
beam bridge = a flat bridge on supports
arch bridge = a curved bridge that pushes out to the sides
suspension bridge = hangs from cables
truss = a frame of triangles
span = the distance a bridge crosses
pier = a support in the middle`,`
Which bridge can have the longest span?|Suspension|Beam|Arch|Some are nearly 2 km between towers.
Which is the simplest?|Beam|Suspension|Truss|A log over a stream is one.
What do triangles do in a truss?|Keep it stiff|Make it pretty|Let water out|They cannot be pushed out of shape.
What kind is the Golden Gate Bridge?|Suspension|Beam|Arch|It is in San Francisco.
How do you test a model bridge?|Add weights one at a time|Paint it|Jump on it|Write down when it fails.`),
d('Marketing a snack','Name, wrapper, price and promise.','candy',`
must be on a food label|the ingredients, the use-by date, the weight, allergy warnings|It is the law.
is there to make you buy|a bright cartoon, a big NEW!, a free toy|It is advertising.`,`
net = a flat shape that folds into a box
tab = a flap for glue
brand = the name and look of a product
barcode = lines that a till can read
target market = who you want to buy it`,`
Why must nuts be written in bold?|Some people are allergic|They are tasty|They are cheap|It could save a life.
What does a net need so that it can be glued?|Tabs|Wheels|A zip|Check that they do not clash.
Bars cost 40p to make. You sell them at 65p. What is the profit?|25p|£1.05|40p|65 − 40 = 25
How can a wrapper be greener?|Use paper that can be recycled|Use more plastic|Use glitter|Use less of it too.`),
d('Biscuits: change a recipe','Change one thing and taste.','cookie',`
goes in a basic biscuit|flour, butter, sugar|It makes the dough.
could be added for taste|ginger, lemon zest, chocolate chips, oats|It changes the flavour.`,`
cream = mix butter and sugar until pale
sieve = shake flour through a mesh
knead = push and fold dough
ratio = how much of one thing to another
preheat = warm the oven first
texture = how it feels in your mouth`,`
What does sugar do as well as taste sweet?|Helps it go brown and crisp|Makes it rise|Makes it cold|It melts in the oven.
A recipe makes 12. You need 24. What do you do?|Double everything|Add 12 g|Bake for twice as long|The time stays about the same.
Why leave a gap on the tray?|Biscuits spread|To count them|To save butter|Or you get one giant one.
How do you compare two recipes fairly?|Taste them without knowing which is which|Pick the bigger|Ask the cook|This is a blind test.
Why rest dough in the fridge?|It is easier to roll|It sleeps|To make it grow|Cold butter does not stick.`),
d('Design for safety','Lights, helmets and bright coats.','safety-vest',`
helps you be seen at night|a reflective strip, a bike light, a white coat|It gives out or sends back light.
protects you if you fall|a helmet, knee pads, thick gloves|It soaks up the bump.`,`
reflective = sends light back
fluorescent = glows bright in daylight
durable = lasts a long time
impact = a hard hit
risk = the chance of harm
CE or UKCA mark = shows that a product was tested`,`
Fluorescent or reflective: which works best in headlights?|Reflective|Fluorescent|Neither|It bounces the light back.
What is inside a cycle helmet?|Stiff foam|Water|Feathers|It crushes so your head does not.
Why get a new helmet after a crash?|The foam is squashed|It is dirty|It is unlucky|It will not protect you again.
Small parts on a toy are a danger to...|babies|teachers|dogs only|They could choke.
What do you do with a risk?|Spot it and make it smaller|Ignore it|Hide it|Write a risk assessment.`),
d('Torches and night lights','Case, circuit, switch, reflector.','flashlight',null,`
reflector = a shiny cup that sends light forward
casing = the outside
battery holder = keeps cells in place
beam = a line of light
push switch = on while you press it
toggle switch = stays on until you flip it`,`
What is a good reflector for a model?|Foil in a cone|Black card|Wool|Shiny sends light forward.
Which switch suits a night light?|A toggle switch|A push switch|None|You do not want to hold it all night.
What stuff lets a soft glow through?|Tracing paper|Foil|Thick wood|It is translucent.
Two cells of 1.5 volts. How many volts together?|3|1.5|15|1.5 + 1.5 = 3
Why test the circuit before you close the case?|It is easy to fix|It is dark|To save glue|Then you know it works.`),
d('Inventors who changed our days','A problem, an idea and a lot of tries.','light-bulb',null,`
Josephine Cochrane = invented the first good dishwasher
Percy Shaw = invented cat’s eyes for roads
Mary Anderson = invented the windscreen wiper
Trevor Baylis = invented the wind-up radio
Garrett Morgan = made a safer traffic signal and a gas mask
Stephanie Kwolek = made Kevlar for bulletproof vests`,`
What gave Percy Shaw his idea?|Light in a cat’s eyes on a dark road|A dream of cheese|A film|The studs shine back your headlights.
Why was a wind-up radio so useful?|It needs no battery or plug|It is loud|It is tiny|It spread news about health in Africa.
What is a patent?|The right to stop others copying your idea|A shiny shoe|A tool|You must show it is new.
How was Velcro invented?|A man looked at burrs stuck to his dog|By accident with jam|By a king|Tiny hooks grip tiny loops.
What do good inventors do when it fails?|Try again|Stop|Blame the cat|Each try teaches something.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
d('Greek temples: build with columns','Beams on posts.','classical-building',`
is a part of a temple|a column, a beam, a triangle at the front, steps|You see it on the Parthenon.
is a good model column|a card tube, a rolled newspaper, a kitchen roll|It is strong when you press down.`,`
column = a tall round post
pediment = the triangle at the front
post and lintel = a beam across two posts
symmetry = both sides match
compression = being squashed
tension = being pulled`,`
Why are columns round?|The load spreads evenly|To roll|To save paint|There are no weak corners.
How do you test which column is strongest?|Stack books on each until it fails|Weigh it|Colour it|Use the same paper for all.
Why are the columns so close together?|Stone beams crack if they are too long|To keep out lions|For shade only|Stone is weak when it bends.
A column is squashed by the roof. What force is that?|Compression|Tension|Friction|A rope in tug of war has tension.`),
d('Mediterranean food','Olives, fish, tomatoes and herbs.','olive',`
is common in Greek food|olives, feta cheese, oregano, lemon|It grows or is made in Greece.
is common in Japanese food|seaweed, soy sauce, miso|It comes from the other side of the world.`,`
tzatziki = yoghurt with cucumber and garlic
pitta = flat bread with a pocket
marinade = soak food in flavours before cooking
drizzle = pour in a thin stream
garnish = a small pretty thing on top`,`
Why is this way of eating called healthy?|It has lots of vegetables, fish and olive oil|It has no food|It is all cake|People there often live a long time.
How do you get water out of cucumber?|Add salt and squeeze|Boil it|Freeze it|Or the dip will be runny.
Which tool takes the skin off a lemon?|A zester|A whisk|A sieve|Only take the yellow part.
How do you store a yoghurt dip?|In the fridge|On the window sill|In a warm oven|Germs grow slowly in the cold.`),
d('Kites and wind','Lift, drag and a good tail.','kite',null,`
lift = the push up from the wind
drag = the pull back from the air
spar = a stick that holds the shape
bridle = strings that join the kite to the line
sail = the big flat part
tail = keeps it steady`,`
The kite dives nose first. What can you change?|Move the bridle up|Cut the tail off|Add a brick|It changes the angle to the wind.
What is the best stuff for spars?|Thin bamboo or carbon rods|Steel pipes|Wet string|Light and stiff.
Why does a kite need some bend?|It spills wind and stays steady|To look sad|To fold|It is called a bow.
Where must you never fly a kite?|Near power lines or an airport|On a hill|On a beach|It could kill you.
Which wind is best for a first flight?|A gentle breeze|A storm|No wind|You should feel it on your face.`),
d('Wood, metal, plastic, cloth','Pick the material for the job.','hammer-and-wrench',`
is made of metal|a saucepan, a nail, a bike chain|It is strong and lets heat through.
is made of plastic|a bottle, a toy brick, a bucket|It is light and can be moulded.
is made of wood|a chair, a chopping board, a pencil|It is strong and easy to cut.`,`
property = what a material is like
flexible = bends with ease
rigid = does not bend
waterproof = keeps water out
composite = two materials joined to be better
alloy = a mix of metals`,`
Why is a pan handle often plastic?|It does not get hot|It is shiny|It is heavy|Plastic is a good insulator of heat.
Which is a composite?|Plywood|Gold|Water|Thin layers of wood are glued crossways.
Which wood tool makes a small hole?|A drill|A saw|Sandpaper|Wear goggles.
How do you make wood smooth?|Sand along the grain|Wash it|Cut it|Rough paper first, then fine.
What holds wood still as you saw?|A clamp or bench hook|Your knee|A friend’s hand|Keep fingers away from the blade.`),
d('Electric games: steady hand','Touch the wire and it buzzes!','bell',null,`
buzzer = makes a noise in a circuit
conductor = lets electricity through
loop = the metal ring you move
contact = when two metal parts touch
insulator = keeps electricity in
fault = something wrong in a circuit`,`
When does the buzzer sound?|When the loop touches the wire|All the time|When you win|It closes the circuit.
Why put tape at each end of the wire?|So you can rest the loop with no buzz|To look nice|To make it long|Tape is an insulator.
How do you make the game harder?|More bends and a smaller loop|A bigger loop|A louder buzzer|It is easier to touch.
What metal is good for the wire?|Copper or a coat hanger|Wood|String|It must conduct.
It buzzes all the time. What is the fault?|Two wires touch that should not|The bulb is off|No battery|Look for a short circuit.`),
d('Program a model','Code makes it move.','robot',`
is an input for a model|a push button, a light sensor, a tilt switch|It tells the program what is going on.
is an output for a model|a motor, a lamp, a buzzer|The program turns it on.`,`
control = make something do what you want
sensor = feels light, heat or touch
program = steps for a computer
output = what the machine does
sequence = the right order
debug = fix mistakes`,`
A lighthouse must flash. What code do you need?|On, wait, off, wait, repeat|On|Off|A loop keeps it going.
A door must open when you come near. What sensor?|A distance sensor|A thermometer|A clock|It feels how far away you are.
The fairground ride is too fast. What do you change?|The motor speed|The paint|The box|Try 50% power.
Why test one part at a time?|You find the bug faster|It is slower|To save power|Join them once each one works.`),
d('Wearable design','A mask, a hat or a tunic for a show.','top-hat',`
is a must for a mask|eye holes, a way to breathe, a strap that fits|The wearer must be safe.
is a nice extra for a mask|feathers, gold paint, big ears|It adds to the look.`,`
measure = find the size
elastic = stretches and goes back
pattern piece = a paper shape to cut round
fit = how well it suits the body
costume = clothes for a part in a play
drape = how cloth hangs`,`
How do you measure a head?|With a tape measure or a strip of paper|With a brick|With a ruler round it|Mark where it meets.
Why did Greek actors’ masks have big mouths?|To show feeling and help the voice|To eat|To cool down|People sat far away.
A strap is 40 cm but the head is 52 cm. What do you do?|Use longer or stretchy elastic|Cut it|Give up|It must stretch over the head.
Which cloth falls in soft folds?|Thin cotton|Felt|Cardboard|Greek tunics hung in folds.`),
d('Garden design and growing','Plan it, plant it, pick it, eat it.','potted-plant',null,`
raised bed = a box of soil above the ground
compost = rotted plants that feed the soil
germinate = start to grow from a seed
harvest = pick when ripe
crop rotation = grow things in a new place each year
pollinator = an insect that helps plants to make seeds`,`
Which way should a sunny bed face?|South|North|Any way|In the UK the Sun is in the south.
Why label your rows?|To know what is growing|For the birds|To count bees|Seedlings look alike.
How can everyone reach the bed?|Make it the right height for a wheelchair|Put it on a roof|Make it 3 metres wide|You should reach the middle from the side.
Which crop is ready first?|Radishes|Pumpkins|Apples|They take about 4 weeks.
What brings bees to your beans?|Flowers near by|Loud music|Salt|They pollinate the beans too.`),
d('Less waste, longer life','Repair, reuse, rethink.','recycling-symbol',`
is upcycling|a jar into a lamp, a T-shirt into a bag, a pallet into a bench|Old stuff gets a better use.
is throwing away|a toy in the bin with a flat battery, a shirt with one lost button, a chair with a loose leg|It could be mended.`,`
upcycle = turn old things into something better
repair = mend
life cycle = from raw material to waste
single-use = used once, then thrown away
circular design = made to be used again and again`,`
What are the 6 Rs? Rethink, refuse, reduce, reuse, repair and...|recycle|run|rest|It comes last because it uses energy.
Which bag is best for the Earth?|One you use for years|A new paper bag each day|A new plastic bag each day|A cotton bag must be used many times.
How can a toy be made easy to repair?|Use screws, not glue|Use more glue|Seal it shut|You can open it and fix it.
A phone lasts 2 years. How could design help?|Let people change the battery|Make it break|Paint it|It would last longer.`),
d('Team project: a fairground ride','Structure, mechanism, electricity and code.','ferris-wheel',null,`
brief = says what you must make
role = your job in a team
deadline = when it must be ready
materials list = what you will need
milestone = a point on the way to the end
compromise = each side gives way a little`,`
Which part makes the ride turn?|A motor and a pulley|A bulb|The flag|The belt slows it down.
Two people want different designs. What do you do?|Take the best of both|Fight|Do nothing|List the good points of each.
What do you do if you are behind time?|Do the most important parts first|Panic|Add more|Leave the extras.
How do you keep the seats level on a big wheel?|Let them hang freely|Glue them|Nail them|Gravity does the work.
Who checks the electric part?|All of you, with an adult|Nobody|The cat|Look for loose wires.`),
d('Pitch it!','Tell people why it is worth it.','megaphone',`
makes a strong pitch|a clear problem, a demo, facts from tests, a smile|People believe you.
makes a weak pitch|read every word, no eye contact, it is just good|People switch off.`,`
pitch = a short talk to sell an idea
demo = show how it works
unique = the only one of its kind
cost = what you spend
profit = what is left after costs
feedback = what people think`,`
How do you begin?|With the problem you solve|With your shoe size|With sorry|Get them to care.
You spend £12 and make 10. What does each cost?|£1.20|£12|£2|12 ÷ 10 = 1.2
You sell each for £2 and it costs £1.20. What is the profit on each?|80p|£3.20|20p|£2.00 − £1.20 = 80p
A judge asks something you do not know. What do you say?|Good question, I will find out|Make it up|Walk off|Honesty builds trust.
What do you do with feedback?|Use it to make the next version better|Bin it|Argue|Design never really ends.`),
d('Hydraulics: water that pushes','Water cannot be squashed, so it pushes hard.','droplet',`
is hydraulic|a digger arm, car brakes, a barber’s chair|A liquid passes on the push.
is pneumatic|a bouncy castle, a bike pump, an air bed|Air passes on the push.`,`
hydraulic = worked by a liquid
piston = the part that slides in a tube
pressure = how hard something is pressed
reservoir = where the liquid is kept
arm = the part that lifts`,`
Why does water push better than air?|You cannot squash it|It is wet|It is blue|Air is springy and water is not.
There is an air bubble in your tube. What does it do?|Makes the arm slow and springy|Makes it stronger|Nothing|Push the bubble out first.
A thin syringe pushes a fat one. The fat one moves...|less far but with more force|further|not at all|You swap distance for strength.
What did your model digger need first?|A stiff arm and a pivot|Paint|A driver|Then the syringe can lift it.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].dt.days=1;
}
