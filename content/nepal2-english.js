/* NEPAL CLASS 2 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Follows the ten themes of Nepal's Class 2 English curriculum. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(102,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TE = [,,'twenty','thirty','forty','fifty'];
const word = k => k < 20 ? EN[k] : TE[Math.floor(k/10)]+(k%10 ? '-'+EN[k%10] : '');
const three = (lo,hi) => { const s = new Set; while (s.size < 3) s.add(R(lo,hi)); return [...s] };
const DAY = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '), MON = 'January February March April May June July August September October November December'.split(' ');
const next = (L,name) => () => { const i = R(0,L.length-1), f = R(0,1), a = (i+(f?1:L.length-1))%L.length; return q(`Which ${name} comes ${f?'after':'before'} ${L[i]}?`,L[a],shuf(L.filter((_,j) => j !== i && j !== a)).slice(0,2),`Say them in order: ${f?`${L[i]}, ${L[a]}`:`${L[a]}, ${L[i]}`}.`) };
/* a sentence with a gap: the words that fit depend on who it is about */
const who = [['I',0],['You',1],['We',1],['They',1],['He',2],['She',2],['Sita',2],['Hari',2],['Gita',2],['My friends',1]];
const be = tail => () => { const [w,k] = pick(who), F = ['am','are','is']; return q(`${w} ___ ${pick(tail)}.`,F[k],F.filter((_,i) => i !== k),['I am. You, we and they are. He, she and it is.']) };
const does = list => () => { const [w,k] = pick(who), [v,vs,end,p] = pick(list), one = k === 2; return q(`${w} ___ ${end}.`,one?vs:v,[one?v:vs,v+'ing'],[one?`With he, she or one name, use ${vs}.`:`With I, you, we and they, use ${v}.`],p) };

