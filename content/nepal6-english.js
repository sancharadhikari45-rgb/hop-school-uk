/* NEPAL CLASS 6 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the eighteen units of Nepal's Class 6 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(106,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

COURSE[106].english = [
/* ---- first term ---- */
wk('Asking for permission','May I ...? Could I ...? Is it all right if I ...?','raising-hands',{f:`
You want to go out of class. You say... || May I go out, please? | I am out. | Go out now.
You want to use a friend’s dictionary. You say... |books| Could I use your dictionary? | Give it. | Your dictionary is mine.
May I open the window? (say yes) || Yes, of course. | No, I may. | It is a window.
Can I play here? (say no kindly) || I’m sorry, but you can’t. | Yes, go ahead. | You are a player.
Which one is the most polite? || Could I borrow your pen, please? | I want your pen. | Pen!
Is it all right if I sit here? || Sure, go ahead. | It is a seat. | I sat there.
Do you mind if I turn on the fan? (you do not mind) || Not at all. | Yes, I mind it. | I am a fan.
Which one gives permission? || You can use my bicycle. | You can’t use my bicycle. | Where is my bicycle?
Which one refuses permission? || I’m afraid you can’t come in. | Please come in. | You may come in.
You want to come into the office. You say... |school| May I come in, sir? | I came in, sir. | Coming in is good.
May I take a photo here? (not allowed) |camera| No, photos are not allowed. | Yes, please do. | It is a camera.
Which word makes a request softer? || please | now | must
Why do we give a reason when we say no? || To be kind and clear | To be longer | To be rude`}),
wk('Yes or no questions','Start with the helping verb: Is, Do, Did, Can, Have.','red-question-mark',{m:[
 ()=>{const [w,o]=pick(who.slice(1)),v=pick(V);return q(`Make a question: ${w} ${v[o]} ${v[5]}.`,`${o?'Does':'Do'} ${low(w)} ${v[0]} ${v[5]}?`,[`${o?'Do':'Does'} ${low(w)} ${v[0]} ${v[5]}?`,`Is ${low(w)} ${v[0]} ${v[5]}?`],`Use ${o?'does':'do'}, then ${v[0]}.`)},
 ()=>{const [w]=pick(who.slice(1)),v=pick(V);return q(`Make a question: ${w} ${v[2]} ${v[5]}.`,`Did ${low(w)} ${v[0]} ${v[5]}?`,[`Did ${low(w)} ${v[2]} ${v[5]}?`,`Do ${low(w)} ${v[2]} ${v[5]}?`],`Did, then the plain verb: ${v[0]}.`)},
 fill([['___ you like football? Yes, I do.','Do','Are','Is'],['___ she from Dhankuta? Yes, she is.','Is','Does','Has'],['___ they finished lunch? Yes, they have.','Have','Did','Are'],['___ he swim? No, he can’t.','Can','Does','Is'],['___ it rain last night? Yes, it did.','Did','Was','Does'],['___ you be at home tomorrow? Yes, I will.','Will','Are','Do']])]}),
