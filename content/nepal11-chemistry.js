/* NEPAL CLASS 11 CHEMISTRY, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of the government chemistry curriculum for Class 11. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(111,'chemistry'), {R,pick,shuf,num,how} = KIT;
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

COURSE[111].chemistry = [
/* ---- first term ---- */
wk('Laws of mixing ~ रासायनिक संयोगका नियम','Atoms are only rearranged, so mass stays the same. ~ परमाणु मिलाइ मात्र फेरिन्छ, त्यसैले पिण्ड उही रहन्छ।','balance-scale',{m:[
 ()=>{const a=R(2,30),b=R(2,30);return n([`${a} g of A joins ${b} g of B completely. What is the mass of the product?`,`${a} ग्राम A र ${b} ग्राम B पूरै मिले। उत्पादनको पिण्ड कति?`],a+b,[1,2,5],[`${a} + ${b} = ${a+b}`],'balance-scale',gr)},
 ()=>{const k=R(2,12);return n([`Water is hydrogen to oxygen 1 : 8 by mass. How much oxygen joins ${k} g of hydrogen?`,`पानीमा हाइड्रोजन र अक्सिजन पिण्डमा 1 : 8 हुन्छ। ${k} ग्राम हाइड्रोजनसँग कति अक्सिजन मिल्छ?`],8*k,[1,8,k],[`${k} × 8 = ${8*k}`],'droplet',gr)},
 ()=>{const a=R(10,40),b=R(1,a-5);return n([`${a} g of chalk is heated and leaves ${b} g of solid. How much gas went off?`,`${a} ग्राम चुनढुङ्गा तताउँदा ${b} ग्राम ठोस बाँकी रह्यो। कति ग्यास निस्कियो?`],a-b,[1,2,b],[`${a} − ${b} = ${a-b}`],'fire',gr)},
 what([['Law of conservation of mass','पिण्ड संरक्षणको नियम',['Mass does not change in a reaction','प्रतिक्रियामा पिण्ड फेरिँदैन']],['Law of constant proportions','स्थिर अनुपातको नियम',['A compound always has the same recipe','यौगिकको अनुपात सधैँ उही हुन्छ']],['Law of multiple proportions','गुणक अनुपातको नियम',['CO and CO₂ have oxygen 1 : 2','CO र CO₂ मा अक्सिजन 1 : 2 हुन्छ']],['Gay-Lussac’s law','गे लुसाकको नियम',['Gas volumes join in simple ratios','ग्यासका आयतन सरल अनुपातमा मिल्छन्']]])],f:`
Who gave the first modern atomic theory? ~ आधुनिक परमाणु सिद्धान्त पहिले कसले दिए? || Dalton ~ डाल्टन | Bohr ~ बोर | Mendel ~ मेन्डल
Which part of Dalton’s theory is now known to be wrong? ~ डाल्टनको सिद्धान्तको कुन कुरा अहिले गलत मानिन्छ? || Atoms cannot be split ~ परमाणु टुक्रिँदैन | Matter is made of atoms ~ पदार्थ परमाणुले बनेको छ | Atoms join in ratios ~ परमाणु अनुपातमा मिल्छन्
Equal volumes of gases at the same T and P have equal numbers of... ~ उही T र P मा बराबर आयतनका ग्यासमा के बराबर हुन्छ? |balloon| Molecules ~ अणु | Grams ~ ग्राम | Electrons ~ इलेक्ट्रोन
That rule about equal volumes was given by... ~ बराबर आयतनसम्बन्धी त्यो नियम कसले दिए? || Avogadro ~ एभोगाड्रो | Newton ~ न्युटन | Faraday ~ फाराडे`}),
wk('The mole ~ मोल','Moles = mass ÷ molar mass. 1 mole of gas at STP = 22.4 L. ~ मोल = पिण्ड ÷ मोलर पिण्ड। STP मा 1 मोल ग्यास = 22.4 लिटर।','abacus',{m:[
 ()=>{const [f,e,k,M]=pick(CO);return n([`What is the molar mass of ${f}?`,`${f} को मोलर पिण्ड कति?`],M,[1,2,4],[[`Add the atomic masses: ${M}.`,`परमाणु पिण्ड जोड: ${M}।`]],'balance-scale',unit('g/mol','ग्राम/मोल'))},
 ()=>{const [f,e,k,M]=pick(CO),t=R(2,9);return n([`How many moles are in ${t*M} g of ${e}? (${f} = ${M})`,`${t*M} ग्राम ${k}मा कति मोल छ? (${f} = ${M})`],t,[1,2,3],[`${t*M} ÷ ${M} = ${t}`],'abacus',mol)},
 ()=>{const [f,e,k,M]=pick(CO),t=R(2,6);return n([`What is the mass of ${t} mol of ${e}? (${f} = ${M})`,`${t} मोल ${k}को पिण्ड कति? (${f} = ${M})`],t*M,[M,2,1],[`${t} × ${M} = ${t*M}`],'balance-scale',gr)},
 ()=>{const t=R(1,10)/2+.5;return n([`What volume has ${t} mol of gas at STP?`,`STP मा ${t} मोल ग्यासको आयतन कति?`],+(t*22.4).toFixed(1),[11.2,22.4],[`${t} × 22.4 = ${f2(t*22.4,1)}`],'balloon',x=>L(f2(x,1)))},
 ()=>{const t=R(2,9);return c([`How many molecules are in ${t} mol?`,`${t} मोलमा कति अणु हुन्छन्?`],`${f2(t*6.022,3)} × 10²³`,[`${f2((t+1)*6.022,3)} × 10²³`,`6.022 × 10²³`],[`${t} × 6.022 × 10²³`],'infinity')}],f:`
Avogadro’s number is... ~ एभोगाड्रो संख्या कति हो? || 6.022 × 10²³ | 3 × 10⁸ | 9.8
One mole of any substance has the same number of... ~ जुनसुकै पदार्थको एक मोलमा के बराबर हुन्छ? || Particles ~ कण | Grams ~ ग्राम | Litres of solid ~ लिटर ठोस`}),
wk('Formulas and leftovers ~ सूत्र र सीमित अभिकारक','The one that runs out first stops the reaction. ~ पहिले सकिने अभिकारकले प्रतिक्रिया रोक्छ।','puzzle-piece',{m:[
 ()=>{const [f,p,k]=pick([['CH₂','C₂H₄',2],['CH₂','C₃H₆',3],['CH','C₂H₂',2],['CH','C₆H₆',6],['CH₂O','C₆H₁₂O₆',6],['HO','H₂O₂',2]]),M={'CH₂':14,'CH':13,'CH₂O':30,'HO':17}[f];return c([`Empirical formula ${f} (mass ${M}), molar mass ${M*k}. What is the molecular formula?`,`सरल सूत्र ${f} (पिण्ड ${M}), मोलर पिण्ड ${M*k}। आणविक सूत्र कुन हो?`],p,shuf(['C₂H₄','C₃H₆','C₂H₂','C₆H₆','C₆H₁₂O₆','H₂O₂'].filter(x=>x!==p)),[`${M*k} ÷ ${M} = ${k}`],'puzzle-piece')},
 ()=>{const [f,e,a,M]=pick([['H₂O','H',2,18],['CO₂','C',12,44],['CH₄','C',12,16],['CaCO₃','Ca',40,100],['NaOH','Na',23,40],['NH₃','N',14,17],['SO₂','S',32,64],['MgO','Mg',24,40]]);return n([`What percent of ${f} is ${e}, to the nearest whole number? (${a} of ${M})`,`${f} मा ${e} कति प्रतिशत छ? (${M} मा ${a}, पूर्णाङ्कमा)`],Math.round(a*100/M),[3,5,8],[`${a} ÷ ${M} × 100 ≈ ${Math.round(a*100/M)}`],null,pct)},
 ()=>{const a=R(2,9),b=R(1,9);const w=2*b,H=a;const lim=H<2*b?0:H>2*b?1:2;return lim===2?c([`2H₂ + O₂ → 2H₂O. You have ${H} mol H₂ and ${b} mol O₂. What is left over?`,`2H₂ + O₂ → 2H₂O। ${H} मोल H₂ र ${b} मोल O₂ छ। के बाँकी रहन्छ?`],['Nothing','केही रहँदैन'],['H₂','O₂'],[`${H} : ${b} = 2 : 1`],'collision'):c([`2H₂ + O₂ → 2H₂O. You have ${H} mol H₂ and ${b} mol O₂. Which runs out first?`,`2H₂ + O₂ → 2H₂O। ${H} मोल H₂ र ${b} मोल O₂ छ। कुन पहिले सकिन्छ?`],['H₂','O₂'][lim],[['O₂','H₂'][lim],['Both together','दुवै सँगै']],[[`${b} mol O₂ needs ${2*b} mol H₂.`,`${b} मोल O₂ लाई ${2*b} मोल H₂ चाहिन्छ।`]],'collision')},
 ()=>{const p=R(4,9)*10,t=R(1,9)*10;return n([`A reaction could give ${t} g but gives ${t*p/100} g. What is the percent yield?`,`प्रतिक्रियाले ${t} ग्राम दिन सक्थ्यो तर ${t*p/100} ग्राम दियो। प्रतिशत उत्पादन कति?`],p,[5,10,20],[`${t*p/100} ÷ ${t} × 100 = ${p}`],'test-tube',pct)}]}),
wk('Models of the atom ~ परमाणुका नमुना','Bohr: electrons sit in fixed energy rings and jump between them. ~ बोर: इलेक्ट्रोन निश्चित ऊर्जा घेरामा बस्छन् र उफ्रन्छन्।','atom-symbol',{f:`
Rutherford fired alpha particles at a thin sheet of... ~ रदरफोर्डले अल्फा कण केको पातामा हाने? || Gold ~ सुन | Wood ~ काठ | Glass ~ सिसा
Most alpha particles went straight through because... ~ धेरैजसो अल्फा कण सिधै किन गए? || Atoms are mostly empty ~ परमाणु प्रायः खाली हुन्छ | Gold is soft ~ सुन नरम छ | They were very big ~ ती धेरै ठुला थिए
In Bohr’s model, light is given out when an electron... ~ बोरको नमुनामा प्रकाश कहिले निस्कन्छ? |light-bulb| Falls to a lower level ~ इलेक्ट्रोन तल्लो तहमा झर्दा | Goes to a higher level ~ माथिल्लो तहमा जाँदा | Stands still ~ स्थिर रहँदा
Bohr’s model explains best the spectrum of... ~ बोरको नमुनाले कसको वर्णपट राम्ररी बुझाउँछ? || Hydrogen ~ हाइड्रोजन | Iron ~ फलाम | Gold ~ सुन
Lines of hydrogen that we can see belong to the... ~ हाइड्रोजनका देखिने रेखा कुन शृङ्खलाका हुन्? || Balmer series ~ बामर शृङ्खला | Lyman series ~ लाइमन शृङ्खला | Paschen series ~ पास्चेन शृङ्खला
The Lyman series ends at level... ~ लाइमन शृङ्खला कुन तहमा टुङ्गिन्छ? || n = 1 | n = 2 | n = 3
“You cannot know exactly both place and momentum.” Who said it? ~ “स्थान र संवेग दुवै ठ्याक्कै जान्न सकिँदैन।” कसको सिद्धान्त हो? || Heisenberg ~ हाइजेनबर्ग | Dalton ~ डाल्टन | Bohr ~ बोर
de Broglie said that moving particles also act like... ~ डी ब्रोग्लीअनुसार चलिरहेका कण अरू के जस्तो पनि हुन्छन्? |water-wave| Waves ~ तरङ्ग | Magnets ~ चुम्बक | Springs ~ स्प्रिङ
An orbital is a place where an electron is... ~ अर्बिटल भनेको इलेक्ट्रोन... || Most likely to be found ~ भेटिने सम्भावना बढी भएको ठाउँ | Never found ~ कहिल्यै नभेटिने ठाउँ | Always standing ~ सधैँ अडिने ठाउँ`,m:[
 ()=>{const k=R(1,5);return n([`How many electrons can shell n = ${k} hold at most?`,`सेल n = ${k} मा बढीमा कति इलेक्ट्रोन अट्छन्?`],2*k*k,[2,4,k],[`2n² = 2 × ${k}² = ${2*k*k}`],'atom-symbol')},
 ()=>{const k=R(1,4);const v=['−13.6','−3.4','−1.51','−0.85'];return c([`What is the energy of hydrogen’s level n = ${k}?`,`हाइड्रोजनको n = ${k} तहको ऊर्जा कति?`],`${v[k-1]} eV`,shuf(v.filter((_,i)=>i!==k-1)).map(x=>`${x} eV`),[`−13.6 ÷ ${k*k} = ${v[k-1]}`],'atom-symbol')},
 ()=>{const k=R(2,6);return n([`Bohr’s first radius is 0.53 Å. How many times bigger is ring ${k}?`,`बोरको पहिलो अर्धव्यास 0.53 Å छ। ${k} औँ घेरा कति गुणा ठुलो हुन्छ?`],k*k,[1,k,2],[`n² = ${k}² = ${k*k}`],'ringed-planet')}]}),
