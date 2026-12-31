/* NEPAL CLASS 2 MATHS, a whole school year: 32 weeks, five lessons in every week.
   Follows the Class 2 topics of Nepal's Curriculum Development Centre. Never move a week: saved progress uses its number. */
COURSE[102] = {};
{
const {wk,back} = KIT.NP(102,'maths');
const {R,pick,shuf,num,how,ND,S,I,blocks,dots,groups,clock,shape,pie,ruler,column,hops,addHow,subHow,mulHow,divHow} = KIT;
const n = (q,a,steps,h,pic,f,hp) => how(num(q,a,steps,pic,f),h,hp);
const c = (q,a,w,h,pic,hp) => how({q,a,w,pic},h,hp);
const few = (k,lo,hi) => { const s = new Set; while (s.size < k) s.add(R(lo,hi)); return [...s] };
const PL = [['hundreds','सय'],['tens','दश'],['ones','एक']];
const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const NE = 'शून्य एक दुई तीन चार पाँच छ सात आठ नौ दश एघार बाह्र तेह्र चौध पन्ध्र सोह्र सत्र अठार उन्नाइस बीस'.split(' ');
const TE = [,,'twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'], TN = [,,'बीस','तीस','चालीस','पचास','साठी','सत्तरी','असी','नब्बे'];
const word = k => k <= 20 ? [EN[k],NE[k]] : k < 100 ? [TE[k/10],TN[k/10]] : [`${EN[k/100]} hundred`,`${NE[k/100]} सय`];
const place = (a,b) => [[`${a} has ${Math.floor(a/100)} hundreds, ${Math.floor(a/10)%10} tens and ${a%10} ones.`,`${a} मा ${Math.floor(a/100)} सय, ${Math.floor(a/10)%10} दश र ${a%10} एक छन्।`]];
const plus = (a,b,q,pic) => n(q||`${a} + ${b} = ?`,a+b,[1,2,10],addHow(a,b),pic,undefined,column(a,b,'+',a+b));
const take = (a,b,q,pic) => n(q||`${a} − ${b} = ?`,a-b,[1,2,10],subHow(a,b),pic,undefined,column(a,b,'−',a-b));
const times = (a,b,q,pic) => n(q||`${a} × ${b} = ?`,a*b,[a,1,b],mulHow(a,b),pic||null,undefined,b < 7 && a < 11 ? dots(b,a) : null);
const share = (g,k,q,pic) => n(q||`${g*k} ÷ ${g} = ?`,k,[1,2],divHow(g*k,g,k),pic||null,undefined,g < 6 && k < 11 ? groups(g,k) : null);
/* a and b with no carrying, or with carrying in the ones */
const easy = () => { const a = R(1,8)*10+R(0,8), x = R(1,9-Math.floor(a/10)), y = R(0,9-a%10); return [a,x*10+y] };
const carry = () => { const p = R(2,9), q = R(11-p,9), s = R(1,7); return [s*10+p,R(1,8-s)*10+q] };
const tale = (l,mk,op) => () => { const [e,k,p] = pick(l), [a,b] = mk(), z = s => s.replace(/A/g,a).replace(/B/g,b); return op(a,b,[z(e),z(k)],p) };
const ROM = [,'I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const DAY = [['Sunday','आइतबार'],['Monday','सोमबार'],['Tuesday','मङ्गलबार'],['Wednesday','बुधबार'],['Thursday','बिहीबार'],['Friday','शुक्रबार'],['Saturday','शनिबार']];
const MON = [['Baisakh','वैशाख'],['Jeth','जेठ'],['Asar','असार'],['Saun','साउन'],['Bhadau','भदौ'],['Asoj','असोज'],['Kattik','कात्तिक'],['Mangsir','मङ्सिर'],['Pus','पुस'],['Magh','माघ'],['Phagun','फागुन'],['Chait','चैत']];
const near = (L,i,a) => shuf(L.filter((_,j) => j !== i && j !== a)).slice(0,2);
const rs = x => [`Rs. ${x}`,`रु. ${x}`], u = (e,k) => x => [`${x} ${e}`,`${x} ${k}`];
const cm = u('cm','सेमी'), clk = (h,m) => `${h}:${String(m).padStart(2,'0')}`;
const lvl = (i) => () => { const q = GRADE_LEVELS[102].maths[i].make(); return q };
const bars = v => { const C = ['#ff8a3d','#23a9d8','#e8476f'], b = v.map((x,i) => Array.from({length:x},(_,k) => `<rect x="${16+i*52}" y="${96-k*14}" width="34" height="12" rx="2" fill="${C[i]}"/>`).join('')+`<text x="${33+i*52}" y="128" font-size="17" font-weight="800" text-anchor="middle" fill="${I}">${'ABC'[i]}</text>`).join(''); return S(172,134,b+`<path d="M8 111h156" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`) };

COURSE[102].maths = [
/* ---- first term ---- */
wk('Numbers to 100 ~ 100 सम्मका सङ्ख्या','Count the tens first, then the ones. ~ पहिले दश गन, अनि एक गन।',()=>blocks(34),{m:[
 ()=>{const k=R(21,99);return n(['How many blocks?','कति ब्लक छन्?'],k,[1,10],place(k),blocks(k))},
 ()=>{const t=R(2,9),o=R(1,9);return n([`${t} tens and ${o} ones make...`,`${t} दश र ${o} एक मिलाउँदा कति हुन्छ?`],t*10+o,[1,10],[[`${t} tens is ${t*10}. Then ${o} more.`,`${t} दश भनेको ${t*10} हो। अनि ${o} थप।`]],null,undefined,blocks(t*10+o))},
 ()=>{const k=R(20,98);return n([`What comes after ${k}?`,`${k} पछि कुन सङ्ख्या आउँछ?`],k+1,[2,10],[[`Count on 1 from ${k}.`,`${k} बाट 1 अगाडि गन।`]])},
 ()=>{const k=R(21,99);return n([`What comes before ${k}?`,`${k} भन्दा अघि कुन सङ्ख्या आउँछ?`],k-1,[2,10],[[`Count back 1 from ${k}.`,`${k} बाट 1 पछाडि गन।`]])}]}),
wk('Nepali and English digits ~ नेपाली र अङ्ग्रेजी अङ्क','1 is १. 5 is ५. 9 is ९. ~ १ लाई 1 र ५ लाई 5 लेखिन्छ।','input-numbers',{m:[
 ()=>{const [a,x,y]=few(3,10,99);return{raw:1,...c([`Which one is ${ND(a)}?`,`${ND(a)} कुन हो?`],a,[x,y],[[`${ND(Math.floor(a/10))} is ${Math.floor(a/10)} and ${ND(a%10)} is ${a%10}.`,`${ND(Math.floor(a/10))} भनेको ${Math.floor(a/10)} र ${ND(a%10)} भनेको ${a%10} हो।`]])}},
 ()=>{const [a,x,y]=few(3,10,99);return{raw:1,...c([`How do we write ${a} in Nepali digits?`,`${a} लाई नेपाली अङ्कमा कसरी लेखिन्छ?`],ND(a),[ND(x),ND(y)],[[`${a} is written ${ND(a)}.`,`${a} लाई ${ND(a)} लेखिन्छ।`]])}},
 ()=>{const [a,x,y]=few(3,0,9);return{raw:1,...c([`Which one is ${ND(a)}?`,`${ND(a)} कुन हो?`],a,[x,y],[[`${ND(a)} is ${a}.`,`${ND(a)} भनेको ${a} हो।`]])}}]}),
wk('Flat shapes and solid shapes ~ समतल र ठोस आकार','A flat shape is drawn on paper. A solid shape can be held. ~ समतल आकार कागजमा कोरिन्छ। ठोस आकार हातमा समाउन मिल्छ।',()=>shape('triangle'),{m:[
 ()=>{const k=pick([['triangle','Triangle','त्रिभुज',3],['square','Square','वर्ग',4],['rectangle','Rectangle','आयत',4],['circle','Circle','वृत्त',0]]),o=[['Triangle','त्रिभुज'],['Square','वर्ग'],['Rectangle','आयत'],['Circle','वृत्त']];return R(0,1)?c(['What is this shape?','यो कुन आकार हो?'],[k[1],k[2]],shuf(o.filter(x=>x[0]!==k[1])).slice(0,2),[k[3]?[`It has ${k[3]} sides and ${k[3]} corners.`,`यसमा ${k[3]} भुजा र ${k[3]} कुना छन्।`]:['It is round, with no corners.','यो गोलो छ र कुना छैन।']],shape(k[0])):n(['How many corners does it have?','यसमा कति ओटा कुना छन्?'],k[3],[1,2],[['Touch each corner and count.','हरेक कुना छोएर गन।']],shape(k[0]))}],
 f:`What shape is a ball? ~ भकुन्डो कस्तो आकारको हुन्छ? |soccer-ball| Sphere ~ गोला | Cube ~ घन | Cone ~ सोली |! It is round all over. ~ यो सबैतिरबाट गोलो हुन्छ।
What shape is an orange? ~ सुन्तला कस्तो आकारको हुन्छ? |tangerine| Sphere ~ गोला | Cube ~ घन | Cylinder ~ बेलना |! It is round all over. ~ यो सबैतिरबाट गोलो हुन्छ।
What shape is a drum? ~ ढोल कस्तो आकारको हुन्छ? |drum| Cylinder ~ बेलना | Cube ~ घन | Cone ~ सोली |! It has a circle at each end. ~ यसको दुवैतिर वृत्त हुन्छ।
What shape is a dice? ~ डाइस कस्तो आकारको हुन्छ? |game-die| Cube ~ घन | Sphere ~ गोला | Cylinder ~ बेलना |! It has 6 square faces. ~ यसका 6 ओटा वर्गाकार सतह हुन्छन्।
What shape is a tin can? ~ टिनको बट्टा कस्तो आकारको हुन्छ? |canned-food| Cylinder ~ बेलना | Cone ~ सोली | Cube ~ घन |! It has a circle at each end. ~ यसको दुवैतिर वृत्त हुन्छ।
How many flat faces does a cube have? ~ घनका कति ओटा सतह हुन्छन्? |game-die| 6 | 4 | 8 |! Count: top, bottom and 4 sides. ~ गन: माथि, तल र वरिपरि 4।
Which one rolls? ~ गुड्ने कुन हो? || A ball ~ भकुन्डो | A brick ~ इँटा | A book ~ किताब |! Round things roll. ~ गोलो वस्तु गुड्छ।
What shape is a brick? ~ इँटा कस्तो आकारको हुन्छ? |brick| Cuboid ~ षड्मुखा | Sphere ~ गोला | Cone ~ सोली |! It is like a long box. ~ यो लामो बाकस जस्तो हुन्छ।`}),
wk('Hundreds, tens and ones ~ सय, दश र एक','10 tens make 1 hundred. ~ 10 दशको 1 सय हुन्छ।',()=>blocks(234),{m:[
 ()=>{const k=R(1,3)*100+R(0,6)*10+R(1,9);return n(['How many blocks?','कति ब्लक छन्?'],k,[1,10,100],place(k),blocks(k))},
 ()=>{const s=shuf([1,2,3,4,5,6,7,8,9]).slice(0,3),a=+s.join(''),k=R(0,2);return c([`In ${a}, which digit is in the ${PL[k][0]} place?`,`${a} मा ${PL[k][1]}को स्थानमा कुन अङ्क छ?`],s[k],s.filter((_,i)=>i!==k),place(a))},
 ()=>{const h=R(1,9),t=R(1,9),o=R(1,9),a=h*100+t*10+o;return n([`${h} hundreds, ${t} tens and ${o} ones make...`,`${h} सय, ${t} दश र ${o} एक मिलाउँदा कति हुन्छ?`],a,[1,10,100],[[`${h*100} + ${t*10} + ${o} = ${a}`,`${h*100} + ${t*10} + ${o} = ${a}`]])},
 ()=>{const s=shuf([1,2,3,4,5,6,7,8,9]).slice(0,3),k=R(0,2),v=s[k]*[100,10,1][k];return c([`In ${s.join('')}, how much is the ${s[k]} worth?`,`${s.join('')} मा ${s[k]} को स्थानमान कति हो?`],v,[100,10,1].filter((_,i)=>i!==k).map(x=>s[k]*x),place(+s.join('')))}]}),
wk('Number words ~ सङ्ख्या अक्षरमा','Say the number out loud, then read the words. ~ सङ्ख्या ठुलो स्वरमा भन, अनि शब्द पढ।','open-book',{m:[
 ()=>{const [a,x,y]=few(3,0,20);return c([`Which number is ${EN[a]}?`,`${NE[a]} कुन सङ्ख्या हो?`],a,[x,y],[[`${EN[a]} is ${a}.`,`${NE[a]} भनेको ${a} हो।`]])},
 ()=>{const [a,x,y]=few(3,0,20).map(word),k=[a,x,y];const i=NE.indexOf(a[1]);return c([`How do we write ${i} in words?`,`${i} लाई अक्षरमा कसरी लेखिन्छ?`],a,[x,y],[[`${i} is ${a[0]}.`,`${i} भनेको ${a[1]} हो।`]])},
 ()=>{const [a,x,y]=few(3,2,9);return R(0,1)?c([`Which number is ${TE[a]}?`,`${TN[a]} कुन सङ्ख्या हो?`],a*10,[x*10,y*10],[[`${TE[a]} is ${a} tens.`,`${TN[a]} भनेको ${a} दश हो।`]]):c([`Which number is ${EN[a]} hundred?`,`${NE[a]} सय कुन सङ्ख्या हो?`],a*100,[a*10,x*100],[[`${EN[a]} hundred is ${a} and two zeros.`,`${NE[a]} सय भनेको ${a} र दुई शून्य हो।`]])}]}),
wk('Before, after, between ~ अघि, पछि, बिच','Count on for after. Count back for before. ~ पछि जान्न अगाडि गन। अघि जान्न पछाडि गन।',()=>hops(198,1,4),{m:[
 ()=>{const k=pick([99,199,299,409,589,699,799,R(100,998),R(100,998),R(100,998)]);return n([`What comes after ${k}?`,`${k} पछि कुन सङ्ख्या आउँछ?`],k+1,[2,10,100],[[`${k} and one more is ${k+1}.`,`${k} मा एक थप्दा ${k+1} हुन्छ।`]])},
 ()=>{const k=pick([100,200,300,410,590,700,800,R(101,999),R(101,999),R(101,999)]);return n([`What comes before ${k}?`,`${k} भन्दा अघि कुन सङ्ख्या आउँछ?`],k-1,[2,10,100],[[`${k} take away one is ${k-1}.`,`${k} बाट एक घटाउँदा ${k-1} हुन्छ।`]])},
 ()=>{const k=R(101,998);return n([`Which number is between ${k-1} and ${k+1}?`,`${k-1} र ${k+1} को बिचमा कुन सङ्ख्या छ?`],k,[2,10],[[`Count: ${k-1}, ${k}, ${k+1}.`,`गन: ${k-1}, ${k}, ${k+1}।`]])},
 ()=>{const d=pick([2,5,10,100]),s=d*R(1,6);return n([`What comes next? ${s}, ${s+d}, ${s+2*d}, ...`,`अब कुन आउँछ? ${s}, ${s+d}, ${s+2*d}, ...`],s+3*d,[1,d],[[`Each jump is ${d}.`,`हरेक पटक ${d} बढ्छ।`]],null,undefined,hops(s,d,3))}]}),
wk('Bigger and smaller ~ ठुलो र सानो','Look at the hundreds first, then tens, then ones. ~ पहिले सय, अनि दश, अनि एक हेर।','balance-scale',{m:[
 ()=>{const l=few(3,101,999).sort((a,b)=>a-b),g=R(0,1);return c(g?['Which number is the biggest?','सबैभन्दा ठुलो सङ्ख्या कुन हो?']:['Which number is the smallest?','सबैभन्दा सानो सङ्ख्या कुन हो?'],g?l[2]:l[0],g?l.slice(0,2):l.slice(1),[[`In order: ${l.join(', ')}.`,`क्रमैसँग: ${l.join(', ')}।`]])},
 ()=>{const [a,b]=few(2,101,999),s=a>b?'>':'<';return c([`Which sign fits? ${a} ? ${b}`,`कुन चिह्न मिल्छ? ${a} ? ${b}`],s,['=',a>b?'<':'>'],[['The open side looks at the bigger number.','खुला भाग ठुलो सङ्ख्यातिर हुन्छ।'],`${a} ${s} ${b}`])},
 ()=>{const l=few(3,10,999).sort((a,b)=>a-b),g=R(0,1),A=g?l:[...l].reverse(),j=x=>x.join(', ');return c(g?['Which list goes from small to big?','सानोदेखि ठुलो क्रम कुन हो?']:['Which list goes from big to small?','ठुलोदेखि सानो क्रम कुन हो?'],j(A),[j([A[1],A[0],A[2]]),j([A[0],A[2],A[1]])],[[`Start with ${A[0]}.`,`${A[0]} बाट सुरु गर।`]])}]}),
wk('Even and odd ~ जोर र बिजोर','Even numbers end in 0, 2, 4, 6 or 8. ~ जोर सङ्ख्याको अन्त्यमा 0, 2, 4, 6 वा 8 हुन्छ।',()=>dots(2,4),{m:[
 ()=>{const e=R(5,480)*2,g=R(0,1),x=g?e:e+1,h=[`${x} ends in ${x%10}, so it is ${g?'even':'odd'}.`,`${x} को अन्त्यमा ${x%10} छ, त्यसैले ${g?'जोर':'बिजोर'} हो।`];return c(g?['Which number is even?','जोर सङ्ख्या कुन हो?']:['Which number is odd?','बिजोर सङ्ख्या कुन हो?'],x,[x+1+2*R(0,3),Math.abs(x-3)],[h])},
 ()=>{const k=R(11,99),e=k%2===0;return c([`Is ${k} even or odd?`,`${k} जोर हो कि बिजोर?`],e?['Even','जोर']:['Odd','बिजोर'],[e?['Odd','बिजोर']:['Even','जोर'],['Both','दुवै']],[[`Look at the last digit: ${k%10}.`,`अन्तिम अङ्क हेर: ${k%10}।`]])},
 ()=>{const k=R(3,30)*2;return n([`Which even number comes after ${k}?`,`${k} पछिको जोर सङ्ख्या कुन हो?`],k+2,[1,3],[[`Even numbers go up in 2s.`,`जोर सङ्ख्या 2 ले बढ्छ।`]])}]}),
wk('Roman numbers ~ रोमन अङ्क','I is 1, V is 5 and X is 10. ~ I भनेको 1, V भनेको 5 र X भनेको 10 हो।','mantelpiece-clock',{m:[
 ()=>{const [a,x,y]=few(3,1,12);return c([`Which number is ${ROM[a]}?`,`${ROM[a]} कुन सङ्ख्या हो?`],a,[x,y],[[a===4||a===9?'I before V or X means one less.':'Letters after V or X are added.',a===4||a===9?'V वा X अघि I आए 1 घट्छ।':'V वा X पछि आएका अक्षर जोडिन्छन्।'],`${ROM[a]} = ${a}`])},
 ()=>{const [a,x,y]=few(3,1,12);return c([`How do we write ${a} in Roman numbers?`,`${a} लाई रोमन अङ्कमा कसरी लेखिन्छ?`],ROM[a],[ROM[x],ROM[y]],[`${a} = ${ROM[a]}`])},
 ()=>{const k=R(2,11);return c([`What comes after ${ROM[k]}?`,`${ROM[k]} पछि कुन आउँछ?`],ROM[k+1],[ROM[k-1],ROM[k+1>10?k-2||1:k+2]],[[`${ROM[k]} is ${k}. Next is ${k+1}.`,`${ROM[k]} भनेको ${k} हो। त्यसपछि ${k+1}।`]])}]}),
wk('Adding without carrying ~ हातलागी नआउने जोड','Add the ones, then add the tens. ~ पहिले एक जोड, अनि दश जोड।',()=>column(34,25,'+',59),{m:[()=>plus(...easy()),()=>plus(...easy()),()=>{const a=R(1,5)*100+R(1,4)*10+R(1,4),b=R(1,4)*100+R(1,5)*10+R(1,5);return plus(a,b)},()=>{const [a,b]=easy();return plus(a,b,[`What is ${a} and ${b} together?`,`${a} र ${b} को जोडफल कति हुन्छ?`])}]}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Adding with carrying ~ हातलागी आउने जोड','7 + 5 = 12. Write 2 and carry 1 ten. ~ 7 + 5 = 12। 2 लेख र 1 दश हातमा राख।',()=>column(27,15,'+',42),{m:[()=>plus(...carry()),()=>plus(...carry()),()=>plus(R(12,89),R(2,9)),()=>{const [a,b]=carry();return plus(a,b,[`${a} + ${b} makes...`,`${a} मा ${b} जोड्दा कति हुन्छ?`])}]}),
wk('Three numbers to add ~ तीन सङ्ख्याको जोड','Add two numbers first. Then add the third. ~ पहिले दुई सङ्ख्या जोड। अनि तेस्रो जोड।','abacus',{m:[
 ()=>{const [a,b,d]=[R(1,9),R(1,9),R(1,9)];return n(`${a} + ${b} + ${d} = ?`,a+b+d,[1,2],[`${a} + ${b} = ${a+b}`,`${a+b} + ${d} = ${a+b+d}`])},
 ()=>{const [a,b,d]=[R(1,3)*10+R(0,3),R(1,3)*10+R(0,3),R(1,3)*10+R(0,3)];return n(`${a} + ${b} + ${d} = ?`,a+b+d,[1,10],[`${a} + ${b} = ${a+b}`,`${a+b} + ${d} = ${a+b+d}`])},
 ()=>{const [a,b,d]=[R(1,3)*100,R(1,3)*100,R(1,3)*100];return n(`${a} + ${b} + ${d} = ?`,a+b+d,[10,100],[`${a} + ${b} = ${a+b}`,`${a+b} + ${d} = ${a+b+d}`])}]}),
wk('Adding stories ~ जोडका कथा','Altogether means add. ~ जम्मा भन्नाले जोड्नु हो।','mango',{m:[
 tale([['Sita has A mangoes. Hari gives B more. How many now?','सीतासँग A ओटा आँप छन्। हरिले B ओटा थपे। अब कति भए?','mango'],['A children are in class. B more come. How many altogether?','कक्षामा A जना छन्। B जना थपिए। जम्मा कति भए?','school'],['There are A red kites and B blue kites. How many kites?','A ओटा रातो र B ओटा निलो चङ्गा छन्। जम्मा कति चङ्गा?','kite'],['A momos are on one plate and B on another. How many altogether?','एउटा थालमा A र अर्कोमा B ओटा मम छन्। जम्मा कति?','dumpling']],carry,plus),
 tale([['A goats and B sheep are on the hill. How many animals?','डाँडामा A ओटा बाख्रा र B ओटा भेडा छन्। जम्मा कति जनावर?','goat'],['You read A pages, then B more. How many pages?','तिमीले A पाना पढ्यौ, फेरि B पाना। जम्मा कति पाना?','open-book']],easy,plus)]}),
wk('Taking away ~ घटाउ','Take away the ones, then the tens. ~ पहिले एक घटाऊ, अनि दश घटाऊ।',()=>column(58,23,'−',35),{m:[
 ()=>{const [a,b]=easy();return take(a+b,b)},()=>{const [a,b]=easy();return take(a+b,b)},()=>{const a=R(12,20);return take(a,R(2,9))},()=>{const [a,b]=easy();return take(a+b,b,[`Take ${b} away from ${a+b}.`,`${a+b} बाट ${b} घटाऊ।`])}]}),
wk('Taking away with borrowing ~ सापटी लिने घटाउ','Not enough ones? Borrow 1 ten. It becomes 10 ones. ~ एक पुगेन? 1 दश सापटी लिऊ। त्यो 10 एक हुन्छ।',()=>column(42,17,'−',25),{m:[()=>{const [a,b]=carry();return take(a+b,b)},()=>{const [a,b]=carry();return take(a+b,a)},()=>{const a=R(3,9)*10;return take(a,R(1,a/10-1)*10+R(1,9))}]}),
wk('Taking away big numbers ~ ठुला सङ्ख्याको घटाउ','Start with the ones. Go to the left. ~ एकको स्थानबाट सुरु गर। देब्रेतिर जाऊ।',()=>column(365,142,'−',223),{m:[
 ()=>{const [x,y,z]=[R(3,9),R(3,9),R(3,9)];return take(x*100+y*10+z,R(1,x-1)*100+R(0,y)*10+R(0,z))},
 ()=>{const a=R(3,9)*100+R(2,9)*10+R(0,4);return take(a,R(1,Math.floor(a/100)-1)*100+R(5,9))},
 ()=>{const a=R(2,9)*100;return take(a+R(1,9)*10,R(1,a/100-1)*100)}]}),
wk('Taking away stories ~ घटाउका कथा','How many are left means take away. ~ कति बाँकी रह्यो भन्नाले घटाउनु हो।','bird',{m:[
 tale([['A birds sit in a tree. B fly away. How many are left?','रूखमा A ओटा चरा छन्। B ओटा उडे। कति बाँकी रहे?','bird'],['A oranges are in a basket. We eat B. How many are left?','टोकरीमा A ओटा सुन्तला छन्। B ओटा खायौँ। कति बाँकी रहे?','tangerine'],['A people are on the bus. B get off. How many stay?','बसमा A जना छन्। B जना ओर्लिए। कति जना बाँकी रहे?','bus']],()=>{const [a,b]=carry();return[a+b,b]},take),
 tale([['Ram has A marbles. Gita has B. How many more does Ram have?','रामसँग A ओटा गुच्चा छन्। गीतासँग B ओटा छन्। रामसँग कति बढी छन्?',null]],()=>{const [a,b]=easy();return[a+b,b]},take)]}),
wk('Find the hidden number ~ लुकेको सङ्ख्या खोज','Adding and taking away undo each other. ~ जोड र घटाउ एकअर्काका उल्टा हुन्।','magnifying-glass-tilted-left',{m:[
 ()=>{const a=R(2,30),b=R(2,20);return n(`${a} + ? = ${a+b}`,b,[1,2],[`${a+b} − ${a} = ${b}`])},
 ()=>{const a=R(2,30),b=R(2,20);return n(`${a+b} − ? = ${a}`,b,[1,2],[`${a+b} − ${a} = ${b}`])},
 ()=>{const a=R(2,30),b=R(2,20);return n(`? − ${b} = ${a}`,a+b,[1,2],[`${a} + ${b} = ${a+b}`])},
 ()=>{const [a,b]=few(2,3,40);return c([`${a} + ${b} = ${a+b}. So ${a+b} − ${a} = ?`,`${a} + ${b} = ${a+b}। त्यसैले ${a+b} − ${a} = ?`],b,[a,a+b],[['Take one part away. The other part is left.','एक भाग घटाऊ। अर्को भाग बाँकी रहन्छ।']])}]}),
wk('Times tables 2 to 5 ~ 2 देखि 5 को गुणन तालिका','3 × 4 is 4 lots of 3. ~ 3 × 4 भनेको 3 लाई 4 पटक जोड्नु हो।',()=>dots(4,3),{m:[()=>times(R(2,5),R(1,10)),()=>times(R(2,5),R(2,10)),()=>{const a=R(2,5),b=R(2,5);return times(a,b,['How many dots are there?','कति ओटा थोप्ला छन्?'],dots(b,a))},()=>{const a=R(2,5),b=R(2,5);return c(`${Array(b).fill(a).join(' + ')} = ?`,`${a} × ${b}`,[`${a} + ${b}`,`${a} × ${b+1}`],[[`${a} is added ${b} times.`,`${a} लाई ${b} पटक जोडिएको छ।`]])}]}),
wk('Times tables 6 to 10 ~ 6 देखि 10 को गुणन तालिका','6 × 7 is the same as 7 × 6. ~ 6 × 7 र 7 × 6 बराबर हुन्छन्।',()=>dots(5,6),{m:[()=>times(R(6,10),R(1,10)),()=>times(R(6,9),R(2,10)),()=>{const a=R(6,10),b=R(2,9);return n([`${a} × ${b} is the same as ${b} × ?`,`${a} × ${b} र ${b} × ? बराबर हुन्छ`],a,[1,2],[['You can turn it round.','अङ्क साट्दा पनि उत्तर उही हुन्छ।']])}]}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Bigger times sums ~ ठुला गुणन','Multiply the ones, then the tens. ~ पहिले एकलाई गुणन गर, अनि दशलाई।',()=>dots(3,8),{m:[
 ()=>{const b=R(2,4),o=R(0,Math.floor(9/b)),t=R(1,Math.floor(9/b)),a=t*10+o;return n(`${a} × ${b} = ?`,a*b,[1,10,b],[[`Ones: ${o} × ${b} = ${o*b}.`,`एक: ${o} × ${b} = ${o*b}।`],[`Tens: ${t} × ${b} = ${t*b}. The answer is ${a*b}.`,`दश: ${t} × ${b} = ${t*b}। उत्तर ${a*b} हो।`]])},
 tale([['There are B bags with A apples in each. How many apples?','B ओटा झोलामा A/A ओटा स्याउ छन्। जम्मा कति स्याउ?','red-apple'],['One pen costs A rupees. How much do B pens cost?','एउटा कलमको A रुपियाँ पर्छ। B ओटाको कति पर्छ?','pen'],['A chairs are in each row. There are B rows. How many chairs?','हरेक लहरमा A ओटा कुर्सी छन्। B लहर छन्। जम्मा कति कुर्सी?','chair']],()=>[R(2,10),R(2,6)],times),
 ()=>{const k=R(2,9);return n([`How many legs do ${k} cows have?`,`${k} ओटा गाईका कति ओटा खुट्टा हुन्छन्?`],k*4,[2,4],[`4 × ${k} = ${k*4}`],'cow')}]}),
wk('Making equal groups ~ बराबर समूह','Put the same number in each group. ~ हरेक समूहमा बराबर राख।',()=>groups(3,4),{m:[
 ()=>{const g=R(2,4),k=R(2,8);return n([`Share ${g*k} dots into ${g} groups. How many in each?`,`${g*k} थोप्ला ${g} समूहमा बाँड। हरेकमा कति पर्छ?`],k,[1,2],divHow(g*k,g,k),groups(g,k))},
 ()=>{const k=R(2,5),g=R(2,5);return n([`Take ${k} away from ${g*k} again and again. How many times until 0?`,`${g*k} बाट ${k} पटक पटक घटाऊ। कति पटकमा 0 हुन्छ?`],g,[1,2],[Array.from({length:g+1},(_,i)=>g*k-i*k).join(', '),[`That is ${g} times.`,`त्यो ${g} पटक हो।`]])},
 ()=>{const k=R(2,9);return n([`${k*2} shoes. How many pairs?`,`${k*2} ओटा जुत्ता। कति जोर?`],k,[1,2],divHow(k*2,2,k),'running-shoe')}]}),
wk('Dividing ~ भाग','Use the times table backwards. ~ गुणन तालिका उल्टो प्रयोग गर।',()=>groups(4,3),{m:[()=>share(R(2,5),R(2,10)),()=>share(R(6,10),R(2,9)),
 tale([['B friends share A sweets. How many does each get?','A ओटा मिठाई B जना साथीले बाँडे। हरेकले कति पाए?','candy'],['A books go on B shelves equally. How many on each?','A ओटा किताब B तख्तामा बराबर राख्यौँ। हरेकमा कति?','books']],()=>{const g=R(2,5),k=R(2,9);return[g*k,g]},(a,b,q,p)=>share(b,a/b,q,p)),
 ()=>{const g=R(2,4),q=R(1,Math.floor(9/g))*10+R(1,Math.floor(9/g));return n(`${g*q} ÷ ${g} = ?`,q,[1,10],[[`Tens: ${Math.floor(q/10)*g} ÷ ${g} = ${Math.floor(q/10)}.`,`दश: ${Math.floor(q/10)*g} ÷ ${g} = ${Math.floor(q/10)}।`],[`Ones: ${q%10*g} ÷ ${g} = ${q%10}.`,`एक: ${q%10*g} ÷ ${g} = ${q%10}।`]])}]}),
wk('Telling the time ~ घडी हेरौँ','Short hand: hour. Long hand: minutes. 3 means 15 minutes. ~ छोटो सुई: घण्टा। लामो सुई: मिनेट। 3 मा 15 मिनेट हुन्छ।',()=>clock(4,15),{m:[
 ()=>{const h=R(1,12),m=pick([0,15,30,45]),o=shuf([0,15,30,45].filter(x=>x!==m)),nx=h%12+1;return c(['What time is it?','कति बज्यो?'],clk(h,m),[clk(h,o[0]),clk(nx,m)],[[`The short hand is ${m?`past ${h}`:`on ${h}`}.`,`छोटो सुई ${m?`${h} नाघेको`:`${h} मा`} छ।`],[`The long hand shows ${m} minutes.`,`लामो सुईले ${m} मिनेट देखाउँछ।`]],clock(h,m))},
 ()=>{const h=R(1,12),m=pick([[0,`${h} o’clock`,`${h} बजे`],[30,`half past ${h}`,`साढे ${h} बजे`],[15,`quarter past ${h}`,`सवा ${h} बजे`]]);return c([`Which clock time is ${m[1]}?`,`${m[2]} भनेको कुन समय हो?`],clk(h,m[0]),[clk(h,45),clk(h%12+1,m[0])],[{0:['O’clock means 0 minutes.','ठ्याक्क बजे 0 मिनेट हुन्छ।'],30:['Half past means 30 minutes.','साढे भनेको 30 मिनेट हो।'],15:['Quarter past means 15 minutes.','सवा भनेको 15 मिनेट हो।']}[m[0]]],null,clock(h,m[0]))}],
 f:`How many minutes are in 1 hour? ~ 1 घण्टामा कति मिनेट हुन्छ? |alarm-clock| 60 | 24 | 100 |! The long hand goes round once: 60 minutes. ~ लामो सुई एक फेरो घुम्दा 60 मिनेट हुन्छ।
How many hours are in 1 day? ~ 1 दिनमा कति घण्टा हुन्छ? |sun| 24 | 12 | 60 |! Day and night together have 24 hours. ~ दिन र रात मिलाएर 24 घण्टा हुन्छ।`}),
wk('Days, months and the calendar ~ बार, महिना र पात्रो','7 days make 1 week. 12 months make 1 year. ~ 7 दिनको 1 हप्ता। 12 महिनाको 1 वर्ष।','calendar',{m:[
 ()=>{const i=R(0,6),a=(i+1)%7;return c([`Which day comes after ${DAY[i][0]}?`,`${DAY[i][1]} पछि कुन बार आउँछ?`],DAY[a],near(DAY,i,a),[['Say the days in order from Sunday.','आइतबारदेखि क्रमैसँग भन।']])},
 ()=>{const i=R(0,6),a=(i+6)%7;return c([`Which day comes before ${DAY[i][0]}?`,`${DAY[i][1]} भन्दा अघि कुन बार आउँछ?`],DAY[a],near(DAY,i,a),[['Say the days in order from Sunday.','आइतबारदेखि क्रमैसँग भन।']])},
 ()=>{const i=R(0,10);return c([`Which month comes after ${MON[i][0]}?`,`${MON[i][1]} पछि कुन महिना आउँछ?`],MON[i+1],near(MON,i,i+1),[[`After ${MON[i][0]} comes ${MON[i+1][0]}.`,`${MON[i][1]} पछि ${MON[i+1][1]} आउँछ।`]])},
 ()=>{const k=R(2,5);return n([`How many days are in ${k} weeks?`,`${k} हप्तामा कति दिन हुन्छ?`],k*7,[1,7],[`7 × ${k} = ${k*7}`],'calendar')},
 ()=>{const a=R(1,20),b=R(2,8);return n([`Today is the ${a}${a%10===1&&a!==11?'st':a%10===2&&a!==12?'nd':a%10===3&&a!==13?'rd':'th'}. What date is it after ${b} days?`,`आज ${a} गते हो। ${b} दिनपछि कति गते हुन्छ?`],a+b,[1,2],[`${a} + ${b} = ${a+b}`],'calendar')}]}),
wk('Money ~ पैसा','100 paisa make 1 rupee. ~ 100 पैसाको 1 रुपियाँ हुन्छ।','coin',{m:[
 ()=>{const a=pick([5,10,20,50]),b=pick([5,10,20,50]);return n([`One note is Rs. ${a} and one is Rs. ${b}. How much altogether?`,`एउटा रु. ${a} र अर्को रु. ${b} को नोट छ। जम्मा कति?`],a+b,[5,10],[`${a} + ${b} = ${a+b}`],'money-bag',rs)},
 ()=>{const p=R(3,45),m=pick([50,100]);return n([`You pay Rs. ${m} for a toy of Rs. ${p}. How much comes back?`,`रु. ${p} को खेलौनालाई रु. ${m} दियौ। कति फिर्ता आउँछ?`],m-p,[1,5,10],[`${m} − ${p} = ${m-p}`],'teddy-bear',rs)},
 ()=>{const k=R(2,9);return n([`How many Rs. 10 notes make Rs. ${k*10}?`,`रु. ${k*10} बनाउन रु. 10 का कति नोट चाहिन्छ?`],k,[1,2],[[`Count in 10s, ${k} times.`,`10 ले ${k} पटक गन।`]])},
 ()=>{const l=few(3,10,99).sort((a,b)=>a-b);return c(['Which one costs the least?','सबैभन्दा सस्तो कुन हो?'],rs(l[0]),[rs(l[1]),rs(l[2])],[[`${l[0]} is the smallest number.`,`${l[0]} सबैभन्दा सानो सङ्ख्या हो।`]],'label')},
 ()=>{const k=R(1,5);return n([`How many paisa are in Rs. ${k}?`,`रु. ${k} मा कति पैसा हुन्छ?`],k*100,[10,100],[[`100 paisa make 1 rupee.`,`100 पैसाको 1 रुपियाँ हुन्छ।`]])}]}),
wk('How long? ~ कति लामो?','100 cm make 1 metre. ~ 100 सेमीको 1 मिटर हुन्छ।',()=>ruler(6),{m:[
 ()=>{const k=R(2,10);return n(['How long is the pencil?','सिसाकलम कति लामो छ?'],k,[1,2],[['Start at 0. Read the number at the tip.','0 बाट सुरु गर। टुप्पाको अङ्क पढ।']],ruler(k),cm)},
 ()=>{const l=few(3,5,95).sort((a,b)=>a-b);return c(['Which is the longest?','सबैभन्दा लामो कुन हो?'],cm(l[2]),[cm(l[0]),cm(l[1])],[[`${l[2]} is the biggest number.`,`${l[2]} सबैभन्दा ठुलो सङ्ख्या हो।`]])},
 ()=>{const k=R(1,9);return n([`How many centimetres are in ${k} m?`,`${k} मिटरमा कति सेमी हुन्छ?`],k*100,[10,100],[['100 cm make 1 metre.','100 सेमीको 1 मिटर हुन्छ।']])}],
 f:`What do we measure in metres? ~ मिटरमा के नाप्छौँ? || A road ~ बाटो | A pencil ~ सिसाकलम | An ant ~ कमिला |! Metres are for long things. ~ लामो वस्तु मिटरमा नापिन्छ।
What do we use to measure a line? ~ रेखा केले नाप्छौँ? |straight-ruler| A ruler ~ स्केल | A scale for weight ~ तराजु | A clock ~ घडी |! A ruler shows centimetres. ~ स्केलमा सेमी हुन्छ।`}),
wk('How heavy? How much? ~ कति गह्रौँ? कति अटाउँछ?','1000 g make 1 kg. 1000 ml make 1 litre. ~ 1000 ग्रामको 1 किलो। 1000 मिलिलिटरको 1 लिटर।','balance-scale',{m:[
 ()=>{const [a,w]=pick([[500,2],[200,5],[100,10]]);return R(0,1)?n([`How many ${a} g weights make 1 kg?`,`1 किलो बनाउन ${a} ग्रामका कति ढक चाहिन्छ?`],w,[1,2],[`${a} × ${w} = 1000`],'balance-scale'):n([`How many ${a} ml cups fill 1 litre?`,`1 लिटर भर्न ${a} मिलिलिटरका कति कप चाहिन्छ?`],w,[1,2],[`${a} × ${w} = 1000`],'glass-of-milk')},
 ()=>{const l=few(3,1,40).sort((a,b)=>a-b),f=u('kg','किलो');return c(['Which is the heaviest?','सबैभन्दा गह्रौँ कुन हो?'],f(l[2]),[f(l[0]),f(l[1])],[[`${l[2]} is the biggest number.`,`${l[2]} सबैभन्दा ठुलो सङ्ख्या हो।`]])},
 ()=>{const a=R(2,20),b=R(2,20);return n([`${a} kg of rice and ${b} kg of potatoes. How heavy altogether?`,`${a} किलो चामल र ${b} किलो आलु। जम्मा कति किलो?`],a+b,[1,2],[`${a} + ${b} = ${a+b}`],'potato',u('kg','किलो'))}],
 f:`Which is heavier? ~ गह्रौँ कुन हो? || A stone ~ ढुङ्गा | A feather ~ प्वाँख | A leaf ~ पात |! A stone pushes the scale down. ~ ढुङ्गाले तराजु तल झार्छ।
Which holds the most water? ~ सबैभन्दा धेरै पानी कसमा अटाउँछ? |bucket| A bucket ~ बाल्टी | A cup ~ कप | A spoon ~ चम्चा |! It is the biggest. ~ यो सबैभन्दा ठुलो हो।
What do we use to buy milk? ~ दुध केमा नापिन्छ? |glass-of-milk| Litres ~ लिटर | Metres ~ मिटर | Hours ~ घण्टा |! Liquids are measured in litres. ~ झोल वस्तु लिटरमा नापिन्छ।`}),
wk('Fractions ~ भिन्न','1/4 is one of 4 equal parts. ~ 1/4 भनेको 4 बराबर भागको एक भाग हो।',()=>pie(1,4),{m:[
 ()=>{const d=R(2,8),k=R(1,d-1),w=few(3,1,d+2).filter(x=>x!==k).slice(0,2).map(x=>`${x}/${d}`);return c(['How much is coloured?','कति भागमा रङ छ?'],`${k}/${d}`,w,[[`${k} of ${d} equal parts.`,`${d} बराबर भागको ${k} भाग।`]],pie(k,d))},
 ()=>{const d=R(4,8),l=few(3,1,d-1).sort((a,b)=>a-b);return c(['Which is the biggest?','सबैभन्दा ठुलो कुन हो?'],`${l[2]}/${d}`,[`${l[0]}/${d}`,`${l[1]}/${d}`],[['The parts are the same size. More parts is bigger.','भाग बराबर छन्। धेरै भाग भए ठुलो हुन्छ।']],null,pie(l[2],d))},
 ()=>{const d=R(4,9),a=R(1,d-2),b=R(1,d-1-a),s=a+b;return c(`${a}/${d} + ${b}/${d} = ?`,`${s}/${d}`,[`${s}/${d*2}`,`${s+1}/${d}`],[[`Add the top numbers: ${a} + ${b} = ${s}. The bottom stays ${d}.`,`माथिका अङ्क जोड: ${a} + ${b} = ${s}। तलको ${d} उही रहन्छ।`]],null,pie(s,d))},
 ()=>{const d=R(4,9),a=R(2,d-1),b=R(1,a-1),s=a-b;return c(`${a}/${d} − ${b}/${d} = ?`,`${s}/${d}`,[`${s+1}/${d}`,`${s+1===a?s+2:a}/${d}`],[[`Take away the top numbers: ${a} − ${b} = ${s}.`,`माथिका अङ्क घटाऊ: ${a} − ${b} = ${s}।`]],null,pie(s,d))}]}),
wk('Bar graphs and sorting ~ स्तम्भ चित्र र समूह','The tallest bar has the most. ~ सबैभन्दा अग्लो स्तम्भमा सबैभन्दा धेरै हुन्छ।',()=>bars([3,5,2]),{m:[
 ()=>{const v=few(3,1,6),i=R(0,2);return n([`How many are in bar ${'ABC'[i]}?`,`${'ABC'[i]} मा कति छन्?`],v[i],[1,2],[['Count the blocks from the bottom.','तलबाट ब्लक गन।']],bars(v))},
 ()=>{const v=few(3,1,6),g=R(0,1),x=g?Math.max(...v):Math.min(...v),i=v.indexOf(x);return c(g?['Which bar has the most?','सबैभन्दा धेरै कुनमा छ?']:['Which bar has the fewest?','सबैभन्दा थोरै कुनमा छ?'],'ABC'[i],[...'ABC'].filter((_,j)=>j!==i),[[`It has ${x}.`,`यसमा ${x} छन्।`]],bars(v))},
 ()=>{const v=few(3,1,6).sort((a,b)=>b-a);return n(['How many more does A have than C?','C भन्दा A मा कति बढी छन्?'],v[0]-v[2],[1,2],[`${v[0]} − ${v[2]} = ${v[0]-v[2]}`],bars(v))}],
 s:`Which one does not belong? Dog, cat, ... ~ कुन मिल्दैन? कुकुर, बिरालो, ... | A chair ~ कुर्सी, A spoon ~ चम्चा, A bus ~ बस | The others are animals. ~ अरू जनावर हुन्।
Which one belongs with the animals? ~ जनावरको समूहमा कुन पर्छ? | A goat ~ बाख्रा, A tiger ~ बाघ, A cow ~ गाई | It is an animal. ~ यो जनावर हो।`})
];
}
