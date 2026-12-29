/* YEAR 8 MUSIC, PE AND RE (ages 12 to 13). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',8), {wk:p,back:pb}=KIT.weeks('pe',8), {wk:r,back:rb}=KIT.weeks('re',8);
COURSE[8].music=[
/* ---- autumn term: minor keys, blues and theatre ---- */
m('Major and minor','One note can turn the sun off.','sun-behind-cloud',`
often fits a major key|a wedding march, a happy birthday, a football chant|It sounds bright.
often fits a minor key|a ghost story, a sad goodbye, a spy film|It sounds dark or sad.`,`
major = bright sounding
minor = dark or sad sounding
third = the note that makes a chord major or minor
semitone = the smallest step on a keyboard
tone = two semitones
relative minor = shares the same notes as a major key
key signature = the sharps or flats at the start`,`
C, E, G is C major. How do you make it minor?|Lower E by a semitone|Lift C|Take G away|C, E flat, G.
What is the relative minor of C major?|A minor|C minor|G minor|Neither has any sharps or flats.
What is the pattern of a major scale?|T T S T T T S|S T S T S T S|T T T T T T S|T is a tone and S is a semitone.
How many sharps are in G major?|One|None|Four|It is F sharp.
Must minor music be sad?|No, it can be fast and wild|Yes|It must be slow|Listen to a fiery folk dance.`),
m('Time signatures','March in two, waltz in three.','drum',`
is a simple time signature|4/4, 3/4, 2/4|Each beat splits into two.
is a compound time signature|6/8, 9/8, 12/8|Each beat splits into three.`,`
time signature = how many beats and what kind
bar = a small box of beats
downbeat = the first, strongest beat
anacrusis = notes before the first full bar
compound time = beats that split into three
irregular metre = 5 or 7 beats in a bar
triplet = three notes in the time of two`,`
How many beats are in a bar of 3/4?|3|4|7|The top number tells you.
What does the 4 at the bottom mean?|Crotchet beats|Four bars|Four players|An 8 means quavers.
Which dance has 3 beats?|A waltz|A march|Samba|ONE two three.
How does 6/8 feel?|Two swinging beats|Six heavy ones|Like a march|Think of a jig, or Humpty Dumpty.
How many beats does Take Five have in a bar?|5|4|3|Count one two three, one two.`),
m('Intervals and melody','How far is the jump?','up-down-arrow',`
moves by step|C to D, E to F, G to A|Next-door letters.
moves by leap|C to G, D to A, C up to the next C|It jumps over letters.`,`
interval = the gap between two notes
octave = eight notes apart, with the same letter
fifth = the start of Twinkle Twinkle’s jump
conjunct = moves by step
disjunct = moves by leaps
sequence = a tune repeated higher or lower
phrase = a musical sentence`,`
What is the interval from C up to G?|A fifth|A fourth|A third|Count C, D, E, F, G.
Which tune starts with an octave leap?|Somewhere Over the Rainbow|Baa Baa Black Sheep|Hot Cross Buns|Some-WHERE.
Two notes of Jaws are how far apart?|A semitone|An octave|A fifth|Tiny steps can be scary.
What makes a tune easy to sing?|Small steps and a small range|Huge leaps|No rests|Leave time to breathe.
What is a sequence?|The same shape, starting on another note|The same note|A rest|Try it on a keyboard.`),
m('The blues: where it came from','Pain turned into song.','guitar',`
fed into the blues|work songs, spirituals, African rhythms|Enslaved people brought and made them.
grew out of the blues|rock and roll, soul, jazz|Most pop music has the blues in its family.`,`
blues = music born in the American Deep South
call and response = one sings and others answer
spiritual = a religious song of enslaved people
work song = sung to keep time at work
Great Migration = when Black Americans moved north
Bessie Smith = the Empress of the Blues
Robert Johnson = a guitarist with a devil legend`,`
What are blues songs often about?|Hard times, with some hope|Cars only|Winning|Singing it helps.
Which river area is the home of the blues?|The Mississippi Delta|The Nile|The Thames|Then it went up to Chicago.
Why do some spirituals have hidden meanings?|They could hint at escape|They were jokes|They were in code by law|Historians still argue about which ones.
What changed when the blues got to Chicago?|It got electric guitars|It got harps|It stopped|Muddy Waters played loud clubs.
Why must we know its history?|It came from real suffering and courage|It is on a test|It is old|Give credit where it is due.`),
m('The 12-bar blues','Three chords, twelve bars, no limits.','guitar',`
is a chord in the C blues|C, F, G|They are chords I, IV and V.
is a blue note in C|E flat, G flat, B flat|They sound bent and sad.`,`
12-bar blues = a chord pattern of twelve bars
chord I = the home chord
chord IV = built on the fourth note
chord V = built on the fifth note
blue notes = flattened 3rd, 5th and 7th
walking bass = steady steps, one on each beat
turnaround = leads back to the start`,`
What are the first four bars?|I I I I|I IV V I|V V V V|Then IV IV I I, then V IV I I.
In C, what is chord V?|G|F|D|Count C, D, E, F, G.
In G, what is chord IV?|C|D|A|Count G, A, B, C.
How do blues words go?|AAB: a line, the same line, an answer|ABAB|No rhyme|“Woke up this morning...”
How do you swing quavers?|Long, short, long, short|All even|All short|It feels like skipping.`),
m('Improvise','Make it up. There are no wrong notes, just braver ones.','saxophone',`
helps you to improvise|a blues scale, leaving gaps, repeating a riff, listening|Start with three notes.
makes a solo dull|never stopping, always the same volume, not listening|Say something, then breathe.`,`
improvise = make up music as you play
riff = a short phrase that repeats
pentatonic scale = five notes that sound good together
solo = one player takes the lead
lick = a small phrase that players collect
trading fours = taking turns, four bars each
scat = singing nonsense sounds as a solo`,`
Who was the queen of scat?|Ella Fitzgerald|Adele|Bessie Smith|She forgot the words once and made up better ones.
Which notes are C pentatonic?|C D E G A|C E G B D|C D E F G|No semitones, so nothing clashes.
What do you do if you hit a wrong note?|Play it again as if you meant it|Stop|Say sorry|Then slide to the next one.
What makes a solo tell a story?|A quiet start, a build, an end|All loud|All fast|Use space.
Who said that it takes a long time to play like yourself?|Miles Davis|Mozart|Elvis|Find your own voice.`),
m('Jazz','Swing it.','trumpet',`
is a jazz star|Louis Armstrong, Billie Holiday, Duke Ellington, Nina Simone|Listen to one tonight.
is a style of jazz|swing, bebop, Dixieland, fusion|It keeps changing.`,`
New Orleans = where jazz was born
swing = a bouncy, uneven beat
big band = about 17 players
rhythm section = drums, bass and piano or guitar
syncopation = accents off the beat
head = the main tune of a jazz piece
standard = a tune that every jazz player knows`,`
What did Louis Armstrong play?|The trumpet|The harp|The organ|He sang with a gravelly voice, too.
What was Strange Fruit about?|The murder of Black Americans|A shop|A pie|Billie Holiday sang it with the lights off.
What is the order of a jazz tune?|Head, solos, head|Solos only|A, B, C, D|You come home at the end.
What does a double bass do in swing?|Walks|Sleeps|Solos all the time|One note for each beat.
Why was the Cotton Club unfair?|Black stars played, but only white people could sit|It was cold|It was dear|That was Harlem in the 1920s.`),
m('Musicals','When words are not enough, sing.','performing-arts',`
is a musical|Hamilton, Matilda, Wicked, West Side Story|Songs tell the story.
is a job in a musical|the lyricist, the choreographer, the conductor, the lighting designer|It takes a small army.`,`
libretto = the words of the whole show
lyricist = writes the words of the songs
overture = music before the show starts
“I want” song = tells us what the hero dreams of
ensemble = the whole cast sings
reprise = a song that comes back
choreographer = makes the dances`,`
What is special about Hamilton?|It tells American history with rap|It has no music|It is in Latin|Actors of colour play the Founding Fathers.
Which play is West Side Story based on?|Romeo and Juliet|Macbeth|Hamlet|The gangs are the two families.
Why does a song come back later?|To show what has changed|They ran out|To rest|The same tune can now be sad.
Where are the big theatres in London?|The West End|Kew|Heathrow|In New York it is Broadway.
What is a triple threat?|Someone who sings, acts and dances|Three villains|A chord|It takes years of training.`),
m('Write for the stage','One feeling, one song.','microphone',`
builds up a song|a key change, more voices, a louder drum, a higher note|Save it for the end.
calms down a song|one voice, soft strings, a slow tempo|Now we can hear the words.`,`
melody = the tune
chorus = the part that comes back with the same words
bridge section = new music near the end of a song
modulation = changing key
recitative = singing that is close to talking
underscore = quiet music beneath speech
hook = the bit that sticks in your head`,`
What does a key change up a tone do?|Lifts the energy|Makes it sad|Stops it|You hear it in many last choruses.
What is a good first line?|One that shows who I am|A list of facts|La la la|Start in the middle of a feeling.
Where do you put the highest note?|On the most important word|Anywhere|On “the”|It is the peak.
Sad words with a jolly tune: what does it do?|It feels odd and clever|It is a mistake|Nothing|It is called irony.
How do you check your song?|Sing it with no backing|Look at it|Count words|A strong tune stands by itself.`),
m('Harmony and chords','Stack them, flip them, join them.','musical-keyboard',`
is a note of the F major chord|F, A, C|Play one, miss one.
is a note of the G major chord|G, B, D|Play one, miss one.`,`
triad = a chord of three notes
inversion = the same chord with a new note at the bottom
root position = the name note is at the bottom
broken chord = one note at a time
cadence = the end of a phrase, like a full stop or comma
seventh chord = a triad with one more note
drone = one note held under it all`,`
Which cadence sounds finished?|V to I|I to V|I to IV|It is a perfect cadence.
Which one sounds like Amen?|IV to I|V to I|I to V|It is a plagal cadence.
Why use inversions?|Your hand moves less|To be loud|To be slow|It sounds smoother, too.
What is E, G, C?|C major with E at the bottom|E major|G major|It is the first inversion.
What is chord vi in C?|A minor|F major|G major|C, G, Am and F make many hits.`),
m('Read the bass clef','Good boys deserve football always.','musical-score',`
is played in the bass clef|the cello, the trombone, a pianist’s left hand, the tuba|It is for low notes.
is played in the treble clef|the flute, the violin, the trumpet|It is for high notes.`,`
bass clef = shows where F is
ledger line = a tiny extra line for very high or low notes
middle C = joins the two staves
grand staff = treble and bass together
accidental = a sharp, flat or natural in the music
natural = cancels a sharp or flat
tie = joins two notes into one long one`,`
Which notes are on the lines of the bass clef?|G B D F A|E G B D F|F A C E G|Good boys deserve football always.
Which notes are in the spaces of the bass clef?|A C E G|F A C E|B D F A|All cows eat grass.
Where is middle C in the bass clef?|One line above|In the middle|One line below|In the treble clef it is one line below.
What do the two dots mark?|The F line|Loud|Repeat|One is above and one is below.
Two crotchets are tied. How long do you hold?|Two beats|One beat|Four beats|Do not play the second one.`),
m('Christmas: arrange a carol','Same tune, new coat.','christmas-tree',`
is a way to arrange a tune|change the style, add a harmony, swap the instruments, change the beat|The tune is still there.
is a famous carol|Silent Night, O Holy Night, Ding Dong Merrily on High|People have sung them for over a century.`,`
arrangement = a new version of a piece
descant = a high tune over the top
a cappella = with no instruments
SATB = soprano, alto, tenor, bass
countermelody = a second tune that fits
unison = all sing the same notes
intro = what comes before the song starts`,`
Why was Silent Night first sung with a guitar?|The organ may have been broken|Guitars were loud|It was a law|That is the story, from Austria in 1818.
Which voice is lowest?|Bass|Alto|Tenor|SATB goes from high to low.
How do you make a carol jazzy?|Swing it and add 7ths|Slow it|Drop the tune|Try brushes on a drum.
What is a good way to end?|Slow down and hold the last chord|Just stop|Fade the first verse|It is called a rallentando.
Who sings the descant?|The sopranos|The basses|The drummer|Save it for the last verse.`),
m('Perform with nerves','Butterflies in formation.','studio-microphone',`
helps with nerves|slow breaths, knowing it well, smiling, playing to a friend first|Nerves mean that you care.
makes nerves worse|too much cola, no practice, thinking only of mistakes|Look after yourself.`,`
stage fright = fear of performing
sound check = testing before a show
stage presence = making people watch you
cue = a sign to start
encore = one more at the end
monitor = a speaker so players can hear themselves
warm-up = gets voice and fingers ready`,`
You make a mistake. What do you do?|Keep going|Start again|Run off|Most people will not notice.
What part must you know best?|The start and the end|The middle|None|That is what they remember.
How do you breathe to calm down?|Out for longer than in|Very fast|Hold it|In for 4, out for 6.
Where do you look?|Just over their heads|At your feet|At the clock|It looks like you see them all.
What does a good listener do?|Stays quiet and claps|Talks|Films it all|You give the player courage.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: film, the world, dance music ---- */
m('Film music','Close your eyes and you will still be scared.','clapper-board',`
builds fear|low strings, silence, a heartbeat drum, clashing notes|You feel it in your tummy.
builds hope|a rising tune, warm horns, a major chord|Your heart lifts.`,`
score = the music written for a film
leitmotif = a tune for a person or idea
diegetic = music that the characters can hear
non-diegetic = music only for us
Mickey-Mousing = music that copies each move
ostinato = a pattern that repeats
spotting = choosing where the music goes`,`
Who wrote the music for Star Wars and Jaws?|John Williams|Hans Zimmer|Mozart|He has over 50 Oscar nominations.
A radio plays in the scene. What is it?|Diegetic|Non-diegetic|A leitmotif|The people in the film can hear it.
Who scored The Lion King and Inception?|Hans Zimmer|Elton John alone|Bach|He mixes orchestra and synths.
What is a jump scare’s secret?|Quiet, then sudden noise|Loud all the time|A song|The silence does the work.
Who wrote the scary music for the shower in Psycho?|Bernard Herrmann|John Williams|Elvis|Only strings, stabbing.`),
m('Compose for a film clip','Watch, spot, sketch, sync.','film-frames',`
is a way to show a chase|a fast ostinato, short notes, rising pitch|It never lets you rest.
is a way to show a sad scene|one slow piano, long notes, lots of space|Less is more.`,`
sync = match sound to the picture
tempo map = where the speed changes
sting = a sudden chord for shock
pad = a soft chord held for long
foley = sounds made by hand, such as footsteps
crescendo = getting louder
dissonance = notes that clash`,`
What do foley artists use for horses?|Coconut shells|Real horses|Drums only|Celery makes good broken bones!
What do you do first?|Watch with no sound and list the key moments|Write|Pick a drum|Note the times.
How do you make space sound empty?|High, thin, slow notes|A big band|A jig|Add a long echo.
What does cutting the music suddenly do?|Makes us sit up|Nothing|Ends the film|Silence is a sound, too.
How long is a 30 second clip at 120 beats a minute?|60 beats|30 beats|120 beats|Two beats each second.`),
m('Gamelan','Bronze, bowls and no solo stars.','bell',`
is a gamelan instrument|the big gong, the bonang, the saron|Most of them are bronze, and you hit them.
is true of gamelan|tunes that lock together, no conductor, take off your shoes|Everyone counts the same.`,`
gamelan = an orchestra from Indonesia
Java = an island with slow, calm gamelan
Bali = an island with fast, bright gamelan
gong ageng = the biggest gong, and the soul of the group
slendro = a scale of five notes
pelog = a scale of seven notes
interlocking = parts that fit like teeth`,`
Which composer heard gamelan in Paris in 1889?|Debussy|Beethoven|Elvis|It changed how he wrote.
Why do you not step over an instrument?|It is a sign of respect|It is hot|It is loud|They are thought to have a spirit.
What does the big gong do?|Marks the end of each cycle|Plays the tune|Keeps quiet|Music goes round in circles.
Who tells the band to speed up?|The drummer|A man with a stick|The gong|He leads with his hands.
What does it often go with?|Shadow puppets and dance|Football|Films|A show can last all night.`),
m('Bhangra and Bollywood','From harvest fields to dance floors.','long-drum',`
is a sound of bhangra|the dhol, the tumbi, a shout of “hoi!”|You cannot stand still.
is a feature of a Bollywood song|playback singers, big strings, a dance with a huge cast|The star on screen only mimes.`,`
bhangra = harvest music from Punjab
dhol = a big two-sided drum
tumbi = a guitar with one string
chaal = the main bhangra beat
playback singer = sings for the film star
fusion music = mixes styles
Diwali = a time when you may hear it`,`
Where did British bhangra grow?|Southall and Birmingham|Oxford|Dover|Young Punjabis mixed it with disco and reggae.
How does the chaal beat go?|With a swing, in eight|In three|With no beat|Dha, na-na-na, na, dha, dha, na.
Who sang in over a thousand Hindi films?|Lata Mangeshkar|Adele|Shakira|She was called the Nightingale of India.
What was bhangra first for?|The wheat harvest|War|Sleep|The dance copies farm work.
Which hit mixed bhangra with rap in 2003?|Mundian To Bach Ke|Hey Jude|Thriller|Panjabi MC took it to the top ten.`),
m('Latin beats','Clave is the key.','maracas',`
is a Latin style|salsa, tango, bossa nova, mambo|Each has its own steps.
is a Latin instrument|congas, the güiro, claves, timbales|Many came through Cuba.`,`
clave = the five-hit pattern that holds it all
salsa = dance music from Cuba and New York
tango = a tense dance from Argentina
bossa nova = soft, cool songs from Brazil
mariachi = trumpets and violins from Mexico
montuno = a repeating piano pattern
Celia Cruz = the Queen of Salsa`,`
What is the son clave?|Three hits, then two|Four even hits|One hit|1, 2, 3... 1, 2.
What did Celia Cruz shout?|¡Azúcar!|Olé!|Bravo!|It means sugar, and it recalled the plantations.
Which drum do you play with your hands?|The conga|The timbale|The snare|Slap, tone and bass.
Which song is a famous bossa nova?|The Girl from Ipanema|La Bamba|Despacito|It is one of the most recorded songs ever.
What does a tango feel like?|Sharp, close and dramatic|Sleepy|Silly|It came from the port of Buenos Aires.`),
m('Minimalism','Tiny changes, big trance.','wavy-dash',`
is a minimalist trick|phasing, adding a note each time, a steady pulse|It changes so slowly that you miss it.
is a minimalist composer|Steve Reich, Philip Glass, Terry Riley|They began in the 1960s.`,`
minimalism = small patterns that slowly change
cell = a tiny pattern
phasing = two copies slip out of step
additive melody = one more note each time
loop = plays again and again
pulse = the steady beat
layering = putting patterns on top of each other`,`
What do you need for Clapping Music?|Two people who clap|An orchestra|A piano|One part shifts by a beat.
How many short patterns are in Riley’s In C?|53|3|1,000|Each player moves on when they like.
What inspired Steve Reich?|African drumming, trains and tape loops|Silence|Opera|He studied in Ghana.
What do you listen for?|What has changed?|The words|The end|It can be like watching clouds.
How do you write some?|Make a 6-note cell, then add or drop one|Write a long tune|Use one chord only|Get a friend to start late.`),
m('Synths and electronic music','Knobs, waves and robots.','level-slider',`
is a sound wave shape|sine, square, sawtooth, triangle|Each has its own flavour.
is a pioneer of electronic music|Delia Derbyshire, Robert Moog, Kraftwerk, Wendy Carlos|They built the future by hand.`,`
synthesizer = makes sound with electricity
filter = takes away some high or low sound
envelope = how a sound starts, stays and stops
attack = how fast it starts
release = how long it fades
sampler = plays recorded sounds
drum machine = makes beats, like the TR-808`,`
Who made the Doctor Who theme sound so strange?|Delia Derbyshire|The Beatles|Bach|She cut and stuck tape in 1963.
Which wave sounds pure, like a whistle?|Sine|Square|Sawtooth|A square one sounds like old games.
What do you hear if you close the filter?|It gets dull and dark|It gets louder|It gets fast|Open it for the drop!
What does a slow attack sound like?|It swells in|It snaps|It clicks|A drum has a fast one.
What do you play with no touch?|The theremin|The cello|The 808|Wave your hands in the air.`),
m('Dance music','Four on the floor.','control-knobs',`
is a dance style|house, techno, drum and bass, garage|DJs pick by mood and speed.
is part of a dance track|the build, the drop, the breakdown, the intro|It is a journey.`,`
BPM = beats per minute
four on the floor = a kick drum on each beat
drop = when the bass comes back
build-up = gets tense before the drop
off-beat hi-hat = the tss between the kicks
side-chain = the kick pushes the other sounds down
remix = a new version of a track`,`
How fast is house music?|About 120 to 130 BPM|60 BPM|200 BPM|Drum and bass is about 174.
Where was house born?|Chicago|Leeds|Paris|In Black and gay clubs of the 1980s.
Where was techno born?|Detroit|Rome|Cardiff|It is the city of car factories.
Why take the bass out before the drop?|It feels bigger when it comes back|It broke|To save power|You miss it, then boom.
How many bars before something new, most often?|8 or 16|1|100|DJs count them.`),
m('Grime and UK rap','Made in bedrooms, heard round the world.','microphone',`
is a UK rap or grime star|Stormzy, Dizzee Rascal, Little Simz, Dave|They talk about real life here.
is a thing rappers use|flow, internal rhyme, wordplay, pauses|It is poetry with a beat.`,`
grime = fast, raw music from East London
MC = the person on the mic
flow = how the words ride the beat
bar = a line of rap
punchline = the clever end of a line
pirate radio = played with no licence
140 = the BPM of grime`,`
Which city’s east side made grime?|London|Bath|York|About 2002, in Bow.
Who was the first Black British solo artist to top the bill at Glastonbury?|Stormzy|Elton John|Adele|It was in 2019.
What did Dizzee Rascal win in 2003?|The Mercury Prize|The World Cup|An Oscar|He was 18.
Which line has internal rhyme?|I fight for the light every night|I like cats|The end|The rhymes are inside it.
How do you count your flow?|Fit it to four beats|Do not count|Use a ruler|Clap 1, 2, 3, 4 and speak.`),
m('Protest songs','Louder than bombs.','raised-fist',`
is a protest song|We Shall Overcome, Alright, Free Nelson Mandela|People sang them in the street.
is a cause that songs have fought for|civil rights, peace, workers’ pay, the planet|A chorus is hard to arrest.`,`
protest = to speak out against
civil rights = fair treatment by law for all
anthem = a song that unites people
verse = the part where the words change
apartheid = the law that kept races apart in South Africa
Bob Dylan = wrote Blowin’ in the Wind
Miriam Makeba = sang against apartheid`,`
Which song did crowds sing with Martin Luther King?|We Shall Overcome|Yesterday|Jingle Bells|It began as a church song.
Why did Miriam Makeba lose her passport?|She spoke out against apartheid|She lost it|She was late|She could not go home for 30 years.
Why are protest songs simple?|So a crowd can join in|They are lazy|For babies|A few words, over and over.
What did The Special AKA ask for in a hit from 1984?|Free Nelson Mandela|A carol|More tea|It taught many people his name.
What would your song say?|What I would change|What I ate|Nothing|Start with one line that you mean.`),
m('Record and mix','From phone to finished track.','headphone',`
is a tool for mixing|volume, panning, EQ, reverb|Small moves make space.
is a recording mistake|too loud and crackly, a phone that rings, wind on the mic|Listen back at once.`,`
DAW = a music studio on a computer
track = one line of recorded sound
panning = left or right
EQ = turn up or down the high and low parts
reverb = the sound of a room
clipping = when it is too loud and breaks up
mastering = the last polish`,`
What does “the red light” warn of?|Clipping|Low battery|A call|Turn the level down.
How far from the mic do you sing?|About a hand’s width|A metre|Lips on it|Use a pop shield for p and b.
Two sounds fight for space. What helps?|Pan one left and one right|Turn both up|Delete all|Or cut some lows with EQ.
What does lots of reverb do?|Makes it sound far away or huge|Makes it dry|Speeds it|Think of a church.
Where should you test your mix?|On headphones, a phone and a speaker|Only once|In a pool|It should work on them all.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term: big works, your own band ---- */
m('Inside a symphony','Four movements, one big idea.','violin',`
is a section of the orchestra|strings, brass, woodwind, percussion|Strings are the biggest.
is a famous symphony writer|Beethoven, Florence Price, Dvořák, Mahler|Their music can fill an hour.`,`
symphony = a long piece for orchestra
movement = one part of a long piece
sonata form = tunes are shown, changed, then come home
exposition = the tunes are shown first
development = the tunes get mixed up
recapitulation = the tunes come home
coda = the tail at the end`,`
How does Beethoven’s Fifth start?|Short, short, short, long|Long, long, long|With a song|Some call it fate at the door.
What was hard for Beethoven?|He went deaf|He was blind|He hated music|He never heard his Ninth with his ears.
Who was the first Black woman with a symphony played by a big US orchestra?|Florence Price|Nina Simone|Ella Fitzgerald|It was in Chicago in 1933.
How many movements do most have?|Four|One|Ten|Fast, slow, dance, fast.
What does the conductor do?|Sets the speed and shapes the sound|Plays the most|Sells tickets|The hard work is at rehearsal.`),
m('Opera','Big feelings, no microphone.','mouth',`
is an opera|The Magic Flute, Carmen, La Bohème, Aida|You already know some of the tunes.
is a type of voice|soprano, tenor, baritone, bass|Each often plays the same kind of role.`,`
opera = a play where nearly all is sung
aria = a big solo
diva = the star singer
surtitles = the words shown above the stage
soprano = the highest voice
baritone = between tenor and bass
libretto of an opera = its words`,`
How do singers fill a hall with no mic?|Breath control and years of training|They shout|Tricks|It is as hard as sport.
Who sings the high, angry aria in The Magic Flute?|The Queen of the Night|The King|A bird|It goes up to a very high F.
Who does the hero often lose out to?|The baritone|The drummer|The tenor|The tenor is often the hero himself.
Which football song is an aria?|Nessun dorma|Three Lions|We Are the Champions|Pavarotti sang it for Italia 90.
What is Carmen about?|A free woman and a jealous soldier|A car|A cat|Set in Seville.`),
m('Women in music','They were always there.','female-sign',`
is a woman composer|Clara Schumann, Fanny Mendelssohn, Hildegard of Bingen, Errollyn Wallen|Many were told not to.
is a star of today|Beyoncé, Taylor Swift, Rosalía|They write, sing and run the show.`,`
Hildegard = wrote music as a nun 900 years ago
Clara Schumann = a star pianist and composer
Fanny Mendelssohn = some of her songs came out under her brother’s name
Ethel Smyth = wrote the March of the Women
Rachel Portman = first woman to win an Oscar for a film score
prodigy = a child with huge talent
royalty = money when your song is played`,`
Which song of Felix Mendelssohn’s did Queen Victoria love, though Fanny wrote it?|Italien|Hey Jude|Greensleeves|He had to own up!
Why did Ethel Smyth lead a song from a prison window?|She was a jailed suffragette|She was bored|It was hot|She beat time with a toothbrush.
Why do we know so few old women composers?|They were kept from learning and printing|They did not exist|They were bad|We are still finding their work.
What did blind auditions do in orchestras?|More women got in|Fewer played|Nothing|A screen hides who is playing.
What did Taylor Swift do to own her songs?|Recorded them again|Gave up|Stole them|Look for “Taylor’s Version”.`),
m('Folk songs and sea shanties','Songs with no known author.','anchor',`
is a job with its own songs|hauling ropes, weaving cloth, mining coal|The beat made it easier.
is a folk instrument|the fiddle, the concertina, the bodhrán, the tin whistle|You can play them in a pub.`,`
folk song = passed on by ear
sea shanty = a song to pull ropes together
ballad = a song that tells a story
oral tradition = passed on by mouth
Cecil Sharp = collected old songs by bike
mode = a kind of old scale
session = players who meet and join in`,`
What is The Wellerman about?|Waiting for a supply ship|A well|A doctor|It comes from New Zealand, and went viral in 2021.
Why does a shanty have a leader?|To set the speed of the work|To be paid|To rest|All pull on the strong beat.
Why are there many versions of one song?|People change it as they pass it on|Bad printing|A law|It is like a long game of whispers.
What is a bodhrán?|An Irish frame drum|A flute|A dance|You hit it with a small stick.
What do songs keep alive?|How ordinary people lived|Kings only|Nothing|History books often forget them.`),
m('Tuning the world','Pentatonic, raga, maqam, blues.','globe-with-meridians',`
is a scale or system from around the world|maqam, raga, slendro, pentatonic|A tune can live in any of them.
is a string instrument of the world|the oud, the koto, the kora, the erhu|Some have 2 strings, and some 21.`,`
maqam = a set of notes and moods in Arabic music
quarter tone = half a semitone
kora = a harp with 21 strings from West Africa
griot = keeps history in song in West Africa
oud = the ancestor of the lute
koto = a long Japanese zither
throat singing = one person sings two notes`,`
Where do people sing two notes at once?|Mongolia and Tuva|Spain|Kent|It copies wind and rivers.
What does a griot do?|Remembers families and history in song|Cooks|Sells drums|“When one dies, a library burns.”
Why can a piano not play a maqam well?|It has no quarter tones|It is loud|It is black|Some notes fall in the cracks.
What is the kora’s body made from?|Half a gourd|Glass|A tin|It is covered in cow skin.
Which scale turns up nearly everywhere?|Pentatonic|Chromatic|Major only|Sing Amazing Grace.`),
m('Cover versions','Make it yours.','repeat-button',`
is a way to change a song|slow it down, change major to minor, strip it to one voice, swap the style|Keep the heart of it.
stays the same in most covers|the words, the main tune|Or we would not know it.`,`
cover = a new recording of someone’s song
original = the first version
mash-up = two songs mixed
sample = a bit of an old record in a new one
tribute = a cover to honour someone
interpretation of a song = how you choose to perform it
transpose = move to another key`,`
Who wrote I Will Always Love You?|Dolly Parton|Whitney Houston|Elvis|Whitney’s cover sold over 20 million.
Who made Hallelujah famous after Leonard Cohen?|Jeff Buckley|Mozart|Abba|There are over 300 versions.
Who gets paid when you sell a cover?|The songwriter too|Only you|No one|That is the law.
Your voice is low. What do you do with the song?|Transpose it down|Shout|Skip the high bits|Move every chord by the same step.
What makes a great cover?|We hear the song as if new|It is the same|It is longer|What do you want to say?`),
m('Form a band','Listen more than you play.','guitar',`
is a job in a band|bass, drums, lead vocals, keys|Lock in together.
helps a band to get on|turn up on time, share ideas, tune up first|Most bands break up over people, not music.`,`
bassist = joins the beat to the chords
drum fill = a short burst between sections
power chord = just two notes, root and fifth
tab = music shown as string and fret numbers
set list = the songs in order
tight = all play exactly together
jam = play with no plan`,`
Who do the drums lock with?|The bass|The singer|The crowd|Kick drum and bass note at once.
You play too loud. What do the others hear?|Only you|All|Nothing|If you cannot hear the singer, turn down.
What is a basic rock beat?|Kick on 1 and 3, snare on 2 and 4|Snare all the time|Kick on 2|Add hi-hats on quavers.
What do you practise most?|The hard four bars|The whole song only|The bow|Slow it, loop it, speed it up.
How do you start together?|Count in four clicks|Guess|Nod at the end|One, two, three, four!`),
m('Music and other subjects','Maths, science, words.','atom-symbol',`
links music with science|sound waves, how the ear works, electricity in a guitar|It is physics you can dance to.
links music with maths|fractions of a beat, patterns, frequency ratios|Pythagoras knew this.`,`
frequency = how many waves each second
hertz = the unit of frequency
overtones = quiet higher notes inside a note
resonance = when something shakes in sympathy
decibel = a unit of loudness
pickup = turns string movement into electricity
440 Hz = the note A for tuning`,`
What happens to pitch if you halve a string?|It goes up an octave|It goes down|It stops|The frequency doubles.
What is an octave above 440 Hz?|880 Hz|441 Hz|220 Hz|Double it.
How loud is too loud for long?|Over 85 dB|10 dB|40 dB|That is a noisy street. Rest your ears.
Why does a guitar have a hollow body?|To make the sound louder|To store picks|To float|The air inside shakes too.
What helps ears at a gig?|Earplugs|Cotton wool|Standing by the speaker|Hearing does not grow back.`),
m('Jobs in music','On stage, backstage, off stage.','briefcase',`
is a job in music|sound engineer, music therapist, producer, instrument maker|Most are not on the stage.
is a skill you need|listening, turning up, handling feedback|Talent is just the start.`,`
producer = shapes how a record sounds
sound engineer = runs the desk
music therapist = helps people through music
session player = paid to play on others’ songs
manager = plans an artist’s career
luthier = makes guitars and violins
publisher = looks after songs and collects money`,`
How can music help someone with dementia?|Old songs bring back memories|It cannot|It is loud|People who cannot talk may sing.
How much does one stream pay?|Less than a penny|£1|£10|So artists tour and sell T-shirts.
Which one fixes the sound at a gig?|The sound engineer|The luthier|The publisher|They were there hours before you.
Who earns from a song on the radio?|The writer and the performers|No one|The listener|It is called a royalty.
How do you begin?|Join a choir, a band or a club|Wait|Buy a suit|Ask your music teacher.`),
m('Big project: your song','Four chords and the truth.','spiral-notepad',`
is a part of a song|a verse, a pre-chorus, a middle eight, an outro|Each has a job.
is a place to find ideas|a diary, something you overheard, a dream, a photo|Carry a notebook.`,`
song structure = the order of its parts
middle eight = eight bars of something new
pre-chorus = lifts you up to the chorus
rhyme scheme = the pattern of rhymes
demo = a rough recording
co-write = write with someone else
earworm = a tune that you cannot stop hearing`,`
Which structure is common?|Verse, chorus, verse, chorus, bridge, chorus|Chorus only|Verse, end|Learn it, then break it.
Which chords could you use?|G, D, Em, C|G, G sharp, A, B flat|Only G|Hundreds of songs do.
Your chorus sounds like your verse. What helps?|Higher, longer notes|Nothing|Fewer people|Make it lift.
How do you end writer’s block?|Set a timer and write rubbish|Wait a year|Copy|One good line will hide in it.
When is it done?|When you can sing it to someone|Never|After a day|Then make it better.`),
m('Everyone can play','Feel it, blink it, tap it.','ear-with-hearing-aid',`
is a musician who is or was disabled|Stevie Wonder, Evelyn Glennie, Django Reinhardt|They found their own way to play.
is a way to open music to all|big coloured notes, a tablet with eye control, a chair by the speaker|Change the tools, not the person.`,`
Evelyn Glennie = a deaf drummer who feels sound with her body
Django Reinhardt = a jazz guitarist who used two fingers after a fire
Stevie Wonder = a blind singer and star of soul
one-handed recorder = lets you play with one hand
relaxed concert = you may move and make noise
Braille music = notes made of raised dots
Paraorchestra = a professional orchestra with disabled and non-disabled players`,`
Why does Evelyn Glennie play with bare feet?|To feel the vibrations|She has no shoes|To be quiet|Low notes shake your legs, and high ones your face.
How did Django play after a bad burn?|He found new shapes with two fingers|He stopped|He sang only|His style changed jazz.
What is a relaxed concert?|One where you can move, talk and leave|One in bed|One with no music|It suits babies and autistic people, too.
How might someone play with just their eyes?|A computer follows where they look|They cannot|With a drum|It turns looks into notes.
Your friend cannot hold a stick. What do you ask?|What would work for you?|Do you want to sit out?|Nothing|They know best.`),
m('Listen like a critic','Three times: feel it, map it, name it.','headphone',`
is a good way to talk about music|the strings enter in the second verse, the tempo doubles, the bass drops out|Say what and when.
is too vague to help|it is good, it is boring, I like the bit in the middle|Say why.`,`
review = says what works and what does not
texture = how many layers
monophonic = one line alone
homophonic = a tune with chords
polyphonic = many tunes at once
timbre = the colour of a sound
MAD T-SHIRT = a way to remember the elements`,`
One singer alone. What is the texture?|Monophonic|Polyphonic|Homophonic|Mono means one.
A tune with strummed chords. What is it?|Homophonic|Monophonic|Polyphonic|Most pop is like this.
What do you do on the first listen?|Just feel it|Write a lot|Skip|Then draw a map of it.
What does the D in MAD T-SHIRT stand for?|Dynamics|Dance|Drum|Melody, articulation, dynamics...
A critic hates your song. What do you do?|See if there is one thing to learn|Quit|Shout|It is one person’s ear.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].music.days=1;

COURSE[8].pe=[
/* ---- autumn term: training and winter games ---- */
p('Set your own goals','A wish with a date.','bullseye',`
is a SMART goal|run 2 km without stopping by half-term, do 10 press-ups by May, swim twice a week until Easter|You can check it.
is a vague goal|get fitter, be better at sport, try harder|How would you know?`,`
SMART = specific, measurable, achievable, relevant, timed
motivation = what makes you want to do it
intrinsic = from inside, because you love it
extrinsic = from outside, such as a medal
personal best = your own best result
self-discipline = doing it even when you do not want to
training log = a diary of what you did`,`
What does the T in SMART mean?|Timed|Tough|Tidy|Give it a date.
Which motivation lasts longest?|Loving the sport|A prize|Being shouted at|Find something that you enjoy.
You miss a week. What do you do?|Start again gently|Give up|Do three weeks at once|Too much, too soon causes injury.
Who should you compare with?|You, last month|The fastest in class|A film star|Everyone grows at their own time.
Why write it down?|You see how far you have come|To show off|By law|Small steps add up.`),
p('Parts of fitness','Fast is not the same as fit.','flexed-biceps',`
is a part of fitness linked to skill|agility, balance, coordination, reaction time|Your brain trains these.
is a part of fitness linked to health|strength, flexibility, stamina|It helps you to live longer.`,`
agility = changing direction fast
muscular endurance = using a muscle again and again
cardiovascular endurance = the heart keeps going
power = strength used fast
reaction time = how soon you respond
coordination = using body parts together
body composition = how much is fat, muscle and bone`,`
What does the Illinois test measure?|Agility|Strength|Flexibility|You weave round cones.
What does the ruler drop test measure?|Reaction time|Power|Balance|Catch it as soon as it falls.
Which does a marathon runner need most?|Cardiovascular endurance|Power|Reaction time|A sprinter needs power.
Which does a goalkeeper need most?|Reaction time|Stamina|Long hair|And power, and coordination.
What does sit and reach test?|Flexibility|Speed|Agility|It is for your back and hamstrings.`),
p('How training works','Stress, rest, grow.','chart-increasing',`
is a rule of training|overload, progression, specificity, rest|They spell out how to get fitter.
is a type of training|interval, circuit, Fartlek, continuous|Pick one that fits your sport.`,`
overload = doing a bit more than you are used to
progression = going up in small steps
specificity = train for your own sport
reversibility = use it or lose it
FITT = frequency, intensity, time, type
Fartlek = Swedish for speed play
plyometrics = jumping to build power`,`
How soon do you lose fitness if you stop?|In two or three weeks|Never|In an hour|That is reversibility.
When do muscles grow?|When you rest|While you lift|When you are asleep only|Training breaks, rest builds.
Which suits a footballer best?|Interval training|A long slow swim|Darts|Football is stop and start.
What does the I in FITT mean?|Intensity|Injury|Inside|It is how hard you work.
How much more should you add each week?|About 10%|100%|50%|Slow and steady keeps you safe.`),
p('Football: attack and defend','Pass, move, press.','soccer-ball',`
is an attacking idea|overlap, one-two, switching play, making width|It opens up space.
is a defending idea|marking, pressing, staying goal side, dropping back|It closes space.`,`
overlap = run past a team-mate on the outside
one-two = pass and get it straight back
offside = past the last defender when the ball is played
press = close them down fast
clean sheet = no goals let in
formation = how the team is set out, such as 4-3-3
through ball = a pass behind the defence`,`
Which foot part gives the safest short pass?|The inside|The toe|The heel|It has the most surface.
You are the last defender. What do you do?|Slow them down and wait|Dive in|Fall over|Help may come.
Can you be offside in your own half?|No|Yes|Only at home|And not from a throw-in.
What does 4-3-3 add up to?|10, plus the goalkeeper|11|9|The keeper is not counted.
Who won the women’s Euros in 2022?|England|France|Spain|And they won it again in 2025.`),
p('Rugby: tackle and ruck','Cheek to cheek, ring of steel.','rugby-football',`
makes a tackle safe|head to the side, arms wrapped, eyes up, low body|Your coach will teach you first.
is a penalty in rugby|a high tackle, a forward pass on purpose, offside|Safety comes first.`,`
ruck = players over a ball on the ground
maul = the ball carrier is held up on their feet
scrum = both sets of forwards push
line-out = a throw from the side
try = five points for touching down
conversion = two points for a kick after a try
knock-on = dropping it forwards`,`
How many points for a try and conversion?|7|5|8|5 and 2.
Where does your head go in a tackle?|To the side or behind|In front|Under|Never across the body.
What do you do when you are tackled?|Let go and place it back|Hold on|Kick it|Then your team can ruck.
How many are in a union team?|15|13|11|League has 13.
Who won the women’s Rugby World Cup in 2025?|England|New Zealand|Canada|They beat Canada at Twickenham.`),
p('Netball: win the space','Three seconds, one foot.','basketball',`
can score in netball|GS, GA|They are the shooters.
cannot score in netball|C, WD, GK, WA|They set it up or stop it.`,`
footwork rule = the landing foot must not come down again
obstruction = closer than 0.9 m to the player with the ball
contact = pushing or bumping
centre pass = starts play after each goal
dodge = fool your marker
zone defence = guard a space, not a person
rebound = catch a missed shot`,`
How long can you hold the ball?|3 seconds|5 seconds|10 seconds|Think before you catch.
How far away must a defender stand?|0.9 m|2 m|0.1 m|It is 3 feet.
How many are on court for a team?|7|5|9|GS, GA, WA, C, WD, GD, GK.
What is a good way to get free?|Sprint one way, then turn|Stand still|Shout|Change speed.
Who can go nearly everywhere?|The centre|The goal shooter|The keeper|But not in the two circles.`),
p('Basketball: plays and zones','Pick, roll, score.','basketball',`
is a violation|double dribble, travelling, three seconds in the key|The ball goes to the other side.
is a skill|a lay-up, a pivot, a crossover, a jump shot|Practise with both hands.`,`
lay-up = shot on the move, off the board
pick and roll = block a defender, then run to the hoop
fast break = attack before they get back
key = the painted box by the hoop
assist = a pass that leads to a score
man-to-man = each guards one player
box out = get between them and the hoop`,`
How many steps in a lay-up?|Two|Five|None|From the right: right, left, up.
How many points from outside the arc?|3|2|1|A free throw is 1.
What does BEEF stand for in shooting?|Balance, eyes, elbow, follow through|Ball, ear, end, foot|Big, easy, extra, fun|Snap your wrist at the end.
How many fouls and you are out, in world rules?|5|3|10|It is 6 in the NBA.
Where do you look as you dribble?|Up the court|At the ball|At your feet|Feel it with your fingertips.`),
p('Hockey: beat the press','Low, strong, quick.','field-hockey',`
is a hockey skill|the Indian dribble, a reverse stick stop, a drag flick, a block tackle|Keep your knees bent.
is against the rules in hockey|using the back of the stick, kicking the ball, a wild swing near someone|Sticks can hurt.`,`
Indian dribble = roll the stick over the ball side to side
reverse stick = turn the stick over
short corner = a set play after a foul in the D
D = the shooting circle
self-pass = take a free hit to yourself
channel = push them to the weak side
shin pads = save your legs`,`
Where must you shoot from?|Inside the D|Anywhere|Halfway|It is also called the circle.
Which side of the stick may you use?|The flat side|The round side|Both|Turn it over for reverse.
Which hand turns the stick?|The left, at the top|The right|Both|The right hand just guides.
What must you wear?|A mouth guard and shin pads|A helmet|Gloves only|Teeth do not grow back.
Which team won Olympic gold in 2016?|GB women|France men|India women|It went to a shoot-out with the Netherlands.`),
p('Volleyball','Dig, set, spike.','volleyball',`
is a volleyball shot|a dig, a set, a spike, a serve|You get three touches.
is a fault in volleyball|touching the net, catching the ball, hitting it twice in a row|Let it fly off you.`,`
dig = a low pass with both arms
set = a high pass with the fingers
spike = hit it down hard
rotation = everyone moves round one place
libero = a defender in a different shirt
block = jump at the net to stop a spike
rally = the play until a point is won`,`
How many touches does a team get?|3|2|5|A block does not count.
How many are on court for a team?|6|7|5|Beach volleyball has 2.
Where does the ball land for a dig?|On your forearms|On your palms|On your head|Make a flat platform.
What happens when you win back the serve?|You rotate clockwise|You rest|You swap ends|So everyone gets a turn at each spot.
How many points win a set?|25, and 2 clear|11|50|A fifth set goes to 15.`),
p('Gym: vault and flight','Run, fly, land.','person-cartwheeling',`
is a safe way to land|knees bent, feet together, arms out, still|Squash like a spring.
is a stage of a vault|the run-up, the flight, the push off, the landing|Get each one right.`,`
vault = jump over a box with your hands
flight = the time in the air
springboard = gives you lift
tuck = knees to chest
straddle = legs wide apart
spotter = someone who helps you to be safe
tension = tight muscles from toes to fingers`,`
How do you hit the springboard?|Two feet together|One foot|Sideways|One foot to two feet.
Which gymnast has two vaults named after them?|Simone Biles|Mo Farah|Andy Murray|She has won 11 Olympic medals.
What should you check first?|Mats and box are set right|Your hair|The time|A teacher must be there.
Why land with bent knees?|To take the shock|To look small|To jump again|Straight legs can hurt your back.
Where do you look as you run?|At the end of the box|At the crowd|At your feet|Your body goes where you look.`),
p('Dance: tell a story','Motif, develop, repeat.','ballet-shoes',`
is a way to develop a motif|do it backwards, make it bigger, change the level, slow it down|One idea can last a whole dance.
is a dance style|street, contemporary, Kathak, ballet|Each has rules and rebels.`,`
motif = a short movement idea
canon = the same move, one after another
unison = all together
levels = high, middle and low
stimulus = what gives you the idea
choreography = the plan of a dance
dynamics in dance = how you move, such as sharp or soft`,`
How do you show anger in dance?|Sharp, strong, sudden moves|Slow floats|Small steps|Your face helps, too.
Four dancers do one move a beat apart. What is it?|Canon|Unison|Solo|Like a wave.
What could be a stimulus?|A photo, a poem or a news story|Nothing|A mat|Ask what it feels like.
Which dance came from New York block parties?|Breaking|Ballet|Morris|It was in the Paris Olympics in 2024.
What do you do when a move goes wrong?|Carry on|Stop|Laugh|The crowd does not know the plan.`),
p('Boxing for fitness','No hitting people. Lots of sweat.','boxing-glove',`
is a punch|jab, cross, hook, uppercut|Snap it back to your chin.
is a way to train like a boxer|skipping, pad work, footwork ladders, shadow boxing|It is a whole-body workout.`,`
jab = a straight punch with the front hand
cross = a straight punch with the back hand
guard = hands up by your chin
orthodox = left foot in front
southpaw = right foot in front
non-contact = you never hit a person
combination = a few punches in a row`,`
Where does a punch’s power come from?|Your legs and hips|Your hand|Your hair|Turn your back foot.
Who was the first woman to win Olympic boxing gold?|Nicola Adams|Katie Taylor|Jessica Ennis|London 2012, for Britain, and then again in Rio.
Why do boxers skip?|For light feet and a strong heart|For fun only|To rest|Try 30 seconds on, 30 off.
Which number is a jab?|1|2|3|1, 2 means jab, cross.
What must you do with your thumb?|Keep it outside your fist|Tuck it inside|Point it up|Or you could break it.`),
p('Christmas challenge circuit','Twelve days of fitness.','christmas-tree',`
works your legs|squats, lunges, step-ups, star jumps|These are big muscles.
works your core|the plank, sit-ups, the dead bug, mountain climbers|It holds you up.`,`
circuit = stations that you move round
station = one exercise in a circuit
reps = how many times you do it
sets = groups of reps
core = the muscles round your middle
squat = sit back as if on a chair
burpee = squat, kick back, jump up`,`
How should your back be in a plank?|Flat like a table|Up like a tent|Down like a hammock|Squeeze your tummy.
How do you make a press-up easier?|Knees down|Go faster|One hand|Then move to your toes.
Why put legs next to arms in a circuit?|One part rests as the other works|It is pretty|It is a rule|Do not put two leg stations together.
3 sets of 10 squats. How many?|30|13|10|3 × 10.
How long should you rest between stations?|About 30 seconds|10 minutes|An hour|Shake out and move on.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: body, mind and new games ---- */
p('Muscles in pairs','One pulls, one lets go.','flexed-biceps',`
is a muscle in your leg|the quadriceps, the hamstrings, the gastrocnemius|You use them to run.
is a muscle in your upper body|the biceps, the triceps, the deltoid, the pectorals|You use them to push and pull.`,`
quadriceps = front of the thigh
hamstrings = back of the thigh
gastrocnemius = calf
deltoid = top of the shoulder
gluteus maximus = your bottom, and your biggest muscle
agonist = the muscle that pulls
antagonist = the muscle that lets go`,`
You bend your elbow. Which muscle is the agonist?|The biceps|The triceps|The deltoid|The triceps relaxes.
You kick a ball. Which muscle straightens your knee?|The quadriceps|The hamstrings|The calf|Then the hamstrings slow it down.
What joins muscle to bone?|A tendon|A ligament|Skin|Ligaments join bone to bone.
Which joint is a hinge?|The knee|The hip|The shoulder|Hip and shoulder are ball and socket.
What does the plank use?|Muscles that hold still|Muscles that swing|No muscles|It is called isometric.`),
p('What happens when you train?','Heart, lungs, blood.','anatomical-heart',`
happens at once when you run|your heart beats faster, you breathe deeper, you sweat, you go red|It gets oxygen to your muscles.
happens after months of training|your heart gets bigger, your resting pulse drops, your bones get stronger|Your body adapts.`,`
heart rate = beats each minute
stroke volume = blood pumped in one beat
cardiac output = all the blood pumped in a minute
resting pulse = your heart rate when still
vasodilation = blood vessels widen
adaptation = a long-term change
recovery rate = how soon your pulse drops`,`
What is your maximum heart rate at 13, more or less?|207|100|150|It is 220 minus your age.
Heart rate 150, 80 ml each beat. How much in a minute?|12 litres|1.2 litres|230 ml|150 × 80 = 12,000 ml.
Why do you go red?|Blood comes to the skin to lose heat|You are shy|Sunburn|Sweat cools you, too.
A fit person’s resting pulse is...|lower|higher|zero|The heart pumps more each time.
Why cool down?|To bring the heart down slowly|To get cold|To finish fast|It may stop you from feeling dizzy.`),
p('Badminton: win the rally','Move them, then hit the gap.','badminton',`
is a badminton shot|a smash, a drop shot, a clear, a net shot|Make them look the same at first.
is a tennis word|love, deuce, ace|Badminton uses plain numbers up to 21.`,`
clear = high and deep to the back
drop shot = falls just over the net
smash = hit down hard
ready position = centre of the court, racket up
shuttlecock = what you hit
doubles sides = side by side to defend, front and back to attack
let = play the point again`,`
Where do you go after each shot?|Back to the middle|To the net|To the bench|You can reach every corner from there.
How many points win a game?|21, and 2 clear|11|15|30 is the most it can go to.
They are at the back. What do you play?|A drop shot|A clear|Wait|Make them run.
How fast is the fastest smash?|Over 500 km/h|50 km/h|100 km/h|It is the fastest racket sport.
How must you serve?|From below the waist or a set height|Overarm|With two hands|And across to the other box.`),
p('Handball and Tchoukball','Fast hands.','goal-net',`
is allowed in handball|three steps with the ball, a jump shot, a bounce pass|You can hold it for 3 seconds.
is not allowed in handball|going into the goal area, kicking it, pushing from behind|Only the keeper may stand in the D.`,`
handball = indoor game with goals and hands
tchoukball = bounce it off a frame, with no blocking
goal area = the 6 metre zone
pivot player = plays near the goal area
jump shot = shoot from the air
two-minute suspension = off the court for a foul
frame = the bouncy net in tchoukball`,`
How many are on a handball team?|7|11|5|Six and a keeper.
What is special about tchoukball?|You may not block or tackle|You must kick|There is no ball|A Swiss doctor made it for peace and fewer injuries.
When does a jump shot count over the line?|If you let go before you land|Never|Always|Take off outside.
Where did handball grow up?|Denmark and Germany|Brazil|Japan|It is huge across Europe.
What makes a good fast break?|One long pass|Ten short ones|A rest|The keeper starts it.`),
p('Mind games','The other half of sport.','brain',`
helps you to focus|self-talk, picturing it, a routine, slow breathing|Top players train their minds.
hurts your focus|thinking of the score, arguing with the referee, replaying a mistake|Stay with the next ball.`,`
visualise = picture yourself doing it well
arousal = how fired up you are
self-talk = what you say in your head
in the zone = everything feels easy
choking = going to pieces under pressure
routine = the same steps each time
resilience = getting back up`,`
What is the inverted U theory?|Too calm or too wild are both bad|More is always better|Sport is round|You need just enough.
Which sport needs you calmest?|Archery|Rugby|Sprinting|A steady hand.
You miss a penalty. What do you tell yourself?|Next one|I am useless|It is their fault|Talk like a good friend.
What did Simone Biles do at Tokyo?|Stepped back to look after her mind|Cheated|Slept in|She came back and won gold in Paris.
How do you use a routine?|Bounce twice, breathe, serve|Change it each time|Hurry|It blocks out the noise.`),
p('Eat, drink, win','Fuel and repair.','banana',`
is good before a match|pasta, porridge, a banana|Slow, steady energy.
is good after a match|milk, eggs, chicken with rice|It mends muscles and fills you up.`,`
hydration = having enough water in you
electrolytes = salts lost in sweat
glycogen = sugar stored in your muscles
protein = repairs muscles
carb loading = eating lots of pasta before a long race
dehydrated = short of water
energy balance = food in against energy used`,`
How long before a match should you eat a meal?|Two to three hours|Five minutes|A day|A small snack is OK an hour before.
What is the best drink for most of us?|Water|Cola|Energy drinks|Energy drinks are not for children.
What colour should your pee be?|Pale yellow|Dark brown|Green|Dark means drink more.
Do you need protein powder at 13?|No, food has plenty|Yes|Only on Mondays|Beans, eggs, milk, fish, meat.
Should young athletes skip meals to be light?|No, it harms bones and mood|Yes|Before races|Talk to someone if food worries you.`),
p('Drugs and cheating','Clean sport wins.','prohibited',`
is a banned way to win|steroids, EPO, blood doping, taking a bribe|It harms your body and the sport.
is fair play|owning up, shaking hands, helping someone up|It is called sportsmanship.`,`
doping = using banned drugs in sport
anabolic steroids = build muscle fast but harm the body
EPO = makes more red blood cells
WADA = fights drugs in sport
gamesmanship = bending the rules
match-fixing = losing on purpose for money
beta blockers = slow the heart for a steady hand`,`
Which cyclist lost seven Tour de France titles?|Lance Armstrong|Chris Hoy|Bradley Wiggins|He owned up in 2013.
What can steroids do?|Harm the heart and the mood|Nothing|Make you taller|And cause spots and baldness.
Who might take beta blockers to cheat?|An archer|A sprinter|A swimmer|They stop your hand from shaking.
Which is gamesmanship?|Taking ages over a throw-in when winning|A handshake|A drug|It is legal, but not nice.
Who must check what is in a cold medicine?|The athlete|The crowd|No one|“I did not know” is no excuse.`),
p('Fitness on a budget','No gym? No problem.','running-shoe',`
is free exercise|parkrun, a stairs workout, dancing at home, a walk with a friend|You just need shoes.
costs a lot|a ski trip, a gym membership, a horse|Fun, but you can do without.`,`
bodyweight training = you are the weight
parkrun = a free timed 5 km each Saturday
HIIT = short hard bursts with rests
Tabata = 20 seconds on, 10 off, eight times
sedentary = sitting a lot
active travel = walking or cycling to places
endorphins = chemicals that lift your mood`,`
How much should you move each day at your age?|About 60 minutes|5 minutes|5 hours|It need not be all at once.
How long is Tabata?|4 minutes|40 minutes|4 hours|30 seconds × 8.
What is junior parkrun?|A free 2 km on Sundays|A marathon|A film|It is for ages 4 to 14.
What can beat a bad mood?|A brisk walk|More scrolling|Shouting|Endorphins help.
Which muscles do stairs train?|Legs and bottom|Arms|Neck|And your heart.`),
p('Climbing and trust','Three points on the wall.','mountain',`
is a rule for climbing|check each other’s knots, wear a helmet, look before you let go|Partner check every time.
is a type of climbing|bouldering, lead, speed, top rope|All are now big sports.`,`
belay = hold the rope for a climber
harness = the straps you wear
carabiner = a metal clip that locks
bouldering = low climbs with thick mats and no rope
figure of eight = the knot that ties you in
crux = the hardest move
beta = tips on how to climb a route`,`
What do you push with most?|Your legs|Your arms|Your fingers|Arms get tired fast.
What do you say before you climb?|Climbing? Then wait for: climb on|Go|Nothing|Clear words save lives.
How many points of contact are safest?|3|1|2|Move just one hand or foot.
How do you fall when bouldering?|Bend your knees and roll back|Arms out behind|On your head|Arms out can break a wrist.
Who won Olympic climbing gold for Britain in 2024?|Toby Roberts|Tom Daley|Max Whitlock|He was 19.`),
p('Referee and coach','See the game with new eyes.','stopwatch',`
is a job of a referee|starting the game, keeping it safe, showing cards|Be fair and be loud.
is a job of a coach|planning drills, giving praise, picking a team|Bring the best out of people.`,`
referee = makes sure of the rules
umpire = the official in cricket and netball
VAR = video help for football referees
advantage = play on because the other team gains
drill = a practice of one skill
demonstrate = show how
tactics = the plan to win`,`
How do you give good feedback?|One thing well done, one thing to change|Ten faults|Nothing|Keep it short.
How do you teach a skill?|Show it, let them try, correct one thing|Talk for ages|Shout|Less talk, more balls.
You are the referee and you got it wrong. What now?|Stay calm and carry on|Cry|Run|Even the best do.
What did a yellow and red card copy?|Traffic lights|Fruit|A flag|Ken Aston thought of it at a crossing.
Someone abuses the referee. What do you do?|Do not join in, and report it|Join in|Laugh|No referee, no game.`),
p('Sport for all bodies','See the ability.','wheelchair-symbol',`
is a Paralympic sport|boccia, goalball, wheelchair rugby, sitting volleyball|Some have no Olympic twin.
is a way to include everyone|a bigger ball, a smaller pitch, more time|Change the game, not the person.`,`
Paralympics = top games for disabled athletes
classification = groups athletes by what they can do
boccia = like bowls, for people with limited movement
goalball = for blind players, with a bell in the ball
guide runner = runs with a blind athlete
Ludwig Guttmann = began the Stoke Mandeville Games
adaptive = changed to suit you`,`
Where did the Paralympics begin?|Stoke Mandeville hospital, in 1948|Paris|Rome in AD 80|Guttmann used sport to help hurt soldiers.
Why must the crowd be quiet for goalball?|The players listen for the bell|It is late|It is dull|Then they can roar.
Who has the most Paralympic golds for Britain?|Sarah Storey|Tanni Grey-Thompson|Ellie Simmonds|She rides and once swam. She has 19.
What is murderball?|A nickname for wheelchair rugby|A crime|Dodgeball|Chairs crash on purpose.
What does TREE stand for in changing a game?|Teaching, rules, equipment, environment|Two, run, eat, end|Trees|Pick one and change it.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term: athletics, striking and big ideas ---- */
p('Sprint start','On your marks.','person-running',`
makes a good sprint start|a strong push, a low angle, driving arms, eyes down|Rise up slowly.
wastes time at the start|standing straight up, looking round, tiny steps|Drive for 10 to 20 metres.`,`
starting blocks = what you push off
set position = hips a little above your shoulders
drive phase = the first 20 to 30 metres
false start = moving before the gun
stride length = how far each step goes
cadence = how many steps each second
dip = lean your chest at the line`,`
Which leg goes in front?|Your stronger pushing leg|The left always|Either|Try both and time it.
What counts as crossing the line?|Your chest|Your foot|Your hand|So dip.
How fast did Usain Bolt run at his top speed?|About 44 km/h|20 km/h|100 km/h|That is faster than cars in town.
How soon is too soon after the gun?|Under 0.1 seconds|Under 1 second|Under 5|No one can react that fast.
How do your arms go?|Hip to lip|Across you|Still|Relax your hands.`),
p('Hurdles','Run over, do not jump.','running-shoe',`
is good hurdling|a straight lead leg, a low trail knee, three steps between|Stay close to the top.
slows a hurdler|jumping high, landing on both feet, looking at your feet|You lose speed in the air.`,`
lead leg = goes over first
trail leg = follows flat, to the side
hurdle clearance = how close you go over it
rhythm = the same steps between each one
110 m hurdles = the men’s sprint race
400 m hurdles = one lap with ten barriers
steeplechase = 3,000 m with barriers and water`,`
How many steps do top sprinters take between hurdles?|3|5|10|So the same leg leads each time.
What happens if you knock one down?|Nothing, if it was not on purpose|You are out|You start again|It just slows you.
Who set a 400 m hurdles world record again and again?|Sydney McLaughlin-Levrone|Dina Asher-Smith|Mo Farah|She has run under 51 seconds.
Which event did Jessica Ennis-Hill win with hurdles in it?|The heptathlon|The marathon|The relay|It has seven events in two days.
How do you start to learn?|Low hurdles and a strong run|High ones|With eyes shut|Build it up.`),
p('Middle distance tactics','Run your own race.','stopwatch',`
is a race tactic|sit and kick, front running, a mid-race surge|Know your strength.
is a pacing mistake|going off too fast, stopping to look back, sprinting at 200 m|The last lap always hurts.`,`
pace = how fast you go
split time = the time for one part
kick = the sprint at the end
boxed in = stuck behind and beside others
negative split = the second half is faster
bell lap = the last lap
lactate = builds up when you go hard`,`
You want 1,500 m in 6 minutes. How long for each 100 m?|24 seconds|60 seconds|15 seconds|360 ÷ 15.
How many laps are in 1,500 m?|3 and 3/4|4|15|1,500 ÷ 400.
How do you avoid being boxed in?|Run on the shoulder of the one in front|Hug the rail|Stop|You need space to move.
Who won the 800 m in Paris for Britain?|Keely Hodgkinson|Kelly Holmes|Laura Muir|She was 22.
How do you breathe?|Deep, through nose and mouth|Hold it|Only your nose|Relax your shoulders.`),
p('Jumps: the science','Speed in, height out.','kangaroo',`
is a horizontal jump|the long jump, the triple jump|You want distance.
is a vertical jump|the high jump, the pole vault|You want height.`,`
take-off board = where you must jump from
Fosbury flop = back first over the bar
centre of gravity = the point where you balance
hop, step, jump = the triple jump
hitch kick = running in the air
approach = the run-up
penultimate step = the last but one, and the longest`,`
What angle is best for long jump take-off in real life?|About 20°|About 80°|45° or more|You would lose too much speed.
Why is the flop so good?|Your middle can pass under the bar|It looks cool|It is easy|Dick Fosbury won with it in 1968.
Who jumped 18.29 m in the triple jump in 1995?|Jonathan Edwards|Carl Lewis|Greg Rutherford|It is still the world record.
Where is a long jump measured from?|The board to the nearest mark in the sand|Your toes|Your best foot|So do not fall back!
How do you make your run-up the same?|Measure it and use markers|Guess|Close your eyes|Start with the same foot.`),
p('Throws','From toes to fingertips.','bullseye',`
is an athletics throw|shot put, discus, javelin, hammer|The power comes from the ground.
is a safety rule for throws|stand well back, wait for the call, walk to fetch it, carry it point down|One person decides when.`,`
shot = a heavy metal ball that you push
discus = a flat plate that you spin
javelin = a long spear
release angle = how steep it leaves your hand
sector = the area it must land in
glide = move across the circle
follow through = keep moving after you let go`,`
Do you throw a shot?|No, you push it from your neck|Yes, like a ball|You roll it|Clean palm, dirty neck.
What makes a javelin go far?|Speed of the arm and a clean angle|Weight|Colour|It must land point first.
Which finger does the discus leave last?|The first finger|The thumb|The little one|It spins clockwise from the right hand.
What does crossing the line mean?|A foul throw|Extra points|A win|Block with your front leg.
Where does the power start?|In your legs|In your wrist|In your eyes|Legs, hips, chest, arm.`),
p('Cricket: bat and bowl','Watch it on to the bat.','cricket-game',`
is a cricket shot|a cover drive, a pull, a sweep, a forward defence|Pick it by where the ball lands.
is a way to be out|bowled, caught, lbw, run out, stumped|There are ten ways now.`,`
line = left or right of the stumps
length = how far down the pitch it lands
yorker = lands at your toes
googly = spins the other way
over = six balls
maiden = an over with no runs
The Hundred = a very short game of 100 balls`,`
What is a good length?|One that makes you unsure to go back or forward|Very short|At your head|Then mistakes come.
How do you play a straight ball?|With a straight bat|Across it|Not at all|Elbow high.
36 runs in 6 overs. What is the run rate?|6 an over|30|42|36 ÷ 6.
What does lbw mean?|Leg before wicket|Left back wide|Long bat win|The ball would have hit the stumps.
Who won the 2019 World Cup after a super over?|England|India|Australia|It was at Lord’s, against New Zealand.`),
p('Rounders and baseball: think fast','Where is the next throw?','baseball',`
is a fielding job|backing up, covering a post, a long barrier, calling for the ball|Be ready each time.
is a batting tactic|hit into the gap, run on a no-ball, aim behind first post|Look before they bowl.`,`
long barrier = kneel to stop a ball
backstop = stands behind the batter
half rounder = reaching second post on one hit, say
pitcher = throws the ball in baseball
strike = a good ball that you miss
home run = hit it and get all the way round
relay throw = two throws from far away`,`
A bowler sends it over your head in rounders. What is it?|A no-ball|A rounder|Out|It must be between knee and head.
Two no-balls in a row give what?|Half a rounder|Nothing|A free lunch|Stay calm and count.
Runner is on third. Where do you throw?|To fourth|To first|To the bowler|Stop the score.
Who broke the colour bar in baseball in 1947?|Jackie Robinson|Babe Ruth|Michael Jordan|Every team has retired his number 42.
How do you catch a high ball?|Move under it, hands soft|Snatch|Close your eyes|Give with the ball.`),
p('Tennis: spin and serve','Low to high.','tennis',`
is a kind of spin|topspin, slice, flat, kick|It changes how the ball bounces.
is a Grand Slam|Wimbledon, the US Open, the French Open, the Australian Open|Each has its own floor.`,`
topspin = dips and jumps up
slice = stays low
ace = a serve they cannot touch
double fault = two bad serves in a row
deuce = 40 all
break point = a chance to win on their serve
volley = hit it before it bounces`,`
How do you get topspin?|Brush up the back of the ball|Chop down|Hit it flat|Swing low to high.
How many points in a row do you need from deuce?|2|1|3|Advantage, then game.
What is Wimbledon played on?|Grass|Clay|Ice|Paris is on clay.
Who won the US Open at 18 from the qualifiers?|Emma Raducanu|Serena Williams|Coco Gauff|It was in 2021.
Where do you aim a serve to be safe?|High over the net with spin|At the net|At the umpire|Use it for your second serve.`),
p('Softball and lacrosse','Catch in a net, throw with a stick.','lacrosse',`
is a lacrosse word|cradling, scooping, the crosse, a draw|The game came from Native Americans.
is a softball word|the mound, a slider, a base, an infielder|It uses a bigger ball than baseball.`,`
cradling = rocking the stick so the ball stays in
crosse = the lacrosse stick
scoop = pick up a ground ball
draw = how women’s lacrosse begins
Haudenosaunee = the people who gave us lacrosse
underarm pitch = how you throw in softball
sixes = the short game for the Olympics`,`
What was lacrosse for, long ago?|Healing, prayer and settling fights|Tax|Hunting|Some games had hundreds of players.
Why cradle the ball?|It stays in as you run|It is a baby|It looks nice|Rock your wrists.
How do you pitch in softball?|Underarm|Overarm|With a bat|At top level it is over 100 km/h.
What do you do to scoop?|Get low and run through it|Stand tall|Stop|Bend your knees.
Which Games will have lacrosse sixes again?|Los Angeles 2028|Tokyo 2020|London 2012|It was last a medal sport in 1908.`),
p('Water: save a life','Reach, throw, do not go.','ring-buoy',`
is a safe way to help someone in water|shout for help, throw a float, reach with a stick, call 999|Stay on the bank.
is dangerous|jumping in after them, swimming in a quarry, diving in the unknown|Cold water can stop your breath.`,`
cold water shock = you gasp and cannot breathe well
float to live = lie back and breathe till it passes
rip current = a strong flow out to sea
HELP position = hug your knees to keep warm
lifeguard = watches over swimmers
red and yellow flags = swim between them
treading water = stay up in one place`,`
You fall in cold water. What do you do first?|Float on your back|Swim hard|Take off your shoes|It passes in about 90 seconds.
You are in a rip. Which way do you swim?|Along the beach|Straight back|Out|Or float and wave.
Who do you ask for at the coast on 999?|The coastguard|The library|The shop|Inland, ask for the fire service.
What does a red flag mean?|Do not go in|Swim here|Ice cream|Between red and yellow is safe.
How should you fetch a dog that is in trouble?|Call it from the bank|Jump in|Throw stones|Dogs often get out. Owners may not.`),
p('Women, race and money in sport','Who gets to play?','balance-scale',`
is a person who changed sport|Billie Jean King, Jesse Owens, Muhammad Ali, Marcus Rashford|They spoke up.
is a barrier to sport|cost, no transport, no role models, hate|We can take them down.`,`
sponsor = pays to put its name on a team
equality in sport = fair pay and fair chances
role model = someone you look up to
stereotype = a lazy idea about a group
FA ban = women’s football was kept off club grounds from 1921 to 1971
Kick It Out = fights racism in football
grassroots = local clubs and schools`,`
What did Jesse Owens do in Berlin in 1936?|Won four golds in front of Hitler|Lost|Coached|Yet he had to use a side lift at a party in his honour in New York.
What did Billie Jean King win for in 1973?|Equal prize money at the US Open|A car|A vote|Then she beat Bobby Riggs.
Why was women’s football banned by the FA?|It was drawing huge crowds|No one played|It rained|53,000 came to one match in 1920.
Who took the knee to protest in 2016?|Colin Kaepernick|Tiger Woods|Usain Bolt|It was against racism.
How can a club help?|Free kit to borrow|Higher fees|Closed doors|Ask who is not there, and why.`),
p('Leaders’ sports day','You run it.','trophy',`
is a job on sports day|timekeeper, starter, first aider, scorer|Every one matters.
is good planning|a wet weather plan, a map, water, a list of races|Think of what could go wrong.`,`
leadership = helping others to do their best
delegate = share out the jobs
communication = clear words and signs
heat = a race to get to the final
league = everyone plays everyone
knockout = lose and you are out
inclusive event = has something for everybody`,`
8 teams in a knockout. How many matches?|7|8|16|Each match knocks out one.
6 teams in a league, each plays each once. How many matches?|15|36|12|6 × 5 ÷ 2.
A runner falls. What is first?|Is it safe? Then help|Take a photo|Finish the race|Call the first aider.
How do you brief your helpers?|Short, clear, ask if they have questions|Send a long email|Shout|Ask one to tell you back.
What makes people want to join in next year?|Fun, fairness and thanks|Long waits|A telling off|Say thank you.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].pe.days=1;

COURSE[8].re=[
/* ---- autumn term: big stories, belief and practice ---- */
r('How do we know anything?','Faith, proof and trust.','thought-balloon',`
is a way of knowing|what you see, what you work out, what people tell you, what you feel deep down|Which do you trust most?
is a question science cannot settle|why is there something and not nothing, is it wrong to lie, what is love worth|It can help, but not decide.`,`
epistemology = asking how we know things
faith = trust in something you cannot prove
evidence = facts that support a claim
theist = believes in God
atheist = believes there is no God
agnostic = says we do not or cannot know
revelation = God showing something to people`,`
Can you prove that you are not dreaming?|People have argued about it for ages|Yes, with a pinch|No one has asked|Descartes asked just this.
What did Descartes say he could be sure of?|I think, so I am|The sky is blue|God is old|Even a doubt needs a doubter.
Is faith the same as guessing?|No, many say it is trust built over time|Yes|It is a sum|Think of trusting a friend.
A friend says a prayer was answered. What is a good question?|What makes you sure?|Are you silly?|Nothing|Be curious and kind.
What do an atheist and a theist share?|Both have reasons|Nothing|A church|Listen to both.`),
r('Prophets who spoke up','Uncomfortable truths.','megaphone',`
is a prophet in the Hebrew Bible|Amos, Isaiah, Jeremiah, Elijah|They told kings what they did not want to hear.
is a modern voice people compare to prophets|Martin Luther King, Desmond Tutu, Dorothy Day|Faith gave them courage.`,`
prophet = speaks for God
injustice = when things are not fair
idol = a false god
repent = be sorry and change
Amos = a shepherd who shouted about the poor
exile = when Jews were taken to Babylon
Messiah = the one that God would send`,`
“Let justice roll on like a river.” Who said it first?|Amos|Moses|Jesus|King used it in his dream speech.
What made Amos angry?|The rich cheating the poor|The rain|Bad songs|He said God did not want their feasts.
Which prophet heard God in a still small voice?|Elijah|Jonah|David|Not in the wind or the fire.
Which prophet ran away, and met a big fish?|Jonah|Amos|Isaiah|He did not want his enemies to be forgiven.
How do Muslims see many of these people?|As prophets, too|As enemies|As gods|Musa is Moses. Ibrahim is Abraham.`),
r('Judaism: the great days','Say sorry, start again.','menorah',`
is a Jewish festival|Yom Kippur, Sukkot, Purim, Pesach|Each one brings a story to life.
is on a Seder plate|bitter herbs, an egg, a shank bone, sweet apple paste|You taste the story of Egypt.`,`
Rosh Hashanah = the Jewish New Year
Yom Kippur = the day of fasting and saying sorry
shofar = a ram’s horn that is blown
Sukkot = the feast in a leafy hut
Purim = the story of brave Esther
Pesach = remembers the escape from Egypt
Haggadah = the book read at the Seder`,`
What do you do before Yom Kippur?|Say sorry to people you hurt|Shop|Sing loud|God forgives sins against God. People must forgive the rest.
Why matzah at Pesach?|There was no time for bread to rise|It is sweet|It is old|They left Egypt in a hurry.
What do children do when Haman’s name is read?|Make a great noise|Sleep|Cry|They shake rattles to blot it out.
Who asks the four questions?|The youngest child|The rabbi|The oldest|Why is this night different?
What is tikkun olam?|Mending the world|A cake|A hat|Everyone can fix a small bit.`),
r('The Holocaust: remember','Six million, one by one.','candle',`
is a way to remember|a Stolperstein in the street, a candle, hearing a survivor, reading Anne Frank|Each one had a name.
is a way that people helped|hiding a family, forging papers, the Kindertransport|It was very dangerous.`,`
Holocaust = the murder of six million Jews by the Nazis
Shoah = the Hebrew word for it, meaning catastrophe
antisemitism = hatred of Jews
ghetto = a closed area where Jews were forced to live
genocide = trying to destroy a whole people
Righteous Among the Nations = people who saved Jews
Yad Vashem = the memorial in Jerusalem`,`
Who else did the Nazis murder?|Roma, disabled and gay people, and more|No one|Only soldiers|Hate spreads.
When is Holocaust Memorial Day?|27 January|25 December|1 May|It is the day that Auschwitz was freed.
How many children came to Britain on the Kindertransport?|About 10,000|100|A million|Most never saw their parents again.
Who was Sir Nicholas Winton?|He helped to save 669 children|A king|A guard|He kept it quiet for 50 years.
Where was God? What do Jewish people say?|Many different things|All the same|Nothing|Some lost faith, some kept it, some say God wept too.`),
r('Christianity: one faith, many churches','Bells, candles, drums, silence.','church',`
is a Christian group|Catholic, Orthodox, Quaker, Pentecostal|They share Jesus and differ on much else.
is something you may see in an Orthodox church|icons, incense, a big screen of holy pictures|It is a window into heaven.`,`
denomination = one group within Christianity
Protestant church = grew out of the Reformation
icon = a holy picture
Quaker = worships in silence
Pentecostal = lively worship with the Holy Spirit
ecumenical = different churches working together
Great Schism = east and west split in 1054`,`
What do Quakers do at a meeting?|Sit in silence until someone is moved to speak|Sing for hours|Dance|They have no priests.
Which group is growing fastest in the world?|Pentecostal|Quaker|Shaker|Mostly in Africa and Latin America.
Who leads the Catholic Church?|The Pope|The King|The Prime Minister|He lives in Vatican City.
What do nearly all Christians share?|Jesus, the Bible, baptism or its meaning|One building|One language|About 2 billion people or more.
Where do different churches pray together in France?|Taizé|Calais|Nice|Young people come from all over.`),
r('What do Christians do?','Seven signs of grace.','latin-cross',`
is a Catholic sacrament|baptism, marriage, confirmation, holy orders|There are seven.
is a way to live out faith|running a food bank, visiting prisoners, daily prayer|Love your neighbour.`,`
sacrament = a visible sign of God’s love
baptism = joining the Church with water
Eucharist = bread and wine, or Holy Communion
confirmation = saying yes to faith yourself
grace = God’s free love
pilgrimage = a holy journey
Lord’s Prayer = the prayer that Jesus taught`,`
Why do Baptists wait to baptise?|They want people to choose for themselves|Water is cold|It costs a lot|They go right under the water.
What do Catholics believe about the bread at Mass?|It truly becomes the body of Christ|It is a snack|It is a symbol only|Many Protestants see it as a sign.
Where do millions go to seek healing?|Lourdes|London|Lisbon|It is in France.
What is the first line of the Lord’s Prayer?|Our Father, who art in heaven|Give us bread|Amen|It is said in nearly every language.
What does the Salvation Army do?|Helps homeless people and plays in bands|Fights wars|Sells cars|William and Catherine Booth began it in 1865.`),
r('Jesus: rebel, teacher, God?','“Who do you say I am?”','ewe',`
is something Jesus did that upset leaders|eating with tax collectors, healing on the Sabbath, turning over tables|He broke down walls.
is a title for Jesus|Son of God, Saviour, Rabbi, Prince of Peace|Each shows a belief.`,`
Sermon on the Mount = his most famous teaching
Beatitudes = “Blessed are the...” sayings
Pharisee = a teacher of the Jewish law
miracle = something that nature cannot explain
incarnation = God becoming human
resurrection = rising from the dead
disciple = a follower who learns`,`
Finish it: Blessed are the peacemakers, for...|they will be called children of God|they will be rich|they will win|It is in Matthew chapter 5.
What does turn the other cheek mean to many?|Do not fight hate with hate|Look away|Be weak|Gandhi admired it.
What do Muslims believe about Jesus?|He was a great prophet, not God’s son|He was made up|He was a king|He is called Isa.
Was Jesus a Jew?|Yes, all his life|No|He was Roman|His first followers were, too.
Did he really live?|Most historians say yes|No one knows|He was a book|A Roman and a Jewish writer both mention him.`),
r('Islam: living the faith','Peace through giving yourself to God.','mosque',`
is one of the Five Pillars|Shahadah, Salah, Zakat, Sawm, Hajj|They hold up the house.
is a Muslim belief about God|Allah is one, Allah sees everything, Allah is merciful|There is nothing like Him.`,`
Tawhid = God is one
Hajj = the journey to Makkah
Ka’bah = the black cube in Makkah
ihram = simple white clothes for Hajj
ummah = all Muslims as one family
imam = leads the prayers
Eid al-Adha = remembers Ibrahim’s test`,`
Why do pilgrims all wear plain white?|All are equal before God|It is hot|It is cheap|A king and a cleaner look the same.
What do pilgrims do seven times?|Walk round the Ka’bah|Sleep|Sing|It is called tawaf.
What did Malcolm X learn on Hajj?|People of all colours can be brothers|To cook|To sail|It changed his mind.
How much is Zakat?|2.5% of your savings|10% of your lunch|All of it|It cleans what is left.
Must everyone go on Hajj?|Only if you are able to|Yes, each year|No one goes|Health and money both count.`),
r('Islam in Britain today','More than one story.','star-and-crescent',`
is an example of a famous British Muslim|Mo Farah, Nadiya Hussain, Sadiq Khan, Riz Ahmed|Each lives faith in their own way.
is a lie or a stereotype|all Muslims are the same, all Muslim women are forced to cover, Islam is a race|Ask people. Do not guess.`,`
Sunni = the biggest group in Islam
Shi’a = about one in ten Muslims or a few more
hijab = a head scarf
halal = allowed
Islamophobia = fear or hatred of Muslims
jihad = a struggle, first of all with yourself
mosque open day = everyone is welcome`,`
What is the greater jihad?|The struggle to be a better person|A war|A meal|That is what many Muslims teach.
Why do some Muslim women wear hijab?|Faith, pride or their own choice|They have no hair|It is the law here|Others choose not to.
What split Sunni and Shi’a at first?|Who should lead after Muhammad|Food|Colour|Abu Bakr or Ali?
Where is the oldest mosque built for the job in Britain?|Woking|Bath|Dover|It opened in 1889.
Your classmate is fasting. What is kind?|Ask how it is going|Eat in their face|Say it is silly|Many like to be asked.`),
r('Hindu paths','Many rivers, one sea.','om',`
is a Hindu path to God|love and worship, good deeds, wisdom, meditation|Pick the one that fits you.
is an aim of life in Hindu thought|dharma, artha, kama, moksha|Duty, wealth, joy and freedom.`,`
Brahman = the one great spirit in all things
atman = the self or soul
karma = what you do comes back to you
samsara = being born again and again
moksha = free from being born again
bhakti = loving worship
puja = worship at home or in a temple`,`
Do Hindus believe in many gods or one?|Many say one, seen in many forms|None|Exactly three|Light through coloured glass.
What does the Bhagavad Gita say about duty?|Do it, and do not cling to the reward|Skip it|Do it for money|Krishna tells this to Arjuna.
What is Namaste?|I bow to you|Goodbye for ever|Hurry|Hands together at the heart.
Why do many Hindus eat no meat?|Not to harm living things|It is costly|It is illegal|This is called ahimsa.
What is Kumbh Mela?|The biggest gathering of people on Earth|A film|A cake|Millions bathe in holy rivers.`),
r('Sikh courage','See God in everyone.','khanda',`
is a Sikh value|sewa, equality, honest work, sharing|Live it, not just say it.
is part of a gurdwara|the langar, the Guru Granth Sahib, the Nishan Sahib flag|All are welcome.`,`
Guru Gobind Singh = began the Khalsa in 1699
Khalsa = Sikhs who have made a promise
sewa = helping others with no reward
langar = the free kitchen for all
Guru Granth Sahib = the holy book, treated as a living guru
Kaur = means princess, and is a name for women
Singh = means lion, and is a name for men`,`
What did Guru Gobind Singh ask for in 1699?|A volunteer to give his head|Gold|A horse|Five came forward: the Panj Piare.
Who eats at the Golden Temple’s langar?|Anyone, up to 100,000 a day|Only Sikhs|Kings|All sit on the floor together.
Why the same surnames?|To end caste|To save ink|By mistake|You could once tell someone’s rank from their name.
What do Khalsa Aid volunteers do?|Take food and help to disasters|Fight|Sell cloth|To anyone, of any faith.
Which woman led soldiers in 1705?|Mai Bhago|Rani Lakshmibai|Boudicca|She shamed 40 deserters into coming back.`),
r('Buddhist lives','Be a lamp to yourself.','wheel-of-dharma',`
is a Buddhist moral rule|do not kill, do not steal, do not lie|There are five.
is a kind of Buddhism|Zen, Theravada, Tibetan, Pure Land|It changed as it travelled.`,`
Sangha = the community of Buddhists
metta = loving kindness
Eightfold Path = eight steps to end suffering
nirvana = freedom from suffering
impermanence = nothing stays the same
bodhisattva = puts off nirvana to help others
Dalai Lama = the leader of Tibetan Buddhists`,`
What do monks do with a sand mandala after weeks of work?|Sweep it away|Sell it|Frame it|It teaches that nothing lasts.
How do you do metta meditation?|Wish well to yourself, a friend, then a foe|Count sheep|Shout|May you be happy.
Where did the Dalai Lama flee to in 1959?|India|Japan|England|He lives in Dharamshala.
What did Thich Nhat Hanh teach?|Walk and wash up with full attention|Run|Fight|Mindfulness in daily life.
What is the middle way?|Not too much, not too little|A road|Half a cake|The Buddha tried both palace and hunger.`),
r('Light in the dark','Why so many faiths light lamps.','diya-lamp',`
is a festival of light|Diwali, Hanukkah, Advent, Vesak|The dark does not win.
is an idea that light can stand for|hope, truth, goodness, God|You can see your way.`,`
Advent = four candles before Christmas
Hanukkah = eight nights of lights
Vesak = the Buddha’s birthday
Bandi Chhor Divas = when a Sikh guru came home from jail
Christingle = an orange with a candle
Loy Krathong = floating lamps in Thailand
symbolism = when one thing stands for another`,`
What do Hanukkah lights recall?|Oil for one day that lasted eight|A fire|A star|It was in the Temple in Jerusalem.
What did Guru Hargobind do?|Got 52 princes out of jail with him|Built a boat|Lit a lamp|They held on to the tassels of his cloak.
What did Jesus say in John’s Gospel?|I am the light of the world|Turn off the lamp|Night is best|Advent candles recall this.
What do humanists do in midwinter?|Enjoy family, giving and hope|Nothing|Hide|You need no faith to share light.
Why does light work in every faith?|Everyone knows the dark|It is cheap|It is a rule|It is a symbol we all feel.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: right and wrong ---- */
r('Good and evil','Where does it come from?','yin-yang',`
is a kind of evil caused by people|murder, theft, cruelty|It is called moral evil.
is suffering caused by nature|earthquakes, disease, drought|It is called natural evil.`,`
moral evil = harm done by people
natural evil = suffering from nature
free will = being able to choose
conscience = the voice inside about right and wrong
temptation = wanting to do what you should not
Satan = the tempter in some faiths
original sin = the idea that we are born with a tendency to do wrong`,`
What is the problem of evil?|If God is good and strong, why is there suffering?|Bad people win|Maths|It is the hardest question for faith.
What does the free will answer say?|Love must be chosen, so harm is possible|God is asleep|There is no harm|But what about earthquakes?
What did Buddha say makes us suffer?|Craving|Luck|Rain|Letting go brings peace.
What did the Milgram test show?|Ordinary people may obey cruel orders|Dogs can count|Nothing|So think for yourself.
What do many faiths say to do with evil?|Fight it with good|Join it|Hide|“Overcome evil with good.”`),
r('How do we decide?','Rules, results or character?','balance-scale',`
is a way to judge an action|does it follow the rules, does it help the most people, what would a good person do|Each has a big name in ethics.
is a thinker about ethics|Aristotle, Kant, Bentham|They never agreed.`,`
ethics = thinking about right and wrong
utilitarianism = the most happiness for the most people
duty = what you must do
virtue = a good habit of character
consequence = what happens as a result
dilemma = a choice with no easy answer
Golden Rule = treat others as you want to be treated`,`
What is the trolley problem?|Will you pull a lever to save five and kill one?|A shop puzzle|A bus delay|There is no right answer that all agree on.
What would Kant say about lying to be kind?|Never lie|Lie a lot|It depends|What if everyone lied?
What would Bentham ask?|Which one makes the most happiness?|What is the law?|What does my mum think?|He counted pain and joy.
Which faiths have the Golden Rule?|Nearly all of them|Only one|None|Humanists, too.
What did Aristotle call the best way?|The middle between too much and too little|Always more|Nothing|Courage is between coward and reckless.`),
r('Crime and punishment','What is it for?','judge',`
is an aim of punishment|protecting people, putting them off, helping them to change, paying back|Which matters most?
is a kind of sentence|prison, a fine, community service, a tag|The judge has to choose.`,`
retribution = they get what they deserve
deterrence = puts others off
reformation of a criminal = helping them to change
restorative justice = meeting the person you hurt
capital punishment = the death penalty
forgiveness = letting go of anger
reoffend = commit a crime again`,`
When did Britain stop hanging for murder?|The 1960s|1066|2015|It was in 1965, and made final in 1969.
What do many people say against the death penalty?|You cannot undo a mistake|It is too kind|It is slow|Innocent people have been killed.
What did Gee Walker do after her son Anthony was murdered?|She forgave the killers|She moved to Mars|She fought|Her Christian faith asked it of her.
What often happens when a victim meets the offender?|Many feel better and fewer reoffend|A fight|Nothing|Both must agree to it.
What does “an eye for an eye” really limit?|Revenge: no more than one eye|Sight|Tax|Gandhi feared that it makes the world blind.`),
r('War and peace','Is it ever right to fight?','dove',`
is a condition of a just war|a last resort, a good reason, protecting civilians|Thomas Aquinas wrote some of them.
is an act of peace|a boycott, a sit-in, a refusal to fight, a treaty|It takes courage.`,`
pacifist = thinks that war is always wrong
just war = a war with strict rules
conscientious objector = refuses to fight because of belief
holy war = fought for God
reconciliation = becoming friends again
civilian = not a soldier
Geneva Conventions = rules to limit the harm of war`,`
What did many Quakers do in the First World War?|Drove ambulances and did not kill|Led armies|Hid|Some were jailed.
What did Gandhi walk 240 miles to make?|Salt|Bread|Peace talks|It broke a British law without violence.
What does Islam say about war?|Only in defence, and never harm women, children or trees|Any time|Never speak|These are old and strict rules.
What did Bonhoeffer do, though a pacifist pastor?|Joined a plot against Hitler|Ran|Sang|Was it right? He was hanged in 1945.
What do white poppies stand for?|Peace and all victims of war|Snow|Surrender|Some wear both red and white.`),
r('Rich world, hungry world','“If you want to be perfect, go, sell...”','money-with-wings',`
is a faith charity|Christian Aid, Islamic Relief, Khalsa Aid, World Jewish Relief|They help people of any faith.
is a reason faiths give for sharing|we are all one family, wealth is on loan, love your neighbour|Then act on it.`,`
poverty = not having enough to live well
charity = giving to help
justice = fixing why people are poor
tzedakah = giving as a duty, in Judaism
dana = giving, for Hindus and Buddhists
stewardship = looking after what belongs to God
fair trade = a fair price for farmers`,`
What is the difference between charity and justice?|One feeds you now, one asks why you are hungry|None|Justice is cheaper|We need both.
What did Bishop Hélder Câmara say they called him when he asked why the poor have no food?|A communist|A saint|A fool|When he gave food, they called him a saint.
What is Maimonides’ highest kind of giving?|Helping someone so that they need no more help|Giving old socks|Boasting|There are eight steps.
What did the widow’s two coins teach?|It is what it costs you that counts|Coins are heavy|Poor people should not give|It is a story of Jesus.
How many people in Britain used food banks lately?|Millions of parcels are given each year|None|Ten|Many are run by churches and mosques.`),
r('Racism and faith','Made in one image.','raised-fist',`
is a person of faith who fought racism|Martin Luther King, Desmond Tutu, Malcolm X, Rosa Parks|Faith gave them strength.
is a way to stand up to racism|speak up, support the person, report it, learn|Silence helps the bully.`,`
racism = treating people badly for their race
prejudice = judging before you know
discrimination = acting on prejudice
segregation = keeping races apart
Ubuntu = I am because we are
Truth and Reconciliation = South Africa’s way to heal
ally = stands beside you`,`
What did Christians on both sides use in the time of slavery?|The same Bible|Swords|Songs only|How you read it matters.
What did Desmond Tutu call South Africa?|The rainbow nation|The golden land|Home of gold|After apartheid ended in 1994.
What did Paul write in Galatians?|There is neither Jew nor Greek, slave nor free|Some are better|Obey|All are one, he said.
What did Muhammad say in his last sermon?|No Arab is better than a non-Arab except by goodness|Go home|Fight on|It was over 1,400 years ago.
What was the Bristol Bus Boycott?|People made a firm hire Black and Asian crews in 1963|A strike for tea|A race|It led to new laws.`),
r('Love, family and marriage','Many shapes of home.','wedding',`
is something many faiths see in marriage|a promise before God, a place for children, a partnership for life|The words differ.
is a kind of family|single parent, blended, extended, same-sex parents|Love is what makes it one.`,`
vow = a serious promise
nikah = a Muslim marriage contract
chuppah = the canopy at a Jewish wedding
saptapadi = seven steps at a Hindu wedding
arranged marriage = family helps to find a match
forced marriage = no free choice, and a crime
civil marriage = a wedding with no religion`,`
What is the big difference between arranged and forced?|Both people say yes freely|The food|The cost|If you are worried for someone, tell a teacher.
Why break a glass at a Jewish wedding?|To recall sad times even in joy|By accident|For luck only|It recalls the lost Temple.
Do all Christians agree on same-sex marriage?|No, churches differ|Yes, all for|Yes, all against|Quakers and Methodists hold them in Britain.
What does a Muslim groom give?|A gift called mahr, to the bride|A car|Nothing|It is hers to keep.
What do humanist weddings have?|Vows the couple write themselves|Hymns|A priest|They are legal in Scotland, for one.`),
r('Life, death and beyond','What happens next?','butterfly',`
is a belief that we live again on Earth|samsara, reincarnation, rebirth|It is found in Hindu, Sikh and Buddhist thought.
is a belief about life in another place|heaven, paradise, resurrection|It is found in Christianity and Islam.`,`
reincarnation = the soul is born in a new body
resurrection of the dead = God raises people up
judgement = God weighs what you did
Day of the Dead = Mexico’s feast for lost family
cremation = burning a body after death
mourning = the time of sadness after a death
eulogy = a speech about someone who has died`,`
What do humanists say about death?|It is the end, so live this life well|We come back|We float|We live on in memories.
What is shiva in Judaism?|Seven days at home with friends who comfort you|A dance|A god of Rome|Mirrors are often covered.
Why do Hindus often choose cremation?|It frees the soul from the body|It is quick|It is a law|Ashes may go in a holy river.
How do Muslims bury the dead?|Soon, simply, facing Makkah|In gold|At sea|All are wrapped in plain cloth.
A friend is sad after a death. What helps?|I am sorry. I am here|At least it was quick|Cheer up|You need not fix it.`),
r('Being human: who am I?','Body, mind, soul?','mirror',`
is a part of who you are|your memories, your body, your choices, your relationships|Which could you lose and still be you?
is a view of what we are|a soul in a body, a clever animal, no fixed self|Faith and science both have a say.`,`
soul = the part that some say lives on
mind = thoughts and feelings
dualism = body and mind are two things
materialism = there is only matter
anatta = the Buddhist idea of no fixed self
image of God = why each life is precious, to Christians and Jews
sanctity of life = life is holy`,`
What is the ship of Theseus?|If you swap every plank, is it the same ship?|A real ship|A battle|You swap most of your cells, too.
Could a robot have a soul?|People disagree|Yes, by law|It has two|What would it need?
What did Socrates say about life?|The unexamined life is not worth living|Life is short, eat|Obey|So ask questions.
What does the Buddha compare the self to?|A cart: just parts with a name|A rock|A king|Where is the “cart” when it is in bits?
What do many faiths say each person has?|Great worth|A price|No value|That is why murder is so wrong.`),
r('Art and music of faith','What words cannot say.','artist-palette',`
is art of faith|a stained glass window, an icon, a mandala, Arabic calligraphy|It teaches and it lifts you.
is music of faith|gospel, qawwali, bhajan, plainsong|It can carry a prayer.`,`
calligraphy = beautiful writing of holy words
geometric pattern = shows God as endless in Islam
gospel music = joyful songs from Black churches
qawwali = Sufi songs of love for God
kirtan = singing together in Hindu and Sikh worship
stained glass = pictures that light tells
sacred = set apart as holy`,`
Why do mosques often have no pictures of people?|Only God creates life, and no one should worship a picture|Paint was dear|By accident|So writing and pattern bloomed.
What did medieval windows do?|Told Bible stories to people who could not read|Kept cold out|Showed wealth only|They were the films of the day.
What is the Sistine Chapel’s ceiling about?|Creation and the start of Genesis|War|Food|Michelangelo took four years.
Who sang qawwali to the whole world?|Nusrat Fateh Ali Khan|Elvis|Mozart|His voice could soar for hours.
Is a building a kind of prayer?|Many builders said so|No|Only small ones|Think of the Sagrada Família.`),
r('Faith and the planet','Rent, not own.','seedling',`
is a green action by a faith group|solar panels on a mosque, an eco church, planting trees at a temple|Belief in action.
is a faith idea about nature|khalifah, stewardship, ahimsa, dominion|What do they ask of us?`,`
khalifah = we are caretakers of the Earth, in Islam
dominion = being put in charge of nature
pantheism = God is in everything
Laudato Si’ = the Pope’s letter about the Earth in 2015
Chipko = Indian villagers who hugged trees to save them
Tu B’Shevat = the Jewish birthday of the trees
Jain = a faith that harms no living thing`,`
What do some Jains carry?|A soft brush to sweep insects aside|A sword|A map|They take ahimsa very far.
What is the trouble with the word dominion?|Some used it to mean do as you like|It is long|It is new|Others say: rule with care.
Who led much of Chipko in 1974?|Women of the village|A king|A bank|Gaura Devi stood before the axes.
Who planted 50 million trees in Kenya?|Wangari Maathai’s movement|The Queen|Jane Goodall|She won the Nobel Peace Prize.
Do you need faith to care for the Earth?|No, humanists do too|Yes|Only on Sundays|We share one home.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term: philosophy, new questions, living together ---- */
r('Can we argue for God?','A watch on a beach.','watch',`
is an argument for God|the world looks designed, everything has a cause, so many have felt God|Are they strong?
is an argument against God|there is so much suffering, science explains a lot, faiths disagree|Are they strong?`,`
design argument = the world looks planned
cosmological argument = something must have started it all
religious experience = feeling that you met God
William Paley = compared the world to a watch
Occam’s razor = pick the simplest answer
burden of proof = who has to show it
sceptic = needs good reasons to believe`,`
What did Paley say about a watch on the ground?|It must have a maker, and so must the world|It is late|It is mine|Darwin gave another answer.
How does evolution challenge Paley?|Things can look designed with no designer|It proves him right|It is about clocks|Some say God used evolution.
What is a reply to “everything has a cause”?|Then what caused God?|Nothing|Yes|Believers say that God is the one uncaused thing.
What was Pascal’s bet?|Better to believe, in case|Never bet|Toss a coin|Is that real faith, though?
What makes a good argument?|Good reasons, even if I disagree|It is loud|It is long|Try to argue for the other side.`),
r('Religion and science','Enemies, strangers or friends?','telescope',`
is a scientist who also had faith|Georges Lemaître, Isaac Newton, Mary Anning, Abdus Salam|Many see no clash.
is a question for science|how old is the Earth, how do stars form, what is a gene|It tells us how.`,`
Big Bang = the start of the universe
Georges Lemaître = a priest who thought of the Big Bang
creationist = thinks God made the world just as Genesis says
literal = taking each word as fact
metaphor in scripture = a picture that carries a truth
Ibn al-Haytham = a Muslim who studied light with tests
awe = wonder at something huge`,`
Who first gave us the idea of the Big Bang?|A Catholic priest|A baker|A king|Lemaître, in 1927 and 1931.
Do all Christians reject evolution?|No, most churches accept it|Yes|It is a rule|They ask who and why, not just how.
What did Einstein say?|Science without religion is lame, religion without science is blind|Only maths is true|Do not read|He did not believe in a personal God, though.
What was Galileo’s mistake, to the Church then?|Saying that the Earth moves|Being late|Singing|The Pope said sorry in 1992.
What do both need?|Honesty and wonder|Money|Quiet|And asking good questions.`),
r('Miracles','What would convince you?','sparkles',`
is a miracle story|the parting of the sea, water into wine, the night journey of Muhammad|They mean a lot to believers.
is another way to explain a wonder|luck, a trick, a mistake in the story, something science will find|Weigh it up.`,`
miracle story = tells of God’s power
coincidence = two things at once by chance
eyewitness = someone who saw it
David Hume = said to doubt miracles
Bernadette = saw visions at Lourdes
placebo effect = feeling better because you expect to
interpretation of a text = how you understand it`,`
What did Hume say?|It is always more likely that someone is wrong|All are true|None matter|Believers say that God is not bound by odds.
How many Lourdes cures does the Church call miracles?|About 70|A million|None|Out of thousands of claims since 1858.
Is a baby a miracle?|Many say so, in another sense|No, never|It is a rule|The word has more than one meaning.
What did Jesus’ miracles mean to his followers?|Signs of who he was|Magic shows|Jokes|John calls them signs.
Two people see a rainbow. What may differ?|What it means to them|Its colours|Its shape|One sees physics and one a promise. Or both.`),
r('Inspiring people','Ordinary, then brave.','glowing-star',`
is a person inspired by faith|Mother Teresa, Malala Yousafzai, Oscar Romero, Corrie ten Boom|They gave a lot.
is a quality of a hero|courage, humility, kindness, not giving up|You can grow these.`,`
Oscar Romero = an archbishop shot for defending the poor
Corrie ten Boom = hid Jews in her house
Malala = shot for going to school, and won a Nobel Prize
saint = a very holy person
humility = not thinking you are better
martyr for faith = dies for what they believe
vocation = work that you feel called to do`,`
What did Malala say?|One child, one teacher, one book, one pen can change the world|I give up|Be quiet|She was 16.
What did Romero ask soldiers to do?|Stop the killing|Shoot|Pray only|He was killed the next day, as he said Mass.
Can we question Mother Teresa?|Yes, some say her homes gave poor care|No|She was a queen|Even heroes are human.
Where did Corrie ten Boom hide people?|Behind a false wall in her bedroom|In a boat|In a tree|It was in Haarlem.
Who is an everyday hero for you?|Someone who does good with no fuss|Only famous people|No one|Tell them!`),
r('Medical choices','Just because we can, should we?','stethoscope',`
is a hard medical question|who gets the only heart, should we edit genes, when to turn off a machine|Kind people disagree.
is a value we weigh|life is sacred, less pain, a person’s own choice, being fair|Each pulls a different way.`,`
bioethics = right and wrong in medicine
organ donation = giving a part of your body
consent = a free yes from someone who understands
quality of life = how good life feels
opt-out system = you are a donor unless you say no
gene editing = changing DNA
hospice = cares for people who are dying`,`
What is the rule for organs in England since 2020?|You are a donor unless you opt out|No one may give|You must pay|Tell your family what you want.
Why do Jehovah’s Witnesses refuse blood?|They read the Bible as saying so|They fear needles|It is cheap|Doctors have found other ways to help.
Who began the first modern hospice?|Dame Cicely Saunders|Marie Curie|Mary Seacole|You matter until the last moment, she said.
What does do no harm go back to?|Hippocrates|Moses|Newton|Doctors still make promises.
What do you need before you judge?|Facts, values and the other side’s view|A coin|A loud voice|Slow down with hard questions.`),
r('Animals: friends or food?','Who counts?','cow',`
is a faith view on animals|treat them kindly, no pork, no beef, no meat at all|Muslims and Jews, Hindus, Jains.
is a question about animals|is it right to test on them, are zoos kind, may we eat them|What are your reasons?`,`
sentient = able to feel
animal rights = the idea that animals have a claim on us
factory farming = many animals kept indoors
kashrut = Jewish food laws
stunning = making an animal pass out first
Peter Singer = asks: can they suffer?
cruelty-free = not tested on animals`,`
Which question did Bentham ask about animals?|Not can they talk, but can they suffer?|Are they cute?|Are they tasty?|It was in 1789.
Why do Sikhs serve no meat at langar?|So that everyone can eat|It is costly|It is a joke|People differ outside it.
What do halal and kosher rules both ask?|A quick death with a prayer|A big knife only|No salt|People argue about stunning.
Which animal is special to Hindus?|The cow|The dog|The pig|It gives milk like a mother.
Where is cosmetic testing on animals banned?|In the UK and the EU|Nowhere|Only in Peru|Many firms now use skin grown in a lab.`),
r('Humanism: good without God','One life, use it well.','heart-with-ribbon',`
is a humanist view|we have one life, use reason and kindness, morals come from us|About being human.
is a humanist ceremony|a naming day, a wedding, a funeral|With no prayers.`,`
humanist = lives a good life with no religion
secular = not to do with religion
empathy = feeling with someone else
reason = thinking it through
naming ceremony = welcomes a baby without baptism
Happy Human = the sign of humanism
freethinker = makes up their own mind`,`
Where do humanists say morals come from?|People working out how to live together|A holy book|The stars|Even apes share and comfort.
How many in England and Wales said “no religion” in 2021?|Over a third|One in 100|All|It was 37%.
Is “no religion” the same as atheist?|No, some still pray or believe|Yes|Always|People are complicated.
What gives life meaning, to a humanist?|What we choose to make of it|Nothing|A prize|Love, art, helping, learning.
What do humanists and faiths work on together?|Hospitals, prisons and food banks|Nothing|Songs|Chaplains can be humanists, too.`),
r('Women and leadership','Who may stand at the front?','female-sign',`
is a woman leader in faith|Libby Lane, Regina Jonas, amina wadud, Hildegard of Bingen|Each broke new ground.
is a group with women clergy|the Church of England, Reform Judaism, Methodists|Others say no.`,`
ordain = make someone a priest or minister
rabbi = a Jewish teacher and leader
bishop = leads many churches
patriarchy = when men hold the power
Khadijah = Muhammad’s first wife, and the first Muslim
Mary Magdalene = first to see the risen Jesus
Regina Jonas = the first woman rabbi, in 1935`,`
When did the Church of England first have women priests?|1994|1534|2020|Its first woman bishop came in 2015.
Why does the Catholic Church say no?|Jesus chose only men as apostles, it says|Women are busy|It costs more|Many Catholics disagree.
Which faith said from the start that men and women are equal?|Sikhism|None|All did the same|Any Sikh may read the holy book aloud.
Who was a scholar that many of Islam’s sayings come from?|Aisha|Boudicca|Cleopatra|She taught men and women.
Who was picked in 2025 as the first woman Archbishop of Canterbury?|Sarah Mullally|Libby Lane|Theresa May|She was once a top nurse.`),
r('Rites of growing up','Now it is up to you.','confetti-ball',`
is a coming of age rite|bar mitzvah, confirmation, the sacred thread, dastar bandi|A new role begins.
is part of a rite|new clothes, a promise, a feast, a reading|Your community sees it.`,`
bat mitzvah = a girl becomes a daughter of the commandments
bar mitzvah = a boy becomes a son of the commandments
upanayana = the Hindu sacred thread ceremony
dastar bandi = tying a Sikh’s first turban
quinceañera = a girl’s 15th birthday in Latin America
Dhamma = the Buddha’s teaching
rite of passage = marks a new stage of life`,`
How old is a boy at his bar mitzvah?|13|18|10|A girl is 12 or 13.
What does he do?|Reads from the Torah|Runs a race|Cooks|It takes a year to learn.
What do many Thai boys do for a few weeks?|Live as monks|Go to sea|Join the army|It brings merit to their parents.
What marks growing up with no religion?|Exams, voting, a first job|Nothing|A hat|We still like a party.
What should change on that day?|You take more responsibility|You stop learning|You get rich|Now your choices are yours.`),
r('Free speech and respect','Can I say that?','speech-balloon',`
is protected by human rights|choosing your faith, changing it, having none, sharing it in peace|It is Article 18.
is not free speech|threats, calls to violence, stirring up hate|The law draws a line.`,`
human rights = what every person is owed
Universal Declaration = the list of rights from 1948
blasphemy = insulting what is holy
hate speech = words that stir up hatred
tolerance = letting others live as they believe
persecution = being harmed for your faith
interfaith = between religions`,`
What does Article 18 protect?|Thought, conscience and religion|Lunch|Travel|You may change your mind, too.
When did England drop its blasphemy law?|2008|1066|1948|Some countries still have harsh ones.
Which group is not persecuted anywhere?|There is none we can be sure of|Christians|Muslims|Uyghurs, Yazidis, Baha’is, Christians and more suffer.
You disagree with a belief. What is fair?|Question the idea, respect the person|Laugh at them|Stay away|Ideas do not have feelings. People do.
What did Evelyn Hall write about Voltaire?|I disagree with what you say but will defend your right to say it|Be quiet|I agree|Do you agree?`),
r('A town of many faiths','Knock on the door.','houses',`
is a way to build trust|a shared meal, an open day, a football match, a joint food bank|Doing things side by side.
breaks trust|rumours, never meeting, blaming a whole group|Get to know one person.`,`
community cohesion = people living well together
diversity = many kinds of people
integration = joining in and keeping who you are
common ground = what you share
Inter Faith Week = a time in November for meeting
census = counts people every ten years
dialogue = talking to understand`,`
What was the biggest faith group in England and Wales in 2021?|Christian, at 46%|Muslim|Sikh|No religion was 37% and Muslim 6.5%.
What did the Finsbury Park imam do in 2017?|Protected the attacker from the crowd|Ran|Shouted|He was called a hero.
What is a good question for a neighbour?|What does this day mean to you?|Why are you odd?|Nothing|Then listen.
What is dialogue not about?|Winning|Listening|Learning|You can still disagree.
What could your school do?|Mark each other’s big days|Ban them|Pick one|Ask who would like to speak.`),
r('What do I believe now?','Not finished yet.','thought-balloon',`
is a good way to hold a belief|know your reasons, stay kind, be ready to learn|Strong and open.
is a poor way to hold a belief|never question it, look down on others, copy the crowd|Think for yourself.`,`
worldview = how you see life and what matters
assumption = something you take for granted
open-minded = ready to change your mind
conviction = a strong belief
doubt = not being sure
consistent = your views fit together
reflection = thinking back`,`
Is doubt the opposite of faith?|Many say no, it can be a part of it|Yes|It is a sin|Even saints had doubts.
How has your view changed this year?|Only you can say|It must not|It is on the test|Write it down and look in a year.
What makes a view strong?|Reasons and honest thought|Shouting|Age|Can you explain the other side?
What do nearly all worldviews ask?|How should I live?|What is for tea?|Who won?|Many of the answers overlap.
Whose view matters in RE?|Everyone’s, with respect|The teacher’s|The loudest|Listen first.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
COURSE[8].re.days=1;
}
