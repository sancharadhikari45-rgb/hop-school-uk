/* COMPUTING, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('computing',2), {wk:w3,back:b3}=KIT.weeks('computing',3);

COURSE[2].computing=[
/* ---- autumn term ---- */
w2('What is a computer?','A computer follows instructions very fast.','laptop',`
has a computer inside|a tablet, a smart watch, a games console, a cash machine|It can store and follow a program.
has no computer inside|a wooden spoon, a book, a candle, a cushion|It cannot follow a program.`,`
computer = a machine that follows instructions
program = instructions for a computer
device = a machine such as a phone or tablet
technology = tools that people make to help them`,`
Can a computer think like you?|No, it follows instructions|Yes, just like me|Only at night|People tell it what to do.
Which one is a computer you can carry?|A laptop|A fridge|A bus|It folds up and has a battery.
What does a computer need to work?|Power|Water|Food|It needs a battery or a plug.`,'Computers all around us'),
w2('Parts of a computer','Some parts let you put things in. Some show you what comes out.','computer-mouse',`
lets you put information in|a keyboard, a mouse, a microphone, a camera|It is an input.
gives information out|a screen, a printer, a speaker, headphones|It is an output.`,`
screen = the part that shows pictures and words
keyboard = the part with letters to press
mouse = the part you move to point and click
input = what goes into a computer
output = what comes out of a computer`,`
Which part do you use to type?|The keyboard|The screen|The speaker|Press the keys to make words.
What moves when you move the mouse?|The pointer|The keyboard|The plug|It is a small arrow on the screen.
Which part would you use to hear a song?|The speaker|The mouse|The camera|Sound comes out of it.`,'Computers all around us'),
w2('Technology around us','Many things use technology to help us each day.','mobile-phone',`
helps people at home|a washing machine, a microwave, a television, a smart speaker|It makes jobs at home easier.
helps people in the street|traffic lights, a cash machine, a pelican crossing, a bus sign|You find it when you go out.`,`
sensor = a part that notices light, heat or movement
automatic = works by itself
button = you press it to make something happen
remote control = a tool to use a machine from far away`,`
How do shop doors know to open?|A sensor sees you|A person pulls a rope|Magic|A sensor tells the door to open.
What does a barcode tell a till?|What the thing is and its price|Who you are|The time|A laser reads the lines.
How do traffic lights help?|They tell cars when to stop and go|They sell tickets|They clean cars|A program changes the lights in order.`,'Computers all around us'),
w2('Using a mouse and touch screen','Click, double click, drag and scroll.','joystick',`
is something you do with a mouse|click, drag, scroll, point|You move it with your hand.
is something you do with a touch screen|tap, swipe, pinch|You use your fingers on the glass.`,`
click = press the mouse button once
drag = hold the button and move
scroll = move a page up or down
swipe = slide a finger across a screen`,`
How do you move a picture on the screen?|Drag it|Shout at it|Shake the screen|Hold the button down while you move.
What opens many programs?|A double click|A long sleep|A drag to the floor|Two quick clicks.
How should you hold a tablet?|With two hands|By the corner|With your feet|Then you will not drop it.`),
w2('Typing words','Use the space bar between words and Shift for capital letters.','keyboard',null,`
space bar = the long key that makes a gap between words
Shift = the key you hold for a capital letter
Backspace = the key that rubs out the last letter
Enter = the key that starts a new line
cursor = the blinking line that shows where you will type`,`
You typed catt by mistake. Which key helps?|Backspace|Enter|Shift|It takes away the last letter.
How do you type a capital A?|Hold Shift and press A|Press A two times|Press Enter|Let go of Shift after the letter.
You want a new line. Which key?|Enter|Space bar|Backspace|The cursor jumps down.
How do you type a question mark?|Hold Shift and press its key|Press Q|Press Enter|It shares a key with another sign.
Where do your two hands go on the keyboard?|One on each side|Both on the left|On the screen|This makes typing faster.`),
w2('Changing how words look','You can change the size, colour and style of text.','memo',`
changes how words look|bold, italic, a new font, a bigger size|The words stay the same but look different.
changes what the words say|typing a new word, deleting a word, fixing a spelling|The writing itself is new.`,`
font = the style of the letters
bold = thick dark letters
italic = letters that lean over
underline = put a line below the words
undo = take back the last thing you did`,`
Why make a title bigger?|So that people see it first|To save ink|To hide it|Big words catch the eye.
You make a mistake. What can you press?|Undo|Print|Off|It takes you one step back.
What must you do to text before you make it bold?|Select it|Print it|Read it out|The computer must know which words to change.`),
w2('Saving your work','Save often and give your work a good name.','floppy-disk',`
is a good name for a file|Sam’s frog poem, Our trip to the farm, Rocket picture|It tells you what is inside.
is a poor name for a file|asdfgh, aaaa, thing|You will not know what is inside.`,`
save = keep your work for later
open = bring back work you saved
file = a piece of work kept on a computer
folder = a place to keep files together
print = put your work on paper`,`
What happens if you do not save?|Your work can be lost|It saves the world|It gets longer|The computer forgets when it is turned off.
When should you save?|Often|Once a year|Never|Then you lose very little if something goes wrong.
Where can you put all your maths work?|In one folder|In the bin|On the mouse|Folders keep things tidy.`),
w2('What is an algorithm?','An algorithm is a list of steps in the right order.','clipboard',`
is an algorithm|a recipe, steps to brush your teeth, directions to the park|It tells you what to do, in order.
is not an algorithm|a photo, a song tune, a pile of bricks|It has no steps to follow.`,`
algorithm = steps to do a job
step = one thing to do
order = what comes first, next and last
instruction = something that tells you what to do`,`
To make toast, what comes first?|Put bread in the toaster|Eat the toast|Spread the butter|Think it through in your head.
What happens if the steps are in the wrong order?|It may not work|It works better|Nothing at all|You cannot put on shoes before socks.
Which is the clearest step?|Walk 3 steps forward|Go a bit|Move|A number makes it exact.`,'Clear instructions'),
w2('Exact instructions','Computers do just what you say, so say just what you mean.','robot',`
is a clear instruction for a robot|go forward 2 steps, turn right, stop, pick up the red cube|It can mean only one thing.
is an unclear instruction for a robot|go over there, do it nicely, move a bit, be quick|The robot would not know what to do.`,`
exact = just right, with no guessing
command = an instruction for a robot or computer
robot = a machine that can move and do jobs
turn = change the way you face`,`
A robot walks into a wall. Why?|Nobody told it to stop|It is sad|It wants to|It only does what you tell it.
The robot faces north and turns right. Which way does it face now?|East|West|South|A right turn goes the same way as a clock.
Forward 3, then forward 2. How far has it gone?|5 steps|1 step|6 steps|3 + 2 = 5`,'Clear instructions'),
w2('Floor robots','Press the buttons in order, then press Go.','racing-car',`
makes the robot move along|forward, back|It changes the place of the robot.
makes the robot turn on the spot|turn left, turn right|It stays in the same place but faces a new way.
does not move the robot|pause, clear|It stays still.`,`
route = the way to get there
clear = make the robot forget old steps
quarter turn = turn to face the next side
predict = say what you think will happen`,`
Why press Clear before a new route?|It forgets the old steps|It cleans the wheels|It turns off|Old steps would run first.
Forward 2, turn right, forward 1. How many moves is that?|3|2|4|Count each command.
How many right turns bring you back to where you faced?|4|2|3|Four quarter turns make a whole turn.
What should you do before you press Go?|Predict where it will stop|Close your eyes|Pick it up|Then you can check if you were right.`,'Clear instructions'),
w2('Finding bugs','A bug is a mistake in a program. Fixing it is called debugging.','ant',`
is a good way to find a bug|test one step at a time, read each step out loud, act it out|You can see where it goes wrong.
does not help to find a bug|guess wildly, give up, change all the steps at once|You will not know what fixed it.`,`
bug = a mistake in a program
debug = find and fix mistakes
test = try it to see if it works
fix = make it right`,`
Put on shoes, put on socks, go out. What is the bug?|Socks must come before shoes|Go out is wrong|There are too many steps|Check the order.
A robot should go forward 4 but goes forward 3. What do you change?|The number|The robot|The floor|One small change fixes it.
Is it bad to have a bug?|No, all coders have them|Yes, very|Only on Fridays|Finding bugs is part of the job.
What do you do after you fix a bug?|Test it again|Turn it off|Hide it|Make sure it works now.`,'Find the bug'),
w2('Safe online','Keep your name, address and passwords to yourself.','locked',`
is private, so do not share it|your address, your password, your phone number, your school’s name|A stranger could use it to find you.
is fine to share with friends|your favourite colour, a joke, a drawing of a cat|Nobody can find you with it.`,`
private = only for you and people you trust
stranger = a person you do not know
password = a secret word that lets you in
trusted adult = a grown-up who keeps you safe`,`
Somebody you do not know asks where you live. What do you do?|Tell a trusted adult|Tell them|Send a map|Never share your address.
Something on the screen makes you sad. What do you do?|Turn it off and tell an adult|Keep looking|Hide it|It is never your fault.
Who may know your password?|You and your parent or carer|All your friends|A stranger|Even best friends should not know it.`,'Safe and kind online'),
w2('Kind online','Be as kind online as you are face to face.','red-heart',`
is kind online|saying well done, asking before you share a photo, saying sorry|It makes people feel good.
is unkind online|calling names, leaving someone out on purpose, sharing a photo that makes someone sad|It hurts people.`,`
comment = words you write about something online
message = words you send to someone
share = let others see something
bully = a person who is unkind again and again`,`
What should you ask before you post a photo of a friend?|Is this OK with you?|Is it big?|What is for lunch?|It is their picture too.
You get an unkind message. What should you not do?|Send an unkind one back|Tell an adult|Save it to show an adult|It would make things worse.
Can you see how someone feels from a message?|Not always|Yes, always|Only if it is long|You cannot see a face or hear a voice.`,'Safe and kind online'),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Hello, coding','Join blocks to make a character move.','puzzle-piece',`
is a block that makes a character move|move right, jump, turn, glide|You can see it go to a new place.
is a block that makes a character talk or make sound|say hello, play a drum, meow|You see or hear words and sounds.`,`
code = instructions written for a computer
block = one instruction you can drag and join
sprite = a character in a program
run = start a program`,`
What do code blocks do when you join them?|Run in order from the top|Run all mixed up|Fall down|The top block goes first.
What often starts a program?|A green flag|A red cross|A blue moon|Click it and the code runs.
What stops a program?|The red stop sign|The green flag|The mouse mat|Click it to end the program.`),
w2('Putting code in order','This order is called a sequence.','input-numbers',`
is in a sensible order|wake up then get dressed, crack the egg then cook it, wash hands then eat|The first thing must happen first.
is in a silly order|eat then cook, dry then wash, get out of bed then wake up|It cannot work that way round.`,`
sequence = steps that run one after another
first = before all the others
last = after all the others
next = just after this one`,`
Move 2, jump, move 1. What happens second?|It jumps|It moves 2|It moves 1|Read from the start.
Say hello, move 5, say bye. What is the last thing?|It says bye|It says hello|It moves|Look at the end of the sequence.
You swap two blocks. What may happen?|The program does something different|Nothing ever|The screen turns off|Order matters.`),
w2('Events: when this happens','An event starts some code. Click, tap or press a key.','sparkles',`
can start some code|clicking a sprite, pressing a key, tapping the flag, shaking a tablet|It is an event.
is something the code can do next|make the cat jump, play a song, change the colour|It is an action.`,`
event = something that starts code
action = what the code does
key press = when you push a key
when clicked = the block that waits for a click`,`
When the frog is tapped, it jumps. What is the event?|The tap|The jump|The frog|The event comes first.
When the bell is clicked, it rings. What is the action?|It rings|The click|The bell|The action comes after the event.
Nobody clicks. What does the code do?|It waits|It runs|It breaks|An event must happen first.`),
w2('Loops: do it again','A loop repeats steps, so you write less code.','repeat-button',`
is a job with a loop|walking up stairs, skipping with a rope, clapping a beat|You do the same thing again and again.
is a job you do once|blowing out the candles, being born, opening one present|It happens one time.`,`
loop = code that repeats
repeat = do again
forever = never stopping
pattern = something that happens in the same way again`,`
Repeat 3 times: clap. How many claps?|3|1|6|One clap each time.
Repeat 2 times: hop, hop. How many hops?|4|2|3|2 hops, 2 times is 4.
Repeat 4 times: move 1, turn right. What shape does it draw?|A square|A line|A triangle|Four sides and four turns.
Why use a loop?|To write fewer blocks|To make it slower|To make a bug|One loop can do the job of many blocks.`),
w2('Reading code: what will happen?','Think it through in your head before you run it.','magnifying-glass-tilted-left',null,`
predict = say what you think will happen
run = start the program
result = what happens in the end
check = look to see if you were right`,`
Start at 0. Add 2, add 2. What number is it now?|4|2|22|0 + 2 + 2 = 4
Start at 5. Take away 1, three times. What is it now?|2|4|8|5 − 3 = 2
Forward 4, back 1. How far from the start?|3|5|4|4 − 1 = 3
Turn right, turn left. Which way do you face?|The same way as before|Backwards|To the right|They cancel each other out.
Say A, say B, say A. What does it say last?|A|B|Nothing|Read to the end.
Repeat 5 times: add 10. Start at 0. What is it now?|50|15|10|5 lots of 10 is 50.
Turn right, turn right. Which way do you face?|Backwards|The same way|To the left|Two quarter turns make a half turn.`),
w2('Make a story with code','Plan the characters, the place and what happens.','clapper-board',`
is a character for a story|a brave mouse, a sleepy dragon, a pirate, a space cat|It can move and talk in the story.
is a background for a story|a beach, a dark forest, the Moon, a castle|It shows where the story happens.`,`
background = the picture behind the characters
animation = pictures that seem to move
scene = one part of a story
storyboard = small drawings that plan a story`,`
Which part of a story comes first?|The beginning|The end|The middle|Tell us who and where.
How do you show a new place?|Change the background|Change the mouse|Turn off the screen|The picture behind tells us where we are.
Why make a storyboard first?|To plan before you code|To colour in the code|To finish early|A plan makes coding easier.`),
w2('Make a simple game','A game needs a goal, rules and a way to win.','video-game',`
is part of a game|a score, a goal, a level, a timer|It makes the game fun to play.
is not part of a game|a sandwich, a pair of socks, the weather outside|It has nothing to do with the game.`,`
score = the points you have
goal = what you must do to win
rule = what you may and may not do
player = the person who plays`,`
You get 2 points for each star. You catch 5 stars. What is your score?|10|7|5|5 × 2 = 10
The game is too hard. What could you change?|Make things slower|Make it harder|Take away the goal|Ask a friend to test it.
Who should test your game?|Someone who has not seen it|Nobody|A fish|They will find things you missed.`),
w2('Pictures on a computer','Use brushes, shapes, fill and undo.','artist-palette',`
is a drawing tool|a brush, a pencil, a spray can, a line|It makes marks on the screen.
is a way to change a picture|crop, turn, flip, make bigger|It changes a picture you already have.`,`
fill = colour a whole shape at once
eraser = rubs out part of a picture
crop = cut off the edges of a picture
copy = make another one the same
paste = put down the copy you made`,`
The fill tool colours the whole page. Why?|There is a gap in the line|It is broken|It is too red|Close the gap, press undo and try again.
How can you draw a perfect circle?|Use the shape tool|Use the eraser|Draw it fast|The computer makes the shape for you.
What is good about painting on a computer?|You can undo mistakes|It smells nice|It gets your hands wet|You can try many ideas.`),
w2('Taking good photos','Hold still, get close and check the light.','camera',`
makes a photo better|good light, holding still, getting close, a tidy background|You can see the subject clearly.
makes a photo worse|a finger over the lens, shaking hands, standing too far away|You cannot see the subject well.`,`
lens = the glass eye of a camera
focus = make a picture sharp
blurry = not clear
portrait = a photo that is taller than it is wide
landscape = a photo that is wider than it is tall`,`
Your photo is blurry. Why?|The camera moved|The Sun is round|It is too small|Hold it with two hands.
Which way do you hold a camera for a tall tower?|Tall, or portrait|Wide, or landscape|Upside down|The picture should fit the subject.
Where should the light be?|Shining on the subject|Behind the subject|Turned off|If it is behind, the subject looks dark.`),
w2('Making music on a computer','Join sounds to make a pattern.','musical-note',`
is a way to change a sound|make it louder, make it faster, make it higher|The same tune can feel new.
is an instrument sound|a drum, a piano, a flute, a guitar|You choose it to play the notes.`,`
tempo = how fast the music goes
volume = how loud a sound is
beat = the steady pulse of music
record = keep a sound to play again`,`
You want sleepy music. What do you choose?|Slow and quiet|Fast and loud|High and fast|Think about how it makes you feel.
What does a loop do in music?|Plays the same bit again|Stops the song|Makes it quiet|Many songs repeat a beat.
What do you use to record your voice?|A microphone|A printer|A mouse|It is an input.`),
w2('Asking the internet','Use a few good words to search.','globe-with-meridians',`
is a good search|what do owls eat, facts about Mars, how to draw a cat|It says just what you want to know.
is a poor search|stuff, thing, that one, hello please|The computer cannot tell what you want.`,`
internet = computers all over the world joined together
website = pages you can look at
search = look for something
link = something you click to go to another page`,`
Is all you read online true?|No, so check it|Yes|Only if it is long|Look in more than one place.
What does the back arrow do?|Goes to the page before|Turns off the computer|Prints|It takes you one step back.
You are not sure if a page is safe. What do you do?|Ask an adult|Click all of it|Type your name|It is good to ask.`,'Computers all around us'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Counting with a tally','A tally helps you count things as they go by.','clipboard',null,`
data = facts and numbers
tally = lines used for counting
total = how many there are altogether
survey = asking people a question to collect data`,`
How many is one full tally gate?|5|4|10|Four lines and one across.
Two tally gates and 3 lines. How many?|13|8|23|5 + 5 + 3 = 13
One gate and 1 line. How many?|6|2|5|5 + 1 = 6
6 like cats, 4 like dogs. How many were asked?|10|2|6|6 + 4 = 10
What is a good question for a survey?|What is your favourite fruit?|Why?|Bananas|People can give a short answer.
Three gates. How many?|15|3|12|5 + 5 + 5 = 15
Why do we use tallies?|It is quick to count in fives|It is pretty|To rub them out|You do not lose your place.`),
w2('Pictograms','Each picture stands for one or more things.','bar-chart',null,`
pictogram = a chart made of small pictures
key = tells you what each picture stands for
most = the biggest number
least = the smallest number`,`
Each star is 1 child. There are 7 stars. How many children?|7|1|14|Count the stars.
Each apple is 2 children. There are 4 apples. How many children?|8|4|6|4 × 2 = 8
Red has 5, blue has 9. How many more like blue?|4|14|5|9 − 5 = 4
Cats 6, dogs 8, fish 3. Which is least?|Fish|Cats|Dogs|3 is the smallest number.
Each picture is 10 cars. There are 3 pictures. How many cars?|30|13|3|3 × 10 = 30
Each picture is 2 cakes. You see half a picture. How many cakes?|1|2|4|Half of 2 is 1.
What does a computer do well with data?|Makes the chart for you|Eats it|Forgets it|You type the numbers and it draws.`),
w2('Bar charts','The tallest bar shows the most.','bar-chart',null,`
bar chart = a chart with blocks or bars
label = a word that tells you what a bar is
title = the name of the chart
axis = the line at the side or bottom of a chart`,`
Which bar shows the most?|The tallest one|The shortest one|The blue one|Height shows how many.
Bus 6, car 11, walk 8. Which bar is tallest?|Car|Bus|Walk|11 is the biggest number.
Bus 6, car 11, walk 8. How many walk or take the bus?|14|25|2|6 + 8 = 14
What tells you what the chart is about?|The title|The colour|The size of the page|Read it first.
Two bars are the same height. What does that mean?|The numbers are equal|One is wrong|Both are zero|Same height, same number.
Sun 4 days, rain 3 days. How many days in all?|7|1|12|4 + 3 = 7
Why use a chart and not a list?|You can see the answer quickly|It is longer|It hides the numbers|Our eyes can compare bars fast.`),
w2('Sorting with yes or no','Ask a question that has a yes or no answer.','magnifying-glass-tilted-right',`
is a yes or no question|does it have fur, can it fly, is it red|You can answer it with one word.
is not a yes or no question|what colour is it, how many legs does it have, where does it live|It needs a longer answer.`,`
sort = put into groups
group = things that are alike
database = a big list of facts on a computer
branch = one of the ways to go in a tree of questions`,`
Does it have feathers? Which animal goes to yes?|A robin|A dog|A frog|All birds have feathers.
Which question splits a cat and a fish?|Does it have legs?|Is it an animal?|Is it alive?|The answers must be different.
You think of a banana. Is it yellow? Is it a fruit?|Yes and yes|No and yes|No and no|Answer one question at a time.`),
w2('Computers at work','People use computers in many jobs.','health-worker',`
uses a computer to help sick people|a doctor, a nurse, a hospital porter|This person works in a hospital.
uses a computer to help people travel|a pilot, a train driver, a ticket seller|This person works in transport.
uses a computer to make art|an animator, a games artist, a film editor|This person makes pictures or films.`,`
job = work that a person does
engineer = a person who designs and builds things
scan = make a picture of something with a machine
email = a letter sent by computer`,`
How does a shop know what to order?|A computer counts what was sold|A shopkeeper guesses|Birds tell them|The till sends the numbers.
How can a farmer use a drone?|To look at the crops from above|To milk cows|To sing|It saves a long walk.
Who writes programs?|A coder|A baker|A plumber|Coding is a job for all kinds of people.`,'Computers all around us'),
w2('Clear slides and posters','Few words, big pictures, easy to read.','framed-picture',`
makes a slide easy to read|big letters, a clear picture, few words|People can see it from the back of the room.
makes a slide hard to read|tiny letters, yellow words on white, ten fonts at once|People have to work too hard.`,`
slide = one page of a show on a screen
poster = a big sheet that tells people something
title = the name at the top
audience = the people who watch or listen`,`
Yellow writing on white is...|hard to see|very clear|the best|Dark on light is easier to read.
What goes at the top of a poster?|The title|Your address|The page number|It tells people what it is about.
How do you make sure your slides work?|Show them to a friend first|Hide them|Make them longer|A friend may spot mistakes.`),
w2('Time on screens','Take breaks, move about and look far away.','alarm-clock',`
is a good habit with screens|taking a break, sitting up straight, stopping before bed|It keeps your body well.
is a poor habit with screens|playing all night, sitting very close, missing dinner to play|It can make you tired or sore.`,`
break = a short rest
posture = how you sit or stand
balance = the right amount of different things
limit = the most you may have`,`
How far should a screen be from your eyes?|About as far as your arm|Touching your nose|In another room|Hold out your arm to check.
Your eyes feel tired. What helps?|Look at something far away|Look closer|Turn up the light on the screen|Your eyes can rest.
Why stop screens before bed?|Your brain needs to get sleepy|The screen is sleepy|It is the law|Bright light can keep you awake.`,'Safe and kind online'),
w2('Real or not real?','Pictures and videos can be changed.','eyes',`
may be a trick|a photo of a shark on a bus, a video of a talking cat, a cow with wings|It could not happen, so someone changed it.
is likely to be real|a photo of your class, a film of birds eating seeds, a picture of a red bus|It shows a thing that happens.`,`
edit = change a picture or a piece of writing
fake = not real
true = right and real
advert = something that wants you to buy`,`
A message says you have won £1,000. What do you do?|Do not click and tell an adult|Click fast|Send your address|It is most likely a trick.
Why do people make adverts?|To get you to buy|To help you sleep|To teach maths|Think before you believe.
How can you check a fact?|Look in a book or ask an adult|Say it louder|Close your eyes|Use more than one place.`),
w2('Who made it?','If someone else made it, it belongs to them.','books',`
belongs to you|a story you wrote, a photo you took, a game you coded|You made it.
belongs to someone else|a picture from a website, a song by a band, a friend’s poem|Ask before you use it.`,`
owner = the person something belongs to
permission = when someone says you may
credit = saying who made something
copy = make another one the same`,`
You use a friend’s drawing. What do you write next to it?|Your friend’s name|Your own name|Nothing|Give credit to the person who made it.
Is it fair to copy a poem and say you wrote it?|No|Yes|Only if it is short|Be proud of your own words.
What do you ask before you use a picture?|May I use this?|Is it heavy?|How old are you?|The owner can say yes or no.`),
w2('Big project: plan it','Choose an idea, list the parts, then make it bit by bit.','light-bulb',`
is part of planning|drawing your idea, making a list, choosing characters|You do it before you code.
is part of testing|playing it yourself, asking a friend to try it, looking for bugs|You do it after you code.`,`
plan = decide what to do before you start
design = draw or write how it will look
improve = make better
finish = get to the end`,`
Which comes first?|Plan|Test|Share|Plan, make, test, improve, share.
What comes just after you make it?|Test it|Plan it|Forget it|See if it works as you wanted.
Your idea is too big. What do you do?|Start with one small part|Give up|Do all of it at once|Small steps get you there.`,'Clear instructions'),
w2('Big project: share it','Show your work, listen and make it better.','wrapped-gift',`
is helpful feedback|I like the music, the jump could be higher, the words are easy to read|It helps you know what to keep or change.
is not helpful feedback|it is bad, yuck, whatever|It does not tell you what to change.`,`
feedback = what people tell you about your work
improve = make better
proud = pleased with what you did
version = one try of something you made`,`
A friend finds a bug. What do you say?|Thank you, I will fix it|Go away|It is your fault|Bugs are easier to find together.
What can you say to a friend about their game?|One good thing and one idea|Only bad things|Nothing|Kind and clear works best.
Why save a new version?|You can go back if it goes wrong|To fill the computer|To lose the old one|Keep the old one safe too.`,'Find the bug'),
w2('Computers past and future','The first computers filled a whole room.','hourglass-not-done',`
is an old kind of technology|a typewriter, a floppy disk, a telephone with a dial|People used it many years ago.
is a new kind of technology|a smart watch, a drone, a voice helper|It was made in recent years.`,`
typewriter = an old machine that printed letters
Ada Lovelace = the woman who wrote an early program
Alan Turing = a man who helped to crack secret codes
invent = make something for the first time`,`
How big were the first computers?|As big as a room|As big as a coin|As big as a book|Now more power fits in your pocket.
When did Ada Lovelace live?|In the 1800s|Last week|In the Stone Age|She wrote about a machine that was not even built yet.
What did Alan Turing help to do in the war?|Read secret messages|Bake bread|Fly to the Moon|His team worked at Bletchley Park.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].computing.days=1;

