/* NEPAL CLASS 2: PRACTICE LEVELS (copied from Hop School). Edit words and questions here; the games pick them up by themselves.
   Text can be 'one language' or 'English ~ नेपाली'.
   A question line is:  question | picture | right answer | wrong | wrong
   A picture is a name from pics.js, or empty. game: run, pop, river or pairs. */
{
const T = s => { s = String(s).trim(); const i = s.indexOf('~'); return i < 0 ? s : [s.slice(0,i).trim(), s.slice(i+1).trim()] };
const bank = s => s.trim().split('\n').map(l => { const [q,p,a,...w] = l.split('|').map(x=>x.trim()); return {q:T(q), pic:p||null, a:T(a), w:w.map(T)} });
const pairs = s => s.trim().split(',').map(l => { const [p,...w] = l.trim().split(':'); return [p, T(w.join(':'))] });
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)];
/* three number choices: the right one and two close, different, never negative ones */
const num = (q,a,steps=[1,2,10],pic,f=x=>x) => { const w=[]; let g=0; while (w.length<2 && g++<99) { const v=a+pick(steps)*pick([-1,1]); if (v>=0 && v!==a && !w.includes(v)) w.push(v) } let k=1; while (w.length<2) { if (!w.includes(a+k)) w.push(a+k); k++ } return {q,pic,a:f(a),w:w.map(f)} };
const ND = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d]);

/* ---- drawn pictures for maths ---- */
const S = (w,h,b) => ({svg:`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`, wide:w/h});
const I = '#3b1d4a';
const blocks = n => { const h=Math.floor(n/100), t=Math.floor(n/10)%10, o=n%10; let x=4, b='';
  const cell=(X,Y,c)=>`<rect x="${X}" y="${Y}" width="9" height="9" rx="1.500" fill="${c}" stroke="#fff" stroke-width="1"/>`;
  for(let i=0;i<h;i++){ for(let r=0;r<10;r++)for(let k=0;k<10;k++) b+=cell(x+k*9,4+r*9,'#ff8a3d'); x+=98 }
  for(let i=0;i<t;i++){ for(let r=0;r<10;r++) b+=cell(x,4+r*9,'#23a9d8'); x+=14 }
  x+=4; for(let i=0;i<o;i++) b+=cell(x+Math.floor(i/5)*13, 4+(i%5)*18,'#e8476f'); x+=o>5?28:o?14:0;
  return S(Math.max(x,60),100,b) };