wk('Quantum numbers and filling ~ क्वान्टम संख्या र इलेक्ट्रोन विन्यास','n size, l shape, m direction, s spin. Fill the lowest energy first. ~ n आकार, l रूप, m दिशा, s घुमाइ। कम ऊर्जाको पहिले भर।','spiral-calendar',{m:[
 ()=>{const [s,e,k,z]=pick(EL.slice(2,19)),w=[z+1,z-1].map(sub);return c([`What is the electron arrangement of ${e} (Z = ${z})?`,`${k} (Z = ${z}) को इलेक्ट्रोन विन्यास कुन हो?`],sub(z),w,[`Z = ${z}: ${sub(z)}`],'atom-symbol')},
 ()=>{const l=R(0,3);return n([`How many orbitals has a sub-shell with l = ${l}?`,`l = ${l} भएको सबसेलमा कति अर्बिटल हुन्छन्?`],2*l+1,[1,2,3],[`2l + 1 = ${2*l+1}`],'atom-symbol')},
 ()=>{const l=R(0,3),s='spdf'[l];return n([`How many electrons fit in a ${s} sub-shell?`,`${s} सबसेलमा कति इलेक्ट्रोन अट्छन्?`],4*l+2,[2,4,1],[`2 × ${2*l+1} = ${4*l+2}`],'atom-symbol')},
 ()=>{const [o,a,b]=pick([['4s','3d','4p'],['3s','3p','3d'],['2p','3s','3p'],['5s','4d','5p'],['3p','4s','3d'],['3d','4p','5s']]);return c([`Which fills first: ${o}, ${a} or ${b}?`,`${o}, ${a}, ${b} मा पहिले कुन भरिन्छ?`],o,[a,b],[['The smaller n + l fills first.','n + l सानो भएको पहिले भरिन्छ।']],'spiral-calendar')}],f:`
Which quantum number gives the shape of an orbital? ~ अर्बिटलको आकार कुन क्वान्टम संख्याले दिन्छ? || l | n | s
Which quantum number gives the size and energy? ~ आकार र ऊर्जा कुन क्वान्टम संख्याले दिन्छ? || n | m | s
What shape is an s orbital? ~ s अर्बिटल कस्तो आकारको हुन्छ? || Ball ~ गोलो | Dumb-bell ~ डम्बेल | Cube ~ घन
What shape is a p orbital? ~ p अर्बिटल कस्तो आकारको हुन्छ? || Dumb-bell ~ डम्बेल | Ball ~ गोलो | Ring ~ औँठी
“No two electrons have the same four quantum numbers.” This is... ~ “दुई इलेक्ट्रोनका चारै क्वान्टम संख्या उही हुँदैनन्।” यो कुन नियम हो? || Pauli’s principle ~ पाउलीको सिद्धान्त | Hund’s rule ~ हुन्डको नियम | Aufbau rule ~ आउफबाउ नियम
“Fill each p orbital singly first.” This is... ~ “हरेक p अर्बिटलमा पहिले एक एक राख।” यो कुन नियम हो? || Hund’s rule ~ हुन्डको नियम | Pauli’s principle ~ पाउलीको सिद्धान्त | Boyle’s law ~ बोयलको नियम
Why is copper 3d¹⁰ 4s¹? ~ तामाको विन्यास 3d¹⁰ 4s¹ किन हुन्छ? || A full d shell is steadier ~ भरिएको d स्थिर हुन्छ | Copper is red ~ तामा रातो हुन्छ | It lost a proton ~ प्रोटोन हरायो`}),
wk('Trends in the periodic table ~ पर्यायिक गुण','Across: atoms shrink and hold electrons tighter. Down: atoms grow. ~ दायाँ जाँदा परमाणु सानो हुन्छ र इलेक्ट्रोन कसेर समाउँछ। तल जाँदा ठुलो।','spiral-calendar',{m:[
 ()=>{const L0=pick([[['Na','Mg','Al','Si','P','S','Cl'],0],[['Li','Be','B','C','N','O','F'],0],[['Rb','K','Na','Li'],0]])[0],i=R(0,L0.length-3),p=[L0[i],L0[i+1],L0[i+2]];return R(0,1)?c([`Which atom is the largest: ${shuf(p).join(', ')}?`,`सबैभन्दा ठुलो परमाणु कुन हो: ${p.slice().sort().join(', ')}?`],p[0],[p[1],p[2]],[['Atoms shrink to the right and grow down a group.','दायाँ सानो, तल ठुलो हुँदै जान्छ।']],'atom-symbol'):c([`Which atom is the smallest: ${p.slice().sort().join(', ')}?`,`सबैभन्दा सानो परमाणु कुन हो: ${p.slice().sort().join(', ')}?`],p[2],[p[0],p[1]],[['Atoms shrink to the right and grow down a group.','दायाँ सानो, तल ठुलो हुँदै जान्छ।']],'atom-symbol')},
 pairs([['Group 1','समूह 1',['Alkali metals','क्षारीय धातु']],['Group 2','समूह 2',['Alkaline earth metals','क्षारीय पार्थिव धातु']],['Group 17','समूह 17',['Halogens','हेलोजन']],['Group 18','समूह 18',['Noble gases','निष्क्रिय ग्यास']],['Groups 3 to 12','समूह 3 देखि 12',['Transition metals','संक्रमण धातु']]],e=>`What are the elements of ${e.toLowerCase()} called?`,k=>`${k} का तत्त्वलाई के भन्छन्?`)],f:`
Moseley arranged elements by their... ~ मोस्लेले तत्त्वलाई केअनुसार मिलाए? || Atomic number ~ परमाणु संख्या | Atomic mass ~ परमाणु पिण्ड | Colour ~ रङ
Which element pulls shared electrons hardest? ~ साझा इलेक्ट्रोन सबैभन्दा जोडले तान्ने तत्त्व कुन हो? || Fluorine ~ फ्लोरिन | Sodium ~ सोडियम | Helium ~ हिलियम
Ionisation energy is needed to... ~ आयनीकरण ऊर्जा केका लागि चाहिन्छ? || Remove an electron ~ इलेक्ट्रोन हटाउन | Add a proton ~ प्रोटोन थप्न | Melt a metal ~ धातु पगाल्न
Energy given out when an atom gains an electron is... ~ परमाणुले इलेक्ट्रोन पाउँदा निस्कने ऊर्जालाई के भन्छन्? || Electron affinity ~ इलेक्ट्रोन बन्धुता | Ionisation energy ~ आयनीकरण ऊर्जा | Latent heat ~ गुप्त ताप
Going down group 1, ionisation energy... ~ समूह 1 मा तल जाँदा आयनीकरण ऊर्जा... || Falls ~ घट्छ | Rises ~ बढ्छ | Stays equal ~ बराबर रहन्छ
Compared with Na, the ion Na⁺ is... ~ Na को तुलनामा Na⁺ आयन कस्तो हुन्छ? || Smaller ~ सानो | Bigger ~ ठुलो | The same ~ उत्रै
Compared with Cl, the ion Cl⁻ is... ~ Cl को तुलनामा Cl⁻ आयन कस्तो हुन्छ? || Bigger ~ ठुलो | Smaller ~ सानो | The same ~ उत्रै
Why does nitrogen have higher ionisation energy than oxygen? ~ अक्सिजनभन्दा नाइट्रोजनको आयनीकरण ऊर्जा किन बढी छ? || Its p shell is half full ~ यसको p आधा भरिएको छ | It is heavier ~ गह्रौँ छ | It is a metal ~ धातु हो`}),
wk('Bonds ~ रासायनिक बन्ध','Metal gives to non-metal: ionic. Non-metals share: covalent. ~ धातुले अधातुलाई दिन्छ: आयनिक। अधातुले बाँड्छन्: सहसंयोजक।','link',{s:`
Which one has ionic bonds? ~ आयनिक बन्ध भएको कुन हो? | NaCl, MgO, CaCl₂, KBr | A metal gives electrons to a non-metal. ~ धातुले अधातुलाई इलेक्ट्रोन दिन्छ।
Which one has only covalent bonds? ~ सहसंयोजक बन्ध मात्र भएको कुन हो? | CH₄, CO₂, Cl₂, HCl | The atoms share electrons. ~ परमाणुले इलेक्ट्रोन बाँड्छन्।
Which one has a coordinate bond? ~ कोअर्डिनेट बन्ध भएको कुन हो? | NH₄⁺, H₃O⁺, O₃ | One atom gives both shared electrons. ~ दुवै इलेक्ट्रोन एउटै परमाणुले दिन्छ।`,f:`
Hydrogen bonds form when H is joined to... ~ H कोसँग जोडिँदा हाइड्रोजन बन्ध बन्छ? || F, O or N ~ F, O वा N | C only ~ C मात्र | Na or K ~ Na वा K
Why does water boil at a higher temperature than H₂S? ~ H₂S भन्दा पानी किन बढी तापक्रममा उम्लन्छ? |droplet| Hydrogen bonds ~ हाइड्रोजन बन्ध | It is heavier ~ गह्रौँ छ | It is blue ~ निलो छ
Why does ice float? ~ बरफ किन तैरिन्छ? |ice| Hydrogen bonds hold it open ~ हाइड्रोजन बन्धले खुला राख्छ | It has air in it ~ हावा भरिएको हुन्छ | It is heavier ~ गह्रौँ हुन्छ
Metals carry electricity because of their... ~ धातुले विद्युत् किन बोक्छ? |electric-plug| Free electrons ~ स्वतन्त्र इलेक्ट्रोन | Fixed ions ~ स्थिर आयन | Colour ~ रङ
How many bonds does N₂ have between its atoms? ~ N₂ का परमाणुबीच कति बन्ध हुन्छन्? || 3 | 1 | 2
How many bonds does O₂ have between its atoms? ~ O₂ का परमाणुबीच कति बन्ध हुन्छन्? || 2 | 1 | 3
A head-on overlap of orbitals makes a... ~ अर्बिटल सिधा खप्टिँदा कुन बन्ध बन्छ? || Sigma bond ~ सिग्मा बन्ध | Pi bond ~ पाई बन्ध | Ionic bond ~ आयनिक बन्ध
A double bond is made of... ~ दोहोरो बन्धमा के हुन्छ? || One sigma, one pi ~ एक सिग्मा, एक पाई | Two sigma ~ दुई सिग्मा | Two pi ~ दुई पाई
Benzene has one shape between two drawings. This is... ~ बेन्जिनको साँचो रूप दुई चित्रको बीचको हुन्छ। यो के हो? || Resonance ~ रेजोनेन्स | Fusion ~ संलयन | Rusting ~ खिया
Molecules of gases like argon are held weakly by... ~ आर्गनजस्ता ग्यासका कण केले कमजोर गरी जोडिन्छन्? || Van der Waals forces ~ भ्यान डर वाल्स बल | Ionic bonds ~ आयनिक बन्ध | Metal bonds ~ धातु बन्ध`}),
wk('Shapes of molecules ~ अणुका आकार','Count the pairs around the middle atom. Lone pairs push more. ~ बीचको परमाणु वरिपरिका जोडी गन। एकल जोडीले बढी धकेल्छ।','puzzle-piece',{m:[
 pairs([['CH₄','CH₄',['Tetrahedral','चतुष्फलकीय']],['CO₂','CO₂',['Straight line','सिधा रेखा']],['BF₃','BF₃',['Flat triangle','समतल त्रिभुज']],['NH₃','NH₃',['Pyramid','पिरामिड']],['H₂O','H₂O',['Bent','बाङ्गो']],['SF₆','SF₆',['Octahedral','अष्टफलकीय']]],e=>`What shape is ${e}?`,k=>`${k} को आकार कस्तो हुन्छ?`,'puzzle-piece'),
 pairs([['CH₄','CH₄',['109.5°','109.5°']],['CO₂','CO₂',['180°','180°']],['BF₃','BF₃',['120°','120°']],['NH₃','NH₃',['107°','107°']],['H₂O','H₂O',['104.5°','104.5°']],['SF₆','SF₆',['90°','90°']]],e=>`What is the bond angle in ${e}?`,k=>`${k} मा बन्ध कोण कति हुन्छ?`,'triangular-ruler'),
 pairs([['CH₄','CH₄',['sp³','sp³']],['C₂H₄','C₂H₄',['sp²','sp²']],['C₂H₂','C₂H₂',['sp','sp']]],e=>`What is the hybridisation of carbon in ${e}?`,k=>`${k} मा कार्बनको हाइब्रिडाइजेसन कुन हो?`,'atom-symbol'),
 pairs([['H₂O','H₂O',['2','2']],['NH₃','NH₃',['1','1']],['CH₄','CH₄',['0','0']],['HCl','HCl',['3','3']]],e=>`How many lone pairs are on the middle or larger atom of ${e}?`,k=>`${k} को मुख्य परमाणुमा कति एकल जोडी छन्?`)],f:`
Why is the angle in water smaller than in methane? ~ मिथेनभन्दा पानीको बन्ध कोण किन सानो हुन्छ? |droplet| Lone pairs push the bonds ~ एकल जोडीले बन्ध धकेल्छ | Oxygen is blue ~ अक्सिजन निलो छ | Water is wet ~ पानी भिजेको हुन्छ
Which molecule is NOT polar? ~ ध्रुवीय नभएको अणु कुन हो? || CO₂ | H₂O | HCl
VSEPR theory says electron pairs... ~ VSEPR सिद्धान्तअनुसार इलेक्ट्रोनका जोडी... || Stay as far apart as they can ~ सकेसम्म टाढा बस्छन् | Come together ~ नजिक आउँछन् | Disappear ~ बिलाउँछन्`}),
wk('Oxidation and reduction ~ अक्सिडेसन र रिडक्सन','Oxidation is loss of electrons. Reduction is gain. ~ इलेक्ट्रोन गुमाउनु अक्सिडेसन, पाउनु रिडक्सन।','collision',{m:[
 pairs([['Mn in KMnO₄','KMnO₄ मा Mn',['+7','+7']],['S in H₂SO₄','H₂SO₄ मा S',['+6','+6']],['N in HNO₃','HNO₃ मा N',['+5','+5']],['C in CO₂','CO₂ मा C',['+4','+4']],['N in NH₃','NH₃ मा N',['−3','−3']],['O in H₂O₂','H₂O₂ मा O',['−1','−1']],['Cl in HClO','HClO मा Cl',['+1','+1']],['C in CO','CO मा C',['+2','+2']],['O₂','O₂ मा O',['0','0']]],e=>`What is the oxidation number of ${e}?`,k=>`${k} को अक्सिडेसन संख्या कति?`),
 ()=>{const [f,e,k,v]=pick([['Zn','Zn²⁺',2],['Fe²⁺','Fe³⁺',1],['Al','Al³⁺',3],['Na','Na⁺',1],['Mg','Mg²⁺',2]].map(x=>[x[0],x[1],0,x[2]]));return c([`${f} → ${e}. What happened?`,`${f} → ${e}। के भयो?`],[`Lost ${v} electron${v>1?'s':''}`,`${v} इलेक्ट्रोन गुमायो`],[[`Gained ${v} electron${v>1?'s':''}`,`${v} इलेक्ट्रोन पायो`],[`Lost ${v} proton${v>1?'s':''}`,`${v} प्रोटोन गुमायो`]],[['More positive means electrons were lost.','धनात्मक बढ्यो भने इलेक्ट्रोन गुमेको हो।']],'atom-symbol')}],s:`
Which one is an oxidation? ~ अक्सिडेसन कुन हो? | Iron rusting ~ फलाममा खिया लाग्नु, Fuel burning ~ इन्धन बल्नु, Zn → Zn²⁺ | Electrons are lost. ~ इलेक्ट्रोन गुम्छ।
Which one is a reduction? ~ रिडक्सन कुन हो? | Cu²⁺ → Cu, Iron ore to iron ~ फलामको धाउबाट फलाम, Cl₂ → 2Cl⁻ | Electrons are gained. ~ इलेक्ट्रोन पाइन्छ।`,f:`
An oxidising agent itself gets... ~ अक्सिडाइजिङ एजेन्ट आफैँ के हुन्छ? || Reduced ~ रिडक्सन हुन्छ | Oxidised ~ अक्सिडेसन हुन्छ | Melted ~ पग्लन्छ
In Zn + CuSO₄ → ZnSO₄ + Cu, the reducing agent is... ~ Zn + CuSO₄ → ZnSO₄ + Cu मा रिड्युसिङ एजेन्ट कुन हो? || Zn | CuSO₄ | Cu
In a balanced redox equation, electrons lost equal electrons... ~ सन्तुलित रेडक्स समीकरणमा गुमेका इलेक्ट्रोन केसँग बराबर हुन्छन्? || Gained ~ पाएका | Left over ~ बाँकी रहेका | Zero ~ शून्य`}),
wk('Electrolysis ~ विद्युत् विश्लेषण','m = Z × I × t. 1 faraday = 96,500 C. ~ m = Z × I × t। 1 फाराडे = 96,500 C।','battery',{m:[
 ()=>{const i=R(1,9),t=R(2,20)*10;return n([`${i} A runs for ${t} s. How many coulombs is that?`,`${i} एम्पियर ${t} सेकेन्ड बग्यो। कति कुलम्ब?`],i*t,[10,t,i],[`${i} × ${t} = ${i*t}`],'battery',unit('C','कुलम्ब'))},
 ()=>{const [f,k,M]=pick([['Ag⁺',1,108],['Cu²⁺',2,64],['Al³⁺',3,27],['Na⁺',1,23],['Mg²⁺',2,24]]),F=k*R(1,3);return n([`${F} faraday of charge is passed through ${f} (atomic mass ${M}). What mass of metal forms?`,`${f} (परमाणु पिण्ड ${M}) मा ${F} फाराडे चार्ज पठाइयो। कति धातु बन्छ?`],M*F/k,[1,2,M/2|0],[`${F} ÷ ${k} × ${M} = ${M*F/k}`],'coin',gr)},
 ()=>{const m0=R(2,20),k=R(2,5);return n([`A current leaves ${m0} g of silver. What does ${k} times the charge leave?`,`विद्युत् धाराले ${m0} ग्राम चाँदी जम्मा गर्छ। चार्ज ${k} गुणा भए कति जम्मा हुन्छ?`],m0*k,[1,m0,2],[`${m0} × ${k} = ${m0*k}`],'2nd-place-medal',gr)}],f:`
Which ions go to the cathode? ~ क्याथोडमा कुन आयन जान्छन्? |battery| Positive ions ~ धनात्मक आयन | Negative ions ~ ऋणात्मक आयन | Neutral atoms ~ उदासीन परमाणु
What happens at the anode? ~ एनोडमा के हुन्छ? |battery| Oxidation ~ अक्सिडेसन | Reduction ~ रिडक्सन | Freezing ~ जम्ने काम
Splitting water by electricity gives hydrogen and... ~ विद्युत्ले पानी टुक्र्याउँदा हाइड्रोजनसँगै के आउँछ? |droplet| Oxygen ~ अक्सिजन | Nitrogen ~ नाइट्रोजन | Chlorine ~ क्लोरिन
The volumes of hydrogen and oxygen from water are... ~ पानीबाट आउने हाइड्रोजन र अक्सिजनको आयतन अनुपात कति हुन्छ? |droplet| 2 : 1 | 1 : 2 | 1 : 1
Coating a spoon with silver by electricity is... ~ विद्युत्ले चम्चामा चाँदीको जलप लगाउनुलाई के भन्छन्? |spoon| Electroplating ~ इलेक्ट्रोप्लेटिङ | Rusting ~ खिया लाग्नु | Boiling ~ उमाल्नु
1 faraday is the charge on one mole of... ~ 1 फाराडे भनेको एक मोल केको चार्ज हो? || Electrons ~ इलेक्ट्रोन | Neutrons ~ न्युट्रोन | Water ~ पानी
Which liquid carries electricity? ~ कुन तरलले विद्युत् बोक्छ? || Salt water ~ नुनपानी | Pure sugar water ~ चिनीपानी | Kerosene ~ मट्टितेल`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Gas laws ~ ग्यासका नियम','P₁V₁/T₁ = P₂V₂/T₂, with T in kelvin. ~ P₁V₁/T₁ = P₂V₂/T₂, T केल्भिनमा।','balloon',{m:[
 ()=>{const v=R(2,12),k=R(2,4),p=R(1,6);return n([`${v*k} L of gas at ${p} atm is squeezed to ${v} L, same temperature. What is the pressure?`,`${p} ATM को ${v*k} लिटर ग्यास उही तापक्रममा ${v} लिटर बनाइयो। चाप कति?`],p*k,[1,2,k],[`${p} × ${v*k} ÷ ${v} = ${p*k}`],'balloon',atm)},
 ()=>{const v=R(2,12),k=R(2,3);return n([`${v} L of gas at 27 °C is warmed to ${300*k-273} °C, same pressure. What is its volume?`,`27 °C को ${v} लिटर ग्यास उही चापमा ${300*k-273} °C सम्म तताइयो। आयतन कति?`],v*k,[1,2,v],[`300 K → ${300*k} K`,`${v} × ${k} = ${v*k}`],'balloon',L)},
 ()=>{const v=R(1,9),p=R(1,4),a=R(2,3),b=R(2,3);return n([`${v*a} L at ${p} atm and 300 K goes to ${p*a} atm and ${300*b} K. What is the volume?`,`${p} ATM, 300 K को ${v*a} लिटर ग्यास ${p*a} ATM, ${300*b} K मा पुग्यो। आयतन कति?`],v*b,[1,2,v],[`${v*a} × ${p}/${p*a} × ${300*b}/300 = ${v*b}`],'balloon',L)},
 ()=>{const t=R(1,8);return n([`PV = nRT, R = 0.082. What is PV for ${t} mol at 500 K, in L atm?`,`PV = nRT, R = 0.082। 500 K मा ${t} मोलका लागि PV कति?`],41*t,[41,1,t],[`${t} × 0.082 × 500 = ${41*t}`],'balloon')}],f:`
In Boyle’s law, P and V are... ~ बोयलको नियममा P र V को सम्बन्ध कस्तो हुन्छ? || One up, the other down ~ एउटा बढ्दा अर्को घट्छ | Both up together ~ दुवै सँगै बढ्छन् | Not linked ~ सम्बन्ध छैन
The graph of V against T in kelvin is a... ~ V र T (केल्भिन) को ग्राफ कस्तो हुन्छ? |chart-increasing| Straight line from 0 ~ 0 बाट सिधा रेखा | Circle ~ वृत्त | Curve going down ~ तल झर्ने वक्र
STP means... ~ STP भनेको के हो? || 0 °C and 1 atm ~ 0 °C र 1 ATM | 100 °C and 1 atm ~ 100 °C र 1 ATM | 25 °C and 10 atm ~ 25 °C र 10 ATM
Why does a bubble grow as it rises in a lake? ~ तालमा माथि आउँदा फोका किन ठुलो हुन्छ? |bubbles| The pressure gets less ~ चाप घट्छ | It eats water ~ पानी खान्छ | It gets colder ~ चिसो हुन्छ`}),
wk('Mixed and spreading gases ~ ग्यासको मिश्रण र विसरण','Pressures add. Light gases spread faster: r₁/r₂ = √(M₂/M₁). ~ चाप जोडिन्छ। हलुका ग्यास छिटो फैलिन्छ: r₁/r₂ = √(M₂/M₁)।','dashing-away',{m:[
 ()=>{const a=R(1,9),b=R(1,9),p=R(1,6);const t=(a+b)*p;return n([`${a} mol N₂ and ${b} mol O₂ push with ${t} atm in all. What is the pressure of N₂?`,`${a} मोल N₂ र ${b} मोल O₂ को जम्मा चाप ${t} ATM छ। N₂ को चाप कति?`],a*p,[1,2,p],[`${a}/${a+b} × ${t} = ${a*p}`],'balloon',atm)},
 ()=>{const [x,y,k,mx,my]=pick([['H₂','O₂',4,2,32],['He','SO₂',4,4,64],['CH₄','SO₂',2,16,64],['H₂','CH₄',null,2,16],['He','CH₄',2,4,16],['H₂','a gas of mass 8',2,2,8],['H₂','a gas of mass 18',3,2,18]].filter(z=>z[2]&&!z[1].startsWith('a')));return n([`How many times faster does ${x} (${mx}) spread than ${y} (${my})?`,`${y} (${my}) भन्दा ${x} (${mx}) कति गुणा छिटो फैलिन्छ?`],k,[1,2,3],[`√(${my}/${mx}) = ${k}`],'dashing-away')},
 ()=>{const p=R(740,780),w=R(10,30);return n([`Gas over water has ${p} mmHg. Water vapour is ${w} mmHg. What is the dry gas pressure?`,`पानीमाथिको ग्यासको चाप ${p} MMHG, पानीको बाफ ${w}। सुक्खा ग्यासको चाप कति?`],p-w,[1,10,2],[`${p} − ${w} = ${p-w}`],'droplet')},
 ()=>{const p=pick([[2,64,'SO₂'],[16,2,'H₂'],[1,32,'O₂']]);return c(['Which gas spreads the fastest: SO₂, O₂ or CH₄?','SO₂, O₂ र CH₄ मा सबैभन्दा छिटो कुन फैलिन्छ?'],'CH₄',['SO₂','O₂'],[['The lightest one is fastest.','सबैभन्दा हलुका सबैभन्दा छिटो।']],'dashing-away')}],f:`
You smell cooking from the next room because of... ~ अर्को कोठाबाट खानाको बास्ना किन आउँछ? |cooking| Diffusion ~ विसरण | Rusting ~ खिया | Freezing ~ जमाइ
Gas leaving through a tiny hole is... ~ सानो प्वालबाट ग्यास निस्कनुलाई के भन्छन्? |hole| Effusion ~ निस्सरण | Melting ~ पग्लाइ | Fusion ~ संलयन
Real gases differ from ideal ones because molecules... ~ वास्तविक ग्यास आदर्शभन्दा किन फरक हुन्छ? || Have size and pull each other ~ अणुको आयतन र आकर्षण हुन्छ | Have no mass ~ पिण्ड हुँदैन | Never move ~ कहिल्यै चल्दैनन्
In van der Waals’ equation, “a” corrects for... ~ भ्यान डर वाल्सको समीकरणमा “a” केका लागि हो? || Pull between molecules ~ अणुबीचको आकर्षण | Size of molecules ~ अणुको आयतन | Colour ~ रङ
In van der Waals’ equation, “b” corrects for... ~ भ्यान डर वाल्सको समीकरणमा “b” केका लागि हो? || Size of molecules ~ अणुको आयतन | Pull between molecules ~ अणुबीचको आकर्षण | Temperature ~ तापक्रम`}),
wk('Liquids and solids ~ तरल र ठोस अवस्था','Crystals have order. Amorphous solids do not. ~ क्रिस्टलमा क्रम हुन्छ, अनियमित ठोसमा हुँदैन।','ice',{s:`
Which one is a crystalline solid? ~ क्रिस्टलीय ठोस कुन हो? | Common salt ~ नुन, Sugar ~ चिनी, Diamond ~ हिरा, Quartz ~ क्वार्ज | Its particles sit in a fixed order. ~ यसका कण निश्चित क्रममा बस्छन्।
Which one is an amorphous solid? ~ अनियमित ठोस कुन हो? | Glass ~ सिसा, Rubber ~ रबर, Plastic ~ प्लास्टिक | Its particles have no long order. ~ यसका कणको लामो क्रम हुँदैन।`,m:[
 what([['Vapour pressure','वाष्प चाप',['Push of vapour above its liquid','तरलमाथिको बाफको चाप']],['Surface tension','सतह तनाव',['Liquid skin that pulls tight','तरलको सतह तन्किने बल']],['Viscosity','श्यानता',['How much a liquid resists flowing','तरल बग्न अप्ठ्यारो मान्ने गुण']],['Boiling point','क्वथनाङ्क',['Vapour pressure equals outside pressure','वाष्प चाप र बाहिरी चाप बराबर हुने तापक्रम']]]),
 pairs([['NaCl','NaCl',['Ionic crystal','आयनिक क्रिस्टल']],['Diamond','हिरा',['Covalent crystal','सहसंयोजक क्रिस्टल']],['Ice','बरफ',['Molecular crystal','आणविक क्रिस्टल']],['Copper','तामा',['Metallic crystal','धातु क्रिस्टल']]],e=>`What kind of crystal is ${e}?`,k=>`${k} कस्तो क्रिस्टल हो?`),
 ()=>{const k=R(2,9);return n([`CuSO₄·5H₂O: how many moles of water are in ${k} mol?`,`CuSO₄·5H₂O को ${k} मोलमा कति मोल पानी हुन्छ?`],5*k,[1,5,k],[`${k} × 5 = ${5*k}`],'gem-stone',mol)}],f:`
Why does water boil sooner on a high mountain? ~ अग्लो हिमालमा पानी किन छिटो उम्लन्छ? |snow-capped-mountain| Air pressure is lower ~ हावाको चाप कम हुन्छ | Fire is hotter ~ आगो बढी तातो हुन्छ | Water is lighter ~ पानी हलुका हुन्छ
Why can an insect walk on water? ~ किरा पानीमाथि कसरी हिँड्न सक्छ? |mosquito| Surface tension ~ सतह तनाव | Magnet ~ चुम्बक | Wind ~ हावा
Which one flows most slowly? ~ सबैभन्दा ढिलो बग्ने कुन हो? |honey-pot| Honey ~ मह | Water ~ पानी | Petrol ~ पेट्रोल
Water held inside crystals is called water of... ~ क्रिस्टलभित्रको पानीलाई के भन्छन्? || Crystallisation ~ क्रिस्टलीकरणको पानी | Rain ~ वर्षाको पानी | Boiling ~ उम्लेको पानी
A salt that takes water from air and becomes liquid is... ~ हावाको पानी सोसेर तरल बन्ने लवण कस्तो हुन्छ? || Deliquescent ~ पसिजने | Efflorescent ~ पानी गुमाउने | Magnetic ~ चुम्बकीय
The smallest repeating block of a crystal is the... ~ क्रिस्टलको दोहोरिने सबैभन्दा सानो एकाइ के हो? |ice| Unit cell ~ एकाइ कोष | Nucleus ~ न्युक्लियस | Molecule of air ~ हावाको अणु`}),
wk('Chemical equilibrium ~ रासायनिक साम्यावस्था','K = products ÷ reactants, each raised to its number. ~ K = उत्पादन ÷ अभिकारक, आआफ्नो घातसहित।','balance-scale',{m:[
 ()=>{const a=R(1,4),k=R(2,6),b=R(1,4);return n([`A + B ⇌ C. [A] = ${a}, [B] = ${b}, [C] = ${a*b*k}. What is K?`,`A + B ⇌ C। [A] = ${a}, [B] = ${b}, [C] = ${a*b*k}। K कति?`],k,[1,2,3],[`${a*b*k} ÷ (${a} × ${b}) = ${k}`],'balance-scale')},
 ()=>{const a=R(1,4),k=R(1,4);return n([`2A ⇌ B. [A] = ${a}, [B] = ${a*a*k}. What is K?`,`2A ⇌ B। [A] = ${a}, [B] = ${a*a*k}। K कति?`],k,[1,2,3],[`${a*a*k} ÷ ${a}² = ${k}`],'balance-scale')},
 ()=>{const k=R(2,20);return c([`K for A ⇌ B is ${k}. What is K for B ⇌ A?`,`A ⇌ B को K ${k} छ। B ⇌ A को K कति?`],`1/${k}`,[`${k}`,`−${k}`],[['Turn it upside down.','उल्टाऊ।']],'counterclockwise-arrows-button')},
 ()=>{const [t,d]=pick([['N₂ + 3H₂ ⇌ 2NH₃',-2],['H₂ + I₂ ⇌ 2HI',0],['PCl₅ ⇌ PCl₃ + Cl₂',1],['2SO₂ + O₂ ⇌ 2SO₃',-1],['N₂O₄ ⇌ 2NO₂',1]]);return c([`${t}. What is Δn (gas moles, right minus left)?`,`${t}। Δn (दायाँ घटाउ बायाँ ग्यास मोल) कति?`],neg(d),shuf([-2,-1,0,1,2].filter(x=>x!==d)).map(neg),['Kp = Kc(RT)^Δn'],'balloon')}],f:`
At equilibrium, the forward and backward rates are... ~ साम्यावस्थामा अघि र पछिको दर कस्तो हुन्छ? || Equal ~ बराबर | Both zero ~ दुवै शून्य | Very different ~ धेरै फरक
At equilibrium, has the reaction stopped? ~ साम्यावस्थामा प्रतिक्रिया रोकिन्छ? || No, both ways go on ~ रोकिँदैन, दुवैतिर चल्छ | Yes, fully ~ पूरै रोकिन्छ | Only at night ~ राति मात्र रोकिन्छ
A very large K means there is mostly... ~ K धेरै ठुलो हुँदा धेरैजसो के हुन्छ? || Product ~ उत्पादन | Reactant ~ अभिकारक | Nothing ~ केही हुँदैन
What changes the value of K? ~ K को मान केले फेर्छ? |thermometer| Temperature ~ तापक्रम | A catalyst ~ उत्प्रेरक | More reactant ~ थप अभिकारक
Water in a closed bottle and its vapour show... ~ बन्द बोतलको पानी र बाफले के देखाउँछन्? |droplet| Physical equilibrium ~ भौतिक साम्यावस्था | Fusion ~ संलयन | Burning ~ दहन`}),
wk('Pushing the balance ~ ले चाटेलिएको सिद्धान्त','Disturb the balance and it moves to undo the change. ~ साम्य बिथोल्दा त्यो परिवर्तन घटाउनेतिर सर्छ।','person-in-lotus-position',{f:`
N₂ + 3H₂ ⇌ 2NH₃. More pressure pushes it... ~ N₂ + 3H₂ ⇌ 2NH₃। चाप बढाउँदा कता सर्छ? || Right, to fewer moles ~ दायाँ, कम मोलतिर | Left, to more moles ~ बायाँ, बढी मोलतिर | Nowhere ~ कतै सर्दैन
Making ammonia gives out heat. Cooling pushes it... ~ अमोनिया बन्दा ताप निस्कन्छ। चिसो पार्दा कता सर्छ? |snowflake| To more ammonia ~ थप अमोनियातिर | To less ammonia ~ कम अमोनियातिर | Nowhere ~ कतै सर्दैन
H₂ + I₂ ⇌ 2HI. More pressure... ~ H₂ + I₂ ⇌ 2HI मा चाप बढाउँदा... || Changes nothing ~ केही फेरिँदैन | Gives more HI ~ HI बढ्छ | Gives less HI ~ HI घट्छ
Take the product away as it forms. The balance moves... ~ उत्पादन हटाउँदै जाँदा साम्य कता सर्छ? || Towards more product ~ थप उत्पादनतिर | Towards reactants ~ अभिकारकतिर | Nowhere ~ कतै सर्दैन
A catalyst makes equilibrium come... ~ उत्प्रेरकले साम्यावस्था... || Sooner ~ छिटो ल्याउँछ | Never ~ आउन दिँदैन | With more product ~ उत्पादन बढाएर ल्याउँछ
PCl₅ ⇌ PCl₃ + Cl₂. Lower pressure gives more... ~ PCl₅ ⇌ PCl₃ + Cl₂ मा चाप घटाउँदा के बढ्छ? || PCl₃ and Cl₂ ~ PCl₃ र Cl₂ | PCl₅ only ~ PCl₅ मात्र | Nothing ~ केही बढ्दैन
Add more N₂ to the ammonia mix. The balance moves... ~ अमोनियाको मिश्रणमा N₂ थप्दा साम्य कता सर्छ? || Right ~ दायाँ | Left ~ बायाँ | Nowhere ~ कतै सर्दैन
A reaction takes in heat. Warming gives... ~ ताप सोस्ने प्रतिक्रियालाई तताउँदा... |fire| More product ~ उत्पादन बढ्छ | Less product ~ उत्पादन घट्छ | No change ~ फेरिँदैन
Open a cold drink. Why do bubbles rush out? ~ चिसो पेयको बिर्को खोल्दा फोका किन निस्कन्छन्? |bubbles| Pressure falls, CO₂ leaves ~ चाप घट्छ, CO₂ निस्कन्छ | It is boiling ~ उम्लिएको हो | Air rushes in ~ हावा पस्छ
Why is ammonia made at about 450 °C and not cold? ~ अमोनिया चिसोमा होइन, करिब 450 °C मा किन बनाइन्छ? || Cold would be too slow ~ चिसोमा धेरै ढिलो हुन्छ | Cold costs more gas ~ चिसोमा ग्यास बढी लाग्छ | It looks nicer ~ राम्रो देखिन्छ
Which change would NOT move N₂ + 3H₂ ⇌ 2NH₃? ~ N₂ + 3H₂ ⇌ 2NH₃ लाई नसार्ने परिवर्तन कुन हो? || Adding a catalyst ~ उत्प्रेरक थप्नु | Adding H₂ ~ H₂ थप्नु | Cooling ~ चिस्याउनु
Who gave this rule? ~ यो सिद्धान्त कसले दिए? || Le Chatelier ~ ले चाटेलिए | Dalton ~ डाल्टन | Kepler ~ केप्लर
2SO₂ + O₂ ⇌ 2SO₃. Higher pressure gives more... ~ 2SO₂ + O₂ ⇌ 2SO₃ मा चाप बढाउँदा के बढ्छ? || SO₃ | SO₂ | O₂`}),
wk('Hydrogen, oxygen and ozone ~ हाइड्रोजन, अक्सिजन र ओजोन','Hydrogen burns with a pop. Oxygen relights a glowing stick. ~ हाइड्रोजन पप आवाजमा बल्छ। अक्सिजनले अँगार बाल्छ।','bubbles',{m:[
 pairs([['Protium','प्रोटियम',['No neutron','न्युट्रोन छैन']],['Deuterium','ड्युटेरियम',['One neutron','एउटा न्युट्रोन']],['Tritium','ट्रिटियम',['Two neutrons','दुई न्युट्रोन']]],e=>`What is in the nucleus of ${e.toLowerCase()} besides one proton?`,k=>`${k} को न्युक्लियसमा एक प्रोटोनबाहेक के हुन्छ?`,'atom-symbol'),
 pairs([['CO₂','CO₂',['Acidic oxide','अम्लीय अक्साइड']],['Na₂O','Na₂O',['Basic oxide','क्षारीय अक्साइड']],['CO','CO',['Neutral oxide','उदासीन अक्साइड']],['Al₂O₃','Al₂O₃',['Amphoteric oxide','उभयधर्मी अक्साइड']]],e=>`What kind of oxide is ${e}?`,k=>`${k} कस्तो अक्साइड हो?`)],f:`
Nascent hydrogen is hydrogen that is... ~ नवजात हाइड्रोजन कस्तो हाइड्रोजन हो? || Just born in the reaction ~ प्रतिक्रियामा भर्खर बनेको | Very old ~ धेरै पुरानो | Frozen ~ जमेको
Zinc and dilute sulphuric acid give... ~ जिङ्क र पातलो सल्फ्युरिक अम्लले के दिन्छन्? |test-tube| Hydrogen ~ हाइड्रोजन | Oxygen ~ अक्सिजन | Ozone ~ ओजोन
Heating KClO₃ with MnO₂ gives... ~ KClO₃ लाई MnO₂ सँग तताउँदा के आउँछ? |fire| Oxygen ~ अक्सिजन | Hydrogen ~ हाइड्रोजन | Chlorine ~ क्लोरिन
Ozone has the formula... ~ ओजोनको सूत्र कुन हो? || O₃ | O₂ | H₂O₂
What does the ozone layer do for us? ~ ओजोन तहले हाम्रा लागि के गर्छ? |sun| Stops harmful UV rays ~ हानिकारक UV किरण रोक्छ | Makes rain ~ पानी पार्छ | Gives light ~ उज्यालो दिन्छ
What broke down the ozone layer? ~ ओजोन तह केले बिगार्‍यो? || CFC gases ~ CFC ग्यास | Birds ~ चरा | Steam ~ बाफ
Heavy water is... ~ भारी पानी के हो? || D₂O | H₂O₂ | H₃O⁺
Heavy water is used in... ~ भारी पानी कहाँ प्रयोग हुन्छ? |radioactive| Nuclear reactors ~ आणविक रियाक्टर | Cooking ~ खाना पकाउन | Painting ~ रङ लगाउन
Hydrogen peroxide is used to... ~ हाइड्रोजन पेरोक्साइड केमा प्रयोग हुन्छ? || Bleach and clean wounds ~ रङ उडाउन र घाउ सफा गर्न | Drink ~ पिउन | Cook rice ~ भात पकाउन
Why is hydrogen called a clean fuel? ~ हाइड्रोजनलाई सफा इन्धन किन भनिन्छ? |droplet| It burns to water ~ बलेर पानी बन्छ | It has no smell ~ गन्ध हुँदैन | It is white ~ सेतो हुन्छ`}),
wk('Nitrogen family ~ नाइट्रोजन र यसका यौगिक','Ammonia is a base. Nitric acid is a strong acid and oxidiser. ~ अमोनिया क्षार हो। नाइट्रिक अम्ल बलियो अम्ल र अक्सिडाइजर हो।','seedling',{f:`
How much of the air is nitrogen? ~ हावामा नाइट्रोजन कति हुन्छ? |wind-face| About 78% ~ करिब 78% | About 21% ~ करिब 21% | About 1% ~ करिब 1%
Why is nitrogen so slow to react? ~ नाइट्रोजन किन सजिलै प्रतिक्रिया गर्दैन? || Its triple bond is strong ~ तेहोरो बन्ध बलियो हुन्छ | It is heavy ~ गह्रौँ छ | It is a metal ~ धातु हो
Ammonia turns wet red litmus... ~ अमोनियाले भिजेको रातो लिटमस कस्तो बनाउँछ? || Blue ~ निलो | Yellow ~ पहेँलो | Black ~ कालो
Ammonia and HCl gas together make... ~ अमोनिया र HCl ग्यास भेटिँदा के बन्छ? |fog| White smoke of NH₄Cl ~ NH₄Cl को सेतो धुवाँ | Water ~ पानी | Oxygen ~ अक्सिजन
Why is ammonia not dried with sulphuric acid? ~ अमोनियालाई सल्फ्युरिक अम्लले किन सुकाइँदैन? || They react ~ ती प्रतिक्रिया गर्छन् | It is too cheap ~ धेरै सस्तो छ | It turns red ~ रातो हुन्छ
Ammonia is dried with... ~ अमोनिया केले सुकाइन्छ? || Quicklime (CaO) ~ चुन (CaO) | Sulphuric acid ~ सल्फ्युरिक अम्ल | Water ~ पानी
How is ammonia gas collected? ~ अमोनिया ग्यास कसरी जम्मा गरिन्छ? || Jar upside down over it ~ भाँडो घोप्ट्याएर | Under water ~ पानीमुनि | In an open plate ~ खुला थालमा
Nitric acid is kept in brown bottles because... ~ नाइट्रिक अम्ल खैरो बोतलमा किन राखिन्छ? |sun| Light breaks it down ~ प्रकाशले टुक्र्याउँछ | Brown is cheap ~ खैरो सस्तो छ | It must stay hot ~ तातो रहनुपर्छ
Copper and concentrated nitric acid give a brown gas. It is... ~ तामा र गाढा नाइट्रिक अम्लले खैरो ग्यास दिन्छ। त्यो के हो? || NO₂ | N₂ | NH₃
The ring test finds which ion? ~ रिङ परीक्षणले कुन आयन पत्ता लगाउँछ? || Nitrate ~ नाइट्रेट | Sulphate ~ सल्फेट | Chloride ~ क्लोराइड
Laughing gas is... ~ हाँस्ने ग्यास कुन हो? |face-with-tears-of-joy| N₂O | NO₂ | NH₃
Which bacteria fix nitrogen in bean roots? ~ कोसेबालीका जरामा नाइट्रोजन स्थिर गर्ने जीवाणु कुन हो? |beans| Rhizobium ~ राइजोबियम | Yeast ~ इस्ट | Penicillium ~ पेनिसिलियम
Aqua regia, which dissolves gold, is HNO₃ and HCl in the ratio... ~ सुन घोल्ने एक्वा रेजियामा HNO₃ र HCl को अनुपात कति हुन्छ? || 1 : 3 | 3 : 1 | 1 : 1`}),
wk('Halogens ~ हेलोजन','F₂, Cl₂, Br₂, I₂: less reactive as you go down. ~ F₂, Cl₂, Br₂, I₂: तल जाँदा कम प्रतिक्रियाशील।','lotion-bottle',{m:[
 pairs([['Fluorine','फ्लोरिन',['Pale yellow gas','फिक्का पहेँलो ग्यास']],['Chlorine','क्लोरिन',['Greenish yellow gas','हरियो पहेँलो ग्यास']],['Bromine','ब्रोमिन',['Red brown liquid','रातो खैरो तरल']],['Iodine','आयोडिन',['Dark shiny solid','कालो टल्कने ठोस']]],e=>`What does ${e.toLowerCase()} look like?`,k=>`${k} कस्तो देखिन्छ?`),
 pairs([['Fluoride','फ्लोराइड',['Makes teeth stronger','दाँत बलियो बनाउँछ']],['Chlorine','क्लोरिन',['Kills germs in water','पानीका किटाणु मार्छ']],['Iodine','आयोडिन',['Keeps the thyroid well','थाइराइड स्वस्थ राख्छ']],['HCl','HCl',['Helps digestion in the stomach','पेटमा खाना पचाउँछ']]],e=>`What is ${e} good for?`,k=>`${k} को काम के हो?`),
 pairs([['Cl⁻','Cl⁻',['White','सेतो']],['Br⁻','Br⁻',['Pale yellow','फिक्का पहेँलो']],['I⁻','I⁻',['Deep yellow','गाढा पहेँलो']]],e=>`What colour of solid does ${e} give with silver nitrate?`,k=>`${k} ले सिल्भर नाइट्रेटसँग कुन रङको अवक्षेप दिन्छ?`,'test-tube')],f:`
Cl₂ + 2KBr → 2KCl + Br₂ happens because chlorine is... ~ Cl₂ + 2KBr → 2KCl + Br₂ किन हुन्छ? || More reactive than bromine ~ ब्रोमिनभन्दा क्लोरिन बढी सक्रिय | Heavier than bromine ~ ब्रोमिनभन्दा गह्रौँ | A metal ~ धातु
MnO₂ and concentrated HCl make... ~ MnO₂ र गाढा HCl ले के बनाउँछन्? || Chlorine ~ क्लोरिन | Oxygen ~ अक्सिजन | Hydrogen ~ हाइड्रोजन
Chlorine bleaches only when there is... ~ क्लोरिनले कहिले मात्र रङ उडाउँछ? || Water ~ पानी भए | Gold ~ सुन भए | Sand ~ बालुवा भए
Bleaching powder is made from chlorine and... ~ ब्लिचिङ पाउडर क्लोरिन र केबाट बन्छ? || Slaked lime ~ भिजेको चुन | Sugar ~ चिनी | Iron ~ फलाम
Which acid attacks glass? ~ सिसालाई खाने अम्ल कुन हो? || HF | HCl | HBr
Which is the strongest acid? ~ सबैभन्दा बलियो अम्ल कुन हो? || HI | HF | HCl
Why does Nepal add iodine to salt? ~ नेपालमा नुनमा आयोडिन किन थपिन्छ? |salt| To prevent goitre ~ गलगाँड रोक्न | To make it sweet ~ गुलियो बनाउन | To colour it ~ रङ दिन`}),
wk('Carbon and phosphorus ~ कार्बन र फस्फोरस','Same element, different forms: allotropes. ~ एउटै तत्त्व, फरक रूप: अपरूप।','gem-stone',{s:`
Which is a form of carbon that is a crystal? ~ कार्बनको क्रिस्टलीय रूप कुन हो? | Diamond ~ हिरा, Graphite ~ ग्रेफाइट, Fullerene ~ फुलरिन | Its atoms have a clear order. ~ यसका परमाणु क्रममा हुन्छन्।
Which is a form of carbon with no clear order? ~ कार्बनको अनियमित रूप कुन हो? | Coal ~ कोइला, Charcoal ~ गोल, Lampblack ~ मोसो | Its atoms are not in order. ~ यसका परमाणु क्रममा हुँदैनन्।`,f:`
Why is graphite used in pencils? ~ पेन्सिलमा ग्रेफाइट किन राखिन्छ? |pencil| Its layers slide off ~ यसका पत्र सजिलै चिप्लन्छन् | It is the hardest ~ सबैभन्दा कडा छ | It glows ~ चम्किन्छ
Why is diamond so hard? ~ हिरा किन यति कडा हुन्छ? |gem-stone| Each carbon has four strong bonds ~ हरेक कार्बनका चार बलिया बन्ध छन् | It is old ~ पुरानो हुन्छ | It has layers ~ पत्र पत्र हुन्छ
Graphite carries electricity because it has... ~ ग्रेफाइटले विद्युत् किन बोक्छ? || Free electrons ~ स्वतन्त्र इलेक्ट्रोन | Iron in it ~ फलाम | Water in it ~ पानी
Why is carbon monoxide so dangerous? ~ कार्बन मोनोअक्साइड किन खतरनाक छ? |skull| It holds on to haemoglobin ~ हेमोग्लोबिनमा टाँसिन्छ | It burns skin ~ छाला पोल्छ | It smells bad ~ गन्हाउँछ
Which gas may form when charcoal burns in a closed room? ~ बन्द कोठामा गोल बाल्दा कुन ग्यास बन्न सक्छ? |fire| Carbon monoxide ~ कार्बन मोनोअक्साइड | Ozone ~ ओजोन | Hydrogen ~ हाइड्रोजन
White phosphorus is kept under... ~ सेतो फस्फोरस केमा डुबाएर राखिन्छ? |droplet| Water ~ पानी | Petrol ~ पेट्रोल | Air ~ हावा
Which phosphorus is safer? ~ कम खतरनाक फस्फोरस कुन हो? || Red ~ रातो | White ~ सेतो | Both are equal ~ दुवै उस्तै
Where is red phosphorus used? ~ रातो फस्फोरस कहाँ प्रयोग हुन्छ? |fire| On matchboxes ~ सलाईको बट्टामा | In salt ~ नुनमा | In water pipes ~ पानीको पाइपमा
Phosphine has the formula... ~ फस्फिनको सूत्र कुन हो? || PH₃ | P₄ | H₃PO₄
Phosphorus is sold by nature mostly as... ~ प्रकृतिमा फस्फोरस मुख्यतः केमा पाइन्छ? |bone| Phosphate rock and bones ~ फस्फेट चट्टान र हड्डी | Pure air ~ शुद्ध हावा | Sea salt ~ समुद्री नुन`,m:[
 pairs([['CO','CO',['Neutral and poisonous','उदासीन र विषालु']],['CO₂','CO₂',['Turns lime water milky','चुनपानी दुधिलो बनाउँछ']],['SiO₂','SiO₂',['Sand','बालुवा']],['CaC₂','CaC₂',['Makes ethyne with water','पानीसँग इथाइन दिन्छ']]],e=>`What is true of ${e}?`,k=>`${k} बारे सही कुन हो?`)]}),
