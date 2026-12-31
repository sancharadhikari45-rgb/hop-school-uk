/* NEPAL CLASS 4 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Follows the sixteen units of Nepal's Class 4 English book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(104,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = (L,h) => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],h || t.replace('___',a),p) };
const who = [['I','am','was','have'],['You','are','were','have'],['We','are','were','have'],['They','are','were','have'],['He','is','was','has'],['She','is','was','has'],['Maya','is','was','has'],['Bikash','is','was','has'],['My friends','are','were','have'],['The dog','is','was','has']];
const past = [['go','went','to Lumbini'],['eat','ate','sel roti'],['see','saw','a rainbow'],['buy','bought','a kite'],['take','took','a photo'],['find','found','a coin'],['make','made','a paper boat'],['write','wrote','a letter'],['drink','drank','lassi'],['come','came','home late'],['play','played','football'],['visit','visited','a museum'],['climb','climbed','a hill'],['sing','sang','a song'],['ride','rode','a bicycle'],['read','read','a story'],['catch','caught','a fish'],['lose','lost','a shoe'],['run','ran','to school'],['meet','met','a friend']].filter(x => x[0] !== x[1]);
const comp = [['tall','taller','tallest'],['small','smaller','smallest'],['big','bigger','biggest'],['fast','faster','fastest'],['long','longer','longest'],['old','older','oldest'],['heavy','heavier','heaviest'],['cold','colder','coldest'],['easy','easier','easiest'],['strong','stronger','strongest'],['happy','happier','happiest'],['cheap','cheaper','cheapest'],['good','better','best'],['bad','worse','worst'],['hot','hotter','hottest'],['thin','thinner','thinnest']];

COURSE[104].english = [
/* ---- first term ---- */
wk('Meeting people','Say your name. Then ask: What is your name?','handshake',{m:[()=>{const [w,b]=pick(who),e=pick(['from Nepal','in Class 4','very happy','at school','ready']);return q(`${w} ___ ${e}.`,b,['am','is','are'].filter(x=>x!==b),`We say: ${w} ${b}.`)}],f:`
How do you do? |handshake| How do you do? | I do homework. | You do.
Let me introduce my sister, Rita. |waving-hand| Pleased to meet you, Rita. | Goodbye, Rita. | Rita is a name.
What is your name? || My name is Suman. | I am from Dang. | He is Suman.
Where are you from? || I am from Ilam. | I am in the kitchen. | I am ten.
You are leaving a party. You say... |party-popper| Goodbye. Thank you for inviting me. | Hello. Come in. | Who are you?
Which class do you read in? |school| I read in Class 4. | I read a book. | I am fine.
Where do you live? |house| I live in Butwal. | I live today. | I like Butwal.
You introduce your friend. You say... || This is my friend, Dawa. | Dawa, go away. | I am Dawa.
How old are you? |birthday-cake| I am ten years old. | I am very well. | I have ten books.
I was born ___ Jhapa. || in | at | on
She comes ___ Mustang. || from | on | under
It was nice talking to you. || Nice talking to you too. | No, thank you. | I am talking.`}),
wk('Asking about people','Is she from Nepal? Yes, she is.','bust-in-silhouette',{m:[
 ()=>{const [w,b]=pick(who.slice(2)),e=pick(['from Nepal','a student','late','at home']),W=w.replace(/^(We|They|He|She|My|The)/,x=>x.toLowerCase());return q(`Which question is right?`,`${b[0].toUpperCase()+b.slice(1)} ${W} ${e.replace('a student','ready')}?`,[`${b==='is'?'Are':'Is'} ${W} ${e.replace('a student','ready')}?`,`${b==='is'?'Am':'Do'} ${W} ${e.replace('a student','ready')}?`],`We say ${w} ${b}. In a question ${b} goes first.`)}],f:`
Is he your brother? || Yes, he is. | Yes, she is. | Yes, I am.
Are you from Nepal? || Yes, I am. | Yes, you are. | Yes, he is.
Is your mother a doctor? |health-worker| No, she isn’t. | No, he isn’t. | No, they aren’t.
Are they your friends? || Yes, they are. | Yes, we are. | Yes, it is.
What is her name? || Her name is Sita. | His name is Ram. | My name is Sita.
What is his job? || He is a driver. | She is a driver. | He is ten.
Who is that woman? || She is my teacher. | He is my teacher. | It is a school.`}),
wk('My things and your things','my book, your book, his book, her book, our book, their book','backpack',{m:[()=>{const [w,a]=pick([['I','my'],['You','your'],['He','his'],['She','her'],['We','our'],['They','their']]),n=pick([['bag','backpack'],['kite','kite'],['pencil','pencil'],['umbrella','umbrella'],['ball','soccer-ball']]);return q(`${w} ${['He','She'].includes(w)?'has':'have'} a ${n[0]}. It is ___ ${n[0]}.`.replace('a umbrella','an umbrella'),a,shuf(['my','your','his','her','our','their'].filter(x=>x!==a)).slice(0,2),`${w} goes with ${a}.`,n[1])}],f:`
Whose pen is this? |pen| It is Hari’s pen. | It is a pen. | He is Hari.
Which one is right? || This is Mina’s bag. | This is Mina bag. | This is Minas’ bag’s.
The cat is drinking ___ milk. |cat| its | it’s | it`}),
wk('Mine, yours, his, hers','It is my bag. The bag is mine.','key',{m:[()=>{const [p,a]=pick([['my','mine'],['your','yours'],['his','his'],['her','hers'],['our','ours'],['their','theirs']]),n=pick([['bag','backpack'],['kite','kite'],['book','closed-book'],['cup','teacup-without-handle'],['ball','soccer-ball']]);return q(`This is ${p} ${n[0]}. This ${n[0]} is ___.`,a,shuf(['mine','yours','his','hers','ours','theirs'].filter(x=>x!==a)).slice(0,2),`${p} ${n[0]}: it is ${a}.`,n[1])},
 ()=>{const [a,o]=pick([['I','me'],['He','him'],['She','her'],['We','us'],['They','them']]);const S={I:'I need help.',He:'He needs help.',She:'She needs help.',We:'We need help.',They:'They need help.'}[a];return q(`${S} Please help ___.`,o,[a==='I'?'my':a.toLowerCase(),o==='us'?'our':o==='me'?'mine':o==='them'?'their':o==='him'?'his':'hers'],`${a} becomes ${o} after a verb.`)}],f:`
Is this yours? || No, it’s hers. | No, it’s she. | No, it’s her.
Whose shoes are these? |running-shoe| They are mine. | They are my. | They are me.`}),
wk('Always, usually, sometimes, never','always = 7 days a week. never = 0 days.','calendar',{m:[
 ()=>{const [n,a,w]=pick([[7,'always',['never','sometimes']],[0,'never',['always','often']],[2,'sometimes',['always','never']],[1,'sometimes',['always','never']]]),[s,e]=pick([['Gita','walks to school'],['Hari','drinks milk'],['Mina','plays chess'],['Raju','gets up at five'],['Asha','helps her mother']]);return q(`${s} ${e} ${n===0?'on no days':n===1?'1 day':`${n} days`} a week. ${s} ___ ${e}.`,a,w,`7 days: always. A few days: sometimes. 0 days: never.`)}],f:`
Which one is right? || I always brush my teeth. | I brush always my teeth. | Always my teeth I brush.
Which one is right? || She is often late. | She often is late late. | Often she late.
Which happens most? || always | usually | sometimes
Which means not at any time? || never | often | usually
How often do you go to the zoo? |lion| Sometimes. | On foot. | With my uncle.`}),
wk('Asking with wh-words','who: person. where: place. when: time. why: reason.','red-question-mark',{m:[fill([['___ is your teacher? She is Mrs Rai.','Who','Where','When'],['___ do you live? In Palpa.','Where','Who','Why'],['___ does school start? At ten o’clock.','When','Where','Who','school'],['___ are you crying? Because I fell.','Why','Who','Where','crying-face'],['___ is this? It is a kite.','What','Who','When','kite'],['___ do you go to school? By bus.','How','Who','What','bus'],['___ many pens have you got? Four.','How','What','Who','pen'],['___ bag is this? It is Rina’s.','Whose','Who','Where','backpack'],['___ colour do you like, red or blue? Blue.','Which','Where','Who'],['___ is the clinic? Next to the bank.','Where','When','Who','hospital'],['___ is your birthday? In Baishakh.','When','Where','Who','birthday-cake'],['___ is that man? He is my uncle.','Who','What','Why'],['___ do you have lunch? At one o’clock.','When','Who','Which'],['___ is she happy? Because she won.','Why','Where','Who','trophy']])]}),
wk('Rules: must, can’t, have to','must = do it. mustn’t or can’t = do not do it.','scroll',{m:[fill([['In the library, you ___ be quiet.','must','can’t','never','books'],['You ___ talk loudly in the library.','can’t','must','have to','books'],['You ___ wear a helmet on a motorbike.','must','can’t','mustn’t','motorcycle'],['You ___ throw stones at dogs.','mustn’t','must','have to','dog'],['You ___ cross at the zebra crossing.','should','shouldn’t','mustn’t','children-crossing'],['She ___ get up early for school.','has to','have to','having to','alarm-clock'],['We ___ return books on time.','have to','has to','can’t'],['You ___ play with fire.','mustn’t','must','have to','fire'],['He ___ to wash his hands before eating.','has','have','must','soap'],['You ___ write in library books.','can’t','must','have to','pencil'],['I ___ to do my homework.','have','has','must','notebook'],['We ___ throw rubbish on the road.','mustn’t','must','have to','wastebasket'],['You ___ listen to your teacher.','should','shouldn’t','mustn’t']])]}),
wk('Reading a timetable','Look for the day first. Then look for the time.','calendar',{m:[
 ()=>{const D=['Sunday','Monday','Tuesday','Wednesday'],S=shuf(['Maths','English','Nepali','Science']),i=R(0,3),o=shuf(S.filter((_,j)=>j!==i)).slice(0,2);return q(`Sports class timetable: ${D.map((d,j)=>`${d} ${S[j]}`).join(', ')}. What is on ${D[i]}?`.replace('Sports class timetable','First class'),S[i],o,`Find ${D[i]}. Next to it you see ${S[i]}.`,'calendar')},
 ()=>{const a=R(1,4),b=R(2,3),n=pick(['library','clinic','post office','museum']);return q(`The ${n} is open from ${a+6} am to ${b+1} pm. When does it close?`,`At ${b+1} pm`,[`At ${a+6} am`,`At ${b+2} pm`],`From tells the start. To tells the end.`,'alarm-clock')},
 ()=>{const d='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),i=R(0,6),f=R(0,1);return q(`Which day comes ${f?'after':'before'} ${d[i]}?`,d[(i+(f?1:6))%7],[d[(i+(f?3:4))%7],d[(i+(f?6:1))%7]],d.join(', '),'calendar')}]}),
wk('Asking politely','Could you ...? and Please ... are polite.','folded-hands',{f:`
Could you open the window, please? |window| Yes, of course. | Yes, I am. | It is a window.
You want a glass of water. You say... |droplet| Could I have some water, please? | Give water! | Water is wet.
Can I borrow your pencil? |pencil| Sure. Here you are. | It is long. | I am a pencil.
You want your friend to wait. You say... || Please wait for me. | Don’t wait. | You waited.
Would you help me carry this? |package| Certainly. | It is this. | Yes, I did carried.
You cannot help. You say politely... || Sorry, I’m busy now. | No! Go away! | You are bad.
Which is the most polite? || Could you close the door, please? | Close the door! | Door!
May I come in? |door| Yes, come in, please. | Yes, I may. | No, you did.
You want to go to the toilet. You ask... || May I go to the toilet, please? | Go to the toilet. | Where went you?
You cannot reach a book. You say... |books| Could you get that book for me, please? | Book! | I am tall.
Your friend passes you the salt. You say... |salt| Thank you. | Sorry. | Goodbye.
Would you like some tea? |hot-beverage| Yes, please. | Yes, I like. | I am tea.
Can you lend me ten rupees? || I’m afraid I can’t. | It is ten. | Ten is a number.`}),
wk('Do and don’t','Start with the verb: Sit down. Put Don’t first to say no: Don’t run.','stop-sign',{m:[fill([['The floor is wet. ___ run!','Don’t','Do','Not'],['The baby is sleeping. ___ shout.','Don’t','Please to','Not','baby'],['It is cold. ___ on your coat.','Put','Puts','Putting','coat'],['The light is red. ___!','Stop','Stopping','Stopped','horizontal-traffic-light'],['___ your hands before you eat.','Wash','Washes','Washing','soap'],['The pan is hot. ___ touch it.','Don’t','Doesn’t','No','cooking'],['Please ___ quietly.','sit','sits','sitting','chair'],['___ late for school.','Don’t be','Not be','Don’t are','alarm-clock'],['___ the door, please.','Close','Closes','Closed','door'],['___ waste water.','Don’t','Doesn’t','No to','droplet'],['___ straight and turn left.','Go','Goes','Went'],['___ your teeth twice a day.','Brush','Brushes','Brushed','toothbrush'],['Please ___ off the light.','turn','turns','turned','light-bulb']])]}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('Yesterday','Yes: I went. No: I didn’t go. Question: Did you go?','spiral-calendar',{m:[
 ()=>{const [w]=pick(who),[v,p,e]=pick(past);return q(`${w} ___ ${e} yesterday.`,p,[v,`will ${v}`],`Yesterday is over: ${v} becomes ${p}.`)},
 ()=>{const [w]=pick(who),[v,p,e]=pick(past);return q(`${w} didn’t ___ ${e} last week.`,v,[p,`to ${v}`],`After didn’t use the first form: ${v}.`)},
 ()=>{const [v,p,e]=pick(past);return q(`Did you ___ ${e}?`,v,[p,`to ${v}`],`After did use the first form: ${v}.`)}],f:`
Did you see the film? || No, I didn’t. | No, I don’t saw. | No, I am not.`}),
wk('How many? How much?','many: things you count. much: things you cannot count.','abacus',{m:[
 ()=>{const c=R(0,1),n=c?pick([['eggs','egg'],['apples','red-apple'],['pencils','pencil'],['chairs','chair'],['bananas','banana'],['books','books'],['spoons','spoon']]):pick([['water','droplet'],['milk','glass-of-milk'],['rice','cooked-rice'],['sugar','jar'],['tea','hot-beverage'],['honey','honey-pot'],['salt','salt']]);return q(`How ___ ${n[0]} do you need?`,c?'many':'much',[c?'much':'many','long'],c?`You can count ${n[0]}: many.`:`You cannot count ${n[0]}: much.`,n[1])},
 ()=>{const c=R(0,1),n=c?pick(['eggs','apples','friends','chairs','stamps']):pick(['water','milk','rice','sugar','money']);return q(`There ${c?'are':'is'} only ___ ${n} left.`,c?'a few':'a little',[c?'a little':'a few',c?'much':'many'],c?`Count them: a few ${n}.`:`Not counted: a little ${n}.`)}]}),
wk('A packet of biscuits','a glass of milk, a bar of soap, a pair of shoes','package',{m:[()=>{const L=[['glass','milk','glass-of-milk'],['cup','tea','hot-beverage'],['bar','soap','soap'],['pair','shoes','running-shoe'],['loaf','bread','bread'],['bunch','grapes','grapes'],['jar','honey','honey-pot'],['plate','rice','cooked-rice'],['bottle','water'],['sheet','paper','page-facing-up'],['kilo','potatoes','potato'],['packet','biscuits','cookie']],a=pick(L),NO={glass:['bar','pair'],cup:['pair','sheet'],bar:['cup','loaf'],pair:['loaf','glass'],loaf:['pair','bottle'],bunch:['sheet','loaf'],jar:['pair','sheet'],plate:['pair','sheet'],bottle:['pair','loaf'],sheet:['loaf','cup'],kilo:['pair','sheet'],packet:['pair','loaf']};return q(`Which is right? a ___ of ${a[1]}`,a[0],NO[a[0]],`We say a ${a[0]} of ${a[1]}.`,a[2])}],f:`
There isn’t ___ milk in the glass. || any | some | many
I have ___ friends in Pokhara. || some | any | much
Are there ___ mangoes in the basket? |mango| any | much | a little
There are ___ people at the fair. |ferris-wheel| a lot of | much | a little`}),
wk('Bigger than, the biggest','Two things: bigger than. Three or more: the biggest.','elephant',{m:[
 ()=>{const [a,b,s]=pick(comp),m=R(0,1);return m?q(`Which word fits two things? (${a})`,b,[a,s],`${a}, ${b}, ${s}`):q(`Which word fits three or more things? (${a})`,s,[a,b],`${a}, ${b}, ${s}`)},
 ()=>{const [x,y,a,b,s,p]=pick([['An elephant','a cow','big','bigger','biggest','elephant'],['A plane','a bus','fast','faster','fastest','airplane'],['A river','a stream','long','longer','longest'],['An apple','a melon','small','smaller','smallest','red-apple'],['Mustang','Chitwan','cold','colder','coldest','snow-capped-mountain'],['A brick','a leaf','heavy','heavier','heaviest','brick']]);return q(`${x} is ___ than ${y}.`,b,[a,s],`Two things, with than: ${b}.`,p)},
 ()=>{const [t,a,x,y]=pick([['Mount Everest is the ___ mountain in the world.','highest','higher','high'],['This is the ___ day of my life!','happiest','happier','happy'],['She is the ___ runner in our class.','fastest','faster','fast'],['January is one of the ___ months.','coldest','colder','cold']]);return q(t,a,[x,y],`After the, for three or more: ${a}.`)}]}),
wk('More beautiful, as tall as','Long words use more and most. Same: as ... as.','butterfly',{m:[()=>{const a=pick(['beautiful','difficult','interesting','expensive','dangerous','comfortable','important','careful','famous']);return R(0,1)?q(`This one is ___ than that one. (${a})`,`more ${a}`,[`most ${a}`,`${a}er`],`${a} is a long word: more ${a}.`):q(`It is the ___ of all. (${a})`,`most ${a}`,[`more ${a}`,`${a}est`],`${a} is a long word: most ${a}.`)}],f:`
Ram is 130 cm. Hari is 130 cm. Ram is ___ Hari. || as tall as | taller than | the tallest
The red pen costs Rs. 10. The blue pen costs Rs. 20. The red pen is... |pen| cheaper | dearer | heavier
A tiger runs ___ a snail. |tiger| faster than | as fast as | slower than`}),
wk('In, on, under, between','between = in the middle of two things.','package',{m:[fill([['The fish is ___ the water.','in','on','between','fish'],['The plate is ___ the table.','on','in','between'],['A tree is in the middle of two houses. It is ___ them.','between','in','under','houses'],['The cat hides below the bed. It is ___ the bed.','under','on','above','cat'],['The clock hangs ___ the wall.','on','in','under'],['The plane flies ___ the clouds.','above','under','in front of','airplane'],['You cannot see the boy. He is ___ the tree.','behind','in front of','on','deciduous-tree'],['The teacher stands ___ the class and looks at us.','in front of','behind','under'],['The bank is ___ the school. They touch each other.','next to','far from','under','bank'],['The milk is ___ the glass.','in','under','behind','glass-of-milk'],['We live ___ Kathmandu.','in','on','under'],['The kite is high ___ our heads.','above','under','between','kite'],['I am sitting ___ a chair.','on','between','above','chair']])]}),
wk('Where is Nepal?','north is up on a map. south is down. east is right. west is left.','compass',{f:`
On a map, which way is up? |compass| north | south | west
On a map, which way is right? |compass| east | west | south
On a map, which way is left? || west | east | north
On a map, which way is down? || south | north | east
Nepal is ___ China and India. || between | under | above
China is to the ___ of Nepal. || north | south | west
Where does the sun rise? |sunrise| in the east | in the west | in the north
Where does the sun set? |sunset| in the west | in the east | in the south
The Himalayas are in the ___ of Nepal. |snow-capped-mountain| north | south | middle of the sea
The Terai is in the ___ of Nepal. || south | north | sky
Where is Lumbini? || It is in Rupandehi. | It is at night. | It is a boy.
Ilam is in the ___ of Nepal. || east | west | north-west`}),
wk('Getting information','Excuse me, could you tell me ...?','information',{f:`
You want to know the time. You ask... |three-oclock| What time is it, please? | Where is the time? | Who is time?
You want to know the price. You ask... |label| How much is it? | How many is it? | How old is it?
What time does the bus leave? |bus| At half past six. | At the bus park. | By bus.
How long does it take to Pokhara? || About seven hours. | About seven rupees. | About seven people.
How far is the market? || Two kilometres. | Two o’clock. | Two rupees.
How much is a ticket? |ticket| Fifty rupees. | Fifty minutes. | Fifty metres.
Is the museum open on Saturday? || Yes, it is. | Yes, he is. | Yes, they are.
Where can I buy a ticket? |ticket| At the counter. | At five o’clock. | Yes, you can.
Whom do you ask in a library? |books| the librarian | the pilot | the farmer
You did not hear. You say... || Pardon? | Goodbye. | Well done.
What is your phone number? |telephone| It is 98000... | It is black. | It is a phone.
Someone gives you information. You say... || Thank you for your help. | Never mind you. | I know.
Can you tell me the way to the hospital? |hospital| Yes. Go straight. | Yes, I am sick. | It is big.`}),
wk('Directions','Go straight. Turn left. Turn right. It’s on your left.','world-map',{m:[
 ()=>{const f=pick([['north','east','west'],['east','south','north'],['south','west','east'],['west','north','south']]),r=R(0,1);return q(`You are facing ${f[0]}. You turn ${r?'right':'left'}. Which way do you face now?`,f[r?1:2],[f[r?2:1],f[0]],'North, east, south, west: turning right goes this way round.','compass')}],f:`
How can I get to the temple? |hindu-temple| Go straight and turn left. | It is a temple. | At six o’clock.
Go to the end of the road. It means... || walk until the road stops | turn back now | cross the river
The shop is opposite the school. It is... || across the road from it | behind it | inside it
Take the second turning on the left. How many left turnings do you pass first? || one | two | none
You want to cross the road. Use the... |children-crossing| zebra crossing | roof | river
Is it far? || No, it’s five minutes’ walk. | No, it’s five rupees. | No, it’s Friday.
Walk past the bank. It means... |bank| go by the bank and keep walking | go into the bank | stop at the bank
Where four roads meet, it is a... |vertical-traffic-light| crossroads | bridge | hill
You are lost. You say... || Excuse me, I’m lost. Can you help? | I am here! | Go away.`}),
wk('Reading: a letter','Look back at the letter to find the answer.','envelope',{f:`
“Dear Asha, I am in Chitwan. I saw a rhino.” Who gets the letter? |rhinoceros| Asha | a rhino | Chitwan
“Dear Asha, I am in Chitwan. I saw a rhino.” Where is the writer? |rhinoceros| in Chitwan | in Asha | in Ilam
“Dear Uncle, thank you for the red kite.” What was the gift? |kite| a kite | a ball | an uncle
“Dear Uncle, thank you for the red kite.” Why did the writer write? || to say thank you | to say sorry | to ask for money
How do you begin a letter to a friend? |envelope| Dear Nima, | Goodbye Nima, | The end,
How do you end a letter to a friend? |envelope| Your friend, | Dear friend, | Hello,
What do you write at the top of a letter? || your address and the date | the end | your shoe size
“Come to my birthday on Friday at 3 pm.” What day is it? |birthday-cake| Friday | Monday | 3 pm
“Come to my birthday on Friday at 3 pm.” What is this? |birthday-cake| an invitation | a bill | a rule
“Lost: a black dog. Call Raju.” What is lost? |dog| a dog | a phone | Raju
“Lost: a black dog. Call Raju.” What should you do if you find it? |dog| call Raju | buy it | hide it
“Open 10 am to 5 pm. Closed on Saturday.” Can you go on Saturday? || No, it is closed. | Yes, at 10. | Yes, at 5.
Where do you write the friend’s address? |envelope| on the envelope | on the stamp | on the wall`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('Past stories','First, then, after that, at last','open-book',{m:[
 ()=>{const [w,,b]=pick(who),e=pick(['at home','very tired','in the garden','happy','late']);return q(`${w} ___ ${e} last night.`,b,[b==='was'?'were':'was',b==='was'?'are':'is'],`Last night is over: ${w} ${b}.`)},
 ()=>{const [v,p]=pick(past),o=shuf(past.filter(x=>x[0]!==v)).slice(0,2);return q(`What is the past of ${v}?`,p,o.map(x=>x[1]),`${v}, ${p}`)}],f:`
“A thirsty crow found a jar. It dropped stones in.” What did the crow want? |blackbird| water | stones | a jar
“A thirsty crow found a jar. It dropped stones in.” Why did it drop stones? |blackbird| to make the water rise | to break the jar | to play
“The hare slept. The tortoise kept walking.” Who won the race? |turtle| the tortoise | the hare | the crow
Which word starts a story? || Once | At last | Finally
Which word comes at the end? || At last | First | Then`}),
wk('What was happening?','was or were + ing: She was cooking.','cooking',{m:[()=>{const [w,,b]=pick(who.slice(0,9)),[g,v,p]=pick([['cooking','cooked','cooking'],['reading a book','read','open-book'],['playing football','played football','soccer-ball'],['sleeping','slept','bed'],['singing','sang','microphone'],['running','ran'],['eating','ate','cooked-rice'],['flying a kite','flew a kite','kite']]);return q(`${w} ___ ${g} when the phone rang.`,b,[b==='was'?'were':'was',b==='was'?'are':'is'],`${w} goes with ${b}.`,p)},
 fill([['I was reading when the light ___ out.','went','goes','going','light-bulb'],['They were ___ when it began to rain.','playing','play','played','cloud-with-rain'],['She was ___ a bath at seven.','having','have','had','bathtub'],['We were ___ TV when Father came.','watching','watched','watch','television']])]}),
wk('Because and so','because gives the reason. so gives the result.','light-bulb',{m:[fill([['I am wet ___ I had no umbrella.','because','so','but','umbrella'],['It was raining, ___ I took my umbrella.','so','because','or','umbrella'],['She is happy ___ she won.','because','so','or','trophy'],['He was ill, ___ he went to the doctor.','so','because','or','face-with-thermometer'],['I like tea, ___ I don’t like coffee.','but','because','so','hot-beverage'],['We were late ___ the bus broke down.','because','so','or','bus'],['The shop was closed, ___ we went home.','so','because','or'],['Do you want milk ___ juice?','or','so','because','glass-of-milk'],['Ram ___ Sita are friends.','and','but','because'],['The box is small ___ heavy.','but','because','or','package'],['I drank water ___ I was thirsty.','because','so','or','droplet'],['I was thirsty, ___ I drank water.','so','because','or','droplet']])],f:`
Why are you late? || Because I missed the bus. | Because the bus. | So I missed.
Why do we wear a mask? |face-with-medical-mask| Because it keeps dust and germs out. | Because it is a mask. | So we wear.
Why do birds have wings? |eagle| to fly | to read | to swim in soup`}),
wk('Famous places','Say where it is and what you can see there.','hindu-temple',{f:`
Where was the Buddha born? || Lumbini | London | Everest
Which is the highest mountain in the world? |snow-capped-mountain| Mount Everest | Machhapuchhre | Annapurna
Which place is famous for Phewa Lake? |canoe| Pokhara | Janakpur | Biratnagar
Where can you see one-horned rhinos? |rhinoceros| Chitwan National Park | the moon | Phewa Lake
Pashupatinath is a famous... |hindu-temple| temple | river | school
Janaki Temple is in... |hindu-temple| Janakpur | Pokhara | Mustang
What is Rara? || a lake | a mountain | a train
Which is right? || Pokhara is a beautiful city. | Pokhara are a beautiful city. | Pokhara beautiful a city.
People who visit places for fun are... |camera| tourists | farmers | bakers
A building that shows old things is a... |classical-building| museum | hospital | garage
What does popular mean? || liked by many people | very old | far away
What does ancient mean? || very old | very new | very small
Boudhanath is a famous... || stupa | lake | bridge`}),
wk('Famous people','Who was he? What did she do?','trophy',{f:`
Who climbed Everest first with Edmund Hillary? |snow-capped-mountain| Tenzing Norgay Sherpa | Araniko | Bhanubhakta
Who was the first Nepali woman to climb Everest? |snow-capped-mountain| Pasang Lhamu Sherpa | Bhrikuti | Sita
Who wrote the Ramayana in Nepali? |open-book| Bhanubhakta Acharya | Araniko | Tenzing Norgay
Who wrote Muna Madan? |open-book| Laxmi Prasad Devkota | Araniko | Mahabir Pun
Who took wireless internet to villages in Nepal? |laptop| Mahabir Pun | Araniko | Bhanubhakta
Araniko was a great... |artist-palette| artist and builder | pilot | singer
Where was Gautam Buddha born? || in Lumbini | in Pokhara | in Ilam
What is a poet? |fountain-pen| a person who writes poems | a person who drives | a person who sells pots
What is a climber? |snow-capped-mountain| a person who climbs mountains | a person who sews | a person who paints
Someone who invents new things is an... |light-bulb| inventor | actor | engine
Pasang Lhamu ___ Everest in 1993. || climbed | climbs | climbing
Which question asks about a person’s birth? |baby| When was he born? | When is he eating? | What does he sell?`}),
wk('Hobbies','like, love and enjoy take ing: I like reading.','artist-palette',{m:[()=>{const [w,,,h]=pick(who.slice(0,9)),[v,g,e,p]=pick([['read','reading','stories','open-book'],['play','playing','chess','chess-pawn'],['collect','collecting','stamps'],['draw','drawing','pictures','crayon'],['fly','flying','kites','kite'],['ride','riding','a bicycle','bicycle'],['sing','singing','songs','microphone'],['take','taking','photos','camera']]),l=h==='has'?'enjoys':'enjoy';return q(`${w} ${l} ___ ${e}.`,g,[v,`${v}s`.replace('flys','flies')],`After enjoy use ing: ${g}.`,p)}],f:`
What do you do in your free time? || I read stories. | I am free. | It is time.
Do you like gardening? |potted-plant| Yes, I do. | Yes, I am. | Yes, I like do.
Someone who grows flowers for fun likes... |sunflower| gardening | fishing | skating
Someone who saves old coins likes... |coin| collecting coins | spending coins | eating coins
What is your hobby? || My hobby is painting. | My hobby is ten. | I am a hobby.
Are you interested ___ music? |musical-note| in | on | at
She is good ___ drawing. |crayon| at | in | on
I don’t like dancing. I like singing... || better | best than | gooder`}),
wk('I can, I could','can: now. could: in the past.','flexed-biceps',{m:[
 ()=>{const [a,y,n]=pick([['fish','swim','walk'],['bird','fly','read'],['monkey','climb trees','drive'],['rabbit','hop','fly'],['frog','jump','fly'],['horse','run fast','fly']]),pos=R(0,1);return q(`A ${a} ___ ${pos?y:n}.`,pos?'can':'can’t',[pos?'can’t':'can',pos?'cans':'cannots'],pos?`Yes, a ${a} can ${y}.`:`No, a ${a} can’t ${n}.`,a)},
 fill([['When I was one, I ___ not talk.','could','can','will','baby'],['Now I am ten. I ___ ride a bicycle.','can','could','cans','bicycle'],['He can ___ English well.','speak','speaks','speaking'],['She can ___ very fast.','run','runs','running'],['My grandfather ___ run fast when he was young.','could','can','cans'],['Can you ___ a kite?','fly','flies','flying','kite'],['I am sorry. I ___ come. I am ill.','can’t','can','could'],['She is not able ___ lift it.','to','for','at']]) ],f:`
Can you swim? |person-swimming| Yes, I can. | Yes, I am. | Yes, I swimming.
Could you read when you were three? || No, I couldn’t. | No, I can’t could. | No, I am not.`}),
wk('I think so too','Agree: I think so too. Disagree politely: I’m not sure.','thumbs-up',{f:`
Football is fun. You agree. You say... |soccer-ball| I think so too. | I don’t think so. | I am football.
Maths is hard. You disagree. You say... || I don’t think so. | You’re right. | So do I.
I like mangoes. You like them too. You say... |mango| So do I. | Neither do I. | So am I.
I don’t like snakes. You don’t like them either. You say... |snake| Neither do I. | So do I. | Me snake.
I am hungry. You are hungry too. You say... || So am I. | So do I. | Neither am I.
Which is a polite way to disagree? || I’m not sure about that. | You are silly! | Be quiet!
Which shows you agree? || You’re right. | That’s wrong. | No way.
Which shows you disagree? || I don’t agree. | Exactly! | Yes, of course.
Dogs are better than cats. What do you think? |dog| I think cats are better. | I am a cat. | It is three o’clock.
Shall we play chess? |chess-pawn| Good idea! | I played you. | It is chess.
Let’s clean our classroom. |broom| Yes, let’s. | Yes, it is. | No, he isn’t.
In my opinion means... || I think | I know the time | I am sorry
Water is important. Don’t you agree? |droplet| Yes, I agree. | Yes, I water. | No, I am.`}),
wk('Future plans','going to = a plan. will = a promise or a guess.','rocket',{m:[()=>{const [w,b]=pick(who.slice(0,9)),[v,,e]=pick(past),o={am:['is','are'],is:['am','are'],are:['am','is']}[b];return R(0,1)?q(`${w} ___ going to ${v} ${e} tomorrow.`,b,o,`${w} ${b} going to ${v}.`):q(`${w} ${b} going to ___ ${e} tomorrow.`,v,[v==='write'?'writing':v==='make'?'making':v==='take'?'taking':v==='come'?'coming':v==='ride'?'riding':v==='run'?'running':v==='lose'?'losing':v+'ing',`to ${v}`],`After going to use the first form: ${v}.`)}],f:`
What are you going to be? || I’m going to be a doctor. | I was a doctor. | I doctor.
Look at the black clouds! |cloud-with-rain| It’s going to rain. | It rained. | It is going rain.
What will you do in the holidays? || I will visit my grandmother. | I visited her. | I am visit.
Which word shows the future? || tomorrow | yesterday | last week
I promise I ___ help you. || will | did | was`}),
wk('Punctuation and spelling','A sentence starts with a capital and ends with . ? or !','pencil',{m:[
 ()=>{const [t,a]=pick([['Where do you live','?'],['I live in Dharan','.'],['What a big fish','!'],['Is this your bag','?'],['My name is Pema','.'],['How beautiful it is','!'],['Who broke the glass','?'],['We went to the zoo','.']]);return q(`Which mark comes at the end? ${t}__`,a,['?','.','!'].filter(x=>x!==a),{'?':'It asks something: ?','.':'It tells something: .','!':'It shows a strong feeling: !'}[a])},
 ()=>{const [a,x,y]=pick([['beautiful','beautifull','butiful'],['because','becaus','becouse'],['friend','freind','frend'],['tomorrow','tommorow','tomorow'],['Wednesday','Wensday','Wednsday'],['library','libary','libarry'],['neighbour','nieghbour','naybour'],['different','diffrent','diferent'],['February','Febuary','Februrary'],['mountain','mountin','mountian'],['language','langauge','langage'],['holiday','hollyday','holyday']]);return q('Which spelling is right?',a,[x,y],`${[...a].join('-')} spells ${a}.`)},
 ()=>{const [s,p]=pick([['child','children'],['man','men'],['woman','women'],['foot','feet'],['tooth','teeth'],['mouse','mice'],['leaf','leaves'],['knife','knives'],['baby','babies'],['box','boxes'],['sheep','sheep']].slice(0,10)),o={child:['childs','childrens'],man:['mans','mens'],woman:['womans','womens'],foot:['foots','feets'],tooth:['tooths','teeths'],mouse:['mouses','mices'],leaf:['leafs','leafes'],knife:['knifes','knifves'],baby:['babys','babyes'],box:['boxs','boxies']}[s];return q(`One ${s}, two ___`,p,o,`${s} becomes ${p}.`)}]})
];
}
