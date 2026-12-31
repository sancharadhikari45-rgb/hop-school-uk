/* NEPAL CLASS 12 PHYSICS, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of the government physics curriculum for Class 12. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(112,'physics'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const mps = x => [`${x} m/s`,`${x} मि./से.`];
/* names and a line of meaning, asked both ways */
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* first two wrong answers that differ */
const c = (t,a,w,h,pic) => { const s = new Set([String(a)]); return q(t,a,w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),h,pic) };

const neg = x => x < 0 ? `−${-x}` : `${x}`;
const U = k => String(k).split('').map(d => d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sg = x => x < 0 ? ` − ${-x}` : ` + ${x}`;
const N = x => [`${x} N`,`${x} न्युटन`], V = x => [`${x} V`,`${x} भोल्ट`], A = x => [`${x} A`,`${x} एम्पियर`], O = x => [`${x} Ω`,`${x} ओम`], pct = x => `${x}%`;

const J = x => [`${x} J`,`${x} जुल`], Pa = x => [`${x} Pa`,`${x} पास्कल`], cmm = x => [`${x} cm`,`${x} सेमी`], kg = x => [`${x} kg`,`${x} किलो`];
/* the same thing asked the other way: which name goes with this answer */
const back2 = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[2][0]),k(a[2][1])],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const unit = (e,k) => x => [`${x} ${e}`,`${x} ${k}`], m = unit('m','मि.'), acc = unit('m/s²','मि./से.²'), W = unit('W','वाट'), C = unit('C','कुलम्ब'), sec = unit('s','से.'), cg = x => `${x} °C`, K = x => `${x} K`, uF = x => `${x} µF`;
const f2 = (x,p=1) => String(+x.toFixed(p));

