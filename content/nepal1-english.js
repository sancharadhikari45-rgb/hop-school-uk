/* NEPAL CLASS 1 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Follows the eleven parts of Nepal's Class 1 English curriculum. About half of the year is the alphabet, as in the curriculum.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(101,'english'), {R,pick,shuf,clock} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const W = {A:[['apple','red-apple'],['ant','ant']],B:[['ball','soccer-ball'],['bus','bus'],['banana','banana'],['bird','bird']],C:[['cat','cat'],['cow','cow'],['car','automobile']],D:[['dog','dog'],['duck','duck'],['door','door']],E:[['egg','egg'],['elephant','elephant'],['ear','ear']],F:[['fish','fish'],['frog','frog'],['flute','flute']],G:[['goat','goat'],['girl','girl'],['guitar','guitar']],H:[['hen','chicken'],['house','house'],['horse','horse']],I:[['ice','ice'],['ice cream','ice-cream']],J:[['jeans','jeans'],['jar','jar']],K:[['kite','kite'],['key','key']],L:[['lion','lion'],['leaf','leaf-fluttering-in-wind'],['lemon','lemon']],M:[['mango','mango'],['moon','crescent-moon'],['monkey','monkey']],N:[['nose','nose'],['nest','nest-with-eggs']],O:[['orange','tangerine'],['ox','ox'],['owl','owl']],P:[['pen','pen'],['pig','pig'],['parrot','parrot'],['pencil','pencil']],Q:[['queen','crown']],R:[['rabbit','rabbit'],['rat','rat'],['rose','rose']],S:[['sun','sun'],['star','star'],['snake','snake'],['sock','socks']],T:[['tiger','tiger'],['tree','deciduous-tree'],['tooth','tooth']],U:[['umbrella','umbrella']],V:[['van','minibus'],['violin','violin']],W:[['window','window'],['watch','watch']],X:[['box','package']],Y:[['yak','ox'],['yarn','yarn']],Z:[['zebra','zebra']]};
const others = (l,near) => shuf([...(near||ABC)].filter(x => x !== l)).slice(0,2);
/* big and small letters, and the first letter of a word */
const letters = L => { const words = [...L].flatMap(l => l === 'X' ? [] : W[l].filter(w => w[0] !== 'yak' && w[0] !== 'queen').map(w => [l,...w]));
  return [() => { const l = pick(L); return R(0,1) ? q(`Which is the small letter for ${l}?`,l.toLowerCase(),others(l,L.length>3?L:0).map(x => x.toLowerCase()),`Big ${l}, small ${l.toLowerCase()}.`) : q(`Which is the big letter for ${l.toLowerCase()}?`,l,others(l,L.length>3?L:0),`Big ${l}, small ${l.toLowerCase()}.`) },
    ...Array(2).fill(() => { const [l,w,p] = pick(words); return q(`Which letter starts ${w}?`,l.toLowerCase(),others(l).map(x => x.toLowerCase()),`${w} starts with ${l.toLowerCase()}.`,p) }),
    () => { const [l,w] = pick(words), o = shuf(Object.keys(W).filter(k => k !== l && k !== 'X')).slice(0,2).map(k => W[k][0][0]); return q(`Which word starts with ${l.toLowerCase()}?`,w,o,`${w} starts with ${l.toLowerCase()}.`) }] };
