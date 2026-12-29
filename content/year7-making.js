/* YEAR 7 COMPUTING, ART AND DESIGN & TECHNOLOGY (ages 11 to 12). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',7), {wk:a,back:ab}=KIT.weeks('art',7), {wk:d,back:db}=KIT.weeks('dt',7);
COURSE[7].computing=[
/* ---- autumn term: files, safety, binary ---- */
c('A new school network','Strong login, tidy folders, safe work.','laptop',`
is a good file name|History_essay_v2, Maths_homework_May, Science_plant_graph|You will know what it is next year.
is a bad file name|asdfgh, Document17, new new final 2|It tells you nothing.`,`
network = computers joined together
server = a computer that shares files with others
username = tells the network who you are
folder = keeps files together
backup = a spare copy kept somewhere else
version = one stage of your work
cloud storage = files kept on servers you reach online`,`
Why log off a school computer?|So nobody can use your account|To save paper|To clean it|You are to blame for what your login does.
Which password is strongest?|purple-tiger-train-92!|password1|sam2014|Long, and with words nobody could guess.
What is a good rule for backups?|Three copies, two kinds of place, one far away|One copy is plenty|Never|It is called the 3-2-1 rule.
You find a USB stick in the car park. What do you do?|Hand it in, do not plug it in|See what is on it|Give it to a friend|It may carry a virus.
What does two-factor login ask for?|A password and a code or phone|Two passwords the same|Two users|A thief needs both.`),
c('Respect online','A person is on the other side of the screen.','speech-balloon',`
is a way to stop online bullying|save the evidence, block them, tell an adult, report it|It takes away their power.
makes online bullying worse|sharing the post, joining in, replying in anger|It spreads the hurt.`,`
cyberbullying = being cruel to someone online again and again
digital footprint = the trail you leave online
bystander = sees it happen
upstander = steps in to help
privacy settings = choose who sees your posts
screenshot = a picture of your screen
netiquette = good manners online`,`
A friend posts a photo of you that you hate. What first?|Ask them to take it down|Post a worse one|Do nothing for ever|Then tell an adult if they will not.
A stranger online asks to meet. What do you do?|Say no and tell an adult|Go with a friend|Go in the day|You cannot know who they are.
Who may see a post in ten years?|Anyone, such as a boss|Nobody|Only your mum|Things online are hard to erase.
What is the lowest age for most social apps?|13|8|18|It is in their rules, but some set it higher.
Which one is kind?|Did you mean that? It hurt.|Loser|Everyone hates you|Say how you feel, not what they are.`),
c('Binary: counting with two digits','Every place is worth double.','input-numbers',`
is an even number in binary|1010, 110, 1000|It ends in 0.
is an odd number in binary|1011, 111, 1001|It ends in 1.`,`
binary = numbers made with only 0 and 1
bit = one binary digit
byte = eight bits
nibble = four bits
denary = our normal numbers, 0 to 9
kilobyte = 1,000 bytes
megabyte = 1,000 kilobytes`,`
What is 101 in denary?|5|3|101|4 + 0 + 1 = 5
What is 1100 in denary?|12|6|10|8 + 4 = 12
What is 9 in binary?|1001|1010|111|8 + 1 = 9
What is the biggest number in 8 bits?|255|256|128|128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255
Why do computers use binary?|A switch is on or off|It looks clever|It is short|Tiny switches called transistors do all the work.`),
c('Adding in binary','1 + 1 = 10. Yes, really!','abacus',`
is a sum with a carry|1 + 1, 11 + 1, 101 + 1|Two ones meet in a column.
is a sum with no carry|1 + 0, 10 + 1, 100 + 11|No column has two ones.`,`
carry = move a 1 to the next column
overflow = the answer needs more bits than there are
least significant bit = the bit on the far right
most significant bit = the bit on the far left
place value = what each position is worth
powers of two = 1, 2, 4, 8, 16, 32
hexadecimal = counting in sixteens`,`
What is 1 + 1 in binary?|10|2|11|That is 2: one two and no ones.
What is 11 + 1 in binary?|100|12|111|3 + 1 = 4, which is 100.
What is 101 + 10 in binary?|111|1001|110|5 + 2 = 7, which is 111.
You add a 0 to the end of a binary number. What happens to it?|It doubles|It halves|It stays the same|Each bit moves up one place.
11111111 + 1 in 8 bits. What goes wrong?|Overflow|Nothing|A virus|256 needs 9 bits.`),
c('Text as numbers','Every letter has a code.','input-latin-letters',`
is a character with its own code|the letter B, the digit 7, a space, a question mark|The computer stores a number for it.
is not one single character|a sentence, a page, a file|It is made of many characters.`,`
character = one letter, digit, sign or space
ASCII = an early set of 128 codes
Unicode = codes for the world’s writing and emoji
A = code 65 in ASCII
encode = turn into code
decode = turn code back
string = a row of characters in a program`,`
If A is 65, what is C?|67|66|68|65, 66, 67.
If a is 97, what is e?|101|100|102|a, b, c, d, e: 97 + 4.
How many characters are in Hi Mum!|7|5|6|Count the space and the !
Why was Unicode made?|128 codes are not enough for all languages|ASCII was too long|For music|It has well over 100,000 characters.
Each character uses 1 byte. How big is a 500 character message?|500 bytes|50 bytes|4 bytes|500 × 1 byte.`),
c('Pictures as numbers','Zoom in far enough and it is all squares.','framed-picture',`
makes an image file bigger|more pixels, more colours|There is more to store.
makes an image file smaller|cropping it, compressing it, using fewer colours|There is less to store.`,`
pixel = one tiny square of a picture
resolution = how many pixels there are
colour depth = how many bits each pixel uses
bitmap = a picture stored pixel by pixel
vector = a picture stored as shapes and lines
compression = makes a file smaller
metadata = facts about a file, like the date`,`
A picture is 10 by 8 pixels. How many pixels is it?|80|18|108|10 × 8 = 80
1 bit per pixel gives how many colours?|2|1|10|0 or 1: black or white.
2 bits per pixel give how many colours?|4|2|3|00, 01, 10, 11.
An 8 by 8 picture has 1 bit per pixel. How many bytes is it?|8|64|16|64 bits ÷ 8 = 8 bytes
Which one stays sharp at any size?|A vector|A bitmap|A photo|Logos are often made this way.`),
c('Sound as numbers','Measure the wave thousands of times a second.','headphone',`
makes a sound file bigger|a higher sample rate, more bits per sample, stereo, a longer song|There are more numbers to keep.
makes a sound file smaller|MP3 compression, mono, a shorter clip|There are fewer numbers.`,`
analogue = changes smoothly
digital = stored as separate numbers
sample = one measure of the wave
sample rate = how many samples a second
lossy = throws some data away
lossless = keeps every bit of data
microphone = turns sound into an electric signal`,`
CD sound has 44,100 samples each second. How many in 2 seconds?|88,200|44,102|22,050|Double it.
Why does a low sample rate sound bad?|It misses parts of the wave|It is too loud|It is too long|Like joining only a few dots.
Which one is lossy?|MP3|WAV|FLAC|It drops sounds you would hardly hear.
What turns numbers back into sound?|A speaker|A camera|A mouse|It makes the air vibrate.
Why do we stream compressed sound?|It uses less data|It is louder|It is legal|It starts faster, too.`),
c('Algorithms and flowcharts','Start, do, ask, stop.','clipboard',`
is an algorithm|a recipe, a route from a map app, steps for long division|It is a list of steps in order.
is not an algorithm|a photo of a cake, a colour, a list of friends|There are no steps to follow.`,`
algorithm = steps to solve a problem
flowchart = a picture of an algorithm
diamond = the shape for a question
rectangle = the shape for an action
oval = the shape for start or stop
decomposition = breaking a big problem into small ones
abstraction = leaving out what does not matter`,`
How many ways out does a diamond have?|Two: yes and no|One|None|It is a decision.
Which shape is for input and output?|A slanted box|A circle|A star|It is called a parallelogram.
The London Tube map leaves out real distances. What is that?|Abstraction|A bug|A loop|You only need the lines and stops.
An arrow goes back to an earlier step. What is it?|A loop|A mistake|The end|The steps repeat.
What makes one algorithm better than another?|Fewer steps to the right answer|A longer name|More colour|It saves time and power.`),
c('Python: input, numbers and joining','Text in quotes. Numbers without.','snake',`
is a string in Python|"hello", "42", "a b"|It has quotes.
is a number in Python|42, 3.5, 100|It has no quotes.`,`
print = shows something on the screen
input = asks the user and gives back text
int = turns text into a whole number
float = a number with a decimal point
concatenate = join strings together
comment = a note that starts with #
syntax error = Python cannot read your line`,`
What does print("4" + "4") show?|44|8|4 + 4|Two strings are joined.
What does print(4 + 4) show?|8|44|4 + 4|Two numbers are added.
What does 7 // 2 give?|3|3.5|1|It is whole number division.
What does 7 % 2 give?|1|3|14|It is the remainder.
Why write int(input("Age? "))?|input gives text, and you need a number|To be neat|To make it faster|You cannot do sums with text.`),
c('Python: choices','if, elif, else, and mind the colon.','snake',`
is true when x is 7|x > 5, x != 3, x <= 7|Put 7 in and check it.
is false when x is 7|x < 7, x > 10, x != 7|Put 7 in and check it.`,`
condition = is either true or false
if = runs the block when it is true
elif = asks another question
else = runs when nothing above was true
indent = the space at the start of a line in a block
Boolean = True or False
else if = the long form of elif in many other languages`,`
How do you check that two things are equal in Python?|With two equals signs|With one equals sign|With a full stop|One equals sign stores a value.
x is 5 and y is 2. Is (x > 3 and y > 3) true?|No|Yes|It is an error|Both parts must be true.
x is 5 and y is 2. Is (x > 3 or y > 3) true?|Yes|No|It is an error|One true part is enough.
What must go at the end of an if line?|A colon|A comma|A full stop|Then indent the next line.
score is 80. if score > 70: print("A") elif score > 50: print("B"). What prints?|A|B|Both|Python stops at the first true one.`),
c('Python: loops','for when you know, while when you do not.','repeat-button',`
is best with a for loop|print 10 stars, go through a list, the 12 times table|You know how many times.
is best with a while loop|ask until the password is right, play until you lose|You do not know how many times.`,`
iteration = doing something again
for loop = repeats a set number of times
while loop = repeats as long as it is true
infinite loop = never stops
range(5) = 0, 1, 2, 3, 4
counter = a variable that goes up each time
break = jumps out of a loop`,`
How many times does for i in range(6) run?|6|5|7|0, 1, 2, 3, 4, 5
What is the last number in range(1, 5)?|4|5|1|It stops before the end number.
total = 0, then for i in range(4): total = total + i. What is total?|6|10|4|0 + 1 + 2 + 3 = 6
n = 10, while n > 0: n = n - 3. How many times does it run?|4|3|10|10, 7, 4, 1, then −2 stops it.
What makes while True: special?|It goes on until you break out|It runs once|It never runs|Games use it for the main loop.`),
c('Python: lists','One name, many things, counting from 0.','card-index-dividers',`
is something a list can do|append, sort, remove, reverse|Write a dot, then the word.
is not a thing you do to a list|charge it, paint it, fold it|Lists live inside programs.`,`
list = many values under one name
index = the position, starting from 0
append = add to the end
len = how many items there are
element = one item in a list
traverse = go through each item
random.choice = picks any one item`,`
pets = ["cat", "dog", "fish"]. What is pets[0]?|cat|dog|fish|Counting starts from 0.
pets = ["cat", "dog", "fish"]. What is len(pets)?|3|2|9|There are three items.
pets = ["cat", "dog", "fish"]. What is pets[-1]?|fish|cat|an error|−1 means the last one.
You ask for pets[3] when there are 3 items. What happens?|An index error|You get fish|You get cat|The last index is 2.
Which loop goes through a list?|for pet in pets:|if pet in pets:|print pets:|pet becomes each item in turn.`),
c('Build a quiz game','Plan it, code it, break it, fix it.','video-game',`
is a good test for “enter an age”|12, 0, −5, the word cat|Try normal, edge and silly values.
is a step in making a program|plan, code, test, improve|You go round more than once.`,`
debug = find and fix mistakes
logic error = it runs but gives the wrong answer
runtime error = it crashes while running
validation = checks the input makes sense
boundary test = tries values on the edge
score = a variable that counts right answers
function = a named block you can use again`,`
The score goes up when you are wrong. What kind of error is it?|A logic error|A syntax error|No error|The code runs, but the rule is the wrong way round.
How do you accept Paris, PARIS and paris?|Make it all lower case first|Ask three times|Use a loop for ever|answer.lower() does it.
A rule says 1 to 10. Which are the boundary tests?|0, 1, 10 and 11|5 and 6|100|Mistakes hide at the edges.
Why use a function for asking a question?|You write it once and use it often|It is longer|It is a rule|Fix it in one place and it is fixed for all.
Who should test your game?|Someone who has not seen it|Only you|Nobody|They will do things you never thought of.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: hardware, data, networks ---- */
c('Inside the CPU','Fetch, decode, execute. Repeat.','gear',`
makes a computer faster|more cores, a higher clock speed, more RAM, an SSD|It can do or hold more at once.
does not make a computer faster|a bigger screen, a new mouse mat, a red case|It does no computing.`,`
CPU = the part that carries out instructions
core = one worker inside the CPU
clock speed = how many cycles a second
gigahertz = a billion cycles a second
fetch = get the next instruction from memory
execute = carry it out
cache = tiny, very fast memory in the CPU`,`
What is the order?|fetch, decode, execute|execute, fetch, decode|decode, execute, fetch|Get it, understand it, do it.
How many cycles a second is 3 GHz?|3 billion|3 thousand|300|Giga means a billion.
What does a quad-core CPU have?|Four cores|Forty cores|Two cores|Quad means four.
Which one is lost when the power goes off?|RAM|SSD|A DVD|RAM is called volatile.
Which one is fastest?|Cache|RAM|Hard disk|It is right next to the core.`),
c('Software and operating systems','The boss of the machine.','desktop-computer',`
is an operating system|Windows, Android, Linux, macOS|It runs the whole machine.
is an application|a browser, a game, a word processor, a photo editor|It does one kind of job for you.`,`
operating system = runs the hardware and the apps
application = a program for the user
utility = looks after the computer, like antivirus
driver = lets the system talk to a device
open source = anyone may see and change the code
proprietary = owned, and the code is secret
update = fixes bugs and holes`,`
What does an operating system do?|Shares out memory and runs apps|Writes your essay|Cools the room|You notice it only when it goes wrong.
Why install updates?|They close security holes|They change the colour|They cost more|Many attacks use old holes.
Which one is open source?|Linux|Windows|iOS|Thousands of people have improved it.
Which one is a utility?|A backup tool|A racing game|A photo of a cat|It keeps the computer healthy.
Why must a new printer have a driver?|So the system knows how to talk to it|To move it|To add ink|Most now install themselves.`),
c('Spreadsheets: models that think','Change one cell and the rest follow.','bar-chart',`
is a spreadsheet function|SUM, AVERAGE, MAX, COUNTIF|It does a job on many cells.
is a chart type|pie, column, line, scatter|It shows the numbers.`,`
cell = one box in a spreadsheet
formula = a sum that starts with an equals sign
range = a block of cells, like A1:A10
absolute reference = stays fixed when copied, like $B$1
model = copies real life so you can try things
conditional formatting = colours a cell by its value
what-if = change a number and see what happens`,`
A1 is 4 and A2 is 6. What does the formula SUM(A1:A2) give?|10|24|2|4 + 6 = 10
Cells are 2, 4 and 9. What does AVERAGE give?|5|15|4|15 ÷ 3 = 5
What does IF(A1>50,"Pass","Try again") show when A1 is 50?|Try again|Pass|An error|50 is not more than 50.
Why use $B$1 for a price?|It must not move when you copy the formula|It is in dollars|It looks good|The $ signs lock it.
What does COUNTIF(A1:A5,">3") do for 1, 5, 3, 8, 4?|3|5|17|5, 8 and 4 are more than 3.`),
c('Databases','Ask a question and get only what you need.','file-cabinet',`
is a good field for a pet database|name, kind of animal, date of birth|Each field holds one fact.
is a good query|all dogs born after 2020, cats called Tom|It picks out some records.`,`
database = an organised store of data
table = rows and columns about one thing
record = one row, all about one item
field = one column, one kind of fact
primary key = different for each record
query = a question you ask the data
data type = text, number, date or yes/no`,`
Which one makes the best primary key for pupils?|A pupil number|A first name|An age|Two pupils may share a name.
Which data type is a phone number?|Text|Whole number|Date|A number would lose the 0 at the start.
Which two records match “age > 10 AND team = red”?|Only those that fit both|Those that fit one|All|AND needs both.
Why store date of birth and not age?|Age goes out of date|It is shorter|It is secret|The computer can work out the age.
Which law protects your data in the UK?|The Data Protection Act|The Highway Code|Magna Carta|You can ask what a company holds about you.`),
c('How data travels','Chopped up, sent off, put back together.','incoming-envelope',`
is part of a packet|the address it goes to, where it is from, its number, a bit of the data|It helps it get there.
is a thing that joins networks|a router, a cable, a wireless access point, a switch|It passes data on.`,`
packet = a small piece of data with an address
router = sends packets on the best path
IP address = a number for each device online
protocol = rules computers agree on
DNS = turns a web name into an IP address
ISP = the company that connects you
latency = the delay before data arrives`,`
Why is a message cut into packets?|If one is lost, only that one is sent again|To hide it|To make it longer|They can take different paths too.
Why do packets have numbers?|To put them in the right order|To count money|For luck|They can arrive mixed up.
What does DNS do?|Looks up the address of a website|Stops viruses|Prints|It is like a phone book.
Which matters most in an online game?|Low latency|A big screen|High volume|Lag makes you lose.
What does the s in https tell you?|The link is encrypted|It is a shop|It is small|It does not prove the site is honest.`),
c('LANs, WANs and Wi-Fi','One school or the whole world.','satellite-antenna',`
is a good thing about cables|fast, hard to spy on, steady|The signal stays in the wire.
is a good thing about Wi-Fi|you can move about, easy to add a phone, no wires to trip on|It uses radio waves.`,`
LAN = a network in one place
WAN = a network over a wide area
topology = the shape of a network
star network = each computer joins a middle switch
client = a computer that asks a server for things
bandwidth = how much data can go through each second
fibre = sends data as light`,`
What is the biggest WAN of all?|The internet|A school network|A game console|It joins billions of devices.
In a star network one cable breaks. What happens?|Only that computer is cut off|All stop|Nothing works again|But if the middle switch fails, they all stop.
How do most calls and pages cross the oceans?|By cables on the sea bed|By satellite|By ship|More than 95 parts in 100 go this way.
Why is Wi-Fi slow far from the router?|The signal gets weaker|The air is cold|It is tired|Walls soak it up as well.
A film is 4 GB. Which connection is best?|High bandwidth|High latency|A long cable|More data gets through each second.`),
c('Malware and hackers','Know the tricks, block the tricks.','bug',`
is a kind of malware|a virus, a worm, a trojan, ransomware, spyware|It is made to do harm.
helps to protect you|a firewall, updates, backups, antivirus|It shuts a door.`,`
malware = software made to do harm
virus = hides in a file and copies itself
worm = spreads by itself over a network
trojan = pretends to be something good
ransomware = locks your files and asks for money
phishing = a fake message to steal your details
firewall = checks what goes in and out`,`
Your files are locked and a note asks for money. What is it?|Ransomware|Spyware|A worm|A backup lets you say no.
Which email is most likely phishing?|Your account closes TODAY, click here!|Your library book is due|Practice is at 4|It wants you to panic.
What do you check on a link before you click?|Where it really goes|Its colour|Its length|Hold the mouse over it, or do not click at all.
What does an ethical hacker do?|Tests security with permission|Steals data|Writes viruses|Firms pay them to find holes.
Which UK law makes hacking a crime?|The Computer Misuse Act|The Theatre Act|The Road Act|Even guessing a friend’s password can break it.`),
c('Web pages with HTML','Open a tag, close a tag.','globe-with-meridians',`
is an HTML job|a heading, a paragraph, a link, an image|It says what each thing is.
is a CSS job|a background colour, a font size, a border, a wide margin|It says how it looks.`,`
HTML = says what is on a web page
CSS = says how it looks
JavaScript = makes a page do things
tag = a word in angle brackets
attribute = extra facts inside a tag
hyperlink = takes you to another page
alt text = describes a picture for those who cannot see it`,`
What does h1 mean in HTML?|The main heading|A hidden line|Hello|h2 is a smaller heading.
What does a closing tag have?|A slash|A star|A dot|p opens and /p closes.
Which tag makes a link?|a|link me|go|a stands for anchor.
In CSS, what does color: red; do?|Makes the text red|Makes a red box|Shows the word red|Note the American spelling.
Why write alt text?|Screen readers say it out loud|To hide it|It is a law of maths|It also shows if the picture does not load.`),
c('Style with CSS','One rule can dress a hundred pages.','artist-palette',`
is good web design|good contrast, clear menus, short lines, works on a phone|Everyone can use it.
is bad web design|yellow text on white, music that plays by itself, tiny links|People will leave.`,`
selector = picks what to style
property = what you change, like font-size
value = what you change it to
class = a name for things that share a style
padding = space inside the border
margin = space outside the border
responsive = changes to fit the screen`,`
Why keep CSS in its own file?|One change updates every page|It is secret|It is prettier|All pages link to it.
In p { color: blue; } what is p?|The selector|The value|The property|It picks each paragraph.
Which signs hold a CSS rule?|Curly brackets|Round brackets|Quotes|{ and }
A designer draws a plain plan of a page. What is it?|A wireframe|A firewall|A photo|Boxes show where things go.
Which part of the web page can check a form?|JavaScript|A picture|A heading|It can show “Please add your name”.`),
c('Searching data','Look at each one, or halve it each time.','magnifying-glass-tilted-left',`
can use binary search|a sorted list of names, a dictionary, pages of a book|It is in order.
needs linear search|a shuffled pack of cards, a messy drawer, a list in no order|You must look at each one.`,`
linear search = checks each item in turn
binary search = checks the middle and throws half away
sorted = in order
bubble sort = swaps neighbours again and again
merge sort = splits the list, then joins it in order
comparison = one check of two items
efficient = does the job with less work`,`
How many checks at most to find one of 8 sorted items with binary search?|4|8|64|8, 4, 2, 1.
A list has 1,000 items in no order. How many checks may linear search need?|1,000|10|500|It could be the very last one.
Find 7 in 1, 3, 5, 7, 9 with binary search. What do you check first?|5|1|7|It is in the middle.
What is 5, 2, 8, 1 after one pass of bubble sort?|2, 5, 1, 8|1, 2, 5, 8|5, 2, 1, 8|The biggest bubbles to the end.
How many checks at most for a million sorted names?|About 20|About 1,000|A million|Halve a million 20 times and you get to 1.`),
c('Logic: AND, OR, NOT','Tiny gates that make big choices.','light-bulb',`
gives 1 when both inputs are 1|AND, OR|1 and 1 will do for both.
gives 0 when both inputs are 1|XOR, NAND|XOR wants just one 1.`,`
AND = 1 only if both are 1
OR = 1 if at least one is 1
NOT = turns 1 into 0 and 0 into 1
truth table = shows the output for each input
logic gate = a tiny circuit that decides
XOR = 1 if the inputs are different
transistor = a tiny switch`,`
What is 1 AND 0?|0|1|2|Both must be 1.
What is 1 OR 0?|1|0|2|One is enough.
What is NOT (1 AND 1)?|0|1|2|1 AND 1 is 1, and NOT turns it round.
A truth table has 3 inputs. How many rows does it have?|8|6|3|2 × 2 × 2 = 8
A car beeps if the engine is on AND the belt is NOT done up. When does it beep?|Engine on, belt off|Engine off, belt off|Engine on, belt on|Both parts must be true.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term: make, model, think ---- */
c('Physical computing','A program that can feel and move.','robot',`
is an input|a light sensor, a button, a microphone, a tilt sensor|It tells the program something.
is an output|a motor, a buzzer, an LED, a screen|The program tells it to do something.`,`
sensor = measures something in the world
actuator = makes something move
microcontroller = a tiny computer on one chip
LED = a small light
threshold = the level where something happens
embedded system = a computer inside a machine
event = something that starts a piece of code`,`
Which one has an embedded system?|A washing machine|A wooden spoon|A brick|So do fridges, cars and toys.
A plant beeps if moisture < 300. What is 300?|The threshold|The output|The bug|Below it, the code acts.
What is the order?|input, process, output|output, input, process|process, output, input|Sense, think, act.
Why does an LED need a resistor?|To limit the current|To make it blue|To hold it up|Too much current burns it out.
Street lights come on by themselves. Which sensor do they use?|Light|Sound|Tilt|It gets dark, so they switch on.`),
c('Turtle art with functions','Draw one petal, then call it 12 times.','turtle',`
draws a shape with equal turns|turn 90 four times, turn 120 three times, turn 60 six times|The turns add up to 360.
does not close the shape|turn 100 three times, turn 50 four times|The turns do not add up to 360.`,`
function = a named block of code
parameter = a value a function needs
call = run a function by its name
return = give back an answer
nested loop = a loop inside a loop
pattern = something that repeats
reuse = use again without writing again`,`
You draw a square. How much do you turn each time?|90|60|45|360 ÷ 4 = 90
You draw a pentagon. How much do you turn each time?|72|108|90|360 ÷ 5 = 72
A loop of 6 has a loop of 4 inside. How many times does the inside run?|24|10|6|6 × 4 = 24
In def square(size): what is size?|A parameter|A loop|A colour|square(50) makes size 50.
Why give a function a good name?|You can read what it does|It runs faster|It is a law|draw_petal is better than fn1.`),
c('Simulations','Try it safely in a computer first.','game-die',`
is a good thing to simulate|a plane landing, a crowd leaving a stadium, how a virus spreads|The real test is risky or costly.
is easy to try for real|how a cake tastes, if a pen writes, if a door squeaks|No model is needed.`,`
simulation = a model that runs over time
random = you cannot tell what comes next
rule = tells the model what to do
trial = one run of the model
prediction = what the model says will happen
simplify = leave out small details
probability = how likely something is`,`
You roll a dice 600 times in code. About how many sixes?|100|6|600|600 ÷ 6 = 100
Why run it many times?|To see the usual result|To use power|To wait|One run could be a fluke.
A weather model is wrong. Why might that be?|The real world has more detail|Computers lie|Rain is shy|A model is always simpler than life.
Who learns in a simulator?|Pilots|Chairs|Clouds|They can crash with no one hurt.
Which line gives a dice roll in Python?|random.randint(1, 6)|random.dice(6)|print(6)|It includes both 1 and 6.`),
c('Artificial intelligence','It finds patterns. It does not understand.','robot',`
often uses AI|voice helpers, film suggestions, face unlock, translation apps|It learned from lots of data.
does not need AI|a light switch, a kettle, a pocket calculator|It follows one fixed rule.`,`
artificial intelligence = machines doing things that seem clever
machine learning = learns from examples
training data = the examples it learns from
bias = unfair results from one-sided data
chatbot = a program you can talk to
hallucination = when AI makes something up
deepfake = a false video or voice made with AI`,`
A face app works badly for darker skin. What is the likely cause?|Its training data was not varied|The phone is old|Too much light|Better data makes it fairer.
A chatbot gives you a fact. What do you do?|Check it somewhere else|Trust it|Learn it by heart|It can sound sure and be wrong.
You use AI for homework and hide it. What is the problem?|It is not your work and you learn less|It is slow|It is too short|Ask your teacher what is allowed.
Who is to blame if a driverless car crashes?|People still argue about it|The car|The road|Laws are still being made.
What did AlphaGo beat a champion at?|Go|Football|Cooking|It was in 2016.`),
c('People who made computing','From looms to laptops.','abacus',`
worked on computers or code|Ada Lovelace, Alan Turing, Grace Hopper, Tim Berners-Lee|Each one changed the world.
was famous for something else|Mozart, Florence Nightingale, Usain Bolt|They made music, saved lives or ran fast.`,`
Charles Babbage = designed the Analytical Engine
Ada Lovelace = wrote what many call the first program
Alan Turing = helped break Enigma and asked if machines can think
Grace Hopper = made an early compiler
Tim Berners-Lee = invented the World Wide Web
Bletchley Park = where codes were broken in the war
Colossus = an early computer built to break codes`,`
When did Tim Berners-Lee invent the Web?|1989|1889|2009|He gave it away for free.
What did Grace Hopper’s team tape in a book?|A real moth found in a computer|A cheque|A leaf|It was called the first real bug.
Who worked out the paths for early US space flights?|Katherine Johnson|Taylor Swift|Marie Curie|John Glenn asked for her to check the numbers.
What did Turing’s test ask?|Can a machine pass as a human in a chat?|Can it run?|Can it cook?|He wrote about it in 1950.
On whose face is the £50 note a tribute?|Alan Turing’s|Bill Gates’s|Charles Babbage’s|It came out in 2021.`),
c('Video and sound editing','Cut, trim, fade, share.','clapper-board',`
is a camera shot|a close-up, a long shot, a pan, a bird’s-eye view|It changes how we feel.
is an editing job|trim, fade, add a title, balance the sound|You do it after filming.`,`
storyboard = a comic strip plan of a film
timeline = where you put clips in order
transition = how one clip changes to the next
close-up = fills the screen with a face
pan = turns the camera from side to side
render = make the final video file
frame rate = pictures shown each second`,`
A film has 25 frames a second. How many are in 4 seconds?|100|29|6|25 × 4 = 100
Which shot shows a character’s feelings best?|A close-up|A long shot|A map|We see their eyes.
You want to use a pop song. What do you need?|Permission|Loud speakers|Nothing|Or pick music with a free licence.
What goes wrong most in school films?|The sound|The title|The colour|Get close to the mic and film where it is quiet.
What do you do first?|Storyboard|Render|Edit|A plan saves hours.`),
c('Data into stories','A chart can shout, whisper or lie.','chart-increasing',`
is an honest chart|the axis starts at 0, it has clear labels, it says where the data came from|You can trust it more.
is a misleading chart|the axis starts at 95, a 3D pie, no labels|It tricks your eye.`,`
infographic = facts shown with pictures
visualisation = data you can see
trend = the way things are going
outlier = far from the rest
correlation = two things change together
data source = where the numbers came from
survey = asks many people the same questions`,`
Ice cream sales and sunburn both go up. Does ice cream burn you?|No, sun causes both|Yes|Only mint|Correlation is not cause.
Which chart shows change over time?|A line graph|A pie chart|A tally|Your eye follows the line.
How many slices should a pie chart have?|Not many, about five at most|At least twenty|One|Thin slices are hard to compare.
You ask only your friends about football. What is wrong?|The sample is biased|Nothing|It is too big|They may all like the same things.
Florence Nightingale used a chart to show what?|Soldiers died from dirt more than wounds|How to cook|The weather|It helped to save lives.`),
c('Green computing','Your cloud has a chimney.','recycling-symbol',`
is a good way to cut e-waste|repair it, sell it, give it away, keep it for longer|It stays out of the bin.
is a bad way to deal with old tech|throw it in the bin, burn it, leave it in the street|It holds poisons and precious metals.`,`
e-waste = old electronic things thrown away
data centre = a building full of servers
planned obsolescence = made to go out of date
rare earth metals = used in phones and hard to mine
standby = off, but still using some power
carbon neutral = adds no extra carbon overall
right to repair = rules that let you fix your own things`,`
Which uses the most energy for one phone?|Making it|Charging it|Ringing it|So keep it for as long as you can.
Why do data centres need cooling?|Servers get hot|They are in deserts|To make ice cream|Some are built in cold places.
How much e-waste does the world make each year?|About 60 million tonnes|About 60 tonnes|None|Less than a quarter is recycled in the right way.
What must you do before you give a laptop away?|Wipe your data|Paint it|Break the screen|Deleting files is not enough.
Can computers help the planet?|Yes: smart heating and video calls save energy|No|Only old ones|There are two sides to it.`),
c('Digital inclusion','If you cannot get online, you are left out.','handshake',`
helps more people use tech|captions, big buttons, screen readers, free library computers|It opens the door.
shuts people out|videos with no captions, forms only online, tiny grey text|Think who cannot use it.`,`
digital divide = the gap between those with and without tech
accessible = can be used by disabled people
assistive technology = tools that help disabled people
screen reader = reads the screen out loud
captions = words on the screen for what is said
dark pattern = a design that tricks you
infinite scroll = a page that never ends`,`
Who gains from captions?|Deaf people, learners and people on a noisy bus|Only deaf people|Nobody|Good design for some helps many.
A cancel button is tiny and grey. What is it?|A dark pattern|Good design|A bug|It wants you to give up.
Why do apps send so many alerts?|To bring you back|To be kind|To save power|Your time makes them money. Turn some off.
How could a school close the divide?|Lend laptops|Ban books|Set more online work|Data and a quiet space matter too.
Red and green only show right and wrong. Who is left out?|Colour-blind people|Tall people|Left-handed people|Add a tick and a cross as well.`),
c('Design an app: plan','Who is it for? What do they need?','mobile-phone',`
is a good user need|find my bus fast, read big text, work with no signal|It is about the person.
is not a user need|win a prize for us, use my best colour, have 40 screens|It is about the maker.`,`
user = the person who uses it
persona = a made-up user you design for
user story = as a ..., I want ..., so that ...
prototype = a first rough version
wireframe = a plain sketch of a screen
success criteria = what it must do to be good
minimum viable product = the smallest version that works`,`
Which one is a user story?|As a runner, I want a timer so that I can beat my best.|Make a timer.|Running is good.|It says who, what and why.
What do you draw first?|Paper sketches|The final icon|An advert|Paper is quick to change.
Which feature should you build first?|The one it cannot work without|The prettiest|The hardest|Add the rest later.
How do you find out what users need?|Ask and watch them|Guess|Copy a game|People often do not do what they say.
You have 20 ideas and 3 weeks. What do you do?|Pick the most useful few|Do all 20 badly|Give up|Must have, should have, could have.`),
c('Design an app: build and pitch','Show it. Watch. Listen. Fix it.','rocket',`
is useful feedback|I could not find the back button, the text is too small, it froze when I typed 0|You know what to fix.
is not useful feedback|it is rubbish, nice, whatever|You do not know what to change.`,`
iteration = one more turn of make, test and improve
usability test = watch someone try your app
pitch = a short talk to win people over
launch = make it ready for all
bug report = says what you did and what went wrong
feature creep = adding more and more until it fails
evaluation = says how well it meets the need`,`
A tester is stuck. What do you do?|Watch and note it, do not help yet|Shout|Take over|If they are stuck, so will others be.
What is in a good bug report?|Steps, what happened, what should happen|A sad face|Your name only|So someone can make it happen again.
What does a pitch start with?|The problem you solve|The code|The font|Make them care first.
How many testers find most problems, as a rule of thumb?|About five|About five thousand|None|Then fix it and test again.
What do you do after the feedback?|Choose what to fix first|Fix nothing|Start all over|Big problems first.`),
c('Year 7 computing challenge','Mix it all together.','trophy',`
is a unit of data|bit, byte, kilobyte, megabyte|It measures how much there is.
is a Python word|print, while, input, elif|You type it in code.
is a security tool|firewall, antivirus, encryption|It keeps data safe.`,`
bit = the smallest unit of data
terabyte = 1,000 gigabytes
variable = a named box for a value
selection = choosing with if
sequence = steps in order
iteration = repeating with a loop
pixel = one dot of an image`,`
What is 1111 in denary?|15|4|16|8 + 4 + 2 + 1
Order them, smallest first.|kilobyte, megabyte, gigabyte|gigabyte, kilobyte, megabyte|megabyte, kilobyte, gigabyte|Each is 1,000 times the last.
What does "ha" * 3 give in Python?|hahaha|ha3|an error|The string repeats.
What are the three building blocks of any program?|Sequence, selection, iteration|Mouse, screen, keyboard|HTML, CSS, DNS|All programs are made of them.
What is 10 MB in kilobytes?|10,000|100|1,000|10 × 1,000`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].computing.days=1;

COURSE[7].art=[
/* ---- autumn term: the formal elements ---- */
a('The seven elements of art','Line, tone, shape, form, colour, texture, pattern.','artist-palette',`
is one of the formal elements|line, tone, texture, form, colour|All art is built from them.
is a tool|a brush, a sponge, a rubber, a palette knife|You hold it.`,`
line = a mark that moves from one point to another
tone = how light or dark something is
shape = flat, with an outline
form = a solid 3D shape
texture = how a surface feels or looks as if it feels
pattern = something that repeats
composition = how things are arranged`,`
A circle is a shape. What is the form?|A sphere|A square|A ring|Add shading and it looks solid.
Which element does a black and white photo rely on?|Tone|Colour|Sound|From white through greys to black.
Which line feels calm?|A long flat one|A zigzag|A jagged one|Think of the sea at rest.
Which pencil is darkest?|6B|HB|4H|B is for black, H is for hard.
What is negative space?|The space around and between things|A bad drawing|A black shape|Drawing it helps you get things right.`),
a('Line that speaks','A line is a dot that went for a walk.','pencil',`
is a way to change a line|press harder, go faster, use a stick and ink, break it up|It changes the mood.
is a word for a line|jagged, flowing, broken, delicate|It says how it looks.`,`
Paul Klee = said a line is a dot that goes for a walk
contour drawing = follows the edges
blind drawing = draw and do not look at the paper
continuous line = never lift your pen
gesture drawing = quick lines that catch movement
cross-hatching = crossed lines that make tone
weight = how thick or thin a line is`,`
What is the point of blind drawing?|You learn to look|To be perfect|To go to sleep|It looks odd, and that is fine.
How do you make a line look far away?|Thin and light|Thick and dark|Red|Thick dark lines jump forward.
Which artist drew animals with one line?|Pablo Picasso|Claude Monet|J. M. W. Turner|His dachshund is one flowing line.
How long is a gesture drawing?|Under a minute|A week|Three hours|You catch the energy, not the detail.
Which lines feel full of energy?|Diagonals|Flat ones|Dots|They look as if they are falling or rushing.`),
a('Tone: from flat to solid','Find the light first.','new-moon',`
is part of the shading on a ball|the highlight, the core shadow, the reflected light, the cast shadow|Look for all four.
is a way to build tone|hatching, stippling, blending, cross-hatching|Try each one.`,`
highlight = the brightest spot
cast shadow = the shadow a thing throws
reflected light = a soft glow bounced into the dark side
tonal scale = steps from white to black
chiaroscuro = strong light against dark
stippling = tone made with dots
gradient = a smooth change from light to dark`,`
Which artist is famous for chiaroscuro?|Caravaggio|Mondrian|Lowry|Faces shine out of deep black.
Where is the cast shadow?|On the side away from the light|On the lit side|Everywhere|It is darkest close to the object.
What happens if you leave out the darkest darks?|It looks flat|It looks solid|It looks wet|Be brave with a 4B pencil.
What can you use to lift out a highlight?|A putty rubber|A ruler|Glue|You draw with light.
In stippling, how do you make it darker?|Put dots closer|Use fewer dots|Use a lighter pen|Seurat’s paint works like this with colour.`),
a('Colour theory','The wheel is your map.','rainbow',`
is a pair of complementary colours|red and green, blue and orange, yellow and purple|They sit opposite on the wheel.
is a set of neighbours on the wheel|red and orange, blue and green, yellow and orange|They sit side by side.`,`
hue = the name of a colour
tint = a colour with white added
shade = a colour with black added
saturation = how bright or dull a colour is
harmonious = neighbours on the colour wheel
complementary = opposite on the colour wheel
tertiary = a primary mixed with a secondary`,`
How do you dull a bright red?|Add a little green|Add yellow|Add white|Its opposite calms it down.
What do you get from blue and yellow-green?|Blue-green|Orange|Purple|Tertiary colours have two names.
Which one is a tint?|Pink|Maroon|Navy|It is red with white.
Which colours seem to come forward?|Warm ones|Cool ones|Greys|Blues seem to sink back.
Who put dots of pure colour side by side?|Georges Seurat|Banksy|Henry Moore|Your eye mixes them.`),
a('Texture you can feel','Rough, smooth, sharp, soft.','potato',`
is real texture|tree bark, sandpaper glued on, thick paint, wool stitched on|You can feel it.
is a way to draw texture|short marks for fur, wavy lines for wood, dots for sand|It only looks rough.`,`
frottage = rubbing over a rough surface
impasto = paint put on thick
collagraph = a print from a glued collage
mark-making = all the kinds of marks a tool can make
sgraffito = scratching through a layer
tactile = nice to touch
Max Ernst = made art from rubbings`,`
Which artist used impasto a lot?|Vincent van Gogh|Bridget Riley|Hokusai|The paint stands up like icing.
How does frottage work?|Lay paper on wood and rub with a crayon|Cut the wood|Wet the wood|You have done it with a coin.
Which tool gives thick ridges of paint?|A palette knife|A pencil|A sponge|It is like buttering toast.
How do you draw shiny metal?|Strong lights and darks side by side|All one grey|Soft fuzz|Sharp edges make it gleam.
Which marks suit a hedgehog?|Short sharp lines|Smooth blending|Big circles|Let the lines follow its body.`),
a('Still life through time','Skulls, lemons and soup tins.','grapes',`
is often in a vanitas painting|a skull, a candle burning low, an hourglass, a dying flower|It says life is short.
is a stage of painting a still life|arrange it, sketch it, block in colour, add detail|Go from big to small.`,`
still life = a picture of things that do not move
vanitas = a still life about death and time
Paul Cézanne = painted apples from more than one angle
Clara Peeters = painted cheese and tiny self-portraits
symbol = stands for an idea
foreground = the part nearest to you
viewfinder = a frame that helps you choose`,`
What does a skull mean in a still life?|We all die one day|There is a pirate|It is Halloween|So use your time well.
Who painted 32 soup tins?|Andy Warhol|Clara Peeters|Cézanne|He asked what art is for.
Which layout is more interesting?|Things overlapping|Things in a row|Things in the corners|Overlap makes depth.
What does the rule of thirds say?|Put the main thing off centre|Use three colours|Paint for three hours|Split the frame in a 3 by 3 grid.
What did Clara Peeters hide in her jugs?|Reflections of herself|Money|Mice|It was one way to say “I made this”.`),
a('One-point perspective','All the lines run to one spot.','railway-track',`
is needed for one-point perspective|a horizon line, a vanishing point, a ruler|Lines go back to one point.
looks further away|a smaller tree, a paler hill, a thing higher up the page|Your brain reads the clue.`,`
horizon line = your eye level
vanishing point = where lines seem to meet
orthogonal = a line going to the vanishing point
Brunelleschi = worked out perspective in Florence
foreshortening = things pointing at you look short
aerial perspective = far things look pale and blue
eye level = the height of your eyes`,`
Which lines stay flat in one-point perspective?|Those that face you|Those going away|All of them|Uprights stay upright.
You sit on the floor. What happens to the horizon line?|It goes down|It goes up|It goes away|It is always at your eye level.
A road goes into the distance. What does it look like?|A triangle getting thin|A wide block|A circle|Its edges meet at the vanishing point.
Two rows of doors go down a corridor. What gets smaller?|The doors and the gaps between them|Only the doors|Nothing|Both shrink as they go back.
In which century did artists work it out?|The 15th|The 1st|The 20th|The Renaissance began it.`),
a('Two-point perspective and cities','Turn the corner.','cityscape',`
is seen in two-point perspective|the corner of a building, a box turned to one side|Two sides go back to two points.
is a city artist|L. S. Lowry, Stephen Wiltshire, Edward Hopper|They looked hard at streets.`,`
two-point perspective = lines go to two points on the horizon
L. S. Lowry = painted mills and matchstick people
Stephen Wiltshire = draws whole cities from memory
Edward Hopper = painted lonely rooms and streets
silhouette = a dark shape with no detail
skyline = the shape of a city on the sky
converge = come together`,`
What do you draw first in two-point perspective?|The nearest corner|The roof|The windows|Then send lines to both points.
Where do the two points sit?|On the horizon line|In the sky|On the corner|One is on each side.
How did Lowry show busy crowds?|Tiny bent figures|Huge faces|Dots|He worked in Salford.
What helps Stephen Wiltshire draw a city?|One helicopter ride and a great memory|A camera|Tracing|He is autistic and drew before he spoke.
How do you add mood to a city?|Choose the light and weather|Add more bricks|Use a ruler|Rain, dusk or fog change it all.`),
a('Portraits: proportion','Eyes are halfway down. Truly!','grinning-face',`
is about halfway down the head|the eyes, the tops of the ears|Most people draw them too high.
is a famous portrait|the Mona Lisa, Girl with a Pearl Earring, The Scream|You have seen the face before.`,`
proportion = how big each part is compared with the rest
self-portrait = a picture you make of yourself
three-quarter view = turned part of the way
profile = a face from the side
likeness = looks like the real person
sitter = the person who is drawn
grid method = copying square by square`,`
How many eyes would fit across a head?|About five|Two|Ten|One eye’s width sits between the eyes.
Where does the bottom of the nose go?|Half way from eyes to chin|Next to the eyes|On the chin|Then the mouth is a third of the way down from there.
Who painted over 50 self-portraits with her pain in them?|Frida Kahlo|Vermeer|Munch|She was in a terrible bus crash at 18.
Which part of an eye makes it look alive?|The white highlight|The eyebrow|The outline|One small dot does it.
Should you draw every hair?|No, draw the big shapes of light and dark|Yes|Only grey ones|Add just a few strands.`),
a('Portraits that say who you are','Clothes, objects, colour, place.','crown',`
tells us about the sitter|what they hold, their clothes, the room, their pose|The painter chose it all.
is a portrait of power|Holbein’s Henry VIII, a queen on a coin, a general on a horse|It is made to impress.`,`
Hans Holbein = painted Henry VIII
Kehinde Wiley = paints Black sitters like old kings
Chuck Close = made huge faces from small squares
Amrita Sher-Gil = a great painter of Indian women
commission = pay an artist to make a work
pose = how the sitter stands or sits
gaze = where the eyes look`,`
Why did Henry VIII stand with his feet wide?|To look strong|He was cold|He was dancing|It is power in paint.
Who painted Barack Obama among leaves?|Kehinde Wiley|Holbein|Lowry|Each flower stood for a part of his life.
How does looking straight at us feel?|Direct and bold|Shy|Sleepy|A turned head feels more private.
You make a portrait with no face. How?|Show their things or their hands|You cannot|Leave it blank|Shoes and bags tell stories.
Which colour choice could show sadness?|Cool blues|Hot orange|Gold|Picasso had a Blue Period.`),
a('Masks of the world','Hide your face, become someone else.','japanese-dolls',`
is a use for a mask|dance, theatre, healing, festivals, protection|Masks do things. They are not just to look at.
is a place with famous masks|Venice, Japan, Mali, Mexico, Bali|Each has its own style.`,`
Noh = Japanese theatre with calm wooden masks
Dogon = a people of Mali with tall dance masks
carnival = a street festival, often with masks
symmetry = the same on both sides
exaggerate = make bigger than life
ceremony = a special event with set actions
cultural appropriation = taking from a culture with no respect`,`
A Noh actor tips the mask down. What happens?|It seems sad|It falls off|It laughs|Light and shadow change the face.
Which modern artist copied ideas from African masks?|Pablo Picasso|John Constable|William Morris|He often did not name the makers.
How do we use ideas from other cultures well?|Learn, name the makers and give credit|Copy and sell|Never look|Respect comes first.
Why are many masks bigger than a face?|To be seen from far away|By mistake|To keep warm|It adds power too.
What is a good base for a papier-mâché mask?|A balloon or a mould|A plate of soup|A brick|Let each layer dry.`),
a('Clay: build it to last','No air bubbles, no thin legs.','amphora',`
is a way to build with clay|pinching, coiling, slabs, throwing on a wheel|People did three of them long before wheels.
is a stage of clay|slip, leather hard, bone dry, fired|It changes as water leaves.`,`
slip = watery clay used as glue
score = scratch before you join
kiln = a very hot oven for clay
glaze = a coat that turns to glass
bisque = clay fired once
terracotta = orange-brown clay
Grayson Perry = a potter who tells stories on vases`,`
Why might a pot blow up in the kiln?|It was still damp or had trapped air|It was too red|It was old|Steam has to get out.
How do you join two bits?|Score, slip and press|Glue stick|Just push|The scratches hold on to each other.
How hot is a kiln, more or less?|About 1,000 °C or more|100 °C|50 °C|A kitchen oven reaches about 250 °C.
What does a glaze do?|Makes it shiny and keeps water in|Makes it soft|Makes it float|It melts into glass.
Which army is made of terracotta?|The one buried in China|The Roman one|The British one|There are about 8,000 soldiers.`),
a('Artist study: how to write about art','Look, name it, say why.','memo',`
is a good art sentence|The cold blues make the room feel lonely, Thick paint makes the storm feel wild, The empty chair makes us miss someone|It names a thing and its effect.
is a weak art sentence|It is nice, I like it, It has colours|It could be about any picture.`,`
context = when, where and why it was made
medium = what it is made from
content = what is in the picture
form in analysis = how it is put together
mood = how it makes you feel
annotate = add notes to a picture
critic = writes about art`,`
What are the four things to write about?|Content, form, process, mood|Big, small, old, new|Red, blue, green, black|Say what, how, with what, and why.
What does process mean?|How it was made|How much it cost|Who bought it|Look for brush marks and layers.
What should go beside a picture you use?|Artist, title, date|Your age|A star|It is fair and useful.
What do you add after a fact about an artist?|How it links to your own work|A joke|Nothing|Your book is about your ideas.
Which word is better than nice?|Delicate|Good|Cool|Pick words that only fit this one.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: movements and print ---- */
a('Impressionism','Paint the light, and paint it fast.','sunrise',`
is true of the Impressionists|quick strokes, painting outdoors, everyday life, bright shadows|They broke the rules.
was liked by the old art schools|smooth finish, Greek gods, dark browns|Impressionists wanted none of it.`,`
Claude Monet = painted water lilies and haystacks
Berthe Morisot = painted women and children at home
Edgar Degas = painted dancers
en plein air = painting outdoors
Impression, Sunrise = the painting that gave them the name
Salon = the big official show in Paris
broken colour = small strokes that mix in your eye`,`
Where did the name come from?|A critic making fun of a Monet title|A king|A paint shop|They kept it.
What new thing let them paint outdoors?|Paint in metal tubes|Electric light|Cars|Trains took them to the country too.
Why did Monet paint one haystack many times?|The light kept changing|He forgot|He loved hay|He had many canvases on the go.
What colour are their shadows?|Blue and purple|Only black|White|They looked again and saw colour.
What did Berthe Morisot do that few women could then?|Showed in nearly every group show|Vote|Fly|She was at the heart of the group.`),
a('Van Gogh and the Post-Impressionists','Colour from the heart.','sunflower',`
is by Van Gogh|The Starry Night, Sunflowers, The Bedroom|He painted over 800 oils.
is another Post-Impressionist|Gauguin, Cézanne, Seurat|They went four different ways.`,`
Vincent van Gogh = painted with thick swirling strokes
Paul Gauguin = used flat bold colour
pointillism = painting with dots
Theo = Vincent’s brother, who helped him
Arles = the French town full of sun
expressive = shows feeling
bold outline = a strong dark edge`,`
How many paintings did Van Gogh sell in his life, as far as we know?|Very few|Thousands|All of them|Now they sell for millions.
What did he collect and copy?|Japanese prints|Stamps|Swords|Look at his bold outlines.
How do we know his thoughts?|From about 650 letters to Theo|From films|From a blog|They are full of tiny drawings.
Why did he paint so many self-portraits?|Models cost money|He was vain|He lost a bet|He had a mirror and lots to say.
Who looked after his fame when he died?|Jo, his brother’s wife|Gauguin|Nobody|She sold and lent his work with great care.`),
a('Fauves: wild beasts','A green face? Why not!','tiger-face',`
is true of Fauve painting|bright unreal colour, simple shapes, loose brush marks|It shouts.
is an animal or thing in the Fauve style|a red tree, a green nose, an orange sky|The colour shows a feeling.`,`
Fauvism = painting with wild colour
Henri Matisse = led the Fauves and later cut paper
André Derain = painted London in pink and green
arbitrary colour = not the real colour
cut-outs = pictures made from painted paper
Fauve = French for wild beast
decorative = made to please the eye`,`
Why were they called wild beasts?|Their colours shocked a critic|They bit people|They painted tigers|It was in Paris in 1905.
What did Matisse call his cut-outs?|Painting with scissors|Snipping|Paper fun|He was ill and worked from bed.
Which one is by Matisse?|The Snail|Guernica|The Hay Wain|It is a spiral of paper blocks.
How do you pick arbitrary colour?|By feeling or for contrast|By what is there|By price|Try the opposite of the real one.
What helps wild colour work?|Keep the light and dark right|Use more black|Draw smaller|A green face still needs a dark side.`),
a('Surrealism','A melting clock makes sense in a dream.','cloud',`
is a surreal idea|a train coming out of a fireplace, a phone with a lobster on it, a cup made of fur|Two things that do not belong meet.
is a Surrealist|Salvador Dalí, René Magritte, Leonora Carrington|They painted dreams.`,`
Surrealism = art from dreams and the hidden mind
juxtaposition = putting odd things side by side
René Magritte = painted a pipe and wrote “This is not a pipe”
Salvador Dalí = painted soft melting clocks
Leonora Carrington = painted strange tales and beasts
Meret Oppenheim = made a cup covered in fur
scale change = making a small thing huge`,`
Why did Magritte write “This is not a pipe”?|It is only a picture of one|He could not spell|It was a hat|You cannot smoke a painting.
What is exquisite corpse?|A drawing game with folded paper|A ghost film|A pen|Each person adds a part and cannot see the rest.
Whose ideas about dreams did they like?|Sigmund Freud’s|Isaac Newton’s|Karl Benz’s|He was a doctor in Vienna.
How do you make a surreal picture?|Paint odd things in a very real way|Splash paint|Use only blue|The calm finish makes it stranger.
Which one uses scale change?|An apple that fills a room|A small mouse|A red apple|Magritte painted just that.`),
a('Pop Art','Comics, soup and film stars.','megaphone',`
is a Pop Art idea|comic strips, adverts, film stars, tins of food|It came from everyday life.
is a Pop artist|Andy Warhol, Roy Lichtenstein, Pauline Boty, Peter Blake|They worked in the 1950s and 1960s.`,`
Pop Art = art from adverts, comics and shops
Roy Lichtenstein = painted huge comic scenes
Ben-Day dots = the dots used to print comics
Pauline Boty = a British Pop artist
screen print = ink pushed through a mesh
mass-produced = made in huge numbers
onomatopoeia = WHAAM! and POW!`,`
Why did Warhol repeat one face many times?|Like goods on a shelf|He forgot|To save paint|He called his studio The Factory.
How did Lichtenstein make his dots?|By hand, with a stencil|With a real comic press|With peas|He copied a machine by hand!
Where did Pop Art begin?|Britain|Japan|Egypt|Then it grew huge in America.
What was new about Pop Art?|It said shop things can be art|It was old|It used oil|Some people hated it.
Who made the Sgt. Pepper album cover?|Peter Blake and Jann Haworth|Warhol|Dalí|It is a crowd of cut-out faces.`),
a('Op Art','It is flat. So why does it move?','dizzy',`
makes an optical illusion|lines that get closer, black next to white, curves in a grid|Your eye is tricked.
is by an Op artist|Movement in Squares, Vega, Fall|Bridget Riley and Victor Vasarely made them.`,`
Op Art = short for optical art
Bridget Riley = a British Op artist
Victor Vasarely = called the father of Op Art
optical illusion = the eye is tricked
contrast = big difference
monochrome = one colour, or black and white
rhythm = a repeat that makes the eye move`,`
How do you make a square look as if it bends in?|Make the squares get thinner|Paint it red|Cut a hole|It is all in the spacing.
When was Op Art at its height?|The 1960s|The 1660s|The 1860s|It was soon on dresses as well.
What do you need most?|Careful measuring|Luck|Thick paint|A ruler and patience.
What is an impossible object?|A drawing that could not be built|A very big one|A lost one|M. C. Escher drew stairs that never end.
Which two colours buzz most side by side?|Red and green|Pale blue and grey|Brown and black|Complementary colours seem to shake.`),
a('Lettering and logos','Every letter has a mood.','input-latin-letters',`
is part of a letter or typeface|a serif, a stem, a bowl, bold or light weight|Type has its own words.
makes a good logo|simple, easy to remember, works tiny, works in black|Think of the ones you know.`,`
typography = the art of letters
serif = the small foot on a letter
sans serif = letters with no small feet
kerning = the space between two letters
calligraphy = beautiful writing by hand
logo = a sign for a brand
brand = how a company looks and feels`,`
Which one is best for a road sign?|A clear sans serif|Curly script|Tiny serif|You read it at speed.
Who designed the UK’s road sign letters?|Margaret Calvert and Jock Kinneir|Warhol|Matisse|She drew the children crossing sign too.
Where is calligraphy a great art?|China, Japan and the Muslim world|Nowhere|Only in Wales|The brush or pen shows the hand.
Why test a logo at a tiny size?|It must work on a phone icon|To save ink|For fun|Small details vanish.
Which one feels strong?|Thick capitals|Thin curls|Pale dots|Match the style to the message.`),
a('Printmaking: many from one','Cut away the light, leave the dark.','printer',`
is a kind of print|lino cut, monoprint, etching, screen print|You press or push ink.
is a printing tool|a roller, a press, a cutter, an inking tray|Mind your fingers with the cutter.`,`
relief print = ink sits on the raised part
etching = lines bitten into metal by acid
monoprint = a print you can make only once
edition = a set of the same print
registration = lining up each colour
Katsushika Hokusai = made The Great Wave
Dürer = a German master of woodcut`,`
A print is marked 3/50. What does it mean?|The third of fifty|3 out of 50 marks|50 colours|The artist writes it in pencil.
What happens to letters in a lino cut?|They come out back to front|They vanish|They get bigger|Cut them in reverse.
Where do your fingers go when you cut?|Behind the blade|In front of it|Under it|Always cut away from you.
What if there is too much ink?|Fine lines fill in|It dries fast|It turns blue|Listen for a soft hiss from the roller.
Why did prints matter before photos?|Many people could own a picture|They were huge|They were secret|Dürer became famous all over Europe.`),
a('Pattern: Islamic design','Circles, stars and no end.','star',`
is found in Islamic art|geometric stars, flowing plants, calligraphy, tiles|It covers walls, books and bowls.
is a tool for geometric pattern|a compass, a ruler, a grid|You need nothing else.`,`
tessellation = shapes that fit with no gaps
arabesque = flowing plant pattern
geometric = made from maths shapes
Alhambra = a palace in Spain full of tiles
mosaic = a picture made of small pieces
rotational symmetry = looks the same as it turns
infinite = with no end`,`
Which shapes tessellate on their own?|Triangles, squares and hexagons|Circles|Pentagons with equal sides|Bees chose the hexagon.
Why are there few people in mosque art?|To keep the mind on God, not on pictures|They had no paint|It was too hard|Pattern can suggest that God has no end.
How do you start a star pattern?|Draw a circle and divide it|Draw a face|Guess|Six steps of the compass go round it.
Which artist was inspired by the Alhambra?|M. C. Escher|Lowry|Turner|He turned tiles into birds and fish.
How many times does an 8-pointed star match itself in one turn?|8|4|16|Turn it 45° each time.`),
a('Pattern: William Morris and nature','“Have nothing in your house that is not useful or beautiful.”','herb',`
is a William Morris design|Strawberry Thief, Willow Bough, Acanthus|Leaves, birds and flowers fill it.
is an idea of Arts and Crafts|hand-made things, honest materials, happy workers|They did not like factory goods.`,`
William Morris = designed wallpaper and cloth
Arts and Crafts = a movement for hand-made things
motif = the part that repeats
half-drop repeat = each column moves down by half
textile = cloth
May Morris = his daughter, a master of embroidery
stylised = made simpler than real life`,`
What gave him the idea for Strawberry Thief?|Birds in his garden|A film|A robbery|They ate his fruit.
Why did he dislike factories?|Dull work and ugly goods|They were slow|They were far away|But his hand-made things were very costly.
How do you make a repeat tile?|Cut it, swap the halves, fill the gap|Fold it|Trace it twice|The edges will then match.
Which repeat hides the joins best?|Half-drop|Simple grid|Random|Wallpaper uses it a lot.
What do you do first?|Draw real plants|Pick a price|Print it|Study before you simplify.`),
a('Sculpture: carve, cast, build','Take away, add on or pour in.','moai',`
is taking away|carving marble, carving soap, whittling wood|You cannot put it back.
is adding on|building with wire, clay coils, card joined with glue|You can keep changing it.`,`
Barbara Hepworth = carved smooth forms with holes
Michelangelo = carved David from one block
casting = pouring into a mould
bronze = a metal often used for casting
maquette = a small model for a big sculpture
in the round = made to be seen from all sides
plinth = the block a sculpture stands on`,`
Where can you see Hepworth’s garden of sculpture?|St Ives|Leeds station|Paris|She lived and worked there.
Why did she put holes in her work?|To let in light and see through|To save stone|By accident|The space is part of the form.
How tall is Michelangelo’s David?|Over 5 metres|Life size|50 cm|He carved it in about three years.
Which material can hold thin arms out?|Bronze|Marble|Chalk|Marble would snap without a support.
Which one is a maquette?|A clay model 10 cm high|A finished statue|A photo|You solve problems when it is small.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term: the wide world of art ---- */
a('Ancient Egypt: art with rules','Head sideways, eye front on.','camel',`
is a rule of Egyptian painting|head from the side, eye from the front, big means important|It hardly changed for 3,000 years.
was used by Egyptian artists|a grid of squares, reed brushes, ground-up minerals|They worked as a team.`,`
hieroglyph = a picture that stands for a sound or word
composite view = parts seen from different sides
scale = size, here showing importance
tomb = where the dead were laid
papyrus = paper made from reeds
Nefertiti = the queen with the famous painted bust
register = a strip of pictures`,`
Why is the king painted so big?|He was the most important|He was a giant|He was near|Size shows rank.
Why show each part from its best side?|So it was complete for the next life|They could not draw|To be funny|The dead would need all of it.
What did blue pigment often come from?|Ground minerals and glass|Berries|Ink pens|Egyptian blue was one of the first made colours.
Where is the bust of Nefertiti now?|Berlin|London|New York|Egypt has asked for it back.
What did the grid do?|Kept the proportions the same|Kept out flies|Showed the price|You can still see the lines on some walls.`),
a('Chinese ink painting','Four treasures and a lot of breath.','pine-decoration',`
is one of the four treasures|brush, ink, paper, ink stone|A scholar’s desk had them all.
is often painted in ink|bamboo, mountains, plum blossom, mist|Each has a meaning.`,`
ink wash = ink thinned with water
xuan paper = soft paper that drinks ink
scroll = a long picture you unroll
seal = a red stamp with the artist’s name
Qi Baishi = painted lively shrimps and crabs
empty space = the part left white on purpose
calligraphy = writing as art`,`
What does bamboo stand for?|Bending but not breaking|Money|Winter sport|It is strong in the wind.
What is the white mist made of?|Bare paper|White paint|Chalk|Leaving out is a skill.
Can you rub out ink?|No, so think first|Yes|Only when wet|Each stroke counts.
How do you read a hand scroll?|Unroll it a bit at a time|All at once|From the back|It is like a slow film.
How do you hold the brush?|Upright|Flat|By the hairs|The whole arm moves.`),
a('Japanese prints and manga','From The Great Wave to your comic.','japanese-castle',`
is true of ukiyo-e prints|flat colour, bold outline, cut-off edges, everyday scenes|Many blocks made one print.
is used in manga|speed lines, big eyes, panels, sound words|You read it from right to left.`,`
ukiyo-e = pictures of the floating world
Hokusai = made 36 Views of Mount Fuji
Hiroshige = made prints of rain and roads
manga = Japanese comics
panel = one box in a comic
gutter = the gap between panels
Osamu Tezuka = drew Astro Boy`,`
What is tiny in The Great Wave?|Mount Fuji|The wave|The sky|Look under the curl.
How many people made one print?|Four or so: artist, cutter, printer, publisher|One|A thousand|The artist only drew it.
Which artists in Europe loved these prints?|Van Gogh and Monet|Holbein and Dürer|Banksy|Monet had over 200.
What happens in the gutter?|Your mind fills in what is missing|The words go there|Nothing at all|That is the magic of comics.
How do you show speed?|Lines behind the runner|A big smile|A blue sky|A tilted pose helps as well.`),
a('Aboriginal Australian art','The oldest living art tradition on Earth.','kangaroo',`
is true of Aboriginal art|it can map land and water, some stories are secret, it is tens of thousands of years old|Always ask who may tell the story.
is wrong to do|copy sacred symbols, say it is just dots, sell fakes|It hurts the people it belongs to.`,`
Dreaming = stories of how the world was made
ochre = earth colours: red, yellow and white
rock art = pictures on cave walls and cliffs
Emily Kame Kngwarreye = began to paint on canvas in her late seventies
Papunya = where the dot painting movement began in 1971
songline = a path across the land told in song
elder = a wise older person`,`
Why did artists at Papunya cover signs with dots?|To hide sacred parts from outsiders|For fun|To save paint|Some things are not for all to know.
How old is the oldest rock art in Australia?|Many tens of thousands of years|200 years|2,000 years|It is older than the pyramids by far.
What may a U shape stand for in desert art?|A person sitting|A horseshoe|A smile|It is the mark left in the sand.
Is there just one Aboriginal style?|No, there are hundreds of peoples|Yes|Two|Bark painting in the north looks quite different.
What should you do to learn from it with respect?|Read about the artist and make your own story|Copy a sacred story|Sell it|Use your own places and signs.`),
a('Mexican murals and Frida','Walls for the people.','cactus',`
is a Mexican artist|Diego Rivera, Frida Kahlo, José Clemente Orozco|They worked after the revolution.
is often in Kahlo’s pictures|monkeys, flowers, pain, Mexican dress|She painted her own life.`,`
mural = a big picture on a wall
Diego Rivera = painted history on public walls
fresco = painting on wet plaster
revolution = a sudden change of who rules
Day of the Dead = a festival to remember loved ones
papel picado = paper cut into lace
marigold = the orange flower of the festival`,`
Why paint on public walls?|So all could see it, even if they could not read|It was cheaper than paper|To hide cracks|Art for the many, not the few.
How did Frida begin to paint?|In bed after a crash|At a circus|In a plane|Her mum fixed a mirror above her.
What do Day of the Dead skulls show?|Love and memory, not fear|Danger|Poison|Families bring food and light candles.
Which one must dry slowly?|A fresco|A pencil sketch|A photo|The colour becomes part of the wall.
Did Frida call herself a Surrealist?|No, she said she painted her own reality|Yes|She did not say|“I never painted dreams.”`),
a('Photography: compose it','Move your feet before you press.','camera',`
is a way to compose a photo|rule of thirds, leading lines, framing, a low angle|It guides the eye.
is a photo job for light|backlight, golden hour, shade, flash|Light is your paint.`,`
aperture = the hole that lets light in
shutter speed = how long light gets in
focus = the sharp part
depth of field = how much is sharp
leading line = takes your eye into the picture
golden hour = soft light near dawn or dusk
Dorothea Lange = took Migrant Mother in 1936`,`
You want a runner frozen in the air. What do you use?|A fast shutter|A slow shutter|No light|1/1000 of a second will do it.
You want silky water. What do you use?|A slow shutter and a tripod|A fast shutter|Flash|The camera must not move.
What does a low angle do to a person?|Makes them look powerful|Makes them look small|Hides them|From above they look weak.
When is golden hour?|Just after sunrise and before sunset|Noon|Midnight|Shadows are long and warm.
What must you ask before you post a photo of a friend?|Is it OK with you?|Is it art?|Nothing|It is their face.`),
a('Collage and protest','Cut the news and make it say something new.','newspaper',`
is used for collage|old maps, tickets, magazines, fabric|It brings its own history.
is an artist who protests|Hannah Höch, Barbara Kruger, Shepard Fairey|They want you to think.`,`
photomontage = a collage made of photos
Hannah Höch = cut up magazines in Germany in the 1920s
Dada = art that laughed at a world gone mad
Barbara Kruger = puts bold words on photos
slogan = a short strong message
layer = one thing over another
propaganda = art that pushes one view`,`
When did Dada begin?|During the First World War|In 2005|In 1066|They thought sense had led to war.
What makes a poster work at a glance?|Few words and one strong image|Lots of small print|Ten colours|You have about three seconds.
Why tear paper and not cut it?|Rough edges add feeling|It is tidy|It is a rule|Cut edges feel cold and sharp.
Is it fair to use a photo from the web?|Check the rights or take your own|Always|Never think about it|Make it your own in some way.
What comes first?|What you want to say|The glue|The frame|Then find images that fight or fit.`),
a('Fashion and textile art','Wear your idea.','dress',`
is a fabric skill|weaving, batik, embroidery, felting, screen print|Each changes or makes cloth.
is a natural fibre|cotton, wool, silk, linen|It comes from plants or animals.`,`
batik = drawing on cloth with wax, then dyeing
appliqué = sewing shapes on to cloth
Yinka Shonibare = dresses figures in bright wax cloth
Faith Ringgold = made story quilts
loom = a frame for weaving
upcycle = turn old clothes into better ones
mood board = pictures that set the feeling`,`
What does wax do in batik?|Stops the dye|Makes it shiny|Glues it|Boil it out and the pattern is there.
Who told her family’s tales on quilts?|Faith Ringgold|Coco Chanel|Mary Quant|Tar Beach is the best known.
What is odd about “African” wax cloth?|Dutch firms sold it, copying Indonesian batik|It is made of wax|It is paper|Shonibare uses it to talk about empire.
How many litres of water make one cotton T-shirt?|About 2,700|About 27|About 2|So wear it for years.
What goes on a mood board?|Colours, textures and pictures|Your lunch|A finished dress|It helps you stay on one idea.`),
a('Land, light and Turner','Weather is the star of the show.','sunset',`
is a British landscape artist|J. M. W. Turner, John Constable, David Hockney|They looked hard at the land.
is a watercolour skill|wet on wet, dry brush, a wash, lifting out|Water does half the work.`,`
wash = a thin flat layer of paint
wet on wet = colour dropped on wet paper
Turner = painted storms, steam and light
Constable = painted Suffolk fields and clouds
sublime = so huge it makes you feel small
Hockney = paints on canvas and on a tablet
masking fluid = keeps the paper white`,`
Which painting shows an old warship being towed away?|The Fighting Temeraire|The Hay Wain|The Snail|A small steam tug pulls it at sunset.
In watercolour, where does white come from?|The paper|A white tube|Chalk|Plan it before you start.
What do you paint first?|The lightest colours|The darkest|The frame|You can add dark, but not take it away.
What did Constable paint again and again?|Clouds|Cats|Ships|He wrote the time and wind on the back.
Which drops bleed into soft edges?|Wet on wet|Dry brush|Wet on dry|Great for skies.`),
a('Art and maths','Spirals, shells and golden boxes.','spiral-shell',`
has a Fibonacci spiral or count|a sunflower head, a pine cone, a pineapple|Count the spirals: 8, 13, 21.
is an artist who used maths|Mondrian, Escher, Leonardo, Sol LeWitt|Order can be beautiful.`,`
golden ratio = about 1.618 to 1
Fibonacci = 1, 1, 2, 3, 5, 8, 13
Mondrian = painted grids in red, blue and yellow
fractal = the same shape at every size
Sol LeWitt = wrote rules for others to draw
symmetry = one half matches the other
ratio = how big one is compared with another`,`
What comes after 5, 8, 13?|21|18|26|Add the last two: 8 + 13.
How did Sol LeWitt make wall drawings?|He wrote rules and others drew them|With a robot|In his sleep|The idea was the art.
Did Mondrian use a ruler for his lines?|Often he moved tape by eye|Always a computer|He never planned|He moved lines for weeks until they felt right.
Which one is like a fractal?|A fern|A ball|A brick|Each leaf looks like the whole.
Do all famous paintings use the golden ratio?|No, that is often a myth|Yes|Only old ones|Check the claim before you trust it.`),
a('Final piece: ideas and plans','Ten bad ideas come before one good one.','light-bulb',`
belongs in a sketchbook|tests, notes, mistakes, photos, artist studies|It shows how you think.
is a sign of a strong idea|it means something to you, you can do it in time, it links to an artist|Check all three.`,`
theme = the big idea you work from
mind map = ideas that branch out
thumbnail = a tiny quick sketch
experiment = try it to see
develop = make an idea better step by step
refine = small careful changes
intention = what you want it to say`,`
How many thumbnails should you do?|At least six|One|None|The first idea is rarely the best.
Your test went wrong. What do you do?|Keep it and write why|Tear it out|Hide it|It shows you learned.
What should you test before the real thing?|Colours and materials|The frame|The price|A small test saves a big mess.
How does an artist study help?|You borrow a method, then change it|You copy it all|It fills pages|Say what you took and why.
What if you have no ideas?|Go and draw what is around you|Wait|Give up|Ideas come while you work.`),
a('Final piece: make, show, talk','Step back three metres and look.','framed-picture',`
helps you check your work|stepping back, a mirror, a photo in grey, a friend’s eyes|You see it fresh.
is part of putting on a show|labels, lights, hanging at eye level, a title|The show is a work of art too.`,`
curator = plans a show
exhibition = art on show
label = artist, title, date and medium
evaluate = judge what works and why
portfolio = your best work together
critique = kind and honest talk about art
title = can change how we see a work`,`
Which one is a useful comment?|The dark sky makes the house glow.|Nice.|I do not like it.|It says what works and how.
How high do galleries hang the middle of a picture?|About 150 cm|About 30 cm|By the ceiling|It is most people’s eye level.
What does a photo in grey show you?|If your lights and darks work|The price|The date|Colour can fool you.
What should an evaluation say?|What worked, what you would change, and why|It is good|The end|Use art words.
When is a picture finished?|When more would not make it better|When paint runs out|At 3 o’clock|Knowing when to stop is a skill.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].art.days=1;

COURSE[7].dt=[
/* ---- autumn term: safe workshop, wood, drawing ---- */
d('The workshop: stay safe','Apron on, stool in, one at a time.','goggles',`
is a safe thing to do in a workshop|tie back hair, walk, clamp the work, know where the red button is|It stops accidents.
is not safe in a workshop|wear a loose scarf, push a friend, leave a saw on the floor, use a machine alone|Somebody may be hurt.`,`
emergency stop = the red button that cuts the power
apron = keeps loose clothes out of the way
goggles = protect your eyes
risk assessment = what could go wrong and how to stop it
extraction = sucks up dust
clamp = holds work still
PPE = things you wear to stay safe`,`
How many people stand in the yellow box of a machine?|One|Two|As many as fit|No one can knock you.
Someone cuts a finger. What first?|Tell the teacher|Clean the saw|Take a photo|Then press on the cut with a clean pad.
What must be off before you change a blade?|The power|The lights|The radio|Pull the plug out too.
Why wear a mask to sand MDF?|The fine dust harms your lungs|It smells|It is loud|Use the extractor as well.
What does a round blue sign mean?|You must do this|Do not do this|Danger|Red ring means no, and yellow triangle means warning.`),
d('Tools and what they do','Right tool, right job.','hammer',`
is a tool for cutting|tenon saw, coping saw, junior hacksaw, tin snips|It has teeth or a blade.
is a tool for shaping or smoothing|a file, a plane, sandpaper, a rasp|It takes off a little.
is a tool for marking out|a try square, a marking gauge, a steel rule, a scriber|It shows where to cut.`,`
tenon saw = cuts straight lines in wood
coping saw = cuts curves in wood
junior hacksaw = cuts thin metal
try square = checks and marks a right angle
bench hook = holds wood while you saw
pilot hole = a small hole to guide a screw
G-clamp = squeezes parts together`,`
You want to cut a curve in plywood. What do you use?|A coping saw|A tenon saw|A chisel|Its thin blade can turn.
Which side of the line do you saw?|The waste side|The good side|Right on it|Then you can sand down to the line.
Which way do you sand wood?|Along the grain|Across the grain|In circles|Going across leaves scratches.
Which sandpaper is smoothest?|240 grit|60 grit|80 grit|The bigger the number, the finer it is.
Why drill a pilot hole?|To stop the wood splitting|To see through|To save screws|It also keeps the screw straight.`),
d('Woods','Hard, soft and made in a factory.','wood',`
is a hardwood|oak, beech, mahogany, balsa|It is from trees that lose their broad leaves, or from the tropics.
is a softwood|pine, cedar, spruce|It is from trees with cones.
is a manufactured board|MDF, plywood, chipboard|It is made from sheets, bits or dust.`,`
grain = the lines that show how the tree grew
knot = where a branch once was
plywood = thin sheets glued with crossed grain
MDF = wood dust pressed with glue
veneer = a very thin slice of nice wood
seasoning = drying wood so it does not twist
FSC = a sign that the wood is from cared-for forests`,`
Is balsa a hardwood or a softwood?|A hardwood, though it is soft|A softwood|Neither|The name is about the tree, not how hard it is.
Why is plywood so strong?|Each layer’s grain crosses the next|It is thick|It has nails|It does not split easily.
Which tree grows faster?|Pine|Oak|Mahogany|So softwood costs less.
Why seal the cut edge of MDF?|It soaks up paint|It is sharp|It is magnetic|It swells if it gets wet too.
Which wood is good for a chopping board?|Beech|Balsa|Chipboard|It is tough and does not taint food.`),
d('Joints in wood','Glue likes a big surface.','chair',`
is a wood joint|butt, lap, finger, dovetail, mortise and tenon|It holds two bits together.
holds wood without a joint|screws, nails, bolts|You can use both at once.`,`
butt joint = two ends just glued
lap joint = half of each piece is cut away
dovetail = fan-shaped fingers that lock
finger joint = square fingers that slot
mortise = a hole for a tenon
dowel = a round wooden pin
PVA = white glue for wood`,`
Which joint is weakest?|Butt|Dovetail|Finger|There is only a little surface to glue.
Which joint is in good old drawers?|Dovetail|Butt|Lap|You pull and pull, and it does not come apart.
How do you make a joint square?|Check it with a try square|Look at it|Shake it|Do it before the glue dries.
How long should you leave PVA in clamps?|About an hour or more|Ten seconds|A year|It gets to full strength in a day.
What do you do with glue that squeezes out?|Wipe it off with a damp cloth|Leave it|Lick it|Dry glue shows up when you stain the wood.`),
d('Drawing: isometric','All at 30 degrees.','triangular-ruler',`
is a kind of 3D drawing|isometric, one-point perspective, oblique|You see more than one side.
is a kind of flat drawing|front view, plan view, side view|You see one side only.`,`
isometric = 3D drawing with lines at 30°
plan = the view from above
elevation = the view from the front or side
orthographic = front, side and plan together
dimension line = shows a size
hidden line = dashes for an edge you cannot see
exploded view = parts pulled apart to show how they fit`,`
In isometric, which lines go straight up?|The uprights|All of them|None|The rest go at 30°.
What does a circle look like in isometric?|An ellipse|A circle|A square|It looks squashed.
In which unit are workshop drawings made?|Millimetres|Miles|Inches only|So 120 means 120 mm.
A drawing is 1:2. A line on it is 40 mm. How long is it for real?|80 mm|20 mm|40 mm|1:2 is half size, so double it.
What helps you draw isometric?|Dotty or grid paper|Lined paper|Black paper|Join the dots.`),
d('Design brief and specification','Know the problem before the answer.','clipboard',`
is a good specification point|must hold 6 pens, must be less than 15 cm tall, must cost under £3|You can check it.
is a weak specification point|must be nice, must be good, should look cool|You cannot measure it.`,`
design brief = a short note of the problem
specification = a list of what it must do
target user = the person it is for
client = the person who asks for it
ACCESS FM = helps you look at a product
ergonomics = making things fit people
anthropometrics = sizes of the human body`,`
What does the first C in ACCESS FM stand for?|Cost|Colour|Cut|Aesthetics, cost, customer, environment, size, safety, function, material.
What does aesthetics mean?|How it looks and feels|How much it is|How it works|Colour, shape, texture and style.
You design a door handle. What body size matters?|Hand width|Foot length|Height of the knee|That is anthropometrics.
When do you use the specification again?|When you test the product|Never|At lunch|Check each point one by one.
Which question is best for a user?|What annoys you about your pencil case?|Do you like my idea?|Is it good?|Ask about their life, not your idea.`),
d('Make a phone stand: plan','Card first, wood later.','mobile-phone',`
is a job for a card model|check the angle, check it does not tip, try the size|It is quick and cheap.
is a step in making it|mark out, cut, sand, join, finish|Do them in order.`,`
prototype = a first try you can test
template = a shape to draw round
cutting list = parts, sizes and materials
tolerance = how far off a size may be
stable = does not fall over
centre of gravity = the point where the weight balances
Gantt chart = shows jobs along a time line`,`
What makes the stand more stable?|A wide base|A tall thin shape|A lighter base|Keep the weight low.
A part must be 50 mm ± 1 mm. Which size is fine?|50.5 mm|52 mm|48 mm|From 49 to 51 is allowed.
Where does the charger lead go?|Leave a gap for it|Cut the lead|No need|Think how it will be used.
You have a board 600 mm long. How many 140 mm parts can you cut?|4|5|6|4 × 140 = 560, and 5 × 140 = 700 is too long.
Which angle is good for a screen?|About 70° from flat|Flat|Upside down|Test it sitting at your desk.`),
d('Make a phone stand: finish and test','Sand, sand, then sand again.','sparkles',`
is a finish for wood|wax, varnish, paint, oil, stain|It protects it or changes the look.
is a finish for metal|powder coat, galvanising, polishing|It stops rust or makes it shine.`,`
finish = a coat that protects and improves the look
varnish = a clear hard coat
stain = colour that soaks in and shows the grain
quality control = checks while you make
evaluate = test it against the specification
modify = change to make it better
primer = the first coat, so paint sticks`,`
What do you do between two coats of varnish?|Sand lightly|Nothing|Wash it|The next coat sticks better.
Which one is a real test?|Tap the screen ten times and see if it falls|Say it is good|Look at it|Test how it will be used.
It tips when you tap. What is a good change?|Make the base longer|Paint it|Make it taller|The weight then stays inside the base.
Who should test it?|Someone from your target user group|Only you|Nobody|Watch, and do not help.
Which finish is safe for a baby’s toy?|A non-toxic water-based one|Old lead paint|Any shiny one|Babies chew things!`),
d('Kitchen skills: knives and hygiene','Bridge and claw, clean and cool.','kitchen-knife',`
is a safe way with a knife|the claw grip, the bridge hold, carry it point down, wash it by itself|Your fingers stay safe.
helps to stop food poisoning|wash hands for 20 seconds, keep raw meat at the bottom of the fridge, cook chicken through|Germs cannot spread.`,`
claw grip = fingers curled in to slice
bridge hold = finger and thumb arch over the food
cross-contamination = germs move from one food to another
danger zone = 5 °C to 63 °C, where germs grow fast
use-by date = not safe to eat after this
best before = still safe later but less nice
allergen = a food that can make some people ill`,`
Which colour board is for raw meat?|Red|Green|White|Green is for salad and fruit.
What should a fridge be set to?|0 to 5 °C|10 to 15 °C|−18 °C|−18 °C is for the freezer.
What heat must food reach in the middle?|75 °C|37 °C|50 °C|Use a food probe.
Which one can you still eat a day late?|Biscuits past best before|Fish past use-by|Chicken past use-by|Best before is about quality.
How many allergens must be listed in the UK?|14|3|50|Nuts, milk, eggs, fish, wheat and more.`),
d('Food: the nutrients','What does each one do for you?','avocado',`
is rich in protein|eggs, lentils, chicken, tofu|It helps you grow and mend.
is rich in carbohydrate|pasta, rice, potatoes, bread|It gives you energy.
is rich in fat|butter, olive oil, nuts|It gives lots of energy and keeps you warm.`,`
macronutrient = needed in big amounts
micronutrient = needed in tiny amounts
protein = for growth and repair
fibre = keeps food moving through you
calcium = for bones and teeth
iron = helps blood carry oxygen
vitamin C = helps cuts heal and is in fruit`,`
Which vitamin does the Sun help your skin make?|D|C|B12|In UK winters many people take a tablet.
Lack of iron causes...|tiredness (anaemia)|strong bones|good sight|Red meat, beans and spinach have some.
How many portions of fruit and veg a day?|At least 5|1|2|All kinds count: fresh, tinned, frozen.
Which section of the Eatwell Guide is biggest, with starchy foods?|Fruit and vegetables|Sweets|Dairy|Each is over a third.
How much salt a day is the most for age 11 and up?|6 g|60 g|0.6 g|That is about one teaspoon.`),
d('Cook: a pasta sauce','Soften, simmer, taste, season.','spaghetti',`
is a way to cook with water or steam|boil, simmer, steam, poach|It uses no fat.
is a way to cook with dry heat or fat|roast, grill, fry, bake|It makes things brown.`,`
simmer = tiny bubbles just under boiling
sauté = fry gently in a little oil
reduce = boil off water to make it thicker
season = add salt, pepper or herbs
al dente = pasta that is still a bit firm
dice = cut into small cubes
garnish = something pretty on top`,`
Why salt the pasta water and not add oil?|Salt gives taste, and oil stops sauce sticking|Oil is illegal|To make it boil faster|Stir it instead of using oil.
What makes a tomato sauce less sharp?|Long cooking or a pinch of sugar|More lemon|Ice|Carrot helps too.
How do you add more vegetables?|Grate in carrot and courgette|Add sweets|Use less tomato|They melt into the sauce.
Dried pasta for 1 is 75 g. How much for 4?|300 g|79 g|150 g|75 × 4 = 300
How do you check if pasta is done?|Taste a piece|Throw it at a wall|Look at the pan|Let it cool first!`),
d('Bake: bread','Flour, water, yeast and time.','bread',`
is needed for bread|strong flour, yeast, warm water, salt|Four simple things.
is a stage of bread|knead, prove, knock back, shape, bake|Do not rush it.`,`
gluten = stretchy stuff that holds gas in
yeast = a tiny fungus that makes gas
knead = push and fold the dough
prove = leave it to rise
knock back = press out the big bubbles
crust = the outside of a loaf
fermentation = yeast turns sugar to gas and alcohol`,`
Which gas makes bread rise?|Carbon dioxide|Oxygen|Helium|Yeast makes it as it feeds.
Why use strong flour?|It has more protein, so more gluten|It lifts weights|It is cheaper|Cake flour has less.
Water at 80 °C is poured on yeast. What happens?|The yeast dies|It grows|It sings|Use hand-warm water, about 37 °C.
How do you know a loaf is done?|It sounds hollow when tapped underneath|It is black|It is cold|Then cool it on a rack.
Which flatbread has no yeast?|Chapati|Naan|Pizza base|It is just flour and water on a hot pan.`),
d('Food choices and the planet','Who grew it, and how far did it come?','red-apple',`
is a reason people choose food|faith, health, cost, animals, taste|There is more than one good reason.
helps the planet|eat in season, waste less, eat more plants, buy local when it is in season|Small steps add up.`,`
vegan = eats nothing from animals
halal = allowed in Islam
kosher = allowed in Jewish law
food miles = how far food has travelled
seasonal = ready to pick now
coeliac = made ill by gluten
Fairtrade = farmers get a fairer price`,`
When are UK strawberries in season?|Summer|Winter|All year|May to September or so.
Which has the biggest carbon footprint for each kilo?|Beef|Lentils|Carrots|Cows burp methane.
How much of the food UK homes buy is thrown away?|Millions of tonnes a year|None|A few kilos|Plan meals and use leftovers.
A guest is coeliac. What can you cook?|Rice and vegetable curry|Bread pudding|Pasta bake|Rice has no gluten.
Is local always greener?|No, heated greenhouses use lots of energy|Yes|Never|It depends on how it was grown.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: textiles, plastics, electronics ---- */
d('Fibres and fabrics','Woven, knitted or stuck.','thread',`
is a synthetic fibre|polyester, nylon, acrylic, elastane|It is made from oil.
is a natural fibre|cotton, wool, silk, linen|It is from a plant or animal.`,`
fibre = a thin hair of material
yarn = fibres twisted together
woven = threads go over and under
knitted = made of loops
felt = wool fibres matted together
warp = threads that go up and down
weft = threads that go across`,`
Which fabric stretches most?|Knitted|Woven|Felt|Loops can open.
Why is wool warm?|It traps air|It is thick paint|It is hot|Air is a good insulator.
Why mix cotton and polyester?|Comfy and quick to dry|To make it heavy|To make it green|Each fibre brings its best.
What is elastane good for?|Sports clothes|Curtains|Tents|A little gives lots of stretch.
What do washing machines let out from synthetics?|Microplastics|Gold|Air|A full, cool wash lets out less.`),
d('Sewing by hand and machine','Slow start, straight line.','sewing-needle',`
is a hand stitch|running, back, blanket, cross|You need only a needle and thread.
is part of a sewing machine|the presser foot, the bobbin, the foot pedal, the hand wheel|Learn each one before you start.`,`
seam = where two bits of cloth are joined
hem = a folded edge
seam allowance = the space between stitch and edge
bobbin = holds the bottom thread
tack = big quick stitches that come out later
right side = the side you want to see
pattern piece = a paper shape to cut round`,`
How wide is a normal seam allowance?|15 mm|1 mm|10 cm|It stops the seam pulling apart.
How do you put the cloth to sew a seam?|Right sides together|Wrong sides together|Side by side|Then turn it the right way out.
Which stitch stops an edge fraying?|Zigzag|Running|A knot|It wraps round the edge.
What must be down before you sew?|The presser foot|The lid|The light|It holds the cloth flat.
Which hand stitch is strongest?|Back stitch|Running stitch|Tacking|It has no gaps.`),
d('Make a cushion or tote bag','Measure twice, cut once.','handbag',`
is a way to decorate cloth|appliqué, fabric paint, buttons, tie-dye, embroidery|Do it before you sew the sides.
is a fastening|a zip, a button, Velcro, a popper|It opens and shuts.`,`
appliqué = shapes sewn on to cloth
tie-dye = tie it tight, then dye it
strap = the part you hold
lining = a second layer inside
mirror image = needed for iron-on designs
stencil = a cut shape to paint through
fray = when threads come loose at the edge`,`
A cushion is 40 cm square. How big is each piece with 15 mm all round?|43 cm|41.5 cm|40 cm|40 + 1.5 + 1.5 = 43
Where does a tote bag break first?|Where the strap joins|In the middle|At the label|Sew a square with a cross in it.
When do you add the decoration?|Before you join the sides|At the end|After you sell it|It is far easier on flat cloth.
Which fabric is best for a strong bag?|Canvas|Silk|Net|It is thick, tight-woven cotton.
How do you save cloth?|Fit pattern pieces close together|Cut from the middle|Buy more|Waste costs money.`),
d('Plastics','Some melt again. Some never do.','lotion-bottle',`
is a thermoplastic|acrylic, polypropylene, PET, polystyrene|Heat it and it goes soft again.
is a thermosetting plastic|epoxy resin, melamine|Heat will not soften it again.`,`
polymer = a long chain of joined units
acrylic = stiff, clear and comes in bright sheets
thermoplastic = can be melted and shaped again
thermoset = sets once and for all
line bender = heats a line so you can fold it
vacuum former = sucks hot plastic over a mould
injection moulding = pushes melted plastic into a mould`,`
Which one is used for drinks bottles?|PET|Melamine|Epoxy|Look for number 1 in the triangle.
How do you fold an acrylic sheet?|Heat it on a line bender|Hit it|Freeze it|Then hold it in a jig as it cools.
What are most plastics made from?|Crude oil|Sand|Wood|Some new ones come from corn.
Which one is made by vacuum forming?|An egg tray in a chocolate box|A bottle|A chair leg|It is thin, with one open side.
What is the trouble with plastic?|It lasts for hundreds of years|It is too soft|It rots fast|So use it again and again.`),
d('Metals','Shiny, strong, and some go rusty.','nut-and-bolt',`
has iron in it|steel, cast iron, stainless steel|It is called ferrous.
has no iron in it|copper, aluminium, tin, gold|It is non-ferrous and does not rust.
is an alloy|brass, bronze, steel, pewter|It is a mix with at least one metal.`,`
ferrous = contains iron
alloy = a mix of metals, or a metal and carbon
brass = copper and zinc
bronze = copper and tin
solder = melts to join wires or pipes
ore = rock with metal in it
corrosion = when metal is eaten away`,`
Why are cans and planes made of aluminium?|It is light and does not rust|It is heavy|It is rare|It is easy to recycle, too.
Why make alloys?|They can be harder or stronger|They are green|They float|Pure gold is too soft for most rings.
How much energy does recycled aluminium save?|About 95%|About 5%|None|So always recycle the can.
How can you tell if a can is steel?|A magnet sticks|It is cold|It is round|Magnets do not stick to aluminium.
What do you use to smooth a sawn metal edge?|A file|A rubber|A plane|Sharp bits of metal are called burrs.`),
d('CAD: draw it on screen','Undo is your best friend.','desktop-computer',`
is good about CAD|easy to change, exact sizes, can be sent anywhere, can be tested on screen|It saves time.
is a CAD tool|rotate, extrude, mirror, align|It changes a shape.`,`
CAD = computer-aided design
CAM = computer-aided manufacture
extrude = pull a flat shape into 3D
laser cutter = cuts and marks with light
render = a picture that looks real
layer = a level you can show or hide
vector = lines a cutter can follow`,`
Which one is CAM?|A laser cutter|A sketch|A spreadsheet|It makes the thing from your file.
What does extrude do to a circle?|Makes a cylinder|Makes a square|Rubs it out|You pull it up.
Why test a file in card first?|Card is cheap|It is a law|Card is strong|Check the size and fit.
Which colour line often means cut?|Red, if your school set it so|Any|White|Check the key for your machine.
What is a bad side of CAD?|It costs money and takes time to learn|It is messy|It is too exact|Hand sketches are still best for first ideas.`),
d('3D printing','Layer by layer by layer.','printer',`
is a good use for 3D printing|one spare part, a model of a jaw, a test shape|You need just one or a few.
is a bad use for 3D printing|a million forks, paper cups for a stadium|Moulds are far faster.`,`
filament = the plastic thread it melts
slicer = software that cuts a model into layers
infill = the pattern inside a print
support = holds up parts that hang
nozzle = where melted plastic comes out
bed = the plate it prints on
PLA = a plastic made from corn or sugar cane`,`
Why use 20% infill and not 100%?|Saves time and plastic, still strong|It looks better|It is heavier|Most of the strength is in the walls.
Which shape needs support?|A letter T|A pyramid|A cube|The arms have nothing under them.
A print has 0.2 mm layers and is 40 mm tall. How many layers?|200|8|80|40 ÷ 0.2 = 200
What must you not touch?|The hot nozzle|The screen|The spool|It is about 200 °C.
Who gains from 3D printing in medicine?|People who need a made-to-fit hand|Nobody|Only pets|It can cost far less than old ways.`),
d('Circuits: build a night light','A little light that knows when it is dark.','light-bulb',`
is an input part|a switch, an LDR, a push button|It tells the circuit something.
is an output part|an LED, a buzzer, a motor|It does something.`,`
LED = lights up when current goes the right way
resistor = limits the current
LDR = its resistance changes with light
transistor = a switch with no moving parts
PCB = a board with copper tracks
soldering iron = melts solder to join parts
polarity = which way round it goes`,`
Which leg of an LED is positive?|The long one|The short one|Both|If it is the wrong way round it will not light.
What does an LDR do in the dark?|Its resistance goes up|It glows|It gets hot|The circuit can sense that.
How do you make a good solder joint?|Heat both parts, then add solder|Drop solder on|Use glue|It should look like a tiny shiny volcano.
What is a dry joint?|One that does not make a good contact|One with no water|A strong one|It looks dull and lumpy.
Where does the iron go when you stop?|In its stand|On the desk|In your pocket|It is over 300 °C.`),
d('Structures: triangles win','Push, pull, bend, twist.','bridge-at-night',`
is a force on a structure|tension, compression, bending, torsion, shear|It must stand up to them all.
is made strong by triangles|a crane, a pylon, a bike frame, a roof truss|A triangle cannot be pushed out of shape.`,`
tension = being pulled
compression = being squashed
torsion = being twisted
shear = sliding in opposite ways
truss = a frame made of triangles
strut = a part being squashed
tie = a part being pulled`,`
A rope holds a swing. What force is in it?|Tension|Compression|Shear|Ropes can only pull.
A table leg. What force is in it?|Compression|Tension|Torsion|It is squashed by the load.
How do you make a square frame stiff?|Add a diagonal|Paint it|Make it bigger|Now it is two triangles.
Why is corrugated card strong?|The wavy layer makes lots of small arches|It is thick glue|It is brown|Roof sheets do the same.
Your bridge weighs 50 g and holds 5 kg. How many times its weight is that?|100|10|250|5,000 ÷ 50 = 100`),
d('Mechanisms: cams, cranks and links','Turn round into up and down.','gear',`
is a kind of motion|rotary, linear, reciprocating, oscillating|It says how something moves.
is a mechanism|a lever, a cam, a gear train, a pulley|It changes force or motion.`,`
rotary = round and round
linear = in one straight line
reciprocating = to and fro in a line
oscillating = swinging side to side
cam = a shape that turns and pushes a follower
crank = a handle that turns a shaft
bevel gears = turn the motion through 90°`,`
What kind of motion is a swing?|Oscillating|Rotary|Linear|So is a clock’s pendulum.
What kind of motion is a sewing machine needle?|Reciprocating|Rotary|Oscillating|Up and down in a line.
What does a cam and follower do?|Turns rotary into reciprocating|Stops motion|Makes light|You see it in moving toys.
A 40-tooth gear drives a 10-tooth gear. How fast does the small one go?|4 times as fast|4 times slower|The same|40 ÷ 10 = 4
Which class of lever is a seesaw?|First: the pivot is in the middle|Second|Third|Tweezers are third class.`),
d('Think like a designer: iterate','Your first idea is only the first.','repeat-button',`
helps you find new ideas|SCAMPER, a mood board, a walk, a chat with users|It feeds your mind.
blocks new ideas|sticking to idea one, fear of being wrong, copying a friend|Let go and try more.`,`
iterate = make, test, change, repeat
SCAMPER = seven ways to change an idea
design fixation = stuck on your first idea
user-centred = built round real people
James Dyson = made 5,127 prototypes of his cleaner
collaborate = work together
feedback = what others tell you`,`
What does the S in SCAMPER stand for?|Substitute|Stop|Sell|Swap one part for something else.
How many prototypes did Dyson make?|5,127|5|51|Nearly all of them failed, and each one taught something.
Which question opens up ideas?|How might we...?|Is it done?|Who cares?|It has no single answer.
You love idea 1. What do you do?|Draw five more anyway|Build it at once|Hide it|You may join the best bits.
Which comment helps most?|The lid is hard to open with wet hands|I love it|Yuck|It tells you what to fix.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term: products, planet, project ---- */
d('Take it apart','Every product is a set of choices.','toolbox',`
is a question about a product|who is it for, how was it made, can it be mended, what is it made of|It helps you think.
is a joint you can undo|screws, bolts, clips, Velcro|You can get inside to fix it.`,`
disassembly = taking a product apart
component = one part of a product
product analysis = looking hard at how it works
snap fit = plastic clips that click
standard part = made the same for all, like a screw
warranty = a promise to mend it for a time
life cycle = from raw material to waste`,`
A toy is glued shut. What is bad about that?|You cannot mend it or recycle it well|It is noisy|It is too light|Screws would be better.
Why use standard screws?|Easy to buy and replace|They are gold|They look odd|Special screws keep you out.
What must you never open?|Something still plugged in|A clock|A pen|Some parts hold a charge even when it is off.
Why has a kettle got a plastic handle?|Plastic does not carry heat well|It is cheap paint|It is magnetic|Metal would burn you.
What do you do as you take it apart?|Photograph and lay parts in order|Throw them in a box|Hurry|Then you can put it back.`),
d('The life cycle of a product','Cradle to grave, or cradle to cradle.','recycling-symbol',`
is one of the six Rs|reduce, reuse, repair, refuse, rethink, recycle|Use them in every design.
is a stage in a product’s life|getting materials, making, moving, using, throwing away|Each one uses energy.`,`
six Rs = ways to design with less harm
life cycle assessment = adds up all the harm a product does
circular economy = nothing becomes waste
biodegradable = rots away
finite = will run out one day
renewable = grows or comes back
cradle to cradle = made to become something new`,`
Which R comes before recycle?|Reuse|Rubbish|Rust|Recycling still uses energy.
Which material is renewable?|Bamboo|Oil|Copper|It can grow nearly a metre in a day.
A paper bag must be used how many times to beat a thin plastic one?|A few times|Never|A million|A cotton bag needs even more uses.
What is a refill shop for?|Less packaging|More bags|Faster food|Bring your own jar.
What does design for disassembly mean?|Easy to take apart and reuse|Falls apart by itself|Cannot be opened|Good for the circular economy.`),
d('Packaging: nets and nudges','Protect it, sell it, then disappear.','package',`
is a job of packaging|protect, inform, sell, keep fresh|It must do more than look good.
must be on food packaging|weight, ingredients, allergens, the date|It is the law.`,`
net = a flat shape that folds into a box
tab = the bit you glue
crease = score a line so it folds well
die cutter = stamps out a net
cardboard = strong paper board
Tetra Pak = a carton of paper, plastic and foil
bar code = lines a till can read`,`
How many faces does a box have?|6|4|8|Your net needs them all, and tabs.
A box is 10 by 5 by 2 cm. What is its volume?|100 cm³|17 cm³|50 cm³|10 × 5 × 2 = 100
Why score before you fold?|To get a sharp fold|To make it weak|To colour it|Use a blunt edge and a ruler.
How could you use less packaging?|Fit the box to the product|Add a tray and a bag|Use a bigger box|Air costs money to move.
Which one is hard to recycle?|A crisp packet|A glass jar|A steel can|It is layers of plastic and metal.`),
d('Electric transport project','Motor, gears, wheels, go!','automobile',`
makes a model car go further|wheels that turn freely, a light body, big thin wheels, straight axles|Less energy is wasted.
slows a model car down|wobbly wheels, rubbing axles, a heavy body, bent axles|Friction eats the energy.`,`
axle = the rod a wheel turns on
chassis = the frame of a car
bearing = lets an axle turn with less friction
gear ratio = how many turns in for one turn out
torque = turning force
aerodynamic = slips through air
motor = turns electricity into motion`,`
You want more pull up a hill. What gears do you use?|Small driving big|Big driving small|No gears|It is slower but stronger.
A 10-tooth gear drives a 50-tooth gear. What is the ratio?|5 to 1|1 to 5|60 to 1|50 ÷ 10: the motor turns 5 times.
The car veers left. What do you check?|The axles are parallel|The paint|The battery colour|A tiny angle makes a big curve.
How do you test it fairly?|Same ramp, same start, three runs|Different floors|One run|Then find the mean.
Which two things swap to go backwards?|The wires on the motor|The wheels|The seats|Current goes the other way.`),
d('Biomimicry: borrow from nature','Nature has had 3.8 billion years of tests.','lizard',`
was an idea from nature|Velcro from burrs, a fast train nose from a kingfisher, swim suits from shark skin|Look closely and learn.
is a clever trick in nature|a gecko’s sticky feet, a lotus leaf that stays clean, a strong spider thread|We try to copy it.`,`
biomimicry = copying ideas from nature
George de Mestral = invented Velcro after a dog walk
Shinkansen = the bullet train with the beak
lotus effect = water rolls off and takes the dirt
honeycomb = strong and light
termite mound = stays cool by moving air
streamlined = shaped to slip through air or water`,`
Which problem did the kingfisher beak solve?|A loud boom out of tunnels|Rust|Wet seats|It also saved about 15% of the power.
Why use a honeycomb inside a door?|Strong but uses little material|It is sweet|It is heavy|Planes use it as well.
Which building copies a termite mound?|The Eastgate Centre in Harare|Big Ben|The Eiffel Tower|It uses far less energy for cooling.
You want a gripper for eggs. Which animal helps?|An octopus|A crab|A shark|Its suckers are soft but strong.
What do you ask first?|Who in nature has solved this?|What colour is it?|How much?|Then study how it works.`),
d('Design for everyone','If it works at the edges, it works in the middle.','wheelchair-symbol',`
is an inclusive design|a lever door handle, a step-free bus, big soft grips, a talking clock|More people can use it.
leaves people out|a round door knob for sore hands, steps only, tiny print|It needs a rethink.`,`
inclusive design = works for as many people as it can
OXO Good Grips = tools first made for sore hands
empathy = feeling what others feel
dropped kerb = lets wheels get on the pavement
Braille = writing in raised dots
adaptable = can be changed to fit
prosthetic = a made body part`,`
Who else gains from a dropped kerb?|People with prams or cases|Nobody|Only cars|It is called the curb-cut effect.
How can you feel what sore hands are like?|Wear thick gloves and open a jar|Watch TV|Guess|It helps, but ask real users as well.
Which height range should a desk fit?|Small to tall, so make it adjust|Only the average|Only tall|Almost nobody is average in every way.
Who made the first OXO peeler idea?|A man whose wife had sore hands|A king|A robot|Everyone liked it better!
Which one is worst to say?|They can ask for help|How would you like it?|Can you reach?|Design so they need no help.`),
d('Sell it: brand and price','Cost is not price.','money-with-wings',`
is a cost of making a product|wood, wages, electricity, the van|You must earn it back.
is a way to tell people about it|a poster, a video, a stall, a review|It builds a name.`,`
profit = what is left after all the costs
break even = you earn just what you spent
fixed cost = the same however many you make
variable cost = goes up with each one you make
unique selling point = why pick yours
market research = finding out what people want
trademark = a protected name or logo`,`
Each keyring costs £1.20 and sells for £3. What is the profit on 10?|£18|£1.80|£30|£1.80 × 10 = £18
A stall costs £20 and you earn £2 on each badge. How many to break even?|10|20|40|20 ÷ 2 = 10
Which one is a fixed cost?|The rent of a stall|The glue in each toy|Each box|It is the same for 1 or 100.
What does a patent protect?|A new invention|A song|A colour|A trademark is for names, and copyright is for writing and art.
Which question is fair in market research?|How much would you pay for this?|You love this, right?|Isn’t mine best?|Do not push people to an answer.`),
d('Street food of the world','A plate, a place and a story.','falafel',`
is a street food|tacos, falafel, samosas, bao buns, jerk chicken|People eat it on the go.
is a spice|cumin, turmeric, cinnamon, paprika|It is dried and full of flavour.`,`
marinade = soak food in flavour before you cook
staple = the main cheap food of a place
umami = the deep savoury taste
fusion = mixing food from two cultures
falafel = fried balls of chickpeas
masala = a mix of spices
street vendor = sells food from a stall`,`
Where are tacos from?|Mexico|Italy|Thailand|The shell is made of maize.
Name the five tastes: sweet, sour, salty, bitter and...|umami|spicy|crunchy|Chilli heat is a pain signal, not a taste.
Which country gave us jerk chicken?|Jamaica|Japan|Poland|It has allspice and hot peppers.
Why toast whole spices?|To wake up the oils|To make them soft|To cool them|You will smell when they are ready.
How do you keep hot street food safe?|Keep it above 63 °C|Leave it out|Put it in the sun|Below that, germs grow.`),
d('Smart and modern materials','Stuff that reacts.','thermometer',`
is a smart material|a shape memory metal, colour change paint, glasses that go dark in sun|It reacts and then goes back.
is a modern material|Kevlar, carbon fibre, Gore-Tex, graphene|It was made to be special.`,`
smart material = reacts to heat, light or force
thermochromic = changes colour with heat
photochromic = changes colour with light
shape memory alloy = goes back to its first shape when warm
Kevlar = strong enough for safety vests
graphene = one layer of carbon atoms
composite = two materials working as one`,`
A mug shows a picture when hot. What is on it?|Thermochromic ink|Kevlar|Varnish|Baby spoons use it too.
Who invented Kevlar?|Stephanie Kwolek|James Dyson|Isaac Newton|It was in 1965.
Which one is a composite?|Fibreglass|Copper|Oak board from one plank|It is glass fibres in resin.
Where is shape memory wire used?|In dental braces|In bread|In windows|Body heat makes it pull.
What does Gore-Tex do?|Keeps rain out and lets sweat out|Glows|Melts|Its holes are too small for drops.`),
d('Big project: plan','A gift for someone you know.','wrapped-gift',`
belongs in a plan|materials, tools, time, safety, checks|Someone else could follow it.
is a sign of a good project|it solves a real need, it fits your skills, you have the materials|Say no to magic ideas.`,`
context = the world your problem lives in
research = find out before you draw
annotate = write notes on a sketch
criteria = what you judge it by
flow chart = steps and checks in order
constraint = something that limits you
milestone = a point you must reach by a date`,`
What do you find out first?|What the person needs|What you like|What is left in the box|It is for them, not you.
You have 6 lessons. How many for making?|About 3, with time to test|All 6|None|Plan, make, test, fix.
Why add notes to sketches?|To explain sizes, materials and why|To fill the page|To hide mistakes|Say how it meets the specification.
Which constraint is hardest to change?|The date|The colour|The name|Work back from it.
What if your part is not here yet?|Have a plan B|Stop work|Cry|Good plans bend.`),
d('Big project: make and judge','Did it do the job?','trophy',`
is honest evaluation|the lid is 2 mm too tight, my user could not reach the switch, next time I would use beech|It has facts.
is empty evaluation|it went well, it is good, I had fun|It tells us nothing.`,`
evaluation = judging it with facts
third-party test = someone else tries it
success = meets the specification
improvement = what you would do next
finish quality = how neat the outside is
batch production = making a set at once
mass production = making huge numbers non-stop`,`
What do you check it against?|The specification|A friend’s work|A film|Go down the list and give proof.
How could it be made for 1,000 people?|Moulds, jigs and machines|By hand each time|You cannot|Costs per item fall.
A jig is for what?|Making each part the same|Dancing|Painting|Drill each hole in the same place.
What is the best proof that it works?|A photo or video of your user with it|Your word|The price|Write down what they said, too.
What do you do with leftover material?|Sort it to use again|Bin it|Burn it|Offcuts are next year’s models.`),
d('Year 7 workshop quiz','Can you run the workshop now?','toolbox',`
is a material|pine, acrylic, copper, cotton|You make things from it.
is a process|sawing, soldering, sewing, casting|It is something you do.`,`
function = what a product must do
aesthetics = how it looks and feels
CNC = a machine led by computer numbers
offcut = a spare bit left over
jig = holds parts in the right place
mould = a hollow shape to fill
kerf = the width of a saw cut`,`
Which one bends wood round a curve?|Laminating thin layers with glue|Hitting it|Freezing it|Skateboards are made this way.
What does DT join together?|Design, making and science|Dance and theatre|Dates and times|You use maths and art in it too.
Which order is right?|Research, design, make, test|Make, test, research, design|Test, make, design, research|Then go round again.
Which stage saves the most waste?|Design|Bin day|Selling|Most harm is fixed when you draw it.
What is the best tool in the workshop?|A thinking brain|The biggest saw|The laser|Plan first and stay safe.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].dt.days=1;
}
