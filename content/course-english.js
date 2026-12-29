/* ENGLISH, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, five lessons in every week.
   Each week has 8 spelling words and a grammar or reading focus:
   wk(title, spelling rule, usual wrong letters, words, picture, question makers...)
   In a word, [ ] marks the tricky letters. After a / come wrong letters for that word only: b[eau]tiful/ew/u
   Never move a week: saved progress uses its number. */
{
const {R,pick,shuf,how} = KIT;
const c=(q,a,w,h,pic)=>how({q,a,w,pic},[].concat(h));
const rows=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
const list=s=>s.trim().split(/\s*,\s*/).map(x=>x.split(':'));
const spelling=(rule,alts,words)=>{const W=words.trim().split(/\s+/).map(w=>{const [m,...own]=w.split('/'),[,a,g,b]=m.match(/^(.*)\[(.*)\](.*)$/);return{a,g,b,alt:own.length?own:alts.split(' ').filter(x=>x!==g)}});
  return()=>{const {a,g,b,alt}=pick(W),[x,y]=shuf(alt).slice(0,2),up=a?s=>s:s=>s,h=[rule,`The word is ${a+g+b}. Say each letter: ${[...(a+g+b)].join(' ')}.`];return R(0,1)?c(`Which letters are missing? ${a}__${b}`,g,[x,y],h):c('Which spelling is right?',a+g+b,[a+x+b,a+y+b],h)}};
const wk=(t,rule,alts,words,pic,...mk)=>{const s=spelling(rule,alts,words);return{t,tip:rule,pic,make:()=>Math.random()<.5?s():pick(mk)()}};
/* a question from a practice level, by its name */
const from=(y,t)=>()=>{const l=GRADE_LEVELS[y].english.find(l=>l.t===t),q=pick(l.q);return q.how?q:{...q,how:[l.tip]}};
const names=['Ella','Sam','Priya','Omar','Tess','Leo','Ava','Zain','Mia','Jack'], nm=()=>pick(names);

/* ---- word classes ---- */
const NOUN='table,garden,pencil,teacher,window,castle,elephant,river,sandwich,blanket,kitchen,tractor,island,sister,jacket'.split(','),
 VERB='carried,jumped,wrote,swam,climbed,shouted,whispered,baked,threw,crept,laughed,painted,drank,built,galloped'.split(','),
 ADJ='happy,enormous,tiny,shiny,brave,noisy,dusty,hungry,gentle,muddy,spiky,clever,sleepy,freezing,delicious'.split(','),
 ADV='quickly,slowly,loudly,quietly,happily,carefully,bravely,softly,sadly,neatly,suddenly,angrily,gently,politely'.split(','),
 KIND={noun:[NOUN,'names a person, place or thing'],verb:[VERB,'tells what someone does'],adjective:[ADJ,'describes a noun'],adverb:[ADV,'tells how something is done']};
const an=w=>(/^[aeiou]/.test(w)?'an ':'a ')+w;
const cls=(...ks)=>()=>{const k=pick(ks),a=pick(KIND[k][0]),o=shuf(Object.keys(KIND).filter(x=>x!==k)).slice(0,2).map(x=>pick(KIND[x][0]));return c(`Which word is ${an(k)}?`,a,o,[`${an(k)[0].toUpperCase()+an(k).slice(1)} ${KIND[k][1]}.`,`${a[0].toUpperCase()+a.slice(1)} is ${an(k)}.`])};
const inSent=(...ks)=>()=>{const j=pick(['tiny','brave','hungry','clever','noisy','muddy']),n=pick(['fox','goat','robot','pirate','rabbit','dragon']),v=pick(['jumped','shouted','laughed','galloped','climbed','danced']),d=pick(['quickly','loudly','happily','bravely','sadly','gently']),m={adjective:j,noun:n,verb:v,adverb:d},k=pick(ks);return c(`The ${j} ${n} ${v} ${d}. Which word is the ${k}?`,m[k],shuf(Object.keys(m).filter(x=>x!==k)).slice(0,2).map(x=>m[x]),[`${an(k)[0].toUpperCase()+an(k).slice(1)} ${KIND[k][1]}.`,`In this sentence that is ${m[k]}.`])};
const phrase=()=>{const j=pick(ADJ),n=pick(['kite','lion','cake','boat','hat','monster']),k=pick(['flew away','ran very fast','sat down','fell over']);return c('Which one is a noun phrase?',`the ${j} ${n}`,[k,pick(ADV)+' '+pick(['ran','sang','hopped'])],['A noun phrase names a thing and says more about it.',`The ${n} is ${j}.`])};

/* ---- word forms ---- */
const PL=list('fox:foxes:foxs,box:boxes:boxs,dish:dishes:dishs,church:churches:churchs,bus:buses:buss,glass:glasses:glasss,cat:cats:cates,tree:trees:treeses,baby:babies:babys,berry:berries:berrys,puppy:puppies:puppys,lady:ladies:ladys,party:parties:partys,key:keys:keies,monkey:monkeys:monkies,child:children:childs,mouse:mice:mouses,foot:feet:foots,tooth:teeth:tooths,wish:wishes:wishs,lunch:lunches:lunchs,cherry:cherries:cherrys');
const plural=()=>{const [s,p,w]=pick(PL);return c(`One ${s}, two...`,p,[w,s],/ies$/.test(p)&&/[^aeiou]y$/.test(s)?['There is a consonant before the y.',`Change y to i, then add -es: ${p}.`]:/(x|sh|ch|s)$/.test(s)?`After x, s, sh or ch, add -es: ${p}.`:p===s+'s'?`Just add -s: ${p}.`:`This word is special. Learn it: ${s}, ${p}.`)};
const PAST=list('go:went:goed,see:saw:seed,eat:ate:eated,run:ran:runned,make:made:maked,come:came:comed,take:took:taked,give:gave:gived,find:found:finded,swim:swam:swimmed,write:wrote:writed,drink:drank:drinked,fly:flew:flied,buy:bought:buyed,bring:brought:bringed,sing:sang:singed,play:played:plaid,cry:cried:cryed,hop:hopped:hoped,stop:stopped:stoped,bake:baked:bakeed,jump:jumped:jumpt,know:knew:knowed,catch:caught:catched');
const past=()=>{const [v,p,w]=pick(PAST);return c(`Today I ${v}. Yesterday I...`,p,[w,v],/ed$/.test(p)?`It has already happened, so we say ${p}.`:`This verb is special. In the past, ${v} becomes ${p}.`)};
const ING=list('run:running:runing,hop:hopping:hoping,sit:sitting:siting,swim:swimming:swiming,make:making:makeing,ride:riding:rideing,bake:baking:bakeing,play:playing:playeing,jump:jumping:jumpping,clap:clapping:claping,dance:dancing:danceing,read:reading:readding,write:writing:writeing');
const ing=()=>{const [v,g,w]=pick(ING),[s,b]=pick([['I','am'],['She','is'],['He','is'],['They','are'],['We','are']]);return R(0,1)?c(`${s} ${b} ___ now.`,g,[w,v],v.endsWith('e')?`Drop the e, then add -ing: ${g}.`:g.length>v.length+3?`Double the last letter, then add -ing: ${g}.`:`Add -ing: ${g}.`):c(`${s} ___ ${g} now.`,b,['am','is','are'].filter(x=>x!==b),['I goes with am. He and she go with is. We and they go with are.',`${s} ${b} ${g}.`])};
const CMP=list('big:bigger:biggest,tall:taller:tallest,small:smaller:smallest,fast:faster:fastest,hot:hotter:hottest,happy:happier:happiest,funny:funnier:funniest,nice:nicer:nicest,kind:kinder:kindest,cold:colder:coldest,brave:braver:bravest,heavy:heavier:heaviest');
const comp=()=>{const [a,b,d]=pick(CMP),n=nm();return R(0,1)?c(`${n} is ___ than me. (${a})`,b,[a,d],`We compare two people, so use -er: ${b}.`):c(`${n} is the ___ of us all. (${a})`,d,[a,b],`This is the most of all, so use -est: ${d}.`)};
const CON=list('do not:don’t:do’nt,can not:can’t:ca’nt,did not:didn’t:did’nt,is not:isn’t:is’nt,was not:wasn’t:was’nt,has not:hasn’t:has’nt,could not:couldn’t:could’nt,it is:it’s:its’,I am:I’m:Im’,I will:I’ll:Il’l,we will:we’ll:wel’l,she is:she’s:shes’,he is:he’s:hes’,they are:they’re:they’r,we are:we’re:wer’e,you are:you’re:you’r,I have:I’ve:Iv’e,let us:let’s:lets’');
const contr=()=>{const [l,s,w]=pick(CON);if(R(0,2))return c(`What is the short way to write ${l}?`,s,[w,s.replace('’','')],['The apostrophe goes where letters are missing.',`${l} becomes ${s}.`]);const o=shuf(CON.filter(x=>x[0]!==l)).slice(0,2);return c(`What does ${s} mean?`,l,o.map(x=>x[0]),`${s} is short for ${l}.`)};
const owns=()=>{const o=pick(['girl','boy','dog','cat','teacher','farmer','king',...names]),t=pick(['hat','bag','book','ball','coat','kite']),p=names.includes(o)?'':'the ';return c(`Which one means the ${t} belongs to ${p}${o}?`,`${p}${o}’s ${t}`,[`${p}${o}s ${t}`,`${p}${o} ${t}’s`],['Put an apostrophe and s after the owner.',`The owner is ${p}${o}: ${p}${o}’s ${t}.`])};
const ownsMany=()=>{const [m,g,x]=pick([['girls','girls’','girl’s'],['boys','boys’','boy’s'],['teachers','teachers’','teacher’s'],['dogs','dogs’','dog’s'],['children','children’s','childrens’'],['women','women’s','womens’'],['men','men’s','mens’'],['babies','babies’','baby’s'],['people','people’s','peoples’']]),t=pick(['hats','bags','coats','games']);return c(`The ${t} belong to all the ${m}. Which one is right?`,`the ${g} ${t}`,[`the ${x} ${t}`,`the ${m} ${t}`],m.endsWith('s')?`${m} already ends in s, so just add an apostrophe: ${g}.`:`${m} does not end in s, so add an apostrophe and s: ${g}.`)};

/* ---- sentences ---- */
const J2=rows(`
I wore a coat ___ it was cold.|because|or|but|The cold is the reason.
I like jam ___ I do not like honey.|but|because|or|The two ideas are different.
Would you like tea ___ milk?|or|because|but|It is a choice.
I have a dog ___ a cat.|and|because|but|You have both, so join them with and.
We can go to the park ___ it stops raining.|if|or|and|It might happen or it might not.
I clean my teeth ___ I get up.|when|but|or|It tells you the time.
She hoped ___ it would snow.|that|or|but|That joins hoped to the thing she hoped for.
He was tired ___ he went to bed late.|because|or|but|Going to bed late is the reason.
You will fall ___ you climb too high.|if|or|but|It only happens if you climb.
He ran fast ___ he did not win.|but|because|or|Not winning is a surprise after running fast.
The dog barks ___ the postman comes.|when|or|but|It tells you the time.
I washed my hands ___ ate my lunch.|and|or|because|Two things happened, one after the other.`), J3=rows(`
We put up umbrellas ___ it started to rain.|because|although|before|The rain is the reason.
___ it was cold, he did not wear a coat.|Although|Because|So|It is a surprise that he had no coat.
Wash your hands ___ you eat.|before|after|so|Clean hands come first.
We had cake ___ we sang Happy Birthday.|after|if|although|The song came first, then the cake.
It was dark, ___ I turned on the light.|so|although|while|The light is what happened next, because of the dark.
Mum read a book ___ the baby slept.|while|so|although|Both things happened at the same time.
You may play ___ your homework is done.|when|although|but|It tells you the time.
She kept walking ___ her legs hurt.|although|because|so|It is a surprise that she kept going.
I will help you ___ you ask me.|if|although|before|It only happens if you ask.
The shop was shut, ___ we went home.|so|while|although|Going home is what happened because of that.`);
const joins=J=>()=>{const [q,a,x,y,h]=pick(J);return c(q,a,[x,y],[h,`So the word is ${a.toLowerCase()}.`])};
const kinds=()=>{const n=nm(),K=pick([['question',[`Where is ${n}?`,`Can ${n} swim?`,`What is ${n} eating?`,`Who helped ${n}?`],'It asks something and ends with a question mark.'],['command',['Close the window.','Put your shoes on.','Stir the soup slowly.','Sit down, please.','Bring me the red book.'],'It tells someone to do something.'],['statement',[`${n} has a new bike.`,`${n} likes apples.`,'The sun is very hot.','Our school has a big hall.'],'It tells you something and ends with a full stop.'],['exclamation',[`What a big hat ${n} has!`,'How fast that horse is!','What a lovely day it is!','How tall you are!'],'It starts with What or How and shows strong feeling.']]),s=pick(K[1]);return c(`${s} What kind of sentence is this?`,K[0],shuf(['question','command','statement','exclamation'].filter(x=>x!==K[0])).slice(0,2),K[2])};
const ends=()=>{const n=nm(),[s,a,h]=pick([[`Where did ${n} go`,'?','It is a question.'],[`${n} has two brothers`,'.','It is a statement.'],[`What a funny joke ${n} told`,'!','It shows strong feeling and starts with What.'],[`Do you like ${n}’s hat`,'?','It is a question.'],['We went to the farm','.','It is a statement.'],[`Can ${n} come too`,'?','It is a question.'],['How cold the sea is','!','It shows strong feeling and starts with How.']]);return c(`${s} __ What goes at the end?`,a,['.','?','!'].filter(x=>x!==a),h)};
const caps=()=>{const n=nm(),d=pick(['Monday','Friday','Sunday']),p=pick(['London','Leeds','Wales','Paris']),s=`${n} went to ${p} on ${d}.`;return pick([()=>c('Which one is right?',s,[s.replace(p,p.toLowerCase()),s.replace(n,n.toLowerCase())],'Names of people, places and days start with a capital.'),()=>c(`Which word needs a capital letter?`,pick([n,p,d]).toLowerCase(),shuf(['table','apple','school','river']).slice(0,2),'Names of people, places and days start with a capital.'),()=>c('Which one is right?',`${n} and I ran.`,[`${n} and i ran.`,`${n.toLowerCase()} and I ran.`],'I is always a capital when it means me.')])()};
const commas=()=>{const [x,y,z]=shuf(['eggs','milk','bread','jam','pears','rice','peas','cheese']);return c('Which list has its commas right?',`${x}, ${y} and ${z}`,[`${x} ${y}, and ${z}`,`${x} ${y} and, ${z}`],['Put a comma between things in a list.','Use and, with no comma, before the last one.'])};
const aan=()=>{const w=pick(['apple','egg','orange','umbrella','ant','igloo','island','octopus','hour','box','rocket','dog','banana','unicorn','uniform','castle','ladder']),v=/^[aeio]|^um|^ho/.test(w);return c('Which one is right?',`${v?'an':'a'} ${w}`,[`${v?'a':'an'} ${w}`,`${v?'a':'an'} ${w}s`],w==='hour'?'The h in hour is silent, so it starts with a vowel sound: an hour.':/^uni/.test(w)?`${w[0].toUpperCase()+w.slice(1)} starts with a y sound, so use a.`:v?'It starts with a vowel sound, so use an.':'It starts with a consonant sound, so use a.')};
const perfect=()=>{const [s,h]=pick([['She','has'],['He','has'],['They','have'],['We','have'],['I','have'],['Ella','has'],['The boys','have']]),[p,e,w]=pick([['eaten','the cake','ate'],['gone','out to play','went'],['seen','that film','saw'],['written','a letter','wrote'],['taken','the bus','took'],['broken','the cup','broke'],['drawn','a map','drew'],['given','me a card','gave']]);return R(0,1)?c(`${s} ___ ${p} ${e}.`,h,[h==='has'?'have':'has','is'],['He, she and it go with has. I, you, we and they go with have.',`${s} ${h} ${p} ${e}.`]):c(`${s} ${h} ___ ${e}.`,p,[w,{eaten:'eated',gone:'goed',seen:'sawn',written:'writed',taken:'taked',broken:'breaked',drawn:'drawed',given:'gived'}[p]],`After ${h}, use ${p}. We say I ${w} it, but I have ${p} it.`)};
const speech=()=>{const n=nm(),[t,v]=pick([['Hello,','said'],['Stop!','shouted'],['Are you ready?','asked'],['I am hungry,','said'],['Look at that!','cried'],['Where is my hat?','asked'],['Be quiet,','whispered']]);return c('Which one is right?',`“${t}” ${v} ${n}.`,[`“${t} ${v}” ${n}.`,`${t} “${v} ${n}.”`],['Inverted commas go only round the words that are spoken.',`The spoken words are: ${t.replace(/,$/,'')}`])};
const PR=rows(`
The cat hid ___ the bed.|under|because|slowly|Under tells you where.
We played ___ lunch.|after|quickly|and|After tells you when.
The bird flew ___ the house.|over|happy|if|Over tells you where.
She sat ___ her two friends.|between|although|loudly|Between tells you where.
We stayed inside ___ the storm.|during|or|softly|During tells you when.
He walked ___ the bridge.|across|because|sadly|Across tells you where.
The keys are ___ the drawer.|in|but|gently|In tells you where.
Brush your teeth ___ bedtime.|before|and|neatly|Before tells you when.
The dog ran ___ the park.|through|so|proudly|Through tells you where.`);
const prep=()=>{const [q,a,x,y,h]=pick(PR);return c(q,a,[x,y],[h,'Words that show where or when are called prepositions.'])};
const TIME=rows(`
First we mixed the cake. ___ we baked it.|Then|Because|Under|Then shows what came next.
Dinner is ready, so come here ___!|now|yesterday|over|It is ready at this time.
We went to the zoo. ___ we came home.|Afterwards|Although|Between|It happened later.
Wash the apple. ___ cut it up.|Next|But|Inside|Next shows the order.
It rained all day. ___ the sun came out.|Finally|Or|Beside|Finally shows the last thing.
I am busy, so I will help you ___.|soon|last week|because|Soon means in a short time.
We were late. ___, we missed the film.|Therefore|Under|Yesterday|Therefore shows what happened because of it.`);
const timeW=()=>{const [q,a,x,y,h]=pick(TIME);return c(q,a,[x,y],h)};
const clause=()=>{const n=nm(),[m,s]=pick([['I wore boots','because it was muddy'],['We went home','when it got dark'],[`${n} smiled`,'although the bus was late'],['The dog barked','when the bell rang'],['I will help','if you ask me'],['The baby slept','while we washed up']]);return R(0,1)?c(`${m} ${s}. Which part makes sense on its own?`,m,[s,s.split(' ').slice(0,2).join(' ')],['The main clause can be a sentence by itself.',`${m}. That makes sense.`]):c(`${m} ${s}. Which word joins the two parts?`,s.split(' ')[0],shuf([m.split(' ').pop(),s.split(' ').pop()]),'A conjunction joins two clauses.')};
const PRON=rows(`
Ella has a kite. ___ loves flying.|She|It|They|She stands for Ella.
Tom and Sam are here. ___ are early.|They|He|It|They stands for two or more people.
The ball is flat. ___ needs air.|It|She|They|It stands for a thing.
Dad cooked. ___ made soup.|He|They|It|He stands for Dad.
Mum and I ran. ___ won!|We|She|It|We means Mum and me.
This book belongs to me. It is ___.|mine|me|my|Mine means it belongs to me.
Give the pens to the girls. Give the pens to ___.|them|they|it|Them stands for the girls.
Leo lost his hat. Can you help ___?|him|he|it|Him stands for Leo.`);
const pron=()=>{const [q,a,x,y,h]=pick(PRON);return c(q,a,[x,y],[h,'We use pronouns so that we do not say the same name again.'])};

/* ---- words and meanings ---- */
const SYN=list('big:large:tiny,happy:glad:cross,cold:chilly:hot,fast:quick:slow,small:little:huge,shout:yell:whisper,begin:start:stop,angry:cross:calm,smart:clever:silly,scared:afraid:brave,sleepy:tired:awake,shut:close:open,nice:pleasant:horrid,jump:leap:sit,noisy:loud:quiet,end:finish:start,unhappy:sad:cheerful,look:watch:listen,easy:simple:hard,wet:soaked:dry');
const same=()=>{const [w,s,o]=pick(SYN),z=pick(SYN.filter(x=>x[0]!==w&&x[1]!==s&&x[2]!==o&&x[0]!==s&&x[1]!==o));return R(0,1)?c(`Which word means nearly the same as ${w}?`,s,[o,z[0]===o||z[0]===s?'purple':z[0]],[`${w[0].toUpperCase()+w.slice(1)} and ${s} have nearly the same meaning.`,`${o[0].toUpperCase()+o.slice(1)} is the opposite, or very different.`]):c(`Which word is the opposite of ${w}?`,OPP[w]||o,[s,'purple'],`${OPP[w]||o} is as different from ${w} as it can be.`)};
const OPP={shout:'whisper',look:'ignore',jump:'sit'};
const abc=near=>()=>{const pool=near?pick([['cabin','candle','carpet','castle','cattle'],['scarf','school','season','silver','stone'],['table','tennis','tiger','tractor','turtle'],['beach','bench','bird','bridge','butter'],['magic','market','melon','mirror','monkey']]):['apple','bridge','carrot','dragon','engine','feather','garden','hammer','island','jungle','kettle','lemon','monkey','needle','orange','pencil'],l=shuf(pool).slice(0,3).sort();return R(0,1)?c('Which word comes first in a dictionary?',l[0],l.slice(1),near?['The first letters match, so look at the next letter.',`In order: ${l.join(', ')}.`]:`Think of the alphabet. In order: ${l.join(', ')}.`):c('Which list is in alphabetical order?',l.join(', '),[[l[1],l[0],l[2]].join(', '),[l[2],l[1],l[0]].join(', ')],near?'Look at the second letter when the first letters match.':'Check the first letter of each word.')};
const HOM=s=>{const L=rows(s);return()=>{const [q,a,x,y,h]=pick(L);return c(q,a,[x,y],h)}};
const hom2=HOM(`
I can ___ a ship.|see|sea|seen|You see with your eyes. The sea is water.
We swam in the ___.|sea|see|seen|The sea is water.
Come and sit ___.|here|hear|hare|Here is a place. You hear with your ear.
Can you ___ the music?|hear|here|hair|You hear with your ear.
The ___ is shining.|sun|son|sum|The sun is in the sky. A son is a boy.
Their ___ is six years old.|son|sun|song|A son is a boy.
The wind ___ hard.|blew|blue|blow|Blew is what the wind did. Blue is a colour.
My coat is ___.|blue|blew|blow|Blue is a colour.
A ___ slept in the cave.|bear|bare|beer|A bear is an animal. Bare means not covered.
He walked on the sand with ___ feet.|bare|bear|bar|Bare means not covered.
We ___ the match!|won|one|wan|Won means came first. One is 1.
I have only ___ biscuit.|one|won|on|One is the number 1.
The ___ rode a horse.|knight|night|nite|A knight wears armour.
Owls wake up at ___.|night|knight|nite|Night is when it is dark.
I am going ___ school.|to|two|too|To tells you where.
I have ___ hands.|two|to|too|Two is the number 2.
This bag is ___ heavy.|too|to|two|Too means more than you want.
They lost ___ keys.|their|there|they’re|Their means it belongs to them.
Put the box over ___.|there|their|they’re|There is a place. It has here inside it.
___ going to the park.|They’re|Their|There|They’re is short for they are.
Please be ___ in the library.|quiet|quite|quit|Quiet means not noisy.
It is ___ cold today.|quite|quiet|quit|Quite means fairly.
A ___ landed on the flower.|bee|be|been|A bee is an insect.
I want to ___ a vet.|be|bee|been|Be is a verb.`), hom3=HOM(`
Do not ___ the window.|break|brake|brick|Break means smash. A brake stops a bike.
Use the ___ to stop your bike.|brake|break|brick|A brake stops things.
We had steak, a nice piece of ___.|meat|meet|met|Meat is food. Meet means come together.
I will ___ you at the gate.|meet|meat|met|Meet means come together.
We put ___ in the cake.|flour|flower|floor|Flour is for baking.
The bee sat on a ___.|flower|flour|floor|A flower grows.
The ball went ___ the window.|through|threw|though|Through means from one side to the other.
She ___ the ball to me.|threw|through|thorough|Threw is what you did with your arm.
I ate the ___ cake.|whole|hole|whale|Whole means all of it.
The dog dug a ___.|hole|whole|hall|A hole is an empty space.
Tie a ___ in the rope.|knot|not|note|You tie a knot.
It is ___ raining.|not|knot|note|Not means it isn’t.
The ___ will be sunny.|weather|whether|wetter|Weather is sun, wind and rain.
I do not know ___ to go.|whether|weather|wither|Whether means if.
Everyone came ___ Ben.|except|accept|expect|Except means but not.
Please ___ this gift.|accept|except|expect|Accept means take it.
___ coat is this?|Whose|Who’s|Who|Whose asks who it belongs to.
___ at the door?|Who’s|Whose|Hows|Who’s is short for who is.
The horse has a long ___.|mane|main|man|A mane is hair on a horse’s neck.
This is the ___ road.|main|mane|man|Main means most important.
I love a ___ of cake.|piece|peace|pea|A piece is a part. It has pie inside it.
They wanted ___, not war.|peace|piece|peas|Peace means no fighting.
I need a ___ to wrap it, not a new hat.|bow|bough|boo|A bow is tied with ribbon.
The ___ on the bus was £2.|fare|fair|far|A fare is money for a trip.
It is only ___ if we take turns.|fair|fare|far|Fair means everyone is treated well.`);
const FAM=list('solve:solution:silver,help:helpful:helmet,sign:signature:sing,play:playful:plate,act:actor:ant,medicine:medical:melon,child:childhood:chilly,teach:teacher:teapot,bake:baker:basket,friend:friendly:fried,music:musician:mustard,real:really:reel,care:careless:carrot,paint:painting:paper,sail:sailor:sale'),
 fam=()=>{const [w,a,b]=pick(FAM),z=pick(FAM.filter(x=>x[0]!==w));return c(`Which word is in the same family as ${w}?`,a,[b,z[2]],['Words in a family share a root and a meaning.',`${w} and ${a} go together.`])};
const PRE=list('unhappy:not happy:very happy,disagree:not agree:agree again,redo:do again:not do,misspell:spell wrongly:spell again,submarine:under the sea:over the sea,supermarket:a very big shop:a small shop,autograph:your own signature:a photo of a friend,replay:play again:play badly,invisible:not able to be seen:easy to see,impossible:not possible:very possible,illegal:against the law:inside the law,dislike:not like:like a lot,unfair:not fair:very fair,rebuild:build again:knock down,misbehave:behave badly:behave well,antifreeze:stops freezing:makes ice'),
 pre=()=>{const [w,a,b]=pick(PRE),z=pick(PRE.filter(x=>x[0]!==w&&x[1]!==a));return c(`What does ${w} mean?`,a,[b,z[1]],['Look at the prefix at the start of the word.',{un:'un- means not',di:'dis- means not',re:'re- means again',mi:'mis- means wrongly',su:w[2]==='b'?'sub- means under':'super- means above or bigger',au:'auto- means self',in:'in- means not',im:'im- means not',il:'il- means not',an:'anti- means against'}[w.slice(0,2)]+'.'])};
const SUF=list('care:careful:full of care,hope:hopeless:without hope,fear:fearless:without fear,help:helpful:giving help,quick:quickly:in a quick way,kind:kindness:being kind,sad:sadness:being sad,colour:colourful:full of colour,slow:slowly:in a slow way,enjoy:enjoyment:being happy with something,use:useless:of no use,loud:loudly:in a loud way,pain:painful:full of pain,end:endless:without end,dark:darkness:being dark'),
 suf=()=>{const [r,w,m]=pick(SUF),e=w.slice(r.length),o=shuf(['ful','less','ness','ly','ment'].filter(x=>x!==e)).slice(0,2);return c(`Which word means ${m}?`,w,['care','hope','fear','help','colour','use','pain'].includes(r)?[r+(e==='ful'?'less':'ful'),r+'ness'].map(x=>x==='colourness'?'colourly':x):o.map(x=>r+x),['-ful means full of. -less means without. -ly tells how. -ness and -ment make nouns.',`${r} + ${e} = ${w}`])};

/* ---- reading ---- */
const read=()=>{const n=nm(),n2=pick(names.filter(x=>x!==n)),col=pick(['red','blue','green','yellow']),th=pick(['kite','scarf','bucket','torch','drum']),pl=pick(['park','beach','market','library','farm']),d=pick(['Monday','Tuesday','Friday','Sunday']),f=pick(['an apple','a bun','some soup','a pear']),txt=`On ${d}, ${n} took a ${col} ${th} to the ${pl}. ${n2} came too, and they shared ${f}.`,o=(a,l)=>shuf(l.filter(x=>x!==a)).slice(0,2);return pick([()=>c(`${txt} Where did they go?`,`The ${pl}`,o(pl,['park','beach','market','library','farm']).map(x=>'The '+x),['Look for the word to, then a place.',`It says “to the ${pl}”.`]),()=>c(`${txt} When was it?`,d,o(d,['Monday','Tuesday','Friday','Sunday']),`The first two words tell you: On ${d}.`),()=>c(`${txt} What did they share?`,f[0].toUpperCase()+f.slice(1),o(f,['an apple','a bun','some soup','a pear']).map(x=>x[0].toUpperCase()+x.slice(1)),`Find the word shared. The answer comes next.`),()=>c(`${txt} What colour was the ${th}?`,col,o(col,['red','blue','green','yellow']),`The colour is just before the word ${th}.`),()=>c(`${txt} Who brought the ${th}?`,n,[n2,pick(names.filter(x=>x!==n&&x!==n2))],`It says ${n} took it.`)])()};
const FEEL=rows(`
N hid behind the sofa and held his breath.|Scared|Proud|Bored|People hide when they are scared.
N jumped up and down and could not stop smiling.|Excited|Sleepy|Cross|Jumping and smiling are happy clues.
N rubbed both eyes and yawned.|Tired|Angry|Hungry|A yawn is a clue for tired.
N stamped one foot and folded both arms.|Angry|Happy|Calm|Stamping is a cross thing to do.
N held up the medal for everyone to see.|Proud|Sad|Scared|You show a medal when you are proud.
N sat alone and wiped away a tear.|Sad|Excited|Proud|Tears are a clue for sad.
N looked at the clock, sighed and tapped the table.|Bored|Scared|Proud|Sighing and tapping show that you are waiting.
N took the biggest slice and ate it in one bite.|Hungry|Sleepy|Shy|Eating fast is a clue for hungry.
N looked down and spoke in a tiny voice.|Shy|Angry|Excited|A tiny voice can mean shy.`);
const feel=()=>{const [s,a,x,y,h]=pick(FEEL);return c(`${s.replace('N',nm()).replace(' his ',' their ')} How did this person feel?`,a,[x,y],[h,'The writer shows the feeling and does not say it.'])};
const MEAN=rows(`
The enormous whale filled the bay.|very big|very small|very old|It filled the whole bay, so it must be big.
The ancient castle was falling down.|very old|very new|very tall|New castles do not fall down.
She crept silently past the baby.|with no noise|very fast|with a shout|You do not want to wake a baby.
The soup was scorching, so he blew on it.|very hot|very cold|very salty|You blow on hot food.
They were famished and ate three plates.|very hungry|very full|very sleepy|Eating three plates is a clue.
The path was narrow, so we went one by one.|not wide|not long|not wet|There was no room for two people.
The puppy was timid and hid from us.|shy|brave|noisy|Hiding is a clue.
He was drenched after the storm.|very wet|very dry|very warm|A storm has a lot of rain.
The old bridge was fragile, so nobody crossed.|easy to break|very strong|very long|Nobody crossed because it might break.
She was delighted with her gift.|very pleased|very cross|very tired|A gift makes most people happy.`);
const mean=()=>{const [s,a,x,y,h]=pick(MEAN),w=s.match(/enormous|ancient|silently|scorching|famished|narrow|timid|drenched|fragile|delighted/)[0];return c(`${s} What does ${w} mean?`,a,[x,y],['Use the rest of the sentence as a clue.',h])};
const look=(y,a,b)=>()=>COURSE[y].english[R(a,b)-1].make();
const back=(y,t,a,b,pic,tip)=>({t,tip:tip||'You have seen all of these before. Take your time.',pic,make:look(y,a,b)});

/* the makers above, for the other years */
KIT.E={wk,c,rows,list,nm,names,spelling,cls,inSent,phrase,plural,past,ing,comp,contr,owns,ownsMany,joins,J2,J3,kinds,ends,caps,commas,aan,perfect,speech,prep,timeW,clause,pron,same,abc,HOM,hom2,hom3,fam,pre,suf,read,feel,mean,back};
COURSE[2].english=[
/* ---- autumn term ---- */
wk('Words with -dge and -ge','Use -dge straight after a short vowel sound. Use -ge after other sounds.','dge ge j','ba[dge] e[dge] bri[dge] fu[dge] a[ge] hu[ge] chan[ge] villa[ge]','bridge-at-night',cls('noun'),cls('noun','verb')),
wk('The j sound','Before e, i and y the j sound is often written g. Before a, o and u it is j.','g j dg','[g]em [g]iant ma[g]ic [g]iraffe ener[g]y [j]acket [j]ar [j]og','giraffe',cls('verb'),cls('noun','verb'),inSent('noun','verb')),
wk('Soft c','The s sound is written c before e, i and y.','c s ss','ra[c]e i[c]e ni[c]e [c]ity fan[c]y fa[c]e pen[c]il sli[c]e','ice',caps,ends),
wk('Silent k and g','The k in kn and the g in gn are silent.','kn n gn','[kn]ock [kn]uckle [kn]ee [kn]ife [kn]eel [gn]at [gn]aw [gn]ome','kitchen-knife',caps,cls('noun','adjective')),
wk('Silent w','The w in wr is silent.','wr r rr','[wr]ite/rr/rw [wr]ote/rr/rw [wr]ong [wr]ap/rr/rw [wr]ist [wr]eck [wr]iggle [wr]itten','writing-hand',kinds,ends),
wk('Words ending in -le','Most words with this end sound are spelt -le.','le el al','tab[le] app[le] bott[le] litt[le] midd[le] peop[le] simp[le] puzz[le]','red-apple',kinds,joins(J2)),
wk('Words ending in -el','Use -el after m, n, r, s, v, w and often after k.','el le al','cam[el] tunn[el] squirr[el] trav[el] tow[el] tins[el] jew[el] kenn[el]','camel',joins(J2),from(2,'Joining words')),
wk('Words ending in -al','Many describing words end in -al.','al le el','met[al] ped[al] capit[al] hospit[al] anim[al] loc[al] ment[al] roy[al]','hospital',phrase,cls('adjective')),
wk('Words ending in -il','Only a few words end in -il. Learn them.','il le al','penc[il] foss[il] nostr[il] pup[il] Apr[il] gerb[il] ev[il] unt[il]','pencil',phrase,inSent('adjective','noun')),
wk('The y in fly','At the end of a word this sound is often just y.','y ie igh','cr[y] fl[y] dr[y] tr[y] repl[y] Jul[y] sk[y] sp[y]','airplane',past,from(2,'Yesterday words')),
wk('Change y to i, add -es','After a consonant, y changes to i before -es.','ies ys yes','fl[ies] tr[ies] repl[ies] cop[ies] bab[ies] carr[ies] part[ies] stor[ies]','baby',plural,from(2,'One and more than one')),
wk('Change y to i, then the ending','Change y to i before -ed, -er and -est, but keep it before -ing.','ied yed yd','cop[ied] cr[ied] repl[ied] tr[ied] happ[ier]/yer/er funn[iest]/yest/est cop[ying]/iing/eing cr[ying]/iing/eing','clown-face',comp,from(2,'Big, bigger, biggest')),
wk('Everyday tricky words 1','These words do not follow the rules. Learn them by heart.','','d[oor]/or/oar fl[oor]/or/oar p[oor]/or/ur bec[ause]/os/ose f[ind]/ighnd/yned k[ind]/ynd/ighnd ch[ild]/yld/ighld w[ild]/yld/ighld','door',from(2,'Tricky words'),abc()),
back(2,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Drop the e','Take off the silent e before -ing, -ed, -er, -est and -y.','','hik[ing]/eing/ying hik[ed]/eed/d nic[er]/eer/r shin[y]/ey/ie mak[ing]/eing/ying bak[ing]/eing/yng nic[est]/eest/ist smil[ing]/eing/yng','person-biking',ing,from(2,'It is happening now')),
wk('Double the letter','After one short vowel, double the last letter before the ending.','','ho[pp]ing/ppp/bp pa[tt]ed/ttt/dt hu[mm]ing/m/nm dro[pp]ed/p/bp sa[dd]er/d/td ru[nn]er/n/mn fa[tt]er/ttt/dt ru[nn]y/n/mn','rabbit',ing,past),
wk('The a in ball','Before l and ll this sound is spelt a.','a or au','[a]ll b[a]ll c[a]ll w[a]lk t[a]lk [a]lways sm[a]ll f[a]ll','basketball',kinds,ends),
wk('The o in mother','Sometimes the u sound is written with o.','o u a','[o]ther m[o]ther br[o]ther n[o]thing M[o]nday m[o]ney s[o]me/u/oo c[o]me/u/oo','woman',commas,caps),
wk('Words ending in -ey','Add -s to make more than one: keys, donkeys.','ey y ie','k[ey] donk[ey] monk[ey] chimn[ey] vall[ey] hon[ey] turk[ey] jock[ey]','monkey',plural,commas),
wk('The a after w and qu','After w and qu the o sound is written a.','a o u','w[a]nt/u/oh w[a]tch w[a]llet qu[a]ntity squ[a]sh w[a]sp sw[a]n w[a]sh','swan',cls('adverb'),inSent('adverb','verb')),
wk('Words with wor','After w this sound is written or.','or er ur','w[or]d w[or]k w[or]m w[or]ld w[or]th w[or]se w[or]st/er/ar w[or]ship','worm',cls('adverb','adjective'),inSent('adverb','adjective','verb','noun')),
wk('Words with war','After w this sound is written ar.','ar or aw','w[ar] w[ar]m/au/aw tow[ar]ds rew[ar]d/aw/oar w[ar]n/au/aw sw[ar]m w[ar]drobe aw[ar]d','trophy',same,from(2,'What kind of word?')),
wk('The s in treasure','This soft buzzing sound is written s.','s sh z','televi[s]ion trea[s]ure u[s]ual mea[s]ure plea[s]ure vi[s]ion lei[s]ure ca[s]ual','television',same,read),
wk('Endings -ment and -ness','These endings make naming words.','','enjoy[ment]/mint/mant sad[ness]/nes/niss pay[ment]/mant/mint kind[ness]/nes/niss dark[ness]/nis/nes move[ment]/mint/mant ill[ness]/nes/niss treat[ment]/mint/mant','smiling-face',suf,from(2,'Word endings')),
wk('Everyday tricky words 2','These words do not follow the rules. Learn them by heart.','','m[o]st/oa/ow [o]nly/oa/ow b[o]th/oa/ow c[o]ld/oa/ow g[o]ld/oa/ow ev[er]y/a/ee gr[ea]t/ay/ai br[ea]k/ay/ai','ice',from(2,'Tricky words'),read),
back(2,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Endings -ful and -less','-ful means full of and has one l. -less means without.','','care[ful]/full/fil play[ful]/full/fil hope[less]/les/liss help[ful]/full/fil use[less]/les/liss fear[less]/les/liss colour[ful]/full/fil end[less]/les/liss','rainbow',suf,read),
wk('Endings with -ly','-ly tells how. If the word ends in y, change it to i first.','','bad[ly]/ley/lie quick[ly]/ley/lie happ[ily]/yly/ely slow[ly]/ley/lie sad[ly]/ley/lie angr[ily]/yly/ely loud[ly]/ley/lie luck[ily]/yly/ely','snail',cls('adverb'),suf),
wk('Short forms','The apostrophe goes where letters are missing.','','ca[n’t]/’nt/nt did[n’t]/’nt/nt has[n’t]/’nt/nt could[n’t]/’nt/nt it[’s]/s’/z I[’ll]/l’l/’l is[n’t]/’nt/nt was[n’t]/’nt/nt','scissors',contr,contr),
wk('Who does it belong to?','Add an apostrophe and s to the owner.','','girl[’s]/s’s/z’ child[’s]/s’s/z’ man[’s]/s’s/z’ dog[’s]/s’s/z’ Sam[’s]/s’s/z’ cat[’s]/s’s/z’ king[’s]/s’s/z’ baby[’s]/ies’s/z’','crown',owns,owns),
wk('Words ending in -tion','The shun sound at the end is spelt -tion.','tion shun sion','sta[tion] fic[tion] mo[tion] sec[tion] ac[tion] na[tion] ques[tion]/chun/tian posi[tion]','station',kinds,joins(J2)),
wk('Same sound, different word 1','Think about the meaning, then choose the spelling.','','th[ere]/ear/ier h[ear]/eer/ier qui[et]/yt/ut qui[te]/ght/yt s[ee]/ie/ey b[ear]/eir/ayr o[ne]/un/nn s[un]/onn/unn','ear',hom2,from(2,'Same sound, different word')),
wk('Same sound, different word 2','Think about the meaning, then choose the spelling.','','kn[igh]t/ie/ei bl[ue]/oo/uw bl[ew]/oo/uw th[eir]/ier/ayr t[wo]/uu/ew t[oo]/uu/ou n[igh]t/ie/ei b[ee]/iy/ie','honeybee',hom2,hom2),
wk('Everyday tricky words 3','These words do not follow the rules. Learn them by heart.','','b[eau]tiful/ew/u p[eo]ple/ee/ea w[a]ter/or/au w[ou]ld/oo/uo c[ou]ld/oo/uo sh[ou]ld/oo/uo wh[o]/oo/uo h[our]/ower/owr','droplet',from(2,'Read and think'),same),
wk('Everyday tricky words 4','These words do not follow the rules. Learn them by heart.','','s[u]gar/hu/oo [eye]/iy/aye cl[othes]/oaths/ows b[u]sy/i/e h[al]f/ar/arl m[o]ney/u/a pr[e]tty/i/a ag[ai]n/e/ea','candy',feel,mean),
wk('Everyday tricky words 5','These words do not follow the rules. Learn them by heart.','','f[a]st/ar/ah l[a]st/ar/ah p[a]th/ar/ah b[a]th/ar/ah cl[a]ss/ar/ah gr[a]ss/ar/ah pl[a]nt/ar/ah f[a]ther/ah/aa','herb',feel,past),
wk('Everyday tricky words 6','These words do not follow the rules. Learn them by heart.','','m[o]ve/oo/u pr[o]ve/oo/u impr[o]ve/oo/u wh[o]le/oa/ow [a]ny/e/ei m[a]ny/e/ei par[ents]/unts/ants Chr[ist]mas/is/iss','christmas-tree',mean,comp),
wk('Writer’s week','Read each sentence out loud. Does it sound right?','','be[cause]/coz/cos fri[end]/nd/and sch[ool]/oul/ule w[ere]/ur/err th[ey]/ay/ai s[aid]/ed/ayd wh[ere]/air/ear wh[at]/ot/ut','pencil',commas,kinds,joins(J2),ing),
back(2,'The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];

COURSE[3].english=[
/* ---- autumn term ---- */
wk('Double before the ending','If the end of the word is said strongly, double the last letter.','','forge[tt]ing/t/td begi[nn]er/n/nm prefe[rr]ed/r/wr begi[nn]ing/n/nm admi[tt]ed/t/dt regre[tt]ing/t/dt garde[n]er/nn/nm limi[t]ed/tt/dt','seedling',cls('noun','verb','adjective','adverb'),inSent('noun','verb','adjective','adverb')),
wk('The y in myth','In the middle of these words the i sound is spelt y.','y i e','m[y]th g[y]m/i/ie p[y]ramid m[y]stery Eg[y]pt s[y]mbol cr[y]stal s[y]rup','desert',from(3,'Nouns, verbs and adjectives'),inSent('adverb','adjective')),
wk('The ou in young','In these words ou makes the u sound.','ou u o','y[ou]ng t[ou]ch d[ou]ble tr[ou]ble c[ou]ntry c[ou]sin c[ou]ple en[ou]gh','baby',joins(J3),from(3,'Joining sentences')),
wk('Prefixes dis- and mis-','dis- means not. mis- means wrongly.','','[dis]agree/diss/des [dis]appoint/diss/des [dis]obey/diss/des [dis]like/diss/des [mis]behave/miss/mes [mis]lead/miss/mes [mis]spell/mi/mes [mis]take/miss/mes','thinking-face',pre,from(3,'Prefixes')),
wk('Prefixes in-, im-, il- and ir-','They all mean not. The next letter tells you which one to use.','in im il ir','[in]active [in]correct [im]possible [im]mature [im]patient [il]legal [ir]regular [in]visible','ghost',pre,joins(J3)),
wk('Prefixes re- and sub-','re- means again. sub- means under.','','[re]do/ree/ri [re]fresh/ree/ri [re]turn/ree/ri [re]appear/ree/ri [sub]heading/sup/sab [sub]marine/sup/sab [sub]merge/sup/sab [sub]way/sup/sab','anchor',pre,aan),
wk('Prefixes inter-, super-, anti- and auto-','inter- means between, super- above, anti- against and auto- self.','','[inter]act/enter/inta [inter]net/enter/inta [super]market/supper/soupa [super]man/supper/soupa [anti]septic/anty/ante [anti]clockwise/anty/antee [auto]graph/orto/otto [auto]matic/orto/otto','globe-with-meridians',aan,from(3,'A or an')),
wk('Words ending in -ation','-ation turns a verb into a noun.','ation ashun asion','inform[ation] ador[ation] sens[ation] prepar[ation] admir[ation] don[ation] loc[ation] invit[ation]','envelope',prep,cls('noun','verb')),
wk('Adding -ly','Add -ly to make an adverb. Change y to i first.','','sad[ly]/ley/lie complete[ly]/ley/lie usual[ly]/y/ey final[ly]/y/ey happ[ily]/yly/ely angr[ily]/yly/ely gent[ly]/lely/ley simp[ly]/lely/ley','turtle',cls('adverb'),prep),
wk('Adding -ally','If the word ends in -ic, add -ally. Truly, duly and wholly are special.','','bas[ically]/icly/icaly frant[ically]/icly/icaly dramat[ically]/icly/icaly mag[ically]/icly/icaly tru[ly]/ely/ley du[ly]/ely/ley who[lly]/lely/ly publi[cly]/kly/cley','crystal-ball',timeW,prep),
wk('Year 3 words 1','Look, say, cover, write, check.','','acc[i]dent/e/a a[ct]ual/kt/tc a[dd]ress/d/dr an[sw]er/s/ss a[pp]ear/p/bp a[rr]ive/r/wr bel[ie]ve/ei/ee bi[cy]cle/sy/ci','bicycle',from(3,'Tricky spellings'),timeW),
wk('Year 3 words 2','Look, say, cover, write, check.','','br[ea]th/e/ee b[ui]ld/i/iu bu[sy]/zy/sey cal[e]ndar/a/i c[augh]t/ort/ought c[e]ntre/s/se cent[u]ry/e/a cert[ai]n/e/u','calendar',from(3,'Tricky spellings'),abc(1)),
wk('Year 3 words 3','Look, say, cover, write, check.','','cir[c]le/k/ck compl[e]te/ea/ee cons[i]der/e/a contin[ue]/ew/oo d[e]cide/i/ee d[e]scribe/i/ee di[ff]erent/f/ph di[ff]icult/f/ph','star',abc(1),mean),
back(3,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Words ending in -sure','This ending sounds like zhuh. It is always spelt -sure.','sure zure shure','mea[sure] trea[sure] plea[sure] enclo[sure] lei[sure] expo[sure] clo[sure] compo[sure]','money-bag',speech,from(3,'Speech marks')),
wk('Words ending in -ture','This ending sounds like chuh. It is often spelt -ture.','ture cher chure','crea[ture] furni[ture] pic[ture] na[ture] adven[ture] mix[ture] cap[ture] fu[ture]','framed-picture',speech,read),
wk('Words ending in -sion','If it sounds like zhun, it is spelt -sion.','sion tion shun','divi[sion] deci[sion] televi[sion] inva[sion] confu[sion] colli[sion] explo[sion] vi[sion]','television',perfect,from(3,'Have you ever?')),
wk('Words ending in -ous','-ous makes a word that describes.','ous us ouse','poison[ous] danger[ous] mountain[ous] fam[ous] vari[ous] enorm[ous] jeal[ous] seri[ous]','snake',cls('adjective'),perfect),
wk('Words ending in -tion','This is the most common way to spell the shun sound.','tion sion shun','inven[tion] injec[tion] ac[tion] comple[tion] men[tion] ques[tion]/chun/tian direc[tion] pollu[tion]','light-bulb',clause,from(3,'Joining sentences')),
wk('Words ending in -sion and -ssion','Use -ssion after a short vowel. Many verbs ending in d change to -sion.','','expre[ssion]/tion/shion discu[ssion]/tion/shion posse[ssion]/tion/shion permi[ssion]/tion/shion expan[sion]/tion/shun exten[sion]/tion/shun ten[sion]/tion/shun admi[ssion]/tion/shion','ticket',clause,joins(J3)),
wk('Words ending in -cian','Many jobs end in -cian.','cian tion sion','musi[cian] electri[cian] magi[cian] politi[cian] mathemati[cian] opti[cian] beauti[cian] physi[cian]','violin',fam,from(3,'Word families')),
wk('The ch in school','In these words ch sounds like k.','ch k ck','s[ch]eme [ch]orus [ch]emist e[ch]o [ch]aracter s[ch]ool stoma[ch] an[ch]or','anchor',fam,pron),
wk('The ch in chef','These words came from French. The ch sounds like sh.','ch sh s','[ch]ef [ch]alet ma[ch]ine bro[ch]ure para[ch]ute mousta[ch]e [ch]andelier [ch]ute','parachute',pron,read),
wk('Words ending in -gue and -que','The last two letters are silent. These words came from French.','','lea[gue]/g/ug ton[gue]/g/ug va[gue]/g/yg catalo[gue]/ge/gg anti[que]/k/ck uni[que]/k/ck che[que]/k/cc mos[que]/k/ck','tongue',mean,same),
wk('Year 3 words 4','Look, say, cover, write, check.','','ear[ly]/ley/lie ear[th]/ff/ft [eigh]t/ate/ayt en[ough]/uff/uf ex[er]cise/ur/ir exp[e]rience/ea/ee extr[eme]/eem/eam f[a]mous/ay/ai','person-running',feel,from(3,'Read and understand')),
back(3,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('The sc in science','In these words the c is silent.','sc s ss','[sc]ience [sc]ene di[sc]ipline fa[sc]inate cre[sc]ent [sc]issors mu[sc]le a[sc]end','scissors',abc(1),prep),
wk('The ei, eigh and ey in weigh','All three can make the ay sound.','','v[ei]n/ay/ea w[eigh]/ey/aigh [eigh]t/ayt/aigh n[eigh]bour/ay/aigh th[ey]/ay/ai ob[ey]/ay/ai sl[eigh]/ai/aigh gr[ey]/ai/ei','sled',read,joins(J3)),
wk('It belongs to all of them','If the word already ends in s, just add an apostrophe.','','girls[’]/’s/s boys[’]/’s/s children[’s]/s’/s men[’s]/s’/s babies[’]/’s/s teachers[’]/’s/s people[’s]/s’/s women[’s]/s’/s','school',ownsMany,ownsMany,owns),
wk('Same sound, different word','Think about the meaning, then choose the spelling.','','br[ea]k/ay/ai fl[our]/owr/ouer thr[ough]/oo/uw thr[ew]/oo/uw w[ea]ther/ei/ae a[cc]ept/ks/x m[a]ne/ay/ey p[ie]ce/ei/ey','bread',hom3,hom3,from(3,'Words that sound the same')),
wk('Year 3 words 5','Look, say, cover, write, check.','','fav[our]ite/or/er Feb[ru]ary/u/ua forw[ar]d/ood/ud fr[ui]t/oo/ew gramm[ar]/er/or gr[ou]p/oo/u g[u]ard/h/w g[u]ide/h/w','red-apple',timeW,speech),
wk('Year 3 words 6','Look, say, cover, write, check.','','h[ear]d/ur/eer h[ear]t/ur/air h[eigh]t/ite/ight hist[o]ry/e/a im[a]gine/i/e incr[ea]se/ee/ie import[a]nt/e/u int[ere]st/re/rr','red-heart',perfect,clause),
wk('Year 3 words 7','Look, say, cover, write, check.','','i[s]land/y/ss kn[ow]ledge/o/oll l[ear]n/ur/er leng[th]/ht/ff lib[ra]ry/a/ery mat[er]ial/ear/eer medi[c]ine/s/ss min[ute]/it/et','desert-island',mean,pron),
wk('Year 3 words 8','Look, say, cover, write, check.','','n[a]tural/ai/e na[ugh]ty/w/ugt not[ice]/iss/ise occa[s]ion/z/sh oft[en]/un/on o[pp]osite/p/bp ord[i]nary/e/a part[i]cular/e/a','deciduous-tree',same,fam),
wk('Year 3 words 9','Look, say, cover, write, check.','','p[e]culiar/i/ea perh[aps]/apps/abs pop[u]lar/oo/a pos[i]tion/e/a po[ss]ess/s/z po[ss]ible/s/c pot[atoes]/atos/aters pre[ss]ure/sh/s','potato',feel,abc(1)),
wk('Year 3 words 10','Look, say, cover, write, check.','','prob[ab]ly/b/erb prom[ise]/iss/iz purp[ose]/us/oss qu[ar]ter/or/aw q[ue]stion/we/e rec[e]nt/i/u r[eg]ular/ej/egg r[ei]gn/ay/ai','pie',from(3,'Read and understand'),mean),
wk('Year 3 words 11','Look, say, cover, write, check.','','rem[em]ber/en/im sent[e]nce/a/i sep[a]rate/e/i spec[ial]/ul/shal str[aigh]t/ate/ayt str[a]nge/ai/ay str[eng]th/en/ing surp[r]ise/w/rr','pencil',speech,clause,timeW),
wk('Writer’s week','Read each sentence out loud. Does it sound right?','','th[ough]/oh/ow alth[ough]/oh/ow th[ough]t/or/aw thr[ough]/oo/uw v[ari]ous/ery/airi w[ei]ght/ay/ai w[o]man/u/oo w[o]men/i/u','notebook',speech,joins(J3),perfect,pron,commas),
back(3,'The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
}
