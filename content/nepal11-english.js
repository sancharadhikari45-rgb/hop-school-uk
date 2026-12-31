/* NEPAL CLASS 11 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the language units and literature of Nepal's Class 11 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(111,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

const cap = s => s[0].toUpperCase()+s.slice(1);

const plural = [['The boys','The boy'],['The farmers','The farmer'],['My friends','My friend'],['The players','The player'],['Two girls','One girl']];
/* passive voice: Pemba wrote a poem. A poem was written by Pemba. */
const passive = (t) => () => { const v = pick(V.filter(x => !['some tea','cardamom','sel roti'].includes(x[5]))), o = cap(v[5]), by = pick(['Pemba','Sita','my uncle','the girl']), B = cap(by);
  const [a,r,w] = t === 'past' ? [`${B} ${v[2]} ${v[5]}.`,`${o} was ${v[3]} by ${by}.`,[`${o} is ${v[3]} by ${by}.`,`${o} was ${v[4]} by ${by}.`]] : t === 'now' ? [`${B} ${v[1]} ${v[5]}.`,`${o} is ${v[3]} by ${by}.`,[`${o} was ${v[3]} by ${by}.`,`${o} is ${v[4]} by ${by}.`]] : [`${B} will ${v[0]} ${v[5]}.`,`${o} will be ${v[3]} by ${by}.`,[`${o} will ${v[3]} by ${by}.`,`${o} was ${v[3]} by ${by}.`]];
  return q(`Make it passive: ${a}`,r,w,`Use a form of “be” + ${v[3]}.`) };
/* question tags */
const tags = () => { const [s,t,x,y] = pick([['You are ready','aren’t you','are you','don’t you'],['She can swim','can’t she','can she','isn’t she'],['They won the match','didn’t they','did they','weren’t they'],['He does not smoke','does he','doesn’t he','is he'],['We should go','shouldn’t we','should we','don’t we'],['Rita has left','hasn’t she','has she','didn’t she'],['Let’s play','shall we','will we','don’t we'],['It is not cold','is it','isn’t it','does it'],['Nobody came','did they','didn’t they','was he'],['Close the door','will you','do you','are you'],['I am late','aren’t I','am I','don’t I'],['He never lies','does he','doesn’t he','is he'],['You have a pen','don’t you','do you','aren’t you'],['The birds flew away','didn’t they','did they','weren’t they']]); return q(`Add the tag: ${s}, ___?`,t,[x,y],['A positive sentence takes a negative tag, and the other way round.',`${s}, ${t}?`]) };
/* three kinds of if */
const cond = k => () => { const v = pick(V), [a,s] = pick([['she','He'],['they','We'],['the girl','She'],['my uncle','They']]);
  if (k === 1) return q(`If it is dry, ${a} ___ ${v[5]}.`,`will ${v[0]}`,[`would ${v[0]}`,`would have ${v[3]}`],'If + present, will + verb.');
  if (k === 2) return q(`If there was time, ${a} ___ ${v[5]}.`,`would ${v[0]}`,[`will ${v[0]}`,`would have ${v[3]}`],'If + past, would + verb.');
  return q(`If there had been time, ${a} ___ ${v[5]}.`,`would have ${v[3]}`,[`will ${v[0]}`,`would ${v[0]}`],'If + had been, would have + past participle.') };
/* get, have and make */
const cause = () => { const v = pick(V), w = pick(['the boy','my friend','Pemba','the worker']);
  return pick([() => q(`I made ${w} ___ ${v[5]}.`,v[0],[`to ${v[0]}`,v[4]],`make + person + verb: made ${w} ${v[0]}`),
    () => q(`I got ${w} ___ ${v[5]}.`,`to ${v[0]}`,[v[0],v[4]],`get + person + to + verb: got ${w} to ${v[0]}`),
    () => q(`I had ${v[5]} ___ by ${w}.`,v[3],[v[0],`to ${v[0]}`],`have + thing + past participle: had it ${v[3]}`)])() };
/* he said that */
const said = kind => () => { const v = pick(V), n = pick(['Maya','Hari','Rita','Asha']), h = pick(['he','she']);
  if (kind === 'ask') return q(`${n} said to me, “Do you ${v[0]} ${v[5]}?”`,`${n} asked me if I ${v[2] === v[0] ? v[0] : v[2]} ${v[5]}.`,[`${n} asked me do I ${v[0]} ${v[5]}.`,`${n} asked me if I will ${v[0]} ${v[5]}.`],'A yes or no question becomes: asked if + past.');
  if (kind === 'tell') return q(`${n} said to him, “${cap(v[0])} ${v[5]}.”`,`${n} told him to ${v[0]} ${v[5]}.`,[`${n} told him ${v[4]} ${v[5]}.`,`${n} told him that ${v[0]} ${v[5]}.`],'An order becomes: told + person + to + verb.');
  return q(`${cap(h)} said, “I am ${v[4]} ${v[5]}.”`,`${cap(h)} said that ${h} was ${v[4]} ${v[5]}.`,[`${cap(h)} said that ${h} is ${v[4]} ${v[5]}.`,`${cap(h)} said that I was ${v[4]} ${v[5]}.`],'“am” becomes “was”, and “I” becomes the speaker.') };
