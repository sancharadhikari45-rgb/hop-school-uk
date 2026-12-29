/* YEAR 10 COMPUTING, ART AND DESIGN & TECHNOLOGY (ages 14 to 15). 39 weeks each, one lesson a week.
   Computing: GCSE programming, algorithms, systems, data and networks. Art: the GCSE portfolio. D&T: materials, food science, mechanisms and a design challenge.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',10), {wk:a,back:ab}=KIT.weeks('art',10), {wk:d,back:db}=KIT.weeks('dt',10);
COURSE[10]=COURSE[10]||{};
COURSE[10].computing=[
/* ---- autumn term: programs and algorithms ---- */
c('Python for GCSE','Sequence, selection, iteration.','snake',`
is selection|if, elif, else|The program picks a path.
is iteration|for, while, a loop inside a loop|The program goes round again.`,`
sequence = steps done one after another
selection = choosing which code to run
iteration = doing code again and again
constant = a value that never changes as the program runs
nested = one thing inside another of the same kind
condition = something that is true or false
concatenation = joining strings end to end`,`
for i in range(3): print(i). What is printed?|0, 1, 2|1, 2, 3|0, 1, 2, 3|It starts at 0 and stops before 3.
What does range(2, 10, 3) give?|2, 5, 8|2, 3, 10|2, 5, 8, 11|Start, stop, step.
What does not (5 > 3) give?|False|True|5|5 > 3 is True, and not flips it.
Which sign checks if two things are equal?|==|=|:=|One = puts a value in.
A loop of 4 is inside a loop of 5. How many times does the inner code run?|20|9|45|5 × 4.`),
c('Strings: cut and change','Count from zero.','thread',`
changes how a string looks|upper(), lower(), replace(), strip()|You get a new string back.
tells you about a string|len(), find(), isdigit(), count()|You get a number, or True or False.`,`
string = text in quotes
index = the place number, starting from 0
slice = a piece cut out of a string or a list
substring = a string inside another string
method = a function that belongs to a thing, after a dot
ASCII = a code that gives each letter a number
escape character = a backslash code, such as the one for a new line`,`
s = "planet". What is s[0]?|p|l|t|The first letter is number 0.
s = "planet". What is s[1:4]?|lan|plan|lane|It stops before 4.
s = "planet". What is s[-1]?|t|p|e|Minus one is the last.
What does len("GCSE 1") give?|6|5|4|The space counts too.
What does ord("A") give?|65|1|97|And chr(65) gives A. Small a is 97.`),
c('Keep asking until it is right','Never trust the user.','warning',`
is a way to validate input|a range check, a length check, a presence check, a format check|The computer checks if it makes sense.
is a way to verify input|typing a password twice, reading it back to the user|It checks that you typed what you meant.`,`
validation = checking that data makes sense
verification = checking that data was typed in right
authentication = checking who a person is
presence check = has something been typed in?
range check = is it between two limits?
sanitise = clean up what a user types
defensive design = planning for what users may do wrong`,`
Age must be 11 to 18. Which test is right?|age >= 11 and age <= 18|age >= 11 or age <= 18|age > 11 and age < 18|With or, every number would pass!
Which loop fits: ask until the answer is good?|A while loop|A for loop|No loop|You do not know how many goes it will take.
Does validation prove that data is true?|No|Yes|Only for names|Age 15 may be sensible, and still be a lie.
Which check fits a postcode?|A format check|A range check|A coin check|It must follow a pattern of letters and numbers.
What does try and except do?|Catches an error so that the program does not crash|Tries twice|Deletes errors|Give the user a kind message.`),
c('Borrowed code: libraries','Do not build what is already built.','books',`
is in Python’s random library|randint(), choice(), shuffle()|They make chance happen.
is in Python’s math library|sqrt(), floor(), pi|They do harder sums.`,`
library = a set of ready-made code
import = bring a library into your program
module = one file of code that others can use
pseudo-random = looks random, but comes from a sum
seed = the number that starts off a random list
documentation = the notes that say how code works
open source = code that anyone may read and change`,`
What can random.randint(1, 6) give?|1 to 6, both included|1 to 5|0 to 6|It is a fair dice.
What does random.choice(names) do?|Picks one item from the list|Sorts the list|Empties the list|Great for a prize draw.
What does math.ceil(4.1) give?|5|4|4.5|Ceil is up to the ceiling. Floor is down.
Why use a library?|It is tested, and it saves time|It is longer|It is a rule|Thousands of people have used it.
What does time.sleep(2) do?|Waits for 2 seconds|Sleeps at 2 o’clock|Stops for good|The time library has it.`),
c('Procedures, functions and scope','Small parts that you can trust.','gear',`
is a good reason to use subprograms|easier to test, easier to read, less repeated code, a team can share the work|Break it into parts.
is a bad habit|global variables everywhere, one-letter names, no comments|Others will not thank you.`,`
subprogram = a named part of a program
procedure = a subprogram that does a job and gives nothing back
function = a subprogram that gives a value back
parameter = a name in the brackets that waits for a value
argument = the value that you pass in
local variable = one that lives only inside its subprogram
structured programming = building with subprograms that have clear ways in and out`,`
What is the difference between a function and a procedure?|A function returns a value|A procedure is faster|A function has no name|In Python both begin with def.
def area(w, h=2): return w * h. What is area(5)?|10|5|An error|h is 2 unless you say so.
x = 1 at the top. A function has x = 5 inside. What is x after it runs?|1|5|6|The one inside is local.
What does print(max(3, 9, 4)) show?|9|3|16|max hands back the biggest.
Where should most variables live?|Inside the subprogram that uses them|At the top|In a file|Then nothing else can change them by mistake.`),
c('Records and grids','Rows of facts.','card-index',`
is an array that could be 2D|a noughts and crosses board, marks for each pupil in each test|You need a row and a column.
is a record|one pupil’s name with age and house, one book’s title with author and price|Its fields can be of different types.`,`
array = a list of a fixed size with one data type
record = a group of fields about one thing
field = one fact in a record
element = one item in an array
two-dimensional = with rows and columns
dictionary = pairs of keys and values
append = add on to the end`,`
g = [[1, 2], [3, 4], [5, 6]]. What is g[1][0]?|3|2|1|Row 1 is [3, 4].
g = [[1, 2], [3, 4], [5, 6]]. What is len(g)?|3|6|2|It counts the rows.
How do you visit each cell in a grid?|One loop inside another|One if|No loop|The outer one goes down the rows.
pupil = {"name": "Asha", "age": 15}. What is pupil["age"]?|15|"age"|1|Look it up by its key.
What does list.pop() do?|Takes off the last item|Adds an item|Sorts|It gives you that item as well.`),
c('Files that remember','Open, use, close.','floppy-disk',`
is a file mode in Python|"r", "w", "a"|Read, write, append.
is a common file type for data|CSV, JSON, TXT|Other programs can read them as well.`,`
text file = a file of plain letters
CSV = a file with commas between the values
append mode = adds to the end and keeps what was there
overwrite = replace what was there
file handle = the name your program uses for an open file
newline = the hidden mark at the end of a line
delimiter = the mark that splits up values`,`
What does open("f.txt", "w") do to an old file?|Wipes it|Adds to it|Reads it|Use "a" to add.
Why close a file?|To save it fully and let others use it|To hide it|To shrink it|Using with does it for you.
What does "a,b,c".split(",") give?|A list of 3 items|One string|3|It cuts at each comma.
What does strip() help with here?|It cuts off the newline|It adds a line|It deletes the file|Lines read from a file end with a hidden mark.
Which mode keeps your old high scores?|"a"|"w"|"r"|"r" only lets you look.`),
c('Pseudocode and trace tables','Be the computer.','memo',`
is used in a trace table|a column for each variable, a new row when a value changes, a column for output|You follow each step by hand.
is true of pseudocode|it is not a real language, it uses plain words, any coder can read it|It is for people, not computers.`,`
pseudocode = code-like steps written for people
trace table = a table that shows each variable at each step
dry run = working through code by hand
infinite loop = a loop that never ends
flowchart = boxes and arrows that show an algorithm
DIV = whole number division
MOD = what is left over`,`
x = 1. Repeat 3 times: x = x * 2. What is x?|8|6|7|2, 4, 8.
t = 0. For i = 1 to 4: t = t + i. What is t?|10|4|24|1 + 2 + 3 + 4.
What is 23 MOD 7?|2|3|16|7 × 3 = 21, and 2 are left.
What is 23 DIV 7?|3|2|3.3|Only the whole part.
Which flowchart shape is a decision?|A diamond|A rectangle|An oval|Two arrows come out of it: yes and no.`),
c('Sorting: insertion and merge','Take one, slide it in.','playground-slide',`
is true of insertion sort|it builds up a sorted part, it is like sorting cards in your hand, it is good for short lists|It takes one item at a time.
is true of merge sort|it splits the list into single items, it joins pairs in order, it needs more memory|It is fast for long lists.`,`
bubble sort = swap neighbours until nothing moves
insertion sort = slide each new item into its place
merge sort = split up, then join in order
pass = one trip through the list
divide and conquer = split a problem into small ones
in place = with no extra memory
swap = change two items round`,`
Insertion sort: 5, 2, 8, 1. What does it look like after 2 is put in place?|2, 5, 8, 1|1, 2, 5, 8|5, 2, 1, 8|2 slides in front of 5.
Merge 2, 7 with 3, 5. What do you get?|2, 3, 5, 7|2, 7, 3, 5|3, 5, 2, 7|Always take the smaller front one.
How does bubble sort know that it has finished?|A pass with no swaps|It runs out of time|It asks|So a sorted list needs just one pass.
Which one is best for a million names?|Merge sort|Bubble sort|Guess sort|Bubble sort could take a million times a million steps.
How many splits does a list of 8 need to reach single items?|3 rounds|8 rounds|4 rounds|8, 4, 2, 1.`),
c('Which algorithm is best?','Count the steps, not the seconds.','stopwatch',`
needs a sorted list|a binary search, finding a word fast in a paper dictionary|You look at the middle and throw half away.
works on any list|a linear search, adding up all the numbers, finding the biggest number|You look at each item in turn.`,`
efficiency = how much time and memory something needs
linear search = look at each item in turn
binary search = look in the middle and throw half away
worst case = the most steps it could need
abstraction = leaving out what does not matter
decomposition = breaking a problem into parts
algorithm = clear steps that solve a problem`,`
Binary search in 1,000 items. What is the most looks needed?|10|500|1,000|Halve 1,000 ten times and you have 1.
Linear search in 1,000 items. What is the worst case?|1,000 looks|10 looks|500 looks|It could be the very last one.
List: 3, 6, 9, 12, 15, 18, 21. Binary search for 18. What do you look at first?|12|3|18|It is the middle one.
And what do you look at next?|18|15|21|The middle of 15, 18, 21.
The Tube map is not to scale. What is that called?|Abstraction|Iteration|Encryption|It keeps only what you need.`),
c('Break it before they do','Normal, boundary, wrong.','bug',`
is normal test data for ages 11 to 18|12, 14, 16|It is well inside the limits.
is boundary test data for ages 11 to 18|11, 18|It is right on the edge.
is erroneous test data for ages 11 to 18|"cat", a blank|It is the wrong type.`,`
syntax error = breaking the rules of the language
logic error = it runs, but the answer is wrong
runtime error = it crashes as it runs
iterative testing = testing as you build
final testing = testing the whole thing at the end
test plan = a table of what you will test and what should happen
maintainable = easy for others to change later`,`
print("Hi" has what error?|Syntax|Logic|None|A bracket is needed.
The average uses + where it needs ÷. What error?|Logic|Syntax|Runtime|It runs, and it lies.
Which column is a must in a test plan?|Expected result|Favourite colour|Your age|How else will you know if it worked?
Which data often finds the most bugs?|Boundary data|Easy data|No data|Is it < or <=?
What makes code easy to maintain?|Good names, comments, indents, subprograms|Short names|One long line|You will read it more than you write it.`),
c('Stacks and queues','Last in, first out. First in, first out.','pancakes',`
works like a stack|undo in a word processor, a pile of plates, the back button|The last one in is the first one out.
works like a queue|jobs for a printer, a line at the canteen, songs up next|The first one in is the first one out.`,`
stack = last in, first out
queue = first in, first out
push = put on top of a stack
pop = take off the top of a stack
enqueue = join the back of a queue
pointer = a number that says where the top or front is
overflow = trying to add to something that is full`,`
Push A, push B, pop, push C. What is on top?|C|A|B|B has gone. A is under C.
Join A, join B, leave, join C. Who is at the front?|B|A|C|A went first.
Which one would you use for undo?|A stack|A queue|A loop|You want the last thing you did.
What happens if you pop an empty stack?|Underflow|Overflow|It fills up|Check that it is not empty first.
Which Python method pushes on to a list?|append()|pop()|sort()|pop() takes it off.`),
c('Shortest path','How does the map app know?','world-map',`
can be drawn as a graph|a rail network, friends online, web pages with links|There are dots with lines between them.
is not a graph of dots and lines|a pie chart, a single number|It does not show links.`,`
graph = dots joined by lines
node = a dot in a graph
edge = a line that joins two dots
weight = the cost or length of an edge
Dijkstra = the man whose method finds the shortest path
route = a way from one node to another
heuristic = a clever guess that saves time`,`
A to B is 4, B to C is 3, A to C is 9. What is the shortest way from A to C?|7, through B|9, direct|16|4 + 3 is less than 9.
What do the weights on a map graph stand for?|Distance or time|Colour|People|The app may change them if there is traffic.
Which node does Dijkstra’s method visit next?|The nearest one not yet done|The last one|Any one|So it never needs to go back.
Where else are shortest paths used?|Sending data across the internet|Baking|Drawing|Routers do it all day.
How did Dijkstra say he thought of it?|In 20 minutes at a café|In a dream|In prison|It was in Amsterdam in 1956.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: systems, data, networks ---- */
c('Inside the CPU','PC, MAR, MDR, ACC.','brain',`
is a register|the program counter, the MAR, the MDR, the accumulator|It holds one thing for an instant.
is not inside the CPU|the hard disk, the RAM, the screen|These parts are outside.`,`
program counter = holds the address of the next instruction
MAR = holds the address to look at in memory
MDR = holds what was fetched or will be stored
accumulator = holds the results of sums
ALU = does sums and logic
control unit = tells the other parts what to do
von Neumann = the idea that programs and data share one memory`,`
What are the three steps, again and again?|Fetch, decode, execute|Read, write, sleep|In, out, off|Billions of times a second.
What happens to the program counter in each cycle?|It goes up by one|It goes to zero|It stops|So it points to the next instruction.
Which part would work out 7 > 3?|The ALU|The MAR|The bus|L is for logic.
What does a bus do?|Carries signals between parts|Stores files|Cools the chip|There are three: address, data and control.
Who was the idea of one shared memory named after?|John von Neumann|Alan Turing|Bill Gates|He wrote it up in 1945.`),
c('What makes a computer fast?','Clock, cores, cache.','rocket',`
makes a CPU faster|a higher clock speed, more cores, more cache|These do more work each second.
makes a computer feel slower|too little RAM, a dusty fan, 60 open tabs|The CPU has to wait or slow down.`,`
clock speed = how many cycles happen in a second
core = one full processor inside the chip
cache = small, very fast memory in the CPU
gigahertz = a billion cycles a second
overclock = run a chip faster than it was made for
virtual memory = disk space used when RAM is full
bottleneck = the slow part that holds up the rest`,`
How many cycles a second is 3.5 GHz?|3.5 billion|3.5 million|3,500|Giga means a billion.
Is a 4-core chip always 4 times faster?|No, some work cannot be split|Yes|Only at night|One program may use just one core.
What does cache hold?|What the CPU uses again and again|Old photos|Passwords only|It saves a trip to RAM.
Why is virtual memory slow?|A disk is much slower than RAM|It is not real|It is far away|Buy more RAM!
Which is the fastest?|A register|RAM|A hard disk|Then cache, RAM, SSD, disk.`),
c('Tiny computers everywhere','One job, done well.','control-knobs',`
is an embedded system|a washing machine, a pacemaker, traffic lights, a car’s air bag|There is a small computer inside with one job.
is a general computer|a laptop, a desktop, a phone|It can run nearly any program.`,`
embedded system = a small computer inside a bigger thing
firmware = the program built into a device
sensor = something that measures the world
actuator = something that moves or acts
real-time = with an answer right now
microcontroller = CPU, memory and pins on one chip
dedicated = made for just one job`,`
Why are embedded systems cheap?|They do one job with few parts|They are old|They are big|Millions of each are made.
Why must an air bag be real-time?|Late is no use|It is noisy|It is blue|It has about 30 thousandths of a second.
What holds the program in a microwave?|ROM or flash|A CD|The cloud|You do not need to change it often.
Which one is an actuator?|A motor|A thermometer|A light sensor|Sensors go in, actuators go out.
How many computers may a new car have?|Over 50|1|None|Brakes, lights, locks, music, engine...`),
c('Hex and binary sums','Four bits, one hex digit.','input-numbers',`
is the same as 15|1111 in binary, F in hexadecimal|8 + 4 + 2 + 1 = 15.
is the same as 16|10000 in binary, 10 in hexadecimal|It is one more than 15.`,`
hexadecimal = counting in sixteens, with 0 to 9 and A to F
nibble = 4 bits
byte = 8 bits
bit = a single 0 or 1
overflow error = when the answer needs more bits than you have
binary shift = moving all of the bits left or right
most significant bit = the one on the left, worth the most`,`
What is 1010 1100 in hex?|AC|CA|1012|1010 is A and 1100 is C.
What is 2F in ordinary numbers?|47|215|17|2 × 16 + 15.
What is 0101 + 0011 in binary?|1000|0110|0112|5 + 3 = 8.
What is the biggest number in 8 bits?|255|256|128|There are 256 numbers, but the first is 0.
Shift 00010100 two places to the right. What is it worth now?|5|10|80|20 ÷ 4 = 5.`),
c('Below zero in binary','Flip the bits, add one.','minus',`
is negative in 8-bit two’s complement|11111111, 10000000, 11110000|The first bit is 1.
is positive in 8-bit two’s complement|01111111, 00000001, 00110011|The first bit is 0.`,`
two’s complement = a way to write negative numbers in binary
sign bit = the first bit, which shows plus or minus
unsigned = with no negative numbers
signed = with positive and negative numbers
range = from the smallest to the largest
real number = a number with a decimal point
integer = a whole number`,`
How do you turn 5 into −5?|Flip each bit, then add 1|Add a dash|Flip one bit|00000101, 11111010, 11111011.
What is 11111111 in two’s complement?|−1|255|−127|−128 + 127.
What is the first bit worth in 8-bit two’s complement?|−128|128|1|It is the only negative one.
What is the range of 8-bit two’s complement?|−128 to 127|−255 to 255|0 to 255|There are still 256 numbers.
How does a computer take away?|It adds the negative|It guesses|It cannot|So one circuit can do both jobs.`),
c('Squash it: compression','Run lengths and trees.','compass',`
is lossy|JPEG, MP3, most video online|Some detail is thrown away for good.
is lossless|PNG, ZIP, run-length encoding|You can get every bit back.`,`
compression = making a file smaller
lossy = throwing some data away
lossless = keeping every bit
run-length encoding = write how many, then what
Huffman coding = short codes for common letters
bit rate = how many bits are used for each second of sound
metadata = data about data`,`
What is AAAAABBB in run-length code?|5A 3B|A5B3AB|8AB|Five A and three B.
When does run-length encoding fail?|When few things repeat|When it is long|With numbers|ABAB would get longer!
In Huffman coding, which letter gets the shortest code?|The most common|The first in the alphabet|The longest|E is short, Z is long.
Which one would you never use for a program file?|Lossy|Lossless|ZIP|One wrong bit could break it.
An image is 100 × 50 pixels with 8 bits each. How many bytes is it?|5,000|40,000|150|100 × 50 × 8 ÷ 8.`),
c('Networks: the layers','Each layer trusts the one below.','globe-with-meridians',`
is a protocol for the web|HTTP, HTTPS|They carry web pages.
is a protocol for email|SMTP, IMAP, POP|One sends. The others collect.`,`
protocol = a set of rules for sending data
TCP = splits data into packets and checks that they all arrive
IP = gives packets an address and sends them on
MAC address = the fixed number of a network card
IP address = the number that a device has on a network
router = joins networks and passes packets on
switch = sends data to just the right device on a LAN`,`
How many layers are in the TCP/IP model?|4|7|2|Application, transport, internet, link.
Which layer does TCP live in?|Transport|Application|Link|IP is in the internet layer, just below.
Why use layers?|Each part can change without breaking the rest|To keep warm|To slow it|Wi-Fi can replace a cable, and the web still works.
What does DNS do?|Turns a name into an IP address|Sends mail|Blocks viruses|It is like the phone book of the web.
Two packets arrive in the wrong order. What happens?|TCP puts them back in order|The page breaks|They are lost|Each packet has a number.`),
c('Attack and defend','Think like a thief. Act like a guard.','shield',`
is an attack|phishing, brute force, SQL injection, denial of service|Someone wants to get in or shut it down.
is a defence|a firewall, encryption, two-step login, a penetration test|It helps to keep them out.`,`
phishing = fake messages that fish for your details
brute force = trying every password
SQL injection = typing code into a box to trick a database
denial of service = flooding a site so that no one can use it
penetration testing = being paid to try to break in
firewall = checks what comes in and goes out
social engineering = tricking people, not machines`,`
Which password is the strongest?|four-random-long-words|P@ss1|12345678|Length beats clever swaps.
What stops SQL injection?|Never putting raw input in a query|A longer cable|A new screen|Clean it, or use parameters.
What does two-step login add?|Something you have, on top of what you know|A second name|A joke|A stolen password is no use on its own.
What is a white-hat hacker?|One who breaks in with permission to help|A chef|A spy|They tell you before the bad ones find it.
What should you do with an update that asks to restart?|Let it run soon|Turn it off for ever|Delete it|It may fix a hole that thieves know about.`),
c('SQL: ask better questions','SELECT, FROM, WHERE, ORDER BY.','card-file-box',`
is an SQL word|SELECT, WHERE, INSERT, UPDATE, DELETE|These talk to a database.
is part of a table|a record, a field, a primary key|These make up the data.`,`
primary key = a field that is different for every record
foreign key = a primary key used in another table
query = a question for a database
wildcard = a sign that means anything
redundancy = the same data kept twice
ORDER BY = puts the results in order
relational database = tables that are linked`,`
SELECT name FROM pupils WHERE age > 14. Who is shown?|The names of those over 14|All pupils|Everyone aged 14|Only the name field is shown.
What does SELECT * mean?|Show every field|Show the stars|Multiply|The star is a wildcard.
What does ORDER BY score DESC do?|Highest score first|Lowest score first|Deletes scores|DESC is going down.
Two tables share pupilID. What can you do?|Join them|Nothing|Eat them|It is the key in one and the foreign key in the other.
DELETE FROM pupils with no WHERE. What happens?|Every record goes|One goes|None go|Always write the WHERE first!`),
c('Logic circuits','Gates joined to gates.','electric-plug',`
gives 1|1 AND 1, 0 OR 1, NOT 0|Check the truth table.
gives 0|1 AND 0, 0 OR 0, NOT 1|Check the truth table.`,`
truth table = every input with its output
AND gate = 1 only if both are 1
OR gate = 1 if at least one is 1
NOT gate = turns 1 to 0 and 0 to 1
Boolean = true or false
expression = letters and signs that stand for a circuit
transistor = a tiny switch on a chip`,`
How many rows are in a truth table with 3 inputs?|8|6|3|2 × 2 × 2.
P = (A AND B) OR C. A = 1, B = 0, C = 1. What is P?|1|0|2|C is 1, so the OR is 1.
P = NOT (A OR B). A = 0, B = 0. What is P?|1|0|2|0 OR 0 is 0, and NOT makes it 1.
An alarm rings if it is on AND (a door OR a window opens). It is off, and a door opens. Does it ring?|No|Yes|Maybe|AND needs both.
About how many transistors are on a modern chip?|Billions|Hundreds|Ten|They are far smaller than a germ.`),
c('From your code to 1s and 0s','Translate it all, or line by line.','input-latin-letters',`
is true of a compiler|it translates the whole program first, it makes a file you can run, it shows all errors at the end|The program then runs fast.
is true of an interpreter|it runs one line at a time, it stops at the first error, it is needed every time you run|It is good while you are writing.`,`
high-level language = one that is close to English
low-level language = one that is close to the machine
machine code = the 1s and 0s that a CPU runs
assembly language = short words that stand for machine code
compiler = translates a whole program in one go
interpreter = translates and runs a line at a time
IDE = a program with tools to help you write code`,`
Which one is a high-level language?|Python|Machine code|Assembly|So are Java, C# and JavaScript.
Why would anyone use a low-level language?|For full control and speed|It is easy|It is short|Think of tiny devices.
What does an assembler do?|Turns assembly into machine code|Builds a PC|Finds viruses|One short word becomes one instruction.
Which tool in an IDE stops the code at a line you pick?|A breakpoint|A theme|A font|Then you can look at each variable.
Why might a firm sell only compiled code?|No one can easily read or copy it|It is prettier|It is slower|The source stays secret.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term: society, the web, a project ---- */
c('The cloud and virtual machines','It is just someone else’s computer.','cloud',`
is a good point about the cloud|use it from anywhere, someone else backs it up, pay for what you use|You need no big machine of your own.
is a risk of the cloud|no internet means no files, others hold your data, the price can go up|You depend on someone else.`,`
cloud = storage and programs on machines far away
server = a computer that gives things to others
client = a computer that asks a server
virtual machine = a computer made of software
data centre = a building full of servers
hosting = keeping a website on a server
peer-to-peer = a network where all are equal`,`
Why do data centres need so much water?|To cool the servers|To wash cables|To drink|Some are built in cold places instead.
In client-server, who holds the files?|The server|The client|The cable|It can also check passwords for all.
What can a virtual machine let you do?|Run one system inside another|Fly|Save paper|It is a safe place to test things.
What does PAN stand for?|Personal area network|Public air net|Phone and net|Your watch and phone share one.
What decides how fast a home network feels?|Bandwidth and how many share it|The colour|The time|Walls get in the way of Wi-Fi too.`),
c('AI that makes things','It predicts what comes next.','robot',`
is a good use of AI|spotting illness on scans, turning speech into text, finding faults in machines|It helps people to do more.
is a bad use of AI|fake videos of real people, cheating in homework, spying on a crowd|It harms trust.`,`
generative AI = a program that makes new text, pictures or sound
training data = the examples that a model learns from
prompt = what you type to ask an AI
hallucination = when an AI makes up a fact
bias = being unfair to a group
neural network = layers of simple sums joined up like brain cells
deepfake = a fake video or voice that looks real`,`
How does a chatbot write?|It predicts likely words, one after another|It knows all|A person types|That is why it can be wrong with great confidence.
What should you do with a fact from an AI?|Check it somewhere else|Trust it|Print it|Look for a source you can name.
Why can an AI be biased?|Its training data was|It is angry|It is new|If it learns from unfair data, it will be unfair.
Who should answer for a harm that an AI does?|People: the makers and the users|No one|The AI|A machine cannot be sorry.
What is a good school use?|Ask it to quiz you|Ask it to write your essay|Ask it for the exam|You learn when you think.`),
c('Law, ethics and the planet','Can we? May we? Should we?','judge',`
is a UK law about computers|the Computer Misuse Act, the Data Protection Act, the Copyright, Designs and Patents Act|You can be fined or go to prison.
is an ethical question, not a law|is it kind to read a friend’s phone, should kids under 10 have a phone|People may disagree.`,`
Computer Misuse Act = the 1990 law against hacking
Data Protection Act = the law on how your data is kept
copyright = the maker’s right to say who may copy
ethical = to do with right and wrong
e-waste = old machines that are thrown away
digital divide = the gap between those with and without tech
proprietary = owned by a firm and not free to copy`,`
You guess a friend’s password and log in. Is it legal?|No|Yes|If you do not look|It is unauthorised access, even as a joke.
What can you ask a firm for under data law?|A copy of what it holds on you|Free money|Its code|You can ask it to fix mistakes too.
Why is e-waste a problem?|It holds poison and also gold|It is light|It smells nice|Mend it, sell it, or recycle it.
What does a Creative Commons licence do?|Lets others use work, with rules|Bans all use|Sells it|Say who made it.
What is the greenest phone?|The one you already have|The newest|The biggest|Most of its carbon comes from making it.`),
c('The web that reacts','HTML, CSS, and a bit of JavaScript.','laptop',`
is an HTML tag|form, input, button, img|It builds the page.
is a CSS property|margin, padding, font-size, display|It styles the page.`,`
JavaScript = the language that makes pages react
event = something that happens, such as a click
form = a part of a page where a user types
responsive = fits every screen size
semantic tag = a tag that says what a part is for
alt text = words that describe an image
DOM = the tree of parts that a script can change`,`
Which tag is a link?|a|link-to|url|The a is for anchor.
Where should you check what a user types?|In the page and on the server|Only in the page|Nowhere|A clever user can skip the page.
What does onclick wait for?|A click|A key|A second|It is an event.
Why use nav, main and footer?|They help screen readers and search engines|They are longer|They are red|They have meaning.
What does display: flex help with?|Putting things in rows and columns|Bending the screen|Colours|It fits them to the space.`),
c('Talking to other programs','Ask nicely, in JSON.','speech-balloon',`
could come from an API|today’s weather, a map, a bus time, a song title|Another program sends it to you.
is a part of JSON|a key in quotes, a list in square brackets, a pair with a colon|It is just text with a tidy shape.`,`
API = a way for one program to ask another for something
JSON = a tidy way to write data as text
request = a message that asks for something
response = the answer that comes back
status code = a number that says how a request went
API key = a secret that says who is asking
rate limit = how many times you may ask`,`
What does status 404 mean?|Not found|All fine|Go away|200 means that all is well.
What must you never put in public code?|Your API key|Comments|Loops|Someone else could use it, and you would pay.
{"temp": 21}. What is the value?|21|temp|"temp"|The key is temp.
Your request fails. What should your program do?|Tell the user and try again later|Crash|Ask 1,000 times|Plan for no internet.
What does the S in HTTPS mean?|Secure|Slow|Site|It is encrypted on the way.`),
c('Code in a team','Small saves with good notes.','busts-in-silhouette',`
is a good commit message|Fix score bug on level 2, Add sound to jump|It says what and why.
is a poor commit message|stuff, asdf, final final 2|No one will know what it did.`,`
version control = keeping every past copy of your code
commit = one saved step with a note
branch = a copy where you can try things
merge = join a branch back in
conflict = when two people change the same line
repository = the place where a project lives
code review = a friend reads your code before it goes in`,`
Who wrote Git?|Linus Torvalds|Bill Gates|Ada Lovelace|He made it in 2005 for Linux.
Why work on a branch?|The main copy stays safe|To climb|To go faster|If it fails, just drop it.
What does agile mean for a team?|Short steps, and show the user often|No plan|Be bendy|A sprint is often two weeks.
What is a good time to commit?|When one small thing works|Once a year|When it is broken|Then you can always go back.
What is pair programming?|Two people, one screen|Two screens|Two languages|One types, one thinks ahead.`),
c('Can everyone use it?','Try it with your eyes shut.','ear-with-hearing-aid',`
helps a person who cannot see well|a screen reader, big text, strong contrast|Colour alone is not enough.
helps a person who cannot hear well|captions, a light that flashes, a transcript|Sound alone is not enough.`,`
accessibility = making things that everyone can use
contrast = how different two colours are
screen reader = a program that reads the page out
usability = how easy something is to use
user interface = what you see and touch
captions = words on a video
prototype = a rough version to try out`,`
How many men are colour-blind, about?|1 in 12|1 in 1,000|Half|Do not use red and green alone.
Which is the best button label?|Send your order|Click|Here|Say what it does.
How big should a touch target be?|About as big as a fingertip|One pixel|The whole screen|Not everyone has steady hands.
Who should test your app?|People who are not like you|Only you|No one|Watch them. Do not help!
What does a wireframe show?|Where things go, with no colours|The code|The price|It is quick to change.`),
c('Computers that changed the world','From a loom to your pocket.','abacus',`
was a person who built the early computer age|Alan Turing, Ada Lovelace, Grace Hopper, Tommy Flowers|Each of them had a big new idea.
was an early machine|Colossus, ENIAC, the Harvard Mark I|They filled whole rooms.`,`
Turing test = can a machine pass as a person?
Colossus = the code-breaking computer at Bletchley Park
punched card = a card with holes that stored data
mainframe = a huge computer for a whole company
Moore’s law = twice as many transistors about every two years
valve = a glass tube that early computers used as a switch
quantum computer = a machine that uses the odd rules of tiny things`,`
Who wrote the first program for a machine?|Ada Lovelace|Steve Jobs|Alan Turing|It was in 1843, for a machine that was never finished.
Who gave us the word bug, some say, after finding a moth?|Grace Hopper’s team|Turing|Tim Berners-Lee|It was in 1947. The word was in use before, in fact.
Who made the World Wide Web?|Tim Berners-Lee|Bill Gates|Elon Musk|He gave it away for free.
What did Tommy Flowers use to build Colossus?|1,500 or more valves|Wood|Chips|He was an engineer at the Post Office.
What did Katherine Johnson work out?|Paths for NASA’s space flights|The weather|Tax|John Glenn asked for her to check the machine.`),
c('Project: understand the problem','Who is it for? What must it do?','clipboard',`
is a success criterion that you can test|loads in 3 seconds, saves the top 5 scores, works with one hand|You can say yes or no.
is too vague to test|is really good, looks nice, is fun for all|How would you prove it?`,`
stakeholder = a person who will use it or cares about it
success criteria = what it must do to be a success
scope = what you will and will not do
requirement = something that it needs
research = finding out before you build
feasible = able to be done
milestone = a point on the way`,`
What do you do first?|Talk to the user|Write code|Pick a font|Build what they need, not what you like.
Which question gets a useful answer?|What annoys you about it now?|Do you like apps?|Is it good?|Open questions tell you more.
You have 10 hours. What do you do with 20 ideas?|Pick the few that matter most|Do all|Do none|Must, should, could, won’t.
What is a Gantt chart for?|Planning time|Scores|Drawing|Bars show when each job starts and ends.
Why look at other apps?|To see what works and what does not|To copy the code|To waste time|Say what you will do better.`),
c('Project: build it in small steps','Get one thing working. Then the next.','construction',`
is a sensible first version|one level with one enemy, a quiz with three questions|It is small, and it works.
is too much for a first version|a whole online world, 200 levels|You would never finish.`,`
iteration = one round of build, test and fix
module = one part that can be tested on its own
stub = a fake part that you will fill in later
refactor = tidy code without changing what it does
debug = find and fix faults
backup = a copy in case the first is lost
log = a diary of what you did`,`
Nothing works. What do you check first?|The last thing you changed|The first line|The mouse|It worked before that.
What does a print line help you see?|The value of a variable as it runs|The price|The time only|It is the oldest debug trick.
Your code works, but it is messy. What now?|Refactor and test again|Leave it|Start again|Future you will be glad.
Where should your backup be?|Somewhere else, such as the cloud|In the same folder|On paper|One spilled drink must not end it.
What proof should you keep as you go?|Screenshots and notes|Nothing|Only the end|Show how it grew.`),
c('Project: judge it','Did it do what we promised?','balance-scale',`
is good evidence|a test table, a user’s own words, a time you measured|Others can check it.
is weak evidence|my mum likes it, I think it is great, it feels fast|There is nothing to check.`,`
evaluation = judging how well it did
evidence = proof
limitation = something that it cannot do
user feedback = what people who tried it said
robust = hard to break
maintenance = looking after it later
next steps = what you would do with more time`,`
A test failed. Should you write it down?|Yes, and say what you did|No|Hide it|Honest notes win marks.
Which is the best comment?|Loads in 2 s, so it meets target 1|It is good|I tried hard|Link to the success criteria.
What is a fair way to ask users?|The same task for each one|Ask only friends|Tell them the answer|Then you can compare.
Two users got lost on page 2. What do you do?|Change page 2|Blame them|Delete page 3|If two did, more will.
What makes a good demo?|Show it solve the user’s problem|Read all the code|Say sorry|Start with the best bit.`),
c('Computing mock quiz','Ready for Year 11?','trophy',`
is a unit bigger than a megabyte|a gigabyte, a terabyte, a petabyte|Each one is 1,000 times the one before.
is a unit smaller than a megabyte|a bit, a nibble, a kilobyte|They are for small things.`,`
primary storage = memory that the CPU uses directly
secondary storage = where files stay with the power off
sample rate = how many times a second sound is measured
colour depth = how many bits each pixel has
operating system = the software that runs the machine
utility software = tools that look after the computer
topology = the shape of a network`,`
What is RAM like?|Volatile: it forgets when the power goes|It never forgets|It is a disk|ROM keeps what it has.
How many colours can 3 bits give?|8|3|6|2 × 2 × 2.
Which storage has no moving parts?|SSD|Hard disk|DVD|So it is quick and tough.
In a star network, one cable breaks. What happens?|Only that device is cut off|All stop|Nothing|If the switch breaks, all stop.
Which is an exam word that wants reasons?|Explain|State|Name|State wants just a fact.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].computing.days=1;
COURSE[10].art=[
/* ---- autumn term: start a portfolio, natural forms ---- */
a('Your GCSE portfolio','Look, try, record, make.','file-folder',`
is a way to record ideas|a sketch, a photo you took, a note in the margin|This is about looking hard.
is a way to try things out|a test strip of paint, a small model, three versions of one idea|This is about playing with materials.`,`
portfolio = all of the work that you hand in
sketchbook = the book where you think and test
annotate = write short notes next to your work
refine = make an idea better, bit by bit
media = the stuff that you make art with
personal response = your own idea, not a copy
annotation = a short note that says why`,`
What do the four parts of GCSE art mark?|Develop, refine, record, present|Neat, fast, big, bright|Draw, draw, draw, draw|They count the same.
What is a good note?|I used charcoal, as it smudges like fog|I like it|This is a tree|Say why.
What should you do with a page that went wrong?|Keep it and say what you learned|Rip it out|Hide it|It shows how you grew.
How much of the GCSE is the portfolio?|60%|10%|100%|The other 40% is a set task.
What makes a portfolio strong?|You can see one idea lead to the next|It is very thick|It is all neat|Tell the story.`),
a('Draw what is there','Look twice, draw once.','eyes',`
helps you to draw what you see|measuring with a pencil at arm’s length, looking at the gaps, squinting|Trust your eyes, not your memory.
gets in the way|drawing from memory, rushing, rubbing out each line|Slow down.`,`
observation = looking very closely
negative space = the shape of the gaps
proportion = how big one part is next to another
contour = an outline that follows a form
blind drawing = drawing without looking at the paper
sight-size = drawing something as big as you see it
viewpoint = where you look from`,`
What does squinting help you to see?|The big lights and darks|Tiny detail|Colour names|Detail blurs away.
Why turn a photo upside down to draw it?|You see shapes, not a thing you know|It is fun|To save paper|The brain stops guessing.
What do you draw first?|The big shapes|The eyelashes|Your name|Detail comes last.
What are gesture drawings good for?|Movement and energy|Tiny detail|Maps|They may take 30 seconds.
Who drew hundreds of studies of hands and water?|Leonardo da Vinci|Andy Warhol|Banksy|He filled thousands of pages.`),
a('Ink, charcoal, chalk','Every tool has a voice.','black-nib',`
is a dry medium|charcoal, chalk, graphite, conté|You do not need water.
is a wet medium|ink, watercolour, gouache|You need water or a brush.`,`
cross-hatching = lines that cross to make dark areas
stippling = making tone with dots
wash = thin, watery ink or paint
fixative = a spray that stops charcoal smudging
putty rubber = a soft rubber that lifts out light
mark-making = all the ways to leave a trace
bleed = when ink spreads into wet paper`,`
How do you make light in a charcoal drawing?|Lift it out with a putty rubber|Add white glue|Wait|You draw with the rubber.
What makes an ink wash paler?|More water|More ink|Heat|Test it first.
What did Van Gogh use to draw with for his lively dots and dashes?|A reed pen|A biro|A spray can|He cut it himself.
What does rough paper do to charcoal?|Shows the grain|Hides it|Melts it|It is called tooth.
Who drew strong charcoal pictures of war and grief in Germany?|Käthe Kollwitz|Monet|Lowry|She lost a son in World War I.`),
a('Natural forms','A shell has a better idea than you do.','spiral-shell',`
is a natural form|a seed pod, a shell, a bone, a feather|Nature made it.
is not a natural form|a teacup, a key, a brick|People made it.`,`
organic = with curves like a living thing
geometric = with straight lines and simple shapes
symmetry = the same on both sides
cross section = what you see when you cut through
macro = very close up
botanical = to do with plants
specimen = one example to study`,`
Who drew sea life with amazing symmetry in 1904?|Ernst Haeckel|Picasso|Hockney|His book is called Art Forms in Nature.
Who photographed plants so close that they look like iron gates?|Karl Blossfeldt|Ansel Adams|Man Ray|He was a sculptor who made his own camera.
Whose giant flowers fill the whole canvas?|Georgia O’Keeffe|Frida Kahlo|Tracey Emin|Nobody sees a flower, really, she said.
Why cut a pepper in half to draw it?|To find new shapes inside|To eat it|To make it neat|Cut it both ways.
What is a good way to start?|Collect, photograph, draw, zoom in|Buy a frame|Paint it all|Bring in a pocket full of finds.`),
a('Watercolour','Leave the paper white.','droplet',`
is a watercolour technique|wet on wet, a flat wash, lifting out, masking fluid|Water does half the work.
is an oil or acrylic technique|impasto, scraping with a palette knife|The paint is thick.`,`
transparent = you can see through it
glaze = a thin layer of colour over a dry one
wet on wet = paint on damp paper, so it spreads
granulation = when bits of colour settle in the paper
stretching = wetting and taping paper so that it stays flat
masking fluid = rubber that keeps paper white
gouache = thick, chalky watercolour`,`
Where does white come from in watercolour?|The paper|White paint|Milk|Plan your lights first.
Which order works best?|Light to dark|Dark to light|Any|You cannot take dark away.
What happens if you paint on a wet layer?|The colours run|It cracks|Nothing|Wait for it to dry if you want a sharp edge.
Which British artist is famous for watercolour skies?|J. M. W. Turner|Henry Moore|Barbara Hepworth|He left thousands of them.
What does salt do on a wet wash?|Makes star shapes|Burns it|Dries it in a second|It soaks up the water.`),
a('Acrylic and skin','There is no such thing as skin colour.','artist-palette',`
helps you to mix a skin tone|yellow, red, a touch of blue, white or brown|Every face has all three primaries.
is a poor way to mix a skin tone|one tube called flesh, only pink, black for the shadows|Real skin is full of colours.`,`
undertone = the colour that glows from below
warm colour = red, orange or yellow
cool colour = blue, green or violet
complementary = across from each other on the colour wheel
underpainting = a first layer in one colour
medium = something you mix with paint to change it
opaque = you cannot see through it`,`
How do you darken skin without black?|Add blue, green or violet|Add white|Add water|Black can look dead.
Who paints Black figures with a deep, rich black?|Kerry James Marshall|Vermeer|Klimt|He asks why museums left them out.
What does acrylic do that oil does not?|Dries in minutes|Stays wet for weeks|Smells of fish|Keep a spray of water near you.
Why start on a coloured ground?|White is hard to judge against|It is cheaper|To hide lines|Try a warm brown.
Who made a series of colour cards from thousands of real skin tones?|Angélica Dass|Monet|Banksy|Her project is called Humanæ.`),
a('Matisse: painting with scissors','When he could not stand, he cut.','scissors',`
is true of Matisse’s cut-outs|bright painted paper, simple shapes, made late in his life|He worked from his bed and a chair.
is true of a Cubist collage|bits of newspaper, brown and grey, made around 1912|Picasso and Braque began it.`,`
collage = a picture made from stuck-down bits
cut-out = a shape cut from painted paper
positive shape = the thing itself
composition = how the parts are placed
harmony = colours or shapes that sit well together
simplify = leave out what you do not need
papier collé = the French name for stuck paper`,`
What is Matisse’s huge spiral made from?|Painted squares of paper|Clay|Glass|It is called The Snail, from 1953.
Why did he use scissors?|He was ill and could not paint standing|He lost his brush|They were cheap|He called it drawing with scissors.
What are his blue figures called?|Blue Nudes|Blue Boys|Blue Moon|He cut each one in moments, after long thought.
How can you try out a composition?|Move the bits before you glue|Glue at once|Shut the book|Take a photo of each try.
Which colours make each other shout?|Opposites, such as orange and blue|Two greys|Two blues|Matisse knew it well.`),
a('Dada and photomontage','Nonsense with a sharp edge.','scissors',`
was a Dada artist|Hannah Höch, Marcel Duchamp, Kurt Schwitters|They mocked a world that had made a war.
was not a Dada artist|Claude Monet, William Morris, J. M. W. Turner|They came earlier.`,`
Dada = art that made fun of a world gone mad
photomontage = a new picture made from cut-up photos
readymade = an everyday thing shown as art
satire = mocking to make a point
juxtaposition = putting two unlike things side by side
absurd = making no sense
Merz = Schwitters’ word for his art from rubbish`,`
Where did Dada begin in 1916?|Zurich|Paris|New York|It was at the Cabaret Voltaire, in the middle of a war.
What did Duchamp show in 1917?|A urinal, called Fountain|A gold crown|A horse|He asked: who says what art is?
Who cut up magazines with a kitchen knife?|Hannah Höch|Frida Kahlo|Bridget Riley|It is in the title of her best-known work.
What does dada mean?|Perhaps a hobby horse in French, or nothing|Art|War|They liked it that no one was sure.
How do you make a face look strange fast?|Swap in eyes of another size|Add a hat|Print it|Scale is powerful.`),
a('Light like a film: Caravaggio','One lamp in a dark room.','candle',`
is typical of Baroque painting|deep shadow, strong light, drama, a frozen moment|It pulls you in.
is typical of Impressionist painting|quick dabs of colour, sun on water, no black|It came more than 200 years later.`,`
chiaroscuro = strong light against dark
tenebrism = a picture that is mostly dark
Baroque = grand, dramatic art of the 1600s
focal point = where the eye goes first
diagonal = a slanting line that adds energy
patron = the person who pays for the art
highlight = the brightest spot`,`
Who used people from the street as saints?|Caravaggio|Raphael|Matisse|You can see their dirty feet.
Which woman painted Judith with great force?|Artemisia Gentileschi|Berthe Morisot|Mary Cassatt|She fought to be paid as well as men.
Which Dutch artist painted himself about 80 times?|Rembrandt|Vermeer|Van Gogh|We watch him grow old.
How can you try this light at home?|One lamp from the side in a dark room|Stand in the sun|Use a flash|Take photos first.
What did Vermeer love?|Light from a window on the left|Night fires|Storms|Look at the milk being poured.`),
a('Goya and the truth of war','I saw this.','crossed-swords',`
was made by Goya|The Third of May 1808, The Disasters of War, Saturn|He painted what others hid.
was made by Picasso|Guernica, Weeping Woman|He was Spanish too, more than a century later.`,`
etching = a print made with acid on a metal plate
aquatint = an etching with soft areas of tone
witness = a person who saw it happen
series = a set of works on one theme
court painter = an artist who works for a king
allegory = a picture with a hidden story
testimony = telling what you saw`,`
Who is lit up in The Third of May 1808?|A man in a white shirt with his arms up|The king|A soldier’s face|The soldiers have no faces at all.
Where did Goya paint his Black Paintings?|On the walls of his house|In a church|On a ship|He never showed them to anyone.
Why did Picasso paint Guernica?|Planes had bombed the town in 1937|For a birthday|He liked horses|It is nearly 8 metres wide.
Why is Guernica in black, white and grey?|Like news photos|He ran out of paint|It was night|It feels cold and shocked.
What can war art do that a photo may not?|Show how it felt|Be cheap|Be small|Both have power.`),
a('Alone in nature: the Romantics','Small person, big sky.','foggy',`
is a word for a Romantic landscape|awe, storm, ruin, mist, mountain|It should make you feel tiny.
is a word for a city scene|neon, traffic, office, crowd|This is another mood.`,`
sublime = so great that it scares and thrills you
Romanticism = art about feelings and wild nature
Rückenfigur = a person seen from behind
atmosphere = the mood in the air of a picture
aerial perspective = far things look paler and bluer
foreground = the part nearest to you
horizon = where the sky meets the land or sea`,`
Who painted a man above a sea of fog?|Caspar David Friedrich|Constable|Degas|We see only his back, so we can be him.
Who painted The Hay Wain?|John Constable|Turner|Friedrich|It is a cart in a river in Suffolk.
How do you make hills look far away?|Paler, bluer, softer|Darker and sharper|Bigger|Air gets in the way.
What did Turner have done in a storm, he said?|Tied himself to a mast|Slept|Swam|It may just be a good story!
Which film-maker’s trick is like this?|A tiny person in a wide shot|A close-up|A cartoon|It says: you are alone.`),
a('Kandinsky: paint a song','Yellow is a trumpet.','musical-score',`
is abstract|a picture with no things in it, coloured shapes that dance, lines on their own|You feel it, rather than name it.
is figurative|a portrait, a bowl of fruit, a horse|You can say what it shows.`,`
abstract = not showing real things
figurative = showing people or things
synaesthesia = when senses mix, such as hearing colours
improvisation = making it up as you go
spontaneous = done without a plan
rhythm = a beat made by repeated shapes
geometric abstraction = art made of simple shapes`,`
What did Kandinsky call many of his works?|Compositions, like music|Numbers only|Songs of rain|He played the cello and the piano.
Which Swedish woman painted abstract works before him?|Hilma af Klint|Käthe Kollwitz|Tove Jansson|She asked that they stay hidden for 20 years.
Who used only straight lines and red, yellow and blue?|Mondrian|Miró|Dalí|He did also use black and white.
Who painted a plain black square in 1915?|Malevich|Rothko|Monet|He hung it in the corner, like a holy picture.
How can you paint a song?|Match line, colour and size to what you hear|Write the words|Draw the band|Try it with your eyes shut.`),
a('Half term show and tell','Pin it up. Step back.','framed-picture',`
is useful feedback|try a darker shadow here, my eye goes to the corner first|You can act on it.
is feedback that does not help|it is nice, it is bad, I could do that|What would you change?`,`
critique = a friendly talk about how work could be better
curate = choose and place work for others
mood board = a page of pictures and colours for an idea
theme = the big idea that links your work
artist statement = a few lines about what you made and why
target = the next thing to work on
layout = how things sit on a page`,`
What should you say first in a critique?|What you see|What you hate|Your mark|Then what it makes you think, then ideas.
How far back should you step?|Three big steps, or look in a mirror|One inch|Out of the door|A mirror shows mistakes at once.
How many artists should you study in depth?|A few, really well|One hundred|None|Go deep, not wide.
A page looks empty. What helps?|Crop, layer or change the scale|A big title|Glitter|Empty space can also be right.
What is your target for next term?|One clear thing that you will practise|Be better|Win|For example: tone in faces.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: the city, print, sculpture, photo ---- */
a('The city: Lowry and Hopper','Crowds, and no one to talk to.','cityscape',`
is typical of L. S. Lowry|thin figures, smoking mills, a white sky|He painted the north of England.
is typical of Edward Hopper|a lit-up window at night, one person alone, long American shadows|He painted loneliness.`,`
urban = to do with towns and cities
industrial = to do with factories
isolation = being cut off from others
figure = a person in a picture
silhouette = a dark shape against light
elevation = the front of a building, drawn flat
vanishing point = where lines seem to meet`,`
What is Hopper’s late-night diner called?|Nighthawks|Night Fever|Moonlight|There is no door that you can see.
What was Lowry’s day job?|Rent collector|Miner|Teacher|He kept it a secret from the art world.
Which five colours did Lowry use?|Black, blue, red, ochre and white|Only pink|All of them|You can do a lot with a little.
How can you show that someone is lonely?|Lots of empty space around them|A big smile|Bright balloons|Space can speak.
Where can you find shapes in a city?|Windows, shadows, signs, roofs|Nowhere|Only in parks|Look up!`),
a('Screen print: Warhol’s factory','One image, a hundred colours.','film-frames',`
is needed for a screen print|a mesh screen, a squeegee, a stencil, ink|You pull the ink through.
is needed for a lino print|a roller, a cutting tool, a block|You press on to raised parts.`,`
screen print = ink pushed through a mesh with a stencil
squeegee = a rubber blade that pulls the ink
stencil = a shape that blocks the ink
registration = lining up each colour
edition = a set of the same print
layer = one colour printed on top of another
mass-produced = made in huge numbers`,`
What did Warhol call his studio?|The Factory|The Shed|The Palace|He said that he wanted to be a machine.
How many soup cans did he first show?|32|1|100|One for each flavour.
Which layer goes down first, as a rule?|The lightest|The black|The gold|The dark outline ties it all up.
Why did he choose famous faces?|They are sold to us like soup|They were friends|They were free|He made us look at fame.
What does 3/20 on a print mean?|It is the third of 20|3 pounds|20 March|The artist signs it in pencil.`),
a('Scratch, dig, wipe: intaglio','The ink hides in the line.','pick',`
is a relief print|lino, wood block, potato|Ink sits on the top.
is an intaglio print|drypoint, etching, engraving|Ink sits down in the scratches.`,`
intaglio = printing from lines cut into a plate
drypoint = scratching a plate with a needle
burr = the rough edge of a scratch that holds ink
plate = the sheet that you print from
press = a machine with a heavy roller
monoprint = a print that you can make only once
ghost print = a faint second print`,`
What do you do after you ink a drypoint plate?|Wipe it until only the lines hold ink|Wash it|Paint it|Use soft cloth in circles.
Why is the paper damp?|It pushes into the lines|To clean it|To colour it|Blot it first.
What do you see round the edge of an intaglio print?|A dent from the plate|A frame|A tear|It is called a plate mark.
Which old master loved etching?|Rembrandt|Leonardo|Giotto|He made about 300 of them.
What cheap plate can you scratch at school?|Plastic or card with a shiny coat|Glass|Gold|An old juice box works!`),
a('Hepworth, Moore and Giacometti','Holes, hills and thin, thin people.','moai',`
is typical of Barbara Hepworth|smooth forms with holes, strings, work made in St Ives|She carved stone and wood.
is typical of Giacometti|figures as thin as sticks, rough bronze, people who seem far away|He made them after World War II.`,`
carving = cutting away to find a form
modelling = building up with soft stuff
casting = pouring into a mould
armature = a frame inside a sculpture
maquette = a small model for a big sculpture
patina = the colour on old metal
void = an empty space that is part of the work`,`
What did Hepworth do in 1931 that felt new?|She put a hole right through a stone|She painted it|She sold it|The space became part of the form.
What did Henry Moore draw in the war?|People asleep in Tube stations|Tanks|Ships|They hid there from the bombs.
What is inside a clay figure to hold it up?|An armature|A battery|Water|Use wire and tape.
Why do Giacometti’s people look alone?|They are thin and far apart|They are blue|They sit|Many felt that way after the war.
How should you look at a sculpture?|Walk all the way round|From the front|From a chair|It changes with each step.`),
a('Found things, new life','Rubbish is a material.','wastebasket',`
turned waste into art|El Anatsui’s bottle-top cloths, Louise Nevelson’s black boxes, Picasso’s bull from a bike|They saw what others threw away.
is a new material that you buy|a tube of oil paint, a block of marble|It has not been used before.`,`
assemblage = a sculpture made from found things
found object = something that was not made to be art
upcycle = turn waste into something better
installation = art that fills a space
scavenge = hunt for useful things
transform = change into something new
texture = how a surface feels`,`
Where is El Anatsui from?|Ghana, and he works in Nigeria|Peru|Wales|Thousands of bottle tops are wired together.
What did Picasso make a bull’s head from?|A bike seat and handlebars|A shoe|A spoon|It was in 1942.
Who hung a crushed shed after it was blown up?|Cornelia Parker|Damien Hirst|Lowry|The army helped her to blow it up.
Why paint everything one colour?|It joins the parts into one thing|It is lazy|To hide glue only|Nevelson used black.
What do found things bring with them?|Their own history|Nothing|Money|Who used it? Why was it thrown out?`),
a('The decisive moment','Wait. Wait. Click!','camera-with-flash',`
was a street photographer|Henri Cartier-Bresson, Vivian Maier, Dorothea Lange|They caught real life.
was a painter|Paul Cézanne, John Constable, Gustav Klimt|They worked with a brush.`,`
decisive moment = the instant when all comes together
documentary = photos that record real life
shutter speed = how long the light comes in
aperture = how wide the hole in the lens is
depth of field = how much of the photo is sharp
ISO = how sensitive the camera is to light
rule of thirds = putting things off the centre`,`
Who worked as a nanny and hid over 100,000 photos?|Vivian Maier|Lee Miller|Annie Leibovitz|They were found by chance in 2007.
Whose photo is Migrant Mother, from 1936?|Dorothea Lange|Man Ray|Martin Parr|It showed the pain of the Great Depression.
How do you blur a moving bike on purpose?|Use a slow shutter|Use a fast one|Shake a lot|Hold still, or follow the bike.
How do you blur the background?|A wide aperture, such as f/2|A tiny hole|Night|A small f number means a big hole.
What should you ask before you use a photo of a person?|Their permission|Their age only|Nothing|Be kind.`),
a('Edit it: layers and masks','Do not break the first copy.','desktop-computer',`
is a tool in photo software|a layer, a mask, the lasso, the clone stamp|It helps you to change an image.
is a tool in a darkroom|an enlarger, a red light, a tray of developer|It is how film was printed.`,`
layer = a clear sheet that you can work on
mask = hides part of a layer without deleting it
resolution = how many dots are in each inch
crop = cut off the edges
opacity = how see-through a layer is
hue = the name of a colour, such as red
saturation = how strong a colour is`,`
Why use a mask and not the eraser?|You can change your mind|It is faster|It is black|Nothing is lost.
What resolution is best for print?|300 dots per inch|30|3|A screen needs far less.
Which file keeps your layers?|PSD|JPG|MP3|A JPG is flat.
What does low saturation look like?|Greyish|Very bright|Red|Zero is black and white.
Is it right to edit a news photo?|Only small fixes, such as brightness|Yes, add people|Yes, any|People must be able to trust it.`),
a('Zines and type','Fold one sheet, make eight pages.','newspaper',`
is a serif letter style|Times, Garamond, Georgia|There are little feet on the letters.
is a sans serif letter style|Helvetica, Arial, Futura|Sans means without.`,`
zine = a small home-made magazine
typography = the art of letters
kerning = the space between two letters
serif = a small foot on a letter
sans serif = with no feet
grid = hidden lines that keep a page tidy
hierarchy = making the main thing look the main thing`,`
Which movement loved cut-up letters?|Punk|Baroque|Romantic|Jamie Reid made the Sex Pistols’ covers.
How many fonts should a page have?|Two, or three at the most|Ten|One for each word|Mix sizes and weights instead.
Which type was made for London’s Underground?|Johnston|Comic Sans|Courier|It is from 1916, and it is still there.
What gives a page room to breathe?|White space|More text|Borders|Do not fill every gap.
Why did people make zines?|To say what big papers would not|To get rich|For homework|A photocopier was all you needed.`),
a('Fashion: Westwood and McQueen','Cut it up, pin it, shock them.','dress',`
was a wild idea in fashion|a dress sprayed on by robots, safety pins on a shirt, 25 cm heels|It makes us look again.
is an everyday need in clothes|pockets, warmth, a good fit|We wear them each day.`,`
silhouette = the outline of an outfit
draping = pinning cloth on a body to design
haute couture = clothes made by hand for one person
collection = a set of clothes shown together
avant-garde = ahead of its time
tartan = a Scottish pattern of crossed lines
mannequin = a model body for clothes`,`
Who brought punk to the shops in the 1970s?|Vivienne Westwood|Coco Chanel|Mary Quant|Her shop was in King’s Road, London.
Whose show used robots to spray a dress in 1999?|Alexander McQueen|Dior|Stella McCartney|He had trained as a tailor.
Who gave women comfy suits and the little black dress?|Coco Chanel|Westwood|Quant|She said that luxury must be comfortable.
What did Westwood say in later life?|Buy less, choose well, make it last|Buy more|Wear fur|She fought for the climate.
How do you draw a fashion figure?|Longer than life, about 9 heads tall|2 heads tall|From the back only|Real people are about 7 or 8.`),
a('Story quilts: Faith Ringgold','Paint, cloth and memory.','thread',`
is an artist who uses cloth|Faith Ringgold, Tracey Emin, Yinka Shonibare|Thread can say as much as paint.
is an artist who uses light|Dan Flavin, James Turrell, Olafur Eliasson|They use lamps, not cloth.`,`
quilt = layers of cloth sewn together
appliqué = sewing shapes on to cloth
patchwork = small bits of cloth joined up
embroidery = drawing with thread
batik = using wax to keep dye off cloth
narrative = telling a story
heritage = what is passed down to us`,`
Who flies over New York in Ringgold’s Tar Beach?|A girl called Cassie|A bird|A queen|The roof is her beach.
Whose cloth does Yinka Shonibare use?|Bright Dutch wax cloth sold in Africa|Silk from Japan|Tartan|It shows how mixed up trade and empire are.
Which medieval work is called a tapestry but is really sewn?|The Bayeux Tapestry|The Mona Lisa|The Hay Wain|It is wool on linen.
Why was sewing not called art for so long?|It was seen as women’s work|It was too hard|It was too big|Many artists now fight that idea.
How did some quilts help people?|They kept family stories|They flew|They were money|The Gee’s Bend quilts now hang in museums.`),
a('Who gets on the wall?','Ask who is not in the room.','gorilla',`
is a question that a critic might ask|who made it, who paid for it, who is left out|Art lives in the world.
is a fact on a label|the date, the size, the materials|It tells you what, not why.`,`
Guerrilla Girls = artists in gorilla masks who fight for fair museums
feminism = the belief that women and men should be equal
gaze = how a picture makes us look at a person
museum = a place that keeps and shows things
representation = who is shown, and how
statistic = a fact in numbers
looted = stolen in a war or by force`,`
What did the Guerrilla Girls ask in 1989?|Do women have to be naked to get into the museum?|Where is the café?|Who is that?|Less than 5% of the modern artists there were women.
What are the Benin Bronzes?|Art that British troops took from Nigeria in 1897|Coins|Modern lamps|Some have now been given back.
Which women did the Royal Academy have when it began in 1768?|Angelica Kauffman and Mary Moser|None|Twenty|The next full member came in 1936.
Who painted herself with a bold look and thorns?|Frida Kahlo|Mona Lisa|Olympia|She owned her own story.
How can you be fair in your own work?|Study artists of many kinds|Pick five men|Copy one|Look past the first page of a search.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term: big names, big ideas, final piece ---- */
a('Paint is flesh: Bacon and Freud','It is not a nice picture. It is a true one.','face-with-diagonal-mouth',`
is typical of Francis Bacon|blurred, screaming faces, bodies in cages, orange backgrounds|He used photos.
is typical of Lucian Freud|thick paint like skin, people who sat for months, hard looks|He worked from life.`,`
distortion = pulling something out of shape
expressive = full of feeling
impasto = very thick paint
sitter = a person who poses
triptych = a picture in three parts
palette knife = a blade for spreading paint
raw = not made pretty`,`
Whose portrait did Freud paint in 2001 at just 24 cm tall?|The Queen’s|The Pope’s|A dog’s|Some loved it, and some hated it.
Which old painting did Bacon turn into screaming popes?|Velázquez’s Pope Innocent X|The Mona Lisa|The Hay Wain|He made about 45 of them.
Who paints huge, strong bodies with thick strokes today?|Jenny Saville|Lowry|Constable|She looks at how we judge women.
What does a triptych let you do?|Show three views at once|Save paint|Fold paper|Altars often had one.
Why distort a face?|To show how it feels inside|You cannot draw|To be quick|A photo shows only the skin.`),
a('Dots for ever: Kusama','I am one dot among millions.','red-circle',`
is a work by Yayoi Kusama|a room of mirrors and lights, a yellow pumpkin with dots, a white room covered in stickers|She turns her fears into art.
is a work by Bridget Riley|black and white waves that seem to move, stripes that hum|It plays with your eyes.`,`
repetition = the same thing again and again
infinity = with no end
obsession = something you cannot stop thinking about
immersive = it is all around you
pattern = shapes that repeat
participation = when the viewer joins in
Op Art = art that tricks the eye`,`
Where is Kusama from?|Japan|Peru|Norway|She moved to New York in 1957 or 1958.
What do visitors get in The Obliteration Room?|Stickers to put anywhere|A brush|A hat|A white room turns into a rainbow.
How long can you stay in some of her mirror rooms?|About a minute or two|An hour|All day|The queue is long!
Why does she paint dots?|She has seen them since she was a child|They are easy|Someone told her to|She has spoken openly about her mental health.
How can one shape make a strong page?|Repeat it, and change the size|Draw it once|Cut it up|Let it run off the edge.`),
a('Shock tactics: the YBAs','A shark in a tank. Is it art?','shark',`
was one of the Young British Artists|Damien Hirst, Tracey Emin, Sarah Lucas|They became famous in the 1990s.
was a Pre-Raphaelite|Rossetti, Millais, Holman Hunt|They painted in the 1850s.`,`
YBA = Young British Artist
concept = the idea behind a work
conceptual art = where the idea matters most
Turner Prize = a big yearly prize for art in Britain
controversial = something that people argue about
elephant dung = what Chris Ofili used to hold up his paintings
collector = a person who buys art`,`
What did Tracey Emin show in 1998?|Her own messy bed|A clean bed|A car|It was about a very bad time in her life.
Who won the Turner Prize in 1998?|Chris Ofili|Banksy|Hockney|He was the first Black artist to win.
What did Rachel Whiteread cast in concrete in 1993?|The inside of a whole house|A shoe|A tree|It was knocked down in 1994.
Who paid for many of these works?|Charles Saatchi|The Queen|The Army|He had made his money from adverts.
Is it art if you did not make it by hand?|It depends on what you think art is|No, by law|Yes, by law|Give a reason, and you can win marks.`),
a('Hockney: look again','A pool, a road, an iPad.','person-swimming',`
is a work by David Hockney|A Bigger Splash, a photo joiner, iPad drawings of spring|He never stops trying new tools.
is a work by Claude Monet|Water Lilies, Impression Sunrise, Haystacks|He was French, and long before.`,`
joiner = one scene made from many photos
stage design = making the world of a play
Pop colour = flat, bright and bold
multiple viewpoints = seen from more than one place
plein air = painted outdoors
digital painting = made on a screen
series = many works on one idea`,`
Where was Hockney born?|Bradford|Los Angeles|Paris|He came back to paint Yorkshire’s trees.
How long did he take to paint the splash?|About two weeks|Two seconds|A year|The real splash took two seconds!
What are his photo joiners like?|Cubism with a camera|A film|A map|You see from many sides at once.
What does he say most people forget to do?|Look|Pay|Sleep|He says that looking is a hard and happy thing.
How could you make a joiner?|Take 30 close photos and overlap them|Take one photo|Trace it|Do not worry if the edges miss.`),
a('Art and the planet','Ice in the street, trees in the bank.','seedling',`
is a work about nature or climate|a line of melting ice blocks, a field of wheat in New York, woven sticks on a beach|It makes us care.
is a work about fame|a gold statue of a singer, a wall of film stars|It is about people we know.`,`
Land art = art made in and with nature
environmental art = art that asks us to care for the Earth
ephemeral = lasting only a short time
site-specific = made for one place
biodegradable = it rots away safely
pigment = the coloured powder in paint
recycled = used again`,`
Who put ice from Greenland outside Tate Modern?|Olafur Eliasson|Turner|Emin|You could touch it as it melted.
Who planted two acres of wheat in New York in 1982?|Agnes Denes|Banksy|Kusama|It stood near Wall Street.
Who makes art from leaves, ice and stones and leaves it there?|Andy Goldsworthy|Warhol|Bacon|He takes a photo before it falls.
What can you make ink from?|Berries, tea or oak galls|Sand|Air|Test how it fades.
How can you waste less in art?|Use both sides, keep offcuts, wash less paint away|Buy more|Throw it out|Let paint dry, then bin it. Keep it out of the sink.`),
a('Your theme: choose it','Pick something you will still like in June.','thinking-face',`
is a rich theme|broken, inside out, journeys, what we hide|It has many ways in.
is a thin theme|a cat, blue, my shoe|Where would it go next?`,`
mind map = ideas that branch out from the middle
starting point = the word or image you begin with
primary source = something you saw or photographed yourself
secondary source = an image that someone else made
intention = what you want to do
connection = a link between your work and an artist’s
risk = trying something that may not work`,`
How do you test a theme?|Can you list 10 ways to show it?|Is it easy?|Is it short?|If you cannot, widen it.
Which is a primary source?|A photo you took|A photo from a search|A postcard|Primary is stronger.
How should you use an artist’s work?|Learn one idea and make it yours|Copy it all|Trace it|Say what you took and what you changed.
What does intention sound like?|I want to show how a crowd can feel lonely|I will paint|I like red|It has a purpose.
Your idea has changed. Is that bad?|No, show how and why|Yes|Hide it|That is what development means.`),
a('Develop it: ten ways','Change the size, the stuff, the side.','clockwise-vertical-arrows',`
is a way to develop an idea|zoom in, turn it upside down, print it, make it 3D|You learn something each time.
is not development|copying it out neatly, writing the title again|Nothing new has happened.`,`
experiment = try it to see what happens
sample = a small test piece
variation = the same idea in a new way
scale = how big something is
mixed media = more than one material in one work
thumbnail = a tiny quick plan
combine = put together`,`
How big is a thumbnail?|About as big as a matchbox|A3|A door|Do twelve in ten minutes.
You like two tests. What now?|Combine them|Stop|Pick by coin|That is often the best one.
What should sit next to each test?|A note on what worked|A star|Nothing|Your future self will need it.
When should you try new materials?|Early, when it is safe to fail|On the last day|Never|Mess about in week 2, not in week 10.
Which one shows refining?|Three drawings of a hand, each one better|Three hands the same|One hand|Say what you changed.`),
a('Write about art','I see, I think, I wonder.','fountain-pen',`
is a word about colour|vibrant, muted, earthy, garish|It says how a colour behaves.
is a word about line|fluid, jagged, delicate, bold|It says how a line moves.`,`
analyse = take apart to see how it works
content = what is in the picture
form = colour, line, tone, shape and space
process = how it was made
mood = how it makes you feel
context = when, where and why it was made
muted = soft and quiet`,`
Which sentence says the most?|The jagged lines make the crowd feel angry|There are lines|It is good|What, how, so what?
What is the first thing to write down?|What you can see|What a website says|The price|Your eyes come first.
Which question is about process?|How was it made?|Who is it?|Is it sad?|Paint, print, carve, film...
Where do you find facts you can trust?|The museum’s own page|A comment|An advert|Note where you found it.
How do you compare two works?|Both... but only one...|Pick a winner|Write two lists|Use whereas.`),
a('Portrait of an artist: you','A face is not the only way.','selfie',`
can stand for a person without a face|their shoes, their bag, a shelf of their things|Things tell stories.
is part of a face|an ear, a cheek, an eyebrow|It is on your head.`,`
self-portrait = a picture of yourself
symbol = a thing that stands for an idea
attribute = an object that tells us who someone is
pose = how a person sits or stands
expression = what a face shows
likeness = how much it looks like the person
persona = the self that you show to others`,`
Who dressed up as many made-up women in photos?|Cindy Sherman|Frida Kahlo|Paula Rego|None of them is really her, she says.
Who paints Black men in the poses of kings?|Kehinde Wiley|Monet|Hopper|He painted President Obama too.
Who paints her own family among patterns and plants from Nigeria and the USA?|Njideka Akunyili Crosby|Bridget Riley|Lowry|She adds photo transfers.
What would be in your own still life?|Things that only you would choose|A bowl of fruit|A skull|No name needed.
What does looking away do in a portrait?|Makes us wonder what they think|Nothing|Makes it funny|A direct look feels bold.`),
a('Plan for the ten hours','You will not have time to wonder.','alarm-clock',`
should be done before the exam|test your colours, plan the layout, make a timetable|It saves you on the day.
should be done in the exam|paint the final piece, let layers dry, step back|This is making time.`,`
supervised time = the 10 hours when you make your final piece
preparation = all the work before it
timetable = what you will do hour by hour
colour study = a small test of the colours
final piece = the work that brings it all together
drying time = how long you must wait for paint
contingency = a plan if something goes wrong`,`
How long is the GCSE art exam?|10 hours, over some days|1 hour|A week|You may not talk, but you may bring your prep.
What is a colour study for?|To solve problems while it is small|To frame|To sell|A5 is plenty.
What do you do as a layer dries?|Work on another part|Watch it|Go home|Plan for it.
How big should you work?|A size you can finish|As big as you can|Tiny|A small, rich piece beats a big empty one.
It goes wrong in hour 6. What do you do?|Breathe, step back, change it|Give up|Start all over|Many great works have a mistake inside.`),
a('Make the final piece','Big brush first, small brush last.','artist-palette',`
is a job for hour one|mark out the big shapes, cover the white|Get rid of the fear.
is a job for the last hour|sharpen the main point, add the brightest light, sign it small|These finish it off.`,`
block in = put down the big areas first
finish = how the surface looks at the end
varnish = a clear coat that protects
unity = when all the parts belong together
emphasis = making one part stand out
edge = where one shape meets another
restraint = knowing when to stop`,`
What pulls the eye the most?|The strongest contrast|The corner|The date|Put it where you want them to look.
How do you know when it is done?|When more would make it worse|When it is full|When the bell goes|Ask a friend.
A part is too busy. What can you do?|Glaze over it to calm it|Add more|Cut it off|Soft edges help too.
How should it link to your sketchbook?|You can see where each choice came from|It should not|By size|Tell the story to the end.
Who is it for?|You decide: that is part of the idea|The teacher only|No one|Think about who will look.`),
a('Show it','Let them walk round it.','framed-picture',`
helps to show work well|even light, a clear label, space round it, eye level|Let the work speak.
spoils a show|a crooked frame, a glare on the glass, a wall that is too full|It takes your eye away.`,`
mount = the card round a picture
label = title, date and materials
private view = the party on the first night
eye level = about 1.5 metres up
flow = how people move through a room
catalogue = a book of what is in the show
review = what a critic writes`,`
What goes on a label?|Title, name, date, materials|Your mark|A joke|Keep it short.
How high should the middle of a picture be?|About 150 cm|2.5 m|On the floor|That is the eye level of most people.
What colour are most gallery walls?|White or grey|Red|Gold|Some shows now use dark walls.
What should go next to each other?|Works that talk to each other|All the big ones|Any|Try it on the floor first.
What did you learn about yourself this year?|There is no wrong answer|Nothing|The answer is 7|Write it down for Year 11.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].art.days=1;
COURSE[10].dt=[
/* ---- autumn term: industry, materials, people ---- */
d('Industry now','Robots, data and a printer in your shed.','robot',`
is part of a smart factory|robots, sensors, 3D printers, data in the cloud|Machines talk to each other.
is part of an old workshop|a hand saw, a candle, a treadle lathe|People and muscles did the work.`,`
automation = machines doing jobs without people
Industry 4.0 = factories where machines share data
crowdfunding = many people each give a little money
start-up = a new small firm with a new idea
enterprise = having an idea and making it into a business
cooperative = a firm owned by its workers
virtual marketing = selling online and on social media`,`
What did the first Industrial Revolution run on?|Steam and water|Data|Sun|Then came electricity, then computers, then the smart factory.
What is one bad effect of automation?|Some people lose jobs|Better quality|Fewer accidents|New jobs come too, but they need new skills.
What do you often get for backing a crowdfunded idea?|One of the first ones made|A house|A job|If it fails, you may get nothing.
What is a hackathon?|A short race to build an idea|A crime|A saw|Teams work day and night.
Which firm is a big UK cooperative?|The Co-op|Apple|Nike|Members share the profit.`),
d('How many do you need?','One, a hundred, a million.','factory',`
is made as a one-off|a wedding dress, a bridge, a trophy|Just one is made to order.
is made by mass production|a car, a biro, a drink can|A line makes thousands a day.`,`
one-off = just one made
batch production = a set number made, then the machines are changed
mass production = huge numbers on a line
continuous production = it never stops, day or night
just in time = parts arrive exactly when needed
lean = making with as little waste as possible
standard component = a part that is the same everywhere, such as a screw`,`
How is bread for a school made?|In batches|One-off|Never|Then rolls, then buns.
What is made by continuous production?|Paper, steel, petrol|Cakes|Rings|Stopping would cost too much.
What can go wrong with just in time?|One late lorry stops the line|Too much stock|It is slow|2020 and 2021 showed this well.
Why does each item get cheaper in mass production?|The cost of the machines is shared|It is worse|It is lighter|This is called economy of scale.
What does a jig do?|Holds the work so that each one is the same|Dances|Cuts by itself|A template is used to draw round.`),
d('Fit for a human','Design for the smallest hand and the biggest foot.','person-standing',`
is an anthropometric fact|average hand length, how high an elbow is, the width of a hip|It is a measurement of people.
is an ergonomic idea|a chair that does not hurt, a dial that you can read, a grip that fits|It is about comfort and ease.`,`
anthropometrics = measurements of the human body
ergonomics = making things fit people
percentile = where you come in a line of 100 people
user-centred = starting with the person
adjustable = you can change it to fit
inclusive design = design that works for as many people as possible
prosthetic = a made body part`,`
Which people does the 5th to 95th percentile leave out?|The smallest 5% and the biggest 5%|Half|All|It fits nine out of ten.
Which size do you use for how high a door is?|A very tall person|An average person|A child|If the tall fit, so do the rest.
Which size do you use for how far to reach a shelf?|A small person|A tall person|A cat|If they can reach, all can.
What does the OXO Good Grips peeler teach us?|Help one group, and everyone gains|Use red|Make it thin|It was made for hands with arthritis.
How can you learn what users really do?|Watch them|Guess|Read a novel|They may not notice their own tricks.`),
d('What can it take?','Hard, tough, stiff, light.','hammer',`
is a mechanical property|hardness, toughness, strength, elasticity|It is how a material acts under a force.
is a physical property|density, melting point, whether it conducts heat|You can measure it with no force.`,`
hardness = how well it stops scratches and dents
toughness = how well it takes a knock without breaking
strength = how much force it takes before it breaks
malleable = can be hammered into shape
ductile = can be pulled into a wire
elasticity = goes back to its shape
durable = lasts a long time`,`
Which is hard but not tough?|Glass|Rubber|Lead|It resists scratches, but it shatters.
Which is malleable and ductile?|Copper|Brick|Glass|So it is good for pipes and wires.
Why are pan handles made of plastic?|It does not conduct heat|It is heavy|It is shiny|Thermosetting plastic will not melt.
How can you test toughness?|Hit samples with the same swinging weight|Scratch it|Weigh it|This is an impact test.
Which has the lowest density?|Balsa|Oak|Steel|It is a hardwood, but it is very soft!`),
d('Wood, up close','Grain, knots and glue.','wood',`
is a softwood|pine, larch, spruce, cedar|It comes from trees with cones.
is a hardwood|oak, beech, ash, mahogany|It comes from trees that lose their leaves or grow slowly.
is a manufactured board|plywood, MDF, chipboard|It is made in a factory.`,`
seasoning = drying wood so that it does not warp
grain = the way the fibres run
veneer = a very thin sheet of wood
laminate = glue layers together
warp = twist or bend out of shape
knot = where a branch once grew
stock form = the sizes that you can buy`,`
Why is plywood strong both ways?|The grain of each layer crosses the next|It is painted|It is wet|It always has an odd number of layers.
What must you wear when you cut MDF?|A dust mask|Gloves only|A hat|The dust is very fine.
How are Eames chairs bent?|Thin layers are glued over a mould|They grow like that|With a hammer|This is lamination.
What does FSC on wood mean?|It is from a well-run forest|Free sale of chairs|Cheap|New trees are planted.
Why does wood move in a damp room?|It takes in water and swells|It is alive|It is scared|So leave a small gap.`),
d('Metal, up close','Heat it, cool it, change it.','nut-and-bolt',`
is a ferrous metal|mild steel, cast iron, high-carbon steel|It has iron in it, and most of it rusts.
is a non-ferrous metal|aluminium, copper, tin, zinc|It has no iron in it.`,`
annealing = heating and slowly cooling metal to make it soft
hardening = heating steel and cooling it fast
tempering = gently heating again to make it less brittle
work hardening = getting harder as you bend it
galvanising = coating steel with zinc
brazing = joining with melted brass
lathe = a machine that spins the work against a tool`,`
Why does a paper clip snap if you keep bending it?|Work hardening makes it brittle|It is tired|It is plastic|Annealing would make it soft again.
What is stainless steel made with?|Chromium|Sugar|Lead|It makes a skin that stops rust.
How do you make a screwdriver blade?|Harden it, then temper it|Paint it|Freeze it|Hard, but not so hard that it chips.
Which is used for drink cans?|Aluminium|Cast iron|Gold|It is light, and easy to recycle.
What is an alloy of copper and zinc?|Brass|Bronze|Steel|Copper and tin make bronze.`),
d('Plastic, up close','Blow it, squirt it, suck it.','bottle-with-popping-cork',`
is made by injection moulding|a plastic chair, a toy brick, a phone case|Melted plastic is pushed into a mould.
is made by blow moulding|a drinks bottle, a shampoo bottle|Air pushes soft plastic out like a balloon.
is made by extrusion|a drainpipe, a window frame, a straw|Plastic is squeezed through a hole.`,`
thermoforming plastic = one that you can melt again
thermosetting plastic = one that sets for good
acrylic = a stiff, shiny plastic that you can cut and bend
vacuum forming = sucking a hot sheet over a mould
line bending = heating a strip so that you can fold it
draft angle = a slight slope that lets the work come off a mould
HIPS = the plastic sheet that schools use for vacuum forming`,`
Which plastic is right for a plug?|Urea formaldehyde, a thermoset|Polythene|HIPS|It does not melt or conduct.
Why must a mould have sloped sides?|So that you can pull the work off|To look nice|To save heat|And no undercuts.
What leaves a small dot on a toy brick?|The point where plastic went in|A thumb|A star|It is called the sprue mark.
Which number is on a drinks bottle?|1, for PET|7|0|The number tells you how to recycle it.
What is a bioplastic?|One made from plants, such as corn|One made from fish|One that is alive|Not all of them rot in your garden.`),
d('Paper, card and packs','Weigh it in gsm.','package',`
is a kind of board|corrugated card, foam board, solid white board, duplex board|It is thicker than 200 gsm.
is a kind of paper|tracing paper, layout paper, cartridge paper|It is thin.`,`
gsm = grams in each square metre
corrugated = with a wavy layer in the middle
die cutting = stamping out a shape with a blade
creasing = pressing a line so that it folds well
offset lithography = the way most books are printed
CMYK = cyan, magenta, yellow and black inks
net = a flat shape that folds into a box`,`
Why is there a wavy layer in a box?|It makes it stiff but light|It is pretty|It is a mistake|It acts like lots of tiny bridges.
What is K in CMYK?|Black|Blue|Khaki|It is short for key.
Which is best for a pizza box?|Corrugated card|Tissue|Tracing paper|It keeps in the heat too.
Why is a drinks carton hard to recycle?|It has card, plastic and foil stuck together|It is wet|It is round|Special plants can pull them apart.
What is embossing?|Pressing a raised pattern into card|Printing gold|Cutting holes|Run your finger over it.`),
d('Cloth, up close','Warp, weft and a loop.','yarn',`
is a natural fibre|cotton, wool, silk, linen|It comes from a plant or an animal.
is a synthetic fibre|polyester, nylon, acrylic, elastane|It is mostly made from oil.`,`
warp = threads that go up and down
weft = threads that go from side to side
selvedge = the edge that does not fray
knitted = made of loops, so it stretches
bonded = fibres pressed or glued together
blend = two fibres mixed
technical textile = cloth made for a special job`,`
What are most jeans made of?|Cotton, with a little elastane|Silk|Paper|Elastane adds the stretch.
Why mix polyester with cotton?|It dries fast and creases less|It is heavier|It glows|You get the best of both.
What is Kevlar used in?|Body armour|Ice cream|Socks for cats|It is five times stronger than steel for its weight.
What is Gore-Tex good at?|Letting sweat out and keeping rain out|Being heavy|Melting|Its holes are too small for a drop of rain.
How much water can one cotton T-shirt need?|About 2,700 litres|About 2 litres|None|That is what one person drinks in over two years.`),
d('Materials that think','They feel, then they change.','magic-wand',`
is a smart material|a mug that changes colour, glasses that go dark in the sun, a wire that springs back|It reacts to heat or light and can change back.
is a composite|carbon fibre, glass-reinforced plastic, concrete with steel|Two materials work together.`,`
smart material = one that reacts to the world and can change back
composite = two or more materials joined to make a better one
thermochromic = changes colour with heat
photochromic = changes colour with light
shape memory alloy = metal that goes back to its shape when warm
graphene = carbon one atom thick
modern material = a new one made by scientists`,`
What could a thermochromic strip be used for?|To show if a baby’s bath is too hot|To glue|To cut|It changes colour at a set heat.
What is nitinol used for?|Braces for teeth|Bread|Bricks|It pulls gently as it warms in your mouth.
Why are racing bikes made of carbon fibre?|It is very stiff and light|It is cheap|It is black|But it is hard to recycle.
How strong is graphene?|About 200 times stronger than steel|Like paper|Like jam|It was first made in Manchester, with sticky tape!
Who won a Nobel Prize for graphene?|Geim and Novoselov|Watson and Crick|Dyson|It was in 2010.`),
d('Make it stronger','Fold it, rib it, triangle it.','bridge-at-night',`
makes a structure stronger|a triangle, a rib, a fold, a gusset|It stops bending or twisting.
makes a structure weaker|a sharp notch, a loose joint, rust|It is where it will fail.`,`
tension = being pulled
compression = being squashed
torsion = being twisted
shear = being slid apart, like scissors
bending = pulled on one side and squashed on the other
reinforce = add something to make stronger
gusset = a small triangle in a corner`,`
Which force is in a tow rope?|Tension|Compression|Shear|It is pulled at both ends.
Which force is in a table leg?|Compression|Torsion|Tension|The top pushes down on it.
Why does concrete need steel bars?|Concrete is weak when pulled|It is cold|It is grey|Steel is strong in tension.
What shape is a steel beam from the end?|An I|An O|A Z|Most of the metal is where the force is.
What does interfacing do in a collar?|Makes the cloth stiffer|Makes it red|Cools it|You iron it on.`),
d('Right every time','Measure, check, mark, check.','triangular-ruler',`
is quality control|checking every tenth part, measuring with a gauge, a print colour bar|You test the product.
is quality assurance|training staff, writing clear steps, choosing a good supplier|You plan so that it goes right.`,`
tolerance = how far off a size may be
quality control = checking the thing you made
quality assurance = planning so that it is right first time
gauge = a tool that says yes or no to a size
depth stop = a part that stops a drill at the right depth
CNC = a machine that follows a computer’s numbers
datum = the edge that you measure from`,`
A part is 50 mm ± 0.5 mm. Which one passes?|49.6 mm|49.4 mm|50.6 mm|It can be from 49.5 to 50.5.
Which joint needs a tight tolerance?|A lid that clicks shut|A rug|A sack|If it is too big, it falls off.
Why measure all from one datum?|Small slips do not add up|It is faster|It is a rule|Measure twice, cut once.
What does a go/no-go gauge do?|One end should fit, the other should not|Counts|Cuts|It is quick, and no numbers are needed.
What is the Kitemark?|A sign that a product passed UK tests|A kite|A price|Look for it on helmets.`),
d('Sustain it','Where does it come from? Where does it go?','recycling-symbol',`
adds to a product’s footprint|flying parts round the world, extra packing, throwing it away|More energy and more waste.
cuts a product’s footprint|local parts, mending, fewer materials, a flat pack|Less energy and less waste.`,`
life cycle assessment = adding up the harm from cradle to grave
planned obsolescence = making things that will not last
right to repair = rules that make firms sell spare parts
circular economy = keeping materials in use
finite = it will run out
carbon neutral = adding no carbon overall
ethical trade = fair pay and safe work`,`
What is planned obsolescence?|A phone that slows after two years so that you buy again|A strong chair|A free gift|It sells more and wastes more.
Which is better: recycle or reuse?|Reuse|Recycle|The same|Recycling takes energy.
What does a battery need that is often mined in poor conditions?|Cobalt|Salt|Sand|Some mines have used children.
How does flat-pack help?|More fit on one lorry|It looks good|It is stronger|Fewer trips, less fuel.
What can a designer do about repair?|Use screws, not glue|Hide the battery|Weld it|Then you can open it.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: food science ---- */
d('Protein science','Shake it, heat it, acid it.','egg',`
is a high-biological-value protein|eggs, fish, meat, soya|It has all the amino acids that we need.
is a low-biological-value protein|beans, rice, nuts, bread|Mix two of them to get the full set.`,`
denaturation = when a protein unfolds
coagulation = when protein sets, as in a boiled egg
foam = air trapped by protein, as in meringue
gluten = the stretchy protein in dough
complementary proteins = two foods that fill each other’s gaps
amino acid = a building block of protein
syneresis = when egg squeezes out water from too much heat`,`
Beans on toast is a clever meal. Why?|Two plant proteins make the full set|It is red|It is hot|This is protein complementation.
What does lemon juice do to raw fish?|Sets the protein without heat|Nothing|Adds sugar|Ceviche from Peru works like this, but germs may still live.
Why must a bowl for egg whites be clean?|Fat stops the foam|It looks good|To save time|One drop of yolk can ruin it.
At about what heat does egg white set?|60 °C|10 °C|200 °C|The yolk sets at about 70 °C.
What does kneading build?|Gluten|Sugar|Fat|It makes dough stretchy, so it holds gas.`),
d('Starch, sugar and heat','Thick, brown, sweet.','bread',`
is an effect of heat on starch|a sauce gets thick, toast goes brown|Starch swells or breaks down.
is an effect of heat on sugar|sugar melts and goes gold, it smells of toffee|This is caramelisation.`,`
gelatinisation = when starch grains swell and burst and thicken a sauce
dextrinisation = when dry starch browns, as in toast
caramelisation = when sugar melts and goes brown
Maillard reaction = the browning of protein and sugar, as in roast meat
roux = equal parts of butter and flour, cooked
starch granule = a tiny store of starch
viscosity = how thick a liquid is`,`
At what heat does a white sauce thicken?|From about 60 °C, and it is done by boiling|0 °C|300 °C|Keep stirring!
Why do lumps form in a sauce?|Starch stuck together before it was mixed|Too much salt|The pan|Whisk, or start with a paste.
Why does toast taste different from bread?|Starch has turned to dextrins|It is older|It is dry only|It is a little sweeter.
What makes roast potatoes crisp?|Rough edges and hot fat|Cold water|Lids|Shake them in the pan first.
What does sugar do in a cake as well as sweeten?|Holds air and keeps it moist|Makes it blue|Kills it|It helps it to brown too.`),
d('Fats in the kitchen','Short, creamy, crisp.','butter',`
is a saturated fat|butter, lard, ghee, coconut oil|It is mostly solid in a cool room.
is an unsaturated fat|olive oil, sunflower oil, rapeseed oil|It is liquid in a cool room.`,`
shortening = when fat coats flour and makes it crumbly
aeration = beating in air
plasticity = how soft and easy to spread a fat is
emulsion = oil and water mixed and held together
emulsifier = something that holds oil and water together
smoke point = the heat at which oil starts to burn
marbling = thin lines of fat in meat`,`
What in egg yolk helps to make mayonnaise?|Lecithin|Water|Salt|It is an emulsifier.
What makes shortcrust pastry short?|Fat coats the flour so gluten cannot grow|It is cut small|It is cold|Short means crumbly.
What do you beat with sugar to make a light cake?|Butter|Milk|Flour|This is called creaming.
Why not leave hot oil alone?|It can catch fire|It gets cold|It dries|Never put water on an oil fire.
Which is better for your heart?|Rapeseed oil|Lard|Palm fat|It has more unsaturated fat.`),
d('Air, steam and bubbles','What makes it rise?','cupcake',`
is a chemical raising agent|baking powder, bicarbonate of soda|It makes carbon dioxide when wet and hot.
is a biological raising agent|yeast|It is alive.
is a mechanical way to add air|whisking, sieving, creaming, folding|You put the air in by hand.`,`
raising agent = something that makes food rise
prove = leave dough to rise
ferment = when yeast turns sugar into gas and alcohol
bicarbonate of soda = a powder that fizzes with acid
self-raising flour = flour with baking powder in it
steam = what lifts choux pastry and Yorkshire puddings
over-proved = left so long that it falls flat`,`
What four things does yeast need?|Warmth, food, water, time|Ice, salt, light, air|Meat, milk, egg, oil|Too much heat kills it.
Why does gingerbread use bicarbonate of soda?|The strong taste hides its soapy flavour|It is cheap|It is brown|It needs an acid, such as treacle.
Why must you not open the oven door early?|The cake may sink|It will burn|It will freeze|The shape has not set yet.
What lifts a Yorkshire pudding?|Steam|Yeast|Magic|The oil must be very hot.
Your scones are flat. What may be wrong?|No raising agent|Too much love|A new tin|Or you rolled them too thin.`),
d('Bugs, good and bad','5 to 63: the danger zone.','microbe',`
is made with good microbes|yoghurt, cheese, bread, soy sauce|Bacteria, moulds or yeast do the work.
is a sign that food has gone bad|slime, fur, a sour smell|Microbes are at work here too.`,`
danger zone = 5 to 63 °C, where bacteria grow fast
cross-contamination = when germs move from one food to another
pathogen = a germ that makes you ill
use-by date = do not eat it after this
best-before date = it may be less nice after this
high-risk food = moist food with protein, ready to eat
pasteurise = heat to kill germs, as with milk`,`
What should the middle of cooked chicken reach?|75 °C|45 °C|100 °C|Use a clean probe.
How cold should a fridge be?|0 to 5 °C|10 to 15 °C|−18 °C|−18 °C is for the freezer.
One germ splits every 20 minutes. How many are there after 2 hours?|64|6|12|6 doublings: 2, 4, 8, 16, 32, 64.
Where does raw meat go in the fridge?|At the bottom, covered|At the top|Next to salad|Drips can fall.
Which germ is linked to raw chicken?|Campylobacter|Yeast|Penicillium|Do not wash raw chicken: it splashes.`),
d('Eat for your life stage','A toddler is not a small adult.','fork-and-knife-with-plate',`
matters most for a teenager|iron, calcium, plenty of protein, vitamin D|Bones, blood and muscles grow fast.
matters most for an older person|soft food, vitamin B12, smaller meals, fibre|They move less and may lose appetite.`,`
life stage = child, teen, adult or older person
osteoporosis = weak bones that break easily
anaemia = tiredness from too little iron
coeliac = a person who cannot eat gluten
lactose intolerant = a person who cannot digest the sugar in milk
peak bone mass = when your bones are as strong as they will be
BMR = the energy you burn just by being alive`,`
What helps your body to take in iron?|Vitamin C|Tea|Coffee|Have orange juice with your cereal.
By what age are your bones about as strong as they get?|About 30|About 10|About 60|So drink milk or eat greens now.
How do we get most of our vitamin D?|Sun on our skin|Salt|Water|In a UK winter, a tablet helps.
Who needs folic acid?|People who may become pregnant|Only men|Babies|It helps the baby’s spine to form.
How many calories does an average teen boy need?|About 2,500 or more|About 500|About 9,000|A girl needs about 2,000 or a bit more.`),
d('Diets, faith and feelings','Ask before you cook.','green-salad',`
is a food rule of a faith|no pork for Muslims and Jews, no beef for most Hindus|Always ask, as people differ.
is a choice about animals or the planet|vegan, only free-range eggs, meat-free Mondays|People choose what feels right.`,`
halal = allowed under Muslim law
kosher = allowed under Jewish law
vegan = a person who eats nothing from animals
lacto-vegetarian = a person who has milk but no meat, fish or eggs
allergen = a food that can cause a bad reaction
anaphylaxis = a sudden, deadly allergic reaction
free-range = from animals that can go outside`,`
How many allergens must be shown by UK law?|14|3|100|They include nuts, milk, eggs and sesame.
What is Natasha’s Law?|Packed food made on site must list all ingredients|Free school meals|No sugar|It is named after a girl who died in 2016.
What do you do if someone has a very bad allergic reaction?|Use their pen and call 999|Give water|Wait an hour|Every minute matters.
What can a vegan eat to get calcium?|Tofu, greens, fortified plant milk|Cheese|Yoghurt|Check the label.
Why might a Jain not eat onions?|Pulling up roots kills the plant and tiny life|They smell|They are dear|Ahimsa means do no harm.`),
d('From farm to fork','Who touched your lunch?','tractor',`
is primary processing|milling wheat, killing and cutting meat, washing lettuce|Raw food is made ready.
is secondary processing|baking bread, making cheese, turning fruit into jam|It becomes a new food.`,`
provenance = where food comes from
intensive farming = getting the most from a small space
seasonal = ready at one time of the year
fortified = with vitamins added
additive = something put in for colour, taste or keeping
Red Tractor = a mark of safe UK farming
MSC = a mark for fish that is caught with care`,`
What is added to UK white flour by law?|Iron, calcium and B vitamins|Sugar|Salt|Folic acid is on its way too.
What does UHT milk go through?|A very high heat for a few seconds|A freeze|A filter of sand|It keeps for months in the box.
What do E numbers mean?|It is an additive that was tested|It is poison|It is from Europe only|Vitamin C is E300.
What does wholemeal keep that white flour does not?|The bran and the germ|The sugar|The water|So it has more fibre.
Why are UK strawberries in January odd?|They are flown in or grown with heat|They are blue|They are small|They are in season in June.`),
d('Cook round Britain','Pasties, haggis, cawl and champ.','pie',`
is a Scottish dish|haggis, cullen skink, cranachan|It comes from Scotland.
is a Welsh dish|cawl, bara brith, laverbread|It comes from Wales.
is an English dish|Cornish pasty, Lancashire hotpot, Bakewell tart|It comes from England.`,`
cuisine = the cooking style of a place
PDO = a law that protects a food’s name and place
regional = from one part of a country
staple = the food people eat the most
fusion = mixing two styles of cooking
traditional = done the same way for many years
garnish = the last touch on a plate`,`
What was the crust of a pasty for, some say?|A handle for a miner’s dirty hands|A hat|A plate|They could throw it away.
Which cheese can be made only in three counties?|Stilton|Cheddar|Brie|Derbyshire, Leicestershire and Nottinghamshire.
Which dish was made in Britain with ideas from India?|Chicken tikka masala|Sushi|Paella|Glasgow says that it was first.
What is in a Northern Irish champ?|Mashed potato and spring onions|Fish|Rice|Add lots of butter.
Who first brought fried fish to Britain?|Jewish families from Spain and Portugal|The Vikings|Sailors from Japan|Chips came later, and by the 1860s the two were sold together.`),
d('Cook round the world','A pan, a pot, a wok.','cooking',`
is a dish from Italy|risotto, focaccia, gnocchi|It comes from Italy.
is a dish from Nepal or India|dal bhat, momo, biryani, dosa|It comes from South Asia.
is a dish from Mexico|tacos, tamales, mole|It comes from Mexico.`,`
marinade = a sauce that food sits in before cooking
stir-fry = cook fast in a little hot oil
al dente = pasta with a slight bite
umami = the savoury fifth taste
tempering spices = frying whole spices to wake them up
julienne = cut into thin sticks
reduction = a sauce boiled until it is thick`,`
What do people in Nepal eat most days?|Rice with lentil soup and vegetables|Pizza|Fish and chips|It is dal bhat. Dal bhat power, 24 hour!
Why cut food small for a wok?|It cooks in moments and saves fuel|It looks good|To hide it|Have it all ready first.
Which stock is a base for miso soup?|Dashi, from seaweed and fish|Beef|Cream|It is full of umami.
What does a marinade with acid do to meat?|Makes it softer|Makes it hard|Freezes it|Yoghurt, lemon or vinegar.
What makes tortilla dough special?|Corn soaked in lime water|Yeast|Eggs|The old Mexican method frees more vitamins.`),
d('Plan, cook, plate','Three dishes, three hours.','cook',`
is a high-skill task|making fresh pasta, filleting a fish, making choux pastry|It shows what you can do.
is a low-skill task|opening a tin, grating cheese, boiling water|It will not win many marks alone.`,`
dovetail = fit the steps of two dishes together
mise en place = everything in its place before you start
time plan = what to do minute by minute
sensory test = using taste, smell, sight and touch to judge
hedonic scale = from love it to hate it
portion = how much for one person
star chart = a chart with a line for each taste word`,`
What do you do first in a time plan?|What takes the longest|Wash up|Plate it|A dessert may need to set.
How should you taste food for others?|A clean spoon each time|A finger|The same spoon|Wash or change it.
What makes a plate look good?|Height, colour, clean edges, an odd number of things|Lots of sauce|A pile|Wipe the rim.
What makes a sensory test fair?|Same size, same heat, coded labels|Tell them the brand|Loud music|A sip of water between tastes.
What do you clean as you cook?|Everything, all the time|Nothing|Only the pan|A tidy bench is a calm mind.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term: mechanisms, electronics, a real challenge ---- */
d('Levers and links','Small push, big lift.','wrench',`
is a first-class lever|a seesaw, scissors, a claw hammer|The pivot is in the middle.
is a second-class lever|a wheelbarrow, a nutcracker, a bottle opener|The load is in the middle.
is a third-class lever|tweezers, a fishing rod, a broom|The effort is in the middle.`,`
effort = the force you put in
load = the thing you want to move
fulcrum = the point that a lever turns on
mechanical advantage = load divided by effort
linkage = levers joined together
bell crank = a link that turns a push round a corner
velocity ratio = how far you move for how far the load moves`,`
Load is 200 N and effort is 50 N. What is the mechanical advantage?|4|150|10,000|200 ÷ 50.
What does a longer handle do?|Makes it easier to lift|Makes it harder|Nothing|But you must move it further.
Which linkage makes two things move opposite ways?|A reverse motion linkage|A bell crank|A cam|The pivot is in the middle.
Which one is used in a bike brake to turn the pull?|A bell crank|A gear|A cam|It goes round the corner.
What is a pantograph used for?|Copying a drawing bigger|Lifting|Braking|It is a linkage too.`),
d('Turn it: gears, cams, pulleys','Round and round, up and down.','gear',`
is a kind of motion|linear, rotary, reciprocating, oscillating|It is how a thing moves.
is a part of a cam mechanism|the cam, the follower, the guide, the crank|It turns round into up and down.`,`
rotary = going round and round
linear = going in a straight line
reciprocating = going back and forth in a line
oscillating = swinging from side to side
follower = the part that rides on a cam
idler gear = a gear in the middle that keeps the direction the same
rack and pinion = a gear that rolls on a straight toothed bar`,`
A 20-tooth gear drives a 60-tooth gear. What is the ratio?|3:1|1:20|60:1|60 ÷ 20. It turns three times slower.
The small one turns at 300 rpm. How fast does the big one turn?|100 rpm|900 rpm|300 rpm|300 ÷ 3.
Which cam lifts slowly and then drops?|A snail cam|A round one|A pear cam|It works only one way round.
What motion does a sewing machine needle make?|Reciprocating|Oscillating|Rotary|Up, down, up, down.
Why use a belt and pulley in a drill?|It is quiet, and it can slip if stuck|It is loud|It is old|A chain does not slip.`),
d('Electronics that decide','Input, process, output.','control-knobs',`
is an input part|a switch, an LDR, a thermistor, a pressure pad|It senses something.
is an output part|a buzzer, an LED, a motor, a speaker|It does something.`,`
microcontroller = a tiny computer you can program
PCB = the board that holds the parts
resistor = a part that slows the current to protect others
flowchart = the plan for the program
polarity = the plus and minus way round
breadboard = a board to try circuits with no solder
feedback = when the output changes the input`,`
Why does an LED need a resistor?|Too much current would burn it out|To make it red|To look good|Which leg is long? That is the plus.
A night light. What is the input?|A light sensor|A lamp|A plug|The lamp is the output.
What shape is a decision in a flowchart?|A diamond|A box|A circle|Is it dark? Yes or no.
What is good about a programmable chip?|You can change what it does with new code|It never needs power|It is big|One chip can replace many parts.
5 V across a 250 Ω resistor. What is the current?|0.02 A|1,250 A|50 A|5 ÷ 250 = 0.02 A, or 20 mA.`),
d('Joining and finishing','The last coat is what they touch.','paintbrush',`
is a permanent joint|a weld, a rivet, glue, solder|You cannot undo it with ease.
is a temporary joint|a nut and bolt, a screw, a zip, Velcro|You can take it apart.`,`
knock-down fitting = a part that joins flat-pack with simple tools
powder coating = dry paint baked on to metal
anodising = making a hard, coloured skin on aluminium
varnish = a clear coat for wood
primer = the first coat that helps paint to stick
seam = where two bits of cloth are joined
key a surface = make it a bit rough so that glue or paint sticks`,`
Why sand along the grain?|Across it leaves scratches|It is quicker|It is wet|Go from rough paper to fine.
What finish suits a bike frame?|Powder coating|Wood oil|Flour|It is tough, and it does not drip.
What does a flat seam stop?|Rubbing on the skin|Rain|Colour|Sports kit uses it.
Which glue is best for wood?|PVA|Solvent cement|Super glue|Clamp it for a few hours.
Why finish wood at all?|To keep out water and dirt, and look good|To make it lighter|To cool it|Outdoor wood needs more care.`),
d('Draw it so others can make it','Every line has a meaning.','straight-ruler',`
is a 3D drawing|isometric, two-point perspective, exploded view|You see more than one side.
is a 2D drawing|a plan, a front view, a side view|You see it flat.`,`
orthographic = flat views from the front, side and top
third angle = the UK way to set out the views
exploded view = the parts pulled apart to show how they fit
section = a view of the inside, as if it was cut
dimension line = a thin line with arrows and a number
hidden line = a dashed line for what you cannot see
parts list = a table of each part and its material`,`
What unit do you use on a working drawing?|Millimetres|Miles|Inches|You need not write mm each time.
Scale 1:5. A line is 30 mm. How long is it really?|150 mm|6 mm|35 mm|30 × 5.
What angle do isometric lines go at?|30°|45°|90°|Upright lines stay upright.
Which drawing helps you to build a flat-pack?|An exploded view|A plan|A map|You can see the order.
What does a dash-dot line mean?|A centre line|A cut|A mistake|It goes through the middle of a hole.`),
d('Maths in the workshop','Waste, area, cost, profit.','abacus',`
is a cost of making something|materials, wages, electricity, rent|The firm must pay it.
is money coming in|sales, a prize for a design, a grant|The firm gets it.`,`
nesting = fitting shapes close to waste less
tessellate = fit together with no gaps
percentage waste = waste divided by the whole, times 100
profit = what is left when all costs are paid
break-even = when you have sold enough to cover the costs
seam allowance = the extra cloth at the edge
surface area = the total of all the faces`,`
A sheet is 100 cm². You use 80 cm². How much is waste?|20%|80%|25%|20 ÷ 100.
It costs £4 to make. You want 50% more. What do you sell it for?|£6|£4.50|£8|£4 + £2.
A box is 10 × 5 × 2 cm. What is its volume?|100 cm³|17 cm³|160 cm³|10 × 5 × 2.
Bread needs 20 g of salt for each kilo of flour. How much for 400 g?|8 g|16 g|80 g|20 × 0.4.
You pay £200 to start, and make £5 on each. When do you break even?|At 40 sold|At 5 sold|At 200 sold|200 ÷ 5.`),
d('Designers to know','What would they do?','light-bulb',`
is a fashion designer|Stella McCartney, Alexander McQueen, Mary Quant|They design clothes.
is a product designer|James Dyson, Philippe Starck, Dieter Rams, Marcel Breuer|They design things we use.
is an architect|Zaha Hadid, Norman Foster, Le Corbusier|They design buildings.`,`
iconic = so well known that all can spot it
Bauhaus = form follows function
Memphis = wild shapes and bright colours of the 1980s
Art Deco = the bold, shiny style of the 1920s and 30s
Arts and Crafts = hand-made and inspired by nature
minimalism = less is more
patent = a right to stop others copying your invention`,`
How many tries did James Dyson make first?|5,127|12|1|He says that each one taught him something.
Whose ten rules say that good design is as little design as possible?|Dieter Rams|Starck|Quant|Look at his radios, and then at your phone.
Who designed the London Aquatics Centre?|Zaha Hadid|Foster|Dyson|The roof is like a wave.
Whose steel tube chair was inspired by a bike?|Marcel Breuer|William Morris|Hadid|It is from about 1925.
What did Stella McCartney say no to?|Leather and fur|Colour|Shops|She has done so since the start.`),
d('Think it through: strategies','Do not marry your first idea.','brain',`
is a design strategy|working with users, looping round and round, looking at the whole system|It is a way to think.
is a tool in the workshop|a tenon saw, a try square, a chisel|It is a thing to make with.`,`
iterative design = make, test, change, again and again
systems thinking = looking at how all the parts work together
collaboration = working with others
design fixation = being stuck on one idea
primary research = finding out for yourself
secondary research = reading what others found
SCAMPER = a list of ways to change an idea`,`
What does the S in SCAMPER stand for?|Substitute|Sand|Sell|Swap one part or material for another.
What cures design fixation?|Ask someone else, or do ten quick sketches|Sleep all day|Trace it|Set a timer.
Which one is primary research?|A chat with a user|A web page|A book|You did it yourself.
What is good about card models?|Cheap, fast, easy to change|Strong|Real|Spend pennies, not pounds.
What did the Post-it note come from?|A glue that was too weak|A plan|A dream|A failure became a hit.`),
d('A real challenge: find it','Go outside. Watch. Write.','magnifying-glass-tilted-left',`
is a good design context|helping older people at home, less waste in a school, fun in a small space|It is wide, and it has real people in it.
is too narrow for a start|make a red box, make a lamp|You have already picked the answer.`,`
contextual challenge = the big problem set by the exam board
client = the person you design for
need = what must be solved
want = what would be nice
problem = something that is not working well
interview = asking a person questions
NEA = the big project that counts for half of the GCSE`,`
How much of the D&T GCSE is the NEA?|50%|10%|100%|The rest is a written paper.
Which question tells you the most?|Show me how you do it now|Do you like it?|Is it red?|Watch their hands.
What do you do with your findings?|Say how each one changes your design|Print them|Lose them|So what?
Who is the best client?|A real person you can meet again|A film star|You|You will need their feedback.
What should you look at in shops?|What similar things do well and badly|The till|The floor|Measure them, take photos.`),
d('A real challenge: the brief','Say what, for whom, and how you will know.','clipboard',`
can be measured|weighs less than 500 g, costs under £10, holds two cups|You can test it.
cannot be measured as it stands|is light, is cheap, is modern|Add a number.`,`
design brief = what you will make, and for whom
specification = a list of what it must do
function = what it is for
aesthetics = how it looks
constraint = a limit you must keep to
justify = give the reason
ACCESS FM = a list that helps you to write a specification`,`
What does the first C in ACCESS FM stand for?|Cost|Colour|Cat|Aesthetics, cost, customer...
Which is a good spec point?|Must fit a hand 70 to 90 mm wide|Must be nice|Must be good|You can check it.
Can a spec change?|Yes, as you learn more|Never|Only on Friday|Show the date and the reason.
What is the best number of ideas to start with?|Several quite different ones|One|100 the same|Not one idea in five colours.
What should a sketch have next to it?|Notes on materials, sizes and why|A date only|A frame|Words help the lines.`),
d('A real challenge: make and test','Model it, break it, mend it.','toolbox',`
is a good test|ask the client to use it for a week, load it until it breaks, pour water on it|It copies real life.
is a poor test|ask if it is nice, look at it from far away|You learn nothing.`,`
prototype = a full working version to test
manufacturing plan = the steps, tools, times and checks
risk assessment = what could hurt you, and how to stop it
modification = a change that makes it better
field trial = a test in the real place
third party = someone who is not you or the client
viability = could it really be sold?`,`
What goes in a making plan?|Steps, tools, time, safety and checks|A poem|Only the end|Someone else should be able to follow it.
The client says that it slips. What now?|Add grip and test again|Ignore it|Blame them|That is iteration.
How do you prove that it meets the spec?|Go through it point by point|Say so|Smile|With photos and numbers.
What should you say about its weak points?|What you would change, and how|Nothing|That it is perfect|Marks are for thinking.
How would 1,000 be made?|With moulds, jigs and a line|By you, by hand|Never|Say what would change.`),
d('Big D&T quiz','Ready for Year 11?','trophy',`
is a fossil fuel|coal, oil, gas|It will run out.
is a clean way to make power|wind, solar, tidal|It will not run out.`,`
kinetic pumped storage = pumping water up a hill to use later
biofuel = fuel made from plants
alkaline battery = one that you use once
fair trade = a fair price for the maker
CAD = design on a computer
CAM = making with a computer
British Standard = a set of rules for safe, good things`,`
What is a risk with a laser cutter?|Fire and fumes|Noise only|Water|Never leave it alone.
What are the warp threads on a loom?|The long ones|The side ones|The red ones|Weft goes from left to right.
Which material would you pick for a kitchen worktop?|Granite or laminate|Balsa|Felt|Hard, and it does not soak up water.
What is market pull?|People want it, so firms make it|A cart|A shop sale|Technology push is the other way round.
What should you always do before you use a machine?|Goggles on, guard down, know the stop button|Tie a scarf|Turn up the music|Be safe, be proud.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].dt.days=1;
}
