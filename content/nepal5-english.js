/* NEPAL CLASS 5 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of Nepal's Class 5 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(105,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
/* pairs that belong together, asked one way */
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
const who = [['I','am','was','have'],['You','are','were','have'],['We','are','were','have'],['They','are','were','have'],['He','is','was','has'],['She','is','was','has'],['Kamala','is','was','has'],['My brothers','are','were','have'],['The goat','is','was','has']];
const one = w => ['He','She','Kamala','The goat'].includes(w);
/* base, with s, past, past participle, ing, the rest */
const V = [['go','goes','went','gone','going','to Rara Lake'],['eat','eats','ate','eaten','eating','momos'],['see','sees','saw','seen','seeing','a red panda'],['take','takes','took','taken','taking','a photo'],['write','writes','wrote','written','writing','an email'],['give','gives','gave','given','giving','a prize'],['drink','drinks','drank','drunk','drinking','lassi'],['sing','sings','sang','sung','singing','a song'],['break','breaks','broke','broken','breaking','a cup'],['do','does','did','done','doing','the homework'],['speak','speaks','spoke','spoken','speaking','Tharu'],['know','knows','knew','known','knowing','the answer'],['swim','swims','swam','swum','swimming','in the river'],['ride','rides','rode','ridden','riding','a horse'],['draw','draws','drew','drawn','drawing','a map'],['choose','chooses','chose','chosen','choosing','a book']];
const comp = [['tall','taller','tallest'],['big','bigger','biggest'],['fast','faster','fastest'],['old','older','oldest'],['heavy','heavier','heaviest'],['easy','easier','easiest'],['good','better','best'],['bad','worse','worst'],['far','farther','farthest'],['happy','happier','happiest'],['beautiful','more beautiful','most beautiful'],['difficult','more difficult','most difficult'],['expensive','more expensive','most expensive'],['careful','more careful','most careful'],['large','larger','largest'],['dirty','dirtier','dirtiest']];