wk('A biography and a profile','A biography tells a real person’s life in order.','woman-scientist',{f:`
“Maya was born in Jumla in 1980. She became a doctor in 2006.” When was she born? |hospital| In 1980 | In 2006 | In 1960
“Maya was born in Jumla in 1980. She became a doctor in 2006.” How old was she when she became a doctor? |hospital| About 26 | About 16 | About 40
“After school she walked two hours to study.” What does this show? |footprints| She worked hard. | She was lazy. | She had a car.
“In 2010 she opened a free clinic in her village.” What did she open? |hospital| A clinic | A shop | A school
“She won an award, but she gave the money to the clinic.” What was she like? |trophy| Generous | Greedy | Careless
What comes first in a biography? || Birth and family | Awards | Old age
A person’s life written by someone else is a... || biography | recipe | brochure
A person’s life written by that same person is an... || autobiography | advert | essay
Which tense do we mostly use for a life in the past? || Past simple | Future | Present continuous
Which one belongs in a short profile? || Date of birth, job, hobbies | A shopping list | A bus ticket
“Occupation” in a profile means... || job | age | address
“Nationality” in a profile means... |flag-nepal| country you belong to | your school | your height
Which sentence is in the third person? || She studied in Pokhara. | I studied in Pokhara. | We studied in Pokhara.`}),
wk('Congratulations and good wishes','Say why you are happy for them.','party-popper',{f:`
Your friend won first prize. You say... |trophy| Congratulations! Well done! | I’m sorry to hear that. | Never mind.
Your friend’s grandmother is ill. You write... || I hope she gets well soon. | Congratulations! | Happy birthday!
Someone congratulates you. You say... || Thank you very much. | You too are wrong. | I don’t know.
Which line starts a message of congratulations? || Heartiest congratulations on your success! | I beg to state that | Once upon a time
Your cousin is going on a long trip. You say... |airplane| Have a safe journey! | Get well soon! | Good morning!
Your friend has a test tomorrow. You say... || Good luck! | Bad luck! | Good night, luck!
It is the first day of Baisakh. You say... || Happy New Year! | Happy birthday! | Get well soon!
Your friend lost the match. You say... |soccer-ball| Better luck next time. | Congratulations! | Hurrah, you lost!
“Heartiest” means... || very warm | very cold | very old
Congratulations ___ your new job! || on | at | of
A good message is... || short and warm | long and angry | full of sums
Which one ends the message well? || With best wishes, Rabin | Send money, Rabin | The end of Rabin
Which event gets a “Congratulations”? || A new baby | A lost bag | A broken leg`}),
wk('Requests and answers','Could you ...? Would you mind ...ing?','folded-hands',{f:`
Could you carry this bag, please? (say yes) |handbag| Certainly. | It is a bag. | I could yesterday.
Would you mind closing the door? (you will do it) |door| No, not at all. | Yes, I mind. | The door is mine.
Would you mind ___ the gate? || opening | open | opened
Could you ___ me the way to the bus park? || tell | tells | telling
Which one is a request? || Could you help me, please? | I helped you. | You are helpful.
Which one is an order? || Shut the gate! | Would you shut the gate? | Could you shut the gate?
You can’t help just now. You say... || I’m sorry, I’m busy now. | Go away. | Certainly, right now.
A visitor asks the way. You say... || Go straight and turn left. | I am left. | Way is a word.
Will you lend me your umbrella? (say yes) |umbrella| Sure. Here you are. | Yes, I rained. | It is blue.
After someone helps you, you say... || Thanks for your help. | You must help. | Help is over.
Thank you so much! || You’re welcome. | You are come. | Thank you no.
Excuse me, is this seat free? || Yes, please sit down. | It costs ten rupees. | I am free.
Lend and borrow: You ___ a book from the library. |books| borrow | lend | sell`}),
wk('Reading a poem: boats and rivers','Read it aloud. Listen for the rhyme.','sailboat',{f:`
“My paper boat goes round the bend, and will it ever reach the end?” What goes round the bend? |sailboat| The paper boat | The poet | A bird
“My paper boat goes round the bend, and will it ever reach the end?” Which word rhymes with bend? |sailboat| end | boat | round
“My paper boat goes round the bend, and will it ever reach the end?” What does the poet wonder? |sailboat| Where the boat will end up | Who made the river | What to eat
“Some other child, far, far away, may find it in the reeds one day.” Who may find the boat? || Another child | The poet’s teacher | A fish
“Some other child, far, far away, may find it in the reeds one day.” Which word rhymes with day? || away | reeds | child
“The river hums a quiet song.” Can a river really hum? |water-wave| No, the poet makes it sound alive | Yes, always | Only at night
A group of lines in a poem is a... || stanza | paragraph | chapter
The person who writes poems is a... || poet | pilot | painter
Which pair rhymes? || sand, land | sand, sea | boat, bend
Which pair rhymes? || stream, dream | stream, river | leaf, tree
“Dark brown is the water, golden is the sand.” What colour is the sand in this picture? || Golden | Black | Green
Giving a thing human actions is called... || personification | punctuation | subtraction
“As quick as a fish” is a... |fish| simile | question | command`}),
wk('Adjectives and comparing','than for two, the ...est for three or more, as ... as for equal.','balance-scale',{m:[
 ()=>{const [b,c,s]=pick([['high','higher','highest'],['cold','colder','coldest'],['busy','busier','busiest'],['thin','thinner','thinnest'],['good','better','best'],['bad','worse','worst'],['little','less','least'],['many','more','most'],['famous','more famous','most famous'],['dangerous','more dangerous','most dangerous'],['wise','wiser','wisest'],['noisy','noisier','noisiest']]),k=R(0,1);return q(k?`What goes with than? ${b}, ___ than`:`What goes with the? ${b}, the ___`,k?c:s,k?[b,s]:[b,c],`${b}, ${c}, ${s}`)},
 fill([['Rara is ___ than Phewa Lake.','bigger','big','biggest'],['Everest is the ___ peak in the world.','highest','higher','high'],['Hari is as ___ as his brother.','tall','taller','tallest'],['This is the ___ book I have ever read.','best','better','good'],['A train is ___ than a bus.','faster','fast','fastest'],['Gold is more ___ than iron.','expensive','expensiver','cheap'],['My bag is ___ than yours.','heavier','heavy','heaviest'],['Today is ___ than yesterday.','hotter','hot','hottest']])]}),
