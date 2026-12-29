/* YEAR 3 CONTENT (ages 7 to 8), written to the national curriculum for England.
   A question line is:  question | picture | right answer | wrong | wrong
   A picture is a name from pics.js, or empty. game: run, pop, river or pairs. */
{
const bank = s => s.trim().split('\n').map(l => { const [q,p,a,...w] = l.split('|').map(x=>x.trim()); return {q, pic:p||null, a, w} });
const pairs = s => s.trim().split(',').map(l => l.trim().split(':'));
const words2 = s => s.trim().split(',').map(l => { const [a,b] = l.trim().split(':'); return [{text:a}, b] });
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)], shuf = a => { a=[...a]; for (let i=a.length-1;i>0;i--) { const j=R(0,i); [a[i],a[j]]=[a[j],a[i]] } return a };
const num = (q,a,steps=[1,2,10],pic,f=x=>x) => { const w=[]; let g=0; while (w.length<2 && g++<99) { const v=a+pick(steps)*pick([-1,1]); if (v>=0 && v!==a && !w.includes(v)) w.push(v) } let k=1; while (w.length<2) { if (!w.includes(a+k)) w.push(a+k); k++ } return {q,pic,a:f(a),w:w.map(f)} };

/* ---- drawn pictures ---- */
const S = (w,h,b) => ({svg:`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`, wide:w/h}), I = '#3b1d4a';
const blocks = n => { const h=Math.floor(n/100), t=Math.floor(n/10)%10, o=n%10; let x=4, b=''; const cell=(X,Y,c)=>`<rect x="${X}" y="${Y}" width="9" height="9" rx="1.5" fill="${c}" stroke="#fff" stroke-width="1"/>`;
  for(let i=0;i<h;i++){ for(let r=0;r<10;r++)for(let k=0;k<10;k++) b+=cell(x+k*9,4+r*9,'#ff8a3d'); x+=98 } for(let i=0;i<t;i++){ for(let r=0;r<10;r++) b+=cell(x,4+r*9,'#23a9d8'); x+=14 }
  x+=4; for(let i=0;i<o;i++) b+=cell(x+Math.floor(i/5)*13,4+(i%5)*18,'#e8476f'); x+=o>5?28:o?14:0; return S(Math.max(x,60),100,b) };
