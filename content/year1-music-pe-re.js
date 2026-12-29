/* YEAR 1 MUSIC, PE AND RELIGIOUS EDUCATION (ages 5 to 6), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',1), {wk:p,back:pb}=KIT.weeks('pe',1), {wk:r,back:rb}=KIT.weeks('re',1);
COURSE[1].music=[
/* ---- autumn term ---- */
m('Sounds around us','Sit still and listen.','ear',`
is a loud sound|a fire engine, thunder, a rocket|You hear it from far away.
is a quiet sound|a whisper, a mouse, a leaf falling|You must listen hard.`,`
loud = a big sound
quiet = a small sound
silence = no sound
listen = use your ears with care`,`
Which one do you hear at the seaside?|Waves|A cash till|A school bell|They splash and roar.
What do you do to hear better?|Be still|Shout|Run|Then your ears can work.`),
m('My voice','Talk, whisper, shout, sing.','microphone',null,`
sing = make a tune with your voice
whisper = talk very quietly
hum = sing with your lips shut
shout = use a very loud voice`,`
How do you stand to sing?|Tall and relaxed|Bent over|On your head|There is room for air.
What do you do before you sing?|Take a breath|Eat a cake|Shut your mouth tight|You need air.
Which voice for a sleeping baby?|A soft one|A loud one|A squeaky shout|A lullaby is gentle.
You sing the same tune as your friends. Do you listen to them?|Yes|No|Never|Then you stay together.`),
m('Feel the beat','A beat is steady, like a clock.','red-heart',`
has a steady beat|a ticking clock, marching feet, your heart|It goes on in the same way.
has no steady beat|a dropped plate, a sneeze, falling rain|It comes at any time.`,`
beat = the steady tick in music
march = walk to the beat
tap = hit softly`,`
How can you show the beat?|Tap your knees|Close your eyes|Hold your breath|Tap in time.
The music gets faster. The beat gets...|faster|slower|louder|Your feet move faster too.
Clap 4 beats, then 4 more. How many?|8|4|44|4 + 4 = 8`),
m('Rhythm: clap your name','Each name has its own rhythm.','clapping-hands',null,`
rhythm = a pattern of long and short sounds
clap = hit your hands together
copy = do the same
rest = a beat with no sound`,`
How many claps for Sam?|1|2|3|It has one part.
How many claps for El-la?|2|1|4|El, la.
How many claps for ba-na-na?|3|1|2|ba, na, na.
How many claps for jel-ly?|2|3|1|jel, ly.
Clap, clap, rest, clap. How many claps?|3|4|2|A rest has no clap.
How many claps for cat-er-pil-lar?|4|2|3|cat, er, pil, lar.`),
m('Fast and slow','Tempo is the speed of music.','turtle',`
could be fast music|a horse race, a bee, a chase|It moves quickly.
could be slow music|a snail, a sleepy bear, a cloud|It moves slowly.`,`
tempo = how fast or slow music is
fast = quick
slow = not quick`,`
Which music for bedtime?|Slow and soft|Fast and loud|Very loud|It helps you rest.
Which music for a dance?|Fast|Very slow|None|It makes you move.
Which animal fits very slow music?|A tortoise|A hare|A bee|It plods along.`),
m('High and low','A bird is high. A bear is low.','bird',`
makes a high sound|a tiny bell, a bird, a whistle, a mouse|It is high like the sky.
makes a low sound|a big drum, a bear, a tuba, a lorry|It is low like the ground.`,`
pitch = how high or low a sound is
high = like a squeak
low = like a growl`,`
Father Bear’s voice is...|low|high|silent|He is big.
Baby Bear’s voice is...|high|low|loud|He is small.
You climb up the notes. They get...|higher|lower|slower|Like steps up a ladder.`),
m('Shake, tap and scrape','Untuned percussion.','drum',`
do you shake|a maraca, bells on a strap, an egg shaker|It rattles or rings.
do you hit|a drum, a triangle, a wood block|You use a hand or a beater.`,`
percussion = things you hit, shake or scrape
beater = a stick to hit with
tambourine = you can shake it or hit it
guiro = you scrape it with a stick`,`
How do you make a drum loud?|Hit it harder|Hit it softly|Look at it|A big hit makes a big sound.
How do you stop a triangle ringing?|Hold it|Hit it more|Drop it|Touch the metal.
Where do you put your beater when you listen?|On the floor or your lap|In your ear|In the air|So you do not play by mistake.`),
m('Meet the instruments','Blow, pluck, bow, hit.','trumpet',`
do you blow|a flute, a trumpet, a recorder|You use your breath.
has strings|a guitar, a violin, a harp|You pluck it or use a bow.
do you hit with sticks|a drum kit, a xylophone, a gong|It is percussion.`,`
violin = small, with a bow
piano = has black and white keys
recorder = a pipe with holes for your fingers`,`
How many strings has a violin?|4|10|1|They are all different.
Which one do you play with your feet and hands?|A drum kit|A flute|A violin|One foot for the big drum.`),
m('Sing a story song','Actions help you remember.','teddy-bear',`
is a song with actions|Heads Shoulders Knees and Toes, The Wheels on the Bus, If You’re Happy and You Know It|You move as you sing.
is a lullaby|Rock-a-bye Baby, Hush Little Baby, Golden Slumbers|It helps a baby sleep.`,`
verse = the part with new words
chorus = the part that comes again
nursery rhyme = an old song for children`,`
What do the wipers on the bus do?|Swish|Beep|Cry|Swish, swish, swish.
Which comes after head and shoulders?|Knees|Ears|Hands|Then toes.
Which part do you sing again and again?|The chorus|The verse|The title|It is easy to join in.`),
m('Call and answer','One sings, all sing back.','speech-balloon',null,`
leader = sings first
echo = sing the same back
answer = sing something back
group = many people together`,`
The leader sings high. What does the echo do?|Sings high|Sings low|Stops|An echo is just the same.
When do you sing in call and answer?|After the leader stops|At the same time|Never|Take turns.
Where might you hear an echo?|In a cave|In a bed|In a field of cows|The sound bounces back.
The leader claps clap clap stamp. What is the echo?|Clap clap stamp|Stamp clap clap|Clap stamp stamp|Copy it the same.`),
m('Loud and soft music','Forte is loud. Piano is soft.','speaker-high-volume',`
fits loud music|a giant, a storm, a big parade|It is strong.
fits soft music|a fairy, snow, a sleeping cat|It is gentle.`,`
piano = play softly
forte = play loudly
volume = how loud or soft`,`
Piano is also the name of...|an instrument|a food|a dance|It can play soft and loud.
The music gets louder and louder. What may happen?|Something exciting|Nap time|The end of time|Loud makes us sit up.
How do you play softly on a drum?|Use your finger tips|Use a big stick|Jump on it|A light touch.`),
m('Music that paints a picture','Peter and the Wolf, Carnival of the Animals.','wolf',null,`
Peter and the Wolf = a story told with instruments
Carnival of the Animals = music where each part is an animal
orchestra = a big group of players
composer = writes music`,`
Which one plays the bird in Peter and the Wolf?|The flute|The drum|The horn|It is high and light.
Which one plays Grandfather?|The bassoon|The flute|The triangle|It is low and grumpy.
Which animal has soft smooth cello music?|The swan|The lion|The hen|It glides on the water.
What animal would a very low double bass be?|An elephant|A bird|A mouse|It is big and slow.`),
m('Christmas songs','Carols and bells.','bell',`
is a Christmas song|Jingle Bells, Away in a Manger, We Wish You a Merry Christmas|We sing it in December.
is not a Christmas song|Happy Birthday, Row Row Row Your Boat, Twinkle Twinkle|We sing it at any time.`,`
carol = a Christmas song
bell = rings
choir = a group who sing together`,`
What do you ride in Jingle Bells?|A sleigh|A bus|A boat|It is pulled by a horse.
How do you make a show good?|Practise it|Do it once|Sleep|Do a little each day.
What do you do when the crowd claps?|Bow and smile|Run off|Cry|It means they liked it.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
m('Long and short sounds','A gong is long. A click is short.','stopwatch',`
makes a long sound|a gong, a siren, a big bell|It goes on ringing.
makes a short sound|a wood block, a finger click, a tap|It stops at once.`,`
long = goes on
short = stops soon
hold = keep the sound going`,`
You sing laaaaa. Is it long or short?|Long|Short|Silent|You hold it.
You sing la la la. The sounds are...|short|long|one|Three short ones.
How do you make a triangle sound short?|Hold it after you hit it|Hang it up|Hit it hard|Your hand stops it.`),
m('Pictures for music','A sign can show a sound.','framed-picture',null,`
score = music written down
sign = a mark that stands for a sound
wavy line = a sound that goes up and down
big dot = a loud short sound
small dot = a soft short sound`,`
Three big dots. What do you play?|Three loud taps|One soft tap|Nothing|One tap for each dot.
A gap in the line means...|silence|loud|fast|Do not play.
Which way do you read a score?|Left to right|Right to left|Up|Just like a book.
A line that climbs up means the sound gets...|higher|lower|shorter|Like going up a hill.`),
m('Up and down a tune','Notes go up, down or stay.','musical-notes',null,`
tune = notes you can sing
step = go to the next note
jump = miss some notes out
same = the note comes again
chime bars = metal bars you hit to play notes`,`
Do re mi. Does it go up or down?|Up|Down|It stays|Each one is higher.
Mi re do. Does it go up or down?|Down|Up|It stays|Each one is lower.
Which chime bar sounds highest?|The shortest|The longest|The red one|Small bars sound high.
Twinkle, twinkle starts with two notes that are...|the same|far apart|silent|Then it jumps up.`),
m('Sing in tune','Listen, then match.','ear',`
helps you sing in tune|listen first, sing gently, breathe low|Your voice can match the note.
makes it hard to sing in tune|shout, hold your ears, chat|You cannot hear the note.`,`
in tune = the note is right
out of tune = the note is too high or low
match = make the same`,`
Your note is too low. What do you do?|Slide up|Slide down|Stop for good|Until it matches.
Who can learn to sing?|Everyone|Only stars|Only girls|It just takes practice.
Why do singers warm up?|So the voice does not get sore|To get loud|To dance|Hum first.`),
m('Animal music','Which sound fits?','elephant',`
could be a snake|a shaker, a long hiss, a wavy tune|It slides along.
could be a horse|two coconut shells, a clip clop beat, a gallop rhythm|It trots.
could be a frog|a guiro, a boing sound, jumping notes|It hops.`,`
hiss = the sound of a snake
trot = the beat of a horse
growl = a low sound of a bear`,`
Which one for a tiny ant?|Soft quick taps|Slow loud bangs|A gong|It has tiny feet.
Which one for an elephant?|Slow loud drums|A small bell|A whistle|It has heavy feet.`),
m('Weather music','Make a storm with your hands.','cloud-with-rain',`
sounds like rain|finger taps, rice in a tube, soft clicks|Pitter patter.
sounds like thunder|a big drum, a wobbly metal sheet, stamping feet|Boom!`,`
storm = starts soft, gets loud, then soft again
rainstick = sounds like rain when you tip it
wind = you can make it by blowing`,`
How does a storm start?|A few soft taps|A loud bang at the end|A song|Then more and more rain.
What do you rub for the wind?|Your hands|Your nose|A drum stick|It makes a swish.
The storm goes away. The music gets...|softer|louder|faster|Then the sun comes out.`),
m('Music from Africa','Drums can talk.','drum',null,`
djembe = a drum shaped like a cup
kalimba = you pluck it with your thumbs
talking drum = sends a message
balafon = wood bars you hit
dance = goes with the drums`,`
How do you play a djembe?|With your hands|With a bow|With your mouth|Middle for low, edge for high.
Which part of West Africa’s music is so strong?|The rhythm|The silence|The piano|Many rhythms at once.
What is a djembe made from?|Wood and skin|Glass|Paper|The skin is pulled tight.
Who joins in?|Everyone|Only the king|Nobody|Clap, sing, dance.`),
m('Music from India','A sitar has many strings.','elephant',null,`
sitar = a long instrument with many strings
tabla = two small drums
Bollywood = big Indian films with songs and dance
ankle bells = ring as you dance`,`
How do you play the tabla?|With fingers and hands|With a bow|With your feet|Each finger makes a sound.
What does a sitar do?|Buzzes and hums|Beeps|Barks|Some strings ring by themselves.
Where may you hear this music?|At a Diwali party|In space|Under water|People dance to it.
How many drums are in a tabla?|2|1|10|One is higher.`),
m('Dance to it','Your body shows the music.','woman-dancing',`
fits happy music|skip, twirl, jump|It is light and quick.
fits sad music|walk slowly, bend your head, sway|It is slow and heavy.`,`
sway = move from side to side
twirl = spin round
pause = stop for a bit
freeze = do not move at all`,`
The music stops. What do you do in musical statues?|Freeze|Sit|Run|If you move, you are out.
Music goes loud, soft. Your steps go...|big, small|small, big|no steps|Match it.`),
m('Move and play together','Watch the leader.','handshake',null,`
conductor = leads the players with a stick
start = begin as one
stop = end as one
band = a group who play music`,`
The conductor lifts both hands. What does it mean?|Get ready|Go home|Sleep|Watch and wait.
The conductor shuts a fist. What do you do?|Stop|Play louder|Sing|It is the sign for the end.
You are lost in the song. What do you do?|Listen and join in again|Shout|Leave|Find the beat.
Why must you watch?|To stay together|To see the clock|To look nice|All start and stop as one.`),
m('Spring songs','Lambs, rain and ducks.','duck',`
is about animals|Old MacDonald, Five Little Ducks, Baa Baa Black Sheep|You sing about a duck, cow or sheep.
is about weather|Incy Wincy Spider, Rain Rain Go Away, It’s Raining It’s Pouring|There is rain in it.`,`
rhyme = words that end with the same sound
verse = a part of a song
actions = moves that go with the words`,`
Five little ducks, one goes away. How many are left?|4|5|6|5 − 1 = 4
What washed the spider out?|The rain|The sun|A cat|Down came the rain.
Who had a farm?|Old MacDonald|Jack|Incy|E-I-E-I-O!`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
m('Make up a rhythm','You are the composer.','light-bulb',null,`
composer = makes up music
pattern = something that repeats
beginning = the first part
ending = the last part
improvise = make it up as you play`,`
Clap, clap, tap, clap, clap... What is next?|Tap|Clap|Stamp|Two claps, then a tap.
How do you keep your music to play again?|Draw or record it|Forget it|Eat it|Then others can play it.
What makes a good ending?|All stop together|One plays on|A chat|It sounds neat.
Two beats, a rest, two beats. How many sounds?|4|5|2|A rest is silent.`),
m('Make up a tune','Pick three notes.','musical-score',null,`
note = one sound in a tune
xylophone = has wood bars in a row
glockenspiel = has metal bars in a row
question tune = sounds like it is not finished
answer tune = sounds finished`,`
How do you hold a beater?|Loosely, and let it bounce|In your fist, pressed down|With your teeth|A bounce rings well.
You have notes A, B and C. How many can start your tune?|Any of the 3|None|Only A|You choose.
You want it to sound sleepy. How do you play?|Slow and soft|Fast and loud|With shouts|Like a lullaby.
You forgot your tune. What could help next time?|Write the letters down|Play faster|Cry|A, C, B...`),
m('Sea songs: shanties','Sailors sang as they worked.','sailboat',`
is a job sailors did|pull a rope, scrub the deck, lift the anchor|They sang to pull at the same time.
is a job for a farmer|milk a cow, plant corn, feed the hens|It is on land.`,`
shanty = a sailor’s work song
crew = the people on a ship
deck = the floor of a ship`,`
Why sing as you pull a rope?|To pull together|To scare fish|To sleep|Pull on the beat.
Way, hey and up she rises! What is it from?|A sea shanty|A lullaby|A carol|Sailors sang it.
What do you hear at sea?|Gulls and waves|Trains|Cows|Add these to your song.`),
m('Famous composers','They wrote music we still love.','musical-score',null,`
Mozart = wrote music when he was five
Beethoven = wrote music when he could not hear
Vivaldi = wrote The Four Seasons
Saint-Saëns = wrote Carnival of the Animals
Florence Price = a Black American woman who wrote for orchestras`,`
Which instrument did Mozart play as a boy?|Piano-like keys and violin|A guitar with a plug|A drum kit|He played for kings and queens.
How does Vivaldi’s Spring sound?|Bright, with bird songs|Like a siren|Very sad|The violins sound like birds.
Beethoven’s Fifth starts: da da da...|daaa!|la|shh|Three short notes and a long one.
Is all their music old?|Yes, hundreds of years old for some|No, from last week|It is from the future|People still play it.`),
m('Pop, rock and more','Which do you like?','guitar',`
is in a rock band|an electric guitar, a drum kit, a singer, a bass guitar|It is loud and strong.
is in an orchestra|a cello, a harp, a bassoon|It plays in a big hall.`,`
solo = one person plays or sings
duet = two people
band = a group who play together`,`
Two people sing. What is it?|A duet|A solo|A crowd|Du means two.
Do we all like the same music?|No|Yes|Only grown-ups|That is fine.
How do you say you do not like a song?|I like others better|It is stupid|Shut up|Be kind.`),
m('Water music','Pour, drip, tap a glass.','droplet',`
can make a water sound|a dripping tap, a splash in a bowl, bubbles through a straw|You hear water.
can make a dry sound|two stones, a crisp leaf, a wooden stick|You hear a crack or a tap.`,`
drip = a small drop falling
splash = water flying out
pour = tip it from a jug`,`
Tap a glass with less water. The sound is...|higher|lower|gone|Less water, higher note.
Handel wrote Water Music for a king on a...|boat|horse|train|It was on the Thames.
What is a wave like in music?|It gets loud, then soft|It is always loud|It is silent|In and out.`),
m('Theme tunes','A tune tells you what is coming.','television',`
fits a hero|a bold trumpet, a strong drum, a rising tune|It sounds brave.
fits a sneaky thief|soft tiptoe notes, a low quiet tune, small stops|It sounds as if you must hide.`,`
theme = the tune for a person or a show
hero = the brave one in a story
mood = how music makes you feel`,`
Scary music plays. What may come?|Something frightening|Ice cream|A nap|Music gives you a clue.
What theme would you give a princess who fights dragons?|Bold and fast|Sleepy|Silent|She is brave.
Why do shows have a tune?|So you know it at once|To fill time|To sell drums|You can sing it.`),
m('Counting songs','Songs that help you count.','input-numbers',null,`
Ten Green Bottles = count down as they fall
Five Little Speckled Frogs = they jump into the pool
One, Two, Buckle My Shoe = count up with rhymes
Five Little Monkeys = they jump on the bed`,`
Ten green bottles, one falls. How many?|9|10|11|10 − 1 = 9
Three, four, knock at the...|door|floor|shoe|It rhymes with four.
Five, six, pick up...|sticks|bricks|chicks|It rhymes with six.
Five frogs, two jump in. How many are left?|3|2|7|5 − 2 = 3
Who said no more monkeys?|The doctor|The cat|The king|They bumped their heads.`),
m('Sing a round','Start at different times.','repeat-button',null,`
round = the same song, but each group starts later
group = some of the singers
together = all at one time
layer = one sound on top of the next`,`
Which song can be a round?|Row, Row, Row Your Boat|Happy Birthday|Jingle Bells|Group 2 starts after gently down the stream.
When does group 2 start?|After group 1 has sung a line|At the same time|Never|Wait for the sign.
Which group ends last?|The one that starts last|The first|They all stop at once|It has the same song to sing.
How do you stay on your own part?|Listen to your group|Sing the other part|Stop|Stand close together.`),
m('Quiet please: music to relax','Close your eyes and breathe.','person-in-lotus-position',`
helps you relax|slow piano, soft waves, a gentle harp|It is calm.
wakes you up|a loud alarm, fast drums, a shout|It is full of energy.`,`
relax = let your body rest
gentle = soft and kind
breath = air in and out`,`
How do you breathe to calm down?|Slowly|Fast|Not at all|In for 4, out for 4.
What picture comes to mind with soft waves?|A beach|A race|A fire|Each person may see their own.
What happens to your heart with slow music?|It may slow down|It stops|It gets loud|Your body follows the beat.`),
m('Space music','What does the Moon sound like?','rocket',`
fits a rocket taking off|a drum roll that gets louder, a rising whoosh, a countdown|It goes up and up.
fits floating in space|long soft notes, a slow bell, a gentle hum|It is calm and slow.`,`
countdown = five, four, three, two, one
whoosh = the sound of something fast
drum roll = many quick taps`,`
What comes after three, two, one?|Blast off!|Four|Stop|Then the big drum plays.
The rocket flies far away. The music gets...|softer|louder|higher and louder|You can hardly hear it.
How would you play the stars?|Tiny high bells|A big low drum|Stamping feet|They twinkle.
Holst wrote music about the...|planets|farm|zoo|Mars is loud and Venus is calm.`),
m('Our class concert','Practise, perform, clap.','party-popper',`
helps a concert|practise each day, look at the leader, smile|You play well and feel calm.
spoils a concert|chat on the stage, play too soon, laugh at a mistake|It is hard for the players.`,`
concert = a show of music
audience = the people who listen
perform = play or sing for others
applause = clapping`,`
You make a mistake. What do you do?|Keep going|Stop and cry|Run off|Most people will not hear it.
What does the audience do?|Listen, then clap|Talk|Sing over it|It is kind.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].music.days=1;