const order = [() => { const i = R(0,24); return q(`What comes after ${ABC[i]}?`,ABC[i+1],others(ABC[i+1],ABC.replace(ABC[i],'')),`Say: ${ABC[i]}, ${ABC[i+1]}.`) },() => { const i = R(1,25); return q(`What comes before ${ABC[i]}?`,ABC[i-1],others(ABC[i-1],ABC.replace(ABC[i],'')),`Say: ${ABC[i-1]}, ${ABC[i]}.`) },() => { const i = R(0,23), l = ABC[i+1]; return q(`Which letter is missing? ${ABC[i]}, __, ${ABC[i+2]}`,l,others(l,ABC.replace(ABC[i],'').replace(ABC[i+2],'')),`Say: ${ABC[i]}, ${l}, ${ABC[i+2]}.`) }];
const spell = L => () => { const [w,p] = pick(L), i = R(0,2), set = i === 1 ? 'aeiou' : 'bcdfghklmnprst'; return q(`Which letter is missing? ${w.slice(0,i)}_${w.slice(i+1)}`,w[i],shuf([...set].filter(x => x !== w[i])).slice(0,2),`${[...w].join('-')} spells ${w}.`,p) };
const read = L => () => { const [a,x,y] = shuf(L); return q('Which word is this?',a[0],[x[0],y[0]],`${[...a[0]].join('-')} spells ${a[0]}.`,a[1]) };
const CVC = [['cat','cat'],['dog','dog'],['hen','chicken'],['pig','pig'],['sun','sun'],['bus','bus'],['pen','pen'],['bed','bed'],['bat','bat'],['rat','rat'],['ant','ant'],['egg','egg'],['ear','ear'],['cow','cow'],['key','key'],['bee','honeybee'],['bag','backpack'],['cap','billed-cap'],['leg','leg'],['car','automobile']];
const DAY = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');

