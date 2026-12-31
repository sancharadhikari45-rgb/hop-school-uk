/* NEPAL CLASS 6 MATHS, a whole school year: 32 weeks, five lessons in every week.
   Follows the twenty units of Nepal's Class 6 maths book. Never move a week: saved progress uses its number. */
COURSE[106] = {};
{
const {wk,back} = KIT.NP(106,'maths');
const {R,pick,shuf,num,how,S,I,pie} = KIT;
const n = (q,a,steps,h,pic,f) => how(num(q,a,steps,pic,f),h);
/* the first two wrong answers that differ from each other and from the right one */
const c = (q,a,w,h,pic) => { const s = new Set([String(a)]); return how({q,a,w:w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),pic},h) };
const few = (k,lo,hi) => { const s = new Set; while (s.size < k) s.add(R(lo,hi)); return [...s] };
const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a), lcm = (a,b) => a*b/gcd(a,b);
const factors = x => Array.from({length:x},(_,i) => i+1).filter(i => x%i === 0);
const split = x => { const o = []; for (let p = 2; x > 1; p++) while (x%p === 0) { o.push(p); x /= p } return o };
/* a fraction in its lowest terms */
const fr = (a,b) => { const g = gcd(a,b); return b/g === 1 ? `${a/g}` : `${a/g}/${b/g}` };
const neg = x => x < 0 ? `−${-x}` : `${x}`, par = x => x < 0 ? `(−${-x})` : `${x}`;
const rs = x => [`Rs. ${x}`,`रु. ${x}`], deg = x => `${x}°`, pct = x => `${x}%`;
const dec = (x,p) => String(+x.toFixed(p));
const set = l => `{${l.join(', ')}}`;
const txt = (x,y,t,z=16) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${I}">${t}</text>`;
/* a number line from -5 to 5 with one dot */
const line = k => S(230,56,`<path d="M8 24H222" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`+[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => `<path d="M${115+i*20} 17V31" stroke="${I}" stroke-width="3"/>`+(i%5 === 0 ? txt(115+i*20,50,i < 0 ? '−5' : i,14) : '')).join('')+`<circle cx="${115+k*20}" cy="24" r="8" fill="#ff8a3d" stroke="${I}" stroke-width="3"/>`);
/* two crossing lines */
const cross = a => { const r = a*Math.PI/180, X = Math.cos(r)*76, Y = Math.sin(r)*56; return S(190,130,`<path d="M12 65H178M${95-X} ${65+Y}L${95+X} ${65-Y}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`+txt(95+Math.cos(r/2)*46,60-Math.sin(r/2)*22,`${a}°`,15)+txt(95-Math.cos(r/2)*46,72+Math.sin(r/2)*26,'?',20)) };
const rect = (a,b) => S(180,116,`<rect x="34" y="12" width="130" height="72" fill="#8fd3f0" stroke="${I}" stroke-width="4"/>`+txt(99,106,a)+txt(17,54,b));
const grid = (x,y) => S(170,170,Array.from({length:9},(_,i) => `<path d="M${5+i*20} 5V165M5 ${5+i*20}H165" stroke="#d9c3e6" stroke-width="1.5"/>`).join('')+`<path d="M85 5V165M5 85H165" stroke="${I}" stroke-width="4"/>`+txt(159,80,'x',14)+txt(94,16,'y',14)+`<circle cx="${85+x*20}" cy="${85-y*20}" r="7" fill="#e8476f" stroke="${I}" stroke-width="3"/>`);
const bars = v => S(200,140,[0,1,2,3,4,5,6].map(i => `<path d="M34 ${110-i*16}H194" stroke="#d9c3e6" stroke-width="1.5"/><text x="29" y="${115-i*16}" font-size="12" font-weight="800" text-anchor="end" fill="${I}">${i*5}</text>`).join('')+v.map((x,i) => `<rect x="${42+i*39}" y="${110-x*16}" width="26" height="${x*16}" rx="3" fill="${['#ff8a3d','#23a9d8','#e8476f','#58a845'][i]}"/>`+txt(55+i*39,131,'ABCD'[i])).join(''));
const T3 = [['Equilateral','समबाहु'],['Isosceles','समद्विबाहु'],['Scalene','विषमबाहु']];

