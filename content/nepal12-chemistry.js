/* NEPAL CLASS 12 CHEMISTRY, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of the government chemistry curriculum for Class 12. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(112,'chemistry'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const mps = x => [`${x} m/s`,`${x} मि./से.`];
/* names and a line of meaning, asked both ways */
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* first two wrong answers that differ */
const c = (t,a,w,h,pic) => { const s = new Set([String(a)]); return q(t,a,w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),h,pic) };
/* element: symbol, name, Nepali, atomic number */
const EL = [['H','Hydrogen','हाइड्रोजन',1],['He','Helium','हिलियम',2],['Li','Lithium','लिथियम',3],['Be','Beryllium','बेरिलियम',4],['B','Boron','बोरोन',5],['C','Carbon','कार्बन',6],['N','Nitrogen','नाइट्रोजन',7],['O','Oxygen','अक्सिजन',8],['F','Fluorine','फ्लोरिन',9],['Ne','Neon','नियोन',10],['Na','Sodium','सोडियम',11],['Mg','Magnesium','म्याग्नेसियम',12],['Al','Aluminium','आलुमिनियम',13],['Si','Silicon','सिलिकन',14],['P','Phosphorus','फस्फोरस',15],['S','Sulphur','सल्फर',16],['Cl','Chlorine','क्लोरिन',17],['Ar','Argon','आर्गन',18],['K','Potassium','पोटासियम',19],['Ca','Calcium','क्याल्सियम',20]];
const shells = z => { const o = []; for (const m of [2,8,8,2]) { if (z <= 0) break; o.push(Math.min(z,m)); z -= m } return o };

