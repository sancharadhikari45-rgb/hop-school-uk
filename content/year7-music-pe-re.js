/* YEAR 7 MUSIC, PE AND RE (ages 11 to 12). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',7), {wk:p,back:pb}=KIT.weeks('pe',7), {wk:r,back:rb}=KIT.weeks('re',7);
COURSE[7].music=[
/* ---- autumn term: the building blocks ---- */
m('The elements of music','Melody, articulation, dynamics, texture...','musical-note',`
is an element of music|pitch, tempo, dynamics, texture, timbre|You can change it and the mood changes.
is a musical instrument|a cello, a tabla, a tuba, a sitar|You play it.`,`
pitch = how high or low
tempo = how fast or slow
dynamics = how loud or soft
timbre = the sound colour of an instrument
texture = how many layers of sound there are
structure = the order of the parts
articulation = how notes are played, smooth or short`,`
A flute and a trumpet play the same note. What is different?|The timbre|The pitch|The tempo|You can tell them apart with your eyes shut.
The music goes from one voice to a full choir. What gets thicker?|The texture|The pitch|The tempo|There are more layers.
Which element does verse, chorus, verse describe?|Structure|Timbre|Dynamics|It is the plan of the piece.
Which word means short and detached?|Staccato|Legato|Forte|Legato means smooth.
What does silence do in music?|It is part of the rhythm|Nothing|It is a mistake|A rest can make you hold your breath.`),
m('Note values and time','Whole, half, quarter, eighth.','musical-notes',`
is a note value|crotchet, minim, quaver, semibreve|It tells you how long.
is a time signature idea|three beats in a bar, four beats in a bar, six quavers in a bar|It says how beats are grouped.`,`
semibreve = 4 beats
minim = 2 beats
crotchet = 1 beat
quaver = half a beat
semiquaver = a quarter of a beat
bar = a box of beats
time signature = two numbers at the start`,`
How many quavers fit in a 4/4 bar?|8|4|16|Two for each beat.
A minim and two crotchets. How many beats?|4|3|5|2 + 1 + 1 = 4
What does a dot after a note do?|Adds half its length|Doubles it|Stops it|A dotted minim lasts 3 beats.
Which dance has three beats in a bar?|A waltz|A march|Samba|ONE two three, ONE two three.
How many semiquavers are in one crotchet?|4|2|8|Say “cat-er-pil-lar”.`),
m('Ostinato and layers','Say it again. And again. And again.','repeat-button',`
is a pattern that repeats|an ostinato, a riff, a loop|It holds the piece together.
is a kind of texture|solo, unison, polyrhythm, call and response|It says how parts fit.`,`
ostinato = a pattern that repeats over and over
riff = an ostinato in pop or rock
unison = all play or sing the same
polyrhythm = different rhythms at once
syncopation = notes that fall off the beat
body percussion = claps, clicks, stamps
cyclic = goes round and round`,`
Three play together, each with a different rhythm. What is it?|Polyrhythm|Unison|Solo|Each part must hold its own.
Which piece has one snare drum rhythm all through?|Ravel’s Boléro|Für Elise|Happy Birthday|It repeats 169 times.
What does syncopation do?|Makes you want to move|Makes it sad|Slows it|The accent comes where you do not expect it.
How do you stop getting lost?|Count and feel the pulse|Play louder|Shut your ears|Tap your foot.
How could you end a piece of layers?|Take parts away one by one|Shout|Stop at random|Or finish all at once on a cue.`),
m('Reading the treble clef','Lines: E G B D F. Spaces: F A C E.','musical-score',`
is on a line of the treble clef|E, G, B|Every Good Boy Deserves Football.
is in a space of the treble clef|A, C|The spaces spell FACE from the bottom.`,`
stave = five lines for music
treble clef = the curly sign for higher notes
middle C = on its own small line under the stave
ledger line = an extra small line
sharp = up a semitone
flat = down a semitone
octave = eight notes from C to the next C`,`
Which note is on the bottom line?|E|F|C|Every is the first word.
What do the spaces spell?|FACE|EDGE|CAGE|From the bottom up.
Which note is on the middle line?|B|G|D|Three lines up.
What is one step up from E?|F|D|G|From a line to the next space.
What does a natural sign do?|Cancels a sharp or flat|Makes it loud|Repeats|You go back to the white key.`),
m('Keyboard skills','Thumbs are number one.','musical-keyboard',`
is good keyboard playing|curved fingers, relaxed wrists, thumb on middle C, slow practice|It builds a strong habit.
is poor keyboard playing|one stiff finger, looking only at your hands, always at full speed|It holds you back.`,`
finger 1 = your thumb
finger 5 = your little finger
black keys = in groups of two and three
C = the white key left of two black keys
F = the white key left of three black keys
hands together = left and right at once
fluent = with no stops or bumps`,`
How do you find C?|Look left of a pair of black keys|Look for the letter C|It is always the first key|The pairs and threes are your map.
Thumb on C, one finger to each key. Which note has finger 5?|G|F|E|C D E F G.
You keep going wrong in bar 6. What do you do?|Play bars 5 to 7 slowly, again and again|Start from bar 1 each time|Skip it|Fix the hard bit.
Which note is between F and G?|F sharp|E sharp|C|You can also call it G flat.
Who wrote Für Elise?|Beethoven|Mozart|Bach|It was found after he died.`),
m('Scales: major, minor and five notes','Steps up a ladder.','ladder',`
is in C major|C, E, G, A|It is a white key.
is not in C major|F sharp, B flat, C sharp|It is a black key.`,`
scale = notes in order
semitone = the smallest step on a keyboard
tone = two semitones
major scale = sounds bright
minor scale = sounds sad or serious
pentatonic = five notes
tonic = the home note`,`
What is the pattern of a major scale?|T T S T T T S|S S T S S S T|T T T T T T T|T is a tone and S is a semitone.
Which sharp is in G major?|F sharp|C sharp|B sharp|Play it with an F and hear it go wrong.
Which notes make C pentatonic?|C D E G A|C D E F G|C E G B D|You leave out F and B.
Why is pentatonic good for making things up?|No two notes clash|It is loud|It is short|Folk music all over the world uses it.
How many semitones are in an octave?|12|8|7|Count the black and white keys.`),
m('Chords','Three notes, one sound.','guitar',`
is a major chord|C E G, F A C, G B D|It sounds bright.
is a minor chord|A C E, D F A, E G B|It sounds sad.`,`
chord = two or more notes at once
triad = a chord of three notes
root = the note a chord is named after
major third = four semitones
minor third = three semitones
arpeggio = a chord played one note at a time
inversion = a chord with a different note at the bottom`,`
Which notes are in a C major triad?|C E G|C D E|C F A|Play one, miss one, play one, miss one.
Change C major to C minor. What do you move?|The middle note, down a semitone|The top note up|The root|E becomes E flat.
What is broken in a broken chord?|Notes come one after another|A string|The rhythm|Guitar picking does it.
Which chord feels like home in C major?|C|G|F|It is chord I.
What Roman number is G in C major?|V|I|IV|Count: C D E F G is five.`),
m('Four chords, a thousand songs','C, G, Am, F.','radio',`
is a part of a pop song|verse, chorus, bridge, intro, outro|It has its own job.
is a job in a band|bass, drums, lead singer, keyboard player|Each adds a layer.`,`
chord progression = chords in order
verse = tells the story with new words
chorus = the part you all know
bridge = something different near the end
hook = the bit that sticks in your head
backing = everything behind the singer
strum = brush across the strings`,`
What are chords I, V, vi and IV in C?|C, G, A minor, F|C, D, E, F|A, B, C, D|Hundreds of songs use them.
Which part comes back with the same words?|The chorus|The verse|The bridge|You sing along.
What does a bridge do?|Gives a fresh sound|Ends the song|Starts it|Then the last chorus feels bigger.
How do you make the last chorus stronger?|Add layers or go up a key|Play it once more|Stop the drums for good|Producers do it a lot.
Which beat do people clap in pop?|2 and 4|1 only|3 only|It is called the backbeat.`),
m('The ukulele','Four strings and a big smile.','flower-playing-cards',`
is a string on a ukulele|G, C, E, A|Good Cooks Eat Apples... more or less!
is a part of a ukulele|the neck, the frets, the sound hole, the bridge|Learn the names.`,`
fret = a metal bar on the neck
tab = numbers that show where to press
open string = played with no finger down
chord box = a picture of where fingers go
tuning peg = turns to change the pitch
strumming hand = keeps the beat
Hawaii = where the ukulele grew up`,`
Which chord needs just one finger?|C|G|D|Third fret on the A string.
The string buzzes. What do you do?|Press just behind the fret|Press on the fret|Hit it|Use your fingertip.
You turn the peg to tighten a string. What happens?|The pitch goes up|The pitch goes down|It gets louder|Tight strings shake faster.
What does ukulele mean, some say?|Jumping flea|Small guitar|Happy box|Fingers jump so fast.
Which people brought its parent to Hawaii?|Portuguese settlers|Vikings|Romans|It was in 1879.`),
m('Bass lines','Feel it in your chest.','speaker-high-volume',`
is a bass instrument|double bass, tuba, bass guitar, bassoon|It plays the low part.
is a high instrument|piccolo, violin, flute|It plays the top.`,`
bass clef = the sign for low notes
root note = the main note of a chord
walking bass = steps along, one note a beat
pedal note = one low note held for a long time
drone = a long low sound
groove = how bass and drums lock together
ground bass = a bass line that repeats`,`
What do the bass and drums make together?|The rhythm section|The brass section|The choir|They hold the band up.
Which style loves a walking bass?|Jazz|Baroque choir|Techno|It sounds like a stroll.
You want an easy bass line. What do you play?|The root of each chord|Any note|Only high notes|Then add the fifth.
Which piece is built on a ground bass?|Pachelbel’s Canon|The Planets|Yellow Submarine|Eight notes, 28 times.
The dots after a bass clef sit round which note?|F|G|C|It is also called the F clef.`),
m('Strings and woodwind','Bows, reeds and breath.','violin',`
is a string instrument|viola, cello, harp, violin|It has strings.
is a woodwind instrument|oboe, clarinet, flute, bassoon, saxophone|You blow it and use keys.`,`
bow = a stick with horse hair
pizzicato = plucked
arco = with the bow
reed = a thin piece of cane that shakes
vibrato = a gentle wobble of the note
viola = a bit bigger and lower than a violin
double reed = two canes, as on an oboe`,`
Which instrument gives the note for tuning?|The oboe|The drum|The tuba|Its A is very steady.
Why is a saxophone a woodwind if it is brass?|It has a reed|It is old|It is brown|How you make the sound is what counts.
How many strings has a violin?|4|6|5|G D A E.
Which string instrument is lowest?|The double bass|The viola|The cello|It is taller than most people.
How do you go higher on a string?|Press to make it shorter|Press harder|Bow faster|Less string shakes, and it shakes faster.`),
m('Brass and percussion','Buzz your lips, hit the drum.','trumpet',`
is a brass instrument|trombone, French horn, tuba, trumpet|You buzz your lips.
is tuned percussion|xylophone, timpani, glockenspiel, marimba|It plays real notes.
is untuned percussion|cymbals, tambourine, triangle, snare drum|It has no set pitch.`,`
mouthpiece = where a brass player blows
valve = changes the length of the tube
slide = moves on a trombone
mute = makes brass quieter and changes its sound
timpani = big copper drums with a pitch
conductor = leads the orchestra
fanfare = a short, bold brass tune`,`
How does a trombone change notes?|With a slide|With strings|With a reed|Longer tube, lower note.
Which family sits at the back?|Percussion|Strings|Woodwind|They are the loudest.
A French horn is unrolled. How long is it?|About 4 metres|About 40 cm|About 40 metres|It is all coiled up.
How many families are in an orchestra?|4|3|7|Strings, woodwind, brass, percussion.
What do you use for a royal arrival?|A fanfare|A lullaby|A drone|Trumpets carry a long way.`),
m('Music that tells a story','No words, but you can see it.','scroll',`
is a piece that paints a picture|Danse Macabre, The Sorcerer’s Apprentice, Peter and the Wolf, Vltava|The music tells a tale.
is a way to paint in sound|fast scales for wind, low notes for a giant, trills for birds|Match the sound to the idea.`,`
programme music = music that tells a story
leitmotif = a tune for one person or idea
Saint-Saëns = wrote Danse Macabre
Smetana = wrote about the River Vltava
trill = two notes played quickly back and forth
glissando = a slide over the notes
crescendo = getting louder`,`
What do the xylophones play in Danse Macabre?|Rattling bones|Rain|Birds|Skeletons dance at midnight.
How does the river begin in Vltava?|Two flutes, like small streams|A big drum|A choir|Then it grows wide.
How could you show a storm?|Drum rolls, low strings, sudden crashes|One soft flute|A steady march|Think about each element.
Which composer used leitmotifs in long operas?|Wagner|Vivaldi|Handel|Film writers learned from him.
In Peter and the Wolf, who is the duck?|The oboe|The flute|The French horns|The horns are the wolf.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: forms, times and places ---- */
m('Baroque: Bach, Handel, Vivaldi','Busy, bright and full of twirls.','classical-building',`
is a Baroque composer|Bach, Handel, Vivaldi, Purcell|They wrote from about 1600 to 1750.
is heard in Baroque music|a harpsichord, ornaments, loud then soft in steps, busy bass|It is a clue.`,`
Baroque = music from about 1600 to 1750
harpsichord = a keyboard that plucks the strings
ornament = a small twirl on a note
terraced dynamics = sudden loud or soft
concerto = a solo player with an orchestra
fugue = one tune chases itself
oratorio = a holy story sung with no acting`,`
Who wrote The Four Seasons?|Vivaldi|Bach|Handel|It has poems to go with it.
Who wrote the Hallelujah Chorus?|Handel|Purcell|Bach|It is in Messiah, from 1741.
Why could a harpsichord not get slowly louder?|It plucks the same however you press|It was broken|It had no keys|The piano fixed that.
How many children did Bach have?|20|2|7|Several became composers too.
What was King George I’s river party music?|Water Music|River Rap|The Planets|Handel wrote it for boats on the Thames.`),
m('Classical: Mozart and Haydn','Clear, balanced and graceful.','top-hat',`
is a Classical composer|Haydn, Mozart, the young Beethoven|They wrote from about 1750 to 1820.
is typical of Classical music|balanced phrases, a clear tune, smooth crescendos, a piano|It feels tidy and light.`,`
Classical = music from about 1750 to 1820
symphony = a big piece for orchestra in four parts
sonata = a piece for one or two players
string quartet = two violins, a viola and a cello
movement = one part of a long piece
Alberti bass = a broken chord pattern in the left hand
patron = a rich person who paid for music`,`
How old was Mozart when he wrote his first pieces?|5|15|25|His father wrote them down.
How many symphonies did Haydn write?|Over 100|9|3|He is called the father of the symphony.
What is odd in Haydn’s Surprise Symphony?|A sudden loud chord|A dog barks|It has no end|To wake up the sleepers, people say.
Who plays in a string quartet?|Four people|Two people|Forty people|Quartet means four.
Which part of a symphony is usually slow?|The second|The first|The last|Fast, slow, dance, fast.`),
m('Romantic music: big feelings','Storms, love and moonlight.','red-heart',`
is a Romantic composer|Chopin, Tchaikovsky, Clara Schumann, Brahms|They wrote in the 1800s.
is typical of Romantic music|a huge orchestra, wide leaps, sudden mood changes, long tunes|It wears its heart on its sleeve.`,`
Romantic = music from about 1820 to 1900
rubato = pushing and pulling the time
nocturne = a piece about night
virtuoso = a dazzling player
Clara Schumann = a star pianist who also composed
Lied = a German art song
ballet = a story told in dance`,`
Who wrote Swan Lake and The Nutcracker?|Tchaikovsky|Chopin|Brahms|All danced on toes ever since.
Chopin wrote almost only for which instrument?|The piano|The horn|The harp|He was from Poland.
Beethoven wrote his Ninth when he was nearly...|deaf|blind|ninety|He felt the beat through the floor.
Why did orchestras get so big?|New instruments and bigger halls|Cheaper food|A law|They wanted a wide range of sound.
What does rubato feel like?|Breathing in and out|A clock|A march|It means robbed time in Italian.`),
m('Forms: ternary and rondo','A B A, like a sandwich.','sandwich',`
is ternary form|A B A, slice filling slice, tune new tune same tune|The first part comes back.
is rondo form|A B A C A, chorus verse chorus verse chorus|The main tune keeps coming home.`,`
binary form = A B
ternary form = A B A
rondo form = A B A C A
phrase = a musical sentence
contrast = a clear change
coda = an ending added on
da capo = go back to the beginning`,`
What form is Twinkle Twinkle?|Ternary|Rondo|Binary|“Twinkle”, “Up above”, “Twinkle”.
What do you change to make a good B part?|Key, speed or mood|The title|Nothing|It should feel like a new place.
In A B A C A, how many times do you hear A?|3|2|5|It is the home tune.
What does D.C. al Fine mean?|Go back to the start and stop at Fine|Play loud|Do it again for ever|Fine means end.
Which form has just two parts?|Binary|Rondo|Ternary|Bi means two.`),
m('Theme and variations','Same tune, new clothes.','kimono',`
is a way to vary a tune|change it to minor, add twirls, make it slower, swap the beat|You can still tell what it is.
is a famous set of variations|Mozart on Twinkle, Elgar’s Enigma, Rachmaninov on Paganini|One idea, many looks.`,`
theme = the main tune
variation = the tune changed
decorate = add extra notes
augmentation = make the notes longer
diminution = make the notes shorter
inversion of a tune = turn it upside down
Elgar = wrote the Enigma Variations`,`
You make each note twice as long. What is it?|Augmentation|Diminution|Inversion|It gets grand and slow.
Who is in Elgar’s Enigma Variations?|His friends, and a dog|Kings|Planets|Each is a picture in sound.
What must stay so we know the tune?|Some of its shape or chords|All of it|Nothing|Leave a clue.
How could you make a spooky one?|Minor, low and slow|Major, high and fast|Louder|Think about each element.
Which modern thing is like a variation?|A remix|A rest|A ringtone|A cover version is too.`),
m('Drumming from West Africa','The drum can talk.','long-drum',`
is a West African instrument|djembe, talking drum, kora, balafon|Each has a job in daily life.
is a djembe sound|bass, tone, slap|Three sounds, one skin.`,`
djembe = a drum shaped like a cup
master drummer = leads and gives signals
call and response = one plays, all answer
kora = a harp with 21 strings
talking drum = squeeze it to change the pitch
griot = a singer who keeps history
oral tradition = learned by ear, not from paper`,`
Where do you hit a djembe for a bass note?|The middle|The edge|The side|The tone is near the edge.
How do players know when to change?|A signal from the master drummer|A clock|A whistle blown by the crowd|Listen for the break.
What makes the djembe’s skin?|Goat skin, as a rule|Plastic|Paper|It is pulled tight with rope.
How did talking drums send news?|They copied the ups and downs of speech|By code numbers|By fire|Some African languages use pitch for meaning.
Why learn by ear?|Your body feels the rhythm|Paper is banned|It is slower|Most music in the world is learned so.`),
m('Samba','A street full of drums.','parrot',`
is a samba instrument|surdo, agogo, ganza, tamborim|The whole band is called a bateria.
is part of carnival|costumes, floats, dancers, a big parade|It is in Rio before Lent.`,`
surdo = the big bass drum that keeps the pulse
agogo = two bells
ganza = a shaker
bateria = a samba band
apito = the leader’s whistle
break = all stop or play a set pattern
samba reggae = a style from Bahia`,`
Which part is the heartbeat?|The surdo|The whistle|The bell|It is on beat 2, above all.
Samba grew from music brought by whom?|Enslaved Africans|Vikings|Romans|It mixed with music from Portugal.
How does the leader stop the band?|Whistle and hand signs|A light|A text|You must all watch.
Which word fits samba best?|Syncopated|Slow|Silent|It pushes ahead of the beat.
How big can a Rio bateria be?|250 to 300 players|10 players|4 players|You feel it in your ribs.`),
m('Reggae','Lean back on the off-beat.','palm-tree',`
is true of reggae|chords on the off-beat, a strong bass, a relaxed speed, words about justice|It came from Jamaica.
came before reggae in Jamaica|ska, rocksteady, mento|One led to the next.`,`
reggae = a Jamaican style from the late 1960s
off-beat = the “and” between the beats
skank = short guitar chords off the beat
one drop = a drum beat that leaves out beat 1
dub = a remix with echo and deep bass
Bob Marley = took reggae to the world
Rastafari = a faith often sung about in reggae`,`
Where do the guitar chords fall?|Off the beat|On beat 1|Only at the end|Say “one AND two AND”.
Which part carries the tune’s weight?|The bass|The flute|The violin|It is loud and full of gaps.
Which song says every little thing is gonna be alright?|Three Little Birds|Yesterday|Thriller|Bob Marley sang it in 1977.
What came first?|Ska|Reggae|Dub|Ska is fast and bouncy.
Who brought reggae to the UK?|Families from the Caribbean|The Beatles|The BBC alone|It grew in Brixton, Birmingham and more.`),
m('Raga and tala','A mood, a time of day, a cycle.','sunrise',`
is an Indian instrument|sitar, tabla, tanpura, bansuri|It is used in classical music.
is part of a raga performance|alap, jor, jhala, gat|It goes from slow to fast.`,`
raga = a set of notes with its own mood
tala = a cycle of beats
sitar = a long-necked string instrument
tabla = a pair of hand drums
tanpura = plays the drone
alap = the slow start with no beat
bansuri = a bamboo flute`,`
How many beats are in teental?|16|4|7|4 + 4 + 4 + 4.
What does the tanpura do?|Holds a drone all through|Plays the tune|Keeps time|It is the floor under the music.
Why play some ragas only at dawn?|Each fits a time and a mood|It is a law|Birds help|Some are for rain!
Is a raga written out in full?|No, players make it up inside rules|Yes|Only the end|It can last for hours.
Who made the sitar famous in the West?|Ravi Shankar|Bob Marley|Mozart|He taught George Harrison.`),
m('Music of China','Five notes and silk strings.','red-paper-lantern',`
is a Chinese instrument|erhu, pipa, guzheng, dizi|Some are over 2,000 years old.
is heard at Chinese New Year|drums, gongs, cymbals|They go with the lion dance.`,`
erhu = a two-string fiddle
pipa = a lute shaped like a pear
guzheng = a long zither you pluck
dizi = a bamboo flute with a buzzing skin
Beijing opera = songs, acting and acrobats
pentatonic = five notes
bend = push a string to slide the pitch`,`
Where is the bow on an erhu?|Between the two strings|On the wall|There is none|It never comes off.
What drives the lion in a lion dance?|The drum|The flute|A song|The drummer follows the lion too.
Which scale do many Chinese tunes use?|Pentatonic|Chromatic|Blues|You can try it on the black keys.
What does face paint mean in Beijing opera?|The kind of person|The time|Nothing|Red is brave and loyal.
Which piano star is from Shenyang in China?|Lang Lang|Chopin|Ravi Shankar|He began when he was 3.`),
m('Celtic and folk tunes','Reels, jigs and a floor that shakes.','shamrock',`
is a dance tune|jig, reel, hornpipe|You can’t keep still.
is a Celtic instrument|fiddle, bodhrán, uilleann pipes, tin whistle, harp|It is heard in a session.`,`
jig = a dance with six quavers in a bar
reel = a fast dance in 4
bodhrán = an Irish frame drum
session = players meet and join in
ceilidh = a party with dancing and music
drone pipe = holds one note on the bagpipes
aural = learned by ear`,`
How do you feel a jig?|Two big beats, each split in three|Four equal beats|Three slow beats|Say “jig-ge-ty jig-ge-ty”.
Which instrument is on Ireland’s coins?|The harp|The fiddle|The drum|It is on the passport too.
What is a ceilidh caller’s job?|To call out the dance steps|To phone people|To sing low|No one gets lost.
Who owns an old folk tune?|Nobody: it was passed on|The king|A shop|So each player can change it.
Why does a tune have a “turn”?|The second part goes higher or changes|To stop|To tune up|A part twice, then B part twice.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term: popular music and making your own ---- */
m('Blues and rock and roll','Twelve bars that shook the world.','electric-plug',`
is a rock and roll star|Chuck Berry, Little Richard, Elvis Presley, Sister Rosetta Tharpe|They changed the 1950s.
is in the 12-bar blues in C|the chord of C, the chord of F, the chord of G|Only three chords are used.`,`
12-bar blues = twelve bars with three chords
blue note = a note bent a little flat
rock and roll = fast dance music from the 1950s
backbeat = a strong 2 and 4
improvise = make it up as you play
electric guitar = needs an amplifier
teenager = a word that took off at that time`,`
Which bars start a 12-bar blues in C?|C C C C|C F G C|G G G G|Four bars at home.
What two styles met in rock and roll?|Rhythm and blues with country|Opera and jazz|Folk and techno|Black musicians led the way.
Who played electric gospel guitar in the 1930s and 1940s?|Sister Rosetta Tharpe|Elvis|John Lennon|She is called the godmother of rock and roll.
What did some parents think of it?|It was too wild|It was too slow|It was too old|Teens liked it even more.
Which Chuck Berry song went into space on Voyager?|Johnny B. Goode|Hound Dog|Yellow Submarine|It is on the Golden Record.`),
m('The Beatles and the studio','Four lads and a tape machine.','guitar',`
was a Beatle|Ringo, George, Paul, John|They were from Liverpool.
is a studio trick|playing tape backwards, singing twice, tape loops, close mics|They made the studio an instrument.`,`
the Beatles = John, Paul, George and Ringo
George Martin = their producer
Abbey Road = their studio in London
double-tracking = record the same part twice
multitrack = record parts one by one
album = a set of songs
producer = shapes how a record sounds`,`
Which song has only a string group behind the singer?|Eleanor Rigby|Twist and Shout|Help!|There is no guitar or drum.
What does multitrack let you do?|Add parts one at a time|Play faster|Sing in tune|One person can be a whole band.
Which instrument did George Harrison learn in India?|The sitar|The tabla|The flute|Listen to Norwegian Wood.
When did they break up?|1970|1960|1980|They had only been famous for about seven years.
What was used to finish Now and Then in 2023?|A computer that cleaned John’s voice|A robot singer|A new Beatle|AI picked his voice out of an old tape.`),
m('Soul, funk and disco','Get on the one, get on the floor.','dizzy',`
is a soul, funk or disco star|Aretha Franklin, James Brown, Chic, Stevie Wonder|You know the grooves.
is a sound of disco|four beats on the kick drum, strings, wah guitar, open hi-hat|It never stops for breath.`,`
soul = gospel feeling with pop words
funk = groove first, tune second
disco = dance music of the 1970s
four on the floor = kick drum on each beat
slap bass = hit and pull the string
horn section = trumpets, saxes and trombones
hi-hat = two cymbals on a stand`,`
What did James Brown say to stress?|The one|The two|The end|“Get on the one!”
Who sang Respect?|Aretha Franklin|Madonna|Adele|It became a song for rights.
About how fast is disco?|120 beats a minute|40 beats a minute|300 beats a minute|It is good for chest pushes in CPR too!
Which song helps you do CPR at the right speed?|Stayin’ Alive|Yesterday|Silent Night|It is about 103 beats a minute.
What grew out of disco in Chicago?|House music|Opera|Ska|DJs used drum machines.`),
m('Hip hop','Two turntables and a microphone.','microphone',`
is an element of hip hop|DJing, rapping, breaking, graffiti|There are four of them, some say five.
is a rap skill|flow, rhyme, breath control, wordplay|You must practise.`,`
hip hop = born in the Bronx, New York, in the 1970s
DJ Kool Herc = made the break last longer with two records
MC = the person who raps
sample = a bit of an old record used again
flow = how words ride the beat
bar in rap = one line of about four beats
beatboxing = drum sounds made with the mouth`,`
When was Kool Herc’s famous party?|1973|1953|2003|It was for his sister, back to school.
What is a break?|The part where only drums play|A rest|A crash|Dancers waited for it.
What do you need to use someone’s sample?|Permission|A louder beat|Nothing|You may have to share the money.
Which one is an internal rhyme?|I scan the plan and stand|cat ... hat at line ends|No rhyme at all|The rhymes come inside the line.
Which sport of hip hop was in the 2024 Olympics?|Breaking|Rapping|Graffiti|It was in Paris.`),
m('Loops and sequencing','Click, drag, listen, change.','desktop-computer',`
is something in a music program|a track, a loop, a mixer, a piano roll|You use it to build a song.
is an effect|reverb, delay, distortion, filter|It changes the sound.`,`
DAW = a program to record and mix music
MIDI = note data, not sound
loop = a bit that repeats with no gap
quantise = snap notes to the beat
reverb = sounds as if in a big room
mix = set the level of each part
BPM = beats per minute`,`
Your loops clash. What do you check?|The key and the BPM|The colour|The file name|They must match.
What does quantise fix?|Timing|Tuning|Volume|Too much sounds like a robot.
You want a voice in a cave. What do you add?|Reverb|Distortion|A filter|It adds echoes.
How do you keep a loop from getting dull?|Add or take away a part every 4 or 8 bars|Make it louder|Leave it|Ears love small changes.
What does panning do?|Moves sound left or right|Cooks it|Makes it high|Use headphones to hear it.`),
m('Music for games','It must loop, react and never annoy.','video-game',`
is true of game music|it can loop, it changes when danger comes, early music had few voices|It reacts to the player.
is a game sound that tells you something|a coin ping, a low health beep, a level-up tune|You learn it fast.`,`
adaptive music = changes with what you do
chiptune = music from old game chips
Koji Kondo = wrote the Mario and Zelda tunes
layering = adding parts as the action grows
seamless loop = you cannot hear the join
sting = a very short musical shock
sound effect = a noise for an action`,`
How many notes could an early game chip play at once?|About three, and noise|A hundred|None|So tunes had to be clever.
How do you show danger in a game?|Add drums and speed up|Play a lullaby|Stop the game|Your heart speeds up as well.
What makes a good loop?|The end leads back to the start|A big finish|A long fade|You may hear it 50 times.
Where can you hear game music now?|In concert halls|Only at home|Nowhere|Orchestras play whole nights of it.
What should be loudest in a mix?|The sound the player needs to hear|The music|The wind|A clue is no good if it is hidden.`),
m('Jingles and adverts','Five notes worth millions.','television',`
makes a good jingle|short, easy to sing, says the name, one clear mood|It sticks.
is a choice for an advert’s music|slow strings for sad, fast beat for sport, ukulele for friendly|It sells a feeling.`,`
jingle = a short song for a product
sound logo = two to five notes that mean a brand
earworm = a tune stuck in your head
target audience = who it is for
slogan = a short line for a brand
voice-over = speech over music
sync = when music is used with film`,`
How long is most sound logos?|About 3 seconds|A minute|An hour|You know it before you see it.
Which interval jumps out most?|A big leap|The same note|A tiny step|Then step back down.
What do you decide first?|Who it is for|The key|The volume|A toy and a bank need different songs.
How do you get rid of an earworm?|Sing it to the end, or chew gum|Shout|You cannot|Scientists have tested gum!
What does music do for a slow supermarket?|Slow music makes people stay longer|Nothing|It cools the food|Tests have shown it.`),
m('Voices: a cappella and beatbox','Your body is the band.','speech-balloon',`
is a voice type|soprano, alto, tenor, bass|From high to low.
helps you sing well|stand tall, breathe low, warm up, drink water|Look after your voice.`,`
a cappella = singing with no instruments
soprano = a high voice
bass = the lowest voice
harmony = notes that fit together
barbershop = close harmony for four
diaphragm = the muscle under your lungs
head voice = light, high singing`,`
Which three sounds start beatboxing?|b, t, k|a, e, i|m, n, l|Boots and cats and boots and cats!
Why do voices change in the teens?|The vocal cords grow|You shout too much|You eat more|It is normal. Go gently.
Which group is famous for Zulu harmony?|Ladysmith Black Mambazo|The Beatles|Queen|They sang with Paul Simon.
Where should your breath go?|Low, so your belly moves|High, so shoulders rise|In your cheeks|It gives a longer note.
What do you sing if you lose your part?|Listen, wait and join in again|Any note|Louder|Learn your first note well.`),
m('Write a song','Say one true thing.','pen',`
is a good place to find a song idea|a diary, a row with a friend, a news story, a view from a bus|Songs are all around you.
is a rhyme pattern|AABB, ABAB, ABCB|Letters show which lines rhyme.`,`
lyrics = the words of a song
rhyme scheme = the pattern of rhymes
near rhyme = almost rhymes, like home and alone
title = often the hook
melody shape = how the tune goes up and down
syllable count = keeps lines the same length
demo = a rough first recording`,`
Where does the title often go?|In the chorus|In verse 2|Nowhere|You hear it again and again.
Which line shows and does not tell?|Your coat still hangs behind the door|I am sad|I miss you a lot|It lets us feel it.
Verse is low. What should the chorus do?|Lift higher|Go lower|Stop|It gives a rush.
Your line has too many words. What do you do?|Cut the small words|Sing faster always|Add a bar for each|Say it as if you were talking.
How do most writers finish a song?|They change it many times|First go|They never do|Leave it a day and come back.`),
m('Music and your brain','A workout you cannot see.','brain',`
is something music can do|help you remember, calm you, bring people together, help a stroke patient speak|Doctors use it.
is a way to look after your ears|turn it down, take breaks, wear earplugs at gigs|Damage does not heal.`,`
music therapy = using music to help people feel better
synaesthesia = seeing colours when you hear sounds
perfect pitch = name a note with no help
memory = what a song can bring back
decibel = how loud
tinnitus = ringing in the ears
dopamine = a feel-good chemical in the brain`,`
Why can people with memory loss still sing?|Music is stored in many parts of the brain|They are pretending|It is magic|A song can bring them back for a time.
How long is it safe to listen at 100 decibels?|About 15 minutes or less|All day|A week|That is as loud as a club.
Why do some songs give you goosebumps?|A surprise or a big change|It is cold|It is too loud|Your brain gives you a reward.
Does music make you better at maths?|Practice helps focus, but it is not magic|Yes, at once|It makes you worse|Learn it because you love it.
Who had synaesthesia?|The composer Messiaen|Everyone|No one|He wrote colours in his music.`),
m('Rehearse and perform','Slow, right, then fast.','performing-arts',`
helps a rehearsal|a plan, a tuned set of instruments, listening, fixing one thing|You get more done.
wastes a rehearsal|playing over each other, always from the top, phones|Time runs out.`,`
rehearsal = practice with the group
ensemble = a group who play together
balance = no one is too loud
cue = a sign to come in
stage fright = nerves before you play
encore = one more at the end
applause = clapping`,`
You go wrong on stage. What do you do?|Keep going|Stop and start again|Say sorry|Most people will not notice.
Your hands shake. What helps?|Slow deep breaths|Coffee|Running off|Nerves mean you care.
Who comes in together best?|People who look and breathe together|People with eyes shut|The loudest|A breath is a cue.
How do you check the balance?|One person listens from the back|Guess|Play louder|You hear what the crowd will hear.
What do you do at the end?|Bow or smile, and thank the group|Run|Groan|Even if it went wrong!`),
m('Year 7 music quiz','Can you hear it all now?','trophy',`
is an Italian speed word|allegro, andante, largo, presto|It tells you how fast.
is an Italian loudness word|forte, piano, mezzo forte, fortissimo|It tells you how loud.`,`
allegro = fast
andante = at a walking speed
largo = very slow
forte = loud
piano = soft
legato = smooth
diminuendo = getting softer`,`
What does pp mean?|Very soft|Very loud|Play twice|Pianissimo.
Which one is in time order?|Baroque, Classical, Romantic|Romantic, Baroque, Classical|Classical, Baroque, Romantic|1600, 1750, 1820, more or less.
Which chord is A C E?|A minor|C major|A major|It is all white keys.
How many beats is a dotted minim?|3|2|4|2 + 1 = 3
Which island gave us reggae?|Jamaica|Ireland|Cuba|And ska before it.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].music.days=1;

COURSE[7].pe=[
/* ---- autumn term: your body, then invasion games ---- */
p('What is fitness?','Eleven parts. You need them all a bit.','person-running',`
is part of health fitness|stamina, strength, flexibility, muscular endurance|It keeps your body well.
is part of skill fitness|balance, agility, coordination, reaction time, power|It helps you play well.`,`
cardiovascular endurance = keep going for a long time
muscular endurance = use a muscle again and again
agility = change direction fast
power = strength and speed together
flexibility = how far a joint can move
coordination = use two body parts together
reaction time = how fast you respond`,`
What does a goalkeeper need most?|Reaction time|Stamina|A tan|The ball may take half a second.
What does a marathon runner need most?|Cardiovascular endurance|Power|Reaction time|It is over 42 km.
What does a high jumper need most?|Power|Muscular endurance|Stamina|One huge push.
How much exercise should you get a day at your age?|About 60 minutes|5 minutes|5 hours|It can be in small bits.
Which one shows agility?|Dodging a tackle|Holding a plank|Lifting a box|Fast and under control.`),
p('Fitness testing','Know your score, then beat it.','stopwatch',`
is a fitness test|the bleep test, the sit and reach, the Illinois run, the standing long jump|Each checks one part of fitness.
makes a test fair|same warm up, same shoes, same floor, full effort|Then you can compare.`,`
bleep test = tests stamina with 20 m runs
sit and reach = tests flexibility
Illinois agility run = tests agility
standing long jump = tests leg power
ruler drop = tests reaction time
baseline = your first score
personal best = your top score so far`,`
Which test is for flexibility?|Sit and reach|Bleep test|Ruler drop|You slide a marker with your fingers.
How far is each run in the bleep test?|20 m|50 m|5 m|The bleeps get faster.
You drop from 18 cm to 12 cm in the ruler drop. Is that better?|Yes|No|It is the same|You caught it sooner.
Who should you compare with most?|Yourself last time|The fastest pupil|A pro|People grow at different times.
How often should you test again?|About every six weeks|Each day|Never|Your body needs time to change.`),
p('Warm up like an athlete','Raise, move, stretch, get ready.','fire',`
belongs in a warm up|jogging, arm circles, leg swings, short sprints|It gets you ready.
belongs in a cool down|walking, long held stretches, slow deep breaths|It brings you back to rest.`,`
pulse raiser = gets the heart going
mobility = moves your joints
dynamic stretch = stretch while you move
static stretch = hold it still
cool down = go slowly back to rest
synovial fluid = oil for your joints
lactic acid = builds up when you work very hard`,`
Which stretch is best before a sprint?|Leg swings|Holding for 30 seconds|Lying down|Moving stretches keep you springy.
How long should you hold a stretch at the end?|15 to 30 seconds|1 second|10 minutes|Breathe, and do not bounce.
What does a warm up do to muscles?|More blood and heat gets there|Shrinks them|Cools them|Cold muscles tear more easily.
What is the last part of a warm up?|Skills at game speed|Lunch|Sitting|So the first pass is a good one.
Who can lead a warm up?|You|Only the coach|Only the captain|Try it with four friends.`),
p('Invasion games: space','Make it big with the ball. Make it small without.','soccer-ball',`
helps when you attack|spread wide, move after you pass, make a triangle, look up|You find space.
helps when you defend|stay goal side, close down fast, mark, talk|You take space away.`,`
invasion game = you attack the other team’s end
possession = your team has the ball
width = using the sides
support = give the ball carrier someone to pass to
transition = the moment the ball changes sides
counter-attack = attack fast when you win it
overload = more of you than of them`,`
Two attackers meet one defender. What is best?|Draw them in, then pass|Shoot from far away|Stop|This is a 2 v 1.
What do you do just after you pass?|Move to a new space|Stand and look|Sit|Give and go.
What does goal side mean?|Between your player and your goal|Behind the goal|On the wing|You can see both.
Your team loses the ball. What first?|Get back or press at once|Argue|Rest|The first five seconds matter most.
Which of these is an invasion game?|Netball|Tennis|Cricket|You go into their half.`),
p('Football: play smarter','Head up, first touch, quick feet.','goal-net',`
is a way to beat a player|a step over, a change of speed, a one-two, a drag back|You unbalance them.
is a rule in football|no hands unless you are the keeper, offside, throw-in with both hands|The referee looks for it.`,`
first touch = how you control the ball
instep = the laces part of your boot
offside = too close to goal when the ball is played
one-two = pass and get it back
jockey = hold them up without a tackle
set piece = a free kick, corner or penalty
formation = how the team lines up`,`
Which foot part gives the best short pass?|The inside|The toe|The heel|It is flat and wide.
In a 4-3-3, how many defenders are there?|4|3|10|Read it from the back.
Where does your standing foot go when you shoot?|Next to the ball|Far behind|In front of the ball|Point it at the goal.
Can you be offside from a throw-in?|No|Yes|Only at night|Nor from a corner or goal kick.
What do you do when you jockey?|Stay side on and be patient|Dive in|Turn your back|Wait for a bad touch.`),
p('Rugby: tackle with care','Cheek to cheek, wrap and hold.','rugby-football',`
is a safe tackle|head to the side, arms wrapped round, low and strong, eyes open|You protect both of you.
is an unsafe tackle|round the neck, a trip, no arms, in the air|You will be sent off.`,`
try = touch the ball down over the line
conversion = a kick after a try
knock-on = the ball goes forward off your hands
ruck = players over a ball on the ground
scrum = both packs push for the ball
line-out = the throw from the side
offload = pass out of a tackle`,`
In rugby union, how many points is a try?|5|7|3|The conversion adds 2.
Which way may you pass?|Sideways or back|Forward|Any way|Run on to it at speed.
Where should your head be in a tackle?|To the side, behind their body|In front|Down|Never lead with your head.
What must you do when you are tackled?|Let go of the ball|Keep it|Throw it forward|Place it back for your team.
How many are in a rugby union team?|15|11|13|Rugby league has 13.`),
p('Netball: land, look, pass','Three seconds. Go!','stopwatch',`
is a netball pass|chest, shoulder, bounce, overhead|Pick it for the space you have.
is a netball position|centre, goal keeper, wing attack, goal shooter|It is on your bib.`,`
pivot = turn on your landing foot
footwork = the rule about steps
contact = touching or pushing a player
obstruction = being closer than 0.9 m
centre pass = starts the game
dodge = fake one way, go the other
circle = where shots are taken`,`
How long can you hold the ball?|3 seconds|10 seconds|1 minute|So look before you land.
You land on your left foot. Which foot may you move?|The right|The left|Neither|The left is your pivot.
Who can shoot?|GS and GA|All of them|WA and C|Goal shooter and goal attack.
How far away must a marker stand?|0.9 m|3 m|10 cm|Arms can reach over.
When do you jump for the pass?|To meet it|To wait for it|Never|The one who goes to it gets it.`),
p('Basketball: dribble, drive, shoot','Eyes up, not on the ball.','basketball',`
breaks a basketball rule|double dribble, travelling, holding for 5 seconds when marked|The other team gets the ball.
is a basketball shot|lay-up, set shot, jump shot, hook shot|Pick it for how close you are.`,`
double dribble = stop, then dribble again
travelling = too many steps with no bounce
lay-up = a running shot off the board
rebound = win the ball after a missed shot
triple threat = ready to pass, shoot or dribble
man-to-man = each marks one player
fast break = attack before they get back`,`
What part of the hand do you dribble with?|Finger pads|Palm|Fist|You have more control.
What does BEEF stand for in shooting?|Balance, eyes, elbow, follow through|Big, easy, even, fast|Ball, end, edge, foot|Finish with a “wave goodbye”.
How many points is a shot from outside the arc?|3|2|1|A free throw is 1.
Where do you aim a lay-up?|The top corner of the small square|The rim|The floor|It drops in off the board.
Which hand do you dribble with going right?|The right|The left|Both|Keep your body between ball and defender.`),
p('Hockey: strong stick, low body','Left hand turns, right hand slides.','field-hockey',`
is a hockey skill|push pass, Indian dribble, block tackle, slap hit|It takes lots of practice.
is a danger in hockey|a stick swung high, a ball lifted at someone, no shin pads|The umpire will blow.`,`
push pass = no backswing, a firm push
Indian dribble = pull the ball from side to side
block tackle = stick flat on the ground
reverse stick = turn it over to use the flat side
D = the shooting circle
umpire = the referee in hockey
bully-off = restarts the game with stick taps`,`
Which hand is at the top of the stick?|The left|The right|Either|All sticks are right-handed.
Which side of the stick may hit the ball?|The flat side|The round side|Any side|And its edge for some hits.
From where can you score?|Inside the D|Anywhere|Behind halfway|A shot from outside does not count.
Why bend your knees?|Low and balanced|To hide|To rest|You can reach further.
How many are in a hockey team on the pitch?|11|7|15|One is the goalkeeper.`),
p('Handball','Three steps, three seconds, bang!','bullseye',`
is allowed in handball|three steps with the ball, a jump shot, a bounce pass|It keeps the game fast.
is not allowed in handball|kicking the ball, going in the goal area, pulling an arm|You lose the ball.`,`
goal area = only the keeper goes in, 6 m
jump shot = leap over the line and shoot
wing = the player at the side
pivot player = works close to the line
seven-metre throw = like a penalty
passive play = wasting time in attack
fake shot = pretend, then pass`,`
How many are in a handball team on court?|7|5|11|Six and a keeper.
How long can you hold the ball?|3 seconds|10 seconds|As long as you like|The same as netball.
Can you jump into the goal area to shoot?|Yes, if you let go before you land|No|Only the captain|So shooters fly!
Which other sports is it like?|Football and basketball mixed|Golf and darts|Judo|It is huge in Germany, Denmark and France.
What does a defender do with arms up?|Blocks the shot|Asks a question|Gives up|Make yourself wide.`),
p('Gymnastics: balance with others','Hips over knees, hands over wrists.','person-cartwheeling',`
is a counterbalance idea|push against each other, share the weight, keep your middle tight|You need trust.
is a counter tension idea|pull away from each other, hold wrists, lean back|You would fall if you let go.`,`
base = holds the weight
flyer = is held up
spotter = stands by to help
core = your middle muscles
wrist grip = hold each other’s wrists
points and patches = small or big body parts on the floor
sequence = moves joined together`,`
Where may you put your weight on a partner?|Hips or shoulders|The middle of the back|The neck|Bones hold weight best.
What must a base have?|Straight arms and a flat back|Bent arms|Eyes shut|Stack your bones.
Which has more stability?|A wide low base|A tall thin one|One toe|More floor under you.
How do you get out of a balance?|Slowly and as planned|Jump off|Let go|Say what you will do.
What joins two balances well?|A roll or a turn|A walk|A chat|It should flow.`),
p('Dance: make a piece','Action, space, time, relationship.','ballet-shoes',`
is a way to change a dance phrase|do it slower, turn it round, make it bigger, do it in canon|One phrase can become ten.
is a dance action|jump, turn, gesture, travel, stillness|What your body does.`,`
choreographer = makes up the dance
motif = a short phrase that comes back
canon = one after another
unison = all together
level = high, middle or low
dynamics = how you move, sharp or soft
formation = the shape the group makes`,`
You start two counts after your friend. What is it?|Canon|Unison|Solo|Like a wave.
How do you start with a poem?|Pick strong words and move them|Read it fast|Count letters|Crack. Drift. Curl.
Why use stillness?|It makes people look|You are tired|You forgot|It is like a rest in music.
Whose Swan Lake had male swans?|Matthew Bourne’s|Shakespeare’s|Elvis’s|It opened in 1995.
What makes a strong ending?|A clear held shape|Walking off|A shrug|Hold it for three counts.`),
p('Fair play and respect','How you win matters.','handshake',`
is good sportsmanship|own up to a touch, help someone up, thank the referee, play hard and fair|People remember it.
is bad sportsmanship|diving, laughing at a miss, time wasting, shouting at the referee|It spoils the game.`,`
sportsmanship = being fair and kind in sport
gamesmanship = bending rules to win
etiquette = the good manners of a sport
doping = using banned drugs
sin bin = sent off for a few minutes
fair play award = given for good behaviour
WADA = fights drugs in sport`,`
Who kicks the ball out when someone is hurt?|The team that has it|The crowd|Nobody|Then they get it back.
Why is doping wrong?|It is unfair and harms health|It is slow|It costs little|Athletes can lose their medals.
The referee gets one wrong. What do you do?|Play on|Shout|Walk off|They have one second to choose.
What do both teams do at the end?|Shake hands|Swap coaches|Leave at once|Win or lose.
Who carried her rival over the line, Olympic runners style?|Nikki Hamblin helped Abbey D’Agostino in 2016|Usain Bolt|Mo Farah|They both fell, and finished together.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: nets, health, water and maps ---- */
p('Train smart','Overload a little, rest a lot.','flexed-biceps',`
is a way to train|circuits, interval runs, long slow runs, weights, plyometrics|Each builds one thing best.
is a rule of training|do a bit more each time, train for your sport, rest, mix it up|It keeps you getting better.`,`
overload = a bit more than you are used to
specificity = train for what you need
progression = build up step by step
reversibility = stop, and you lose it
interval training = hard, easy, hard, easy
continuous training = keep going with no stop
FITT = frequency, intensity, time, type`,`
What does the I in FITT mean?|How hard|How often|How long|Intensity.
Which training suits a football player best?|Intervals|Only long slow jogs|Only stretching|The game stops and starts.
You were ill for a month. What will you notice?|You are less fit|You are fitter|No change|Start gently again.
When does a muscle get stronger?|While it rests and mends|While you lift|While you sleep in class|So take rest days.
Which one is progression?|10 minutes, then 12, then 14|10, then 60, then 0|10 for ever|Small steps stop you being hurt.`),
p('Heart rate zones','Find your number.','anatomical-heart',`
is hard exercise|a sprint, a hill run, a tough set of burpees|You cannot chat.
is easy exercise|a walk, gentle stretching, a slow swim|You can sing.`,`
resting heart rate = beats a minute when you are still
maximum heart rate = about 220 minus your age
training zone = 60% to 80% of your maximum
recovery rate = how fast it goes back down
aerobic = with oxygen, long and steady
anaerobic = without enough oxygen, short and hard
radial pulse = felt at the wrist`,`
You are 12. What is your maximum, more or less?|208|180|232|220 − 12 = 208
You count 20 beats in 15 seconds. What is your heart rate?|80|20|300|20 × 4 = 80
What is 60% of 200?|120|160|100|10% is 20, so 6 × 20.
Whose resting rate is lower?|A trained runner|An unfit person|Both the same|A strong heart pumps more each beat.
Which one is anaerobic?|A 100 m sprint|A 10 km run|A walk|It is over before the oxygen arrives.`),
p('Badminton','Long, short, then smash.','badminton',`
is a badminton shot|clear, drop, smash, net shot|Mix them up.
is a fault in badminton|hitting it twice, touching the net, serving above the waist|You lose the point.`,`
shuttlecock = the thing you hit
clear = high and deep to the back
drop shot = just falls over the net
smash = steep and hard
ready position = racket up, knees bent
base = the middle spot you go back to
rally = shots back and forth`,`
You play a clear. Where should it land?|Near the back line|In the net|By the post|It gives you time.
Where do you go after each shot?|Back to base|Stay there|To the net each time|Be ready for all corners.
How many points win a game?|21|15|11|You must lead by 2.
What is the best serve in doubles?|Low and short|High and slow|Out|They cannot smash it.
How fast can a smash go?|Over 400 km/h|40 km/h|100 km/h|It slows down very fast, too.`),
p('Table tennis','Small ball, big spin.','ping-pong',`
is a table tennis stroke|forehand drive, backhand push, chop, topspin loop|Each has its own spin.
is a rule in table tennis|let it bounce once, serve from an open hand, first to 11|Know it before you play.`,`
topspin = the ball dips and jumps on
backspin = the ball slows and stays low
push = a gentle backspin shot
drive = a flat, firm hit
let = play the point again
shakehand grip = hold it like a handshake
deuce = 10 points each`,`
How high must you throw the ball to serve?|At least 16 cm|1 metre|Not at all|Throw it up from a flat palm.
How often do you swap the serve?|Every 2 points|Every 5 points|Never|At 10–10 it is every point.
The ball has backspin. What do you do?|Open the bat and push|Smash down|Close your eyes|Or it will go in the net.
Do you hit the ball before it bounces?|No, let it bounce once on your side|Yes|If you like|You lose the point if you volley.
How do you get topspin?|Brush up the back of the ball|Hit it flat|Cut under it|Low to high.`),
p('Trampolining','Tight middle, eyes on the edge.','kangaroo',`
is a trampoline shape|tuck, pike, straddle|Make it at the top of the bounce.
is a safety rule on a trampoline|one at a time, no shoes, spotters round the edge, learn to stop first|It can go wrong fast.`,`
tuck = knees to chest
pike = legs straight and together in front
straddle = legs wide in front
seat drop = land sitting with legs straight
killing the bounce = bend your knees to stop
routine = ten moves in a row
half twist = turn to face the other way`,`
What is the first skill you learn?|How to stop|A somersault|A seat drop|Bend your knees as you land.
When do you make the shape?|At the top|On the bed|On the way down|You have most time there.
Where do your hands go in a seat drop?|By your hips, fingers to your toes|Behind you, fingers back|On your head|It saves your wrists.
How many moves are in a competition routine?|10|3|50|All in a row, with no extra bounce.
Where should you look?|The end of the bed|At the ceiling|At your friends|It helps you stay in the middle.`),
p('Food and drink for sport','Fuel, build, refill.','banana',`
is good fuel before a game|porridge, pasta, a banana, toast|It has carbohydrate.
helps you mend after a game|milk, chicken and rice, beans, yoghurt|It has protein and more.`,`
carbohydrate = your main fuel
hydration = having enough water
dehydration = not enough water in the body
energy balance = food in matches energy out
protein = mends muscle
glycogen = sugar stored in muscle
isotonic drink = water, salt and sugar`,`
When should you eat a big meal before sport?|2 to 3 hours before|2 minutes before|During|Your body needs time.
You feel dizzy with a dry mouth. What do you need?|Water|Sweets|More running|You are dehydrated.
Do you need a sports drink for 30 minutes of PE?|No, water is best|Yes|Two of them|They are full of sugar.
What does an athlete eat the night before a race?|Pasta or rice|Only salad|Nothing|It fills the muscle store.
Which one is a snack with long-lasting energy?|An oat bar|A lolly|Cola|Oats let sugar out slowly.`),
p('Sleep, screens and stress','Rest is training too.','bed',`
helps you sleep|a dark room, no phone in bed, the same time each night, a warm bath|Your brain gets the message.
stops you sleeping|cola at night, games in bed, a bright light, a row|Your brain stays on.`,`
melatonin = the hormone that makes you sleepy
recovery = when the body mends
mental health = how you think and feel
endorphins = feel-good chemicals from exercise
mindfulness = noticing right now
burnout = worn out by too much
routine = the same steps each day`,`
How much sleep do you need at 11 to 12?|9 to 12 hours|5 hours|15 hours|You grow while you sleep.
What does exercise do for your mood?|Lifts it|Drops it|Nothing|Even a 10 minute walk helps.
You are worried before a match. What helps?|Breathe out slowly and think of one job|Skip it|Shout|Long breaths out calm the body.
Who should you tell if you feel low for a long time?|An adult you trust|Nobody|A stranger online|It is brave, not weak.
Why keep a phone out of the bedroom?|Light and alerts wake your brain|It is heavy|It snores|Use an old clock.`),
p('Injuries and first aid','Stop, look, help.','adhesive-bandage',`
is a soft tissue injury|a sprain, a strain, a bruise|Muscle, ligament or skin is hurt.
is an emergency|not breathing, a blow to the head with sickness, heavy bleeding|Call 999.`,`
sprain = a hurt ligament
strain = a hurt muscle or tendon
RICE = rest, ice, compress, raise
fracture = a broken bone
concussion = the brain is shaken
recovery position = on the side, so they can breathe
CPR = chest pushes and breaths`,`
What do you do first at an accident?|Check it is safe|Run up|Take a video|You cannot help if you get hurt.
A player hits their head and feels sick. What next?|Off the pitch, and no more play|Play on|Have a snack|If in doubt, sit them out.
How long do you put ice on, wrapped in a cloth?|About 15 to 20 minutes|2 hours|2 seconds|Never put ice right on skin.
How fast are chest pushes in CPR?|100 to 120 a minute|20 a minute|300 a minute|The speed of Stayin’ Alive.
Which number do you call in the UK?|999|911|101|112 works too.`),
p('Swimming: strokes and safety','Long, smooth, breathe.','person-swimming',`
is a swimming stroke|front crawl, breaststroke, backstroke, butterfly|There are four in races.
keeps you safe in cold water|float first, get your breath, wear a life jacket, do not jump in|Cold can shock you.`,`
bilateral breathing = breathe on both sides
streamline = long and thin in the water
flutter kick = small fast kicks
sculling = small hand moves to stay up
tread water = stay up in one place
cold water shock = makes you gasp
tumble turn = a fast flip at the wall`,`
You fall into cold water. What do you do?|Float on your back|Swim hard|Shout and wave both arms|Float to live. The shock goes in a minute or so.
Someone is in trouble in a lake. What do you do?|Call 999 and throw something that floats|Jump in|Go home|Reach or throw, do not go.
Where do you look in front crawl?|Down at the bottom|Ahead|At the roof|It keeps your hips up.
Which stroke is slowest?|Breaststroke|Front crawl|Butterfly|Front crawl is fastest.
What order is an individual medley?|Fly, back, breast, free|Free, fly, back, breast|Back, breast, fly, free|Butterfly comes first.`),
p('Orienteering','A map, a compass and your brain.','compass',`
is on an orienteering map|black for rocks and paths, blue for water, green for thick wood|The colours are a code.
helps you when you are lost|stop, turn the map to match, find a big feature, go back to the last sure place|Do not just run.`,`
control = an orange and white marker
set the map = turn it to match the land
bearing = a direction in degrees
handrail = a path or wall to follow
pacing = counting steps to know how far
attack point = an easy spot near the control
contour = joins places of the same height`,`
East as a bearing is...|090°|180°|270°|North 0, east 90, south 180, west 270.
What does white mean on an orienteering map?|Open wood you can run in|Snow|Water|Dark green means fight!
You take 60 double paces for 100 m. How many for 250 m?|150|120|300|60 × 2.5
What does your thumb do?|Marks where you are on the map|Points north|Nothing|Move it as you go.
What is a score event?|Find as many as you can in a set time|A race in one order|A football match|Plan your route by points.`),
p('Yoga and Pilates','Slow is strong.','person-in-lotus-position',`
is a yoga pose|downward dog, cobra, tree, warrior|Hold it and breathe.
is a Pilates idea|a strong core, slow control, a long spine|Joseph Pilates made it.`,`
yoga = began in India thousands of years ago
asana = a yoga pose
core stability = a strong steady middle
alignment = body parts in the right line
flow = moves joined by breath
plank = hold your body straight like a board
namaste = a greeting used in India and Nepal`,`
What do you link to each move?|A breath|A shout|A jump|In to open, out to fold.
You feel a sharp pain. What do you do?|Stop|Push on|Bounce|A stretch may pull, but it must not hurt.
Where do you look in tree pose?|At one still spot|At your feet|All around|Your eyes help you balance.
What does a strong core protect?|Your back|Your hair|Your ears|It helps in every sport.
Which one is not a goal of yoga?|Beating your neighbour|Calm|Bendiness|It is your own mat.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term: athletics and striking games ---- */
p('Sprints','Drive, stand tall, lift.','running-shoe',`
is good sprint form|high knees, arms from hip to lip, up on your toes, relaxed face|Every bit helps.
slows a sprinter|arms across the body, leaning back, heavy heels, a tight face|It wastes force.`,`
starting blocks = push off from them
drive phase = low and pushing
stride length = how long each step is
stride rate = how many steps a second
false start = go before the gun
dip = lean your chest at the line
lane = you must stay in it`,`
What are the three commands?|On your marks, set, go|Ready, eat, go|One, two, three|In big races “go” is a gun.
Speed is stride length times...|stride rate|height|age|Longer or quicker steps.
How long does Usain Bolt’s 100 m record take?|9.58 seconds|8.95 seconds|10.5 seconds|Berlin, 2009.
Where do you finish?|Run through the line|At the line|Before it|Most people slow down too soon.
Which part of your body must cross the line?|The torso|The hand|The foot|That is why they dip.`),
p('800 metres and pacing','Two laps, one plan.','stopwatch',`
is good pace running|steady first lap, a push at 500 m, relaxed shoulders|You have something left.
is poor pace running|sprint the first 100 m, stop to walk, look back a lot|You will fade.`,`
pace = how fast you go for how long
split = your time for one part
negative split = the second half is faster
kick = the fast finish
stitch = a pain in the side
lap = once round, 400 m
break point = where you may leave your lane`,`
How many laps is 1,500 m?|3¾|15|4|1,500 ÷ 400 = 3.75
You run 800 m in 3 minutes. What is an even lap?|90 seconds|60 seconds|45 seconds|180 ÷ 2 = 90
Which British athlete won 800 m gold in Paris in 2024?|Keely Hodgkinson|Jessica Ennis-Hill|Dina Asher-Smith|She was 22.
You get a stitch. What do you do?|Slow down and breathe out hard|Stop drinking for ever|Sprint|It soon goes.
Which part of an 800 m is hardest?|The third 200 m|The first|The last 10 m|Train your mind for it.`),
p('Relay','The baton is the race.','person-running',`
makes a good relay change|a clear shout, a steady hand, a check mark, speed out|The baton never slows.
loses a relay|dropping the baton, passing outside the zone, looking back, stopping|A fast team can lose.`,`
baton = the stick you pass
takeover zone = where you must pass
upsweep = pass up into the hand
downsweep = pass down on to the palm
check mark = when they reach it, you go
blind pass = do not look
anchor leg = the last runner`,`
How long is the takeover zone in 4 × 100 m?|30 m|5 m|100 m|It was 20 m until 2017 or so.
You take it in your left hand. How do you pass it on?|From the left hand|Swap to the right|Throw it|Do not swap. It wastes time.
Who runs the bend best?|Someone who corners well|The tallest|Anyone|Legs one and three are bends.
If you drop it, who picks it up?|The one who dropped it|Anyone|A judge|You can still finish.
What makes four slower runners beat four faster ones?|Better changes|Better shoes|Luck|Practise it again and again.`),
p('Long jump and triple jump','Hop, step, jump.','beach-with-umbrella',`
is part of the long jump|the run up, the take off, the flight, the landing|Four parts, one move.
is part of the triple jump|the hop, the step, the jump|The order is a rule.`,`
take-off board = you must not go past it
no jump = your foot is over the line
penultimate step = the last but one, a bit longer
hang = stretch tall in the air
sail = legs reach forward early
hop = land on the same foot
step = land on the other foot`,`
From where do you measure a long jump?|The nearest mark in the sand|The furthest mark|Your shoes|Do not fall back!
Which foot do you land on in the hop?|The same as you took off from|The other|Both|Then step on to the other.
Whose triple jump record of 18.29 m has stood since 1995?|Jonathan Edwards|Usain Bolt|Carl Lewis|He is from Britain.
What gives you distance?|Speed and height at take-off|A loud shout|Long hair|Run fast but under control.
Which angle is take-off, more or less?|About 20°|About 80°|0°|It is less than you would think.`),
p('High jump','Curve, lean, fly.','ladder',`
is part of the Fosbury flop|a curved run, back to the bar, arched hips, landing on the shoulders|You need a thick mat.
is part of a scissors jump|a straight run, legs one by one, landing on the feet|Learn this first.`,`
Fosbury flop = go over backwards
scissor kick = one leg, then the other
crossbar = it must stay up
take-off foot = the one away from the bar
arch = push your hips up
three fails = you are out
Dick Fosbury = won gold with his new way in 1968`,`
Which foot do you take off from?|The one furthest from the bar|The one nearest|Both|It lets you swing up.
How many fails in a row put you out?|3|1|5|You may skip a height to save your legs.
You touch the bar, and it stays up. Is it fine?|Yes|No|Take it again|Only a fall counts.
Why curve the run?|It leans you away and turns you|It looks good|To save time|It gives you lift and spin.
Who won if two clear the same height?|The one with fewer fails there|The taller|The older|It is called countback.`),
p('Throws: shot, discus, javelin','Push, sling, pull.','bow-and-arrow',`
is a safe thing to do at throws|wait behind the line, walk to collect, look before you throw, carry it point down|Nobody gets hurt.
is a throw in athletics|shot put, discus, javelin, hammer|You go for distance.`,`
shot put = push it from the neck
discus = sling it with a flat spin
javelin = pull it through over your ear
release angle = how high it leaves your hand
sector = the area it must land in
glide = a low hop across the circle
follow through = let the arm go on`,`
Where does the shot start?|Clean palm, dirty neck|By your hip|Behind your head|It touches the side of your neck.
How must a javelin land?|Tip first|Tail first|Flat|Or it does not count.
Where does a throw’s power come from?|The legs and hips|The wrist|The eyes|Low to high, slow to fast.
Which way does a right-hander’s discus spin?|Clockwise off the first finger|It does not|Backwards|Roll it on the grass to learn.
When do you collect?|When the teacher says so|At once|When you like|All throws must be done.`),
p('Cricket: bat and bowl','Straight bat, high arm.','cricket-game',`
is a way to be out|bowled, caught, run out, stumped, leg before wicket|Then the next batter comes in.
is a cricket shot|forward drive, cut, pull, sweep|Pick it for the length of the ball.`,`
over = six balls
wicket = three stumps and two bails
crease = the line you must be behind
maiden = an over with no runs
yorker = lands at the batter’s toes
spin = the ball turns when it lands
googly = turns the other way`,`
How many runs if it goes over the rope with no bounce?|6|4|1|4 if it bounces first.
Which stroke for a ball on a full length at the stumps?|Forward defence or drive|Pull|Cut|Step to it with a straight bat.
Your arm in bowling must be...|straight|bent and then straight|by your side|A bent arm that straightens is a throw.
How many balls are in 5 overs?|30|25|11|5 × 6 = 30
The team has 120 runs in 20 overs. What is the run rate?|6|100|140|120 ÷ 20 = 6`),
p('Rounders and softball','Hit the gap, not the hands.','baseball',`
is good fielding|get behind the ball, call for it, throw ahead of the runner, back up a friend|You save runs.
is a rounders rule|keep contact with the post, carry the bat, one good ball each time|The umpire will watch.`,`
rounder = get to fourth post on one hit
half rounder = get to second post, for one
no ball = too high, too low, too wide or at the body
backstop = stands behind the batter
long barrier = knee down to stop the ball
deep fielder = far from the batter
pitcher = throws the ball in softball`,`
Where is a good ball in rounders?|Between knee and head, on the hitting side|Over the head|At the feet|And in reach.
Where should you hit it?|Into a space|To the bowler|Up high to a fielder|Look before the ball comes.
How many posts are there?|4|3|6|First to fourth.
Which hand do you catch in, in softball?|The one with the glove|The bare one|Neither|Then throw with the other.
Who shouts where to throw?|The backstop|The umpire|The crowd|They can see it all.`),
p('Tennis','Racket back, turn, step, swing.','tennis',`
is a tennis stroke|forehand, backhand, volley, serve, lob|Pick it for where the ball is.
is a tennis score|love, 15, 30, 40, deuce|Nobody is sure why.`,`
love = zero
deuce = 40 all
advantage = one point ahead after deuce
ace = a serve they cannot touch
volley = hit it before it bounces
lob = high over their head
baseline = the line at the back`,`
How do you hold a forehand?|Like shaking hands with the racket|Like a pan|With one finger|It is the Eastern grip.
How many times may the ball bounce?|Once|Twice|Never|In wheelchair tennis it is twice.
You need how many games to win a set?|6, and 2 ahead|4|10|At 6–6 there is a tie-break.
Where do you hit the ball?|In front of you|Behind you|Above your head always|You see it and lean in.
Which big event is on grass?|Wimbledon|The French Open|The US Open|France uses clay.`),
p('Ultimate frisbee','No referee. You are honest.','flying-disc',`
is a frisbee throw|backhand, forehand flick, hammer|Snap your wrist.
is a rule of ultimate|no running with the disc, score in the end zone, ten seconds to throw|You call your own fouls.`,`
spirit of the game = play fair and call your own fouls
end zone = catch it here to score
stall count = ten seconds to throw
pivot = turn on one foot
turnover = the other team gets it
stack = attackers line up to make space
pancake catch = one hand on top, one below`,`
What do you do when you catch it?|Stop and pivot|Run on|Sit|Like netball.
What happens if the pass is dropped?|The other team gets it|Try again|A point|Look after the disc.
What makes the disc fly straight?|Spin|Strength|Colour|No spin, no flight.
Who calls a foul?|The players|A robot|The crowd|Talk it out in ten seconds.
How many are in a team outdoors?|7|11|5|It is often mixed.`),
p('Umpire, coach, captain','You can lead without shouting.','megaphone',`
is something a good coach does|show it, keep it short, praise effort, make it harder or easier|People learn by doing.
is something a good umpire does|be loud and clear, know the rules, be fair, stand where you can see|People trust them.`,`
STEP = space, task, equipment, people
demonstrate = show how
feedback = say what to keep and what to change
officiate = be in charge of the rules
tactic = a plan to win
adapt = change it so all can join in
role model = someone others copy`,`
The game is too hard. What can you change?|Give more space or a bigger ball|Shout louder|Stop|That is STEP.
Which one is the best feedback?|Great balance. Next time follow through.|Good.|That was bad.|One good thing, one next step.
How long should you talk?|Under a minute|Ten minutes|All lesson|Then let them play.
You blew the whistle by mistake. What do you do?|Say so and restart fairly|Hide it|Blame them|Honest umpires get respect.
Who should get a turn at leading?|Everyone|The best player|The loudest|Leaders can be quiet.`),
p('The Olympics and Paralympics','Faster, higher, stronger, together.','sports-medal',`
is a Paralympic sport|boccia, goalball, wheelchair rugby, para swimming|Some are only in the Paralympics.
is an Olympic value|respect, friendship, excellence|There are three.`,`
Olympia = where the ancient Games were held
Pierre de Coubertin = began the modern Games
Ludwig Guttmann = began the Stoke Mandeville Games
agitos = the three curves of the Paralympic sign
classification = groups athletes by what they can do
Tanni Grey-Thompson = won 11 Paralympic golds
host city = where the Games are held`,`
Where and when were the first modern Games?|Athens, 1896|London, 1908|Paris, 1900|Only men took part.
What do the five rings stand for?|Five parts of the world joined|Five sports|Five kings|Every flag has at least one of the colours.
What began in Buckinghamshire in 1948?|The games that became the Paralympics|Football|The marathon|They were for hurt soldiers.
What moves in goalball to help blind players?|A ball with bells|A light|A flag|The crowd must be silent.
Where are the 2028 Games?|Los Angeles|London|Tokyo|Then Brisbane in 2032.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].pe.days=1;

COURSE[7].re=[
/* ---- autumn term: what is a worldview? Judaism and Christianity ---- */
r('What is religion?','Belief, story, community, action.','thinking-face',`
is found in many religions|holy books, festivals, prayer, special buildings, stories|Not all have every one.
is a world religion|Christianity, Islam, Hinduism, Buddhism, Sikhi, Judaism|Each has millions of followers.`,`
religion = shared beliefs and ways of life
worldview = how a person sees the world
theist = believes in a god
atheist = believes there is no god
agnostic = thinks we cannot know
sacred = holy
secular = not to do with religion`,`
Which religion has most followers?|Christianity|Sikhi|Judaism|Islam is second.
Does everyone have a worldview?|Yes|No|Only priests|It shapes your choices.
In the 2021 census, what did over a third of people in England and Wales say?|No religion|Muslim|Buddhist|Christians were 46%.
Which one is an open question?|Is there life after death?|How many books are in the Bible?|Who built this church?|People disagree and give reasons.
How should we talk about beliefs?|With respect and good questions|With jokes|Not at all|You can disagree and be kind.`),
r('How do we know what is true?','Fact, belief, opinion.','magnifying-glass-tilted-left',`
is a fact you can check|the Qur’an is in Arabic, a synagogue is a Jewish building, Easter is in spring in the UK|Anyone can look it up.
is a belief|God made the world, there is life after death, the soul lives on|People trust it, but cannot prove it to all.`,`
evidence = what backs up an idea
faith = trust with no full proof
opinion = what you think
revelation = when God shows something to people, many believe
conscience = your inner voice
authority = someone or something you trust to be right
reason = thinking it through`,`
“Chocolate is best.” What is it?|An opinion|A fact|A belief about God|You cannot prove it.
What do believers often turn to for answers?|Holy books, leaders, prayer|The weather|Dice|Each is a source of authority.
Can two people read one text in two ways?|Yes|No|Only if one is wrong|It is called interpretation.
Which word means trust with no full proof?|Faith|Fact|Doubt|You have faith in friends as well.
Is doubt always bad for a believer?|No, many say it helps them think|Yes|It is a crime|Lots of holy people had doubts.`),
r('Abraham and the covenant','A promise under the stars.','star',`
is in the story of Abraham|leaving home, a promise of many children, three visitors, his son Isaac|It is in the book of Genesis.
honours Abraham|Jews, Christians, Muslims|They are called Abrahamic faiths.`,`
Abraham = seen as the father of the Jewish people
covenant = a holy promise between God and people
Sarah = Abraham’s wife
Isaac = their son
Canaan = the land God promised
monotheism = belief in one God
Torah = the first five books of the Hebrew Bible`,`
What did God tell Abraham to count?|The stars|His sheep|Coins|So many would his children’s children be.
What was new about what Abraham taught?|There is one God|There are many gods|There is none|His father made idols, a story says.
What do Muslims call Abraham?|Ibrahim|Isa|Musa|Eid al-Adha remembers him.
Which big test did Abraham face?|He was asked to give up his son|A race|An exam|God stopped him, and a ram was used.
What is a covenant like?|A deal both sides must keep|A gift with no rules|A song|A wedding is one too.`),
r('Moses and the Ten Commandments','Out of Egypt, up the mountain.','scroll',`
is one of the Ten Commandments|do not steal, do not kill, keep the Sabbath, honour your parents|Moses brought them down.
is one of the ten plagues|frogs, locusts, darkness, blood in the river|Then the king let them go.`,`
Moses = led the Israelites out of Egypt
Exodus = the going out
Pesach = the festival of Passover
Seder = the Passover meal
matzah = flat bread with no yeast
Mount Sinai = where Moses got the commandments
mitzvot = the 613 commands in the Torah`,`
Why is matzah flat?|There was no time to let it rise|It tastes best|It was sat on|They left in a hurry.
What do bitter herbs stand for?|The pain of being slaves|Spring|Joy|Salt water is for tears.
Who asks four questions at the Seder?|The youngest child|The rabbi|The dog|“Why is this night different?”
What did God say from the burning bush?|Set my people free|Go to sleep|Build an ark|The bush did not burn up.
Which commandment is about truth?|Do not lie about your neighbour|Do not steal|Keep the Sabbath|Courts still need it.`),
r('Shabbat and a Jewish home','One day to stop.','candle',`
is part of Shabbat|two candles, challah bread, a blessing over wine, rest, a family meal|It starts at sunset on Friday.
is not done by strict Jews on Shabbat|driving, working, turning on lights, shopping|It is a day apart.`,`
Shabbat = the Jewish day of rest
challah = plaited bread
kippah = a cap that shows respect
mezuzah = a tiny scroll on the door post
kosher = allowed by Jewish food law
Havdalah = the end of Shabbat with spice and a candle
kiddush = the blessing over wine`,`
When does Shabbat end?|Saturday night|Sunday noon|Friday night|When three stars can be seen.
Why rest on the seventh day?|God rested after making the world|People were lazy|It rained|It is in Genesis.
Which two foods are not eaten together?|Meat and milk|Bread and salt|Fish and lemon|Some homes have two sets of plates.
What is in a mezuzah?|The words of the Shema|Money|A key|“The Lord is One.”
Why two loaves of challah?|To remember the double manna in the desert|One for guests|One may burn|Food came down twice as much on Fridays.`),
r('The synagogue and growing up','A light that never goes out.','synagogue',`
is found in a synagogue|the ark, the bimah, the eternal light, Torah scrolls|Each has a meaning.
happens at a bar or bat mitzvah|reading from the Torah, a speech, a party, gifts|You are now responsible.`,`
synagogue = where Jews meet, pray and learn
rabbi = a Jewish teacher
ark = the cupboard for the scrolls
bimah = the desk for reading
ner tamid = the light always on
bar mitzvah = son of the commandment, at 13
tallit = a prayer shawl`,`
What is used to follow the words of the Torah?|A yad, a silver pointer|A finger|A pen|You do not touch the scroll.
Which way does the ark face?|Towards Jerusalem|North|Down|In the UK that is south-east.
At what age is a bat mitzvah?|12 or 13|5|18|It depends on the community.
In Orthodox synagogues, men and women...|sit apart|sit together|stand outside|In Reform ones they sit together.
What language is the Torah scroll in?|Hebrew|Latin|English|It is written by hand.`),
r('Who is God for Christians?','Three in one.','shamrock',`
is a picture used for the Trinity|a clover leaf, water as ice and steam, a triangle|No picture is perfect.
is a part of the Trinity|the Father, the Son, the Holy Spirit|Christians say they are one God.`,`
Trinity = one God in three persons
Father = the maker of all
Son = Jesus
Holy Spirit = God at work in people now
creed = a statement of belief
omnipotent = all-powerful
benevolent = all-loving`,`
Who used a shamrock to teach, the story says?|St Patrick|St George|St Andrew|He was in Ireland.
How many gods do Christians believe in?|One|Three|None|Three persons, but one God.
What does omniscient mean?|All-knowing|All-loving|All-powerful|Omni means all.
Which sign shows the Holy Spirit?|A dove|A lion|A fish|Fire and wind do too.
What does a creed begin with?|I believe|Once upon a time|Dear God|Credo is Latin for I believe.`),
r('Jesus: birth and message','Good news for the poor.','sparkles',`
is something Jesus taught|love your enemies, forgive, help the poor, treat others as you want to be treated|It turned things upside down.
is a title for Jesus|Messiah, Son of God, Lamb of God, Good Shepherd|Each says what people believed.`,`
incarnation = God becoming human in Jesus
Gospel = good news; also a book about Jesus
Messiah = the chosen one
disciple = a follower who learns
Sermon on the Mount = his most famous talk
Beatitudes = “Blessed are the...”
Nazareth = where Jesus grew up`,`
How many Gospels are in the Bible?|4|12|1|Matthew, Mark, Luke and John.
What does the Golden Rule say?|Treat others as you want to be treated|Gold is good|Be first|Most faiths have one like it.
What was Jesus’ own religion?|Judaism|Christianity|None|He went to the synagogue.
Which two Gospels tell of his birth?|Matthew and Luke|Mark and John|All of them|One has wise men and the other shepherds.
Who were his first followers?|Fishermen|Kings|Romans|Simon Peter was one.`),
r('Parables','A small story with a big point.','ewe',`
is a parable of Jesus|the Good Samaritan, the Lost Son, the Sower, the Lost Sheep|It teaches with a tale.
is a miracle story of Jesus|walking on water, feeding 5,000, healing a blind man|It shows power and care.`,`
parable = a story with a hidden meaning
Samaritan = from a group Jews then did not like
prodigal = wasting money
repent = turn back and say sorry
shepherd = looks after sheep
moral = the lesson
neighbour = anyone who needs you`,`
Who stopped to help in the Good Samaritan?|The one people looked down on|The priest|The king|That was the shock.
What did the father do when the lost son came home?|Ran to him and held a feast|Sent him away|Hid|Christians say God is like that.
Who was cross in that story?|The older brother|The mother|The pig|Was it fair? You decide.
In the Sower, what does good soil stand for?|People who hear and act|Rich farms|Rain|The seed is God’s word.
Why teach with stories?|You remember and think|They are short|He could not write|You find the point yourself.`),
r('Holy Week and Easter','From cheers to a cross to an empty tomb.','sunrise',`
happened in Holy Week|entering Jerusalem on a donkey, the Last Supper, being betrayed, the cross|It is one week.
is part of Easter today|hot cross buns, eggs, candles in the dark, singing in church|New life is the theme.`,`
Palm Sunday = Jesus rides into Jerusalem
Maundy Thursday = the Last Supper
Good Friday = the day he died
resurrection = rising from the dead
Pontius Pilate = the Roman ruler who gave the order
Judas = the disciple who gave him up
Lent = 40 days before Easter`,`
What did Jesus do for his friends at the Last Supper?|Washed their feet|Cooked fish|Gave gold|A leader who serves.
Why is it called Good Friday?|Christians believe it saved them|It is sunny|It was fun|Good may also have meant holy.
Who went to the tomb first?|Women, among them Mary Magdalene|Pilate|Peter|It is in all four Gospels.
What do eggs stand for?|New life, and the sealed tomb|Breakfast|Chickens|They crack open.
Why does the date of Easter move?|It follows the Moon|The Pope picks it|By luck|It is the Sunday after the first full moon of spring.`),
r('Different kinds of church','One faith, many styles.','church',`
is a kind of Christian|Catholic, Quaker, Methodist, Orthodox, Baptist|They share a lot and differ a bit.
is found in an Orthodox church|icons, a big screen, incense, singing with no organ|It is rich to look at.`,`
denomination = one branch of a religion
Anglican = belongs to the Church of England
Catholic = led by the Pope
Orthodox = strong in Greece and Eastern Europe
Quakers = worship in silence
Pentecostal = lively worship and the Holy Spirit
Eucharist = bread and wine to remember Jesus`,`
Who sits in silence until someone feels moved to speak?|Quakers|Catholics|Anglicans|There is no priest.
Who is head of the Church of England in name?|The King|The Pope|The Prime Minister|Henry VIII began that.
Which churches have a pool for adults?|Baptist|Quaker|Orthodox|They baptise believers, not babies.
What do all of them share?|Belief in Jesus|The same songs|The same clothes|And the Bible.
What is an icon?|A holy picture used in prayer|A phone app only|A seat|People may kiss it.`),
r('Christian lives of courage','Faith in action.','red-heart',`
is a Christian who fought for others|Martin Luther King, Corrie ten Boom, Oscar Romero, Desmond Tutu|Their faith drove them.
is a Christian charity|Christian Aid, CAFOD, the Salvation Army, Tearfund|It helps people of any faith.`,`
Martin Luther King = a Baptist minister who led for civil rights
Corrie ten Boom = hid Jewish people in the war
Oscar Romero = spoke up for the poor in El Salvador
Desmond Tutu = worked to end apartheid
non-violence = change with no fighting
food bank = gives food to those in need
vocation = a job you feel called to`,`
Where did King get his idea of non-violence?|From Jesus and from Gandhi|From a film|From a general|He walked, sat and spoke.
What happened to Oscar Romero?|He was shot while leading Mass|He became king|He left|He is now a saint.
Who runs many UK food banks?|The Trussell Trust, often in churches|The army|Only shops|Volunteers of all faiths and none help.
What did Tutu chair after apartheid?|The Truth and Reconciliation Commission|A football club|A bank|People told what they had done.
Can people without a faith do the same good?|Yes, of course|No|Never|What drives people can differ.`),
r('Advent and Christmas round the world','Wait, watch, light a candle.','christmas-tree',`
is a Christmas custom|a posada in Mexico, straw under the cloth in Poland, a crib, carols|Each tells part of the story.
is part of Advent|a wreath, four candles, a calendar, waiting|It is the four weeks before.`,`
Advent = means coming
posada = a walk to look for room at the inn
Epiphany = 6 January, the wise men
carol = a song of joy
St Nicholas = a bishop who gave in secret
crib = a model of the stable
Las Posadas = nine nights before Christmas in Mexico`,`
When do many Orthodox Christians hold Christmas?|7 January|25 December only|1 March|They use an older calendar.
Who made the first crib scene with real animals?|St Francis|St Nicholas|A king|It was in Italy in 1223.
How many wise men does the Bible say there were?|It does not say|Three|Twelve|There were three gifts.
Why light candles?|Jesus is called the light of the world|To cook|To count sheep|It is the darkest time of the year in the north.
Is Christmas only for Christians now?|No, many keep it as a family time|Yes|Only for children|What makes it matter to you?`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Islam, Hinduism, Buddhism, Sikhi ---- */
r('Islam: the start','Mecca, a cave and a word: Read!','mosque',`
is part of the story of the Prophet Muhammad|the cave of Hira, the angel Jibril, the move to Medina, coming back to Makkah in peace|Muslims say “peace be upon him” after his name.
is a word linked to Islam|peace, submission, Muslim, Allah|It comes from Arabic.`,`
Muhammad = the last prophet for Muslims
Allah = the Arabic word for God
Makkah = the city where he was born
Hijrah = the move to Medina in 622
Jibril = the angel Gabriel
Tawhid = belief that God is one
prophet = brings God’s message`,`
What does the word Islam mean?|Submission to God, and peace|Book|Desert|Both come from the same root.
Why do Muslims not draw the Prophet?|So that no one worships a picture|He did not like it to be blue|There is no paint|Worship is for God alone.
From which event does the Muslim calendar start?|The Hijrah|His birth|The first Hajj|Year 1 is AD 622.
Which other prophets does Islam honour?|Ibrahim, Musa and Isa|None|Only Muhammad|Abraham, Moses and Jesus.
Is Allah a different God from the one of Jews and Christians?|Muslims say it is the same God|Yes|There are three|Arab Christians say Allah as well.`),
r('The Five Pillars','Five strong posts hold up the roof.','classical-building',`
is one of the Five Pillars|Shahadah, Salah, Zakah, Sawm, Hajj|Each holds up a Muslim life.
is part of getting ready to pray|washing, facing Makkah, taking off shoes, a clean mat|It is called wudu.`,`
Shahadah = saying there is one God and Muhammad is his messenger
Salah = prayer five times a day
Zakah = giving 2.5% of savings
Sawm = fasting in Ramadan
Hajj = the journey to Makkah
wudu = washing before prayer
qiblah = the direction of Makkah`,`
A Muslim has £1,000 saved all year. How much is Zakah?|£25|£250|£2.50|2.5% of 1,000 = 25
When is the first prayer?|Before sunrise|At noon|At bedtime|It is called Fajr.
Who does not have to fast?|The ill, the old, children, people on a journey|Nobody|Only cooks|They can make it up later.
What do all wear on Hajj, for men?|Two plain white cloths|Suits|Gold|Rich and poor look the same.
What do pilgrims walk round seven times?|The Kaaba|A well|A hill|It is a cube in the great mosque.`),
r('The Qur’an and the mosque','Heard, learned and loved.','open-book',`
is found in a mosque|a minaret, a dome, a mihrab, prayer mats|It helps people pray.
shows respect for the Qur’an|wash before you touch it, put it on a stand, keep it on a high shelf|Muslims believe it is God’s word.`,`
Qur’an = the holy book of Islam
surah = a chapter
hafiz = knows the whole Qur’an by heart
minaret = the tower
mihrab = shows the way to Makkah
imam = leads the prayers
Hadith = sayings and acts of the Prophet`,`
How many surahs are there?|114|66|27|The Bible has 66 books or more.
Why learn it in Arabic?|It was given in Arabic|It is easier|It is the law of the UK|A translation is seen as an explanation.
What does the call to prayer begin with?|God is great|Good morning|Wake up|Allahu Akbar.
Why are there no seats?|People stand, bow and kneel|It is cheap|They broke|All are equal, side by side.
When is the main weekly prayer?|Friday midday|Sunday morning|Saturday night|It is called Jumu’ah.`),
r('Ramadan and Eid','Hungry days, joyful nights.','crescent-moon',`
is done in Ramadan|fasting in daylight, reading the Qur’an, giving, sharing food at sunset|It is about the heart, too.
is done at Eid|new clothes, a special prayer, visits, sweets, cards|Eid Mubarak!`,`
Ramadan = the ninth month
iftar = the meal at sunset
suhoor = the meal before dawn
Eid al-Fitr = the feast at the end of Ramadan
Eid al-Adha = the feast of sacrifice
Night of Power = when the Qur’an was first given
Zakat al-Fitr = giving so that all can join the feast`,`
Why does Ramadan move each year?|The Muslim year follows the Moon|By vote|It is a guess|It comes about 11 days earlier.
What is often eaten first at iftar?|Dates|Pizza|Soup only|The Prophet did so.
Is Ramadan only about food?|No: also no lies, no gossip, more kindness|Yes|It is about sport|It trains self-control.
Your friend is fasting. What is kind?|Ask how it is going|Wave food at them|Tease them|Some like to be asked and some do not.
Which Eid has meat shared with the poor?|Eid al-Adha|Eid al-Fitr|Both never|A third goes to people in need.`),
r('Hindu ideas: Brahman and karma','One sea, many waves.','om',`
is a Hindu god or goddess|Vishnu, Shiva, Lakshmi, Ganesha, Saraswati|Each shows one side of Brahman.
is a Hindu idea|karma, dharma, samsara, moksha|It is about how life works.`,`
Brahman = the one great spirit in all things
atman = the soul
karma = what you do comes back to you
samsara = the circle of birth and death
moksha = being free from the circle
dharma = your duty
Trimurti = Brahma, Vishnu and Shiva`,`
Which god makes things new by ending the old?|Shiva|Lakshmi|Ganesha|He dances in a ring of fire.
Do Hindus believe in one God or many?|Many say one, seen in many forms|None|Exactly three|Like one light through coloured glass.
What does good karma lead to?|A better next life|More gold tomorrow|Nothing|It is like planting seeds.
What does “ahimsa” mean?|Not harming|Fasting|Dancing|Many Hindus eat no meat.
Which book tells of Krishna and Arjuna?|The Bhagavad Gita|The Torah|The Gospel|It is part of the Mahabharata.`),
r('Hindu stories and worship','Light the lamp, ring the bell.','diya-lamp',`
is used in puja|a lamp, a bell, incense, flowers, food|It uses all five senses.
is in the story of Rama and Sita|a golden deer, Hanuman, a ten-headed king, a bridge to Lanka|Diwali remembers it.`,`
puja = worship at home or in a temple
mandir = a Hindu temple
murti = a holy statue
arti = the lamp is moved in circles
prasad = blessed food that is shared
avatar = Vishnu comes to Earth in a body
Holi = the festival of colours`,`
Why ring the bell?|To wake the senses and greet God|To end it|To call lunch|You are fully there.
Which avatars of Vishnu are best known?|Rama and Krishna|Shiva and Ganesha|Lakshmi and Sita|There are ten main ones.
Who helped Rama find Sita?|Hanuman|Ravana|Arjuna|He is the monkey god.
Why is Ganesha prayed to first?|He takes away blocks|He is oldest|He is loudest|He has an elephant’s head.
Which river do pilgrims bathe in at Varanasi?|The Ganges|The Nile|The Indus|It is seen as a mother.`),
r('The life of the Buddha','A prince who left his palace.','lotus',`
was seen by Siddhartha outside the palace|an old man, a sick man, a dead man, a holy man|They are the four sights.
is part of his life story|a palace, a life with almost no food, a bodhi tree, a deer park|He looked for an end to pain.`,`
Siddhartha Gautama = became the Buddha
Buddha = the one who woke up
enlightenment = seeing the truth clearly
Middle Way = not too much, not too little
bodhi tree = where he sat until he understood
Lumbini = where he was born, in Nepal
Wesak = the festival for his birth and more`,`
Why did his father hide him in the palace?|So he would not see pain and leave|He was ill|To punish him|A wise man had said he might become holy.
What did he learn from starving?|It does not help|It is the best way|It is easy|So he chose the Middle Way.
Is the Buddha a god for Buddhists?|No, a teacher|Yes|He is a king|He found the way and showed it.
Where was he born?|In what is now Nepal|In China|In Japan|About 2,500 years ago.
What does Buddha mean?|The awakened one|The rich one|The first|As if from a dream.`),
r('Four Noble Truths and the Eightfold Path','A doctor for the mind.','wheel-of-dharma',`
is part of the Eightfold Path|right speech, right action, right effort, right mindfulness|There are eight.
is one of the Four Noble Truths|life has suffering, wanting causes it, it can end, there is a path|Like illness, cause, cure, medicine.`,`
dukkha = suffering, or never being satisfied
tanha = craving, always wanting more
nirvana = when craving ends
Eightfold Path = eight ways to live well
Five Precepts = five promises Buddhists make
sangha = the Buddhist community
anicca = everything changes`,`
You get a new phone, then want a newer one. What is that?|Tanha|Nirvana|Sangha|Craving never ends by itself.
Which one is a precept?|Do not harm living things|Always win|Eat at noon|No stealing and no lies are two more.
What does the wheel stand for?|The Buddha’s teaching|A cart|The Sun|It has eight spokes.
What does “right speech” rule out?|Lies and cruel gossip|Singing|Jokes of all kinds|Think: is it true, kind and needed?
What does anicca teach us?|Nothing stays the same, so do not cling|Never change|All is lost|Flowers, moods and mountains all change.`),
r('Meditation and Buddhist life','Sit. Breathe. Notice.','person-in-lotus-position',`
is owned by many Buddhist monks|a robe, a bowl, a razor, a needle|They live with very little.
is a kind of Buddhist practice|sitting still, chanting, slow walking, making a sand mandala|It trains the mind.`,`
meditation = training the mind to be calm and clear
metta = loving kindness
mandala = a round picture full of meaning
stupa = a holy mound
Dalai Lama = a leader of Tibetan Buddhists
Zen = a school of Buddhism in Japan
prayer flag = sends good wishes on the wind`,`
What do monks do with a finished sand mandala?|Sweep it away|Sell it|Frame it|Nothing lasts.
In metta, who do you wish well first?|Yourself|A stranger|An enemy|Then friends, then all.
How do many monks get food?|People put it in their bowls|They hunt|They buy it|Giving brings good karma.
What do you do when your mind wanders?|Notice, and come back to the breath|Give up|Be cross|That is the practice.
Do you have to be Buddhist to meditate?|No|Yes|Only on Sundays|Doctors suggest it too.`),
r('Sikhi: Guru Nanak and equality','There is no stranger.','person-wearing-turban',`
is a Sikh idea|all are equal, serve others, work honestly, share, one God|Guru Nanak taught it.
is one of the ten Gurus|Guru Nanak, Guru Gobind Singh, Guru Arjan|After the tenth, the book is the Guru.`,`
Guru Nanak = the first Sikh Guru, born in 1469
Ik Onkar = there is one God
sewa = serving others for nothing
langar = the free kitchen for all
gurdwara = a Sikh place of worship
Guru Granth Sahib = the holy book, seen as a living Guru
Vaisakhi = the birth of the Khalsa in 1699`,`
Why do all sit on the floor in langar?|To be equal|There are no chairs|It is cold|A king once had to as well.
What did Guru Nanak say after three days away?|There is no Hindu, there is no Muslim|I am king|Go to war|He saw only people.
What does Sikh mean?|Learner|Fighter|King|All your life.
Is food in langar vegetarian?|Yes|No|Only on Fridays|So that all can eat it.
How many people eat at the Golden Temple each day?|About 50,000 to 100,000|About 50|About 500|All free, all cooked by volunteers.`),
r('The Khalsa and the Five Ks','Wear what you believe.','shield',`
is one of the Five Ks|kesh, kangha, kara, kachera, kirpan|Khalsa Sikhs wear them all.
is something people wear to show faith|a cross, a hijab, a kippah, a sacred thread|It says “this is part of me”.`,`
Khalsa = the community of committed Sikhs
kesh = uncut hair
kangha = a wooden comb
kara = a steel bangle
kachera = cotton shorts
kirpan = a small sword for protecting others
Amrit = the ceremony to join the Khalsa`,`
What does the kara stand for?|God has no start and no end|Money|A handcuff|It is a circle.
Who first said yes to Guru Gobind Singh?|The Five Beloved Ones|Five kings|His five sons|They offered their heads.
Which names did he give?|Singh and Kaur|Khan and Ali|Smith and Jones|Lion and princess: no more caste names.
What does a turban do?|Keeps the hair neat and shows faith|Keeps rain off only|Shows age|It is worn with pride.
Can a Sikh wear a kirpan in the UK?|Yes, for religious reasons|No|Only at home|The law makes room for it.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term: big questions and right and wrong ---- */
r('Humanism: good without gods','Think for yourself, act for everyone.','globe-with-meridians',`
is a humanist idea|use reason and evidence, one life so live it well, be kind for its own sake|No god is needed.
is a humanist event|a naming day, a wedding, a funeral with no prayers|A celebrant leads it.`,`
humanist = lives a good life with no god
empathy = feeling with others
Happy Human = the humanist sign
celebrant = leads a humanist ceremony
reason = thinking clearly
human rights = what each person must have
secularism = the state does not take sides on religion`,`
What do most humanists think happens when we die?|This life is the only one|We come back|We go to a palace|So make it count.
How do humanists choose what is right?|Think of the effect on others|Read one book|Toss a coin|Reason and empathy.
Are humanist weddings legal in Scotland?|Yes|No|Only for kings|In England and Wales they do not count in law on their own yet.
Which question might a humanist ask?|What is the evidence?|What did the priest say?|Is it Friday?|Scientists ask it too.
What do humanists share with many religions?|The Golden Rule|Holy water|A pope|Treat others well.`),
r('How did it all begin?','Seven days, a cosmic egg, a Big Bang.','milky-way',`
is a creation story idea|seven days in Genesis, a rainbow snake in Australia, a cosmic egg in China|It says why we are here.
is a science idea about the start|the Big Bang, evolution, stars making atoms|It says how it came to be.`,`
Genesis = the first book of the Bible
Big Bang = the start of the universe, 13.8 billion years ago
Pangu = the giant in a Chinese creation story
Rainbow Serpent = shaped the land in Aboriginal stories
literal = word for word
metaphor = a picture that holds a truth
steward = someone who looks after what is not theirs`,`
Can someone believe in God and the Big Bang?|Yes, many do|No|It is not allowed|A priest, Georges Lemaître, first put the idea forward.
What does Genesis say on day seven?|God rested|God made fish|God made light|It is why there is a Sabbath.
What sort of question does science answer best?|How?|Why are we here?|What is good?|Faith and thinkers often ask why.
How might a Christian read Genesis?|As history or as a poem with truth in it|Only one way|As a recipe|Christians disagree on this.
What do most creation stories share?|The world is special|A dragon|A date|So take care of it.`),
r('Does God exist?','A case for, a case against, and a shrug.','balance-scale',`
is a reason some give for God|the world looks designed, people have felt God, something must have started it all|Then see how others answer.
is a reason some give against God|there is so much pain, there is no clear proof, science explains a lot|Then see how others answer.`,`
design argument = the world looks made, so there is a maker
first cause = something had to begin it
William Paley = said the world is like a watch
Occam’s razor = pick the simplest answer that works
miracle = something nature cannot explain
argument = reasons that lead to an answer
counter-argument = the reply from the other side`,`
Paley found a watch. What did he say?|It must have a watchmaker|It is broken|It is mine|So the world must have a maker, he said.
How did Darwin’s idea answer Paley?|Evolution can make things look designed|It agreed|It was about clocks|Small changes over a long time.
What do you call someone who says “I do not know”?|Agnostic|Atheist|Theist|A-gnosis: not knowing.
Who made the first cause, some ask?|That is a good counter-argument|Nobody asks that|A watch|Believers say God has no start.
What makes your answer strong?|Reasons, other views, then your choice|Being loud|Only one side|You do not have to agree with your friend.`),
r('Why do people suffer?','The hardest question of all.','umbrella-with-rain-drops',`
is moral evil: people do it|war, theft, bullying, cruelty|Someone chose it.
is natural suffering|earthquakes, floods, illness|Nobody chose it.`,`
moral evil = harm people choose to do
natural evil = harm from nature
free will = we can choose
Job = a good man in the Bible who lost everything
compassion = feeling another’s pain and helping
theodicy = tries to explain why God lets evil happen
resilience = getting up again`,`
How do some believers explain moral evil?|God gave us free will|God is asleep|It is a dream|Robots could not love.
What did Job’s friends wrongly say?|You must have sinned|We are sorry|God is kind|God said they were wrong.
What do Buddhists say causes much suffering?|Craving|Bad luck|Stars|The path helps to end it.
What do many people do when bad things happen?|Help, whatever they believe|Ask nothing|Blame a friend|Look for the helpers.
Is it wrong to ask why?|No, every faith has asked it|Yes|It is rude|The Psalms are full of it.`),
r('What makes an act right?','Rules, results or the kind of person you are.','compass',`
is looking at the rule|never lie, always keep a promise, stealing is wrong|The act itself is what counts.
is looking at the result|a lie that saves a life, who will be hurt, the most good for the most people|What happens is what counts.`,`
ethics = thinking about right and wrong
duty = what you must do
consequence = what happens after
utilitarian = the most good for the most people
virtue = a good habit, like courage
absolute = always wrong or always right
relative = depends on the case`,`
A killer asks where your friend is. You lie. Who might say it is right?|Someone who looks at results|Someone who never lies|Nobody|The philosopher Kant said never lie.
Who said to look for the greatest happiness?|Jeremy Bentham|Moses|Nanak|His dressed skeleton is in a London university!
Virtue ethics asks...|what would a good person do?|what is the rule?|what do I get?|Aristotle taught it.
You find £20 in school. Which is a duty answer?|Hand it in: it is not yours|Keep it: no one will know|Halve it|Then try the results answer.
Can good people disagree?|Yes|No|Never in RE|Listen for the reason.`),
r('Animals: ours to use?','Paws, claws and laws.','cow',`
gives a reason not to eat meat|ahimsa, the pain of animals, the climate, not needed for health|Many faiths and none say it.
gives a reason some eat meat|it is allowed in their holy book, old custom, food they need|Many add: treat animals well.`,`
stewardship = caring for the Earth for God
dominion = having power over
animal rights = animals should not be used by us
animal welfare = they may be used but treated well
sentient = able to feel
Jainism = a faith that harms no living thing
speciesism = thinking one kind matters more`,`
Why do Jains sweep the path?|So they do not step on insects|To be tidy|For exercise|Every life counts.
What must halal and kosher rules do about blood?|Drain it|Drink it|Ignore it|Blood is life, the texts say.
What is the difference between rights and welfare?|Rights: do not use them. Welfare: use them kindly.|None|Rights are for pets only|A big debate.
Who asked “Can they suffer?”|Jeremy Bentham|Henry VIII|Paley|It was in 1789.
In the UK, are make-up tests on animals allowed for sale?|They have been banned|Yes, always|Only on cats|Tests for make-up products were banned years ago.`),
r('Caring for the Earth','Borrowed from our children.','seedling',`
is faith and nature in action|a church with solar panels, tree planting at a mandir, a green Hajj guide, a clean river group|Belief becomes doing.
is a teaching about nature|the Earth is the Lord’s, do not waste water, harm no life|Many faiths have one.`,`
khalifah = Muslims as caretakers of the Earth
Tu B’Shevat = the Jewish new year for trees
eco-church = a church that cares for nature
Laudato Si’ = Pope Francis wrote it on our common home
interfaith = different faiths together
climate justice = those who did least should not suffer most
Chipko = villagers who hugged trees to save them`,`
What did the Chipko women do?|Hugged trees so they would not be cut|Sold trees|Painted trees|It was in India in the 1970s.
What did the Prophet Muhammad say about water?|Do not waste it, even by a river|It is free, so use it all|Never drink it|It is in the Hadith.
Who suffers most from climate change?|Often those who did least to cause it|The richest|Nobody|That is why people say justice.
What do Jews do at Tu B’Shevat?|Plant trees|Fast|Light a tree|They eat fruit as well.
Do you need a faith to care for the Earth?|No|Yes|Only priests|It is home to all.`),
r('Rich and poor','What is enough?','money-with-wings',`
is a way faiths give|Zakah, tithe, dana, daswandh, tzedakah|The words differ, but the idea is shared.
is a cause of poverty|low pay, illness, war, no school|It is hardly ever just “laziness”.`,`
tzedakah = justice through giving, for Jews
tithe = giving a tenth
daswandh = Sikhs give a tenth
dana = giving in Buddhism and Hinduism
charity = help given freely
justice = fixing the cause, not just the pain
Khalsa Aid = a Sikh charity that helps all`,`
Which one is justice more than charity?|Changing an unfair law|Giving a coin|Giving a coat|Both are needed.
A person earns £300 a week and gives a tithe. How much is it?|£30|£3|£100|A tenth of 300.
“It is easier for a camel to go through the eye of a needle...” What was Jesus talking about?|How hard riches make it to be good|Sewing|Zoos|People still argue about it.
What did Maimonides, a Jewish thinker, say was the best giving?|Help someone so they need no more help|Give in public|Give a little|A job, a loan or a skill.
What does Islamic Relief do?|Helps people of any faith|Only builds mosques|Sells food|It began in Birmingham in 1984.`),
r('Women in faith','Leaders, saints and rebels.','female-sign',`
is a woman important in a faith|Khadijah, Mary, Miriam, Mai Bhago, Mahapajapati|Each changed the story.
is a woman who fought for change|Malala Yousafzai, Libby Lane, Regina Jonas|They opened doors.`,`
Khadijah = the first Muslim, and a trader
Mary = the mother of Jesus
Mahapajapati = the first Buddhist nun
Mai Bhago = led Sikh soldiers in 1705
Libby Lane = the first woman bishop in the Church of England
Regina Jonas = the first woman rabbi, in 1935
equality = the same worth and chances`,`
When did the Church of England first have a woman bishop?|2015|1915|1533|Women could be priests from 1994.
Who founded the oldest university still open, in Morocco?|Fatima al-Fihri|Cleopatra|Mary|It was in 859.
Can women be priests in the Catholic Church?|No|Yes|Only nuns|Some Catholics ask for change.
What did Malala win?|The Nobel Peace Prize|A race|A Bible|She said her faith tells her to learn.
Why might two women in one faith disagree?|People read texts in different ways|One is wrong|They do not know it|Ask, do not assume.`),
r('Birth, marriage, death','Mark the big moments.','ring',`
is a birth or naming custom|whispering the call to prayer, baptism, opening the holy book for a letter, shaving the head|Welcome, little one.
is a wedding custom|walking round a fire, breaking a glass, circling the holy book, giving rings|Two lives, one promise.`,`
rite of passage = marks a big step in life
baptism = joins a person to the Church
huppah = the canopy at a Jewish wedding
nikah = a Muslim marriage contract
Anand Karaj = a Sikh wedding
shiva = seven days of Jewish mourning
cremation = the body is burned`,`
At a Hindu wedding, what do the seven steps stand for?|Seven promises|Seven gods|Seven days|Food, strength, wealth, joy, children, long life, friendship.
Why is a glass broken at a Jewish wedding?|To remember sad times even in joy|By accident|For luck with dishes|All shout Mazel tov!
Which faith buries quickly, facing Makkah?|Islam|Buddhism|Hinduism|Within a day if they can.
What do rites help people do?|Feel they are not alone|Save money|Forget|Even people of no faith have them.
How does a Sikh family choose a baby’s name?|Open the holy book and use the first letter|From a list|From a film|Then add Singh or Kaur.`),
r('Living together in Britain','One street, many doors.','house-with-garden',`
helps people live together|sharing meals, learning about each other, laws against hate, a chat over the fence|It takes time.
breaks people apart|rumours, jokes about faith, keeping to your own, fake news|Someone gets hurt.`,`
tolerance = letting others be different
prejudice = judging before you know
discrimination = treating people unfairly
Islamophobia = hatred of Muslims
antisemitism = hatred of Jews
Equality Act = a UK law from 2010
diversity = many kinds of people`,`
Which law stops a shop refusing someone for their faith?|The Equality Act 2010|Magna Carta|The Highway Code|It covers nine things.
A friend makes a joke about a hijab. What helps?|“Not funny. Why say that?”|Laugh along|Film it|Then check she is OK.
What is Inter Faith Week for?|Meeting people of other faiths|Changing them|A race|It is each November.
Is it OK to say you disagree with a belief?|Yes, if you respect the person|Never|Only by shouting|Free speech is not hate.
What is the best way to learn about a faith?|Ask someone who lives it|Guess|One video|Visit, listen and taste the food.`),
r('My worldview','What do I think, and why?','mirror',`
shapes your worldview|family, friends, books, where you live, what has happened to you|You did not start from zero.
is a good thing to say in RE|I used to think, some would say, one reason is, on the other hand|It shows you think.`,`
value = something that matters most to you
identity = who you are
bias = leaning one way and not seeing it
open-minded = ready to change your mind
evaluate = weigh both sides and decide
perspective = where you look from
lens = a way to see things`,`
Can your worldview change?|Yes|No|Only once|Most people’s do.
What makes a strong RE answer?|Two views, reasons, then your own|A long list|Only your view|Point, reason, example.
Two people see the number 6 and 9. Who is right?|Both, from where they stand|Neither|The taller one|That is perspective.
What should you do before you judge a belief?|Understand it|Laugh|Skip it|Try to say it so that a believer would nod.
Which one is a value?|Honesty|Blue|Tuesday|What would you never give up?`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].re.days=1;
}
