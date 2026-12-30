/* YEAR 11 COMPUTING, ART AND DESIGN & TECHNOLOGY (ages 15 to 16). 39 weeks each, one lesson a week.
   Computing: the GCSE papers, harder code and a look at what comes next. Art: the final portfolio, the exam piece and art from round the world. D&T: exam theory, food practice and careers.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:c,back:cb}=KIT.weeks('computing',11), {wk:a,back:ab}=KIT.weeks('art',11), {wk:d,back:db}=KIT.weeks('dt',11);
COURSE[11]=COURSE[11]||{};
COURSE[11].computing=[
/* ---- autumn term: exam code ---- */
c('Two papers, one plan','One is about systems. One is about code.','spiral-calendar',`
is a topic about systems|the CPU, networks, storage, cyber security|It is about how computers work.
is a topic about programming|loops, sorting, trace tables|It is about how to solve problems.`,`
abstraction = leaving out what does not matter
decomposition = breaking a big problem into small ones
algorithm = steps that solve a problem
pseudocode = code written in plain words
flowchart = a drawing of steps with arrows
syntax error = code that breaks the rules of the language
logic error = code that runs but gives the wrong answer`,`
A map of the Tube leaves out real distances. What is this?|Abstraction|Encryption|Iteration|It keeps only what you need.
Which shape is a decision in a flowchart?|A diamond|A circle|A rectangle|Yes goes one way, and no goes the other.
What do you do first with a long code question?|Read what it must do, and list inputs and outputs|Start to type|Count the lines|Then break it into small jobs.
Which error does the computer not tell you about?|A logic error|A syntax error|Both|You find it by testing.
What is the best way to revise code?|Write some every week|Read about it once|Copy it out neatly|Try to fix broken code too.`),
c('Trace it by hand','Be the computer.','pencil',`
is something to write in a trace table|the value of each variable, each output|One row for each step.
is a mistake when you trace|skipping a loop, changing two lines at once|Go one line at a time.`,`
trace table = a grid that shows how values change
variable = a named box that holds a value
assignment = putting a value into a variable
output = what the program shows
increment = add one
decrement = take one away
infinite loop = a loop that never ends`,`
x = 5, then x = x + 2, then x = x * 3. What is x?|21|11|30|5 + 2 = 7. 7 × 3 = 21.
x = 10. While x > 3: x = x − 4. What is x at the end?|2|3|6|10, 6, 2. Now 2 > 3 is false.
t = 0. For i from 1 to 4: t = t + i. What is t?|10|4|5|1 + 2 + 3 + 4.
a = 3, b = 7, t = a, a = b, b = t. What are a and b?|a = 7, b = 3|a = 3, b = 7|a = 7, b = 7|This is a swap with a spare box.
What makes: while x > 0 go on for ever?|x never gets smaller|x is a number|It has a colon|Something inside must change x.`),
c('Search: one by one, or halve it','Is the list in order?','magnifying-glass-tilted-left',`
is true of binary search|it needs a sorted list, it halves the list each time|It is fast on big lists.
is true of linear search|it looks at each item in turn, it works on any list|It is simple, but slow on big lists.`,`
linear search = checking each item from the start
binary search = checking the middle and throwing half away
midpoint = the middle of the part you are looking at
efficient = using little time or memory
worst case = the longest that it could take
sorted = in order
target = the item that you are looking for`,`
A sorted list has 16 items. How many checks at most, for binary search?|5|16|8|16, 8, 4, 2, 1.
A list has 1,000 items. What is the most checks for linear search?|1,000|10|500|The one you want could be last.
List: 2, 5, 8, 12, 20. Find 12. What do you check first?|8|2|20|It is in the middle.
You check 8, and you want 12. Which part do you throw away?|8 and all below it|12 and all above it|Nothing|12 is bigger than 8.
When is linear search the better choice?|A short list that is not sorted|A huge sorted list|Never|Sorting first would take longer.`),
c('Sort it three ways','Bubble, insert, merge.','bar-chart',`
is true of merge sort|it splits the list into ones, it needs more memory, it is fast on big lists|It divides and then puts back in order.
is true of bubble sort|it swaps neighbours, it is easy to code but slow|It goes through the list again and again.`,`
bubble sort = swapping neighbours until no swaps are needed
insertion sort = putting each item into its right place in the sorted part
merge sort = splitting a list and joining it back in order
pass = one trip through the whole list
swap = making two items change places
in place = with no need for a second list
divide and conquer = splitting a problem to make it easy`,`
Bubble sort, one pass on 5, 1, 4, 2. What do you get?|1, 4, 2, 5|1, 2, 4, 5|1, 5, 4, 2|The biggest one bubbles to the end.
How do you know that a bubble sort is done?|A pass with no swaps|After one pass|When it beeps|Nothing is out of order any more.
Merge 2, 7 with 3, 5. What is the result?|2, 3, 5, 7|2, 7, 3, 5|3, 5, 2, 7|Take the smaller front item each time.
Insertion sort on 4, 6, 1. Where does 1 go?|To the front|To the end|It stays|It is less than 4 and 6.
Which one is best for a million names?|Merge sort|Bubble sort|Shouting them out|It takes far fewer steps.`),
c('Lists of lists','Row first, then column.','input-numbers',`
is a good use for a 2D list|a chess board, a seating plan, marks for each pupil in each test|It has rows and columns.
is a good use for a 1D list|a shopping list, the days of the week|It is just one line of things.`,`
array = a set of values of one type under one name
element = one item in a list
row = a line that goes across
column = a line that goes down
record = one set of facts about one thing
field = one kind of fact in a record
append = add to the end`,`
g = [[1, 2], [3, 4]]. What is g[1][0]?|3|2|1|Row 1 is [3, 4]. Its item 0 is 3.
g = [[1, 2], [3, 4]]. What is g[0][1]?|2|3|4|Row 0, item 1.
How do you visit each item in a 2D list?|A loop inside a loop|One if|A random number|The outer loop takes rows, and the inner loop takes columns.
A grid has 3 rows and 5 columns. How many elements?|15|8|35|3 × 5.
What does scores.append(9) do?|It adds 9 at the end|It adds 9 to each|It deletes item 9|The list is one longer.`),
c('Code that does not fall over','Plan for silly answers.','shield',`
is a kind of test data|normal, boundary, invalid|Use all three kinds.
makes code easier to look after|comments, clear names, indenting, small functions|Someone else may have to read it.`,`
validation = checking that data makes sense
verification = checking that data was copied correctly
authentication = checking who someone is
maintainable = easy to read and change
robust = able to cope with odd input
iterative testing = testing as you build
final testing = testing the whole thing at the end`,`
Ages 11 to 16 are allowed. Which is boundary data?|11|13|Hello|It is right on the edge.
Ages 11 to 16 are allowed. Which is invalid data?|Hello|14|16|It is the wrong type.
What does this do: while age < 11: ask again?|It keeps asking until the age is 11 or more|It asks once|It makes you older|It is a range check in a loop.
Typing a password twice is what?|Verification|Validation|Encryption|It checks for typing mistakes.
Why use try and except?|To catch an error and carry on|To run faster|To guess|A letter typed in place of a number will not stop the program.`),
c('Write a whole program','Input, process, output, test.','laptop',`
is a job for an input line|asking for a name, reading a file|It brings data in.
is a job for a process line|working out a total, finding the biggest|It does the thinking.
is a job for an output line|printing a receipt, writing to a file|It gives the answer.`,`
function = named code that gives back a value
procedure = named code that does a job but gives nothing back
parameter = a name in the brackets of a function
argument = the value that you pass in
local variable = one that only lives inside a function
global variable = one that the whole program can see
return = send a value back`,`
def area(w, h): return w * h. What does area(3, 4) give?|12|7|34|3 × 4.
In area(3, 4), what is 3?|An argument|A parameter|A loop|w is the parameter. It gets the value 3.
How do you find the biggest number in a list?|Keep the best so far, and compare each one|Add them up|Take the first|Start with the first item as the best.
total = 0, count = 0. How do you get the mean at the end?|total / count|total * count|count / total|Check that count is not 0 first.
Why use functions?|Write once, use many times|They look clever|To fill the page|And you can test each one alone.`),
c('Bits, bytes and big files','Eight bits in a byte.','floppy-disk',`
is a unit of data|bit, byte, kilobyte, gigabyte|Each one is bigger than the last.
is worked out from bits|image size, sound size, text size|Multiply, then divide by 8 for bytes.`,`
nibble = four bits
colour depth = bits for each pixel
sample rate = how many times a second sound is measured
bit depth = bits for each sound sample
metadata = data about data
resolution = how many pixels there are
character set = all the letters that a computer knows`,`
An image is 100 by 50 pixels with 8 bits each. How many bytes?|5,000|40,000|625|100 × 50 × 8 ÷ 8.
How many colours can 3 bits show?|8|3|6|2³ = 8.
Sound: 8,000 samples a second, 8 bits, 10 seconds. How many bytes?|80,000|640,000|8,000|8,000 × 8 × 10 ÷ 8.
What is 1 MB in KB, in GCSE sums?|1,000|100|8|Some people still use 1,024.
You double the sample rate. What happens to the file?|It is twice as big|It is half as big|No change|It sounds closer to the real thing too.`),
c('Binary at speed','128, 64, 32, 16, 8, 4, 2, 1.','keyboard',`
is the same as 10|1010 in binary, A in hex|Three ways to write one number.
is the same as 15|1111 in binary, F in hex|It is the biggest that four bits can hold.`,`
binary = numbers with only 0 and 1
denary = our normal numbers in base ten
hexadecimal = numbers in base sixteen
overflow = when an answer needs too many bits
most significant bit = the bit on the far left
binary shift = moving all the bits left or right
two’s complement = a way to store negative numbers`,`
What is 00101101 in denary?|45|37|53|32 + 8 + 4 + 1.
What is 2F in denary?|47|32|215|2 × 16 + 15.
What is 0110 + 0011?|1001|0121|1010|6 + 3 = 9.
A left shift of 2 does what to a number?|Times by 4|Times by 2|Divide by 4|Each place is times 2.
What is 200 in binary?|11001000|11000100|10101000|128 + 64 + 8.`),
c('Inside the box','Fetch, decode, execute. Billions of times.','gear',`
is a register|the program counter, the accumulator, the MAR, the MDR|It is a tiny, very fast store in the CPU.
is secondary storage|a hard disk, an SSD, a DVD|It keeps data when the power is off.`,`
RAM = memory that is lost when the power goes off
ROM = memory that keeps the start-up steps
cache = very fast memory close to the CPU
ALU = the part that does sums and logic
control unit = the part that sends the signals
virtual memory = using the disk when RAM is full
clock speed = how many cycles are done each second`,`
What does the program counter hold?|The address of the next instruction|The answer|The time|Then it goes up by one.
What does fetch do?|It brings an instruction from RAM|It deletes a file|It adds two numbers|Next it is decoded, then executed.
Why is virtual memory slow?|A disk is slower than RAM|It is far away|It is not real|More RAM is the cure.
Which storage has no moving parts?|Solid state|Magnetic|Optical|So it is fast, quiet and tough.
Why do two cores not always go twice as fast?|Some jobs cannot be split|One is asleep|They fight|The software has to be written for it.`),
c('Networks: the exam answers','Star or mesh? Wired or not?','satellite-antenna',`
is a network protocol|HTTP, FTP, SMTP, TCP|It is a set of rules for sending data.
is a piece of network hardware|a router, a switch, a wireless access point|You could hold it in your hand.`,`
LAN = a network on one site
WAN = a network over a large area
star topology = all devices joined to one switch
mesh topology = devices joined to many others
bandwidth = how much data can go each second
packet = a small piece of data with an address
DNS = the system that turns web names into IP addresses`,`
What happens in a star if the switch fails?|The whole network stops|One computer stops|Nothing|If one cable breaks, only that one is cut off.
What is good about a mesh?|There is always another path|It is cheap in cable|It is simple|If one link breaks, data goes round.
Which protocol sends email?|SMTP|FTP|HTTP|IMAP is used to read it.
Why do we use layers?|Each part can change without breaking the rest|To make it slower|To hide it|One layer does one job.
Which address belongs to the hardware?|MAC address|IP address|Web address|It is set when the device is made.`),
c('Safe systems','People are the weakest link.','locked',`
is a kind of attack|phishing, SQL injection, a brute-force attack, denial of service|Someone wants your data or wants to stop you.
is a kind of defence|a firewall, encryption, penetration testing, access levels|Use more than one.`,`
malware = software that is made to do harm
ransomware = malware that locks your files until you pay
social engineering = tricking people to give away secrets
firewall = a filter for data that comes in and goes out
penetration testing = being paid to try to break in
encryption = scrambling data so that only the right person can read it
two-factor = proving who you are in two ways`,`
An email says: your bank needs your PIN now! What is it?|Phishing|A backup|A cookie|Banks never ask for it.
How do you stop SQL injection?|Check and clean all input|Use a bigger screen|Turn off sound|Never put what a user types straight into a query.
What stops a brute-force attack?|Locking after a few tries|A short password|A bright light|Long passwords help too.
What does a denial of service attack do?|It floods a server so that nobody can use it|It steals a chair|It reads email|Thousands of hijacked devices may join in.
Why give staff different access levels?|They see only what they need|To be unfair|To slow them|One stolen login then does less harm.`),
c('Mock paper: thinking like a computer','Show your working here too.','alarm-clock',`
gives True|5 > 3 AND 2 < 4, NOT (3 == 4), 6 != 7|Work out each part first.
gives False|5 > 3 AND 2 > 4, 1 == 2 OR 3 < 1|One false part spoils an AND.`,`
integer = a whole number
real = a number with a decimal point
Boolean = true or false
string = text
casting = changing a value from one type to another
MOD = what is left over after dividing
DIV = how many whole times it goes in`,`
What is 17 MOD 5?|2|3|3.4|5 goes in 3 times, and 2 is left.
What is 17 DIV 5?|3|2|3.4|Only the whole part.
How can you test if n is even?|n MOD 2 is 0|n DIV 2 is 0|n > 2|There is nothing left over.
What does str(5) + str(2) give?|52|7|10|They are text now, so they join.
Which type is best for a phone number?|String|Integer|Boolean|It may start with 0, and you never add it up.`),
cb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: systems, data, society ---- */
c('Truth tables again','AND, OR, NOT.','electric-plug',`
gives 1 for AND and 1 for OR|1 and 1|Both gates are happy.
gives 1 for OR but 0 for AND|1 and 0, 0 and 1|One is enough for OR.
gives 0 for AND and 0 for OR|0 and 0|Nothing is on.`,`
logic gate = a tiny circuit that makes a decision
truth table = a grid of all inputs and the output
AND gate = on only when both inputs are on
OR gate = on when at least one input is on
NOT gate = turns 1 into 0 and 0 into 1
transistor = a tiny switch
Boolean algebra = sums with true and false`,`
A = 1 and B = 0. What is A AND B?|0|1|2|Both must be 1.
A = 1 and B = 0. What is A OR B?|1|0|10|One is enough.
A = 1. What is NOT A?|0|1|−1|It flips it.
How many rows has a truth table with 3 inputs?|8|3|6|2³ = 8.
A = 0 and B = 1. What is NOT (A OR B)?|0|1|01|A OR B is 1, and NOT makes it 0.`),
c('Software that runs the show','You never see it, until it breaks.','desktop-computer',`
is a job of the operating system|sharing memory, looking after files, running printers|It is the boss of the computer.
is utility software|a backup tool, a defrag tool, an anti-virus|It keeps the system healthy.`,`
operating system = the software that runs the computer
driver = software that lets the computer talk to a device
multitasking = running many programs at once
user interface = how you and the computer talk
defragmentation = putting the parts of files back together
open source = with code that anyone can read and change
proprietary = owned by a company that hides the code`,`
Why should you not defrag an SSD?|It does not help, and it wears it out|It is loud|It is illegal|An SSD can jump to any place at once.
What is good about open source?|It is free, and anyone can fix it|It always comes with help|It is secret|But there may be no one to phone.
Which is open source?|Linux|Windows|macOS|It runs most web servers.
What does an incremental backup save?|Only what has changed|Everything|Nothing|It is quicker than a full one.
How does multitasking really work on one core?|It switches so fast that you do not notice|It guesses|It does them all at one time|Each program gets a tiny slice of time.`),
c('Translators: from you to it','All at once, or line by line?','speech-balloon',`
is true of a compiler|it changes all the code at once, it makes a file that runs alone|You do not need it to run the program later.
is true of an interpreter|it runs one line at a time, it stops at the first error|It is handy while you build.`,`
high-level language = code that looks a bit like English
low-level language = code close to what the CPU understands
machine code = the 1s and 0s that the CPU runs
assembly language = short codes such as ADD and MOV
compiler = turns the whole program into machine code
interpreter = turns and runs one line at a time
IDE = a program that helps you to write code`,`
Why do most people use a high-level language?|It is easier to read, write and fix|It is shorter in binary|It is older|One line can do the work of many.
Why use a low-level language?|For full control and speed|For fun colours|To write essays|Such as in a small device.
What does an IDE give you?|An editor, error help and run tools|A fast car|Free music|Colour for each kind of word helps too.
What does a breakpoint do?|It pauses the code so that you can look|It breaks the screen|It ends your lunch|Then you step through line by line.
Which language is Python?|High-level|Machine code|Assembly|It has words such as while and print.`),
c('SQL from memory','SELECT, FROM, WHERE.','card-index-dividers',`
is a word in SQL|SELECT, WHERE, INSERT, UPDATE|They are orders for a database.
is part of a database|a table, a record, a key|They hold the facts.`,`
primary key = a field that is different for each record
foreign key = a field that links to another table
relational database = one with linked tables
query = a question for a database
wildcard = a sign that stands for anything
redundancy = the same data stored more than once
ORDER BY = the words that sort the results`,`
SELECT name FROM pets WHERE age > 5. What do you get?|The names of pets older than 5|All the pets|The ages of pets|Name is the only field that we asked for.
What does SELECT * mean?|Every field|Only stars|The first field|The star is a wildcard.
What goes at the end to sort from high to low?|ORDER BY score DESC|SORT UP|WHERE score|ASC goes from low to high.
Why have more than one table?|To save repeating data|To look big|To hide it|Change it once, and it is right in all places.
What does DELETE FROM users do, with no WHERE?|It wipes every user|Nothing|It deletes one|Always check your WHERE!`),
c('Law, ethics and you','Just because you can...','balance-scale',`
is a UK law about computers|the Data Protection Act, the Computer Misuse Act, copyright law|You can be fined or jailed.
is an ethical question, not a law|should robots do our jobs, is it kind to post this|People will not all agree.`,`
Computer Misuse Act = the law against hacking
Data Protection Act = the law about looking after personal data
copyright = the right to control copies of your work
licence = the rules for using software
e-waste = old electronic things thrown away
privacy = keeping your life to yourself
stakeholder = anyone who is affected`,`
You guess a friend’s password and look at their messages. What is it?|A crime|A joke|Fine|It is unauthorised access under the Computer Misuse Act.
What must a company do with your data?|Keep it safe, and only as long as it needs it|Sell it|Keep it for ever|You can ask to see it.
What is a problem with e-waste?|Poisons leak where it is dumped|It is too light|It floats|Repair it, pass it on or recycle it.
How can tech help the planet?|Video calls in place of flights|Bigger screens|A new phone each year|But data centres use a lot of power.
How do you answer a big ethics question?|Look at each group, then judge|Pick a side in one line|Say it is bad|Owners, workers, users, the planet.`),
c('Artificial intelligence: how much trust?','It sounds sure. Is it right?','robot',`
is a good use for AI|finding tumours in scans, turning speech into text|It is good at patterns.
is a risk of AI|made-up facts, unfair choices, fake videos|People still need to check.`,`
machine learning = when a computer finds rules in data
training data = the examples that an AI learns from
bias = when results are unfair to a group
neural network = layers of sums that copy the way brains learn
hallucination = when an AI makes something up
prompt = what you ask an AI
deepfake = a false video or voice made by AI`,`
An AI learned only from pictures of white faces. What may go wrong?|It does badly on other faces|It works for all|It stops|Fair data makes fairer tools.
Does a chatbot know that it is right?|No, it predicts likely words|Yes, always|Only at night|Check what it says somewhere else.
What should you not do with AI at school?|Hand in its work as yours|Ask it to quiz you|Ask it to explain|It is cheating, and you do not learn.
Who is to blame if a self-driving car crashes?|People still argue about it|The car|The road|Maker, owner or programmer?
What helps to spot a deepfake?|Look for the first source|How funny it is|How many likes it has|Ask who posted it, and why.`),
c('Shrink it: compression','Lose a little, or lose nothing.','package',`
is lossy|JPEG, MP3|Some detail has gone for good.
is lossless|PNG, ZIP|You get back every bit.`,`
lossy = losing some detail to save space
lossless = losing nothing when made smaller
run-length encoding = storing a value and how many times it repeats
Huffman coding = short codes for common letters
stream = to play a file as it arrives
buffer = a small store that stops gaps
artefact = a mark left by too much squashing`,`
Run-length encode AAAABBC.|4A2B1C|A4B2|ABC|Count each run.
Would you use lossy on a program file?|No, it would break|Yes|Only on Monday|Every bit matters in code.
Why does run-length encoding suit a logo?|It has long runs of one colour|It is small|It is round|A photo would not gain much.
What does streaming a film need?|Good bandwidth and small files|A DVD|A printer|The quality drops if the net is slow.
In Huffman coding, which letter gets the shortest code?|The most common one|The last one|A|In English that is often e.`),
c('Shortest path: Dijkstra','Always go on from the nearest.','compass',`
could be solved with a shortest path|a satnav route, sending data over a network|There are places and links with costs.
needs a sort, not a path|a list of names in order, a league table|There is no route in it.`,`
graph = dots joined by lines
node = a dot in a graph
edge = a line between two nodes
weight = the cost of an edge
Dijkstra’s algorithm = a way to find the shortest path
heuristic = a good guess that saves time
visited = already looked at`,`
A to B is 4. A to C is 1. C to B is 2. What is the shortest A to B?|3|4|7|Go through C: 1 + 2.
What does A* add to Dijkstra?|A guess of how far is left|A star chart|More roads|So it looks in the right direction first.
Who thought of Dijkstra’s algorithm?|A Dutch computer scientist|A Greek king|A robot|He did it in about 20 minutes at a café.
What do you put as the distance of nodes not yet reached?|Infinity|0|1|Then any real path is better.
What do satnavs use as weights?|Time or distance|Colour|Height only|A traffic jam makes the weight bigger.`),
c('Recursion, stacks and trees','A function that calls itself.','evergreen-tree',`
is last in, first out|a stack of plates, the undo button|This is a stack.
is first in, first out|a line at a shop, print jobs waiting|This is a queue.`,`
recursion = when a function calls itself
base case = the point where recursion stops
stack = a store where the last in is the first out
queue = a store where the first in is the first out
push = put on top of a stack
pop = take off the top of a stack
binary tree = a tree where each node has at most two branches`,`
f(n) gives 1 if n is 0, or else n × f(n − 1). What is f(4)?|24|10|4|4 × 3 × 2 × 1.
What happens with no base case?|It never stops, until memory runs out|It gives 0|It runs once|It is called a stack overflow.
Push 1, push 2, push 3, pop. What comes out?|3|1|2|The last one in.
In a search tree, where do smaller values go?|To the left|To the right|To the top|So you can search it by halving.
What keeps track of function calls in a computer?|A stack|A queue|A list of names|The latest call is the first to end.`),
c('Mock paper: systems','Name it. Say what it does. Say why it matters.','pencil',`
is a good reason to add more RAM|more programs at once, less use of virtual memory|Things run more smoothly.
is a good reason to use the cloud|get to files anywhere, someone else does the backup|You need the internet, though.`,`
embedded system = a computer inside another device
volatile = lost when the power goes off
optical = read with a laser
magnetic = stored with tiny magnets
capacity = how much it can hold
durable = hard to break
portable = easy to carry`,`
Which is an embedded system?|The computer in a washing machine|A laptop|A server|It does one job.
You have a camera on a bike helmet. Which storage is best?|Solid state|A hard disk|A CD|It is small and does not mind bumps.
A question says: explain two. How many marks for each?|Two: a point and a reason|One|None|Say what, and then so what.
Which is volatile?|RAM|ROM|SSD|It needs power all the time.
What is wrong with: it is faster and better?|It does not say than what, or why|It is too long|Nothing|Compare with something, and give a reason.`),
c('Computing pioneers you should know','Not only men. Not only America.','trophy',`
was a pioneer of code|Ada Lovelace, Grace Hopper, Katherine Johnson|Their work changed what a computer could do.
was a pioneer of the web or the net|Tim Berners-Lee, Vint Cerf, Radia Perlman|They joined the world together.`,`
Ada Lovelace = the writer of the first published program
Alan Turing = the code breaker who asked if machines can think
Grace Hopper = the woman who made an early compiler
Tim Berners-Lee = the man who made the World Wide Web
Hedy Lamarr = the film star who helped to invent a radio trick used later in Wi-Fi
Katherine Johnson = the woman who checked the sums for John Glenn’s flight
Margaret Hamilton = the woman who led the code for the Moon landing`,`
What did Grace Hopper’s team tape into a log book?|A moth|A key|A letter|It had got stuck in the computer. It was a real bug.
What did Tim Berners-Lee do with the web?|He gave it away for free|He sold it|He hid it|It was in 1993, at CERN.
What did Turing’s test ask?|Can you tell if you are talking to a machine?|How fast is it?|Is it alive?|He wrote about it in 1950.
Which country did Clive Sinclair’s home computers come from?|The UK|Japan|Canada|The ZX Spectrum came out in 1982.
What do all of these people share?|They kept asking what if|They were rich|They were quick|You could be next.`),
cb('Spring look back',15,25,'tulip'),
/* ---- summer term: exam focus and beyond ---- */
c('Fix the bug','Read what it says, not what you meant.','bug',`
is a syntax error|a missing bracket, print spelled prnit|The code will not run at all.
is a logic error|a loop that stops one too soon, plus used for times|It runs, but the answer is wrong.
is a run-time error|dividing by zero, opening a file that is not there|It starts well, and then it crashes.`,`
debug = find and fix mistakes
off by one = a loop that goes round once too many or too few
stack trace = the list of lines that led to a crash
print statement = a quick way to see a value
rubber duck = a toy that you explain your code to
unit test = a test for one small part
regression = when a fix breaks something else`,`
for i in range(1, 10): print(i). You want 1 to 10. What is wrong?|It stops at 9|It starts at 0|Nothing|Use range(1, 11).
if x = 5: is wrong. Why?|It needs ==|It needs a comma|x is a letter|One = puts in a value.
total = input("Number?") + 1 crashes. Why?|You cannot add a number to text|The name is bad|1 is too small|Use int() round the input.
avg = a + b / 2 gives the wrong mean. Why?|It divides before it adds|It is too fast|a is missing its value|Use (a + b) / 2.
Why talk to a rubber duck?|Saying it out loud helps you to see the slip|Ducks can code|It is lucky|Many real programmers do it.`),
c('Code golf and clean code','Short is fun. Clear is kind.','flag-in-hole',`
is a clear name for a variable|total_price, player_score|You know what it holds.
is a poor name for a variable|x7, stuff, thing2|Nobody knows what it means.`,`
refactor = make code tidier with no change to what it does
readable = easy for people to follow
comment = a note that the computer skips
convention = a way that most people agree to do it
list comprehension = making a list in one line
library = code that others have written for you
documentation = the guide that comes with code`,`
What does [n * n for n in range(4)] give?|[0, 1, 4, 9]|[1, 4, 9, 16]|[4]|n is 0, 1, 2, 3.
What is the best comment?|One that says why|One on each line|One that repeats the code|The code already says what.
You see the same five lines three times. What should you do?|Make a function|Copy it again|Delete them all|Then a fix is needed in just one place.
Is the shortest code always the best?|No, it must be easy to read|Yes|Only in Python|You will read it again in six months.
What does import random do?|It lets you use a library|It picks a number|It mixes your code|Then random.randint(1, 6) rolls a dice.`),
c('Exam code: strings and files','Slice it, count it, save it.','scroll',`
is a string method|upper(), split(), replace()|You write it after a dot.
is used with a file|open(), close(), readline()|Always close it at the end.`,`
split = cut a string into a list
join = make one string from a list
strip = take spaces off the ends
read mode = opening a file only to look
write mode = opening a file and wiping what was there
append mode = opening a file to add at the end
CSV = a file with commas between the values`,`
What does "a,b,c".split(",") give?|A list of 3 letters|One string|3|It cuts at each comma.
You open a file with "w". What happens to the old text?|It is wiped|It is kept|It is copied|Use "a" to add to the end.
s = "HELLO". What is s[1:3]?|EL|HE|ELL|Places 1 and 2.
How do you count vowels in a word?|Loop over the letters and test each one|Guess|Sort it|if letter in "aeiou": count = count + 1.
Why use with open(...) in Python?|It closes the file for you|It is faster to say|It prints|Even if something goes wrong.`),
c('A simulation: dice, queues, disease','Try it a million times.','game-die',`
is a good thing to simulate|a crash test, the spread of a disease, a new road|It is safer or cheaper than the real thing.
is a part of a simulation|rules, random numbers, starting values|Change them and see what happens.`,`
simulation = a model that runs over time
model = a simpler copy of something real
random = with no pattern
seed = a number that starts a random list
probability = how likely something is
parameter = a setting that you can change
Monte Carlo = using lots of random tries to find an answer`,`
How do you simulate a fair dice in Python?|random.randint(1, 6)|random.dice()|print(6)|It can give 1 and 6 as well.
You roll a fair dice 6,000 times. About how many sixes?|1,000|600|6|One in six.
Are computer random numbers truly random?|No, they come from a sum|Yes, always|Only on phones|They are called pseudo-random.
Why might a model be wrong?|It leaves things out|It is on a screen|It uses maths|All models are simple. Some are still useful.
How can you work out π with random dots?|See what share lands inside a circle|Count to 3|Ask a friend|Times that share by 4.`),
c('The web behind the web','Click. What happens next?','spider-web',`
happens when you open a web page|DNS finds the address, your browser asks the server, the page is drawn|It all takes less than a second.
is a language for the web|HTML, CSS, JavaScript|Structure, style, action.`,`
server = a computer that gives out pages or files
client = a computer that asks
HTTPS = the safe, encrypted way to send web pages
cookie = a small file that a site leaves with you
URL = the full address of a page
cache = a saved copy that makes it faster
API = a way for programs to ask each other for data`,`
What does the padlock in a browser tell you?|The link is encrypted|The site is honest|It is free|A bad site can have one too.
What does a 404 error mean?|The page was not found|You are banned|The screen is broken|The server is there, but the page is not.
What does JavaScript do?|It makes a page react|It sets the colours only|It holds the photos|It runs in your own browser.
Why does a site load faster the second time?|Your browser kept a copy|It knows you|It is smaller|That is the cache.
What is a cookie used for?|To remember you or your basket|To heat the phone|To draw pictures|Some of them follow you from site to site.`),
c('Secret codes for a new age','Lock it with one key. Open it with another.','key',`
is a kind of old code|the Caesar shift, the Vigenère square|A computer can break these in a blink.
is used to keep secrets today|RSA, AES, end-to-end encryption|It would take a computer longer than the age of the universe.`,`
cipher = a way of turning a message into a code
plaintext = the message before it is coded
ciphertext = the message after it is coded
public key = a key that you can give to all
private key = a key that you never share
hash = a fixed code made from data that cannot be turned back
quantum computer = a machine that uses the odd rules of tiny things`,`
Caesar shift of 3: what does CAT become?|FDW|DBU|ZXQ|C to F, A to D, T to W.
A friend wants to send you a secret. Which key do they lock it with?|Your public key|Your private key|Their house key|Only your private key can open it.
How does a site store your password?|As a hash|In plain text|On paper|So even they cannot read it.
What does RSA depend on?|It is hard to split a huge number into its primes|Primes are lucky|The Moon|Multiplying is easy. Going back is not.
What might a big quantum computer do?|Break some of today’s codes|Cook|Read minds|New codes are being made to stand up to it.`),
c('Big O: how does it grow?','Ten times the data. How much more work?','chart-increasing',`
grows fast as the list grows|bubble sort, checking every pair|Double the list, and it takes four times as long.
hardly grows at all|binary search, looking in a hash table|Even a million items is quick.`,`
Big O = how the work grows with the size of the data
constant time = the same however big it is
linear time = twice the data takes twice as long
quadratic time = twice the data takes four times as long
hash table = a store that finds an item straight away
brute force = trying every possible answer
trade-off = giving up one thing to gain another`,`
A linear search takes 2 s on 1,000 items. How long on 2,000, about?|4 s|2 s|8 s|Double the data, double the time.
A bubble sort takes 1 s on 1,000 items. How long on 3,000, about?|9 s|3 s|1 s|3 times the data is 3² times the work.
Each extra bit doubles the number of keys. How many keys has 10 bits?|1,024|20|100|2¹⁰.
How many pairs can 5 people make?|10|25|5|5 × 4 ÷ 2.
What do you often trade for speed?|Memory|Colour|Sleep|A hash table takes more room.`),
c('Phones, watches and things that listen','Small, always on, always near.','mobile-phone',`
is a wearable|a smart watch, a fitness band|You have it on your body.
is part of the Internet of Things|a smart bulb, a fridge that orders milk, a doorbell camera|It is a home object that goes online.`,`
Internet of Things = everyday objects that go online
GPS = finding your place with satellites
Bluetooth = a short-range radio link
NFC = the very short link used to tap and pay
sensor = a part that measures the world
biometrics = using your body as a password
battery life = how long it lasts on one charge`,`
How many satellites does GPS need for a good fix?|At least 4|1|100|Each one tells you how far away you are.
How far does NFC reach?|A few centimetres|A kilometre|Ten metres|That is why you have to tap.
What is a risk of a smart speaker?|It is always listening for its name|It eats food|It gets wet|You can turn off its microphone.
What is a problem with biometrics?|You cannot change your fingerprint if it is stolen|You forget it|It is too long|Many systems use it with a PIN.
Why should you change the password on a new camera?|Everyone knows the one it came with|It is rude|It is pink|Attackers try those first.`),
c('Jobs that use code','A nurse, a farmer and a film maker.','briefcase',`
is a job in tech|a games tester, a data scientist, a network engineer|Some need a degree, and some do not.
is a way into tech|an apprenticeship, a degree, teaching yourself|Show people what you have made.`,`
portfolio = a set of work that shows what you can do
apprenticeship = a job where you learn and get paid
data scientist = a person who finds meaning in data
UX designer = a person who makes apps easy to use
ethical hacker = a person who breaks in with permission
hackathon = an event where teams build something in a day or two
start-up = a small new company`,`
How does a farmer use code?|Drones and sensors check the crops|He does not|To paint barns|Water goes only where it is needed.
What do tech teams value as much as code?|Talking and working together|Being quiet|Typing fast|Most software is made by teams.
What is good to put in a first portfolio?|A small thing that works|A huge thing that does not|A photo of a computer|Say what you made and what you learned.
Do you need to be a maths genius to code?|No, you need to keep trying|Yes|You must be a chess master|Clear thinking matters most.
How do people keep their skills fresh?|They learn new things all the time|They learn once|They guess|Tools change every few years.`),
c('A taste of A level','Machines that could compute anything.','atom-symbol',`
is studied at A level|recursion, trees and graphs, regular expressions|You also build one big project of your own.
is something a Turing machine has|an endless tape, a head that reads and writes|It is a machine in the mind, not a real one.`,`
Turing machine = an idea of the simplest computer
halting problem = the question of whether a program will ever stop
finite state machine = a system that is always in one of a few states
regular expression = a pattern for finding text
object = data and the code that goes with it
class = a plan for making objects
inheritance = when a new class gets what an old one has`,`
Can a program tell if any program will ever stop?|No, Turing proved it|Yes, easily|Only on a Mac|Some things can never be computed.
How many states has a simple turnstile?|Two: locked and unlocked|One|A hundred|A coin or a push moves it from one to the other.
class Dog and then rex = Dog(). What is rex?|An object|A class|A loop|It is one dog made from the plan.
What does the pattern [0-9]+ find?|One or more digits|Only 0 and 9|Letters|The plus means one or more.
What is the A level project like?|You pick a real problem and solve it|You copy a book|You draw|It is worth a fifth of the marks.`),
c('The last checklist','Can you explain it to a friend?','clipboard',`
is a quick mark on paper 1|name a protocol, give a unit bigger than a byte|Do not write a story for one mark.
is a quick mark on paper 2|name a data type, say what a loop does|Then use the time on the long code.`,`
keyword = the exact term that gets the mark
mark scheme = the list of answers that examiners use
command word = the word that tells you what to do
units = MB, Hz and so on, that go after a number
indentation = the space that shows what is inside a loop
annotate = add notes to a diagram
benefit = something good that comes from a choice`,`
You forget the exact Python for something. What can you do?|Write clear pseudocode|Leave it blank|Cry for help|Most of the marks are for the idea.
What should you do with a code answer?|Trace it with one small example|Hope|Make it longer|You will spot the off-by-one.
A question says: discuss. What does it need?|Good points, bad points and a view|A yes|A list of parts|Write in full sentences.
What does state mean?|Just give the answer|Explain it in full|Draw it|One line is enough.
What should you take into the exam?|Black pens and a clear head|A phone|A laptop|Sleep is the best upgrade.`),
c('Grand computing quiz','From bits to brains.','trophy',`
is hardware|a mouse, a CPU, a router|You can touch it.
is software|a browser, a game, an operating system|You cannot touch it.`,`
bit = a single 0 or 1
CPU = the part that carries out instructions
bug = a mistake in code
pixel = one dot in a picture
network = computers joined together
loop = code that repeats
byte = eight bits`,`
How many bits are in 3 bytes?|24|3|11|3 × 8.
What does WWW stand for?|World Wide Web|World Web Wire|Wide Web World|It came out in 1991.
What is the internet, next to the web?|The cables and machines that the web runs on|The same thing|A website|Email and games use it too.
What does HTML stand for?|HyperText Markup Language|High Tech Machine Link|Home Tool Made Large|It marks up the parts of a page.
What is the best thing to make next?|Something that helps someone you know|A virus|Nothing|Small and useful beats big and never done.`),
cb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].computing.days=1;
COURSE[11].art=[
/* ---- autumn term: finish the portfolio ---- */
a('Finish your portfolio','Show how you got there.','file-folder',`
makes a portfolio stronger|notes that explain choices, tests that went wrong, a link to an artist|Examiners want to see you think.
makes a portfolio weaker|empty pages, copied facts with no thoughts|It hides what you can do.`,`
portfolio = all your best coursework in one place
annotation = notes that explain your work
refine = make better bit by bit
sustained = kept going over a long time
mount = to stick work on a clean backing
theme = the big idea that joins your work
outcome = a finished piece`,`
How much of an art GCSE is the portfolio?|60%|10%|100%|The exam piece is the other 40%.
Should you throw away tests that failed?|No, they show what you learned|Yes|Only the red ones|Say what went wrong, and what you did next.
What is the best kind of note?|I used thick paint here because...|This is my picture|Nice!|Explain why, not just what.
What should you do if a page is weak?|Add a new study next to it|Tear it out|Colour it black|You can always build on it.
Who should your portfolio look like it belongs to?|You|Picasso|Your teacher|Your own voice matters most.`),
a('Four things that get marks','Develop, refine, record, present.','clipboard',`
is a way to record ideas|sketches, photos, written notes|This is one of the four aims.
is a way to refine your work|trying three kinds of paper, changing the colours|You test and choose.`,`
assessment objective = one thing that you are marked on
primary source = something that you see for real
secondary source = something from a book or a screen
media = the materials that you use
technique = a way of using materials
critical = thinking about what works and why
personal response = your own answer to a theme`,`
Which of these is a primary source?|A shell in your hand|A photo online|A poster|Real things have more to look at.
How many marks go to each of the four aims?|The same for all|All to one|None|So do not skip any of them.
What does develop mean?|Take an idea further with artists in mind|Print a photo|Start again|Link it, do not copy it.
What is a personal response?|A piece that says something only you would say|A letter|A copy|It should grow from all your studies.
What do you do right after a good experiment?|Write what worked, and use it|Forget it|Hide it|That is refining.`),
a('Catch it moving: gesture','Thirty seconds. Go!','running-shoe',`
helps to draw a moving person|long quick lines, starting with the spine, looking more than drawing|Do not stop for details.
slows a gesture drawing down|rubbing out, drawing each eyelash|Save this for a long study.`,`
gesture drawing = a very fast drawing of a pose
continuous line = drawing without lifting your pen
blind contour = drawing without looking at the paper
proportion = how the sizes of parts fit together
line of action = one curve that runs through a pose
foreshortening = making a part look shorter as it comes at you
negative space = the shape of the gaps`,`
How many heads tall is most adults’ height?|About 7 or 8|About 3|About 12|A small child is about 4 or 5.
Why draw with no rubber?|You keep moving and learn from each line|It is cheaper only|Rubbers smell|Wrong lines help you to find the right ones.
Who drew dancers again and again?|Edgar Degas|Piet Mondrian|Mark Rothko|He caught them stretching and yawning, too.
What does blind contour train?|Your eye|Your ear|Your speed at sums|It looks odd, but it is honest.
What does negative space help with?|Getting the shape right|Mixing green|Glue|Draw the gap between the arm and the body.`),
a('Colour that speaks','Next to each other, colours change.','artist-palette',`
is a pair of opposites on the wheel|red and green, blue and orange, yellow and purple|Side by side they seem to buzz.
is a set of neighbours on the wheel|blue and blue-green, red and red-orange|They feel calm together.`,`
complementary = opposite on the colour wheel
analogous = next to each other on the colour wheel
saturation = how strong a colour is
tint = a colour with white added
shade = a colour with black added
tertiary colour = a mix of a primary and a secondary
optical mixing = when your eye mixes dots of colour`,`
How do you make a colour less bright without black?|Add a little of its opposite|Add water|Add more of it|A touch of green calms a red.
Which colours seem to come forward?|Warm ones|Cool ones|Grey ones|Blue hills look far away.
What are most shadows made of?|Colour, not just grey|Only black|Nothing|Look for blue or purple in them.
Who wrote about how colours change each other?|Josef Albers|Isaac Newton only|Charles Dickens|He painted square inside square.
What does a limited palette do?|It ties a picture together|It ruins it|It makes it cheap only|Try three colours and white.`),
a('Monet and Morisot: paint the light','Quick! The sun is moving.','sunrise',`
is true of Impressionism|quick dabs of paint, working outdoors, scenes of modern life|They wanted the feeling of one moment.
was an Impressionist|Berthe Morisot, Camille Pissarro, Claude Monet|They showed their work together in Paris.`,`
Impressionism = art that catches light and a moment
en plein air = painting outdoors
Salon = the big official art show in Paris
brushwork = the way that paint is put on
series = many pictures of one thing
critic = a person who judges art in print
dab = a quick small touch of paint`,`
Where did the name Impressionism come from?|A rude review of a Monet painting|A king|A shop|It was called Impression, Sunrise. They kept the name.
Why did Monet paint one haystack over and over?|To show how light changes it|He loved hay|He was paid by the stack|Same thing, new hour, new colours.
What new thing helped people to paint outdoors?|Paint in metal tubes|Mobile phones|Oil lamps|You could put it in a bag and go.
What did Berthe Morisot often paint?|Women and children at home and in gardens|Battles|Kings|Women could not sit alone in cafés to paint.
What did Monet paint at the end of his life?|His water lilies|Trains|Boxers|His eyes were failing, and the paintings got bigger and looser.`),
a('After Monet: Cézanne, Seurat, Gauguin','Three men, three new roads.','red-apple',`
is linked to Cézanne|apples on a tilting table, a mountain painted again and again|He built things from blocks of colour.
is linked to Seurat|tiny dots, a Sunday by the river|He used science to mix colour in the eye.`,`
Post-Impressionism = art that came after the Impressionists and went further
pointillism = painting with tiny dots
still life = a picture of things that do not move
plane = a flat surface that faces one way
symbolism = using things to stand for ideas
flat colour = colour with no light and shade
primitive = an old unfair word that was used for art from outside Europe`,`
What did Cézanne tell artists to look for?|The cylinder, the sphere and the cone|The best price|The smile|It led the way to Cubism.
How long did Seurat take over his big Sunday picture?|About two years|One day|Twenty years|It is 3 metres wide.
Where did Gauguin go to paint?|Tahiti|Iceland|Canada|His pictures are bold, but he treated young women there badly.
Can we like the art but not the artist?|People argue about it|No one asks|It is the law|You may have a view of your own.
What do Seurat’s dots do from far away?|They blend|They vanish|They move|Your phone screen works in a similar way.`),
a('The scream: Expressionism','Not how it looks. How it feels.','face-screaming-in-fear',`
is true of Expressionism|wild colour, twisted shapes, strong feeling|The outside shows the inside.
was an Expressionist|Käthe Kollwitz, Ernst Ludwig Kirchner, Franz Marc|Many of them were German.`,`
Expressionism = art that shows strong feeling
distort = twist out of shape
woodcut = a print from a carved block of wood
angst = deep worry
The Bridge = a group of young German artists
degenerate art = the name the Nazis gave to modern art
emotive = making you feel something`,`
Who painted The Scream?|Edvard Munch|Vincent van Gogh|Claude Monet|He was from Norway.
What did Munch say he felt?|A great scream through nature|Hunger|Cold feet|The sky turned blood red.
What did Käthe Kollwitz draw?|Grief, war and the poor|Horses|Gardens|She lost her son in the First World War.
What did the Nazis do with modern art in 1937?|They put it in a show to mock it|They bought it all|They copied it|Over two million people came to see it.
How could you show fear with no face?|Sharp lines and clashing colours|Neat circles|Soft pink|Try it with only marks.`),
a('Cubism: every side at once','Front, side and back on one page.','ice',`
is true of early Cubism|brown and grey, broken shapes, many views|It was like a smashed mirror.
is true of later Cubism|bits of newspaper, brighter colour, simple flat shapes|They began to glue things on.`,`
Cubism = art that shows many views at once
collage = a picture made by sticking things down
fragment = a broken piece
Georges Braque = the man who made Cubism with Picasso
viewpoint = the place that you look from
Guernica = Picasso’s huge painting about a bombed town
monochrome = in one colour`,`
What colours are in Guernica?|Black, white and grey|Red and gold|Blue only|It feels like a newspaper.
How wide is Guernica?|Nearly 8 metres|50 cm|80 metres|You cannot get away from it.
Where did Picasso look for new ideas about faces?|African masks|Cartoons|Coins|Those who made them were not named at the time.
Which picture shocked people in 1907?|Les Demoiselles d’Avignon|The Mona Lisa|Sunflowers|Even his friends thought that he had gone too far.
How do you start a Cubist still life?|Draw it from three places and mix them|Trace a photo|Draw one side|Turn the jug, not just your head.`),
a('Speed! The Futurists','A roaring car is more beautiful than a statue.','racing-car',`
is a way to show movement|repeated outlines, slanting lines, blur|The eye runs along with it.
makes a picture feel still|level lines, a figure in the centre|It feels calm and solid.`,`
Futurism = Italian art that loved speed and machines
Vorticism = a British kind of art with sharp angles
manifesto = a loud list of what a group believes
dynamic = full of energy
diagonal = slanting
Umberto Boccioni = the maker of a striding bronze figure
dazzle ship = a ship painted in stripes to confuse the enemy`,`
What did Giacomo Balla paint with many legs?|A little dog on a lead|A spider|A king|It shows the feet as they run.
What was wrong with some Futurist ideas?|They praised war|They hated colour|They were too quiet|Several of them died in the war that they had wanted.
What did dazzle paint do?|Made it hard to tell a ship’s speed and direction|Hid it|Kept it warm|Artists such as Edward Wadsworth helped.
Which Italian coin has Boccioni’s statue on it?|The 20 cent|The 1 cent|The 2 euro|Look for a striding shape.
How can a photo show speed?|A slow shutter, so that it blurs|A fast shutter only|A smile|Or follow the runner with your camera.`),
a('Bauhaus: art you can sit on','Less, but better.','chair',`
is true of Bauhaus design|simple shapes, no extra decoration, made for factories|Form follows function.
taught at the Bauhaus|Paul Klee, Anni Albers, Wassily Kandinsky|Artists and makers worked side by side.`,`
Bauhaus = a German school of art and design from 1919 to 1933
form follows function = the shape comes from the job
tubular steel = metal pipe bent into furniture
Anni Albers = a weaver who made cloth into modern art
Marianne Brandt = the designer of a famous silver teapot
sans serif = letters with no little feet
modernism = a style that broke with the past`,`
Who closed the Bauhaus?|The Nazis|A flood|The teachers’ union|Many teachers then went to the USA.
What were women often told to study there?|Weaving|Metal|Building|Anni Albers did not want to, and then she became great at it.
Who set up the Bauhaus?|Walter Gropius|Andy Warhol|William Morris|He was an architect.
What did Marcel Breuer use as he bent steel into a chair?|The idea of bicycle handlebars|A spoon|A tree|The Wassily chair is still made today.
Where can you see Bauhaus ideas now?|In flat-pack furniture and app icons|In castles|In lace|Simple, useful, for everyone.`),
a('Mexico: walls and self-portraits','Paint it where everyone can see.','cactus',`
is linked to Frida Kahlo|self-portraits, a monkey, pain from a bus crash|She said: I paint my own reality.
is linked to Diego Rivera|huge murals, workers in factories, the history of Mexico|He wanted art for all, not just the rich.`,`
mural = a painting on a wall
fresco = painting on wet plaster
self-portrait = a picture of yourself by yourself
folk art = art made by ordinary people in an old style
Day of the Dead = the Mexican feast that remembers those who have died
identity = who you are
surreal = strange like a dream`,`
Why did Frida Kahlo begin to paint?|She was stuck in bed after a crash|She won a prize|She was bored at sea|Her mother had a special easel made.
What happened to Rivera’s mural at the Rockefeller Center?|It was destroyed, as it showed Lenin|It fell down|It was stolen|He painted it again in Mexico.
What did Kahlo wear to show her roots?|Traditional Tehuana dress|A suit of armour|A sari|She chose what she wanted to say with it.
What is hard about fresco?|You must finish before the plaster dries|It smells sweet|You need ice|So you work on one patch a day.
What would be in your self-portrait?|Things that tell your story|Only a smile|Nothing|Choose three objects that matter to you.`),
a('Compose it: where does the eye go?','Move it. Crop it. Turn it.','framed-picture',`
is a way to lead the eye|a path, a bright spot, people all looking one way|You are the guide.
is a rule of composition that you can break|the rule of thirds, odd numbers look best|Know it first. Then break it on purpose.`,`
composition = how things are arranged
focal point = where you look first
rule of thirds = placing things a third of the way in
crop = cut off the edges
symmetry = the same on both sides
tension = a feeling that something is about to happen
thumbnail = a tiny quick plan`,`
How many thumbnails should you do before a big piece?|At least five|None|One|Your first idea is rarely your best.
What does a low viewpoint do to a person?|Makes them look powerful|Makes them small|Hides them|A high one makes them look weak.
What does lots of empty space say?|Loneliness or calm|Anger|Noise|Think of one small boat on a wide sea.
How can you check a composition?|Look at it in a mirror|Lick it|Fold it|Fresh eyes see what is wrong.
What does cropping close do?|It makes it feel intense|It makes it far away|It makes it round|Cut off the top of the head and see.`),
a('Winter show: hang it well','Eyes at 1.5 metres.','party-popper',`
helps people to enjoy a show|clear labels, good light, space between pieces|Let each work breathe.
spoils a show|glare on glass, works too high up|People will walk past.`,`
curator = a person who plans a show
hang = to put pictures up
label = the card with the name and the materials
plinth = a block that a sculpture stands on
private view = a party for the first night of a show
spotlight = a strong light on one thing
visitor book = a book for people’s comments`,`
About how high is the middle of a picture in a gallery?|1.5 metres|3 metres|50 cm|It is about eye level.
What goes on a label?|Name, title, date, materials|The price of glue|A joke|Oil on canvas, for example.
What is a good order for a show?|One that tells a story|By weight|A to Z only|Put a strong piece at the start and at the end.
What do you ask your visitors?|What do you see?|Do you like me?|How much?|Their answer may surprise you.
What will you do with what you learn?|Use it in your exam piece|Forget it|Sell it|A show is a test as well.`),
ab('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: the exam paper and new roads ---- */
a('The exam paper is here','Seven starting points. Choose one.','scroll',`
is a good reason to choose a starting point|you have a story about it, you can find it near you, it gives you many ideas|You will live with it for weeks.
is a poor reason to choose a starting point|your friend chose it, it is first on the list|You may run out of ideas.`,`
starting point = the title or idea that the exam gives you
mind map = words that spread out from one idea
prep time = the weeks before the timed exam
timed exam = ten hours of making in quiet
literal = just what it says
lateral = from an unexpected side
mood board = pictures and colours that set a feeling`,`
How long is the timed exam for GCSE art?|10 hours|1 hour|30 minutes|It is split over two or more days.
Can you bring your prep work into the exam?|Yes|No|Only on a phone|But you cannot add to it once the exam starts.
The title is Beneath. What is a lateral idea?|Feelings under a calm face|A box under a table|A cellar|Go past your first thought.
What should you do in the first week?|Draw and take lots of photos|Paint the final piece|Wait|Get more than you need.
What will help you most?|A plan for each week|Luck|Glitter|Write down what will be done by when.`),
a('Mondrian and De Stijl','Red, blue, yellow, black, white.','red-square',`
is true of De Stijl|straight lines, primary colours, no pictures of things|They wanted pure harmony.
was in the De Stijl group|Piet Mondrian, Theo van Doesburg, Gerrit Rietveld|It was a Dutch group that began in 1917.`,`
De Stijl = Dutch for The Style
abstract = not showing real things
grid = lines that cross at right angles
balance = when no part feels too heavy
primary colours = red, blue and yellow
harmony = when all parts sit well together
asymmetry = balance without two matching sides`,`
What did Mondrian paint before his grids?|Trees|Trains|Kings|Look at his trees getting simpler and simpler.
Why did Mondrian fall out with van Doesburg?|He began to use diagonals|He used green paint on his nose|He was late|To Mondrian, slanting lines broke the calm.
What music did Mondrian love?|Jazz|Opera|Hymns|See his Broadway Boogie Woogie.
What did Rietveld make?|A red and blue chair|A bicycle|A clock|It looks like a painting that you can sit on.
Where did Yves Saint Laurent put Mondrian in 1965?|On dresses|On cakes|On cars|They are now in museums.`),
a('Less and less: Minimalism','A box. A line. A light.','white-large-square',`
is a work of Minimalism|a row of metal boxes, a line of bricks, plain light tubes|What you see is what you see.
is the opposite of Minimalism|a gold Baroque ceiling, a crowded comic page|There is so much going on.`,`
Minimalism = art with as little as it can have
Donald Judd = the maker of boxes in a row
Dan Flavin = the artist who used light tubes
Agnes Martin = the painter of very faint grids
industrial = made as in a factory
repetition = doing the same thing again
void = an empty space`,`
What did Carl Andre lay on the floor in 1966?|120 bricks|A carpet of roses|Glass eyes|The papers were cross when the Tate bought it.
Why would an artist not make the work by hand?|The idea matters more|They are lazy|They have no hands|A factory makes it perfect.
What do Agnes Martin’s pale lines make people feel?|Calm|Hunger|Fury|She said that she painted with her back to the world.
What does minimal art make you notice?|The room, the light and yourself|The story|The hero|Walk round it.
How would you make a minimal piece about home?|One object, placed with care|A hundred photos|A long poem|Choose the one thing that says it all.`),
a('Land art','Walk, stack, let it go.','spiral-shell',`
is a work of land art|Spiral Jetty, A Line Made by Walking, an arch of ice|It is made in the land and from the land.
is linked to Christo and Jeanne-Claude|a wrapped bridge, a wrapped coast|They covered big things in cloth.`,`
land art = art made in nature
site-specific = made for one place
temporary = not lasting
Andy Goldsworthy = the artist who works with leaves, ice and stone
Robert Smithson = the maker of Spiral Jetty
Richard Long = the artist who makes art by walking
document = to record with photos or film`,`
What is left of most of Goldsworthy’s work?|Photographs|Bronze copies|Nothing at all|He takes a picture before it melts or blows away.
Where is Spiral Jetty?|In a salt lake in Utah|In the Thames|In a gallery|It was under water for almost 30 years.
How did Richard Long make his famous line in 1967?|He walked up and down until the grass was flat|With a mower|With paint|He took a photo of it. It changed what sculpture could be.
What rule should you follow outdoors?|Do no harm, and pick nothing rare|Take all you can|Use plastic|Let it go back to nature.
What is art about, if it does not last?|Time and change|Money|Nothing|That is what makes it touching.`),
a('The body is the brush','Performance art.','performing-arts',`
is part of performance art|time, the artist’s body, people watching|You had to be there.
is a performance work|The Artist Is Present, Cut Piece|Each one was over when it ended.`,`
performance art = art that is done, not made
Marina Abramović = the artist who sat still and looked at people
Yoko Ono = the artist who let people cut her clothes
endurance = going on when it is hard
audience = the people who watch
live = happening now
prop = an object used in a performance`,`
How long did Abramović sit in the museum in 2010?|Over 700 hours|10 minutes|A day|People queued all night to sit across from her.
What did Yoko Ono’s Cut Piece make people think about?|Trust and harm|Fashion|Tailors|She sat still as strangers used the scissors.
What did Yves Klein use as brushes in 1960?|People covered in blue paint|Brooms|Birds|He had his own blue, too.
How can you keep a performance?|Film it, or write it down|Put it in a frame|You must not|But it is not the same as being there.
Is it still art if you cannot buy it?|Many artists say yes|No|Only in Paris|That was partly the point.`),
a('Op art: Bridget Riley','It moves, but it is flat.','cyclone',`
is a tool of Op art|black and white stripes, wavy lines, shapes that shrink|They trick the eye.
was an Op artist|Bridget Riley, Victor Vasarely|Op is short for optical.`,`
Op art = art that tricks the eye
illusion = something that is not as it seems
contrast = a strong difference
afterimage = what you still see when you look away
gradation = a slow change from one thing to another
vibrate = seem to shake
rhythm = a pattern that repeats and flows`,`
What did Bridget Riley use at first?|Only black and white|Only gold|Clay|She began to use colour later in the 1960s.
Who paints most of Riley’s big works?|Her helpers, from her exact plans|A robot|Children|She works out each curve first.
What happened when Op art got famous?|Shops copied it on to dresses|It was banned|It was lost|Riley was not happy about it.
How do you make a flat square look like a ball?|Bend the lines and squeeze them at the edges|Add a face|Cut it|Try it with a chequered grid.
Which part of you does Op art work on?|Your eyes and brain|Your nose|Your feet|You cannot stop it, even when you know the trick.`),
a('Street art','Who owns a wall?','brick',`
is a street art method|a stencil, a paste-up, a spray can|It has to be quick.
is a street artist|Lady Pink, JR, Blek le Rat|Their gallery is the city.`,`
stencil = a cut-out shape to paint through
tag = a quick written name
paste-up = a poster glued to a wall
commission = to pay an artist to make something
vandalism = damage to things that belong to others
satire = making fun to make a point
gentrification = when an area gets trendy and too dear for those who lived there`,`
What did Banksy’s picture do after it was sold in 2018?|It shredded itself|It sang|It caught fire|It was then worth even more.
What does JR paste up?|Huge photos of ordinary faces|Maps|Adverts|He has covered a favela, a wall and a ship.
Is street art legal?|Only if the owner says yes|Always|Never|Many towns now have legal walls.
Where did graffiti art grow up in the 1970s?|On New York trains|In Rome|In Tokyo|Lady Pink was one of the few girls doing it.
What makes a good stencil?|Bold shapes joined by bridges|Tiny details|Thin wet paper|Without bridges, the middle of an O falls out.`),
a('Bottle tops into gold: El Anatsui','Africa now.','glowing-star',`
is an artist from Africa or with African roots|Yinka Shonibare, Njideka Akunyili Crosby, Chéri Samba|They tell their own stories.
is used by El Anatsui|bottle tops, copper wire|Hundreds of tiny parts make one great cloth.`,`
El Anatsui = the artist from Ghana who works in Nigeria
kente = bright woven cloth from Ghana
batik = cloth with a pattern made with wax
upcycle = turn waste into something better
drape = to hang in folds
heritage = what is passed down to you
diaspora = people spread round the world from one homeland`,`
What do El Anatsui’s bottle tops hint at?|The trade in drink and slaves|Football|The seaside|Rum was part of that cruel trade.
Why does his work look new each time it is hung?|It can fold in any way|It is repainted|It melts|He lets the gallery choose.
What cloth does Yinka Shonibare use?|Wax print that looks African but was made in the Netherlands|Silk from Rome|Denim|It asks what is African, and what is not.
What did Shonibare put in a bottle?|A model of Nelson’s ship|A letter|A snake|It stood in Trafalgar Square.
What could you upcycle?|Crisp packets, tickets, lids|New paint|Gold|Collect a hundred of one thing and see what it can be.`),
a('Portraits with a camera','Wait for the real face.','camera',`
is a kind of light for a portrait|a window at the side, a ring light, the low sun|Light makes the mood.
is a famous portrait photographer|Dorothea Lange, Annie Leibovitz, Zanele Muholi|They show more than a face.`,`
aperture = the hole that lets light in
depth of field = how much is sharp from front to back
bokeh = the soft blur behind a person
shutter speed = how long the light comes in
sitter = the person in a portrait
candid = taken without a pose
environmental portrait = a picture of someone in their own place`,`
How do you blur the background?|Use a wide aperture|Shake the camera|Close your eyes|A low f-number, such as f/2.
Who took Migrant Mother in 1936?|Dorothea Lange|Ansel Adams|Man Ray|It showed the Great Depression to the world.
Where should the sharpest point be?|On the eyes|On the ears|On the wall|That is where we look first.
What must you ask before you take a portrait?|If they are happy with it|How old the camera is|Nothing|And ask before you share it, too.
What does Zanele Muholi do with contrast?|Makes dark skin richer and stronger|Hides the face|Makes it pale|It is a proud choice.`),
a('Art that needs you','Take one. Add one. Change it.','candy',`
is a work that people join in with|a white room filled with dot stickers, a pile of sweets to take, a wish tree|It is not finished until you come.
is a rule in an old-style gallery|do not touch, speak softly|Some artists like to break these.`,`
participation = joining in
interactive = changing when you do something
installation = art that fills a space
community art = art made with the people of a place
collaborate = work together
ephemeral = lasting a very short time
Ai Weiwei = the Chinese artist who filled a hall with clay seeds`,`
How many clay sunflower seeds did Ai Weiwei show in London?|100 million|100|10,000|Each one was painted by hand.
What did Félix González-Torres ask people to do with his sweets?|Take one|Count them|Hide them|The pile shrank like his partner, who was dying.
What did Yayoi Kusama give children to put in a white room?|Coloured dots|Paint guns|Balloons|After weeks there was no white left.
What did Jeremy Deller do for the centenary of the Somme?|Sent silent men in uniform into the streets|Built a wall|Made a film of a cat|Each gave out a card with the name of a dead soldier.
What could your class make together?|One huge picture, a square each|Nothing|A test|Agree on one rule, and let the rest be free.`),
a('Make it move: animation','Twelve pictures. One second.','clapper-board',`
is a kind of animation|stop motion, hand drawn, computer made|They all trick your eye.
is a rule for good animation|squash and stretch, slow in and slow out|These make it feel alive.`,`
frame = one still picture in a film
storyboard = a plan of a film in drawings
stop motion = moving a model a tiny bit for each photo
key frame = the main poses in a move
onion skin = seeing the last drawing under the new one
rotoscope = drawing over real film
frame rate = how many pictures there are each second`,`
At 12 frames a second, how many drawings make 5 seconds?|60|17|12|12 × 5.
Who made Wallace and Gromit?|Nick Park|Walt Disney|Hayao Miyazaki|You can see thumb prints in the clay.
Which film studio did Miyazaki start?|Studio Ghibli|Pixar|Aardman|Spirited Away won an Oscar.
Who made the oldest animated feature that still exists?|Lotte Reiniger|Walt Disney|Tim Burton|It was made in 1926 with cut-out shadows.
Why do cartoon balls go flat when they hit the ground?|It shows weight and bounce|The pen slipped|To save ink|That is squash and stretch.`),
ab('Spring look back',15,25,'tulip'),
/* ---- summer term: the exam piece and after ---- */
a('Ten hours: use them well','Big shapes first. Details last.','hourglass-done',`
is a job for hour one|laying out tools, drawing the big shapes|Get it all on the page.
is a job for the last hour|sharp highlights, cleaning the edges, signing it|Small things that make it sing.`,`
underpainting = a first thin layer that maps light and dark
block in = put down the big shapes
layer = one coat on top of another
highlight = the lightest spot
glaze = a thin see-through layer of paint
pace = how fast you work
contingency = a plan for when things go wrong`,`
Your paint is still wet and you need to go on. What do you do?|Work on another part|Blow on it for an hour|Give up|Plan the drying time.
You make a big mistake in hour six. What is best?|Step back, and work it in|Start again|Cry|Many great paintings have changes under them.
What must you do before the day?|Try out each part of it|Nothing|Finish the piece|A full test in small size saves you.
Can your teacher tell you what to do in the exam?|No|Yes|Only about colour|It must be your own work.
What if you finish early?|Look from far away, and improve|Leave|Add glitter|Turn it upside down and check the balance.`),
a('Mood: how colour tells a story','Blue for sad? Not always.','rainbow',`
can feel tense|sharp angles, harsh red, deep shadow|They put you on edge.
can feel gentle|soft edges, pale tints, round shapes|They let you rest.`,`
mood = the feeling of a picture
palette = the set of colours that you use
chiaroscuro = strong light against dark
tone = how light or dark something is
atmosphere = the feeling in the air
muted = soft and not bright
clash = when colours fight`,`
What colour means mourning in much of China and India?|White|Black|Pink|Colours do not mean the same all over the world.
What was Picasso’s Blue Period about?|Poverty and sadness|The sea|Blueberries|A close friend had died.
How do you make a night scene glow?|Put one warm light in cool dark|Use only black|Leave it white|Think of a window in the snow.
Which picture is likely to feel hot?|Orange land under a yellow sky|Grey sea|Green wood|You can almost feel it.
How do film makers use colour?|They tint whole scenes|They cannot|They paint the actors|Teal and orange is on many posters.`),
a('Thread as line','Stitch it. Rip it. Mend it.','thread',`
is a stitch|running, chain, satin, French knot|Each one makes a new mark.
is an artist who uses thread|Tracey Emin, Chiharu Shiota, Louise Bourgeois|Cloth can hold a memory.`,`
embroidery = drawing with thread
appliqué = sewing one cloth on top of another
felt = wool rubbed until it sticks together
weave = cross threads over and under
visible mending = fixing clothes so that the mend is a feature
sampler = a cloth that shows many stitches
arpillera = a sewn picture from Chile that told of missing people`,`
What did women in Chile sew in the 1970s?|Pictures about people taken by the state|Flags for the army|Sails|It was a safe-looking way to tell the truth.
What does Chiharu Shiota fill rooms with?|Webs of red or black thread|Water|Paper boats only|You walk through them as if in a dream.
What is boro?|Old Japanese cloth mended again and again|A dance|A paint|Poor families passed it down.
Why was sewing left out of fine art for so long?|It was seen as women’s work|It is easy|It rots|Artists have fought to change that.
What is a free-motion stitch?|Drawing with a sewing machine|Sewing with no thread|A song|Move the cloth like paper under a pen.`),
a('Pots with stories: Grayson Perry','Beautiful, until you look closely.','amphora',`
is a way to decorate clay|sgraffito, slip, a transfer print|Do it before or between firings.
is a kind of clay|porcelain, stoneware, earthenware|Each is fired at its own heat.`,`
sgraffito = scratching through a layer to show the clay
slip = runny clay used like paint or glue
glaze = the glassy coat on a pot
kiln = the very hot oven for clay
bisque = clay that has been fired once
coil = a long roll of clay
Alan Measles = Grayson Perry’s teddy bear`,`
What did Grayson Perry win in 2003?|The Turner Prize|An Oscar|The Booker Prize|He was the first to win it for pots.
What does Perry like to talk about in his art?|Class, taste and being a man|Weather|Horses|His tapestries follow a man through his life.
What will happen to clay with an air bubble in the kiln?|It may crack or burst|It floats|It turns blue|Damp clay is the main danger.
Which old culture put stories on its pots?|The Greeks|The Martians|The Vikings mostly|Black and red figures ran round the sides.
What is kintsugi?|Mending a pot with gold|Smashing a plate|Painting a fan|The crack becomes the best part.`),
a('Glass, light and colour','Paint with the sun.','church',`
is a place to see great stained glass|Chartres, Sainte-Chapelle, Coventry|Old or new, it fills the room with colour.
is a glass artist|Dale Chihuly, John Piper, Louis Comfort Tiffany|They work with light itself.`,`
stained glass = pieces of coloured glass in a pattern
lead came = the strips that hold the glass
blown glass = hot glass shaped with breath
molten = melted by great heat
translucent = letting light through but not clear
fuse = join by melting
annealing = cooling glass very slowly so that it does not crack`,`
What were the pictures in church windows for, long ago?|To tell Bible stories to people who could not read|To keep out wolves|To sell things|They were like comics made of light.
What makes glass blue?|Cobalt|Salt|Milk|Gold can make it red.
Why does Dale Chihuly lead a team?|He lost the sight in one eye and cannot blow glass safely|He is a king|He is shy|He draws, and they make.
What is Gerhard Richter’s window in Cologne made of?|Over 11,000 plain coloured squares|One face|Bottles|A computer mixed up the order.
How can you try stained glass at school?|Black card and coloured film|Real lead|Sand and a match|Tape it to a window and wait for the sun.`),
a('Zaha Hadid: buildings that flow','Why have corners?','building-construction',`
was designed by Zaha Hadid|the London Aquatics Centre, a fire station in Germany, an opera house in China|She loved curves and sharp points.
is part of an architect’s job|drawing plans, making models, thinking about light|It is art that people live in.`,`
architect = a person who designs buildings
Zaha Hadid = the architect born in Iraq who won the top prize
façade = the front of a building
cantilever = a part that sticks out with nothing under it
concept = the main idea
brutalism = a style of big bare concrete
model = a small version`,`
What was Zaha Hadid first to do in 2004?|Be the first woman to win the Pritzker Prize|Build a bridge|Draw a house|It is like a Nobel Prize for buildings.
Why were many of her early designs never built?|People thought that they could not be done|She lost them|They were too small|Computers caught up with her ideas.
What did she study before buildings?|Maths|Cooking|Law|It shows in the curves.
What is the roof of the London Aquatics Centre like?|A wave|A box|A cone|It was built for the 2012 Olympics.
What should you ask when you design a space?|How will people feel in it?|How do I look?|Who will clean my car?|Walk through it in your mind.`),
a('Draw for a child: picture books','Every page must turn.','open-book',`
is a picture book artist|Quentin Blake, Shirley Hughes, Eric Carle|You may know their work from when you were small.
is a tool of a picture book|a page turn that surprises, words and pictures that say different things|The child spots what the words do not say.`,`
illustrator = a person who draws for books
spread = two pages side by side
dummy book = a rough copy to test the page turns
vignette = a small picture with no edges
character sheet = drawings of one person from all sides
wordless = with no text
endpapers = the pages stuck inside the covers`,`
How did Eric Carle make The Very Hungry Caterpillar?|He painted tissue paper and cut it up|He used clay|He took photos|The holes in the pages came from a hole punch.
How many pages do most picture books have?|32|100|7|It comes from how the big sheets fold.
What is Quentin Blake’s line like?|Scratchy, quick and alive|Straight and slow|Thick and gold|It looks as if he just jotted it down.
How do you keep a character the same on each page?|Make a character sheet|Trace a dog|Guess|Head shape, clothes, and two or three clear marks.
Who is the best judge of your picture book?|A small child|A bank|A critic only|Read it out loud and watch their eyes.`),
a('Whose is it? Museums and stolen art','Look at the label. What does it leave out?','classical-building',`
has been argued over for years|the Parthenon Marbles, the Benin Bronzes|People ask for them to go home.
is a job in a museum|a curator, a conservator, a guide|They care for objects and tell their stories.`,`
Benin Bronzes = metal plaques taken by British troops in 1897
Parthenon Marbles = Greek carvings kept in London
repatriation = giving things back to where they came from
provenance = the story of who has owned a thing
conservator = a person who mends and saves old art
colonial = from a time when one country ruled another
loot = to steal in a war`,`
Where is Benin City?|In Nigeria|In Greece|In Peru|Several museums have now given bronzes back.
What is one reason that people give for keeping things in big museums?|Many people can see them|They are heavy|They are ugly|Others say that this is not fair.
What did the Nazis do with a lot of art owned by Jewish families?|They stole it|They painted over it|They hid it for them|Some of it is still being given back.
What did Fred Wilson do in a museum in 1992?|He put slave chains next to fine silver|He slept|He painted the roof|It showed what the museum had not said.
What would you ask of any old object?|Who made it, and how did it get here?|Is it shiny?|Can I touch it?|Try it on your next visit.`),
a('What is it worth?','A banana. Some tape. Millions.','banana',`
can make art cost more|a famous name, few works for sale, a good story|It is not only about skill.
is a way to spot a fake|test the paint, check the records, look under it with X-rays|A colour made in 1950 cannot be on a picture from 1650.`,`
auction = a sale where the highest bid wins
forgery = a fake made to cheat people
original = the first and only one
edition = a set number of prints
dealer = a person who buys and sells art
value = what something is worth to someone
Turner Prize = a famous British art prize`,`
What did Maurizio Cattelan tape to a wall in 2019?|A banana|A fish|A coin|One was sold for over 6 million dollars in 2024.
Who made fake Vermeers and fooled the Nazis?|Han van Meegeren|Rembrandt|Banksy|He had to paint one in jail to prove that he was the faker.
What does 5/50 on a print mean?|It is number 5 of 50|It costs £5|It is half done|Fewer copies often means a higher price.
What did Van Gogh earn from his art in his life?|Very little|Millions|A palace|Fame came after he had died.
Is the most costly art always the best?|No|Yes|Only in gold frames|What do you think makes art good?`),
a('Can a machine make art?','You press the button. Who is the artist?','robot',`
is a point for AI art|anyone can try out ideas, it can suggest things that you did not think of|It is a tool, some say.
is a point against AI art|it learned from artists who were not asked, it has no feelings to share|Some artists have gone to court.`,`
generative art = art made with rules or code
prompt = the words that you give to an AI
Harold Cohen = the artist who made a drawing program in the 1970s
algorithm = a set of rules
copyright = the right to control your own work
authorship = who made it
digital = made with a computer`,`
What was AARON?|A program that drew by itself|A painter in Rome|A robot dog|Harold Cohen worked on it for over 40 years.
What did people fear in 1839 that would kill painting?|The camera|The pencil|The train|Painting changed. It did not die.
What must you do if you use AI in your coursework?|Say so clearly|Hide it|Nothing|The work that is marked must be your own.
Who are Refik Anadol’s partners in his moving walls?|Data and AI|Horses|Clay|He turns millions of pictures into waves.
What can you do that a machine cannot?|Live your own life, and show it|Draw a cat|Mix blue|That is why your story matters.`),
a('Jobs for people who look','Art is in everything that somebody made.','briefcase',`
is a job in the arts|set designer, tattoo artist, art therapist, games artist|Someone gets paid to do each one.
is a good step after GCSE|an art A level, a foundation course, an apprenticeship in design|There is more than one way in.`,`
freelance = working for yourself
art therapist = a person who helps people through making art
foundation course = a year to try all kinds of art
client = the person who pays for the work
invoice = a bill that you send
set designer = a person who makes the world on a stage
brief = what the client asks for`,`
What is in a good college portfolio?|10 to 20 of your best and most different works|Every work since you were 5|One poster|Include some sketchbook pages.
Which big business has thousands of UK artists?|Video games|Coal|Fishing|They make worlds, people and light.
What should you agree before you start a paid job?|The price and the date|The weather|Your star sign|Put it in writing.
What can an artist do in a hospital?|Help people to feel calm and heard|Do operations|Mend beds|Good art can make a ward less scary.
What if you do not want an art job?|You still know how to look, think and make|Then it was a waste|Burn it|Keep a sketchbook for life.`),
a('Grand art quiz','From cave to code.','trophy',`
is a primary colour in paint|red, yellow, blue|You cannot mix them from others.
is a secondary colour|green, orange, purple|Mix two primaries.`,`
sculpture = art that you can walk round
portrait = a picture of a person
landscape = a picture of a place
abstract = not showing real things
sketch = a quick drawing
gallery = a place to see art
canvas = cloth for painting on`,`
Who painted the Sistine Chapel ceiling?|Michelangelo|Leonardo|Picasso|It took him about four years.
Who painted Girl with a Pearl Earring?|Vermeer|Monet|Kahlo|No one knows who she was.
How old are some cave paintings?|Over 40,000 years|200 years|2,000 years|People have always needed to make art.
What is the best way to get better at drawing?|Draw a little every day|Buy better pens|Wait|Look, look, look, draw.
What should you do on a page that scares you?|Make a mark|Close the book|Ask for a new one|The worst page is an empty one.`),
ab('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].art.days=1;
COURSE[11].dt=[
/* ---- autumn term: exam theory and food ---- */
d('One subject, many skills','Core, special, and making.','toolbox',`
is a material group in the exam|timbers, metals, polymers, textiles|You learn all of them, and one in depth.
is a thing that you do in your project|find a problem, make a model, test with users|It is half of your grade.`,`
core knowledge = what every designer should know
specialist = deep in one area
NEA = the big project that you do in school
context = the setting that the project starts from
prototype = a first working version
specification = the list of what a product must do
evaluate = judge how well it works`,`
What share of the D&T GCSE is the project?|50%|5%|100%|The rest is one written paper.
What do the maths questions test?|Area, cost, angles, scale|Only times tables|Nothing real|They are all about making things.
What should you do with a product in front of you?|Ask who it is for and why it is made that way|Break it|Hide it|Try this with a kettle.
What does an exam sketch need?|Clear lines and labels|Shading in gold|A frame|Notes can get as many marks as the drawing.
What is the best way to revise materials?|Name one, its use and why|Read a list once|Smell them|Oak, a table, hard and strong.`),
d('New ways to make','Robots, 3D printing, and one of each.','robot',`
is good about robots in a factory|they do not get tired, they are very exact, they can do unsafe jobs|But they cost a lot, and people may lose work.
is a newer way to pay for an idea|crowdfunding, a co-operative|Many people each put in a little.`,`
automation = machines doing work with few people
crowdfunding = raising small sums from many people online
co-operative = a business owned by the people who work in it
flexible manufacturing = machines that can switch jobs fast
lean manufacturing = making with as little waste as possible
just in time = parts come right when they are needed
technology push = a product that comes from a new invention`,`
What is market pull?|People want it, so firms make it|A strong magnet|A sale|Lighter phones came from what users asked for.
What is a risk of just in time?|One late lorry stops the factory|Too much stock|Too many parts|A storm or a virus can break the chain.
How did 3D printing change medicine?|Limbs and jaw parts made to fit one person|It cures colds|It prints doctors|Each one can be different at no extra cost.
What is a virtual enterprise?|A business run mostly online|A ship|A game|It needs no shop.
Who might lose from automation?|Workers with simple repeated jobs|Robots|Nobody|New jobs come too, but they need new skills.`),
d('People, culture and design','A good idea here may be a bad one there.','busts-in-silhouette',`
is a reason to change a product for another country|colours mean different things, plugs differ, words may be rude|Always ask people who live there.
is a trend that shapes design|people living longer, more people living alone, care for the planet|Products follow how we live.`,`
fashion = what is popular for a while
trend = the way that things are moving
culture = the ideas and habits of a group
faith = what a person believes
inclusive = made for as many people as possible
exclusive = made for a few
obsolete = out of date and no longer used`,`
What is planned obsolescence?|Making things to wear out or go out of date|Making things to last|A discount|Sealed-in batteries are an example.
What is fast fashion?|Cheap clothes made and thrown away quickly|Running shoes|Racing|It takes thousands of litres of water to make one cotton T-shirt.
Which law helps people to mend things?|The right to repair|The Riot Act|The Poor Law|Makers of some goods must sell spare parts.
How can a kettle be more inclusive?|A light body, a big handle and a clear water line|Gold paint|A longer name|It then helps everyone.
Why is a white wrapper on a gift a problem in some places?|White can mean death there|It gets dirty|It is dear|Do your homework first.`),
d('Power: make it, store it','Turn a turbine. Fill a battery.','battery',`
turns a turbine to make power|falling water, wind, steam|Then a generator spins.
stores energy|a battery, a wound spring, a high lake|It is there when you need it.`,`
turbine = a wheel with blades that is turned by a flow
generator = a machine that turns motion into electricity
kinetic pumped storage = pumping water up a hill to use later
pneumatic = worked by squashed air
hydraulic = worked by squashed liquid
alkaline battery = a common throw-away battery
rechargeable = able to be used again and again`,`
What makes the steam in a nuclear power station?|Heat from splitting atoms|Burning coal|The Sun|Then it turns a turbine like the rest.
When do we pump water up to a high lake?|At night, when power is cheap|At tea time|Never|At peak time, we let it run down.
What is good about hydraulics?|A small push can lift a great load|It is silent|It uses no oil|Diggers and car brakes use it.
Why do solar panels need batteries?|There is no sun at night|To look good|To cool them|Or they can sell power to the grid.
What is a downside of lithium batteries?|Mining harms land, and they can catch fire|They are too heavy to lift|They are green|Take old ones to a recycling point.`),
d('Input, process, output: exam level','Sense it. Think. Act.','electric-plug',`
is an input part|a light sensor, a switch, a thermistor|It tells the system what is going on.
is an output part|a buzzer, a motor, a lamp|It does something in the real world.
is a process part|a microcontroller, a timer chip|It decides what to do.`,`
LDR = a part whose resistance drops in bright light
thermistor = a part whose resistance changes with heat
microcontroller = a tiny computer on one chip
flowchart = a drawing of the steps in a program
open loop = a system with no feedback
closed loop = a system that checks its own output
PCB = the board that holds and joins the parts`,`
What is an oven thermostat?|A closed loop|An open loop|A gear|It checks the heat and turns itself on or off.
What does a counter in a flowchart need?|Add 1 and check if it has reached the target|A clock face|A buzzer|Then it goes to the next step.
Why use a microcontroller?|You can change the code, not the wires|It is bigger|It needs no power|One chip can do the work of many.
What does a resistor protect?|An LED from too much current|You from rain|A battery from cold|Without it, the LED burns out.
What does a transistor do in a night light?|It acts as a switch|It makes sound|It stores light|A tiny current turns on a bigger one.`),
d('Moving parts: exam level','Change the kind, the size or the direction.','gear',`
is a kind of motion|linear, rotary, oscillating, reciprocating|Straight, round, swinging, back and forth.
is a mechanism that changes motion|a cam and follower, a rack and pinion, a crank and slider|One kind goes in, another comes out.`,`
linear = in a straight line
rotary = round and round
oscillating = swinging from side to side
reciprocating = back and forth in a line
mechanical advantage = load ÷ effort
velocity ratio = how far or how fast one part moves next to another
idler = a gear in the middle that keeps the direction the same`,`
Load 300 N, effort 100 N. What is the mechanical advantage?|3|200|0.3|300 ÷ 100.
A gear with 15 teeth turns one with 45. What is the gear ratio?|3:1|1:3 faster|60:1|It turns 3 times slower, but with 3 times the turning force.
The driver turns at 90 rpm with a 3:1 ratio. How fast is the output?|30 rpm|270 rpm|93 rpm|90 ÷ 3.
What does an idler gear do?|It lets both outer gears turn the same way|It speeds things up|It breaks|It does not change the ratio.
Which lever is a wheelbarrow?|Second class|First class|Third class|The load is in the middle.`),
d('Polymers in your life','Heat it once, or again and again?','shopping-bags',`
softens when heated again|acrylic, polypropylene, PET, HIPS|These are thermoforming plastics.
stays hard for ever once it is set|epoxy resin, melamine, urea formaldehyde|These are thermosetting plastics.`,`
polymer = a long chain of small molecules
thermoforming = able to be heated and shaped again
thermosetting = set for good once it is heated
injection moulding = pushing melted plastic into a mould
vacuum forming = sucking a hot sheet down over a shape
blow moulding = blowing air into hot plastic to make a bottle
extrusion = pushing plastic through a shaped hole`,`
Which plastic makes drinks bottles?|PET|Melamine|Epoxy|It is clear, tough and easy to recycle.
Why are plugs made of urea formaldehyde?|It does not melt, and it does not conduct|It is soft|It is see-through|Thermosets are good near heat.
How are window frames of uPVC made?|Extrusion|Blow moulding|Carving|One long shape comes out, and it is cut.
Why does a vacuum forming mould need sloping sides?|So that the plastic comes off|To look nice|To save air|This slope is called a draft angle.
How is a Lego brick made?|Injection moulding|Vacuum forming|Weaving|It is exact to a few thousandths of a millimetre.`),
d('Vitamins and minerals','Tiny amounts. Big jobs.','carrot',`
is a vitamin that dissolves in water|vitamin C, folate, thiamin|Boiling can wash them away.
is a vitamin that dissolves in fat|vitamin A, vitamin D, vitamin K|Your body can store these.
is a mineral|iron, calcium, sodium|You need them in small amounts too.`,`
deficiency = not having enough of something that you need
anaemia = tiredness from too little iron
scurvy = bleeding gums from too little vitamin C
rickets = soft bent bones from too little vitamin D
osteoporosis = weak bones in later life
fortified = with extra vitamins added
antioxidant = something that protects your cells`,`
What helps your body to take in iron from plants?|Vitamin C|Tea|Salt|Have orange juice with your beans.
Where do we get most of our vitamin D?|Sunlight on skin|Water|Bread only|In winter, many people in the UK take a tablet.
How do you keep vitamin C in greens?|Steam them for a short time|Boil them for an hour|Soak them overnight|Cut them just before you cook.
Who needs extra folate?|Women who hope to have a baby|Toddlers only|Nobody|It helps the baby’s spine to form.
How much salt should an adult have at most each day?|6 g|60 g|0 g|That is about one teaspoon.`),
d('Sauces that behave','Stir. Then stir again.','pot-of-food',`
is thickened with starch|white sauce, gravy, custard made from powder|The grains swell and burst.
is an emulsion|mayonnaise, hollandaise|Egg yolk holds the oil and water together.`,`
roux = equal fat and flour cooked together
gelatinisation = when starch grains swell and thicken a liquid
emulsion = tiny drops of oil held in water
reduction = boiling a sauce to make it thicker
lecithin = the part of egg yolk that holds oil and water together
consistency = how thick or thin something is
viscosity = how slowly a liquid flows`,`
At what heat does starch start to thicken?|About 60 °C|0 °C|200 °C|It is done by 100 °C.
Why must you stir a white sauce?|To stop lumps|To cool it|To add air only|Starch sinks and sticks to the bottom.
How do you turn a white sauce into a cheese sauce?|Take it off the heat and stir in cheese|Boil it with cheese for an hour|Freeze it|Too much heat makes the cheese stringy.
Your mayonnaise splits. How can you save it?|Whisk it slowly into a fresh yolk|Heat it|Add salt|The oil went in too fast.
How do you make a sauce with no flour or fat?|Purée cooked vegetables|Use sand|You cannot|A tomato sauce is one.`),
d('Pastry and bread','Cold hands for one. Warm hands for the other.','bread',`
needs to stay cold|shortcrust pastry, puff pastry|Warm fat makes it greasy and tough.
needs warmth|yeast, bread dough as it rises|Yeast is alive, and it likes about 37 °C.`,`
gluten = the stretchy protein in wheat dough
shortening = when fat coats the flour and makes a crumbly bite
lamination = folding fat into many layers
proving = letting dough rise for the last time
kneading = pushing and folding dough to build gluten
blind baking = cooking a pastry case with no filling
fermentation = when yeast makes gas from sugar`,`
Which flour is best for bread?|Strong flour|Soft cake flour|Cornflour|It has more protein, so there is more gluten.
What is the ratio of fat to flour in shortcrust?|1:2|2:1|1:10|100 g of fat to 200 g of flour.
What makes puff pastry rise?|Steam between the layers|Yeast|Baking powder|Each layer lifts.
Why do you rest pastry in the fridge?|The gluten relaxes, so it will not shrink|It likes the dark|To dry it|And the fat gets firm again.
What happens to yeast at 60 °C?|It dies|It grows faster|It turns to flour|So do not use boiling water.`),
d('From field, sea and lab','Who grew it? Who changed it?','sheaf-of-rice',`
is primary processing|milling wheat, washing potatoes, making milk safe|It makes the raw food ready to use.
is secondary processing|baking bread, making cheese, making jam|It turns it into a new food.`,`
primary processing = making raw food ready to use
secondary processing = turning it into a new product
pasteurised = heated for a short time to kill germs
homogenised = with the fat broken up so that it does not float
UHT = milk heated very hot for a few seconds
Red Tractor = a label that shows food was made to UK standards
traceability = knowing where food has come from`,`
What temperature is milk heated to when it is pasteurised?|72 °C for 15 seconds|20 °C for an hour|200 °C|Then it is cooled fast.
Why does UHT milk keep for months?|It is heated to about 135 °C and sealed|It has no fat|It is frozen|But the taste changes a little.
What is rennet for?|It makes milk set into curds for cheese|It sweetens jam|It colours bread|There is a kind for vegetarians too.
What makes jam set?|Pectin, sugar and acid|Flour|Eggs|Lemon juice helps strawberries.
What is good about buying food in season?|It is fresher and has fewer food miles|It is always bigger|It is blue|Strawberries in June!`),
d('Cook for the test','Three hours. Three dishes.','cook',`
is a high-skill task|making fresh pasta, boning a chicken, puff pastry|It shows what you can do.
is a low-skill task|opening a tin, grating cheese|It will not get many marks alone.`,`
time plan = a list of what to do and when
dovetail = to fit jobs from two dishes together
mise en place = having all things ready before you cook
garnish = something small that makes a dish look good
seasoning = salt, pepper and herbs
al dente = cooked but still firm
accompaniment = a side that goes with the main dish`,`
How long is the GCSE food practical?|3 hours|30 minutes|A week|You make three dishes.
What should you do as you go?|Clean and tidy|Leave it all|Sit down|A clean bench is safe and gets marks.
Rice takes 12 minutes and curry takes 40. What starts first?|The curry|The rice|Both|Work back from the time that you serve.
How do you know that chicken is safe?|75 °C in the thickest part|It is brown|It smells nice|The juices should run clear.
What makes a plate look good?|Height, colour and a clean rim|A huge heap|All one colour|Three pieces often look better than two.`),
d('The winter bake-off','Taste. Change. Taste again.','birthday-cake',`
is a way to test food with people|a star chart, a hidden name test, a ranking test|It must be fair.
spoils a taste test|telling people which is yours, no water between tastes|You will not get honest answers.`,`
sensory analysis = testing food with the senses
hedonic scale = from hate it to love it
ranking test = putting samples in order
triangle test = finding the odd one out of three
umami = the savoury taste of mushrooms and cheese
aroma = smell
palate = your sense of taste`,`
How many basic tastes are there?|Five|Two|Twelve|Sweet, sour, salty, bitter and umami.
Why give each sample a number like 527?|So that names do not sway people|It is lucky|It is the price|Even A and B can make people think A is better.
Why does food taste dull when you have a cold?|Most of flavour is smell|Your tongue is asleep|Food changes|Try it with your nose held.
What should people have between samples?|Water or a plain cracker|Chilli|Another cake|It cleans the palate.
What do you do with the results?|Change the recipe|Throw them out|Hide the bad ones|That is what good cooks do.`),
db('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: the project and materials ---- */
d('Your project: test early','A cheap mistake is a good mistake.','test-tube',`
is a quick way to model|card and tape, foam, a paper pattern|You can throw it away and not cry.
is a way to get honest views|watch someone use it, ask an open question|Do not ask: do you like it?`,`
iterative = going round again and making it better
user-centred design = starting from the person who will use it
feedback = what people say about your work
mock-up = a rough full-size model
third party = someone who is not you or your friend
modify = change a bit
viable = able to work in real life`,`
Which question gets the best answer?|What was hard about using it?|It is nice, right?|Do you like me?|Open questions tell you more.
How many versions do good designers make?|Many|One|None|James Dyson made over 5,000 of his first cleaner.
What do you do with bad feedback?|Use it to change the design|Argue|Hide it|Show what you changed and why.
What should each photo in your folder have?|A note that says what you found out|A filter|A frame|Proof with no words says little.
When should you test?|All the way through|Only at the end|Never|The end is too late to change much.`),
d('Boards made by people','Real wood moves. Boards do not.','wood',`
is a manufactured board|MDF, plywood, chipboard|It is made from bits or layers of wood.
is a hardwood|oak, beech, balsa|It comes from trees that lose their leaves.
is a softwood|pine, spruce, larch|It comes from trees with cones.`,`
plywood = thin layers glued with the grain crossed
MDF = a smooth board made from fine wood fibres and glue
veneer = a very thin slice of nice wood
grain = the lines that show how a tree grew
seasoning = drying wood before it is used
warp = to twist or bend out of shape
stock form = the sizes that you can buy`,`
Why is plywood strong in all directions?|The grain of each layer crosses the next|It is painted|It is wet|There is always an odd number of layers.
What must you wear when you cut MDF?|A dust mask|Gloves only|A tie|The dust is very fine and bad for your lungs.
Why is balsa odd?|It is a hardwood, but it is soft|It is blue|It is a metal|Hard and soft are about the kind of tree.
Why do we season wood?|Wet wood warps and rots|For the taste|To dye it|It should be under about 20% water, and much less for indoors.
What is flat-pack furniture often made from?|Chipboard with a veneer|Solid oak|Steel|It is cheap, and it looks like real wood.`),
d('Finish it: coats that care','Protect it. Then make it lovely.','paintbrush',`
is a finish for metal|powder coating, galvanising, anodising|It stops rust or wear.
is a finish for wood|varnish, wax, oil, stain|It keeps out water or shows the grain.`,`
powder coating = dry paint that is baked on
anodising = a tough coloured layer grown on aluminium
galvanising = dipping steel in melted zinc
varnish = a clear hard coat for wood
primer = the first coat that helps paint to stick
polish = to rub until it shines
aesthetic = to do with how something looks`,`
What do you do before any finish?|Sand and clean it|Wet it|Heat it|Every scratch will show.
Why do acrylic edges need no paint?|You can polish them|They are hidden|They are soft|Wet and dry paper, then polish.
Why oil a chopping board and not varnish it?|Food-safe oil will not chip into food|It is cheaper|It smells|You can oil it again when it is dry.
Why is a bike frame powder coated?|It is tough and even|It is soft|It is wet|There is less waste than with wet paint.
How are cans printed so fast?|Printed flat, then shaped or rolled round|By hand|With a stamp and a boy|Metal is thin enough to bend after.`),
d('Close enough: tolerance','Nothing is ever exactly 10 mm.','triangular-ruler',`
checks a size|a vernier caliper, a go/no-go gauge, a depth stop|It helps each part to be the same.
holds or guides work|a jig, a template, a fixture|It saves time and stops mistakes.`,`
tolerance = how far from perfect a size may be
jig = a tool that guides a cut or a hole
template = a shape that you draw round
datum = the edge that you measure from
quality control = checking what has been made
quality assurance = making sure that the way of working is right
batch = a set made together`,`
A rod is 50 mm ± 0.5. Which one passes?|50.4 mm|50.6 mm|49.4 mm|It can go from 49.5 to 50.5.
Why always measure from one datum edge?|Small errors do not add up|It is quicker to say|It is red|Measuring from hole to hole adds each mistake.
What is a go/no-go gauge?|A tool that fits if the size is right|A traffic light|A game|You do not need to read a number.
You need 40 parts and 5% fail. About how many should you make?|43|40|80|40 ÷ 0.95 = 42.1, so round up.
Why do parts of a plane need a tight tolerance?|Lives depend on the fit|It is a long way|They are shiny|A garden bench can be less exact.`),
d('Machines that follow code','Draw it, send it, cut it.','desktop-computer',`
is a machine that takes material away|a laser cutter, a CNC router, a milling machine|It cuts what you do not need.
is a machine that adds material|a 3D printer, an embroidery machine|It builds up what you do need.`,`
CAD = drawing with a computer
CAM = making with a computer
CNC = a machine that follows numbers
laser cutter = a machine that cuts with a beam of light
kerf = the thin line of material lost in a cut
nesting = fitting shapes close together to save material
G-code = the language that tells a machine where to move`,`
What is good about CAD?|It is easy to change and share|It needs no thinking|It is free of mistakes|You can test a part before you make it.
Which plastic must never go in a laser cutter?|PVC|Acrylic|Card|It gives off poisonous chlorine gas.
Why nest shapes?|To waste less|To keep eggs|To go slower|Rotate them and see how they fit.
Your slot is loose after laser cutting. Why?|You forgot the kerf|The laser was cold|Magic|Make the slot a bit smaller.
What does infill change in a 3D print?|How solid it is inside|Its colour|Its name|20% is often enough.`),
d('Cloth: shape it','Flat cloth. Round body.','scissors',`
is a way to give cloth shape|darts, gathers, pleats, a curved seam|People are not flat.
is a way to add colour|dyeing, screen printing, tie-dye|Do it before you sew, or after.`,`
dart = a sewn fold that shapes cloth to the body
seam allowance = the extra cloth outside the stitch line
pattern = the paper shape that you cut round
toile = a test garment in cheap cloth
overlocker = a machine that trims and seals an edge
nap = the way that the fluffy side lies
interfacing = a layer that makes cloth stiffer`,`
What is a usual seam allowance?|1.5 cm|15 cm|1 mm|It gives you room to let it out.
What does the arrow on a pattern piece show?|The grain of the cloth|The front door|The price|Line it up with the edge of the cloth.
Why make a toile first?|To check the fit before you cut dear cloth|To sell it|To wash it|You can draw on it and pin it.
Why snip into a curved seam?|So that it lies flat|To see inside|To save thread|Take care not to cut the stitches.
Which cloth stretches: a knit or a weave?|A knit|A weave|Neither|It is made of loops. T-shirts are knitted.`),
d('Good for the planet?','Count it all, from mine to bin.','seedling',`
is one of the 6 Rs|reduce, reuse, repair, rethink, refuse|The last one is recycle.
is a stage in a product’s life|getting raw materials, making, moving, using|Each one has a cost to the Earth.`,`
life cycle assessment = adding up the harm from start to end
carbon footprint = the greenhouse gas that something causes
circular economy = keeping materials in use again and again
biodegradable = able to rot away
disassembly = taking apart
social footprint = how a product affects people
finite = able to run out`,`
Which R is best to do first?|Refuse or reduce|Recycle|Repaint|The greenest thing is the one that you did not need.
How do screws help more than glue?|You can take it apart to fix or recycle|They are shiny|They weigh more|This is design for disassembly.
What is a cobalt mine’s social cost?|Some workers are children in unsafe tunnels|Loud music|High pay|It goes into phone batteries.
Is paper always greener than plastic?|No, it depends on how it is made and used|Yes|Never|A cotton bag must be used many times to be better.
What does the FSC tree logo mean?|The wood comes from a well-run forest|Made in France|It is fake|Look for it on paper, too.`),
d('Kitchen law and labels','What must it say?','label',`
must be on a food label in the UK|the ingredients, the use by date, allergens in bold|It is the law.
is an allergen that must be shown|peanuts, milk, celery, sesame|There are 14 in all.`,`
use by = not safe after this date
best before = not at its best after this date
allergen = a food that can cause a bad reaction
cross-contamination = when germs or allergens move from one food to another
Natasha’s Law = the rule that food packed in the shop must list all ingredients
traffic light label = red, amber and green for fat, sugar and salt
food hygiene rating = a score from 0 to 5 for a kitchen`,`
How are ingredients listed?|Biggest amount first|A to Z|By colour|If sugar is first, there is a lot of it.
Why was Natasha’s Law made?|A girl died from sesame that was not on the label|She won a prize|She was a chef|It began in 2021.
Which date is about safety?|Use by|Best before|Sell by the moon|Never eat meat after it.
Which board do you use for raw meat?|Red|Green|White|Green is for salad and fruit.
What does a hygiene score of 1 mean?|Major improvement is needed|The best in town|One star chef|5 is very good.`),
d('Cook on a budget','Four people. Five pounds.','shopping-cart',`
is cheap and full of protein|lentils, eggs, tinned beans|You do not need meat each day.
is a way to waste less food|use up leftovers, freeze bread, plan your meals|It saves money too.`,`
unit price = the cost for each 100 g or each litre
batch cooking = making a lot at once and saving some
staple = a basic food that you eat often
leftovers = food that is still good after a meal
own brand = made for the shop and often cheaper
portion = the amount for one person
food bank = a place that gives food to those who need it`,`
A 500 g bag costs £1 and a 2 kg bag costs £3. Which is better value?|The 2 kg bag|The 500 g bag|They are the same|£1.50 a kilo is less than £2 a kilo.
How much dry rice does one person need?|About 75 g|About 500 g|About 5 g|It swells as it cooks.
A recipe is for 4 and uses 300 g of flour. How much for 6?|450 g|400 g|600 g|300 ÷ 4 × 6.
Which saves the most fuel?|A lid on the pan|A bigger ring|Boiling extra water|It heats faster and keeps it in.
What can you do with a tired carrot?|Make soup|Bin it|Paint it|Old is not the same as bad.`),
d('Feed a crowd: plan a menu','Look at who is coming.','fork-and-knife-with-plate',`
is a reason that someone may not eat a food|faith, an allergy, a belief about animals|Always ask first.
suits a vegan guest|chickpea curry, a bean burger, fruit salad|It has no meat, milk, eggs or honey.`,`
coeliac = having an illness that is made worse by gluten
lactose intolerant = not able to digest the sugar in milk
halal = allowed under Muslim law
kosher = allowed under Jewish law
vegan = eating nothing that comes from animals
vegetarian = eating no meat or fish
menu = the list of dishes`,`
Which is safe for a coeliac?|Rice|Bread|Pasta|Oats may be safe if they are labelled gluten free.
Which foods will most Hindus not eat?|Beef|Rice|Lentils|Many eat no meat at all.
What goes with a rich main dish?|A fresh, sharp side|More cream|Butter|Think of balance.
How do you make a menu look good?|Mix colours, shapes and textures|All beige|All soft|Something crisp next to something soft.
What do small children need?|Small meals with enough energy|Big spicy meals|Only fruit|Their tummies are small, and they are growing.`),
d('Project: the final push','Make it. Photograph it. Judge it.','hammer-and-wrench',`
belongs in a final evaluation|test results, what users said, what you would change|Link each one to your specification.
does not help an evaluation|it is nice, I like it|There is no proof in it.`,`
cutting list = a table of each part with its size
Gantt chart = a bar chart that plans time
risk assessment = finding dangers and cutting them
dry run = putting it together with no glue
specification = the list of what a product must do
commercially viable = able to be made and sold for a profit
testing = finding out if it works`,`
Why do a dry run?|To check the fit before the glue|To save water|To sand it|Glue gives you no second chance.
Your spec says: hold 5 kg. How do you test it?|Hang 5 kg on it and record what happens|Ask a friend|Look at it|Then go up, to see when it fails.
What should you say about a mistake?|What went wrong, and how you fixed it|Nothing|It was my friend|It shows real skill.
How would you change it for a run of 10,000?|New materials and methods, such as a mould|Work faster by hand|You could not|Think of cost per unit.
What does a good last photo have?|A plain background and good light|Your messy desk|A thumb|Show it in use as well.`),
db('Spring look back',15,25,'tulip'),
/* ---- summer term: exam practice and next steps ---- */
d('Maths for makers','Measure twice. Cut once.','straight-ruler',`
is an area sum|length × width, π × r², ½ × base × height|Area is in square units.
is a cost sum|price × number, profit ÷ cost × 100|Money needs two decimal places.`,`
waste = the material that is left over
percentage = how many out of 100
scale = how big a drawing is next to the real thing
surface area = the total of all outside faces
profit = what is left after costs
unit cost = the cost to make one
radius = from the centre to the edge of a circle`,`
A 600 by 300 mm sheet. How many 100 by 100 squares can you cut?|18|9|180|6 across and 3 down.
A box costs £4 to make and sells for £10. What is the profit in %?|150%|60%|40%|£6 ÷ £4 × 100.
A drawing is 1:5. A side is 30 mm on paper. How long is it really?|150 mm|6 mm|35 mm|30 × 5.
You cut a circle of radius 50 mm from a 100 mm square. How much is wasted, about?|21%|50%|2%|7,854 of 10,000 is used.
18 holes take 45 seconds in all. How long for one?|2.5 s|27 s|0.4 s|45 ÷ 18.`),
d('Sketch like a designer','Fast, light, then bold.','pencil',`
is a 3D way to draw|isometric, two-point perspective, an exploded view|It shows more than one face.
is a flat way to draw|a plan view, a front view, a side view|These go together in a working drawing.`,`
isometric = a 3D drawing with lines at 30 degrees
exploded view = a drawing with the parts pulled apart
orthographic = flat views from the front, side and top
crating = drawing a box first, and then the object in it
rendering = adding colour and shade to look real
thick and thin lines = a trick that makes a sketch stand out
dimension = a size marked on a drawing`,`
In thick and thin, which lines are thick?|Edges where you can see only one face|All of them|The middle ones|Lines where two faces meet are thin.
What angle do isometric lines go back at?|30°|45°|90°|Uprights stay upright.
In third angle drawing, where does the plan go?|Above the front view|Under it|On the back|Look for the cone symbol.
How do you draw a round tap?|Crate it in boxes first|Use a coin|Trace a friend|Then round off the corners.
What units are on a working drawing?|Millimetres|Inches and feet|Light years|So 1.2 m is written as 1200.`),
d('Packs and nets','Hold it. Protect it. Sell it.','package',`
is a job of packaging|to protect, to inform, to sell|It must do all of these.
is a paper or board|corrugated card, duplex board, bleached card|It can be cut, creased and printed.`,`
net = a flat shape that folds into a box
crease = a line where card will fold
die cutter = a shaped blade that stamps out card
corrugated = with a wavy layer in the middle
gsm = the weight of paper for each square metre
offset lithography = a fast way to print huge numbers
laminate = to stick a thin plastic film on top`,`
Which four ink colours do printers use?|Cyan, magenta, yellow and black|Red, green, blue and white|Any four|It is called CMYK.
What are registration marks for?|To line up each colour|To show the price|To sign it|If they slip, the picture is blurred.
Why does corrugated card protect so well?|The waves trap air and bend|It is heavy|It is wet|Pizza boxes use it.
What is bad about a foil-lined juice carton?|The layers are hard to split and recycle|It leaks|It is too light|Only some places can do it.
What is too much packaging called?|Waste that we could design out|Kindness|A gift|Can the pack be used again?`),
d('Famous firms and why they work','Learn from the best, and from their mistakes.','high-heeled-shoe',`
is a design company|Apple, Braun, Alessi, Dyson|Their look is easy to spot.
is a reason that a product becomes a classic|it does one job very well, it looks right in any year|Think of a paper clip.`,`
brand = the feeling that goes with a name
house style = the look that is the same on all things from one firm
iconic = known by everyone
innovation = a new idea that works
patent = the right to stop others from copying an invention
trademark = a name or a sign that is protected
registered design = a shape that is protected`,`
Who said that good design is as little design as possible?|Dieter Rams|Coco Chanel|Henry Ford|He worked for Braun, and Apple learned from him.
What is Alessi known for?|Kitchen things that are fun|Tyres|Tents|Such as a lemon squeezer like a rocket.
Who gave women freedom with simple black dresses?|Coco Chanel|Mary Seacole|Marie Curie|She used jersey, which had been for underwear.
How long can a UK patent last?|Up to 20 years|1 year|For ever|You must pay each year from year five.
Who invented the wind-up radio?|Trevor Baylis|James Watt|Steve Jobs|He wanted news about health to reach places with no power.`),
d('Metals: exam level','Mix it, heat it, shape it.','nut-and-bolt',`
is a ferrous metal|mild steel, cast iron, high carbon steel|It has iron in it, so most kinds will rust.
is a non-ferrous metal|aluminium, copper, zinc, tin|It has no iron in it.
is an alloy|brass, bronze, pewter|It is a mix of metals.`,`
ferrous = with iron in it
malleable = able to be hammered into shape
ductile = able to be pulled into a wire
annealing = heating metal and cooling it slowly to make it soft
hardening = heating steel and cooling it fast
tempering = heating hard steel gently to make it less brittle
brazing = joining metals with melted brass`,`
Why is a drill bit made of high speed steel?|It stays hard when it is hot|It is light|It is soft|Cutting makes a lot of heat.
How can you test for a ferrous metal?|A magnet sticks to it|It floats|It smells|Some stainless steels are an exception.
What makes stainless steel stainless?|Chromium|Sugar|Lead|It makes a thin skin that keeps out rust.
What is the melted metal poured into in casting?|A mould|A jug of water|A bag|Sand is often used.
Which join can you undo?|A nut and bolt|A weld|A rivet|A rivet has to be drilled out.`),
d('Bridges, loads and strong shapes','Triangles do not wobble.','bridge-at-night',`
is a force on a structure|tension, compression, shear, torsion|Pull, squash, slide, twist.
is a way to make something stiffer|adding a rib, folding it, using a triangle|The shape does the work.`,`
tension = a pulling force
compression = a squashing force
shear = forces that slide past each other
torsion = a twisting force
bending = pulling on one side and squashing on the other
truss = a frame made of triangles
reinforce = to make stronger`,`
What force is in the cables of a hanging bridge?|Tension|Compression|Torsion|The towers are in compression.
Why put steel bars in concrete?|Concrete is weak in tension|To add colour|To save weight|Steel takes the pull, and concrete takes the squash.
Why is an I-beam shaped like an I?|The strength is at the top and bottom|It is a letter|It rolls|It saves steel in the middle.
You twist a wet towel. What force is that?|Torsion|Shear|Tension|The handle of a screwdriver feels it too.
How can one sheet of paper hold up a book?|Roll or fold it|Wet it|Ask it|Try a zigzag or a tube.`),
d('Food science: explain why','Because the protein, starch or sugar...','cooking',`
happens to protein|it denatures, it coagulates|Egg white goes from clear to white.
happens to sugar|it caramelises, it dissolves|It turns brown and tastes of toffee.`,`
denature = when a protein unfolds
coagulate = when a protein sets
caramelise = when sugar turns brown with heat
dextrinise = when starch turns brown with dry heat
Maillard reaction = when protein and sugar brown together
aeration = putting air into a mixture
plasticity = how easy a fat is to spread`,`
Why does toast go brown?|Starch turns to dextrin|It burns only|The butter|Dry heat does it.
Why whisk egg whites?|The protein stretches and traps air|To warm them|To make them salty|One drop of yolk can spoil it.
Why cream butter with sugar?|The sharp sugar traps air in the fat|To melt it|To cool it|It gives a light cake.
Why does an acid cook fish in ceviche?|It denatures the protein|It is hot|It dries it|But it does not kill all the germs.
How does heat move in a grill?|Radiation|Conduction|Convection|In a pan of water it is convection, and in the metal it is conduction.`),
d('Write a top answer','Point. Because. So.','memo',`
is a command that wants reasons|explain, justify, evaluate|Use because in each point.
is a command that wants a short answer|name, state, give|One or two words will do.`,`
analyse = break it down and explain each part
discuss = give both sides
calculate = work it out and show how
justify = say why your choice is right
complete = fill in what is left
compare = say how things are alike and different
example = one real case that proves a point`,`
Which answer is best: why is a kettle plastic?|It does not conduct heat, so you will not burn your hand|It is good|It is cheap and nice|Say what, and why that helps.
How many points for a 6-mark question?|About three, each explained|One|Twelve words|Or two sides and a judgement.
It is strong. What is missing?|Strong in what way, and why that matters|A drawing|Nothing|Say hard, tough, or strong in tension.
You do not know the material’s name. What can you do?|Describe what it must be like|Skip the whole question|Write wood|You can still get some marks.
A maths question has 3 marks. What must you show?|Your working|Only the answer|Your ruler|A slip at the end still leaves you two.`),
d('From idea to shop','Who will pay, and how much?','money-bag',`
is a cost each time you make one|materials, packaging, a worker’s time|These grow with the number made.
is a cost that you pay once|a mould, a website design|Share it over all that you sell.`,`
entrepreneur = a person who starts a business
break-even = when you have earned back all that you spent
target market = the people whom you want to sell to
retail price = what the shopper pays
loan = money that you must pay back
business plan = a paper that says how you will make money
competitor = a firm that sells the same kind of thing`,`
Set-up costs £200. You make £5 on each. How many to break even?|40|1,000|205|200 ÷ 5.
Why might you charge more than the cost?|To pay for time, tools and risk|To be mean|It is a law|A shop will also want a share.
What is the best first test of an idea?|Will someone pay for it?|Does Mum like it?|Is it big?|Try to sell ten.
Two kinds: one at £8 and one at £12. What do you look at?|Who buys each, and why|The colour|The weather|A higher price can mean fewer sales but more profit.
What should you do before you show a new invention?|Think about a patent|Post it online|Sell the shed|Once it is public, you may lose the right to one.`),
d('Food for the future','Eight billion plates.','globe-showing-americas',`
is a new kind of food|meat grown from cells, insect flour, food from fungus|They may need less land and water.
is an old idea that is back|growing your own, eating the whole vegetable, keeping seeds|It cuts waste.`,`
cultured meat = meat grown from cells and not from a whole animal
food security = when everyone has enough good food
genetically modified = with genes changed in a lab
vertical farm = a farm in layers inside a building
functional food = food with an extra health benefit
probiotic = food with friendly bacteria
ultra-processed = made in a factory with things that you do not have at home`,`
What do vertical farms use in place of sun?|LED lights|Candles|Mirrors only|They use far less water, but a lot of power.
How many people already eat insects?|About 2 billion|About 100|None|They are rich in protein.
What did golden rice add?|Vitamin A|Gold|Sugar|It was made to help prevent blindness.
What is one worry about ultra-processed food?|It is easy to eat too much of it|It is too fresh|It is raw|Some studies link it to poor health.
What is the best small change for the planet?|Waste less, and eat more plants|Eat only cake|Buy more|Every meal is a choice.`),
d('Makers at work','You use their work every day.','mechanic',`
is a job that uses D&T|product designer, chef, engineer, furniture maker|They all solve problems with their hands and heads.
is a good next step for a maker|a T Level, an apprenticeship, an engineering A level|There is more than one road.`,`
apprentice = a person who learns a job while they are paid
engineer = a person who uses science to build things
dietitian = a person who helps ill people to eat well
product designer = a person who plans the things that we use
T Level = a two-year course with time in real work
craft = making with skill
CAD technician = a person who draws parts on a computer`,`
What do bosses want most in a new maker?|Someone who solves problems and turns up|The best hat|A loud voice|Show them something that you have made.
Who works on both food and science?|A food technologist|A plumber|A tailor|They might make a new ice cream.
What is a T Level the same size as?|Three A levels|One GCSE|A degree|You spend at least 45 days in a real job.
How many UK engineers are women?|Fewer than one in five|Nine in ten|None|It is going up. You can help.
What can you do this summer?|Fix one broken thing at home|Buy ten new things|Nothing|You will learn more than from a book.`),
d('Grand design quiz','Head, hand, heart.','trophy',`
is a metal|copper, steel, brass|It conducts heat and electricity.
is a natural fibre|cotton, wool, silk|It comes from a plant or an animal.`,`
alloy = a mix of metals
hinge = a joint that lets a door swing
recipe = steps for making a dish
sketch = a quick drawing
fibre = a thin thread
mould = a hollow shape that you fill
user = the person who a product is for`,`
Which metal does not rust?|Aluminium|Iron|Steel|It makes its own thin coat.
Which food group builds muscle?|Protein|Fat|Water|Beans, fish, eggs, meat.
Which joint is the strongest for a drawer?|Dovetail|Butt|Tape|The parts lock together.
What does CAD stand for?|Computer-aided design|Cut and draw|Card and dye|CAM is for making.
What makes a design great?|It makes life better for someone|It is dear|It is new|Think of who you can help.`),
db('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].dt.days=1;
}
