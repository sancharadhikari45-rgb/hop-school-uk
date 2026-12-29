/* YEAR 8 COMPUTING, ART AND DESIGN & TECHNOLOGY (ages 12 to 13). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',8), {wk:a,back:ab}=KIT.weeks('art',8), {wk:d,back:db}=KIT.weeks('dt',8);
COURSE[8].computing=[
/* ---- autumn term: inside the machine, better Python ---- */
c('You and your screen','Who is in charge, you or the app?','mobile-phone',`
is a trick to keep you scrolling|endless feeds, streaks, red dots, autoplay|Apps earn money from your time.
is a way to take back control|turning off alerts, a bedtime for your phone, screen-free meals|Small rules work best.`,`
persuasive design = made to keep you hooked
notification = a message that pops up
algorithm feed = posts picked for you by a program
echo chamber = you only see views like your own
blue light = light that can keep you awake
wellbeing = feeling well in body and mind
screen time = how long you look at a screen`,`
If an app is free, how does it make money?|It sells adverts and data|It does not|It prints it|You pay with your attention.
Why do apps have streaks?|You do not want to lose them|To help you sleep|By law|Fear of loss brings you back.
When should you stop before bed?|About an hour before|One second before|Never|It helps your brain slow down.
Why do you see only posts you agree with?|The program shows what you click|Everyone agrees|It is random|Look for other views, too.
A post makes you feel bad. What is wise?|Unfollow it and talk to someone|Look at it more|Copy it|You choose your feed.`),
c('Fetch, decode, execute','Billions of times each second.','desktop-computer',`
is a part of the CPU|the control unit, the ALU, registers, cache|They sit on one tiny chip.
is outside the CPU|the hard drive, RAM, the monitor|They are linked to it by wires.`,`
CPU = the part that carries out instructions
fetch = get the next instruction from memory
decode = work out what it means
execute = do it
ALU = does sums and logic
clock speed = how many cycles each second
core = one processor; many CPUs have several`,`
What does 3 GHz mean?|3 billion cycles a second|3 a second|3 thousand a day|Giga means a billion.
What is cache?|A tiny, very fast memory by the CPU|Money|A big slow disk|It holds what is needed again soon.
Does a quad-core always run four times as fast?|No, some jobs cannot be split|Yes|It is slower|One cook cannot stir while the pot is empty.
Which comes first?|Fetch|Execute|Decode|Then decode, then execute.
What cools the CPU?|A heat sink and a fan|Ice|A tap|It can get hot enough to stop.`),
c('Memory: RAM, ROM and storage','What stays when the power goes?','floppy-disk',`
keeps its data with no power|ROM, an SSD, a USB stick, a DVD|It is non-volatile.
loses its data with no power|RAM, cache, registers|It is volatile.`,`
RAM = holds the programs you are using now
ROM = holds the instructions to start up
SSD = fast storage with no moving parts
hard disk = stores data on spinning magnetic plates
optical disc = read by a laser
virtual memory = using the disk when RAM is full
capacity = how much it can hold`,`
Why save your work?|RAM is wiped when the power goes|To use paper|To slow it|Saving puts it in storage.
Why is an SSD tougher than a hard disk?|It has no moving parts|It is metal|It is bigger|You can drop it and it may live.
Your PC is slow with many tabs open. What helps?|More RAM|A new mouse|A bigger screen|Each tab takes memory.
Which is best to post 5 films to a friend?|A USB stick|A floppy disk|RAM|A floppy holds just 1.44 MB.
What is the cloud, really?|Someone else’s computers|The sky|A gas|It still needs power and cables.`),
c('Bits, bytes and big files','Kilo, mega, giga, tera.','computer-disk',`
is bigger than a megabyte|a gigabyte, a terabyte, a petabyte|Each is a thousand times the one before.
is smaller than a megabyte|a bit, a byte, a kilobyte|A megabyte is a million bytes.`,`
bit = one 0 or 1
nibble = 4 bits
byte = 8 bits
kilobyte = 1,000 bytes
megabyte = 1,000 kilobytes
gigabyte = 1,000 megabytes
terabyte = 1,000 gigabytes`,`
How many bits are in 5 bytes?|40|13|50|5 × 8.
A song is 4 MB. How many fit in 2 GB?|500|8|50|2,000 ÷ 4.
How many values can 4 bits show?|16|8|4|From 0 to 15.
Your internet is 80 megabits a second. How many megabytes is that?|10|640|80|80 ÷ 8.
Which is the biggest file?|An hour of HD film|A page of text|One photo|It is thousands of pictures and sound.`),
c('Hexadecimal','Count to F.','input-numbers',`
is a hex number less than 16|A, 9, F, 7|One hex digit goes from 0 up to F.
is a hex number of 16 or more|10, 1A, FF, 20|It has a digit in the sixteens.`,`
hexadecimal = numbers in base 16
denary = numbers in base 10
binary = numbers in base 2
base = how many digits a number system has
colour code = six hex digits, such as FF0000
MAC address = the hex number of a network card
place value = what a digit is worth in its spot`,`
What is A in denary?|10|1|16|Then B is 11, and so on to F.
What is F in binary?|1111|1000|1010|F is 15.
What is hex 1A in denary?|26|11|20|16 + 10.
What is hex FF in denary?|255|256|100|15 × 16 + 15.
What colour is #00FF00?|Green|Red|Blue|The pairs are red, green, blue.
Why use hex?|It is shorter than binary and easy to read|It is secret|Computers think in it|One hex digit stands for 4 bits.`),
c('Making files smaller','Squash it, but what do you lose?','clamp',`
is lossy compression|a JPEG photo, an MP3 song, a streamed film|Some detail is thrown away for good.
is lossless compression|a ZIP file, a PNG picture, run-length coding|You get every bit back.`,`
compression = making a file smaller
lossy = some data is lost for ever
lossless = nothing is lost
run-length encoding = AAAAB becomes 4A1B
sample rate = how many times a second sound is measured
resolution = how many pixels
artefact = a blocky mark from too much squashing`,`
Squash WWWWWBB with run-length encoding.|5W2B|WB|7WB|Five W, then two B.
What does 3A2C1D stand for?|AAACCD|ACD|AACCCD|Three A, two C, one D.
Why must a computer program not be lossy?|One lost bit can break it|It is too small|It is a photo|Use a ZIP for it.
Why compress a film?|So it streams with no waiting|To add colour|To make it longer|It takes less data, too.
When does run-length coding work badly?|When few things repeat|When it is all white|When it is long|ABCD becomes 1A1B1C1D, which is longer!`),
c('Operating systems','The boss behind the screen.','laptop',`
is an operating system|Windows, Linux, Android, macOS|It runs the machine.
is an application|a web browser, a photo editor, a game|It does a job for the user.`,`
operating system = runs the hardware and the apps
multitasking = seeming to run many programs at once
driver = lets the system talk to a device
user interface = how you and the machine talk
GUI = pictures, windows and a pointer
command line = you type every order
utility = a small tool that looks after the machine`,`
Which one runs most phones in the world?|Android|Windows|Linux Mint|iOS runs on iPhones.
How does one core run ten programs?|It swaps between them very fast|It cannot|It grows|Each gets a tiny slice of time.
What does open source mean?|Anyone can read and change the code|It has no lid|It costs most|Linux is an example.
Your new printer does nothing. What may be missing?|The driver|The clock|The mouse|The system needs to know how to speak to it.
Why keep updates on?|They mend security holes|They add dust|They slow it|Old systems are easy to break into.`),
c('Logic gates','AND, OR, NOT: the whole computer is made of these.','light-bulb',`
gives 1 from an AND gate|1 and 1|Both must be 1.
gives 0 from an AND gate|0 and 0, 0 and 1, 1 and 0|One 0 is enough to stop it.
gives 1 from an OR gate|1 or 1, 0 or 1, 1 or 0|Any 1 will do.`,`
logic gate = a tiny switch that makes a decision
AND gate = 1 only if both are 1
OR gate = 1 if any is 1
NOT gate = turns 1 to 0 and 0 to 1
XOR gate = 1 if the two are different
truth table = a list of every input and its output
transistor = the tiny switch that gates are made from`,`
What is NOT 0?|1|0|2|NOT flips it.
What is 1 AND (NOT 1)?|0|1|10|NOT 1 is 0, and 1 AND 0 is 0.
What is (0 OR 1) AND 1?|1|0|11|The bracket is 1.
How many rows has a truth table with 3 inputs?|8|6|3|2 × 2 × 2.
An alarm rings if it is on and a door or a window opens. Which is right?|on AND (door OR window)|on OR door OR window|on AND door AND window|It must be on, and one way in must open.`),
c('Python: your own functions','Write it once, use it often.','snake',`
is a good reason for functions|less copying, easier to test, easier to read|You can fix a fault in one place.
is a function that Python already has|print(), len(), input(), round()|You can add your own to these.`,`
function = a named block of code
def = the word that starts a function
parameter = the name of the value a function takes
argument = the real value you send in
return = send an answer back
local variable = lives only inside a function
call = make a function run`,`
def double(n): return n * 2. What does double(7) give?|14|7|72|7 × 2.
What does len("tiger") give?|5|4|tiger|It counts the letters.
You write a function but nothing happens. Why?|You did not call it|It is too long|Python is shut|Put its name and brackets.
def area(w, h): return w * h. What is area(3, 4)?|12|7|34|w is 3 and h is 4.
What is the difference between print and return?|return hands the value back to use again|None|print is faster|print only shows it on the screen.`),
c('Python: while loops','Go on until...','clockwise-vertical-arrows',`
needs a while loop|asking until the password is right, playing until you have no lives, rolling until you get a 6|You do not know how many times.
needs a for loop|printing the 7 times table, drawing 4 sides, greeting 30 pupils|You know how many times.`,`
while loop = repeats as long as something is true
infinite loop = never stops
condition = something that is True or False
counter = a variable that goes up by one
iteration = one go round a loop
import random = lets you use random numbers
break = jump out of a loop`,`
n starts at 1. While n < 20, n doubles. What is n at the end?|32|16|20|1, 2, 4, 8, 16, 32. It stops when n is not under 20.
What does while True do with no break?|Runs for ever|Runs once|Nothing|You have to stop it yourself.
random.randint(1, 6) gives what?|A whole number from 1 to 6|A number from 1 to 5|1.6|Both ends are included.
x is 10. While x > 0, x drops by 3. How many loops?|4|3|10|10, 7, 4, 1, then −2.
What makes this loop never end: x is 5, while x > 0, print x?|x never changes|x is too big|print is wrong|Take 1 from x inside the loop.`),
c('Python: if, elif, else','Which way will it go?','right-arrow-curving-down',`
is true when age is 13|age >= 13, age < 18, age != 12|Put 13 in and check it.
is false when age is 13|age > 13, age < 13, age != 13|Put 13 in and check it.`,`
selection = choosing which code to run
elif = checks something else if the first was false
else = runs if nothing was true
nested = one thing inside another
Boolean = True or False
indent = the space at the start of a line
comparison = checks two values against each other`,`
if score > 80: A, elif score > 60: B, else: C. What does 70 get?|B|A|C|It is not over 80 but it is over 60.
With those same rules, what does 80 get?|B|A|C|80 is not over 80.
How many branches of an if, elif, else will run?|Just one|All|None|It takes the first that is true.
What does and need?|Both to be true|One to be true|Neither|or needs only one.
Why order your checks from high to low?|So a big score is caught first|It looks good|Python needs it|If you test over 60 first, 95 gets a B!`),
c('Python: strings','Slice them, join them, shout them.','input-latin-letters',`
is a string|"42", "hello", "x"|It has quote marks.
is not a string|42, 3.5, True|No quote marks round it.`,`
string = text in quote marks
index = the place of a letter, from 0
slice = a part of a string
concatenate = join strings together
upper() = turns text into capitals
len() = counts how many
cast = change from one type to another`,`
word is "Python". What is word[0]?|P|y|n|Counting starts at 0.
word is "Python". What is word[-1]?|n|P|o|−1 is the last one.
word is "Python". What is word[0:3]?|Pyt|Pyth|yth|It stops before 3.
What does "3" + "4" give?|34, as text|7|An error|It joins them.
What does int("3") + 4 give?|7|34|"7"|int turns the text into a number.
What does "ha" * 3 give?|hahaha|ha3|An error|It repeats it.`),
c('Python: find the bug','Every programmer makes them.','bug',`
is a syntax error|a missing colon, a missing bracket, a word spelt wrong such as pritn(|Python cannot read it. Some are found only when they run.
is a logic error|adding when you should take away, looping once too often, using > for <|It runs but the answer is wrong.`,`
bug = a mistake in a program
syntax error = breaks the rules of the language
logic error = it runs but does the wrong thing
runtime error = it crashes while it runs
trace table = shows how variables change line by line
test data = values used to check a program
boundary test = tries the values at the very edge`,`
A program takes ages 11 to 16. Which are boundary tests?|11 and 16|13 and 14|100|Try 10 and 17 as well.
What is invalid test data for an age?|banana|12|15|It should be turned away politely.
What does ZeroDivisionError mean?|You divided by 0|You got 0|The end|Check for 0 before you divide.
What helps you to find a logic error?|A trace table|A new screen|More colours|Print the variables as you go.
Where did the word bug get famous?|A moth was found in a computer in 1947|A spider wrote code|A beetle car|Grace Hopper’s team taped it in the log book.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: data, algorithms, networks, safety ---- */
c('Python: looping through lists','One by one.','clipboard',`
changes a list|append, remove, sort, pop|The list is not the same after it.
only looks at a list|len, max, sum, printing it|The list stays the same.`,`
list = many values under one name
element = one thing in a list
append = add to the end
traverse = visit every item
running total = adds up as you go
max() = finds the biggest
empty list = [] with nothing in it`,`
nums is [4, 9, 2]. What is nums[1]?|9|4|2|Places start at 0.
nums is [4, 9, 2]. What is len(nums)?|3|2|15|There are three things in it.
nums is [4, 9, 2]. What is sum(nums)?|15|3|9|4 + 9 + 2.
You append 5 to [1, 2]. What do you get?|[1, 2, 5]|[5, 1, 2]|[6, 7]|It goes on the end.
How do you find the biggest yourself?|Keep the best so far and check each one|Guess|Take the last|Start with the first item.`),
c('Python: dictionaries','Look it up by name.','closed-book',`
is a good job for a dictionary|a phone book, prices in a shop, scores for each player|You look up one thing to get another.
is a good job for a list|a queue at a till, songs in order, daily temperatures|The order is what matters.`,`
dictionary = pairs of keys and values
key = what you look up
value = what you find there
pair = one key with its value
KeyError = the key is not there
unique = there is only one
data structure = a way to store data`,`
ages is {"Ali": 13, "Bea": 12}. What is ages["Bea"]?|12|13|Bea|Look up the key.
Can two items have the same key?|No|Yes|Only numbers|The new one takes its place.
Which brackets make a dictionary?|{ }|[ ]|( )|Lists use square ones.
How do you add Cal, who is 14?|ages["Cal"] = 14|ages + 14|Cal(14)|A new key makes a new pair.
How do you check first if a key is there?|if "Cal" in ages|if ages > Cal|if Cal|Then there is no KeyError.`),
c('Sorting: bubble and merge','Who gets there first?','up-down-arrow',`
is true of bubble sort|it compares neighbours, it is easy to write, it is slow for long lists|Big values bubble to the end.
is true of merge sort|it splits the list in halves, it joins sorted parts, it is fast for long lists|Divide and conquer.`,`
bubble sort = swaps neighbours that are in the wrong order
merge sort = splits, then joins in order
insertion sort = puts each item in its place, like cards
pass = one trip through the list
swap = change places
efficient = does the job in few steps
divide and conquer = break a problem into halves`,`
One pass of bubble sort on 5, 2, 8, 1. What do you get?|2, 5, 1, 8|1, 2, 5, 8|5, 2, 1, 8|Swap 5 and 2, keep 5 and 8, swap 8 and 1.
When does bubble sort stop?|After a pass with no swaps|After one pass|Never|Then it must be in order.
Merge 2, 7 with 3, 5.|2, 3, 5, 7|2, 7, 3, 5|7, 5, 3, 2|Take the smaller front one each time.
How do most people sort a hand of cards?|Insertion sort|Merge sort|Bubble sort|Slide each new one into place.
Which is best for a million names?|Merge sort|Bubble sort|By hand|Bubble sort could take a million million steps.`),
c('Searching: how fast?','Halve it, halve it, halve it.','magnifying-glass-tilted-left',`
is true of linear search|it checks every item in turn, it works on any list|It can be slow.
is true of binary search|it checks the middle, it needs a sorted list, it throws away half each time|It is very fast.`,`
linear search = check one by one from the start
binary search = check the middle and throw away half
sorted = in order
midpoint = the middle place
worst case = the longest it could take
comparison count = how many checks you made
target = what you are looking for`,`
How many checks at most to find one name in 1,000 by binary search?|10|500|1,000|Halve 1,000 ten times and you are at 1.
And by linear search?|1,000|10|100|It may be the very last one.
When can you not use binary search?|When the list is not sorted|When it is long|When it has names|Sort it first.
Guess a number from 1 to 100. What is the best first guess?|50|1|99|You throw away half.
List: 3, 8, 12, 20, 31. Find 20. What do you check first?|12|3|31|It is the middle. 20 is bigger, so look right.`),
c('Plan it: break it down','Think first, type later.','right-arrow-curving-left',`
is decomposition|splitting a game into menu, player and score; splitting a party into food, music and guests|One big job becomes small ones.
is abstraction|a tube map with no streets, a stick figure for a person|You leave out what does not matter.`,`
decomposition = breaking a problem into parts
abstraction = leaving out what does not matter
pattern recognition = seeing what is the same
flowchart = a plan with boxes and arrows
pseudocode = a plan in words that look like code
diamond box = a question in a flowchart
success criteria = how you will know that it works`,`
Which shape is a decision in a flowchart?|A diamond|A rectangle|A circle|It has a yes way and a no way.
Which shape is start or stop?|A rounded box|A diamond|A star|It is called a terminator.
Why does the Tube map not show true distance?|You only need the order and the links|They forgot|It is old|That is abstraction.
What do you do first with a big problem?|Break it into parts|Type|Give up|Then solve them one by one.
Must pseudocode follow Python’s rules?|No, it is for people|Yes|Only on Mondays|It just needs to be clear.`),
c('Tricked by people','The weakest part is not the machine.','shield',`
is social engineering|phishing, shoulder surfing, a fake call from your bank|It fools people and not computers.
is a way to stay safe|check the sender, hang up and call back, ask an adult|Slow down. Thieves want you to rush.`,`
social engineering = tricking people to get in
phishing = fake messages that steal your details
shouldering = watching you type a PIN
blagging = making up a story to get information
pharming = sends you to a fake website
penetration test = being paid to try to break in
white hat = a hacker who helps`,`
“Your account will close in 1 hour!” What is this trick?|Making you panic|Being kind|A joke|Real banks do not rush you.
Which link is fake?|www.bbc-prizes.win/login|www.bbc.co.uk|www.nhs.uk|Look at the name just before the first slash.
Your friend asks for money by text. What do you do?|Ring them|Send it|Send half|Their account may be stolen.
What is a white hat allowed to do?|Test a system with permission|Anything|Steal a bit|No permission means it is a crime.
What does a firewall do?|Checks what comes in and out|Puts out fires|Warms the PC|It blocks what looks wrong.`),
c('Secret codes','Shift every letter by three.','locked-with-key',`
is a kind of code or cipher|Caesar, Morse, Pigpen, Enigma|People have hidden messages for thousands of years.
is a way to break a code|counting letters, trying every key, guessing a word|E is the most common letter in English.`,`
encryption = scrambling data so others cannot read it
decryption = turning it back
cipher = a way of scrambling letters
key = what you need to lock or unlock it
plaintext = the message before it is scrambled
ciphertext = the scrambled message
brute force = trying every key`,`
Shift CAT on by 1. What do you get?|DBU|BZS|DAT|C to D, A to B, T to U.
Caesar shift of 3: what is KHOOR?|HELLO|WORLD|CAESAR|Go back three from each letter.
How many keys does a Caesar cipher have?|25|3|1,000|So it is easy to try them all.
Who led the team that beat Enigma?|Alan Turing|Bill Gates|Isaac Newton|It was at Bletchley Park.
What does end-to-end encryption mean?|Only you and your friend can read it|Everyone can|The app can|Even the company cannot.`),
c('How networks are built','Stars, meshes and Wi-Fi.','wireless',`
is good about Wi-Fi|no cables, easy to join, you can move about|You trade some speed for freedom.
is good about cables|faster, more secure, steady|You have to stay by the socket.`,`
topology = the shape of a network
star network = every device joins one switch
mesh network = devices link to many others
switch = sends data to the right device
router = joins one network to another
bandwidth = how much data can go each second
latency = the delay before data gets there`,`
In a star network one cable breaks. What happens?|Only that computer is cut off|All stop|Nothing works again|If the switch breaks, they all stop.
What do gamers hate most?|High latency|High bandwidth|Bright screens|It is also called lag.
Why is a mesh so strong?|There are many ways round|It is metal|It has one path|If one link breaks, take another.
Four people stream at once and it is slow. Why?|They share the bandwidth|They are too loud|It is raining|It is like one pipe with four taps.
What carries most internet data between continents?|Cables under the sea|Satellites|Ships|There are more than a million kilometres of them.`),
c('What happens when you click?','A name, a number, a page.','globe-with-meridians',`
is an internet protocol|HTTP, HTTPS, SMTP, FTP|It is a set of rules for talking.
is a web browser|Chrome, Firefox, Safari|It shows you the pages.`,`
protocol = rules for how computers talk
DNS = turns a web name into a number
IP address = the number of a device on the internet
HTTPS = a secure way to send web pages
URL = the address of a page
SMTP = the rules for sending email
World Wide Web = pages linked together on the internet`,`
Is the web the same as the internet?|No, the web runs on the internet|Yes|The web is older|Email and games use the internet, too.
Who invented the World Wide Web in 1989?|Tim Berners-Lee|Bill Gates|Steve Jobs|He gave it away for free.
What does the padlock tell you?|The link is encrypted|The site is honest|It is shut|Thieves can have a padlock, too!
What is DNS like?|A phone book|A lock|A lorry|It finds the number for a name.
What does the S in HTTPS mean?|Secure|Super|Site|It is scrambled on its way.`),
c('Websites that fit any screen','Thumb, tablet, TV.','mobile-phone',`
is good for all users|big buttons, clear contrast, text for each picture|It helps everyone.
is bad for users|tiny grey text, sound that starts by itself, six pop-ups|People leave in seconds.`,`
responsive design = changes to fit the screen
wireframe = a plain sketch of a page
navigation = how you move round a site
CSS = sets the colours and the layout
JavaScript = makes a page do things
alt text = words that describe a picture
usability = how easy it is to use`,`
Which language gives a page its bones?|HTML|CSS|JavaScript|CSS is its clothes and JavaScript is its muscles.
Which CSS makes text blue?|color: blue;|text: blue|font blue|Note the American spelling.
What does JavaScript do here: a button that shows a menu?|Runs when you click|Sets the font|Holds the photo|It makes the page act.
Why draw a wireframe first?|It is quick to change|It is pretty|It is the law|Plan before you build.
Who uses alt text?|People with screen readers|Nobody|Only cats|It also shows if a picture will not load.`),
c('Machines that learn','Show it ten thousand cats.','robot',`
is a use of machine learning|spotting spam, face unlock, film tips, reading handwriting|It learned from examples.
is a plain program with fixed rules|a calculator, an alarm clock, a kitchen timer|Someone wrote every step.`,`
machine learning = finding patterns in examples
training data = the examples it learns from
label = says what an example is
model = what you have after training
neural network = a model shaped a little like a brain
prediction = its best guess
accuracy = how often it is right`,`
You train it on only white cats. Then it sees a black one. What may happen?|It gets it wrong|It learns at once|It laughs|Use lots of different examples.
Why keep some data back?|To test it fairly|To save space|To hide it|Test it on what it has not seen.
Does it understand a cat?|No, it finds patterns in numbers|Yes|Only small ones|It has never stroked one.
What is a chatbot doing?|Predicting likely words|Thinking of you|Looking in a book|So it can be sure and wrong at once.
It is right 90 times out of 100. What is its accuracy?|90%|10%|100%|10 people may still get a wrong answer.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term: data, law, making and the future ---- */
c('Fakes and fairness','Seeing is not believing.','performing-arts',`
is a sign that a picture may be fake|odd hands, text that makes no sense, shadows that go two ways|The best fakes have none, so check the source.
is a way to make AI fairer|mixed training data, testing on all groups, a person who checks|Someone has to take care of it.`,`
deepfake = a fake video or voice made by AI
AI bias = when a system is unfair to some people
hallucination = when AI makes something up
watermark = a hidden mark that shows who made it
consent = saying yes first
transparent = open about how it works
fact-check = make sure that it is true`,`
A face system fails more on dark skin. Why?|It was trained mostly on light faces|It is dark|The camera is off|Bias in, bias out.
Is it fine to make a fake of a classmate?|No, it hurts, and it can be a crime|Yes, for fun|Only once|Ask how you would feel.
An AI gives you a quote for homework. What do you do?|Check that it is real|Trust it|Change the name|It can make up books that do not exist.
Who is to blame when AI does harm?|People: makers and users|The robot|No one|A tool cannot take the blame.
What may you not put into a chatbot?|Private facts about you or others|A question|A poem|You do not know where it will go.`),
c('Data science','Ask, collect, clean, chart, tell.','bar-chart',`
is qualitative data|a colour, an opinion, a name|It is in words.
is quantitative data|a height, a price, a score|It is in numbers.`,`
data science = finding answers in data
big data = too much for a normal spreadsheet
clean data = fix gaps and mistakes
outlier = a value far from the rest
correlation = two things that change together
infographic = facts shown in a picture
open data = free for anyone to use`,`
Your ages are 12, 13, 12, 130. What is 130?|Probably a typing mistake|The best|Normal|Clean it before you find the mean.
What comes first?|A good question|A chart|A colour|PPDAC: problem, plan, data, analysis, conclusion.
Which chart shows change over a year?|A line graph|A pie chart|A tally|Time goes along the bottom.
Why did John Snow’s map help?|It showed deaths near one pump|It was pretty|It was big|He used data to beat cholera.
A chart starts at 95 and not at 0. What does it do?|Makes a small change look huge|Nothing|Makes it fair|Always look at the scale.`),
c('Databases and SQL','SELECT what FROM where?','file-cabinet',`
is a word in SQL|SELECT, FROM, WHERE, ORDER BY|It asks a database for data.
is a type of data|integer, text, date, Boolean|Each field has one type.`,`
database = organised data that you can search
table = rows and columns of data
record = one row, all about one thing
field = one column, one kind of fact
primary key = is different for every record
query = a question for a database
relational database = has tables that link together`,`
What does SELECT name FROM pupils do?|Shows all the names|Deletes names|Adds a pupil|You pick the field, then the table.
How do you get only Year 8?|WHERE year is 8|ORDER BY 8|SELECT 8|WHERE is a filter.
Which is the best primary key?|A pupil number|A first name|A birthday|Two people can share a name.
What does ORDER BY age do?|Sorts by age|Counts ages|Hides ages|Add DESC for oldest first.
Why have two linked tables?|You do not store the same thing twice|It looks big|To be slow|Then a change is made once.`),
c('Computers and the law','Can you copy that?','balance-scale',`
is against the law|guessing a teacher’s password to get in, spreading a virus, selling copied films|Even “just looking” can be a crime.
is allowed|using a picture you took, open source code with its licence, reading a public website|Say where it came from.`,`
Computer Misuse Act = makes hacking a crime
Data Protection Act = keeps your details safe
copyright = the maker owns the work
licence = says what you may do with it
Creative Commons = lets you share if you follow some rules
plagiarism = saying that someone’s work is yours
patent = protects an invention`,`
You log in as a friend with no permission. Is it a crime?|Yes, it can be|No|Only at night|It is unauthorised access.
How long does copyright last in the UK for a book?|The writer’s life and 70 years|One year|For ever|Then it is free for all.
A shop keeps your address. What must it do?|Keep it safe and use it fairly|Sell it|Print it|You can ask to see it.
A photo is on Google. Can you use it?|Only if the licence says so|Yes, always|Never|Filter by usage rights.
Your homework has a copied paragraph. How do you make it fair?|Put it in quote marks and say who wrote it|Change the font|Hide it|Give credit.`),
c('The internet of things','Your fridge is online.','house',`
is a smart device|a doorbell with a camera, a watch that counts steps, a speaker you talk to|It has sensors and is online.
is a worry about smart devices|who hears you, weak passwords, no updates|A camera can look both ways.`,`
internet of things = everyday things that are online
sensor = measures something, such as heat
actuator = makes something move
smart home = lights and heat you control by phone
embedded system = a computer inside another machine
real time = with no delay
default password = the one it comes with`,`
What should you do first with a new smart camera?|Change the default password|Put it in a bath|Share it|Lists of defaults are online.
Which part of a smart thermostat is the sensor?|The one that measures heat|The boiler|The app|The boiler is what it controls.
Where is an embedded system?|In a washing machine|In a book|In a brick|It does one job only.
How can sensors help a farmer?|They say when soil is dry|They eat weeds|They sing|Water goes only where it is needed.
Why might a smart speaker listen all day?|It waits for its wake word|It is bored|It is broken|You can turn the microphone off.`),
c('Robots and work','Dull, dirty, dangerous.','mechanical-arm',`
is a job robots do well|welding cars, moving boxes, cleaning a nuclear site|It is the same each time, or not safe for us.
is hard for a robot|comforting a child, folding a shirt, telling a good joke|People still win here.`,`
automation = machines do the work
autonomous = acts by itself
drone = flies with no pilot on board
cobot = a robot that works beside people
lidar = uses light to measure how far things are
prosthetic = a man-made arm or leg
Isaac Asimov = wrote the three laws of robotics`,`
What does a self-driving car use to see?|Cameras, radar and lidar|Eyes|A map only|It joins them all together.
What is Asimov’s first law?|A robot may not harm a human|Robots must pay tax|Robots must be blue|It is from a story, not a real law.
Do robots only take jobs?|No, they make new ones too|Yes|They never do|Someone designs, mends and trains them.
How do robots help surgeons?|Tiny, steady cuts|They choose the patient|They chat|A doctor still steers.
Which rover drives on Mars?|Perseverance|Titanic|Eurostar|It landed in 2021.`),
c('Design a game','Is it fun? Ask a player.','video-game',`
is a game mechanic|jumping, collecting coins, taking turns, losing a life|It is a rule for how you play.
is part of a game’s look or sound|the music, the background, the hero’s costume|It sets the mood.`,`
game loop = check keys, update, draw, again and again
sprite = a picture that moves in a game
collision detection = checks if two things touch
difficulty curve = how fast it gets harder
playtest = watch someone else play it
prototype = a rough first version
game engine = tools for making games, such as Unity`,`
Players quit on level 1. What do you do?|Make the start easier|Make it harder|Add levels|Let them win early.
How do you move a sprite right?|Add to x|Add to y|Take from y|x goes across.
What do you do in a playtest?|Watch and say nothing|Tell them how|Play for them|See where they get stuck.
How many times a second do many games draw?|60|1|6,000|That is 60 frames per second.
Which is a fair way to earn money?|One clear price|Tricks to make children pay|Hidden costs|Loot boxes are a bit like gambling.`),
c('Work as a team','Small steps, often.','busts-in-silhouette',`
is a job in a software team|tester, designer, project manager, coder|It takes many skills.
is a good team habit|short daily meetings, a shared plan, asking for help|Talk early and often.`,`
agile = build a bit, show it, change it
sprint = a short time to finish a few jobs
version control = keeps every change to the code
bug report = says what went wrong and how
code review = someone else reads your code
stakeholder = anyone who cares about the project
deadline = when it must be done`,`
What makes a good bug report?|The steps to make it happen again|It broke|Help!|Say what you hoped for and what you got.
Why add comments to code?|To help the next reader|To make it run|To hide it|That reader may be you.
Two people change one file. What helps?|Version control|A louder voice|A lock on the door|Git is one kind.
You are running out of time. What do you do?|Finish the most important parts|Add more|Hide|Must have, should have, could have.
Why show it to users early?|You find out if it is the right thing|To be done|To brag|It is cheap to change now.`),
c('Micro:bit project','Real buttons, real lights.','control-knobs',`
is an input on a micro:bit|button A, the light sensor, the tilt sensor|It tells the program something.
is an output on a micro:bit|the 25 lights, the buzzer, a motor on a pin|It shows or does something.`,`
micro:bit = a tiny computer you can code
accelerometer = senses movement and tilt
pin = where you clip on more parts
event = something that starts some code, such as a button press
radio group = lets several micro:bits talk
flash = copy your code onto the board
threshold = the value where something changes`,`
How would you make a step counter?|Add 1 each time it is shaken|Add 1 each second|Show a heart|The accelerometer feels the shake.
A plant alarm beeps when soil is below 30. What is 30?|The threshold|The pin|The radio|Test wet and dry soil to pick it.
You throw a dice with it. What do you need?|A random number from 1 to 6|A list of names|A clock|Shake, then show it.
Why does it work with no computer?|It has a battery and keeps the code|It is magic|It is on Wi-Fi|The code is stored on the chip.
Two boards do not hear each other. What do you check?|They are in the same radio group|They are the same colour|They are new|It is like being on one channel.`),
c('Jobs in tech','It is not just coding in a dark room.','technologist',`
is a job in tech|ethical hacker, game artist, data analyst, UX designer|Many need art, words or maths.
is a pioneer of computing|Ada Lovelace, Grace Hopper, Alan Turing, Katherine Johnson|They changed the world.`,`
Ada Lovelace = wrote the first program in the 1840s
Grace Hopper = made one of the first compilers
Katherine Johnson = worked out paths for NASA flights
Charles Babbage = designed the Analytical Engine
Dorothy Vaughan = led a team at NASA and taught herself code
UX designer = makes things easy to use
Hedy Lamarr = a film star who helped to invent hopping radio signals`,`
What did John Glenn say before his flight in 1962?|Get the girl to check the numbers|Let us go|No computers|He meant Katherine Johnson.
Who made Lovelace’s machine on paper?|Charles Babbage|Alan Turing|Bill Gates|It was never finished.
What does a compiler do?|Turns code into something the machine can run|Prints|Cools it|Hopper’s idea let us code in words.
What was Steve Shirley’s firm in 1962?|Almost all women working from home|A bank|A shop|She signed letters Steve to be taken seriously.
Which GCSE could help you with a tech job?|Computer science, maths or art|Only PE|None|There are many ways in.`),
c('Computing in the news','Who decides how we use it?','newspaper',`
is good about new tech|faster cures, help for disabled people, talking to family far away|It can change lives.
is a worry about new tech|jobs lost, being watched, e-waste|We need to talk about it.`,`
digital divide = some people have tech and some do not
surveillance = watching people
e-waste = old phones and computers
right to repair = being able to mend what you own
quantum computer = uses tiny particles to solve some hard problems
ethics = what is right and wrong
regulation = rules made by the law`,`
Who suffers from the digital divide?|A pupil with no laptop at home|A bank|A robot|Homework goes online, too.
What is in an old phone?|Gold, copper and lithium|Nothing|Water|So recycle it.
Is it fair for shops to track your face?|People disagree|Always|It cannot be done|Think of safety and of privacy.
What helps with e-waste most?|Keep your phone longer|Buy one each year|Bin it|Making it causes most of the harm.
A new law stops under-16s from some apps in Australia. What do you need to judge it?|Reasons for and against|A coin|Nothing|Weigh up both sides.`),
c('Big computing quiz','Ready for Year 9?','trophy',`
is hardware|a mouse, a graphics card, a sensor|You can touch it.
is software|a browser, a driver, an app|It is made of code.`,`
input = data that goes in
output = what comes out
process = what is done to the data
storage = where data is kept
sequence = steps in order
selection means = a choice in code
iteration means = repeating in code`,`
What is binary 1010?|10|8|12|8 + 2.
What does RAM lose?|Everything when the power goes|Nothing|Its colour|It is volatile.
Which is lossy?|JPEG|ZIP|PNG|You lose a bit of detail.
Which search needs a sorted list?|Binary|Linear|Both|It has to know which half to keep.
What does DNS do?|Finds the IP address for a name|Sends email|Sorts lists|It is the phone book of the internet.
What must every function have to run?|A call|A picture|A password|Its name with brackets.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].computing.days=1;

COURSE[8].art=[
/* ---- autumn term: drawing, big ideas and movements ---- */
a('Loosen up: ways to draw','Bad drawings are allowed.','pencil',`
is a drawing warm-up|blind contour, drawing with your other hand, a 10 second sketch|It wakes up your eyes.
is a way to shade|hatching, stippling, scumbling|It makes light and dark.`,`
contour = the line round a shape
blind contour = you do not look at the paper
gesture drawing = a very fast sketch of a pose
negative space = the shape of the gaps
stippling = shading with dots
scumbling = shading with scribbles
continuous line = you never lift the pen`,`
Why draw the gaps round a chair?|You see it as it is, not as you think it is|It is quicker|To save ink|Your brain cannot cheat.
What do you look at in blind contour?|Only the object|Only the paper|The clock|It trains your hand to follow your eye.
What does a gesture drawing catch?|Movement|Detail|Colour|Thirty seconds is enough.
How do you make hatching darker?|Put the lines closer|Use a ruler|Rub it|Or cross them over.
Why keep a sketchbook?|To try, fail and collect ideas|For neat work only|To sell|No one else has to see it.`),
a('Composition: where do you put it?','Move the viewer’s eye.','framed-picture',`
is a tool of composition|leading lines, a frame, a triangle, empty space|It tells the eye where to go.
is a kind of balance|symmetrical, asymmetrical, radial|It can feel calm or exciting.`,`
composition = how things are placed in a picture
focal point = where you look first
rule of thirds = put it on a line, not in the middle
crop = cut off the edges
viewpoint = where we seem to stand
golden ratio = about 1.6 to 1
viewfinder = a small card window to look through`,`
How do you make something the focal point?|Give it the most contrast|Hide it|Make it grey|A bright spot in the dark works.
What does a low viewpoint do to a person?|Makes them look powerful|Makes them small|Nothing|We look up at them.
Where does the rule of thirds put a horizon?|On a third line|In the middle|At the edge|High for land, low for sky.
What does a lot of empty space suggest?|Calm, or being alone|A party|A crowd|Less can be more.
Which film-makers use composition too?|All of them|None|Only cartoons|Pause a film and look.`),
a('Line that moves: Paul Klee and friends','“A line is a dot that went for a walk.”','curly-loop',`
is an abstract artist|Paul Klee, Wassily Kandinsky, Piet Mondrian, Hilma af Klint|They did not copy the world.
paints things we can recognise|John Constable, Frida Kahlo, Johannes Vermeer|You can name what you see.`,`
abstract = does not show real things as they look
geometric = made of shapes such as squares
organic = with curves like in nature
rhythm = a pattern that leads your eye
Kandinsky = painted what music felt like
Mondrian = used black lines and primary colours
synaesthesia = when senses mix, such as seeing sound`,`
Which colours did Mondrian use most?|Red, blue and yellow|Green and pink|Brown|With black, white and grey.
What did Kandinsky compare painting to?|Music|Cooking|Football|He called some of them Compositions.
Who painted big abstract works before Kandinsky did?|Hilma af Klint|Van Gogh|Banksy|She said to keep them hidden for 20 years after she died.
Does abstract mean easy?|No, every choice still counts|Yes|It means small|Try moving just one line.
How could you draw a loud sound?|Thick, sharp, bright marks|A thin pale line|Nothing|A soft hum may be a curve.`),
a('Colour that speaks','Not just pretty: it means something.','artist-palette',`
is a cool colour|blue, green, violet|It feels calm or far away.
is a warm colour|red, orange, yellow|It comes towards you.`,`
hue = the name of a colour
saturation = how strong a colour is
tint = a colour with white
shade = a colour with black
complementary = across from each other on the wheel
analogous = next to each other on the wheel
Mark Rothko = painted huge soft blocks of colour`,`
What colour is across from blue?|Orange|Green|Purple|Side by side, they buzz.
How do you dull a bright red?|Add a little green|Add more red|Add yellow|Mix in its opposite.
Why might a sad film look blue?|Cool colours feel lonely|Blue is cheap|It is a mistake|Film-makers grade the colour.
What is white for in China and India?|Mourning|Danger|Stop|Colours mean different things in different places.
Where did real ultramarine come from?|A blue stone from Afghanistan|The sky|Berries|Lapis lazuli once cost more than gold.`),
a('Cubism','See all sides at once.','large-blue-diamond',`
is true of Cubism|many views at once, broken shapes, brown and grey at first|It began in Paris about 1907.
is a Cubist or was inspired by it|Picasso, Georges Braque, Juan Gris, Sonia Delaunay|They changed what a picture could be.`,`
Cubism = shows many sides of a thing at once
Pablo Picasso = began Cubism with Braque
collage = stuck-on paper and things
fragment = a broken piece
facet = one flat side, like on a jewel
Guernica = Picasso’s huge painting against war
Orphism = Cubism with bright colour and circles`,`
What does Guernica show?|The bombing of a Spanish town|A party|A farm|It is in black, white and grey.
What inspired Picasso’s mask-like faces?|African and Iberian art|Robots|Snow|He did not always give credit.
Who stuck real wallpaper on a drawing first?|Braque|Monet|Turner|It was in 1912.
How do you draw a mug like a Cubist?|Show the top, side and handle in one|Copy a photo|Trace it|Walk round it as you draw.
What did Picasso draw like at 14?|A master of real-looking art|He could not draw|A Cubist|He learned the rules, then broke them.`),
a('Futurism and movement','Speed on a flat page.','racing-car',`
shows movement in art|repeated legs, blurred edges, diagonal lines|Your eye fills in the gap.
makes a picture feel still|flat horizontals, even balance, plain space|Nothing seems about to fall.`,`
Futurism = Italian art that loved speed and machines
Giacomo Balla = painted a dog with many legs
kinetic art = art that really moves
Alexander Calder = made the first mobiles
Vorticism = a British style with sharp angles
sequence = pictures in order
Eadweard Muybridge = took photos of a horse running`,`
Do all four feet of a galloping horse leave the ground?|Yes|No|Only in films|Muybridge’s photos proved it in 1878.
How did Balla show a running dog?|Lots of legs at once|A cartoon bubble|A video|It looks like a blur.
What makes a mobile move?|Air|A motor|Magnets only|Calder balanced each arm.
What was wrong with some Futurists?|They praised war|They could not draw|They were slow|Art can carry bad ideas, too.
Which line feels fastest?|A diagonal|A flat one|An upright one|It looks as if it is falling.`),
a('Portraits with meaning','More than a face.','bust-in-silhouette',`
can tell us about a person in a portrait|their clothes, what they hold, the background, how they look at you|Nothing is there by chance.
is a famous portrait|the Mona Lisa, Girl with a Pearl Earring, the Arnolfini Portrait|People still argue over what they mean.`,`
sitter = the person in a portrait
symbol = a thing that stands for an idea
self-portrait = a picture of yourself
Frida Kahlo = painted her pain and her pride
Kehinde Wiley = paints Black people like kings
Rembrandt = painted himself about 80 times
gaze = how someone looks at you`,`
What does a skull in a painting often mean?|Life is short|A pirate|Halloween|It is called a memento mori.
What did Kehinde Wiley paint in 2018?|Barack Obama in front of leaves|The Queen|A horse|Each flower stands for a place in his life.
Why did Kahlo paint herself so much?|She was often alone in bed|She was vain|She was paid|“I am the subject I know best.”
What would you hold in your portrait?|Something that says who you are|Nothing|A price tag|Choose three objects.
Which angle did ancient Egyptians use for faces?|From the side|From the front|From above|But the eye is seen from the front.`),
a('Colour a mood: Expressionism','Paint the feeling, not the view.','mouth',`
is true of Expressionism|strong colours, twisted shapes, thick marks|It shows what it feels like inside.
is an Expressionist|Edvard Munch, Käthe Kollwitz, Ernst Kirchner|They were not trying to be pretty.`,`
Expressionism = art about strong feelings
Edvard Munch = painted The Scream
distort = twist out of shape
impasto = thick paint
Käthe Kollwitz = drew poor mothers and the sadness of war
woodcut = a print from carved wood
exaggerate = make more than it is`,`
What did Munch hear before he painted The Scream?|A scream through nature|A song|A train|The sky had turned blood red.
How do you show anger with marks?|Hard, jagged strokes|Soft curves|Tiny dots|Press on!
Who called modern art “degenerate”?|The Nazis|The Queen|The Beatles|They banned it and mocked it in a show.
What did Kollwitz lose in 1914?|Her son|Her eyes|Her house|She made a statue of the grieving parents.
How do you make a face look scared?|Wide eyes, long shapes, sick colours|A smile|Neat hair|You may stretch the truth.`),
a('Bauhaus: art for everyday life','A chair, a poster, a teapot.','chair',`
is true of the Bauhaus|simple shapes, art and craft together, form follows function|It was a school in Germany from 1919 to 1933.
was a teacher at the Bauhaus|Paul Klee, Anni Albers, Marcel Breuer|They shaped the world you live in.`,`
Bauhaus = a famous school of art and design
form follows function = the job decides the shape
Walter Gropius = began the Bauhaus
Anni Albers = turned weaving into modern art
Marianne Brandt = designed a famous teapot
modernism = clean, new and plain
mass production = making lots of the same thing`,`
Why did the Bauhaus close?|The Nazis forced it to|It burned|It was boring|Its teachers took its ideas round the world.
Where were women students often sent?|To the weaving workshop|To the metal shop|Home|Albers made it the best place there.
What did Breuer base his steel chair on?|Bicycle handlebars|A tree|A swan|It was called the Wassily chair.
Which font style is Bauhaus?|Plain with no feet|Curly|Gothic|It is called sans serif.
Where can you see its ideas today?|In phones and flat-pack shelves|Nowhere|Only in Germany|Less is more.`),
a('Pattern of the world: Africa','Cloth that talks.','globe-showing-europe-africa',`
is an African textile|kente, adinkra, mud cloth|Each comes from a different people.
is an artist with African roots|El Anatsui, Yinka Shonibare, Esther Mahlangu|They show in the biggest galleries.`,`
kente = bright woven cloth from Ghana
adinkra = stamped symbols with meanings
Ndebele = a people of southern Africa with bold painted houses
El Anatsui = makes shining cloth from bottle tops
Yinka Shonibare = put a ship in a giant bottle
Benin Bronzes = brass plaques from a royal palace
motif = one shape that repeats`,`
What does the adinkra sign Sankofa mean?|Go back and learn from the past|Go fast|Be rich|It is a bird that looks back.
What car did Esther Mahlangu paint?|A BMW|A bus|A Mini|She was the first woman to do a BMW art car.
Who used to wear kente?|Kings and queens|Sailors|Bakers|Its colours all mean something.
What are El Anatsui’s “cloths” made of?|Bottle tops and wire|Silk|Paper|Drink was once traded for people.
Where are many Benin Bronzes, though Nigeria wants them back?|The British Museum|At sea|In a park|Some museums have now returned theirs.`),
a('Architecture','Art you can walk into.','classical-building',`
is a famous building|the Sagrada Família, the Shard, the Taj Mahal, the Sydney Opera House|You know it from its outline.
is an architect|Zaha Hadid, Antoni Gaudí, Norman Foster, Christopher Wren|They think of beauty, people and maths.`,`
architect = designs buildings
elevation = a flat drawing of one side
floor plan = a view from above with no roof
facade = the front of a building
dome = a round roof
Gothic = pointed arches and tall windows
Brutalism = big, bare concrete`,`
Which building is still not finished after 140 years?|The Sagrada Família|The Shard|Big Ben|Gaudí said his client, God, was in no hurry.
What was Zaha Hadid famous for?|Flowing curves|Square boxes|Thatched roofs|She was the first woman to win the Pritzker Prize.
Why was the Taj Mahal built?|For a queen who had died|As a shop|As a fort|Shah Jahan loved Mumtaz Mahal.
What do flying buttresses do?|Hold up the walls|Fly|Hold bells|Then the windows can be huge.
Which part comes first?|A sketch and a site visit|The roof|The paint|Who will use it?`),
a('Relief and mixed media','Between flat and round.','scissors',`
is a material for mixed media|tissue paper, string, wire, sand|Try what happens when you mix them.
is a way to join things|gluing, stitching, slotting, binding|Pick one that suits the material.`,`
relief = a picture that stands up from its back
mixed media = more than one material in one work
assemblage = a sculpture from found things
layer = one on top of another
found object = something you did not make
Louise Nevelson = made black walls of old wood
collagraph = a print from a textured collage`,`
What did Nevelson do to all her bits of wood?|Painted them one colour|Burned them|Left them|Then you see the shadows.
Which glue dries clear and seals too?|PVA|Super glue|Tape|Mix it with water for papier-mâché.
What is a coin?|A tiny relief|A drawing|A collage|Run your thumb over it.
How do you get rich texture in a collagraph?|Stick down rough things, then ink them|Use a pencil|Wash it|Lace and corrugated card work well.
What makes a relief look good?|Light from the side|No light|Flat light|Shadows show the shape.`),
a('Winter project: my story map','Where have you been? Where will you go?','world-map',`
could be on a map of your life|your first school, a moving day, a favourite smell|Feelings can be places.
is an artist who uses maps or words|Grayson Perry, Mona Hatoum, Jean-Michel Basquiat|They mix facts and feelings.`,`
Grayson Perry = makes pots and huge tapestries about real life
Mona Hatoum = made a map out of glass marbles
Basquiat = mixed words, crowns and faces
key = shows what the signs mean
narrative = the story it tells
annotation = notes round a picture
border = the edge that holds it together`,`
How could you show a sad year on a map?|A dark, stormy sea|A big sun|Nothing|Use a picture for a feeling.
What did Basquiat draw on many paintings?|A crown|A cat|A bus|He gave it to heroes who were left out.
How do you plan it?|List, sketch, try, choose|Start in ink|Copy a friend|Do a small one first.
What goes in the key?|What each sign means|Your age|A price|Others can then read it.
What do you do when it is done?|Step back and ask what works|Hide it|Bin it|Two things you like, one to change.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: making, printing, street and screen ---- */
a('Lino printing','Cut away what you do not want.','printer',`
is a tool for lino|a cutter, a roller, a bench hook|Keep your hands behind the blade.
is a mistake in lino printing|too much ink, letters the wrong way round, cutting towards your hand|Everyone does it once.`,`
lino = a soft sheet you can carve
relief print = the raised parts hold the ink
reduction print = cut, print, cut more, print again
brayer = a roller for ink
edition = all the prints from one block
registration = lining up each colour
burnish = rub the back of the paper`,`
What does 3/20 on a print mean?|The third of 20|Three out of 20 marks|£3.20|It is written in pencil.
What happens to letters?|They print backwards|They vanish|They get bigger|Carve them in mirror writing.
Why must you plan a reduction print with care?|You cannot go back|It is sad|It is red|You destroy the block as you go.
Which part prints?|What you leave|What you cut|All|The gaps stay white.
How do you know there is enough ink?|It sounds sticky and looks like velvet|It drips|It is dry|Thin layers are best.`),
a('Street art','Whose wall is it?','brick',`
is a way to make street art|a stencil, a spray can, a pasted poster, tiny tiles|It has to be quick.
is a street artist|Banksy, Lady Pink, Shepard Fairey|Some hide who they are.`,`
graffiti = writing or art on walls
mural = a big picture on a wall
stencil = a card with holes to paint through
tag = a writer’s name sign
commission = pay an artist for a job
vandalism = damage done on purpose
Keith Haring = drew dancing figures in the New York subway`,`
What did Banksy’s picture do after it sold for £1 million?|It shredded itself|It fell|It melted|It is now worth much more.
Is graffiti legal?|Only with permission|Always|Never|Some towns have free walls.
Why use a stencil?|It is fast and sharp|It is slow|It is soft|You can use it again, too.
What did Haring paint about?|Love, AIDS and fairness|Cars|Fruit|“Art is for everybody.”
How do you cut a stencil letter O?|Leave small bridges|Cut it all out|Use glue|Or the middle drops out.`),
a('Comics and manga','Words and pictures as a team.','right-anger-bubble',`
is a part of a comic page|a panel, a gutter, a speech bubble, a caption|Each has a job.
is a famous comic or manga|Tintin, One Piece, Maus, Persepolis|Some are funny, and some tell true, hard stories.`,`
panel = one box in a comic
gutter = the gap between boxes
onomatopoeia = sound words such as BOOM
manga = comics from Japan
splash page = one picture fills the page
storyboard = a film plan in boxes
thumbnail = a tiny quick plan`,`
Which way do you read manga from Japan?|Right to left|Left to right|Bottom to top|Start at what looks like the back.
What happens in the gutter?|The reader imagines the time between|Nothing|The rain|It is where the magic is.
What do jagged bubbles show?|Shouting|Whispering|Thinking|Clouds are for thoughts.
How do you slow a story down?|More panels of the same moment|One big jump|Less ink|Use small steps in time.
Who is called the god of manga?|Osamu Tezuka|Hergé|Banksy|He made Astro Boy.`),
a('Design a character','Know them before you draw them.','alien-monster',`
helps us to read a character fast|a clear outline, one main colour, a special object|You know it from its shadow.
is a shape with a feeling|a round one for friendly, a square one for strong, a sharp one for danger|Shapes speak.`,`
silhouette = the filled-in outline
turnaround = front, side and back views
expression sheet = one face with many moods
proportion = how big the parts are to each other
backstory = what happened before
anthropomorphic = an animal with human ways
concept art = pictures that show what a film or game could be`,`
How tall is a real adult, in heads?|About 7 and a half|About 3|About 15|Cartoon children are about 3 heads.
Why do cute characters have big eyes?|They look like babies|To see|By chance|We want to look after them.
How do you test a design?|Fill it in black and see if you know it|Ask your cat|Print it big|It is the silhouette test.
What do villains often have?|Sharp angles|Round cheeks|Soft pink|You can surprise us by swapping.
What is a turnaround for?|Animators draw it the same each time|To make it dance|To sell it|It shows every side.`),
a('Animation','Twelve drawings for one second.','film-frames',`
is a kind of animation|stop motion, hand drawn, computer 3D, cut-out|All of them trick the eye.
is a rule of good animation|squash and stretch, a wind-up before a jump, slow in and slow out|Disney’s artists wrote down twelve.`,`
frame = one still picture
stop motion = move it a bit, take a photo, again
key frame = the main poses
in-between = the drawings that link them
flip book = pages that you flick
persistence of vision = why stills seem to move
Lotte Reiniger = made cut-out films in the 1920s`,`
How many frames a second does a film use?|24|2|240|Many cartoons use 12 drawings, each shown twice.
Who makes Wallace and Gromit?|Aardman|Pixar|Ghibli|They are in Bristol.
What does a bouncing ball do as it lands?|Squashes|Grows|Stops for ever|Then it stretches as it goes up.
How much can one Aardman animator do in a day?|A few seconds|An hour|A film|It takes years to make a film.
How do you make an object move slowly?|Tiny changes between frames|Big changes|Fewer photos|Big gaps make it fast.`),
a('Photography: light and story','Look before you tap.','camera',`
makes a photo stronger|side light, getting close, a plain background, waiting for the moment|The best zoom is your feet.
is a famous photographer|Dorothea Lange, Gordon Parks, Cindy Sherman|They showed us people we did not see.`,`
aperture = the hole that lets in light
shutter speed = how long light gets in
ISO = how sensitive the camera is to light
depth of field = how much is sharp
exposure = how light or dark a photo is
backlit = light comes from behind
photojournalist = tells the news in photos`,`
How do you freeze a jump?|A fast shutter|A slow shutter|No light|A slow one makes a blur.
What is golden hour?|Just after sunrise or before sunset|Noon|Midnight|The light is soft and warm.
What did Lange’s Migrant Mother show?|A worried mother with no work in 1936|A queen|A star|It helped to get food sent.
What is odd about Cindy Sherman’s photos?|She is dressed up in all of them|They are blank|They are of dogs|Each is a new character.
What must you ask before you share a photo of someone?|Is that OK with you?|What is your name?|Nothing|Consent matters.`),
a('Digital art','Undo is a wonderful thing.','desktop-computer',`
is a tool in a drawing app|layers, the brush, the eraser, the eyedropper|You can change your mind.
is a use for digital art|game worlds, book covers, film posters|It pays many artists.`,`
layer = a clear sheet on top of others
opacity = how see-through it is
vector = lines made by maths that stay sharp
raster = a picture made of pixels
pressure sensitive = harder means thicker
blend mode = how layers mix
David Hockney = draws on an iPad in his 80s`,`
Why put the line and the colour on two layers?|You can change one and not the other|It is prettier|It saves power|Name your layers, too.
Which file grows big with no blur?|A vector|A raster|A photo|Logos are vectors.
What did Hockney draw on his iPad?|Spring in Normandy|His dinner only|Robots|He sent friends flowers each morning.
Does digital art take skill?|Yes, the same eye and hand|No|It draws itself|The tool is not the artist.
What is the eyedropper for?|Picking up a colour|Crying|Adding water|It copies the exact shade.`),
a('Installation art','Step inside.','bubbles',`
is an installation|a room full of mirrors, a giant fake sun, a crack in a floor|You are in it, not just near it.
is an installation artist|Yayoi Kusama, Olafur Eliasson, Ai Weiwei|They fill whole rooms.`,`
installation = art that fills a space
site-specific = made for one place
Yayoi Kusama = covers rooms with dots
Olafur Eliasson = put a sun in a gallery
Ai Weiwei = filled a hall with porcelain seeds
immersive = all around you
curator = plans what goes in a show`,`
How many hand-painted seeds did Ai Weiwei show?|100 million|100|1,000|1,600 people in one town made them.
What did Kusama call her mirror rooms?|Infinity rooms|Dot shops|Cupboards|You see yourself for ever.
What did people do under The Weather Project?|Lay down and looked up|Got a tan|Left|It was in the Tate Modern in 2003.
What did Christo and Jeanne-Claude do to buildings?|Wrapped them|Painted them|Sold them|They wrapped the Reichstag in Berlin.
How could you change your classroom?|With light, sound and string|You cannot|With homework|How do you want people to feel?`),
a('Land art','Leaves, ice, stones, time.','maple-leaf',`
is a material for land art|leaves, stones, ice, mud|It goes back to the earth.
is a land artist|Andy Goldsworthy, Richard Long, Agnes Denes|They work outside.`,`
land art = art made in and from nature
ephemeral = lasts only a short time
Andy Goldsworthy = joins leaves with thorns and ice with spit
Spiral Jetty = a huge coil of rock in a lake
Richard Long = made a line by walking
documentation = photos that prove it was there
environment = the world around us`,`
What did Agnes Denes plant in New York in 1982?|A field of wheat|A tree|A flag|It was near Wall Street, on land worth billions.
How does Goldsworthy join leaves?|With thorns and stalks|With glue|With tape|He uses only what is there.
What did Long make in 1967?|A line in the grass by walking|A house|A boat|A walk can be art.
What happens to Spiral Jetty?|The lake hides it and shows it again|It grows|It sank for ever|It was built in 1970.
What rule keeps nature safe?|Use fallen things, leave no trace|Pick what you like|Dig|Take a photo and go.`),
a('Art from Asia: today and long ago','Ink, gold and pixels.','red-paper-lantern',`
is an old art of Asia|Persian miniatures, shadow puppets, batik|Skills passed on for centuries.
is an artist from Asia today|Takashi Murakami, Bharti Kher, Cao Fei|They mix old and new.`,`
miniature = a tiny, detailed painting
batik = patterns made with wax and dye
wayang kulit = shadow puppets from Java
kintsugi = mending pots with gold
calligraphy = beautiful writing
rangoli = patterns on the floor for a festival
Murakami = paints smiling flowers`,`
What is kintsugi’s idea?|Breaks are part of the story|Hide the crack|Throw it out|The gold makes it lovelier.
How does wax make a batik pattern?|Dye cannot get under it|It is colourful|It melts the cloth|Then you boil the wax off.
What brush did miniature painters use?|One of a few squirrel hairs|A roller|A broom|You need a lens to see it all.
What does Bharti Kher use in her art?|Bindis|Bottle tops|Lego|Thousands of them on huge sculptures.
What is rangoli made with?|Coloured powder, rice or petals|Oil paint|Stone|It welcomes guests at Diwali.`),
a('Art and activism','A picture can start an argument.','megaphone',`
is a way art can protest|a poster, a banner, a mural, a performance|It gets seen.
is an artist who spoke out|the Guerrilla Girls, Ai Weiwei, Faith Ringgold|Some paid a high price.`,`
activism = working to change something
Guerrilla Girls = wear gorilla masks and count women in museums
Faith Ringgold = told stories on quilts
slogan = a few strong words
censorship = stopping people from seeing something
performance art = the artist’s body is the art
statistics = numbers that tell a story`,`
What did the Guerrilla Girls ask in 1989?|Do women have to be naked to get into the museum?|Is it lunch?|Who painted this?|Fewer than 5% of the modern artists were women.
Why gorilla masks?|To keep the focus on the message|They were cold|To scare cats|It is also a joke on guerrilla.
What makes a good protest poster?|Few words, one strong picture|Lots of small text|Pale colours|People have three seconds.
Why was Ai Weiwei locked up in 2011?|He criticised China’s government|He stole|He was late|Art can be brave.
What cause would you pick?|One that you care about|The easiest|None|Find one fact that shocks you.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term: clay, fashion, and your own show ---- */
a('Clay: build a creature','Slab, coil, pinch.','teapot',`
is a stage of clay|slip, leather hard, bone dry, bisque|Each one feels different.
goes wrong with clay|air bubbles, thick lumps, joins with no slip|It may blow up in the kiln.`,`
slab = a flat rolled sheet
armature = a frame inside a sculpture
score and slip = scratch it, wet it, stick it
kiln = a very hot oven for clay
glaze = a coat that turns to glass
bisque = clay that has been fired once
Magdalene Odundo = builds pots by hand from coils`,`
How hot is a kiln?|About 1,000 °C or more|100 °C|250 °C|Your oven at home is about 200 °C.
Why hollow out a thick piece?|So steam can get out|To save clay only|To make it float|Trapped steam cracks it.
What is leather hard good for?|Carving|Pouring|Glazing in water|It holds its shape but is still damp.
What did Odundo not use?|A potter’s wheel|Her hands|Clay|She builds, then rubs it till it shines.
What does glaze look like before firing?|Chalky and pale|Shiny|Gold|You have to trust the label.`),
a('Wire and paper sculpture','Draw in the air.','paperclip',`
is a tool for wire|pliers, cutters, gloves|Mind your eyes when you snip.
is a way to shape paper|scoring, curling, pleating, tearing|One sheet can stand up by itself.`,`
armature wire = soft wire that you can bend
pleat = a fold like a fan
score = press a line so that it folds well
origami = Japanese paper folding
quilling = rolled strips of paper
Calder’s Circus = tiny figures of wire and cloth
three-dimensional = has height, width and depth`,`
Who drew portraits in wire?|Alexander Calder|Monet|Turner|They hang and turn, and the shadow is a drawing too.
How do you make paper stiff?|Fold it|Wet it|Look at it|A fold is like a beam.
What do 1,000 paper cranes stand for?|A wish for peace|Lunch|Rain|Sadako Sasaki folded them in Hiroshima.
Where do you look as you cut wire?|Away from the end, with goggles on|Close up|At the clock|The end can fly.
How do you start a wire face?|One long line from the nose|With paint|With a nail|Think continuous line.`),
a('Fashion and costume','What do your clothes say?','dress',`
is a fashion designer|Alexander McQueen, Coco Chanel, Stella McCartney, Ozwald Boateng|They sketch, drape, cut and test.
is a step in fashion design|a mood board, a toile, a pattern|It is weeks before the catwalk.`,`
mood board = pictures and colours that set a feeling
toile = a test garment in cheap cloth
silhouette in fashion = the outline of the clothes
haute couture = made by hand for one person
upcycle = make something better from something old
catwalk = where models show clothes
textile = any cloth`,`
What did Stella McCartney say no to?|Fur and leather|Colour|Trousers|She wanted fashion with less harm.
Who made the little black dress famous?|Coco Chanel|Queen Victoria|Twiggy|It was in 1926.
What did McQueen use in one 1999 show?|Two robots that sprayed a dress|A horse|A train|They were from a car factory.
Why does a film need a costume designer?|Clothes tell us who a person is|To save money|To sew buttons only|Darth Vader would not work in pink.
How do you upcycle jeans?|Turn them into a bag|Bin them|Burn them|Cut, stitch, patch.`),
a('Book covers and illustration','You do judge a book by it.','closed-book',`
is on a book cover|the title, the writer’s name, the blurb, a barcode|The spine matters most on a shelf.
is an illustrator|Quentin Blake, Axel Scheffler, Dapo Adeola|You know their line at once.`,`
illustration = a picture that goes with words
spine = the edge you see on a shelf
typography = the art of letters
hierarchy = the most important thing is biggest
brief = what the client wants
rough = a quick plan for a client
genre = the type of book`,`
What does Quentin Blake’s line look like?|Quick and scratchy|Straight and neat|Thick and square|It looks easy, but he draws each one many times.
How do you show a thriller?|Dark, few colours, big letters|Pastel flowers|Cute dogs|Covers use codes that readers know.
How should the title look when it is tiny online?|Still easy to read|Blurred|Hidden|Test it at thumb size.
What should a cover not do?|Give away the ending|Look good|Have a title|Give a hint only.
How many ideas should you sketch first?|Lots, small and fast|One|None|The first idea is rarely the best.`),
a('Still life with a twist','Your phone is a still life.','red-apple',`
is in an old vanitas painting|a skull, a candle, a watch, rotting fruit|It says: time runs out.
could be in a still life of today|a phone, trainers, a drink can|What will people make of us in 400 years?`,`
still life = a picture of things that do not move
vanitas = a still life about how short life is
Paul Cézanne = painted apples again and again
Giorgio Morandi = painted the same bottles all his life
highlight = the brightest spot
reflected light = light that bounces back into the shadow
ellipse = how a circle looks from the side`,`
What did Cézanne say he would do to Paris?|Amaze it with an apple|Buy it|Leave it|He saw shapes in everything.
How does the rim of a glass look from the side?|Like a thin oval|Like a circle|Like a line only|The lower you look from, the thinner it is.
Where is the reflected light?|On the edge of the shadow side|On top|Nowhere|It makes things look round.
What was Morandi’s subject?|Dusty bottles and jars|Kings|Battles|Quiet can be powerful.
What do your three objects say?|Something about you and your time|Nothing|Their price|Choose with care.`),
a('Drawing people','Bones first, clothes last.','person-running',`
helps you to draw a figure|a stick frame, measuring in heads, checking the slope of the shoulders|Get the pose before the face.
is a hard part of a figure|hands, feet, foreshortening|Every artist finds them tricky.`,`
figure drawing = drawing the human body
foreshortening = a part looks short when it points at you
proportion guide = an adult is about 7 to 8 heads tall
contrapposto = the weight is on one leg
Leonardo = drew the man in a circle and a square
life model = someone who poses for artists
weight = which leg holds the body up`,`
Where is the halfway point of a standing adult?|The top of the legs|The waist|The knees|Beginners make the legs too short.
How long is your hand?|From chin to forehead|As long as your arm|One finger|Try it on your own face!
What do hips and shoulders do when you lean on one leg?|Slope opposite ways|Stay flat|Vanish|It makes a statue look alive.
How do you draw a hand?|Start with a box and add wedges|With one line|You hide it|Draw your own again and again.
What did Henry Moore draw in the war?|People asleep in the Tube|Ships|Horses|They sheltered from bombs.`),
a('Landscape: city edition','Find beauty in a bus stop.','cityscape-at-dusk',`
is a painter of town life|L. S. Lowry, Edward Hopper, Stephen Wiltshire|They saw what others walked past.
gives depth to a street|things get smaller, colours get paler, lines meet|Your eye goes in.`,`
cityscape = a picture of a city
L. S. Lowry = painted mills and matchstick people
Edward Hopper = painted lonely light in America
Stephen Wiltshire = draws whole cities from memory
skyline = the outline of buildings on the sky
urban sketching = drawing a town on the spot
atmosphere = the mood of a place`,`
What was Lowry’s day job?|He collected rent|He was a king|He was a pilot|He walked those streets each day.
What did Stephen Wiltshire do after one helicopter ride?|Drew the city in detail|Fell asleep|Bought it|He is autistic, and drew before he spoke.
What is Hopper’s Nighthawks about?|People in a late café|Birds|Planes|They sit together, but alone.
What colour is a far tower?|Paler and bluer|Darker|Redder|The air gets in the way.
What do you need for urban sketching?|A pen, a small book and a safe place to sit|An easel|A lorry|Ten minutes is enough.`),
a('Pattern to product','From one flower to a whole wall.','hibiscus',`
is a way to repeat a pattern|half-drop, mirror, brick, all-over|Pick one and test how it joins.
could carry a pattern|wallpaper, a scarf, a mug, a phone case|Artists earn money this way.`,`
half-drop = each column moves down by half
surface design = pattern for things we use
colourway = the same pattern in other colours
swatch = a small piece to show the colour
scale = how big the pattern is
Lucienne Day = drew modern fabrics in the 1950s
Marimekko = a Finnish firm with giant poppies`,`
What makes a repeat look smooth?|The edges join with no gap|It is small|It is red|Cut your tile in four and swap the parts.
What inspired Lucienne Day?|Plants and modern art|Cars|Maps|Her fabric Calyx was a hit in 1951.
What does a huge scale do in a tiny room?|Takes it over|Vanishes|Cools it|It can be bold and fun.
Why make three colourways?|People have different taste|To confuse|By law|Change the mood and keep the drawing.
What do you test first?|Four tiles side by side|One tile|The price|You see lines you did not plan.`),
a('Curate a show','You choose what the world sees.','bank',`
is a job for a curator|choosing the works, writing labels, planning the route|They tell a story with objects.
is a famous gallery|the Louvre, the Tate Modern, the Uffizi, MoMA|Many have free online tours.`,`
exhibition = a show of art
label = a short text by a work
theme = the idea that links it all
provenance = who has owned a work
restore = clean or mend old art
forgery = a fake made to fool people
private view = a party before a show opens`,`
How long does a visitor look at one work?|Under 30 seconds|An hour|A day|Try three whole minutes.
What was stolen from the Louvre in 1911?|The Mona Lisa|The roof|A door|It was gone for two years, and that made it famous.
How do experts spot a fake?|Test the paint and the canvas|Smell it|Guess|A new paint on an old picture gives it away.
How do you hang works?|With the middle at about eye level|On the floor|Near the roof|Leave room round each one.
Who gets left out of many museums?|Women and artists of colour|Kings|The French|Good curators ask who is missing.`),
a('Critics: talk about art','I like it because...','speech-balloon',`
describes a work|it is made of steel, it is three metres tall, it has five figures|Anyone can check it.
judges a work|it is too busy, it is the best in the show, it does not move me|Then you must say why.`,`
describe = say what you see
interpret = say what it may mean
evaluate = say how good it is and why
context = the time and place it came from
medium = what it is made of
subjective = depends on who you are
Turner Prize = a yearly prize that people love to argue about`,`
What did Marcel Duchamp send to a show in 1917?|A urinal|A car|A pie|He asked: what is art?
Two people disagree about a work. Who is right?|Both can be, with good reasons|The older one|No one|Back it up with what you see.
Which is a strong comment?|The empty space makes her look alone|It is nice|I do not get it|Point at the evidence.
What was Tracey Emin’s famous work?|Her unmade bed|A shark|A pile of bricks|Damien Hirst had the shark.
What is a kind way to give feedback?|One thing that works, one thing to try|That is rubbish|Say nothing|Talk about the work, not the person.`),
a('Artist jobs','Yes, you can be paid for this.','briefcase',`
is a job in art or design|set designer, tattooist, animator, art therapist|Over two million people in the UK work in creative jobs.
is a skill artists use|seeing closely, solving problems, taking feedback|These help in any job.`,`
portfolio = a collection of your best work
freelance = working for yourself
client = the person who pays for a job
art therapist = helps people to heal through art
invoice = a bill for your work
apprenticeship = learn while you earn
royalties = money each time your work is used`,`
What goes in a portfolio?|Your best work and some sketches|All you ever did|One photo|Show how you think.
A shop wants your art “for exposure”. What is fair?|To be paid|To thank them|To pay them|You cannot eat exposure.
Who draws dinosaurs for scientists?|A paleoartist|A dentist|A pilot|They work from the bones.
Who owns a drawing that you made?|You do, at once|Your school|Nobody|It is called copyright.
Which GCSE leads to design?|Art, or design and technology|None|Only maths|Many mix it with other things.`),
a('Final piece: plan','Start with what you care about.','spiral-notepad',`
is part of good planning|research, small sketches, colour tests, a list of materials|It saves time later.
could be a theme|identity, change, home, power|Pick one that makes you think of ten ideas.`,`
final piece = your biggest work of the year
primary research = drawings and photos you made
secondary research = what others made
mind map = ideas that branch from one word
test piece = try the material first
refine = make it better, bit by bit
timeline = what to do by when`,`
Your idea is not working. What do you do?|Change it and note why|Give up|Hide it|That is the best page in your book.
Which is primary research?|A photo you took of your street|A web page|A library book|You were there.
Why test the paint first?|To see how it dries|To waste it|To smell it|Colours can go darker.
How many artists should you look at?|Two or three, closely|A hundred|None|Borrow a way of working, not a picture.
When is it finished?|When one more mark would not help|When the bell goes|Never|Step back often.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].art.days=1;

COURSE[8].dt=[
/* ---- autumn term: users, wood, food ---- */
d('Design for someone else','You are not the user.','busts-in-silhouette',`
helps you to know a user|an interview, watching them, trying it yourself|Ask why, five times.
is a user need|I cannot reach it, it hurts my hand, I cannot read the label|Start from a real problem.`,`
user = the person who will use it
empathy = feeling what someone else feels
persona = a made-up user based on facts
anthropometrics = measurements of people
ergonomics = making things fit the body
brief = what must be designed and why
target market = the group it is for`,`
How high should a door handle be?|Where most people can reach it, sitting or standing|As high as you|On the floor|Look at the measurements.
Why design for the 5th to the 95th percentile?|It fits 90% of people|It is cheap|It is a rule of maths|The very tall and very small need more thought.
What do you ask in a good interview?|Tell me about the last time you...|Do you like my idea?|Yes or no?|Open questions get stories.
What did OXO’s founder see?|His wife’s sore hands with a peeler|A gap in the wall|A dream|Fat, soft handles help everyone.
What is the first step?|Find out about the user|Draw it|Buy wood|Then write the brief.`),
d('Sketch, model, test','Fail fast, fail cheap.','scissors',`
is a cheap modelling material|card, foam, newspaper, modelling clay|You can throw it away.
is a way to show an idea|a sketch, a card model, a CAD drawing|Use notes to explain it.`,`
model = a rough version to test
scale model = the same shape but smaller
annotate = add notes to a drawing
exploded view = parts pulled apart to show how they fit
isometric = a 3D drawing at 30 degrees
feedback = what others think
iteration = make, test, change, again`,`
How many models did Dyson make before his cleaner worked?|5,127|5|50|Each one taught him something.
At 1:10 a table is 8 cm high. How high is the real one?|80 cm|8 m|18 cm|8 × 10.
Which angle is used in isometric drawing?|30°|90°|10°|Upright lines stay upright.
Why model in card first?|It is quick, cheap and easy to change|It is strong|It lasts|Wood costs much more.
Who should test your model?|The user|Only you|Nobody|Watch what they do.`),
d('Wood: a jewellery or desk box','Measure twice, cut once.','carpentry-saw',`
is a tool for marking out|a try square, a marking gauge, a steel rule|Get this right and it will fit.
is a tool for cutting wood|a tenon saw, a chisel, a coping saw|Clamp it first.`,`
finger joint = square fingers that lock together
mitre joint = two ends cut at 45 degrees
tenon saw = has a stiff back for straight cuts
marking gauge = scratches a line along an edge
plywood = thin sheets glued with crossed grain
MDF = wood dust pressed with glue
kerf = the width that a saw takes away`,`
Which joint does a picture frame have?|A mitre|A finger joint|A butt joint with nails only|Two cuts of 45° make 90°.
Why is plywood so strong?|Its layers cross|It is thick|It is oak|Odd layers stop it from bending.
Which way do you sand?|With the grain|Across it|In circles only|Or you will see scratches.
Which side of the line do you cut?|The waste side|On the line|The good side|The saw takes a bit too.
Why a finger joint for a box?|It has a lot of area for glue|It is quick|It is hidden|Laser cutters do it well.`),
d('Finishes and fixings','The last 10% is what people see.','paintbrush',`
is a finish for wood|varnish, wax, oil, paint|It keeps out water and looks good.
is a fixing you can undo|a screw, a nut and bolt, a hinge pin|Then it can be mended.`,`
varnish = a clear hard coat
stain = colours wood but shows the grain
knock-down fitting = lets you build flat-pack furniture
pilot hole = a small hole before a screw
countersink = lets a screw sit flat
galvanise = coat steel with zinc
abrasive = rough stuff for smoothing`,`
Which sandpaper is finest?|400 grit|80 grit|40 grit|Bigger numbers have smaller grains.
Why drill a pilot hole?|So the wood does not split|To save screws|For air|It guides the screw, too.
Why galvanise a gate?|To stop rust|To make it red|To make it light|Zinc reacts first.
What tool does flat-pack often need?|An Allen key|A chisel|A saw|It is a six-sided key.
Why use screws and not glue?|You can take it apart to repair it|It is faster|Glue is weak|Good for recycling, too.`),
d('Cook: safe and clean','Hot, cold, clean, apart.','cooking',`
is a high-risk food|cooked rice, chicken, cream, eggs|Germs grow fast in it.
is a low-risk food|dry pasta, flour, biscuits, jam|It is dry or full of sugar.`,`
danger zone = 5 °C to 63 °C, where germs grow
cross-contamination = germs move from one food to another
use by = the date for safety
best before = the date for quality
core temperature = how hot the middle is
allergen = a food that can make some people ill
FIFO = first in, first out`,`
How hot must the middle of chicken be?|75 °C|37 °C|50 °C|Use a clean probe.
Which board is red for in many kitchens?|Raw meat|Bread|Salad|Green is for salad and fruit.
Where does raw meat go in the fridge?|At the bottom|At the top|In the door|So it cannot drip on other food.
How many allergens must be named by UK law?|14|2|50|Nuts, milk, eggs, gluten and more.
How soon should you chill leftovers?|Within about two hours|Next day|Never|Rice even sooner.`),
d('Sauces and pasta','A roux in five minutes.','spaghetti',`
is a way to thicken a sauce|a roux, cornflour, letting it bubble down|Starch swells and holds water.
is an Italian pasta shape|farfalle, penne, linguine, conchiglie|Farfalle means butterflies.`,`
roux = equal butter and flour cooked together
béchamel = a white milk sauce
gelatinisation = starch grains swell and thicken
simmer = bubble gently
al dente = firm to bite
reduce = boil off water for more flavour
season = add salt, pepper or herbs`,`
Why did your sauce go lumpy?|The milk went in too fast|It was too cold outside|Too much stirring|Whisk it in a little at a time.
At what heat does starch thicken?|About 80 °C and up|10 °C|30 °C|Keep stirring as it nears the boil.
What do you add to make a cheese sauce?|Grated cheese at the end|Water|Sugar|Take it off the heat first.
How much salt should you eat a day at most?|6 g|60 g|0.6 g|That is one teaspoon.
Which sauce fits a tube of pasta?|A chunky one|Water|Jam|Bits get caught inside.`),
d('Cakes: the science','Eggs, air and heat.','shortcake',`
adds air to a cake|whisking eggs, creaming butter, sieving flour, baking powder|Air and gas make it light.
goes wrong with a cake|opening the door too soon, no raising agent, too much flour|It sinks or turns to stone.`,`
raising agent = makes a mix rise
creaming = beating butter and sugar
coagulate = when egg sets with heat
aeration = getting air in
caramelise = sugar goes brown and tasty
emulsion = oil and water held together
gluten = the stretchy protein in flour`,`
What gas does baking powder make?|Carbon dioxide|Oxygen|Helium|It needs water and heat.
Why did the cake sink?|The door was opened too soon|It was too tasty|The tin was round|Cold air made it fall.
What does egg do in the oven?|Sets and holds it up|Melts|Vanishes|It coagulates.
What holds oil and water in mayonnaise?|Egg yolk|Salt|Sugar|It has lecithin in it.
How do you know it is done?|A skewer comes out clean|It is black|It sings|And it springs back.`),
d('Food from around the world','Taste a map.','curry-rice',`
is a staple food|rice, maize, cassava, wheat|Most of a people’s energy comes from it.
is a famous dish|sushi, jollof rice, tagine, paella|Each has a home and a story.`,`
staple = the main food of a place
cuisine = a style of cooking
halal = allowed for Muslims
kosher = allowed for Jews
vegan = eats nothing from animals
umami = the savoury taste
fusion = mixing two kinds of cooking`,`
Where does paella come from?|Spain|Japan|Mexico|It is from Valencia.
Which cooks argue over who makes the best jollof?|Ghana and Nigeria|France and Italy|Japan and China|Senegal has a claim, too.
How many people eat rice as a staple?|About half the world|A few|One in a hundred|It feeds over 3.5 billion.
What are the five tastes?|Sweet, sour, salty, bitter, umami|Hot, cold, wet, dry, soft|Red, green, blue, pink, black|Chilli is pain, not a taste!
Which dish might a vegan eat?|Chickpea curry with coconut milk|Cheese pizza|Egg fried rice|Check for ghee.`),
d('Where food comes from','From field, sea and lab.','tractor',`
is good for the planet|eating what is in season, growing your own, wasting nothing|Small changes add up.
is a way of farming|organic, free range, intensive, aquaculture|Each has good and bad sides.`,`
seasonal = ripe at that time of year
free range = animals can go outside
intensive farming = lots of food from a little land
aquaculture = farming fish
provenance = where food comes from
Red Tractor = a mark for food from checked UK farms
processed = changed from how it grew`,`
When are British strawberries in season?|Early summer|Winter|February|In winter they are flown in or grown under lamps.
What is primary processing?|Wheat into flour|Flour into bread|Bread into toast|The second is secondary processing.
What does 0 on an egg mean?|Organic|Caged|Old|1 is free range, 2 is barn.
Why do some people eat less meat?|Health, animals or the planet|It is illegal|It is blue|You can mix beans in.
Which has the most fibre?|Wholemeal bread|White bread|Rice cakes|It keeps the whole grain.`),
d('Textiles: colour and print','Tie it, dip it, block it.','thread',`
is a way to put pattern on cloth|tie-dye, block print, screen print, batik|Some are thousands of years old.
is a natural dye|onion skins, turmeric, indigo, beetroot|A mordant helps it to stay.`,`
mordant = helps dye to stay in cloth
resist = stops dye from getting in
screen print = ink pushed through a mesh
shibori = Japanese tie-dye
repeat pattern = the same shape again and again
applique = sew one cloth onto another
sublimation = heat turns ink to gas and into cloth`,`
Why does tie-dye have white rings?|The string keeps the dye out|It is bleach|It is old|That is a resist.
Which fibre takes natural dye well?|Cotton or wool|Nylon rope|Plastic|Plant and animal fibres soak it up.
What do you wear with dye?|Gloves and an apron|Your best shirt|A hat|It stains skin, too.
In screen printing, what do you use for each colour?|A new screen|A new shirt|A new table|Line them up well.
What is appliqué?|A cloth shape sewn on top|A kind of apple|A zip|Bondaweb can hold it first.`),
d('Textiles: make a hoodie pocket or hat','Pin, tack, stitch, press.','sewing-needle',`
is a way to close clothes|a zip, a button, a press stud, a hook and loop tape|Choose one that suits the user.
is a part of a sewing machine|the foot, the bobbin, the needle, the pedal|Thread it with the power off.`,`
seam allowance = the extra cloth past the stitch line
overlocker = stops edges from fraying
interfacing = makes cloth stiffer
dart = a fold that gives shape
bias = across the grain, where cloth stretches
notch = a mark that helps you to line up pieces
selvedge = the edge of cloth that does not fray`,`
How wide is a normal seam allowance?|1.5 cm|15 cm|1 mm|Too little and it pulls apart.
Which stitch suits stretchy cloth?|Zigzag|Straight|None|It can stretch and not snap.
Why do you press a seam?|It lies flat and looks neat|To burn it|To dye it|Press it open.
Your thread is in a nest underneath. What do you check?|The top threading|The light|The chair|Take it out and start again.
Which way should the grain line go?|Along the length of the cloth|Across|Any way|Or your trousers will twist.`),
d('New fibres','Clothes that think.','running-shirt',`
is a smart or modern textile|a shirt that senses your heart, thread that conducts, cloth that changes colour|It reacts or does a new job.
is a natural fibre|silk, linen, wool, cotton|It comes from a plant or an animal.`,`
Gore-Tex = keeps rain out but lets sweat out
Kevlar = strong enough to stop a bullet
microfibre = very thin thread
thermochromic = changes colour with heat
conductive thread = carries electricity
geotextile = cloth used under roads
blend = two fibres mixed`,`
Who invented Kevlar?|Stephanie Kwolek|James Dyson|Coco Chanel|It is five times as strong as steel of the same weight.
How does Gore-Tex work?|Its holes let vapour out but not rain in|It is thick|It is magic|Holes are far smaller than a drop.
Why mix polyester with cotton?|It dries fast and creases less|It is heavy|It smells|You get the best of both.
What is bad about washing fleece?|It lets out tiny plastic fibres|It shrinks to nothing|It glows|A wash bag can catch them.
What was Velcro inspired by?|Burrs on a dog|A fish|A spider|George de Mestral looked under a microscope.`),
d('Winter make: gift and wrapping','Net, tab, fold, glue.','wrapped-gift',`
is a kind of card fold or join|a tab, a slot, a tuck, a lock|Some need no glue.
is on a package by law|weight, what is in it, who made it|You have a right to know.`,`
net = a flat shape that folds into a box
tessellate = fit together with no gaps
die cutter = stamps out card shapes
crease = a line that is pressed, not cut
corrugated = with a wavy layer inside
logo = a sign for a brand
barcode = read by a laser at the till`,`
Why tessellate nets on a sheet?|To waste less card|To look nice|To confuse|It saves money and trees.
What does the wavy layer do?|Makes it stiff but light|Makes it pretty|Holds glue|Triangles again!
Which line on a net means fold?|A dashed line|A solid line|A red cross|Solid means cut.
Which wrap can you recycle?|Plain paper|Glitter paper|Foil film|If it scrunches and stays, it is paper.
What makes someone pick up a box?|Colour, shape and a clear name|A long text|No name|You have a few seconds.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: electronics, mechanisms, materials ---- */
d('Electronics: soldering','Hot tip, bright joint.','electric-plug',`
is a component|a resistor, a capacitor, an LED, a transistor|Each does one job in a circuit.
is a rule for soldering|goggles on, iron back in its stand, a fan for the fumes, never touch the tip|It is about 350 °C.`,`
solder = soft metal that melts to join parts
PCB = the board with copper tracks
resistor = limits the current
capacitor = stores a little charge
LED = a light that only works one way round
transistor = an electronic switch
dry joint = a bad one that does not conduct`,`
What should a good joint look like?|A shiny little volcano|A grey ball|A spike|Heat the pad and the leg, then add solder.
Your LED does not light. What do you check first?|That it is the right way round|The weather|The colour|The long leg goes to plus.
Why does an LED need a resistor?|Too much current would burn it out|To make it blue|For looks|Work it out with Ohm’s law.
What do the coloured bands on a resistor show?|Its value|Its age|Its brand|Brown, black, red means 1,000 ohms.
What do you do for a burn?|Cool running water for 20 minutes|Ice|Butter|Tell your teacher.`),
d('Input, process, output','Sense it, think, do it.','control-knobs',`
is an input part|a light sensor, a push switch, a thermistor, a microphone|It tells the circuit something.
is an output part|a buzzer, a motor, a lamp, a speaker|It does something.`,`
system = parts that work together
thermistor = changes with heat
LDR = changes with light
microcontroller = a tiny computer on a chip
feedback loop = the output changes the input
PIR sensor = spots a warm body that moves
subsystem = one part of a bigger system`,`
In a street lamp, what is the input?|A light sensor|The bulb|The pole|The dark turns it on.
What is the process part of a night light?|The chip that decides|The LED|The battery|If it is dark, then light up.
What is feedback in a heating system?|It turns off when it is warm enough|It hums|It is loud|It keeps checking.
Why use a microcontroller?|You can change what it does with code|It is heavy|It is old|A micro:bit has one.
What makes a kettle switch off?|Steam bends a metal strip|A timer|A person|Two metals swell by different amounts.`),
d('Mechanisms: gears and cams','Turn it into something else.','gear',`
is a kind of motion|rotary, linear, oscillating, reciprocating|A machine can swap one for another.
is a cam shape|pear, snail, eccentric, heart|The shape decides how the follower moves.`,`
gear ratio = teeth on the driven ÷ teeth on the driver
cam = a shaped wheel that pushes a follower
follower = rides on a cam
idler gear = keeps two gears turning the same way
crank = an arm that turns
reciprocating = up and down, again and again
oscillating = swings to and fro`,`
A 10-tooth gear drives a 40-tooth gear. What is the ratio?|4:1|1:4|50:1|40 ÷ 10. It goes slower but stronger.
The driver turns 100 times a minute with that ratio. How fast is the driven gear?|25 times a minute|400|60|100 ÷ 4.
Which way does the next gear turn?|The other way|The same way|It does not|Add an idler to fix it.
What does a snail cam do?|Lifts slowly, then drops|Stays still|Spins|It only works one way round.
What kind of motion does a swing have?|Oscillating|Linear|Rotary|It goes to and fro.`),
d('Make an automaton','A toy with a secret below.','carousel-horse',`
is a part of an automaton|a cam, a follower, a crank handle, a box frame|Turn it and it comes alive.
is a problem to fix|the follower slips off, the rod rubs, the box wobbles|Test it before you glue it.`,`
automaton = a toy that moves by hidden parts
shaft = the rod that turns
friction drive = one disc rubs and turns another
guide = keeps a rod straight
jig = holds parts so that each is the same
tolerance = how far off it may be
dowel = a round wooden rod`,`
Your bird should bob up twice for each turn. Which cam?|One with two bumps|A round one|None|Count the bumps.
How do you make a figure spin and lift?|Set the follower off centre|Glue it|Use tape|The cam rubs one side as it lifts.
What does a jig do?|Helps you to drill the same place each time|Dances|Cuts|It saves time and mistakes.
A hole must be 6 mm ± 0.2. Is 6.3 OK?|No|Yes|Only in wood|6.2 is the most.
Why put wax on the shaft?|To cut friction|To make it stick|To smell nice|A candle will do.`),
d('Plastics: shape them','Heat it, push it, hold it.','beverage-box',`
can be melted and used again|acrylic, polythene, PET, polystyrene|It is a thermoplastic.
cannot be melted again|epoxy resin, melamine, Bakelite|It is a thermoset.`,`
thermoplastic = softens each time it is heated
thermoset = sets hard for ever
vacuum forming = sucks hot plastic over a mould
line bending = heats one strip and folds it
injection moulding = squirts plastic into a mould
draft angle = sloped sides so that it comes off the mould
polymer = the proper name for a plastic`,`
How is a yoghurt pot made?|Vacuum forming or moulding|Carving|Sewing|It takes seconds.
How are LEGO bricks made?|Injection moulding|By hand|3D printing|To within a hair’s width.
Your shape is stuck on the mould. Why?|No draft angle|Too cold outside|Wrong colour|Sides should slope a bit.
Which plastic is a drinks bottle?|PET, number 1|PVC, number 3|PS, number 6|It is easy to recycle.
Why are pan handles made from a thermoset?|They do not melt|They are cheap|They bend|Heat will not soften them.`),
d('Metals: cast and cut','Pour it, file it, shine it.','key',`
is ferrous: it has iron in it|mild steel, cast iron, stainless steel|Most rust, and most stick to a magnet.
is non-ferrous|aluminium, copper, brass, pewter|It does not rust.`,`
casting = pouring melted metal into a mould
pewter = melts at a low heat, so it suits school
hacksaw = has fine teeth for metal
swarf = the bits cut off by a drill
anneal = heat metal to make it soft again
weld = melt two edges into one
brass = copper with zinc`,`
What can you make a pewter mould from?|MDF|Paper|Ice|Cut it by laser or by hand.
Which file stroke cuts?|The push|The pull|Both|Lift it on the way back.
What do you wear to drill metal?|Goggles, apron, hair tied back|A scarf|Gloves near the drill|Loose things get caught.
Why add zinc to copper?|Brass is harder and looks like gold|To make it soft|To make it rust|Trumpets are brass.
Which is used for a plane’s body?|Aluminium alloy|Lead|Cast iron|It is light and strong.`),
d('CAD: draw it in 3D','Extrude, revolve, fillet.','triangular-ruler',`
is a tool in 3D CAD|extrude, revolve, fillet, mirror|It turns a flat sketch into a solid.
is good about CAD|easy to change, easy to send, you can test it on screen|One click makes a copy.`,`
CAD = drawing with a computer
CAM = making with a computer
extrude = pull a flat shape into 3D
fillet = a rounded edge
render = make it look real
tolerance fit = a small gap so that parts slide
assembly = parts put together on screen`,`
How do you draw a vase in CAD?|Revolve half its outline|Extrude a square|Type vase|Spin it round a line.
Why round off an edge?|It is safer and stronger|To use more plastic|It is quicker|Sharp corners crack.
A peg is 10 mm. How big is the hole in a 3D print?|About 10.3 mm|10 mm|9 mm|Leave a little gap.
What does a laser cutter need?|A flat vector drawing|A photo|A 3D scan|Red lines cut and black ones engrave, in many schools.
What is a digital twin?|A copy on screen of a real thing|A brother|A fake|Engineers test on it first.`),
d('Laser cutters and robots','Made to the tenth of a millimetre.','robot',`
is computer-aided making|a laser cutter, a CNC router, a 3D printer|It follows a file.
is good about CAM|very exact, works all night, each one is the same|But it costs a lot to buy.`,`
CNC = a computer controls the tool
router = a spinning cutter
subtractive = cuts material away
additive = builds up layer by layer
G-code = tells the machine where to move
batch production = making a set number
one-off = making just one`,`
Is 3D printing additive or subtractive?|Additive|Subtractive|Neither|A laser cutter takes away.
How would you make 50 key rings for a fair?|In a batch|One-off by hand|In a giant factory|Cut many from one sheet.
What must you never laser cut?|PVC|Plywood|Card|It gives off poison gas.
Who watches the laser cutter?|Someone, all the time|No one|A cat|A small flame can start.
Which is made one-off?|A wedding dress|A pencil|A tin can|It fits just one person.`),
d('Forces in structures','Push, pull, twist, bend.','bridge-at-night',`
is a force on a structure|tension, compression, torsion, shear|Each needs a different answer.
makes a structure stronger|triangles, wider feet, folds, struts|Shape beats weight.`,`
tension = pulling apart
compression = squashing
torsion = twisting
shear = sliding past, like scissors
strut = resists squashing
tie = resists pulling
truss = a frame made of triangles`,`
What force is in the cables of a hanging bridge?|Tension|Compression|Torsion|The towers are squashed.
Why is an egg so hard to crush end to end?|The arch spreads the load|It is thick|It is full|Try it over a sink!
Which shape does not bend out of shape?|A triangle|A square|A pentagon|Add a diagonal to a square.
What killed the Tacoma Narrows Bridge?|Wind made it twist|A ship|A lorry|It fell in 1940, four months after it opened.
Where does an I-beam have most metal?|At the top and bottom|In the middle|Evenly|That is where it is pushed and pulled most.`),
d('Bridge challenge','One newton per gram.','motorway',`
is a type of bridge|beam, arch, suspension, cable-stayed|Pick one for the gap and the load.
is a famous bridge|the Golden Gate, the Forth Bridge, the Millau Viaduct|Look for the triangles and cables.`,`
span = the gap a bridge crosses
load = the weight on it
dead load = the weight of the bridge itself
live load = cars, people and wind
abutment = holds up each end
pier = a leg in the middle
efficiency ratio = load held ÷ weight of the bridge`,`
Your 20 g bridge holds 5,000 g. How many times its weight?|250|25|100|5,000 ÷ 20.
Which type is best for the longest gap?|Suspension|Beam|Arch|The longest is over 2 km.
Your beam sags in the middle. What helps?|Make it deeper|Make it longer|Paint it|A plank on its edge is far stiffer.
How do you test fairly?|Same gap, same way to load it|Any gap|One each day|Add weight slowly.
What do you do when it breaks?|Look where it broke and make that part stronger|Cry|Start again the same|Film it in slow motion.`),
d('Sustainable design','Think of the end at the start.','recycling-symbol',`
is one of the 6 Rs|rethink, repair, reduce, refuse|Reuse and recycle are the others.
is good for the planet|parts that screw off, wood from managed forests, less packaging|Design out the waste.`,`
life cycle = from raw material to rubbish or reuse
carbon footprint = the gases caused by making and using it
planned obsolescence = made to break or go out of date
circular economy = nothing is waste
FSC = wood from forests that are looked after
biodegradable = rots away
upcycling = old into better`,`
Which R comes first?|Refuse or rethink|Recycle|Repair|Do we need it at all?
Why is a phone with a glued battery bad?|You cannot swap it|It is heavy|It is ugly|New EU rules want batteries you can change.
What does FSC on wood mean?|The forest is looked after|It is soft|It is cheap|Look for the tick tree.
Which cup is best?|One that you use for years|A paper one each day|Foam|A paper cup has plastic in it.
What is a repair café?|People help you to mend things for free|A shop for cars|A pub|The first was in Amsterdam.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term: designers, the big project ---- */
d('Famous designers','Stand on their shoulders.','light-bulb',`
is a designer or engineer|James Dyson, Charles and Ray Eames, Dieter Rams, Zaha Hadid|They looked at old problems with new eyes.
is a design classic|the Anglepoise lamp, the Tube map, the Mini|People still love it after 50 years or more.`,`
Dieter Rams = “less, but better”
Harry Beck = drew the Tube map
Alec Issigonis = designed the Mini
Margaret Calvert = drew Britain’s road signs
Philippe Starck = made a lemon squeezer like a spider
Ray Eames = made bent plywood chairs with Charles
iconic = known by everyone`,`
Who drew the children on the school sign?|Margaret Calvert|Banksy|The Queen|The girl was based on herself.
What did Harry Beck base his map on?|An electrical circuit|A spider|A river|He was paid about five guineas.
What did Apple learn from Dieter Rams?|Simple and clear|Big and loud|Red and gold|Compare his radio with an iPod.
Why was the Mini so clever?|The engine sat sideways|It had 3 wheels|It could swim|It left 80% of the floor for people and bags.
What makes a design a classic?|It works, looks right and lasts|It is old|It costs a lot|Would you change anything?`),
d('Design through time','Every style answers the one before.','hourglass-done',`
is a design movement|Art Deco, Arts and Crafts, Memphis, Art Nouveau|Each has its own look.
is a clue to Art Deco|zigzags, sunbursts, gold and black|Think of 1920s cinemas.`,`
Arts and Crafts = hand-made and honest, led by William Morris
Art Nouveau = flowing plant lines about 1900
Art Deco = glamour and sharp shapes in the 1920s
Memphis = crazy colours in the 1980s
De Stijl = red, blue, yellow and black lines
streamlining = smooth curves that look fast
retro = looks like the past`,`
Which movement is the Chrysler Building?|Art Deco|Memphis|Arts and Crafts|Look at the sunburst top.
What did the Paris Metro signs use?|Art Nouveau curves|Neon|Plain boxes|Hector Guimard drew them.
What was Morris angry about?|Badly made factory goods|Trees|Colour|He wanted useful and beautiful things.
Which came last?|Memphis|Art Nouveau|Art Deco|It began in Milan in 1981.
Why study old styles?|To borrow ideas for now|For dates only|To copy them|Mix two and see.`),
d('Help for everybody','Good for one, great for all.','wheelchair-symbol',`
is an inclusive design|a ramp, subtitles, big buttons, a kerb that dips|Everyone ends up using it.
is an aid for one need|a hearing aid, a prosthetic arm, a white cane|It gives someone more freedom.`,`
inclusive design = works for as many people as it can
assistive technology = helps a disabled person to do a task
Braille = dots that you read by touch
prosthesis = a made body part
barrier = something that stops you
adaptable = can be changed to fit
social model = the world disables people, not their bodies`,`
Who else uses a dropped kerb?|People with buggies and suitcases|No one|Birds|It is called the curb-cut effect.
Who invented Braille?|Louis Braille, at 15|Helen Keller|James Watt|It came from an army code for the night.
What do 3D printers do for children who need a hand?|Make cheap ones that grow with them|Nothing|Draw one|Some look like Iron Man’s.
Can you test a tool for one hand?|Yes, tape your fingers and try|No|Only in a lab|Ask a real user, too.
How should a sign look for all?|Big, clear, with a picture|Tiny|In red and green|Some people cannot tell red from green.`),
d('Food product design','Invent a snack.','sandwich',`
is a way to test food|a star chart, a blind taste, a ranking test|Use numbers, not just “nice”.
is a word for texture|crunchy, creamy, chewy, crumbly|Be exact.`,`
sensory analysis = testing with your senses
star profile = a chart with a spoke for each quality
target group = who will buy it
shelf life = how long it lasts
fortified = with vitamins added
traffic light label = red, amber and green for fat, sugar and salt
prototype dish = a first try of a recipe`,`
Why drink water between tastes?|To clean your mouth|You are thirsty|It adds salt|So one taste does not spoil the next.
Your star chart gives crunch 2 out of 5. What do you do?|Add seeds or toast it|Add water|Stop|Change one thing, then test again.
What does a red light on a label mean?|High in fat, sugar or salt|Hot|Stop, poison|Have it less often.
A bar costs 40p to make and sells at £1. What is the profit?|60p|40p|£1.40|100 − 40.
How do you stop people from being swayed by a brand?|Hide the name|Shout it|Tell them the price|It is a blind test.`),
d('Biomimicry two: nature’s best ideas','3.8 billion years of testing.','spider-web',`
is a design copied from nature|sharkskin swimsuits, burr fasteners, a train nose like a kingfisher|Nature had already solved it.
is a pattern found in nature|a spiral, a honeycomb, a branch|It saves material or packs well.`,`
biomimicry = copying nature’s ideas
hexagon = the six-sided shape in a honeycomb
lotus effect = water rolls off and takes dirt away
termite mound = stays cool with air tunnels
gecko tape = sticks with tiny hairs
Fibonacci = the numbers in a sunflower
generative design = a computer grows a shape`,`
Which building in Harare copies a termite mound?|The Eastgate Centre|The Shard|Big Ben|It needs far less air conditioning.
Why do bees use hexagons?|No gaps and the least wax|They like six|By luck|Square and triangle walls need more.
How did a kingfisher help a train?|It stopped the boom from tunnels|It drove it|It gave it colour|The Shinkansen got quicker, too.
What stays clean like a lotus leaf?|Some paint and glass|A sponge|A sock|Rain does the work.
What would you ask nature?|How does it stay warm, stick or fold?|What is your name?|Nothing|Then look closely.`),
d('Big project: the brief','A gadget for a real person.','clipboard',`
is in a good specification|its size, its cost, who it is for, how safe it is|You can test each point.
is too vague to test|it should be nice, it should be good, people should like it|How would you measure it?`,`
specification = a list of what it must do
constraint = something that limits you
research plan = what you need to find out
product analysis = taking a close look at what is on sale
ACCESS FM = a list of things to think about
gap in the market = something that no one sells yet
Gantt chart = a plan of who does what and when`,`
What does the C in ACCESS FM stand for first?|Cost|Cake|Card|Aesthetics, cost, customer, environment, size, safety, function, materials.
Which can you test?|It must hold a 200 g phone|It must be cool|It must be fun|Put a phone on it.
What comes before drawing?|Finding out about the user|Sanding|Painting|Know the problem.
What does a Gantt chart have across the top?|Time|Money|Names|Bars show each job.
Your budget is £3. What is this?|A constraint|A material|A joint|Limits can make you clever.`),
d('Big project: ideas','Ten bad ideas can hide a good one.','thought-balloon',`
helps you to have more ideas|brainstorming, SCAMPER, mixing two things, swapping books|Go for lots, not for best.
kills ideas|that will never work, we always do it this way, that is silly|Judge later.`,`
brainstorm = say every idea, with no judging
SCAMPER = swap, combine, adapt and more
design fixation = getting stuck on one idea
crazy eights = eight ideas in eight minutes
concept = the main idea of a design
morphological chart = mix and match parts
peer feedback = what your classmates say`,`
What does the C in SCAMPER mean?|Combine|Cut|Colour|A pen with a torch, say.
How long is crazy eights?|Eight minutes|Eight hours|Eight days|One minute for each box.
You love your first idea. What do you do?|Draw five more anyway|Stop there|Glue it|That is how you beat fixation.
How do you pick the best?|Score each one against the specification|Toss a coin|Ask who is loudest|Then join the best bits.
What do you say about a friend’s idea?|Yes, and...|No, but...|Rubbish|Build on it.`),
d('Big project: plan and make','Right order, right tool.','hammer-and-wrench',`
is in a plan for making|the steps in order, tools, time, safety, checks|Someone else could follow it.
is a check on quality|measure it, does it slide, is it smooth|Do it at every step.`,`
cutting list = every part with its size
quality control = checking as you go
flowchart for making = steps with checks and loops
risk assessment = what could go wrong and how to stop it
template = a shape to draw round
wastage = material you throw away
assembly order = what goes together first`,`
You need 6 parts of 12 cm from 80 cm. Will it do?|Yes, with 8 cm left|No|Just, with 0 left|6 × 12 is 72. Leave some for saw cuts.
What do you do before you glue?|A dry run|Paint it|Go home|Then you know that it fits.
Someone is by the belt sander with a tie on. What do you say?|Tuck it in|Nice tie|Nothing|It could be pulled in.
A part is 2 mm too long. What now?|Sand it down|Start again|Ignore it|Too long is better than too short.
When do you fill in your diary?|As you go, with photos|At the end|Never|You forget fast.`),
d('Big project: test and judge','What would version two be?','check-box-with-check',`
is a good way to test|let the user try it, load it till it breaks, drop it, check each point|Write down what you find.
is a weak way to judge|I like it, my mum likes it, it looks OK|Go back to the specification.`,`
evaluation = how well it meets the specification
user trial = a real person uses it
modification = a change to make it better
destructive test = test it till it breaks
objective = based on facts
third-party feedback = from someone not in your team
commercially viable = could make money`,`
Your stand falls with a big phone. What do you write?|It falls with phones over 200 g, so widen the base|It is bad|It is fine|Say the fault and the fix.
Which is objective?|It held 1.2 kg|It is pretty|I am proud|You can measure it.
How do you test a night light?|Use it in the dark for a week|Look at it once|Weigh it|Test it as it will be used.
Who is the best judge?|The person it was made for|You|Your cat|Watch, then ask.
What does every good product have?|A next version|No faults|A gold edge|Even phones get updates.`),
d('Sell it','A great idea needs a story.','shopping-bags',`
is one of the 4 Ps of marketing|product, price, place, promotion|Get all four right.
is a way to protect your idea|a patent, a trade mark, a registered design|So others cannot copy it.`,`
marketing = letting people know and want it
unique selling point = what makes it different
break-even = when you have earned back your costs
crowdfunding = many people pay a little up front
trade mark = a name or sign that you own
pitch = a short talk to win support
prototype cost = what the first one cost`,`
It costs £4 to make and you sell at £10. How many to earn back £60?|10|6|15|£6 profit each, and 60 ÷ 6.
What is a good pitch?|The problem, the answer, why you|A long list|A song|Keep it under two minutes.
Your pen is the same as ten others. What is missing?|A unique selling point|A cap|A box|Ask: why buy yours?
Which protects how an invention works?|A patent|A trade mark|A logo|It lasts up to 20 years.
Where would you sell a skate tool?|At skate shops and online|At a bank|In a library|Go where your users are.`),
d('Engineers who changed the world','Problem solvers, all of them.','satellite',`
is an engineer|Emily Roebling, Ove Arup, Fazlur Khan, Roma Agrawal|They made big things stand up.
is a branch of engineering|civil, electrical, chemical, aerospace|There is one for you.`,`
civil engineer = builds bridges, roads and dams
Emily Roebling = finished the Brooklyn Bridge
Fazlur Khan = found how to build very tall towers
Roma Agrawal = worked on the Shard
Mae Jemison = an engineer, a doctor and an astronaut
aerospace = planes and spacecraft
renewable engineer = works on clean power`,`
Why did Emily Roebling take over?|Her husband was too ill|She won a race|It was her idea|She learned maths and steel to do it.
What did Fazlur Khan invent?|The tube frame for skyscrapers|The lift|Glass|The outside walls take the wind.
What does an engineer do all day?|Solves problems with a team|Fixes cars only|Wears a hat|It is drawing, testing and talking.
How deep are the Shard’s piles?|Over 50 m|1 m|5 m|The core went up as the hole went down.
What do you need to be one?|Curiosity, maths and teamwork|To be a boy|Big muscles|Only about 1 in 6 are women. We need more.`),
d('Big D&T quiz','Ready for Year 9?','trophy',`
is a hardwood|oak, beech, mahogany|It comes from trees that lose their leaves.
is a softwood|pine, spruce, cedar|It comes from trees with cones.`,`
manufacture = make in a factory
aesthetics = how something looks
function = what it is for
durability = how long it lasts
prototype means = a first full version
material properties = how a material behaves
tolerances = how exact it must be`,`
What does a cam follower do?|Moves up and down as the cam turns|Spins|Cuts|The shape of the cam decides.
How hot should cooked meat be inside?|75 °C|25 °C|100 °C|Hold it there for 30 seconds.
Which plastic can be melted again?|A thermoplastic|A thermoset|Bakelite|Think of acrylic.
Which force squashes?|Compression|Tension|Torsion|Struts resist it.
What helps dye to stay?|A mordant|A zip|A seam|Alum is one.
What is the last step of the design process?|There is none, you go round again|Painting|Selling|That is iteration.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].dt.days=1;
}
