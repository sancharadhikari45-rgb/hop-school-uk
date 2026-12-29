/* YEAR 1 ENGLISH (ages 5 to 6), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Each week has 8 phonics words and simple reading and writing questions. The word format is explained in course-english.js.
   Never move a week: saved progress uses its number. */
{
const {R,pick,shuf} = KIT, {wk,c,rows,list,nm,caps,plural,comp,ing,past,back,joins} = KIT.E;
const bankOf=s=>{const L=rows(s);return()=>{const [q,a,x,y,h]=pick(L);return c(q,a,[x,y],h)}};
/* a picture and three words */
const PW=list('cat:cat:cot:cap,dog:dog:dig:dot,sun:sun:sum:son,bed:bed:bad:bid,fish:fish:dish:fist,frog:frog:fog:from,duck:duck:dock:deck,key:key:kit:knee,bus:bus:bun:bug,egg:egg:leg:ego,tree:tree:three:try,star:star:stair:scar,house:house:horse:mouse,moon:moon:noon:mood,book:book:look:boot,bell:bell:ball:bull,pig:pig:peg:big,cow:cow:crow:cot,bee:bee:bed:sea,hat:hat:hot:hit,ship:ship:shop:chip,boat:boat:boot:goat,rain:rain:ran:ruin,snake:snake:snack:shake,cake:cake:lake:cook,bird:bird:bud:bread,lion:lion:line:loin,apple:apple:ample:able');
const PMAP={bus:'bus',hat:'top-hat',house:'house',moon:'full-moon',book:'open-book',boat:'sailboat',rain:'cloud-with-rain',cake:'shortcake',apple:'red-apple',bee:'honeybee',tree:'deciduous-tree',frog:'frog',egg:'egg'};
const picWord=()=>{const [k,a,x,y]=pick(PW);return c('Which word matches the picture?',a,[x,y],[`Say each sound: ${[...a].join(' ')}.`,`The word is ${a}.`],PMAP[k]||k)};
const RH=list('cat:hat:cup,dog:frog:dig,sun:run:sit,cake:lake:cook,tree:bee:try,ball:wall:bell,king:ring:kick,moon:spoon:man,house:mouse:horse,fish:dish:fast,bed:red:bad,box:fox:bag,night:light:net,car:star:cat,boat:goat:boot,rain:train:run,chair:bear:cheer,nose:rose:nice,sheep:sleep:shop,book:look:back');
const rhyme=()=>{const [w,a,x]=pick(RH),z=pick(RH.filter(r=>r[0]!==w&&r[0]!==x&&r[1]!==a&&r[0].slice(-2)!==w.slice(-2)&&r[0].slice(-2)!==a.slice(-2)&&!(w==='tree'&&/e$/.test(r[0]))));return c(`Which word rhymes with ${w}?`,a,[x,z[0]],['Words that rhyme end with the same sound.',`${w}, ${a}`])};
const AB='abcdefghijklmnopqrstuvwxyz';
const letter=()=>{const i=R(1,24),k=R(0,2);if(k===2){const a=AB[i].toUpperCase();return c(`Which is the capital of ${AB[i]}?`,a,shuf([...AB.toUpperCase()].filter(x=>x!==a)).slice(0,2),`${AB[i]} and ${a} are the same letter.`)}const a=AB[k?i+1:i-1];return c(`Which letter comes ${k?'after':'before'} ${AB[i]}?`,a,shuf([...AB].filter(x=>x!==a&&x!==AB[i])).slice(0,2),`Say the alphabet: ${AB.slice(Math.max(0,i-2),i+3).split('').join(' ')}.`)};
const FS=list('ball:b,cat:c,dog:d,fish:f,goat:g,hat:h,jam:j,kite:k,lion:l,moon:m,nose:n,pig:p,queen:q,ring:r,sun:s,tent:t,van:v,web:w,zip:z,shop:sh,chair:ch,thumb:th');
const first=()=>{const [w,s]=pick(FS),o=shuf(FS.filter(x=>x[1][0]!==s[0]&&!(/^[ckq]$/.test(x[1])&&/^[ckq]$/.test(s)))).slice(0,2).map(x=>x[1]);return c(`What sound does ${w} start with?`,s,o,`Say it slowly: ${w}. It starts with ${s}.`)};
const beats=()=>{const [w,k,h]=pick(rows(`cat|1|cat
banana|3|ba-na-na
rabbit|2|rab-bit
elephant|3|el-e-phant
sun|1|sun
apple|2|ap-ple
tiger|2|ti-ger
butterfly|3|but-ter-fly
dinosaur|3|di-no-saur
fish|1|fish
monkey|2|mon-key
caterpillar|4|cat-er-pil-lar
window|2|win-dow
umbrella|3|um-brel-la`));return c(`Clap the word ${w}. How many claps?`,k,shuf(['1','2','3','4'].filter(x=>x!==k)).slice(0,2),`Clap each beat: ${h}.`)};
const end=()=>{const n=nm(),[s,a,h]=pick([['Where is the cat','?','It asks something.'],[`${n} has a red hat`,'.','It tells us something.'],['Can you swim','?','It asks something.'],['We went to the park','.','It tells us something.'],['What is your name','?','It asks something.'],[`${n} can run fast`,'.','It tells us something.'],['Look out','!','You would shout it.'],['Help','!','You would shout it.'],['The sun is hot','.','It tells us something.'],[`Is ${n} at home`,'?','It asks something.']]);return c(`${s} __ What goes at the end?`,a,['.','?','!'].filter(x=>x!==a),h)};
const sent=()=>{const [a,x,y]=pick(rows(`The dog can run.|the dog can run.|The dog can run
I like red jam.|i like red jam.|I like red jam
We sat on a log.|we sat on a log.|We sat on a log
The cat is big.|The cat is big|the cat is big
She has a pet frog.|she has a pet frog.|She has a pet frog
My mum is kind.|my mum is kind|My mum is kind
It is hot today.|it is hot today.|It is hot today`));return c('Which sentence is right?',a,[x,y],['Start with a capital letter.','End with a full stop.'])};
const orderW=()=>{const a=pick(['The cat sat down','I can see you','We like to swim','The duck is wet','She has a hat','He ran to school','My dog is big','It is a red bus']),w=a.toLowerCase().split(' '),j=l=>{const s=l.join(' ');return s[0].toUpperCase()+s.slice(1)};return c('Which one makes sense?',a,[j([...w].reverse()),j([w[1],w[0],...w.slice(2).reverse()])],'Read each one out loud. Which sounds right?')};
const and=bankOf(`
I have a cat ___ a dog.|and|on|is|And joins two things.
We ran ___ jumped.|and|at|the|And joins two actions.
The cup is ___ the table.|on|and|he|On tells us where.
The fish is ___ the water.|in|and|she|In tells us where.
I am going ___ the park.|to|and|is|To tells us where you go.
Mum ___ Dad are here.|and|in|to|And joins two people.
The bird is ___ the tree.|in|and|it|In tells us where.
It is wet ___ cold.|and|at|on|And joins two words.
Sit ___ the chair.|on|and|we|On tells us where.`);
const readS=()=>{const n=nm(),co=pick(['red','blue','green','pink']),th=pick(['hat','ball','kite','bag']),an=pick(['dog','cat','duck','frog']),v=pick(['ran','hid','slept','jumped']),t=`${n} has a ${co} ${th}. The ${an} ${v}.`,o=(a,l)=>shuf(l.filter(x=>x!==a)).slice(0,2);return pick([()=>c(`${t} What colour is the ${th}?`,co,o(co,['red','blue','green','pink']),`It says a ${co} ${th}.`),()=>c(`${t} What does ${n} have?`,`a ${th}`,o(th,['hat','ball','kite','bag']).map(x=>'a '+x),`It says ${n} has a ${co} ${th}.`),()=>c(`${t} Which animal ${v}?`,an,o(an,['dog','cat','duck','frog']),`It says the ${an} ${v}.`)])()};
const tale=bankOf(`
Who ate the porridge?|Goldilocks|Cinderella|Jack|She went into the three bears’ house.
Who climbed the beanstalk?|Jack|Goldilocks|The wolf|He sold a cow for magic beans.
Who lost a glass shoe?|Cinderella|Red Riding Hood|The troll|She ran away at midnight.
What did the wolf blow down first?|The straw house|The brick house|A tree|Straw is very light.
Who hid under the bridge?|The troll|A bear|The prince|He wanted to eat the billy goats.
Who dressed up as Grandma?|The wolf|The fox|Jack|He wanted to trick Red Riding Hood.
What did the Gingerbread Man do?|He ran away|He slept|He sang|Run, run, as fast as you can!
What did the ugly duckling become?|A swan|A goose|A hen|He grew up to be beautiful.
What did the giant say?|Fee fi fo fum|Ho ho ho|Who is there?|He could smell Jack.
How many pigs built houses?|3|2|5|Straw, sticks and bricks.
How do many fairy tales start?|Once upon a time|The end|Yours truly|It tells you a story is coming.
How do many fairy tales end?|Happily ever after|Once upon a time|Good morning|It means all is well.`);
const opp=()=>{const [w,a,x]=pick(list('big:small:huge,hot:cold:warm,up:down:high,day:night:sun,happy:sad:glad,fast:slow:quick,wet:dry:damp,open:shut:door,old:new:grey,long:short:tall,in:out:on,full:empty:lots,hard:soft:rock,loud:quiet:noisy,first:last:start')),z=pick(['purple','spoon','jelly']);return c(`What is the opposite of ${w}?`,a,[x,z],`${w} and ${a} are as different as can be.`)};
const un=()=>{const [w,m]=pick(list('unhappy:not happy,unkind:not kind,untidy:not tidy,unwell:not well,unfair:not fair,unlock:open a lock,undo:open up,unpack:take out of a bag,unzip:open a zip')),z=shuf(['very big','very happy','close it','do it again','run fast','a small bag']).slice(0,2);return c(`What does ${w} mean?`,m,z,['un- at the front means not, or do the opposite.',`${w}: ${m}`])};
const comp2=()=>{const [a,b,x,y]=pick(rows(`foot|ball|cup|hen
sun|flower|chair|soup
rain|bow|bed|hat
snow|man|fork|dog
cup|cake|foot|pen
bed|room|egg|car
sand|castle|spoon|cat
star|fish|cup|bed
tooth|brush|sand|hat
butter|fly|run|jam
key|hole|milk|tree
pan|cake|moon|sock`));return c(`${a} + ${b} makes which word?`,a+b,[b+a,a+x],['Push the two words together.',`${a}${b}`])};
const days=bankOf(`
Which day comes after Monday?|Tuesday|Sunday|Friday|Monday, Tuesday, Wednesday.
Which word is a day?|Friday|Fridge|Freddy|Days end in day.
Which day comes before Sunday?|Saturday|Monday|Tuesday|Saturday, then Sunday.
How many letters are in the word day?|3|4|2|d, a, y.
Which day has the word sun in it?|Sunday|Monday|Tuesday|Sun and day.
Which one is written right?|Monday|monday|MonDay|Days start with one capital letter.
Which one is written right?|Wednesday|Wensday|Wednsday|Say it in parts: Wed-nes-day.`);

COURSE[1].english=[
/* ---- autumn term ---- */
wk('Words with ff and ll','After one short vowel, f and l are often doubled.','','o[ff]/f/ph pu[ff]/f/ph hu[ff]/f/ph cli[ff]/f/ph we[ll]/l/le hi[ll]/l/le be[ll]/l/le do[ll]/l/lle','bell',picWord,first,letter),
wk('Words with ss and zz','After one short vowel, s and z are often doubled.','','mi[ss]/s/c ki[ss]/s/c me[ss]/s/c le[ss]/s/c bu[zz]/z/sz fi[zz]/z/sz ja[zz]/z/sz fu[zz]/z/sz','honeybee',picWord,rhyme,letter),
wk('Words with ck','After one short vowel, the k sound is written ck.','ck c kk','du[ck] so[ck] ba[ck] ki[ck] ne[ck] lu[ck] ro[ck] bla[ck]','duck',picWord,rhyme,first),
wk('Words with ng and nk','Say ring, then rink. Can you hear the k?','','ri[ng]/n/gn ki[ng]/n/gn so[ng]/nn/gn lo[ng]/n/gn pi[nk]/nc/ngk ba[nk]/nc/ngk thi[nk]/nc/ngk su[nk]/nc/ngk','ring',rhyme,beats,letter),
wk('Words with tch','After one short vowel, ch is often written tch.','tch ch cth','ca[tch] fe[tch] ki[tch]en ma[tch] di[tch] wi[tch] pa[tch] hu[tch]','kitchen-knife',picWord,sent,beats),
wk('Words ending in ve','English words do not end in v. We add an e.','ve v f','ha[ve] li[ve] gi[ve]/v/ff lo[ve] do[ve] glo[ve] twel[ve] oli[ve]','gloves',sent,orderW,rhyme),
wk('Add s for more than one','One cat, two cats.','s z es','cat[s] dog[s] hat[s] cup[s] book[s] leg[s] bed[s] frog[s]','cat',plural,sent,picWord),
wk('Add es','After x, s, sh and ch, add es.','es s z','fox[es] box[es] bus[es] dish[es] wish[es] kiss[es] lunch[es] bench[es]','fox',plural,end,orderW),
wk('Words with ai and oi','ai and oi are used in the middle of words.','','r[ai]n/ay/a t[ai]l/ay/a tr[ai]n/ay/a w[ai]t/ay/ae p[ai]nt/ay/ae [oi]l/oy/oe c[oi]n/oy/oe s[oi]l/oy/oe','cloud-with-rain',rhyme,end,readS),
wk('Words with ay and oy','ay and oy are used at the end of words.','','d[ay]/ai/ae pl[ay]/ai/ae s[ay]/ai/ae w[ay]/ai/ae st[ay]/ai/ae b[oy]/oi/oe t[oy]/oi/oye enj[oy]/oi/oe','teddy-bear',readS,sent,opp),
wk('Magic e: a_e','The e at the end makes a say its name.','','c[ake]/aik/ayk m[ade]/aed/ayd g[ame]/aim/aym s[ame]/aim/aym t[ake]/aik/ayk s[afe]/aif/ayf n[ame]/aim/aym l[ake]/aik/ayk','shortcake',rhyme,readS,opp),
wk('Magic e: i_e','The e at the end makes i say its name.','','f[ive]/yve/iev r[ide]/yde/ied l[ike]/yke/iek t[ime]/iym/iem s[ide]/yde/ied k[ite]/yte/iet b[ike]/yke/iek sm[ile]/yle/iel','kite',tale,end,picWord),
wk('Tricky words 1','You cannot sound these out. Learn them by heart.','','th[e]/u/er s[aid]/ede/ayd w[as]/oz/uz [are]/ar/arr th[ey]/ay/ai y[ou]/oo/u m[y]/ie/igh w[e]/ie/ey','open-book',and,tale,readS),
back(1,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Magic e: o_e','The e at the end makes o say its name.','','h[ome]/oam/owm th[ose]/oze/owz w[oke]/oak/owk h[ope]/oap/owp h[ole]/oal/oll n[ose]/oze/owz r[ope]/oap/owp b[one]/oan/own','bone',rhyme,and,end),
wk('Magic e: u_e and e_e','The e at the end makes the vowel say its name.','','J[une]/oon/ewn r[ule]/ool/ewl t[ube]/oob/ewb [use]/yuz/uze c[ube]/oob/ewb t[une]/uin/ewn th[ese]/eez/eaz [Eve]/Eev/Eav','musical-note',caps,tale,picWord),
wk('Words with ar','ar is the sound you hear in car.','ar aa ah','c[ar] st[ar]t p[ar]k [ar]m g[ar]den f[ar]m sh[ar]k d[ar]k','automobile',caps,rhyme,readS),
wk('Words with ee','ee is the sound you hear in tree.','','s[ee]/ie/ey tr[ee]/ie/ey gr[ee]n/ie/ey m[ee]t/ie/ey w[ee]k/ie/ey sl[ee]p/ie/ey f[ee]t/ie/ey thr[ee]/ie/ey','deciduous-tree',and,opp,beats),
wk('Words with ea','ea can say ee, as in sea, or e, as in bread.','','s[ea]/ie/ey dr[ea]m/ie/ey m[ea]t/ie/ey [ea]ch/ie/ey r[ea]d/ie/ey h[ea]d/ae/ai br[ea]d/ae/eh inst[ea]d/ae/ai','bread',tale,end,orderW),
wk('Words with er and ir','er and ir can make the same sound.','','h[er]/ir/ur t[er]m/ir/ur v[er]b/ir/ur und[er]/ir/ur g[ir]l/er/ur b[ir]d/er/ur sh[ir]t/er/ur f[ir]st/er/ur','bird',readS,caps,opp),
wk('Words with ur','ur is the sound you hear in turn.','ur er ir','t[ur]n h[ur]t ch[ur]ch b[ur]st Th[ur]sday b[ur]n c[ur]l p[ur]ple','church',days,rhyme,and),
wk('Words with oo','oo is long in moon and short in book.','oo u ou','f[oo]d p[oo]l/ue/ou m[oo]n z[oo] b[oo]k t[oo]k f[oo]t w[oo]d','full-moon',picWord,sent,tale),
wk('Words with oa and oe','oa is used in the middle. oe is used at the end.','','b[oa]t/ow/oe c[oa]t/ow/oe r[oa]d/ow/ao c[oa]ch/ow/oe g[oa]l/ow/oe t[oe]/oa/ao g[oe]s/oa/ow s[oa]p/ow/oe','sailboat',rhyme,opp,end),
wk('Words with ou','ou is the sound you hear in out.','ou ow uo','[ou]t ab[ou]t m[ou]th ar[ou]nd s[ou]nd h[ou]se m[ou]se cl[ou]d','house',readS,past,orderW),
wk('Words with ow','ow has two sounds: cow and snow.','','n[ow]/ou/au h[ow]/ou/au br[ow]n/ou/au d[ow]n/ou/au t[ow]n/ou/au [ow]n/oa/oe bl[ow]/oa/oe sn[ow]/oa/oe','cow',past,and,tale),
back(1,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Words with ue and ew','ue and ew can both say oo.','','bl[ue]/uw/oo cl[ue]/uw/oo tr[ue]/uw/oo resc[ue]/uw/oo n[ew]/ue/oo f[ew]/ue/oo gr[ew]/ue/oo fl[ew]/uw/oo','blue-book',opp,readS,sent),
wk('Words with ie and igh','ie and igh can both say eye.','','l[ie]/igh/iy t[ie]/igh/iy p[ie]/igh/iy cr[ie]d/igh/iy h[igh]/ie/iy n[igh]t/ie/iy l[igh]t/ie/iy br[igh]t/ie/iy','pie',rhyme,opp,past),
wk('Words with or and ore','or is used in the middle. ore is used at the end.','','f[or]/orr/au sh[or]t/ore/au b[or]n/ore/au h[or]se/ore/au m[ore]/orr/oer sc[ore]/or/aw st[ore]/or/aw bef[ore]/or/aw','horse',plural,tale,picWord),
wk('Words with aw and au','aw and au can make the same sound.','','s[aw]/au/oo dr[aw]/au/or y[aw]n/au/or cr[aw]l/au/or p[aw]/au/oo [au]thor/aw/or l[au]nch/ow/or h[au]nt/aw/or','paw-prints',caps,readS,ing),
wk('Words with air, ear and are','Three ways to write one sound.','','[air]/aer/eir f[air]/aer/eir p[air]/aer/eir ch[air]/are/ear b[ear]/air/eir p[ear]/aer/eir c[are]/air/eir sh[are]/air/aer','bear',end,rhyme,tale),
wk('Words ending in y','At the end of a longer word, y says ee.','y ee ey','ver[y] happ[y] funn[y] part[y] famil[y] sunn[y] bab[y] luck[y]','party-popper',beats,opp,and),
wk('Words with ph and wh','ph says f. wh says w.','','dol[ph]in/f/ff al[ph]abet/f/ff [ph]onics/f/ff ele[ph]ant/f/ff [wh]en/w/hw [wh]ere/w/hw [wh]ich/w/hw [wh]eel/w/hw','elephant',end,letter,beats),
wk('Add ing and ed','ing: it is happening now. ed: it has happened.','','jump[ing]/in/ign play[ing]/in/ign help[ing]/in/ign look[ing]/in/ign jump[ed]/t/d help[ed]/t/d look[ed]/t/d play[ed]/d/t','running-shoe',ing,past,readS),
wk('Add er and est','er compares two. est is the most of all.','','fast[er]/ur/ar tall[er]/ur/ar cold[er]/ur/ar long[er]/ur/ar fast[est]/ist/st tall[est]/ist/st cold[est]/ist/st long[est]/ist/st','giraffe',comp,opp,orderW),
wk('Words that start with un','un- at the front means not, or do the opposite.','un on an','[un]happy [un]kind [un]do [un]lock [un]fair [un]zip [un]well [un]pack','locked',un,sent,tale),
wk('Two words in one','foot and ball make football.','','foot[ball]/bol/borl sun[flower]/flour/flowr snow[man]/mun/mann rain[bow]/boe/bo cup[cake]/caik/kake bed[room]/rume/roome star[fish]/fich/fesh pan[cake]/caik/kake','cupcake',comp2,comp2,readS),
wk('Days and tricky words 2','Days start with a capital letter.','','Mon[day]/dai/dae Tues[day]/dai/dae Fri[day]/dai/dae [one]/wun/wone [once]/wunce/onse fr[ie]nd/e/ei sch[oo]l/u/ou h[ere]/eer/ier','calendar',days,and,caps),
back(1,'The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
}
