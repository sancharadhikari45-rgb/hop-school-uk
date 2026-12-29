/* YEAR 5 COMPUTING, ART, AND DESIGN AND TECHNOLOGY (ages 9 to 10), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',5), {wk:a,back:ab}=KIT.weeks('art',5), {wk:d,back:db}=KIT.weeks('dt',5);
COURSE[5].computing=[
/* ---- autumn term ---- */
c('Systems all around us','Input, process, output: small systems join to make big ones.','gear',`
is an input|a bar code scanner, a button, a microphone, a ticket reader|It puts information in.
is an output|a screen, a speaker, a barrier that lifts, a printed receipt|It gives something back.`,`
system = parts that work together
process = what the computer does with the input
sensor = notices light, heat, sound or movement
embedded computer = a small computer inside a machine
storage = where data is kept
data = facts and numbers a computer uses`,`
You tap a card at a station gate. What is the process?|The computer checks the card|The gate opens|You tap|Then the output is the gate opening.
Which of these has a computer inside?|A washing machine|A broom|A wooden spoon|It runs a program for each wash.
Why might a shop link its tills to its stock room?|To know when to order more|To play music|To save light|Each sale is taken off the total.
What happens if one part of a system breaks?|The rest may stop working too|Nothing ever|It gets faster|The parts depend on each other.`),
c('How data travels','Big files are cut into packets.','package',`
is in a packet|the address it goes to, the address it came from, a number, a piece of the data|This is how it finds its way.
is a job of a router|choose a path, pass packets on|It works like a sorting office.`,`
packet = a small piece of data
IP address = the number of a device on a network
router = sends packets the right way
protocol = rules that all computers follow
DNS = turns a web name into a number
bandwidth = how much data can pass at once`,`
Packets arrive as 3, 1, 2. What does your computer do?|Puts them back in order|Gives up|Shows them mixed|Each packet has a number.
One packet is lost. What happens?|It is asked for again|The internet breaks|A new file is made|The rest can stay.
Do all packets take the same path?|No, they may go different ways|Yes|Only at night|Routers pick the best way at that moment.
What does DNS work like?|A phone book|A clock|A paint brush|You know the name and it finds the number.`),
c('Search like an expert','A few good words beat a long question.','magnifying-glass-tilted-left',`
makes a search better|put exact words in quote marks, add one more key word, use a minus sign to leave a word out|You get fewer and better results.
affects which result is first|how well the words match, how many sites link to it, how new it is|Some at the top are adverts.`,`
web crawler = a program that reads web pages
index = the huge list of words and pages
ranking = the order of results
key word = the most useful word to search for
advert = someone paid to put it there
filter = shows only one kind of result`,`
You want jaguars the animal, not the car. What do you type?|jaguar animal|jaguar|car|One extra word clears it up.
What does “great white shark” in quote marks do?|Finds those words together|Finds white things|Finds nothing|The words stay in that order.
How can you spot an advert in the results?|It says Sponsored or Ad|It is blue|It is short|Somebody paid for that place.
Is the first result always the best?|No|Yes|On Mondays|Check who wrote it and when.`),
c('Strong and safe','Long, different and with a second step.','locked-with-key',`
keeps an account safe|a long pass phrase, a second step on a phone, log out on shared computers, updates|It makes it hard to break in.
is a trick by criminals|a prize you never entered for, a link that looks like your bank, please act now|They want you to rush.`,`
phishing = fake messages that try to steal details
two-step login = a password and a code
malware = programs made to do harm
encryption = scrambles data so others cannot read it
firewall = blocks unwanted traffic
hacker = someone who breaks into computers`,`
Which password is the strongest?|purple-otter-sings-42-times|password1|liam2016|Longer is stronger.
An email from a friend looks odd and has a link. What do you do?|Ask the friend in another way|Click it|Send it on|Their account may have been stolen.
What does a padlock by a web address mean?|What you send is scrambled|The site is honest|The site is shut|A fake site can have a padlock too.
Why not use one password for all?|If one leaks, all are open|You may forget it|It is slow|Use a password manager.`),
c('You online','Who can see it? For how long?','eyes',`
is part of your digital footprint|a photo you posted, a game score with your name, a comment, a video you liked|It can stay for years.
should stay private|your address, your school, where you are now, your passwords|A stranger could misuse it.`,`
digital footprint = all you leave behind online
privacy settings = choose who can see you
identity = who you are or say you are
screenshot = a picture of the screen
consent = saying yes to something
reputation = what people think of you`,`
You delete a photo. Is it gone for good?|Maybe not, someone may have saved it|Yes, always|Only if it was blue|Think before you post.
Before you post a friend’s photo, what do you do?|Ask them|Add a joke|Tag the school|This is called consent.
Someone in a game says they are 10. Can you be sure?|No|Yes|If they say please|Anyone can say anything.
What do you do if someone asks to meet?|Tell an adult you trust and do not go|Go with a friend|Say where you live|Block and report them.`),
c('Being kind, being well online','Screens should help you, not rule you.','red-heart',`
is a good habit|stop an hour before bed, take breaks, mute a mean chat, put the phone away at meals|It helps you sleep and feel well.
is made to keep you hooked|endless scrolling, streaks, autoplay, pings|Apps earn more when you stay.`,`
cyberbullying = being cruel to someone online again and again
bystander = someone who sees it happen
upstander = someone who helps
block = stop someone from reaching you
report = tell the app or an adult
in-app purchase = paying inside a game`,`
You see a cruel comment about a classmate. What do you do?|Support them and tell an adult|Like it|Share it|Be an upstander.
Which number can children call for free to talk?|Childline, 0800 1111|999 for a chat|123|You can also chat to them online.
Why do games have loot boxes?|To make money|To teach maths|To save space|You pay and do not know what you get.
What should you keep if you are bullied online?|Screenshots|Nothing|The other person’s password|They are proof.`),
c('Selection: what if?','If this is true, do that. Or else, do something different.','thinking-face',`
is a condition|score > 10, touching the edge, answer = “yes”, lives = 0|It is true or false.
is an action|say hello, move 10 steps, play a sound|It is something the program does.`,`
selection = choosing what to do next
condition = a test that is true or false
if else = does one thing or the other
Boolean = a value that is true or false
nested = one inside another
flowchart = a diagram of steps and choices`,`
If score > 5 say Win, else say Lose. Score is 5. What is said?|Lose|Win|Nothing|5 is not more than 5.
If age < 12 pay £3, else pay £6. You are 12. What do you pay?|£6|£3|£9|12 is not less than 12.
Which shape is a question in a flowchart?|A diamond|A circle|A star|Two arrows come out of it: yes and no.
Which one is true when x = 7?|x > 3 and x < 10|x < 3|x = 8 or x > 9|7 is between 3 and 10.
What is the danger if you check once at the start only?|It misses later changes|It is too loud|It runs for ever|Put it in a forever loop.`),
c('Selection in a quiz','Ask, check, reply.','speech-balloon',`
makes a quiz better|a kind reply when it is wrong, a hint, random questions, a score|It helps people learn.
makes a quiz worse|a question with two right answers, tiny text, no way to start again|The player gets cross.`,`
answer = the block that holds what was typed
operator = signs such as =, < and >
random = picked by chance
reset = put back to the start value
prompt = the words that ask for input
branch = one path in the program`,`
The answer is Paris. A user types paris. Should it count?|Yes, if the program ignores capitals|No, never|Only on Friday|Scratch does this for you.
The score starts at 4 in a new game. What did you forget?|To set it to 0 at the start|To save|To add sound|Reset your variables.
How do you accept grey or gray?|answer = grey or answer = gray|answer = grey and gray|ask twice|Or needs just one to be true.
What is a good test?|Type a right, a wrong and an empty answer|Only the right answer|None|Try to break it.`),
c('Physical computing: count and control','A small board, a loop and a light.','light-bulb',`
is an output on a small board|an LED, a buzzer, a motor|It does something you see or hear.
is an input on a small board|a push switch, a light sensor, a tilt sensor|It tells the board something.`,`
microcontroller = a tiny computer that runs one program
LED = a small light
buzzer = makes a sound
infinite loop = goes on for ever
count-controlled loop = runs a set number of times
crocodile clip = joins wires fast`,`
Repeat 5: light on, wait 1, light off, wait 1. How long does it take?|10 seconds|5 seconds|2 seconds|5 × 2 = 10
When should a night light turn on?|When the light level is low|When it is loud|At random|Use an if with the light sensor.
The LED does not light. What do you check first?|That it is the right way round|The paint|The clock|Electricity goes only one way through it.
How do you make a bike light flash all night?|Put it in a forever loop|Repeat 2 times|Press it each time|It ends only when the power is off.`),
c('Vector drawings','Shapes made of lines and points, not dots.','artist-palette',`
is true of a vector drawing|it stays sharp when you zoom in, you can move each shape, it is good for logos|The computer stores the shapes.
is true of a photo made of pixels|it goes blocky when you zoom in, it is good for real scenes, each dot has a colour|The computer stores each dot.`,`
vector = a picture made of shapes
layer = shapes stacked on top of each other
group = join shapes so they move as one
handle = a point you drag to change size
align = line things up
duplicate = make a copy`,`
Your circle is hidden behind a square. What do you do?|Bring it to the front|Delete the square|Print it|Change the order of the layers.
You draw a car from ten shapes. How do you move it all?|Group them|Move each one|Start again|A group acts as one shape.
How do you make two eyes the same?|Duplicate the first|Draw twice|Use a photo|Copies match exactly.
Which file would you use for a sign on a lorry?|A vector|A small photo|A sound|It can grow to any size.`),
c('Video: plan and film','Think in shots.','movie-camera',`
is a camera shot|a close-up, a long shot, a high angle, a low angle|It changes how we see the person.
is a camera move|pan, tilt, zoom, tracking|The camera or lens moves.`,`
storyboard = drawings that plan each shot
pan = turn the camera from side to side
tilt = turn the camera up or down
close-up = shows a face or a small thing
static shot = the camera stays still
script = the words and actions`,`
Which shot makes someone look strong?|A low angle|A high angle|A long shot from behind|We look up at them.
How do you stop the picture from shaking?|Use a tripod or a table|Run|Hold it with one finger|You can also tuck in your elbows.
Which shot shows where the story takes place?|A long shot|A close-up|A shot of a shoe|It is often the first shot.
The sound is full of wind. What do you do?|Film it again inside or use a cover|Turn it up|Add more wind|Always listen to a test first.`),
c('Video: cut and share','Leave out what you do not need.','clapper-board',`
is done when you edit|trim the ends, put clips in order, add a title, add music|It happens after filming.
is done when you film|check the light, press record, say action|It happens on the day.`,`
trim = cut off the start or end
clip = one piece of video
timeline = where clips sit in order
transition = how one clip turns into the next
export = save as a finished video
caption = words on the screen`,`
How long should most shots be?|A few seconds|10 minutes|Less than a blink|Then the viewer stays awake.
Why add captions?|So deaf people and people with no sound can follow|To hide the picture|To fill space|They help learners too.
You want a pop song in your video. What must you check?|If you are allowed to use it|If it is long|If it is loud|Try music that is free to use.
Who should see it before you put it online?|An adult and all the people in it|Nobody|A stranger|Ask for consent.`),
c('Data: flat-file databases','A record is one card. A field is one box on it.','card-index-dividers',`
is a field|name, height, country, top speed|It is one kind of fact.
is a record|all the facts about a cheetah, all the facts about Japan|It is one thing in the list.`,`
database = data kept in order so that you can search it
record = all the facts about one thing
field = one kind of fact
sort = put in order
query = a question you ask a database
criteria = the rules for your search`,`
Animals with legs = 4 AND speed > 80. Which fits?|A cheetah|An ostrich|A tortoise|It must pass both tests.
Colour = red OR colour = blue. Which fits?|A red car and a blue car|Only a purple car|A green car|Or needs just one.
You sort heights from high to low. Who is first?|The tallest|The shortest|The oldest|It is called descending order.
Why type 120 and not 120 cm in a number field?|So the computer can sort it|To save ink|It looks nicer|Letters turn it into text.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
c('Charts from a database','Pick the chart that answers the question.','bar-chart',`
compares groups|a bar chart, a column chart|You see which is biggest.
shows parts of a whole|a pie chart|All the slices make 100%.
shows if two things are linked|a scatter chart|Look for a line of dots.`,`
axis = the side or bottom line of a chart
legend = tells you what the colours mean
pie chart = a circle cut into slices
scatter chart = dots that show two numbers
trend = the way the data is going
outlier = a dot far from the rest`,`
Do heavier animals sleep less? Which chart helps?|A scatter chart|A pie chart|A pictogram|It has two sets of numbers.
What share of the class likes football? Which chart helps?|A pie chart|A line graph|A scatter chart|It shows parts of a whole.
A chart starts at 90, not 0. What does it do?|Makes small gaps look big|Makes it fair|Nothing|Always read the axis.
How do you help people read your chart?|A title and labels|More colours|Smaller text|Say what each axis is.`),
c('Spreadsheets with formulas','Start with an equals sign.','abacus',`
is a formula|=A1+B1, =SUM(A1:A5), =C2*3|It starts with =.
is just data|42, Tuesday, bananas|It is typed in.`,`
cell = one box in a spreadsheet
formula = a sum that works by itself
SUM = adds up a list of cells
AVERAGE = finds the mean
MAX = finds the biggest number
cell reference = the name of a box, such as B3`,`
A1 is 4 and B1 is 6. What does =A1*B1 show?|24|10|46|The star means multiply.
A1 to A3 hold 5, 7 and 9. What does =SUM(A1:A3) show?|21|14|579|5 + 7 + 9 = 21
You change A1. What happens to =A1+2?|It changes too|It stays the same|It is deleted|That is why formulas are so useful.
A1 to A4 hold 2, 4, 6 and 8. What does =AVERAGE(A1:A4) show?|5|20|8|20 ÷ 4 = 5
Which column comes after Z?|AA|Z1|A|Then AB, AC and so on.`),
c('Plan a party with a spreadsheet','What if we invite ten more?','party-popper',`
goes in a budget|the price of pizza, the number of guests, the total cost|It is about money.
does not go in a budget|the colour of the hats, the name of the song|It has no cost by itself.`,`
budget = a plan for money
model = a copy of real life you can test
what if = change one number and see
profit = money left after you pay the costs
loss = when you spend more than you earn
currency = shows money, such as £`,`
A pizza is £8 and feeds 4. What does it cost for 20 guests?|£40|£160|£32|20 ÷ 4 = 5 pizzas, and 5 × 8 = 40.
Your budget is £60 and the total is £72. What now?|Cut £12 from the plan|Add more|Nothing|72 − 60 = 12
Tickets sell for £3 and cost £1 each. You sell 50. What is the profit?|£100|£150|£50|50 × 2 = 100
Why use =B2*C2 and not type 24?|It updates if the price changes|It is longer|It is prettier|Then you can ask what if.`),
c('Procedures and functions','Name a job, then use it again and again.','repeat-button',`
is good about procedures|code is shorter, you fix a bug in one place, others can read it|You write it once.
is a good name for a procedure|draw_square, reset_game, play_win_sound|It says what it does.`,`
procedure = a named set of steps
function = a named job that gives back an answer
parameter = a value you pass in
call = tell a procedure to run
decompose = break a big job into small ones
abstraction = leave out details you do not need`,`
draw_shape(5) draws a pentagon. What does draw_shape(8) draw?|An octagon|A square|Eight pentagons|The number is the sides.
A square turns 90 each time. What does a hexagon turn?|60|90|120|360 ÷ 6 = 60
double(x) gives back x × 2. What is double(7)?|14|7|9|7 × 2 = 14
What is double(double(3))?|12|6|9|Double 3 is 6, and double 6 is 12.
You have to make a game. How do you decompose it?|Split it into parts such as player, score and enemies|Do it all at once|Copy one|Small jobs are easier.`),
c('Variables that work harder','A box with a name and a value.','package',`
is a good use of a variable|a score, a timer, a speed, a player’s name|It can change.
stays the same|the number of days in a week, the sides of a square|You could call it a constant.`,`
variable = a named place for a value
constant = a value that never changes
initialise = set a value at the start
increment = go up by one
string = a value made of letters
integer = a whole number`,`
set x to 5, change x by 3, change x by −2. What is x?|6|10|8|5 + 3 − 2 = 6
set a to 4, set b to a, set a to 9. What is b?|4|9|13|b took the value a had then.
Which name is best for a score?|player_score|x7|thing|Say what it holds.
“2” + “3” gives 23. Why?|They are strings, so they join|The computer is wrong|It is base 5|As numbers it is 5.
How do you make a game get harder?|Change speed by 1 each level|Hide the score|Stop the loop|Use the level variable.`),
c('Lists: many values','One name, lots of items.','memo',`
is a good thing to keep in a list|quiz questions, names in a class, high scores, items in a bag|There are many of the same kind.
needs just one variable|your lives, the time left, the level|It is one value.`,`
list = many values under one name
item = one thing in a list
index = the place of an item
append = add to the end
length = how many items
random item = any one picked by chance`,`
bag = map, key, rope. What is item 2 in Scratch?|key|map|rope|Scratch counts from 1.
In Python, what is the index of the first item?|0|1|A|Many languages count from 0.
bag has 3 items. You add a torch. What is the length?|4|3|5|3 + 1 = 4
How do you go through every item?|Use a loop|Use a mouse|Guess|Repeat as many times as the length.
You delete item 1 of map, key, rope. What is item 1 now?|key|map|rope|The rest move up.`),
c('First steps in Python','Code made of text.','snake',`
is right in Python|print("Hi"), x = 5, for i in range(3):|The computer can read it.
has a mistake|print("Hi), prnt("Hi"), x == = 5|A tiny slip stops the program.`,`
print = shows words on the screen
input = asks the user to type
syntax = the spelling and grammar of code
indent = the space at the start of a line
comment = a note for people that starts with #
syntax error = when the code is not written right`,`
What does print(3 + 4) show?|7|3 + 4|34|The sum has no quote marks.
What does print("3 + 4") show?|3 + 4|7|Nothing|In quote marks it is just text.
for i in range(3): print("Go"). How many times is Go shown?|3|2|1|range(3) is 0, 1, 2.
Which sign means times?|*|x|÷|The slash / means divide.
What does the colon tell you?|A block of code comes next|The end|Wait|The next line is indented.`),
c('Debug like a pro','Read it, trace it, test it, fix it.','lady-beetle',`
is a good way to find a bug|run one part at a time, add a print to see a value, explain it to a friend, read the error message|You learn where it goes wrong.
is a poor way to find a bug|change ten things at once, start again each time, give up|You learn nothing.`,`
bug = a mistake in a program
debug = find and fix mistakes
trace = follow the code step by step on paper
logic error = it runs but does the wrong thing
test data = values you try on purpose
edge case = a value right at the limit`,`
A loop should run 5 times but runs 4. What kind of bug is it?|Off by one|A virus|A flat battery|Check where the count starts and stops.
The program runs, but 2 + 2 shows 0. What kind of error is it?|A logic error|A syntax error|No error|It runs with the wrong answer.
Pass mark is 50. Which values are best to test?|49, 50 and 51|10, 20 and 30|100 only|Test each side of the limit.
Who found a real moth in a computer?|Grace Hopper’s team|Ada Lovelace|Bill Gates|It was in 1947 and is taped in a log book.`),
c('Game design','A goal, rules, a challenge and a reward.','video-game',`
makes a game fun|a clear goal, it gets harder bit by bit, sound when you win, a second try|You want one more go.
makes a game dull|no goal, far too easy, slow menus|Players leave.`,`
sprite = a character you can move
level = one stage of a game
mechanic = what a player does, such as jump
prototype = a rough first version
playtest = watch others play it
feedback = what the game tells you when you act`,`
Testers keep falling at the same gap. What do you do?|Make it a bit smaller|Tell them off|Make it wider|Watch where people get stuck.
What should happen when you pick up a coin?|A sound and one more point|Nothing|The game ends|Quick feedback feels good.
Which should you make first?|A rough version you can play|The box|All 20 levels|Find out if it is fun early.
How do you make a game for people who are colour blind?|Use shapes as well as colours|Use only red and green|Make it dark|About 1 in 12 boys is colour blind.`),
c('Build your game','Make it work, then make it nice.','joystick',`
is a job for the first day|move the player, stop at the walls, add a goal|The game needs these to work.
is a job for the last day|add music, polish the art, write the help page|It is extra.`,`
collision = when two sprites touch
broadcast = a message to all sprites
clone = a copy of a sprite made by code
gravity = pulls the sprite down each step
timer = counts the seconds
version = one saved stage of your work`,`
How do you make a sprite fall faster and faster?|Change its speed by −1 each time|Move it once|Hide it|Then move y by the speed.
You need 30 raindrops. What is the best way?|Clones|Draw 30 sprites|Print them|One sprite makes all the copies.
You press right and it goes left. What do you check?|The sign: 10 or −10|The sound|The screen|Plus x is right.
Why save a version each day?|You can go back if it breaks|It is fun|To fill the disk|Name them v1, v2, v3.`),
c('Cables, wireless and satellites','The internet is mostly under the sea.','satellite',`
sends data without a wire|Wi-Fi, Bluetooth, 5G, a satellite|It uses radio waves.
sends data along a cable|fibre optic, copper phone line, Ethernet|It is joined at both ends.`,`
fibre optic = thin glass that carries light
Wi-Fi = joins devices to a router by radio
Bluetooth = joins things that are close, like earphones
mobile mast = a tall aerial for phones
satellite = goes round the Earth and passes on signals
latency = the wait before data arrives`,`
How does most data cross the oceans?|Through cables on the sea bed|By satellite|By ship|Over 90% goes this way.
What carries the data in fibre optic cable?|Flashes of light|Water|Sound|Light is very fast.
Your Wi-Fi is weak upstairs. What could help?|Move closer to the router|Shout|Shut your eyes|Walls and distance weaken radio waves.
Why does a satellite call have a delay?|The signal goes up and back down|It is shy|It is sleepy|It may travel 70,000 km.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
c('Web pages with HTML','Tags tell the browser what each part is.','laptop',`
is an HTML tag|<h1>, <p>, <img>, <a>|It has pointed brackets.
is part of the style|colour, font, size, space|It is set in CSS.`,`
HTML = the language web pages are built with
CSS = sets how a page looks
tag = marks a part of a page
hyperlink = takes you to another page
browser = shows web pages
alt text = says what a picture shows`,`
Which tag makes the biggest heading?|<h1>|<h6>|<p>|h1 is the top heading.
What does <a> make?|A link|An animal|A new list|It has the address inside it.
Why write alt text?|For people who cannot see the picture|To add colour|To slow the page|A screen reader says it aloud.
What does </p> mean?|The paragraph ends|A new page|A picture|The slash closes the tag.`),
c('Who made it, and can I use it?','Being online does not make it free.','framed-picture',`
is fine to do|use your own photo, use a picture with a free licence, link to a page, ask first|You respect the maker.
is not fine|copy an essay and say it is yours, use a film clip with no permission|This is stealing or plagiarism.`,`
copyright = the maker’s right to say who may use it
Creative Commons = a licence that lets you share
plagiarism = saying another’s work is yours
credit = name the person who made it
public domain = free for all because it is old
fake news = made-up stories that look real`,`
How long does copyright last in the UK for a book?|70 years after the writer dies|1 year|For ever|Then it is in the public domain.
How do you check a surprising story?|See if other trusted sites say it too|Share it fast|Count the likes|Three good sources are better than one.
A picture shows a shark in a street. What might it be?|Edited or made by AI|A normal day|A new law|Search for the picture to see where it came from.
Which web address is a UK university?|One that ends in .ac.uk|One that ends in .shop|One that ends in .fun|Gov.uk is the government.`),
c('Artificial intelligence','It learns patterns from lots of examples.','robot',`
is something AI can help with|spot a tumour in a scan, turn speech into text, suggest a film, translate|It finds patterns fast.
is something people do better|feel care for a friend, know what is right, understand a new joke|AI does not have feelings.`,`
machine learning = a computer learns from examples
training data = the examples it learns from
chatbot = a program you can talk to
bias = unfair results from one-sided data
prompt = what you ask an AI
deepfake = a fake video that looks real`,`
You train an AI with only photos of white cats. What may it get wrong?|Black cats|White cats|Nothing|It learns only from what it sees.
Can a chatbot be wrong?|Yes, so check it|No|Only at night|It may sound sure and still be wrong.
Should you tell a chatbot your address?|No|Yes|If it is polite|Keep private things private.
You use AI for homework. What is fair?|Ask for ideas and do your own work|Hand in its words as yours|Hide it|Learning is the point.`),
c('Codes and ciphers','Scramble it so only a friend can read it.','key',`
is a kind of code|Morse code, a Caesar cipher, pigpen, binary|It stands for letters or numbers.
helps you crack a cipher|the most common letter, short words, double letters|Look for patterns.`,`
cipher = a way to swap letters
key = the secret that unlocks a code
encrypt = turn into secret code
decrypt = turn back into plain words
Enigma = the code machine used by Germany in the war
Bletchley Park = where the codes were broken`,`
Shift each letter by 1: DBU. What is the word?|CAT|DOG|DBV|D goes back to C, B to A, U to T.
Shift each letter forward by 2: HI. What do you get?|JK|FG|IJ|H, I, J and I, J, K.
Which letter is used most in English?|E|Z|Q|That helps code breakers.
Who helped to crack Enigma with a machine?|Alan Turing|Isaac Newton|Tim Berners-Lee|Thousands of women worked there too.
How many keys can a Caesar cipher have?|25|5|1,000|One for each shift, so it is easy to break.`),
c('Binary numbers','Each place is worth double the one before.','input-numbers',`
is a power of two|1, 2, 4, 8, 16, 32, 64|Keep doubling.
is not a power of two|3, 6, 10, 12, 20|You cannot reach it by doubling 1.`,`
binary = counting with only 0 and 1
bit = one 0 or 1
byte = 8 bits
ASCII = a number for each letter
kilobyte = about 1,000 bytes
pixel = one dot in a picture`,`
What is 101 in binary?|5|101|2|4 + 0 + 1 = 5
What is 1010 in binary?|10|8|20|8 + 2 = 10
How do you write 7 in binary?|111|7|101|4 + 2 + 1 = 7
How many numbers can 3 bits make?|8|3|6|From 000 to 111: 0 to 7.
What is the biggest number in one byte?|255|100|8|128 + 64 + 32 + 16 + 8 + 4 + 2 + 1
Why do computers use binary?|A switch is on or off|It looks nice|It is short|1 is on and 0 is off.`),
c('How sound and pictures become numbers','More detail means a bigger file.','headphone',`
makes a file bigger|more pixels, more colours, a longer song, a higher sample rate|There is more to store.
makes a file smaller|cut the length, compress it, use fewer colours|There is less to store.`,`
resolution = how many pixels there are
sample rate = how often sound is measured each second
compress = squeeze a file smaller
megapixel = a million pixels
MP3 = a small kind of sound file
quality = how good it looks or sounds`,`
A picture is 10 by 8 pixels. How many pixels?|80|18|108|10 × 8 = 80
Each pixel uses 1 bit. How many colours can it show?|2|1|8|0 or 1: two choices.
Each pixel uses 2 bits. How many colours can it show?|4|2|3|00, 01, 10 and 11.
Why is a video such a big file?|It is many pictures each second|It is long to say|It has a name|There are often 25 or more each second.`),
c('3D modelling','Turn it round, look from each side.','ice',`
is a 3D shape tool|cube, sphere, cylinder, cone|You build with solids.
is a thing people make with 3D models|a house plan, a game world, a new hip bone, a car|They test it before they build.`,`
x, y and z = across, along and up
workplane = the flat base you build on
rotate = turn a shape
resize = make bigger or smaller
hole = a shape that cuts another away
3D printer = builds up thin layers`,`
How do you make a mug?|Cut a smaller cylinder out of a bigger one|Stack two cubes|Draw a circle|Set the small one as a hole.
Which view shows the roof?|From the top|From the front|From under|Turn the view round.
Your model floats above the base. What do you do?|Drop it to the workplane|Print it|Add water|A printer cannot print on air.
Why do doctors use 3D prints?|To make parts that fit one person|For fun|To save paper|A hand or a hip can be made to size.`),
c('Working in the cloud','Many people, one document.','cloud',`
is good about the cloud|get your work from any device, share it, go back to an old version|It is saved on a server.
is a risk of the cloud|no internet, a shared link that leaks, a weak password|Think about who can open it.`,`
cloud = storage on computers far away
server = a computer that gives out files
sync = keep copies the same
version history = a list of old saves
edit rights = who may change it
backup = a spare copy`,`
A friend deletes your page by mistake. What do you do?|Open an older version|Cry|Start again|Version history saves the day.
You want people to read but not change it. What do you pick?|View only|Edit|Delete|Edit lets them change it.
How do you tell a partner they made a mistake?|Leave a kind comment|Delete it all|Write in capitals|Say what is good, too.
Where is the cloud really?|In big buildings full of computers|In the sky|In your phone|They are called data centres.`),
c('Technology and our planet','Gadgets need metals, power and care.','seedling',`
helps the planet|mend it, pass it on, turn it off, keep a phone for longer|Less waste and less mining.
harms the planet|bin old phones, a new one each year, leave it on all night|It wastes metal and power.`,`
e-waste = old electric things thrown away
rare metals = found in phones and hard to mine
data centre = a huge building full of servers
upgrade = swap for a newer one
refurbished = fixed up and sold again
standby = off, but still using some power`,`
What precious metal is inside phones?|Gold|Iron only|None|A tonne of phones has more gold than a tonne of gold ore.
Where should an old phone go?|To be reused or recycled|In the bin|Down the drain|Batteries in the bin can catch fire.
Why are data centres often in cold places?|They get hot and need cooling|They like snow|It is quieter|The air outside helps to cool them.
What uses a lot of phone power?|A bright screen and video|A black screen|Being off|Turn it down to save power.`),
c('People who shaped computing','All kinds of people, all kinds of ideas.','light-bulb',`
worked on early computers|Ada Lovelace, Alan Turing, Grace Hopper, Tommy Flowers|They worked before there were any home computers.
changed the way we use computers|Tim Berners-Lee, Steve Jobs, Hedy Lamarr, Gladys West|They helped with the web, phones, wireless and maps.`,`
Ada Lovelace = wrote the first program
Tommy Flowers = built Colossus
Grace Hopper = helped computers read words as code
Hedy Lamarr = a film star whose idea is linked to wireless
Gladys West = did the maths behind satellite maps
Katherine Johnson = worked out paths for space flights`,`
What was Colossus used for?|Breaking codes in the war|Playing games|Sending email|It was one of the first electronic computers.
Which one did Tim Berners-Lee invent?|The World Wide Web|The phone|The robot|He gave it away for free.
What did Gladys West’s work lead to?|GPS|The light bulb|TV|It shows you where you are.
What can you learn from them?|Try, fail and try again|Only boys can code|Be rich first|Computing is for all.`),
c('Project: plan an app','Start with a real problem.','light-bulb',`
is a good question to ask users|what is hard for you, when would you use it, what do you use now|It tells you what they need.
belongs in a plan|a drawing of each screen, who it is for, what it does, a list of jobs|Plan before you code.`,`
user = the person who will use it
wireframe = a plain sketch of a screen
feature = one thing an app can do
icon = a small picture you tap
accessible = easy for all people to use
deadline = when it must be done`,`
Your app idea does 20 things. What do you do first?|Pick the one that matters most|Do all 20|Pick a name|Start small.
Where should the main button go?|Where a thumb can reach|In a corner in tiny text|On page 5|Think of how people hold a phone.
Which text is easiest to read?|Dark on light, big and plain|Yellow on white|Tiny and curly|Good contrast helps all.
How do you share the jobs in a team?|By what each is good at and wants to learn|One does it all|By height|Check in each day.`),
c('Project: build, test, present','Show it, hear what they say, make it better.','thumbs-up',`
is useful feedback|the text is too small on page 2, I did not see the back button|You know what to fix.
is not useful feedback|it is bad, I like blue, cool|You do not know what to do.`,`
beta test = let a few people try it early
usability = how easy it is to use
pitch = a short talk to sell an idea
iterate = improve it again and again
launch = let everyone have it
evaluate = say how well it worked`,`
Four of five testers cannot find the menu. What do you do?|Move it or make it clearer|Blame them|Write a long guide|If most are lost, the design is wrong.
How do you start your pitch?|With the problem you solve|With sorry|With the code|Make people care.
What do you do when a test fails in front of the class?|Stay calm and say what should happen|Leave|Blame a friend|Have pictures ready in case.
What do you do after launch?|Listen and improve it|Forget it|Delete it|Good apps are never finished.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].computing.days=1;

COURSE[5].art=[
/* ---- autumn term ---- */
a('Sketchbook: collect and connect','Stick it, sketch it, note it.','open-book',`
belongs in a sketchbook|a quick drawing, a colour test, a leaf, a note about what went wrong|It is a place to think.
is not what a sketchbook is for|perfect work only, a maths test|It is fine to make a mess.`,`
annotate = add notes to a picture
thumbnail = a tiny quick sketch
mood board = a page of colours, pictures and textures
media = what you make art with
composition = where things go in a picture
theme = the big idea`,`
Why draw four thumbnails first?|To try different layouts fast|To use up paper|To be neat|Pick the best and make it bigger.
What is a useful note?|The blue is too strong, try more water|Nice|Done|It helps you next time.
Whose notebooks are full of flying machines and muscles?|Leonardo da Vinci|Banksy|Monet|He wrote backwards, from right to left.
You see a great crack in a wall. What do you do?|Sketch it or take a photo|Forget it|Paint over it|Artists collect ideas all the time.`),
a('Tone: hatch, cross-hatch, stipple','Build up dark bit by bit.','pencil',`
is a way to shade with a pen|hatching, cross-hatching, stippling, scribbling|You cannot press harder with ink, so you add more marks.
is a way to blend a pencil|rub with a finger, use a paper stump, light circles|The marks melt together.`,`
hatching = lines side by side
cross-hatching = lines that cross
stippling = lots of dots
contour lines = lines that follow the shape
highlight = the lightest part
cast shadow = the shadow on the ground`,`
How do you make a darker tone with dots?|Put them closer together|Make them blue|Use fewer|Less white shows.
Which pencil is the softest and darkest?|6B|2H|HB|B is for black, H is for hard.
Light comes from the left. Where is the shadow?|On the right|On the left|On top|It falls away from the light.
Why curve your hatching on an apple?|It makes it look round|It is faster|It looks sad|The lines follow the form.`),
a('Tudor portraits: Holbein','Every object tells you something.','crown',`
is a sign of power in a Tudor portrait|a wide pose, gold thread, a sword, fur|It says: I am rich and strong.
is a symbol in a Tudor portrait|a rose for the Tudors, a skull for death, a dog for loyalty|It stands for an idea.`,`
Hans Holbein = painted Henry VIII
miniature = a tiny portrait you could carry
symbol = something that stands for an idea
pose = how a person stands or sits
patron = pays an artist to work
Nicholas Hilliard = painted tiny pictures of Elizabeth I`,`
In The Ambassadors, what is the odd shape on the floor?|A stretched skull|A fish|A hat|You see it when you look from the side.
Why does Henry stand with feet wide?|To look big and strong|He is dancing|He is cold|Holbein planned it.
Henry married Anne of Cleves after he saw what?|Holbein’s portrait of her|Her letter|Her castle|He did not like her when they met.
Why did Elizabeth’s portraits never look old?|She controlled how she was shown|She never aged|They were photos|A face pattern was copied.`),
a('Draw a face from the side','The ear lines up with the eye and the nose.','bust-in-silhouette',`
is right for a face from the side|one eye like a triangle, the ear behind the middle, the lips stick out a little|Look hard at a real face.
is right for a face from the front|two eyes, both ears, the nose in the middle|It is about the same on each side.`,`
profile = a face from the side
three-quarter view = turned part way
proportion = how big each part is
silhouette = a dark shape with no detail
feature = an eye, nose or mouth
forehead = above the eyebrows`,`
Where is the eye on the head?|Half way down|Near the top|At the chin|Hair takes up the top.
What shape is the eye from the side?|Like a sideways triangle|A full oval|A square|You see only half of it.
What do coins show?|A profile|A back view|Feet|It is clear even when tiny.
How were silhouettes made in Victorian times?|Cut from black paper by lamp light|With a phone|With a mould|It was cheaper than a painting.`),
a('Colour: complementary and harmony','Opposites shout. Neighbours whisper.','artist-palette',`
is a pair of opposite colours|red and green, blue and orange, yellow and purple|They make each other look brighter.
is a set of neighbours on the wheel|yellow, orange and red|They sit calmly together.`,`
complementary = opposite on the colour wheel
analogous = next to each other on the wheel
hue = the name of a colour
saturation = how strong a colour is
tint = a colour with white
shade = a colour with black
monochrome = one colour in light and dark`,`
You want an orange boat to stand out. What sea do you paint?|Blue|Yellow|Red|Blue is the opposite of orange.
How do you dull a bright red?|Add a little green|Add white|Add yellow|Opposites cancel out.
Which colours feel cold?|Blue and green|Red and orange|Yellow and gold|They seem to move away from you.
How do you mix a natural brown?|Mix all three primaries|Black and white|Blue and white|Or mix two opposites.`),
a('Fauves and wild colour','A face can be green.','lion',`
is a Fauve painter|Henri Matisse, André Derain, Maurice de Vlaminck|They worked in France from about 1905.
is true of a Fauve picture|very bright colour, loose brush marks, simple shapes|They did not copy real colours.`,`
Fauves = wild beasts, a name from a rude critic
expressive = shows feeling
André Derain = painted London with a pink sky
impasto = thick paint
brushwork = how the paint is put on
flat colour = with no shading`,`
What did Matisse put down his wife’s nose in a portrait?|A green stripe|A gold chain|A line of dots|It splits the light side from the dark.
Why use the wrong colour?|To show a feeling|By mistake|They were colour blind|A red tree may feel hot or angry.
How do you make thick paint marks?|Use a knife or lots of paint|Add water|Use a pencil|This is impasto.
What did people think at first?|They were shocked|They slept|They all bought one|New ideas often start like that.`),
a('Two-point perspective','See the corner of a building.','houses',`
goes to a vanishing point|the top of a wall, the bottom of a wall, the edge of a roof|These lines slant.
stays straight up|the corner of a building, the side of a door, a lamp post|Upright lines stay upright.`,`
two-point perspective = with two vanishing points
vanishing point = where lines seem to meet
horizon line = your eye level
parallel = lines that never meet
foreground = the part closest to you
ruler = helps you keep lines straight`,`
Where do both vanishing points sit?|On the horizon line|At the top|On the floor|They are far apart, left and right.
What do you draw first for a building?|The closest corner|The door|The roof|Then join it to both points.
You look up at a tall tower. Where is the horizon?|Low|High|There is none|Your eyes are near the ground.
Windows further away look...|narrower and closer together|wider|the same|Everything shrinks with distance.`),
a('Printing: collagraph','Glue it, ink it, press it.','printer',`
works well in a collagraph|string, bubble wrap, corrugated card, lace|It has a texture that holds ink.
is part of making a print|roll on the ink, lay the paper, rub or press, peel it back|Do it in this order.`,`
collagraph = a print from a stuck-on collage
plate = what you print from
edition = a set of the same print
proof = a first test print
burnish = rub the back of the paper
reverse = the other way round`,`
You put the word HOT on a plate. How will it print?|Back to front|The same|Upside down|You must reverse it first.
Why seal the plate with glue?|So the ink does not soak in|To make it heavy|To smell nice|Then you can use it again.
What does 3/20 on a print mean?|Print 3 of 20|3 March|£3.20|The artist signs each one.
The print is patchy. What do you try?|A bit more ink or more pressure|A new title|Less paper|Do a proof first.`),
a('Benin art','Pictures in brass tell the story of kings.','framed-picture',`
is seen on Benin art|leopards, warriors, mudfish, the Oba|Each has a meaning.
is a way to add detail to metal or clay|scratch lines, press patterns, add small balls|It catches the light.`,`
relief = a picture that sticks out from a flat base
cast = make a shape in a mould
Oba = the king of Benin
motif = a shape used again and again
low relief = sticks out only a little
regalia = the special clothes of a king`,`
Why is the Oba shown bigger than the rest?|He is the most important|He was a giant|He is closer|Size shows rank.
What does the leopard stand for?|The power of the Oba|Fear|A pet shop|It is king of the forest.
How can you make a relief at school?|Press foil over card and string|Paint flat|Cut paper dolls|Foil shows each bump.
Which modern artist was moved by African masks?|Picasso|Turner|Holbein|It helped to start Cubism.`),
a('Clay: tiles and relief','Score, slip, press.','amphora',`
joins two bits of clay|scratch both sides, add slip, press and smooth|If not, they fall off in the kiln.
makes a pattern in clay|a fork, a shell, a leaf, a stamp|Press it in while it is soft.`,`
slip = runny clay used as glue
score = scratch the clay
kiln = a very hot oven for clay
glaze = a glassy coat
leather-hard = half dry clay
bisque = clay fired once`,`
Why do you squeeze out air bubbles?|They can make it crack or burst|They look funny|They are heavy|Hot air swells in the kiln.
How thick should a tile be?|About 1 cm all over|5 cm|As thin as paper|Even clay dries evenly.
What does a glaze do?|Makes it shiny and holds water|Makes it soft|Makes it bend|It melts into glass.
When is the best time to carve?|When it is leather-hard|When it is wet|After it is fired|It is firm but not dry.`),
a('Still life with a message','A skull, a candle, a clock.','candle',`
means time is running out in an old picture|an hourglass, a burnt candle, a wilting flower, a skull|These paintings are called vanitas.
is about a rich life|a gold cup, grapes, a silk cloth, a lute|It also says: you cannot keep it.`,`
vanitas = a still life about how short life is
still life = a picture of things that do not move
arrange = put in a good order
overlap = one thing in front of another
texture = how it feels or looks to feel
Dutch Golden Age = the 1600s in Holland`,`
What would you put in a still life about you?|Things that show who you are|Anything at all|Only fruit|Each one tells a part of your story.
How do you make glass look real?|Paint sharp white highlights|Paint it blue|Leave it out|Look at the shapes of light in it.
How many things look best, many artists say?|An odd number|100|None|Three or five feels lively.
Why put a cloth under it?|It leads the eye and links the shapes|To keep warm|To hide the table|Folds add light and dark.`),
a('Winter: snow scenes by Bruegel','Hunters, skaters and bare trees.','snowflake',`
makes a picture feel cold|blue shadows, bare branches, grey sky, small dark figures|The colours do the work.
makes a picture feel deep|big things in front, small things far away, pale hills|Your eye travels in.`,`
Pieter Bruegel = painted village life in the 1500s
Hunters in the Snow = one of the first great snow pictures
atmospheric perspective = far things look paler
detail = a small thing to find
scene = a place with something going on
resist = wax that keeps paint off`,`
What colour are shadows on snow?|Blue|Black|Brown|They pick up the sky.
How can you keep snow white in watercolour?|Leave the paper blank|Paint it last with black|Use a pen|Or draw with a wax candle first.
Where are the skaters in Hunters in the Snow?|Far below on the ponds|In the sky|In front|They are tiny, so they look far away.
How do you make spots of falling snow?|Flick white paint off a brush|Use a ruler|Rub it out|Cover the table first!`),
a('Christmas cards and paper engineering','A fold can move.','christmas-tree',`
makes paper stand up|a tab, a pleat, a box fold, a V-fold|It pops as the card opens.
is a good card design|one clear idea, two or three colours, space round the words|Less is more.`,`
crease = a sharp fold
mountain fold = points up
valley fold = points down
paper engineer = designs pop-ups
stencil = a cut-out shape to paint through
layout = where words and pictures go`,`
Who sent the first printed Christmas card in 1843?|Henry Cole|Henry VIII|Santa|He was too busy to write letters.
How do you get a crisp fold?|Score it first and use a ruler|Fold it fast|Wet it|A score is a light line.
Your pop-up sticks out of the closed card. What is wrong?|It is too long|It is too red|It is too short|Measure from the fold.
How do you make 20 the same?|Use a stencil or a print|Draw each one|Trace with your eyes shut|It saves time.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
a('Space art','Swirls, planets and stars.','ringed-planet',`
can make a night sky|marbling, chalk on black paper, flicked paint, sponge prints|Try each one first.
is a space picture by a famous artist|Starry Night by Van Gogh, Constellations by Miró, Space Man by Peter Thorpe|They all looked up.`,`
Peter Thorpe = paints bright rockets
Joan Miró = made pictures of dots, stars and lines
marbling = ink that floats on water
abstract = does not look like a real thing
contrast = a big difference, like black and white
gradient = one colour melts into another`,`
How do you make a planet look like a ball?|Shade one side and blend|Draw a ring only|Use one flat colour|Light comes from the star.
Which paper makes chalk stars glow?|Black|White|Yellow|Contrast makes it pop.
How do you make a swirl in marbling?|Drag a stick through the ink|Blow it dry|Use a ruler|Then lay the paper on top.
What did Alan Bean do after he walked on the Moon?|Painted it|Sang about it|Sold it|He mixed in real Moon dust.`),
a('Maya art and masks','Jade, feathers and serpents.','performing-arts',`
is seen in Maya art|a feathered serpent, a jaguar, a sun face, glyphs|They stood for gods and power.
was a material for a Maya mask|jade, shell, obsidian, wood|Green stood for life and maize.`,`
mosaic = a picture from small pieces
Kukulkan = the feathered serpent god
mural = a painting on a wall
Bonampak = a place with bright Maya wall paintings
symmetry = the same on both sides
headdress = a big thing worn on the head`,`
Why was jade so special to the Maya?|It is the colour of new maize|It is soft|It is cheap|It meant life.
How can you make a paper mosaic?|Stick small bits with little gaps|Use one big sheet|Paint dots|Vary the greens.
What is Maya blue famous for?|It has not faded in 1,000 years|It is invisible|It glows|It is made from a plant and a clay.
How do you make a mask symmetrical?|Fold the paper and cut both sides at once|Close one eye|Use one colour|Open it to see both halves.`),
a('Frida Kahlo','I paint myself because I am so often alone.','hibiscus',`
is seen in Frida Kahlo’s pictures|monkeys, bright flowers, a joined eyebrow, Mexican dress|She painted her own life.
is a fact about her|she had a bad bus crash, she painted in bed, she lived in a blue house|She turned pain into art.`,`
Frida Kahlo = a painter from Mexico
self-portrait = a picture of yourself
Diego Rivera = her husband, who painted huge walls
Casa Azul = the Blue House in Mexico City
folk art = made by ordinary people
identity = what makes you who you are`,`
How many of her paintings are of herself?|About a third|None|All|She made about 55 self-portraits.
What did she have over her bed?|A mirror|A lamp|A map|So she could see her own face.
What do the animals in her pictures show?|Friends and feelings|Her zoo trip|Her food|She had pet monkeys, dogs and parrots.
What would you add to a self-portrait?|Things that matter to you|A random car|Nothing|It is about more than a face.`),
a('Murals and Diego Rivera','Art as big as a wall.','brick',`
is good for a mural|a story about the town, bold shapes, strong outlines, a team of painters|People see it from far off.
is hard about a mural|the size, the weather, reaching the top|You need a plan and a safe platform.`,`
mural = a painting on a wall
fresco = paint on wet plaster
grid method = copy square by square
scaffold = a platform to stand on
scale up = make bigger and keep the shape
community = people who live close by`,`
How do you scale up a small drawing?|Draw a grid on both|Guess|Trace it|Each square is copied on to a bigger one.
A 10 cm drawing becomes a 2 m mural. How many times bigger?|20|2|200|200 ÷ 10 = 20
What did Rivera paint about?|Workers and the history of Mexico|Only cats|The sea bed|He wanted all people to see art.
Who painted the ceiling of the Sistine Chapel?|Michelangelo|Matisse|Moore|It took four years.`),
a('Architecture: Zaha Hadid and Gaudí','Must a building have straight lines?','cityscape',`
is by Zaha Hadid|the London Aquatics Centre, the Guangzhou Opera House|It has long curves.
is by Antoni Gaudí|the Sagrada Família, Park Güell, Casa Batlló|It is in Barcelona, with shapes from nature.`,`
architect = designs buildings
façade = the front of a building
Zaha Hadid = an architect from Iraq called the Queen of the Curve
Antoni Gaudí = an architect from Spain
elevation = a flat drawing of one side
Hundertwasser = put trees on roofs and hated straight lines`,`
When did they start to build the Sagrada Família?|1882|1066|2012|People are still working on it.
Where did Gaudí get his ideas?|From trees, shells and bones|From trains|From maths tests|The pillars look like trees.
What must a good building be?|Strong, useful and good to look at|Tall|Grey|A Roman called Vitruvius said this.
What does a plan drawing show?|The rooms from above|The front|The inside of a wall|An elevation shows one side.`),
a('Sculpture: Anthony Gormley and the body','What can a figure say with no face?','person-standing',`
is by Antony Gormley|the Angel of the North, Another Place, Field|He often starts with his own body.
is a way to build a figure|wire and foil, clay, plaster strips, card|Start with a strong inside.`,`
Antony Gormley = made the Angel of the North
armature = the frame inside a sculpture
scale = how big it is
life-size = as big as in real life
site-specific = made for one place
installation = art that fills a space`,`
How wide are the wings of the Angel of the North?|54 metres|5 metres|540 metres|It is about as wide as a jumbo jet.
Another Place has 100 iron men. Where are they?|On a beach near Liverpool|On a roof|In a wood|The sea covers them at high tide.
How do you stop a wire figure from falling?|Give it wide feet or a base|Make it tall|Paint it|Think of its centre of gravity.
What can a bent back show?|Sadness or old age|Joy|Speed|The body speaks without words.`),
a('Textiles: quilts and stories','Each square is a memory.','thread',`
is a way to decorate cloth|appliqué, embroidery, tie-dye, printing|You can use more than one.
is a kind of textile art|a quilt, a tapestry, a banner, a kente cloth|It can tell a story.`,`
quilt = two layers with padding in between
appliqué = shapes sewn on top of cloth
embroidery = pictures in thread
Faith Ringgold = made story quilts
patchwork = small pieces sewn together
kente = bright woven cloth from Ghana`,`
What did Faith Ringgold put round her quilts?|The words of the story|Bells|Leaves|Tar Beach is about a girl who flies over New York.
What was the AIDS Memorial Quilt for?|To remember people who died|To keep warm|To sell|Each panel is for one person.
What does each kente pattern have?|A name and a meaning|A price|A smell|Gold can stand for wealth.
Which stitch gives a strong neat edge?|Blanket stitch|Running stitch|No stitch|It loops over the edge.`),
a('Pop art: Lichtenstein','Whaam! Comics on the wall.','speech-balloon',`
is seen in Lichtenstein’s work|dots, thick black lines, speech bubbles, red, blue and yellow|It looks like a comic.
is seen in Warhol’s work|soup cans, faces in rows, screen prints|He liked things from shops and film stars.`,`
Roy Lichtenstein = turned comics into huge paintings
Ben Day dots = tiny dots used to print colour
onomatopoeia = a word that sounds like the noise
Andy Warhol = printed soup cans
consumerism = always buying more things
bold = strong and clear`,`
How many main colours did Lichtenstein often use?|Three, with black and white|None|Fifty|The primary colours.
How do you make even dots?|Paint through a mesh or a stencil|Splash|Use a wide brush|Or use the end of a pencil.
Which word would suit a crash?|Kapow!|Shhh|Hello|Draw it in jagged letters.
Is it fair to copy a comic and call it art?|People still argue about it|No one cares|Yes, always|The comic artists were not named.`),
a('Photography: tell a story','Think before you click.','camera',`
makes a stronger photo|get closer, use side light, put the subject off the middle, a plain background|It helps you see what matters.
makes a weaker photo|a finger on the lens, a pole behind a head, the sun behind a face|Look round the edges first.`,`
rule of thirds = put the subject on a grid line
viewpoint = where you take it from
focus = the sharp part
crop = cut off the edges
Dorothea Lange = took Migrant Mother in 1936
photomontage = one picture from many photos`,`
Which light is softest?|Early morning or a cloudy day|Noon in July|A torch|Midday sun gives hard shadows.
Take a photo of a dog. Where do you put the camera?|Low, at its eye level|Up high|Behind it|You enter its world.
What did Migrant Mother make people do?|Send food and help|Laugh|Buy cameras|One picture can change minds.
How do you make a photomontage like David Hockney?|Join many small photos of one thing|Take one blurry one|Use a filter|Each has a slightly different view.`),
a('Digital painting','Undo is your friend.','laptop',`
is easy on a screen but hard on paper|undo a mistake, copy a shape, change every blue at once, zoom in|The computer helps.
is easy on paper but hard on a screen|feel the texture, build up thick paint, mix by accident|Real things surprise you.`,`
layer = a clear sheet you paint on
opacity = how see-through something is
palette = the colours you choose
stylus = a pen for a screen
brush preset = a ready-made kind of brush
export = save it as a picture file`,`
Why draw the outline on its own layer?|You can colour under it|To save power|To hide it|Then you can change one without the other.
What does 50% opacity look like?|Half see-through|Solid|Invisible|You see what is under it.
What did David Hockney use to draw spring in Yorkshire?|An iPad|A spade|A phone box|He printed them very big.
How do you keep from losing work?|Save often|Close it fast|Turn off|Keep a copy too.`),
a('Art from recycled things','One person’s rubbish...','recycling-symbol',`
is a good find for a sculpture|bottle tops, old keys, driftwood, broken toys|Clean it first.
is not safe to use|broken glass, rusty nails, old batteries|It can cut or burn you.`,`
found object = a thing not made for art
assemblage = a sculpture from joined things
El Anatsui = makes shining cloth from bottle tops
upcycle = turn waste into something better
Marcel Duchamp = put a toilet in a show
Louise Nevelson = painted boxes of wood all black`,`
Where does El Anatsui come from?|Ghana|Norway|Japan|He works in Nigeria.
Why paint all the parts one colour?|To make them look like one thing|To save time|To hide a price|Nevelson used black, white or gold.
What did Duchamp want to ask?|What is art?|Where is the loo?|Who pays?|It was called Fountain, in 1917.
What message can rubbish art have?|We throw away too much|Buy more|Be quiet|The material is part of the meaning.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
a('Victorian art: William Morris and tiles','Have nothing in your house that is not useful or beautiful.','blossom',`
is seen in a Morris design|birds, curling leaves, flowers, a pattern with no gaps|He looked at real gardens.
is true of the Arts and Crafts movement|made by hand, good materials, shapes from nature|They disliked cheap factory goods.`,`
Strawberry Thief = a Morris pattern with birds
repeat = one unit of a pattern
half-drop = the next row starts half way down
block printing = stamp with a carved block
Arts and Crafts = a movement for hand-made things
wallpaper = paper for walls`,`
What gave Morris the idea for Strawberry Thief?|Thrushes that stole his fruit|A robber|A cake|He let the birds stay.
How do you test a repeat?|Put copies side by side|Turn it over|Fold it|The edges must join up.
Why do some patterns use a half-drop?|It hides the rows|It is quicker|It uses less ink|Your eye does not see stripes.
How many blocks could one wallpaper need?|One for each colour, up to 30 or more|Only one|1,000|That is why it cost a lot.`),
a('Turner: steam and light','He painted weather.','locomotive',`
is seen in a late Turner|mist, glowing sky, blurry shapes, thin layers|You feel it more than you see it.
is a painting by Turner|Rain, Steam and Speed, The Fighting Temeraire|He loved ships, trains and storms.`,`
J. M. W. Turner = called the painter of light
glaze = a thin see-through layer
wash = watery paint over a big area
wet on wet = paint on to damp paper
sublime = both beautiful and scary
Turner Prize = a prize for new British art`,`
What runs in front of the train in Rain, Steam and Speed?|A hare|A dog|A cow|You have to look hard for it.
How do you make mist in watercolour?|Wet the paper and lift colour with a tissue|Use black pen|Press hard|The edges stay soft.
Which bank note shows Turner?|£20|£5|£50|It came out in 2020.
What does the old ship in The Fighting Temeraire stand for?|The end of the age of sail|A new war|A holiday|A steam tug pulls it to be broken up.`),
a('Impressionist light: Morisot and Cassatt','Paint quickly before the light changes.','sun',`
was an Impressionist|Berthe Morisot, Mary Cassatt, Claude Monet, Camille Pissarro|They showed together in Paris.
is true of an Impressionist picture|short quick marks, everyday life, coloured shadows|They painted outside.`,`
Berthe Morisot = painted family life with quick marks
Mary Cassatt = an American who painted mothers and children
en plein air = painted outside
Salon = the official show in Paris
series = many pictures of one thing
optical mixing = your eye blends the colours`,`
Why could Morisot not paint in cafés alone?|Women were not free to go|She hated coffee|She was ill|So she painted homes and gardens.
What made painting outside easy?|Paint in tubes|The phone|Umbrellas|Before 1841 artists used pig bladders.
Why did Monet paint one haystack 25 times?|To catch the light at each hour|He forgot|He sold hay|Each one has new colours.
What did the critics think of the first show?|It looked unfinished|It was perfect|It was too dark|The word Impressionist began as a joke.`),
a('Mixed media landscapes','Paint, paper, thread and sand.','sunrise-over-mountains',`
can add texture to a landscape|sand in paint, torn tissue, string, a dry brush|You can feel it.
is a way to show distance|paler colours, smaller shapes, less detail|The front is strong and clear.`,`
mixed media = more than one material in a picture
tissue paper = thin paper that you can see through
PVA = white glue that dries clear
background = the part furthest away
Kurt Jackson = paints Cornwall outside in all weather
dry brush = scratchy marks with little paint`,`
What do you do first?|The background|The tiny details|The frame|Work from back to front.
How do you make a rough stone wall?|Print with torn card|Use a wet wash|Use a ruler|Turn it a little each time.
How do you stop paper from curling?|Tape it down before it gets wet|Iron it wet|Fold it|Let it dry flat.
What does Kurt Jackson write on his pictures?|Notes about the weather and place|His lunch|Nothing|It is like a diary.`),
a('Chinese brush painting','Few strokes, lots of feeling.','panda',`
is one of the Four Treasures|brush, ink, paper, ink stone|A scholar’s desk had all four.
is one of the Four Gentlemen plants|bamboo, orchid, plum blossom, chrysanthemum|They stand for the seasons and good ways to be.`,`
calligraphy = beautiful writing
ink stick = rubbed with water to make ink
rice paper = thin paper that soaks up ink
seal = a red stamp with a name
scroll = a long picture you roll up
negative space = the empty part of a picture`,`
Why is a lot of paper left empty?|The space can be mist, sky or water|They ran out of ink|To save time|It lets the mind fill it in.
How do you hold the brush?|Upright|Flat|In your fist|Then you can press for thick and lift for thin.
How do you paint a bamboo stem?|One stroke for each part, with a small stop|Many tiny dots|With a ruler|Lift at each joint.
Can you rub out a mistake?|No, so think first|Yes|With water|Breathe, then paint.`),
a('Islamic geometry','A compass, a ruler and patience.','star',`
is used to make a geometric pattern|a circle, a grid, a star, a straight edge|You start with a circle.
is seen in Islamic art|eight-pointed stars, tiles, plant curls, fine writing|It has no people in a mosque.`,`
compass = draws circles
tessellate = fit together with no gaps
arabesque = curling leaves that go on and on
Alhambra = a palace in Spain full of tiles
rotational symmetry = looks the same as you turn it
zellige = small cut tiles from Morocco`,`
How do you make an eight-pointed star?|Put one square over another, turned 45°|Draw 8 circles|Fold a triangle|It is found all over the Muslim world.
Which shapes tessellate on their own?|Squares, triangles and hexagons|Circles|Pentagons that are regular|Circles leave gaps.
How do you split a circle into six?|Walk the compass round it|Guess|Use a spoon|The radius fits round exactly six times.
Which artist was inspired by the Alhambra?|M. C. Escher|Turner|Lowry|He turned tiles into birds and fish.`),
a('Movement: Futurists and flick books','Show speed on a still page.','person-running',`
makes a drawing look fast|repeated legs, slanting lines, blurred edges, streaks|Your eye fills in the rest.
makes a drawing look still|flat lines, upright shapes, lots of empty space|It feels calm.`,`
Futurism = art about speed and machines, from Italy
Giacomo Balla = painted a dog with many legs
flick book = pages that move when you flip them
Eadweard Muybridge = took photos of a horse running
frame = one picture in an animation
sequence = pictures in order`,`
What did Muybridge’s photos prove?|All four hooves leave the ground|Horses have five legs|Horses fly|Painters had got it wrong.
A flick book has 24 pages and shows 12 each second. How long is it?|2 seconds|12 seconds|36 seconds|24 ÷ 12 = 2
What do you change on each page?|Only a tiny bit|Everything|The paper|Big jumps look jerky.
What is Balla’s dog doing?|Walking on a lead|Sleeping|Swimming|Its legs are a blur.`),
a('Art and protest','A picture can shout.','megaphone',`
is art with a message|Picasso’s Guernica, a poster for votes, a mural for peace|It wants you to think or act.
makes a poster strong|few words, one clear picture, bold colours|You get it in three seconds.`,`
Guernica = Picasso’s huge painting against war
propaganda = art that pushes one view
slogan = a short phrase you remember
Käthe Kollwitz = drew the pain of war
Keith Haring = drew bold dancing figures
Hew Locke = covers statues and boats with new meanings`,`
Why is Guernica black, white and grey?|It is like a newspaper and feels sad|He had no paint|It was a print|A town was bombed in 1937.
What did Keith Haring draw on first?|Empty black boards in the subway|His car|A beach|He wanted art to be for everyone.
Which slogan is best?|Save our bees!|It would be nice if perhaps we helped bees|Bees are insects|Short and strong.
What do you ask when you see such a picture?|Who made it and why?|How much is it?|Is it wet?|It wants to change your mind.`),
a('Yinka Shonibare and Chris Ofili','British artists with roots in Africa.','thread',`
is by Yinka Shonibare|Nelson’s Ship in a Bottle, people in bright printed cloth|He asks who we are and where things come from.
is seen in Chris Ofili’s work|glitter, dots, layers, map pins|He won the Turner Prize in 1998.`,`
Yinka Shonibare = an artist from London and Lagos
Dutch wax cloth = bright cloth made in Europe, loved in West Africa
heritage = what is passed down to you
Lubaina Himid = the first Black woman to win the Turner Prize
Steve McQueen = photographed every Year 3 class in London
culture = the way of life of a group`,`
What is surprising about Dutch wax cloth?|Its story joins Indonesia, Europe and Africa|It is made of wax|It is Dutch food|Things we think are from one place are often from many.
What sails does Nelson’s ship have in the bottle?|Bright African print cloth|Plain white|Black|It is about how the sea brought people together.
What did Steve McQueen ask Year 3 pupils to do?|Sit for a class photo|Paint a wall|Run a race|There were over 76,000 children.
How could you show your heritage?|With patterns, food, words or places you know|With a price|With silence|Ask your family for stories.`),
a('Design a stamp, a coin or a flag','Small space, big idea.','triangular-flag',`
is good flag design|two or three colours, one simple shape, easy to draw from memory|You know it from far away.
makes a flag hard to use|lots of tiny words, ten colours, a detailed photo|From far away it is just a blur.`,`
emblem = a sign for a country or a group
logo = a sign for a company
vexillology = the study of flags
commemorate = help people to remember
border = the edge of a design
Union Jack = joins three crosses`,`
Which crosses are in the Union Jack?|St George, St Andrew and St Patrick|St David only|Four crosses|Wales is not shown.
Which UK flag has a dragon?|Wales|Scotland|England|It is red on white and green.
Whose head is on every new UK stamp?|The King|The postman|Shakespeare|The UK is the only land that leaves its name off its stamps.
How do you test a small design?|Look at it from across the room|Lick it|Make it huge|If it is a blur, make it simpler.
Why are coins hard to design?|There is no colour and little space|They are square|They are soft|Use clear shapes and lines.`),
a('Talk about art','I see, I think, I wonder.','thinking-face',`
is something you see|a red boat, thick paint, two children, a dark sky|Anyone could point to it.
is what you think it means|it feels lonely, the storm may be anger, she misses home|You need a reason from the picture.`,`
critique = say what works and why
interpret = say what you think it means
focal point = where your eye goes first
style = the artist’s own way of working
influence = when one artist gives ideas to another
curator = chooses and hangs the art`,`
What is a strong comment?|The diagonal lines make it feel unsafe|It is nice|I hate it|It gives a reason.
Two people see different things. Who is right?|Both can be|The teacher|Nobody|Art can have many meanings.
How long do most people look at a picture in a gallery?|Under 30 seconds|1 hour|1 day|Try five minutes and see what you find.
Where do you look for more clues?|The title, the date and the life of the artist|The shop|The door|Look first, then read.`),
a('Put on a show','Choose, mount, label, invite.','framed-picture',`
helps a picture look its best|a plain mount, space round it, eye level, good light|The art should be the star.
goes on a label|the title, the artist, the date, the materials|Keep it short.`,`
mount = the card border round a picture
gallery = a place to show art
artist’s statement = a few lines about your work
theme = what links the works
opening night = the first evening of a show
portfolio = a folder of your best work`,`
How do you pick ten works from fifty?|Look for what fits the theme|Take the biggest|Take the first ten|Leave space for each one.
How high should the middle of a picture be?|About 145 cm for adults, lower for children|On the floor|3 m|It should meet your eyes.
What goes in an artist’s statement?|What you made, how and why|Your phone number|A sorry|Three or four sentences will do.
What do you do with your old work?|Compare it with your new work|Bin it all|Hide it|You will see how far you have come.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].art.days=1;

COURSE[5].dt=[
/* ---- autumn term ---- */
d('Research that matters','Find out before you draw.','magnifying-glass-tilted-left',`
is research you do yourself|an interview, a survey, taking a product apart, a test|It is called primary research.
is research others have done|a book, a website, a shop review|It is called secondary research.`,`
primary research = you find it out yourself
secondary research = someone else found it out
target user = the person it is for
market = the people who might buy it
criteria = what it must do to be good
disassemble = take apart to see how it works`,`
You make a bag for Gran. Who do you ask?|Gran|Your teacher|The shop|She is the user.
Which question gives the most useful answer?|What do you find hard to carry?|Do you like bags?|Is red nice?|Ask open questions.
Why take a torch apart?|To see how the parts fit|To break it|To sell it|Draw each part as you go.
Ten people of 20 want pockets. What per cent is that?|50%|10%|20%|Half of them.`),
d('The design specification','A list your product must pass.','memo',`
is a clear rule for a product|it must hold 1 litre, it must cost less than £3, it must fit a child’s hand|You can test it.
is not clear enough|it must be nice, it must be quite big, it must be good|How would you check it?`,`
specification = the list of what a product must do
function = what it is for
aesthetics = how it looks
constraint = something that limits you
durable = lasts a long time
ergonomic = fits the body well`,`
Why write it before you make?|So you can check it at the end|To fill a page|To choose a name|Each line is a test.
Which one is about ergonomics?|The handle fits a small hand|It is blue|It costs £2|It is about the body.
Which one is a constraint?|You have only two hours|You like cats|It is sunny|It limits what you can do.
What does the F stand for in ACCESS FM?|Function|Fabric|Fun|It is a checklist for designers.`),
d('Exploded and cross-section drawings','Show the inside and how it fits.','triangular-ruler',`
is a drawing that shows the parts|an exploded drawing, a cross-section|You can see how it is put together.
is a drawing that shows the look|a sketch with colour, a drawing of the front|You can see what it will be like.`,`
exploded drawing = parts pulled apart but in line
cross-section = as if it were cut in half
isometric = a 3D drawing with 30° lines
annotate = add labels and notes
dimension = a size written on a drawing
prototype = a first model to test`,`
Which drawing shows the filling of a sandwich?|A cross-section|A front view|A top view|It is cut through.
What do dotted lines show?|Edges you cannot see|Mistakes|Cuts|They are hidden lines.
Which units do designers use for small things?|Millimetres|Metres|Miles|They avoid decimal points.
A drawing is 1:10. The table is 12 cm on paper. How long is it really?|120 cm|12 cm|1.2 cm|12 × 10 = 120`),
d('Bridges: spread the load','Push, pull, bend and twist.','bridge-at-night',`
is a kind of bridge|beam, arch, suspension, truss|Each carries the load in its own way.
is a force in a structure|compression, tension, torsion|Structures push, pull and twist.`,`
compression = a squashing force
tension = a pulling force
truss = a frame of triangles
abutment = the strong end of a bridge
span = the gap a bridge crosses
torsion = a twisting force
load = the weight it must carry`,`
What force is in the cables of a suspension bridge?|Tension|Compression|Friction|They are pulled tight.
What force is in the stones of an arch?|Compression|Tension|None|They push on each other.
Why use triangles?|They do not change shape|They look sharp|They are cheap|A square can be pushed over.
Your bridge of 20 g holds 1 kg. How many times its own weight?|50|20|5|1,000 ÷ 20 = 50`),
d('Build a truss bridge','Straws, sticks and triangles.','hammer-and-wrench',`
makes a joint stronger|a card gusset, more glue area, a clamp while it dries|Most bridges break at a joint.
makes a fair test of a bridge|the same span, the same place for the load, add weight slowly|Then you can compare.`,`
gusset = a small plate that makes a corner strong
strut = a part that is squashed
tie = a part that is pulled
deck = the part you walk on
fail = break under a load
reinforce = make stronger`,`
The middle sags. What do you add?|Triangles above or below|Paint|A longer span|They pass the load to the ends.
Why build both sides over the same drawing?|So they match|To save paper|To be fast only|Uneven sides twist.
Where do you put the load in a test?|In the middle|At one end|Beside it|That is its weakest place.
How do you find the best design?|Strength for its weight|The prettiest|The heaviest|Load ÷ weight tells you.`),
d('Textiles: pattern pieces','Draw it, add extra, pin it, cut it.','scissors',`
is a joining stitch|back stitch, running stitch, overstitch|It holds two pieces.
is a decorating stitch|cross stitch, chain stitch, satin stitch|It makes a picture or a pattern.`,`
template = a shape you cut round
seam allowance = the extra edge for sewing
right side = the side you want to see
tack = big loose stitches to hold it for now
hem = a folded edge
fastening = a button, zip or popper`,`
Why sew with the right sides together?|The seam is hidden when you turn it out|It is faster|It is prettier inside|Then it looks neat.
Your pocket is 10 cm wide and needs 1 cm extra each side. How wide do you cut?|12 cm|11 cm|10 cm|10 + 1 + 1 = 12
Which fastening is easiest for a small child?|Velcro|Laces|Tiny buttons|It just presses shut.
Which stitch is strongest by hand?|Back stitch|Running stitch|Tacking|It goes back over itself.`),
d('Make a soft toy or a phone case','Measure twice, cut once.','teddy-bear',`
is a step before you sew|make a template, pin it, cut the cloth, tack|It must be ready first.
is a step after you sew|snip the corners, turn it out, stuff it, close the gap|It comes at the end.`,`
felt = cloth that does not fray
fray = when threads come loose at an edge
stuffing = fills a toy
pins = hold cloth in place
thimble = protects your finger
appliqué = a shape sewn on top`,`
Why leave a gap in the seam?|To turn it out and put in the stuffing|To let in light|By mistake|Then close it by hand.
Why must eyes on a baby’s toy be sewn, not buttons?|A baby could choke on a button|Buttons are ugly|Buttons cost more|Safety comes first.
Why is felt good for beginners?|It does not fray|It is see-through|It stretches a lot|You do not need a hem.
How do you check a phone case will fit?|Make a paper one first|Hope|Cut the cloth big|Paper is cheap.`),
d('Food from many lands','Each place cooks with what grows there.','globe-with-meridians',`
is a staple food|rice, bread, pasta, maize, potatoes|It fills you and gives energy.
adds flavour|cumin, garlic, basil, chilli|You need only a little.`,`
staple = the main food people eat
cuisine = a style of cooking
spice = from a seed, bark or root
herb = from a leaf
ferment = let good microbes change a food
import = bring in from another country`,`
Which staple fits Mexico?|Maize|Rye|Oats|Tortillas are made from it.
Which food is made by fermenting?|Yoghurt|Boiled egg|Apple juice|Kimchi and sourdough are too.
Which dish comes from Nepal?|Dal bhat|Paella|Sushi|It is lentils and rice.
Why did spices once cost so much?|They came a very long way|They were gold|They were rare animals|Ships and camels carried them.`),
d('Cook: a sauce and pasta','Chop, fry, simmer, taste.','spaghetti',`
is safe in a kitchen|claw grip, dry hands near plugs, pan handles turned in, long hair tied back|It stops accidents.
is a danger in a kitchen|a knife in a full sink, a wet floor, a loose sleeve near a flame|Think ahead.`,`
simmer = cook just below boiling
sauté = fry fast in a little oil
season = add salt, herbs or spice
al dente = firm when you bite
bridge hold = fingers over the food, knife under
drain = pour off the water`,`
Which grip do you use to slice an onion half?|The claw|A fist|Two fingers|Tuck in your fingertips.
A recipe for 4 needs 300 g of pasta. How much for 6?|450 g|600 g|302 g|300 ÷ 4 = 75, and 75 × 6 = 450.
How do you make it healthier?|Add more vegetables and less salt|Add more cheese|Add sugar|You could hide a carrot in it!
Why cook the onion first?|It gets soft and sweet|It looks nice|To make you cry|Hard food needs more time.`),
d('Food labels and nutrition','Read the small print.','receipt',`
is in the traffic light label|fat, saturated fat, sugar, salt|Red means a lot.
must be on a food packet|a use by or best before date, a list of ingredients, allergens in bold|It is the law.`,`
nutrient = something in food your body needs
kilocalorie = a unit of energy in food
use by = do not eat after this day
best before = still safe, but not as good
allergen = can make some people ill
portion = how much for one person`,`
Ingredients: sugar, wheat, oil. What is there most of?|Sugar|Wheat|Oil|They go from most to least.
How much sugar a day is the most for ages 7 to 10?|About 24 g|100 g|5 kg|That is about 6 cubes.
A can has 35 g of sugar. How many 5 g teaspoons is that?|7|5|35|35 ÷ 5 = 7
Milk is one day past its use by date. What do you do?|Do not drink it|Drink it|Smell it and drink|Use by is about safety.`),
d('Mechanical systems: cams and cranks','Round and round turns to up and down.','gear',`
is a shape of cam|a pear, a snail, an egg, an off-centre circle|Each moves the follower in its own way.
is a kind of movement|rotary, linear, oscillating, reciprocating|Round, straight, swinging, back and forth.`,`
cam = a shaped wheel on an axle
follower = rides up and down on the cam
crank = a handle that turns a shaft
rotary = round and round
linear = in a straight line
oscillating = swinging from side to side
reciprocating = back and forth`,`
What does a snail cam do?|Lifts slowly, then drops|Spins fast|Stays still|The step makes it fall.
What kind of motion does a swing have?|Oscillating|Rotary|Linear|It swings to and fro.
The follower wobbles. What do you add?|A tube to guide it|A bigger cam|More paint|It must slide straight.
How many times does an egg cam lift in one turn?|Once|Four times|Never|It has one bump.`),
d('Make a moving scene','Hide the works, show the story.','performing-arts',`
helps the cam box run well|a square frame, a straight axle, a smooth follower, a firm handle|Measure with care.
makes the cam box stick|a bent axle, holes that do not line up, glue on the shaft|It rubs and stops.`,`
automaton = a machine that moves like a living thing
axle = the rod a wheel sits on
bench hook = holds wood as you saw
junior hacksaw = a small saw
dowel = a round wooden rod
try square = checks a right angle`,`
Two fish must jump at different times. What do you do?|Set the cams at different angles|Use one cam|Paint them|One is up when the other is down.
How do you saw safely?|Use a bench hook and slow strokes|Hold it in the air|Press hard|Keep fingers behind the blade.
How do you check a corner is square?|With a try square|By eye|With a cup|A frame that leans will jam.
What is the best order?|Frame, axle, cams, follower, scene|Scene, paint, frame|All at once|Test it before you decorate.`),
d('Evaluate against the plan','Go back to your specification.','thumbs-up',`
is a useful comment|the handle broke at 2 kg, it took 5 seconds to open, the user could not reach the switch|It gives facts.
is not useful|I like it, it is fine, it is bad|It does not help you improve.`,`
evaluate = judge how well it works
user trial = the real user tries it
modify = make a small change
strength = what went well
weakness = what could be better
tolerance = how much a size may be off`,`
Your lunch box must hold 1 litre. It holds 800 ml. Did it pass?|No|Yes|Nearly, so yes|1 litre is 1,000 ml.
Who should test a toy for age 3?|A child of 3 with an adult|You|Your teacher|Test with the real user.
What do you do with a weakness?|Say how you would fix it|Hide it|Blame the glue|That is how designs improve.
James Dyson made how many test models of his cleaner?|Over 5,000|5|50|He learned from each one.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
d('Circuits: series and parallel','One path, or two?','electric-plug',`
is true of a series circuit|one loop, bulbs get dimmer if you add more, all go out if one breaks|The electricity has only one way to go.
is true of a parallel circuit|more than one loop, bulbs stay bright, one can break and the rest stay on|Homes are wired like this.`,`
series = parts in one single loop
parallel = parts on separate loops
voltage = the push from the battery
buzzer = turns electricity into sound
motor = turns electricity into movement
short circuit = a path with no component, which gets hot`,`
Why are house lights in parallel?|So one can go off alone|To save paint|To make them dim|Each has its own loop.
Two 1.5 V cells in a row. What is the total?|3 V|1.5 V|0 V|1.5 + 1.5 = 3
How do you make a motor turn the other way?|Swap the wires|Add water|Shake it|The current flows the other way.
What do you do first when a circuit does not work?|Check each join and the battery|Buy a new one|Hit it|Look for a gap.`),
d('Switches and alarms','Make a circuit that notices.','bell',`
is a kind of switch|a push button, a tilt switch, a reed switch, a pressure mat|It opens or closes the circuit.
could set off an alarm|a door opens, a box is lifted, someone steps on a mat|Think about how the foil will touch.`,`
pressure pad = closes when you stand on it
tilt switch = works when it is tipped
reed switch = works with a magnet
foil = lets electricity through
normally open = off until you press it
latch = stays on once it starts`,`
How do you make a pressure mat?|Two bits of foil with holey foam between|One bit of foil|Two bits of paper|When you press, they touch through the holes.
Your alarm is always on. What is wrong?|The foil touches all the time|It is too quiet|The cell is flat|Make the gap bigger.
Which switch suits a money box that must not be moved?|A tilt switch|A dimmer|A slider|It works when tipped.
Why add a hidden off switch?|So the owner can stop it|To use more wire|To look good|Think about the user.`),
d('Make a steady product: an electronic greeting','Light, sound and a neat case.','wrapped-gift',`
goes inside the case|the battery, the wires, the back of the LED|Hide what is not needed.
goes on the outside|the switch, the light, clear labels|The user must see or touch it.`,`
housing = the case that holds the parts
insulate = cover so electricity cannot escape
polarity = which end is plus and which is minus
copper tape = a flat sticky wire
coin cell = a small round battery
solder = melted metal that joins wires`,`
Why are coin cells dangerous for small children?|They can burn inside if swallowed|They are heavy|They are loud|Always use a case that screws shut.
The LED has a long leg. Which side is it?|Plus|Minus|It does not matter|The long leg goes to plus.
Which stage comes first?|Test the circuit on the table|Glue it in|Wrap it|Then put it in the card.
How can the user change the battery?|Make a small door|Break it|They cannot|Plan for repair.`),
d('Structures: tall towers','Wide at the base, light at the top.','office-building',`
makes a tower stable|a wide base, a low heavy part, triangles, ropes to the ground|It is harder to tip.
makes a tower fall|a heavy top, a thin base, a soft floor, strong wind|Its weight moves past its base.`,`
stable = does not fall over
centre of gravity = the balance point of an object
foundation = the strong part under the ground
guy rope = a rope that holds a mast
cross-bracing = X shapes that stop leaning
skyscraper = a very tall building`,`
Why does the Tower of Pisa lean?|It was built on soft ground|It was designed so|A giant pushed it|Foundations matter.
How do tall towers cope with wind?|They can sway a little|They are solid stone|They spin|Some have a huge weight at the top that moves.
What do rolled paper tubes do better than flat strips?|Carry a load|Bend|Tear|A tube is stiff all round.
When does a tower tip?|When its centre of gravity is outside its base|When it is painted|When it is new|So keep the weight low.`),
d('Earthquake-proof homes','Shake it and see.','house',`
helps a house in an earthquake|rubber feet, cross-bracing, light walls, strong joints|It bends and does not break.
is a risk in an earthquake|heavy roof tiles, loose bricks, tall shelves not fixed|They can fall on people.`,`
base isolation = rubber or rollers under a building
shake table = tests models
flexible = can bend
magnitude = how strong an earthquake is
retrofit = make an old building stronger
damper = soaks up the shaking`,`
Why did old wooden temples in Japan survive?|Their joints can move|They are glued|They are heavy|Wood bends.
How do you make a fair test?|Shake each model the same way for the same time|Shake one harder|Use one model|Change only the design.
What can you use for a cheap shake table?|A tray on marbles|A brick|A chair|It slides from side to side.
After the test, one corner broke. What do you do?|Add a gusset and test again|Bin it|Shake it less|Improve the weak point.`),
d('Bread and dough from many lands','Yeast makes it rise.','bread',`
is a flat bread|chapati, tortilla, matzah, roti|It has no yeast, most of the time.
is a raised bread|a loaf, a bagel, focaccia, brioche|Yeast makes bubbles of gas.`,`
yeast = a tiny living thing that makes gas
gluten = makes dough stretchy
knead = push and fold the dough
prove = leave the dough to rise
crust = the hard outside
wholemeal = made with the whole grain`,`
What does yeast need?|Warmth, water and food|Ice|Salt only|Too much heat kills it.
Why do you knead?|To make the gluten stretchy|To cool it|To add colour|It takes about 10 minutes.
What makes the holes in bread?|Carbon dioxide|Water|Mice|The gas is trapped as it bakes.
500 g flour needs 300 ml water. How much for 250 g?|150 ml|300 ml|600 ml|Half the flour, half the water.`),
d('Adapt a recipe','Change one thing at a time.','cookie',`
makes a recipe healthier|less sugar, fruit instead of sweets, wholemeal flour, less salt|Small changes add up.
makes a recipe right for more people|no nuts, oat milk instead of cow’s milk, no egg|Ask about allergies first.`,`
adapt = change to fit a need
substitute = use one thing in place of another
vegan = with nothing from animals
sensory test = use your senses to judge food
star diagram = shows scores for taste, look and texture
yield = how many it makes`,`
A cake for a vegan friend. What can you use for egg?|Mashed banana|Cheese|Ham|It binds the mix.
Why do testers sip water between bites?|To clear the taste|They are thirsty|To be slow|It makes the test fair.
Sweet 4, crunchy 2, look 5. What needs work?|The crunch|The look|The sweetness|It has the lowest score.
12 muffins need 180 g of flour. How much for 20?|300 g|200 g|360 g|180 ÷ 12 = 15, and 15 × 20 = 300.`),
d('Farm to fork','Reared, caught, grown.','tractor',`
is caught|cod, prawns, mackerel|It comes from the sea or a river.
is reared|lamb, beef, chicken|Farmers keep the animals.
is grown|leeks, wheat, strawberries|It comes from a plant.`,`
rear = keep animals for food
seasonal = ready at this time of year
food miles = how far food has travelled
process = change food in a factory
pasteurise = heat milk to kill germs
free range = hens that can go outside`,`
When are UK strawberries in season?|June|January|November|In winter they come by plane or from heated glass houses.
How does milk turn into cheese?|Add something to curdle it, then press it|Freeze it|Boil it dry|Curds are solid and whey is liquid.
Why are food miles not the whole story?|How it is grown matters too|Miles are short|Trucks are clean|Heated glass houses use a lot of energy.
What does the red tractor on a label mean?|It meets British farm rules|It is a toy|It is for tractors|It can be traced back to the farm.`),
d('Packaging that protects','Less box, more thought.','package',`
is a job of packaging|protect it, tell you about it, make you want it, keep it fresh|It works hard.
is a better choice for the planet|card in place of plastic, one layer, a box you can use again|It makes less waste.`,`
net = a flat shape that folds into a box
tab = a flap for glue
polystyrene = light foam that is hard to recycle
biodegradable = rots away
barcode = lines that a scanner reads
tamper-proof = shows if someone opened it`,`
How do you test an egg box?|Drop it from the same height each time|Paint it|Weigh the egg|Start low and go higher.
What does a cube net need?|6 squares that fold with no overlap|5 squares|8 squares|There are 11 different ones.
Which shape packs with no gaps?|A box|A ball|A cone|It saves space in a lorry.
Mushroom packaging is real. Why is it clever?|It grows into shape and rots away|You can eat it with chips|It is loud|It can replace foam.`),
d('Branding and adverts','What do people remember?','megaphone',`
is part of a brand|a logo, a name, a colour, a slogan|People know it at once.
is a trick in adverts|only three left, a famous face, before and after, a free gift|It makes you want to buy.`,`
brand = the look and feel of a company
slogan = a short line you remember
font = the style of letters
target audience = who you want to reach
unique selling point = what makes it special
persuade = get someone to agree`,`
Which font suits a toy for toddlers?|Big and round|Thin and curly|Old and spiky|It should look friendly.
Which colour is often used for fresh, natural food?|Green|Grey|Black|It makes us think of plants.
Up to 80% off! What should you ask?|How many things are 80% off?|Is 80 big?|Is it Tuesday?|Up to may mean just one item.
What makes a good logo?|Simple and clear at any size|Lots of detail|Many words|Think of a pen, a van and a poster.`),
d('Cost it, price it','Will you make a profit?','coin',`
is a cost|cloth, glue, electricity, rent, wages|You must pay for it.
is income|ticket sales, a prize, selling a toy|Money comes in.`,`
unit cost = what one item costs to make
profit = what is left when costs are paid
break even = earn just what you spent
mass production = make thousands the same
batch = a small group made together
one-off = just one is made`,`
It costs £1.20 to make and sells for £2. What is the profit on 10?|£8|£12|£20|80p × 10 = £8
You spent £30. Each badge sells for £1.50. How many to break even?|20|30|15|30 ÷ 1.50 = 20
Why is one of a thousand cheaper than a one-off?|The set-up cost is shared|It is smaller|It is worse|Machines work fast.
Which product is best as a one-off?|A wedding cake|A pencil|A nail|It is made for one person.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
d('Victorian inventions','One idea leads to the next.','light-bulb',`
is a Victorian or earlier invention|the sewing machine, the safety pin, the steam engine, the telephone|They changed homes and work.
came later|the microwave, the zip on jeans, the laptop, the hoverboard|These are from the 1900s or after.`,`
patent = stops others from copying your idea
Isaac Singer = sold sewing machines to homes
Joseph Swan = made a light bulb in Newcastle
Lewis Latimer = made the light bulb last longer
mass-produced = made in huge numbers
innovation = a new and better way`,`
Who had the idea of the light bulb first?|Many people worked on it|One man in one day|A cat|Swan and Edison ended up as partners.
Why did the sewing machine matter?|Clothes became faster and cheaper to make|It was pretty|It ran on gas|A shirt took 14 hours by hand.
Which invention made typing neat letters possible?|The typewriter|The quill|The radio|It also gave many women office jobs.
What does a patent do?|Protects an idea for about 20 years|Makes it free|Hides it for ever|In return you must show how it works.`),
d('Wheels, belts and pulleys','Turn one wheel and another turns.','ferris-wheel',`
uses a belt or chain|a bike, an escalator, a conveyor, an old sewing machine|It passes on the turning.
uses gears with teeth that touch|a hand whisk, a wind-up clock, a salad spinner|The teeth push each other round.`,`
belt drive = two wheels joined by a belt
chain drive = as on a bike
driver = the wheel you turn
driven = the wheel that is turned
slip = when a belt slides
rpm = turns each minute`,`
A 10 cm wheel drives a 5 cm wheel. How fast does the small one turn?|Twice as fast|Half as fast|The same|It is half the size.
Two pulleys share a plain belt. Which way do they turn?|The same way|Opposite ways|They stay still|A crossed belt makes them turn opposite ways.
How do you make the driven wheel go the other way?|Cross the belt|Add oil|Use two belts|It makes a figure of eight.
Why does a bike use a chain, not a belt, most of the time?|It does not slip|It is pretty|It is lighter than air|Teeth hold the links.
The belt slips. What do you do?|Make it tighter or add grip|Make it longer|Take it off|Elastic bands work well.`),
d('Motor-powered buggies','Battery, motor, axle, go!','automobile',`
is part of the chassis|the frame, the axle holders, the wheels|It carries the rest.
is part of the power|the motor, the battery, the belt, the switch|It makes it go.`,`
chassis = the frame of a car
axle holder = lets the axle spin
direct drive = the motor turns the wheel itself
aerodynamic = shaped to slip through air
traction = the grip of the wheels
centre line = helps you put axles straight`,`
The buggy goes in circles. Why?|The axles are not parallel|It is too fast|The battery is full|Measure from the end on both sides.
The motor spins but the wheels do not. What do you check?|The belt|The paint|The road|It may have come off.
You want more power up a hill. What do you change?|A small pulley on the motor and a big one on the axle|Bigger wheels|A lighter battery|It is slower but stronger.
It goes 6 m in 4 s. What is its speed?|1.5 m each second|24 m each second|2 m each second|6 ÷ 4 = 1.5`),
d('Race day: test and tune','Change one thing and time it.','chequered-flag',`
makes it faster|less weight, thin smooth axles, a pointed nose, straight wheels|It cuts drag and friction.
makes it slower|wheels that rub, a flat front, loose wires that drag|Look for what touches.`,`
trial = one test run
mean = add them up and share
friction = slows the axle
modify = change one part
data log = a table of results
hypothesis = what you think will happen`,`
Times: 4.2, 4.0 and 4.4 s. What is the mean?|4.2 s|4.4 s|12.6 s|12.6 ÷ 3 = 4.2
You change the wheels and the nose. It is faster. Which one helped?|You cannot tell|The wheels|The nose|Change one thing at a time.
Why do three runs?|One may be a fluke|It is a rule of cars|To flatten the battery|The mean is safer.
A rival is faster. What is the best thing to do?|Look closely at how it is made|Say they cheated|Give up|Engineers learn from each other.`),
d('Program a product','Sense, decide, act.','robot',`
is a product that senses|an automatic door, a heater with a thermostat, a night light, a car that parks|It reacts to what is around it.
is a product that does not sense|a wooden chair, a spoon, a kite|It has no input.`,`
input = what a sensor tells it
output = what it does
threshold = the level that sets it off
feedback loop = checks again and again
thermostat = keeps a room at one heat
micro:bit = a small board you can program`,`
If moisture < 30, pump on. The soil is at 25. What happens?|The pump turns on|Nothing|It stops|25 is less than 30.
A fan turns on at 26 °C. It is 24 °C. What happens?|It stays off|It turns on|It breaks|24 is below the threshold.
How do you stop an automatic door from hitting someone?|Keep checking the sensor as it closes|Make it faster|Add a bell|A loop is safer than one check.
What could help a person who cannot see?|A cup that beeps when it is full|A red light|A poster|Use sound or touch.`),
d('Design for a cause','Whose life could be easier?','red-heart',`
helps someone with weak hands|a fat pen grip, a jar opener, a tap lever|It needs less force.
helps someone who cannot see well|bumps on buttons, a talking clock, bright edges|It uses touch, sound or contrast.`,`
inclusive design = works for as many people as possible
empathy = feel what someone else feels
prosthetic = a made part for the body
adaptation = a change that helps
barrier = something that gets in the way
co-design = make it together with the user`,`
Curb ramps were made for wheelchairs. Who else do they help?|People with prams and suitcases|Nobody|Birds|Good design helps us all.
How do you learn what a user needs?|Watch, ask and try it yourself|Guess|Look in a mirror|Try opening a jar in thick gloves.
What did the Paralympic sprinter’s blade copy?|A cheetah’s leg|A sword|A tree|It stores and gives back energy.
What is a good first sketch?|Many quick ideas|One perfect one|None|Show them to the user.`),
d('Wood: cut and join','Measure, mark, saw, sand.','wood',`
is a way to join wood|a nail, a screw, glue, a dowel|Some can be undone.
is a hand tool|a saw, a file, a drill, a clamp|Learn to use each one safely.`,`
grain = the lines in wood
sandpaper = makes wood smooth
clamp = holds it still
butt joint = two ends just stuck together
lap joint = each piece is cut so they overlap
softwood = from trees such as pine`,`
Which joint is stronger?|A lap joint|A butt joint|They are the same|There is more area to glue.
Which way do you sand?|Along the grain|Across the grain|In circles only|Across it leaves scratches.
You need four 12 cm pieces. How long must the wood be?|At least 48 cm|12 cm|24 cm|Add a bit more for the saw cuts.
What must you wear to drill?|Goggles|A scarf|Gloves with loose threads|Dust and chips can fly.`),
d('Fashion with a conscience','Where was your T-shirt made?','t-shirt',`
is a kinder choice|swap clothes, mend a hole, buy second hand, wear it for years|It saves water and work.
is a problem with fast fashion|low pay, rivers full of dye, clothes in the bin, lots of water used|Cheap can cost a lot.`,`
fast fashion = cheap clothes made in a hurry
ethical = fair to people and the planet
sweatshop = a place with bad pay and long hours
denim = the strong cloth of jeans
visible mending = a repair you are proud of
fibre = a thin thread`,`
How much water does one cotton T-shirt take?|About 2,700 litres|2 litres|27 million litres|That is what one person drinks in over two years.
Where does polyester come from?|Oil|Sheep|Trees|It is a kind of plastic.
How do you mend a sock?|Weave thread over the hole|Cut it off|Glue it|It is called darning.
What is the greenest T-shirt?|The one you already have|A new one|A silk one|Wear it longer.`),
d('Outdoor shelter','Quick to build, dry inside.','tent',`
keeps you dry|a sloping roof, a sheet that does not leak, a trench round it|Water runs away.
keeps you warm|a layer of leaves, a small space, your back to the wind|It traps your heat.`,`
tarpaulin = a big waterproof sheet
ridge pole = the long pole at the top
lashing = tying poles with rope
A-frame = a shape like the letter A
insulation = keeps heat in
Shigeru Ban = builds homes from paper tubes after disasters`,`
Why does Shigeru Ban use paper tubes?|They are cheap, light and easy to find|They are heavy|He likes to draw|He won a top prize for it.
Which knot holds two poles side by side?|A lashing|A bow|A shoe lace|Wrap it round and round.
What should you put on the ground?|A thick dry layer|Nothing|Ice|You lose most heat to cold ground.
Which way should the door face?|Away from the wind|Into the wind|Up|Wet a finger to find it.`),
d('Grow it, cook it','From seed tray to salad.','leafy-green',`
is ready quickly|radishes, cress, salad leaves|You can eat it in days or a few weeks.
takes a long time|an apple tree, pumpkins, leeks|You must wait months or years.`,`
germinate = start to grow from a seed
compost = food for soil from rotted waste
thin out = pull some up to give others room
harvest = pick when ripe
crop rotation = move crops to a new bed each year
pest = an animal that eats your plants`,`
Seeds are 5 cm apart in a 1 m row. How many gaps?|20|5|100|100 ÷ 5 = 20
How can you stop slugs with no poison?|Pick them off or use beer traps|Sing|Water more|Frogs help too.
Why wash home-grown leaves?|To get rid of soil and bugs|To make them blue|To cook them|Even clean leaves can have germs.
What do bees do for your beans?|Pollinate them|Eat them|Dig|No bees, few beans.`),
d('Make a promotional video or stall','Show why it is worth it.','clapper-board',`
belongs in a good pitch|the problem, how it works, a demo, the price|Tell a story.
loses your audience|reading from notes, too many facts, no eye contact|Practise out loud.`,`
demo = show how it works
investor = gives money to help a business grow
customer = the person who buys
testimonial = kind words from a user
display = how you set out your stall
call to action = tells people what to do next`,`
You have 30 seconds. What do you say first?|Something that grabs them|Your full name and age|Sorry|Start with a question or a surprise.
What is a call to action?|Try it today!|The end|It is blue|Tell them what to do.
Someone asks a question you cannot answer. What do you say?|Good question, I will find out|Go away|Yes|Be honest.
What makes people stop at a stall?|Something that moves or that they can try|A blank table|A long list|Let them touch it.`),
d('Team challenge: rescue machine','Roles, time, test, improve.','ambulance',`
is a useful role in a team|a time keeper, a tester, a builder, a note taker|Swap so everyone has a go.
helps you under pressure|a simple plan, test early, stay calm, share jobs|You have to be quick.`,`
brief = the job you have been given
prototype = a rough working model
iterate = improve it again and again
compromise = meet in the middle
resources = what you may use
risk = what might go wrong`,`
You have 40 minutes. When should you do the first test?|By about 15 minutes|At 39 minutes|Never|Leave time to fix it.
Two people want different ideas. What do you do?|Test both quickly|Shout|Toss them out|Let the results decide.
Your arm lifts 50 g but the job is 200 g. What could you change?|A longer handle or a stronger beam|The colour|The name|Think of levers.
What is the best thing to say at the end?|What we would do next time|We are the best|It was not my fault|Every team can improve.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].dt.days=1;
}
