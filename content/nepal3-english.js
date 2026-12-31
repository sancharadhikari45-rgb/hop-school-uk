/* NEPAL CLASS 3 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Follows the ten themes of Nepal's Class 3 English curriculum. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(103,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const EN = 'zero one two three four five six seven eight nine ten eleven twelve'.split(' '), TE = [,,'twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const word = k => k === 100 ? 'one hundred' : TE[Math.floor(k/10)]+(k%10 ? '-'+EN[k%10] : '');
const three = (lo,hi) => { const s = new Set; while (s.size < 3) s.add(R(lo,hi)); return [...s] };
const who = [['I',0],['You',1],['We',1],['They',1],['He',2],['She',2],['Maya',2],['Bikash',2],['My father',2],['The girls',1]];
const past = [['go','went','to Pokhara'],['eat','ate','momos'],['see','saw','a rhino'],['buy','bought','a kite'],['take','took','a photo'],['give','gave','her a flower'],['make','made','a paper boat'],['write','wrote','a letter'],['drink','drank','lassi'],['come','came','home late'],['play','played','cricket'],['visit','visited','my uncle'],['climb','climbed','a hill'],['sing','sang','a song']];
const comp = [['tall','taller','tallest'],['small','smaller','smallest'],['big','bigger','biggest'],['fast','faster','fastest'],['long','longer','longest'],['old','older','oldest'],['heavy','heavier','heaviest'],['cold','colder','coldest'],['short','shorter','shortest'],['strong','stronger','strongest']];

COURSE[103].english = [
/* ---- first term ---- */
wk('Good morning, good evening','Good evening is hello. Good night is goodbye.','waving-hand',{f:`
It is 7 in the evening. You meet your aunt. You say... |sunset| Good evening. | Good night. | Good morning.
You are going to sleep. You say... |bed| Good night. | Good evening. | Good afternoon.
How are you today? || I am very well, thank you. | I am in Class 3. | It is Friday.
You meet someone for the first time. You say... |handshake| Nice to meet you. | See you again. | Good night.
This is my friend, Nima. You say... || Hello, Nima. | Goodbye, Nima. | Sorry, Nima.
Have a good day! || Thank you. You too. | I am nine. | No, it isn’t.
Your guest leaves. You say... |house| Goodbye. Come again. | Hello. Come in. | Who are you?
See you on Monday! || Yes, see you! | I am Monday. | It is a bag.
How is your mother? || She is fine, thank you. | She is my mother. | He is fine.
How are your brothers? || They are fine. | He is fine. | I am fine.
It is 1 o’clock in the day. You say... |sun| Good afternoon. | Good morning. | Good night.
Where are you from? || I am from Nepal. | I am fine. | I am eight.
What class are you in? || I am in Class 3. | I am at home. | I am fine.
Welcome to Nepal! || Thank you very much. | Good night. | I am sorry.
You meet your teacher at the gate. You say... || Good morning, teacher. | Bye, teacher. | Sit down, teacher.`}),
wk('What do they do?','My mother is a teacher. She teaches children.','health-worker',{v:`
farmer|farmer|किसान
teacher|teacher|शिक्षक
health-worker|nurse|नर्स
|tailor|दर्जी
|carpenter|सिकर्मी
|driver|चालक
pilot|pilot|विमान चालक
|barber|हजाम
mechanic|mechanic|मिस्त्री`,m:[
 ()=>{const L=[['A teacher','teaches children'],['A farmer','grows food'],['A tailor','sews clothes'],['A driver','drives a bus'],['A carpenter','makes tables'],['A pilot','flies a plane'],['A nurse','looks after sick people'],['A barber','cuts hair'],['A mechanic','mends cars'],['A cook','cooks food']],[a,x,y]=shuf(L);return q(`What does ${a[0].toLowerCase()} do?`,`${a[0]} ${a[1]}.`,[`${a[0]} ${x[1]}.`,`${a[0]} ${y[1]}.`],`${a[0]} ${a[1]}.`)}],f:`
What does your father do? || He is a driver. | He is tall. | He is at home.
What does your mother do? || She is a teacher. | He is a teacher. | She is nice.
What do you want to be? || I want to be a doctor. | I am eight. | I like tea.`}),
wk('My home and family','A joint family has grandparents, uncles and aunts too.','houses',{v:`
|uncle|काका
|aunt|काकी
|cousin|काकाको छोरा वा छोरी
old-man|grandfather|हजुरबुबा
old-woman|grandmother|हजुरआमा
|parents|आमाबुबा
|kitchen|भान्छा
|garden|बगैँचा`,f:`
Parents and two children live together. It is a... || small family | big city | long road
Grandparents, uncles, aunts and children live together. It is a... || joint family | small bag | new school
My father’s father is my... |old-man| grandfather | uncle | cousin
My uncle’s son is my... || cousin | father | aunt
My mother’s sister is my... || aunt | uncle | cousin
How many people are there in your family? || There are six. | It is six o’clock. | I am six.`}),
wk('Who does what at home?','He cooks. They cook. Add s after he, she or one name.','broom',{m:[
 ()=>{const [w,k]=pick(who),[v,vs,e,p]=pick([['cook','cooks','rice','cooked-rice'],['sweep','sweeps','the floor','broom'],['wash','washes','the clothes','soap'],['water','waters','the plants','potted-plant'],['fetch','fetches','water','bucket'],['feed','feeds','the hens','chicken'],['make','makes','the bed','bed'],['clean','cleans','the window','window'],['carry','carries','the bag','shopping-bags']]),o=k===2;return q(`${w} ___ ${e} every day.`,o?vs:v,[o?v:vs,v+'ing'],[o?`With he, she or one name, use ${vs}.`:`With I, you, we and they, use ${v}.`],p)},
 ()=>{const [w,k]=pick(who),e=pick(['cook rice','sweep the floor','feed the hens','wash the plates']),o=k===2;return q(`${w} ___ ${e} at night.`,o?'does not':'do not',[o?'do not':'does not','is not'],o?'He, she or one name: does not.':'I, you, we and they: do not.')}]}),