COURSE[106].maths = [
/* ---- first term ---- */
wk('What is a set? ~ समूह के हो?','A set is a clear collection. Each member is written once. ~ समूह स्पष्ट सङ्कलन हो। हरेक सदस्य एक पटक मात्र लेखिन्छ।','basket',{m:[
 ()=>{const [w,L]=pick([['KATHMANDU',0],['BANANA',0],['POKHARA',0],['LETTER',0],['SCHOOL',0],['MISSISSIPPI',0]]);const a=new Set(w).size;return n([`How many members has the set of letters in ${w}?`,`${w} का अक्षरहरूको समूहमा कति सदस्य हुन्छन्?`],a,[1,2],[[`Write each letter once: ${[...new Set(w)].join(', ')}.`,`हरेक अक्षर एक पटक: ${[...new Set(w)].join(', ')}।`]])},
 ()=>{const a=R(4,9),A=Array.from({length:a-1},(_,i)=>i+1);return c([`Which one is the set of whole numbers from 1 up to ${a-1}?`,`1 देखि ${a-1} सम्मका पूर्ण सङ्ख्याको समूह कुन हो?`],set(A),[set(A.slice(1)),set([0,...A]),set([...A,a])],[[`Start at 1, stop at ${a-1}.`,`1 बाट सुरु गरी ${a-1} मा रोक।`]])}],s:`
Which one is a well-defined set? ~ स्पष्ट परिभाषित समूह कुन हो? | The districts of Nepal ~ नेपालका जिल्ला, Even numbers under 20 ~ 20 भन्दा साना जोर सङ्ख्या, Days of the week ~ हप्ताका बार | Everyone would list the same members. ~ सबैले एउटै सदस्य लेख्छन्।
Which one is not a well-defined set? ~ स्पष्ट नभएको सङ्कलन कुन हो? | Tasty fruits ~ मिठा फलफूल, Tall boys in the class ~ कक्षाका अग्ला केटा, Beautiful flowers ~ राम्रा फूल | People would not agree. ~ सबैको विचार फरक हुन्छ।`,f:`
Which brackets hold the members of a set? ~ समूहका सदस्य कुन कोष्ठकमा लेखिन्छ? || { } | ( ) | [ ]
A set with no members is the... ~ सदस्य नभएको समूहलाई के भनिन्छ? || Empty set ~ खाली समूह | Whole set ~ पूरा समूह | Big set ~ ठुलो समूह`}),
wk('Ways to write a set ~ समूह लेख्ने तरिका','∈ means “is a member of”. ∉ means “is not”. ~ ∈ को अर्थ “सदस्य हो”, ∉ को अर्थ “सदस्य होइन”।','card-index-dividers',{m:[
 ()=>{const k=R(2,6),A=[1,2,3,4,5].map(i=>i*k),x=pick(A),i=R(0,1),y=i?x:x+1;return c([`A = ${set(A)}. Which one is true?`,`A = ${set(A)} भए कुन ठिक हो?`],i?`${x} ∈ A`:`${x+1} ∉ A`,i?[`${x} ∉ A`,`${x+1} ∈ A`]:[`${x+1} ∈ A`,`${x} ∉ A`],[[`Look for the number inside the brackets.`,`कोष्ठकभित्र त्यो सङ्ख्या खोज।`]])},
 ()=>{const [d,A,w]=pick([[['prime numbers under 12','12 भन्दा साना रूढ सङ्ख्या'],[2,3,5,7,11],[[1,2,3,5,7,11],[2,3,5,7,9,11]]],[['odd numbers under 10','10 भन्दा साना बिजोर सङ्ख्या'],[1,3,5,7,9],[[3,5,7,9],[2,4,6,8]]],[['factors of 12','12 का गुणनखण्ड'],[1,2,3,4,6,12],[[2,3,4,6],[12,24,36]]],[['multiples of 5 under 25','25 भन्दा साना 5 का अपवर्त्य'],[5,10,15,20],[[1,5],[5,10,15,20,25]]],[['square numbers under 20','20 भन्दा साना वर्ग सङ्ख्या'],[1,4,9,16],[[2,4,6,8],[1,4,9,16,20]]]]);return R(0,1)?c([`Which one lists the set of ${d[0]}?`,`${d[1]}को समूह कुन हो?`],set(A),w.map(set),[[`Check each member one by one.`,`एक एक सदस्य जाँच।`]]):n([`How many members are in the set of ${d[0]}?`,`${d[1]}को समूहमा कति सदस्य छन्?`],A.length,[1,2],[set(A)])}],f:`
A = {vowels of English}. This way of writing uses... ~ A = {अङ्ग्रेजीका स्वरवर्ण}। यो कुन तरिका हो? || Words ~ वर्णन तरिका | A list ~ सूचीकरण तरिका | A picture ~ चित्र
A = {a, e, i, o, u}. This way of writing uses... ~ A = {a, e, i, o, u}। यो कुन तरिका हो? || A list ~ सूचीकरण तरिका | Words ~ वर्णन तरिका | A graph ~ लेखाचित्र
What does ∈ mean? ~ ∈ चिह्नको अर्थ के हो? || Is a member of ~ सदस्य हो | Is equal to ~ बराबर हो | Is less than ~ सानो हो`}),
wk('Simplification with brackets ~ कोष्ठकसहितको सरल','Work from the inside bracket out: ( ), { }, [ ]. ~ भित्री कोष्ठकबाट सुरु गर: ( ), { }, [ ]।','puzzle-piece',{m:[
 ()=>{const [a,b,d]=[R(2,6),R(2,9),R(1,8)],e=R(2,20),v=e+a*(b+d);return c(`${e} + ${a} × (${b} + ${d}) = ?`,v,[(e+a)*(b+d),e+a*b+d,v+a],[`${b} + ${d} = ${b+d}`,`${a} × ${b+d} = ${a*(b+d)}`,`${e} + ${a*(b+d)} = ${v}`])},
 ()=>{const k=R(2,5),x=R(2,6),b=R(1,5),d=R(b+1,b+6),t=k*x,v=x+3*(d-b);return c(`${t} ÷ ${k} + {3 × (${d} − ${b})} = ?`,v,[x+3*d-b,v+3,v-1,v+1],[`${d} − ${b} = ${d-b}`,`3 × ${d-b} = ${3*(d-b)}`,`${t} ÷ ${k} = ${x}`,`${x} + ${3*(d-b)} = ${v}`])},
 ()=>{const [a,b,m]=[R(4,9),R(1,3),R(2,4)],z=R(1,9),i=m*(a-b),v=60-(i+z);return c(`60 − [${z} + {${m} × (${a} − ${b})}] = ?`,v,[60-z+i,v+m,v+10],[`${a} − ${b} = ${a-b}`,`${m} × ${a-b} = ${i}`,`${z} + ${i} = ${z+i}`,`60 − ${z+i} = ${v}`])}],f:`
Which bracket do we open first? ~ सबैभन्दा पहिले कुन कोष्ठक हटाउने? || ( ) | { } | [ ]
Which is the smallest whole number? ~ सबैभन्दा सानो पूर्ण सङ्ख्या कुन हो? || 0 | 1 | 10`}),
wk('Divisibility tests ~ विभाज्यता परीक्षण','By 3 or 9: add the digits. By 2 or 5: look at the last digit. ~ 3 वा 9: अङ्क जोड। 2 वा 5: अन्तिम अङ्क हेर।','balance-scale',{m:[
 ()=>{const d=pick([2,3,4,5,6,8,9,10,11]),k=()=>R(Math.ceil(100/d),Math.floor(990/d))*d;const a=k(),w=[];while(w.length<2){const x=R(101,989);if(x%d&&!w.includes(x))w.push(x)}const H={2:['The last digit is even.','अन्तिम अङ्क जोर हुन्छ।'],3:['The digits add up to a multiple of 3.','अङ्कको योग 3 ले भाग जान्छ।'],4:['The last two digits divide by 4.','अन्तिम दुई अङ्क 4 ले भाग जान्छ।'],5:['It ends in 0 or 5.','अन्त्यमा 0 वा 5 हुन्छ।'],6:['It divides by both 2 and 3.','2 र 3 दुवैले भाग जान्छ।'],8:['Halve it three times.','तीन पटक आधा गर।'],9:['The digits add up to a multiple of 9.','अङ्कको योग 9 ले भाग जान्छ।'],10:['It ends in 0.','अन्त्यमा 0 हुन्छ।'],11:['First digit minus middle plus last is 0 or 11.','पहिलो − बिचको + अन्तिम = 0 वा 11।']}[d];return c([`Which number divides exactly by ${d}?`,`${d} ले निःशेष भाग जाने सङ्ख्या कुन हो?`],a,w,[H,`${a} ÷ ${d} = ${a/d}`])},
 ()=>{const a=R(1,9),b=R(0,9),s=a+b,x=(9-s%9)%9;return c([`Which digit makes ${a}${b}? divide by 9? The ? is the last digit.`,`${a}${b}? लाई 9 ले भाग जान ? मा कुन अङ्क राख्ने?`],x,[x===0?3:x-1,x===8?5:x+1,4],[`${a} + ${b} + ${x} = ${s+x}`])}]}),
wk('Prime factors ~ रूढ खण्डीकरण','Keep dividing by primes until you reach 1. ~ 1 नआउन्जेल रूढ सङ्ख्याले भाग गर।','deciduous-tree',{m:[
 ()=>{const x=pick([36,48,54,60,72,84,90,96,100,108,120,126,144,150,180]),p=split(x),a=p.join(' × ');return c([`Which one is the prime factorisation of ${x}?`,`${x} को रूढ खण्डीकरण कुन हो?`],a,[p.slice(0,-1).join(' × '),[4,...p.slice(2)].join(' × ')===a?`2 × ${x/2}`:`${p[0]*p[1]} × ${x/p[0]/p[1]}`,`1 × ${x}`],[`${a} = ${x}`])},
 ()=>{const x=pick([12,18,20,24,28,30,32,36,40,42]),F=factors(x);return n([`How many factors does ${x} have?`,`${x} का कति ओटा गुणनखण्ड छन्?`],F.length,[1,2],[F.join(', ')])},
 ()=>{const a=R(6,15),k=R(3,9);return c([`Which one is a multiple of ${a}?`,`${a} को अपवर्त्य कुन हो?`],a*k,[a*k+1,a*k-2,a*k+3],[`${a} × ${k} = ${a*k}`])}]}),
wk('Squares and square roots ~ वर्ग र वर्गमूल','5² = 5 × 5 = 25, so √25 = 5. ~ 5² = 5 × 5 = 25, त्यसैले √25 = 5।','input-numbers',{m:[
 ()=>{const a=R(6,25);return c(`${a}² = ?`,a*a,[a*2,a*a+a,a*a-a],[`${a} × ${a} = ${a*a}`])},
 ()=>{const a=R(5,25);return n(`√${a*a} = ?`,a,[1,2],[`${a} × ${a} = ${a*a}`])},
 ()=>{const a=R(4,12);return c(['Which one is a perfect square?','पूर्ण वर्ग सङ्ख्या कुन हो?'],a*a,[a*a+1,a*a-1,a*a+2],[`${a} × ${a} = ${a*a}`])},
 ()=>{const a=R(7,20);return n([`${a*a} children stand in equal rows, with as many rows as children in a row. How many rows?`,`${a*a} जना बराबर लाइनमा छन्। जति लाइन, त्यति नै जना। लाइन कति?`],a,[1,2],[`√${a*a} = ${a}`],'school')}]}),
wk('Highest common factor ~ महत्तम समापवर्तक','The biggest number that divides both. ~ दुवैलाई भाग जाने सबैभन्दा ठुलो सङ्ख्या।','key',{m:[
 ()=>{const g=R(2,12),[a,b]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[4,7]]);return n([`What is the HCF of ${g*a} and ${g*b}?`,`${g*a} र ${g*b} को म.स. कति हो?`],g,[1,2],[`${g*a} = ${g} × ${a}`,`${g*b} = ${g} × ${b}`])},
 ()=>{const g=R(3,12),[a,b]=pick([[2,3],[3,4],[2,5],[3,5]]);return n([`Two ropes are ${g*a} m and ${g*b} m. Cut both into equal longest pieces. How long is each?`,`${g*a} मि. र ${g*b} मि. का दुई डोरी बराबर र सबैभन्दा लामा टुक्रा पार्दा एउटा कति मिटर?`],g,[1,2],[['Find the HCF.','म.स. निकाल।'],`${g*a} = ${g} × ${a}, ${g*b} = ${g} × ${b}`])},
 ()=>{const [a,b]=pick([[8,9],[5,7],[9,10],[7,12],[11,15],[14,15]]);return n([`What is the HCF of ${a} and ${b}?`,`${a} र ${b} को म.स. कति हो?`],1,[1,2],[['They share only 1.','यिनको साझा गुणनखण्ड 1 मात्र हो।']])}]}),
