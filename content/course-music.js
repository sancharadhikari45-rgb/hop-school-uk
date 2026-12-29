/* MUSIC, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('music',2), {wk:w3,back:b3}=KIT.weeks('music',3);

COURSE[2].music=[
/* ---- autumn term ---- */
w2('Sounds around us','Close your eyes and listen.','headphone',`
is a sound from nature|birdsong, thunder, a stream, wind in the trees|Nature makes it.
is a sound made by a machine|a car horn, a hoover, a train, an alarm clock|A machine makes it.`,`
sound = something you hear
silence = no sound at all
echo = a sound that bounces back
listen = hear with care`,`
What do you use to hear?|Your ears|Your nose|Your hands|Keep still and quiet to hear more.
What makes a sound?|Something that shakes very fast|Something still|Colour|This shaking is called vibration.
Where might you hear an echo?|In a cave|In a bed|In a soft coat|Hard walls bounce the sound back.`,'Singing and listening'),
w2('Loud and quiet','Music can be loud, quiet or in between.','speaker-high-volume',`
is usually loud|a marching band, a lion’s roar, fireworks, a jet plane|You hear it from far away.
is usually quiet|a whisper, a ticking watch, a cat’s step, a falling leaf|You must be close to hear it.`,`
dynamics = how loud or quiet music is
crescendo = getting louder bit by bit
whisper = speak very quietly
volume = how loud a sound is`,`
Which suits a sleeping baby?|Quiet music|Loud drums|A siren|Soft sounds help you rest.
How do you play a drum quietly?|Tap it gently|Hit it hard|Shout at it|Less force makes less sound.
What does the Italian word forte mean?|Loud|Quiet|Fast|And piano means quiet.`,'High, low, loud, quiet'),
w2('Fast and slow','Tempo is the speed of music.','racing-car',`
could go with fast music|a galloping horse, a race, a busy bee, popping corn|It moves quickly.
could go with slow music|a tortoise, a sunset, a sleepy bear, a floating cloud|It moves slowly.`,`
tempo = how fast or slow music is
beat = the steady pulse of music
speed up = go faster
lullaby = a soft slow song to help a child sleep`,`
Which is the slowest?|A lullaby|A running song|A jig|It helps a child to sleep.
The music gets faster. What should your feet do?|Step faster|Stop|Step slower|Move with the beat.
What do you call the speed of music?|Tempo|Pitch|Volume|Pitch is high or low.`,'High, low, loud, quiet'),
w2('High and low','Pitch is how high or low a sound is.','bird',`
makes a high sound|a mouse, a whistle, a small bell, a triangle|Small things often make high sounds.
makes a low sound|a cow, a tuba, a big drum, thunder|Big things often make low sounds.`,`
pitch = how high or low a sound is
note = one musical sound
melody = the tune of a song
scale = notes in order, going up or down`,`
Which has the lower sound?|A double bass|A violin|A recorder|It is much bigger.
You walk up the notes of a piano to the right. They get...|higher|lower|louder|Left is low and right is high.
A short string sounds...|higher than a long one|lower than a long one|the same|Short things shake faster.`,'High, low, loud, quiet'),
w2('Keep the beat','The beat is steady, like your heart.','red-heart',null,`
beat = the steady pulse of music
steady = always the same speed
clap = hit your hands together
march = walk to a steady beat`,`
Which one keeps a steady beat?|A ticking clock|Rain on a roof|A sneeze|Tick, tick, tick: always the same gap.
Clap, clap, clap, rest. How many claps?|3|4|2|The rest is silent.
4 beats, then 4 beats. How many in all?|8|4|44|4 + 4 = 8
What do you do on a rest?|Make no sound|Clap louder|Stop for good|The beat goes on inside your head.
What part of your body has its own beat?|Your heart|Your elbow|Your hair|Put your hand on your chest.
What does a conductor do?|Keeps everyone together|Sells tickets|Plays every part|The arms show the beat.
Which is the best way to feel a beat?|Tap your foot|Hold your breath|Shut the book|Your body helps you.`),
w2('Rhythm patterns','Rhythm is a pattern of long and short sounds.','drum',null,`
rhythm = a pattern of long and short sounds
pattern = something that happens in the same way again
long note = a sound that lasts
short note = a quick sound`,`
How many claps in the word butterfly?|3|1|2|But-ter-fly
How many claps in the word cat?|1|2|3|One beat of the word.
How many claps in the word tiger?|2|1|3|Ti-ger
How many claps in the word caterpillar?|4|2|3|Cat-er-pil-lar
Which word has the same rhythm as apple?|Carrot|Pear|Banana|Ap-ple and car-rot both have 2 claps.
Long, short, short, long. What is the last sound?|Long|Short|Silent|Say it out loud.
Is rhythm the same as the beat?|No, the beat stays steady|Yes|Only in drums|You can clap a rhythm on top of a beat.`),
w2('Four families of instruments','Strings, woodwind, brass and percussion.','violin',`
is a string instrument|a violin, a guitar, a cello, a harp|You pluck it, strum it or use a bow.
is a wind instrument|a flute, a trumpet, a recorder, a tuba|You blow into it.
is a percussion instrument|a drum, a tambourine, a triangle, maracas|You hit it, shake it or scrape it.`,null,`
What do you use to play a violin?|A bow|A stick|Your feet|The bow slides across the strings.
How many strings has a violin?|4|6|10|A guitar has 6.
What is a brass instrument made of?|Metal|Wool|Wood|Think of a shiny trumpet.
Which one can you strum?|A guitar|A drum|A flute|Move your hand across all the strings.`,'Instruments'),
w2('Percussion: hit, shake, scrape','These instruments keep the beat.','drum',`
is an instrument you shake|maracas, bells on a strap, an egg shaker|Little beads or bells move inside.
is an instrument you hit|a drum, a triangle, a xylophone, a gong|You use a beater or your hand.
is an instrument you scrape|a guiro, a washboard|It has bumps.`,`
beater = a stick with a soft or hard end
tuned percussion = percussion that can play a melody
untuned percussion = percussion with no clear notes
grip = how you hold something`,`
Which one can play a tune?|A xylophone|A drum|A shaker|Each bar has its own note.
How do you stop a triangle from ringing?|Touch it|Blow on it|Shout|Your fingers stop the shaking.
How should you hold a triangle?|By its string|In your fist|With both hands|Then it can ring.`,'Instruments'),
w2('Singing well','Stand tall, breathe low and open your mouth.','microphone',`
helps you sing well|standing tall, taking a deep breath, opening your mouth, listening to others|Your voice comes out clear.
does not help you sing well|shouting, slumping, singing with a mouth full of food|It can hurt your voice or spoil the sound.`,`
warm up = get your voice or body ready
breath = air you take in
in tune = at the right pitch
lyrics = the words of a song
choir = a group of people who sing together`,`
Where does the sound of your voice start?|In your throat|In your feet|In your ears|Put your hand there and hum.
When should you breathe in a song?|At the end of a line|In the middle of a word|Never|Then the words make sense.
Why warm up your voice?|So it does not get sore|To get louder than others|To save time|Hum first, then sing softly.`,'Singing and listening'),
w2('Songs for special times','We sing to celebrate, to work and to rest.','musical-notes',`
is a song for a birthday or party|Happy Birthday, a dance song, For He’s a Jolly Good Fellow|People sing it to have fun together.
is a song for bedtime|Twinkle Twinkle Little Star, Rock-a-bye Baby|It is soft and slow.
is a song sung at Christmas|Jingle Bells, Silent Night, Away in a Manger|People sing it in December.`,`
carol = a song for Christmas
anthem = a special song for a country or group
sea shanty = a song that sailors sang as they worked
verse = a part of a song with new words
chorus = the part of a song that comes again`,`
Which part of a song repeats?|The chorus|The verse|The title page|You sing the same words again.
Why did sailors sing shanties?|To pull the ropes together|To scare fish|To fall asleep|The beat kept them in time.`,'Singing and listening'),
w2('Echo songs and rounds','One sings, the others copy.','loudspeaker',null,`
echo song = a song where you copy the leader
round = a song where groups start one after another
leader = the person who goes first
solo = one person sings or plays
duet = two people sing or play together`,`
What do you do in an echo song?|Copy the leader|Sing something new|Stay silent|Listen, then sing it back.
Which song can be sung as a round?|London’s Burning|Happy Birthday only|The alphabet of cars|Groups start one line apart.
In a round, when does group 2 start?|After group 1 sings the first line|Before group 1|Never|The parts overlap.
How many people are in a duet?|2|1|4|Solo is 1 and duet is 2.
Your part is next. What do you do?|Watch the leader|Look out of the window|Start early|A nod tells you when.
Why cover one ear in a round?|To hear your own part|To keep warm|To look cool|It helps you stay in tune.`),
w2('Stories in sound: Peter and the Wolf','Each character has its own instrument.','duck',null,`
Prokofiev = the man who wrote Peter and the Wolf
composer = a person who writes music
character = a person or animal in a story
orchestra = a large group of players`,`
Which instrument is the bird in Peter and the Wolf?|The flute|The drums|The horns|It is high and fluttery.
Which instrument is the duck?|The oboe|The trumpet|The harp|It sounds a bit like a quack.
Which instruments are the wolf?|French horns|Flutes|Triangles|They sound dark and scary.
Which instrument is the cat?|The clarinet|The tuba|The violin|It creeps along softly.
Which instrument is Grandfather?|The bassoon|The flute|The bell|It is low and grumpy.
Which instruments play for Peter?|Strings|Drums|Trumpets|His tune is happy and bouncy.
Which instruments are the hunters’ gun shots?|Drums|Flutes|Violins|They go boom.`),
w2('Winter concert','Practise, listen, smile and bow.','christmas-tree',`
helps a concert go well|practising your part, watching the leader, standing still, starting together|The music sounds good.
spoils a concert|chatting, waving at friends, playing at the wrong time|People cannot hear the music.`,`
concert = a show with music
audience = the people who listen
bow = bend to say thank you
practise = do it again to get better`,`
What do you do if you make a mistake?|Carry on|Stop and cry|Start again|Most people will not notice.
How does an audience say thank you?|They clap|They leave|They sleep|Then you bow.
What helps you learn a song?|A little practice each day|One long go|Reading about food|Your memory grows bit by bit.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Reading pictures of sound','A shape can stand for a sound.','musical-score',`
could stand for a loud sound|a big dark circle, a thick line, a huge star|Big shapes are loud.
could stand for a quiet sound|a tiny dot, a thin pale line, a small star|Small shapes are quiet.`,`
graphic score = shapes that show the sounds to play
symbol = a sign that stands for something
score = music written down
rest = a silent beat`,`
A line goes up. What should your voice do?|Go higher|Go lower|Stop|Up means higher pitch.
Dot, dot, long line. What do you play?|Short, short, long|Long, long, short|Nothing|Read from left to right.
What could an empty box mean?|Silence|Loud|High|It is a rest.`),
w2('Reading music: first notes','A crotchet is 1 beat. Two quavers fit in 1 beat.','musical-note',null,`
crotchet = a note that lasts 1 beat
quaver = a note that lasts half a beat
minim = a note that lasts 2 beats
rest = a silent beat
stave = the five lines that music is written on`,`
How many lines are in a stave?|5|4|7|Count them on a music sheet.
Two crotchets last how many beats?|2|1|4|1 + 1 = 2
Two quavers last how many beats?|1|2|4|Half and half make one.
Which is longer, a minim or a crotchet?|A minim|A crotchet|They are the same|A minim is 2 beats.
A minim and a crotchet last how many beats?|3|2|4|2 + 1 = 3
Ta, ta, ti-ti, ta. How many beats?|4|5|3|Ti-ti is two sounds in one beat.
What do you do on a crotchet rest?|Stay silent for 1 beat|Clap|Sing|Count it in your head.`),
w2('Beats in a bar','Many tunes go 1, 2, 3, 4.','input-numbers',null,`
bar = a small group of beats
strong beat = the beat you feel most
waltz = a dance with 3 beats in a bar
march = music with 2 or 4 beats for walking`,`
How many beats does a waltz have in a bar?|3|4|5|Oom-pah-pah
2 bars of 4 beats. How many beats?|8|6|2|2 × 4 = 8
3 bars of 3 beats. How many beats?|9|6|12|3 × 3 = 9
Which beat is often the strongest?|The first|The last|The quiet one|Say ONE two three.
Left, right, left, right. How many beats before it repeats?|2|3|5|Two feet, two beats.
What do bar lines do?|Split the music into groups|Stop you from playing|Make it loud|They help you count.`),
w2('The orchestra','Many players, one piece of music.','violin',`
is in the string family|a violin, a viola, a cello, a double bass|It has strings and a bow.
is in the brass family|a trumpet, a trombone, a French horn, a tuba|It is metal and you buzz your lips.
is in the woodwind family|a flute, a clarinet, an oboe, a bassoon|You blow into it and cover holes.`,`
orchestra = a large group of players
conductor = the person who leads the orchestra
baton = the stick a conductor uses
family = a group of instruments that are alike`,`
Which family sits at the front?|Strings|Percussion|Brass|They are quieter, so they sit close.
Which is the biggest string instrument with a bow?|The double bass|The violin|The viola|You stand up to play it.`,'Instruments'),
w2('Strings','Pluck, strum or bow.','guitar',null,`
pluck = pull a string with a finger
strum = sweep across many strings
bow = a stick with hair that you slide on strings
fret = a thin bar across a guitar neck`,`
How many strings are on most guitars?|6|4|10|Each has a different pitch.
Which has the lowest sound?|A double bass|A violin|A viola|Bigger means lower.
How can you make a string sound higher?|Make it tighter or shorter|Make it looser|Paint it|It shakes faster.
Which has about 47 strings?|A harp|A guitar|A violin|You pluck it with both hands.
Which string instrument is small with 4 strings, from Hawaii?|A ukulele|A cello|A harp|It is fun for small hands.
Which string instrument comes from India?|A sitar|A banjo|A bagpipe|It has a long neck and rings softly.
What is inside a guitar?|Air|Water|Wool|The hollow body makes the sound louder.`,'Instruments'),
w2('Wind instruments','Air makes the sound.','trumpet',null,`
mouthpiece = the part you blow into
reed = a thin strip that shakes when you blow
valve = a button that changes the note on a trumpet
slide = the part of a trombone that moves in and out`,`
How do you change the note on a recorder?|Cover holes with your fingers|Shake it|Hit it|More holes covered makes a lower note.
Which brass instrument has a slide?|A trombone|A trumpet|A tuba|Push out for low notes.
What do your lips do on a trumpet?|Buzz|Whistle|Nothing|Try it: press your lips and blow.
Which is played with a bag of air?|Bagpipes|A flute|A harp|They are well known in Scotland.
Which is the biggest brass instrument?|A tuba|A trumpet|A cornet|It has a deep low sound.
How do you hold a flute?|Out to the side|Straight down|On the floor|You blow across the hole.
Which one is often the first wind instrument at school?|A recorder|A tuba|A bassoon|It is light and easy to blow.`,'Instruments'),
w2('Music and feelings','Listen. How does it make you feel?','thinking-face',`
could make music sound happy|a fast beat, a bouncy tune, bright high notes|It makes you want to skip.
could make music sound sad|a slow beat, long low notes, a soft voice|It makes you want to be still.
could make music sound scary|sudden loud bangs, very low rumbles, long silence|It keeps you on edge.`,`
mood = how music makes you feel
calm = quiet and peaceful
exciting = makes you feel full of energy
lively = full of energy`,`
Is there a wrong way to feel about music?|No|Yes|Only for children|Two people can feel different things.
A film shows a chase. What music fits?|Fast and loud|A lullaby|Silence only|It makes your heart race.`),
w2('Composers long ago','A composer writes music for others to play.','memo',null,`
composer = a person who writes music
symphony = a long piece for orchestra
opera = a play where the words are sung
genius = a person with a very special talent`,`
Who wrote music when he was only 5?|Mozart|Beethoven|Bach|He played for kings and queens as a child.
Who wrote great music even when he could not hear?|Beethoven|Mozart|Vivaldi|He felt the notes shake through the piano.
Who wrote The Four Seasons?|Vivaldi|Holst|Prokofiev|You can hear birds, storms and ice.
Who wrote Carnival of the Animals?|Saint-Saëns|Mozart|Elgar|There is a swan, a lion and an elephant.
Which instrument is the elephant in Carnival of the Animals?|The double bass|The flute|The triangle|It is big and low.
Who wrote The Planets?|Holst|Bach|Vivaldi|Mars sounds like war.
Which famous composer came from a huge family of musicians?|Bach|Beethoven|Holst|Some of his children were composers too.`),
w2('Music from around the world','People everywhere make music.','globe-showing-europe-africa',null,`
djembe = a drum from West Africa
sitar = a string instrument from India
steel pan = a metal drum from Trinidad
didgeridoo = a long wind instrument from Australia
bagpipes = a wind instrument with a bag, played in Scotland`,`
How do you play a djembe?|With your hands|With a bow|By blowing|Hit the middle for a low sound.
What were steel pans first made from?|Oil drums|Trees|Shells|People in Trinidad hammered them into shape.
What are taiko?|Big drums from Japan|Tiny flutes|Songs|Players use their whole body.
What do samba bands play at in Brazil?|Carnival|Bedtime|Exams|There are many drums and whistles.
What is a didgeridoo made from?|A hollow tree branch|Glass|A shell|Tiny insects called termites eat the middle.
What is gamelan?|Gongs and metal bars played in Indonesia|A game|A dance shoe|Many players sit on the floor.`),
w2('Make up your own tune','Choose a few notes and play with them.','musical-keyboard',`
is a good way to start a tune|pick three notes, sing what is in your head, use a rhythm from a name|Small ideas grow.
makes it hard to write a tune|use every note at once, never play it twice, give up fast|You cannot remember it.`,`
compose = make up new music
improvise = make it up as you play
repeat = do again
ending = the last part`,`
What makes a tune easy to remember?|A part that repeats|No beat|Fifty notes|Your ear likes to hear it again.
How can you save your tune?|Record it or draw it|Forget it|Lock it up|Then you can play it next week.
How could a tune about a frog move?|In jumps|In one long line|Not at all|Leap from low to high.`),
w2('Layers of sound','Play a beat, a pattern and a tune together.','puzzle-piece',null,`
layer = one part played with others
ostinato = a pattern that repeats again and again
drone = one long low note
harmony = notes that sound good together
unison = when all sing the same notes`,`
Drum, then shaker, then voice. How many layers?|3|1|2|Count each part.
What does an ostinato do?|Repeats|Stops|Gets lost|Say it: hot cross buns, hot cross buns.
Which instrument plays a drone?|Bagpipes|A drum|A triangle|One long note hums under the tune.
What must players do when they play together?|Listen to each other|Play as loud as they can|Close their ears|Then the parts fit.
You cannot hear the singer. What do you do?|Play the drums more softly|Sing nothing|Play faster|The tune must be heard.
All sing the same tune at the same time. What is it called?|Unison|A solo|A round|One voice made of many.`),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Weather music','Use sounds to paint a storm.','umbrella',`
could sound like light rain|finger tips on a drum, soft shakers, tapping two fingers|It is quick and gentle.
could sound like thunder|a deep drum roll, a gong, stamping feet|It is low and loud.
could sound like wind|a long soft whoosh, a sheet that flaps, humming that rises|It slides up and down.`,`
storm = very bad weather
crescendo = getting louder bit by bit
diminuendo = getting quieter bit by bit
effect = a sound used to help tell a story`,`
A storm comes closer. The music should...|get louder|get quieter|stop|This is a crescendo.
A storm goes away. The music should...|get quieter|get louder|get faster|This is a diminuendo.`),
w2('Animal music','Match the sound to how the animal moves.','elephant',`
could be a mouse in music|tiny high notes, quick light taps|It is small and fast.
could be an elephant in music|slow low notes, a heavy drum|It is big and heavy.
could be a snake in music|a long hiss from a shaker, a smooth sliding tune|It glides along.`,`
staccato = short and spiky notes
legato = smooth joined notes
timbre = the special sound of each instrument
imitate = copy`,`
Which word means smooth?|Legato|Staccato|Forte|Think of a swan.
Which word means short and spiky?|Staccato|Legato|Piano|Think of a hopping kangaroo.
Why can you tell a flute from a drum?|They have different timbre|They are the same|One is red|Each has its own sound.`),
w2('Body percussion','Clap, stamp, click, pat.','clapping-hands',null,`
body percussion = music made with your body
click = snap your fingers
stamp = bring your foot down hard
pat = tap your knees with flat hands
pattern = something that happens in the same way again`,`
Stamp, stamp, clap. How many sounds?|3|2|4|Count each one.
Stamp, stamp, clap, twice. How many sounds?|6|3|5|3 + 3 = 6
Which sound is the lowest?|A stamp|A click|A clap|It is deep and heavy.
Which sound is the quietest?|Rubbing your hands|Stamping|Clapping hard|It makes a soft swish.
Pat, clap, pat, clap, pat... What is next?|Clap|Pat|Stamp|The pattern swaps.
What do you need for body percussion?|Just yourself|A drum|A piano|You can do it anywhere.`),
w2('Junk instruments','Make music from things you no longer need.','recycling-symbol',`
could be a shaker|a bottle of rice, a tin of beans, a pot of buttons|The bits hit the sides.
could be a drum|an upside-down bucket, a big empty tub, a biscuit tin|You can hit the top.
could be a string instrument|a box with rubber bands, a stick with stretched wire|You can pluck it.`,`
vibrate = shake very fast
hollow = empty inside
recycle = make old things into new things
stretch = pull to make longer`,`
Why does an empty tub sound louder than a full one?|The air inside can shake|It is lighter to see|It is wet|Hollow things ring out.
Bottles of water: which sounds highest when you tap it?|The one with the least water|The one with the most water|They are all the same|Less water shakes faster.
How do you make a rubber band sound higher?|Stretch it tighter|Make it loose|Cut it|Tight bands shake fast.`,'Instruments'),
w2('Traditional songs','These songs have been passed down for many years.','scroll',null,`
folk song = an old song passed from person to person
traditional = passed down for many years
nursery rhyme = a short song or poem for small children
skipping song = a song to keep time as you skip`,`
What did the cow do in Hey Diddle Diddle?|Jumped over the moon|Ate the dish|Slept|The little dog laughed.
Which bridge is falling down?|London Bridge|Tower Bridge|Forth Bridge|My fair lady!
How many men did the Grand Old Duke of York have?|10,000|10|100|He marched them up to the top of the hill.
Who went up the hill for water?|Jack and Jill|Humpty Dumpty|Bo Peep|Jack fell down.
Did people always write folk songs down?|No, they learned them by ear|Yes|Only in France|That is why the words can change.
What was Sing a Song of Sixpence’s pie full of?|Blackbirds|Apples|Mice|Four and twenty of them.
What did the mouse run up?|The clock|The tree|The hill|Hickory dickory dock.`,'Singing and listening'),
w2('Musicals and film music','Songs help to tell a story.','clapper-board',null,`
musical = a play with songs and dancing
soundtrack = the music of a film
cast = all the people in a show
theme tune = music that belongs to one show or character`,`
Why do films have music?|To help you feel the story|To hide the words|To sell popcorn|Turn it off and see the change.
Two notes get faster and faster. What may be coming?|Danger|A nap|Dinner|It is how the film Jaws warns of the shark.
What do people do in a musical?|Act, sing and dance|Only talk|Only read|They tell the story in many ways.
Which one is a musical about an orphan who asks for more food?|Oliver!|Cats|Frozen|Please, sir, I want some more.
Which musical is about a girl with magic in her mind?|Matilda|Oliver!|Annie|It is from a book by Roald Dahl.
What is a theme tune for?|You know the show when you hear it|It ends the show|It is a test|Think of your favourite programme.`),
w2('Pop, jazz, classical, folk','There are many kinds of music.','saxophone',`
is a kind of music|jazz, pop, classical, reggae, folk|It has its own style.
is a kind of dance|ballet, tap, a waltz, a jig|You do it with your body.`,`
jazz = music where players make parts up
reggae = music from Jamaica with a relaxed beat
pop = music that many people like now
band = a group who play together`,`
Where did jazz begin?|New Orleans in America|London|Paris|Black musicians created it there.
Which country gave us reggae?|Jamaica|Norway|Spain|Bob Marley made it famous.
Which band had John, Paul, George and Ringo?|The Beatles|Queen|ABBA|They came from Liverpool.
What drives most pop songs?|A strong beat|A harp|Silence|Drums and bass hold it together.`),
w2('Write a rap or chant','Say words in rhythm. Make some rhyme.','loudspeaker',`
rhymes with cat|hat, bat, mat|The end sounds the same.
rhymes with play|day, say, way|The end sounds the same.
rhymes with moon|spoon, June, soon|The end sounds the same.`,`
rap = words spoken fast to a beat
chant = words said together in rhythm
rhyme = when words end with the same sound
line = one row of words in a song`,`
What keeps a rap together?|The beat|The colour|The page|Tap your foot as you speak.
Which one rhymes with star?|Car|Sun|Moon|Star and car.
Which line fits after: I have a dog?|He sat on a log|She likes to sing|It is blue|Dog and log rhyme.`),
w2('Playing in a group','Watch, listen, wait, play.','handshake',`
is good to do in a band|count together, share the instruments, wait for your turn, start on the signal|The music fits together.
is not good to do in a band|play over a friend, grab the best drum, stop and chat|It breaks the music.`,`
band = a group who play together
signal = a sign that tells you what to do
ensemble = a group of musicians who play together
trio = three people who play together
quartet = four people who play together`,`
How many people are in a trio?|3|2|4|Think of a tricycle with 3 wheels.
How many people are in a quartet?|4|3|5|Think of a quarter: 4 in a whole.
What does a fist from the leader often mean?|Stop|Louder|Go home|Signals need no words.`,'Singing and listening'),
w2('Look after instruments','Treat them well and they will sound well.','toolbox',`
looks after an instrument|carrying it with two hands, putting it back in its case, wiping it clean|It will last for years.
harms an instrument|dropping it, leaving it in the rain, hitting it with a hard stick|It may crack or break.`,`
case = a box that keeps an instrument safe
tune = make each string the right pitch
polish = rub to make shiny
repair = mend something broken`,`
Why should you not leave a violin in the sun?|The wood can crack|It gets a tan|It gets loud|Wood does not like heat.
Who mends instruments?|A repairer|A baker|A pilot|It takes years to learn.
What do you do before you share a recorder?|Wash it|Shake it|Paint it|Germs can spread.`),
w2('Our summer show: plan','Choose songs, a start and an end.','clipboard',`
is part of planning a show|choosing the songs, making a list, picking who sings a solo|You do it before the day.
happens on the day of the show|the audience claps, you bow, the doors open|It is part of the show.`,`
programme = a list of what is in a show
order = what comes first, next and last
solo = one person sings or plays
stage = where performers stand`,`
What is a good way to start a show?|A lively song all can sing|A long silence|The goodbye song|It wakes everyone up.
6 songs of 3 minutes. How long is that?|18 minutes|9 minutes|63 minutes|6 × 3 = 18
Who might be on the programme?|The performers|The audience’s cats|No one|People like to see the names.`),
w2('Our summer show: perform','Stand tall, look up, enjoy it.','microphone',`
is what a good performer does|smiles, looks at the audience, knows the words|People enjoy watching.
is what a good audience does|listens, claps at the end, stays in their seat|It helps the performers.`,`
perform = show your music to others
confident = sure of yourself
encore = one more song when people want more
nervous = a bit scared`,`
You feel nervous. What helps?|A slow deep breath|Running away|Holding your breath|It calms your body.
What does encore mean?|Again|Stop|Quiet|It is a French word.
What do you do after the last note?|Stay still, then bow|Run off|Talk|Let the sound finish.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].music.days=1;