COURSE[105].english = [
/* ---- first term ---- */
wk('Meeting new people','Greet, say your name, ask a question.','handshake',{f:`
A new girl joins your class. You say... |school| Hi! I’m Bina. What’s your name? | Who told you to come? | Goodbye.
How’s life? || Not bad, thanks. | It is a life. | I live here.
What do your friends call you? || They call me Sanu. | They call at six. | I call them.
Where does your family come from? || We come from Surkhet. | We come by bus. | We come at noon.
What do you do after school? |soccer-ball| I play football. | I am playing now. | I played it.
Have you met my cousin, Hari? || No, I haven’t. Hello, Hari! | No, I hadn’t met go. | Yes, he is Hari.
Which subject do you like best? |books| I like science best. | It is on Monday. | I am best.
How do you come to school? |footprints| On foot. | At nine. | With a bag on.
Pleased to meet you. || Pleased to meet you too. | You are pleased. | Never mind.
You are leaving. You say... || It was nice meeting you. | It is nice to be meet. | Come in.
How many brothers and sisters have you got? || I’ve got two sisters. | I’m two sisters. | They are tall.
What does your aunt do? || She works in a bank. | She is doing well. | She does yes.
See you around! || Yes, see you! | I see a round. | No, it is square.`}),
wk('Every day: present simple','He, she, it and one name take s: She walks.','calendar',{m:[
 ()=>{const [w]=pick(who),v=pick(V),o=one(w);return q(`${w} often ___ ${v[5]}.`,v[o?1:0],[v[o?0:1],v[4]],o?`One person or thing: ${v[1]}.`:`With I, you, we, they: ${v[0]}.`)},
 ()=>{const [w]=pick(who),v=pick(V),o=one(w);return q(`${w} ___ not ${v[0]} ${v[5]} every day.`,o?'does':'do',[o?'do':'does',o?'is':'are'],`${w} ${o?'does':'do'} not ${v[0]}.`)},
 ()=>{const [w]=pick(who.slice(1)),v=pick(V),o=one(w),W=w.replace(/^(You|We|They|He|She|My|The)/,x=>x.toLowerCase());return q(`___ ${W} ${v[0]} ${v[5]}?`,o?'Does':'Do',[o?'Do':'Does',o?'Is':'Are'],`${o?'Does':'Do'} ${W} ${v[0]}?`)}]}),
wk('Punctuation','Capital letter first. Then . ? ! or , in the right place.','pencil',{m:[
 ()=>{const [t,a]=pick([['Where is my umbrella','?'],['We live in Baglung','.'],['What a lovely surprise','!'],['Did you feed the goat','?'],['The shop opens at nine','.'],['Watch out','!'],['Whose cap is this','?'],['I have two pencils','.'],['How fast it runs','!']]);return q(`Which mark comes at the end? ${t}__`,a,['?','.','!'].filter(x=>x!==a),{'?':'It asks something: ?','.':'It tells something: .','!':'It shows a strong feeling: !'}[a])}],f:`
Which one is right? || I met Ram in Pokhara. | i met Ram in pokhara. | I met ram in Pokhara.
Which one is right? || I like tea, milk and juice. | I like, tea milk, and juice. | I like tea milk, and, juice.
Which one is right? || It’s Maya’s bag. | Its Mayas bag. | Its’ Maya’s bag.
Which one is right? || “Come here,” said Mum. | Come here, “said Mum.” | “Come here, said Mum.
I am → I’m. They are → ... || They’re | Their | The’yre
do not → ... || don’t | do’nt | dont’
Which word needs a capital letter? || monday | morning | month
Which word always has a capital? || I | he | we`}),
wk('Things we own','mine, yours, his, hers, ours, theirs','key',{m:[
 ()=>{const [w,p,a]=pick([['I','my','mine'],['You','your','yours'],['He','his','his'],['She','her','hers'],['We','our','ours'],['They','their','theirs']]),n=pick([['kite','kite'],['book','closed-book'],['camera','camera'],['guitar','guitar']]),r=R(0,1);return r?q(`${w} bought this ${n[0]}. It is ___.`,a,shuf(['mine','yours','his','hers','ours','theirs'].filter(x=>x!==a)).slice(0,2),`${w} goes with ${a}.`,n[1]):q(`${w} bought this. It is ___ ${n[0]}.`,p,shuf(['my','your','his','her','our','their'].filter(x=>x!==p)).slice(0,2),`Before a noun: ${p} ${n[0]}.`,n[1])},
 fill([['Whose bat is this? It is ___.','Hari’s','Hari','Haris','cricket-game'],['The ___ bags are new. There are five boys.','boys’','boy’s','boys'],['This is my ___ room. I have one sister.','sister’s','sisters’','sister'],['The cat hurt ___ leg.','its','it’s','it','cat'],['Does this pen belong ___ you?','to','for','of','pen'],['This phone ___ to my mother.','belongs','belong','belonging','mobile-phone']])]}),
wk('Rooms in my house','There is one. There are two or more.','house',{v:`
bed|bedroom|सुत्ने कोठा
cooking|kitchen|भान्छा
bathtub|bathroom|नुहाउने कोठा
|living room|बैठक कोठा
|stairs|भर्‍याङ
|roof|छाना
window|window|झ्याल
|floor|भुइँ`,m:[()=>{const c=R(1,4),[s,p,i]=pick([['bed','beds','bed'],['chair','chairs','chair'],['window','windows','window'],['door','doors','door']]);return q(`There ___ ${c===1?'a':['','','two','three','four'][c]} ${c===1?s:p} in the room.`,c===1?'is':'are',[c===1?'are':'is','am'],c===1?`One ${s}: there is.`:`More than one: there are.`,i)}],f:`
Where do we cook? |cooking| in the kitchen | in the bedroom | on the roof
Where do guests sit? || in the living room | in the bathroom | on the stairs`}),
wk('Getting information','Ask: what, when, where, who, how much, how long?','information',{f:`
“Book Fair. 5 to 9 Magh. Bhrikuti Mandap. Entry free.” Where is the fair? |books| Bhrikuti Mandap | 5 Magh | a school
“Book Fair. 5 to 9 Magh. Bhrikuti Mandap. Entry free.” How much is a ticket? |books| It is free. | Rs. 5 | Rs. 9
“Book Fair. 5 to 9 Magh. Bhrikuti Mandap. Entry free.” How many days is it? |books| five | nine | one
“Wash your hands. Wear a mask. Keep apart.” What is this about? |soap| staying safe from germs | cooking | a football match
“Swimming pool closed for cleaning until Friday.” Can you swim on Wednesday? |person-swimming| No, it is closed. | Yes, all day. | Yes, at night.
“Bus to Dhulikhel: 7:00, 9:30, 12:00.” You come at 9:00. Which bus is next? |bus| 9:30 | 7:00 | 12:00
“Bus to Dhulikhel: 7:00, 9:30, 12:00.” How many buses are there? |bus| three | seven | two
How do you ask about the time? || What time does it start? | What place does it start? | Who time is it?
How do you ask about the price? || How much does it cost? | How many does it cost? | How long is it cost?
How do you ask about the length of a film? |cinema| How long is it? | How far is it? | How old is it?
Which question asks for a reason? || Why is it closed? | When is it closed? | Where is it?
Where do you look for a word’s meaning? |open-book| in a dictionary | on a calendar | on a map
Where do you find today’s news? || in a newspaper | in a dictionary | on a ruler`}),
wk('Requests','Could you ... please? Would you mind ...ing?','folded-hands',{f:`
Could you lend me your ruler? |straight-ruler| Yes, here you are. | Yes, I could yesterday. | It is a ruler.
Would you mind closing the window? |window| Not at all. | Yes, I am a window. | I closed mind.
May I borrow this book? |closed-book| Of course you may. | You are borrow. | I may a book.
Which is a polite request? || Would you help me, please? | Help me now! | You must help.
You cannot hear the teacher. You ask... || Could you speak louder, please? | Shout! | Why are you quiet?
You want to go out. You ask... |door| May I go out, please? | I go out. | Out!
Would you mind ___ the door? |door| opening | open | to opened
Could you ___ me the salt? |salt| pass | passing | passed
Sorry, I can’t. I’m using it. This means... || no, politely | yes | maybe tomorrow
Can you give me a hand? This means... |handshake| please help me | cut your hand | wave at me
You ask a shopkeeper for a pen. You say... |pen| Can I have a pen, please? | Pen! | You have a pen.
Someone asks: Could you wait? You agree. || Sure, no problem. | No, never. | I waited you.`}),
wk('Saying sorry','Say sorry, say what happened, say how you will fix it.','slightly-frowning-face',{f:`
You lost your friend’s pen. What do you say? |pen| I’m so sorry. I’ll buy you a new one. | It was an old pen. | You lost it.
You step on someone’s foot. What do you say? |foot| Oh, I’m sorry! | Move your foot. | Thank you.
“Dear Sir, I am sorry I was late today.” What is this? || an apology letter | an invitation | a story
“Dear Sir, I am sorry I was late today.” Why did the student write? || to say sorry | to ask for a prize | to sell a book
Someone says sorry to you. You say... || That’s OK. Don’t worry. | You are welcome to it. | Congratulations!
Which one is a real apology? || I’m sorry I shouted at you. | I’m sorry you are silly. | I’m not sorry.
I’m sorry ___ being late. || for | to | at
I’m sorry ___ hear that you are ill. || to | for | of
What should an apology letter have? || what you did and how you will fix it | a joke about the person | a price list
How do you begin a letter to your teacher? |envelope| Dear Madam, | Hey you, | Bye Madam,
How do you end a letter to your teacher? |envelope| Yours sincerely, | See ya, | Hello,
You cannot go to a party. You say... |party-popper| I’m sorry, I can’t come. | Your party is bad. | I came.`}),
wk('Thank you and well done','Congratulations! is for good news.','party-popper',{f:`
Your friend won a race. You say... |trophy| Congratulations! | I’m sorry to hear that. | Get well soon.
Your friend is ill. You say... |face-with-thermometer| Get well soon. | Congratulations! | Well done!
It is your friend’s birthday. You say... |birthday-cake| Many happy returns of the day! | Bad luck! | Never mind.
Someone gives you a gift. You say... |wrapped-gift| Thank you so much. It’s lovely. | Is that all? | You’re welcome.
Thank you for your help. || You’re welcome. | Congratulations. | Yes, thank.
Your cousin passed the exam. You write... || Well done on passing your exam! | Sorry you passed. | Good night.
Your friend lost the match. You say... |soccer-ball| Bad luck. You played well. | Ha, you lost! | Many happy returns.
Your friend is going on a trip. You say... |airplane| Have a safe journey! | Get well soon! | Welcome home!
Your uncle has just come from abroad. You say... || Welcome home! | Have a safe journey! | Good night.
Thank you ___ the lovely card. || for | to | of
Congratulations ___ your success! || on | in | at
It is Dashain. You write in a card... || Happy Dashain! | Sorry for Dashain. | Get well soon.
A thank-you note should say... || what you are thanking for | how old you are | the weather only`}),
wk('How much, how many','many eggs, much milk, a few eggs, a little milk','shopping-cart',{m:[
 ()=>{const c=R(0,1),n=c?pick([['onions','onion'],['tomatoes','tomato'],['eggs','egg'],['potatoes','potato'],['carrots','carrot']]):pick([['oil'],['flour'],['honey','honey-pot'],['butter','butter'],['salt','salt'],['rice','cooked-rice']]);const t=R(0,2);return t===0?q(`How ___ ${n[0]} do we need?`,c?'many':'much',[c?'much':'many','far'],c?`You can count ${n[0]}: many.`:`You cannot count ${n[0]}: much.`,n[1]):t===1?q(`We have only a ___ ${n[0]} left.`,c?'few':'little',[c?'little':'few',c?'much':'many'],c?`Count them: a few.`:`Not counted: a little.`,n[1]):q(`There ${c?'aren’t':'isn’t'} ___ ${n[0]} in the shop.`,'any',['some','a'],`After not, use any.`,n[1])},
 match([['bread','loaf'],['bananas','bunch'],['chocolate','bar'],['shoes','pair'],['flowers','bouquet'],['jam','jar'],['water','bottle'],['paper','sheet']],x=>`Which word fits best? a ___ of ${x}`,a=>`a ${a[1]} of ${a[0]}`)]}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('Making comparisons','taller than, the tallest, as tall as','elephant',{m:[
 ()=>{const [a,b,s]=pick(comp),t=R(0,2);return t===0?q(`Which one fits? A is ___ than B. (${a})`,b,[a,s],`Two things, than: ${b}.`):t===1?q(`Which one fits? It is the ___ of all. (${a})`,s,[a,b],`Three or more, the: ${s}.`):q(`Which one fits? A is as ___ as B. (${a})`,a,[b,s],`as ... as uses the plain word: ${a}.`)},
 ()=>{const N=['Asha','Bimal','Chanda'],h=shuf([128,133,137]),m=N[h.indexOf(137)],l=N[h.indexOf(128)],t=R(0,1);return q(`Asha is ${h[0]} cm, Bimal is ${h[1]} cm and Chanda is ${h[2]} cm. Who is the ${t?'tallest':'shortest'}?`,t?m:l,N.filter(x=>x!==(t?m:l)),`${t?m+' is 137':l+' is 128'} cm.`)}]}),
wk('Reading: hot and cold places','Find the words that answer the question.','snow-capped-mountain',{f:`
“The Arctic is very cold. Polar bears live there. In summer the sun never sets.” What lives there? |polar-bear| polar bears | camels | penguins
“The Arctic is very cold. Polar bears live there. In summer the sun never sets.” What happens in summer? || It is light all night. | It is dark all day. | It is hot.
“Manang is higher than Pokhara, so it is colder.” Which place is colder? |snow-capped-mountain| Manang | Pokhara | both the same
“Manang is higher than Pokhara, so it is colder.” Why is it colder? || It is higher. | It is lower. | It is smaller.
“The Terai is flatter than the hills. Farmers grow rice there.” What grows there? |sheaf-of-rice| rice | snow | tea only
“The Terai is flatter than the hills. Farmers grow rice there.” Which is flatter? || the Terai | the hills | the Himal
“Rani Mahal stands by the Kali Gandaki in Palpa.” What is Kali Gandaki? || a river | a queen | a hill
“Rani Mahal stands by the Kali Gandaki in Palpa.” Where is it? || in Palpa | in Kathmandu | in Ilam
Where do penguins live? |penguin| near the South Pole | in Nepal | in the desert
The opposite of north is... |compass| south | east | up
Which is the hottest? || a desert at noon | a snowy hill | a cool cave
Which word means very, very cold? || freezing | boiling | warm`}),
wk('Facts that are always true','Use the present simple for facts: Water boils at 100°C.','light-bulb',{m:[fill([['The Earth ___ round the sun.','goes','went','is go','globe-showing-asia-australia'],['Water ___ at 0°C.','freezes','froze','freezing','ice'],['Red pandas ___ in the mountains.','live','lives','living'],['A red panda ___ bamboo.','eats','eat','eating'],['The sun ___ in the east.','rises','rise','rising','sunrise'],['Bees ___ honey.','make','makes','making','honeybee'],['Bats ___ at night.','fly','flies','flying','bat'],['A cow ___ grass.','eats','eat','ate','cow'],['Ice ___ in the sun.','melts','melt','melting','ice'],['Magnets ___ iron.','pull','pulls','pulling','magnet'],['The moon ___ round the Earth.','goes','go','going','full-moon'],['Plants ___ sunlight.','need','needs','needing','potted-plant'],['Spiders ___ eight legs.','have','has','having','spider']])],f:`
Which one is a fact? || A week has seven days. | Monday is boring. | Blue is the best colour.
Which one is an opinion? || Mangoes taste better than apples. | Mangoes grow on trees. | A mango is a fruit.`}),
wk('Instructions: a recipe','Start with the verb: Wash, cut, mix, cook, serve.','cooking',{f:`
What do you do first with vegetables? |leafy-green| Wash them. | Eat the plate. | Serve them.
What do you do with a knife? |kitchen-knife| cut | stir | pour
What do you do with a spoon in a pot? |spoon| stir | cut | slice
“Mix flour, egg and milk. Fry both sides.” What are you making? |pancakes| pancakes | tea | salad
“Mix flour, egg and milk. Fry both sides.” What do you do after mixing? |pancakes| fry | wash | freeze
“Boil water. Add tea leaves, sugar and milk.” What are you making? |hot-beverage| tea | rice | soup
Which word shows the last step? || Finally | First | Next
Which word shows the first step? || First | Finally | After that
To take the skin off a potato is to... |potato| peel | boil | pour
To cook in very hot water is to... || boil | bake | peel
To cook in hot oil is to... || fry | freeze | boil
___ the oven before you start. || Heat | Heats | Heating
Don’t ___ the hot pan. || touch | touches | touching`}),
wk('Directions and maps','Go straight, turn left, take the first right.','world-map',{m:[
 ()=>{const D=['north','east','south','west'],i=R(0,3),r=R(0,1);return q(`You face ${D[i]} and turn ${r?'right':'left'}. Which way do you face?`,D[(i+(r?1:3))%4],[D[(i+(r?3:1))%4],D[(i+2)%4]],'Turning right goes north, east, south, west.','compass')},
 ()=>{const P=shuf(['bank','school','temple','park']),i=R(0,1);return q(`On Main Road, from west to east: ${P.join(', ')}. What is between the ${P[i]} and the ${P[i+2]}?`,`the ${P[i+1]}`,[`the ${P[i===0?3:0]}`,`the ${P[i]}`],`${P[i]}, ${P[i+1]}, ${P[i+2]}`,'world-map')}],f:`
How do I get to the post office? || Go straight and turn right. | It is an office. | By Friday.
“Take the second left.” What do you do? || pass one left turning, then turn left | turn left at once | turn right twice
The bank is on the other side of the road. It is... |bank| opposite | behind | above
What shows what the signs on a map mean? |world-map| the key | the title | the road
Go across the bridge. It means... |bridge-at-night| walk over it | swim under it | break it`}),
wk('Yesterday and long ago','ate, went, saw. After did: did not eat, did you go?','spiral-calendar',{m:[
 ()=>{const [w]=pick(who),v=pick(V);return q(`${w} ___ ${v[5]} last week.`,v[2],[v[3]===v[2]?v[0]:v[3],v[4]],`${v[0]}, ${v[2]}, ${v[3]}. Last week: ${v[2]}.`)},
 ()=>{const [w]=pick(who),v=pick(V),s=R(0,1);return s?q(`${w} didn’t ___ ${v[5]}.`,v[0],[v[2],v[1]],`After didn’t: ${v[0]}.`):q(`Did you ___ ${v[5]}?`,v[0],[v[2],v[3]],`After did: ${v[0]}.`)},
 ()=>{const v=pick(V),o=shuf(V.filter(x=>x!==v)).slice(0,2);return q(`What is the past of ${v[0]}?`,v[2],o.map(x=>x[2]),`${v[0]}, ${v[2]}, ${v[3]}`)}]}),
wk('Telling a story','Who? Where? What went wrong? How did it end?','open-book',{f:`
“A farmer hid his coins under a stone and counted them daily.” What did he hide? |coin| coins | a stone | food
“One day the coins were gone. He cried.” Why did he cry? |coin| His coins were stolen. | He was hungry. | It was raining.
“His friend said: You never used them. Count the stone!” What is the lesson? || Unused money is no better than a stone. | Stones are gold. | Never have friends.
“Melina made a snowman. In the morning it was smaller.” Why was it smaller? |snowman-without-snow| It melted. | It walked away. | It was hungry.
“Melina made a snowman. In the morning it was smaller.” What was the weather? |sun| It got warmer. | It got colder. | It got darker.
Which one starts a story best? || Once there lived a farmer. | In the end he was happy. | Therefore, he slept.
Which one ends a story best? || They lived happily after that. | Once upon a time. | One day it rained.
The people in a story are the... || characters | titles | chapters
The place and time of a story is the... || setting | moral | hero
What the story teaches is the... || moral | setting | page
Put in order: 1 He woke. 2 He ran to school. 3 ... || He met his teacher there. | He went to bed first. | He was born.
Which word joins two past events? || then | tomorrow | now`}),
wk('While it was happening','was or were + ing for the long action.','cloud-with-rain',{m:[
 ()=>{const [w,,b]=pick(who),v=pick(V.slice(0,15).filter(x=>x[0]!=='know'&&x[0]!=='see'));return R(0,1)?q(`${w} ___ ${v[4]} ${v[5]} when it rained.`,b,[b==='was'?'were':'was',b==='was'?'are':'is'],`${w} ${b} ${v[4]}.`):q(`${w} ${b} ___ ${v[5]} when the bell rang.`,v[4],[v[0],v[2]],`${b} + ing: ${v[4]}.`)}]}),
wk('Jobs and places','Say who works there and what they do.','construction-worker',{m:[
 match([['a pilot','flies planes'],['a baker','makes bread'],['a librarian','looks after books'],['a journalist','writes news'],['a plumber','mends water pipes'],['a carpenter','makes wooden things'],['a cobbler','mends shoes'],['a dentist','takes care of teeth'],['a photographer','takes pictures'],['an engineer','plans bridges and roads'],['a vet','treats animals']],x=>`What does ${x} do?`,a=>`${a[0][0].toUpperCase()+a[0].slice(1)} ${a[1]}.`),
 match([['a doctor','hospital'],['a teacher','school'],['a farmer','field'],['a waiter','restaurant'],['a judge','court'],['an actor','theatre'],['a potter','pottery workshop'],['a cashier','bank']],x=>`Where does ${x} work?`,a=>`${a[0][0].toUpperCase()+a[0].slice(1)}: ${a[1]}.`)],f:`
“The International Mountain Museum is in Pokhara.” What can you learn about there? |snow-capped-mountain| mountains and climbers | sea ships | robots only
A person who climbs mountains is a... || mountaineer | musician | miner`}),
wk('At the shop','Can I help you? How much is it? Here you are.','convenience-store',{f:`
Can I help you? || Yes, I’d like a kilo of apples. | Yes, you are help. | No, I can’t swim.
How much are these shoes? |running-shoe| They are Rs. 900. | It is Rs. 900. | They are blue.
How much is this cap? |billed-cap| It is Rs. 200. | They are Rs. 200. | It is big.
It is too expensive. You ask... || Do you have a cheaper one? | Do you have a dearer one? | Is it raining?
The shirt is too small. You ask... |t-shirt| Do you have a bigger one? | Do you have a smaller one? | What time is it?
Would you like anything else? || No, that’s all, thanks. | Yes, I am. | I like else.
You pay and get money back. It is... |coin| change | a bill | a price
The paper that shows what you paid is a... |receipt| receipt | recipe | record
Can I try it on? This is about... |t-shirt| clothes | milk | a newspaper
You want to know the price. You ask... || How much does it cost? | How many does it cost? | What does it eat?
50% off means... |label| half price | double price | free
Where do you pay? || at the counter | on the shelf | in the bag`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('Giving reasons','because + reason. so + result. to + purpose.','light-bulb',{m:[fill([['She took a coat ___ it was cold.','because','so','but','coat'],['It was cold, ___ she took a coat.','so','because','or','coat'],['He went to the shop ___ buy milk.','to','for','because','glass-of-milk'],['I didn’t go out ___ of the rain.','because','so','due','cloud-with-rain'],['The goose was special ___ it was golden.','because','so','or'],['The road was closed, ___ the bus turned back.','so','because','or','bus'],['We use a torch ___ see in the dark.','to','for','so','flashlight'],['She was tired ___ she kept walking.','but','because','or'],['Tie your shoes ___ you may fall.','or','so','because','running-shoe'],['He is late ___ his bicycle broke.','because','so','but','bicycle'],['I was hungry, ___ I ate two rotis.','so','because','but','flatbread'],['___ it was raining, we played outside.','Although','Because','So','cloud-with-rain']])],f:`
Why did you open the window? |window| Because it was hot. | So it was hot. | It is a window.
Why do people plant trees? |deciduous-tree| To keep the air clean. | To make noise. | Because trees are cars.
Why did everyone stick to the golden goose? || Because they were greedy to touch it. | Because it was raining. | To fly.`}),
wk('Writing an email','To, subject, greeting, message, closing.','e-mail',{f:`
Where do you write the person’s email address? |e-mail| in the To box | in the message | at the end
What does the subject line tell? |e-mail| what the email is about | your age | the weather
Which subject fits an email about a picnic? || Picnic on Saturday | Hello hello | Maths marks
How do you start an email to a friend? || Hi Anil, | Yours faithfully, | The end
How do you end an email to a friend? || Best wishes, | Dear friend, | Subject:
You send a photo with the email. It is an... |camera| attachment | address | alarm
What should you do before you press Send? || check the spelling | close your eyes | delete it
“Hi Rina, I’m in Ilam. The tea gardens are green. Miss you, Dev.” Who wrote it? || Dev | Rina | Ilam
“Hi Rina, I’m in Ilam. The tea gardens are green. Miss you, Dev.” What is green? || the tea gardens | Rina | the sky
Someone you don’t know emails you a strange link. You... |warning| tell an adult and don’t open it | open it at once | send your address
Which one is polite in an email? || Could you please send me the notes? | SEND NOTES NOW | Notes!!!
To answer an email, you press... || Reply | Delete | Print`}),
wk('Describing people','has got, is, wears: She has got curly hair.','busts-in-silhouette',{m:[
 ()=>{const [w,,,h]=pick(who.slice(0,8)),e=pick(['long hair','brown eyes','a kind smile','a red cap']);return q(`${w} ___ got ${e}.`,h,[h==='has'?'have':'has','is'],`${w} ${h} got.`)},
 fill([['He always helps people. He is ___.','helpful','lazy','rude'],['She tells the truth. She is ___.','honest','noisy','careless'],['He never gives up. He is ___.','hard-working','lazy','shy'],['She shares her food. She is ___.','generous','selfish','angry'],['He is not afraid of the dark. He is ___.','brave','weak','greedy'],['She does not talk much to new people. She is ___.','shy','loud','cruel'],['He makes everyone laugh. He is ___.','funny','boring','sad'],['She ___ glasses.','wears','wear','wearing','glasses'],['She has ___ hair. It is not straight.','curly','kind','heavy']])],f:`
What does she look like? || She is tall with short hair. | She likes tea. | She looks at me.
What is he like? || He is kind and friendly. | He likes cricket. | He is my like.`}),
wk('What I can do','can, could, be able to, be good at','flexed-biceps',{m:[
 fill([['She is good ___ singing.','at','in','on','microphone'],['He ___ swim when he was four.','could','can','cans','person-swimming'],['I am able ___ read a map.','to','at','for','world-map'],['They ___ able to win.','were','was','is','trophy'],['She can ___ two languages.','speak','speaks','speaking'],['We ___ see the hills because of fog.','couldn’t','can','could','foggy'],['Paralympic runners ___ run very fast.','can','cans','are can'],['My phone can ___ photos.','take','takes','taking','mobile-phone'],['A blind person can ___ with fingers. It is Braille.','read','reads','reading'],['He isn’t able to ___ today. His leg hurts.','run','runs','running'],['___ you play the madal?','Can','Are','Is','long-drum'],['She can’t ___ the box. It is heavy.','lift','lifts','lifting','package']])],f:`
What are the Paralympic Games? || sports for athletes with disabilities | a cooking show | a school test
What can we learn from Paralympic athletes? |1st-place-medal| Never give up. | Never try. | Sport is bad.
Can you ride a bicycle? |bicycle| Yes, I can. | Yes, I ride can. | Yes, I am.`}),
wk('I agree, I disagree','Give your opinion and one reason.','speech-balloon',{f:`
A joint family is fun. You agree. You say... || I agree. You always have a friend. | I don’t think so. | What is it?
Phones are bad for children. You partly agree. You say... |mobile-phone| Yes, but they can also help us learn. | Phones are phones. | I am a phone.
Homework is useful. You disagree. You say... || I’m not sure I agree. | You’re right. | Exactly.
Which one agrees strongly? || I couldn’t agree more. | I don’t agree. | I’m not sure.
Which one disagrees politely? || I see your point, but I don’t agree. | That’s stupid. | Be quiet.
I like cricket. (You too) |cricket-game| So do I. | Neither do I. | So am I.
I don’t like onions. (You too) |onion| Neither do I. | So do I. | So am I.
I can swim. (You too) || So can I. | So do I. | Neither can I.
I’m tired. (You too) || So am I. | So do I. | Neither am I.
I haven’t seen it. (You too) || Neither have I. | So have I. | So do I.
Which one gives an opinion? || In my view, trees matter most. | Trees have roots. | It is 4 o’clock.
What do you think ___ this painting? |framed-picture| of | on | in`}),
wk('Future plans','going to = plan. will = guess or promise.','rocket',{m:[
 ()=>{const [w,b]=pick(who),v=pick(V);return R(0,1)?q(`${w} ___ going to ${v[0]} ${v[5]} next week.`,b,['am','is','are'].filter(x=>x!==b),`${w} ${b} going to.`):q(`${w} will ___ ${v[5]} tomorrow.`,v[0],[v[1],v[2]],`After will: ${v[0]}.`)}],f:`
Look at those clouds! |cloud-with-rain| It’s going to rain. | It rained. | It rains yesterday.
I promise I ___ tell anyone. || won’t | don’t | didn’t
What will people need to live on Mars? |ringed-planet| air, water and food | a bicycle bell | a school tie
Will people live on Mars one day? || Perhaps they will. | Perhaps they did. | Yes, they were.
What are you going to do on Saturday? || I’m going to visit a museum. | I went to a museum. | I going museum.`}),
wk('Have you ever...?','have or has + eaten, seen, gone','check-mark-button',{m:[
 ()=>{const [w,,,h]=pick(who),v=pick(V);return R(0,1)?q(`${w} ___ ${v[3]} ${v[5]}.`,h,[h==='has'?'have':'has','is'],`${w} ${h} ${v[3]}.`):q(`${w} ${h} just ___ ${v[5]}.`,v[3],[v[2]===v[3]?v[1]:v[2],v[0]],`${v[0]}, ${v[2]}, ${v[3]}. After ${h}: ${v[3]}.`)}],f:`
Have you ever been to Lumbini? || Yes, I have. | Yes, I did been. | Yes, I am.
I have lived here ___ 2020. || since | for | from in
I have lived here ___ five years. || for | since | at`}),
wk('at, on, in','at 6 o’clock, on Monday, in June','calendar',{m:[()=>{const L=[['at',['six o’clock','noon','night','midnight','half past two']],['on',['Monday','my birthday','5 Magh','Saturday morning','New Year’s Day']],['in',['June','winter','2080','the morning','the holidays']]],[p,o]=pick(L);return q(`We will meet ___ ${pick(o)}.`,p,['at','on','in'].filter(x=>x!==p),'Clock time: at. Days and dates: on. Months, seasons and years: in.')}],f:`
Which season comes after winter? |cherry-blossom| spring | autumn | summer
The leaves fall in... |fallen-leaf| autumn | spring | summer
Which month comes after July? || August | June | September`}),
wk('Isn’t it? Aren’t you?','is → isn’t it? isn’t → is it?','red-question-mark',{m:[fill([['It is cold today, ___','isn’t it?','is it?','doesn’t it?'],['You are Nepali, ___','aren’t you?','are you?','isn’t you?'],['She can swim, ___','can’t she?','can she?','doesn’t she?'],['They were late, ___','weren’t they?','were they?','didn’t they?'],['He isn’t ill, ___','is he?','isn’t he?','does he?'],['You like tea, ___','don’t you?','do you?','aren’t you?'],['She lives here, ___','doesn’t she?','does she?','isn’t she?'],['They went home, ___','didn’t they?','did they?','weren’t they?'],['You don’t smoke, ___','do you?','don’t you?','are you?'],['He has a cat, ___','doesn’t he?','does he?','isn’t he?'],['We will win, ___','won’t we?','will we?','don’t we?'],['She didn’t come, ___','did she?','didn’t she?','was she?'],['You can’t drive, ___','can you?','can’t you?','do you?']])]}),
wk('Word building','un + happy = unhappy. help + ful = helpful.','puzzle-piece',{m:[
 match([['happy','unhappy'],['kind','unkind'],['possible','impossible'],['polite','impolite'],['honest','dishonest'],['agree','disagree'],['correct','incorrect'],['safe','unsafe'],['tidy','untidy'],['obey','disobey']],x=>`Which word is the opposite of ${x}?`,a=>`${a[0]}, ${a[1]}`),
 fill([['A person who teaches is a ___.','teacher','teachor','teachist'],['A person who acts is an ___.','actor','acter','actist'],['Full of care: ___','careful','careless','carely'],['With no home: ___','homeless','homeful','homely'],['In a quick way: ___','quickly','quicky','quicker'],['Full of beauty: ___','beautiful','beautyless','beautily'],['A person who paints is a ___.','painter','paintor','paintist'],['A person who plays the guitar is a ___.','guitarist','guitarer','guitaror','guitar'],['In a happy way: ___','happily','happyly','happyness']]),
 ()=>{const [a,x,y]=pick([['necessary','neccesary','necesary'],['believe','beleive','belive'],['neighbour','nieghbour','neighber'],['restaurant','resturant','restaurent'],['knowledge','knowlege','nowledge'],['favourite','favorate','favourit'],['environment','enviroment','envirnment'],['government','goverment','governmant'],['separate','seperate','seprate'],['receive','recieve','receve'],['beginning','begining','beggining'],['science','sience','scince']]);return q('Which spelling is right?',a,[x,y],`${[...a].join('-')} spells ${a}.`)}]})
];
}
