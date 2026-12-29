/* YEAR 10 MUSIC, PE AND RE (ages 14 to 15). 39 weeks each, one lesson a week.
   Music: theory, great works from Bach to Queen, composing and performing. PE: the GCSE theory course. RE: Christianity and Islam in depth, other faiths, and big moral questions.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',10), {wk:p,back:pb}=KIT.weeks('pe',10), {wk:r,back:rb}=KIT.weeks('re',10);
COURSE[10]=COURSE[10]||{};
COURSE[10].music=[
/* ---- autumn term: how music works, and famous works ---- */
m('GCSE music: three jobs','Perform, compose, listen.','headphone',`
is part of a performance mark|playing in time, playing with feeling, right notes|You do this with your voice or instrument.
is part of a composition mark|ideas that grow, a clear shape, parts that suit each instrument|You do this on paper or on a screen.`,`
appraising = listening and explaining what you hear
ensemble = playing with others
solo = playing alone, or with backing
brief = what you are asked to compose
score = music written down
stave = the five lines that notes sit on
set work = a piece that you study in depth`,`
What does an examiner want in a long listening answer?|A musical feature, and its effect|Your favourite bit|The singer’s name|The strings go up, so it feels hopeful.
How long should your performances be in all?|About 4 minutes or more|10 seconds|An hour|You need one solo and one in a group.
Is a hard piece played badly a good choice?|No, play what you can play well|Yes|Only on drums|Control counts for more.
What helps the most with listening?|A little every day|One night before|Nothing|Try one new song a day.
What should you do when you compose?|Save each version|Delete the old ones|Write it all in one go|Go back if you lose the magic.`),
m('Keys and the circle of fifths','Father Charles goes down and ends battle.','key',`
has sharps in the key|G major, D major, A major|Go clockwise round the circle.
has flats in the key|F major, B flat major, E flat major|Go the other way round the circle.`,`
key signature = the sharps or flats at the start
relative minor = the minor key with the same key signature
circle of fifths = a clock of all the keys
tonic = the home note
dominant = the fifth note of the scale
semitone = the smallest step on a piano
accidental = a sharp, flat or natural that is not in the key`,`
Which key has no sharps or flats?|C major|G major|F major|It is all white notes.
How many sharps has D major?|2|1|4|F sharp and C sharp.
What is the relative minor of C major?|A minor|C minor|E minor|Go down three semitones.
What is the dominant of G?|D|C|A|Count up five: G, A, B, C, D.
Which is the first sharp to appear?|F sharp|C sharp|B sharp|Father comes first.`),
m('Chords that go home','I, IV, V, vi.','musical-keyboard',`
is a major chord in C major|C, F, G|These are chords I, IV and V.
is a minor chord in C major|Dm, Em, Am|These are chords ii, iii and vi.`,`
triad = a chord of three notes
root = the note a chord is built on
inversion = a chord with another note at the bottom
seventh chord = a triad with one more third on top
broken chord = the notes of a chord one at a time
arpeggio = a chord spread out in order
diatonic = using only the notes of the key`,`
Which notes make the chord of G?|G, B, D|G, A, B|G, C, E|Play one, miss one.
Which notes make A minor?|A, C, E|A, C sharp, E|A, B, C|C sharp would make it major.
What is C with E at the bottom?|First inversion|Root position|Second inversion|With G at the bottom it is second.
Which four chords fill many pop songs in C?|C, G, Am, F|C, C, C, C|D, E, F, B|I, V, vi, IV.
What does G7 want to do?|Go to C|Go to sleep|Stay|The F in it falls to E.`),
m('Full stops in music','Perfect, plagal, imperfect, interrupted.','stop-sign',`
sounds finished|a perfect cadence, a plagal cadence|They end on chord I.
sounds unfinished|an imperfect cadence, an interrupted cadence|You wait for more.`,`
cadence = the two chords at the end of a phrase
perfect cadence = V to I
plagal cadence = IV to I, like Amen
imperfect cadence = anything to V
interrupted cadence = V to vi, a surprise
modulation = changing key
phrase = a musical sentence`,`
What is G to C in C major?|Perfect|Plagal|Imperfect|V to I.
What is F to C in C major?|Plagal|Perfect|Interrupted|IV to I. You hear it on Amen.
What is G to A minor in C major?|Interrupted|Perfect|Plagal|You thought that you were going home!
Where do pieces often modulate to?|The dominant or the relative minor|A random key|Nowhere|They are close friends on the circle.
How do you spot a change of key in a pop song?|The last chorus jumps up|It gets softer|The drums stop|It may go up a tone.`),
m('Who plays what, when','One line, or many.','yarn',`
is a thin texture|a solo voice, two lines in unison, a tune with nothing under it|You hear one line.
is a thick texture|a full choir in parts, an orchestra at full power|You hear many lines at once.`,`
monophonic = one tune alone
homophonic = a tune with chords
polyphonic = many tunes at once
heterophonic = the same tune played in different ways at once
imitation = one part copies another
antiphonal = two groups take turns
unison = all on the same notes`,`
What is Row, row, row your boat sung as a round?|Polyphonic|Monophonic|Homophonic|Each part is a tune.
What is a hymn like?|Homophonic|Polyphonic|Monophonic|All sing the same words at the same time.
What is a fugue?|A piece where one tune chases itself|A pop song|A dance|Bach wrote dozens of them.
What is a pedal note?|A long low note under moving chords|A foot on a drum|A mistake|It builds tension.
Where would you hear heterophonic music?|In a gamelan or some folk music|In a military band|In techno|Many play the tune, each with their own frills.`),
m('Bach: Brandenburg Concerto No. 5','A harpsichord steps out of the shadows.','violin',`
is played by the solo group in this piece|flute, violin, harpsichord|They are called the concertino.
is not in a Baroque orchestra|saxophone, electric bass, vibraphone|They had not been invented.`,`
concerto grosso = a concerto for a small group of soloists
concertino = the small group of soloists
ripieno = the bigger group
basso continuo = a bass line with chords filled in
gigue = a lively dance in 6/8
terraced dynamics = sudden steps from loud to soft
ornament = a trill or other small decoration`,`
When was it written?|About 1721|1921|1521|It was a gift for the Margrave of Brandenburg.
What was special about the harpsichord part?|It became a soloist|It was silent|It was sung|It has a huge solo in the first movement.
What key is it in?|D major|D minor|C major|It is bright and good for violins.
What is the texture of the third movement like?|A fugue with lots of imitation|One line|Chords only|The violin starts, and then the flute copies.
What did the Margrave do with the score?|Put it on a shelf|Played it daily|Burned it|It was found long after Bach had died.`),
m('Beethoven: the Pathétique','Thunder in the first chord.','high-voltage',`
is a part of sonata form|exposition, development, recapitulation, coda|It is like a story with a return home.
is a part of a pop song|verse, chorus, middle eight|It is built to be sung.`,`
sonata = a big piece for one or two players
exposition = where the main tunes are shown
development = where the tunes are broken up and moved about
recapitulation = where the tunes come back in the home key
coda = the tail at the end
grave = very slow and solemn
sforzando = a sudden strong accent`,`
What instrument is the Pathétique for?|Piano|Cello|Organ|It is a sonata from 1798 or 1799.
What key is it in?|C minor|C major|F major|It was his key for storms.
What is new about the slow opening?|It comes back later|It is very long|It is sung|You do not expect that.
What could the piano do that the harpsichord could not?|Play loud and soft by touch|Play fast|Play chords|Its full name is pianoforte: soft-loud.
What was happening to Beethoven at this time?|He was starting to go deaf|He was a child|He was a king|Can you hear his anger?`),
m('Purcell and the ground bass','The bass goes round. The singer floats.','repeat-button',`
is by Purcell|Music for a While, Dido’s Lament|He worked in London in the 1600s.
is by Handel|Messiah, Zadok the Priest, Water Music|He came to London a little later.`,`
ground bass = a bass line that repeats all through
melisma = many notes on one syllable
syllabic = one note for each syllable
word painting = music that acts out the words
countertenor = a very high male voice
dissonance = notes that clash
suspension = holding a note until it clashes, and then letting it fall`,`
How does Purcell paint the word drop?|Short falling notes, again and again|One long note|A drum|The snakes drop, drop, drop from her head.
What plays the bass line?|Harpsichord and bass viol|Bass guitar|Tuba|Together they are the continuo.
What does Dido do at the end of her lament?|She dies|She marries|She laughs|Remember me, but ah! forget my fate.
Which modern style has a repeating bass?|Dance and hip-hop|Hymns|Opera|It is not such an old trick.
What does a falling bass by semitones make us feel?|Sorrow|Joy|Hunger|Composers have used it for 400 years.`),
m('Queen: Killer Queen','She keeps Moët in a pretty cabinet.','crown',`
is used in Killer Queen|stacked voices, a slide on the guitar, finger clicks, panning|They built it up in the studio.
is typical of punk|three chords and a shout, one quick take|Queen were the other way round.`,`
multitracking = recording layer on layer
panning = moving a sound from left to right
overdub = add a new part on top
falsetto = a man’s voice in a very high range
flanger = an effect that makes a swoosh
glam rock = 1970s rock with glitter and drama
vaudeville = old variety theatre`,`
Who wrote Killer Queen?|Freddie Mercury|Brian May|Roger Taylor|He wrote the words before the tune, which was rare for him.
What year did it come out?|1974|1994|1964|It was their first world hit.
What is the beat like?|A swung 12/8|A straight 4/4 march|A waltz in 3/4|It has a lilt.
What did Brian May build with his dad?|His guitar, the Red Special|A studio|A drum|Part of it came from an old fireplace.
How many voices do you hear?|Up to 12 or more, by overdubbing|One|Two|There were just three singers.`),
m('John Williams: Star Wars','Brass, thunder and a perfect fourth.','flying-saucer',`
sounds like a hero|a leap of a fifth, loud brass, a march beat|It stands up tall.
sounds like danger|low cluster chords, a snarl of trombones, a sudden silence|You want to run.`,`
leitmotif = a tune for a person or an idea
fanfare = a short, bold tune for brass
diegetic = music that the people in the film can hear
quartal harmony = chords built from fourths
tremolo = a very fast repeat of one note
bitonality = two keys at the same time
underscore = music under the talking`,`
Who played the first Star Wars score?|The London Symphony Orchestra|A rock band|A choir|It was in 1977.
What does Luke’s tune use to sound bold?|Triplets and big leaps|Tiny steps|Drums only|It is full of fourths and fifths.
Which film idea did Williams borrow from Wagner?|The leitmotif|The electric guitar|The loop|Each hero has a tune.
Why does the start hit you?|Full orchestra, very loud, no warning|A slow fade in|One flute|The screen is black, and then bang!
What does the music do when the text has rolled away?|It thins to a quiet piccolo|It stops for good|It gets louder|Space is empty and huge.`),
m('Wicked: Defying Gravity','A song that lifts off.','broom',`
helps a singer to sound free|a big leap up, long notes, a key change|She breaks out.
helps a singer to sound unsure|short phrases, rests, soft notes that hardly move|She is thinking.`,`
recitative = singing that is close to talking
belt = to sing high notes with a powerful chest voice
rubato = pushing and pulling the beat
colla voce = the players follow the singer
vamp = a short bit that repeats until the singer is ready
libretto = the words of a show
pit band = the players under the stage`,`
Who wrote the music for Wicked?|Stephen Schwartz|Andrew Lloyd Webber|Lin-Manuel Miranda|It opened in 2003.
Who sings Defying Gravity?|Elphaba, with Glinda|Dorothy|The Wizard|It ends the first act.
Which famous song is hidden in the Unlimited tune?|Over the Rainbow|Let It Go|Yesterday|It has the same first seven notes, with a new rhythm.
How does the beat change after the free opening?|It becomes a driving rock beat|It stops|It becomes a waltz|You feel the engine start.
Why put this song at the end of Act 1?|We go to the break wanting more|To save time|No one likes it|It is a cliffhanger in song.`),
m('Afro Celt Sound System','Pipes, drums and a loop.','globe-showing-europe-africa',`
is from West Africa|the talking drum, the kora|You press the strings of the drum to bend its note.
is from Celtic music|the uilleann pipes, the bodhrán, the tin whistle|They are heard in Ireland.`,`
fusion = mixing two or more styles
kora = a West African harp with 21 strings
bodhrán = an Irish hand-held drum
uilleann pipes = Irish pipes worked with the elbow
drone = one long note held under a tune
loop = a short bit that repeats
sample = a piece of recorded sound used again`,`
What does Release have in it?|Loops, pipes, breakbeats and a guest singer|Only a harp|A brass band|It came out in 1999.
Which guest sings on Release?|Sinéad O’Connor|Adele|Björk|A member of the band had died, and it is about loss.
How is the texture built?|Layer by layer|All at once|It never changes|Listen for what comes in next.
Which language is in it as well as English?|Irish|Welsh|Dutch|It adds another colour.
What makes a good fusion?|Each style is treated with respect|One hides the other|It is loud|Know both before you mix.`),
m('Winter concert','Choose, run, polish.','christmas-tree',`
makes a rehearsal work|starting with the hard bar, a slow run, listening back|You fix one thing at a time.
wastes a rehearsal|always starting at the top, chatting, playing too loud to hear|You only learn the easy bit.`,`
rehearsal = a practice with others
set list = the order of the songs
sound check = trying out the levels before a show
cue = a sign to start
intonation = being in tune
monitor = a speaker that lets the players hear themselves
encore = one more song`,`
Which bar should you start with?|The one that goes wrong|The first|The last|Loop it slowly, five times.
What do you do if you make a mistake on stage?|Keep going|Stop and say sorry|Start again|Most people will never notice.
Where should the best song go?|At the end|In the middle|Nowhere|Start strong too.
Who gives the count?|One person whom all agree on|Everyone|No one|Count a full bar in the right speed.
How early should you be there?|In time to set up and breathe|Just as it starts|The next day|Late players are stressed players.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: samba, dictation, composing, chamber music ---- */
m('Esperanza Spalding: Samba Em Prelúdio','Two tunes that fit like hands.','guitar',`
is a feature of bossa nova|a soft voice, a gentle guitar, chords with extra notes|It came from Rio in the late 1950s.
is a feature of carnival samba|loud drums, whistles, a huge crowd|It is for dancing in the street.`,`
bossa nova = a cool, quiet kind of samba
extended chord = a chord with a 7th, 9th or more
acoustic bass guitar = a big hollow bass with frets
rubato = pushing and pulling the beat
counter-melody = a second tune that goes with the first
double stopping = playing two strings at once
improvised solo = a solo made up on the spot`,`
What does Esperanza Spalding do as she sings?|She plays the bass|She dances|She drums|It is very hard to do both!
What language is the song in?|Portuguese|Spanish|French|It is by Baden Powell and Vinícius de Moraes.
What happens near the end?|Two tunes are sung at the same time|It stops|A choir comes in|You have heard each one alone first.
How many players are there?|Very few: voice, bass, guitar|A big band|Forty|You can hear every breath.
What does the opening have?|Voice and bass, with free time|Drums|A shout|The beat comes later.`),
m('Write down what you hear','Up, down, step, leap.','memo',`
is a small interval|a 2nd, a 3rd|You can sing it with ease.
is a wide interval|a 7th, an octave, a 6th|It is a big jump.`,`
interval = the gap between two notes
dictation = writing down music that you hear
step = to the next note
leap = a jump over notes
octave = eight notes apart, with the same name
conjunct = moving by step
disjunct = moving by leaps`,`
Which tune starts with a perfect fourth?|Here Comes the Bride|Somewhere Over the Rainbow|Happy Birthday|Rainbow starts with an octave.
Which interval starts Twinkle, Twinkle, between the second and third notes?|A fifth|A third|An octave|C, C, G, G.
What do you do on the first hearing?|Listen for the shape|Write each note|Sleep|Then the rhythm, then the notes.
Which clue helps with the last note?|It is often the tonic|It is always loud|It is a drum|Tunes like to go home.
C up to A. What interval is it?|A sixth|A fifth|A seventh|C, D, E, F, G, A.`),
m('Start with a seed','Four notes are enough.','seedling',`
changes a motif in pitch|sequence, inversion, transposing it|The notes move.
changes a motif in time|augmentation, diminution, a new rhythm|The lengths move.`,`
motif = a tiny idea
sequence = the same idea, higher or lower
inversion of a tune = turning it upside down
retrograde = playing it backwards
augmentation = making the notes longer
diminution = making the notes shorter
fragmentation = using only a bit of it`,`
Which famous motif is short, short, short, long?|Beethoven’s Fifth|The Birdie Song|Yesterday|It is all over the first movement.
C D E is played as D E F. What is this?|A sequence|A retrograde|A drone|It moves up one step.
C D E is played as E D C. What is this?|A retrograde|A sequence|Augmentation|It goes backwards.
Notes of 1 beat are now 2 beats. What is this?|Augmentation|Diminution|Inversion|It sounds grand.
How much should repeat?|Enough to know it, with small changes|All of it, always|None|Same, same, different.`),
m('Bass and groove','Lock in with the kick drum.','drum',`
is a kind of bass line|walking, riff, pedal, slap|It drives the song.
is a drum in a kit|the snare, the hi-hat, the kick, the tom|It keeps the time.`,`
groove = how the parts sit together to make you move
riff = a short, catchy pattern
walking bass = a bass that steps along on each beat
ghost note = a note so soft that you feel it
fill = a drum pattern that leads to a new part
backbeat = the snare on beats 2 and 4
pocket = playing right in the feel`,`
Who should the bass player listen to the most?|The drummer|The singer|The crowd|The kick and the bass are one.
Where does walking bass come from?|Jazz and blues|Techno|Marches|It walks up and down the chord.
What note is safe for a bass on beat one?|The root of the chord|Any|None|Then add the fifth.
What does leaving a gap do?|Makes it funkier|Spoils it|Slows it|Space is part of the groove.
Which song has one of the best-known bass riffs?|Another One Bites the Dust|Let It Be|Hallelujah|It is by John Deacon.`),
m('Words that sing','Say it, tap it, then sing it.','microphone',`
is a rhyme|love and dove, rain and train|The ends sound the same.
is a half rhyme|time and mine, home and alone, face and safe|The ends are close.`,`
hook = the bit that you cannot forget
verse = tells more of the story each time
pre-chorus = builds up to the chorus
bridge = a new part near the end
prosody = making words and tune feel the same
half rhyme = words that nearly rhyme
topline = the tune and words over a track`,`
Where does the title go best?|In the chorus|In verse 2|Nowhere|So we can find it again.
What should verse 2 do?|Add something new|Say it all again|Be longer|Move the story on.
Why show a detail, not a feeling?|A cold cup of tea says more than I am sad|It is shorter|It rhymes|We see it.
Which syllable goes on the strong beat?|The one that you stress when you talk|The last|Any|Sing baNAna, not BAnana.
What if you have no words?|Hum nonsense first|Stop|Steal some|Yesterday began as scrambled eggs!`),
m('Orchestra: paint with sound','Who should have the tune?','trumpet',`
is in the woodwind family|flute, oboe, clarinet, bassoon|You blow across a hole or a reed.
is in the brass family|trumpet, trombone, French horn, tuba|You buzz your lips.
is in the string family|violin, viola, cello, double bass|You use a bow or pluck.`,`
orchestration = choosing who plays what
pizzicato = plucked
arco = with the bow
con sordino = with a mute
tutti = all together
transposing instrument = one that sounds a different note from the one it reads
range = from its lowest to its highest note`,`
Which has a double reed?|Oboe|Flute|Clarinet|The bassoon has one too.
A clarinet in B flat plays a written C. What do you hear?|B flat|C|D|It sounds a tone lower.
Which clef does the viola use most?|Alto|Bass|Treble|Middle C is on the middle line.
How do you make a tune warmer?|Double it with a cello an octave down|Use a triangle|Play it faster|Horns help as well.
What can go wrong with low, thick chords?|They sound muddy|They break|They rise|Spread them out at the bottom.`),
m('Four friends: the string quartet','A chat between equals.','violin',`
plays in a string quartet|two violins, a viola, a cello|There are four players.
does not play in a string quartet|a flute, a harp, a double bass|It is just strings, and just four.`,`
chamber music = music for a few players in a room
string quartet = two violins, viola and cello
piano trio = piano, violin and cello
quintet = five players
minuet and trio = a dance in three with a middle part
scherzo = a fast, playful movement
rondo = a form where the main tune keeps coming back`,`
Who is called the father of the string quartet?|Haydn|Bach|Elgar|He wrote 68 of them.
How do they start with no conductor?|A breath and a nod|A drum|A clock|Watch the first violin.
What form is A B A C A?|Rondo|Binary|Sonata|A keeps coming home.
What was chamber music for?|Friends at home|Big stadiums|War|Now it is in concert halls too.
Which quartet played inside four helicopters?|One by Stockhausen|One by Mozart|One by Haydn|It was in 1995!`),
m('The Romantic piano','A singing right hand.','musical-keyboard',`
is by Chopin|the Raindrop Prelude, the Minute Waltz, nocturnes|He was Polish, and lived in Paris.
is by Liszt|La Campanella, Liebestraum, Hungarian Rhapsodies|Fans fainted at his shows.`,`
nocturne = a dreamy night piece
cantabile = in a singing style
sustain pedal = lets the notes ring on
étude = a study that is hard to play
virtuoso = a player with amazing skill
chromatic = using all 12 notes
programme music = music that tells a story`,`
What does the Raindrop Prelude repeat all through?|One note, A flat or G sharp|A drum|A scale|It is like dripping rain.
Who was a great pianist and composer, and the wife of Robert?|Clara Schumann|Fanny Mendelssohn|Nadia Boulanger|She toured for 60 years.
What did better pianos allow?|Louder, longer and more notes|Only soft music|Fewer keys|Iron frames held tighter strings.
What does rubato mean here?|Stolen time|Red time|Rubbish|Rush a bit, then give it back.
Whose work was sometimes printed under her brother’s name?|Fanny Mendelssohn|Clara Wieck|Adele|Her family thought it was not proper for a woman.`),
m('Schubert: a story in a song','The horse gallops in the piano.','horse-face',`
is a person in The Erl King|a father, a sick boy, a ghostly king, a narrator|One singer plays them all.
is a sound in the piano part|galloping triplets, a rumbling bass, crashing chords|It is the night ride.`,`
Lied = a German art song
Lieder = more than one Lied
through-composed = new music for each verse
strophic = the same music for each verse
song cycle = a set of songs that tell a story
accompaniment = the part that supports the singer
tessitura = where most of the notes lie`,`
How many songs did Schubert write?|About 600|About 6|About 60|He died at 31.
How old was he when he wrote The Erl King?|18 or so|60|5|Goethe wrote the poem.
What happens at the end?|The boy is dead|They have tea|The king wins a race|The piano stops dead first.
How do we know who is speaking?|High for the boy, low for the father, sweet for the king|Hats|Bells|Listen to the keys too.
Which one is strophic?|A hymn|The Erl King|An opera scene|Every verse has the same tune.`),
m('Your composition: first full draft','Finish it badly. Then fix it.','pencil',`
gives a piece shape|a quiet middle, a build-up, the tune coming back, a clear end|We know where we are.
makes a piece feel lost|a new idea every bar, no rest, the same volume all through|We cannot follow it.`,`
draft = a first version
climax = the most exciting point
contrast = making something different
unity = making it feel like one piece
ternary form = A B A
binary form = A B
free composition = you choose what to write`,`
Where does the climax often come?|About two thirds of the way through|In bar 1|At the start of the end credits|Then come down.
You have 8 good bars. What next?|Change one thing and use them again|Write 100 new ones|Stop|Try a new key or instrument.
How do you check a part can be played?|Ask a player, or sing it|Hope|Look at it|Players need to breathe!
What must you hand in with it?|A score or notes on how it was made|A photo|A cake|Say what the brief was.
Who should hear your draft?|A friend with honest ears|No one|Only you|Ask: where did you get bored?`),
m('Sound in a room','Echo, buzz and hum.','studio-microphone',`
is a use of reverb|making a dry voice sound as if it is in a church|It adds space.
is a use of EQ|cutting a boomy bass, making a voice brighter|It changes the tone.
is a use of compression|making quiet words as clear as loud ones, making drums punchy|It evens out the volume.`,`
reverb = lots of tiny echoes that blend
delay = an echo you can count
EQ = turning some pitches up or down
compression = squeezing loud and soft together
gain = how strong the signal is at the start
clipping = ugly sound from too much level
dry signal = sound with no effects`,`
How far should you be from a mic to sing?|About a hand’s width|2 metres|Touching it|Use a pop shield.
What is clipping?|The sound is too loud and gets cut off|A haircut|A fade|Turn down the gain.
Which mic is best for a loud drum?|A dynamic mic|A condenser|A phone|It is tough.
Which part should be in the middle?|Voice, kick, bass|All guitars|Nothing|Put the rest at the sides.
What is a trick for clear mixes?|Turn things down, not up|Add more|Shout|Make room.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term: from Verdi to your own ears ---- */
m('A mighty choir','The day of wrath!','latin-cross',`
is a voice in a choir|soprano, alto, tenor, bass|They go from high to low.
is a part of a Requiem|Dies Irae, Sanctus, Lacrimosa|It is a mass for the dead.`,`
requiem = a mass for people who have died
a cappella = voices with no instruments
oratorio = a big Bible story, sung but not acted
anthem = a church song for a choir
chorale = a German hymn tune
SATB = the four parts of a choir
Latin = the old language of the Church`,`
Whose Dies Irae has a giant bass drum?|Verdi’s|Mozart’s|Fauré’s|It nearly blows the roof off.
Which work has the Hallelujah chorus?|Messiah|The Creation|Elijah|Handel wrote it in 24 days.
Who died before he finished his Requiem?|Mozart|Verdi|Handel|His pupil Süssmayr filled the gaps.
Which Requiem uses poems from World War I?|Britten’s|Verdi’s|Mozart’s|He used the poems of Wilfred Owen.
Why does singing in a group feel so good?|You breathe and beat together|It is loud|It is free|Heartbeats can even line up.`),
m('Debussy: mist and moonlight','No edges, only colour.','full-moon',`
is by Debussy|Clair de Lune, La Mer, The Girl with the Flaxen Hair|He loved soft, blurred sound.
is by Holst|Mars, Jupiter, Venus|They are from The Planets.`,`
Impressionism in music = sound that hints at a scene
whole-tone scale = a scale with only whole steps
parallel chords = chords that all move the same way
una corda = the soft pedal
gamelan = the Javanese bronze orchestra that he heard in Paris
prelude = a short piece that sets a mood
ambiguous = with more than one meaning`,`
What does Clair de Lune mean?|Moonlight|Clear air|Light bulb|It is from a poem by Verlaine.
What did Debussy hear in Paris in 1889?|A gamelan from Java|Jazz|Rock|It opened his ears.
What does a whole-tone scale sound like?|A dream|A march|A joke|There is no home note.
Which other French composer wrote Boléro?|Ravel|Satie|Bizet|One tune, one drum, one huge crescendo.
What did Debussy say music is, in effect?|The space between the notes|The loudest note|Maths|Silence matters.`),
m('Stravinsky: The Rite of Spring','They shouted. Some fought.','volcano',`
is true of The Rite of Spring|stamping chords, beats that jump about, a very high bassoon|It was like nothing before it.
is true of Swan Lake|smooth strings, a sweet oboe tune, white dresses|It is by Tchaikovsky.`,`
ballet = a story told with dance
primitivism = art that tries to sound ancient and raw
irregular metre = when the number of beats keeps changing
bitonal = in two keys at once
ostinato = a pattern that goes on and on
premiere = the first show
choreographer = the person who makes the dance`,`
When was the first night in Paris?|29 May 1913|1 January 2000|4 July 1776|The noise from the crowd drowned the band.
What does the bassoon do at the start?|Plays very, very high|Plays very low|Drops out|People asked what it was!
Whose dance was it?|Nijinsky’s|Fonteyn’s|Petipa’s|The dancers stamped with their feet turned in.
What is the story?|A girl dances herself to death to bring the spring|A nut turns into a prince|A swan is sad|It is set in ancient Russia.
Which cartoon film used it for dinosaurs?|Fantasia|Shrek|Up|It was in 1940.`),
m('American voices: Copland and Gershwin','Wide skies, busy streets.','statue-of-liberty',`
sounds like open land|bare fifths, slow chords, a lone trumpet|Copland loved it.
sounds like a big city|jazz chords, a clarinet slide, car horns|Gershwin loved it.`,`
open fifth = a chord with no third, so not major or minor
Americana = things that feel very American
glissando = a slide from note to note
hoedown = a lively barn dance
blue note = a slightly flat note from the blues
rhapsody = a free piece in many moods
folk song = an old song of the people`,`
Which Copland work has the song Simple Gifts?|Appalachian Spring|Rodeo|Billy the Kid|It is a Shaker tune.
How does Rhapsody in Blue begin?|A clarinet slides up|A drum roll|A choir|It was a joke in rehearsal, and Gershwin kept it.
Who first wrote a symphony by a Black American woman that a top US orchestra played?|Florence Price|Nina Simone|Ella Fitzgerald|It was in Chicago in 1933.
Which opera has the song Summertime?|Porgy and Bess|Carmen|Tosca|It is one of the most covered songs of all.
What gives Copland his wide sound?|Big gaps between the notes|Lots of notes|Fast drums|It is like looking at the horizon.`),
m('Electric! The guitar','Bend it, tap it, make it cry.','guitar',`
is a guitar technique|a bend, a hammer-on, palm muting, tapping|You do it with your hands.
is a guitar effect|distortion, wah-wah, chorus, a delay pedal|You do it with a box or an amp.`,`
power chord = just the root and the fifth
distortion = a rough, fuzzy sound
feedback = the howl when a guitar hears its own amp
riff = a short, catchy pattern
fret = a metal bar on the neck
pickup = a magnet that hears the strings
tab = guitar music with numbers for the frets`,`
Who played The Star-Spangled Banner with bombs in the sound?|Jimi Hendrix|Elvis|Bob Dylan|It was at Woodstock in 1969.
Who played electric guitar in church in the 1930s and shaped rock?|Sister Rosetta Tharpe|Chuck Berry|Joan Jett|She is called the godmother of rock and roll.
What does a 0 mean in tab?|Play the open string|Stop|Silence|No finger is needed.
Why is a power chord good with distortion?|It has few notes, so it stays clear|It is loud|It is sad|It is not major or minor.
What does a capo do?|Raises all the strings at once|Cuts them|Tunes a drum|You can use the same shapes in a new key.`),
m('Paul Simon: Graceland','Joy, and a hard question.','airplane',`
is a South African sound in Graceland|the harmonies of Ladysmith Black Mambazo, township guitar, a sliding bass|He met the players in Johannesburg.
is from the USA in Graceland|zydeco accordion, Elvis’s house, Paul Simon’s own words|He took it home and mixed it.`,`
isicathamiya = soft Zulu singing in harmony for men
mbaqanga = upbeat dance music from South Africa’s townships
fretless bass = a bass that can slide smoothly
call and response = one sings, and the others answer
cultural boycott = refusing to play in a country because of its laws
apartheid = the cruel law that kept races apart
cultural appropriation = taking from a culture without respect`,`
When did Graceland come out?|1986|1966|2006|It won the Grammy for album of the year.
Why were some people angry?|He broke the boycott of South Africa|It was too long|He could not sing|Others said that it gave Black players a world stage.
Who sings with him on Diamonds on the Soles of Her Shoes?|Ladysmith Black Mambazo|The Beatles|Queen|They begin with no instruments.
What did the bass player Bakithi Kumalo play in You Can Call Me Al?|A solo that was then run backwards|A drum|Nothing|The second half is the first half in reverse.
What is a fair way to share music?|Ask, credit, pay|Take it|Hide it|Who gets the money?`),
m('Songs on stage: what is it for?','Never sing unless you must.','performing-arts',`
moves the story on|a character makes a choice in the song, a secret comes out|Things are not the same after it.
shows us who someone is|an I want song, a villain’s song|We learn what they dream of.`,`
I want song = a song about a dream, near the start
eleven o’clock number = a huge song near the end
reprise = a song that comes back
underscoring = music under the talking
ensemble number = a song for the whole cast
jukebox musical = a show made from hit songs
opening number = the song that sets up the world`,`
Which one is an I want song?|My Shot|The Circle of Life|One Day More|Hamilton is not throwing away his shot.
Which show is a jukebox musical?|Mamma Mia!|Matilda|Les Misérables|All of the songs are by Abba.
Who wrote the songs for Matilda?|Tim Minchin|Tim Rice|Elton John|When I grow up...
What do all the cast sing before the break in Les Misérables?|One Day More|On My Own|Stars|Many tunes fit together at once.
What does a key change do in a big number?|Lifts it|Ends it|Hides it|The heart jumps too.`),
m('Your solo','Ten slow minutes beat one fast hour.','studio-microphone',`
is good practice|a slow metronome, one hard bar at a time, recording yourself|You hear what is true.
is poor practice|always full speed, only the easy part, phone in hand|You learn your mistakes.`,`
metronome = a machine that ticks the beat
technique = how you move to play
expression = the feeling you put in
accuracy = right notes at the right time
stamina = how long you can keep going
sight-read = play music that you have not seen before
fluency = playing with no stops`,`
How do you raise the speed?|A tiny step when it is perfect three times|All at once|Never|Go up by about 5 clicks.
What does the last mark often go for?|Style and feeling|Speed|Clothes|The notes alone are not enough.
What should a singer do first?|Warm up gently|Shout|Drink ice|Hum, slide, then sing.
What helps with shaking hands?|Slow breathing out|Coffee|Holding your breath|Let the air out for longer than you take it in.
How do you choose your piece?|It shows what you do well|It is the hardest|It is the shortest|Play to your strengths.`),
m('Make a track','Loop, layer, drop.','control-knobs',`
is a part of a dance track|the intro, the build, the drop, the breakdown|It plays with the energy.
is a tool in music software|a piano roll, a mixer, an audio clip, automation|It is on the screen.`,`
DAW = the software where you make music
MIDI = notes sent as data, not sound
automation = making a knob move by itself
quantise = snap notes to the beat
synth = a machine that makes sound from waves
sidechain = the kick drum pushes down the other sounds
mastering = the last polish for the whole track`,`
What does BPM mean?|Beats per minute|Bass per music|Big party mix|House is about 120 to 128.
What builds up before a drop?|A rising sound and faster drums|Silence all through|A slow fade|Then a tiny gap...
What happens if you quantise too much?|It sounds like a robot|It gets louder|It stops|Leave a bit of human feel.
How long is a phrase in dance music, most of the time?|8 or 16 bars|3 bars|1 beat|Change something each time.
Whose loops can you use?|Ones that you made, or that are free to use|Anyone’s|None|Check the licence.`),
m('Music you have never heard','Do not panic. Tick the list.','ear',`
tells you that it is Baroque|a harpsichord, running notes, terraced dynamics|It is from about 1600 to 1750.
tells you that it is Romantic|a huge orchestra, big swells, rich chords|It is from the 1800s.
tells you that it is Minimalist|tiny patterns that repeat, slow change, a steady pulse|It is from the 1960s on.`,`
unfamiliar = new to you
style = the way of a time or place
period = a block of years in music
feature = something you can hear and name
compare = say how two things are the same and different
instrumentation = which instruments there are
evidence = what proves your point`,`
What do you write on the first hearing?|Instruments, speed, mood|A full essay|Your name|Then go deeper.
A harpsichord is heard. Which period?|Baroque|Romantic|Modern pop|Handel, Bach, Vivaldi.
How do you compare two pieces?|Both use strings, but the first is slower|One is nice|Two lists|Say it in one sentence.
Which one is a musical word?|Syncopated|Catchy|Nice|Swap plain words for exact ones.
You are not sure. What do you do?|Make your best guess and give a reason|Leave it blank|Draw|A gap scores nothing.`),
m('Music that changed the world','Can a song stop a war?','raised-fist',`
was a song for change|We Shall Overcome, Free Nelson Mandela, Strange Fruit|It was sung for justice.
was a charity song|Do They Know It’s Christmas?, We Are the World|It raised money for people in need.`,`
anthem = a song that unites people
protest = speaking out against something wrong
charity single = a song sold to help others
censor = to ban words or songs
movement = many people who want the same change
legacy = what is left behind
solidarity = standing together`,`
Where did people sing their way to freedom from 1987 to 1991?|Estonia|France|Brazil|It is called the Singing Revolution.
How many watched Live Aid in 1985, about?|Over 1 billion|1,000|1 million|Queen’s 21 minutes are still talked about.
Who sang Strange Fruit in 1939?|Billie Holiday|Aretha Franklin|Tina Turner|It is about the murder of Black people.
What do football fans sing in Liverpool?|You’ll Never Walk Alone|Sweet Caroline|Delilah|It is from a musical, Carousel.
Why do rulers sometimes ban songs?|Songs spread ideas fast|They are too loud|They cost money|You cannot lock up a tune.`),
m('Big music quiz','Ready for Year 11?','trophy',`
means getting faster|accelerando, stringendo|The beat speeds up.
means getting slower|rallentando, ritardando|The beat slows down.`,`
da capo = go back to the beginning
fermata = hold the note as long as you like
allegro = fast
andante = at a walking speed
legato = smooth
staccato = short
moderato = at a medium speed`,`
What is the range of dynamics from soft to loud?|pp, p, mp, mf, f, ff|ff, f, p, pp, m|a, b, c, d|p is for piano, which is soft.
How many semitones are in an octave?|12|8|7|Count the black notes too.
Which one is a Classical composer?|Haydn|Bach|Debussy|1750 to about 1820.
What is a chord of C, E flat, G?|C minor|C major|C diminished|The E is lowered.
What does the brief for Year 11 come from?|The exam board|Your mum|A DJ|There is one brief piece and one free piece.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].music.days=1;
COURSE[10].pe=[
/* ---- autumn term: the body ---- */
p('Your skeleton','206 bones and five jobs.','bone',`
is a long bone|the femur, the humerus, the tibia|They help you to move.
is a flat bone|the cranium, the ribs, the scapula|They protect.
is a short bone|the carpals, the tarsals|They let you make small, exact moves.`,`
femur = the thigh bone
humerus = the upper arm bone
cranium = the skull that guards the brain
vertebrae = the bones of the back
patella = the kneecap
clavicle = the collar bone
marrow = the part of a bone that makes blood cells`,`
What does the rib cage protect?|The heart and lungs|The brain|The kidneys only|It can still move as you breathe.
Where are blood cells made?|In bone marrow|In the heart|In the skin|Mostly in the hips, chest and long bones.
Which bone runs next to the tibia?|The fibula|The ulna|The femur|It is the thin one on the outside.
How many bones has an adult?|206|106|300|Babies have about 300, and some join up.
What do bones store?|Calcium|Sugar|Air|So eat your greens and drink your milk.`),
p('Joints and movement','Bend, straighten, out, in, round.','leg',`
is a hinge joint|the elbow, the knee|It bends one way.
is a ball and socket joint|the shoulder, the hip|It can move in all ways.`,`
flexion = bending a joint
extension = straightening a joint
abduction = moving away from the middle of the body
adduction = moving in to the middle of the body
rotation = turning round
plantar flexion = pointing the toes
dorsiflexion = pulling the toes up`,`
What happens at the elbow in a biceps curl on the way up?|Flexion|Extension|Rotation|It bends.
What do your legs do in the out part of a star jump?|Abduct|Adduct|Flex|They are taken away, like abduct.
Which move does a sprinter’s ankle make to push off?|Plantar flexion|Dorsiflexion|Rotation|Point your toes.
What movement is a bowler’s arm in cricket?|Circumduction|Flexion|Adduction|It goes right round in a circle.
Which joint lets you turn your head?|A pivot joint|A hinge joint|A ball joint|It is at the top of your neck.`),
p('Inside a joint','Oil, rope and padding.','gear',`
joins or cushions a joint|a ligament, cartilage, synovial fluid|It keeps bones together or stops them rubbing.
joins muscle to bone|a tendon, the Achilles|It pulls the bone.`,`
ligament = a tough band that joins bone to bone
tendon = a strong cord that joins muscle to bone
cartilage = the smooth cover on the end of a bone
synovial fluid = the oil of a joint
synovial membrane = the part that makes the oil
joint capsule = the bag round a joint
bursa = a tiny cushion of fluid`,`
You turn your knee and hear a pop. What may be torn?|A ligament|A bone|A nail|The ACL is a common one in football.
What does warming up do to the fluid?|Makes more of it, and makes it thinner|Dries it|Freezes it|Joints move more smoothly.
Which one is the Achilles?|A tendon|A ligament|A bone|It joins your calf to your heel.
What stops the bones grinding?|Cartilage|Skin|Blood|It has no blood supply, so it heals slowly.
What do you call a bone that has come out of its joint?|Dislocated|Fractured|Sprained|Do not try to put it back.`),
p('Muscles that matter','Know the name, the place and the job.','flexed-biceps',`
is in the leg|quadriceps, hamstrings, gastrocnemius|You run and jump with them.
is in the upper body|deltoid, pectorals, latissimus dorsi, trapezius|You push, pull and lift with them.`,`
quadriceps = the front of the thigh, which straightens the knee
hamstrings = the back of the thigh, which bends the knee
gastrocnemius = the calf, which points the toes
deltoid = the top of the shoulder
gluteus maximus = the biggest muscle, in your bottom
triceps = the back of the upper arm
abdominals = the front of your belly`,`
Which muscles work in a press-up?|Pectorals, triceps, deltoids|Hamstrings|Calves|You push the floor away.
Which muscle pulls you up on a bar?|Latissimus dorsi|Quadriceps|Triceps|The lats are the wings of your back.
Which kind of muscle is the heart made of?|Cardiac|Voluntary|Smooth|It never tires.
What works when you kick a ball?|Quadriceps|Hamstrings|Biceps|They straighten the knee fast.
Which one is not under your control?|Muscle in the gut|The biceps|The calf|It is called involuntary.`),
p('Pairs and fibres','One pulls, one lets go.','person-lifting-weights',`
suits a sprinter|fast-twitch fibres, huge power, tires in seconds|They are type IIx.
suits a marathon runner|slow-twitch fibres, lots of blood, keeps going for hours|They are type I.`,`
agonist = the muscle that does the work
antagonist = the muscle that relaxes
antagonistic pair = two muscles that take turns
isometric = working with no movement
concentric = working as it shortens
eccentric = working as it gets longer
fast-twitch = fibres with lots of power that tire quickly`,`
Which one is the antagonist when you straighten the knee?|Hamstrings|Quadriceps|Calf|The quads do the pulling.
What kind of work is a plank?|Isometric|Concentric|Eccentric|Nothing moves.
You lower a weight slowly. What does the biceps do?|Works eccentrically|Rests|Works isometrically|It brakes the fall. This makes you sore!
Can muscles push?|No, they only pull|Yes|Only big ones|That is why they come in pairs.
Which fibres does a 400 m runner need?|Type IIa, a mix of both|Only type I|None|Fast, but they last a bit longer.`),
p('The heart in action','Right to the lungs, left to the body.','anatomical-heart',`
carries blood away from the heart|the aorta, the pulmonary artery|A is for away.
carries blood to the heart|the vena cava, the pulmonary vein|Veins bring it in.`,`
heart rate = beats in a minute
stroke volume = how much blood leaves the heart in one beat
cardiac output = heart rate times stroke volume
diastole = when the heart fills up
systole = when the heart squeezes
capillary = a tiny vessel where gases swap
vascular shunting = sending blood to where it is needed`,`
Heart rate 70, stroke volume 80 ml. What is the cardiac output?|5,600 ml a minute|150 ml|5.6 ml|70 × 80.
What is a rough way to find your maximum heart rate?|220 − your age|100 + your age|Your age × 10|At 15 it is about 205.
Where does the blood go in hard exercise?|To the muscles, away from the gut|To the gut|To the hair|So do not eat just before.
Why do fit people have a low resting heart rate?|Each beat pumps more|Their blood is thin|They sleep|It is called bradycardia.
Which side has thicker walls?|The left|The right|They are the same|It pumps all the way to your toes.`),
p('Breathe','In, swap, out.','lungs',`
happens when you breathe in|the diaphragm goes flat, the ribs lift up and out, the pressure in the lungs drops|Air rushes in.
happens when you breathe out|the diaphragm goes up into a dome, the ribs drop, the pressure in the lungs goes up|Air is pushed out.`,`
alveoli = tiny air bags in the lungs
tidal volume = the air in one normal breath
vital capacity = the most you can breathe out after a full breath in
residual volume = air that always stays in the lungs
gaseous exchange = oxygen in, carbon dioxide out
diaphragm = the sheet of muscle under the lungs
haemoglobin = the red stuff that carries oxygen`,`
What happens to tidal volume when you run?|It goes up|It goes down|Nothing|You breathe deeper as well as faster.
Why are alveoli good at their job?|Thin walls, huge area, lots of blood|They are thick|They are dry|Spread out, they would cover half a tennis court or more.
Which way does oxygen move in the lungs?|From air to blood|From blood to air|Neither|It goes from high to low.
What is the path of air?|Nose, trachea, bronchi, bronchioles, alveoli|Nose, bronchi, trachea, alveoli|Mouth, gut, lungs|It gets narrower all the way.
What graph shows breathing?|A spirometer trace|A pie chart|A bar chart|Tall waves mean deep breaths.`),
p('With oxygen, without oxygen','Long and steady, or short and wild.','person-running',`
is mostly aerobic|a marathon, a long bike ride, a 10 km swim|You can talk as you go.
is mostly anaerobic|a 100 m sprint, a shot put, a tennis serve|It is over in seconds.`,`
aerobic = with oxygen
anaerobic = without oxygen
lactic acid = what builds up in hard work
EPOC = the extra oxygen you use after exercise
intensity = how hard you work
duration = how long you work
fatigue = being too tired to go on`,`
What does glucose + oxygen give?|Energy, water and carbon dioxide|Lactic acid|Salt|This is aerobic respiration.
What does glucose without oxygen give?|Energy and lactic acid|Water|Oxygen|Your legs burn.
Why do you breathe hard after a sprint?|To clear lactic acid and refill oxygen|To cool the floor|To show off|This is EPOC.
Is football aerobic or anaerobic?|Both|Only aerobic|Only anaerobic|You jog for a long time, with sprints.
Which fuel lasts the longest?|Fat|Sugar|Protein|But it needs lots of oxygen.`),
p('What training does to you','Now, tomorrow, next year.','calendar',`
happens at once when you exercise|you sweat, your heart beats faster, your face goes red|These are immediate effects.
happens over months of training|a bigger heart, stronger bones, denser capillaries|These are long-term effects.
happens a day or two later|sore muscles, tiredness, feeling stiff|These are short-term effects.`,`
hypertrophy = growth of a muscle
bradycardia = a slow resting heart rate, under 60
DOMS = sore muscles a day or two later
capillarisation = growing more tiny blood vessels
adaptation = how the body changes to cope
recovery = the time to rest and rebuild
reversibility = you lose it if you stop`,`
What helps with DOMS?|A cool-down, sleep and light moves|More heavy weights|No water|Protein helps to repair.
What makes bones stronger?|Weight-bearing sport, such as running|Floating|Sitting|Astronauts lose bone in space.
Why does your face go red?|Blood comes to the skin to lose heat|You are shy|It is paint|This is vasodilation.
How long does it take to see real change?|About 6 to 8 weeks|1 day|10 years|Keep a diary.
What happens to stroke volume with training?|It gets bigger|It gets smaller|It stops|The heart is a muscle too.`),
p('Levers in the body','Your arm is a crane.','wrench',`
is a first-class lever in the body|the neck when you nod|The fulcrum is in the middle.
is a second-class lever in the body|the ankle when you stand on tiptoe|The load is in the middle.
is a third-class lever in the body|the elbow in a biceps curl, the knee when you kick|The effort is in the middle.`,`
lever = a bar that turns on a point
fulcrum = the point, such as a joint
effort = the pull of the muscle
load = the weight you move
effort arm = from the fulcrum to the effort
load arm = from the fulcrum to the load
mechanical advantage = being able to move a big load with a small effort`,`
How can you recall the middle part: 1, 2, 3?|F, L, E|A, B, C|L, L, L|Fulcrum, load, effort.
Which class are most levers in the body?|Third|First|Second|They are fast, but they need strong muscles.
What is good about a third-class lever?|Speed and a wide range|It lifts huge loads|It never tires|A small pull makes a big, quick swing.
Which class lifts big loads with ease?|Second|Third|None|Try going up on your toes. Easy!
Why does a longer bat hit further?|Its end moves faster|It is lighter|It is wood|But it is harder to control.`),
p('Planes and axes','Slice yourself three ways.','person-cartwheeling',`
is in the sagittal plane|a somersault, running, a squat|You go forwards and backwards.
is in the frontal plane|a cartwheel, a star jump|You go from side to side.
is in the transverse plane|a pirouette, a discus spin, a golf swing|You turn round.`,`
sagittal plane = splits you into left and right
frontal plane = splits you into front and back
transverse plane = splits you into top and bottom
frontal axis = runs from side to side
sagittal axis = runs from front to back
vertical axis = runs from head to toe
axis = the line you turn round`,`
Which axis does a somersault turn on?|Frontal, side to side|Vertical|Sagittal|Think of a table football player on a rod.
Which axis does an ice skater spin on?|Vertical|Frontal|Sagittal|It is head to toe.
Which axis does a cartwheel turn on?|Sagittal, front to back|Vertical|Frontal|Think of a pin through your belly button.
What do you say for a squat?|Sagittal plane, frontal axis|Frontal plane, vertical axis|Transverse plane|It is just like a somersault.
Why pull your arms in as you spin?|You spin faster|You stop|You look small|Ice skaters do it.`),
p('Fit or healthy?','You can be one and not the other.','beating-heart',`
is a part of health-related fitness|stamina, flexibility, strength, body composition|It helps with daily life.
is a part of skill-related fitness|agility, balance, coordination, power, reaction time, speed|It helps with sport.`,`
health = being well in body, mind and with others
fitness = being able to meet the demands of your life
agility = changing direction fast and with control
coordination = using two parts of the body together
power = strength times speed
reaction time = how long before you start to move
body composition = how much of you is fat, muscle and bone`,`
What does WHO say health is?|Body, mind and social well-being|Not being ill|Being thin|It is more than not being ill.
Which does a goalkeeper need most?|Reaction time|Stamina|Slow speed|There is less than half a second for a penalty.
Which does a gymnast on a beam need most?|Balance|Speed|Stamina|It is 10 cm wide.
What is power?|Strength × speed|Strength + weight|Speed ÷ time|Think of a long jump.
Can too much exercise harm you?|Yes, without rest|No|Only on Sundays|It is called overtraining.`),
p('Test your fitness','Same test, same way, each time.','stopwatch',`
tests stamina|the Cooper run, the bleep test, the Harvard step test|You work for many minutes.
tests power or speed|the vertical jump, the 30 m sprint, the standing long jump|It is over in moments.`,`
Cooper run = how far you go in 12 minutes
Illinois test = a run round cones for agility
sit and reach = a test of flexibility
grip dynamometer = a tool that measures the strength of your hand
one-minute sit-ups = a test of muscular endurance
ruler drop = a test of reaction time
normative data = scores from many people to compare with`,`
Why test before a training plan?|To know where you start|To win|To get tired|Then you can see what changed.
What must stay the same to be fair?|Shoes, place, time, warm-up|Nothing|Your hair|That makes it reliable.
Which test suits a goalkeeper?|The ruler drop|The Cooper run|The plank|It is about reaction.
What is a weak point of the bleep test?|You must be keen to go to the end|It needs a lab|It is too short|Your mood can change your score.
Your sit and reach goes from 8 cm to 11 cm. What got better?|Flexibility|Speed|Power|Your hamstrings can now stretch more.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: training, safety and skill ---- */
p('Rules of training','Specific, overload, recover.','chart-increasing',`
is a part of FITT|frequency, intensity, time, type|You change these to do more.
is a reason why plans fail|no rest, the same thing for ever, too much too soon|The body needs change and rest.`,`
specificity = train for what you need
progressive overload = do a little more each time
reversibility = use it or lose it
tedium = getting bored
overtraining = too much with too little rest
individual needs = a plan that fits you
threshold = the line you must pass for it to work`,`
You ran 3 times a week. Now you run 4 times. Which letter in FITT?|F|I|T|Frequency.
You run up a steeper hill. Which letter?|I|F|T|Intensity.
A swimmer trains in the pool, not on a bike. Which rule?|Specificity|Tedium|Reversibility|Match the sport.
How fast should you add more?|About 10% a week|Double it each day|Never|Joints take longer than muscles.
How do you beat tedium?|Change the place, the people or the type|Do more of the same|Stop|Fun keeps you going.`),
p('Ways to train','Steady, stop-start, round the room.','person-biking',`
is good for stamina|continuous training, fartlek, a long swim|The heart works for a long time.
is good for power|plyometrics, heavy weights with few reps|It is short and strong.`,`
continuous training = steady work with no rest for 20 minutes or more
fartlek = changing speed as you like
interval training = hard work with rests
circuit training = a ring of stations
plyometrics = bounds and jumps for power
static stretching = holding a stretch
HIIT = short, very hard bursts with short rests`,`
What does fartlek mean?|Speed play|Slow walk|A joke|It is a Swedish word.
How do you train for strength?|Heavy weight, few reps|Light weight, many reps|No weight|Many reps with a light one builds endurance.
What is good about circuits?|You can train many things at once|It needs a pool|You sit down|Have a different muscle at each station.
Which one suits a 100 m sprinter?|Interval training with long rests|A slow 10 km|Yoga only|Full speed needs full rest.
How long do you hold a static stretch?|About 30 seconds|1 second|10 minutes|Do not bounce.`),
p('In the zone','Find your pulse.','beating-heart',`
is in the aerobic zone for a 15-year-old|130, 145, 160 beats a minute|It is 60 to 80% of about 205.
is in the anaerobic zone for a 15-year-old|170, 180, 184 beats a minute|It is 80 to 90% of about 205.`,`
maximum heart rate = 220 minus your age
aerobic zone = 60 to 80% of your maximum
anaerobic zone = 80 to 90% of your maximum
one rep max = the most you can lift once
RPE = how hard it feels, from 6 to 20
pulse = the beat you can feel at your wrist
recovery rate = how fast your pulse drops`,`
A person is 20. What is their maximum heart rate?|200|220|240|220 − 20.
What is 60% of 200?|120|140|60|It is the bottom of the aerobic zone.
You count 25 beats in 10 seconds. What is your heart rate?|150|250|25|25 × 6.
Where can you feel your pulse?|Wrist or neck|Knee|Nose|Use two fingers, not your thumb.
What should you lift to build strength?|Above 70% of your one rep max|Under 20%|100% each time|Three sets of 4 to 8.`),
p('Warm up, cool down','Raise, stretch, rehearse.','hot-face',`
belongs in a warm-up|a light jog, dynamic stretches, practice shots|It gets you ready.
belongs in a cool-down|a slow walk, long held stretches|It helps you to recover.`,`
pulse raiser = gentle work to speed up the heart
dynamic stretch = stretching as you move
mobility = moving joints through their range
skill rehearsal = practising the moves of your sport
cool-down = slowing down bit by bit
blood pooling = blood staying in the legs when you stop too fast
elastic muscles = warm muscles that stretch and do not tear`,`
What is the right order?|Pulse raiser, stretch, skills|Skills, stretch, jog|Stretch, sleep, run|Get warm first.
Why warm up?|More oxygen, fewer injuries, a ready mind|To get tired|To waste time|Nerves send signals faster too.
Why do you feel faint if you stop dead?|Blood stays in your legs|You are hungry|It is hot|Keep walking.
Which stretches fit before a match?|Leg swings and lunges|A 5-minute splits|None|Moving ones.
How long is a good warm-up?|10 to 20 minutes|10 seconds|2 hours|It depends on the sport and the cold.`),
p('Stay safe, get better','Rest, ice, compress, lift.','adhesive-bandage',`
is a soft tissue injury|a strain, a sprain, a bruise|It is muscle, tendon, ligament or skin.
is a hard tissue injury|a fracture, a broken nose|It is bone.`,`
strain = a pulled muscle or tendon
sprain = a stretched or torn ligament
fracture = a broken bone
concussion = a brain injury from a knock
abrasion = a graze
RICE = rest, ice, compression, elevation
rehabilitation = getting back to full strength`,`
What does the T in strain help you to recall?|Tendon, and so muscle|Toe|Tibia|Sprain is for ligaments.
A player looks dazed after a knock. What do you do?|Take them off, and do not let them play on|Give them a header|Wait|If in doubt, sit them out.
How long do you ice a sprain?|About 20 minutes, with a cloth|2 hours on bare skin|1 second|Ice on bare skin can burn.
What kit does a hockey player need?|Shin pads and a gum shield|A swimming cap|Skis|The ball is like a stone.
Altitude training: why do runners live high up?|To make more red blood cells|To see far|To get cold|There is less oxygen there.`),
p('Drugs in sport','Is it worth it?','pill',`
is a banned drug or method|steroids, EPO, blood doping, stimulants|It is cheating, and it can harm you.
is allowed in sport|a banana, a sports drink, extra sleep|It is safe and fair.`,`
anabolic steroids = drugs that build muscle
beta blockers = drugs that slow the heart and steady the hands
EPO = a drug that makes more red blood cells
stimulants = drugs that make you more alert
diuretics = drugs that make you lose water
blood doping = putting extra blood in before a race
WADA = the world body that fights drugs in sport`,`
Who might want beta blockers?|An archer|A rower|A sprinter|Steady hands help the aim.
What is a danger of EPO?|Thick blood that can block the heart|Red hair|Small feet|Some cyclists have died.
Who lost seven Tour de France wins for doping?|Lance Armstrong|Chris Froome|Mark Cavendish|It was in 2012.
Why is it hard to say you did not know?|You are responsible for what is in your body|Tests are wrong|No one asks|Check each tablet.
Why might some athletes cheat?|Money, fame, pressure|It is healthy|It is easy|None of these make it right.`),
p('Skill or ability?','You are born with one. You learn the other.','bullseye',`
is an open skill|a rugby tackle, a pass in football, a rally in tennis|Things around you keep changing.
is a closed skill|a free throw, a dart, a gymnastics vault|Nothing changes but you.`,`
skill = something you learn and can do again and again
ability = something you are born with
open skill = one that changes with what is around you
closed skill = one that stays the same each time
self-paced = you choose when to start
gross skill = one that uses big muscles
fine skill = one that uses small, exact moves`,`
Which one is a fine skill?|A snooker shot|A long jump|A rugby tackle|It needs tiny moves.
Which one is externally paced?|Returning a serve|Serving|A penalty kick|Someone else starts it.
What does a skilled player look like?|Smooth, sure and makes few mistakes|Tense|Loud|They seem to have all the time in the world.
Which one is a basic skill?|Running|A lay-up|A butterfly turn|You need little thought.
Can you improve without natural ability?|Yes, with good practice|No|Only at 5|Practice beats talent when talent does not practise.`),
p('How do you learn a move?','Whole, part, whole.','teacher',`
is visual guidance|a demo, a video, a poster, cones on the ground|You see it.
is verbal guidance|a coach’s tip, a shouted cue|You hear it.
is hands-on guidance|a coach moving your arm, a float, a belt on a trampoline|You feel it.`,`
visual guidance = learning by seeing
verbal guidance = learning by hearing
manual guidance = a coach moves your body
mechanical guidance = using kit such as a float
massed practice = practice with no breaks
varied practice = practice in changing conditions
cognitive stage = the first stage, when you must think hard`,`
Which guidance is best for a beginner?|A clear demo|A long talk|None|Keep words few.
Which practice suits a free kick at first?|Fixed: the same again and again|Varied|None|Then add a wall and a keeper.
What does an expert need?|Exact feedback on small details|A big poster|Armbands|They can do it without thinking.
When is part practice good?|When a move is hard and has steps, such as a triple jump|When it is tiny|Never|Hop, step, jump, then put it together.
What is a danger of manual guidance?|You may rely on it|It is loud|It is slow|You must feel it on your own.`),
p('Inside your head: the model','In, decide, out, learn.','brain',`
is input|the sound of the ball, the flight of the shuttle, a shout|Your senses take it in.
is output|the shot you play, the step you take|Your muscles do it.`,`
input = what your senses take in
decision making = choosing what to do
output = the move you make
feedback = finding out how it went
selective attention = picking out what matters
short-term memory = what you hold for under a minute
intrinsic feedback = how it feels to you`,`
What does selective attention block out?|The crowd|The ball|Your racket|Look only at what counts.
Where do you find a move you know well?|In long-term memory|On your phone|In your legs|It is stored after much practice.
How many things can short-term memory hold, about?|5 to 9|100|1|So a coach should give one tip.
Which one is extrinsic feedback?|Your coach says that you leaned back|It felt good|You felt a pull|It comes from outside.
Which feedback helps a beginner to keep going?|Positive and simple|A long list of faults|None|Then one thing to fix.`),
p('Set a goal, stay calm','SMART, and a slow breath.','bullseye',`
is a SMART target|run 5 km in 28 minutes by 1 June, 8 out of 10 free throws by Friday|You can measure it, and it has a date.
is not a SMART target|get better, be the best, try hard|How would you know?`,`
performance goal = beating your own best
outcome goal = beating others
SMART = specific, measurable, accepted, realistic, time-bound
arousal = how fired up you are
inverted U = too little or too much arousal is bad
mental rehearsal = seeing it in your mind
self-talk = what you say to yourself`,`
Which goal is best for a beginner?|A performance goal|Win the cup|No goal|You control your own best.
What arousal does a putt in golf need?|Low|Very high|None at all|A tackle in rugby needs much more.
What happens if you are too fired up?|You make mistakes|You get better for ever|Nothing|This is the far side of the U.
How do you calm down fast?|Breathe out slowly|Shout|Jump|It slows the heart.
What does mental rehearsal use?|The same paths in the brain as the move|Magic|Your phone|Picture every step going right.`),
p('Why do you play?','For the fun, or for the cup?','trophy',`
is intrinsic motivation|joy, pride, feeling fit|It comes from inside you.
is extrinsic motivation|a medal, money, a cheering crowd, a badge|It comes from outside.`,`
motivation = the drive to do something
intrinsic = from inside
extrinsic = from outside
introvert = a quiet person who likes to be alone or in small groups
extrovert = an outgoing person who likes a crowd
direct aggression = hurting someone on purpose
indirect aggression = hitting the ball or shuttle hard, not the person`,`
Which motivation lasts the longest?|Intrinsic|Extrinsic|Neither|When the prizes stop, the joy stays.
Which sport may suit an introvert?|Archery|Rugby|Basketball|But there are no fixed rules.
Which one is indirect aggression?|Smashing a shuttle|A punch|A stamp|You never touch the other player.
What is a problem with too many rewards?|You may stop when they stop|You get too fit|None|Praise effort more than prizes.
What can a coach do for motivation?|Notice small wins|Shout each time|Pay all|Being seen matters.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term: sport and society, health, a plan ---- */
p('Who plays, and who does not?','What stands in the way?','door',`
can stop people taking part|cost, no time, no transport, being teased, no role models|These are barriers.
can help people take part|free sessions, lifts, a women-only class, a ramp|These break down barriers.`,`
participation = taking part
barrier = something that gets in the way
stereotype = a fixed and unfair idea about a group
prejudice = judging before you know
role model = someone you look up to
discrimination = treating people unfairly
sporting body = the group that runs a sport`,`
Which campaign got women moving in 2015?|This Girl Can|Just Say No|Movember|Its photos showed real women, sweat and all.
At what age do many girls drop out of sport?|In their teens|At 5|At 30|Kit, comments and confidence matter.
What did England’s Lionesses do in 2022 and 2025?|Won the Euros|Lost all games|Stopped playing|Girls’ teams grew fast afterwards.
What can a club do for a disabled player?|Ask what they need|Say no|Guess|Then change the kit, rules or place.
How can faith affect sport?|Fasting, dress and holy days need thought|It cannot|It bans all sport|Sports hijabs are now common.`),
p('Sport, money and the media','The golden triangle.','television',`
is good for a sport|money for kit, more fans, new stars|It helps it to grow.
is bad for a sport|matches moved for TV, small sports forgotten, too many games|Money can take over.`,`
golden triangle = sport, media and business that need each other
sponsor = a firm that pays to show its name
commercialisation = using sport to make money
merchandise = shirts, scarves and mugs
pay-per-view = you pay for just one event
broadcast rights = what TV pays to show matches
social media = apps where fans and players talk`,`
What does a sponsor want?|People to see its name|To play|Free food|Look at a football shirt.
Which sponsors are banned from UK sport?|Tobacco firms|Shoe firms|Banks|Betting on the front of shirts is on the way out too.
What is one bad effect for players?|No private life|More rest|Less money|Cameras are always there.
Why did cricket invent Twenty20?|A short game that suits TV and families|It rained|Bats broke|It began in England in 2003.
What does more TV money for women’s football bring?|Full-time players|Smaller goals|Fewer fans|They can train every day.`),
p('Tech in sport','Hawk-Eye never blinks.','video-camera',`
helps the referee|VAR, Hawk-Eye, goal-line technology|It checks what happened.
helps the player|a GPS vest, carbon shoes, a power meter on a bike|It helps to train or to move.`,`
VAR = a video helper for football referees
Hawk-Eye = cameras that track a ball
goal-line technology = tells the referee that the whole ball went over
wearable = a gadget on your body
analysis software = slows down and measures a move
technology doping = kit that gives an unfair boost
prosthesis = an artificial limb`,`
What is a bad point about VAR?|It slows the game down|It is too fast|It has no screen|Fans in the ground may not know why.
Which swimsuits were banned in 2010?|Full body plastic ones|Cotton ones|Blue ones|Over 100 world records had fallen.
What does a GPS vest measure?|Distance, speed and load|Hunger|Mood|It can warn of injury.
Does tech make sport fair?|Only if all can afford it|Yes, always|Never|Rich teams get it first.
What can a phone do for your game?|Film your move in slow motion|Run for you|Win|Watch it next to an expert’s.`),
p('Fair play and foul play','Rules, manners and tricks.','handshake',`
is sportsmanship|kicking the ball out when someone is hurt, clapping a good shot, shaking hands|It is the spirit of the game.
is gamesmanship|wasting time, a loud grunt, taking ages to tie a lace|It bends the rules, but does not break them.`,`
etiquette = the unwritten rules of a sport
sportsmanship = playing fair and being kind
gamesmanship = bending the rules to win
contract to compete = the unwritten promise to try and play fair
hooliganism = violence by fans
simulation = pretending to be fouled
sin bin = time off the pitch for a foul`,`
What do cricketers do when a player scores 100?|Clap, even the other side|Boo|Leave|That is etiquette.
What helps to stop hooligans?|All-seater grounds, cameras, bans|More beer|Bigger flags|Police plan with the clubs.
Which disaster in 1989 changed UK stadiums?|Hillsborough|Wembley|Lord’s|97 fans died. It was not their fault.
Why do you try hard if you are 5–0 down?|It is part of the contract to compete|You must|You are paid|Respect the other team.
What is a good spectator like?|Loud for their team, and never cruel|Silent|Angry|Players are people.`),
p('Active body, active mind','More than muscles.','person-in-lotus-position',`
is good for the body|a stronger heart, lower blood pressure, a healthy weight|This is physical health.
is good for the mind|less stress, better sleep, more confidence|This is mental health.
is good for your social life|new friends, working as a team, feeling part of something|This is social health.`,`
sedentary = sitting too much
obesity = having so much fat that it harms health
serotonin = a brain chemical that makes you feel good
well-being = feeling well and coping with life
type 2 diabetes = an illness linked to being inactive
blood pressure = how hard blood pushes on its pipes
cholesterol = a fat in the blood`,`
How active should teens be?|60 minutes a day on average|10 minutes a week|5 hours a day|It can be in small bits.
What does sitting all day do?|Raises the risk of heart disease|Makes you fast|Nothing|Stand up every half hour.
Is obesity the same as being heavy with muscle?|No|Yes|Only for men|A rugby player may be heavy and fit.
How can sport help someone who feels low?|Friends, sunlight, a goal and good brain chemicals|It cannot|By winning only|It works next to other help, not in place of it.
Who can you talk to if you feel low for weeks?|An adult you trust, or a doctor|No one|Only a pet|Asking for help is strong.`),
p('Fuel: food and water','Carbs, protein, fat, and a full bottle.','banana',`
is a good source of carbohydrate|pasta, rice, bread, porridge|It is your main fuel.
is a good source of protein|chicken, eggs, beans, fish|It mends your muscles.`,`
balanced diet = the right amounts of all food groups
carbo-loading = filling up on pasta before a long race
dehydration = not having enough water
hydration = having enough water
macronutrients = carbohydrate, protein and fat
micronutrients = vitamins and minerals
energy balance = what goes in and what you use`,`
About how much of your energy should be from carbohydrate?|About half|About 5%|All|Then fat, then protein.
What does losing water do?|Thick blood, faster heart, slow thinking|Makes you quicker|Nothing|Headaches are a sign.
When should you eat a big meal before a match?|2 to 4 hours before|5 minutes before|At half time|A banana is fine later.
What colour should your urine be?|Pale yellow|Dark brown|Green|Dark means drink more.
Who needs to carbo-load?|A marathon runner|A diver|A shot putter|It fills the muscles with glycogen.`),
p('Body shapes and sport','No body is wrong for sport.','person-standing',`
often suits an ectomorph|high jump, marathon running|They are tall and thin.
often suits a mesomorph|sprinting, gymnastics|They are muscular.
often suits an endomorph|shot put, sumo, a prop in rugby|They are broad and strong.`,`
somatotype = body type
ectomorph = tall and thin
mesomorph = muscular with wide shoulders
endomorph = a wider body with more fat
optimum weight = the best weight for you and your sport
BMI = weight compared with height
body image = how you see your own body`,`
Are most people just one type?|No, they are a mix|Yes|Only boys|These are rough ideas.
What is weak about BMI?|It cannot tell muscle from fat|It is too long|It uses blood|A strong athlete may score as overweight.
What can hurt body image?|Edited photos online|Team sport|Sleep|Many are not real.
What sets your optimum weight?|Height, sex, bones and muscle|Your friends|A magazine|It is different for everyone.
Which matters more than how you look?|What your body can do|Your shirt|Likes|Thank it.`),
p('Write your own plan','Six weeks, three sessions.','clipboard',`
goes in the plan before you start|a health check, your test scores, a SMART target|Know where you are.
goes in the log as you go|how it felt, what you changed, your pulse|Be honest.`,`
PAR-Q = questions about your health before you train
personal exercise programme = a plan made for you
main session = the hard part in the middle
log = a record of what you did
evaluate = judge how well it went
rest day = a day for the body to rebuild
taper = doing less just before the big day`,`
What is the PAR-Q for?|To see if it is safe to begin|To pick a team|To test speed|See a doctor if you say yes to a question.
How many rest days in a week?|At least one or two|None|Six|You get stronger as you rest.
You are ill in week 3. What do you do?|Rest, then restart a bit lower|Train harder|Quit for good|Reversibility is slow at first.
How do you know that it worked?|Do the same tests again|Ask a friend|Guess|Compare like with like.
What makes a plan stick?|A friend, a set time and fun|Guilt|New shoes|Put it in your diary.`),
p('Lead a session','Plan it, start it, change it.','megaphone',`
is a good thing for a leader to do|learn names, show and do not just tell, check the space for danger|People feel safe and keen.
is a poor thing for a leader to do|talk for ten minutes, pick on one person, forget the time|People lose heart.`,`
STEP = change the space, task, equipment or people
risk assessment = finding dangers before you start
tactics = plans to win
demonstration = showing how it is done
officiate = be the referee or umpire
communication = getting your message across
inclusive = open to everybody`,`
A game is too easy. What can you change?|Make the space smaller|Stop|Shout|S in STEP is for space.
Which voice carries best?|Low, slow and clear|High and fast|A whisper|Wait until all are still.
How long should you talk at a time?|Under 30 seconds|10 minutes|Not at all|Get them moving.
One child has no partner. What do you do?|Make a three, or join in|Leave them|Send them home|No one waits at the side.
How do you end a session?|Cool down, praise, one question|Just walk off|A hard sprint|What did you learn today?`),
p('Analyse a game','Watch with a pen in your hand.','magnifying-glass-tilted-left',`
is a fact you can count|passes that found a friend, shots on target, first serves in|It is data.
is an opinion|she seemed tired, they wanted it more|It may be true, but show why.`,`
strength = what someone does well
weakness = what someone should work on
notation = writing down what happens in a game
tactic = a plan to beat the other side
formation = how a team lines up
transition = the moment when the ball changes sides
action plan = steps to get better`,`
20 passes, and 15 found a friend. What is the rate?|75%|15%|35%|15 ÷ 20.
What should an action plan fix first?|The weakness that costs the most|The easiest|All at once|One at a time.
What do you look at away from the ball?|Where players move to|The crowd|The shoes|That is where goals begin.
What is the best kind of note?|Third set, 4 of 6 serves went long|She was bad|It was fun|Exact, not rude.
How do you link theory to a game?|Say which part of fitness was needed, and when|Say they won|Give a score|Agility: she lost her marker.`),
p('Summer of sport','Bat, throw, run, smile.','sun',`
is an athletics field event|javelin, high jump, discus, long jump|It is on the grass.
is an athletics track event|1500 m, hurdles, 4 × 100 m relay|It is on the track.`,`
personal best = your own top score
false start = moving before the gun
no ball = a delivery that breaks the rules in cricket
heat = an early race to pick the finalists
baton = the stick in a relay
decathlon = ten events for one person
heptathlon = seven events for one person`,`
How do you stay safe in the sun?|Hat, water, cream, shade at noon|A dark coat|Oil|Reapply every two hours.
What angle is best for a shot put?|A bit under 45°|90°|10°|You let go above the ground.
How many events are in a heptathlon?|7|10|5|Jessica Ennis-Hill and Katarina Johnson-Thompson both won world titles in it.
What wins a relay?|Smooth baton changes|The tallest runner|The shoes|Britain has won medals with slower runners and better hands.
What is a hat-trick in cricket?|3 wickets in 3 balls|3 catches|30 runs|Bowlers dream of it.`),
p('Big PE quiz','Ready for Year 11?','trophy',`
is a sport with a net|volleyball, badminton, tennis|You send something over it.
is a combat sport|judo, boxing, taekwondo|You face one other person.`,`
muscular endurance = using muscles again and again without tiring
cardiovascular endurance = keeping going for a long time
flexibility = how far a joint can move
maximal strength = the most force in one go
altitude = height above sea level
carbohydrate = the main fuel for sport
principle = a rule that guides you`,`
Which joint is the hip?|Ball and socket|Hinge|Pivot|The ankle is a hinge.
Which vessel has valves?|A vein|An artery|A capillary|They stop blood falling back.
What is the plane of a cartwheel?|Frontal|Sagittal|Transverse|Side to side.
What does the P in SPORT, the training rule, stand for?|Progression|Power|Play|Specificity, progression, overload, reversibility, tedium.
What will you do this summer to stay active?|Something that you enjoy|Nothing|Only watch TV|The best sport is the one you will do again.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].pe.days=1;
COURSE[10].re=[
/* ---- autumn term: Christianity and Islam in depth ---- */
r('What is God like?','One word is never enough.','sparkles',`
is a quality Christians see in God|loving, just, all-powerful, holy|They read of it in the Bible.
is a person of the Trinity|the Father, the Son, the Holy Spirit|Christians believe in one God in three persons.`,`
omnipotent = all-powerful
omniscient = all-knowing
omnibenevolent = all-loving
transcendent = beyond this world
immanent = close and at work in this world
Trinity = one God in three persons
monotheism = belief in one God`,`
Which statement of faith says that Jesus is of one being with the Father?|The Nicene Creed|The Ten Commandments|The Magna Carta|It is from the year 325 and later.
If God is all-good and all-powerful, why is there evil? What is this called?|The problem of evil|The Trinity|The Fall|It is one of the oldest questions.
Which picture does Jesus use for God in the lost son?|A father who runs to his child|A king on a throne|A storm|It is in Luke 15.
What does it mean to say God is just?|God is fair|God is only|God is angry|All will be judged fairly.
Do all Christians picture God the same way?|No|Yes|Only in England|They share much, and differ on some things.`),
r('Creation and the Fall','In the beginning...','globe-showing-americas',`
is a Christian who reads Genesis as poetry|says days may mean ages, accepts the Big Bang, looks for its deeper meaning|This is a liberal view.
is a Christian who reads Genesis word for word|says it took six real days, does not accept evolution|This is a literalist view.`,`
Genesis = the first book of the Bible
Fall = when Adam and Eve disobeyed God
original sin = the idea that all are born with a pull to do wrong
stewardship = looking after the world for God
dominion = having power over the world
literalist = one who takes the words exactly
image of God = the idea that each person is a little like God`,`
What does John 1 say was there in the beginning?|The Word|The sea|The apple|Christians believe that the Word is Jesus.
What does Genesis say God saw when all was made?|That it was very good|That it was late|That it was broken|So matter is not bad.
What fruit does Genesis name?|It does not say|An apple|A fig|Painters gave us the apple!
What did a Belgian priest, Lemaître, first suggest?|The Big Bang|Gravity|DNA|Faith and science can live in one head.
What does stewardship ask of us?|To care for the Earth|To use it all up|To leave it|The Earth is the Lord’s, says Psalm 24.`),
r('Jesus: birth, death, new life','God with us?','latin-cross',`
is part of the Easter story|the Last Supper, the cross, an empty tomb|It is at the heart of the faith.
is part of the Christmas story|a stable, shepherds, wise men|It is about God becoming human.`,`
incarnation = God becoming human in Jesus
crucifixion = death on a cross
resurrection = rising from the dead
ascension = Jesus going up to heaven
atonement = making things right between people and God
Messiah = the chosen one
salvation = being saved from sin`,`
Which Roman gave the order for the cross?|Pontius Pilate|Nero|Julius Caesar|He washed his hands of it.
Who found the tomb empty first?|Women, with Mary Magdalene|Peter|Pilate|A made-up story of that time would have used men.
What did Jesus say about his killers?|Father, forgive them|Fight them|Nothing|It is in Luke 23.
Why does the resurrection matter to Christians?|It gives hope that death is not the end|It is a holiday|It is short|Paul said that faith is useless without it.
What does atonement mean when you split it up?|At-one-ment|A tone|To men|Being at one again.`),
r('How Christians worship','Loud, silent, set or free.','church',`
is liturgical worship|set prayers, a service book, the Eucharist in the same order each week|Catholics and many Anglicans do this.
is informal worship|singing with a band, prayers made up on the spot, people sharing|Many evangelical and Pentecostal churches do this.`,`
liturgy = a set order of worship
Eucharist = bread and wine to remember Jesus
Quaker = a Christian who worships mostly in silence
Pentecostal = a church full of song and gifts of the Spirit
rosary = beads that help Catholics to pray
intercession = praying for others
Lord’s Prayer = the prayer that Jesus taught`,`
What do Quakers wait for in the silence?|The Spirit to move someone to speak|Lunch|A bell|There is no priest.
What is the Lord’s Prayer first about?|God’s name and kingdom|Our food|Our enemies|Then come bread, forgiveness and help.
Why pray alone?|It can be personal and at any time|It is a rule|It is louder|Jesus said to go into your room.
What do Orthodox Christians use to help prayer?|Icons|Drums|Films|They are called windows to heaven.
Which is not true of all churches?|They have an altar|They read the Bible|They pray|Some meet in a school hall!`),
r('Sacraments: water, bread, oil','An outside sign of an inside gift.','droplet',`
is a sacrament for nearly all churches|baptism, Holy Communion|Jesus did these himself.
is a sacrament for Catholics as well|marriage, confession, being ordained, anointing the sick, confirmation|They have seven in all.`,`
sacrament = an outward sign of God’s grace
baptism = washing with water to join the Church
confirmation = making the promises your own
transubstantiation = the Catholic belief that bread and wine become the body and blood of Christ
believer’s baptism = baptism of someone old enough to choose
grace = God’s love, given freely
ordination = becoming a priest or minister`,`
Which Christians have no sacraments with water or bread?|Quakers and the Salvation Army|Catholics|Orthodox|They say that all of life is holy.
Why do Baptists wait to baptise?|A person should choose for themselves|Babies cry|Water is cold|Jesus was baptised as an adult.
Why do other churches baptise babies?|To welcome them into God’s family|To name them only|To wash them|Whole families were baptised in Acts.
What did Jesus say at the Last Supper?|Do this in memory of me|Never eat|Go home|So Christians still share bread and wine.
What do you call the bread and wine in most Anglican churches?|Holy Communion|Lunch|Mass of stones|Others say the Lord’s Supper.`),
r('The Church in the world','Food banks, street pastors, peace.','handshake',`
is a Christian charity|Christian Aid, CAFOD, Tearfund|They work with the poor across the world.
is a local thing a church may do|a food bank, a night shelter, a toddler group|It helps the people next door.`,`
agape = selfless love
evangelism = telling others about your faith
mission = being sent out to serve and to share
persecution = being hurt for what you believe
reconciliation = mending a broken friendship
street pastor = a trained Christian who helps people at night
ecumenical = churches working together`,`
What do street pastors carry?|Flip-flops, water and a kind ear|Weapons|Bibles to sell|They help people who have had too much to drink.
What does the parable of the sheep and goats teach?|What you do for the least, you do for me|Count your sheep|Goats are bad|It is in Matthew 25.
Which cathedral stands for making peace after war?|Coventry|Truro|Wells|It has a cross of nails from the old burnt roof.
What did Corrymeela do in Northern Ireland?|Brought Catholics and Protestants together|Built a wall|Sold boats|It still does.
About how many Christians are there in the world?|Over 2 billion|2 million|20 billion|The fastest growth is in Africa.`),
r('Islam: one God','There is no god but God.','mosque',`
is one of the Sunni six articles of faith|angels, holy books, the Day of Judgement, God’s plan|They sum up what to believe.
is one of the Shi’a five roots|the Imams, justice, Tawhid|These are called Usul ad-Din.`,`
Tawhid = the oneness of God
shirk = the sin of putting anything next to God
Qur’an = the word of God for Muslims
al-Qadr = the belief that God knows and plans all
Risalah = the work of God’s messengers
Imamah = Shi’a belief in leaders chosen by God
99 names = words that describe Allah`,`
Which short surah sums up Tawhid?|112: He is God the One|The first|The longest|He begets not, nor was he begotten.
Why are there no pictures of God in a mosque?|Nothing is like God|They cost too much|They forgot|Patterns and writing fill the walls.
What do Muslims mean by free will and al-Qadr?|God knows, but we still choose|We are puppets|God does not know|People have argued over this for ages.
Which name opens nearly every surah?|The Merciful|The Angry|The King|In the name of God, the Merciful, the Compassionate.
What does Allah mean?|The God|A prophet|A city|Arab Christians use the word too.`),
r('Prophets, books and angels','25 are named in the Qur’an.','open-book',`
is a prophet in Islam|Adam, Ibrahim, Musa, Isa, Muhammad|They all brought the same message.
is an angel in Islam|Jibril, Mika’il, Israfil|They have no free will and do only what God asks.`,`
Jibril = the angel who brought the Qur’an
Mika’il = the angel of mercy and rain
Tawrat = the book given to Musa
Injil = the book given to Isa
Zabur = the book given to Dawud
Seal of the Prophets = Muhammad, the last one
Hadith = the sayings of Muhammad`,`
Where did Muhammad first hear the words of the Qur’an?|In a cave on Mount Hira|In a palace|At sea|He was about 40.
What did Ibrahim do that made him a model?|He gave up idols and trusted God|He built a ship|He was a king|The Ka’bah is linked with him and Isma’il.
Is Isa (Jesus) the son of God in Islam?|No, he is a great prophet|Yes|He is not in it|He has his own miracles in the Qur’an.
Why do some learn all of the Qur’an by heart?|It keeps the words safe|It is short|It is a game|Such a person is called a hafiz.
What do Muslims say after a prophet’s name?|Peace be upon him|Amen|Hooray|In writing you may see pbuh.`),
r('Life after death in Islam','Every deed is written.','balance-scale',`
is linked to Jannah|gardens, rivers, peace, being near God|It is paradise.
is linked to Jahannam|fire, regret, being far from God|It is hell.`,`
Akhirah = life after death
Jannah = paradise
Jahannam = hell
barzakh = the time between death and judgement
resurrection = being raised to life again
Day of Judgement = when all are judged by God
accountability = having to answer for what you do`,`
How are Muslims buried?|On their right side, facing Mecca|Standing|In gold|It is done as soon as possible.
What happens on the Day of Judgement?|Each person’s book of deeds is opened|A race|Nothing|Even an atom of good will be seen.
How should this belief change daily life?|Do right, even when no one sees|Do nothing|Be afraid only|God sees all, and is merciful.
What did Muhammad call this life?|A place where you plant for the next|A game to win|A mistake|Think of a farmer’s field.
Do Christians and Muslims both believe in judgement?|Yes|No|Only Christians|The details are not the same.`),
r('Praying five times','Turn, bow, touch the ground.','person-bowing',`
is a part of getting ready to pray|washing hands, washing the face, facing Mecca, taking shoes off|The body and mind are made ready.
is a part of the prayer itself|bowing, kneeling with the head on the floor, reciting the Qur’an|It is called a rak’ah.`,`
salah = prayer five times a day
wudu = washing before prayer
qiblah = the direction of Mecca
adhan = the call to prayer
rak’ah = one full set of moves in prayer
sujud = touching the ground with the forehead
Jummah = Friday midday prayer`,`
What shows the way to Mecca in a mosque?|The mihrab, a niche in the wall|The door|The clock|The imam stands in front of it.
How many times do many Shi’a Muslims stop to pray?|Three, joining some prayers|Ten|Once|All five prayers are still said.
What if you have no water for wudu?|Use clean sand or dust|Do not pray|Use oil|Islam does not want to make life hard.
Why does praying in rows matter?|Rich and poor stand side by side|It is tidy|It is faster|All are equal before God.
What is du’a?|A personal prayer in your own words|A fast|A book|It can be at any time.`),
r('Zakah, sawm and giving','2.5% and an empty plate.','money-bag',`
breaks a fast|eating, drinking, smoking|From dawn to sunset in Ramadan.
is a person who need not fast|a young child, someone who is ill, a pregnant woman, a traveller|They can make it up later, or feed the poor.`,`
zakah = giving 2.5% of your savings to the poor
sadaqah = extra giving that comes from the heart
khums = the 20% that Shi’a Muslims give on some income
sawm = fasting in Ramadan
Laylat al-Qadr = the Night of Power
Eid al-Fitr = the feast at the end of Ramadan
iftar = the meal at sunset`,`
How much zakah is due on savings of £4,000?|£100|£400|£40|2.5% of 4,000.
What does the word zakah mean?|To purify|To take|To count|Giving cleans your wealth.
What is the Night of Power?|The night when the Qur’an was first revealed|A storm|New Year|It is better than a thousand months.
What does fasting teach?|Self-control and what hunger is like|Cooking|Speed|It is about bad words too.
Which food do many use to break the fast?|Dates|Pizza|Eggs|Muhammad did the same.`),
r('Hajj and Ashura','White cloth, black cloth.','kaaba',`
is part of Hajj|walking round the Ka’bah, standing on Mount Arafat, throwing stones at pillars|It takes about five days.
is linked to Ashura for Shi’a Muslims|mourning Husayn, plays about Karbala, processions in black|It is a day of sorrow.`,`
Hajj = the journey to Mecca once in a lifetime
ihram = the plain white clothes, and the pure state, of a pilgrim
tawaf = walking seven times round the Ka’bah
Arafat = the place where pilgrims stand and pray
Karbala = the place where Husayn was killed in 680
Eid al-Adha = the festival of sacrifice
hajji = a person who has done the Hajj`,`
Why do all men wear the same white cloth?|To show that all are equal|It is cheap|It is hot|A king and a cleaner look the same.
What do pilgrims recall between two hills?|Hajar looking for water for her baby|A battle|A race|The well of Zamzam then sprang up.
Who was Husayn?|Muhammad’s grandson|A king of Spain|An angel|He stood up to a ruler he thought was unjust.
Who must go on Hajj?|Those who are healthy and can afford it|Everyone, each year|Only men|You must not leave your family in debt.
What did Malcolm X see on Hajj?|People of all colours as brothers|A war|A film|It changed his views.`),
r('Christmas and Eid in Britain','What do festivals do for us?','sparkler',`
is a Christian festival|Easter, Pentecost, Advent|They follow the story of Jesus.
is a Muslim festival|Eid al-Fitr, Eid al-Adha, Mawlid|They follow the moon.`,`
Advent = the four weeks before Christmas
Pentecost = when the Spirit came to the disciples
Lent = forty days of giving something up
Mawlid = the birthday of Muhammad
secular = not to do with religion
commercial = about making money
lunar calendar = a calendar that follows the moon`,`
Why does Eid move each year?|The lunar year is about 11 days shorter|It is random|A vote|So Ramadan can be in summer or winter.
What is the birthday of the Church?|Pentecost|Christmas|Good Friday|Flames and wind, says Acts 2.
Is Christmas too commercial? What is a fair answer?|Give both sides, then your view|Yes|No|Say who thinks what, and why.
Do all Muslims mark Mawlid?|No, some think it was not in early Islam|Yes|Only children|Ways differ.
What do most festivals share?|Food, family, giving, memory|Snow|School|They tell people who they are.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: other paths, and life issues ---- */
r('Hindu ideas: Brahman and the self','Rivers run to the sea.','om',`
is part of the Trimurti|Brahma, Vishnu, Shiva|They make, keep and end the world.
is one of the paths to moksha|devotion, good action, knowledge, meditation|People can choose the path that fits them.`,`
Brahman = the one reality behind all things
atman = the true self, or soul
karma = what you do comes back to you
samsara = the wheel of birth, death and rebirth
moksha = freedom from the wheel
dharma = your duty, or the right way to live
avatar = a god come down to Earth`,`
What is om?|A sacred sound|A city|A food|It is chanted at the start of prayers.
How can one God have many forms?|Each shows a side of Brahman|They are all rivals|It is a mistake|Some Hindus believe in one God, some in many forms.
Whose advice fills the Bhagavad Gita?|Krishna’s, to Arjuna|Shiva’s|Gandhi’s|It is on a battlefield.
What did Gandhi take from ahimsa?|Never use violence|Eat more|Run away|It freed India, and it moved Martin Luther King.
Which name do many Hindus use for their faith?|Sanatana Dharma, the eternal way|Brahma|Karma|The word Hindu came from outsiders.`),
r('Buddhist ideas: why we suffer','There is a way out.','wheel-of-dharma',`
is one of the Three Marks|suffering, change, no fixed self|They describe how life is.
is one of the Three Poisons|greed, hatred, ignorance|They keep us stuck.`,`
dukkha = suffering, or things not being right
anicca = everything changes
anatta = no fixed self
tanha = craving, always wanting more
nirvana = the end of craving, and peace
sangha = the Buddhist community
bodhisattva = one who stays to help others be free`,`
How many Noble Truths are there?|4|8|10|Life has suffering. It has a cause. It can end. There is a path.
How many steps has the path?|8|4|12|Right view, right speech, right action...
What is a chariot used to teach?|You are a set of parts, and always changing|Go faster|War is good|It is in a talk with King Milinda.
Where did the Buddha grow up?|In what is now Nepal|In Japan|In China|He was born at Lumbini.
What did Kisa Gotami learn from the mustard seed?|Death comes to every home|How to cook|How to farm|No house could give her one with no loss.`),
r('Sikh ideas: serve and share','One light in all.','khanda',`
is one of the five Ks|kesh, kara, kanga, kirpan, kachera|They show that a Sikh belongs to the Khalsa.
is a duty of a Sikh|working honestly, sharing with others, praying|Guru Nanak taught these three.`,`
Waheguru = the Sikh name for God
langar = the free kitchen open to all
sewa = service to others
Guru Granth Sahib = the holy book, treated as a living Guru
gurdwara = the Sikh place of worship
Khalsa = Sikhs who have taken Amrit
haumai = ego, or putting yourself first`,`
Who began the Sikh faith?|Guru Nanak|Guru Gobind Singh|Gandhi|He was born in 1469.
Why do all sit on the floor in the langar?|So that no one is higher|To save chairs|It is warm|Even emperors did.
What is the first line of the holy book?|There is one God|Be strong|Go home|Ik Onkar.
Which temple feeds up to 100,000 people a day?|The Golden Temple in Amritsar|St Paul’s|Borobudur|It is free for all faiths.
What does Kaur mean, for women?|Princess|Flower|Star|Singh means lion.`),
r('Jewish ideas: covenant and life','Choose life.','star-of-david',`
is a covenant in Judaism|God’s promise to Abraham, the law given to Moses|Both sides make a promise.
is a way to keep Shabbat|lighting candles, resting, eating together|It begins on Friday at sunset.`,`
covenant = a deep promise between God and people
Torah = the first five books of the Bible
mitzvot = the 613 commands
Shekhinah = God’s presence in the world
kosher = allowed under Jewish law
pikuach nefesh = saving a life comes before nearly every other law
Talmud = the great book of Jewish debate`,`
Can a Jewish doctor work on Shabbat?|Yes, to save a life|No|Only at night|This is pikuach nefesh.
What prayer is said morning and night?|The Shema|The Kaddish|The Lord’s Prayer|Hear, O Israel, the Lord is one.
How do Reform and Orthodox Jews differ?|Reform Jews change some laws for today|They have other books|They do not differ|Women can be Reform rabbis.
What does he who saves one life save?|The whole world|Money|A king|It is in the Talmud.
What is Yom HaShoah?|A day to remember the Holocaust|New Year|A wedding|A siren sounds across Israel.`),
r('Families and marriage today','Many shapes of home.','houses',`
is a kind of family|nuclear, extended, single-parent, blended, same-sex parents|Families come in many shapes.
is a legal way to join two people in the UK|marriage, a civil partnership|There are papers to sign.`,`
nuclear family = parents and their children
extended family = with grandparents, aunts and uncles
cohabitation = living together without being married
annulment = when a Church says that a marriage was never valid
civil partnership = a legal bond that is not a marriage
vow = a serious promise
polygamy = having more than one husband or wife, which is against UK law`,`
Since when can same-sex couples marry in England?|2014|1967|1999|It began in Scotland that year too.
Do all churches hold same-sex weddings?|No, each decides|Yes|None do|Quakers and Methodists do. The Catholic Church does not.
What do many faiths say marriage is for?|Love, children, faith and support|Money|A party|They call it a gift.
Why do some faiths allow divorce?|It may be better than living in pain|It is quick|It is fun|Others say that vows are for life.
What must be true for a marriage to be legal here?|Both freely agree, and both are 18 or over|The parents want it|There is a ring|A forced marriage is a crime.`),
r('Equal? Women and men in faith','Who may lead?','balance-scale',`
is an argument for women as leaders|all are one in Christ, women saw the empty tomb first, skill has no sex|Some use the same book to argue.
is an argument used against women as priests|Jesus chose twelve men, it is an old tradition|The Catholic and Orthodox Churches say this.`,`
gender equality = the same rights and respect for all
sexism = unfair treatment because of sex
tradition = the way it has long been done
vicar = a priest in the Church of England
imam = a leader of prayer in a mosque
rabbi = a Jewish teacher and leader
patriarchy = a society run by men`,`
When did the Church of England first ordain women as priests?|1994|1894|2020|The first woman bishop was in 2015.
Who was Muhammad’s first wife, a rich trader?|Khadijah|Fatimah|Aisha|She was the first Muslim.
Who became the first woman to lead the Church of England?|Sarah Mullally|Libby Lane|Justin Welby|She was named Archbishop of Canterbury in 2025.
Which Muslim woman led men and women in prayer in New York in 2005?|Amina Wadud|Malala|Nadiya|Not all Muslims agreed with her.
What is a fair way to write about this?|Say: some... others... because...|Say: they all think...|Leave it out|No faith speaks with one voice.`),
r('When does life begin, and end?','Hard questions, gently.','baby',`
is a reason some give against abortion|life is sacred, life begins at conception, adoption is an option|Many Catholics hold this view.
is a reason some give for allowing abortion|a risk to her health, it is her body and choice, a very hard case|Many humanists hold this view, and so do some believers.`,`
sanctity of life = life is holy and belongs to God
quality of life = how good or painful life is
abortion = ending a pregnancy
euthanasia = ending a life to stop suffering
hospice = a place that cares for people who are dying
viable = able to live outside the womb
conception = when sperm and egg join`,`
What is the usual legal limit for abortion in Great Britain?|24 weeks|40 weeks|1 week|There are a few exceptions after that.
Is euthanasia legal in the UK?|No|Yes|Only on Sundays|Parliament has debated assisted dying for some very ill adults, but a bill for England and Wales ran out of time in 2026.
Who began the modern hospice movement?|Cicely Saunders|Florence Nightingale|Mother Teresa|You matter because you are you, she said.
Why do people of the same faith disagree?|They weigh rules, love and cases in their own way|They cannot read|They are not real believers|Be kind, as this may be close to home for someone.
Where can someone find help with these questions?|A doctor, a trusted adult or a helpline|Only online comments|Nowhere|No one should face it alone.`),
r('Whose Earth is it?','Guard it, or use it?','seedling',`
is a faith idea about the Earth|we are khalifahs, tread lightly, the world is God’s garden|Many faiths ask us to care.
is an action to help the Earth|a church with solar panels, a tree-planting day, a green mosque|Belief can become action.`,`
khalifah = a guardian of the Earth in Islam
stewardship = caring for the world on behalf of God
Laudato Si’ = the Pope’s 2015 letter on the environment
ahimsa = not harming any living thing
natural resources = things from nature that we use
speciesism = thinking humans matter more than other animals
awe = wonder mixed with a little fear`,`
Which UK mosque is a famous green building?|Cambridge Central Mosque|The Blue Mosque|Al-Aqsa|Its wooden columns look like trees.
What did Francis of Assisi call the sun?|Brother|Master|Fire|And the moon was his sister.
What do many Hindus in India protect?|The river Ganges, and cows|Cars|Only gold|Yet the river is badly polluted.
What does Peter Singer argue?|Animals can suffer, so they count|Animals are toys|Only cats matter|He is a philosopher, not a priest.
Which question is about ethics?|Should we fly on holiday?|How far is Spain?|What is a jet?|It asks about right and wrong.`),
r('Why do bad things happen?','No quick answers.','cloud-with-rain',`
is moral evil|theft, bullying, war|People choose it.
is natural evil or suffering|an earthquake, a flood, a disease|No one chose it.`,`
moral evil = harm that people do
natural evil = harm from nature
theodicy = a way to explain why God lets evil happen
free will = being able to choose
Job = a good man in the Bible who suffers
soul-making = the idea that hard times help us to grow
atheist = a person who does not believe in God`,`
What does the free will answer say?|Love must be free, so we can choose wrong too|God is asleep|Evil is not real|It does not explain earthquakes so well.
What does Islam say about suffering?|It may be a test|It is random|It is always a punishment|After hardship comes ease.
What does an atheist say about it?|It is a reason to doubt a loving God|It proves God|Nothing|We must fix it ourselves.
What does God answer to Job?|Were you there when I made the Earth?|Sorry|Go away|It is a mystery, not a sum.
What helps most when a friend is suffering?|Being there|A clever theory|Silence and distance|Job’s friends were best when they sat with him.`),
r('Arguments for and against God','Cause, design, evil, science.','thinking-face',`
is an argument for God|the world needs a first cause, the eye looks designed, people have had visions|Believers use these.
is an argument against God|there is too much suffering, science can explain it, no one has seen proof|Atheists use these.`,`
first cause = the idea that something must have started it all
design argument = the world is too complex to be chance
revelation = God being shown to people
enlightenment = seeing how things truly are
agnostic = a person who is not sure about God
theist = a person who believes in God
illusion = something that seems real but is not`,`
Who used a watch to argue for a maker?|William Paley|Richard Dawkins|Karl Marx|A watch needs a watchmaker.
What did Aquinas ask?|What caused the first thing?|What is for tea?|Who am I?|His answer was: God.
How did Darwin challenge the design argument?|Natural selection can build an eye|He found a watch|He prayed|Many Christians accept both.
What is a vision?|Seeing something holy that others do not see|A plan|Good eyes|Saul met one on the road to Damascus.
What did Hume ask about miracles?|Which is more likely: a miracle, or a mistake?|When?|Who paid?|He thought that a mistake is always more likely.`),
r('Think and argue: the 12-mark answer','Two sides, then you.','memo',`
is a phrase for the other side|however, on the other hand, some would disagree|It shows balance.
is a phrase for your judgement|overall, the strongest reason is, I am more convinced by|It shows thinking.`,`
statement = the idea you must discuss
evaluate = weigh up how strong something is
counter-argument = the reply from the other side
source of authority = a holy book or a leader
justified conclusion = an ending with a reason
teaching = what a faith says
perspective = a point of view`,`
What must a 12-mark answer have?|Both sides, teachings and a conclusion|One side|Only quotes|Name the faiths you use.
How long must a quote be?|A few words are fine|A page|Exactly 20 words|Love your neighbour will do.
What is a weak argument?|It is wrong because it is bad|It breaks a promise|It harms people|It goes round in a circle.
How do you show that a reason is strong?|It fits facts and answers the critics|It is long|It is old|Say why.
Can you pass if you disagree with your teacher?|Yes|No|Maybe not|Reasons get marks, not beliefs.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term: crime, peace, rights ---- */
r('Crime: why, and what then?','Pay back, protect, put right.','judge',`
is an aim of punishment|retribution, deterrence, reform, protection|Each asks for something different.
is a cause of crime|poverty, addiction, greed, a bad upbringing|Many causes work together.`,`
retribution = getting your own back
deterrence = putting others off
reformation = helping a person to change
restorative justice = when a criminal meets the victim
community service = unpaid work for the town
hate crime = a crime against someone for who they are
corporal punishment = causing pain as a punishment`,`
Which aim says an eye for an eye?|Retribution|Reform|Protection|Jesus said: turn the other cheek.
What is a prison for?|People do not agree: protect, punish or reform|To make money|To teach art|What do you think?
What does restorative justice do well?|Many victims feel heard, and fewer reoffend|It is quick|It hides|It must be the victim’s choice.
Which Quaker changed Newgate Prison?|Elizabeth Fry|Emily Davison|Mary Seacole|She was on the £5 note.
What do many Christians say about criminals?|Hate the sin, but love the sinner|Lock them up for ever|Forget them|Jesus forgave a thief on the cross.`),
r('The death penalty','Can the state take a life?','candle',`
is an argument for the death penalty|it protects others for good, some think it puts others off, a life for a life|Some people believe this.
is an argument against the death penalty|the wrong person may die, only God can take life, killing is always wrong|Some people believe this.`,`
capital punishment = the death penalty
execution = killing someone as a punishment
miscarriage of justice = when the wrong person is found guilty
pardon = to be forgiven by law
sanctity of life = life is holy
abolish = put an end to
utilitarian = choosing what brings the most good to the most people`,`
When was the last hanging in the UK?|1964|1864|2004|It was ended for murder in 1965, and for all crimes in 1998.
Who was hanged in 1953 for a shooting that his friend did?|Derek Bentley|Guy Fawkes|Dr Crippen|He was cleared 45 years later.
What does the Catholic Church teach now?|It is never right|It is always right|It is up to you|Pope Francis changed the wording in 2018.
Does the death penalty lower the murder rate?|The evidence does not show that it does|Yes, for sure|By half|Some US states with it have higher rates.
What does Sharia allow a victim’s family to do?|Forgive, and take a payment in place of a death|Nothing|Run the court|The Qur’an praises those who forgive.`),
r('Peace and war','Blessed are the peacemakers.','dove',`
is a condition for a just war|a just cause, a last resort, a fair chance of winning, no harm to civilians|Aquinas and others set these out.
is a way to make peace without war|talks, sanctions, a peace march, mediation|No one needs to die.`,`
pacifism = the belief that all war is wrong
just war theory = rules for when a war can be right
holy war = a war fought for a faith
lesser jihad = the struggle to defend Islam
greater jihad = the inner struggle to be good
reprisal = hitting back
conscientious objector = a person who will not fight for reasons of belief`,`
Which Christians are pacifists?|Quakers|All of them|None|Their Peace Testimony is from 1660.
Which jihad did Muhammad call the greater?|The struggle with yourself|The fight with a sword|A race|Getting up to pray counts!
What does Jesus say about enemies?|Love them|Fear them|Beat them|It is in Matthew 5.
Why do some say that no modern war can be just?|Weapons kill too many civilians|It is too dear|It is slow|What do you think?
Who left the army’s side to save lives without a gun?|Desmond Doss|Lord Kitchener|Napoleon|He was a Christian medic in World War II.`),
r('Terror, protest and weapons','When is it right to fight?','warning',`
is a peaceful protest|a march, a petition, a sit-in, a boycott|It is legal in the UK within limits.
is violent and against the law|a bomb, a riot, an attack on people|No major faith supports terror.`,`
terrorism = violence to scare people for a cause
extremism = views so far out that they reject others’ rights
weapons of mass destruction = nuclear, chemical and germ weapons
deterrent = something so strong that no one dares to attack
civil disobedience = breaking a law peacefully because it is unjust
radicalisation = being drawn into extreme views
boycott = refusing to buy or use`,`
Who used peaceful protest to win civil rights?|Martin Luther King|Stalin|Al Capone|He was a Baptist minister.
What did most Muslim leaders say after 9/11?|This is against Islam|Nothing|Well done|To kill one person is like killing all, says the Qur’an.
Does the UK have nuclear weapons?|Yes, on submarines|No|Only in museums|Many churches say that it should not.
What should you do if a friend is being drawn into hate?|Tell an adult you trust|Join in|Keep it secret|Someone may be using them.
What did the Suffragettes and King disagree on?|Whether to damage property|Whether to vote|Whether to sing|How far is too far?`),
r('Rights and responsibilities','Everyone, everywhere, equal.','globe-with-meridians',`
is a human right|a fair trial, education, freedom of belief, no torture|It is in the 1948 Declaration.
is a responsibility|letting others speak, paying tax, obeying fair laws|Rights need them.`,`
Universal Declaration = the UN list of rights from 1948
social justice = a fair share for all
liberation theology = the idea that God sides with the poor
asylum = safety in another country
censorship = stopping people from saying or seeing things
freedom of religion = the right to follow any faith, or none
dignity = the worth of each person`,`
Who led the writing of the Declaration?|Eleanor Roosevelt|Winston Churchill|Gandhi|It has been put into over 500 languages.
What did Oscar Romero do?|Spoke up for the poor in El Salvador|Won a race|Wrote songs|He was shot at the altar in 1980.
Can you change your religion?|Yes, it is a human right|No|Only once|In some countries it is still very dangerous.
Do rights ever clash?|Yes, such as free speech and safety|Never|Only in films|Courts have to weigh them.
Which line sums up many faiths?|Treat others as you would like to be treated|Win at all costs|Trust no one|It is called the Golden Rule.`),
r('Rich and poor','Can a rich person be good?','coin',`
is a cause of poverty|war, debt, unfair trade, drought, low pay|People do not choose it.
is a way that faith groups fight poverty|a food bank, Fairtrade in church, zakah, a loan with no interest|They want lasting change.`,`
relative poverty = having much less than people around you
absolute poverty = not having food, water or a home
exploitation = using people unfairly
human trafficking = moving people to use them as slaves
interest = extra money paid on a loan
fair wage = enough to live on
charity = giving help to those in need`,`
What did Jesus tell the rich young man?|Sell what you have and give to the poor|Save more|Buy a camel|He went away sad.
What does the Qur’an say about interest?|It is not allowed|It is good|It is 2.5%|Islamic banks share the profit in another way.
What did the widow give in the temple?|Two tiny coins, all she had|Gold|Nothing|Jesus said that she gave the most.
What is a better answer than one gift?|Changing what makes people poor|A bigger gift|None|Why are they poor? asked Hélder Câmara.
What does a loan shark do?|Lends at huge rates and scares people|Swims|Gives|Credit unions are a safer way.`),
r('Racism, prejudice and faith','No Arab is above a non-Arab.','raised-fist',`
stood against racism|Desmond Tutu, Rosa Parks, Trevor Huddleston, Martin Luther King|Their faith gave them courage.
is a form of racism|hurtful names, not getting a job because of your skin, a ban on moving in|It harms people.`,`
racism = treating people badly because of race
prejudice = judging before you know
discrimination = acting on prejudice
positive action = helping a group that has been left out
antisemitism = hatred of Jews
Islamophobia = hatred or fear of Muslims
ally = someone who stands with you`,`
Which law protects people in Britain today?|The Equality Act 2010|The Riot Act|The Corn Laws|It covers race, faith, sex, age and more.
What did Muhammad say in his last sermon?|No race is above another|Go to war|Be rich|All are from Adam.
How have churches failed in the past?|Some backed slavery and apartheid|They never have|They were shut|Some have now said sorry.
What did Paul write to the Galatians?|You are all one in Christ Jesus|Keep apart|Jews only|Neither slave nor free, male nor female.
What do you do if you hear a racist joke?|Do not laugh, say it is not okay, back the person up|Laugh|Film it|Then tell someone.`),
r('Forgiveness','Can you forgive what cannot be forgiven?','heart-on-fire',`
is true of forgiveness|it can free the victim, it does not mean forgetting, it takes time|It is a choice.
is not what forgiveness means|saying it did not matter, no justice, you must be friends again|People often mix these up.`,`
forgiveness = letting go of anger at someone who hurt you
repentance = being truly sorry and turning round
mercy = being kind when you could punish
grudge = anger that you hold on to
reconciliation = becoming friends again
Truth and Reconciliation = South Africa’s way to face the past
confession = telling God or a priest what you did wrong`,`
How many times did Jesus say to forgive?|Seventy-seven, or seventy times seven|Once|Seven|He meant: do not count.
Who forgave the IRA bombers who killed his daughter Marie in 1987?|Gordon Wilson|Ian Paisley|John Major|He said that he bore no ill will.
Who led South Africa’s Truth and Reconciliation Commission?|Desmond Tutu|Nelson Mandela|Steve Biko|There is no future without forgiveness, he wrote.
Must a victim forgive?|No one can force them|Yes, by law|Yes, at once|Faith may ask it, but it must be free.
What is Yom Kippur for?|Saying sorry to God and others|A feast|A race|First you must put it right with the person.`),
r('Religion in Britain now','More faiths, more none.','cityscape',`
is a sign that religion matters in Britain|bishops in the House of Lords, faith schools, Christmas as a holiday|It has deep roots.
is a sign that Britain is more secular|fewer people in church, more non-religious funerals, shops open on Sunday|Life has changed.`,`
census = a count of all the people every ten years
secular = not religious
pluralism = many beliefs side by side
humanist = a person who lives well without a god
interfaith = between faiths
established church = the official church of a country
no religion = the box that 37% ticked in 2021 in England and Wales`,`
What share of people in England and Wales ticked Christian in 2021?|46%|90%|10%|It was the first time under half.
How many ticked Muslim?|6.5%|30%|0.5%|It is the second biggest faith.
What does an interfaith group do?|Meets, eats and works together|Joins all faiths into one|Argues|You do not have to agree.
What do humanists offer?|Weddings, namings and funerals with no god|Mass|Nothing|They focus on this life.
Is Britain a Christian country? What is fair?|It depends what you mean|Yes, full stop|No, full stop|Law, history, people and values all differ.`),
r('Meaning without God?','One life. Make it count.','light-bulb',`
is a humanist idea|think for yourself, this is the only life we have, be good for its own sake|Reason and kindness guide them.
is an idea that needs a god|prayer is heard, scripture is holy, we will be judged after death|Humanists do not share it.`,`
humanism = living well with reason and kindness, and no god
reason = clear thinking
empathy = feeling what others feel
conscience = the voice inside that says right or wrong
absolute morality = some things are always wrong
situation ethics = do the most loving thing in each case
Happy Human = the sign of humanists`,`
Where do humanists get their morals?|From reason, empathy and what helps people|From a holy book|From nowhere|Think of the results.
What did the philosopher Epicurus say about death?|Where death is, I am not|It is a door|It is cold|So do not fear it.
What does situation ethics ask?|What is the most loving thing to do?|What is the rule?|What is the price?|Joseph Fletcher wrote about it.
Can religious and non-religious people work together?|Yes, on hunger, peace, climate and more|No|Only online|They often do.
What gives your life meaning?|There is more than one good answer|42|Nothing|People, making things, helping, wonder.`),
r('Holy words','How do you read an old book?','scroll',`
is a sacred text|the Bible, the Qur’an, the Vedas, the Torah|Believers treat it with great care.
is a way to show respect to a sacred text|keeping it on a high shelf, washing your hands, not marking the pages|Each faith has its own way.`,`
scripture = holy writing
interpretation = working out what a text means
translation = putting words into another language
context = the time and place it came from
inspired = guided by God
parable = a short story with a deep meaning
metaphor = saying one thing is another to make a point`,`
How many books does a Protestant Bible have?|66|27|114|39 in the Old Testament and 27 in the New.
How many surahs has the Qur’an?|114|66|30|They go mostly from long to short.
Why do Muslims learn it in Arabic?|They believe that those are God’s exact words|It is easy|It is short|Other languages only give the meaning.
What is a good question to ask an old text?|What did it mean then, and what might it mean now?|Is it long?|Who drew it?|Both matter.
What happens to an old Torah scroll?|It is buried|It is sold|It is burned|Like a person.`),
r('Big RE quiz','Ready for Year 11?','trophy',`
is a place of worship|a mosque, a synagogue, a gurdwara, a mandir|People meet and pray there.
is a holy city or place|Mecca, Jerusalem, Bodh Gaya, Varanasi|Pilgrims travel there.`,`
pilgrim = a person on a holy journey
creed = a short statement of belief
prophet = a person who speaks for God
ritual = an act done in a set way
martyr = a person who dies for a belief
meditation = calming and training the mind
eternal = with no beginning and no end`,`
Which three faiths look back to Abraham?|Judaism, Christianity, Islam|Hinduism, Buddhism, Sikhism|All six|They are called Abrahamic.
Which word means the oneness of God in Islam?|Tawhid|Tawaf|Tawrat|Tawaf is walking round the Ka’bah.
Which faith has no creator God?|Buddhism|Islam|Judaism|It looks at the mind.
What is the Shema?|A Jewish prayer|A dance|A feast|Hear, O Israel.
What is the best habit in RE?|Listen first, then ask|Win|Laugh|You can respect a person and still disagree.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].re.days=1;
}