wk('Tomorrow','Use will for tomorrow: I will go to Pokhara.','airplane',{m:[
 ()=>{const [w]=pick(who),[v,p,e]=pick(past),t=pick(['tomorrow','next week','next Saturday','next month']);return q(`${w} ___ ${e.replace('my uncle','the zoo').replace('her a flower','some flowers')} ${t}.`,`will ${v}`,[p,`will ${p}`],`${t} has not come yet: will ${v}.`)},
 ()=>{const f=R(0,1),t=f?pick(['tomorrow','next week','next year']):pick(['yesterday','last week','last year']);return q(`Which word goes with “${t}”?`,f?'will go':'went',[f?'went':'will go','going'],f?'It is in the future, so use will.':'It is over, so use went.')}],f:`
What will you do on Saturday? || I will visit my uncle. | I visited my uncle. | I am an uncle.
Will it rain tomorrow? |cloud-with-rain| Yes, it will. | Yes, it did. | Yes, it was.
Will you help me? || Yes, I will. | Yes, I was. | No, I did.`}),
wk('I’m sorry','Say sorry when you make a mistake. Say excuse me to pass.','folded-hands',{f:`
You break your friend’s pencil. You say... |pencil| I’m sorry. | Well done! | Good night.
You want to walk past someone. You say... || Excuse me. | Goodbye. | Well done.
You come late to class. You say... |alarm-clock| Sorry, I’m late. | See you later. | You’re welcome.
Your friend says sorry. You say... || That’s all right. | Go away. | Thank you, bye.
You did not hear the teacher. You say... |ear| Sorry? Could you say it again? | Be quiet. | Well done.
You spill water on the floor. You say sorry and... |droplet| clean it | run away | laugh
Someone says thank you. You say... || You’re welcome. | I’m sorry. | Good night.
You forgot your homework. You say... |notebook| Sorry, I forgot my homework. | I am homework. | It is Monday.
You step on a foot in the bus. You say... |bus| Oh, I’m sorry! | Good morning! | Yes, please.
You want to ask a question. You say... || Excuse me, teacher. | Hey you! | Goodbye, teacher.
Which one is polite? || Please give me the book. | Give me that! | Book, now!
Which one is polite? || Could you help me, please? | Help me now! | You must help!
Someone is ill. You say... |face-with-thermometer| I’m sorry to hear that. | That’s great! | Well done!
You call a wrong number. You say... |telephone| Sorry, wrong number. | Hello, mother. | Who are you?`}),
wk('Quarter past, quarter to','15 minutes after is quarter past. 15 minutes before is quarter to.',()=>KIT.clock(3,15),{m:[
 ...Array(2).fill(()=>{const h=R(1,11),m=pick([0,15,30,45]),n=x=>EN[x],S={0:`${n(h)} o’clock`,15:`quarter past ${n(h)}`,30:`half past ${n(h)}`,45:`quarter to ${n(h+1)}`},o=shuf([0,15,30,45].filter(x=>x!==m)).slice(0,2);return q('What time is it?',`It’s ${S[m]}.`,o.map(x=>`It’s ${S[x]}.`),{0:'The long hand is on 12: o’clock.',15:'The long hand is on 3: quarter past.',30:'The long hand is on 6: half past.',45:'The long hand is on 9: quarter to the next hour.'}[m],KIT.clock(h,m))}),
 ()=>{const h=R(1,11),m=pick([5,10,20]),t=R(0,1),w={5:'five',10:'ten',20:'twenty'}[m];return q('What time is it?',t?`${w} to ${EN[h+1]}`:`${w} past ${EN[h]}`,[t?`${w} past ${EN[h+1]}`:`${w} to ${EN[h]}`,t?`${w} to ${EN[h]}`:`${w} past ${EN[h+1]}`],t?`${m} minutes are left before ${h+1}.`:`${m} minutes have gone after ${h}.`,KIT.clock(h,t?60-m:m))}]}),