wk('A story: the beast and the garden','Who, where, what went wrong, how it ended.','rose',{f:`
“A trader picked one rose from a silent garden. A great beast roared, You are a thief!” Why was the beast angry? |rose| The trader took a rose. | The trader sang. | The garden was wet.
“A great beast roared, You are a thief!” How did the beast speak? || Loudly and angrily | Softly | Happily
“His youngest daughter said, I will go in your place.” What was she like? || Brave and loving | Selfish | Sleepy
“She was afraid at first. But the beast read her stories and asked before he sat.” How did the beast behave? || Politely | Rudely | Greedily
“She was afraid at first.” How did she feel later? || She began to trust him. | She never spoke. | She was angry all her life.
“When she cried for him, the beast became a young prince.” What changed the beast? |crown| Her love | A new coat | A storm
What does this story teach? || Do not judge by looks. | Never plant roses. | Always travel alone.
“Roared” means... |lion| shouted very loudly | whispered | laughed
The opposite of beauty is... || ugliness | kindness | bravery
Which one happened first? || The trader picked a rose. | The beast became a prince. | The daughter went to the beast.
Old stories told again and again are called... || fairy tales | news | bills
Which words often start a fairy tale? || Once upon a time | Dear Sir | Breaking news
The people and animals in a story are its... || characters | chapters | covers`}),
wk('Writing an application','Date, to whom, subject, reason, thanks, name.','memo',{f:`
Who do you write to for leave from school? |school| The headteacher | The shopkeeper | The bus driver
What does the subject line do? || Tells what the letter is about | Tells the weather | Gives your marks
Which subject line is right? || Application for sick leave | I am at home | Dear friend
Which opening is right for a headteacher? || Respected Sir or Madam, | Hey you, | My dear cousin,
“I have a fever, so I cannot come to school for two days.” What is the reason? |thermometer| A fever | A wedding | A match
“I have a fever, so I cannot come to school for two days.” How long is the leave? |calendar| Two days | Two weeks | One day
Which closing is right in an application? || Yours obediently, | Lots of hugs, | Bye bye,
Which one is formal? || I would be grateful for your help. | Hey, help me out! | Come on, help!
Which one is informal? || Hi Sita, how’s everything? | Respected Madam, | Yours faithfully,
Where does the date go? || At the top | In the middle of a line | On another sheet
What comes at the very end? || Your name | The subject | The date
Which one should you leave out of an application? || Jokes | The reason | Your class
“I request you ___ grant me leave.” || to | for | at`}),
wk('Festivals of Nepal: reading facts','Look for who, when, why and how.','diya-lamp',{f:`
“Tihar lasts five days. The crow is honoured first, then the dog.” How long is Tihar? |diya-lamp| Five days | Ten days | One day
“The crow is honoured first, then the dog.” Which one is honoured second? |dog| The dog | The crow | The cow
“In Chhath, people stand in water and offer fruit to the rising and setting sun.” Where do they stand? |sun| In water | On a roof | In a tree
“In Chhath, people stand in water and offer fruit to the sun.” What do they offer? |banana| Fruit | Coins | Books
“At Losar, families hang new prayer flags and share khapse.” What do they share? || Khapse | Sel roti | Pizza
“During Eid, people pray, give to the poor and visit friends.” Who do they give to? |crescent-moon| The poor | The king | The tourists
Which text gives true information? || A factual text | A fairy tale | A riddle
Which one is a fact? || Tihar has five days. | Tihar is the best festival. | Tihar is too short.
Which one is an opinion? || Holi is the most fun. | Holi comes in Phagun or Chaitra. | People throw colour at Holi.
“Celebrate” means... |party-popper| enjoy a special day | clean a road | forget
“Annual” means... |calendar| every year | every day | every hour
Festivals bring people ___ . || together | apart | asleep
People ___ kites at Dashain. |kite| fly | flies | flying`}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('Past simple and past continuous','was or were + ing for a long action. Past simple for the short one.','hourglass-done',{m:[
 ()=>{const [w,,b]=pick(who),v=pick(V);return q(`${w} ___ ${v[5]} at six yesterday evening.`,`${b} ${v[4]}`,[`${b==='was'?'were':'was'} ${v[4]}`,`is ${v[0]}`],`${w} ${b} ${v[4]}.`)},
 ()=>{const v=pick(V);return q(`What is the past form of ${v[0]}?`,v[2],[v[4],v[2]===v[0]+'ed'?v[1]:v[0]+'ed'],`${v[0]}, ${v[2]}, ${v[3]}`)},
 fill([['I was reading when the lights ___ out.','went','go','were going'],['While we ___, it began to rain.','were walking','walked us','walk'],['She was cooking when I ___.','arrived','arrive','arriving'],['The baby ___ when the phone rang.','was sleeping','sleep','were sleeping'],['They saw a deer while they ___ home.','were driving','was driving','drive'],['He fell when he ___ a tree.','was climbing','climbs','were climbing']])]}),
wk('The monkeys who fasted','A folk tale is often funny and wise at once.','monkey',{f:`
“The monkeys said, We will eat nothing today. But let us keep one banana each, just for tomorrow.” What did they keep? |banana| One banana each | A mango tree | Nothing
“We will eat nothing today.” Going without food on purpose is called... || fasting | feasting | faking
“Let us peel it now to save time tomorrow, said one.” Why did he want to peel it? |banana| To save time, he said | To sell it | To plant it
“Then they held the banana in their mouths, only to be ready.” What do you think happened? |monkey| They ate the bananas. | They fasted for a week. | They gave them away.
What does the story teach? || Keep away from what tempts you. | Bananas are bad. | Never save time.
Why is the story funny? || They fool themselves. | A monkey reads. | It rains bananas.
“Tempt” means... || make you want something | make you sleep | make you tall
Put in order. What came first? || They decided to fast. | They peeled the bananas. | They ate.
“Greedy” means wanting... || more than you need | less than you need | nothing
“The eldest monkey nodded.” He meant... || yes | no | run
Which word joins two ideas that are different? || but | and | so
Which word shows a result? || so | but | or
Folk tales were first passed on by... || telling | email | television`}),
wk('The history of computers','Dates and order words help you follow facts.','desktop-computer',{f:`
“The first computers filled whole rooms. Today one fits in a pocket.” How have computers changed? |mobile-phone| They got smaller. | They got heavier. | They vanished.
“The abacus was used for counting thousands of years ago.” What was the abacus for? |abacus| Counting | Cooking | Singing
“Charles Babbage planned a counting machine in the 1800s.” Who planned it? |gear| Charles Babbage | Thomas Edison | A pilot
“In 1971 Nepal rented its first computer for the census.” What was it for? |bar-chart| Counting people | Playing games | Printing money
“In 1971 Nepal rented its first computer.” Did Nepal buy it? || No, it rented it. | Yes, it bought it. | It made it.
Which word means “a machine that does a job”? |gear| device | habit | village
Which word shows the last step? || finally | first | then
“Since 1971” means... || from 1971 until now | before 1971 | in 1971 only
“Ago” is used with... || the past | the future | tomorrow
People ___ slide rules before calculators. || used | use | are using
What does “store” mean for a computer? |floppy-disk| keep information | buy food | break
Which one is input? |keyboard| Typing on a keyboard | Printing a page | Hearing a song
Which one is output? |printer| A printed page | A mouse click | A key press`}),
wk('Reading a play','The name shows who speaks. (Brackets) show what to do.','performing-arts',{f:`
“BINOD: (painting slowly) Such fun! Not everyone may do this.” What is Binod doing? || Painting | Eating | Sleeping
“BINOD: Such fun! Not everyone may do this. RAJU: Let me try!” Why does Raju want to try? || It sounds special. | He is paid. | He is told to.
“RAJU: Let me try! I will give you my apple.” What does Raju offer? |red-apple| His apple | His shoes | A brush
“(Binod sits in the shade and eats the apple.)” Who is painting now? |red-apple| Raju | Binod | Nobody
What was Binod’s trick? || He made hard work look like fun. | He hid the paint. | He ran away.
Words in brackets in a play tell actors... || what to do | what to buy | the price
The words the actors say are the... || dialogue | poster | index
Parts of a play are called acts and... || scenes | seeds | sums
Who writes a play? || A playwright | A plumber | A pilot
What clothes do actors wear? || Costumes | Customs | Curtains
Where do actors stand? || On the stage | In the ticket office | On the roof
“(whispers)” means speak... || very quietly | very loudly | very fast
Which mark comes after the speaker’s name? || : | ? | !`}),
wk('Articles: a, an, the','an before a vowel sound. the for the one we both know.','red-apple',{m:[
 ()=>{const [w,a]=pick([['umbrella','an'],['hour','an'],['university','a'],['engineer','an'],['European visitor','a'],['honest boy','an'],['one-rupee coin','a'],['uniform','a'],['egg','an'],['yak','a'],['old temple','an'],['useful tool','a']]);return q(`___ ${w}`,a,[a==='a'?'an':'a','some'],`Say it aloud: ${a} ${w}.`)},
 fill([['___ sun rises in the east.','The','A','An'],['She plays ___ madal well.','the','a','an'],['We saw a dog. ___ dog was lame.','The','A','An'],['He is ___ tallest boy in class.','the','a','an'],['I have ___ idea!','an','a','the'],['___ Koshi is a big river.','The','A','An'],['My father is ___ farmer.','a','an','the'],['An apple ___ day is good for you.','a','the','an'],['They live near ___ Himalayas.','the','a','an']])]}),
wk('People and the environment','Use because for a reason, so for a result.','evergreen-tree',{f:`
“When hills lose their trees, rain washes the soil away.” What holds the soil? |deciduous-tree| Trees | Rain | Stones only
“When hills lose their trees, rain washes the soil away.” What is the cause? || Losing trees | Too many birds | Snow
“Plastic in the river blocks the drains, and the street floods.” Why does the street flood? |water-wave| Plastic blocks the drains. | Fish drink the water. | The street is new.
“If every family plants two trees, a village can grow a forest.” What should each family do? |seedling| Plant two trees | Cut two trees | Sell two trees
We must save water ___ it is precious. |droplet| because | but | or
The air was dirty, ___ we wore masks. || so | because | although
___ it was raining, we planted trees. |cloud-with-rain| Although | So | Because of
“Pollution” means... || harmful dirt in air, water or land | clean air | a kind of plant
“Endangered” animals are... |tiger| close to dying out | very common | very loud
“Protect” means... || keep safe | throw away | paint
The opposite of “waste” is... || save | spend | spill
An essay begins with an... || introduction | ending | advert
The last part of an essay is the... || conclusion | introduction | title`}),
wk('The weather forecast','will and may tell us about tomorrow.','sun-behind-cloud',{f:`
“Tomorrow will be cloudy in the hills with light rain in the east.” Where will it rain? |cloud-with-rain| In the east | In the west | Nowhere
“Pokhara: high 24°C, low 13°C.” What is the coldest it will be? |thermometer| 13°C | 24°C | 11°C
“Pokhara: high 24°C, low 13°C.” What is the difference? |thermometer| 11 degrees | 37 degrees | 9 degrees
“Fishermen should stay off the river.” Why might the forecast say this? |water-wave| A storm is coming. | Fish are asleep. | It is a holiday.
“Snow may fall above 3000 metres.” Is the snow certain? |snowflake| No, it may fall. | Yes, for sure. | It fell already.
Forecast means... || what is likely to come | what happened | a kind of cloud
Which one is about the future? || It will be sunny. | It was sunny. | It is sunny.
It ___ be foggy in the Terai tomorrow. |fog| will | was | did
Take an umbrella. It ___ rain. |umbrella| might | must not | did
It is ___ . Hold your hat! |wind-face| windy | wind | winds
Which weather is best for drying clothes? |sun| Sunny | Rainy | Foggy
Thunder and ___ came together. |cloud-with-lightning| lightning | lighting | lighten
“Temperature” tells how... |thermometer| hot or cold it is | tall it is | old it is`}),
wk('Then and now: used to','used to + plain verb: He used to walk to school.','house',{m:[
 ()=>{const [w]=pick(who),v=pick(V);return q(`${w} ___ ${v[5]}, but not any more.`,`used to ${v[0]}`,[`use to ${v[2]}`,`used to ${v[4]}`],`used to, then the plain verb: ${v[0]}.`)}],f:`
“There used to be one tap for the whole village. Now each house has one.” How many taps were there before? |potable-water| One | None | One in each house
“Children used to walk two hours to school. The new school is ten minutes away.” What got better? |school| The school is nearer. | The walk is longer. | There is no school.
“The village has a road now, but the old songs are heard less.” What is being lost? |musical-notes| Old songs | The road | The village
“The village has a road now, but the old songs are heard less.” What is the good news? |motorway| There is a road. | Songs are loud. | People left.
She ___ to be shy. Now she talks a lot. || used | use | uses
Did you ___ to live in Ilam? || use | used | using
“These days” means... || now | long ago | next year
“In the past” means... || before now | tomorrow | this minute
Which sentence is about now? || We have electricity. | We used oil lamps. | We had no road.`}),
wk('Letters and diaries','A diary is for yourself. A letter is for someone else.','notebook',{f:`
“Dear Diary, today we hid from the storm in a cave.” Who is the writer talking to? |notebook| Her diary | Her teacher | A shop
“Dear Diary, today we hid from the storm in a cave.” Why did they go into the cave? |cloud-with-lightning| Because of a storm | To sleep all year | To find gold
“I was scared, but I kept my little brother laughing.” What was the writer like? || Brave and caring | Mean | Lazy
What do you write first on a diary page? |calendar| The date | The price | Your address
Which words are often used in a diary? || I, me, my | He, him, his only | Sir, Madam
Which tense is most common in a diary about today? || Past simple | Future | Commands
Which one ends a letter to a friend? || Your loving friend, | Yours obediently, | The End
What does P.S. add to a letter? || Something extra after the end | The date | The stamp
Where does the receiver’s address go? |envelope| On the envelope | In the diary | Under your name
A letter to a pen friend is usually... || friendly | formal | a list of prices
“I look forward to ___ from you.” || hearing | hear | heard
“How ___ you? I am fine.” || are | is | am
Why do diaries from history matter? || They show real daily life. | They are heavy. | They have maps.`}),
wk('Describing a place','Use your senses: what can you see, hear and smell?','national-park',{f:`
“The lake lay still, as blue as the sky, with pines all round.” What was the lake like? |evergreen-tree| Calm and blue | Muddy | Noisy
“The lake lay still, as blue as the sky, with pines all round.” What grew around it? |evergreen-tree| Pine trees | Rice | Bananas
“It takes three days on foot, but no one is sorry they came.” What does this tell us? |hiking-boot| It is far but worth it. | It is boring. | It is near.
“Cold air bit our noses.” What does it mean? |nose| It was very cold. | A dog bit us. | It smelled nice.
Rara Lake is in which district? || Mugu | Jhapa | Kaski
Which word describes a place? || peaceful | quickly | because
Which phrase uses hearing? || the splash of water | the green hills | the sweet smell
Which phrase uses smell? || the scent of pine | the tall peak | the cold wind
The house stands ___ the river. || beside | between | among
The village lies ___ two hills. |mountain| between | among | onto
Birds flew ___ our heads. |bird| over | under | into
Which adjective order is right? || a small old wooden house | a wooden old small house | an old wooden small house
A descriptive text helps you... || picture the place | do a sum | mend a tap`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('A menu: would like, some, any','some in “yes” sentences. any with not and in questions.','fork-and-knife-with-plate',{f:`
Menu: tea Rs. 25, momo Rs. 150, lassi Rs. 90. What do momo and lassi cost? |dumpling| Rs. 240 | Rs. 175 | Rs. 115
Menu: tea Rs. 25, momo Rs. 150, lassi Rs. 90. Which one is the cheapest? |hot-beverage| Tea | Momo | Lassi
What would you like, sir? |fork-and-knife-with-plate| I’d like a plate of momo. | I like would momo. | I am momo.
Would you like ___ more rice? |cooked-rice| some | any | many
There isn’t ___ milk left. |glass-of-milk| any | some | many
How ___ sugar do you want? || much | many | any
How ___ eggs do we need? |egg| many | much | any
A ___ of tea, please. |hot-beverage| cup | plate | slice
A ___ of bread, please. |bread| slice | glass | bowl
The waiter brings the... |receipt| bill | bull | bell
Could we have the menu, please? || Yes, here you are. | It is a menu. | I ate it.
Which one can we count? |red-apple| apples | water | rice
Which one can we not count? |salt| salt | eggs | spoons`}),
wk('Rules and signs: must, should','must is a rule. should is advice. mustn’t is not allowed.','no-entry',{m:[fill([['You ___ feed the animals. It is not allowed.','mustn’t','must','should'],['You ___ wear a helmet on a motorbike. It is the law.','must','mustn’t','needn’t'],['You look ill. You ___ see a doctor.','should','mustn’t','shouldn’t'],['You ___ touch the old statues.','mustn’t','must','should'],['It is Saturday. We ___ go to school.','don’t have to','must','have to'],['You ___ eat so many sweets.','shouldn’t','must','should'],['Visitors ___ buy a ticket first.','must','mustn’t','shouldn’t']])],f:`
“Zoo: open 10 am to 5 pm. Closed on Mondays.” Can you go on Monday? |tiger| No | Yes, at 10 am | Yes, at 5 pm
“Zoo: open 10 am to 5 pm.” For how many hours is it open? |tiger| Seven | Five | Ten
“Do not lean over the fence.” Why is this a rule? |tiger| You could fall in. | The fence is new. | To save paint.
“No flash photography.” What must you not use? |camera| A flash | Your eyes | A ticket
A small folded paper that tells about a place is a... |ticket| brochure | novel | dictionary
“Silence please.” Where might you see this? |books| In a library | At a match | In a market
“Keep off the grass.” It means... |seedling| Do not walk on the grass. | Cut the grass. | Grow grass.`}),
wk('Mobile phones: for and against','Give both sides before you decide.','mobile-phone',{f:`
“A phone can call a doctor at midnight.” Is this for or against phones? |mobile-phone| For | Against | Neither
“Some children look at screens until midnight and sleep in class.” Is this for or against? |mobile-phone| Against | For | Neither
Which phrase starts the other side? || On the other hand | For example | Once upon a time
Which phrase gives an example? || For instance | However | At last
Which word means “but” in an essay? || However | Therefore | Also
Which phrase gives your own view? || In my opinion | In the kitchen | At noon
“Abuse” of a phone means... || using it badly | charging it | buying it
You get a message: “You won! Send your password.” You... |warning| delete it and tell an adult | send it | share it
When should a phone be off? |school| In class | At a bus stop | In a park
An advantage is a... || good point | bad point | phone number
A disadvantage is a... || bad point | good point | prize
The first mobile phones were... || big and heavy | tiny | free
We should use phones ___ . || carefully | careful | care`}),
wk('Reported speech','He said, “I am tired.” He said that he was tired.','speech-balloon',{m:[
 ()=>{const [n,p]=pick([['Ravi','he'],['Mina','she'],['Karma','he'],['Asha','she']]),[a,b,x]=pick([['am hungry','was hungry','am hungry'],['like tea','liked tea','like tea'],['live in Butwal','lived in Butwal','live in Butwal'],['am reading','was reading','is reading'],['can swim','could swim','can swims'],['will come','would come','will came'],['have a goat','had a goat','have a goat'],['am tired','was tired','were tired']]);return q(`${n} said, “I ${a}.” Report it.`,`${n} said that ${p} ${b}.`,[`${n} said that I ${b}.`,`${n} said that ${p} ${x}.`],`I becomes ${p}. Go one step back in time: ${b}.`)}],f:`
Which word often follows “said” in reported speech? || that | what | who
Which marks show the exact words? || “ ” | ( ) | ...
“Sit down,” the teacher said. Report it. || The teacher told us to sit down. | The teacher said sit us. | The teacher told us sat.
“Do you like it?” she asked. Report it. || She asked if I liked it. | She asked do I like it. | She said I like it.
In reported speech, “today” often becomes... || that day | tomorrow | today now
In reported speech, “here” often becomes... || there | where | near`}),
wk('Two stories of kindness','Look for the turning point. How would you feel?','crown',{f:`
“A cook spilt hot soup on the king. The hall went silent.” Why did the hall go silent? |crown| People feared the king’s anger. | They were asleep. | The soup was cold.
“The cook bowed and said, Great people swallow their anger.” What did he ask for, in a clever way? || Forgiveness | More soup | A horse
“The king smiled. My anger is gone, he said. And you are free.” What did the king do? || He forgave the cook. | He punished the cook. | He left the hall.
“The king smiled.” How had his feelings changed? || From anger to calm | From calm to anger | They had not.
What is the message? || Forgiving is a strength. | Never eat soup. | Kings are always angry.
“Forgive” means... || stop being angry with someone | give twice | forget your name
“A fire came near. The baby quail could not fly, and its legs were weak.” Why was it in danger? |fire| It could not move away. | It was too fast. | It liked fire.
“The baby quail spoke gently to the fire.” Can this really happen? |fire| No, it is a story. | Yes, every day. | Only in summer.
“The fire turned back.” What does the story want us to learn? || Truth and calm are powerful. | Fire is a friend. | Birds are rude.
“Can I see another’s tears and not feel sorrow too?” What does the poet feel? |crying-face| Pity for others | Hunger | Pride
“Can I see another’s tears and not feel sorrow too?” The poet thinks we should... |crying-face| share others’ sadness | laugh | look away
“Sorrow” means... || sadness | joy | noise
The noun from “kind” is... || kindness | kindly | kinder`}),
wk('Price lists and advertisements','Read the small print before you buy.','shopping-bags',{m:[
 ()=>{const p=R(4,20)*10,o=pick([10,20,50]),s=p-p*o/100;return q(`A cap was Rs. ${p}. The advert says ${o}% off. What is the new price?`,`Rs. ${s}`,[`Rs. ${s+10}`,`Rs. ${p+o}`],`${o}% of ${p} is ${p*o/100}. ${p} − ${p*o/100} = ${s}`,'billed-cap')}],f:`
“Buy two, get one free!” You pay for two. How many do you take home? |shopping-bags| Three | Two | One
“Sale ends Friday.” It is Saturday. Can you get the sale price? |calendar| No | Yes | Only on Sunday
“Lost: a brown dog with a white tail. Phone 98…” What is lost? |dog| A dog | A tail | A phone
“Wanted: a cook with three years’ experience.” Who should apply? |cooking| Someone who has cooked for years | A baby | A driver
What is an advertisement for? || To make you want something | To teach sums | To tell a secret
“The best tea in the world!” This is... |teacup-without-handle| an opinion | a proved fact | a date
How ___ does this bag cost? |handbag| much | many | long
How much ___ these shoes? |running-shoe| are | is | am
That is too expensive. The opposite is... || cheap | clean | chief
“Discount” means... || money off | money lost | extra tax
“Second-hand” means... || used before | brand new | with two hands
Where do you see small adverts? |newspaper| In a newspaper | In a dictionary | On a coin`}),
wk('Conditionals: if','If + present, will + verb.','puzzle-piece',{m:[
 match([['If it rains,','we will stay in.'],['If you heat ice,','it melts.'],['If you study hard,','you will pass.'],['If we miss the bus,','we will be late.'],['If you eat too much,','your stomach will ache.'],['If plants get no water,','they die.'],['If you tell the truth,','people will trust you.'],['If the light is red,','cars must stop.']],a=>`Finish it: ${a} ...`,a=>`${a[0]} ${a[1]}`),
 fill([['If she ___ early, she will catch the bus.','leaves','will leave','left will'],['If you call me, I ___ help you.','will','did','was'],['We will be cold ___ we forget our coats.','if','but','so'],['If they ___ practise, they will lose.','don’t','won’t','didn’t to'],['___ you hurry, you will miss it.','Unless','If','Because'],['What will you do if it ___?','snows','will snow','snowing']])]}),
wk('Musicians, dances and passive voice','The song was sung by Mina. (was + past participle)','musical-notes',{m:[
 ()=>{const v=pick(V.filter(v=>/^(a|the|some) /.test(v[5])&&v[0]!=='win')),n=pick(['Mina','Karma','Rajan']),o=v[5][0].toUpperCase()+v[5].slice(1);return q(`${n} ${v[2]} ${v[5]}. Say it the other way.`,`${o} was ${v[3]} by ${n}.`,[`${o} ${v[2]} ${n}.`,`${o} was ${v[4]} by ${n}.`],`was + ${v[3]} + by ${n}`)}],f:`
“Four old animals sang at a window in Ilam, and the thieves ran away.” Why did the thieves run? |donkey| The noise frightened them. | They loved the song. | They were late.
“No one wanted the old donkey, so he set off to be a musician.” How did he feel about his life? |donkey| He still had hope. | He gave up. | He was rich.
“In Sakela the dancers copy birds, planting and weaving.” What do they copy? |bird| Birds and daily work | Aeroplanes | Football
“In Sakela the dancers move in a circle to the dhol and jhyamta.” What do they dance to? |drum| Drums and cymbals | A piano | A radio
Sakela is danced by which people? || Rai | Tharu | Thakali
“I shot an arrow into the air. I found it later in an oak.” Where was the arrow? |bow-and-arrow| In an oak tree | In a lake | In a shop
“And the song I found in the heart of a friend.” What does it mean? |red-heart| A friend remembered the song. | A friend was ill. | The song was lost.`}),
wk('News and charts','A headline is short. The first lines tell who, what, where, when.','newspaper',{f:`
“SCHOOL GIRL WINS FOURTH GOLD. Kathmandu, Monday: A 13-year-old swimmer won her fourth gold medal.” What did she win? |sports-medal| A gold medal | A school | A bus
“A 13-year-old swimmer won her fourth gold medal.” How many golds had she before? |sports-medal| Three | Four | One
“A 13-year-old swimmer won her fourth gold medal on Monday.” When did it happen? |calendar| On Monday | On Friday | Last year
The big title of a news story is the... |newspaper| headline | footnote | recipe
Who writes news stories? |newspaper| A reporter | A tailor | A farmer
Which question does “Kathmandu” answer? |world-map| Where? | Who? | Why?
Which question does “because of rain” answer? |cloud-with-rain| Why? | Who? | Where?
Chart: phones 60, computers 25, radios 15. Which one do most people use? |bar-chart| Phones | Computers | Radios
Chart: phones 60, computers 25, radios 15. How many more phones than computers? |bar-chart| 35 | 85 | 45
Chart: sales went from 20 to 50. Sales... |chart-increasing| rose | fell | stayed the same
Chart: sales went from 70 to 30. Sales... |chart-decreasing| fell | rose | doubled
“Expenditure” means money... |money-with-wings| spent | found | saved
News should be... || true and checked | made up | secret`}),
wk('Question tags and the year in review','Positive sentence, negative tag: It is hot, isn’t it?','speech-balloon',{m:[
 fill([['It is cold today, ___?','isn’t it','is it','doesn’t it'],['You like momo, ___?','don’t you','do you','aren’t you'],['She can’t drive, ___?','can she','can’t she','does she'],['They went home, ___?','didn’t they','did they','weren’t they'],['He lives in Dang, ___?','doesn’t he','does he','isn’t he'],['We aren’t late, ___?','are we','aren’t we','do we'],['You have seen it, ___?','haven’t you','have you','didn’t you'],['Maya will come, ___?','won’t she','will she','doesn’t she'],['It wasn’t easy, ___?','was it','wasn’t it','did it']]),
 match([['a doctor','works in a hospital'],['a palm reader','says they can see your future'],['a potter','makes clay pots'],['a pilot','flies planes'],['a carpenter','makes things from wood'],['a journalist','writes news']],a=>`What does ${a} do?`,a=>`${a[0]}: ${a[1]}`)],f:`
“The palm reader said, You will cross water. The boy laughed: My school is over the bridge!” Why did the boy laugh? || He crosses water every day. | He was afraid. | He cannot swim.
“He told everyone the same fortune for ten rupees.” What does this show? || He was guessing. | He was a doctor. | He was poor at sums.
Which one is right? || Neither of them is here. | Neither of them are be here. | Neither of they is here.`})
];
}
