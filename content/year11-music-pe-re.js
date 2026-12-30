/* YEAR 11 MUSIC, PE AND RE (ages 15 to 16). 39 weeks each, one lesson a week.
   Music: listening skills by style, writing and playing for the exam, music round the world. PE: the theory papers, training well and a healthy life after school. RE: exam skills, big questions, all the main faiths and people who changed things.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',11), {wk:p,back:pb}=KIT.weeks('pe',11), {wk:r,back:rb}=KIT.weeks('re',11);
COURSE[11]=COURSE[11]||{};
COURSE[11].music=[
/* ---- autumn term: ears first ---- */
m('MAD T-SHIRT: listen to it all','Melody, articulation, dynamics, texture...','headphone',`
is about texture|one tune alone, many tunes at once, a tune with chords|Texture is how the layers fit.
is about dynamics|getting louder, a sudden quiet bar|Dynamics are how loud it is.
is about tempo|getting faster, a slow pulse|Tempo is the speed.`,`
melody = the tune
articulation = how each note is played
dynamics = how loud or soft
texture = how many layers there are and how they fit
structure = the order of the sections
tonality = major, minor or something else
timbre = the special sound of an instrument`,`
How many times will you hear each piece in the exam?|A few times, so make notes|Once only|As many as you like|Listen for one thing each time.
What does staccato mean?|Short and detached|Smooth|Loud|Dots go over or under the notes.
What does legato mean?|Smooth and joined|Short|Fast|A curved line shows it.
Which one is worth more: it is loud, or the brass play fortissimo?|The brass play fortissimo|It is loud|They are the same|Use the music word, and say who does it.
What is a good listening habit?|Follow one instrument from start to end|Talk|Skip to the end|Then listen again for another.`),
m('Rhythm that trips you up','Off the beat, across the beat.','drum',`
is a simple time|2/4, 3/4, 4/4|Each beat splits into two.
is a compound time|6/8, 9/8, 12/8|Each beat splits into three.`,`
syncopation = stress on the weak beats
hemiola = when two groups of three feel like three groups of two
polyrhythm = two or more different rhythms at the same time
anacrusis = a note before the first strong beat
triplet = three notes in the time of two
rubato = robbing time and giving it back
ostinato = a pattern that repeats`,`
How many quavers are in a bar of 6/8?|6|8|3|The top says how many, and the bottom says what kind.
How many beats do you feel in 6/8?|2|6|8|Each one is a dotted crotchet.
Happy Birthday starts before the strong beat. What is that called?|An anacrusis|A cadence|A coda|It is also called an upbeat.
What is a dotted crotchet worth?|One and a half beats|Two beats|Half a beat|The dot adds half as much again.
What does swing do to quavers?|Makes them long then short|Makes them all equal|Stops them|Try it with a jazz ride cymbal.`),
m('Chords: hear the difference','Happy, sad, tense, strange.','musical-keyboard',`
is a kind of triad|major, minor, diminished, augmented|Three notes stacked in thirds.
is a kind of cadence|perfect, plagal, imperfect, interrupted|It is how a phrase ends.`,`
triad = a chord of three notes
dominant seventh = chord five with an extra note that wants to go home
inversion = a chord with a different note at the bottom
modulation = a change of key
Tierce de Picardie = a major chord at the end of a minor piece
dissonance = notes that clash
pedal note = a long low note that holds under changing chords`,`
Which cadence sounds like Amen?|Plagal|Perfect|Interrupted|It goes from chord IV to chord I.
Which cadence sounds like a surprise?|Interrupted|Perfect|Plagal|V goes to vi and not home to I.
What notes are in a chord of C major?|C, E, G|C, D, E|C, F, A|1, 3 and 5.
How do you turn C major into C minor?|Lower the E by a semitone|Raise the G|Take out the C|E becomes E flat.
What is the relative minor of G major?|E minor|G minor|D minor|They both have one sharp.`),
m('Write it down: dictation','Hear it. Sing it. Then write it.','musical-score',`
is a step up or down|C to D, F to E|The notes are next to each other.
is a leap|C to G, D to B|The notes are far apart.`,`
interval = the gap between two notes
octave = the gap from a note to the next one with the same name
semitone = the smallest gap on a piano
tone = two semitones
unison = two parts on the same note
conjunct = moving by step
disjunct = moving by leap`,`
Which song starts with a perfect fourth up?|Here Comes the Bride|Somewhere Over the Rainbow|Jaws|Use a song to learn each gap.
Which song starts with a jump of an octave?|Somewhere Over the Rainbow|Happy Birthday|Twinkle, Twinkle|Some-WHERE.
Which song starts with a perfect fifth?|Twinkle, Twinkle, Little Star|Jaws|Happy Birthday|It is between the first and the second twinkle.
What is the gap from C up to E?|A major third|A fifth|A second|C, D, E: count three.
What should you do first in a dictation question?|Sing it in your head|Guess|Write the last note|Then see if it goes up or down.`),
m('Baroque, Classical or Romantic?','Listen for the harpsichord.','violin',`
is a clue to Baroque music|a harpsichord, ornaments, steps in loudness|It is from about 1600 to 1750.
is a clue to Classical music|neat equal phrases, an Alberti bass, clear tunes|It is from about 1750 to 1810.
is a clue to Romantic music|a huge orchestra, big feelings, rich chords|It is from about 1810 to 1910.`,`
basso continuo = a bass line with chords filled in
Alberti bass = a broken chord pattern in the left hand
terraced dynamics = sudden changes from loud to soft
programme music = music that tells a story
chromatic = using notes from outside the key
virtuoso = a player of amazing skill
sonata form = exposition, development, recapitulation`,`
Which came first?|Handel|Mozart|Tchaikovsky|He was born in 1685.
Which instrument did the piano take over from?|The harpsichord|The guitar|The flute|A piano can play loud and soft.
Which instruments joined the orchestra for good in Classical times?|Clarinets|Saxophones|Synths|Mozart loved them.
What does a leitmotif do?|It stands for a person or an idea|It ends a song|It keeps time|Wagner made them famous, and films still use them.
What holds a huge Romantic orchestra together?|A conductor|A drum machine|A bell|Before that, the first violin or harpsichord led.`),
m('Your performance: choose it','Play what you can play on a bad day.','microphone',`
makes a performance better|a slow warm-up, a practice in front of people, knowing how to go on after a slip|Nerves are normal.
is a poor plan|learning a new piece the week before, playing it only from the start|The hard bits need the time.`,`
intonation = being in tune
fluency = keeping going without stops
interpretation = your own way of playing a piece
accuracy = playing the right notes and rhythms
expression = playing with feeling
accompanist = a person who plays with a soloist
metronome = a tool that clicks the beat`,`
You make a mistake. What should you do?|Keep going|Stop and start again|Say sorry|Most people will not notice.
How do you learn a fast bit?|Slowly, then speed up bit by bit|Fast each time|By reading it|Your fingers remember what you teach them, right or wrong.
What does a recording show you?|What others hear|Nothing|Your hair|You will hear things that you miss as you play.
How long should you practise the hard two bars?|Until you can do it five times in a row|Once|All year|Then join them to the bars on each side.
What makes a duet work?|Listening to each other|Playing louder|Looking down|Breathe in together before you start.`),
m('Blues to rock: the family tree','Twelve bars, one long story.','guitar',`
is part of the blues|twelve bars, bent notes, call and response|It grew from the songs of enslaved people.
is part of rock|a power chord, a guitar riff, a drum kit with a strong backbeat|It grew from the blues.`,`
blue note = a flattened third, fifth or seventh
twelve-bar blues = a pattern of three chords over 12 bars
riff = a short catchy pattern
power chord = just the root and the fifth
backbeat = the stress on beats two and four
improvise = make it up as you play
walking bass = a bass line that steps on each beat`,`
Which three chords make a twelve-bar blues?|I, IV and V|II, III and VI|I, II and III|In C, they are C, F and G.
Who was called the Empress of the Blues?|Bessie Smith|Madonna|Adele|She sold huge numbers of records in the 1920s.
Who was Sister Rosetta Tharpe?|A gospel singer who played electric guitar before rock had a name|A nurse|A drummer|Chuck Berry and Elvis learned from her.
What is distortion on a guitar?|A rough, fuzzy sound|A broken string|A quiet sound|It comes from pushing the amp too hard.
What do blues words often do?|Say a line, say it again, then answer it|Tell the time|List names|It is called AAB form.`),
m('Musicals: from page to stage','When words fail, sing.','performing-arts',`
is a job for a song in a show|telling us what a hero wants, moving the story on, showing a fight in the heart|If it does nothing, cut it.
is a musical|Hamilton, Les Misérables, Oliver!|They all tell a story with songs.`,`
libretto = the words of a show or an opera
overture = music before the curtain goes up
reprise = a song that comes back later
belt = a strong, loud chest voice
recitative = singing that is close to talking
ensemble number = a song for many singers
pit = the place where the band sits`,`
What did Hamilton mix with history?|Hip-hop|Polka|Whale song|It opened in New York in 2015.
What is an I want song?|A song where the hero says what they dream of|A song about shops|The last song|It comes early in the show.
Why does a tune come back in a sad key?|To show that something has changed|By mistake|To save time|It is the same tune, but not the same person.
Who wrote the music for West Side Story?|Leonard Bernstein|Mozart|Elton John|It is Romeo and Juliet in New York.
What does an underscore do?|It plays quietly under the talking|It keeps score|It ends the show|It tells you how to feel.`),
m('Film and game music','You do not notice it, until it stops.','clapper-board',`
can make a scene scary|a low drone, high shaking strings, sudden silence|They make us feel unsafe.
can make a scene heroic|brass tunes, a strong march beat, leaps up|We feel that we can win.`,`
diegetic = heard by the people in the film
non-diegetic = heard only by us
Mickey Mousing = music that copies each move on the screen
cue = one piece of music in a film
loop = music that goes round with no gap
adaptive music = game music that changes with what you do
drone = one long held note`,`
A radio plays in the kitchen of a film. What kind of sound is it?|Diegetic|Non-diegetic|Live|The people in the film can hear it.
How many notes is the Jaws tune built on?|Two|Twelve|Seven|E and F, faster and faster.
Who wrote the music for Harry Potter’s first films?|John Williams|Hans Zimmer|Bach|He wrote for Star Wars and Jaws too.
What is hard about music for games?|No one knows how long the player will take|Games have no sound|It must be in C|So it is made in layers and loops.
How could you write music for a chase?|Fast repeated notes and rising keys|Slow long notes|A lullaby|Each step up adds stress.`),
m('Fusion: when styles meet','Two rivers, one sea.','globe-showing-asia-australia',`
is a fusion style|bhangra, salsa, Afrobeats|Each one mixes music from more than one place.
is an instrument from West Africa|a kora, a djembe, a talking drum|They now play in bands all over the world.`,`
bhangra = Punjabi dance music mixed with pop
dhol = the big two-sided drum of bhangra
clave = the key rhythm of salsa
kora = a harp from West Africa with 21 strings
sitar = a long-necked Indian string instrument
fusion = a mix of two or more styles
montuno = the repeated piano part in salsa`,`
Where did British bhangra grow up in the 1980s?|Birmingham and Southall|The Shetland Islands|Truro|Children of Punjabi families mixed it with pop.
How many strokes has a clave pattern?|Five|Two|Nine|Three and two, or two and three.
Who made Afrobeat with long songs and brave words?|Fela Kuti|Bob Marley|Elvis Presley|He was from Nigeria.
What must you do when you borrow from another culture?|Learn about it and give credit|Say that it is yours|Change its name|Respect makes better music.
What is Nepal’s well-known folk song that uses the sarangi?|Resham Firiri|Greensleeves|La Bamba|The sarangi is a small fiddle played by the Gandharba people.`),
m('Compose to a brief','What is it for? Who will hear it?','memo',`
is a way to grow an idea|play it upside down, move it to a new key, make the notes longer|Little can become a lot.
is a sign of a weak piece|the same four bars all through, a new idea in every bar|You need both same and different.`,`
motif = a tiny musical idea
sequence = the same idea moved up or down
inversion = a tune turned upside down
augmentation = making the notes longer
diminution = making the notes shorter
retrograde = a tune played backwards
brief = what you have been asked to write`,`
How long should your two GCSE pieces be in all?|At least three minutes|Ten seconds|An hour|One is to a brief, and one is free.
The brief says: for a sad scene. What might you choose?|A minor key and a slow beat|A fast samba|Loud drums|But a quiet major key can be sad too.
You are stuck. What is a good trick?|Limit yourself to five notes|Add twenty tracks|Stop for ever|Less choice makes more ideas.
What makes an ending feel finished?|A perfect cadence|A cough|A new tune|Or a slow fade, if you mean it.
What should a middle section do?|Give us something different|Copy the first|Stop|Change the key, the texture or the beat.`),
m('Mock listening paper','Pens down. Ears open.','alarm-clock',`
is a word for texture|monophonic, homophonic, polyphonic|It says how the layers fit.
is a word for tempo|allegro, andante, largo|It says how fast.
is a word for dynamics|forte, piano, crescendo|It says how loud.`,`
monophonic = one tune and nothing else
homophonic = a tune with chords
polyphonic = many tunes woven together
allegro = fast
andante = at a walking speed
largo = very slow
crescendo = getting louder`,`
A question says: tick two. You tick three. What happens?|You may lose marks|You get more marks|Nothing|Do just what it says.
A choir sings the same words at the same time in chords. What is the texture?|Homophonic|Monophonic|Polyphonic|A hymn is like this.
One flute plays alone. What is the texture?|Monophonic|Polyphonic|Homophonic|Mono means one.
What does mf mean?|Fairly loud|Very soft|Fast|It is short for mezzo forte.
What do you do in the gaps between plays?|Write, then think about what to listen for next|Sleep|Hum loudly|Read the next question before it starts.`),
m('Winter concert: lead it','One, two, three, and...','party-popper',`
is a job for a band leader|counting in, picking the order, helping a nervous friend|Lead with your eyes too.
is part of a sound check|testing each mic, setting the levels, walking to the back of the hall|Do it before the people come.`,`
set list = the order of the songs
encore = one more song when they ask for it
front of house = the sound that the crowd hears
monitor = the speaker that lets you hear yourself
feedback = the howl when a mic hears its own speaker
harmony = notes that sound together
backing vocals = singing behind the main singer`,`
How do you stop feedback?|Move the mic away from the speaker|Sing louder|Turn it up|It is a loop of sound.
What is a good first song?|One that you know very well|The hardest one|A brand new one|It calms you down.
How do you stay together with no conductor?|Look at each other and breathe|Close your eyes|Play softly|The drummer keeps the beat.
What should you do at the end?|Smile and bow|Run|Say it was bad|Let them thank you.
Why are live shows special?|They will never be just the same again|They are longer|They are louder|That is why we still go.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: styles, writing, world ---- */
m('The concerto grows up','One against many.','trumpet',`
is true of a Baroque concerto|a small group of soloists, a harpsichord, a tune that keeps coming back|Bach and Vivaldi wrote them.
is true of a Romantic concerto|a huge orchestra, a very hard solo part, deep feeling|Rachmaninov and Tchaikovsky wrote them.`,`
concerto = a piece for a soloist and an orchestra
concerto grosso = a Baroque piece with a small group against a big one
ripieno = the big group in a concerto grosso
concertino = the small group in a concerto grosso
ritornello = a tune that keeps coming back
cadenza = a showy solo with no orchestra
movement = one main part of a long piece`,`
How many movements do most concertos have?|Three|One|Nine|Fast, slow, fast.
Who wrote The Four Seasons?|Vivaldi|Beethoven|Holst|You can hear birds, a storm and a sleeping goatherd’s dog.
What does a long trill at the end of a cadenza tell the orchestra?|Get ready to come in|Go home|Play softly|It was a signal.
Who often wrote cadenzas in Classical times?|The soloist made it up|The king|The drummer|Later composers wrote them down.
Which new thing helped wind and brass to play more notes in Romantic times?|Keys and valves|Batteries|Plastic|Now they could play every note.`),
m('Protest songs','A tune can walk through a wall.','megaphone',`
is a protest song|We Shall Overcome, Strange Fruit, Biko|It asks for change.
makes a song good to sing in a crowd|a simple tune, a line that repeats, a steady beat|Anyone can join in.`,`
anthem = a song that a group sings to feel as one
censorship = when songs are banned
apartheid = the cruel race laws of South Africa
folk revival = a time when young people sang old kinds of song again
lyric = the words of a song
allegory = a story with a hidden meaning
solidarity = standing together`,`
Who sang Strange Fruit in 1939?|Billie Holiday|Dolly Parton|Cher|It is about the murder of Black people.
What did Bob Dylan sing was blowin’ in it?|The wind|The trees|The sea|The answer is blowin’ in the wind.
What did songs do under apartheid?|They gave people hope and carried news|Nothing|They sold cars|Miriam Makeba was banned from going home.
Whose song asked about war: What’s Going On?|Marvin Gaye|Mozart|Abba|His record company did not want to put it out.
What would you write a song about?|Something that makes you want to act|A sum|Nothing|Start with one true sentence.`),
m('Minimal music','Same. Same. Nearly the same.','clockwise-vertical-arrows',`
is true of minimal music|short patterns, tiny changes, a steady pulse|You sink into it.
is a composer of minimal music|Steve Reich, Philip Glass, Terry Riley|It began in the USA in the 1960s.`,`
minimalism = music built from small repeated cells
phasing = when two copies of a pattern slip apart
note addition = adding one note each time round
cell = a tiny pattern
layering = adding parts one by one
loop = a part that goes round and round
static harmony = chords that hardly change`,`
What did Steve Reich write for hands alone?|Clapping Music|A symphony|A hymn|One person moves on by a quaver each time.
What does Electric Counterpoint use?|One live guitar and many recorded ones|Ten pianos|A choir|The live player joins the tape.
Where did Reich learn new ideas about rhythm?|From drummers in Ghana|From trains only|From his cat|He used train rhythms in Different Trains too.
What is hard about playing it?|Staying focused|Loud notes|High notes|One slip and you are lost.
How can you make minimal music on a computer?|Loop three patterns of different lengths|Press all keys|Record silence|They line up in new ways each time.`),
m('Hip-hop to grime','A beat, a voice, a postcode.','radio',`
is part of making a hip-hop beat|a sample, a drum machine, a deep bass|Old records become new.
is true of grime|about 140 beats a minute, fast words, London voices|It began in east London in the early 2000s.`,`
MC = the person who raps
flow = how the words ride the beat
bar = one line of a rap, or four beats
sample = a piece of an old recording used again
bridge = a part that links two sections
beatboxing = making drum sounds with your mouth
pirate radio = a station with no licence`,`
Who won the Mercury Prize in 2003 with Boy in da Corner?|Dizzee Rascal|Stormzy|Dave|He was 18.
What did Stormzy do in 2019?|He headlined Glastonbury|He played cricket|He became mayor|He was the first Black British solo artist to do it.
Where did hip-hop begin?|The Bronx in New York|Paris|Leeds|At a party in August 1973.
What must you do to use a sample legally?|Get permission|Nothing|Play it backwards|This is called clearing it.
What is internal rhyme?|A rhyme inside a line|A rhyme with no words|A rhyme at the end only|It makes the flow feel fast.`),
m('Songs that last: verse and chorus','Say it. Then say it bigger.','musical-note',`
is a part of a pop song|a verse, a chorus, a middle eight, a pre-chorus|Each has its own job.
is a trick to make a chorus lift|higher notes, more layers, longer notes|It should feel like opening a door.`,`
hook = the bit that sticks in your head
middle eight = a new part before the last chorus
strophic = the same tune for each verse
through-composed = with new music all the way
melisma = many notes on one syllable
syllabic = one note for each syllable
key change = moving the music to a new home`,`
What does a pre-chorus do?|It builds up to the chorus|It ends the song|It is silent|You can feel it leaning forward.
How many chords do lots of hits use?|Four|Forty|None|I, V, vi, IV is in hundreds of them.
What should the first line of a song do?|Make you want the second|Say the date|Say sorry|You have only a few seconds to win a listener.
What is melisma?|Aaa-aaa-aaa on one syllable|A kind of drum|A fast beat|Gospel and R&B singers love it.
Where does the title often go?|In the chorus|In the middle of verse 3|Nowhere|So people know what to ask for.`),
m('Voices: from solo to eight parts','Soprano, alto, tenor, bass.','person-raising-hand',`
is a kind of voice|soprano, alto, tenor, bass|From high to low.
is singing with no instruments|a cappella, a barbershop quartet|Only voices.`,`
a cappella = singing with no instruments
falsetto = a high, light voice above the normal range
vibrato = a small wobble in a long note
descant = a high tune above the main one
SATB = a choir with four parts
antiphonal = two groups that sing to and fro
lament = a song of grief`,`
Which voice is the highest?|Soprano|Bass|Tenor|Children who sing high are called trebles.
Who lined up Dido’s sad song over a falling bass?|Henry Purcell|Freddie Mercury|John Lennon|When I am laid in earth.
What helps your voice?|Water, warm-ups and sleep|Shouting|Ice cream|Stop if it hurts.
What is close harmony?|Notes that sit very near each other|Friends in a row|A loud song|Listen to a barbershop group.
What was special about Bobby McFerrin’s Don’t Worry, Be Happy?|All the sounds are made by one man|It has 100 guitars|It has no tune|He used only his voice and body.`),
m('Produce it: from bedroom to radio','EQ, pan, compress, reverb.','laptop',`
is a studio effect|reverb, delay, chorus, distortion|It changes the sound after it is made.
is a step in making a track|recording, mixing, mastering|Do them in this order.`,`
DAW = software for making music
MIDI = data that tells an instrument what to play
EQ = making highs, middles or lows louder or softer
pan = move a sound to the left or right
compression = making loud bits and quiet bits closer
reverb = the echo of a room
mastering = the last polish on a track`,`
Your mix is muddy. What do you cut?|Some of the low middle|The singer|The end|Take away before you add.
Where does the main voice go in a mix?|In the centre|Far left|Behind|Bass and kick drum sit there too.
What does quantise do?|It moves notes on to the beat|It tunes the voice|It counts|A little is good, but too much sounds like a robot.
Why should you test a mix on cheap earphones?|Most people will hear it that way|They are the best|To break them|Try it in a car as well.
Who produced most of the Beatles’ records?|George Martin|Simon Cowell|Prince Albert|He brought strings and strange sounds to pop.`),
m('Ravel, Holst and Shostakovich','New colours for a new century.','milky-way',`
is a movement of The Planets|Mars, Jupiter, Neptune|Holst wrote seven of them.
is linked to Ravel|Boléro, a tune that gets louder for 15 minutes|He was French, and he loved neat work.`,`
Boléro = Ravel’s piece with one tune and a snare drum all through
The Planets = Holst’s suite about the characters of the planets
suite = a set of pieces that go together
orchestration = choosing which instruments play what
atonal = with no home key
bitonal = in two keys at once
Shostakovich = the Russian who hid his feelings from Stalin in his music`,`
How many beats are in a bar of Mars?|Five|Three|Four|It feels like a machine that will not stop.
Which planet is missing in Holst’s suite?|Earth|Venus|Saturn|He wrote about the ones in star signs.
How does Neptune end?|A hidden choir fades away behind a closed door|A bang|A joke|It was one of the first fade-outs.
Why did Shostakovich keep a packed bag by his door?|He feared arrest at night|He loved trips|He was late|Stalin had called his music a muddle.
Where was his Seventh Symphony played in 1942?|In Leningrad, during the siege|On the Moon|In Hawaii|The players were starving.`),
m('Folk songs and Vaughan Williams','He took a bike, a pen and a notebook.','sunrise-over-mountains',`
is a kind of folk song|a sea shanty, a work song, a lullaby|Ordinary people made them and passed them on.
is a work by Vaughan Williams|The Lark Ascending, a Fantasia on Greensleeves|He loved the old English tunes.`,`
oral tradition = passing songs on by singing and not by writing
sea shanty = a song that helped sailors to pull together
Vaughan Williams = the English composer who collected folk songs
drone = a long held note under a tune
bodhrán = an Irish hand drum
ceilidh = a party with folk dancing
modal = using old scales that are not major or minor`,`
Who collected folk songs on a bike before they were lost?|Vaughan Williams|Mozart|Elton John|Older singers in pubs and farms taught him.
What does the solo violin copy in The Lark Ascending?|A bird that sings as it climbs|A train|A ghost|It is often voted Britain’s best-loved piece.
Why do folk songs have many versions?|Each singer changes them a little|They were printed wrong|They are new|It is like a game of whispers.
What did a shanty leader do?|Sang a line, and the crew answered as they pulled|Steered|Cooked|It is call and response again.
Which old song found new fame online in 2021?|Wellerman|Bolero|Jupiter|It is about a whaling ship from New Zealand.`),
m('Finish your composition','The last ten percent is half the work.','check-mark-button',`
belongs with the final score|speed markings, dynamics, a title, instrument names|It shows what you want.
is a last check|listen with fresh ears, ask a player if it is possible, check bar numbers|Leave it for two days first.`,`
score = the written music
lead sheet = the tune, words and chords
part = the music for one player
tempo marking = the word or number for the speed
bounce = export a track as one sound file
playable = able to be done by real hands
log = a diary of what you did`,`
What must go with your recording?|A score or a clear written account|A cake|A photo|It tells the examiner what you meant.
How low can a violin go?|G below middle C|Low A|It has no limit|Check the range of each instrument.
What do wind players need that a computer does not?|Time to breathe|Sheet music in red|A battery|Leave gaps in the line.
Who must have written your piece?|You|Your teacher|An AI|You sign a form to say so.
Is it ever really finished?|You choose when to stop|After 100 hours|Never play it|Done is better than perfect.`),
m('A great performance: what did they do?','Two versions. Same notes.','movie-camera',`
is a thing that players choose|speed, loudness, how long to hold a pause|The page does not say all of it.
is a thing that the composer chose|the notes, the key, the time signature|Players mostly keep to these.`,`
cover = a new version of another person’s song
arrangement = the same tune set in a new way
unplugged = played with no electric sound
historically informed = played as it was in its own time
tribute = a work made to honour someone
transcription = writing down what someone played
remix = a new mix of a recorded song`,`
Whose song did Whitney Houston sing in I Will Always Love You?|Dolly Parton’s|Madonna’s|Bach’s|Dolly wrote it in 1973.
What did Jimi Hendrix do to the US anthem in 1969?|He made his guitar sound like bombs|He sang it in French|He forgot it|It was a protest at Woodstock.
What does a good review do?|Says what you heard and why it worked|Gives stars only|Says it was OK|Pick one moment and describe it.
Why play Bach on old instruments?|To hear what he may have heard|They are cheaper|They are louder|Others love him on a modern piano.
What can you learn from a cover?|How much a song can change and still be itself|Nothing|The price|Try it as a slow song, then as a dance.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term: final skills and life with music ---- */
m('The long answer','Say what. Say where. Say why it works.','pencil',`
is a strong sentence|the strings hold a low D, so we feel uneasy|It names a feature and its effect.
is a weak sentence|it sounds nice, there is music in it|It could be about any piece.`,`
evaluate = judge how well it works
compare = say what is alike and what is not
element = one part of music, such as rhythm
feature = something that you can point to
effect = what it does to the listener
context = when, where and why it was written
evidence = the proof in the music`,`
How should you plan a comparison?|One element at a time, for both pieces|Piece A, then stop|By how much you like them|Texture, then rhythm, then harmony.
What does in contrast do?|It shows a difference|It shows a likeness|It ends an essay|Similarly shows a likeness.
What if you forget a music word?|Describe what you hear|Leave it out|Make one up|The tune copies itself a bit later. That is imitation.
What earns marks fast?|Bar numbers or times|Long words with no point|Neat titles|At 1:20, the drums drop out.
What should the last line do?|Answer the question|Ask one|Say the end|Say which works better, and why.`),
m('Musical maths: scales and modes','Tone, tone, semitone...','abacus',`
is a scale with five notes|major pentatonic, minor pentatonic|You can make one on the black keys.
is a mode|Dorian, Mixolydian, Aeolian|Play the white keys from a different start.`,`
pentatonic = with five notes
Dorian = the mode from D to D on the white keys
whole-tone scale = a dreamy scale made only of tones
chromatic scale = all twelve notes in order
raga = a set of notes and moods in Indian music
enharmonic = two names for one sound, such as F sharp and G flat
leading note = the seventh note, which wants to go home`,`
What is the pattern of a major scale?|T T S T T T S|T S T S T S T|S S T T S S T|T is a tone, and S is a semitone.
How many sharps are in D major?|2|1|5|F sharp and C sharp.
Which scale do lots of folk songs use?|Pentatonic|Whole-tone|Chromatic|No two notes in it clash.
What mode is Scarborough Fair in?|Dorian|Major|Whole-tone|It is minor with a raised sixth.
Who loved the whole-tone scale?|Debussy|Haydn|Handel|It floats, as it has no home.`),
m('Jazz: talk to each other','Tune, solos, tune.','saxophone',`
is a kind of jazz|swing, bebop, cool, free|Each was a new answer to the last.
is a jazz musician|Ella Fitzgerald, John Coltrane, Mary Lou Williams|Listen to one of them today.`,`
scat = singing with made-up sounds
head = the main tune in jazz
comping = playing chords behind a solo
trading fours = taking turns with four bars each
standard = a tune that all jazz players know
bebop = very fast, clever jazz from the 1940s
swing = a long-short feel that makes you want to dance`,`
Who was the First Lady of Song?|Ella Fitzgerald|Taylor Swift|Clara Schumann|Her scat singing was like a trumpet.
What does Kind of Blue use in place of lots of chords?|Modes|Silence only|Drums|Miles Davis made it in 1959.
How do you start to improvise?|Use three notes and a good rhythm|Play all twelve notes|Wait for magic|Copy a phrase, and then answer it.
What does the bass player do in swing?|Walks: one note on each beat|Sleeps|Plays the tune|It holds the band together.
Where did jazz begin?|New Orleans|London|Tokyo|Many cultures met in one port.`),
m('Music and the brain','Why do you get goose bumps?','brain',`
is a way that music can help people|moving again after a stroke, calming down before sleep, remembering in old age|Doctors use it too.
is a risk for your ears|very loud earphones, standing next to a speaker|The damage does not heal.`,`
music therapist = a person who helps people heal through music
earworm = a tune stuck in your head
tinnitus = a ringing in the ears
decibel = the unit for how loud a sound is
dopamine = a brain chemical that feels like a reward
perfect pitch = being able to name a note with no help
synaesthesia = when senses mix, such as seeing colours in sound`,`
How loud is too loud for long?|Over about 85 decibels|Over 10 decibels|Over 500 decibels|That is like heavy traffic.
How can you protect your hearing at a gig?|Wear earplugs and take breaks|Stand by the speaker|Shout|Tiny filters keep the music clear.
Why can people with dementia often still sing?|Old songs are stored deep in many parts of the brain|They practise|They pretend|It can bring a person back for a moment.
How do you get rid of an earworm?|Listen to the whole song, or chew gum|Hold your breath|Turn round|It is a loop that wants to finish.
Which part of the brain does music use?|Many parts at once|Only the left|None|Movement, memory, hearing and feeling.`),
m('Women who wrote the music','They were always there.','woman-artist',`
was a composer|Clara Schumann, Florence Price, Hildegard of Bingen, Ethel Smyth|Their work was left out for too long.
was a reason that women were not heard|they could not join some schools, they were told to stay at home|Talent was never the problem.`,`
Hildegard of Bingen = a nun who wrote chants in the 1100s
Fanny Mendelssohn = a composer whose brother printed some of her songs as his
Florence Price = the first Black American woman with a symphony played by a big orchestra
Ethel Smyth = the composer who wrote a march for votes for women
Delia Derbyshire = the woman who made the Doctor Who theme with tape
Errollyn Wallen = the composer from Belize who became Master of the King’s Music
chant = a single line of holy singing`,`
What did Ethel Smyth use as a baton in prison?|A toothbrush|A spoon|A key|She led the singing from her cell window.
How was the Doctor Who theme made?|By cutting and joining tape|With an orchestra|On a phone|There were no synths like today’s in 1963.
What did Queen Victoria find out about her favourite Mendelssohn song?|Fanny had written it, not Felix|It was old|It was hers|He had to own up.
When was Florence Price’s symphony played in Chicago?|1933|2003|1833|Boxes of her lost music were found in a house in 2009.
What can you do about it?|Play and share their music|Nothing|Ban the rest|Look at a concert list and count.`),
m('Perform for the exam','Breathe. Count yourself in.','studio-microphone',`
is worth marks in a performance|the right notes, feeling, good timing with others|Not just speed.
is good to do on the day|warm up, tune, think of the first bar|Then smile and start.`,`
tuning = making the pitch right
stage fright = nerves before you perform
posture = how you sit or stand
phrasing = shaping a line like a spoken sentence
balance = when no part is too loud
take = one go at a recording
difficulty = how hard a piece is`,`
What helps with shaky hands?|Slow deep breaths out|Coffee|Holding your breath|Nerves and excitement feel much the same.
Which take do you send in?|The best one|The first|The longest|You can record it more than once.
How do you bring a tune to life?|Decide where each phrase is going|Play it all mf|Play it fast|Sing it first.
What must you do in a group?|Have your own part that can be heard|Hide|Copy a friend|The examiner marks only you.
What do you do in the second after the last note?|Stay still|Cough|Say phew|Let the sound finish.`),
m('Synths: sound from wires','Turn a knob. Make a planet.','level-slider',`
is a part of a synth|an oscillator, a filter, an envelope|Make it, shape it, and say when.
is a wave shape on a synth|a sine, a square, a sawtooth|Each has its own colour of sound.`,`
oscillator = the part of a synth that makes the sound
filter = the part of a synth that cuts highs or lows
envelope = how a sound starts, holds and fades
LFO = a slow wave that makes a sound wobble
Moog = the maker of a famous early synth
arpeggiator = a tool that plays the notes of a chord one by one
polyphony = how many notes can sound at once`,`
What do the letters ADSR stand for?|Attack, decay, sustain, release|Add, drop, stop, repeat|All drums sound right|It is the shape of one note.
Which wave sounds the purest?|A sine|A square|A sawtooth|A flute or a whistle comes close to it.
How do you make a soft pad?|A slow attack and a long release|A fast attack and no release|Turn it off|It fades in like a cloud.
Which German band sang about a motorway in 1974?|Kraftwerk|Abba|Queen|Autobahn was over 22 minutes long.
What did Wendy Carlos play on a Moog in 1968?|Bach|Rap|Hymns only|It sold over a million copies.`),
m('Festivals and rights','Who gets paid?','ticket',`
earns money for a musician|a gig, a T-shirt, a song in a film|Streams alone rarely pay the rent.
is a job behind the music|a tour manager, a sound engineer, a promoter|There are more people behind the stage than on it.`,`
royalty = money paid each time your music is used
publisher = a firm that looks after songs
independent label = a small record company
distributor = a service that puts your music on streaming sites
split = how a song’s money is shared out
manager = a person who runs an artist’s career
touring = playing in many places`,`
About how much does one stream pay?|Less than a penny|£1|£10|Hundreds of streams may buy one coffee.
Who owns a song that three friends wrote?|All three, so write down the split|The singer only|Nobody|Agree on the day that you write it.
How long does copyright in a song last in the UK?|70 years after the writer dies|1 year|For ever|Then anyone may use it.
What should you do before you sign a contract?|Ask someone who knows the law|Sign it fast|Post it|Never sign on the day.
What is a rider?|A list of what an act needs backstage|A horse|A song|Water, towels, and once a bowl with no brown sweets.`),
m('Your favourite song: teach it','If you can teach it, you know it.','teacher',`
is a good way to teach a song|one line at a time, clap the rhythm first, sing it with them|Small steps.
is a poor way to teach a song|play it all at full speed, tell them that they are wrong|They will give up.`,`
echo = I sing, then you sing
warm-up = getting voice and body ready
round = a song where groups start at different times
solfège = do, re, mi
body percussion = making beats with claps and stamps
chorus = the part that comes back
pulse = the steady beat`,`
What is the best first thing to teach?|The pulse|The last note|The history|Get their feet moving.
How do you teach a hard line?|Break it in half and join it up|Say it louder|Skip it|Slow it down.
What do you do if someone sings out of tune?|Sing with them, and be kind|Laugh|Stop them|Everyone can learn.
What makes a round work?|The parts fit when they overlap|It is a circle|Everyone starts together|London’s Burning is one.
What will you teach your little sister, brother or friend?|A song that you love|A sum|Nothing|Do it this week.`),
m('Music and tech tomorrow','Who is on stage: you, or a hologram?','satellite',`
is a new way to make or hear music|an AI singer, a concert in a game, sound that moves all round you|Some will last, and some will not.
is something that has lasted for thousands of years|singing together, a drum, a flute|A flute made of bone is about 40,000 years old.`,`
immersive audio = sound that comes from all sides
hologram = a picture made of light that looks solid
voice cloning = copying a voice with a computer
algorithm = the rules that choose your next song
vinyl = the big black discs that came back in fashion
theremin = an instrument that you play without touching it
modular synth = a synth made of parts joined by wires`,`
What do Abba’s Voyage shows use on stage?|Digital young versions of the band|Robots made of tin|Dogs|The real band moves were filmed first.
What is a problem with voice cloning?|Your voice could be used without a yes from you|It is too quiet|It hurts|Laws are still catching up.
How do you play a theremin?|Move your hands in the air near it|Blow|Kick it|It was made in Russia about 1920.
Why do people still buy vinyl?|They like to hold it and hear a whole album|It is smaller|It is free|In some years it outsells CDs.
What will never go out of date?|People singing with people|A phone|A headset|You do not even need power.`),
m('Keep music in your life','No exam. No marks. Just play.','glowing-star',`
is a way to go on with music|a community choir, a band with friends, a music A level|You do not have to be a star.
is good for your mood|dancing in the kitchen, learning a new chord|It takes five minutes.`,`
open mic = a night when anyone may play
jam = playing with no plan
amateur = a person who does it for love
music college = a school for players and singers
grade exam = a test from 1 to 8 on an instrument
busking = playing in the street for coins
playlist = a list of songs for a mood`,`
What does amateur come from in Latin?|To love|To fail|To pay|Be proud to be one.
Which BTEC, T Level or A level has music in it?|There are several, so ask your college|None|Only one in London|Music technology is one more choice.
What should you check before you busk?|The rules in your town|The tide|The Moon|Some places need a permit.
You have not played for a year. What do you do?|Start with an easy tune|Sell it|Feel bad|It comes back quicker than you think.
Who is music for?|Everyone|Stars|People with good ears|If you can talk, you can sing.`),
m('Grand music quiz','Five lines, seven letters, endless songs.','trophy',`
is a string instrument|a cello, a viola, a double bass|You bow it or pluck it.
is a brass instrument|a tuba, a trombone, a French horn|You buzz your lips.
is a woodwind instrument|an oboe, a bassoon, a flute|You blow over or into it.`,`
chord = notes played together
beat = the steady pulse
rest = a silence in music
treble clef = the curly sign for high notes
duet = music for two
orchestra = a big group with strings, wind, brass and drums
composer = a person who writes music`,`
How many strings has a violin?|4|6|12|G, D, A and E.
How many keys has a full piano?|88|52|100|52 are white and 36 are black.
Which note comes after G?|A|H|B|The letters start again.
Who went deaf and still wrote great music?|Beethoven|Vivaldi|Bowie|He wrote his Ninth Symphony when he could not hear it.
What is the oldest instrument of all?|The voice|The piano|The drum kit|You were born with it.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].music.days=1;
COURSE[11].pe=[
/* ---- autumn term: the body in the exam, and some new sports ---- */
p('Two papers and three sports','What counts for your grade?','spiral-calendar',`
is in the paper about the body|bones, the heart, levers, training|It is the science of sport.
is in the paper about people|goal setting, sponsors, health, drugs in sport|It is about minds and the world.`,`
NEA = the practical part of your grade
analysis = studying a performance to make it better
multiple choice = a question where you tick the right answer
apply = use a fact in a real sport
moderator = the visitor who checks your marks
team sport = one that you play with others against a side
individual sport = one that you do alone`,`
How many sports are you marked on?|Three|One|Ten|At least one in a team and one alone.
What share of GCSE PE is practical?|40%|10%|100%|The papers are worth 60%.
What turns one mark into two?|A sporting example|A long word|Neat writing|For instance, a striker needs power to shoot.
What do you write about in the analysis?|Strengths, weaknesses and a plan|Your favourite team|The score|Use what you know about training.
How do you get ready for the practical?|Play full games, and film yourself|Read about it|Rest for a month|You are marked in drills and in real play.`),
p('Name it in motion','Which bone? Which joint? Which muscle?','bone',`
is a hinge joint|the knee, the elbow|It opens and shuts like a door.
is a ball and socket joint|the shoulder, the hip|It moves in every direction.`,`
flexion = bending a joint
extension = straightening a joint
abduction = moving away from the middle of the body
adduction = moving in towards the middle of the body
rotation = turning round
plantar flexion = pointing your toes
dorsiflexion = pulling your toes up`,`
You kick a ball. What does your knee do?|Extends|Flexes|Abducts|The quadriceps pull it straight.
Which muscle bends the elbow?|Biceps|Triceps|Deltoid|The triceps relax as it works.
You do a star jump. What do your legs do as they go out?|Abduct|Adduct|Flex|A for away.
Which muscles point your toes?|The calves|The hamstrings|The abdominals|Gastrocnemius is the proper name.
Which bones meet at the shoulder?|Humerus and scapula|Femur and pelvis|Tibia and fibula|The hip has the femur and pelvis.`),
p('Heart sums','Beats × squeeze = output.','anatomical-heart',`
goes up when you start to run|heart rate, stroke volume, cardiac output|More blood gets to the muscles.
goes down when you start to run|blood flow to the gut, the width of tubes to the stomach|Blood is sent where it is needed most.`,`
stroke volume = blood pumped out in one beat
cardiac output = blood pumped out in one minute
resting heart rate = beats a minute when you are still
vascular shunt = moving blood to the muscles that work
vasodilation = when blood vessels get wider
vasoconstriction = when blood vessels get narrower
anticipatory rise = a faster heart before you even start`,`
Heart rate 60, stroke volume 70 ml. What is the cardiac output?|4,200 ml|130 ml|10 ml|60 × 70 = 4,200, or 4.2 litres.
Cardiac output 20 litres at 160 beats. What is the stroke volume?|125 ml|8 ml|320 ml|20,000 ÷ 160.
What is a rough top heart rate for a 16-year-old?|204|180|100|220 − 16.
Why does an athlete have a low resting heart rate?|Each beat pumps more blood|They are cold|They are lazy|The heart is a muscle, and it grows with training.
Why does your heart race before a final?|Adrenaline gets you ready|You are ill|You ate|It is called the anticipatory rise.`),
p('Breathing sums','In, hold, out. How much?','lungs',`
helps you to breathe in|the diaphragm goes flat, the ribs move up and out|The chest gets bigger, so air rushes in.
helps you to breathe out hard|the abdominals squeeze, the ribs are pulled down|The chest gets smaller.`,`
tidal volume = air in one normal breath
vital capacity = the most that you can breathe out after a full breath in
residual volume = the air that always stays in the lungs
minute ventilation = air breathed in one minute
inhale = breathe in
exhale = breathe out
oxygen debt = the extra oxygen that you need after hard work`,`
12 breaths a minute, 0.5 litres each. How much air in a minute?|6 litres|24 litres|12.5 litres|12 × 0.5.
What happens to tidal volume in a race?|It goes up|It goes down|No change|You breathe deeper as well as faster.
What happens to residual volume in a race?|It stays about the same|It doubles|It is zero|Your lungs must never be empty.
How is most oxygen carried?|By haemoglobin in red cells|In plasma only|By white cells|It makes oxyhaemoglobin.
What does a spirometer trace show?|Breaths as waves|Heart beats|Speed|Tall waves are deep breaths.`),
p('Energy in a real match','Sprint, jog, stop, sprint.','soccer-ball',`
is mostly aerobic|a marathon, a long swim, a 10 km row|There is enough oxygen.
is mostly anaerobic|a 100 m sprint, a high jump, a heavy lift|It is too fast for oxygen to keep up.`,`
aerobic = with enough oxygen
anaerobic = without enough oxygen
lactic acid = the waste that makes muscles burn
EPOC = the heavy breathing that pays back oxygen
fatigue = when muscles cannot work as well
recovery = getting back to normal
intensity = how hard you work`,`
What is the word sum for aerobic energy?|Glucose + oxygen → energy + carbon dioxide + water|Glucose → lactic acid|Oxygen → fire|The anaerobic one makes lactic acid.
Which kind of energy does a football match use?|Both|Only aerobic|Only anaerobic|You jog between the sprints.
How does a cool-down help?|It clears lactic acid|It makes you taller|It burns bones|Blood keeps moving through the muscles.
What fuels a marathon after the first hours?|Fat, as well as glucose|Protein only|Water|Fat is slow, but there is a lot of it.
What is hitting the wall?|Running out of glycogen|Bumping a wall|Falling|Runners eat pasta before and gels on the way.`),
p('Levers: spot them in sport','1 2 3, F L E.','clamp',`
is a third class lever in the body|a biceps curl, kicking a ball|The effort is in the middle. Most of our levers are like this.
is a first class lever in the body|nodding your head, a triceps throw|The pivot is in the middle.
is a second class lever in the body|going up on your toes|The load is in the middle.`,`
fulcrum = the point that a lever turns on
load = the weight that you move
effort = the force from the muscle
mechanical advantage = being able to move a big load with a small effort
effort arm = the gap from the pivot to the effort
resistance arm = the gap from the pivot to the load
range of movement = how far a joint can move`,`
In FLE, what is in the middle of a second class lever?|The load|The fulcrum|The effort|1 is F, 2 is L, 3 is E.
Which lever can lift the most for its effort?|Second class|Third class|None|It is how you can lift your whole body on your toes.
What are third class levers good at?|Speed and a wide range|Lifting cars|Standing still|A small pull makes the foot swing far.
Which plane does a somersault go through?|Sagittal|Frontal|Transverse|It turns round the axis from hip to hip.
Which axis does a spinning skater turn on?|Vertical|Front to back|Side to side|Head to toe, like a pencil.`),
p('Read the numbers','What does the graph say?','chart-increasing',`
is a number type of data|a time in seconds, a heart rate, a score out of 10|This is quantitative data.
is a word type of data|how a player felt, what a coach wrote|This is qualitative data.`,`
quantitative = data in numbers
qualitative = data in words
trend = the way that the numbers are going
mean = the total shared out equally
normative data = a table of usual scores for your age
percentage = a part out of 100
hypothesis = an idea to test`,`
A jump goes from 40 cm to 46 cm. What is the rise in percent?|15%|6%|46%|6 ÷ 40 × 100.
Goals: 2, 0, 3, 1, 4. What is the mean?|2|3|10|10 ÷ 5.
60% of 200 fans said yes. How many?|120|60|140|0.6 × 200.
A graph of heart rate falls slowly after a run. What is happening?|Recovery|A warm-up|A sprint|Fitter people drop faster.
What is a good reason to use a line graph?|To show change over time|To show favourite sports|To look nice|Use a bar chart or a pie chart for kinds of things.`),
p('Hurdles: run, do not jump','Three steps and over.','person-running',`
is good hurdling|leaning in, a straight lead leg, the same number of steps between|Stay low and fast.
is poor hurdling|jumping high, landing with stiff legs|You lose speed in the air.`,`
lead leg = the leg that goes over first
trail leg = the leg that comes after
stride pattern = the number of steps between hurdles
clearance = going over the hurdle
reaction = how fast you move at the gun
flexibility = how far a joint can move
coordination = using parts of the body together smoothly`,`
How many hurdles are in a full race?|10|5|20|For 100, 110 and 400 metres.
How many steps between hurdles do fast sprinters take?|Three|Seven|One|Then the same leg leads each time.
Which leg clips the hurdle most often?|The trail leg|The lead leg|Both|Pull the knee up and out to the side.
What part of fitness do hurdlers need most?|Speed, power and flexibility|Only stamina|Only strength|Rhythm as well.
What if you knock one down?|Carry on|Stop|Go back|You are only out if you do it on purpose or leave your lane.`),
p('Judo and martial arts','Bow. Grip. Balance.','martial-arts-uniform',`
is a martial art|judo, taekwondo, karate|Each has its own rules and roots.
is a safety rule on the mat|tap to stop, no rings, trim your nails|You look after your partner.`,`
dojo = the hall where you train
gi = the white suit
ippon = a full point that wins in judo
break-fall = a safe way to land
sensei = a teacher
grapple = hold and wrestle
respect = the first rule of every dojo`,`
What does judo mean?|The gentle way|The hard fist|The long road|You use the other person’s weight.
What do you do when you want to stop?|Tap twice|Shout names|Run|Your partner must let go at once.
Why slap the mat as you fall?|It spreads the force|It is loud|To scare them|Tuck in your chin as well.
Which country does taekwondo come from?|Korea|Brazil|France|It means the way of the foot and the fist.
What is the best self-defence?|Get away and get help|Fight|Show off|Winning is going home safe.`),
p('Climb: legs push, arms guide','Look down at your feet.','person-climbing',`
is good climbing|straight arms, pushing with your legs, planning your route|Save your grip.
is a safety check for climbing|the knot, the harness, the belay device|Check your partner, and then yourself.`,`
belay = to hold the rope for a climber
harness = the belt and loops that you wear
bouldering = low climbing with no rope and thick mats
karabiner = a metal clip that locks
hold = something to grip or stand on
route = the way up
figure of eight = the main knot in climbing`,`
Climbing became an Olympic sport in which Games?|Tokyo 2020|Rome 1960|London 2012|It was held in 2021.
Why keep your arms straight?|Bones hold you, and muscles rest|It looks good|You reach less|Bend them only to move.
What does the belayer say?|Climb when ready|Jump|Hurry|You say climbing, and they say OK.
What should you do before you drop off a boulder?|Look below you|Close your eyes|Shout|Land with bent knees.
What part of the body gets tired first?|The forearms|The ears|The neck|Shake them out as you rest.`),
p('Volleyball: dig, set, spike','Three touches. Then over.','volleyball',`
is a volleyball shot|a dig, a set, a spike, a serve|Each has its own job.
breaks the rules of volleyball|catching the ball, touching the net, four touches|The other side gets the point.`,`
dig = a low pass with your forearms
set = a high soft pass with your fingers
spike = a hard hit down over the net
block = jumping up to stop a spike
rotation = moving round one place when you win the serve
libero = the defender in a different shirt
rally = the play between serve and point`,`
How many players are on court for each team?|6|11|5|There are 2 in beach volleyball.
How many touches can a team have?|3|2|5|A block does not count.
What does the setter do?|Puts the ball up for the hitter|Serves only|Picks the team|It is like a playmaker.
Which part do you dig with?|The flat of your forearms|Your fists|One hand|Bend your knees and lift.
Which Paralympic sport is like it?|Sitting volleyball|Boccia|Goalball|The net is lower, and you must keep your bottom on the floor.`),
p('Fitness that is fun','No track. No whistle.','man-dancing',`
is a class at a gym|spinning, Zumba, body pump, Pilates|Try one before you say no.
is free and needs no kit|a run in the park, press-ups at home, dancing in your room|You can start today.`,`
Pilates = exercise for a strong middle and good posture
spinning = hard cycling on a bike that stays still
HIIT = short hard bursts with short rests
core = the muscles round your middle
tempo = the speed of the music
stamina = being able to keep going
rep = one go of an exercise`,`
A HIIT set is 40 s on and 20 s off, 8 times. How long is it?|8 minutes|4 minutes|60 minutes|One minute × 8.
How much should teenagers move each day?|About 60 minutes|About 5 minutes|3 hours|It can be split up.
What is a parkrun?|A free 5 km run on a Saturday morning|A race for dogs|A car park|You can walk it as well.
Which song speed suits a jog?|About 150 beats a minute|About 40 beats a minute|No beat|Match your feet to it.
How do you keep a new habit?|Do it at the same time with a friend|Buy shoes|Tell nobody|Miss one day, but never two.`),
p('Mock exam: body paper','Point, explain, example.','pencil',`
is a short-term effect of exercise|a red face, a fast heart, tired legs|It happens at once.
is a long-term effect of exercise|a bigger heart, more muscle, stronger bones|It takes weeks or months.`,`
hypertrophy = when a muscle grows bigger
bradycardia = a resting heart rate under 60
capillarisation = growing more tiny blood vessels
overload = doing a bit more than you are used to
specificity = training that suits your sport
reversibility = losing fitness when you stop
tedium = being bored by the same training`,`
What does SPORT stand for in training?|Specificity, progressive overload, reversibility, tedium|Speed, power, run, train|Stop, play, rest|The P and O go together.
How do you find your aerobic training zone?|60 to 80% of your top heart rate|10 to 20%|100%|For a 16-year-old it is about 122 to 163.
Which training suits a shot putter?|Heavy weights with few reps|Long slow runs|Yoga only|They need power.
What is the best test for stamina?|The multi-stage fitness test|A sit and reach|A ruler drop|You run to the beeps.
A question asks: evaluate. What do you do?|Good points, bad points, then a view|List facts|Draw|Link it to the athlete in the question.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: minds, money, health ---- */
p('Sort that skill','Open or closed? Simple or hard?','puzzle-piece',`
is a closed skill|a free throw, a dart throw, a penalty kick|Nothing round you changes much.
is an open skill|a pass in rugby, a tackle, a return in tennis|The world round you keeps changing.`,`
basic skill = one that needs little thinking
complex skill = one that needs a lot of thinking
self-paced = you choose when to start
externally paced = something else chooses when you start
gross skill = a move with big muscles
fine skill = a small careful move
ability = something that you are born with`,`
Is a serve in badminton self-paced?|Yes|No|Only in doubles|You choose when to hit.
Is a sprint start self-paced?|No, the gun decides|Yes|On Sundays|It is externally paced.
Is snooker a gross or a fine skill?|Fine|Gross|Neither|It needs tiny, careful moves.
Why place a skill on a line and not in a box?|Most skills are in between|It looks good|Boxes are full|We call the line a continuum.
Which is a basic skill?|Running|A triple somersault|A reverse pass|You do it with little thought.`),
p('Practice makes it stick','A lot at once, or little and often?','repeat-button',`
is a way to practise a skill|whole, part, massed, distributed|Pick the one that suits the skill and the learner.
is a good reason to take breaks|a beginner, a tiring skill, a dangerous skill|This is distributed practice.`,`
whole practice = doing the full move in one go
part practice = learning one bit at a time
massed practice = going on and on with no breaks
distributed practice = working with breaks in between
fixed practice = doing the same drill in the same way
varied practice = changing the drill each time
drill = a set exercise that you repeat`,`
Which suits an open skill such as passing in hockey?|Varied practice|Fixed practice|No practice|Real games keep changing, so drills should too.
Which suits a closed skill such as a free throw?|Fixed practice|Varied practice|Only watching|The hoop never moves.
How would you learn a triple jump?|In parts: hop, step, jump|All at once from day one|By reading|Then join the parts together.
Why is a golf swing often taught whole?|The parts flow and are hard to split|It is slow|Golf is easy|Cutting it up spoils the rhythm.
Who can cope with massed practice?|A fit and keen expert|A tired beginner|Nobody|Beginners get bored or tired.`),
p('Coach it: guidance and feedback','Show. Tell. Hold. Then let go.','person-raising-hand',`
is a kind of guidance|visual, verbal, manual, mechanical|See it, hear it, be moved, use a tool.
is a kind of feedback|from inside, from a coach, about the score, about the move|It tells you how you did.`,`
visual guidance = showing how with a demo or a film
verbal guidance = telling how with words
manual guidance = moving someone’s body
mechanical guidance = using a tool such as a float
intrinsic feedback = how it felt to you
extrinsic feedback = what someone else tells you
knowledge of results = knowing the score or the time`,`
What is best for a beginner?|A clear demo and few words|A long talk|Silence|They need to see the whole thing.
What feedback does an expert use a lot?|How it felt inside|Only cheers|None|They know when a shot is wrong as they hit it.
Which guidance is a harness on a trampoline?|Mechanical|Verbal|Visual|It keeps you safe as you learn to turn.
What is a problem with too much manual guidance?|You do not learn to do it alone|You get cold|It is too quiet|Take it away bit by bit.
What makes good feedback?|One thing to keep, and one thing to change|Ten mistakes|That was rubbish|Be kind, clear and quick.`),
p('In the zone: arousal','Too flat, just right, too wild.','high-voltage',`
needs high arousal|a rugby tackle, weightlifting, a boxing round|Power and fire.
needs low arousal|archery, putting in golf, a snooker shot|Calm and still.`,`
arousal = how alert and excited you are
inverted U = the curve that shows the best level of excitement
optimum = just right
mental rehearsal = seeing the move in your head
deep breathing = slow breaths to calm the body
positive self-talk = telling yourself that you can do it
direct aggression = strong contact with a person within the rules`,`
What happens if arousal gets too high?|You rush and make mistakes|You play your best|You fall asleep|You are over the top of the curve.
How can a player calm down before a penalty?|Breathe slowly and picture the ball going in|Think of the crowd|Run at once|Use the same routine each time.
What is indirect aggression?|Hitting the ball hard, not the person|A punch|A rude word|Think of a smash in badminton.
How can you raise low arousal?|Loud music and quick feet|A nap|Warm milk|Teams have a playlist for it.
What does the inverted U look like?|A hill|A straight line|A star|Up to the best point, and then down.`),
p('Who are you on the pitch?','Quiet or loud, both can win.','busts-in-silhouette',`
often suits an introvert|long-distance running, archery, golf|Alone, calm and careful.
often suits an extrovert|football, basketball, netball|Fast, loud and with others.`,`
introvert = a person who gets energy from being alone
extrovert = a person who gets energy from others
intrinsic motivation = doing it because you love it
extrinsic motivation = doing it for a prize or for praise
tangible = able to be touched, such as a medal
intangible = not able to be touched, such as applause
SMART = specific, measurable, accepted, realistic, time-bound`,`
Which kind of motivation lasts longer?|Intrinsic|Extrinsic|Neither|When the medals stop, love keeps you going.
Is a cup tangible or intangible?|Tangible|Intangible|Neither|You can hold it.
Which is a SMART goal?|Run 5 km in under 30 minutes by 1 June|Get fitter|Be the best|It has a number and a date.
What is wrong with an outcome goal, such as win the race?|You cannot control the others|It is too short|Nothing|A performance goal is about you.
Can an introvert play team sport well?|Of course|No|Only in goal|These are only tendencies, not rules.`),
p('Who gets to play?','Money, time, body, belief.','wheelchair-symbol',`
is a barrier to sport|cost, no transport, no women-only session, fear of being laughed at|It stops people from joining in.
helps more people to play|ramps, cheap prices, role models, a crèche|Take away the barrier, not the person.`,`
participation = taking part
stereotype = a fixed idea about a group
barrier = something that stops you
role model = a person whom others want to copy
adapted = changed to suit someone
discrimination = being treated unfairly
socio-economic group = people with similar jobs and money`,`
What did This Girl Can do?|Got more women to be active and not worry how they look|Sold shoes|Started a league|It began in 2015 with real women, not models.
How can a pool help Muslim women?|Women-only swims with women staff|Colder water|Loud music|And let people wear what they are happy in.
What is a guide in blind running?|A person who runs with you, joined by a band|A dog|A map|They must cross the line after the runner.
Which sport did Kick It Out begin in?|Football|Golf|Rowing|It has fought racism since 1993.
What can your team do this week?|Ask someone new to join|Shut the door|Nothing|A kind word is the best invitation.`),
p('Money, media and sport','The golden triangle.','television',`
is a side of the golden triangle|sport, sponsors, the media|Each one needs the other two.
is a bad effect of money in sport|kick-off at odd times, high ticket prices, small sports being forgotten|TV decides a lot.`,`
sponsorship = money or kit from a firm in return for adverts
media = TV, radio, papers and the web
commercialisation = running sport to make money
pay-per-view = paying to watch one event
merchandise = things sold with a team’s name
endorse = say in public that you like a product
exposure = being seen by lots of people`,`
What does a sponsor get?|People see its name with something they love|A free game|The trophy|It hopes that you will buy.
Which sponsor would be wrong for a youth team?|A betting firm|A book shop|A bike shop|Many people want such adverts off shirts.
How has TV changed cricket?|Shorter games, bright kit, night matches|Longer games|No ball|T20 began in England in 2003.
What is good for fans?|Replays, camera angles and more to watch|Higher prices|Fewer games|But you may need to pay for three channels.
What happens when a star behaves badly?|Sponsors may leave|Nothing|They get more|Both sides care about image.`),
p('Drugs, lies and fair sport','Is a medal worth your heart?','pill',`
is a banned drug or method in many sports|steroids, EPO, blood doping, stimulants|They give an unfair edge and do harm.
is allowed in sport|water, a banana, a sports drink|Good food is not cheating.`,`
anabolic steroids = drugs that build muscle fast
EPO = a drug that makes more red blood cells
beta blockers = drugs that slow the heart and steady the hands
diuretics = drugs that make you lose water
blood doping = putting your own blood back in before a race
WADA = the group that fights drugs in world sport
narcotic analgesics = very strong painkillers`,`
Who might be tempted by beta blockers?|An archer|A sprinter|A swimmer|They keep hands still.
Why is EPO dangerous?|It makes blood thick, so clots can form|It tastes bad|It makes you slow|It can cause a stroke.
Who lost seven Tour de France wins?|Lance Armstrong|Chris Froome|Mo Farah|He had lied for years.
What does strict liability mean?|You are to blame for what is in your body|The doctor is|No one is|So check each tablet.
What do steroids do to the mind?|They can cause rage and sadness|Make you clever|Nothing|They harm the heart and liver too.`),
p('Crowds: the best and the worst','Home advantage, or fear?','stadium',`
is a reason for crowd trouble|drink, rivalry, a bad decision|It does not excuse it.
is a way to keep crowds safe|all-seater grounds, bans, keeping fans apart|The rules changed after terrible days.`,`
hooliganism = fighting and damage by fans
home advantage = the boost from your own crowd
Hillsborough = the 1989 disaster where 97 fans died
steward = a person who helps and guides a crowd
etiquette = the unwritten good manners of a sport
sportsmanship = being fair and kind in sport
gamesmanship = bending the rules to win`,`
What did the Taylor Report ask for after Hillsborough?|Seats for everyone in top grounds|Higher fences|No fans|It took families 27 years to prove that the fans were not to blame.
Which is sportsmanship?|Kicking the ball out when a rival is hurt|Diving|Wasting time|It is not in the rules. It is just right.
Which is gamesmanship?|Tying your lace to slow the game|A fair tackle|Shaking hands|It is legal, but not kind.
How can a crowd harm a player?|Racist words and pressure|By clapping|By singing the anthem|Players may now walk off.
Does home advantage work with no crowd?|It gets smaller|It doubles|It is the same|Empty grounds in 2020 let us find out.`),
p('Eat for your sport','Fuel, build, protect.','spaghetti',`
is a good source of carbohydrate|pasta, rice, oats|It is fuel for your muscles.
is a good source of protein|chicken, eggs, beans, yoghurt|It mends and builds.`,`
balanced diet = the right amounts of all food groups
carb loading = eating extra starch before a long race
dehydration = having too little water in your body
kilocalorie = the unit of energy in food
fibre = the part of plants that keeps your gut moving
hydration = having enough water
energy balance = eating as much energy as you use`,`
About what share of your energy should come from carbohydrate?|55 to 60%|5%|95%|Then fat 25 to 30% and protein 15 to 20%.
When should you eat before a match?|Two or three hours before|As you walk on|The day before only|Then a banana nearer the time.
What happens if you are dehydrated?|Your blood gets thicker and your heart works harder|You get stronger|You float|You also think more slowly.
You take in 2,500 kcal and use 2,500 kcal. What happens to your weight?|It stays the same|It goes up|It goes down|That is energy balance.
Why drink milk after training?|Protein, sugar and water all in one|It is white|It is cold|It works as well as many shakes.`),
p('Sleep and recover','You get fitter when you rest.','sleeping-face',`
helps you to recover|eight or more hours of sleep, a cool-down, a rest day|The body mends itself then.
harms your recovery|a phone in bed, skipping meals, training hard every day|You will get slower, not faster.`,`
overtraining = doing too much with too little rest
DOMS = sore muscles a day or two after hard work
ice bath = sitting in cold water to cut swelling
massage = rubbing muscles to help blood flow
growth hormone = a chemical that mends you as you sleep
active recovery = easy movement on a rest day
burnout = losing all love for your sport`,`
How much sleep do teenagers need?|8 to 10 hours|5 hours|12 to 14 hours|Most get less than that.
When does DOMS hurt most?|A day or two after|Right away|A month later|Tiny tears are being mended.
What is a sign of overtraining?|Always tired and often ill|A lower heart rate at rest|Faster times|A higher resting pulse is a clue.
Why put your phone in another room?|Its light and its news keep your brain awake|To charge it|To hide it|Try it for a week.
What does a taper mean?|Cutting training before a big race|Running faster|A candle|You reach the start line fresh.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term: active for life ---- */
p('Nine marks: the long answer','Plan. Point. Explain. Example. Judge.','memo',`
makes a long answer strong|linking two ideas, a sport in each point, a final view|Show that you can use what you know.
makes a long answer weak|a list of facts, no example|It shows that you remember, not that you understand.`,`
AO1 = knowing the facts
AO2 = using facts in a sport
AO3 = weighing up and judging
justify = give reasons for a choice
context = the athlete or event in the question
conclusion = your final judgement
connective = a joining word such as therefore`,`
How long should you take to plan?|A minute or two|Half the exam|No time|Three points on each side.
The question is about a marathon runner. What must you not write about?|How to lift the heaviest weight once|Stamina|Slow twitch fibres|Stick to the athlete.
Which sentence is best?|A big heart pumps more oxygen, so she can keep her pace for longer|Her heart is good|She runs a lot|It has a cause, an effect and a link.
What does therefore do?|Leads to a result|Adds a list|Ends the page|So does: this means that.
What should you do at the end?|Say which side is stronger, and why|Say the end|Start again|It can be one or two lines.`),
p('Save a life','Call, push, shock.','ambulance',`
is a step in saving a life|check for danger, call 999, push on the chest|Do it in the right order.
is a sign of a stroke|a drooping face, one weak arm, slurred words|Act FAST. The T is for time.`,`
CPR = pushing on the chest to keep blood moving
defibrillator = a machine that shocks the heart back to a beat
recovery position = lying on your side so that you can breathe
concussion = a brain injury from a knock
RICE = rest, ice, compression, elevation
casualty = the person who is hurt
airway = the path for air into the lungs`,`
How fast do you push in CPR?|100 to 120 a minute|20 a minute|300 a minute|Stayin’ Alive has the right beat.
How deep do you push on an adult?|5 to 6 cm|1 cm|15 cm|Use the heel of your hand and lock your arms.
Do you need training to use a public defibrillator?|No, it tells you what to do|Yes|Only on Sundays|It will not shock a heart that does not need it.
A player is knocked out for a moment. What should they do?|Leave the game and see a doctor|Play on|Drink and go back|If in doubt, sit them out.
What do you do if someone is breathing but does not wake?|Put them in the recovery position|Leave them|Give them food|Then stay, and call for help.`),
p('Walk, camp, find your way','DofE and beyond.','camping',`
goes in a rucksack|a map, a first aid kit, a waterproof, spare socks|Heavy things go near your back.
is part of the Duke of Edinburgh’s Award|volunteering, a skill, an expedition, physical|You build it over months.`,`
expedition = a planned journey with a purpose
route card = a plan of each leg of a walk
Naismith’s rule = an hour for each 5 km, and more for hills
hypothermia = when your body gets far too cold
navigate = find your way
countryside code = respect, protect, enjoy
bivouac = a rough shelter for the night`,`
A walk is 10 km with 600 m of climbing. How long, by Naismith?|3 hours|2 hours|10 hours|2 hours for the distance and 1 for the climb.
What is the whistle signal for help in the UK hills?|Six blasts, then wait a minute|One blast|A tune|Someone will answer with three.
What is an early sign of hypothermia?|Shivering and mumbling|Sweating|Singing well|Warm them slowly with dry clothes.
What do you do with your litter?|Take it home|Bury it|Burn it|Even banana skins.
What colour is the DofE after bronze and silver?|Gold|Blue|Diamond|You can start gold at 16.`),
p('Yoga, stretch and breathe','Strong, bendy, calm.','person-in-lotus-position',`
is a yoga pose|downward dog, the tree, the cobra|Hold, and keep breathing.
is a kind of stretching|static, dynamic, PNF|Each suits a different time.`,`
static stretch = holding a stretch still
dynamic stretch = stretching as you move
PNF = stretch, push against a partner, and stretch more
posture = how you hold your body
mindfulness = paying attention to now
balance = keeping your weight over your base
asana = a yoga pose`,`
When is static stretching best?|After exercise|In the middle of a sprint|Never|Move first when you warm up.
How long do you hold a static stretch?|About 30 seconds|1 second|10 minutes|Never bounce.
Where does yoga come from?|India|Brazil|Sweden|It is over 2,000 years old.
What does slow breathing out do?|It calms your heart|It makes you dizzy|It cools your feet|Try four in and six out.
Should a stretch hurt?|No, only pull|Yes, a lot|Only on Friday|Pain means stop.`),
p('Pedal power','Two wheels, no fuel.','bicycle',`
is a kind of cycling race|a time trial, BMX, a keirin, a road race|There are wheels for everyone.
is a check before you ride|air, brakes, chain|ABC!`,`
cadence = how fast you turn the pedals
drafting = riding close behind to save energy
peloton = the main group in a race
velodrome = an indoor track with steep sides
puncture = a hole in a tyre
yellow jersey = what the leader of the Tour de France wears
secondary position = riding about half a metre or more from the kerb`,`
How much energy can drafting save?|About a third|None|All of it|The front rider breaks the wind, so take turns.
What does a red front light mean on a bike?|It is wrong: white at the front, red at the back|Go fast|Stop|It is the law after dark.
Who has won the most Olympic golds for Britain?|Jason Kenny|Mo Farah|Andy Murray|He won seven, all on the track.
Where should you ride at a narrow point?|In the middle of the lane|In the gutter|On the path|So that no one squeezes past.
Which hill gear is right?|A low one that is easy to turn|The highest|None|Change before the hill starts.`),
p('The women’s game','They were banned for fifty years.','goal-net',`
helped women’s football to grow|a win at Wembley in 2022, more games on TV, new school teams|People saw what they had missed.
held women’s football back|a ban in 1921, no money, being told that it was not for them|The game had been huge before that.`,`
Lionesses = the England women’s football team
Lily Parr = a star who scored nearly 1,000 goals
Sarina Wiegman = the coach who led England to win the Euros
ban = a rule that stops something
attendance = how many people come to watch
equal pay = the same money for the same job
legacy = what is left behind for the future`,`
How many came to watch women play on Boxing Day 1920?|53,000|530|5,300|It was in Liverpool. A year later, the FA banned them from its grounds.
When was the ban lifted?|1970 or so|1922|2012|The first England match was in 1972.
Who scored the winner in the 2022 Euro final?|Chloe Kelly|Lily Parr|Emma Raducanu|She swung her shirt above her head.
What did the players ask the government for after 2022?|Football for girls in every school|A holiday|New boots|And two hours of PE a week.
What did England do at Euro 2025?|Won it again|Did not enter|Lost the final|They beat Spain on penalties.`),
p('Paralympics: watch what they can do','Not despite. Just brilliant.','sports-medal',`
is a Paralympic sport|boccia, goalball, wheelchair rugby|Look one up and watch it tonight.
is a piece of sport tech|a running blade, a racing chair, a bell in a ball|It lets skill show.`,`
classification = putting athletes in fair groups
boccia = a target sport with soft leather balls
goalball = a sport for blind players with a ball that has a bell
Ludwig Guttmann = the doctor who began the Paralympic movement
Stoke Mandeville = the hospital where it all started
prosthetic = a made body part
tetraplegic = with all four limbs affected`,`
When were the first Stoke Mandeville Games?|1948|2012|1896|They were for men and women hurt in the war.
Why must the crowd be silent in goalball?|Players listen for the ball|It is sad|It is a rule of the hall|They all wear eye shades.
What is wheelchair rugby’s old nickname?|Murderball|Chairball|Rumble|Chairs are built to crash.
Who is Britain’s most successful Paralympian?|Sarah Storey|Tom Daley|Lewis Hamilton|She won golds as a swimmer first, and then as a cyclist.
What does Para mean in Paralympics?|Beside or alongside|Broken|Half|It runs side by side with the Olympics.`),
p('Be the referee','You will not please everyone.','police-officer',`
is a skill that a referee needs|staying calm, a clear voice, knowing the rules|You must decide in a second.
helps a referee to be right|a replay, two assistants, a good position|Even then, it is hard.`,`
official = a person who runs a match by the rules
advantage = letting play go on after a foul
VAR = checking a decision on video
caution = an official warning
impartial = not on any side
signal = an arm move that tells people what you decided
consistent = the same each time`,`
What does a yellow card mean?|A warning|A goal|Off you go|Two of them make a red.
Why must you be consistent?|So that players know what to expect|To be quick|To be liked|Give the same call at both ends.
What should you do when a player shouts at you?|Stay calm and use the rules|Shout back|Cry|Your calm calms them.
From what age can you start to referee football?|14|21|40|You can earn money for it too.
What does a good referee want people to say at the end?|Who was the ref?|What a star|What a mess|The best ones are hardly noticed.`),
p('Hit the gym safely','Light first. Form first.','person-lifting-weights',`
is good form for a lift|a straight back, knees over toes, breathing out as you push|Good form keeps you safe.
is a bad idea in the gym|lifting too much to show off, no spotter, skipping a warm-up|Leave your ego outside.`,`
squat = bending your knees as if to sit
deadlift = lifting a bar from the floor to your hips
plank = holding your body straight on your forearms
spotter = a person who stands by to catch the bar
set = a group of reps
compound lift = a lift that uses many joints
body composition = how much of you is muscle, fat, bone and water`,`
You want to tone up. What do you choose?|Lighter weights with more reps|The heaviest bar once|No weights|For strength, go heavier with fewer.
3 sets of 12 at 20 kg. What is the total lifted?|720 kg|240 kg|35 kg|3 × 12 × 20.
How soon should you add weight?|When you can do every rep well|Each day|Never|Go up by about 5%.
Is lifting only for boys?|No, it builds strong bones in everyone|Yes|Only until 18|It helps mood as well.
When you look at bodies online, what should you remember?|Many are edited or posed|They are all real|You must match them|Train for how you feel.`),
p('Work in sport','You do not have to be a star.','briefcase',`
is a job in sport|physiotherapist, groundskeeper, commentator, coach|Hundreds of people make one match happen.
is a course for after GCSE|PE A level, sports science, a coaching badge|Ask your college what it has.`,`
physiotherapist = a person who helps injured bodies to work again
nutritionist = a person who plans what athletes eat
analyst = a person who studies data from matches
agent = a person who makes deals for a player
sports psychologist = a person who trains the mind
lifeguard = a person who keeps swimmers safe
volunteer = a person who works for free`,`
What does a match analyst look at?|Runs, passes and spaces|The weather only|Tickets|Clubs track each player with GPS.
How can you start now?|Help to coach young ones at a local club|Wait for a call|Buy a whistle|It looks great on a form.
What is needed to be a lifeguard?|A pool lifeguard award|A PhD|A boat|You can take it at 16.
How many academy boys at 9 become top players?|Fewer than 1 in 100|Half|All|So keep up your school work too.
Which skill do all sport jobs need?|Working well with people|Being tall|Sprinting|It always comes down to people.`),
p('Move for life','What will you still do at 60?','person-walking',`
is a sport for all ages|swimming, bowls, walking, tennis|Your body will thank you.
is good for a strong old age|lifting something, balancing on one leg, dancing|Start now, and never stop.`,`
sedentary = sitting too much
longevity = living for a long time
type 2 diabetes = an illness that being active can help to prevent
blood pressure = the push of blood on the walls of your arteries
habit = a thing that you do without thinking
social health = having friends and feeling part of a group
mental health = how your mind and feelings are`,`
What are the three parts of health?|Physical, mental and social|Run, jump, throw|Red, amber, green|Sport can help all three.
What does sitting all day do?|Raises the risk of heart disease|Makes you stronger|Nothing|Get up every half hour.
What do you do if you stop liking your sport?|Try another|Stop moving|Force it|There are over 100 to choose from.
How much should adults do each week?|150 minutes, plus some strength work|10 minutes|40 hours|That is about 20 minutes a day.
What is the best exercise?|The one that you will do|The hardest|The newest|Fun beats perfect.`),
p('Grand PE quiz','Fit body, kind heart, sharp mind.','trophy',`
is played with a racket|badminton, squash, tennis|Hold it like a handshake.
is played with a bat|cricket, rounders, table tennis|Watch the ball on to the bat.`,`
umpire = the official in cricket and tennis
relay = a race in teams with a baton
marathon = a race of 26.2 miles
offside = being ahead of the last defenders when the ball is played
captain = the leader of a team
personal best = your own best result
fair play = keeping to the rules and being kind`,`
How long is an Olympic pool?|50 metres|25 metres|100 metres|Many local pools are 25.
How many players are in a netball team?|7|11|5|Each has letters on a bib.
Who ran 100 m in 9.58 seconds?|Usain Bolt|Mo Farah|Jesse Owens|It was in Berlin in 2009.
How many rings are on the Olympic flag?|5|4|7|One for each part of the world.
What is the most important thing that you learned in PE?|I can get better at hard things|I must win|I hate rain|Take it with you.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].pe.days=1;
COURSE[11].re=[
/* ---- autumn term: Christianity, Islam and Judaism in depth ---- */
r('How to win marks in RE','Say it. Back it up. See the other side.','pencil',`
is a way to back up a point|a quote from a holy book, what a leader has said, a story of a real person|It turns an idea into an argument.
is a weak thing to say in RE|that is just stupid, everybody knows that|It has no reason in it.`,`
source of authority = a text or a person that believers trust
belief = something that a person holds to be true
practice = something that a person does because of a belief
influence = how a belief changes what someone does
contrast = to show how two views differ
denomination = one branch of a religion
statement = the sentence that you must agree or disagree with`,`
A 12-mark question gives a statement. How many sides do you need?|At least two, and then your view|One|None|Include what a religion would say.
What is better than: Christians believe?|Many Christians believe|All people think|Christians are|Not all of them agree.
What makes a 4-mark answer?|Two points, each explained|Four words|One long story|Point, and then because.
What is a contrast question asking for?|Two different views|Two the same|A drawing|For example, Catholic and Quaker worship.
Do you have to share your own faith in the exam?|No|Yes|Only if asked twice|You are marked on reasons, not on what you believe.`),
r('Christians: saved from what?','Sin breaks. Grace mends.','latin-cross',`
is a way that Christians say people are saved|by faith in Jesus, by the grace of God, by the work of the Holy Spirit|Most say that you need all of these.
is about the first sin|Adam and Eve, the fruit, the Garden of Eden|It is in the book of Genesis.`,`
salvation = being saved from sin
grace = God’s love that you do not earn
atonement = making things right between God and people
original sin = the idea that all people are born with a pull to do wrong
incarnation = God becoming human in Jesus
resurrection = rising from the dead
ascension = Jesus going up to heaven`,`
What does John 3:16 say that God gave?|His only Son|Ten laws|A garden|It is perhaps the best-known verse in the Bible.
What is celebrated on Easter Sunday?|Jesus rising from the dead|His birth|The Last Supper|Good Friday remembers his death.
What does incarnate mean?|In flesh|In heaven|In chains|The Word became flesh and lived among us.
What came 40 days after Easter?|The Ascension|Christmas|Lent|Pentecost comes 10 days after that.
How do some Christians read Genesis?|As a story with a deep truth, not a science book|As a map|As a joke|Others believe that each word is history.`),
r('Christians: worship today','Smoke and silence, or drums and dancing.','church',`
is part of a formal service|set prayers, a robe, the bread and wine|It follows a pattern. It is called liturgical worship.
is part of an informal service|a band, talking freely, clapping|It can change each week.`,`
liturgical = following a set pattern
Eucharist = sharing bread and wine to remember Jesus
baptism = being washed with water to join the Church
pilgrimage = a journey to a holy place
Lourdes = a town in France where many go to be healed
Iona = a quiet Scottish island where Christians go to pray
charismatic = open to gifts of the Spirit, such as healing`,`
How do Quakers worship?|Mostly in silence|With an organ|With incense|Anyone may speak if they feel moved to.
What do Catholics believe about the bread and wine?|They become the body and blood of Jesus|They are only food|They are magic|Others say that they are signs that help us to remember.
Why do Baptists baptise adults?|A person should choose for themselves|Babies cry|The pool is deep|Infant baptism is common in other churches.
What prayer did Jesus teach?|The Lord’s Prayer|The Shema|The Creed|It starts: Our Father.
What does Advent get ready for?|Christmas|Easter|Harvest|It is four weeks of waiting.`),
r('The Church at work','Faith with its sleeves rolled up.','pot-of-food',`
is a Christian charity|Christian Aid, CAFOD, Tearfund|They help people of any faith.
is a way that a local church helps|a food bank, street pastors, a toddler group|You do not have to believe to be welcome.`,`
Christian Aid = a charity that fights poverty round the world
street pastor = a volunteer who helps people out at night
Trussell Trust = the group that runs many food banks
mission = the call to spread the faith
evangelism = telling others the good news
reconciliation = making peace again
persecuted = treated cruelly because of a belief`,`
Which verse do food banks often quote?|I was hungry and you gave me food|Let there be light|Jesus wept|It is from Matthew 25.
What is Coventry Cathedral known for?|Peace and making friends again after war|The tallest tower|Bells|It was bombed in 1940. They made a cross from the nails.
Where in the world is Christianity growing fastest?|Africa|Europe|Antarctica|There are now more Christians there than in Europe.
What did Archbishop Desmond Tutu work for?|An end to apartheid, and then forgiveness|A crown|Gold|He led the Truth and Reconciliation Commission.
What do street pastors give out?|Flip-flops, water and a listening ear|Tickets|Fines|Flip-flops help those who cannot walk in heels any more.`),
r('Islam: God and the angels','One. No partner. Most merciful.','crescent-moon',`
is a name for God in Islam|the Merciful, the Just, the Creator|There are 99 names.
is an angel in Islam|Jibril, Mika’il, Israfil|They always obey God.`,`
Tawhid = the belief that God is one
shirk = saying that anything is equal to God
Jibril = the angel who brought the Qur’an to Muhammad
al-Qadr = the belief that God knows all that will happen
immanent = close and at work in the world
transcendent = beyond all that we can know
Surah = a chapter of the Qur’an`,`
Which short Surah says that God is one?|Surah 112|Surah 1|Surah 50|Say: He is God, the One.
Why are there no pictures of God in Islam?|Nothing is like God|It is too hard to draw|There is no paint|So mosques have writing and patterns.
How do people have free will if God knows all?|God knows, but you still choose|They do not|God does not care|Muslims think about this in more than one way.
Who writes down what each person does?|Two angels|A judge|Friends|Some say that they sit at your shoulders.
What does the Qur’an say God is closer to you than?|Your jugular vein|Your shoes|Your friends|It means that God is always near.`),
r('Islam: messengers and books','From Adam to Muhammad.','open-book',`
is a prophet in Islam|Ibrahim, Musa, Isa, Adam|They all brought the same message.
is a holy book named in Islam|the Torah, the Psalms, the Gospel, the Qur’an|Muslims believe that only the Qur’an is unchanged.`,`
Risalah = the belief that God sends messengers
rasul = a messenger who is given a holy book
Hadith = sayings of Muhammad
Sunnah = the way that Muhammad lived
Isa = the name for Jesus in Islam
Imamate = the Shi’a belief in chosen leaders after Muhammad
seal of the prophets = the last one`,`
What was Muhammad told to do in the cave?|Recite|Run|Sing|It was in 610, on Mount Hira.
What did Ibrahim show?|He would obey God in all things|He was rich|He loved ships|It is remembered at Eid al-Adha.
What do Muslims believe about Jesus?|He was a great prophet, not the Son of God|He never lived|He wrote the Qur’an|Maryam, his mother, has a Surah named after her.
How should you treat a Qur’an?|Wash first, and keep it up high|Put it on the floor|Write in it|Many people wrap it in cloth.
How long did it take for the Qur’an to be given?|About 23 years|One night|100 years|It came bit by bit.`),
r('Islam: living it','Pray, fast, give, go, speak.','mosque',`
is done on Hajj|walking round the Ka’bah, standing at Arafat, throwing stones at pillars|It happens in the last month of the Muslim year.
is done in Ramadan|fasting from dawn, reading the Qur’an, a meal called iftar|Muslims learn to feel for the poor.`,`
Shahadah = the words that say what a Muslim believes
Salah = prayer five times a day
Zakah = giving 2.5% of savings
Sawm = fasting
Khums = a 20% gift made by many Shi’a Muslims
Ten Obligatory Acts = the duties of Shi’a Islam
ummah = all Muslims as one family`,`
You save £4,000 for a year. How much is Zakah?|£100|£400|£40|2.5% of 4,000.
Who does not have to fast?|The sick, small children, women who are pregnant|The rich|Anyone who is bored|They can make it up later, or feed someone.
What do pilgrims wear on Hajj?|Simple white cloth, all the same|Gold|Their best suit|King or cleaner, all are equal.
What is remembered at Ashura?|For Shi’a, the death of Husayn at Karbala|The first Eid|A flood of milk|Sunni Muslims recall Musa crossing the sea.
What is the greater jihad?|The inner fight to be good|A war|A race|The lesser is a just fight in defence.`),
r('Judaism: God, Messiah, covenant','I will be your God.','star-of-david',`
is linked to Abraham|leaving home, a promise of land, circumcision|This was the first covenant.
is linked to Moses|the Ten Commandments, Mount Sinai, the escape from Egypt|This was the covenant with a whole people.`,`
covenant = a deal between God and people
Shekhinah = the presence of God on Earth
Messiah = the one who will bring peace
mitzvot = the 613 commands in the Torah
pikuach nefesh = saving a life comes before nearly all laws
Tenakh = the whole Jewish Bible
Talmud = the big book of rabbis’ debates`,`
What do most Jews believe about the Messiah?|He has not come yet|He was Jesus|He is a king in Rome|Some hope for a time of peace, not one person.
A person is ill on Shabbat. May you drive them to hospital?|Yes, saving life comes first|No|Only at night|That is pikuach nefesh.
Why do some Jews write G-d?|To respect the name|To save ink|It is a code|Then the name will never be thrown away.
How many of the mitzvot are in the Ten Commandments?|10 of the 613|All of them|None|Some are about people, and some are about God.
What does tikkun olam mean?|Mending the world|A happy new year|Old books|Many Jews see it as their job.`),
r('Judaism: home and synagogue','Two candles, two loaves.','candle',`
is seen on a Shabbat table|two candles, two plaited loaves, a cup of wine|It begins before sunset on Friday.
is found in a synagogue|the Ark, a light that never goes out, a raised platform|It is a place to pray, learn and meet.`,`
Shabbat = the day of rest
kosher = food that is allowed
trefah = food that is not allowed
Ark = the cupboard for the Torah scrolls
bimah = the platform where the Torah is read
minyan = the ten people needed for some prayers
Shema = the prayer that says God is one`,`
What two foods must not be mixed?|Meat and milk|Fish and rice|Bread and jam|Some homes have two sinks.
Who counts in a Reform minyan?|Women and men|Only men|Only rabbis|In Orthodox ones, it is ten men.
What is not done by Orthodox Jews on Shabbat?|Cooking, driving or using a phone|Eating|Singing|The time is for God, family and rest.
What is in a mezuzah?|A tiny scroll with the Shema|A key|A coin|It is on the door post.
What does a Bar or Bat Mitzvah mark?|Being old enough to keep the commands|Being married|Leaving home|13 for boys, and 12 or 13 for girls.`),
r('Judaism: days to remember','Bitter herbs, a ram’s horn, a fast.','scroll',`
is part of Pesach|flat bread, bitter herbs, the youngest child asks questions|It tells of the escape from Egypt.
is part of Yom Kippur|a 25-hour fast, wearing white, saying sorry|It is the holiest day of the year.`,`
Rosh Hashanah = the Jewish New Year
Yom Kippur = the Day of Atonement
Pesach = Passover
Seder = the special meal at Passover
shofar = a ram’s horn blown as a wake-up call
shiva = seven days of mourning at home
kaddish = a prayer said for the dead that praises God`,`
Why do they eat flat bread at Pesach?|There was no time for it to rise|It is cheaper|They like it|They left Egypt in a hurry.
What do you eat at Rosh Hashanah?|Apple and honey|Bitter herbs|Nothing|For a sweet new year.
What must you do before Yom Kippur?|Say sorry to those whom you have hurt|Buy a hat|Travel|God forgives sins against God, but people must forgive the rest.
What do mourners do in shiva?|Stay at home, and friends come to them|Go on a trip|Dance|Mirrors are covered.
What does Yom HaShoah remember?|The Holocaust|A harvest|A king|Six million Jews were murdered.`),
r('Whose holy land?','Three faiths, one small city.','desert',`
is a holy place in Jerusalem|the Western Wall, the Dome of the Rock, the Church of the Holy Sepulchre|You can walk between them in minutes.
is a holy city, but not Jerusalem|Makkah, Varanasi, Amritsar|People travel there from all over the world.`,`
Western Wall = the last part of the great Jewish temple
Dome of the Rock = the gold-topped Muslim shrine in Jerusalem
Holy Sepulchre = the church where many believe Jesus was buried
Zionism = the movement for a Jewish homeland
Night Journey = Muhammad’s trip to Jerusalem and up to heaven
sacred = holy
coexist = live side by side`,`
Which three faiths see Jerusalem as holy?|Judaism, Christianity and Islam|Hinduism, Sikhism, Buddhism|None|All three trace a line back to Abraham.
What do people leave in the Western Wall?|Prayers on bits of paper|Coins|Flowers only|They are gathered up and buried with care.
Is every Jew or Muslim to blame for a war there?|No, never|Yes|Some days|Blaming a whole faith is prejudice.
What is Neve Shalom?|A village where Jews and Arabs choose to live together|A wall|A song|Its school teaches in both languages.
How can you talk about a hard topic like this?|Listen, use facts, and think of the people|Shout|Pick a team|You can care about suffering on both sides.`),
r('Shared stories','The same names in many books.','books',`
is a person found in the Bible and in the Qur’an|Abraham, Moses, Mary|The stories are alike, but not the same.
is a rule found in most faiths|treat others as you want to be treated, do not kill, give to the poor|It is a good place to start a talk.`,`
Golden Rule = treat others as you want to be treated
monotheism = belief in one God
polytheism = belief in many gods
Abrahamic = tracing back to Abraham
myth = a story that carries a truth about life
parable = a short story with a lesson
interpret = to say what something means`,`
What does the Good Samaritan teach?|Your neighbour is anyone who needs you|Avoid that road|Be rich|He helped a man from a group that hated his own.
Who built the Ka’bah, for Muslims?|Ibrahim and his son|Musa|Isa|They prayed that it would be a place of peace.
Can a myth be true?|Yes, in what it says about life|Never|Only if it is long|True does not only mean that it happened.
What do flood stories in many lands have in common?|One family is warned and starts again|A dragon|A train|Noah, Nuh, Manu.
Which phrase begins many talks between faiths?|What do you mean by that?|You are wrong|My turn|Ask first.`),
r('Mock paper: beliefs','Words, reasons, quotes.','alarm-clock',`
is a key word in Christianity|Trinity, incarnation, grace|Learn one line on each.
is a key word in Islam|Tawhid, Risalah, Akhirah|Learn one line on each.
is a key word in Judaism|Shekhinah, mitzvot, kosher|Learn one line on each.`,`
Trinity = Father, Son and Holy Spirit as one God
Akhirah = life after death in Islam
omnipotent = all-powerful
omniscient = all-knowing
benevolent = all-loving
eternal = with no beginning or end
judgement = when God weighs up a life`,`
Give two beliefs about judgement. What does two tell you?|Do not write five|Write a page|Write none|Two short clear points.
Which quote fits love and forgiveness?|Father, forgive them|Let there be light|You shall not steal|Jesus said it on the cross.
You mix up two faiths. How can you stop that?|Make a colour for each one|Give up|Use one word for all|Then test yourself with cards.
What is a good way to learn quotes?|Pick short ones that fit many questions|Learn a whole book|Make them up|Love your neighbour as yourself works for lots.
What can you add to a fact to get the next mark?|And this means that...|A smiley|A date|Show how it changes a life.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Buddhism, Hinduism, Sikhi, philosophy and ethics ---- */
r('The Buddha: a prince walks out','Old, sick, dead, calm.','wheel-of-dharma',`
is one of the four sights|an old man, a sick man, a dead man, a holy man|They changed his life.
is part of the life of the Buddha|a palace, starving himself, sitting under a tree|He tried too much, and then too little.`,`
Siddhartha Gautama = the man who became the Buddha
Bodhi tree = the tree where he woke up to the truth
ascetic = a person who lives with almost nothing
Middle Way = a path between too much and too little
enlightenment = seeing things as they really are
Mara = the demon who tried to tempt him
Lumbini = the place in Nepal where he was born`,`
Where was the Buddha born?|Lumbini, in Nepal|Delhi|Beijing|You can visit the garden today.
Why did his father hide the world from him?|So that he would be king and not a holy man|He was shy|It was cold|It did not work.
What did he learn from starving?|It does not lead to truth|It is fun|He was strong|A girl gave him milk rice, and he ate.
What does the word Buddha mean?|The one who is awake|The fat one|The king|He is a teacher, not a god.
What did he do for the next 45 years?|He walked and taught|He ruled|He slept|He taught rich and poor.`),
r('Buddhist ideas: let go','Everything changes. Clinging hurts.','lotus',`
is a mark of life in Buddhism|all things change, there is suffering, there is no fixed self|These are the three marks of existence.
is a poison in Buddhism|greed, hatred, ignorance|They keep the wheel turning.`,`
dukkha = suffering, or never being fully happy
anicca = nothing lasts
anatta = no fixed self
nibbana = the end of greed, hatred and ignorance
karma = what you do on purpose shapes your future
metta = loving kindness
Five Precepts = five promises on how to live`,`
What is the cause of suffering, says the Buddha?|Craving|Bad luck|Other people|We want things to stay, and they do not.
Which is one of the Five Precepts?|Do not take what is not given|Pray five times|Eat no bread|They are promises, not commands.
What does the story of the chariot teach?|You are a set of parts that keep changing|Drive with care|Horses are wise|Is a chariot the wheels? The seat? The name?
What is a bodhisattva in Mahayana Buddhism?|One who stays to help all others wake up|A shrine|A monk’s bowl|The Dalai Lama is seen as one.
How can you practise metta?|Wish yourself, a friend, a stranger and an enemy well|Give a speech|Win|Start with: may I be happy.`),
r('Buddhist life: sit, chant, give','Breathe in. Breathe out.','lotus',`
is found in a Buddhist temple|a statue of the Buddha, a shrine, a place to sit still|Shoes stay outside.
is given at a shrine|a flower, a candle, incense|The flower fades, just as all things do.`,`
samatha = calm meditation, often on the breath
vipassana = insight meditation to see things as they are
stupa = a dome that holds holy remains
Wesak = the day of the Buddha’s birth and awakening
sangha = the community of monks, nuns and others
mantra = words that are chanted again and again
alms = food given to monks`,`
Why do people chant?|To calm and focus the mind|To make rain|To win|Some use beads to count.
What do monks own?|Robes, a bowl and little else|A house|A car|It keeps their minds free.
What does a flower at a shrine teach?|Nothing lasts|Buy more|Red is best|It is lovely, and it will wilt.
What is painted on the great stupa at Boudhanath in Nepal?|The eyes of the Buddha|A lion|A map|They look out in all four directions.
What do many people do at Wesak?|Light lanterns and do kind acts|Fight|Stay silent for a year|Some set birds free.`),
r('Hindu gods and stories','One truth, many faces.','diya-lamp',`
is one of the Trimurti|Brahma, Vishnu, Shiva|They make, keep and change the world.
is an avatar of Vishnu|Rama, Krishna, Narasimha|Vishnu comes down when the world needs help.`,`
Brahman = the one great spirit in all things
atman = the self or soul in each living being
Trimurti = Brahma, Vishnu and Shiva
avatar = a god come down to Earth
Tridevi = Saraswati, Lakshmi and Parvati
Bhagavad Gita = Krishna’s talk with Arjuna before a battle
Ramayana = the story of Rama and Sita`,`
Who took the head of an elephant?|Ganesha|Hanuman|Indra|People pray to him before they start something new.
Who helped Rama to find Sita?|Hanuman|Ravana|Ganesha|He leapt across the sea to Lanka.
What is Lakshmi the goddess of?|Wealth and good fortune|War|Rain only|Lamps are lit for her at Diwali.
What does Krishna tell Arjuna in the Gita?|Do your duty and do not cling to the result|Run away|Win at all costs|It is loved all over the world.
What does Pashupatinath in Kathmandu honour?|Shiva|Buddha|Vishnu only|It is one of the holiest Hindu temples.`),
r('Hindu life: duty and freedom','Four aims. Many paths.','folded-hands',`
is a path to freedom in Hinduism|love for a god, selfless work, knowledge, yoga|People choose what suits them.
is a Hindu festival|Holi, Navaratri, Raksha Bandhan|There is one almost every week somewhere.`,`
dharma = duty, or the right way to live
samsara = the wheel of birth, death and birth again
moksha = freedom from the wheel
puja = worship at home or in a temple
ahimsa = doing no harm
prasad = blessed food that is shared
varna = the four old groups in society`,`
What does a sister do at Raksha Bandhan?|Ties a thread on her brother’s wrist|Hides|Fasts for a month|He promises to care for her.
Who fought against the idea of untouchable people?|B. R. Ambedkar|Lord Curzon|Rama|He helped to write India’s constitution.
Why are many Hindus vegetarian?|Because of ahimsa|Meat is dear|It is cold|All living things have an atman.
Why bathe in the Ganges?|To wash away sins|To learn to swim|To get cool|Its goddess is called Ganga.
What happens at the Kumbh Mela?|Millions gather to bathe in holy rivers|A race|A market only|It can be seen from space.`),
r('Sikhi: the Gurus','Ten teachers and a book.','crown',`
is a Sikh Guru|Guru Nanak, Guru Arjan, Guru Gobind Singh|There were ten human Gurus.
is taught in Sikhi|there is one God, work hard and be honest, share what you have|These are for every day.`,`
Guru Granth Sahib = the holy book that is the living Guru
Waheguru = a Sikh name for God
Mool Mantar = the first words of the holy book
kirat karna = earning by honest work
vand chhakna = sharing with others
naam japna = keeping God’s name in mind
haumai = being full of yourself`,`
What did Guru Nanak say after three days in the river?|There is no Hindu, there is no Muslim|I am king|It was cold|God sees people, not labels.
Who built the Golden Temple?|Guru Arjan|Guru Nanak|Akbar|It has four doors, for people from every side.
Why was Guru Tegh Bahadur killed?|He stood up for Hindus to follow their own faith|He stole|He lost a war|He died for a religion that was not his.
Who came after the tenth Guru?|The holy book|An eleventh man|Nobody ruled|Sikhs bow to its words, not to paper.
What does haumai keep you from?|God|Money|Sleep|The cure is to serve others.`),
r('Sikhi: Khalsa and kitchen','All sit. All eat.','bread',`
is one of the five Ks|uncut hair, a comb, a steel band, a small sword|The last one is a special pair of shorts.
is done in a gurdwara|taking off your shoes, covering your head, eating a free meal|All are welcome.`,`
Khalsa = Sikhs who have been through the Amrit ceremony
langar = the free kitchen
sewa = service with no reward
gurdwara = the Sikh place of worship
kesh = uncut hair
Vaisakhi = the day that the Khalsa began in 1699
sangat = the community that meets together`,`
Why do all sit on the floor in langar?|To show that everyone is equal|There are no chairs|It is warm|An emperor once sat there too.
What do the names Singh and Kaur mean?|Lion and princess|Sun and moon|Brave and fast|They wiped out the names that showed caste.
How many meals does the Golden Temple serve each day?|About 50,000 or more|About 100|One|It is all done by volunteers.
What does Khalsa Aid do?|Helps after disasters all over the world|Sells kirpans|Runs trains|It began in 1999.
What does the kara, the steel band, stand for?|God has no beginning or end|Strength in a fight only|Marriage|It is a circle.`),
r('Is there a God? The big arguments','A watch needs a maker. Does a world?','watch',`
is an argument for God|the world looks designed, something must have started it, people have felt God near|Each has a reply.
is an argument against God|there is so much pain, science explains a lot, faiths disagree|Each has a reply too.`,`
design argument = the world is so ordered that someone must have planned it
first cause argument = something must have started everything
theist = a person who believes in God
atheist = a person who believes that there is no God
agnostic = a person who is not sure
Paley = the man who compared the world to a watch
Aquinas = the monk who wrote about a first cause`,`
What does Darwin’s idea do to the design argument?|It shows how order can come with no planner|It proves God|Nothing|Some believers say that God works through evolution.
What is the reply to: everything has a cause?|Then what caused God?|So there is none|I agree|Believers say that God has always been.
What is a miracle?|An event that seems to break the laws of nature|A surprise party|Good luck|Hume said that a mistake is always more likely.
What does fine tuning say?|If gravity were a bit different, we would not be here|Sing in key|Mend the TV|Others say that there may be many universes.
Can science prove that there is no God?|No, it is a different kind of question|Yes|It has|Science asks how. Faith asks why.`),
r('Visions, dreams and proof','I saw a light...','sparkles',`
is a famous vision|Saul on the road to Damascus, Bernadette at Lourdes, Joan of Arc and her voices|It changed the person’s life.
is a way to explain a vision without God|illness, a dream, wanting it to be true|How could you tell which it is?`,`
revelation = when God shows something to people
special revelation = a direct experience of God
general revelation = seeing God in nature or in a holy book
vision = seeing something holy
conversion = a big change to a new belief
numinous = the feeling of being near something huge and holy
sceptic = a person who doubts until there is proof`,`
What happened to Saul?|He became Paul and spread the faith he had attacked|He went blind for ever|He was king|A bright light, and a voice.
Which is general revelation?|A sunset that makes you think of God|A voice at night|An angel|It is open to all.
How could you test a claim of a miracle?|Look for other causes and witnesses|Vote|Believe it at once|The Catholic Church has doctors who check.
If a person’s life gets much better after a vision, what does it show?|That it was real to them|That it is a lie|Nothing at all|It is not proof, but it matters.
What did William James say about such moments?|They are hard to put into words|They are all lies|They last for years|He wrote about them in 1902.`),
r('How do we choose what is right?','Rules, results or love?','balance-scale',`
asks: what will happen if I do this?|utilitarianism, looking at results|The end matters most.
asks: what is my duty?|Kant’s rules, the Ten Commandments|Some things are always wrong.`,`
utilitarianism = do what brings the most happiness to the most people
absolute morality = some acts are always wrong
relative morality = it depends on the situation
situation ethics = do the most loving thing
conscience = the voice inside that tells right from wrong
dilemma = a choice with no easy answer
virtue = a good habit of character`,`
A train will hit five people. You can turn it so that it hits one. What is this called?|The trolley problem|The train game|A riddle|People do not agree, and that is the point.
Who said: never treat people only as a tool?|Immanuel Kant|Jeremy Bentham|Nero|You are always worth more than your use.
What is a problem with the greatest happiness?|The few can be hurt for the many|It is too sad|It is too slow|Would you do it to an innocent person?
What did Aristotle ask?|What would a good person do?|What is the law?|Who is watching?|You become brave by doing brave things.
Is an act wrong if nobody finds out?|Many would say yes|No|Only on camera|A ring that makes you invisible is a very old test of this.`),
r('Why do people suffer?','If God is good, why this?','cloud-with-rain',`
is moral evil|a murder, a lie, a war|People choose to do it.
is natural suffering|an earthquake, a disease, a drought|No one chose it.`,`
problem of evil = how can a good God allow pain
free will = being able to choose
theodicy = an answer to the problem of evil
Job = the man in the Bible who lost it all and kept asking
karma = the idea that actions come back to you
compassion = feeling with someone and wanting to help
lament = crying out to God`,`
What does the free will answer say?|Love must be chosen, so harm can be chosen too|Evil is fun|Pain is fake|It does not explain an earthquake so well.
What is Irenaeus’ idea?|We grow through hard times|Pain is a mistake|The devil won|Others ask: did it have to be so much?
How does a Buddhist start on this question?|Suffering is a fact, so how do we end it?|Who sent it?|It is a test|There is no maker God to blame.
What do many Christians say about Jesus and pain?|God knows what it is like from inside|He had none|He fled|They think of the cross.
What helps a friend who is suffering?|Being there|A clever answer|Saying cheer up|You do not have to explain it.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term: themes, people and next steps ---- */
r('Love, sex, marriage and law','Respect first.','two-hearts',`
is a purpose of marriage for many faiths|love that lasts, children, support in hard times|They say it in different words.
is a legal way to be a couple in the UK|marriage, a civil partnership|The law changed so that both are open to all couples.`,`
cohabitation = living together with no marriage
civil partnership = a legal bond like marriage
adultery = a married person having sex with someone else
annulment = when a church says that a marriage was never real
contraception = ways to stop a pregnancy
consent = a free and clear yes
arranged marriage = when families help to find a partner, and the couple say yes`,`
What is the difference between arranged and forced marriage?|Forced has no free yes, and it is a crime|None|Forced is older|You can get help on 999 or from a teacher.
Since when has the lowest age to marry in England been 18?|2023|1923|1066|It was 16 with a parent’s yes.
Which churches will marry two men or two women?|The Methodists and Quakers, for example|Every church|None|Others do not, or they offer a blessing.
What does the Catholic Church say about divorce?|Marriage is for life|It is a sacrament|It is a must|But it cares for those who have been hurt.
What matters in any relationship?|Respect, honesty and consent|Looks|Presents|If you feel afraid, tell someone.`),
r('Life and death choices','Doctors, families, laws.','stethoscope',`
is a reason some give for saying that life is holy|God made each person, only God should take life|This is called the sanctity of life.
is a reason some give for a person’s right to choose|it is their body, they are in great pain|This is about quality of life.`,`
sanctity of life = the belief that all life is holy
quality of life = how good a life is to live
hospice = a place that cares for dying people
palliative care = easing pain when an illness cannot be cured
organ donation = giving a part of your body to save someone
living will = a paper that says what care you want
opt-out = you are in unless you say no`,`
What did Dame Cicely Saunders start?|Modern hospices|A hospital for pets|The NHS|You matter because you are you.
How does organ donation work for adults in England?|You are a donor unless you say no|You must pay|It is banned|Your family will still be asked.
Which faith groups support organ donation?|Many in all the main faiths|None|Only one|Giving life is seen as a great gift. Some people still say no.
What should you do in an exam on this topic?|Show different views with care|Say who is stupid|Leave it|Someone in the room may have lived it.
What does palliative care aim for?|Comfort, dignity and time with loved ones|A quick end|A cure|It helps the family too.`),
r('Animals: do they have rights?','A pet, a pie, a test tube.','cow-face',`
is a use of animals that people argue about|testing drugs, factory farms, zoos, hunting|People weigh up need and harm.
is a teaching on animals from a faith|do no harm, people are stewards, slaughter must be quick|Faiths care about how we treat them.`,`
stewardship = looking after the world for God
dominion = having power over nature
factory farming = keeping many animals in small spaces
halal slaughter = killing an animal by Muslim rules
vegan = a person who uses nothing from animals
endangered = at risk of dying out
sentient = able to feel`,`
Who said: the question is not can they reason, but can they suffer?|Jeremy Bentham|Noah|Henry VIII|He was a founder of utilitarianism.
What is a point for testing on animals?|It has helped to make medicines that save lives|It is fun|It is free|In the UK, it is banned for make-up.
What does Jainism teach?|Harm no living thing|Eat all|Fear cats|Some Jain monks sweep the path as they walk.
What did St Francis call the animals?|His brothers and sisters|His food|His slaves|Pets are blessed in churches on his day.
What can you do if you eat meat but care?|Eat less, and choose better kept animals|Nothing|Shout|It is not all or nothing.`),
r('War and those who said no','Is it ever right to fight?','dove',`
is a rule for a just war|a good reason, the last choice, not hurting those who do not fight|Thomas Aquinas wrote about these.
is a way to make peace|talks, forgiveness, fair laws|Peace is more than no war.`,`
just war = a war that follows strict moral rules
pacifist = a person who believes that all war is wrong
conscientious objector = a person who will not fight because of beliefs
weapons of mass destruction = arms that kill huge numbers at once
holy war = a fight that people think God wants
civilian = a person who is not in the army
reconcile = become friends again`,`
Which Christian group is pacifist?|The Quakers|The Knights Templar|All of them|Many drove ambulances in both world wars.
Why do some say that nuclear arms can never be just?|They must kill civilians|They are too dear|They are old|Others say that they stop big wars from starting.
What did Desmond Doss do in the Second World War?|He saved about 75 men and never held a gun|He flew a plane|He led an army|He was a medic with a deep faith.
What does the Qur’an say about killing one innocent person?|It is as if you had killed all people|It is allowed|Nothing|And to save one is as if you had saved all.
What did the Bible book of Isaiah hope for?|Swords turned into ploughs|Bigger swords|New horses|There is a statue of it at the UN.`),
r('Crime, justice and second chances','Punish, protect or put right?','classical-building',`
is an aim of punishment|to put others off, to protect people, to help the person change|Judges weigh up all of these.
is a cause of crime|poverty, addiction, hate|To know the cause is not to excuse it.`,`
retribution = getting back at someone for a wrong
deterrence = putting people off
reformation = helping a person to change
restorative justice = a meeting between the one who did harm and the one who was hurt
corporal punishment = causing pain to punish
prison chaplain = a faith leader who works in a jail
mercy = being kinder than you have to be`,`
What does an eye for an eye really limit?|Pay back no more than was done|Nothing|Go further|It was meant to stop endless revenge.
What did Jesus say to the crowd with stones?|Let the one with no sin throw first|Go on|Aim well|They all went home.
What may restorative justice do?|Cut the chance of doing it again|Set all free|Cost more|Both people must agree to meet.
Which countries still use the death penalty?|Some, such as China, Iran and the USA|None|All|More than two thirds of countries have stopped.
Who forgave the men who killed his daughter at Enniskillen?|Gordon Wilson|Guy Fawkes|Oliver Cromwell|I bear no ill will, he said in 1987.`),
r('Rights, race and money','Born free and equal.','raised-fist',`
is a human right|to go to school, to a fair trial, to follow any faith|They belong to you because you are human.
is a cause of poverty|war, unfair trade, debt, low pay|Charity helps, but justice changes it.`,`
human rights = what every person should have
Universal Declaration = the UN’s list of rights from 1948
exploitation = using someone unfairly for gain
people trafficking = moving people by force or lies to use them
tithe = giving a tenth of what you earn
liberation theology = the idea that the Church must stand with the poor
social justice = a fair share for all`,`
Who said: I have a dream?|Martin Luther King|Nelson Mandela|Gandhi|He was a Baptist minister.
Which bishop in El Salvador was shot as he led a service?|Óscar Romero|Desmond Tutu|Justin Welby|He spoke up for the poor. He is now a saint.
What did Muhammad say in his last sermon?|No Arab is better than a non-Arab, except by being good|Fight on|Be rich|White has no edge over black, nor black over white.
What does the Bible say is a root of all kinds of evil?|The love of money|Money|Work|It is the love of it, not the thing.
What can one person do about modern slavery?|Ask how cheap things were made, and report worries|Nothing|Look away|There is a UK helpline.`),
r('People who lived it','Faith, or conscience, with feet.','glowing-star',`
is a person of faith who worked for others|Malala Yousafzai, Mother Teresa, Thich Nhat Hanh|What they believed shaped what they did.
is a quality that they shared|courage, patience, hope|You can build these too.`,`
Malala Yousafzai = the girl who spoke up for school and was shot for it
Thich Nhat Hanh = the monk who taught peace in Vietnam and to the world
Dietrich Bonhoeffer = the pastor who stood up to Hitler
Corrie ten Boom = the woman who hid Jews behind a wall
Bhagat Puran Singh = the Sikh who cared for the sick in Amritsar
Dorothy Day = the woman who fed the poor in New York
Rabbi Hugo Gryn = the Holocaust survivor who worked for friendship between faiths`,`
How old was Malala when she won the Nobel Peace Prize?|17|40|8|She is the youngest ever.
What did Bonhoeffer call grace that costs you nothing?|Cheap grace|Gold|Free will|He was hanged in 1945.
What did Corrie ten Boom find hard after the war?|Forgiving a guard who asked for it|Cooking|Dutch|She put out her hand, and the feeling came after.
What is engaged Buddhism?|Taking calm out into the world to help|Being married|Sitting only|Thich Nhat Hanh gave it that name.
Who lives like that near you?|Look: a carer, a teacher, a neighbour|No one|Only stars|Ask them why they do it.`),
r('Art, music and faith','What cannot be said can be sung.','violin',`
is art made for faith|an icon, a rangoli, a stained glass window, a prayer mat|It lifts the mind.
is music made for faith|a gospel song, a qawwali, a kirtan|It joins people together.`,`
icon = a holy picture used to help prayer
calligraphy = beautiful writing
mandala = a pattern that stands for the universe
gospel = lively Christian singing with African American roots
kirtan = the singing of holy songs by Sikhs and Hindus
qawwali = the singing of Sufi Muslims
symbol = a sign that stands for something bigger`,`
Why do Buddhist monks sweep away a sand mandala?|To show that nothing lasts|It is dirty|By mistake|It may have taken them weeks.
Why does Islamic art use patterns and words?|To point to God without a picture|They cannot draw|To save paint|The patterns could go on for ever.
Who wrote Amazing Grace?|A man who had been a slave trader|A pope|A pop star|John Newton later worked to end the trade.
How does an icon painter work?|With prayer, by old rules|As fast as they can|By phone|They say that they write an icon.
Can a person with no faith love such art?|Yes|No|Only in class|Awe is for everyone.`),
r('Humanists and other views','Good without God.','balloon',`
is something that many humanists believe|this life is the one we have, we can be kind without a god, use reason|They look to people, not to heaven.
is a non-religious ceremony|a humanist wedding, a naming day, a life celebration|People still need to mark big days.`,`
humanist = a person who finds meaning without a god
secular = not linked to a religion
spiritual = to do with deep feelings and meaning
empathy = feeling what someone else feels
reason = clear thinking
worldview = how a person sees life
nones = people who say they have no religion`,`
What share of people in England and Wales said no religion in 2021?|About 37%|About 5%|About 90%|Christian was 46%.
What sign do humanists use?|A happy human shape|A cross|A moon|It looks like a person with arms up.
What does a secular state do?|Takes no side between religions|Bans all faith|Has a king|France is one.
Where do humanists get their morals?|From empathy and reason|They have none|From the stars|Most of us use these as well.
What can a humanist and a believer do together?|Feed people, plant trees, talk|Nothing|Fight|They do it every day.`),
r('Talk across the gap','Disagree well.','handshake',`
helps people of many faiths to get on|eating together, working on one project, visiting each other|Friends are hard to hate.
harms trust between faiths|a rumour, a joke about beliefs, blaming a whole group|Stop it if you hear it.`,`
interfaith = between people of different faiths
dialogue = talk where both sides listen
pluralism = many beliefs living side by side
tolerance = letting others be different
respect = seeing the worth of someone
Inter Faith Week = a week in November when faiths meet
prejudice = judging before you know`,`
What is a good first question?|What does this mean to you?|Why are you so odd?|Who is right?|Ask about their life, not only the rules.
What do you do if you are offered food that you cannot eat?|Say thank you, and explain|Pull a face|Eat it anyway|Most hosts will understand.
Your friend is fasting. What can you do?|Ask how it is going, and do not wave your lunch|Tease|Buy crisps|Small kindness matters.
What if you really disagree?|Say so kindly, and listen|Shout|Never speak again|You can love a person and not share a belief.
What did people of all faiths do after the Grenfell fire?|Opened their doors with food and beds|Went home|Argued|Mosques, churches and a synagogue all helped.`),
r('What do you believe now?','Five years of questions.','thinking-face',`
is a big question|why am I here, what is a good life, what happens when I die|You may ask these all your life.
is a good way to think|read more than one side, change your mind if you must, talk to wise people|It is a strength, not a weakness.`,`
philosophy = the love of wisdom
ethics = the study of right and wrong
meaning = what makes life feel worth it
doubt = not being sure
wisdom = knowing how to live well
integrity = doing what you say you believe
wonder = the feeling that starts all thinking`,`
Who said: the unexamined life is not worth living?|Socrates|Elvis|Moses|He asked questions until they put him on trial.
Is it all right not to know?|Yes|No|Only if you are five|I do not know is an honest answer.
What can you study next?|Philosophy, ethics or theology at A level|Nothing|Only maths|It is good for law, medicine and care work.
What does doubt do for many believers?|It makes their faith deeper|It ends it|Nothing|Mother Teresa had years of it.
What will you do with your one wild life?|Only you can say|Ask a phone|Wait|Start small. Start today.`),
r('Grand RE quiz','Six faiths, one human race.','trophy',`
is a place of worship|a mandir, a mosque, a synagogue, a gurdwara|Each is a home for a community.
is a holy book|the Bible, the Qur’an, the Guru Granth Sahib|Each is treated with great care.`,`
mandir = a Hindu temple
imam = a leader of prayer in a mosque
rabbi = a Jewish teacher
vicar = a priest in the Church of England
granthi = the person who reads the Sikh holy book
monk = a man who gives his life to a faith
pilgrim = a person on a holy journey`,`
Which faith has the most followers in the world?|Christianity|Sikhism|Judaism|Islam is second.
What does Diwali mean?|A row of lights|A new moon|A sweet|Sikhs and Jains keep it as well.
Which city do Muslims face to pray?|Makkah|Madinah|Cairo|From the UK it is roughly south-east.
Who gave the Sermon on the Mount?|Jesus|Moses|Muhammad|Blessed are the peacemakers.
What is the best thing to take from RE?|I can understand someone who is not like me|I know it all|I was right|The world needs that.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].re.days=1;
}