wk('My Saturday','First I get up. Then I wash. After that I eat.','sunrise',{f:`
First I get up. ___ I brush my teeth. |toothbrush| Then | Under | Yesterday
I wash my hands ___ lunch, not after. |soap| before | under | behind
We brush our teeth ___ dinner, then we sleep. || after | in | under
We have breakfast in the... |sunrise| morning | evening | night
We have dinner in the... |cooked-rice| evening | morning | noon
Every day means... || all the days | one day | no day
Never means... || not at any time | every day | on Monday
I always say thank you. I say it... || every time | never | once a year
In Nepal, schools are closed on... || Saturday | Monday | Wednesday
There is no school today, so I ___ at home. || stay | stays | staying
I get up ___ six o’clock. |alarm-clock| at | on | in
We play football ___ Saturday. |soccer-ball| on | at | in
My birthday is ___ June. |birthday-cake| in | at | on
I sleep ___ night. |crescent-moon| at | on | in
What do you do on Saturday? || I help my parents. | I am Saturday. | It is a holiday bag.`}),
wk('May I come in?','Ask with May I or Can I. Answer: Yes, of course.','door',{f:`
You are at the classroom door. You say... |door| May I come in, teacher? | I come in now. | Come in, teacher.
May I come in? || Yes, come in. | Yes, I am. | No, it wasn’t.
Can I sit here? || Yes, of course. | Yes, I sit. | Yes, it is a chair.
You need the toilet in class. You say... |toilet| May I go to the toilet? | Go to the toilet! | I am a toilet.
You want to use a friend’s eraser. You say... || Can I use your eraser? | Use my eraser. | It is an eraser.
Can I play here? You must say no. |no-entry| No, I’m sorry. You can’t. | No, I play. | No, she isn’t.
May I drink some water? |droplet| Yes, of course. | Yes, I drank. | Yes, it is water.
You want to open the window. You say... |window| May I open the window? | The window opens me. | Close the door.
Can I borrow your book? || Yes, here you are. | Yes, I am a book. | You borrow me.
Which one asks for permission? || May I go out? | I went out. | Go out.
Which one asks for permission? || Can I take this pen? | This is a pen. | I took the pen.
___ I ask a question? || May | Am | Do am
Can ___ sit with you? || I | me | my
You finished your work early. You ask... || May I read a book? | I read a book? | Read me, book!`}),
wk('Well done!','Say something kind when a friend does well.','trophy',{f:`
Your friend wins a race. You say... |trophy| Congratulations! | I’m sorry. | Good night.
Your friend draws a lovely picture. You say... |artist-palette| What a lovely picture! | It is late. | Go away.
It is your friend’s birthday. You say... |birthday-cake| Happy birthday! | Well, goodbye. | Get well soon.
Your sister sings well. You say... |microphone| You sing very well! | You are a bird. | Sing? No.
Your friend is ill. You say... |face-with-thermometer| Get well soon. | Well done! | Happy new year!
It is the first day of Baisakh. You say... |calendar| Happy new year! | Good night! | I’m sorry!
Your friend is going on a trip. You say... |bus| Have a nice trip! | Get well soon! | Happy birthday!
Someone says “Well done!” to you. You say... || Thank you. | I’m sorry. | Go away.
Your friend did not win. You say... || Good try! You will do better next time. | You are bad. | Ha ha!
Your friend has a test tomorrow. You say... |memo| Good luck! | Good night, test! | Happy test day!
“Congratulations” is for... || something good | a mistake | a lost pen
Which one is praise? || Your writing is very neat. | Your shoes are dirty. | Where is your bag?
Which one is praise? || You ran so fast! | Sit down. | It is raining.
It is Dashain. You say... || Happy Dashain! | Sorry, Dashain! | Good night, Dashain!`}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('School rules','Use must for a rule. Use don’t for things we should not do.','school',{s:`
Which one must we do at school? | come on time, listen to the teacher, wear a clean uniform, wait in a line | It is a good school rule.
Which one must we not do at school? | run on the stairs, write on the walls, push others, tear books | It hurts people or things.`,f:`
___ shout in the library. |books| Don’t | Do | Must
We ___ wash our hands before lunch. |soap| must | mustn’t | aren’t
You ___ cheat in a test. || mustn’t | must | are
Please ___ the line. || stand in | tear | shout
___ your rubbish in the bin. |wastebasket| Put | Eat | Don’t
___ late for school. |alarm-clock| Don’t be | Be | Must
Why do we have rules? || To keep everyone safe | To make us sad | To waste time`}),
wk('Taller, bigger, faster','Two things: taller than. Three or more: the tallest.','giraffe',{m:[
 ()=>{const C=pick(comp),[a,b]=shuf(['Maya','Bikash','Nima','Sita','Ram']);return q(`${a} is ___ than ${b}.`,C[1],[C[0],C[2]],`Two people, so ${C[1]} than.`)},
 ()=>{const C=pick(comp);return q(`This is the ___ one of all.`,C[2],[C[0],C[1]],`Out of all of them: the ${C[2]}.`)},
 ()=>{const [a,x,y]=shuf(comp);return q(`${a[0]}, ___, ${a[2]}`,a[1],['more '+a[0]+'er',x[1]],`${a[0]}, ${a[1]}, ${a[2]}`)}],f:`
An elephant is ___ than a cat. |elephant| bigger | smaller | shorter
A rabbit is ___ than a tortoise. |rabbit| faster | slower | older
The highest mountain in the world is... |mountain| Mount Everest | Phewa Lake | Swayambhu Hill
A river is ___ than a stream. || wider | thinner | smaller`}),
wk('Seasons','Spring is warm. Summer is hot. Autumn is clear. Winter is cold.','cherry-blossom',{v:`
cherry-blossom|spring|वसन्त
sun|summer|गर्मी
maple-leaf|autumn|शरद
snowflake|winter|जाडो
cloud-with-rain|rain|वर्षा
|cloudy|बादल लागेको
|warm|न्यानो`,f:`
In winter we wear... |coat| warm clothes | thin shirts | no shoes
Dashain comes in... || autumn | winter | spring
Rhododendrons bloom in... |hibiscus| spring | winter | the rainy season
In the rainy season we need an... |cloud-with-rain| umbrella | ice cream | oven
Rice is planted in the... |sheaf-of-rice| rainy season | winter | dry season
Which season is the coldest? || winter | summer | spring
What is the weather like today? || It is sunny. | It is Sunday. | It is seven.`}),
wk('Turn left, turn right','Go straight. Turn left. It is next to the bank.','compass',{f:`
Which arrow shows left? || ← | → | ↑
Which arrow shows right? || → | ← | ↓
Which arrow shows go straight? || ↑ | ← | ↓
You want to find the bus park. You ask... |bus-stop| Excuse me, where is the bus park? | Are you a bus park? | I am the bus park.
Go ___. Do not turn. || straight | left | right
The shop is between the bank and the school. It is... || in the middle | far away | on the roof
The temple is next to the school. It is... |hindu-temple| very near the school | under the school | far from the school
The hospital is opposite the park. It is... |hospital| across the road from it | inside it | under it
At the traffic lights, ___ right. |horizontal-traffic-light| turn | sit | eat
Someone shows you the way. You say... || Thank you for your help. | Good night. | You turn left.
How far is the school? || It is ten minutes on foot. | It is ten years old. | It is a school.
You face north and turn right. Now you face... |compass| east | west | south
You face north and turn left. Now you face... |compass| west | east | south
The sun rises in the... |sunrise| east | west | north`}),
wk('People and places','Use words that tell what we can see.','snow-capped-mountain',{s:`
Which word tells about a person? | kind, honest, clever, friendly | A person can be this.
Which word tells about a place? | crowded, narrow, rocky, wide | A road or a town can be this.`,f:`
Pokhara is a ___ city by a lake. || beautiful | angry | hungry
Our street is full of people. It is... || crowded | empty | sleepy
The village has no noise. It is... |hut| quiet | loud | hot
He always tells the truth. He is... || honest | lazy | tall
She helps everybody. She is... || kind | rude | old
What does he look like? || He is tall and thin. | He likes tea. | He is at home.
Mustang is dry and windy. It has little... |desert| rain | sand | wind
There ___ a big market in our town. || is | are | am
There ___ many trekkers in the hills. |hiking-boot| are | is | am`}),
wk('My, your, his, her','This is my bag. That is her bag.','backpack',{m:[
 ...Array(2).fill(()=>{const L=[['I','my'],['You','your'],['He','his'],['She','her'],['We','our'],['They','their']],[a,x,y]=shuf(L),[t,p]=pick([['bag','backpack'],['pen','pen'],['kite','kite'],['book','closed-book'],['cap','billed-cap']]);return q(`${a[0]} ${['He','She'].includes(a[0])?'has':'have'} a ${t}. It is ___ ${t}.`,a[1],[x[1],y[1]],`${a[0]} goes with ${a[1]}.`,p)}),
 ()=>{const [w,k]=pick(who),t=pick(['a new bag','two pens','a red cap','a long ruler']);return q(`${w} ___ ${t}.`,k===2?'has':'have',[k===2?'have':'has','having'],k===2?'He, she or one name: has.':'I, you, we and they: have.')}],f:`
Whose pencil is this? |pencil| It is Maya’s pencil. | It is a pencil. | Maya is a pencil.
Whose are these shoes? |running-shoe| They are my shoes. | It is my shoe. | I am shoes.`}),
wk('Numbers 51 to 100','Seventy-six is 70 and 6.','input-numbers',{m:[
 ()=>{const [a,x,y]=three(51,100);return q(`Which number is ${word(a)}?`,a,[x,y],`${word(a)} is ${a}.`)},
 ()=>{const [a,x,y]=three(51,100);return q(`How do we write ${a}?`,word(a),[word(x),word(y)],`${a} is ${word(a)}.`)},
 ()=>{const a=R(51,97);return q(`What comes after ${word(a)}?`,word(a+1),[word(a-1),word(a+2)],`${a}, ${a+1}`)}]}),
wk('Clothes and things','One dress, two dresses. One knife, two knives.','dress',{m:[
 ...Array(2).fill(()=>{const [s,p,w]=pick([['dress','dresses','dresss'],['box','boxes','boxs'],['glass','glasses','glasss'],['baby','babies','babys'],['leaf','leaves','leafs'],['knife','knives','knifes'],['child','children','childs'],['man','men','mans'],['woman','women','womans'],['foot','feet','foots'],['tooth','teeth','tooths'],['mouse','mice','mouses'],['sock','socks','sockes'],['brush','brushes','brushs'],['story','stories','storys']]);return q(`One ${s}, two...`,p,[w,s],`The word for more than one ${s} is ${p}.`)})],v:`
dress|dress|फ्रक
coat|coat|कोट
scarf|scarf|गलबन्दी
gloves|gloves|पन्जा
|blanket|कम्बल
|cupboard|दराज
key|key|साँचो`}),
wk('Was and were','I was, he was. You were, we were, they were.','calendar',{m:[
 ...Array(2).fill(()=>{const [w,k]=pick(who),e=pick(['at home yesterday','happy last night','in Pokhara last week','late yesterday','at the fair last month']),a=k===1?'were':'was';return q(`${w} ___ ${e}.`,a,[a==='was'?'were':'was','will'],a==='was'?'I, he, she or one name: was.':'You, we and they: were.')})],f:`
Where were you yesterday? || I was at home. | I am at home. | I will be at home.
Was it cold last night? |cold-face| Yes, it was. | Yes, it is. | Yes, it will.
Were they at school on Sunday? || No, they weren’t. | No, they won’t. | No, it isn’t.
It ___ my birthday last week. |birthday-cake| was | is | were`}),
wk('Last month','We went for a picnic last month.','camping',{m:[
 ()=>{const [v,p,e]=pick(past),t=pick(['last month','yesterday','last week']);return q(`We ___ ${e} ${t}.`,p,[v,`will ${v}`],`${t} is over: ${v} changes to ${p}.`)},
 ()=>{const [v,p,e]=pick(past.filter(x=>!/my|her/.test(x[2])));return q(`Did you ___ ${e}?`,v,[p,v+'ing'],`After did, use ${v}.`)},
 ()=>{const [v,p]=pick(past),o=shuf(past.filter(x=>x[0]!==v)).slice(0,2);return q(`Today I ${v}. Yesterday I...`,p,o.map(x=>x[1]),`${v} changes to ${p}.`)}],f:`
Did you go to the zoo? || Yes, I did. | Yes, I do. | Yes, I am.
What did you do yesterday? || I flew a kite. | I will fly a kite. | I fly a kite.`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('Festivals and music','The madal, the sarangi and the flute are musical instruments.','long-drum',{v:`
long-drum|drum|ढोल
flute|flute|बाँसुरी
guitar|guitar|गितार
bell|bell|घण्टी
diya-lamp|lamp|बत्ती
|festival|चाड
|dance|नाच्नु
|garland|माला`,f:`
We blow a... |musical-note| flute | drum | guitar
We beat a... |musical-note| drum | flute | sarangi
When is Tihar? || In autumn | In summer | At night only
In Lhosar people wear ___ clothes. || new | wet | torn
On Mother’s Day we give our mother... |bouquet| love and gifts | homework | a bill
We ___ our house before Dashain. |broom| clean | break | forget`}),
wk('On the telephone','Hello! This is Maya. Can I speak to Nima, please?','telephone',{f:`
You call Nima. You say first... |telephone| Hello! This is Maya. | Goodbye. | Who is Maya?
You want to talk to Nima. You say... || Can I speak to Nima, please? | Nima! Now! | Nima is speaking.
Nima is not at home. His sister says... || Sorry, he is not here. | He is Nima. | I am the phone.
Can I take your message? || Yes, please tell him I called. | Yes, I am a message. | No, it is red.
You want the caller to wait. You say... || Hold on, please. | Go away. | Run fast, please.
Who is speaking, please? || This is Maya. | I am speaking English. | It is a phone.
You did not hear well. You say... |ear| Could you speak louder, please? | Stop talking. | Bye, bye, bye.
The call ends. You say... || Thank you. Goodbye. | Hello! | Who is it?
A stranger on the phone asks where you live. You... || do not tell and call a grown-up | tell the address | send a photo
Which one do we use to send an email? |e-mail| a computer | a drum | a spoon
We read news in a... |newspaper| newspaper | notebook | lunch box
We watch a film on... |television| television | radio | paper
A message on a mobile phone is a... |mobile-phone| text | table | tail
Who brings a letter to your house? |envelope| a postman or postwoman | a pilot | a barber`}),
wk('Milk or tea?','Do you like milk or tea? I like milk.','glass-of-milk',{m:[
 ...Array(2).fill(()=>{const L=[['milk','glass-of-milk'],['tea','teacup-without-handle'],['rice','cooked-rice'],['bread','bread'],['mangoes','mango'],['bananas','banana'],['fish','fish'],['eggs','egg'],['cricket','cricket-game'],['football','soccer-ball']],[a,b,x]=shuf(L);return q(`Do you like ${a[0]} or ${b[0]}?`,`I like ${a[0]}.`,['Yes, I do.',`I like ${x[0]}.`],`Pick one of the two: ${a[0]} or ${b[0]}.`,a[1])}),
 ()=>{const [w,k]=pick(who.filter(x=>x[0]!=='I'));return q(`___ ${/^(Maya|Bikash)$/.test(w)?w:w.toLowerCase()} like tea or coffee?`,k===2?'Does':'Do',[k===2?'Do':'Does','Is'],k===2?'He, she or one name: Does.':'You, we and they: Do.')}],f:`
Is it a cat or a dog? |dog| It is a dog. | Yes, it is. | It is a cat.
Shall we walk or take the bus? |bus| Let’s take the bus. | Yes, we shall. | I am a bus.
Would you like an apple or an orange? |tangerine| An orange, please. | Yes, I am. | No, it isn’t.`}),
wk('At the shop','How many for things we count. How much for the price.','shopping-cart',{m:[
 ()=>{const [t,m]=pick([['pens',1],['eggs',1],['mangoes',1],['books',1],['cups',1],['water',0],['milk',0],['rice',0],['sugar',0],['oil',0]]);return q(`How ___ ${t} do you want?`,m?'many':'much',[m?'much':'long','old'],m?`We can count ${t}: how many.`:`We cannot count ${t} one by one: how much.`)},
 ()=>{const a=R(51,99),[o,p]=pick([['bag','backpack'],['cap','billed-cap'],['ball','soccer-ball'],['book','closed-book']]);let b=R(51,99);if(b===a)b=a>60?a-7:a+7;return q(`How much is this ${o}? (Rs. ${a})`,`It’s ${word(a)} rupees.`,[`It’s ${word(b)} rupees.`,`It’s ${a} years old.`],`${a} is ${word(a)}.`,p)}],f:`
Which one does the shopkeeper say? || Can I help you? | I want a pen. | How much is it?
Which one does the buyer say? || I’d like two pens, please. | Here is your change. | Can I help you?
It is too expensive. It costs... || a lot of money | little money | nothing
It is cheap. It costs... || little money | a lot of money | an hour
A ___ of rice || sack | glass | slice
A ___ of milk |glass-of-milk| glass | sack | pair
A ___ of shoes |running-shoe| pair | glass | loaf`}),
wk('The mango is sour','Tell how food looks, smells and tastes.','mango',{s:`
Which one is sweet? | honey, sugar, a ripe mango, a jeri | It tastes sweet.
Which one is sour? | a lemon, a green mango, tamarind, curd | It tastes sour.
Which one is hot or bitter? | a chilli, bitter gourd, ginger | It tastes hot or bitter.`,f:`
The soup has too much salt. It is... || salty | sweet | sour
The bread is one week old. It is... |bread| stale | fresh | sweet
A lemon is yellow and... |lemon| sour | sweet | salty
This chilli is very... |hot-pepper| hot | cold | sweet
Fresh flowers ___ nice. |bouquet| smell | hear | walk`}),
wk('Fruits and vegetables','Some grow on trees. Some grow under the ground.','eggplant',{v:`
|cauliflower|काउली
|cabbage|बन्दा
|pumpkin|फर्सी
|spinach|पालुङ्गो
garlic|garlic|लसुन
ginger-root|ginger|अदुवा
grapes|grapes|अङ्गुर
pineapple|pineapple|भुइँकटहर
watermelon|watermelon|तरबुजा
|guava|अम्बा`,s:`
Which one grows on a tree? | an apple, a mango, a guava, a lemon | It hangs from a branch.
Which one grows under the ground? | a potato, a carrot, a radish, ginger | We dig it out of the soil.`}),
wk('I prefer tea to milk','Prefer means like more: I prefer tea to milk.','teacup-without-handle',{f:`
I like tea more than milk. I ___ tea to milk. |teacup-without-handle| prefer | hate | drink no
Maya prefers books to television. She likes ___ more. |books| books | television | radio
Bikash prefers cricket to football. He likes ___ less. |cricket-game| football | cricket | both the same
I prefer walking ___ taking the bus. || to | of | at
I love it means I like it... |red-heart| very much | a little | never
I hate it means I ___ like it. || do not | always | must
Which one do you prefer, rice or bread? || I prefer rice. | Yes, I do. | I am rice.
What is your favourite colour? || Blue is my favourite. | I like it blue? | It is a colour.
She enjoys ___ stories. |open-book| reading | read | reads
He likes ___ the guitar. |guitar| playing | plays | played
We don’t like ___ early. |alarm-clock| getting up | get up | gets up
I like dancing, ___ I don’t like singing. || but | so that | under
I like cats ___ dogs. Both are nice. |cat| and | but not | or no
Favourite means... || the one I like best | the one I lost | the one I hate`}),
wk('Hobbies and sports','A hobby is something you enjoy in your free time.','kite',{v:`
|swimming|पौडी
|drawing|चित्र कोर्नु
|dancing|नाच्नु
|singing|गाउनु
|cycling|साइकल चलाउनु
kite|kite|चङ्गा
trophy|prize|पुरस्कार
|team|टोली`,f:`
You need a bat and a ball to play... |cricket-game| cricket | chess | kabaddi
How many players are in a football team? |soccer-ball| eleven | five | twenty
What is the national sport of Nepal? |volleyball| volleyball | tennis | golf
What is your hobby? || I collect stamps. | I am nine. | It is hot.
What do you do in your free time? || I draw pictures. | I am free. | It is time.
Your team loses. A good player... || shakes hands | shouts | breaks the bat`}),
wk('Can you swim?','Fish can swim, but cats can’t fly.','penguin',{s:`
Which one can fly? | an eagle, a parrot, a bee, a bat | It has wings and can fly.
Which one has wings but can’t fly? | a penguin, an ostrich, an emu | Its wings are too small to lift it.
Which one can jump far? | a frog, a kangaroo, a grasshopper | It has strong back legs.`,f:`
A penguin lives where it is very... |penguin| cold | hot | dry and hot
A polar bear has ___ fur. |bear| white | green | blue
Penguins eat... |penguin| fish | grass | rice
A penguin can swim, but it ___ fly. |penguin| can’t | can | is
Can a camel live in the desert? |camel| Yes, it can. | Yes, it is. | No, it isn’t.
Can you ride a bicycle? |bicycle| Yes, I can. | Yes, I am. | Yes, I ride am.
Fish can swim, ___ they can’t walk. |fish| but | or | because`}),
wk('Read and understand','Read it twice. Look back for the answer.','open-book',{f:`
An old woman hid in a big pumpkin and rolled home. The tiger did not see her. Where did she hide? || in a pumpkin | in a river | under a bed
An old woman hid in a big pumpkin and rolled home. The tiger did not see her. Who was looking for her? || a tiger | a monkey | a cook
An old woman hid in a big pumpkin and rolled home past the tiger. The woman was... || clever | lazy | angry
Pari gets up at six. She has tea and goes for a walk with her grandfather. Who walks with Pari? || her grandfather | her teacher | her cat
Pari gets up at six. She has tea and then goes for a walk. What does she do first? || gets up | has tea | goes for a walk
Last Saturday we went to Phewa Lake. We rode in a boat. It was windy. Where did they go? |canoe| to a lake | to a school | to a zoo
Last Saturday we went to Phewa Lake. We rode in a boat. It was windy. What was the weather like? |wind-face| windy | snowy | hot
A boy cried “Tiger!” for fun three times. When a real tiger came, nobody helped. Why did nobody help? |tiger| He had told lies. | They were asleep. | They liked tigers.
A boy cried “Tiger!” for fun three times. When a real tiger came, nobody helped. What does the story teach us? || Tell the truth. | Buy a tiger. | Shout more.
Dolma’s shop sells woollen caps. In winter many people come. When do many people come? |snowflake| in winter | in summer | at midnight
Dolma’s shop sells woollen caps. In winter many people come. What does she sell? || caps | cups | carrots
An ant fell in the river. A dove dropped a leaf, and the ant climbed on it. Who helped the ant? |ant| the dove | the river | a fish
An ant fell in the river. A dove dropped a leaf, and the ant climbed on it. What did the dove drop? |dove| a leaf | a stone | an egg
Binod is taller than Asha. Asha is taller than Kiran. Who is the shortest? || Kiran | Asha | Binod
Binod is taller than Asha. Asha is taller than Kiran. Who is the tallest? || Binod | Asha | Kiran`})
];
}
