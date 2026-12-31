/* NEPAL CLASS 1 MATHS, a whole school year: 32 weeks, five lessons in every week.
   Follows the Class 1 topics of Nepal's primary curriculum. Never move a week: saved progress uses its number. */
COURSE[101] = {};
{
const {wk,back} = KIT.NP(101,'maths');
const {R,pick,shuf,num,how,ND,S,I,blocks,dots,groups,clock,shape,pie,column,hops,addHow,subHow} = KIT;
const n = (q,a,steps,h,pic,f,hp) => how(num(q,a,steps,pic,f),h,hp);
const c = (q,a,w,h,pic,hp) => how({q,a,w,pic},h,hp);
const few = (k,lo,hi) => { const s = new Set; while (s.size < k) s.add(R(lo,hi)); return [...s] };
const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const NE = 'शून्य एक दुई तीन चार पाँच छ सात आठ नौ दश एघार बाह्र तेह्र चौध पन्ध्र सोह्र सत्र अठार उन्नाइस बीस'.split(' ');
const ORD = [['first','पहिलो'],['second','दोस्रो'],['third','तेस्रो'],['fourth','चौथो'],['fifth','पाँचौँ'],['sixth','छैटौँ'],['seventh','सातौँ'],['eighth','आठौँ'],['ninth','नवौँ'],['tenth','दशौँ']];
const DAY = [['Sunday','आइतबार'],['Monday','सोमबार'],['Tuesday','मङ्गलबार'],['Wednesday','बुधबार'],['Thursday','बिहीबार'],['Friday','शुक्रबार'],['Saturday','शनिबार']];
const MON = [['Baisakh','वैशाख'],['Jeth','जेठ'],['Asar','असार'],['Saun','साउन'],['Bhadau','भदौ'],['Asoj','असोज'],['Kattik','कात्तिक'],['Mangsir','मङ्सिर'],['Pus','पुस'],['Magh','माघ'],['Phagun','फागुन'],['Chait','चैत']];
/* things to count, drawn five in a row. The last ones can be crossed out */
const THING = ['mango','banana','red-apple','bird','fish','star','egg','soccer-ball','kite','butterfly'];
const many = (p,k,gone=0) => { let b = ''; for (let i = 0; i < k; i++) { const x = 4+i%5*36, y = 4+Math.floor(i/5)*36; b += `<g transform="translate(${x} ${y})">${PIC[p]}</g>`; if (i >= k-gone) b += `<path d="M${x+3} ${y+3}l26 26m0-26l-26 26" stroke="#d9366a" stroke-width="5" stroke-linecap="round"/>` } return S(Math.max(2,Math.min(5,k))*36+4,Math.ceil(k/5)*36+4,b) };
const two = (p,a,q,b) => { let s = '', w = Math.max(a,b), row = (t,k,y) => { for (let i = 0; i < k; i++) s += `<g transform="translate(${30+i*36} ${y})">${PIC[t]}</g>` }; row(p,a,6); row(q,b,50); return S(w*36+36,90,s+`<text x="14" y="30" font-size="20" font-weight="800" text-anchor="middle" fill="${I}">A</text><text x="14" y="74" font-size="20" font-weight="800" text-anchor="middle" fill="${I}">B</text>`) };
const rows = v => { let s = ''; v.forEach((k,r) => { s += `<text x="14" y="${28+r*40}" font-size="20" font-weight="800" text-anchor="middle" fill="${I}">${'ABC'[r]}</text>`; for (let i = 0; i < k; i++) s += `<g transform="translate(${30+i*36} ${4+r*40})">${PIC['red-apple']}</g>` }); return S(Math.max(...v)*36+36,124,s) };
/* one straight, curved or closed line */
const draw = (d,w=120) => S(w,90,`<path d="${d}" fill="none" stroke="#e8476f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);
const count = (lo,hi) => () => { const k = R(lo,hi); return n(['How many are there?','कति ओटा छन्?'],k,[1,2],[['Touch each one and count.','एक एक गरी छोएर गन।'],[Array.from({length:k},(_,i) => i+1).join(', '),Array.from({length:k},(_,i) => i+1).join(', ')]],many(pick(THING),k)) };
const plus = (a,b,q,pic) => n(q||`${a} + ${b} = ?`,a+b,[1,2],a+b < 21 ? [[`Start at ${a}. Count on ${b} more.`,`${a} बाट ${b} अगाडि गन।`],`${a} + ${b} = ${a+b}`] : addHow(a,b),pic,undefined,a+b < 11 && b < 6 ? hops(a,1,b) : a+b > 20 ? column(a,b,'+',a+b) : null);
const take = (a,b,q,pic) => n(q||`${a} − ${b} = ?`,a-b,[1,2],a < 21 ? [[`Start at ${a}. Count back ${b}.`,`${a} बाट ${b} पछाडि गन।`],`${a} − ${b} = ${a-b}`] : subHow(a,b),pic,undefined,a < 11 ? many('star',a,b) : a > 20 ? column(a,b,'−',a-b) : null);
const easy = () => { const a = R(1,7)*10+R(0,7), x = R(1,8-Math.floor(a/10)), y = R(1,9-a%10); return [a,x*10+y] };
const tale = (l,mk,op) => () => { const [e,k,p] = pick(l), [a,b] = mk(), z = s => s.replace(/A/g,a).replace(/B/g,b); return op(a,b,[z(e),z(k)],p) };
const small = () => { const a = R(1,8); return [a,R(1,10-a)] };
const next = (L,name) => () => { const i = R(0,L.length-2); return c([`Which ${name[0]} comes after ${L[i][0]}?`,`${L[i][1]} पछि कुन ${name[1]} आउँछ?`],L[i+1],shuf(L.filter((_,j) => j !== i && j !== i+1)).slice(0,2),[[`Say them in order: ${L[i][0]}, ${L[i+1][0]}.`,`क्रमैसँग भन: ${L[i][1]}, ${L[i+1][1]}।`]]) };
const rs = x => [`Rs. ${x}`,`रु. ${x}`];

COURSE[101].maths = [
/* ---- first term ---- */
wk('Count to 5 ~ 5 सम्म गनौँ','Touch each one and count. ~ एक एक गरी छोएर गन।',()=>many('mango',3),{m:[count(1,5),count(1,5),
 ()=>{const k=R(1,5),p=pick(THING);return n([`Which number shows how many?`,`चित्रमा भएको सङ्ख्या कुन हो?`],k,[1,2],[['Count them one by one.','एक एक गरी गन।']],many(p,k))}]}),
wk('Count to 10, and zero ~ 10 सम्म र शून्य','Zero means nothing is there. ~ शून्य भनेको केही नहुनु हो।',()=>many('star',8),{m:[count(6,10),count(6,10),count(3,10)],f:`
How many wings does a dog have? ~ कुकुरका कति ओटा पखेटा हुन्छन्? |dog| 0 | 2 | 4 |! A dog has no wings. No wings means 0. ~ कुकुरको पखेटा हुँदैन। केही नहुनु 0 हो।
How many fingers are on two hands? ~ दुई हातमा कति ओटा औँला हुन्छन्? |raised-hand| 10 | 5 | 8 |! 5 and 5 make 10. ~ 5 र 5 मिलाउँदा 10 हुन्छ।
How many legs does a cow have? ~ गाईका कति ओटा खुट्टा हुन्छन्? |cow| 4 | 2 | 6 |! Two in front and two behind. ~ अगाडि दुई र पछाडि दुई।`}),
wk('Nepali digits ० to ९ ~ नेपाली अङ्क ० देखि ९','1 is १, 2 is २, 3 is ३. ~ 1 लाई १, 2 लाई २, 3 लाई ३ लेखिन्छ।','input-numbers',{m:[
 ()=>{const [a,x,y]=few(3,0,9);return{raw:1,...c([`Which one is ${ND(a)}?`,`${ND(a)} कुन हो?`],a,[x,y],[[`${ND(a)} is ${a}.`,`${ND(a)} भनेको ${a} हो।`]])}},
 ()=>{const [a,x,y]=few(3,0,9);return{raw:1,...c([`Which one is ${a} in Nepali?`,`${a} लाई नेपालीमा कसरी लेखिन्छ?`],ND(a),[ND(x),ND(y)],[[`${a} is written ${ND(a)}.`,`${a} लाई ${ND(a)} लेखिन्छ।`]])}},
 ()=>{const [a,x,y]=few(3,1,9);return{raw:1,...c(['Count. Which number fits?','गन। कुन अङ्क मिल्छ?'],ND(a),[ND(x),ND(y)],[[`There are ${a}. That is ${ND(a)}.`,`${a} ओटा छन्। त्यो ${ND(a)} हो।`]],many(pick(THING),a))}}]}),
wk('More or fewer ~ धेरै र थोरै','Match them one to one. The row with some left over has more. ~ एक एक जोडा मिलाऊ। बाँकी रहने लहरमा धेरै हुन्छ।',()=>two('mango',5,'banana',3),{m:[
 ()=>{const [a,b]=few(2,1,6),g=R(0,1),x=(a>b)===!!g?'A':'B';return c(g?['Which row has more?','कुन लहरमा धेरै छन्?']:['Which row has fewer?','कुन लहरमा थोरै छन्?'],x,[x==='A'?'B':'A',['The same','बराबर']],[[`A has ${a} and B has ${b}.`,`A मा ${a} र B मा ${b} छन्।`]],two(...(([p,q])=>[p,a,q,b])(shuf(THING))))},
 ()=>{const [a,b]=few(2,0,10),g=R(0,1),x=g?Math.max(a,b):Math.min(a,b);return n(g?[`Which is more: ${a} or ${b}?`,`${a} र ${b} मा कुन धेरै हो?`]:[`Which is less: ${a} or ${b}?`,`${a} र ${b} मा कुन थोरै हो?`],x,[Math.abs(a-b)],[['Count from 0. The number you say later is more.','0 बाट गन। पछि आउने सङ्ख्या धेरै हो।']])},
 ()=>{const k=R(1,9);return n([`One more than ${k} is...`,`${k} भन्दा एक बढी...`],k+1,[1,2],[[`After ${k} comes ${k+1}.`,`${k} पछि ${k+1} आउँछ।`]],many(pick(THING),k))}]}),
wk('What comes next? ~ अब कुन आउँछ?','Say 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. ~ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 भन।',()=>hops(3,1,3),{m:[
 ()=>{const k=R(0,9);return n([`What comes after ${k}?`,`${k} पछि कुन आउँछ?`],k+1,[1,2],[[`Count: ${k}, ${k+1}.`,`गन: ${k}, ${k+1}।`]],null,undefined,hops(k,1,1))},
 ()=>{const k=R(1,10);return n([`What comes before ${k}?`,`${k} भन्दा अघि कुन आउँछ?`],k-1,[1,2],[[`Count: ${k-1}, ${k}.`,`गन: ${k-1}, ${k}।`]])},
 ()=>{const k=R(0,6);return n([`${k}, ${k+1}, ${k+2}, ... What is next?`,`${k}, ${k+1}, ${k+2}, ... अब कुन?`],k+3,[1,2],[['Each number is one more.','हरेक पटक एक बढ्छ।']],null,undefined,hops(k,1,3))}]}),
wk('Which one is different? ~ कुन फरक छ?','Put things that are alike together. ~ मिल्ने वस्तु सँगै राख।','puzzle-piece',{s:`
Which one is an animal? ~ जनावर कुन हो? | A dog ~ कुकुर, A cow ~ गाई, A cat ~ बिरालो, A goat ~ बाख्रा | It is an animal. ~ यो जनावर हो।
Which one is a fruit? ~ फलफूल कुन हो? | A mango ~ आँप, A banana ~ केरा, An apple ~ स्याउ, An orange ~ सुन्तला | It is a fruit. ~ यो फलफूल हो।
Which one do we wear? ~ लगाउने वस्तु कुन हो? | A cap ~ टोपी, A shirt ~ कमिज, Socks ~ मोजा, Shoes ~ जुत्ता | We put it on. ~ यो हामी लगाउँछौँ।
Which one do we ride in? ~ चढ्ने साधन कुन हो? | A bus ~ बस, A car ~ कार, A plane ~ जहाज | It takes us from place to place. ~ यसले हामीलाई अर्को ठाउँ लैजान्छ।`,f:`
Dog, cat, cow, spoon. Which is different? ~ कुकुर, बिरालो, गाई, चम्चा। कुन फरक छ? || Spoon ~ चम्चा | Dog ~ कुकुर | Cow ~ गाई |! The others are animals. ~ अरू जनावर हुन्।
Mango, apple, bus, banana. Which is different? ~ आँप, स्याउ, बस, केरा। कुन फरक छ? || Bus ~ बस | Mango ~ आँप | Banana ~ केरा |! The others are fruits. ~ अरू फलफूल हुन्।
Pen, pencil, crayon, egg. Which is different? ~ कलम, सिसाकलम, मैन रङ, अन्डा। कुन फरक छ? || Egg ~ अन्डा | Pen ~ कलम | Pencil ~ सिसाकलम |! We write with the others. ~ अरूले लेखिन्छ।`}),
wk('Lines and shapes ~ रेखा र आकार','A triangle has 3 sides. A circle is round. ~ त्रिभुजका 3 भुजा हुन्छन्। वृत्त गोलो हुन्छ।',()=>shape('triangle'),{m:[
 ()=>{const k=pick([['triangle','Triangle','त्रिभुज',3],['square','Square','वर्ग',4],['rectangle','Rectangle','आयत',4],['circle','Circle','वृत्त',0]]),o=[['Triangle','त्रिभुज'],['Square','वर्ग'],['Rectangle','आयत'],['Circle','वृत्त']];return R(0,1)?c(['What is this shape?','यो कुन आकार हो?'],[k[1],k[2]],shuf(o.filter(x=>x[0]!==k[1])).slice(0,2),[k[3]?[`It has ${k[3]} sides.`,`यसका ${k[3]} भुजा छन्।`]:['It is round.','यो गोलो छ।']],shape(k[0])):n(['How many corners?','कति ओटा कुना छन्?'],k[3],[1,2],[['Touch each corner and count.','हरेक कुना छोएर गन।']],shape(k[0]))},
 ()=>{const g=R(0,1),d=g?pick(['M10 45H110','M15 80L105 10','M60 8V82','M15 15L105 75']):pick(['M10 70Q60 -30 110 70','M10 45Q35 -10 60 45T110 45','M90 12C10 12 10 80 90 80','M12 20Q30 95 108 40']);return c(['What kind of line is it?','यो कस्तो रेखा हो?'],g?['Straight','सिधा']:['Curved','बाङ्गो'],[g?['Curved','बाङ्गो']:['Straight','सिधा'],['No line','रेखा होइन']],[g?['It does not bend.','यो बाङ्गिएको छैन।']:['It bends.','यो बाङ्गिएको छ।']],draw(d))}],f:`
Which thing is round? ~ गोलो वस्तु कुन हो? |coin| Coin ~ सिक्का | Book ~ किताब | Door ~ ढोका |! A coin has no corners. ~ सिक्काको कुना हुँदैन।
A door looks like a... ~ ढोका कस्तो आकारको हुन्छ? |door| Rectangle ~ आयत | Circle ~ वृत्त | Triangle ~ त्रिभुज |! It has 4 corners and two long sides. ~ यसका 4 कुना र दुई लामा भुजा हुन्छन्।
Which one can roll? ~ गुड्ने कुन हो? || Ball ~ बल | Brick ~ इँटा | Box ~ बाकस |! Round things roll. ~ गोलो वस्तु गुड्छ।`}),
wk('Putting together ~ जोड','+ means put together. ~ + भनेको मिलाउनु हो।',()=>hops(2,1,3),{m:[()=>plus(...small()),()=>plus(...small()),
 ()=>{const a=R(1,5),b=R(1,5),p=pick(THING);return n([`${a} and ${b} together make...`,`${a} र ${b} मिलाउँदा...`],a+b,[1,2],[['Count them all.','सबै गन।'],`${a} + ${b} = ${a+b}`],two(p,a,p,b))}]}),
wk('Taking away ~ घटाउ','− means take away. Count what is left. ~ − भनेको घटाउनु हो। बाँकी गन।',()=>many('mango',5,2),{m:[
 ()=>{const a=R(3,10),b=R(1,a-1);return n([`${a} take away ${b} is...`,`${a} बाट ${b} हटाउँदा...`],a-b,[1,2],[['Count the ones without a cross.','नकाटिएका मात्र गन।'],`${a} − ${b} = ${a-b}`],many(pick(THING),a,b))},
 ()=>{const a=R(2,10);return take(a,R(1,a))},()=>{const a=R(2,10);return take(a,R(1,a))}]}),
wk('Numbers 11 to 20 ~ 11 देखि 20','14 is 10 and 4. ~ 14 भनेको 10 र 4 हो।',()=>blocks(14),{m:[
 ()=>{const k=R(11,20);return n(['How many blocks?','कति ब्लक छन्?'],k,[1,2],[[`10 and ${k-10} make ${k}.`,`10 र ${k-10} मिलाउँदा ${k} हुन्छ।`]],blocks(k))},
 ()=>{const k=R(1,10);return n([`10 and ${k} make...`,`10 र ${k} मिलाउँदा...`],10+k,[1,2],[`10 + ${k} = ${10+k}`],null,undefined,blocks(10+k))},
 ()=>{const k=R(10,19);return n([`What comes after ${k}?`,`${k} पछि कुन आउँछ?`],k+1,[1,2],[[`Count: ${k}, ${k+1}.`,`गन: ${k}, ${k+1}।`]])}]}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Tens and ones ~ दश र एक','Count the tens: 10, 20, 30. Then the ones. ~ पहिले दश गन: 10, 20, 30। अनि एक गन।',()=>blocks(23),{m:[
 ()=>{const k=R(21,50);return n(['How many blocks?','कति ब्लक छन्?'],k,[1,10],[[`${Math.floor(k/10)} tens and ${k%10} ones.`,`${Math.floor(k/10)} दश र ${k%10} एक।`]],blocks(k))},
 ()=>{const t=R(1,5),o=R(0,9);return n([`${t} tens and ${o} ones make...`,`${t} दश र ${o} एक मिलाउँदा...`],t*10+o,[1,10],[[`${t} tens is ${t*10}. Then ${o} more.`,`${t} दश भनेको ${t*10} हो। अनि ${o} थप।`]],null,undefined,blocks(t*10+o))},
 ()=>{const t=R(1,8);return n([`${t*10} and ten more is...`,`${t*10} मा 10 थप्दा...`],t*10+10,[10,20],[['Count in tens.','दश दश गरी गन।']],blocks(t*10))}]}),
wk('Numbers to 100 ~ 100 सम्म','10 tens make 100. ~ 10 दशको 100 हुन्छ।',()=>blocks(68),{m:[
 ()=>{const k=R(51,100);return n(['How many blocks?','कति ब्लक छन्?'],k,[1,10],[['Blue sticks are tens. Red blocks are ones.','निलो लठ्ठी दश हो। रातो ब्लक एक हो।']],blocks(k))},
 ()=>{const k=R(50,99);return n([`What comes after ${k}?`,`${k} पछि कुन आउँछ?`],k+1,[2,10],[[`Count: ${k}, ${k+1}.`,`गन: ${k}, ${k+1}।`]])},
 ()=>{const t=R(5,9),o=R(1,9);return c([`In ${t*10+o}, how many tens are there?`,`${t*10+o} मा कति ओटा दश छन्?`],t,[t===o?t+1:o,t-1===o?t+1:t-1],[[`${t*10+o} is ${t} tens and ${o} ones.`,`${t*10+o} भनेको ${t} दश र ${o} एक हो।`]],null,blocks(t*10+o))}]}),
wk('Nepali numbers to १०० ~ १०० सम्म नेपाली अङ्कमा','२५ is 25. ~ २५ भनेको 25 हो।','input-numbers',{m:[
 ()=>{const [a,x,y]=few(3,10,99);return{raw:1,...c([`Which one is ${ND(a)}?`,`${ND(a)} कुन हो?`],a,[x,y],[[`${ND(Math.floor(a/10))} is ${Math.floor(a/10)} and ${ND(a%10)} is ${a%10}.`,`${ND(Math.floor(a/10))} भनेको ${Math.floor(a/10)} र ${ND(a%10)} भनेको ${a%10} हो।`]])}},
 ()=>{const [a,x,y]=few(3,10,99);return{raw:1,...c([`How do we write ${a} in Nepali?`,`${a} लाई नेपालीमा कसरी लेखिन्छ?`],ND(a),[ND(x),ND(y)],[[`${a} is written ${ND(a)}.`,`${a} लाई ${ND(a)} लेखिन्छ।`]])}},
 ()=>{const k=R(10,98);return{raw:1,...c([`What comes after ${ND(k)}?`,`${ND(k)} पछि कुन आउँछ?`],ND(k+1),[ND(k-1),ND(k+2)],[[`${ND(k)}, ${ND(k+1)}`,`${ND(k)}, ${ND(k+1)}`]])}}]}),
wk('Before, after, between ~ अघि, पछि, बिच','Between 6 and 8 is 7. ~ 6 र 8 को बिचमा 7 छ।',()=>hops(46,1,3),{m:[
 ()=>{const k=R(11,99);return n([`What comes before ${k}?`,`${k} भन्दा अघि कुन आउँछ?`],k-1,[2,10],[[`Count back 1 from ${k}.`,`${k} बाट 1 पछाडि गन।`]])},
 ()=>{const k=R(11,98);return n([`Which is between ${k-1} and ${k+1}?`,`${k-1} र ${k+1} को बिचमा कुन छ?`],k,[2,10],[[`Count: ${k-1}, ${k}, ${k+1}.`,`गन: ${k-1}, ${k}, ${k+1}।`]])},
 ()=>{const d=pick([1,10]),s=d===1?R(20,90):R(1,6)*10;return n([`${s}, ${s+d}, ${s+2*d}, ... What is next?`,`${s}, ${s+d}, ${s+2*d}, ... अब कुन?`],s+3*d,[1,d],[[`Each jump is ${d}.`,`हरेक पटक ${d} बढ्छ।`]],null,undefined,hops(s,d,3))}]}),
wk('Bigger and smaller ~ ठुलो र सानो','Look at the tens first. ~ पहिले दश हेर।','balance-scale',{m:[
 ()=>{const l=few(3,10,99).sort((a,b)=>a-b),g=R(0,1);return c(g?['Which is the biggest?','सबैभन्दा ठुलो कुन हो?']:['Which is the smallest?','सबैभन्दा सानो कुन हो?'],g?l[2]:l[0],g?l.slice(0,2):l.slice(1),[[`In order: ${l.join(', ')}.`,`क्रमैसँग: ${l.join(', ')}।`]])},
 ()=>{const l=few(3,1,50).sort((a,b)=>a-b),g=R(0,1),A=g?l:[...l].reverse(),j=x=>x.join(', ');return c(g?['Which goes from small to big?','सानोदेखि ठुलो क्रम कुन हो?']:['Which goes from big to small?','ठुलोदेखि सानो क्रम कुन हो?'],j(A),[j([A[1],A[0],A[2]]),j([A[0],A[2],A[1]])],[[`Start with ${A[0]}.`,`${A[0]} बाट सुरु गर।`]])}]}),
wk('First, second, third ~ पहिलो, दोस्रो, तेस्रो','Start counting at the front. ~ अगाडिबाट गन्न सुरु गर।','2nd-place-medal',{m:[
 ()=>{const i=R(0,4),L=shuf(THING).slice(0,5),nm={mango:['Mango','आँप'],banana:['Banana','केरा'],'red-apple':['Apple','स्याउ'],bird:['Bird','चरा'],fish:['Fish','माछा'],star:['Star','तारा'],egg:['Egg','अन्डा'],'soccer-ball':['Ball','बल'],kite:['Kite','चङ्गा'],butterfly:['Butterfly','पुतली']};return c([`Which one is ${ORD[i][0]} from the left?`,`बायाँबाट ${ORD[i][1]} कुन हो?`],nm[L[i]],shuf(L.filter((_,j)=>j!==i)).slice(0,2).map(x=>nm[x]),[['Count from the left side.','बायाँतिरबाट गन।']],S(184,40,L.map((p,j)=>`<g transform="translate(${4+j*36} 4)">${PIC[p]}</g>`).join('')))},
 next(ORD,['one','क्रम']),
 ()=>{const i=R(0,9),o=shuf([...ORD.keys()].filter(j=>j!==i)).slice(0,2);return c([`You are number ${i+1} in the line. You are...`,`लाइनमा तिम्रो नम्बर ${i+1} हो। तिमी...`],ORD[i],o.map(j=>ORD[j]),[[`Number ${i+1} is ${ORD[i][0]}.`,`${i+1} नम्बर भनेको ${ORD[i][1]} हो।`]])}]}),
wk('Number words ~ सङ्ख्या अक्षरमा','one, two, three, four, five ~ एक, दुई, तीन, चार, पाँच','open-book',{m:[
 ()=>{const [a,x,y]=few(3,0,10);return c([`Which number is ${EN[a]}?`,`${NE[a]} कुन अङ्क हो?`],a,[x,y],[[`${EN[a]} is ${a}.`,`${NE[a]} भनेको ${a} हो।`]])},
 ()=>{const [a,x,y]=few(3,0,10);return c([`How do we write ${a} in words?`,`${a} लाई अक्षरमा कसरी लेखिन्छ?`],[EN[a],NE[a]],[[EN[x],NE[x]],[EN[y],NE[y]]],[[`${a} is ${EN[a]}.`,`${a} भनेको ${NE[a]} हो।`]])},
 ()=>{const [a,x,y]=few(3,11,20);return c([`Which number is ${EN[a]}?`,`${NE[a]} कुन सङ्ख्या हो?`],a,[x,y],[[`${EN[a]} is ${a}.`,`${NE[a]} भनेको ${a} हो।`]])}]}),
wk('Adding to 20 ~ 20 सम्मको जोड','Start with the big number. Count on. ~ ठुलो सङ्ख्याबाट सुरु गर। अगाडि गन।',()=>hops(9,1,4),{m:[
 ()=>{const a=R(6,15);return plus(a,R(1,Math.min(5,20-a)))},()=>{const a=R(3,10),b=R(3,10);return plus(a,b)},()=>plus(10,R(1,10)),
 ()=>{const k=R(1,9);return n([`${k} and what make 10?`,`${k} मा कति थप्दा 10 हुन्छ?`],10-k,[1,2],[`${k} + ${10-k} = 10`],many('star',k))}]}),
wk('Taking away to 20 ~ 20 सम्मको घटाउ','Count back slowly. ~ बिस्तारै पछाडि गन।',()=>many('egg',10,4),{m:[
 ()=>{const a=R(11,20);return take(a,R(1,6))},()=>{const a=R(11,20);return take(a,R(1,a%10||10))},()=>{const k=R(11,19);return take(k,10)}]}),
wk('Pairs and even numbers ~ जोडा र जोर सङ्ख्या','2, 4, 6, 8, 10: these are even. ~ 2, 4, 6, 8, 10: यी जोर हुन्।',()=>dots(2,3),{m:[
 ()=>{const k=R(1,10)*2,w=few(2,0,9).map(x=>x*2+1);return c(['Which number is even?','जोर सङ्ख्या कुन हो?'],k,w,[['Even numbers make pairs with none left.','जोर सङ्ख्यामा जोडा मिल्छ, एक्लो रहँदैन।']],null,dots(2,k/2))},
 ()=>{const k=R(1,24)*2;return n([`2, 4, 6 ... Which even number comes after ${k}?`,`2, 4, 6 ... ${k} पछिको जोर सङ्ख्या कुन हो?`],k+2,[1,3],[['Jump over one number.','एउटा सङ्ख्या नाघ।']],null,undefined,hops(k,2,1))},
 ()=>{const k=R(2,10),e=k%2===0;return c(['Does everyone have a partner?','के सबैको जोडी छ?'],e?['Yes','छ']:['No, one is left','छैन, एक बाँकी'],[e?['No, one is left','छैन, एक बाँकी']:['Yes','छ'],['There is nobody','कोही छैन']],[[`${k} is ${e?'even':'odd'}.`,`${k} ${e?'जोर':'बिजोर'} हो।`]],many(pick(THING),k))}]}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Adding tens and ones ~ दश र एकको जोड','Add the ones, then add the tens. ~ पहिले एक जोड, अनि दश जोड।',()=>column(23,14,'+',37),{m:[()=>plus(...easy()),()=>plus(...easy()),()=>{const a=R(1,8);return plus(a*10,R(1,9-a)*10)},()=>{const a=R(2,9)*10+R(0,5);return plus(a,R(1,9-a%10))}]}),
wk('Taking away tens and ones ~ दश र एकको घटाउ','Take away the ones, then the tens. ~ पहिले एक घटाऊ, अनि दश घटाऊ।',()=>column(37,14,'−',23),{m:[()=>{const [a,b]=easy();return take(a+b,b)},()=>{const [a,b]=easy();return take(a+b,b)},()=>{const a=R(3,9);return take(a*10,R(1,a-1)*10)},()=>{const o=R(2,9),a=R(2,9)*10+o;return take(a,R(1,o))}]}),
wk('Number stories ~ सङ्ख्याका कथा','More came: add. Some went: take away. ~ थपियो भने जोड। गयो भने घटाऊ।','bird',{m:[
 tale([['A birds sit in a tree. B more come. How many now?','रूखमा A ओटा चरा छन्। B ओटा थपिए। अब कति?','bird'],['You have A mangoes. You get B more. How many?','तिमीसँग A ओटा आँप छन्। B ओटा थपिए। जम्मा कति?','mango'],['A boys and B girls play. How many children?','A जना केटा र B जना केटी खेल्छन्। जम्मा कति जना?','soccer-ball']],small,plus),
 tale([['A eggs are here. B break. How many are left?','A ओटा अन्डा छन्। B ओटा फुटे। कति बाँकी?','egg'],['A fish swim. B swim away. How many stay?','A ओटा माछा छन्। B ओटा गए। कति बाँकी?','fish'],['You have A sweets. You eat B. How many are left?','तिमीसँग A ओटा मिठाई छन्। B ओटा खायौ। कति बाँकी?','candy']],()=>{const a=R(3,10);return[a,R(1,a-1)]},take)]}),
wk('Times tables 2 to 5 ~ 2 देखि 5 को तालिका','2 × 3 is 2 + 2 + 2. ~ 2 × 3 भनेको 2 + 2 + 2 हो।',()=>dots(3,2),{m:[
 ()=>{const a=R(2,5),b=R(1,5);return n(`${a} × ${b} = ?`,a*b,[1,a],[[`Count in ${a}s, ${b} times.`,`${a} ले ${b} पटक गन।`],Array.from({length:b},(_,i)=>a*(i+1)).join(', ')],null,undefined,dots(b,a))},
 ()=>{const a=R(2,5),b=R(2,4);return n(['How many dots?','कति ओटा थोप्ला छन्?'],a*b,[1,a],[[`${b} rows of ${a}.`,`${a} ओटाका ${b} लहर।`],`${a} × ${b} = ${a*b}`],dots(b,a))},
 ()=>{const a=R(2,5),b=R(2,4);return c(`${Array(b).fill(a).join(' + ')} = ?`,`${a} × ${b}`,[`${a} + ${b}`,`${a} × ${b+1}`],[[`${a} is added ${b} times.`,`${a} लाई ${b} पटक जोडिएको छ।`]])},
 ()=>{const a=pick([2,5]),k=R(1,7);return n([`${a*k}, ${a*(k+1)}, ${a*(k+2)}, ... What is next?`,`${a*k}, ${a*(k+1)}, ${a*(k+2)}, ... अब कुन?`],a*(k+3),[1,a],[[`Count in ${a}s.`,`${a} ले गन।`]])}]}),
wk('Equal groups ~ बराबर समूह','Give one to each, again and again. ~ सबैलाई पालैपालो एक एक देऊ।',()=>groups(2,4),{m:[
 ()=>{const g=R(2,4),k=R(2,5);return n(['How many are in each group?','हरेक समूहमा कति छन्?'],k,[1,2],[[`${g*k} shared into ${g} groups is ${k} each.`,`${g*k} लाई ${g} समूहमा बाँड्दा ${k} पर्छ।`]],groups(g,k))},
 ()=>{const g=R(2,5),k=R(1,Math.floor(20/g));return n([`Share ${g*k} sweets with ${g} friends. How many each?`,`${g*k} मिठाई ${g} साथीलाई बाँड। हरेकलाई कति?`],k,[1,2],[[`${g} groups of ${k} make ${g*k}.`,`${k} ओटाका ${g} समूहमा ${g*k} हुन्छ।`]],'candy',undefined,groups(g,k))},
 ()=>{const g=R(2,4),k=R(2,5);return n(['How many groups are there?','कति ओटा समूह छन्?'],g,[1,2],[['Count the boxes.','बाकस गन।']],groups(g,k))}]}),
wk('The number in the box ~ बाकसको सङ्ख्या','Count on from the number you know. ~ थाहा भएको सङ्ख्याबाट अगाडि गन।','package',{m:[
 ()=>{const a=R(1,9),b=R(1,9);return n(`${a} + ? = ${a+b}`,b,[1,2],[[`From ${a} count on to ${a+b}. That is ${b}.`,`${a} बाट ${a+b} सम्म गन। त्यो ${b} हो।`]])},
 ()=>{const a=R(1,9),b=R(1,9);return n(`? + ${b} = ${a+b}`,a,[1,2],[`${a} + ${b} = ${a+b}`])},
 ()=>{const a=R(3,10),b=R(1,a-1);return n(`${a} − ? = ${a-b}`,b,[1,2],[`${a} − ${b} = ${a-b}`],many('star',a))}]}),
wk('Clock, days and months ~ घडी, बार र महिना','The short hand shows the hour. ~ छोटो सुईले घण्टा देखाउँछ।',()=>clock(7,0),{m:[
 ()=>{const [h,x,y]=few(3,1,12),f=k=>[`${k} o’clock`,`${k} बजे`];return c(['What time is it?','कति बज्यो?'],f(h),[f(x),f(y)],[[`The short hand is on ${h}.`,`छोटो सुई ${h} मा छ।`]],clock(h,0))},
 ()=>{const [h,x,y]=few(3,1,12),f=k=>[`${k} o’clock`,`${k} बजे`];return c(['What time is it?','कति बज्यो?'],f(h),[f(x),f(y)],[[`The short hand is on ${h}.`,`छोटो सुई ${h} मा छ।`]],clock(h,0))},
 next(DAY,['day','बार']),next(MON,['month','महिना'])],f:`
How many days are in a week? ~ एक हप्तामा कति दिन हुन्छ? |calendar| 7 | 5 | 10 |! Sunday to Saturday is 7 days. ~ आइतबारदेखि शनिबारसम्म 7 दिन।
How many months are in a year? ~ एक वर्षमा कति महिना हुन्छ? |calendar| 12 | 7 | 10 |! Baisakh to Chait is 12 months. ~ वैशाखदेखि चैतसम्म 12 महिना।`}),
wk('Money ~ पैसा','Look at the number on the note. ~ नोटमा लेखिएको अङ्क हेर।','coin',{m:[
 ()=>{const [a,b]=[pick([1,2,5,10,20,50]),pick([1,2,5,10,20])];return n([`Rs. ${a} and Rs. ${b} make...`,`रु. ${a} र रु. ${b} मिलाउँदा...`],a+b,[1,5,10],[`${a} + ${b} = ${a+b}`],'money-bag',rs)},
 ()=>{const p=R(1,9);return n([`You have Rs. 10. A sweet costs Rs. ${p}. How much is left?`,`तिमीसँग रु. 10 छ। मिठाईको रु. ${p} पर्छ। कति बाँकी?`],10-p,[1,2],[`10 − ${p} = ${10-p}`],'candy',rs)},
 ()=>{const l=few(3,1,100).sort((a,b)=>a-b),g=R(0,1);return c(g?['Which is the most money?','सबैभन्दा धेरै पैसा कुन हो?']:['Which is the least money?','सबैभन्दा थोरै पैसा कुन हो?'],rs(g?l[2]:l[0]),(g?l.slice(0,2):l.slice(1)).map(rs),[[`In order: ${l.join(', ')}.`,`क्रमैसँग: ${l.join(', ')}।`]],'coin')}]}),
wk('Long, heavy, full ~ लामो, गह्रौँ, भरी','Put two things side by side and look. ~ दुई वस्तु सँगै राखेर हेर।','balance-scale',{m:[
 ()=>{const v=few(3,2,10),g=R(0,1),x=g?Math.max(...v):Math.min(...v),i=v.indexOf(x);return c(g?['Which line is the longest?','सबैभन्दा लामो रेखा कुन हो?']:['Which line is the shortest?','सबैभन्दा छोटो रेखा कुन हो?'],'ABC'[i],[...'ABC'].filter((_,j)=>j!==i),[['They start together. See where each one ends.','सबै एकै ठाउँबाट सुरु हुन्छन्। कहाँ सकिन्छ हेर।']],S(200,96,v.map((k,j)=>`<text x="12" y="${26+j*30}" font-size="18" font-weight="800" text-anchor="middle" fill="${I}">${'ABC'[j]}</text><path d="M30 ${20+j*30}h${k*16}" stroke="${['#ff8a3d','#23a9d8','#e8476f'][j]}" stroke-width="10" stroke-linecap="round"/>`).join('')))}],f:`
Which is heavier? ~ गह्रौँ कुन हो? || An elephant ~ हात्ती | A cat ~ बिरालो | A leaf ~ पात |! An elephant is very big. ~ हात्ती धेरै ठुलो हुन्छ।
Which is lighter? ~ हलुका कुन हो? || A feather ~ प्वाँख | A brick ~ इँटा | A cow ~ गाई |! A feather floats in the air. ~ प्वाँख हावामा उड्छ।
Which holds the most water? ~ सबैभन्दा धेरै पानी कसमा अटाउँछ? || A bucket ~ बाल्टी | A cup ~ कप | A spoon ~ चम्चा |! It is the biggest. ~ यो सबैभन्दा ठुलो हो।
Which holds the least water? ~ सबैभन्दा थोरै पानी कसमा अटाउँछ? || A spoon ~ चम्चा | A jug ~ जग | A bucket ~ बाल्टी |! It is the smallest. ~ यो सबैभन्दा सानो हो।
Which is taller? ~ अग्लो कुन हो? || A tree ~ रूख | A flower ~ फूल | A hen ~ कुखुरा |! We look up to see the top. ~ टुप्पो हेर्न माथि हेर्नुपर्छ।
Which is longer? ~ लामो कुन हो? || A rope ~ डोरी | A pencil ~ सिसाकलम | A nail ~ किला |! A rope is long. ~ डोरी लामो हुन्छ।`}),
wk('Halves, quarters and picture charts ~ आधा, चौथाइ र चित्र तालिका','Half is 1 of 2 equal parts. ~ आधा भनेको 2 बराबर भागको 1 भाग हो।',()=>pie(1,2),{m:[
 ()=>{const L=[[1,2,'Half','आधा'],[1,4,'One quarter','चौथाइ'],[3,4,'Three quarters','तीन चौथाइ'],[1,3,'One third','एक तिहाइ'],[1,1,'The whole','पूरा']],[a,x,y]=shuf(L);return c(['How much is coloured?','कति भागमा रङ छ?'],[a[2],a[3]],[[x[2],x[3]],[y[2],y[3]]],[[`${a[0]} of ${a[1]} equal parts.`,`${a[1]} बराबर भागको ${a[0]} भाग।`]],a[1]===1?S(110,110,`<circle cx="55" cy="55" r="48" fill="#ff8a3d" stroke="${I}" stroke-width="3"/>`):pie(a[0],a[1]))},
 ()=>{const v=few(3,1,6),i=R(0,2);return n([`How many apples are in row ${'ABC'[i]}?`,`${'ABC'[i]} लहरमा कति स्याउ छन्?`],v[i],[1,2],[['Count along the row.','त्यो लहर गन।']],rows(v))},
 ()=>{const v=few(3,1,6),g=R(0,1),x=g?Math.max(...v):Math.min(...v),i=v.indexOf(x);return c(g?['Which row has the most?','सबैभन्दा धेरै कुन लहरमा छ?']:['Which row has the fewest?','सबैभन्दा थोरै कुन लहरमा छ?'],'ABC'[i],[...'ABC'].filter((_,j)=>j!==i),[[`It has ${x}.`,`यसमा ${x} छन्।`]],rows(v))},
 ()=>{const k=R(1,5);return n([`Half of ${k*2} is...`,`${k*2} को आधा...`],k,[1,2],[[`${k} and ${k} make ${k*2}.`,`${k} र ${k} मिलाउँदा ${k*2} हुन्छ।`]],many(pick(THING),k*2))}]})
];
}