COURSE[3].music=[
/* ---- autumn term ---- */
w3('The building blocks of music','Pulse, rhythm, pitch, tempo, dynamics, timbre, texture.','musical-notes',`
is a word about speed|fast, slow, speeding up|It tells you the tempo.
is a word about pitch|high, low, rising|It tells you how high or low the notes are.
is a word about dynamics|loud, soft, getting quieter|It tells you the volume.`,`
pulse = the steady beat
timbre = the special sound of each instrument or voice
texture = how many layers of sound there are
tempo = the speed of music`,`
One singer alone has a...|thin texture|thick texture|fast tempo|There is only one layer.
A whole orchestra playing has a...|thick texture|thin texture|low pitch|There are many layers.
A flute and a violin play the same note. What is different?|The timbre|The pitch|The beat|Each has its own sound.`),
w3('Italian words in music','Many music words come from Italian.','scroll',null,`
piano (p) = quiet
forte (f) = loud
allegro = fast and lively
adagio = slow
crescendo = getting louder bit by bit
diminuendo = getting quieter bit by bit
staccato = short and spiky
legato = smooth and joined`,`
What does ff mean?|Very loud|Very fast|Very soft|One f is loud, two is louder.
What does pp mean?|Very quiet|Very loud|Play the piano|One p is quiet, two is quieter.
Which word would you put on a lullaby?|Adagio|Allegro|Forte|It should be slow.
A sign like a long < means...|get louder|get quieter|stop|It opens up as the sound grows.`),
w3('Note values','Semibreve 4, minim 2, crotchet 1, quaver half.','musical-note',null,`
semibreve = a note that lasts 4 beats
minim = a note that lasts 2 beats
crotchet = a note that lasts 1 beat
quaver = a note that lasts half a beat
rest = a silent beat or beats`,`
How many crotchets last as long as a semibreve?|4|2|8|4 × 1 = 4
How many quavers last as long as a minim?|4|2|8|2 beats, and 2 quavers in each.
Minim, crotchet, crotchet. How many beats?|4|3|5|2 + 1 + 1 = 4
Crotchet, 2 quavers, minim. How many beats?|4|5|3|1 + 1 + 2 = 4
A bar has 4 beats. You have a minim. How many more crotchets fit?|2|1|3|4 − 2 = 2
How many quavers fill a bar of 4 beats?|8|4|16|2 in each beat.
Which note is an open circle with no stem?|A semibreve|A crotchet|A quaver|It is the longest of the four.`),
w3('The stave and the treble clef','Lines: E G B D F. Spaces: F A C E.','musical-score',null,`
stave = five lines that music is written on
treble clef = the sign at the start for higher notes
ledger line = a small extra line above or below the stave
bar line = a line that splits music into bars`,`
Which word do the spaces spell from the bottom?|FACE|CAGE|BEAD|F, A, C, E.
Which note is on the bottom line?|E|F|G|Every Good Boy Deserves Football.
Which note is on the second line up?|G|B|E|The treble clef curls round it.
Which note is on the middle line?|B|D|G|E, G, B: the third line.
Which note is on the top line?|F|D|E|E, G, B, D, F.
Which note is in the bottom space?|F|E|A|F is the start of FACE.
How many letters name the notes in music?|7|26|5|A, B, C, D, E, F, G.
What comes after G when you go up?|A|H|F|Then it starts again.`),
w3('Time signatures','The top number tells you how many beats in a bar.','input-numbers',null,`
time signature = two numbers that tell you about the beats
bar = a group of beats
strong beat = the beat you feel most
conductor = the person who shows the beat`,`
4 over 4 means how many beats in a bar?|4|8|2|Look at the top number.
3 over 4 is used for which dance?|A waltz|A march|A tango|One two three.
2 over 4 suits which music?|A march|A waltz|A lullaby|Left, right.
5 bars in 4 over 4. How many beats?|20|9|16|5 × 4 = 20
6 bars in 3 over 4. How many beats?|18|9|24|6 × 3 = 18
There are 12 beats in 3 over 4. How many bars?|4|3|15|12 ÷ 3 = 4
A bar of 3 over 4 has a minim. What is missing?|One crotchet|Two crotchets|Nothing|3 − 2 = 1`),
w3('The string family','Violin, viola, cello, double bass, and more.','violin',`
is played with a bow in an orchestra|a violin, a viola, a cello, a double bass|The bow makes the strings shake.
is mostly plucked or strummed|a guitar, a harp, a ukulele, a banjo|You use fingers or a pick.`,`
bow = a stick with horse hair for playing strings
pizzicato = plucking the strings of a violin
bridge = the piece of wood that holds the strings up
peg = the part you turn to tune a string`,`
Order from high to low.|Violin, viola, cello, double bass|Cello, violin, bass, viola|Bass, cello, viola, violin|Small is high and big is low.
How do you hold a cello?|Between your knees|Under your chin|On your lap flat|You sit down to play.
What do players rub on the bow?|Rosin|Butter|Soap|It is sticky and helps the bow to grip.`),
w3('The woodwind family','Some have reeds. Flutes do not.','flute',`
has a reed|a clarinet, an oboe, a bassoon, a saxophone|A thin strip shakes when you blow.
has no reed|a flute, a piccolo, a recorder|The air splits on an edge.`,`
reed = a thin strip of cane that vibrates
piccolo = a tiny flute with very high notes
bassoon = a long low woodwind instrument
key = a part you press to cover a hole`,`
Which is the highest?|The piccolo|The bassoon|The clarinet|It is the smallest.
Which gives the note for the orchestra to tune to?|The oboe|The drum|The tuba|Its A is clear and steady.
Why is a metal flute in the woodwind family?|Flutes were first made of wood|It is a mistake|It looks brown|It also works in the same way.
A saxophone is made of brass. Which family is it in?|Woodwind|Brass|Strings|It has a reed.`),
w3('The brass family','Buzz your lips to make the sound.','trumpet',`
is in the brass family|a trumpet, a trombone, a tuba, a French horn|You buzz your lips in a mouthpiece.
is in the woodwind family|a flute, a clarinet, an oboe|You blow across a hole or a reed.`,`
valve = a button that changes the note
slide = the part of a trombone that moves
mute = a cup that makes the sound softer
fanfare = a short loud tune for a special moment
bell = the wide open end of a brass instrument`,`
Which is the lowest brass instrument?|The tuba|The trumpet|The horn|It is the biggest.
How long is a French horn if you unroll it?|About 3 to 4 metres|30 cm|50 metres|It is coiled up to be easy to hold.
What might you hear when a king enters?|A fanfare|A lullaby|A drone|Trumpets play it.
Which brass instrument has no valves in most cases?|The trombone|The trumpet|The tuba|It uses a slide.`),
w3('The percussion family','Tuned and untuned.','drum',`
is tuned percussion|a xylophone, a glockenspiel, timpani, a marimba|It can play notes with a clear pitch.
is untuned percussion|a snare drum, cymbals, a tambourine, a triangle|It has no clear pitch.`,`
timpani = big copper drums that can change pitch
glockenspiel = metal bars you hit with beaters
snare = wires under a drum that make it buzz
beater = a stick for hitting percussion`,`
What are the bars of a xylophone made of?|Wood|Glass|Paper|A glockenspiel has metal bars.
Which bars play the lowest notes?|The longest|The shortest|The middle ones|Long bars shake slowly.
How do you get a clear ring from a bar?|Bounce the beater off|Press it down|Rub it|If you press, the sound stops.
A piano is played with keys, but inside there are...|hammers and strings|reeds|bells only|So some people call it percussion.`),
w3('Vivaldi: The Four Seasons','He wrote music that paints the weather.','snowflake',`
is in Vivaldi’s Spring|birds that sing, a thunderstorm that passes, a shepherd who sleeps|Listen for the bright violins.
is in Vivaldi’s Winter|chattering teeth, slipping on ice, sitting by a warm fire|Listen for the shaking notes.`,`
concerto = a piece for a solo player and orchestra
soloist = the main player
Baroque = music from about 1600 to 1750
Venice = the city where Vivaldi was born`,`
Which instrument is the star of The Four Seasons?|The violin|The drum|The trumpet|Vivaldi was a great violinist.
What was Vivaldi’s nickname?|The Red Priest|The Blue King|Mr Spring|He had red hair.
How many parts are there?|4|3|12|One for each season.
How can strings sound like shivers?|Very fast tiny bow strokes|One long note|Silence|It is called tremolo.`),
w3('Notes B, A and G','The first notes on the recorder or glockenspiel.','musical-note',null,`
tonguing = saying too to start each note
left hand = the hand at the top of a recorder
thumb hole = the hole at the back
squeak = what you hear when you blow too hard`,`
Which note has the fewest fingers on a recorder?|B|A|G|B: one finger and the thumb.
How many fingers, with no thumb, for A?|2|1|3|Add one more finger than B.
How many fingers, with no thumb, for G?|3|1|2|B is 1, A is 2, G is 3.
B, A, G: does the tune go up or down?|Down|Up|It stays the same|Each note is one step lower.
Which tune starts B, A, G?|Hot Cross Buns|Happy Birthday|Jingle Bells|Hot, cross, buns.
Your recorder squeaks. What do you do?|Blow more gently and cover the holes|Blow harder|Shake it|Soft warm air is best.
G, G, G, G, A, A, A, A, B, A, G. What is the highest note?|B|A|G|B is above A, and A is above G.`),
w3('Carols and winter songs','Sing with clear words and long breaths.','christmas-tree',null,`
carol = a song for Christmas
descant = a high tune sung over the main tune
unison = when all sing the same notes
harmony = notes that sound good together
a cappella = singing with no instruments`,`
How many verses has The Twelve Days of Christmas?|12|10|5|One for each day.
In The Twelve Days of Christmas, what comes on day 5?|Gold rings|Swans|Drummers|Five gold rings!
In which country was Silent Night written?|Austria|Wales|Spain|It was first sung in 1818 with a guitar.
What does a cappella mean?|No instruments|Very loud|Two at a time|Only voices.
Where do you take a breath?|At the end of a phrase|After each word|In a word|It keeps the sense.
Who is on a white horse in snow in the carol about a good king?|No one, King Wenceslas walks|A knight|A snowman|His page follows in his footsteps.`),
w3('Perform together','Rehearse, listen, blend.','microphone',`
helps voices to blend|listening to the person next to you, singing the same vowel shape, not singing too loud|It sounds like one voice.
stops voices from blending|shouting, starting late, singing at your own speed|You can hear each voice stick out.`,`
rehearse = practise for a show
blend = mix so that no one sticks out
cue = a sign that tells you when to start
accompany = play music to support a singer`,`
What does a conductor’s raised hand mean at the start?|Get ready|Sit down|Go home|All eyes on the leader.
The piano plays under the singer. What does it do?|Accompanies|Solos|Rests|It supports the voice.
A part is hard. How do you practise it?|Slowly, then faster|Fast at once|Skip it|Your hands learn step by step.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Ostinato and layers','Build a piece one part at a time.','drum',null,`
ostinato = a pattern that repeats again and again
layer = one part played with others
riff = a short catchy pattern in pop or rock
drone = a long note that stays the same
texture = how many layers of sound there are`,`
A pattern is 4 beats long and plays 5 times. How many beats?|20|9|45|4 × 5 = 20
Part A plays all the time. Part B joins after 8 beats. When is it thicker?|After B joins|At the start|Never|Two layers make a thicker texture.
What should you do before you add a new layer?|Make sure the first is steady|Stop|Get louder|It holds up all the rest.
Which piece by Ravel repeats a drum rhythm all the way through?|Boléro|Spring|Mars|It grows louder for about 15 minutes.
How do you end a layered piece neatly?|Take parts out one by one|All stop at different times by chance|Drop a drum|Plan it with a signal.
Which part of a rock band often plays a riff?|The guitar|The audience|The lights|Think of a tune you hum all day.`),
w3('Major and minor','Major often sounds bright. Minor often sounds sad or serious.','rainbow',`
often sounds bright and happy|a major key, Happy Birthday, a jolly march|Many cheerful songs are like this.
often sounds sad or serious|a minor key, a spooky tune, a slow lament|Many dark or sad songs are like this.`,`
key = the family of notes a piece is built on
major = a key that often sounds bright
minor = a key that often sounds sad
chord = two or more notes played together
scale = notes in order, going up or down`,`
Three or more notes played together make a...|chord|rest|beat|Press three keys on a piano.
How many different notes are in a major scale before it repeats?|7|5|10|Do, re, mi, fa, so, la, ti.
What comes after do, re, mi?|Fa|So|La|Do, re, mi, fa, so, la, ti, do.
How many notes are in a pentatonic scale?|5|7|3|Penta means five.`),
w3('Compose with five notes','A pentatonic scale always sounds good.','musical-keyboard',null,`
pentatonic = made of five notes
compose = make up new music
phrase = a musical sentence
question and answer = one phrase that asks and one that replies
improvise = make it up as you play`,`
Which notes make the C pentatonic scale?|C, D, E, G, A|C, D, E, F, G|A, B, C, D, E|There is no F and no B.
What makes a tune sound finished?|It ends on the home note|It ends in the middle|It has no end|If you start in C, end on C.
How do you make a tune more interesting?|Mix steps, jumps and repeats|Use one note only|Never repeat|A bit of each.
You play a phrase that goes up at the end. It sounds like a...|question|answer|full stop|Your voice goes up when you ask.
How many phrases are there in many simple songs?|4|40|1|Each is about one breath long.
Your friend plays 4 beats. How long should your answer be?|4 beats|1 beat|10 beats|Then it feels balanced.
How do you remember your tune?|Write the note names|Hope|Play a new one|Or record it.`),
w3('Graphic scores','Draw the music and agree what each sign means.','artist-palette',`
could show a sliding sound|a long curve, a ramp, a wavy ribbon|Your voice moves smoothly.
could show short sounds|small dots, tiny crosses, little squares|Each one is quick.`,`
graphic score = shapes that show the sounds to play
key = tells you what each symbol means
timeline = shows when each sound happens
notation = any way of writing music down`,`
Two shapes are one above the other. What does it mean?|Play them together|Play one, then the other|Do not play|Across the page is time.
A shape gets fatter from left to right. What do you do?|Get louder|Get quieter|Go lower|Bigger means louder.
Why write a key for your score?|So others can play it|To lock it|To fill space|They must know what the signs mean.
What is good about graphic scores?|You do not need to know notes|They make no sound|They are always short|Anyone can join in.`),
w3('Music of India','Raga is the tune. Tala is the rhythm.','headphone',null,`
raga = a set of notes with its own mood
tala = a cycle of beats
sitar = a string instrument with a long neck
tabla = a pair of small drums
tambura = a string instrument that plays a drone`,`
How do you play the tabla?|With fingers and palms|With sticks|With a bow|Each part of the hand makes a new sound.
What does the tambura do?|Plays a drone|Plays the beat|Sings|It hums under the tune.
Why are some ragas for the morning and some for night?|Each has its own mood|The players sleep|It is the law|They fit the time of day.
Who made the sitar famous around the world?|Ravi Shankar|Bob Marley|Mozart|He taught one of the Beatles.
What is a common tala length?|16 beats|1 beat|100 beats|It is called teental.
What do players do in the middle of a raga?|Improvise|Stop|Read a book|They make up new patterns.
What is Bhangra?|Lively dance music from Punjab|A sad song|A drum kit|It uses a big drum called the dhol.`),
w3('Music of West Africa','Call and response, drums and dance.','drum',null,`
djembe = a drum shaped like a cup
call and response = one leads and the others reply
kora = a harp made from a big gourd with 21 strings
griot = a person who keeps stories and songs
polyrhythm = different rhythms played together`,`
Hitting a djembe in the middle makes...|a low bass sound|a high slap|no sound|The edge makes a higher tone.
What does a griot do?|Tells history through music|Makes drums only|Sells tickets|Some families have done it for centuries.
What is the skin of a djembe made of?|Goat skin|Paper|Tin|It is stretched tight with ropes.
How do people often learn this music?|By listening and copying|From a printed book|By post|Watch the leader’s hands.
What often goes with the drumming?|Dancing|Reading|Sleep|Music and movement belong together.
How do you play in a drum circle?|Listen and leave space|All as loud as you can|With your back turned|The parts fit like a puzzle.`),
w3('Samba and carnival','Brazil’s big street party music.','sparkler',null,`
samba = lively music and dance from Brazil
surdo = the big low drum that keeps the beat
agogô = a pair of bells hit with a stick
carnival = a big street party
apito = the whistle the leader blows`,`
What does the surdo do?|Keeps the beat|Plays the tune|Gives light|It is the heart of the band.
How does a samba leader give signals?|With a whistle and hands|With a letter|By phone|It is too loud to talk.
In which city is the most famous carnival?|Rio de Janeiro|London|Oslo|It is before Lent each year.
Which UK carnival is on the August bank holiday?|Notting Hill Carnival|Bonfire Night|The Proms|It celebrates Caribbean culture.
What is a break in samba?|A short part where all play the same pattern or stop|Lunch|A cracked drum|Then the groove starts again.
From where did many samba rhythms first come?|Africa|Iceland|China|Enslaved African people brought them to Brazil.
What do dancers wear?|Bright costumes with feathers|Coats|Boots for snow|It is a feast for the eyes.`),
w3('Beethoven','He kept composing after he lost his hearing.','musical-score',`
is by Beethoven|the Fifth Symphony, Für Elise, Ode to Joy, the Moonlight Sonata|He wrote it about 200 years ago.
is by another composer|The Four Seasons, The Planets, Peter and the Wolf|Beethoven did not write it.`,`
symphony = a long piece for orchestra
motif = a short musical idea
sonata = a piece for one or two instruments
deaf = not able to hear`,`
How does the Fifth Symphony start?|Short, short, short, long|Long, long, long|With a flute solo|Da da da DUM.
Where was Beethoven born?|Germany|England|Spain|He was born in Bonn in 1770.
What did he write in the Ninth Symphony that was new?|Parts for a choir|Parts for a car horn|No ending|They sing the Ode to Joy.
How did he talk to people when he was deaf?|They wrote in notebooks|By phone|He did not|We can still read some of the books.`),
w3('Mozart','A child star who wrote over 600 pieces.','musical-keyboard',`
is true of Mozart|he began to compose at 5, he was born in Austria, he toured Europe as a child|It is part of his story.
is false about Mozart|he played the electric guitar, he was in the Beatles, he lived in Roman times|It does not fit his time.`,`
opera = a play where the words are sung
serenade = music for an evening outdoors
aria = a song for one singer in an opera
Salzburg = the city where Mozart was born`,`
Who was his older sister, who also played?|Nannerl|Elise|Clara|She was a star too, but was not allowed to go on.
Which opera has a bird catcher and a magic instrument?|The Magic Flute|The Lion King|Oliver!|The Queen of the Night sings very high.
What does Eine kleine Nachtmusik mean?|A little night music|A big loud drum|Good morning|It is a famous serenade.
Which tune did he write variations on?|The tune of Twinkle Twinkle|Jingle Bells|God Save the King|He made it new in twelve ways.`),
w3('Holst: The Planets','Each planet has its own mood.','ringed-planet',null,`
Holst = the English composer of The Planets
suite = a set of short pieces that belong together
Mars = the bringer of war
Venus = the bringer of peace
Jupiter = the bringer of jollity`,`
Which planet sounds like war?|Mars|Venus|Neptune|It has 5 heavy beats in a bar.
Which planet sounds calm and gentle?|Venus|Mars|Uranus|Soft horns and flutes play.
Which planet has a big happy tune?|Jupiter|Mars|Saturn|A famous hymn uses it.
How many planets are in the suite?|7|9|3|Earth is not there, and Pluto was not yet found.
Which planet ends with voices that fade away?|Neptune|Mars|Mercury|A choir sings behind a door.
What job did Holst also have?|Teacher|Pilot|King|He taught music at a girls’ school in London.
How would you write music for a comet?|Fast, bright, then fading|One low slow note|A drum march|Think how it moves.`),
w3('Singing in two parts','Rounds, partner songs and harmony.','loudspeaker',null,`
round = a song where groups start one after another
partner songs = two songs that fit together
harmony = different notes that sound good together
melody = the main tune
accompaniment = music that supports the tune`,`
Frère Jacques is a round in which language?|French|Welsh|Latin|It asks brother James if he is asleep.
A round has 4 lines and 4 groups. When does group 4 start?|When group 1 starts line 4|At the same time as group 1|After the song|Each group waits one more line.
How do you keep your own part?|Know it well and listen|Sing louder|Cover your mouth|Practise alone first.
What makes harmony?|Two or more notes at once|One note|A rest|Try singing do while a friend sings mi.
Who sings the lowest part in a choir?|Bass|Soprano|Alto|Soprano, alto, tenor, bass.
Who sings the highest part in a choir?|Soprano|Bass|Tenor|Many children sing at this pitch.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Jazz','Swing, blue notes and improvising.','saxophone',`
is a jazz musician|Louis Armstrong, Ella Fitzgerald, Duke Ellington|You can hear swing in the music.
is a classical composer|Mozart, Beethoven, Vivaldi|This person wrote for orchestras long before jazz.`,`
improvise = make it up as you play
swing = a bouncy long-short rhythm
scat = singing with made-up sounds
blues = sad songs that helped jazz to begin
big band = a large jazz group`,`
What did Louis Armstrong play?|The trumpet|The harp|The drums|He had a deep rough voice too.
What is scat singing?|Singing sounds like doo-bah-dee|Singing in Latin|Whispering|Ella Fitzgerald was a star at it.
Where did jazz begin?|New Orleans|Vienna|Cardiff|Black American musicians made it over 100 years ago.`),
w3('Rock and pop','Verse, chorus, bridge, and a strong beat.','guitar',`
is part of a rock band|an electric guitar, a drum kit, a bass guitar, a lead singer|It makes the sound of the band.
is part of an orchestra but not a normal rock band|a bassoon, a harp, a viola, a French horn|You see it in a concert hall.`,`
verse = the part with new words each time
chorus = the part that comes again
bridge = a part that sounds different, near the end
intro = the start of a song
hook = the catchy bit you remember`,`
Verse, chorus, verse, chorus, bridge... What is next most often?|Chorus|Intro|Nothing|The chorus comes back at the end.
Which band sang We Will Rock You?|Queen|The Beatles|ABBA|Stamp, stamp, clap.
Which band from Sweden won Eurovision in 1974?|ABBA|Queen|The Beatles|They sang Waterloo.
What does a bass guitar do?|Plays low notes with the drums|Plays the highest tune|Nothing|It joins the beat and the chords.`),
w3('Reggae','A relaxed beat from Jamaica.','sunglasses',null,`
reggae = music from Jamaica with a relaxed beat
off beat = the space between the main beats
bass line = the low part that keeps going
ska = the faster music that came before reggae
message = what a song wants to say`,`
Where does reggae come from?|Jamaica|Spain|Canada|It began in the 1960s.
Who sang Three Little Birds?|Bob Marley|Elvis Presley|Mozart|Every little thing is gonna be all right.
Where does the guitar play in reggae?|On the off beat|On the first beat only|Never|It goes 1 AND 2 AND.
What are many reggae songs about?|Peace, love and fairness|Trains only|Shopping|The words matter.
Which one is slower?|Reggae|Ska|Rock and roll|Ska came first and is quicker.
How would you dance to reggae?|Relaxed, with loose knees|Stiff and fast|March|Feel the space in the beat.`),
w3('Folk music of the British Isles','Fiddles, pipes, harps and stories.','violin',`
is linked with Scotland|bagpipes, a ceilidh, the sword dance|You may see it in the Highlands.
is linked with Wales|a male voice choir, the triple harp, an Eisteddfod|Wales is called the land of song.
is linked with Ireland|the bodhrán drum, the tin whistle, Irish step dance|You may hear it in a pub session.
is linked with England|Morris dancing, the maypole, a Northumbrian pipe tune|It is done at village fairs.`,null,`
What is a fiddle?|Another name for a violin|A small drum|A dance|Folk players use this word.
What is a ceilidh?|A party with folk dance and music|A cake|A drum|Say it like kay-lee.
What is an Eisteddfod?|A festival of music and poems|A mountain|A flute|Winners may get a special chair.
Which song is about a sailor who drank too much?|What shall we do with the drunken sailor|Jingle Bells|Yellow Submarine|Sailors sang it as they pulled the ropes.`),
w3('Sea shanties','Work songs for hauling ropes.','anchor',null,`
shanty = a work song that sailors sang
shantyman = the sailor who led the song
call and response = one leads and the others reply
haul = pull hard
capstan = a big wheel that sailors pushed to lift the anchor`,`
Why did shanties have a strong beat?|So all could pull at the same time|To scare whales|To sleep|Teamwork made it lighter.
Who sang the calls?|The shantyman|The captain’s cat|Everyone|The crew sang the reply.
When were shanties most common?|In the 1800s|In the Stone Age|Last year only|That was the time of big sailing ships.
What replaced the need for shanties?|Steam engines|Phones|Bigger sails|Machines did the hauling.
What does heave ho tell you to do?|Pull|Sit|Sing softly|Pull on the strong word.
Which shanty became a hit online in 2021?|Wellerman|Happy Birthday|Greensleeves|It is from New Zealand, about waiting for supplies.`),
w3('Film and game music','Themes, tension and timing.','movie-camera',`
builds tension|a low drone, a slow heartbeat drum, sudden silence|You feel something will happen.
sounds like a hero|loud brass, a tune that leaps up, a strong march|You feel brave.`,`
theme = a tune that stands for a person or idea
soundtrack = the music of a film
sound effect = a noise added to a film
loop = music that repeats without a gap
Foley artist = a person who makes sounds for films`,`
Who wrote the music for Star Wars?|John Williams|Mozart|Ravi Shankar|He wrote for Harry Potter and Jaws too.
What makes a sound like horse hooves in films?|Coconut shells|Real horses only|Rain|Foley artists use surprising things.
Why does game music loop?|The player may stay a long time|It saves voices|To annoy|There must be no gap.
You turn off the sound in a scary film. What happens?|It feels less scary|It feels more scary|It ends|Music tells you how to feel.`),
w3('Music technology','Record, layer and mix on a computer.','studio-microphone',`
is something you can do with music software|loop a beat, change the tempo, add an echo, mix the volume|The computer changes the sound.
is something you must do by hand on a violin|tighten the bow, press the string, rub on rosin|No software is needed.`,`
sample = a small bit of recorded sound
track = one layer in a recording
mix = set how loud each track is
synthesiser = a keyboard that makes electronic sounds
BPM = beats per minute`,`
Which is faster, 60 or 120 BPM?|120|60|They are the same|More beats in each minute.
60 BPM means one beat every...|second|minute|hour|There are 60 seconds in a minute.
120 BPM. How many beats in half a minute?|60|120|30|Half of 120 is 60.
Who made the first Doctor Who theme with tape and machines?|Delia Derbyshire|Florence Nightingale|Amy Johnson|She worked at the BBC in 1963.`),
w3('Write a song: words','Find a theme, make rhymes, count the beats.','memo',`
rhymes with light|night, bright, kite|The end sounds the same.
rhymes with sea|tree, key, free|The end sounds the same.
rhymes with rain|train, plane, lane|The end sounds the same.`,`
lyrics = the words of a song
rhyme scheme = the pattern of rhymes, such as ABAB
syllable = one beat of a word
theme = what the song is about`,`
How many syllables are in summertime?|3|2|4|Sum-mer-time
Lines end: hat, sun, cat, fun. What is the pattern?|ABAB|AABB|AAAA|Line 1 rhymes with 3, and 2 with 4.
Lines end: star, car, blue, shoe. What is the pattern?|AABB|ABAB|ABBA|Pairs rhyme.
Where do you put the main message?|In the chorus|In the smallest word|After the end|It comes again, so people remember.`),
w3('Write a song: tune','Fit the notes to the words.','musical-notes',null,`
melody = the main tune
phrase = a musical sentence
range = the gap between the lowest and highest note
hook = the catchy bit you remember
structure = the order of the parts`,`
The word up in your song could go...|higher|lower|silent|The tune can paint the word.
An important word should have...|a long or strong note|a rest|a tiny note|People will hear it clearly.
Your tune is too high to sing. What do you do?|Start on a lower note|Shout|Stop|It is called changing the key.
What makes the chorus stand out?|It is bigger or higher than the verse|It is silent|It is slower than a snail|Add voices or drums.
One syllable needs at least...|one note|ten notes|no note|Clap the words first.
How do you test a hook?|See if a friend hums it later|Count the pages|Look at it|Catchy tunes stick.
Intro 4 bars, verse 8 bars, chorus 8 bars. How many bars?|20|16|12|4 + 8 + 8 = 20`),
w3('Listen like a musician','What do you hear? What does it do? Why?','headphone',`
is a comment that uses music words|the tempo gets faster, the trumpet plays the melody, the dynamics are soft|It says just what you hear.
is a comment with no music words|it is nice, I like it, it is boring|It does not tell us about the sound.`,`
appraise = listen and say what you think, with reasons
compare = say what is the same and different
style = the kind of music
structure = the order of the parts`,`
Best way to listen the first time?|Quietly, with eyes closed|While you talk|With a snack|Then listen again for one thing.
Two versions of one song. What can you compare?|Tempo, instruments and mood|The weather|The price|Listen for what has changed.
Finish: I think it is a march because...|it has a steady beat of 2 or 4|it is blue|I like it|Give a musical reason.`),
w3('Our concert','Plan, rehearse, perform, review.','performing-arts',`
is a job for the sound team|testing the microphones, setting the volume, taping down the cables|The show will sound good and be safe.
is a job for the performers|learning the words, standing in place, watching for the cue|The music will go well.`,`
set list = the order of the songs
sound check = a test before a show
encore = one more song when people want more
review = think about what went well`,`
A set has 5 songs of 4 minutes. How long is it?|20 minutes|9 minutes|54 minutes|5 × 4 = 20
What is a good song to end with?|A strong one people know|The one you know least|A silent one|Leave them smiling.
After the show, what do you talk about?|What went well and what to change|Who was worst|Nothing|That is how you get better.
Someone forgets the words. What do you do?|Carry on and help them|Laugh|Stop the show|A group looks after each other.`),
w3('A timeline of music','From bone flutes to streaming.','hourglass-not-done',`
is an old way to hear music|a live player at court, a wind-up gramophone, a cassette tape|People used it before the internet.
is a new way to hear music|streaming on a phone, wireless earphones, a smart speaker|It is from our time.`,`
Baroque = the time of Vivaldi and Bach
Classical = the time of Mozart
Romantic = music full of strong feelings, from the 1800s
gramophone = an early machine that played records`,`
How old are the oldest flutes ever found?|About 40,000 years|100 years|10 years|They are made of bone and ivory.
Which composer lived first?|Vivaldi|Mozart|Holst|He was born in 1678.
Which came last?|Streaming|The CD|The gramophone|It needs the internet.
Who invented the phonograph that could record sound?|Thomas Edison|Mozart|Guy Fawkes|It was in 1877.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].music.days=1;
}
