/* NEPAL CLASS 7 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the nineteen units of Nepal's Class 7 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(107,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

const cap = s => s[0].toUpperCase()+s.slice(1);

COURSE[107].english = [
/* ---- first term ---- */
wk('A job interview','Greet, sit when asked, answer clearly, thank them.','briefcase',{f:`
“Tell us about yourself.” Which is the best answer? |briefcase| I am Rina. I have taught for three years. | I don’t know. | Tell me about you.
“Why do you want this job?” Which is the best answer? || I enjoy working with children. | Because I must. | I have no idea.
“What are your strengths?” They ask about... || what you do well | how much you can lift | your height
“Do you have any experience?” Experience means... || work you have done before | your exam roll number | a holiday
What do you take to an interview? || Certificates and a CV | A football | Your pets
What is a CV? || A short list of your study and work | A kind of bus | A sweet
The person who asks the questions is the... || interviewer | interviewee | passer-by
The person who answers the questions is the... || interviewee | interviewer | editor
“When can you start?” Which answer fits? || From next Sunday. | At the bus stop. | By walking.
“Do you have any questions for us?” Which is good to ask? || What are the working hours? | Is it over yet? | Why are you old?
How should you leave the room? |handshake| Thank them politely | Run out | Say nothing
“Vacancy” means... || a free job to fill | an empty stomach | a long rest
“Salary” means... |money-bag| money paid for work | a green salad | a train ticket
Choose the correct one. || I have worked here since 2078. | I am work here since 2078. | I working here since 2078.`}),
wk('Announcements and notices','Who, what, where, when. Keep it short.','megaphone',{f:`
“The sports meet begins at 10 a.m. on Friday in the school ground.” Where is it? |megaphone| In the school ground | In the hall | At the river
“The sports meet begins at 10 a.m. on Friday in the school ground.” When is it? |megaphone| Friday morning | Friday night | Sunday morning
“Flight 201 to Bhadrapur is delayed by two hours.” What does delayed mean? |airplane| It will leave late | It has landed | It is cancelled
“Flight 304 has been cancelled due to fog.” Why was it cancelled? |fog| Because of fog | Because of music | Because of lunch
“Passengers are requested to proceed to gate 3.” Proceed means... |airplane| go forward | go to sleep | go home
“Attention, please!” comes at the... || start of an announcement | end of a story | middle of a sum
“A black umbrella was found in the library.” The owner should... |umbrella| ask at the library | buy a library | write a poem
A written announcement on a board is a... || notice | novel | nephew
What must every notice have? || A date and a name | A poem | A price
Which line fits a school notice? || Students, please note: no school tomorrow. | Hey you, no school! | Once there was a school.
“Venue” means... || the place of an event | the food | the winner
“Postponed until Monday” means... |calendar| moved to a later day | ended for ever | done already
How should you read an announcement aloud? || Slowly and clearly | Very fast | In a whisper`}),
wk('The small bird’s wisdom','A small voice can carry a big idea.','bird',{f:`
“A hunter caught a small bird. ‘Free me,’ it said, ‘and I will give you three rules.’” What did the bird offer? |bird| Three rules | Three eggs | Gold coins
“Rule one: do not believe everything you hear.” What does it teach? || Think before you trust | Never listen | Always shout
“Rule two: do not cry over what is gone.” What does it teach? || Let the past go | Cry each day | Lose things
“Rule three: do not reach for what you cannot get.” What does it teach? || Know your limits | Climb every wall | Stop trying at all
“From a high branch the bird called, ‘I have a pearl as big as a pot inside me!’ The hunter wept.” Which rule did the hunter forget first? |bird| Do not believe everything | Do not reach too high | Do not sing
Why could the pearl story not be true? |bird| The bird was smaller than a pot | Pearls are green | Birds hate pots
“The hunter climbed after it and fell.” Which rule did the hunter break then? || Do not reach for what you cannot get | Do not eat late | Do not hear
Who was wiser in the story? |bird| The bird | The hunter | The branch
A short story with a lesson, often with animals, is a... || fable | receipt | timetable
“Wept” is the past of... || weep | wipe | wait
“Wisdom” is the noun from... || wise | wide | wish
The opposite of “free” (verb) is... || catch | open | fly
Which word means “to say you are sorry for something you did”? || regret | forget | respect`}),
wk('Asking to leave, offering and inviting','May I ...? Shall I ...? Would you like to ...?','waving-hand',{f:`
You want to leave the dinner table. You say... || May I leave the table, please? | I leave. | Table, go!
Your friend carries a heavy box. You offer... |package| Shall I help you? | You must help me. | What a box!
You invite a friend to tea. You say... |teacup-without-handle| Would you like to come for tea? | You come for tea now. | Tea likes you.
Say yes to “Would you like to join us?” || I’d love to, thank you. | I join yesterday. | No joining.
Say no kindly to an invitation. || I’d love to, but I have a test. | No. | I hate it.
“Could you hold this for me?” Which reply is helpful? || Certainly. | I could. | Hold is a verb.
Which is the most formal? || Would you mind waiting a moment? | Wait! | Hang on.
Would you mind ___ the door? || closing | close | closed
Shall we ___ a break? || take | took | taking
“I’d rather stay at home.” What does the speaker want? |house| To stay at home | To go out | To sell the home
Which one gives permission? || Yes, you may go now. | No, wait here. | Where are you going?
Which one suggests something? || Let’s play carrom. | I played carrom. | Carrom is round.
How about ___ to the museum? || going | go | went`}),
wk('Kisa Gotami and the mustard seed','Loss comes to every home.','seedling',{f:`
“Kisa Gotami’s little son died. She carried him from door to door, asking for medicine.” How did she feel? || Full of grief | Full of joy | Bored
“The Buddha said, ‘Bring me a mustard seed from a house where no one has died.’” What did she have to bring? |seedling| A mustard seed | A gold ring | A pot of milk
“Bring it from a house where no one has died.” Why was this hard? |house| Every family had lost someone | No one had mustard | All doors were locked
“By evening she had visited every house and had no seed.” What did she understand? || Death comes to all | Seeds are dear | Doors are heavy
“She was not alone in her sorrow.” Sorrow means... || sadness | speed | silver
Why did the Buddha not just tell her? || She learned it better herself | He was angry | He had no time
Which word best describes the Buddha here? || Gentle | Cruel | Careless
Where was the Buddha born? |flag-nepal| Lumbini | Patan | Ilam
“Compassion” means... || caring about others’ pain | a map tool | hunger
The noun from “die” is... || death | dead | dying
The noun from “lose” is... || loss | lost | loose
What can we say to someone who is grieving? || I am so sorry for your loss. | Cheer up at once! | Congratulations!
“From door to door” means... || to each house in turn | through one door | behind the door`}),
wk('A letter to the editor','Say the problem, its effect, and what should be done.','newspaper',{f:`
Why do people write to the editor? |newspaper| To share a public problem | To order food | To buy a ticket
Which greeting is correct? || Dear Editor, | Hi buddy, | My dearest mum,
“Through your newspaper I would like to draw attention to the broken road.” What is the letter about? |motorway| A broken road | A lost cat | A new song
“Dust has made many children ill.” This sentence shows the... || effect | date | greeting
“The office should cover the road soon.” This sentence gives a... || suggestion | story | joke
Which closing is formal? || Yours faithfully, | Lots of love, | See ya,
Where does the subject line go? || Before the main letter | After your name | On the stamp
Which sentence is polite and clear? || I request the ward to act soon. | You are all useless. | Do it or else.
“Concerned authorities” means... || the people in charge | worried shopkeepers | famous actors
Which topic suits this kind of letter? || Stray dogs near the school | My favourite sock | My sister’s secret
Which word joins cause and effect? || therefore | although | unless
How many main ideas should one letter have? || One | Ten | Fifty
“Draw attention to” means... || make people notice | paint a picture | pull a rope`}),
wk('Emails and festivals','To, subject, greeting, message, closing.','e-mail',{f:`
What goes in the “To” box? |e-mail| The reader’s email address | Your age | The weather
What is a good subject line for a trip email? |e-mail| Plan for Saturday’s hike | Hello | Aaaaa
“Cc” sends a... |e-mail| copy to someone else | card in a box | call to the class
A file sent with an email is an... |paperclip| attachment | envelope | advert
Which email greeting suits a teacher? || Dear Ms. Rai, | Yo! | Hey dude,
“P.S.” comes at the... || very end | very start | middle
WRITING ALL IN CAPITALS looks like... || shouting | singing | sleeping
You get an email from a stranger: “Click to win a car!” You... |warning| delete it and tell an adult | click quickly | send your password
“Tihar is the festival of lights. On one day we honour dogs.” Which animal is honoured? |dog| The dog | The fish | The hen
“At Chhath people offer prayers to the sun beside a river.” Where do they pray? |sun| Beside a river | In a cave | In a bus
“During Lhosar the Tamang and Sherpa people welcome the new year.” What is Lhosar? || A new year festival | A mountain | A kind of tea
Which verb fits? We ___ Eid with our neighbours. || celebrate | celebration | celebrating
Which one is spelt correctly? || celebration | celebrasion | selebration`}),
wk('A puzzle story: the three merchants','Look for clues. Then reason step by step.','camel',{f:`
“Three merchants lost a camel. A stranger asked, ‘Was it blind in one eye and lame in one foot?’” Why were they surprised? |camel| The stranger knew too much | The camel spoke | It was night
“‘It ate grass on one side of the path only.’” What did this show? |camel| It was blind in one eye | It was full | It was young
“‘One footprint was fainter than the rest.’” What did this show? |footprints| It was lame | It could fly | It was a horse
“‘Ants carried grain on one side and flies sat on honey on the other.’” What did the camel carry? |honey-pot| Grain and honey | Salt and silk | Books
“The merchants took the stranger to the judge as a thief.” They did it because they... || had no proof but were suspicious | saw the theft | liked the judge
“The judge laughed and let the stranger go.” Why? |balance-scale| The stranger had only used clues | The judge was the thief | Camels are cheap
What made the stranger clever? || Looking carefully | Running fast | Speaking loudly
“Merchant” means... || a trader | a soldier | a sailor
“Lame” means... || not able to walk well | very fast | very fat
A fact that helps solve a puzzle is a... || clue | glue | club
“Suspicious” means... || feeling that something is wrong | feeling sleepy | very sweet
A is older than B. B is older than C. Who is the youngest? || C | A | B
Asha sits left of Binod. Binod sits left of Chandra. Who is in the middle? || Binod | Asha | Chandra`}),
wk('Food habits: much, many, few, little','many and few: things you count. much and little: things you do not.','bento-box',{m:[
 ()=>{const C=['eggs','apples','plates','oranges','biscuits','onions'],U=['rice','milk','sugar','oil','salt','water'],b=R(0,1),w=pick(b?C:U);return q(`How ___ ${w} do we need?`,b?'many':'much',[b?'much':'many','few'],b?`We can count ${w}: how many.`:`We do not count ${w}: how much.`)},
 ()=>{const C=['mangoes','eggs','spoons','potatoes'],U=['milk','butter','tea','flour'],b=R(0,1),w=pick(b?C:U);return q(`There ${b?'are':'is'} only ___ ${w} left.`,b?'a few':'a little',[b?'a little':'a few','many of'],b?`Count nouns take a few.`:`Mass nouns take a little.`)}],f:`
A ___ of bread || loaf | piece of cake | bottle
A ___ of tea |teacup-without-handle| cup | slice | bunch
A ___ of bananas |banana| bunch | glass | loaf
A ___ of cheese |cheese-wedge| slice | cup | bunch
“In Mustang people eat dhido and drink butter tea.” What do they drink? || Butter tea | Cola | Orange juice
“Too ___ salt is bad for you.” || much | many | few
“There were too ___ people in the hall.” || many | much | little
“Hardly any sugar” means... || almost none | a lot | exactly one kilo
A person who eats no meat is a... || vegetarian | vet | veteran`}),
wk('My holiday plan: going to and will','going to: already planned. will: decided now, or a promise.','calendar',{m:[
 ()=>{const [w,o]=pick(who.slice(1)),v=pick(V),b=o?'is':'are';return q(`${w} ___ ${v[0]} ${v[5]} next week. (plan)`,`${b} going to`,[`${b==='is'?'are':'is'} going to`,`${b} go to`],`${w} ${b} going to ${v[0]} ${v[5]}.`)},
 ()=>{const [w,o]=pick(who.slice(1).filter(x=>x[0].length<8)),v=pick(V),b=o?'is':'are';return q(`Which one is negative?`,`${w} ${b} not going to ${v[0]} ${v[5]}.`,[`${w} ${b} going to ${v[0]} ${v[5]}.`,`${cap(b)} ${low(w)} going to ${v[0]} ${v[5]}?`],'Put not after am, is or are.')},
 fill([['The phone is ringing. I ___ answer it.','will','am going','was'],['Look at those clouds! It ___ rain.','is going to','will to','rained'],['I promise I ___ tell anyone.','won’t','don’t','am not'],['We ___ visiting Rara next month. The tickets are booked.','are','will','do'],['The bus ___ at 7 a.m. every day.','leaves','is leave','leaving'],['I think Nepal ___ win the match.','will','going to','is']])],f:`
“We are going to trek to Ghandruk for four days.” How long is the trek? |mountain| Four days | Four weeks | One day
“First we will take a bus, then we will walk.” What comes second? |footprints| Walking | The bus | Sleeping
Where are you going to stay? || In a homestay. | For two days. | By bus.
How are you going to get there? |bus| By bus. | On Monday. | With joy.
Which list helps you plan a trip? || A packing list | A guest list for a wedding | A word list`}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('The circus elephant: now and always','Present simple for habits. Present continuous for now.','elephant',{m:[
 ()=>{const [w,o]=pick(who.slice(1)),v=pick(V),b=o?'is':'are',n=R(0,1);return q(`${w} ___ ${v[5]} ${n?'right now':'every week'}.`,n?`${b} ${v[4]}`:v[o?1:0],[n?v[o?1:0]:`${b} ${v[4]}`,n?`${b} ${v[0]}`:v[o?0:1]],n?'Right now: use is or are with -ing.':`Every week: ${w} ${v[o?1:0]}.`)}],f:`
“The old elephant bows, turns and stands on a drum. Its eyes look far away.” How does it probably feel? |elephant| Sad | Excited | Angry
“It remembers the forest and the cool river.” What does the elephant miss? |elephant| Its home | The drum | The crowd
“The crowd claps, but the chain is heavy.” What does the chain show? |chains| It is not free | It is rich | It is asleep
What is the main idea of these lines? |elephant| Animals belong in the wild | Drums are fun | Rivers are cold
Today many countries ___ wild animals in circuses. || ban | bans | banning
Which verb is almost never used with -ing? || know | run | write
I ___ this story. (now, my feeling) || like | am liking | liking
“Trainer” is a person who... || teaches animals or people | drives trains | sells tickets
Which word sounds like “tale”? || tail | tell | tall`}),
wk('Fast food: joining ideas','although, because, so, but, however.','hamburger',{m:[fill([['___ chips are tasty, they are not healthy.','Although','Because','So'],['Momo is filling, ___ too much is bad.','but','so','because'],['He ate too fast, ___ he felt ill.','so','although','but'],['She drinks water ___ it is good for her.','because','although','but'],['Fast food is quick. ___, it has a lot of salt.','However','Because','So that'],['Eat fruit ___ of sweets.','instead','because','although'],['We cooked at home ___ save money.','in order to','because','although'],['___ the rain, the shop was full.','Despite','Although','Because'],['You can have ___ soup or salad.','either','neither','both'],['He likes ___ tea nor coffee.','neither','either','both']])],f:`
“Fast food is cheap and quick.” This is a point... |hamburger| for fast food | against fast food | about cars
“It has a lot of fat, salt and sugar.” This is a point... |french-fries| against fast food | for fast food | about sport
“Junk food” is food that... || fills you but feeds you poorly | is old iron | grows on trees
Which phrase gives your opinion? || In my opinion, | On Monday, | Once upon a time,
Which one is a fact? || Cola contains sugar. | Cola is the best. | Everyone should love cola.
Which one is an opinion? || Home food tastes better. | Rice is a grain. | Milk has calcium.`}),
wk('The pen is mightier than the sword','A proverb says a big idea in a few words.','fountain-pen',{m:[match([['The pen is mightier than the sword','words can do more than force'],['Actions speak louder than words','what you do matters more'],['Many hands make light work','sharing a job makes it easy'],['Look before you leap','think before you act'],['A stitch in time saves nine','fix a small problem early'],['Honesty is the best policy','always tell the truth'],['Practice makes perfect','you get better by doing'],['All that glitters is not gold','looks can fool you'],['Rome was not built in a day','big things take time'],['Where there is a will, there is a way','if you want it, you can do it']],a=>`“${a}.” It means...`,a=>`“${a[0]}”: ${a[1]}.`)],f:`
In a debate, the topic is called the... || motion | potion | nation
The person who keeps order in a debate is the... || chairperson | goalkeeper | baker
How do you disagree politely? || I see your point, but... | You are silly. | Stop talking.
“Honourable judges, teachers and dear friends” comes at the... || start of a speech | end of a speech | middle
“Mightier” is the ___ form of mighty. || comparative | superlative | plural
Which one gives support to your point? || an example | a yawn | a guess
“Thank you for listening” comes at the... || end | start | middle`}),
wk('A trip to a village: telling it in order','First, next, after that, finally.','sunrise-over-mountains',{m:[
 ()=>{const [w]=pick(who),v=pick(V);return q(`Last year ${w==='I'?'I':low(w)} ___ ${v[5]}.`,v[2],[v[0],v[2]===v[3]?v[4]:v[3]],`${v[0]}, ${v[2]}, ${v[3]}. The past is ${v[2]}.`)},
 ()=>{const [w,o,b]=pick(who),v=pick(V);return q(`${w} ___ ${v[5]} when the rain started.`,`${b} ${v[4]}`,[`${b==='was'?'were':'was'} ${v[4]}`,`${b} ${v[0]}`],'It was going on when something else happened.')}],f:`
“We reached Bandipur at noon. The lanes were clean and there were no cars.” What did they not see? |houses| Cars | Lanes | Houses
“An old potter let us turn the wheel.” What did they try? |amphora| Making pots | Driving | Cooking
“At night we lay on the roof and counted stars.” When did they see the stars? |night-with-stars| At night | At noon | At dawn
Which word comes last in a story? || Finally | First | Next
Which sentence uses the senses? || The kitchen smelt of smoke and ghee. | We went there. | It was a village.
“Hospitable” people are... || kind to guests | in hospital | very noisy
The opposite of “rural” is... || urban | village | green
Which one is a good last sentence? || I left with a full heart. | First we packed. | The bus was at six.`}),
wk('People who help others: since and for','for + how long. since + when it began.','woman-health-worker',{m:[
 ()=>{const f=R(0,1),t=f?pick(['ten years','two weeks','a long time','six months','five days']):pick(['2075','Monday','last winter','Class 3','morning']),w=pick(['She has worked here','He has lived in Palpa','They have been friends','We have learned English']);return q(`${w} ___ ${t}.`,f?'for':'since',[f?'since':'for','from the'],f?`${t} is a length of time: for.`:`${t} is a starting point: since.`)},
 ()=>{const [w,o]=pick(who),v=pick(V),h=o?'has':'have';return q(`${w} ___ ${v[5]} many times.`,`${h} ${v[3]}`,[`${o?'have':'has'} ${v[3]}`,`${h} ${v[4]}`],`Use ${h} with ${v[3]}.`)}],f:`
“Anuradha Koirala started Maiti Nepal in 1993 to protect women and girls.” What does the group do? || Protects women and girls | Sells flowers | Builds planes
“In 2010 Anuradha Koirala was named CNN Hero of the Year.” When was this? |trophy| 2010 | 1993 | 2020
“Dr. Sanduk Ruit is an eye doctor from the hills of Taplejung.” What does Dr. Ruit treat? |eye| Eyes | Teeth | Bones
“His low-cost lens has helped many poor people to see again.” Why is it special? |eye| Poor people can afford it | It is heavy | It is made of gold
Which question can we ask about a life? || What has she done for others? | How tall is a tree? | Is it lunch time?
“Devote your life to” means... || give all your time to | write about | run away from
“Rescue” means... || save from danger | paint | borrow`}),
wk('Reading charts','Read the title, then the labels, then the numbers.','bar-chart',{m:[
 ()=>{const N=shuf(['football','cricket','volleyball','kabaddi']).slice(0,3),v=shuf([12,18,25,9,30,15]).slice(0,3),i=v.indexOf(Math.max(...v));return q(`${N.map((x,j)=>`${cap(x)}: ${v[j]}`).join('. ')}. Which game is the most popular?`,N[i],N.filter((_,j)=>j!==i),`${v[i]} is the biggest number.`,'bar-chart')},
 ()=>{const N=shuf(['Monday','Tuesday','Friday','Sunday']).slice(0,3),v=shuf([10,20,30,40]).slice(0,3),x=Math.max(v[0],v[1])-Math.min(v[0],v[1]);return q(`${N.map((d,j)=>`${d}: ${v[j]} visitors`).join('. ')}. What is the difference between ${N[0]} and ${N[1]}?`,`${x} visitors`,[`${x+10} visitors`,`${v[0]+v[1]} visitors`],`${Math.max(v[0],v[1])} take away ${Math.min(v[0],v[1])} is ${x}.`)}],f:`
“Sales went up sharply in Dashain.” Sharply means... |chart-increasing| very fast | with a knife | slowly
“The number fell slightly.” Slightly means... |chart-decreasing| a little | a lot | not at all
“The line stayed steady.” It... || did not change | broke | went up
A round chart cut into slices is a... || pie chart | bar chart | flow chart
A chart that shows the steps of a job is a... || flow chart | pie chart | bar chart
“Half of the class walks to school.” Half means... || 50 percent | 25 percent | 5 percent
“A quarter” is... || 25 percent | 40 percent | 75 percent
“The majority” means... || most people | a few people | nobody
Which sentence reports a chart well? || Twice as many pupils chose rice as bread. | I like rice. | Rice!`}),
wk('Reading a poem','Read it aloud. What do you hear, see and feel?','scroll',{f:`
“The hills are asleep in a blanket of snow.” What is the blanket? |snowflake| The snow | A bed | The sky
“The hills are asleep” is an example of... || personification | a recipe | a sum
“As quiet as a falling leaf” is a... |fallen-leaf| simile | question | list
“The moon is a silver boat” is a... |crescent-moon| metaphor | simile | rhyme
“Silver stream softly sings” repeats the sound s. This is... || alliteration | punctuation | translation
“Buzz”, “splash” and “crack” are words that... || sound like what they mean | are colours | are names
A group of lines in a poem is a... || stanza | station | statue
Which word rhymes with “light”? || kite | late | lit
Which word rhymes with “green” and “seen”? || queen | grain | gone
In ABAB, which lines rhyme? || First and third | First and second | All four
The feeling of a poem is its... || mood | mud | mode
“Old John laughs under the oak and remembers his games.” What does the tree bring back? |deciduous-tree| Memories of childhood | A storm | His lunch
The person who writes poems is a... || poet | pilot | potter`}),
wk('Leaflets and rules','must, must not, have to, don’t have to.','clipboard',{m:[fill([['You ___ wear a helmet. It is the law.','must','can','needn’t'],['You ___ smoke here. It is not allowed.','must not','don’t have to','should'],['Tomorrow is a holiday. We ___ go to school.','don’t have to','must not','must'],['She ___ take the test again. She failed.','has to','have to','having to'],['You ___ see a doctor. You look pale.','should','shouldn’t','needn’t'],['Visitors ___ keep the ticket till the end.','must','are','has'],['He ___ get up early yesterday.','had to','must','has to'],['You ___ shout in a library.','shouldn’t','should','have to']])],f:`
What is a leaflet for? |page-facing-up| To give short facts to many people | To wrap fish | To tell a long story
What makes a leaflet easy to read? || Headings and bullet points | One long paragraph | Tiny letters
“Boil water. Wash hands. Cover food.” What is this leaflet about? |soap| Staying healthy | Mending roofs | Learning songs
“Members may borrow two books for one week.” How many books may you take? |books| Two | One | Seven
“Books returned late will be fined.” Fined means... |books| you pay money | they are lovely | they are thin
“No entry without a ticket.” You need a... |admission-tickets| ticket | torch | tent
Which one is a rule for a class? || Raise your hand before speaking. | It was a sunny day. | I love mangoes.`}),
wk('Comparing people','taller than, as tall as, the tallest.','person-standing',{m:[
 ()=>{const [a,b,c,o]=pick([['tall','taller','tallest'],['kind','kinder','kindest'],['heavy','heavier','heaviest'],['funny','funnier','funniest'],['good','better','best'],['bad','worse','worst'],['brave','braver','bravest'],['thin','thinner','thinnest']]),k=R(0,1);return q(k?`Mina is ___ than Sita. (${a})`:`Mina is the ___ in the class. (${a})`,k?b:c,[k?c:b,k?`more ${b}`:`most ${c}`],`${a}, ${b}, ${c}`)},
 ()=>{const w=pick(['careful','patient','honest','talkative','helpful','cheerful']),k=R(0,1);return q(k?`Ram is ___ than Hari. (${w})`:`Ram is the ___ of all. (${w})`,k?`more ${w}`:`most ${w}`,[k?`most ${w}`:`more ${w}`,`${w}er`],`Long words take more and most.`)}],f:`
Rita is 150 cm. Gita is 150 cm. Which is true? || Rita is as tall as Gita. | Rita is taller than Gita. | Gita is shorter.
Bina is 14 and Anu is 11. Which is true? || Anu is not as old as Bina. | Anu is as old as Bina. | Anu is older.
“Unlike her brother, Sima loves dancing.” What about her brother? || He does not love dancing. | He loves it too. | He is a dancer.
“Both twins have curly hair.” How many have curly hair? || Two | One | None
A “shy” person finds it hard to... || talk to new people | sleep | eat
A “generous” person... || shares a lot | keeps everything | forgets
The opposite of “patient” is... || impatient | unpatient | dispatient`}),
wk('Describing a city and a wonderful world','Opinion, size, age, colour, material: a lovely old wooden door.','world-map',{f:`
Which order is correct? |door| a lovely old wooden door | a wooden old lovely door | an old wooden lovely door
Which order is correct? || a big red cotton bag | a cotton red big bag | a red cotton big bag
Which order is correct? |bus| a small new blue bus | a blue new small bus | a new blue small bus
___ a beautiful view! || What | How | Such
___ beautiful the view is! || How | What | So
“Kathmandu lies in a bowl-shaped valley.” The shape is like a... |bowl-with-spoon| bowl | bell | box
“Narrow lanes run between old brick houses.” Narrow means... || not wide | not old | not long
“Swayambhu stands on a hill west of the city.” Where is it? || West of the city | In a river | East of Asia
“The capital is crowded, but it is never dull.” Dull means... || boring | bright | busy
___ Himalayas are the highest mountains on Earth. |mountain| The | A | No word
___ Phewa Lake is in Pokhara. |water-wave| No article | A | An
“Ancient” means... || very old | very new | very cold
Which sentence describes and does not tell a story? || The square is wide and full of pigeons. | Then I ran home. | Later we met.
Which word fits a view you love? || breathtaking | boring | ugly`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('A terrifying night: past perfect','had + past participle: it happened first.','night-with-stars',{m:[
 ()=>{const [w]=pick(who),v=pick(V);return q(`${w} ___ ${v[5]} before we came.`,`had ${v[3]}`,[`has ${v[3]}`,`had ${v[4]}`],`It happened first: had ${v[3]}.`)},
 fill([['When I reached the stop, the bus ___.','had left','has left','leaves'],['She was afraid because she ___ a noise.','had heard','has hear','hears'],['The lamp went out after he ___ the door.','had shut','shutting','has shut'],['We ___ dinner before the storm began.','had finished','have finish','finishing'],['I knew the path because I ___ it before.','had walked','am walking','walk']])],f:`
“The wind howled. Something scratched at the door.” The writer wants you to feel... |wind-face| fear | hunger | boredom
“I held my breath and lifted the lamp. It was only our cat!” What made the noise? |cat| The cat | A thief | The wind
“My heart was pounding like a drum.” How did the speaker feel? |drum| Scared | Sleepy | Proud
“Terrifying” means... || very frightening | very tidy | very funny
What builds suspense? || Short sentences and strange sounds | A price list | A timetable
“Suddenly” is an... || adverb | adjective | article
Heard is the past of... || hear | here | hard
“To be on edge” means... || to be nervous | to be on a table | to be sharp`}),
wk('Describing a mountain: big numbers','8,611 is eight thousand six hundred and eleven.','snow-capped-mountain',{m:[
 ()=>{const w=['','one','two','three','four','five','six','seven','eight','nine'],a=R(2,9),b=R(1,9),d=pick(['thirteen','twenty','forty','fifty-six','eleven','ninety']),n={thirteen:13,twenty:20,forty:40,'fifty-six':56,eleven:11,ninety:90}[d];return q(`How do we read ${a},${b}${n}?`,`${w[a]} thousand ${w[b]} hundred and ${d}`,[`${w[b]} thousand ${w[a===b?1:a]} hundred and ${d}`.replace(/^one thousand one/,'two thousand one'),`${w[a]} hundred ${w[b]} thousand and ${d}`],'Thousands first, then hundreds, then the rest.')}],f:`
“K2 is 8,611 m high, second only to Sagarmatha.” Which is higher? |snow-capped-mountain| Sagarmatha | K2 | They are equal
“K2 stands on the border of Pakistan and China.” Where is K2? |snow-capped-mountain| Between Pakistan and China | In Nepal | In Japan
“An Italian team first climbed K2 in 1954.” Who climbed it first? |snow-capped-mountain| An Italian team | A Swiss team | A Nepali team
“In January 2021 a team of Nepali climbers reached the top in winter for the first time.” What was special? |flag-nepal| It was the first winter climb | It was the first climb ever | It was a race
“Its slopes are steep and storms are common.” Steep means... || rising sharply | flat | sandy
The top of a mountain is the... || summit | foot | submit
A place where one country ends is a... || border | boarder | broader
“Second highest” means there ___ one higher. || is | are | were
Which question asks about height? || How high is it? | How far is it? | How old is it?
How ___ is it from here to Namche? About 40 km. || far | tall | much`}),
wk('A school prospectus','It tells new families what the school offers.','school',{f:`
What is a prospectus? |school| A booklet about a school | A kind of plant | An exam
Where can you find the fees? |money-bag| Under “Fee structure” | Under “Our history” | On the last joke
“Facilities: library, science lab, playground.” Facilities are... || things you can use | teachers | rules
“Admission opens on 1 Baisakh.” Admission means... || joining the school | leaving the school | a holiday
“Scholarships for girls from remote areas.” A scholarship is... || money that helps you study | a big ship | a sports shoe
“Co-curricular activities” means... || music, sport and clubs | final exams | the main gate
“Eligible: students who have passed Class 6.” Eligible means... || allowed to apply | easy to read | absent
Who usually writes a welcome message? || The head teacher | A bus driver | A visitor
Which word sells the school best but is still fair? || well-equipped | perfect for ever | magic
“For details, contact the office.” Details means... || more facts | tails | lunch
You fill in a form in... || clear letters | secret code | pencil sketches
“The last date is 15 Baisakh.” Another word is... |calendar| deadline | headline | coastline
Who is a prospectus for? || Parents and new students | Doctors only | Only teachers`}),
wk('Climate change: if and when','If you heat ice, it melts. If we plant trees, the air will be cleaner.','thermometer',{m:[fill([['If you heat ice, it ___.','melts','melted','melting'],['If we plant trees, the hills ___ safer.','will be','were','been'],['If it rains too much, the slope ___ slide.','may','did','has'],['If I ___ the minister, I would plant a forest.','were','am','be'],['We will lose the ice unless we ___ now.','act','acted','acting'],['If people used buses, there ___ less smoke.','would be','will being','is be'],['If you ___ the tap open, you waste water.','leave','left','leaving'],['The river will flood if the lake ___.','bursts','will burst','bursting']])],f:`
“Because the Earth is warmer, Himalayan ice is melting.” What is the cause? |thermometer| A warmer Earth | Melting ice | The lakes
“Because the Earth is warmer, Himalayan ice is melting.” What is the effect? |snow-capped-mountain| Melting ice | A warmer Earth | A new road
“Burning coal and oil sends out carbon dioxide.” Which gas is it? |factory| Carbon dioxide | Oxygen | Helium
Which word shows a result? || as a result | for example | first of all
Which one helps the climate? |bicycle| Cycling to school | Burning tyres | Cutting forests
“Renewable” energy... |wind-face| does not run out | is dirty | is a battery toy
“Drought” means... || a long time with no rain | a flood | a deep sleep
“Reduce” means... || make less | make more | make red`}),
wk('Gratefulness: building words','Prefix at the front, suffix at the back.','folded-hands',{m:[
 ()=>{const [p,w,x]=pick([['un','happy',['im','dis']],['im','possible',['un','dis']],['dis','agree',['un','im']],['ir','regular',['un','dis']],['il','legal',['un','im']],['mis','understand',['un','im']],['in','correct',['un','dis']],['un','grateful',['dis','im']],['dis','honest',['un','im']],['im','polite',['un','dis']]]);return q(`Make the opposite: ${w}`,p+w,x.map(y=>y+w),`${p} + ${w} = ${p}${w}`)},
 ()=>{const [w,a,b,d]=pick([['kind','kindness','kindment','kindly'],['grateful','gratefulness','gratefulment','gratefully'],['enjoy','enjoyment','enjoyness','enjoyable'],['happy','happiness','happyment','happily'],['invite','invitation','invitement','inviting'],['help','helpfulness','helpment','helpful'],['agree','agreement','agreeness','agreeable'],['weak','weakness','weakment','weakly']]);return q(`Which one is the noun from ${w}?`,a,[b,d],`${w}: ${a}`)}],f:`
“Thank you, sun, for the light on my wall.” Whom does the speaker thank? |sun| The sun | The wall | The lamp
“I count small gifts: warm rice, a friend, a song.” What are the gifts? || Simple daily things | Toys in a shop | Gold rings
Which line shows thanks? || I am grateful for your help. | I am late. | I help myself.
Thank you ___ helping me. || for | to | of
“Take something for granted” means... || forget to value it | win a grant | carry it
The opposite of “grateful” is... || ungrateful | ingrateful | gratefulless`}),
wk('A lesson from a son: reported speech','“I am tired,” she said. She said that she was tired.','speech-balloon',{m:[
 ()=>{const [w,o]=pick(who.filter(x=>['He','She','Pemba'].includes(x[0]))),v=pick(V),p=w==='She'?'she':'he',n=w==='Pemba'?'they':p;return q(`${w} said, “I ${v[0]} ${v[5]}.” Report it.`,`${w} said that ${n} ${v[2]} ${v[5]}.`,[`${w} said that I ${v[0]} ${v[5]}.`,`${w} said that ${n} ${v[4]} ${v[5]}.`],`Present goes back to past: ${v[0]}, ${v[2]}.`)},
 fill([['“I am busy.” He said that he ___ busy.','was','is','be'],['“I will come.” She said that she ___ come.','would','will','can'],['“I can swim.” He said that he ___ swim.','could','can','may'],['“I have eaten.” She said that she ___ eaten.','had','has','have'],['“Open the door.” He told me ___ the door.','to open','open','opened'],['“Don’t run.” She told us ___ run.','not to','don’t','no'],['“Where is my cap?” He asked where his cap ___.','was','is','were'],['“Do you like tea?” She asked ___ I liked tea.','if','that','do']])],f:`
“A father gave his old father food in a wooden bowl. His son began to carve another bowl.” Why did the son carve it? |bowl-with-spoon| For his father’s old age | To sell it | To feed a bird
“The father wept and brought the old man back to the table.” What did he learn? || Respect your parents | Carve better bowls | Eat alone
In reported speech “today” often becomes... || that day | tomorrow | today night
In reported speech “here” often becomes... || there | hear | where`}),
wk('At a restaurant and a hotel','Book, order, ask, pay, thank.','fork-and-knife-with-plate',{f:`
“May I take your order?” Who says this? |fork-and-knife-with-plate| The waiter | The guest | The cook’s cat
“I’d like the vegetable thali, please.” The speaker is... || ordering food | paying | cooking
“Could we have the bill, please?” They want to... |money-bag| pay | sit down | eat more
“Starters, main course, dessert.” Which is sweet and comes last? |shortcake| Dessert | Starters | Main course
“I’d like to book a double room for two nights.” How long will they stay? |hotel| Two nights | Two weeks | One hour
“A single room” is for... |bed| one person | one night only | one family
“Is breakfast included?” They ask if breakfast is... || part of the price | very hot | late
“We are fully booked.” It means there are... |hotel| no free rooms | many books | free drinks
“Check out” means... |hotel| leave the hotel and pay | arrive | look around
The person at the front desk is the... || receptionist | reception | recipe
“Momo: Rs. 180 a plate. Tea: Rs. 30.” Two plates and one tea cost... || Rs. 390 | Rs. 210 | Rs. 360
“This soup is cold.” How do you complain politely? |pot-of-food| Excuse me, could you warm this up? | This is awful! | Throw it.
“Help yourself” means... || take what you like | save yourself | go away`}),
wk('Fair shares: who, which, that, where','who for people, which for things, where for places.','bread',{m:[fill([['The girl ___ won the race is my cousin.','who','which','where'],['The book ___ you gave me is good.','that','who','where'],['This is the house ___ I was born.','where','which','who'],['The boy ___ bag is lost is crying.','whose','who','which'],['I know a shop ___ sells maps.','which','who','where'],['The man ___ drives our bus is kind.','who','which','whose'],['That is the day ___ we met.','when','who','which'],['The dog ___ barked all night is ours.','that','whose','where']])],f:`
“Two friends had three and five loaves. A traveller ate with them and left eight coins.” How many loaves were there in all? |bread| Eight | Five | Three
“Three people shared eight loaves equally. Each loaf was cut into three.” How many pieces were there? |bread| 24 | 8 | 11
“Each person ate eight pieces.” The friend with three loaves had nine pieces. How many did he give away? |bread| One | Three | Eight
“The other friend had 15 pieces and ate eight.” How many did this friend give? |bread| Seven | Five | Fifteen
“So the coins were shared one and seven.” Why was that fair? |balance-scale| By what each one gave | By their age | By their size
“Fair” in this story means... || just and right | pale | a market
“Quarrel” means... || an angry argument | a stone mine | four things`}),
wk('Elephants: the passive voice','be + past participle: The bridge was built.','elephant',{m:[
 ()=>{const v=pick(V),w=pick(['by us','by my aunt','last year','by the team']),s={'some tea':'Some tea','the class':'The class','the path':'The path','the ball':'The ball','the wall':'The wall','the race':'The race',cardamom:'Cardamom','sel roti':'Sel roti'}[v[5]]||cap(v[5]);return q(`${s} ___ ${w}. (${v[0]}, past)`,`was ${v[3]}`,[`was ${v[4]}`,`is ${v[0]}`],`was + ${v[3]}`)}],f:`
Change it: People love elephants. |elephant| Elephants are loved by people. | People are loved by elephants. | Elephants love people.
Change it: A guide feeds the elephant. |elephant| The elephant is fed by a guide. | The elephant feeds a guide. | A guide is fed.
“An elephant uses its trunk to breathe, smell, drink and lift.” What is the trunk? |elephant| A long nose | A long tail | A suitcase
“Asian elephants have smaller ears than African ones.” Which has bigger ears? |elephant| African | Asian | Both the same
“Elephants live in herds led by an old female.” Who leads the herd? |elephant| An old female | A baby | A tiger
“They are hunted for their tusks.” What are they hunted for? |elephant| Tusks | Trunks | Tails
Elephants are plant eaters. The word is... |elephant| herbivores | carnivores | insects
In Nepal wild elephants are found in the... |elephant| Terai forests | high Himalaya | city parks
When do we use the passive? || When the action matters more than the doer | Only in songs | Never`}),
wk('Using a computer: giving instructions','Start with a verb: Click, open, save.','laptop',{m:[match([['mouse','moves the pointer'],['keyboard','types letters'],['monitor','shows pictures and words'],['printer','puts work on paper'],['folder','keeps files together'],['password','keeps your account safe'],['cursor','shows where you will type'],['browser','opens web pages']],a=>`What does a ${a} do?`,a=>`A ${a[0]} ${a[1]}.`,a=>a)],f:`
What do you do first? |laptop| Press the power button | Save the file | Print
Which one is an instruction? || Click on “Save”. | She clicked it. | Saving is good.
To put the same text in another place you... || copy and paste | cut your finger | shut down
___ you turn it off, save your work. || Before | After | During
What do you do ___ the screen freezes? || if | so | but
“Shut down” means... |laptop| turn off properly | close a shop | fall down
Which order is correct? |laptop| Open, type, save, close | Save, close, open, type | Close, type, open, save
What makes a strong password? |locked| Letters, numbers and signs | Your name | 1234
What makes instructions easy to follow? || Numbered steps | Long jokes | No order`})
];
}