wk('Lowest common multiple ~ लघुत्तम समापवर्त्य','The smallest number that both divide into. ~ दुवैले भाग जाने सबैभन्दा सानो सङ्ख्या।','stopwatch',{m:[
 ()=>{const [a,b]=pick([[4,6],[6,8],[6,9],[8,12],[9,12],[10,15],[12,18],[5,7],[8,10],[12,16],[15,20],[14,21]]),l=lcm(a,b);return c([`What is the LCM of ${a} and ${b}?`,`${a} र ${b} को ल.स. कति हो?`],l,[gcd(a,b),a*b===l?l*2:a*b,l+a],[`${a} × ${l/a} = ${l}`,`${b} × ${l/b} = ${l}`])},
 ()=>{const [a,b]=pick([[10,15],[12,18],[20,30],[8,12],[15,25],[6,10]]),l=lcm(a,b);return c([`Two bells ring every ${a} and ${b} minutes. They ring together now. After how many minutes again?`,`दुई घण्टी ${a} र ${b} मिनेटमा बज्छन्। अहिले सँगै बजे। फेरि कति मिनेटमा सँगै बज्छन्?`],l,[a+b,l*2,l+a],[['Find the LCM.','ल.स. निकाल।'],`${l} = ${a} × ${l/a} = ${b} × ${l/b}`],'bell')},
 ()=>{const [a,b]=pick([[4,6],[6,9],[8,12],[10,15],[6,8]]),h=gcd(a,b),l=lcm(a,b);return n([`The HCF of ${a} and ${b} is ${h}. What is HCF × LCM?`,`${a} र ${b} को म.स. ${h} छ। म.स. × ल.स. कति हुन्छ?`],a*b,[a,b],[[`It equals ${a} × ${b}.`,`यो ${a} × ${b} सँग बराबर हुन्छ।`]])}]}),
wk('Integers on a line ~ पूर्णाङ्क र सङ्ख्या रेखा','Further left means smaller: −5 is less than −2. ~ बायाँ जति सानो: −5 भन्दा −2 ठुलो।',()=>line(-2),{m:[
 ()=>{let k=R(-5,4);if(k>=0)k++;return c(['Which integer does the dot show?','थोप्लोले कुन पूर्णाङ्क देखाउँछ?'],neg(k),[neg(-k),neg(k>0?k-1:k+1),neg(k-2)],[['Left of 0 is negative.','0 को बायाँ ऋणात्मक हुन्छ।']],line(k))},
 ()=>{const L=few(3,-12,8),b=R(0,1),a=b?Math.max(...L):Math.min(...L);return c(b?['Which integer is the greatest?','सबैभन्दा ठुलो पूर्णाङ्क कुन हो?']:['Which integer is the least?','सबैभन्दा सानो पूर्णाङ्क कुन हो?'],neg(a),L.filter(x=>x!==a).map(neg),[[`From small to big: ${[...L].sort((x,y)=>x-y).map(neg).join(', ')}.`,`सानोदेखि ठुलो: ${[...L].sort((x,y)=>x-y).map(neg).join(', ')}।`]])},
 ()=>{const k=R(2,20);return c([`What is the opposite of ${neg(-k)}?`,`${neg(-k)} को विपरीत पूर्णाङ्क कुन हो?`],k,[neg(-k),0,k+1],[['The opposite is as far on the other side of 0.','विपरीत सङ्ख्या 0 को अर्कोपट्टि उत्तिकै टाढा हुन्छ।']])}],f:`
Jumla is 4 degrees below zero. Write it. ~ जुम्लाको तापक्रम शून्यभन्दा 4 डिग्री कम छ। कसरी लेख्ने? |thermometer| −4°C | 4°C | 0°C
Rs. 50 profit is +50. What is Rs. 50 loss? ~ रु. 50 नाफा +50 भए रु. 50 घाटा कति हो? || −50 | +50 | 0
Which one is neither positive nor negative? ~ धनात्मक पनि ऋणात्मक पनि नभएको कुन हो? || 0 | 1 | −1`}),
wk('Adding and taking away integers ~ पूर्णाङ्कको जोड र घटाउ','Same signs: add. Different signs: take away, keep the bigger one’s sign. ~ चिह्न उस्तै भए जोड। फरक भए घटाएर ठुलोको चिह्न राख।',()=>line(3),{m:[
 ()=>{let a=R(-12,12),b=R(-12,12);if(!a)a=3;if(!b)b=-4;return c(`${par(a)} + ${par(b)} = ?`,neg(a+b),[neg(a-b),neg(-a-b),neg(a+b+1),neg(a+b-2)],[a*b>0?['Same signs: add.','चिह्न उस्तै: जोड।']:['Different signs: take away.','चिह्न फरक: घटाऊ।'],`${par(a)} + ${par(b)} = ${neg(a+b)}`])},
 ()=>{let a=R(-10,10),b=-R(1,10);if(!a)a=5;return c(`${par(a)} − ${par(b)} = ?`,neg(a-b),[neg(a+b),neg(b-a),neg(a-b+1),neg(a-b-2)],[['Taking away a negative is adding.','ऋणात्मक घटाउनु भनेको जोड्नु हो।'],`${par(a)} + ${-b} = ${neg(a-b)}`])},
 ()=>{const a=R(1,8),u=R(3,15);return c([`It is −${a}°C at night. It gets ${u} degrees warmer. What is it now?`,`राति −${a}°C थियो। ${u} डिग्री बढ्यो। अब कति भयो?`],`${neg(u-a)}°C`,[`${u+a}°C`,`${neg(-a-u)}°C`,`${neg(u-a+2)}°C`],[`−${a} + ${u} = ${neg(u-a)}`],'thermometer')}]}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Equivalent and like fractions ~ समतुल्य र समान हर भएका भिन्न','Multiply top and bottom by the same number. ~ अंश र हर दुवैलाई एउटै सङ्ख्याले गुणन गर।',()=>pie(2,3),{m:[
 ()=>{const d=R(3,9),a=R(1,d-1),k=R(2,7);return n([`${a}/${d} = ?/${d*k}. What is the missing number?`,`${a}/${d} = ?/${d*k}। छुटेको सङ्ख्या कति हो?`],a*k,[1,k],[`${d} × ${k} = ${d*k}`,`${a} × ${k} = ${a*k}`])},
 ()=>{const [b,d]=pick([[2,3],[3,4],[4,6],[2,5],[3,5],[6,8],[4,5]]),l=lcm(b,d);return n([`What is the smallest like bottom for 1/${b} and 1/${d}?`,`1/${b} र 1/${d} का लागि सबैभन्दा सानो समान हर कति हो?`],l,[b,d],[[`It is the LCM of ${b} and ${d}.`,`यो ${b} र ${d} को ल.स. हो।`]])},
 ()=>{const [[a,b],[d,e]]=pick([[[2,3],[3,5]],[[3,4],[2,3]],[[5,6],[3,4]],[[1,2],[2,5]],[[4,5],[3,4]],[[3,8],[1,4]]]),l=lcm(b,e);return c(['Which fraction is bigger?','कुन भिन्न ठुलो हो?'],`${a}/${b}`,[`${d}/${e}`,['They are equal','दुवै बराबर']],[`${a}/${b} = ${a*l/b}/${l}`,`${d}/${e} = ${d*l/e}/${l}`])}]}),