const perfect = () => { const v = pick(V), [s,one] = pick(who.slice(1)); return pick([() => q(`${s} ___ ${v[5]} since morning.`,`${one ? 'has' : 'have'} been ${v[4]}`,[`${one ? 'have' : 'has'} been ${v[4]}`,`${one ? 'is' : 'are'} ${v[4]}`],`since morning needs: ${one ? 'has' : 'have'} been + ing`),
  () => q(`${s} ___ just ___ ${v[5]}.`,`${one ? 'has' : 'have'}, ${v[3]}`,[`${one ? 'have' : 'has'}, ${v[3]}`,`${one ? 'is' : 'are'}, ${v[0]}`],`${one ? 'has' : 'have'} just ${v[3]}`),
  () => q(`Before noon, ${low(s)} ___ ${v[5]} already.`,`had ${v[3]}`,[`has ${v[4]}`,`had ${v[4]}`],`One past thing before another: had ${v[3]}`)])() };
const agree = () => { const v = pick(V), [m,o] = pick(plural); return pick([() => q(`Each of ${low(m)} ___ ${v[5]} every year.`,v[1],[v[0],v[4]],'“Each of” counts as one.'),
  () => q(`Neither the teacher nor ${low(m)} ___ ready.`,'are',['is','was being'],'With “neither … nor”, look at the nearer word.'),
  () => q(`${o}, with some others, ___ ${v[5]} every year.`,v[1],[v[0],v[4]],'“with some others” does not change the subject.')])() };

/* a word with its job in the sentence */
const jobs = () => { const [s,w,j] = pick([['Rita sings sweetly.','sweetly','adverb'],['The old bridge fell.','old','adjective'],['The old bridge fell.','fell','verb'],['Knowledge is power.','Knowledge','noun'],['She sat beside me.','beside','preposition'],['He ran, but he missed the bus.','but','conjunction'],['They gave it to us.','They','pronoun'],['Wow! It is snowing.','Wow','interjection'],['We walked slowly home.','slowly','adverb'],['A brave girl spoke.','brave','adjective'],['Honesty wins trust.','Honesty','noun'],['Stay here until noon.','until','preposition']]);
  return q(`${s} What is “${w}” here?`,j,shuf(['noun','verb','adjective','adverb','pronoun','preposition','conjunction'].filter(x => x !== j)).slice(0,2),`“${w}” is the ${j} in this sentence.`) };
/* the verb after another verb: to go or going */
const after = () => { const v = pick(V), [a,ing] = pick([['We enjoy',1],['They avoided',1],['She finished',1],['He kept on',1],['I decided',0],['They hope',0],['We agreed',0],['She refused',0],['He is good at',1],['I look forward to',1]]);
  return q(`${a} ___ ${v[5]}.`,ing ? v[4] : `to ${v[0]}`,ing ? [`to ${v[0]}`,v[2]] : [v[4],v[2]],ing ? `After “${a.split(' ').slice(1).join(' ')}”, use the -ing form.` : `After “${a.split(' ').slice(1).join(' ')}”, use to + verb.`) };
/* who, which, whose, where */
const rel = () => { const [t,a,h] = pick([['The woman ___ teaches us is from Jumla.','who','who is for people'],['The boy ___ bag was lost is here.','whose','whose shows belonging'],['The town ___ I was born is small.','where','where is for places'],['The book ___ I bought is torn.','which','which is for things'],['The day ___ we met was cold.','when','when is for times'],['The man ___ won the prize is my uncle.','who','who is for people'],['The girl ___ mother is a pilot sat here.','whose','whose shows belonging'],['The hotel ___ we stayed was clean.','where','where is for places'],['The bus ___ goes to Ilam is full.','which','which is for things'],['The year ___ the bridge fell was wet.','when','when is for times']]);
  return q(t,a,shuf(['who','whose','where','which','when'].filter(x => x !== a)).slice(0,2),`${h}: ${t.replace('___',a)}`) };
const word = L => match(L,w => `What does “${w}” mean?`,a => `“${a[0]}” means ${a[1]}.`);