const dots = (rows,cols) => { let b=''; for(let r=0;r<rows;r++)for(let k=0;k<cols;k++) b+=`<circle cx="${14+k*24}" cy="${14+r*24}" r="9.5" fill="#ff8a3d"/>`; return S(cols*24+4,rows*24+4,b) };
const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const clock = (h,m,rom) => { let b=`<circle cx="60" cy="60" r="55" fill="#fff" stroke="${I}" stroke-width="6"/>`; for(let i=1;i<=12;i++){ const a=i*Math.PI/6; b+=`<text x="${60+Math.sin(a)*42}" y="${65-Math.cos(a)*42}" font-size="${rom?11:14}" font-weight="800" text-anchor="middle" fill="${I}">${rom?ROMAN[i]:i}</text>` }
  const hand=(a,l,w,c)=>`<line x1="60" y1="60" x2="${60+Math.sin(a)*l}" y2="${60-Math.cos(a)*l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; return S(120,120,b+hand((h%12+m/60)*Math.PI/6,23,7,'#e8476f')+hand(m*Math.PI/30,36,4.5,I)+`<circle cx="60" cy="60" r="5" fill="${I}"/>`) };
const pie = (n,of) => { let b=''; for(let i=0;i<of;i++){ const a=i/of*2*Math.PI,z=(i+1)/of*2*Math.PI; b+=`<path d="M55 55 L${55+Math.sin(a)*48} ${55-Math.cos(a)*48} A48 48 0 0 1 ${55+Math.sin(z)*48} ${55-Math.cos(z)*48}Z" fill="${i<n?'#ff8a3d':'#fff'}" stroke="${I}" stroke-width="3"/>` } return S(110,110,b) };
const tenths = n => { let b=''; for(let i=0;i<10;i++) b+=`<rect x="${4+i*20}" y="6" width="20" height="44" fill="${i<n?'#ff8a3d':'#fff'}" stroke="${I}" stroke-width="3"/>`; return S(208,56,b) };
const ruler = n => { let b=`<path d="M10 14 h${n*20-14} l14 8 l-14 8 h-${n*20-14}z" fill="#ffc21a"/><path d="M${n*20-4} 14 l14 8 l-14 8z" fill="#ffe3b8"/><rect x="4" y="38" width="212" height="34" rx="4" fill="#ffe08a" stroke="#d98a00" stroke-width="2"/>`; for(let i=0;i<=10;i++) b+=`<line x1="${10+i*20}" y1="38" x2="${10+i*20}" y2="50" stroke="${I}" stroke-width="2"/><text x="${10+i*20}" y="65" font-size="12" font-weight="800" text-anchor="middle" fill="${I}">${i}</text>`; return S(220,76,b) };
const T = (x,y,s) => `<text x="${x}" y="${y}" font-size="17" font-weight="800" text-anchor="middle" fill="${I}">${s}</text>`;
const rect = (a,b) => S(170,110,`<rect x="16" y="26" width="110" height="68" fill="#bfe8ff" stroke="${I}" stroke-width="4"/>${T(71,18,a+' cm')}${T(149,66,b+' cm')}`);
const angle = d => { const r=d*Math.PI/180; return S(130,96,`<path d="M${65+Math.cos(r)*58} ${82-Math.sin(r)*66} L65 82 H122" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${d===90?`<path d="M65 66 H81 V82" fill="none" stroke="#e8476f" stroke-width="4"/>`:''}`) };
const lines = k => S(120,96,`<g stroke="${I}" stroke-width="8" stroke-linecap="round">${{parallel:'<path d="M14 30H106M14 66H106"/>',perpendicular:'<path d="M60 10V86M14 86H106"/>',horizontal:'<path d="M12 48H108"/>',vertical:'<path d="M60 8V88"/>'}[k]}</g>`);
const chart = (v,sc) => { let b=''; for(let i=0;i<=5;i++) b+=`<path d="M30 ${100-i*18}H182" stroke="#d9c9de" stroke-width="2"/><text x="24" y="${105-i*18}" font-size="13" font-weight="800" text-anchor="end" fill="${I}">${i*sc}</text>`; ['dog-face','cat-face','rabbit-face'].forEach((p,i)=>{ b+=`<rect x="${42+i*48}" y="${100-v[i]/sc*18}" width="32" height="${v[i]/sc*18}" fill="${['#ff8a3d','#23a9d8','#e8476f'][i]}"/><g transform="translate(${43+i*48} 104) scale(.95)">${PIC[p]}</g>` }); return S(188,136,b) };
const magnets = (a,b) => { const m=(x,p)=>`<rect x="${x}" y="8" width="38" height="34" fill="#e8476f"/><rect x="${x+38}" y="8" width="38" height="34" fill="#3d7be0"/><text x="${x+19}" y="32" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">${p[0]}</text><text x="${x+57}" y="32" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">${p[1]}</text>`; const f=(x,p)=>p[0]==='N'?m(x,p):m(x,p).replace('#e8476f','#TMP').replace('#3d7be0','#e8476f').replace('#TMP','#3d7be0'); return S(190,50,f(4,a)+f(110,b)) };
const note = k => S(90,96,{crotchet:`<ellipse cx="36" cy="76" rx="16" ry="12" transform="rotate(-20 36 76)" fill="${I}"/><path d="M51 72V12" stroke="${I}" stroke-width="5"/>`,minim:`<ellipse cx="36" cy="76" rx="14" ry="10" transform="rotate(-20 36 76)" fill="#fff" stroke="${I}" stroke-width="5"/><path d="M51 72V12" stroke="${I}" stroke-width="5"/>`,semibreve:`<ellipse cx="45" cy="52" rx="20" ry="13" fill="#fff" stroke="${I}" stroke-width="7"/>`,quavers:`<ellipse cx="20" cy="78" rx="12" ry="9" transform="rotate(-20 20 78)" fill="${I}"/><ellipse cx="64" cy="78" rx="12" ry="9" transform="rotate(-20 64 78)" fill="${I}"/><path d="M31 76V16H75V76" fill="none" stroke="${I}" stroke-width="5"/><path d="M31 18H75" stroke="${I}" stroke-width="11"/>`}[k]);
const swatch = (...c) => S(c.length*52,48,c.map((x,i)=>`<circle cx="${26+i*52}" cy="24" r="21" fill="${x}" stroke="${I}" stroke-width="2"/>`).join(''));
const sym = k => S(110,96,{butterfly:'<path d="M55 48C20 0 0 40 30 48C0 60 24 96 55 52C86 96 110 60 80 48C110 40 90 0 55 48Z" fill="#ff6fa3"/><path d="M55 6V90" stroke="#3b1d4a" stroke-width="3" stroke-dasharray="6 5"/>'}[k]);
const P = n => n>=100 ? `£${Math.floor(n/100)}${n%100?'.'+String(n%100).padStart(2,'0'):''}` : `${n}p`;
const table = ts => { const a=pick(ts), b=R(2,12); return pick([()=>num(`${b} × ${a} = ?`,a*b,[a,b,1],a*b<=48&&b<=8?dots(Math.min(a,b),Math.max(a,b)):null),()=>num(`${a*b} ÷ ${a} = ?`,b,[1,2]),()=>num(`? × ${a} = ${a*b}`,b,[1,2])])() };

Object.assign(KIT, {tenths,rect,angle,lines,chart,P3:P,clockR:(h,m)=>clock(h,m,1)});
const maths = [
 {t:'Numbers to 1,000',game:'run',tip:'In 345 the 3 is worth 300, the 4 is worth 40 and the 5 is worth 5.',pic:()=>blocks(245),make:()=>pick([
   ()=>{ const n=R(1,3)*100+R(1,6)*10+R(1,9); return num('What number do the blocks show?',n,[10,100,1],blocks(n)) },
   ()=>{ const n=R(120,880),d=pick([10,100]),m=pick([1,-1]); return num(`What is ${d} ${m>0?'more':'less'} than ${n}?`,n+d*m,[1,10,100].filter(x=>x!==d)) },
   ()=>{ const s=shuf([1,2,3,4,5,6,7,8,9]).slice(0,3),k=R(0,2),m=[100,10,1][k]; return {q:`In ${s.join('')}, what is the ${s[k]} worth?`,a:s[k]*m,w:[100,10,1].filter(x=>x!==m).map(x=>s[k]*x)} },
   ()=>{ const s=new Set; while(s.size<3) s.add(R(101,999)); const l=[...s].sort((a,b)=>b-a); return {q:'Which number is the greatest?',a:l[0],w:l.slice(1)} }])()},
 {t:'Counting in 4s, 8s, 50s and 100s',game:'river',tip:'4, 8, 12, 16. Each time you add 4 more.',pic:()=>dots(3,4),make:()=>{ const d=pick([4,8,50,100]),k=R(1,d===100?5:7); return num(`What comes next? ${d*k}, ${d*(k+1)}, ${d*(k+2)}, ...`,d*(k+3),d<10?[1,2,d]:[10,d/2]) }},
 {t:'Column addition',game:'pop',tip:'Line up the ones, tens and hundreds. Add the ones first.',pic:()=>blocks(136),make:()=>pick([()=>{ const a=R(125,570),b=R(110,390); return num(`${a} + ${b} = ?`,a+b,[10,100,1]) },()=>{ const a=R(110,890),b=pick([R(2,9),R(2,9)*10]); return num(`${a} + ${b} = ?`,a+b,[1,10,2]) },()=>{ const a=R(20,70),b=R(11,29); return num(`${a} + ? = ${a+b}`,b,[1,2,10]) }])()},
 {t:'Column subtraction',game:'run',tip:'Not enough ones? Exchange 1 ten for 10 ones.',pic:()=>blocks(142),make:()=>pick([()=>{ const a=R(420,980),b=R(115,395); return num(`${a} − ${b} = ?`,a-b,[10,100,1]) },()=>{ const a=R(210,890),b=pick([R(2,9),R(2,9)*10]); return num(`${a} − ${b} = ?`,a-b,[1,10,2]) },()=>{ const a=R(120,240),b=R(25,95); return num(`${a} children are at school. ${b} go on a trip. How many stay?`,a-b,[10,1,2],'school') }])()},
 {t:'3 and 4 times tables',game:'pop',tip:'If you know 3 × 4 = 12, you also know 12 ÷ 4 = 3.',pic:()=>dots(3,4),make:()=>table([3,4])},
 {t:'8 times table',game:'pairs',tip:'Double the 4 times table to get the 8 times table.',pic:()=>dots(4,8),make:()=>table([8]),pairsMake:()=>shuf([2,3,4,5,6,7,8,9,10,11,12]).slice(0,6).map(b=>[{text:`${b} × 8`},String(b*8)])},
 {t:'Fractions and tenths',game:'river',tip:'Split a whole into 10 equal parts. Each part is 1/10.',pic:()=>pie(3,4),make:()=>pick([
   ()=>{ const n=R(1,9); return num('What fraction is coloured?',n,[1,2],tenths(n),x=>`${x}/10`) },
   ()=>{ const d=pick([3,4,5,6,8]),n=R(1,d-1),o=shuf([1,2,3,4,5,6,7].filter(x=>x<d&&x!==n)); return {q:'What fraction is coloured?',pic:pie(n,d),a:`${n}/${d}`,w:[`${o[0]}/${d}`,`${n}/${d+1}`]} },
   ()=>{ const d=pick([5,7,8,9]),a=R(1,2),b=R(1,d-a-1); return num(`${a}/${d} + ${b}/${d} = ?`,a+b,[1,2],null,x=>`${x}/${d}`) },
   ()=>{ const d=pick([2,3,4,5]),n=d*R(2,8); return num(`What is 1/${d} of ${n}?`,n/d,[1,2]) },
   ()=>({q:'Which fraction is the same as 1/2?',pic:pie(2,4),a:'2/4',w:['1/4','3/4']}),
   ()=>({q:'Which fraction is the biggest?',a:'1/2',w:['1/3','1/8']})])()},
 {t:'Money: pounds and pence',game:'run',tip:'£1 is the same as 100p.',pic:()=>'pound-banknote',make:()=>pick([
   ()=>{ const a=R(2,9)*10,b=R(2,9)*10+pick([0,5]); return num(`${P(a)} + ${P(b)} = ?`,a+b,[5,10,20],'coin',P) },
   ()=>{ const c=R(3,18)*5; return num(`An apple costs ${P(c)}. You pay £1. What is your change?`,100-c,[5,10],'red-apple',P) },
   ()=>{ const c=R(1,4)*100+R(1,9)*10; return num(`A toy costs ${P(c)}. You pay £5. What is your change?`,500-c,[10,50,100],'teddy-bear',P) },
   ()=>{ const n=R(2,9); return num(`£${n} is how many pence?`,n*100,[50,100],'coin',x=>x+'p') }])()},
 {t:'Telling the time',game:'pop',tip:'The short hand shows the hour. The long hand shows the minutes.',pic:()=>clock(3,0),make:()=>pick([
   ()=>{ const h=R(1,12),m=R(1,11)*5,f=(a,b)=>`${a}:${String(b).padStart(2,'0')}`; return {q:'What time does the clock show?',pic:clock(h,m),a:f(h,m),w:[f(h%12+1,m),f(h,m===30?5:60-m)]} },
   ()=>{ const h=R(1,12),m=pick([0,30]),f=(a,b)=>`${a}:${b||'00'}`; return {q:'Read the Roman numeral clock.',pic:clock(h,m,1),a:f(h,m),w:[f(h%12+1,m),f(h,m?0:30)]} },
   ()=>{ const h=R(1,11); return {q:`What is ${h} pm on a 24-hour clock?`,a:`${h+12}:00`,w:[`${String(h).padStart(2,'0')}:00`,`${h+10}:00`]} },
   ()=>pick([num('How many seconds are in one minute?',60,[10,40]),num('How many days are in a leap year?',366,[1,10]),num('How many days are in June?',30,[1,2]),num('How many minutes are in one hour?',60,[10,40])]),
   ()=>{ const s=pick([10,15,20]),l=pick([15,20,25]); return num(`A film clip starts at 4:${s} and ends at 4:${s+l}. How long is it?`,l,[5,10],'television',x=>x+' min') }])()},
 {t:'Measuring and perimeter',game:'river',tip:'Perimeter is the distance all the way round a shape.',pic:()=>rect(5,3),make:()=>pick([
   ()=>{ const a=R(4,9),b=R(2,a-1); return num('What is the perimeter?',2*(a+b),[2,1,4],rect(a,b),x=>x+' cm') },
   ()=>{ const n=R(3,9); return num('How long is the pencil?',n,[1,2],ruler(n),x=>x+' cm') },
   ()=>pick([{q:'How many millimetres are in 1 cm?',a:'10 mm',w:['100 mm','1 mm']},{q:'How many centimetres are in 1 m?',a:'100 cm',w:['10 cm','1,000 cm']},{q:'How many grams are in 1 kg?',a:'1,000 g',w:['100 g','10 g']},{q:'How many millilitres are in 1 litre?',pic:'droplet',a:'1,000 ml',w:['100 ml','10 ml']}]),
   ()=>{ const a=R(2,6)*100,b=R(1,3)*50; return num(`A bag holds ${a} g of apples and ${b} g of grapes. What is the total?`,a+b,[50,100],'red-apple',x=>x+' g') }])()},
 {t:'Shapes, angles and lines',game:'run',tip:'A right angle is a quarter turn, like the corner of a book.',pic:()=>angle(90),make:()=>pick([
   ()=>{ const [d,a]=pick([[90,'Right angle'],[45,'Less than a right angle'],[135,'More than a right angle']]); return {q:'What kind of angle is this?',pic:angle(d),a,w:['Right angle','Less than a right angle','More than a right angle'].filter(x=>x!==a)} },
   ()=>{ const k=pick(['parallel','perpendicular']),n={parallel:'Parallel',perpendicular:'Perpendicular'}; return {q:'What are these two lines?',pic:lines(k),a:n[k],w:[n[k==='parallel'?'perpendicular':'parallel'],'Curved']} },
   ()=>{ const k=pick(['horizontal','vertical']); return {q:'What is this line?',pic:lines(k),a:k==='horizontal'?'Horizontal':'Vertical',w:[k==='horizontal'?'Vertical':'Horizontal','Curved']} },
   ()=>{ const [q,a,b,c]=pick([['A ball is what 3-D shape?','Sphere','Cube','Cone'],['A dice is what 3-D shape?','Cube','Sphere','Cylinder'],['A tin of beans is what 3-D shape?','Cylinder','Pyramid','Cube']]); return {q,a,w:[b,c]} },
   ()=>pick([num('How many right angles make a full turn?',4,[1,2]),num('How many right angles make a half turn?',2,[1]),num('How many faces does a cube have?',6,[1,2],'game-die')])])()},
 {t:'Bar charts',game:'pop',tip:'Look at the scale on the side before you read a bar.',pic:()=>chart([6,4,8],2),make:()=>{ const sc=pick([2,5]),v=shuf([1,2,3,4,5]).slice(0,3).map(x=>x*sc),N=['dogs','cats','rabbits'],k=R(0,2),o=[0,1,2].sort((a,b)=>v[b]-v[a]),j=(k+1)%3,[a,b]=v[k]>v[j]?[k,j]:[j,k]; return pick([()=>num(`How many ${N[k]}?`,v[k],[sc,1],chart(v,sc)),()=>num(`How many more ${N[a]} than ${N[b]}?`,v[a]-v[b],[sc,1],chart(v,sc)),()=>({q:'Which pet has the most?',pic:chart(v,sc),a:N[o[0]],w:[N[o[1]],N[o[2]]]}),()=>num('How many pets altogether?',v[0]+v[1]+v[2],[sc,1],chart(v,sc))])() }}
];

const english = [
 {t:'A or an',game:'pop',tip:'Use an before a vowel sound: an egg. Use a before a consonant sound: a box.',pic:'egg',q:bank(`
Pick the right one. |red-apple| an apple | a apple | an apples
Pick the right one. |elephant| an elephant | a elephant | an elephants
Pick the right one. |umbrella| an umbrella | a umbrella | an umbrellas
Pick the right one. |rocket| a rocket | an rocket | a rockets
Pick the right one. |castle| a castle | an castle | a castles
Which letter is a vowel? || e | t | m
Which letter is a consonant? || b | a | o
I ate ___ orange. |tangerine| an | a | two`)},
 {t:'Prefixes',game:'run',tip:'A prefix goes at the start of a word and changes its meaning.',pic:'person-with-skullcap',q:bank(`
Add a prefix: not happy means... || unhappy | dishappy | mishappy
Add a prefix: to not agree is to... || disagree | unagree | misagree
Add a prefix: to do it again is to... || redo | undo | misdo
A very big shop is a... |shopping-bags| supermarket | antimarket | automarket
Your name written by you is your... || autograph | supergraph | antigraph
To spell a word wrongly is to... || misspell | respell | unspell
What does re- mean in replay? || again | not | under
What does sub- mean in submarine? || under | over | again`)},
 {t:'Word families',game:'river',tip:'Solve, solution and solver all belong to one family.',pic:'books',q:bank(`
Which word is in the family of solve? || solution | silver | soldier
Which word is in the family of help? || helpful | helmet | shelf
Which word is in the family of sign? || signature | singing | sing
Which word is in the family of play? || playful | plate | plan
Which word is in the family of act? || actor | apple | after
Which word is in the family of medicine? |pill| medical | middle | metal
Which word is in the family of child? |baby| childhood | chilly | chips`)},
 {t:'Joining sentences',game:'run',tip:'Conjunctions such as when, before, after, while, so and because join ideas.',pic:'cloud-with-rain',q:bank(`
I wore a coat ___ it was cold. |snowflake| because | so | but
It was raining, ___ we stayed inside. |cloud-with-rain| so | because | if
Brush your teeth ___ you go to bed. |toothbrush| before | because | so
We ate cake ___ we sang Happy Birthday. |birthday-cake| after | but | or
I like tea ___ I do not like coffee. || but | because | so
You can go out ___ you finish your lunch. || when | but | so
Which word is a conjunction? || because | table | quickly`)},
 {t:'Nouns, verbs and adjectives',game:'pop',tip:'A noun names. A verb does. An adjective describes.',pic:'dog',q:bank(`
Which word is a noun? || castle | jump | shiny
Which word is a verb? || climb | green | table
Which word is an adjective? || enormous | swim | garden
Which word is an adverb? || quickly | rabbit | blue
The tiny mouse ran away. Which word is the adjective? |mouse-face| tiny | mouse | ran
The owl flew over the wood. Which word is the verb? |owl| flew | owl | wood
Which word is a preposition? |cat| under | sleepy | jump`)},
 {t:'Speech marks',game:'run',tip:'Put inverted commas round the words that are spoken: “Hello,” said Tom.',pic:'speech-balloon',q:bank(`
Which one is right? || “Hello,” said Tom. | Hello, “said Tom.” | “Hello, said Tom.
Which one is right? || “Stop!” shouted Mia. | Stop! “shouted Mia.” | “Stop! shouted” Mia.
Which one is right? || “Are you ready?” asked Dad. | Are you ready? “asked Dad.” | Are “you” ready? asked Dad.
What goes round spoken words? |speech-balloon| Inverted commas | Brackets | Full stops
What ends a question? || ? | . | ,
Which one shows the dog owns the bone? |bone| the dog’s bone | the dogs bone | the dog bone’s
What does don’t stand for? || do not | does not | did not`)},
 {t:'Have you ever?',game:'river',tip:'The present perfect uses have or has: She has gone out to play.',pic:'person-running',q:bank(`
He ___ gone out to play. || has | have | is having
They ___ eaten all the cake. |birthday-cake| have | has | having
I ___ lost my shoe. |running-shoe| have | has | am
She has ___ a picture. |artist-palette| drawn | drew | draw
We have ___ the film. |television| seen | saw | see
Yesterday I ___ to the park. || went | go | gone
Last week she ___ a letter. |pencil| wrote | writes | written`)},
 {t:'Tricky spellings',game:'pop',tip:'Look, say, cover, write, check.',pic:'pencil',q:bank(`
Which spelling is right? || February | Febuary | Februrary
Which spelling is right? || believe | beleive | belive
Which spelling is right? || different | diffrent | diferent
Which spelling is right? || favourite | favrite | favourit
Which spelling is right? || island | iland | ilsand
Which spelling is right? || library | libary | librery
Which spelling is right? || surprise | suprise | surprize
Which spelling is right? || enough | enuff | enouf
Which spelling is right? || because | becos | becuase`)},
 {t:'Words that sound the same',game:'pairs',tip:'Homophones sound the same but mean different things: sea and see.',pic:'ear',pairs:words2(`meet:meat,plane:plain,sea:see,knot:not,pear:pair,flour:flower,sun:son,hear:here,mail:male,brake:break`),q:bank(`
We swam in the ___. |beach-with-umbrella| sea | see | seas
I can ___ a bird singing. |ear| hear | here | hair
We put ___ in the cake. |birthday-cake| flour | flower | floor
Do not ___ the window. || break | brake | brick
I will ___ you at the park. || meet | meat | mat`)},
 {t:'Read and understand',game:'river',tip:'Read slowly. The answer is hiding in the words.',pic:'closed-book',q:bank(`
Sam’s boots were covered in mud. Where had Sam been? || In a wet field | In the bath | In bed
Priya yawned and rubbed her eyes. How did she feel? |yawning-face| Tired | Angry | Hungry
The fox crept past the sleeping farmer. Why did it creep? || To stay quiet | To keep warm | To win a race
Leo put on his armbands and jumped in. Where was he? |person-swimming| At the pool | At the shop | At the zoo
Grandad’s eyes twinkled and he laughed. How did he feel? |old-man| Happy | Sad | Scared
The ice cream dripped down her hand. What was the weather like? |soft-ice-cream| Hot | Snowy | Foggy
Where would you look up what a word means? |books| Dictionary | Map | Calendar`)}
];

const science = [
 {t:'Parts of a plant',game:'run',tip:'Roots hold the plant and take in water. Leaves make food.',pic:'potted-plant',q:bank(`
Which part takes in water from the soil? |seedling| Roots | Petals | Leaves
Which part makes food using sunlight? |herb| Leaves | Roots | Seeds
Which part holds the plant up? || Stem | Petal | Root
How does water move through a plant? |droplet| Up the stem | Down the petals | Through the seeds
What is the stem of a tree called? |deciduous-tree| Trunk | Twig | Bulb
What do plants need to grow well? |sun| Light, water and air | Milk and sugar | Only soil
Why does a plant have flowers? |tulip| To make seeds | To drink water | To make shade`)},
 {t:'Life cycle of a plant',game:'river',tip:'Pollination, then seeds form, then the seeds spread, then new plants grow.',pic:'seedling',q:bank(`
Which insect carries pollen from flower to flower? |tulip| Bee | Spider | Worm
What is it called when pollen moves between flowers? |honeybee| Pollination | Digestion | Evaporation
How do dandelion seeds travel? || On the wind | By bus | They dig
How do sticky burrs travel? |dog| On animal fur | On the moon | In clouds
What is it called when seeds spread out? || Dispersal | Freezing | Melting
What grows first when a seed starts to grow? |seedling| Root | Fruit | Flower
What do we find inside an apple? |red-apple| Seeds | Roots | Leaves`)},
 {t:'Food and nutrition',game:'pop',tip:'Animals cannot make their own food. They get it from what they eat.',pic:'green-salad',q:bank(`
Which food gives us lots of vitamins? || Carrots | Sweets | Butter
Which food helps us grow and repair? |flexed-biceps| Fish | Lollipops | Fizzy drinks
Which food is good for energy? |person-running| Pasta | Lettuce | Water
Which food helps make strong bones? |bone| Milk | Crisps | Jam
Who can make their own food? || Plants | Animals | People
Which drink is best for our bodies? |droplet| Water | Cola | Milkshake
What should we eat only a little of? || Sweets | Vegetables | Beans`)},
 {t:'Skeletons and muscles',game:'run',tip:'Your skeleton supports you, protects you and helps you move.',pic:'bone',q:bank(`
What do ribs protect? |bone| Heart and lungs | Feet | Ears
What does the skull protect? |skull| Brain | Stomach | Knees
What pulls on bones to make you move? |flexed-biceps| Muscles | Hair | Skin
Which animal has no bones? || Worm | Dog | Fish
Which animal has its skeleton on the outside? || Crab | Cat | Frog
What is a skeleton for? || Support and movement | Tasting | Hearing
Where two bones meet is called a... || joint | nail | lung`)},
 {t:'Rocks and fossils',game:'river',tip:'Fossils are made when living things are trapped in rock for a very long time.',pic:'rock',q:bank(`
What is a fossil? |sauropod| Remains of a living thing in rock | A new kind of plastic | A sleeping animal
What is soil made from? |worm| Tiny rocks and dead plants | Metal and glass | Only water
Which rock is soft and white and can be used to write? || Chalk | Granite | Slate
Which rock floats because it is full of air holes? || Pumice | Granite | Marble
A rock that lets water soak in is... |droplet| permeable | magnetic | shiny
Which rock was used for roofs because it splits into flat sheets? |house| Slate | Chalk | Pumice
Which hard, speckled rock is often used for worktops? || Granite | Chalk | Sand`)},
 {t:'Light and shadows',game:'pop',tip:'We need light to see. A shadow forms when something blocks the light.',pic:'flashlight',q:bank(`
What is darkness? |new-moon| No light | Black paint | A cold wind
Which one is a source of light? || The Sun | A mirror | A window
Which one reflects light best? || Mirror | Black cloth | Wood
What makes a shadow? || Something blocks light | Something is wet | Something is loud
Move closer to the torch and your shadow gets... |flashlight| bigger | smaller | greener
How do we protect our eyes from the Sun? |sun| Wear sunglasses | Look straight at it | Open them wide
When are shadows shortest? |sun| Midday | Early morning | Evening`)},
 {t:'Forces and surfaces',game:'run',tip:'Rough surfaces slow things down more than smooth ones.',pic:'ice-skate',q:bank(`
A push or a pull is called a... || force | shadow | fossil
Where would a toy car go furthest? |automobile| Smooth floor | Thick carpet | Long grass
Which force slows things that rub together? || Friction | Light | Sound
Opening a drawer towards you is a... || pull | push | twist
Kicking a ball is a... |soccer-ball| push | pull | squash
Why do walking boots have rough soles? || To grip | To float | To shine
Why is ice easy to slide on? |ice-skate| It is smooth | It is rough | It is warm`)},
 {t:'Magnets',game:'river',tip:'Opposite poles attract. The same poles repel.',pic:'magnet',q:[...bank(`
Which object will a magnet attract? |magnet| Iron nail | Wooden spoon | Plastic cup
Which material is magnetic? |magnet| Steel | Glass | Paper
What are the two ends of a magnet called? |magnet| Poles | Points | Tips
Can a magnet pull without touching? |magnet| Yes | No, never | Only in water
Which object will a magnet not attract? |magnet| Rubber | Steel pin | Iron key`),
   {q:'What will these magnets do?',pic:magnets('NS','NS'),a:'Attract',w:['Repel','Nothing']},{q:'What will these magnets do?',pic:magnets('NS','SN'),a:'Repel',w:['Attract','Nothing']},{q:'What will these magnets do now?',pic:magnets('SN','NS'),a:'Repel',w:['Attract','Melt']}]}
];

const history = [
 {t:'The Stone Age',game:'run',tip:'In the Stone Age people made tools from stone, bone and wood.',pic:'rock',q:bank(`
What were most Stone Age tools made from? |rock| Stone | Plastic | Steel
How did early Stone Age people get food? |bow-and-arrow| Hunting and gathering | Shopping | Ordering it
What did people paint on cave walls? |ox| Animals | Cars | Computers
What kept Stone Age people warm? || Fire and animal skins | Radiators | Electric blankets
Skara Brae is a Stone Age village in... || Scotland | Egypt | Spain
What did people start to do in the New Stone Age? |sheaf-of-rice| Farm | Drive | Fly
Which huge stone circle is in Wiltshire? || Stonehenge | Big Ben | Hadrian’s Wall`)},
 {t:'Bronze Age and Iron Age',game:'river',tip:'First stone, then bronze, then iron.',pic:'axe',q:bank(`
Which came first? || Stone Age | Bronze Age | Iron Age
Which came last? || Iron Age | Stone Age | Bronze Age
Bronze is made by mixing copper and... || tin | gold | wood
Why was iron good for tools? |axe| It was strong | It was soft | It was edible
What was an Iron Age hill fort for? || Keeping people safe | Playing football | Keeping fish
What shape were many Iron Age houses? |house| Round | Star-shaped | Triangular
Who studies objects dug from the ground? |bone| Archaeologist | Dentist | Pilot`)},
 {t:'The Romans in Britain',game:'pop',tip:'The Romans invaded Britain in AD 43 and stayed for more than 300 years.',pic:'shield',q:bank(`
Which language did the Romans speak? |scroll| Latin | French | Welsh
Which emperor ordered the invasion in AD 43? || Claudius | Nero | Hadrian
Which queen fought against the Romans? |crown| Boudica | Victoria | Elizabeth
Who built a long wall across northern Britain? |brick| Hadrian | Henry VIII | Alfred
What were Roman roads famous for? || Being straight | Being purple | Being underwater
What was a Roman soldier called? |shield| Legionary | Knight | Pirate
Where did Romans go to wash and meet friends? |bathtub| Baths | Cinema | Airport`)},
 {t:'Ancient Egypt',game:'run',tip:'Ancient Egypt grew along the River Nile.',pic:'camel',q:bank(`
Which river runs through Egypt? |camel| Nile | Thames | Amazon
What was an Egyptian king called? |crown| Pharaoh | Emperor | Mayor
What were the pyramids? |desert| Tombs | Schools | Shops
What was Egyptian picture writing called? |scroll| Hieroglyphs | Emails | Braille
What did Egyptians write on? |scroll| Papyrus | Plastic | Cardboard
A body wrapped to be kept is a... || mummy | statue | fossil
Which young pharaoh’s tomb was found in 1922? || Tutankhamun | Julius Caesar | Alfred`)},
 {t:'Putting history in order',game:'river',tip:'BC means before Christ. AD counts the years after.',pic:'hourglass-not-done',q:bank(`
Which happened first? || Stone Age | Romans in Britain | Vikings
Who came to Britain after the Romans left? || Anglo-Saxons | Ancient Egyptians | Cave painters
How many years are in a century? || 100 | 10 | 1,000
How many years are in a decade? || 10 | 100 | 5
A line that shows events in order is a... || timeline | skyline | clothesline
Which of these is the oldest? || Stone axe | Steam train | Mobile phone
Vikings sailed to Britain in... |sailboat| longships | submarines | canoes`)}
];

const geography = [
 {t:'The United Kingdom',game:'run',tip:'England, Scotland, Wales and Northern Ireland make the United Kingdom.',pic:'castle',q:bank(`
What is the capital of England? || London | Leeds | Bristol
What is the capital of Scotland? |castle| Edinburgh | Glasgow | York
What is the capital of Wales? || Cardiff | Swansea | Dover
What is the capital of Northern Ireland? || Belfast | Dublin | Derby
How many countries are in the UK? || 4 | 3 | 5
What is the highest mountain in the UK? |mountain| Ben Nevis | Snowdon | Scafell Pike
Which river flows through London? || Thames | Severn | Mersey`)},
 {t:'Maps and compasses',game:'pop',tip:'Never Eat Shredded Wheat: North, East, South, West.',pic:'compass',q:bank(`
Which direction is opposite north? |compass| South | East | West
Which direction is opposite east? |compass| West | North | South
What is between north and east? |compass| North-east | South-west | North-west
What is between south and west? |compass| South-west | North-east | South-east
What explains the symbols on a map? |world-map| The key | The title | The cover
A book of maps is called an... |books| atlas | album | essay
What is a round model of the Earth? |globe-showing-europe-africa| Globe | Cube | Atlas
How many points do we learn on a compass in Years 3 to 6? |compass| 8 | 3 | 5`)},
 {t:'Europe and the world',game:'pairs',tip:'Match each country with its capital city.',pic:'globe-showing-europe-africa',pairs:words2(`France:Paris,Spain:Madrid,Italy:Rome,Germany:Berlin,Greece:Athens,Ireland:Dublin,Portugal:Lisbon,Poland:Warsaw,Norway:Oslo,Russia:Moscow`),q:bank(`
Which continent is the UK in? || Europe | Asia | Africa
Which country is in South America? || Brazil | Spain | Canada
Which country is in North America? || Canada | Italy | Egypt
What is the capital of France? || Paris | Rome | Madrid`)},
 {t:'Volcanoes, mountains and rivers',game:'river',tip:'A volcano is an opening where hot melted rock can come out.',pic:'volcano',q:bank(`
Hot melted rock above the ground is called... |volcano| lava | chalk | steam
The top of a volcano has a... |volcano| crater | harbour | branch
What happens in an earthquake? || The ground shakes | It snows | The sea freezes
Where does a river start? || Its source | Its mouth | Its bank
Where does a river meet the sea? || Its mouth | Its source | Its bed
Water turning into gas in the air is... |sun| evaporation | freezing | digging
Clouds drop water as rain. This is... |cloud-with-rain| precipitation | pollination | friction`)},
 {t:'Climate and the Equator',game:'run',tip:'The Equator is an imaginary line round the middle of the Earth.',pic:'globe-showing-americas',q:bank(`
What is the weather usually like near the Equator? |sun| Hot | Icy | Snowy
Which place is very cold? |snowflake| The Arctic | The Sahara | The Amazon
Which place is very dry? || A desert | A rainforest | A lake
Which half of the Earth is the UK in? || Northern Hemisphere | Southern Hemisphere | Eastern Pole
Why do we have day and night? |crescent-moon| The Earth spins | The Sun goes out | Clouds cover us
A place where many people live and work is a... |office-building| city | field | cliff
Which place has tall trees, rain and heat? |parrot| Rainforest | Desert | Arctic`)}
];

const computing = [
 {t:'Algorithms and order',game:'run',tip:'An algorithm is a list of steps in the right order.',pic:'robot',q:bank(`
What is an algorithm? |robot| Steps to do a task | A computer game | A kind of mouse
Making toast: what comes first? |bread| Put bread in the toaster | Spread butter | Eat it
Doing steps one after another is a... || sequence | password | printer
A robot turns right four times. Where does it face? |robot| The same way as before | Backwards | Up
Forward, forward, turn left. How many commands? |robot| 3 | 2 | 1
Commands written for a computer make a... |laptop| program | poster | parcel
Finding and fixing mistakes in code is... |bug| debugging | drawing | deleting`)},
 {t:'Loops and choices',game:'river',tip:'A loop repeats. If lets the program choose.',pic:'laptop',q:bank(`
Which command repeats steps? || Repeat | Stop | Delete
Repeat 4 times: clap. How many claps? || 4 | 1 | 5
Repeat 3 times: hop, hop. How many hops? |rabbit| 6 | 3 | 2
If it is raining, take an umbrella. It is sunny. What do you do? |sun| Leave the umbrella | Take the umbrella | Stay in bed
To draw a square, repeat forward and turn how many times? || 4 | 3 | 6
What can store a score in a game? |joystick| A variable | A speaker | A cable
Which one is an input? |keyboard| Keyboard | Screen | Speaker
Which one is an output? |printer| Printer | Mouse | Keyboard`)},
 {t:'The internet and searching',game:'pop',tip:'Not everything online is true. Check more than one place.',pic:'globe-with-meridians',q:bank(`
What is the internet? |globe-with-meridians| Computers joined around the world | One big book | A TV channel
What do we use to find web pages? || Search engine | Calculator | Clock
Which search is best to learn what foxes eat? |fox| what do foxes eat | animals | red
Is everything online true? || No, check it | Yes, always | Yes, on Mondays
Which one joins computers together? || A network | A pencil | A shelf
What is an email? |e-mail| A message sent online | A kind of paint | A computer part
What do you click to open another page? || A link | A plug | A wire`)},
 {t:'Staying safe online',game:'run',tip:'Keep private things private, be kind, and tell an adult if you feel worried.',pic:'locked',q:bank(`
Who should know your password? |locked| You and your parent or carer | Your whole class | Everyone online
A stranger online asks where you live. What do you do? || Do not reply and tell an adult | Tell them | Send a map
Something online upsets you. What do you do? || Tell a trusted adult | Keep it secret | Send it to friends
What is a strong password? |key| Hard to guess | Your first name | 1234
How should we write to others online? || Kindly | Rudely | In anger
Before you share a photo of a friend, you should... |camera| ask them | post it fast | add their address
A pop-up says you won a prize. What do you do? |wrapped-gift| Do not click, ask an adult | Click it | Type your address`)}
];

const art = [
 {t:'Mixing colours',game:'pop',tip:'Red, yellow and blue are the primary colours.',pic:'artist-palette',q:[
   {q:'What do these two colours make?',pic:swatch('#f5d312','#2b62d9'),a:'Green',w:['Purple','Orange']},{q:'What do these two colours make?',pic:swatch('#e0252f','#f5d312'),a:'Orange',w:['Green','Purple']},{q:'What do these two colours make?',pic:swatch('#e0252f','#2b62d9'),a:'Purple',w:['Green','Orange']},{q:'Red and white paint make...',pic:swatch('#e0252f','#ffffff'),a:'Pink',w:['Grey','Brown']},
   ...bank(`
Which one is a primary colour? |artist-palette| Blue | Green | Pink
Which one is a warm colour? |fire| Orange | Blue | Green
Which one is a cool colour? |snowflake| Blue | Red | Orange
What do you add to make a colour darker? |artist-palette| A little black | White | Water only`)]},
 {t:'Drawing, clay and patterns',game:'run',tip:'Artists use a sketchbook to try ideas and look again.',pic:'pencil',q:[...bank(`
Where do artists collect and try out ideas? |pencil| Sketchbook | Lunchbox | Phone book
Adding light and dark to a drawing is called... |pencil| shading | gluing | folding
A work of art you can walk around is a... || sculpture | sketch | photograph
Which one can you squash and shape? || Clay | Glass | Slate
Lots of small pieces stuck to make a picture is a... || mosaic | shadow | statue
A picture an artist makes of a person is a... || portrait | landscape | map
A picture of hills, fields or the sea is a... |mountain| landscape | portrait | pattern`),{q:'Both sides match. What is this called?',pic:sym('butterfly'),a:'Symmetry',w:['Shading','Weaving']}]},
 {t:'Great artists',game:'river',tip:'We can learn from artists, architects and designers of the past.',pic:'framed-picture',q:bank(`
Who painted Sunflowers? |sunflower| Vincent van Gogh | Isaac Newton | William Shakespeare
Who painted the Mona Lisa? |framed-picture| Leonardo da Vinci | Claude Monet | Banksy
Who is famous for painting water lilies? || Claude Monet | Henry Moore | Pablo Picasso
Henry Moore was famous for making... || sculptures | cakes | songs
Who designs buildings? |office-building| Architect | Baker | Pilot
Where can we go to see paintings? |framed-picture| Art gallery | Garage | Swimming pool
William Morris designed beautiful... |rose| wallpaper | rockets | robots`)}
];

const dt = [
 {t:'Design and make',game:'run',tip:'Design it, make it, test it, then make it better.',pic:'hammer-and-wrench',q:bank(`
What should you do before you make something? |pencil| Draw a design | Paint it | Sell it
Which tool cuts paper? |scissors| Scissors | Ruler | Glue
Which tool measures length? |straight-ruler| Ruler | Hammer | Spoon
You made a toy boat. How do you test it? |sailboat| Put it in water | Put it in bed | Hide it
Which material is best for a raincoat? |cloud-with-rain| Waterproof fabric | Paper | Wool
A model made to try out an idea is a... || prototype | portrait | password
Which shape makes a frame strong? || Triangle | Circle | Star`)},
 {t:'Levers, gears and circuits',game:'river',tip:'Levers, wheels and gears help us to move things.',pic:'gear',q:bank(`
Wheels with teeth that turn each other are... |gear| gears | levers | springs
A see-saw is a kind of... || lever | gear | circuit
What does a wheel turn on? |wheel| An axle | A hinge | A lid
What gives power in a small circuit? |battery| Battery | Paper | Wool
What turns a light on and off? |light-bulb| Switch | Wheel | Spoon
What must a circuit be for the bulb to light? |light-bulb| Complete | Broken | Wet
Which one is safe? || Asking an adult about plugs | Touching a socket | Cutting a wire`)},
 {t:'Cooking and healthy food',game:'pop',tip:'Eat many kinds of food, with plenty of fruit and vegetables.',pic:'cooking',q:bank(`
What do you do first when you cook? |soap| Wash your hands | Eat dessert | Turn on the TV
Which food grows under the ground? || Potato | Apple | Tomato
Which food comes from a hen? || Egg | Cheese | Bread
What is bread made from? |bread| Flour | Milk | Eggs only
Which fruit is ripe in Britain in summer? || Strawberry | Mango | Banana
What is cheese made from? |cheese-wedge| Milk | Flour | Fish
How many portions of fruit and vegetables should we aim for each day? |red-apple| 5 | 1 | 0`)}
];

const noteName = {crotchet:'Crotchet',minim:'Minim',semibreve:'Semibreve',quavers:'Pair of quavers'};
const music = [
 {t:'Instruments',game:'pairs',tip:'Match each instrument with its name.',pic:'violin',pairs:pairs(`violin:violin,trumpet:trumpet,guitar:guitar,drum:drum,flute:flute,saxophone:saxophone,maracas:maracas,musical-keyboard:keyboard`),q:bank(`
Which family is the violin in? |violin| Strings | Brass | Percussion
Which family is the trumpet in? |trumpet| Brass | Strings | Percussion
Which family is the drum in? |drum| Percussion | Brass | Strings
Which family is the flute in? |flute| Woodwind | Brass | Strings`)},
 {t:'Loud, soft, fast, slow',game:'pop',tip:'Pitch is high or low. Tempo is fast or slow. Dynamics are loud or quiet.',pic:'musical-notes',q:bank(`
What is tempo? |musical-notes| How fast or slow | How loud | How high
What is pitch? |musical-notes| How high or low | How fast | How long
What are dynamics? |musical-notes| How loud or quiet | How high | How old
What does forte mean? || Loud | Quiet | Slow
What does piano mean in music? |musical-keyboard| Quiet | Loud | Fast
What is the steady tick in music called? |drum| The beat | The tune | The words
Which animal sounds lowest? || Elephant | Mouse | Small bird`)},
 {t:'Reading notes',game:'run',tip:'A crotchet lasts 1 beat. A minim lasts 2. A semibreve lasts 4.',pic:()=>note('crotchet'),make:()=>pick([
   ()=>{ const k=pick(Object.keys(noteName)),o=shuf(Object.keys(noteName).filter(x=>x!==k)).slice(0,2); return {q:'What is this note called?',pic:note(k),a:noteName[k],w:o.map(x=>noteName[x])} },
   ()=>{ const [k,n]=pick([['crotchet',1],['minim',2],['semibreve',4]]); return {q:'How many beats does this last?',pic:note(k),a:n,w:[1,2,4].filter(x=>x!==n)} },
   ()=>pick([{q:'How many lines are in a stave?',a:5,w:[4,6]},{q:'When we do not play or sing, we have a...',a:'rest',w:['beat','tune']},{q:'Two crotchets last as long as one...',pic:note('crotchet'),a:'Minim',w:['Quaver','Semibreve']}])])()},
 {t:'Singing and composers',game:'river',tip:'A composer writes music.',pic:'microphone',q:bank(`
Who writes music? |musical-notes| Composer | Conductor | Carpenter
Who leads an orchestra? |violin| Conductor | Goalkeeper | Farmer
A group of people who sing together is a... |microphone| choir | team | crew
Which one was a famous composer? || Mozart | Picasso | Einstein
Making up music as you play is... |guitar| improvising | copying | sleeping
A pattern that repeats over and over is an... || ostinato | orchestra | octopus
Two people singing together is a... || duet | solo | trio`)}
];

const pe = [
 {t:'Moving well',game:'pop',tip:'Warm up first, then move with control.',pic:'person-running',q:bank(`
Why do we warm up? |person-running| To get muscles ready | To get cold | To fall asleep
What happens to your heart when you run? |person-running| It beats faster | It stops | It beats slower
When you catch a ball, you should... |basketball| watch the ball | shut your eyes | look away
How should you land from a jump? || Bend your knees | Lock your knees | On your head
Holding still on one foot is a... || balance | throw | sprint
What should you drink after exercise? |droplet| Water | Vinegar | Hot soup
Moves joined together in gymnastics make a... |person-cartwheeling| sequence | goal | wicket`)},
 {t:'Games and teams',game:'run',tip:'Attack to score. Defend to stop the other team.',pic:'soccer-ball',q:bank(`
Trying to score is called... |soccer-ball| attacking | defending | resting
Stopping the other team scoring is... || defending | attacking | cheering
Which sport uses a bat and wickets? |cricket-game| Cricket | Netball | Swimming
Which sport uses a racket? |tennis| Tennis | Football | Rugby
How should we treat the other team? || With respect | With shouting | We ignore them
Your team loses. What do you say? || Well played | That is unfair | Go away
You are not near the goal. What can you do? |soccer-ball| Pass the ball | Hide the ball | Sit down`)},
 {t:'Dance, outdoors and water',game:'river',tip:'Only swim where a grown-up or lifeguard is watching.',pic:'person-swimming',q:bank(`
How far should children be able to swim by the end of Year 6? |person-swimming| 25 metres | 1 metre | 1 mile
Which one is a swimming stroke? |person-swimming| Backstroke | Cartwheel | Sprint
Someone falls in deep water. What do you do first? || Shout for help | Jump in | Walk away
Finding your way with a map and compass is... |compass| orienteering | gymnastics | tennis
What helps dancers move together? |musical-notes| The beat | The wind | The floor colour
Beating your own best score is a... |sports-medal| personal best | penalty | tie
On a walk in the woods, you should... |evergreen-tree| stay with your group | run off alone | turn back in secret`)}
];

const french = [
 {t:'Bonjour!',game:'run',tip:'Bonjour means hello. Merci means thank you.',pic:'waving-hand',q:bank(`
What does bonjour mean? |waving-hand| Hello | Goodbye | Please
What does au revoir mean? |waving-hand| Goodbye | Hello | Sorry
What does merci mean? || Thank you | Please | No
What does s’il vous plaît mean? || Please | Thank you | Yes
What does oui mean? || Yes | No | Maybe
What does non mean? || No | Yes | Hello
How do you say My name is Zoe? || Je m’appelle Zoe | Bonjour Zoe | Merci Zoe
What does Ça va? mean? || How are you? | Where are you? | Who are you?`)},
 {t:'Numbers 1 to 12',game:'pairs',tip:'Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze.',pic:'input-numbers',pairs:words2(`un:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12`),q:bank(`
What is trois? || 3 | 2 | 13
What is huit? || 8 | 6 | 9
What is cinq? || 5 | 4 | 7
deux + deux = ? || quatre | trois | six`)},
 {t:'Colours',game:'pop',tip:'Rouge is red, bleu is blue, vert is green, jaune is yellow.',pic:'artist-palette',q:[['Rouge','#e0252f'],['Bleu','#2b62d9'],['Vert','#2f9e4a'],['Jaune','#f5d312'],['Noir','#1d1a22'],['Blanc','#ffffff'],['Orange','#ff8a1e'],['Rose','#ff8fc0']].map(([a,x],i,l)=>({q:'Which French word is this colour?',pic:swatch(x),a,w:[l[(i+3)%8][0],l[(i+5)%8][0]]}))},
 {t:'Animals',game:'pairs',tip:'Un is for masculine words and une is for feminine words.',pic:'cat',pairs:pairs(`cat:un chat,dog:un chien,rabbit:un lapin,fish:un poisson,horse:un cheval,cow:une vache,bird:un oiseau,mouse:une souris,snake:un serpent`),q:bank(`
What is un chien? || a dog | a cat | a fish
What is un chat? || a cat | a dog | a horse
What is un poisson? || a fish | a bird | a cow
What does J’ai un lapin mean? |rabbit| I have a rabbit | I like rabbits | I see a rabbit`)},
 {t:'Family and food',game:'river',tip:'J’aime means I like. Je n’aime pas means I do not like.',pic:'baguette-bread',q:bank(`
What does ma mère mean? |woman| my mother | my sister | my aunt
What does mon père mean? |man| my father | my brother | my uncle
What does mon frère mean? |boy| my brother | my father | my friend
What does ma sœur mean? |girl| my sister | my mother | my cousin
What is le pain? |cooking| bread | cheese | milk
What is une pomme? || an apple | a potato | a pear
What does J’aime le fromage mean? |cheese-wedge| I like cheese | I hate cheese | I have cheese
What does Je n’aime pas mean? || I do not like | I like | I have`)}
];

const re = [
 {t:'Special places',game:'pairs',tip:'Many people have a special place to pray, sing or be quiet together.',pic:'church',pairs:pairs(`church:Church,mosque:Mosque,synagogue:Synagogue,hindu-temple:Mandir,candle:Candle,open-book:Holy book`),q:bank(`
Where do many Christians worship? || Church | Mosque | Mandir
Where do many Muslims worship? || Mosque | Church | Synagogue
Where do many Jews worship? || Synagogue | Gurdwara | Church
Where do many Hindus worship? || Mandir | Church | Mosque
Where do many Sikhs worship? || Gurdwara | Synagogue | Church`)},
 {t:'Festivals',game:'run',tip:'Different families celebrate different festivals.',pic:'diya-lamp',q:bank(`
Which festival remembers the birth of Jesus? |christmas-tree| Christmas | Diwali | Eid
Which Christian festival comes in spring? |hatching-chick| Easter | Diwali | Hanukkah
Which festival comes at the end of Ramadan? |crescent-moon| Eid al-Fitr | Easter | Vaisakhi
Which festival of light is important to Hindus? |diya-lamp| Diwali | Christmas | Eid
Which Jewish festival lights candles for eight days? |menorah| Hanukkah | Holi | Easter
Which festival is important to Sikhs in April? || Vaisakhi | Christmas | Hanukkah
Which festival remembers the birth of the Buddha? || Wesak | Easter | Eid`)},
 {t:'Stories, books and respect',game:'river',tip:'We may believe different things and still be good friends.',pic:'handshake',q:bank(`
What is the Christian holy book? |open-book| Bible | Qur’an | Torah
What is the Muslim holy book? |open-book| Qur’an | Bible | Vedas
Which scroll is read in a synagogue? |scroll| Torah | Bible | Menu
What is the Sikh holy book? |open-book| Guru Granth Sahib | Bible | Torah
Your friend does not eat a food because of their faith. You... || respect it | tease them | hide the food
How do we behave in a place of worship? || Quietly and politely | Loudly | We run about
Treat others as... || you want to be treated | you like today | they are small`)}
];
GRADE_LEVELS[3] = {english, maths, science, history, geography, computing, art, dt, music, pe, french, re};
}
