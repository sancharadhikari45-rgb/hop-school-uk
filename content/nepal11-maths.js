/* NEPAL CLASS 11 MATHS, a whole school year: 32 weeks, five lessons in every week.
   Follows the eight units of the government maths curriculum for Class 11. Never move a week: saved progress uses its number. */
COURSE[111] = {};
{
const {wk:week,back} = KIT.NP(111,'maths');
const {R,pick,shuf,num,how,S,I,pie} = KIT;
/* sin, cos, tan and log are written in capitals inside Nepali text */
const up = s => String(s).replace(/\b(sin|cos|tan|log|lim)\b/g,x => x.toUpperCase()), two = x => Array.isArray(x) ? [x[0],up(x[1])] : up(x) === String(x) ? x : [x,up(x)];
const cells = s => s.replace(/[^|\n]+/g,x => / ~ /.test(x) ? x.split(" ~ ").map((y,i) => i ? up(y) : y).join(" ~ ") : up(x) === x ? x : `${x.trimEnd()} ~ ${up(x.trim())} `);
const wk = (t,tip,pic,p) => week(t,tip.split(' ~ ').map((y,i) => i ? up(y) : y).join(' ~ '),pic,{...p, ...(p.f ? {f:cells(p.f)} : {}), ...(p.s ? {s:p.s} : {})});
const n = (q,a,steps,h,pic,f) => { const x = how(num(two(q),a,steps,pic,f),h.map(two)); return x };
/* the first two wrong answers that differ from each other and from the right one */
const c = (q,a,w,h,pic) => { const s = new Set([String(a)]); return how({q:two(q),a:two(a),w:w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2).map(two),pic},h.map(two)) };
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
const rect = (a,b) => S(180,116,`<rect x="34" y="12" width="130" height="72" fill="#8fd3f0" stroke="${I}" stroke-width="4"/>`+txt(99,111,a)+txt(17,54,b));
const grid = (x,y) => S(170,170,Array.from({length:9},(_,i) => `<path d="M${5+i*20} 5V165M5 ${5+i*20}H165" stroke="#d9c3e6" stroke-width="1.5"/>`).join('')+`<path d="M85 5V165M5 85H165" stroke="${I}" stroke-width="4"/>`+txt(159,80,'x',14)+txt(94,16,'y',14)+`<circle cx="${85+x*20}" cy="${85-y*20}" r="7" fill="#e8476f" stroke="${I}" stroke-width="3"/>`);
const bars = v => S(200,140,[0,1,2,3,4,5,6].map(i => `<path d="M34 ${111-i*16}H194" stroke="#d9c3e6" stroke-width="1.5"/><text x="29" y="${115-i*16}" font-size="12" font-weight="800" text-anchor="end" fill="${I}">${i*5}</text>`).join('')+v.map((x,i) => `<rect x="${42+i*39}" y="${111-x*16}" width="26" height="${x*16}" rx="3" fill="${['#ff8a3d','#23a9d8','#e8476f','#58a845'][i]}"/>`+txt(55+i*39,131,'ABCD'[i])).join(''));