const dots = (rows,cols) => { let b=''; for(let r=0;r<rows;r++)for(let k=0;k<cols;k++) b+=`<circle cx="${14+k*24}" cy="${14+r*24}" r="9.500" fill="#ff8a3d"/>`; return S(cols*24+4,rows*24+4,b) };
const groups = (g,n) => { let b=''; for(let i=0;i<g;i++){ b+=`<rect x="${4+i*66}" y="4" width="60" height="98" rx="14" fill="#ffe3b8"/>`; for(let k=0;k<n;k++) b+=`<circle cx="${20+i*66+(k%2)*28}" cy="${17+Math.floor(k/2)*17}" r="7" fill="#e8476f"/>` } return S(g*66+4,106,b) };
const clock = (h,m) => { let b=`<circle cx="60" cy="60" r="55" fill="#fff" stroke="${I}" stroke-width="6"/>`; for(let i=1;i<=12;i++){ const a=i*Math.PI/6; b+=`<text x="${60+Math.sin(a)*42}" y="${65-Math.cos(a)*42}" font-size="14" font-weight="800" text-anchor="middle" fill="${I}">${i}</text>` }
  const hand=(a,l,w,c)=>`<line x1="60" y1="60" x2="${60+Math.sin(a)*l}" y2="${60-Math.cos(a)*l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return S(120,120,b+hand((h%12+m/60)*Math.PI/6,23,7,'#e8476f')+hand(m*Math.PI/30,36,4.500,I)+`<circle cx="60" cy="60" r="5" fill="${I}"/>`) };
const shape = k => S(120,100,{triangle:'<path d="M60 8 L112 92 L8 92Z" fill="#ff8a3d"/>',square:'<rect x="18" y="8" width="84" height="84" fill="#23a9d8"/>',rectangle:'<rect x="4" y="22" width="112" height="58" fill="#43b35a"/>',circle:'<circle cx="60" cy="50" r="44" fill="#e8476f"/>'}[k]);
const pie = (n,of) => { let b=''; for(let i=0;i<of;i++){ const a=i/of*2*Math.PI,z=(i+1)/of*2*Math.PI; b+=`<path d="M55 55 L${55+Math.sin(a)*48} ${55-Math.cos(a)*48} A48 48 0 0 1 ${55+Math.sin(z)*48} ${55-Math.cos(z)*48}Z" fill="${i<n?'#ff8a3d':'#fff'}" stroke="${I}" stroke-width="3"/>` } return S(110,110,b) };
const ruler = n => { let b=`<path d="M10 14 h${n*20-14} l14 8 l-14 8 h-${n*20-14}z" fill="#ffc21a"/><path d="M${n*20-4} 14 l14 8 l-14 8z" fill="#ffe3b8"/><rect x="4" y="38" width="212" height="34" rx="4" fill="#ffe08a" stroke="#d98a00" stroke-width="2"/>`; for(let i=0;i<=10;i++) b+=`<line x1="${10+i*20}" y1="38" x2="${10+i*20}" y2="50" stroke="${I}" stroke-width="2"/><text x="${10+i*20}" y="65" font-size="12" font-weight="800" text-anchor="middle" fill="${I}">${i}</text>`; return S(220,76,b) };
const graph = v => { let b=''; ['mango','banana','red-apple'].forEach((p,i)=>{ for(let k=0;k<v[i];k++) b+=`<rect x="${14+i*56}" y="${92-k*13}" width="36" height="12" rx="2" fill="${['#ff8a3d','#e0b400','#e8476f'][i]}"/>`; b+=`<g transform="translate(${18+i*56} 108) scale(.9)">${PIC[p]}</g>` }); return S(176,138,b+`<path d="M6 105 h164" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`) };

const two = (n,d) => `${n}/${d}`;
const ml = [ /* ---------- MATHS ---------- */
 {t:'Numbers to 1000 ~ १००० सम्मका सङ्ख्या', game:'run', tip:'345 is 3 hundreds, 4 tens and 5 ones. ~ 345 मा 3 सय, 4 दश र 5 एक हुन्छन्।', pic:()=>blocks(345), make:()=>pick([
   ()=>{ const n=R(1,3)*100+R(1,6)*10+R(1,9); return num(['How many blocks?','कति ब्लक छन्?'],n,[10,100,1],blocks(n)) },
   ()=>{ const n=pick([99,199,299,409,589,699,799,899,R(120,980)]); return num([`What comes after ${n}?`,`${n} पछि कुन सङ्ख्या आउँछ?`],n+1,[2,10,100]) },
   ()=>{ const s=[1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5).slice(0,3), n=s.join(''), k=R(0,2); return {q:[`In ${n}, which digit is in the ${['hundreds','tens','ones'][k]} place?`,`${n} मा ${['सय','दश','एक'][k]}को स्थानमा कुन अङ्क छ?`],a:s[k],w:s.filter((_,i)=>i!==k)} },
   ()=>{ const s=new Set; while(s.size<3) s.add(R(101,999)); const l=[...s].sort((a,b)=>b-a); return {q:['Which number is the biggest?','सबैभन्दा ठुलो सङ्ख्या कुन हो?'],a:l[0],w:l.slice(1)} },
   ()=>{ const e=R(50,400)*2; return {q:['Which number is even?','जोर सङ्ख्या कुन हो?'],a:e,w:[e+R(1,4)*2+1,e-R(1,4)*2-1]} },
   ()=>{ const n=R(21,98), r=+String(n).split('').reverse().join(''); return {raw:1,q:[`Which one is ${ND(n)}?`,`${ND(n)} कुन हो?`],a:n,w:[r===n||r<10?n+2:r,n-10]} }])()},
 {t:'Adding ~ जोड', game:'pop', tip:'Add the ones first. 7 + 5 = 12, so carry 1 ten. ~ पहिले एकको स्थान जोड। 7 + 5 = 12, त्यसैले 1 दश हातमा राख।', pic:()=>blocks(27), make:()=>pick([
   ()=>{ const a=R(12,58),b=R(6,39); return num(`${a} + ${b} = ?`,a+b,[1,2,10]) },
   ()=>{ const a=R(1,5)*100+R(1,4)*10+R(1,4),b=R(1,3)*100+R(1,4)*10+R(1,4); return num(`${a} + ${b} = ?`,a+b,[10,100,1]) },
   ()=>{ const a=R(11,40),b=R(5,30); return num([`You have ${a} stars. You find ${b} more. How many now?`,`तिमीसँग ${a} ओटा तारा छन्। अझै ${b} ओटा भेट्यौ। अब कति भए?`],a+b,[1,2,10],'star') }])()},
 {t:'Taking away ~ घटाउ', game:'river', tip:'Not enough ones? Borrow 1 ten from next door. ~ एक पुगेन भने छेउबाट 1 दश सापटी लिऊ।', pic:()=>blocks(42), make:()=>pick([
   ()=>{ const a=R(31,95),b=R(6,29); return num(`${a} − ${b} = ?`,a-b,[1,2,10]) },
   ()=>{ const a=R(3,9)*100+R(0,9)*10+R(0,9),b=R(101,299); return num(`${a} − ${b} = ?`,a-b,[10,100,1]) },
   ()=>{ const a=R(15,40),b=R(3,12); return num([`${a} birds sit in a tree. ${b} fly away. How many are left?`,`रूखमा ${a} ओटा चरा छन्। ${b} ओटा उडे। कति बाँकी रहे?`],a-b,[1,2,3],'bird') }])()},
 {t:'Times tables 2 to 5 ~ 2 देखि 5 सम्मको गुणन', game:'pop', tip:'3 × 4 means 3 rows of 4. ~ 3 × 4 भनेको 4 का 3 ओटा लहर हो।', pic:()=>dots(3,4), make:()=>{ const a=R(2,5),b=R(2,10); return num(`${a} × ${b} = ?`,a*b,[a,b,1],b<=6?dots(a,b):null) }},
 {t:'Times tables 6 to 10 ~ 6 देखि 10 सम्मको गुणन', game:'pairs', tip:'6 × 7 is the same as 7 × 6. ~ 6 × 7 र 7 × 6 बराबर हुन्छन्।', pic:()=>dots(4,6), make:()=>{ const a=R(6,10),b=R(2,9); return num(`${a} × ${b} = ?`,a*b,[a,b,1]) },
   pairsMake:()=>{ const s=new Map; while(s.size<6){ const a=R(6,10),b=R(2,9); if(![...s.keys()].includes(a*b)) s.set(a*b,`${a} × ${b}`) } return [...s].map(([v,q])=>[{text:q},String(v)]) }},
 {t:'Sharing ~ भाग', game:'run', tip:'12 shared by 3 friends is 4 each. ~ 12 ओटा 3 जनालाई बाँड्दा 4/4 ओटा पुग्छ।', pic:()=>groups(3,4), make:()=>{ const g=R(2,5),n=R(2,g===5?6:9); return pick([()=>num(`${g*n} ÷ ${g} = ?`,n,[1,2],n<=10?groups(g,n):null),()=>num([`Share ${g*n} sweets with ${g} friends. How many each?`,`${g*n} ओटा मिठाई ${g} जना साथीलाई बराबर बाँड। एक जनाले कति पाउँछ?`],n,[1,2],'candy')])() }},
 {t:'Shapes ~ आकार', game:'river', tip:'A triangle has 3 sides and 3 corners. ~ त्रिभुजमा 3 भुजा र 3 कुना हुन्छन्।', pic:()=>shape('triangle'), make:()=>{ const N={triangle:['Triangle','त्रिभुज'],square:['Square','वर्ग'],rectangle:['Rectangle','आयत'],circle:['Circle','वृत्त']}; return pick([
   ()=>{ const k=pick(Object.keys(N)), o=Object.keys(N).filter(x=>x!==k).sort(()=>Math.random()-.5).slice(0,2); return {q:['What is this shape?','यो कुन आकार हो?'],pic:shape(k),a:N[k],w:o.map(x=>N[x])} },
   ()=>{ const k=pick(['triangle','square','rectangle']); return num([`How many corners does it have?`,`यसमा कति ओटा कुना छन्?`],k==='triangle'?3:4,[1,2],shape(k)) },
   ()=>({q:['Which shape has no corners?','कुन आकारमा कुना हुँदैन?'],a:N.circle,w:[N.triangle,N.square]}),
   ()=>({q:['A ball is round like a...','भकुन्डो जस्तै गोलो कुन हो?'],pic:'soccer-ball',a:N.circle,w:[N.rectangle,N.triangle]}),
   ()=>num(['How many sides does a square have?','वर्गमा कति ओटा भुजा हुन्छन्?'],4,[1,2],shape('square'))])() }},
 {t:'Time ~ समय', game:'pop', tip:'The short hand shows the hour. The long hand shows the minutes. ~ छोटो सुईले घण्टा र लामो सुईले मिनेट देखाउँछ।', pic:()=>clock(3,0), make:()=>pick([
   ()=>{ const h=R(1,12),m=pick([0,15,30,45]),f=(a,b)=>`${a}:${b?b:'00'}`; return {q:['What time is it?','कति बज्यो?'],pic:clock(h,m),a:f(h,m),w:[f(h%12+1,m),f(h,(m+30)%60)]} },
   ()=>{ const h=R(1,12),m=pick([0,30]),f=(a,b)=>`${a}:${b?b:'00'}`; return {q:['What time is it?','कति बज्यो?'],pic:clock(h,m),a:f(h,m),w:[f((h+10)%12+1,m),f(h,m?0:30)]} },
   ()=>pick([()=>num(['How many days are in one week?','एक हप्तामा कति दिन हुन्छन्?'],7,[1,2,3]),()=>num(['How many months are in one year?','एक वर्षमा कति महिना हुन्छन्?'],12,[1,2]),()=>num(['How many minutes are in one hour?','एक घण्टामा कति मिनेट हुन्छन्?'],60,[10,30]),()=>num(['How many hours are in one day and night?','एक दिन र रातमा कति घण्टा हुन्छन्?'],24,[2,12])])()])()},
 {t:'Money ~ पैसा', game:'run', tip:'100 paisa make 1 rupee. ~ 100 पैसाको 1 रुपियाँ हुन्छ।', pic:()=>'coin', make:()=>{ const rs=x=>[`Rs ${x}`,`रु ${x}`]; return pick([
   ()=>{ const a=pick([10,20,50,100]),b=pick([5,10,20,50]); return num([`Rs ${a} and Rs ${b} together make...`,`रु ${a} र रु ${b} जम्मा कति हुन्छ?`],a+b,[5,10],'coin',rs) },
   ()=>{ const a=pick([50,100]),b=R(1,8)*5; return num([`You have Rs ${a}. You spend Rs ${b}. How much is left?`,`तिमीसँग रु ${a} छ। रु ${b} खर्च गर्‍यौ। कति बाँकी रह्यो?`],a-b,[5,10],'coin',rs) },
   ()=>{ const p=R(1,4)*5,n=R(2,4); return num([`One pencil costs Rs ${p}. How much are ${n} pencils?`,`एउटा सिसाकलमको रु ${p} पर्छ। ${n} ओटाको कति पर्छ?`],p*n,[5,10],'pencil',rs) },
   ()=>{ const n=R(1,5); return num([`Rs ${n} is how many paisa?`,`रु ${n} मा कति पैसा हुन्छ?`],n*100,[50,100],'coin') }])() }},
 {t:'Measuring ~ नापतौल', game:'river', tip:'100 cm make 1 metre. 1000 g make 1 kg. ~ 100 सेमीको 1 मिटर र 1000 ग्रामको 1 किलोग्राम हुन्छ।', pic:()=>ruler(6), make:()=>pick([
   ()=>{ const n=R(3,9); return num(['How long is the pencil?','सिसाकलम कति लामो छ?'],n,[1,2],ruler(n),x=>[`${x} cm`,`${x} सेमी`]) },
   ()=>num(['1 metre is how many centimetres?','1 मिटरमा कति सेन्टिमिटर हुन्छ?'],100,[50,90,900]),
   ()=>({q:['1 kilogram is how many grams?','1 किलोग्राममा कति ग्राम हुन्छ?'],a:1000,w:[100,10]}),
   ()=>({q:['How many 500 ml bottles fill a 1 litre jug?','1 लिटरको जग भर्न 500 मिलिलिटरका कति बोतल चाहिन्छ?'],a:2,w:[5,10]}),
   ()=>({q:['Which one is the heaviest?','सबैभन्दा गह्रौँ कुन हो?'],a:['Elephant','हात्ती'],w:[['Dog','कुकुर'],['Hen','कुखुरा']]}),
   ()=>({q:['What do we use to measure water?','पानी केले नाप्छौँ?'],pic:'droplet',a:['Litre','लिटर'],w:[['Metre','मिटर'],['Kilogram','किलोग्राम']]})])()},
 {t:'Fractions ~ भिन्न', game:'pop', tip:'Cut a roti in 2 equal parts. One part is 1/2. ~ रोटीलाई 2 बराबर भाग लगाउँदा एक भाग 1/2 हुन्छ।', pic:()=>pie(1,2), make:()=>pick([
   ()=>{ const [n,d]=pick([[1,2],[1,4],[3,4],[1,3],[2,3],[2,4]]); const w=[[1,2],[1,4],[3,4],[1,3],[2,3]].filter(([a,b])=>a/b!==n/d).sort(()=>Math.random()-.5).slice(0,2); return {q:['How much is coloured?','कति भाग रङ्गिएको छ?'],pic:pie(n,d),a:two(n,d),w:w.map(x=>two(...x))} },
   ()=>({q:['1/4 + 2/4 = ?','1/4 + 2/4 = ?'],pic:pie(3,4),a:'3/4',w:['1/4','4/4']}),
   ()=>({q:['Which is bigger?','कुन ठुलो हो?'],a:'3/4',w:['1/4','2/4']}),
   ()=>{ const n=R(2,9)*2; return num([`What is half of ${n}?`,`${n} को आधा कति हुन्छ?`],n/2,[1,2]) }])()},
 {t:'Bar graphs ~ स्तम्भ चित्र', game:'run', tip:'Count the blocks in each bar. ~ हरेक स्तम्भका कोठा गन।', pic:()=>graph([4,2,3]), make:()=>{ const v=[1,2,3,4,5,6].sort(()=>Math.random()-.5).slice(0,3),F=[['Mango','आँप'],['Banana','केरा'],['Apple','स्याउ']],E=['mangoes','bananas','apples'],k=R(0,2),by=[0,1,2].sort((a,b)=>v[b]-v[a]); return pick([
   ()=>num([`How many ${E[k]}?`,`${F[k][1]} कति ओटा छन्?`],v[k],[1,2],graph(v)),
   ()=>({q:['Which has the most?','सबैभन्दा धेरै कुन छ?'],pic:graph(v),a:F[by[0]],w:[F[by[1]],F[by[2]]]}),
   ()=>({q:['Which has the fewest?','सबैभन्दा थोरै कुन छ?'],pic:graph(v),a:F[by[2]],w:[F[by[0]],F[by[1]]]}),
   ()=>num(['How many fruits altogether?','जम्मा कति ओटा फलफूल छन्?'],v[0]+v[1]+v[2],[1,2],graph(v))])() }}
];

const en = [ /* ---------- ENGLISH (the ten themes of My English, Grade 2) ---------- */
 {t:'Me and my family', game:'run', tip:'He is for a boy. She is for a girl. I am for me.', pic:'girl', q:bank(`
My father's father is my... |old-man| grandfather | uncle | brother
My mother's mother is my... |old-woman| grandmother | sister | aunt
I ___ seven years old. || am | is | are
This is my brother. ___ is tall. |boy| He | She | It
This is my sister. ___ is kind. |girl| She | He | They
We see with our... |eye| eyes | ears | hands
We hear with our... |ear| ears | nose | feet
We smell with our... |nose| nose | eyes | teeth
What is your name? || My name is Sita. | I am fine. | It is a cat.
My father's brother is my... |man| uncle | sister | grandmother`)},
 {t:'My daily life', game:'river', tip:'Every day: I get up, I wash, I eat, I go to school.', pic:'toothbrush', q:bank(`
I brush my ___ in the morning. |toothbrush| teeth | shoes | books
We go to school in the... |school| morning | night | bed
We sleep at... |crescent-moon| night | noon | school
She ___ up at six o'clock. || gets | get | getting
He ___ to school by bus. |bus| goes | go | going
We saw a tiger at the... |tiger| zoo | kitchen | bank
After I play, I wash my... |soap| hands | kite | bus
I ___ my breakfast every day. |bread| eat | drink | read
Yesterday I ___ football. |soccer-ball| played | play | plays`)},
 {t:'My school', game:'pairs', tip:'Match each picture with its word.', pic:'school', pairs:pairs(`pencil:pencil,books:books,backpack:bag,straight-ruler:ruler,scissors:scissors,bell:bell,school:school,crayon:crayon,pen:pen,laptop:computer`), q:bank(`
We write with a... |pencil| pencil | plate | shoe
We carry books in a... |backpack| bag | cup | bed
Who teaches us? |school| teacher | farmer | driver
There ___ five books on the desk. |books| are | is | am
May I come in? || Yes, you may. | I am seven. | It is red.`)},
 {t:'Our environment', game:'pop', tip:'Use in for inside, on for on top, under for below.', pic:'house', q:bank(`
It is raining. Take your... |cloud-with-rain| umbrella | kite | pillow
It is hot today. The ___ is shining. |sun| sun | moon | rain
The cat is ___ the table. (below it) |cat| under | on | in
Plants need sun and... |seedling| water | milk | tea
Put the rubbish in the... |wastebasket| bin | river | bag of rice
Twenty and five makes... || twenty-five | fifty-two | fifteen
Which word is the number 13? || thirteen | thirty | three
We cook food in the... |cooking| kitchen | bathroom | garden
There is snow on the... |snow-capped-mountain| mountain | bus | bed`)},
 {t:'My things', game:'run', tip:'This is for near. That is for far.', pic:'t-shirt', q:bank(`
What is it? |t-shirt| shirt | shoe | hat
What is it? |socks| socks | gloves | trousers
What is it? |running-shoe| shoe | cap | bag
What is it? |scarf| scarf | sock | dress
I have two dolls. She has one... |teddy-bear| doll | dolls | dollies
What colour is a banana? |banana| yellow | blue | black
What colour is grass? |herb| green | red | pink
I wear a cap on my... |billed-cap| head | foot | hand
This is ___ umbrella. |umbrella| an | a | two`)},
 {t:'Our culture', game:'river', tip:'Dashain and Tihar are big festivals of Nepal.', pic:'diya-lamp', q:bank(`
In Tihar we light... |diya-lamp| lamps | kites | books
In Dashain, children fly... |kite| kites | fish | cars
In Holi we play with... || colours | snow | stones
How many months are in a year? || twelve | seven | ten
January, February, ... || March | June | May
Which month comes after June? || July | April | August
We say ___ when we get a gift. |wrapped-gift| Thank you | Sorry | Goodbye
Which day comes after Sunday? || Monday | Friday | Tuesday`)},
 {t:'Phone and market', game:'pop', tip:'In a shop we ask: How much is it?', pic:'telephone', q:bank(`
We talk to people far away on a... |telephone| telephone | table | spoon
On the phone, we first say... |telephone| Hello | Goodbye | Good night
How much is this pen? |pen| It is ten rupees. | It is a pen. | I am ten.
We buy things at the... |shopping-bags| market | river | sky
We watch news on the... |television| television | chair | window
Can I help you? || Yes, please. | It is Monday. | I am a pen.
We listen to songs on the... |radio| radio | book | shoe
We buy medicine at a medical... |pill| shop | farm | zoo`)},
 {t:'Fruits and vegetables', game:'pairs', tip:'Match each picture with its word.', pic:'mango', pairs:pairs(`banana:banana,red-apple:apple,mango:mango,tangerine:orange,grapes:grapes,pineapple:pineapple,potato:potato,tomato:tomato,carrot:carrot,onion:onion,watermelon:watermelon,cucumber:cucumber`), q:bank(`
Which one is a fruit? || mango | potato | onion
Which one is a vegetable? || carrot | banana | grapes
What is it? |tomato| tomato | apple | onion
One apple, two... |red-apple| apples | apple | apple's
What is it? |pineapple| pineapple | potato | mango`)},
 {t:'Hobbies', game:'run', tip:'I like singing. He likes singing.', pic:'soccer-ball', q:bank(`
I like ___ football. |soccer-ball| playing | plays | play it
She ___ singing. |musical-note| likes | like | liking
We ___ books in the library. |books| read | eat | sing
He plays the... |guitar| guitar | kite | pencil
Do you like dancing? || Yes, I do. | Yes, I am. | Yes, he is.
I paint with a... |paintbrush| brush | spoon | ball
They ___ playing a game. || are | is | am
We ride a... |bicycle| bicycle | book | drum`)},
 {t:'Birds and animals', game:'pop', tip:'A cow gives milk. A hen lays eggs. A dog guards the house.', pic:'cow', q:bank(`
Which animal gives us milk? |glass-of-milk| cow | tiger | parrot
Which bird lays eggs for us? |egg| hen | dog | goat
Which animal guards the house? |house| dog | fish | cow
What is it? |parrot| parrot | rabbit | snake
What is it? |elephant| elephant | horse | bear
A baby cat is a... |cat| kitten | puppy | calf
A baby dog is a... |dog| puppy | kitten | chick
Cows eat... |cow| grass | meat | fish
Tigers eat... |tiger| meat | grass | bread
Fish live in... |fish| water | trees | nests`)}
];