COURSE[1].pe=[
/* ---- autumn term ---- */
p('Get ready for PE','Change, tie your hair, find a space.','t-shirt',`
do you wear for PE|trainers, shorts, a T-shirt|You can move well.
do you not wear for PE|a necklace, wellies, a thick coat|You could trip or get hurt.`,`
space = room round you
stop = stand still
listen = hear what to do`,`
How do you find a space?|Arms out and touch nobody|Stand by a friend|Lie down|You need room.
The teacher says freeze. What do you do?|Stand still|Run|Sit|Listen for what is next.
Your lace is open. What do you do?|Tie it or ask for help|Run on|Take off a sock|You could trip.`),
p('Walk, run, jump, hop','Move in many ways.','person-running',null,`
walk = one foot is always on the ground
run = go fast on your feet
hop = jump on one foot
jump = both feet leave the ground
skip = step and hop`,`
Which uses one foot?|Hop|Jump with two feet|Walk|Up and down on the same leg.
Which is slowest?|Walk|Run|Gallop|Take your time.
Which animal hops?|A kangaroo|A snake|A fish|It has strong back legs.
How do you land?|Bend your knees|Straight legs|On your back|Like a spring.
Run round a cone. What do you do to turn?|Slow down a bit|Speed up|Shut your eyes|Then you will not slip.`),
p('Stop and go games','Red light, green light!','vertical-traffic-light',`
means go|green, on your marks get set go, a wave to come|You can move.
means stop|red, a whistle, a hand held up|You must be still.`,`
start = begin to move
freeze = do not move at all
change = go a new way`,`
Amber means...|get ready|run|sleep|It comes between.
You bump into a friend. What do you do?|Say sorry and check they are OK|Laugh|Run on|Be kind.
How do you stop fast?|Bend your knees and lean back a bit|Jump up|Fall|It slows you down.`),
p('Feel your heart','Exercise makes it beat fast.','red-heart',`
makes your heart beat fast|running, skipping, dancing|Your body works hard.
lets your heart slow down|lying down, sitting still, reading|Your body rests.`,`
heart = pumps blood round you
breathe = take in air
sweat = water on your skin when you are hot
muscle = helps you move`,`
Where is your heart?|In your chest|In your foot|In your head|Put your hand on it.
You are thirsty. What is best?|Water|Fizzy pop|Soup|It helps your body.`),
p('Roll and stop a ball','Get low, use two hands.','bowling',`
helps you roll a ball|bend low, look where it should go, let go near the floor|It goes straight.
helps you stop a ball|get behind it, two hands ready, watch it come|It will not get past.`,`
roll = push it along the floor
aim = try to hit something
target = what you try to hit`,`
Roll at 6 skittles. 4 fall. How many stand?|2|10|4|6 − 4 = 2
A big ball or a tiny ball: which is easy to stop?|A big ball|A tiny ball|The same|You can see it well.
You missed the target. What do you do?|Try again|Give up|Kick it away|Look and aim.`),
p('Throw','Look, step, swing, let go.','baseball',`
is easy to throw|a beanbag, a soft ball, a foam ring|It is safe and light.
is not safe to throw|a stone, a chair, a stick|It can hurt.`,`
throw = send it with your hand
underarm = swing from low to high
partner = a friend you play with`,`
Where do you look when you throw?|Where it should go|At your feet|Up|Your hand follows your eyes.
You are close to your friend. How do you throw?|Gently|Very hard|With your foot|Then they can catch it.
Throw 3 beanbags in, and 2 miss. How many did you throw?|5|1|6|3 + 2 = 5`),
p('Catch','Make a nest with your hands.','basketball',`
helps you catch|watch the ball, hands open, pull it to your tummy|It stays with you.
makes you drop it|shut your eyes, hands shut, look at a bird|You are not ready.`,`
catch = get it in your hands
ready hands = held out and open
bounce = when it hits the floor and comes up`,`
Which is easy to catch?|A big soft ball|A tiny hard ball|A wet soap|It is slow and soft.
You throw it up. When do you clap?|Before you catch it|After you sit|Never|Clap fast!
You keep dropping it. What may help?|Stand closer|Stand far away|Look away|Then go back a step at a time.`),
p('Kick','Use the inside of your foot.','soccer-ball',`
is a part of your foot|the heel, the toe, the inside, the sole|You can touch a ball with it.
is a part of your arm|the elbow, the wrist, the palm|It is not for kicks.`,`
kick = hit it with your foot
dribble = small kicks to keep it close
goal = where you want the ball to go`,`
How do you keep the ball close?|Small soft kicks|One big kick|Pick it up|It stays by your feet.
Where does your other foot go?|By the side of the ball|Far away|On the ball|It holds you up.
Score 2 goals, then 3 more. How many?|5|1|23|2 + 3 = 5`),
p('Play with a partner','Share, wait, help.','handshake',`
is good partner play|say well done, take turns, pass gently|You both have fun.
is poor partner play|keep the ball, push, say you are rubbish|It is no fun.`,`
turn = your time to play
share = let others use it too
pair = two people`,`
Your friend drops the ball. What do you say?|Good try!|Ha ha|You are bad|Kind words help.
There is one ball for two. What do you do?|Take turns|Fight|Hide it|Share it.
There are 10 children. How many pairs?|5|10|2|Two in each pair.`),
p('Tag','Chase, dodge, be fair.','person-running',null,`
tag = touch gently
chase = run after
dodge = move out of the way fast
catcher = the person who tags
safe place = where nobody can tag you`,`
How do you tag?|A soft touch|A push|A pull on a shirt|Nobody gets hurt.
How do you dodge?|Turn quickly|Stand still|Sit down|They will miss you.
You were tagged. What do you do?|Own up|Pretend not|Shout|That is fair.
Where do you look as you run?|All around|At your shoes|At the sky|So you do not bump.`),
p('Balance','Be still like a statue.','person-in-lotus-position',`
is easy to balance on|two feet, hands and knees, your bottom|A lot of you touches the floor.
is hard to balance on|one foot, tiptoes, one hand and one foot|Little of you touches the floor.`,`
balance = stay still and do not fall
wobble = shake from side to side
still = do not move`,`
How long do you hold it?|Count to 3|No time|One hour|1, 2, 3.
What helps you on one leg?|Look at one spot|Look all round|Hop|Your eyes help you.
You walk on a bench. Where do your arms go?|Out to the sides|In your pockets|Behind you|Like a plane.`),
p('Shapes with your body','Tall, wide, small, round.','star',null,`
star = arms and legs wide
tuck = small like a ball
straight = tall like a pencil
bridge = hands and feet down, tummy up high
arch = back bent like a banana`,`
Which is the smallest shape?|A tuck|A star|A straight shape|Hug your knees.
Which is the widest?|A star|A tuck|A pencil|Stretch out.
How do you make it look good?|Point your toes|Flop|Giggle|Be strong and still.
Make a shape like the letter T. Where are your arms?|Out to the sides|Up high|By your legs|Like a scarecrow.`),
p('Dance: be a snowflake','Light, slow, spin, melt.','snowflake',`
moves like a snowflake|float, spin slowly, land softly|It is light.
moves like a snowman melting|sink down, get smaller, spread on the floor|It is slow and heavy.`,`
float = move as if on air
spin = turn round
melt = go down slowly
stretch = make yourself long`,`
How do your feet land in this dance?|Softly|With a bang|On your heels hard|Snow makes no sound.
How do you end the dance?|Hold still|Run off|Talk|The picture is finished.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
p('Roll your body','Pencil roll, egg roll.','repeat-button',null,`
pencil roll = long and straight on the mat
egg roll = small and round on the mat
mat = a soft place to roll
rock = move back and forth on your back`,`
Where do you roll?|On a mat|On stairs|On a road|It is soft.
How many on one mat?|One|Five|Ten|Take turns.
In a pencil roll, where are your arms?|By your ears|On your hips|Out wide|Long and thin.
Your head feels funny. What do you do?|Sit for a bit|Roll more|Run|It will stop soon.`),
p('Jump high, jump far','Bend, swing, jump, land.','rabbit',`
helps you jump|bend your knees, swing your arms, push hard|You go further.
stops a good jump|stiff legs, arms still, looking back|You do not go far.`,`
far = a long way along
high = a long way up
land = come down`,`
Mia jumps 5 steps. Sam jumps 7. Who went further?|Sam|Mia|The same|7 is more.
How should your landing sound?|Quiet|Loud|Like a bell|Bend your knees.
You jump over a rope on the floor. It is raised. Now you must...|jump higher|jump lower|walk|Push more.`),
p('Climb and travel','Hold on, move one part at a time.','ladder',`
can you climb in PE|a climbing frame, a rope ladder, wall bars|It is made for it.
is not for climbing in PE|a stack of chairs, a curtain, a shelf|It can fall.`,`
grip = hold tight
over = go across the top
under = go below
through = go in one side and out the other`,`
How many hands do you use on a ladder?|Two|None|One finger|Hold on tight.
Who may go on the frame at the top?|One at a time, when told|All at once|Nobody ever|Wait for your turn.
How do you come down?|Slowly, facing the frame|Jump from the top|Head first|Feel for each step.`),
p('Join two moves','Do one, then the other.','link',null,`
first = what you do at the start
then = what you do next
sequence = moves in a row
smooth = with no stops`,`
Roll, then star jump. What is first?|Roll|Star jump|Clap|Say it as you do it.
Star, tuck, star, tuck. What is next?|Star|Tuck|Hop|It is a pattern.
How do you begin?|Stand tall and still|Flop|Chat|It shows you are ready.
How do you end?|Hold still and smile|Run away|Fall|It shows you are done.`),
p('Move like an animal','Bear, crab, frog, snake.','bear',`
moves on hands and feet|a bear walk, a crab walk, a monkey run|You use all four.
moves on the tummy|a snake slide, a seal pull, a worm wriggle|You stay low.`,`
crab walk = tummy up, on hands and feet
frog jump = squat down, then leap
bear walk = hands and feet down, bottom up`,`
Which makes your arms strong?|A bear walk|Sleeping|Sitting|Your arms hold you up.
Which way does a crab go?|Sideways|Up|It stays|Look at the beach!
Which animal goes the slowest?|A snail|A horse|A dog|Slide slowly.`),
p('Dance: toys come alive','Stiff like a robot, floppy like a doll.','teddy-bear',`
moves like a robot|stiff arms, sharp turns, stop and start|It is made of metal.
moves like a rag doll|floppy arms, a loose head, a soft fall|It is made of cloth.`,`
stiff = does not bend
floppy = bends a lot
wind up = turn the key to make a toy go`,`
The key runs out. What does the toy do?|Slows down and stops|Goes faster|Sings|It needs to be wound.
Jack in the box: what do you do?|Crouch, then jump up|Lie flat|Run|Pop!
How do soldiers march?|Straight legs, in time|Floppy|On tiptoe and slow|Left, right, left, right.`),
p('Dance in pairs','Copy me!','clapping-hands',null,`
copy = do the same as me
lead = go first
follow = go after
mirror = move as if in a mirror
together = at the same time`,`
Your partner goes low in the mirror game. You go...|low|high|away|Do just the same.
Who leads?|Take turns|Always me|Nobody|It is fair.
Hold hands and go round. What shape do you make?|A circle|A square|A line|Round and round.
You go too fast for your friend. What do you do?|Slow down|Go faster|Stop playing|Stay together.`),
p('Bat a ball','Watch it, tap it.','ping-pong',`
do you use to hit a ball|a bat, a racket, your open hand|It sends the ball away.
do you use to mark a space|a cone, a line, a hoop|It shows where to go.`,`
bat = you hit the ball with it
tap = hit gently
up = to the sky`,`
How do you keep a ball on a bat?|Hold it flat|Tip it|Shake it|Like a tray.
How do you hold a bat?|By the handle|By the top|With your chin|Hold it firmly.
Hit it 4 times, then 6 times. Which is your best?|6|4|10|6 is more.`),
p('Hoops and ropes','Jump in, jump out.','ring',`
can you do with a hoop|spin it, roll it, jump in it, step through it|It is a big ring.
can you do with a flat rope on the floor|walk along it, jump over it, make a wavy line|It is long and thin.`,`
in = inside the hoop
out = not inside
hoop = a big ring
swing = move back and forth`,`
In, out, in, out. What is next?|In|Out|Up|It starts again.
How do you spin a hoop on your waist?|Move your hips|Jump|Sit|Round and round.`),
p('Team games','We play as one.','trophy',`
helps your team|cheer, wait for your turn, run your best|All do their part.
does not help your team|sulk, jump the line, walk off|It lets friends down.`,`
team = people who play on the same side
relay = one goes, then the next
win = come first
lose = do not come first`,`
Your team loses. What do you say?|Well played|It is not fair!|Go away|Next time you may win.
When do you go in a relay?|When your friend tags you|At the start with all|Never|One at a time.`),
p('Stretch and rest','Cool down after you play.','person-in-lotus-position',`
is a cool down|walk slowly, stretch up tall, breathe deep|Your body gets calm.
is a warm-up|jog on the spot, star jumps, swing your arms|Your body gets ready.`,`
stretch = make yourself long
relax = let go
rest = stop and be calm`,`
When do you cool down?|At the end|At the start|In the middle|It helps your heart slow down.
How do you do the cat stretch?|On hands and knees, back up|On one leg|On your tummy|Like a cross cat.
What does your body need at night?|Sleep|Sweets|TV|You grow when you sleep.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
p('Run fast','Head up, arms pump.','running-shoe',`
helps you run fast|look ahead, swing your arms, lift your knees|You go like the wind.
slows you down|look back, hold your arms still, untied shoes|You lose time.`,`
race = see who is fastest
start line = where you begin
finish line = where you end`,`
When do you slow down?|After the finish line|Before it|At the start|Run right past it.
Ready, steady, ...|go!|stop!|sit!|Then you run.
First is Ana, then Ben, then Cal. Who is third?|Cal|Ana|Ben|1, 2, 3.`),
p('Throw far','Side on, big swing.','flying-disc',`
goes far|a ball thrown hard, a foam javelin, a frisbee|It cuts through the air.
does not go far|a feather, a tissue, a balloon|The air slows it.`,`
far = a long way
arm back = get ready to throw
let go = open your hand`,`
Who throws first?|One at a time, when told|All at once|Nobody|It is safe.
When do you go and get it?|When the teacher says|Right away|While others throw|Wait until it is clear.
Jo threw 6 steps, then 9 steps. How much more?|3|15|2|9 − 6 = 3`),
p('Jump over','Small hurdles, big smiles.','horse',null,`
hurdle = a low bar to jump over
stride = one big step
take off = leave the ground
clear it = go over and not touch it`,`
You run up to a hurdle. What do you do?|Jump over it|Stop|Kick it|Lift your knee.
You knock it down. What do you do?|Keep going|Cry|Go home|You can still finish.
Horse jumps: which foot goes first?|One leads, one follows|Both back|None|Like a big step.
There are 5 hurdles. You did 3. How many are left?|2|3|8|5 − 3 = 2`),
p('Skip with a rope','Turn, jump, turn, jump.','thread',`
helps you skip|a rope that fits you, small jumps, turn with your wrists|It is smooth.
makes it hard to skip|a very long rope, huge jumps, looking up|You trip.`,`
turn = move the rope over you
timing = jump at the right time
count = say the number of skips`,`
When do you jump?|When the rope is by your feet|When it is over your head|Any time|Watch it come.
You did 3 skips. Now you did 8. Did you get better?|Yes|No|The same|8 is more.
What can you say to keep time?|A rhyme|Nothing|A shout|It keeps the beat.`),
p('Move by the water','Walk, listen, stay with an adult.','person-swimming',`
is safe at the pool|walk slowly, stay with a grown-up, wear armbands|You have fun and stay safe.
is not safe at the pool|run, push a friend, jump on someone|A person may get hurt.`,`
float = stay on top of the water
splash = make the water fly
kick = move your legs to swim
bubbles = blow out in the water`,`
Who watches over the pool?|The lifeguard|The baker|The cat|They sit up high.
You see a friend in trouble in water. What do you do?|Shout for help|Jump in|Go home|Do not go in.`),
p('Follow a trail','Look for the next sign.','world-map',null,`
trail = a path to follow
clue = helps you find the way
map = shows the place from above
arrow = points the way
cone = marks a spot`,`
The arrow points left. Which way do you go?|Left|Right|Back|Follow it.
You found 4 of 6 cones. How many are left?|2|4|10|6 − 4 = 2
Who do you stay with?|Your partner|Nobody|A stranger|Two is safe.
You cannot find the next sign. What do you do?|Go back and look again|Go home|Take a new trail|It may be near.`),
p('Hit and run','Send it, then go!','cricket-game',`
is a job for the batter|hit the ball, run to the cone, drop the bat|They try to score.
is a job for the fielder|stop the ball, pick it up, throw it back|They try to stop the score.`,`
batter = hits the ball
fielder = gets the ball
score = the points you have
run = go from cone to cone`,`
Where do you hit the ball?|Into a gap|To a fielder|At a window|It takes longer to get.
You ran to the cone and back 3 times. What is your score?|3|1|6|One point each time.`),
p('Parachute games','Lift it all together.','rainbow',null,`
parachute = a big round cloth you hold as a team
mushroom = lift it high so it fills with air
ripple = small shakes like the sea
under = below the cloth`,`
How do you make a big mushroom?|All lift at once|One person lifts|Sit on it|Count: 1, 2, 3, up!
How do you hold it?|Two hands on the edge|With your teeth|One finger|Knuckles up.
The ball must stay on. What do you do?|Work together|Shake as hard as you can|Let go|Watch the ball.
You hear your name. What do you do?|Swap places under the cloth|Sit|Go home|Go fast before it falls.`),
p('Sports day','Do your best and cheer.','sports-medal',`
is a race on sports day|an egg and spoon race, a sack race, a beanbag race|You run it with friends.
is good to bring on sports day|a sun hat, a water bottle, a big smile|It gets hot!`,`
medal = a prize to wear
cheer = shout for your team
crowd = the people who watch`,`
You drop your egg. What do you do?|Pick it up and go on|Run with no egg|Sit down|It is the rule.
You come last. What do you do?|Finish and be proud|Stop half way|Cry|You did your best.
Red has 10 points. Blue has 8. Who is ahead?|Red|Blue|The same|10 is more.`),
p('Play outside','Fresh air is good for you.','playground-slide',`
can you do at the park|climb, swing, slide, kick a ball|You move your body.
can you do on the sofa|watch TV, take a nap, read a comic|Your body rests.`,`
active = moving a lot
helmet = keeps your head safe
scooter = has two wheels and you push with a foot`,`
What do you wear on a bike?|A helmet|A crown|A scarf|It keeps your head safe.
How long should you be active each day?|About 1 hour|1 minute|All night|It can be in little bits.
It is raining. How can you move?|Dance indoors|Do not move|Sleep|Put on a song.`),
p('My best game','Which did you love this year?','red-heart',null,`
skill = a thing you can do well
practise = do it again to get better
coach = helps you learn a sport
rule = what you must do in a game`,`
How do you get better?|Practise|Wait|Wish|A little each day.
You teach a game to a friend. What do you do first?|Show them|Shout|Win|Then let them try.
Why do games have rules?|To be fair and safe|To be hard|To be long|All know what to do.
You can catch 5 in a row. What is a good next goal?|7 in a row|1 in a row|None|A little more.`),
p('Strong body, happy mind','Eat, drink, move, sleep.','flexed-biceps',`
helps your body|water, sleep, fruit, running about|It keeps you well.
does not help your body|sweets all day, no sleep, sitting all day|You feel tired.`,`
strong = can lift and push
healthy = your body is well
happy = how play can make you feel`,`
What can you do when you are cross?|Run or breathe slowly|Hit|Shout at a friend|Moving helps.
What makes bones strong?|Milk and jumping|Sweets|TV|Milk has calcium.
How much sleep do you need at 6?|About 9 to 12 hours|2 hours|5 hours|You grow at night.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].pe.days=1;

COURSE[1].re=[
/* ---- autumn term ---- */
r('I am special','There is only one you.','star',`
makes you special|your name, your smile, your own ideas|It is only yours.
is the same for all of us|we need food, we need love, we need sleep|Everyone needs it.`,`
special = one of a kind
name = what people call you
gift = something you are good at`,`
Are you just like your friend?|No, and that is good|Yes|Only in school|We are all different.
What do many Christians, Jews and Muslims believe about people?|God made each of us|We are robots|We are all the same size|So each one matters.
Who gave you your name?|My family|The teacher|A cat|Some names have a meaning.`),
r('My family and friends','People who love and help me.','house',`
is a kind thing to do at home|lay the table, share a toy, give a hug|It shows love.
is an unkind thing to do at home|shout, break a toy, tell a lie|It makes people sad.`,`
family = the people who care for you
friend = a person you like and trust
love = care a lot`,`
Are all families the same?|No|Yes|Only on Sunday|Big, small, all are fine.
Your friend is sad. What do you do?|Sit with them|Laugh|Run away|Ask what is wrong.
How do you make a new friend?|Say hello and play|Push in|Hide|A smile helps.`),
r('Belonging','A badge, a jumper, a name.','school',`
do you belong to|a family, a class, a football team|You are part of it.
do you wear to show you belong|a badge, a school jumper, a team shirt|It shows your group.`,`
belong = be part of a group
group = people together
welcome = make someone feel at home`,`
A new child comes to class. What do you say?|Come and play|Go away|Nothing|They will feel at home.
Why do some people wear a cross on a chain?|They follow Jesus|They like maths|They are lost|It is a Christian sign.
Why do some Sikh boys cover their hair?|It is part of their faith|It is cold|It is a game|They do not cut their hair.`),
r('Harvest: thank you for food','In autumn we say thank you.','sheaf-of-rice',`
could you give at harvest|a tin of beans, a bag of rice, a box of cereal|It lasts a long time.
could you not give at harvest|an ice lolly, a bitten apple, a cup of milk|It will not last.`,`
harvest = when crops are picked
thankful = glad for what you have
share = give some to others`,`
Who grows our food?|Farmers|Pilots|Singers|They work in the fields.
Who do Christians thank at harvest?|God|The king|A bus driver|They sing in church.
Where does the food go after?|To people who need it|In the bin|Under a bed|A food bank gives it out.`),
r('Who is Jesus?','Christians believe he is the Son of God.','latin-cross',null,`
Jesus = the man Christians follow
Christian = a person who follows Jesus
Bible = the special book of Christians
disciple = a friend and follower of Jesus`,`
What did Jesus tell people to do?|Love each other|Be rich|Win races|He was kind to all.
How many special friends did he pick?|12|2|100|They went with him.
What did he do in the storm?|He made it calm|He ran|He slept all day|His friends were amazed.
Who did Jesus let come close?|Children|Only kings|Nobody|He said: let them come to me.`),
r('A story of a lost sheep','Each one matters.','ewe',null,`
shepherd = looks after sheep
lost = cannot be found
found = not lost any more
parable = a story with a meaning`,`
How many sheep did the man have?|100|10|5|He knew each one.
How many got lost?|1|10|50|He went to look for it.
What did he do when he found it?|He was happy and had a party|He was cross|He sold it|He carried it home.
What does the story mean to Christians?|God cares for each person|Sheep are silly|Never walk|You matter too.`),
r('Diwali','Hindus and Sikhs light lamps.','diya-lamp',`
do you see at Diwali|small lamps, bright patterns on the floor, fireworks, sweets|It is the festival of lights.
do you see at Easter|chocolate eggs, chicks, hot cross buns|It comes in spring.`,`
diva = a small lamp
Rama = the prince in the story
Sita = Rama’s wife
rangoli = a bright pattern on the floor`,`
Who took Sita away?|A king with ten heads|A bear|A shepherd|His name was Ravana.
Who helped Rama?|Hanuman the monkey|A cat|Goldilocks|He was brave and loyal.
Why do people light lamps?|Light wins over dark|To cook|To read|Good wins over bad.`),
r('Remember and be thankful','We think of people who helped us.','dove',`
is a way to remember|light a candle, wear a poppy, be silent|It gives us time to think.
is a way to say thank you|make a card, give a hug, say the words|It shows you are glad.`,`
remember = keep in your mind
peace = no fighting
quiet = with no noise`,`
How do you act in a two minute silence?|Still and quiet|Loud|You sing|Think of others.
Which bird means peace?|A dove|A crow|A hen|It is white.
Whom could you thank today?|Anyone who helped me|Nobody|A stone|A cook, a teacher, a friend.`),
r('Special light: Hanukkah','Jewish families light candles for eight nights.','menorah',null,`
Hanukkah = a Jewish festival of light
dreidel = a spinning top
latke = a potato cake
Jewish = a person whose faith is Judaism`,`
How many nights?|8|1|5|One more candle each night.
What lasted for eight days in the story?|A little oil|A cake|A song|It was only enough for one.
What do children win in the dreidel game?|Chocolate coins|Sheep|Shoes|It is fun!
How do latkes get crisp?|They are fried in oil|They are frozen|They are boiled|Oil reminds people of the story.`),
r('Advent: waiting','Four weeks until Christmas.','candle',null,`
Advent = the time before Christmas
wait = stay until it comes
calendar = open a door each day
wreath = a ring of green leaves with candles`,`
How many doors are on most Advent calendars?|24|7|100|One for each day until Christmas Eve.
What are Christians waiting for?|The birthday of Jesus|Snow|A race|It is on 25 December.
Is it easy to wait?|No, but it can be nice|Yes, always|You cannot|It makes it special.
How many big Sundays are in Advent?|4|1|10|One candle for each.`),
r('Baby in a manger','The Christmas story.','star',`
is in the Christmas story|Mary, a donkey, shepherds, a bright star|You see it in a school play.
is not in the Christmas story|a snowman, a wolf, a train|It is not in the Bible story.`,`
Mary = the mother of Jesus
Joseph = Mary’s husband
manger = a box for animal food
Bethlehem = the town where Jesus was born`,`
Why was he put in a manger?|There was no room to stay|He liked hay|It was a game|The town was full.
Who followed the star?|The wise men|The sheep|The innkeeper|They brought gifts.`),
r('Gifts','Giving makes two people happy.','wrapped-gift',`
is a gift you can hold|a toy, a book, a scarf|You can wrap it.
is a gift you cannot hold|a smile, help, a kind word|It costs no money.`,`
give = let someone have it
gold = one of the gifts for Jesus
kind = good to others`,`
You get a gift you do not love. What do you say?|Thank you|Yuck|Take it back|They tried to be kind.
How many gifts did the wise men bring?|3|1|12|Gold, frankincense and myrrh.
What can you give Gran for free?|A hug|A car|A ring|Love costs nothing.`),
r('Festivals we know','A festival is a happy special day.','party-popper',`
is a festival|Eid, Diwali, Christmas, Hanukkah|People meet, eat and pray.
is not a festival|a wet Tuesday, a trip to the dentist, bedtime|It is not a day for all to celebrate.`,`
festival = a special happy time
celebrate = do something fun for a special day
feast = a big meal`,`
What do many festivals share?|Food, light and family|Homework|Silence all day|People love to meet.
Your friend has a festival you do not know. What do you do?|Ask about it|Laugh|Hide|It is fun to learn.
What does Eid Mubarak mean?|Have a blessed Eid|Good night|Go home|Say it to a Muslim friend.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
r('Special books','We handle them with care.','open-book',`
is a holy book|the Bible, the Qur’an, the Torah|People learn from it.
is not a holy book|a comic, a cook book, a phone book|It is for other things.`,`
Qur’an = the holy book of Muslims
Torah = the holy scroll of Jewish people
holy = very special to God`,`
How do you hold a special book?|With clean hands|With jam on your hands|By one page|It shows care.
Where do Muslims keep the Qur’an?|On a high shelf|On the floor|In the bath|It is the top place.
What is your special book?|The one you love|There are none|Only a thick one|Each of us can pick.`),
r('Noah and the ark','A big boat, a big flood, a rainbow.','rainbow',null,`
Noah = the man who built the ark
ark = a very big boat
flood = too much water on the land
rainbow = God’s sign of a promise`,`
How did the animals go in?|Two by two|All at once|One at a time each day|One male and one female.
What did the dove bring back?|A leaf|A fish|A stone|There was dry land.
How long did it rain?|40 days and nights|1 hour|1 year|It is in the Bible and the Torah.
What does a rainbow mean in the story?|A promise|A race|A storm|God said: never again.`),
r('How the world began','Many people believe God made the world.','globe-showing-europe-africa',null,`
creation = the making of the world
day one = light, in the Bible story
rest = what God did on day seven
care = look after`,`
How many days are in the Bible story with the rest day?|7|3|10|Six to make, one to rest.
What did God say when it was done?|It is good|It is bad|Start again|So people should take care of it.
How can you care for the world?|Pick up litter|Drop litter|Leave taps on|Small things help.
Do all people think the world began like that?|No|Yes|Only cats|There are many ideas.`),
r('Special places: church','Christians meet here.','church',`
is in a church|a cross, an altar, a font, a bell|You see it when you visit.
is in a swimming pool|a slide, a lifeguard, a lane rope|It is for swimming.`,`
church = where Christians meet
font = holds water for a baptism
vicar = leads a church`,`
What day do many go to church?|Sunday|Monday|Friday|They sing and pray.
What do coloured windows show?|Bible stories|Cartoons|Maps|Light shines through them.
How do you act inside?|Quietly|Loudly|You run|People may be praying.`),
r('Special places: mosque','Muslims meet here to pray.','mosque',`
do Muslims use to pray|a mat, water to wash, beads|It helps them to pray.
would you not find in a mosque|a statue, a football pitch, an altar|It is not used there.`,`
mosque = where Muslims meet
Muslim = a person who follows Islam
Allah = the word Muslims use for God
imam = leads the prayers`,`
What do you do at the door?|Take off your shoes|Put on a crown|Ring a bell|It keeps the floor clean.
How many times a day do many Muslims pray?|5|1|10|Morning to night.`),
r('Special places: synagogue','Jewish people meet here.','synagogue',null,`
synagogue = where Jewish people meet
rabbi = a Jewish teacher
scroll = a long roll with writing
kippah = a small round cap
Shabbat = the Jewish rest day`,`
What do many men and boys wear on their heads?|A kippah|A crown|A helmet|It shows respect for God.
Where are the scrolls kept?|In a cupboard called the Ark|In a bin|On a bus|It is very special.
When does Shabbat start?|Friday evening|Monday morning|Sunday noon|Families light two candles.
What is the plaited bread called?|Challah|Pitta|Naan|It is soft and sweet.`),
r('My own special place','Where do you feel calm?','sleeping-face',`
could be a calm place|a cosy bed, a quiet garden, a den|You can rest and think.
is a very noisy place|a train station, a fairground, a busy road|It is hard to think.`,`
calm = not worried
pray = talk to God
think = use your mind`,`
What can you do in a calm place?|Think or pray|Shout|Race cars|Be still.
Must a special place be big?|No|Yes|Only if it is old|It can be under a table!
How do you treat someone’s special place?|With care|Jump on it|Paint it|You would want the same.`),
r('Stories about being kind','The Good Samaritan.','handshake',null,`
Samaritan = the man who stopped to help
robber = a person who steals
neighbour = anyone who needs your help
donkey = carried the hurt man`,`
How many people walked past the hurt man?|2|1|10|They did not help.
Who helped?|A man from another land|His brother|The robber|He paid for a room too.
What did Jesus mean?|Be kind to everyone|Never go out|Buy a donkey|Even to people you do not know.
A child you do not know falls over. What do you do?|Help them|Walk on|Laugh|Be a good neighbour.`),
r('Holi: a day of colour','Hindus welcome spring.','artist-palette',null,`
Holi = the festival of colours
Hindu = a person who follows Hinduism
Krishna = a god who loved to play
bonfire = lit the night before Holi`,`
What do people throw?|Coloured powder|Snow|Stones|Red, green, yellow, pink!
What do you wear?|Old clothes|Your best suit|A coat|They will get messy.
When is it?|Spring|Winter|Autumn|New life begins.
What do people do after the fun?|Wash and share sweets|Go to war|Stay cross|Friends make up.`),
r('Moses','A baby in a basket, a brave leader.','baby',null,`
Moses = led his people out of Egypt
basket = kept the baby safe on the river
Pharaoh = the king of Egypt
free = nobody owns you`,`
Who found baby Moses?|A princess|A shepherd|A fish|She was bathing in the river.
Who watched over him?|His big sister|A dog|The king|Her name was Miriam.
What did Moses say to the king?|Let my people go|Good night|Buy my sheep|He asked again and again.
What did the sea do?|It opened up|It froze|It sang|They walked across.`),
r('Easter','Christians believe Jesus came back to life.','hatching-chick',`
is a sign of new life|an egg, a chick, a lamb, a bud|Something new begins.
is part of the Easter story|a cross, a garden, an empty tomb|It is in the Bible.`,`
Easter = the most important Christian festival
tomb = a cave where a body was laid
Good Friday = the day Jesus died`,`
How did his friends feel on Easter Sunday?|Full of joy|Cross|Bored|They had been very sad.
What is on a hot cross bun?|A cross|A star|An egg|It is for Good Friday.
Why do we eat chocolate eggs?|Eggs mean new life|Hens make them|They are round|A chick comes out of an egg.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
r('Muhammad and the kittens','Be gentle with animals.','cat',null,`
Muhammad = the prophet of Islam
prophet = tells people God’s message
gentle = soft and kind
cloak = a big loose coat`,`
In one story Muslims tell, a cat slept on his sleeve. What did he do?|Cut the cloth and let it sleep|Woke it|Shouted|He did not want to wake it.
What did the thirsty dog get in another story?|Water from a man’s shoe|A bone|A bed|God was pleased with the man.
What do these stories teach?|Be kind to all animals|Cats are kings|Shoes are cups|Each creature matters.
How do you pick up a kitten?|Gently, with two hands|By the tail|By one ear|It is small.`),
r('Ramadan and Eid','A month to think of others.','crescent-moon',`
do people do in Ramadan|do not eat in the day, pray more, give to the poor|It is a month to think of God.
do people do at Eid|wear new clothes, visit family, give gifts|It is a party!`,`
Ramadan = the month when Muslims fast
Eid = the feast at the end
fast = do not eat for a time
date = a sweet fruit to eat at sunset`,`
What do people look for in the sky?|The new Moon|The Sun|A kite|Then it is Eid.
Do little children fast?|No|Yes|Only at noon|They can help in other ways.`),
r('Guru Nanak and sharing','Everyone can sit and eat.','pot-of-food',null,`
Guru Nanak = the first Sikh teacher
Sikh = a person who follows the Gurus
gurdwara = where Sikhs meet
langar = a free meal for all`,`
Who can eat the free meal?|Anyone|Only kings|Only Sikhs|Come and sit down.
Where do people sit?|On the floor together|On thrones|Outside|All are the same.
What did young Nanak do with his money?|Fed hungry people|Bought a horse|Hid it|He said it was a good buy.
How can you be like him?|Share your food|Eat alone|Hide it|Share with a smile.`),
r('The Buddha and the swan','The Buddha was kind.','swan',null,`
Buddha = a wise teacher long ago
Siddhartha = his name when he was a boy
Buddhist = a person who follows the Buddha
swan = the bird he saved`,`
Who shot the swan?|His cousin|His dad|A king|It fell from the sky.
What did Siddhartha do?|Made it well|Ate it|Sold it|He pulled out the arrow.
Who should keep the swan? The wise man said...|the one who saved it|the one who shot it|nobody|It belongs to the one who loves it.
What do Buddhists try not to do?|Hurt living things|Walk|Smile|Not even an ant.`),
r('Welcome, baby!','How families welcome a new child.','baby',`
do some Christians do|pour water on the head, light a candle, choose godparents|It is a baptism.
do some Muslims do|whisper a prayer in the baby’s ear, put something sweet on the tongue, give money to the poor|It welcomes the baby.`,`
baptism = a baby or adult joins the church
godparent = helps a child as they grow
name day = when a baby gets its name`,`
How do you hold a new baby?|Hold up its head|By one arm|You throw it|It is not strong yet.
Why do we have a party?|A new life is a gift|To sell cake|To be loud|Everyone is glad.`),
r('A wedding','Two people make a promise.','ring',null,`
wedding = when two people marry
promise = say you will and mean it
ring = a circle with no end
bride = a woman on her wedding day
groom = a man on his wedding day`,`
What does the ring mean?|Love that does not end|Money|A race|It goes round and round.
What do many Hindu brides wear?|Red|Black|Grey|It is a lucky colour.
What do they do most of all?|Make promises|Eat|Sing|I will love you.
What promise can you make to a friend?|I will be kind|I will win|I will shout|Then keep it.`),
r('Rules that help us','Be kind. Be fair. Be safe.','scroll',`
is a good rule|tell the truth, wait your turn, do not hurt others|It keeps us safe and fair.
is a silly rule|only cats may sit, hop to the shops, never blink|It helps nobody.`,`
rule = tells you what to do
truth = what is real
Ten Commandments = ten rules given to Moses`,`
What is the best rule for all?|Treat others as you want to be treated|Be first|Win|It is the Golden Rule.
What would happen with no rules?|People may get hurt|All would be calm|Nothing|Think of a road with no lights.
You broke a rule. What do you do?|Say sorry and put it right|Hide|Blame a friend|We all make mistakes.`),
r('Say sorry, be friends again','It takes a brave heart.','hugging-face',`
helps you make up|say sorry, listen, shake hands|You can be friends again.
makes it worse|call names, walk off, tell lies|Your friend feels hurt.`,`
sorry = you wish you had not done it
forgive = stop being cross with someone
mend = make it good again`,`
Zacchaeus took too much money. What did he do after he met Jesus?|Gave it back|Took more|Hid it|He gave back four times as much.
Your friend says sorry. What can you say?|That’s OK, let’s play|I will never play|Go away|You feel better too.
Is it OK to need some time?|Yes|No|Only on Mondays|Then talk again.`),
r('Look after the world','We are caretakers.','seedling',`
helps the world|plant a seed, feed the birds, turn off the light|It is kind to nature.
hurts the world|drop litter, waste food, pull up flowers|It harms living things.`,`
caretaker = looks after a place
nature = plants, animals and land
recycle = make old things new`,`
Who made the world, as many people believe?|God|A builder|A robot|So they want to care for it.
What do Jewish people plant on Tu B’Shevat?|Trees|Coins|Shoes|It is the birthday of the trees.
What can you do with an apple core?|Put it in the compost|Drop it in class|Post it|It feeds the soil.`),
r('Big questions','Ask, wonder, listen.','thinking-face',`
is a big question|who made the stars, why are we here, what is love|People have thought about it for a long time.
is a small question|where is my sock, what is for tea, is it raining|You can find out at once.`,`
wonder = want to know
idea = a thought
answer = what you say to a question`,`
Your friend thinks a different thing. What do you do?|Listen|Shout|Laugh|You may learn something.
Can a grown-up not know the answer?|Yes|No|Never|Some questions are very hard.
Is it good to ask why?|Yes|No|Only once|It is how we learn.`),
r('Helpers in faith','People who help others.','raised-hand',null,`
vicar = helps people at church
rabbi = teaches in a synagogue
imam = leads prayer in a mosque
nurse = helps people who are ill
volunteer = helps for no money`,`
What does a vicar do at a wedding?|Leads it|Bakes the cake|Drives|They read out the promises.
Who can help others?|Anyone|Only grown-ups|Only rich people|You can too.
Do you need a faith to be kind?|No|Yes|Only at Christmas|All people can be kind.
What did Mother Teresa do?|Cared for the poor|Flew planes|Sold shoes|She gave her life to it.`),
r('Same and different','We are all people.','rainbow',`
is a place to worship|a church, a mosque, a synagogue, a temple|People meet there to pray.
is a special book|the Bible, the Torah, the Qur’an|People read it to learn.
is a festival|Easter, Eid, Holi, Diwali|People celebrate it.`,`
respect = be polite to all
faith = what a person believes
different = not the same`,`
What do most faiths teach?|Be kind|Be loud|Be first|So do people with no faith.
Your friend does not eat pork. What do you do at your party?|Have other food too|Only have pork|Do not ask them|Then all can eat.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].re.days=1;
}
