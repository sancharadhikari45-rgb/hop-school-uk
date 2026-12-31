/* NEPAL CLASS 12 MATHS, a whole school year: 32 weeks, five lessons in every week.
   Follows the eight units of the government maths curriculum for Class 12. Never move a week: saved progress uses its number. */
COURSE[112] = {};
{
const {wk:week,back} = KIT.NP(112,'maths');
const {R,pick,shuf,num,how,S,I,pie} = KIT;
/* sin, cos, tan, log and the like are written in capitals inside Nepali text */
const up = s => String(s).replace(/\b(sin|cos|tan|log|lim|sec|cot|sinh|cosh|tanh)\b/g,x => x.toUpperCase()), two = x => Array.isArray(x) && x.length === 1 ? two(x[0]) : Array.isArray(x) ? [x[0],up(x[1])] : up(x) === String(x) ? x : [x,up(x)];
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
const rect = (a,b) => S(180,116,`<rect x="34" y="12" width="130" height="72" fill="#8fd3f0" stroke="${I}" stroke-width="4"/>`+txt(99,112,a)+txt(17,54,b));
const grid = (x,y) => S(170,170,Array.from({length:9},(_,i) => `<path d="M${5+i*20} 5V165M5 ${5+i*20}H165" stroke="#d9c3e6" stroke-width="1.5"/>`).join('')+`<path d="M85 5V165M5 85H165" stroke="${I}" stroke-width="4"/>`+txt(159,80,'x',14)+txt(94,16,'y',14)+`<circle cx="${85+x*20}" cy="${85-y*20}" r="7" fill="#e8476f" stroke="${I}" stroke-width="3"/>`);
const bars = v => S(200,140,[0,1,2,3,4,5,6].map(i => `<path d="M34 ${112-i*16}H194" stroke="#d9c3e6" stroke-width="1.5"/><text x="29" y="${115-i*16}" font-size="12" font-weight="800" text-anchor="end" fill="${I}">${i*5}</text>`).join('')+v.map((x,i) => `<rect x="${42+i*39}" y="${112-x*16}" width="26" height="${x*16}" rx="3" fill="${['#ff8a3d','#23a9d8','#e8476f','#58a845'][i]}"/>`+txt(55+i*39,131,'ABCD'[i])).join(''));

const U = k => String(k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const cm = x => [`${x} cm`,`${x} सेमी`];
/* two parallel lines cut by a third; a at the top right, ? somewhere below */
const par2 = (a,where) => { const t = Math.tan(a*Math.PI/180), X = y => 100-(y-70)/t, p = where === 'corr' ? [X(105)+20,99] : where === 'alt' ? [X(105)-20,99] : [X(105)+22,124];
  return S(200,140,`<path d="M10 40H190M10 105H190" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M${X(8)} 8L${X(134)} 134" stroke="#e8476f" stroke-width="5" stroke-linecap="round"/>`+(where === 'alt' ? txt(X(40)+24,57,`${180-a}°`,14)+txt(X(105)-20,99,'?',18) : txt(X(40)+26,34,`${a}°`,14)+txt(p[0],p[1],'?',18))) };
/* a line graph of five days */
const graph = v => S(210,140,[0,1,2,3,4,5,6].map(i => `<path d="M34 ${112-i*16}H200" stroke="#d9c3e6" stroke-width="1.5"/><text x="29" y="${115-i*16}" font-size="12" font-weight="800" text-anchor="end" fill="${I}">${i*5}</text>`).join('')+`<path d="M${v.map((x,i) => `${50+i*34} ${112-x*16}`).join('L')}" fill="none" stroke="#e8476f" stroke-width="4"/>`+v.map((x,i) => `<circle cx="${50+i*34}" cy="${112-x*16}" r="5" fill="#ff8a3d" stroke="${I}" stroke-width="2"/>`+txt(50+i*34,131,'ABCDE'[i],14)).join(''));

/* + 3 or − 3 inside an expression */
const sg = x => x < 0 ? ` − ${-x}` : ` + ${x}`;
/* 3x, x or −x inside an expression */
const sx = x => (x < 0 ? ' − ' : ' + ')+(Math.abs(x) === 1 ? '' : Math.abs(x))+'x';
/* two overlapping circles with three numbers */
const venn = (a,b,d) => S(220,130,`<rect x="4" y="4" width="212" height="122" rx="6" fill="#fff8ea" stroke="${I}" stroke-width="3"/><circle cx="86" cy="68" r="46" fill="#8fd3f0" fill-opacity=".7" stroke="${I}" stroke-width="3"/><circle cx="134" cy="68" r="46" fill="#ffb27a" fill-opacity=".7" stroke="${I}" stroke-width="3"/>`+txt(64,74,a)+txt(112,74,b)+txt(156,74,d)+txt(34,28,'A',15)+txt(186,28,'B',15));
/* a triangle with a right angle */
const rt = (a,b,h) => S(190,140,`<path d="M40 14V112H160Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M40 96H54V112" fill="none" stroke="${I}" stroke-width="3"/>`+txt(20,68,a)+txt(98,131,b)+txt(120,54,h));
const circ = t => S(140,140,`<circle cx="70" cy="70" r="58" fill="#ffd97a" stroke="${I}" stroke-width="4"/><path d="M70 70H128" stroke="${I}" stroke-width="4"/><circle cx="70" cy="70" r="4" fill="${I}"/>`+txt(98,62,t));
const pt = (x,y) => `(${neg(x)}, ${neg(y)})`;
const cm2 = x => [`${x} cm²`,`${x} वर्ग सेमी`];

/* three circles in a box, for sets */
const three = S(210,150,`<rect x="4" y="4" width="202" height="142" rx="6" fill="#fff8ea" stroke="${I}" stroke-width="3"/><circle cx="82" cy="58" r="42" fill="#8fd3f0" fill-opacity=".6" stroke="${I}" stroke-width="3"/><circle cx="128" cy="58" r="42" fill="#ffb27a" fill-opacity=".6" stroke="${I}" stroke-width="3"/><circle cx="105" cy="96" r="42" fill="#c9ecb4" fill-opacity=".6" stroke="${I}" stroke-width="3"/>`+txt(52,48,'A')+txt(158,48,'B')+txt(105,130,'C'));
/* a right triangle with an angle at the bottom right */
const tri = (a,b,h,t='θ') => S(190,140,`<path d="M40 14V112H160Z" fill="#c9ecb4" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M40 96H54V112" fill="none" stroke="${I}" stroke-width="3"/>`+txt(20,68,a)+txt(98,131,b)+txt(122,54,h)+txt(132,105,t,15));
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

const fact = k => k < 2 ? 1 : k*fact(k-1), P = (a,r) => fact(a)/fact(a-r), Cn = (a,r) => Math.round(P(a,r)/fact(r));
const det = (a,b,d,e) => a*e-b*d;
/* an ellipse and a hyperbola */
const ell = S(200,130,`<path d="M10 65H190M100 8V122" stroke="${I}" stroke-width="3"/><ellipse cx="100" cy="65" rx="76" ry="44" fill="#8fd3f0" fill-opacity=".6" stroke="${I}" stroke-width="4"/><circle cx="40" cy="65" r="5" fill="#e8476f"/><circle cx="160" cy="65" r="5" fill="#e8476f"/>`+txt(66,59,'a',15)+txt(111,42,'b',15));
const hyp = S(200,130,`<path d="M6 65H194M100 6V124" stroke="${I}" stroke-width="3"/><path d="M176 10Q92 65 176 120M24 10Q108 65 24 120" fill="none" stroke="#e8476f" stroke-width="5"/><circle cx="152" cy="65" r="5" fill="#23a9d8"/><circle cx="48" cy="65" r="5" fill="#23a9d8"/>`);
/* a cloud of dots going up, down or nowhere */
const dots = k => S(170,140,`<path d="M20 10V120H160" fill="none" stroke="${I}" stroke-width="4"/>`+Array.from({length:9},(_,i) => { const j = [4,-6,7,-3,5,-7,3,-4,6][i], y = k > 0 ? 104-i*10+j : k < 0 ? 24+i*10+j : [40,92,58,30,98,70,36,88,52][i]; return `<circle cx="${34+i*14}" cy="${y}" r="5" fill="#ff8a3d" stroke="${I}" stroke-width="2"/>` }).join(''));
const trip = (a,b,d) => `(${neg(a)}, ${neg(b)}, ${neg(d)})`;

COURSE[112].maths = [
/* ---- first term ---- */
wk('Arrangements ~ क्रमचय','Order matters: P(n, r) = n! ÷ (n − r)!. ~ क्रम फरक पर्छ: P(n, r) = n! ÷ (n − r)!।','books',{m:[
 ()=>{const a=R(4,8),r=R(2,3);return n([`What is P(${a}, ${r})?`,`P(${a}, ${r}) कति हुन्छ?`],P(a,r),[a,6,12],[`${Array.from({length:r},(_,i)=>a-i).join(' × ')} = ${P(a,r)}`])},
 ()=>{const a=R(3,6);return n([`In how many ways can ${a} books stand in a row?`,`${a} पुस्तक लाइनमा कति तरिकाले राख्न सकिन्छ?`],fact(a),[2,6,a],[`${a}! = ${fact(a)}`],'books')},
 ()=>{const a=R(4,7);return n([`${a} friends sit at a round table. How many ways?`,`${a} साथी गोलो टेबुलमा कति तरिकाले बस्न सक्छन्?`],fact(a-1),[2,6,a],[['In a circle, use (n − 1)!','गोलोमा (n − 1)! लिइन्छ।'],`${a-1}! = ${fact(a-1)}`],'busts-in-silhouette')},
 ()=>{const [w,x,h]=pick([['PAPA',6,'4! ÷ (2! × 2!)'],['BOOK',12,'4! ÷ 2!'],['LEVEL',30,'5! ÷ (2! × 2!)'],['BANANA',60,'6! ÷ (3! × 2!)'],['APPLE',60,'5! ÷ 2!'],['MOMO',6,'4! ÷ (2! × 2!)'],['NEPAL',120,'5!']]);return n([`How many arrangements have the letters of ${w}?`,`${w} का अक्षर कति तरिकाले मिलाउन सकिन्छ?`],x,[2,6,12],[`${h} = ${x}`],'input-latin-letters')},
 ()=>{const a=R(2,5),b=R(2,5),d=R(2,4);return n([`${a} shirts, ${b} trousers and ${d} caps. How many sets of dress?`,`${a} कमिज, ${b} पाइन्ट र ${d} टोपी। कति जोडी पहिरन?`],a*b*d,[1,a,b],[`${a} × ${b} × ${d} = ${a*b*d}`],'t-shirt')}],f:`
What is 0! ? ~ 0! कति हुन्छ? || 1 | 0 | ∞
P(n, n) equals... ~ P(n, n) केसँग बराबर हुन्छ? || n! | 1 | n
Which one needs order? ~ कुनमा क्रम चाहिन्छ? |trophy| First, second and third prize ~ प्रथम, द्वितीय र तृतीय पुरस्कार | Three people in a team ~ टोलीका तीन जना | Two fruits in a bag ~ झोलाका दुई फल`}),
wk('Choices ~ सञ्चय','Order does not matter: C(n, r) = n! ÷ (r! (n − r)!). ~ क्रम फरक पर्दैन: C(n, r) = n! ÷ (r! (n − r)!)।','red-apple',{m:[
 ()=>{const a=R(4,9),r=R(2,3);return n([`What is C(${a}, ${r})?`,`C(${a}, ${r}) कति हुन्छ?`],Cn(a,r),[1,a,5],[`P(${a}, ${r}) ÷ ${r}! = ${P(a,r)} ÷ ${fact(r)} = ${Cn(a,r)}`])},
 ()=>{const a=R(4,12);return n([`${a} people all shake hands once. How many handshakes?`,`${a} जनाले एकअर्कासँग एक पटक हात मिलाए। कति पटक हात मिल्यो?`],Cn(a,2),[1,a,3],[`C(${a}, 2) = ${a} × ${a-1} ÷ 2 = ${Cn(a,2)}`],'handshake')},
 ()=>{const a=R(3,6),b=R(3,5);return n([`Choose 2 of ${a} boys and 1 of ${b} girls. How many ways?`,`${a} केटाबाट 2 र ${b} केटीबाट 1 छान्ने कति तरिका छन्?`],Cn(a,2)*b,[1,b,3],[`C(${a}, 2) × ${b} = ${Cn(a,2)} × ${b} = ${Cn(a,2)*b}`],'busts-in-silhouette')},
 ()=>{const a=R(5,10);return n([`How many diagonals has a polygon with ${a} sides?`,`${a} भुजा भएको बहुभुजमा कति विकर्ण हुन्छन्?`],Cn(a,2)-a,[1,a,2],[`C(${a}, 2) − ${a} = ${Cn(a,2)-a}`])},
 ()=>{const a=R(8,20),r=R(2,a-2);if(2*r===a)return n(['What is C(5, 5)?','C(5, 5) कति हुन्छ?'],1,[1,4],['5! ÷ (5! × 0!) = 1']);return n([`C(${a}, ${r}) = C(${a}, k). k is not ${r}. What is k?`,`C(${a}, ${r}) = C(${a}, k)। k ${r} होइन। k कति?`],a-r,[1,2,3],[['C(n, r) = C(n, n − r)'],`k = ${a} − ${r} = ${a-r}`])}],f:`
C(n, 0) equals... ~ C(n, 0) केसँग बराबर हुन्छ? || 1 | 0 | n
C(n, r) + C(n, r − 1) equals... ~ C(n, r) + C(n, r − 1) केसँग बराबर हुन्छ? || C(n + 1, r) | C(n, r + 1) | C(2n, r)
Which one is a choice, not an arrangement? ~ क्रमचय होइन, सञ्चय कुन हो? || Picking 11 players ~ 11 खेलाडी छान्नु | Making a phone code ~ फोनको कोड बनाउनु | Lining up for a photo ~ तस्बिरका लागि लाइन लाग्नु`}),
wk('The binomial theorem ~ द्विपद साध्य','(a + b)ⁿ has n + 1 terms. ~ (a + b)ⁿ मा n + 1 पद हुन्छन्।','puzzle-piece',{m:[
 ()=>{const k=R(4,15);return n([`How many terms has (a + b)${U(k)}?`,`(a + b)${U(k)} मा कति पद हुन्छन्?`],k+1,[1,2],[`${k} + 1 = ${k+1}`])},
 ()=>{const k=R(3,7);return n([`What is the sum of the coefficients of (1 + x)${U(k)}?`,`(1 + x)${U(k)} का गुणाङ्कको योग कति?`],2**k,[2,4,k],[['Put x = 1.','x = 1 राख।'],`2${U(k)} = ${2**k}`])},
 ()=>{const k=R(4,8),r=R(2,3);return n([`In (1 + x)${U(k)}, what is the coefficient of x${U(r)}?`,`(1 + x)${U(k)} मा x${U(r)} को गुणाङ्क कति?`],Cn(k,r),[1,k,3],[`C(${k}, ${r}) = ${Cn(k,r)}`])},
 ()=>{const a=R(2,4);return n([`In (1 + ${a}x)³, what is the coefficient of x²?`,`(1 + ${a}x)³ मा x² को गुणाङ्क कति?`],3*a*a,[a,3,a*a],[`C(3, 2) × ${a}² = ${3*a*a}`])},
 ()=>{const k=R(3,6);return c([`Which row of Pascal’s triangle is for (a + b)${U(k)}?`,`(a + b)${U(k)} का लागि पास्कलको त्रिभुजको पङ्क्ति कुन हो?`],Array.from({length:k+1},(_,i)=>Cn(k,i)).join(' '),[Array.from({length:k+2},(_,i)=>Cn(k+1,i)).join(' '),Array.from({length:k},(_,i)=>Cn(k-1,i)).join(' ')],[[`It has ${k+1} numbers and starts 1, ${k}.`,`यसमा ${k+1} अङ्क हुन्छन् र 1, ${k} बाट सुरु हुन्छ।`]])}],f:`
In (a + b)ⁿ, the powers in each term add up to... ~ (a + b)ⁿ को हरेक पदमा घातको योग कति हुन्छ? || n | n + 1 | 2n
In (a − b)ⁿ, the signs... ~ (a − b)ⁿ मा चिह्न कस्ता हुन्छन्? || Go + and − in turn ~ पालैपालो + र − | Are all + ~ सबै + | Are all − ~ सबै −
Whose triangle gives binomial coefficients? ~ द्विपद गुणाङ्क दिने त्रिभुज कसको हो? || Pascal ~ पास्कल | Newton ~ न्युटन | Euler ~ अयलर`}),
wk('General term, e and log series ~ साधारण पद, e र लगको श्रेणी','T(r + 1) = C(n, r) aⁿ⁻ʳ bʳ. ~ T(r + 1) = C(n, r) aⁿ⁻ʳ bʳ।','infinity',{m:[
 ()=>{const k=2*R(2,7);return n([`Which term is the middle one in (a + b)${U(k)}?`,`(a + b)${U(k)} मा बिचको पद कतिऔँ हो?`],k/2+1,[1,2],[`${k} ÷ 2 + 1 = ${k/2+1}`])},
 ()=>{const k=2*R(2,5);return n([`What is the term without x in (x + 1/x)${U(k)}?`,`(x + 1/x)${U(k)} मा x नभएको पद कति हो?`],Cn(k,k/2),[1,k,2],[`C(${k}, ${k/2}) = ${Cn(k,k/2)}`])},
 ()=>{const k=R(5,9),r=R(3,5);return c([`Which is term ${r} of (1 + x)${U(k)}?`,`(1 + x)${U(k)} को ${r} औँ पद कुन हो?`],`${Cn(k,r-1)}x${U(r-1)}`,[`${Cn(k,r)}x${U(r)}`,`${Cn(k,r-1)}x${U(r)}`,`${Cn(k,r-1)+1}x${U(r-1)}`],[`T(${r}) = C(${k}, ${r-1}) x${U(r-1)}`])},
 ()=>{const k=R(2,5);return c([`In the series of eˣ, what is the coefficient of x${U(k)}?`,`eˣ को श्रेणीमा x${U(k)} को गुणाङ्क कति?`],`1/${fact(k)}`,[`1/${k+(k===2?1:0)}`,`${fact(k)}`,`1/${fact(k+1)}`],[`1 ÷ ${k}! = 1/${fact(k)}`])},
 ()=>{const a=R(2,9);return c([`For small x, (1 + x)${U(a)} is about...`,`सानो x का लागि (1 + x)${U(a)} करिब...`],`1 + ${a}x`,[`1 + x`,`${a} + x`],[['(1 + x)ⁿ ≈ 1 + nx']])}],f:`
What is e to two decimals? ~ e को मान दुई दशमलवसम्म कति हो? || 2.72 | 3.14 | 1.41
1 + 1/1! + 1/2! + 1/3! + … equals... ~ 1 + 1/1! + 1/2! + 1/3! + … केसँग बराबर हुन्छ? || e | π | 2
The series x − x²/2 + x³/3 − … is for... ~ x − x²/2 + x³/3 − … केको श्रेणी हो? || log(1 + x) | eˣ | sin x
The series of (1 + x)⁻¹ is... ~ (1 + x)⁻¹ को श्रेणी कुन हो? || 1 − x + x² − … | 1 + x + x² + … | 1 − 2x + 3x² − …
The series of (1 + x)⁻¹ works only if... ~ (1 + x)⁻¹ को श्रेणी कहिले मिल्छ? || −1 < x < 1 | x > 1 | x = 5`}),
wk('Groups ~ प्रारम्भिक समूह सिद्धान्त','A group: closed, associative, with an identity and inverses. ~ समूह: बन्द, सहचर, एकात्मक र विपरीत तत्त्व भएको।','clockwise-vertical-arrows',{m:[
 ()=>{const m=R(5,9),a=R(2,m-1),b=R(2,m-1);return n([`What is ${a} + ${b} in modulo ${m}?`,`मोडुलो ${m} मा ${a} + ${b} कति?`],(a+b)%m,[1,2,3],[`${a+b} − ${m*Math.floor((a+b)/m)} = ${(a+b)%m}`],'clockwise-vertical-arrows')},
 ()=>{const m=pick([5,7,11]),a=R(2,m-1),b=R(2,m-1);return n([`What is ${a} × ${b} in modulo ${m}?`,`मोडुलो ${m} मा ${a} × ${b} कति?`],a*b%m,[1,2,3],[`${a*b} ÷ ${m}: ${a*b%m}`],'clockwise-vertical-arrows')},
 ()=>{const m=R(5,12),a=R(1,m-1);return n([`In modulo ${m} addition, what is the inverse of ${a}?`,`मोडुलो ${m} को जोडमा ${a} को विपरीत कति?`],m-a,[1,2,3],[`${a} + ${m-a} = ${m} → 0`])},
 ()=>{const k=R(1,5),a=R(2,9),b=R(2,9);return n([`a ∗ b = a + b − ${k}. What is ${a} ∗ ${b}?`,`a ∗ b = a + b − ${k} भए ${a} ∗ ${b} कति?`],a+b-k,[1,k,2],[`${a} + ${b} − ${k} = ${a+b-k}`])},
 ()=>{const k=R(1,9);return n([`a ∗ b = a + b − ${k}. What is the identity?`,`a ∗ b = a + b − ${k} मा एकात्मक तत्त्व कुन हो?`],k,[1,k,2],[`a + e − ${k} = a → e = ${k}`])}],f:`
Which one is a group under addition? ~ जोडमा समूह बन्ने कुन हो? || Integers ~ पूर्णाङ्क | Natural numbers ~ प्राकृतिक संख्या | {1, 2, 3}
The identity for multiplication is... ~ गुणनको एकात्मक तत्त्व कुन हो? || 1 | 0 | −1
The identity for addition is... ~ जोडको एकात्मक तत्त्व कुन हो? || 0 | 1 | −1
A group with a ∗ b = b ∗ a is called... ~ a ∗ b = b ∗ a हुने समूहलाई के भन्छन्? || Abelian ~ आबेलियन | Empty ~ रिक्त | Odd ~ विजोर
Is {1, −1} a group under multiplication? ~ के {1, −1} गुणनमा समूह हो? || Yes ~ हो | No, it is not closed ~ होइन, बन्द छैन | No, it has no identity ~ होइन, एकात्मक छैन
Which set of roots forms a group of three? ~ तीन तत्त्वको समूह कुन हो? || {1, ω, ω²} | {0, ω, ω²} | {1, 2, 3}
Subtraction of integers is not a group because it is not... ~ पूर्णाङ्कको घटाउ समूह होइन, किनकि यो... || Associative ~ सहचर छैन | Closed ~ बन्द छैन | Defined ~ परिभाषित छैन`}),
wk('De Moivre’s theorem ~ डी मोइभरको साध्य','(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ. ~ (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ।','compass',{m:[
 ()=>{const t=pick([10,15,20,30]),k=pick([2,3,4]);return c([`(cos ${t}° + i sin ${t}°)${U(k)} = cos θ + i sin θ. What is θ?`,`(cos ${t}° + i sin ${t}°)${U(k)} = cos θ + i sin θ भए θ कति?`],deg(t*k),[deg(t+k),deg(t),deg(t*k+10)],[`${k} × ${t}° = ${t*k}°`])},
 ()=>{const [t,k,v]=pick([[45,2,'i'],[30,3,'i'],[60,3,'−1'],[45,4,'−1'],[90,4,'1'],[36,5,'−1'],[18,5,'i'],[72,5,'1'],[120,3,'1'],[30,6,'−1']]);return c([`What is (cos ${t}° + i sin ${t}°)${U(k)}?`,`(cos ${t}° + i sin ${t}°)${U(k)} कति हुन्छ?`],v,shuf(['1','−1','i','−i'].filter(x=>x!==v)),[`${k} × ${t}° = ${t*k}°`,`cos ${t*k}° + i sin ${t*k}° = ${v}`])},
 ()=>{const r=R(2,3),k=R(2,4),t=pick([10,20,15]);return c([`z = ${r}(cos ${t}° + i sin ${t}°). What is the modulus of z${U(k)}?`,`z = ${r}(cos ${t}° + i sin ${t}°)। z${U(k)} को मोडुलस कति?`],r**k,[r*k+(r**k===r*k?1:0),r,r**k+2],[`${r}${U(k)} = ${r**k}`])},
 ()=>{const a=pick([20,30,40,50]),b=pick([10,15,25]);return c([`Multiply two numbers with angles ${a}° and ${b}°. What is the new angle?`,`${a}° र ${b}° कोण भएका दुई जटिल संख्या गुणन गर्दा नयाँ कोण कति?`],deg(a+b),[deg(a-b),deg(a*b),deg(a+b+10)],[`${a}° + ${b}° = ${a+b}°`])}],f:`
When you divide complex numbers, the angles... ~ जटिल संख्या भाग गर्दा कोणहरू... || Are subtracted ~ घटाइन्छन् | Are added ~ जोडिन्छन् | Are multiplied ~ गुणन हुन्छन्
How many square roots has a nonzero complex number? ~ शून्यबाहेक जटिल संख्याका कति वर्गमूल हुन्छन्? || 2 | 1 | 4
The n roots of a number stand on a... ~ संख्याका n वटा मूल कहाँ मिल्छन्? || Circle, evenly spaced ~ वृत्तमा बराबर दूरीमा | Straight line ~ सिधा रेखामा | Parabola ~ पाराबोलामा
eⁱᶿ equals... ~ eⁱᶿ केसँग बराबर हुन्छ? || cos θ + i sin θ | sin θ + i cos θ | cos θ − sin θ
eⁱᵖ with p = π equals... ~ p = π हुँदा eⁱᵖ कति हुन्छ? || −1 | 1 | 0`}),
wk('Cube roots of one ~ एकको घनमूल','1 + ω + ω² = 0 and ω³ = 1. ~ 1 + ω + ω² = 0 र ω³ = 1।','three-oclock',{m:[
 ()=>{const k=R(4,40),r=k%3;return c([`What is ω${U(k)}?`,`ω${U(k)} कति हुन्छ?`],['1','ω','ω²'][r],['1','ω','ω²'].filter((_,i)=>i!==r),[`${k} = 3 × ${Math.floor(k/3)} + ${r}`,`ω${U(k)} = ${['1','ω','ω²'][r]}`])},
 ()=>{const a=R(2,12);return c([`What is ${a} + ${a}ω + ${a}ω²?`,`${a} + ${a}ω + ${a}ω² कति हुन्छ?`],'0',[`${3*a}`,`${a}`],[`${a}(1 + ω + ω²) = 0`])},
 ()=>{const [t,v,h]=pick([['(1 + ω)³','−1','1 + ω = −ω², (−ω²)³ = −1'],['(1 + ω²)³','−1','1 + ω² = −ω, (−ω)³ = −1'],['(1 + ω − ω²)²','4ω','1 + ω = −ω² → (−2ω²)² = 4ω⁴ = 4ω'],['ω × ω²','1','ω³ = 1'],['ω + ω²','−1','1 + ω + ω² = 0'],['(1 + ω)(1 + ω²)','1','(−ω²)(−ω) = ω³ = 1'],['(2 + ω + ω²)²','1','2 − 1 = 1'],['(1 − ω)(1 − ω²)','3','1 − (ω + ω²) + ω³ = 3'],['1/ω','ω²','ω³ = 1 → ω² = 1/ω']]);return c([`What is ${t}?`,`${t} कति हुन्छ?`],v,shuf(['1','−1','ω²','3','0','4ω'].filter(x=>x!==v)),[h])},
 ()=>{const a=R(2,9);return n([`What is the real cube root of ${a**3}?`,`${a**3} को वास्तविक घनमूल कति?`],a,[1,2,3],[`${a}³ = ${a**3}`])}],f:`
How many cube roots of 1 are real? ~ 1 का कति घनमूल वास्तविक हुन्छन्? || 1 | 2 | 3
Each complex cube root of 1 is the... of the other ~ 1 का जटिल घनमूल एकअर्काका... || Square ~ वर्ग | Double ~ दोब्बर | Half ~ आधा
Which one is ω? ~ ω कुन हो? || (−1 + i√3)/2 | (1 + i)/2 | i√3
What angle lies between two cube roots of 1? ~ 1 का दुई घनमूलबिच कति कोण हुन्छ? || 120° | 90° | 60°`}),
wk('Quadratic equations ~ वर्ग समीकरण','Sum of roots = −b/a. Product = c/a. ~ मूलको योग = −b/a। गुणनफल = c/a।','puzzle-piece',{m:[
 ()=>{const p=R(1,9),r=R(1,9);return n([`x² − ${p+r}x + ${p*r} = 0. What is the sum of its roots?`,`x² − ${p+r}x + ${p*r} = 0 का मूलको योग कति?`],p+r,[1,2,3],[`−b/a = ${p+r}`])},
 ()=>{const p=R(1,9),r=R(1,9);return n([`x² − ${p+r}x + ${p*r} = 0. What is the product of its roots?`,`x² − ${p+r}x + ${p*r} = 0 का मूलको गुणनफल कति?`],p*r,[1,2,3],[`c/a = ${p*r}`])},
 ()=>{const b=R(1,8),d=R(1,12),D=b*b-4*d,k=D>0?0:D===0?1:2,A=[['Real and unequal','वास्तविक र फरक'],['Real and equal','वास्तविक र बराबर'],['Imaginary','काल्पनिक']];return c([`What are the roots of x² + ${b}x + ${d} = 0 like?`,`x² + ${b}x + ${d} = 0 का मूल कस्ता छन्?`],A[k],A.filter((_,i)=>i!==k),[`b² − 4ac = ${b*b} − ${4*d} = ${neg(D)}`])},
 ()=>{const p=R(1,7),r=R(1,7);return c([`Which equation has roots ${p} and ${r}?`,`${p} र ${r} मूल भएको समीकरण कुन हो?`],`${quad(p,r)} = 0`,[`${quad(-p,-r)} = 0`,`${quad(p,r+1)} = 0`,`${quad(p+1,r+2)} = 0`],[['x² − (sum)x + product = 0','x² − (योग)x + गुणनफल = 0']])},
 ()=>{const k=R(2,9);return n([`x² − ${2*k}x + k = 0 has equal roots. What is k?`,`x² − ${2*k}x + k = 0 का मूल बराबर छन्। k कति?`],k*k,[1,k,2],[`${4*k*k} − 4k = 0`,`k = ${k*k}`])}],f:`
If one root is 3 + 2i, the other is... ~ एउटा मूल 3 + 2i भए अर्को... || 3 − 2i | −3 + 2i | 2 + 3i
If one root is 2 + √5, with rational coefficients, the other is... ~ गुणाङ्क आनुपातिक र एउटा मूल 2 + √5 भए अर्को... || 2 − √5 | −2 + √5 | √5 − 2
One root is 0 when... ~ एउटा मूल 0 कहिले हुन्छ? || c = 0 | b = 0 | a = c
The roots are equal and opposite when... ~ मूल बराबर र विपरीत चिह्नका कहिले हुन्छन्? || b = 0 | c = 0 | a = b
Roots are reciprocals when... ~ मूल एकअर्काका व्युत्क्रम कहिले हुन्छन्? || c = a | b = a | b = 0`}),
wk('Sums of series ~ श्रेणीको योग','1 + 2 + … + n = n(n + 1)/2. ~ 1 + 2 + … + n = n(n + 1)/2।','abacus',{m:[
 ()=>{const k=R(5,30);return n([`What is 1 + 2 + 3 + … + ${k}?`,`1 + 2 + 3 + … + ${k} कति हुन्छ?`],k*(k+1)/2,[1,k,5],[`${k} × ${k+1} ÷ 2 = ${k*(k+1)/2}`],'abacus')},
 ()=>{const k=R(3,10);return n([`What is 1² + 2² + … + ${k}²?`,`1² + 2² + … + ${k}² कति हुन्छ?`],k*(k+1)*(2*k+1)/6,[1,k,5],[`${k} × ${k+1} × ${2*k+1} ÷ 6 = ${k*(k+1)*(2*k+1)/6}`],'abacus')},
 ()=>{const k=R(3,8);return n([`What is 1³ + 2³ + … + ${k}³?`,`1³ + 2³ + … + ${k}³ कति हुन्छ?`],(k*(k+1)/2)**2,[1,k,10],[`(${k} × ${k+1} ÷ 2)² = ${k*(k+1)/2}² = ${(k*(k+1)/2)**2}`],'abacus')},
 ()=>{const k=R(4,20);return n([`What is the sum of the first ${k} odd numbers?`,`पहिला ${k} विजोर संख्याको योग कति?`],k*k,[1,k,2],[`${k}² = ${k*k}`])},
 ()=>{const k=R(4,20);return n([`What is the sum of the first ${k} even numbers?`,`पहिला ${k} जोर संख्याको योग कति?`],k*(k+1),[1,k,2],[`${k} × ${k+1} = ${k*(k+1)}`])}],f:`
1 + 2 + … + n equals... ~ 1 + 2 + … + n केसँग बराबर हुन्छ? || n(n + 1)/2 | n²/2 | n(n − 1)/2
The sum of the first n cubes is... ~ पहिला n घनको योग के हो? || (Sum of first n numbers)² ~ (पहिला n संख्याको योग)² | n³ | n(n + 1)
1·2 + 2·3 + 3·4 equals... ~ 1·2 + 2·3 + 3·4 कति हुन्छ? || 20 | 18 | 24`}),
wk('Mathematical induction ~ गणितीय आगमन विधि','Step 1: true for 1. Step 2: true for k gives true for k + 1. ~ चरण 1: 1 मा सत्य। चरण 2: k मा सत्य भए k + 1 मा पनि सत्य।','ladder',{m:[
 ()=>{const [t,v,u]=pick([['2 + 4 + … + 2n = n(n + 1)',2,'2 = 1 × 2'],['1 + 3 + … + (2n − 1) = n²',1,'1 = 1²'],['1 + 4 + 7 + … = n(3n − 1)/2',1,'1 = 1 × 2 ÷ 2'],['3 + 6 + … + 3n = 3n(n + 1)/2',3,'3 = 3 × 1 × 2 ÷ 2'],['4 + 8 + … + 4n = 2n(n + 1)',4,'4 = 2 × 1 × 2'],['5 + 10 + … + 5n = 5n(n + 1)/2',5,'5 = 5 × 1 × 2 ÷ 2']]);return n([`${t}. What are both sides when n = 1?`,`${t}। n = 1 हुँदा दुवैतिर कति हुन्छ?`],v,[1,2,3],[u],'ladder')},
 ()=>{const [t,v]=pick([['1 + 2 + … + k','k + 1'],['1 + 3 + … + (2k − 1)','2k + 1'],['2 + 4 + … + 2k','2k + 2'],['1² + 2² + … + k²','(k + 1)²'],['1 + 2 + 4 + … + 2ᵏ⁻¹','2ᵏ'],['3 + 6 + … + 3k','3k + 3']]);return c([`What term comes next after ${t}?`,`${t} पछि कुन पद आउँछ?`],v,shuf(['k + 1','2k + 1','2k + 2','(k + 1)²','3k + 1','k²'].filter(x=>x!==v)),[['Put k + 1 in place of k in the last term.','अन्तिम पदमा k को ठाउँमा k + 1 राख।']],'ladder')},
 ()=>{const k=R(1,4),[a,b]=pick([[4,3],[7,6],[5,4],[8,7],[10,9]]);return n([`${a}ⁿ − 1 can always be divided by ${b}. What is (${a}${U(k)} − 1) ÷ ${b}?`,`${a}ⁿ − 1 लाई सधैँ ${b} ले भाग जान्छ। (${a}${U(k)} − 1) ÷ ${b} कति?`],(a**k-1)/b,[1,2,a],[`${a**k-1} ÷ ${b} = ${(a**k-1)/b}`])}],f:`
What is the first step of induction? ~ आगमन विधिको पहिलो चरण के हो? |ladder| Show it for n = 1 ~ n = 1 मा देखाउनु | Show it for n = 100 ~ n = 100 मा देखाउनु | Guess the end ~ अन्त्य अनुमान गर्नु
What do we assume in the second step? ~ दोस्रो चरणमा के मानिन्छ? || It is true for n = k ~ n = k मा सत्य छ | It is false ~ असत्य छ | n = 0 ~ n = 0
What do we then prove? ~ त्यसपछि के प्रमाणित गरिन्छ? || It is true for n = k + 1 ~ n = k + 1 मा सत्य छ | k = 1 ~ k = 1 | k is even ~ k जोर हो
Induction proves statements about... ~ आगमन विधिले कस्ता संख्याबारे प्रमाणित गर्छ? || Natural numbers ~ प्राकृतिक संख्या | Angles only ~ कोण मात्र | All real numbers ~ सबै वास्तविक संख्या
Induction is most like... ~ आगमन विधि केजस्तो हो? || Dominoes falling in a row ~ लहरै ढल्ने डोमिनो | A coin toss ~ सिक्का उछाल्नु | A round table ~ गोलो टेबुल
n(n + 1) is always... ~ n(n + 1) सधैँ कस्तो हुन्छ? || Even ~ जोर | Odd ~ विजोर | Prime ~ रूढ`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Systems of equations ~ रेखीय समीकरण प्रणाली','Cramer: x = D₁/D and y = D₂/D. ~ क्र्यामर: x = D₁/D र y = D₂/D।','input-numbers',{m:[
 ()=>{const x=R(1,6),y=R(1,6),a=R(1,4),b=R(1,4);const d=a===b?b+1:b;return c([`x + y = ${x+y} and ${a}x + ${d}y = ${a*x+d*y}. What is (x, y)?`,`x + y = ${x+y} र ${a}x + ${d}y = ${a*x+d*y}। (x, y) कति?`],pt(x,y),[pt(y,x),pt(x+1,y-1),pt(x-1,y+1)],[`${x} + ${y} = ${x+y}`,`${a} × ${x} + ${d} × ${y} = ${a*x+d*y}`])},
 ()=>{const a=R(1,5),b=R(1,5),d=R(1,5),e=R(1,5);return z([`${a}x + ${b}y = 7 and ${d}x + ${e}y = 9. What is D?`,`${a}x + ${b}y = 7 र ${d}x + ${e}y = 9 मा D कति?`],det(a,b,d,e),[`${a} × ${e} − ${b} × ${d} = ${neg(det(a,b,d,e))}`])},
 ()=>{const D=R(2,6),x=R(2,7);return n([`D = ${D} and D₁ = ${D*x}. What is x?`,`D = ${D} र D₁ = ${D*x} भए x कति?`],x,[1,2,3],[`x = D₁ ÷ D = ${D*x} ÷ ${D} = ${x}`])},
 ()=>{const x=R(1,5),y=R(1,5),w=R(1,5);return n([`x + y + z = ${x+y+w}, y + z = ${y+w} and z = ${w}. What is y?`,`x + y + z = ${x+y+w}, y + z = ${y+w} र z = ${w}। y कति?`],y,[1,2,3],[`y = ${y+w} − ${w} = ${y}`,`x = ${x}`])}],f:`
If D = 0 and D₁ is not 0, the system has... ~ D = 0 र D₁ शून्य नभए प्रणालीको... || No solution ~ हल हुँदैन | One solution ~ एउटा हल हुन्छ | Two solutions ~ दुई हल हुन्छन्
If D is not 0, the system has... ~ D शून्य नभए प्रणालीको... || Just one solution ~ ठीक एउटा हल हुन्छ | No solution ~ हल हुँदैन | Endless solutions ~ अनगिन्ती हल हुन्छन्
AX = B. How do we find X? ~ AX = B भए X कसरी निकाल्ने? || X = A⁻¹B | X = BA | X = B − A
Two lines with the same slope but not the same line have... ~ उही ढल्काइका फरक दुई रेखाको... || No common point ~ साझा बिन्दु हुँदैन | One common point ~ एउटा साझा बिन्दु | Two common points ~ दुई साझा बिन्दु
Gauss elimination makes the matrix... ~ गाउस विलोपनले म्याट्रिक्सलाई कस्तो बनाउँछ? || Triangular ~ त्रिभुजाकार | Round ~ गोलो | Empty ~ रिक्त
After Gauss elimination, which unknown do we find first? ~ गाउस विलोपनपछि पहिले कुन अज्ञात निस्कन्छ? || The last one ~ अन्तिम | The first one ~ पहिलो | All at once ~ सबै सँगै`}),
wk('Inverse circular functions ~ विपरीत वृत्तीय फलन','sin⁻¹x is the angle whose sine is x. ~ sin⁻¹x त्यो कोण हो जसको SIN x हुन्छ।','triangular-ruler',{m:[
 ()=>{const [f,v,a]=pick([['sin⁻¹','1/2','30°'],['sin⁻¹','1','90°'],['sin⁻¹','√3/2','60°'],['sin⁻¹','1/√2','45°'],['cos⁻¹','1/2','60°'],['cos⁻¹','1','0°'],['cos⁻¹','√3/2','30°'],['cos⁻¹','0','90°'],['cos⁻¹','−1','180°'],['tan⁻¹','1','45°'],['tan⁻¹','√3','60°'],['tan⁻¹','1/√3','30°'],['cos⁻¹','−1/2','120°']]);return c([`What is ${f}(${v})?`,`${f}(${v}) कति हुन्छ?`],a,shuf(['30°','45°','60°','90°','0°'].filter(x=>x!==a)),[`${f.slice(0,3)} ${a} = ${v}`],'triangular-ruler')},
 ()=>{const [a,b,h]=pick(TR);return c([`What is cos(sin⁻¹(${fr(a,h)}))?`,`cos(sin⁻¹(${fr(a,h)})) कति हुन्छ?`],fr(b,h),[fr(a,h),fr(a,b),fr(h,b)],[`√(${h}² − ${a}²) = ${b}`,`cos = ${fr(b,h)}`])},
 ()=>{const [a,b,h]=pick(TR);return c([`What is tan(sin⁻¹(${fr(a,h)}))?`,`tan(sin⁻¹(${fr(a,h)})) कति हुन्छ?`],fr(a,b),[fr(b,h),fr(b,a),fr(h,a)],[`√(${h}² − ${a}²) = ${b}`,`tan = ${fr(a,b)}`])},
 ()=>{const a=R(2,9);let b=R(2,9);if(b===a)b++;return c([`tan⁻¹(1/${a}) + tan⁻¹(1/${b}) = tan⁻¹(?)`,`tan⁻¹(1/${a}) + tan⁻¹(1/${b}) = tan⁻¹(?)`],fr(a+b,a*b-1),[fr(a+b,a*b+1),fr(a+b,a*b),`1/${a*b}`],[['tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy))'],`= ${fr(a+b,a*b-1)}`])}],f:`
sin⁻¹x + cos⁻¹x equals... ~ sin⁻¹x + cos⁻¹x केसँग बराबर हुन्छ? || 90° | 180° | 0°
tan⁻¹x + cot⁻¹x equals... ~ tan⁻¹x + cot⁻¹x केसँग बराबर हुन्छ? || 90° | 45° | 180°
sin⁻¹(−x) equals... ~ sin⁻¹(−x) केसँग बराबर हुन्छ? || −sin⁻¹x | sin⁻¹x | 180° − sin⁻¹x
For which x does sin⁻¹x exist? ~ sin⁻¹x कुन x मा हुन्छ? || −1 ≤ x ≤ 1 | All x ~ सबै x | x > 1
tan⁻¹1 + tan⁻¹2 + tan⁻¹3 equals... ~ tan⁻¹1 + tan⁻¹2 + tan⁻¹3 कति हुन्छ? || 180° | 90° | 60°`}),
wk('Trigonometric equations ~ त्रिकोणमितीय समीकरण','sin θ = 0 gives θ = nπ. ~ sin θ = 0 भए θ = nπ।','water-wave',{m:[
 ()=>{const [t,a,b,l]=pick([['sin x = 1/2','30°, 150°','30°, 210°','30°, 330°'],['cos x = 1/2','60°, 300°','60°, 120°','60°, 240°'],['tan x = 1','45°, 225°','45°, 135°','45°, 315°'],['sin x = √3/2','60°, 120°','60°, 300°','60°, 240°'],['cos x = √3/2','30°, 330°','30°, 150°','30°, 210°'],['tan x = √3','60°, 240°','60°, 120°','60°, 300°'],['sin x = −1/2','210°, 330°','30°, 150°','150°, 210°'],['cos x = −1/2','120°, 240°','60°, 300°','120°, 300°'],['tan x = −1','135°, 315°','45°, 225°','135°, 225°'],['cos x = 0','90°, 270°','0°, 180°','90°, 180°']]);return c([`Solve ${t} for 0° ≤ x < 360°.`,`हल गर: ${t}, 0° ≤ x < 360°`],a,[b,l],[`x = ${a}`],'water-wave')},
 ()=>{const [t,a,w]=pick([['sin θ = 0','nπ',['(2n + 1)π/2','2nπ']],['cos θ = 0','(2n + 1)π/2',['nπ','2nπ']],['tan θ = 0','nπ',['(2n + 1)π/2','(4n + 1)π/2']],['cos θ = 1','2nπ',['nπ','(2n + 1)π']],['cos θ = −1','(2n + 1)π',['2nπ','nπ/2']],['sin θ = 1','(4n + 1)π/2',['nπ','2nπ']],['cos θ = cos α','2nπ ± α',['nπ + α','nπ + (−1)ⁿα']],['tan θ = tan α','nπ + α',['2nπ ± α','nπ + (−1)ⁿα']],['sin θ = sin α','nπ + (−1)ⁿα',['2nπ ± α','nπ + α']]]);return c([`What is the general solution of ${t}?`,`${t} को सामान्य हल कुन हो?`],`θ = ${a}`,w.map(x=>`θ = ${x}`),[`θ = ${a}`])}],f:`
Which equation has no real solution? ~ वास्तविक हल नभएको समीकरण कुन हो? || sin x = 2 | cos x = −1 | tan x = 50
How many solutions has sin x = 1 for 0° ≤ x < 360°? ~ 0° ≤ x < 360° मा sin x = 1 का कति हल छन्? || 1 | 2 | 4
2 cos²x − 1 equals... ~ 2 cos²x − 1 केसँग बराबर हुन्छ? || cos 2x | sin 2x | 1
sin x = cos x when x is... ~ sin x = cos x कहिले हुन्छ? || 45° | 30° | 90°`}),
wk('The ellipse ~ इलिप्स','x²/a² + y²/b² = 1, and b² = a²(1 − e²). ~ x²/a² + y²/b² = 1 र b² = a²(1 − e²)।',()=>ell,{m:[
 ()=>{const [b,k,a]=pick(TR);return n([`x²/${a*a} + y²/${b*b} = 1. The foci are (±c, 0). What is c?`,`x²/${a*a} + y²/${b*b} = 1 को नाभि (±c, 0) हो। c कति?`],k,[1,2,3],[`c² = ${a*a} − ${b*b} = ${k*k}`,`c = ${k}`],ell)},
 ()=>{const [b,k,a]=pick(TR);return c([`What is the eccentricity of x²/${a*a} + y²/${b*b} = 1?`,`x²/${a*a} + y²/${b*b} = 1 को उत्केन्द्रता कति?`],fr(k,a),[fr(b,a),fr(a,k),fr(k,b)],[`e = c/a = ${fr(k,a)}`],ell)},
 ()=>{const a=R(4,12),b=R(2,a-1);return n([`How long is the major axis of x²/${a*a} + y²/${b*b} = 1?`,`x²/${a*a} + y²/${b*b} = 1 को दीर्घ अक्ष कति लामो छ?`],2*a,[1,2,a],[`2a = 2 × ${a} = ${2*a}`],ell)},
 ()=>{const a=R(4,12),b=R(2,a-1);return n([`How long is the minor axis of x²/${a*a} + y²/${b*b} = 1?`,`x²/${a*a} + y²/${b*b} = 1 को लघु अक्ष कति लामो छ?`],2*b,[1,2,b],[`2b = 2 × ${b} = ${2*b}`],ell)},
 ()=>{const h=R(1,6),k=R(1,6);return c([`What is the centre of (x − ${h})²/25 + (y + ${k})²/9 = 1?`,`(x − ${h})²/25 + (y + ${k})²/9 = 1 को केन्द्र कुन हो?`],pt(h,-k),[pt(-h,k),pt(h,k),'(5, 3)'],[`x = ${h}, y = −${k}`],ell)}],f:`
The eccentricity of an ellipse is... ~ इलिप्सको उत्केन्द्रता कति हुन्छ? || Between 0 and 1 ~ 0 र 1 को बिच | Equal to 1 ~ ठीक 1 | More than 1 ~ 1 भन्दा बढी
The distances from a point of an ellipse to the two foci add up to... ~ इलिप्सको बिन्दुबाट दुई नाभिसम्मको दूरीको योग कति? || 2a | 2b | a + b
The length of the latus rectum is... ~ नाभिलम्बको लम्बाइ कति हुन्छ? || 2b²/a | 4a | 2a²/b
What does an ellipse become when a = b? ~ a = b भए इलिप्स के बन्छ? || A circle ~ वृत्त | A line ~ रेखा | A parabola ~ पाराबोला
The paths of planets are... ~ ग्रहका कक्ष कस्ता हुन्छन्? |ringed-planet| Ellipses ~ इलिप्स | Squares ~ वर्ग | Straight lines ~ सिधा रेखा`}),
wk('The hyperbola ~ हाइपरबोला','x²/a² − y²/b² = 1, and b² = a²(e² − 1). ~ x²/a² − y²/b² = 1 र b² = a²(e² − 1)।',()=>hyp,{m:[
 ()=>{const [a,b,k]=pick(TR);return n([`x²/${a*a} − y²/${b*b} = 1. The foci are (±c, 0). What is c?`,`x²/${a*a} − y²/${b*b} = 1 को नाभि (±c, 0) हो। c कति?`],k,[1,2,3],[`c² = ${a*a} + ${b*b} = ${k*k}`,`c = ${k}`],hyp)},
 ()=>{const [a,b,k]=pick(TR);return c([`What is the eccentricity of x²/${a*a} − y²/${b*b} = 1?`,`x²/${a*a} − y²/${b*b} = 1 को उत्केन्द्रता कति?`],fr(k,a),[fr(a,k),fr(b,a),fr(k,b)],[`e = c/a = ${fr(k,a)}`],hyp)},
 ()=>{const a=R(2,12),b=R(2,9);return c([`What are the vertices of x²/${a*a} − y²/${b*b} = 1?`,`x²/${a*a} − y²/${b*b} = 1 का शीर्षबिन्दु कुन हुन्?`],`(±${a}, 0)`,[`(0, ±${a})`,`(±${b+(a===b?1:0)}, 0)`,`(±${a*a}, 0)`],[`a = √${a*a} = ${a}`],hyp)},
 ()=>{const [t,k]=pick([['x²/9 + y²/4 = 1',0],['x²/9 − y²/4 = 1',1],['y² = 8x',2],['x² + y² = 16',3],['x² = 12y',2],['x² − y² = 25',1],['4x² + 9y² = 36',0],['xy = 4',1],['x² + y² = 7',3],['x²/16 + y²/25 = 1',0]]),A=[['Ellipse','इलिप्स'],['Hyperbola','हाइपरबोला'],['Parabola','पाराबोला'],['Circle','वृत्त']];return c([`Which curve is ${t}?`,`${t} कुन वक्र हो?`],A[k],shuf(A.filter((_,i)=>i!==k)),[['Look at the signs and the numbers under x² and y².','x² र y² का चिह्न र तलका अङ्क हेर।']])}],f:`
The eccentricity of a hyperbola is... ~ हाइपरबोलाको उत्केन्द्रता कति हुन्छ? || More than 1 ~ 1 भन्दा बढी | Less than 1 ~ 1 भन्दा कम | 0
The eccentricity of a parabola is... ~ पाराबोलाको उत्केन्द्रता कति हुन्छ? || 1 | 0 | 2
For a hyperbola, which stays the same? ~ हाइपरबोलामा के स्थिर रहन्छ? || Difference of the distances to the foci ~ नाभिसम्मका दूरीको अन्तर | Sum of the distances ~ दूरीको योग | Product of the slopes ~ ढल्काइको गुणनफल
All conics come from cutting a... ~ सबै शाङ्किक केलाई काट्दा बन्छन्? || Cone ~ शङ्कु | Cube ~ घन | Ball ~ गोला`}),
wk('Points in space ~ त्रिआयामिक निर्देशाङ्क','l² + m² + n² = 1 for direction cosines. ~ दिशा कोसाइनमा l² + m² + n² = 1।','ice',{m:[
 ()=>{const [a,b,d,r]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[2,4,4,6]]),[x,y,w]=shuf([a,b,d]);return n([`How far is ${trip(x,y,w)} from (0, 0, 0)?`,`(0, 0, 0) बाट ${trip(x,y,w)} कति टाढा छ?`],r,[1,2,3],[`√(${x*x} + ${y*y} + ${w*w}) = √${r*r} = ${r}`],'ice')},
 ()=>{const p=[R(0,4)*2,R(0,4)*2,R(0,4)*2],r=p.map(x=>x+2*R(1,3)),m=p.map((x,i)=>(x+r[i])/2);return c([`What is the midpoint of ${trip(...p)} and ${trip(...r)}?`,`${trip(...p)} र ${trip(...r)} को मध्यबिन्दु कुन हो?`],trip(...m),[trip(...p.map((x,i)=>x+r[i])),trip(...p.map((x,i)=>r[i]-x)),trip(m[0]+1,m[1],m[2])],[['Add and halve each one.','प्रत्येकलाई जोडेर आधा गर।']])},
 ()=>{const [a,b,d,r]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11]]);return c([`Direction ratios are ${a}, ${b}, ${d}. What are the direction cosines?`,`दिशा अनुपात ${a}, ${b}, ${d} छन्। दिशा कोसाइन कुन हुन्?`],`${fr(a,r)}, ${fr(b,r)}, ${fr(d,r)}`,[`${a}, ${b}, ${d}`,`1/${a+b+d}, 1/${r}, 1/${r+1}`],[`√(${a*a} + ${b*b} + ${d*d}) = ${r}`])},
 ()=>{const [a,b,k]=pick([[1,2,3],[2,3,1],[1,1,2],[3,1,2],[2,2,1],[4,1,3]]),t=R(2,4);return n([`Lines with ratios ${a}, ${b}, ${k} and ${a*t}, ${b*t}, p are parallel. What is p?`,`${a}, ${b}, ${k} र ${a*t}, ${b*t}, p अनुपातका रेखा समानान्तर छन्। p कति?`],k*t,[1,2,3],[`p = ${k} × ${t} = ${k*t}`])}],f:`
On the xy-plane, which coordinate is 0? ~ XY समतलमा कुन निर्देशाङ्क 0 हुन्छ? || z | x | y
The point (0, 5, 0) lies on the... ~ बिन्दु (0, 5, 0) कहाँ पर्छ? || y-axis ~ Y अक्ष | x-axis ~ X अक्ष | z-axis ~ Z अक्ष
How many octants are there in space? ~ त्रिआयामिक ठाउँमा कति अष्टांश हुन्छन्? || 8 | 4 | 6
Two lines are at right angles when... ~ दुई रेखा लम्ब कहिले हुन्छन्? || a₁a₂ + b₁b₂ + c₁c₂ = 0 | a₁/a₂ = b₁/b₂ = c₁/c₂ | a₁ + a₂ = 0
The direction cosines of the x-axis are... ~ X अक्षका दिशा कोसाइन कुन हुन्? || 1, 0, 0 | 0, 1, 0 | 1, 1, 1`}),
wk('Planes ~ समतल','ax + by + cz + d = 0. The normal has ratios a, b, c. ~ ax + by + cz + d = 0। अभिलम्बका अनुपात a, b, c।','national-park',{m:[
 ()=>{const a=R(2,9),b=R(2,9),d=R(2,9);return c([`A plane cuts the axes at ${a}, ${b} and ${d}. What is its equation?`,`समतलले अक्षलाई ${a}, ${b} र ${d} मा काट्छ। समीकरण कुन हो?`],`x/${a} + y/${b} + z/${d} = 1`,[`${a}x + ${b}y + ${d}z = 1`,`x/${a} + y/${b} + z/${d} = 0`],[['x/a + y/b + z/c = 1']])},
 ()=>{const [a,b,d,r]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11]]),k=R(1,6);return n([`How far is (0, 0, 0) from ${a===1?'':a}x + ${b}y + ${d}z = ${r*k}?`,`(0, 0, 0) बाट ${a===1?'':a}x + ${b}y + ${d}z = ${r*k} कति टाढा छ?`],k,[1,2,3],[`${r*k} ÷ √(${a*a} + ${b*b} + ${d*d}) = ${r*k} ÷ ${r} = ${k}`])},
 ()=>{const a=R(2,6),b=R(2,6),d=R(2,6),t=R(2,3);return c([`Which plane is parallel to ${a}x + ${b}y + ${d}z = 5?`,`${a}x + ${b}y + ${d}z = 5 सँग समानान्तर समतल कुन हो?`],`${a*t}x + ${b*t}y + ${d*t}z = 1`,[`${a*t}x + ${b}y + ${d}z = 5`,`${a}x − ${b}y + ${d}z = 5`],[['The three ratios must match.','तीनवटै अनुपात मिल्नुपर्छ।']])},
 ()=>{const a=R(2,8),b=R(2,8),d=R(2,8);return c([`What are the ratios of the normal to ${a}x + ${b}y − ${d}z = 4?`,`${a}x + ${b}y − ${d}z = 4 को अभिलम्बका अनुपात कुन हुन्?`],`${a}, ${b}, −${d}`,[`${a}, ${b}, 4`,`${d}, ${b+1}, −${a}`],[`${a}, ${b}, −${d}`])}],f:`
What is the equation of the xy-plane? ~ XY समतलको समीकरण कुन हो? || z = 0 | x = 0 | x + y = 0
The plane x = 4 is parallel to the... ~ समतल x = 4 कुनसँग समानान्तर छ? || yz-plane ~ YZ समतल | xy-plane ~ XY समतल | x-axis ~ X अक्ष
Two planes meet in a... ~ दुई समतल कहाँ काटिन्छन्? || Line ~ रेखामा | Point ~ बिन्दुमा | Circle ~ वृत्तमा
How many points, not in a line, fix a plane? ~ एउटै रेखामा नपर्ने कति बिन्दुले समतल तोक्छन्? || 3 | 2 | 1
The angle between two planes is the angle between their... ~ दुई समतलबिचको कोण केबिचको कोण हो? || Normals ~ अभिलम्ब | Edges ~ किनार | Areas ~ क्षेत्रफल`}),
wk('The vector product ~ भेक्टर गुणनफल','∣a × b∣ = ab sin θ, and a × b points at right angles to both. ~ ∣a × b∣ = ab sin θ, अनि a × b दुवैसँग लम्ब हुन्छ।','hammer-and-wrench',{m:[
 ()=>{const [a,b,r]=pick([['i','j','k'],['j','k','i'],['k','i','j'],['j','i','−k'],['k','j','−i'],['i','k','−j'],['i','i','0'],['j','j','0'],['k','k','0']]);return c([`What is ${a} × ${b}?`,`${a} × ${b} कति हुन्छ?`],r,shuf(['i','j','k','0','−k'].filter(x=>x!==r)),[['i → j → k → i is plus. The other way is minus.','i → j → k → i मा धन, उल्टो घुम्दा ऋण।']])},
 ()=>{const a=R(2,9),b=R(1,5)*2;return n([`|a| = ${a}, |b| = ${b} and the angle is 30°. What is |a × b|?`,`|a| = ${a}, |b| = ${b} र कोण 30° छ। |a × b| कति?`],a*b/2,[1,2,a],[`${a} × ${b} × sin 30° = ${a*b/2}`])},
 ()=>{const a=R(1,4),b=R(1,4),d=R(1,4),e=R(1,4);return z([`a = (${a}, ${b}, 0) and b = (${d}, ${e}, 0). What is the k part of a × b?`,`a = (${a}, ${b}, 0) र b = (${d}, ${e}, 0)। a × b को k भाग कति?`],a*e-b*d,[`${a} × ${e} − ${b} × ${d} = ${neg(a*e-b*d)}`])},
 ()=>{const a=R(3,15)*2;return n([`|a × b| = ${a}. What is the area of the triangle with sides a and b?`,`|a × b| = ${a}। a र b भुजा भएको त्रिभुजको क्षेत्रफल कति?`],a/2,[1,2,a/2],[`${a} ÷ 2 = ${a/2}`])},
 ()=>{const a=R(3,20);return n([`|a × b| = ${a}. What is the area of the parallelogram with sides a and b?`,`|a × b| = ${a}। a र b भुजा भएको समानान्तर चतुर्भुजको क्षेत्रफल कति?`],a,[1,2,a],[['It is the same as |a × b|.','यो |a × b| बराबर नै हुन्छ।']])}],f:`
a × b compared with b × a is... ~ b × a को तुलनामा a × b कस्तो हुन्छ? || The opposite ~ विपरीत | The same ~ उही | Double ~ दोब्बर
If a × b = 0 for nonzero a and b, they are... ~ शून्यबाहेक a र b को a × b = 0 भए ती... || Parallel ~ समानान्तर हुन् | At right angles ~ लम्ब हुन् | Equal in length ~ बराबर लामा हुन्
Which rule gives the direction of a × b? ~ a × b को दिशा कुन नियमले दिन्छ? |raised-hand| Right-hand rule ~ दायाँ हातको नियम | Left-foot rule ~ बायाँ खुट्टाको नियम | Sine rule ~ साइन नियम
Which physical quantity is a vector product? ~ भेक्टर गुणनफल कुन भौतिक परिमाण हो? || Torque ~ टर्क | Work ~ कार्य | Energy ~ ऊर्जा`}),
wk('Correlation ~ सहसम्बन्ध','r lies between −1 and 1. ~ r को मान −1 र 1 को बिचमा हुन्छ।',()=>dots(1),{m:[
 ()=>{const k=pick([1,-1,0]),A=[['Positive','धनात्मक'],['Negative','ऋणात्मक'],['None','छैन']],i=k===1?0:k===-1?1:2;return c(['What kind of correlation is this?','यहाँ कस्तो सहसम्बन्ध छ?'],A[i],A.filter((_,j)=>j!==i),[['See if the dots go up, down or nowhere.','थोप्लाहरू माथि, तल वा जताततै छन् हेर।']],dots(k))},
 ()=>{const [e,k,i]=pick([['Hours of study and marks','पढेको घण्टा र अङ्क',0],['Height and arm length','उचाइ र हातको लम्बाइ',0],['Speed and time for a trip','गति र यात्राको समय',1],['Price and demand','मूल्य र माग',1],['Shoe size and marks in maths','जुत्ताको नम्बर र गणितको अङ्क',2],['Rain and umbrella sales','वर्षा र छाताको बिक्री',0],['Height above sea and air pressure','उचाइ र हावाको चाप',1],['Phone number and height','फोन नम्बर र उचाइ',2]]),A=[['Positive','धनात्मक'],['Negative','ऋणात्मक'],['None','छैन']];return c([`${e}: what correlation do you expect?`,`${k}: कस्तो सहसम्बन्ध होला?`],A[i],A.filter((_,j)=>j!==i),[['Ask: when one goes up, what does the other do?','एउटा बढ्दा अर्को के हुन्छ?']],'chart-increasing')},
 ()=>{const sx=R(2,5),sy=R(2,5),k=sx*sy*2,t=pick([1,2]);const cv=t===1?k/4:k/2*1;const r=dec(cv/(sx*sy),2);return c([`Covariance ${dec(cv,1)}, σₓ = ${sx}, σᵧ = ${sy}. What is r?`,`सहविचरण ${dec(cv,1)}, σₓ = ${sx}, σᵧ = ${sy}। r कति?`],r,['0.25','0.75','−0.5'].filter(x=>x!==r),[`${dec(cv,1)} ÷ (${sx} × ${sy}) = ${r}`])},
 ()=>{const k=5,d2=pick([2,4,6,8,10,14,20,30,36,40]),r=1-6*d2/120;return c([`Rank correlation: n = 5 and Σd² = ${d2}. What is R?`,`क्रम सहसम्बन्ध: n = 5 र Σd² = ${d2}। R कति?`],neg(+dec(r,2)),[neg(+dec(-r,2)),neg(+dec(r-.3,2)),neg(+dec(r+.15,2)),'0.05'],[`1 − 6 × ${d2} ÷ (5 × 24) = ${neg(+dec(r,2))}`])}],f:`
Which value of r is impossible? ~ r को असम्भव मान कुन हो? || 1.4 | −1 | 0.3
r = −0.95 shows a... ~ r = −0.95 ले के देखाउँछ? || Strong negative link ~ बलियो ऋणात्मक सम्बन्ध | Weak positive link ~ कमजोर धनात्मक सम्बन्ध | No link ~ सम्बन्ध नभएको
Ice cream sales and drownings both rise in summer. This shows that... ~ गर्मीमा आइसक्रिमको बिक्री र डुब्ने घटना दुवै बढ्छन्। यसले के देखाउँछ? |soft-ice-cream| Correlation is not cause ~ सहसम्बन्ध कारण होइन | Ice cream causes drowning ~ आइसक्रिमले डुबाउँछ | Data is always wrong ~ तथ्याङ्क सधैँ गलत हुन्छ
Whose coefficient uses means and deviations? ~ मध्यक र विचलन प्रयोग गर्ने गुणाङ्क कसको हो? || Karl Pearson ~ कार्ल पियर्सन | Spearman ~ स्पियरम्यान | Pascal ~ पास्कल`}),
wk('Regression ~ प्रतिगमन','The regression line passes through the two means. ~ प्रतिगमन रेखा दुवै मध्यक भएर जान्छ।','chart-increasing',{m:[
 ()=>{const a=R(1,9),b=R(2,6),x=R(2,10);return n([`y = ${a} + ${b}x. What is y when x = ${x}?`,`y = ${a} + ${b}x मा x = ${x} हुँदा y कति?`],a+b*x,[1,b,2],[`${a} + ${b} × ${x} = ${a+b*x}`],'chart-increasing')},
 ()=>{const [p,r,s]=pick([[.4,.9,.6],[.8,.2,.4],[.9,.1,.3],[.5,.5,.5],[1.6,.4,.8],[.2,.8,.4],[.3,1.2,.6],[1.8,.2,.6],[.7,.7,.7]]);return c([`The regression coefficients are ${p} and ${r}. What is r?`,`प्रतिगमन गुणाङ्क ${p} र ${r} छन्। r कति?`],dec(s,2),[dec(p*r,2),dec((p+r)/2+.05,2),dec(s+.15,2)],[`√(${p} × ${r}) = ${dec(s,2)}`])},
 ()=>{const r=pick([.5,.4,.8]),sx=pick([2,4,5]),b=R(1,4),sy=sx*b;return c([`r = ${r}, σₓ = ${sx}, σᵧ = ${sy}. What is the slope of y on x?`,`r = ${r}, σₓ = ${sx}, σᵧ = ${sy}। x मा y को प्रतिगमन गुणाङ्क कति?`],dec(r*b,2),[dec(r/b+.01,2),dec(r*b+.5,2),dec(b+.25,2)],[`${r} × ${sy} ÷ ${sx} = ${dec(r*b,2)}`])},
 ()=>{const mx=R(2,9),b=R(2,5),a=R(1,9);return n([`y = ${a} + ${b}x and the mean of x is ${mx}. What is the mean of y?`,`y = ${a} + ${b}x र x को मध्यक ${mx} छ। y को मध्यक कति?`],a+b*mx,[1,b,2],[`${a} + ${b} × ${mx} = ${a+b*mx}`])}],f:`
What is regression used for? ~ प्रतिगमन केका लागि प्रयोग हुन्छ? |chart-increasing| To estimate one from the other ~ एउटाबाट अर्को अनुमान गर्न | To count votes ~ मत गन्न | To draw circles ~ वृत्त बनाउन
Which method fits the best line? ~ उपयुक्त रेखा मिलाउने विधि कुन हो? || Least squares ~ न्यूनतम वर्ग | Largest squares ~ अधिकतम वर्ग | Coin toss ~ सिक्का उछाल्ने
If r = 0, the two regression lines are... ~ r = 0 भए दुई प्रतिगमन रेखा... || At right angles ~ लम्ब हुन्छन् | The same line ~ एउटै हुन्छन् | Parallel ~ समानान्तर हुन्छन्
If r = 1, the two regression lines are... ~ r = 1 भए दुई प्रतिगमन रेखा... || The same line ~ एउटै हुन्छन् | At right angles ~ लम्ब हुन्छन् | Curves ~ वक्र हुन्छन्
Both regression coefficients always have the same... ~ दुवै प्रतिगमन गुणाङ्कको के सधैँ उही हुन्छ? || Sign ~ चिह्न | Size ~ मान | Unit ~ एकाइ`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Conditional probability ~ सशर्त सम्भाव्यता','P(A∣B) = P(A ∩ B) ÷ P(B). ~ P(A∣B) = P(A ∩ B) ÷ P(B)।','game-die',{m:[
 ()=>{const r=R(3,6),b=R(2,5),t=r+b;return c([`A bag has ${r} red and ${b} blue balls. Two are taken, not put back. P(both red)?`,`झोलामा ${r} रातो र ${b} नीलो बल छन्। फिर्ता नराखी 2 झिके। दुवै रातो हुने सम्भाव्यता?`],fr(r*(r-1),t*(t-1)),[fr(r*r,t*t),fr(r,t),fr(r-1,t)],[`${r}/${t} × ${r-1}/${t-1} = ${fr(r*(r-1),t*(t-1))}`],'red-circle')},
 ()=>{const p=R(2,8)/10,k=R(1,p*10-1)/10;return c([`P(B) = ${p} and P(A ∩ B) = ${k}. What is P(A|B)?`,`P(B) = ${p} र P(A ∩ B) = ${k}। P(A|B) कति?`],fr(k*10,Math.round(p*10)),[fr(Math.round(p*10),k*10),fr(Math.round(p*k*100),100),fr(k*10,10)],[`${k} ÷ ${p} = ${fr(k*10,Math.round(p*10))}`])},
 ()=>{const [e,k,a,w,h]=pick([['A die shows an even number. P(it is 2)?','गोटीमा जोर अङ्क आयो। 2 हुने सम्भाव्यता?','1/3',['1/6','1/2'],['2, 4, 6']],['A die shows more than 3. P(it is even)?','गोटीमा 3 भन्दा ठुलो आयो। जोर हुने सम्भाव्यता?','2/3',['1/2','1/3'],['4, 5, 6']],['A card is red. P(it is a heart)?','तास रातो छ। पान हुने सम्भाव्यता?','1/2',['1/4','1/13'],['13 ÷ 26']],['A card is a king. P(it is black)?','तास बादशाह हो। कालो हुने सम्भाव्यता?','1/2',['1/4','2/13'],['2 ÷ 4']],['A die shows a prime. P(it is odd)?','गोटीमा रूढ संख्या आयो। विजोर हुने सम्भाव्यता?','2/3',['1/2','1/3'],['2, 3, 5']],['Two coins: at least one head. P(both heads)?','दुई सिक्का: कम्तीमा एउटा हेड। दुवै हेड हुने सम्भाव्यता?','1/3',['1/4','1/2'],['HH, HT, TH']]]);return c([e,k],a,w,h,'game-die')},
 ()=>{const a=R(1,4),b=R(1,4);return c([`A and B are independent. P(A) = ${a}/5 and P(B) = ${b}/7. What is P(A ∩ B)?`,`A र B स्वतन्त्र छन्। P(A) = ${a}/5 र P(B) = ${b}/7। P(A ∩ B) कति?`],fr(a*b,35),[fr(a*7+b*5,35),fr(a+b,12),fr(a*b+1,35)],[`${a}/5 × ${b}/7 = ${fr(a*b,35)}`])}],f:`
If A and B are independent, P(A∣B) equals... ~ A र B स्वतन्त्र भए P(A∣B) केसँग बराबर हुन्छ? || P(A) | P(B) | 0
Taking cards without putting back makes the draws... ~ फिर्ता नराखी तास झिक्दा घटना कस्ता हुन्छन्? || Dependent ~ आश्रित | Independent ~ स्वतन्त्र | Impossible ~ असम्भव
Whose theorem turns P(A∣B) into P(B∣A)? ~ P(A∣B) लाई P(B∣A) मा बदल्ने साध्य कसको हो? || Bayes ~ बेज | Rolle ~ रोल | Pythagoras ~ पाइथागोरस`}),
wk('The binomial distribution ~ द्विपद वितरण','P(r) = C(n, r) pʳ qⁿ⁻ʳ. Mean = np. ~ P(r) = C(n, r) pʳ qⁿ⁻ʳ। मध्यक = np।','coin',{m:[
 ()=>{const k=R(2,6),r=R(0,k);return c([`${k} coins are tossed. What is P(${r} heads)?`,`${k} सिक्का उछालियो। ${r} हेड आउने सम्भाव्यता कति?`],fr(Cn(k,r),2**k),[fr(1,2**k),fr(Cn(k,r)+1,2**k),fr(r+2,2**k+1)],[`C(${k}, ${r}) ÷ 2${U(k)} = ${fr(Cn(k,r),2**k)}`],'coin')},
 ()=>{const k=R(2,10)*10,p=pick([.1,.2,.3,.4,.5]);return n([`n = ${k} and p = ${p}. What is the mean?`,`n = ${k} र p = ${p}। मध्यक कति?`],Math.round(k*p),[1,2,5],[`${k} × ${p} = ${Math.round(k*p)}`])},
 ()=>{const [k,p,v]=pick([[100,.5,25],[100,.2,16],[50,.5,12.5],[100,.1,9],[25,.2,4],[100,.4,24],[50,.2,8],[200,.1,18]]);return c([`n = ${k} and p = ${p}. What is the variance?`,`n = ${k} र p = ${p}। विचरण कति?`],String(v),[String(+(k*p).toFixed(1)),String(v+3),String(v*2)],[`${k} × ${p} × ${+(1-p).toFixed(1)} = ${v}`])},
 ()=>{const p=R(1,9)/10;return c([`p = ${p}. What is q?`,`p = ${p} भए q कति?`],dec(1-p,1),[dec(1+p,1),dec(p===.5?.4:p,1),dec(1.05-p,2)],[`q = 1 − ${p} = ${dec(1-p,1)}`])}],f:`
Which one is a binomial trial? ~ द्विपद परीक्षण कुन हो? |coin| Tossing a coin ten times ~ सिक्का दस पटक उछाल्नु | Measuring heights ~ उचाइ नाप्नु | Counting stars ~ तारा गन्नु
In a binomial trial, how many results can each try have? ~ द्विपद परीक्षणमा प्रत्येक प्रयासका कति नतिजा हुन्छन्? || 2 | 3 | 10
In a binomial trial, p must... ~ द्विपद परीक्षणमा p कस्तो हुनुपर्छ? || Stay the same ~ स्थिर रहनुपर्छ | Grow each time ~ हरेक पटक बढ्नुपर्छ | Be 1 ~ 1 हुनुपर्छ
The variance npq compared with the mean np is... ~ मध्यक np को तुलनामा विचरण NPQ कस्तो हुन्छ? || Smaller ~ सानो | Bigger ~ ठुलो | Always equal ~ सधैँ बराबर`}),
wk('New derivatives ~ थप डेरिभेटिभ','(eˣ)′ = eˣ, (log x)′ = 1/x, (tan⁻¹x)′ = 1/(1 + x²). ~ (eˣ)′ = eˣ, (log x)′ = 1/x, (tan⁻¹x)′ = 1/(1 + x²)।','rocket',{m:[
 ()=>{const [f,d,w]=pick([['sin⁻¹x','1/√(1 − x²)',['1/(1 + x²)','−1/√(1 − x²)']],['cos⁻¹x','−1/√(1 − x²)',['1/√(1 − x²)','1/(1 + x²)']],['tan⁻¹x','1/(1 + x²)',['1/√(1 − x²)','−1/(1 + x²)']],['cot⁻¹x','−1/(1 + x²)',['1/(1 + x²)','1/√(1 − x²)']],['sinh x','cosh x',['−cosh x','sin x']],['cosh x','sinh x',['−sinh x','cos x']],['log x','1/x',['x','eˣ']],['eˣ','eˣ',['x eˣ⁻¹','1/x']],['log(sin x)','cot x',['tan x','1/sin x']],['log(cos x)','−tan x',['tan x','cot x']],['aˣ','aˣ log a',['x aˣ⁻¹','aˣ']],['tan x','sec²x',['cot x','sec x']]]);return c([`What is the derivative of ${f}?`,`${f} को डेरिभेटिभ कुन हो?`],d,w,[`(${f})′ = ${d}`])},
 ()=>{const k=R(2,12);return c([`What is the derivative of e${U(k)}ˣ?`,`e${U(k)}ˣ को डेरिभेटिभ कुन हो?`],`${k}e${U(k)}ˣ`,[`e${U(k)}ˣ`,`${k}xe${U(k)}ˣ`],[['Chain rule: multiply by the number with x.','x सँगको अङ्कले गुणा गर।']])},
 ()=>{const k=R(2,12);return c([`What is the derivative of log(${k}x)?`,`log(${k}x) को डेरिभेटिभ कुन हो?`],'1/x',[`${k}/x`,`1/(${k}x)`],[`${k} ÷ (${k}x) = 1/x`])},
 ()=>{const k=R(2,9);return c([`What is the derivative of tan⁻¹(${k}x)?`,`tan⁻¹(${k}x) को डेरिभेटिभ कुन हो?`],`${k}/(1 + ${k*k}x²)`,[`1/(1 + ${k*k}x²)`,`${k}/(1 + x²)`],[['Chain rule, with u = kx.','शृङ्खला नियम: u = kx']])}],f:`
cosh x equals... ~ cosh x केसँग बराबर हुन्छ? || (eˣ + e⁻ˣ)/2 | (eˣ − e⁻ˣ)/2 | eˣ/2
sinh x equals... ~ sinh x केसँग बराबर हुन्छ? || (eˣ − e⁻ˣ)/2 | (eˣ + e⁻ˣ)/2 | eˣ
cosh²x − sinh²x equals... ~ cosh²x − sinh²x केसँग बराबर हुन्छ? || 1 | 0 | cosh 2x`}),
wk('L’Hôpital, tangents and normals ~ लोपिटाल, स्पर्शरेखा र अभिलम्ब','If you get 0/0, take the derivative of top and bottom. ~ 0/0 आए अंश र हरको छुट्टै डेरिभेटिभ लेऊ।','roller-coaster',{m:[
 ()=>{const a=R(2,9),b=R(2,9);return c([`What is lim (x → 0) of sin ${a}x ÷ ${b}x?`,`lim (x → 0) sin ${a}x ÷ ${b}x कति?`],fr(a,b),[fr(b,a)===fr(a,b)?'0':fr(b,a),'∞',fr(a*b,1)],[`${a} cos ${a}x ÷ ${b} → ${fr(a,b)}`])},
 ()=>{const a=R(2,9);return n([`What is lim (x → ${a}) of (x² − ${a*a})/(x − ${a})?`,`lim (x → ${a}) (x² − ${a*a})/(x − ${a}) कति?`],2*a,[1,a,2],[`2x ÷ 1 = ${2*a}`])},
 ()=>{const a=R(2,12);return n([`What is lim (x → 0) of (e${U(a)}ˣ − 1)/x?`,`lim (x → 0) (e${U(a)}ˣ − 1)/x कति?`],a,[1,2,a],[`${a}e${U(a)}ˣ ÷ 1 → ${a}`])},
 ()=>{const a=R(1,4),x=R(1,5);return n([`y = ${a===1?'':a}x². What is the slope of the tangent at x = ${x}?`,`y = ${a===1?'':a}x² मा x = ${x} को स्पर्शरेखाको ढल्काइ कति?`],2*a*x,[1,2,x],[`y′ = ${2*a}x = ${2*a*x}`],'roller-coaster')},
 ()=>{const m=R(2,9);return c([`The tangent has slope ${m}. What is the slope of the normal?`,`स्पर्शरेखाको ढल्काइ ${m} छ। अभिलम्बको ढल्काइ कति?`],`−1/${m}`,[`1/${m}`,`−${m}`],[`${m} × (−1/${m}) = −1`])}],f:`
Which form lets you use L’Hôpital’s rule? ~ लोपिटालको नियम कुन रूपमा लाग्छ? || 0/0 | 5/2 | 0/3
If the tangent is flat, the derivative is... ~ स्पर्शरेखा तेर्सो भए डेरिभेटिभ कति हुन्छ? || 0 | 1 | ∞
lim (x → ∞) of log x ÷ x equals... ~ lim (x → ∞) log x ÷ x कति हुन्छ? || 0 | 1 | ∞
The tangent and the normal meet at... ~ स्पर्शरेखा र अभिलम्ब कति कोणमा काटिन्छन्? || 90° | 45° | 0°`}),
wk('Rolle and the mean value ~ रोल र मध्यमान साध्य','Mean value theorem: f′(c) = (f(b) − f(a)) ÷ (b − a). ~ मध्यमान साध्य: f′(c) = (f(b) − f(a)) ÷ (b − a)।','mountain',{m:[
 ()=>{const a=2*R(0,4),b=a+2*R(1,4);return n([`f(x) = x² on [${a}, ${b}]. What c does the mean value theorem give?`,`[${a}, ${b}] मा f(x) = x²। मध्यमान साध्यले c कति दिन्छ?`],(a+b)/2,[1,2,3],[`2c = (${b*b} − ${a*a}) ÷ ${b-a} = ${a+b}`,`c = ${(a+b)/2}`],'mountain')},
 ()=>{const a=R(0,5),b=a+2*R(1,4);return n([`f(x) = x² − ${a+b}x + ${a*b} on [${a}, ${b}]. What c does Rolle’s theorem give?`,`[${a}, ${b}] मा f(x) = x² − ${a+b}x + ${a*b}। रोलको साध्यले c कति दिन्छ?`],(a+b)/2,[1,2,3],[`2c − ${a+b} = 0`,`c = ${(a+b)/2}`],'mountain')},
 ()=>{const s=R(3,9)*10,t=R(2,5);return n([`A bus goes ${s*t} km in ${t} hours. At some moment its speed was surely...`,`बसले ${t} घण्टामा ${s*t} किमी पार गर्‍यो। कुनै क्षण गति पक्कै कति थियो?`],s,[5,10,15],[`${s*t} ÷ ${t} = ${s}`],'bus',x=>[`${x} km/h`,`${x} किमी/घण्टा`])}],f:`
Rolle’s theorem needs f(a) and f(b) to be... ~ रोलको साध्यमा f(a) र f(b) कस्ता हुनुपर्छ? || Equal ~ बराबर | Opposite ~ विपरीत | Both zero only ~ शून्य मात्र
Rolle’s theorem says that somewhere f′(c) is... ~ रोलको साध्यअनुसार कतै f′(c) कति हुन्छ? || 0 | 1 | f(a)
Why does Rolle fail for ∣x∣ on [−1, 1]? ~ [−1, 1] मा निरपेक्ष x का लागि रोल किन लाग्दैन? || It has a sharp corner at 0 ~ 0 मा तिखो कुना छ | It is not continuous ~ निरन्तर छैन | The ends differ ~ छेउका मान फरक छन्
In the mean value theorem, the tangent at c is parallel to the... ~ मध्यमान साध्यमा c को स्पर्शरेखा केसँग समानान्तर हुन्छ? || Chord joining the ends ~ छेउ जोड्ने जीवा | y-axis ~ Y अक्ष | x-axis always ~ सधैँ X अक्ष
The function must be... on the closed interval ~ बन्द अन्तरालमा फलन कस्तो हुनुपर्छ? || Continuous ~ निरन्तर | Broken ~ टुटेको | Constant ~ स्थिर
Rolle’s theorem is a special case of the... ~ रोलको साध्य कसको विशेष अवस्था हो? || Mean value theorem ~ मध्यमान साध्य | Binomial theorem ~ द्विपद साध्य | Sine law ~ साइन नियम`}),
wk('More integrals ~ मानक इन्टिग्रल','∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C. ~ ∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C।','water-wave',{m:[
 ()=>{const a=R(2,9);return c([`What is ∫ dx/(x² + ${a*a})?`,`∫ dx/(x² + ${a*a}) कति?`],`(1/${a}) tan⁻¹(x/${a}) + C`,[`tan⁻¹(x/${a}) + C`,`sin⁻¹(x/${a}) + C`],[`a = ${a}`])},
 ()=>{const a=R(2,9);return c([`What is ∫ dx/√(${a*a} − x²)?`,`∫ dx/√(${a*a} − x²) कति?`],`sin⁻¹(x/${a}) + C`,[`(1/${a}) tan⁻¹(x/${a}) + C`,`log(x + ${a}) + C`],[`a = ${a}`])},
 ()=>{const a=R(2,9);return c([`What is ∫ e${U(a)}ˣ dx?`,`∫ e${U(a)}ˣ dx कति?`],`e${U(a)}ˣ/${a} + C`,[`${a}e${U(a)}ˣ + C`,`e${U(a)}ˣ + C`],[`(e${U(a)}ˣ/${a})′ = e${U(a)}ˣ`])},
 ()=>{const [f,d,w]=pick([['1/x','log x + C',['x² + C','−1/x² + C']],['sec²x','tan x + C',['sec x + C','cot x + C']],['tan x','log(sec x) + C',['sec²x + C','log(sin x) + C']],['cot x','log(sin x) + C',['log(cos x) + C','tan x + C']],['sinh x','cosh x + C',['−cosh x + C','sinh x + C']],['cosh x','sinh x + C',['−sinh x + C','cosh x + C']],['log x','x log x − x + C',['1/x + C','x log x + C']],['x eˣ','x eˣ − eˣ + C',['x eˣ + C','x²eˣ/2 + C']],['1/(1 + x²)','tan⁻¹x + C',['sin⁻¹x + C','log(1 + x²) + C']]]);return c([`What is ∫ ${f} dx?`,`∫ ${f} dx कति?`],d,w,[['Check: take the derivative of the answer.','जाँच: उत्तरको डेरिभेटिभ लेऊ।']])},
 ()=>{const a=R(1,5),b=a+R(1,4);return c([`1/((x + ${a})(x + ${b})) = A/(x + ${a}) + B/(x + ${b}). What is A?`,`1/((x + ${a})(x + ${b})) = A/(x + ${a}) + B/(x + ${b})। A कति?`],fr(1,b-a),[`−${fr(1,b-a)}`,fr(1,b+a),`${b+a}`],[`x = −${a}: A = 1 ÷ ${b-a}`])}],f:`
∫ u dv equals... ~ ∫ u dv केसँग बराबर हुन्छ? || uv − ∫ v du | uv + ∫ v du | u + v
Why do we write + C? ~ + C किन लेखिन्छ? || A constant has derivative 0 ~ स्थिराङ्कको डेरिभेटिभ 0 हुन्छ | It stands for cost ~ खर्च जनाउँछ | To fill the line ~ लाइन भर्न
To integrate a rational function, split it into... ~ आनुपातिक फलनको इन्टिग्रल निकाल्न के मा टुक्र्याइन्छ? || Partial fractions ~ आंशिक भिन्न | Prime factors ~ रूढ गुणनखण्ड | Matrices ~ म्याट्रिक्स`}),
wk('Differential equations ~ डिफरेन्सियल समीकरण','Order is the highest derivative. Degree is its power. ~ सबैभन्दा माथिल्लो डेरिभेटिभ क्रम हो, त्यसको घात डिग्री हो।','microbe',{m:[
 ()=>{const [t,o,d]=pick([['y′ + y = x',1,1],['y″ + 3y′ = 0',2,1],['(y′)² + y = 1',1,2],['(y″)³ + y′ = x',2,3],['y‴ − y = 0',3,1],['(y′)³ = x',1,3],['(y″)² = 1 + y′',2,2],['y″ + (y′)⁴ = 0',2,1]]),k=R(0,1);return n([`What is the ${k?'degree':'order'} of ${t}?`,`${t} को ${k?'डिग्री':'क्रम'} कति हो?`],k?d:o,[1,2],[[`Order ${o}, degree ${d}.`,`क्रम ${o}, डिग्री ${d}।`]])},
 ()=>{const [t,a,w]=pick([['dy/dx = y','y = Ceˣ',['y = x + C','y = C log x']],['dy/dx = x','y = x²/2 + C',['y = Ceˣ','y = 1 + C']],['dy/dx = 1/x','y = log x + C',['y = −1/x² + C','y = Cx']],['dy/dx = y/x','y = Cx',['y = x + C','xy = C']],['dy/dx = −y/x','xy = C',['y = Cx','x + y = C']],['dy/dx = −x/y','x² + y² = C',['x² − y² = C','xy = C']],['dy/dx = x/y','y² − x² = C',['x² + y² = C','y = Cx']],['dy/dx = cos x','y = sin x + C',['y = −sin x + C','y = cos x + C']],['dy/dx = −y','y = Ce⁻ˣ',['y = Ceˣ','y = −x + C']]]);return c([`What is the solution of ${t}?`,`${t} को हल कुन हो?`],a,w,[['Put x on one side and y on the other, then integrate.','x र y छुट्याऊ, अनि इन्टिग्रल लेऊ।']])},
 ()=>{const [t,a]=pick([['dy/dx = x²y',0],['dy/dx = (x + y)/x',1],['dy/dx + 2y = x',2],['dy/dx = eˣ·y²',0],['dy/dx = y/x + 1',1],['dy/dx + y/x = x³',2],['dy/dx = (x² + y²)/xy',1]]),A=[['Separate the variables','चर छुट्याउने'],['Homogeneous: put y = vx','समघात: y = vx राख्ने'],['Linear: use a factor','रेखीय: गुणनखण्ड लिने']];if(t==='dy/dx = (x + y)/x'||t==='dy/dx = y/x + 1')return c([`In a homogeneous equation such as ${t}, we put...`,`${t} जस्तो समघात समीकरणमा के राखिन्छ?`],'y = vx',['y = v + x','x = 0'],['dy/dx = v + x dv/dx']);return c([`Which way fits ${t} best?`,`${t} का लागि उपयुक्त तरिका कुन हो?`],A[a],A.filter((_,i)=>i!==a),[['See if x and y can be split, or if every term has the same power.','x र y छुट्टिन्छ कि, वा सबै पदको घात उही छ कि हेर।']])},
 ()=>{const k=R(2,9);return c([`What is the integrating factor of dy/dx + ${k}y = x?`,`dy/dx + ${k}y = x को इन्टिग्रेटिङ फ्याक्टर कुन हो?`],`e${U(k)}ˣ`,[`e${U(k+1)}ˣ`,`${k}x`],[`e^∫${k}dx = e${U(k)}ˣ`])}],f:`
The integrating factor of dy/dx + Py = Q is... ~ dy/dx + Py = Q को इन्टिग्रेटिङ फ्याक्टर कुन हो? || e to the power ∫P dx ~ e को घात ∫P dx | ∫Q dx | P + Q
M dx + N dy = 0 is exact when... ~ M dx + N dy = 0 यथार्थ कहिले हुन्छ? || ∂M/∂y = ∂N/∂x | M = N | ∂M/∂x = ∂N/∂y
A general solution of order 1 has... constants ~ पहिलो क्रमको सामान्य हलमा कति स्थिराङ्क हुन्छन्? || 1 | 2 | 0
Growth where the rate is the size itself is... ~ दर नै आकार बराबर हुने वृद्धि कस्तो हुन्छ? |microbe| Exponential ~ घातीय | Straight ~ सिधा | Zero ~ शून्य`}),
wk('Linear programming and Gauss ~ रेखीय कार्यक्रम र गाउस विधि','The best value is always at a corner. ~ सबैभन्दा राम्रो मान सधैँ कुनामा हुन्छ।','bullseye',{m:[
 ()=>{const a=R(2,6),b=R(2,6),p=R(2,9),r=R(2,9);const v=[0,a*p,b*r];return n([`Corners: (0, 0), (${a}, 0), (0, ${b}). What is the greatest value of ${p}x + ${r}y?`,`कुनाहरू: (0, 0), (${a}, 0), (0, ${b})। ${p}x + ${r}y को अधिकतम मान कति?`],Math.max(...v),[1,2,3],[`${p} × ${a} = ${a*p}`,`${r} × ${b} = ${b*r}`],'bullseye')},
 ()=>{const s=R(5,20),a=R(1,3),b=R(1,3);return c([`Turn ${a===1?'':a}x + ${b===1?'':b}y ≤ ${s} into an equation. What do you add?`,`${a===1?'':a}x + ${b===1?'':b}y ≤ ${s} लाई समीकरण बनाउन के थपिन्छ?`],['A slack variable s ≥ 0','स्ल्याक चर s ≥ 0'],[['A minus sign','ऋण चिह्न'],[`The number ${s}`,`अङ्क ${s}`]],[`${a===1?'':a}x + ${b===1?'':b}y + s = ${s}`])},
 ()=>{const a=-R(5,9),b=-R(1,4);return c([`The bottom row has x: ${neg(a)}, y: ${neg(b)}, s: 0. Which column is the pivot?`,`तल्लो पङ्क्तिमा x: ${neg(a)}, y: ${neg(b)}, s: 0 छ। पिभट स्तम्भ कुन हो?`],'x',['y','s'],[['Take the most negative number.','सबैभन्दा ऋणात्मक अङ्क लेऊ।']])},
 ()=>{const a=R(1,4),b=R(2,4),x=R(2,5),y=R(5,9);return n([`Ratios of the rows are ${x*b} ÷ ${b} and ${y*a} ÷ ${a}. What is the smallest ratio?`,`पङ्क्तिका अनुपात ${x*b} ÷ ${b} र ${y*a} ÷ ${a} छन्। सबैभन्दा सानो अनुपात कति?`],Math.min(x,y),[1,2,3],[`${x*b} ÷ ${b} = ${x}`,`${y*a} ÷ ${a} = ${y}`])}],f:`
The simplex method was made by... ~ सिम्प्लेक्स विधि कसले बनाए? || George Dantzig ~ जर्ज डान्टजिग | Isaac Newton ~ आइज्याक न्युटन | Blaise Pascal ~ ब्लेज पास्कल
When does the simplex method stop? ~ सिम्प्लेक्स विधि कहिले रोकिन्छ? || No negatives in the bottom row ~ तल्लो पङ्क्तिमा ऋणात्मक नहुँदा | After one step ~ एक चरणपछि | When x = y ~ x = y हुँदा
The thing we want to make greatest is the... ~ अधिकतम बनाउन खोजेको कुरालाई के भनिन्छ? |bullseye| Objective function ~ उद्देश्य फलन | Slack ~ स्ल्याक | Constraint ~ बन्देज
In Gauss elimination, which step is allowed? ~ गाउस विलोपनमा कुन काम गर्न मिल्छ? || Add a multiple of one row to another ~ एउटा पङ्क्तिको गुणज अर्कोमा जोड्नु | Change one number only ~ एउटा अङ्क मात्र फेर्नु | Delete a column ~ स्तम्भ मेट्नु
Finding z, then y, then x is called... ~ पहिले z, अनि y, अनि x निकाल्नुलाई के भनिन्छ? || Back substitution ~ पछाडिबाट प्रतिस्थापन | Long division ~ लामो भाग | Rounding ~ नजिकको मान`}),
wk('Forces and flight ~ स्थैतिकी र गतिकी','Projectile range is greatest at 45°. ~ प्रक्षेप्यको परास 45° मा सबैभन्दा धेरै हुन्छ।','rocket',{m:[
 ()=>{const a=R(2,15),b=R(2,15);return n([`Like parallel forces of ${a} N and ${b} N. How big is the resultant?`,`${a} N र ${b} N का एकै दिशाका समानान्तर बल। परिणामी कति?`],a+b,[1,2,3],[`${a} + ${b} = ${a+b}`],'right-arrow',x=>`${x} N`)},
 ()=>{const b=R(2,9),a=b+R(2,9);return n([`Unlike parallel forces of ${a} N and ${b} N. How big is the resultant?`,`${a} N र ${b} N का विपरीत दिशाका समानान्तर बल। परिणामी कति?`],a-b,[1,2,b],[`${a} − ${b} = ${a-b}`],'left-right-arrow',x=>`${x} N`)},
 ()=>{const m=R(2,20),a=R(2,9);return n([`A ${m} kg box speeds up at ${a} m/s². What is the force?`,`${m} किलोको बाकस ${a} मि./से.² ले बढ्छ। बल कति?`],m*a,[1,m,a],[`F = ma = ${m} × ${a} = ${m*a}`],'package',x=>`${x} N`)},
 ()=>{const u=R(1,6)*10;return n([`A ball goes up at ${u} m/s. g = 10 m/s². How many seconds to the top?`,`बल ${u} मि./से. ले माथि गयो। g = 10। टुप्पो पुग्न कति सेकेन्ड?`],u/10,[1,2,3],[`${u} ÷ 10 = ${u/10}`],'soccer-ball')},
 ()=>{const u=R(1,5)*10;return n([`Thrown at ${u} m/s and 45°, g = 10. How far does it land in metres?`,`${u} मि./से. र 45° मा फालियो, g = 10। कति मिटर पर खस्छ?`],u*u/10,[5,10,u],[`u² sin 90° ÷ g = ${u*u} ÷ 10 = ${u*u/10}`],'rocket')}],f:`
Two equal, opposite, parallel forces make a... ~ दुई बराबर, विपरीत, समानान्तर बलले के बनाउँछन्? || Couple ~ युगल | Balance ~ सन्तुलन | Triangle ~ त्रिभुज
The path of a projectile is a... ~ प्रक्षेप्यको बाटो कस्तो हुन्छ? || Parabola ~ पाराबोला | Circle ~ वृत्त | Straight line ~ सिधा रेखा
Angles 30° and 60° give the same... ~ 30° र 60° कोणले उही के दिन्छन्? || Range ~ परास | Height ~ उचाइ | Time ~ समय
Lami’s theorem is about... forces in balance ~ लामीको साध्य सन्तुलनका कति बलबारे हो? || 3 | 2 | 5`}),
wk('Maths of money ~ अर्थशास्त्रको गणित','Break-even: income = cost. ~ समविच्छेद: आम्दानी = लागत।','chart-increasing',{m:[
 ()=>{const f=R(2,9)*100,v=R(2,6)*10,g=pick([10,20,50]);return n([`Fixed cost Rs. ${f}, each costs Rs. ${v} and sells for Rs. ${v+g}. How many to break even?`,`स्थिर लागत रु. ${f}, प्रति थान लागत रु. ${v}, बिक्री रु. ${v+g}। कति थानमा लागत उठ्छ?`],f/g,[1,2,5],[`${f} ÷ (${v+g} − ${v}) = ${f/g}`],'shopping-bags')},
 ()=>{const p=R(3,12),a=R(2,4),b=R(1,3),d=(a+b)*p;const k=R(0,2)*0;return n([`Demand: Q = ${d} − ${a}P. Supply: Q = ${b===1?'':b}P. What is the equilibrium price?`,`माग: Q = ${d} − ${a}P। आपूर्ति: Q = ${b===1?'':b}P। सन्तुलन मूल्य कति?`],p,[1,2,3],[`${d} = ${a+b}P`,`P = ${p}`],'balance-scale')},
 ()=>{const a=R(3,9)*10,q0=R(2,8);return n([`Cost is C = ${a} + 5Q + Q². What is the marginal cost at Q = ${q0}?`,`लागत C = ${a} + 5Q + Q²। Q = ${q0} मा सीमान्त लागत कति?`],5+2*q0,[1,2,5],[`5 + 2Q = ${5+2*q0}`],'factory')},
 ()=>{const m=pick([[.5,2],[.75,4],[.8,5],[.9,10],[.6,2.5]]);return c([`The marginal propensity to consume is ${m[0]}. What is the multiplier?`,`उपभोगको सीमान्त प्रवृत्ति ${m[0]} छ। गुणक कति?`],String(m[1]),[String(m[1]+1),String(m[1]*2+1)],[`1 ÷ (1 − ${m[0]}) = ${m[1]}`],'money-bag')},
 ()=>{const p=R(2,6)*10,e=R(2,4),d=R(2,5);return c([`Price rises ${d}%, demand falls ${d*e}%. How big is the elasticity?`,`मूल्य ${d}% बढ्यो, माग ${d*e}% घट्यो। लोच कति?`],String(e),[`1/${e}`,String(e*d+1)],[`${d*e} ÷ ${d} = ${e}`],'chart-decreasing')}],f:`
Consumer surplus is what buyers... ~ उपभोक्ता बचत भनेको के हो? |shopping-bags| Would have paid minus what they paid ~ तिर्न तयार मूल्य − तिरेको मूल्य | Owe the shop ~ पसललाई तिर्न बाँकी | Pay as tax ~ करमा तिरेको
Profit is greatest where marginal revenue equals... ~ सीमान्त आम्दानी केसँग बराबर हुँदा नाफा अधिकतम हुन्छ? || Marginal cost ~ सीमान्त लागत | Fixed cost ~ स्थिर लागत | Zero price ~ शून्य मूल्य
The cobweb model is about prices that... ~ माकुराको जालो मोडेल कस्ता मूल्यबारे हो? |spider-web| Swing from season to season ~ मौसमैपिच्छे तलमाथि हुने | Never change ~ कहिल्यै नफेरिने | Are set by law ~ कानुनले तोकेका
Input-output analysis was made by... ~ लागत-उत्पादन विश्लेषण कसले बनाए? || Leontief ~ लियोनतिफ | Einstein ~ आइन्स्टाइन | Euclid ~ युक्लिड`})
];
}