COURSE[3].computing=[
/* ---- autumn term ---- */
w3('Input, process, output','Something goes in, the computer works on it, something comes out.','laptop',`
is an input device|a keyboard, a microphone, a camera, a mouse|It sends information in.
is an output device|a screen, a printer, a speaker, a projector|It sends information out.`,`
input = information that goes into a computer
process = what the computer does with it
output = what comes out of a computer
digital device = a machine that uses a computer`,`
You press 2 + 3 on a calculator. What is the output?|5|2 + 3|The buttons|The output is the answer you see.
A game controller is...|an input|an output|a process|It tells the game what you want to do.
A doorbell with a camera: what is the camera?|An input|An output|A battery|It takes in the picture.`),
w3('How computers join up','A network lets computers share things.','satellite-antenna',`
is part of a network|a router, a cable, a server, a Wi-Fi signal|It helps computers talk to each other.
does not need a network|a paper book, a wooden ruler, a torch|It works all by itself.`,`
network = computers joined together
router = a box that sends data the right way
server = a computer that stores and shares things
Wi-Fi = a way to join a network without wires
data = information a computer uses`,`
Why do schools have a network?|To share files and printers|To keep warm|To make tea|Many computers can use one printer.
What does wireless mean?|With no wires|With no screen|With no power|It uses radio waves.
The Wi-Fi goes off. What can you still do?|Write in a program on your computer|Send an email|Watch a live video|Things already on your computer still work.`),
w3('The internet and the web','The internet is the network. The web is the pages on it.','globe-with-meridians',`
is a service on the internet|email, websites, video calls, online games|It uses the network to work.
is a piece of the internet itself|a cable under the sea, a server, a router|It carries or stores the data.`,`
internet = a huge network all over the world
World Wide Web = pages joined by links
browser = a program for looking at websites
link = something you click to go to another page
web address = where to find a page`,`
How does most data cross the ocean?|Through cables under the sea|By ship in boxes|By bird|There are hundreds of these cables.
Who invented the World Wide Web?|Tim Berners-Lee|Ada Lovelace|Alan Turing|He invented it in 1989.
Are the internet and the web the same thing?|No, the web uses the internet|Yes|They are both cables|Roads and shops are different too.`),
w3('Searching well','Use a few clear words that match what you want.','magnifying-glass-tilted-left',`
is a search that will work well|Roman roads in Britain, how do bees make honey, height of Ben Nevis|It has the key words.
is a search that will not work well|that thing we did, stuff, I need help please, umm|There are no key words in it.`,`
search engine = a website that helps you find pages
key word = an important word to search for
result = a page the search finds
ranking = the order the results are in`,`
You want facts about red foxes. Which search is best?|red fox facts|animals|red|Say what you want and what kind.
Why is the first result not always best?|It may be an advert|It is too short|It is old by law|Look for the word Sponsored or Ad.
You get too many results. What can you do?|Add another key word|Use fewer words|Turn it off|Be more exact.`),
w3('Can I trust it?','Check who wrote it, when and why.','detective',`
is a sign you can trust a website|it says who wrote it, the facts match a book, it was updated this year|You can check it.
is a warning sign on a website|it asks for your password, it has many spelling mistakes, it says you won a prize|It may be a trick.`,`
reliable = you can trust it
opinion = what someone thinks
fact = something that can be proved
advert = something that wants you to buy`,`
Which one is a fact?|Water boils at about 100°C|Football is boring|Blue is best|You can test it.
Which one is an opinion?|Cats are better than dogs|Cats have four legs|A cat is a mammal|People may not agree.
Two sites say different things. What do you do?|Check a third one|Pick the one you like|Mix them|More sources help you decide.
Can anyone make a website?|Yes, so we must check|No, only teachers|Only the king|That is why some pages are wrong.`),
w3('Strong passwords','Long, secret and hard to guess.','locked-with-key',`
is a weak password|123456, password, your own name, your pet’s name|It is easy to guess.
is a good habit with passwords|using three random words, keeping it secret, using a new one for each site|It keeps your things safe.`,`
password = a secret word that lets you in
username = the name you use on a website
log in = go into your account
log out = leave your account so others cannot use it`,`
Why use a long password?|It is harder to guess|It looks nice|It is easy to forget|Each extra letter makes it stronger.
A friend asks for your password. What do you say?|Sorry, I keep it secret|Here it is|Guess|Friends can share by mistake.
You used a school computer. What do you do at the end?|Log out|Leave it on|Write your password on it|Then no one can use your account.
Which is the strongest?|TeapotCloudZebra|12345|sam|It is long and random.`),
w3('Personal information','Think before you share.','shield',`
is personal information|your full name, your address, your birthday, a photo in school uniform|It can show who or where you are.
is not personal information|a fact about whales, the score in a match, a recipe for soup|It is not about you.`,`
personal information = facts that show who you are
digital footprint = the trail you leave online
profile = a page about a person
privacy setting = a choice of who can see your things`,`
Does a photo you post go away when you delete it?|Not always, someone may have copied it|Yes, always|It turns blue|Think before you post.
A game asks for your birthday. What do you do?|Ask an adult first|Type it in|Make a video of it|Sites often do not need it.
What name is best for an online game?|RocketPanda|Your full name|Your name and school|It does not show who you are.`),
w3('Being kind and getting help','Stop, block, tell.','folded-hands',`
is a good thing to do about online bullying|tell an adult, block the person, keep the messages to show|It helps to stop it.
makes online bullying worse|sending mean words back, sharing the message, laughing at it|More people get hurt.`,`
block = stop someone from contacting you
report = tell a website that something is wrong
bystander = a person who sees it happen
respect = treat people well`,`
You see your friend being bullied online. What do you do?|Be kind to them and tell an adult|Join in|Watch in silence|A good bystander helps.
Is it OK to change a friend’s picture to make people laugh?|No, not without asking|Yes|If it is funny|It could hurt their feelings.
A person online asks you to keep a secret from your parents. What do you do?|Tell your parents at once|Keep it|Ask for more|Safe adults do not ask for that.`),
w3('Smart algorithms','Break a big job into small steps.','clipboard',`
is a small part of making a sandwich|spread the butter, cut the bread, put in the cheese|It is one step of the job.
is a small part of getting to school|pack your bag, cross at the lights, walk through the gate|It is one step of the job.`,`
algorithm = steps to solve a problem
decompose = break a problem into small parts
sequence = steps in order
efficient = does the job with no waste`,`
Which algorithm is more efficient?|The one with fewer steps that still works|The longest one|The one with a bug|Less work, same result.
Can two algorithms give the same result?|Yes|No|Only on Mondays|5 + 5 and 2 × 5 both make 10.
What is a good way to test an algorithm?|Follow it step by step|Look at its colour|Say it backwards|Do just what it says and no more.`),
w3('Sequences in code','Code runs from top to bottom, one block at a time.','input-numbers',null,`
command = one instruction
sequence = commands in order
code = instructions for a computer
execute = carry out a command`,`
x = 4. Then x = x + 3. What is x now?|7|4|43|4 + 3 = 7
Start at 10. Take away 4, then add 1. What is it?|7|5|15|10 − 4 = 6, then 6 + 1 = 7
Start at 3. Double it, then double it again. What is it?|12|6|9|3, 6, 12
Move 10, turn 90°, move 10. What has it drawn?|An L shape|A circle|A straight line|One line, a corner, one line.
Turn 90° right, then 90° right. Which way do you face?|Backwards|Forwards|Left|90° + 90° = 180°, a half turn.
Say Hi, wait 2 seconds, say Bye. When does it say Bye?|After 2 seconds|At once|Never|The wait comes before it.
Start at 20. Halve it, then add 5. What is it?|15|25|5|20 ÷ 2 = 10, then 10 + 5 = 15`),
w3('Repeat loops','Repeat a set number of times, or forever.','repeat-button',null,`
loop = code that repeats
count-controlled loop = a loop that runs a set number of times
infinite loop = a loop that never stops
nested loop = a loop inside another loop`,`
Repeat 4 times: move 10. How far does it go?|40|14|10|4 × 10 = 40
Repeat 4 times: move, turn 90°. What shape is it?|A square|A triangle|A circle|4 sides and 4 right angles.
Repeat 3 times: move, turn 120°. What shape is it?|A triangle|A square|A star|3 sides, and 3 × 120 = 360
Repeat 5 times: clap, stamp. How many sounds?|10|5|7|2 sounds, 5 times.
Which job suits a forever loop?|Checking if a key is pressed|Saying hello once|Ending the game|A game must keep checking.
Repeat 6 times: add 3. Start at 0. What is it?|18|9|63|6 × 3 = 18
What angles add up to a whole turn?|360°|180°|90°|A square makes 4 turns of 90°.`),
w3('If this, then that','Selection lets a program choose.','shuffle-tracks-button',null,`
condition = something that is true or false
selection = when a program makes a choice
if = checks before it does something
else = what to do when the answer is no`,`
If it rains, take an umbrella, else take a hat. It is dry. What do you take?|A hat|An umbrella|Both|The condition is false, so do the else part.
If score is more than 9, say Win. The score is 12. What happens?|It says Win|Nothing|It says Lose|12 is more than 9.
If score is more than 9, say Win. The score is 9. What happens?|Nothing|It says Win|It adds 1|9 is not more than 9.
If touching red, go to start. The cat touches blue. What happens?|Nothing|It goes to start|It turns red|The condition is false.
Which is a condition?|Is the light on?|Turn left|Hello|You can say true or false.
If lives = 0, game over. You have 1 life and lose it. What happens?|Game over|You get a life|Nothing|1 − 1 = 0, so it is true.
Which one uses selection?|A quiz that says right or wrong|A song that plays once|A picture|It must check your answer.`),
w3('Debugging like a detective','Say what should happen. See what does happen. Find the first step that is wrong.','detective',`
is a good debugging step|read the code line by line, change one thing then test, explain it to a friend|It helps you find the mistake.
is a poor debugging step|change ten things at once, delete it all, say the computer is wrong|You learn nothing about the bug.`,`
bug = a mistake in a program
debug = find and fix a mistake
logic error = the code runs but does the wrong thing
trace = follow the code step by step`,`
A square should turn 90° but turns 60°. What is wrong?|The angle|The colour|The speed|Each corner of a square is 90°.
A loop should run 4 times and draws 3 sides. What do you change?|The number of repeats|The pen|The sprite|It ran one time too few.
Who found a real moth in a computer?|Grace Hopper’s team|Mary Anning|Walt Disney|They stuck it in the logbook in 1947.
The code works, but the cat walks backwards. What kind of bug is it?|A logic error|No bug|A power cut|It runs but not as you planned.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Meet Scratch','Sprites, a stage and blocks of code.','puzzle-piece',`
is a motion block|move 10 steps, turn 15 degrees, glide to x and y|It changes where the sprite is.
is a looks block|say Hello, change costume, hide|It changes how the sprite looks.
is a sound block|play a sound, change volume|You hear it.`,`
sprite = a character or thing in Scratch
stage = the place where the sprites perform
costume = one picture of a sprite
script = a stack of joined blocks`,`
How do you make a sprite look as if it walks?|Switch between costumes|Change the volume|Hide the stage|Two pictures with the legs in new places.
What does the green flag do?|Starts the program|Saves it|Deletes it|The red sign stops it.
You have 2 sprites. Can each one have its own code?|Yes|No|Only if they are cats|Click a sprite to see its scripts.`),
w3('Places on the stage','x is left and right. y is up and down.','bar-chart',null,`
x = how far left or right
y = how far up or down
coordinates = two numbers that give a place
origin = the point where x and y are both 0`,`
Where is x 0, y 0 on the Scratch stage?|In the middle|In the bottom corner|At the top|It is called the origin.
You add 50 to x. Which way does the sprite go?|Right|Left|Up|Bigger x is further right.
You add 50 to y. Which way does the sprite go?|Up|Down|Right|Bigger y is higher.
You take 20 from x. Which way does the sprite go?|Left|Right|Down|Smaller x is further left.
A sprite is at x 10. It moves 30 to the right. What is x now?|40|20|30|10 + 30 = 40
Which number always comes first?|x|y|The biggest|Along, then up.
A sprite falls. Which number changes?|y|x|Both stay the same|Falling is down.`),
w3('Animation','Many still pictures shown fast seem to move.','film-frames',`
makes an animation smoother|more frames, small changes each time, keeping the camera still|The eye joins the pictures.
makes an animation jumpy|big changes each time, a camera that shakes, very few frames|The eye sees each jump.`,`
animation = pictures that seem to move
frame = one picture in an animation
stop motion = moving a thing a bit and taking a photo each time
flip book = small pages that move when you flick them
onion skin = seeing the last frame faintly`,`
12 frames make 1 second. How many frames for 2 seconds?|24|14|12|2 × 12 = 24
What must stay still in stop motion?|The camera|The model|The clouds|Only the model should move.
What is Wallace and Gromit made with?|Clay models|Pencils only|Real dogs|The team moves them a tiny bit for each frame.`),
w3('Making a stop motion film','Plan, set up, take photos, edit, share.','movie-camera',`
is done before filming|writing a story, making the models, drawing a storyboard|It is part of planning.
is done after filming|adding music, cutting out bad frames, adding a title|It is part of editing.`,`
storyboard = drawings that plan a film
set = the place where the film happens
edit = cut and change a film
credits = the names of the people who made it`,`
Your hand is in frame 12. What do you do?|Delete that frame|Start again|Leave it in|You can take out just one frame.
Why use a stand for the camera?|It keeps the picture steady|It is taller|It is louder|Even small shakes show.
You want the model to move slowly. How?|Move it a tiny bit each time|Move it a lot|Take fewer photos|Small moves look slow.`),
w3('Events in games','Click, key press, touch or message.','video-game',`
is an event|the space key is pressed, the flag is clicked, a message arrives|It starts some code.
is an action|the bat flies up, the score goes up, a sound plays|It is what the code does.`,`
event = something that starts code
key press = when a player pushes a key
broadcast = send a message to other sprites
action = what the code does`,`
When the up arrow is pressed, change y by 10. What does the sprite do?|Goes up|Goes left|Shrinks|y is up and down.
Two scripts start with the green flag. What happens?|Both run together|Only one runs|Neither runs|The flag starts all of them.
How can one sprite tell another to start?|Broadcast a message|Shout|Change colour|The other waits until it gets the message.`),
w3('Variables: keeping score','A variable is a box with a name that holds a value.','soccer-ball',null,`
variable = a named place that holds a value
value = what is inside a variable
set = give a variable a new value
change = add to or take from a variable`,`
Set score to 0. Change score by 5. What is the score?|5|0|50|0 + 5 = 5
Score is 8. Change score by −2. What is it?|6|10|82|8 − 2 = 6
Which is a good name for a variable that counts lives?|lives|x7q|thing|A clear name helps you read the code.
When should you set the score to 0?|At the start|Each time you score|Never|A new game needs a fresh score.
Lives is 3. You lose 1 twice. What is it?|1|2|5|3 − 1 − 1 = 1
Score is 4. Set score to 10. What is it?|10|14|40|Set puts in a new value. It does not add.
Which one would you store in a variable?|The time left|A picture of a cat|The colour of the desk|It is a number that changes.`),
w3('Make a maze game','Use keys, walls and a goal.','joystick',`
helps the player|clear signs, a fair start place, a hint|The game is easier to understand.
makes the game harder|a faster enemy, a shorter time, more walls|The player has to work more.`,`
maze = a puzzle of paths and walls
enemy = something the player must keep away from
level = one stage of a game
collision = when two things touch`,`
If touching the wall, go back to the start. What is the wall?|Part of a condition|A loop|A costume|The code checks if it is true.
How do you make a second level?|Change the background and the start|Turn it off|Delete the first|Use the same code with a new maze.
The player can walk through walls. What is missing?|A check for touching the wall|A sound|A title|Without the if, nothing stops the player.`),
w3('Sensors and control','A sensor notices something. A program decides what to do.','thermometer',`
is a sensor|a heat sensor, a light sensor, a movement sensor, a push button|It takes information in.
is something a program can switch on|a motor, a lamp, a buzzer, a fan|It does something in the real world.`,`
sensor = a part that notices something
motor = a part that makes things turn
control = make a machine do what you want
simulation = a computer model of something real`,`
A street lamp turns on at night. What does it sense?|Light|Sound|Smell|When it gets dark, the lamp comes on.
A greenhouse opens a window at 25°C. What does it sense?|Heat|Light|Weight|If it is hot, open the window.
Why do pilots use a simulation?|To practise safely|To travel faster|To save paper|A mistake will not hurt anyone.
What does a burglar alarm often sense?|Movement|Colour|Taste|If something moves, the alarm rings.`),
w3('Branching databases','Sort things with yes or no questions.','evergreen-tree',`
is a good question for a branching database|does it have wings, does it live in water, is it bigger than a cat|The answer is only yes or no.
is a poor question for a branching database|what does it eat, is it nice, how big is it|The answer is not a clear yes or no.`,`
database = facts stored in order on a computer
branching database = a tree of yes and no questions
attribute = something you can say about an object
record = all the facts about one thing`,`
A good question splits the group...|about in half|into one and all the rest|not at all|You get to the answer faster.
Which question splits a frog, a robin, a bat and a snake in half?|Can it fly?|Is it an animal?|Is it a frog?|Robin and bat: yes. Frog and snake: no.
With 8 animals, how many good questions find one?|3|8|1|8, 4, 2, 1: half each time.`),
w3('Collecting data','Ask, count, store and look for patterns.','clipboard',null,`
data = facts and numbers
data logger = a tool that takes measurements by itself
table = data in rows and columns
row = a line of data that goes across
column = a line of data that goes down`,`
A logger takes a reading each hour for one day. How many readings?|24|12|60|There are 24 hours in a day.
A table has 5 rows and 3 columns. How many boxes?|15|8|53|5 × 3 = 15
The temperatures are 12, 13, 40, 12. Which looks wrong?|40|12|13|It is far from the rest, so check it.
Why use a data logger at night?|It works while you sleep|It is quieter|It glows|It takes readings by itself.
Which chart shows how heat changes in a day?|A line graph|A family tree|A map|The line goes up and down with time.
Class votes: tea 4, milk 11, water 9. How many votes?|24|20|15|4 + 11 + 9 = 24
What do you call a question you ask many people?|A survey|A loop|A bug|You collect their answers.`),
w3('Spreadsheets','Cells, rows and columns. Each cell has a name such as B3.','bar-chart',null,`
spreadsheet = a program with a grid for numbers
cell = one box in a spreadsheet
cell reference = the name of a cell such as B3
formula = a sum the computer works out for you`,`
In B3, what is the B?|The column|The row|The sum|Letters go along the top.
In B3, what is the 3?|The row|The column|The answer|Numbers go down the side.
What does a formula start with?|=|?|!|It tells the computer to work something out.
A1 is 6 and A2 is 4. What is =A1+A2?|10|64|2|6 + 4 = 10
A1 is 6 and A2 is 4. What is =A1−A2?|2|10|24|6 − 4 = 2
You change a number in the sheet. What does the formula do?|Works out the new answer|Stays the same|Turns off|That is why spreadsheets are so useful.
Which cell is one to the right of A1?|B1|A2|C1|Letters change as you go along.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Writing with a computer','Choose a layout that suits the reader.','memo',`
is a tool for layout|columns, a text box, margins, bullet points|It changes where things go on the page.
is a tool for checking|the spell checker, the word count, find and replace|It helps you check your writing.`,`
layout = how things are placed on a page
bullet point = a dot at the start of a line in a list
spell checker = a tool that looks for spelling mistakes
margin = the empty space round the edge
template = a page that is ready to fill in`,`
Will a spell checker find I sore a cat?|No, sore is a real word|Yes|Only in red|You must still read your work.
Which is best for a list of things to pack?|Bullet points|One long line|A pie chart|Each thing gets its own line.
What does Ctrl and C do?|Copies|Cuts|Closes the window|Then Ctrl and V pastes it.
What does Ctrl and Z do?|Undoes the last thing|Zooms|Goes to sleep|It is handy when you slip up.`),
w3('Desktop publishing','Put words and pictures together for a poster or a magazine.','newspaper',`
goes at the top of a newspaper page|the headline, the name of the paper, the date|It is what you read first.
goes near a photo|a caption, the name of the person who took it|It tells you about the photo.`,`
headline = the big title of a news story
caption = words under a picture
column = a tall block of text
orientation = which way round the page is
placeholder = a space kept for a picture or words`,`
Which orientation is tall?|Portrait|Landscape|Circle|Most books are portrait.
Which orientation is wide?|Landscape|Portrait|Column|Think of a wide view of hills.
Why leave some white space?|It makes the page easier to read|To save time|It is a mistake|The eye needs a rest.
How many fonts are best on one page?|One or two|Ten|As many as you can|Too many look messy.`),
w3('Slides that work','Say more than you show.','framed-picture',`
is a good idea when you present|look at the people, speak slowly, use a few key words on the slide|People can follow you.
is a poor idea when you present|read every word from the slide, turn your back, speak to your shoes|People stop listening.`,`
presentation = showing and telling people about something
transition = how one slide changes to the next
audience = the people who listen
key point = the most important idea`,`
What should the first slide have?|A title and your name|All the facts|The end|It tells people what is coming.
Why not use a new sound on every slide?|It takes attention from your message|It costs money|It is too quiet|Keep it simple.
A slide has 80 words. What should you do?|Cut it to a few key points|Make the letters tiny|Add 20 more|You can say the rest.`),
w3('Editing photos','Crop, rotate, change the light and the colour.','camera',`
is a way to change a photo|crop, rotate, make it brighter, turn it black and white|The photo looks different after.
is a good way to take a photo|hold still, check the light, get close|You do it before you press the button.`,`
crop = cut off the edges
rotate = turn round
pixel = one tiny dot of a picture
filter = a quick way to change the look of a photo
resolution = how many dots make up a picture`,`
You zoom in a lot and see little squares. What are they?|Pixels|Bugs|Stamps|All digital pictures are made of them.
Do photos in adverts always show the truth?|No, they are often changed|Yes|Only food ones|People edit them to make things look better.
Before you edit, what should you save?|A copy of the photo|A new game|Your shoes|Then you still have the first one.
A picture is 10 pixels wide and 8 high. How many pixels?|80|18|108|10 × 8 = 80`),
w3('Sound and podcasts','Record, cut, add music, share.','studio-microphone',`
helps to make a clear recording|a quiet room, speaking close to the microphone, a short test first|People can hear each word.
spoils a recording|a noisy fan, tapping the desk, rustling paper|It adds sounds you do not want.`,`
podcast = a show you listen to
microphone = a tool that takes in sound
track = one layer of sound
trim = cut a bit off the start or end`,`
There is a cough at the end. What do you do?|Trim it off|Record a new show|Turn up the cough|Cut just the bit you do not need.
You want music under your voice. How loud should it be?|Quieter than your voice|Louder than your voice|The same all the time|People must hear the words.
May you use any song you like?|No, check that you are allowed|Yes|Only loud ones|Songs belong to the people who made them.`),
w3('Email','An address, a subject, a message.','e-mail',`
is part of an email|the subject line, the address, the message, an attachment|You can see it when you write one.
is part of a paper letter only|a stamp, an envelope, handwriting|You do not need it online.`,`
attachment = a file sent with an email
subject = a few words that say what the email is about
inbox = where new emails arrive
reply = write back
spam = emails you did not ask for`,`
Which sign is in every email address?|@|#|%|It comes between the name and the place.
An email from a stranger has an attachment. What do you do?|Do not open it and tell an adult|Open it|Send it to friends|It could harm your computer.
What is the difference between Reply and Reply all?|Reply all goes to everyone|They are the same|Reply all is faster|Check before you press send.
Which subject is best?|Question about Friday’s trip|Hi|Read this!!!|It says what it is about.`),
w3('Copyright and credit','What you make is yours. What others make is theirs.','books',`
is fine to do|use your own photo, ask the owner first, use a picture marked free to use|You have the right to use it.
is not fine to do|copy a song and sell it, say a friend’s poem is yours, take a photo from a site without asking|It belongs to someone else.`,`
copyright = the right of the person who made something
permission = when someone says you may
credit = saying who made it
plagiarism = saying someone else’s work is yours`,`
You find a fact in a book. What should you do?|Write it in your own words and name the book|Copy the page|Hide the book|Give credit to the source.
You draw a cartoon. Who owns the copyright?|You do|Your pencil|The school next door|The maker owns it.`),
w3('Artificial intelligence','AI finds patterns in lots of examples.','robot',`
often uses AI|a voice helper, a face filter, a film suggestion, a translation app|It learned from many examples.
does not use AI|a wind-up toy, a paper map, a light switch|It does one simple thing.`,`
AI = a program that learns from examples
chatbot = a program you can write to
training = showing a program many examples
pattern = something that happens again and again`,`
Can AI make mistakes?|Yes, so check what it says|No, never|Only in winter|It can sound sure and still be wrong.
An AI has seen only pictures of black cats. It sees a white cat. What may happen?|It may not know it is a cat|It meows|It is always right|It needs many kinds of examples.
Is a chatbot a person?|No, it is a program|Yes|Only at night|Do not tell it private things.`),
w3('Computers and people','Technology can help, but we must use it well.','globe-with-meridians',`
is a good thing about technology|doctors can see inside the body, families can talk from far away, we can learn new things|It helps people.
is a problem with technology|too much time on screens, old phones thrown away, tricks by strangers|We must take care.`,`
e-waste = old machines that are thrown away
accessible = easy for all people to use
screen reader = a tool that reads out the words
captions = words that show what is said in a video`,`
Who does a screen reader help?|People who cannot see well|People who cannot hear|Fish|It speaks the words on the screen.
What do captions help with?|Following a video without sound|Smelling food|Going faster|They help deaf people and many others.
What should you do with an old phone?|Give it on or recycle it|Bury it|Put it in the sea|It has metals that can be used again.`),
w3('Project: plan a quiz','Questions, answers, a score and a result.','light-bulb',`
is part of the plan for a quiz|write the questions, decide the score, draw the screen|You do it before you code.
is part of the code for a quiz|if the answer is right add 1, repeat 10 times, say Well done|The computer runs it.`,`
design = how something will look and work
user = the person who uses a program
goal = what you want to reach
prototype = a first quick version`,`
Which part checks an answer?|Selection (if)|A costume|A sound|If the answer is right, add 1.
Which part keeps the score?|A variable|A loop|A backdrop|It holds a number that changes.
Which part asks 10 questions with little code?|A loop|A caption|A crop|Repeat 10 times.
What comes before coding?|A plan|A party|A test by friends|Plan, code, test, improve.`),
w3('Project: test and share','Test it, ask for feedback and make it better.','wrapped-gift',`
is useful feedback|the text is hard to read, I liked the last level, the score did not reset|It tells you just what to keep or fix.
is not useful feedback|it is rubbish, it is OK I guess, meh|It does not tell you what to change.`,`
feedback = what people tell you about your work
user test = watching someone use your program
version = one try of something you made
improve = make better`,`
Watching someone play your game, you should...|stay quiet and take notes|do it for them|play a song|You see where they get stuck.
You have 5 ideas and time for 2. What do you do?|Choose the most important two|Do none|Do all badly|Plan what matters most.
Three people get stuck at the same place. What does it mean?|That part needs to change|They are silly|The game is perfect|A pattern in feedback is a clue.`),
w3('People who changed computing','Ada Lovelace, Alan Turing, Grace Hopper, Katherine Johnson and more.','telescope',null,null,`
Who wrote about programs in the 1840s?|Ada Lovelace|Tim Peake|Mary Seacole|Her notes were for a machine that was not yet built.
Who designed the Analytical Engine?|Charles Babbage|Guy Fawkes|Isaac Newton|It was a plan for a computer made of metal wheels.
Who helped to break the Enigma code?|Alan Turing|Walt Disney|Samuel Pepys|He worked at Bletchley Park in the war.
Who made computer languages easier for people to read?|Grace Hopper|Amy Johnson|Queen Victoria|She was also an admiral in the US Navy.
Whose sums helped people get to the Moon and back?|Katherine Johnson|Florence Nightingale|Emily Davison|She worked for NASA.
Who invented the World Wide Web?|Tim Berners-Lee|Bill Shakespeare|Alan Turing|He gave it away for free.
What was Colossus?|An early computer at Bletchley Park|A giant|A bridge|It helped to read secret messages in 1944.
How did people store data on early computers?|On cards with holes|On USB sticks|In the cloud|A hole or no hole was a kind of code.
Which two digits do computers use inside?|0 and 1|1 and 2|5 and 10|Off is 0 and on is 1. It is called binary.
What is 8 bits called?|A byte|A mouthful|A chip|A bit is one 0 or 1.
What small part is the brain of a computer?|The processor|The mouse mat|The plug|It does billions of steps each second.
What did people use to send messages by wire before phones?|Morse code|Emojis|Video|It uses short and long signals.
What was special about early mobile phones?|They were as big as a brick|They had no buttons|They were free|The first ones could only make calls.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].computing.days=1;
}