COURSE[111].english = [
/* ---- first term ---- */
wk('Education and humanity','A word’s job depends on its place in the sentence.','school',{f:`
“Being educated is not the same as being literate.” The writer thinks education is... |books| more than reading | only reading | a waste of time
“An educated person listens to other views.” This person is... |ear| open-minded | stubborn | sleepy
Which one is a goal of education in this unit’s spirit? |red-heart| Caring for others | Beating others | Copying others
“She was the first in her village to go to school.” She was a... |school| pioneer | tourist | follower
“Empathy” means... |people-hugging| feeling with others | speaking loudly | winning always`,m:[jobs,jobs,word([['humble','not proud'],['literate','able to read and write'],['wisdom','good judgement'],['prejudice','an unfair opinion'],['tolerant','accepting differences'],['curious','wanting to know']])]}),
wk('Story: The Selfish Giant','Oscar Wilde wrote it. Watch what the wall does to the garden.','brick',{f:`
Who wrote The Selfish Giant? |books| Oscar Wilde | Roald Dahl | Leo Tolstoy
Where did the children love to play? |deciduous-tree| In the Giant’s garden | On a ship | In the market
Where had the Giant been for seven years? |castle| With his friend, the Cornish ogre | In prison | At school
What did the Giant build to keep children out? |brick| A high wall | A bridge | A school
After the wall went up, which season stayed in the garden? |snowflake| Winter | Summer | Spring
What did the children do when they found a hole in the wall? |hole| Crept in and sat in the trees | Ran away for ever | Painted the wall
What came back when the children sat in the trees? |cherry-blossom| Spring | The ogre | Night
Why was one corner still winter? |snowflake| A small boy could not reach the tree | It had no soil | The Giant slept there
What did the Giant do with the wall? |hammer| He knocked it down | He made it higher | He painted it
How do we see that the Giant has changed? |red-heart| He plays with the children | He buys a sword | He moves away
“Selfish” means... || thinking only of yourself | shaped like a fish | very tall
What is the lesson? || Sharing brings joy | Walls bring flowers | Giants are always bad
The wall in the story stands for... || selfishness | education | music`}),
wk('Communication','Can, could, may, must and should change the feeling of a sentence.','speech-balloon',{m:[
 fill([['___ I come in, please?','May','Must','Should'],['You ___ wear a helmet. It is the law.','must','might','could'],['When I was five, I ___ swim.','could','can','may'],['You look ill. You ___ see a doctor.','should','can’t','mustn’t'],['It ___ rain later. I am not sure.','might','must','should'],['You ___ smoke in a hospital.','mustn’t','needn’t','may'],['Tomorrow is a holiday. You ___ get up early.','needn’t','mustn’t','can’t'],['He has a big house and two cars. He ___ be rich.','must','can’t','needn’t'],['___ you help me, please?','Could','Must','Should']])],f:`
Which one is non-verbal communication? |waving-hand| A wave of the hand | A phone call | A letter
Which one is formal? |briefcase| Could you please send the file? | Gimme the file. | File! Now!
“She rolled her eyes.” This shows she is... |face-with-rolling-eyes| annoyed | hungry | asleep
A good listener... |ear| looks at the speaker | plays a game | cuts in often
“Netiquette” is good manners... |laptop| on the internet | at the dinner table | on a horse
A message sent by satellite to a ship is... |satellite| long-distance communication | body language | gossip
Which one is a barrier to communication? |loudspeaker| Loud noise | A clear voice | A shared language`}),
wk('Story: The Oval Portrait','Edgar Allan Poe builds a dark mood. Look for words that make it.','framed-picture',{f:`
Who wrote The Oval Portrait? |books| Edgar Allan Poe | Oscar Wilde | R. K. Narayan
Where does the wounded narrator spend the night? |castle| In an empty chateau | On a train | In a school
What does the narrator see when the candle is moved? |candle| A portrait of a young woman | A thief | A golden cup
What amazes the narrator about the portrait? |framed-picture| It looks alive | It is very large | It is torn
Whom had the painter married? |ring| The young woman in the picture | The narrator | A queen
What did the painter love most? |artist-palette| His art | His wife | His horse
How did the young wife feel about sitting for the picture? |disappointed-face| She was sad but obeyed | She was proud and loud | She refused
What was happening to her as he painted? || She was growing weak | She was growing rich | She was learning to paint
What did the painter cry when he finished? || “This is indeed Life itself!” | “This is too small!” | “Bring more paint!”
What did he find when he turned to look at her? || She was dead | She was laughing | She had left for Paris
What does the story warn us about? || Loving a thing more than a person | Buying cheap paint | Sleeping late
An “oval” is shaped like... |egg| an egg | a box | a star
The mood of the story is... |new-moon| dark and mysterious | funny | sporty
The story inside the story is told by... |open-book| an old book about the paintings | a radio | a policeman`}),
wk('Media and society','Who, which, whose, where and when join a clause to a noun.','newspaper',{m:[rel,rel],f:`
Which one is print media? |newspaper| A newspaper | The radio | A podcast
Which one is social media? |mobile-phone| A page where friends post | A printed book | A road sign
A headline should be... |newspaper| short and clear | a full page long | in tiny letters
News that is made up to fool people is... |warning| fake news | an editorial | a weather report
Before you share a story online, you should... |magnifying-glass-tilted-left| check where it came from | add a lie | share it twice
An “editorial” gives the paper’s... |newspaper| opinion | sports scores | weather
“The camera never lies.” Why is this not true now? |camera| Pictures can be edited | Cameras are heavy | Light is slow`}),
wk('Story: God Sees the Truth, but Waits','Leo Tolstoy writes about guilt and forgiveness.','balance-scale',{f:`
Who wrote God Sees the Truth, but Waits? |books| Leo Tolstoy | William Shakespeare | Roald Dahl
What was Ivan Aksionov by trade? |coin| A merchant | A soldier | A doctor
What did Aksionov’s wife dream before he left? |sleeping-face| His hair had turned grey | He had won a race | He had a new house
What was found in Aksionov’s bag? |kitchen-knife| A blood-stained knife | A letter | Gold
What crime was he blamed for? || Killing a merchant | Stealing a horse | Burning a town
Where was he sent? |snowflake| Siberia | Paris | India
How long did he spend there? |hourglass-done| Twenty-six years | Two months | One week
What did he turn to in prison? |place-of-worship| Prayer | Fighting | Gambling
Who was the real killer? || Makar Semyonich | Aksionov’s wife | The innkeeper
What did Makar do that Aksionov kept secret? |hole| He dug a tunnel | He stole bread | He sang at night
What did Makar do at the end? || He begged forgiveness and confessed | He ran away | He laughed
What had happened when the order to free Aksionov came? || He had already died | He had escaped | He was married
What does Aksionov’s silence show? |dove| Forgiveness | Greed | Laziness
“To confess” means... || to admit you did wrong | to hide | to travel`}),
wk('History and culture','Had + past participle shows which past thing came first.','scroll',{m:[perfect,
 fill([['When we got there, the bus ___.','had left','has left','leaves'],['She ___ in Ilam before she moved here.','had lived','has lived','lives'],['He was sad because he ___ his ring.','had lost','has lost','loses'],['By 2010 they ___ the temple.','had rebuilt','rebuild','have rebuilt'],['I ___ him before he spoke.','had recognised','have recognised','recognise']])],f:`
The Qin dynasty gave its name to... |dragon| China | Chile | Chad
Which great wall was joined up under the first Qin emperor? |brick| The Great Wall of China | Hadrian’s Wall | The Berlin Wall
What stood guard in the tomb of the first Qin emperor? |classical-building| Clay soldiers | Real tigers | Robots
“Dynasty” means... |crown| rulers from one family | a kind of dish | a small boat
A thing passed down from our ancestors is our... |amphora| heritage | homework | luggage
“Ancient” is the opposite of... |t-rex| modern | old | historic
Culture is shown in our... |sari| food, dress and songs | height and weight | phone number`}),
wk('Poem: A Red, Red Rose','Robert Burns compares his love to things. “Like” makes a simile.','rose',{f:`
Who wrote A Red, Red Rose? |books| Robert Burns | E. E. Cummings | Vishnu S. Rai
Burns wrote in the language of... || Scotland | Spain | Japan
To what does he compare his love first? |rose| A rose just opened in June | A red car | A sunset
To what does he compare his love next? |musical-notes| A sweet melody | A storm | A river
“My luve is like a red, red rose” is a... |rose| simile | question | pun
Until when will he love her? |water-wave| Till all the seas run dry | Till Monday | Till she sings
“Till a’ the seas gang dry” is an example of... || hyperbole | a riddle | a fact
What will melt in the poem before his love ends? |rock| The rocks, in the sun | Ice cream | Candles
What does he promise when he leaves? |footprints| He will come again | He will write a book | He will forget her
How far would he come back for her? || Ten thousand miles | One mile | Ten steps
“Bonnie” in the poem means... |smiling-face-with-hearts| beautiful | angry | thin
“Fare thee weel” means... |waving-hand| goodbye | good morning | thank you
Saying “red, red” twice is called... || repetition | punctuation | spelling
The feeling of the poem is... |red-heart| deep love | cold anger | fear of the sea`}),
wk('Life and love','Small words matter: a, an, the, in, on, at.','red-heart',{m:[
 fill([['She is ___ honest girl.','an','a','the'],['He is at ___ university in Pokhara.','a','an','no word'],['___ Everest is the highest peak.','no word','The','An'],['We crossed ___ Koshi by boat.','the','a','an'],['I waited for ___ hour.','an','a','no word'],['The meeting is ___ Monday.','on','in','at'],['School starts ___ ten o’clock.','at','on','in'],['She was born ___ 2010.','in','on','at'],['We are fond ___ music.','of','at','with'],['He is married ___ a nurse.','to','with','by'],['She is afraid ___ snakes.','of','from','by'],['They arrived ___ Kathmandu at night.','in','to','on'],['He insisted ___ paying.','on','in','for'],['I agree ___ you.','with','to','on']])],f:`
“Love at first sight” means... |heart-with-arrow| love from the first look | love of eyes | love of travel
“To propose” in a love story means... |ring| to ask someone to marry you | to cook | to say no
A marriage planned by two families is... || arranged | lonely | accidental
“To take someone for granted” is... || not to value them | to thank them | to marry them`}),
wk('Poem: All the World’s a Stage','Shakespeare compares life to a play in seven parts.','performing-arts',{f:`
Who wrote All the World’s a Stage? |books| William Shakespeare | Robert Burns | Edgar Allan Poe
From which play does it come? |performing-arts| As You Like It | Hamlet | Macbeth
Who speaks these lines in the play? || Jaques | Romeo | Hamlet
In the poem, men and women are... |performing-arts| players | kings | trees
How many ages of man are there? || Seven | Three | Ten
What is the first age? |baby| The infant | The soldier | The judge
What is the second age? |backpack| The whining schoolboy | The lover | The old man
How does the schoolboy go to school? |snail| Creeping like a snail | Running like a deer | Flying
What does the lover do? |sad-but-relieved-face| Sighs and writes a ballad | Fights in a war | Judges people
What does the soldier look for? |military-medal| Fame, even at the cannon’s mouth | Sleep | Sweets
Which age has a round belly and wise sayings? |balance-scale| The justice | The infant | The lover
What is the last age like? || Second childishness | A new job | A wedding
“Exits and entrances” stand for... |door| deaths and births | doors of a shop | roads
“All the world’s a stage” is a... || metaphor | question | command`}),
back('Practice stop 1',1,10,'star'),
/* ---- second term ---- */
wk('Health and exercise','“Each”, “everyone” and “neither” count as one.','person-running',{m:[agree,agree,
 fill([['Mathematics ___ my best subject.','is','are','were'],['The news ___ good today.','is','are','have'],['Ten kilometres ___ a long walk.','is','are','have'],['Everyone ___ ready.','is','are','were'],['The police ___ coming.','are','is','was'],['A pair of shoes ___ on the floor.','is','are','have'],['Rice and curry ___ my usual lunch.','is','are','were'],['The number of cars ___ rising.','is','are','were'],['A number of cars ___ parked outside.','are','is','was']])],f:`
“You may scoff” means you may... || laugh at an idea | cough badly | run fast
What does regular exercise do for the heart? |anatomical-heart| Makes it stronger | Makes it smaller | Stops it
Which one is a healthy habit? |green-salad| Eating many vegetables | Sleeping three hours | Smoking
“Sedentary” means... |couch-and-lamp| sitting most of the time | always running | very healthy
“To keep fit” is the opposite of... |person-running| to get out of shape | to stay well | to train`}),
wk('Story: The Wish','Roald Dahl lets us see a carpet through a child’s eyes.','snake',{f:`
Who wrote The Wish? |books| Roald Dahl | Chinua Achebe | Leo Tolstoy
What game does the child play? |footprints| Crossing a carpet on one colour | Hide and seek | Chess
What are the red parts of the carpet in the game? |fire| Red-hot coals | Roses | Apples
What are the black parts in the game? |snake| Poisonous snakes | Deep water | Roads
Which colour is safe? |yellow-circle| Yellow | Black | Red
What does the child hope to get for crossing safely? |dog| A puppy for his birthday | A bicycle | A new carpet
What happens at the end? || He falls towards the black | He reaches the door | He wakes his sister
Where is his mother at the end? |sun| Outside in the sunshine, looking for him | On the carpet | At school
What does the story show about a child’s mind? |thought-balloon| Imagination can feel real | Carpets are deadly | Children never play
What had the child picked at the start? |adhesive-bandage| A scab on his knee | A flower | A lock
“To lose your balance” means... |person-in-lotus-position| to begin to fall | to win | to spend money
The mood grows more and more... |fearful-face| tense | sleepy | cheerful
“Swallowed him up” is used of a snake. It means... |snake| ate him whole | drank water | sang to him`}),
wk('Ecology and development','In the passive, the thing that is done to comes first.','deciduous-tree',{m:[passive('now'),passive('past'),
 fill([['Trees ___ planted every June.','are','is','was'],['The road has ___ repaired.','been','being','be'],['The plan is ___ discussed now.','being','been','be'],['The law must ___ obeyed.','be','been','being'],['English ___ spoken here.','is','are','be']])],f:`
“Foresters without diplomas” are people who... |deciduous-tree| know trees from living with them | sell wood papers | hate forests
Wangari Maathai of Kenya is known for... |seedling| planting trees with women | climbing Everest | making cars
“Sustainable” means... |recycling-symbol| able to go on for long | very expensive | finished
“Deforestation” means... |axe| cutting down forests | planting forests | visiting forests
Which one helps both people and nature? |national-park| Community forests | Burning plastic | Hunting rare birds`}),
wk('Poems: Corona Says and little i','Who is speaking in the poem? It need not be a person.','face-with-medical-mask',{f:`
Who wrote Corona Says? |books| Vishnu S. Rai | Robert Burns | William Shakespeare
Who is speaking in Corona Says? |microbe| The virus itself | A doctor | A bird
What does the virus blame humans for? |factory| Harming nature | Singing too much | Sleeping
What does the virus want people to respect? |globe-showing-asia-australia| Nature | Shoes | Money
Giving a virus a human voice is... |microbe| personification | rhyme | spelling
Who wrote “Who are you, little i”? |books| E. E. Cummings | Edgar Allan Poe | Roald Dahl
How old is the child in little i? |child| Five or six | Fifteen | Fifty
Where is the child looking from? |window| A high window | A boat | A tree
What does the child see? |sunset| A golden November sunset | A storm at noon | A crowd
What does the child feel about day becoming night? |sunset| This is a beautiful way | This is frightening | This is boring
Why is “i” small in the poem? || To show how small the child is | It was a printing mistake | The poet was angry
“Pandemic” means an illness... |globe-showing-asia-australia| spread over the whole world | of one person | of plants only
“Arrogant” means... || too proud | very kind | very small`}),
wk('Humour and satire','Tell what someone said: the tense steps back.','face-with-tears-of-joy',{m:[said('say'),said('ask'),said('tell')],f:`
Satire laughs at something in order to... |performing-arts| make people think and change | sell tickets only | teach sums
“Why did the maths book look sad? It had too many problems.” This is a... |books| pun | poem | speech
“What lovely weather!” she said, soaked with rain. This is... |umbrella-with-rain-drops| irony | a fact | a rule
“To pull someone’s leg” means... |leg| to joke with them | to hurt them | to help them walk
A cartoon that makes a leader’s nose huge is a... |nose| caricature | photograph | map
“Dead tired” is a kind of... || exaggeration | question | weather`}),
wk('Story: Civil Peace','Chinua Achebe writes about Nigeria after a war.','bicycle',{f:`
Who wrote Civil Peace? |books| Chinua Achebe | R. K. Narayan | Guy de Maupassant
In which country is the story set? |globe-showing-europe-africa| Nigeria | Nepal | France
What has just ended when the story begins? |dove| A civil war | A football match | A school year
What five things does Jonathan feel lucky to have? || His head, his wife’s and three children’s | Five houses | Five cars
What did he dig up that still worked? |bicycle| His bicycle | A radio | A boat
How did he earn money with it? |taxi| As a taxi | By selling it | In a race
What did his wife Maria sell? |cooking| Bean cakes for breakfast | Cloth | Bricks
What is Jonathan’s favourite saying? || Nothing puzzles God | Time is money | Work is over
What was the “egg-rasher” money? |money-bag| Payment for handing in rebel money | A prize for eggs | A school fee
Who came at night? |new-moon| Thieves | Teachers | His brother
What did the neighbours do when he called for help? || Stayed silent | Came running | Sang
What did he give the thieves? |money-bag| His twenty pounds | His bicycle | His children
How does he feel the next morning? |flexed-biceps| Calm and back at work | Angry for ever | Ready for war
What kind of person is Jonathan? |smiling-face| Hopeful | Bitter | Lazy`}),
wk('Democracy and human rights','If I will… If I would… If I had… Match the two halves.','classical-building',{m:[cond(1),cond(2),cond(3)],f:`
Nelson Mandela became president of South Africa in... |globe-showing-europe-africa| 1994 | 1894 | 2020
“Apartheid” kept people apart by... || race | height | age
How long was Mandela in prison? |locked| Twenty-seven years | Two years | Seven days
“Inauguration” means... |microphone| the start of a term in office | a farewell | a trial
Mandela’s “rainbow nation” means... |rainbow| people of all colours at peace | a rainy country | a painted city
A human right belongs to... |people-hugging| every person | kings only | rich people only
The Universal Declaration of Human Rights is from... |calendar| 1948 | 1748 | 2015`}),
wk('Story: Two Little Soldiers','Guy de Maupassant writes of friendship and jealousy.','military-helmet',{f:`
Who wrote Two Little Soldiers? |books| Guy de Maupassant | Oscar Wilde | Chinua Achebe
What are the names of the two soldiers? || Jean and Luc | Ivan and Makar | Tom and Jim
Where do they come from? |water-wave| Brittany | London | Siberia
What do they do every Sunday? |bread| Walk out and picnic | Go to war | Clean boots
What does the place remind them of? |house| Home | School | Prison
Whom do they meet each Sunday? |cow| A girl leading a cow | An old king | A painter
What does the girl share with them? |glass-of-milk| Milk | Gold | Bread
Who does the girl fall in love with? |red-heart| Luc | Jean | Nobody
How does Jean find out? || He sees them kiss | He reads a letter | Luc tells him
What does Jean feel? |broken-heart| Betrayed | Proud | Bored
Where does Jean fall at the end? |bridge-at-night| From the bridge into the river | From a horse | Off a roof
What did Luc’s secret break? |broken-heart| Their friendship | A plate | A law
“Homesick” means... |house| missing home | ill at home | tired of home
The theme of the story is... || love, friendship and loss | money and power | travel by sea`}),
wk('Home and family','Make someone do. Get someone to do. Have something done.','house',{m:[cause,cause,cause,
 fill([['My mother ___ me tidy my room.','made','got','asked'],['We got the roof ___.','mended','mend','mending'],['She had her hair ___.','cut','cutting','to cut'],['Dad got me ___ the goats.','to feed','feed','feeding'],['They let us ___ late.','stay','to stay','staying']])],f:`
In The Tattered Blanket, the son who comes home has not seen whom for long? |bed| His old mother | His dog | His boss
What does the old mother in The Tattered Blanket ask for? |bed| A new blanket | A car | A phone
The Tattered Blanket makes us think about how we treat... |older-person| old parents | new cars | strangers’ dogs
“Tattered” means... || old and torn | brand new | very soft
Parents, children and grandparents in one house are a... |houses| joint family | football team | nuclear family`}),
wk('Story: An Astrologer’s Day','R. K. Narayan saves a surprise for the end.','crystal-ball',{f:`
Who wrote An Astrologer’s Day? |books| R. K. Narayan | Roald Dahl | Leo Tolstoy
Where does the astrologer work? |deciduous-tree| Under a tree by a busy path | In a palace | On a train
Does he really know the stars? |star| No, he studies people | Yes, very well | He asks a computer
Why did he leave his village? || He thought he had killed a man | He wanted a cold drink | To join the army
Who comes to him at night? |new-moon| Guru Nayak | His wife | A king
How does the astrologer recognise the man? |fire| By the light of a match | By his voice on a phone | By a photo
What had been done to Guru Nayak long ago? |kitchen-knife| He was stabbed and left in a well | He was robbed of a cow | He was made king
What does the astrologer tell him about his enemy? || He is dead | He is rich | He is a policeman
Why does he tell Guru Nayak to go home and never travel south? || To keep himself safe | To save a ticket | For good weather
What does he bring home for his little girl? |candy| Money for sweets | A puppy | A book
How does the astrologer feel at the end? |relieved-face| Relieved that he is no killer | Very angry | Sick
A surprise at the end of a story is a... || twist | title | verse
Which word best fits the astrologer? || Clever | Honest | Shy`}),
back('Practice stop 2',12,21,'star'),
/* ---- third term ---- */
wk('Arts and creation','Some verbs take -ing after them, some take to.','artist-palette',{m:[after,after],f:`
“Renaissance” means... |artist-palette| rebirth | revenge | restaurant
The Renaissance began in... |classical-building| Italy | Canada | Nepal
Who painted the Mona Lisa? |framed-picture| Leonardo da Vinci | Picasso | Araniko
Which Nepali artist built the White Stupa in Beijing? |classical-building| Araniko | Bhanubhakta | Tenzing
Which one is a performing art? |ballet-shoes| Dance | Sculpture | Painting
A person who carves stone figures is a... |moai| sculptor | plumber | drummer
“Masterpiece” means... |trophy| an artist’s finest work | a broken pot | a teacher’s desk
Thangka painting in Nepal shows mostly... |lotus| Buddhist figures | football teams | motor cars`}),
wk('Essays: tradition and poverty','Find the writer’s main point, then the proof.','open-book',{f:`
Who wrote Sharing Tradition? |books| Frank LaPena | Steve Jobs | Oscar Wilde
Sharing Tradition is about the culture of... |feather| Native Americans | Ancient Rome | Space travellers
How are traditions passed on by the elders? |speech-balloon| By word of mouth | By robots | By radio only
What does “oral tradition” mean? |speech-balloon| Knowledge told aloud | Rules about teeth | Written law
Why must the young listen to elders? |older-person| Or the knowledge may be lost | Or they will be fined | To sleep better
Who wrote What Is Poverty? |books| Jo Goodwin Parker | R. K. Narayan | Robert Burns
In What Is Poverty?, the writer speaks as someone who... |broken-heart| has lived it | saw it on TV | sells houses
What does she ask the reader to do? |ear| Listen and help | Laugh | Send a photo
“Poverty is like an acid.” This is a... |test-tube| simile | fact of science | question
What does she say poverty eats away? || Pride and hope | Paper | Mountains
“I am dirty, smelly.” Why does she say this openly? || To make us feel the truth | To sell soap | To joke
The tone of What Is Poverty? is... || angry and honest | playful | sleepy
The main idea of an essay is called its... || thesis | title page | margin`}),
wk('Fantasy','Never have I seen… When a negative word comes first, the verb jumps ahead.','rabbit',{m:[
 fill([['Never ___ such a big rabbit.','have I seen','I have seen','I saw'],['Hardly ___ when it rained.','had we left','we had left','we left'],['Not only ___, but she also dances.','does she sing','she sings','sings she does'],['Rarely ___ late.','is he','he is','he was'],['No sooner ___ than the bell rang.','had I sat','I sat','I had sat'],['Little ___ about the plan.','did they know','they knew','they know']])],f:`
Who wrote Alice’s Adventures in Wonderland? |books| Lewis Carroll | Roald Dahl | Edgar Allan Poe
What does Alice follow down the hole? |rabbit| A White Rabbit | A black dog | A red fox
What does the rabbit take out of its pocket? |watch| A watch | A sword | A carrot cake
What is odd about the rabbit? |rabbit| It talks and wears a waistcoat | It is asleep | It is green
What does Alice’s bottle say? |sake| DRINK ME | KEEP OUT | FIRE
What happens when Alice drinks? |down-arrow| She grows small | She flies | She sleeps for years
What does the small cake make her do? |shortcake| Grow | Sing | Cry stones
A story with magic and unreal worlds is a... |unicorn| fantasy | biography | report
What had Alice been doing before the rabbit came? |yawning-face| Sitting bored by her sister | Riding a horse | Cooking`}),
wk('Essays: how to live','Steve Jobs told three stories. What does each one teach?','graduation-cap',{f:`
To whom did Steve Jobs give How to Live Before You Die? |graduation-cap| New graduates at Stanford | Soldiers | Farmers
How many stories from his life does he tell? || Three | Ten | One
His first story is about... |link| connecting the dots | a lost dog | a long flight
Which class helped him design letters for the Mac? |pen| Calligraphy | Cookery | Swimming
His second story is about... |broken-heart| love and loss | a holiday | a car race
What happened to him at thirty? || He was fired from Apple | He was made king | He retired
His third story is about... || death | football | food
“Stay hungry, stay foolish” means... |fire| keep wanting to learn and try | eat less | stop thinking
Who wrote What I Require from Life? |books| J. B. S. Haldane | Steve Jobs | Leo Tolstoy
Haldane says he needs work, freedom, health and... |people-hugging| friendship | a palace | a crown
What was Haldane? |microscope| A scientist | A singer | A sailor
Keilis-Borok says a scientist’s real reward is... |light-bulb| freedom and discovery | a big salary | a holiday
According to Keilis-Borok, science can help us against... |volcano| disasters such as earthquakes | bad jokes | old age only
“To drop out” of college means... |door| to leave before finishing | to finish first | to teach there`}),
wk('Career and entrepreneurship','A CV is short, true and neat.','briefcase',{f:`
What goes at the top of a CV? |page-facing-up| Your name and contact details | Your favourite film | Your friend’s name
Which one should NOT be in a CV? || A false degree | Your skills | Your work history
In a CV, list your jobs... |spiral-calendar| newest first | in rhyme | by colour
A letter sent with a CV is a... |envelope| cover letter | love letter | ransom note
Which line suits a job letter? || I am writing to apply for the post. | Hey, give me a job! | I need cash.
A person who starts a new business is an... |shopping-bags| entrepreneur | employee | umpire
“To take a risk” in business means... |chart-increasing| to try though you may lose | to sleep late | to copy
“Deadline” means... |alarm-clock| the last time to finish | a broken wire | a grave
A person who gives your name to an employer is a... || referee | rival | customer
“Interview” is best met by being... |necktie| on time and prepared | late and loud | silent
“Salary” is money paid... |money-bag| for regular work | as a fine | at a temple`,m:[
 fill([['If you work hard, you ___ succeed.','will','would','had'],['I have worked here ___ 2015.','since','for','from'],['I have worked here ___ six years.','for','since','from'],['She is good ___ managing people.','at','in','on'],['We look forward to ___ from you.','hearing','hear','heard']])]}),
wk('Play: Trifles','Susan Glaspell hides the truth in small kitchen things.','bird',{f:`
Who wrote Trifles? |books| Susan Glaspell | William Shakespeare | Robert Burns
Where does the play take place? |cooking| In a farmhouse kitchen | On a ship | In a court
Who has been killed? || John Wright | Mr Hale | The sheriff
Who is held in jail for it? |locked| Minnie Wright | Mrs Hale | Mrs Peters
What do the men laugh at? |sewing-needle| The women’s worry over small things | A clown | The weather
“Trifles” means... || things of little value | big crimes | sweet cakes only
What do the women notice about the quilt? |thread| The last sewing is untidy | It is brand new | It is stolen
What broken thing do they find first? |bird| A bird cage | A window | A clock
What is in the pretty box? |bird| A dead canary | A ring | A letter
How had the bird died? || Its neck was wrung | It was too old | It flew away
What do the women decide to do with the bird? || Hide it | Show the men | Bury it at church
What does the canary stand for? |musical-notes| Minnie’s lost joy | Money | Winter
What does the play say about how men saw women then? || They did not take them seriously | They always obeyed them | They feared them
Words spoken in a play are its... |speech-balloon| dialogue | chapters | verses`}),
wk('Power, war and peace','However, therefore, although: joining words show how ideas meet.','dove',{m:[
 fill([['___ it rained, they marched on.','Although','Because','So'],['He was ill; ___, he went to work.','however','therefore','because'],['The bridge was weak; ___, it was closed.','therefore','however','although'],['___ the noise, she slept.','In spite of','Although','Because'],['They stayed ___ the road was blocked.','because','although','so'],['Hurry, ___ you will miss it.','or','and','so'],['He is not only kind ___ also brave.','but','and','or'],['I will wait ___ you finish.','until','unless','during']])],f:`
Who wrote the poem The Gift in Wartime? |books| Tran Mong Tu | Robert Burns | Vishnu S. Rai
To whom is The Gift in Wartime spoken? |rose| A loved one killed in war | A general | A child at play
What gifts does the speaker bring? |bouquet| Roses and a wedding gown | Guns | Gold coins
What does the dead soldier “give” her in return? |military-medal| Medals and a uniform’s stains | A house | A song
The Gift in Wartime makes us feel... |broken-heart| the sorrow of war | the fun of war | the cost of roses
“Veto” means... || the power to say no | a kind of vote for all | a tank
“Truce” means... |handshake| a stop to fighting | a big gun | a true story`}),
wk('Plays: A Sunny Morning and Refund','In a comedy, we often know more than the characters do.','performing-arts',{f:`
Who wrote A Sunny Morning? |books| The Quintero brothers | Susan Glaspell | Roald Dahl
Where does A Sunny Morning take place? |national-park| In a park in Madrid | In a jail | On a farm
What are Doña Laura and Don Gonzalo? |older-person| Two old people | Two children | Two soldiers
What does Laura do on the bench? |bird| Feeds the pigeons | Sells tea | Paints
Why do they quarrel at first? || Over the bench | Over money | Over a horse
What do they slowly find out? |red-heart| They were once in love | They are cousins | They are neighbours
What do both of them do about the truth? || Hide it and tell a lie | Shout it out | Write it in a paper
Who wrote Refund? |books| Fritz Karinthy | Oscar Wilde | R. K. Narayan
What does Wasserkopf want from his old school? |money-bag| His fees back | A medal | A meal
Why does he want the fees back? || He says he learnt nothing | He won a prize | He is a teacher now
How do the teachers trick him? |graduation-cap| They pass every silly answer | They lock the door | They call his father
Who helps the teachers with a plan? |straight-ruler| The mathematics master | A pigeon | The king
How does Refund end? |door| He leaves without a refund | He gets double | He becomes the head
Refund is a... |face-with-tears-of-joy| comedy | tragedy | news report`}),
wk('Critical thinking and essays','Say it, prove it, explain it.','thinking-face',{f:`
Which part of an essay tells the reader the topic? |page-facing-up| Introduction | Conclusion | Footnote
Which part of an essay sums up? |page-facing-up| Conclusion | Introduction | Title
One paragraph should have... || one main idea | ten ideas | no ideas
Which sentence is a fact? |mountain| Everest is 8,848.86 m high. | Everest is lovely. | Everest is the best place.
Which sentence is an opinion? || Tea is nicer than coffee. | Tea grows in Ilam. | Water boils when heated.
“My friend got ill after eating rice, so rice is bad.” What is wrong? |cooked-rice| One case proves little | Rice is a fruit | Friends are never ill
“Everyone does it, so it is right.” What is wrong? || Many people can be wrong | Everyone is always right | It is too short
To think critically, first ask... |thinking-face| How do we know this? | Who shouted loudest? | Is it long?
Copying words without naming the writer is... |clipboard| plagiarism | quoting | editing
Which joining word shows a result? || therefore | although | but
Which joining word adds a point? || moreover | however | unless
A story told by “I” is in the... || first person | third person | passive
A story told with “he” or “she” is in the... || third person | first person | future
“Brainstorming” means... |brain| writing down many ideas fast | a bad headache | a rainy day`}),
wk('Globalisation and diaspora','A prefix at the front changes the meaning.','globe-showing-asia-australia',{m:[
 match([['happy','unhappy'],['possible','impossible'],['legal','illegal'],['regular','irregular'],['agree','disagree'],['understand','misunderstand'],['visible','invisible'],['honest','dishonest'],['logical','illogical'],['polite','impolite']],w => `What is the opposite of “${w}”?`,a => `${a[0]}, ${a[1]}`),
 word([['migrant','a person who moves to live elsewhere'],['identity','who you feel you are'],['homeland','the country you come from'],['border','the line between two countries'],['citizen','a legal member of a country'],['heritage','what our ancestors left us']]),tags],f:`
“Diaspora” means people who... |airplane| live far from their homeland | never travel | fly planes
“Globalisation” makes the world feel... |globe-showing-asia-australia| smaller and more linked | larger and emptier | flat
A child of migrants may feel torn between... || two cultures | two shoes | two moons
“Brain drain” means that... |brain| skilled people leave a country | people forget things | water leaks
Money sent home by workers abroad is... |money-with-wings| remittance | tax | rent`})
];
}
