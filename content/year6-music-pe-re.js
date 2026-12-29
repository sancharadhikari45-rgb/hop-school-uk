/* YEAR 6 MUSIC, PE AND RELIGIOUS EDUCATION (ages 10 to 11), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:m,back:mb}=KIT.weeks('music',6), {wk:p,back:pb}=KIT.weeks('pe',6), {wk:r,back:rb}=KIT.weeks('re',6);
COURSE[6].music=[
/* ---- autumn term ---- */
m('Listen like a musician','Name it, then prove it.','headphone',`
is a word for how music is joined|legato, staccato, slurred|It is called articulation.
is a word for how loud music is|forte, piano, crescendo, mezzo piano|It is called dynamics.`,`
articulation = how each note is played
dynamics = loud and soft
tonality = major or minor
timbre = the colour of a sound
texture = how many layers there are
structure = the order of the parts`,`
Which one is a fact you can hear?|The drums drop out in the chorus|It is the best song ever|I like it|You could show the exact place.
The music goes from pp to ff. What happens?|Very soft to very loud|Very fast to slow|High to low|One p is soft and two is very soft.
A tune is played by one flute with no other sound. What is the texture?|Monophonic|Polyphonic|Thick|Mono means one.
Slow, minor and low. What might it be for?|A sad scene|A party|A race|Each choice adds to the mood.`),
m('Songs of the First World War','Pack up your troubles.','military-medal',`
is a song soldiers sang|Pack Up Your Troubles, It’s a Long Way to Tipperary, Keep the Home Fires Burning|They kept spirits up.
helps men march together|a steady beat of two, a strong chorus, short lines|Left, right!`,`
march = music with a strong beat of two or four
morale = how cheerful people feel
chorus = the part all can sing
The Last Post = a bugle call to remember the dead
Gustav Holst = wrote The Planets as war came
partner songs = two songs that fit together`,`
How many beats in a bar suits marching?|2 or 4|3|5|You have two feet!
Two songs share the same chords. What can you do?|Sing them at the same time|Nothing|Swap words|They are partner songs.
What instrument plays The Last Post?|A bugle|A harp|A violin|It has no valves.
Why did sad men sing happy songs?|To keep going together|They were not sad|They had to|Music can lift you.`),
m('Swing and big bands','One, two, one-two-three-four!','saxophone',`
is in a big band|saxophones, trumpets, trombones, a rhythm section|About 17 players.
belongs to the rhythm section|the drum kit, the double bass, the piano, the guitar|They keep the beat.`,`
swing = long-short, long-short notes
riff = a short tune that repeats
Duke Ellington = led a great band and wrote over 1,000 pieces
Ella Fitzgerald = the First Lady of Song
scat = singing with made-up sounds
Glenn Miller = wrote In the Mood`,`
How is swing different from straight?|The first note is longer than the second|It is slower|It is louder|Say: doo-ba, doo-ba.
What does a walking bass do?|Plays a note on every beat|Walks off|Sleeps|It steps up and down.
Dizzy Gillespie played the trumpet with what?|Big round cheeks and a bent bell|One hand|A bow|The bell was sat on at a party!
Where did swing dancers do the Lindy Hop?|In Harlem in New York|In Rome|In Leeds|The Savoy Ballroom let all people dance together.`),
m('Songs of the Second World War','We’ll meet again.','radio',`
was a star of wartime songs|Vera Lynn, Glenn Miller, Gracie Fields|They were on the radio.
makes a song easy to sing along to|small steps, a repeated chorus, a slow beat|All can join in.`,`
Vera Lynn = the Forces’ Sweetheart
phrase = a musical sentence
sequence = a pattern that moves up or down
harmony = notes that sound together
ENSA = shows for the troops
Music While You Work = a radio show for factories`,`
Why did factories play music?|People worked better|To keep warm|To hide noise|It was on twice a day.
Which Beethoven tune meant victory, as its rhythm is V in Morse?|The Fifth Symphony|Für Elise|The Moonlight Sonata|Short, short, short, long.
How many bars are in most song phrases?|4|40|1|You can hear the breath.
What makes We’ll Meet Again hopeful?|It says we will, with a warm major tune|It is fast|It has drums|Words and music agree.`),
m('Steel pan and calypso','From oil drum to orchestra.','bell',`
was brought by Windrush people|calypso, steel pan, ska|Lord Kitchener sang on the dock.
is true of a steel pan|it is made from an oil drum, it is played with rubber sticks, it has notes in a ring|It was born in Trinidad.`,`
calypso = a song with news and jokes
steel pan = born in Trinidad in the 1930s
Lord Kitchener = sang London Is the Place for Me
soca = soul mixed with calypso
syncopation = stress off the beat
call and response = one sings and all answer`,`
Why were pans first made?|Drums had been banned|To cook|For the rain|People made music from what they had.
How do you make a long note on a pan?|Roll the sticks fast|Hold it|Hit it hard|It is called a roll.
What would a calypso about your school be?|Funny and true|Very sad|With no words|Names and news go in.
Which beat pattern is most calypso?|3 + 3 + 2|4 + 4|1 + 7|It adds up to 8.`),
m('Reading rhythm: dotted notes and rests','A dot adds half.','musical-note',`
lasts one beat|a crotchet, two quavers, four semiquavers|In 4/4 time.
lasts more than one beat|a minim, a dotted crotchet, a semibreve|Count it.`,`
dot = adds half the note’s length
tie = joins two notes into one long sound
rest = silence that you count
time signature = beats in a bar
anacrusis = notes before the first strong beat
bar line = splits music into bars`,`
How long is a dotted minim?|3 beats|2 beats|4 beats|2 + 1
How long is a dotted crotchet?|1½ beats|1 beat|2 beats|1 + ½
A 4/4 bar has a dotted minim. What fits?|A crotchet|A minim|A semibreve|3 + 1 = 4
What does 6/8 feel like?|Two big beats, each split in three|Six slow beats|A march in four|Skip to it: jig-ga-ty jig-ga-ty.
Which one is not silent?|A tie|A crotchet rest|A bar’s rest|A tie holds the sound on.`),
m('Major and minor chords','One finger changes the mood.','musical-keyboard',`
has a major feel|Ode to Joy, Happy Birthday, Twinkle Twinkle|Bright and open.
has a minor feel|We Three Kings (the verse), a spooky film tune, Greensleeves|Darker and sadder.`,`
triad = a chord of three notes
C major = C, E, G
C minor = C, E flat, G
A minor = A, C, E
root = the note a chord is named after
arpeggio = a chord played one note at a time`,`
Which note changes from C major to C minor?|The middle one|The lowest|The highest|E goes down to E flat.
What are the notes of F major?|F, A, C|F, G, A|F, B, D|Skip a white note each time.
What are the notes of G major?|G, B, D|G, A, B|G, C, E|Root, third, fifth.
Which chord has two notes the same as C major?|A minor|D minor|F sharp major|C and E are in both.`),
m('Blues and twelve bars','Woke up this morning...','guitar',`
is a part of the blues|bent notes, sad words, call and response, a set of 12 bars|It grew from work songs.
is a blues star|Bessie Smith, B. B. King, Robert Johnson|They told it as it was.`,`
12-bar blues = a pattern of chords 12 bars long
blue note = a note bent a bit low
AAB = sing a line, sing it again, then answer
chords I, IV and V = the three in the blues
B. B. King = called his guitar Lucille
improvise = make it up as you play`,`
In C, which chords do you need?|C, F and G|C, D and E|A and B|They are chords 1, 4 and 5.
How many bars of C start the 12-bar blues?|4|1|8|C C C C, F F C C, G F C C
In AAB, which line is new?|The third|The first|The second|Sing it twice, then answer.
Which music grew from the blues?|Rock and roll|Gregorian chant|The minuet|Elvis and the Beatles both borrowed from it.`),
m('Play as a band','Listen more than you play.','drum',`
is good band work|watch each other, count in, play softly under a solo, keep going after a slip|The band comes first.
spoils a band|playing over the singer, speeding up, stopping to moan|Use your ears.`,`
count in = one, two, three, four, before you start
ensemble = playing as one group
balance = no part drowns the rest
cue = a sign to start
solo = one player is in front
tempo = the speed`,`
You make a mistake in a show. What do you do?|Keep going and smile|Stop|Start again|Most people will not notice.
The band gets faster and faster. Who can fix it?|The drummer, with all listening|The crowd|Nobody|Use a metronome to practise.
How do you practise a hard bar?|Slowly, over and over, then join it up|Fast, once|Skip it|Slow is the way to fast.
Where should you look in a band?|At each other|At your shoes|At the clock|Eyes help you start and stop as one.`),
m('Songwriting: words that matter','Say one true thing.','pencil',`
is part of a song|a verse, a chorus, a bridge, a hook|Each has a job.
is a way to make words stronger|a clear picture, a rhyme that surprises, a word that repeats|Show, do not tell.`,`
hook = the bit that sticks in your head
bridge = a new part near the end
syllable = one beat of a word
rhyme scheme = the pattern of rhymes, such as ABAB
lyrics = the words
melody = the tune`,`
Which line shows and does not tell?|Your chair is empty at the table|I am sad|It is bad|We see it, so we feel it.
Your line has too many syllables. What do you do?|Cut a word|Sing faster and faster|Shout|Clap it to check.
Which part tells the story?|The verses|The chorus|The hook|The chorus says the main idea.
What does a bridge give you?|A change before the last chorus|A river|The end|New chords or new words.`),
m('Women of soul and Motown','Respect!','star',`
is a soul or Motown singer|Aretha Franklin, Diana Ross, Stevie Wonder, Marvin Gaye|They changed pop.
is heard in Motown songs|a tambourine on the beat, a strong bass, backing singers, strings|It came from Detroit.`,`
soul = gospel joined with rhythm and blues
Motown = a label begun by Berry Gordy in Detroit
Aretha Franklin = the Queen of Soul
backing vocals = singers behind the star
melisma = many notes on one syllable
gospel = joyful songs from Black churches`,`
Which song did Aretha spell out?|R-E-S-P-E-C-T|A-B-C-D|Y-E-S|It became a song for equal rights.
Where did many soul singers learn to sing?|In church|On TV|At sea|Gospel gave them power.
What does Motown stand for?|Motor Town|Moon Town|More Tone|Detroit made cars.
Stevie Wonder could play what?|Piano, drums, harmonica and more|Only the triangle|Nothing|He was signed at 11.`),
m('Benjamin Britten and the orchestra','Take it apart, put it together.','violin',`
is in the string family|the viola, the cello, the double bass, the harp|They have strings.
is in the woodwind family|the oboe, the bassoon, the clarinet, the flute|You blow across a hole or a reed.`,`
Benjamin Britten = a composer from Suffolk
Young Person’s Guide to the Orchestra = shows each family in turn
variation = the tune, changed
fugue = a tune that chases itself
War Requiem = mixes Latin prayers with Owen’s poems
conductor = leads the orchestra`,`
Whose tune did Britten use for his guide?|Purcell|Mozart|Elgar|It was 250 years old.
How does the piece end?|A fugue with every instrument|One flute|Silence|Then the big tune comes back on top.
Which is the lowest woodwind of these?|The bassoon|The flute|The oboe|A long tube makes a low sound.
Why did Britten use war poems in 1962?|He hated war|He lost a bet|They rhymed|It was for the new cathedral in Coventry.`),
m('Christmas concert skills','Breathe, stand tall, shine.','christmas-tree',`
helps a choir|stand tall, breathe low, watch the leader, round vowels|One sound from many mouths.
is a voice type|soprano, alto, tenor, bass|High to low.`,`
soprano = the highest voice
alto = below soprano
descant = a high tune over the top
diction = clear words
a cappella = with no instruments
unison = all sing the same tune`,`
Where should your breath go?|Down low, so your tummy moves|Up in your shoulders|In your cheeks|It lasts longer.
What makes words clear at the back?|Crisp ends, such as t and d|Loud vowels only|Speed|Sing: silent nighT.
How do you hold your own part?|Listen to yours and feel how it fits|Cover your ears|Sing louder|Sit with your group first.
What was the 1914 Christmas truce known for?|Singing carols from the trenches|A concert in Paris|A radio show|Stille Nacht drifted over.`),
mb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
m('Film music: heroes and danger','Two notes and you are scared.','movie-camera',`
makes music tense|low repeated notes, a slow build, odd harmony, sudden silence|Your heart speeds up.
makes music sound heroic|brass, big leaps, a major key, a marching beat|Think of a cape!`,`
leitmotif = a tune for one person or idea
underscore = music under the talking
John Williams = wrote for Star Wars and Jaws
Hans Zimmer = mixes synths with an orchestra
Hildur Guðnadóttir = won an Oscar for Joker
spotting = choosing where music will go`,`
How many notes make the Jaws tune so scary?|2|20|100|They get faster and faster.
The hero is sad. What can the composer do to the hero’s tune?|Play it slowly in a minor key|Leave it out|Make it faster|We still know it is them.
Why leave silence before a jump scare?|You relax, then BANG|To save money|By mistake|Silence is a tool.
Scene is 30 seconds at 120 beats a minute. How many beats?|60|120|30|120 is 2 each second.`),
m('Compose for a film clip','Sync it!','laptop',`
goes on your cue sheet|the time, what we see, the mood, the instrument|Plan it like a map.
is a way to join two moods|a long held note, a drum roll, a fade, a key change|It smooths the cut.`,`
cue = one piece of film music
hit point = music and picture meet
drone = one long low note
ostinato = a pattern that repeats
loop = a bit of music that repeats on a computer
layering = adding parts one by one`,`
How do you build excitement with an ostinato?|Add a layer each time|Stop it|Play it once|Louder and thicker.
A door slams at 0:14. What do you want at 0:14?|A hit|A lullaby|Nothing at all in the whole film|That is a hit point.
Your music hides the words. What do you do?|Turn it down or thin it out|Turn the words off|Add drums|This is called ducking.
Try the same clip with a happy tune. What do you learn?|Music changes what we think we see|Nothing|It is broken|Then pick the one you mean.`),
m('Minimalism: small changes','The same, the same, the same... not quite.','repeat-button',`
is true of minimalist music|short patterns, slow change, a steady pulse, many repeats|You sink into it.
is a minimalist composer|Steve Reich, Philip Glass, Terry Riley, Anna Meredith|It began in the 1960s.`,`
minimalism = a lot from a little
phase = two copies slip apart
cell = a tiny pattern
Clapping Music = by Steve Reich, for two people
additive = add one note each time
pulse = the steady beat`,`
In Clapping Music, what does player 2 do?|Moves along by one beat each time|Claps the same all through|Sits down|In the end they meet again.
A cell has 3 notes and another has 4. When do they start together again?|After 12 notes|After 7|After 1|12 is in both tables.
What gives you interest if the tune hardly changes?|Tiny changes in rhythm, loudness or layers|A joke|A new singer|Your ear learns to notice.
What machine gave Reich the idea?|Two tape players going out of time|A washing machine|A clock|He heard a preacher’s voice slip.`),
m('Music and protest','A song can march.','raised-fist',`
is a protest song|We Shall Overcome, Blowin’ in the Wind, Free Nelson Mandela|People sang for change.
makes a protest song work|a chorus all can sing, plain words, repeats, a strong beat|Thousands sing it at once.`,`
We Shall Overcome = sung in the fight for civil rights
Bob Dylan = asked how many roads
Miriam Makeba = sang against apartheid
Billie Holiday = sang Strange Fruit
Nkosi Sikelel’ iAfrika = part of South Africa’s anthem
anthem = a song that stands for a group`,`
Why did South Africa stop Miriam Makeba from coming home?|She spoke against apartheid|She lost her ticket|She sang badly|She was away for 30 years.
What did Ethel Smyth write for the suffragettes?|The March of the Women|Jerusalem|Yesterday|She led it in prison with a toothbrush!
What would you sing about?|Something I want to change|Nothing|My socks|Unless it is a very good sock song.
How do questions help in a song?|They make us think of our own answer|They fill space|They rhyme|How many times...?`),
m('Music of South Africa','Voices like a warm wind.','globe-showing-europe-africa',`
is heard in South African singing|many-part harmony, call and response, a deep bass, stamping feet|It needs no instruments.
is a South African star|Ladysmith Black Mambazo, Miriam Makeba, Hugh Masekela|Listen to all three.`,`
isicathamiya = soft singing on tiptoe
gumboot dance = slap your boots in rhythm
Siyahamba = we are walking
Zulu = a people and a language
Graceland = Paul Simon’s record with South African players
click = a sound in the Xhosa language`,`
Why did miners make gumboot dances?|Talking was banned, so they sent signals|To clean boots|To get warm only|It became an art.
Why tiptoe in isicathamiya?|So the guards would not hear|The floor was hot|For fun|The name comes from a word for stalking.
How many parts does Siyahamba often have?|3 or 4|1|20|Learn one, then layer.
What does harmony need?|At least two different notes at once|One note|A drum|Then your ear hears a chord.`),
m('Treble and bass clef','Two hands, two maps.','musical-score',`
would use the bass clef|a cello, a tuba, a double bass, a left hand on the piano|Low sounds.
would use the treble clef|a flute, a violin, a trumpet, a right hand on the piano|High sounds.`,`
FACE = the spaces in the treble clef
EGBDF = the lines in the treble clef
ACEG = the spaces in the bass clef
GBDFA = the lines in the bass clef
middle C = on a short line between the two staves
ledger line = an extra short line`,`
How many lines does a stave have?|5|4|6|And four spaces.
What is a sharp?|Up a semitone|Down a semitone|Very loud|A flat goes down.
Which note is on the bottom line of the treble clef?|E|F|G|Every Good Boy Deserves Football.
How many semitones are in an octave?|12|8|7|Count black and white keys.
What does a natural sign do?|Cancels a sharp or flat|Makes it loud|Ends the tune|It looks like a small box with legs.`),
m('Improvise with a scale','Five notes, no wrong ones.','musical-keyboard',`
is in C major pentatonic|C, D, E, G, A|There is no F or B.
makes a better solo|leave gaps, repeat an idea, start low and grow, end on the home note|Tell a tiny story.`,`
pentatonic = five notes
question and answer = one phrase asks and the next replies
home note = where the tune comes to rest
motif = a tiny idea
trade fours = take turns, four bars each
space = the silence between notes`,`
Which two notes of the C scale are left out?|F and B|C and G|D and A|They clash most.
Miles Davis said to play what is not there. What did he mean?|Use silence|Lose the music|Play fast|Space lets the notes speak.
A question phrase ends on D. Where could the answer end?|On C|On D again|On nothing|C is home.
You hit a note you did not mean. What do you do?|Play it again as if you did|Stop|Say sorry|Jazz players do this all the time.`),
m('Electronic music pioneers','Tape, wires and a hum.','control-knobs',`
is a way to change a sound|reverse it, loop it, stretch it, add echo|One sound can be a thousand.
was an electronic pioneer|Delia Derbyshire, Daphne Oram, Wendy Carlos, Kraftwerk|They made sounds no one had heard.`,`
Delia Derbyshire = made the Doctor Who theme in 1963
Daphne Oram = drew sound on film
synthesiser = makes sound with electricity
sample = a short recording used again
reverb = the sound of a big room
filter = takes away high or low parts`,`
How did Delia make the Doctor Who tune?|Cut up tape and joined it note by note|On a harp|On a phone|One note was a plucked string.
Which wave sounds most pure, like a tuning fork?|A sine wave|A square wave|A saw wave|It has no other tones in it.
What does a low-pass filter do?|Lets low sounds through|Lets high sounds through|Makes it loud|It sounds as if you are under water.
You want a small voice to sound like it is in a cathedral. What do you add?|Reverb|Speed|A beat|Clap in a big hall and hear it.`),
m('Musical theatre: tell it in song','When words are not enough, you sing.','performing-arts',`
is a job in a show|a lyricist, a choreographer, a musical director, an understudy|It takes a huge team.
is a kind of song in a show|an I want song, a duet, a big opening, a finale|Each one moves the story.`,`
libretto = the words of the whole show
overture = plays before it starts
choreographer = plans the dance
reprise = a song comes back
triple threat = can sing, dance and act
Lin-Manuel Miranda = wrote Hamilton`,`
What does an I want song tell us?|What the hero dreams of|What is for tea|The end|It comes near the start.
Hamilton tells old history with what?|Rap and hip hop|Only harps|Mime|It fits over 20,000 words.
Two people sing different tunes at once. What can it show?|They feel two different things|They are lost|A mistake|Then they may join in harmony.
How do you act a song?|Think the thought just before you sing it|Wave a lot|Look at the floor|The voice follows the thought.`),
m('Bhangra','Dhol, dance, joy.','drum',`
is heard in bhangra|the dhol drum, a chaal rhythm, shouts of hoi, a plucked tumbi|You have to dance.
is a place in the bhangra story|Punjab, Southall, Birmingham|It came to Britain with people.`,`
dhol = a big two-headed drum
chaal = the swinging eight-beat rhythm
tumbi = has one string
Punjab = a region in India and Pakistan
Vaisakhi = the harvest festival
fusion = two styles mixed`,`
What was bhangra first for?|To mark the harvest|To sleep|To march|Farmers danced in the fields.
How is a dhol played?|With two different sticks, one for bass and one for treble|With a bow|With feet|The thick one is bent.
What did British players add in the 1980s?|Synths, guitars and drum machines|Bagpipes only|Nothing|It filled clubs in Birmingham.
How many beats are in the chaal?|8|3|5|Swing it: long short long short.`),
m('Vivaldi, Mozart, Chopin: which era?','Clues in the sound.','violin',`
is a clue to Baroque music|a harpsichord, busy tunes, sudden loud and soft, curly ornaments|About 1600 to 1750.
is a clue to Romantic music|a huge orchestra, stormy feelings, long tunes, a grand piano|About 1820 to 1900.`,`
Baroque = Bach, Handel and Vivaldi
Classical = Mozart and Haydn
Romantic = Chopin and Tchaikovsky
Clara Schumann = a star pianist who wrote music too
Chevalier de Saint-Georges = a Black composer and swordsman in Paris
concerto = one star with an orchestra`,`
Neat, clear, balanced phrases. Which era?|Classical|Romantic|Rock|It was about 1750 to 1820.
What does Vivaldi’s Spring copy?|Birds, a storm and a barking dog|A train|A war|Look for the poem in the score.
Which one was written first?|The Four Seasons|The Nutcracker|The Planets|About 1720.
Mozart wrote his first pieces at what age?|5|25|50|His sister Nannerl was brilliant too.`),
mb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
m('Britpop, grime and today','Now that is what I call music.','microphone',`
is a British act|Stormzy, Adele, Dave, Little Simz|They write about real life.
is heard in grime|a fast beat of about 140, deep bass, rap, a cold synth|It began in east London.`,`
grime = born in London in the early 2000s
MC = raps over the beat
flow = how the words ride the beat
bar = four beats, or one line of rap
producer = makes the backing
Mercury Prize = for the best British album`,`
How many beats in a minute is grime?|About 140|About 60|About 300|Tap two each second and a bit more.
Who was the first grime artist to win the Mercury Prize?|Dizzee Rascal|Ed Sheeran|Elgar|In 2003.
What makes a good flow?|Breath in the right place and rhymes inside lines|Shouting|Mumbling|Try it over a click.
What did Stormzy pay for at Cambridge?|Places for Black students|A pool|A statue|Music can open doors.`),
m('Make a beat','Kick, snare, hat.','drum',`
is part of a drum kit|the kick, the snare, the hi-hat, the crash|Learn where each one goes.
is a way to make a beat less stiff|move a hit off the grid, change how hard, leave a gap|It is called groove.`,`
kick = the big low drum
snare = the sharp crack
hi-hat = two small cymbals
backbeat = beats 2 and 4
drum fill = a short burst that leads on
BPM = beats per minute`,`
In a basic rock beat, where does the snare go?|On 2 and 4|On 1 and 3|On every quaver|The kick is on 1 and 3.
You have 16 steps in a bar. Which steps are the four beats?|1, 5, 9, 13|1, 2, 3, 4|4, 8, 12, 16|Every fourth one.
Where does a fill go best?|In the last bar before a new part|All the time|At the start|It says: here we go!
100 BPM. How long are 50 beats?|30 seconds|50 seconds|2 minutes|50 is half of 100.`),
m('Texture: from one to many','Thin, thick, woven.','thread',`
has a thin texture|one singer alone, a flute with a soft drum, a bird call|Few layers.
has a thick texture|a full orchestra, a round in eight parts, a wall of guitars|Many layers.`,`
monophonic = one line alone
homophonic = a tune with chords
polyphonic = many tunes at once
round = each group starts after the last
counter-melody = a second tune that fits
drone = a note that goes on and on`,`
A singer with a strumming guitar. What texture is it?|Homophonic|Monophonic|Polyphonic|A tune and chords.
Frère Jacques in four groups. What texture is it?|Polyphonic|Monophonic|Silent|The same tune, but woven.
How could you make the last verse special?|Drop to one voice, then all come in|Keep it the same|Cut it|Change is what we notice.
Spem in Alium by Tallis has how many parts?|40|4|2|Eight choirs in a ring.`),
m('Gamelan','Bronze, water, moon.','bell',`
is in a gamelan|gongs, metal bars, drums, bamboo flutes|It comes from Indonesia.
is a rule in a gamelan|take off your shoes, never step over a gong, all play as one|It is treated with respect.`,`
gamelan = an orchestra of gongs and metal keys
Java = its music is slow and smooth
Bali = its music is fast and bright
gong ageng = the biggest gong, which ends each cycle
pelog = a scale of seven notes
interlocking = two players share one fast tune`,`
What does the biggest gong tell you?|The cycle is done and starts again|Lunch|Danger|Time goes round, not along.
Which French composer heard one in Paris in 1889 and loved it?|Debussy|Bizet|Berlioz|You can hear it in his piano music.
How can two players make a tune too fast for one?|Each plays every other note|They run|They cheat|It is called kotekan.
What often happens with a gamelan?|A shadow puppet show|A football match|An exam|It may last all night.`),
m('Sound and science','Why does it sound like that?','loudspeaker',`
makes a note higher|a shorter string, a tighter string, a thinner string, a shorter tube|It shakes faster.
makes a note louder|blow harder, a bigger hit, a hollow box|It shakes more, not faster.`,`
frequency = shakes per second, in hertz
amplitude = how big the shakes are
resonance = one thing makes another shake
harmonics = quiet high notes inside a note
decibel = measures loudness
pitch = how high or low`,`
Orchestras tune to A. What is its frequency?|440 Hz|44 Hz|4,400 Hz|The oboe gives it.
A goes up one octave. What is the frequency?|880 Hz|441 Hz|220 Hz|It doubles.
You halve a string. How much higher is the note?|One octave|One tone|A bit|Pythagoras found this.
How loud can be harmful if it goes on for hours?|Over 85 decibels|Over 10|Over 30|Turn it down and take breaks.`),
m('Conduct it!','Down, left, right, up.','raised-hand',`
is shown by a conductor|when to start, how fast, how loud, the mood|It is all in the hands.
is a famous conductor|Marin Alsop, Simon Rattle, Gustavo Dudamel|Watch their faces.`,`
baton = the conductor’s stick
downbeat = the first beat, hand goes down
upbeat = the breath before
Marin Alsop = first woman to lead the Last Night of the Proms
Chineke! = an orchestra for Black and diverse players
score = all the parts on one page`,`
What is the pattern for four beats?|Down, in, out, up|Up, up, up, up|Round and round|Down is always beat 1.
Small soft hands. What do they ask for?|Quiet|Loud|Stop|Big arms ask for more.
Who set up Chineke!?|Chi-chi Nwanoku|Mozart|Holst|She plays the double bass.
What does the left hand often show?|Loud, soft and who comes in|The time|Nothing|The right hand keeps the beat.`),
m('Folk songs and sea shanties','Haul away!','sailboat',`
is true of folk songs|no one knows who wrote them, they change as they are passed on, they tell of work and love|They belong to all of us.
is a job a shanty helped with|hauling ropes, turning the capstan, pumping water out|All pull on the beat.`,`
folk song = passed on by mouth
shanty = a work song for sailors
shantyman = sings the lines alone
capstan = a big wheel that lifts the anchor
fiddle = a violin for dancing
Cecil Sharp = wrote down thousands of old songs`,`
Drunken Sailor: where do they pull?|On the strong beats|In the gaps|At the end only|Way hay and UP she rises.
Which form is a shanty?|Call and response|Rondo|Fugue|One sings, all answer.
Why do two villages sing the same song with different words?|People remember and change it|They cheat|It was printed wrong|This is the folk process.
Which song about a whaling ship was a huge online hit in 2021?|Wellerman|Yesterday|Jerusalem|It is from New Zealand.`),
m('Leavers’ song 1: write','Seven years in three minutes.','school',`
could go in our song|the first day, a funny trip, the lunch hall, saying goodbye|Small true things are best.
is a musical choice to make|the key, the speed, the chords, the shape|Say why you chose each.`,`
key = the home scale
verse = tells the story
pre-chorus = lifts you to the chorus
nostalgia = happy and sad about the past
range = from the lowest note to the highest
draft = a first try`,`
How wide a range suits a whole class?|About an octave|Three octaves|Two notes|Middle C to the next C.
The chorus must lift. What can you do?|Go higher and add voices|Go lower and quieter|Stop|Think of the sun coming out.
Four chords for the whole song. Which fit in C?|C, G, A minor, F|C, D flat, B, E flat|Any four|Hundreds of hits use them.
Two groups wrote two good lines. How do you choose?|Sing both and vote|Fight|Pick the longer|Or use both!`),
m('Leavers’ song 2: polish and perform','Lights up.','microphone',`
helps on the day|warm up, a drink of water, eyes up, a deep breath|You are ready.
helps in practice|start with the hard bit, record it, practise the ending, swap ideas|Do not just sing it all through.`,`
dress rehearsal = the last practice, all as on the day
stage presence = how you hold the crowd
cue = when to begin
projection = making your voice reach the back
soundcheck = test the microphones
encore = one more!`,`
How do you use a microphone?|A fist from your mouth, and point it at you|Eat it|Behind your back|Never blow in it.
You feel shaky. What does it mean?|Your body is ready to do something big|You will fail|You are ill|Breathe out slowly.
The end is a mess. How many times do you run just the end?|Until it works, then twice more|Once|None|Start strong and end strong.
What do you do as people clap?|Smile and bow|Run|Talk|Let them thank you.`),
m('My music, my playlist','What does your music say?','headphone',`
is a fair reason to like a song|the bass makes me move, the words tell my story, the harmony gives me goosebumps|You point to the music.
is only what others think|it is number one, my friend likes it, it is cool|What do YOU hear?`,`
genre = a kind of music
taste = what you like
influence = what gave them ideas
sample = a bit from an older record
playlist = songs in an order you choose
curator = one who picks with care`,`
How do you find new music?|Follow what your favourite artist listened to|Wait|Only use one song|It is like a family tree.
You hate a song at first. What can you do?|Listen three times and find one good thing|Turn it off for ever|Tell them|Ears can grow.
What order makes a playlist flow?|Think of speed and mood, from one to the next|A to Z|By length|DJs do this for a living.
What can one song be for?|To cheer, to calm, to remember|Nothing|Only to sell|What is yours?`),
m('How musicians earn a living','Not just stars.','musical-note',`
is a job in music|sound engineer, music teacher, composer for games, instrument maker, music therapist|There are hundreds.
is a way a song earns money|a concert, a stream, use in a film, a T-shirt|One play may pay less than a penny.`,`
royalties = money each time your music is used
session musician = plays on other people’s records
music therapist = helps people with music
agent = finds you work
luthier = makes violins and guitars
tour = a set of concerts`,`
A stream pays 0.3p. How much for 1,000 plays?|£3|£30|£300|1,000 × 0.3p = 300p
How does music help someone with dementia?|Old songs can wake memories|It does not|It cures it|It is very moving to see.
What does a sound engineer do?|Makes sure all can be heard well|Sells ice cream|Sings|You notice only if they get it wrong!
What will help you most?|Practise a little each day and play with others|Fame|A dear guitar|Ten minutes counts.`),
m('Music quiz and the big school','Play on.','trophy',`
is an Italian music word|allegro, crescendo, piano, presto|Musicians all over the world use them.
is an instrument you hit|a timpani, a xylophone, a cajon, a djembe|It is percussion.`,`
allegro = fast
adagio = slow
presto = very fast
da capo = back to the start
fine = the end
rallentando = slowing down`,`
Which one is fastest?|Presto|Allegro|Adagio|Then prestissimo beats them all.
What does a dot do to a note?|Adds half its length|Doubles it|Halves it|A dotted minim is 3.
Which three chords fit most songs in C?|C, F and G|A, B and D|C, C and C|Chords 1, 4 and 5.
What can you join next year?|The choir, a band or the crew|Nothing|Only the opera|Go on the first day. It is how you meet friends.`),
mb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].music.days=1;