const np = [ /* ---------- NEPALI ---------- */
 {t:'पहिलो अक्षर', game:'pop', tip:'कमल, केरा र कुकुर क बाट सुरु हुन्छन्।', pic:'dog', q:bank(`
आँप कुन अक्षरबाट सुरु हुन्छ? |mango| आ | क | म
केरा कुन अक्षरबाट सुरु हुन्छ? |banana| क | ब | र
घर कुन अक्षरबाट सुरु हुन्छ? |house| घ | ध | छ
माछा कुन अक्षरबाट सुरु हुन्छ? |fish| म | भ | छ
हात्ती कुन अक्षरबाट सुरु हुन्छ? |elephant| ह | त | द
बिरालो कुन अक्षरबाट सुरु हुन्छ? |cat| ब | र | व
गाई कुन अक्षरबाट सुरु हुन्छ? |cow| ग | र | म
छाता कुन अक्षरबाट सुरु हुन्छ? |umbrella| छ | त | घ
सर्प कुन अक्षरबाट सुरु हुन्छ? |snake| स | प | र`)},
 {t:'सही शब्द', game:'run', tip:'मात्रा मिलाएर पढ: क, का, कि, की, कु, कू, के, कै, को, कौ', pic:'books', q:bank(`
सही शब्द छान। |banana| केरा | करा | कोरे
सही शब्द छान। |elephant| हात्ती | हत्त | हात
सही शब्द छान। |cat| बिरालो | बरालो | बिराल
सही शब्द छान। |closed-book| किताब | कताब | कितब
सही शब्द छान। |umbrella| छाता | छत | छोता
सही शब्द छान। |fish| माछा | मछा | माछ
सही शब्द छान। |house| घर | घोर | घार
सही शब्द छान। |honeybee| माहुरी | महरु | माहर
सही शब्द छान। |potato| आलु | आल | अलो`)},
 {t:'जनावर र चरा', game:'pairs', tip:'चित्र र शब्दको जोडी मिलाऊ।', pic:'cat', pairs:pairs(`dog:कुकुर,cat:बिरालो,cow:गाई,goat:बाख्रा,elephant:हात्ती,tiger:बाघ,monkey:बाँदर,rabbit:खरायो,parrot:सुगा,fish:माछा,snake:सर्प,frog:भ्यागुतो`), q:bank(`
दुध दिने जनावर कुन हो? |glass-of-milk| गाई | बाघ | सर्प
घरको रखवाली कसले गर्छ? |house| कुकुर | माछा | सुगा
उड्न सक्ने कुन हो? || सुगा | बाख्रा | हात्ती
सुँड भएको जनावर कुन हो? || हात्ती | खरायो | बाँदर`)},
 {t:'उल्टो अर्थ', game:'river', tip:'ठुलो को उल्टो सानो हो।', pic:'elephant', q:bank(`
ठुलो को उल्टो अर्थ के हो? || सानो | अग्लो | राम्रो
दिन को उल्टो अर्थ के हो? |sun| रात | घाम | बिहान
तातो को उल्टो अर्थ के हो? |fire| चिसो | गुलियो | नयाँ
माथि को उल्टो अर्थ के हो? || तल | भित्र | टाढा
अग्लो को उल्टो अर्थ के हो? || होचो | मोटो | लामो
नयाँ को उल्टो अर्थ के हो? || पुरानो | राम्रो | सफा
भित्र को उल्टो अर्थ के हो? || बाहिर | माथि | नजिक
अगाडि को उल्टो अर्थ के हो? || पछाडि | तल | बाहिर
हाँस्नु को उल्टो अर्थ के हो? || रुनु | खानु | हिँड्नु
सजिलो को उल्टो अर्थ के हो? || गाह्रो | हलुका | छोटो`)},
 {t:'एक र धेरै', game:'pop', tip:'एउटा किताब, धेरै किताबहरू।', pic:'books', q:bank(`
एउटा किताब, धेरै... |books| किताबहरू | किताब | किताबमा
एक जना साथी, धेरै... || साथीहरू | साथीको | साथी
एउटा केटो, धेरै... |boy| केटाहरू | केटी | केटोले
एउटा चरा, धेरै... |bird| चराहरू | चराको | चरामा
एक जना छोरो, धेरै... || छोराहरू | छोरी | छोराले
म खान्छु। हामी... || खान्छौँ | खान्छु | खान्छ
म जान्छु। हामी... || जान्छौँ | जान्छ | जान्छु
ऊ खेल्छ। उनीहरू... || खेल्छन् | खेल्छु | खेल्छौँ`)},
 {t:'भाइ र बहिनी', game:'run', tip:'बुबा पुरुष हुनुहुन्छ। आमा महिला हुनुहुन्छ।', pic:'boy', q:bank(`
भाइ को जोडी शब्द कुन हो? |boy| बहिनी | दाजु | बुबा
बुबा को जोडी शब्द कुन हो? |man| आमा | काका | भाइ
छोरो को जोडी शब्द कुन हो? || छोरी | भाइ | साथी
राजा को जोडी शब्द कुन हो? |crown| रानी | मन्त्री | केटी
हजुरबुबा को जोडी शब्द कुन हो? |old-man| हजुरआमा | दिदी | काकी
गोरु को जोडी शब्द कुन हो? |ox| गाई | बाख्रा | कुखुरा
भाले को जोडी शब्द कुन हो? |rooster| पोथी | चल्ला | हाँस
केटो को जोडी शब्द कुन हो? || केटी | बच्चा | मान्छे
काका को जोडी शब्द कुन हो? || काकी | दिदी | आमा`)},
 {t:'वाक्य पूरा गर', game:'river', tip:'म भात खान्छु। ऊ भात खान्छ।', pic:'cooked-rice', q:bank(`
म भात ___ । |cooked-rice| खान्छु | खान्छ | खान्छौ
चरा आकाशमा ___ । |bird| उड्छ | पढ्छ | लेख्छ
हामी विद्यालय ___ । |school| जान्छौँ | जान्छु | जान्छ
म किताब ___ । |books| पढ्छु | पिउँछु | खान्छु
कुकुर ___ । |dog| भुक्छ | उड्छ | पढ्छ
म पानी ___ । |droplet| पिउँछु | लेख्छु | लगाउँछु
आमा खाना ___ । |cooking| पकाउनुहुन्छ | उड्नुहुन्छ | सुत्नुहुन्छ
रातमा आकाशमा ___ देखिन्छ। |crescent-moon| जून | घाम | छाता
म कलमले ___ । |pen| लेख्छु | खान्छु | सुन्छु`)},
 {t:'फलफूल र तरकारी', game:'pairs', tip:'चित्र र शब्दको जोडी मिलाऊ।', pic:'banana', pairs:pairs(`banana:केरा,red-apple:स्याउ,mango:आँप,tangerine:सुन्तला,grapes:अङ्गुर,potato:आलु,tomato:गोलभेँडा,onion:प्याज,carrot:गाजर,ear-of-corn:मकै,cucumber:काँक्रो,garlic:लसुन`), q:bank(`
फलफूल कुन हो? || केरा | आलु | प्याज
तरकारी कुन हो? || आलु | स्याउ | अङ्गुर
यो के हो? |tangerine| सुन्तला | मकै | गाजर
पहेँलो फल कुन हो? || केरा | अङ्गुर | काँक्रो`)},
 {t:'बार र महिना', game:'pop', tip:'आइतबार, सोमबार, मङ्गलबार, बुधबार, बिहीबार, शुक्रबार, शनिबार', pic:'calendar', q:bank(`
आइतबार पछि कुन बार आउँछ? || सोमबार | शनिबार | बुधबार
मङ्गलबार पछि कुन बार आउँछ? || बुधबार | सोमबार | शुक्रबार
शुक्रबार पछि कुन बार आउँछ? || शनिबार | आइतबार | बिहीबार
बिहीबार भन्दा अघि कुन बार आउँछ? || बुधबार | शुक्रबार | आइतबार
एक हप्तामा कति दिन हुन्छन्? || ७ | ५ | १०
नेपाली वर्षको पहिलो महिना कुन हो? || वैशाख | चैत | असार
वैशाख पछि कुन महिना आउँछ? || जेठ | साउन | भदौ
नेपाली वर्षको अन्तिम महिना कुन हो? || चैत | पुस | वैशाख
एक वर्षमा कति महिना हुन्छन्? || १२ | ७ | ३०`)},
 {t:'पढ र बुझ', game:'run', tip:'पहिले कथा बिस्तारै पढ। अनि उत्तर छान।', pic:'books', q:bank(`
रमा बिहान उठिन्। दाँत माझिन्। रमाले के माझिन्? |toothbrush| दाँत | भाँडा | लुगा
हरिसँग रातो भकुन्डो छ। भकुन्डो कस्तो रङको छ? || रातो | निलो | हरियो
गीताले चरालाई चामल दिइन्। गीताले कसलाई चामल दिइन्? |bird| चरालाई | गाईलाई | माछालाई
पानी पर्‍यो। सुमनले छाता ओढे। सुमनले किन छाता ओढे? |umbrella| पानी परेर | भोक लागेर | निद्रा लागेर
कालु कुकुर हो। ऊ घर कुर्छ। कालु को हो? |house| कुकुर | बिरालो | मान्छे
आज शनिबार हो। मिना घरमै बसिन्। आज कुन बार हो? || शनिबार | सोमबार | बुधबार
बुबाले बजारबाट आँप ल्याउनुभयो। बुबाले के ल्याउनुभयो? || आँप | केरा | आलु
खरायो छिटो दौडियो तर बाटोमा सुत्यो। को सुत्यो? |rabbit| खरायो | कछुवा | बाघ`)}
];