wk('Unlike fractions: add and take away ~ असमान हर भएका भिन्नको जोड र घटाउ','First make the bottoms the same. ~ पहिले हर बराबर बनाऊ।',()=>pie(3,4),{m:[
 ()=>{const [b,d]=pick([[2,3],[3,4],[2,5],[4,6],[3,6],[2,8],[3,5],[4,5]]),a=R(1,b-1),e=R(1,d-1),l=lcm(b,d),t=a*l/b+e*l/d;return c(`${a}/${b} + ${e}/${d} = ?`,fr(t,l),[`${a+e}/${b+d}`,fr(t+1,l),`${a+e}/${l}`,fr(t+2,l)],[`${a}/${b} = ${a*l/b}/${l}`,`${e}/${d} = ${e*l/d}/${l}`,`${t}/${l}${gcd(t,l)>1?' = '+fr(t,l):''}`])},
 ()=>{let a,b,e,d,l,t;do{[b,d]=shuf(pick([[2,3],[3,4],[2,5],[4,6],[3,5],[4,8],[5,6]]));a=R(1,b-1);e=R(1,d-1);l=lcm(b,d);t=a*l/b-e*l/d}while(t<=0);return c(`${a}/${b} − ${e}/${d} = ?`,fr(t,l),[fr(t+1,l),`${Math.abs(a-e)||1}/${b+d}`,fr(t+2,l)],[`${a}/${b} = ${a*l/b}/${l}`,`${e}/${d} = ${e*l/d}/${l}`,`${t}/${l}${gcd(t,l)>1?' = '+fr(t,l):''}`])},
 ()=>{const [b,d]=pick([[2,3],[3,4],[4,5],[3,5],[2,5]]),l=b*d,t=l/b+l/d;return c([`You read 1/${b} of a book on Sunday and 1/${d} on Monday. How much in all?`,`किताबको 1/${b} आइतबार र 1/${d} सोमबार पढ्यौ। जम्मा कति भाग?`],fr(t,l),[`2/${b+d}`,`1/${l}`,fr(t+1,l)],[`${l/b}/${l} + ${l/d}/${l} = ${t}/${l}`],'open-book')}]}),
wk('Multiplying fractions ~ भिन्नको गुणन','Top × top, bottom × bottom. Then make it simple. ~ अंश × अंश, हर × हर। अनि सरल गर।',()=>pie(1,2),{m:[
 ()=>{const b=R(2,7),d=R(2,7),a=R(1,b-1),e=R(1,d-1);return c(`${a}/${b} × ${e}/${d} = ?`,fr(a*e,b*d),[fr(a+e,b+d),fr(a*e+1,b*d),fr(a*e,b+d),fr(a*e+2,b*d)],[`${a} × ${e} = ${a*e}`,`${b} × ${d} = ${b*d}`,`${a*e}/${b*d}${gcd(a*e,b*d)>1?' = '+fr(a*e,b*d):''}`])},
 ()=>{const b=R(3,9),a=R(1,b-1),k=R(2,8);return c(`${a}/${b} × ${k} = ?`,fr(a*k,b),[fr(a,b*k),fr(a*k+1,b),fr(a*k+2,b)],[`${a} × ${k} = ${a*k}`,`${a*k}/${b}${gcd(a*k,b)>1?' = '+fr(a*k,b):''}`])},
 ()=>{const [a,b]=pick([[1,2],[1,3],[2,3],[3,4]]),[e,d]=pick([[1,2],[1,4],[3,5],[2,5]]);return c([`${a}/${b} of a field is planted. ${e}/${d} of that is maize. What part of the field is maize?`,`खेतको ${a}/${b} मा बाली छ। त्यसको ${e}/${d} मकै हो। खेतको कति भाग मकै?`],fr(a*e,b*d),[fr(a+e,b+d),fr(a*e+1,b*d),fr(a*e+2,b*d)],[`${a}/${b} × ${e}/${d} = ${fr(a*e,b*d)}`],'ear-of-corn')}]}),
wk('Dividing fractions ~ भिन्नको भाग','Turn the second one upside down and multiply. ~ दोस्रो भिन्न उल्टाएर गुणन गर।',()=>pie(3,4),{m:[
 ()=>{const b=R(2,7),d=R(2,7),a=R(1,b-1),e=R(1,d-1);return c(`${a}/${b} ÷ ${e}/${d} = ?`,fr(a*d,b*e),[fr(a*e,b*d),fr(a*d+1,b*e),fr(a*d+2,b*e),fr(b*e,a*d)],[`${a}/${b} × ${d}/${e}`,`= ${fr(a*d,b*e)}`])},
 ()=>{const b=R(3,9),a=R(1,b-1),k=R(2,6);return c(`${a}/${b} ÷ ${k} = ?`,fr(a,b*k),[fr(a*k,b),fr(a+1,b*k),fr(a+2,b*k)],[`${a}/${b} × 1/${k}`,`= ${fr(a,b*k)}`])},
 ()=>{const d=pick([2,3,4,5]),k=R(2,9);return n([`How many 1/${d} litre cups fill from ${k} litres?`,`${k} लिटरबाट 1/${d} लिटरका कति कप भरिन्छन्?`],k*d,[1,d],[`${k} ÷ 1/${d} = ${k} × ${d} = ${k*d}`],'glass-of-milk')},
 ()=>{const b=R(3,9),a=R(1,b-1);return c([`What is the reciprocal of ${a}/${b}?`,`${a}/${b} को व्युत्क्रम कुन हो?`],a===1?`${b}`:`${b}/${a}`,[`${a}/${b}`,`${a+1}/${b}`,`${b+1}/${a+1}`],[['Swap top and bottom.','अंश र हर साट।']])}]}),
wk('Multiplying decimals ~ दशमलवको गुणन','Multiply without points. Then count the decimal places. ~ दशमलव नहेरी गुणन गर। अनि दशमलवका स्थान गन।','multiply',{m:[
 ()=>{const a=R(11,99),b=R(2,9);return c(`${dec(a/10,1)} × ${b} = ?`,dec(a*b/10,1),[dec(a*b,0),dec(a*b/100,2),dec(a*b/10+1,1)],[`${a} × ${b} = ${a*b}`,['One decimal place.','दशमलवपछि एक स्थान।']])},
 ()=>{const a=R(11,49),b=R(2,9);return c(`${dec(a/10,1)} × ${dec(b/10,1)} = ?`,dec(a*b/100,2),[dec(a*b/10,1),dec(a*b/1000,3),dec(a*b,0)],[`${a} × ${b} = ${a*b}`,['Two decimal places in all.','जम्मा दुई दशमलव स्थान।']])},
 ()=>{const a=R(101,999),k=pick([10,100]);return c(`${dec(a/100,2)} × ${k} = ?`,dec(a*k/100,2),[dec(a*k/1000,3),dec(a*k/10,1),dec(a/1000,3)],[[`The point moves ${k===10?1:2} place${k===10?'':'s'} right.`,`दशमलव ${k===10?1:2} स्थान दायाँ सर्छ।`]])},
 ()=>{const p=R(21,95),k=R(2,8);return c([`Cloth costs Rs. ${p}.50 a metre. What do ${k} metres cost?`,`कपडा मिटरको रु. ${p}.50 पर्छ। ${k} मिटरको कति?`],rs((p*k+k/2).toFixed(2)),[rs((p*k).toFixed(2)),rs((p*k+k/2+10).toFixed(2)),rs((p*k+k).toFixed(2))],[`${p}.50 × ${k} = ${(p*k+k/2).toFixed(2)}`],'thread')}]}),