COURSE[6].pe=[
/* ---- autumn term ---- */
p('Fit for what? Parts of fitness','Speed, strength, stamina, suppleness.','person-lifting-weights',`
is a test of stamina|the bleep test, a 12-minute run, skipping for 5 minutes|How long can you last?
is a test of speed or power|a 30 m sprint, a standing jump, a medicine ball throw|How fast, how far?`,`
stamina = keep going for a long time
agility = change direction fast
flexibility = how far joints move
reaction time = how fast you respond
coordination = move two parts at once
baseline = your score at the start`,`
Why test yourself before you train?|To see how you improve|To beat friends|To get tired|It is your own baseline.
Which part does a goalkeeper need most?|Reaction time|Stamina|Flexible ears|A penalty takes under half a second.
How much should a child move each day?|About 60 minutes|5 minutes|6 hours|It can be in small bits.
Drop a ruler and catch it at 15 cm. Next time 11 cm. What does it show?|Faster reaction|Slower reaction|Longer arms|Less fell through.`),
p('Lead the warm up','Raise, mobilise, stretch, prepare.','person-running',`
belongs in a warm up|light jogging, arm circles, leg swings, short sprints at the end|Start slow and build.
belongs in a cool down|a slow walk, a long held stretch, deep breaths|Bring your heart down gently.`,`
pulse raiser = gets your heart going
mobilise = loosen the joints
dynamic stretch = stretch on the move
static stretch = hold it still
RAMP = raise, activate, mobilise, potentiate
leader = helps others to begin`,`
What is best just before a match?|Dynamic stretches|Long still stretches|A nap|Move how you will play.
How long should you hold a stretch in the cool down?|About 15 to 30 seconds|1 second|10 minutes|Do not bounce.
You lead a group. How do you make it fun?|Turn it into a game|Shout|Do 100 laps|Tag works every time.
What does a warm muscle do?|Stretches more and tears less|Shrinks|Sleeps|Think of warm toffee.`),
p('Attack and defend: invasion principles','Width, depth, support, cover.','soccer-ball',`
is an attacking idea|make space, use the width, pass and move, change speed|Pull them apart.
is a defending idea|stay goal side, close down, cover your friend, stay compact|Make the pitch small.`,`
goal side = between them and your goal
width = use the sides of the pitch
transition = the moment the ball changes hands
overlap = run round the player with the ball
press = close down fast
mark = stay with one player`,`
Your team loses the ball. What is the first job?|Get back goal side|Moan|Sit|This is the transition.
You are 3 against 2. How do you use it?|Draw one player in, then pass|All run together|Shoot from far|Someone will be free.
Where should defenders look?|At the ball and their player|At the crowd|At the ball only|Stand side on so you see both.
The other team stands all in the middle. Where do you go?|Down the wings|Through the middle|Back home|Use the width.`),
p('Football: play with your head up','Receive, scan, decide.','soccer-ball',`
is a good first touch|soft foot, ball a step away, body half turned, away from the defender|It buys you time.
is a way to beat a player|a step-over, a change of pace, a wall pass, a drag back|Sell them a lie.`,`
scan = look round before the ball comes
wall pass = give it and get it back
weak foot = the one you should practise
offside = past the last but one defender when it is played
clean sheet = no goals let in
VAR = a video check`,`
How often do top players scan?|Every few seconds|Once a game|Never|It is a habit you can learn.
What do you hit with for a low hard shot?|Your laces, knee over the ball|Your toe|Your heel|Lean back and it flies up.
How do you train your weak foot?|A few minutes each day with a wall|Never use it|Wear one shoe|Two feet, twice the choices.
When did the Lionesses first win the Euros?|2022|1966|2002|And they won again in 2025.`),
p('Tag rugby: draw and pass','Run at a gap, not a person.','rugby-football',`
is allowed in tag rugby|run with the ball, pull a tag, pass sideways, score a try|Keep moving forward.
is not allowed in tag rugby|pass forward, push a player off, guard your tags, kick it|You lose the ball.`,`
draw = make a defender come to you
pop pass = a short soft pass
support line = run just behind the ball
tag = shout it and hold it up
offside line = where the defence must stay
knock on = drop it forward`,`
When do you pass?|Just as the defender commits to you|As soon as you get it|After the tag, a long time|Too early and they can shift.
Where should your support be?|Behind and to the side|In front|On the bench|You cannot pass forward.
How does a line of defenders move up?|All together|One by one|Backwards|A gap is a gift.
What do you do after you pull a tag?|Hold it up, give it back, get back onside|Throw it|Keep it|Respect is part of rugby.`),
p('Netball: seven jobs','Where can each one go?','basketball',`
may shoot in netball|the goal shooter, the goal attack|Only two can.
may not enter the shooting circle|the centre, the wing attack, the wing defence|Learn the lines.`,`
centre = starts play with a pass
goal keeper = guards the ring
footwork = you may pivot but not step again
dodge = fake one way and go
rebound = catch a missed shot
three seconds = the time you may hold the ball`,`
How far must a defender stand from the player with the ball?|0.9 m|3 m|0 m|About three feet.
Which shot is worth more in the Super Shot rule?|One from further out|One with eyes shut|A slam|Some leagues use it at the end of each quarter.
How do you get free?|Sprint, stop, change direction|Wave|Shout|A sharp dodge beats a long run.
How many players are on a team?|7|5|11|Each wears a bib with letters.`),
p('Gymnastics: flight and landing','Run, jump, shape, stick it.','person-cartwheeling',`
is a jump shape|tuck, star, straddle, pike|Hit it at the top.
makes a safe landing|bent knees, feet apart, arms forward, eyes ahead|Quiet as a cat.`,`
rotation = turning
half turn = 180°
take-off = the moment you leave the floor
stick = land and do not move
round-off = a cartwheel with feet together
dismount = how you get off`,`
How do you spin faster in the air?|Pull your arms in|Stick them out|Shut your eyes|Skaters do this.
What is a full turn?|360°|180°|90°|Spot a point on the wall.
Why run up to a vault?|Speed turns into height|To warm up|To look good|Hit the board with both feet.
Your landing is noisy. What does it tell you?|You did not bend enough|It was great|The mat is loud|Soft knees soak it up.`),
p('Gymnastics: group sequence','Six people, one shape.','handshake',`
is a way to link moves|a roll, a turn, a step, a balance held together|No gaps!
is a way to use a group|canon, unison, mirror, one lifts and one is held|Mix them up.`,`
canon = one after another
unison = all at once
base = the one who holds
flyer = the one on top
spotter = keeps them safe
formation = where people stand`,`
Where must you never stand on a partner?|On the middle of the back|On the hips with a spotter|On the thighs with care|The spine is not a step.
How do judges score?|How hard, and how well|How loud|How long|You lose marks for wobbles.
How do you make levels?|Some low, some mid, some high|All stand|All lie|It fills the space.
A lift feels wrong. What do you do?|Say down and stop at once|Go on|Laugh|Agree on a stop word first.`),
p('Dance: a story of war and peace','March, wait, fall, rise.','ballet-shoes',`
tells of marching|sharp straight arms, strict lines, one beat|All must match.
tells of loss|a slow reach, a lean on a friend, a long stillness|Small can be strong.`,`
motif = a short move that comes back
dynamics = how you move: sharp, slow, heavy
stillness = a pause that speaks
contact = touch or lean with care
projection = send it to the back row
Christopher Bruce = made dances about war and hope`,`
How do you change a motif?|Make it bigger, slower or lower|Forget it|Do the same|It grows with the story.
What does stillness do?|Makes us look|Bores us|Ends it|Hold it one beat longer than feels easy.
You count 4 lots of 8. How many beats?|32|12|48|4 × 8 = 32
What do you do with your face?|Feel it, do not pull it|Grin|Hide it|The eyes tell most.`),
p('Hockey: beat the press','Stick down, head up.','field-hockey',`
is a rule of hockey|use the flat side, keep the ball off your feet, stand 5 m away at a free hit|Sticks stay low.
is a hockey skill|a push pass, a reverse stick, a block tackle, a drag|Practise on both sides.`,`
push pass = a smooth pass with no backswing
reverse stick = turn it over to use the other side
block tackle = stick flat on the ground
drag flick = a fast shot at a corner
penalty corner = a set attack from the back line
shin pads = always wear them`,`
Which hand is at the top of the stick?|The left|The right|Neither|For all players!
From where must a goal be hit?|Inside the D|Half way|Anywhere|Outside, it does not count.
How do you keep the ball close?|Lots of small touches|One big hit|Your foot|Left, right, left, right.
When did Team GB women win gold at hockey?|2016|1908|2020|They beat the Netherlands on penalties.`),
p('Basketball: the fast break','See it, go!','basketball',`
is a kind of pass|chest, bounce, overhead, baseball|Pick the one that fits.
is against the rules|double dribble, travelling, a push|The other team gets the ball.`,`
fast break = attack before they are ready
lay-up = a shot off the board on the run
screen = stand still to block a defender
box out = get between them and the ring
triple threat = ready to pass, shoot or dribble
assist = the pass that sets up a basket`,`
Lay-up from the right. Which foot do you jump from?|The left|The right|Both|Right, left, up!
Where do you aim on the board?|The top corner of the small square|The ring’s front|The clock|It drops in softly.
How many points for a shot from behind the arc?|3|2|1|A free throw is 1.
After you pass, what do you do?|Cut to the basket|Stand|Clap|Pass and move.`),
p('Mind and body: under pressure','Breathe, focus, go.','person-in-lotus-position',`
helps before a big moment|slow breaths, a set routine, a picture of it going well, kind self-talk|You can train your mind.
makes nerves worse|think of losing, compare yourself, hold your breath|Notice it and let it go.`,`
routine = the same steps each time
visualise = see it in your mind
growth mindset = I cannot do it yet
resilience = bounce back
focus = one thing at a time
box breathing = in 4, hold 4, out 4, hold 4`,`
You miss a penalty. What is good self-talk?|Next one. Low and left.|I am useless|It was the wind|Say it as you would to a friend.
Why bounce the ball three times before a serve?|It is a routine that calms you|It is a rule|To clean it|Nadal had about ten steps!
Why did Simone Biles step back in 2021?|To look after her mind and stay safe|She was bored|She was late|Then she came back and won gold.
Which word turns “I can’t do it” round?|Yet|Never|Maybe|Three letters, big power.`),
p('Handball and dodgeball tournament','Run it yourselves.','trophy',`
is a job in a tournament|referee, scorer, timekeeper, team captain|Everyone has a part.
is fair play|own up if you are hit, shake hands, help someone up|You are your own best referee.`,`
round robin = all play all
knockout = lose and you are out
fixture = a planned match
seed = the best are kept apart at first
umpire = judges the game
tie-break = splits teams with equal points`,`
5 teams all play each other once. How many matches?|10|5|20|4 + 3 + 2 + 1 = 10
8 teams in a knockout. How many matches in all?|7|8|4|Each match puts one team out.
3 for a win and 1 for a draw. 2 wins, 1 draw, 1 loss?|7|6|9|6 + 1 = 7
You were hit but no one saw. What do you do?|Go out|Stay in|Point at a friend|This is what honour means.`),
pb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
p('Circuit training','Work, rest, work.','stopwatch',`
trains your arms and chest|press-ups, dips, wall push|Push!
trains your legs|squats, lunges, step-ups, calf raises|Your biggest muscles.`,`
circuit = stations one after another
reps = how many times
set = a group of reps
interval = work then rest
overload = do a bit more each week
rest day = when muscles grow stronger`,`
8 stations, 40 seconds work and 20 seconds rest. How long?|8 minutes|5 minutes|12 minutes|One minute each.
How do you get stronger safely?|A little more each week|Double it at once|Never rest|Small steps last.
A press-up is too hard. What do you do?|Put your knees down|Skip it|Cry|Build up to it.
Which muscle is at the front of your thigh?|Quadriceps|Biceps|Triceps|Quad means four parts.`),
p('Muscles and joints at work','Pull, never push.','flexed-biceps',`
is a hinge joint|the knee, the elbow, a finger|It opens like a door.
is a ball and socket joint|the hip, the shoulder|It goes all ways.`,`
tendon = joins muscle to bone
ligament = joins bone to bone
biceps = bends the arm
triceps = straightens the arm
hamstring = at the back of the thigh
cartilage = a smooth cushion`,`
Biceps gets short. What does triceps do?|Gets longer|Gets shorter too|Stops|They work as a pair.
You twist your ankle. What have you hurt, most of the time?|A ligament|A bone in your ear|Your lungs|Stop, rest, and use something cold.
What do muscles need after hard work?|Food with protein, water and sleep|Sweets only|Nothing|This is when they mend.
How many muscles do you have?|Over 600|About 60|6|Your heart is one.`),
p('Hearts and lungs: training zones','Find your pulse.','beating-heart',`
goes up when you work hard|your heart rate, your breathing, your temperature|More oxygen, please!
goes down as you get fitter|your resting pulse, the time to recover|Your heart gets stronger.`,`
pulse = the beat you feel at your wrist
aerobic = you can keep going and talk
anaerobic = flat out, for a short time
lactic acid = linked to that burning feeling
recovery = going back to normal
oxygen = what muscles need to work`,`
You count 25 beats in 15 seconds. What is it in a minute?|100|25|60|25 × 4 = 100
How do you know it is aerobic?|You can still speak in short sentences|You cannot speak|You are asleep|It is called the talk test.
Ada’s pulse goes back to normal in 2 minutes, Ben’s in 5. Who is fitter?|Ada, most likely|Ben|No one|Fast recovery is a good sign.
Which race is mostly anaerobic?|100 m|10,000 m|A marathon|It is over in seconds.`),
p('Volleyball','Bump, set, spike!','volleyball',`
is a volleyball shot|a dig, a set, a spike, an underarm serve|Three touches at most.
is a fault|the net is touched, four hits, the ball is caught|The other side gets a point.`,`
dig = use your forearms under a low ball
set = push it high with your fingertips
spike = hit it down hard
rotate = move round one place
rally = keep it in play
sitting volleyball = played on the floor, a Paralympic sport`,`
How many touches may a team have?|3|1|5|Dig, set, spike.
Where does the ball hit you in a dig?|The flat part of the forearms|The hands|The elbows|Lock your arms.
What powers a dig?|Your legs|Your arms|Your head|Bend and lift.
Your team calls mine all the time. Why?|So two do not crash|To be loud|It is polite|Talk in every rally.`),
p('Badminton: move them round','Hit where they are not.','badminton',`
is a high or long shot|a clear, a lob, a high serve|Send them to the back.
is a short shot|a drop, a net shot, a low serve|Bring them to the front.`,`
clear = high to the back
drop = just over the net
smash = hard and down
ready position = racket up, knees bent
base = the middle of the court
let = play the point again`,`
They are at the back. What do you play?|A drop shot|A clear|A let|Make them run.
Where do you go after each shot?|Back to the middle|The net|The back|You can reach most from there.
How fast can a smash be?|Over 400 km/h|40 km/h|100 km/h|It is the fastest racket sport.
How many points win a game?|21|11|50|You must lead by 2, up to 30.`),
p('Swimming: 25 metres and beyond','Long, slow, smooth.','person-swimming',`
should be able to do by the end of Year 6|swim 25 m, use more than one stroke, save yourself in water|It is in the national curriculum.
is a self-rescue skill|float on your back, tread water, call and wave, hold on to a floating thing|Do not fight the water.`,`
streamline = long and thin
bilateral breathing = breathe on both sides
tread water = stay up on the spot
Float to Live = lie back and stay calm for a minute
stroke rate = arm pulls each minute
tumble turn = a roll at the wall`,`
You fall in cold water. What is first?|Float on your back until you can breathe|Swim hard|Shout and splash|The shock passes in about a minute.
Your legs sink in front crawl. What helps?|Look down and kick from the hips|Look up|Stop|Head up means legs down.
20 lengths of a 25 m pool. How far?|500 m|250 m|1 km|20 × 25 = 500
A friend is in trouble in a lake. What do you do?|Call 999 and throw something that floats|Jump in|Go home|Never go in after them.`),
p('Orienteering: plan your route','Slow is smooth, smooth is fast.','compass',`
is a good handrail to follow|a path, a wall, a stream, the edge of a wood|Keep it beside you.
is a mistake that costs time|run before you look, do not check the number, forget which way is north|Stop for five seconds.`,`
control = the point you must find
handrail = a long thing you can follow
attack point = an easy place near the control
bearing = an angle from north
set the map = turn it to match the land
pacing = count steps to know how far`,`
60 double steps make 100 m. How many for 250 m?|150|120|300|60 × 2.5 = 150
What is the bearing for due east?|090°|180°|270°|Clockwise from north.
Which route is best?|The one you can follow without getting lost|The straight line through a bog|The longest|A path may be faster.
You are lost. What do you do?|Stop, think, go back to the last place you knew|Run|Guess|Do it early.`),
p('Street dance','Hit it!','mirror-ball',`
is a street dance style|breaking, popping, locking, krump|Each has its own story.
is part of breaking|a top rock, a six step, a freeze, a spin|It was in the Olympics in 2024.`,`
isolation = move just one part
freeze = stop hard in a shape
crew = your dance team
cypher = a ring where you take turns
battle = two crews take turns to outdo each other
level = high, middle or low`,`
Where did breaking start?|The Bronx in New York|Paris|Leeds|At parties in the 1970s.
How do you make a hit look sharp?|Tense, then relax at once|Go slow|Smile|It is called popping.
The beat is 4/4. What do dancers count to?|8|3|10|Two bars at a time.
What makes a crew look good?|Same time, same angles, same attitude|Same socks|Same height|Film it and check.`),
p('Boccia, goalball and seated games','Change the game, not the person.','wheelchair-symbol',`
is a Paralympic sport with no Olympic twin|boccia, goalball|They were made for the players.
is a fair way to adapt a game|a ball with a bell, a lower net, more bounces, a ramp|All can win.`,`
boccia = roll balls close to the jack
goalball = for players who cannot see, with a ball that rings
classification = groups that make it fair
jack = the white target ball
guide = helps an athlete who cannot see
STEP = space, task, equipment, people`,`
Why must the crowd be silent in goalball?|Players listen for the ball|It is late|It is rude|Then they cheer when it goes in.
In STEP, what is a bigger ball?|Equipment|Space|People|Small change, big help.
Who has won the most Paralympic medals for Britain?|Sarah Storey|Mo Farah|Andy Murray|In swimming and then cycling.
Two bounces are allowed in which sport?|Wheelchair tennis|Netball|Rugby|The second may be outside the court.`),
p('Problem solving outdoors','The rope, the plank and the river of lava.','knot',`
is a role in a team|leader, timekeeper, ideas person, checker, quiet one who sees the answer|Swap them each time.
helps a team|hear all ideas, make a plan, try it, talk about it after|Plan, do, review.`,`
knot = a way to tie a rope
reef knot = joins two ropes of the same size
bowline = a loop that will not slip
trust = believe your team will hold you
review = talk about what worked
strategy = a plan to win`,`
Two people talk all the time. What should the leader do?|Ask the quiet ones|Talk more|Leave|Good ideas hide.
The plan failed. What do you ask?|What will we change?|Whose fault is it?|Can we stop?|Then try again.
How do you tie a reef knot?|Right over left, then left over right|Right over left twice|Any way|Twice the same way makes a granny knot.
Four must cross on two tiles. What helps most?|A plan before the first step|Speed|Shouting|Three minutes to think, one to do.`),
p('Health: what goes in','Food, sleep, screens, no thanks.','red-apple',`
is good for a growing body|nine to eleven hours of sleep, water, a mix of food, fresh air|You feel it the next day.
harms your body|vaping, smoking, too many energy drinks, no sleep|Say no, and say why.`,`
nicotine = makes smoking and vaping hard to stop
caffeine = keeps you awake, found in cola and coffee
peer pressure = when others push you
hygiene = keep clean, more so as you grow up
balanced diet = the right mix
addiction = when it is very hard to stop`,`
A friend says “Just one puff.” What can you say?|No thanks, I need my lungs|OK|Maybe|Then walk off and find someone else.
Why skip an energy drink at 10?|Lots of caffeine and sugar: bad for sleep and heart|It is too cheap|It is flat|Many shops will not sell them to children.
How long before bed should screens go off?|About an hour|A minute|Never|Light and chat keep you awake.
Who can you talk to about body changes?|A parent, a teacher or a nurse|Only the web|No one|It happens to everybody.`),
pb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
p('Sprint and hurdles','Three steps and over.','running-shoe',`
is part of a good sprint start|hands behind the line, weight forward, drive low, push hard|Stay low for ten steps.
is good hurdling|run over it, lead leg straight, same steps between, lean in|Do not jump high.`,`
drive phase = the first low steps
lead leg = goes over first
trail leg = follows to the side
stride = one long step
personal best = your own top score
Dina Asher-Smith = the fastest British woman`,`
Set! What do your hips do?|Rise a bit above your shoulders|Drop|Sit|Then bang, go.
Why not leap high over a hurdle?|Time in the air is time lost|It is too easy|It hurts|Skim it.
60 m in 10 seconds. What is the speed?|6 m/s|10 m/s|600 m/s|60 ÷ 10 = 6
Which arm goes with your left leg?|The right|The left|Both|It keeps you straight.`),
p('Middle distance: run your own race','Even pace, strong end.','stopwatch',`
is a good race plan|start steady, settle in, push on in the third lap, sprint home|The third lap is the hard one.
is a bad race plan|sprint from the gun, hold your breath, look back all the time|You will pay for it.`,`
pace = how fast you go
split = the time for each lap
negative split = the second half is faster
stitch = a pain in your side
800 m = two laps of a track
Keely Hodgkinson = won Olympic gold at 800 m in 2024`,`
Lap 1 is 95 seconds and lap 2 is 91. What is the total?|3 minutes 6 seconds|2 minutes 56|3 minutes 16|95 + 91 = 186
Which splits show even pace?|50, 51, 50|40, 55, 60|60, 40, 60|Look for numbers that match.
You get a stitch. What can help?|Slow down and breathe out deeply|Sprint|Drink a litre|It soon goes.
What is a good way to train?|Run 1 minute, jog 1 minute, 8 times|Sprint until you drop|Sit|These are intervals.`),
p('Triple jump, long jump, high jump','Hop, step, jump.','person-running',`
is a phase of the triple jump|the hop, the step, the jump|Same foot, other foot, both feet.
makes a jump longer|a fast run up, a strong take-off, chest up, arms forward to land|Speed is distance.`,`
run-up = the steps before
take-off board = do not go over it
no jump = you crossed the line
Fosbury flop = go over on your back
scissors = one leg, then the other
measure from = the mark nearest the board`,`
In the hop, which foot do you land on?|The same one you took off from|The other|Both|Hop: same, step: other, jump: both.
Hop 1.8 m, step 1.5 m, jump 2.4 m. What is the total?|5.7 m|5.6 m|4.7 m|Add the tenths.
You fall back and put a hand down. Where do they measure to?|The hand|The feet|The head|So fall forward!
Jonathan Edwards of Britain jumped how far in 1995?|18.29 m|8.29 m|28.29 m|It is still the world record.`),
p('Throw: javelin, shot, discus','From the ground up.','bullseye',`
is safe throwing|wait for the call, walk to fetch it, stand well back, carry points down|No exceptions.
is a kind of throw|a pull, a push, a sling|Javelin, shot and discus.`,`
javelin = a pull throw, over the shoulder
shot = a push from the neck
discus = a sling with a long arm
angle of release = about 40° goes far
follow through = keep moving after you let go
sector = where it must land`,`
Where does power start in a throw?|In your legs|In your wrist|In your ear|Legs, hips, chest, arm.
The shot must stay where?|By your neck|Behind your back|At your knee|It is a push, not a throw.
Throws: 14.2, 15.0 and 14.6 m. What is the best?|15.0 m|14.6 m|43.8 m|Athletes count their longest.
Someone runs out to fetch a javelin. What do you shout?|Stop!|Go!|Well done!|And no one throws.`),
p('Relay: the change-over','Two runners, one stick.','chequered-flag',`
makes a good change|hand out flat, run before it comes, a loud call, no looking back|Trust them.
loses a relay|drop the baton, leave the zone, slow to a walk|It costs whole seconds.`,`
baton = the stick you pass
change-over zone = 30 m to pass it in
incoming = the runner who has it
outgoing = the runner who will take it
anchor leg = the last runner
check mark = when they reach it, you go`,`
Your friend overtakes you before you pass. What do you change?|Go later|Go sooner|Run slower|Move the check mark nearer.
4 runners take 15, 14, 16 and 14 seconds. How long is it?|59 seconds|60 seconds|49 seconds|15 + 14 + 16 + 14
Who might run the bend best?|Someone who runs well on a curve|The tallest|The loudest|Legs 1 and 3 are bends.
How do you practise?|At a jog, then faster|Flat out at first|Once|Pass, pass, pass.`),
p('Cricket: bowl, bat, field','Watch the ball, not the bowler.','cricket-game',`
is a cricket shot|a drive, a pull, a cut, a sweep|Each fits one kind of ball.
is a way to be out|bowled, caught, run out, stumped, leg before wicket|There are more!`,`
over = six balls
wicket = three stumps and two bails
drive = a straight bat, along the ground
spin = the ball turns when it lands
economy = runs given for each over
maiden over = no runs scored from it`,`
30 runs from 5 overs. How many in an over?|6|5|150|30 ÷ 5 = 6
Need 24 to win from 12 balls. How many a ball?|2|12|36|24 ÷ 12 = 2
How do you call for a run?|Yes, no or wait|Hey|Go maybe|One clear word.
How do you stop a fast ball in the field?|Long barrier: knee down, hands behind|One foot|Shut your eyes|Body behind the ball.`),
p('Rounders: think ahead','Which base is best?','baseball',`
is a good place to hit|between fielders, far from the post you run to, low and fast|Look before you hit.
is a good choice as a fielder|throw to the post ahead of the runner, back up a friend, walk in as they bowl|Think one step on.`,`
no ball = above the head or below the knee
half rounder = to second with no hit, or fourth in one go with no hit
backstop = stands behind the batter
obstruct = get in the way
inning = your team’s time to bat
deep = far from the batter`,`
A runner is between 1 and 2. Where do you throw?|To second|To first|To the bowler, slowly|Get there before they do.
You drop the bat. When may you do it?|Never: carry it with you|At first|When tired|It is a rule, and it is safe.
7 rounders and 5 half rounders. What is the score?|9½|12|10|5 halves are 2½.
Two good batters go out early. What does the next do?|Play safe and stay in|Swing at everything|Cry|Read the game.`),
p('Tennis: build a point','Deep, deep, short, win.','tennis',`
is hit after one bounce|a forehand, a backhand, a slice|From the back of the court.
is hit before it bounces|a volley, a smash, a serve|Step in!`,`
rally = shots back and forth
topspin = brush up so it dips and kicks
deuce = 40–40
advantage = one point from the game
ace = a serve no one can touch
cross-court = corner to corner`,`
What comes after 15 and 30?|40|45|50|Then game.
At deuce, how many points in a row win it?|2|1|4|First advantage, then game.
Why hit cross-court?|The net is lower and the court is longer|It is pretty|It is the rule|It is the safe shot.
Emma Raducanu won which big title at 18?|The US Open|Wimbledon|The World Cup|She came through the qualifying rounds in 2021.`),
p('Coach a younger class','Say less, show more.','teacher',`
is good coaching|a clear demo, one tip at a time, a smile, let them have a go|They learn by doing.
is poor coaching|a ten minute talk, laugh at mistakes, only pick the best|You lose them.`,`
demonstration = show it
feedback = what went well and what next
session plan = what you will do and when
progression = make it a bit harder
safety check = look at the space and the kit
praise = say what was good, and be exact`,`
A child of 6 cannot catch. What do you do?|Use a bigger, softer ball|Throw harder|Send them off|Make it easier, then build.
What is good praise?|You watched it right into your hands|Good|OK|Now they know what to repeat.
How many tips at once?|One|Seven|None ever|Small heads, small bites!
You have 20 minutes. How long should they be moving?|About 16|About 5|0|Plan for no queues.`),
p('Sports in history and fairness','Who was left out, and who broke in?','military-medal',`
broke a barrier in sport|Jesse Owens, Kathrine Switzer, Arthur Ashe, Billie Jean King|They made it fairer.
is still being worked on|equal pay, racism in crowds, places to play for all|You can help.`,`
Jesse Owens = won four golds in Berlin in 1936
Kathrine Switzer = ran Boston when women were not let in
Arthur Ashe = first Black man to win Wimbledon
Billie Jean King = fought for equal prize money
Kick It Out = works against racism in football
Ludwig Guttmann = began what became the Paralympics`,`
Why did Jesse Owens upset Hitler’s plan?|Hitler wanted to show that his race was best|He was late|He sang|Owens proved him wrong.
What did a race official do to Kathrine Switzer in 1967?|Tried to pull her out|Gave her water|Clapped|She finished.
When did Wimbledon pay men and women the same?|2007|1907|2020|Venus Williams helped to win it.
You hear a racist shout at a match. What do you do?|Tell an adult or a steward|Join in|Nothing|It has no place in sport.`),
p('Design your own sport','New rules, new fun.','light-bulb',`
is needed for a new game|a way to score, a playing space, rules that are fair, a way to be safe|Then a name!
makes a game better|all are busy, close scores, more than one way to win|Test and change.`,`
pilot = the first test run
rule = says what you may do
scoring system = how you win points
adapt = change it to fit
hybrid = two sports mixed, such as footgolf
playtest = try it and watch`,`
One team wins 20–0 each time. What do you change?|Make scoring harder or mix the teams|Nothing|Stop the clock|Balance it.
Half the players stand still. What do you do?|Add a ball or make teams smaller|Add players|Tell them off|More touches, more fun.
Which mix is a real sport?|Chess boxing|Swim baking|Sock diving|A round of chess, then a round of boxing!
How do you write rules?|Short, in order, with a drawing|One long page|Not at all|Give them to a new group.`),
p('Sport for life','Find your thing.','trophy',`
is something you can do for ever|walk, swim, dance, cycle, yoga|No team needed.
is a way to stay in sport|play, coach, referee, take photos, run the club|There is room for you.`,`
lifelong = all your life
club = a place to play and make friends
volunteer = give your time for free
wellbeing = feeling good in body and mind
habit = what you do with no thinking
parkrun = a free 5 km each Saturday`,`
You do not like football. What does that mean?|You have not found your sport yet|You hate sport|You are lazy|There are over 200 to try.
How long is a junior parkrun?|2 km|10 km|500 m|It is on Sundays, for ages 4 to 14.
What helps a habit to stick?|Same time, with a friend|Wait for the mood|A new kit each week|Put it on the calendar.
What did PE teach you that is not about sport?|To lose, to lead and to try again|Nothing|To shout|You take that with you.`),
pb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].pe.days=1;

