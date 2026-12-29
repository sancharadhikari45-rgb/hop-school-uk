/* YEAR 4 MUSIC, PE AND RELIGIOUS EDUCATION (ages 8 to 9), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',4), {wk:p,back:pb}=KIT.weeks('pe',4), {wk:r,back:rb}=KIT.weeks('re',4);
COURSE[4].music=[
/* ---- autumn term ---- */
m('Words for music','Use the right word when you talk about music.','musical-notes',null,`
tempo = the speed
dynamics = how loud or soft
pitch = how high or low
timbre = the special sound of each instrument
texture = how many layers there are
structure = the order of the parts
duration = how long a note lasts`,`
A flute and a violin play the same note. What is different?|The timbre|The pitch|The tempo|You can tell which is which.
One singer, then a whole choir. What has changed?|The texture|The key|The tempo|There are more layers.
Verse, chorus, verse, chorus. What does this tell you?|The structure|The pitch|The dynamics|It is the order of the parts.`),
m('Italian words','Musicians all over the world use them.','open-book',null,`
piano = soft
forte = loud
crescendo = get louder bit by bit
diminuendo = get softer bit by bit
allegro = fast and lively
adagio = slow
staccato = short and spiky
legato = smooth and joined`,`
Which sign means very loud?|ff|pp|mp|Two f’s: fortissimo.
Which sign means very soft?|pp|ff|mf|Two p’s: pianissimo.
You creep up on a friend. Which word fits?|Staccato and piano|Legato and forte|Adagio and ff|Soft short steps.
A dot over a note means...|staccato|legato|loud|Play it short.`),
m('Note values','How many beats does each note last?','musical-score',null,`
crotchet = 1 beat
minim = 2 beats
semibreve = 4 beats
quaver = half a beat
dotted minim = 3 beats
rest = a beat of silence`,`
How many crotchets last as long as a semibreve?|4|2|8|1 + 1 + 1 + 1 = 4
How many quavers last as long as a crotchet?|2|4|1|Half and half make one.
A minim and two crotchets. How many beats?|4|3|5|2 + 1 + 1 = 4
A dotted minim and a crotchet. How many beats?|4|3|5|3 + 1 = 4
Two quavers and a minim. How many beats?|3|4|2|1 + 2 = 3`),
m('Time signatures','The top number tells you how many beats in each bar.','stopwatch',`
fits 3 beats in a bar|a waltz, Happy Birthday|You count 1, 2, 3.
fits 4 beats in a bar|most pop songs, We Will Rock You|You count 1, 2, 3, 4.
fits 2 beats in a bar|a march, a polka|You count left, right.`,`
bar = a small group of beats
bar line = the line between bars
time signature = two numbers at the start
strong beat = the first beat in a bar
upbeat = a note before the first strong beat`,`
In 4/4, how many crotchets fill a bar?|4|3|2|The top number is 4.
In 3/4, which beat is strongest?|1|2|3|ONE, two, three.
A 4/4 bar has a minim and one crotchet. What is missing?|1 beat|2 beats|None|2 + 1 = 3, so one more.
What do two lines at the end mean?|The music is over|Play faster|Clap|It is a double bar line.`),
m('Reading the stave','Five lines and four spaces.','musical-score',null,`
stave = the five lines music is written on
treble clef = the curly sign for higher notes
F A C E = the notes in the spaces
E G B D F = the notes on the lines
ledger line = a small extra line for middle C
sharp = a little higher
flat = a little lower`,`
Which note sits on the second line up?|G|E|B|E, then G. The treble clef curls round it.
Which note is in the bottom space?|F|A|C|F A C E spells face.
Where is middle C?|On a small line below the stave|On the top line|In the middle space|It has its own ledger line.
A sharp sign makes a note...|higher|lower|longer|It goes up by one small step.
Notes go line, space, line. What do they do?|Step up|Jump|Stay the same|Next door notes are steps.`),
m('Recorder or keyboard: five notes','G A B C D under your fingers.','trumpet',`
helps a recorder player|blow gently, cover the holes fully, say doo with your tongue|The note is clear.
makes a recorder squeak|blow too hard, leave a gap over a hole, bite the end|The air goes wrong.`,`
tonguing = start each note with your tongue
embouchure = how you hold your mouth
fingering = which holes or keys you use
breath mark = shows where to breathe
phrase = a musical sentence`,`
Which hand goes at the top of a recorder?|The left|The right|Either|Left hand above, right hand below.
For B on a recorder, what do you cover?|The thumb hole and one finger hole|All the holes|None|Add one more for A.
For G on a recorder, how many front holes do you cover?|3|1|7|B is 1, A is 2, G is 3.
How do you practise a hard bar?|Slowly, again and again|Fast at once|Skip it|Then speed up a bit at a time.`),
m('Saxon and Viking sounds','Harps, horns and halls.','drum',`
did Vikings or Saxons have|a lyre, a bone whistle, a cow horn, pan pipes|Some have been dug up.
did they not have|a piano, an electric guitar, a trombone|They came much later.`,`
lyre = a small harp you hold
drone = one long note under a tune
bard = a poet who sings
chant = sing on a few notes
pentatonic = made of five notes`,`
What was found at Sutton Hoo?|Parts of a lyre|A drum kit|A violin|It was in a beaver skin bag.
How do you make a drone?|Hold one low note all the time|Play fast|Stop|Bagpipes do this.
Why are few old tunes known?|They were not written down|People hated them|They were too loud|People learned by ear.
Who sang alone in churches?|Monks|Football fans|Children only|It is called plainsong or chant.`),
m('Pentatonic tunes','C D E G A always sound good together.','bell',`
uses five notes|many Scottish songs, a lot of Chinese music, the black keys on a piano|It is pentatonic.
uses all twelve notes|a jazz run, a chromatic scale|It uses black and white keys.`,`
scale = notes that go up or down in order
pentatonic scale = a scale of five notes
improvise = make it up as you go
question and answer = two phrases that fit
key note = the home note`,`
Penta means...|five|ten|three|Think of a pentagon.
Which song is pentatonic?|Amazing Grace|The Pink Panther|Jaws|It uses just five notes.
How do you make a tune sound finished?|End on the home note|End on a high squeak|Stop in the middle|It feels like coming home.
Two people improvise with C D E G A. Will it clash?|Not much|A lot|Always|These notes fit well.`),
m('Pictures at an Exhibition','Music that walks round a gallery.','framed-picture',null,`
Mussorgsky = the Russian who wrote it
Promenade = the tune for walking between pictures
Ravel = made it into a piece for orchestra
Baba Yaga = the witch in one picture
The Great Gate of Kiev = the grand ending`,`
Which instrument was it first written for?|Piano|Trumpet|Drums|Ravel gave it to the orchestra later.
Why did he write it?|To remember a friend who painted|For a film|For a bet|His friend Viktor Hartmann had died.
How might chicks in their shells sound?|High and quick|Low and slow|Silent|Woodwind plays little hops.
How does a heavy ox cart sound?|Low, slow and loud|High and light|Fast|A tuba plays it.
Why does the walking tune change each time?|His mood changes after each picture|He forgot it|He is lost|Listen to how he feels.`),
m('Harmony: two notes and more','Notes that sound at the same time.','musical-keyboard',null,`
harmony = notes played or sung together
chord = three or more notes at once
unison = all sing the same note
major = sounds bright
minor = sounds sad or dark
round = one tune that starts at different times`,`
Which three notes make the chord of C?|C E G|A B C|C D E|Miss one each time: C, skip D, E, skip F, G.
Happy Birthday is in a...|major key|minor key|drum key|It sounds bright.
Which song works as a round?|London’s Burning|Happy Birthday|Jingle Bells|Each group starts a line later.
Two singers sing different notes that fit. What is it?|Harmony|Unison|Noise|Unison is the same note.
How do you keep your own part?|Listen to your own group|Stop your ears for good|Copy the others|Stand near your leader.`),
m('Christmas around the world','Carols, bells and drums.','christmas-tree',`
is a carol|Silent Night, The Holly and the Ivy, Little Drummer Boy|It is sung at Christmas.
is a sound of winter music|sleigh bells, a celesta, hand bells|It sounds like ice and sparkle.`,`
Silent Night = first sung in Austria in 1818
descant = a high tune over the main one
Tchaikovsky = wrote The Nutcracker
a cappella = singing with no instruments
wassail = a song to wish good health`,`
Which language was Silent Night first in?|German|French|Welsh|Stille Nacht.
What does the Sugar Plum Fairy dance to?|A celesta|A tuba|A bass drum|It sounds like tiny bells.
Why was Silent Night first played on a guitar, the story says?|The organ was broken|It was lost|It was cold|Nobody is sure if it is true.
What does the descant do?|Floats above the tune|Stops the song|Keeps the beat|Only a few sing it.`),
m('Perform with care','Stand well, watch, listen, smile.','performing-arts',`
is good on stage|look up, stand tall, start together, bow at the end|People enjoy it more.
is poor on stage|wave at Mum, chew gum, giggle, look at the floor|It takes away from the music.`,`
ensemble = a group who play together
rehearsal = a practice for a show
conductor = shows the beat with a stick
cue = the sign for when to start
diction = clear words`,`
How do you help people hear the words?|Say the ends of the words clearly|Mumble|Turn round|Think of t, d and p.
What do you do if you lose your place?|Listen, then join in|Stop the band|Shout|Find the next strong beat.
What calms your nerves?|A slow deep breath|Cola|Running away|It slows your heart.
How should a conductor start a slow piece?|With a slow count in|With a fast wave|With a sneeze|The count shows the speed.`),
m('Compose for the snow','Choose sounds, make layers.','snowflake',`
suits falling snow|soft bells, slow steps down, long gaps|It is light and quiet.
suits an avalanche|a drum roll that grows, low notes, a cymbal crash|It is huge and sudden.`,`
compose = make up music
motif = a short tune that comes back
layer = one part on top of another
introduction = the start
coda = the ending
glissando = slide over many notes`,`
How do you start to compose?|Try sounds and keep the best|Write 100 bars|Wait|Record as you go.
How can one short motif make a long piece?|Repeat it and change it a bit|Play it once|Hide it|Make it higher, slower or louder.
What does ABA mean?|First part, new part, first part again|Three new parts|A sum|It is called ternary form.
How can you write it down with no notes?|Use a graphic score|You cannot|Tell a cat|Dots, lines and shapes.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
m('The orchestra','Four families, one big sound.','violin',`
is in the string family|the violin, the viola, the cello, the harp|You bow it or pluck it.
is in the woodwind family|the flute, the oboe, the clarinet, the bassoon|You blow into it or over it.
is in the brass family|the trumpet, the French horn, the trombone, the tuba|You buzz your lips.
is in the percussion family|the timpani, the cymbals, the xylophone|You hit it or shake it.`,`
orchestra = a big group with four families
section = players of the same instrument
leader = the first violin player
timpani = big drums you can tune
reed = a thin strip that vibrates`,`
Which family has the most players?|Strings|Brass|Percussion|There may be 60 of them.
Who gives the note to tune to?|The oboe|The drum|The harp|It plays an A.
Why is the saxophone a woodwind?|It has a reed|It is made of wood|It is quiet|The body is brass, but the reed makes the sound.
Which is the lowest string instrument?|The double bass|The violin|The viola|It is taller than most players.`),
m('Britten: a guide to the orchestra','One old tune, many voices.','trumpet',null,`
Benjamin Britten = an English composer from Suffolk
Purcell = wrote the old tune Britten used
theme = the main tune
variation = the tune changed in some way
fugue = one tune chases itself through the players`,`
What is a theme and variations?|A tune, then changed versions of it|Two songs|A dance|Think of one cake with many toppings.
Which can you change to make a variation?|The speed, the rhythm or the key|The title only|The chairs|You can still hear the theme.
Who starts the fugue?|The piccolo|The tuba|The drums|It is small and quick.
Why did Britten write it?|To teach children about the orchestra|For a king|For football|It was for a film in 1946.
What is a piccolo?|A tiny high flute|A small drum|A low horn|Its name means small.`),
m('Rhythm patterns: ostinato','A pattern that goes on and on.','repeat-button',null,`
ostinato = a pattern that repeats
polyrhythm = two rhythms at the same time
syncopation = strong sounds off the beat
pulse = the steady beat
riff = an ostinato in rock or pop`,`
Who made a famous piece with one drum rhythm all the way through?|Ravel, in Boléro|Mozart|Elsa|The snare drum plays it 169 times.
Which rock song starts stamp, stamp, clap?|We Will Rock You|Let It Be|Yellow Submarine|It is an ostinato.
Group 1 claps 2 beats, group 2 claps 3 in the same time. What is it?|A polyrhythm|Unison|A rest|It is common in African drumming.
How do you keep your ostinato steady?|Listen to the pulse|Speed up|Watch the clouds|Tap your foot.
A sound between the beats is called...|off the beat|on the beat|a bar|Reggae does this.`),
m('Music of Indonesia: gamelan','Gongs and metal bars from Bali and Java.','bell',`
is in a gamelan|gongs, metal bars, a drum, bamboo flute|Most of it is metal.
is in a rock band|an electric guitar, a drum kit, a bass|It needs a plug.`,`
gamelan = an orchestra of gongs and metal bars
Java = an island in Indonesia
gong ageng = the biggest gong
interlocking = parts that fit together like teeth
shadow puppet = a flat puppet used with the music`,`
What do you do before you step near the instruments?|Take off your shoes|Shout|Clap|You must not step over them.
What does the biggest gong do?|Marks the end of each long cycle|Plays the tune|Nothing|It is thought to hold a spirit.
Who leads the group?|The drummer|A man with a stick|The biggest person|Players listen, they do not watch.
Which composer heard it in Paris and loved it?|Debussy|Bach|Vivaldi|That was in 1889.`),
m('Music from Latin America','Samba, salsa and tango.','drum',`
is a samba instrument|a surdo, an agogo bell, a ganzá shaker, a whistle|It is loud enough for the street.
is a dance from Latin America|samba, tango, salsa|People dance it all over the world.`,`
samba = carnival music from Brazil
surdo = a deep bass drum
agogo = a double metal bell
break = when all play one rhythm together
tango = a dance from Argentina
bateria = the big samba drum band`,`
Where is the most famous carnival?|Rio de Janeiro|Paris|Leeds|It is just before Lent.
How does the leader tell the band to change?|With a whistle|By text|With a flag only|You hear it over the drums.
Where did samba’s rhythms come from?|Africa|Norway|Japan|Enslaved people brought them to Brazil.
What does the surdo do?|Keeps the heartbeat|Plays the tune|Sings|You feel it in your chest.`),
m('Peer Gynt: the Mountain King','Start slow and soft, end fast and wild.','mountain',null,`
Grieg = the Norwegian who wrote it
In the Hall of the Mountain King = music for a troll’s cave
accelerando = get faster and faster
crescendo = get louder and louder
pizzicato = pluck the strings
Morning = the calm piece from the same play`,`
How does the piece begin?|Low, slow and quiet|High and loud|With singing|He is on tiptoe.
What happens at the end?|It is fast and loud, with crashes|It fades|It stops half way|The trolls are after him.
How do the strings play at the start?|They pluck|They use long bows|They tap the wood|It is called pizzicato.
How many main tunes are there?|1|10|5|It comes again and again.
Which country do fjords, trolls and Grieg come from?|Norway|Italy|Spain|We met it in geography too.`),
m('The blues','Songs that share a sad story.','guitar',`
is linked to the blues|12 bars, a guitar, a harmonica, a sad story|It began in the south of the USA.
is linked to a waltz|3 beats, a ballroom, a twirl|It began in Austria.`,`
12-bar blues = a pattern of 12 bars and 3 chords
blue note = a note bent a bit lower
work song = sung by people as they worked
B. B. King = a famous blues guitar player
Bessie Smith = the Empress of the Blues`,`
Who first made the blues?|African Americans|The Vikings|French kings|It grew from work songs and church songs.
How do blues words often go?|Line one, line one again, then an answer|No words|Ten new lines|AAB.
How many chords do you need?|3|30|1|They are chords I, IV and V.
Which style grew out of the blues?|Rock and roll|Plainsong|Gamelan|Listen to Elvis or Chuck Berry.`),
m('Musicals','A story in song, dance and words.','performing-arts',`
is a musical|Matilda, The Lion King, Oliver!, Annie|The story is told with songs.
is a ballet|Swan Lake, The Nutcracker|The story is told with dance and no words.`,`
libretto = the words of a musical or opera
overture = the music before it starts
solo = one person sings
West End = the theatre part of London
understudy = learns a part in case someone is ill`,`
Why do people sing in a musical?|The feeling is too big just to say|They forgot the words|To save time|Songs move the story on too.
What does the overture often do?|Plays bits of the songs to come|Says goodbye|Sells ice cream|It sets the mood.
Who writes the words of the songs?|The lyricist|The conductor|The cook|The composer writes the music.
Which show has a girl who can move things with her mind?|Matilda|Cats|Oliver!|Roald Dahl wrote the book.`),
m('Write a rap','Rhythm, rhyme and a message.','microphone',null,`
rap = words spoken in rhythm
beatbox = make drum sounds with your mouth
flow = how smoothly the words fit the beat
hook = the part you remember
loop = a short bit that repeats
DJ = plays and mixes records`,`
Where did hip hop begin?|The Bronx in New York|Vienna|Cardiff|It was in 1973 at a party.
Which word rhymes with beat?|street|bat|boat|It must end with the same sound.
A line has too many words. What do you do?|Cut some or say them faster|Stop the beat|Shout|Clap the beat as you say it.
How do you make a kick drum sound with your mouth?|Say b|Say s|Say m|And ts for the cymbal.
What makes a good topic?|Something you care about|Nothing|A shopping bag|People can hear if you mean it.`),
m('Composing with technology','Drag, drop, loop and mix.','laptop',`
is done in music software|copy a loop, change the tempo, add an echo|You click and hear it at once.
is done by hand on a cello|tighten a string, put rosin on the bow, press a finger down|It is a real object.`,`
track = one line of sound
loop = repeats without a gap
mix = set how loud each track is
sample = a short recording used in new music
BPM = beats per minute
synthesiser = makes sounds with electricity`,`
A dance track is often about...|120 BPM|20 BPM|900 BPM|That is 2 beats each second.
Your drums hide the singer. What do you do?|Turn the drums down|Delete the singer|Add more drums|This is mixing.
What was made with one of the first synthesisers?|The Doctor Who theme|Silent Night|Greensleeves|Delia Derbyshire made it in 1963.
What must you check before you use a sample?|If you are allowed|If it is blue|If it is long|It may belong to someone.`),
m('Spring singing: parts and rounds','Two tunes that fit.','bird',null,`
partner songs = two songs that fit when sung together
soprano = a high voice
alto = a lower voice for women or children
tenor = a high voice for men
bass = the lowest voice
breath control = making one breath last`,`
Which has the lowest voice?|A bass|A tenor|A soprano|Then tenor, alto and soprano go up.
Where do you breathe from to sing?|Low down, near your belly|Your nose only|Your shoulders|Your shoulders should stay still.
What do you do before you sing high notes?|Warm up|Shout|Eat crisps|Slide up and down like a siren.
How do you learn a part?|Listen, copy, then sing it alone|Sing the other part|Guess|Then put them together.
What is the oldest known round in English about?|Summer|Snow|Cars|Sumer is icumen in: about 1250.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
m('Music in Ancient Greece','The word music comes from the Muses.','classical-building',`
was a Greek instrument|a lyre, a double pipe, a pan pipe, a water organ|You see them on pots.
is an instrument of today|a drum machine, a saxophone, an electric bass|It was made in the last 200 years.`,`
Muses = nine goddesses of the arts
Orpheus = could charm animals with his lyre
aulos = a pipe with two tubes
Pythagoras = found out how string length changes a note
chorus = sang and danced in plays`,`
You halve a string. What does the note do?|Goes up an octave|Goes down|Stays the same|Pythagoras worked this out.
Where did Orpheus take his lyre?|To the underworld|To the Moon|To London|He tried to bring back Eurydice.
What was his mistake?|He looked back|He sang too loud|He fell asleep|He had been told not to.
How many Muses were there?|9|3|100|One was for history and one for dance.`),
m('Mozart and the classical style','Neat, clear and full of tunes.','musical-keyboard',null,`
Mozart = wrote over 600 pieces in 35 years
Haydn = the father of the symphony
symphony = a long piece for orchestra in parts
concerto = a solo player with an orchestra
opera = a play that is sung
sonata = a piece for one or two players`,`
How old was Mozart when he wrote his first symphony?|8|28|50|He was your age!
In which opera is there a magic flute?|The Magic Flute|Carmen|Aida|There is a bird catcher too.
How many parts has a symphony, most often?|4|1|20|They are called movements.
When do you clap at a concert?|When the whole piece is over|After each note|In the quiet part|Wait for the conductor to turn round.
What was Haydn’s joke in the Surprise Symphony?|A sudden loud chord|A pie|A cat|It was to wake up sleepy people.`),
m('Folk songs of these islands','Songs passed from person to person.','sheaf-of-rice',`
is a Scottish song|Skye Boat Song, Auld Lang Syne|It comes from Scotland.
is an English song|Scarborough Fair, Greensleeves|It comes from England.
is Irish music|a jig, a reel, the tin whistle|It comes from Ireland.`,`
folk song = an old song that people passed on
ballad = a song that tells a story
jig = a lively dance
fiddle = a violin for folk music
bodhrán = an Irish drum
eisteddfod = a Welsh festival of music and poems`,`
When do people sing Auld Lang Syne?|New Year’s Eve|Easter|Bonfire Night|Robert Burns wrote down the words.
Why do folk songs have many versions?|People changed them as they passed them on|Printers made mistakes|They are new|It is like a whispering game.
Which land is called the land of song?|Wales|Norway|France|It has many choirs.
Which instrument is Scotland famous for?|Bagpipes|Harmonica|Sitar|The bag holds the air.`),
m('Sea music: Hornpipes and storms','Britten, Debussy and sailors.','sailboat',`
sounds like a calm sea|long soft strings, a slow harp, a gentle swell|It rocks like a boat.
sounds like a storm at sea|timpani rolls, screaming violins, sudden brass|Waves crash on the deck.`,`
hornpipe = a sailor’s dance
La Mer = Debussy’s music about the sea
swell = get louder, then softer
tremolo = shake the bow very fast
shanty = a song for hard work on ships`,`
Which show plays a famous hornpipe?|Blue Peter|The news|Match of the Day|It gets faster and faster.
What does tremolo sound like?|A shiver|A bell|A step|The bow moves quickly back and forth.
Why do shanties have call and answer?|One leads, all pull and sing|To be polite|To save breath for sleep|They pulled on the strong beat.
How do you show a wave on a glockenspiel?|Slide up and down|Hit one note|Stop|It is a glissando.`),
m('Film music','The music tells you how to feel.','clapper-board',`
is a job of film music|warn of danger, show that time is passing, make you cry|You feel it before you see it.
is a job of the camera|show a close-up, zoom out, film the street|It is about what you see.`,`
John Williams = wrote the music for Star Wars and Jaws
Hans Zimmer = wrote the music for The Lion King film
leitmotif = a tune for one person or thing
score = the music for a film
Foley artist = makes sound effects like footsteps
underscore = soft music under talking`,`
How many notes are in the start of the Jaws tune?|2|20|8|They get faster as the shark gets near.
What does a leitmotif do?|Tells you who is coming|Ends the film|Sells tickets|Think of Darth Vader.
How does a Foley artist make horse hooves?|With coconut shells|With a horse|With a drum kit|It is an old trick.
Take the music out of a scary scene. What happens?|It is less scary|It is louder|It is longer|Try it with the sound off.`),
m('Minimalism','Tiny patterns that change bit by bit.','repeat-button',null,`
minimalism = music made from small repeated patterns
Steve Reich = made a piece just for clapping
Philip Glass = built long pieces from short cells
phase = when two parts slowly slip apart
Anna Meredith = made a piece with only body sounds`,`
What do you need for Clapping Music?|Two people and their hands|An orchestra|A computer|One keeps the same rhythm and one shifts.
How does it stay interesting?|Small changes sneak in|It is loud|It is short|Listen hard and you notice them.
What are body sounds?|Clicks, claps, stamps and slaps|Bones|Voices only|It is called body percussion.
You and a friend play the same 8 beats. You leave out 1 beat. What happens?|You are out of step, in a new pattern|You stop|Nothing|That is how Reich made his piece.
What does minimal mean?|As small as can be|Very big|Very sad|Little bits, big effect.`),
m('Music and movement: ballet','Tchaikovsky and Stravinsky.','swan',null,`
Tchaikovsky = wrote Swan Lake
Stravinsky = wrote The Firebird
choreographer = makes up the dance
pirouette = a spin on one leg
corps de ballet = the group of dancers
tutu = a stiff short skirt`,`
What happened at the first night of The Rite of Spring?|People shouted and argued|They slept|It was sold out for a year|The music was so new and strange.
Which instrument plays the swan tune?|The oboe|The tuba|The triangle|It sounds sad.
What is Swan Lake about?|A princess turned into a swan|A duck|A football team|A wicked man has cast a spell.
How many counts do dancers often use?|8|13|100|5, 6, 7, 8!
What helps a dancer on tiptoe?|Shoes with a hard end|Skates|String|They are called pointe shoes.`),
m('Protest and freedom songs','Songs can change the world.','raised-hand',`
is a song about freedom or peace|We Shall Overcome, Imagine, Redemption Song|People sing it to ask for change.
is a song just for fun|The Hokey Cokey, Baby Shark, Agadoo|It is to make you smile.`,`
spiritual = a song of faith sung by enslaved people
civil rights = being treated the same by law
anthem = a song for a country or a group
gospel = joyful church music
Mahalia Jackson = sang at Martin Luther King’s march`,`
What does Follow the Drinking Gourd tell you?|How to find the North Star and freedom|How to drink|A recipe|The gourd is a group of stars.
Why sing at a march?|It joins people and gives them courage|To keep warm only|To be rude|One voice is small, many are strong.
Which song did crowds sing in South Africa?|Nkosi Sikelel’ iAfrika|God Save the King|Waterloo|It is now part of their anthem.
What should a protest song have?|A clear message and a tune you can sing|A long solo|No words|People must join in fast.`),
m('Your ears and good hearing','Look after them: they last a lifetime.','ear',`
is kind to your ears|turn it down, take breaks, wear ear defenders|Loud sound can harm them for ever.
is bad for your ears|headphones at full volume, stand by the speaker, poke in a cotton bud|It can cause damage.`,`
decibel = measures how loud a sound is
hertz = measures how high a sound is
Evelyn Glennie = a deaf player who feels sound through her feet
sign language = talking with your hands
hearing aid = makes sound louder for you`,`
How does Evelyn Glennie play with an orchestra?|She feels the vibrations|She guesses|She reads lips only|She often plays with no shoes on.
Was Beethoven deaf when he wrote his Ninth?|Yes|No|Only in one ear at birth|He felt the piano shake.
What ringing sound can come after loud music?|Tinnitus|Tempo|Tuba|It is a warning.
How loud is too loud on headphones?|If others can hear it|If you can hear it|Never|About 60% is a good limit.`),
m('Listen and compare','Same song, two versions.','headphone',null,`
cover = a new version of someone’s song
original = the first version
arrangement = who plays what
genre = a kind of music, like jazz or rock
mood = the feeling it gives
opinion = what you think, with a reason`,`
The original is fast with guitars. The cover is slow with a piano. What changed?|Tempo and timbre|The title|Nothing|You may feel sad instead of happy.
Which is a strong opinion?|I like it because the drums drive it on|It is good|It is bad|It says why.
Two friends disagree on a song. Who is right?|Both can be|The oldest|Nobody|Taste is personal.
Strings, a slow tempo, a minor key. What is the mood?|Sad or calm|Party time|Silly|Clues add up.
Brass, a fast tempo, a major key. What is the mood?|Bright and bold|Sleepy|Scary|It could be a parade.`),
m('Create: our class piece','Plan, make, practise, record.','light-bulb',`
belongs in a plan|who plays when, how it starts, a graphic score, the mood|It keeps you together.
helps when you practise|start slowly, do the hard part first, listen to each other|You get better faster.`,`
draft = a first try
structure = how the parts are ordered
contrast = a clear change, like loud then soft
balance = no part is too loud
polish = make the last small fixes`,`
Your piece is all loud. What does it need?|Contrast|More drums|A new title|Try a quiet middle.
Everyone wants to play the tune. What do you do?|Take turns in each section|Argue|Drop the tune|ABACA gives three solos.
How do you know if it works?|Record it and listen|Ask the cat|Hope|You hear it as others do.
How should it end?|All together, on purpose|One by one by mistake|With a chat|Agree on a sign.`),
m('Music that tells of space and nature','Listen for the picture in the sound.','ringed-planet',`
could paint a sunrise|a slow crescendo, a rising tune, warm horns|The light grows.
could paint a frog pond|short low croaks, a güiro, wet plops|It is bumpy and funny.`,`
tone poem = music that paints a picture or tells a story
Holst = wrote The Planets
Vaughan Williams = wrote The Lark Ascending
Saint-Saëns = wrote The Carnival of the Animals
programme music = music about something`,`
Which instrument is the lark?|A violin|A tuba|A drum|It climbs higher and higher.
Which planet has a loud march in 5 beats?|Mars|Venus|Neptune|Holst called it the bringer of war.
How does The Planets end?|A choir fades away|A big bang|A joke|Neptune is so far away.
Which animal is the cello in The Carnival of the Animals?|The swan|The lion|The hen|It glides over the water.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].music.days=1;

COURSE[4].pe=[
/* ---- autumn term ---- */
p('Warm up well','Raise, move, stretch.','person-running',`
raises your heart rate|jogging, skipping, high knees, a game of tag|Blood flows to your muscles.
is a stretch|touch your toes, reach for the sky, pull your heel up behind you|It makes a muscle long.`,`
pulse = your heartbeat, felt at your wrist or neck
mobility = how well your joints move
static stretch = hold it still
dynamic stretch = stretch as you move
injury = harm to your body`,`
Which kind of stretch is best before a game?|Dynamic|Static|None|Swing and lunge as you move.
You count 20 beats in 15 seconds. What is your pulse for a minute?|80|20|60|20 × 4 = 80
Why do we warm up?|To stop injuries and be ready|To get tired|To rest|Cold muscles can tear.
How long should a warm-up take?|About 5 to 10 minutes|10 seconds|2 hours|You should feel warm, not worn out.`),
p('Muscles and joints','Pairs of muscles pull your bones.','flexed-biceps',null,`
biceps = the muscle at the front of your upper arm
triceps = the muscle at the back of your upper arm
quadriceps = the big muscle at the front of your thigh
hamstrings = the muscles at the back of your thigh
calf = the muscle at the back of your lower leg
joint = where two bones meet`,`
You bend your arm. Which muscle gets short?|Biceps|Triceps|Calf|The triceps gets longer.
Which joint is a hinge?|The knee|The shoulder|The neck|It bends one way, like a door.
Which joint is a ball and socket?|The hip|The elbow|The knee|It moves in all directions.
Which muscles push you on to your toes?|The calves|The biceps|The jaw|Feel them as you do it.
What is the strongest use of a squat?|It works your legs|It works your ears|It rests you|Sit back, heels down.`),
p('Football: dribble and turn','Small touches, head up.','soccer-ball',`
helps you dribble|small touches, look up often, use both feet|You keep the ball and see your team.
loses the ball|big kicks, eyes on your boots, run with no plan|Someone will take it.`,`
dribble = run with the ball at your feet
drag back = pull the ball behind you to turn
tackle = take the ball fairly
offside = too near the goal when the ball is played
throw-in = how play starts again from the side`,`
Which part of the foot gives the best short pass?|The inside|The toe|The heel|It has the biggest flat area.
A defender runs at you. What can you do?|Pass or turn away|Close your eyes|Stop|Protect the ball with your body.
How many players are in a full team?|11|7|15|Mini games use fewer.
Where should your standing foot be when you pass?|Beside the ball|Behind the ball|On the ball|Point it at your friend.`),
p('Tag rugby','Run forwards, pass backwards.','rugby-football',`
is allowed in tag rugby|pull a tag, pass backwards, run into space|It keeps the game fair and safe.
is not allowed in tag rugby|tackle, pass forwards, push someone off|There is no contact.`,`
try = put the ball down over the line to score
tag = a strip on your belt
knock-on = drop the ball forwards
defensive line = your team side by side
support = run behind to be ready for a pass`,`
Your tag is pulled. What do you do?|Stop and pass|Run on|Lie down|You have about 3 seconds.
You pull a tag. What do you do?|Shout tag, hold it up, give it back|Keep it|Throw it|Then get back in line.
Where do you stand to get a pass?|Behind the runner and to one side|In front|On the line|The ball must go back.
How do you hold the ball as you run?|In two hands|On your head|In one finger|Then you can pass either way.`),
p('Netball','Land, pivot, pass.','basketball',null,`
pivot = turn on one foot while the other moves
chest pass = push it from your chest
shoulder pass = a long one-handed throw
bounce pass = goes under a tall player’s arms
GS = the goal shooter
footwork = you may not run with the ball`,`
How long can you hold the ball?|3 seconds|10 seconds|1 minute|Pass before you count three.
How many players are in a team?|7|11|5|Each has letters on a bib.
How far away must a defender stand?|About 1 metre|Touching|10 metres|Arms can be up.
How do you get free from a defender?|Change speed and direction|Stand still|Shout|Dodge one way, go the other.
Which pass goes the furthest?|The shoulder pass|The bounce pass|The chest pass|Step as you throw.`),
p('Hockey','Flat side only, stick down.','field-hockey',`
is safe with a hockey stick|keep it below your waist, two hands on it, stop when the whistle goes|Nobody is hit.
is dangerous with a hockey stick|swing it over your head, hit the ball in the air, lift it near a face|Someone could be hurt.`,`
push pass = push the ball along the ground
Indian dribble = move the ball from side to side
grip = how you hold the stick
bully-off = an old way to start a game
short corner = a free hit near the goal`,`
Which side of the stick may touch the ball?|The flat side|The round side|Both|The round back is a foul.
Which hand is at the top?|The left|The right|Either|It turns the stick.
Where should your knees be?|Bent|Locked|On the ground|Get low to the ball.
Your foot stops the ball. What is it?|A foul|A goal|A save|Only the goalkeeper may use feet.`),
p('Attack and defend','Find space, close space.','shield',`
is good attack|spread out, run into gaps, pass quickly|It pulls defenders apart.
is good defence|stay between them and the goal, mark a player, slow them down|It gives them no way through.`,`
mark = stay close to one player
intercept = catch a pass meant for someone else
counter-attack = attack fast after you win the ball
zone = guard an area, not a player
overload = have more players than them in one place`,`
You have 3 attackers and they have 2 defenders. What should you do?|Pass to the one who is free|Dribble at both|Go back|Someone is always open.
Your team has the ball. Where should you go?|Into space|Next to the ball|Off for a drink|Make the pitch big.
They have the ball. What do you do first?|Get back and slow them|Wave|Sit|Stay goal side.
What should you talk about as a team?|Who marks who|Lunch|The weather|Short clear calls help.`),
p('Gymnastics: balance and tension','Squeeze your muscles, point your toes.','person-in-lotus-position',null,`
point balance = on a small part, like one foot
patch balance = on a big part, like your back
counterbalance = lean away from a partner and hold on
counter-tension = pull against each other to stay up
body tension = hold every muscle tight
arabesque = one leg up behind you`,`
Which is a patch balance?|A shoulder stand|A stand on one foot|A handstand|Shoulders and arms are a wide base.
How do you make a balance steady?|A wide base and a fixed stare|Shut your eyes|Move a lot|Look at one spot.
How long should you hold it?|3 seconds|1 minute|No time|Count in your head.
You and a partner lean in, palm to palm. What is it?|A counterbalance push|A roll|A jump|If one moves, both fall.
What do judges look for?|Pointed toes and straight legs|A nice hat|Speed|Small things add up.`),
p('Gymnastics: rolls and travel','Smooth in, smooth out.','repeat-button',`
is a roll|a forward roll, a teddy bear roll, a pencil roll, a shoulder roll|You turn over on the mat.
is a jump|a tuck jump, a star jump, a half turn, a pike|Your feet leave the floor.`,`
tuck = knees to chest
straddle = legs wide apart
pike = legs straight and body folded
cartwheel = hands and feet turn like a wheel
apparatus = benches, boxes and bars`,`
In a forward roll, what touches the mat after your hands?|The back of your shoulders|The top of your head|Your nose|Tuck in your chin.
How do you land a jump?|Toes, then heels, with bent knees|Straight legs|On your knees|It should be quiet.
How do four people carry a mat?|One at each corner|All at one end|On their heads|Walk at the same speed.
What order is a cartwheel?|Hand, hand, foot, foot|Foot, foot, hand, hand|All at once|Like the spokes of a wheel.`),
p('Gymnastics: a group sequence','Start shape, moves, finish shape.','star',null,`
canon = one after another
unison = all at the same time
level = high, middle or low
pathway = the line you travel on
mirror = do the same as in a mirror
transition = how you link two moves`,`
Three people roll one after the other. What is it?|Canon|Unison|Mirror|Like a wave.
How do you make a sequence more interesting?|Change level, speed and direction|Do one move|Stay in a row|Contrast catches the eye.
Two moves do not join well. What do you add?|A turn, step or roll|A long wait|A chat|That is a transition.
What is the best way to improve?|Watch a video of yourselves|Do it once|Guess|You can see what others see.
What must a finish have?|Stillness|A bow and a biscuit|A song|Hold it until all is quiet.`),
p('Dance: Vikings at sea','Row, storm, land, feast.','sailboat',`
shows a rowing crew|sit in rows, pull together, lean back in time|All move as one.
shows a storm|spin, crash, sway, fall and rise|It is wild and sudden.`,`
motif = a short move that comes back
dynamics = how you move: sharp, soft, heavy, light
formation = the shape the group makes
stimulus = the idea that starts a dance
gesture = a move of the hands or head`,`
How do you show pulling a heavy oar?|Lean back slowly with tight arms|Skip|Wave a finger|Heavy means slow and strong.
Which formation looks like a longship?|Two lines with a leader at the front|A circle|A star|Like rows of benches.
How do you change a motif?|Make it bigger, slower or lower|Do it the same|Leave it out|It is called developing it.
What do you do with your face?|Show the feeling|Laugh|Keep it blank|You are acting too.`),
p('Fitness: know your numbers','Beat your own best.','stopwatch',null,`
stamina = keep going for a long time
strength = push, pull or lift
speed = move fast
flexibility = bend and stretch a long way
agility = change direction quickly
balance = stay steady`,`
Which test measures stamina?|A bleep test|Touching your toes|A handstand|You run until you cannot keep up.
Which test measures flexibility?|Sit and reach|Sprint|Press-ups|How far past your toes?
Which test measures agility?|An Illinois run round cones|A long walk|A plank|You twist and turn.
You did 14 star jumps, then 18. How much better?|4|32|2|18 − 14 = 4
How often should you do activity that makes you warm?|60 minutes each day|Once a year|10 minutes a week|It can be split up.`),
p('Fair play','How you play matters more than the score.','handshake',`
is fair play|shake hands, own up to a foul, help someone up|It shows respect.
is unfair play|dive to get a free kick, argue with the referee, laugh at a mistake|It spoils the game.`,`
respect = treat others well
referee = makes sure rules are kept
captain = leads a team
resilience = keep trying after a set-back
sportsmanship = play fair and be kind`,`
You touched the ball last but they gave it to you. What do you do?|Tell the referee|Keep quiet|Cheer|Honest players are admired.
Your team lost 5–0. What do you say?|Well played|You cheated|I quit|Then plan how to improve.
A friend is always picked last. What can you do?|Pick them first|Nothing|Laugh|Or use a fair way to choose.
What does a good captain do?|Encourages everyone|Shouts at all|Takes every shot|A leader makes others better.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
p('Swimming: strokes','Long, flat and smooth.','person-swimming',null,`
front crawl = the fastest stroke
backstroke = on your back
breaststroke = arms and legs move like a frog
butterfly = both arms go over together
sculling = small hand moves to stay up
glide = slip through the water with no kick`,`
Where do you breathe in front crawl?|To the side|To the front|Under water|Turn your head, do not lift it.
How should your body be in the water?|Flat and long|Bent|Upright|Legs that sink slow you down.
What drives front crawl kicks?|Your hips|Your knees only|Your toes|Small fast kicks with loose ankles.
How far should you swim by the end of Year 6?|25 metres|5 metres|1 km|It is in the national curriculum.
Which stroke keeps your face out of the water?|Backstroke|Front crawl|Butterfly|You can breathe all the time.`),
p('Water safety','Float to live.','ring-buoy',`
is safe|swim with a lifeguard, stay between the red and yellow flags, wear a life jacket on a boat|Help is near.
is dangerous|swim in a quarry, jump from a pier, walk on ice, swim alone|Cold and currents can kill.`,`
cold water shock = you gasp when you fall into cold water
rip current = water that pulls you out to sea
float = lie back with arms and legs out
reach or throw = help with a stick or a ring, not by going in
coastguard = the 999 service for the sea`,`
You fall into cold water. What do you do first?|Float on your back until you can breathe calmly|Swim hard|Take off your coat|It passes in about a minute.
A friend is in trouble in a river. What do you do?|Call 999 and throw something that floats|Jump in|Run home|Many rescuers drown.
You are caught in a rip current. What do you do?|Do not fight it, swim along the beach or float|Swim straight at the beach|Dive|Then raise your hand and shout.
What does a red flag mean?|Do not go in|Free ice cream|Safe to swim|It is dangerous.`),
p('Tennis: forehand and backhand','Turn side on, low to high.','tennis',`
helps your shot|turn side on, watch the ball, bend your knees, swing low to high|You hit it with control.
spoils your shot|stand flat-footed, look away, grip too tight|The ball goes anywhere.`,`
forehand = hit on your racket side
backhand = hit across your body
rally = the ball goes back and forth many times
serve = the hit that starts a point
volley = hit it before it bounces
ready position = knees bent, racket up`,`
How many times may the ball bounce on your side?|1|2|3|Then you must hit it.
What does love mean in tennis?|0|1|Win|Then 15, 30, 40.
Where do you go after each shot?|Back to the middle|To the net post|Off court|You can reach either side.
How do you get the ball over the net?|Swing from low to high|Chop down|Push flat|The strings brush up the ball.
The score is 40–40. What is it called?|Deuce|Love|Ace|You must win by two points.`),
p('Net games: beat your partner','Hit it where they are not.','badminton',`
is a net game|tennis, badminton, volleyball, table tennis|You send it over a net.
is an invasion game|football, hockey, netball, rugby|You go into the other team’s area.`,`
shuttlecock = the feathered thing in badminton
drop shot = a soft shot just over the net
lob = a high shot over their head
smash = a hard shot down
tactic = a plan to win a point`,`
They stand at the back. Which shot do you play?|A drop shot|A lob|None|Make them run forwards.
They stand at the net. Which shot do you play?|A lob|A drop shot|A smash at your own feet|Put it over their head.
They are on the left. Where do you aim?|To the right|To the left|At them|Make them move.
Why keep a rally going in practice?|You both learn more|To get bored|To save balls|Then try to win the point.`),
p('Orienteering','Map, compass and a cool head.','compass',null,`
orienteering = finding your way round a course with a map
control = a marker you must find
set the map = turn it so that it matches the ground
thumbing = keep your thumb where you are on the map
bearing = the direction in degrees
legend = the key to the map`,`
You turn right. What do you do with the map?|Turn it to match|Fold it|Drop it|North on the map stays north.
What colour is a forest you can run through on most orienteering maps?|White|Green|Blue|Dark green means it is thick.
You are lost. What do you do?|Stop and find something you know|Run faster|Eat the map|Go back to the last control.
Which is best: the short way over a hill or a flat path round?|It depends on how steep it is|Always the hill|Always the path|Good orienteers plan.
What do you take on a long walk?|Water, a coat, a map and a charged phone|A sofa|Nothing|Tell someone where you will be.`),
p('Problem solving in teams','Talk, listen, try, change.','puzzle-piece',`
helps a team solve a problem|hear every idea, give each a job, test one idea at a time|You waste less time.
slows a team down|all shout at once, one person does it all, give up after one try|Ideas get lost.`,`
communicate = share ideas clearly
trust = know that others will do their part
strategy = a plan to reach a goal
role = the job you have
review = talk about what worked`,`
You must cross a swamp with two mats. What do you do?|Step on one, pass the other forward|Jump|Throw them away|Move them in turn.
One person has a blindfold. How do you guide them?|Clear words, one step at a time|Push|Shout go|Say left, right, stop.
Your plan failed. What do you do?|Change one thing and try again|Blame someone|Quit|Failing shows you something.
Who should lead?|It can change with the task|Always the loudest|Always the tallest|Let quiet people have a turn.`),
p('Dance: Greek myths','Freeze, fight, fly and fall.','snake',null,`
narrative dance = a dance that tells a story
character = move like the person or creature
freeze frame = a still picture made by bodies
slow motion = as if time has nearly stopped
contrast = change from one feeling to its opposite
chorus = a group that moves as one`,`
How would you show Medusa’s hair?|Hands and arms that wriggle round one head|A hat|Stand still|Use a group behind one dancer.
How would you show Icarus at the end?|Rise, wobble, then spiral down|March|Skip|His wings melted.
How would you turn to stone?|Get slower and freeze bit by bit|Run off|Clap|Start with your feet.
How can four people be one monster?|Join up and move at the same time|Stand apart|Take turns to talk|A Hydra has many heads.
What makes a fight look safe and real?|Slow moves with space between you|Real punches|Shoving|React as if you were hit.`),
p('Circuits','Work, rest, move on.','flexed-biceps',`
builds strong arms|press-ups, a bear crawl, hanging from a bar|Your arms hold your weight.
builds strong legs|squats, lunges, step-ups|Your thighs do the work.
builds a strong middle|a plank, sit-ups, a hollow hold|It is called your core.`,`
station = one place in a circuit
set = a group of repeats
rep = one repeat of an exercise
rest = time for your muscles to recover
core = the muscles round your middle
technique = the right way to do it`,`
You work for 30 seconds and rest for 30. How long for 6 stations?|6 minutes|3 minutes|12 minutes|1 minute at each.
You did 3 sets of 8 squats. How many?|24|11|38|3 × 8 = 24
What matters more, speed or good form?|Good form|Speed|Noise|Bad form can hurt you.
Why not do two arm stations in a row?|Your arms need a rest|It is against the law|It is dull|Mix them up.`),
p('Pacing a long run','Start steady, finish strong.','running-shoe',null,`
pace = how fast you go
stitch = a pain in your side when you run
endurance = keep going for longer
personal best = your own best result
recovery = when your body calms down after work
cadence = how many steps you take in a minute`,`
You sprint at the start of a mile. What happens?|You get tired too soon|You win|Nothing|Save some for the end.
Lap times: 60, 62, 61 seconds. What is the runner good at?|Even pace|Speed only|Resting|The laps are nearly the same.
You get a stitch. What helps?|Slow down and breathe out hard|Run faster|Hold your breath|It soon goes.
How many laps of 400 m make 1,600 m?|4|16|2|400 × 4 = 1,600
What is the Daily Mile?|A 15 minute run or walk at school|A newspaper|A race for adults|Everyone goes at their own pace.`),
p('Food and drink for sport','Fuel up, top up, build up.','banana',`
gives long-lasting energy|porridge, brown rice, pasta|It is slow-burning carbohydrate.
helps muscles to mend|eggs, fish, beans, milk|It is full of protein.`,`
carbohydrate = the main fuel for exercise
protein = builds and mends muscles
hydrated = with enough water in your body
dehydrated = short of water
sugar rush = quick energy that soon goes`,`
What is the first sign that you need water?|You are thirsty|You can fly|Your hair grows|Sip often, before you are thirsty.
How long should you wait after a big meal?|About 1 to 2 hours|No time|A day|Or you may feel sick.
What is a good snack at half time?|A slice of orange or a banana|A burger|Crisps|It is easy to digest.
Do children need energy drinks?|No, water is best|Yes|Every day|They have caffeine and lots of sugar.`),
p('Sport for everyone','Change the game, not the person.','sports-medal',null,`
Paralympics = the Games for athletes with a disability
boccia = throw soft balls near a white one
goalball = a game for blind players with a bell in the ball
wheelchair rugby = also called murderball
guide runner = runs tied to a blind athlete
adapt = change to make it work for all`,`
Why must a goalball crowd be silent?|Players listen for the bell|It is rude to clap|They are asleep|You can cheer after a goal.
Who has won more Paralympic medals for Great Britain than any other woman?|Sarah Storey|Jessica Ennis|Emma Raducanu|She swam, then cycled.
How can you make a throwing game easier for someone?|Bring the target closer or make it bigger|Leave them out|Move it away|STEP: space, task, equipment, people.
Where did the Paralympics begin?|Stoke Mandeville in England|Athens|Tokyo|In 1948, for injured soldiers.
How is sitting volleyball different?|The net is low and you stay on the floor|There is no ball|It is slow|Your bottom must touch the floor when you hit.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
p('Sprint and hurdle','Drive low, then run tall.','running-shoe',`
is good sprint form|elbows bent, on the balls of your feet, eyes on the line|All your power goes forwards.
is poor sprint form|flat feet, arms across your body, looking round|It slows you down.`,`
crouch start = hands and feet down, ready to push off
stride = one long step
lead leg = goes over the hurdle first
trail leg = follows to the side
dip = push your chest at the line`,`
How should you go over a hurdle?|Low and fast|High and slow|Sideways|Think run, not jump.
How many steps do many athletes take between hurdles?|3|10|0|It keeps the rhythm.
When do you stand up tall after a start?|After about 10 steps|At once|At the end|Drive low first.
How long is the sprint in the Olympics that finds the fastest person?|100 m|1,500 m|10 m|Usain Bolt ran it in 9.58 seconds.`),
p('Relay','Pass at top speed.','link',null,`
baton = the stick you pass
changeover = when you pass the baton
takeover zone = where you must pass it
outgoing runner = the one who gets the baton
incoming runner = the one who gives it
upsweep = pass the baton up into the hand`,`
When does the next runner start to run?|Before the baton reaches them|After they have it|When they like|Then both are moving fast.
What does the incoming runner shout?|Hand!|Goodbye!|Slow!|The other puts a hand back.
You drop the baton. Who may pick it up?|The one who dropped it|Anyone|The referee|Then carry on.
4 runners do 50 m each. How long is the race?|200 m|50 m|400 m|4 × 50 = 200
What wins a relay?|Smooth changeovers|The tallest runner|Luck only|Practise more than you race.`),
p('Jump far and high','Fast run, strong push.','kangaroo',`
is a jump in athletics|the long jump, the triple jump, the high jump|You run up to it.
helps you jump further|a fast run-up, a high knee, arms swinging up|You take off with more power.`,`
take-off = when you leave the ground
flight = when you are in the air
hop, step, jump = the triple jump
standing long jump = no run-up
Fosbury flop = go over the bar on your back`,`
Where is a long jump measured to?|The mark nearest to the board|Your nose|The furthest mark|So do not fall back!
Jumps: 1.32 m, 1.45 m, 1.40 m. Which one counts?|1.45 m|1.32 m|1.40 m|Your best one counts.
In the triple jump, which foot do you hop on to?|The same foot|The other foot|Both|Then step to the other foot.
How do you land safely?|Two feet, bent knees, fall forwards|One stiff leg|On your back|Reach out for more distance.`),
p('Throw for distance','Push, pull or fling.','flying-disc',null,`
push throw = like the shot put, from your neck
pull throw = like the javelin, over your shoulder
fling throw = like the discus, round your body
angle = about 40 degrees goes far
follow through = keep moving after you let go`,`
Which event is a push?|Shot put|Javelin|Discus|It starts at your neck.
Which event is a pull?|Javelin|Shot put|Hammer|Your arm comes over like a whip.
Which event is a fling?|Discus|Javelin|Shot put|You turn, then let go.
You throw too high. What happens?|It goes up, but not far|It goes further|It turns|Aim at the top of a tree.
Where does the power start?|In your legs|In your fingers|In your neck|Push from the ground up.`),
p('Cricket','Bat straight, bowl straight.','cricket-game',`
is a way to get a batter out|bowled, caught, run out, stumped|The batter must leave.
is a way to score|hit a four, hit a six, run between the wickets|It adds runs.`,`
wicket = three stumps and two bails
crease = the line where you are safe
bowler = sends the ball to the batter
over = six balls
wicketkeeper = stands behind the stumps
forward drive = step and hit the ball along the ground`,`
How many balls are in an over?|6|4|10|Then someone else bowls.
The ball rolls over the rope. How many runs?|4|6|1|It is 6 if it does not bounce first.
How should your bowling arm be?|Straight|Bent|Behind you|Brush your ear.
You hit three fours and two singles. How many runs?|14|5|12|12 + 2 = 14
How do you hold the bat?|Both hands near the top, V’s in line|One hand|At the bottom|Tap it by your back foot.`),
p('Rounders and fielding','Hit, run, stop, throw.','softball',`
is a fielding skill|a long barrier, an underarm flick, a high catch|It stops the other team.
is a batting skill|swing level, watch the ball on to the bat, aim for a gap|It wins you a rounder.`,`
rounder = score by running round four posts
long barrier = kneel sideways to stop the ball
backstop = stands behind the batter
no-ball = a bad throw by the bowler
half rounder = reach the second post on a hit, or fourth when you miss`,`
How many posts are there?|4|3|6|You run on the outside.
Where should the first throw often go?|To first post|To the bowler’s hat|Into the hedge|Stop the runner early.
A ball comes in the air. What do you do?|Get under it, hands ready, bring it to your chest|Turn away|Kick it|Call Mine!
Why do fielders move in as the bowler bowls?|They are ready on their toes|They are cold|To chat|You move faster if you are already moving.`),
p('Make up a game','Rules, space, kit, score.','light-bulb',null,`
objective = what you must do to win
boundary = the edge of the playing area
equipment = the things you play with
rule = what is and is not allowed
adapt = change to make it better
inclusive = everyone can join in`,`
Your game has a clear winner after 10 seconds. What do you do?|Make it harder or longer|Stop|Play it again the same|Move the target.
Half the players stand still. What do you change?|More balls or smaller teams|More rules|Less space|Keep everyone moving.
People argue about a rule. What do you do?|Make it clearer|Shout|Remove all rules|Write it down.
How do you teach the game?|Show it, then play slowly|Read ten pages|Say good luck|A demo is worth many words.
What must every game have?|Safe play|A trophy|A ball|Check the space first.`),
p('Olympic heroes','Ancient and modern.','trophy',null,`
Jesse Owens = won four golds in Berlin in 1936
Usain Bolt = the fastest man ever
Jessica Ennis-Hill = won the heptathlon in London
Simone Biles = has moves in gymnastics named after her
Tom Daley = won gold in diving and loves to knit
Mo Farah = won 5,000 m and 10,000 m twice`,`
What do the five rings stand for?|Five parts of the world|Five sports|Five kings|They are linked to show friendship.
How many events are in a heptathlon?|7|5|10|Hepta is Greek for seven.
Why did Jesse Owens’s wins matter so much?|He proved Hitler’s hateful ideas wrong|He was tall|It rained|He was a Black American in Nazi Germany.
Where is the flame lit?|Olympia in Greece|London|Rome|A mirror catches the Sun.
Which Games did London host?|1908, 1948 and 2012|2000|Only 2012|It was the first city to host three times.`),
p('Mind and body','Calm, brave and kind to yourself.','person-in-lotus-position',`
helps when you feel worried|breathe slowly, talk to someone, go for a walk|Your body and mind calm down.
helps you sleep well|no screens for an hour, a dark room, the same bedtime|Your brain gets ready to rest.`,`
yoga = slow shapes and calm breathing
mindfulness = notice what is happening right now
endorphins = chemicals that make you feel good
confidence = believing that you can
goal = something you aim for`,`
Why do you feel good after a run?|Your brain makes endorphins|You are lost|You are cold|Even a short walk helps.
How much sleep do you need at 8 or 9?|About 9 to 11 hours|5 hours|15 hours|You grow and learn as you sleep.
What is box breathing?|In 4, hold 4, out 4, hold 4|Breathing into a box|Holding your breath all day|Trace a square as you do it.
You say I can’t do it. What word could you add?|Yet|Never|Ever|It means you are still learning.`),
p('Lead and coach','Help someone else to shine.','megaphone',`
is what a good coach does|says one thing at a time, praises effort, shows how|The player can use it.
is what a poor coach does|shouts at mistakes, lists ten faults, never watches|The player gives up.`,`
demonstrate = show how to do it
feedback = what went well and what to change
praise = say what was good
officiate = act as referee
warm-up leader = gets everyone ready`,`
What is a good way to give feedback?|Two stars and a wish|Ten faults|Silence|Two good things and one to work on.
Your group is noisy. How do you get them to listen?|Use a stop signal and wait|Shout for ever|Walk off|Stand where all can see you.
A child finds it too hard. What do you do?|Make one part easier|Tell them off|Leave them|Build it up in steps.
As a referee, what must you be?|Fair to both sides|On your friend’s side|Loud|And quick to decide.`),
p('Active summer','Keep moving when school stops.','kite',`
can you do for free|play tag in the park, walk up a hill, dance in the kitchen|You need no special kit.
keeps you safe in the Sun|sun cream, a hat, shade at noon, plenty of water|It stops burns and headaches.`,`
SPF = how strong a sun cream is
shade = out of the direct Sun
heatstroke = when you get dangerously hot
route = the way you will go
club = a group that meets to play a sport`,`
When is the Sun strongest in the UK?|11 am to 3 pm|7 am|8 pm|Stay in the shade then.
How often do you put sun cream on again?|Every 2 hours|Once a week|Never|And after a swim.
What must fit well for a bike ride?|Your helmet|Your scarf|Your tie|Two fingers above your eyebrows.
You feel dizzy and hot. What do you do?|Go to the shade, drink, tell an adult|Run on|Put on a coat|Cool down fast.`),
p('Sports day skills','Plan it, run it, cheer for all.','sports-medal',`
is a track event|a sprint, a relay, a hurdles race|You run it.
is a field event|the long jump, the shot put, the javelin, the high jump|You jump or throw.`,`
heat = an early race to choose who goes to the final
final = the last race that decides the winner
lane = the strip of track you must stay in
false start = to go before the signal
photo finish = when a picture shows who won`,`
The starter says on your marks. What comes next?|Set|Stop|Home|Then go!
Times: 9.4 s, 9.1 s, 9.8 s. Who won?|9.1 s|9.8 s|9.4 s|In a race, the smallest time wins.
What do you do as you reach the line?|Run right through it|Slow down before it|Stop on it|Aim for a spot behind it.
How should you treat the last runner?|Cheer them home|Laugh|Go away|It takes courage to finish.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].pe.days=1;

COURSE[4].re=[
/* ---- autumn term ---- */
r('Belief and worldviews','How do people see the world?','globe-with-meridians',`
is a religion|Islam, Sikhism, Judaism, Christianity|People follow its teachings.
is a worldview with no god|humanism, atheism|People look to reason and kindness.`,`
belief = something you hold to be true
worldview = how you see the world and your place in it
atheist = someone who does not believe in a god
agnostic = someone who is not sure
respect = treat with care, even when you disagree`,`
Can two people of the same faith live it differently?|Yes|No|Only twins|Families and countries have their own ways.
What is a good way to start a question?|Can you tell me why...?|That is silly|You are wrong|It shows that you want to learn.
In the 2021 census, what did over a third of people in England and Wales say?|No religion|Hindu|Sikh|Just under half said Christian.
What should you do with a belief you do not share?|Listen and respect the person|Laugh|Ignore them|You do not have to agree.`),
r('Christianity: the big story','Creation, fall, promise, rescue.','latin-cross',null,`
Old Testament = the first part of the Bible
New Testament = the part about Jesus and the first Christians
Gospel = good news about Jesus
sin = turning away from God
salvation = being rescued by God
covenant = a serious promise between God and people`,`
How many Gospels are there?|4|1|12|Matthew, Mark, Luke and John.
Who ate the fruit in the garden of Eden?|Adam and Eve|Noah|Moses|Christians call this the Fall.
How many books are in most Bibles?|66|10|1|It is like a library.
Which language was most of the New Testament written in?|Greek|English|French|The Old Testament was mostly in Hebrew.
What do many Christians think the Fall explains?|Why the world is not perfect|Why apples are red|Why snakes hiss|People chose their own way.`),
r('The Trinity','One God in three persons.','dove',`
is a symbol for the Trinity|a shamrock, a triangle, three linked circles|It is three and yet one.
is a symbol for the Holy Spirit|a dove, a flame, wind|It cannot be drawn as a person.`,`
Trinity = God as Father, Son and Holy Spirit
Father = God who made the world
Son = Jesus
Holy Spirit = God with people now
baptism = being joined to the Church with water`,`
Who used a shamrock to teach the Trinity, the story says?|Saint Patrick|Saint George|King Alfred|He taught in Ireland.
What came down at the baptism of Jesus?|A dove|A lion|Snow|A voice said: this is my Son.
What words are used at a baptism?|In the name of the Father, the Son and the Holy Spirit|Good luck|Amen only|All three are named.
Water can be ice, water and steam. Why do some use this?|To show one thing in three forms|To teach cooking|To be funny|No picture is perfect.`),
r('Jesus calls his friends','Fishermen, a tax man and more.','fish',null,`
disciple = a follower who learns
apostle = one who is sent out
Peter = the fisherman who led the first Christians
Matthew = the tax collector
Zacchaeus = climbed a tree to see Jesus
fishers of people = what Jesus said they would be`,`
What job did Peter and Andrew have?|Fishermen|Soldiers|Kings|They left their nets.
Why were people cross that Jesus ate with Zacchaeus?|He was a tax man who cheated|He was too short|He was French|Jesus welcomed people others hated.
What did Zacchaeus do next?|Gave back four times what he took|Moved house|Hid|Meeting Jesus changed him.
How many apostles were there?|12|7|3|Judas was one of them.
What might it cost to follow someone?|You may have to give things up|Nothing ever|£5|Think of the nets.`),
r('Hindu dharma','Doing what is right for you.','diya-lamp',`
is part of a Hindu’s dharma|respect your parents, do not harm animals, tell the truth, help guests|It is the right way to live.
is a Hindu symbol|the lotus, Om, a diva lamp|You see it in a mandir.`,`
dharma = duty, the right way to live
karma = what you do comes back to you
ahimsa = do no harm
samsara = being born again and again
moksha = freedom from being born again
atman = the soul`,`
What is reincarnation?|The soul is born again in a new body|A flower|A dance|Good karma leads to a better life.
Why are many Hindus vegetarian?|Because of ahimsa|They dislike cooking|It is the law|They do not want to harm animals.
Who led India to freedom with no violence?|Gandhi|Alexander|Buddha|Ahimsa was his guide.
A lotus grows in mud but stays clean. What does it teach?|You can be good in a bad place|Mud is tasty|Flowers swim|It is a sign of purity.`),
r('Brahman and the Trimurti','One, seen in many ways.','hindu-temple',null,`
Brahman = the one God who is everywhere
Brahma = makes the world
Vishnu = looks after the world
Shiva = ends things so that they can begin again
avatar = a form a god takes on Earth
murti = a statue that helps people to pray`,`
Which god has an elephant’s head?|Ganesha|Vishnu|Rama|Hindus ask him for help at the start of new things.
Which two are avatars of Vishnu?|Rama and Krishna|Brahma and Shiva|Peter and Paul|He comes when the world needs help.
A boy puts salt in water in an old story. What does it teach?|God is everywhere but cannot be seen|Salt is bad|Drink less|You can taste it in every drop.
Do Hindus worship the statue itself?|No, it helps them to see God|Yes|Only on Sundays|It is like a photo of someone you love.
How many hands does Vishnu often have?|4|2|100|Each one holds something with a meaning.`),
r('Diwali: light and choices','Rama, Sita and the bridge of monkeys.','fireworks',`
do Hindus do at Diwali|make rangoli, light lamps, pray to Lakshmi, share sweets|They welcome good luck.
do Sikhs remember at that time|Guru Hargobind, 52 princes, the Golden Temple lit up|It is called Bandi Chhor Divas.`,`
Ramayana = the long poem about Rama and Sita
Lakshmi = the goddess of wealth and luck
exile = being sent away from home
Ravana = the demon king with ten heads
Hanuman = the monkey who leaped over the sea`,`
How long were Rama and Sita in exile?|14 years|14 days|1 year|Rama kept his father’s promise.
How did Guru Hargobind free 52 princes?|They held the tassels of his long cloak|He fought|He paid|The ruler said only those who could hold it may leave.
What do the lamps do for Rama and Sita?|Light their way home|Cook their food|Scare birds|It was a dark night.
Which big idea does Diwali share with Christmas and Hanukkah?|Light beats darkness|Snow is cold|Eat less|Many faiths use light as a sign.`),
r('Remembrance and peace','Never forget. Never again.','dove',null,`
Remembrance Day = 11 November
two-minute silence = a time to think
pacifist = someone who will not fight
reconcile = make friends again after a fight
Coventry Cathedral = has a cross of nails for peace
Sadako = folded paper cranes for peace`,`
Why the 11th hour of the 11th day of the 11th month?|The First World War stopped then|It is a lucky number|It is lunch time|That was in 1918.
What did Coventry do after it was bombed?|Said Father forgive and made friends with Germany|Bombed back|Moved away|The cross of nails is now in many lands.
How many cranes did Sadako want to fold?|1,000|10|100|An old story says you get a wish.
Can a person of faith be a soldier?|Some say yes, some say no|Never|Always|People think hard about it.
What can you do for peace at school?|Listen, share and say sorry|Win every argument|Hide|Peace begins with small acts.`),
r('Buddhism: Siddhartha’s journey','A prince who left his palace.','person-in-lotus-position',`
did Siddhartha see outside the palace|an old man, a sick man, a dead man, a holy man|These are the Four Sights.
did Siddhartha give up|silk clothes, his palace, his horse|He wanted to find the truth.`,`
Siddhartha Gautama = the prince who became the Buddha
Buddha = the one who woke up
enlightenment = seeing how things really are
Bodhi tree = the tree he sat under
meditation = making the mind still and clear`,`
Why did his father hide sad things from him?|He wanted him to be a great king|He was mean|It was a game|He was told the boy might become a holy man.
What is the Middle Way?|Not too much and not too little|A road in India|Half a cake|Neither rich living nor starving helped him.
Is the Buddha a god?|No, he was a man who found the truth|Yes|He was a tree|Buddhists follow his teaching.
Where was he born?|Lumbini, in what is now Nepal|London|Rome|It is a place of pilgrimage.`),
r('Buddhism: the Four Noble Truths','Why do we suffer, and what helps?','lotus',null,`
dukkha = life has pain and worry
craving = always wanting more
Eightfold Path = eight ways to live well
nirvana = freedom from wanting and pain
sangha = the group of Buddhists
karuna = kindness to all who suffer`,`
You get a toy and soon want a new one. What is this?|Craving|Nirvana|Karuna|The Buddha said it makes us unhappy.
What did a mother learn from the mustard seed story?|Everyone loses someone they love|Seeds are tasty|Shops are shut|No house had been free from death.
How many spokes does the Dharma wheel often have?|8|4|12|One for each part of the path.
Which is part of the Eightfold Path?|Right speech|Right shoes|Right time|Do not lie or be cruel.
What is a mandala?|A circle pattern, sometimes made of sand|A cake|A song|Monks sweep it away to show that nothing lasts.`),
r('Hanukkah and courage','Judah and the small jar of oil.','menorah',null,`
Antiochus = the king who banned Jewish worship
Judah the Maccabee = led the fight for freedom
Temple = the holiest place in Jerusalem
hanukkiah = the lamp with nine candles
shamash = the helper candle
miracle = something wonderful only God could do`,`
How long did the oil last?|8 days|1 day|40 days|It should have lasted for one.
How many candles are lit on the third night, with the helper?|4|3|9|Three and the shamash.
What was hard for Judah’s people?|They were told to give up their faith|They had no shoes|It was too hot|They would not bow to idols.
Where is the lamp often put?|In the window|Under the bed|In the fridge|To share the light with all.
Which letters are on a dreidel in most lands?|A great miracle happened there|A B C D|Happy birthday|Each letter starts a word in Hebrew.`),
r('Advent and Christmas: why did God come?','The word incarnation means made flesh.','star',`
is a title given to Jesus|Emmanuel, Prince of Peace, Light of the World, Messiah|Each one says who Christians think he is.
is a Christmas custom with no Bible story|a Christmas tree, crackers, mince pies, Father Christmas|People added it later.`,`
incarnation = God becoming a human being
Emmanuel = God with us
Messiah = the promised one
Magi = the wise men from the east
Advent = the four weeks of getting ready
Nativity = the story of the birth`,`
Which two Gospels tell of the birth?|Matthew and Luke|Mark and John|All four|One has shepherds, the other has wise men.
How many wise men does the Bible say there were?|It does not say|3|12|There were three gifts, so people guess three.
Why were shepherds a surprising choice?|They were poor and looked down on|They were kings|They were asleep|God’s news came first to ordinary people.
What does Christingle’s candle mean?|Jesus is the light of the world|Dinner is ready|It is dark|The orange is the world.`),
r('Giving and receiving','Is it better to give?','wrapped-gift',`
is a way of giving in a faith|zakat, a tithe, dana, sewa|Muslims, Christians, Buddhists and Sikhs each have a word.
is a gift that costs no money|time, a listening ear, a song, a hug|Anyone can give it.`,`
zakat = Muslims give 2.5% to the poor
tithe = giving a tenth
sewa = helping others for nothing
dana = giving freely in Buddhism and Hinduism
tzedakah = Jewish giving that is seen as fair, not just kind`,`
In a Bible story a poor widow gives two tiny coins. Why does Jesus praise her?|She gave all she had|She was rich|She gave the most money|It is not the amount that counts.
What is 10% of £50?|£5|£10|£50|A tithe is a tenth.
Should you tell everyone that you gave?|Many faiths say to give quietly|Yes, loudly|Only on TV|It is not to look good.
What did the real Saint Nicholas do?|Dropped gold through a window by night|Made toys|Drove a sleigh|He helped three poor girls.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
r('Islam: one God, Allah','There is no god but Allah, and Muhammad is his messenger.','mosque',`
is one of the 99 Names of Allah|the Merciful, the Creator, the Wise|It helps Muslims to know what God is like.
is something Muslims do not do|draw Allah, draw Muhammad, pray to statues|Nothing can be compared with God.`,`
tawhid = God is one
Shahadah = the Muslim statement of faith
prophet = a messenger from God
Jibril = the angel who spoke to Muhammad
Makkah = the city where Muhammad was born
surah = a chapter of the Qur’an`,`
Where was Muhammad when Jibril first came?|In a cave|In a shop|On a boat|He was told to read or recite.
What do Muslims say after the name of a prophet?|Peace be upon him|Well done|Hello|It shows respect.
Which language is the Qur’an recited in?|Arabic|English|Greek|Children all over the world learn it.
How many surahs are there?|114|10|66|The first is Al-Fatihah.`),
r('Prayer in Islam','Five times a day, facing Makkah.','mosque',null,`
salah = the five daily prayers
wudu = washing before prayer
qibla = the direction of Makkah
adhan = the call to prayer
Jumu’ah = the Friday midday prayer
minaret = the tall tower of a mosque`,`
What do you wash in wudu?|Hands, mouth, nose, face, arms and feet|Only your hair|Your shoes|It is a sign of a clean heart.
From the UK, which way is Makkah?|South-east|North|West|A niche in the wall shows it.
Who calls people to prayer?|The muezzin|The vicar|The rabbi|The first was Bilal, who had been a slave.
What does Islam mean?|Peace by giving yourself to God|Moon|Book|It comes from the same root as salaam.
Which part of the body touches the floor in sujud?|The forehead|The elbow|The back|It shows that God is great.`),
r('Ramadan and Eid ul-Fitr','Fasting makes the heart grow.','crescent-moon',`
may skip the fast|young children, people who are ill, travellers, women who are pregnant|God does not want harm.
is good to do in Ramadan|read the Qur’an, give to charity, be patient, share iftar|It is a month to grow close to God.`,`
sawm = fasting
iftar = the meal at sunset
suhoor = the meal before dawn
Eid ul-Fitr = the feast at the end
Laylat al-Qadr = the Night of Power
lunar = to do with the Moon`,`
Why does Ramadan move each year?|It follows the Moon|People vote|It follows football|It is about 11 days earlier.
What do many eat first at sunset?|Dates and water|Pizza|Chips|Muhammad did this.
What do people learn from being hungry?|How poor people feel|How to cook|To be cross|It makes them thankful and kind.
What do children often get at Eid?|Money and new clothes|Homework|A tree|And lots of food!`),
r('Sikhism: Guru Nanak','There is no Hindu, there is no Muslim.','handshake',null,`
Waheguru = the Sikh word for God
Guru = a teacher who brings light
Guru Granth Sahib = the holy book, treated as a living Guru
gurdwara = the Sikh place of worship
Ik Onkar = there is one God
Vaisakhi = the birthday of the Khalsa`,`
Where was Guru Nanak for three days?|In the river, with God|In a shop|Lost in a wood|He came back with a message.
Why did he choose Bhai Lalo’s dry bread over a rich man’s feast?|It was earned honestly|It was softer|He was full|In the story, the rich food dripped blood.
How do people show respect in a gurdwara?|Cover heads and take off shoes|Shout|Wear red|They sit lower than the holy book.
Which verse of Sikh life means honest work?|Kirat karo|Wudu|Dharma|The others are pray and share.
How many human Gurus were there?|10|1|5|The eleventh is the holy book.`),
r('The Khalsa','Saint and soldier.','crossed-swords',`
is one of the five Ks|kesh, kara, kirpan, kangha, kachera|A Khalsa Sikh wears it.
is what the first five offered|their heads, their trust, their courage|They stood up when nobody else would.`,`
Khalsa = the community of Sikhs who have taken Amrit
Panj Piare = the five beloved ones
Amrit = sugar water stirred with a sword
Guru Gobind Singh = the tenth Guru
Singh = lion, a name for men
Kaur = princess, a name for women`,`
What did the Guru ask for in 1699?|Who will give me their head?|Who is hungry?|Who can sing?|Five men came forward, one by one.
What does the kara stand for?|God has no start and no end|Money|Speed|It is a steel bracelet.
Why do all women take the name Kaur?|To show they are equal|To be rich|It is short|Names used to show your caste.
What happens at Vaisakhi in many UK cities?|A big parade with free food|Snowball fights|Silence|The flag is washed and changed.`),
r('Judaism: a covenant','A promise between God and a people.','synagogue',null,`
Torah = the first five books of the Bible
mezuzah = a small box with a prayer on the door
Shema = Hear, O Israel, the Lord is one
kosher = food that Jewish law allows
Star of David = the six-pointed star
mitzvah = a command or a good deed`,`
How many commandments are in the Torah in all?|613|10|100|The Ten are the best known.
Which food is not kosher?|Pork|Apples|Bread|Milk and meat are kept apart too.
Who was told to leave home and trust God?|Abraham|Goliath|Pharaoh|God promised him a great family.
What do you do when you pass a mezuzah?|Many people touch and kiss it|Knock|Ring it|It reminds them of God.
How is a Torah scroll read?|With a pointer, so nobody touches it|With gloves|On a screen|It is called a yad.`),
r('Passover: from slavery to freedom','Why is this night different?','bread',`
is on the Seder plate|a bone, an egg, bitter herbs, sweet paste, parsley|Each food tells part of the story.
is one of the ten plagues|frogs, locusts, darkness, blood in the river|Pharaoh still said no, until the last.`,`
Pesach = the Hebrew name for Passover
Seder = the special meal
matzah = flat bread with no yeast
Haggadah = the book that tells the story
Exodus = the way out of Egypt
charoset = sweet paste that looks like mortar`,`
Why is the bread flat?|There was no time for it to rise|They had no ovens|It is a joke|They left in a hurry.
Why eat bitter herbs?|To remember how hard slavery was|They are cheap|To stay awake|It may bring tears.
Who asks the four questions?|The youngest child|The oldest person|The rabbi|It keeps children part of the story.
What is hidden for children to find?|A piece of matzah|A coin only|An egg|It is called the afikomen.`),
r('Forgiveness','Hard to do, good to have.','hugging-face',null,`
forgive = let go of being cross with someone
repent = be sorry and change
Yom Kippur = the Jewish day to say sorry to God
confession = telling God what you did wrong
grudge = staying cross for a long time
reconcile = become friends again`,`
In the story of the lost son, what does the father do?|Runs to hug him|Shuts the door|Sends him back|He even throws a party.
Why was the older brother cross?|He had worked hard and got no party|He hated parties|He was hungry|Was it fair? People still ask.
How many times did Jesus say to forgive?|Seventy times seven|Once|Never|He meant: do not count.
Does forgiving mean it was OK?|No|Yes|Always|You can forgive and still say it was wrong.
Who forgave the men who kept him in prison for 27 years?|Nelson Mandela|King Herod|Ravana|He said hate is like drinking poison.`),
r('Holy Week','From palm branches to a cross.','herb',`
happened on Palm Sunday|Jesus rode a donkey, crowds waved branches, they shouted Hosanna|They welcomed him like a king.
happened on Maundy Thursday|he washed feet, he shared bread and wine, he prayed in a garden|It was the night before he died.`,`
Last Supper = the last meal with his friends
Judas = the one who gave him up for money
Pontius Pilate = the Roman who sentenced him
Maundy = comes from the word for command
crucifixion = death on a cross
Gethsemane = the garden where he prayed`,`
Why a donkey and not a war horse?|He came in peace|It was cheap|It was fast|A king of peace rides a donkey.
Why did Peter not want his feet washed?|It was a servant’s job|He was ticklish|They were clean|Jesus said: do this for each other.
What does the King give on Maundy Thursday?|Special coins|Eggs|Hats|One for each year of his age.
How many silver coins did Judas get?|30|3|100|He was sorry later.`),
r('Easter: what changed?','He is risen!','sunrise',null,`
Resurrection = Jesus coming back to life
Mary Magdalene = the first to see him
Emmaus = the road where two friends met him
Thomas = the one who wanted proof
Paschal candle = lit at Easter in church
Alleluia = praise God`,`
What was odd about the tomb?|The stone was moved and it was empty|It was full of gold|It was gone|The women ran to tell the others.
Who did Mary think Jesus was at first?|The gardener|A soldier|A ghost|Then he said her name.
What did Thomas ask for?|To touch the wounds|Money|A sign in the sky|We still say doubting Thomas.
What does Easter give Christians?|Hope that death is not the end|A day off only|Chocolate only|It is why Sunday is special.
Is the date of Easter the same each year?|No, it depends on the Moon|Yes|Only in Greece|It is between 22 March and 25 April.`),
r('Pilgrimage','A journey that changes you.','hiking-boot',`
is a place of pilgrimage|Makkah, Lourdes, Varanasi, Jerusalem, Bodh Gaya|People travel there for their faith.
is something a pilgrim may take|a stick, a shell, a prayer, good shoes|It is a long way.`,`
pilgrim = a person on a holy journey
Lourdes = a town in France where people pray to be healed
Varanasi = the Hindu city on the Ganges
Western Wall = the holiest place for Jewish prayer
Camino = the long walk to Santiago in Spain
Canterbury = where Thomas Becket was killed`,`
What do people put in cracks of the Western Wall?|Small notes with prayers|Coins|Sweets|They are never read.
Why do Hindus bathe in the Ganges?|To wash away sins|To learn to swim|To keep cool|The river is a goddess.
Which sign marks the Camino?|A shell|A star only|A boot|Its lines all meet at one point.
Can a person with no faith make a special journey?|Yes, to a grave or a place they love|No|Only by plane|It can still change you.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
r('Pentecost and the Church','Wind, fire and brave words.','fire',null,`
Pentecost = the birthday of the Church
Holy Spirit = came like wind and fire
Paul = was cruel to Christians, then became one
missionary = travels to share the faith
persecute = treat badly because of a belief
Ichthys = the secret fish sign`,`
What could the disciples suddenly do?|Speak in other languages|Fly|Swim|People from many lands heard them.
What happened to Paul on the road?|A bright light blinded him|He found gold|He fell asleep|He heard: why do you hurt me?
Why did Christians use a fish sign?|To know each other in secret|They sold fish|It was pretty|Romans might have killed them.
How long after Easter is Pentecost?|7 weeks|7 days|1 year|It is the fiftieth day.
How did letters help the Church?|Paul wrote to groups far away|They sold stamps|They were jokes|They are now in the Bible.`),
r('Different kinds of church','Same faith, different ways.','church',`
is often in a Catholic church|statues of Mary, incense, holy water, candles|It helps people to worship.
is often in a Quaker meeting|silence, chairs in a circle, no priest|People speak when they feel moved.
is often in a Pentecostal church|loud singing, clapping, a band|People let their joy out.`,`
denomination = one branch of Christianity
Catholic = follows the Pope
Church of England = its head is the King
Orthodox = uses icons and is common in Greece and Russia
Salvation Army = Christians in uniform who help the poor
font = holds water for baptism`,`
Who leads the Catholic Church?|The Pope|The King|The mayor|He lives in the Vatican.
Who is the top bishop in the Church of England?|The Archbishop of Canterbury|The Pope|The rabbi|Augustine was the first.
Why do some churches have a pool?|To baptise adults under the water|For fish|For fun|Baptists do this.
What do all these churches share?|Belief in Jesus|The same hats|The same songs|They read the same Bible.`),
r('Growing up in faith','Ceremonies that mark a new start.','party-popper',`
marks growing up|a Bar Mitzvah, confirmation, Amrit, the sacred thread|The young person takes on more.
welcomes a baby|baptism, aqiqah, a Hindu name day|A new life joins the family.`,`
Bar Mitzvah = a Jewish boy comes of age at 13
Bat Mitzvah = a Jewish girl comes of age at 12 or 13
confirmation = saying yes to Christian promises yourself
Upanayana = a Hindu boy gets a sacred thread
rite of passage = a ceremony for a new stage of life`,`
What does a boy do at his Bar Mitzvah?|Reads from the Torah|Rides a horse|Cuts a tree|He has practised for months.
Why is confirmation done when you are older?|You choose for yourself|You are taller|It costs less|Your godparents promised for you before.
What do three strands of the sacred thread remind him of?|Duties to God, parents and teachers|Three pets|Three wishes|He wears it for life.
What might a family with no faith hold?|A naming day|Nothing at all|A race|Humanists do this.`),
r('Weddings and promises','Rings, garlands, glass and steps.','ring',`
happens at a Hindu wedding|seven steps round a fire, red dress, garlands of flowers|Each step is a promise.
happens at a Jewish wedding|break a glass, stand under a canopy|Joy and sadness go together.
happens at a Sikh wedding|walk four times round the holy book|The hymns are called the Lavan.`,`
vow = a serious promise
chuppah = the canopy at a Jewish wedding
Nikah = the Muslim marriage contract
registrar = marries people with no religious service
mehndi = patterns of henna on the hands
commitment = sticking to a promise`,`
Why break a glass?|To remember that life has sad times too|It is old|By mistake|Then all shout Mazel tov!
What does the chuppah stand for?|The new home|Rain|A tent for camping|It is open to welcome guests.
Which words do Christians say?|For better, for worse|See you later|Three wishes|They promise until death.
Must a wedding be religious?|No|Yes|Only in June|You can marry in a town hall.`),
r('Life’s big questions: death','People have different hopes.','candle',null,`
heaven = being with God for ever
reincarnation = being born again
funeral = a time to say goodbye
grief = deep sadness when someone dies
cremation = burning the body
burial = putting the body in the ground
legacy = what you leave behind`,`
What do many humanists say?|We live on in memories and what we did|We become stars|We come back as cats|So make the most of this life.
What do Hindus believe about the soul?|It moves on to a new body|It stops|It sleeps in a tree|Like changing old clothes for new.
What do people often bring to a grave?|Flowers or stones|Pizza|Balloons only|Jewish people leave a small stone.
A friend’s gran has died. What can you do?|Say you are sorry and be with them|Tell a joke|Stay away|You do not need perfect words.
Is it all right to cry?|Yes|No|Only at night|It is part of loving someone.`),
r('Caring for the Earth','Whose world is it?','seedling',`
is a teaching about the Earth|Christians call people stewards, Muslims call people khalifahs, Hindus see the Earth as a mother|People should look after it.
is a green act|plant trees, eat less meat, fix a tap, walk to school|It does less harm.`,`
steward = looks after something for its owner
khalifah = Muslim word for a caretaker of the Earth
Tu B’Shevat = the Jewish new year for trees
Sukkot = a festival of living in huts at harvest
Chipko = women in India who hugged trees to save them
sustainable = can go on without harm`,`
How did villagers in India save their forest?|They hugged the trees|They hid the axes|They moved it|This began in the 1970s.
Why live in a hut at Sukkot?|To remember the desert and trust God|For fun only|The house is cold|You must see the stars through the roof.
A Hindu word means the world is one family. What does this teach?|Care for all life|Travel a lot|Have many children|We depend on each other.
Do you need a faith to care for the Earth?|No|Yes|Only in May|We all share it.`),
r('Rules and right choices','Ten Commandments, Five Precepts and the Golden Rule.','balance-scale',`
is one of the Ten Commandments|do not steal, respect your parents, do not kill, do not lie|God gave them to Moses.
is one of the Five Precepts|do not harm living things, do not take what is not given, keep a clear mind|Buddhists try to follow them.`,`
Golden Rule = treat others as you want to be treated
conscience = the voice inside that knows right from wrong
temptation = wanting to do wrong
precept = a rule for living
consequence = what happens because of what you did`,`
How many faiths have a kind of Golden Rule?|Nearly all|One|None|Humanists use it too.
You find £10 in the hall. Nobody saw. What does your conscience say?|Hand it in|Keep it|Spend it fast|It is not yours.
Is it ever right to break a rule?|Sometimes, to stop great harm|Always|Whenever I like|People argue about this.
Corrie ten Boom hid Jewish people from the Nazis. What did she do?|Broke the law to save lives|Stole|Ran away|Her faith told her it was right.`),
r('People who stood up','Faith in action.','raised-hand',null,`
Martin Luther King = dreamed that all would be equal
Desmond Tutu = a bishop who fought apartheid
Malala Yousafzai = spoke up for girls’ schools
Mother Teresa = cared for the dying in Kolkata
Harriet Tubman = led enslaved people to freedom
Khalsa Aid = Sikhs who bring food to disaster areas`,`
What was apartheid?|Laws that kept Black and white people apart|A festival|A food|It ended in South Africa in 1994.
How old was Malala when she won the Nobel Peace Prize?|17|47|70|She is the youngest winner.
What did Martin Luther King say no to?|Violence|Marches|Speeches|He learned from Gandhi and Jesus.
How many trips did Harriet Tubman make back to help others?|About 13|1|100|She was called Moses.
What do they all have in common?|They were brave for others|They were rich|They lived in London|Their beliefs gave them strength.`),
r('Art, music and faith','More than words can say.','framed-picture',`
is art used in Islam|calligraphy, star patterns, tiles, arches|It does not show God or people in a mosque.
is art used in Christianity|stained glass, icons, crosses, paintings of Mary|It tells the story.`,`
icon = a holy picture in Orthodox churches
hymn = a Christian song
kirtan = Sikh singing of holy words
bhajan = a Hindu song of love for God
cantor = leads singing in a synagogue
geometric = made from shapes`,`
Why are there star patterns in a mosque?|They go on without end, like God|They are easy|To count|Pictures of people are not used there.
Why is an icon called a window?|You look through it towards God|It is made of glass|It opens|It is painted with prayer.
Why were church windows like comics?|Most people could not read|They were funny|They were small|The pictures taught the Bible.
Can music feel holy to someone with no faith?|It can still move them|No|Only drums|Many people feel wonder.`),
r('Stories with a meaning','What is it really about?','open-book',null,`
parable = a story Jesus told to teach something
Jataka tale = a story of the Buddha’s past lives
moral = the lesson of a story
symbol = one thing that stands for another
sower = scattered seed on four kinds of ground
interpret = work out the meaning`,`
In the sower story, what are the seeds?|God’s words|Money|Birds|Some people listen and some do not.
In the sower story, what does the good soil mean?|People who listen and act|Rich people|Farmers|The seed grows strong there.
Three blind men touch an elephant and argue. What does it teach?|Each of us sees only part of the truth|Elephants bite|Do not touch|One felt a leg, one the trunk, one the tail.
The monkey king makes a bridge with his body. What does it teach?|A good leader gives himself for others|Monkeys are long|Build bridges|It is a Jataka tale.
Can one story have more than one meaning?|Yes|No|Only if it is long|Talk about it with a friend.`),
r('Living together in Britain','Many faiths, one street.','houses',`
helps people get on|visit each other, share a meal, learn each other’s festivals, stand up to bullies|You see how much you share.
pulls people apart|believe rumours, call names, never talk|Fear grows when we do not know each other.`,`
community = people who share a place or an interest
diversity = people of many kinds
tolerance = letting others live as they wish
prejudice = judging before you know someone
interfaith = between people of different faiths
stereotype = thinking all of one group are the same`,`
All goths are gloomy. What kind of thought is it?|A stereotype|A fact|A prayer|Get to know the person.
What is good about a street with many faiths?|You learn and share more|It is louder|Nothing|There are more festivals too!
You hear someone being teased about a headscarf. What do you do?|Support them and tell an adult|Join in|Look away|Everyone has a right to their belief.
Which law protects belief in the UK?|The Equality Act|The Offside Law|Newton’s Law|It was made in 2010.`),
r('My beliefs and values','What matters to me?','red-heart',null,`
value = something that matters a lot to you
honesty = telling the truth
courage = doing right when you are scared
gratitude = being thankful
wisdom = knowing what is good and true
hope = believing that things can get better`,`
Which is a value?|Fairness|A football|Tuesday|You cannot hold it, but it guides you.
Your friend asks what you believe. What is a good start?|I think..., because...|You are wrong|Nothing|A reason helps others to understand.
Can your beliefs change?|Yes, as you learn and grow|No|Only once|It is fine to say: I am not sure.
What did you find that many faiths share?|Kindness, light and hope|The same food|The same day off|They also have big differences.
What will you do with what you learned?|Be more open and kind|Forget it|Win arguments|Ask more questions.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].re.days=1;
}
