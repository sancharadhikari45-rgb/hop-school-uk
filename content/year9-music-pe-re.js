/* YEAR 9 MUSIC, PE AND RE (ages 13 to 14). 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',9), {wk:p,back:pb}=KIT.weeks('pe',9), {wk:r,back:rb}=KIT.weeks('re',9);
COURSE[9]=COURSE[9]||{};
COURSE[9].music=[
/* ---- autumn term: from Bach to soul ---- */
m('Listen like a musician','MAD T SHIRT: eight things to hear.','ear',`
is about speed|allegro, adagio, presto, accelerando|It is the tempo.
is about loud and soft|forte, piano, crescendo, mezzo-forte|It is the dynamics.
is about how notes are played|staccato, legato, accent|It is the articulation.`,`
melody = the tune
articulation = how each note is played
dynamics = loud and soft
texture = how many layers there are
timbre = the colour of a sound
tonality = major, minor or something else
tempo = the speed of the beat`,`
What does adagio mean?|Slow|Fast|Loud|Presto is very fast.
What does the H in MAD T SHIRT stand for?|Harmony|Horn|Hits|Melody, articulation, dynamics, tempo, structure, harmony, instruments, rhythm, texture.
What does diminuendo mean?|Getting softer|Getting faster|Getting higher|Crescendo is the other way.
Which is the best sentence about a song?|The strings swell, so the hope feels bigger|It is good|It is loud|Say what you hear and what it does.
What does timbre tell apart?|A flute and a violin on the same note|High and low|Fast and slow|You say it: tam-ber.`),
m('Rhythm games','Two beats at war.','drum',`
is a rhythm trick|syncopation, a triplet, a dotted note, a polyrhythm|It makes you want to move.
is a length of note|a crotchet, a minim, a quaver, a semibreve|It is how long it lasts.`,`
syncopation = stress on the off-beat
polyrhythm = two rhythms at the same time
triplet = three notes in the time of two
ostinato = a pattern that goes on and on
cross-rhythm = rhythms that pull against each other
time signature = how many beats in a bar, and what kind
anacrusis = notes before the first full bar`,`
How many crotchets last as long as a semibreve?|4|2|8|It is a whole bar of 4/4.
How long is a dotted crotchet?|1½ beats|2 beats|½ a beat|A dot adds half as much again.
How many quavers fill a bar of 6/8?|6|8|3|They go in two groups of three.
What is 3 against 2?|A polyrhythm|A score|A chord|Try to clap: nice cup of tea.
Which style leans on beats 2 and 4?|Rock and pop|A waltz|A march|It is called the backbeat.`),
m('Scales and modes','Seven doors to seven moods.','musical-keyboard',`
is a kind of scale|major, minor, pentatonic, blues, chromatic|Each has its own steps.
is a mode|Dorian, Mixolydian, Lydian, Phrygian|They are very old.`,`
scale = notes in order going up or down
mode = a scale with its own mood
semitone = the smallest step on a piano
tone = two semitones
pentatonic = a scale with five notes
chromatic = using all twelve notes
key signature = sharps or flats at the start`,`
What are the steps of a major scale?|T T S T T T S|T S T T S T T|S S T T S S T|T is a tone, and S is a semitone.
How many sharps are in G major?|1|0|2|It is F sharp.
How many flats are in F major?|1|0|3|It is B flat.
Which is the relative minor of C major?|A minor|C minor|E minor|They share the same notes.
Which folk song is in the Dorian mode?|Scarborough Fair|Happy Birthday|Jingle Bells|It is minor, with one bright note.`),
m('Chords that go somewhere','Home, away, nearly home, home.','musical-score',`
is a cadence|perfect, plagal, imperfect, interrupted|It ends a phrase.
is a kind of chord|major, minor, diminished, augmented|It is a stack of notes.`,`
triad = a chord of three notes
inversion = a chord with a new note at the bottom
cadence = two chords that end a phrase
dominant seventh = a chord that wants to go home
tonic = the home note or chord
modulation = moving to a new key
broken chord = chord notes one after the other`,`
Which chords make a perfect cadence?|V to I|IV to I|I to V|It sounds finished.
Which cadence sounds like Amen?|Plagal|Perfect|Interrupted|It goes IV to I.
What are chords I, IV and V in C major?|C, F and G|C, D and E|A, B and C|Hundreds of songs need only these.
What are the notes of A minor?|A, C, E|A, B, C|A, D, F|Miss one out each time.
Which four chords are in countless pop songs?|I, V, vi, IV|I, II, III, IV|vii, vi, v, iv|In C, it is C, G, Am, F.`),
m('Hip-hop: a new voice','The Bronx, 1973.','microphone',`
is one of the four parts of hip-hop|DJing, MCing, breaking, graffiti|It is a whole culture.
is a tool of a DJ|two turntables, a mixer, vinyl|They made something new from old records.`,`
MC = the person who raps
flow = how the words ride the beat
break = the part with just drums
scratching = moving a record by hand
sample = a piece of another record used again
bars = lines of rap
cypher = a circle where people take turns`,`
Who threw the party where hip-hop began?|DJ Kool Herc|Jay-Z|Stormzy|It was in the Bronx on 11 August 1973.
What did he do with two copies of a record?|Made the drum break go on and on|Broke them|Sold one|The dancers loved it.
What was the first big rap hit?|Rapper’s Delight|Lose Yourself|Bohemian Rhapsody|It came out in 1979.
Which rapper won a Pulitzer Prize for music in 2018?|Kendrick Lamar|Eminem|Drake|It was for the album DAMN.
Where is the rhyme in “cold” and “told”?|At the end|In the middle|There is none|Rappers love inner rhymes as well.`),
m('Sampling and beats','Take a bit, and flip it.','headphone',`
is something you can do to a sample|chop it, loop it, pitch it up, play it backwards|Make it yours.
is a machine for making beats|a drum machine, a sampler, a sequencer|Hands on pads.`,`
sampler = records sounds and plays them back
BPM = beats per minute
quantise = snap notes onto the beat
swing = notes that are a bit late on purpose
808 = a famous drum machine with a deep boom
clearance = getting leave to use a sample
interpolation = playing a tune again and not copying the record`,`
How long is one beat at 60 BPM?|1 second|6 seconds|½ a second|At 120 it is half a second.
Which drum break has been sampled thousands of times?|The Amen Break|The Lunch Break|The Moon Break|It is about 6 seconds long, from 1969.
Who made a whole album on a sampler called Donuts?|J Dilla|Mozart|Adele|He was a master of swing.
Do you need to ask before you sell a song with a sample?|Yes|No|Only if it is long|The law protects the maker.
What part do most beats start with?|Kick, snare, hi-hat|Violin, harp|Bells|Kick on 1, and snare on 2 and 4.`),
m('Baroque','Gold curls and busy hands.','violin',`
is a Baroque composer|Bach, Handel, Vivaldi, Purcell|It was about 1600 to 1750.
is a Baroque sound|a harpsichord, a trumpet with no valves, lots of trills|It is never still.`,`
Baroque = music from about 1600 to 1750
harpsichord = keys that pluck the strings
ground bass = a bass tune that goes round and round
fugue = one tune that chases itself
basso continuo = the bass and chords that never stop
terraced dynamics = sudden loud or soft, with no slide
ornament = a pretty extra note`,`
Who wrote The Four Seasons?|Vivaldi|Bach|Mozart|He taught music to orphan girls in Venice.
Who wrote Messiah, with the Hallelujah chorus?|Handel|Bach|Beethoven|He wrote it in just 24 days.
Whose Canon has the same eight bass notes all through?|Pachelbel|Purcell|Vivaldi|You hear it at weddings.
How many children did J. S. Bach have?|20|2|7|Only ten of them grew up.
Can a harpsichord get slowly louder?|No, it plucks each note the same|Yes|Only when old|That is why the piano was such news.`),
m('The Classical era','Balance, order, and a good joke.','crown',`
is a Classical composer|Haydn, Mozart|It was about 1750 to 1820.
is a Classical idea|neat question and answer phrases, clear tunes, a balanced shape|It is like a tidy garden.`,`
symphony = a big piece for orchestra in four parts
sonata form = show it, change it, bring it back
string quartet = two violins, a viola and a cello
concerto = a soloist with an orchestra
movement = one part of a long piece
cadenza = a show-off solo
patron = a rich person who pays an artist`,`
How old was Mozart when he began to compose?|About 5|About 15|About 25|He toured Europe as a child.
Which symphony has a sudden loud bang?|Haydn’s Surprise|Mozart’s 40th|Beethoven’s 5th|Perhaps it was to wake them up.
What are the three parts of sonata form?|Exposition, development, recapitulation|Verse, chorus, bridge|Start, stop, go|It is home, away, home.
How old was Mozart when he died?|35|75|55|He wrote over 600 works.
Which was a new instrument then?|The piano|The electric guitar|The lute|It could play soft and loud.`),
m('Beethoven','Da da da DUM.','high-voltage',`
is true of Beethoven|he went deaf, he wrote nine symphonies, he counted 60 beans for his coffee|He was not easy to live with.
is not true of Beethoven|he wrote only happy songs, he was born in London|He was from Bonn, in Germany.`,`
motif = a very short idea that comes back
theme and variations = a tune, then changed again and again
sforzando = a sudden strong accent
Ode to Joy = the big song in his Ninth
deaf = not able to hear
Romantic era = music of strong feelings, from about 1820
genius = someone with a huge gift`,`
How many notes are in the famous motif of the Fifth?|4|40|2|Three short and one long.
What did he do at the first night of the Ninth?|He could not hear the clapping|He fell off|He sang|Someone turned him round to see it.
What did he use when he could not hear?|He felt the piano shake|A phone|Nothing|He heard it all in his mind.
What is new about the Ninth Symphony?|It has singers in it|It is silent|It has guitars|No big symphony had done that before.
Whose name did he scratch off the Third?|Napoleon|Mozart|The King|He was angry when Napoleon made himself emperor.`),
m('Romantic music','Bigger, wilder, sadder.','broken-heart',`
is a Romantic composer|Chopin, Tchaikovsky, Clara Schumann, Brahms|It was the 1800s.
is a Romantic subject|a lost love, a storm, a ghost story, a homeland|Feelings came first.`,`
rubato = giving and taking time for feeling
programme music = music that tells a story
nocturne = a dreamy night piece
Lied = a German song for voice and piano
virtuoso = an amazing player
nationalism = being proud of your land, in music
chromatic = using notes outside the key`,`
Who wrote Swan Lake and The Nutcracker?|Tchaikovsky|Chopin|Haydn|He was Russian.
Who wrote mostly for the piano?|Chopin|Wagner|Verdi|He left Poland at 20 and never went back.
Who was a star pianist and raised seven children?|Clara Schumann|Nannerl Mozart|Adele|Her husband was Robert.
Who made people faint at his concerts?|Franz Liszt|J. S. Bach|Holst|They fought over his gloves!
Which song by Schubert has a galloping piano?|The Erl King|The Trout|Ave Maria|A father rides in the night with a sick child.`),
m('Rock ’n’ roll to the Beatles','Turn it up. Mum hates it!','guitar',`
is a rock ’n’ roll star|Chuck Berry, Little Richard, Elvis Presley, Sister Rosetta Tharpe|They were the 1950s.
is a Beatle|John, Paul, George, Ringo|They were from Liverpool.`,`
rock ’n’ roll = fast blues with a back beat
riff = a short catchy phrase on repeat
twelve-bar blues = three chords over twelve bars
walking bass = a bass line that steps along
double tracking = recording the same voice twice
feedback = a howl from a loud guitar
album = a set of songs sold together`,`
Who played gospel on electric guitar before Elvis?|Sister Rosetta Tharpe|Dolly Parton|Adele|She is called the godmother of rock ’n’ roll.
What did the Beatles do for the first time on Tomorrow Never Knows?|Used tape loops and backwards sound|Sang in tune|Played loud|It was 1966.
Who was the Beatles’ producer?|George Martin|Simon Cowell|Quincy Jones|People call him the fifth Beatle.
Why did the Beatles stop touring in 1966?|The screaming was too loud to hear|They ran out of songs|Ringo left|They turned to the studio.
Which American music did British bands copy?|Blues|Opera|Country only|Then they sold it back.`),
m('Motown and soul','The sound of young America.','automobile',`
is a Motown star|Stevie Wonder, Diana Ross, Marvin Gaye|The label was from Detroit.
is a sign of soul music|a voice like church, horn stabs, call and response|You feel it in your chest.`,`
soul = gospel feeling with love songs
Motown = a record label from Detroit, the Motor City
gospel = church music from Black Americans
melisma = many notes on one syllable
backing vocals = the voices behind the singer
horn section = trumpet, trombone and sax
label = a firm that makes and sells records`,`
Who started Motown with a loan of $800?|Berry Gordy|Elvis|Prince|He ran it like a car factory.
Who sang Respect?|Aretha Franklin|Diana Ross|Whitney Houston|It became a song for women’s and Black rights.
Who was the Godfather of Soul?|James Brown|Stevie Wonder|Sam Smith|He put it all on the one!
Which hit asks for peace in 1971?|What’s Going On|My Girl|Baby Love|Marvin Gaye had to fight to get it released.
What was Wigan Casino famous for in the 1970s?|All-night Northern Soul dances|Opera|Chess|Fans hunted for rare records.`),
m('A winter concert','Check the mics. Breathe.','christmas-tree',`
should be done before the concert|a sound check, a set list, tuning up|Get there early.
should be done in the concert|look up, keep going after a slip, smile, bow|They do not know your mistake.`,`
set list = the songs in order
sound check = testing the sound before the show
monitor = a speaker so that players can hear
encore = one more song
rehearsal = a practice together
stage presence = how you hold a crowd
front of house = where the audience is`,`
What is the best song to end on?|Your strongest|Your weakest|The longest|Start with a good one, too.
You play a wrong note. What do you do?|Carry on|Stop and say sorry|Start again|Most people will not notice.
What makes a mic howl?|It is too near its own speaker|It is cold|It is sad|That is feedback. Step away.
Which carol was sung from both trenches at Christmas 1914?|Silent Night|Jingle Bells|Last Christmas|Stille Nacht is the German name.
What do you do with nerves?|Breathe out slowly and look at one friendly face|Run|Hold your breath|Even stars feel them.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: screen, street and studio ---- */
m('Film music: the leitmotif','Two notes, and you see a shark.','shark',`
makes a scene feel tense|a low drone, a ticking beat, shaky strings, silence|Your heart speeds up.
makes a scene feel heroic|brass, a big leap up, a strong march|You sit up tall.`,`
leitmotif = a tune that stands for a person or idea
underscore = music under the talking
diegetic = music the people in the film can hear
non-diegetic = music only we can hear
Mickey Mousing = music that copies each move
click track = a beat in the ear to keep in time
spotting = choosing where music goes`,`
Who wrote the music for Star Wars and Jaws?|John Williams|Hans Zimmer|Mozart|He has over 50 Oscar nominations.
Who first used lots of leitmotifs in his operas?|Wagner|Vivaldi|Elton John|One of them lasts about 15 hours over four nights.
A radio plays in a car. What sort of music is it?|Diegetic|Non-diegetic|Baroque|They can hear it, too.
What is the best way to make a jump scare?|Silence, then a crash|Loud all the time|A happy tune|You lean in. Then bang.
Who won an Oscar for the music of Joker?|Hildur Guðnadóttir|John Barry|Rachel Portman|She is from Iceland, and she plays the cello.`),
m('Music for games','It never knows what you will do next.','video-game',`
was a limit in early games|only three or four notes at once, tiny memory, beeps and buzzes|Makers had to be clever.
is possible in games now|a full orchestra, music that changes as you fight, sounds from all sides|It can be as big as a film.`,`
chiptune = music from old game chips
loop = a part that repeats with no gap
adaptive music = music that changes with the play
stinger = a short sound for one event
layering = adding or taking away parts
arpeggio = chord notes one by one, fast
ambient = calm sound for a place`,`
Who wrote the Super Mario theme?|Koji Kondo|John Williams|Hans Zimmer|It is from 1985. It has a Latin feel.
Why did old games use fast arpeggios?|To fake a chord with one voice|To be loud|By mistake|Your ear blends them.
You find a secret. What do you hear?|A stinger|A fugue|A nocturne|Think of the Zelda jingle.
What happens to the music when enemies come near?|A drum layer fades in|It stops for ever|It goes backwards|You feel it before you see them.
Which game tune was the first to win a Grammy, in 2011?|Baba Yetu from Civilization IV|Tetris|Pac-Man|It is the Lord’s Prayer in Swahili.`),
m('Reggae','Leave a space on the one.','palm-tree',`
is Jamaican music|ska, rocksteady, reggae, dub, dancehall|They grew one from another.
is a sound of reggae|off-beat guitar, deep bass, one drop drums, echo|It leans back.`,`
skank = the off-beat guitar chop
one drop = the drum hit on beat three
dub = a remix with bass, echo and space
Rastafari = a faith from Jamaica
toasting = talking over a rhythm
sound system = huge speakers for a street party
riddim = a backing track used by many singers`,`
Who sang One Love and Redemption Song?|Bob Marley|Jimmy Cliff|Sting|He died at just 36.
Which beats does the guitar play?|The off-beats|Beat 1 only|Beats 1 and 3|One AND two AND.
Which came first?|Ska|Reggae|Dancehall|Ska is faster, and it is from the late 1950s.
What did King Tubby turn into an instrument?|The mixing desk|A tub|A drum|He made dub.
What did reggae give to hip-hop?|Sound systems and talking on the mic|Violins|Nothing|Kool Herc came from Kingston.`),
m('Punk, indie and Britpop','Three chords. Now form a band.','sign-of-the-horns',`
is a punk sound|fast, loud, short songs, shouted words|It lasts two minutes. That is plenty.
is a prog rock sound|songs of twenty minutes, odd time signatures, capes and dragons|Punk hated this.`,`
DIY = do it yourself
power chord = just two notes, very strong
distortion = a rough, fuzzy guitar sound
independent label = a small firm that is not one of the giants
fanzine = a magazine made by fans
gig = a live show
frontman or frontwoman = the lead singer`,`
Which punk band sang Anarchy in the UK?|The Sex Pistols|The Beatles|Queen|It was in 1976.
Who sang for the punk band X-Ray Spex?|Poly Styrene|Lily Allen|Kate Bush|She sang about fakes and shops.
Which two bands fought for number one in August 1995?|Blur and Oasis|Queen and Abba|The Clash and The Jam|Blur won that week.
Which bands said no to racism on one stage in 1978?|The Clash and Steel Pulse|Take That and Blue|Wham and Duran Duran|It was Rock Against Racism.
Where did indie get its name?|Independent record labels|India|Indigo|They did it their own way.`),
m('House, techno and the drop','Four to the floor.','mirror-ball',`
is a part of a dance track|a build, a drop, a breakdown, an intro for mixing|It is made for the floor.
is a kind of dance music|house, techno, drum and bass, garage|You know it by the beat and the speed.`,`
four to the floor = a kick on every beat
filter = takes away high or low sound
side-chain = the bass ducks each time the kick hits
synth = makes sound with electricity
breakdown = the beat stops and it calms down
drop = the big moment when it all comes back
beatmatching = making two songs go at one speed`,`
Which city gave us house music?|Chicago|Paris|Leeds|It is named after a club, The Warehouse.
Which city gave us techno?|Detroit|Berlin|Rome|Three school friends began it.
How fast is drum and bass?|About 174 BPM|About 60 BPM|About 100 BPM|House is about 125.
What makes a drop feel big?|The quiet just before it|Playing louder all the time|More words|Contrast is everything.
Which law tried to stop parties with “repetitive beats”?|The Criminal Justice Act 1994|Magna Carta|The Dance Act|People marched against it.`),
m('In the studio','Record, edit, mix, master.','control-knobs',`
is an effect|reverb, delay, chorus, auto-tune|It changes the sound.
is a type of microphone|dynamic, condenser, ribbon|Each has its best use.`,`
DAW = the program you record in
multitrack = each part on its own line
EQ = turn up or down the high, middle and low
reverb = the sound of a space
panning = placing sound left or right
compression = makes loud and soft parts closer
mastering = the last polish before release`,`
Why put the bass and kick in the middle?|They are strong and need both speakers|It is the law|They are shy|Put guitars at the sides.
What does cutting low sound on a voice do?|Takes away rumble|Makes it deep|Makes it faster|Most of it is noise.
Which mic for a loud drum?|A dynamic one|A ribbon one|A phone|It can take the punch.
Who turned the studio into an instrument in the 1960s?|Brian Wilson and George Martin|Bach and Handel|Nobody|Listen to Good Vibrations.
What should you do after an hour of mixing?|Rest your ears|Turn it up|Add ten effects|Tired ears make bad choices.`),
m('West African drumming','The master calls. We answer.','long-drum',`
is a West African drum|the djembe, the dunun, the talking drum|They speak.
is a West African tuned instrument|the kora, the balafon|One has 21 strings, and one has wooden bars.`,`
djembe = a drum shaped like a goblet
kora = a harp with 21 strings
griot = a keeper of stories and songs
call and response = one leads, and all reply
master drummer = leads and gives signals
cyclic = goes round and round
oral tradition = learned by ear, not from paper`,`
What are the three main djembe sounds?|Bass, tone, slap|Ding, dong, bell|High, higher, highest|Use the middle, then the edge.
What does a talking drum copy?|The rise and fall of speech|Birds|Rain|You squeeze its strings.
Who plays the kora in front of kings in story?|A griot|A jester|A vicar|The job passes down in families.
How do players know when to change?|The master plays a signal|They read it|A bell on a phone|Listen hard!
Which star mixed jazz and Yoruba drums into Afrobeat?|Fela Kuti|Bob Marley|Prince|He sang against Nigeria’s army rulers.`),
m('Raga and tala','A mood for each hour of the day.','peacock',`
is an instrument of Indian classical music|the sitar, the tabla, the tanpura, the bansuri|They sit on the floor to play.
is a folk instrument of Nepal|the madal, the sarangi|You hear them in the hills.`,`
raga = a set of notes with a mood and rules
tala = a cycle of beats
drone = one note that never stops
sitar = a long lute with buzzing strings
tabla = a pair of small drums
alap = the slow start with no beat
improvise = make it up as you go, inside the rules`,`
How many beats are in tintal?|16|4|12|It is four groups of four.
Which part comes first?|The alap|The fast end|The drums|The player feels out the raga.
Who made the sitar famous in the West?|Ravi Shankar|A. R. Rahman|Freddie Mercury|He taught George Harrison.
Which people of Nepal sing stories with the sarangi?|The Gandharba|The Sherpa|The Tharu|They carried news from village to village.
What are Indian note names called?|Sargam|Do-re-mi|A to G|Sa Re Ga Ma Pa Dha Ni.`),
m('Write a song: the words','Say one true thing.','memo',`
is a part of a song|verse, chorus, bridge, pre-chorus|Each has its own job.
is a trick with words|rhyme, repetition, a strong image, a question|It makes them stick.`,`
hook = the bit you cannot get out of your head
chorus = the part that comes back the same
verse = tells the story, with new words each time
bridge = a fresh part near the end
half rhyme = nearly rhymes, like home and alone
syllable = one beat of a word
theme = what the song is really about`,`
Which line is stronger?|Your coat is still on the chair|I am very sad|I miss you a lot|A small picture says it all.
What does the chorus usually hold?|The main idea and the title|New facts|Silence|It lifts up, too.
What does a bridge do?|Shows it from a new side|Crosses water|Repeats verse one|Then the last chorus hits harder.
How do you begin when stuck?|Write for ten minutes and do not stop|Wait|Copy a hit|Most of it will be bad. One line will not be.
What should the stress of a word do?|Fit the strong beat|Fight the beat|Vanish|You sing a-BOUT, not A-bout.`),
m('Write a song: the tune','Step, step, leap.','musical-note',`
helps a tune to stick|a small leap then steps back, repeating a phrase, a high note at the best word|Simple wins.
makes a tune hard to sing|huge jumps everywhere, no place to breathe, too wide a range|Think of your friends singing along.`,`
range = from the lowest to the highest note
phrase = a musical sentence
contour = the shape of a tune
passing note = a step between two chord notes
sequence = the same shape higher or lower
countermelody = a second tune that fits the first
topline = the tune and words over a beat`,`
Where do most strong notes of a tune come from?|The chord|Thin air|The drums|Fill in with passing notes.
Which famous leap starts Somewhere Over the Rainbow?|An octave|A step|A third|It reaches for the sky.
What should you do with an idea at once?|Record it on your phone|Trust your memory|Delete it|It will be gone by tea.
How can the chorus feel higher?|Sing it higher than the verse|Whisper|Slow down|Adele does this so well.
What is a good test for a tune?|Can you still hum it tomorrow?|Is it long?|Is it new?|If not, make it simpler.`),
m('Arrange it','Who plays, when, and who waits?','people-hugging',`
adds interest to an arrangement|dropping out the drums, a new harmony, a key change, a solo|Change something every eight bars.
makes it muddy|all playing all the time, two low parts at once|Less is more.`,`
arrangement = who plays what, and when
harmony line = a voice a little above or below the tune
unison = all sing the same note
outro = the end of a song
fill = a short drum burst between parts
dynamics = loud and soft
cover = your own version of a song`,`
What is the easiest harmony?|A third above the tune|A semitone above|Seven octaves up|Stay in the key.
How can the last chorus feel bigger?|Add parts, or go up a key|Take all away|Play it slower|Or stop the band for one line first.
What should the bass player follow?|The kick drum|The singer’s hair|The lights|They lock together.
How many parts should play in verse one?|Few|All|None|Leave yourself somewhere to go.
What did Jeff Buckley do with Hallelujah?|Made a cover many know better than the first|Wrote it|Banned it|Leonard Cohen wrote it.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term: new sounds and your own voice ---- */
m('The shock of the new','They rioted at the ballet.','collision',`
is a composer of the early 1900s|Stravinsky, Debussy, Schoenberg, Holst|They broke the old rules.
is a new idea of that time|clashing chords, twelve-note rows, changing beats, floating harmony|Some people hated it.`,`
dissonance = notes that clash
Impressionism in music = soft, misty sound like a painting
atonal = with no home key
twelve-tone = uses all twelve notes in a row
bitonal = in two keys at once
whole-tone scale = steps with no semitones
premiere = the very first show`,`
Which ballet caused uproar in Paris in 1913?|The Rite of Spring|Swan Lake|Cats|People shouted and threw things.
Who wrote Clair de Lune?|Debussy|Stravinsky|Elgar|It means moonlight.
Who wrote The Planets?|Gustav Holst|Benjamin Britten|Debussy|Mars has five beats in a bar.
Why does Mars sound like war?|A hammering beat in 5 and clashing chords|It has guns in it|It is soft|He finished it as war began in 1914.
Which Black British composer wrote Hiawatha’s Wedding Feast?|Samuel Coleridge-Taylor|Edward Elgar|Scott Joplin|He was a star in 1900.`),
m('Is this music?','Four minutes, thirty-three seconds.','ear',`
has been used to make music|a vacuum cleaner, a typewriter, bits of tape, a piano full of bolts|Any sound will do.
is a way to write music with no notes|a picture score, a list of rules, throwing dice|You decide what it means.`,`
prepared piano = a piano with things between the strings
graphic score = music drawn as shapes
musique concrète = music made from recorded sounds
aleatoric = left partly to chance
minimalism = small patterns that slowly change
found sound = noise from real life
avant-garde = far ahead of its time`,`
What happens in John Cage’s 4’33”?|The player plays nothing|A drum solo|A song about time|You hear the room.
Who made the Doctor Who theme by cutting tape in 1963?|Delia Derbyshire|John Williams|Björk|There was not one synth keyboard in it.
Who wrote Clapping Music for two pairs of hands?|Steve Reich|Philip Glass|Mozart|One of them shifts, bit by bit.
Is it music if nobody planned it?|People disagree. That is the point.|Yes, by law|No, by law|What do you think?
What did Cage put in his piano?|Screws and rubbers|Water|Fish|It then sounded like drums and bells.`),
m('Pop goes global','Seoul, Lagos, San Juan.','globe-showing-asia-australia',`
is a style from Africa that tops charts|Afrobeats, amapiano|Lagos and Johannesburg are calling.
is a style from Asia that tops charts|K-pop, J-pop|Fans learn every move.
is a Latin style that tops charts|reggaeton, bachata|You feel it in your hips.`,`
K-pop = pop from South Korea
Afrobeats = modern pop from Nigeria and Ghana
amapiano = slow house music from South Africa
reggaeton = a beat from Puerto Rico and Panama
idol = a trained K-pop star
fandom = all the fans together
crossover = a hit in a new country or style`,`
Which band was the first K-pop act at number one on the US album chart?|BTS|Blackpink|Big Bang|It was in 2018.
What was the first video to pass one billion views on YouTube?|Gangnam Style|Baby Shark|Despacito|It was by Psy, in 2012.
What sound do you hear in amapiano?|A deep log drum|Bagpipes|A harp|The name means the pianos in Zulu.
Who is a big Afrobeats star?|Burna Boy|Ed Sheeran|Bad Bunny|Wizkid and Tems are others.
Does a hit need to be in English?|No|Yes|Only in the UK|Despacito was in Spanish.`),
m('The music business','Who gets the penny?','money-bag',`
earns money for an artist|gigs, T-shirts, songs in adverts, streams|Streams pay the least for each one.
works behind an artist|a manager, a publisher, a sound engineer, a tour driver|It takes a team.`,`
royalty = money paid each time a song is used
copyright = the maker owns the song
publisher = looks after songs and collects money
advance = money up front that you pay back from sales
streaming = playing without owning
sync = a song used in a film or advert
PRS = collects money for UK songwriters`,`
How much does one stream pay, roughly?|Less than a penny|About £1|About 50p|You need hundreds for a cup of tea.
How long does copyright last in the UK for a tune?|70 years after the writer dies|1 year|For ever|Then it is free for all.
Why did Taylor Swift record her old albums again?|To own the new versions|She forgot them|For practice|She did not own the first recordings.
What must you read before you sign?|The whole contract, with a lawyer|Only page one|Nothing|Many stars got this wrong.
What helps small venues to live?|Going to local gigs|Staying in|Only big arenas|Most stars began in a small room.`),
m('Music and machines','Can a robot write a love song?','robot',`
is a tool that uses AI in music|splitting a song into parts, cleaning up old tapes, picking your next song|It can really help.
is a worry about AI in music|copying a singer’s voice, using songs without asking, no pay for artists|Many musicians have spoken out.`,`
auto-tune = fixes or bends the pitch of a voice
MIDI = messages that tell a synth what to play
theremin = an instrument you play without touching
vocoder = makes a voice sound like a robot
generative AI = makes new things from what it has seen
algorithm = the rules that choose what you hear
prompt = words you type to tell AI what to do`,`
What did AI help to finish in 2023?|The last Beatles song, Now and Then|Beethoven’s Tenth in 1827|The national anthem|It cleaned up John Lennon’s voice from an old tape.
Which song made auto-tune famous in 1998?|Believe by Cher|Hello by Adele|Yesterday|It was meant to be hidden!
What does MIDI send?|Notes and how hard they are hit|Sound itself|Pictures|It has linked instruments since 1983.
How do you play a theremin?|Wave your hands in the air near it|Blow it|Kick it|It is used in spooky films.
What does a machine not have?|A life to sing about|A memory|Speed|That part is yours.`),
m('Study one song deeply','Bohemian Rhapsody: no chorus, six parts.','glowing-star',`
is a part of Bohemian Rhapsody|a ballad, a guitar solo, an opera section, hard rock|All in under six minutes.
is a thing to study in any song|structure, texture, words, use of the studio|Then ask why.`,`
a cappella = voices with no instruments
overdub = record a new layer on top
ballad = a slow song that tells a story
through-composed = no part comes back
falsetto = a very high, light voice
word painting = music that acts out the words
coda = the tail at the end`,`
Who wrote Bohemian Rhapsody?|Freddie Mercury|Brian May|Elton John|He was born in Zanzibar as Farrokh Bulsara.
How did three voices sound like a choir?|They sang it over and over on tape|They hired a choir|A computer did it|The tape got so worn you could see through it.
Why did the record firm worry?|It was far too long for radio|It was too short|It was in French|It went to number one for nine weeks.
What does “Any way the wind blows” come back to do?|End where it began, softly|Start a riot|Wake us|It is in the coda.
What makes an analysis good?|What, where and why it works|A list of notes|How old it is|Give the bar or the time.`),
m('Voices together','Your body is the instrument.','speaking-head',`
is a voice in a choir|soprano, alto, tenor, bass|SATB, from high to low.
helps you to sing well|standing tall, a low deep breath, open vowels, water|Do not shout.`,`
soprano = the high voice, often women or children
bass = the lowest voice
diaphragm = the muscle under your lungs that helps breath
beatboxing = drums made with your mouth
barbershop = close harmony for four voices
head voice = the light, high part of your voice
blend = sound like one voice`,`
What happens to many voices at your age?|They drop and may crack|Nothing|They stop|It is normal, and it settles down.
Which South African group sang with Paul Simon?|Ladysmith Black Mambazo|The King’s Singers|Pentatonix|It is called isicathamiya, soft as tiptoe.
Where do you breathe from?|Low down, so your tummy moves|Your shoulders|Your nose only|Shoulders stay still.
How do you warm up?|Hums, lip trills, sirens|A scream|Ice cream|Start in the middle, then go out.
Which UK city’s fans sing You’ll Never Walk Alone?|Liverpool|Leeds|London|It is from a 1945 musical.`),
m('Play in a band','Listen more than you play.','busts-in-silhouette',`
makes a good band member|turns up on time, knows the part, listens, helps to carry the drums|People will want you back.
makes a band fall apart|playing over others, no practice, blaming|It is not about you.`,`
ensemble = a group that plays together
cue = a sign to start or stop
groove = when it all locks in and feels good
count-in = one, two, three, four
lead sheet = the tune, words and chords on one page
rhythm section = drums, bass and chords
trade = take turns to solo`,`
What should you do if you get lost?|Drop out, listen, come back in|Play louder|Stop everyone|The bass will help you.
Who sets the speed?|The drummer, with the count-in|The loudest|The crowd|But all must feel it.
How do you fix a hard bar?|Slow it right down, then loop it|Play it fast ten times|Skip it|Speed is the last thing you add.
What makes two guitars sound better?|They play different things|They play the same|They are louder|One high, and one low.
What can you give a friend after a run?|One good thing and one thing to try|A list of faults|A sigh|Be kind and clear.`),
m('Your solo','Practise the hard bit, not the easy bit.','saxophone',`
is smart practice|slow and right, ten minutes a day, recording yourself, starting at the tricky bar|Your fingers learn what you repeat.
is poor practice|always from the start, too fast, phone beside you, one hour the night before|You are learning your mistakes.`,`
phrasing = shaping notes like a sentence
intonation = being in tune
technique = how you control the instrument
sight-reading = playing something you have never seen
metronome = clicks to keep you in time
interpretation = your own way to play it
grade = a music exam from 1 to 8`,`
What do you do when you slip?|Go on as if nothing happened|Stop|Go back|Practise not stopping, too.
How do you learn a hard passage?|In small bits, slowly|All at once|In the dark|Then join them up.
Why play for your family first?|To get used to being watched|For money|To annoy them|Even a teddy will do.
What does a metronome do?|Keeps an honest beat|Tunes you|Plays for you|Go up by 4 when it is easy.
What is the difference between right and good?|Feeling|Speed|A better guitar|Play it to someone, not at them.`),
m('Read the score','Follow with your finger.','musical-score',`
is a clef|treble, bass, alto, tenor|It tells you which notes the lines are.
is a sign for repeating|D.C., a double bar with dots, D.S.|Go back!`,`
stave = the five lines
ledger line = an extra short line
treble clef = the sign for high notes
accidental = a sharp, flat or natural sign in a bar
tie = joins two notes of the same pitch into one
slur = play these notes smoothly
transpose = move it all to a new key`,`
What do the spaces of the treble clef spell?|FACE|EGGS|BEAD|From the bottom up.
What do the lines of the bass clef stand for?|Good Boys Deserve Football Always|Every Good Boy|All Cows Eat Grass|All Cows Eat Grass is for the spaces.
What does D.C. al Fine mean?|Go back to the start and stop at Fine|Turn off the power|Play well|It is Italian.
Which instrument is usually at the top of an orchestra score?|The flute|The double bass|The drums|Strings are at the bottom.
What does a natural sign do?|Cancels a sharp or flat|Makes it louder|Ends it|It is good to the end of the bar.`),
m('Plan a festival','Mud, music and maths.','tent',`
must be ready for a festival|toilets, water, first aid, a safe way out|Boring jobs save lives.
helps to make it green|no single-use plastic, a train to the gate, taking your tent home|Thousands of tents get left behind.`,`
headliner = the last and biggest act
line-up = who is playing
rider = a list of what an act wants backstage
decibel = a unit for how loud it is
capacity = how many people may come in
roadie = builds and carries the gear
curfew = the time the music must stop`,`
Who hosts Glastonbury on a farm in Somerset?|The Eavis family|The King|The BBC|Tickets were £1 in 1970, with free milk!
How loud can hurt your ears?|About 85 decibels for many hours|About 20|About 40|A gig is about 100. Wear ear plugs.
Which concert in 1985 raised money for Ethiopia?|Live Aid|Woodstock|Wireless|Nearly two billion people may have watched.
Tickets are £8 and costs are £1,200. How many must you sell?|150|1,500|96|1,200 ÷ 8.
How can a festival be fair?|Book as many women as men, and add ramps|Book friends only|Charge double|Look at a poster and count.`),
m('Grand music quiz','Name that everything.','trophy',`
is from the Baroque era|the harpsichord, Handel, a fugue|Curls and trills.
is from the 1900s or later|the sampler, Stravinsky, punk|Break the rules.`,`
cadence = the end of a phrase
hook = the catchy bit
raga = notes with a mood
griot = a West African keeper of songs
leitmotif = a tune for a person
timbre = the colour of a sound
groove = it feels good, and you move`,`
Which cadence sounds finished?|Perfect|Imperfect|Interrupted|V to I.
Where did hip-hop begin?|The Bronx|Bristol|Berlin|1973, at a back-to-school party.
Who went deaf and still wrote the Ninth?|Beethoven|Bach|Brahms|He felt it.
How many beats are in a bar of 5/4?|5|4|20|Try Take Five.
What is the best thing about music?|You can do it too|It is hard|It is old|Now go and play.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].music.days=1;

COURSE[9].pe=[
/* ---- autumn term: bodies, team games and training ---- */
p('How fit are you?','Beat yourself, not your friends.','stopwatch',`
tests how long you can keep going|the bleep test, the Cooper run|It is your heart and lungs.
tests speed or quick turns|the 30 m sprint, the Illinois run|It is over in seconds.
tests strength or power|the hand grip test, the vertical jump|It is your muscles.`,`
cardiovascular endurance = keeping going for a long time
agility = changing direction fast and in control
power = strength at speed
reaction time = how fast you start to move
flexibility = how far a joint can move
validity = the test measures what it says it does
reliability = you get the same if you do it again`,`
What does the sit and reach test measure?|Flexibility|Speed|Balance|It is mostly the backs of your legs.
How long is the Cooper run?|12 minutes|1 minute|1 hour|You see how far you can go.
Why test again after six weeks?|To see if your training works|To win a prize|To be sore|Do it the same way each time.
What does the ruler drop test measure?|Reaction time|Strength|Power|A friend lets go, and you catch.
Which matters most for a goalkeeper?|Reaction time|Long-distance running|Being able to float|The ball is on you in a blink.`),
p('Warm up, cool down, stay whole','Ten minutes now, or six weeks out.','thermometer',`
belongs in a warm-up|light jogging, swinging your legs, practice passes|From easy to quick.
belongs in a cool-down|slow walking, long held stretches|Bring your heart rate down bit by bit.`,`
dynamic stretch = a stretch while you move
static stretch = a stretch you hold still
sprain = a hurt ligament at a joint
strain = a pulled muscle
concussion = a brain injury from a knock
lactic acid = made when muscles work without enough oxygen
RICE = rest, ice, compression, elevation`,`
Why warm up?|Blood flows, and muscles stretch better|To get tired|To waste time|Your mind gets ready as well.
A player has had a bang on the head. What do you do?|Take them off, and they stay off|Give water and carry on|Laugh|If in doubt, sit them out.
How long should you hold a static stretch?|15 to 30 seconds|1 second|10 minutes|Do not bounce.
What does ice do to a fresh sprain?|Cuts swelling|Breaks bones|Makes it bigger|Wrap it in a cloth first.
What do you check before a game?|The pitch, the kit and jewellery|Your phone|The score|Boots, shin pads and nothing sharp.`),
p('Bones and joints','206 bones, no batteries.','bone',`
is a ball and socket joint|the shoulder, the hip|It moves all ways round.
is a hinge joint|the knee, the elbow|It bends one way, like a door.`,`
flexion = bending a joint
extension = making a joint straight
abduction = moving a limb away from the body
adduction = moving a limb back to the body
ligament = joins bone to bone
tendon = joins muscle to bone
cartilage = smooth padding at the end of bones`,`
What do you do with your elbow in a biceps curl?|Flex it|Extend it|Rotate it|The arm bends.
Which move is a star jump out?|Abduction|Adduction|Flexion|Your arms and legs go away from the middle.
Which bones keep your heart safe?|The ribs|The skull|The femur|The skull looks after your brain.
Which is the longest bone?|The femur|The humerus|The tibia|It is in your thigh.
Where are blood cells made?|In bone marrow|In the skin|In the hair|Big flat bones make lots.`),
p('Football: tactics','Eleven brains, one plan.','soccer-ball',`
is a way to attack|overlapping runs, a quick counter, switching the play|Find the space.
is a way to defend|pressing high, a low block, marking zones|Take the space away.`,`
formation = how the team is set out
pressing = chasing to win the ball back fast
counter-attack = going forward fast after winning the ball
switch = moving the ball to the other side
overlap = running round the outside of a teammate
clean sheet = letting in no goals
offside = being past the last defender when the ball is played`,`
How many outfield players are in 4-3-3?|10|11|9|4 + 3 + 3, plus the goalkeeper.
When do you switch the play?|When one side is crowded|All the time|At kick-off|The far side has room.
Can you be offside in your own half?|No|Yes|Only at night|You cannot be offside from a throw-in either.
Who won the Women’s Euros in 2022 and 2025?|England|Spain|Germany|The Lionesses did it twice.
What should you do before you get the ball?|Look over your shoulder|Look at your feet|Wave|You then know where to go.`),
p('Netball: the whole court','Land, look, pass.','basketball',`
may shoot in netball|the goal shooter, the goal attack|Only these two.
may not go in the shooting circle|the centre, the wing attack, the wing defence|Watch the line!`,`
footwork = land, step, but do not put the first foot down again
centre pass = how play starts
contact = pushing or bumping
obstruction = standing nearer than 0.9 m to defend
turnover = losing the ball to the other team
interception = catching their pass
circle rotation = shooters swapping places in the circle`,`
How long can you hold the ball?|3 seconds|10 seconds|1 minute|Think fast.
How close can you stand to a player with the ball?|0.9 m|0.1 m|3 m|It is about 3 feet.
How many of the three thirds can a centre go in?|All three|Just one|Two|But a centre must stay out of both shooting circles.
How long is each quarter in a top match?|15 minutes|45 minutes|5 minutes|It is an hour in all.
Which England team won Commonwealth gold in 2018?|The Roses|The Lionesses|The Red Devils|They won by one goal in the last second.`),
p('Rugby: contact with care','Cheek to cheek, ring of steel.','rugby-football',`
is a safe part of a tackle|head to the side, arms wrapped round, driving with the legs|Eyes open, back flat.
is not allowed|a high tackle, no arms, lifting and dropping|You will be sent off.`,`
ruck = players over a ball on the ground
maul = players round someone still on their feet
scrum = eight push against eight to restart
line-out = a throw to two lines of jumpers
knock-on = dropping the ball forward
turnover = winning the ball back
conversion = a kick for 2 points after a try`,`
How many points is a try in rugby union?|5|4|6|It is 4 in rugby league.
Which way may you pass by hand?|Backwards or level|Forwards|Any way|Kick to go forward.
How many players are in a rugby union team?|15|13|11|League has 13.
What must you do once you have tackled?|Let go and roll away|Hold on|Lie on the ball|Then the other team can play.
Who won the Women’s Rugby World Cup in 2025?|England|New Zealand|Canada|The Red Roses beat Canada in London.`),
p('Basketball: read the game','Triple threat.','basketball',`
is an offence with the ball in basketball|travelling, a double dribble, a carry|You lose the ball.
is a good attacking move|a pick and roll, a give and go, a fast break|Two beat one.`,`
triple threat = ready to pass, shoot or dribble
rebound = catching a missed shot
screen = standing still to block a defender
lay-up = a shot off one foot near the basket
zone defence = each guards an area
man-to-man = each guards one player
shot clock = the time you have to shoot`,`
How many points is a shot from far out?|3|2|1|A free throw is 1.
How many steps can you take in a lay-up?|2|5|0|Right, left, up.
How long is the shot clock in most big games?|24 seconds|5 seconds|2 minutes|Do not waste it.
What does BEEF help with?|Shooting|Lunch|Running|Balance, eyes, elbow, follow through.
What do you do on a pick and roll?|Block a defender, then turn to the basket|Pick your nose|Fall over|Now two defenders have a problem.`),
p('Ways to train','Pick the right tool.','person-running',`
is good for a marathon runner|continuous training, fartlek|They need to keep going.
is good for a sprinter|weight training, plyometrics, intervals with long rests|They need power.`,`
continuous training = 20 minutes or more with no stop
fartlek = Swedish for speed play: mix fast and slow
interval training = hard work, rest, repeat
plyometrics = jumping and bounding
circuit = a ring of stations
altitude training = training where the air is thin
HIIT = short, very hard bursts`,`
What do the letters FITT stand for?|Frequency, intensity, time, type|Fast, ill, tall, tired|Food, ice, tea, toast|It is how you change a plan.
What does progressive overload mean?|Do a little more each week|Do it all on day one|Carry two bags|The body adapts.
What happens if you stop training?|You lose fitness|You keep it for ever|You get fitter|It is called reversibility.
A 14-year-old’s highest heart rate is about 220 − 14. What is it?|206|234|220|Aerobic training is at 60 to 80% of it.
Why have a rest day?|Muscles mend and grow then|To be lazy|It is a law|Sleep helps as well.`),
p('Heart and lungs at work','One pump, two bellows.','lungs',`
goes up when you run|heart rate, breathing rate, body heat|Your muscles want oxygen.
goes down when you get fitter|resting heart rate, time to recover|The heart gets stronger.`,`
cardiac output = the blood pumped each minute
stroke volume = the blood pumped in each beat
tidal volume = the air in one normal breath
alveoli = tiny air bags in the lungs
gas exchange = oxygen in and carbon dioxide out
oxygen debt = the extra oxygen you need after hard work
bradycardia = a resting heart rate below 60`,`
Stroke volume is 70 ml, and the heart rate is 70. What is the cardiac output?|4.9 litres a minute|140 ml|49 litres|70 × 70 = 4,900 ml.
What is a normal resting heart rate?|60 to 100 beats a minute|10 to 20|150 to 200|Top cyclists may be near 40.
Where does blood go when you run?|More to the muscles and less to the gut|All to the head|To the toes|That is why you should not eat first.
Why do you breathe hard after you stop?|To pay back the oxygen|To cool the air|To look tired|It clears lactic acid.
Where can you feel your pulse?|At the wrist or the neck|On the knee|On the nose|Count for 15 seconds, then times by 4.`),
p('Aerobic or anaerobic?','With air, or without?','high-voltage',`
is mostly aerobic|a marathon, a long swim, a bike ride to school|Steady, with oxygen.
is mostly anaerobic|a 100 m sprint, a shot put, one heavy lift|Short and very hard.`,`
aerobic = with oxygen
anaerobic = without enough oxygen
threshold = the point where it gets really hard
recovery = getting back to normal
glycogen = sugar stored in muscles
hitting the wall = running out of glycogen
intensity = how hard you work`,`
Which one makes lactic acid?|Anaerobic work|Aerobic work|Sleep|It burns.
Is football aerobic or anaerobic?|Both|Aerobic only|Anaerobic only|You jog, then you sprint.
What fuel do you use on a long slow run?|Fat and sugar|Only protein|Air|Fast work uses mostly sugar.
How do you know that you work aerobically?|You can still talk|You cannot speak|You feel nothing|It is called the talk test.
What helps after a hard match?|Water, carbs, protein, sleep|Nothing|Crisps only|Try milk and a banana.`),
p('Trampoline and tumble','Tight, straight, brave.','person-cartwheeling',`
is a body shape in the air|tuck, pike, straddle, straight|Point your toes.
is a safe habit on a trampoline|one at a time, spotters round the sides, stopping with bent knees|Never go for a trick you have not learned.`,`
rotation = spinning
take-off = leaving the ground
flight = the time in the air
aesthetic = how good it looks
sequence = moves joined together
spotter = a person who watches to keep you safe
execution = how well you do it`,`
Which shape spins the fastest?|A tuck|A straight body|A star|Small shapes turn quickly.
How do you stop on a trampoline?|Bend your knees as you land|Jump off|Sit down|It is the first thing you learn.
What do judges look at?|How hard it is and how clean it is|The colour of your kit|Your name|Two scores are added.
Which US gymnast has moves named after her?|Simone Biles|Serena Williams|Megan Rapinoe|She also showed that it is OK to stop for your mind.
Which part of the bed do you aim for?|The cross in the middle|The edge|The springs|It throws you straight up.`),
p('Dance: make your own','Take one move. Now change it.','mirror-ball',`
is a way to change a move|slower, bigger, on the floor, backwards, in canon|You get ten from one.
is about how dancers relate|mirroring, contact, lead and follow|It tells us who they are to each other.`,`
motif = a short phrase of dance that comes back
canon = one after another
unison = all at the same time
stimulus = the thing that gives you the idea
levels = high, middle and low
choreographer = makes the dance
dynamics = how you move: sharp, soft, heavy`,`
What can be a stimulus?|A poem, a photo, a news story|Only music|Nothing|Anything that makes you feel.
Which company put male swans in Swan Lake?|Matthew Bourne’s|The Bolshoi|Diversity|It was in 1995.
What does stillness do in a dance?|Makes us look harder|Spoils it|Ends it|It is as strong as a leap.
Who made Emancipation of Expressionism, a hip-hop dance?|Kenrick “H2O” Sandy|Darcey Bussell|Fred Astaire|His company is called Boy Blue.
How do you end a dance?|With a clear last picture|You just walk off|You say sorry|Hold it for three counts.`),
p('Table tennis','Spin it to win it.','ping-pong',`
is a shot in table tennis|a push, a drive, a block, a smash|Fast hands, still head.
is a kind of spin|topspin, backspin, sidespin|It bends the ball.`,`
topspin = makes the ball dip and jump on
backspin = makes the ball float and die
serve = the shot that starts the point
let = play it again
rally = hitting back and forth
penhold = holding the bat like a pen
deuce = 10–10: win by two`,`
How many points win a game?|11|21|15|You must be two ahead.
How often does the server change?|Every 2 points|Every 5 points|Never|At 10–10 it swaps every point.
What must a serve do first?|Bounce on your side|Bounce on their side|Hit the net|Then it bounces on theirs.
Where should your bat be when you wait?|In front, at net height|By your knee|Behind you|Come back to it after each shot.
Which country has won the most Olympic golds?|China|The UK|Brazil|By a very long way.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: how sport works ---- */
p('Levers and planes','Your arm is a machine.','flexed-biceps',`
is a move in the sagittal plane|a forward roll, a squat, running|Forwards and backwards.
is a move in the frontal plane|a cartwheel, a star jump|Side to side.`,`
lever = a bar that turns round a point
fulcrum = the point it turns on
effort = the force from the muscle
load = the weight being moved
plane = a flat sheet you move along
axis = a line you turn round
transverse plane = where you twist and spin`,`
What is the fulcrum in a biceps curl?|The elbow|The hand|The weight|The muscle is the effort.
Which class of lever is a biceps curl?|Third|First|Second|The effort is in the middle.
Which class of lever is standing on tiptoe?|Second|First|Third|Your weight is in the middle.
Which plane is a full twist in?|Transverse|Frontal|Sagittal|Think of a skater’s spin.
Which lever is nodding your head?|First|Second|Third|The neck joint is in the middle.`),
p('Muscles in pairs','One pulls, one lets go.','mechanical-arm',`
is in your upper body|the deltoid, the biceps, the pectorals, the trapezius|You use them to push, pull and lift.
is in your legs|the quadriceps, the hamstrings, the gastrocnemius|You use them to run and kick.`,`
agonist = the muscle that does the work
antagonist = the muscle that relaxes
isometric = working hard with no movement
concentric = getting shorter as it works
eccentric = getting longer as it works
fast twitch = quick, strong, soon tired
slow twitch = keeps going for a long time`,`
You straighten your leg to kick. Which is the agonist?|The quadriceps|The hamstrings|The biceps|The hamstrings relax.
What is the partner of the biceps?|The triceps|The deltoid|The calf|One bends, and one straightens.
Which kind of work is a plank?|Isometric|Concentric|Eccentric|Nothing moves, but it burns!
Which fibres does a sprinter have more of?|Fast twitch|Slow twitch|None|Some of it is from your parents.
Which part of a squat makes you sore the next day?|Going down|Standing up|Breathing|Eccentric work does the most tiny damage.`),
p('How we learn a skill','Wrong, wrong, nearly, yes.','brain',`
is an open skill|a tackle, a pass in a match, surfing|Things around you change.
is a closed skill|a free throw, a high dive, a golf drive|It is the same each time.`,`
cognitive stage = thinking hard and making many mistakes
associative stage = getting better, with fewer mistakes
autonomous stage = you do it with no thought
visual guidance = being shown
verbal guidance = being told
manual guidance = being moved or held
feedback = what tells you how you did`,`
What helps a beginner most?|Being shown, with one tip|Ten tips at once|Being left alone|Keep it simple.
Which is feedback from inside?|It felt off balance|The coach says so|The video shows it|It is called intrinsic.
What should you do with a hard skill?|Break it into parts|Give up|Do it fast|Then join the parts.
What happens if you practise it wrong?|You get good at doing it wrong|Nothing|It fixes itself|Slow down, and get it right.
What does “knowledge of results” mean?|Did it go in?|How did it look?|Was it fun?|How it looked is knowledge of performance.`),
p('The mind game','Choose your thoughts.','person-in-lotus-position',`
calms you down|deep slow breaths, picturing success, a routine before you serve|Bring the level down.
fires you up|loud music, a team shout, fast feet|Bring the level up.`,`
arousal = how alert and excited you are
imagery = picturing it in your mind
self-talk = what you say to yourself
SMART = specific, measurable, agreed, realistic, timed
intrinsic motivation = doing it because you love it
extrinsic motivation = doing it for a prize
choking = failing because of pressure`,`
Which goal is SMART?|Run 2 km in 11 minutes by 1 March|Get fitter|Be the best|You can tell if you did it.
What happens if you are too excited?|You play worse|You play better for ever|Nothing|It is an upside-down U. The middle is best.
Which sport needs a very calm mind?|Archery|Weightlifting|Rugby|They shoot between heartbeats.
Which lasts longer?|Loving the game|Wanting a medal|Fear of the coach|Prizes run out.
What can you say after a miss?|Next one|I am useless|It is over|Talk to yourself as you would to a friend.`),
p('Futsal and small-sided games','Less space, more touches.','goal-net',`
is true of futsal|five a side, a heavy ball with less bounce, played indoors|It began in Uruguay.
is not true of futsal|offside, throw-ins, sliding on grass|You kick the ball in.`,`
first touch = how you control the ball
one-two = pass, run, get it back
close control = keeping the ball near your feet
pivot = the player up front with their back to goal
rolling subs = swapping players at any time
numbers up = more of you than of them
width = using the sides`,`
Which stars grew up on futsal?|Messi, Neymar and Ronaldo|None|Only goalkeepers|You touch the ball far more often.
Why is it good for learning?|You must think and act fast|You can stand still|It is easy|There is always someone near.
What does the sole of your foot do here?|Rolls and stops the ball|Nothing|Heads it|It is the key skill.
2 against 1: what should you do?|Draw the defender, then pass|Pass at once|Shoot from far|Make them choose.
How many are on court for each team?|5|7|11|One of them is the goalkeeper.`),
p('Badminton doubles','Front and back, side by side.','badminton',`
is an attacking shot|a smash, a net kill, a fast drive|Hit it down.
is a defending shot|a high clear, a lift, a soft block|Buy some time.`,`
shuttle = the feathered thing you hit
clear = high and deep to the back
drop shot = just over the net
front and back = how you stand to attack
side by side = how you stand to defend
service court = the box you must serve into
rally point = you can win a point on any serve`,`
How many points win a game?|21|11|15|Win by two, up to 30.
When you lift the shuttle, how do you stand?|Side by side|Front and back|Off the court|They will smash at you.
Where do you smash?|At the gap between them|At the ceiling|Straight up|Watch them say: yours!
How fast can a top smash go?|Over 400 km/h at the racket|About 40 km/h|About 100 km/h|It slows down very quickly.
Which serve is best in doubles?|Low and short|High and long|Sideways|Do not let them hit down.`),
p('Weights and body weight','Good form first.','flexed-biceps',`
is a body-weight move|a press-up, a lunge, a plank, a pull-up|No kit at all.
is a sign of good form|a flat back, feet planted, slow and in control|Breathe out as you push.`,`
rep = one go at a move
set = a group of reps
one rep max = the most you can lift once
muscular endurance = many reps before you tire
hypertrophy = muscles getting bigger
spotter = stands ready to help
overtraining = too much, with too little rest`,`
What builds endurance?|Light weight, many reps|Heavy weight, 2 reps|No reps|15 or more in a set.
What builds strength?|Heavier weight, few reps|A feather, 50 reps|Sitting|But only when your form is safe.
Is it safe for teenagers to lift?|Yes, with good teaching and light loads first|No, never|Only on Sundays|Do not try for your biggest lift alone.
Do weights make girls huge?|No, that is a myth|Yes|In a week|They make bones and muscles strong.
Which comes first in a session?|A warm-up|The heaviest lift|A photo|Then big moves before small ones.`),
p('Hockey: move the ball','Low and quick.','field-hockey',`
is a pass in hockey|a push, a hit, a slap, a reverse sweep|Pick by how far.
is not allowed in hockey|using the round side of the stick, stopping it with your foot|The whistle will go.`,`
indian dribble = moving the ball left and right with a turning stick
short corner = a set attack from the back line
aerial = a high, lifted pass
jab = a one-handed poke at the ball
channel = guiding a player away from goal
self-pass = starting by passing to yourself
drag flick = a fast, lifted shot`,`
Where must you be to score?|In the D|Anywhere|On the line|A shot from outside does not count.
Which hand goes at the top of the stick?|The left|The right|Either|The right hand turns or pushes.
Which GB team won Olympic gold in Rio in 2016?|The women’s hockey team|The men’s football team|The men’s handball team|They beat the Dutch on penalties.
How do you defend one against one?|Low, side on, and wait|Dive in|Stand tall|Make them go wide.
What must you wear?|Shin pads and a mouthguard|A hat|Gloves only|The ball is as hard as a cricket ball.`),
p('Food, water, weight','Fuel, not a fight.','banana',`
is good before a match|pasta three hours before, a banana, water|Slow fuel, then quick.
is good after a match|milk, chicken and rice, beans on toast|Mend the muscle and fill the tank.`,`
carbohydrate loading = eating more carbs for days before a long race
dehydrated = short of water
energy balance = food in against energy out
metabolism = how your body uses energy
isotonic = a drink that puts back water, salt and sugar
RED-S = when an athlete eats too little and gets ill
body image = how you feel about how you look`,`
What colour should your wee be?|Pale straw|Dark brown|Bright blue|Dark means: drink!
How much of an active diet should be carbohydrate?|About half|None|All|Then fat, then protein.
What can too little food do to a young athlete?|Weak bones and tiredness|Make them faster|Nothing|Girls’ periods may stop. See a doctor.
Do you need a sports drink for a PE lesson?|No, water is fine|Yes|Two|They are for more than an hour of hard work.
What should you know about bodies online?|Many are edited or posed|They are all real|You must look like that|Bodies that win come in all shapes.`),
p('Swim strong, save a life','Reach or throw. Do not go.','person-swimming',`
is a swimming stroke|front crawl, breaststroke, backstroke, butterfly|There are four in races.
is a safe way to help someone in the water|throw a ring, reach with a stick, ring 999, shout for help|Stay on the bank.`,`
streamline = make your body long and thin
drag = water that slows you down
catch = when your hand first grips the water
tumble turn = a flip and a push off the wall
individual medley = all four strokes in one race
cold water shock = a gasp when you fall into cold water
rip current = fast water that pulls you out to sea`,`
You fall into cold water. What do you do first?|Float on your back|Swim hard|Take off your shoes|Float to live. The shock goes in about a minute.
You are in a rip current. What do you do?|Go along the beach, then in|Swim straight at the beach|Dive down|Do not fight it.
Where do you swim at the beach?|Between the red and yellow flags|By the rocks|Where it is empty|Lifeguards watch there.
When do you breathe in front crawl?|As you roll to the side|With your head lifted high|Never|One goggle stays in the water.
Who do you ask for at the coast when you ring 999?|The coastguard|The police band|The mayor|Say where you are.`),
p('Women who changed sport','They said no. She ran anyway.','female-sign',`
broke a barrier for women in sport|Kathrine Switzer in Boston, Billie Jean King in tennis, Lily Parr in football|They would not be told.
is still a barrier for girls|kit that does not fit, less TV time, being laughed at|What can your school do?`,`
barrier = something that stops you
equal pay = the same money for the same job
role model = someone you look up to
sponsor = a firm that pays to be seen
coverage = time on TV and in the news
participation = taking part
This Girl Can = a campaign to get women moving`,`
What did the FA do to women’s football in 1921?|Banned it from its grounds|Paid for it|Put it on TV|The ban lasted until about 1970.
What happened to Kathrine Switzer in the 1967 Boston Marathon?|A man tried to pull her out|She won a car|She was lost|She finished it.
What did Billie Jean King win in 1973?|The Battle of the Sexes|The World Cup|The FA Cup|90 million people watched.
Which was the first tennis Grand Slam to pay women the same?|The US Open|Wimbledon|The French Open|1973. Wimbledon waited until 2007.
Which Paralympian won gold as a swimmer and then as a cyclist?|Sarah Storey|Laura Kenny|Ellie Simmonds|She has more golds than any other British Paralympian.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term: athletics, summer games and sport in society ---- */
p('Sprint relay','The baton must not slow down.','sports-medal',`
is good relay practice|running before you get it, hand held still, one clear shout|Trust your partner.
will lose the race|looking back, stopping to pass, dropping the baton|Teams lose seconds here.`,`
baton = the stick you pass on
changeover zone = where you must pass the baton
upsweep = putting it up into the hand
downsweep = putting it down into the hand
check mark = tape that tells you when to go
anchor = the last runner
bend = the curved part of the track`,`
How long is the changeover zone in the 4 × 100 m?|30 m|5 m|100 m|Pass outside it and you are out.
Who should run first?|Someone quick out of the blocks and good on a bend|The slowest|The tallest|The last often has the most fight.
Which hand should the first runner use?|The right|The left|Both|They run on the inside of the bend.
What is the men’s 100 m world record?|9.58 seconds|8.58 seconds|10.58 seconds|Usain Bolt ran it in Berlin in 2009.
When do you start to run?|When they hit your check mark|When you feel it|When they stop|Go, and do not look.`),
p('Throws','From toes to fingertips.','flying-disc',`
is thrown in athletics|the javelin, the discus, the hammer|You use the whole body.
is thrown in other games|a dart, a cricket ball, a frisbee|You cannot take these to the Olympic field.`,`
release = the moment you let go
glide = a slide across the shot circle
rotation = spinning before the throw
withdrawal = taking the javelin back
sector = the wedge it must land in
foul = a throw that does not count
follow through = go on moving after you let go`,`
What is the best angle to throw at, more or less?|A bit under 45°|90°|10°|Try a hose in the garden!
Where does the power come from?|The legs and hips|The wrist only|The neck|The arm comes last.
When can you fetch your throw?|When the teacher says so|At once|Any time|Walk. Never run with a javelin.
What must land first with a javelin?|The tip|The tail|The middle|It need not stick in.
Which British heptathlete threw, ran and jumped to gold in 2012?|Jessica Ennis-Hill|Paula Radcliffe|Dina Asher-Smith|It was on Super Saturday.`),
p('Jumps','Speed into height.','high-voltage',`
is a horizontal jump|the long jump, the triple jump|You go for distance.
is a vertical jump|the high jump, the pole vault|You go for height.`,`
run-up = your fast approach
take-off board = the line you must not pass
hang = stretching long in the air
hitch kick = running in the air
Fosbury flop = going over the bar on your back
no jump = a foul
personal best = your best ever`,`
What is the order in the triple jump?|Hop, step, jump|Step, hop, jump|Jump, step, hop|Same foot, other foot, two feet.
Which British man set a triple jump world record in 1995?|Jonathan Edwards|Mo Farah|Greg Rutherford|He jumped 18.29 m.
Where do they measure a long jump to?|The nearest mark in the sand|The furthest mark|Your head|Do not put your hands down behind you.
Who changed the high jump in 1968?|Dick Fosbury|Bob Beamon|Carl Lewis|All laughed. Then they all copied.
How do you find your run-up?|Run back from the board and mark it|Guess|Close your eyes|Change it for wind.`),
p('Go the distance','Start slow. End proud.','running-shoe',`
helps a long run|even pace, relaxed shoulders, running with a friend|It should feel easy at first.
ruins a long run|a sprint at the start, brand new shoes, a big lunch|Learn from others!`,`
pace = how fast each kilometre is
negative split = the second half is faster
cadence = steps per minute
stitch = a sharp pain in your side
VO₂ max = the most oxygen you can use
marathon = 26.2 miles, or 42.195 km
taper = train less before the big day`,`
A 5 km run takes 25 minutes. What is the pace?|5 minutes per km|25 minutes per km|1 minute per km|25 ÷ 5.
What is the 0.2 in 26.2 miles from?|A royal route in London in 1908|A mistake in maths|A dog|It ended by the King’s seat.
Who was first to break two hours in an official marathon race?|Sabastian Sawe|Mo Farah|Usain Bolt|It was in London in April 2026. Eliud Kipchoge did it in a special event in 2019.
What helps with a stitch?|Slow down and breathe out hard|Sprint|Drink a litre|Do not eat just before.
How much should you add each week?|About 10%|Double|Nothing ever|Your bones need time.`),
p('Cricket: think it through','Watch the hand, watch the ball.','cricket-game',`
is a kind of bowling|off spin, leg spin, fast, swing|You try to fool the batter.
is a way to be out|bowled, caught, LBW, run out, stumped|There are more.`,`
over = six balls from one bowler
maiden = an over with no runs
yorker = a ball that lands by your toes
googly = a leg spinner’s secret ball that turns the other way
economy = runs given away in each over
declaration = a captain ends the innings
strike rate = runs for each 100 balls`,`
How many balls does each side face in The Hundred?|100|120|300|T20 has 120.
What do England and Australia play for?|The Ashes|The Bread|The Smoke|The urn is about 11 cm tall.
You need 24 runs from 12 balls. How many a ball?|2|12|½|24 ÷ 12.
What does LBW stand for?|Leg before wicket|Long ball wide|Low bat wood|Would it have hit the stumps?
Which country won the first women’s World Cup in 1973?|England|India|Australia|It came two years before the men’s.`),
p('Tennis: win the point','Move them, then finish.','tennis',`
is hit after the bounce|a forehand, a backhand, a drop shot|You have time.
is hit before the bounce|a volley, a smash|You are close to the net.`,`
ace = a serve they do not touch
topspin = makes the ball dip and kick up
slice = makes the ball stay low
volley = hit before it bounces
break point = one point from winning on their serve
tie-break = decides a set at 6–6
unforced error = a miss that is your own fault`,`
What does love mean?|Zero|One|A kiss|It may be from the French for egg.
What comes after 40–40?|Advantage|50–40|Game over|Then you need one more.
Where should most rallies go?|Deep and across the court|Into the net|Straight up|The net is lower in the middle.
Which teenager won the US Open in 2021 without losing a set?|Emma Raducanu|Serena Williams|Coco Gauff|She was 18 and had to qualify.
Where should your weight go as you hit?|Forward|Back|Sideways off court|Turn your shoulders first.`),
p('Find your way: orienteering','Map, compass, legs, brain.','compass',`
is on an orienteering map|brown lines for hills, white for open forest, blue for water|It has its own colours.
is in your bag for the hills|a whistle, a warm layer, a first aid kit, spare food|Tell someone your route.`,`
control = the flag you must find
thumbing the map = keeping your thumb where you are
attack point = an easy place near the control
handrail = a path or wall you can follow
pacing = counting steps to know how far
bearing = a direction in degrees
six blasts = the whistle signal for help`,`
What is the first thing to do with a map?|Turn it to match the land|Fold it small|Run|Line up north.
A long path or a short cut through a bog. Which is often quicker?|The path|The bog|They are the same|Think before you run.
You are lost. What do you do?|Stop, and go back to the last place you knew|Keep running|Hide|Do not guess.
100 m is 65 double steps for you. How many for 300 m?|195|130|365|3 × 65.
Which number rings mountain rescue in the UK?|999, then ask for police|101|111|Then ask for mountain rescue.`),
p('Sport, money and TV','Follow the pound.','television',`
is good about money in sport|better stadiums, players can train full time, more games on TV|It lifts the level.
is bad about money in sport|dear tickets, late kick-offs, small sports left out|Fans pay in the end.`,`
commercialisation = making money from sport
sponsorship = paying to put your name on it
golden triangle = sport, media and sponsors need each other
merchandise = shirts and scarves to buy
pay-per-view = paying to watch one event
sportswashing = using sport to hide bad deeds
broadcast rights = the right to show it`,`
What does a sponsor want?|To be seen and liked|To play|To lose|Your boots are an advert.
Which sponsors are banned in much of sport?|Tobacco|Milk|Shoes|Some want to ban betting, too.
What did fans stop in 2021 in two days?|The European Super League|The World Cup|VAR|They stood outside the grounds.
Who loses when a sport leaves free TV?|Children who cannot pay|The firm|Nobody|Fewer see it, and fewer play.
Which events must be free to watch in the UK?|The Olympics and the World Cup finals|All of them|None|There is a list in law.`),
p('Fair play and technology','Can a camera be wrong?','video-camera',`
helps officials|Hawk-Eye, VAR, a photo finish, a bunker review|They slow it down.
is cheating|diving for a penalty, taking EPO, fixing a match|It kills the game.`,`
sportsmanship = playing fair and being kind
gamesmanship = bending the rules without breaking them
deviance = breaking the rules of sport
doping = taking banned drugs
VAR = a referee with a screen
hooliganism = fans who fight
integrity = doing right when nobody looks`,`
You slow the game down on purpose while winning. What is it?|Gamesmanship|Sportsmanship|Doping|It is sly, but often allowed.
Why do some runners dislike super shoes?|They may give an unfair boost|They are ugly|They are heavy|There is now a limit on the sole.
What does EPO do?|Makes more red blood cells|Makes you sleep|Builds bones|It can cause heart attacks.
Which cyclist lost seven Tour de France wins?|Lance Armstrong|Chris Hoy|Bradley Wiggins|He owned up on TV in 2013.
What is good and bad about VAR?|Fewer mistakes, but long waits|It is always right|It is free|What would you do?`),
p('Sport for all','Who is not here, and why?','busts-in-silhouette',`
stops some people from playing|cost, no bus, no time, fear of being judged|It is not laziness.
opens the door|free kit, women-only swimming, ramps, a friendly coach|Ask people what they need.`,`
inclusion = making sure all can join in
adaptation = changing a game so that all can play
Paralympics = the games for disabled athletes
discrimination = unfair treatment of a group
grassroots = local clubs and beginners
stereotype = a lazy idea about a group
legacy = what is left after an event`,`
Where did the Paralympics begin?|Stoke Mandeville hospital|Rome’s Colosseum|Wembley|Ludwig Guttmann ran games there in 1948.
Which sport uses a ball that rings?|Blind football|Curling|Hockey|The crowd must hush.
What do the five rings stand for?|Five parts of the world joined together|Five sports|Five kings|Each flag has at least one of the colours.
Which campaign says kick racism out of football?|Kick It Out|This Girl Can|Couch to 5K|It began in 1993.
How active should you be each day?|60 minutes|5 minutes|6 hours|Walking and dancing count.`),
p('Run a tournament','Plan like a pro.','trophy',`
is a job on the day|scorer, referee, first aider, photographer|Everyone has a part.
is a kind of tournament|a knockout, a round robin, a ladder|Pick by time and teams.`,`
round robin = every team plays every other
knockout = lose and you are out
seeding = keeping the best apart at the start
bye = going through without playing
fixture = a match on the list
officiate = be in charge of the rules
risk assessment = what could go wrong and what we will do`,`
4 teams play a round robin. How many games?|6|4|12|3 + 2 + 1.
8 teams play a knockout. How many games?|7|8|4|One team goes out each game.
What if it rains?|Have plan B ready|Cry|Go home|Book the hall.
What makes a good referee?|Loud, fair, quick, calm|Friendly to one team|Silent|Admit it if you are wrong.
How do you thank helpers?|By name, in front of all|Not at all|Send a bill|They will come again.`),
p('Grand PE quiz','One more lap.','1st-place-medal',`
is about the body|the femur, slow twitch, stroke volume|You carry it with you.
is about society|sponsorship, a stereotype, This Girl Can|It is all round you.`,`
agonist = the muscle doing the work
aerobic = with oxygen
plyometrics = jump training
canon = one after another
gamesmanship = bending the rules
abduction = moving away from the body
seeding = keeping the best apart`,`
Which is a hinge joint?|The knee|The hip|The neck|It bends one way.
Which principle says do a bit more?|Overload|Reversibility|Tedium|And add variety.
How many players has a netball team on court?|7|11|5|Each with a bib.
What is 220 − 20?|200, the top heart rate at 20|240|180|It is a rough guide.
What is the best sport?|The one you will still do at 40|Football|Chess|Go and find yours.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].pe.days=1;

COURSE[9].re=[
/* ---- autumn term: worldviews and beliefs ---- */
r('What is a worldview?','Everyone stands somewhere.','globe-with-meridians',`
is a religious worldview|Islam, Sikhi, Christianity, Judaism|There is a God or something holy.
is a non-religious worldview|humanism, atheism|There is no need for a God.`,`
worldview = how a person sees life and the world
atheist = does not believe in God
agnostic = thinks that we cannot know if there is a God
theist = believes in God
secular = not to do with religion
census = a count of all the people in a country
sacred = holy and special`,`
What did the 2021 census show for England and Wales?|Under half said that they are Christian|All said none|Most said Jedi|It was 46%. No religion was 37%.
What is the difference between an atheist and an agnostic?|One says no, and one says I do not know|None|One prays|A means without.
Do all people in one faith believe the same?|No|Yes|Only in the UK|Families, places and people differ.
What does it mean to be spiritual but not religious?|To feel something deep without joining a faith|To see ghosts|To hate church|Many people in the UK say this.
What makes a good RE question?|Why do you think that?|Who is wrong?|Is it silly?|Ask to understand, not to win.`),
r('Christians: one God, three persons','A mystery, not a sum.','latin-cross',`
is a person of the Trinity|the Father, the Son, the Holy Spirit|One God, three persons.
is a word for what God is like|omnipotent, omniscient, benevolent|All-powerful, all-knowing, all-loving.`,`
Trinity = one God in three persons
omnipotent = all-powerful
omniscient = all-knowing
benevolent = all-loving
creed = a short list of what Christians believe
incarnation = God becoming human in Jesus
Genesis = the first book of the Bible`,`
What do Christians say in the Lord’s Prayer first?|Our Father|Amen|Goodbye|Jesus taught it.
How do some Christians read Genesis 1?|As a poem of truth, not a science book|Nobody reads it|As a joke|Others think that it is a true record.
What picture did St Patrick use for the Trinity, in the story?|A shamrock|A fish|A boat|One leaf in three parts.
What happened at Pentecost?|The Holy Spirit came to the disciples|Jesus was born|The Ark was built|Some call it the Church’s birthday.
What does stewardship mean?|Caring for the world for God|Serving dinner|Owning it all|God gave humans the job.`),
r('The cross and the empty tomb','Friday, Sunday.','candle',`
is part of Holy Week|the Last Supper, the arrest, the cross, the empty tomb|It is the week before Easter.
is part of the birth story|the manger, the shepherds, the star|It comes at Christmas.`,`
crucifixion = being killed on a cross
resurrection = rising from the dead
salvation = being saved
sin = doing what is against God
atonement = making things right with God again
ascension = Jesus going up to heaven
grace = God’s love that you do not have to earn`,`
Who sent Jesus to be crucified?|Pontius Pilate|King Herod the Great|Moses|He was the Roman governor.
Why do Christians call it Good Friday?|They believe that it saved them|It was sunny|It is a holiday|Good can mean holy.
Who was first at the empty tomb in John’s Gospel?|Mary Magdalene|Pilate|Judas|She ran to tell the others.
What does Easter mean to Christians?|Death is not the end|Eggs|Spring only|It gives hope.
What did Jesus say on the cross about those who hurt him?|Father, forgive them|Punish them|Nothing|It is in Luke’s Gospel.`),
r('Pilgrims','Walk, and be changed.','hiking-boot',`
is a place of Christian pilgrimage|Lourdes, Iona, Bethlehem, Walsingham|People go to pray and heal.
is a holy place of another faith|Makkah, Amritsar, Varanasi, Bodh Gaya|Islam, Sikhi, Hinduism and Buddhism.`,`
pilgrimage = a journey to a holy place
pilgrim = a person who makes that journey
retreat = quiet time away to pray or think
miracle = something that cannot be explained by nature
relic = something kept from a holy person
shrine = a special place to honour someone holy
Hajj = the Muslim journey to Makkah`,`
Which path ends at a cathedral in Spain?|The Camino de Santiago|The Pennine Way|The Silk Road|A shell shows the way.
What do people hope for at Lourdes?|Healing|Gold|Snow|A girl, Bernadette, saw Mary there in 1858.
How does a tourist differ from a pilgrim?|A pilgrim goes to change inside|A tourist walks more|They do not|You can be a bit of both.
Which cathedral did Chaucer’s pilgrims go to?|Canterbury|York|Paris|Thomas Becket was killed there.
Can a person with no faith make a pilgrimage?|Yes, to a place that matters to them|No|Only by plane|A war grave, or a football ground!`),
r('Islam: six beliefs','One God, and nothing like Him.','mosque',`
is one of the six beliefs of Sunni Muslims|angels, holy books, prophets, the Day of Judgement|One God and God’s plan are the others.
is one of the Five Pillars|prayer, fasting, giving, pilgrimage|The first is saying that there is one God.`,`
Tawhid = God is one
shirk = saying that something is equal to God
Risalah = God speaking through prophets
Akhirah = life after death
al-Qadr = God’s plan
Jibril = the angel who spoke to Muhammad
submission = the meaning of the word Islam`,`
How many names of Allah do Muslims learn?|99|9|5|The Merciful is said most often.
Why are there no pictures of Allah?|Nothing can look like God|It takes too long|Paper is dear|Writing and pattern are used.
Which prophet built the Kaaba, in the Qur’an?|Ibrahim|Isa|Musa|His son Isma’il helped him.
Who is Isa in Islam?|Jesus, a great prophet|An angel|A king|Muslims do not think that he is God.
What are two angels said to write down?|Your good and bad deeds|Your name|Your marks|They sit on your shoulders.`),
r('The Five Pillars in real life','Faith with your hands and feet.','kaaba',`
is linked to Ramadan|a date at sunset, no food in daylight, reading all of the Qur’an|It moves ten or eleven days each year.
is linked to Hajj|two white cloths, seven circles, stones at a wall|All stand equal.`,`
Shahadah = the words of faith
Salah = prayer five times a day
Zakah = giving 2.5% of savings
Sawm = fasting in Ramadan
Hajj = the journey to Makkah
wudu = washing before prayer
Eid al-Fitr = the feast at the end of Ramadan`,`
Zakah is 2.5%. How much on savings of £4,000?|£100|£250|£25|1% is £40.
Who does not have to fast?|The ill, the very old, small children, travellers|Nobody|Boys|God does not want harm.
Which way do Muslims face to pray?|To the Kaaba in Makkah|North|To the Sun|It is called the qibla.
What do two million people wear on Hajj to show that they are equal?|Plain white|Gold|Black|Rich and poor look alike.
What can be hard at a UK school in summer Ramadan?|Exams while fasting|Too much homework|Too many dates|Friends can help by being kind.`),
r('Sunni and Shi’a','One faith, two paths.','crescent-moon',`
is believed by both Sunni and Shi’a Muslims|one God, Muhammad is the last prophet, the Qur’an is God’s word|They share far more than they do not.
is special to Shi’a Muslims|the Imams after Ali, the sad day of Ashura at Karbala|They think that Ali should have led first.`,`
caliph = a leader of Muslims after Muhammad
Imam = a prayer leader, or a holy leader for the Shi’a
Hadith = the sayings of Muhammad
Sunnah = the way that Muhammad lived
Shi’a = the party of Ali
Ashura = a day to recall Husayn’s death
Sufi = a Muslim who seeks God through love and music`,`
Who was the first caliph for Sunnis?|Abu Bakr|Ali|Isa|He was a close friend of Muhammad.
Who was Ali?|Muhammad’s cousin and son-in-law|A poet|An angel|He married Fatimah.
What part of Muslims are Sunni?|Most, about 85 to 90%|About a tenth|None|Iran and Iraq are mostly Shi’a.
What split them at first?|Who should lead|What to eat|The date|Muhammad died in 632.
Who are the whirling dancers?|Sufis in Türkiye|Monks|Vikings|They follow the poet Rumi.`),
r('Jihad: the real meaning','The biggest fight is with yourself.','shield',`
is greater jihad|waking up to pray, giving up a bad habit, telling the truth|It is the struggle inside.
is a rule for lesser jihad|no harm to children, no harm to crops, only as a last way out|It is not terror.`,`
jihad = struggle
greater jihad = the fight to be a better person
lesser jihad = defending your faith within strict rules
ummah = all Muslims as one family
Islamophobia = hatred or fear of Muslims
extremist = someone with views far from most
Shari’ah = the path of Islamic law`,`
What does the word jihad mean?|Struggle|War|Bomb|News stories often get it wrong.
What does the Qur’an say about killing one person?|It is like killing all people|It is fine|Nothing|And saving one is like saving all.
What do most Muslim leaders say about terror?|It is against Islam|It is a duty|They say nothing|Many speak out each time.
Which of these is an example of greater jihad?|Being kind when you are cross|Winning a race|Buying a car|It takes effort each day.
How can you check a scary story?|Read more than one source|Share it|Shout|Ask who wants you to be afraid.`),
r('Judaism: the promise','A people and a covenant.','star-of-david',`
is a story about Abraham|leaving home for a new land, counting the stars, nearly losing Isaac|He is the father of the Jewish people.
is a story about Moses|the burning bush, a sea that opened, ten laws on stone|He led them out of Egypt.`,`
covenant = a promise between God and people
Torah = the first five books of the Bible
mitzvah = one of 613 commands, or a good deed
Shema = the prayer that says God is one
Messiah = the promised one who will bring peace
Mount Sinai = where Moses got the law
monotheism = belief in one God`,`
How many commands do Jews count in the Torah?|613|10|99|Ten of them are the most famous.
What is the sign of the covenant with Abraham?|Circumcision|A ring|A hat|Boys have it at eight days old.
Do Jews think the Messiah has come?|No, they are still waiting|Yes|Only on Fridays|Christians think that it was Jesus.
What does tikkun olam mean?|Repairing the world|Lighting a lamp|Eating well|It means to do good for everyone.
What is on a Jewish doorpost?|A mezuzah|A horseshoe|A cross|The Shema is inside it.`),
r('Judaism: every day','Rest is holy.','menorah',`
is kosher|chicken, salmon, apples, lamb|The animal must be killed in a special way.
is not kosher|pork, prawns, a cheeseburger|Meat and milk are kept apart.`,`
kosher = allowed for Jews to eat
Shabbat = the day of rest from Friday evening
synagogue = where Jews meet to pray
Orthodox = keeps the old laws strictly
Reform = changes some laws for today
rabbi = a teacher and leader
kippah = a small cap worn to honour God`,`
When does Shabbat begin?|Friday at sunset|Sunday at dawn|Monday|It ends on Saturday night.
What do families do on Friday night?|Light candles, bless wine and bread|Watch the football|Work late|The bread is called challah.
Who can be a rabbi in Reform Judaism?|Women and men|Only men|Only priests|In Orthodox groups it is mostly men.
What happens at a bat mitzvah?|A girl becomes responsible for her faith|She marries|She moves out|Bar mitzvah is for a boy, at 13.
Where is the Torah scroll kept?|In the Ark|On the floor|In a bank|A lamp above it is never put out.`),
r('Buddhism: the four truths','A doctor for the mind.','lotus',`
is one of the four truths|life has suffering, wanting causes it, it can end, there is a path|He saw it like an illness and a cure.
is a step on the path|right speech, right action, right effort|There are eight steps.`,`
dukkha = suffering, or things never being quite right
tanha = craving and wanting
nirvana = the end of craving, and peace
anicca = nothing stays the same
anatta = there is no fixed self
Middle Way = not too much and not too little
sangha = the Buddhist community`,`
What did Prince Siddhartha see that changed him?|Age, sickness, death and a holy man|A dragon|A gold mine|They are the four sights.
What does the wheel stand for?|The eightfold path|A cart|Money|It has eight spokes.
Your new phone made you happy for a week. Which idea is it?|Craving never ends|You need two|Phones are bad|You will soon want the next one.
Is the Buddha a god?|No, a man who woke up|Yes|He was a king for ever|Buddha means the awakened one.
What does mindful mean?|Notice this moment|Fill your mind|Forget|Try three slow breaths.`),
r('Living as a Buddhist','Harm nothing. Be kind.','person-in-lotus-position',`
is one of the five precepts|do not take life, do not steal, do not lie|The others are about sex and drugs or drink.
is something monks do|shave their heads, eat before noon, collect food in a bowl|They own very little.`,`
precept = a rule you choose to follow
metta = loving kindness
karuna = compassion
Theravada = the older school, in Sri Lanka and Thailand
Mahayana = the wider school, in China and Japan
bodhisattva = one who stays to help others wake up
stupa = a dome that holds holy things`,`
Who leads Tibetan Buddhists?|The Dalai Lama|The Pope|The Queen|He has lived in India since 1959.
Where was the Buddha born?|Lumbini, in Nepal|Beijing|London|People from all over the world visit.
Who feeds the monks?|Ordinary people, who feel lucky to give|Nobody|The army|Giving is good for both.
What do you do in metta meditation?|Wish well to friends, strangers and enemies|Sleep|Count money|Start with yourself.
What is Wesak?|A day for the Buddha’s birth, awakening and death|New Year’s Eve|A fast car|Lanterns are lit.`),
r('Light in the dark','Why do so many faiths light a lamp?','candle',`
is a festival with lights in winter|Hanukkah, Christmas, St Lucia Day|The nights are long.
is a festival with lights in autumn|Diwali, Bandi Chhor Divas, Tihar|The harvest is in.`,`
Advent = the weeks before Christmas
hanukkiah = a lamp with nine candles
Tihar = Nepal’s five-day festival of lights
Bandi Chhor Divas = the day Sikhs recall Guru Hargobind being set free
symbol = one thing that stands for another
hope = believing that things can be better
tradition = something handed down`,`
What does the oil at Hanukkah recall?|One day’s oil that burned for eight|A cake|A ship|It was in the Temple in Jerusalem.
Which animal has its own day in Tihar?|The dog|The fish|The lion|Dogs get flower necklaces.
Which candle in an Advent ring is lit last?|The white one, for Christ|The green one|None|It is lit on Christmas Day.
What do Christians say about Jesus and light?|He is the light of the world|He sold lamps|Nothing|It is in John’s Gospel.
Why light a candle for the dead?|To remember, and to hope|To see|To cook|Many people with no faith do it, too.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: dharma, big questions and hard choices ---- */
r('Hindu ideas: what goes round','You are not your body.','om',`
is a path to God in Hindu thought|love and worship, knowledge, selfless action, meditation|They are four kinds of yoga.
is one of the forms of God|Vishnu, Shiva, Lakshmi, Durga|Many forms, one Brahman.`,`
Brahman = the one great spirit in all things
atman = the true self inside you
karma = what you do comes back to you
samsara = the circle of birth, death and birth again
moksha = being set free from the circle
dharma = your duty and right way to live
ahimsa = doing no harm`,`
Who are the three gods of the Trimurti?|Brahma, Vishnu, Shiva|Rama, Sita, Hanuman|Zeus, Mars, Thor|They make, keep and end.
What does the atman do at death?|Takes on a new body|Ends|Turns to gold|Like changing your clothes.
Is karma just luck?|No, it is the fruit of what you do|Yes|It is a cake|Even your reasons count.
Which book has Krishna talk to Arjuna before a battle?|The Bhagavad Gita|The Bible|The Guru Granth Sahib|He asks: must I fight?
Where do many Hindus wish to have their ashes put?|In the River Ganges|On a shelf|In the sea at Dover|It helps the soul to be free.`),
r('Sikhi: the Khalsa','Saint and soldier.','khanda',`
is one of the five Ks|uncut hair, a comb, a steel bracelet, a small sword, cotton shorts|They all begin with K in Punjabi.
is a way Sikhs serve|cooking in the langar, helping after floods, washing the floor|It is called sewa.`,`
Khalsa = the community of Sikhs who have taken amrit
amrit = sweet holy water
Guru Gobind Singh = the tenth Guru, who began the Khalsa
Vaisakhi = the festival of the Khalsa’s birthday
sewa = helping with no reward
Waheguru = a name for God, the wonderful teacher
Singh and Kaur = names that mean lion and princess`,`
How many people stood up to give their heads in 1699?|Five|Fifty|One|They are the Panj Piare, the beloved ones.
Why did all men take Singh?|To end caste|It was short|It was the law|A last name used to show your caste.
What is the last and living Guru?|The Guru Granth Sahib|A king|Guru Nanak|It is a book, treated like a Guru.
What are three Sikh rules for life?|Pray, work honestly, share|Eat, sleep, play|Fight, win, rest|Guru Nanak taught them.
Which Sikh charity feeds people in war zones?|Khalsa Aid|The Red Cross|Oxfam|It began in 1999.`),
r('Is there life after death?','Nobody has sent a postcard.','cloud',`
is a belief in one life and then judgement|Christianity, Islam|Heaven, or not.
is a belief in many lives|Hinduism, Buddhism, Sikhi|Round and round until free.`,`
soul = the part of you some say lives on
resurrection = the body raised to life again
reincarnation = being born again in a new body
judgement = when your life is weighed
heaven = being with God for ever
near-death experience = what some report after nearly dying
legacy = what you leave behind`,`
What do most humanists think?|This is the one life we have|We come back as cats|There is a hell|So make it a good one.
What is purgatory for Catholics?|A place to be made clean before heaven|A town|A prayer|Not all Christians believe in it.
What is a good point for life after death?|It would make things fair in the end|I want it|It is on TV|The wicked often seem to win here.
What is a good point against it?|There is no clear proof|It is sad|It is old|The mind seems to need the brain.
How do you live on with no afterlife?|In what you did and who you loved|You do not|In a phone|Your genes, your words, your trees.`),
r('Does God exist?','Good reasons on both sides.','telescope',`
is an argument for God|the world looks designed, there must be a first cause, people feel God’s presence|Each has a long history.
is an argument against God|there is so much suffering, science explains a lot, faiths do not agree|Each has an answer, too.`,`
design argument = the world is too well made to be chance
first cause argument = everything has a cause, so what began it all?
revelation = God showing something to people
faith = trust without full proof
evidence = what helps to show that something is true
theory = an idea tested many times
sceptic = someone who doubts`,`
Which thing did William Paley say you would think was made?|A watch found on a heath|A cloud|A joke|So is the eye, he said. Darwin gave another reason.
What is a reply to the first cause argument?|What caused God, then?|Nothing exists|It is Monday|Believers say that God needs no cause.
Who put forward five ways to show God in the 1200s?|Thomas Aquinas|Isaac Newton|Karl Marx|He was a monk.
Can science prove that there is no God?|No, that is not what it tests|Yes|It has done|Science asks how. Faith often asks why.
What is a strong way to argue?|Give the other side its best case|Laugh at them|Repeat yourself|Then say why you do not agree.`),
r('Why do bad things happen?','The hardest question of all.','broken-heart',`
is moral evil|bullying, theft, war|People choose to do it.
is natural suffering|an earthquake, cancer, a drought|Nobody chose it.`,`
theodicy = a way to explain why a good God lets us suffer
free will = being able to choose
Job = the man in the Bible who lost it all
inconsistent triad = all good, all powerful, yet evil exists: pick two
Fall = Adam and Eve turning from God
compassion = feeling with others and helping
resilience = getting up again`,`
Why might free will need evil?|You cannot choose good if you cannot choose bad|Evil is fun|God is asleep|But what about earthquakes?
What did Irenaeus think that suffering does?|Helps souls to grow|Nothing|Ends faith|Like training for a race.
What do Buddhists say?|Suffering is part of life, and craving feeds it|It is a lie|It is a gift|So work on your own mind.
What does God say to Job?|Where were you when I made the Earth?|Sorry|It was a test, and you failed|Job never gets a simple answer.
What can everyone do, faith or not?|Help|Look away|Blame|Look for the helpers.`),
r('Love and marriage','What do we promise?','ring',`
is part of a Christian wedding|vows before God, giving rings, hymns, signing the register|Till death us do part.
is part of a Hindu wedding|walking round a fire, seven steps, flower garlands|Each step is a promise.`,`
vow = a deep promise
civil marriage = a wedding with no religion
cohabit = live together without being married
divorce = the legal end of a marriage
annulment = saying that a marriage was never real
nikah = the Muslim marriage contract
commitment = sticking with it`,`
When could same-sex couples first marry in England and Wales?|2014|1967|1950|Scotland did the same year, and Northern Ireland in 2020.
Do all churches agree on same-sex marriage?|No|Yes|Nobody has asked|The Quakers say yes. The Catholic Church says no.
Is an arranged marriage the same as a forced one?|No, both must freely agree|Yes|Only here|Forcing someone is a crime in the UK.
What age must you be to marry in England and Wales?|18|16|21|The law changed in 2023.
What does the Catholic Church say about divorce?|It cannot end a marriage in God’s eyes|It is fine|It is a must|Many other churches allow it.`),
r('Equal in faith?','Who leads, and who decides?','balance-scale',`
is a woman who led in faith|Bishop Libby Lane, the Sikh warrior Mai Bhago, Mother Teresa|They did not wait.
is a man who spoke for equality|Guru Nanak, Archbishop Desmond Tutu|All are equal, they said.`,`
gender = being male, female or another identity
equality = the same worth and chances
patriarchy = when men hold the power
ordain = make someone a priest
feminist = believes in equal rights for women
modesty = dressing or acting in a quiet way
interpretation = one way to read a text`,`
When did the Church of England get its first woman bishop?|2015|1815|1915|It was Libby Lane. Women could be priests from 1994.
Can women be Catholic priests?|No|Yes|Only in Rome|They say that Jesus chose twelve men. Some Catholics disagree.
What did Guru Nanak say about women?|Kings are born from them, so why call them low?|Nothing|They must be silent|That was about 500 years ago.
Why do some Muslim women wear a hijab?|As their own choice of faith|All are forced|To keep warm|Some choose not to. Ask, and do not guess.
What is a fair way to judge a faith on this?|Look at its texts and at real lives|Look at one film|Ask nobody|The two may not match.`),
r('The value of life','How do we decide?','baby',`
is an idea about life from faith|it is a gift from God, we are made in God’s image, the soul is holy|It is called the sanctity of life.
is about how good a life is|being free from pain, being able to choose, having people you love|It is called quality of life.`,`
sanctity of life = life is holy
quality of life = how good life is to live
conscience = the voice inside that says right or wrong
hospice = a place that cares for people who are dying
palliative care = care that eases pain at the end
organ donation = giving a part of your body to save someone
ethics = working out right and wrong`,`
What is a hospice for?|Comfort and dignity at the end|Holidays|Broken legs|Cicely Saunders, a Christian nurse and doctor, began the modern ones.
What is the rule for organ donation in England now?|You are in, unless you opt out|You must pay|It is banned|It changed in 2020. Tell your family what you want.
Why do people of faith disagree on hard medical choices?|They weigh life, love and pain in different ways|They do not read|It is a game|Good people can disagree.
What does a doctor promise first of all?|To care for the patient|To make money|To be quick|Doing no harm is a very old idea.
Someone tells you that they had to make a hard choice. What do you do?|Listen, and do not judge|Tell everyone|Say they were wrong|You do not know the whole story.`),
r('Crime and punishment','To punish, to protect, to mend.','judge',`
is an aim of punishment|to put others off, to keep us safe, to help them change, to pay back|People rank them in different ways.
is a kind of sentence|prison, a fine, unpaid work, a tag|A judge decides.`,`
deterrence = putting people off crime
retribution = paying back what was done
reformation = helping a person to change
restorative justice = the victim and the offender meet
capital punishment = the death penalty
reoffend = commit a crime again
mercy = being kinder than you have to be`,`
When was the last hanging in the UK?|1964|1864|2004|It was ended for murder in 1969 in Britain.
What did Timothy Evans show about the death penalty?|You can hang an innocent man|It is quick|It works|He was cleared after his death.
What does “an eye for an eye” really limit?|Revenge must not go too far|Eye tests|Prison|Jesus said to turn the other cheek.
What helps most to stop reoffending?|A job, a home and support|A longer beard|Nothing|About one in four adults reoffends within a year.
What do Quakers want prisons to be?|Places that change people|Darker|Bigger|Elizabeth Fry was one of them.`),
r('Forgiveness','It is not the same as forgetting.','mending-heart',`
is true of forgiveness|it takes time, it can free you, it is your choice|Nobody can make you do it.
is not true of forgiveness|it means that it did not matter, you must be friends again|You can forgive and still keep away.`,`
forgive = let go of anger at someone who hurt you
reconcile = become friends again
repent = be truly sorry and change
grudge = anger that you hold on to
justice = getting what is fair
apology = saying sorry
prodigal son = a lost boy whose father ran to meet him`,`
How often did Jesus say to forgive?|Seventy times seven|Once|Never|He meant: do not count.
Who met and forgave his jailers?|Nelson Mandela|Napoleon|Henry VIII|He asked one to his party as president.
What do Jews do before Yom Kippur?|Say sorry to those they have hurt|Buy gifts|Sleep|God cannot forgive for them.
What makes a real apology?|I did it, I am sorry, here is how I will fix it|Sorry if you were upset|Sorry, but|No ifs and no buts.
Who did Gee Walker forgive in 2005?|The men who killed her son Anthony|Her boss|A shop|She said that her faith told her to.`),
r('Free to choose?','Are you the driver, or the car?','joystick',`
could push you to choose something|your genes, your friends, adverts, how you were raised|Did you really choose?
is a sign that we are free|feeling sorry, changing your mind, saying no to a treat|It feels as if we choose.`,`
determinism = all is caused by what came before
free will = you could have done something else
fate = what is bound to happen
predestination = God already knows or decides
responsibility = it is yours to answer for
influence = what pushes you
philosophy = thinking hard about big questions`,`
If all is caused, can we blame anyone?|That is the big puzzle|Yes, always|No, and the police agree|Think of it, and there is no easy way out.
What does God know, for many believers?|What you will do, yet you still choose|Nothing|Only the past|It is a famous problem.
What did Sartre say we are?|Condemned to be free|Robots|Fish|Not choosing is a choice as well.
Which one is the best test of a free choice?|Could I have said no?|Was it quick?|Was it cheap?|And did I know the facts?
What does peer pressure do?|Makes a choice feel less free|Helps you to fly|Nothing|Say it out loud: I do not want to.`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term: living together ---- */
r('War: can it be just?','If we must fight, how?','peace-symbol',`
is a rule of a just war|a good reason, the last way out, a fair chance to win, no attacks on civilians|Aquinas wrote some of these.
is a way of peace|marches, talks, refusing to fight|It can take more courage.`,`
just war = a war that follows strict moral rules
pacifist = believes that war is always wrong
holy war = a war fought for God
conscientious objector = will not fight because of what they believe
civilian = someone who is not in the army
peacemaker = helps to stop a fight
proportional = using no more force than you need`,`
What did Jesus say about peacemakers?|They are blessed|They are weak|Nothing|It is in the Sermon on the Mount.
Which Christians say no to all war?|Quakers|Romans|Crusaders|They drove ambulances in both world wars.
Can a war start just and turn wrong?|Yes, if civilians are targeted|No|Only at sea|How you fight counts, too.
Who used non-violence to free India?|Gandhi|Churchill|Napoleon|An eye for an eye makes the whole world blind, people say he said.
What is hard about being a pacifist?|What if someone attacks the weak?|Nothing|You must be rich|It is a real question.`),
r('Nuclear weapons and peace symbols','Can fear keep the peace?','radioactive',`
is said for keeping nuclear weapons|they stop big wars, other countries have them|It is called deterrence.
is said against nuclear weapons|they kill everyone alike, they cost billions, one mistake could end it all|Many faith leaders agree.`,`
WMD = weapons of mass destruction
deterrence = scaring others from attacking
disarm = give up weapons
CND = the UK group against nuclear weapons
Trident = the UK’s nuclear submarines
fallout = radioactive dust after a bomb
treaty = a deal between countries`,`
How many times have atom bombs been used in war?|Twice|Never|Ten times|Hiroshima and Nagasaki, in 1945.
Can a nuclear war be a just war?|Most say no, it hits everyone|Yes, always|It is a game|It cannot spare civilians.
Who camped at Greenham Common for years?|Women against nuclear missiles|Scouts|Soldiers|It began in 1981.
Which country gave up its nuclear bombs?|South Africa|France|China|It did so around 1990.
What does Pope Francis’s Church say about having them?|It is wrong even to have them|They are fine|Nothing|He said so in Hiroshima in 2019.`),
r('Human rights and faith','Because you are human.','raised-fist',`
fought for rights because of their faith|Martin Luther King, Desmond Tutu, Malala Yousafzai|They felt that they had to.
is a right that faith needs|to believe, to change your mind, to meet, to wear a symbol|Article 18 says so.`,`
right = something every person should have
responsibility = what we owe to others
liberation theology = God is on the side of the poor
apartheid = keeping races apart by law
Article 18 = freedom of thought and religion
persecution = being hurt for what you believe
dignity = the worth of every person`,`
Which article is about freedom of religion?|18|1|100|It is in the Universal Declaration of 1948.
Is it a right to have no religion?|Yes|No|Only at 18|It is the same right.
Who was shot for writing about girls’ schools?|Malala Yousafzai|Greta Thunberg|Anne Frank|She was 15. Later she went to Oxford.
Who was killed in 1980 as he led Mass in El Salvador?|Óscar Romero|Pope John Paul|Thomas Becket|He had spoken up for the poor.
Do rights ever clash?|Yes, like free speech and safety|Never|Only in films|Then we need good judges.`),
r('Rich and poor','Is it wrong to be rich?','money-bag',`
is a way of giving in a faith|zakah, tithing, dana, langar|Islam, Christianity, Buddhism and Sikhi.
keeps people poor|low pay, high rent, debt, illness|It is not laziness.`,`
tithe = giving a tenth
charity = giving money or time to help
social justice = making the system fair
materialism = caring too much about things
exploit = use people unfairly
living wage = enough pay to live on
usury = lending at a very high price`,`
What did Jesus say about a camel?|It can pass a needle’s eye more easily than a rich man can enter heaven|It bites|It is holy|People still argue about what he meant.
What does “Give a man a fish” teach?|Teach him to fish and he eats for life|Fish is best|Do not give|But he may need a fish today, too.
Which charity was begun by Christians and uses envelopes?|Christian Aid|Islamic Relief|Khalsa Aid|Its big week is in May.
What does Islam say about interest on loans?|It is not allowed|It is a must|It is funny|Islamic banks share profit instead.
Is it better to give or to change the law?|Many say do both|Give nothing|Neither|Why are they poor? Bishop Câmara asked that.`),
r('Prejudice','First the thought. Then the act.','people-hugging',`
is prejudice, a thought|I bet he is a thief, girls cannot do maths|You decided before you knew.
is discrimination, an act|not giving her the job, keeping them out of the club|The Equality Act bans it.`,`
prejudice = judging before you know
discrimination = treating a group unfairly
racism = hatred or unfairness because of race
antisemitism = hatred of Jewish people
Islamophobia = hatred of Muslims
Equality Act = a UK law from 2010
ally = someone who stands beside you`,`
What does the Good Samaritan teach?|Your neighbour is anyone who needs you|Avoid strangers|Carry cash|The helper was from a hated group.
What does the Bible say in Galatians 3?|All are one in Christ|Some are better|Trust no one|Neither Jew nor Greek, slave nor free.
You hear a racist joke. What can you say?|I do not find that funny|Ha ha|Nothing at all, ever|Then see if the person it hurt is OK.
What is unconscious bias?|A leaning you do not know you have|Being asleep|A big lie|Everyone has some. Look for yours.
Why did the Stephen Lawrence case matter?|It showed racism inside the police|He was famous|It was a film|He was 18, and was killed in 1993.`),
r('Extremism','It starts by making the world simple.','warning',`
is a warning sign of extremism|us against them, secret groups, being told not to trust your family|It can be any cause.
protects you|friends of many kinds, asking questions, an adult you trust|Talk early.`,`
extremism = views that attack the rights of others
radicalise = draw someone into extreme views
fundamentalist = takes holy words very strictly
terrorism = using fear and violence for a cause
grooming = winning trust in order to use someone
British values = democracy, law, liberty, respect
interfaith = people of many faiths together`,`
Do extremists speak for a whole faith?|No, very few agree with them|Yes|Always|Nearly all the victims are ordinary people.
Who can be drawn in?|Anyone who feels alone or angry|Only one religion|Only boys|There are far-right ones, too.
A friend shares hate videos. What should you do?|Tell an adult you trust|Share them|Leave them to it|It may save them.
What did Manchester do after the 2017 bomb?|Came together with a song and a vigil|Hid|Closed the city|People sang Don’t Look Back in Anger.
What does an extremist hate most?|A calm question|A loud song|Rain|How do you know that?`),
r('Caring for creation','We borrow it from our children.','seedling',`
is an act of care from a faith|planting trees at a temple, a green mosque, a church with solar panels|Faith gets its hands dirty.
harms the world|flying for a weekend, throwing away good food, cutting old forest|It adds up.`,`
steward = looks after what belongs to someone else
khalifah = being a carer for the Earth in Islam
dominion = having power over
bal tashchit = the Jewish rule: do not waste
environment = the world around us
animal rights = the idea that animals have rights, too
Laudato Si’ = Pope Francis’s letter on the planet`,`
What do Jains do to protect tiny creatures?|Sweep the path as they walk|Nothing|Eat them|Ahimsa goes all the way.
Where is Europe’s first eco-mosque?|Cambridge|Paris|Rome|It opened in 2019.
What does dominion mean to most Christians now?|Care, not use as you like|Do what you like|Win|Genesis says to look after the garden.
Are most vegans religious?|No, many choose it for animals or the planet|Yes|All are Hindu|Many Hindus and Jains eat no meat.
Who said that our house is on fire?|Greta Thunberg|Noah|Darwin|She was 16.`),
r('Small faiths, old faiths','You may have a neighbour who follows one.','fire',`
is an ancient faith still alive|Zoroastrianism, Shinto, Judaism|They are thousands of years old.
began in the last 200 years|the Bahá’í Faith, Rastafari|They are quite new.`,`
Jainism = a faith from India of no harm at all
Zoroastrianism = an old faith from Persia, with fire as a sign of God
Bahá’í = a faith that says all religions come from one God
Shinto = Japan’s old way of honouring spirits
Rastafari = a faith from Jamaica
pagan = follows nature and old gods
kami = spirits in Shinto`,`
Which rock star was from a Zoroastrian family?|Freddie Mercury|Bob Marley|Elton John|His family were Parsis from India.
What do you pass through at a Shinto shrine?|A red torii gate|A tunnel|A shop|You wash your hands first.
How do Jains try to live?|Harm no living thing|Win every war|Eat a lot|Some monks cover their mouths so as not to hurt insects.
Who is important to Rastafari?|Haile Selassie of Ethiopia|Henry VIII|Buddha|His name before was Ras Tafari.
Where do pagans gather for midsummer?|Stonehenge|Wembley|The Shard|They watch the Sun come up.`),
r('Religion and the law','Who makes the rules?','classical-building',`
is a link between Church and state in England|bishops in the House of Lords, a king crowned by an archbishop|It is the established Church.
is a rule to protect belief|the Equality Act, the right to wear a turban on a motorbike|People fought for them.`,`
established church = the official one of a country
secularism = keeping religion and government apart
blasphemy = saying bad things about what is holy
faith school = a school run with a religion
exempt = let off a rule
legal = allowed by law
moral = right, whether it is the law or not`,`
Who is the head of the Church of England?|The King|The Pope|The Prime Minister|The Archbishop of Canterbury is its top bishop.
Is something always right if it is legal?|No|Yes|Only here|Slavery was once legal.
When did England end its blasphemy law?|2008|1508|1908|Hate against people for their faith is still a crime.
What does a secularist want?|No special power for any faith|No faith at all|One faith for all|Many believers are secularists, too.
What is a good question on faith schools?|Do they bring people together or apart?|Are they tall?|Are they old?|There is evidence on both sides.`),
r('How do we decide what is right?','Rules, results or love?','railway-track',`
looks at the results|the greatest good for the most people, will it help or hurt?|This is utilitarianism.
looks at the rules|never lie, always keep a promise, treat all people the same|This is duty.`,`
utilitarian = does what brings the most happiness
duty = what you must do, whatever happens
Golden Rule = treat others as you want to be treated
absolute = always true
relative = it depends
virtue = a good habit, like courage
dilemma = a hard choice between two things`,`
Who said to act only as you would want everyone to act?|Immanuel Kant|Jeremy Bentham|Aristotle|What if everyone lied?
Who wanted the greatest happiness for the greatest number?|Jeremy Bentham|Kant|Buddha|His dressed-up skeleton sits in a London university!
A train will hit five people. You can turn it to hit one. What is it?|The trolley problem|A sum|A joke|People say pull. Would you push someone?
What is the Golden Rule in most faiths?|Do to others as you would like done to you|Gold is good|Win|Nearly every faith has a form of it.
What would Aristotle ask?|What would a good person do?|What is the law?|What is cheap?|You become brave by doing brave things.`),
r('My worldview now','Older, wiser, still wondering.','compass',`
is a good end to a belief sentence|because, although, which means that|Give your reasons.
is a lazy end to a belief sentence|just because, everyone knows, whatever|Try harder!`,`
reflect = look back and think
respect = care about someone even if you disagree
empathy = feel what someone else feels
conviction = something you strongly believe
dialogue = a real talk where both listen
tolerance = letting others be different
wisdom = knowing what matters`,`
Can you change your mind?|Yes, it is a sign that you think|No|Only once|Good reasons should move you.
What is steelmanning?|Putting their view as strongly as you can|Fighting|Making swords|Then see if you still disagree.
Which question can RE help with?|How should I live?|What is 7 × 8?|Where is Peru?|No one else can answer it for you.
What do you do when you do not understand a belief?|Ask politely|Laugh|Guess|Please help me to understand.
What did you find most surprising this year?|Your own answer is right|There is no answer|The teacher’s one|Tell someone about it today.`),
r('Grand RE quiz','Many paths, one classroom.','trophy',`
is linked to Islam|Tawhid, wudu, zakah|One God.
is linked to Judaism|mezuzah, Shabbat, 613 commands|A promise.
is linked to Buddhism|dukkha, metta, the Middle Way|Wake up.`,`
moksha = free from rebirth
sewa = helping with no reward
Trinity = Father, Son and Holy Spirit
theodicy = why does God allow suffering?
restorative justice = making it right face to face
agnostic = we cannot know
covenant = a promise with God`,`
Who founded the Khalsa?|Guru Gobind Singh|Guru Nanak|Ali|It was in 1699.
Which festival ends Ramadan?|Eid al-Fitr|Easter|Diwali|It is the feast of breaking the fast.
Which word means no harm?|Ahimsa|Karma|Creed|Gandhi lived by it.
Who said that all is dukkha?|The Buddha|Moses|Paul|Then he showed the way out.
What do all these faiths share?|Care for others|One book|One hat|That is a good place to stop, and to start.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].re.days=1;
}