COURSE[6].re=[
/* ---- autumn term ---- */
r('How do we know what is true?','Proof, trust, feeling, reason.','thinking-face',`
can be tested by science|water boils at 100 °C, plants need light, iron rusts|You can check it again and again.
is a question of belief|there is a God, life has a purpose, we live again after death|People give reasons, but no test settles it.`,`
theist = believes there is a God
atheist = believes there is no God
agnostic = thinks we cannot know
evidence = facts that back an idea
faith = trust in what you cannot prove
philosophy = thinking hard about big questions`,`
“My mum loves me.” How do you know?|By what she does, over time|By a test tube|You cannot|Not all truth comes from a lab.
What does an agnostic say?|I do not think we can know|There is no God|There are many gods|It comes from the Greek for not known.
Two people disagree about God. What is wise?|Listen, give reasons, stay kind|Shout|Walk off|You may learn something.
How many people in the world say they have a religion?|More than 7 in 10|1 in 10|None|It is about three quarters.`),
r('Arguments for and against God','Was the world designed?','sparkles',`
is a reason some give for God|the world seems designed, something must have started it all, I have felt God near|Each has a reply.
is a reason some give against God|there is so much suffering, science explains a lot, prayers seem unanswered|Each has a reply, too.`,`
design argument = a watch needs a watchmaker
first cause = what began it all?
William Paley = compared the world to a watch
Charles Darwin = showed how living things can change by themselves
conscience = an inner voice about right and wrong
religious experience = a time when someone feels God is near`,`
Someone says “Who made God?” What might a believer say?|God always was|God’s mum|No one asks|Others say the same of the universe.
Can someone believe in God and evolution?|Yes, many do|No|Only on Sundays|They say God works through it.
What makes a strong argument?|Reasons, and a fair look at the other side|Being loud|Being first|Try to argue the view you do not hold.
What do Humanists say about design?|Nature shaped us with no designer|God did it|A robot did|They still find it wonderful.`),
r('Christianity: what kind of king?','A crown of thorns.','latin-cross',`
is how many kings behave|a palace, a crown, an army, servants to wait on them|They rule from above.
is how Jesus behaved|he washed feet, he rode a donkey, he ate with outcasts, he forgave|He turned it upside down.`,`
kingdom of God = where God’s way is done
Lord’s Prayer = “your kingdom come”
parable = a story with a meaning
disciple = a follower
humble = not proud
justice = what is fair`,`
In the story of the unforgiving servant, what goes wrong?|He is forgiven a lot but will not forgive a little|He runs away|He is late|It is in Matthew 18.
Who does Jesus say is the greatest?|The one who serves|The richest|The oldest|He set a child in the middle.
How do Christians try to bring in God’s kingdom?|Food banks, fair laws, being kind|By war|By waiting|They work and pray for it.
What does the parable of the great feast teach?|All are invited, even those left out|Be on time for tea|Eat more|The rich made excuses.`),
r('Creation and science: clash or friends?','Genesis 1 and the Big Bang.','milky-way',`
is a how question|how old is the Earth, how do stars form, how did fish get legs|Science is good at these.
is a why question|why are we here, why care for others, why is there anything at all|Religion and philosophy ask these.`,`
Genesis = the first book of the Bible
Big Bang = how the universe began, 13.8 billion years ago
Georges Lemaître = a priest who first thought of the Big Bang
literal = every word just as it says
metaphor = a picture in words
cosmology = the study of the whole universe`,`
Who came up with the idea of the Big Bang?|A priest who was also a scientist|A pop star|Darwin|He saw no clash.
Do all Christians read Genesis in the same way?|No: some as history, some as a poem with a truth|Yes|None read it|Good people differ.
Jocelyn Bell Burnell found pulsars. What faith is she?|A Quaker|A Jedi|None|She says faith and science sit side by side.
What is a creation story from China about?|Pangu, who hatched from an egg|A train|A snowman|His breath became the wind.`),
r('Islam: what helps Muslims through life?','A guide for each day.','mosque',`
is one of the Six Beliefs|angels, holy books, the Day of Judgement, prophets|Sunni Muslims list six.
is one of the Five Pillars|prayer, fasting, giving, pilgrimage|These are things you do.`,`
ummah = all Muslims, as one family
Hadith = sayings of Muhammad
Sunnah = the way he lived
jihad = to strive to live well
Sunni = the largest group of Muslims
Shi’a = believe Ali should have led next`,`
What is the greater jihad?|The struggle in yourself to be good|A war|A race|Many people get this wrong.
What does the ummah mean when there is an earthquake far away?|You help as if they were family|Nothing|You move|Giving is part of faith.
How does prayer five times shape a day?|It stops you to think of God|It fills time|It is a rest|Dawn, noon, afternoon, sunset, night.
A Muslim footballer fasts in Ramadan. What might the club do?|Pause play at sunset for a drink|Ban it|Nothing|This has happened in the Premier League.`),
r('Remembrance: faith and war','Should you ever fight?','red-heart',`
is a rule of a just war|it is the last choice, it is for a good cause, it does not harm the innocent|Christians and others have thought about this.
is something a pacifist might do|drive an ambulance, refuse to carry a gun, go to prison for it|They would not kill.`,`
pacifist = will not fight
conscientious objector = refuses for reasons of right and wrong
Quakers = Christians known for peace
Dietrich Bonhoeffer = a pastor who stood up to Hitler
chaplain = a faith leader in the army
reconciliation = making friends again`,`
What did Quakers do in the First World War?|Ran ambulances|Made guns|Hid|They won the Nobel Peace Prize in 1947.
What is the cross of nails in Coventry a sign of?|Forgiveness after the bombing|A broken roof|A shop|Friends in Dresden have one too.
What did Bonhoeffer believe about silence in the face of evil?|It is wrong to say nothing|It is safest|It is polite|He was killed in 1945.
Who else is in the army’s team of chaplains?|Muslim, Sikh, Hindu, Jewish and Buddhist chaplains|No one|Only cooks|They care for all.`),
r('Judaism after the Holocaust','To life!','candle',`
is a way Jewish people remember|light a yellow candle, say Kaddish, read the names, put a stone on a grave|Yom HaShoah is in spring.
is a way to celebrate Jewish life|a wedding under a canopy, a Friday night meal, singing at Hanukkah|L’chaim means to life.`,`
Shoah = the Hebrew word for the Holocaust
Kaddish = a prayer said for the dead
Righteous Among the Nations = people who risked their lives to save Jews
Elie Wiesel = lived through it and wrote Night
Yad Vashem = the museum of memory in Jerusalem
covenant = a promise between God and people`,`
Some Jews lost their faith. Some held on to it. What can we say?|Both are ways to live with great pain|One is wrong|None did|We listen and do not judge.
Why put a stone on a grave?|It lasts, and says I was here|To hide it|It is cheap|Flowers fade.
“Whoever saves one life...” How does it go on?|...saves the whole world|...gets a prize|...is tired|It is in the Talmud and is echoed in the Qur’an.
What did Hugo Gryn, a rabbi, learn in the camp?|You cannot live without hope|Nothing|To cook|His father used their butter to light Hanukkah.`),
r('Hinduism: Brahman, atman, moksha','A drop in the ocean.','om',`
is a path to moksha|love of God, good deeds, meditation, wisdom|You may mix them.
is an idea about life|karma, samsara, dharma|They fit together.`,`
Brahman = the one great reality
atman = the true self inside
moksha = free from being born again
samsara = birth, death and birth again
dharma = your duty
Bhagavad Gita = Krishna’s advice to Arjuna`,`
Salt in water: you cannot see it, but you taste it all through. What is it like?|Brahman in everything|A bad soup|The sea god|It is from the Upanishads.
Many gods or one?|Many Hindus say one, seen in many ways|Only three|None|Like one actor in many parts.
What is Arjuna’s problem?|Should he fight his own family?|He is lost|He is hungry|Krishna speaks about duty.
What does ahimsa mean?|Do no harm|Eat well|Run fast|Gandhi lived by it.`),
r('Sikhi: brave and equal','Khalsa!','khanda',`
is one of the five Ks|kesh, kara, kirpan, kangha, kachera|Each is a reminder.
is a Sikh value|equality, honest work, sharing, service|All eat side by side.`,`
Guru Gobind Singh = began the Khalsa in 1699
Khalsa = Sikhs who have made a full promise
Guru Granth Sahib = the holy book, treated as a living Guru
Vaisakhi = the birthday of the Khalsa
amrit = sweet holy water
Panj Pyare = the beloved five`,`
What did the first five do when the Guru asked for a head?|Stood up|Ran|Laughed|He was testing their trust.
Why do many Sikhs share the name Singh or Kaur?|To end pride in caste|They are cousins|By chance|Lion and princess.
What does the kara, a steel ring, say?|God has no end|I am rich|I am married|A circle goes on for ever.
Who was Princess Sophia Duleep Singh?|A Sikh who fought for votes for women|A singer|A Guru|She sold papers outside Hampton Court.`),
r('Buddhism: change, suffering, peace','Everything passes.','wheel-of-dharma',`
is one of the Three Marks|all things change, life has suffering, there is no fixed self|The Buddha saw this.
is a way to train the mind|sit and watch the breath, walk slowly, wish others well|It takes practice.`,`
anicca = nothing stays the same
dukkha = suffering
nirvana = the end of wanting
bodhisattva = stays to help all others
Dalai Lama = the leader of Tibetan Buddhists
sand mandala = made for days, then swept away`,`
Why do monks sweep the mandala away?|To show that nothing lasts|It is dusty|They made a mistake|They pour the sand in a river.
Kisa asked for a seed from a house with no death. What did she find?|There is no such house|Ten seeds|A gold one|She was not alone in her grief.
What does the Buddha say makes us unhappy?|Always wanting more|Rain|Food|The third truth says it can end.
What does the lotus stand for?|Something pure that grows out of mud|A boat|A hat|You can too.`),
r('Humanism: good without God','One life. Be kind. Think.','smiling-face',`
is important to Humanists|evidence, kindness, one life, thinking for yourself|They look for meaning here and now.
is a Humanist ceremony|a naming, a wedding, a funeral with stories|They are about the people.`,`
Humanist = lives by reason and care, with no god
Happy Human = their sign
Golden Rule = treat others as you wish to be treated
empathy = feel what others feel
secular = not to do with religion
Alice Roberts = a scientist and Humanist`,`
How does a Humanist decide what is right?|Think of who it helps or harms|Ask a priest|Toss a coin|Reason and empathy.
What do they think happens after death?|Life ends, but what we did lives on|We fly|We come back|So make this life count.
How many faiths have a form of the Golden Rule?|Nearly all|One|None|Humanists share it too.
How many people in England and Wales ticked no religion in 2021?|About 37%|2%|90%|It was 25% ten years before.`),
r('Is Christmas for everyone?','The story and the shopping.','christmas-tree',`
is about the Christian story|a baby in a manger, shepherds, angels, God with us|It is called the Incarnation.
is about winter or shops|a tree with lights, crackers, big sales, a jumper with a reindeer|Lots of people like both.`,`
Incarnation = God becomes human
Emmanuel = God with us
Advent = four weeks of waiting
Magnificat = Mary’s song about lifting up the poor
secular Christmas = the parts with no faith
Epiphany = when the wise men came`,`
Why were shepherds a surprise?|They were poor and looked down on|They were kings|They were asleep|The news came to them first.
What did Mary, Joseph and the baby become when they fled to Egypt?|Refugees|Tourists|Kings|Many churches think of this.
How might a Muslim friend think of Jesus?|A great prophet, called Isa|God’s son|No one|Mary has a whole chapter in the Qur’an.
What could make a kind Christmas for all?|Invite someone who is alone|More plastic|Louder songs|You need no faith for that.`),
r('Light in the dark: many festivals','Why do we all light candles?','diya-lamp',`
is a festival with lights|Diwali, Hanukkah, Christmas, Loy Krathong|Light means hope.
is what light can stand for|hope, truth, God near us, good over evil|In almost every faith.`,`
Diwali = rows of lamps
Hanukkah = eight nights
Loy Krathong = little boats of light in Thailand
Kwanzaa = seven candles for African American values
Bandi Chhor = when Guru Hargobind freed 52 princes
symbol = stands for an idea`,`
How did the Guru free all 52 princes?|A cloak with 52 tails to hold|He paid|He dug a hole|They could go if they held his cloak.
Why eight candles at Hanukkah?|Oil for one day burned for eight|It is a lucky number|Eight kings|The ninth lights the rest.
What do Rama and Sita’s lamps say?|Welcome home, good has won|It is late|Beware|It is the end of the Ramayana.
What could you say these festivals share?|Hope is stronger than the dark|Candles are cheap|Winter is fun|But each has its own story, too.`),
rb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
r('What happens when we die?','Many answers, one question.','dove',`
is a belief about a life with God after death|heaven, Jannah, the resurrection|Christians, Muslims and many Jews.
is a belief about being born again|samsara, reincarnation, rebirth|Hindus, Sikhs and Buddhists.`,`
resurrection = raised to new life
reincarnation = the soul in a new body
Jannah = paradise, in Islam
Akhirah = life after death, in Islam
legacy = what lives on in others
funeral = a time to say goodbye`,`
What does a Humanist funeral do?|Tells the story of the person’s life|Prays|Sings hymns|There can be tears and laughs.
How does belief in life after death change how some live?|They try to live well, as it matters|They stop work|It does not|Ask someone you know.
Badger’s Parting Gifts says that Badger lives on in what?|The skills he taught his friends|A cloud|A tree|What gift would you leave?
A friend’s gran has died. What is best to say?|I am sorry. Do you want to talk?|Cheer up|She was old|Being there is enough.`),
r('Rituals for the dead','Fire, earth, river, prayer.','candle',`
is done at a Hindu or Sikh funeral|the body is cremated, ashes go in flowing water, family wear white|The soul moves on.
is done at a Muslim or Jewish funeral|the body is buried, it is done quickly, the body is washed with care|The body is returned to the earth.`,`
cremation = the body is burned
burial = the body is put in the ground
shiva = seven days of mourning for Jews
Qingming = Chinese families sweep graves
Day of the Dead = Mexican families welcome souls
mourning = the time of sadness`,`
What do friends do at a Jewish shiva house?|Bring food and sit with the family|Throw a party|Clean the car|No one should grieve alone.
Which way do Muslims face when buried?|Makkah|The sea|North|As in prayer.
What do Mexican families put on an altar?|Photos, food, candles and marigolds|Snow|Books|It is a happy, loving time.
What do all of these rituals do?|Show love and help people to go on|Hide it|Save money|They are for the living, too.`),
r('Is it ever right to break a law?','When the law is wrong.','balance-scale',`
broke an unfair law for good reasons|Rosa Parks, Gandhi, Emmeline Pankhurst, Daniel in the lions’ den|They paid a price.
is a legal way to change a law|write to an MP, sign a petition, vote, march with permission|Try these too.`,`
civil disobedience = break a law in peace, and take the punishment
conscience = your inner sense of right
Daniel = prayed when it was banned
Desmond Tutu = a bishop who fought apartheid
unjust = not fair
moral = about right and wrong`,`
What did Martin Luther King say about an unjust law?|We have a duty to disobey it|Always obey|Laws do not matter|But with love and in the open.
What makes it different from just doing what you want?|It is for others, peaceful, and you take the blame|Nothing|You hide|This is the test.
What did Daniel do when prayer was banned?|Prayed at his open window|Hid|Stopped|He was thrown to the lions, and lived.
How do you know if a rule is fair?|Would you like it if you were on the other side?|It is old|It is long|Try it from each side.`),
r('Forgiveness: can you forgive anything?','The hardest word.','people-hugging',`
is part of real forgiveness|let go of revenge, say it was wrong, take your time|It is not the same as forgetting.
is not forgiveness|say it did not matter, let them hurt you again, pretend|You can forgive and stay safe.`,`
Corrie ten Boom = forgave a guard from her camp
Gee Walker = forgave the men who killed her son Anthony
Yom Kippur = the day Jews say sorry
Prodigal Son = a father runs to welcome his son
revenge = hurt them back
repent = be sorry and change`,`
Why did Gee Walker say she forgave?|Hate would ruin her life too|She forgot|She had to|She set up a charity in her son’s name.
Before Yom Kippur, whom do Jews ask first?|The person they hurt|God only|A judge|God comes after.
In the Prodigal Son, who finds it hard?|The older brother|The father|The pigs|He says it is not fair. Is he right?
Do you have to forgive at once?|No, it can take a long time|Yes|You may not|Be kind to yourself.`),
r('Prophets and people who speak out','Let justice roll like a river.','megaphone',`
is a prophet in the Bible|Amos, Isaiah, Jeremiah, Deborah|They said hard things to kings.
is what prophets ask for|care for the poor, stop cheating, turn back to God|Not many liked it.`,`
prophet = speaks for God
Amos = a farmer who told off the rich
Micah = act justly, love mercy, walk humbly
Jonah = ran the other way
Muhammad = the last prophet, for Muslims
justice = what is fair for all`,`
What made Amos so angry?|The rich sold the poor for a pair of sandals|The food|The rain|He said God hates false worship.
Micah gave three things to do. What are they?|Be just, be kind, be humble|Eat, sleep, run|Win, win, win|Many Jews and Christians love this verse.
Who do some call a prophet of today?|Someone who warns us of a wrong and will not stop|A weather man|A pop star|Who would you pick?
Why did Jonah sulk?|God forgave people he did not like|He was wet|The fish left|A story about mercy, with a joke.`),
r('Stewards of the Earth','Borrowed, not owned.','globe-with-meridians',`
is a faith idea about nature|khalifah: care for it for Allah, stewards of God’s garden, all life is one, plant trees at Tu B’Shvat|Many roads, one Earth.
is an action by a faith group|a mosque with solar panels, a church with a wildflower yard, a gurdwara with no plastic|They do as they say.`,`
stewardship = care for what is not yours
khalifah = a caretaker, in Islam
Tu B’Shvat = the Jewish New Year for trees
Chipko = women in India who hugged trees
Laudato Si’ = the Pope’s letter on the Earth
Eco Church = an award for green churches`,`
What did the Chipko women do?|Held the trees so they could not be cut|Sold wood|Moved|It was in the 1970s.
Muhammad said to plant what, even if the world is about to end?|A tree|A flag|A fence|Do good to the last.
What do Humanists say?|We owe it to people yet to be born|Not our job|God will fix it|This is our only home.
What could your class promise?|One thing we can keep doing|Everything|Nothing|Small and kept beats big and lost.`),
r('Was Jesus’ death a sacrifice?','Give your life for a friend.','latin-cross',`
is a Christian idea about the cross|he took our place, he won over death, he showed how much God loves|Different churches stress different ones.
is a sacrifice people make|a parent who goes hungry, a nurse on a night shift, a firefighter|They give so that others can live.`,`
sacrifice = give up something precious
salvation = being saved
atonement = at one with God again
Mass = when Catholics share bread and wine
Lamb of God = a name for Jesus
Maximilian Kolbe = took another man’s place to die`,`
Whose place did Maximilian Kolbe take?|A father he hardly knew|His brother|A guard|It was in Auschwitz in 1941.
What do bread and wine stand for?|Jesus’ body and blood|Lunch|Riches|Some believe it truly becomes so.
What do people who are not Christian say?|He died as a brave man, but not to save us|All agree|He never lived|Most historians say he did live and was crucified.
“Greater love has no one than this...” What comes next?|...to give up your life for your friends|...to win|...to eat|It is on many war graves.`),
r('Resurrection: what do people think?','Did it happen?','sunrise',`
is a reason Christians give for it|the tomb was empty, many said they saw him, his friends became brave|It is the heart of the faith.
is a question others ask|could the body have been moved, were they seeing what they wished, who wrote it down and when|It is right to ask.`,`
Resurrection = Jesus alive again
Mary Magdalene = the first to see him
Thomas = would not believe till he saw
Emmaus = they knew him when he broke bread
Easter Sunday = the greatest day of the year
hope = trust that good will come`,`
Why does it matter to Christians?|It means death is not the end|It is a nice tale|It is a day off|Paul said that without it, faith is empty.
What did Thomas say when he saw Jesus?|My Lord and my God|Who are you?|Goodbye|Now we say a doubting Thomas.
What do Muslims believe about Jesus’ end?|God raised him up and he did not die on the cross|He rose after three days|He moved to Rome|Know what your friends believe.
How do some Christians live it out?|Start again after failure, bring hope to others|Eat eggs|Sleep|New life every day.`),
r('Places of pilgrimage','The road changes you.','hiking-boot',`
is a place of pilgrimage|Lourdes, Varanasi, Amritsar, Bodh Gaya, Santiago|People have walked there for ages.
is a reason to go|to pray, to say thanks, to be healed, to think|It is more than a holiday.`,`
pilgrim = travels for faith
Lourdes = a spring where many hope to be healed
Varanasi = on the River Ganges
Bodh Gaya = where the Buddha was enlightened
Camino = the walk to Santiago in Spain
Canterbury = where Thomas Becket was killed`,`
What do walkers wear on the Camino?|A shell|A crown|A bell|It shows the way too.
Why bathe in the Ganges?|To wash away wrongs|To swim|To cool down|It is a goddess, Ganga.
Can someone with no faith be a pilgrim?|Yes: to a grave, a stadium or a peak that means a lot|No|Only on a bus|What is a special place for you?
What do many say matters most?|The journey and the people|The gift shop|The photos|You come home changed.`),
r('Art, music and poems of faith','When words run out.','musical-note',`
is faith in sound|a gospel choir, the call to prayer, a kirtan, a cantor|Shut your eyes and listen.
is faith you can see|a stained glass window, a mandala, Arabic writing, an icon|Look for a long time.`,`
icon = a holy picture, a window to heaven
calligraphy = beautiful writing
kirtan = singing God’s name
qawwali = Sufi songs of love
psalm = a song from the Bible
Rumi = a Sufi poet`,`
Why is there so much writing in Islamic art?|God’s words are the most beautiful thing|Paint was dear|They like letters|And no pictures of God.
What does Psalm 23 call God?|A shepherd|A king with a sword|A cloud|Even in the valley of the shadow of death.
Why did John Newton write Amazing Grace?|He was sorry for having traded slaves|For a prize|For a film|He later helped to end the trade.
What does art do that a book cannot?|Makes you feel it at once|Costs more|Nothing|Try both.`),
r('The Bible: how was it made?','Not a book, a library.','open-book',`
is a kind of writing in the Bible|law, poems, letters, history, prophecy|66 books or more.
is in the New Testament|Matthew, Acts, Romans, Revelation|After the birth of Jesus.`,`
Old Testament = shared with Judaism as the Tanakh
New Testament = Jesus and the first churches
Gospel = good news
Dead Sea Scrolls = found in a cave in 1947
William Tyndale = put the Bible into English, and was killed
King James Bible = printed in 1611`,`
How many Gospels are there?|4|3|12|Matthew, Mark, Luke and John.
Which one is thought to be the first?|Mark|John|Luke|It is the shortest too.
What did a shepherd boy throw in the cave?|A stone, and he heard a jar break|A coin|A ball|He had lost a goat.
Which phrase did Tyndale give us?|The salt of the earth|To be or not to be|Once upon a time|You quote him all the time!`),
rb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
r('What makes a good person?','Rules, results or heart?','red-heart',`
judges by rules|never lie, never steal, keep a promise|It is right or wrong, whatever happens.
judges by results|what helps the most people, who gets hurt, what comes next|It depends on what follows.`,`
virtue = a good habit of the heart
honesty = tell the truth
courage = do right when you are scared
compassion = feel and help
temptation = the pull to do wrong
role model = someone to learn from`,`
A friend asks if you like an awful gift. Which is wise?|Find something true and kind to say|Say it is awful|Lie and laugh|Truth and kindness can go together.
Aristotle said we become brave by doing what?|Brave things|Reading|Sleeping|Practice makes a person.
A runaway train: save five or one? Why ask?|It shows how you decide|It happens a lot|For fun only|There is no easy answer.
Who is good: one who gives £1 of £2, or £100 of a million?|Think about what it cost them|The £100|Neither|Jesus told a story like this about a widow.`),
r('Free will: are we free to choose?','If I had to, is it my fault?','puzzle-piece',`
makes a choice hard|fear, habit, what friends say, not knowing the facts|You can still stop and think.
helps you to choose well|ask someone wise, sleep on it, pray or reflect, think who it will touch|Give it time.`,`
free will = the power to choose
fate = what must happen
responsible = it is up to you
consequence = what follows
Adam and Eve = the first bad choice, in the Bible
qadr = God’s plan, in Islam`,`
Someone made you do it by force. How much are you to blame?|Less, as you were not free|All of it|More|Free choice matters.
Why do Christians say God gave us free will?|Love must be chosen|For fun|By mistake|A robot cannot love.
Karma links what?|What you do now and what comes to you|Stars and birthdays|Food and sleep|So choices count.
You chose badly. What is the best next choice?|Own up and put it right|Hide|Blame your brother|There is always a next one.`),
r('Prejudice: where does it begin?','A thought, a word, an act.','handshake',`
is prejudice or unfair treatment|a joke about someone’s faith, a team that leaves out a girl, a shop that follows a Black boy|It hurts, even when it is small.
is a way to beat it|make a friend who is not like you, ask with respect, speak up, check the facts|It starts with you.`,`
prejudice = judge before you know
stereotype = they are all like that
discrimination = treat someone unfairly
Islamophobia = hatred of Muslims
antisemitism = hatred of Jews
ally = stands beside you`,`
The Good Samaritan: why was the helper a shock?|His people were hated by the listeners|He was a king|He was slow|The enemy was the good one.
“All old people hate computers.” What is this?|A stereotype|A fact|A law|My nan codes!
You laughed at a cruel joke. What now?|Say sorry and say something next time|Tell it again|Nothing|We all slip. Then we grow.
Which law protects faith, race, age and more?|The Equality Act 2010|Magna Carta|The Highway Code|There are nine protected groups.`),
r('Refugees and welcome','I was a stranger and you took me in.','house-with-garden',`
is a story of people on the run|Moses and the Hebrews, Muhammad’s move to Madinah, the baby Jesus in Egypt, the Dalai Lama from Tibet|Faiths know this road.
is a way to welcome|teach English, share a meal, find a school place, learn their name|Cities of Sanctuary do this.`,`
Hijrah = Muhammad’s journey to Madinah
sanctuary = a safe place
hospitality = open your door
exile = forced to live away
Exodus = the way out of Egypt
langar = free food for all, at a gurdwara`,`
What did the people of Madinah do for those who came?|Shared homes and food|Shut the gate|Sold them tents|They became like brothers.
What does the Torah say 36 times?|Be kind to the stranger, for you were strangers in Egypt|Be rich|Stay home|It says it more than any other law.
Who was once a refugee?|Albert Einstein|Isaac Newton|Henry VIII|He fled the Nazis.
What is the first thing someone new needs?|A smile and safety|A test|A map|Then a friend.`),
r('Religion in Britain today','Who lives in our street?','houses',`
is seen in many UK towns|a gurdwara, a mosque, a chapel, a Kingdom Hall, a temple|Walk round and look.
is true from the 2021 census|fewer than half said Christian, more said no religion, Muslims were about 6.5%|In England and Wales.`,`
census = asks all homes, every ten years
diverse = many kinds
interfaith = faiths working together
Neasden Temple = a marble mandir in London
SACRE = the group that plans RE where you live
multicultural = many cultures side by side`,`
How is Neasden Temple held up?|With no steel, by stone alone|By rope|On stilts|It took over 1,500 carvers.
What is Inter Faith Week for?|To meet and work with others|To race|To choose one faith|It is in November.
Can one family have two faiths?|Yes, and they work it out with love|No|Only on TV|Maybe yours does.
What does it mean to be British?|There are many ways, and we share the law and respect|One faith|One food|What would you say?`),
r('Money: how much is enough?','Where your treasure is...','money-bag',`
is a faith rule about money|give 2.5% each year, one tenth to God, no interest on a loan, share your food|Zakat, tithe, halal banking, langar.
is a warning about greed|a camel through a needle’s eye, King Midas, the rich fool’s barns|It can own you.`,`
tithe = one tenth
Zakat = giving that makes money pure
interest = extra you pay on a loan
greed = never enough
Jubilee = debts let go every 50 years
simplicity = a plain life, loved by Quakers`,`
Someone earns £2,000 and gives a tithe. How much?|£200|£20|£50|One tenth.
What did the rich fool build?|Bigger barns|A church|A boat|He died that night.
Three Quaker families made what, and were fair to workers?|Chocolate|Guns|Beer|Cadbury, Fry and Rowntree.
You win £1,000. What would you do?|Think: save, share, spend|Hide it|Burn it|How would you split it?`),
r('Working for justice: people who act','Faith in boots.','hammer',`
is a person of faith who acted|Mother Teresa, Oscar Romero, Desmond Tutu, Malala|They could not look away.
is a group that acts|Islamic Relief, Christian Aid, Khalsa Aid, World Jewish Relief|They help all, not just their own.`,`
Oscar Romero = a bishop shot for defending the poor
Khalsa Aid = Sikhs who feed people in disasters
Christian Aid = life before death
Corrymeela = a peace centre in Northern Ireland
activist = works for change
solidarity = I stand with you`,`
What did Romero tell soldiers?|Stop killing your own people|March|Go home for lunch|The next day he was shot.
Who does Khalsa Aid help?|Anyone in need|Only Sikhs|Only children|See the whole human race as one.
What does Corrymeela do?|Brings Catholics and Protestants together to talk|Sells bread|Trains police|It began in 1965.
Do you need faith to work for justice?|No, but it moves many|Yes|You must not have it|What moves you?`),
r('Rules for a new world','Start again. What would you keep?','scroll',`
is a list of guidance|the Ten Commandments, the Five Precepts, the Human Rights, the Golden Rule|People have tried to say it short.
would be hard to live by|always win, never say sorry, take what you like|Try it for one day!`,`
Ten Commandments = given to Moses
Five Precepts = a guide for Buddhists
Universal Declaration of Human Rights = 30 rights, agreed in 1948
precept = a promise to train yourself
right = something you should always have
responsibility = something you must do`,`
Eleanor Roosevelt led the team on what?|Human rights|Baking|Space|It was after the war.
Which one is in both the Ten Commandments and the Five Precepts?|Do not steal|Rest on one day|No idols|And do not kill.
You have a right to speak. What is the duty that goes with it?|Do not spread lies or hate|Shout|Speak first|Rights and duties walk together.
You may keep just one rule. Which could be enough?|Treat others as you would like to be treated|Be first|Be quiet|Say why you picked yours.`),
r('Moving on: rites of passage','A door in, a door out.','school',`
marks growing up|a bar mitzvah, confirmation, the sacred thread, amrit|You take it on for yourself.
helps with an ending|write a letter, say thank you, a last assembly, plant a tree|Mark it well.`,`
rite of passage = marks a new stage
confirmation = I say yes for myself
Upanayana = the Hindu sacred thread
Janus = a Roman god who looked both ways
gratitude = being thankful
blessing = good words for the road`,`
Why did the Romans give Janus two faces?|To look back and forward|To eat more|By mistake|January is named after him.
What do you leave behind at this school?|How I made people feel|My lunch box|Nothing|This is a legacy.
What can help on the first day at a new school?|I have been new before, and I was fine|No one likes me|I must be perfect|Breathe and smile.
What is a good thing to say to a teacher?|Thank you for...|Bye|At last|Be exact. They will keep it for ever.`),
r('Ask me anything: interview a believer','Curious, not rude.','microphone',`
is a good interview question|what does prayer feel like, what is hard about it, how did you come to believe|It opens a door.
is a poor interview question|is that not silly, why are you all like that, you do not eat, do you|It shuts the door.`,`
open question = cannot be answered yes or no
respect = you matter, even if I do not agree
listen = more than wait to speak
insider = someone who lives the faith
assumption = what I think I know
thank you = never leave without it`,`
They say something you do not agree with. What do you do?|Say: that is interesting, tell me more|Argue|Leave|You are there to learn.
Does one Hindu speak for all Hindus?|No, ask more than one|Yes|Only if old|Every faith has many voices.
Which one is open?|What gives you hope?|Do you pray?|Is it far?|It asks for a story.
You do not know if you should take off your shoes. What do you do?|Ask|Guess|Hop|People are glad when you ask.`),
r('My big ideas: my own manifesto','This is what I stand for.','pencil',`
could go in a manifesto|what I believe, what I will not do, who I will help, what gives me hope|One page is enough.
is a way to live it|do one kind thing a day, say sorry fast, keep a promise, ask why|Do not just hang it on a wall.`,`
manifesto = says what you stand for
values = what matters most to you
integrity = do as you say
worldview = how you see it all
hope = what keeps you going
wonder = where the big questions begin`,`
Your ideas changed this year. Is that bad?|No, it shows that you think|Yes|You must start again|Grow, and keep asking.
What shows what you really value?|What you do with your time|What you say|What you wear|Try writing down one week.
You and your best friend believe different things. Can you stay friends?|Of course|No|Only in the holidays|You will both be richer.
What is the best thing to take to Year 7?|An open mind and a kind heart|All the answers|A big stick|Good luck!`),
r('One world, many paths: the big quiz','What do they share?','globe-with-meridians',`
is a holy book|the Torah, the Qur’an, the Guru Granth Sahib, the Bible|Each is treated with care.
is a holy place|the Western Wall, the Golden Temple, Mount Kailash, St Peter’s|People feel something there.`,`
Torah = Jews
Qur’an = Muslims
Vedas = Hindus
Tripitaka = Buddhists
Guru Granth Sahib = Sikhs
New Testament = Christians`,`
Three faiths trace back to Abraham. Which?|Judaism, Christianity and Islam|Sikhi, Islam and Hinduism|Buddhism and two more|One father, three families.
Which faith is oldest of these?|Hinduism|Islam|Sikhi|Its roots go back about 4,000 years.
Which began most lately?|Sikhi|Christianity|Buddhism|In the 1500s in Punjab.
What do they all ask of us?|Think of others|Be rich|Win|You knew that one.`),
rb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].re.days=1;
}
