/* YEAR 9 COMPUTING, ART AND DESIGN & TECHNOLOGY (ages 13 to 14). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',9), {wk:a,back:ab}=KIT.weeks('art',9), {wk:d,back:db}=KIT.weeks('dt',9);
COURSE[9]=COURSE[9]||{};
COURSE[9].computing=[
/* ---- autumn term: Python that grows up ---- */
c('Python warm-up','Read it line by line, like a computer.','snake',`
is a whole number type or value|int, 42, −7|There is no decimal point.
is a text type or value|str, "42", "hello"|Quote marks make it text.
is a true or false type or value|bool, True, False|There are only two choices.`,`
variable = a named box for a value
assignment = putting a value in a variable
data type = the kind of value, like int or str
casting = changing one type into another
syntax error = a mistake in how the code is written
logic error = the code runs but gives the wrong answer
comment = a note that the computer skips`,`
What does int("7") + 1 give?|8|71|An error|int makes the text into a number first.
What does "7" + "1" give?|"71"|8|"8"|Plus joins two texts.
What does 17 % 5 give?|2|3|3.4|It is what is left over after dividing.
What does 17 // 5 give?|3|2|3.4|It is the whole part only.
What does input() always give you?|Text|A whole number|A list|Cast it if you want a number.`),
c('Functions that give back','Put in, work, hand back.','gear',`
belongs in a function|def, return, parameters|It is a small machine.
belongs in a loop|for, while, range|It goes round again.`,`
function = a named piece of code you can use again
parameter = the name for what goes in
argument = the real value that goes in
return = hand a value back
scope = where a variable can be used
global = can be used in the whole program
local = can be used only inside its function`,`
def f(x): return x * 2. What is f(5)?|10|25|52|x is 5.
def f(a, b): return a - b. What is f(9, 4)?|5|13|−5|a is 9 and b is 4.
Why use functions?|Write once, use many times|They make code longer|They are prettier|A fix in one place fixes them all.
What happens to a line after return?|It never runs|It runs twice|It runs first|The function has already ended.
A variable is made inside a function. Can the main program see it?|No|Yes|Only on Mondays|It is local.`),
c('Two-dimensional lists','A list of lists is a grid.','bar-chart',`
could be kept in a grid|a chess board, seats in a cinema, pixels in a picture|There are rows and columns.
needs just one value|a name, a score, a door code|There is no need for a grid.`,`
2D list = a list with lists inside it
index = the place of an item, starting from 0
row = a line going across
column = a line going down
nested loop = a loop inside a loop
append = add to the end of a list
element = one item in a list`,`
g = [[1, 2], [3, 4]]. What is g[1][0]?|3|2|1|Row 1 is [3, 4], and item 0 is 3.
g = [[1, 2], [3, 4]]. What is g[0][1]?|2|3|4|Row 0 is [1, 2], and item 1 is 2.
A grid has 8 rows and 8 columns. How many squares?|64|16|8|8 × 8 = 64.
An outer loop runs 3 times and an inner loop 4 times. How many runs?|12|7|34|3 × 4 = 12.
What is the last index of a list with 10 items?|9|10|1|We start counting from 0.`),
c('Files','Save it, or it is gone.','file-folder',`
is a mode for opening a file|"r", "w", "a"|Read, write and append.
is a kind of file|.txt, .csv, .png|It is the ending of the name.`,`
read mode = open a file to look at it
write mode = open a file and wipe what was in it
append mode = add to the end of a file
CSV = a file with commas between the values
close = finish with a file so that it is saved
volatile = lost when the power goes off
exception = an error while the code is running`,`
Which mode wipes the old file first?|"w"|"a"|"r"|Be careful with it!
Which mode adds a new high score to the end?|"a"|"w"|"r"|a is for append.
What does .strip() take off a line?|Spaces and new lines at the ends|All the vowels|The first word|Lines in a file end in a hidden new line.
What does "a,b,c".split(",") give?|["a", "b", "c"]|"abc"|3|It cuts at each comma.
Why use try and except?|To cope with an error and not crash|To go faster|To win|The file may not be there!`),
c('Break it down','Big problem? Make small ones.','puzzle-piece',`
is decomposition|splitting a game into menu, play and scores, giving each part to one person|Cut it into parts.
is abstraction|a Tube map with no real distances, an icon for a printer|Keep only what matters.`,`
decomposition = breaking a problem into parts
abstraction = leaving out what does not matter
algorithm = a list of steps that solves a problem
pattern = something that happens again
flowchart = a picture of the steps
pseudocode = steps written in plain words
trace table = a table that follows each variable`,`
What shape is a decision in a flowchart?|A diamond|A circle|A rectangle|It has a yes path and a no path.
x = 1. Do x = x * 2 four times. What is x?|16|8|4|2, 4, 8, 16.
x = 10. While x > 3: x = x - 3. What is x at the end?|1|3|4|10, 7, 4, 1.
Why draw a trace table?|To find where code goes wrong|To make it faster|To print it|Pretend to be the computer.
What does a map of the Underground leave out?|Real distances|The stations|The lines|You do not need them to find your way.`),
c('Searching and sorting: how fast?','Not just right. Quick, too.','stopwatch',`
is a sorting algorithm|bubble, merge, insertion|They put things in order.
is a searching algorithm|linear, binary|They find one thing.`,`
linear search = looks at each item in turn
binary search = halves a sorted list each time
bubble sort = swaps neighbours until all is in order
merge sort = splits down to ones and joins in order
insertion sort = puts each item into its place
efficient = uses little time or memory
pass = one trip through the list`,`
A sorted list has 1,000 names. Most looks for a binary search?|10|1,000|500|1,000 halves down to 1 in 10 steps.
What does a binary search need?|A sorted list|A short list|Only numbers|Or you would throw away the wrong half.
5, 2, 9, 1. What is it after one pass of a bubble sort?|2, 5, 1, 9|1, 2, 5, 9|5, 2, 1, 9|The biggest one moves to the end.
Which is usually faster for a million items?|Merge sort|Bubble sort|They are the same|Bubble sort could take hours.
When is a linear search fine?|When the list is short or not sorted|Never|Only for names|It is simple, and it always works.`),
c('Binary deeper','Add, shift and overflow.','keycap-1',`
is an even number in binary|10, 110, 1000|It ends in 0.
is an odd number in binary|11, 101, 1001|It ends in 1.`,`
bit = one 0 or 1
byte = eight bits
overflow = the answer is too big for its space
binary shift = moving all the bits left or right
hexadecimal = counting in sixteens
most significant bit = the bit worth the most
nibble = four bits`,`
What is 1011 in ordinary numbers?|11|13|1,011|8 + 2 + 1 = 11.
What is 0110 + 0011 in binary?|1001|0121|0111|6 + 3 = 9.
Shift 0101 one place left. What happens to the value?|It doubles|It halves|It stays the same|5 becomes 10.
What is the biggest number in 8 bits?|255|256|128|128 + 64 + 32 + 16 + 8 + 4 + 2 + 1.
What is hex A?|10|16|1|A to F stand for 10 to 15.`),
c('Pictures and sound as numbers','More bits, more detail, bigger file.','framed-picture',`
makes a picture file bigger|more pixels, more colours|There are more bits to keep.
makes a sound file bigger|a higher sample rate, stereo, a longer song|There are more numbers to keep.`,`
pixel = one tiny dot of a picture
resolution = how many pixels there are
colour depth = how many bits each pixel has
sample rate = how many times a second sound is measured
metadata = data about data, like the date of a photo
bitmap = a picture made of pixels
vector graphic = a picture made of shapes and sums`,`
How many colours do 3 bits give?|8|3|6|2 × 2 × 2 = 8.
A picture is 10 by 10 pixels with 8 bits each. How many bytes?|100|800|80|800 bits ÷ 8 = 100 bytes.
Which kind of picture never goes blurry when you zoom in?|A vector|A bitmap|A photo|It is drawn again each time.
How many samples a second does a CD use?|44,100|44|4,410|It is a bit more than twice what we can hear.
What can photo metadata give away?|Where and when you took it|Your password|Your height|Think before you share.`),
c('Inside the CPU','Fetch, decode, execute. Billions a second.','brain',`
is inside the CPU|the control unit, the ALU, the registers|They are tiny and very fast.
is outside the CPU|the hard drive, the screen, the keyboard|They are joined by wires.`,`
ALU = does the sums and compares
control unit = tells the other parts what to do
register = a tiny, very fast store in the CPU
cache = fast memory for things used often
clock speed = how many steps a second
core = one worker inside a CPU
von Neumann = programs and data share one memory`,`
What does 3 GHz mean?|3 billion ticks a second|3 million ticks a day|3 cores|Giga is a billion.
What does more cache do?|Cuts trips to slower memory|Makes the screen bigger|Saves power cuts|It keeps what you need close.
Is a quad-core chip always four times as fast?|No, some jobs cannot be split|Yes|Only at night|One cook is as good as four for boiling an egg.
Which is the fastest to read from?|A register|RAM|A hard drive|It is also the smallest.
What does the program counter hold?|Where the next instruction is|The score|The time|It goes up by one each time.`),
c('Operating systems and storage','The boss you never see.','floppy-disk',`
is an operating system|Windows, Android, Linux, macOS|It runs the machine.
is an application|a web browser, a photo editor, a game|It runs on top.`,`
SSD = fast storage with no moving parts
magnetic storage = a spinning disk, cheap for lots of data
optical storage = a disc read by a laser
cloud storage = your files on someone else’s computer
utility = a small tool that keeps a computer well
virtual memory = using the drive when RAM is full
driver = lets the system talk to a device`,`
Why are phones built with SSD-type storage?|It is small and has no moving parts|It is the cheapest|It is round|You can drop it, too.
What does defragmenting do?|Puts pieces of files back together on a disk|Deletes files|Cleans the screen|It is not needed on an SSD.
What does the system do when you open ten apps?|Shares out the CPU and memory|Picks one|Turns off|It swaps between them very fast.
Which is best for a school’s huge backup?|A magnetic hard drive or tape|A CD|RAM|It costs little for each gigabyte.
What happens to RAM when you turn off?|It is wiped|It is saved|It is printed|It is volatile.`),
c('Networks: layers and packets','Chop it up, send it, build it again.','link',`
is a protocol|TCP, IP, HTTPS, SMTP|It is a set of rules for talking.
is a piece of hardware|a router, a switch, a network card|You can touch it.`,`
packet = a small piece of data that is sent
protocol = the rules two machines share
IP address = the number that finds a machine on the net
MAC address = the number built into a network card
bandwidth = how much data can go through each second
LAN = a network in one place
topology = the shape of a network`,`
Why split a file into packets?|A lost piece can be sent again|It looks neat|It uses more wire|They can take different routes, too.
What does TCP do?|Checks that all packets arrive|Makes web pages|Finds the weather|It asks again for lost ones.
A star network has a switch in the middle. What if one cable breaks?|Only one computer is cut off|All stop|Nothing works again|If the switch breaks, they all stop.
How long to send 80 megabits at 20 megabits a second?|4 seconds|1,600 seconds|60 seconds|80 ÷ 20 = 4.
What does SMTP send?|Email|Films|Sound|It is Simple Mail Transfer Protocol.`),
c('Cyber attacks','Think like a thief. Lock like a guard.','locked-with-key',`
is an attack|phishing, a DDoS, SQL injection, ransomware|It is against the law.
is a defence|a firewall, two-factor login, updates, encryption|Use lots of layers.`,`
ransomware = locks your files and asks for money
DDoS = flooding a site until it falls over
SQL injection = typing code into a form to break in
brute force = trying every password
penetration test = being paid to find weak spots
firewall = checks what comes in and goes out
biometrics = using your face or finger to log in`,`
What did WannaCry hit in 2017?|The NHS|The Moon|The BBC only|Old computers had not been updated.
Which password is the hardest to crack?|purple-kettle-river-42-sock|Pa55word|qwerty|Long beats clever.
A text says “Your parcel is held. Pay £1.45.” What is it?|Smishing|A gift|A cookie|It is phishing by text.
What should you do with an update?|Install it soon|Wait a year|Delete it|It closes holes.
What is a white hat hacker?|A hacker who helps, with permission|A chef|A thief|Without permission it is a crime.`),
c('A text adventure','You are in a dark room. Exits: north.','castle',`
could be a variable in your game|health, gold, player name, current room|It can change as you play.
could be a function in your game|move(), fight(), show_map()|It does something.`,`
dictionary = pairs of keys and values
state = everything about the game right now
validation = checking that input makes sense
inventory = a list of what you carry
random = not known before it happens
playtest = let others try it and watch
refactor = tidy code without changing what it does`,`
Which stores rooms and their exits best?|A dictionary|One number|A comment|rooms["hall"]["north"] gives "kitchen".
The player types NORTH, and you test for north. What helps?|.lower()|.upper() on the test|.split()|It makes it all small letters.
What does random.randint(1, 6) give?|A whole number from 1 to 6|1 or 6 only|0 to 5|Both ends can come up.
What should happen when they type banana?|Show a kind message and ask again|Crash|Win|That is validation.
What is a good way to test?|Try to break it|Try it once|Ask no one|Think: empty, huge, silly.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: data, web, AI and media ---- */
c('Objects in code','A plan, and the things made from it.','robot',`
is a class|Dog, Car, Player|It is the plan.
is an object|rex, my_mini, player1|It is one real thing made from the plan.`,`
class = a plan for making objects
object = one thing made from a class
attribute = something an object knows
method = something an object can do
constructor = sets up a new object
inheritance = a class that gets things from another
instance = another word for one object`,`
In Python, what is the constructor called?|__init__|start|begin|It has two underscores on each side.
In dog.bark(), which part is the method?|bark|dog|The dot|dog is the object.
In dog.name, what is name?|An attribute|A method|A class|It is something that the dog knows.
Cat and Dog both come from Animal. What is this called?|Inheritance|Casting|Overflow|They share what Animal can do.
Why use classes in a big game?|100 enemies from one plan|To make it slower|For more bugs|Change the plan and they all change.`),
c('Databases with more than one table','Store it once.','card-file-box',`
is a field for a pupils table|surname, form, date of birth|It is a column.
is a record for a pupils table|Khan 9B 2011, Jones 9A 2012|It is a row.`,`
primary key = a different value for every record
foreign key = a primary key used in another table
relational = with tables that are linked
redundancy = the same data kept too many times
query = a question for a database
field = one column
record = one row`,`
Which is a good primary key?|Pupil number|First name|Favourite colour|No two are the same.
SELECT name FROM pupils WHERE form = "9B". What does it show?|Names of pupils in 9B|All pupils|The form 9B is in|SELECT picks columns. WHERE picks rows.
What does ORDER BY age DESC do?|Oldest first|Youngest first|Deletes age|DESC means going down.
Why not write a teacher’s phone number on every pupil’s row?|If it changes, you must fix them all|It is too short|Phones are banned|Put it once in a teachers table.
What does INSERT INTO do?|Adds a record|Finds a record|Removes a table|UPDATE changes one.`),
c('Data tells a story','And it can tell a lie.','chart-increasing',`
can mislead people|an axis that does not start at 0, a tiny sample, picking only the good weeks|Look twice.
makes a chart fair|clear labels, a source, the same steps on the axis|Readers can check it.`,`
data cleaning = fixing errors and gaps in data
outlier = a value far away from the rest
correlation = two things that move together
infographic = facts shown with pictures
pivot table = a quick way to group and add up data
conditional formatting = cells that change colour by rule
dataset = a big set of data`,`
Which spreadsheet formula counts the cells over 50?|=COUNTIF(A1:A9,">50")|=SUM(A1:A9)|=MAX(A1:A9)|COUNTIF counts what fits the rule.
What does =IF(B2>=40,"Pass","Fail") show for 40?|Pass|Fail|40|>= means 40 counts as well.
What does the $ do in =A1*$B$1?|Keeps B1 fixed when you copy|Adds dollars|Rounds it|It is called an absolute reference.
Who drew a famous chart to save soldiers’ lives?|Florence Nightingale|Bill Gates|Henry VIII|It showed that dirt killed more than battle.
Shark bites and ice cream sales rise together. Why?|Both go up in hot weather|Sharks like ice cream|Ice cream causes bites|A link is not a cause.`),
c('HTML and CSS: a real site','Bones and clothes.','globe-with-meridians',`
is HTML|<h1>, <p>, <img>, <a>|Tags are the bones.
is CSS|color: red, margin: 10px, font-size: 2em|Rules are the clothes.`,`
tag = a word in angle brackets
attribute = extra detail in a tag, like src
class = a name so that CSS can find things
padding = space inside a box
margin = space outside a box
responsive = fits any screen
alt text = words that describe a picture`,`
Which tag makes a link?|<a>|<l>|<link-to>|<a href="page.html">
Which sign finds a class in CSS?|A dot|A hash|A star|.card finds class="card". A hash finds an id.
Why add alt text?|Blind users hear it|It loads faster|It looks bold|Search engines read it too.
What does a media query do?|Changes the style for small screens|Plays a film|Asks the news|@media (max-width: 600px)
Where should the style rules go?|In a separate .css file|On paper|In the picture|One file can dress the whole site.`),
c('JavaScript: make it move','Listen for a click. Then act.','computer-mouse',`
is an event|a click, a key press, the page loading, moving the mouse|Something happens.
is an action the code takes|hide a box, change a colour, play a sound|This is what you do about it.`,`
JavaScript = the language that makes web pages act
event = something that happens on the page
listener = waits for an event
DOM = the page as a tree that code can change
console = where you see messages and errors
let = makes a variable in JavaScript
debug = find and fix mistakes`,`
Which of the three makes a page act?|JavaScript|HTML|CSS|HTML is bones, CSS is clothes, JS is muscles.
let n = 3; n++; What is n?|4|3|33|++ adds one.
What does === test?|If two values are the same|It sets a value|It draws lines|One = puts a value in.
What does console.log do?|Shows a message for the maker|Cuts wood|Shuts the page|It is a great help in finding bugs.
Are JavaScript and Java the same?|No, they are quite different|Yes|Only on phones|It is like car and carpet.`),
c('How AI learns','It finds patterns. It does not understand like you.','robot',`
is supervised learning|photos labelled cat or dog, emails marked spam or safe|People gave it the answers.
is unsupervised learning|sorting shoppers into groups with no labels, finding odd payments|It looks for patterns by itself.`,`
machine learning = finding rules from examples
training data = the examples it learns from
neural network = layers of simple sums linked like nerves
bias = being unfair to some because of the data
large language model = guesses the next words from lots of text
hallucination = when AI makes up something false
prompt = what you type to ask an AI`,`
What does a chatbot really do?|Predicts likely words|Looks inside your mind|Knows everything|So it can sound sure and be wrong.
A face scanner was trained mostly on white faces. What may happen?|It works badly for others|It works well for all|It stops|Bias in, bias out.
Why test with data it has not seen?|To check that it learned, not just remembered|To confuse it|It is cheaper|It is like a new exam paper.
Who proposed a test for machines that seem to think?|Alan Turing|Ada Lovelace|Steve Jobs|It was in 1950.
Your essay came from a chatbot. What is wrong?|You did not learn, and it may be false|Nothing|It is too short|Use it to ask, not to cheat.`),
c('Tech and right and wrong','Because we can, should we?','balance-scale',`
is a law about computers in the UK|the Computer Misuse Act, the Data Protection Act, the Copyright Act|Breaking them can mean a fine or prison.
is a question with no easy answer|who is to blame when a robot car crashes, should phones track you|That is ethics.`,`
ethics = what is right and wrong
privacy = keeping your life to yourself
surveillance = watching people closely
copyright = the maker owns the work
open source = anyone can see and change the code
digital divide = some have tech and others do not
e-waste = old electrical things thrown away`,`
You guess a friend’s password and read their messages. What is it?|A crime|A joke|Fine if you are quick|It is unauthorised access.
Which one is open source?|Linux|Windows|macOS|Thousands of people help to build it.
Where does much of our e-waste end up?|In poorer countries, burned or picked apart|On the Moon|In the sea bed only|The smoke harms people.
What is one way to shrink the digital divide?|Free wifi in libraries|Dearer phones|Fewer schools|You need the net for jobs and homework.
How can data centres be greener?|Use wind and sun power, and reuse their heat|Turn on more lights|Open the doors|Some heat swimming pools.`),
c('Logic and circuits','1 is on. 0 is off.','light-bulb',`
gives 1 for the inputs 1 and 0|OR, NAND, XOR|At least one, or not both.
gives 0 for the inputs 1 and 0|AND, NOR|AND needs both. NOR needs none.`,`
AND = on only when both are on
OR = on when one or both are on
NOT = turns 1 into 0 and 0 into 1
XOR = on when just one is on
truth table = shows every input and its output
Boolean = true or false
transistor = a tiny switch in a chip`,`
NOT (1 AND 0) = ?|1|0|10|1 AND 0 is 0. NOT makes it 1.
(1 OR 0) AND 0 = ?|0|1|2|1 AND 0 = 0.
How many rows has a truth table with 3 inputs?|8|3|6|2 × 2 × 2 = 8.
A car beeps if the door is open AND the lights are on. Which gate?|AND|OR|NOT|Both must be true.
Who gave his name to Boolean logic?|George Boole|Alan Turing|Charles Babbage|He was a teacher in the 1800s.`),
c('Video and sound editing','Cut on the beat.','movie-camera',`
is a kind of shot|a close-up, a pan, a tracking shot|It is what the camera does.
is a kind of edit|a jump cut, a fade, a cross dissolve|It is what you do after.`,`
storyboard = a plan of shots in little pictures
timeline = where you put clips in order
transition = how one clip changes to the next
frame rate = how many pictures a second
render = make the final video file
royalty-free = music you may use without paying each time
voiceover = a voice on top of the pictures`,`
How many frames a second do most films have?|24|2|1,000|Games often use 60.
What is the rule of thirds?|Put the subject on a line, not in the middle|Use three actors|Film for 3 minutes|Turn on the grid on your phone.
A 10-second clip runs at 30 frames a second. How many frames?|300|40|3|10 × 30 = 300.
What does bad sound do to a good film?|Ruins it|Nothing|Makes it longer|Use a mic close to the voice.
Why add captions?|Many people cannot hear, or watch on mute|To hide the picture|It is the law for dogs|They help language learners as well.`),
c('Simulations and models','Crash it on screen, not in real life.','airplane',`
could be a simulation|a flight trainer, a weather forecast, a crash test on screen|It copies real life.
could be the real thing|a storm over Kent, a plane full of people|Now it matters.`,`
simulation = a program that copies real life
model = the rules inside a simulation
variable = something you can change
assumption = something you take as true
what-if = change one thing and see
virtual reality = a made-up world all round you
augmented reality = extra things laid over the real world`,`
Why train pilots in a simulator?|They can crash and walk away|It is funnier|Planes are ugly|It is cheaper as well.
Why can a weather model be wrong in ten days?|Small errors grow|It gets tired|There is no weather|It is called the butterfly effect.
Which is augmented reality?|A game that puts monsters on your street|A film|A paper map|You still see the real world.
What makes a model better?|More good data|More colours|A longer name|Then test it against what really happened.
What did models help to plan in 2020?|How to slow down Covid|The Moon landing|The Titanic|They looked at what-if questions.`),
c('Build an app: plan','Who is it for? What do they need?','mobile-phone',`
is about how an app looks|colour, font, icons, spacing|It is the interface.
is about how an app feels to use|it is quick, it is easy to find things, it forgives mistakes|It is the experience.`,`
UI = the part you see and touch
UX = how it feels to use
wireframe = a plain sketch of a screen
persona = a made-up user who stands for real ones
prototype = a first version to test
user story = As a … I want … so that …
minimum viable product = the smallest version that is useful`,`
What comes first?|Find out what users need|Pick a logo|Write the code|A pretty app that nobody needs will fail.
How big should a button be on a phone?|Big enough for a thumb|One pixel|The whole screen|About 1 cm across.
What makes text easy to read?|Dark on light, or light on dark|Yellow on white|Red on green|Think of people who are colour-blind too.
What do you do when a user gets stuck?|Watch, say nothing, and take notes|Tell them off|Do it for them|The app is at fault, not the user.
What is feature creep?|Adding more and more until it is late|A scary app|A slow phone|Say no to good ideas so that you can finish.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term: build, think and look ahead ---- */
c('Build an app: code it','Small steps. Test each one.','hammer-and-wrench',`
is a good habit|saving versions, testing small parts, clear names|You will thank yourself.
is a bad habit|one huge function, names like x2b, testing only at the end|You will be sorry.`,`
sprint = a short burst of work on a few things
version control = saving every change so that you can go back
commit = a saved step in Git
branch = a safe copy to try things in
pull request = asking to add your code to the main copy
backlog = the list of things still to do
iteration = one more go round the loop`,`
What is Git for?|Keeping track of changes to code|Drawing|Chatting|Millions of teams use it.
What is a good commit message?|Fix score not going down on a miss|stuff|asdf|Say what changed.
What is agile working?|Build a bit, show it, improve it|Do it all, then show it|Running fast|The other way is called waterfall.
What is pair programming?|Two people, one screen|Two screens, one person|Coding twice|One types, and one thinks ahead.
What is technical debt?|Quick, messy code that costs you later|A bill for wifi|A loan|Tidy as you go.`),
c('Testing','Normal, edge, wrong.','check-mark-button',`
is normal test data for ages 11 to 16|12, 14, 15|It is right in the middle.
is boundary test data for ages 11 to 16|11, 16|It is right on the edge.
is wrong test data for ages 11 to 16|−4, 99, "cat"|It should be turned away.`,`
test plan = a table of what to try and what should happen
boundary = the very edge of what is allowed
erroneous = wrong on purpose
expected result = what should happen
white-box testing = testing when you can see the code
black-box testing = testing when you cannot see the code
regression = when a fix breaks something else`,`
if age > 11 lets in who?|12 and over|11 and over|Under 11|To let in 11, use >=.
What is an off-by-one error?|Going one too far or one too short|Losing by one point|One bug|Loops and lists are full of them.
Which test finds a crash best?|Leave it blank and press Enter|Type a normal name|Look at it|Real people do this.
Who should test your app too?|Someone who did not write it|Only you|Nobody|You know it too well.
What broke NASA’s 1999 Mars orbiter?|Mixing metric and other units|Aliens|A flat battery|A simple test would have found it.`),
c('Recursion','To understand it, first understand it.','nesting-dolls',`
has recursion in it|Russian dolls, two mirrors face to face, a fern leaf|The same thing is inside itself.
is a plain loop|ten star jumps, stirring a pan 20 times|It just does it again.`,`
recursion = a function that calls itself
base case = where recursion stops
factorial = 4! means 4 × 3 × 2 × 1
fractal = a shape that looks the same as you zoom in
call stack = the pile of functions that are waiting
infinite loop = one that never ends
divide and conquer = split it, solve it, join it`,`
What is 4! (4 factorial)?|24|10|16|4 × 3 × 2 × 1.
What happens with no base case?|It runs until it crashes|It stops at once|It wins|It is called a stack overflow.
f(n) = n + f(n − 1), and f(0) = 0. What is f(3)?|6|3|9|3 + 2 + 1 + 0.
Which sort uses recursion?|Merge sort|Bubble sort|None|It splits the list again and again.
Which nature shape is like a fractal?|A fern|A football|A pebble|Each leaf looks like the whole plant.`),
c('Secret keys','A lock that anyone can close.','key',`
is symmetric encryption|one shared key for both, a Caesar shift|The same key locks and unlocks.
is asymmetric encryption|a public key to lock, a private key to open|The keys are a pair.`,`
encryption = turning a message into code
decrypt = turn code back into a message
public key = the key that you share with all
private key = the key that you never share
hash = a scrambled fingerprint of data
salt = random letters added to a password
end-to-end = only the two people can read it`,`
How should a site store passwords?|As salted hashes|In plain text|On a sticky note|A thief then gets only nonsense.
Can you turn a hash back?|No, it goes one way|Yes, easily|Only on Sundays|You hash the guess and compare.
What does the padlock in a browser mean?|The link is encrypted|The site is honest|You have won|A scam site can have one too!
Why is public key maths hard to break?|Huge primes are hard to find from their product|It is secret maths|It is in Latin|3 × 5 is easy. 600 digits is not.
Which machine might break it one day?|A quantum computer|A calculator|A toaster|New codes are being made now.`),
c('Computing heroes','Real people, real ideas.','trophy',`
helped to win the war with computing|Alan Turing, Joan Clarke, Tommy Flowers|They worked on breaking codes.
wrote code before 1970|Ada Lovelace, Grace Hopper, Margaret Hamilton|Coding was women’s work for years.`,`
Ada Lovelace = wrote steps for a machine in 1843
Charles Babbage = designed a computer with cogs
Grace Hopper = made one of the first compilers
Katherine Johnson = worked out space paths by hand for NASA
Colossus = the code-breaking computer of 1944
Tim Berners-Lee = made the World Wide Web
compiler = turns code into machine code`,`
Whose code took people to the Moon?|Margaret Hamilton’s team|Bill Gates’s team|Ada Lovelace’s team|There is a photo of her beside a pile as tall as she was.
What did Hopper’s team tape into their logbook?|A real moth|A coin|A leaf|First actual case of bug being found.
Who built Colossus?|Tommy Flowers|Steve Jobs|Charles Babbage|He was a Post Office engineer.
Whose face is on the £50 note?|Alan Turing|Isaac Newton|Tim Berners-Lee|He was treated cruelly for being gay. The Queen pardoned him in 2013.
About how many UK tech workers are women?|About 1 in 4|About 3 in 4|About 1 in 100|Clubs like Code First Girls want to change that.`),
c('3D and games engines','Points, faces, light.','video-game',`
is part of a 3D model|a vertex, an edge, a face|They make the mesh.
makes a 3D scene look real|shadows, texture, light|Without them it looks flat.`,`
mesh = the net of points that makes a 3D shape
polygon = one flat face in a mesh
texture = a picture wrapped round a shape
physics engine = works out falling and hitting
sprite = a 2D picture that moves
game loop = input, update, draw, again and again
collision detection = finding when two things touch`,`
What are most 3D models made of?|Triangles|Circles|Lines of text|Three points are always flat.
A game runs at 60 frames a second. How long is each frame?|About 17 milliseconds|1 second|60 seconds|1,000 ÷ 60.
Which three axes does 3D use?|x, y and z|a, b and c|Red, blue and gold|z is for depth.
Why use low-poly models on phones?|They are quicker to draw|They are bigger|They are banned on PCs|It can look lovely too.
Which engine is used for lots of games?|Unity|Excel|Word|Unreal and Godot are others.`),
c('Big data and you','You are the product.','eyes',`
is data you give on purpose|your name on a form, a photo you post|You know about it.
is data taken quietly|where your phone goes, how long you look at a video, what you nearly bought|You may not know.`,`
big data = more data than normal tools can manage
cookie = a small file a site leaves on your device
algorithm feed = shows what will keep you looking
echo chamber = only hearing what you already think
data broker = buys and sells facts about people
consent = saying yes and knowing what it means
right to be forgotten = asking a firm to delete your data`,`
Why is the app free?|Adverts pay, using your data|They are kind|It cost nothing to make|You pay with your time.
What can you do with a cookie box?|Refuse the ones you do not need|Eat it|Nothing|Look for Reject all.
How do you get out of an echo chamber?|Follow people you do not agree with|Click like on all|Buy a phone|Read more than one news site.
What is a good use of big data?|Spotting a disease early|Selling to children|Spying|Doctors look at millions of scans.
How old must you be in the UK to agree to data use online by yourself?|13|7|21|Below that, a parent must agree.`),
c('Fake or real?','Slow down. Look sideways.','magnifying-glass-tilted-left',`
helps you to check a story|finding the first source, a reverse image search, seeing who else reports it|It takes a minute.
is a warning sign|SHARE BEFORE THEY DELETE IT, no name, a strange web address|It wants you angry, not thinking.`,`
misinformation = false, but shared by mistake
disinformation = false on purpose
deepfake = a fake video or voice made by AI
clickbait = a title made only to get clicks
fact-checker = finds out if claims are true
bot = a program that acts like a person
lateral reading = opening new tabs to check a site`,`
Which of these is best to do first?|Stop before you share|Share fast|Get angry|Feelings are what fakes use.
What can give away an AI picture?|Odd hands, melted text, strange light|A date|Good colours|But they are getting better all the time.
Your gran’s voice phones for money. What do you do?|Hang up and ring her own number|Pay|Shout|Voices can be faked.
Which is the best source on vaccines?|The NHS|A pop star|A meme|Ask who knows, and how they know.
What is lateral reading?|See what others say about the site|Read lying down|Read faster|Experts leave the page at once.`),
c('Control: sensors and robots','Sense, think, act.','mechanical-arm',`
is an input to a robot|a light sensor, a button, a microphone|It senses.
is an output from a robot|a motor, a buzzer, an LED|It acts.`,`
sensor = notices something in the world
actuator = makes something move
microcontroller = a tiny computer on one chip
feedback loop = check, change, check again
analogue = can have any value
digital = only on or off
autonomous = works without a person`,`
A heater turns on below 18 °C and off above 21 °C. What is this?|A feedback loop|A virus|A database|It checks, acts and checks again.
Which turns sound waves into numbers?|An analogue to digital converter|A motor|A speaker|It takes samples.
What does an Arduino do?|Runs code that controls things|Prints books|Makes coffee by itself|It is a cheap microcontroller board.
What sensor helps a car to park?|Ultrasound|Smell|Taste|It works like a bat.
Which rover landed on Mars in 2021?|Perseverance|Beagle|Apollo|It brought a tiny helicopter, too.`),
c('The future of computing','Faster, smaller, stranger.','crystal-ball',`
is already here|voice helpers, robot vacuums, contactless pay|Your grandparents would be amazed.
is still being worked on|useful quantum computers, a cable to Mars|Wait and see.`,`
quantum computer = uses the strange rules of tiny things
Moore’s law = the number of parts on a chip doubles about every two years
edge computing = doing the work near you, not far away
smart city = a city full of sensors
blockchain = a shared list that is hard to change
wearable = a computer that you wear
automation = machines doing jobs people did`,`
What did Gordon Moore notice in 1965?|Chips kept doubling their parts|Apples fall|Phones ring|It cannot go on for ever.
What is a qubit?|A quantum bit|A small cube|A pixel|It can be a mix of 0 and 1.
Which jobs are the hardest to automate?|Ones with care and new ideas|Adding numbers|Sorting parcels|Nurses and artists, for example.
Why do bitcoin miners worry green groups?|They use lots of power|They dig holes|They are noisy fish|As much as some whole countries.
What will always matter?|People who ask good questions|Fast typing|Old cables|You could be one.`),
c('Is GCSE computer science for me?','If you like puzzles, read on.','graduation-cap',`
is what you do in GCSE computer science|write programs, learn how a CPU works, learn about networks and law|There are written exams.
is not a big part of it|making posters, typing letters|Those are useful, but they are not this.`,`
software engineer = builds programs
data scientist = finds meaning in numbers
UX designer = makes things easy to use
network engineer = keeps the links working
ethical hacker = is paid to break in and report
GCSE = the exams most take at 16
apprenticeship = earn while you learn a job`,`
Do you need to be a maths genius?|No, but you need to like solving problems|Yes|Only for games|And you must not mind getting stuck.
Which subject mixes with computing?|All of them|None|Only maths|Music, medicine, sport, farming, films.
What is the best way to get better at code?|Write a little, often|Read about it only|Watch others|Ten minutes a day adds up.
Your code does not work. What does that mean?|It is a normal day|You are no good|Give up|Even experts fix bugs most of the time.
Which language is good to go on with?|Python|Latin|Morse|It is used by scientists as well as in schools.`),
c('Grand computing quiz','Everything, all at once.','trophy',`
is about data|bit, pixel, sample rate|It is how things are stored.
is about safety|firewall, hash, two-factor login|It is how things are kept safe.
is about code|loop, function, base case|It is how things get done.`,`
throughput = how much really gets through each second
syntax = the grammar of code
index = a place in a list
query = a question for a database
event = something that a page can react to
overflow = too big for the space
iteration = doing it again`,`
What is 1100 in ordinary numbers?|12|1,100|10|8 + 4 = 12.
What is 23 % 7?|2|3|16|7 × 3 = 21, and 2 are left.
Which list search needs a sorted list?|Binary|Linear|Both|It halves the list each time.
Which tag shows a picture?|<img>|<pic>|<photo>|Do not forget the alt text.
Which key do you never share?|Your private key|Your public key|The space key|The other is for all to use.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].computing.days=1;

COURSE[9].art=[
/* ---- autumn term: seeing deeper ---- */
a('Your sketchbook, your brain','Messy is good. Empty is not.','notebook',`
belongs in a good sketchbook|tests that failed, notes about artists, tickets and leaves, quick drawings|It shows how you think.
does not help a sketchbook|copied facts with no thoughts, tearing pages out|We want to see your journey.`,`
sketchbook = where ideas grow
annotate = add notes that explain
observation = looking hard at something real
mood board = pictures that share a feeling
experiment = try without knowing the end
refine = make better bit by bit
primary source = a thing you saw yourself`,`
Which note is the most useful?|The dry brush made it look like old wood|I like it|This is blue|Say what you did and what it does.
What is a primary source for a drawing of a shell?|A shell in your hand|A photo on the web|A poem|You can turn it round.
Why keep the ones that go wrong?|They show what you learned|To fill it up|To annoy people|Artists learn most from these.
How often should you draw?|A little, often|Once a year|Only in class|Five minutes counts.
Who filled notebooks with machines, bodies and birds?|Leonardo da Vinci|Banksy|Claude Monet|He wrote backwards, too.`),
a('Tone like a master','Dark makes light.','black-circle',`
is a way to make tone with a pen|hatching, cross-hatching, stippling, scribble|Closer marks look darker.
is a way to make tone with charcoal|smudging, lifting out with a rubber, pressing hard|It is soft and quick.`,`
chiaroscuro = strong light against deep dark
tone = how light or dark something is
highlight = the brightest spot
cast shadow = the shadow a thing throws
stippling = making tone with dots
sfumato = soft smoky edges
contrast = a big difference`,`
Who was a master of dark drama?|Caravaggio|Mondrian|Matisse|He lit people as if with one lamp.
Which painting shows sfumato?|The Mona Lisa|The Scream|Guernica|There are no hard lines at her mouth.
Where is the shadow if the light is on the left?|On the right|On the left|On top|It falls away from the light.
What does low contrast feel like?|Soft and calm|Loud|Scary|High contrast has drama.
What should you do before you shade?|Find the lightest and the darkest places|Press hard|Outline it all in black|Squint. It helps!`),
a('Colour with a purpose','Pick a mood, then the paint.','artist-palette',`
is a pair of complementary colours|red and green, blue and orange, yellow and purple|They sit opposite, and make each other glow.
is a set of harmonious colours|blue with green, red with orange|They sit side by side.`,`
hue = the name of a colour
saturation = how strong a colour is
tint = a colour with white added
shade = a colour with black added
muted = dull and soft
limited palette = using only a few colours
colour theory = how colours work together`,`
How do you dull a bright orange?|Add a little blue|Add yellow|Add water only|Its opposite calms it.
What did Picasso paint in his Blue Period?|Sad, poor people|Happy beaches|Cars|A friend had died.
Which artist’s big soft blocks of colour make some people cry?|Mark Rothko|Andy Warhol|L. S. Lowry|He wanted you to stand close.
Which colours seem to come forward?|Warm ones|Cool ones|Greys|Blue hills look far away.
Who made the world’s blackest art with a special black?|Anish Kapoor|Claude Monet|Frida Kahlo|It is called Vantablack.`),
a('Perspective: one, two, three','All lines run home.','motorway',`
uses one-point perspective|a train track going away, a long corridor|All lines meet at one dot.
uses two-point perspective|the corner of a building, a box seen edge-on|There is a dot on each side.`,`
horizon line = the line at your eye level
vanishing point = where lines seem to meet
foreshortening = things pointing at you look short
aerial perspective = far things look pale and blue
bird’s eye view = seen from above
worm’s eye view = seen from the ground
converge = come together`,`
Who drew stairs that go up for ever?|M. C. Escher|Leonardo|Hokusai|He broke the rules on purpose.
Who showed how perspective works in Florence?|Brunelleschi|Picasso|Van Gogh|It was in the 1400s.
Where is the horizon when you lie on the floor?|Very low|Very high|It has gone|It is always level with your eyes.
What adds a third point?|Looking up at a tall tower|Looking at a flat wall|Closing one eye|The sides lean in as they rise.
How do you make hills look far away?|Paler, bluer, with less detail|Darker|Bigger|That is aerial perspective.`),
a('Surrealism: dreams on canvas','Nothing is what it seems.','face-in-clouds',`
is a surreal idea|a train coming out of a fireplace, a phone with a lobster on it, a sky full of men in hats|Two things that do not belong.
is not a surreal idea|a bowl of pears, a boat at sunset|You would not look twice.`,`
Surrealism = art from dreams and the hidden mind
automatic drawing = letting your hand draw without a plan
exquisite corpse = a folded-paper game where each draws a part
juxtaposition = two odd things side by side
subconscious = the part of the mind you do not control
frottage = rubbing over a rough surface
decalcomania = pressing wet paint between papers`,`
Who painted melting clocks?|Salvador Dalí|René Magritte|Joan Miró|It is called The Persistence of Memory.
“This is not a pipe.” Who painted it?|René Magritte|Salvador Dalí|Max Ernst|It is a picture of a pipe!
Who covered a cup and saucer in fur?|Meret Oppenheim|Frida Kahlo|Tracey Emin|It was in 1936.
Whose ideas on dreams did they read?|Sigmund Freud|Isaac Newton|Karl Marx|He thought that dreams show hidden wishes.
Who painted a mind like a forest with strange birds?|Max Ernst|John Constable|Banksy|He used rubbings of wood floors.`),
a('Pop Art','Soup, stars and comics.','canned-food',`
is linked to Pop Art|soup cans, comic strips, film stars, bright flat colour|It came from shops and adverts.
is linked to Impressionism|water lilies, quick dabs of light, ballet dancers|It came 90 years before.`,`
Pop Art = art from adverts, comics and fame
screen print = pushing ink through a mesh
Ben-Day dots = the tiny dots in old comics
mass produced = made in huge numbers
consumerism = buying more and more
icon = a famous face or thing
repetition = the same again and again`,`
Who made pictures of soup cans and Marilyn Monroe?|Andy Warhol|David Hockney|Henry Moore|His studio was called The Factory.
Who painted Whaam! like a comic?|Roy Lichtenstein|Andy Warhol|Jasper Johns|It hangs in Tate Modern.
What did Pop artists ask?|Can everyday things be art?|Is blue best?|Can cats paint?|Yes, they said.
Which British artist made the cover for a Beatles album?|Peter Blake|Lowry|Turner|It was Sgt. Pepper, with Jann Haworth.
Who splashed a pool in California?|David Hockney|Andy Warhol|Damien Hirst|A Bigger Splash was painted in 1967.`),
a('Identity','Who am I, and who says so?','mirror',`
could stand for you in a portrait|your trainers, a map of home, your gran’s ring, a favourite song|You need not show your face.
is about how others see you|a school photo, a name on a list, a stereotype|It may not be the whole story.`,`
identity = who you are
symbol = one thing that stands for another
self-portrait = a picture of yourself
heritage = what comes to you from your family
stereotype = a lazy idea about a group
mixed media = more than one material
gaze = where a person looks, or who is looking`,`
Who painted herself with monkeys and thorns?|Frida Kahlo|Tracey Emin|Bridget Riley|She painted her pain and her pride.
Who puts Black people in the poses of old kings?|Kehinde Wiley|Van Gogh|Pablo Picasso|He painted Barack Obama as well.
Which artist uses bright wax-print cloth to talk about empire?|Yinka Shonibare|Damien Hirst|Claude Monet|The cloth itself has crossed the world.
Who dresses up to become many people in photos?|Cindy Sherman|Ansel Adams|Annie Leibovitz|She is the model and the artist.
Who makes huge faces out of tiny coloured squares?|Chuck Close|Lowry|Turner|He could not easily remember faces.`),
a('Texture','Can you feel it with your eyes?','coral',`
is real texture you can touch|thick paint, sand in glue, torn card, wool|It is on the surface.
is texture that only looks real|a drawing of fur, a painted wood grain|It is a trick of the eye.`,`
impasto = paint put on very thick
collagraph = a print from a plate of stuck-on textures
collage = sticking things down to make a picture
relief = art that stands out from the back
sgraffito = scratching through a top layer
gesso = a white base for painting on
tactile = nice to touch`,`
Who used thick swirls in The Starry Night?|Vincent van Gogh|Georges Seurat|Piet Mondrian|You can see each stroke.
How do you make a leaf rubbing?|Put paper on top and rub with crayon|Paint a leaf green|Draw round it|Veins come up best from the back.
Which tool is good for impasto?|A palette knife|A pen|A ruler|It is like buttering toast.
Who paints with melted, burned and torn sacks?|Alberto Burri|Monet|Hokusai|He had been a doctor in the war.
What can you scratch into wet paint?|A sharp end of a brush|Water|A sponge|It is called sgraffito.`),
a('Printmaking: layers','Think backwards.','newspaper',`
is a relief print|lino, woodcut, potato|Ink sits on the part you leave.
is an intaglio print|etching, drypoint|Ink sits in the lines you cut.`,`
registration = lining up each layer
edition = a set of the same print
reduction print = cutting the same block again for each colour
stencil = a shape you print through
squeegee = pushes ink through a screen
proof = a test print
burr = the rough edge that makes a soft line`,`
What does 3/20 under a print mean?|The third one out of 20|It is worth £3|It is from March 2020|The artist signs it, too.
In a reduction print, what colour goes first?|The lightest|The darkest|Any|You print darker on top each time.
Why is a word cut back to front in lino?|It flips when you print it|It is a code|It is easier|Hold it up to a mirror.
Who made The Great Wave as a woodblock print?|Hokusai|Hiroshige|Warhol|Thousands of copies were printed.
Which way should you cut lino?|Away from your fingers|Towards your hand|In the air|Warm lino is softer as well.`),
a('Sculpture: form and space','Walk all the way round it.','moai',`
takes material away|carving stone, whittling wood|You cannot put it back.
adds material|building with clay, joining wire, sticking card|It grows.`,`
subtractive = taking material away
additive = adding material
armature = the skeleton inside a sculpture
maquette = a small model of a big idea
negative space = the empty shape inside or round a thing
bronze casting = pouring metal into a mould
plinth = a block that a sculpture stands on`,`
Who put holes through her smooth stones?|Barbara Hepworth|Tracey Emin|Louise Bourgeois|She lived in St Ives.
Who made a giant spider called Maman?|Louise Bourgeois|Barbara Hepworth|Rachel Whiteread|Maman means mummy.
Who made thin, lonely walking men?|Alberto Giacometti|Henry Moore|Rodin|They look as if they could snap.
What did Rachel Whiteread cast in concrete?|The inside of a whole house|A shoe|A cat|She makes empty space solid.
What stands by the A1 near Gateshead?|The Angel of the North|The Shard|A big wheel|It is by Antony Gormley.`),
a('Photography: light writing','Light, frame, moment.','camera',`
controls how much light gets in|shutter speed, aperture, ISO|They are called the exposure triangle.
is about where you put things|rule of thirds, leading lines, framing|It is composition.`,`
aperture = the size of the hole in the lens
shutter speed = how long the light comes in
ISO = how much the camera boosts light
depth of field = how much is sharp from front to back
golden hour = soft light just after sunrise or before sunset
photogram = a picture made with no camera
cyanotype = a blue print made by the sun`,`
How do you freeze a jumping dog?|A fast shutter speed|A slow shutter speed|A small screen|1/1000 of a second would do it.
How do you make water look silky?|A slow shutter speed and a tripod|A fast shutter|A flash|It blurs the movement.
Who made a book of blue prints of seaweed in 1843?|Anna Atkins|Ansel Adams|Dorothea Lange|It is seen as the first book with photos.
Who took Migrant Mother in 1936?|Dorothea Lange|Man Ray|Cindy Sherman|It showed what the Depression did.
What does a wide aperture do?|Blurs the background|Makes it all sharp|Makes it dark|It is good for faces.`),
a('Fragile: art and nature','Look closely before it goes.','butterfly',`
is a natural form|a seed head, a skull, a feather, a slice of kiwi|It grew.
is a man-made form|a cog, a key, a crushed can|Somebody made it.`,`
natural form = something that grew
macro = very, very close up
decay = rotting or falling apart
botanical = to do with plants
ephemeral = lasting only a short time
symmetry = the same on both sides
ecology = how living things fit together`,`
Who painted huge flowers and desert skulls?|Georgia O’Keeffe|Mary Cassatt|Lee Krasner|You feel like a bee.
Who took close-up photos of plants like iron gates?|Karl Blossfeldt|Banksy|David Bailey|He used them to teach design.
Who makes art of ice and leaves that melts or blows away?|Andy Goldsworthy|Auguste Rodin|Hans Holbein|The photo is all that stays.
Which old paintings use skulls and rotting fruit?|Vanitas|Pop Art|Cubist|They say that life is short.
Who drew plants and insects together in the 1600s?|Maria Sibylla Merian|Frida Kahlo|Paula Rego|She sailed to Suriname to see them.`),
a('Winter project: a box of memories','Small things, big feelings.','package',`
could go in a memory box|a ticket, a dried flower, a button, an old photo|Each one tells a story.
could join things in a box|wire, thread, pins, hot glue|Be careful with that last one.`,`
assemblage = art made by joining found things
found object = something not made by you, used as art
nostalgia = a warm, sad feeling about the past
shadow box = a deep frame with things inside
narrative = the story
layout = where things go
arrange = move things until they feel right`,`
Who made dream-like boxes from toys, birds and maps?|Joseph Cornell|Jackson Pollock|Titian|He hardly ever left New York.
Who called a bicycle wheel on a stool art?|Marcel Duchamp|Monet|Constable|He called such things readymades.
Why leave some empty space in the box?|To let the eye rest|You ran out|To save glue|It makes each thing matter more.
What colour makes a whole box feel like one piece?|One colour over all of it|A rainbow|None|Louise Nevelson painted hers all black.
What should you do before you glue?|Take a photo of the layout|Shut the lid|Shake it|Then you can put it back.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: ideas with a voice ---- */
a('Art that protests','A picture can shout.','megaphone',`
is a strong tool for a protest poster|few words, one bold image, strong contrast|You read it in three seconds.
makes a poster weak|ten fonts, a page of small text, pale grey on white|People walk past.`,`
propaganda = art that tells you what to think
slogan = a short line you remember
satire = mocking to make a point
activist = someone who works for change
mural = a painting on a wall
censorship = not letting art be seen
placard = a sign that you carry`,`
What is Guernica about?|The bombing of a town|A football match|A wedding|Picasso painted it in 1937, in black, white and grey.
What do the Guerrilla Girls wear?|Gorilla masks|Red hats|Nothing special|They ask why museums show so few women.
Who made a floor of 100 million porcelain seeds?|Ai Weiwei|Banksy|Jeff Koons|Each one was made by hand.
Whose paper cut-outs show the horror of slavery?|Kara Walker|Matisse|Rob Ryan|Pretty at first, and then you look.
Which shape did Gerald Holtom design in 1958?|The peace sign|The heart|The recycling arrows|It uses flag signals for N and D.`),
a('Graphic design: type','Letters have a voice.','input-latin-letters',`
is a serif font|Times New Roman, Georgia|It has little feet.
is a sans-serif font|Helvetica, Arial, Gill Sans|It has no feet.`,`
typography = the art of letters
kerning = the space between two letters
leading = the space between lines
hierarchy = what you see first, second and third
grid = hidden lines that keep things neat
white space = empty room that helps you see
logo = a mark that stands for a brand`,`
What hides in the FedEx logo?|An arrow|A cat|A star|Look between the E and the x.
Who designed the letters for the London Underground?|Edward Johnston|Andy Warhol|William Morris|It has been in use since 1916.
How many fonts should most posters have?|One or two|Ten|Thirty|Change the size and weight instead.
What does ALL CAPITALS feel like?|Shouting|Whispering|Singing|Use it with care.
How do you make the title stand out?|Size, weight, colour or space|Put it last|Hide it|Pick one or two of them.`),
a('Architecture: draw a dream','Shape, light, people.','classical-building',`
is a famous building by Zaha Hadid|the London Aquatics Centre, the Heydar Aliyev Center|They flow like water.
is a famous building by Antoni Gaudí|the Sagrada Família, Casa Batlló, Casa Milà|They look as if they grew.`,`
floor plan = a building seen from above with no roof
elevation = one side of a building, flat on
facade = the front of a building
brutalism = big bold raw concrete
Art Deco = zigzags and shine from the 1920s
sustainable = kind to the planet
cantilever = a part that sticks out with no post under it`,`
Who built a house over a waterfall?|Frank Lloyd Wright|Zaha Hadid|Christopher Wren|It is called Fallingwater.
When was the Sagrada Família begun?|1882|1982|1782|People are still working on it.
Which building in Paris has its pipes on the outside?|The Pompidou Centre|The Louvre|Notre-Dame|Blue is air, and green is water.
What did Le Corbusier say a house is?|A machine for living in|A cake|A castle|He liked white boxes with long windows.
Who became the first woman to win the Pritzker Prize alone?|Zaha Hadid|Jane Drew|Maya Lin|It was in 2004.`),
a('Landscape and mood','Not what it looks like. How it feels.','national-park',`
makes a landscape feel stormy|dark clouds, slashing strokes, a tiny boat|You want to hold on.
makes a landscape feel calm|a low flat horizon, pale colours, still water|You breathe out.`,`
sublime = beauty so big that it scares you
Romanticism = art of strong feelings and wild nature
en plein air = painting outside
wash = a thin layer of wet paint
foreground = the part nearest to you
focal point = where your eye goes first
atmosphere = the feeling of a place`,`
Who was tied to a mast to paint a storm, or so the story goes?|J. M. W. Turner|John Constable|Paul Cézanne|It may not be true. He loved a good tale.
Who painted The Hay Wain?|John Constable|Turner|Lowry|It is a farm cart in a Suffolk river.
Who painted a man above a sea of fog?|Caspar David Friedrich|Monet|Klimt|We see him from behind.
Whose hot yellow Yorkshire roads are huge?|David Hockney|Banksy|Rembrandt|He has drawn on an iPad, too.
Who painted factories and matchstick men?|L. S. Lowry|John Constable|Lucian Freud|He lived near Manchester.`),
a('Movement in a still picture','Make it jump.','person-running',`
shows movement|blur, repeated legs, long diagonal lines, swirls|Your eye keeps going.
feels still|level lines, a square in the middle|It is like a held breath.`,`
gesture drawing = a very quick drawing of a movement
Op Art = art that tricks your eyes
kinetic art = art that really moves
rhythm = marks that repeat like a beat
diagonal = a slanting line
time-lapse = many moments put together
action painting = the paint shows how you moved`,`
Whose black and white lines seem to wobble?|Bridget Riley|Barbara Hepworth|Paula Rego|It is Op Art.
Who dripped paint on a canvas on the floor?|Jackson Pollock|Mondrian|Vermeer|He walked all round it.
Who invented the hanging mobile?|Alexander Calder|Henry Moore|Donatello|Air makes it move.
Who took photos to show that a horse lifts all four feet?|Eadweard Muybridge|Man Ray|Ansel Adams|It was a famous bet, people say.
How long is a good gesture drawing?|30 seconds|3 hours|3 days|Draw the action, not the buttons.`),
a('Textiles and pattern','Thread is a line, too.','yarn',`
is a way to colour cloth|batik, tie-dye, block printing|It works on plain cotton.
is a way to build with thread|weaving, knitting, embroidery|It works over and under.`,`
batik = wax keeps the dye off the cloth
repeat = a pattern that joins up with itself
warp = the threads that go up and down
weft = the threads that go across
motif = one shape in a pattern
appliqué = sewing cloth shapes on top
indigo = a deep blue dye from a plant`,`
Who filled Victorian walls with leaves and birds?|William Morris|Andy Warhol|Lowry|Have nothing that is not useful or beautiful.
Who sewed her stories into tents and blankets?|Tracey Emin|Bridget Riley|Zaha Hadid|She is from Margate.
What do kente patterns from Ghana do?|Each has a name and a meaning|Nothing|They tell the time|Gold can mean wealth.
Which quilts told American stories?|Faith Ringgold’s|Monet’s|Rodin’s|She painted and sewed Tar Beach.
How long is the Bayeux Tapestry?|About 70 metres|About 7 metres|About 700 metres|It is really embroidery, not a tapestry.`),
a('Illustration: tell it in one frame','Every picture knows a secret.','open-book',`
is good to ask before you draw|who is it for, which moment matters most, what do we hide|Choose the second before it happens.
is part of a character sheet|front and side views, faces in many moods, hands|It keeps them the same on each page.`,`
illustration = a picture that works with words
silhouette = a shape filled in with one dark colour
line weight = how thick or thin a line is
spread = two pages side by side
medium = what the art is made with
exaggerate = make more than real
commission = pay an artist to make something`,`
Who drew for Roald Dahl’s books?|Quentin Blake|Axel Scheffler|Beatrix Potter|His lines look quick, but he plans them.
Who made black and white drawings for Alice in 1865?|John Tenniel|Quentin Blake|E. H. Shepard|His Alice is still the one people know.
What tells you most about a character at once?|The silhouette|The eyelashes|The name|You know Mickey from his ears.
Which angle makes a giant look bigger?|From down low|From above|Side on|We look up at them.
Who wrote and drew The Arrival with no words?|Shaun Tan|Raymond Briggs|Judith Kerr|It is about moving to a strange land.`),
a('Digital painting','Same eye, new brush.','laptop',`
is a tool in a paint app|layers, the lasso, opacity, undo|Real paint has no undo.
is a tool in the real world|a palette, a sponge, an easel|You need to wash these.`,`
layer = a see-through sheet in a digital picture
opacity = how solid or see-through something is
blend mode = how one layer mixes with the next
stylus = a pen for a screen
clipping mask = keeps paint inside a shape
DPI = dots in each inch when you print
resolution = how many dots there are`,`
Why put the line art on its own layer?|You can colour beneath it safely|It looks bigger|It prints twice|You can change one and keep the other.
How many DPI is good for printing?|300|3|30,000|72 is for screens.
What is a good first step in a digital picture?|Small, rough thumbnails|Eyelashes|The signature|Get the big shapes right.
Which file keeps a see-through background?|PNG|JPG|MP3|JPG fills it with white.
Is using a tablet cheating?|No, it still needs your eye and choices|Yes|Only on weekends|It is just a tool.`),
a('Ceramics','Mud, water, fire.','amphora',`
is a way to build with clay|coiling, slabs, a pinch pot, throwing on a wheel|People did this 20,000 years ago.
is a way to finish clay|glaze, burnishing, slip|It gives colour and shine.`,`
kiln = a very hot oven for clay
slip = runny clay used as glue or paint
score = scratch before you join
bisque = fired once, with no glaze
glaze = a glassy coat
leather-hard = half dry and firm
wedging = pushing the air out of clay`,`
Why do pots blow up in the kiln?|There is water left inside|They are too red|They are too old|It turns to steam. Dry them well.
Who puts pictures of modern life on classical vases?|Grayson Perry|Bernard Leach|Clarice Cliff|He won the Turner Prize in 2003.
What is kintsugi?|Mending pots with gold|Throwing pots away|Raw fish|It makes the crack part of the story.
Who was a great Black British potter from Kenya?|Magdalene Odundo|Lubaina Himid|Chris Ofili|Her pots look like people standing tall.
How hot is a stoneware kiln?|Over 1,200 °C|About 120 °C|About 12 °C|A pizza oven is only about 400 °C.`),
a('Installation: step inside','You are part of the work.','door',`
could be an installation|a room full of mist and a false sun, a floor of broken plates, a tent with names sewn inside|You walk into it.
hangs on a wall|an oil painting, a framed print|You look at it.`,`
installation = art that fills a space you can enter
site-specific = made for just one place
interactive = you change it by joining in
immersive = all round you
ready-made = a normal object shown as art
performance art = the artist’s own actions are the art
documentation = photos and films of art that will not last`,`
Who put a giant sun in Tate Modern?|Olafur Eliasson|Claude Monet|David Hockney|It was in 2003. People lay on the floor.
Who wraps bridges and buildings in cloth?|Christo and Jeanne-Claude|Gilbert and George|Ray and Charles Eames|They wrapped the Reichstag in Berlin in 1995.
Who sat still and looked into strangers’ eyes in 2010?|Marina Abramović|Yoko Ono|Frida Kahlo|She did it for over 700 hours.
Who blew up a shed and hung the bits in the air?|Cornelia Parker|Banksy|Tracey Emin|The British Army helped her.
What should an installation make you do?|Move, feel and notice|Buy something|Sit an exam|Ask how your body feels in it.`),
a('Compare two works','Say what you see. Then say why it matters.','magnifying-glass-tilted-left',`
is about how it was made|thick brush marks, cut from marble, printed in dots|Look close.
is about what it means|a lost love, the horror of war, hope|Look deep.`,`
content = what is in the picture
form = shape, line and colour
process = how it was made
mood = the feeling
context = when, where and why it was made
composition = how it is arranged
interpret = say what you think it means`,`
Which sentence is the strongest?|The tiny figure makes the sea look cruel|It is nice|It is old|Say what you see, and what it does.
What do you do when two people read a painting in different ways?|Both can be right if they give reasons|Fight|Ask who is older|Art has room for both.
What does the title of an artwork do?|It can change how you see it|Nothing|It tells the price|Untitled is a choice, too.
Which word helps you to compare?|Whereas|Very|Blue|Van Gogh swirls, whereas Seurat uses dots.
What should you do first in a gallery?|Look before you read the label|Read all of it|Take a photo and go|Give it one slow minute.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term: big themes and a final piece ---- */
a('African art and the West','Who borrowed from whom?','globe-showing-europe-africa',`
is a great art tradition of Africa|Benin bronzes, Ndebele house painting, Dogon masks, Zulu beadwork|There are 54 countries, with thousands of styles.
was made by a European who had seen African masks|Picasso’s Les Demoiselles, Modigliani’s long faces|They did not always say where the idea came from.`,`
Benin bronzes = metal plaques from a kingdom in today’s Nigeria
looted = stolen in war
repatriate = give back to the home country
appropriation = taking from a culture without respect
influence = a mark left by one artist on another
ceremonial = used for a special event
contemporary = made in our own time`,`
What did British troops do in Benin City in 1897?|They burned it and took its treasures|They built a school|They held a race|Thousands of pieces ended up in museums.
What is El Anatsui’s giant cloth made of?|Bottle tops|Silk|Gold|He is from Ghana, and works in Nigeria.
Who won the Turner Prize in 2017, aged 63?|Lubaina Himid|Tracey Emin|Damien Hirst|She was born in Zanzibar.
What did Horniman Museum in London do in 2022?|Gave Benin objects back to Nigeria|Shut down|Sold its walrus|Others are still thinking about it.
Who paints her Lagos life with photos and family?|Njideka Akunyili Crosby|Frida Kahlo|Agnes Martin|Look closely, and you will find small photos.`),
a('Islamic pattern and geometry','A circle, a ruler, and infinity.','mosque',`
is found in Islamic design|eight-pointed stars, flowing writing, twisting leaves, shiny tiles|It leads the mind to the infinite.
is a tool for drawing it|a compass, a straight edge, a sharp pencil|You need no numbers at all.`,`
calligraphy = beautiful writing
arabesque = a pattern of curling leaves
tessellation = shapes that fit with no gaps
zellige = small cut tiles from Morocco
geometry = the maths of shape
mihrab = the niche that shows the way to Mecca
infinite = without end`,`
Where is the Alhambra?|Granada, in Spain|Rome|Delhi|Its patterns inspired Escher.
Why are there few people in mosque art?|To keep the mind on God|They ran out of paint|People are hard to draw|Pattern and words take their place.
What do you draw first in most of these patterns?|A circle|A star|A leaf|All of it grows from there.
What is the eight-pointed star in these patterns called?|The khatam|The hexagon|The kite|It is two squares, one turned.
Who mixed carpets, video and a woman’s view of Iran?|Shirin Neshat|Zaha Hadid|Mona Lisa|She writes poetry over photos.`),
a('Japan: line and calm','Less is more.','cherry-blossom',`
is a Japanese art form|ukiyo-e prints, manga, ikebana flowers, sumi-e ink|Each has clear rules.
is an idea in Japanese art|ma, or empty space, and wabi-sabi, the beauty of worn things|Leave room to breathe.`,`
ukiyo-e = pictures of the floating world
wabi-sabi = finding beauty in what is old or not perfect
sumi-e = painting with black ink and water
ikebana = the art of arranging flowers
manga = Japanese comics
asymmetry = not the same on both sides
negative space = the empty part`,`
Which artist collected Japanese prints and copied them?|Van Gogh|Michelangelo|Banksy|Monet had a Japanese bridge as well.
Which way do you read manga?|From right to left|From left to right|Upside down|Start at what looks like the back.
Who covers rooms, pumpkins and herself in dots?|Yayoi Kusama|Hokusai|Takashi Murakami|She has seen dots since she was a child.
How do you hold the brush in sumi-e?|Upright, with a loose arm|Like a fork|With two fists|One stroke, with no going back.
Which mountain did Hokusai draw again and again?|Mount Fuji|Everest|Snowdon|There are 36 Views, and he added ten more.`),
a('Abstract Expressionism','Big, bold and wordless.','anger-symbol',`
is linked to Abstract Expressionism|giant canvases, New York in the 1950s, drips and splashes|Feelings with no picture.
is linked to Minimalism|one plain white square, a row of metal boxes|Take nearly everything away.`,`
abstract = not a picture of a real thing
colour field = big areas of flat colour
gestural = showing the sweep of the arm
spontaneous = done without a plan
scale = how big it is
minimalism = using as little as you can
expressive = full of feeling`,`
Who stained raw canvas with thin paint?|Helen Frankenthaler|Lee Miller|Mary Cassatt|She poured it on the floor.
Who was a fine painter as well as Pollock’s wife?|Lee Krasner|Frida Kahlo|Georgia O’Keeffe|She cut up old work to make new.
Someone says: my little brother could do that! What could you say?|Did he, and why is it here?|You are right|Art is bad|Try to do it. It is harder than it looks.
Which music did Pollock love to paint with?|Jazz|Techno|Hymns|You can see the rhythm.
What should you ask of a big abstract?|How does it make me feel?|What is it?|How much is it?|Stand close. Then stand back.`),
a('Portraits with power','A face can hold a life.','framed-picture',`
can show power in a portrait|a low viewpoint, a throne, rich cloth, a steady stare|Kings paid for this.
can show weakness in a portrait|a bent back, harsh light, tired eyes|Lucian Freud did this well.`,`
proportion = how big parts are next to each other
likeness = how much it looks like the person
sitter = the person in a portrait
expression = the look on a face
flattering = making someone look better than real
warts and all = showing faults too
patron = a person who pays an artist`,`
Where are your eyes on your head?|About halfway down|Near the top|At the chin|Most people draw them too high.
Who painted Henry VIII?|Hans Holbein|Rembrandt|Turner|Fists, legs apart: do not argue!
Who painted himself about 80 times as he grew old?|Rembrandt|Raphael|Warhol|He did not hide a wrinkle.
Who asked to be painted “warts and all”, so the story goes?|Oliver Cromwell|King Charles I|Queen Victoria|He did not want to be flattered.
How many eye widths go across a face?|About five|About two|About ten|One eye fits between the two.`),
a('Illusion and trick','Do not trust your eyes.','eyes',`
is a trick of the eye|a painted fly that looks real, a floor that seems to have a hole, a skull that shows from one side|Artists love to fool us.
helps to make an illusion|exact shadows, careful perspective, one fixed viewpoint|Step aside, and it breaks.`,`
trompe l’oeil = French for: fool the eye
anamorphic = stretched until you see it from one spot
optical illusion = something that tricks your eyes
ambiguous = can be seen in two ways
hyperrealism = so real that it looks like a photo
distort = pull out of shape
pavement art = chalk drawings on the ground`,`
What is hidden in Holbein’s The Ambassadors?|A stretched skull|A cat|A coin|Look from the far right.
Whose faces are built from fruit and fish?|Giuseppe Arcimboldo|Titian|Monet|He did it in the 1500s!
Duck or rabbit? What does it show?|Your brain picks one at a time|You need glasses|It is a duck|You cannot see both at once.
Why do people pay to walk on a painted cliff?|It is fun to be fooled|It is safe to fall|It is cheap|Chalk artists draw it for one camera spot.
What does the brain do with a gap in a shape?|Fills it in|Panics|Goes to sleep|That is why logos can leave bits out.`),
a('Art and mental health','Make it to feel it.','mending-heart',`
can help when you feel low|scribbling hard, a colour for each day, clay, colouring in|Nobody needs to see it.
helps you to share a feeling|a zine, a mural with friends, a song sheet|You are not alone.`,`
wellbeing = how well you feel in body and mind
zine = a small home-made magazine
doodle = drawing without thinking
mindful = noticing right now
art therapy = art that helps people to heal
express = let it out
judgement = deciding if something is good or bad`,`
Does it need to be good to help?|No, making it is what counts|Yes|Only if it is framed|Turn off the voice that judges.
Who painted The Scream after a wave of fear?|Edvard Munch|Van Gogh|Klimt|He felt nature scream.
What did Van Gogh do in hospital at Saint-Rémy?|Painted almost every day|Never painted|Wrote plays|The Starry Night is from there.
Matisse was too ill to paint. What did he do?|Cut paper with scissors|Gave up|Took photos|He called it painting with scissors.
You feel very low for a long time. What should you do?|Tell someone you trust|Keep it secret|Wait a year|Childline is free: 0800 1111.`),
a('Art in India and Nepal','Gods, kings and clever hands.','hindu-temple',`
is linked to Nepal|Paubha paintings, carved wooden windows, metal gods from Patan|The Newar people are famous for this.
is linked to India|Mughal miniatures, Madhubani painting, Rajasthani mirror work|Every region has its own way.`,`
miniature = a tiny, detailed painting
mandala = a pattern in a circle that helps you to think
Mughal = from the empire that built the Taj Mahal
thangka = a painting on cloth from Tibet and Nepal
rangoli = a pattern made on the floor with powder
patron = someone who pays an artist
gilding = covering with thin gold`,`
Why did Mughal painters use a brush with one or two hairs?|To paint very tiny details|They were poor|To be slow|You need a magnifying glass to see it all.
Where does Madhubani painting come from?|The Mithila area of Bihar and Nepal|London|Goa|Women painted it on the walls of homes.
Which window is famous in Bhaktapur?|The Peacock Window|The Rose Window|The Round Window|It was carved in wood in the 1400s.
What happens to a sand mandala when it is done?|It is swept away|It is sold|It is glued|It shows that nothing lasts for ever.
Which artist mixed folk art with bold modern lines in India?|Jamini Roy|Claude Monet|Lowry|He used cheap, earthy colours.`),
a('Final piece: research','Pick a theme you care about.','magnifying-glass-tilted-left',`
is a good theme|edges, home, hidden, growth|You can go many ways.
is too narrow for a theme|my left shoe on Tuesday, one blue pen|You would soon run out.`,`
theme = the big idea
mind map = words that spread from the middle
brief = what you have been asked to do
research = finding out
source = where you got it
direction = the way your idea is going
connection = how your work links to an artist`,`
How many artists should you look at?|Two or three, well|Forty|None|Pick ones who help your idea.
What is a good way to study an artist?|Copy a small part, then make your own in that style|Print it|Write their birthday|Your hand learns what your eye missed.
You are stuck on the theme “hidden”. What helps?|Ask who, what, where and why|Stop|Pick another|Hidden feelings? Hidden animals? Hidden people?
Where can ideas come from?|Walks, books, songs, family, the news|Only the web|Only the teacher|Carry a small book.
How many first ideas do you want?|At least ten|One|None|The first is often what everyone thinks of.`),
a('Final piece: develop','Try, change, try again.','clockwise-vertical-arrows',`
is a way to push an idea|change the scale, change the medium, crop it, turn it round|Ask: what if?
is a sign you are done too soon|only one sketch, no colour tests|Go back and play.`,`
develop = make an idea grow
composition study = a small plan of where things go
crop = cut off the edges
colour swatch = a small test of a colour
trial = a test run
feedback = what others tell you
risk = trying what may not work`,`
Which is the best feedback?|The dark corner pulls my eye away from the face|Nice|I do not like it|It is exact, so you can act on it.
What does cropping do?|Makes it stronger by cutting what you do not need|Makes it longer|Ruins it|Try two L-shapes of card.
You love part of a failed test. What do you do?|Cut it out and use the idea|Bin it all|Hide it|That part is gold.
How do you choose between two plans?|Pin them up and stand back|Pick the first|Toss a coin|Ask a friend what they see first.
Why test your colours on the same paper?|Paint acts in its own way on each one|To waste it|It is a rule|Thin paper will buckle.`),
a('Final piece: make it','Big shapes first. Details last.','paintbrush',`
is a job for the start|light guide lines, blocking in big shapes, a thin first layer|Do not fuss yet.
is a job for the end|bright highlights, sharp edges, your signature|Now you can fuss.`,`
underpainting = the first thin layer
block in = fill the big shapes
fat over lean = thick oily paint goes over thin
glaze = a thin see-through layer
mask off = cover what you want to keep clean
varnish = a clear coat to protect
deadline = when it has to be done`,`
You step back every ten minutes. Why?|To see the whole|To rest your feet|To look clever|Mistakes hide when you are close.
It looks wrong, and you cannot see why. What helps?|Look at it in a mirror|Add more|Give up|Or turn it upside down.
When do you stop?|When more would make it worse|When the paint runs out|Never|It is the hardest skill of all.
What goes on last in watercolour?|The darkest darks|The white paper|The first wash|You work from light to dark.
Something goes wrong at the end. What do you do?|Work it in or cover it|Tear it up|Cry for a week|Some of the best parts begin as accidents.`),
a('Show it','Hang it, light it, talk about it.','admission-tickets',`
belongs on a gallery label|title, year, medium, artist’s name|Keep it short.
helps a show to work|one theme, space between works, good light|Let each piece breathe.`,`
exhibition = a show of art
curator = chooses and arranges the show
private view = the opening night
artist’s statement = a few lines on what and why
portfolio = a set of your best work
eye level = where most pictures are hung
critique = talking about work to make it better`,`
How high do galleries hang the middle of a picture?|About 1.5 metres|About 3 metres|On the floor|It is most people’s eye level.
What makes a good artist’s statement?|Honest and short|Long hard words|A poem in Latin|Say what it is about, and how you did it.
What do you say when someone asks what it means?|What do you see?|Go away|Nothing|Then tell them what you had in mind.
Which prize is given to a British artist each year?|The Turner Prize|The Booker Prize|The FA Cup|It loves to cause a row.
Which jobs use art?|Games, film, fashion, shops, museums, building|None|Only painting|The creative industries are worth billions to the UK.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].art.days=1;

COURSE[9].dt=[
/* ---- autumn term: materials and making ---- */
d('What makes a good design?','Useful, honest, lasting.','light-bulb',`
is one of Dieter Rams’s ideas|good design is useful, good design is honest, good design lasts|He worked for Braun.
is a sign of bad design|a door you push when you should pull, a remote with 60 buttons|You are not silly. It is the design!`,`
function = what a thing does
form = the shape and look of a thing
aesthetics = how something looks and feels
ergonomics = how well a thing fits the human body
anthropometrics = body measurements used for design
iterative design = make, test, change, again and again
user-centred = built around the person who uses it`,`
What does “form follows function” mean?|The shape comes from the job|Looks come first|Fill in a form|Louis Sullivan said it first.
Whose good design rules helped to inspire the iPod?|Dieter Rams|William Morris|Coco Chanel|Less, but better.
Why design a chair from the 5th to the 95th percentile?|It then fits most people|It is a rule for kings|To save wood|It leaves out only the very small and the very tall.
Who should you watch before you design?|The real user|Yourself|A film star|People do not always do what they say.
What is a design fixation?|Being stuck on your first idea|A tight screw|A good plan|Draw ten more to break it.`),
d('Timber','Every tree has a talent.','wood',`
is a hardwood|oak, beech, mahogany, balsa|They come from trees with broad leaves.
is a softwood|pine, spruce, cedar, larch|They come from trees with cones.
is a man-made board|MDF, plywood, chipboard|They come in big flat sheets.`,`
hardwood = wood from a broad-leaved tree
softwood = wood from a tree with cones
MDF = a smooth board of fine wood dust and glue
plywood = thin layers glued with the grain crossing
grain = the direction of the fibres
seasoning = drying wood so that it does not twist
warp = bend out of shape`,`
Which is a hardwood, but very light and soft?|Balsa|Oak|Pine|The name is about the tree, not how hard it feels.
Why is plywood so strong?|The grain crosses in each layer|It is thick|It is painted|It does not split easily.
Which mask do you wear to sand MDF?|A dust mask|A Halloween mask|None|The dust is very fine.
Why are softwoods cheaper?|The trees grow faster|They are smaller|Nobody wants them|About 30 years, not 100.
What does an FSC mark tell you?|The forest is well cared for|It is free|It is fireproof|New trees are planted.`),
d('Joints that last','Glue likes a big, clean surface.','hammer-and-wrench',`
is a wood joint|dovetail, mortise and tenon, finger joint, butt joint|Two parts become one.
is a fixing you can undo|a screw, a bolt, a knock-down fitting|You can take it apart.`,`
dovetail = fan-shaped fingers that cannot pull apart
mortise and tenon = a peg that fits in a hole
butt joint = two flat ends stuck together
dowel = a round peg that makes a joint stronger
clamp = holds parts tight while glue dries
tolerance = how far from perfect is still fine
jig = a tool that guides your cut every time`,`
Which is the weakest joint?|A butt joint|A dovetail|A mortise and tenon|It has the least surface for glue.
Where do you often see dovetails?|On drawers|On windows|On wheels|You pull a drawer again and again.
A peg is 10 mm ± 0.2 mm. Which one is fine?|9.9 mm|10.5 mm|9.5 mm|It can be from 9.8 to 10.2.
Why use a jig?|Each part comes out the same|It looks fun|It is a dance|It is faster and safer, too.
What do flat-pack shops use most?|Knock-down fittings|Dovetails|Nails only|You need just a small key.`),
d('Metals deeper','Heat it, cool it, change it.','nut-and-bolt',`
is a ferrous metal|cast iron, mild steel, tool steel|It has iron in it and can rust.
is a non-ferrous metal|aluminium, copper, zinc, tin|It has no iron.
is an alloy|brass, bronze, solder|It is a mixture.`,`
ferrous = with iron in it
hardening = heating steel red hot and cooling it fast
tempering = heating it gently to make it less brittle
annealing = softening metal by heating and slow cooling
galvanise = coat steel with zinc
brazing = joining metal with melted brass
corrosion = when metal is eaten away`,`
Why are drinks cans made of aluminium?|It is light and does not rust|It is heavy|It is magnetic|It can be recycled for ever.
What stops a bike frame from rusting?|Paint or powder coating|Water|Salt|It keeps air and water off.
Which metal is in most wires?|Copper|Lead|Iron|It conducts well and bends.
What makes stainless steel stainless?|Chromium|Sugar|Gold|It makes a thin skin that protects it.
What is a TIG or MIG machine for?|Welding|Painting|Drilling|The metal itself melts and joins.`),
d('Plastics and what comes next','Useful for minutes. Here for centuries.','bottle-with-popping-cork',`
is a thermoplastic|acrylic, PET, ABS, polypropylene|Heat it, and it goes soft again.
is a thermosetting plastic|epoxy resin, melamine|Once set, it never melts.`,`
injection moulding = squirting hot plastic into a mould
blow moulding = blowing plastic like a balloon in a mould
extrusion = pushing plastic through a hole to make a long shape
vacuum forming = sucking a hot sheet over a shape
bioplastic = plastic made from plants
biodegradable = can be broken down by living things
additive = something mixed in to change a plastic`,`
How are toy bricks made?|Injection moulding|Blow moulding|By hand|Each mould is very exact.
How are drinks bottles made?|Blow moulding|Vacuum forming|Casting|Look for the thin line down the side.
How are plastic pipes made?|Extrusion|Injection moulding|Blow moulding|It is like toothpaste.
Why are pan handles thermosets?|They will not melt|They are pretty|They are cheap to melt again|Heat does not soften them.
What is PLA made from?|Corn starch or sugar|Oil|Glass|Lots of 3D printers use it.`),
d('Smart and modern materials','Stuff that reacts.','sparkles',`
is a smart material|a colour-changing mug, metal that remembers its shape, glasses that go dark in sun|It changes, and it changes back.
is a modern material|graphene, titanium foam, corn-starch plastic|It is new and useful, but it does not react.`,`
thermochromic = changes colour with heat
photochromic = changes colour with light
shape memory alloy = metal that goes back to its shape when warm
composite = two materials that work as one
carbon fibre = strong light threads set in resin
Kevlar = a very strong fibre used in armour
nanomaterial = made of bits smaller than you can see`,`
What is GRP?|Glass-reinforced plastic|Green recycled paper|Grey rough plaster|It is used for boats and slides.
What is Nitinol used for?|Braces for teeth|Bread|Bricks|Your warm mouth makes it pull.
Who invented Kevlar?|Stephanie Kwolek|Marie Curie|James Dyson|It was in 1965, and it has saved thousands of lives.
Why use carbon fibre in a racing bike?|It is strong and very light|It is cheap|It is magnetic|It costs a lot, though.
What makes concrete a composite?|Stones and sand held by cement|It is grey|It is wet|Add steel bars, and it is even stronger.`),
d('Food: what is in it?','Macro and micro.','avocado',`
is a macronutrient|protein, fat, carbohydrate|You need a lot of it.
is a micronutrient|vitamin C, iron, calcium|You need just a little.`,`
macronutrient = food stuff you need in large amounts
micronutrient = a vitamin or mineral
essential amino acid = part of protein your body cannot make
saturated fat = fat that is mostly solid, like butter
dietary fibre = plant stuff that you cannot digest
glycaemic index = how fast a food raises blood sugar
fortified = with extra vitamins added`,`
Beans on toast gives all the amino acids. What is this called?|Protein complementation|Fat loss|Fermenting|The two make up for each other.
What helps you to take in iron?|Vitamin C|Tea|Salt|Have orange juice with your cereal.
Which vitamin do we make from sunlight?|D|A|C|In a UK winter, many people need a tablet.
How much salt should a teenager have at most each day?|6 g|60 g|16 g|That is about one teaspoon.
Which foods are high in omega-3?|Oily fish|White bread|Sweets|Salmon, mackerel, sardines.`),
d('The science of baking','A cake is an experiment you can eat.','birthday-cake',`
makes a cake rise|beaten egg, baking powder, creaming butter and sugar|It is all about bubbles.
makes a cake sink|opening the oven too soon, too much sugar, old baking powder|The bubbles get out.`,`
gluten = stretchy protein in wheat dough
fermentation = yeast turns sugar into gas and alcohol
raising agent = makes a mix fill with gas
gelatinisation = starch swells and makes a sauce thick
caramelisation = sugar goes brown with heat
Maillard reaction = protein and sugar go brown and tasty
coagulation = protein sets, like egg in a pan`,`
Which flour is best for bread?|Strong flour|Cake flour|Rice flour|It has more gluten.
What gas does yeast make?|Carbon dioxide|Oxygen|Hydrogen|It blows up the dough.
Why do you knead dough?|To stretch the gluten|To cool it|To clean it|It should spring back.
What is the brown crust on bread?|The Maillard reaction|Burned paint|Rust|It happens on steak, too.
Why rub cold butter into flour for pastry?|Fat keeps the gluten short|It looks nice|It adds air only|That is why it is called shortcrust.`),
d('Safe kitchen, safe food','Clean, cook, chill, separate.','thermometer',`
is a high-risk food|cooked rice, raw chicken, cream, eggs|Germs love it.
is a low-risk food|dry pasta, jam, crisps, honey|It is too dry or too sweet for germs.`,`
cross-contamination = moving germs from one food to another
danger zone = 5 °C to 63 °C, where germs grow
use-by date = do not eat after this day
best-before date = still safe after, but not so nice
allergen = a food that can harm some people
probe = a thermometer for the middle of food
food poisoning = being ill from bad food`,`
How hot should the middle of cooked chicken be?|75 °C or more|37 °C|50 °C|Clean the probe before and after.
What colour of board is for raw meat?|Red|Green|Blue|Blue is for raw fish, and green is for salad and fruit.
What temperature should a fridge be?|0 to 5 °C|10 to 15 °C|−18 °C|−18 °C is for a freezer.
How many allergens must UK food sellers tell you about?|14|2|100|Nuts, milk, eggs, fish, sesame…
What is Natasha’s Law?|Full labels on food packed in the shop|A tax on cake|A rule for cooks’ hats|It began in 2021, after a girl died from sesame.`),
d('Cook: world street food','Fast, fresh, full of flavour.','taco',`
is a street food|tacos, momos, falafel, jerk chicken|You eat it with your hands.
is a way to add flavour|toasting spices, a squeeze of lime, a marinade, fresh herbs|Taste as you go.`,`
marinade = a sauce that food soaks in first
sauté = fry fast in a little fat
simmer = cook just below boiling
julienne = cut into thin sticks
umami = a deep savoury taste
staple = the main food people eat each day
fusion = mixing the food of two places`,`
Where do momos come from?|Nepal and Tibet|Mexico|Italy|They are steamed dumplings with a spicy dip.
What are the five tastes?|Sweet, sour, salty, bitter, umami|Hot, cold, wet, dry, soft|Red, green, blue, gold, pink|Soy sauce and cheese have lots of umami.
What does acid like lime do to fish?|It sets the protein|It freezes it|It adds salt|Think of ceviche from Peru.
How should you hold food as you cut it?|Like a claw, with fingers tucked in|Flat hand on the blade|In the air|The bridge hold is good for round things.
What takes the burn out of chilli?|Milk or yoghurt|Water|Fizzy drink|Fat and protein carry it off.`),
d('Textiles: from fibre to fashion','Look at the label.','t-shirt',`
is a natural fibre|cotton, wool, silk, linen|It comes from plants or animals.
is a man-made fibre|polyester, nylon, elastane, acrylic|It mostly comes from oil.`,`
woven = threads that go over and under
knitted = loops linked together
bonded = fibres stuck together, like felt
blend = two fibres mixed
elastane = a very stretchy fibre
microfibre = threads far thinner than hair
fast fashion = cheap clothes made to be worn a few times`,`
Why mix cotton with polyester?|It is soft and also dries fast|It is heavier|It smells better|Each covers the other’s weak side.
Which fabric stretches the most?|Knitted|Woven|Bonded|Loops can open.
How much water makes one cotton T-shirt?|About 2,700 litres|About 27 litres|About 2 litres|It is as much as you drink in over two years.
What is washed off fleece into the sea?|Tiny plastic threads|Dye only|Wool|Wash it less, and use a filter bag.
What does the iron sign with two dots mean?|Medium heat|Do not iron|Cold|One dot is cool, and three are hot.`),
d('Sew like a pro','Measure twice, cut once.','thread',`
is something you do before you sew|iron the cloth, pin the pattern, cut out, tack|Good prep saves time.
is a way to finish an edge|an overlocker, a zigzag stitch, a hem, bias tape|It stops fraying.`,`
seam allowance = the extra bit between the stitch and the edge
notch = a mark that helps two parts to match
dart = a fold that shapes cloth round the body
tacking = long loose stitches that you take out later
selvedge = the edge of the cloth that does not fray
overlocker = a machine that trims and seals an edge
toile = a test version in cheap cloth`,`
What is a common seam allowance?|1.5 cm|15 cm|1 mm|It is marked on the plate of the machine.
Which way should the grain arrow on a pattern go?|Along the selvedge|Across|Any way|Or the trousers will twist.
Why make a toile?|To fix the fit before you cut good cloth|To wear it out|To sell it|Fashion houses do it every time.
Who helped women to wear simple, loose clothes in the 1920s?|Coco Chanel|Mary Quant|Vivienne Westwood|Mary Quant made the miniskirt famous.
Which British designer mixed punk with old tartan?|Vivienne Westwood|Coco Chanel|Christian Dior|She was a keen campaigner, too.`),
d('Christmas pop-up shop','Make it, price it, sell it.','shopping-bags',`
is a fixed cost|the stall rent, a sewing machine, a poster|You pay it if you sell one or a hundred.
is a variable cost|cloth for each bag, one box for each cake|More sales means more cost.`,`
fixed cost = stays the same however many you make
variable cost = goes up with each one you make
break even = make back just what you spent
profit margin = the part of the price that is profit
batch = a set made at the same time
target market = the people you hope will buy
unique selling point = what makes yours special`,`
Fixed costs are £20. You make £2 on each. How many to break even?|10|40|22|20 ÷ 2 = 10.
It costs £3 to make and sells for £5. What is the profit on 12?|£24|£60|£36|12 × £2.
Why make a batch and not one at a time?|It is faster for each one|It is more fun|It uses more glue|Cut all, then sew all.
Which is a clear target market?|Dog owners aged 20 to 40|Everyone|Things|You can now guess what they like.
What should be on a food label at your stall?|What is in it, with allergens in bold|A joke only|Your age|Someone’s life may depend on it.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: systems, energy and drawing ---- */
d('Electronics: input, process, output','Every gadget is a sentence with three words.','battery',`
is an input part|a switch, an LDR, a thermistor, a microphone|It tells the circuit something.
is an output part|an LED, a buzzer, a motor|It does something.
is a process part|a timer chip, a microcontroller, a transistor|It decides.`,`
resistor = slows the current to protect parts
capacitor = stores a little charge
transistor = a switch with no moving parts
LED = a light that lets current go one way only
PCB = the green board that parts sit on
microcontroller = a tiny computer you can program
polarity = which way round a part goes`,`
Which leg of an LED goes to the positive side?|The longer one|The shorter one|Either|It is called the anode.
Why does an LED need a resistor?|Too much current would burn it out|To make it blue|To hold it up|Work it out with Ohm’s law.
What do the colour bands on a resistor show?|Its value|Its age|Its price|Brown, black, red is 1,000 ohms.
What do you check first when a circuit is dead?|The battery and the wires|The colour|The weather|Look for bad joints as well.
What is a breadboard for?|Trying a circuit with no solder|Cutting bread|Selling|You can pull parts out again.`),
d('Program a product','If it is dark, turn on.','flashlight',`
could use a light sensor|a street lamp, a night light, a phone screen|It reacts to dark and bright.
could use a movement sensor|a burglar alarm, a game controller, a step counter|It reacts to moving.`,`
micro:bit = a small board you can code
accelerometer = senses tilt and shake
threshold = the point where something should happen
PWM = turning on and off fast to dim a light
debounce = stop one press from counting as many
flowchart = a picture of the steps
prototype = a first try`,`
A plant alarm must beep when the soil is dry. What is the input?|A moisture sensor|A buzzer|A battery|The buzzer is the output.
Reading is 700 when dark and 200 when bright. What is a good threshold?|450|900|100|Halfway between the two.
What keeps the code checking all the time?|A loop|A wire|A label|Forever, read and decide.
What must you think about for a product a child wears?|Small parts, heat and sharp edges|Only the colour|Only the price|Batteries must be locked in, too.
Why put it in a case?|To protect it and the user|To hide mistakes|To make it heavy|Plan holes for the light and the sound.`),
d('Mechanisms that work for you','Less push, more distance.','gear',`
is a class 1 lever|a see-saw, scissors, a crowbar|The pivot is in the middle.
is a class 2 lever|a wheelbarrow, a nutcracker|The load is in the middle.
is a class 3 lever|tweezers, a fishing rod|The effort is in the middle.`,`
mechanical advantage = how many times a machine multiplies your force
fulcrum = the point a lever turns on
linkage = joined levers that move together
pulley = a wheel with a rope
worm gear = a screw that turns a gear slowly
crank = a bent arm that turns
reciprocating = going back and forth`,`
A 200 N load needs 50 N of effort. What is the mechanical advantage?|4|250|150|200 ÷ 50.
A gear with 10 teeth turns one with 40. How fast does the big one go?|A quarter as fast|4 times as fast|The same|40 ÷ 10 = 4 turns for one.
What does a rack and pinion do?|Turns spinning into a straight move|Cooks meat|Holds coats|It is how a car steers.
What does the middle gear in a row of three do?|Makes the last turn the same way as the first|Nothing|Stops it|It is called an idler.
Which motion does a swing have?|Oscillating|Rotary|Linear|A clock pendulum does this, too.`),
d('Technical drawing','A drawing that any factory can read.','triangular-ruler',`
is a 3D style of drawing|isometric, two-point perspective, oblique|You can see more than one side.
is a flat style of drawing|a plan, a front view, a side view|You see one side only.`,`
isometric = a 3D drawing with lines at 30°
orthographic = front, side and top views lined up
exploded view = parts pulled apart to show how they fit
section = a view of a thing cut in half
dimension line = shows the size of a part
centre line = long and short dashes through the middle
scale 1:2 = the drawing is half the real size`,`
What angle do isometric lines use?|30°|45°|90°|Uprights stay upright.
A drawing is at 1:5. A line is 4 cm. How long in real life?|20 cm|9 cm|0.8 cm|4 × 5 = 20.
What do dashed lines show?|Edges you cannot see|Folds in time|Mistakes|They are hidden behind.
Which drawing comes with flat-pack furniture?|An exploded view|A painting|A map|It shows what goes where.
What unit do engineers write in?|Millimetres|Inches only|Metres|There is no need to write mm each time.`),
d('CAD: build it on screen','Sketch, extrude, round off.','desktop-computer',`
is a CAD tool|extrude, revolve, fillet, shell|It shapes your model.
is a CAM machine|a laser cutter, a 3D printer, a CNC router, a vinyl cutter|It makes your model.`,`
extrude = pull a flat shape into 3D
revolve = spin a shape round a line
fillet = a rounded edge
chamfer = a sloping cut edge
assembly = parts put together
render = a life-like picture of a model
parametric = change one number, and the rest follow`,`
How would you make a vase in CAD?|Revolve half its outline|Extrude a square|Type it|Spin a curve all the way round.
How would you make a hexagon pencil?|Extrude a hexagon|Revolve a dot|Paint it|Pull it as long as you need.
Why is CAD better than paper for changes?|You edit and do not start again|It is prettier|It needs no thinking|You can send it across the world, too.
What is kerf?|The width a laser burns away|A bad cut|A brand|Allow for it, or the parts will be loose.
Why add supports to a 3D print?|Plastic cannot print on thin air|To make it heavy|To hold the printer|You snap them off later.`),
d('Renewable power','Sun, wind, water, heat.','sun',`
is renewable|solar, wind, tidal, geothermal|It will not run out.
is not renewable|coal, oil, natural gas, uranium|Once used, it is gone.`,`
turbine = blades that turn to make power
generator = turns movement into electricity
biomass = fuel from plants or waste
payback time = how long until it has saved what it cost
embodied energy = the energy used to make a thing
off-grid = not joined to the power network
carbon footprint = how much carbon something causes`,`
Which way should UK solar panels face?|South|North|Down|That is where the midday sun is.
Panels cost £6,000 and save £600 a year. What is the payback time?|10 years|6 years|100 years|6,000 ÷ 600.
What do wind turbines need to be?|High up, in open windy places|Behind a wall|In a cellar|The North Sea is ideal.
What is one problem with sun and wind?|They are not always there|They are dirty|They cost more each day|So we need ways to store power.
What did William Kamkwamba build in Malawi, aged 14?|A windmill from scrap|A car|A dam|He taught himself from a library book.`),
d('Structures that stand','Triangles do not squash.','building-construction',`
is a force that squeezes|the weight on a pillar, sitting on a stool, a stack of books|It is compression.
is a force that stretches|a rope in a tug of war, a cable on a bridge|It is tension.`,`
compression = a squash
tension = a pull
shear = two forces slide past each other
torsion = a twist
truss = a frame of triangles
buckling = bending under a squash
factor of safety = how much stronger than needed`,`
Why is a triangle stronger than a square?|It cannot change shape unless a side breaks|It is smaller|It is pointed|Push a square, and it leans.
Which force twists?|Torsion|Shear|Tension|Think of wringing out a cloth.
A shelf must hold 20 kg and can hold 60 kg. What is the factor of safety?|3|40|80|60 ÷ 20.
Why is an I-beam shaped like an I?|The metal is where the stress is greatest|To spell a word|It is easier to paint|It is strong but light.
What brought down the Tacoma Narrows bridge in 1940?|Wind that made it twist|An earthquake|A ship|Engineers have tested in wind tunnels ever since.`),
d('Inclusive design','If it works for some, it is not finished.','wheelchair-symbol',`
helps someone with weak hands|a lever tap, a fat pen grip, an electric tin opener|Try it with thick gloves on.
helps someone who cannot see well|raised dots, big print, a talking clock|Try it with your eyes shut.`,`
inclusive design = made for as many people as possible
Braille = writing you read with fingers
prosthetic = a made part for the body
accessible = easy for all to get to or use
dropped kerb = a low part of the pavement
empathy = feeling what others feel
adaptive clothing = clothes that are easy to put on`,`
OXO kitchen tools were first made for whom?|A person with arthritis|A chef|A child|Then everybody wanted them.
Who else is helped by a dropped kerb?|People with prams, bikes and cases|Nobody|Only drivers|Good design spreads.
What does closed captions mean on TV?|Words you can turn on|The end|A loud voice|Millions use them, not just deaf people.
What did 3D printing change for children’s hands?|Cheap ones they can swap as they grow|Nothing|They are made of gold|Some look like superheroes.
How do you find out what a disabled user needs?|Ask them, and test with them|Guess|Ask their neighbour|Nothing about us without us.`),
d('Branding and packaging','It has three seconds to be picked up.','package',`
is a job of packaging|protect, tell, sell, stack|It works hard before you buy.
is waste in packaging|a huge box for a small pen, plastic round a banana|Banana skins do that job!`,`
net = a flat shape that folds into a box
die cutter = stamps out boxes like a biscuit cutter
brand identity = the look and feel of a company
barcode = lines that a till can read
corrugated = with a wavy layer inside
tessellate = fit with no gaps, so less waste
bleed = colour that goes past the cut line`,`
Why is corrugated card strong?|Its waves act like arches|It is wet|It is thick paper only|It is light, too.
What are the four printing colours?|Cyan, magenta, yellow, black|Red, green, blue, white|Pink, gold, grey, tan|CMYK. The K is for black.
What does a tab do on a net?|Holds the glue|Opens the tin|Shows the price|Plan one for each join.
How can a box do more than one job?|It becomes a toy or a stand|It is bigger|It costs more|Then it is not thrown away.
What is greenwashing?|Pretending to be good for the planet|Washing with mint|Dyeing cloth|Look for facts, not leaves on the label.`),
d('Fair and clean','Six Rs to live by.','recycling-symbol',`
is one of the six Rs|rethink, refuse, repair, reuse|Reduce and recycle are the others.
is a bad habit of industry|making things that break, gluing in the battery, paying too little|We can choose not to buy.`,`
planned obsolescence = made to fail or go out of date
circular economy = nothing is waste, all is used again
life cycle = from raw stuff to the end
upcycle = turn waste into something better
Fairtrade = a mark for fair pay
product miles = how far a thing has gone
right to repair = laws that make things easier to fix`,`
Which R should come first?|Refuse or rethink|Recycle|Rest|Recycling still takes energy.
Which phone is best for the planet?|The one you already have|The newest|The biggest|Most of its harm comes from making it.
What is a Repair Café?|People fix your things for free|It sells tools|A coffee shop for cars|It began in Amsterdam in 2009.
What does cradle to cradle mean?|Old things become new things|A baby shop|From birth to death|It is a circle, not a line.
Why is a phone hard to recycle?|Many tiny materials are glued together|It is too light|It is made of wood|It has over 60 elements in it.`),
d('Design heroes','See how they think.','trophy',`
made furniture we still sit on|Charles and Ray Eames, Marcel Breuer, Arne Jacobsen|Bent wood and steel tubes.
designed things for London|Harry Beck, Thomas Heatherwick, Giles Gilbert Scott|The Tube map, the new bus, the red phone box.`,`
Bauhaus = the German school that mixed art and craft
Memphis = a wild, colourful style from 1980s Milan
Arts and Crafts = a movement for hand-made beauty
Art Nouveau = curling plant shapes from around 1900
Modernism = clean lines with no extra parts
iconic = so well known that you see it in your mind
movement = a group with the same ideas in one time`,`
How many models did James Dyson make before his vacuum worked?|5,127|12|500|Each failure taught him something.
Who drew the Tube map like a circuit?|Harry Beck|James Dyson|Zaha Hadid|He was an engineer. It was in 1931.
Who designed the lemon squeezer that looks like a spider?|Philippe Starck|Dieter Rams|Marcel Breuer|It is called Juicy Salif.
Who made glass lamps full of leaves and dragonflies?|Louis Comfort Tiffany|Alec Issigonis|Jony Ive|Clara Driscoll designed many of them.
Which small car did Alec Issigonis design?|The Mini|The Beetle|The Fiat 500|He put the engine in sideways in 1959.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term: a real project from start to end ---- */
d('Food choices','What is on your plate, and why?','green-salad',`
is a reason linked to belief|halal, kosher, no beef, a fast|It matters deeply to people.
is a reason linked to health|coeliac disease, a nut allergy, diabetes|It is not being fussy.
is a reason linked to the planet|less meat, food in season, no waste|Small changes add up.`,`
vegan = eats nothing from animals
vegetarian = eats no meat or fish
halal = allowed in Islam
kosher = allowed in Judaism
coeliac = cannot eat gluten
lactose intolerant = cannot digest milk sugar
seasonal = ripe at this time of year`,`
What can a vegan eat for protein?|Lentils, tofu, nuts|Honey|Cheese|They may need to add vitamin B12.
Which grain has no gluten?|Rice|Wheat|Barley|Corn is fine as well.
When are British strawberries in season?|Early summer|January|November|In winter they come by plane or heated glass.
Which gives off the most greenhouse gas for each kg?|Beef|Potatoes|Peas|Cows burp methane.
Which two foods do many Hindus not eat?|Beef, and often all meat|Rice|Milk|The cow is held to be holy.`),
d('Cook a two-course meal','Work back from the time you eat.','fork-and-knife-with-plate',`
should be done first|wash your hands, read the recipe, weigh it all out, turn on the oven|Get set.
should be done last|garnish, warm the plates, taste and add salt|Now it is ready to go.`,`
time plan = what to do and when
dovetailing = doing two jobs at the same time
al dente = pasta with a little bite left
roux = butter and flour cooked as a base for sauce
garnish = something pretty and tasty on top
portion = how much one person needs
sensory test = judging by look, smell, taste and feel`,`
You eat at 12:30. The pie takes 40 minutes. When does it go in?|11:50|12:10|13:10|Allow a few more for it to rest.
What are the three things in a roux sauce?|Butter, flour, milk|Egg, oil, salt|Sugar, water, lemon|Stir all the time, or it goes lumpy.
A recipe for 4 needs 300 g of rice. How much for 6?|450 g|600 g|350 g|75 g each.
Your sauce is too thin. What can you do?|Let it simmer with the lid off|Add water|Cool it|Water leaves as steam.
Why do you wash up as you go?|It is safer and calmer|To get out of cooking|To save soap|Chefs do it all day.`),
d('The brief','A problem worth fixing.','clipboard',`
is a good brief|help blind cooks to pour hot water safely, a way for gran to open jars|It names a person and a need.
is a poor brief|make something nice, make a box|For whom? For what?`,`
context = the big situation
design brief = the problem you will solve
client = the person you design for
interview = asking open questions
primary research = finding out by yourself
secondary research = using what others found out
constraint = a limit, like time or money`,`
Which is the best question to ask a client?|What is hardest about making tea?|Do you like tea?|Is tea nice?|Open questions bring stories.
What does product analysis mean?|Taking a hard look at what is already sold|Buying it|Selling it|What works? What does not?
Which is primary research?|Timing how long gran takes to open a jar|A website|A book|You found it out first hand.
What do you do if the client’s need changes?|Change the brief|Ignore them|Cry|It shows that you listened.
Why pick a real person?|You can test with them|They will pay you|It is shorter|Their face will tell you the truth.`),
d('The specification','If you cannot test it, do not write it.','check-mark-button',`
is a point you can test|it must weigh less than 500 g, it must fit in a school bag, it must cost under £5|Yes or no?
is a point you cannot test|it should be good, it should look cool|Says who?`,`
specification = a list of what the product must do
criteria = the points you judge by
measurable = you can put a number on it
justify = say why
ACCESS FM = letters that help you to plan a spec
priority = what matters most
performance = how well it does the job`,`
What do the two Cs in ACCESS FM stand for?|Cost and customer|Colour and cut|Cake and coffee|A, C, C, E, S, S, F, M.
What does the E stand for?|Environment|Elephant|Energy only|S is for safety and size.
Which reason is the best?|Under 500 g, so that a child can lift it|Under 500 g, because I say so|Under 500 g|Use what you found out.
How many points do you need?|About ten good ones|One|A hundred|Each one should help you to choose.
When do you look at the spec again?|All the way through, and at the end|Never|Only on day one|It is your map.`),
d('Ideas, lots of ideas','Quantity first. Quality later.','light-bulb',`
is a trick to get ideas|SCAMPER, copying nature, worst idea first, swapping sketches|Get away from the obvious.
stops ideas|laughing at them, rubbing out, waiting for the perfect one|Keep the pen moving.`,`
SCAMPER = swap, join, adapt, change, reuse, cut, flip
thumbnail = a small quick sketch
annotation = a note that explains a sketch
card model = a quick 3D test
morphological chart = a grid that mixes parts of ideas
collaborate = work with others
feasible = able to be done`,`
What is a good sketch for?|Thinking|Showing off|Framing|Wobbly is fine.
What is the worst idea game?|Think of terrible ideas, then flip them|Pick your friend’s|Give up|A leaky cup? Hmm, a plant waterer!
Which note is most useful on a sketch?|Rubber grip here, so wet hands do not slip|Nice handle|Blue|Say what and why.
You have two good ideas. What can you do?|Mix the best of each|Toss them|Ask for a week off|Check them with the spec.
What is the cheapest way to test size?|A card model|A steel one|A 3D print|It takes ten minutes.`),
d('Plan to make','Order matters.','calendar',`
is part of a making plan|a parts list, the order of jobs, safety notes, time for each step|A friend should be able to follow it.
is quality control|measuring each part, checking a joint is square, a test cut|Find faults early.`,`
cutting list = every part with its size
Gantt chart = bars that show when each job is done
quality control = checks while you make
quality assurance = a system so that all are good
risk assessment = what could go wrong and how to stop it
template = a shape to draw round
one-off production = making just one`,`
Which order is right?|Mark, cut, sand, join, finish|Finish, join, cut, mark, sand|Cut, mark, join, sand, finish|You cannot sand inside a closed box.
What does a Gantt chart show?|Which jobs can go on at the same time|The cost|The colours|Glue can dry while you paint.
How are most cars made?|Mass production|One-off|By one person|A wedding dress is often a one-off.
What is just in time?|Parts come only when needed|Being nearly late|A clock|It saves space, but a late truck stops it all.
What is the risk with a pillar drill?|Loose hair and sleeves|Bad smells|Boredom|Tie back, goggles on, clamp the work.`),
d('Make it','Slow is smooth. Smooth is fast.','hammer',`
is a marking tool|a steel rule, a try square, a scriber, a marking gauge|Get it right here.
is a cutting tool|a tenon saw, a coping saw, a chisel, tin snips|Hands behind the edge.`,`
try square = checks for 90°
coping saw = a thin saw for curves
tenon saw = a stiff saw for straight cuts
bench hook = holds wood while you saw
pilot hole = a small hole that guides a screw
countersink = a hole so that a screw sits flat
PPE = goggles, gloves, apron and mask`,`
On which side of the line do you cut?|On the waste side|On the line|On the good side|You can sand back to the line.
Why drill a pilot hole?|To stop the wood from splitting|To let in air|To look neat|It guides the screw, too.
In what order do you use sandpaper?|Rough to fine|Fine to rough|Any|120 comes before 240.
How do you check that a frame is square?|Measure both diagonals|Look at it|Weigh it|They should be the same.
Who can stop a machine in an emergency?|Anyone, with the red button|Only the teacher|Nobody|Know where it is before you begin.`),
d('Test and improve','Break it kindly.','magnifying-glass-tilted-left',`
is a fair way to test|the real user tries it, drop it from 1 m three times, weigh it on scales|You get facts.
is a poor way to test|asking your best friend if it is nice, looking at it on a shelf|You learn nothing.`,`
evaluation = judging how well it works
destructive test = testing until it breaks
field trial = testing in real life
modification = a change to make it better
third-party feedback = what others say
fit for purpose = does the job it is meant to do
British Standard = rules that a product must meet`,`
What does the CE or UKCA mark mean?|It meets safety rules|It is cheap|It is from China|Toys must have one.
Gran cannot turn the lid. What do you do?|Change the lid|Blame gran|Tell her to try harder|That is just why we test.
What do you write in an evaluation?|What worked, what did not, what next|I liked it|The end|Go through the spec point by point.
Three people drop it. What does this tell you?|The grip is poor|They are clumsy|Nothing|Look for a pattern.
What does version 2.0 say about you?|You listen and learn|You failed|You are slow|Every good product has one.`),
d('Pitch it','Problem, answer, proof, ask.','microphone',`
belongs in a good pitch|a real person’s story, one clear picture, a demo, a price|Keep it to three minutes.
spoils a pitch|reading off slides, too many numbers, no eye contact|They will look at their phones.`,`
pitch = a short talk to win support
investor = gives money for a share
patent = protects a new invention
trademark = protects a name or logo
crowdfunding = many people each give a little
prototype = the first working model
elevator pitch = the idea in 30 seconds`,`
How long does a UK patent last at most?|20 years|2 years|200 years|After that, anyone can make it.
What should you show first?|The problem|The price|Your CV|Make them care.
£10,000 for 10% of the firm. What do they think it is worth?|£100,000|£1,000|£10,010|10% is £10,000, so 100% is ten times that.
Which one protects a logo?|A trademark|A patent|A passport|Copyright protects words and pictures.
A judge asks something you do not know. What do you say?|Good question. I will find out.|Make something up|Laugh|Being honest wins trust.`),
d('Sell it online','A shop with no door.','shopping-cart',`
helps a small shop online|clear photos, honest sizes, real reviews, fast replies|People cannot touch it, so show them.
makes people leave|hidden costs at the end, a slow page, no way to send it back|They are gone in seconds.`,`
e-commerce = selling on the internet
turnover = all the money that comes in
profit = what is left after the costs
cash flow = when money comes in and goes out
logistics = getting things from here to there
feedback = what buyers tell you
VAT = a tax that is added to many things you buy`,`
You sell 30 bags at £12. What is the turnover?|£360|£42|£36|30 × 12.
The turnover is £360 and the costs are £210. What is the profit?|£150|£570|£210|360 − 210.
How long do you have to change your mind on most things bought online?|14 days|1 hour|A year|It is UK law. Then you have 14 days to send it back.
Can you sell a T-shirt with a famous mouse on it?|Not without a licence|Yes|Only in black|It is protected by law.
What do you do with a bad review?|Say sorry and fix it|Shout|Delete the shop|People watch how you answer.`),
d('The future of making','Print a house. Grow a chair.','robot',`
is a new way to make things|3D printed homes, robot arms, lab-grown leather, print on demand|It is already starting.
is an old way that is coming back|mending, hand weaving, local makers|People miss things with a story.`,`
additive manufacturing = another name for 3D printing
cobot = a robot that works beside people
mycelium = the roots of fungi, used to make packaging
digital twin = a computer copy of a real machine
mass customisation = many made, but each one is different
Industry 4.0 = smart factories that talk to each other
market pull = made because people want it`,`
What is mycelium good for?|Packaging that rots in the garden|Wires|Windows|It grows into a mould in a few days.
How long can it take to print the walls of a small house?|About a day or two|A year|A minute|The roof and windows take longer.
What is technology push?|A new invention looks for a use|A heavy door|People ask for it|The opposite is market pull.
Which jobs grow as robots spread?|Fixing, coding and designing them|None|Lifting boxes|New tools make new work.
What will designers always need?|To care about people|More plastic|Bigger screens|That is where good ideas start.`),
d('Grand design quiz','Head, hands and heart.','trophy',`
is linked to food|roux, gluten, al dente|You could taste it.
is linked to textiles|selvedge, dart, toile|You could wear it.
is linked to wood and metal|tenon, anneal, countersink|You could sit on it.`,`
prototype = a first model to test
composite = two materials that work as one
tolerance = how far off is still fine
ergonomic = fits the body well
sustainable = can go on without harm
batch = a set made together
iterate = go round again and make it better`,`
Which wood is a hardwood?|Balsa|Pine|Cedar|It is light, but it comes from a broad-leaved tree.
Which force stretches?|Tension|Compression|Shear|Compression squashes.
Which is the output in a night light?|The LED|The light sensor|The battery|The sensor is the input.
How hot should the middle of a burger be?|75 °C or more|40 °C|20 °C|Use a clean probe.
How many models before Dyson got it right?|5,127|3|100|So keep going!`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].dt.days=1;
}