COURSE[101].english = [
/* ---- first term ---- */
wk('Hello!','Say hello when you meet. Say bye when you go.','waving-hand',{f:`
You meet a friend. You say... |waving-hand| Hello! | Bye! | Sorry!
You go home. You say... |house| Bye! See you. | Hello! | Sit down.
It is morning. You say... |sunrise| Good morning. | Good night. | Good evening.
It is time to sleep. You say... |bed| Good night. | Good morning. | Good afternoon.
It is after lunch. You say... |sun| Good afternoon. | Good night. | Good morning.
How are you? || I’m fine. Thank you. | I’m Ram. | It’s a pen.
Hello, how are you? || I’m fine. | I’m six. | I’m a bag.
See you! || See you! Bye. | I’m fine. | Yes, it is.
Your teacher comes in. You say... |teacher| Good morning, teacher. | Bye, teacher. | Good night, teacher.
A friend gives you a sweet. You say... |candy| Thank you. | Sorry. | Bye.
You step on a foot. You say... |foot| Sorry. | Thank you. | Hello.
You want water. You say... |droplet| Water, please. | Bye, water. | Sorry, water.
Bye! || Bye! See you. | Hello! | Fine, thank you.
Thank you! || You’re welcome. | Good night. | I’m six.
Which word is for meeting? || Hello | Bye | Night`}),
wk('A, B, C, D','a for apple, b for ball, c for cat, d for dog','input-latin-uppercase',{m:letters('ABCD')}),
wk('E, F, G, H','e for egg, f for fish, g for goat, h for hen','egg',{m:letters('EFGH')}),
wk('My name is...','I’m Nima. She’s Sita. He’s Ram.','name-badge',{f:`
What’s your name? || My name is Nima. | I’m fine. | It’s red.
I’m Ram. ___ Sita. |girl| She’s | He’s | It’s
This is my brother. ___ Hari. |boy| He’s | She’s | It’s
This is my dog. ___ Kali. |dog| It’s | She’s a girl. | I’m
___ name is Maya. || My | I | Me
I ___ Ram. || am | is | are
She ___ my friend. |girl| is | am | are
He ___ my friend. |boy| is | am | are
Who is she? |girl| She’s Sita. | He’s Ram. | I’m Ram.
Who is he? |boy| He’s Ram. | She’s Sita. | It’s a cat.
You meet a new friend. You ask... || What’s your name? | What’s this? | What day is it?
Which one tells your name? || I’m Pema. | I’m fine. | I’m happy.
Point to a girl. You say... |girl| She | He | It
Point to a boy. You say... |boy| He | She | It
Point to a ball. You say... |soccer-ball| It | He | She`}),
wk('I, J, K, L','i for ice, j for jar, k for kite, l for lion','kite',{m:letters('IJKL')}),
wk('M, N, O, P','m for mango, n for nose, o for orange, p for pen','mango',{m:letters('MNOP')}),
wk('My family','My father, my mother, my brother, my sister.','people-hugging',{v:`
man|father|बुबा
woman|mother|आमा
boy|brother|भाइ
girl|sister|बहिनी
baby|baby|शिशु
old-man|grandfather|हजुरबुबा
old-woman|grandmother|हजुरआमा`}),
wk('Q, R, S, T','q for queen, r for rabbit, s for sun, t for tiger','rabbit',{m:[...letters('QRST'),()=>q('Which letter starts queen?','q',shuf([...'pgbdk']).slice(0,2),'queen starts with q. After q comes u.','crown')]}),
wk('U, V, W, X, Y, Z','u for umbrella, v for van, w for window, z for zebra','zebra',{m:[...letters('UVWXYZ'),()=>q('Which letter ends box?','x',shuf([...'sktzp']).slice(0,2),'b-o-x spells box.','package')]}),
wk('Big and small letters','B and b, D and d, G and g: the same letter.','input-latin-letters',{m:[
 ()=>{const l=pick(ABC);return q(`Which is the small letter for ${l}?`,l.toLowerCase(),others(l).map(x=>x.toLowerCase()),`Big ${l}, small ${l.toLowerCase()}.`)},
 ()=>{const l=pick(ABC);return q(`Which is the big letter for ${l.toLowerCase()}?`,l,others(l),`Big ${l}, small ${l.toLowerCase()}.`)},
 ()=>{const [a,x,y]=shuf([...ABC]),p=(k,j)=>k+j.toLowerCase();return q('Which two are the same letter?',p(a,a),[p(x,y),p(y,a)],`Big ${a} and small ${a.toLowerCase()} are the same letter.`)},
 ()=>{const w=pick(['b','d','p','q']);return q(`Find the letter ${w.toUpperCase()}.`,w,shuf([...'bdpq'].filter(x=>x!==w)).slice(0,2),`Small ${w.toUpperCase()} looks like this: ${w}.`)}]}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('A to Z in order','Sing the alphabet song slowly.','musical-notes',{m:order}),
wk('I’ve got two brothers','One brother, two brothers. One sister, two sisters.','boy',{m:[
 ()=>{const k=R(2,5),[s,p]=pick([['brother','boy'],['sister','girl'],['cousin',null],['aunt','woman'],['uncle','man']]);return q(`I’ve got ${EN[k]} ___.`,s+'s',[s,`${s}s two`],`More than one ${s}: ${s}s.`,p)},
 ()=>{const [w,a]=pick([['I','have'],['You','have'],['We','have'],['He','has'],['She','has'],['Maya','has'],['Ram','has']]);return q(`${w} ___ a sister.`,a,[a==='has'?'have':'has','is'],a==='has'?'He has. She has.':'I have. You have. We have.')}],f:`
What’s your sister’s name? |girl| Her name is Rita. | His name is Hari. | I’m fine.
What’s your brother’s name? |boy| His name is Hari. | Her name is Rita. | It’s a boy.
My father’s father is my... |old-man| grandfather | brother | sister
My father’s a farmer. Who is a farmer? |farmer| My father | My mother | My sister
Have you got a brother? || Yes, I have. | Yes, it is. | Yes, she can.
Who is the smallest in the family? |baby| the baby | the father | the mother`}),
wk('First sounds','Say the word slowly. What do you hear first?','ear',{m:letters('ABCDEFGHIJKLMNOPRSTUVWZ').slice(1)}),
wk('Short words','c-a-t spells cat. p-e-n spells pen.','cat',{m:[spell(CVC),spell(CVC),read(CVC)]}),
wk('What day is today?','Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday','calendar',{m:[
 ()=>{const i=R(0,6);return q(`What day comes after ${DAY[i]}?`,DAY[(i+1)%7],shuf(DAY.filter((_,j)=>j!==i&&j!==(i+1)%7)).slice(0,2),`Say: ${DAY[i]}, ${DAY[(i+1)%7]}.`)},
 ()=>{const i=R(0,6);return q(`Today is ${DAY[i]}. Tomorrow is...`,DAY[(i+1)%7],shuf(DAY.filter((_,j)=>j!==i&&j!==(i+1)%7)).slice(0,2),`After ${DAY[i]} comes ${DAY[(i+1)%7]}.`)}],f:`
What day is today? |calendar| It’s Monday. | It’s a pen. | It’s red.
How many days are in a week? |calendar| seven | five | ten
Which one is a day? || Friday | Mango | Father`}),
wk('I can dance','I can run. She can sing. A fish can swim.','musical-note',{m:[
 ()=>{const w=pick(['I','She','He','Sita','We']),v=pick(['dance','sing','run','jump','read','write','draw','swim']);return q(`${w} can ___.`,v,[v+'s',v+'ing'],`After can, say ${v}.`)}],f:`
Which one can fly? |bird| a bird | a cow | a dog
Which one can swim? |fish| a fish | a hen | a cat
What can a rabbit do? |rabbit| It can jump. | It can fly. | It can write.
What can a baby do? |baby| It can cry. | It can drive. | It can cook.
Can you sing? |microphone| Yes, I can. | Yes, I am. | Yes, it is.
Can a dog fly? |dog| No, it can’t. | Yes, it can. | No, I’m not.
We can see with our... |eyes| eyes | ears | feet
We can hear with our... |ear| ears | eyes | hands`}),
wk('It is 7 o’clock','The short hand tells the hour.',()=>clock(7,0),{m:Array(2).fill(()=>{const s=shuf([1,2,3,4,5,6,7,8,9,10,11,12]);return q('What time is it?',`It is ${s[0]} o’clock.`,[`It is ${s[1]} o’clock.`,`It is ${s[2]} o’clock.`],`The short hand is on ${s[0]}.`,clock(s[0],0))}),f:`
When do we get up? |sunrise| in the morning | at night | after dinner
When do we sleep? |crescent-moon| at night | at lunch | at school
What tells the time? |alarm-clock| a clock | a ball | a cup
We eat dinner in the... |cooked-rice| evening | morning | school
We go to school in the... |school| morning | night | rain only`}),
wk('She is reading','Add ing: I am writing. He is eating.','open-book',{m:[
 ()=>{const [v,g,p]=pick([['eat','eating','cooked-rice'],['drink','drinking','glass-of-milk'],['read','reading','open-book'],['write','writing','pencil'],['play','playing','soccer-ball'],['sleep','sleeping','bed'],['sing','singing','microphone'],['wash','washing','soap']]),[w,b]=pick([['She','is'],['He','is'],['I','am'],['They','are']]);return R(0,1)?q(`${w} ${b} ___ now.`,g,[v,v+'s'],`Now: ${v} + ing = ${g}.`,p):q(`${w} ___ ${g} now.`,b,['am','is','are'].filter(x=>x!==b),'I am. He is. She is. They are.',p)}],f:`
What is the bird doing? It is in the sky. |bird| It is flying. | It is reading. | It is cooking.
What is the baby doing? It is in bed. |baby| It is sleeping. | It is writing. | It is driving.`}),
wk('Sit down, stand up','Listen to the teacher. Then do it.','chair',{f:`
The teacher says “Sit down.” You... |chair| sit on the chair | run out | jump
The teacher says “Stand up.” You... || get on your feet | go to sleep | sit
The teacher says “Be quiet.” You... || do not talk | shout | sing
The teacher says “Open your book.” You... |open-book| open the book | close the book | eat the book
The teacher says “Close the door.” You... |door| shut the door | open the door | paint the door
The teacher says “Come here.” You... || go to the teacher | go home | hide
The teacher says “Listen.” You use your... |ear| ears | feet | hair
The teacher says “Look.” You use your... |eyes| eyes | ears | knees
The teacher says “Write.” You use a... |pencil| pencil | spoon | ball
The teacher says “Clap your hands.” You... |clapping-hands| clap | sleep | drink
The teacher says “Raise your hand.” You... |raised-hand| put a hand up | put a foot up | close your eyes
The opposite of “Stand up” is... || Sit down | Come here | Run
The opposite of “Open” is... |door| Close | Look | Clap
Which one is kind? || Please sit down. | Sit! Now! | Go away!
Which one is a command? || Close the door. | It is a door. | My door is red.`}),
wk('May I play?','Ask “May I...?” Answer “Yes, you can” or “No, you can’t.”','soccer-ball',{f:`
You want to play. You ask... |soccer-ball| May I play? | I play. | Play me!
You want to come in. You ask... |door| May I come in? | Go out! | Is it in?
You want to drink water. You ask... |droplet| May I drink water? | Am I water? | Is it water?
You need the toilet. You ask... |toilet| May I go to the toilet? | Is it a toilet? | Bye, toilet!
You want to use a pen. You ask... |pen| May I use your pen? | I am a pen. | It is my pen!
May I play? || Yes, you can. | Yes, it is. | I’m fine.
May I run on the road? |automobile| No, you can’t. | Yes, you can. | Yes, it is.
May I read this book? |closed-book| Yes, you can. | Yes, I’m six. | Yes, she is.
May I touch the fire? |fire| No, you can’t. | Yes, you can. | Yes, please do.
May I sit here? |chair| Yes, you can. | No, it’s a cat. | Yes, he is.
May ___ go home? |house| I | me | my
___ I open the window? |window| May | Am | Is
Your friend says yes. You say... || Thank you. | Sorry. | Go away.
May I draw on the wall? |crayon| No, you can’t. | Yes, on all walls. | Yes, it is.`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('Words that rhyme','cat, bat, rat: they end with the same sound.','bat',{m:[
 ...Array(2).fill(()=>{const L=[['cat','bat','rat','hat','mat'],['pen','hen','ten','men'],['dog','log','frog','fog'],['sun','run','fun','bun'],['pig','big','wig','dig'],['ball','tall','wall','fall'],['bee','tree','three','see'],['king','ring','sing','wing'],['cake','lake','snake','make'],['car','star','jar','far']],[a,b,d]=shuf(L),[x,y]=shuf(a);return q(`Which word rhymes with ${x}?`,y,[pick(b),pick(d)],`${x} and ${y} end with the same sound.`)}),
 ()=>{const [w,p]=pick(CVC.filter(x=>!'eyrw'.includes(x[0][2])||x[0]==='car')),l=w[2];return q(`Which letter ends ${w}?`,l,shuf([...'bdgklmnpst'].filter(x=>x!==l)).slice(0,2),`${[...w].join('-')} spells ${w}.`,p)}]}),
wk('What’s this?','Ask “What’s this?” Say “It’s a book.”','magnifying-glass-tilted-left',{m:[
 ...Array(2).fill(()=>{const L=[['a book','closed-book'],['a pen','pen'],['a bag','backpack'],['a ball','soccer-ball'],['a chair','chair'],['a door','door'],['a tree','deciduous-tree'],['a flower','hibiscus'],['an egg','egg'],['an umbrella','umbrella'],['a clock','alarm-clock'],['a cup','teacup-without-handle'],['a bed','bed'],['a key','key']],[a,x,y]=shuf(L);return R(0,2)?q('What’s this?',`It’s ${a[0]}.`,[`It’s ${x[0]}.`,`It’s ${y[0]}.`],`It’s ${a[0]}.`,a[1]):R(0,1)?q(`Is it ${a[0]}?`,'Yes, it is.',['No, it isn’t.','Yes, I am.'],`It’s ${a[0]}, so yes.`,a[1]):q(`Is it ${x[0]}?`,'No, it isn’t.',['Yes, it is.','No, I’m not.'],`It’s ${a[0]}.`,a[1])})],f:`
Where do you live? |house| I live in Chitwan. | I’m a house. | It’s Monday.
What do you see in the sky? |cloud| clouds | shoes | beds`}),
wk('In, on, under','In the bag. On the table. Under the bed.','package',{m:[
 ()=>{const p=pick([['in','inside'],['on','on top of'],['under','below']]),o=pick(['box','table','bag','chair','bed']);return q(`The ball is ${p[1]} the ${o}. It is ___ the ${o}.`,p[0],['in','on','under'].filter(x=>x!==p[0]),`${p[0]} means ${p[1]}.`,'soccer-ball')}],f:`
Where is the fish? |fish| in the water | on the roof | under the bed
Where is the moon? |crescent-moon| in the sky | in the bag | under the tree
Where do we put a cap? |billed-cap| on the head | under the foot | in the cup
Where are the books? |backpack| in the bag | in the soup | on the moon
Where do socks go? |socks| on the feet | on the ears | in the milk
The cat sleeps ___ the table, on the floor. |cat| under | in | on
The bird sits ___ a branch. |bird| on | under | in
We sleep ___ a bed. |bed| on | under | behind
Milk is ___ the glass. |glass-of-milk| in | under | on`}),
wk('Colours','The rose is red. The leaf is green.','rainbow',{v:`
red-circle|red|रातो
blue-circle|blue|निलो
green-circle|green|हरियो
yellow-circle|yellow|पहेँलो
black-circle|black|कालो
white-circle|white|सेतो
orange-circle|orange|सुन्तला रङ
brown-circle|brown|खैरो`,f:`
What colour is a banana? |banana| yellow | blue | black
What colour is a leaf? |leaf-fluttering-in-wind| green | red | white
What colour is milk? |glass-of-milk| white | green | brown
What colour is a crow? |blackbird| black | red | yellow
What colour is the sky on a sunny day? |sun| blue | green | brown`}),
wk('My book, your pen','This is my bag. That is your bag.','closed-book',{f:`
You hold your own book. You say... |closed-book| This is my book. | That is your book. | This is your book.
Your friend has a pen. You say... |pen| That is your pen. | That is my pen. | It is me.
The kite is near you. You say... |kite| This is a kite. | That is a kite. | They are kites.
The kite is far away. You say... |kite| That is a kite. | This is a kite. | I am a kite.
My uncle ___ a bicycle. |bicycle| has | have | am
I ___ a red bag. |backpack| have | has | is
She ___ a new cap. |billed-cap| has | have | are
You find a pen. It is not yours. You... |pen| give it back | hide it | break it
After reading, the book goes... |books| on the shelf | in the mud | in the soup
Whose bag is this? |backpack| It’s my bag. | It’s Monday. | I’m a bag.
This is Ram’s ball. The ball is for... |soccer-ball| Ram | Sita | nobody
We ___ our school. |school| love | break | eat
Is this your pencil? |pencil| Yes, it’s my pencil. | Yes, I’m a pencil. | Yes, she can.
You want a friend’s crayon. First you... |crayon| ask | take it | hide it`}),
wk('How old are you? 1 to 20','I’m six. You’re seven.','birthday-cake',{m:[
 ()=>{const s=shuf([...EN.keys()].slice(1));return q(`Which number is ${EN[s[0]]}?`,s[0],[s[1],s[2]],`${EN[s[0]]} is ${s[0]}.`)},
 ()=>{const s=shuf([...EN.keys()].slice(1));return q(`Which word is ${s[0]}?`,EN[s[0]],[EN[s[1]],EN[s[2]]],`${s[0]} is ${EN[s[0]]}.`)},
 ()=>{const k=R(5,9);return q(`How old are you? (${k})`,`I’m ${EN[k]}.`,[`I’m ${EN[k-1]}.`,`It’s ${EN[k]} o’clock.`],`${k} is ${EN[k]}.`,'birthday-cake')},
 ()=>{const k=R(1,19);return q(`What comes after ${EN[k]}?`,EN[k+1],shuf(EN.filter((_,j)=>j&&j!==k&&j!==k+1)).slice(0,2),`Count: ${EN[k]}, ${EN[k+1]}.`)}]}),
wk('He is a pilot','What does she do? She is a nurse.','pilot',{v:`
pilot|pilot|विमान चालक
health-worker|nurse|नर्स
farmer|farmer|किसान
teacher|teacher|शिक्षक
cook|cook|भान्से
firefighter|firefighter|दमकलकर्मी
police-officer|police officer|प्रहरी
artist|artist|कलाकार`,f:`
Who flies a plane? |airplane| a pilot | a cook | a farmer
Who grows rice? |sheaf-of-rice| a farmer | a pilot | a nurse
Who teaches us? |school| a teacher | a driver | a cook
Who drives a bus? |bus| a driver | a nurse | a baby`}),
wk('Fruits and vegetables','a mango, a potato. Say an before a, e, i, o, u: an apple.','mango',{v:`
mango|mango|आँप
red-apple|apple|स्याउ
banana|banana|केरा
tangerine|orange|सुन्तला
tomato|tomato|गोलभेँडा
potato|potato|आलु
carrot|carrot|गाजर
onion|onion|प्याज`,m:[()=>{const [w,p]=pick([['apple','red-apple'],['orange','tangerine'],['onion','onion'],['egg','egg'],['mango','mango'],['banana','banana'],['potato','potato'],['carrot','carrot'],['lemon','lemon']]),a='aeiou'.includes(w[0])?'an':'a';return q(`This is ___ ${w}.`,a,[a==='an'?'a':'an','two'],a==='an'?`${w} starts with ${w[0]}: say an.`:`Say a ${w}.`,p)}]}),
wk('I like mangoes','I like... I don’t like... Both are fine to say.','face-savoring-food',{m:[
 ()=>{const [w,p]=pick([['mangoes','mango'],['milk','glass-of-milk'],['bananas','banana'],['eggs','egg'],['tea','teacup-without-handle'],['momos','dumpling'],['fish','fish']]),g=R(0,1);return q(`${g?'You are happy to eat or drink it':'You do not want it'}: ${w}. You say...`,g?`I like ${w}.`:`I don’t like ${w}.`,[g?`I don’t like ${w}.`:`I like ${w}.`,`I am ${w}.`],g?'I like it: I am happy to have it.':'I don’t like it: I do not want it.',p)}],f:`
Do you like singing? |microphone| Yes, I do. | Yes, it is. | Yes, I am.
Do you like tea? |teacup-without-handle| No, I don’t. | No, it isn’t. | No, she can’t.
I like ___. I play it with a ball. |soccer-ball| football | sleeping | reading
I like ___. I use crayons. |crayon| drawing | swimming | running
I don’t ___ singing. |musical-note| like | likes | liking
What do you like? || I like fruits. | I’m fine. | It’s Friday.
Which one is a hobby? || drawing | a table | Monday`}),
wk('Birds and animals','This is a big elephant. A crow is a black bird.','elephant',{v:`
elephant|elephant|हात्ती
tiger|tiger|बाघ
monkey|monkey|बाँदर
rabbit|rabbit|खरायो
parrot|parrot|सुगा
duck|duck|हाँस
snake|snake|साप
horse|horse|घोडा`,f:`
Which one is big? |elephant| an elephant | an ant | a bee
Which one is small? |ant| an ant | a cow | a horse
The bird is in the sky. It is... |bird| flying | writing | reading
Which one is a bird? |parrot| a parrot | a dog | a fish
Which one says moo? |cow| a cow | a cat | a hen
Which one says meow? |cat| a cat | a dog | a goat`})
];
}