wk('Dividing decimals ~ दशमलवको भाग','Make the divisor a whole number first. ~ पहिले भाजकलाई पूर्ण सङ्ख्या बनाऊ।','divide',{m:[
 ()=>{const k=R(2,9),a=R(11,89);return c(`${dec(a*k/10,1)} ÷ ${k} = ?`,dec(a/10,1),[dec(a,0),dec(a/100,2),dec(a/10+1,1)],[`${a*k} ÷ ${k} = ${a}`,['Put the point back in line.','दशमलव त्यही सिधामा राख।']])},
 ()=>{const k=R(2,9),a=R(3,29);return c(`${dec(a*k/10,1)} ÷ ${dec(k/10,1)} = ?`,a,[dec(a/10,1),a*10,a+1],[['Multiply both by 10.','दुवैलाई 10 ले गुणन गर।'],`${a*k} ÷ ${k} = ${a}`])},
 ()=>{const a=R(101,999),k=pick([10,100]);return c(`${dec(a/10,1)} ÷ ${k} = ?`,dec(a/10/k,3),[dec(a*k/10,1),dec(a/k,2),dec(a/100/k,4)],[[`The point moves ${k===10?1:2} place${k===10?'':'s'} left.`,`दशमलव ${k===10?1:2} स्थान बायाँ सर्छ।`]])},
 ()=>{const k=R(2,6),a=R(11,45);return c([`A ${dec(a*k/10,1)} m ribbon is cut into ${k} equal parts. How long is each?`,`${dec(a*k/10,1)} मि. को फिता ${k} बराबर भाग पार्दा एउटा कति मिटर?`],dec(a/10,1),[dec(a,0),dec(a/10+0.5,1),dec(a/100,2)],[`${dec(a*k/10,1)} ÷ ${k} = ${dec(a/10,1)}`],'ribbon')}]}),
wk('Rounding decimals ~ दशमलवलाई शून्यान्त पार्ने','Look one digit further: 5 or more goes up. ~ एक स्थान पछाडि हेर: 5 वा बढी भए बढाऊ।','bullseye',{m:[
 ()=>{const a=R(1001,9989),p=R(0,1),d=p?2:1,x=a/1000,v=+(Math.round(a/(p?10:100))/(p?100:10)).toFixed(d);return c([`Round ${x.toFixed(3)} to ${d} decimal place${p?'s':''}.`,`${x.toFixed(3)} लाई दशमलवको ${d} स्थानसम्म शून्यान्त पार।`],v.toFixed(d),[(v+(p?0.01:0.1)).toFixed(d),(v-(p?0.01:0.1)).toFixed(d)],[[`Look at digit ${d+1} after the point.`,`दशमलवपछिको ${d+1} औँ अङ्क हेर।`]])},
 ()=>{const a=R(101,989),v=Math.round(a/10);return c([`Round ${(a/10).toFixed(1)} to the nearest whole number.`,`${(a/10).toFixed(1)} लाई नजिकको पूर्ण सङ्ख्यामा लैजाऊ।`],v,[v+1,v-1],[[`Look at the first digit after the point: ${a%10}.`,`दशमलवपछिको पहिलो अङ्क हेर: ${a%10}।`]])}]}),
wk('Percentage problems ~ प्रतिशतका समस्या','Percent means out of 100. ~ प्रतिशत भनेको 100 मा कति।','hundred-points',{m:[
 ()=>{const p=R(1,19)*5,t=pick([20,40,60,80,100,200,300,400]);return n([`What is ${p}% of ${t}?`,`${t} को ${p}% कति हुन्छ?`],p*t/100,[t/20,t/10],[`${p}/100 × ${t} = ${p*t/100}`])},
 ()=>{const t=pick([20,25,40,50]),a=pick(Array.from({length:t-2},(_,i)=>i+1).filter(x=>x*100%t===0)),p=a*100/t;return c([`${a} out of ${t} children walk to school. What percent is that?`,`${t} जनामा ${a} जना हिँडेर विद्यालय जान्छन्। कति प्रतिशत?`],pct(p),[pct(a),pct(p+10),pct(p+5)],[`${a}/${t} × 100 = ${p}`],'footprints')},
 ()=>{const p=pick([10,20,25,50]),t=R(2,20)*(p===25?20:10);return n([`${p}% of a number is ${p*t/100}. What is the number?`,`कुनै सङ्ख्याको ${p}% बराबर ${p*t/100} छ। त्यो सङ्ख्या कति हो?`],t,[10,20],[[`1% is ${p*t/100} ÷ ${p}. Then × 100.`,`1% भनेको ${p*t/100} ÷ ${p}। अनि × 100।`],`= ${t}`])},
 ()=>{const p=pick([10,20,25,30]),t=R(2,20)*20;return n([`A Rs. ${t} bag is ${p}% off. What do you pay?`,`रु. ${t} को झोलामा ${p}% छुट छ। कति तिर्ने?`],t-p*t/100,[10,5],[`${p}% × ${t} = ${p*t/100}`,`${t} − ${p*t/100} = ${t-p*t/100}`],'backpack',rs)}]}),
wk('Profit and loss ~ नाफा र नोक्सान','Profit = SP − CP. Loss = CP − SP. ~ नाफा = विक्रय मूल्य − क्रय मूल्य। नोक्सान = क्रय − विक्रय।','money-bag',{m:[
 ()=>{const a=R(5,60)*10,d=R(1,Math.min(20,a/10-1))*10,p=R(0,1),s=p?a+d:a-d;return c([`Bought for Rs. ${a}, sold for Rs. ${s}. What happened?`,`रु. ${a} मा किनेर रु. ${s} मा बेच्दा के भयो?`],p?[`Profit Rs. ${d}`,`नाफा रु. ${d}`]:[`Loss Rs. ${d}`,`नोक्सान रु. ${d}`],[p?[`Loss Rs. ${d}`,`नोक्सान रु. ${d}`]:[`Profit Rs. ${d}`,`नाफा रु. ${d}`],[`Profit Rs. ${d+10}`,`नाफा रु. ${d+10}`]],[p?`${s} − ${a} = ${d}`:`${a} − ${s} = ${d}`])},
 ()=>{const a=R(5,60)*10,d=R(1,20)*5;return n([`A shop buys a cap for Rs. ${a} and wants Rs. ${d} profit. What is the selling price?`,`रु. ${a} मा किनेको टोपीमा रु. ${d} नाफा लिन कतिमा बेच्ने?`],a+d,[5,10],[`${a} + ${d} = ${a+d}`],'billed-cap',rs)},
 ()=>{const k=R(5,12),p=R(4,12),s=p+R(1,5);return n([`You buy ${k} pens at Rs. ${p} and sell each at Rs. ${s}. What is the profit?`,`रु. ${p} का ${k} कलम किनेर रु. ${s} का दरले बेच्दा नाफा कति?`],k*(s-p),[k,5],[`${s} − ${p} = ${s-p}`,`${s-p} × ${k} = ${k*(s-p)}`],'pen',rs)},
 ()=>{const a=pick([100,200,400,500]),p=pick([5,10,20,25]);return c([`Bought for Rs. ${a}, profit Rs. ${a*p/100}. What is the profit percent?`,`क्रय मूल्य रु. ${a}, नाफा रु. ${a*p/100}। नाफा प्रतिशत कति?`],pct(p),[pct(p+5),pct(p*2),pct(p+15)],[`${a*p/100}/${a} × 100 = ${p}`])}]}),