const sr = [ /* ---------- HAMRO SEROFERO ---------- */
 {t:'Family and neighbours ~ परिवार र छिमेकी', game:'run', tip:'We help at home and we help our neighbours. ~ हामी घरमा र छिमेकीलाई सहयोग गर्छौँ।', pic:'house', q:bank(`
Who lives next to our home? ~ हाम्रो घर नजिकै को बस्छन्? |house| Neighbours ~ छिमेकी | Tigers ~ बाघ | Fish ~ माछा
Grandmother is carrying a heavy bag. What do you do? ~ हजुरआमाले गह्रौँ झोला बोक्नुभएको छ। के गर्छौ? |old-woman| Help her ~ सहयोग गर्छु | Laugh ~ हाँस्छु | Run away ~ भाग्छु
Our neighbour is sick. What do we do? ~ छिमेकी बिरामी हुनुहुन्छ। के गर्छौँ? || Visit and help ~ भेटेर सहयोग गर्छौँ | Make noise ~ हल्ला गर्छौँ | Do nothing ~ केही गर्दैनौँ
How do we greet elders in Nepal? ~ ठुलालाई कसरी अभिवादन गर्छौँ? |folded-hands| Namaste ~ नमस्ते | Go away ~ जाऊ | Shout ~ चिच्याएर
A child in a wheelchair joins your class. What do you do? ~ ह्विलचेयरमा बस्ने साथी कक्षामा आए। के गर्छौ? || Play together ~ सँगै खेल्छु | Tease ~ जिस्क्याउँछु | Ignore ~ वास्ता गर्दिनँ
Friends of another caste or religion are... ~ अर्को जात वा धर्मका साथी... |handshake| Equal to us ~ हामी जस्तै समान हुन् | Bad ~ नराम्रा हुन् | Not our friends ~ साथी होइनन्
Who should do the work at home? ~ घरको काम कसले गर्नुपर्छ? |broom| Everyone together ~ सबै मिलेर | Only mother ~ आमाले मात्र | Nobody ~ कसैले होइन`)},
 {t:'Clean and healthy ~ सफा र स्वस्थ', game:'pop', tip:'Wash your hands with soap before you eat. ~ खाना खानुअघि साबुनपानीले हात धोऊ।', pic:'soap', q:bank(`
When do we wash our hands? ~ हात कहिले धुन्छौँ? |soap| Before eating ~ खानुअघि | Only in Dashain ~ दसैँमा मात्र | Never ~ कहिल्यै होइन
What do we use to clean teeth? ~ दाँत केले माझ्छौँ? |tooth| Brush and paste ~ ब्रस र मन्जन | Broom ~ कुचो | Comb ~ काइँयो
What do we do with long nails? ~ लामा नङ के गर्छौँ? || Cut them ~ काट्छौँ | Bite them ~ टोक्छौँ | Paint with mud ~ हिलो लगाउँछौँ
Which water is safe to drink? ~ कुन पानी पिउन सुरक्षित हुन्छ? |droplet| Boiled or filtered ~ उमालेको वा फिल्टर गरेको | Muddy ~ धमिलो | From the drain ~ नालीको
After using the toilet we... ~ शौचालय गएपछि हामी... |toilet| Wash with soap ~ साबुनले हात धुन्छौँ | Eat at once ~ तुरुन्त खान्छौँ | Go to sleep ~ सुत्छौँ
When we cough, we cover our... ~ खोक्दा के छोप्छौँ? || Mouth and nose ~ मुख र नाक | Ears ~ कान | Feet ~ खुट्टा
If you feel sick, tell... ~ बिरामी भए कसलाई भन्छौ? |thermometer| Your parents ~ आमाबुबालाई | Nobody ~ कसैलाई होइन | A toy ~ खेलौनालाई`)},
 {t:'Food for me ~ मेरो खाना', game:'river', tip:'Rice, dal, vegetables, fruit and milk make us strong. ~ भात, दाल, तरकारी, फलफूल र दुधले हामीलाई बलियो बनाउँछ।', pic:'cooked-rice', q:bank(`
Which food is healthy? ~ कुन खाना स्वस्थकर हो? || Dal, rice and vegetables ~ दाल, भात र तरकारी | Only sweets ~ मिठाई मात्र | Only chips ~ चिप्स मात्र
Food with flies on it is... ~ झिँगा बसेको खाना... || Not safe ~ सुरक्षित हुँदैन | Very good ~ धेरै राम्रो | Sweeter ~ अझ गुलियो
Before eating a fruit we... ~ फलफूल खानुअघि... |red-apple| Wash it ~ धुन्छौँ | Drop it ~ खसाल्छौँ | Hide it ~ लुकाउँछौँ
Milk comes from a... ~ दुध केबाट पाइन्छ? |glass-of-milk| Cow ~ गाई | Tree ~ रूख | Shop wall ~ पसलको भित्ता
Which can we eat raw? ~ काँचै खान मिल्ने कुन हो? || Cucumber ~ काँक्रो | Rice grains ~ चामल | Potato ~ आलु
Too many sweets hurt our... ~ धेरै मिठाई खाँदा के बिग्रन्छ? |candy| Teeth ~ दाँत | Hair ~ कपाल | Shoes ~ जुत्ता
Rice comes from... ~ चामल केबाट आउँछ? |cooked-rice| Paddy plants ~ धान | Cows ~ गाई | Rivers ~ खोला`)},
 {t:'Plants ~ बिरुवा', game:'run', tip:'Roots drink water. Leaves make food. ~ जराले पानी सोस्छ। पातले खाना बनाउँछ।', pic:'deciduous-tree', q:bank(`
Which part is under the ground? ~ बिरुवाको कुन भाग माटोमुनि हुन्छ? |seedling| Root ~ जरा | Flower ~ फूल | Leaf ~ पात
Which part makes food for the plant? ~ बिरुवाको खाना कुन भागले बनाउँछ? |herb| Leaf ~ पात | Fruit ~ फल | Root ~ जरा
What do plants need to grow? ~ बिरुवा बढ्न के चाहिन्छ? |seedling| Water and sunlight ~ पानी र घाम | Toys ~ खेलौना | Milk ~ दुध
What colour are most leaves? ~ धेरैजसो पात कुन रङका हुन्छन्? |leaf-fluttering-in-wind| Green ~ हरियो | Blue ~ निलो | Black ~ कालो
What grows from a seed? ~ बिउबाट के उम्रन्छ? || A new plant ~ नयाँ बिरुवा | A stone ~ ढुङ्गा | A bird ~ चरा
Which one is a big tree? ~ ठुलो रूख कुन हो? || Mango tree ~ आँपको रूख | Grass ~ घाँस | Rose ~ गुलाफ
What is Nepal's national flower? ~ नेपालको राष्ट्रिय फूल कुन हो? || Rhododendron ~ लालीगुराँस | Rose ~ गुलाफ | Marigold ~ सयपत्री`)},
 {t:'Animals ~ जनावर', game:'pop', tip:'Living things move, grow, eat and breathe. ~ सजीव चल्छन्, बढ्छन्, खान्छन् र सास फेर्छन्।', pic:'bird', q:bank(`
Where does a bird live? ~ चरा कहाँ बस्छ? |bird| Nest ~ गुँड | Kennel ~ खोर | River ~ खोला
Where does a fish live? ~ माछा कहाँ बस्छ? |fish| Water ~ पानी | Tree ~ रूख | Sky ~ आकाश
Which one is a living thing? ~ सजीव कुन हो? || Goat ~ बाख्रा | Stone ~ ढुङ्गा | Chair ~ कुर्सी
Which one is not living? ~ निर्जीव कुन हो? || Table ~ टेबुल | Dog ~ कुकुर | Tree ~ रूख
Which animal lives in the jungle? ~ जङ्गलमा बस्ने जनावर कुन हो? || Tiger ~ बाघ | Cow ~ गाई | Hen ~ कुखुरा
A snake moves by... ~ सर्प कसरी हिँड्छ? |snake| Crawling ~ घस्रेर | Flying ~ उडेर | Hopping ~ उफ्रेर
What do rabbits eat? ~ खरायोले के खान्छ? |rabbit| Grass ~ घाँस | Meat ~ मासु | Stones ~ ढुङ्गा
What is Nepal's national bird? ~ नेपालको राष्ट्रिय चरा कुन हो? || Danphe ~ डाँफे | Crow ~ काग | Parrot ~ सुगा
What is Nepal's national animal? ~ नेपालको राष्ट्रिय जनावर कुन हो? || Cow ~ गाई | Lion ~ सिंह | Dog ~ कुकुर`)},
 {t:'Weather, day and night ~ मौसम, दिन र रात', game:'river', tip:'The sun gives us light and heat. ~ सूर्यले हामीलाई प्रकाश र ताप दिन्छ।', pic:'sun', q:bank(`
How is the weather? ~ मौसम कस्तो छ? |cloud-with-rain| Rainy ~ पानी परेको | Sunny ~ घाम लागेको | Snowy ~ हिउँ परेको
How is the weather? ~ मौसम कस्तो छ? |sun| Sunny ~ घाम लागेको | Rainy ~ पानी परेको | Foggy ~ कुहिरो लागेको
What gives light in the day? ~ दिनमा प्रकाश केले दिन्छ? || The sun ~ सूर्य | The moon ~ चन्द्रमा | A tree ~ रूख
What do we see in the night sky? ~ रातको आकाशमा के देखिन्छ? || Moon and stars ~ चन्द्रमा र तारा | Bright sun ~ चम्किलो सूर्य | Fish ~ माछा
Where does the sun rise? ~ सूर्य कताबाट उदाउँछ? |sunrise| East ~ पूर्व | West ~ पश्चिम | North ~ उत्तर
What makes a kite fly? ~ चङ्गा केले उडाउँछ? |kite| Wind ~ हावा | Soap ~ साबुन | Light ~ बत्ती
When do we get a shadow? ~ छाया कहिले देखिन्छ? || When there is light ~ उज्यालो हुँदा | In full dark ~ पूरै अँध्यारोमा | Under water only ~ पानीमुनि मात्र
What do we wear in cold weather? ~ जाडोमा के लगाउँछौँ? |snowflake| Warm clothes ~ न्याना लुगा | Thin clothes ~ पातला लुगा | Only a cap ~ टोपी मात्र`)},
 {t:'Festivals ~ चाडपर्व', game:'pairs', tip:'Nepal has many festivals. We respect all of them. ~ नेपालमा धेरै चाडपर्व छन्। हामी सबैको आदर गर्छौँ।', pic:'diya-lamp', pairs:pairs(`kite:Dashain kite ~ दसैँको चङ्गा,diya-lamp:Tihar lamp ~ तिहारको दियो,christmas-tree:Christmas ~ क्रिसमस,crescent-moon:Eid moon ~ इदको जून,drum:Drum ~ मादल,hindu-temple:Temple ~ मन्दिर,church:Church ~ गिर्जाघर,mosque:Mosque ~ मस्जिद`), q:bank(`
In which festival do we get tika and jamara? ~ टीका र जमरा कुन चाडमा लगाउँछौँ? || Dashain ~ दसैँ | Holi ~ होली | Tihar ~ तिहार
Which festival is called the festival of lights? ~ बत्तीको चाड कुन हो? |diya-lamp| Tihar ~ तिहार | Dashain ~ दसैँ | Holi ~ होली
Which festival is played with colours? ~ रङ खेल्ने चाड कुन हो? || Holi ~ होली | Tihar ~ तिहार | Lhosar ~ ल्होसार
In Tihar, sisters put tika on their... ~ तिहारमा दिदीबहिनीले कसलाई टीका लगाइदिन्छन्? || Brothers ~ दाजुभाइ | Teachers ~ शिक्षक | Doctors ~ डाक्टर`)},
 {t:'Stay safe ~ सुरक्षित रहौँ', game:'run', tip:'Look right and left. Cross at the zebra crossing. ~ दायाँबायाँ हेर। जेब्राक्रसिङबाट बाटो काट।', pic:'vertical-traffic-light', q:bank(`
The red light means... ~ रातो बत्तीको अर्थ के हो? |vertical-traffic-light| Stop ~ रोक | Go ~ जाऊ | Run ~ दौड
Where do we cross the road? ~ बाटो कहाँबाट काट्छौँ? |automobile| Zebra crossing ~ जेब्राक्रसिङ | Anywhere ~ जहाँबाट पनि | Behind a bus ~ बसको पछाडिबाट
Can we play with fire? ~ आगोसँग खेल्न हुन्छ? |fire| No, never ~ हुँदैन | Yes, always ~ सधैँ हुन्छ | At night ~ राति हुन्छ
Where is it safe to play? ~ कहाँ खेल्नु सुरक्षित हुन्छ? |soccer-ball| Playground ~ खेलमैदान | Road ~ सडक | Roof edge ~ छतको छेउ
You get a small cut. First you... ~ सानो घाउ लाग्यो। पहिले के गर्छौ? |adhesive-bandage| Wash with clean water ~ सफा पानीले धुन्छु | Put mud on it ~ हिलो लगाउँछु | Hide it ~ लुकाउँछु
In an earthquake, get under a... ~ भुइँचालो आउँदा केमुनि बस्छौ? || Strong table ~ बलियो टेबुल | Glass window ~ सिसाको झ्याल | Tall shelf ~ अग्लो दराज
A stranger asks you to go along. You... ~ नचिनेको मान्छेले सँगै जाऊँ भने के गर्छौ? || Say no and tell parents ~ हुँदैन भन्छु र आमाबुबालाई भन्छु | Go ~ जान्छु | Keep it secret ~ लुकाउँछु`)},
 {t:'Clean environment ~ सफा वातावरण', game:'pop', tip:'Put rubbish in the bin. Plant trees. ~ फोहोर डस्टबिनमा हाल। रूख रोप।', pic:'wastebasket', q:bank(`
Where does rubbish go? ~ फोहोर कहाँ हाल्छौँ? |wastebasket| In the bin ~ डस्टबिनमा | In the river ~ खोलामा | On the road ~ सडकमा
What keeps the air clean? ~ हावा सफा राख्न केले मद्दत गर्छ? |deciduous-tree| Trees ~ रूख | Smoke ~ धुवाँ | Dust ~ धुलो
Smoke makes the air... ~ धुवाँले हावालाई कस्तो बनाउँछ? |factory| Dirty ~ फोहोर | Clean ~ सफा | Sweet ~ गुलियो
The tap is running. What do you do? ~ धाराको पानी खेर गइरहेको छ। के गर्छौ? |droplet| Turn it off ~ बन्द गर्छु | Leave it ~ छोडिदिन्छु | Open it more ~ अझ खोल्छु
What do we use to sweep the floor? ~ भुइँ केले बढार्छौँ? || Broom ~ कुचो | Spoon ~ चम्चा | Pencil ~ सिसाकलम
Old bottles can be... ~ पुराना बोतललाई के गर्न सकिन्छ? |recycling-symbol| Used again ~ फेरि प्रयोग गर्न | Eaten ~ खान | Thrown in fields ~ खेतमा फाल्न`)},
 {t:'My country Nepal ~ मेरो देश नेपाल', game:'river', tip:'Our flag has two triangles, a moon and a sun. ~ हाम्रो झन्डामा दुई त्रिकोण, चन्द्र र सूर्य छन्।', pic:'flag-nepal', q:bank(`
What is our country's name? ~ हाम्रो देशको नाम के हो? |flag-nepal| Nepal ~ नेपाल | India ~ भारत | China ~ चीन
What is the capital of Nepal? ~ नेपालको राजधानी कुन हो? || Kathmandu ~ काठमाडौँ | Pokhara ~ पोखरा | Dharan ~ धरान
What is the highest mountain? ~ सबैभन्दा अग्लो हिमाल कुन हो? |snow-capped-mountain| Sagarmatha (Everest) ~ सगरमाथा | Machhapuchhre ~ माछापुच्छ्रे | Annapurna ~ अन्नपूर्ण
What is on Nepal's flag? ~ नेपालको झन्डामा के छन्? |flag-nepal| Moon and sun ~ चन्द्र र सूर्य | Fish ~ माछा | A tree ~ रूख
How many provinces does Nepal have? ~ नेपालमा कति ओटा प्रदेश छन्? || 7 | 5 | 14
Where was Buddha born? ~ बुद्धको जन्म कहाँ भएको थियो? || Lumbini ~ लुम्बिनी | Pokhara ~ पोखरा | Ilam ~ इलाम
When the national anthem plays, we... ~ राष्ट्रिय गान बज्दा हामी... |musical-note| Stand still ~ सिधा उभिन्छौँ | Run ~ दौडिन्छौँ | Eat ~ खान्छौँ`)}
];
GRADE_LEVELS[102] = {maths:ml, english:en, nepali:np, sero:sr};
for (const s of Object.values(GRADE_LEVELS[102])) for (const l of s) { l.t=T(l.t); l.tip=T(l.tip) }
}