COURSE[102].english = [
/* ---- first term ---- */
wk('Hello and goodbye','Say hello when you meet. Say goodbye when you leave.','waving-hand',{f:`
You meet your teacher at 8 in the morning. You say... |sunrise| Good morning. | Good night. | Goodbye.
You go to bed. You say... |crescent-moon| Good night. | Good morning. | Hello.
Your friend goes home. You say... |waving-hand| Goodbye. | Good morning. | Yes, please.
It is 3 o’clock in the day. You say... |sun| Good afternoon. | Good night. | Good morning.
How are you? || I am fine, thank you. | I am Sita. | I am seven.
What is your name? || My name is Hari. | I am fine. | It is a bag.
Nice to meet you! || Nice to meet you too! | No, thank you. | I am eight.
Your friend gives you a pen. You say... |pen| Thank you. | Sorry. | Goodbye.
You step on a foot by mistake. You say... || I am sorry. | Thank you. | Good night.
Namaste in English is... |folded-hands| Hello | Sorry | Please
You want some water. You say... |droplet| Water, please. | Goodbye. | Good night.
See you tomorrow! || See you! | I am sorry. | It is red.
Welcome to our school! || Thank you. | Sorry. | Good night.
Who says “Good morning, children”? |school| The teacher | The cat | The bus
You sneeze in class. You say... || Excuse me. | Good night. | See you.`}),
wk('This is my family','Say “This is my mother” to show a person.','people-hugging',{lv:0,v:`
|mother|आमा
|father|बुबा
|brother|दाजुभाइ
|sister|दिदीबहिनी
old-woman|grandmother|हजुरआमा
old-man|grandfather|हजुरबुबा
baby|baby|शिशु`}),
wk('How old are you?','I am seven. She is eight.','birthday-cake',{m:[
 ()=>{const [a,x,y]=three(5,12);return q(`Sita is ${a} years old. How old is she?`,`She is ${word(a)}.`,[`She is ${word(x)}.`,`She is ${word(y)}.`],`${a} is ${word(a)}.`,'birthday-cake')},
 ()=>{const [a,x,y]=three(5,12);return q(`How old are you? (${a})`,`I am ${word(a)}.`,[`I am ${word(x)}.`,`You are ${word(a)}.`],`I am. Then the number: ${word(a)}.`)},
 ()=>{const a=R(5,11);return q(`I am ${word(a)} now. Next year I will be...`,word(a+1),[word(a),word(a+2)],`One more than ${a} is ${a+1}.`)},be(['seven years old','eight years old','ten years old'])]}),
wk('He, she, it and they','He is for a boy. She is for a girl. It is for a thing.','boy',{m:[be(['happy','in the house','from Nepal','very kind','ready'])],s:`
Which one do we call he? | my father, my brother, my uncle, my grandfather | He is for a boy or a man.
Which one do we call she? | my mother, my sister, my aunt, my grandmother | She is for a girl or a woman.
Which one do we call it? | the table, the book, the tree, the ball | It is for a thing.
Which ones do we call they? | the boys, my friends, two cats, Ram and Sita | They is for more than one.`}),
wk('My home','We cook in the kitchen. We sleep in the bedroom.','house',{v:`
house|house|घर
door|door|ढोका
window|window|झ्याल
bed|bed|ओछ्यान
chair|chair|कुर्सी
bucket|bucket|बाल्टी
broom|broom|कुचो
key|key|साँचो`,f:`
Where do we cook? |cooking| in the kitchen | in the garden | on the road
Where do we sleep? |bed| in the bedroom | in the kitchen | at school
How many people are in your family? || There are five. | I am five. | It is big.
Where do you live? || I live in Pokhara. | I am fine. | I like milk.`}),
wk('Every day','I get up, I wash, I eat, I go to school.','toothbrush',{lv:1,m:[does([['go','goes','to school','school'],['eat','eats','rice and dal','cooked-rice'],['wash','washes','the plates','soap'],['play','plays','with a ball','soccer-ball'],['read','reads','a book','open-book'],['drink','drinks','milk','glass-of-milk'],['get','gets','up early','sunrise'],['help','helps','at home','broom']])]}),
wk('What time is it?','Say “It is six o’clock.”',()=>KIT.clock(6,0),{m:[
 ()=>{const [a,x,y]=three(1,12);return q('What time is it?',`It is ${word(a)} o’clock.`,[`It is ${word(x)} o’clock.`,`It is ${word(y)} o’clock.`],'The long hand is on 12. Read the short hand.',KIT.clock(a,0))},
 ()=>{const [a,x]=three(1,12);return q('What time is it?',`half past ${word(a)}`,[`half past ${word(x)}`,`${word(a)} o’clock`],'The long hand is on 6. That is half past.',KIT.clock(a,30))}],f:`
We eat breakfast in the... |sunrise| morning | night | afternoon
We see the moon at... |full-moon| night | noon | lunch
School starts at ten o’clock in the... |school| morning | night | evening`}),
wk('Yesterday','Yesterday I played. Today I play.','calendar',{m:[
 ()=>{const [v,p,e]=pick([['play','played','football'],['walk','walked','to school'],['go','went','to the zoo'],['eat','ate','a mango'],['see','saw','a monkey'],['wash','washed','my hands'],['help','helped','my mother'],['drink','drank','milk'],['cook','cooked','rice'],['read','read it','']].slice(0,9));return q(`Yesterday I ___ ${e}.`,p,[v,`${v}s`],`Yesterday is over. ${v} changes to ${p}.`)},
 ()=>{const L=[['go','went'],['eat','ate'],['see','saw'],['drink','drank'],['play','played'],['jump','jumped'],['come','came'],['run','ran'],['make','made'],['sing','sang']],[a,x,y]=shuf(L);return q(`Today I ${a[0]}. Yesterday I...`,a[1],[x[1],y[1]],`${a[0]} changes to ${a[1]}.`)}]}),
wk('Days of the week','A week has seven days. In Nepal, Saturday is a holiday.','calendar',{m:[next(DAY,'day'),next(DAY,'day')],f:`
How many days are in a week? |calendar| seven | five | twelve
Which day is a school holiday in Nepal? || Saturday | Monday | Tuesday
Which day comes first in the Nepali week? || Sunday | Friday | Wednesday
Today is Monday. Tomorrow is... || Tuesday | Sunday | Friday
Today is Friday. Yesterday was... || Thursday | Saturday | Monday`}),
wk('My classroom','I write with a pencil. I sit on a bench.','school',{lv:2,v:`
pencil|pencil|सिसाकलम
backpack|bag|झोला
open-book|book|किताब
scissors|scissors|कैँची
straight-ruler|ruler|स्केल
bell|bell|घण्टी
crayon|crayon|मैनरङ
notebook|notebook|कापी`}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('What are they doing?','Add ing for something that happens now: I am eating.','soccer-ball',{m:[
 ()=>{const [v,g,e,p]=pick([['eat','eating','an apple','red-apple'],['read','reading','a book','open-book'],['drink','drinking','milk','glass-of-milk'],['ride','riding','a bicycle','bicycle'],['fly','flying','a kite','kite'],['sing','singing','a song','microphone'],['draw','drawing','a picture','crayon'],['play','playing','football','soccer-ball'],['cook','cooking','rice','cooking'],['brush','brushing','her teeth','toothbrush']]),w=pick(['She is','Sita is','Gita is']);return q(`Look! ${w} ___ ${e}.`,g,[v,`${v}s`],'It is happening now, so use ing.',p)},
 be(['reading now','playing now','eating now','singing now'])]}),
wk('Stand up, sit down','Listen to the teacher. Then do it.','raised-hand',{v:`
|stand|उभिनु
|sit|बस्नु
|open|खोल्नु
|close|बन्द गर्नु
|listen|सुन्नु
|write|लेख्नु
|clap|ताली बजाउनु
|jump|उफ्रनु`,f:`
Open your... |open-book| book | tree | sun
Raise your... |raised-hand| hand | bed | bus
Close the... |door| door | rice | moon
Listen to the... || teacher | table | shoe
Please be... || quiet | noisy | dirty
Do not run on the... || stairs | playground | song
Clap your... |clapping-hands| hands | ears | feet
Wash your... |soap| hands | book | bell
The teacher says “Sit down”. You... || sit | stand | run
The teacher says “Come here”. You... || go to the teacher | go home | sleep`}),
wk('Where is it?','In is inside. On is on top. Under is below.','package',{m:[
 ()=>{const [a,b,p]=pick([['cat','table','cat'],['ball','bed','soccer-ball'],['book','bag','open-book'],['dog','chair','dog'],['shoe','box','running-shoe'],['mouse','cup','mouse']]),[w,h]=pick([['in','inside'],['on','on top of'],['under','below']]);return q(`The ${a} is ${h} the ${b}. The ${a} is ___ the ${b}.`,w,['in','on','under'].filter(x=>x!==w),`${h} means ${w}.`,p)}],f:`
The bird is ___ the tree. (up in the branches) |bird| in | under | behind
Fish live ___ water. |fish| in | on | under a
The plate is ___ the table. We eat from it. |fork-and-knife-with-plate| on | under | behind
I sit ___ a chair. |chair| on | in front | under
The sun is ___ us in the sky. |sun| above | under | in
I put my books ___ my bag. |backpack| in | under | above`}),
wk('What is the weather like?','It is sunny. It is raining.','sun-behind-cloud',{lv:3,v:`
sun|sunny|घाम लागेको
cloud-with-rain|rainy|पानी परेको
cloud|cloudy|बादल लागेको
wind-face|windy|हावा चलेको
snowflake|snowy|हिउँ परेको
fire|hot|तातो
ice|cold|चिसो`}),
wk('What are they like?','Tall, short, big, small: these words tell us more.','elephant',{s:`
Which one is big? | an elephant, a bus, a mountain, a house | You can see it from far away.
Which one is small? | an ant, a seed, a button, a pea | It fits on your finger.`,f:`
The opposite of tall is... || short | big | long
The opposite of hot is... |fire| cold | big | old
The opposite of old is... || new | big | tall
The opposite of happy is... |crying-face| sad | glad | kind
A tortoise is... |turtle| slow | fast | tall
A giraffe has a ___ neck. |giraffe| long | short | round
My grandmother is... |old-woman| old | new | loud
A feather is... |feather| light | heavy | hot
A stone is... || hard | soft | sweet
Kathmandu is a ___ city. || big | tiny | silent`}),
wk('Numbers 21 to 50','Twenty-five is 20 and 5.','input-numbers',{m:[
 ()=>{const [a,x,y]=three(21,50);return q(`Which number is ${word(a)}?`,a,[x,y],`${word(a)} is ${a}.`)},
 ()=>{const [a,x,y]=three(21,50);return q(`How do we write ${a}?`,word(a),[word(x),word(y)],`${a} is ${word(a)}.`)},
 ()=>{const a=R(21,48);return q(`What comes after ${word(a)}?`,word(a+1),[word(a-1),word(a+2)],`${a}, ${a+1}`)}]}),
wk('My village','A village has fields, trees and a river.','hut',{v:`
mountain|mountain|पहाड
deciduous-tree|tree|रूख
hut|hut|झुपडी
|river|खोला
|field|खेत
|road|बाटो
hindu-temple|temple|मन्दिर
|bridge|पुल`,f:`
Rice grows in the... |sheaf-of-rice| field | river | road
We cross the river on a... || bridge | tree | cloud
A mountain is very... |mountain| high | low | small
There ___ many trees here. |deciduous-tree| are | is | am
There ___ one temple in my village. |hindu-temple| is | are | am`}),
wk('My clothes','I wear a cap on my head and socks on my feet.','t-shirt',{lv:4,v:`
t-shirt|shirt|कमिज
socks|socks|मोजा
running-shoe|shoe|जुत्ता
billed-cap|cap|टोपी
gloves|gloves|पन्जा
scarf|scarf|गलबन्दी
jeans|trousers|पाइन्ट
coat|coat|कोट`}),
wk('This, that, these, those','This and these are near. That and those are far.','index-pointing-up',{m:[
 ()=>{const [a,p,pic]=pick([['book','books','open-book'],['cup','cups','teacup-without-handle'],['ball','balls','soccer-ball'],['bird','birds','bird'],['tree','trees','deciduous-tree'],['pen','pens','pen'],['kite','kites','kite'],['goat','goats','goat']]),n=R(0,1),m=R(0,1),A=m?(n?'These':'Those'):(n?'This':'That');return q(`${n?'Near':'Far'}: ___ ${m?`are ${p}`:`is a ${a}`}.`,A,shuf(['This','That','These','Those'].filter(x=>x!==A)).slice(0,2),[`${m?'More than one':'One'} and ${n?'near':'far'}: ${A.toLowerCase()}.`],pic)},
 ()=>{const [w,a]=pick([['apple','an'],['egg','an'],['orange','an'],['umbrella','an'],['ant','an'],['book','a'],['dog','a'],['cat','a'],['pen','a'],['bus','a']]);return q(`I have ___ ${w}.`,a,[a==='a'?'an':'a','are'],'Use an before a, e, i, o, u sounds.')}]}),
wk('Months of the year','A year has twelve months.','calendar',{m:[next(MON,'month'),next(MON,'month')],f:`
How many months are in a year? |calendar| twelve | seven | ten
The first month in English is... || January | March | December
The last month in English is... || December | June | January`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('What is your job?','A farmer grows food. A doctor helps sick people.','farmer',{v:`
farmer|farmer|किसान
teacher|teacher|शिक्षक
cook|cook|भान्छे
firefighter|firefighter|दमकलकर्मी
|doctor|डाक्टर
|driver|चालक
|tailor|दर्जी
police-officer|police|प्रहरी`,f:`
Who grows rice? |cooked-rice| a farmer | a driver | a tailor
Who helps sick people? |hospital| a doctor | a cook | a farmer
Who sews clothes? |sewing-needle| a tailor | a teacher | a driver
Who drives the bus? |bus| a driver | a doctor | a singer
Who puts out fires? |fire| a firefighter | a cook | a tailor`}),
wk('Our festivals','Dashain and Tihar are big festivals of Nepal.','diya-lamp',{lv:5,f:`
In Dashain, elders put ___ on our foreheads. || tika | shoes | rice cakes
In Dashain, children play on a big... || swing | bus | bed
In Tihar, sisters give brothers a flower... |bouquet| garland | chair | kite
Holi is the festival of... || colours | snow | books
People put up lights for... |diya-lamp| Tihar | Holi | Monday
Many people fast and dance at... || Teej | Holi | lunch
On Buddha Jayanti we remember... || Buddha | a tiger | a king of cats
We ___ new clothes in Dashain. || wear | eat | drink`}),
wk('Phone and computer','On the phone we say: Hello, this is Sita.','telephone',{v:`
telephone|telephone|टेलिफोन
mobile-phone|mobile|मोबाइल
laptop|computer|कम्प्युटर
television|television|टेलिभिजन
radio|radio|रेडियो
camera|camera|क्यामेरा
newspaper|newspaper|पत्रिका`,f:`
The phone rings. You say... |telephone| Hello! | Good night! | Thank you!
Hello, may I speak to Hari? || Yes, one moment. | I am seven. | It is red.
We take photos with a... |camera| camera | radio | bell
We listen to the... |radio| radio | book | lamp
You type on a... |keyboard| keyboard | bed | plate`}),
wk('At the market','Ask: How much is it?','shopping-cart',{lv:6,m:[()=>{const [a,x,y]=three(20,50),[o,p]=pick([['pen','pen'],['mango','mango'],['ball','soccer-ball'],['cup','teacup-without-handle'],['cap','billed-cap']]);return q(`How much is the ${o}? (Rs. ${a})`,`${word(a)} rupees`,[`${word(x)} rupees`,`${word(y)} rupees`],`${a} is ${word(a)}.`,p)}],f:`
Where do we buy medicine? |pill| at a medicine shop | at a book shop | at a zoo
Where do we buy vegetables? |carrot| at the market | at the bank | at the temple
Where do we buy a pen? |pen| at a stationery shop | at a hospital | at a farm
Can I help you? || Yes, I want a pen, please. | I am seven. | It is Monday.`}),
wk('Fruits and vegetables','Fruits are often sweet. We cook most vegetables.','mango',{v:`
mango|mango|आँप
banana|banana|केरा
red-apple|apple|स्याउ
tangerine|orange|सुन्तला
potato|potato|आलु
carrot|carrot|गाजर
onion|onion|प्याज
eggplant|eggplant|भन्टा
cucumber|cucumber|काँक्रो`,s:`
Which one is a fruit? | a mango, a banana, an apple, an orange, a grape | It is sweet and we eat it raw.
Which one is a vegetable? | a potato, a cauliflower, a cabbage, an onion, spinach | We cook it with our meals.`}),
wk('Colours, shapes and sizes','A banana is long and yellow. An orange is round.','rainbow',{v:`
red-circle|red|रातो
blue-circle|blue|निलो
green-circle|green|हरियो
yellow-circle|yellow|पहेँलो
black-circle|black|कालो
white-circle|white|सेतो
brown-circle|brown|खैरो`,f:`
What colour is a ripe banana? |banana| yellow | blue | black
What colour is a carrot? |carrot| orange | blue | white
What shape is an orange? |tangerine| round | square | long
What shape is a book? || rectangle | circle | triangle
It is round and red. It is a... || tomato | banana | carrot
It is long and yellow. It is a... || banana | tomato | potato
It is small, round and green. It is a... || pea | mango | carrot`}),
wk('I like, I don’t like','I like singing. I don’t like shouting.','red-heart',{lv:8,m:[does([['like','likes','mangoes','mango'],['like','likes','football','soccer-ball'],['like','likes','stories','open-book'],['want','wants','some milk','glass-of-milk'],['love','loves','music','musical-notes'],['sing','sings','well','microphone']]),
 ()=>{const [w,k]=pick(who),e=pick(['like tea','like rain','eat meat','play chess']);return k===2?q(`${w} ___ ${e}.`,'doesn’t',['don’t','isn’t'],'He, she or one name: doesn’t.'):q(`${w} ___ ${e}.`,'don’t',['doesn’t','isn’t'],'I, you, we and they: don’t.')}]}),
wk('Can it fly?','A bird can fly. A dog can’t fly.','bird',{s:`
Which one can fly? | a parrot, an eagle, a butterfly, a crow | It has wings and can fly.
Which one can swim but can’t fly? | a fish, a dolphin, a frog, a crocodile | It moves well in water.
Which one can’t fly or live in water? | a goat, a cow, a cat, a horse | It walks on land.`,f:`
A fish can... |fish| swim | read | walk
A monkey can climb a... |monkey| tree | cloud | river
A baby can’t... |baby| drive | cry | sleep
Can a dog talk? |dog| No, it can’t. | Yes, it can. | Yes, it is.
Can a duck swim? |duck| Yes, it can. | No, it can’t. | No, it isn’t.
Can you count to ten? || Yes, I can. | Yes, I am. | No, it can’t.`}),
wk('Birds and animals','A cow says moo. A bird lives in a nest.','tiger',{lv:9,v:`
tiger|tiger|बाघ
elephant|elephant|हात्ती
monkey|monkey|बाँदर
goat|goat|बाख्रा
parrot|parrot|सुगा
rooster|rooster|भाले
rabbit|rabbit|खरायो
snake|snake|सर्प
bear|bear|भालु`}),
wk('Read a story','Read slowly. Then look for the answer in the story.','open-book',{f:`
A hare ran fast. He slept under a tree. The tortoise walked slowly and won. Who won? |turtle| the tortoise | the hare | the tree
A hare ran fast. He slept under a tree. Where did he sleep? |rabbit| under a tree | in a house | in a river
A crow was thirsty. He put stones in the pot. The water came up. What did he want? || water | bread | a stone
A crow was thirsty. He put stones in the pot. What came up? || the water | the crow | the moon
Rita has a white goat. Its name is Tara. It eats grass. What colour is the goat? |goat| white | black | brown
Rita has a white goat. Its name is Tara. What is its name? |goat| Tara | Rita | White
Hari went to the market. He bought three mangoes. How many did he buy? |mango| three | two | five
Hari went to the market. He bought three mangoes. What did he buy? || mangoes | shoes | books
It was raining. Maya took her umbrella. Why did she take it? |umbrella| because it was raining | because it was hot | because it was night
A lion caught a mouse. He let it go. Later, the mouse cut the net and saved him. Who saved the lion? |lion| the mouse | the crow | a man
A lion caught a mouse. He let it go. The lion was... |lion| kind | small | thirsty
Bina gets up at six. She waters the plants. What does she water? |potted-plant| the plants | the road | the dog
Bina gets up at six. When does she get up? |alarm-clock| at six | at nine | at noon
Two goats met on a narrow bridge. One sat down and the other walked over. Where did they meet? |goat| on a bridge | in a shop | at school
Two goats met on a narrow bridge. They were kind. How did they cross? || One sat down first. | They fought. | They flew.`})
];
}