wk('Unitary method ~ एकात्मक नियम','Find the cost of one first. ~ पहिले एउटाको मूल्य निकाल।','shopping-bags',{m:[
 ()=>{const p=R(6,45),k=R(3,9);let m=R(2,12);if(m===k)m++;return n([`${k} notebooks cost Rs. ${k*p}. What do ${m} cost?`,`${k} कापीको रु. ${k*p} पर्छ। ${m} कापीको कति?`],m*p,[p,10],[`${k*p} ÷ ${k} = ${p}`,`${p} × ${m} = ${m*p}`],'notebook',rs)},
 ()=>{const [w,d]=pick([[4,6],[3,8],[6,10],[5,12],[8,9],[6,8]]),t=w*d,m=pick(factors(t).filter(x=>x>1&&x<=12&&x!==w));return n([`${w} workers finish in ${d} days. How many days do ${m} workers take?`,`${w} जनाले ${d} दिनमा काम सक्छन्। ${m} जनाले कति दिनमा सक्छन्?`],t/m,[1,2],[[`One worker: ${w} × ${d} = ${t} days.`,`एक जनालाई: ${w} × ${d} = ${t} दिन।`],`${t} ÷ ${m} = ${t/m}`],'hammer')},
 ()=>{const s=R(3,9)*10,h=R(2,4),m=R(5,7);return n([`A bus goes ${s*h} km in ${h} hours. How far in ${m} hours?`,`बस ${h} घण्टामा ${s*h} किमी गुड्छ। ${m} घण्टामा कति?`],s*m,[s,10],[`${s*h} ÷ ${h} = ${s}`,`${s} × ${m} = ${s*m}`],'bus',x=>[`${x} km`,`${x} किमी`])}]}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Length, perimeter and area ~ लम्बाइ, परिमिति र क्षेत्रफल','1 foot = 12 inches. 1 inch = 2.54 cm. ~ 1 फिट = 12 इन्च। 1 इन्च = 2.54 सेमी।',()=>rect('8 cm','5'),{m:[
 ()=>{const k=R(2,12);return R(0,1)?n([`${k} feet = how many inches?`,`${k} फिट = कति इन्च?`],k*12,[12,2],[`${k} × 12 = ${k*12}`]):n([`${k*12} inches = how many feet?`,`${k*12} इन्च = कति फिट?`],k,[1,2],[`${k*12} ÷ 12 = ${k}`])},
 ()=>{const k=pick([2,5,10,20]);return c([`${k} inches = how many cm?`,`${k} इन्च = कति सेमी?`],dec(k*2.54,2),[dec(k*2.54+k,2),dec(k*2,0),dec(k*12,0)],[`${k} × 2.54 = ${dec(k*2.54,2)}`])},
 ()=>{const [b,a]=few(2,4,20).sort((x,y)=>x-y),p=R(0,1);return p?n(['What is the perimeter?','परिमिति कति हो?'],2*(a+b),[2,4],[`2 × (${a} + ${b}) = ${2*(a+b)}`],rect(a+' cm',b),x=>[`${x} cm`,`${x} सेमी`]):n(['What is the area?','क्षेत्रफल कति हो?'],a*b,[a,b],[`${a} × ${b} = ${a*b}`],rect(a+' cm',b),x=>`${x} cm²`)},
 ()=>{const b=R(3,12),a=b+R(2,9);return n([`A rectangle has area ${a*b} cm² and length ${a} cm. What is its breadth?`,`आयतको क्षेत्रफल ${a*b} cm² र लम्बाइ ${a} सेमी छ। चौडाइ कति?`],b,[1,2],[`${a*b} ÷ ${a} = ${b}`],null,x=>[`${x} cm`,`${x} सेमी`])},
 ()=>{const s=R(5,20);return n([`The perimeter of a square is ${4*s} m. How long is one side?`,`वर्गको परिमिति ${4*s} मिटर छ। एक भुजा कति?`],s,[1,2],[`${4*s} ÷ 4 = ${s}`],null,x=>[`${x} m`,`${x} मि.`])}]}),
wk('Solids and volume ~ ठोस वस्तु र आयतन','Cuboid: l × b × h. Cube: side × side × side. ~ षड्मुखा: ल × चौ × उ। घन: भुजा × भुजा × भुजा।','package',{m:[
 ()=>{const [a,b,d]=[R(3,12),R(2,9),R(2,8)];return n([`A box is ${a} cm by ${b} cm by ${d} cm. What is its volume?`,`${a} सेमी, ${b} सेमी र ${d} सेमी को बाकसको आयतन कति?`],a*b*d,[a,b*d],[`${a} × ${b} × ${d} = ${a*b*d}`],'package',x=>`${x} cm³`)},
 ()=>{const s=R(2,9);return c([`What is the volume of a cube with ${s} cm sides?`,`${s} सेमी भुजा भएको घनको आयतन कति?`],`${s**3} cm³`,[`${s*3} cm³`,`${s*s} cm³`,`${s**3+s} cm³`],[`${s} × ${s} × ${s} = ${s**3}`],'game-die')},
 ()=>{const [a,b,d]=[R(3,10),R(2,6),R(2,6)];return n([`Volume ${a*b*d} cm³, length ${a} cm, breadth ${b} cm. What is the height?`,`आयतन ${a*b*d} cm³, लम्बाइ ${a} सेमी, चौडाइ ${b} सेमी। उचाइ कति?`],d,[1,2],[`${a} × ${b} = ${a*b}`,`${a*b*d} ÷ ${a*b} = ${d}`],null,x=>[`${x} cm`,`${x} सेमी`])}],f:`
How many faces has a cuboid? ~ षड्मुखाका कति ओटा सतह हुन्छन्? |package| 6 | 8 | 12
How many edges has a cube? ~ घनका कति ओटा किनारा हुन्छन्? |game-die| 12 | 8 | 6
How many vertices has a cuboid? ~ षड्मुखाका कति ओटा शीर्षबिन्दु हुन्छन्? |package| 8 | 6 | 12
What shape is each face of a cube? ~ घनको हरेक सतह कस्तो हुन्छ? |game-die| Square ~ वर्ग | Circle ~ वृत्त | Triangle ~ त्रिभुज`}),
wk('Indices ~ घाताङ्क','2³ = 2 × 2 × 2. The base is 2, the index is 3. ~ 2³ = 2 × 2 × 2। आधार 2, घाताङ्क 3।','rocket',{m:[
 ()=>{const [b,e]=pick([[2,3],[2,4],[2,5],[2,6],[3,3],[3,4],[4,3],[5,3],[10,3],[10,4],[6,3]]),u='⁰¹²³⁴⁵⁶'[e];return c(`${b}${u} = ?`,b**e,[b*e,b**(e-1),b**e+b],[`${Array(e).fill(b).join(' × ')} = ${b**e}`])},
 ()=>{const b=R(2,9),e=R(3,6),U=x=>`${b}${'⁰¹²³⁴⁵⁶⁷'[x]}`;return c([`Which one is the same as ${Array(e).fill(b).join(' × ')}?`,`${Array(e).fill(b).join(' × ')} बराबर कुन हो?`],U(e),[U(e-1),`${e}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[b]}`,`${b} × ${e}`],[[`${b} is there ${e} times.`,`${b} जम्मा ${e} पटक छ।`]])},
 ()=>{const e=R(2,5),x=pick(['x','a','y']),U=k=>x+'⁰¹²³⁴⁵⁶'[k];return c([`Which one is ${Array(e).fill(x).join(' × ')}?`,`${Array(e).fill(x).join(' × ')} बराबर कुन हो?`],U(e),[`${e}${x}`,U(e+1),`${x} + ${e}`],[[`${x} is multiplied ${e} times.`,`${x} लाई ${e} पटक गुणन गरिएको छ।`]])},
 ()=>{const b=R(3,12),e=R(2,5),p=R(0,1);return c(p?[`In ${b}${'⁰¹²³⁴⁵'[e]}, which number is the base?`,`${b}${'⁰¹²³⁴⁵'[e]} मा आधार कुन हो?`]:[`In ${b}${'⁰¹²³⁴⁵'[e]}, which number is the index?`,`${b}${'⁰¹²³⁴⁵'[e]} मा घाताङ्क कुन हो?`],p?b:e,[p?e:b,b*e,b+e],[['The big one below is the base. The small one above is the index.','तलको ठुलो अङ्क आधार, माथिको सानो अङ्क घाताङ्क हो।']])}]}),