const neg = x => x < 0 ? `−${-x}` : `${x}`;
const U = k => String(k).split('').map(d => d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sg = x => x < 0 ? ` − ${-x}` : ` + ${x}`;
const N = x => [`${x} N`,`${x} न्युटन`], V = x => [`${x} V`,`${x} भोल्ट`], A = x => [`${x} A`,`${x} एम्पियर`], O = x => [`${x} Ω`,`${x} ओम`], pct = x => `${x}%`;

const J = x => [`${x} J`,`${x} जुल`], Pa = x => [`${x} Pa`,`${x} पास्कल`], cmm = x => [`${x} cm`,`${x} सेमी`], kg = x => [`${x} kg`,`${x} किलो`];
/* the same thing asked the other way: which name goes with this answer */
const back2 = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[2][0]),k(a[2][1])],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* sub-shells in the order they fill */
const sub = z => { const o = []; for (const [s,m] of [['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2]]) { if (z <= 0) break; o.push(s+U(Math.min(z,m))); z -= m } return o.join(' ') };

const unit = (e,k) => x => [`${x} ${e}`,`${x} ${k}`], gr = unit('g','ग्राम'), mol = unit('mol','मोल'), L = unit('L','लिटर'), atm = unit('atm','ATM');
const f2 = (x,p=2) => String(+x.toFixed(p));
/* formula, name, Nepali name, molar mass */
const CO = [['H₂O','water','पानी',18],['CO₂','carbon dioxide','कार्बन डाइअक्साइड',44],['NH₃','ammonia','अमोनिया',17],['CH₄','methane','मिथेन',16],['O₂','oxygen','अक्सिजन',32],['NaOH','sodium hydroxide','सोडियम हाइड्रोक्साइड',40],['CaCO₃','calcium carbonate','क्याल्सियम कार्बोनेट',100],['H₂SO₄','sulphuric acid','सल्फ्युरिक अम्ल',98],['N₂','nitrogen','नाइट्रोजन',28],['HNO₃','nitric acid','नाइट्रिक अम्ल',63]];

const nm = unit('N','N'), vml = unit('mL','मिलि'), kj = unit('kJ','किलोजुल'), vt = x => [`${x} V`,`${x} भोल्ट`], mins = unit('min','मिनेट');
COURSE[112].chemistry = [
/* ---- first term ---- */
wk('Equivalents and normality ~ तुल्याङ्की भार र नर्मालिटी','Equivalent weight = molar mass ÷ n. Normality = molarity × n. ~ तुल्याङ्की भार = मोलर भार ÷ n। नर्मालिटी = मोलारिटी × n।','balance-scale',{m:[
 ()=>{const [f,M,k,e]=pick([['HCl',36.5,1,36.5],['H₂SO₄',98,2,49],['NaOH',40,1,40],['Ca(OH)₂',74,2,37],['Na₂CO₃',106,2,53],['HNO₃',63,1,63],['H₃PO₄',98,3,32.67],['KOH',56,1,56],['CaCO₃',100,2,50],['H₂C₂O₄·2H₂O',126,2,63]]);return q([`${f} has molar mass ${M}. What is its equivalent weight?`,`${f} को मोलर भार ${M} छ। तुल्याङ्की भार कति?`],String(e),k===1?[f2(M*2),f2(M/2)]:[String(M),f2(M*k)],[`${M} ÷ ${k} = ${e}`],'balance-scale')},
 ()=>{const [f,k]=pick([['H₂SO₄',2],['Ca(OH)₂',2],['H₃PO₄',3],['HCl',1],['NaOH',1],['Na₂CO₃',2]]),M=R(1,5);return n([`A ${f} solution is ${M} M. What is its normality?`,`${f} को घोल ${M} M छ। नर्मालिटी कति?`],M*k,[1,2,3],[`N = M × n = ${M} × ${k} = ${M*k}`],'test-tube',nm)},
 ()=>{const [f,E]=pick([['NaOH',40],['HCl',36.5],['Na₂CO₃',53],['H₂SO₄',49]]),v=pick([1,2]);return c([`How much ${f} (equivalent weight ${E}) makes ${v} L of 1 N solution?`,`${v} लिटर 1 N घोल बनाउन ${f} (तुल्याङ्की भार ${E}) कति चाहिन्छ?`],gr(E*v),[gr(E*v*2),gr(E*v+10)],[`${E} × 1 × ${v} = ${E*v}`],'test-tube')},
 ()=>{const g=R(1,9),v=pick([100,200,250,500]);return c([`${g} g is dissolved to make ${v} mL. How many grams per litre?`,`${g} ग्राम घोलेर ${v} मिलि बनाइयो। लिटरमा कति ग्राम?`],[`${g*1000/v} g/L`,`${g*1000/v} ग्राम/लिटर`],[[`${g*500/v} g/L`,`${g*500/v} ग्राम/लिटर`],[`${g*1000/v+3} g/L`,`${g*1000/v+3} ग्राम/लिटर`]],[`${g} × 1000 ÷ ${v} = ${g*1000/v}`],'test-tube')}],s:`
Which one is a primary standard? ~ प्राथमिक मानक पदार्थ कुन हो? | Anhydrous Na₂CO₃ ~ निर्जल Na₂CO₃, Oxalic acid crystals ~ अक्जालिक अम्लका रवा, K₂Cr₂O₇ | It is pure, dry and does not change in air. ~ यो शुद्ध, सुक्खा र हावामा नफेरिने हुन्छ।
Which one is a secondary standard? ~ द्वितीयक मानक पदार्थ कुन हो? | NaOH, HCl, KMnO₄, H₂SO₄ | Its strength must be checked first. ~ यसको सान्द्रता पहिले जाँच्नुपर्छ।`,f:`
Why can NaOH not be a primary standard? ~ NaOH प्राथमिक मानक किन होइन? || It takes water from the air ~ हावाबाट पानी सोस्छ | It is too cheap ~ धेरै सस्तो छ | It is a gas ~ यो ग्यास हो
Finding an amount by weighing is... analysis ~ तौलेर मात्रा निकाल्ने विश्लेषण कुन हो? |balance-scale| Gravimetric ~ भारमितीय | Volumetric ~ आयतनमितीय | Colour ~ रङ
Molarity does change with temperature because... ~ तापक्रमसँग मोलारिटी किन फेरिन्छ? || Volume changes ~ आयतन फेरिन्छ | Mass changes ~ भार फेरिन्छ | Atoms vanish ~ परमाणु हराउँछन्`}),
wk('Titration ~ टाइट्रेसन','At the end point N₁V₁ = N₂V₂. ~ अन्त्य बिन्दुमा N₁V₁ = N₂V₂।','test-tube',{m:[
 ()=>{const v2=R(2,8)*5,k=pick([2,4,5]);return c([`${v2} mL of acid needs ${v2*2} mL of 0.${k} N base. What is the acid’s normality?`,`${v2} मिलि अम्ललाई 0.${k} N क्षार ${v2*2} मिलि चाहियो। अम्लको नर्मालिटी कति?`],nm(f2(k*2/10)),[nm(f2(k/20)),nm(f2(k*2/10+.3))],[`0.${k} × ${v2*2} ÷ ${v2} = ${f2(k*2/10)}`],'test-tube')},
 ()=>{const a=R(1,5),v=R(2,9)*10,k=pick([2,5,10]);return n([`${v} mL of ${a*k} N acid is made ${a} N. What is the final volume in mL?`,`${v} मिलि ${a*k} N अम्ललाई ${a} N बनाउँदा जम्मा कति मिलि हुन्छ?`],v*k,[10,v,20],[`${a*k} × ${v} ÷ ${a} = ${v*k}`],'droplet',vml)},
 ()=>{const v=R(2,9)*10,k=pick([2,3,4,5]);return n([`${v} mL of ${k} N acid is diluted to 1 N. How much water is added?`,`${v} मिलि ${k} N अम्ललाई 1 N बनाउन कति पानी थप्ने?`],v*k-v,[10,v,5],[`${v} × ${k} = ${v*k}`,`${v*k} − ${v} = ${v*k-v}`],'droplet',vml)},
 pairs([['Strong acid, strong base','कडा अम्ल र कडा क्षार',['Either indicator works','दुवै सूचक मिल्छ']],['Strong acid, weak base','कडा अम्ल र कमजोर क्षार',['Methyl orange','मिथाइल अरेन्ज']],['Weak acid, strong base','कमजोर अम्ल र कडा क्षार',['Phenolphthalein','फिनोल्फ्थालिन']]],e=>`${e}: which indicator?`,k=>`${k}: कुन सूचक?`,'test-tube')],f:`
In acid, phenolphthalein is... ~ अम्लमा फिनोल्फ्थालिन कस्तो हुन्छ? || Colourless ~ रङहीन | Pink ~ गुलाबी | Blue ~ नीलो
In base, phenolphthalein is... ~ क्षारमा फिनोल्फ्थालिन कस्तो हुन्छ? || Pink ~ गुलाबी | Colourless ~ रङहीन | Yellow ~ पहेँलो
In acid, methyl orange is... ~ अम्लमा मिथाइल अरेन्ज कस्तो हुन्छ? || Red ~ रातो | Yellow ~ पहेँलो | Green ~ हरियो
Which acid is used with KMnO₄ titrations? ~ KMnO₄ को टाइट्रेसनमा कुन अम्ल राखिन्छ? || Dilute H₂SO₄ ~ पातलो H₂SO₄ | HCl | HNO₃
KMnO₄ needs no other indicator because it is... ~ KMnO₄ लाई अर्को सूचक किन चाहिँदैन? || Its own indicator ~ आफैँ सूचक हो | A gas ~ ग्यास हो | Colourless ~ रङहीन छ
Which tool lets the solution out drop by drop? ~ घोल थोपा थोपा खसाल्ने साधन कुन हो? || Burette ~ ब्युरेट | Beaker ~ बिकर | Funnel ~ सोली
Which tool takes an exact 10 mL? ~ ठ्याक्कै 10 मिलि लिने साधन कुन हो? || Pipette ~ पिपेट | Spoon ~ चम्चा | Test tube ~ परीक्षण नली`}),
wk('Acids and bases ~ अम्ल र क्षारका सिद्धान्त','An acid gives H⁺, its partner base takes it. ~ अम्लले H⁺ दिन्छ, क्षारले लिन्छ।','lemon',{m:[
 pairs([['NH₃','NH₃',['NH₄⁺','NH₄⁺']],['H₂O','H₂O',['H₃O⁺','H₃O⁺']],['HCO₃⁻','HCO₃⁻',['H₂CO₃','H₂CO₃']],['SO₄²⁻','SO₄²⁻',['HSO₄⁻','HSO₄⁻']],['Cl⁻','Cl⁻',['HCl','HCl']],['CH₃COO⁻','CH₃COO⁻',['CH₃COOH','CH₃COOH']]],e=>`What is the conjugate acid of ${e}?`,k=>`${k} को संयुग्मी अम्ल कुन हो?`,'test-tube'),
 pairs([['HCl','HCl',['Cl⁻','Cl⁻']],['H₂O','H₂O',['OH⁻','OH⁻']],['H₂SO₄','H₂SO₄',['HSO₄⁻','HSO₄⁻']],['NH₄⁺','NH₄⁺',['NH₃','NH₃']],['HNO₃','HNO₃',['NO₃⁻','NO₃⁻']],['HCO₃⁻','HCO₃⁻',['CO₃²⁻','CO₃²⁻']]],e=>`What is the conjugate base of ${e}?`,k=>`${k} को संयुग्मी क्षार कुन हो?`,'test-tube'),
 pairs([['Arrhenius','आरहेनियस',['Gives H⁺ in water','पानीमा H⁺ दिने']],['Brønsted','ब्रोन्स्टेड',['Gives away a proton','प्रोटोन दिने']],['Lewis','लुइस',['Takes a pair of electrons','इलेक्ट्रोनको जोडी लिने']]],e=>`What is an acid, says ${e}?`,k=>`${k}अनुसार अम्ल के हो?`,'lemon')],s:`
Which one is a Lewis acid? ~ लुइस अम्ल कुन हो? | BF₃, AlCl₃, FeCl₃ | It has room for a pair of electrons. ~ यसले इलेक्ट्रोनको जोडी लिन सक्छ।
Which one is a Lewis base? ~ लुइस क्षार कुन हो? | NH₃, H₂O, F⁻ | It has a lone pair to give. ~ यससँग दिने एकल जोडी हुन्छ।`,f:`
Which one can act as acid and as base? ~ अम्ल र क्षार दुवै हुन सक्ने कुन हो? || H₂O | HCl | NaOH
Ostwald’s law is about... ~ ओस्टवाल्डको नियम केबारे हो? || Weak electrolytes made thinner ~ पातलो पारिएका कमजोर विद्युत् विश्लेष्य | Strong acids only ~ कडा अम्ल मात्र | Gases ~ ग्यास
When you add water to a weak acid, its ionisation... ~ कमजोर अम्लमा पानी थप्दा आयनीकरण... || Grows ~ बढ्छ | Falls ~ घट्छ | Stops ~ रोकिन्छ
A strong acid has a conjugate base that is... ~ कडा अम्लको संयुग्मी क्षार कस्तो हुन्छ? || Weak ~ कमजोर | Strong ~ कडा | A metal ~ धातु`}),
wk('The pH scale ~ PH मापन','pH = −log[H⁺], and pH + pOH = 14 at 25 °C. ~ 25 °C मा PH + POH = 14।','lemon',{m:[
 ()=>{const k=R(1,12);return n([`[H⁺] = 10${U(-k)} M. What is the pH?`,`[H⁺] = 10${U(-k)} M। PH कति?`],k,[1,2,3],[`−LOG(10${U(-k)}) = ${k}`],'test-tube')},
 ()=>{const k=R(1,12);return n([`[OH⁻] = 10${U(-k)} M. What is the pH?`,`[OH⁻] = 10${U(-k)} M। PH कति?`],14-k,[1,2,3],[`14 − ${k} = ${14-k}`],'test-tube')},
 ()=>{const a=R(1,5),d=R(1,4);return n([`Liquid A has pH ${a}, liquid B has pH ${a+d}. How many times more H⁺ has A?`,`A को PH ${a}, B को PH ${a+d}। A मा H⁺ कति गुणा बढी छ?`],10**d,[9,90,5],[`10${U(d)} = ${10**d}`],'lemon')},
 ()=>{const k=R(1,4);return c([`What is the pH of 10${U(-k)} M HCl?`,`10${U(-k)} M HCl को PH कति?`],String(k),[String(14-k),String(k+2)],[`[H⁺] = 10${U(-k)}`],'test-tube')},
 pairs([['Lemon juice','कागतीको रस',['About 2','करिब 2']],['Pure water','शुद्ध पानी',['7','7']],['Blood','रगत',['About 7.4','करिब 7.4']],['Soap water','साबुन पानी',['About 10','करिब 10']],['Milk','दुध',['About 6.6','करिब 6.6']]],e=>`${e}: what is its pH?`,k=>`${k}: PH कति हुन्छ?`,'droplet')],f:`
At 25 °C, Kw is... ~ 25 °C मा Kw कति हुन्छ? || 10⁻¹⁴ | 10⁻⁷ | 14
A smaller pKa means the acid is... ~ PKa सानो हुनु भनेको अम्ल कस्तो हो? || Stronger ~ बढी कडा | Weaker ~ कमजोर | Older ~ पुरानो
When water is heated, Kw... ~ पानी तताउँदा Kw... || Grows ~ बढ्छ | Falls ~ घट्छ | Stays the same ~ उस्तै रहन्छ`}),
wk('Solubility product ~ घुलनशीलता गुणनफल','If the ion product is bigger than Ksp, a solid falls out. ~ आयन गुणनफल Ksp भन्दा बढी भए अवक्षेप बन्छ।','ice',{m:[
 ()=>{const k=R(3,7);return c([`AgX dissolves 10${U(-k)} mol in a litre. What is Ksp?`,`AgX लिटरमा 10${U(-k)} मोल घुल्छ। Ksp कति?`],`10${U(-2*k)}`,[`10${U(-k)}`,`10${U(-k-2)}`],[`(10${U(-k)})² = 10${U(-2*k)}`],'ice')},
 ()=>{const k=R(3,7);return c([`Ksp of an AB salt is 10${U(-2*k)}. How much dissolves in mol/L?`,`AB लवणको Ksp 10${U(-2*k)} छ। लिटरमा कति मोल घुल्छ?`],`10${U(-k)}`,[`10${U(-2*k)}`,`10${U(-k+1)}`],[`√(10${U(-2*k)}) = 10${U(-k)}`],'ice')},
 pairs([['AgCl','AgCl',['S²','S²']],['PbCl₂','PbCl₂',['4S³','4S³']],['Ag₂CrO₄','Ag₂CrO₄',['4S³','4S³']],['Al(OH)₃','Al(OH)₃',['27S⁴','27S⁴']]].filter((_,i)=>i!==2),e=>`${e} has solubility S. What is Ksp?`,k=>`${k} को घुलनशीलता S छ। Ksp कति?`,'ice'),
 ()=>{const a=R(4,9),b=R(4,9);if(a===b)return c([`Ion product 10${U(-a)} equals Ksp. The solution is...`,`आयन गुणनफल 10${U(-a)} Ksp बराबर छ। घोल कस्तो छ?`],['Just full (saturated)','ठीक सन्तृप्त'],[['Not full','असन्तृप्त'],['Pure water','शुद्ध पानी']],[['Ion product = Ksp','आयन गुणनफल = Ksp']],'ice');const y=a<b;return c([`Ion product is 10${U(-a)} and Ksp is 10${U(-b)}. Does a solid form?`,`आयन गुणनफल 10${U(-a)} र Ksp 10${U(-b)}। अवक्षेप बन्छ?`],y?['Yes','बन्छ']:['No','बन्दैन'],[y?['No','बन्दैन']:['Yes','बन्छ'],['Only in the dark','अँध्यारोमा मात्र']],[y?[`10${U(-a)} is bigger.`,`10${U(-a)} ठुलो छ।`]:[`10${U(-a)} is smaller.`,`10${U(-a)} सानो छ।`]],'ice')}],f:`
Adding NaCl to AgCl solution makes AgCl... ~ AgCl को घोलमा NaCl थप्दा AgCl... || Less soluble ~ कम घुल्छ | More soluble ~ बढी घुल्छ | Turn to gas ~ ग्यास बन्छ
The effect of adding an ion that is already there is the... ~ पहिलेदेखि भएको आयन थप्दा हुने असरलाई के भनिन्छ? || Common ion effect ~ साझा आयन प्रभाव | Hall effect ~ हल प्रभाव | Greenhouse effect ~ हरितगृह प्रभाव
Pure salt is made from brine by passing in... ~ नुनको घोलबाट शुद्ध नुन बनाउन के पठाइन्छ? |salt| HCl gas ~ HCl ग्यास | O₂ gas ~ O₂ ग्यास | Steam ~ बाफ
In group II of salt analysis, HCl is added first to... ~ लवण विश्लेषणको समूह II मा HCl किन थपिन्छ? || Keep S²⁻ low ~ S²⁻ कम राख्न | Make it cold ~ चिसो पार्न | Add colour ~ रङ दिन
Kidney stones are mostly solid... ~ मिर्गौलाको पत्थर प्रायः के हो? |rock| Calcium oxalate ~ क्याल्सियम अक्जलेट | Table salt ~ खाने नुन | Sugar ~ चिनी`}),
wk('Buffers and salts ~ बफर र लवणको जलविच्छेदन','A buffer keeps the pH steady: a weak acid with its salt. ~ बफरले PH स्थिर राख्छ: कमजोर अम्ल र त्यसको लवण।','droplet',{s:`
Which one is an acidic buffer? ~ अम्लीय बफर कुन हो? | CH₃COOH + CH₃COONa, HCOOH + HCOONa, H₂CO₃ + NaHCO₃ | A weak acid with its salt. ~ कमजोर अम्ल र त्यसको लवण।
Which one is a basic buffer? ~ क्षारीय बफर कुन हो? | NH₄OH + NH₄Cl, NH₄OH + NH₄NO₃ | A weak base with its salt. ~ कमजोर क्षार र त्यसको लवण।
Which salt makes water acidic? ~ पानीलाई अम्लीय बनाउने लवण कुन हो? | NH₄Cl, FeCl₃, CuSO₄, AlCl₃ | It comes from a strong acid and a weak base. ~ यो कडा अम्ल र कमजोर क्षारबाट बनेको हो।
Which salt makes water basic? ~ पानीलाई क्षारीय बनाउने लवण कुन हो? | Na₂CO₃, CH₃COONa, KCN | It comes from a weak acid and a strong base. ~ यो कमजोर अम्ल र कडा क्षारबाट बनेको हो।
Which salt leaves water neutral? ~ पानीलाई तटस्थ राख्ने लवण कुन हो? | NaCl, KNO₃, Na₂SO₄ | It comes from a strong acid and a strong base. ~ यो कडा अम्ल र कडा क्षारबाट बनेको हो।`,m:[
 ()=>{const p=pick([4,5,7,9]),k=pick([0,1,-1,2]);return c([`pKa = ${p} and [salt] ÷ [acid] = ${['0.1','1','10','100'][k+1]}. What is the pH?`,`PKa = ${p} र [लवण] ÷ [अम्ल] = ${['0.1','1','10','100'][k+1]}। PH कति?`],String(p+k),[String(p-k-(k?0:1)),String(p+k+3)],[`${p} + LOG(${['0.1','1','10','100'][k+1]}) = ${p+k}`],'droplet')}],f:`
Which buffer keeps our blood at pH 7.4? ~ रगतको PH 7.4 राख्ने बफर कुन हो? |drop-of-blood| H₂CO₃ and HCO₃⁻ ~ H₂CO₃ र HCO₃⁻ | HCl and NaCl ~ HCl र NaCl | NaOH and KOH ~ NaOH र KOH
A little acid is added to a buffer. The pH... ~ बफरमा थोरै अम्ल थपियो। PH... || Hardly changes ~ लगभग फेरिँदैन | Falls to 1 ~ 1 मा झर्छ | Rises to 14 ~ 14 मा पुग्छ
A salt reacting with water is called... ~ लवणले पानीसँग प्रतिक्रिया गर्नुलाई के भनिन्छ? || Hydrolysis ~ जलविच्छेदन | Electrolysis ~ विद्युत् विश्लेषण | Freezing ~ जम्नु`}),
wk('How fast? Rate laws ~ प्रतिक्रियाको दर','Rate = k[A]ˣ[B]ʸ. The order is x + y. ~ दर = k[A]ˣ[B]ʸ। क्रम x + y हो।','stopwatch',{m:[
 ()=>{const x=R(0,2),y=R(1,2);return n([`Rate = k[A]${U(x)}[B]${U(y)}. What is the order?`,`दर = k[A]${U(x)}[B]${U(y)}। क्रम कति?`],x+y,[1,2],[`${x} + ${y} = ${x+y}`],'stopwatch')},
 ()=>{const x=R(1,3),k=R(2,3);return n([`Order ${x} in A. [A] is made ${k} times bigger. The rate grows how many times?`,`A मा क्रम ${x} छ। [A] ${k} गुणा भयो। दर कति गुणा बढ्छ?`],k**x,[1,2,k],[`${k}${U(x)} = ${k**x}`],'stopwatch')},
 ()=>{const d=R(1,9)*.02,t=pick([10,20,5]);return c([`Concentration falls by ${f2(d)} M in ${t} s. What is the rate?`,`${t} से. मा सान्द्रता ${f2(d)} M घट्यो। दर कति?`],`${f2(d/t,4)} M/s`,[`${f2(d/t*10+.001,4)} M/s`,`${f2(d/t+.003,4)} M/s`],[`${f2(d)} ÷ ${t} = ${f2(d/t,4)}`],'stopwatch')},
 pairs([['Zero','शून्य',['mol L⁻¹ s⁻¹','mol L⁻¹ s⁻¹']],['First','पहिलो',['s⁻¹','s⁻¹']],['Second','दोस्रो',['L mol⁻¹ s⁻¹','L mol⁻¹ s⁻¹']]].map(([a,b,[x]])=>[a,b,[x,x.replaceAll('mol','MOL')]]),e=>`${e} order: what is the unit of k?`,k=>`${k} क्रम: k को एकाइ के हो?`,'stopwatch')],s:`
Which one makes a reaction faster? ~ प्रतिक्रिया छिटो पार्ने कुन हो? | Powder and not lumps ~ डल्लो होइन धुलो, More heat ~ बढी ताप, A catalyst ~ उत्प्रेरक, More acid ~ बढी सान्द्र अम्ल | More good hits each second. ~ सेकेन्डमा उपयोगी ठक्कर बढ्छ।
Which reaction is slow? ~ ढिलो प्रतिक्रिया कुन हो? | Rusting of iron ~ फलाममा खिया, Marble wearing away ~ मार्बल खिइनु, Milk souring ~ दुध अमिलिनु | It takes hours or years. ~ घण्टौँ वा वर्षौँ लाग्छ।
Which reaction is very fast? ~ अति छिटो प्रतिक्रिया कुन हो? | A firework ~ पटाका, AgNO₃ with NaCl ~ AgNO₃ र NaCl | It is over in a moment. ~ एकै क्षणमा सकिन्छ।`,f:`
Order is found by... ~ क्रम कसरी थाहा हुन्छ? || Experiment ~ प्रयोगबाट | The balanced equation ~ सन्तुलित समीकरणबाट | Guessing ~ अनुमानबाट
Molecularity can be... ~ आणविकता कति हुन सक्छ? || 1, 2 or 3 ~ 1, 2 वा 3 | 0 or ½ ~ 0 वा ½ | −1`}),
wk('Half-life and activation ~ अर्धआयु र सक्रियण ऊर्जा','First order: t½ = 0.693 ÷ k, the same at every start. ~ पहिलो क्रम: t½ = 0.693 ÷ k, सुरुमा जति भए पनि उही।','hourglass-done',{m:[
 ()=>{const k=pick([.1,.01,.3,.07,.7,.03]),t={'.1':6.93,'.01':69.3,'.3':2.31,'.07':9.9,'.7':.99,'.03':23.1}[String(k).slice(1)];return c([`First order, k = ${k} per minute. What is the half-life?`,`पहिलो क्रम, k = ${k} प्रति मिनेट। अर्धआयु कति?`],mins(t),[mins(f2(t*2)),mins(f2(t+5))],[`0.693 ÷ ${k} = ${t}`],'hourglass-done')},
 ()=>{const h=R(2,9)*5,k=R(2,4);return c([`Half-life is ${h} min. How much is left after ${h*k} min?`,`अर्धआयु ${h} मिनेट छ। ${h*k} मिनेटपछि कति बाँकी?`],`${100/2**k}%`,[`${100/2**(k-1)}%`,`${100-100/2**k}%`,'10%'],[`${h*k} ÷ ${h} = ${k}`,`100 ÷ 2${U(k)} = ${100/2**k}`],'hourglass-done')},
 ()=>{const a=R(4,9)*10,b=R(1,3)*10;return n([`Reactants at ${b} kJ, the top of the hill at ${a+b} kJ. What is the activation energy?`,`अभिकारक ${b} kJ मा, चुचुरो ${a+b} kJ मा। सक्रियण ऊर्जा कति?`],a,[5,10,b],[`${a+b} − ${b} = ${a}`],'mountain',kj)},
 ()=>{const k=R(1,4);return n([`The rate doubles for each 10 °C. How many times faster after ${k*10} °C more?`,`प्रत्येक 10 °C मा दर दोब्बर हुन्छ। ${k*10} °C बढाए कति गुणा?`],2**k,[1,2,3],[`2${U(k)} = ${2**k}`],'thermometer')}],f:`
A catalyst makes a reaction faster by... ~ उत्प्रेरकले कसरी छिटो पार्छ? || Lowering the activation energy ~ सक्रियण ऊर्जा घटाएर | Raising it ~ बढाएर | Heating the room ~ कोठा तताएर
Is a catalyst used up? ~ के उत्प्रेरक सकिन्छ? || No ~ सकिँदैन | Yes, at once ~ तुरुन्तै सकिन्छ | Half of it ~ आधा सकिन्छ
For a good hit, molecules need enough energy and... ~ उपयोगी ठक्करमा पर्याप्त ऊर्जासँगै के चाहिन्छ? || The right way round ~ सही दिशा | A colour ~ रङ | A magnet ~ चुम्बक
Which is a catalyst in our body? ~ हाम्रो शरीरको उत्प्रेरक कुन हो? || Enzyme ~ इन्जाइम | Salt ~ नुन | Bone ~ हाड
Iron is the catalyst for making... ~ फलाम के बनाउने उत्प्रेरक हो? |factory| Ammonia ~ अमोनिया | Paper ~ कागज | Glass ~ काँच
V₂O₅ is the catalyst for making... ~ V₂O₅ के बनाउने उत्प्रेरक हो? |factory| H₂SO₄ | NaOH | NaCl
For zero order, the rate... ~ शून्य क्रममा दर कस्तो हुन्छ? || Stays the same ~ स्थिर रहन्छ | Doubles ~ दोब्बर हुन्छ | Is always zero ~ सधैँ शून्य`}),
wk('Heat of reactions ~ प्रतिक्रियाको ताप','ΔH below 0: gives out heat. Hess: the path does not matter. ~ ΔH ऋण: ताप निस्कन्छ। हेस: बाटोले फरक पार्दैन।','fire',{m:[
 ()=>{const a=R(2,9)*10,b=R(2,9)*10;return c([`A → B gives ${a} kJ, B → C gives ${b} kJ. What is ΔH for A → C?`,`A → B मा ${a} kJ, B → C मा ${b} kJ निस्कन्छ। A → C को ΔH कति?`],`−${a+b} kJ`,[`+${a+b} kJ`,`−${Math.abs(a-b)||5} kJ`],[`−${a} − ${b} = −${a+b}`],'fire')},
 ()=>{const p=R(2,9)*50,r=R(2,9)*50,d=p-r;return c([`Reactants have ${r} kJ, products ${p} kJ. What is ΔH?`,`अभिकारकको ${r} kJ, उत्पादनको ${p} kJ। ΔH कति?`],`${neg(d)} kJ`,[`${neg(-d)} kJ`,`${p+r} kJ`,`${neg(d+25)} kJ`],[`${p} − ${r} = ${neg(d)}`],'fire')},
 ()=>{const a=R(2,9)*50;return c([`A → B has ΔH = −${a} kJ. What is ΔH for B → A?`,`A → B को ΔH = −${a} kJ। B → A को कति?`],`+${a} kJ`,[`−${a} kJ`,`${2*a} kJ`],[['Turn it round, change the sign.','उल्ट्याउँदा चिह्न फेरिन्छ।']],'counterclockwise-arrows-button')},
 ()=>{const b=R(2,9)*50,f=b+R(1,6)*50;return n([`Breaking bonds takes ${b} kJ, making bonds gives ${f} kJ. How much heat comes out?`,`बन्ध तोड्न ${b} kJ लाग्छ, बनाउँदा ${f} kJ निस्कन्छ। कति ताप निस्कन्छ?`],f-b,[10,25,50],[`${f} − ${b} = ${f-b}`],'fire',kj)}],s:`
Which one gives out heat? ~ ताप निस्कने कुन हो? | Burning methane ~ मिथेन बल्नु, Acid with base ~ अम्ल र क्षार मिल्नु, Quicklime in water ~ चुनढुङ्गा पानीमा | ΔH is below zero. ~ ΔH ऋणात्मक हुन्छ।
Which one takes in heat? ~ ताप सोस्ने कुन हो? | Melting ice ~ बरफ पग्लनु, Splitting CaCO₃ ~ CaCO₃ टुक्रिनु, NH₄Cl in water ~ NH₄Cl पानीमा घुल्नु | ΔH is above zero. ~ ΔH धनात्मक हुन्छ।`,f:`
ΔH of formation of an element such as O₂ is... ~ O₂ जस्तो तत्त्वको निर्माण ΔH कति हुन्छ? || 0 | 100 kJ | −1 kJ
Heat of a strong acid with a strong base is about... ~ कडा अम्ल र कडा क्षारको उदासीनीकरण ताप करिब कति? || −57 kJ/mol ~ −57 kJ/MOL | −5 kJ/mol ~ −5 kJ/MOL | +57 kJ/mol ~ +57 kJ/MOL
Which tool measures the heat of a reaction? ~ प्रतिक्रियाको ताप नाप्ने साधन कुन हो? |thermometer| Calorimeter ~ क्यालोरिमिटर | Barometer ~ ब्यारोमिटर | Burette ~ ब्युरेट`}),
wk('Entropy and free energy ~ एन्ट्रोपी र स्वतन्त्र ऊर्जा','ΔG = ΔH − TΔS. Below zero: it goes by itself. ~ ΔG = ΔH − TΔS। ऋणात्मक भए आफैँ हुन्छ।','fire',{m:[
 ()=>{const H=R(1,9)*10,T=pick([200,300,400,500]),S=R(1,4)*50,G=H-T*S/1000;return c([`ΔH = ${H} kJ, T = ${T} K, ΔS = ${S} J/K. What is ΔG?`,`ΔH = ${H} kJ, T = ${T} K, ΔS = ${S} J/K। ΔG कति?`],`${neg(+f2(G))} kJ`,[`${neg(+f2(H+T*S/1000))} kJ`,`${neg(+f2(G-15))} kJ`],[`${H} − ${T*S/1000} = ${neg(+f2(G))}`],'fire')},
 ()=>{const [h,s,a]=pick([['−','+',['At every temperature','सबै तापक्रममा']],['+','−',['Never','कहिल्यै हुँदैन']],['−','−',['Only when cold','चिसोमा मात्र']],['+','+',['Only when hot','तातोमा मात्र']]]),A=[['At every temperature','सबै तापक्रममा'],['Never','कहिल्यै हुँदैन'],['Only when cold','चिसोमा मात्र'],['Only when hot','तातोमा मात्र']];return c([`ΔH is ${h} and ΔS is ${s}. When does it go by itself?`,`ΔH ${h} र ΔS ${s}। आफैँ कहिले हुन्छ?`],a,shuf(A.filter(x=>x[0]!==a[0])),['ΔG = ΔH − TΔS'],'thermometer')},
 ()=>{const H=R(2,9)*10,S=pick([100,200,50]);return n([`ΔH = ${H} kJ and ΔS = ${S} J/K. Above what temperature does it go by itself?`,`ΔH = ${H} kJ र ΔS = ${S} J/K। कति K माथि आफैँ हुन्छ?`],H*1000/S,[50,100,10],[`${H*1000} ÷ ${S} = ${H*1000/S}`],'thermometer',x=>`${x} K`)}],s:`
Where does entropy grow? ~ एन्ट्रोपी कहाँ बढ्छ? | Ice melting ~ बरफ पग्लँदा, Water boiling ~ पानी उम्लँदा, Sugar dissolving ~ चिनी घुल्दा, A solid giving off gas ~ ठोसबाट ग्यास निस्कँदा | The particles get more free. ~ कणहरू बढी स्वतन्त्र हुन्छन्।
Where does entropy fall? ~ एन्ट्रोपी कहाँ घट्छ? | Water freezing ~ पानी जम्दा, Steam turning to water ~ बाफ पानी हुँदा, Two gases making a solid ~ दुई ग्यास मिली ठोस बन्दा | The particles get more ordered. ~ कणहरू बढी मिलेर बस्छन्।`,f:`
At equilibrium, ΔG is... ~ साम्यावस्थामा ΔG कति हुन्छ? || 0 | 1 | Very big ~ धेरै ठुलो
Which has the most entropy? ~ सबैभन्दा बढी एन्ट्रोपी केमा हुन्छ? || Gas ~ ग्यास | Liquid ~ तरल | Solid ~ ठोस
If K is bigger than 1, ΔG° is... ~ K 1 भन्दा ठुलो भए ΔG° कस्तो हुन्छ? || Below zero ~ ऋणात्मक | Above zero ~ धनात्मक | Zero ~ शून्य`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Electrode potentials ~ इलेक्ट्रोड विभव','The lower metal gives electrons, the higher ion takes them. ~ कम विभवको धातुले इलेक्ट्रोन दिन्छ, बढीले लिन्छ।','battery',{m:[
 ()=>{const E=[['Mg','Mg²⁺',-2.37],['Zn','Zn²⁺',-.76],['Fe','Fe²⁺',-.44],['Ni','Ni²⁺',-.25],['Cu','Cu²⁺',.34],['Ag','Ag⁺',.80]],[a,b]=shuf(E).slice(0,2).sort((x,y)=>x[2]-y[2]);const e=f2(b[2]-a[2]);return c([`E° is ${neg(a[2])} V for ${a[0]} and ${neg(b[2])} V for ${b[0]}. What is the cell voltage?`,`${a[0]} को E° ${neg(a[2])} V, ${b[0]} को ${neg(b[2])} V। सेलको भोल्टेज कति?`],vt(e),[vt(f2(Math.abs(a[2]+b[2])+.01)),vt(f2(+e+.5))],[`${neg(b[2])} − (${neg(a[2])}) = ${e}`],'battery')},
 ()=>{const L=['Mg','Al','Zn','Fe','Ni','Sn','Cu','Ag','Au'],[i,j]=shuf([0,1,2,3,4,5,6,7,8]).slice(0,2);const y=i<j;return c([`Can ${L[i]} push ${L[j]} out of its salt?`,`के ${L[i]} ले ${L[j]} लाई त्यसको लवणबाट हटाउन सक्छ?`],y?['Yes','सक्छ']:['No','सक्दैन'],[y?['No','सक्दैन']:['Yes','सक्छ'],['Only with sugar','चिनीसँग मात्र']],[['A metal higher in the series wins.','श्रेणीमा माथिको धातुले जित्छ।'],L.join(' > ')],'battery')},
 ()=>{const L=['Mg','Al','Zn','Fe','Ni','Sn','Cu','Ag','Au'],p=shuf(L).slice(0,3),s=[...p].sort((a,b)=>L.indexOf(a)-L.indexOf(b));return c(['Which metal gives electrons most easily?','कुन धातुले सबैभन्दा सजिलै इलेक्ट्रोन दिन्छ?'],s[0],[s[1],s[2]],[L.join(' > ')],'battery')}],f:`
The standard hydrogen electrode is given the value... ~ मानक हाइड्रोजन इलेक्ट्रोडको मान कति मानिन्छ? || 0 V | 1 V | 1.1 V
Which metal is used in the hydrogen electrode? ~ हाइड्रोजन इलेक्ट्रोडमा कुन धातु प्रयोग हुन्छ? || Platinum ~ प्लाटिनम | Iron ~ फलाम | Lead ~ सिसा
Can you store CuSO₄ in an iron pot? ~ के CuSO₄ लाई फलामको भाँडोमा राख्न मिल्छ? || No, iron takes copper’s place ~ मिल्दैन, फलामले तामा हटाउँछ | Yes, always ~ सधैँ मिल्छ | Yes, if it is cold ~ चिसो भए मिल्छ
Which one is the strongest oxidiser? ~ सबैभन्दा बलियो अक्सिडाइजर कुन हो? || F₂ | Li | H₂
Which one is the strongest reducer? ~ सबैभन्दा बलियो रिड्युसर कुन हो? || Li | F₂ | Ag
Which electrode is often used in place of hydrogen? ~ हाइड्रोजनको सट्टा प्रायः कुन इलेक्ट्रोड राखिन्छ? || Calomel ~ क्यालोमल | Wood ~ काठ | Plastic ~ प्लास्टिक`}),
wk('Cells and batteries ~ सेल र ब्याट्री','Electrons leave the anode (−) and reach the cathode (+). ~ इलेक्ट्रोन एनोड (−) बाट क्याथोड (+) मा जान्छ।','battery',{m:[
 ()=>{const k=pick([1,2]),e=pick([1,1.1,.5,2]);return c([`n = ${k}, E = ${e} V, F = 96,500 C. How big is ΔG?`,`n = ${k}, E = ${e} V, F = 96,500 C। ΔG कति?`],`−${f2(k*e*96.5,3)} kJ`,[`+${f2(k*e*96.5,3)} kJ`,`−${f2(k*e*96.5/2+1,3)} kJ`],[`−nFE = −${k} × 96.5 × ${e} = −${f2(k*e*96.5,3)}`],'battery')},
 pairs([['Dry cell','ड्राई सेल',['Zinc can and carbon rod','जस्ताको भाँडो र कार्बन डन्डी']],['Lead battery','सिसा ब्याट्री',['Lead plates in H₂SO₄','H₂SO₄ मा सिसाका पाता']],['Lithium-ion','लिथियम आयन',['Light, in phones','हलुका, फोनमा हुने']],['Fuel cell','फ्युल सेल',['Hydrogen and oxygen make water','हाइड्रोजन र अक्सिजनले पानी बनाउने']],['Daniell cell','ड्यानियल सेल',['Zinc and copper','जस्ता र तामा']]],e=>`What is in a ${e.toLowerCase()}?`,k=>`${k} मा के हुन्छ?`,'battery'),
 ()=>{const k=R(2,8);return n([`A car battery has ${k} lead cells of 2 V each in a row. What is the total?`,`गाडीको ब्याट्रीमा 2 V का ${k} सेल श्रेणीमा छन्। जम्मा कति?`],2*k,[1,2,3],[`${k} × 2 = ${2*k}`],'battery',vt)}],s:`
What happens at the anode of a cell? ~ सेलको एनोडमा के हुन्छ? | Oxidation ~ अक्सिडेसन, Zinc dissolves ~ जस्ता घुल्छ, Electrons leave ~ इलेक्ट्रोन निस्कन्छन् | An ox: anode, oxidation. ~ एनोडमा अक्सिडेसन हुन्छ।
What happens at the cathode of a cell? ~ सेलको क्याथोडमा के हुन्छ? | Reduction ~ रिडक्सन, Copper is laid down ~ तामा जम्छ, Electrons arrive ~ इलेक्ट्रोन आइपुग्छन् | Red cat: reduction, cathode. ~ क्याथोडमा रिडक्सन हुन्छ।`,f:`
What does a salt bridge do? ~ साल्ट ब्रिजले के गर्छ? || Keeps both sides neutral ~ दुवैतिर तटस्थ राख्छ | Makes light ~ प्रकाश दिन्छ | Cools the cell ~ सेल चिस्याउँछ
Which gel is in a salt bridge? ~ साल्ट ब्रिजमा के हुन्छ? || KCl in agar ~ अगारमा KCl | Honey ~ मह | Oil ~ तेल
The voltage of a Daniell cell is about... ~ ड्यानियल सेलको भोल्टेज करिब कति हुन्छ? || 1.1 V | 11 V | 0 V
A cell works by itself when E is... ~ E कस्तो भए सेल आफैँ चल्छ? || Above zero ~ धनात्मक | Below zero ~ ऋणात्मक | Zero ~ शून्य
Which battery can be charged again? ~ फेरि चार्ज गर्न मिल्ने कुन हो? |mobile-phone| Lithium-ion ~ लिथियम आयन | Common dry cell ~ साधारण ड्राई सेल | Neither ~ कुनै होइन
Where should an old battery go? ~ पुरानो ब्याट्री कहाँ राख्ने? |recycling-symbol| A battery collection box ~ ब्याट्री सङ्कलन बाकस | A fire ~ आगोमा | A river ~ नदीमा`}),
wk('Transition metals ~ सङ्क्रमण धातु','They fill the d shell, so they have many colours and valencies. ~ d कक्ष भरिने भएकाले धेरै रङ र संयुज्यता हुन्छन्।','artist-palette',{m:[
 pairs([['Cu²⁺','Cu²⁺',['Blue','नीलो']],['Fe²⁺','Fe²⁺',['Pale green','फिक्का हरियो']],['Fe³⁺','Fe³⁺',['Yellow brown','पहेँलो खैरो']],['MnO₄⁻','MnO₄⁻',['Purple','प्याजी']],['Cr₂O₇²⁻','Cr₂O₇²⁻',['Orange','सुन्तला रङ']],['Co²⁺','Co²⁺',['Pink','गुलाबी']]],e=>`What colour is ${e} in water?`,k=>`पानीमा ${k} को रङ कस्तो हुन्छ?`,'artist-palette'),
 ()=>{const [e,k,o,w]=pick([['Mn in KMnO₄','KMnO₄ मा Mn',7],['Cr in K₂Cr₂O₇','K₂Cr₂O₇ मा Cr',6],['Fe in Fe₂O₃','Fe₂O₃ मा Fe',3],['Cu in Cu₂O','Cu₂O मा Cu',1],['Mn in MnO₂','MnO₂ मा Mn',4],['Fe in FeSO₄','FeSO₄ मा Fe',2],['V in V₂O₅','V₂O₅ मा V',5],['Ti in TiO₂','TiO₂ मा Ti',4]]);return n([`What is the oxidation number of ${e}?`,`${k} को अक्सिडेसन सङ्ख्या कति?`],o,[1,2,3],[['The sum in a whole compound is 0.','यौगिकमा जम्मा योग 0 हुन्छ।']],'test-tube',x=>`+${x}`)},
 pairs([['Sc','Sc',['3d¹ 4s²','3d¹ 4s²']],['Cr','Cr',['3d⁵ 4s¹','3d⁵ 4s¹']],['Fe','Fe',['3d⁶ 4s²','3d⁶ 4s²']],['Cu','Cu',['3d¹⁰ 4s¹','3d¹⁰ 4s¹']],['Zn','Zn',['3d¹⁰ 4s²','3d¹⁰ 4s²']],['Mn','Mn',['3d⁵ 4s²','3d⁵ 4s²']]],e=>`What are the outer electrons of ${e}?`,k=>`${k} को बाहिरी इलेक्ट्रोन विन्यास कुन हो?`,'atom-symbol'),
 ()=>{const [e,k]=pick([['Fe³⁺',5],['Fe²⁺',4],['Mn²⁺',5],['Cu²⁺',1],['Zn²⁺',0],['Ni²⁺',2],['Co²⁺',3],['Cr³⁺',3],['Ti³⁺',1],['Cu⁺',0]]);return n([`How many unpaired electrons has ${e}?`,`${e} मा कति अयुग्म इलेक्ट्रोन छन्?`],k,[1,2,3],[['Put electrons one by one in the five d boxes.','पाँच d कोठामा एक एक गरी इलेक्ट्रोन राख।']],'atom-symbol')}],f:`
Why is Zn²⁺ colourless? ~ Zn²⁺ रङहीन किन हुन्छ? || Its d shell is full ~ d कक्ष भरिएको छ | It is a gas ~ यो ग्यास हो | It has no electrons ~ इलेक्ट्रोनै छैन
Why are transition metals good catalysts? ~ सङ्क्रमण धातु राम्रा उत्प्रेरक किन हुन्छन्? || They change valency easily ~ संयुज्यता सजिलै फेर्छन् | They are cheap ~ सस्ता छन् | They float ~ तैरिन्छन्
Which one is NOT a true transition metal? ~ साँचो सङ्क्रमण धातु नभएको कुन हो? || Zn | Fe | Cu
Unpaired electrons make an ion... ~ अयुग्म इलेक्ट्रोनले आयनलाई कस्तो बनाउँछ? |magnet| Paramagnetic ~ पाराचुम्बकीय | Radioactive ~ रेडियोधर्मी | Sour ~ अमिलो`}),
wk('Complex ions ~ जटिल आयन','A ligand gives a lone pair to the metal in the middle. ~ लिगान्डले बिचको धातुलाई एकल जोडी दिन्छ।','atom-symbol',{m:[
 ()=>{const [f,k]=pick([['[Cu(NH₃)₄]²⁺',4],['[Fe(CN)₆]⁴⁻',6],['[Ag(NH₃)₂]⁺',2],['[Fe(CN)₆]³⁻',6],['[Ni(CO)₄]',4],['[Co(NH₃)₆]³⁺',6],['[Zn(OH)₄]²⁻',4],['[Ag(CN)₂]⁻',2]]);return n([`What is the coordination number in ${f}?`,`${f} मा समन्वय सङ्ख्या कति?`],k,[1,2],[['Count the ligands.','लिगान्ड गन।']],'atom-symbol')},
 ()=>{const [f,o]=pick([['[Fe(CN)₆]⁴⁻',2],['[Fe(CN)₆]³⁻',3],['[Cu(NH₃)₄]²⁺',2],['[Ag(NH₃)₂]⁺',1],['[Co(NH₃)₆]³⁺',3],['[PtCl₆]²⁻',4],['[Zn(OH)₄]²⁻',2]]);return n([`What is the oxidation number of the metal in ${f}?`,`${f} मा धातुको अक्सिडेसन सङ्ख्या कति?`],o,[1,2],[['CN, Cl and OH are −1. NH₃ is 0.','CN, Cl र OH −1 हुन्। NH₃ 0 हो।']],'atom-symbol',x=>`+${x}`)},
 pairs([['2 ligands','2 लिगान्ड',['Straight line','सिधा रेखा']],['4 ligands, sp³','4 लिगान्ड, SP³',['Tetrahedral','चतुष्फलकीय']],['4 ligands, dsp²','4 लिगान्ड, DSP²',['Square, flat','समतल वर्ग']],['6 ligands','6 लिगान्ड',['Octahedral','अष्टफलकीय']]],e=>`${e}: what is the shape?`,k=>`${k}: आकार कस्तो हुन्छ?`,'atom-symbol'),
 pairs([['NH₃','NH₃',['ammine','एमाइन']],['H₂O','H₂O',['aqua','एक्वा']],['CN⁻','CN⁻',['cyano','साइनो']],['CO','CO',['carbonyl','कार्बोनिल']],['Cl⁻','Cl⁻',['chloro','क्लोरो']]],e=>`As a ligand, ${e} is called...`,k=>`लिगान्डका रूपमा ${k} लाई के भनिन्छ?`,'input-latin-letters')],f:`
In a weak field, how many d orbitals go up in an octahedral ion? ~ अष्टफलकीय आयनमा कति d कक्ष माथि जान्छन्? || 2 | 3 | 5
Colour of a complex comes from electrons jumping between... ~ जटिल आयनको रङ इलेक्ट्रोन कहाँ उफ्रँदा आउँछ? |rainbow| d levels ~ d तहबिच | Two atoms ~ दुई परमाणुबिच | The s shells ~ s कक्षबिच
Which metal is in haemoglobin? ~ हेमोग्लोबिनमा कुन धातु हुन्छ? |drop-of-blood| Fe | Mg | Co
Which metal is in chlorophyll? ~ क्लोरोफिलमा कुन धातु हुन्छ? |leafy-green| Mg | Fe | Cu`}),
wk('Copper ~ तामा','Copper pyrites, CuFeS₂, is the main ore. ~ कपर पाइराइट, CuFeS₂, मुख्य अयस्क हो।','coin',{m:[
 pairs([['Brass','पित्तल',['Copper and zinc','तामा र जस्ता']],['Bronze','काँसो',['Copper and tin','तामा र टिन']],['German silver','जर्मन सिल्भर',['Copper, zinc and nickel','तामा, जस्ता र निकेल']]],e=>`What is in ${e.toLowerCase()}?`,k=>`${k} मा के के हुन्छ?`,'bell'),
 pairs([['Blue vitriol','नीलो तुथो',['CuSO₄·5H₂O','CuSO₄·5H₂O']],['Red oxide of copper','तामाको रातो अक्साइड',['Cu₂O','Cu₂O']],['Black oxide of copper','तामाको कालो अक्साइड',['CuO','CuO']],['Copper pyrites','कपर पाइराइट',['CuFeS₂','CuFeS₂']],['Malachite','मालाकाइट',['CuCO₃·Cu(OH)₂','CuCO₃·Cu(OH)₂']]],e=>`What is the formula of ${e.toLowerCase()}?`,k=>`${k} को सूत्र कुन हो?`,'gem-stone'),
 ()=>{const L=[['Crushing','टुक्र्याउने'],['Froth floatation','फिँज विधि'],['Roasting','भुट्ने'],['Smelting','पगाल्ने'],['Electrolysis','विद्युत् विश्लेषण']],i=shuf([0,1,2,3,4]).slice(0,3).sort();return c(['Which step comes first in making copper?','तामा निकाल्दा यीमध्ये पहिले कुन चरण आउँछ?'],L[i[0]],[L[i[1]],L[i[2]]],[[i.map(j=>L[j][0]).join(' → '),i.map(j=>L[j][1]).join(' → ')]],'factory')}],f:`
Copper from the furnace with bubbles on it is called... ~ भट्टीबाट निस्केको फोका उठेको तामालाई के भनिन्छ? || Blister copper ~ ब्लिस्टर तामा | Pig copper ~ पिग तामा | Soft copper ~ नरम तामा
In refining copper, the anode is... ~ तामा शुद्ध गर्दा एनोड के हुन्छ? || Impure copper ~ अशुद्ध तामा | Pure copper ~ शुद्ध तामा | Carbon ~ कार्बन
Gold and silver from copper refining are found in the... ~ तामा शुद्ध गर्दा सुन र चाँदी कहाँ भेटिन्छ? || Anode mud ~ एनोड हिलो | Cathode ~ क्याथोड | Air ~ हावा
When blue CuSO₄·5H₂O is heated, it turns... ~ नीलो CuSO₄·5H₂O तताउँदा कस्तो हुन्छ? |fire| White ~ सेतो | Red ~ रातो | Yellow ~ पहेँलो
Too much NH₃ with Cu²⁺ gives a colour of... ~ Cu²⁺ मा धेरै NH₃ राख्दा कुन रङ आउँछ? |blue-circle| Deep blue ~ गाढा नीलो | Pale pink ~ फिक्का गुलाबी | Black ~ कालो
The green layer on old copper statues is... ~ पुराना तामाका मूर्तिमा लाग्ने हरियो तह के हो? |moai| Basic copper carbonate ~ क्षारीय कपर कार्बोनेट | Paint ~ रङ | Moss ~ लेउ
Does copper react with dilute HCl? ~ के तामाले पातलो HCl सँग प्रतिक्रिया गर्छ? || No ~ गर्दैन | Yes, it explodes ~ विस्फोट हुन्छ | Yes, it gives H₂ ~ H₂ दिन्छ
Bordeaux mixture for plants is CuSO₄ with... ~ बाली जोगाउने बोर्डो मिश्रण CuSO₄ र के मिलाएर बन्छ? |grapes| Lime ~ चुना | Sugar ~ चिनी | Oil ~ तेल`}),
wk('Zinc and mercury ~ जस्ता र पारो','Zinc protects iron. Mercury is a liquid metal and a poison. ~ जस्ताले फलाम जोगाउँछ। पारो तरल र विषालु धातु हो।','thermometer',{m:[
 pairs([['Zinc blende','जिङ्क ब्लेन्ड',['ZnS','ZnS']],['Calamine','क्यालामाइन',['ZnCO₃','ZnCO₃']],['Cinnabar','सिनाबार',['HgS','HgS']],['White vitriol','सेतो तुथो',['ZnSO₄·7H₂O','ZnSO₄·7H₂O']],['Calomel','क्यालोमल',['Hg₂Cl₂','Hg₂Cl₂']],['Corrosive sublimate','करोसिभ सब्लिमेट',['HgCl₂','HgCl₂']]],e=>`What is the formula of ${e.toLowerCase()}?`,k=>`${k} को सूत्र कुन हो?`,'gem-stone')],s:`
What is zinc used for? ~ जस्ताको प्रयोग कुन हो? | Coating iron sheets ~ फलामको पातामा लेप, Making brass ~ पित्तल बनाउनु, Dry cells ~ ड्राई सेल | It is cheap and guards iron. ~ यो सस्तो छ र फलाम जोगाउँछ।
Where was mercury used? ~ पारो कहाँ प्रयोग हुन्थ्यो? | Old thermometers ~ पुराना थर्मोमिटर, Barometers ~ ब्यारोमिटर, Old tooth fillings ~ पुरानो दाँत भर्ने मिश्रण | It is a heavy liquid metal. ~ यो गह्रौँ तरल धातु हो।`,f:`
Coating iron with zinc is called... ~ फलाममा जस्ताको लेप लगाउनुलाई के भनिन्छ? || Galvanising ~ ग्याल्भनाइजिङ | Tempering ~ टेम्परिङ | Smelting ~ स्मेल्टिङ
An alloy of mercury is called an... ~ पारोको मिश्रधातुलाई के भनिन्छ? || Amalgam ~ अमलगम | Ore ~ अयस्क | Oxide ~ अक्साइड
Which metal does NOT make an amalgam with mercury? ~ पारोसँग अमलगम नबनाउने धातु कुन हो? || Iron ~ फलाम | Gold ~ सुन | Silver ~ चाँदी
Hot zinc oxide is yellow. When cold it is... ~ तातो जिङ्क अक्साइड पहेँलो हुन्छ। चिसो हुँदा कस्तो? || White ~ सेतो | Black ~ कालो | Green ~ हरियो
Zinc dissolves in NaOH and gives... ~ जस्ता NaOH मा घुलेर कुन ग्यास दिन्छ? || H₂ | O₂ | N₂
Mercury in water harmed many people in the Japanese town of... ~ पानीको पारोले जापानको कुन सहरमा धेरैलाई असर गर्‍यो? |fish| Minamata ~ मिनामाता | Tokyo ~ टोकियो | Kyoto ~ क्योटो
A mercury thermometer breaks. What do you do? ~ पारोको थर्मोमिटर फुट्यो। के गर्ने? |warning| Don’t touch, open windows, tell an adult ~ नछुने, झ्याल खोल्ने, ठुलालाई भन्ने | Pick it up by hand ~ हातले टिप्ने | Vacuum it ~ भ्याकुमले तान्ने
Nessler’s reagent, made with mercury, tests for... ~ पारोबाट बन्ने नेस्लर अभिकर्मकले के जाँच्छ? || Ammonia ~ अमोनिया | Sugar ~ चिनी | Starch ~ स्टार्च
Mercury chlorides: which one is the dangerous poison? ~ पारोका क्लोराइडमध्ये कडा विष कुन हो? || HgCl₂ | Hg₂Cl₂ | Neither ~ कुनै होइन`}),
wk('Iron and steel ~ फलाम र स्टिल','In the blast furnace, CO takes the oxygen from the ore. ~ ब्लास्ट फर्नेसमा CO ले अयस्कबाट अक्सिजन लिन्छ।','hammer',{m:[
 pairs([['Haematite','हेमाटाइट',['Fe₂O₃','Fe₂O₃']],['Magnetite','म्याग्नेटाइट',['Fe₃O₄','Fe₃O₄']],['Siderite','सिडेराइट',['FeCO₃','FeCO₃']],['Iron pyrites','आइरन पाइराइट',['FeS₂','FeS₂']],['Green vitriol','हरियो तुथो',['FeSO₄·7H₂O','FeSO₄·7H₂O']],['Mohr’s salt','मोहर लवण',['FeSO₄·(NH₄)₂SO₄·6H₂O','FeSO₄·(NH₄)₂SO₄·6H₂O']]],e=>`What is the formula of ${e.toLowerCase().replace('mohr','Mohr')}?`,k=>`${k} को सूत्र कुन हो?`,'gem-stone'),
 pairs([['Cast iron','ढलौटे फलाम',['2.5 to 4.5%','2.5 देखि 4.5%']],['Steel','स्टिल',['0.1 to 1.5%','0.1 देखि 1.5%']],['Wrought iron','पिटुवा फलाम',['Less than 0.1%','0.1% भन्दा कम']]],e=>`How much carbon is in ${e.toLowerCase()}?`,k=>`${k} मा कति कार्बन हुन्छ?`,'hammer'),
 pairs([['Annealing','एनिलिङ',['Heat, then cool slowly','तताएर बिस्तारै चिस्याउने']],['Quenching','क्वेन्चिङ',['Heat, then dip in water','तताएर पानीमा डुबाउने']],['Tempering','टेम्परिङ',['Warm hard steel again a little','कडा स्टिल अलि फेरि तताउने']],['Nitriding','नाइट्राइडिङ',['Heat in ammonia gas','अमोनिया ग्यासमा तताउने']]],e=>`${e} means...`,k=>`${k} भनेको के हो?`,'fire')],s:`
What goes in at the top of the blast furnace? ~ ब्लास्ट फर्नेसमा माथिबाट के हालिन्छ? | Iron ore ~ फलामको अयस्क, Coke ~ कोक, Limestone ~ चुनढुङ्गा | This is called the charge. ~ यसलाई चार्ज भनिन्छ।
What stops iron from rusting? ~ फलामलाई खियाबाट के ले जोगाउँछ? | Paint ~ रङ, Oil ~ तेल, Zinc coat ~ जस्ताको लेप | It keeps water and air away. ~ यसले पानी र हावा छेक्छ।`,f:`
Rusting needs... ~ खिया लाग्न के चाहिन्छ? |droplet| Water and oxygen ~ पानी र अक्सिजन | Only light ~ प्रकाश मात्र | Only salt ~ नुन मात्र
Rust is mostly... ~ खिया मुख्यतः के हो? || Fe₂O₃·xH₂O | FeCl₃ | FeS
Stainless steel has iron with... ~ स्टेनलेस स्टिलमा फलामसँग के हुन्छ? |fork-and-knife| Chromium and nickel ~ क्रोमियम र निकेल | Gold ~ सुन | Lead ~ सिसा
Limestone in the furnace makes... with sand ~ फर्नेसमा चुनढुङ्गाले बालुवासँग के बनाउँछ? || Slag ~ धातुमल | Steel ~ स्टिल | Glass bottles ~ काँचका बोतल
Fe³⁺ with KSCN gives a colour of... ~ Fe³⁺ र KSCN ले कुन रङ दिन्छ? |red-circle| Blood red ~ रगतजस्तो रातो | Green ~ हरियो | White ~ सेतो`}),
wk('Silver ~ चाँदी','Silver is taken out with NaCN, then pushed out by zinc. ~ चाँदी NaCN ले घोलिन्छ, अनि जस्ताले निकालिन्छ।','2nd-place-medal',{m:[
 pairs([['Silver glance','सिल्भर ग्लान्स',['Ag₂S','Ag₂S']],['Horn silver','हर्न सिल्भर',['AgCl','AgCl']],['Lunar caustic','लुनार कस्टिक',['AgNO₃','AgNO₃']],['Ruby silver','रुबी सिल्भर',['3Ag₂S·Sb₂S₃','3Ag₂S·Sb₂S₃']]],e=>`What is the formula of ${e.toLowerCase()}?`,k=>`${k} को सूत्र कुन हो?`,'gem-stone'),
 pairs([['AgCl','AgCl',['White','सेतो']],['AgBr','AgBr',['Pale yellow','फिक्का पहेँलो']],['AgI','AgI',['Yellow','पहेँलो']],['Ag₂S','Ag₂S',['Black','कालो']],['Ag₂CrO₄','Ag₂CrO₄',['Brick red','इँटा रातो']]],e=>`What colour is solid ${e}?`,k=>`ठोस ${k} को रङ कस्तो हुन्छ?`,'artist-palette'),
 ()=>{const k=pick([24,22,18,12]);return c([`Gold of ${k} carat: how many parts in 24 are pure gold?`,`${k} क्यारेटको सुन: 24 भागमा कति भाग शुद्ध सुन?`],String(k),[String(k===24?20:k+2),String(k-5)],[`${k}/24`],'gem-stone')}],f:`
What makes silver turn black over time? ~ समयसँगै चाँदी कालो किन हुन्छ? |ring| H₂S in the air makes Ag₂S ~ हावाको H₂S ले Ag₂S बनाएर | Sunlight paints it ~ घामले रङ्गाएर | Water melts it ~ पानीले पगालेर
Which acid dissolves silver? ~ चाँदी घोल्ने अम्ल कुन हो? || HNO₃ | Dilute HCl ~ पातलो HCl | Vinegar ~ सिर्का
Why is AgNO₃ kept in a dark bottle? ~ AgNO₃ कालो बोतलमा किन राखिन्छ? || Light breaks it down ~ प्रकाशले टुक्र्याउँछ | It is shy ~ यो लजालु हुन्छ | It smells ~ गन्हाउँछ
Tollens’ reagent has the ion... ~ टोलेन्स अभिकर्मकमा कुन आयन हुन्छ? |mirror| [Ag(NH₃)₂]⁺ | Cu²⁺ | Fe³⁺
Silver is the best metal for... ~ चाँदी सबैभन्दा राम्रो के हो? |electric-plug| Carrying electricity ~ विद्युत् सुचालक | Floating ~ तैरिने | Burning ~ बल्ने
Which salt was used in photo film? ~ फोटो फिल्ममा कुन लवण प्रयोग हुन्थ्यो? |camera| AgBr | NaCl | CuSO₄
AgCl dissolves in... ~ AgCl केमा घुल्छ? || NH₄OH | HNO₃ | Cold water ~ चिसो पानी
Dangerous NaCN waste must be... ~ विषालु NaCN को फोहोर के गर्नुपर्छ? |warning| Made safe before it leaves ~ बाहिर पठाउनुअघि निर्विष पार्ने | Poured in a river ~ नदीमा खन्याउने | Fed to fish ~ माछालाई दिने`}),
wk('Haloalkanes ~ हेलोअल्केन','CₙH₂ₙ₊₁X. Alcohol + PCl₅ or HX makes them. ~ CₙH₂ₙ₊₁X। अल्कोहल + PCl₅ वा HX बाट बन्छ।','test-tube',{m:[
 pairs([['CH₃Cl','CH₃Cl',['Chloromethane','क्लोरोमिथेन']],['C₂H₅Br','C₂H₅Br',['Bromoethane','ब्रोमोइथेन']],['CH₃CHClCH₃','CH₃CHClCH₃',['2-chloropropane','2-क्लोरोप्रोपेन']],['CHCl₃','CHCl₃',['Trichloromethane','ट्राइक्लोरोमिथेन']],['CH₃CH₂CH₂I','CH₃CH₂CH₂I',['1-iodopropane','1-आयोडोप्रोपेन']],['(CH₃)₃CCl','(CH₃)₃CCl',['2-chloro-2-methylpropane','2-क्लोरो-2-मिथाइलप्रोपेन']]],e=>`What is the name of ${e}?`,k=>`${k} को नाम के हो?`,'input-latin-letters'),
 pairs([['aqueous KOH','जलीय KOH',['C₂H₅OH','C₂H₅OH']],['alcoholic KOH','अल्कोहलिक KOH',['C₂H₄','C₂H₄']],['alcoholic KCN','अल्कोहलिक KCN',['C₂H₅CN','C₂H₅CN']],['alcoholic NH₃','अल्कोहलिक NH₃',['C₂H₅NH₂','C₂H₅NH₂']],['alcoholic AgCN','अल्कोहलिक AgCN',['C₂H₅NC','C₂H₅NC']],['Mg in dry ether','सुक्खा इथरमा Mg',['C₂H₅MgBr','C₂H₅MgBr']],['Na in dry ether','सुक्खा इथरमा Na',['C₄H₁₀','C₄H₁₀']]],e=>`C₂H₅Br with ${e} gives...`,k=>`C₂H₅Br र ${k} बाट के बन्छ?`,'test-tube')],s:`
Which one is a primary haloalkane? ~ प्राथमिक हेलोअल्केन कुन हो? | CH₃CH₂Cl, CH₃CH₂CH₂Br, (CH₃)₂CHCH₂Cl | The carbon with X joins one carbon. ~ X भएको कार्बन एउटा कार्बनसँग जोडिएको छ।
Which one is a secondary haloalkane? ~ द्वितीयक हेलोअल्केन कुन हो? | CH₃CHClCH₃, CH₃CHBrCH₂CH₃ | The carbon with X joins two carbons. ~ X भएको कार्बन दुई कार्बनसँग जोडिएको छ।
Which one is a tertiary haloalkane? ~ तृतीयक हेलोअल्केन कुन हो? | (CH₃)₃CCl, (CH₃)₃CBr | The carbon with X joins three carbons. ~ X भएको कार्बन तीन कार्बनसँग जोडिएको छ।`,f:`
Which reacts fastest? ~ सबैभन्दा छिटो प्रतिक्रिया गर्ने कुन हो? || R–I | R–Br | R–Cl
Joining two haloalkanes with sodium is the... ~ सोडियमले दुई हेलोअल्केन जोड्ने प्रतिक्रिया कुन हो? || Wurtz reaction ~ वुर्ट्ज प्रतिक्रिया | Hell reaction ~ हेल प्रतिक्रिया | Haber process ~ हेबर विधि
Losing HX to make a double bond follows... ~ HX हटी दोहोरो बन्ध बन्दा कुन नियम लाग्छ? || Saytzeff’s rule ~ सेटजेफको नियम | Hund’s rule ~ हुन्डको नियम | Ohm’s law ~ ओमको नियम
Haloalkanes boil higher than alkanes because... ~ हेलोअल्केन अल्केनभन्दा बढी तापक्रममा उम्लन्छ, किन? || They are polar and heavier ~ ध्रुवीय र गह्रौँ भएर | They are lighter ~ हलुका भएर | They are blue ~ नीला भएर`}),
wk('Two ways to swap; chloroform ~ SN1, SN2 र क्लोरोफर्म','SN2: one step, for primary. SN1: two steps, for tertiary. ~ SN2: एक चरण, प्राथमिक। SN1: दुई चरण, तृतीयक।','counterclockwise-arrows-button',{s:`
Which one belongs to SN1? ~ SN1 सँग मिल्ने कुन हो? | Two steps ~ दुई चरण, A carbocation forms ~ कार्बोक्याटायन बन्छ, (CH₃)₃CBr | It starts when X leaves on its own. ~ पहिले X आफैँ छुट्टिन्छ।
Which one belongs to SN2? ~ SN2 सँग मिल्ने कुन हो? | One step ~ एक चरण, Attack from the back ~ पछाडिबाट आक्रमण, CH₃Br | The new group comes as X goes. ~ नयाँ समूह आउँदै गर्दा X जान्छ।`,m:[
 ()=>{const k=R(2,5);return n([`SN2: rate = k[RX][OH⁻]. Both are made ${k} times stronger. The rate grows how many times?`,`SN2: दर = k[RX][OH⁻]। दुवै ${k} गुणा बनाइयो। दर कति गुणा बढ्छ?`],k*k,[1,2,k],[`${k} × ${k} = ${k*k}`],'stopwatch')},
 ()=>{const k=R(2,5);return n([`SN1: rate = k[RX]. Only [OH⁻] is made ${k} times stronger. The rate is how many times the old one?`,`SN1: दर = k[RX]। [OH⁻] मात्र ${k} गुणा भयो। दर पहिलेको कति गुणा?`],1,[1,k-1,2],[['OH⁻ is not in the rate law.','दरको सूत्रमा OH⁻ छैन।']],'stopwatch')},
 pairs([['air and light','हावा र प्रकाश',['COCl₂','COCl₂']],['Zn and water','Zn र पानी',['CH₄','CH₄']],['HNO₃','HNO₃',['CCl₃NO₂','CCl₃NO₂']],['hot KOH','तातो KOH',['HCOOK','HCOOK']]],e=>`CHCl₃ with ${e} gives...`,k=>`CHCl₃ र ${k} बाट के बन्छ?`,'test-tube')],f:`
Why does chloroform come in dark bottles, full to the top? ~ क्लोरोफर्म कालो बोतलमा भरिभराउ किन राखिन्छ? |warning| Air and light make poison phosgene ~ हावा र प्रकाशले विषालु फस्जिन बनाउँछ | It freezes ~ जम्छ | It fades ~ रङ उड्छ
What is added to stored chloroform? ~ राखिएको क्लोरोफर्ममा के थपिन्छ? || A little ethanol ~ थोरै इथानोल | Sugar ~ चिनी | Sand ~ बालुवा
The smell test with CHCl₃, KOH and an amine is the... ~ CHCl₃, KOH र एमाइनको गन्ध परीक्षण कुन हो? |nose| Carbylamine test ~ कार्बिलएमाइन परीक्षण | Flame test ~ ज्वाला परीक्षण | Iodine test ~ आयोडिन परीक्षण
CHCl₃ is made in the lab from bleaching powder and... ~ प्रयोगशालामा ब्लिचिङ पाउडर र के बाट CHCl₃ बनाइन्छ? || Ethanol or acetone ~ इथानोल वा एसिटोन | Benzene ~ बेन्जिन | Glucose ~ ग्लुकोज
With methyl groups all round, SN2 is slow because... ~ वरिपरि मिथाइल समूह भए SN2 ढिलो किन हुन्छ? || The way in is blocked ~ बाटो छेकिन्छ | It is too cold ~ धेरै चिसो हुन्छ | X is glued ~ X टाँसिन्छ
Reimer–Tiemann turns phenol and CHCl₃ into... ~ रिमर–टिमन प्रतिक्रियाले फिनोल र CHCl₃ बाट के बनाउँछ? || Salicylaldehyde ~ सालिसिलएल्डिहाइड | Water ~ पानी | Aniline ~ एनिलिन`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Haloarenes ~ हेलोएरिन','Chlorine held to a benzene ring is hard to remove. ~ बेन्जिन घेरामा जोडिएको क्लोरिन सजिलै हट्दैन।','test-tube',{m:[
 pairs([['Cl₂ and FeCl₃','Cl₂ र FeCl₃',['Chlorobenzene','क्लोरोबेन्जिन']],['HNO₃ and H₂SO₄','HNO₃ र H₂SO₄',['Nitrobenzene','नाइट्रोबेन्जिन']],['CH₃Cl and AlCl₃','CH₃Cl र AlCl₃',['Toluene','टोलुइन']],['hot strong H₂SO₄','तातो सान्द्र H₂SO₄',['Benzenesulphonic acid','बेन्जिनसल्फोनिक अम्ल']],['CH₃COCl and AlCl₃','CH₃COCl र AlCl₃',['Acetophenone','एसिटोफिनोन']]],e=>`Benzene with ${e} gives...`,k=>`बेन्जिन र ${k} बाट के बन्छ?`,'test-tube'),
 pairs([['Sandmeyer','स्यान्डमेयर',['Diazonium salt with CuCl','डायजोनियम लवण र CuCl']],['Dow process','डाउ विधि',['Chlorobenzene to phenol','क्लोरोबेन्जिनबाट फिनोल']],['Fittig','फिटिग',['Two rings joined by Na','Na ले दुई घेरा जोड्ने']],['Wurtz–Fittig','वुर्ट्ज–फिटिग',['A ring and a chain joined by Na','Na ले घेरा र शृङ्खला जोड्ने']]],e=>`What is the ${e.replace(' process','')} ${/process/.test(e)?'process':'reaction'}?`,k=>`${k} के हो?`,'counterclockwise-arrows-button')],s:`
Which group sends the next one to ortho and para? ~ अर्को समूहलाई अर्थो र पारामा पठाउने कुन हो? | –Cl, –OH, –CH₃, –NH₂ | It gives electrons to the ring at those spots. ~ यसले ती ठाउँमा इलेक्ट्रोन बढाउँछ।
Which group sends the next one to meta? ~ अर्को समूहलाई मेटामा पठाउने कुन हो? | –NO₂, –COOH, –CHO, –SO₃H | It pulls electrons from the ring. ~ यसले घेराबाट इलेक्ट्रोन तान्छ।`,f:`
Why is chlorobenzene slow with NaOH? ~ क्लोरोबेन्जिनले NaOH सँग ढिलो प्रतिक्रिया किन गर्छ? || C–Cl is partly a double bond ~ C–Cl आंशिक दोहोरो बन्ध हो | It is a gas ~ यो ग्यास हो | It has no Cl ~ यसमा Cl छैन
DDT is made from chlorobenzene and... ~ DDT क्लोरोबेन्जिन र के बाट बन्छ? |mosquito| Chloral ~ क्लोरल | Ethanol ~ इथानोल | Glucose ~ ग्लुकोज
Why is DDT banned in many countries? ~ धेरै देशमा DDT किन रोकियो? |eagle| It builds up in food chains ~ खाद्य शृङ्खलामा जम्मा हुन्छ | It smells good ~ बास्ना आउँछ | It is too dear ~ महँगो छ
Chlorobenzene and water... ~ क्लोरोबेन्जिन र पानी... || Do not mix ~ मिसिँदैनन् | Mix fully ~ पूरै मिसिन्छन् | Explode ~ विस्फोट हुन्छन्
The formula of chlorobenzene is... ~ क्लोरोबेन्जिनको सूत्र कुन हो? || C₆H₅Cl | C₆H₁₁Cl | C₆H₆Cl₆`}),
wk('Alcohols ~ अल्कोहल','Primary → aldehyde → acid. Secondary → ketone. ~ प्राथमिक → एल्डिहाइड → अम्ल। द्वितीयक → किटोन।','sake',{m:[
 pairs([['CH₃OH','CH₃OH',['Methanol','मिथानोल']],['C₂H₅OH','C₂H₅OH',['Ethanol','इथानोल']],['CH₃CH(OH)CH₃','CH₃CH(OH)CH₃',['Propan-2-ol','प्रोपान-2-ओल']],['CH₂OHCH₂OH','CH₂OHCH₂OH',['Ethane-1,2-diol','इथेन-1,2-डायोल']],['CH₂OHCHOHCH₂OH','CH₂OHCHOHCH₂OH',['Glycerol','ग्लिसेरोल']]],e=>`What is the name of ${e}?`,k=>`${k} को नाम के हो?`,'input-latin-letters'),
 pairs([['Primary','प्राथमिक',['Red','रातो']],['Secondary','द्वितीयक',['Blue','नीलो']],['Tertiary','तृतीयक',['No colour','रङहीन']]],e=>`Victor Meyer’s test: what colour does a ${e.toLowerCase()} alcohol give?`,k=>`भिक्टर मेयर परीक्षणमा ${k} अल्कोहलले कुन रङ दिन्छ?`,'artist-palette'),
 pairs([['Na','Na',['H₂ gas','H₂ ग्यास']],['K₂Cr₂O₇ and acid, in excess','धेरै K₂Cr₂O₇ र अम्ल',['CH₃COOH','CH₃COOH']],['H₂SO₄ at 170 °C','170 °C मा H₂SO₄',['Ethene','इथिन']],['H₂SO₄ at 140 °C','140 °C मा H₂SO₄',['Diethyl ether','डाइइथाइल इथर']],['PCl₅','PCl₅',['C₂H₅Cl','C₂H₅Cl']],['CH₃COOH and acid','CH₃COOH र अम्ल',['An ester','एस्टर']]],e=>`Ethanol with ${e} gives...`,k=>`इथानोल र ${k} बाट के बन्छ?`,'test-tube')],s:`
Which one is a secondary alcohol? ~ द्वितीयक अल्कोहल कुन हो? | Propan-2-ol ~ प्रोपान-2-ओल, Butan-2-ol ~ ब्युटान-2-ओल | The carbon with OH joins two carbons. ~ OH भएको कार्बन दुई कार्बनसँग जोडिएको छ।
Which one is a primary alcohol? ~ प्राथमिक अल्कोहल कुन हो? | Ethanol ~ इथानोल, Butan-1-ol ~ ब्युटान-1-ओल | The carbon with OH joins one carbon. ~ OH भएको कार्बन एउटा कार्बनसँग जोडिएको छ।`,f:`
Which enzyme turns glucose into ethanol? ~ ग्लुकोजलाई इथानोल बनाउने इन्जाइम कुन हो? || Zymase ~ जाइमेज | Pepsin ~ पेप्सिन | Amylase ~ एमाइलेज
Why is methanol in drinks deadly? ~ पेयमा मिथानोल किन घातक छ? |warning| It can blind and kill ~ अन्धो पार्छ र ज्यान लिन्छ | It is sour ~ अमिलो छ | It is salty ~ नुनिलो छ
Why do alcohols boil higher than ethers? ~ अल्कोहल इथरभन्दा बढी तापक्रममा किन उम्लन्छ? || Hydrogen bonds ~ हाइड्रोजन बन्ध | More colour ~ बढी रङ | Less weight ~ कम तौल
Which test shows CH₃CH(OH)–? ~ CH₃CH(OH)– देखाउने परीक्षण कुन हो? || Iodoform test ~ आयोडोफर्म परीक्षण | Biuret test ~ बाइयुरेट परीक्षण | Flame test ~ ज्वाला परीक्षण
Glycerol with HNO₃ and H₂SO₄ gives... ~ ग्लिसेरोल, HNO₃ र H₂SO₄ बाट के बन्छ? |bomb| Nitroglycerine ~ नाइट्रोग्लिसेरिन | Soap ~ साबुन | Vinegar ~ सिर्का`}),
wk('Phenols and ethers ~ फिनोल र इथर','Phenol is a weak acid. An ether is R–O–R. ~ फिनोल कमजोर अम्ल हो। इथर R–O–R हो।','test-tube',{m:[
 pairs([['Br₂ water','Br₂ पानी',['White solid','सेतो अवक्षेप']],['FeCl₃','FeCl₃',['Violet colour','बैजनी रङ']],['Zn dust, hot','तातो Zn धुलो',['Benzene','बेन्जिन']],['NaOH','NaOH',['Sodium phenoxide','सोडियम फिनोक्साइड']]],e=>`Phenol with ${e} gives...`,k=>`फिनोल र ${k} बाट के बन्छ?`,'test-tube'),
 pairs([['CH₃OCH₃','CH₃OCH₃',['Methoxymethane','मिथोक्सिमिथेन']],['C₂H₅OC₂H₅','C₂H₅OC₂H₅',['Ethoxyethane','इथोक्सिइथेन']],['CH₃OC₂H₅','CH₃OC₂H₅',['Methoxyethane','मिथोक्सिइथेन']],['C₆H₅OCH₃','C₆H₅OCH₃',['Anisole','एनिसोल']]],e=>`What is the name of ${e}?`,k=>`${k} को नाम के हो?`,'input-latin-letters'),
 pairs([['R–ONa with R–X','R–ONa र R–X',['Williamson synthesis','विलियमसन संश्लेषण']],['Phenol with CO₂ and NaOH','फिनोल, CO₂ र NaOH',['Kolbe’s reaction','कोल्बे प्रतिक्रिया']],['Phenol with CHCl₃ and NaOH','फिनोल, CHCl₃ र NaOH',['Reimer–Tiemann reaction','रिमर–टिमन प्रतिक्रिया']]],e=>`${e}: what is it called?`,k=>`${k}: यो कुन प्रतिक्रिया हो?`,'counterclockwise-arrows-button')],s:`
Which one is true of phenol? ~ फिनोलबारे सत्य कुन हो? | It burns the skin ~ छाला पोल्छ, It turns blue litmus red ~ नीलो लिटमस रातो पार्छ, It has OH on a ring ~ घेरामा OH हुन्छ | Phenol was once called carbolic acid. ~ फिनोललाई कार्बोलिक अम्ल पनि भनिन्थ्यो।
Which one is true of ether? ~ इथरबारे सत्य कुन हो? | It once put patients to sleep ~ पहिले बेहोस पार्न चलाइन्थ्यो, It catches fire easily ~ सजिलै आगो समात्छ, It hardly mixes with water ~ पानीमा कम घुल्छ | Its vapour is heavy and burns fast. ~ यसको बाफ गह्रौँ र छिटो बल्ने हुन्छ।`,f:`
Which is the strongest acid? ~ सबैभन्दा कडा अम्ल कुन हो? || CH₃COOH | C₆H₅OH | C₂H₅OH
Why is phenol more acidic than ethanol? ~ फिनोल इथानोलभन्दा बढी अम्लीय किन हुन्छ? || The ring spreads the charge ~ घेराले चार्ज फैलाउँछ | It is pink ~ यो गुलाबी छ | It is heavier ~ गह्रौँ छ
Does phenol fizz with NaHCO₃? ~ के फिनोलले NaHCO₃ सँग फोका दिन्छ? || No ~ दिँदैन | Yes, CO₂ ~ दिन्छ, CO₂ | Yes, H₂ ~ दिन्छ, H₂
Old ether may explode because of... ~ पुरानो इथर के ले पड्कन सक्छ? |warning| Peroxides ~ पेरोक्साइड | Sugar ~ चिनी | Dust ~ धुलो
An ether and an alcohol with one formula are... isomers ~ उही सूत्रका इथर र अल्कोहल कस्ता समावयव हुन्? || Functional ~ कार्यमूलक | Chain ~ शृङ्खला | Mirror ~ ऐना`}),
wk('Aldehydes and ketones ~ एल्डिहाइड र किटोन','Both have C=O. Only aldehydes give the silver mirror. ~ दुवैमा C=O हुन्छ। रजत ऐना एल्डिहाइडले मात्र दिन्छ।','mirror',{m:[
 pairs([['HCHO','HCHO',['Methanal','मिथानल']],['CH₃CHO','CH₃CHO',['Ethanal','इथानल']],['CH₃COCH₃','CH₃COCH₃',['Propanone','प्रोपानोन']],['C₆H₅CHO','C₆H₅CHO',['Benzaldehyde','बेन्जएल्डिहाइड']],['C₂H₅COCH₃','C₂H₅COCH₃',['Butanone','ब्युटानोन']]],e=>`What is the name of ${e}?`,k=>`${k} को नाम के हो?`,'input-latin-letters'),
 pairs([['Zn–Hg and HCl','Zn–Hg र HCl',['Clemmensen reduction','क्लेमेन्सन रिडक्सन']],['N₂H₄ and KOH','N₂H₄ र KOH',['Wolff–Kishner reduction','वुल्फ–किस्नर रिडक्सन']],['H₂ with Pd on BaSO₄, from an acid chloride','एसिड क्लोराइड, H₂, Pd–BaSO₄',['Rosenmund reduction','रोजेनमन्ड रिडक्सन']]],e=>`${e}: which reaction?`,k=>`${k}: कुन प्रतिक्रिया?`,'counterclockwise-arrows-button'),
 pairs([['Tollens','टोलेन्स',['Silver mirror','चाँदीको ऐना']],['Fehling','फेलिङ',['Red Cu₂O','रातो Cu₂O']],['2,4-DNP','2,4-DNP',['Orange solid','सुन्तला रङको ठोस']],['Schiff','सिफ',['Pink colour','गुलाबी रङ']]],e=>`${e} test on ethanal: what do you see?`,k=>`इथानलमा ${k} परीक्षण: के देखिन्छ?`,'mirror')],s:`
Which one does the aldol reaction? ~ एल्डोल प्रतिक्रिया गर्ने कुन हो? | CH₃CHO, CH₃COCH₃, C₂H₅CHO | It has an α hydrogen. ~ यसमा α हाइड्रोजन छ।
Which one does the Cannizzaro reaction? ~ क्यानिजारो प्रतिक्रिया गर्ने कुन हो? | HCHO, C₆H₅CHO | It has no α hydrogen. ~ यसमा α हाइड्रोजन छैन।`,f:`
Formalin is methanal in... ~ फर्मालिन भनेको मिथानल केमा घोलिएको हो? || Water ~ पानी | Oil ~ तेल | Honey ~ मह
What is formalin used for? ~ फर्मालिन केका लागि प्रयोग हुन्छ? |microscope| Keeping dead specimens ~ मृत नमुना जोगाउन | Flavouring food ~ खानामा स्वाद दिन | Washing hands ~ हात धुन
Which gives the iodoform test? ~ आयोडोफर्म परीक्षण दिने कुन हो? || CH₃COCH₃ | HCHO | C₆H₅CHO
Which test shows any C=O group? ~ जुनसुकै C=O देखाउने परीक्षण कुन हो? || 2,4-DNP | Tollens ~ टोलेन्स | Litmus ~ लिटमस
Which reacts faster with HCN? ~ HCN सँग छिटो प्रतिक्रिया गर्ने कुन हो? || HCHO | CH₃CHO | CH₃COCH₃
Ethyne with water, HgSO₄ and acid gives... ~ इथाइन, पानी, HgSO₄ र अम्लबाट के बन्छ? || CH₃CHO | C₂H₅OH | HCHO
The smell of almonds comes from... ~ कागजी बदामको बास्ना के बाट आउँछ? |peanuts| Benzaldehyde ~ बेन्जएल्डिहाइड | Methanol ~ मिथानोल | Ammonia ~ अमोनिया`}),
wk('Carboxylic acids ~ कार्बोक्सिलिक अम्ल','–COOH fizzes with NaHCO₃. ~ –COOH ले NaHCO₃ सँग फोका दिन्छ।','lemon',{m:[
 pairs([['Ants','कमिला',['Methanoic acid','मिथानोइक अम्ल']],['Vinegar','सिर्का',['Ethanoic acid','इथानोइक अम्ल']],['Lemon','कागती',['Citric acid','साइट्रिक अम्ल']],['Curd','दही',['Lactic acid','ल्याक्टिक अम्ल']],['Tamarind','इमली',['Tartaric acid','टार्टारिक अम्ल']]],e=>`Which acid is in ${e.toLowerCase()}?`,k=>`${k} मा कुन अम्ल हुन्छ?`,'lemon'),
 pairs([['PCl₅','PCl₅',['CH₃COCl','CH₃COCl']],['NH₃, then heat','NH₃, अनि ताप',['CH₃CONH₂','CH₃CONH₂']],['C₂H₅OH and acid','C₂H₅OH र अम्ल',['CH₃COOC₂H₅','CH₃COOC₂H₅']],['P₂O₅','P₂O₅',['(CH₃CO)₂O','(CH₃CO)₂O']],['LiAlH₄','LiAlH₄',['C₂H₅OH','C₂H₅OH']],['NaHCO₃','NaHCO₃',['CH₃COONa and CO₂','CH₃COONa र CO₂']]],e=>`CH₃COOH with ${e} gives...`,k=>`CH₃COOH र ${k} बाट के बन्छ?`,'test-tube'),
 ()=>{const L=[['Cl₃CCOOH','Cl₃CCOOH'],['Cl₂CHCOOH','Cl₂CHCOOH'],['ClCH₂COOH','ClCH₂COOH'],['CH₃COOH','CH₃COOH']],i=shuf([0,1,2,3]).slice(0,3).sort();return c(['Which acid is strongest?','सबैभन्दा कडा अम्ल कुन हो?'],L[i[0]],[L[i[1]],L[i[2]]],[['More chlorine pulls more, so H⁺ leaves more easily.','क्लोरिन बढे H⁺ सजिलै निस्कन्छ।']],'lemon')}],s:`
Which one is an acid derivative? ~ अम्लको व्युत्पन्न कुन हो? | CH₃COCl, CH₃CONH₂, CH₃COOC₂H₅, (CH₃CO)₂O | Something took the place of OH. ~ OH को ठाउँमा अर्को समूह आएको छ।
Which one is a carboxylic acid? ~ कार्बोक्सिलिक अम्ल कुन हो? | HCOOH, CH₃COOH, C₆H₅COOH | It ends in –COOH. ~ यसको अन्त्यमा –COOH हुन्छ।`,f:`
Which acid gives the silver mirror? ~ रजत ऐना दिने अम्ल कुन हो? |mirror| HCOOH | CH₃COOH | C₆H₅COOH
Pure ethanoic acid that freezes in cold rooms is... ~ चिसोमा जम्ने शुद्ध इथानोइक अम्ललाई के भनिन्छ? |ice| Glacial acetic acid ~ ग्लेसियल एसिटिक अम्ल | Dry ice ~ सुक्खा बरफ | Formalin ~ फर्मालिन
Esters are known for their... ~ एस्टर केका लागि चिनिन्छ? |banana| Fruity smell ~ फलजस्तो बास्ना | Blue colour ~ नीलो रङ | Loud noise ~ चर्को आवाज
Breaking an ester with NaOH is... ~ NaOH ले एस्टर टुक्र्याउनुलाई के भनिन्छ? |soap| Saponification ~ साबुनीकरण | Fermentation ~ किण्वन | Rusting ~ खिया लाग्नु
Which is most reactive? ~ सबैभन्दा क्रियाशील कुन हो? || CH₃COCl | CH₃COOC₂H₅ | CH₃CONH₂
Br₂ and red P put Br on the α carbon. This is the... ~ Br₂ र रातो P ले α कार्बनमा Br राख्ने प्रतिक्रिया कुन हो? || HVZ reaction ~ HVZ प्रतिक्रिया | Wurtz reaction ~ वुर्ट्ज प्रतिक्रिया | Kolbe reaction ~ कोल्बे प्रतिक्रिया`}),
wk('Nitro compounds and amines ~ नाइट्रो यौगिक र एमाइन','Nitrobenzene + Sn/HCl → aniline. ~ नाइट्रोबेन्जिन + Sn/HCl → एनिलिन।','test-tube',{m:[
 pairs([['Sn and HCl','Sn र HCl',['Aniline','एनिलिन']],['Zn and NH₄Cl','Zn र NH₄Cl',['Phenylhydroxylamine','फिनाइलहाइड्रोक्सिलएमाइन']],['Zn and NaOH','Zn र NaOH',['Hydrazobenzene','हाइड्राजोबेन्जिन']]],e=>`Nitrobenzene with ${e} gives...`,k=>`नाइट्रोबेन्जिन र ${k} बाट के बन्छ?`,'test-tube'),
 pairs([['Br₂ water','Br₂ पानी',['White tribromo solid','सेतो ट्राइब्रोमो अवक्षेप']],['NaNO₂ and HCl at 0 °C','0 °C मा NaNO₂ र HCl',['Diazonium salt','डायजोनियम लवण']],['CHCl₃ and KOH','CHCl₃ र KOH',['A very bad smell','अति नराम्रो गन्ध']],['CH₃COCl','CH₃COCl',['Acetanilide','एसिटानिलाइड']]],e=>`Aniline with ${e} gives...`,k=>`एनिलिन र ${k} बाट के बन्छ?`,'test-tube')],s:`
Which one is a primary amine? ~ प्राथमिक एमाइन कुन हो? | CH₃NH₂, C₂H₅NH₂, C₆H₅NH₂ | N holds one carbon group. ~ N मा एउटा कार्बन समूह हुन्छ।
Which one is a secondary amine? ~ द्वितीयक एमाइन कुन हो? | (CH₃)₂NH, C₂H₅NHCH₃ | N holds two carbon groups. ~ N मा दुई कार्बन समूह हुन्छन्।
Which one is a tertiary amine? ~ तृतीयक एमाइन कुन हो? | (CH₃)₃N, (C₂H₅)₃N | N holds three carbon groups. ~ N मा तीन कार्बन समूह हुन्छन्।`,f:`
Which is the strongest base in water? ~ पानीमा सबैभन्दा कडा क्षार कुन हो? || (CH₃)₂NH | NH₃ | C₆H₅NH₂
Why is aniline a weak base? ~ एनिलिन कमजोर क्षार किन हो? || The ring shares its lone pair ~ घेराले एकल जोडी बाँड्छ | It has no N ~ यसमा N छैन | It is oily ~ तेलजस्तो छ
Which test tells primary, secondary and tertiary amines apart? ~ तीन थरी एमाइन छुट्याउने परीक्षण कुन हो? || Hinsberg test ~ हिन्सबर्ग परीक्षण | Fehling test ~ फेलिङ परीक्षण | Litmus test ~ लिटमस परीक्षण
Diazonium salt with phenol makes an... ~ डायजोनियम लवण र फिनोलबाट के बन्छ? |artist-palette| Orange dye ~ सुन्तला रङको डाई | Explosive ~ विस्फोटक | Acid rain ~ अम्लीय वर्षा
R–CONH₂ with Br₂ and KOH loses a carbon. This is... ~ R–CONH₂, Br₂ र KOH ले एउटा कार्बन घटाउने प्रतिक्रिया कुन हो? || Hofmann’s reaction ~ हफम्यान प्रतिक्रिया | Haber process ~ हेबर विधि | Dow process ~ डाउ विधि
–NO₂ on a ring sends the next group to... ~ घेरामा –NO₂ ले अर्को समूहलाई कहाँ पठाउँछ? || Meta ~ मेटा | Ortho ~ अर्थो | Para ~ पारा
Oil of mirbane is another name for... ~ मिरबेनको तेल केको अर्को नाम हो? || Nitrobenzene ~ नाइट्रोबेन्जिन | Aniline ~ एनिलिन | Phenol ~ फिनोल`}),
wk('Grignard reagent and changes ~ ग्रिगनार्ड अभिकर्मक र रूपान्तरण','RMgX adds a carbon chain. Keep it dry! ~ RMgX ले कार्बन शृङ्खला थप्छ। सुक्खा राख!','puzzle-piece',{m:[
 pairs([['HCHO','HCHO',['Primary alcohol','प्राथमिक अल्कोहल']],['CH₃CHO','CH₃CHO',['Secondary alcohol','द्वितीयक अल्कोहल']],['CH₃COCH₃','CH₃COCH₃',['Tertiary alcohol','तृतीयक अल्कोहल']],['CO₂','CO₂',['Carboxylic acid','कार्बोक्सिलिक अम्ल']],['H₂O','H₂O',['Alkane','अल्केन']]],e=>`RMgX with ${e}, then acid, gives...`,k=>`RMgX र ${k}, अनि अम्ल राख्दा के बन्छ?`,'puzzle-piece'),
 pairs([['ethanol to ethene','इथानोलबाट इथिन',['Hot strong H₂SO₄','तातो सान्द्र H₂SO₄']],['ethene to ethane','इथिनबाट इथेन',['H₂ and Ni','H₂ र Ni']],['ethanol to ethanoic acid','इथानोलबाट इथानोइक अम्ल',['Acid K₂Cr₂O₇','अम्लीय K₂Cr₂O₇']],['nitrobenzene to aniline','नाइट्रोबेन्जिनबाट एनिलिन',['Sn and HCl','Sn र HCl']],['bromoethane to ethanol','ब्रोमोइथेनबाट इथानोल',['Aqueous KOH','जलीय KOH']],['benzene to nitrobenzene','बेन्जिनबाट नाइट्रोबेन्जिन',['HNO₃ and H₂SO₄','HNO₃ र H₂SO₄']]],e=>`What turns ${e}?`,k=>`${k} बनाउन के चाहिन्छ?`,'counterclockwise-arrows-button')],s:`
Which one is an organometallic compound? ~ कार्बनिक धातु यौगिक कुन हो? | CH₃MgBr, C₂H₅Li, (C₂H₅)₂Zn, (C₂H₅)₄Pb | A carbon joins straight to a metal. ~ कार्बन सिधै धातुसँग जोडिएको छ।
Which one is NOT organometallic? ~ कार्बनिक धातु यौगिक नभएको कुन हो? | CH₃COONa, C₂H₅ONa, NaCl | No carbon joins straight to the metal. ~ कार्बन सिधै धातुसँग जोडिएको छैन।`,f:`
Grignard reagent is made in... ~ ग्रिगनार्ड अभिकर्मक केमा बनाइन्छ? || Dry ether ~ सुक्खा इथर | Water ~ पानी | Milk ~ दुध
Which metal is in a Grignard reagent? ~ ग्रिगनार्ड अभिकर्मकमा कुन धातु हुन्छ? || Mg | Na | Fe
In R–MgX, the carbon has a small... charge ~ R–MgX मा कार्बनमा कस्तो आंशिक चार्ज हुन्छ? || Negative ~ ऋणात्मक | Positive ~ धनात्मक | No ~ हुँदैन
Which one makes the chain one carbon longer? ~ शृङ्खला एक कार्बन लामो पार्ने कुन हो? |up-arrow| R–X with KCN ~ R–X र KCN | R–X with KOH ~ R–X र KOH | R–OH with Na ~ R–OH र Na
Which one makes the chain one carbon shorter? ~ शृङ्खला एक कार्बन छोटो पार्ने कुन हो? |down-arrow| RCOONa with soda lime ~ RCOONa र सोडालाइम | ROH with PCl₅ ~ ROH र PCl₅ | RCHO with H₂ ~ RCHO र H₂`}),
wk('Polymers, dyes, drugs, pesticides ~ पोलिमर, रङ, औषधि र विषादी','Small units join into a long chain. ~ साना एकाइ जोडिएर लामो शृङ्खला बन्छ।','pill',{m:[
 pairs([['Polythene','पोलिथिन',['Ethene','इथिन']],['PVC','PVC',['Chloroethene','क्लोरोइथिन']],['Teflon','टेफ्लन',['Tetrafluoroethene','टेट्राफ्लोरोइथिन']],['Polystyrene','पोलिस्टाइरिन',['Styrene','स्टाइरिन']],['Bakelite','बेकलाइट',['Phenol and methanal','फिनोल र मिथानल']],['Natural rubber','प्राकृतिक रबर',['Isoprene','आइसोप्रिन']]],e=>`What is ${e==='PVC'?e:e.toLowerCase()} made from?`,k=>`${k} के बाट बन्छ?`,'link'),
 pairs([['Paracetamol','पारासिटामोल',['Brings down fever','ज्वरो घटाउँछ']],['Penicillin','पेनिसिलिन',['Kills bacteria','जीवाणु मार्छ']],['Antacid','एन्टासिड',['Calms acid in the stomach','पेटको अम्ल घटाउँछ']],['Chloroquine','क्लोरोक्विन',['Fights malaria','मलेरियाविरुद्ध']],['Antiseptic','एन्टिसेप्टिक',['Cleans a cut','घाउ सफा राख्छ']]],e=>`What does ${e==='Antacid'||e==='Antiseptic'?'an '+e.toLowerCase():e.toLowerCase()} do?`,k=>`${k} ले के गर्छ?`,'pill'),
 pairs([['Insecticide','कीटनाशक',['Insects','कीरा']],['Herbicide','झारनाशक',['Weeds','झार']],['Fungicide','ढुसीनाशक',['Fungi','ढुसी']],['Rodenticide','मुसानाशक',['Rats','मुसा']]],e=>`A ${e.toLowerCase()}`.replace('A i','An i')+' is used against...',k=>`${k} केविरुद्ध प्रयोग हुन्छ?`,'mouse')],s:`
Which one is an addition polymer? ~ योगात्मक पोलिमर कुन हो? | Polythene ~ पोलिथिन, PVC, Teflon ~ टेफ्लन | Nothing is lost when units join. ~ एकाइ जोडिँदा केही निस्कँदैन।
Which one is a condensation polymer? ~ सङ्घनन पोलिमर कुन हो? | Nylon ~ नाइलन, Terylene ~ टेरिलिन, Bakelite ~ बेकलाइट | A small molecule such as water comes out. ~ पानीजस्तो सानो अणु निस्कन्छ।`,f:`
Heating rubber with sulphur is called... ~ रबरलाई सल्फरसँग तताउनुलाई के भनिन्छ? |wheel| Vulcanising ~ भल्कनाइजिङ | Galvanising ~ ग्याल्भनाइजिङ | Freezing ~ जमाउनु
Why must you finish a course of antibiotics? ~ एन्टिबायोटिक पूरा मात्रा किन खानुपर्छ? |pill| So strong germs do not survive ~ बलिया जीवाणु नबाँचून् भनेर | To taste better ~ स्वाद लिन | To sleep ~ निदाउन
Which plastic melts again and again? ~ पटक पटक पग्लने प्लास्टिक कुन हो? || Thermoplastic ~ थर्मोप्लास्टिक | Thermosetting ~ थर्मोसेटिङ | Bakelite ~ बेकलाइट`}),
wk('Cement, paper and pulp ~ सिमेन्ट र कागज','Limestone + clay, hot kiln, clinker, then gypsum. ~ चुनढुङ्गा + माटो, तातो भट्टी, क्लिङ्कर, अनि जिप्सम।','building-construction',{m:[
 ()=>{const L=[['Crush limestone and clay','चुनढुङ्गा र माटो पिँध्ने'],['Heat in a turning kiln','घुम्ने भट्टीमा तताउने'],['Cool the clinker','क्लिङ्कर चिस्याउने'],['Grind with gypsum','जिप्समसँग पिँध्ने'],['Pack in bags','बोरामा भर्ने']],i=shuf([0,1,2,3,4]).slice(0,3).sort();return c(['Making cement: which step comes first?','सिमेन्ट बनाउँदा पहिले कुन चरण आउँछ?'],L[i[0]],[L[i[1]],L[i[2]]],[[i.map(j=>L[j][0]).join(' → '),i.map(j=>L[j][1]).join(' → ')]],'factory')},
 ()=>{const L=[['Chip the wood','काठ टुक्र्याउने'],['Cook into pulp','पकाएर पल्प बनाउने'],['Bleach the pulp','पल्प ब्लिच गर्ने'],['Press into sheets','थिचेर पाना बनाउने'],['Dry the paper','कागज सुकाउने']],i=shuf([0,1,2,3,4]).slice(0,3).sort();return c(['Making paper: which step comes first?','कागज बनाउँदा पहिले कुन चरण आउँछ?'],L[i[0]],[L[i[1]],L[i[2]]],[[i.map(j=>L[j][0]).join(' → '),i.map(j=>L[j][1]).join(' → ')]],'page-facing-up')}],s:`
Which one is a raw material of cement? ~ सिमेन्टको कच्चा पदार्थ कुन हो? | Limestone ~ चुनढुङ्गा, Clay ~ माटो, Gypsum ~ जिप्सम | It is burnt or ground into cement. ~ यसलाई पोलेर वा पिँधेर सिमेन्ट बनाइन्छ।
Which one is a raw material of paper? ~ कागजको कच्चा पदार्थ कुन हो? | Bamboo ~ बाँस, Wood ~ काठ, Lokta bark ~ लोक्ताको बोक्रा, Old paper ~ पुरानो कागज | It has cellulose fibres. ~ यसमा सेल्युलोज रेसा हुन्छ।`,f:`
Why is gypsum added to cement? ~ सिमेन्टमा जिप्सम किन थपिन्छ? || To slow the setting ~ जम्ने गति ढिलो पार्न | To add smell ~ बास्ना दिन | To make it sweet ~ गुलियो पार्न
What is cement, sand and water called? ~ सिमेन्ट, बालुवा र पानीको मिश्रण के हो? |brick| Mortar ~ मसला | Glass ~ काँच | Pulp ~ पल्प
What is cement, sand, gravel and water called? ~ सिमेन्ट, बालुवा, गिट्टी र पानीको मिश्रण के हो? |building-construction| Concrete ~ कङ्क्रिट | Clinker ~ क्लिङ्कर | Slag ~ धातुमल
Common cement is called Portland because it looked like... ~ साधारण सिमेन्टलाई पोर्टल्यान्ड किन भनियो? || Stone from Portland in England ~ बेलायतको पोर्टल्यान्डको ढुङ्गाजस्तो भएर | A ship ~ जहाजजस्तो भएर | A king ~ राजाजस्तो भएर
New concrete is kept wet for days so that it... ~ नयाँ कङ्क्रिट केही दिन भिजाइन्छ, किन? |droplet| Gets strong ~ बलियो होस् भनेर | Turns green ~ हरियो होस् भनेर | Stays soft ~ नरम रहोस् भनेर
The hottest part of the kiln is about... ~ भट्टीको सबैभन्दा तातो भाग करिब कति हुन्छ? |fire| 1450 °C | 145 °C | 14 °C
Dust from a cement factory is a worry because it... ~ सिमेन्ट कारखानाको धुलो किन चिन्ताको कुरा हो? |factory| Harms the lungs ~ फोक्सो बिगार्छ | Smells sweet ~ बास्ना आउँछ | Feeds plants ~ बिरुवालाई मल हुन्छ
Which chemicals cook wood into kraft pulp? ~ क्राफ्ट पल्प बनाउन काठ के मा पकाइन्छ? || NaOH and Na₂S ~ NaOH र Na₂S | NaCl | HCl`}),
wk('Nuclear chemistry ~ न्युक्लियर रसायन','Fission splits a big nucleus. Fusion joins small ones. ~ फिसनले ठुलो न्युक्लियस फुटाउँछ। फ्युजनले साना जोड्छ।','radioactive',{m:[
 ()=>{const h=R(2,9),k=R(2,4),a=2**k*R(2,9);return n([`${a} g of a sample has a half-life of ${h} h. What is left after ${h*k} h?`,`${a} ग्राम नमुनाको अर्धआयु ${h} घण्टा छ। ${h*k} घण्टापछि कति बाँकी?`],a/2**k,[1,2,3],[`${a} ÷ 2${U(k)} = ${a/2**k}`],'radioactive',gr)},
 pairs([['Iodine-131','आयोडिन-131',['Thyroid','थाइरोइड']],['Cobalt-60','कोबाल्ट-60',['Cancer','क्यान्सरको उपचार']],['Carbon-14','कार्बन-14',['Age of old remains','पुराना अवशेषको उमेर']],['Uranium-235','युरेनियम-235',['Nuclear power','आणविक ऊर्जा']],['Phosphorus-32','फस्फोरस-32',['Tracing fertiliser in plants','बिरुवामा मलको बाटो']]],e=>`What is ${e.toLowerCase()} used for?`,k=>`${k} केका लागि प्रयोग हुन्छ?`,'radioactive'),
 ()=>{const [f,a]=pick([['²³⁸U → ²³⁴Th + ?',['Alpha','अल्फा']],['¹⁴C → ¹⁴N + ?',['Beta','बिटा']],['²²⁶Ra → ²²²Rn + ?',['Alpha','अल्फा']],['¹³¹I → ¹³¹Xe + ?',['Beta','बिटा']],['²¹⁰Po → ²⁰⁶Pb + ?',['Alpha','अल्फा']],['³²P → ³²S + ?',['Beta','बिटा']]]);const A=[['Alpha','अल्फा'],['Beta','बिटा'],['A whole proton','प्रोटोन']];return c([`${f} What comes out?`,`${f} के निस्कन्छ?`],a,A.filter(x=>x[0]!==a[0]),[['Alpha: mass falls by 4. Beta: mass stays.','अल्फा: भार 4 घट्छ। बिटा: भार उही।']],'radioactive')}],s:`
Which one is fission? ~ फिसन कुन हो? | A nuclear power plant ~ आणविक विद्युत् गृह, Uranium hit by a neutron ~ न्युट्रोनले हानेको युरेनियम | A big nucleus breaks. ~ ठुलो न्युक्लियस फुट्छ।
Which one is fusion? ~ फ्युजन कुन हो? | The Sun shining ~ सूर्य चम्कनु, Two deuterium nuclei joining ~ दुई ड्युटेरियम जोडिनु | Small nuclei join. ~ साना न्युक्लियस जोडिन्छन्।`,f:`
What slows the neutrons in a reactor? ~ रिएक्टरमा न्युट्रोनको गति के ले घटाउँछ? || Heavy water or graphite ~ भारी पानी वा ग्राफाइट | Oil ~ तेल | Sand ~ बालुवा
What soaks up extra neutrons? ~ बढी न्युट्रोन सोस्ने के हो? || Cadmium or boron rods ~ क्याड्मियम वा बोरोनका डन्डी | Copper wires ~ तामाका तार | Wooden rods ~ काठका डन्डी
The energy of the nucleus comes from... ~ न्युक्लियसको ऊर्जा के बाट आउँछ? || E = mc² | F = ma | V = IR
Which accident happened in Ukraine in 1986? ~ सन् 1986 मा युक्रेनमा कुन दुर्घटना भयो? |radioactive| Chernobyl ~ चेर्नोबिल | Fukushima ~ फुकुसिमा | Bhopal ~ भोपाल
Which way is best to stay safe near a source? ~ विकिरण स्रोतनजिक सुरक्षित रहने उपाय कुन हो? |warning| Less time, more distance, a shield ~ थोरै समय, धेरै दूरी, ढाल | Hold it longer ~ लामो समय समात्ने | Sleep beside it ~ छेउमा सुत्ने`})
];
}
