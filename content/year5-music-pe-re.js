/* YEAR 5 MUSIC, PE AND RELIGIOUS EDUCATION (ages 9 to 10), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',5), {wk:p,back:pb}=KIT.weeks('pe',5), {wk:r,back:rb}=KIT.weeks('re',5);
COURSE[5].music=[
/* ---- autumn term ---- */
m('Describe music like an expert','Pitch, pace, volume, texture, mood.','musical-notes',`
is about speed|allegro, andante, presto, adagio|This is the tempo.
is about volume|forte, piano, crescendo, diminuendo|These are the dynamics.`,`
timbre = the special sound of an instrument
texture = how many layers there are
tempo = how fast the beat goes
dynamics = how loud or soft
duration = how long a sound lasts
pitch = how high or low`,`
A flute and a trumpet play the same note. What is different?|The timbre|The pitch|The key|You can tell them apart with your eyes shut.
One singer, then a whole choir joins. What gets thicker?|The texture|The tempo|The rest|There are more layers.
Which is slowest?|Adagio|Allegro|Presto|Andante is at a walking pace.
How do you write very loud?|ff|pp|mf|ff stands for fortissimo.`),
m('Rhythm: quavers and semiquavers','Split the beat in two, then in four.','drum',`
lasts more than one beat|a semibreve, a minim|A semibreve is 4 beats and a minim is 2.
lasts less than one beat|a quaver, a semiquaver|They split up the beat.`,`
crotchet = one beat
quaver = half a beat
semiquaver = a quarter of a beat
rest = a silence that is counted
dot = makes a note half as long again
bar line = splits music into bars`,`
How many quavers fit in one crotchet?|2|4|1|½ + ½ = 1
How many semiquavers fit in one crotchet?|4|2|8|Say “co-ca co-la”.
How long is a dotted minim?|3 beats|2 beats|4 beats|2 + 1 = 3
What fills a 4/4 bar: a minim, a crotchet and...|one more crotchet|a minim|a semibreve|2 + 1 + 1 = 4`),
m('Syncopation: off the beat','Play in the gaps.','headphone',`
often uses syncopation|jazz, funk, reggae, samba|It makes you want to dance.
falls right on the beat|a march, a clock tick, a slow hymn|It is steady and even.`,`
syncopation = stress on the weak beats
offbeat = the “and” between the counts
groove = a rhythm that feels good
riff = a short tune that repeats
clave = a pattern that Latin music is built on
backbeat = a strong hit on 2 and 4`,`
Count 1 and 2 and. Which bits are off the beat?|The ands|The 1|The 2|Clap only on “and”.
Where does the snare drum hit in most pop songs?|On 2 and 4|On 1 and 3|Never|It is the backbeat.
How do you learn a hard rhythm?|Say it, clap it, then play it|Play it fast at once|Skip it|Start slowly.
What keeps you in time?|Feel the pulse in your foot|Shut your ears|Look at your shoes|The beat goes on under the rhythm.`),
m('Read the treble clef','Every Good Boy Deserves Football. FACE.','musical-score',`
sits on a line|the G, the lowest E, the middle B, the highest F|Every Good Boy Deserves Football.
sits in a space|the A, the C, the lowest F, the highest E|The spaces spell F, A, C, E.`,`
stave = five lines for notes
treble clef = the curly sign for high notes
ledger line = a small extra line
sharp = a half step higher
flat = a half step lower
octave = from one C to the next C`,`
Which note is on the bottom line?|E|F|C|Every Good Boy Deserves Football.
Which note is in the bottom space?|F|E|A|FACE starts here.
Where is middle C?|On a small line under the stave|On the top line|In the middle space|It has its own ledger line.
What does a sharp do to F?|Makes it a little higher|Makes it lower|Makes it louder|F sharp is the black key on its right.`),
m('Chords: three notes at once','Skip a note, skip a note.','musical-keyboard',`
is a chord with C in it|C E G, F A C, A C E|These are C, F and A minor.
is a chord with no C in it|G B D, E G B, D F A|These are G, E minor and D minor.`,`
chord = three or more notes together
triad = a chord of three notes
root = the note that names the chord
major = sounds bright
minor = sounds sad or serious
arpeggio = a chord played one note at a time`,`
C, ?, G. What is the missing note in C major?|E|D|F|Skip D and skip F.
Which three chords fit hundreds of songs in C?|C, F and G|C, D and E|A, B and C|They are chords 1, 4 and 5.
You move E down to E flat in C E G. How does it sound?|Sadder|Louder|Faster|It turns from major to minor.
How do you play an arpeggio?|One note after another|All at once|With your elbow|It ripples like water.`),
m('Four chords, many songs','C, G, A minor, F.','guitar',`
is a part of a pop song|verse, chorus, bridge, intro|They come in an order.
is a part played under the tune|bass line, drum beat, chords|It holds the song up.`,`
chord progression = chords in an order
bass line = the low part
verse = the tune is the same but the words change
chorus = the part that comes back
bridge = a new part near the end
hook = the bit that sticks in your head`,`
A song goes verse, chorus, verse, chorus, bridge, chorus. How many choruses?|3|2|1|Count each one.
Each chord lasts 4 beats. How long do 4 chords last?|16 beats|8 beats|4 beats|4 × 4 = 16
Why does the bridge sound new?|It has different chords or a new tune|It is quieter|It is about a river|It gives you a break before the last chorus.
Which note should the bass play with the chord of G?|G|C|E|The root is a safe choice.`),
m('Tudor music: Greensleeves','Lutes, viols and royal songs.','musical-notes',`
is a Tudor instrument|the lute, the viol, the virginals, the shawm|You might hear them at court.
came much later|the saxophone, the drum kit, the electric guitar|They were not known in Tudor days.`,`
lute = a pear-shaped instrument with strings
viol = played with a bow, held between the knees
virginals = a small keyboard with plucked strings
pavane = a slow and stately dance
galliard = a fast dance with leaps
madrigal = a song for a few voices with no instruments`,`
Did Henry VIII write Greensleeves?|Probably not|Yes, for sure|It is a pop song|It came after his time, but he did write other songs.
Which Tudor composer wrote a piece for 40 voices?|Thomas Tallis|Mozart|Elgar|It is called Spem in alium.
Which dance did Elizabeth I love for its jumps?|The galliard|The pavane|The waltz|She did it each morning to keep fit.
What does a cappella mean?|With no instruments|Very loud|In a chapel only|Just voices.`),
m('West African drumming','Call, answer, layers.','drum',`
is a West African instrument|the djembe, the kora, the balafon, the talking drum|They are played in Mali, Senegal and Ghana.
is from another part of the world|the sitar, the bagpipes, the koto|These are from India, Scotland and Japan.`,`
djembe = a drum shaped like a goblet
kora = a harp-lute with 21 strings
balafon = wooden bars with gourds below
griot = a musician who keeps a people’s history
polyrhythm = two or more rhythms at once
master drummer = leads the group`,`
Where do you hit a djembe for a deep sound?|In the middle|On the rim|On the side|This is called the bass.
What does the talking drum copy?|The ups and downs of speech|A lion|Rain|You squeeze the strings to change the pitch.
One part plays 3 while the other plays 2. What is it?|A polyrhythm|A scale|A rest|They meet again on the first beat.
How does the group know when to stop?|The leader plays a signal|A bell from school|They get tired|Listen as you play.`),
m('Holst: The Planets','Mars marches in fives.','ringed-planet',`
is a movement in The Planets|Mars, Venus, Jupiter, Neptune|There are seven of them.
was left out of The Planets|Earth, Pluto|Pluto was not found until 1930.`,`
Gustav Holst = an English composer and a teacher
suite = a set of pieces that belong together
movement = one part of a long piece
Mars = the Bringer of War
Venus = the Bringer of Peace
Jupiter = the Bringer of Jollity`,`
How many beats are in each bar of Mars?|5|4|3|It feels uneasy because it is odd.
How do the violins make a scary click in Mars?|They hit the strings with the wood of the bow|They shout|They stamp|It is called col legno.
How does Neptune end?|A hidden choir fades away|With a bang|With a joke|A door is closed slowly.
Which tune from Jupiter became a hymn?|I Vow to Thee, My Country|Jingle Bells|Let It Be|It comes in the middle.`),
m('Compose for a planet','Pick a mood, a scale and a beat.','rocket',`
suits an icy, empty planet|long high notes, a slow beat, quiet chimes|Leave lots of space.
suits a stormy planet|low drum rolls, sudden loud hits, fast notes|Fill it with energy.`,`
motif = a tiny musical idea
drone = one long low note
graphic score = music drawn in shapes
sequence = a tune repeated higher or lower
contrast = make the next part different
coda = a short ending`,`
Your tune is C D E. You play D E F next. What is this?|A sequence|A chord|A rest|It is the same shape, one step up.
How do you make a motif last?|Repeat it and change it a little|Play it once|Shout it|Try it slower or backwards.
How do you write down a sound that slides up?|A line that goes up|A square|The number 4|Add a key so others can read it.
How do you make a good ending?|Fade away or stop with one strong hit|Just give up|Start again|Plan it.`),
m('Rock and roll','1950s: guitars, pianos and jumping feet.','guitar',`
was a star of rock and roll|Chuck Berry, Little Richard, Elvis Presley, Sister Rosetta Tharpe|They took blues and gospel and made it fast.
is a sound of rock and roll|a walking bass, a backbeat, an electric guitar|It makes you move.`,`
walking bass = one note on each beat, going up and down
twelve-bar blues = a pattern of 12 bars and three chords
hand jive = a dance with claps and fists
Sister Rosetta Tharpe = a gospel star with an electric guitar
jukebox = you pay and it plays a record
Rock Around the Clock = a huge hit by Bill Haley in 1955`,`
In C, which chords does the twelve-bar blues use?|C, F and G|C, D and E|A, B and C|Chords 1, 4 and 5.
What did Chuck Berry do on stage?|The duck walk|The moon walk|The robot|He hopped on one leg as he played.
Where did rock and roll come from?|Black American blues, gospel and R&B|Opera|France|Many of its makers were not given fair credit.
Why were teenagers so keen on it?|It was their own music at last|Their teachers told them to|It was slow|Before that, they liked what their parents liked.`),
m('Christmas around the world','Silent Night, samba and steel pans.','christmas-tree',`
is an old carol|Silent Night, O Come All Ye Faithful, The Holly and the Ivy|It was sung over 100 years ago.
is a newer Christmas song|Last Christmas, All I Want for Christmas Is You, Merry Xmas Everybody|You hear it in the shops.`,`
carol = a joyful song for a festival
descant = a high tune above the main one
verse = part of a song with new words
parang = Christmas music in Trinidad
harmony = notes that go well together
unison = all sing the same tune`,`
Where was Silent Night first sung?|In Austria, in 1818|In London|In Peru|It was sung with a guitar.
What does a descant do?|Floats above the tune|Growls below it|Replaces it|Often it comes in the last verse.
What did soldiers do on Christmas Eve in 1914?|Sang carols across the lines|Went home|Had a race|Both sides knew Silent Night.
How do you sing a long line?|Breathe low and let it out slowly|Breathe on each word|Hold your nose|Plan your breaths.`),
m('Perform with confidence','Stand tall, breathe, look up.','microphone',`
helps a performance|a slow breath, eye contact, a clear start, going on after a slip|You look sure of yourself.
hurts a performance|a mumble, giggling, looking at your feet, stopping to say sorry|The listeners feel it too.`,`
rehearse = practise before a show
ensemble = a group who play together
conductor = keeps everyone in time
cue = the sign to start
solo = one person alone
balance = no part is too loud`,`
You play a wrong note. What do you do?|Keep going|Stop and start again|Run off|Most people will not notice.
What does an upbeat from the conductor mean?|Get ready, breathe, now start|Stop|Sit down|It comes just before beat 1.
The tune cannot be heard. What must the others do?|Play more quietly|Play louder|Stop for ever|Listen for the balance.
What is a good way to calm your nerves?|Breathe out slowly|Hold your breath|Run about|Your heart slows down.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
m('Major and minor scales','Tone, tone, semitone...','musical-score',`
sounds major|a birthday song, a bright fanfare|It is happy and open.
sounds minor|a spooky theme, a sad farewell song|It is dark or serious.`,`
scale = notes in order, step by step
tone = two half steps
semitone = the smallest step on a piano
key = the home of a piece of music
tonic = the home note
major scale = goes tone, tone, semitone, tone, tone, tone, semitone`,`
How many different notes are in a major scale?|7|5|12|The eighth is the first again.
Which scale has no black keys?|C major|D major|G major|C D E F G A B C.
G major has one sharp. Which note is it?|F sharp|C sharp|B sharp|It keeps the pattern right.
How many semitones are in an octave?|12|8|7|Count all the black and white keys.`),
m('Ternary form and rondo','A B A. A B A C A.','repeat-button',`
is a plan for a whole piece|rondo, ternary form, theme and variations, binary form|It tells you the order of the parts.
is a way to play notes|staccato, legato, a slur, an accent|It is about how each note sounds.`,`
form = the plan of a piece
binary = two parts, A and B
ternary = three parts, A B A
rondo = A keeps coming back
theme and variations = one tune changed many times
da capo = go back to the start`,`
What comes next: A B A C ...?|A|B|D|In a rondo, A comes back.
Twinkle Twinkle has a middle that differs. What form is it?|Ternary|Rondo|Binary|The start comes back at the end.
How could you vary a tune?|Change the rhythm, speed or key|Change the title|Change your shoes|Your ear should still know it.
What does D.C. mean at the end of a piece?|Go back to the start|Play louder|Stop for good|It stands for da capo.`),
m('Beethoven','Da da da DUM!','ear',`
is by Beethoven|Für Elise, Ode to Joy, the Moonlight Sonata, the Fifth Symphony|He wrote them in Vienna.
is by Mozart|The Magic Flute, A Little Night Music, the Turkish March|He came just before Beethoven.`,`
Ludwig van Beethoven = a German composer who went deaf
symphony = a long piece for orchestra
sonata = a piece for one or two players
motif = a tiny idea that is used again and again
Ode to Joy = the tune at the end of his Ninth Symphony
Romantic = music full of strong feelings`,`
How many notes are in the famous motif of the Fifth?|4|10|2|Three short and one long.
How did he write music when he was deaf?|He heard it in his head|He stopped|He used a phone|He also felt the piano shake.
What happened at the end of his Ninth Symphony?|He had to be turned round to see the clapping|Everyone left|It rained|He could not hear it.
Where is Ode to Joy used today?|As the anthem of Europe|In a car park|Nowhere|It is about all people as one family.`),
m('Clara Schumann and women who composed','Their names were often left out.','woman',`
was a composer|Clara Schumann, Fanny Mendelssohn, Florence Price, Hildegard of Bingen|They wrote music we still play.
is a kind of piece they wrote|a song, a piano trio, a symphony, a chant|They could write for anyone.`,`
Clara Schumann = a star pianist who also composed
Fanny Mendelssohn = wrote over 450 pieces
Florence Price = a Black American who wrote symphonies
Hildegard of Bingen = a nun who wrote chants 900 years ago
Ethel Smyth = wrote the March of the Women
chant = one tune sung with no beat`,`
Why did Fanny put her brother’s name on some songs?|Women were not meant to publish|She forgot hers|It was a game|Queen Victoria’s favourite song by Felix was really by Fanny.
Where did Ethel Smyth conduct with a toothbrush?|In prison|At sea|In a zoo|She was there for the right to vote.
Where was a box of Florence Price’s lost music found in 2009?|In an old empty house|On the Moon|In a shop|Now orchestras play it again.
Which bank note once showed Clara Schumann?|A German one|A British one|None|It was the 100 mark note.`),
m('Hip hop and sampling','Take a sound and make it new.','microphone',`
is a part of hip hop|rapping, DJing, break dance, graffiti|It began in New York in the 1970s.
is a job in the studio|record, mix, loop, add an effect|It is done at a desk or a laptop.`,`
sample = a small bit of another recording
loop = a bit that repeats
beatboxing = drum sounds with your mouth
flow = how the words ride the beat
bpm = beats per minute
producer = makes the track`,`
Where did hip hop begin?|The Bronx in New York|London|Tokyo|At a party in 1973.
A beat is 90 bpm. How many beats in 2 minutes?|180|90|45|90 × 2 = 180
Which beatbox sound is the kick drum?|B|T|K|B, T, K, T.
You want to use a sample in a track you sell. What do you need?|Permission|A hat|Nothing|The first artist should be paid.`),
m('Indian music: raga and tala','A scale for the morning, a scale for the rain.','musical-notes',`
is played in Indian music|the sitar, the tabla, the tanpura, the bansuri|You may hear them all together.
is a job in the group|play a tune, keep the rhythm, hold a drone|Each has its own part.`,`
raga = a set of notes with a mood and a time
tala = a cycle of beats
sitar = a long instrument with strings
tabla = a pair of small drums
tanpura = plays the drone
bansuri = a bamboo flute`,`
Teental has 16 beats in groups of 4. How many groups?|4|8|16|16 ÷ 4 = 4
How do listeners keep the tala?|Clap and wave with their hands|Stamp hard|Whistle|A wave marks the empty beat.
Is Indian classical music written out in full?|No, players improvise|Yes, every note|It is on a phone|They learn the raga and make it up from there.
Who taught a Beatle to play the sitar?|Ravi Shankar|Elvis|Holst|George Harrison was his student.`),
m('Improvise','Make it up as you go. There are no wrong notes, only next notes.','saxophone',`
helps you improvise|use just three notes, copy a friend, leave gaps, repeat a good bit|Keep it simple.
makes it harder|try all 12 notes at once, never stop, do not listen|It turns into noise.`,`
improvise = make up music on the spot
scat = sing with made-up sounds
Ella Fitzgerald = the queen of scat
Louis Armstrong = a jazz trumpet star
swing = long-short, long-short
break = the band stops and one plays on`,`
Which notes work well over the chord C E G?|C, E, G and D|Only F sharp|None|Notes of the chord are safe.
You play a note that sounds bad. What do you do?|Slide to the one next to it|Stop|Cry|It will sound as if you meant it.
What happens in question and answer?|One plays a short bit, the other replies|You do a quiz|All play at once|End the answer on the home note.
What did Ella do when she forgot the words of Mack the Knife?|Made up new ones|Left|Sat down|She won a Grammy for it.`),
m('Reggae','One love, and the beat is upside down.','sun',`
is true of reggae|chords on the off beat, a heavy bass line, an easy pace|You feel it in your knees.
is true of a march|chords on the beat, a steady left right, brass and drums|You can walk to it.`,`
reggae = music from Jamaica
Bob Marley = took reggae round the world
ska = a faster style that came first
dub = reggae with echo and no singer
offbeat = the beat in between
Rastafari = a faith that many reggae stars follow`,`
Which beat is missing in one drop reggae?|Beat 1|Beat 3|Beat 4|The drum drops the first beat.
How did reggae come to the UK?|With people from the Caribbean after 1948|By bird|From Spain|Birmingham and London had many bands.
What are many reggae songs about?|Peace, love and fairness|Trains|Snow|Get Up, Stand Up is about rights.
Which part should you hear most?|The bass|The triangle|The violin|Turn the bass up.`),
m('Easter music and Handel','Hallelujah!','bell',`
is by Handel|Messiah, Water Music, Music for the Royal Fireworks|He lived in London.
is by Bach|the St Matthew Passion, the Brandenburg Concertos|He lived in Germany.`,`
George Frideric Handel = moved from Germany to London
oratorio = a story sung with no acting
chorus = a piece for a choir
aria = a song for one voice
Baroque = music from about 1600 to 1750
Water Music = first played on boats on the Thames`,`
How long did Handel take to write Messiah?|About 24 days|10 years|One hour|It has over 250 pages.
What do people often do in the Hallelujah Chorus?|Stand up|Leave|Sleep|It is said that the King once did.
Which charity did Messiah help?|A home for babies with no parents|A zoo|A gym|It was the Foundling Hospital.
How does a choir make a piece build up?|More parts join and it gets louder|All go home|They sing slower|Listen for the trumpets and drums.`),
m('Record and mix your song','Layer by layer.','headphone',`
is an effect|echo, reverb, fade out, pitch shift|It changes a sound.
is a kind of track|vocals, drums, bass, strings|Each has its own line on the screen.`,`
multitrack = record parts one at a time
mix = set how loud each part is
reverb = sounds like a big room
pan = move the sound left or right
quantise = pull notes on to the beat
master = the final finished copy`,`
Which part do most people record first?|The beat|The echo|The clapping at the end|The rest can follow it.
The singer sounds lost. What do you do?|Turn other parts down|Turn all up|Delete the voice|Make space for the words.
How do you stop the hum in the room?|Shut the door and turn off fans|Sing louder|Open a window|Then record a test.
What does fade out mean?|It gets quieter until it stops|It gets faster|It gets higher|Lots of songs from the 1980s do.`),
m('Musical stories: Carnival of the Animals','Which animal can you hear?','swan',`
is in Carnival of the Animals|The Swan, The Elephant, The Aquarium, Fossils|There are 14 pieces.
is an animal in Peter and the Wolf|the duck, the cat, the bird|Each has its own instrument.`,`
Camille Saint-Saëns = a French composer
programme music = music that tells a story
double bass = plays the elephant
cello = plays the swan
xylophone = plays the bones in Fossils
glissando = a fast slide over the notes`,`
Why did he not let it be played while he lived?|He feared people would not take him seriously|It was lost|He hated it|He let only The Swan out.
What is the joke in Tortoises?|It is the can-can, very slowly|They bark|It has no notes|It is meant to be a fast dance.
Which people are in the zoo?|Pianists|Dentists|Teachers|They play dull scales!
How would you write music for a mouse?|High, quick and quiet|Low and slow|Loud and long|Match its size and steps.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
m('Victorian music hall and parlour songs','Sing along at the piano.','musical-keyboard',`
was a way Victorians heard music|a brass band in the park, a piano at home, a music hall, a barrel organ|There was no radio.
came after the Victorians|a radio, a CD, a phone|You needed players in the room before that.`,`
music hall = a theatre with songs and jokes
brass band = often from a mine or a mill
barrel organ = played by turning a handle
phonograph = Edison’s machine for recording sound
Gilbert and Sullivan = wrote funny operas
sheet music = printed notes you could buy`,`
What was the first thing recorded on the phonograph?|Mary had a little lamb|God Save the Queen|A bark|Edison said it in 1877.
Which song asks for an answer from Daisy?|A bicycle made for two|Yesterday|Greensleeves|It is from 1892.
Why did mill owners pay for bands?|It kept workers happy and proud|They could not sing|It was the law|Black Dyke Band is still famous.
Who wrote The Pirates of Penzance?|Gilbert and Sullivan|Lennon and McCartney|Holst|It is full of very fast songs.`),
m('Work songs and spirituals','Songs that helped people go on.','raised-hand',`
helped people work in time|a rowing song, a railway song, a field song|All pull on the same beat.
is a spiritual|Swing Low, Sweet Chariot, Wade in the Water, This Little Light of Mine|Enslaved Africans in America made them.`,`
spiritual = a song of faith from enslaved people
call and response = one sings, all answer
code song = a song with a hidden message
gospel = joyful church music that came later
Fisk Jubilee Singers = took spirituals round the world
hardship = a very difficult time`,`
What may Wade in the Water have told people?|Walk in the river so dogs cannot smell you|Go for a swim|It will rain|Some songs may have held hidden help.
Why did the Fisk Jubilee Singers tour?|To save their college|For a holiday|To buy boats|They sang for Queen Victoria in 1873.
How should we treat these songs?|With respect for the people who made them|As a joke|As a race|Learn the story first.
Why sing while you work?|It keeps time and lifts you up|It is a rule|It is faster to eat|Hard work feels shorter.`),
m('Dvořák: From the New World','A homesick tune on the cor anglais.','statue-of-liberty',`
is an instrument with a double reed|the oboe, the cor anglais, the bassoon|Two bits of cane shake together.
is an instrument with one reed or none|the clarinet, the flute|A clarinet has one, a flute has none.`,`
Antonín Dvořák = a Czech composer who went to America
New World Symphony = his Ninth, from 1893
cor anglais = a deeper oboe
largo = very slow and broad
homesick = missing your home
Harry Burleigh = sang spirituals to Dvořák`,`
Which advert made the slow tune famous in the UK?|Hovis bread|A car|A bank|A boy pushes his bike up a hill.
What did Dvořák love besides music?|Trains|Boats|Cheese|He went to the station to see them.
Where did an astronaut take a recording of it?|To the Moon|To Mars|To the sea bed|It was on Apollo 11.
What did he say American music should build on?|Spirituals and Native American songs|German waltzes|Nothing|He listened to the people.`),
m('Dance music through time','Waltz, Charleston, disco, house.','mirror-ball',`
has three beats in a bar|a waltz, a minuet|ONE two three.
has four beats in a bar|disco, house, the Charleston|It is one two three four.`,`
waltz = turns round the room in threes
Charleston = kicks and swings from the 1920s
disco = four beats on the bass drum
house = dance music that began in Chicago
minuet = a neat dance from old France
Johann Strauss = the Waltz King`,`
Which river is in a famous waltz?|The Blue Danube|The Thames|The Nile|It is by Strauss.
Disco is often 120 bpm. How long is one beat?|Half a second|2 seconds|1 minute|60 ÷ 120 = 0.5
Which beat is strong in a waltz?|The first|The second|The third|Step long, short, short.
Why did some people think the waltz was shocking?|Couples held each other close|It was too slow|It was silent|That was new around 1800.`),
m('Musical theatre: stage a song','Sing it, act it, move it.','performing-arts',`
is a musical|Matilda, Oliver!, Hamilton, The Lion King|The story is told in song.
is an opera|Carmen, The Magic Flute|Nearly all of it is sung.`,`
solo = one voice
duet = two voices
chorus line = the group who sing and dance
libretto = the words of the show
choreographer = makes up the dances
character = who you pretend to be`,`
Which musical asks “Please, sir, I want some more”?|Oliver!|Cats|Annie|It is from the book by Charles Dickens.
Who wrote the songs for Matilda?|Tim Minchin|Mozart|Roald Dahl|Dahl wrote the book.
Why does a character start to sing?|The feeling is too big for talk|They forgot the words|It is quieter|That is what musicals do.
How do you make the words clear?|Move your lips and hit the ends of words|Whisper|Look down|The back row must hear you.`),
m('Voices: soprano, alto, tenor, bass','Four parts make a choir.','microphone',`
is a high voice|soprano, treble|It goes above the rest.
is a low voice|bass, baritone|It goes below the rest.`,`
soprano = the highest voice of women
alto = a lower voice of women
tenor = a high voice of men
bass = the lowest voice
round = the same tune with staggered starts
harmony = notes that sound good together`,`
What does SATB stand for?|Soprano, alto, tenor, bass|Sing all the best|Soft and too big|You see it on choir music.
How do you hold your part in harmony?|Listen to your own line and the rest|Sing louder than all|Block your ears for ever|Stand next to a strong voice first.
Three groups sing a round 4 beats apart. When does group 3 start?|8 beats after group 1|4 beats after group 1|At once|4 + 4 = 8
What makes a voice deep?|Longer, thicker vocal cords|A deep hole|A cold|They shake more slowly.`),
m('Music for games and apps','It must loop and never get dull.','video-game',`
is a sound effect|a coin ping, a jump, a door creak, a laser|It lasts a moment.
is background music|a calm village tune, a boss battle theme, a menu loop|It plays under the game.`,`
chiptune = music made from simple computer sounds
loop = goes round with no gap
sound effect = a short noise for an action
theme = a tune for a person or place
ambient = soft music in the background
Koji Kondo = wrote the Mario music`,`
How do you make a loop smooth?|The end leads back to the start|A big bang at the end|A long rest|Listen to the join.
The player is low on time. What should the music do?|Speed up|Slow down|Stop|You feel the rush.
What sound suits a mistake?|A low, falling note|A high, rising one|Clapping|Rising feels like winning.
How many sounds could early games play at once?|Only about 3 to 5|1,000|None|So the tunes had to be good.`),
m('Celebrations: carnival and steel pan','Notting Hill, Trinidad, Rio.','party-popper',`
is played at a Caribbean carnival|calypso, soca, steel pan|It is music for the street.
is played at a Rio carnival|surdo, tamborim, agogo bells|These are samba instruments.`,`
steel pan = made from an oil drum
calypso = songs with news and jokes
soca = faster, for dancing
surdo = the big bass drum in samba
Notting Hill Carnival = every August in London
Claudia Jones = helped to start carnival in Britain`,`
Where was the steel pan invented?|Trinidad|Jamaica|Brazil|In the 1930s and 1940s.
Why did people make drums from oil cans?|Their own drums had been banned|They had no trees|It was for cooking|They found a way.
How does a pan make different notes?|Each dent is a different size|You press a button|You sing|Small dents are high.
Who is the leader of a samba band?|The mestre, with a whistle|The mayor|The dancer|The whistle gives the signals.`),
m('Music and feelings','What do you play when you are sad?','red-heart',`
may calm you|a slow beat, soft strings, a low hum, long notes|Your breathing slows down.
may give you energy|a fast beat, loud drums, a big chorus|Your feet want to move.`,`
mood = the feeling of a piece
playlist = a list of songs
lullaby = a song to help a baby sleep
music therapy = music to help people feel better
tension = the feeling that something will happen
release = the tension goes away`,`
What can music do for people with memory loss?|Bring back old memories|Nothing|Make them forget|Old songs stay for a long time.
How do film makers build tension?|A note that repeats faster and faster|A lullaby|Silence at all times|Think of the shark in Jaws.
Do we all feel the same about one song?|No, it depends on our life|Yes|Only at 9 o’clock|A song may remind you of a person.
What is a good playlist for homework?|Calm music with no words|Loud rap|A quiz show|Words can get in the way of reading.`),
m('Elgar and British music','A riddle in a tune.','violin',`
is by Elgar|Nimrod, Pomp and Circumstance, the Cello Concerto|He came from near Worcester.
is by Vaughan Williams|The Lark Ascending, Fantasia on Greensleeves|He walked the lanes and wrote down folk songs.`,`
Edward Elgar = wrote the Enigma Variations
enigma = a riddle
concerto = a piece for a star player and an orchestra
Ralph Vaughan Williams = loved old folk tunes
the Proms = summer concerts in the Royal Albert Hall
Jacqueline du Pré = made Elgar’s Cello Concerto famous`,`
Who are the Enigma Variations about?|Elgar’s friends|Kings|Planets|One is about a bulldog that fell in a river!
What does the violin copy in The Lark Ascending?|A bird that sings as it climbs|A train|Rain|It is often voted the UK’s favourite piece.
Which tune do people sing on the Last Night of the Proms?|Land of Hope and Glory|Frère Jacques|Für Elise|The tune is by Elgar.
In a concerto, who plays the hardest part?|The soloist|The conductor|The drums|They stand at the front.`),
m('Write a song: words first','Say it, tap it, tune it.','pencil',`
makes good lyrics|a true feeling, a picture in the mind, a line that repeats, a rhyme that fits|People will sing it back.
makes weak lyrics|a rhyme that makes no sense, too many words, nothing to say|Cut it down.`,`
lyrics = the words of a song
syllable = a beat in a word
rhyme scheme = the pattern of rhymes
melody = the tune
title = often the hook line
metaphor = says one thing is another`,`
How many syllables are in “I can see the sunrise”?|6|5|7|I-can-see-the-sun-rise.
Lines end: day, light, play, night. What is the pattern?|ABAB|AABB|ABBA|Day and play, light and night.
Where should the hook go?|In the chorus|In the last word only|Nowhere|It comes back each time.
The words do not fit the beat. What do you do?|Swap a long word for a short one|Sing faster than you can|Stop|Say it out loud and tap.`),
m('Write a song: tune, chords, show','Four chords and one good idea.','guitar',`
is something to check before a show|the first note, who starts, the speed, how it ends|Agree on it all.
is something to add when the song works|a clap, a harmony, a solo, a quiet verse|It keeps people listening.`,`
arrangement = who plays what and when
intro = the start before the singing
outro = the end after the singing
key change = move the song up near the end
lead singer = sings the tune
backing vocals = sing behind the lead`,`
The tune is too high to sing. What do you do?|Move it to a lower key|Shout|Leave it out|It is called transposing.
How do you make the last chorus feel big?|Add more voices|Take away the drums|Whisper|Texture grows.
Which tune is easiest to remember?|One with small steps and one leap|One with huge jumps|One with no repeats|Repeat it, then change it.
Your friends give you a tip. What do you do?|Try it and see|Get cross|Ignore it|You can always go back.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].music.days=1;

COURSE[5].pe=[
/* ---- autumn term ---- */
p('Plan your own warm up','Raise, mobilise, stretch, get ready.','person-running',`
raises your pulse|a light jog, star jumps, side steps, skipping|Do this first.
gets joints moving|arm circles, hip circles, ankle rolls|Do this next.`,`
pulse raiser = makes your heart beat faster
mobilise = move your joints round
dynamic stretch = a stretch while you move
static stretch = a stretch you hold still
cool down = slow down bit by bit
heart rate = beats in a minute`,`
When are long, still stretches best?|After sport|Before a sprint|In your sleep|Moving stretches are best before.
You count 20 beats in 10 seconds. What is your heart rate?|120|200|20|20 × 6 = 120
Which warm up suits a goalkeeper?|Side steps, dives and catches|Only sit-ups|A long read|Copy what the sport needs.
Why do we cool down?|To bring the heart rate down slowly|To get cold|To win|You may feel less dizzy.`),
p('Invasion games: find space','Move, look, call.','soccer-ball',`
makes space|run wide, change pace, a fake move, move after you pass|It pulls defenders away.
closes down space|stay between player and goal, press fast, mark tight|It stops an attack.`,`
invasion game = you go into the other team’s half
width = use the sides of the pitch
depth = have players in front and behind
overload = more attackers than defenders
marking = stay close to a player
transition = switch between attack and defence`,`
Three attackers, two defenders. Who should have a free player?|The attackers|The defenders|Nobody|It is an overload.
What do you do as soon as you pass?|Move into space|Stand still|Clap|Give and go.
All players run to the ball. What is wrong?|There is no width|It is too fair|There are too many balls|Spread out like a fan.
Your team loses the ball. What comes first?|Get back or press at once|Argue|Rest|This is the transition.`),
p('Football: pass, turn, shoot','Head up, eyes on the gap.','soccer-ball',`
is a way to turn with the ball|a Cruyff turn, a drag back, a step over|It leaves a defender behind.
is a way to pass|a side foot pass, a chip, a through ball|It moves the ball to a friend.`,`
through ball = a pass into space behind the defence
Cruyff turn = pretend to kick, then drag it behind you
volley = kick it before it lands
instep = the laces part of the boot
side foot = the inside of your foot
Lionesses = the England women’s team`,`
Where does your standing foot go for a pass?|Beside the ball, pointing at the target|Far behind|On the ball|It steers the pass.
How do you keep a shot low?|Get your knee and body over the ball|Lean back|Shut your eyes|If you lean back it flies up.
When did the Lionesses first win the Euros?|2022|1966|1999|They won again in 2025.
Which part of the goal is hardest to save?|The corners|The middle|The keeper’s hands|Aim low and wide.`),
p('Tag rugby: draw and pass','Make the defender choose you.','rugby-football',`
is allowed in tag rugby|a pass to the side, a pass back, running with the ball, taking a tag|Keep it safe and fair.
is not allowed in tag rugby|a forward pass, a push, guarding your tags|You lose the ball.`,`
draw and pass = pull a defender to you, then pass
switch = run across and swap sides
loop = pass, then run round to get it back
offside = in front of the ball
line speed = the defence moves up together
try line = where you score`,`
When do you pass to beat one defender?|Just before they reach you|As soon as you get it|After the tag|Then they cannot get to your friend.
How should your hands be to catch?|Up, like a target|Down by your side|Behind you|Show where you want it.
Why do defenders stay in a line?|So there are no gaps|To look neat|To rest|Move up together.
How do you make a pass spin?|Roll your fingers over it|Kick it|Throw it flat|It flies further and straighter.`),
p('Netball: positions and marking','Seven players, seven jobs.','basketball',`
may shoot|goal shooter, goal attack|Only these two may score.
stops the other team|goal keeper, goal defence, wing defence|They play at the back.`,`
centre = may go in all thirds but not the circles
pivot = turn on one foot
contact = touching a player, not allowed
obstruction = too close when they have the ball
interception = catch the other team’s pass
centre pass = starts each game`,`
How far must you be from the player with the ball?|0.9 m|5 m|0.1 m|About one big step.
How long may you hold the ball?|3 seconds|10 seconds|1 minute|So look before you catch.
You land on your left foot. Which one can move?|The right|The left|Neither|The landing foot stays down.
Which position links defence and attack all over the court?|Centre|Goal keeper|Goal shooter|They run the most.`),
p('Basketball: dribble and drive','Fingers, not palms.','basketball',`
is legal in basketball|dribble with one hand, pivot, a bounce pass, a lay-up|Play on.
breaks a rule in basketball|walk with the ball, dribble with two hands, dribble, stop, then dribble again|The other team gets it.`,`
lay-up = a shot on the run close to the hoop
travelling = moving with no dribble
double dribble = stop, then start again
rebound = catch the ball after a missed shot
crossover = swap the ball from hand to hand
free throw = a shot no one may block`,`
Where do your eyes go when you dribble?|Up|On the ball|At your shoes|Then you see your team.
What does BEEF help you with?|Shooting|Lunch|Running|Balance, Eyes, Elbow, Follow through.
How many points is a shot from beyond the arc?|3|2|1|A free throw is 1.
How high should the bounce be near a defender?|Low, below the waist|Above your head|As high as you can|It is harder to steal.`),
p('Handball','Three steps, then pass or shoot.','raised-hand',`
is true in handball|three steps with the ball, seven players a team, throw to score|It is fast.
is false in handball|kick the ball, hold it for a minute, stand in the goal area to shoot|Only the keeper may be in there.`,`
jump shot = leap, then throw at the top
goal area = only the keeper may stand in it
three steps = the most you may take
shoulder pass = a strong one-handed throw
wing = the player at the side
fast break = a quick attack after you win the ball`,`
How many steps may you take with the ball?|3|5|10|Then dribble, pass or shoot.
Why shoot at the top of the jump?|You can see over the defenders|It looks good|You are heavier|You have more time too.
What do you do with your other arm?|Point at the target|Hold your ear|Pocket it|It helps you balance.
Where is handball very popular?|Germany, Denmark and France|Only the UK|The South Pole|It has been in the Olympics for many years.`),
p('Hockey: pass, tackle, score','Keep it flat, keep it low.','field-hockey',`
is a hockey skill|a push pass, an Indian dribble, a block tackle, a slap hit|Use the flat side.
is unsafe in hockey|a swing above the shoulder, kick the ball, lean on a player|Someone could be hurt.`,`
push pass = the stick stays on the ball
Indian dribble = roll the stick over and back
block tackle = put the stick flat like a wall
reverse stick = use the other side
short corner = a set attack near the goal
D = you must be in here to score`,`
Which hand turns the stick in an Indian dribble?|The left, at the top|The right|Both|The right hand just guides.
From where may you score?|Inside the D|Any place|Behind the goal|It is the half circle.
How low should you get to tackle?|Very low, with bent knees|Stand up tall|On your tummy|Put your knuckles near the ground.
When did Great Britain’s women first win Olympic hockey gold?|2016|1908|2024|It was in Rio.`),
p('Gymnastics: counterbalance','You lean, I lean, we hold.','person-cartwheeling',`
is a counterbalance|leaning in, back to back, palms pushed together|You push on each other.
is a counter-tension|leaning out, holding wrists, pulling apart|You pull on each other.`,`
counterbalance = partners push to stay up
counter-tension = partners pull to stay up
base = the person who holds the weight
symmetrical = both sides the same
canon = one after the other
unison = at the same time`,`
What happens if one of you lets go?|You both fall|Nothing|You float|You need each other.
Where is it safe to put weight on a base’s back?|On the hips or shoulders|In the middle of the back|On the neck|Never on the spine.
How do you come out of a balance?|Slowly and together|Jump off|Let go|Talk before you move.
How long should you hold a balance?|3 seconds|1 minute|Half a second|Then the judges can see it.`),
p('Gymnastics: flight and vault','Run, jump, land, freeze.','person-cartwheeling',`
is a shape in the air|straddle, tuck, pike, star|Hold it at the top.
is part of a good landing|bent knees, arms out, feet apart, a straight back|Then freeze.`,`
take-off = when you leave the ground
flight = the time in the air
springboard = helps you go higher
straddle = legs wide and straight
pike = body folded, legs straight
squat on = land on the box with bent knees`,`
How do you hit the springboard?|Two feet together|One foot|On your heels|Push down hard.
What makes you go higher?|A strong arm swing|A slow run|Looking down|Swing them up as you push.
Who is allowed to go when a friend is on the mat?|Nobody|Anyone|The tallest|Wait until it is clear.
Who won Britain’s first gymnastics floor gold in 2016?|Max Whitlock|Mo Farah|Tom Daley|He won the pommel horse too.`),
p('Dance: Tudor steps','Bow, step, hop, turn.','crown',`
is a slow Tudor step|a bow, a pavane walk, a palm turn|It is proud and calm.
is a fast Tudor step|a galliard kick, a hop, a leap|It shows off.`,`
pavane = a slow walking dance in pairs
galliard = a dance of kicks and leaps
choreograph = make up a dance
formation = the shape the group makes
motif = a move that comes back
posture = how you hold yourself`,`
How did rich Tudors stand when they danced?|Tall, with the head up|Bent over|On one knee|Ruffs made it hard to look down!
Galliard counts are 1 2 3 4 (and) 5. What is on the and?|A leap|A nap|A clap|Then land on 5.
How do you make a line dance look sharp?|All face and move the same way|All choose a way|All look down|Count out loud.
How do you show a king’s power in dance?|Big, slow, strong moves|Tiny quick ones|Shaking|The rest move round him.`),
p('Fitness: test and train','Know your score, then beat it.','flexed-biceps',`
tests your endurance|a bleep test, a 12-minute run|How long can you go?
tests your strength or power|a standing long jump, a hand grip, press-ups in 30 seconds|How hard can you push?`,`
endurance = keep going for a long time
strength = how much force you have
agility = change direction fast
flexibility = how far your joints move
speed = how fast you go
rest day = when muscles grow back stronger`,`
Which test measures flexibility?|Sit and reach|A sprint|A ball throw|Reach past your toes.
Who should you try to beat?|Your own last score|Your best friend|The teacher|This is called a personal best.
How much should you be active each day?|About 60 minutes|5 minutes|6 hours|It can be split up.
Scores: 21, 24, 27. How much better each time?|3|6|21|24 − 21 = 3`),
p('Fair play and being a referee','Watch, whistle, signal, explain.','balance-scale',`
is what a good referee does|stay calm, be fair to both teams, give clear signals, know the rules|Both teams trust them.
is what a good player does|shake hands, accept the call, help someone up, be honest|It is more than winning.`,`
referee = makes sure rules are kept
advantage = let play go on if it helps the team that was fouled
VAR = video help for the referee
yellow card = a warning
red card = you must leave
sportsmanship = being fair and kind`,`
You know the ball touched you last. What do you do?|Say so|Keep quiet|Blame a friend|Honest players are respected.
Both teams shout for the ball. What does the referee do?|Say what they saw|Pick the loudest|Leave|Decide fast and be clear.
A friend is cross with the referee. What do you say?|Let it go, play on|Shout too|Walk off|Next time it may go our way.
What does playing advantage mean?|No whistle, as the fouled team is doing well|You get a goal|Extra time|Stopping play would hurt them.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
p('Your heart, lungs and blood','A pump, two sponges and lots of pipes.','anatomical-heart',`
happens when you run|your heart beats faster, you breathe harder, you sweat, your face goes red|Muscles need more oxygen.
happens when you rest|your heart slows, you breathe gently, you cool down|Muscles need less.`,`
oxygen = the gas your muscles need
aerobic = with oxygen, long and steady
anaerobic = without enough oxygen, short and fast
artery = takes blood away from the heart
vein = brings blood back
recovery rate = how fast your heart slows down`,`
Which one is aerobic?|A 5 km run|A 60 m sprint|One big jump|You can keep it up.
Who has a lower heart rate at rest?|A trained runner|A person who never moves|They are the same|A strong heart pumps more each time.
Why do you sweat?|To cool down|To get wet|To grow|It takes heat away as it dries.
Your pulse goes from 150 to 100 in 1 minute. By how much did it fall?|50|100|250|The more it falls, the fitter you are.`),
p('Swimming: strokes and starts','Long body, strong kick.','person-swimming',`
is done on your front|front crawl, breaststroke, butterfly|Your face goes in the water.
is done on your back|backstroke, sculling on your back|You look at the ceiling.`,`
streamlined = long and thin so water slips past
glide = float along after a push
tumble turn = a somersault at the wall
bilateral = breathe on both sides
tread water = stay up in one place
length = from one end to the other`,`
How far should you be able to swim by the end of Year 6?|25 metres|5 metres|1 mile|You must show it with no help.
A pool is 25 m. How many lengths make 200 m?|8|4|10|200 ÷ 25 = 8
Where does the kick start in front crawl?|At the hips|At the knees|At the toes|Keep legs long and loose.
How do you breathe in front crawl?|Turn your head to the side|Lift it up high|Hold it all the way|One ear stays in the water.`),
p('Water safety and rescue','Reach, throw, do not go.','ring-buoy',`
is right if you see someone in trouble|shout for help, call 999, throw a float, lie down and reach with a pole|You stay safe too.
is wrong if you see someone in trouble|jump in after them, swim out, run away and say nothing|Then two people need help.`,`
float to live = lie back until you can breathe calmly
cold water shock = makes you gasp
rip current = pulls you out to sea
lifeguard = watches over swimmers
HELP position = hug your knees to stay warm
red and yellow flags = swim between these`,`
You fall into cold water. What do you do first?|Float on your back|Swim hard|Take off your shoes|The shock passes in about a minute.
You are in a rip current. What do you do?|Swim along the beach, then in|Swim straight against it|Dive down|It is only a narrow strip.
What does a red flag mean?|Do not go in|Good for a swim|Ice cream|It is too dangerous.
At the seaside, who do you ask for on 999?|The coastguard|The police|The vet|They send the lifeboat.`),
p('Badminton','Racket up, move your feet.','badminton',`
is a badminton shot|a clear, a drop shot, a smash, a net shot|Mix them up.
is a tennis shot|an ace, a forehand off the bounce, a lob after a bounce|In badminton it must not bounce.`,`
shuttlecock = has feathers or plastic at one end
clear = high and to the back
drop shot = falls just over the net
smash = hard and steep
rally = hit after hit with no miss
ready position = knees bent, racket up`,`
How do you hit a high serve?|Swing from low to high|Hit down|Push flat|It must be below the waist.
Your rival is at the back. Which shot do you play?|A drop shot|A high clear|Nothing|Make them run.
Where do you go after each shot?|Back to the middle|To the net post|Off the court|From there you can reach all corners.
A game goes to 21 points. The score is 18 to 15. How many more does the leader need?|3|6|4|21 − 18 = 3`),
p('Table tennis','Small ball, quick hands.','ping-pong',`
is a kind of spin|topspin, backspin, side spin|It changes how the ball bounces.
is a table tennis rule|serve on your side first, let it bounce once, no volleys|Know them before you play.`,`
topspin = brush up and over, so it dips
backspin = brush under, so it slows
serve = the shot that starts the point
forehand = palm faces the ball
backhand = back of the hand faces the ball
let = play it again`,`
How many points win a game?|11|21|5|You must lead by 2.
It is 10 to 10. What score could win?|12 to 10|11 to 10|10 to 12 for the loser|You need to be two ahead.
How often do you swap the serve?|Every 2 points|Every 10 points|Never|At 10 to 10 it is every point.
How do you stand?|Close to the table on your toes|On your heels|Sitting|Then you can move fast.`),
p('Dance: space and machines','Slow float, sharp jerk.','rocket',`
is a move for zero gravity|slow lift, soft roll, drifting arms|There is no weight.
is a move for a robot|sharp turn, straight arms, a sudden stop|It is stiff and exact.`,`
dynamics = the energy of a move
levels = high, middle and low
isolation = move just one part of the body
slow motion = each move takes a long time
mirror = copy like a mirror
stimulus = what gives you the idea`,`
How do you make eight dancers look like one machine?|Each has a move that sets off the next|All stand still|All sing|It is cause and effect.
How do you show a rocket at lift-off?|Start low and shaking, then rise|Lie down|Turn round|Build up the energy.
Why use canon?|One idea ripples through the group|It is loud|It saves time|Think of falling dominoes.
What do you do in slow motion?|Keep your muscles tight|Go floppy|Stop breathing|It takes control.`),
p('Orienteering: map, compass, choice','The straight line is not always the fastest.','compass',`
is brown on an O-map|a hill, a contour line, a gully|Brown shows the shape of the land.
is blue on an O-map|a pond, a stream, a marsh|Blue shows water.`,`
contour line = joins places of the same height
control = the flag you must find
set the map = turn it to match the ground
thumbing = keep your thumb where you are
handrail = a path or wall you follow
attack point = an easy place near the control`,`
The contour lines are very close. What is the hill like?|Steep|Flat|Wet|Far apart means gentle.
The map scale is 1:5,000. How far is 1 cm?|50 m|5 m|500 m|5,000 cm = 50 m
Path round is 300 m, wood is 150 m but thick. Which is best?|The path may be faster|Always the wood|Neither|Think about the ground.
You are lost. What do you do?|Stop, set the map and go back to the last place you knew|Run|Throw the map away|Do not guess.`),
p('Circus skills and coordination','Drop it? Pick it up. Try again.','circus-tent',`
is a circus skill|juggling, plate spinning, diabolo, tightrope|It needs lots of tries.
helps you learn a new skill|break it into steps, go slowly, short daily practice|Your brain builds a path.`,`
coordination = hands, eyes and feet work together
peripheral vision = what you see at the sides
cascade = the basic three-ball juggle
diabolo = spins on a string
muscle memory = you can do it without thinking
focus = give it all your attention`,`
What do you start juggling with?|One ball, then two, then three|Five clubs|Fire|Slow scarves are good too.
How high do you throw?|To about eye level|To the roof|To your knees|The same each time.
Where do you look on a balance beam?|At a point in front of you|At your toes|Behind|It keeps you steady.
You drop it 30 times. What does that mean?|You are learning|You are bad at it|Stop|Every juggler has done that.`),
p('Yoga, stretch and calm','Breathe in for four, out for six.','person-in-lotus-position',`
is a balance pose|tree, eagle, warrior three|You stand on one leg.
is a floor pose|cobra, child’s pose, bridge, butterfly|You are close to the mat.`,`
yoga = an old practice from India
core = the muscles round your middle
breath control = slow and steady breathing
hamstring = the muscle at the back of your thigh
tension = tight muscles
relax = let go`,`
Which one stretches your back upward?|Cobra|Tree|A squat|Lie on your front and lift your chest.
Why is a long breath out calming?|It slows your heart|It is loud|It makes you hungry|Try it before a test.
A stretch hurts sharply. What do you do?|Stop and ease off|Push harder|Bounce|A gentle pull is fine, pain is not.
How do you balance in tree pose?|Press the foot into the leg above or below the knee|On the knee|Shut your eyes and hop|Never press on the joint.`),
p('Eat, drink, sleep, move','Fuel for sport.','banana',`
gives long-lasting energy|porridge, wholemeal bread, brown rice, beans|It is let out slowly.
gives a short burst|sweets, fizzy drinks, energy gels|Then you feel tired.`,`
carbohydrate = gives energy
protein = builds and mends muscle
hydrated = with enough water
electrolytes = salts you lose in sweat
sleep = when your body repairs itself
balanced diet = a bit of all the food groups`,`
How much sleep do children aged 9 and 10 need?|9 to 12 hours|5 hours|15 hours|Growth happens as you sleep.
When should you eat a big meal before a match?|About 3 hours before|1 minute before|During it|Then your tummy is not full.
What is a good snack after sport?|Milk and a banana|Crisps|Nothing|It has protein, water and energy.
How do you know you need a drink?|You have dark yellow wee or a headache|You are laughing|Your hair is long|Drink before you feel thirsty.`),
p('Outdoor team building','Listen first, then lead.','handshake',`
helps a team|hear all ideas, share jobs, praise, try again|You all win.
hurts a team|one person bosses, blaming, giving up, leaving someone out|You all lose.`,`
trust = you know they will not let you fall
strategy = your plan
communication = say it and hear it
blindfold = covers your eyes for a trust walk
debrief = talk about it when it is over
role = your job in the group`,`
You guide a friend who cannot see. What do you say?|Two small steps, then turn left|Go there|Watch out!|Be exact and calm.
The plan fails twice. What next?|Stop and change the plan|Do the same again|Blame someone|Ask what you learned.
A quiet child has an idea. What do you do?|Ask them to share it|Talk over them|Laugh|The best idea may come from anyone.
What do you ask in a debrief?|What went well and what would we change?|Who was worst?|Is it lunch?|It helps next time.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
p('Sprint: start, drive, lift','Low to high.','person-running',`
helps you sprint fast|high knees, arms from hip to lip, up on your toes, a strong push|All that force goes forward.
slows you down|arms across your chest, looking round, slowing before the line|It wastes speed.`,`
on your marks = get into place
set = lift your hips and keep still
drive phase = the first steps, leaning forward
stride length = how long each step is
false start = you go too soon
personal best = your fastest time yet`,`
Which start is lowest?|A crouch start|A standing start|A rolling start|It helps you push off hard.
Where do you stop running?|After the line|Before the line|On the line|Dip your chest at the line.
You run 100 m in 20 s. What is your speed?|5 m each second|20 m each second|2 m each second|100 ÷ 20 = 5
Who holds the men’s 100 m record of 9.58 s?|Usain Bolt|Mo Farah|Jesse Owens|He set it in 2009.`),
p('Middle distance and pacing','Do not go off too fast.','stopwatch',`
is a sprint|60 m, 100 m, 200 m|It is flat out.
is a middle or long distance|800 m, 1,500 m, 5,000 m|You must pace it.`,`
pace = how fast you go over a distance
split = the time for one part
negative split = run the second half faster
kick = speed up at the end
stitch = a pain in your side
lap = once round the track`,`
A track is 400 m. How many laps is 800 m?|2|4|8|800 ÷ 400 = 2
Laps: 90 s, 100 s, 110 s. What went wrong?|They began too fast|They were too slow at first|Nothing|Each lap got slower.
You get a stitch. What do you do?|Slow down and breathe deeply|Sprint|Hold your breath|It should pass.
Which two did Kelly Holmes win at the 2004 Olympics?|800 m and 1,500 m|100 m and 200 m|High jump and shot|She was 34.`),
p('Relay: the changeover','Do not look back.','person-running',`
is part of a good changeover|start to run early, a clear shout, a flat steady hand, pass at full speed|The baton never slows.
loses time in a relay|stop and wait, look back, drop the baton, pass too late|Races are lost here.`,`
baton = the stick you pass
changeover zone = you must pass in here
check mark = when they reach it, you go
upsweep = the baton comes up into the hand
downsweep = the baton comes down into the hand
anchor = the last runner`,`
What do you do if you drop the baton?|Pick it up yourself and go on|Leave it|Start again|The one who dropped it gets it.
Runner 1 holds it in the right hand. Which hand does runner 2 use?|The left|The right|Both|It saves crossing over.
Times are 16, 15, 17 and 14 s. What is the total?|62 s|60 s|52 s|16 + 15 + 17 + 14 = 62
Where do you often put the fastest runner?|Last|Third|It never matters|They can chase or hold the lead.`),
p('Jumps: long, triple, high','Speed in, height out.','frog',`
is a phase of the triple jump|hop, step, jump|They go in this order.
helps the long jump|a fast run up, a strong last step, legs thrown forward|You fly further.`,`
hop = land on the same foot
step = land on the other foot
take-off board = you must not go past it
scissors jump = kick one leg over, then the other
run up = builds your speed
Fosbury flop = go over backwards`,`
Where is a long jump measured to?|The mark closest to the board|The furthest mark|Your head|So do not fall back.
Hop 2.1 m, step 1.8 m, jump 2.6 m. What is the total?|6.5 m|5.5 m|6.05 m|2.1 + 1.8 + 2.6 = 6.5
Which British man holds the triple jump world record, 18.29 m?|Jonathan Edwards|Greg Rutherford|Linford Christie|He set it in 1995.
What angle is best for a long jump?|Not too steep, about 20 degrees|90 degrees|0 degrees|You keep your speed.`),
p('Throws: push, pull, sling','Low to high, back to front.','person-lifting-weights',`
is a pull throw|javelin, a ball throw|Your hand comes from behind your head.
is a push throw|shot put, a chest pass|Your hand starts at your neck or chest.
is a sling throw|discus, hammer, a hoop throw|You swing it round.`,`
javelin = a long spear
shot = a heavy metal ball
discus = a flat round plate
release angle = how steep it leaves your hand
transfer of weight = move from back foot to front foot
foul = stepping over the line`,`
Which angle throws the furthest, more or less?|A bit under 45 degrees|90 degrees|5 degrees|Not too high, not too flat.
Where is the shot at the start?|Tucked into your neck|Behind your back|At your knee|Dirty fingers, clean palm.
When do you pick up the javelins?|When all have thrown and the teacher says so|As soon as yours lands|Any time|Walk, never run.
Where does the power come from?|Your legs and hips|Only your wrist|Your hair|It passes up through the body.`),
p('Cricket: bat, bowl, field','Watch it on to the bat.','cricket-game',`
is a cricket shot|a drive, a pull, a cut, a sweep|Pick one for each ball.
is a way to be out|bowled, caught, run out, stumped|Then the next batter comes in.`,`
crease = the line you must get to
wicket = three stumps with two bails
over = six balls
maiden = an over with no runs
spin = the ball turns when it bounces
wicket keeper = stands behind the stumps`,`
How many balls are in 4 overs?|24|20|4|4 × 6 = 24
The ball rolls over the rope. How many runs?|4|6|1|It is 6 if it does not bounce.
How do you stop a ball on the ground?|Long barrier with your knee down|Kick it|With one foot|If you miss, your leg stops it.
You need 30 runs from 5 overs. How many each over?|6|5|25|30 ÷ 5 = 6`),
p('Rounders and softball tactics','Look for the gap.','baseball',`
is a batting tactic|hit into a gap, hit low, run early, aim away from the best fielder|Score more.
is a fielding tactic|back up a friend, throw ahead of the runner, stand deep for a big hitter|Save more.`,`
backstop = stands behind the batter
no ball = a bad bowl
stumped = the post is touched before you arrive
deep field = far from the batter
backing up = cover behind a friend
half rounder = get to second post`,`
Which post does backstop throw to most?|First|Fourth|None|It stops the runner early.
A runner is between posts 2 and 3. Where do you throw?|To post 3|To post 2|To the bowler|Throw ahead of them.
How should you catch a high ball?|Two hands, watch it in, pull it to your chest|One hand up|Eyes shut|Give with the ball.
You hit 3 rounders and 4 halves. What is your score?|5|7|3½|3 + 2 = 5`),
p('Tennis: rally and win the point','Racket back early.','tennis',`
is hit before a bounce|a volley, a smash|You are close to the net.
is hit after one bounce|a forehand drive, a backhand drive|You are near the baseline.`,`
baseline = the back line
volley = hit it before it bounces
deuce = 40 to 40
advantage = one point after deuce
lob = high over their head
slice = cut under the ball`,`
What comes after 30?|40|45|50|Love, 15, 30, 40.
Your rival comes to the net. What do you play?|A lob or a shot past them|A soft shot to them|Nothing|Use the space they left.
How many games win a set?|6, with a lead of 2|3|10|At 6 to 6 there is a tie-break.
Which British man won Wimbledon in 2013 and 2016?|Andy Murray|Tim Henman|Roger Federer|It had been 77 years.`),
p('Ultimate frisbee','No referee: you call your own fouls.','flying-disc',`
is true of ultimate|no running with the disc, catch it in the end zone, mixed teams|It is fast and fair.
is a frisbee throw|backhand, forehand flick, hammer|Snap your wrist.`,`
spirit of the game = play fair and respect all
backhand = throw across your body
flick = a forehand throw with two fingers
end zone = where you score
pivot foot = stays on the ground
stall count = ten seconds to throw`,`
What do you do when you catch the disc?|Stop and pivot|Run on|Sit|You cannot run with it.
Who makes the calls?|The players|A robot|The crowd|You must be honest.
How do you make it fly flat?|Snap your wrist and let go level|Throw it like a ball|Lift the edge|Spin keeps it steady.
How long may you hold the disc?|10 seconds|1 minute|3 seconds|The marker counts out loud.`),
p('Para sport','See what people can do.','wheelchair-symbol',`
is a Paralympic sport|boccia, goalball, wheelchair rugby, sitting volleyball|Each has its own rules.
is a rule or tool that makes sport fair|a guide runner, a ball with a bell, classes, a racing wheelchair|It lets skill decide.`,`
goalball = for players who cannot see, with a bell in the ball
boccia = roll balls close to the jack
classification = puts athletes in fair groups
guide runner = runs beside a blind athlete
Tanni Grey-Thompson = won 11 Paralympic golds
Sarah Storey = Britain’s most successful Paralympian`,`
Why does the crowd stay quiet in goalball?|So players can hear the bell|It is dull|They are asleep|Then they cheer when a goal goes in.
Where did the Paralympics begin?|Stoke Mandeville in England|Athens|Tokyo|In 1948, for injured soldiers.
How can you make tag fair for a friend who uses a wheelchair?|Ask them, then change the space or rules|Leave them out|Let them win|They know best.
How does a blind long jumper know where to go?|A caller claps and shouts|They guess|They follow a rope|Then it goes silent for the jump.`),
p('Coach a friend','Praise, one tip, praise.','megaphone',`
is a good coaching tip|bend your knees more, look at the target, start your swing earlier|It is clear and short.
is a poor coaching tip|be better, that was rubbish, just do it|They still do not know how.`,`
demonstrate = show how it is done
feedback = tell them what you saw
teaching point = one key thing to do
progression = a bit harder each time
STEP = Space, Task, Equipment, People
observe = watch closely`,`
How many tips at once?|One|Six|None|Too many is hard to use.
The game is too easy. Which change makes it harder?|A smaller target|A bigger ball|Less running|It is the E or S in STEP.
Where do you stand to watch a runner’s knees?|At the side|Behind a tree|In front of their path|You can see the angle.
Your friend gets it right. What do you say?|Great, you bent your knees!|Ok|About time|Say just what was good.`),
p('Sports day and beyond','Set a goal for the summer.','trophy',`
is a goal you can check|swim 25 m by August, run 1 km with no stop, catch 20 in a row|You will know when you have done it.
is only a wish|get better, be sporty, win everything|There is no way to check it.`,`
goal = what you aim to do
SMART = Specific, Measurable, Achievable, Realistic, Timed
podium = where winners stand
resilience = keep going when it is hard
event = one race or contest
spectator = someone who watches`,`
You come last. What can you be proud of?|You tried your best and finished|Nothing|Your shoes|Look at your own time.
Points: 1st gets 5, 2nd gets 3, 3rd gets 1. Two 2nds and a 1st. How many?|11|9|13|3 + 3 + 5 = 11
How do you keep fit in the holidays?|Do something you like each day|Wait for September|One long run|Bike, swim, dance, climb.
What do you say to the winner?|Well done!|You cheated|Nothing|It feels good to both.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].pe.days=1;

COURSE[5].re=[
/* ---- autumn term ---- */
r('Big questions','Some questions have many answers.','thinking-face',`
is a big question|why are we here, is there a God, what is a good life, what happens when we die|People have thought about it for ages.
is a question you can look up|how tall is Everest, when did the King’s reign begin|There is one right answer.`,`
belief = something you hold to be true
evidence = facts that help to prove something
opinion = what you think
theist = believes in God
atheist = does not believe in a God
agnostic = thinks we cannot know`,`
Two people disagree on God. How do they talk well?|Listen and give reasons|Shout|Never talk|You can disagree and be kind.
What does a Humanist rely on?|Reason and care for others|The stars|A king|Humanists do not believe in a god.
What does a philosopher do?|Thinks hard about big questions|Mends pipes|Paints walls|The word means lover of wisdom.
Can you change your mind about a belief?|Yes|No|Only on your birthday|Many people do as they learn.`),
r('What is God like? Christianity','Holy, loving, just.','church',`
is a word Christians use for God|loving, holy, almighty, just|These come from the Bible.
is a way Christians show it|a high church roof, a song of praise, helping the poor|What they do shows what they believe.`,`
holy = set apart and perfect
omnipotent = all powerful
omniscient = knows everything
justice = being fair
psalm = a song from the Bible
cathedral = a big church with a bishop`,`
Psalm 23 says God is like a...|shepherd|king of cats|wall|A shepherd looks after the sheep.
Why are cathedrals so tall?|To lift the eyes and mind to God|For birds|To save land|They were the tallest things in the land.
What does Isaiah hear angels sing?|Holy, holy, holy|Happy birthday|Silent night|It shows God is not like us.
Why might God be both loving and just?|To care about people is to care about what is fair|You cannot be both|It is a mistake|Think of a good parent.`),
r('Creation and science','How? Why? Do they clash?','milky-way',`
is a question for science|how old is the Earth, how did stars form, what is light|You can test it.
is a question for faith|why is there something, what are we for, how should we live|You cannot put it in a test tube.`,`
Genesis = the first book of the Bible
Big Bang = how the universe began, says science
cosmology = the study of the universe
literal = just as the words say
metaphor = a picture in words
Georges Lemaître = a priest who first thought of the Big Bang`,`
Do all Christians read Genesis in the same way?|No|Yes|Nobody reads it|Some take it as six days, some as a poem about God.
What was Georges Lemaître’s job?|A priest and a scientist|A king|A chef|He saw no fight between the two.
How old is the universe, says science?|About 13.8 billion years|6 days|1,000 years|Light from far stars helps us work it out.
What does Genesis say again and again?|It was good|It was bad|It was cold|Christians see it as a call to care for the world.`),
r('Creation stories from the world','Eggs, lotus flowers and dreams.','lotus',`
is in a Hindu creation story|a lotus flower, Vishnu asleep on a snake, Brahma|It says the world begins again and again.
is in an Aboriginal creation story|the Rainbow Serpent, the Dreaming, songlines|The land itself holds the story.`,`
Brahma = the creator in Hindu stories
Rainbow Serpent = shaped rivers and hills
Dreaming = the time when ancestors made the land
myth = an old story with a deep meaning
ancestor = someone from your family long ago
cycle = something that goes round and round`,`
What do most creation stories tell us?|Where we belong and how to live|How to cook|The time|They are about meaning.
How is time seen in the Hindu story?|As a circle|As a straight line|As a square|Worlds begin, end and begin.
What grows from Vishnu’s navel?|A lotus|A tree house|A cow|Brahma sits in it.
How should you treat a story others hold holy?|With respect|As a joke|Rewrite it|Even if you do not believe it.`),
r('Muslims: Tawhid, one God','There is no god but Allah.','mosque',`
is one of the Five Pillars|Shahadah, Salah, Zakah, Sawm, Hajj|They hold up a Muslim’s life.
is seen in a mosque|a minaret, a mihrab, patterns with no people, a place to wash|Each has a reason.`,`
Tawhid = the belief that God is one
Shahadah = the words of faith
Salah = prayer five times a day
Zakah = giving 2.5% to those in need
Sawm = fasting in Ramadan
Hajj = the journey to Makkah`,`
Why are there no pictures of Allah?|Nothing is like Allah|No one can draw|Paint is costly|A picture might be worshipped.
You have saved £400. How much Zakah is 2.5%?|£10|£25|£100|10% is £40, 5% is £20, 2.5% is £10.
What does the mihrab show?|The way to Makkah|The exit|The time|It is a curved space in the wall.
What do Muslims say after Muhammad’s name?|Peace be upon him|Goodbye|Hooray|It shows respect.`),
r('Hajj: the journey of a lifetime','White clothes, one people.','kaaba',`
happens on Hajj|walk round the Kaaba, stand at Arafat, throw stones at pillars, wear white|They follow Ibrahim and Muhammad.
happens at home for Eid al-Adha|share meat with the poor, new clothes, visit family|All Muslims join in.`,`
Kaaba = the cube-shaped holy building in Makkah
ihram = simple white clothes, and a pure state
tawaf = walk round the Kaaba seven times
Arafat = the plain where pilgrims pray
Zamzam = the well in Makkah
Hajji = a man who has done Hajj`,`
Why do all wear the same white cloth?|To show all are equal before God|It is hot|It is cheap|No one can see who is rich.
Who first ran between two hills to look for water?|Hajar|Maryam|Aisha|She was Ibrahim’s wife, with her baby Isma’il.
Who has to go on Hajj?|Those who are well and can pay for it|Everyone each year|Only kings|Once in a life is enough.
About how many people go each year?|Around 2 million|200|2 thousand|It is one of the biggest gatherings on Earth.`),
r('Sacred texts','Handle with care.','open-book',`
is a holy book|the Bible, the Qur’an, the Torah, the Guru Granth Sahib|People turn to it for help.
is a way to show respect|wash your hands, use a stand, do not put it on the floor, cover it with cloth|It is not like other books.`,`
Qur’an = the holy book of Islam, in Arabic
Torah = the first five books of the Jewish Bible
Guru Granth Sahib = the living Guru of the Sikhs
Vedas = very old Hindu texts
Tripitaka = means three baskets, for Buddhists
hafiz = knows the whole Qur’an by heart`,`
What does a Sofer do?|Writes the Torah by hand|Bakes bread|Rings bells|It takes about a year, and one slip can spoil a sheet.
How many verses are in the Qur’an, more or less?|Over 6,000|60|600,000|They are in 114 chapters.
What happens to the Guru Granth Sahib at night?|It is put to bed in its own room|It is locked in a car|Nothing|It is treated like a king.
Why learn it in the first language?|Meaning can change when you translate|It is shorter|It is a rule of school|But translations help people understand.`),
r('Remembrance and peace','Why do faiths speak of peace?','dove',`
is a peace symbol|a dove, an olive branch, a white poppy, a paper crane|It stands for hope.
is an act of peace|say sorry, share, listen to an enemy, stop a fight|Anyone can do it.`,`
pacifist = thinks all war is wrong
just war = the idea that some wars may be right
shalom = peace, in Hebrew
salaam = peace, in Arabic
shanti = peace, in Sanskrit
Quakers = Christians who will not fight`,`
What did many Quakers do in the wars?|Drove ambulances|Led armies|Made guns|They wanted to save lives.
Who said “Blessed are the peacemakers”?|Jesus|Guru Nanak|Buddha|It is in the Sermon on the Mount.
What do Jews and Muslims both use as hello?|A word for peace|A word for war|A word for bread|Shalom and salaam sound alike.
Is peace just no war?|No, it is fairness too|Yes|It is sleep|Many thinkers say so.`),
r('Hindus: karma and rebirth','What you do comes back.','wheel-of-dharma',`
is about good karma|telling the truth, caring for animals, helping with no reward|It shapes what comes next.
is about bad karma|lying, hurting, greed|It holds you back.`,`
karma = what you do has results
atman = the true self or soul
samsara = birth, death and birth again
moksha = freedom from the cycle
ahimsa = do no harm
Bhagavad Gita = Krishna’s words to Arjuna`,`
What game was made to teach karma?|Snakes and ladders|Chess|Football|Good acts are ladders and bad acts are snakes.
What changes when a person is born again?|The body|The atman|Nothing|The Gita says it is like changing clothes.
Why are many Hindus vegetarian?|Ahimsa, to do no harm|They dislike the taste|It is the law|Each living thing has an atman.
Who used ahimsa to free India?|Gandhi|Ashoka|Akbar|He won with no weapons.`),
r('Hindu worship and pilgrimage','A lamp on the river.','diya-lamp',`
is used in puja|a bell, flowers, incense, a lamp, water|All the senses take part.
is a holy place for Hindus|Varanasi, the Ganges, Pashupatinath, Vrindavan|People travel far to go there.`,`
puja = Hindu worship
arti = a lamp is waved in worship
prasad = blessed food that is shared
Ganges = the holy river
Kumbh Mela = a huge gathering at the river
mandir = a Hindu temple`,`
Why ring a bell at the start of puja?|To wake the mind and greet God|To end school|To scare birds|You are now ready.
Why do Hindus bathe in the Ganges?|To wash away wrong acts|To swim lengths|To fish|They also bring ashes there.
In which country is Pashupatinath?|Nepal|France|Egypt|It is a great temple of Shiva in Kathmandu.
What do you do when you are offered prasad?|Take it in your right hand|Throw it|Pay for it|It is a gift.`),
r('Prophecy and the Messiah','A promise and a long wait.','scroll',`
is part of the hope for a Messiah|a king like David, peace for all, a light in the dark|People waited hundreds of years.
is how Jesus came, Christians say|a baby in a stable, a poor family, shepherds first|It was not what people had thought.`,`
Messiah = the one chosen by God
Christ = the Greek word for Messiah
prophet = speaks God’s message
Isaiah = wrote of a child called Prince of Peace
incarnation = God becomes a human
Advent = four weeks of waiting for Christmas`,`
What do Jews believe about the Messiah?|He is still to come|He was Jesus|There is none|This is a key difference between the two faiths.
What does Emmanuel mean?|God is with us|King of cats|Good night|You hear it in a carol.
What did people hope a Messiah would do?|Free them from their rulers|Build a boat|Cook|The Romans were in charge.
Where was the Messiah to be born, said Micah?|Bethlehem|Rome|Cairo|It was David’s town.`),
r('Christmas: what matters most?','Holy day or holiday?','star',`
is about the Christian story|a nativity play, a carol service, a crib, Midnight Mass|It is about the birth of Jesus.
is about winter fun|crackers, a turkey, Santa, a snowman|You can enjoy it with any faith or none.`,`
Epiphany = 6 January, when the wise men came
nativity = the birth of Jesus
Magi = the wise men
commercial = about selling things
tradition = something done each year
secular = not to do with religion`,`
What does myrrh, one of the gifts, point to?|His death|His dinner|His toys|It was put on dead bodies.
How many wise men does the Bible say there were?|It does not say|Three|Twelve|There were three gifts.
When do many Orthodox Christians have Christmas?|7 January|25 July|1 April|They use an older calendar.
How might a Christian make Christmas less about shopping?|Help at a shelter|Buy more|Sleep|Many do on Christmas Day.`),
r('Sikhs: serve and share','Work hard, pray, share.','folded-hands',`
is something Sikhs do to serve|cook for all, clean shoes at the gurdwara, give time, help after a flood|It is called sewa.
is found in a gurdwara|the langar hall, a flag, a throne for the holy book|All are welcome.`,`
sewa = helping others for no reward
langar = the free kitchen
Kirat Karo = earn an honest living
Vand Chhako = share what you have
Nam Japo = think of God
Khalsa Aid = a Sikh charity`,`
Why do all sit on the floor for langar?|To show all are equal|There are no chairs in India|To stretch|Even an emperor had to sit there.
How many meals can the Golden Temple serve in a day?|50,000 or more|50|500|It is free and open to all.
Bhai Lalo gave plain bread. Malik Bhago gave a feast. Whose food did Guru Nanak eat?|Bhai Lalo’s|Malik Bhago’s|No one’s|It was earned with honest work.
Does sewa need money?|No|Yes|Always gold|You can use hands, mind or things.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
r('Jewish life: Shabbat and kosher','A day to stop.','candle',`
happens on Shabbat|two candles, challah bread, a family meal, rest|It goes from Friday evening to Saturday night.
is a kosher rule|no pork, no milk with meat, no shellfish|It comes from the Torah.`,`
Shabbat = the day of rest
kosher = fit to eat by Jewish law
challah = plaited bread
kippah = a small cap
mezuzah = a tiny scroll on the door post
Shema = the prayer that God is one`,`
Why rest on the seventh day?|God rested after creation|School is shut|It rains|It is in Genesis.
Can you have a cheeseburger if you keep kosher?|No|Yes|Only on Monday|Meat and milk are kept apart.
What do you touch as you go through a Jewish door?|The mezuzah|The bell|The mat|It has the Shema inside.
What does Havdalah do?|Ends Shabbat with a candle, wine and spices|Starts lunch|Opens a book|The sweet smell is to last all week.`),
r('Bar and bat mitzvah, and growing up','Now it is up to you.','scroll',`
is a coming of age event|bar mitzvah, bat mitzvah, confirmation, Amrit|You make the faith your own.
is a new thing you may do then|read from the Torah, fast at Yom Kippur, count in the group for prayer|You are now responsible.`,`
bar mitzvah = son of the commandment
bat mitzvah = daughter of the commandment
tallit = a prayer shawl
tefillin = small boxes with holy words
confirmation = when Christians say yes for themselves
responsible = it is up to you`,`
How old is a boy at his bar mitzvah?|13|10|18|A girl is 12 or 13.
What does he do in the synagogue?|Reads from the Torah in Hebrew|Sings a pop song|Sleeps|It takes months to learn.
What is a yad for?|To point to words in the Torah|To cut bread|To ring|You must not touch the scroll.
What have you become responsible for this year?|My own choices and things|The weather|Nothing|Each year it grows.`),
r('Moses and freedom','Let my people go.','mountain',`
is in the story of Moses|a burning bush, ten plagues, a sea that parts, stone tablets|It is in the book of Exodus.
is about freedom today|end slavery, fair pay, the right to vote|The story still gives people hope.`,`
Exodus = the way out of Egypt
covenant = a promise between God and people
Ten Commandments = rules given on Mount Sinai
plague = a disaster
Seder = the Passover meal
Promised Land = where they were going`,`
Why eat bitter herbs at the Seder?|To recall how bitter slavery was|They are cheap|To be sick|Salt water stands for tears.
Who called herself a Moses, and led people out of slavery in America?|Harriet Tubman|Rosa Parks|Queen Victoria|She made about 13 trips.
Which one is one of the Ten Commandments?|Do not steal|Do not run|Do not sing|Many are in our law too.
How long did they walk in the desert?|40 years|4 days|400 years|They ate manna from the sky.`),
r('People of God: rules to live by','What would you put on the list?','memo',`
is in the Ten Commandments|do not kill, keep the Sabbath, respect your mother and father, do not lie|They are for God and for people.
is a rule from Jesus|love your enemies, love your neighbour as yourself|He said love sums up the law.`,`
commandment = a rule from God
neighbour = anyone who needs you
Golden Rule = treat others as you want to be treated
conscience = the voice inside that knows right from wrong
law = a rule for all in a country
precept = a Buddhist promise to try to keep`,`
Which rule is found in nearly all faiths?|The Golden Rule|Wear a hat|Eat bread|Humanists hold it too.
How many precepts do most Buddhists follow?|5|10|100|Do not harm, steal, lie, misuse the body or cloud the mind.
What do you do if two rules clash?|Think which does the least harm|Toss a coin|Ignore both|It is called a moral dilemma.
Who is my neighbour, in the story Jesus told?|The one who helped, a Samaritan|The priest|The robber|He was from a group that others looked down on.`),
r('Miracles and parables','Did it happen? What does it mean?','fish',`
is a parable Jesus told|the Lost Son, the Sower, the Good Samaritan|It is a story with a point.
is a miracle in the Bible|calm a storm, feed 5,000, heal a blind man, water into wine|It shows God’s power, Christians say.`,`
parable = a story with a hidden lesson
miracle = something only God could do
faith = trust with no proof
symbolic = stands for something else
sceptic = someone who doubts
Lazarus = a friend Jesus brought back to life`,`
In the Sower, what is the good soil?|People who hear and act|A farm in Spain|The birds|The seed is God’s word.
What did the boy have in the feeding of the 5,000?|5 loaves and 2 fish|5 fish and 2 loaves|A cake|There were 12 baskets left.
How might a person explain that miracle with no magic?|One boy shared, so all began to share|They were not hungry|It was a film|Others say it was a true miracle.
Where did the lost son end up?|Feeding pigs|In a palace|At sea|Then he went home and was forgiven.`),
r('Buddhists: the Eightfold Path','A middle way.','wheel-of-dharma',`
is a step on the path|right speech, right action, right effort, right livelihood|There are eight.
goes against the path|gossip, a job that sells weapons, a careless word|It causes harm.`,`
Eightfold Path = eight ways to live well
Middle Way = not too much and not too little
right livelihood = a job that harms no one
meditation = train the mind to be calm
sangha = the group of Buddhists
nirvana = when greed and hate go out like a flame`,`
What did the Buddha learn from a string on a lute?|Not too tight, not too loose|Play loudly|Buy a new one|That is the Middle Way.
Which of these breaks right speech?|Spreading a rumour|Thank you|A kind note|Ask: is it true, kind and useful?
What does the wheel with eight spokes stand for?|The Eightfold Path|A cart|A clock|It is called the dharma wheel.
What is mindfulness?|Being fully here, now|A full diary|A fast run|Feel your breath.`),
r('Buddhist stories and festivals','The mustard seed.','lotus',`
is a Buddhist festival|Wesak, Losar, Dharma Day|Some are for joy and some for thought.
is part of Wesak|light lanterns, bathe a small Buddha, give to monks, set birds free|It marks his birth, waking up and death.`,`
Wesak = the biggest Buddhist festival
Jataka tales = stories of the Buddha’s past lives
Kisa Gotami = looked for a mustard seed
impermanence = nothing lasts for ever
compassion = feel for others and help
stupa = a dome that holds holy things`,`
What did Kisa Gotami find out?|Every home has lost someone|Seeds are rare|Seeds are blue|She was not alone in her grief.
Where was the Buddha born?|Lumbini, in Nepal|London|Tokyo|You can visit the place today.
Why do monks make a sand picture and sweep it away?|To show nothing lasts|They made a mistake|It is dusty|It can take weeks to make.
What does a lotus teach?|Beauty can grow out of mud|Plants sink|Mud is best|We can rise above our troubles.`),
r('Lent, temptation and choice','40 days.','desert',`
is something people do in Lent|give up sweets, pray more, give money, say sorry|They get ready for Easter.
tempted Jesus in the desert|turn stones to bread, jump from the temple, rule the world|He said no three times.`,`
Lent = 40 days before Easter
temptation = wanting to do what you know is wrong
Ash Wednesday = the first day of Lent
fast = go without food
self-control = being the boss of your own wants
repent = turn away from wrong`,`
Why do people eat pancakes the day before Lent?|To use up eggs, milk and butter|To win a race|It is cold|It is called Shrove Tuesday.
What do Muslims do that is a bit like Lent?|Fast in Ramadan|Eat pancakes|Light candles|Both build self-control.
What is a good way to resist temptation?|Walk away and do something else|Stare at it|Try a bit|Plan before it comes.
What could you take up rather than give up?|One kind act each day|More sweets|Nothing|Some churches make a list of 40.`),
r('Holy Week: why did Jesus die?','Palms, bread, a cross.','latin-cross',`
happened in Holy Week|a ride on a donkey, the Last Supper, a trial, a cross|It lasts from Palm Sunday to Easter.
is a reason people give for his death|the leaders feared him, a friend betrayed him, God’s plan to save people|There is more than one view.`,`
salvation = being saved
sacrifice = give up something for others
Judas = betrayed Jesus for silver
Pontius Pilate = the Roman in charge
crucifixion = death on a cross
Eucharist = bread and wine to remember Jesus`,`
Why is it called Good Friday?|Good used to mean holy|It was fun|It was sunny|Christians see good in what came from it.
What did Jesus say on the cross about those who hurt him?|Father, forgive them|Get them|Nothing|He lived what he had taught.
What did he do at the Last Supper that shocked his friends?|Washed their feet|Left|Shouted|It was a servant’s job.
What did Pilate do to show it was not his fault?|Washed his hands|Ran|Wept|We still say “I wash my hands of it”.`),
r('Easter: hope and new life','The tomb is empty.','egg',`
is an Easter symbol|an egg, a lily, a sunrise, an empty cross|It means new life.
is something Christians do at Easter|light a big candle, sing Alleluia, say “He is risen”|It is the most joyful day.`,`
resurrection = coming back to life
Mary Magdalene = first saw Jesus alive
Paschal candle = lit from a new fire at Easter
Thomas = would not believe until he saw
disciple = a follower of Jesus
eternal life = life with God for ever`,`
Why does the date of Easter move?|It depends on the Moon|The King picks it|It is by chance|It is the Sunday after the first full moon of spring.
What does an empty cross say?|Jesus is not dead|He never lived|It is unfinished|A crucifix shows him on it.
What did Mary think Jesus was at first?|The gardener|A ghost|A soldier|Then he said her name.
How can a person with no faith find hope in Easter?|Spring comes after winter|They cannot|Eat more|Many faiths and none love this time.`),
r('Faith and food','You are what you eat, and with whom.','pot-of-food',`
is food for a festival|hot cross buns, matzah, sweet dates, laddu|Each has a story.
is a food rule|halal, kosher, no beef, a fast day|It shows what matters to you.`,`
halal = allowed in Islam
harvest festival = thanks for food
iftar = the meal that breaks the fast
laddu = a round Indian sweet
grace = a prayer before you eat
fast = go without food for a time`,`
Why do most Hindus not eat beef?|The cow is holy|It is hard to cook|It is rare|She gives milk like a mother.
Which food is first at iftar?|A date|A burger|A cake|Muhammad did the same.
A friend cannot eat your party food. What do you do?|Ask first and have something for them|Say hard luck|Do not ask them|It makes them feel welcome.
What do people bring to a harvest festival now?|Tins for a food bank|Lions|Toys|Sharing is part of thanks.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
r('Founders and leaders','What makes people follow?','person-standing',`
founded or shaped a faith|Moses, Jesus, Muhammad, Guru Nanak, Siddhartha|Millions follow them now.
led people without weapons|Gandhi, Martin Luther King, the Dalai Lama|Their words were strong.`,`
founder = the one who starts something
disciple = a student who follows
charisma = draws people to you
humble = does not think they are better than others
exile = forced to live far from home
Dalai Lama = the leader of Tibetan Buddhists`,`
Who grew up as a prince?|Siddhartha|Jesus|Muhammad|He left the palace to seek the truth.
Who was a trader known as the trustworthy one?|Muhammad|Moses|Guru Nanak|It was before he became a prophet.
Where does the Dalai Lama live?|In India|In Tibet|In Wales|He left Tibet in 1959.
What do these leaders share?|They lived by what they taught|They were rich|They were tall|People trust that.`),
r('Martin Luther King and faith in action','I have a dream.','megaphone',`
is part of his story|a bus boycott, a march to Washington, a Nobel Peace Prize|He led with no violence.
was unfair at that time|separate schools, seats at the back, no vote for many|It was called segregation.`,`
segregation = keeping people apart by skin colour
boycott = refuse to use or buy
Rosa Parks = would not give up her seat
civil rights = fair treatment by law
Baptist = the kind of church he led
non-violent = with no fighting`,`
What was his job?|A church minister|A judge|A singer|His faith gave him courage.
How long did the bus boycott last?|Over a year|A day|A week|381 days, and they won.
What did he dream his children would be judged by?|Who they are inside|Their skin|Their money|He said it in 1963.
Whose ideas on peace did he learn from?|Jesus and Gandhi|Henry VIII|Julius Caesar|He went to India in 1959.`),
r('Charity: Christian Aid, Islamic Relief and more','Love with its sleeves rolled up.','red-heart',`
is a charity with a faith behind it|Christian Aid, Islamic Relief, Khalsa Aid, World Jewish Relief|They help anyone in need.
is a way a charity helps|dig a well, send tents, teach a trade, give seeds|Some is for now and some is to last.`,`
charity = gives help to those in need
emergency aid = help right after a disaster
long-term aid = help people help themselves
fair trade = farmers get a fair price
poverty = not having enough to live
volunteer = work for no pay`,`
Who do these charities help?|Anyone, of any faith|Only their own|Only the rich|Need comes first.
What is the saying? Give a man a fish and he eats for a day...|teach him to fish and he eats for life|give him two|take it back|This is long-term aid.
What does zakah do?|Moves money from those with more to those with less|Buys a mosque|Pays for sweets|It is a duty, not just kind.
A stall makes £36 for 3 charities. How much each?|£12|£36|£9|36 ÷ 3 = 12`),
r('Sacred places near and far','Take off your shoes, lower your voice.','synagogue',`
is a place of worship|a gurdwara, a synagogue, a mandir, a mosque|People meet there.
is a holy place with no walls|Mount Fuji, Uluru, the River Ganges|Nature can be sacred.`,`
sacred = holy and special
Western Wall = a holy place in Jerusalem
Lourdes = Christians go there to pray to be healed
Golden Temple = the holiest gurdwara, in Amritsar
Uluru = a red rock, sacred to the Anangu
shrine = a small holy place`,`
Which city is holy to Jews, Christians and Muslims?|Jerusalem|Paris|Delhi|Each has a key place there.
What do people put in the cracks of the Western Wall?|Prayers on paper|Coins|Gum|They are later buried with care.
Why can you no longer climb Uluru?|The Anangu asked people not to|It is too small|It fell|It is a sacred place.
What do you do when you visit a gurdwara?|Cover your head and take off your shoes|Shout|Bring a dog|It shows respect.`),
r('Prayer, silence and song','Many ways to be close to God.','folded-hands',`
helps some people pray|beads, a mat, a candle, a bell|It helps them focus.
is a reason to pray|say thank you, say sorry, ask for help, praise|People do more than ask.`,`
rosary = beads used by Catholics
mala = 108 beads used by Hindus and Buddhists
mantra = holy words said again and again
Lord’s Prayer = the one Jesus taught
wudu = washing before Muslim prayer
kirtan = Sikh singing`,`
What happens at a Quaker meeting?|They sit in silence until someone is moved to speak|They dance|They eat|They listen for God within.
How many times does a mala go round for 324 mantras?|3|108|2|324 ÷ 108 = 3
What do Tibetan prayer flags do?|Send good wishes on the wind|Mark a race|Dry clothes|As they fade, the prayer is spread.
How might a Humanist find calm?|A walk, music or quiet time|A rosary|They cannot|We all need still moments.`),
r('Paganism, druids and Stonehenge','Follow the wheel of the year.','sunrise',`
is a time on the Pagan wheel of the year|summer solstice, winter solstice, Samhain, Beltane|They follow the sun.
is special to many Pagans|trees, the Moon, stone circles, the four elements|Nature is holy.`,`
Pagan = follows a faith based on nature
druid = a priest in Celtic times, and some today
solstice = the longest or shortest day
equinox = day and night are the same
Samhain = the old festival at the end of October
Beltane = the start of summer, on 1 May`,`
What happens at Stonehenge at dawn on 21 June?|The sun lines up with the stones|It snows|It is shut|Thousands go to watch.
Which modern night comes from Samhain?|Halloween|Christmas Eve|Pancake Day|It was the end of the year for the Celts.
How many festivals are on the wheel?|8|4|12|About every six weeks.
Is Paganism one set of rules?|No, there are many paths|Yes|It is a sport|Most share a love of nature.`),
r('The Church in the world today','From a small group to 2 billion.','globe-with-meridians',`
is a kind of Church|Catholic, Anglican, Methodist, Orthodox|They share a lot and differ a bit.
is something a local church may run|a food bank, a toddler group, a warm space, a night shelter|It is not just for Sundays.`,`
denomination = a branch of the Church
Pope = the head of the Catholic Church
Archbishop of Canterbury = leads the Church of England
ecumenical = churches working together
missionary = goes out to share the faith
congregation = the people at a service`,`
Which Church has the most members?|The Catholic Church|The Church of England|The Methodists|It has over 1.3 billion.
Who is head of the Church of England?|The King|The Pope|The mayor|It goes back to Henry VIII.
In which part of the world is Christianity growing fastest?|Africa|Europe|The Arctic|There are over 700 million there.
What is a Bible in your own language good for?|Anyone can read it|It is lighter|It is new|William Tyndale died for this in 1536.`),
r('Rites of passage around the world','A step from one life to the next.','baby',`
welcomes a baby|baptism, Aqiqah, Naam Karan, a naming day|It gives a name and a place.
marks growing up or joining|bar mitzvah, confirmation, Upanayana|You take a step forward.`,`
rite of passage = marks a big step in life
baptism = water, to join the Church
Aqiqah = when a Muslim baby’s hair is shaved
Naam Karan = when a Sikh baby is named
Upanayana = a Hindu boy gets a sacred thread
Humanist naming = welcomes a baby with no prayer`,`
What are the first words a Muslim baby hears?|The call to prayer|A pop song|A joke|It is whispered in the ear.
How is a Sikh baby’s first letter picked?|The holy book is opened and the first letter is used|From a hat|By the shop|The hymn on the page gives it.
What is given to charity in Aqiqah?|The weight of the hair in silver|A toy|The cot|It thanks God.
What do people need at a big change?|Friends, a sign and time|Nothing|A car|That is why rites are found in all lands.`),
r('Suffering: why do bad things happen?','No easy answers.','broken-heart',`
is an answer some people give|people are free to choose, it helps us grow, we cannot know, it is part of nature|People of faith think hard about it.
helps someone who suffers|sit with them, listen, bring a meal, do not say it will be fine|Being there counts.`,`
suffering = pain in body or mind
free will = being able to choose
Job = a good man in the Bible who lost everything
dukkha = the Buddhist word for suffering
hope = the feeling that things can get better
resilience = getting back up`,`
What did Job’s friends do right at first?|Sat with him in silence for a week|Made a speech|Left|Then they began to blame him!
What does the Buddha say causes suffering?|Wanting things to be other than they are|Rain|Bad luck|It is the second noble truth.
A friend’s dog has died. What do you say?|I am so sorry. Do you want to talk?|Get a new one|It was old|Let them feel sad.
Who can you talk to if you feel very low?|An adult you trust or Childline|No one|A wall|You never have to carry it alone.`),
r('Holy animals and the living world','Do all creatures matter?','elephant',`
is linked to a faith|the cow for Hindus, the lamb for Christians, the monkey god Hanuman, the spider who hid Muhammad|Animals carry meaning.
cares for creatures|fill a bird bath, eat less meat, give a home to a stray|You can start today.`,`
stewardship = look after what is not yours
Jain = will not harm even an insect
St Francis = a friend to birds and animals
Hanuman = the brave monkey in the Ramayana
vegan = uses nothing from animals
extinct = gone for ever`,`
Why do some Jain monks sweep the path?|So they do not step on insects|They like it clean|It is a job|It is ahimsa.
How did a spider help Muhammad in a story?|It spun a web over the cave|It bit him|It sang|The men thought no one was inside.
What did St Francis call the Sun and Moon?|Brother and sister|Lamps|Coins|He saw all of nature as a family.
What do the first pages of the Bible ask people to do?|Care for the garden|Pave it|Sell it|That is where stewardship comes from.`),
r('Respect: what if we disagree?','Strong views, kind words.','speech-balloon',`
starts a good talk|tell me more, I see it another way because, what makes you think so|You both learn.
ends a talk|that is stupid, everyone knows that, you people always|It shuts the door.`,`
stereotype = think all of a group are the same
prejudice = judge before you know
tolerance = let others be different
respect = treat people as they matter
interfaith = between people of different faiths
Equality Act = a law from 2010 against unfair treatment`,`
A news story blames a whole faith for one man’s crime. What is that?|A stereotype|A fact|Fair|One person is not a million.
Can you respect a person and not agree?|Yes|No|Only at school|You do it with friends all the time.
What was Jo Cox known for saying?|We have more in common than what divides us|Win at any cost|Be quiet|She was an MP.
Someone makes a joke about a hijab. What do you do?|Say it is not OK and check she is all right|Laugh|Film it|Then tell an adult.`),
r('My own creed','I believe... because...','pencil',`
gives a reason for a belief|because I saw it, because it helps people, because my family showed me|A reason makes it stronger.
belongs in my creed|what I value, who inspires me, how I will act|It is about you.`,`
creed = a list of what you believe
value = something that matters to you
inspire = make you want to do it too
commitment = a promise you keep
reflect = look back and think
worldview = how you see life`,`
What is the first word of many creeds?|I believe, or we believe|Please|Once|Credo is Latin for I believe.
How can people see your values?|In what you do|In your hat|They cannot|Actions show it best.
You wrote “I value honesty”. What is a way to live it?|Own up when I break something|Keep quiet|Tell a fib|Small acts count.
Will your creed be the same at 40?|Maybe not, we grow|Yes, for sure|You must not have one|That is fine.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
COURSE[5].re.days=1;
}