const Hz = unit('Hz','हर्ज'), cm1 = unit('cm','सेमी'), deg = x => `${x}°`, T1 = unit('T','टेस्ला'), eV = unit('eV','इलेक्ट्रोन भोल्ट'), dB = unit('dB','डेसिबल');
COURSE[112].physics = [
/* ---- first term ---- */
wk('Turning motion ~ घूर्णन चाल','v = ωr. Every point turns through the same angle. ~ v = ωr। हरेक बिन्दु उही कोणले घुम्छ।','ferris-wheel',{m:[
 ()=>{const w=R(2,9),r=R(1,5);return n([`A wheel turns at ${w} rad/s. How fast moves a point ${r} m from the centre?`,`पाङ्ग्रा ${w} RAD/s ले घुम्छ। केन्द्रबाट ${r} मि. टाढाको बिन्दुको वेग कति?`],w*r,[1,w,2],[`v = ωr = ${w} × ${r} = ${w*r}`],'ferris-wheel',mps)},
 ()=>{const a=R(2,6),t=R(2,6),w=R(0,5);return n([`A wheel at ${w} rad/s speeds up by ${a} rad/s² for ${t} s. What is its new speed in rad/s?`,`${w} RAD/s को पाङ्ग्रा ${a} RAD/s² ले ${t} से. बढ्यो। नयाँ कोणीय वेग कति?`],w+a*t,[1,2,t],[`ω = ${w} + ${a} × ${t} = ${w+a*t}`],'wheel')},
 ()=>{const a=2*R(1,5),t=R(2,6);return n([`From rest, angular acceleration ${a} rad/s². What angle in ${t} s, in rad?`,`स्थिरबाट कोणीय प्रवेग ${a} RAD/s²। ${t} से. मा कति RAD घुम्छ?`],a*t*t/2,[a,2,5],[`θ = ½αt² = ½ × ${a} × ${t*t} = ${a*t*t/2}`],'wheel')},
 pairs([['Distance','दूरी',['Angle','कोण']],['Velocity','वेग',['Angular velocity','कोणीय वेग']],['Force','बल',['Torque','टर्क']],['Mass','पिण्ड',['Moment of inertia','जडत्व आघूर्ण']],['Momentum','संवेग',['Angular momentum','कोणीय संवेग']]],e=>`In turning motion, what plays the part of ${e.toLowerCase()}?`,k=>`घूर्णनमा ${k}को काम केले गर्छ?`,'clockwise-vertical-arrows')],f:`
One full turn is how many radians? ~ एक पूरा फन्को कति रेडियन हो? || 2π | π | 360
On a turning disc, which point moves fastest? ~ घुम्ने चक्कामा कुन बिन्दु सबैभन्दा छिटो चल्छ? |optical-disk| One at the rim ~ किनारको | One near the centre ~ केन्द्रनजिकको | All the same ~ सबै बराबर
The unit of angular velocity is... ~ कोणीय वेगको एकाइ के हो? || RAD/s | m/s | N m`}),
wk('Moment of inertia and torque ~ जडत्व आघूर्ण र टर्क','I = Σmr². Torque = I × α. ~ I = Σmr²। टर्क = I × α।','wheel',{m:[
 ()=>{const m1=R(1,9),r=R(1,5);return n([`A ${m1} kg ball turns ${r} m from the axis. What is I in kg m²?`,`${m1} किलोको बल अक्षबाट ${r} मि. मा घुम्छ। I कति (kg m²)?`],m1*r*r,[1,m1,2],[`I = mr² = ${m1} × ${r*r} = ${m1*r*r}`],'basketball')},
 ()=>{const I=R(2,9),a=R(2,9);return n([`I = ${I} kg m² and α = ${a} rad/s². What is the torque in N m?`,`I = ${I} kg m² र α = ${a} RAD/s²। टर्क कति (N m)?`],I*a,[1,I,a],[`τ = Iα = ${I} × ${a} = ${I*a}`],'wrench')},
 ()=>{const F=R(5,20),d=pick([2,3,4,5]);return n([`A ${F} N push acts ${d} m from the hinge, at right angles. What is the torque in N m?`,`कब्जाबाट ${d} मि. मा ${F} N को लम्ब धक्का लाग्यो। टर्क कति (N m)?`],F*d,[1,F,d],[`τ = Fr = ${F} × ${d} = ${F*d}`],'door')},
 ()=>{const I=2*R(1,6),w=R(2,8);return n([`I = ${I} kg m² and ω = ${w} rad/s. What is the turning energy?`,`I = ${I} kg m² र ω = ${w} RAD/s। घूर्णन गतिज ऊर्जा कति?`],I*w*w/2,[I,2,5],[`½Iω² = ½ × ${I} × ${w*w} = ${I*w*w/2}`],'wheel',J)},
 pairs([['Rod about its middle','बिचमा अक्ष भएको डन्डी',['ML²/12','ML²/12']],['Rod about one end','छेउमा अक्ष भएको डन्डी',['ML²/3','ML²/3']],['Ring about its centre','औँठी',['MR²','MR²']],['Solid disc','ठोस चक्का',['MR²/2','MR²/2']],['Solid ball','ठोस गोला',['2MR²/5','2MR²/5']]],e=>`${e}: what is its moment of inertia?`,k=>`${k}: जडत्व आघूर्ण कति?`,'wheel')],f:`
Why is a door handle far from the hinge? ~ ढोकाको ह्यान्डल कब्जाबाट किन टाढा हुन्छ? |door| More torque for the same push ~ उही धक्कामा बढी टर्क | It looks nice ~ राम्रो देखिन | Less wood is used ~ काठ कम लाग्न
Same mass, same radius: which has more moment of inertia? ~ पिण्ड र अर्धव्यास उही: कसको जडत्व आघूर्ण बढी? || A ring ~ औँठी | A solid disc ~ ठोस चक्का | A solid ball ~ ठोस गोला
The radius of gyration k is given by... ~ घूर्णन त्रिज्या k कुनबाट निस्कन्छ? || I = Mk² | I = M/k | I = Mk`}),
wk('Angular momentum ~ कोणीय संवेग','No outside torque: Iω stays the same. ~ बाहिरी टर्क नभए Iω स्थिर रहन्छ।','ice-skate',{m:[
 ()=>{const I=R(2,9),w=R(2,12);return n([`I = ${I} kg m² and ω = ${w} rad/s. What is the angular momentum in kg m²/s?`,`I = ${I} kg m² र ω = ${w} RAD/s। कोणीय संवेग कति (kg m²/s)?`],I*w,[1,I,w],[`L = Iω = ${I} × ${w} = ${I*w}`],'ice-skate')},
 ()=>{const w=R(2,8),k=R(2,4);return n([`A skater at ${w} rad/s pulls in the arms. I becomes 1/${k}. What is the new ω in rad/s?`,`${w} RAD/s ले घुमेको खेलाडीले हात खुम्च्यायो। I 1/${k} भयो। नयाँ ω कति?`],w*k,[1,2,w],[['Iω stays the same.','Iω स्थिर रहन्छ।'],`${w} × ${k} = ${w*k}`],'ice-skate')},
 ()=>{const t=R(2,9),w=R(2,9);return n([`A motor gives ${t} N m at ${w} rad/s. What is its power?`,`मोटरले ${w} RAD/s मा ${t} N m टर्क दिन्छ। सामर्थ्य कति?`],t*w,[1,t,w],[`P = τω = ${t} × ${w} = ${t*w}`],'gear',W)},
 ()=>{const t=R(2,9),a=R(2,9);return n([`A torque of ${t} N m turns a wheel ${a} rad. How much work?`,`${t} N m टर्कले पाङ्ग्रा ${a} RAD घुमायो। कार्य कति?`],t*a,[1,t,a],[`W = τθ = ${t} × ${a} = ${t*a}`],'wheel',J)}],f:`
Why does a diver curl up in the air? ~ गोताखोर हावामा किन खुम्चिन्छ? |water-wave| To spin faster ~ छिटो घुम्न | To fall slower ~ ढिलो खस्न | To get lighter ~ हलुका हुन
A planet moves fastest when it is... ~ ग्रह कहिले सबैभन्दा छिटो चल्छ? |ringed-planet| Nearest the Sun ~ सूर्यको नजिक हुँदा | Farthest from the Sun ~ सूर्यबाट टाढा हुँदा | Always the same ~ सधैँ उही
Torque is the rate of change of... ~ टर्क केको परिवर्तन दर हो? || Angular momentum ~ कोणीय संवेग | Angle ~ कोण | Mass ~ पिण्ड
A helicopter needs a tail rotor so that the body... ~ हेलिकोप्टरमा पुच्छर पङ्खा किन चाहिन्छ? |helicopter| Does not spin ~ ढाँचा नघुमोस् भनेर | Looks longer ~ लामो देखियोस् भनेर | Makes less wind ~ हावा कम होस् भनेर
A ball rolls down a slope. Its energy is... ~ बल भिरालोमा गुड्छ। यसको ऊर्जा कस्तो हुन्छ? |soccer-ball| Moving and turning energy ~ रेखीय र घूर्णन दुवै | Only moving energy ~ रेखीय मात्र | Only heat ~ ताप मात्र`}),
wk('Simple harmonic motion ~ सरल आवर्त चाल','In SHM the pull back grows with the distance: a = −ω²x. ~ विस्थापन बढे फर्काउने बल पनि बढ्छ: a = −ω²x।','water-wave',{m:[
 ()=>{const T=pick([.1,.2,.25,.5,2,4,5]);return c([`The time for one swing is ${T} s. What is the frequency?`,`एक दोलनको समय ${T} से. छ। आवृत्ति कति?`],Hz(f2(1/T,2)),[Hz(f2(T*T+1,2)),Hz(f2(1/T+1,2)),Hz(f2(T*3,2))],[`f = 1 ÷ ${T} = ${f2(1/T,2)}`],'stopwatch')},
 ()=>{const w=R(2,9),a=R(2,9);return n([`ω = ${w} rad/s and amplitude ${a} cm. What is the greatest speed in cm/s?`,`ω = ${w} RAD/s र आयाम ${a} सेमी। अधिकतम वेग कति (cm/s)?`],w*a,[1,w,a],[`ωA = ${w} × ${a} = ${w*a}`],'water-wave')},
 ()=>{const w=R(2,6),a=R(2,6);return n([`ω = ${w} rad/s and amplitude ${a} cm. What is the greatest acceleration in cm/s²?`,`ω = ${w} RAD/s र आयाम ${a} सेमी। अधिकतम प्रवेग कति (cm/s²)?`],w*w*a,[1,w,a],[`ω²A = ${w*w} × ${a} = ${w*w*a}`],'water-wave')},
 ()=>{const [x,y,A]=pick([[3,4,5],[6,8,10],[5,12,13],[4,3,5],[8,6,10]]),w=R(1,4);return n([`Amplitude ${A} cm, ω = ${w} rad/s. What is the speed at x = ${x} cm, in cm/s?`,`आयाम ${A} सेमी, ω = ${w} RAD/s। x = ${x} सेमी मा वेग कति (cm/s)?`],w*y,[1,2,w],[`v = ω√(A² − x²) = ${w} × √(${A*A} − ${x*x}) = ${w*y}`],'water-wave')}],s:`
Which is greatest at the middle of the swing? ~ दोलनको बिचमा सबैभन्दा बढी के हुन्छ? | Speed ~ वेग, Kinetic energy ~ गतिज ऊर्जा | The pull is zero there and it moves fastest. ~ त्यहाँ फर्काउने बल शून्य र चाल सबैभन्दा छिटो हुन्छ।
Which is greatest at the end of the swing? ~ दोलनको छेउमा सबैभन्दा बढी के हुन्छ? | Acceleration ~ प्रवेग, Potential energy ~ स्थितिज ऊर्जा, Pull back ~ फर्काउने बल | It stops there for a moment. ~ त्यहाँ एक क्षण रोकिन्छ।`,f:`
Which one is SHM? ~ सरल आवर्त चाल कुन हो? || A small swing of a pendulum ~ पेन्डुलमको सानो दोलन | A bus going uphill ~ उकालो जाने बस | A falling stone ~ खस्दै गरेको ढुङ्गा
The total energy in SHM is... ~ सरल आवर्त चालमा जम्मा ऊर्जा कस्तो हुन्छ? || The same all the time ~ सधैँ उही | Zero in the middle ~ बिचमा शून्य | Zero at the ends ~ छेउमा शून्य`}),
wk('Pendulums, springs and resonance ~ पेन्डुलम, स्प्रिङ र अनुनाद','T = 2π√(l/g) and T = 2π√(m/k). ~ T = 2π√(l/g) र T = 2π√(m/k)।','mantelpiece-clock',{m:[
 ()=>{const k=R(2,5);return n([`A pendulum is made ${k*k} times longer. Its period becomes how many times longer?`,`पेन्डुलम ${k*k} गुणा लामो बनाइयो। दोलन समय कति गुणा हुन्छ?`],k,[1,2,3],[`√${k*k} = ${k}`],'mantelpiece-clock')},
 ()=>{const k=R(2,5);return n([`The mass on a spring becomes ${k*k} times bigger. The period becomes how many times longer?`,`स्प्रिङको पिण्ड ${k*k} गुणा भयो। दोलन समय कति गुणा हुन्छ?`],k,[1,2,3],[`√${k*k} = ${k}`],'paperclip')},
 ()=>{const k=R(2,20)*10,x=pick([2,5,10]);return c([`A spring has k = ${k} N/m. What force stretches it ${x} cm?`,`स्प्रिङको k = ${k} N/m छ। ${x} सेमी तन्काउन कति बल चाहिन्छ?`],N(f2(k*x/100)),[N(k*x),N(f2(k*x/100+2)),N(f2(k/x+1))],[`F = kx = ${k} × ${x/100} = ${f2(k*x/100)}`],'paperclip')},
 ()=>{const m1=R(1,8),r=pick([2,3,4,5]);return n([`m = ${m1} kg on a spring with k = ${m1*r*r} N/m. What is ω in rad/s?`,`m = ${m1} किलो, स्प्रिङको k = ${m1*r*r} N/m। ω कति (RAD/s)?`],r,[1,2,3],[`ω = √(k/m) = √${r*r} = ${r}`],'paperclip')}],s:`
Which one is damping at work? ~ अवमन्दन कुन हो? | A car shock absorber ~ गाडीको सक, A swing slowly stopping ~ बिस्तारै रोकिने पिङ, A door closer ~ ढोका बन्द गर्ने यन्त्र | Friction takes energy away. ~ घर्षणले ऊर्जा घटाउँछ।
Which one is resonance at work? ~ अनुनाद कुन हो? | Tuning a radio ~ रेडियो मिलाउनु, A glass broken by a singer ~ गायकको स्वरले फुटेको गिलास, Pushing a swing in time ~ ताल मिलाएर पिङ धकेल्नु | The push matches the natural frequency. ~ धक्का प्राकृतिक आवृत्तिसँग मिल्छ।`,f:`
Does a heavier bob change the period of a pendulum? ~ भारी गोली राख्दा पेन्डुलमको समय फेरिन्छ? || No ~ फेरिँदैन | Yes, it doubles ~ दोब्बर हुन्छ | Yes, it halves ~ आधा हुन्छ
On the Moon, a pendulum clock runs... ~ चन्द्रमामा पेन्डुलम घडी कस्तो चल्छ? |full-moon| Slower ~ ढिलो | Faster ~ छिटो | The same ~ उस्तै
Why do soldiers break step on a bridge? ~ पुलमा सिपाही किन ताल तोडेर हिँड्छन्? |bridge-at-night| To avoid resonance ~ अनुनाद रोक्न | To rest ~ आराम गर्न | To look at the river ~ नदी हेर्न
A pendulum that takes 2 s for a full swing is called a... ~ एक दोलनमा 2 से. लाग्ने पेन्डुलमलाई के भनिन्छ? || Second’s pendulum ~ सेकेन्ड पेन्डुलम | Minute pendulum ~ मिनेट पेन्डुलम | Broken pendulum ~ बिग्रेको पेन्डुलम`}),
wk('Surface tension ~ पृष्ठ तनाव','The skin of a liquid pulls itself small. ~ तरलको सतह खुम्चिन खोज्छ।','droplet',{m:[
 ()=>{const L=R(2,9),t=pick([.05,.07,.03,.06]);return c([`Surface tension is ${t} N/m. What force acts along a ${L} m line on the surface?`,`पृष्ठ तनाव ${t} N/m छ। सतहको ${L} मि. लामो रेखामा बल कति?`],N(f2(t*L,2)),[N(f2(t*L*2,2)),N(f2(t*L+.13,2))],[`F = TL = ${t} × ${L} = ${f2(t*L,2)}`],'droplet')},
 ()=>{const k=R(2,5);return n([`Water rises ${k*4} mm in a tube. How high in a tube twice as wide, in mm?`,`नलीमा पानी ${k*4} मिमि चढ्छ। दोब्बर चौडा नलीमा कति मिमि चढ्छ?`],k*2,[1,2,k*4],[['Height goes down as the width goes up.','चौडाइ बढे उचाइ घट्छ।'],`${k*4} ÷ 2 = ${k*2}`],'test-tube')},
 pairs([['Drop of liquid','तरलको थोपा',['2T/r','2T/r']],['Soap bubble','साबुनको फोका',['4T/r','4T/r']],['Flat surface','समतल सतह',['0','0']]],e=>`${e}: what is the extra pressure inside?`,k=>`${k}: भित्र बढी चाप कति हुन्छ?`,'soap')],s:`
Which one is caused by surface tension? ~ पृष्ठ तनावले हुने कुन हो? | A round raindrop ~ गोलो पानीको थोपा, An insect walking on water ~ पानीमा हिँड्ने कीरा, A needle floating on water ~ पानीमा अडिएको सियो | The surface acts like a stretched skin. ~ सतह तन्किएको छालाजस्तो हुन्छ।
Which one is capillary rise? ~ केशिकत्व कुन हो? | Oil rising in a wick ~ बत्तीमा तेल चढ्नु, Ink soaking into paper ~ कागजले मसी सोस्नु, A towel drying you ~ तौलियाले पानी सोस्नु | Liquid climbs in thin gaps. ~ साँघुरो ठाउँमा तरल चढ्छ।`,f:`
Why is a drop round? ~ थोपा किन गोलो हुन्छ? |droplet| A ball has the least surface ~ गोलाको सतह सबैभन्दा कम हुन्छ | Air pushes it ~ हावाले धकेल्छ | Water is heavy ~ पानी गह्रौँ हुन्छ
What does soap do to the surface tension of water? ~ साबुनले पानीको पृष्ठ तनावलाई के गर्छ? |soap| Lowers it ~ घटाउँछ | Raises it ~ बढाउँछ | Nothing ~ केही गर्दैन
Mercury in a glass tube goes... ~ काँचको नलीमा पारो कता जान्छ? |thermometer| Down ~ तल | Up ~ माथि | Sideways ~ छेउतिर
If the contact angle is less than 90°, the liquid... ~ सम्पर्क कोण 90° भन्दा कम भए तरलले... || Wets the glass ~ काँच भिजाउँछ | Does not wet it ~ भिजाउँदैन | Boils ~ उम्लिन्छ`}),
wk('Flowing liquids ~ तरलको बहाव','Narrow pipe, faster flow, lower pressure. ~ साँघुरो नली, छिटो बहाव, कम चाप।','water-wave',{m:[
 ()=>{const a=R(2,5),v=R(1,6);return n([`Water moves at ${v} m/s in a pipe. The pipe narrows to 1/${a} of its area. What is the new speed?`,`नलीमा पानी ${v} मि./से. ले बग्छ। क्षेत्रफल 1/${a} भयो। नयाँ वेग कति?`],a*v,[1,a,2],[`A₁v₁ = A₂v₂`,`${v} × ${a} = ${a*v}`],'potable-water',mps)},
 ()=>{const k=R(2,3);return n([`A thin pipe gets ${k} times wider in radius. The flow grows how many times?`,`पातलो नलीको अर्धव्यास ${k} गुणा भयो। बहाव कति गुणा बढ्छ?`],k**4,[1,2,k],[['Poiseuille: flow goes with r⁴.','पोइजोइल: बहाव r⁴ सँग बढ्छ।'],`${k}⁴ = ${k**4}`],'droplet')},
 ()=>{const k=R(2,5);return n([`A ball in oil has ${k} times the radius. Its steady speed becomes how many times bigger?`,`तेलमा खस्ने गोलीको अर्धव्यास ${k} गुणा भयो। अन्तिम वेग कति गुणा हुन्छ?`],k*k,[1,2,k],[['It goes with r².','यो r² सँग बढ्छ।'],`${k}² = ${k*k}`],'oil-drum')},
 ()=>{const h=pick([5,20,45,80]);return n([`A tank has a hole ${h} m below the top of the water. g = 10. How fast does water rush out?`,`ट्याङ्कीमा पानीको सतहबाट ${h} मि. तल प्वाल छ। g = 10। पानी कति वेगले निस्कन्छ?`],Math.sqrt(20*h),[5,2,10],[`v = √(2gh) = √${20*h} = ${Math.sqrt(20*h)}`],'potable-water',mps)}],f:`
Which one is most viscous? ~ सबैभन्दा बाक्लो (श्यान) तरल कुन हो? |honey-pot| Honey ~ मह | Water ~ पानी | Petrol ~ पेट्रोल
Bernoulli’s equation is really about keeping... ~ बर्नौलीको समीकरण केको संरक्षण हो? || Energy ~ ऊर्जा | Charge ~ चार्ज | Colour ~ रङ
The equation of continuity is about keeping... ~ निरन्तरताको समीकरण केको संरक्षण हो? || Mass ~ पिण्ड | Heat ~ ताप | Sound ~ ध्वनि
Why does a wing lift a plane? ~ पखेटाले विमान किन उठाउँछ? |airplane| Lower pressure above the wing ~ पखेटामाथि कम चाप | The wing is hot ~ पखेटा तातो भएर | Air is heavy above ~ माथिको हावा गह्रौँ भएर
Stokes’ law gives the drag on a... ~ स्टोक्सको नियमले केमाथिको अवरोध बल दिन्छ? || Small ball in a liquid ~ तरलमा सानो गोली | Car on a road ~ सडकको गाडी | Ray of light ~ प्रकाशको किरण
When a hot liquid flows, its viscosity is usually... ~ तरल तात्दा श्यानता प्रायः के हुन्छ? || Lower ~ घट्छ | Higher ~ बढ्छ | Zero ~ शून्य हुन्छ
The Reynolds number tells if flow is... ~ रेनोल्ड्स सङ्ख्याले बहाव कस्तो छ भन्छ? || Smooth or rough ~ सुव्यवस्थित वा छचल्किएको | Hot or cold ~ तातो वा चिसो | Salt or sweet ~ नुनिलो वा गुलियो`}),
wk('First law of thermodynamics ~ तापगतिकीको पहिलो नियम','Heat in = rise in inner energy + work done: Q = ΔU + W. ~ दिइएको ताप = भित्री ऊर्जा वृद्धि + कार्य: Q = ΔU + W।','fire',{m:[
 ()=>{const w=R(1,9)*10,u=R(1,9)*10;return n([`A gas takes ${w+u} J of heat and does ${w} J of work. How much does its inner energy rise?`,`ग्यासले ${w+u} J ताप लियो र ${w} J कार्य गर्‍यो। भित्री ऊर्जा कति बढ्यो?`],u,[5,10,20],[`ΔU = ${w+u} − ${w} = ${u}`],'fire',J)},
 ()=>{const w=R(1,9)*10,u=R(1,9)*10;return n([`A gas does ${w} J of work and its inner energy rises ${u} J. How much heat came in?`,`ग्यासले ${w} J कार्य गर्‍यो र भित्री ऊर्जा ${u} J बढ्यो। कति ताप दिइयो?`],w+u,[5,10,20],[`Q = ${u} + ${w} = ${u+w}`],'fire',J)},
 ()=>{const p=R(1,5),v=R(1,6);return n([`A gas at ${p}00 kPa grows by ${v} L. How much work does it do?`,`${p}00 kPa चापमा ग्यास ${v} लिटर फैलियो। कति कार्य भयो?`],p*100*v,[50,100,p*100],[`W = PΔV = ${p*100} × ${v} = ${p*100*v}`],'balloon',J)},
 pairs([['Isothermal','समतापीय',['Temperature','तापक्रम']],['Isobaric','समचापीय',['Pressure','चाप']],['Isochoric','समआयतनिक',['Volume','आयतन']],['Adiabatic','रुद्धोष्म',['No heat goes in or out','ताप आवतजावत हुँदैन']]],e=>`${e} change: what stays the same?`,k=>`${k} प्रक्रियामा के स्थिर रहन्छ?`,'balloon')],f:`
In an isochoric change, the work done is... ~ समआयतनिक प्रक्रियामा कार्य कति हुन्छ? || Zero ~ शून्य | The most ~ सबैभन्दा धेरै | Equal to P ~ P बराबर
For an ideal gas, Cp − Cv equals... ~ आदर्श ग्यासमा Cp − Cv केसँग बराबर हुन्छ? || R | 0 | γ
Why is Cp bigger than Cv? ~ Cp किन Cv भन्दा ठुलो हुन्छ? || Some heat does work ~ केही तापले कार्य गर्छ | The gas gets heavier ~ ग्यास गह्रौँ हुन्छ | Volume is fixed ~ आयतन स्थिर हुन्छ
In a full cycle, the change of inner energy is... ~ एक पूरा चक्रमा भित्री ऊर्जाको परिवर्तन कति हुन्छ? || Zero ~ शून्य | Q | W
The inner energy of an ideal gas depends only on... ~ आदर्श ग्यासको भित्री ऊर्जा केमा मात्र भर पर्छ? |thermometer| Temperature ~ तापक्रम | Colour ~ रङ | The shape of the box ~ भाँडाको आकार`}),
wk('Gases: slow and sudden changes ~ समतापीय र रुद्धोष्म परिवर्तन','Slow: PV is fixed. Sudden: PVᵞ is fixed. ~ बिस्तारै: PV स्थिर। अचानक: PVᵞ स्थिर।','balloon',{m:[
 ()=>{const k=R(2,5),p=R(1,6);return n([`At constant temperature a gas at ${p} atm is squeezed to 1/${k} of its volume. What is the new pressure in atm?`,`तापक्रम स्थिर राखी ${p} ATM को ग्यास 1/${k} आयतनमा खाँदियो। नयाँ चाप कति ATM?`],p*k,[1,k,2],[`P₁V₁ = P₂V₂`,`${p} × ${k} = ${p*k}`],'balloon')},
 pairs([['Helium','हिलियम',['1.67','1.67']],['Oxygen','अक्सिजन',['1.40','1.40']],['Carbon dioxide','कार्बन डाइअक्साइड',['1.33','1.33']]],e=>`${e}: about what is γ?`,k=>`${k}: γ करिब कति हुन्छ?`,'balloon')],s:`
Which change is adiabatic? ~ रुद्धोष्म परिवर्तन कुन हो? | A tyre bursting ~ टायर पड्कनु, Quick pumping of a bicycle ~ साइकलमा छिटो हावा भर्नु, Sound squeezing the air ~ ध्वनिले हावा खाँद्नु | It is so quick that heat cannot move. ~ यति छिटो हुन्छ कि ताप सर्न पाउँदैन।
Which change is isothermal? ~ समतापीय परिवर्तन कुन हो? | Ice melting at 0 °C ~ 0 °C मा बरफ पग्लनु, Water boiling at 100 °C ~ 100 °C मा पानी उम्लनु, Very slow squeezing of a gas ~ ग्यासलाई अति बिस्तारै खाँद्नु | The temperature does not change. ~ तापक्रम फेरिँदैन।`,f:`
Which curve is steeper on a P–V graph? ~ P–V लेखाचित्रमा कुन वक्र ठाडो हुन्छ? |chart-decreasing| Adiabatic ~ रुद्धोष्म | Isothermal ~ समतापीय | Both the same ~ दुवै उस्तै
When a gas expands suddenly, it... ~ ग्यास अचानक फैलिँदा के हुन्छ? |snowflake| Cools ~ चिसिन्छ | Warms ~ तात्छ | Stays the same ~ उस्तै रहन्छ
Why does a bicycle pump get hot? ~ साइकलको पम्प किन तात्छ? |bicycle| Work squeezes the air ~ कार्यले हावा खाँदिन्छ | The Sun heats it ~ घामले तताउँछ | The rubber burns ~ रबर बल्छ
γ is the ratio... ~ γ कुन अनुपात हो? || Cp ÷ Cv | Cv ÷ Cp | P ÷ V
In an isothermal change of an ideal gas, all the heat becomes... ~ आदर्श ग्यासको समतापीय परिवर्तनमा सबै ताप के बन्छ? || Work ~ कार्य | Inner energy ~ भित्री ऊर्जा | Light ~ प्रकाश
Which slope is γ times the other? ~ कुन वक्रको ढल्काइ अर्कोको γ गुणा हुन्छ? || Adiabatic to isothermal ~ रुद्धोष्म समतापीयको | Isothermal to adiabatic ~ समतापीय रुद्धोष्मको | None ~ कुनै होइन`}),
wk('Heat engines and entropy ~ ताप इन्जिन र एन्ट्रोपी','Efficiency = 1 − T cold ÷ T hot, in kelvin. ~ दक्षता = 1 − चिसो T ÷ तातो T, केल्भिनमा।','locomotive',{m:[
 ()=>{const [h,l]=pick([[400,300],[500,300],[600,300],[500,400],[800,400],[1000,300],[400,200],[600,450]]);return n([`An ideal engine works between ${h} K and ${l} K. What is its efficiency?`,`आदर्श इन्जिन ${h} K र ${l} K बिच चल्छ। दक्षता कति?`],100-l/h*100,[5,10,20],[`1 − ${l}/${h} = ${100-l/h*100}%`],'locomotive',pct)},
 ()=>{const a=R(4,10)*100,e=pick([10,20,25,40]);return n([`An engine takes in ${a} J and is ${e}% efficient. How much work does it do?`,`इन्जिनले ${a} J लिन्छ, दक्षता ${e}% छ। कति कार्य गर्छ?`],a*e/100,[10,20,50],[`${a} × ${e} ÷ 100 = ${a*e/100}`],'locomotive',J)},
 ()=>{const w=R(1,5)*100,k=R(2,5);return n([`A fridge moves ${w*k} J of heat using ${w} J of work. What is its coefficient of performance?`,`फ्रिजले ${w} J कार्यले ${w*k} J ताप निकाल्छ। कार्यसम्पादन गुणाङ्क कति?`],k,[1,2,3],[`${w*k} ÷ ${w} = ${k}`],'ice')},
 ()=>{const T=pick([200,300,400,500]),s=R(2,9);return n([`${T*s} J of heat enters slowly at ${T} K. How much does entropy rise, in J/K?`,`${T} K मा बिस्तारै ${T*s} J ताप पस्यो। एन्ट्रोपी कति बढ्यो (J/K)?`],s,[1,2,3],[`ΔS = Q/T = ${T*s} ÷ ${T} = ${s}`],'fire')}],f:`
Heat by itself flows from... ~ ताप आफैँ कताबाट कता जान्छ? |fire| Hot to cold ~ तातोबाट चिसो | Cold to hot ~ चिसोबाट तातो | Nowhere ~ कतै जाँदैन
Can any engine turn all its heat into work? ~ के कुनै इन्जिनले सबै तापलाई कार्यमा बदल्न सक्छ? || No, never ~ कहिल्यै सक्दैन | Yes, a new one ~ सक्छ, नयाँले | Yes, a big one ~ सक्छ, ठुलोले
Which engine has the best possible efficiency? ~ सबैभन्दा बढी सम्भव दक्षता कुन इन्जिनको हुन्छ? || Carnot ~ कार्नो | Petrol ~ पेट्रोल | Diesel ~ डिजेल
A petrol engine works on the... ~ पेट्रोल इन्जिन कुन चक्रमा चल्छ? |motorcycle| Otto cycle ~ ओटो चक्र | Diesel cycle ~ डिजेल चक्र | Water cycle ~ जलचक्र
What lights the fuel in a diesel engine? ~ डिजेल इन्जिनमा इन्धन केले बल्छ? |bus| Hot squeezed air ~ खाँदिएर तातेको हावा | A spark plug ~ स्पार्क प्लग | A match ~ सलाई
In nature the entropy of the universe... ~ प्रकृतिमा ब्रह्माण्डको एन्ट्रोपी... || Keeps growing ~ बढिरहन्छ | Keeps falling ~ घटिरहन्छ | Is zero ~ शून्य छ`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Waves ~ तरङ्ग चाल','v = f × λ. ~ v = f × λ।','water-wave',{m:[
 ()=>{const f=R(2,20),l=R(2,9);return n([`f = ${f} Hz and λ = ${l} m. How fast is the wave?`,`f = ${f} हर्ज र λ = ${l} मि.। तरङ्गको वेग कति?`],f*l,[1,f,l],[`v = fλ = ${f} × ${l} = ${f*l}`],'water-wave',mps)},
 ()=>{const f=pick([2,5,10,20,50]),l=R(2,9);return n([`A wave goes ${f*l} m/s at ${f} Hz. What is its wavelength?`,`तरङ्ग ${f} हर्जमा ${f*l} मि./से. ले जान्छ। तरङ्गदैर्घ्य कति?`],l,[1,2,3],[`λ = ${f*l} ÷ ${f} = ${l}`],'water-wave',m)},
 ()=>{const a=R(2,9),k=pick([2,4,5]),w=R(2,9)*k;return n([`y = ${a} sin(${w}t − ${k}x). What is the amplitude?`,`y = ${a} SIN(${w}t − ${k}x)। आयाम कति?`],a,[1,2,3],[['It is the number in front of sin.','SIN अगाडिको अङ्क नै आयाम हो।']],'water-wave')},
 ()=>{const k=pick([2,4,5]),v=R(2,9);return n([`y = 3 sin(${v*k}t − ${k}x), in metres and seconds. How fast is the wave?`,`y = 3 SIN(${v*k}t − ${k}x), मिटर र सेकेन्डमा। तरङ्गको वेग कति?`],v,[1,2,3],[`v = ω/k = ${v*k} ÷ ${k} = ${v}`],'water-wave',mps)},
 ()=>{const d=R(1,8)*5;return n([`Two nodes next to each other are ${d} cm apart. What is the wavelength?`,`छेउछाउका दुई नोड ${d} सेमी टाढा छन्। तरङ्गदैर्घ्य कति?`],2*d,[5,d,10],[`λ = 2 × ${d} = ${2*d}`],'water-wave',cm1)}],f:`
In a stationary wave, a node is where... ~ स्थिर तरङ्गमा नोड भनेको कहाँ हो? || Nothing moves ~ केही हल्लिँदैन | It moves the most ~ सबैभन्दा बढी हल्लिन्छ | The wave ends ~ तरङ्ग सकिन्छ
What does a travelling wave carry? ~ अगाडि बढ्ने तरङ्गले के बोक्छ? || Energy ~ ऊर्जा | Water ~ पानी | Air ~ हावा
Stationary waves form when two equal waves... ~ स्थिर तरङ्ग कहिले बन्छ? || Meet head on ~ उस्तै दुई तरङ्ग विपरीत दिशाबाट भेटिँदा | Go the same way ~ एकै दिशामा जाँदा | Stop ~ रोकिँदा
Sound in air is a... wave ~ हावामा ध्वनि कस्तो तरङ्ग हो? |loudspeaker| Longitudinal ~ अनुदैर्घ्य | Transverse ~ अनुप्रस्थ | Stationary ~ स्थिर`}),
wk('How fast is sound? ~ ध्वनिको वेग','v = √(γP/ρ). Warmer air, faster sound. ~ v = √(γP/ρ)। हावा तातो, ध्वनि छिटो।','loudspeaker',{m:[
 ()=>{const t=R(1,8)*5;return c([`Sound goes 331 m/s at 0 °C and gains 0.6 m/s per °C. How fast at ${t} °C?`,`0 °C मा ध्वनि 331 मि./से. जान्छ, प्रति °C 0.6 बढ्छ। ${t} °C मा कति?`],mps(331+t*.6),[mps(331-t*.6),mps(331+t)],[`331 + 0.6 × ${t} = ${331+t*.6}`],'thermometer')},
 ()=>{const t=R(1,6);return n([`You see lightning and hear thunder ${t*3} s later. Sound goes 1/3 km a second. How far is it?`,`चट्याङ देखेको ${t*3} से. पछि आवाज आयो। ध्वनि सेकेन्डमा 1/3 किमी जान्छ। कति टाढा?`],t,[1,2,3],[`${t*3} ÷ 3 = ${t}`],'cloud-with-lightning',unit('km','किमी'))},
 ()=>{const d=R(2,9)*170;return n([`An echo comes back after ${d/170} s. Sound goes 340 m/s. How far is the cliff?`,`${d/170} से. पछि प्रतिध्वनि आयो। ध्वनि 340 मि./से. जान्छ। भिर कति टाढा छ?`],d,[17,34,170],[`340 × ${d/170} ÷ 2 = ${d}`],'mountain',m)}],s:`
What makes sound faster in air? ~ हावामा ध्वनिलाई छिटो बनाउने के हो? | Higher temperature ~ बढी तापक्रम, More moisture ~ बढी आर्द्रता | Warm or damp air carries it faster. ~ तातो वा ओसिलो हावामा छिटो जान्छ।
What does NOT change the speed of sound in air? ~ हावामा ध्वनिको वेग के ले फेर्दैन? | Pressure alone ~ चाप मात्र, Loudness ~ चर्कोपन, Pitch ~ तीक्ष्णता | The speed depends on heat and moisture. ~ वेग ताप र आर्द्रतामा भर पर्छ।`,f:`
Where is sound fastest? ~ ध्वनि कहाँ सबैभन्दा छिटो जान्छ? || Steel ~ स्टिल | Water ~ पानी | Air ~ हावा
Where can sound not travel? ~ ध्वनि कहाँ जान सक्दैन? |milky-way| Empty space ~ शून्य ठाउँ | Sea water ~ समुद्री पानी | Wood ~ काठ
Who corrected Newton’s formula for sound? ~ ध्वनिबारे न्युटनको सूत्र कसले सच्याए? || Laplace ~ लाप्लास | Darwin ~ डार्विन | Ohm ~ ओम
Newton’s mistake was to think that sound squeezes air... ~ न्युटनले ध्वनिमा हावाको परिवर्तन कस्तो हुन्छ भनी झुक्किए? || At constant temperature ~ समतापीय | With no heat moving ~ रुद्धोष्म | Without any change ~ परिवर्तनै नहुने
In which gas is sound faster at the same temperature? ~ उही तापक्रममा कुन ग्यासमा ध्वनि छिटो हुन्छ? |balloon| Hydrogen ~ हाइड्रोजन | Oxygen ~ अक्सिजन | Carbon dioxide ~ कार्बन डाइअक्साइड
Speed of sound in air at room warmth is about... ~ कोठाको तापक्रममा हावामा ध्वनिको वेग करिब कति हुन्छ? || 340 m/s ~ 340 मि./से. | 34 m/s ~ 34 मि./से. | 3 × 10⁸ m/s ~ 3 × 10⁸ मि./से.`}),
wk('Pipes and strings ~ नली र तार','Closed pipe: only odd harmonics. Open pipe: all of them. ~ बन्द नली: विजोर हार्मोनिक मात्र। खुला नली: सबै।','guitar',{m:[
 ()=>{const f=R(5,20)*10,k=pick([3,5,7]);return n([`A closed pipe sounds ${f} Hz at its lowest. What is its harmonic number ${k}?`,`बन्द नलीको मूल आवृत्ति ${f} हर्ज छ। ${k} औँ हार्मोनिक कति?`],f*k,[10,f,20],[`${k} × ${f} = ${f*k}`],'musical-notes',Hz)},
 ()=>{const f=R(5,20)*10,k=R(2,5);return n([`An open pipe sounds ${f} Hz at its lowest. What is its harmonic number ${k}?`,`खुला नलीको मूल आवृत्ति ${f} हर्ज छ। ${k} औँ हार्मोनिक कति?`],f*k,[10,f,20],[`${k} × ${f} = ${f*k}`],'musical-notes',Hz)},
 ()=>{const l=pick([17,34,85,50,20]);return n([`A closed pipe is ${l} cm long. What is the longest wave it holds?`,`बन्द नली ${l} सेमी लामो छ। सबैभन्दा लामो तरङ्गदैर्घ्य कति?`],4*l,[l,2,10],[`λ = 4l = 4 × ${l} = ${4*l}`],'musical-notes',cm1)},
 ()=>{const l=pick([17,34,85,50,20,30]);return n([`An open pipe is ${l} cm long. What is the longest wave it holds?`,`खुला नली ${l} सेमी लामो छ। सबैभन्दा लामो तरङ्गदैर्घ्य कति?`],2*l,[l,2,10],[`λ = 2l = 2 × ${l} = ${2*l}`],'musical-notes',cm1)},
 ()=>{const f=R(5,20)*10,k=R(2,4);return n([`A string sounds ${f} Hz. The pull is made ${k*k} times stronger. What is the new sound?`,`तारले ${f} हर्ज दिन्छ। तन्काइ ${k*k} गुणा भयो। नयाँ आवृत्ति कति?`],f*k,[10,f,20],[`√${k*k} = ${k}`,`${f} × ${k} = ${f*k}`],'guitar',Hz)}],f:`
A shorter string sounds... ~ छोटो तारको आवाज कस्तो हुन्छ? |violin| Higher ~ तीखो | Lower ~ मोटो | Softer only ~ मसिनो मात्र
A thicker string sounds... ~ मोटो तारको आवाज कस्तो हुन्छ? |guitar| Lower ~ मोटो | Higher ~ तीखो | The same ~ उही
Why do we add an end correction to a pipe? ~ नलीमा छेउ संशोधन किन जोडिन्छ? || The wave goes a bit past the end ~ तरङ्ग छेउभन्दा अलि बाहिर पुग्छ | The pipe grows ~ नली बढ्छ | Air is cold ~ हावा चिसो हुन्छ
The speed of a wave on a string is... ~ तारमा तरङ्गको वेग कति हुन्छ? || √(T/μ) | T × μ | μ/T
At the closed end of a pipe there is always a... ~ नलीको बन्द छेउमा सधैँ के हुन्छ? || Node ~ नोड | Antinode ~ एन्टिनोड | Hole ~ प्वाल`}),
wk('Loudness and the Doppler effect ~ चर्कोपन र डप्लर प्रभाव','Coming nearer: higher pitch. Going away: lower pitch. ~ नजिक आउँदा तीखो, टाढा जाँदा मोटो आवाज।','ambulance',{m:[
 ()=>{const k=R(1,9),b=10*k;return n([`A sound is 10${U(k)} times stronger than the softest we hear. How many decibels?`,`आवाज सबैभन्दा मसिनोभन्दा 10${U(k)} गुणा बलियो छ। कति डेसिबल?`],b,[5,10,20],[`10 × ${k} = ${b}`],'loudspeaker',dB)},
 ()=>{const a=R(200,300),d=R(1,6);return n([`Two forks sound ${a} Hz and ${a+d} Hz. How many beats a second?`,`दुई ट्युनिङ फोर्क ${a} हर्ज र ${a+d} हर्जका छन्। सेकेन्डमा कति बिट?`],d,[1,2,3],[`${a+d} − ${a} = ${d}`],'musical-notes')},
 ()=>{const [v,f,a]=pick([[20,320,340],[40,300,340],[20,640,680],[40,600,680],[17,380,400],[34,360,400],[68,400,500]]);return n([`A siren of ${f} Hz comes at ${v} m/s. Sound goes 340 m/s. What do you hear?`,`${f} हर्जको साइरन ${v} मि./से. ले नजिक आउँछ। ध्वनि 340 मि./से.। कति सुनिन्छ?`],a,[10,20,40],[`${f} × 340 ÷ (340 − ${v}) = ${a}`],'ambulance',Hz)},
 ()=>{const d=R(2,5);return n([`You go ${d} times farther from a speaker. The sound strength falls how many times?`,`स्पिकरबाट ${d} गुणा टाढा गयौ। ध्वनिको तीव्रता कति गुणा घट्छ?`],d*d,[1,2,d],[`${d}² = ${d*d}`],'loudspeaker')},
 pairs([['Pitch','तीक्ष्णता',['Frequency','आवृत्ति']],['Loudness','चर्कोपन',['Amplitude','आयाम']],['Quality','गुण',['Overtones','ओभरटोन']]],e=>`${e} of a sound depends mostly on its...`,k=>`ध्वनिको ${k} मुख्यतः केमा भर पर्छ?`,'musical-notes')],f:`
Which one uses the Doppler effect? ~ डप्लर प्रभाव प्रयोग गर्ने कुन हो? |police-car| A police speed radar ~ प्रहरीको गति रडार | A torch ~ टर्च | A weighing scale ~ तराजु
Light from a galaxy going away looks more... ~ टाढा जाँदै गरेको ताराको प्रकाश कस्तो देखिन्छ? |milky-way| Red ~ रातो | Blue ~ नीलो | Green ~ हरियो
Sound above 85 dB for many hours can... ~ धेरै घण्टा 85 डेसिबलभन्दा चर्को आवाजले के गर्छ? |ear| Harm hearing ~ सुन्ने शक्ति बिगार्छ | Help you sleep ~ निदाउन सघाउँछ | Do nothing ~ केही गर्दैन`}),
wk('Light as a wave ~ प्रकाशको तरङ्ग प्रकृति','Huygens: every point of a wavefront sends out new small waves. ~ हाइगेन्स: तरङ्गाग्रको हरेक बिन्दुले नयाँ साना तरङ्ग पठाउँछ।','light-bulb',{m:[
 ()=>{const [r,v]=pick([[1.5,2],[1.2,2.5],[2,1.5],[2.4,1.25]]);return c([`Light goes 3 × 10⁸ m/s in air. How fast in glass of index ${r}?`,`हावामा प्रकाश 3 × 10⁸ मि./से. जान्छ। ${r} अपवर्तनाङ्कको माध्यममा कति?`],mps(`${v} × 10⁸`),[mps(`${+(3*r).toFixed(1)} × 10⁸`),mps(`${v+.7} × 10⁸`)],[`3 ÷ ${r} = ${v}`],'gem-stone')},
 ()=>{const l=pick([600,450,660,540]),r=1.5;return n([`Light of ${l} nm goes into glass, index 1.5. What is its wavelength there in nm?`,`${l} nm को प्रकाश 1.5 अपवर्तनाङ्कको काँचमा पस्यो। तरङ्गदैर्घ्य कति nm हुन्छ?`],l/r,[10,50,100],[`${l} ÷ 1.5 = ${l/r}`],'rainbow')},
 pairs([['A lamp nearby','नजिकको बत्ती',['Round','गोलाकार']],['A star far away','टाढाको तारा',['Flat','समतल']],['A thin slit','साँघुरो चिरा',['Like a pipe','बेलनाकार']]],e=>`${e}: what shape is the wavefront?`,k=>`${k}: तरङ्गाग्र कस्तो हुन्छ?`,'light-bulb')],f:`
A wavefront joins points that are... ~ तरङ्गाग्रले कस्ता बिन्दु जोड्छ? || In the same phase ~ उही कलाका | Equally bright ~ उत्तिकै चम्किला | On one ray ~ एउटै किरणका
A ray and its wavefront meet at... ~ किरण र तरङ्गाग्र कति कोणमा हुन्छन्? || 90° | 0° | 45°
When light goes into glass, what stays the same? ~ प्रकाश काँचमा पस्दा के उही रहन्छ? || Frequency ~ आवृत्ति | Speed ~ वेग | Wavelength ~ तरङ्गदैर्घ्य
Who said that light is a wave in 1678? ~ सन् 1678 मा प्रकाश तरङ्ग हो भन्ने को हुन्? || Huygens ~ हाइगेन्स | Newton ~ न्युटन | Galileo ~ ग्यालिलियो
By wave theory, sin i ÷ sin r equals... ~ तरङ्ग सिद्धान्तअनुसार SIN i ÷ SIN r केसँग बराबर हुन्छ? || v₁ ÷ v₂ | v₂ ÷ v₁ | v₁ × v₂
Light slows down most in... ~ प्रकाश कहाँ सबैभन्दा ढिलो हुन्छ? |gem-stone| Diamond ~ हीरा | Water ~ पानी | Air ~ हावा
Who first measured the speed of light with a spinning mirror? ~ घुम्ने ऐनाले प्रकाशको वेग कसले नापे? |mirror| Foucault ~ फुको | Ohm ~ ओम | Bohr ~ बोर
Huygens’ idea can explain... ~ हाइगेन्सको विचारले के बुझाउँछ? || Reflection and refraction ~ परावर्तन र अपवर्तन | Gravity ~ गुरुत्वाकर्षण | Magnets ~ चुम्बक
In reflection, the angle in and the angle out are... ~ परावर्तनमा आपतन र परावर्तन कोण कस्ता हुन्छन्? |mirror| Equal ~ बराबर | Always 90° ~ सधैँ 90° | Always zero ~ सधैँ शून्य`}),
wk('Interference ~ प्रकाशको व्यतिकरण','Path difference nλ: bright. (n + ½)λ: dark. ~ पथान्तर nλ: चम्किलो। (n + ½)λ: अँध्यारो।','rainbow',{m:[
 ()=>{const l=pick([400,500,600]),D=pick([1,2]),d=pick([.5,1]);const b=l*1e-6*D/d;return c([`λ = ${l} nm, slits ${d} mm apart, screen ${D} m away. How wide is a fringe?`,`λ = ${l} nm, चिराबिच ${d} मिमि, पर्दा ${D} मि. टाढा। धर्सीको चौडाइ कति?`],[`${f2(b*1000,2)} mm`,`${f2(b*1000,2)} मिमि`],[[`${f2(b*2000,2)} mm`,`${f2(b*2000,2)} मिमि`],[`${f2(b*1000+.7,2)} mm`,`${f2(b*1000+.7,2)} मिमि`]],[`β = λD/d = ${f2(b*1000,2)}`],'rainbow')},
 ()=>{const k=R(2,5),b=R(2,9);return n([`Fringes are ${b} mm wide. The screen is moved ${k} times farther. How wide now, in mm?`,`धर्सी ${b} मिमि चौडा छ। पर्दा ${k} गुणा टाढा सारियो। अब कति मिमि?`],b*k,[1,2,b],[`${b} × ${k} = ${b*k}`],'film-projector')},
 ()=>{const k=R(1,5),l=pick([400,500,600]),h=R(0,1),p=h?k*l+l/2:k*l;return c([`λ = ${l} nm and the path difference is ${p} nm. What do you see there?`,`λ = ${l} nm र पथान्तर ${p} nm छ। त्यहाँ के देखिन्छ?`],h?['Dark','अँध्यारो']:['Bright','चम्किलो'],[h?['Bright','चम्किलो']:['Dark','अँध्यारो'],['Half bright','आधा चम्किलो']],[`${p} ÷ ${l} = ${p/l}`],'light-bulb')}],f:`
Two sources are coherent if they have... ~ दुई स्रोत सुसङ्गत कहिले हुन्छन्? || A fixed phase difference ~ कलान्तर स्थिर भए | The same size ~ आकार उही भए | The same price ~ मूल्य उही भए
Who did the two-slit test with light? ~ प्रकाशको दुई चिरा परीक्षण कसले गरे? || Thomas Young ~ थोमस यङ | Albert Einstein ~ अल्बर्ट आइन्स्टाइन | James Watt ~ जेम्स वाट
Why do two bulbs in a room show no fringes? ~ कोठाका दुई बत्तीले धर्सी किन देखाउँदैनन्? |light-bulb| They are not coherent ~ ती सुसङ्गत छैनन् | They are too bright ~ धेरै चम्किला छन् | They are too near ~ धेरै नजिक छन्
If the slits come closer, the fringes get... ~ चिरा नजिक ल्याउँदा धर्सी कस्ता हुन्छन्? || Wider ~ फराकिला | Thinner ~ साँघुरा | Red ~ राता
Which colour makes the widest fringes? ~ कुन रङले सबैभन्दा फराकिलो धर्सी बनाउँछ? || Red ~ रातो | Blue ~ नीलो | Violet ~ बैजनी
The colours on a soap bubble come from... ~ साबुनको फोकामा देखिने रङ केले हुन्छ? |soap| Interference ~ व्यतिकरण | Paint ~ रङ लगाएर | Heat ~ ताप
If one slit is covered, the fringes... ~ एउटा चिरा छोपे धर्सी के हुन्छन्? || Vanish ~ हराउँछन् | Double ~ दोब्बर हुन्छन् | Turn blue ~ नीला हुन्छन्
Two crests meet. The wave there is... ~ दुई शृङ्ग भेटिए। त्यहाँ तरङ्ग कस्तो हुन्छ? |water-wave| Bigger ~ ठुलो | Zero ~ शून्य | Slower ~ ढिलो`}),
wk('Diffraction ~ प्रकाशको विवर्तन','Light bends round edges. The narrower the slit, the more it spreads. ~ प्रकाश कुनामा मोडिन्छ। चिरा जति साँघुरो, फैलावट उति बढी।','optical-disk',{m:[
 ()=>{const k=pick([2,4,5]),N0=k*100;return c([`A grating has ${N0} lines in 1 mm. How far apart are the lines?`,`ग्रेटिङमा 1 मिमि मा ${N0} धर्का छन्। धर्का कति टाढा छन्?`],[`${1000/N0} µm`,`${1000/N0} µm`],[`${1000/N0*2} µm`,`${1000/N0+1} µm`],[`1000 ÷ ${N0} = ${1000/N0}`],'optical-disk')},
 ()=>{const l=pick([500,600,400]),d=l*2;return c([`d = ${d} nm and λ = ${l} nm. At what angle is the first bright line?`,`d = ${d} nm र λ = ${l} nm। पहिलो चम्किलो धर्सी कति कोणमा?`],'30°',['60°','45°','90°'],[`SIN θ = ${l} ÷ ${d} = ½`],'optical-disk')},
 ()=>{const l=pick([400,500,600]),k=pick([3,4,5]);return n([`d = ${l*k} nm and λ = ${l} nm. What is the highest order you could see?`,`d = ${l*k} nm र λ = ${l} nm। सबैभन्दा माथिल्लो क्रम कति?`],k,[1,2,3],[`d ÷ λ = ${k}`],'optical-disk')}],s:`
Which one is diffraction at work? ~ विवर्तन कुन हो? | Hearing round a corner ~ कुनापारिको आवाज सुनिनु, Colours on a CD ~ सिडीमा देखिने रङ, Light spreading at a thin slit ~ साँघुरो चिराबाट प्रकाश फैलिनु | A wave spreads past an edge. ~ तरङ्ग छेउबाट फैलिन्छ।
Which one is NOT diffraction? ~ विवर्तन नभएको कुन हो? | Your face in a flat mirror ~ समतल ऐनामा अनुहार, A pencil looking bent in water ~ पानीमा बाङ्गो देखिने पेन्सिल | That is reflection or refraction. ~ त्यो परावर्तन वा अपवर्तन हो।`,f:`
Why do we hear, but not see, round a corner? ~ कुनापारि सुनिन्छ तर देखिँदैन, किन? |ear| Sound waves are much longer ~ ध्वनिको तरङ्ग धेरै लामो हुन्छ | Light is slower ~ प्रकाश ढिलो हुन्छ | Ears are bigger ~ कान ठुलो हुन्छ
In a single slit, the middle bright band is... ~ एउटा चिरामा बिचको चम्किलो पट्टी कस्तो हुन्छ? || Widest and brightest ~ सबैभन्दा चौडा र चम्किलो | Thin and dim ~ साँघुरो र धमिलो | Dark ~ अँध्यारो
Resolving power tells how well a tool can... ~ विभेदन क्षमताले के बताउँछ? |telescope| Show two near points apart ~ नजिकका दुई बिन्दु छुट्याउने | Make things hot ~ तताउने | Weigh stars ~ तारा जोख्ने
A telescope resolves better with a... ~ दूरबिनको विभेदन क्षमता के ले बढ्छ? |telescope| Wider lens ~ चौडा लेन्स | Longer strap ~ लामो फित्ता | Red paint ~ रातो रङ
Which gives finer detail in a microscope? ~ सूक्ष्मदर्शकमा कुनले मसिनो देखाउँछ? |microscope| Blue light ~ नीलो प्रकाश | Red light ~ रातो प्रकाश | No light ~ प्रकाश नहुनु
Grating formula for bright lines is... ~ ग्रेटिङमा चम्किलो धर्सीको सूत्र कुन हो? || d sin θ = nλ ~ d SIN θ = nλ | d = nθ | λ = d + n`}),
wk('Polarisation ~ ध्रुवण','Only sideways (transverse) waves can be polarised. ~ अनुप्रस्थ तरङ्ग मात्र ध्रुवित हुन्छ।','sunglasses',{m:[
 ()=>{const [a,f]=pick([[0,'1'],[30,'3/4'],[45,'1/2'],[60,'1/4'],[90,'0']]);return c([`Polarised light meets a Polaroid at ${a}°. What part goes through?`,`ध्रुवित प्रकाश ${a}° मा पोलारोइडमा पुग्यो। कति भाग छिर्छ?`],f,shuf(['1','3/4','1/2','1/4','0'].filter(x=>x!==f)),[`COS² ${a}° = ${f}`],'sunglasses')},
 ()=>{const p=pick([53,57,60,56,68]);return n([`Brightest polarised reflection comes at ${p}°. What is the angle of the bent ray?`,`${p}° मा पूर्ण ध्रुवित परावर्तन हुन्छ। अपवर्तित कोण कति?`],90-p,[1,3,10],[`90 − ${p} = ${90-p}`],'mirror',deg)},
 ()=>{const [t,a]=pick([['1.732','60°'],['1','45°']]);return c([`tan p = μ. If μ = ${t}, what is Brewster’s angle p?`,`TAN p = μ। μ = ${t} भए ब्रुस्टर कोण p कति?`],a,['60°','45°','30°','75°'].filter(x=>x!==a),[`TAN ${a} = ${t}`],'mirror')}],s:`
Which wave can be polarised? ~ कुन तरङ्ग ध्रुवित हुन सक्छ? | Light ~ प्रकाश, Radio waves ~ रेडियो तरङ्ग, X-rays ~ एक्स-रे | It is a transverse wave. ~ यो अनुप्रस्थ तरङ्ग हो।
Which wave can NOT be polarised? ~ कुन तरङ्ग ध्रुवित हुन सक्दैन? | Sound in air ~ हावामा ध्वनि, Ultrasound in water ~ पानीमा पराध्वनि | It is a longitudinal wave. ~ यो अनुदैर्घ्य तरङ्ग हो।
Which one uses Polaroid? ~ पोलारोइड कहाँ प्रयोग हुन्छ? | Sunglasses for drivers ~ चालकको कालो चस्मा, 3D film glasses ~ 3D फिल्मको चस्मा, LCD screens ~ LCD पर्दा | It lets through light of one direction. ~ यसले एउटै दिशाको कम्पन छिराउँछ।`,f:`
Polarisation proves that light is a... wave ~ ध्रुवणले प्रकाश कस्तो तरङ्ग हो भनी देखाउँछ? || Transverse ~ अनुप्रस्थ | Longitudinal ~ अनुदैर्घ्य | Sound ~ ध्वनि
Two Polaroids are crossed. How much light passes? ~ दुई पोलारोइड एकअर्कासँग लम्ब राखिए। कति प्रकाश छिर्छ? |new-moon| None ~ छिर्दैन | All ~ सबै | Half ~ आधा
Ordinary light goes into one Polaroid. How much comes out? ~ साधारण प्रकाश एउटा पोलारोइडमा पस्यो। कति निस्कन्छ? || Half ~ आधा | All ~ सबै | None ~ निस्कँदैन
Glare from a wet road is cut by Polaroid because it is... ~ भिजेको सडकको चमक पोलारोइडले किन घटाउँछ? |sunglasses| Partly polarised ~ आंशिक ध्रुवित भएकाले | Very hot ~ धेरै तातो भएकाले | Coloured ~ रङ्गिन भएकाले
At Brewster’s angle, the reflected and bent rays meet at... ~ ब्रुस्टर कोणमा परावर्तित र अपवर्तित किरणबिच कति कोण हुन्छ? || 90° | 45° | 180°`}),
wk('Kirchhoff and bridges ~ किर्चहफका नियम र ब्रिज','Current in = current out. Round a loop, the voltages add to zero. ~ पस्ने धारा = निस्कने धारा। घेरामा भोल्टेजको योग शून्य।','electric-plug',{m:[
 ()=>{const a=R(2,9),b=R(2,9),d=R(1,a+b-1);return n([`${a} A and ${b} A flow into a point. ${d} A flows out one way. How much flows out the other way?`,`एउटा बिन्दुमा ${a} A र ${b} A पस्छ। एकातिर ${d} A निस्कन्छ। अर्कोतिर कति?`],a+b-d,[1,2,3],[`${a} + ${b} − ${d} = ${a+b-d}`],'electric-plug',A)},
 ()=>{const p=R(1,6),r=R(1,4),x=R(2,9);return n([`Wheatstone bridge in balance: P = ${p} Ω, Q = ${p*r} Ω, R = ${x} Ω. What is S?`,`सन्तुलित ह्विटस्टोन ब्रिज: P = ${p} Ω, Q = ${p*r} Ω, R = ${x} Ω। S कति?`],x*r,[1,2,3],[`S = R × Q/P = ${x} × ${r} = ${x*r}`],'electric-plug',O)},
 ()=>{const [l,k,d]=pick([[20,1,4],[25,1,3],[40,2,3],[50,1,1],[60,3,2],[75,3,1],[80,4,1]]),t=R(1,5)*2;return n([`Metre bridge: balance at ${l} cm with ${k*t} Ω on the left. What is the right one?`,`मिटर ब्रिज: बायाँ ${k*t} Ω हुँदा ${l} सेमी मा सन्तुलन। दायाँ कति?`],d*t,[1,2,5],[`${k*t} × ${100-l} ÷ ${l} = ${d*t}`],'straight-ruler',O)},
 ()=>{const e=R(2,9),k=R(2,5);return c([`On a potentiometer, cell A balances at ${k*100} cm and cell B at ${e*100} cm. What is A : B?`,`पोटेन्सियोमिटरमा सेल A ${k*100} सेमी र B ${e*100} सेमी मा सन्तुलित हुन्छ। A : B कति?`],`${k} : ${e}`,[`${e+(e===k?1:0)} : ${k}`,`${k+1} : ${e}`,`${k} : ${e+2}`],[`${k*100} : ${e*100}`],'battery')},
 ()=>{const i=R(2,5),r=R(2,9),t=R(2,9);return n([`${i} A flows in ${r} Ω for ${t} s. How much heat?`,`${r} Ω मा ${i} A ${t} से. बग्यो। कति ताप?`],i*i*r*t,[r,2,10],[`I²Rt = ${i*i} × ${r} × ${t} = ${i*i*r*t}`],'fire',J)}],f:`
Kirchhoff’s first law is about keeping... ~ किर्चहफको पहिलो नियम केको संरक्षण हो? || Charge ~ चार्ज | Energy ~ ऊर्जा | Mass ~ पिण्ड
Kirchhoff’s second law is about keeping... ~ किर्चहफको दोस्रो नियम केको संरक्षण हो? || Energy ~ ऊर्जा | Charge ~ चार्ज | Heat ~ ताप
Why is a potentiometer better than a voltmeter for a cell’s emf? ~ सेलको EMF नाप्न पोटेन्सियोमिटर किन राम्रो? |battery| It takes no current at balance ~ सन्तुलनमा धारा लिँदैन | It is longer ~ लामो हुन्छ | It is cheaper ~ सस्तो हुन्छ
At balance, the galvanometer of a bridge shows... ~ सन्तुलनमा ब्रिजको ग्यालभानोमिटरले कति देखाउँछ? || Zero ~ शून्य | The most ~ सबैभन्दा धेरै | 1 A
A superconductor has... resistance ~ अतिचालकको अवरोध कति हुन्छ? |snowflake| Zero ~ शून्य | Very high ~ धेरै | Negative ~ ऋणात्मक`}),
wk('Meters and heat electricity ~ मिटर र तापविद्युत्','Ammeter: small shunt across. Voltmeter: big resistance in line. ~ एमिटर: सानो सन्ट समानान्तर। भोल्टमिटर: ठुलो अवरोध श्रेणीमा।','paperclip',{m:[
 ()=>{const G=R(2,9)*10,k=pick([5,10,100]);const S=G*1/(k-1);return c([`A ${G} Ω galvanometer must read ${k} times more current. What is the shunt?`,`${G} Ω को ग्यालभानोमिटरले ${k} गुणा धारा नाप्नुपर्छ। सन्ट कति?`],`${G}/${k-1} Ω`,[`${G*(k-1)} Ω`,`${G}/${k+1} Ω`],[`S = G ÷ (n − 1) = ${G}/${k-1}`],'electric-plug')},
 ()=>{const G=R(2,9)*10,k=pick([5,10,20]);return n([`A ${G} Ω galvanometer must read ${k} times more voltage. What goes in series?`,`${G} Ω को ग्यालभानोमिटरले ${k} गुणा भोल्टेज नाप्नुपर्छ। श्रेणीमा कति राख्ने?`],G*(k-1),[10,G,20],[`G(n − 1) = ${G} × ${k-1} = ${G*(k-1)}`],'electric-plug',O)},
 pairs([['Seebeck effect','सिबेक प्रभाव',['Heat difference makes a voltage','तापक्रमको फरकले भोल्टेज बनाउनु']],['Peltier effect','पेल्टियर प्रभाव',['Current warms or cools a joint','धाराले जोर्नी तताउनु वा चिस्याउनु']],['Joule heating','जुल ताप',['Current warms a wire','धाराले तार तताउनु']],['Hall effect','हल प्रभाव',['A magnet pushes charges aside','चुम्बकले चार्जलाई छेउ धकेल्नु']]],e=>`What is the ${e}?`,k=>`${k} के हो?`,'electric-plug')],s:`
Which one belongs to an ammeter? ~ एमिटरसँग मिल्ने कुन हो? | Joined in series ~ श्रेणीमा जोडिने, Very low resistance ~ धेरै कम अवरोध | It must not change the current. ~ यसले धारा फेर्नु हुँदैन।
Which one belongs to a voltmeter? ~ भोल्टमिटरसँग मिल्ने कुन हो? | Joined in parallel ~ समानान्तरमा जोडिने, Very high resistance ~ धेरै ठुलो अवरोध | It must take almost no current. ~ यसले लगभग धारा लिनु हुँदैन।`,f:`
An ideal ammeter has a resistance of... ~ आदर्श एमिटरको अवरोध कति हुन्छ? || 0 | ∞ | 1 Ω
An ideal voltmeter has a resistance of... ~ आदर्श भोल्टमिटरको अवरोध कति हुन्छ? || ∞ | 0 | 1 Ω
A thermocouple is made of two... ~ थर्मोकपल केबाट बन्छ? |thermometer| Different metals joined ~ जोडिएका दुई फरक धातु | Glass tubes ~ काँचका नली | Magnets ~ चुम्बक
What is a thermocouple good for? ~ थर्मोकपल केका लागि राम्रो छ? |thermometer| Measuring very hot things ~ धेरै तातो नाप्न | Lighting a room ~ कोठा उज्यालो पार्न | Weighing gold ~ सुन जोख्न
A thermopile is many thermocouples joined in... ~ थर्मोपाइल धेरै थर्मोकपल कसरी जोडेर बन्छ? || Series ~ श्रेणी | A circle of glass ~ काँचको घेरा | Water ~ पानी
What does an ohmmeter measure? ~ ओममिटरले के नाप्छ? || Resistance ~ अवरोध | Power ~ सामर्थ्य | Charge ~ चार्ज
At the neutral temperature, thermo-emf is... ~ तटस्थ तापक्रममा तापीय EMF कति हुन्छ? || The most ~ सबैभन्दा बढी | Zero ~ शून्य | Negative ~ ऋणात्मक`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Force in a magnetic field ~ चुम्बकीय क्षेत्रमा बल','F = BIl sin θ and F = Bqv sin θ. ~ F = BIl SIN θ र F = Bqv SIN θ।','magnet',{m:[
 ()=>{const B=R(1,5),i=R(1,6),l=R(1,5);return n([`B = ${B} T, I = ${i} A, wire ${l} m at right angles. What is the force?`,`B = ${B} T, I = ${i} A, लम्ब तार ${l} मि.। बल कति?`],B*i*l,[1,B,i],[`BIl = ${B} × ${i} × ${l} = ${B*i*l}`],'magnet',N)},
 ()=>{const B=R(1,5),i=2*R(1,6),l=R(1,5);return n([`B = ${B} T, I = ${i} A, l = ${l} m at 30° to the field. What is the force?`,`B = ${B} T, I = ${i} A, l = ${l} मि., क्षेत्रसँग 30°। बल कति?`],B*i*l/2,[1,B,i],[`${B} × ${i} × ${l} × ½ = ${B*i*l/2}`],'magnet',N)},
 ()=>{const a=R(1,5),b=R(2,9),i=R(1,4),k=R(1,9)*10;return n([`A coil has ${k} turns, area ${a} m², ${i} A, in ${b} T. What is the greatest torque in N m?`,`${k} फन्का, ${a} m² क्षेत्रफल, ${i} A धारा, ${b} T क्षेत्र। अधिकतम टर्क कति (N m)?`],k*a*i*b,[10,k,20],[`BINA = ${b} × ${i} × ${k} × ${a} = ${k*a*i*b}`],'magnet')}],f:`
A charge moving along the field feels... ~ क्षेत्रकै दिशामा जाने चार्जले कति बल पाउँछ? || No force ~ बल पाउँदैन | The greatest force ~ सबैभन्दा धेरै | Heat ~ ताप
A charge going in at right angles moves in a... ~ लम्ब पसेको चार्ज कसरी हिँड्छ? || Circle ~ वृत्तमा | Straight line ~ सिधा रेखामा | Zigzag ~ बाङ्गोटिङ्गो
Does a magnetic field change the speed of a charge? ~ चुम्बकीय क्षेत्रले चार्जको गति बढाउँछ? || No, only its direction ~ बढाउँदैन, दिशा मात्र फेर्छ | Yes, it doubles ~ दोब्बर पार्छ | Yes, it stops it ~ रोकिदिन्छ
Which rule gives the force on a wire? ~ तारमाथिको बलको दिशा कुन नियमले दिन्छ? |raised-hand| Fleming’s left-hand rule ~ फ्लेमिङको बायाँ हातको नियम | Ohm’s law ~ ओमको नियम | Hooke’s law ~ हुकको नियम
Which machine turns because of this force? ~ यो बलले घुम्ने यन्त्र कुन हो? |gear| Electric motor ~ विद्युत् मोटर | Transformer ~ ट्रान्सफर्मर | Battery ~ ब्याट्री
Who saw that a current turns a compass needle? ~ धाराले कम्पासको सुई घुमाउँछ भनी कसले देखे? |compass| Oersted ~ ओस्टेड | Kepler ~ केप्लर | Pascal ~ पास्कल
The unit of magnetic flux is the... ~ चुम्बकीय फ्लक्सको एकाइ के हो? || Weber ~ वेबर | Volt ~ भोल्ट | Newton ~ न्युटन
The Hall effect tells us the... ~ हल प्रभावले के बताउँछ? || Sign of the moving charges ~ चल्ने चार्जको चिह्न | Colour of a metal ~ धातुको रङ | Height of a wire ~ तारको उचाइ
A radial field in a moving-coil meter makes the scale... ~ चलकुण्डली मिटरमा त्रिज्यीय क्षेत्रले स्केललाई कस्तो बनाउँछ? || Even ~ बराबर दूरीको | Curved ~ बाङ्गो | Shorter ~ छोटो`}),
wk('Fields made by currents ~ धाराले बनाउने क्षेत्र','Long wire: B = μ₀I ÷ 2πr. ~ लामो तार: B = μ₀I ÷ 2πr।','compass',{m:[
 ()=>{const k=R(2,5),b=k*R(2,9);return n([`The field near a wire is ${b} µT. You go ${k} times farther. What is it now, in µT?`,`तारनजिक क्षेत्र ${b} µT छ। ${k} गुणा टाढा गए कति µT?`],b/k,[1,2,b],[`${b} ÷ ${k} = ${b/k}`],'compass')},
 ()=>{const i=R(1,9)*5,r=pick([5,10,20]);return c([`I = ${i} A, r = ${r} cm. B = 2 × 10⁻⁷ × I/r. What is B?`,`I = ${i} A, r = ${r} सेमी। B = 2 × 10⁻⁷ × I/r। B कति?`],`${20*i/r} µT`,[`${20*i/r*2} µT`,`${20*i/r+13} µT`],[`2 × 10⁻⁷ × ${i} ÷ ${r/100} = ${20*i/r} µT`],'compass')},
 ()=>{const k=R(2,5);return n([`A solenoid’s current grows ${k} times. The field grows how many times?`,`सोलेनोइडको धारा ${k} गुणा भयो। क्षेत्र कति गुणा हुन्छ?`],k,[1,2,3],[['B = μ₀nI, so B goes with I.','B = μ₀nI, त्यसैले B धारासँग बढ्छ।']],'magnet')},
 pairs([['Long straight wire','लामो सिधा तार',['μ₀I/2πr','μ₀I/2πr']],['Centre of a loop','गोलो तारको केन्द्र',['μ₀I/2r','μ₀I/2r']],['Inside a long solenoid','लामो सोलेनोइडभित्र',['μ₀nI','μ₀nI']]],e=>`${e}: what is B?`,k=>`${k}: B कति हुन्छ?`,'compass')],f:`
Two wires carry current the same way. They... ~ दुई तारमा धारा एकै दिशामा छ। तिनीहरू... || Pull together ~ आकर्षित हुन्छन् | Push apart ~ विकर्षित हुन्छन् | Do nothing ~ केही हुँदैन
Two wires carry current in opposite ways. They... ~ दुई तारमा धारा विपरीत दिशामा छ। तिनीहरू... || Push apart ~ विकर्षित हुन्छन् | Pull together ~ आकर्षित हुन्छन् | Do nothing ~ केही हुँदैन
Round a straight wire, the field lines are... ~ सिधा तारवरिपरि क्षेत्र रेखा कस्ता हुन्छन्? || Circles ~ वृत्त | Straight lines ~ सिधा रेखा | Squares ~ वर्ग
A solenoid with current acts like a... ~ धारा बगेको सोलेनोइड केजस्तो हुन्छ? |magnet| Bar magnet ~ छड चुम्बक | Battery ~ ब्याट्री | Lamp ~ बत्ती
Which law adds up B round a closed path? ~ बन्द बाटोमा B को योग दिने नियम कुन हो? || Ampère’s law ~ एम्पियरको नियम | Boyle’s law ~ बोयलको नियम | Snell’s law ~ स्नेलको नियम
Which law gives B from a tiny bit of wire? ~ तारको सानो टुक्राको B दिने नियम कुन हो? || Biot–Savart ~ बायो–साभार | Kirchhoff ~ किर्चहफ | Newton ~ न्युटन
The ampere was long defined by the force between... ~ एम्पियरको परिभाषा केबिचको बलबाट दिइन्थ्यो? || Two parallel wires ~ दुई समानान्तर तार | Two stars ~ दुई तारा | Two springs ~ दुई स्प्रिङ`}),
wk('Magnetic materials ~ चुम्बकीय पदार्थ','Dia: pushed a little. Para: pulled a little. Ferro: pulled hard. ~ डाया: अलि धकेलिन्छ। पारा: अलि तानिन्छ। फेरो: जोडले तानिन्छ।','magnet',{s:`
Which one is diamagnetic? ~ डायाचुम्बकीय कुन हो? | Copper ~ तामा, Water ~ पानी, Bismuth ~ बिस्मथ, Gold ~ सुन | A magnet pushes it away weakly. ~ चुम्बकले अलि धकेल्छ।
Which one is paramagnetic? ~ पाराचुम्बकीय कुन हो? | Aluminium ~ आल्मुनियम, Oxygen ~ अक्सिजन, Platinum ~ प्लाटिनम | A magnet pulls it weakly. ~ चुम्बकले अलि तान्छ।
Which one is ferromagnetic? ~ फेरोचुम्बकीय कुन हो? | Iron ~ फलाम, Nickel ~ निकेल, Cobalt ~ कोबाल्ट | A magnet pulls it strongly. ~ चुम्बकले जोडले तान्छ।`,m:[
 ()=>{const x=R(1,99)*10;return n([`Susceptibility is ${x}. What is the relative permeability?`,`चुम्बकीय ग्रहणशीलता ${x} छ। सापेक्ष पारगम्यता कति?`],x+1,[1,2,10],[`μᵣ = 1 + χ = ${x+1}`],'magnet')},
 pairs([['Susceptibility below 0','ग्रहणशीलता 0 भन्दा कम',['Diamagnetic','डायाचुम्बकीय']],['Susceptibility small and above 0','ग्रहणशीलता सानो धनात्मक',['Paramagnetic','पाराचुम्बकीय']],['Susceptibility very large','ग्रहणशीलता धेरै ठुलो',['Ferromagnetic','फेरोचुम्बकीय']]],e=>`${e}: what kind of material?`,k=>`${k}: कस्तो पदार्थ?`,'magnet')],f:`
Above the Curie temperature, iron becomes... ~ क्युरी तापक्रममाथि फलाम के बन्छ? |fire| Paramagnetic ~ पाराचुम्बकीय | A better magnet ~ अझ राम्रो चुम्बक | Liquid at once ~ तुरुन्तै तरल
The area of a hysteresis loop shows... ~ हिस्टेरेसिस घेराको क्षेत्रफलले के देखाउँछ? || Energy lost as heat ~ ताप भई खेर गएको ऊर्जा | The weight of iron ~ फलामको तौल | The price ~ मूल्य
A transformer core needs a loop that is... ~ ट्रान्सफर्मरको कोरमा घेरा कस्तो चाहिन्छ? || Thin ~ साँघुरो | Fat ~ मोटो | Square ~ वर्गाकार
Which is best for a permanent magnet? ~ स्थायी चुम्बकका लागि कुन राम्रो? || Steel ~ स्टिल | Soft iron ~ नरम फलाम | Copper ~ तामा
Which is best for an electromagnet? ~ विद्युत् चुम्बकका लागि कुन राम्रो? || Soft iron ~ नरम फलाम | Steel ~ स्टिल | Wood ~ काठ
Magnetism that stays when the field is gone is... ~ क्षेत्र हटाएपछि बाँकी रहने चुम्बकत्व के हो? || Retentivity ~ धारणशीलता | Coercivity ~ निग्राहिता | Viscosity ~ श्यानता
Small groups of atoms that point the same way are... ~ एकै दिशातिर फर्किएका परमाणुका साना समूह के हुन्? || Domains ~ डोमेन | Nodes ~ नोड | Fringes ~ धर्सी`}),
wk('Electromagnetic induction ~ विद्युत् चुम्बकीय प्रेरण','A changing flux makes a voltage. It fights the change. ~ फ्लक्स फेरिँदा भोल्टेज बन्छ र त्यसले परिवर्तनको विरोध गर्छ।','high-voltage',{m:[
 ()=>{const f=R(2,9),t=R(1,4);return n([`Flux changes by ${f*t} Wb in ${t} s. What voltage is made?`,`${t} से. मा फ्लक्स ${f*t} Wb फेरियो। कति भोल्टेज बन्छ?`],f,[1,2,3],[`${f*t} ÷ ${t} = ${f}`],'high-voltage',V)},
 ()=>{const B=R(1,5),l=R(1,5),v=R(2,9);return n([`A ${l} m rod cuts a ${B} T field at ${v} m/s. What voltage?`,`${l} मि. को डन्डीले ${B} T क्षेत्रलाई ${v} मि./से. ले काट्छ। कति भोल्टेज?`],B*l*v,[1,B,l],[`Blv = ${B} × ${l} × ${v} = ${B*l*v}`],'high-voltage',V)},
 ()=>{const k=R(2,10),s=R(1,9)*10;return n([`${s*k} turns on the first coil, ${s} on the second. How many times lower is the voltage out?`,`पहिलोमा ${s*k} फन्का, दोस्रोमा ${s}। आउटपुट कति गुणा कम हुन्छ?`],k,[1,2,3],[`${s*k} ÷ ${s} = ${k}`],'electric-plug')},
 ()=>{const k=pick([2,4,5,10]),s=R(1,9)*10;return n([`A transformer has ${s} turns in and ${s*k} turns out. 12 V goes in. What comes out?`,`ट्रान्सफर्मरमा इनपुट ${s} र आउटपुट ${s*k} फन्का छन्। 12 V दिँदा कति आउँछ?`],12*k,[2,12,5],[`12 × ${k} = ${12*k}`],'electric-plug',V)},
 ()=>{const L=R(1,6),i=2*R(1,5);return n([`A ${L} H coil carries ${i} A. How much energy is stored?`,`${L} H को कुण्डलीमा ${i} A बग्छ। कति ऊर्जा जम्मा हुन्छ?`],L*i*i/2,[1,L,i],[`½LI² = ½ × ${L} × ${i*i} = ${L*i*i/2}`],'high-voltage',J)}],f:`
Lenz’s law comes from keeping... ~ लेन्जको नियम केको संरक्षणबाट आउँछ? || Energy ~ ऊर्जा | Charge ~ चार्ज | Mass ~ पिण्ड
A magnet falls through a copper pipe... ~ तामाको नलीभित्र चुम्बक कसरी खस्छ? |magnet| Slowly ~ बिस्तारै | Faster than free fall ~ अझ छिटो | Not at all ~ खस्दै खस्दैन
Why is a transformer core made of thin sheets? ~ ट्रान्सफर्मरको कोर पातला पाताबाट किन बनाइन्छ? || To cut eddy currents ~ एडी धारा घटाउन | To look nice ~ राम्रो देखिन | To make it heavy ~ गह्रौँ बनाउन
Does a transformer work with a battery? ~ ट्रान्सफर्मर ब्याट्रीले चल्छ? |battery| No, it needs changing current ~ चल्दैन, फेरिने धारा चाहिन्छ | Yes ~ चल्छ | Only at night ~ राति मात्र
Which one turns motion into electricity? ~ चाललाई बिजुलीमा बदल्ने कुन हो? |wind-face| Generator ~ जेनेरेटर | Motor ~ मोटर | Heater ~ हिटर
Why is power sent at high voltage? ~ बिजुली उच्च भोल्टेजमा किन पठाइन्छ? |high-voltage| Less heat is lost in the wires ~ तारमा ताप कम खेर जान्छ | It is prettier ~ राम्रो देखिन्छ | Wires get longer ~ तार लामो हुन्छ`}),
wk('Alternating current ~ प्रत्यावर्ती धारा','rms = peak ÷ √2. Coil: current lags. Capacitor: current leads. ~ RMS = शिखर ÷ √2। कुण्डली: धारा पछि। क्यापासिटर: धारा अगाडि।','electric-plug',{m:[
 ()=>{const [r,x,Z]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[4,3,5]]);return n([`R = ${r} Ω and the reactance is ${x} Ω, in series. What is the impedance?`,`R = ${r} Ω र रियाक्टेन्स ${x} Ω श्रेणीमा। इम्पिडेन्स कति?`],Z,[1,2,3],[`√(${r}² + ${x}²) = ${Z}`],'electric-plug',O)},
 ()=>{const a=R(20,40),b=R(5,15);return n([`X of the coil is ${a} Ω, X of the capacitor ${b} Ω. What is the net reactance?`,`कुण्डलीको X ${a} Ω, क्यापासिटरको X ${b} Ω। खुद रियाक्टेन्स कति?`],a-b,[1,2,5],[`${a} − ${b} = ${a-b}`],'electric-plug',O)},
 ()=>{const v=R(2,9)*20,z1=pick([4,5,10,20]);return n([`${v} V rms across ${z1} Ω. What is the rms current?`,`${z1} Ω मा RMS ${v} V छ। RMS धारा कति?`],v/z1,[1,2,3],[`${v} ÷ ${z1} = ${v/z1}`],'electric-plug',A)},
 ()=>{const v=pick([100,200,220]),i=R(1,5),p=pick([.5,.8,1]);return n([`${v} V, ${i} A and power factor ${p}. What is the power?`,`${v} V, ${i} A र पावर फ्याक्टर ${p}। सामर्थ्य कति?`],Math.round(v*i*p),[10,20,50],[`${v} × ${i} × ${p} = ${Math.round(v*i*p)}`],'light-bulb',W)},
 ()=>{const p=R(1,9)*10;return c([`The peak voltage is ${p}√2 V. What is the rms voltage?`,`शिखर भोल्टेज ${p}√2 V छ। RMS भोल्टेज कति?`],V(p),[V(p*2),V(p+5)],[`${p}√2 ÷ √2 = ${p}`],'electric-plug')}],f:`
The mains in Nepal has a frequency of... ~ नेपालमा घरको बिजुलीको आवृत्ति कति हो? |electric-plug| 50 Hz ~ 50 हर्ज | 60 Hz ~ 60 हर्ज | 5 Hz ~ 5 हर्ज
At resonance in series RLC, the impedance is... ~ श्रेणी RLC को अनुनादमा इम्पिडेन्स कति हुन्छ? || Just R ~ R मात्र | Endless ~ अनन्त | Zero ~ शून्य
At resonance the current is... ~ अनुनादमा धारा कस्तो हुन्छ? || The most ~ सबैभन्दा बढी | The least ~ सबैभन्दा कम | Zero ~ शून्य
In a pure capacitor, the current... the voltage by 90° ~ शुद्ध क्यापासिटरमा धारा भोल्टेजभन्दा 90° ले... || Leads ~ अगाडि हुन्छ | Lags ~ पछि हुन्छ | Equals ~ बराबर हुन्छ
In a pure coil, the average power used is... ~ शुद्ध कुण्डलीमा औसत सामर्थ्य खपत कति हुन्छ? || Zero ~ शून्य | V × I | The most ~ सबैभन्दा धेरै`}),
wk('Electrons and photons ~ इलेक्ट्रोन र फोटोन','hf = φ + greatest kinetic energy. ~ hf = φ + अधिकतम गतिज ऊर्जा।','light-bulb',{m:[
 ()=>{const w=R(2,4),k=R(1,5);return n([`A ${w+k} eV photon hits a metal with work function ${w} eV. What is the greatest energy of an electron?`,`${w+k} eV को फोटोनले ${w} eV कार्यफलन भएको धातुमा ठोक्कियो। इलेक्ट्रोनको अधिकतम ऊर्जा कति?`],k,[1,2,3],[`${w+k} − ${w} = ${k}`],'light-bulb',eV)},
 ()=>{const k=R(1,6);return n([`The fastest electrons have ${k} eV. What voltage stops them?`,`सबैभन्दा छिटो इलेक्ट्रोनको ऊर्जा ${k} eV छ। कति भोल्टेजले रोक्छ?`],k,[1,2,3],[`eVₛ = ${k} eV`],'prohibited',V)},
 ()=>{const l=pick([310,248,620,400,496]),E={310:4,248:5,620:2,400:3.1,496:2.5}[l];return c([`E = 1240 ÷ λ, in eV and nm. What is the energy of ${l} nm light?`,`E = 1240 ÷ λ (eV र nm)। ${l} nm प्रकाशको ऊर्जा कति?`],eV(E),[eV(E+1),eV(E*2)],[`1240 ÷ ${l} = ${E}`],'rainbow')},
 ()=>{const k=R(2,9);return c([`An oil drop has ${k} extra electrons. What is its charge?`,`तेलको थोपामा ${k} बढी इलेक्ट्रोन छन्। चार्ज कति?`],`−${f2(1.6*k)} × 10⁻¹⁹ C`,[`−1.6 × 10⁻¹⁹ C`,`+${f2(1.6*k)} × 10⁻¹⁹ C`],[`${k} × 1.6 = ${f2(1.6*k)}`],'oil-drum')}],s:`
What does brighter light of the same colour change? ~ उही रङको चम्किलो प्रकाशले के बढाउँछ? | Number of electrons ~ इलेक्ट्रोनको सङ्ख्या, The photo current ~ फोटो धारा | More photons knock out more electrons. ~ धेरै फोटोनले धेरै इलेक्ट्रोन निकाल्छन्।
What does light of higher frequency change? ~ बढी आवृत्तिको प्रकाशले के बढाउँछ? | Energy of each electron ~ प्रत्येक इलेक्ट्रोनको ऊर्जा, The stopping voltage ~ रोक्ने विभव | Each photon carries more energy. ~ प्रत्येक फोटोनमा बढी ऊर्जा हुन्छ।`,f:`
Who measured the charge of the electron with oil drops? ~ तेलको थोपाले इलेक्ट्रोनको चार्ज कसले नापे? |oil-drum| Millikan ~ मिलिकन | Bohr ~ बोर | Faraday ~ फ्याराडे
Who measured e/m of the electron? ~ इलेक्ट्रोनको e/m कसले नापे? || J. J. Thomson ~ जे. जे. थोमसन | Millikan ~ मिलिकन | Rutherford ~ रदरफोर्ड
Below the threshold frequency, bright light frees... ~ देहली आवृत्तिभन्दा कममा चम्किलो प्रकाशले कति इलेक्ट्रोन निकाल्छ? || No electrons ~ एउटा पनि निकाल्दैन | Many electrons ~ धेरै | One electron ~ एउटा
Who won the Nobel Prize for the photoelectric law? ~ फोटोइलेक्ट्रिक नियमका लागि नोबेल कसले पाए? |trophy| Einstein ~ आइन्स्टाइन | Newton ~ न्युटन | Edison ~ एडिसन
The work function is the energy needed to... ~ कार्यफलन भनेको के गर्न चाहिने ऊर्जा हो? || Free one electron ~ एउटा इलेक्ट्रोन निकाल्न | Melt the metal ~ धातु पगाल्न | Light a bulb ~ बत्ती बाल्न`}),
wk('Diodes and gates ~ डायोड र लजिक गेट','A diode lets current go one way only. ~ डायोडले धारा एकातिर मात्र जान दिन्छ।','robot',{m:[
 ()=>{const g=pick(['AND','OR','NAND','NOR']),a=R(0,1),b=R(0,1),v={AND:a&b,OR:a|b,NAND:1-(a&b),NOR:1-(a|b)}[g];return c([`${g} gate: A = ${a}, B = ${b}. What comes out?`,`${g} गेट: A = ${a}, B = ${b}। आउटपुट कति?`],String(v),[String(1-v),['Nothing','केही आउँदैन']],[['AND needs both. OR needs one. The N turns it over.','AND लाई दुवै, OR लाई एउटा चाहिन्छ। N ले उल्टाउँछ।']],'robot')},
 pairs([['A · B','A · B',['AND','AND']],['A + B','A + B',['OR','OR']],['Ā','Ā',['NOT','NOT']],['(A · B)′','(A · B)′',['NAND','NAND']],['(A + B)′','(A + B)′',['NOR','NOR']]],e=>`Which gate gives ${e}?`,k=>`${k} दिने गेट कुन हो?`,'robot')],s:`
Which one makes P-type silicon? ~ P प्रकारको सिलिकन बनाउने कुन हो? | Boron ~ बोरोन, Aluminium ~ आल्मुनियम, Indium ~ इन्डियम | It has 3 outer electrons, so it leaves a hole. ~ बाहिरी 3 इलेक्ट्रोन भएकाले प्वाल (होल) बन्छ।
Which one makes N-type silicon? ~ N प्रकारको सिलिकन बनाउने कुन हो? | Phosphorus ~ फस्फोरस, Arsenic ~ आर्सेनिक, Antimony ~ एन्टिमोनी | It has 5 outer electrons, so one is free. ~ बाहिरी 5 इलेक्ट्रोन भएकाले एउटा स्वतन्त्र हुन्छ।`,f:`
In forward bias, P joins the... of the battery ~ फरवार्ड बायसमा P ब्याट्रीको कतापट्टि जोडिन्छ? |battery| Plus end ~ धन छेउ | Minus end ~ ऋण छेउ | Middle ~ बिच
In reverse bias, the empty layer gets... ~ रिभर्स बायसमा रिक्त तह कस्तो हुन्छ? || Wider ~ चौडा | Thinner ~ पातलो | Hot ~ तातो
A silicon diode starts to conduct at about... ~ सिलिकन डायोड करिब कति भोल्टमा चल्न थाल्छ? || 0.7 V ~ 0.7 भोल्ट | 7 V ~ 7 भोल्ट | 70 V ~ 70 भोल्ट
A rectifier turns... ~ रेक्टिफायरले के गर्छ? |electric-plug| AC into DC ~ AC लाई DC बनाउँछ | DC into AC ~ DC लाई AC बनाउँछ | Heat into light ~ तापलाई प्रकाश बनाउँछ
A full-wave bridge rectifier has... diodes ~ फुल-वेभ ब्रिज रेक्टिफायरमा कति डायोड हुन्छन्? || 4 | 1 | 7
Which gate can build all the others? ~ अरू सबै गेट बनाउन सकिने गेट कुन हो? || NAND | AND | OR
What does a capacitor do after a rectifier? ~ रेक्टिफायरपछि क्यापासिटरले के गर्छ? || Smooths the output ~ आउटपुट समतल बनाउँछ | Cuts it off ~ काटिदिन्छ | Makes light ~ प्रकाश दिन्छ
Which diode gives out light? ~ प्रकाश दिने डायोड कुन हो? |light-bulb| LED | Zener ~ जेनर | Rectifier ~ रेक्टिफायर`}),
wk('Atoms, spectra and X-rays ~ परमाणु, वर्णपट र एक्स-रे','Hydrogen: Eₙ = −13.6 ÷ n² eV. ~ हाइड्रोजन: Eₙ = −13.6 ÷ n² eV।','atom-symbol',{m:[
 ()=>{const k=R(1,4),E=[13.6,3.4,1.51,.85][k-1];return c([`What is the energy of hydrogen at n = ${k}?`,`हाइड्रोजनको n = ${k} मा ऊर्जा कति?`],`−${E} eV`,shuf([13.6,3.4,1.51,.85].filter(x=>x!==E)).map(x=>`−${x} eV`),[`−13.6 ÷ ${k*k} = −${E}`],'atom-symbol')},
 ()=>{const k=R(2,5);return n([`The first Bohr orbit has radius r. Orbit ${k} is how many times bigger?`,`बोरको पहिलो कक्षको अर्धव्यास r छ। ${k} औँ कक्ष कति गुणा ठुलो हुन्छ?`],k*k,[1,2,k],[`n² = ${k*k}`],'atom-symbol')},
 pairs([['Lyman','लाइमन',['Ultraviolet','पराबैजनी']],['Balmer','बाल्मर',['Visible','दृश्य']],['Paschen','पास्चेन',['Infrared','अवरक्त']]],e=>`${e} series: what kind of light?`,k=>`${k} श्रेणी: कस्तो प्रकाश?`,'rainbow'),
 pairs([['Lyman','लाइमन',['n = 1','n = 1']],['Balmer','बाल्मर',['n = 2','n = 2']],['Paschen','पास्चेन',['n = 3','n = 3']],['Brackett','ब्राकेट',['n = 4','n = 4']]],e=>`${e} series: where do the electrons land?`,k=>`${k} श्रेणी: इलेक्ट्रोन कहाँ झर्छन्?`,'atom-symbol'),
 ()=>{const k=R(2,5);return n([`A particle’s momentum grows ${k} times. Its de Broglie wave becomes how many times shorter?`,`कणको संवेग ${k} गुणा भयो। डि ब्रोग्ली तरङ्गदैर्घ्य कति गुणा छोटो हुन्छ?`],k,[1,2,3],[`λ = h ÷ p`],'water-wave')}],f:`
How much energy frees the electron of hydrogen from n = 1? ~ हाइड्रोजनको n = 1 बाट इलेक्ट्रोन निकाल्न कति ऊर्जा चाहिन्छ? || 13.6 eV | 3.4 eV | 1 eV
Bragg’s law is... ~ ब्रागको नियम कुन हो? || 2d sin θ = nλ ~ 2d SIN θ = nλ | λ = h/p | E = mc²
X-rays are made when fast electrons... ~ एक्स-रे कहिले बन्छ? |x-ray| Hit a heavy metal ~ छिटो इलेक्ट्रोन भारी धातुमा ठोक्किँदा | Fall in water ~ पानीमा खस्दा | Rest ~ स्थिर हुँदा
Heisenberg said we can’t know both exactly: position and... ~ हाइजेनबर्गअनुसार स्थानसँगै ठ्याक्कै थाहा नहुने के हो? || Momentum ~ संवेग | Colour ~ रङ | Charge ~ चार्ज
In Bohr’s atom, angular momentum comes in steps of... ~ बोरको परमाणुमा कोणीय संवेग कतिका खुड्किलामा हुन्छ? || h/2π | h | 2h`}),
wk('Radioactivity ~ रेडियोधर्मिता','After each half-life, half is left. ~ प्रत्येक अर्धआयुपछि आधा बाँकी रहन्छ।','radioactive',{m:[
 ()=>{const k=R(1,5);return c([`What part is left after ${k} half-${k===1?'life':'lives'}?`,`${k} अर्धआयुपछि कति भाग बाँकी रहन्छ?`],`1/${2**k}`,[`1/${2**(k+1)}`,`1/${2*k+1}`],[`(½)${U(k)} = 1/${2**k}`],'radioactive')},
 ()=>{const h=R(2,9),k=R(2,4),a=2**k*R(2,9);return n([`${a} g has a half-life of ${h} days. How many grams are left after ${h*k} days?`,`${a} ग्रामको अर्धआयु ${h} दिन छ। ${h*k} दिनपछि कति ग्राम बाँकी?`],a/2**k,[1,2,3],[`${h*k} ÷ ${h} = ${k}`,`${a} ÷ ${2**k} = ${a/2**k}`],'radioactive')},
 ()=>{const Z=R(84,94),M=Z*2+R(40,50),k=R(0,1);return c([`A nucleus with Z = ${Z}, A = ${M} gives out ${k?'an alpha':'a beta minus'} ray. What is left?`,`Z = ${Z}, A = ${M} को न्युक्लियसबाट ${k?'अल्फा':'बिटा'} निस्क्यो। के बाँकी रहन्छ?`],k?`Z = ${Z-2}, A = ${M-4}`:`Z = ${Z+1}, A = ${M}`,k?[`Z = ${Z+1}, A = ${M}`,`Z = ${Z-4}, A = ${M-2}`]:[`Z = ${Z-2}, A = ${M-4}`,`Z = ${Z}, A = ${M-1}`],[k?['Alpha takes away 2 protons and 2 neutrons.','अल्फाले 2 प्रोटोन र 2 न्युट्रोन लैजान्छ।']:['Beta turns a neutron into a proton.','बिटामा न्युट्रोन प्रोटोन बन्छ।']],'radioactive')},
 pairs([['Alpha','अल्फा',['Paper','कागज']],['Beta','बिटा',['A thin sheet of aluminium','आल्मुनियमको पातलो पाता']],['Gamma','गामा',['Thick lead','बाक्लो सिसा']]],e=>`What is enough to stop ${e.toLowerCase()} rays?`,k=>`${k} किरण रोक्न के पुग्छ?`,'radioactive')],f:`
Which ray has no charge? ~ चार्ज नभएको किरण कुन हो? || Gamma ~ गामा | Alpha ~ अल्फा | Beta ~ बिटा
What does carbon-14 tell us? ~ कार्बन-14 ले के बताउँछ? |bone| The age of old remains ~ पुराना अवशेषको उमेर | The weight of a rock ~ ढुङ्गाको तौल | The time of day ~ दिनको समय
What does a Geiger–Müller tube count? ~ गाइगर–मुलर ट्युबले के गन्छ? || Radiation ~ विकिरण | People ~ मान्छे | Money ~ पैसा
The half-life is about... of the mean life ~ अर्धआयु औसत आयुको करिब कति हुन्छ? || 0.693 | 2 | 10
Which use of radiation helps the sick? ~ बिरामीलाई सघाउने विकिरणको प्रयोग कुन हो? |hospital| Treating cancer ~ क्यान्सरको उपचार | Making tea ~ चिया बनाउन | Painting toys ~ खेलौना रङ्गाउन
Can heating make a sample decay faster? ~ तताएर क्षय छिटो पार्न सकिन्छ? |fire| No ~ सकिँदैन | Yes ~ सकिन्छ | Only in the dark ~ अँध्यारोमा मात्र`}),
wk('New physics and earthquakes ~ नयाँ भौतिक विज्ञान र भूकम्प','P waves come first, then S, then the surface waves. ~ पहिले P, अनि S, अनि सतही तरङ्ग आउँछ।','globe-showing-asia-australia',{m:[
 pairs([['P wave','P तरङ्ग',['Fastest, goes through liquid too','सबैभन्दा छिटो, तरलमा पनि जाने']],['S wave','S तरङ्ग',['Slower, only through solids','ढिलो, ठोसमा मात्र जाने']],['Surface wave','सतही तरङ्ग',['Last, does the most damage','अन्तिम, सबैभन्दा क्षति गर्ने']]],e=>`What is true of a ${e}?`,k=>`${k} कस्तो हुन्छ?`,'globe-showing-asia-australia'),
 ()=>{const d=R(1,9)*8;return n([`An S wave comes ${d} s after the P wave. Each second means about 8 km. How far was the quake?`,`P तरङ्गको ${d} से. पछि S आयो। प्रत्येक सेकेन्डले करिब 8 किमी जनाउँछ। भूकम्प कति टाढा?`],d*8,[8,16,20],[`${d} × 8 = ${d*8}`],'globe-showing-asia-australia',unit('km','किमी'))},
 ()=>{const a=R(4,7),k=R(1,2);return n([`Magnitude ${a+k} shakes the ground how many times more than magnitude ${a}?`,`${a+k} म्याग्निच्युडले ${a} भन्दा जमिन कति गुणा बढी हल्लाउँछ?`],10**k,[5,20,2],[['Each step is 10 times more shaking.','प्रत्येक अङ्कमा हल्लाइ 10 गुणा बढ्छ।']],'globe-showing-asia-australia')}],f:`
Where was the centre of the April 2015 earthquake in Nepal? ~ सन् 2015 अप्रिलको भूकम्पको केन्द्र कहाँ थियो? |globe-showing-asia-australia| Barpak, Gorkha ~ बारपाक, गोरखा | Jhapa ~ झापा | Dhangadhi ~ धनगढी
What was its magnitude? ~ त्यसको म्याग्निच्युड कति थियो? || 7.8 | 4.2 | 9.9
What should you do indoors in an earthquake? ~ भूकम्पमा घरभित्र के गर्ने? || Drop, cover and hold on ~ घुँडा टेक, ओत लाग, समात | Run to the lift ~ लिफ्टतिर दौड | Stand by a window ~ झ्यालनेर उभि
Gravitational waves were first caught in... ~ गुरुत्वाकर्षण तरङ्ग पहिलो पटक कहिले समातियो? |milky-way| 2015 | 1815 | 1950
What makes strong gravitational waves? ~ बलियो गुरुत्वाकर्षण तरङ्ग केले बनाउँछ? |new-moon| Two black holes joining ~ दुई ब्ल्याक होल जोडिँदा | A bus braking ~ बस रोकिँदा | Rain ~ वर्षा
Where was the Higgs boson found in 2012? ~ सन् 2012 मा हिग्स बोसोन कहाँ भेटियो? |atom-symbol| CERN ~ सर्न | The Moon ~ चन्द्रमा | Everest ~ सगरमाथा
The Higgs field gives particles their... ~ हिग्स क्षेत्रले कणलाई के दिन्छ? || Mass ~ पिण्ड | Colour ~ रङ | Name ~ नाम
A nanometre is... ~ एक न्यानोमिटर कति हो? || One billionth of a metre ~ मिटरको अर्बौँ भाग | One tenth of a metre ~ मिटरको दसौँ भाग | 1,000 metres ~ 1,000 मिटर
Graphene is a sheet of... just one atom thick ~ एक परमाणु बाक्लो ग्राफिन केको पाता हो? || Carbon ~ कार्बन | Gold ~ सुन | Salt ~ नुन
Which tool writes down shaking of the ground? ~ जमिनको हल्लाइ लेख्ने यन्त्र कुन हो? || Seismograph ~ सिस्मोग्राफ | Barometer ~ ब्यारोमिटर | Telescope ~ दूरबिन`})
];
}