const U = k => String(k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const cm = x => [`${x} cm`,`${x} सेमी`];
/* two parallel lines cut by a third; a at the top right, ? somewhere below */
const par2 = (a,where) => { const t = Math.tan(a*Math.PI/180), X = y => 100-(y-70)/t, p = where === 'corr' ? [X(105)+20,99] : where === 'alt' ? [X(105)-20,99] : [X(105)+22,124];
  return S(200,140,`<path d="M10 40H190M10 105H190" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M${X(8)} 8L${X(134)} 134" stroke="#e8476f" stroke-width="5" stroke-linecap="round"/>`+(where === 'alt' ? txt(X(40)+24,57,`${180-a}°`,14)+txt(X(105)-20,99,'?',18) : txt(X(40)+26,34,`${a}°`,14)+txt(p[0],p[1],'?',18))) };
/* a line graph of five days */
const graph = v => S(210,140,[0,1,2,3,4,5,6].map(i => `<path d="M34 ${111-i*16}H200" stroke="#d9c3e6" stroke-width="1.5"/><text x="29" y="${115-i*16}" font-size="12" font-weight="800" text-anchor="end" fill="${I}">${i*5}</text>`).join('')+`<path d="M${v.map((x,i) => `${50+i*34} ${111-x*16}`).join('L')}" fill="none" stroke="#e8476f" stroke-width="4"/>`+v.map((x,i) => `<circle cx="${50+i*34}" cy="${111-x*16}" r="5" fill="#ff8a3d" stroke="${I}" stroke-width="2"/>`+txt(50+i*34,131,'ABCDE'[i],14)).join(''));

/* + 3 or − 3 inside an expression */
const sg = x => x < 0 ? ` − ${-x}` : ` + ${x}`;
/* 3x, x or −x inside an expression */
const sx = x => (x < 0 ? ' − ' : ' + ')+(Math.abs(x) === 1 ? '' : Math.abs(x))+'x';
/* two overlapping circles with three numbers */
const venn = (a,b,d) => S(220,130,`<rect x="4" y="4" width="212" height="122" rx="6" fill="#fff8ea" stroke="${I}" stroke-width="3"/><circle cx="86" cy="68" r="46" fill="#8fd3f0" fill-opacity=".7" stroke="${I}" stroke-width="3"/><circle cx="134" cy="68" r="46" fill="#ffb27a" fill-opacity=".7" stroke="${I}" stroke-width="3"/>`+txt(64,74,a)+txt(111,74,b)+txt(156,74,d)+txt(34,28,'A',15)+txt(186,28,'B',15));
/* a triangle with a right angle */
const rt = (a,b,h) => S(190,140,`<path d="M40 14V111H160Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M40 96H54V111" fill="none" stroke="${I}" stroke-width="3"/>`+txt(20,68,a)+txt(98,131,b)+txt(120,54,h));
const circ = t => S(140,140,`<circle cx="70" cy="70" r="58" fill="#ffd97a" stroke="${I}" stroke-width="4"/><path d="M70 70H128" stroke="${I}" stroke-width="4"/><circle cx="70" cy="70" r="4" fill="${I}"/>`+txt(98,62,t));
const pt = (x,y) => `(${neg(x)}, ${neg(y)})`;
const cm2 = x => [`${x} cm²`,`${x} वर्ग सेमी`];

/* three circles in a box, for sets */
const three = S(210,150,`<rect x="4" y="4" width="202" height="142" rx="6" fill="#fff8ea" stroke="${I}" stroke-width="3"/><circle cx="82" cy="58" r="42" fill="#8fd3f0" fill-opacity=".6" stroke="${I}" stroke-width="3"/><circle cx="128" cy="58" r="42" fill="#ffb27a" fill-opacity=".6" stroke="${I}" stroke-width="3"/><circle cx="105" cy="96" r="42" fill="#c9ecb4" fill-opacity=".6" stroke="${I}" stroke-width="3"/>`+txt(52,48,'A')+txt(158,48,'B')+txt(105,130,'C'));
/* a right triangle with an angle at the bottom right */
const tri = (a,b,h,t='θ') => S(190,140,`<path d="M40 14V111H160Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M40 96H54V111" fill="none" stroke="${I}" stroke-width="3"/>`+txt(20,68,a)+txt(98,131,b)+txt(122,54,h)+txt(132,105,t,15));
/* a cylinder with its radius and height */
const cyl = (r,h) => S(170,140,`<path d="M30 28V108A50 16 0 0 0 130 108V28" fill="#8fd3f0" stroke="${I}" stroke-width="4"/><ellipse cx="80" cy="28" rx="50" ry="16" fill="#d6effa" stroke="${I}" stroke-width="4"/><path d="M80 28H130" stroke="${I}" stroke-width="3"/>`+txt(100,24,r,13)+txt(152,74,h,14));
/* a circle with a chord and the line from its centre */
const chord = (r,d,h) => S(160,150,`<circle cx="80" cy="72" r="62" fill="#ffd97a" stroke="${I}" stroke-width="4"/><path d="M29 107H131M80 72V107M80 72L131 107" stroke="${I}" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="72" r="4" fill="${I}"/>`+txt(118,82,r,14)+txt(66,95,d,14)+txt(80,127,h,14));
const cm3 = x => [`${x} cm³`,`${x} घन सेमी`], m2 = x => [`${x} m²`,`${x} वर्ग मिटर`];

/* a square pyramid with its base, height and slant height */
const pyr = (a,h,l) => S(190,150,`<path d="M20 112L70 134H168L120 92Z" fill="#ffd97a" stroke="${I}" stroke-width="3" stroke-linejoin="round"/><path d="M94 10L20 112L70 134Z" fill="#ffb27a" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M94 10L70 134H168Z" fill="#ffd97a" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M94 10V113M94 10L119 134" stroke="${I}" stroke-width="3" stroke-dasharray="6 5"/>`+txt(119,148,a,14)+txt(82,86,h,14)+txt(128,92,l,14));
const cone = (r,h,l) => S(170,150,`<path d="M85 10L25 116A60 18 0 0 0 145 116Z" fill="#ffb27a" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M85 10V116H145" fill="none" stroke="${I}" stroke-width="3" stroke-dasharray="6 5"/>`+txt(112,112,r,14)+txt(70,82,h,14)+txt(132,60,l,14));
/* angles in a circle: centre and edge, or a four-sided shape inside */
const angs = (a,b) => S(160,160,`<circle cx="80" cy="80" r="66" fill="#d6effa" stroke="${I}" stroke-width="4"/><path d="M30 123L80 80L130 123" fill="none" stroke="#e8476f" stroke-width="4"/><path d="M30 123L80 14L130 123" fill="none" stroke="${I}" stroke-width="4"/><circle cx="80" cy="80" r="4" fill="${I}"/>`+txt(80,112,a,15)+txt(80,52,b,15));
const cyc = (a,b) => S(160,160,`<circle cx="80" cy="80" r="66" fill="#d6effa" stroke="${I}" stroke-width="4"/><path d="M40 28L132 40L126 127L22 112Z" fill="#fff8ea" stroke="${I}" stroke-width="4"/>`+txt(56,54,a,15)+txt(108,112,b,15)+txt(32,22,'A',14)+txt(143,38,'B',14)+txt(140,140,'C',14)+txt(12,124,'D',14));
/* looking up at the top of something tall */
const look = (t,h,b) => S(190,140,`<path d="M20 114L150 20V114Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M136 114V100H150" fill="none" stroke="${I}" stroke-width="3"/>`+txt(62,108,t,15)+txt(170,72,h,15)+txt(85,134,b,15));
const yrs = x => [x === 1 ? '1 year' : `${x} years`,`${x} वर्ष`], ppl = x => [`${x} people`,`${x} जना`];
const roots = (a,b) => a === b ? `${neg(a)}` : `${neg(Math.min(a,b))}, ${neg(Math.max(a,b))}`;
/* x² + bx + c from its two roots */
const quad = (p,q) => { const b = -(p+q), d = p*q; return `x²${b ? sx(b) : ''}${d ? sg(d) : ''}` };

/* an answer that may be below zero */
const z = (q,a,h,pic) => c(q,neg(a),shuf([neg(-a),neg(a+1),neg(a-2),neg(a+3)]),h,pic);
const TF = x => x ? ['True','सत्य'] : ['False','असत्य'], maybe = ['Cannot be known','थाहा हुँदैन'];
/* a + bi */
const cx = (a,b) => b === 0 ? neg(a) : `${a ? neg(a)+(b < 0 ? ' − ' : ' + ') : b < 0 ? '−' : ''}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`;
/* ai + bj, a vector */
const vec = (a,b) => `(${neg(a)}, ${neg(b)})`;
/* two rows of a matrix */
const mat = m => m.map(r => `[ ${r.map(neg).join('  ')} ]`).join('\n');
const matw = m => `[${m.map(r => r.map(neg).join(' ')).join(' ; ')}]`;
/* a term such as 6x² */
const tm = (k,p) => p === 0 ? neg(k) : `${k === 1 ? '' : k === -1 ? '−' : neg(k)}x${p === 1 ? '' : U(p)}`;
const TR = [[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]];
/* a triangle named A, B, C with its sides */
const abc = (a,b,d,A='A') => S(200,145,`<path d="M26 116L82 20L176 116Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`+txt(82,15,A,14)+txt(14,130,'B',14)+txt(188,130,'C',14)+txt(101,136,a,14)+txt(146,62,b,14)+txt(38,62,d,14));
const parab = S(170,150,`<path d="M12 75H160M50 6V144" stroke="${I}" stroke-width="3"/><path d="M140 8Q-40 75 140 142" fill="none" stroke="#e8476f" stroke-width="5"/><circle cx="82" cy="75" r="5" fill="#23a9d8" stroke="${I}" stroke-width="2"/>`+txt(88,66,'S',14)+txt(160,68,'x',14)+txt(40,16,'y',14));

COURSE[111].maths = [
/* ---- first term ---- */
wk('Logic and truth tables ~ तर्कशास्त्र र सत्यता तालिका','AND needs both. OR needs one. “If p then q” fails only when p is true and q is false. ~ र: दुवै चाहिन्छ। वा: एउटा भए पुग्छ। “यदि p भए q” p सत्य र q असत्य हुँदा मात्र असत्य।','brain',{m:[
 ()=>{const p=R(0,1),r=R(0,1),k=R(0,3),v=[p&r,p|r,!p||r,p===r][k],s=['∧','∨','⇒','⇔'][k];return c([`p is ${p?'true':'false'} and q is ${r?'true':'false'}. What is p ${s} q?`,`p ${p?'सत्य':'असत्य'} र q ${r?'सत्य':'असत्य'} छ। p ${s} q कति?`],TF(v),[TF(!v),maybe],[[`p ${s} q is ${v?'true':'false'} here.`,`यहाँ p ${s} q ${v?'सत्य':'असत्य'} हुन्छ।`]])},
 ()=>{const p=R(0,1),r=R(0,1),k=R(0,1),v=k?!(p&&r):!p&&r;return c([`p is ${p?'true':'false'} and q is ${r?'true':'false'}. What is ${k?'∼(p ∧ q)':'∼p ∧ q'}?`,`p ${p?'सत्य':'असत्य'} र q ${r?'सत्य':'असत्य'} छ। ${k?'∼(p ∧ q)':'∼p ∧ q'} कति?`],TF(v),[TF(!v),maybe],[['Work out the inside, then change it with ∼.','पहिले भित्रको निकाल, अनि ∼ ले उल्टाऊ।']])}],f:`
Which one is a statement in logic? ~ तर्कशास्त्रमा कथन कुन हो? || 7 is a prime number ~ 7 रूढ संख्या हो | Close the door ~ ढोका लगाऊ | How are you? ~ तिमीलाई कस्तो छ?
What does the sign ∧ mean? ~ चिह्न ∧ को अर्थ के हो? || and ~ र | or ~ वा | not ~ होइन
What does the sign ∨ mean? ~ चिह्न ∨ को अर्थ के हो? || or ~ वा | and ~ र | if ~ यदि
How many rows has a truth table for p and q? ~ p र q को सत्यता तालिकामा कति पङ्क्ति हुन्छन्? || 4 | 2 | 8
How many rows has a truth table for p, q and r? ~ p, q र r को सत्यता तालिकामा कति पङ्क्ति हुन्छन्? || 8 | 6 | 3
A statement that is always true is a... ~ सधैँ सत्य हुने कथनलाई के भन्छन्? || Tautology ~ पुनरुक्ति | Contradiction ~ विरोधाभास | Question ~ प्रश्न
A statement that is always false is a... ~ सधैँ असत्य हुने कथनलाई के भन्छन्? || Contradiction ~ विरोधाभास | Tautology ~ पुनरुक्ति | Set ~ समूह`}),
wk('Laws of logic and sets ~ तर्क र समूहका नियम','De Morgan: not (A or B) = not A and not B. ~ डी मोर्गन: (A वा B) होइन = A होइन र B होइन।',()=>venn('A','∩','B'),{f:`
∼(p ∧ q) is the same as... ~ ∼(p ∧ q) केसँग बराबर हुन्छ? || ∼p ∨ ∼q | ∼p ∧ ∼q | p ∨ q
∼(p ∨ q) is the same as... ~ ∼(p ∨ q) केसँग बराबर हुन्छ? || ∼p ∧ ∼q | ∼p ∨ ∼q | p ∧ q
The contrapositive of p ⇒ q is... ~ p ⇒ q को प्रतिधनात्मक रूप कुन हो? || ∼q ⇒ ∼p | q ⇒ p | ∼p ⇒ ∼q
The converse of p ⇒ q is... ~ p ⇒ q को विलोम कुन हो? || q ⇒ p | ∼q ⇒ ∼p | ∼p ⇒ ∼q
The inverse of p ⇒ q is... ~ p ⇒ q को प्रतिलोम कुन हो? || ∼p ⇒ ∼q | q ⇒ p | ∼q ⇒ ∼p
(A ∪ B)′ equals... ~ (A ∪ B)′ केसँग बराबर हुन्छ? || A′ ∩ B′ | A′ ∪ B′ | A ∩ B
(A ∩ B)′ equals... ~ (A ∩ B)′ केसँग बराबर हुन्छ? || A′ ∪ B′ | A′ ∩ B′ | A ∪ B
A ∪ (B ∩ C) equals... ~ A ∪ (B ∩ C) केसँग बराबर हुन्छ? || (A ∪ B) ∩ (A ∪ C) | (A ∩ B) ∪ (A ∩ C) | (A ∪ B) ∩ C
A ∩ A′ equals... ~ A ∩ A′ केसँग बराबर हुन्छ? || ∅ | A | U
A ∪ A′ equals... ~ A ∪ A′ केसँग बराबर हुन्छ? || U | ∅ | A
A − B is the same as... ~ A − B केसँग बराबर हुन्छ? || A ∩ B′ | A ∪ B | A′ ∩ B`,m:[
 ()=>{const [x,y,u,v,w]=few(5,1,12).sort((a,b)=>a-b),A=[x,y,u],B=[y,u,v,w];return c([`A = ${set(A)} and B = ${set(B)}. What is A − B?`,`A = ${set(A)} र B = ${set(B)}। A − B कति?`],set([x]),[set([y,u]),set([v,w])],[['Keep what is in A but not in B.','A मा भएका तर B मा नभएका राख।']])},
 ()=>{const [x,y,u,v,w]=few(5,1,12).sort((a,b)=>a-b),A=[x,y,u],B=[y,u,v,w];return c([`A = ${set(A)} and B = ${set(B)}. What is A Δ B?`,`A = ${set(A)} र B = ${set(B)}। A Δ B कति?`],set([x,v,w]),[set([y,u]),set([x])],[['Keep what is in just one of the two.','ठीक एउटामा मात्र भएका राख।']])}]}),
wk('Real numbers and absolute value ~ वास्तविक संख्या र निरपेक्ष मान','|x| is the distance from 0, so it is never negative. ~ |x| भनेको 0 देखिको दूरी हो, त्यसैले ऋणात्मक हुँदैन।',()=>line(-3),{m:[
 ()=>{const a=R(2,9),b=R(10,20);return n([`What is |${a} − ${b}|?`,`|${a} − ${b}| कति हुन्छ?`],b-a,[1,2,5],[`${a} − ${b} = −${b-a}`,`|−${b-a}| = ${b-a}`])},
 ()=>{const a=R(1,9),r=R(1,8),l=a-r,h=a+r;return c([`Solve |x − ${a}| < ${r}.`,`हल गर: |x − ${a}| < ${r}`],`${neg(l)} < x < ${h}`,[`${neg(-h)} < x < ${neg(-l)}`,`x < ${neg(l-1)}`,`x > ${h}`],[`−${r} < x − ${a} < ${r}`,`${neg(l)} < x < ${h}`])},
 ()=>{const a=R(1,9),r=R(1,8);return c([`Solve |x − ${a}| = ${r}.`,`हल गर: |x − ${a}| = ${r}`],`${neg(a-r)}, ${a+r}`,[`${neg(-a-r)}, ${neg(r-a)}`,`${neg(a-r-1)}, ${a+r+1}`,`${a}, ${a+r}`],[`x − ${a} = ${r}, −${r}`,`x = ${a+r}, ${neg(a-r)}`])},
 ()=>{const a=R(-6,2),b=a+R(2,7),k=R(0,3),L='(['[k&1],P=')]'[k>>1],lo=k&1?'≤':'<',hi=k>>1?'≤':'<';return c([`Which interval is ${neg(a)} ${lo} x ${hi} ${neg(b)}?`,`${neg(a)} ${lo} x ${hi} ${neg(b)} को अन्तराल कुन हो?`],`${L}${neg(a)}, ${neg(b)}${P}`,[`${'[('[k&1]}${neg(a)}, ${neg(b)}${P}`,`${L}${neg(a)}, ${neg(b)}${'])'[k>>1]}`],[['A square bracket keeps the end. A round one leaves it out.','ठाडो कोष्ठकले छेउ राख्छ, गोलोले राख्दैन।']])}],f:`
Which one is irrational? ~ अनानुपातिक संख्या कुन हो? || √5 | 0.25 | 7/3
Which one is rational? ~ आनुपातिक संख्या कुन हो? || √49 | √7 | π
For all real a and b, ∣a + b∣ is... ~ सबै वास्तविक a र b का लागि ∣a + b∣ कस्तो हुन्छ? || ≤ ∣a∣ + ∣b∣ | > ∣a∣ + ∣b∣ | = a − b
Real numbers and points on a line... ~ वास्तविक संख्या र रेखाका बिन्दु... || Match one to one ~ एक एक गरी मिल्छन् | Never match ~ कहिल्यै मिल्दैनन् | Match only for whole numbers ~ पूर्ण संख्यामा मात्र मिल्छन्`}),
wk('Functions: domain and range ~ फलन: क्षेत्र र विस्तार','Never divide by 0. Never take the square root of a negative. ~ 0 ले भाग नगर। ऋणात्मकको वर्गमूल नलेऊ।','input-numbers',{m:[
 ()=>{const a=R(1,12);return c([`What is the domain of 1/(x − ${a})?`,`1/(x − ${a}) को क्षेत्र कुन हो?`],[`All reals but ${a}`,`${a} बाहेक सबै वास्तविक`],[[`All reals but −${a}`,`−${a} बाहेक सबै वास्तविक`],['All reals but 0','0 बाहेक सबै वास्तविक']],[`x − ${a} ≠ 0`])},
 ()=>{const a=R(1,12);return c([`What is the domain of √(x − ${a})?`,`√(x − ${a}) को क्षेत्र कुन हो?`],`x ≥ ${a}`,[`x ≤ ${a}`,`x ≥ −${a}`],[`x − ${a} ≥ 0`,`x ≥ ${a}`])},
 ()=>{const a=R(2,10);return c([`What is the domain of √(${a*a} − x²)?`,`√(${a*a} − x²) को क्षेत्र कुन हो?`],`[−${a}, ${a}]`,[`[0, ${a}]`,`[−${a*a}, ${a*a}]`],[`x² ≤ ${a*a}`,`−${a} ≤ x ≤ ${a}`])},
 ()=>{const a=R(1,12);return c([`What is the range of x² + ${a}?`,`x² + ${a} को विस्तार कुन हो?`],`y ≥ ${a}`,[`y ≤ ${a}`,`y ≥ 0`],[`x² ≥ 0, x² + ${a} ≥ ${a}`])},
 ()=>{const a=R(2,5),b=R(1,9),x=R(-5,5);return z([`f(x) = ${a}x − ${b}. What is f(${neg(x)})?`,`f(x) = ${a}x − ${b}। f(${neg(x)}) कति?`],a*x-b,[`${a} × ${par(x)} − ${b} = ${neg(a*x-b)}`],'input-numbers')},
 ()=>{const m=R(2,4),k=R(2,5);return n([`Set A has ${m} members and B has ${k}. How many functions go from A to B?`,`A मा ${m} र B मा ${k} सदस्य छन्। A बाट B मा कति फलन बन्छन्?`],k**m,[1,m,k],[`${k}${U(m)} = ${k**m}`])}],f:`
A relation is a function when each x has... ~ हरेक x का लागि के भए सम्बन्ध फलन हुन्छ? || Exactly one y ~ ठीक एउटा y | Two y values ~ दुई y मान | No y ~ कुनै y नहुने
Which test shows a graph is a function? ~ ग्राफ फलन हो कि होइन कसरी जाँचिन्छ? || Vertical line test ~ ठाडो रेखा परीक्षण | Colour test ~ रङ परीक्षण | Ruler test ~ रुलर परीक्षण
The range of sin x is... ~ sin x को विस्तार कुन हो? || [−1, 1] | [0, 1] | All reals ~ सबै वास्तविक`}),
wk('Inverse and composite functions ~ विपरीत र संयुक्त फलन','For g(f(x)): do f first, then g. ~ g(f(x)) मा पहिले f, अनि g गर।','counterclockwise-arrows-button',{m:[
 ()=>{const a=R(2,6),b=R(1,9),d=R(2,5),x=R(1,6),y=a*x+b;return n([`f(x) = ${a}x + ${b}, g(x) = ${d}x. What is g(f(${x}))?`,`f(x) = ${a}x + ${b}, g(x) = ${d}x। g(f(${x})) कति?`],d*y,[d,b,1],[`f(${x}) = ${y}`,`g(${y}) = ${d*y}`],'gear')},
 ()=>{const a=R(1,8),x=R(1,7);return n([`f(x) = x + ${a}, g(x) = x². What is g(f(${x}))?`,`f(x) = x + ${a}, g(x) = x²। g(f(${x})) कति?`],(x+a)**2,[1,a,2*a],[`f(${x}) = ${x+a}`,`${x+a}² = ${(x+a)**2}`])},
 ()=>{const a=R(1,8),x=R(1,7);return n([`f(x) = x + ${a}, g(x) = x². What is f(g(${x}))?`,`f(x) = x + ${a}, g(x) = x²। f(g(${x})) कति?`],x*x+a,[1,a,2],[`g(${x}) = ${x*x}`,`${x*x} + ${a} = ${x*x+a}`])},
 ()=>{const a=R(2,9),b=R(1,12);return c([`f(x) = ${a}x − ${b}. What is the inverse f⁻¹(x)?`,`f(x) = ${a}x − ${b}। विपरीत फलन f⁻¹(x) कुन हो?`],`(x + ${b})/${a}`,[`(x − ${b})/${a}`,`${a}x + ${b}`],[`y = ${a}x − ${b}`,`x = (y + ${b})/${a}`])},
 ()=>{const a=R(2,9),b=R(1,12),x=R(1,9);return n([`f(x) = ${a}x + ${b}. What is f⁻¹(${a*x+b})?`,`f(x) = ${a}x + ${b}। f⁻¹(${a*x+b}) कति?`],x,[1,2,3],[`${a}x + ${b} = ${a*x+b}`,`x = ${x}`])}],f:`
Which functions have an inverse? ~ कुन फलनको विपरीत फलन हुन्छ? || One to one and onto ~ एक एक र आच्छादक | Constant ~ अचर | Any function ~ जुनसुकै
f(f⁻¹(x)) equals... ~ f(f⁻¹(x)) कति हुन्छ? || x | 1 | 0
The inverse of y = 2ˣ is... ~ y = 2ˣ को विपरीत फलन कुन हो? || y = log₂ x | y = x² | y = −2ˣ
The graph of the inverse is a mirror image in... ~ विपरीत फलनको ग्राफ कुन रेखामा ऐना जस्तो हुन्छ? || y = x | y = 0 | x = 0`}),
wk('Odd, even and curves ~ विजोर, जोर फलन र वक्र','Even: f(−x) = f(x). Odd: f(−x) = −f(x). ~ जोर: f(−x) = f(x)। विजोर: f(−x) = −f(x)।','chart-increasing',{s:`
Which one is an even function? ~ जोर फलन कुन हो? | x², x⁴ + 3, |x|, 5 − x² | The sign of x makes no change. ~ x को चिह्नले फरक पार्दैन।
Which one is an odd function? ~ विजोर फलन कुन हो? | x³, x, x³ − 5x, 1/x | Changing x to −x changes the sign. ~ x लाई −x गर्दा चिह्न उल्टिन्छ।
Which one is neither odd nor even? ~ जोर पनि विजोर पनि नभएको कुन हो? | x + 1, x² + x, x³ + 2 | It mixes odd and even parts. ~ यसमा जोर र विजोर मिसिएका छन्।`,m:[
 ()=>{const h=R(1,6),k=R(-6,6),s=R(0,1)?1:-1;return c([`Where is the vertex of y = (x ${s>0?'−':'+'} ${h})²${sg(k)}?`,`y = (x ${s>0?'−':'+'} ${h})²${sg(k)} को शीर्षबिन्दु कहाँ छ?`],pt(s*h,k),[pt(-s*h,k),pt(k,s*h),pt(s*h,-k),pt(s*h+1,k)],[[`x = ${neg(s*h)}, y = ${neg(k)}`,`x = ${neg(s*h)}, y = ${neg(k)}`]])},
 ()=>{const a=R(1,9);return c([`Which line does y = 1/(x − ${a}) never touch?`,`y = 1/(x − ${a}) ले कुन रेखा कहिल्यै छुँदैन?`],`x = ${a}`,[`x = −${a}`,`x = ${a+1}`,`y = x`],[[`The bottom is 0 at x = ${a}.`,`x = ${a} मा हर 0 हुन्छ।`]])}],f:`
What is the period of sin x? ~ sin x को आवर्त कति हो? || 2π | π | π/2
What is the period of tan x? ~ tan x को आवर्त कति हो? || π | 2π | 4π
An even function’s graph is symmetric about... ~ जोर फलनको ग्राफ केमा सममित हुन्छ? || The y-axis ~ y अक्ष | The x-axis ~ x अक्ष | The origin ~ उद्गम बिन्दु
An odd function’s graph is symmetric about... ~ विजोर फलनको ग्राफ केमा सममित हुन्छ? || The origin ~ उद्गम बिन्दु | The y-axis ~ y अक्ष | The x-axis ~ x अक्ष
Is cos x odd or even? ~ cos x कस्तो फलन हो? || Even ~ जोर | Odd ~ विजोर | Neither ~ कुनै होइन
Is sin x odd or even? ~ sin x कस्तो फलन हो? || Odd ~ विजोर | Even ~ जोर | Neither ~ कुनै होइन
The graph of y = eˣ goes through... ~ y = eˣ को ग्राफ कुन बिन्दुबाट जान्छ? || (0, 1) | (1, 0) | (0, 0)
The graph of y = log x goes through... ~ y = log x को ग्राफ कुन बिन्दुबाट जान्छ? || (1, 0) | (0, 1) | (0, 0)`}),
wk('Three kinds of sequence ~ तीन थरी अनुक्रम','AP adds, GP multiplies, HP turns into an AP when flipped. ~ समानान्तरमा जोड, गुणोत्तरमा गुणन, हरात्मक उल्टाए समानान्तर बन्छ।','bar-chart',{m:[
 ()=>{const a=R(1,9),d=R(2,9),k=R(8,25);return n([`${a}, ${a+d}, ${a+2*d}, … What is term ${k}?`,`${a}, ${a+d}, ${a+2*d}, … ${k} औँ पद कति?`],a+(k-1)*d,[d,1,2],[`${a} + ${k-1} × ${d} = ${a+(k-1)*d}`])},
 ()=>{const a=R(1,5),r=R(2,3),k=R(5,7);return n([`${a}, ${a*r}, ${a*r*r}, … What is term ${k}?`,`${a}, ${a*r}, ${a*r*r}, … ${k} औँ पद कति?`],a*r**(k-1),[a*r,a,r],[`${a} × ${r}${U(k-1)} = ${a*r**(k-1)}`])},
 ()=>{const a=R(2,5),d=R(1,5),k=R(5,12);return c([`1/${a}, 1/${a+d}, 1/${a+2*d}, … is an HP. What is term ${k}?`,`1/${a}, 1/${a+d}, 1/${a+2*d}, … हरात्मक श्रेणी हो। ${k} औँ पद कति?`],`1/${a+(k-1)*d}`,[`1/${a+k*d}`,`1/${a+(k-2)*d}`],[`${a} + ${k-1} × ${d} = ${a+(k-1)*d}`])},
 ()=>{const a=R(1,9),d=R(2,6),k=R(5,12),s=k*(2*a+(k-1)*d)/2;return n([`Add the first ${k} terms of ${a}, ${a+d}, ${a+2*d}, …`,`${a}, ${a+d}, ${a+2*d}, … का पहिला ${k} पदको योगफल कति?`],s,[d,k,1],[`${k}/2 × (2 × ${a} + ${k-1} × ${d}) = ${s}`])},
 ()=>{const k=R(0,2),a=R(2,6),d=R(1,4),L=[[a,a+d,a+2*d,a+3*d],[a,a*3,a*9,a*27],[`1/${a}`,`1/${a+d}`,`1/${a+2*d}`,`1/${a+3*d}`]][k],N=[['Arithmetic','समानान्तरीय'],['Geometric','गुणोत्तर'],['Harmonic','हरात्मक']];return c([`What kind of sequence is ${L.join(', ')}?`,`${L.join(', ')} कस्तो अनुक्रम हो?`],N[k],N.filter((_,i)=>i!==k),[['Look at the change from one term to the next.','एक पदबाट अर्को पदमा के फेरियो हेर।']])}]}),
wk('Means and endless sums ~ मध्यमा र अनन्त योगफल','AM ≥ GM ≥ HM, and AM × HM = GM². ~ समानान्तरीय ≥ गुणोत्तर ≥ हरात्मक।','balance-scale',{m:[
 ()=>{const [x,y]=pick([[2,8],[4,16],[1,9],[3,27],[4,9],[2,18],[5,45],[9,16],[8,18],[4,25],[6,24]]),g=Math.sqrt(x*y);return n([`What is the geometric mean of ${x} and ${y}?`,`${x} र ${y} को गुणोत्तर मध्यमा कति?`],g,[1,2,3],[`√(${x} × ${y}) = √${x*y} = ${g}`])},
 ()=>{const [x,y,h]=pick([[3,6,4],[2,6,3],[4,12,6],[10,15,12],[6,12,8],[5,20,8],[6,30,10],[12,24,16],[20,30,24],[8,24,12]]);return n([`What is the harmonic mean of ${x} and ${y}?`,`${x} र ${y} को हरात्मक मध्यमा कति?`],h,[1,2,3],[`2 × ${x} × ${y} ÷ (${x} + ${y}) = ${h}`])},
 ()=>{const r=R(2,5),a=R(1,9)*(r-1),s=a*r/(r-1);return n([`${a} + ${a}/${r} + ${a}/${r*r} + … goes on for ever. What is the sum?`,`${a} + ${a}/${r} + ${a}/${r*r} + … अनन्तसम्म जान्छ। योगफल कति?`],s,[1,2,a],[`a/(1 − r) = ${a}/(1 − 1/${r}) = ${s}`],'infinity')},
 ()=>{const g=R(2,9),h=pick(factors(g*g).filter(x=>x<g)),A=g*g/h;return n([`Two numbers have AM ${A} and HM ${h}. What is their GM?`,`दुई संख्याको समानान्तरीय मध्यमा ${A} र हरात्मक मध्यमा ${h} छ। गुणोत्तर मध्यमा कति?`],g,[1,2,3],[`GM² = ${A} × ${h} = ${g*g}`,`GM = ${g}`])}],f:`
An endless geometric sum has an answer only when... ~ अनन्त गुणोत्तर श्रेणीको योगफल कहिले हुन्छ? || ∣r∣ < 1 | r > 1 | r = 1
For two different positive numbers, which mean is largest? ~ दुई फरक धनात्मक संख्यामा सबैभन्दा ठुलो मध्यमा कुन हो? || Arithmetic ~ समानान्तरीय | Geometric ~ गुणोत्तर | Harmonic ~ हरात्मक
Which one is always true? ~ सधैँ सही हुने कुन हो? || AM × HM = GM² | AM + HM = GM | AM = GM × HM
1 + 2 + 3 + … + n equals... ~ 1 + 2 + 3 + … + n कति हुन्छ? || n(n + 1)/2 | n² | 2n + 1`}),
wk('Matrices ~ म्याट्रिक्स','Multiply rows by columns. ~ पङ्क्तिलाई लहरसँग गुणन गर।','input-numbers',{m:[
 ()=>{const [a,b,d,e]=[1,2,3,4].map(()=>R(1,6)),x=R(1,5),y=R(1,5);return c([`Multiply [${a} ${b}] by the column [${x} ; ${y}].`,`[${a} ${b}] लाई लहर [${x} ; ${y}] ले गुणन गर।`],`[${a*x+b*y}]`,[`[${a*x} ${b*y}]`,`[${a*x+b*y+d}]`,`[${a+x+b+y+20}]`],[`${a} × ${x} + ${b} × ${y} = ${a*x+b*y}`])},
 ()=>{const m=[[R(1,9),R(10,19)],[R(20,29),R(30,39)]];return c([`What is the transpose of this matrix?\n${mat(m)}`,`यो म्याट्रिक्सको ट्रान्सपोज कुन हो?\n${mat(m)}`],matw([[m[0][0],m[1][0]],[m[0][1],m[1][1]]]),[matw(m),matw([[m[1][1],m[0][1]],[m[1][0],m[0][0]]])],[['Rows become columns.','पङ्क्ति लहर बन्छ।']])},
 ()=>{const a=R(2,4),b=R(2,4),d=R(2,4)+3;return c([`A is ${a} × ${b} and B is ${b} × ${d}. What is the order of AB?`,`A को क्रम ${a} × ${b} र B को ${b} × ${d} छ। AB को क्रम कति?`],`${a} × ${d}`,[`${b} × ${b}`,`${d} × ${a}`,`${a} × ${b}`],[['Rows of the first, columns of the second.','पहिलोको पङ्क्ति, दोस्रोको लहर।']])},
 ()=>{const k=R(2,5),m=[[R(1,6),R(1,6)],[R(1,6),R(1,6)]];return c([`A is this matrix. What is ${k}A?\n${mat(m)}`,`A यो म्याट्रिक्स हो। ${k}A कति?\n${mat(m)}`],matw(m.map(r=>r.map(x=>x*k))),[matw(m.map(r=>r.map(x=>x+k+19))),matw(m.map((r,i)=>r.map(x=>i?x:x*k)))],[[`Multiply every number by ${k}.`,`हरेक संख्यालाई ${k} ले गुणन गर।`]])}],f:`
Which matrix changes nothing when you multiply by it? ~ गुणन गर्दा केही नफेर्ने म्याट्रिक्स कुन हो? || Identity matrix ~ एकाइ म्याट्रिक्स | Null matrix ~ शून्य म्याट्रिक्स | Row matrix ~ पङ्क्ति म्याट्रिक्स
In general, AB and BA are... ~ सामान्यतया AB र BA कस्ता हुन्छन्? || Not equal ~ बराबर हुँदैनन् | Always equal ~ सधैँ बराबर | Always zero ~ सधैँ शून्य
(AB)ᵀ equals... ~ (AB)ᵀ केसँग बराबर हुन्छ? || BᵀAᵀ | AᵀBᵀ | AB
If Aᵀ = A, the matrix is... ~ Aᵀ = A भए म्याट्रिक्स कस्तो हुन्छ? || Symmetric ~ सममित | Skew-symmetric ~ विषम सममित | Null ~ शून्य`}),
wk('Determinants and inverse ~ डिटर्मिनेन्ट र विपरीत म्याट्रिक्स','For [a b ; c d] the determinant is ad − bc. ~ [a b ; c d] को डिटर्मिनेन्ट ad − bc हुन्छ।','input-numbers',{m:[
 ()=>{const m=[[R(-3,7),R(1,7)],[R(1,7),R(1,7)]],d=m[0][0]*m[1][1]-m[0][1]*m[1][0];return z([`What is the determinant?\n${mat(m)}`,`डिटर्मिनेन्ट कति?\n${mat(m)}`],d,[`${par(m[0][0])} × ${m[1][1]} − ${m[0][1]} × ${m[1][0]} = ${neg(d)}`])},
 ()=>{const a=R(1,4),b=R(1,5),d=R(1,5),e=R(1,4),x=R(1,5),f=R(1,4);const D=a*e*f;return n([`What is the determinant?\n${mat([[a,b,d],[0,e,x],[0,0,f]])}`,`डिटर्मिनेन्ट कति?\n${mat([[a,b,d],[0,e,x],[0,0,f]])}`],D,[1,a,f],[[`Zeros below the diagonal: multiply ${a} × ${e} × ${f} = ${D}`,`विकर्णमुनि सबै 0: ${a} × ${e} × ${f} = ${D}`]])},
 ()=>{const k=R(2,9),d=R(1,6),a=k*d;return n([`[${a} ${k} ; x 1] has no inverse. What is x?`,`[${a} ${k} ; x 1] को विपरीत छैन। x कति?`],d,[1,2,3],[`${a} − ${k}x = 0`,`x = ${d}`])},
 ()=>{const a=R(2,5),b=R(1,6),x=R(1,4),D=1,e=0;/* make ad − bc = 1 */const p=a,q2=a*b-1,r2=1,s2=b;return c([`The determinant is 1. What is the inverse?\n${mat([[p,q2],[r2,s2]])}`,`डिटर्मिनेन्ट 1 छ। विपरीत म्याट्रिक्स कुन हो?\n${mat([[p,q2],[r2,s2]])}`],matw([[s2,-q2],[-r2,p]]),[matw([[-p,-q2],[-r2,-s2]]),matw([[p,-q2],[-r2,s2]]),matw([[s2,q2],[r2,p]])],[['Swap a and d, change the signs of b and c.','a र d साट, b र c को चिह्न फेर।']])}],f:`
A matrix has an inverse only when its determinant is... ~ डिटर्मिनेन्ट कस्तो भए विपरीत म्याट्रिक्स हुन्छ? || Not zero ~ शून्य नभएको | Zero ~ शून्य | Equal to 1 only ~ 1 मात्र
Two equal rows make the determinant... ~ दुई पङ्क्ति उस्तै भए डिटर्मिनेन्ट कति हुन्छ? || 0 | 1 | 2
Swapping two rows makes the determinant... ~ दुई पङ्क्ति साट्दा डिटर्मिनेन्ट के हुन्छ? || Change its sign ~ चिह्न फेरिन्छ | Double ~ दोब्बर हुन्छ | Stay the same ~ उस्तै रहन्छ
A × A⁻¹ equals... ~ A × A⁻¹ कति हुन्छ? || I | 0 | A²`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Complex numbers ~ जटिल संख्या','i² = −1. Then i³ = −i and i⁴ = 1. ~ i² = −1। अनि i³ = −i र i⁴ = 1।','atom-symbol',{m:[
 ()=>{const k=R(5,60),v=['1','i','−1','−i'][k%4];return c([`What is i${U(k)}?`,`i${U(k)} कति हुन्छ?`],v,shuf(['1','i','−1','−i'].filter(x=>x!==v)),[[`${k} ÷ 4 leaves ${k%4}.`,`${k} ÷ 4 को शेष ${k%4} हुन्छ।`],`i${U(k)} = ${v}`])},
 ()=>{const [a,b,d,e]=[R(1,6),R(1,6),R(1,6),R(1,6)];return c([`Add (${cx(a,b)}) + (${cx(d,-e)}).`,`जोड: (${cx(a,b)}) + (${cx(d,-e)})`],cx(a+d,b-e),[cx(a+d,b+e),cx(a-d,b-e),cx(a+d+1,b-e)],[`(${a} + ${d}) + (${b} − ${e})i`])},
 ()=>{const [a,b,d,e]=[R(1,5),R(1,5),R(1,5),R(1,5)];return c([`Multiply (${cx(a,b)})(${cx(d,e)}).`,`गुणन गर: (${cx(a,b)})(${cx(d,e)})`],cx(a*d-b*e,a*e+b*d),[cx(a*d+b*e,a*e+b*d),cx(a*d,b*e),cx(a*d-b*e+1,a*e+b*d)],[`${a*d} + ${a*e+b*d}i + ${b*e}i²`,`i² = −1`])},
 ()=>{const a=R(1,9),b=R(1,9);return n([`What is (${cx(a,b)})(${cx(a,-b)})?`,`(${cx(a,b)})(${cx(a,-b)}) कति?`],a*a+b*b,[b*b*2,1,a],[`${a}² + ${b}² = ${a*a+b*b}`])}],f:`
√(−9) equals... ~ √(−9) कति हुन्छ? || 3i | −3 | 9i
What is the real part of 5 − 7i? ~ 5 − 7i को वास्तविक भाग कति हो? || 5 | −7 | 7
What is the imaginary part of 5 − 7i? ~ 5 − 7i को काल्पनिक भाग कति हो? || −7 | 5 | 7
a + bi = 3 + 4i means... ~ a + bi = 3 + 4i को अर्थ के हो? || a = 3, b = 4 | a = 4, b = 3 | a + b = 0`}),
wk('Modulus, conjugate and roots ~ मोडुलस, कन्जुगेट र वर्गमूल','|a + bi| = √(a² + b²). The conjugate changes only the sign of i. ~ |a + bi| = √(a² + b²)। कन्जुगेटमा i को चिह्न मात्र फेरिन्छ।','straight-ruler',{m:[
 ()=>{const [a,b,h]=pick(TR),s=pick([1,-1]),t=pick([1,-1]);return n([`What is |${cx(s*a,t*b)}|?`,`|${cx(s*a,t*b)}| कति?`],h,[1,2,3],[`√(${a}² + ${b}²) = √${h*h} = ${h}`])},
 ()=>{const a=R(-9,9),b=pick([-1,1])*R(1,9);return c([`What is the conjugate of ${cx(a,b)}?`,`${cx(a,b)} को कन्जुगेट कुन हो?`],cx(a,-b),[cx(-a,-b),cx(-a,b),cx(b,a),cx(a,b)],[['Change the sign of the i part only.','i भएको भागको मात्र चिह्न फेर।']])},
 ()=>{const a=R(2,6),b=R(1,a-1);return c([`What is a square root of ${cx(a*a-b*b,2*a*b)}?`,`${cx(a*a-b*b,2*a*b)} को वर्गमूल कुन हो?`],`±(${cx(a,b)})`,[`±(${cx(a,-b)})`,`±(${cx(b,a)})`],[`(${cx(a,b)})² = ${a*a} − ${b*b} + ${2*a*b}i`])},
 ()=>{const a=R(1,5),b=R(1,5),s=a*a+b*b;return c([`Write 1/(${cx(a,b)}) as a + bi.`,`1/(${cx(a,b)}) लाई a + bi मा लेख।`],`(${cx(a,-b)})/${s}`,[`(${cx(a,b)})/${s}`,`(${cx(a,-b)})/${a+b+s}`],[['Multiply top and bottom by the conjugate.','अंश र हर दुवैलाई कन्जुगेटले गुणन गर।'],`${a}² + ${b}² = ${s}`])}],f:`
z × its conjugate equals... ~ z × z को कन्जुगेट कति हुन्छ? || ∣z∣² | 0 | 2z
∣z₁ × z₂∣ equals... ~ ∣z₁ × z₂∣ कति हुन्छ? || ∣z₁∣ × ∣z₂∣ | ∣z₁∣ + ∣z₂∣ | 0
∣z₁ + z₂∣ is never more than... ~ ∣z₁ + z₂∣ केभन्दा ठुलो हुँदैन? || ∣z₁∣ + ∣z₂∣ | ∣z₁∣ − ∣z₂∣ | 1
If z equals its conjugate, z is... ~ z र यसको कन्जुगेट बराबर भए z कस्तो हुन्छ? || Real ~ वास्तविक | Imaginary ~ काल्पनिक | Zero only ~ शून्य मात्र`}),
wk('Polar form ~ ध्रुवीय रूप','z = r(cos θ + i sin θ), where r is the size and θ the angle. ~ z = r(cos θ + i sin θ), r दूरी र θ कोण हो।','compass',{m:[
 ()=>{const k=R(1,9),[t,a]=pick([[`${k} + ${k}i`,45],[`${k}i`,90],[`−${k}`,180],[`−${k} + ${k}i`,135],[`${k}√3 + ${k}i`,30],[`${k} + ${k}√3i`,60],[`−${k}i`,270]].map(x=>[x[0].replace(/\b1i/g,'i').replace(/\b1√/g,'√'),x[1]]));return c([`What is the angle (argument) of ${t}?`,`${t} को कोण (एम्प्लिच्युड) कति?`],deg(a),shuf([30,45,60,90,135,180].filter(x=>x!==a)).map(deg),[['Plot the point and look at its angle from the x-axis.','बिन्दु राखेर x अक्षबाट कोण हेर।']])},
 ()=>{const k=R(2,9);return c([`What is |${k} + ${k}i|?`,`|${k} + ${k}i| कति?`],`${k}√2`,[`${2*k}`,`${k}`],[`√(${k}² + ${k}²) = ${k}√2`])},
 ()=>{const r=R(2,9),[a,t]=pick([[0,`${r}`],[90,`${r}i`],[180,`−${r}`],[270,`−${r}i`]]);return c([`Write ${r}(cos ${a}° + i sin ${a}°) as a + bi.`,`${r}(cos ${a}° + i sin ${a}°) लाई a + bi मा लेख।`],t,shuf([`${r}`,`${r}i`,`−${r}`,`−${r}i`].filter(x=>x!==t)),[['Use cos and sin of the angle.','कोणको cos र sin राख।']])},
 ()=>{const a=R(2,6)*10,b=R(1,5)*10+5,r=R(2,5),s=R(2,5);return c([`Sizes ${r} and ${s}, angles ${a}° and ${b}°. What is the product in polar form?`,`दूरी ${r} र ${s}, कोण ${a}° र ${b}°। गुणनफलको ध्रुवीय रूप के हो?`],[`Size ${r*s}, angle ${a+b}°`,`दूरी ${r*s}, कोण ${a+b}°`],[[`Size ${r+s+r*s}, angle ${a+b}°`,`दूरी ${r+s+r*s}, कोण ${a+b}°`],[`Size ${r*s}, angle ${a*b}°`,`दूरी ${r*s}, कोण ${a*b}°`]],[['Multiply the sizes, add the angles.','दूरी गुणन गर, कोण जोड।']])}],f:`
Dividing two complex numbers in polar form, the angles are... ~ ध्रुवीय रूपमा भाग गर्दा कोण के गरिन्छ? || Subtracted ~ घटाइन्छ | Added ~ जोडिन्छ | Multiplied ~ गुणन गरिन्छ
De Moivre: (cos θ + i sin θ)ⁿ equals... ~ डी मोइभर: (cos θ + i sin θ)ⁿ कति हुन्छ? || cos nθ + i sin nθ | n cos θ + i sin θ | cos θ + i sin nθ
The point for 3 − 2i is... ~ 3 − 2i को बिन्दु कुन हो? || (3, −2) | (−2, 3) | (−3, 2)`}),
wk('Sine and cosine laws ~ साइन र कोसाइन नियम','a/sin A = b/sin B = c/sin C. a² = b² + c² − 2bc cos A. ~ a/sin A = b/sin B = c/sin C। a² = b² + c² − 2bc cos A।',()=>abc('a','b','c'),{m:[
 ()=>{const [b,d,a]=pick([[3,8,7],[5,8,7],[8,15,13],[7,15,13],[5,21,19],[16,21,19]]);return n([`b = ${b}, c = ${d}, A = 60°. What is a?`,`b = ${b}, c = ${d}, A = 60°। a कति?`],a,[1,2,3],[`a² = ${b*b} + ${d*d} − ${b*d} = ${a*a}`,`a = ${a}`],abc('a',b,d,'60°'))},
 ()=>{const [b,d,a]=pick([[3,5,7],[7,8,13],[5,16,19],[6,10,14]]);return n([`b = ${b}, c = ${d}, A = 120°. What is a?`,`b = ${b}, c = ${d}, A = 120°। a कति?`],a,[1,2,3],[`a² = ${b*b} + ${d*d} + ${b*d} = ${a*a}`,`a = ${a}`],abc('a',b,d,'120°'))},
 ()=>{const k=R(2,20);return n([`a = ${k}, A = 30°, B = 90°. What is b?`,`a = ${k}, A = 30°, B = 90°। b कति?`],2*k,[1,2,k],['a/sin A = b/sin B',`b = ${k} × 1 ÷ 1/2 = ${2*k}`])},
 ()=>{const R0=R(3,20);return n([`a = ${R0} and A = 30°. What is the radius R of the circle through A, B, C?`,`a = ${R0} र A = 30°। A, B, C भएर जाने वृत्तको अर्धव्यास R कति?`],R0,[R0,1,2],['2R = a/sin A',`2R = ${2*R0}, R = ${R0}`])},
 ()=>{const [b,d,a]=pick(TR),k=R(1,3);return c([`The sides are a = ${a*k}, b = ${b*k}, c = ${d*k}. What is angle A?`,`भुजा a = ${a*k}, b = ${b*k}, c = ${d*k} छन्। कोण A कति?`],'90°',['60°','45°','120°'],[`cos A = (b² + c² − a²)/2bc = 0`])}],f:`
The projection law says a equals... ~ प्रोजेक्सन नियमअनुसार a कति हुन्छ? || b cos C + c cos B | b sin C + c sin B | b + c
You know two sides and the angle between them. Use the... ~ दुई भुजा र बीचको कोण थाहा छ। कुन नियम लगाउने? || Cosine law ~ कोसाइन नियम | Sine law ~ साइन नियम | No law ~ कुनै होइन
You know two angles and one side. Use the... ~ दुई कोण र एक भुजा थाहा छ। कुन नियम लगाउने? || Sine law ~ साइन नियम | Pythagoras ~ पाइथागोरस | No law ~ कुनै होइन`}),
wk('Solving triangles ~ त्रिभुज हल गर्ने','Angles add to 180°. Area = ½ ab sin C. s = half the perimeter. ~ कोणको जोड 180°। क्षेत्रफल = ½ ab sin C। s = आधा परिमिति।',()=>abc('a','b','c'),{m:[
 ()=>{const a=R(20,80),b=R(20,80);return n([`A = ${a}° and B = ${b}°. What is C?`,`A = ${a}° र B = ${b}°। C कति?`],180-a-b,[10,5,1],[`180 − ${a} − ${b} = ${180-a-b}`],null,deg)},
 ()=>{const a=R(2,12),b=R(1,8)*2;return n([`a = ${a}, b = ${b}, C = 30°. What is the area?`,`a = ${a}, b = ${b}, C = 30°। क्षेत्रफल कति?`],a*b/4%1?a*b/4:a*b/4,[1,2,a],[`½ × ${a} × ${b} × ½ = ${a*b/4}`],null,x=>dec(x,1))},
 ()=>{const [a,b,d,A]=pick([[3,4,5,6],[13,14,15,84],[5,5,6,12],[5,12,13,30],[7,15,20,42],[9,10,17,36],[10,13,13,60],[8,15,17,60]]),s=(a+b+d)/2;return n([`The sides are ${a}, ${b}, ${d}. What is the area?`,`भुजाहरू ${a}, ${b}, ${d} छन्। क्षेत्रफल कति?`],A,[2,4,6],[`s = ${s}`,`√(${s} × ${s-a} × ${s-b} × ${s-d}) = ${A}`],abc(a,b,d))},
 ()=>{const [a,b,d]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]),k=R(1,2),r=(a+b-d)/2*k;return n([`Area ${a*b/2*k*k}, half perimeter ${(a+b+d)/2*k}. What is the inradius r?`,`क्षेत्रफल ${a*b/2*k*k}, आधा परिमिति ${(a+b+d)/2*k}। भित्री वृत्तको अर्धव्यास r कति?`],r,[1,2,3],[`r = ${a*b/2*k*k} ÷ ${(a+b+d)/2*k} = ${r}`])},
 ()=>{const a=R(5,20),b=R(5,20),d=R(5,20);return c([`a : b : c = 1 : √3 : 2. What are the angles?`,`a : b : c = 1 : √3 : 2। कोणहरू कति कति?`],'30°, 60°, 90°',['45°, 45°, 90°','60°, 60°, 60°','20°, 70°, 90°'],['1 : √3 : 2 = sin 30° : sin 60° : sin 90°'])}],f:`
Heron’s rule finds the area from... ~ हेरोनको सूत्रले केबाट क्षेत्रफल निकाल्छ? || Three sides ~ तीन भुजा | Three angles ~ तीन कोण | One side ~ एक भुजा
Can you solve a triangle from only its three angles? ~ तीन कोण मात्र थाहा भए त्रिभुजका भुजा निस्किन्छन्? || No, only the shape ~ निस्किँदैन, आकार मात्र | Yes, always ~ निस्किन्छ, सधैँ | Yes, if A = B ~ A = B भए निस्किन्छ
In any triangle, the longest side is across from... ~ त्रिभुजमा सबैभन्दा लामो भुजा केको सामुन्ने हुन्छ? || The largest angle ~ सबैभन्दा ठुलो कोण | The smallest angle ~ सबैभन्दा सानो कोण | Any angle ~ जुनसुकै कोण`}),
wk('How far is a point from a line? ~ बिन्दुदेखि रेखाको दूरी','d = |ax + by + c| ÷ √(a² + b²). ~ बिन्दु राख, अनि √(a² + b²) ले भाग गर।','triangular-ruler',{m:[
 ()=>{const [a,b,h]=pick(TR.slice(0,4)),k=R(1,9);return n([`How far is (0, 0) from ${a}x + ${b}y − ${h*k} = 0?`,`(0, 0) देखि ${a}x + ${b}y − ${h*k} = 0 कति टाढा छ?`],k,[1,2,3],[`|−${h*k}| ÷ √(${a}² + ${b}²) = ${h*k} ÷ ${h} = ${k}`])},
 ()=>{const [a,b,h]=pick(TR.slice(0,3)),x=R(1,5),y=R(1,5),k=R(1,6),d=h*k-a*x-b*y;return n([`How far is (${x}, ${y}) from ${a}x + ${b}y${sg(d)} = 0?`,`(${x}, ${y}) देखि ${a}x + ${b}y${sg(d)} = 0 कति टाढा छ?`],k,[1,2,3],[`${a*x} + ${b*y}${sg(d)} = ${h*k}`,`${h*k} ÷ ${h} = ${k}`])},
 ()=>{const [a,b,h]=pick(TR.slice(0,4)),k=R(1,5),j=k+R(1,5);return n([`How far apart are ${a}x + ${b}y = ${h*k} and ${a}x + ${b}y = ${h*j}?`,`${a}x + ${b}y = ${h*k} र ${a}x + ${b}y = ${h*j} बीचको दूरी कति?`],j-k,[1,2,3],[`(${h*j} − ${h*k}) ÷ ${h} = ${j-k}`])},
 ()=>{const m=R(2,9);return c([`A line has slope ${m}. What is the slope of a line at right angles to it?`,`एउटा रेखाको झुकाव ${m} छ। त्यससँग लम्ब रेखाको झुकाव कति?`],`−1/${m}`,[`1/${m}`,`−${m}`],['m₁ × m₂ = −1'])}],f:`
Every point on an angle bisector is... ~ कोण अर्धकको हरेक बिन्दु कस्तो हुन्छ? || Equally far from both lines ~ दुवै रेखादेखि बराबर दूरीमा | On both lines ~ दुवै रेखामा | Nearer to one line ~ एउटा रेखाको नजिक
Two bisectors of a pair of crossing lines meet at... ~ काटिएका दुई रेखाका दुई अर्धक कति कोणमा काटिन्छन्? || 90° | 45° | 60°
If the distance from a point to a line is 0, the point is... ~ बिन्दुदेखि रेखाको दूरी 0 भए बिन्दु कहाँ छ? || On the line ~ रेखामै | At the origin ~ उद्गममा | Very far ~ धेरै टाढा`}),
wk('Pairs of straight lines ~ रेखाको जोडी','ax² + 2hxy + by² = 0 is two lines through the origin. ~ ax² + 2hxy + by² = 0 ले उद्गम भएर जाने दुई रेखा जनाउँछ।','cross-mark',{m:[
 ()=>{const p=R(1,5),r=p+R(1,4);return c([`Which two lines make x² − ${p+r}xy + ${p*r}y² = 0?`,`x² − ${p+r}xy + ${p*r}y² = 0 कुन दुई रेखा हुन्?`],`x = ${p===1?'':p}y, x = ${r}y`,[`x = −${p===1?'':p}y, x = −${r}y`,`x = ${p+r}y, x = ${p*r+1}y`],[`(x − ${p===1?'':p}y)(x − ${r}y) = 0`])},
 ()=>{const a=R(2,9),h=R(1,6);return n([`${a}x² + ${2*h}xy + by² = 0 is two lines at right angles. What is −b?`,`${a}x² + ${2*h}xy + by² = 0 का दुई रेखा लम्ब छन्। −b कति?`],a,[1,2,h],[`a + b = 0`,`b = −${a}`])},
 ()=>{const h=R(2,9);return n([`x² + ${2*h}xy + by² = 0 is one line twice over. What is b?`,`x² + ${2*h}xy + by² = 0 का दुवै रेखा एउटै छन्। b कति?`],h*h,[1,h,2],[`h² = ab`,`${h}² = b = ${h*h}`])},
 ()=>{const [a,h,b,t]=pick([[1,2,1,'60°'],[2,1,-2,'90°'],[1,3,9,'0°'],[3,5,-3,'90°'],[1,1,1,'0°'],[1,1,0,null]].filter(x=>x[3]));return c([`What is the angle between the lines ${a===1?'':a}x² + ${2*h}xy ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}y² = 0?`,`${a===1?'':a}x² + ${2*h}xy ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}y² = 0 का रेखाबीचको कोण कति?`],t,['30°','45°','75°'],['tan θ = 2√(h² − ab) ÷ (a + b)'])}],f:`
The lines ax² + 2hxy + by² = 0 are at right angles when... ~ ax² + 2hxy + by² = 0 का रेखा कहिले लम्ब हुन्छन्? || a + b = 0 | h² = ab | a = b
The lines ax² + 2hxy + by² = 0 are the same line when... ~ ax² + 2hxy + by² = 0 का रेखा कहिले एउटै हुन्छन्? || h² = ab | a + b = 0 | h = 0
A homogeneous equation in x and y has every term of... ~ x र y को समघात समीकरणमा हरेक पदको घात कस्तो हुन्छ? || The same degree ~ उही | A different degree ~ फरक | Degree zero ~ शून्य
x² − y² = 0 is the pair... ~ x² − y² = 0 कुन जोडी हो? || x = y, x = −y | x = 0, y = 0 | x = 1, y = 1
xy = 0 is the pair... ~ xy = 0 कुन जोडी हो? || x = 0, y = 0 | x = y, x = −y | x = 1, y = 1`}),
wk('Circles and tangents ~ वृत्त र स्पर्शरेखा','A tangent touches once. Its distance from the centre is the radius. ~ स्पर्शरेखाले एक ठाउँमा मात्र छुन्छ। केन्द्रदेखि यसको दूरी अर्धव्यास हो।',()=>circ('r'),{m:[
 ()=>{const [a,b,h]=pick(TR.slice(0,4)),k=R(1,4);return n([`${a}x + ${b}y = ${h*k} touches x² + y² = r². What is r?`,`${a}x + ${b}y = ${h*k} ले x² + y² = r² लाई छुन्छ। r कति?`],k,[1,2,3],[`${h*k} ÷ ${h} = ${k}`])},
 ()=>{const [a,b,h]=pick(TR);return c([`What is the tangent to x² + y² = ${h*h} at (${a}, ${b})?`,`(${a}, ${b}) मा x² + y² = ${h*h} को स्पर्शरेखा कुन हो?`],`${a}x + ${b}y = ${h*h}`,[`${b}x + ${a}y = ${h*h}`,`${a}x + ${b}y = ${h}`],['xx₁ + yy₁ = r²'])},
 ()=>{const [a,b,h]=pick(TR);return c([`What is the normal to x² + y² = ${h*h} at (${a}, ${b})?`,`(${a}, ${b}) मा x² + y² = ${h*h} को अभिलम्ब कुन हो?`],`${b}x − ${a}y = 0`,[`${a}x − ${b}y = 0`,`${a}x + ${b}y = ${h*h}`],[['The normal goes through the centre (0, 0).','अभिलम्ब केन्द्र (0, 0) भएर जान्छ।']])},
 ()=>{const [t,r,d]=pick([[4,3,5],[8,6,10],[12,5,13],[15,8,17],[24,7,25]]);return n([`A point is ${d} cm from the centre of a circle with radius ${r} cm. How long is the tangent?`,`${r} सेमी अर्धव्यासको वृत्तको केन्द्रदेखि बिन्दु ${d} सेमी टाढा छ। स्पर्शरेखा कति लामो?`],t,[1,2,3],[`√(${d*d} − ${r*r}) = ${t}`],circ(r),cm)},
 ()=>{const g=R(1,6),f=R(1,6);return c([`What is the centre of x² + y² − ${2*g}x + ${2*f}y = 0?`,`x² + y² − ${2*g}x + ${2*f}y = 0 को केन्द्र कहाँ छ?`],pt(g,-f),[pt(-g,f),pt(2*g,-2*f)],[['Halve the numbers and change the signs.','संख्या आधा गर र चिह्न फेर।']])}],f:`
The tangent and the radius at the same point make... ~ एउटै बिन्दुको स्पर्शरेखा र अर्धव्यासले कति कोण बनाउँछन्? || 90° | 45° | 180°
How many tangents can you draw from a point outside a circle? ~ वृत्तबाहिरको बिन्दुबाट कति स्पर्शरेखा खिच्न सकिन्छ? || 2 | 1 | 4
y = mx + c touches x² + y² = a² when c² equals... ~ y = mx + c ले x² + y² = a² लाई छुँदा c² कति हुन्छ? || a²(1 + m²) | a² + m² | a²m²`}),
wk('The parabola ~ पाराबोला','y² = 4ax: vertex (0, 0), focus (a, 0), directrix x = −a. ~ y² = 4ax: शीर्ष (0, 0), नाभि (a, 0), नियता x = −a।',()=>parab,{m:[
 ()=>{const a=R(1,12);return c([`What is the focus of y² = ${4*a}x?`,`y² = ${4*a}x को नाभि कहाँ छ?`],pt(a,0),[pt(4*a,0),pt(0,a),pt(-a,0)],[`4a = ${4*a}, a = ${a}`],parab)},
 ()=>{const a=R(1,12);return c([`What is the directrix of y² = ${4*a}x?`,`y² = ${4*a}x को नियता कुन हो?`],`x = −${a}`,[`x = ${a}`,`y = −${a}`],[`4a = ${4*a}, a = ${a}`],parab)},
 ()=>{const a=R(2,12);return n([`How long is the latus rectum of y² = ${4*a}x?`,`y² = ${4*a}x को लेटस रेक्टम कति लामो छ?`],4*a,[a,2*a],[`4a = ${4*a}`],parab)},
 ()=>{const a=R(1,12);return c([`What is the focus of x² = ${4*a}y?`,`x² = ${4*a}y को नाभि कहाँ छ?`],pt(0,a),[pt(a,0),pt(0,-a)],[['It opens upwards, so the focus is on the y-axis.','माथि खुल्छ, त्यसैले नाभि y अक्षमा हुन्छ।']])},
 ()=>{const a=R(1,9),t=R(1,4);return c([`Which point is on y² = ${4*a}x?`,`y² = ${4*a}x मा पर्ने बिन्दु कुन हो?`],pt(a*t*t,2*a*t),[pt(2*a*t,a*t*t+1),pt(a*t*t,2*a*t+1),pt(a*t*t+1,2*a*t)],[`${2*a*t}² = ${4*a} × ${a*t*t}`],parab)}],f:`
Every point of a parabola is equally far from the focus and the... ~ पाराबोलाको हरेक बिन्दु नाभि र अरू केदेखि बराबर दूरीमा हुन्छ? || Directrix ~ नियता | Vertex ~ शीर्ष | Origin ~ उद्गम
The eccentricity of a parabola is... ~ पाराबोलाको उत्केन्द्रता कति हो? || 1 | 0 | 2
The tangent to y² = 4ax at (x₁, y₁) is... ~ (x₁, y₁) मा y² = 4ax को स्पर्शरेखा कुन हो? || yy₁ = 2a(x + x₁) | yy₁ = 4ax₁ | y = 2ax
y² = −8x opens to the... ~ y² = −8x कतातिर खुल्छ? || Left ~ बायाँ | Right ~ दायाँ | Top ~ माथि
Which one is shaped like a parabola? ~ पाराबोला आकार कुन हो? |satellite-antenna| A dish antenna ~ डिस एन्टेना | A coin ~ सिक्का | A brick ~ इँटा`}),
wk('Vectors ~ भेक्टर','Add vectors part by part. ~ भेक्टर भाग भाग गरी जोड।','right-arrow',{m:[
 ()=>{const [a,b,d,e]=[R(-5,6),R(-5,6),R(-5,6),R(1,6)];return c([`a = ${vec(a,b)}, b = ${vec(d,e)}. What is a + b?`,`a = ${vec(a,b)}, b = ${vec(d,e)}। a + b कति?`],vec(a+d,b+e),[vec(a-d,b-e),vec(a+d+1,b+e),vec(a+e,b+d+1)],[`(${par(a)} + ${par(d)}, ${par(b)} + ${e})`])},
 ()=>{const [a,b]=[R(1,5),R(1,5)],[d,e]=[R(1,5),R(1,5)],k=R(2,4);return c([`a = ${vec(a,b)}, b = ${vec(d,e)}. What is ${k}a − b?`,`a = ${vec(a,b)}, b = ${vec(d,e)}। ${k}a − b कति?`],vec(k*a-d,k*b-e),[vec(k*a+d,k*b+e),vec(k*(a-d)-1,k*(b-e))],[`${k}a = ${vec(k*a,k*b)}`])},
 ()=>{const [a,b,h]=pick([[1,2,3],[2,3,7],[1,4,9],[4,4,9]].map((x,i)=>[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9]][i])),v=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[6,6,7,11]]);return n([`How long is the vector (${v[0]}, ${v[1]}, ${v[2]})?`,`भेक्टर (${v[0]}, ${v[1]}, ${v[2]}) को लम्बाइ कति?`],v[3],[1,2,3],[`√(${v[0]**2} + ${v[1]**2} + ${v[2]**2}) = √${v[3]**2} = ${v[3]}`])},
 ()=>{const a=R(1,5),b=R(1,5),k=R(2,5);return n([`(${a}, ${b}) and (${k*a}, x) are collinear. What is x?`,`(${a}, ${b}) र (${k*a}, x) समरेखीय छन्। x कति?`],k*b,[1,2,k],[`× ${k}: ${b} × ${k} = ${k*b}`])},
 ()=>{const [a,b,d,e]=[R(0,5),R(0,5),R(1,8),R(1,8)];return c([`P is (${a}, ${b}) and Q is (${d}, ${e}). What is the vector PQ?`,`P (${a}, ${b}) र Q (${d}, ${e}) हुन्। भेक्टर PQ कति?`],vec(d-a,e-b),[vec(a-d,b-e),vec(a+d,b+e),vec(d-a+1,e-b)],[['End minus start.','अन्त्य घटाउ सुरु।']])}],f:`
Vectors on parallel lines are called... ~ समानान्तर रेखामा रहेका भेक्टरलाई के भन्छन्? || Collinear ~ समरेखीय | Coplanar only ~ समतलीय मात्र | Zero ~ शून्य
Any vector in a plane can be made from two... ~ समतलको जुनसुकै भेक्टर कस्ता दुई भेक्टरबाट बन्छ? || Non-collinear vectors ~ असमरेखीय भेक्टर | Parallel vectors ~ समानान्तर भेक्टर | Zero vectors ~ शून्य भेक्टर
A unit vector has length... ~ एकाइ भेक्टरको लम्बाइ कति हुन्छ? || 1 | 0 | 10
Three vectors lying in one plane are... ~ एउटै समतलमा रहेका तीन भेक्टरलाई के भन्छन्? || Coplanar ~ समतलीय | Skew ~ विषमतलीय | Equal ~ बराबर`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Scalar product ~ स्केलर गुणनफल','a · b = |a||b| cos θ. It is 0 when they are at right angles. ~ a · b = |a||b| cos θ। लम्ब भए 0 हुन्छ।',()=>cross(60),{m:[
 ()=>{const [a,b,d,e]=[R(-4,6),R(1,6),R(1,6),R(-4,6)],v=a*d+b*e;return z([`a = ${vec(a,b)}, b = ${vec(d,e)}. What is a · b?`,`a = ${vec(a,b)}, b = ${vec(d,e)}। a · b कति?`],v,[`${par(a)} × ${d} + ${b} × ${par(e)} = ${neg(v)}`])},
 ()=>{const a=R(1,6),b=R(1,6),k=R(1,4);return n([`(${a}, ${b}) and (${k*b}, −x) are at right angles. What is x?`,`(${a}, ${b}) र (${k*b}, −x) लम्ब छन्। x कति?`],k*a,[1,2,3],[`${a*k*b} − ${b}x = 0`,`x = ${k*a}`])},
 ()=>{const a=R(2,9),b=R(1,6)*2;return n([`|a| = ${a}, |b| = ${b} and the angle is 60°. What is a · b?`,`|a| = ${a}, |b| = ${b} र कोण 60° छ। a · b कति?`],a*b/2,[1,2,a],[`${a} × ${b} × cos 60° = ${a*b/2}`],cross(60))},
 ()=>{const a=R(2,6),b=R(2,6),[t,v]=pick([[60,1],[90,0],[0,2]]);return c([`|a| = ${a}, |b| = ${b}, a · b = ${dec(a*b*v/2,1)}. What is the angle?`,`|a| = ${a}, |b| = ${b}, a · b = ${dec(a*b*v/2,1)}। कोण कति?`],deg(t),[30,60,90,45].map(deg),[`cos θ = ${dec(a*b*v/2,1)} ÷ ${a*b} = ${v/2}`])}],f:`
If a · b = 0 and neither is zero, the vectors are... ~ a · b = 0 र कुनै पनि शून्य नभए भेक्टर कस्ता छन्? || At right angles ~ लम्ब | Parallel ~ समानान्तर | Equal ~ बराबर
a · a equals... ~ a · a कति हुन्छ? || ∣a∣² | 2a | 0
i · j equals... ~ i · j कति हुन्छ? || 0 | 1 | −1
i · i equals... ~ i · i कति हुन्छ? || 1 | 0 | 2
If a · b is negative, the angle is... ~ a · b ऋणात्मक भए कोण कस्तो हुन्छ? || Obtuse ~ अधिक कोण | Acute ~ न्यून कोण | 90°`}),
wk('Spread of data ~ विचरणशीलता र विषमता','Variance = σ². CV = σ ÷ mean × 100%. ~ भेरिएन्स = σ²। CV = σ ÷ मध्यक × 100%।',()=>bars([1,3,5,2]),{m:[
 ()=>{const s=R(2,12);return n([`The standard deviation is ${s}. What is the variance?`,`स्तरीय भिन्नता ${s} छ। भेरिएन्स कति?`],s*s,[1,s,2],[`${s}² = ${s*s}`],'bar-chart')},
 ()=>{const p=R(2,15)*2,m=pick([10,20,25,40,50]),s=p*m/100;return n([`Mean ${m}, standard deviation ${dec(s,1)}. What is the CV?`,`मध्यक ${m}, स्तरीय भिन्नता ${dec(s,1)}। CV कति?`],p,[2,5,10],[`${dec(s,1)} ÷ ${m} × 100 = ${p}%`],null,pct)},
 ()=>{const m=R(5,20),d=R(1,6);return n([`What is the standard deviation of ${m-d}, ${m-d}, ${m+d}, ${m+d}?`,`${m-d}, ${m-d}, ${m+d}, ${m+d} को स्तरीय भिन्नता कति?`],d,[1,2,3],[[`Mean ${m}. Every number is ${d} away.`,`मध्यक ${m}। सबै संख्या ${d} टाढा छन्।`],`√${d*d} = ${d}`])},
 ()=>{const a=R(5,30),b=a+R(2,20),L=[['Ram','राम'],['Sita','सीता']],w=R(0,1);return c([`CV of runs: Ram ${w?b:a}%, Sita ${w?a:b}%. Who is more steady?`,`रनको CV: राम ${w?b:a}%, सीता ${w?a:b}%। को बढी स्थिर छ?`],L[w],[L[1-w],['Both the same','दुवै उस्तै']],[['A smaller CV means more steady.','CV सानो भए बढी स्थिर हुन्छ।']],'cricket-game')},
 ()=>{const s=R(2,8),k=R(1,3),md=R(20,40),m=md+k*s/1;return n([`Mean ${m}, median ${md}, standard deviation ${3*s}. What is 3(mean − median)/σ?`,`मध्यक ${m}, मध्यिका ${md}, स्तरीय भिन्नता ${3*s}। 3(मध्यक − मध्यिका)/σ कति?`],k,[1,2,3],[`3 × ${m-md} ÷ ${3*s} = ${k}`])}],f:`
Mean, median and mode are equal. The skewness is... ~ मध्यक, मध्यिका र रीत बराबर छन्। विषमता कति हुन्छ? || 0 | 1 | −1
A long tail on the right means... ~ दायाँतिर लामो पुच्छर भए विषमता कस्तो हुन्छ? || Positive skew ~ धनात्मक विषमता | Negative skew ~ ऋणात्मक विषमता | No skew ~ विषमता छैन
Add 5 to every number. The standard deviation... ~ हरेक संख्यामा 5 जोड्दा स्तरीय भिन्नता के हुन्छ? || Stays the same ~ उस्तै रहन्छ | Grows by 5 ~ 5 ले बढ्छ | Becomes 0 ~ 0 हुन्छ
Double every number. The standard deviation... ~ हरेक संख्या दोब्बर गर्दा स्तरीय भिन्नता के हुन्छ? || Doubles ~ दोब्बर हुन्छ | Stays the same ~ उस्तै रहन्छ | Halves ~ आधा हुन्छ`}),
wk('Two laws of probability ~ सम्भाव्यताका दुई नियम','P(A or B) = P(A) + P(B) − P(A and B). ~ P(A वा B) = P(A) + P(B) − P(A र B)।','game-die',{m:[
 ()=>{const b=R(1,2)/10,a=R(3,5)/10,d=R(2,4)/10+.1,v=+(a+d-b).toFixed(1);return n([`P(A) = ${a}, P(B) = ${dec(d,1)}, P(A ∩ B) = ${b}. What is P(A ∪ B)?`,`P(A) = ${a}, P(B) = ${dec(d,1)}, P(A ∩ B) = ${b}। P(A ∪ B) कति?`],v,[.1,.2],[`${a} + ${dec(d,1)} − ${b} = ${v}`],null,x=>dec(x,1))},
 ()=>{const a=R(1,9),b=R(1,9);return c([`A and B are independent. P(A) = ${a/10}, P(B) = ${b/10}. What is P(A and B)?`,`A र B अनाश्रित छन्। P(A) = ${a/10}, P(B) = ${b/10}। P(A र B) कति?`],dec(a*b/100,2),[dec((a+b)/10,1),dec(a*b/100+.05,2),dec(a*b/100+.1,2)],[`${a/10} × ${b/10} = ${dec(a*b/100,2)}`],'game-die')},
 ()=>{const a=R(2,6),b=a+R(1,3);return c([`A solves it with chance 1/${a}, B with 1/${b}. What is the chance that neither solves it?`,`A ले हल गर्ने सम्भावना 1/${a}, B को 1/${b}। दुवैले हल नगर्ने सम्भावना कति?`],fr((a-1)*(b-1),a*b),[fr(1,a*b),fr(a+b-1,a*b),fr(1,a+b)],[`${a-1}/${a} × ${b-1}/${b} = ${fr((a-1)*(b-1),a*b)}`],'puzzle-piece')},
 ()=>{const t=R(3,10)*10,h=R(1,t/10-1)*10;return c([`A coin was thrown ${t} times and gave ${h} heads. What is the empirical P(head)?`,`सिक्का ${t} पटक फाल्दा ${h} पटक शिर आयो। प्रयोगात्मक P(शिर) कति?`],fr(h,t),[fr(t-h+1,t+1),fr(h+1,t+2),'1/5'],[`${h}/${t} = ${fr(h,t)}`],'coin')},
 ()=>{const s=R(2,12),k=6-Math.abs(7-s);return c([`Two dice are thrown. What is P(sum is ${s})?`,`दुई डाइस फालियो। P(जोड ${s}) कति?`],fr(k,36),[fr(k+1,36),fr(k+2,36)],[[`${k} of the 36 pairs add to ${s}.`,`36 जोडीमा ${k} वटाको जोड ${s} हुन्छ।`]],'game-die')}],f:`
If A and B are independent, knowing A... ~ A र B अनाश्रित भए, A थाहा पाउँदा... || Does not change P(B) ~ P(B) फेरिँदैन | Makes B certain ~ B निश्चित हुन्छ | Stops B ~ B हुँदैन
For mutually exclusive events, P(A and B) is... ~ पारस्परिक निषेधक घटनामा P(A र B) कति हुन्छ? || 0 | 1 | 1/2
One card from 52. What is P(a king)? ~ 52 पत्तीबाट एउटा। P(बादशाह) कति? |joker| 1/13 | 1/52 | 1/4
Three coins are thrown. How many outcomes? ~ तीन सिक्का फालियो। कति नतिजा सम्भव छन्? |coin| 8 | 6 | 3`}),
wk('Limits ~ सीमा','If you get 0/0, factor and cancel first. ~ 0/0 आए पहिले खण्डीकरण गरेर काट।','magnifying-glass-tilted-right',{m:[
 ()=>{const a=R(1,12);return n([`As x → ${a}, what is the limit of (x² − ${a*a})/(x − ${a})?`,`x → ${a} हुँदा (x² − ${a*a})/(x − ${a}) को सीमा कति?`],2*a,[a,1,2],[`(x − ${a})(x + ${a})/(x − ${a}) = x + ${a}`,`${a} + ${a} = ${2*a}`])},
 ()=>{const a=R(1,4),p=R(3,5);return n([`As x → ${a}, what is the limit of (x${U(p)} − ${a**p})/(x − ${a})?`,`x → ${a} हुँदा (x${U(p)} − ${a**p})/(x − ${a}) को सीमा कति?`],p*a**(p-1),[a,p,1],[`n aⁿ⁻¹ = ${p} × ${a}${U(p-1)} = ${p*a**(p-1)}`])},
 ()=>{const a=R(1,6),b=R(2,6),k=R(1,9);return n([`As x → ${a}, what is the limit of ${b}x + ${k}?`,`x → ${a} हुँदा ${b}x + ${k} को सीमा कति?`],b*a+k,[1,b,2],[`${b} × ${a} + ${k} = ${b*a+k}`])},
 ()=>{const a=R(2,9),b=R(2,9);return c([`As x → 0, what is the limit of sin ${a}x / ${b}x?`,`x → 0 हुँदा sin ${a}x / ${b}x को सीमा कति?`],fr(a,b),[fr(b,a+b+1),fr(a+1,b),'0'],['sin θ/θ → 1',`${a}/${b} = ${fr(a,b)}`])},
 ()=>{const a=R(1,9),b=R(2,5),k=R(1,9),l=R(1,9);return c([`As x → ∞, what is the limit of (${a}x² + ${k})/(${b}x² + ${l})?`,`x → ∞ हुँदा (${a}x² + ${k})/(${b}x² + ${l}) को सीमा कति?`],fr(a,b),[fr(k+a+1,l+b),'∞','0'],[['Divide top and bottom by x².','अंश र हरलाई x² ले भाग गर।']])}],f:`
Which one is an indeterminate form? ~ अनिश्चित रूप कुन हो? || 0/0 | 5/1 | 0/5
As x → 0, the limit of sin x/x is... ~ x → 0 हुँदा sin x/x को सीमा कति? || 1 | 0 | ∞
As x → ∞, the limit of 1/x is... ~ x → ∞ हुँदा 1/x को सीमा कति? || 0 | 1 | ∞
As x → 0, the limit of (eˣ − 1)/x is... ~ x → 0 हुँदा (eˣ − 1)/x को सीमा कति? || 1 | 0 | e`}),
wk('Continuity ~ निरन्तरता','Left limit = right limit = the value there. ~ बायाँ सीमा = दायाँ सीमा = त्यहाँको मान।','link',{m:[
 ()=>{const a=R(1,9),b=R(1,6),v=b*a+R(1,5);return c([`f(x) = ${b}x for x < ${a}, and ${v} for x ≥ ${a}. At x = ${a} it is...`,`x < ${a} मा f(x) = ${b}x, x ≥ ${a} मा ${v}। x = ${a} मा फलन कस्तो छ?`],['Not continuous','निरन्तर छैन'],[['Continuous','निरन्तर छ'],['Always zero','सधैँ शून्य']],[[`Left ${a*b}, right ${v}.`,`बायाँ ${a*b}, दायाँ ${v}।`]])},
 ()=>{const a=R(1,9),b=R(2,6),k=R(1,9);return n([`f(x) = ${b}x + ${k} for x < ${a}, and K for x ≥ ${a}. Which K makes it continuous?`,`x < ${a} मा f(x) = ${b}x + ${k}, x ≥ ${a} मा K। K कति भए निरन्तर हुन्छ?`],a*b+k,[1,2,b],[`${b} × ${a} + ${k} = ${a*b+k}`])},
 ()=>{const a=R(1,9);return n([`f(x) = (x² − ${a*a})/(x − ${a}). Which f(${a}) would fill the hole?`,`f(x) = (x² − ${a*a})/(x − ${a})। f(${a}) कति भए खाली ठाउँ भरिन्छ?`],2*a,[1,a,2],[`x + ${a} → ${2*a}`],'hole')},
 ()=>{const a=R(1,12);return c([`Where is 1/(x − ${a}) not continuous?`,`1/(x − ${a}) कहाँ निरन्तर छैन?`],`x = ${a}`,[`x = −${a}`,`x = ${a+1}`,'x = 0'],[[`The bottom is 0 at x = ${a}.`,`x = ${a} मा हर 0 हुन्छ।`]])}],f:`
A continuous graph can be drawn... ~ निरन्तर फलनको ग्राफ कसरी कोर्न सकिन्छ? |pencil| Without lifting the pencil ~ पेन्सिल नउठाई | Only with dots ~ थोप्लाले मात्र | Only on a computer ~ कम्प्युटरमा मात्र
A hole that one new value can fill is called... ~ एउटा मान राखे भरिने खाली ठाउँलाई के भन्छन्? |hole| Removable discontinuity ~ हटाउन सकिने विच्छिन्नता | Infinite discontinuity ~ अनन्त विच्छिन्नता | Continuity ~ निरन्तरता
Left and right limits exist but differ. This is a... ~ बायाँ र दायाँ सीमा छन् तर फरक छन्। यो के हो? || Jump ~ फड्को विच्छिन्नता | Hole ~ खाली ठाउँ | Tangent ~ स्पर्शरेखा
Every polynomial is continuous... ~ बहुपदीय फलन कहाँ निरन्तर हुन्छ? || Everywhere ~ सबै ठाउँमा | Only at 0 ~ 0 मा मात्र | Nowhere ~ कतै पनि हुँदैन`}),
wk('Derivatives ~ डेरिभेटिभ','xⁿ becomes n xⁿ⁻¹. ~ xⁿ को डेरिभेटिभ n xⁿ⁻¹ हुन्छ।','racing-car',{m:[
 ()=>{const k=R(1,9),p=R(2,7);return c([`What is the derivative of ${tm(k,p)}?`,`${tm(k,p)} को डेरिभेटिभ कति?`],tm(k*p,p-1),[tm(k*p,p),tm(k,p-1),tm(k+p,p-1),tm(k*p+1,p-1)],[`${k} × ${p} = ${k*p}`,`x${U(p)} → x${p-1===1?'':U(p-1)}`])},
 ()=>{const a=R(1,6),b=R(1,9),d=R(1,9);return c([`What is the derivative of ${tm(a,2)} + ${b}x + ${d}?`,`${tm(a,2)} + ${b}x + ${d} को डेरिभेटिभ कति?`],`${2*a}x + ${b}`,[`${2*a}x + ${b+d}`,`${a}x + ${b+20}`],[['A number alone becomes 0.','संख्या मात्र भए 0 हुन्छ।']])},
 ()=>{const a=R(1,5),b=R(1,9),x=R(1,6);return n([`y = ${tm(a,2)} + ${b}x. What is dy/dx at x = ${x}?`,`y = ${tm(a,2)} + ${b}x। x = ${x} मा dy/dx कति?`],2*a*x+b,[1,2,a],[`dy/dx = ${2*a}x + ${b}`,`= ${2*a*x+b}`])},
 ()=>{const a=R(2,5),b=R(1,7),p=R(3,6);return c([`What is the derivative of (${a}x + ${b})${U(p)}?`,`(${a}x + ${b})${U(p)} को डेरिभेटिभ कति?`],`${a*p}(${a}x + ${b})${U(p-1)}`,[`${p}(${a}x + ${b})${U(p-1)}`,`${a*p}(${a}x + ${b})${U(p)}`],[['Chain rule: outside first, then the inside.','श्रृङ्खला नियम: पहिले बाहिर, अनि भित्र।']])},
 ()=>{const k=R(1,6),p=R(3,5);return c([`What is the second derivative of ${tm(k,p)}?`,`${tm(k,p)} को दोस्रो डेरिभेटिभ कति?`],tm(k*p*(p-1),p-2),[tm(k*p,p-1),tm(k*p*p,p-2)],[`${tm(k*p,p-1)} → ${tm(k*p*(p-1),p-2)}`])}],f:`
What is the derivative of sin x? ~ sin x को डेरिभेटिभ कति? || cos x | −cos x | tan x
What is the derivative of cos x? ~ cos x को डेरिभेटिभ कति? || −sin x | sin x | −cos x
What is the derivative of eˣ? ~ eˣ को डेरिभेटिभ कति? || eˣ | x eˣ | 1/x
What is the derivative of ln x? ~ ln x को डेरिभेटिभ कति? || 1/x | eˣ | x
The product rule: (uv)′ equals... ~ गुणन नियम: (uv)′ कति हुन्छ? || u′v + uv′ | u′v′ | u′v − uv′`}),
wk('Using derivatives ~ डेरिभेटिभको प्रयोग','Slope = dy/dx. At a top or bottom it is 0. ~ झुकाव = dy/dx। टुप्पो वा पिँधमा 0 हुन्छ।','roller-coaster',{m:[
 ()=>{const a=R(1,9),k=R(1,20);return n([`At which x is x² − ${2*a}x + ${k} lowest?`,`x² − ${2*a}x + ${k} कुन x मा सबैभन्दा सानो हुन्छ?`],a,[1,2,a],[`2x − ${2*a} = 0`,`x = ${a}`],'chart-decreasing')},
 ()=>{const a=R(1,9);return n([`What is the greatest value of ${2*a}x − x²?`,`${2*a}x − x² को सबैभन्दा ठुलो मान कति?`],a*a,[1,a,2],[`x = ${a}`,`${2*a*a} − ${a*a} = ${a*a}`],'mountain')},
 ()=>{const a=R(1,4),t=R(1,6),b=R(1,9);return n([`s = ${tm(a,2).replace('x','t')} + ${b}t metres. What is the speed at t = ${t} s?`,`s = ${tm(a,2).replace('x','t')} + ${b}t मिटर। t = ${t} से. मा वेग कति?`],2*a*t+b,[1,2,b],[`v = ${2*a}t + ${b} = ${2*a*t+b}`],'racing-car',x=>[`${x} m/s`,`${x} मि./से.`])},
 ()=>{const p=R(2,20)*4;return n([`A rope of ${p} m makes a rectangle. What is the greatest area?`,`${p} मि. डोरीले आयत बनाइयो। सबैभन्दा ठुलो क्षेत्रफल कति?`],(p/4)**2,[1,2,p/4],[[`A square: side ${p/4} m`,`वर्ग: भुजा ${p/4} मि.`],`${p/4}² = ${(p/4)**2}`],'knot',m2)},
 ()=>{const r=R(1,9),k=R(1,5);return c([`A circle’s radius grows ${k} cm/s. How fast does the area grow at r = ${r} cm?`,`वृत्तको अर्धव्यास ${k} सेमी/से. ले बढ्छ। r = ${r} सेमी हुँदा क्षेत्रफल कति छिटो बढ्छ?`],[`${2*r*k}π cm²/s`,`${2*r*k}π सेमी²/से.`],[[`${r*r*k+(r===2?1:0)}π cm²/s`,`${r*r*k+(r===2?1:0)}π सेमी²/से.`],[`${2*r*k+k}π cm²/s`,`${2*r*k+k}π सेमी²/से.`],[`${2*r*k+2*k+1}π cm²/s`,`${2*r*k+2*k+1}π सेमी²/से.`]],[`dA/dt = 2πr × dr/dt`],circ('r'))}],f:`
If dy/dx > 0, the graph is going... ~ dy/dx > 0 भए ग्राफ कता जान्छ? |chart-increasing| Up ~ माथि | Down ~ तल | Flat ~ तेर्सो
If dy/dx = 0 and the second derivative is negative, there is a... ~ dy/dx = 0 र दोस्रो डेरिभेटिभ ऋणात्मक भए त्यहाँ के हुन्छ? || Maximum ~ अधिकतम मान | Minimum ~ न्यूनतम मान | Hole ~ खाली ठाउँ
If dy/dx = 0 and the second derivative is positive, there is a... ~ dy/dx = 0 र दोस्रो डेरिभेटिभ धनात्मक भए त्यहाँ के हुन्छ? || Minimum ~ न्यूनतम मान | Maximum ~ अधिकतम मान | Jump ~ फड्को
A point where the curve changes its bend is a point of... ~ वक्रको मोडाइ फेरिने बिन्दुलाई के भन्छन्? || Inflection ~ इन्फ्लेक्सन बिन्दु | Contact ~ स्पर्श बिन्दु | Origin ~ उद्गम बिन्दु`}),
wk('Integrals ~ इन्टिग्रल','xⁿ becomes xⁿ⁺¹/(n + 1) + C. ~ xⁿ को इन्टिग्रल xⁿ⁺¹/(n + 1) + C हुन्छ।','puzzle-piece',{m:[
 ()=>{const p=R(1,6),k=R(1,6)*(p+1);return c([`What is ∫ ${tm(k,p)} dx?`,`∫ ${tm(k,p)} dx कति?`],`${tm(k/(p+1),p+1)} + C`,[`${tm(k*p,p-1)} + C`,`${tm(k,p+1)} + C`,`${tm(k+1,p)} + C`],[`${k} ÷ ${p+1} = ${k/(p+1)}`])},
 ()=>{const a=R(1,6),b=R(1,9);return c([`What is ∫ (${2*a}x + ${b}) dx?`,`∫ (${2*a}x + ${b}) dx कति?`],`${tm(a,2)} + ${tm(b,1)} + C`,[`${2*a} + C`,`${tm(2*a,2)} + ${b} + C`],[`${2*a}x → ${tm(a,2)}`,`${b} → ${tm(b,1)}`])},
 ()=>{const b=R(1,6),a=R(1,4);return n([`What is ∫ from 0 to ${b} of ${2*a}x dx?`,`0 देखि ${b} सम्म ∫ ${2*a}x dx कति?`],a*b*b,[1,a,b],[`[${tm(a,2)}] = ${a} × ${b*b} = ${a*b*b}`])},
 ()=>{const a=R(1,3),b=a+R(1,4);return n([`What is ∫ from ${a} to ${b} of 3x² dx?`,`${a} देखि ${b} सम्म ∫ 3x² dx कति?`],b**3-a**3,[1,a,3],[`[x³] = ${b**3} − ${a**3} = ${b**3-a**3}`])},
 ()=>{const a=R(2,7),b=R(1,9),p=R(2,5);return c([`What is ∫ (${a}x + ${b})${U(p)} dx?`,`∫ (${a}x + ${b})${U(p)} dx कति?`],`(${a}x + ${b})${U(p+1)}/${a*(p+1)} + C`,[`(${a}x + ${b})${U(p+1)}/${p+1} + C`,`${p*a}(${a}x + ${b})${U(p-1)} + C`],[`u = ${a}x + ${b}, du = ${a} dx`])}],f:`
What is ∫ cos x dx? ~ ∫ cos x dx कति? || sin x + C | −sin x + C | cos x + C
What is ∫ sin x dx? ~ ∫ sin x dx कति? || −cos x + C | cos x + C | sin x + C
What is ∫ 1/x dx? ~ ∫ 1/x dx कति? || ln ∣x∣ + C | x² + C | −1/x² + C
What is ∫ eˣ dx? ~ ∫ eˣ dx कति? || eˣ + C | x eˣ + C | 1/x + C
Integration by parts: ∫ u dv equals... ~ खण्डशः इन्टिग्रेसन: ∫ u dv कति हुन्छ? || uv − ∫ v du | uv + ∫ v du | ∫ u du
Why do we add C? ~ C किन जोडिन्छ? || A number’s derivative is 0 ~ संख्याको डेरिभेटिभ 0 हुन्छ | C is always 1 ~ C सधैँ 1 हुन्छ | To count areas ~ क्षेत्रफल गन्न`}),
wk('Areas and number methods ~ क्षेत्रफल र सङ्ख्यात्मक विधि','Halve the gap, or follow the tangent, until you reach the root. ~ अन्तर आधा गर्दै जाऊ वा स्पर्शरेखा पछ्याऊ, मूलसम्म।','laptop',{m:[
 ()=>{const a=R(1,9),b=a+1;return c([`A root lies between ${a} and ${b}. What does bisection try next?`,`मूल ${a} र ${b} को बीचमा छ। द्विभाजन विधिले अब के जाँच्छ?`],dec(a+.5,1),[`${b+1}`,dec(a+.1,1),dec(a+.9,1)],[`(${a} + ${b}) ÷ 2 = ${a+.5}`])},
 ()=>{const [x,f,d]=[R(2,6),R(1,6),R(1,4)],F=f*d;return z([`x₀ = ${x}, f(x₀) = ${F}, f′(x₀) = ${d}. What is x₁ by Newton’s method?`,`x₀ = ${x}, f(x₀) = ${F}, f′(x₀) = ${d}। न्युटन विधिले x₁ कति?`],x-f,[`x₁ = ${x} − ${F}/${d} = ${neg(x-f)}`])},
 ()=>{const h=R(1,3)*2,[a,b,d]=[R(1,9),R(1,9),R(1,9)],v=h/2*(a+2*b+d);return n([`h = ${h}, heights ${a}, ${b}, ${d}. What is the area by the trapezoidal rule?`,`h = ${h}, उचाइ ${a}, ${b}, ${d}। ट्रापेजोइडल नियमले क्षेत्रफल कति?`],v,[1,2,h],[`${h}/2 × (${a} + 2 × ${b} + ${d}) = ${v}`],'bar-chart')},
 ()=>{const h=3*R(1,2),[a,b,d]=[R(1,9),R(1,9),R(1,9)],v=h/3*(a+4*b+d);return n([`h = ${h}, heights ${a}, ${b}, ${d}. What is the area by Simpson’s 1/3 rule?`,`h = ${h}, उचाइ ${a}, ${b}, ${d}। सिम्पसनको 1/3 नियमले क्षेत्रफल कति?`],v,[1,2,b],[`${h}/3 × (${a} + 4 × ${b} + ${d}) = ${v}`],'bar-chart')},
 ()=>{const b=R(1,4)*3;return n([`What is the area under y = x² from 0 to ${b}?`,`0 देखि ${b} सम्म y = x² मुनिको क्षेत्रफल कति?`],b**3/3,[1,b,3],[`${b}³/3 = ${b**3/3}`],'chart-increasing')},
 ()=>{const k=R(1,6);return c([`Which area lies between y = ${tm(k,1)} and y = x²?`,`y = ${tm(k,1)} र y = x² बीचको क्षेत्रफल कति?`],fr(k**3,6),[fr(k**3,3),fr(k**3,2)],[`∫ (${tm(k,1)} − x²) dx, 0 → ${k}`,`${fr(k**3,2)} − ${fr(k**3,3)} = ${fr(k**3,6)}`])}],f:`
Simpson’s 1/3 rule needs a number of strips that is... ~ सिम्पसनको 1/3 नियममा खण्डको संख्या कस्तो हुनुपर्छ? || Even ~ जोर | Odd ~ विजोर | Prime ~ रूढ
f(a) and f(b) have opposite signs and f is continuous. Between a and b there is a... ~ f(a) र f(b) का चिह्न उल्टा छन् र f निरन्तर छ। a र b बीचमा के हुन्छ? || Root ~ मूल | Hole ~ खाली ठाउँ | Maximum ~ अधिकतम मान
Which method usually reaches the root faster? ~ प्रायः मूलमा छिटो पुग्ने विधि कुन हो? || Newton-Raphson ~ न्युटन राफसन | Bisection ~ द्विभाजन | Guessing ~ अनुमान`}),
wk('Forces and motion ~ बल र चाल','R² = P² + Q² + 2PQ cos θ. v = u + at. ~ R² = P² + Q² + 2PQ cos θ। v = u + at।','rocket',{m:[
 ()=>{const [a,b,h]=pick(TR);return n([`Forces ${a} N and ${b} N act at right angles. What is the resultant?`,`${a} न्युटन र ${b} न्युटन बल समकोणमा लाग्छन्। परिणामी बल कति?`],h,[1,2,3],[`√(${a*a} + ${b*b}) = ${h}`],'right-arrow',x=>[`${x} N`,`${x} न्युटन`])},
 ()=>{const u=R(0,10),a=R(2,6),t=R(2,8);return n([`u = ${u} m/s, a = ${a} m/s². What is the speed after ${t} s?`,`u = ${u} मि./से., a = ${a} मि./से.²। ${t} सेकेन्डपछि वेग कति?`],u+a*t,[1,a,2],[`${u} + ${a} × ${t} = ${u+a*t}`],'racing-car',x=>[`${x} m/s`,`${x} मि./से.`])},
 ()=>{const u=R(0,10),a=R(1,4)*2,t=R(2,6),s=u*t+a*t*t/2;return n([`u = ${u} m/s, a = ${a} m/s². How far in ${t} s?`,`u = ${u} मि./से., a = ${a} मि./से.²। ${t} सेकेन्डमा कति दूरी?`],s,[1,t,a],[`${u*t} + ½ × ${a} × ${t*t} = ${s}`],'motorcycle',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const u=R(1,6)*10;return n([`A ball goes straight up at ${u} m/s. Take g = 10. How high does it go?`,`बल ${u} मि./से. ले सिधै माथि फालियो। g = 10। कति माथि पुग्छ?`],u*u/20,[5,10,2],[`u²/2g = ${u*u}/20 = ${u*u/20}`],'soccer-ball',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const p=R(2,20);return c([`Two forces of ${p} N act at 120°. What is the resultant?`,`${p} न्युटनका दुई बल 120° मा लाग्छन्। परिणामी बल कति?`],[`${p} N`,`${p} न्युटन`],[[`${2*p} N`,`${2*p} न्युटन`],['0 N','0 न्युटन']],[`${p*p} + ${p*p} − ${p*p} = ${p*p}`],cross(120))}],f:`
Lami’s theorem is about three forces that are... ~ लामीको साध्य कस्ता तीन बलका लागि हो? || In balance at one point ~ एउटै बिन्दुमा सन्तुलित | All parallel ~ सबै समानान्तर | All upward ~ सबै माथितिर
The resultant of two forces is greatest at an angle of... ~ दुई बलको परिणामी सबैभन्दा ठुलो कति कोणमा हुन्छ? || 0° | 90° | 180°
On a smooth slope of 30°, the acceleration is... ~ 30° को चिल्लो भिरालोमा प्रवेग कति हुन्छ? || g/2 | g | 2g
Slowing down with steady deceleration, a is... ~ स्थिर दरले सुस्त हुँदा a कस्तो हुन्छ? || Negative ~ ऋणात्मक | Zero ~ शून्य | Growing ~ बढ्दो`})
];
}