wk('Algebra: add and take away ~ बीजीय अभिव्यञ्जक: जोड र घटाउ','Only like terms join: 3x + 2x = 5x. ~ सजातीय पद मात्र जोडिन्छन्: 3x + 2x = 5x।','puzzle-piece',{m:[
 ()=>{const x=pick(['x','a','p']),[a,b,d]=[R(3,9),R(2,9),R(1,4)];return c([`${a}${x} + ${b}${x} − ${d}${x} = ?`,`${a}${x} + ${b}${x} − ${d}${x} = ?`],`${a+b-d}${x}`,[`${a+b+d}${x}`,`${a+b-d}${x}³`,`${a+b-d+1}${x}`],[`${a} + ${b} − ${d} = ${a+b-d}`])},
 ()=>{const [a,b,d,e]=[R(2,7),R(2,7),R(2,7),R(2,7)];return c(`(${a}x + ${b}y) + (${d}x + ${e}y) = ?`,`${a+d}x + ${b+e}y`,[`${a+b}x + ${d+e}y`,`${a+b+d+e}xy`,`${a+d}x + ${b+e+1}y`],[`${a}x + ${d}x = ${a+d}x`,`${b}y + ${e}y = ${b+e}y`])},
 ()=>{const [d,e]=[R(1,5),R(1,5)],a=d+R(2,6),b=e+R(2,6);return c(`(${a}x + ${b}) − (${d}x + ${e}) = ?`,`${a-d}x + ${b-e}`,[`${a-d}x + ${b+e}`,`${a+d}x + ${b+e}`,`${a-d+b-e}x`],[`${a}x − ${d}x = ${a-d}x`,`${b} − ${e} = ${b-e}`])},
 ()=>{const [a,b,x]=[R(2,9),R(1,9),R(2,9)];return n([`If x = ${x}, what is ${a}x + ${b}?`,`x = ${x} भए ${a}x + ${b} कति हुन्छ?`],a*x+b,[1,a],[`${a} × ${x} + ${b} = ${a*x+b}`])}],f:`
How many terms has 4x + 3y − 7? ~ 4x + 3y − 7 मा कति पद छन्? || 3 | 2 | 1
An expression with two terms is a... ~ दुई पद भएको अभिव्यञ्जक के हो? || Binomial ~ द्विपदीय | Monomial ~ एकपदीय | Trinomial ~ त्रिपदीय`}),
wk('Algebra: multiply and divide ~ बीजीय अभिव्यञ्जक: गुणन र भाग','Multiply numbers, then letters: 2x × 3x = 6x². ~ पहिले अङ्क, अनि अक्षर: 2x × 3x = 6x²।','multiply',{m:[
 ()=>{const [a,b]=[R(2,9),R(2,9)];return c(`${a}x × ${b}x = ?`,`${a*b}x²`,[`${a*b}x`,`${a+b}x²`,`${a+b}x`,`${a*b+2}x²`],[`${a} × ${b} = ${a*b}`,'x × x = x²'])},
 ()=>{const [a,b]=[R(2,9),R(2,9)];return c(`${a}x × ${b}y = ?`,`${a*b}xy`,[`${a+b}xy`,`${a*b}x²`,`${a*b+1}xy`],[`${a} × ${b} = ${a*b}`,'x × y = xy'])},
 ()=>{const [a,b,d]=[R(2,6),R(2,6),R(1,9)];return c(`${a}(${b}x + ${d}) = ?`,`${a*b}x + ${a*d}`,[`${a*b}x + ${d}`,`${a+b}x + ${a+d}`,`${a*b+a*d}x`],[`${a} × ${b}x = ${a*b}x`,`${a} × ${d} = ${a*d}`])},
 ()=>{const [a,b]=[R(2,9),R(2,9)],p=R(0,1);return p?c(`${a*b}x² ÷ ${a}x = ?`,`${b}x`,[`${b}x²`,`${a*b-a}x`,`${b+1}x`],[`${a*b} ÷ ${a} = ${b}`,'x² ÷ x = x']):c(`${a*b}xy ÷ ${a}x = ?`,`${b}y`,[`${b}x`,`${b}xy`,`${b+1}y`],[`${a*b} ÷ ${a} = ${b}`,'xy ÷ x = y'])}]}),
wk('Equations and inequality ~ समीकरण र असमानता','Do the same to both sides. ~ दुवैतिर उही काम गर।','balance-scale',{m:[
 ()=>{const x=R(2,15),a=R(2,9),b=R(1,20);return n([`${a}x + ${b} = ${a*x+b}. What is x?`,`${a}x + ${b} = ${a*x+b} भए x कति हो?`],x,[1,2],[`${a}x = ${a*x+b} − ${b} = ${a*x}`,`x = ${a*x} ÷ ${a} = ${x}`])},
 ()=>{const x=R(2,12),a=R(2,6),b=R(1,9);return n([`x/${a} + ${b} = ${x+b}. What is x?`,`x/${a} + ${b} = ${x+b} भए x कति हो?`],a*x,[a,1],[`x/${a} = ${x}`,`x = ${x} × ${a} = ${a*x}`])},
 ()=>{const b=R(3,30),x=R(2,20);return n([`A number plus ${b} is ${x+b}. What is the number?`,`कुनै सङ्ख्यामा ${b} जोड्दा ${x+b} हुन्छ। त्यो सङ्ख्या कति?`],x,[1,2],[`x + ${b} = ${x+b}`,`x = ${x+b} − ${b} = ${x}`])},
 ()=>{const a=R(3,9);return c([`Which number makes x > ${a} true?`,`x > ${a} लाई ठिक बनाउने सङ्ख्या कुन हो?`],a+R(1,5),[a,a-1,a-2],[[`x must be bigger than ${a}.`,`x ${a} भन्दा ठुलो हुनुपर्छ।`]])},
 ()=>{const [a,b]=[R(2,9)*3,R(2,9)*3],s=a>b?'>':a<b?'<':'=';return c([`${a} ? ${b}. Which sign fits?`,`${a} ? ${b}। कुन चिह्न मिल्छ?`],s,['>','<','='],[['One of >, < or = is always true. This is trichotomy.','>, < वा = मध्ये एउटा सधैँ ठिक हुन्छ। यो त्रिकोटोमी नियम हो।']])}]}),