wk('Sulphur ~ सल्फर र यसका यौगिक','SO₂ makes acid rain. H₂SO₄ pulls water out of things. ~ SO₂ ले अम्लीय वर्षा गराउँछ। H₂SO₄ ले पानी तान्छ।','volcano',{f:`
What does hydrogen sulphide smell like? ~ हाइड्रोजन सल्फाइड केजस्तो गन्हाउँछ? |egg| Rotten eggs ~ कुहेको अन्डा | Roses ~ गुलाफ | Lemon ~ कागती
Iron sulphide and dilute acid make... ~ फलाम सल्फाइड र पातलो अम्लले के बनाउँछन्? || H₂S | SO₂ | O₂
Which form of sulphur is steady at room temperature? ~ कोठाको तापक्रममा सल्फरको स्थिर रूप कुन हो? || Rhombic ~ रम्बिक | Monoclinic ~ मोनोक्लिनिक | Plastic ~ प्लास्टिक
Sulphur burns in air to give... ~ सल्फर हावामा बल्दा के बन्छ? |fire| SO₂ | H₂S | H₂SO₄
SO₂ bleaches flowers by... ~ SO₂ ले फूलको रङ कसरी उडाउँछ? |rose| Reduction ~ रिडक्सनले | Oxidation ~ अक्सिडेसनले | Painting ~ रङ लगाएर
Colour bleached by SO₂ can... ~ SO₂ ले उडाएको रङ के हुन सक्छ? || Come back in air ~ हावामा फर्कन सक्छ | Never return ~ कहिल्यै फर्किँदैन | Turn to gold ~ सुन बन्छ
Concentrated H₂SO₄ turns sugar black because it... ~ गाढा H₂SO₄ ले चिनी किन कालो बनाउँछ? |candy| Takes out water ~ पानी निकाल्छ | Adds ink ~ मसी थप्छ | Freezes it ~ जमाउँछ
To dilute sulphuric acid safely... ~ सल्फ्युरिक अम्ल सुरक्षित रूपमा पातलो पार्न के गर्ने? |warning| Add acid slowly to water ~ पानीमा बिस्तारै अम्ल हाल्ने | Add water to acid ~ अम्लमा पानी हाल्ने | Shake them hard ~ जोडले हल्लाउने
Sulphate ions give a white solid with... ~ सल्फेट आयनले केसँग सेतो अवक्षेप दिन्छ? |test-tube| Barium chloride ~ बेरियम क्लोराइड | Sugar ~ चिनी | Common salt ~ नुन
Hypo, once used in photography, is... ~ फोटोग्राफीमा प्रयोग हुने हाइपो कुन हो? |camera| Na₂S₂O₃·5H₂O | NaCl | Na₂CO₃
H₂S in the lab helps to test for... ~ प्रयोगशालामा H₂S ले के जाँच्न मद्दत गर्छ? || Metal ions ~ धातुका आयन | Air speed ~ हावाको वेग | Sound ~ ध्वनि
Sulphuric acid is called the king of chemicals because it is... ~ सल्फ्युरिक अम्ललाई रसायनको राजा किन भनिन्छ? |crown| Used in so many industries ~ धेरै उद्योगमा प्रयोग हुन्छ | Coloured gold ~ सुनौलो हुन्छ | Very rare ~ दुर्लभ छ`,m:[
 pairs([['H₂S','H₂S',['−2','−2']],['S₈','S₈',['0','0']],['SO₂','SO₂',['+4','+4']],['H₂SO₄','H₂SO₄',['+6','+6']]],e=>`What is the oxidation number of sulphur in ${e}?`,k=>`${k} मा सल्फरको अक्सिडेसन संख्या कति?`)]}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Getting metals from rocks ~ धातु विज्ञान','Crush, clean, heat, reduce, purify. ~ पिँध्ने, सफा गर्ने, तताउने, रिडक्सन, शुद्धीकरण।','pick',{m:[
 what([['Ore','धाउ',['Rock worth mining for metal','धातु निकाल्न फाइदा हुने चट्टान']],['Gangue','ग्याङ्ग',['Unwanted earth in the ore','धाउका नचाहिने माटो ढुङ्गा']],['Flux','फ्लक्स',['Added to carry dirt away','मैलो हटाउन थपिने पदार्थ']],['Slag','स्ल्याग',['Melted waste that floats off','पग्लेर उत्रने फोहोर']],['Alloy','मिश्र धातु',['A mix of metals','धातुहरूको मिश्रण']]]),
 pairs([['Haematite','हेमाटाइट',['Iron','फलाम']],['Bauxite','बक्साइट',['Aluminium','आलुमिनियम']],['Zinc blende','जिङ्क ब्लेन्ड',['Zinc','जस्ता']],['Copper pyrites','कपर पाइराइट',['Copper','तामा']],['Cinnabar','सिन्नाबार',['Mercury','पारो']]],e=>`Which metal comes from ${e.toLowerCase()}?`,k=>`${k} बाट कुन धातु निस्कन्छ?`,'pick'),
 pairs([['Froth flotation','फिँज विधि',['Sulphide ores','सल्फाइड धाउ']],['Magnetic separation','चुम्बकीय विधि',['Magnetic ores','चुम्बकीय धाउ']],['Leaching','लिचिङ',['Bauxite','बक्साइट']]],e=>`${e} is used to clean...`,k=>`${k}ले के सफा गरिन्छ?`,'magnet')],f:`
Heating an ore strongly in air is... ~ धाउलाई हावामा बेस्सरी तताउनुलाई के भन्छन्? |fire| Roasting ~ रोस्टिङ | Leaching ~ लिचिङ | Plating ~ जलप
Heating an ore with little or no air is... ~ हावा नदिई धाउ तताउनुलाई के भन्छन्? |fire| Calcination ~ क्याल्सिनेसन | Roasting ~ रोस्टिङ | Freezing ~ जमाइ
Which metal is found free in nature? ~ प्रकृतिमा स्वतन्त्र पाइने धातु कुन हो? |1st-place-medal| Gold ~ सुन | Sodium ~ सोडियम | Aluminium ~ आलुमिनियम
Very pure copper is made by... ~ धेरै शुद्ध तामा कसरी बनाइन्छ? |battery| Electrolysis ~ विद्युत् विश्लेषण | Hand washing ~ हातले धोएर | Freezing ~ जमाएर
Brass is a mix of copper and... ~ पित्तल तामा र केको मिश्रण हो? || Zinc ~ जस्ता | Gold ~ सुन | Carbon ~ कार्बन`}),
wk('Sodium and its friends ~ क्षारीय धातु','One outer electron, so very eager to react. ~ बाहिर एउटै इलेक्ट्रोन, त्यसैले धेरै सक्रिय।','salt',{m:[
 pairs([['NaCl','NaCl',['Table salt','खाने नुन']],['NaOH','NaOH',['Caustic soda','कस्टिक सोडा']],['Na₂CO₃·10H₂O','Na₂CO₃·10H₂O',['Washing soda','लुगा धुने सोडा']],['NaHCO₃','NaHCO₃',['Baking soda','खाने सोडा']]],e=>`What is the common name of ${e}?`,k=>`${k} को साधारण नाम के हो?`,'salt'),
 pairs([['Lithium','लिथियम',['Red','रातो']],['Sodium','सोडियम',['Golden yellow','सुनौलो पहेँलो']],['Potassium','पोटासियम',['Lilac','हल्का बैजनी']]],e=>`What colour flame does ${e.toLowerCase()} give?`,k=>`${k}ले ज्वालामा कुन रङ दिन्छ?`,'fire')],f:`
Sodium is kept under... ~ सोडियम केमा डुबाएर राखिन्छ? |oil-drum| Kerosene ~ मट्टितेल | Water ~ पानी | Vinegar ~ सिर्का
Sodium dropped in water makes NaOH and... ~ पानीमा सोडियम हाल्दा NaOH सँगै के बन्छ? |collision| Hydrogen ~ हाइड्रोजन | Oxygen ~ अक्सिजन | Chlorine ~ क्लोरिन
Down’s process makes sodium from molten... ~ डाउन विधिमा सोडियम केलाई पगालेर निकालिन्छ? || NaCl | NaOH | Na₂CO₃
Why is CaCl₂ added in Down’s process? ~ डाउन विधिमा CaCl₂ किन थपिन्छ? || To melt it at lower heat ~ कम तापमा पगाल्न | To add colour ~ रङ दिन | To make chalk ~ चक बनाउन
Going down group 1, the metals react... ~ समूह 1 मा तल जाँदा धातु... || More strongly ~ झन् सक्रिय हुन्छन् | Less strongly ~ कम सक्रिय हुन्छन् | Not at all ~ प्रतिक्रिया गर्दैनन्
Alkali metals are always which charge in compounds? ~ यौगिकमा क्षारीय धातुको चार्ज सधैँ कति हुन्छ? || +1 | +2 | −1
What does baking soda give off when heated? ~ खाने सोडा तताउँदा कुन ग्यास निस्कन्छ? |bread| CO₂ | O₂ | N₂
Which is made by the Solvay process? ~ सोल्भे विधिबाट के बनाइन्छ? || Na₂CO₃ | NaOH | Na
Pellets of NaOH left in air become wet. They are... ~ हावामा राखेको NaOH भिज्छ। यो कस्तो पदार्थ हो? |droplet| Deliquescent ~ पसिजने | Radioactive ~ रेडियोधर्मी | Magnetic ~ चुम्बकीय
Which cell makes NaOH, chlorine and hydrogen from salt water? ~ नुनपानीबाट NaOH, क्लोरिन र हाइड्रोजन बनाउने सेल कुन हो? |battery| Diaphragm cell ~ डायाफ्राम सेल | Dry cell ~ ड्राई सेल | Solar cell ~ सोलार सेल`}),
wk('Magnesium and calcium ~ क्षारीय पार्थिव धातु','Two outer electrons, so the charge is +2. ~ बाहिर दुई इलेक्ट्रोन, त्यसैले चार्ज +2।','building-construction',{m:[
 pairs([['CaO','CaO',['Quicklime','काँचो चुन']],['Ca(OH)₂','Ca(OH)₂',['Slaked lime','भिजेको चुन']],['CaCO₃','CaCO₃',['Limestone','चुनढुङ्गा']],['(CaSO₄)₂·H₂O','(CaSO₄)₂·H₂O',['Plaster of Paris','प्लास्टर अफ पेरिस']],['MgSO₄·7H₂O','MgSO₄·7H₂O',['Epsom salt','इप्सम साल्ट']]],e=>`What is the common name of ${e}?`,k=>`${k} को साधारण नाम के हो?`),
 pairs([['Plaster of Paris','प्लास्टर अफ पेरिस',['Holding broken bones','भाँचिएको हड्डी अड्याउन']],['Quicklime','काँचो चुन',['Making cement','सिमेन्ट बनाउन']],['Milk of magnesia','मिल्क अफ म्याग्नेसिया',['Calming stomach acid','पेटको अम्ल घटाउन']],['Bleaching powder','ब्लिचिङ पाउडर',['Making water safe','पानी शुद्ध पार्न']]],e=>`What is ${e.toLowerCase().replace('paris','Paris')} used for?`,k=>`${k} केमा प्रयोग हुन्छ?`)],f:`
Magnesium burns with a... ~ म्याग्नेसियम कस्तो ज्वालामा बल्छ? |sparkler| Bright white light ~ चम्किलो सेतो | Dull red light ~ मधुरो रातो | Blue light ~ निलो
Calcium gives a flame that is... ~ क्याल्सियमले ज्वालामा कुन रङ दिन्छ? |fire| Brick red ~ इँटाजस्तो रातो | Green ~ हरियो | Lilac ~ हल्का बैजनी
Barium gives a flame that is... ~ बेरियमले ज्वालामा कुन रङ दिन्छ? |fire| Apple green ~ स्याउ हरियो | Red ~ रातो | Yellow ~ पहेँलो
Going down group 2, hydroxides dissolve... ~ समूह 2 मा तल जाँदा हाइड्रोक्साइड पानीमा... |droplet| More ~ बढी घुल्छन् | Less ~ कम घुल्छन् | Never ~ घुल्दैनन्
Going down group 2, sulphates dissolve... ~ समूह 2 मा तल जाँदा सल्फेट पानीमा... |droplet| Less ~ कम घुल्छन् | More ~ बढी घुल्छन् | All the same ~ उत्तिकै घुल्छन्
Going down group 2, carbonates become... ~ समूह 2 मा तल जाँदा कार्बोनेट तापमा... |fire| Harder to break by heat ~ टुक्र्याउन गाह्रो हुन्छ | Easier to break by heat ~ टुक्र्याउन सजिलो हुन्छ | Liquid ~ तरल हुन्छ
Hard water has ions of... ~ कडा पानीमा कुन आयन हुन्छन्? |droplet| Ca²⁺ and Mg²⁺ ~ Ca²⁺ र Mg²⁺ | Na⁺ and K⁺ ~ Na⁺ र K⁺ | Only H⁺ ~ H⁺ मात्र
Which metal sits in the middle of chlorophyll? ~ क्लोरोफिलको बीचमा कुन धातु हुन्छ? |leaf-fluttering-in-wind| Magnesium ~ म्याग्नेसियम | Iron ~ फलाम | Calcium ~ क्याल्सियम`}),
wk('Metals in living things ~ जैव अकार्बनिक रसायन','Tiny amounts keep us well. Too much, or the wrong metal, is poison. ~ थोरै मात्रा चाहिन्छ। धेरै वा नचाहिने धातु विष हो।','red-heart',{m:[
 pairs([['Iron','फलाम',['Carries oxygen in blood','रगतमा अक्सिजन बोक्छ']],['Calcium','क्याल्सियम',['Builds bones and teeth','हड्डी र दाँत बनाउँछ']],['Sodium and potassium','सोडियम र पोटासियम',['Send nerve messages','स्नायुको सन्देश पठाउँछ']],['Magnesium','म्याग्नेसियम',['Middle of chlorophyll','क्लोरोफिलको केन्द्र']],['Cobalt','कोबाल्ट',['Part of vitamin B12','भिटामिन B12 को भाग']],['Zinc','जिङ्क',['Helps enzymes and healing','इन्जाइम र घाउ निको हुन मद्दत']]],e=>`What does ${e.toLowerCase()} do in living things?`,k=>`जीवमा ${k}को काम के हो?`,'red-heart'),
 pairs([['Mercury','पारो',['Minamata disease','मिनामाता रोग']],['Cadmium','क्याड्मियम',['Itai-itai disease','इटाइ इटाइ रोग']],['Arsenic','आर्सेनिक',['Dark spots on the skin','छालामा काला दाग']],['Lead','सिसा धातु',['Harm to children’s brains','बच्चाको मस्तिष्कमा असर']]],e=>`Which harm comes from too much ${e.toLowerCase()}?`,k=>`${k}को बढी मात्राले के हुन्छ?`,'skull')],f:`
The sodium-potassium pump moves... ~ सोडियम पोटासियम पम्पले के सार्छ? || 3 Na⁺ out, 2 K⁺ in ~ 3 Na⁺ बाहिर, 2 K⁺ भित्र | 2 Na⁺ out, 3 K⁺ in ~ 2 Na⁺ बाहिर, 3 K⁺ भित्र | Only water ~ पानी मात्र
What gives the pump its energy? ~ यो पम्पलाई ऊर्जा केले दिन्छ? |high-voltage| ATP | DNA | CO₂
Arsenic is found in the tube wells of Nepal’s... ~ नेपालको कुन भागका ट्युबवेलमा आर्सेनिक भेटिन्छ? |potable-water| Tarai ~ तराई | High mountains ~ उच्च हिमाल | Rara lake ~ रारा ताल
A micronutrient is needed in... ~ सूक्ष्म पोषक तत्त्व कति चाहिन्छ? || Very small amounts ~ धेरै थोरै | Kilograms a day ~ दिनको किलो किलो | Never ~ कहिल्यै चाहिँदैन
Not enough iron causes... ~ फलामको कमीले के हुन्छ? |drop-of-blood| Anaemia ~ रक्तअल्पता | Goitre ~ गलगाँड | Rickets ~ रिकेट्स`}),
wk('Carbon chains and names ~ कार्बनिक यौगिक र नामकरण','meth 1, eth 2, prop 3, but 4, pent 5, hex 6. ~ मिथ 1, इथ 2, प्रोप 3, ब्युट 4, पेन्ट 5, हेक्स 6।','link',{m:[
 ()=>{const P=[['Methane','मिथेन'],['Ethane','इथेन'],['Propane','प्रोपेन'],['Butane','ब्युटेन'],['Pentane','पेन्टेन'],['Hexane','हेक्सेन']],i=R(0,5),s=k=>String(k).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join('');const w=shuf([0,1,2,3,4,5].filter(j=>j!==i));return R(0,1)?q([`What is C${i?s(i+1):''}H${s(2*i+4)} called?`,`C${i?s(i+1):''}H${s(2*i+4)} को नाम के हो?`],P[i],[P[w[0]],P[w[1]]],[[`${i+1} carbon: ${P[i][0].toLowerCase()}`,`${i+1} कार्बन: ${P[i][1]}`]],'link'):q([`How many hydrogen atoms has ${P[i][0].toLowerCase()}?`,`${P[i][1]}मा कति हाइड्रोजन परमाणु हुन्छन्?`],`${2*i+4}`,[`${2*i+2}`,`${2*i+6}`],[`2 × ${i+1} + 2 = ${2*i+4}`],'link')},
 pairs([['OH','OH',['Alcohol','अल्कोहल']],['CHO','CHO',['Aldehyde','एल्डिहाइड']],['CO','CO',['Ketone','किटोन']],['COOH','COOH',['Carboxylic acid','कार्बोक्सिलिक अम्ल']],['NH₂','NH₂',['Amine','एमिन']],['COOR','COOR',['Ester','इस्टर']]],e=>`Which family has the group −${e}?`,k=>`−${k} समूह भएको परिवार कुन हो?`),
 pairs([['CH₃OH','CH₃OH',['Methanol','मिथानोल']],['C₂H₅OH','C₂H₅OH',['Ethanol','इथानोल']],['CH₃CHO','CH₃CHO',['Ethanal','इथानल']],['CH₃COOH','CH₃COOH',['Ethanoic acid','इथानोइक अम्ल']],['CH₃COCH₃','CH₃COCH₃',['Propanone','प्रोपानोन']]],e=>`What is ${e} called?`,k=>`${k} को नाम के हो?`)],f:`
Members of a homologous series differ by... ~ समजातीय श्रेणीका सदस्यमा कतिको फरक हुन्छ? || CH₂ | CH₄ | H₂O
Carbon makes so many compounds because it... ~ कार्बनले किन यति धेरै यौगिक बनाउँछ? || Joins to itself in chains ~ आफैँसँग जोडिएर शृङ्खला बन्छ | Is black ~ कालो छ | Is a metal ~ धातु हो
Who first made urea in a laboratory? ~ प्रयोगशालामा पहिलो पटक युरिया कसले बनाए? || Wöhler ~ वोलर | Bohr ~ बोर | Kepler ~ केप्लर
In CH₃CH(CH₃)CH₂CH₃ the longest chain has... ~ CH₃CH(CH₃)CH₂CH₃ मा सबैभन्दा लामो शृङ्खलामा कति कार्बन छन्? || 4 carbons ~ 4 कार्बन | 5 carbons ~ 5 कार्बन | 3 carbons ~ 3 कार्बन`}),
wk('Isomers and how bonds break ~ समावयव र बन्ध टुट्ने तरिका','Same formula, different structure: isomers. ~ सूत्र उही, बनोट फरक: समावयव।','scissors',{m:[
 what([['Homolytic fission','होमोलाइटिक विखण्डन',['Each atom keeps one electron','हरेक परमाणुले एक एक इलेक्ट्रोन लिन्छ']],['Heterolytic fission','हेटेरोलाइटिक विखण्डन',['One atom takes both electrons','एउटै परमाणुले दुवै इलेक्ट्रोन लिन्छ']],['Electrophile','इलेक्ट्रोफाइल',['Looks for electrons','इलेक्ट्रोन खोज्ने कण']],['Nucleophile','न्युक्लियोफाइल',['Gives an electron pair','इलेक्ट्रोनको जोडी दिने कण']]]),
 pairs([['C₄H₁₀','C₄H₁₀',['2','2']],['C₅H₁₂','C₅H₁₂',['3','3']],['C₆H₁₄','C₆H₁₄',['5','5']],['C₃H₈','C₃H₈',['1','1']]],e=>`How many chain structures has ${e}?`,k=>`${k} का कति बनोट सम्भव छन्?`)],s:`
Which one is an electrophile? ~ इलेक्ट्रोफाइल कुन हो? | NO₂⁺, H⁺, BF₃ | It is short of electrons. ~ यसलाई इलेक्ट्रोन चाहिएको हुन्छ।
Which one is a nucleophile? ~ न्युक्लियोफाइल कुन हो? | OH⁻, NH₃, CN⁻ | It has a pair of electrons to give. ~ यससँग दिन मिल्ने इलेक्ट्रोनको जोडी हुन्छ।`,f:`
Ethanol and dimethyl ether both are C₂H₆O. They are... ~ इथानोल र डाइमिथाइल इथर दुवै C₂H₆O हुन्। यी के हुन्? || Functional isomers ~ क्रियात्मक समावयव | Isotopes ~ आइसोटोप | The same thing ~ एउटै पदार्थ
Butane and 2-methylpropane are... ~ ब्युटेन र 2 मिथाइलप्रोपेन के हुन्? || Chain isomers ~ शृङ्खला समावयव | Alloys ~ मिश्र धातु | Allotropes ~ अपरूप
But-1-ene and but-2-ene are... ~ ब्युट 1 इन र ब्युट 2 इन के हुन्? || Position isomers ~ स्थान समावयव | Chain isomers ~ शृङ्खला समावयव | Not isomers ~ समावयव होइनन्
Lassaigne’s test finds nitrogen by a colour of... ~ लसाइन परीक्षणमा नाइट्रोजन भए कुन रङ आउँछ? |test-tube| Prussian blue ~ प्रसियन निलो | White ~ सेतो | Orange ~ सुन्तला
Lassaigne’s test melts the compound with... ~ लसाइन परीक्षणमा यौगिकलाई केसँग पगालिन्छ? || Sodium ~ सोडियम | Gold ~ सुन | Water ~ पानी
Homolytic fission makes... ~ होमोलाइटिक विखण्डनबाट के बन्छ? || Free radicals ~ मुक्त मूलक | Ions ~ आयन | Metals ~ धातु
A chlorine atom pulls electrons along a chain. This is the... ~ क्लोरिनले शृङ्खलाको इलेक्ट्रोन आफूतिर तान्छ। यो के हो? || Inductive effect ~ प्रेरण प्रभाव | Greenhouse effect ~ हरितगृह प्रभाव | Resonance ~ रेजोनेन्स`}),
wk('Alkanes ~ अल्केन','Only single bonds. They swap atoms one at a time. ~ एकल बन्ध मात्र। एक एक गरी परमाणु साटिन्छ।','fuel-pump',{f:`
The general formula of alkanes is... ~ अल्केनको साधारण सूत्र कुन हो? || CₙH₂ₙ₊₂ | CₙH₂ₙ | CₙH₂ₙ₋₂
Methane and chlorine react in... ~ मिथेन र क्लोरिन केमा प्रतिक्रिया गर्छन्? |sun| Sunlight ~ घाममा | The dark ~ अँध्यारोमा | Ice ~ बरफमा
CH₄ + Cl₂ → CH₃Cl + HCl is a... ~ CH₄ + Cl₂ → CH₃Cl + HCl कस्तो प्रतिक्रिया हो? || Substitution ~ प्रतिस्थापन | Addition ~ योगात्मक | Neutralisation ~ उदासीनीकरण
The Wurtz reaction joins two alkyl halides with... ~ वुर्ट्ज प्रतिक्रियामा दुई अल्काइल हेलाइड केले जोडिन्छन्? || Sodium in dry ether ~ सुक्खा इथरमा सोडियम | Water ~ पानी | Oxygen ~ अक्सिजन
2CH₃Br + 2Na gives... ~ 2CH₃Br + 2Na बाट के बन्छ? || Ethane ~ इथेन | Methane ~ मिथेन | Ethene ~ इथिन
Sodium ethanoate heated with soda lime gives... ~ सोडियम इथानोएटलाई सोडा लाइमसँग तताउँदा के आउँछ? |fire| Methane ~ मिथेन | Ethane ~ इथेन | Oxygen ~ अक्सिजन
Breaking big hydrocarbons into small ones is... ~ ठुला हाइड्रोकार्बनलाई साना बनाउनुलाई के भन्छन्? || Cracking ~ क्र्याकिङ | Rusting ~ खिया | Plating ~ जलप
The octane number tells how well petrol... ~ अक्टेन नम्बरले पेट्रोलको के बताउँछ? |fuel-pump| Burns without knocking ~ नठोकी बल्ने गुण | Smells ~ गन्ध | Freezes ~ जम्ने गुण
Which one has octane number 100? ~ अक्टेन नम्बर 100 कसको हो? |fuel-pump| Iso-octane ~ आइसो अक्टेन | n-heptane ~ N हेप्टेन | Methane ~ मिथेन
Which one has octane number 0? ~ अक्टेन नम्बर 0 कसको हो? |fuel-pump| n-heptane ~ N हेप्टेन | Iso-octane ~ आइसो अक्टेन | Ethanol ~ इथानोल
Biogas from cow dung is mostly... ~ गोबरग्यासमा मुख्य के हुन्छ? |cow| Methane ~ मिथेन | Oxygen ~ अक्सिजन | Helium ~ हिलियम
LPG in cooking cylinders is mainly... ~ पकाउने LPG ग्यासमा मुख्य के हुन्छ? |cooking| Propane and butane ~ प्रोपेन र ब्युटेन | Hydrogen ~ हाइड्रोजन | Ozone ~ ओजोन
Why is a smell added to cooking gas? ~ पकाउने ग्यासमा गन्ध किन थपिन्छ? |nose| So leaks are noticed ~ चुहावट थाहा पाउन | To taste better ~ स्वाद बढाउन | To burn blue ~ निलो बल्न`}),
wk('Alkenes and alkynes ~ अल्किन र अल्काइन','Double and triple bonds open up and add atoms. ~ दोहोरो र तेहोरो बन्ध खुलेर परमाणु थपिन्छ।','banana',{m:[
 pairs([['Ethene + H₂','इथिन + H₂',['Ethane','इथेन']],['Ethene + Br₂','इथिन + Br₂',['Dibromoethane','डाइब्रोमोइथेन']],['Ethene + HBr','इथिन + HBr',['Bromoethane','ब्रोमोइथेन']],['Ethene + H₂O','इथिन + H₂O',['Ethanol','इथानोल']]],e=>`What does ${e.toLowerCase().replace('h₂o','H₂O').replace('h₂','H₂').replace('br₂','Br₂').replace('hbr','HBr')} give?`,k=>`${k} बाट के बन्छ?`,'test-tube')],s:`
Which one is an alkene? ~ अल्किन कुन हो? | C₂H₄, C₃H₆, C₄H₈ | CₙH₂ₙ has a double bond. ~ CₙH₂ₙ मा दोहोरो बन्ध हुन्छ।
Which one is an alkyne? ~ अल्काइन कुन हो? | C₂H₂, C₃H₄, C₄H₆ | CₙH₂ₙ₋₂ has a triple bond. ~ CₙH₂ₙ₋₂ मा तेहोरो बन्ध हुन्छ।
Which one is an alkane? ~ अल्केन कुन हो? | C₂H₆, C₃H₈, C₄H₁₀ | CₙH₂ₙ₊₂ has single bonds only. ~ CₙH₂ₙ₊₂ मा एकल बन्ध मात्र हुन्छ।`,f:`
Bromine water loses its colour with... ~ ब्रोमिन पानीको रङ केले उडाउँछ? |test-tube| Ethene ~ इथिन | Ethane ~ इथेन | Methane ~ मिथेन
Heating ethanol with concentrated H₂SO₄ gives... ~ इथानोललाई गाढा H₂SO₄ सँग तताउँदा के आउँछ? |fire| Ethene ~ इथिन | Methane ~ मिथेन | Chlorine ~ क्लोरिन
Calcium carbide and water give... ~ क्याल्सियम कार्बाइड र पानीले के दिन्छन्? |droplet| Ethyne ~ इथाइन | Ethene ~ इथिन | Methane ~ मिथेन
Which gas ripens fruit? ~ फल पकाउने ग्यास कुन हो? |banana| Ethene ~ इथिन | Nitrogen ~ नाइट्रोजन | Helium ~ हिलियम
Markovnikov’s rule: in HBr + propene, H goes to the carbon with... ~ मार्कोभ्निकोभ नियम: HBr + प्रोपिनमा H कुन कार्बनमा जान्छ? || More hydrogen ~ बढी H भएको | Less hydrogen ~ कम H भएको | No hydrogen ~ H नभएको
Many ethene molecules joined make... ~ धेरै इथिन जोडिएर के बन्छ? |shopping-bags| Polythene ~ पोलिथिन | Glass ~ सिसा | Paper ~ कागज
Oxygen and ethyne burn hot enough to... ~ अक्सिजन र इथाइनको ज्वालाले के गर्न सकिन्छ? |fire| Weld metal ~ धातु जोड्न | Make ice ~ बरफ बनाउन | Grow rice ~ धान उमार्न
Ozone followed by water and zinc splits... ~ ओजोन अनि पानी र जिङ्कले केलाई टुक्र्याउँछ? || The double bond ~ दोहोरो बन्ध | All C−H bonds ~ सबै C−H बन्ध | Nothing ~ केही पनि`}),
wk('Benzene ~ बेन्जिन र सुगन्धित हाइड्रोकार्बन','Six carbons in a ring with shared electrons. It prefers to swap, not add. ~ छ कार्बनको घेरा, साझा इलेक्ट्रोन। थप्नेभन्दा साट्ने मन पराउँछ।','gear',{f:`
What is the formula of benzene? ~ बेन्जिनको सूत्र कुन हो? || C₆H₆ | C₆H₁₂ | C₆H₁₄
Who first drew benzene as a ring? ~ बेन्जिनलाई घेरा रूपमा पहिले कसले बनाए? || Kekulé ~ केकुले | Dalton ~ डाल्टन | Newton ~ न्युटन
All C−C bonds in benzene are... ~ बेन्जिनका सबै C−C बन्ध कस्ता हुन्छन्? || Equal in length ~ बराबर लम्बाइका | Three long, three short ~ तीन लामा, तीन छोटा | Triple bonds ~ तेहोरो बन्ध
Hückel’s rule: aromatic rings have how many pi electrons? ~ हुकेल नियम: सुगन्धित घेरामा पाई इलेक्ट्रोन कति हुन्छन्? || 4n + 2 | 4n | 2n
How many pi electrons has benzene? ~ बेन्जिनमा कति पाई इलेक्ट्रोन हुन्छन्? || 6 | 4 | 12
Benzene with HNO₃ and H₂SO₄ gives... ~ बेन्जिन, HNO₃ र H₂SO₄ बाट के बन्छ? |test-tube| Nitrobenzene ~ नाइट्रोबेन्जिन | Chlorobenzene ~ क्लोरोबेन्जिन | Phenol ~ फिनोल
Benzene, CH₃Cl and AlCl₃ give... ~ बेन्जिन, CH₃Cl र AlCl₃ बाट के बन्छ? |test-tube| Toluene ~ टोलुइन | Aniline ~ एनिलिन | Hexane ~ हेक्सेन
That reaction with AlCl₃ is named after... ~ AlCl₃ सँगको त्यो प्रतिक्रिया कसको नामबाट चिनिन्छ? || Friedel and Crafts ~ फ्रिडेल र क्राफ्ट्स | Watson and Crick ~ वाट्सन र क्रिक | Boyle ~ बोयल
Three molecules of ethyne in a red-hot tube make... ~ रातो तातो नलीमा इथाइनका तीन अणुबाट के बन्छ? |fire| Benzene ~ बेन्जिन | Ethane ~ इथेन | Water ~ पानी
Benzene mostly does which reaction? ~ बेन्जिनले प्रायः कुन प्रतिक्रिया गर्छ? || Electrophilic substitution ~ इलेक्ट्रोफिलिक प्रतिस्थापन | Addition ~ योगात्मक | Neutralisation ~ उदासीनीकरण
−CH₃ and −OH on the ring send new groups to... ~ घेराका −CH₃ र −OH ले नयाँ समूह कहाँ पठाउँछन्? || Ortho and para ~ अर्थो र प्यारा | Meta ~ मेटा | Nowhere ~ कतै पठाउँदैनन्
−NO₂ on the ring sends new groups to... ~ घेराको −NO₂ ले नयाँ समूह कहाँ पठाउँछ? || Meta ~ मेटा | Ortho and para ~ अर्थो र प्यारा | Nowhere ~ कतै पठाउँदैन
Why should you not breathe benzene? ~ बेन्जिन किन सास फेरेर लिनु हुँदैन? |skull| It can cause cancer ~ क्यान्सर हुन सक्छ | It is too cold ~ धेरै चिसो छ | It is loud ~ चर्को आवाज आउँछ`}),
wk('Factories and fertilisers ~ आधुनिक रसायन उद्योग र मल','Haber: ammonia. Ostwald: nitric acid. Contact: sulphuric acid. Solvay: soda. ~ हेबर: अमोनिया। ओस्टवाल्ड: नाइट्रिक अम्ल। कन्ट्याक्ट: सल्फ्युरिक अम्ल। सोल्भे: सोडा।','factory',{m:[
 pairs([['Haber process','हेबर विधि',['Ammonia','अमोनिया']],['Ostwald process','ओस्टवाल्ड विधि',['Nitric acid','नाइट्रिक अम्ल']],['Contact process','कन्ट्याक्ट विधि',['Sulphuric acid','सल्फ्युरिक अम्ल']],['Solvay process','सोल्भे विधि',['Sodium carbonate','सोडियम कार्बोनेट']],['Diaphragm cell','डायाफ्राम सेल',['Sodium hydroxide','सोडियम हाइड्रोक्साइड']]],e=>`What does the ${e} make?`.replace('Diaphragm','diaphragm').replace('Contact','contact'),k=>`${k}बाट के बनाइन्छ?`,'factory'),
 pairs([['Haber process','हेबर विधि',['Iron','फलाम']],['Ostwald process','ओस्टवाल्ड विधि',['Platinum','प्लाटिनम']],['Contact process','कन्ट्याक्ट विधि',['V₂O₅','V₂O₅']]],e=>`Which catalyst does the ${e} use?`.replace('Contact','contact'),k=>`${k}मा कुन उत्प्रेरक प्रयोग हुन्छ?`,'factory')],s:`
Which fertiliser gives nitrogen? ~ नाइट्रोजन दिने मल कुन हो? | Urea ~ युरिया, Ammonium sulphate ~ अमोनियम सल्फेट, Ammonium nitrate ~ अमोनियम नाइट्रेट | N makes leaves grow. ~ N ले पात बढाउँछ।
Which fertiliser gives phosphorus? ~ फस्फोरस दिने मल कुन हो? | Super phosphate ~ सुपर फस्फेट, Bone meal ~ हड्डीको धुलो | P makes strong roots. ~ P ले जरा बलियो बनाउँछ।
Which fertiliser gives potassium? ~ पोटासियम दिने मल कुन हो? | Potassium chloride ~ पोटासियम क्लोराइड, Potassium sulphate ~ पोटासियम सल्फेट, Wood ash ~ खरानी | K keeps plants healthy. ~ K ले बिरुवा स्वस्थ राख्छ।`,f:`
In DAP the letters stand for... ~ DAP मलको पूरा नाम के हो? |seedling| Diammonium phosphate ~ डाइअमोनियम फस्फेट | Double air pump ~ डबल एयर पम्प | Dry apple powder ~ सुकेको स्याउको धुलो
SO₃ is dissolved in concentrated H₂SO₄ and not in water because... ~ SO₃ लाई पानीमा होइन, गाढा H₂SO₄ मा किन घोलिन्छ? |fog| Water makes an acid mist ~ पानीमा अम्लको कुहिरो बन्छ | Water is costly ~ पानी महँगो छ | SO₃ is heavy ~ SO₃ गह्रौँ छ
Too much fertiliser washed into a lake causes... ~ धेरै मल बगेर तालमा पुग्दा के हुन्छ? |fish| Too many algae, dying fish ~ लेउ बढ्छ, माछा मर्छन् | Cleaner water ~ पानी झन् सफा | More snow ~ हिउँ बढी
NPK 20:20:0 has no... ~ NPK 20:20:0 मा के हुँदैन? |seedling| Potassium ~ पोटासियम | Nitrogen ~ नाइट्रोजन | Phosphorus ~ फस्फोरस`})
];
}
