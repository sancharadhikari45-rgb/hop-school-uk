/* YEAR 1 COMPUTING, ART, AND DESIGN AND TECHNOLOGY (ages 5 to 6), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',1), {wk:a,back:ab}=KIT.weeks('art',1), {wk:d,back:db}=KIT.weeks('dt',1);
COURSE[1].computing=[
/* ---- autumn term ---- */
c('Technology around us','Technology helps us do things.','laptop',`
is technology|a tablet, a washing machine, a smart speaker, a traffic light|People made it to do a job.
is not technology|a puddle, a leaf, a stone, a cloud|It is part of nature.`,`
computer = a machine that follows instructions
screen = shows words and pictures
machine = does work for us`,`
Which one helps you talk to Gran far away?|A phone|A kettle|A lamp|You can hear and see her.
Which has a computer in it?|A washing machine|A spoon|A sock|It follows steps to wash.`),
c('Parts of a computer','Screen, keyboard, mouse.','desktop-computer',null,`
screen = where you see things
keyboard = has letters to press
mouse = moves the pointer
speaker = lets you hear sound
trackpad = you slide a finger on it to move the pointer`,`
What do you type with?|A keyboard|A speaker|A screen|Press one key at a time.
What do you click with?|A mouse|A speaker|A plug|It has a button.
Where do you look?|At the screen|At the plug|At the mouse mat|It shows the pictures.`),
c('Use a mouse or a finger','Point, click, drag, tap.','computer-mouse',null,`
click = press the mouse button once
double click = press two times fast
drag = hold and move
tap = touch a screen once
swipe = slide your finger across`,`
How do you move a picture on the screen?|Drag it|Shout at it|Blow on it|Hold, move, let go.
How do you turn a page on a tablet?|Swipe|Clap|Shake your head|Slide your finger.
The arrow on the screen is the...|pointer|pencil|plug|The mouse moves it.`),
c('Type your name','Find each letter.','keyboard',`
is on a keyboard|the space bar, the Enter key, a letter key, Backspace|You press it.
is in a pencil case|a rubber, a sharpener, a crayon|You use it on paper.`,`
space bar = makes a gap between words
Backspace = rubs out the last letter
Shift = helps you make a capital letter
Enter = starts a new line`,`
You typed catt. What do you press?|Backspace|Enter|Shift|It takes away the last t.
How do you make a capital S?|Hold Shift and press S|Press S hard|Press S two times|Shift makes it big.`),
c('Log on and log off','Your password is a secret.','locked-with-key',`
is good to do on a computer|log off when you finish, keep a password secret, ask if you are stuck|It keeps you safe.
is not good to do on a computer|spill a drink, share a password, hit the keys|It can cause trouble.`,`
password = a secret word that lets you in
log on = start using your account
log off = finish and close your account`,`
Who may know your password?|You, your parent and teacher|All your friends|Everyone|Keep it secret.
Why do we log off?|So others cannot use our work|To break it|To make noise|It is like locking a door.`),
c('Safe online','If something makes you sad, tell a grown-up.','shield',`
is safe to share online with a grown-up’s help|a picture of a tree, your best joke, your favourite colour|It does not say who you are.
should stay private|your address, your phone number, the name of your school|It tells strangers about you.`,`
online = using the internet
private = not for others to know
trusted adult = a grown-up who keeps you safe`,`
A stranger sends you a message. What do you do?|Tell a grown-up|Answer it|Send a photo|Do not answer.
A scary video starts. What do you do?|Turn it off and tell someone|Watch it all|Share it|It is not your fault.
Is everything online true?|No|Yes|Only videos|Ask a grown-up to help you check.`),
c('Instructions','Say what to do, step by step.','clipboard',`
is a clear instruction|hop three times, put on your shoes, turn left|You know what to do.
is not a clear instruction|do the thing, move a bit, be good|You cannot tell what to do.`,`
instruction = tells you what to do
step = one small part of a job
order = what comes first, next and last`,`
What comes first when you brush your teeth?|Put paste on the brush|Rinse|Smile|Then brush.
Put on shoes or socks first?|Socks|Shoes|Both at once|Socks go inside.
What if the steps are in the wrong order?|It goes wrong|Nothing|It is faster|Toast before bread will not work!`),
c('Algorithms','An algorithm is a list of steps.','page-with-curl',null,`
algorithm = a list of steps to do a job
computer = follows steps just as you write them
bug = a mistake in the steps
debug = find a mistake and fix it
program = steps written for a computer`,`
Which is like an algorithm?|A recipe|A cloud|A colour|It has steps in order.
Get bread, spread jam, eat. What is step 2?|Spread jam|Get bread|Eat|It is in the middle.
Can a computer guess what you mean?|No|Yes|If you ask nicely|You must be clear.`),
c('Move a robot','Forward, back, left, right.','robot',null,`
forward = the way it faces
backward = the way behind it
turn left = move round to the left side
turn right = move round to the right side
clear = forget the old steps`,`
You press forward 3 times. How many steps?|3|1|6|One step each press.
Forward 2, then back 2. Where is it?|Where it began|2 steps away|4 steps away|2 − 2 = 0
Which button do you press to start?|Go|Clear|Stop|The robot does all the steps.
The robot does your old steps too. What did you forget?|Press clear|Press go|Turn it off for good|Clear makes it forget.
It must reach a box 4 steps ahead. What do you press?|Forward 4 times|Back 4 times|Left|Count the squares.`),
c('Plan a route','Think first, then press.','world-map',`
is a robot command|forward, turn left, turn right|A floor robot can do it.
is not a robot command|be happy, dance nicely, have a think|It is not clear.`,`
route = the way to go
command = one thing you tell a robot to do
plan = think before you do
test = try it and see`,`
It bumps into a wall. What do you do?|Change the steps|Cry|Push the wall|Find the bug.
Which route is shorter?|3 steps|5 steps|9 steps|3 is less than 5.
How do you check a plan?|Walk it with your feet|Sing it|Throw it|Pretend to be the robot.`),
c('Find the bug','Even experts make mistakes.','bug',`
helps you fix a bug|test each step, read it again, change one thing|You find what is wrong.
does not help you fix a bug|give up, shout, change it all at once|You do not find what is wrong.`,`
bug = a mistake in a program
fix = make right
predict = say what will happen`,`
Forward, forward, turn right. It should turn left. What is the bug?|Turn right|Forward|Nothing|Change it to turn left.
Count: 1, 2, 4. What is the bug?|3 is missing|1 is wrong|4 is missing|1, 2, 3, 4.`),
c('Paint on a screen','Brush, fill, undo.','artist-palette',null,`
brush tool = draws thick or thin lines
fill tool = pours colour into a shape
undo = takes away the last thing you did
eraser = rubs out
save = keep your work`,`
You make a mistake. What do you press?|Undo|Save|Print|It goes back one step.
You want a blue sky fast. Which tool?|Fill|Eraser|Text|It fills the whole space.
What is good about screen paint?|It does not spill|It smells|It is wet|You can undo too.
Which tool makes a straight line?|The line tool|The fill tool|The eraser|Drag from start to end.`),
c('Make a card on the computer','Words, pictures, print.','christmas-tree',`
can you add to a card on a screen|a picture, your name, a snowflake shape|It goes on the page.
can you not add to a card on a screen|real glue, wet paint, real glitter|Those are for paper.`,`
print = put it on paper
font = the shape of the letters
picture = something you add to make it bright
size = how big or small`,`
You want big letters. What do you change?|The size|The mouse|The plug|Make the number bigger.
You want to keep your card. What do you do?|Save it|Close it fast|Undo|Then you can open it again.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
c('Sort into groups','Put things that are the same together.','card-index-dividers',`
is a shape|a circle, a square, a triangle|You can draw it with sides or a curve.
is a colour|red, blue, green|You see it on things.
is an animal|a cat, a cow, a fish|It is alive.`,`
sort = put into groups
label = a word that tells what a group is
group = things that belong together`,`
Red ball, blue ball, red car. How many red things?|2|3|1|Ball and car.
A group has a dog, a cat and a cow. Which label fits?|Animals|Toys|Food|They are all alive.`),
c('Count and compare data','Data is what we find out.','bar-chart',null,`
data = facts we collect
most = the biggest number
fewest = the smallest number
total = all of them together
chart = a picture of data`,`
Cats 5, dogs 3. Which has more?|Cats|Dogs|The same|5 is more than 3.
Cats 5, dogs 3. How many in all?|8|2|15|5 + 3 = 8
Red 2, blue 6, green 4. Which has the fewest?|Red|Blue|Green|2 is the smallest.
Red 2, blue 6. How many more blue?|4|8|3|6 − 2 = 4
How do we get data about pets?|Ask people|Guess|Sleep|Then write it down.`),
c('Pictograms','One picture stands for one thing.','framed-picture',`
is a good question for a chart|what is your favourite fruit, how do you get to school, which pet do you have|Many people can answer.
is a poor question for a chart|what is my name, is this a pen, are you here|All the answers are the same.`,`
pictogram = a chart made of pictures
title = tells what the chart is about
key = tells what one picture means`,`
There are 4 apple pictures. How many like apples?|4|1|8|One picture is one person.
What goes at the top of a chart?|A title|A bug|A mouse|It says what it shows.
Sam joins and likes apples. What do you do?|Add one apple picture|Take one away|Start again|One more person.`),
c('ScratchJr: make it move','Join the blocks like a train.','puzzle-piece',null,`
sprite = a character on the screen
block = one command you can join to others
green flag = starts the program
background = the picture behind the sprite
script = blocks joined together`,`
What starts the program?|The green flag|The red cat|The Moon|Tap it to begin.
Move right 5. How far does it go?|5 squares|1 square|10 squares|The number tells how far.
Blocks work in which order?|Left to right|Right to left|Any|Just like reading.
You want it to walk more. What do you change?|The number|The flag|The colour|Make it bigger.`),
c('Make it hop and grow','Change what the sprite can do.','frog',`
is a movement block|move right, move up, hop, turn|It changes where the sprite is.
is a look block|grow, shrink, hide, show|It changes how the sprite looks.`,`
grow = get bigger
shrink = get smaller
hide = cannot be seen
repeat = do it again`,`
You want it to vanish. Which block?|Hide|Hop|Grow|Show brings it back.
Hop, hop, hop. What is a shorter way?|Repeat hop 3 times|Hop once|Hide|A loop saves blocks.`),
c('Add sound and a scene','Tell a story with code.','clapper-board',`
could be a background|a beach, a jungle, a city at night|It is a place.
could be a sprite|a dragon, a girl, a cat|It is a character that can move.`,`
background = the place in the scene
record = keep a sound
scene = one part of a story
character = who is in the story`,`
How do you make a dog say woof?|Record a sound|Draw a line|Turn it off|Press the red button and speak.
What comes first in a story?|The start|The end|The middle|Start, middle, end.`),
c('Two sprites','Each one has its own code.','mouse-face',`
could happen when you tap a sprite|it jumps, it says hello, it grows|You give it a tap block.
cannot happen when you tap a sprite|it jumps off the tablet, you can smell it, it eats your lunch|It is only on the screen.`,`
start on tap = the code runs when you touch it
bump = when two sprites touch
wait = stop for a short time`,`
The cat and the dog must take turns. Which block helps?|Wait|Grow|Hide|One waits for the other.
You put code on the cat. What does the dog do?|Nothing|The same|It barks|Each sprite needs its own code.`),
c('Be a code tester','Say what will happen, then check.','stopwatch',null,`
predict = say what will happen
test = run it and look
fix = put it right
share = show others
improve = make it better`,`
Up 2, down 2. Where does it end?|Where it began|2 up|4 up|Up and down cancel out.
Right 3, right 2. How far in all?|5|1|6|3 + 2 = 5
Grow, then shrink. What size is it?|The same as before|Huge|Gone|One undoes the other.
It should hop, but it hides. What is wrong?|The wrong block|The tablet is tired|The flag|Swap hide for hop.
What do you do before you share it?|Test it|Delete it|Turn it off|So it works for your friends.`),
c('Take a photo','Hold still, look, press.','camera',`
makes a good photo|good light, a steady hand, the face in the middle|You can see it well.
makes a bad photo|a finger on the lens, the dark, shaking|You cannot see it well.`,`
lens = the round glass that sees
zoom = make it look closer
crop = cut off the edges of a photo`,`
What do you ask before you take a photo of someone?|Is it OK?|How old are you?|What time is it?|They can say no.
The photo is too dark. What can you do?|Move to the light|Close your eyes|Shake it|Light helps.`),
c('Record a sound','Speak clearly and listen back.','microphone',`
do you use to make sound|a microphone, a drum, your voice|It is about sound.
do you use to make pictures|a camera, a crayon, a paint tool|It is about seeing.`,`
microphone = picks up sound
record = keep a sound
play = hear it again
volume = how loud it is`,`
Your voice is too quiet. What do you do?|Speak closer|Whisper|Walk away|The microphone hears you better.
A bell rang in your recording. What do you do?|Record again|Sing|Turn off the light|Find a quiet place.`),
c('Computers that help us','At home, in shops, in hospitals.','hospital',`
has a computer in a shop|the till, a self checkout, a card machine|It adds up the money.
has a computer at home|a smart TV, a games console, a robot vacuum|You use it in the house.`,`
barcode = black lines that a till can read
scan = read with a light
satnav = tells a driver the way`,`
What does the beep in a shop mean?|The till read the barcode|It is home time|It broke|It finds the price.
How does a computer help a doctor?|It shows pictures of inside you|It hugs you|It cooks|An X-ray is one kind.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
c('Write on a computer','Type, change, save.','memo',null,`
bold = makes letters thick
cursor = the blinking line where you type
delete = take away
select = pick words to change
capital = a big letter`,`
Where do new letters appear?|At the cursor|At the plug|On the desk|Look for the blinking line.
You want a word to stand out. What do you do?|Make it bold|Delete it|Hide it|Thick letters are easy to see.
What key makes a new line?|Enter|Shift|Backspace|It goes down one line.
Why is typing good?|It is easy to change|It smells nice|It is always right|You can fix it with no rubbing out.`),
c('Paper or computer?','Both are useful.','pencil',`
is good about paper|no battery needed, you can fold it, you can use real paint|You can use it anywhere.
is good about a computer|undo a mistake, make many copies, send it far away|It is quick to change.`,`
copy = make one more the same
send = make it go to someone
undo = go back one step`,`
Your tablet has no power. How can you draw?|With a pencil|With the mouse|You cannot|Paper always works.
You need 30 party cards. Which is faster?|A printer|A crayon|A paintbrush|It prints them all the same.`),
c('Send a message','Be kind with words.','envelope',`
is a kind message|well done, can I help you, I like your picture|It makes people smile.
is an unkind message|go away, you are silly, I do not like you|It makes people sad.`,`
email = a letter sent by computer
reply = answer a message
emoji = a small face picture`,`
How fast is an email?|A few seconds|A week|A year|A letter takes days.
Someone sends you unkind words. What do you do?|Tell a trusted adult|Send worse words|Keep it a secret|Do not reply.
You are cross. When should you send a message?|When you are calm|At once|In the night|Think first.`),
c('Search for things','Pick good words.','magnifying-glass-tilted-left',null,`
search = look for something online
website = pages you can visit online
link = tap it to go to a new page
home page = the first page of a website
advert = tries to sell you something`,`
You want to know about owls. What do you type?|owl facts|the thing|hello|Use the key words.
A box says You have won! What do you do?|Do not tap, tell an adult|Tap it|Type your name|It is a trick.
Who should be with you when you search?|A grown-up|Nobody|A stranger|They help you stay safe.
Do you believe the first page you see?|Check another one too|Yes, always|Never look|Two are better than one.`),
c('Make an ebook','Words, pictures and sound.','open-book',`
is part of a book|a cover, a title, an author, a page number|You see it in a book.
is part of a game|a score, a level, extra lives|You see it when you play.`,`
author = writes the book
cover = the front of a book
page = one side of the paper or screen
narrator = tells the story`,`
What can an ebook have that paper cannot?|Sound|Words|Pictures|You can hear it.
What goes on the cover?|The title and author|The end|The bugs|So people know what it is.`),
c('Animate it','Many pictures make it move.','film-frames',null,`
animation = pictures that seem to move
frame = one picture in a film
flip book = flick the pages to see it move
stop motion = move a toy a bit, take a photo, do it again`,`
How do you make clay walk?|Move it a tiny bit each photo|Shout walk|Push it once|Many photos make it move.
You move it too much. What does it look like?|It jumps|It is smooth|It sleeps|Small steps are best.
The ball goes up a bit in each picture. What do you see?|A ball rising|A ball falling|No ball|The eye joins them.
Which famous clay man has a dog?|Wallace|Batman|Shrek|His dog is Gromit.`),
c('Spot the pattern','Computers love patterns.','repeat-button',null,`
pattern = something that repeats
repeat = do it again
loop = code that repeats
next = what comes after`,`
Clap, stamp, clap, stamp. What is next?|Clap|Stamp|Jump|It goes clap, stamp again.
Red, red, blue, red, red. What is next?|Blue|Red|Green|Two reds, then a blue.
Which part repeats in ABABAB?|AB|ABA|B only|AB, AB, AB.
Forward, turn, forward, turn, forward, turn, forward, turn. What shape?|A square|A circle|A line|Four sides and four turns.
How many times do you repeat hop for 6 hops?|6|1|12|One hop each time.`),
c('True or false: be a logic detective','Computers say yes or no.','detective',null,`
true = it is right
false = it is not right
and = both must be so
or = one or the other is so
not = the opposite`,`
A cat is an animal. True or false?|True|False|Maybe|Cats are animals.
5 is more than 9. True or false?|False|True|Maybe|9 is more.
It is red and round. What could it be?|A tomato|A banana|A book|It must be both.
If it rains, take a coat. It rains. What do you do?|Take a coat|Go with no coat|Sleep|The if part is true.
It is an animal and it can fly. What is it?|A bird|A dog|A plane|A plane is not an animal.`),
c('Look after our eyes and bodies','Screens are fun. So is play.','person-running',`
is a good screen habit|take a break, sit up straight, stop before bed|It keeps you well.
is a bad screen habit|play all night, sit too close, skip dinner|It can make you unwell.`,`
break = a rest
posture = how you sit or stand
balance = a bit of each thing`,`
Your eyes are tired. What do you do?|Look far away and rest|Look closer|Turn up the light|Rest helps.
Why stop screens before bed?|So you sleep well|To save the mouse|To be hungry|Bright light keeps you awake.
How long can you play this game each day?|1 hour|10 hours|All day|Then do something else.`),
c('My project: plan and make','Think, make, test, share.','light-bulb',`
belongs in a plan|who is in it, what will happen, a drawing of the scene|It helps you start.
does not belong in a plan|your lunch, the weather last week, a nap|It is not about the project.`,`
plan = think before you start
make = build it
test = see if it works
share = show your friends`,`
What do you do first?|Plan|Share|Test|Know what you want to make.
Your friend finds a bug. What do you say?|Thank you|Go away|It is not true|Now you can fix it.`),
c('Computing stars','They changed the world.','glowing-star',null,`
Ada Lovelace = wrote the first program
Alan Turing = broke secret codes in the war
Tim Berners-Lee = made the World Wide Web
Grace Hopper = found a real moth in a computer
coder = a person who writes code`,`
What did Grace Hopper’s team find in the machine?|A moth|A cat|A cake|It was a real bug!
How big were the first computers?|As big as a room|As small as a watch|Like a book|Now one fits in your hand.
When did Ada live?|About 200 years ago|Last year|1,000 years ago|There were no screens then.
Who can be a coder?|Anyone|Only grown-ups|Only boys|You are one now!
What did Alan Turing’s team do?|Read enemy messages|Bake bread|Fly to the Moon|It helped to end the war.`),
c('Robots everywhere','Robots follow a program.','robot',`
is a job for a robot|build cars, vacuum a floor, look at rocks on Mars|It is hard, dull or unsafe for people.
is a job best for a person|give a hug, tell a bedtime story, make friends|It needs feelings.`,`
robot = a machine that follows a program
sensor = helps a robot see or feel
Mars = the planet where robots drive about`,`
Does a robot have feelings?|No|Yes|Only when it rains|It just follows steps.
How does a robot vacuum know there is a wall?|A sensor|It guesses|It smells it|It feels a bump or sees it.
Who tells a robot what to do?|People who write its program|The Moon|Nobody|Coders write the steps.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].computing.days=1;

COURSE[1].art=[
/* ---- autumn term ---- */
a('Lines','Straight, wavy, zigzag, curly.','pencil',null,`
straight = with no bends
wavy = like the sea
zigzag = up and down with sharp points
curly = round and round like a pig’s tail
dotted = made of small spots`,`
Which line looks like the sea?|Wavy|Straight|Zigzag|It goes up and down softly.
Which line looks like lightning?|Zigzag|Curly|Dotted|It has sharp points.
How do you make a thick line with a crayon?|Use its side|Use its point|Press very softly|More of it touches the paper.
Who said a drawing is taking a line for a walk?|Paul Klee|Guy Fawkes|Tim Peake|He was a painter.`),
a('Red, yellow, blue','These three are the primary colours.','artist-palette',`
is a primary colour|red, yellow, blue|You cannot mix it from others.
is a mixed colour|green, orange, purple|You make it from two primary colours.`,`
primary = first colours: red, yellow and blue
mix = put colours together
palette = a board for paint`,`
How many primary colours are there?|3|7|1|Red, yellow, blue.
What do you wash between colours?|Your brush|Your shoes|The table|So the colours stay clean.
Which painter loved red, yellow and blue squares?|Mondrian|Van Gogh|Monet|He used black lines too.`),
a('Mix two colours','See what you get.','rainbow',null,`
green = blue and yellow
orange = red and yellow
purple = red and blue
pink = red and white
grey = black and white`,`
You have no green. What do you mix?|Blue and yellow|Red and blue|Red and white|It makes the colour of grass.
Add more yellow to orange. It gets...|lighter|darker|blue|Yellow is a bright light colour.
What do you get if you mix all the colours?|Brown|White|Yellow|It turns muddy.
Which do you add to make a colour lighter?|White|Black|Brown|Add a little at a time.`),
a('Light and dark','Add white to make it light. Add black to make it dark.','full-moon',`
is a light colour|pale pink, cream, sky blue|It has a lot of white.
is a dark colour|navy blue, dark brown, black|It has little light in it.`,`
light = close to white
dark = close to black
shade = a colour made darker
tint = a colour made lighter`,`
Which colours for a night sky?|Dark blue and black|Yellow and pink|White|There is little light.
You press hard with a pencil. The mark is...|dark|light|red|Press softly for light.`),
a('Paint tools','Pick the right one.','paintbrush',`
can you paint with|a brush, a sponge, your fingers, a roller|It puts paint on paper.
can you not paint with|a window, a lamp, a chair|It is not a paint tool.`,`
thick brush = for big spaces
thin brush = for small parts
sponge = makes a soft dabbed mark
easel = holds your paper up`,`
Which brush for a big sky?|A thick one|A thin one|No brush|It is faster.
Which brush for an eye on a face?|A thin one|A thick one|A roller|It is a small part.
What do you wear to paint?|An apron|A coat|A crown|It keeps your clothes clean.`),
a('Draw a face','Two eyes, a nose, a mouth.','grinning-face',null,`
portrait = a picture of a person
self-portrait = a picture of yourself
mirror = helps you see your own face
oval = the shape of a face, like an egg`,`
Where are your eyes?|About half way down your head|At the very top|On your chin|Look in a mirror.
What is between the eyes and the mouth?|The nose|The ears|The neck|It is in the middle.
How do you show a sad face?|The mouth turns down|The mouth turns up|Big ears|Look at the corners of the mouth.
Which famous portrait has a small smile?|The Mona Lisa|Sunflowers|The Scream|Leonardo da Vinci painted her.`),
a('Autumn leaves: rub and print','A rubbing shows bumps.','fallen-leaf',`
is good for a rubbing|a leaf, a coin, tree bark, a brick wall|It has bumps you can feel.
is not good for a rubbing|a mirror, water, a glass|It is flat and smooth.`,`
rubbing = lay paper on top and rub with crayon
vein = a thin line in a leaf
print = press a shape on to paper`,`
Which colours are good for autumn?|Red, orange and brown|Blue and purple|Black and white|Look at the leaves.
What is on top in a rubbing?|The paper|The leaf|The table|The crayon goes over it.
Which part of the crayon do you use?|The side|The tip|The paper|It shows the bumps.`),
a('Fireworks!','Bright on dark.','fireworks',`
makes a good firework picture|chalk on black paper, splatter of bright paint, glitter lines|Bright shows up on dark.
is hard to see on black paper|a black crayon, a dark blue pen, a brown pencil|Dark on dark does not show.`,`
bright = full of light
wax resist = paint runs off wax crayon
splatter = flick paint off a brush`,`
What do you paint over wax crayon?|Thin watery paint|Glue|Nothing|The wax keeps it off.
What shape does a rocket make when it bursts?|Lines out from the middle|A square|A straight wall|Like a flower.`),
a('Make with clay','Roll, pinch, press.','amphora',null,`
clay = soft earth you can shape
pinch pot = a bowl made with finger and thumb
coil = a long thin roll of clay
slip = wet clay used as glue
kiln = a very hot oven for clay`,`
How do you start a pinch pot?|Push your thumb into a ball|Cut it in two|Paint it|Then turn and pinch.
How do you make a snake shape?|Roll it with flat hands|Pinch it|Stamp on it|Back and forth.
How do you make a pattern in clay?|Press things into it|Blow on it|Read to it|A shell or a fork works.
What happens when clay dries?|It gets hard|It melts|It turns blue|Then you can paint it.`),
a('Collage','Cut, tear, stick.','scissors',`
is good for a collage|coloured paper, bits of cloth, old magazines, buttons|You can stick it down.
is no good for a collage|soup, a puddle, a live snail|It will not stick.`,`
collage = a picture made by sticking things
overlap = one bit goes over the next
tear = rip with your fingers`,`
Which artist cut big paper shapes?|Henri Matisse|Guy Fawkes|Mozart|He made The Snail.
What do you do before you glue?|Try where it looks best|Close your eyes|Paint your hands|Move the bits about.
Torn paper has an edge that is...|rough|straight|sharp|Cut paper has a neat edge.`),
a('Van Gogh','He painted stars, sunflowers and his own room.','sunflower',null,`
Vincent van Gogh = painted The Starry Night
Sunflowers = his painting of yellow flowers
swirl = a line that goes round and round
thick paint = you can see each brush mark`,`
Which colour did he use a lot?|Yellow|Pink|White only|He loved the sun.
What is in The Starry Night?|A swirly sky|A dog|A train|The stars seem to move.
Where was he born?|The Netherlands|Wales|China|Then he lived in France.
How many paintings did he sell when he was alive?|Very few|Thousands|All of them|Now they cost millions.`),
a('Warm and cold colours','Fire is warm. Ice is cold.','fire',`
is a warm colour|red, orange, yellow|Think of fire and the sun.
is a cold colour|blue, icy green, silver grey|Think of ice and the sea.`,`
warm = like fire
cold = like ice
mood = how a picture makes you feel`,`
Which colours for a snow picture?|Blue and white|Red and orange|Brown|They look cold.
Which colours for a hot desert?|Orange and yellow|Blue and grey|Purple|They look hot.
How may a picture all in blue feel?|Calm or sad|Very hot|Funny|Picasso painted in blue when he was sad.`),
a('Winter pictures','Snow, stars and patterns.','snowflake',`
could be in a winter picture|a snowman, a bare tree, a robin|It fits winter.
could be in a summer picture|a sandcastle, an ice lolly, a sunflower|It fits summer.`,`
symmetry = both halves match
fold = bend paper over
snowflake = has six points`,`
How do you make a paper snowflake?|Fold it and cut bits out|Paint it red|Roll it in a ball|Then open it up.
How many points does a real snowflake have?|6|4|3|Count them next time it snows.
What makes snow look bright?|A dark sky behind it|More white behind it|Nothing|Light shows on dark.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
a('Patterns all around','A pattern repeats.','mosque',`
has a pattern|a zebra, a chess board, a brick wall, a striped sock|A part repeats.
has no pattern|a glass of milk, a clear blue sky, a plain white plate|Nothing repeats.`,`
pattern = something that repeats
stripe = a long line of colour
spot = a small round mark`,`
Which animal has stripes?|A tiger|A cow|A sheep|Orange and black.
Which animal has spots?|A leopard|A zebra|A bear|They help it hide.
Spot, stripe, spot, stripe. What is next?|Spot|Stripe|Star|It starts again.`),
a('Potato prints','Dip, press, lift.','potato',`
makes a good print|half a potato, a sponge shape, a leaf, a cork|You can dip it and press it.
does not make a good print|a puddle, jelly, a bubble|It will not hold its shape.`,`
stamp = press a shape again and again
ink = colour for printing
dab = press lightly`,`
Too much paint makes the print...|smudgy|clear|invisible|Dab off the extra.
How do you lift a stamp?|Straight up|Drag it|Shake it|So it does not smudge.
Your stamp says b. What does the print say?|d|b|p|A print is the other way round.`),
a('Shapes in art: Kandinsky','Circles inside circles.','bullseye',null,`
Kandinsky = painted circles in squares
abstract = art that is not a picture of a real thing
circle = round, with no corners
ring = a circle with a gap in the middle`,`
What did Kandinsky listen to as he painted?|Music|A lion|Nothing|Each colour was like a sound to him.
How do you fill a square with rings?|Start small in the middle|Start at one side|Use no colour|Then go bigger and bigger.
Which shape has no corners?|A circle|A square|A star|It is round.
What is an abstract picture of?|Shapes and colours|A cat|A house|You can say what you see in it.`),
a('Texture','How it looks or feels to touch.','yarn',`
feels rough|sandpaper, a brick, tree bark|It is bumpy.
feels smooth|silk, glass, a pebble from a river|It is even.
feels fluffy|cotton wool, a chick, a feather|It is light and soft.`,`
texture = how a thing feels
bumpy = not flat
fluffy = light and soft`,`
How do you paint grass?|Quick short strokes up|One big dot|A flat square|Each stroke is a blade.
What can you add to paint to make it rough?|Sand|Water|Air|Then it feels gritty.
What is good for a fluffy cloud in a collage?|Cotton wool|Foil|Sticks|It is soft and white.`),
a('Draw what you see','Look, look, then draw.','eyes',`
helps you draw well|look many times, start with big shapes, draw lightly first|You see more each time.
does not help you draw well|never look, rush, press very hard at once|It is hard to change.`,`
sketch = a quick light drawing
shape = circle, square or triangle
detail = a small part
still life = a picture of things that do not move`,`
What shape is a cup from the side?|Like a rectangle|A star|A heart|Then add the handle.
What do you draw first on a bike?|Two circles|The bell|The spokes|Big shapes first.`),
a('Weaving','Over, under, over, under.','thread',null,`
weave = go over and under with thread
loom = a frame for weaving
thread = a long thin string
ribbon = a long flat strip`,`
Over, under, over. What is next?|Under|Over|Stop|It goes in turn.
Which animal weaves a web?|A spider|A cat|A hen|It is made of silk.
Which of these is woven?|A basket|A cup|A window|Strips go over and under.
The next row must start...|the other way: under|the same: over|with glue|Then it holds together.`),
a('Paint to music','Fast music, fast lines.','musical-notes',`
fits loud fast music|zigzags, big splashes, bright red|It has a lot of energy.
fits soft slow music|long wavy lines, pale blue, gentle dots|It is calm.`,`
mood = how something makes you feel
calm = quiet and still
lively = full of energy`,`
The music stops. What do you do?|Lift your brush|Paint faster|Sing|Listen and wait.
Is there a right answer in this kind of art?|No|Yes|Only one|It is how you hear it.`),
a('Animal art','Look at the shape, fur and eyes.','lion',null,`
Henri Rousseau = painted a tiger in a jungle
Franz Marc = painted blue horses
sculpture = art you can walk round
mask = covers a face
fur = draw it with short lines`,`
Did Rousseau ever go to a jungle?|No|Yes, each year|He lived there|He went to the zoo and gardens in Paris.
Are horses really blue?|No, but art can be any colour|Yes|Only at night|The artist can choose.
How do you show fur?|Many short lines|One long line|A circle|Go the way the fur grows.
What shape is good to start a cat’s head?|A circle|A star|A long line|Then add ears.`),
a('Seaside art: Monet and the sea','Little dabs of colour.','sailboat',null,`
Claude Monet = painted water and gardens
water lilies = flowers he painted many times
dab = a small touch of paint
reflection = what you see in the water`,`
Where did Monet like to paint?|Outside|In a cave|On the Moon|He looked at the light.
Look at a Monet close up. What do you see?|Dabs of paint|Sharp lines|Words|Step back to see the pond.
What colours could the sea be?|Blue, green and grey|Only blue|Only red|It changes with the sky.
What do you see upside down in a lake?|A reflection|A shadow puppet|Snow|Like a mirror.`),
a('Things for a card','For someone you love.','love-letter',`
could be on a card for Mum|a heart, a flower, a kind word|It shows love.
would be odd on a card for Mum|a shopping list, a bin, a maths test|It does not show love.`,`
fold = bend in the middle
border = a pattern round the edge
message = the words you write`,`
How do you make a card stand up?|Fold it|Wet it|Roll it|It has a front and a back.
How do you make a neat heart?|Fold paper and cut half a heart|Tear it fast|Draw a square|Both sides match.
Where does To Mum go?|Inside, at the top|On the back|Nowhere|Start with who it is for.`),
a('Spring flowers','Look at the petals.','tulip',`
is a spring flower to paint|a daffodil, a tulip, a bluebell|It comes in spring.
is part of a flower|a petal, a stem, a leaf|Draw it one by one.`,`
petal = a bright part of a flower
stem = the long green part
Georgia O’Keeffe = painted huge flowers`,`
Why did O’Keeffe paint flowers so big?|So people would look|She had big brushes|To hide a wall|She wanted us to see them well.
What colour is a daffodil?|Yellow|Blue|Black|Some have an orange middle.
What do you paint first?|The petals or the stem|The frame|The bee|Then add small parts.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
a('Make a sculpture','Art you can walk round.','moai',`
is a sculpture|a stone lion, a snowman, a statue of a queen|You can see it from all sides.
is a flat picture|a photo, a painting, a poster|You see it from the front.`,`
sculpture = art you can walk round
statue = a sculpture of a person or animal
junk model = made from old boxes`,`
Which can you use for a junk model?|Boxes and tubes|Soup|Water|Tape them together.
How do you stop it falling over?|Make the bottom wide|Make the top heavy|Use one leg|A wide base is steady.
Who made big statues with holes in them?|Henry Moore and Barbara Hepworth|Monet|Mozart|You can look through them.`),
a('Nature art: Andy Goldsworthy','Leaves, stones, sticks and ice.','rock',`
could you use for nature art|pebbles, twigs, petals that have fallen, pine cones|You find it outside.
could you not use for nature art|plastic, a wire, a biro|People made it.`,`
Andy Goldsworthy = makes art outside
arrange = put in a nice order
photo = he takes one before the art is gone`,`
What happens to his ice art?|It melts|It grows|It sings|That is why he takes a photo.
May you pick flowers from a park?|No, use fallen ones|Yes, all|Only red ones|Leave them for bees.
What shapes does he often make?|Circles and lines|Cars|Words only|You can too.`),
a('Buildings in art','Squares, arches, domes.','houses',`
is part of a building|a roof, a window, a door, a chimney|You can draw it as a shape.
is part of a tree|a trunk, a branch, a twig|It grows.`,`
arch = a curved top
dome = a round roof
skyline = the shape of a city against the sky
Hundertwasser = made bright wavy buildings`,`
What shape is most roofs from the front?|A triangle|A circle|A star|It lets the rain run off.
How do you show a house is far away?|Draw it small|Draw it big|Draw it red|Far things look small.`),
a('Near and far','Big is near. Small is far.','national-park',null,`
background = the part at the back
foreground = the part at the front
horizon = where the sky meets the land
landscape = a picture of land
near = close to you`,`
Which tree looks bigger?|The near one|The far one|The same|Far things look small.
Where does the sky go?|At the top|At the bottom|In the middle only|It comes down to the horizon.
Is there a white gap between the sky and land?|No|Yes|Only in winter|They meet at the horizon.
Which way up is best for a landscape?|Longer side to side|Longer up and down|Round|Land is wide.`),
a('Dots! Yayoi Kusama','Dots on walls, dots on pumpkins.','jack-o-lantern',null,`
Yayoi Kusama = covers things with dots
Georges Seurat = made pictures from tiny dots
pointillism = painting with dots
pumpkin = Kusama’s famous yellow sculpture`,`
Where is Kusama from?|Japan|France|Wales|She still made art after she was 90.
Blue dots next to yellow dots look, from far...|green|red|black|Your eye mixes them.
What can you use to make dots?|A cotton bud|A roller|A sponge ball as big as you|Dip and dab.
Close up to a Seurat, what do you see?|Dots|Lines|Letters|Step back to see the people.`),
a('Art from Africa and Australia','Bold shapes, dots and lines.','world-map',`
could you see in a bark painting from Australia|dots, animal tracks, lines for rivers|It tells a story of the land.
could you see on Kente cloth from Ghana|bright woven strips, gold and green blocks, zigzags|Each colour has a meaning.`,`
Aboriginal art = art of the first people of Australia
Kente = bright woven cloth from Ghana
mask = made for dances and stories
Esther Mahlangu = paints bright shapes on houses and cars`,`
How old is some rock art in Australia?|Tens of thousands of years|Ten years|One year|It is some of the oldest in the world.
In Kente cloth, what does gold stand for?|Wealth|Rain|Sleep|Kings wore it.`),
a('Paper craft','Fold, curl, cut, pop up.','scroll',null,`
origami = Japanese paper folding
curl = wind paper round a pencil
pop-up = jumps up when you open it
crane = a bird often made from paper
fringe = many small cuts along an edge`,`
Do you need glue for origami?|No, only folds|Yes, a lot|Only blue glue|It is all in the folds.
How do you make a paper spring?|Fold two strips over each other|Wet it|Roll it flat|Over and over.
How do you hold scissors safely?|Thumb on top, blades shut when you walk|By the open blades|With your teeth|Pass them handle first.
What shape do you start with for most origami?|A square|A circle|A star|All sides are the same.`),
a('Portraits by famous artists','Real or strange?','framed-picture',null,`
Picasso = moved eyes and noses about
Frida Kahlo = painted herself with flowers and monkeys
Leonardo da Vinci = painted the Mona Lisa
Arcimboldo = made faces from fruit
profile = a face from the side`,`
How many eyes do you see from the side?|1|2|3|Picasso still painted two!
What could be a nose in a fruit face?|A pear|A grape|A pea|It has a good shape.
Where was Frida from?|Mexico|England|India|She loved bright clothes.
What does a portrait show?|A person|A bowl|A hill|It can show how they feel.`),
a('Under the sea picture','Wash of blue, then fish.','tropical-fish',`
could be in an undersea picture|a starfish, coral, a jellyfish, an octopus|It lives in the sea.
does not fit in an undersea picture|a tractor, a camel, a kite|It is on land or in the sky.`,`
wash = thin watery paint all over
layer = one on top of the next
shiny = foil makes good fish scales`,`
What do you do first?|Paint the water|Add the fish|Write your name|Let it dry, then add more.
What happens if you add fish while it is wet?|It smudges|It swims|Nothing|Wait until it dries.
What is good for wavy seaweed?|Green tissue paper|A brick|A coin|Twist it.`),
a('Look at art and talk','I see, I think, I feel.','speech-balloon',`
is a good thing to say about art|I like the bright colours, it makes me feel calm, the lines look fast|It tells what you see or feel.
is not a kind thing to say about art|that is rubbish, mine is best, ha ha|It can hurt.`,`
gallery = a place to see art
artist = a person who makes art
opinion = what you think`,`
May you touch paintings in a gallery?|No|Yes|Only wet ones|Your fingers can harm them.
Do we all like the same art?|No|Yes|Only in school|That is fine.
What is a good question to ask?|How did you make it?|Is it over?|Where is my lunch?|Artists love to tell.`),
a('Our art show','Choose your best work.','sparkles',`
helps an art show|a label with your name, a clear space round each picture, a friendly smile|It helps people look.
spoils an art show|sticky hands, running, pictures on the floor|It harms the art.`,`
display = put up for people to see
frame = goes round a picture
label = tells the name of the art`,`
What goes on a label?|Your name and the title|Your shoe size|The time|People know who made it.
How do you choose what to show?|Pick what you are proud of|Pick the smallest|Close your eyes|Tell why you like it.
How can you make it better next time?|Practise|Stop|Copy it all|Artists do it all their lives.`),
a('Stained glass and light','Light shines through colour.','church',`
lets light through|tissue paper, clear plastic, coloured glass|You can see light on the other side.
blocks light|thick card, a brick, wood|It makes a shadow.`,`
stained glass = coloured glass in a window
outline = the line round a shape
glow = shine softly`,`
Where do you often see stained glass?|In a church|In a tent|In a bus|It tells a story in pictures.
What colour are the lines between the glass?|Black or dark|Pink|White|They are made of lead.
How do you make a window picture?|Black card frame with tissue behind|Paint a brick|Fold a sock|Put it on a sunny window.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].art.days=1;

COURSE[1].dt=[
/* ---- autumn term ---- */
d('Design, make, test','Think of an idea, make it, see if it works.','light-bulb',`
is something you do when you design|draw your idea, think who it is for, pick your colours|It comes before you make it.
is something you do when you make|cut, stick, join, fold|You use tools and materials.`,`
design = plan what to make
make = put it together
product = a thing that is made
user = the person it is for`,`
What do you do first?|Design|Test|Tidy|Know what you want to make.
What do you do last?|Test it and make it better|Think of an idea|Draw it|See if it does its job.`),
d('Who is it for?','A baby cup is not like a mug.','baby-bottle',`
is made for a baby|a bib, a rattle, a cup with a lid|It is safe and easy.
is made for a builder|a hard hat, steel boots, a tool belt|It helps with the job.`,`
purpose = what a thing is for
safe = will not hurt you
comfy = feels good`,`
Why does a baby cup have a lid?|So it does not spill|To look nice|To be hot|Babies drop things.
Who needs very big buttons on a phone?|A person who cannot see well|A cat|A fast runner|They are easy to find.
What is a chair for?|To sit on|To eat|To wear|That is its purpose.`),
d('Tools and safety','Hold them well. Pass them well.','scissors',`
is a tool|scissors, a hammer, a ruler, a hole punch|It helps you make things.
is a material|card, felt, wood, foil|You make things from it.`,`
cut = use scissors
measure = find how long
punch = make a hole
safety = keeping people from harm`,`
How do you pass scissors?|Handles first|Blades first|Throw them|Hold the closed blades.
Where do your fingers go when you cut?|Away from the blades|Between the blades|In your mouth|Keep them safe.`),
d('Join it together','Glue, tape, staple, tie.','paperclip',`
joins paper|a glue stick, sticky tape, a paper clip, a staple|It holds sheets together.
joins cloth|a needle and thread, a button, a zip|It holds clothes together.`,`
join = put together
glue = sticks things
tape = sticky on one side
split pin = lets a part turn`,`
You want an arm that moves. What do you use?|A split pin|Lots of glue|Two staples|It can turn round.
Your box and tube will not stick. What may help?|Strong tape|Water|A pencil|A glue stick is too weak.`),
d('Moving pictures: sliders','Pull or push to make it move.','left-right-arrow',null,`
slider = a strip that goes side to side or up and down
slot = a thin hole for the strip
push = move it away from you
pull = move it to you
mechanism = the parts that make it move`,`
You want a car to drive along. What do you make?|A slider|A lid|A hinge|It goes side to side.
The slider falls out. What can you add?|A stop at the end|More paint|A hole|It cannot slip through.
The slot is too small. What happens?|The strip gets stuck|It flies|It sings|Make it a bit wider.
Which could go up on a slider?|A rocket|A road|A table|Pull it up to blast off!`),
d('Moving pictures: levers','Push one end, the other end moves.','wrench',null,`
lever = a stiff bar that turns on a point
pivot = the point it turns on
wheel = a round part that spins
flap = lift it to see under
stiff = does not bend easily`,`
What is at the pivot?|A split pin|Glue|Tape|It lets the lever turn.
Which playground toy is a lever?|A see-saw|A slide|A sandpit|One end goes up, one goes down.
Card or tissue for a lever?|Card|Tissue|Wool|It must be stiff.
You want a dog to wag its tail. What do you use?|A lever|A box|A stamp|Move the end up and down.`),
d('Make a moving card','Plan it, make it, try it.','party-popper',`
makes a moving card better|neat cuts, a strong strip, a part that moves smoothly|It works well.
makes a moving card worse|glue in the slot, a floppy strip, a hole that is too small|It gets stuck.`,`
test = see if it works
neat = tidy and careful
fix = make it right`,`
Glue went in the slot. What happens?|It will not move|It moves faster|It glows|Keep glue away from moving parts.
What do you say to a friend about their card?|One good thing and one idea|Nothing|It is bad|That helps them.
Which part should be hidden?|The strip at the back|The picture|The name|People only see the picture move.`),
d('Fruit and vegetables','Which is which?','red-apple',`
is a fruit|a banana, a strawberry, a kiwi, a melon|It is sweet and has seeds.
is a vegetable|a carrot, a potato, broccoli, an onion|It is a root, a stem or a flower.`,`
peel = the skin of a fruit
juicy = full of juice
crunchy = makes a noise when you bite
ripe = ready to eat`,`
How many portions a day?|At least 5|1|50|Fruit and vegetables keep you well.
Which one do you peel with your hands?|A banana|A potato|An apple|Start at the top.`),
d('Make a fruit salad','Wash, peel, cut, mix.','strawberry',`
do you do before you cook|wash your hands, tie back your hair, put on an apron|It keeps food clean.
do you do after you cook|wash up, wipe the table, put things away|It leaves the kitchen clean.`,`
wash = make clean with water
slice = cut a thin flat bit
bridge hold = a safe way to hold food as you cut
claw grip = tuck your finger tips in`,`
Why do you wash fruit?|To get dirt off|To make it hot|To dye it|It may have been on the ground.
Who should be with you when you use a knife?|A grown-up|Nobody|A baby|They keep you safe.`),
d('Taste and tell','Sweet, sour, crunchy, soft.','beverage-box',`
is sweet|honey, a ripe mango, jam|It has sugar in it.
is sour|a lemon, a lime, vinegar|It makes you pull a face.`,`
taste = what your tongue tells you
smell = what your nose tells you
favourite = the one you like best`,`
How many tastes should you try before you choose?|A few|None|One hundred|Then pick the best.
Nut allergy means nuts...|make that person ill|are tasty|are fruit|Always ask first.
Your salad is too sour. What can you add?|A sweet fruit|More lemon|Salt|A banana may help.`),
d('Pack a healthy lunch','A bit of each kind.','bento-box',`
is a healthy lunch thing|a cheese sandwich, carrot sticks, a pot of plain yoghurt|It gives you what you need.
is a now-and-then treat|a big bag of sweets, fizzy pop, a giant cake|It has a lot of sugar.`,`
healthy = good for your body
energy = you get it from food
treat = something nice now and then`,`
Which drink is best for each day?|Water or milk|Fizzy pop|Coffee|They are kind to teeth.
How do you keep lunch cool?|An ice pack|A hot water bottle|The sun|Cool food stays safe.
What keeps the sandwich from drying out?|A lunch box|The wind|A plate|Shut the lid.`),
d('Christmas makes','Paper chains and stars.','christmas-tree',`
could hang on a tree|a paper star, a small bauble, a felt bell|It is light.
is too heavy to hang on a tree|a brick, a frying pan, a big book|The twig would bend.`,`
chain = rings joined in a row
loop = hang it with this
decorate = make it look nice`,`
How do you start a paper chain?|Make one ring|Cut a star|Paint a ball|Then put the next strip through it.
Red ring, green ring, red ring. What is next?|Green|Red|Blue|It is a pattern.
What makes it shiny?|Foil|Mud|Wool|It reflects light.`),
d('Will it last?','Pick the best stuff for the job.','umbrella',`
would you pick for a rain hat|plastic, rubber, waxed cloth|It keeps water out.
would you not pick for a rain hat|tissue paper, kitchen roll, cotton wool|It soaks up water.`,`
waterproof = keeps water out
strong = does not break
light = easy to lift`,`
Which is best for a kite?|Thin plastic|Brick|Thick wood|It must be light.
Which is best for a bridge?|Steel|Paper|Butter|It must be strong.
Why is a pillow not made of wood?|It would be hard|It would float|It would be blue|It must be soft.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
d('Homes and buildings','Walls, roof, doors, windows.','house-with-garden',`
is part of a house|a wall, a roof, a door, a chimney|It helps to make a home.
is part of a car|a wheel, a boot, a windscreen|It helps you drive.`,`
wall = holds up the roof
roof = keeps out rain
structure = something built to stand up
brick = a block used to build walls`,`
Why do many roofs slope?|So rain runs off|To slide on|To look odd|Water would sit on a flat roof.
Which house did the wolf not blow down?|Brick|Straw|Sticks|It was the strongest.`),
d('Strong and steady','A wide bottom does not fall.','building-construction',`
is steady|a table with four legs, a pyramid, a wide low box|It has a wide base.
falls over with ease|a pencil on its end, a tall thin tower, a ladder on its own|Its base is small.`,`
base = the bottom part
steady = does not wobble
topple = fall over
tower = tall and thin building`,`
How can you make a tower steady?|Make the base wider|Make the top bigger|Take out the base|Big at the bottom, small at the top.
Why do bricks overlap in a wall?|It makes the wall strong|It looks fun|It is cheap|The joins do not line up.`),
d('Fold it to make it strong','Paper can hold a book!','scroll',null,`
fold = bend over
tube = paper rolled up
zigzag = folded like a fan
corner = where two sides meet
layer = one on top of the next`,`
Which paper can hold up a book?|Paper rolled in tubes|A flat sheet on its edge|Wet paper|Tubes are strong.
How do you make a paper bridge strong?|Fold it like a fan|Wet it|Cut holes|The folds hold it up.
What is inside thick cardboard?|A wavy layer|Air only|Sand|It makes it strong and light.
Which shape is very strong?|A triangle|A long thin line|A circle of string|You see it in bridges.`),
d('Make a house from a box','Doors that open, windows to see in.','houses',`
could be a wall|a cereal box, thick card, a plank|It can stand up.
could be a window|clear plastic, a cut-out hole, cling film|You can see through it.`,`
hinge = lets a door open and shut
flat = with no bumps
cut out = make a hole in it`,`
How do you make a door that opens?|Cut three sides and fold the last|Cut all four sides|Draw it|The fold is the hinge.
Paint will not stick to a shiny box. What can you do?|Turn the box inside out|Use more water|Give up|The inside is dull.
What do you stick on for grass?|Green paper|Foil|A coin|Think of colour.`),
d('A chair for Baby Bear','It must be just right.','bear',`
makes a chair strong|thick legs, a wide seat, tight joins|It can hold a bear.
makes a chair weak|thin paper legs, loose tape, a leg missing|It will fall.`,`
seat = the part you sit on
leg = holds the seat up
size = big, middle or small`,`
Which chair was too hard?|Father Bear’s|Baby Bear’s|Mother Bear’s|Baby Bear’s was just right.
How do you test your chair?|Sit a teddy on it|Paint it|Look at it|Does it hold?
It wobbles. What do you check?|Are the legs the same length?|Is it red?|Is it lunch?|One may be short.`),
d('Cloth and clothes','Cotton, wool, silk, denim.','t-shirt',`
is made from cloth|a T-shirt, a curtain, a sock, a flag|It is soft and bends.
is not made from cloth|a plate, a key, a window|It is hard.`,`
fabric = another word for cloth
wool = comes from sheep
cotton = comes from a plant
denim = jeans are made of it`,`
Which is best on a cold day?|A wool jumper|A cotton vest|A paper hat|Wool keeps you warm.
Why are socks stretchy?|To fit your feet|To float|To shine|They pull on and stay up.`),
d('First stitches','In and out, up and down.','sewing-needle',null,`
needle = thin, with a hole for thread
thread = the string you sew with
knot = stops the thread coming out
running stitch = goes in and out in a line
eye = the hole in a needle`,`
What do you do at the end of the thread?|Tie a knot|Cut it off|Paint it|It cannot slip out.
Where does the needle go when you rest?|In a pin cushion|On the floor|In your mouth|So nobody gets hurt.
Your thread is in a tangle. Why?|It was too long|It was red|It was new|Use a piece as long as your arm.
How do the stitches look in a running stitch?|Like dashes|Like dots in a ring|Like stars|In, out, in, out.`),
d('Make a puppet','Felt, glue, thread and eyes.','teddy-bear',`
is part of a hand puppet|a body, two ears, button eyes, a smile|It makes a character.
is a tool for a puppet|scissors, a needle, a paper pattern|It helps you make it.`,`
template = a shape you draw round
felt = a soft cloth that does not fray
pin = holds cloth for a short time`,`
Why do you draw round a template?|So both sides are the same|To go slow|To waste cloth|Front and back must match.
Your hand does not fit. What went wrong?|The template was too small|Too much hair|Wrong colour|Leave space round your hand.
Where do you not sew?|The bottom, for your hand|The top|The sides|Your hand must go in.`),
d('Wheels','Round things that roll.','wheel',`
has wheels|a scooter, a pram, a shopping trolley, a skateboard|It rolls.
has no wheels|a sled, a rowing boat, a kite|It slides, floats or flies.`,`
wheel = round and it turns
axle = the rod in the middle of a wheel
roll = turn over and over`,`
Which shape rolls best?|A circle|A square|A triangle|It has no corners.
How many wheels on a tricycle?|3|2|4|Tri means three.
What did people do before wheels?|Drag or carry things|Drive|Fly|It was hard work.`),
d('Make a car','Box, axles, wheels, go!','automobile',`
could be a wheel|a bottle top, a card circle, an old CD|It is round.
could be an axle|a wooden stick, a straw with a stick in it, a pencil|It is long and thin.`,`
body = the main part of the car
chassis = the bottom that holds the wheels
spin = turn round fast`,`
The wheels will not turn. Why?|They are glued to the box|They are round|They are blue|Let the axle spin.
The car goes round in a circle. Why?|The axles are not straight|It is dizzy|It is new|Line them up.
Whose car goes furthest? How do you test?|Same ramp for all|Push one harder|Pick by colour|Then it is fair.`),
d('Bread and sandwiches','Food from round the world.','sandwich',`
is a kind of bread|a pitta, a naan, a bagel, a baguette|It is made from flour.
is a filling|cheese, cucumber, egg, ham|It goes inside.`,`
flour = made from wheat
dough = flour and water before it is baked
spread = put on with a knife
filling = what goes inside`,`
What makes bread rise?|Yeast|Salt|Butter|It makes tiny bubbles.
What do you use to spread butter?|A blunt knife|A fork|A whisk|Spread it to the edge.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
d('Playground design','Swing, slide, climb.','playground-slide',`
is in a playground|a swing, a slide, a see-saw, a climbing frame|You play on it.
is in a kitchen|an oven, a sink, a fridge|You cook with it.`,`
frame = holds a swing up
rope = you can climb it
ladder = you go up it, step by step
soft floor = keeps you safe if you fall`,`
Why is the ground soft?|So a fall hurts less|To grow food|To be wet|It is safe.
What shape is the side of a swing frame?|A triangle|A circle|A star|It is steady.`),
d('Make a model playground','Straws, card, string.','link',`
could be a slide|a strip of shiny card, half a tube, a plastic lid cut in two|It is smooth.
could be a frame for a swing|straws, lolly sticks, pipe cleaners|It is stiff and thin.`,`
model = a small one of a big thing
scale = small, but the same shape
string = good for a swing`,`
How do you test a model slide?|Roll a small toy down|Paint it|Fold it|Does it get to the end?
The swing frame falls over. What do you do?|Make the feet wider|Add a heavy top|Use one leg|A wide base is steady.
Why make a model first?|To see if the idea works|To be slow|To waste card|It is cheap to change.`),
d('Kites','Light, strong and wide.','kite',`
is good for a kite|thin plastic, light sticks, a long tail|The wind can lift it.
is bad for a kite|a brick, heavy wood, a hole in the middle|It will not fly.`,`
tail = keeps a kite steady
wind = lifts a kite up
string = you hold on to it`,`
What shape are many kites?|Diamond|Cube|Ball|It has four sides.
Where is it safe to fly?|In an open field|By power lines|On a road|There is nothing to hit.
The kite spins round. What may help?|A longer tail|No tail|A brick|It keeps it steady.`),
d('Boats that float','Wide, hollow and dry.','canoe',`
is good for a model boat|a plastic tub, foil, a cork|It floats.
is bad for a model boat|a stone, tissue paper, a sugar lump|It sinks or falls apart.`,`
hull = the body of a boat
sail = catches the wind
hollow = with space inside
cargo = things a boat carries`,`
How do you test your boat?|See how many coins it can hold|Paint it|Name it|Add one at a time.
It tips to one side. What do you do?|Put the load in the middle|Put more on that side|Shake it|Keep it level.`),
d('Food from a garden','Grow it, pick it, eat it.','carrot',`
grows under the ground|a potato, a carrot, an onion|You pull or dig it up.
grows above the ground|a pea, a tomato, a strawberry, a lettuce|You pick it.`,`
grow = get bigger
pick = take it off the plant
soil = plants grow in it
salad = cold vegetables mixed up`,`
Which is quick to grow?|Cress|An apple tree|A coconut|It takes about a week.
When is a tomato ripe?|When it is red|When it is green|When it is tiny|It is sweet then.`),
d('Make a dip and dippers','Chop, mash, stir.','bowl-with-spoon',`
is good to dip|carrot sticks, cucumber, pitta strips, pepper|It is crunchy or firm.
is a dip|houmous, yoghurt with mint, tomato salsa|It is soft.`,`
mash = squash with a fork
stir = mix with a spoon
grate = rub to make thin bits
chop = cut in bits`,`
What is houmous made from?|Chickpeas|Fish|Milk|They are mashed up.
What do you use to mash an avocado?|A fork|A ruler|A cup|Press down.`),
d('Packaging','Boxes keep things safe.','package',`
is good to pack an egg|a card egg box, bubble wrap, cotton wool|It is soft or fits round it.
is bad to pack an egg|a tin of nails, a thin bag, nothing at all|It will crack.`,`
package = what a thing is wrapped in
label = tells what is inside
fragile = breaks easily`,`
What does an arrow sign on a box say?|This way up|Go left|Eat me|So it does not spill.
How do you find how a box is made?|Open it out flat|Shake it|Burn it|You see its shape: a net.
How can you be kind to the Earth?|Use less plastic|Use more plastic|Wrap it ten times|Card can be recycled.`),
d('Turn it and wind it up','A handle makes it turn.','gear',null,`
winder = turn it to pull string
handle = the part you hold
crane = lifts heavy things
well = has a bucket on a rope
reel = holds thread or string`,`
You turn the winder. What does the string do?|It winds up|It melts|It grows|The bucket comes up.
Which nursery rhyme spider goes up a spout?|Incy Wincy|Miss Muffet|Jack|You can make one with a winder.
What do you use as a reel in a model?|A cotton reel or tube|A plate|A brick|It is round.
You turn it the other way. The bucket goes...|down|up|sideways|The string lets out.`),
d('Better and better: fix it','A test shows what to change.','hammer-and-wrench',`
is a way to make it better|use stronger glue, add a leg, cut it neater|It fixes a problem.
is no help to make it better|hide it, say it is fine, blame the glue|The problem is still there.`,`
improve = make better
problem = what went wrong
idea = a thought of what to do`,`
Your bag broke. The handle came off. What do you do?|Sew it on more strongly|Use less thread|Buy sweets|Fix what broke.
Who can tell you how to make it better?|The person who uses it|A stone|Nobody|Ask what they think.
Is it bad if it does not work first time?|No, we learn from it|Yes|Always|All makers have to try again.`),
d('Great makers','They saw a problem and solved it.','trophy',null,`
James Dyson = made a new kind of vacuum cleaner
Isambard Brunel = built bridges, ships and railways
Margaret Knight = made a machine for flat-bottom paper bags
Ole Christiansen = started Lego
engineer = solves problems by making things`,`
How many tries did Dyson make?|Over 5,000|1|10|He did not give up!
What did the first Lego toys come in?|Wood|Glass|Gold|Plastic bricks came later.
Why is a flat bottom good for a bag?|It can stand up|It can fly|It is round|You can fill it with ease.
What did Brunel build in Bristol?|A bridge high over a river|A castle|A zoo|You can still cross it.`),
d('My own product','For a real person.','wrapped-gift',`
is a good question for your user|what do you like, what size do you need, when will you use it|It helps you plan.
is no help for your plan|what is the time, do you like rain, who is that|It is not about the product.`,`
user = the person it is for
sketch = a quick drawing
finish = the last neat part`,`
You make a hat for Dad. What do you measure?|His head|His foot|Your hand|It must fit.
You have an hour. What do you do?|Plan the time for each step|Chat|Start ten things|Then you will finish.
How do you know it is good?|He can use it and likes it|It is big|It is red|It does its job.`),
d('Musical makes','Shake it, tap it, pluck it.','drum',`
could be a shaker|a bottle of rice, a tub of beans, a tube of pasta|It rattles when you shake it.
could be a drum|an empty tin, a big pot with a lid, a bucket turned over|You can hit it.`,`
shaker = makes a sound when things rattle inside
pluck = pull a string and let go
elastic band = makes a twang on a box guitar`,`
How do you make a shaker louder?|Use harder beans|Fill it to the top|Use wool|They hit the sides.
A full bottle does not rattle. Why?|There is no room to move|It is sad|It is cold|Fill it only a bit.
A thin elastic band sounds...|higher|lower|the same|A thick one sounds lower.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].dt.days=1;
}