wk('Lines and angles ~ रेखा र कोण','Opposite angles are equal. On a line they make 180°. ~ शीर्षाभिमुख कोण बराबर हुन्छन्। सिधा रेखामा 180°।',()=>cross(50),{m:[
 ()=>{const a=R(4,13)*10;return c(['The lines cross. How big is the angle marked ?','रेखा काटिएका छन्। ? को कोण कति?'],deg(a),[deg(180-a),deg(a+10),deg(a-20)],[['Opposite angles are equal.','शीर्षाभिमुख कोण बराबर हुन्छन्।']],cross(a))},
 ()=>{const a=R(2,16)*5;return n([`What is the complement of ${a}°?`,`${a}° को समपूरक कोण कति हो?`],90-a,[5,10],[`90 − ${a} = ${90-a}`],null,deg)},
 ()=>{const a=R(3,16)*10;return n([`What is the supplement of ${a}°?`,`${a}° को परिपूरक कोण कति हो?`],180-a,[10,20],[`180 − ${a} = ${180-a}`],null,deg)},
 ()=>{const a=R(6,12)*10,b=R(5,11)*10;return n([`Angles at a point are ${a}°, ${b}° and one more. How big is it?`,`एक बिन्दुमा ${a}°, ${b}° र अर्को एक कोण छन्। त्यो कति?`],360-a-b,[10,20],[`360 − ${a} − ${b} = ${360-a-b}`],null,deg)}],f:`
Which tool draws parallel lines well? ~ समानान्तर रेखा खिच्न कुन साधन उत्तम हुन्छ? |triangular-ruler| Set squares ~ सेट स्क्वायर | Thread ~ धागो | Eraser ~ इरेजर
Which angle can you make with a compass and halve to get 30°? ~ कम्पासले बनाएर आधा गर्दा 30° हुने कोण कुन हो? |compass| 60° | 90° | 45°`}),
wk('Triangles, quadrilaterals and circles ~ त्रिभुज, चतुर्भुज र वृत्त','Diameter = 2 × radius. ~ व्यास = 2 × अर्धव्यास।',()=>pie(1,2),{m:[
 ()=>{const i=R(0,2),a=R(4,9),b=a+R(1,3),d=b+R(1,2),s=i===0?[a,a,a]:i===1?[a,a,b]:[a,b,d];return c([`A triangle has sides ${s.join(', ')} cm. What kind is it?`,`त्रिभुजका भुजा ${s.join(', ')} सेमी छन्। यो कस्तो त्रिभुज हो?`],T3[i],T3.filter((_,j)=>j!==i),[['3 equal: equilateral. 2 equal: isosceles. None: scalene.','3 बराबर: समबाहु। 2 बराबर: समद्विबाहु। कुनै नभए: विषमबाहु।']])},
 ()=>{const r=R(2,25);return R(0,1)?n([`The radius is ${r} cm. What is the diameter?`,`अर्धव्यास ${r} सेमी भए व्यास कति?`],2*r,[2,1],[`2 × ${r} = ${2*r}`],null,x=>[`${x} cm`,`${x} सेमी`]):n([`The diameter is ${2*r} cm. What is the radius?`,`व्यास ${2*r} सेमी भए अर्धव्यास कति?`],r,[1,2],[`${2*r} ÷ 2 = ${r}`],null,x=>[`${x} cm`,`${x} सेमी`])}],f:`
A triangle with one 90° angle is... ~ एउटा कोण 90° भएको त्रिभुज कुन हो? |triangular-ruler| Right-angled ~ समकोणी | Acute ~ न्यूनकोणी | Obtuse ~ अधिककोणी
Which shape has 4 equal sides but no square corners? ~ 4 भुजा बराबर तर कोण 90° नभएको आकृति कुन हो? || Rhombus ~ समबाहु चतुर्भुज | Rectangle ~ आयत | Triangle ~ त्रिभुज
Which shape has just one pair of parallel sides? ~ एक जोडी मात्र समानान्तर भुजा भएको कुन हो? || Trapezium ~ समलम्ब चतुर्भुज | Square ~ वर्ग | Rectangle ~ आयत
A line joining two points on a circle is a... ~ वृत्तका दुई बिन्दु जोड्ने रेखा के हो? || Chord ~ जीवा | Radius ~ अर्धव्यास | Centre ~ केन्द्र
Part of the edge of a circle is an... ~ वृत्तको परिधिको भागलाई के भनिन्छ? || Arc ~ चाप | Chord ~ जीवा | Radius ~ अर्धव्यास
The distance all round a circle is its... ~ वृत्तको पूरै घेरालाई के भनिन्छ? || Circumference ~ परिधि | Diameter ~ व्यास | Arc ~ चाप
The longest chord of a circle is the... ~ वृत्तको सबैभन्दा लामो जीवा कुन हो? || Diameter ~ व्यास | Radius ~ अर्धव्यास | Arc ~ चाप`}),
wk('Coordinates and symmetry ~ निर्देशाङ्क र सममिति','First across (x), then up or down (y). ~ पहिले तेर्सो (x), अनि ठाडो (y)।',()=>grid(3,2),{m:[
 ()=>{let x=R(-3,3),y=R(-3,3);if(!x)x=2;if(!y)y=-3;if(x===y)y=-y;return c(['Where is the dot?','थोप्लो कहाँ छ?'],`(${neg(x)}, ${neg(y)})`,[`(${neg(y)}, ${neg(x)})`,`(${neg(-x)}, ${neg(y)})`,`(${neg(x)}, ${neg(-y)})`],[['Across first, then up or down.','पहिले तेर्सो, अनि ठाडो।']],grid(x,y))},
 ()=>{const x=R(1,9)*pick([1,-1]),y=R(1,9)*pick([1,-1]),Q=[['First','पहिलो'],['Second','दोस्रो'],['Third','तेस्रो'],['Fourth','चौथो']],i=x>0?(y>0?0:3):(y>0?1:2);return c([`In which quadrant is (${neg(x)}, ${neg(y)})?`,`(${neg(x)}, ${neg(y)}) कुन चतुर्थांशमा पर्छ?`],Q[i],shuf(Q.filter((_,j)=>j!==i)),[['(+, +) first, (−, +) second, (−, −) third, (+, −) fourth.','(+, +) पहिलो, (−, +) दोस्रो, (−, −) तेस्रो, (+, −) चौथो।']])}],f:`
What are the coordinates of the origin? ~ उद्गम बिन्दुको निर्देशाङ्क के हो? || (0, 0) | (1, 1) | (0, 1)
The line going across is the... ~ तेर्सो अक्षलाई के भनिन्छ? || x-axis ~ X-अक्ष | y-axis ~ Y-अक्ष | Origin ~ उद्गम
How many lines of symmetry has a square? ~ वर्गमा कति ओटा सममिति रेखा हुन्छन्? || 4 | 2 | 1
How many lines of symmetry has a rectangle? ~ आयतमा कति ओटा सममिति रेखा हुन्छन्? || 2 | 4 | 0
How many lines of symmetry has an equilateral triangle? ~ समबाहु त्रिभुजमा कति ओटा सममिति रेखा हुन्छन्? || 3 | 1 | 6
Which shape cannot tile a floor alone without gaps? ~ खाली नछोडी एक्लै भुइँ ढाक्न नसक्ने आकृति कुन हो? || Circle ~ वृत्त | Square ~ वर्ग | Rectangle ~ आयत`}),
wk('Statistics ~ तथ्याङ्कशास्त्र','Read the scale first. Frequency means how many times. ~ पहिले स्केल पढ। बारम्बारता भनेको कति पटक।','bar-chart',{m:[
 ()=>{const v=few(4,1,6),i=R(0,3);return n([`How many does bar ${'ABCD'[i]} show?`,`स्तम्भ ${'ABCD'[i]} ले कति देखाउँछ?`],v[i]*5,[5,10],[['Each step is 5.','हरेक खण्ड 5 को छ।'],`${v[i]} × 5 = ${v[i]*5}`],bars(v))},
 ()=>{const v=few(4,1,6),[i,j]=shuf([0,1,2,3]).sort((a,b)=>v[b]-v[a]).filter((_,k)=>k===0||k===3);return n([`How much more is ${'ABCD'[i]} than ${'ABCD'[j]}?`,`${'ABCD'[j]} भन्दा ${'ABCD'[i]} कति बढी छ?`],(v[i]-v[j])*5,[5,10],[`${v[i]*5} − ${v[j]*5} = ${(v[i]-v[j])*5}`],bars(v))},
 ()=>{const v=few(4,1,6);return n(['How many in all four bars?','चारै स्तम्भको जम्मा कति?'],v.reduce((a,b)=>a+b)*5,[5,10],[`${v.map(x=>x*5).join(' + ')} = ${v.reduce((a,b)=>a+b)*5}`],bars(v))},
 ()=>{const L=Array.from({length:9},()=>R(3,6)),x=pick(L),f=L.filter(y=>y===x).length;return n([`Marks: ${L.join(', ')}. What is the frequency of ${x}?`,`प्राप्ताङ्क: ${L.join(', ')}। ${x} को बारम्बारता कति?`],f,[1,2],[[`Count how many times ${x} comes.`,`${x} कति पटक आयो, गन।`]])}],f:`
In tally marks, four lines crossed by one mean... ~ मिलान चिह्नमा चार धर्कालाई एउटाले काट्दा कति हुन्छ? || 5 | 4 | 10
The number of times something comes is its... ~ कुनै कुरा कति पटक आयो भन्ने सङ्ख्या के हो? || Frequency ~ बारम्बारता | Area ~ क्षेत्रफल | Radius ~ अर्धव्यास`})
];
}
