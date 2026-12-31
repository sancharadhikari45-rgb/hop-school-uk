/* NEPAL CLASS 11 PHYSICS, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of the government physics curriculum for Class 11. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(111,'physics'), {R,pick,shuf,num,how} = KIT;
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

COURSE[111].physics = [
/* ---- first term ---- */
wk('Quantities and dimensions ~ भौतिक परिमाण र विमा','Force = mass × acceleration, so its dimension is [MLT⁻²]. ~ बल = पिण्ड × प्रवेग, त्यसैले विमा [MLT⁻²]।','straight-ruler',{m:[
 pairs([['Speed','वेग',['[LT⁻¹]','[LT⁻¹]']],['Acceleration','प्रवेग',['[LT⁻²]','[LT⁻²]']],['Force','बल',['[MLT⁻²]','[MLT⁻²]']],['Energy','ऊर्जा',['[ML²T⁻²]','[ML²T⁻²]']],['Power','सामर्थ्य',['[ML²T⁻³]','[ML²T⁻³]']],['Pressure','चाप',['[ML⁻¹T⁻²]','[ML⁻¹T⁻²]']],['Momentum','संवेग',['[MLT⁻¹]','[MLT⁻¹]']],['Density','घनत्व',['[ML⁻³]','[ML⁻³]']]],e=>`What is the dimension of ${e.toLowerCase()}?`,k=>`${k}को विमा कुन हो?`),
 pairs([['Newton','न्युटन',['kg m/s²','kg m/s²']],['Joule','जुल',['N m','N m']],['Watt','वाट',['J/s','J/s']],['Pascal','पास्कल',['N/m²','N/m²']],['Hertz','हर्ज',['1/s','1/s']]],e=>`One ${e.toLowerCase()} is the same as one...`,k=>`एक ${k} बराबर एक...`)],s:`
Which pair has the same dimension? ~ एउटै विमा भएको जोडी कुन हो? | Work and energy ~ कार्य र ऊर्जा, Force and weight ~ बल र तौल, Pressure and stress ~ चाप र तनाव | Both can use one unit. ~ दुवैको एकाइ एउटै हुन्छ।
Which pair does NOT have the same dimension? ~ विमा नमिल्ने जोडी कुन हो? | Force and energy ~ बल र ऊर्जा, Speed and acceleration ~ वेग र प्रवेग, Mass and weight ~ पिण्ड र तौल | Their units are different. ~ यिनका एकाइ फरक छन्।`,f:`
Which quantity has no dimension? ~ विमारहित परिमाण कुन हो? || Strain ~ विकृति | Stress ~ तनाव | Speed ~ वेग
The principle of homogeneity says... ~ समघातताको सिद्धान्त के हो? || Both sides have the same dimension ~ दुवैतिर विमा उही हुन्छ | Both sides have no units ~ दुवैतिर एकाइ हुँदैन | All formulas are equal ~ सबै सूत्र बराबर हुन्छन्
What can dimensions NOT tell us? ~ विमाले के बताउन सक्दैन? || The number ½ in a formula ~ सूत्रको ½ अङ्क | If units match ~ एकाइ मिल्छ कि | The unit of a quantity ~ परिमाणको एकाइ
The SI unit of luminous intensity is... ~ प्रकाशको तीव्रताको एसआई एकाइ कुन हो? |light-bulb| Candela ~ क्यान्डेला | Mole ~ मोल | Kelvin ~ केल्भिन`}),
wk('Measuring well ~ सही नाप र त्रुटि','Percent error = error ÷ value × 100. When you multiply, percent errors add. ~ प्रतिशत त्रुटि = त्रुटि ÷ मान × 100। गुणनमा त्रुटि जोडिन्छ।','stopwatch',{m:[
 ()=>{const v=pick([20,25,50,100,200]),p=R(1,5),e=v*p/100;return n([`A length is ${v} ± ${f2(e,2)} cm. What is the percent error?`,`लम्बाइ ${v} ± ${f2(e,2)} सेमी छ। प्रतिशत त्रुटि कति?`],p,[1,2,3],[`${f2(e,2)} ÷ ${v} × 100 = ${p}`],'straight-ruler',pct)},
 ()=>{const a=R(1,4),b=R(1,4);return n([`Length has ${a}% error, width ${b}%. What is the error in the area?`,`लम्बाइमा ${a}% र चौडाइमा ${b}% त्रुटि छ। क्षेत्रफलमा कति?`],a+b,[1,2],[`${a} + ${b} = ${a+b}`],null,pct)},
 ()=>{const a=R(1,5);return n([`The side of a cube has ${a}% error. What is the error in its volume?`,`घनको भुजामा ${a}% त्रुटि छ। आयतनमा कति?`],3*a,[a,1],[`3 × ${a} = ${3*a}`],'ice',pct)},
 ()=>{const [x,k]=pick([['0.0045',2],['4.50',3],['1002',4],['0.120',3],['3.0',2],['56.78',4],['0.007',1],['10.05',4]]);return n([`How many significant figures has ${x}?`,`${x} मा सार्थक अङ्क कति छन्?`],k,[1,2],[['Zeros at the front do not count.','अगाडिका शून्य गनिँदैनन्।']],'input-numbers')}],f:`
Readings close together but far from the truth are... ~ एकअर्कासँग मिल्ने तर सत्यभन्दा टाढाका नाप कस्ता हुन्? || Precise, not accurate ~ सूक्ष्म तर यथार्थ होइन | Accurate, not precise ~ यथार्थ तर सूक्ष्म होइन | Both ~ दुवै
A scale that always shows 1 kg too much has a... ~ सधैँ 1 किलो बढी देखाउने तराजुमा कस्तो त्रुटि छ? |balance-scale| Systematic error ~ व्यवस्थित त्रुटि | Random error ~ आकस्मिक त्रुटि | No error ~ त्रुटि छैन
How do you make random error smaller? ~ आकस्मिक त्रुटि कसरी घटाउने? || Repeat and take the mean ~ दोहोर्‍याएर औसत लिने | Measure once ~ एक पटक नाप्ने | Use a bigger font ~ ठुलो अक्षर लेख्ने
Which tool measures the thickness of a wire best? ~ तारको मोटाइ नाप्न सबैभन्दा राम्रो साधन कुन हो? || Screw gauge ~ स्क्रु गेज | Metre rule ~ मिटर स्केल | Tape ~ फित्ता`}),
wk('Vectors in physics ~ भौतिक विज्ञानमा भेक्टर','Split a vector: F cos θ along, F sin θ up. ~ भेक्टर टुक्र्याऊ: तेर्सो F COS θ, ठाडो F SIN θ।','compass',{m:[
 ()=>{const [a,b,h]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]);return n([`You walk ${a} km east, then ${b} km north. How far are you from the start?`,`${a} किमी पूर्व, अनि ${b} किमी उत्तर हिँड्यौ। सुरुबाट कति टाढा छौ?`],h,[1,2,3],[`√(${a}² + ${b}²) = ${h}`],'compass',unit('km','किमी'))},
 ()=>{const F=R(2,20)*2;return n([`A ${F} N force acts at 60° to the ground. What is its part along the ground?`,`${F} न्युटन बल जमिनसँग 60° मा छ। तेर्सो भाग कति?`],F/2,[1,2,F/2],[`${F} × 1/2 = ${F/2}`],'right-arrow',N)},
 ()=>{const F=R(2,20)*2;return n([`A ${F} N force acts at 30° to the ground. What is its upward part?`,`${F} न्युटन बल जमिनसँग 30° मा छ। ठाडो भाग कति?`],F/2,[1,2,F/2],[`${F} × 1/2 = ${F/2}`],'up-arrow',N)},
 ()=>{const a=R(3,12),b=R(1,a-1);return n([`Two forces of ${a} N and ${b} N pull opposite ways. What is the resultant?`,`${a} र ${b} न्युटन बल विपरीत दिशामा तान्छन्। परिणामी कति?`],a-b,[1,2,b],[`${a} − ${b} = ${a-b}`],'left-right-arrow',N)}],s:`
Which one is a vector? ~ भेक्टर परिमाण कुन हो? | Velocity ~ गति (दिशासहित), Force ~ बल, Displacement ~ विस्थापन, Momentum ~ संवेग | It has size and direction. ~ यसमा मान र दिशा दुवै हुन्छ।
Which one is a scalar? ~ स्केलर परिमाण कुन हो? | Mass ~ पिण्ड, Time ~ समय, Energy ~ ऊर्जा, Temperature ~ तापक्रम | It has size only. ~ यसमा मान मात्र हुन्छ।`,f:`
Work is which product of force and displacement? ~ कार्य बल र विस्थापनको कस्तो गुणनफल हो? || Dot product ~ स्केलर गुणनफल | Cross product ~ भेक्टर गुणनफल | Sum ~ जोड
Torque is which product of distance and force? ~ टर्क दूरी र बलको कस्तो गुणनफल हो? |wrench| Cross product ~ भेक्टर गुणनफल | Dot product ~ स्केलर गुणनफल | Difference ~ अन्तर
The cross product of two parallel vectors is... ~ दुई समानान्तर भेक्टरको भेक्टर गुणनफल कति हुन्छ? || 0 | 1 | -1`}),
wk('Motion in a line ~ सिधा रेखामा चाल','v = u + at. s = ut + ½at². v² = u² + 2as. ~ v = u + at। s = ut + ½at²। v² = u² + 2as।','racing-car',{m:[
 ()=>{const u=R(0,10),a=R(1,6),t=R(2,9);return n([`A car at ${u} m/s speeds up at ${a} m/s². What is its speed after ${t} s?`,`${u} मि./से. को गाडी ${a} मि./से.² ले बढ्छ। ${t} सेकेन्डपछि वेग कति?`],u+a*t,[1,2,a],[`${u} + ${a} × ${t} = ${u+a*t}`],'automobile',mps)},
 ()=>{const a=R(1,5)*2,t=R(2,8);return n([`A bus starts from rest with ${a} m/s². How far does it go in ${t} s?`,`बस विश्रामबाट ${a} मि./से.² ले चल्छ। ${t} सेकेन्डमा कति दूरी?`],a*t*t/2,[a,t,2],[`½ × ${a} × ${t}² = ${a*t*t/2}`],'bus',m)},
 ()=>{const t=R(1,8);return n([`A stone falls from rest for ${t} s. Take g = 10. How far does it fall?`,`ढुङ्गा विश्रामबाट ${t} से. झर्छ। g = 10। कति झर्छ?`],5*t*t,[5,10,t],[`½ × 10 × ${t}² = ${5*t*t}`],'rock',m)},
 ()=>{const v=R(1,9)*10,a=R(2,5);return n([`A bike at ${v} m/s stops in ${a} s. What is the size of its deceleration?`,`${v} मि./से. को बाइक ${a} सेकेन्डमा रोकियो। मन्दनको मान कति?`],v/a,[1,2,5],[`${v} ÷ ${a} = ${f2(v/a)}`],'motorcycle',x=>acc(f2(x)))},
 ()=>{const a=R(5,30),b=R(5,30);return n([`Two buses drive towards each other at ${a} m/s and ${b} m/s. How fast do they close in?`,`दुई बस ${a} र ${b} मि./से. ले एकअर्कातिर आउँछन्। सापेक्षिक वेग कति?`],a+b,[1,2,5],[`${a} + ${b} = ${a+b}`],'bus',mps)}],f:`
The slope of a distance-time graph is... ~ दूरी समय ग्राफको झुकावले के दिन्छ? |chart-increasing| Speed ~ वेग | Distance ~ दूरी | Force ~ बल
The slope of a velocity-time graph is... ~ गति समय ग्राफको झुकावले के दिन्छ? |chart-increasing| Acceleration ~ प्रवेग | Displacement ~ विस्थापन | Mass ~ पिण्ड
The area under a velocity-time graph is... ~ गति समय ग्राफमुनिको क्षेत्रफलले के दिन्छ? |bar-chart| Displacement ~ विस्थापन | Acceleration ~ प्रवेग | Force ~ बल`}),
wk('Projectiles ~ प्रक्षेप्य चाल','Sideways speed stays the same. Only the up and down speed changes. ~ तेर्सो वेग उही रहन्छ। ठाडो वेग मात्र बदलिन्छ।','soccer-ball',{m:[
 ()=>{const u=R(1,4)*20;return n([`A ball is kicked at ${u} m/s, 30° up. g = 10. How long is it in the air?`,`बल ${u} मि./से., 30° माथि हानियो। g = 10। कति समय हावामा रहन्छ?`],u/10,[1,2,3],[`2 × ${u} × 1/2 ÷ 10 = ${u/10}`],'soccer-ball',sec)},
 ()=>{const u=R(1,6)*10;return n([`A ball is thrown at ${u} m/s, 45° up. g = 10. How far does it land?`,`बल ${u} मि./से., 45° माथि फालियो। g = 10। कति टाढा खस्छ?`],u*u/10,[5,10,u],[`u²/g = ${u*u}/10 = ${u*u/10}`],'baseball',m)},
 ()=>{const u=R(1,4)*20;return n([`A ball goes up at ${u} m/s, 30° up. g = 10. How high does it go?`,`बल ${u} मि./से., 30° माथि जान्छ। g = 10। कति माथि पुग्छ?`],u*u/80,[1,5,2],[[`Upward speed ${u/2} m/s`,`ठाडो वेग ${u/2} मि./से.`],`${u/2}² ÷ 20 = ${u*u/80}`],'volleyball',m)},
 ()=>{const v=R(3,30),t=R(1,5);return n([`A stone is thrown level at ${v} m/s from a cliff and lands after ${t} s. How far out?`,`भिरबाट ढुङ्गा तेर्सो ${v} मि./से. ले फालियो, ${t} से. पछि खस्यो। कति पर?`],v*t,[1,v,2],[`${v} × ${t} = ${v*t}`],'mountain',m)},
 ()=>{const a=R(16,44);return n([`${a}° gives some range. Which other angle gives the same range?`,`${a}° मा जति टाढा पुग्छ, अरू कुन कोणमा उति नै पुग्छ?`],90-a,[5,10,1],[`90 − ${a} = ${90-a}`],'triangular-ruler',x=>`${x}°`)}],f:`
What shape is the path of a projectile? ~ प्रक्षेप्यको बाटो कस्तो आकारको हुन्छ? || Parabola ~ पाराबोला | Circle ~ वृत्त | Straight line ~ सिधा रेखा
Which angle gives the greatest range? ~ कुन कोणमा सबैभन्दा टाढा पुग्छ? || 45° | 90° | 30°
At the top of its path, a projectile’s upward speed is... ~ बाटोको टुप्पोमा प्रक्षेप्यको ठाडो वेग कति हुन्छ? || 0 | Greatest ~ सबैभन्दा बढी | g
One ball is dropped, one thrown level, from the same height. Which lands first? ~ एउटै उचाइबाट एउटा बल छाडियो, अर्को तेर्सो फालियो। कुन पहिले खस्छ? || Both together ~ दुवै सँगै | The dropped one ~ छाडेको | The thrown one ~ फालेको`}),
wk('Newton’s laws and momentum ~ न्युटनका नियम र संवेग','F = ma. Momentum p = mv. Impulse = F × t. ~ F = ma। संवेग p = mv। आवेग = F × t।','boxing-glove',{m:[
 ()=>{const M=R(2,20),a=R(2,9);return n([`What force gives ${M} kg an acceleration of ${a} m/s²?`,`${M} किलोलाई ${a} मि./से.² प्रवेग दिन कति बल चाहिन्छ?`],M*a,[1,2,M],[`${M} × ${a} = ${M*a}`],'flexed-biceps',N)},
 ()=>{const M=R(2,12),v=R(2,15);return n([`What is the momentum of ${M} kg moving at ${v} m/s?`,`${v} मि./से. मा चलेको ${M} किलोको संवेग कति?`],M*v,[1,2,v],[`${M} × ${v} = ${M*v}`],'bowling',unit('kg m/s','kg m/s'))},
 ()=>{const F=R(5,50),t=R(2,9);return n([`A force of ${F} N acts for ${t} s. What is the impulse?`,`${F} न्युटन बल ${t} सेकेन्ड लाग्यो। आवेग कति?`],F*t,[F,1,5],[`${F} × ${t} = ${F*t}`],'boxing-glove',unit('N s','N s'))},
 ()=>{const M=R(40,80),a=R(1,4);return n([`A ${M} kg person is in a lift going up at ${a} m/s². g = 10. What does the scale read?`,`${M} किलोको मान्छे ${a} मि./से.² ले माथि जाने लिफ्टमा छ। g = 10। तराजुले कति देखाउँछ?`],M*(10+a),[M,10,2*M],[`${M} × (10 + ${a}) = ${M*(10+a)}`],'elevator',N)},
 ()=>{const M=R(40,80),a=R(1,4);return n([`A ${M} kg person is in a lift going down at ${a} m/s². g = 10. What does the scale read?`,`${M} किलोको मान्छे ${a} मि./से.² ले तल जाने लिफ्टमा छ। g = 10। तराजुले कति देखाउँछ?`],M*(10-a),[M,10,2*M],[`${M} × (10 − ${a}) = ${M*(10-a)}`],'elevator',N)}],f:`
You fall forward when a bus brakes. Which law is this? ~ बस रोकिँदा अगाडि झुकिन्छ। यो कुन नियम हो? |bus| First law ~ पहिलो नियम | Second law ~ दोस्रो नियम | Third law ~ तेस्रो नियम
A rocket pushes gas down and goes up. Which law is this? ~ रकेटले ग्यास तल फाल्छ र माथि जान्छ। यो कुन नियम हो? |rocket| Third law ~ तेस्रो नियम | First law ~ पहिलो नियम | Law of floating ~ प्लवन नियम
Force is the rate of change of... ~ बल केको परिवर्तनको दर हो? || Momentum ~ संवेग | Distance ~ दूरी | Mass only ~ पिण्ड मात्र
Why do you bend your knees when landing? ~ उफ्रेर ओर्लँदा घुँडा किन खुम्च्याइन्छ? |leg| More time, less force ~ समय बढ्छ, बल घट्छ | Less time, more force ~ समय घट्छ, बल बढ्छ | To look good ~ राम्रो देखिन
A lift’s cable breaks and it falls freely. The scale reads... ~ लिफ्ट स्वतन्त्र रूपमा खस्दा तराजुले कति देखाउँछ? || 0 | Double ~ दोब्बर | The true weight ~ साँचो तौल`}),
wk('Friction ~ घर्षण','Limiting friction = µ × normal force. ~ अधिकतम घर्षण = µ × लम्ब बल।','sled',{m:[
 ()=>{const N0=R(2,20)*10,u=R(1,6)/10;return n([`Normal force ${N0} N, µ = ${u}. What is the greatest friction?`,`लम्ब बल ${N0} न्युटन, µ = ${u}। अधिकतम घर्षण कति?`],Math.round(N0*u),[1,2,5],[`${u} × ${N0} = ${Math.round(N0*u)}`],'package',N)},
 ()=>{const M=R(2,20),u=R(1,6)/10;return n([`A ${M} kg box on a level floor, µ = ${u}, g = 10. What force just moves it?`,`समतल भुइँमा ${M} किलोको बाकस, µ = ${u}, g = 10। कति बलले चल्न थाल्छ?`],Math.round(M*u*10),[1,2,M],[`${u} × ${M*10} = ${Math.round(M*u*10)}`],'package',N)},
 ()=>{const F=R(20,60),f=R(5,15),M=R(2,5),a=(F-f);const FF=M*a+f;return n([`A ${FF} N push meets ${f} N of friction on ${M} kg. What is the acceleration?`,`${M} किलोमा ${FF} न्युटन धक्का र ${f} न्युटन घर्षण छ। प्रवेग कति?`],a,[1,2,5],[`(${FF} − ${f}) ÷ ${M} = ${a}`],'shopping-cart',acc)}],s:`
Where is friction helpful? ~ घर्षण उपयोगी हुने ठाउँ कुन हो? | Walking on a road ~ बाटोमा हिँड्दा, Braking a bicycle ~ साइकल रोक्दा, Writing with a pencil ~ पेन्सिलले लेख्दा, Lighting a match ~ सलाई कोर्दा | We need grip here. ~ यहाँ समाउने बल चाहिन्छ।
Where do we want less friction? ~ घर्षण कम चाहिने ठाउँ कुन हो? | Inside an engine ~ इन्जिनभित्र, On a door hinge ~ ढोकाको कब्जामा, Wheel bearings ~ पाङ्ग्राको बेयरिङमा | Friction wastes energy here. ~ यहाँ घर्षणले ऊर्जा खेर फाल्छ।`,f:`
Which friction is the smallest? ~ सबैभन्दा कम घर्षण कुन हो? || Rolling ~ लोटने घर्षण | Sliding ~ चिप्लने घर्षण | Limiting static ~ अधिकतम स्थैतिक घर्षण
Friction acts... ~ घर्षण कुन दिशामा लाग्छ? || Against sliding ~ चिप्लने दिशाको विपरीत | Along sliding ~ चिप्लने दिशामै | Straight down ~ सिधै तल
A block just begins to slide at angle θ. µ equals... ~ θ कोणमा गुटका चिप्लन थाल्छ। µ कति हुन्छ? || tan θ ~ TAN θ | sin θ ~ SIN θ | cos θ ~ COS θ
Making the touching area bigger, limiting friction... ~ सम्पर्क क्षेत्रफल बढाउँदा अधिकतम घर्षण... || Stays the same ~ उस्तै रहन्छ | Doubles ~ दोब्बर हुन्छ | Becomes zero ~ शून्य हुन्छ`}),
wk('Work, energy and power ~ कार्य, ऊर्जा र सामर्थ्य','KE = ½mv². PE = mgh. Power = work ÷ time. ~ KE = ½mv²। PE = m g h। सामर्थ्य = कार्य ÷ समय।','high-voltage',{m:[
 ()=>{const F=R(2,20)*2,d=R(2,12);return n([`A ${F} N force pulls at 60° for ${d} m. What work is done?`,`${F} न्युटन बलले 60° मा ${d} मि. तान्छ। कार्य कति?`],F*d/2,[F,d,2],[`${F} × ${d} × 1/2 = ${F*d/2}`],'luggage',J)},
 ()=>{const M=R(1,10)*2,v=R(2,12);return n([`What is the kinetic energy of ${M} kg at ${v} m/s?`,`${v} मि./से. मा ${M} किलोको गति ऊर्जा कति?`],M*v*v/2,[M,v,5],[`½ × ${M} × ${v}² = ${M*v*v/2}`],'person-running',J)},
 ()=>{const M=R(2,30),h=R(2,20);return n([`${M} kg is lifted ${h} m. g = 10. What potential energy does it gain?`,`${M} किलो ${h} मि. माथि उठाइयो। g = 10। स्थिति ऊर्जा कति बढ्यो?`],10*M*h,[10,M,h*10],[`${M} × 10 × ${h} = ${10*M*h}`],'person-lifting-weights',J)},
 ()=>{const h=pick([5,20,45,80]);return n([`A ball falls ${h} m from rest. g = 10. How fast is it at the ground?`,`बल ${h} मि. बाट झर्छ। g = 10। भुइँमा पुग्दा वेग कति?`],Math.sqrt(20*h),[1,5,10],[`v² = 2 × 10 × ${h} = ${20*h}`],'basketball',mps)},
 ()=>{const t=R(2,10),P=R(5,60)*10;return n([`${P*t} J of work is done in ${t} s. What is the power?`,`${t} सेकेन्डमा ${P*t} जुल कार्य भयो। सामर्थ्य कति?`],P,[10,20,50],[`${P*t} ÷ ${t} = ${P}`],'high-voltage',W)}],f:`
The work-energy theorem says the work done equals... ~ कार्य ऊर्जा साध्यअनुसार कार्य केसँग बराबर हुन्छ? || The change in kinetic energy ~ गति ऊर्जाको परिवर्तन | The mass ~ पिण्ड | The time ~ समय
Double the speed. The kinetic energy becomes... ~ वेग दोब्बर भए गति ऊर्जा कति हुन्छ? || 4 times ~ 4 गुणा | 2 times ~ 2 गुणा | The same ~ उस्तै
Gravity is a conservative force. Its work depends only on... ~ गुरुत्व संरक्षी बल हो। यसको कार्य केमा मात्र भर पर्छ? || Start and end points ~ सुरु र अन्त्य बिन्दु | The path taken ~ हिँडेको बाटो | The time taken ~ लागेको समय
The energy stored in a spring stretched by x is... ~ x तन्किएको स्प्रिङमा सञ्चित ऊर्जा कति हुन्छ? || ½kx² | kx | mgh`}),
wk('Collisions ~ ठक्कर','Total momentum stays the same if no outside force acts. ~ बाहिरी बल नलागे कुल संवेग उही रहन्छ।','pool-8-ball',{m:[
 ()=>{const a=R(1,6),b=R(1,6),v=R(1,5),u=v*(a+b);return u%a?n([`${a} kg at ${a+b} m/s hits ${b} kg at rest and sticks. What is their speed?`,`${a+b} मि./से. को ${a} किलो विश्रामको ${b} किलोमा ठोक्किएर टाँसियो। सँगै वेग कति?`],a,[1,2,b],[`${a} × ${a+b} = ${a+b} × v`,`v = ${a}`],'collision',mps):n([`${a} kg at ${u/a} m/s hits ${b} kg at rest and sticks. What is their speed?`,`${u/a} मि./से. को ${a} किलो विश्रामको ${b} किलोमा ठोक्किएर टाँसियो। सँगै वेग कति?`],v,[1,2,3],[`${u} ÷ ${a+b} = ${v}`],'collision',mps)},
 ()=>{const M=R(2,5),v=R(1,4)*100,G=v*M/100;return n([`A ${M} kg gun fires a 10 g bullet at ${v} m/s. How fast does the gun kick back, in cm/s?`,`${M} किलोको बन्दुकबाट 10 ग्रामको गोली ${v} मि./से. ले निस्क्यो। बन्दुक कति सेमी/से. ले पछि हट्छ?`],Math.round(v/M),[5,10,20],[`0.01 × ${v} = ${M} × V`,`V = ${f2(v/M/100,2)} m/s`],'collision',unit('cm/s','सेमी/से.'))},
 ()=>{const u=R(2,20);return c([`A ball at ${u} m/s hits an equal ball at rest, perfectly elastic, head on. What is the first ball’s speed now?`,`${u} मि./से. को बल उत्रै पिण्डको स्थिर बलमा सिधा ठोक्कियो (पूर्ण प्रत्यास्थ)। पहिलो बलको वेग अब कति?`],mps(0),[mps(u),mps(u+2)],[['Equal balls swap their speeds.','उत्रै बलले वेग साट्छन्।']],'pool-8-ball')},
 ()=>{const u=R(2,20),k=R(1,9)/10;return n([`Balls close in at ${u*10} cm/s and e = ${k}. How fast do they part?`,`बल ${u*10} सेमी/से. ले नजिकिए, e = ${k}। कति वेगले छुट्टिन्छन्?`],Math.round(u*10*k),[1,5,10],[`${k} × ${u*10} = ${Math.round(u*10*k)}`],'collision',unit('cm/s','सेमी/से.'))}],f:`
In an elastic collision, what is saved? ~ प्रत्यास्थ ठक्करमा के के जोगिन्छ? || Momentum and kinetic energy ~ संवेग र गति ऊर्जा | Momentum only ~ संवेग मात्र | Nothing ~ केही जोगिँदैन
In an inelastic collision, what is saved? ~ अप्रत्यास्थ ठक्करमा के जोगिन्छ? || Momentum only ~ संवेग मात्र | Kinetic energy only ~ गति ऊर्जा मात्र | Nothing ~ केही जोगिँदैन
For a perfectly elastic collision, e is... ~ पूर्ण प्रत्यास्थ ठक्करमा e कति हुन्छ? || 1 | 0 | 2
Two lumps of clay hit and stick. e is... ~ दुई माटाका डल्ला ठोक्किएर टाँसिए। e कति हुन्छ? || 0 | 1 | ½
Where does the lost kinetic energy go? ~ हराएको गति ऊर्जा कता जान्छ? || Heat and sound ~ ताप र ध्वनि | It vanishes ~ बिलाउँछ | Into mass ~ पिण्डमा`}),
wk('Moving in a circle ~ वृत्तीय चाल','Force to the centre = mv²/r. ~ केन्द्रतर्फको बल = mv²/r।','ferris-wheel',{m:[
 ()=>{const r=R(1,8),v=r*R(1,5);return n([`v = ${v} m/s round a circle of ${r} m. What is the acceleration to the centre?`,`${r} मि. को वृत्तमा v = ${v} मि./से.। केन्द्रतर्फको प्रवेग कति?`],v*v/r,[1,2,v],[`${v}² ÷ ${r} = ${v*v/r}`],'ferris-wheel',acc)},
 ()=>{const M=R(1,6),r=R(1,5),w=R(2,5);return n([`${M} kg turns at ω = ${w} rad/s, radius ${r} m. What force pulls it in?`,`${M} किलो ω = ${w}, अर्धव्यास ${r} मि. मा घुम्छ। केन्द्रतर्फको बल कति?`],M*w*w*r,[M,1,w],[`${M} × ${w}² × ${r} = ${M*w*w*r}`],'yo-yo',N)},
 ()=>{const w=R(2,12),r=R(1,9);return n([`ω = ${w} rad/s and r = ${r} m. What is the speed v?`,`ω = ${w}, r = ${r} मि.। वेग v कति?`],w*r,[1,2,w],[`v = ω × r = ${w*r}`],'wheel',mps)},
 ()=>{const r=pick([10,40,90,160]),v=Math.sqrt(10*r);return n([`At which speed does a loop of ${r} m radius feel weightless at the top? g = 10.`,`${r} मि. अर्धव्यासको घेराको टुप्पोमा कति वेगमा भारहीन हुन्छ? g = 10।`],v,[5,10,2],[`v² = g r = ${10*r}`],'roller-coaster',mps)}],f:`
Which way does centripetal force point? ~ केन्द्राभिमुख बल कतातिर लाग्छ? || To the centre ~ केन्द्रतिर | Outward ~ बाहिरतिर | Along the path ~ बाटोको दिशामा
A stone on a string is let go. It flies... ~ डोरीमा घुमिरहेको ढुङ्गा छाडियो। कता जान्छ? |rock| Along the tangent ~ स्पर्शरेखाको दिशामा | To the centre ~ केन्द्रतिर | In a circle still ~ वृत्तमै घुम्छ
Why are road bends banked? ~ मोडमा सडकको बाहिरी भाग किन उठाइन्छ? |motorway| To help cars turn safely ~ गाडी सुरक्षित मोड्न | To drain oil ~ तेल बगाउन | To slow the wind ~ हावा रोक्न
For safe banking, tan θ equals... ~ सुरक्षित मोडमा कोण θ को TAN कति हुन्छ? || v²/(r g) | r g/v² | v r g
Work done by centripetal force on steady circular motion is... ~ एकनासको वृत्तीय चालमा केन्द्राभिमुख बलले गरेको कार्य कति हुन्छ? || 0 | mv² | 2πr`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Gravitation ~ गुरुत्वाकर्षण','F = Gm₁m₂/r². g gets smaller up high and deep down. ~ F = Gm₁m₂/r²। माथि जाँदा र भित्र जाँदा g घट्छ।','ringed-planet',{m:[
 ()=>{const k=R(2,9);return c([`The distance becomes ${k} times. The pull becomes...`,`दूरी ${k} गुणा भयो। आकर्षण बल कति हुन्छ?`],[`1/${k*k} of before`,`पहिलेको 1/${k*k}`],[[`1/${k} of before`,`पहिलेको 1/${k}`],[`${k*k} times`,`${k*k} गुणा`]],[`1/${k}² = 1/${k*k}`],'full-moon')},
 ()=>{const a=R(2,6),b=R(2,6);return n([`One mass becomes ${a} times, the other ${b} times. The pull becomes how many times?`,`एउटा पिण्ड ${a} गुणा, अर्को ${b} गुणा भयो। बल कति गुणा हुन्छ?`],a*b,[1,2,a],[`${a} × ${b} = ${a*b}`],'ringed-planet')},
 ()=>{const k=R(1,4);return c([`At a height of ${k===1?'':k+' '}R above the ground, g becomes...`,`सतहबाट ${k===1?'':k}R उचाइमा g कति हुन्छ?`],`g/${(k+1)**2}`,[`g/${k+1}`,`${k+1}g`],[`(R/(R + ${k===1?'':k}R))² = 1/${(k+1)**2}`],'globe-showing-asia-australia')},
 ()=>{const M=R(3,30)*2;return n([`A ${M} kg body: what does it weigh where g = 1.5 m/s²?`,`g = 1.5 मि./से.² भएको ठाउँमा ${M} किलोको तौल कति?`],M*1.5,[1,3,M],[`${M} × 1.5 = ${M*1.5}`],'new-moon-face',N)}],f:`
At the centre of the Earth, g is... ~ पृथ्वीको केन्द्रमा g कति हुन्छ? |globe-showing-asia-australia| 0 | 9.8 | Endless ~ अनन्त
Where on the surface is g greatest? ~ सतहमा g सबैभन्दा बढी कहाँ हुन्छ? |snowflake| At the poles ~ ध्रुवमा | At the equator ~ भूमध्यरेखामा | In Nepal ~ नेपालमा
Gravitational potential is always... ~ गुरुत्वीय विभव सधैँ कस्तो हुन्छ? || Negative ~ ऋणात्मक | Positive ~ धनात्मक | One ~ एक
Who first measured G in a laboratory? ~ प्रयोगशालामा G पहिलो पटक कसले नापे? || Cavendish ~ क्याभेन्डिस | Newton ~ न्युटन | Einstein ~ आइन्स्टाइन
The unit of G is... ~ G को एकाइ कुन हो? || N m²/kg² | N/kg | m/s²`}),
wk('Satellites ~ भूउपग्रह','Orbit speed = √(GM/r). Escape speed is √2 times bigger. ~ कक्षीय वेग = √(GM/r)। पलायन वेग √2 गुणा बढी।','satellite',{f:`
How fast must a rocket go to escape the Earth? ~ पृथ्वीबाट उम्किन रकेटको वेग कति चाहिन्छ? |rocket| 11.2 km/s ~ 11.2 किमी/से. | 1 km/s ~ 1 किमी/से. | 300 km/s ~ 300 किमी/से.
A geostationary satellite goes round once in... ~ भूस्थिर उपग्रहले एक फन्को कतिमा लगाउँछ? |satellite| 24 hours ~ 24 घण्टा | 90 minutes ~ 90 मिनेट | 365 days ~ 365 दिन
A geostationary satellite stays above the... ~ भूस्थिर उपग्रह केको माथि रहन्छ? |satellite| Equator ~ भूमध्यरेखा | North Pole ~ उत्तरी ध्रुव | Moon ~ चन्द्रमा
How high is a geostationary orbit, about? ~ भूस्थिर कक्ष करिब कति माथि हुन्छ? || 36,000 km ~ 36,000 किमी | 400 km ~ 400 किमी | 380,000 km ~ 380,000 किमी
Why does the Moon have almost no air? ~ चन्द्रमामा हावा किन लगभग छैन? |full-moon| Its escape speed is small ~ पलायन वेग कम छ | It is too hot ~ धेरै तातो छ | It is too far ~ धेरै टाढा छ
Why do astronauts float in a space station? ~ अन्तरिक्ष स्टेसनमा यात्री किन तैरिन्छन्? |astronaut| They fall round the Earth with it ~ स्टेसनसँगै पृथ्वी वरिपरि झर्छन् | There is no gravity there ~ त्यहाँ गुरुत्व छैन | Their suits are light ~ लुगा हलुका छ
Does escape speed depend on the mass of the rocket? ~ पलायन वेग रकेटको पिण्डमा भर पर्छ? |rocket| No ~ पर्दैन | Yes, it doubles ~ पर्छ, दोब्बर हुन्छ | Only on Sunday ~ आइतबार मात्र
A higher orbit means the satellite moves... ~ कक्ष जति माथि, उपग्रह उति... |satellite| Slower ~ ढिलो चल्छ | Faster ~ छिटो चल्छ | Backwards ~ उल्टो चल्छ
The total energy of a satellite in orbit is... ~ कक्षमा रहेको उपग्रहको कुल ऊर्जा कस्तो हुन्छ? || Negative ~ ऋणात्मक | Positive ~ धनात्मक | Zero ~ शून्य
Kepler: T² is in proportion to... ~ केप्लर: T² केसँग समानुपाती हुन्छ? |ringed-planet| r³ | r² | r
What keeps a satellite in its orbit? ~ उपग्रहलाई कक्षमा के ले राख्छ? |satellite| Gravity ~ गुरुत्वाकर्षण | Its engine all the time ~ सधैँ चल्ने इन्जिन | Air ~ हावा`,m:[
 ()=>{const k=pick([4,9,16,25]);return c([`The orbit radius becomes ${k} times. The speed becomes...`,`कक्षको अर्धव्यास ${k} गुणा भयो। वेग कति हुन्छ?`],`v/${Math.sqrt(k)}`,[`v/${k}`,`${Math.sqrt(k)}v`],[`√(1/${k}) = 1/${Math.sqrt(k)}`],'satellite')},
 ()=>{const k=pick([4,9,16,25]);return n([`The orbit radius becomes ${k} times. The period becomes how many times?`,`कक्षको अर्धव्यास ${k} गुणा भयो। आवर्तकाल कति गुणा हुन्छ?`],k**1.5,[1,k,2],[`T² = ${k}³`,`T = ${k**1.5}`],'ringed-planet')}]}),
wk('Elasticity ~ प्रत्यास्थता','Stress = force ÷ area. Strain = stretch ÷ length. Young’s modulus = stress ÷ strain. ~ तनाव = बल ÷ क्षेत्रफल। विकृति = तन्काइ ÷ लम्बाइ। यङ मोडुलस = तनाव ÷ विकृति।','link',{m:[
 ()=>{const k=R(2,20)*10,x=R(2,9);return n([`A spring has k = ${k} N/m. What force stretches it ${x*10} cm?`,`स्प्रिङको k = ${k} N/m। ${x*10} सेमी तन्काउन कति बल चाहिन्छ?`],k*x/10,[1,2,5],[`${k} × ${x/10} = ${k*x/10}`],'link',N)},
 ()=>{const F=R(2,30)*10,a=pick([2,5]);return n([`${F} N pulls a wire of ${a} mm². What is the stress in N/mm²?`,`${a} मिमि² को तार ${F} न्युटनले तानियो। तनाव कति N/mm² हो?`],F/a,[1,5,2],[`${F} ÷ ${a} = ${F/a}`],'link')},
 ()=>{const k=R(1,9)*100,x=R(2,9);const E=k*x*x/200;return c([`k = ${k} N/m, stretched by ${x*10} cm. What energy is stored?`,`k = ${k} N/m, ${x*10} सेमी तन्कियो। कति ऊर्जा सञ्चित भयो?`],J(f2(E,2)),[J(f2(2*E,2)),J(f2(E/2,2))],[`½ × ${k} × ${x/10}² = ${f2(E,2)}`],'link')},
 ()=>{const k=R(2,9),x=R(2,9);return n([`${k*x} N stretches a spring ${x} cm. How far does ${k*(x+3)} N stretch it?`,`${k*x} न्युटनले स्प्रिङ ${x} सेमी तन्कन्छ। ${k*(x+3)} न्युटनले कति तन्कन्छ?`],x+3,[1,2,3],[`${k*x} ÷ ${x} = ${k}`,`${k*(x+3)} ÷ ${k} = ${x+3}`],'link',cmm)}],f:`
Which is more elastic in physics: steel or rubber? ~ भौतिक विज्ञानमा बढी प्रत्यास्थ कुन हो? || Steel ~ स्टिल | Rubber ~ रबर | Both the same ~ दुवै उस्तै
Hooke’s law works up to the... ~ हुकको नियम कहाँसम्म लागू हुन्छ? || Proportional limit ~ समानुपातिक सीमा | Breaking point ~ चुँडिने बिन्दु | Melting point ~ पग्लने बिन्दु
Strain has which unit? ~ विकृतिको एकाइ कुन हो? || None ~ एकाइ हुँदैन | N/m² | m
Bulk modulus is about a change of... ~ बल्क मोडुलस केको परिवर्तनसँग सम्बन्धित छ? || Volume ~ आयतन | Colour ~ रङ | Length only ~ लम्बाइ मात्र
Shear modulus is about a change of... ~ सियर मोडुलस केको परिवर्तनसँग सम्बन्धित छ? || Shape ~ आकार | Volume ~ आयतन | Mass ~ पिण्ड
A metal that can be drawn into wire is... ~ तार बनाउन सकिने धातु कस्तो हुन्छ? || Ductile ~ तन्य | Brittle ~ भङ्गुर | Liquid ~ तरल`}),
wk('Heat and temperature ~ ताप र तापक्रम','K = °C + 273. °F = 9/5 × °C + 32. ~ K = °C + 273। °F = 9/5 × °C + 32।','thermometer',{m:[
 ()=>{const t=R(-20,200);return n([`What is ${neg(t)} °C in kelvin?`,`${neg(t)} °C कति केल्भिन हो?`],t+273,[1,10,73],[`${neg(t)} + 273 = ${t+273}`],'thermometer',K)},
 ()=>{const t=R(0,20)*5;return n([`What is ${t} °C in °F?`,`${t} °C कति °F हो?`],t*9/5+32,[2,5,9],[`${t} × 9/5 + 32 = ${t*9/5+32}`],'thermometer',x=>`${x} °F`)},
 ()=>{const t=R(0,30)*5+0;const f=t*9/5+32;return n([`What is ${f} °F in °C?`,`${f} °F कति °C हो?`],t,[5,10,2],[`(${f} − 32) × 5/9 = ${t}`],'thermometer',cg)},
 ()=>{const d=R(2,90);return c([`The temperature rises by ${d} °C. How much is that in kelvin?`,`तापक्रम ${d} °C ले बढ्यो। केल्भिनमा कति बढ्यो?`],K(d),[K(d+273),K(d+32)],[['One step is the same size on both scales.','दुवै स्केलमा एक खुड्किलो उत्रै हुन्छ।']],'thermometer')}],f:`
Two bodies touch and no heat flows. They have the same... ~ दुई वस्तु छोइँदा ताप नबगे के बराबर हुन्छ? || Temperature ~ तापक्रम | Mass ~ पिण्ड | Colour ~ रङ
Which law gives us the idea of temperature? ~ तापक्रमको अवधारणा कुन नियमले दिन्छ? || Zeroth law ~ शून्यौँ नियम | Hooke’s law ~ हुकको नियम | Ohm’s law ~ ओमको नियम
Heat always flows by itself from... ~ ताप आफैँ कताबाट कता बग्छ? |fire| Hot to cold ~ तातोबाट चिसोमा | Cold to hot ~ चिसोबाट तातोमा | Big to small ~ ठुलोबाट सानोमा
At which reading are °C and °F the same? ~ °C र °F कति मा बराबर हुन्छन्? || −40 | 0 | 100
Absolute zero is... ~ परम शून्य तापक्रम कति हो? |snowflake| −273 °C | 0 °C | −100 °C`}),
wk('Things grow when hot ~ तापीय प्रसार','ΔL = αLΔθ. β = 2α and γ = 3α. ~ ΔL = αLΔθ। β = 2α र γ = 3α।','locomotive',{m:[
 ()=>{const L=R(1,10)*10,t=R(1,5)*10,x=L*t*12/1000;return c([`Steel rail ${L} m, α = 12 × 10⁻⁶, warmed by ${t} °C. How much longer?`,`${L} मि. को स्टिल पटरी, α = 12 × 10⁻⁶, ${t} °C तात्यो। कति लामो भयो?`],[`${f2(x,2)} mm`,`${f2(x,2)} मिमि`],[[`${f2(2*x,2)} mm`,`${f2(2*x,2)} मिमि`],[`${f2(x/2,2)} mm`,`${f2(x/2,2)} मिमि`]],[`12 × 10⁻⁶ × ${L} × ${t} = ${f2(x/1000,5)} m`],'locomotive')},
 ()=>{const a=R(5,30);return n([`α = ${a} × 10⁻⁶. What is γ, in units of 10⁻⁶?`,`α = ${a} × 10⁻⁶। γ कति × 10⁻⁶ हुन्छ?`],3*a,[a,1,3],[`3 × ${a} = ${3*a}`],'thermometer')},
 ()=>{const a=R(5,30);return n([`α = ${a} × 10⁻⁶. What is β, in units of 10⁻⁶?`,`α = ${a} × 10⁻⁶। β कति × 10⁻⁶ हुन्छ?`],2*a,[a,1,3],[`2 × ${a} = ${2*a}`],'thermometer')},
 ()=>{const g=R(2,9)*20,r=R(10,30);return n([`A flask: γ of glass is ${r}, γ of the liquid is ${g} (× 10⁻⁶). What is the apparent γ?`,`फ्लास्क: सिसाको γ ${r}, तरलको γ ${g} (× 10⁻⁶)। आभासी γ कति?`],g-r,[1,r,5],[`${g} − ${r} = ${g-r}`],'alembic')}],f:`
At which temperature is water heaviest for its size? ~ पानीको घनत्व कति तापक्रममा सबैभन्दा बढी हुन्छ? |droplet| 4 °C | 0 °C | 100 °C
Why do fish live under lake ice? ~ जमेको तालमुनि माछा किन बाँच्छन्? |fish| Water at 4 °C sinks below ~ 4 °C को पानी तल बस्छ | Ice is warm ~ बरफ न्यानो हुन्छ | Fish are cold ~ माछा चिसो हुन्छ
Why are small gaps left between rails? ~ रेलका पटरीबीच खाली ठाउँ किन छाडिन्छ? |locomotive| Room to grow when hot ~ तात्दा बढ्ने ठाउँ | To save steel ~ स्टिल जोगाउन | For rain to pass ~ पानी बगाउन
A two-metal strip bends when hot because... ~ दुई धातुको पाता तात्दा किन बाङ्गिन्छ? || One metal grows more ~ एउटा धातु बढी फुल्छ | One metal melts ~ एउटा पग्लन्छ | It gets heavy ~ गह्रौँ हुन्छ
A pendulum clock in hot summer runs... ~ गर्मीमा पेन्डुलम घडी कस्तो चल्छ? |mantelpiece-clock| Slow ~ ढिलो | Fast ~ छिटो | Backwards ~ उल्टो`}),
wk('How much heat? ~ तापको परिमाण','Warming: Q = msΔt. Melting or boiling: Q = mL. ~ तताउँदा Q = msΔt। पग्लँदा वा उम्लँदा Q = mL।','hot-beverage',{m:[
 ()=>{const M=R(1,8),t=R(2,20);return n([`How many joules warm ${M} kg of water by ${t} °C? s = 4200.`,`${M} किलो पानी ${t} °C तताउन कति जुल चाहिन्छ? s = 4200।`],4200*M*t,[4200,2100,8400],[`${M} × 4200 × ${t} = ${4200*M*t}`],'teapot',J)},
 ()=>{const M=R(2,30)*10;return n([`How many calories melt ${M} g of ice at 0 °C? L = 80 cal/g.`,`0 °C को ${M} ग्राम बरफ पगाल्न कति क्यालोरी चाहिन्छ? L = 80।`],80*M,[80,M,800],[`${M} × 80 = ${80*M}`],'ice',unit('cal','क्यालोरी'))},
 ()=>{const M=R(1,20)*10;return n([`How many calories turn ${M} g of water at 100 °C to steam? L = 540 cal/g.`,`100 °C को ${M} ग्राम पानी बाफ बनाउन कति क्यालोरी चाहिन्छ? L = 540।`],540*M,[540,M,5400],[`${M} × 540 = ${540*M}`],'cooking',unit('cal','क्यालोरी'))},
 ()=>{const a=R(10,40),b=a+R(2,20)*2;return n([`Equal amounts of water at ${a} °C and ${b} °C are mixed. What temperature do they reach?`,`${a} °C र ${b} °C को उत्रै पानी मिसाइयो। अन्तिम तापक्रम कति?`],(a+b)/2,[1,2,5],[`(${a} + ${b}) ÷ 2 = ${(a+b)/2}`],'bathtub',cg)}],f:`
While ice melts, its temperature... ~ बरफ पग्लिँदै गर्दा तापक्रम... |ice| Stays at 0 °C ~ 0 °C मै रहन्छ | Rises fast ~ छिटो बढ्छ | Falls ~ घट्छ
Why does steam burn worse than boiling water? ~ उम्लेको पानीभन्दा बाफले किन बढी पोल्छ? |fire| It gives out latent heat too ~ गुप्त ताप पनि छाड्छ | It is blue ~ निलो हुन्छ | It is heavier ~ गह्रौँ हुन्छ
Newton’s law of cooling: heat is lost faster when... ~ न्युटनको सेलाउने नियम: ताप कहिले छिटो घट्छ? |hot-beverage| It is much hotter than the room ~ कोठाभन्दा धेरै तातो हुँदा | It is as warm as the room ~ कोठा जत्तिकै हुँदा | It is dark ~ अँध्यारो हुँदा
Mixing hot and cold in a closed cup: heat lost equals... ~ बन्द भाँडोमा तातो चिसो मिसाउँदा गुमेको ताप केसँग बराबर हुन्छ? || Heat gained ~ पाएको ताप | Zero always ~ सधैँ शून्य | The mass ~ पिण्ड
Why is water used to cool engines? ~ इन्जिन चिस्याउन पानी किन प्रयोग हुन्छ? |automobile| It has high specific heat ~ विशिष्ट ताप धारण क्षमता बढी छ | It is cheap to paint ~ रङ्गाउन सस्तो छ | It burns ~ बल्छ`}),
wk('How heat travels ~ तापको प्रसारण','Q/t = kA(θ₁ − θ₂)/d. Radiation: E = σT⁴. ~ Q/t = kA(θ₁ − θ₂)/d। विकिरण: E = σT⁴।','fire',{m:[
 ()=>{const k=R(2,5);return n([`A black body’s kelvin temperature becomes ${k} times. It radiates how many times more?`,`कालो वस्तुको केल्भिन तापक्रम ${k} गुणा भयो। विकिरण कति गुणा हुन्छ?`],k**4,[1,k,k*k],[`${k}⁴ = ${k**4}`],'sun')},
 ()=>{const k=R(2,9);return c([`A wall is made ${k} times as thick. Heat flow becomes...`,`भित्ता ${k} गुणा बाक्लो बनाइयो। तापको बहाव कति हुन्छ?`],[`1/${k} of before`,`पहिलेको 1/${k}`],[[`${k} times`,`${k} गुणा`],['The same','उस्तै']],['Q/t = kA(θ₁ − θ₂)/d'],'brick')},
 ()=>{const a=R(1,5),t=R(1,9)*10,d=pick([2,5,10]),k=R(1,9)*10;return n([`k = ${k}, A = ${a} m², θ₁ − θ₂ = ${t} °C, d = ${d} m. What is the heat flow?`,`k = ${k}, A = ${a} मि.², θ₁ − θ₂ = ${t} °C, d = ${d} मि.। ताप बहाव कति?`],k*a*t/d,[10,20,k],[`${k} × ${a} × ${t} ÷ ${d} = ${k*a*t/d}`],'fire',W)}],s:`
Which one is conduction? ~ चालनको उदाहरण कुन हो? | A spoon gets hot in tea ~ चियामा चम्चा तात्नु, A pan on a stove ~ चुलोमा कराही तात्नु, Ironing a shirt ~ कपडामा इस्त्री लगाउनु | Heat passes from touch to touch. ~ छोएर ताप सर्छ।
Which one is convection? ~ संवहनको उदाहरण कुन हो? | Sea breeze ~ समुद्री हावा, Boiling water turning over ~ उम्लँदा पानी घुम्नु, Hot air rising ~ तातो हावा माथि जानु | The warm liquid or gas itself moves. ~ तातो तरल वा ग्यास आफैँ सर्छ।
Which one is radiation? ~ विकिरणको उदाहरण कुन हो? | Sunlight warming the Earth ~ घामले पृथ्वी तताउनु, Feeling heat beside a fire ~ आगोको छेउमा न्यानो हुनु, Heat from a glowing heater ~ हिटरबाट आउने ताप | It needs no matter to travel. ~ यसलाई माध्यम चाहिँदैन।`,f:`
Which surface gives out heat best? ~ सबैभन्दा राम्ररी ताप विकिरण गर्ने सतह कुन हो? || Dull black ~ मधुरो कालो | Shiny silver ~ टल्कने चाँदी | White ~ सेतो
Wien’s law: a hotter star looks more... ~ वीनको नियम: बढी तातो तारा कस्तो देखिन्छ? |star| Blue ~ निलो | Red ~ रातो | Black ~ कालो
A thermos has a vacuum to stop... ~ थर्मसमा निर्वात किन राखिन्छ? || Conduction and convection ~ चालन र संवहन रोक्न | Light only ~ प्रकाश मात्र रोक्न | Smell ~ गन्ध रोक्न`}),
wk('Ideal gases ~ आदर्श ग्यास','PV = nRT. Always use kelvin. ~ PV = nRT। सधैँ केल्भिन प्रयोग गर।','balloon',{m:[
 ()=>{const p=R(1,8),v=R(2,12),k=R(2,4);return n([`A gas at ${p} atm fills ${v*k} L. At ${p*k} atm, same temperature, what is the volume?`,`${p} atm मा ग्यास ${v*k} लिटर छ। उही तापक्रममा ${p*k} atm मा आयतन कति?`.replace(/atm/g,'ATM')],v,[1,2,k],[`${p} × ${v*k} ÷ ${p*k} = ${v}`],'balloon',unit('L','लिटर'))},
 ()=>{const v=R(1,9),k=R(2,4);return n([`A gas fills ${v} L at 300 K. What is its volume at ${300*k} K, same pressure?`,`300 K मा ग्यास ${v} लिटर छ। उही चापमा ${300*k} K मा आयतन कति?`],v*k,[1,2,v],[`${v} × ${300*k} ÷ 300 = ${v*k}`],'balloon',unit('L','लिटर'))},
 ()=>{const p=R(1,9),k=R(2,3);return n([`A sealed tin has ${p} atm at 27 °C. What is the pressure at ${300*k-273} °C?`,`बन्द भाँडोमा 27 °C मा चाप ${p} ATM छ। ${300*k-273} °C मा कति?`],p*k,[1,2,p],[`27 °C = 300 K, ${300*k-273} °C = ${300*k} K`,`${p} × ${k} = ${p*k}`],'canned-food',x=>[`${x} atm`,`${x} ATM`])},
 ()=>{const a=R(1,9),b=R(1,9),d=R(1,9);return n([`Gases in a jar push with ${a}, ${b} and ${d} kPa. What is the total pressure?`,`भाँडोका तीन ग्यासको चाप ${a}, ${b} र ${d} KPA छ। कुल चाप कति?`],a+b+d,[1,2,3],[`${a} + ${b} + ${d} = ${a+b+d}`],'jar',x=>[`${x} kPa`,`${x} KPA`])}],f:`
Boyle’s law keeps which thing the same? ~ बोयलको नियममा के स्थिर राखिन्छ? || Temperature ~ तापक्रम | Pressure ~ चाप | Volume ~ आयतन
Charles’s law keeps which thing the same? ~ चार्ल्सको नियममा के स्थिर राखिन्छ? || Pressure ~ चाप | Temperature ~ तापक्रम | Volume ~ आयतन
The gas constant R is about... ~ ग्यास स्थिराङ्क R करिब कति हो? || 8.31 J/(mol K) ~ 8.31 J/(MOL K) | 9.8 m/s² ~ 9.8 मि./से.² | 4200 J/(kg K)
A real gas acts most like an ideal gas at... ~ वास्तविक ग्यास आदर्श ग्यासजस्तो कहिले हुन्छ? || Low pressure, high temperature ~ कम चाप, उच्च तापक्रम | High pressure, low temperature ~ उच्च चाप, कम तापक्रम | Absolute zero ~ परम शून्य`}),
wk('Tiny balls of gas ~ ग्यासको गतिक सिद्धान्त','Hotter means faster molecules. Average energy = 3/2 kT. ~ तातो भए अणु छिटो दौडन्छन्। औसत ऊर्जा = 3/2 kT।','dashing-away',{m:[
 ()=>{const k=R(2,9);return n([`The kelvin temperature becomes ${k} times. The average molecule energy becomes how many times?`,`केल्भिन तापक्रम ${k} गुणा भयो। अणुको औसत ऊर्जा कति गुणा हुन्छ?`],k,[1,2,k*k-k],[['Energy goes up just as T does.','ऊर्जा T सँगै उत्तिकै बढ्छ।']],'fire')},
 ()=>{const k=R(2,9);return n([`The kelvin temperature becomes ${k*k} times. The rms speed becomes how many times?`,`केल्भिन तापक्रम ${k*k} गुणा भयो। अणुको RMS वेग कति गुणा हुन्छ?`],k,[1,2,k*k-k],[`√${k*k} = ${k}`],'dashing-away')},
 ()=>{const [a,b,h]=pick([[1,7,5],[7,17,13],[2,14,10],[1,1,1]].slice(0,3));return n([`Two molecules move at ${a} and ${b} m/s. What is their rms speed?`,`दुई अणुको वेग ${a} र ${b} मि./से. छ। RMS वेग कति?`],h,[1,2,3],[`√((${a*a} + ${b*b}) ÷ 2) = √${h*h} = ${h}`],'dashing-away',mps)}],f:`
Gas pressure comes from molecules... ~ ग्यासको चाप अणुले के गर्दा आउँछ? |balloon| Hitting the walls ~ भित्तामा ठोक्किँदा | Sleeping ~ सुत्दा | Sticking together ~ टाँसिँदा
In kinetic theory, collisions between molecules are... ~ गतिक सिद्धान्तमा अणुबीचको ठक्कर कस्तो मानिन्छ? || Perfectly elastic ~ पूर्ण प्रत्यास्थ | Sticky ~ टाँसिने | Silent and slow ~ सुस्त
At the same temperature, which gas has the fastest molecules? ~ एउटै तापक्रममा कुन ग्यासका अणु सबैभन्दा छिटो हुन्छन्? || Hydrogen ~ हाइड्रोजन | Oxygen ~ अक्सिजन | Carbon dioxide ~ कार्बन डाइअक्साइड
Kinetic theory says pressure P equals... ~ गतिक सिद्धान्तअनुसार चाप P कति हुन्छ? || ⅓ρc² | ρgh² | ρ + c
“rms” speed means the root of the... ~ RMS वेग भनेको केको वर्गमूल हो? || Mean of the squares ~ वर्गहरूको औसत | Sum of masses ~ पिण्डहरूको जोड | Middle speed ~ बीचको वेग
Heat a sealed gas. Its molecules hit the walls... ~ बन्द ग्यास तताउँदा अणु भित्तामा कसरी ठोक्किन्छन्? |fire| Harder and more often ~ जोडले र धेरै पटक | Less often ~ कम पटक | Never ~ कहिल्यै होइन
At absolute zero, molecules of an ideal gas would... ~ परम शून्यमा आदर्श ग्यासका अणु... |snowflake| Stop moving ~ रोकिन्छन् | Move fastest ~ सबैभन्दा छिटो दौडन्छन् | Turn to light ~ प्रकाश बन्छन्
The volume of the molecules themselves is taken as... ~ अणुको आफ्नै आयतनलाई कति मानिन्छ? || Almost nothing ~ नगण्य | Very large ~ धेरै ठुलो | Half the jar ~ भाँडोको आधा
Boltzmann’s constant k equals... ~ बोल्जम्यान स्थिराङ्क k कति हुन्छ? || R/Nₐ | R × Nₐ | Nₐ/R`}),
wk('Curved mirrors ~ वक्र ऐना','1/f = 1/u + 1/v. f = R/2. Magnification = v/u. ~ 1/f = 1/u + 1/v। f = R/2। आवर्धन = v/u।','mirror',{m:[
 ()=>{const f=R(4,30);return n([`A mirror has a radius of curvature of ${2*f} cm. What is its focal length?`,`ऐनाको वक्रता अर्धव्यास ${2*f} सेमी छ। नाभीय दूरी कति?`],f,[1,2,f],[`${2*f} ÷ 2 = ${f}`],'mirror',cmm)},
 ()=>{const [f,u,v]=pick([[10,15,30],[10,30,15],[12,20,30],[20,30,60],[15,20,60],[10,20,20],[6,10,15],[24,40,60]]);return n([`Concave mirror, f = ${f} cm, object at ${u} cm. Where is the image?`,`अवतल ऐना, f = ${f} सेमी, वस्तु ${u} सेमीमा। प्रतिबिम्ब कति टाढा बन्छ?`],v,[5,2,10],[`1/v = 1/${f} − 1/${u}`,`v = ${v}`],'mirror',cmm)},
 ()=>{const u=R(5,20),k=R(2,5);return n([`Object at ${u} cm, image at ${u*k} cm. How many times bigger is the image?`,`वस्तु ${u} सेमी, प्रतिबिम्ब ${u*k} सेमीमा। प्रतिबिम्ब कति गुणा ठुलो?`],k,[1,2,3],[`${u*k} ÷ ${u} = ${k}`],'mirror')}],s:`
Where is a concave mirror used? ~ अवतल ऐना कहाँ प्रयोग हुन्छ? | Shaving mirror ~ दाह्री काट्ने ऐना, Torch reflector ~ टर्चको रिफ्लेक्टर, Dentist’s mirror ~ दन्त चिकित्सकको ऐना, Solar cooker ~ सौर्य चुलो | It gathers light and can enlarge. ~ यसले प्रकाश जम्मा गर्छ र ठुलो देखाउँछ।
Where is a convex mirror used? ~ उत्तल ऐना कहाँ प्रयोग हुन्छ? | Car side mirror ~ गाडीको साइड ऐना, Shop corner mirror ~ पसलको कुनाको ऐना, Sharp road bend ~ सडकको घुम्ती | It shows a wide view. ~ यसले फराकिलो दृश्य देखाउँछ।`,f:`
A convex mirror always gives an image that is... ~ उत्तल ऐनामा प्रतिबिम्ब सधैँ कस्तो बन्छ? || Small and upright ~ सानो र सुल्टो | Large and upside down ~ ठुलो र उल्टो | Real ~ वास्तविक
Object inside the focus of a concave mirror. The image is... ~ अवतल ऐनाको नाभिभित्र वस्तु राख्दा प्रतिबिम्ब कस्तो बन्छ? || Large and upright ~ ठुलो र सुल्टो | Small and real ~ सानो र वास्तविक | No image ~ बन्दैन
Object at the centre of curvature. The image is... ~ वक्रता केन्द्रमा वस्तु राख्दा प्रतिबिम्ब कस्तो बन्छ? || The same size ~ उत्रै | Double ~ दोब्बर | Half ~ आधा`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Bending light ~ अपवर्तन र पूर्ण आन्तरिक परावर्तन','µ = sin i/sin r = real depth ÷ apparent depth. ~ µ = SIN i/SIN r = वास्तविक गहिराइ ÷ आभासी गहिराइ।','diamond-suit',{m:[
 ()=>{const k=R(2,20);return n([`A pool is ${4*k} cm deep. µ of water is 4/3. How deep does it look?`,`पोखरी ${4*k} सेमी गहिरो छ। पानीको µ = 4/3। कति गहिरो देखिन्छ?`],3*k,[1,2,k],[`${4*k} × 3/4 = ${3*k}`],'person-swimming',cmm)},
 ()=>{const k=R(1,9);return n([`A glass block is ${3*k} cm thick, µ = 1.5. How thick does it look from above?`,`सिसाको गुटका ${3*k} सेमी बाक्लो, µ = 1.5। माथिबाट कति बाक्लो देखिन्छ?`],2*k,[1,2,k],[`${3*k} ÷ 1.5 = ${2*k}`],'ice',cmm)},
 ()=>{const [u,v]=pick([[1.5,'2 × 10⁸'],[2,'1.5 × 10⁸'],[2.5,'1.2 × 10⁸'],[1.2,'2.5 × 10⁸']]);return c([`µ = ${u}. What is the speed of light inside? (c = 3 × 10⁸ m/s)`,`µ = ${u}। भित्र प्रकाशको वेग कति? (c = 3 × 10⁸)`],v,['2 × 10⁸','1.5 × 10⁸','1.2 × 10⁸','2.5 × 10⁸','3 × 10⁸'].filter(x=>x!==v),[`3 × 10⁸ ÷ ${u} = ${v}`],'flashlight')},
 ()=>{const [t,a]=pick([['2','30°'],['√2','45°'],['2/√3','60°']]);return c([`µ = ${t}. What is the critical angle?`,`µ = ${t}। क्रान्तिक कोण कति?`],a,['30°','45°','60°','90°'],['sin C = 1/µ ~ SIN C = 1/µ'.split(' ~ ')],'gem-stone')}],f:`
Total internal reflection needs light going from... ~ पूर्ण आन्तरिक परावर्तनका लागि प्रकाश कताबाट कता जानुपर्छ? || Denser to rarer ~ घनाबाट पातलोमा | Rarer to denser ~ पातलोबाट घनामा | Air to air ~ हावाबाट हावामा
Total internal reflection happens when the angle is... ~ पूर्ण आन्तरिक परावर्तन कोण कस्तो हुँदा हुन्छ? || Bigger than critical ~ क्रान्तिक कोणभन्दा ठुलो | Smaller than critical ~ क्रान्तिक कोणभन्दा सानो | Zero ~ शून्य
Which one works by total internal reflection? ~ पूर्ण आन्तरिक परावर्तनमा चल्ने कुन हो? || Optical fibre ~ अप्टिकल फाइबर | Plane mirror ~ समतल ऐना | Camera film ~ क्यामेराको रिल
Why does a diamond sparkle? ~ हिरा किन चम्किन्छ? |gem-stone| Its critical angle is small ~ क्रान्तिक कोण सानो छ | It makes light ~ आफैँ उज्यालो दिन्छ | It is painted ~ रङ्गाइएको छ
A hot road looks wet far away. This is a... ~ तातो सडक टाढा भिजेजस्तो देखिन्छ। यो के हो? |motorway| Mirage ~ मृगतृष्णा | Rainbow ~ इन्द्रेणी | Shadow ~ छायाँ`}),
wk('Prisms and lenses ~ प्रिज्म र लेन्स','1/f = 1/u + 1/v. Power in dioptres = 1/f in metres. ~ 1/f = 1/u + 1/v। क्षमता (D) = 1/f (मिटरमा)।','magnifying-glass-tilted-left',{m:[
 ()=>{const f=pick([10,20,25,50,100]),s=pick([1,-1]);return c([`A ${s>0?'convex':'concave'} lens has a focal length of ${f} cm. What is its power?`,`${s>0?'उत्तल':'अवतल'} लेन्सको नाभीय दूरी ${f} सेमी छ। क्षमता कति?`],`${s>0?'+':'−'}${100/f} D`,[`${s>0?'−':'+'}${100/f} D`,`${s>0?'+':'−'}${f} D`,`${s>0?'+':'−'}${100/f+5} D`],[`100 ÷ ${f} = ${100/f}`],'magnifying-glass-tilted-left')},
 ()=>{const [f,u,v]=pick([[10,15,30],[10,30,15],[12,20,30],[20,30,60],[15,20,60],[10,20,20],[6,10,15]]);return n([`Convex lens, f = ${f} cm, object at ${u} cm. Where is the image?`,`उत्तल लेन्स, f = ${f} सेमी, वस्तु ${u} सेमीमा। प्रतिबिम्ब कति टाढा बन्छ?`],v,[5,2,10],[`1/v = 1/${f} − 1/${u}`,`v = ${v}`],'magnifying-glass-tilted-left',cmm)},
 ()=>{const a=R(1,9),b=R(1,9);return n([`Lenses of ${a} D and ${b} D touch. What is their power together?`,`${a} D र ${b} D का लेन्स टाँसिए। सँगै क्षमता कति?`],a+b,[1,2,3],[`${a} + ${b} = ${a+b}`],'glasses',x=>`${x} D`)},
 ()=>{const A=R(3,9);return n([`A thin prism has angle ${2*A}° and µ = 1.5. What is the deviation?`,`पातलो प्रिज्मको कोण ${2*A}°, µ = 1.5। विचलन कति?`],A,[1,2,A],[`δ = A(µ − 1) = ${2*A} × 0.5 = ${A}`],'triangular-ruler',x=>`${x}°`)},
 ()=>{const i=R(40,60);return n([`At minimum deviation, a 60° prism has i = ${i}°. What is the deviation?`,`न्यूनतम विचलनमा 60° को प्रिज्ममा i = ${i}°। विचलन कति?`],2*i-60,[5,10,2],[`δ = 2i − A = ${2*i} − 60 = ${2*i-60}`],'triangular-ruler',x=>`${x}°`)}],f:`
At minimum deviation, i and e are... ~ न्यूनतम विचलनमा i र e कस्ता हुन्छन्? || Equal ~ बराबर | At 90° ~ 90° मा | Zero ~ शून्य
The lens maker’s formula needs µ and the two... ~ लेन्स मेकर सूत्रमा µ र अरू के दुई चाहिन्छ? || Radii of the faces ~ सतहका अर्धव्यास | Weights ~ तौल | Colours ~ रङ
Put a glass lens (µ = 1.5) into liquid of µ = 1.5. It... ~ µ = 1.5 को सिसाको लेन्स µ = 1.5 कै तरलमा राख्दा... || Stops bending light ~ प्रकाश मोड्दैन | Gets stronger ~ झन् बलियो हुन्छ | Melts ~ पग्लन्छ`}),
wk('Colours of light ~ प्रकाशको वर्ण विच्छेदन','Violet bends most, red least. ~ बैजनी सबैभन्दा बढी, रातो सबैभन्दा कम मोडिन्छ।','rainbow',{f:`
Which colour bends the most in a prism? ~ प्रिज्ममा सबैभन्दा बढी मोडिने रङ कुन हो? |rainbow| Violet ~ बैजनी | Red ~ रातो | Yellow ~ पहेँलो
Which colour bends the least in a prism? ~ प्रिज्ममा सबैभन्दा कम मोडिने रङ कुन हो? |rainbow| Red ~ रातो | Violet ~ बैजनी | Green ~ हरियो
Why do colours split in glass? ~ सिसामा रङ किन छुट्टिन्छन्? |rainbow| Each colour has its own µ ~ हरेक रङको µ फरक छ | Glass is painted ~ सिसा रङ्गाइएको छ | Light gets heavy ~ प्रकाश गह्रौँ हुन्छ
Chromatic aberration is when a lens... ~ वर्ण दोष भनेको के हो? || Focuses colours at different points ~ रङ फरक ठाउँमा केन्द्रित हुनु | Breaks in two ~ लेन्स फुट्नु | Turns black ~ लेन्स कालो हुनु
An achromatic doublet is made of a... ~ अवर्णक जोडी लेन्स केले बन्छ? || Convex and a concave lens ~ उत्तल र अवतल लेन्स | Two mirrors ~ दुई ऐना | Two prisms of wood ~ दुई काठका प्रिज्म
Why is the sky blue? ~ आकाश किन निलो देखिन्छ? |sun-behind-cloud| Blue light scatters more ~ निलो प्रकाश बढी छरिन्छ | The sea shines on it ~ समुद्र टल्किन्छ | Space is blue ~ अन्तरिक्ष निलो छ
Why is the setting sun red? ~ अस्ताउँदो सूर्य किन रातो देखिन्छ? |sunset| Red light scatters least ~ रातो प्रकाश कम छरिन्छ | The sun cools ~ सूर्य सेलाउँछ | Clouds are red ~ बादल रातो हुन्छ
In spherical aberration, edge rays and centre rays... ~ गोलीय दोषमा छेउ र बीचका किरण... || Meet at different points ~ फरक ठाउँमा भेटिन्छन् | Never bend ~ कहिल्यै मोडिँदैनन् | Turn into sound ~ ध्वनि बन्छन्
Dispersive power depends on the... ~ विच्छेदन क्षमता केमा भर पर्छ? || Material ~ पदार्थ | Size of the prism ~ प्रिज्मको आकार | Time of day ~ दिनको समय
Which light has the longest wavelength here? ~ यीमध्ये सबैभन्दा लामो तरङ्गदैर्घ्य कुनको हो? || Red ~ रातो | Blue ~ निलो | Violet ~ बैजनी
To see a tiny ant bigger, hold it... ~ कमिला ठुलो देख्न लेन्सको कहाँ राख्ने? |ant| Inside the focal length ~ नाभीय दूरीभित्र | Very far away ~ धेरै टाढा | Behind your head ~ टाउको पछाडि`,m:[
 ()=>{const f=pick([5,10,2]);return n([`What is the magnifying power of a simple microscope with f = ${f} cm? (D = 25 cm)`,`f = ${f} सेमीको सरल सूक्ष्मदर्शकको आवर्धन क्षमता कति? (D = 25 सेमी)`],1+25/f,[1,2,5],[`1 + 25/${f} = ${1+25/f}`],'magnifying-glass-tilted-right',x=>f2(x))},
 ()=>{const e=R(2,5),k=R(5,20);return n([`A telescope has lenses of ${e*k} cm and ${e} cm. What is its magnifying power?`,`दूरबिनका लेन्स ${e*k} सेमी र ${e} सेमीका छन्। आवर्धन क्षमता कति?`],k,[1,2,e],[`${e*k} ÷ ${e} = ${k}`],'telescope')},
 ()=>{const e=R(2,5),k=R(5,20);return n([`A telescope: objective ${e*k} cm, eyepiece ${e} cm. How long is the tube?`,`दूरबिन: वस्तु लेन्स ${e*k} सेमी, नेत्र लेन्स ${e} सेमी। नली कति लामो?`],e*k+e,[1,2,e],[`${e*k} + ${e} = ${e*k+e}`],'telescope',cmm)}]}),
wk('Electric charges ~ विद्युत् चार्ज','F = kq₁q₂/r². Like charges push, unlike pull. ~ F = kq₁q₂/r²। समान चार्ज धकेल्छन्, असमान तान्छन्।','high-voltage',{m:[
 ()=>{const k=R(2,9);return c([`Two charges move ${k} times as far apart. The force becomes...`,`दुई चार्ज ${k} गुणा टाढा सरे। बल कति हुन्छ?`],[`1/${k*k} of before`,`पहिलेको 1/${k*k}`],[[`1/${k} of before`,`पहिलेको 1/${k}`],[`${k*k} times`,`${k*k} गुणा`]],[`1/${k}² = 1/${k*k}`],'left-right-arrow')},
 ()=>{const a=R(1,9),b=R(1,9),r=pick([1,3]);return n([`Charges of ${a} µC and ${b} µC are ${r} m apart. What is the force in units of 10⁻³ N? (k = 9 × 10⁹)`,`${a} µC र ${b} µC चार्ज ${r} मि. टाढा छन्। बल कति × 10⁻³ न्युटन? (k = 9 × 10⁹)`],9*a*b/(r*r),[1,9,a],[`9 × ${a} × ${b} ÷ ${r*r} = ${9*a*b/(r*r)}`],'high-voltage')},
 ()=>{const a=R(2,9),b=R(1,9);const x=2*a,y=2*b;return n([`Two equal balls carry ${x} C and ${y} C. They touch and part. How much is on each?`,`दुई उत्रै गोलामा ${x} र ${y} कुलम्ब चार्ज छ। छोइएर छुट्टिए। हरेकमा कति?`],a+b,[1,2,3],[`(${x} + ${y}) ÷ 2 = ${a+b}`],'high-voltage',C)}],s:`
Which one lets charge move easily? ~ चार्ज सजिलै बग्ने वस्तु कुन हो? | Copper ~ तामा, Aluminium ~ आलुमिनियम, Salt water ~ नुनपानी | It is a conductor. ~ यो सुचालक हो।
Which one stops charge from moving? ~ चार्ज बग्न नदिने वस्तु कुन हो? | Glass ~ सिसा, Rubber ~ रबर, Dry wood ~ सुकेको काठ, Plastic ~ प्लास्टिक | It is an insulator. ~ यो कुचालक हो।`,f:`
Which particle moves when you rub a comb on hair? ~ काइँयो कपालमा रगड्दा कुन कण सर्छ? || Electron ~ इलेक्ट्रोन | Proton ~ प्रोटोन | Neutron ~ न्युट्रोन
A charged rod comes near a ball without touching. This is... ~ चार्ज भएको छड नछोई नजिक ल्याइयो। यो के हो? || Induction ~ प्रेरण | Conduction ~ चालन | Friction ~ घर्षण
Where does charge gather most on a pointed body? ~ तिखो वस्तुमा चार्ज सबैभन्दा बढी कहाँ जम्मा हुन्छ? || At the sharp point ~ तिखो टुप्पोमा | In the middle ~ बीचमा | Inside ~ भित्र
A lightning rod protects a house with its... ~ तडित चालकले घर कसरी जोगाउँछ? |cloud-with-lightning| Sharp points and a wire to earth ~ तिखो टुप्पो र जमिनसम्मको तार | Bright colour ~ चम्किलो रङ | Rubber coat ~ रबरको खोल
The charge on one electron is... ~ एउटा इलेक्ट्रोनको चार्ज कति हो? || −1.6 × 10⁻¹⁹ C | +1 C | −9 × 10⁹ C`}),
wk('Field and potential ~ विद्युत् क्षेत्र र विभव','E = F/q. V = W/q. Between flat plates E = V/d. ~ E = F/q। V = W/q। समतल प्लेटबीच E = V/d।','high-voltage',{m:[
 ()=>{const q0=R(2,8),e=R(5,50);return n([`A ${q0} C charge feels ${q0*e} N. How strong is the field?`,`${q0} कुलम्ब चार्जमा ${q0*e} न्युटन बल लाग्छ। क्षेत्रको तीव्रता कति?`],e,[1,5,q0],[`${q0*e} ÷ ${q0} = ${e}`],'high-voltage',x=>`${x} N/C`)},
 ()=>{const q0=R(2,8),v=R(3,40);return n([`${q0*v} J of work moves ${q0} C. What is the potential difference?`,`${q0} कुलम्ब सार्न ${q0*v} जुल कार्य लाग्यो। विभवान्तर कति?`],v,[1,2,q0],[`${q0*v} ÷ ${q0} = ${v}`],'battery',V)},
 ()=>{const d=R(1,9),e=R(2,20)*10;return n([`Plates ${d} cm apart have ${d*e} V. What is the field in V/cm?`,`${d} सेमी टाढाका प्लेटमा ${d*e} भोल्ट छ। क्षेत्र कति V/cm?`],e,[10,5,20],[`${d*e} ÷ ${d} = ${e}`],'battery',x=>`${x} V/cm`)},
 ()=>{const k=R(2,9);return c([`You go ${k} times as far from a point charge. The potential becomes...`,`बिन्दु चार्जबाट ${k} गुणा टाढा गयौ। विभव कति हुन्छ?`],`V/${k}`,[`V/${k*k}`,`${k}V`],['V = kq/r'],'high-voltage')}],f:`
Inside a charged hollow metal ball, the field is... ~ चार्ज भएको खोक्रो धातुको गोलाभित्र क्षेत्र कति हुन्छ? || 0 | Greatest ~ सबैभन्दा बढी | 9.8
Field lines begin on... ~ विद्युत् क्षेत्र रेखा कहाँबाट सुरु हुन्छन्? || Positive charges ~ धनात्मक चार्ज | Negative charges ~ ऋणात्मक चार्ज | Neutral wood ~ उदासीन काठ
Can two field lines cross? ~ दुई क्षेत्र रेखा काटिन्छन्? || Never ~ कहिल्यै काटिँदैनन् | Always ~ सधैँ | Only at night ~ राति मात्र
No work is needed to move a charge along an... ~ चार्ज कुन सतहमा सार्दा कार्य लाग्दैन? || Equipotential surface ~ समविभव सतह | Field line ~ क्षेत्र रेखा | Any path ~ जुनसुकै बाटो
Gauss’s law links the flux through a closed surface to the... ~ गाउसको नियमले बन्द सतहको फ्लक्सलाई केसँग जोड्छ? || Charge inside ~ भित्रको चार्ज | Colour ~ रङ | Mass inside ~ भित्रको पिण्ड
Why are you safe inside a car in a storm? ~ चट्याङमा गाडीभित्र किन सुरक्षित हुन्छ? |automobile| The field inside metal is zero ~ धातुभित्र क्षेत्र शून्य हुन्छ | Cars are fast ~ गाडी छिटो हुन्छ | Seats are soft ~ सिट नरम हुन्छ`}),
wk('Capacitors ~ क्यापासिटर','Q = CV. In parallel, add. In series, add the upside-downs. ~ Q = CV। समानान्तरमा जोड। श्रेणीमा उल्टाएर जोड।','battery',{m:[
 ()=>{const C0=R(2,20),v=R(2,12);return n([`A ${C0} µF capacitor is on ${v} V. What charge does it hold?`,`${C0} µF को क्यापासिटरमा ${v} भोल्ट छ। चार्ज कति?`],C0*v,[1,2,C0],[`${C0} × ${v} = ${C0*v}`],'battery',x=>`${x} µC`)},
 ()=>{const a=R(1,20),b=R(1,20);return n([`${a} µF and ${b} µF are in parallel. What is the total?`,`${a} µF र ${b} µF समानान्तरमा छन्। जम्मा कति?`],a+b,[1,2,3],[`${a} + ${b} = ${a+b}`],'battery',uF)},
 ()=>{const [a,b,t]=pick([[3,6,2],[4,12,3],[6,12,4],[10,15,6],[20,30,12],[8,8,4],[5,20,4],[10,40,8],[12,24,8],[6,6,3]]);return n([`${a} µF and ${b} µF are in series. What is the total?`,`${a} µF र ${b} µF श्रेणीमा छन्। जम्मा कति?`],t,[1,2,3],[`${a} × ${b} ÷ (${a} + ${b}) = ${t}`],'battery',uF)},
 ()=>{const C0=R(1,10)*2,v=R(2,10);return n([`${C0} µF at ${v} V. How much energy, in µJ?`,`${C0} µF, ${v} भोल्ट। ऊर्जा कति µJ?`],C0*v*v/2,[2,v,C0],[`½ × ${C0} × ${v}² = ${C0*v*v/2}`],'high-voltage',x=>`${x} µJ`)},
 ()=>{const k=R(2,8),C0=R(2,12);return n([`A ${C0} µF air capacitor is filled with a dielectric of K = ${k}. What is it now?`,`${C0} µF को हावा क्यापासिटरमा K = ${k} को डाइइलेक्ट्रिक भरियो। अब कति?`],k*C0,[1,k,C0],[`${k} × ${C0} = ${k*C0}`],'battery',uF)}],f:`
Bring the plates closer. The capacitance... ~ प्लेट नजिक ल्याउँदा धारिता... || Grows ~ बढ्छ | Falls ~ घट्छ | Is zero ~ शून्य हुन्छ
What does a capacitor store? ~ क्यापासिटरले के सञ्चय गर्छ? |battery| Charge and energy ~ चार्ज र ऊर्जा | Water ~ पानी | Sound ~ ध्वनि
The unit of capacitance is the... ~ धारिताको एकाइ कुन हो? || Farad ~ फराड | Ohm ~ ओम | Volt ~ भोल्ट
In series, every capacitor has the same... ~ श्रेणीमा हरेक क्यापासिटरमा के बराबर हुन्छ? || Charge ~ चार्ज | Voltage always ~ सधैँ भोल्टेज | Size ~ आकार`}),
wk('Current and resistance ~ धारा र अवरोध','V = IR. R = ρL/A. ~ V = IR। R = ρL/A।','electric-plug',{m:[
 ()=>{const i=R(1,9),r=R(2,20);return n([`${i} A flows through ${r} Ω. What is the voltage?`,`${r} ओममा ${i} एम्पियर बग्छ। भोल्टेज कति?`],i*r,[1,2,r],[`${i} × ${r} = ${i*r}`],'electric-plug',V)},
 ()=>{const a=R(1,9),b=R(1,9),d=R(1,9);return n([`${a} Ω, ${b} Ω and ${d} Ω are in series. What is the total?`,`${a}, ${b} र ${d} ओम श्रेणीमा छन्। जम्मा कति?`],a+b+d,[1,2,3],[`${a} + ${b} + ${d} = ${a+b+d}`],'light-bulb',O)},
 ()=>{const [a,b,t]=pick([[3,6,2],[4,12,3],[6,12,4],[10,15,6],[20,30,12],[8,8,4],[5,20,4],[10,40,8],[12,24,8]]);return n([`${a} Ω and ${b} Ω are in parallel. What is the total?`,`${a} र ${b} ओम समानान्तरमा छन्। जम्मा कति?`],t,[1,2,3],[`${a} × ${b} ÷ (${a} + ${b}) = ${t}`],'light-bulb',O)},
 ()=>{const k=R(2,5),r=R(2,12);return n([`A ${r} Ω wire is stretched to ${k} times its length. What is its resistance now?`,`${r} ओमको तार तन्काएर ${k} गुणा लामो बनाइयो। अवरोध अब कति?`],r*k*k,[r,1,k],[`${k}² × ${r} = ${r*k*k}`],'link',O)},
 ()=>{const i=R(1,9),t=R(2,10)*10;return n([`${i} A flows for ${t} s. How much charge passes?`,`${i} एम्पियर ${t} सेकेन्ड बग्यो। कति चार्ज गयो?`],i*t,[i,10,1],[`${i} × ${t} = ${i*t}`],'high-voltage',C)}],f:`
Which one does NOT obey Ohm’s law? ~ ओमको नियम नमान्ने कुन हो? || Diode ~ डायोड | Copper wire ~ तामाको तार | Nichrome wire ~ नाइक्रोमको तार
Heat a metal wire. Its resistance... ~ धातुको तार तताउँदा अवरोध... || Grows ~ बढ्छ | Falls ~ घट्छ | Is zero ~ शून्य हुन्छ
Resistivity depends on the... ~ प्रतिरोधकता केमा भर पर्छ? || Material ~ पदार्थ | Length ~ लम्बाइ | Shape ~ आकार
The slow average speed of electrons in a wire is called... ~ तारमा इलेक्ट्रोनको सुस्त औसत वेगलाई के भन्छन्? || Drift velocity ~ ड्रिफ्ट वेग | Escape speed ~ पलायन वेग | Light speed ~ प्रकाशको वेग
A material with no resistance when very cold is a... ~ धेरै चिसोमा अवरोध शून्य हुने पदार्थलाई के भन्छन्? || Superconductor ~ अतिचालक | Insulator ~ कुचालक | Magnet ~ चुम्बक`}),
wk('Cells, power and bills ~ सेल, शक्ति र बिजुलीको महसुल','E = I(R + r). P = VI. 1 unit = 1 kWh. ~ E = I(R + r)। P = VI। 1 युनिट = 1 KWh।','battery',{m:[
 ()=>{const i=R(1,4),r=R(1,3),Rr=R(2,9);return n([`A cell of ${i*(Rr+r)} V with r = ${r} Ω drives ${Rr} Ω. What current flows?`,`${i*(Rr+r)} भोल्टको सेल, r = ${r} ओम, बाहिर ${Rr} ओम। धारा कति?`],i,[1,2,3],[`${i*(Rr+r)} ÷ (${Rr} + ${r}) = ${i}`],'battery',A)},
 ()=>{const i=R(1,5),r=R(1,3),e=i*r+R(4,20);return n([`E = ${e} V, r = ${r} Ω, I = ${i} A. What is the terminal voltage?`,`E = ${e} भोल्ट, r = ${r} ओम, I = ${i} एम्पियर। टर्मिनल भोल्टेज कति?`],e-i*r,[1,2,r],[`${e} − ${i} × ${r} = ${e-i*r}`],'battery',V)},
 ()=>{const i=R(1,9);return n([`A heater takes ${i} A at 220 V. What is its power?`,`हिटरले 220 भोल्टमा ${i} एम्पियर लिन्छ। शक्ति कति?`],220*i,[220,22,110],[`220 × ${i} = ${220*i}`],'electric-plug',W)},
 ()=>{const p=R(1,20)*100,h=R(1,6)*5;return n([`A ${p} W iron runs ${h} hours in a month. How many units?`,`${p} वाटको इस्त्री महिनामा ${h} घण्टा चल्छ। कति युनिट?`],p*h/1000,[1,.5,2],[`${p} × ${h} ÷ 1000 = ${p*h/1000}`],'t-shirt',x=>[`${f2(x)} units`,`${f2(x)} युनिट`])},
 ()=>{const i=R(1,4),r=R(2,10),t=R(2,9)*10;return n([`${i} A flows in ${r} Ω for ${t} s. How much heat is made?`,`${r} ओममा ${i} एम्पियर ${t} सेकेन्ड बग्यो। कति ताप निस्कियो?`],i*i*r*t,[10,t,r],[`${i}² × ${r} × ${t} = ${i*i*r*t}`],'fire',J)}],f:`
The terminal voltage equals the emf when... ~ टर्मिनल भोल्टेज र EMF कहिले बराबर हुन्छ? |battery| No current flows ~ धारा नबग्दा | The current is large ~ धारा धेरै हुँदा | The cell is old ~ सेल पुरानो हुँदा
Kirchhoff’s first law says that at a junction, current in equals... ~ किर्चहोफको पहिलो नियम: जोर्नीमा पस्ने धारा केसँग बराबर हुन्छ? || Current out ~ निस्कने धारा | Voltage ~ भोल्टेज | Zero always ~ सधैँ शून्य
Kirchhoff’s first law comes from saving... ~ किर्चहोफको पहिलो नियम केको संरक्षणबाट आउँछ? || Charge ~ चार्ज | Mass ~ पिण्ड | Heat ~ ताप
A galvanometer becomes an ammeter with a... ~ ग्याल्भानोमिटरलाई एमिटर बनाउन के जोडिन्छ? || Small shunt in parallel ~ समानान्तरमा सानो सन्ट | Big resistor in series ~ श्रेणीमा ठुलो अवरोध | Lamp ~ बत्ती
How are lights at home connected? ~ घरका बत्ती कसरी जोडिन्छन्? |light-bulb| In parallel ~ समानान्तरमा | In series ~ श्रेणीमा | Not at all ~ जोडिँदैनन्`}),
wk('Inside the nucleus ~ न्युक्लियसभित्र','E = mc². Mass that is lost becomes binding energy. ~ E = mc²। हराएको पिण्ड बन्धन ऊर्जा बन्छ।','radioactive',{m:[
 ()=>{const [s,e,k,z,a]=pick([['C','carbon','कार्बन',6,14],['U','uranium','युरेनियम',92,235],['O','oxygen','अक्सिजन',8,16],['Na','sodium','सोडियम',11,23],['Fe','iron','फलाम',26,56],['Cl','chlorine','क्लोरिन',17,35],['Al','aluminium','आलुमिनियम',13,27],['P','phosphorus','फस्फोरस',15,31],['Au','gold','सुन',79,197],['Li','lithium','लिथियम',3,7]]);return n([`How many neutrons are in ${e}-${a} (Z = ${z})?`,`${k} ${a} (Z = ${z}) मा कति न्युट्रोन छन्?`],a-z,[1,2,z],[`${a} − ${z} = ${a-z}`],'atom-symbol')},
 ()=>{const d=R(1,9)/1000*pick([1,2,5]);return c([`The mass defect is ${f2(d,3)} u. What is the binding energy? (1 u = 931 MeV)`,`पिण्ड क्षति ${f2(d,3)} u छ। बन्धन ऊर्जा कति? (1 u = 931 MEV)`],[`${f2(d*931,2)} MeV`,`${f2(d*931,2)} MEV`],[[`${f2(d*931*2,2)} MeV`,`${f2(d*931*2,2)} MEV`],[`${f2(d*931/2,2)} MeV`,`${f2(d*931/2,2)} MEV`]],[`${f2(d,3)} × 931 = ${f2(d*931,2)}`],'atom-symbol')},
 ()=>{const a=R(2,9);return n([`Nucleus radius goes as A^⅓. If A becomes ${a**3} times, the radius becomes how many times?`,`न्युक्लियसको अर्धव्यास A^⅓ सँग समानुपाती छ। A ${a**3} गुणा भए अर्धव्यास कति गुणा?`],a,[1,2,3],[`${a}³ = ${a**3}`],'atom-symbol')}],s:`
Which one is about fission? ~ विखण्डनसँग सम्बन्धित कुन हो? | A heavy nucleus splits ~ गह्रौँ न्युक्लियस फुट्छ, Nuclear power station ~ आणविक विद्युत् गृह, Uranium-235 ~ युरेनियम 235 | One big nucleus breaks into two. ~ एउटा ठुलो न्युक्लियस दुई टुक्रा हुन्छ।
Which one is about fusion? ~ संलयनसँग सम्बन्धित कुन हो? | Light nuclei join ~ हलुका न्युक्लियस जोडिन्छन्, Energy of the Sun ~ सूर्यको ऊर्जा, Hydrogen to helium ~ हाइड्रोजनबाट हिलियम | Two small nuclei become one. ~ दुई सानो न्युक्लियस एक हुन्छन्।`,f:`
Rutherford’s gold foil test showed that the atom has a... ~ रदरफोर्डको सुनको पाता प्रयोगले परमाणुमा के देखायो? || Tiny heavy nucleus ~ सानो गह्रौँ न्युक्लियस | Hard shell ~ कडा खोल | Hole in the middle ~ बीचमा प्वाल
Isotopes have the same number of... ~ आइसोटोपमा के बराबर हुन्छ? || Protons ~ प्रोटोन | Neutrons ~ न्युट्रोन | Nucleons ~ न्युक्लियोन
Which nucleus is held together most tightly? ~ सबैभन्दा बलियोसँग बाँधिएको न्युक्लियस कुन हो? || Iron ~ फलाम | Uranium ~ युरेनियम | Hydrogen ~ हाइड्रोजन
What do control rods in a reactor do? ~ रियाक्टरमा नियन्त्रण छडले के गर्छ? |radioactive| Soak up neutrons ~ न्युट्रोन सोस्छ | Make neutrons ~ न्युट्रोन बनाउँछ | Cool the town ~ सहर चिस्याउँछ`}),
wk('Solids and new physics ~ ठोस पदार्थ र आधुनिक भौतिक विज्ञान','A small band gap makes a semiconductor. Quarks make protons. ~ ऊर्जा अन्तर सानो भए अर्धचालक। क्वार्कले प्रोटोन बन्छ।','milky-way',{s:`
Which one is a semiconductor? ~ अर्धचालक कुन हो? | Silicon ~ सिलिकन, Germanium ~ जर्मेनियम | Its band gap is small. ~ यसको ऊर्जा अन्तर सानो छ।
Which one is a metal conductor? ~ धातु सुचालक कुन हो? | Copper ~ तामा, Silver ~ चाँदी, Gold ~ सुन | Its bands overlap. ~ यसका ब्यान्ड खप्टिन्छन्।
Which one is an insulator? ~ कुचालक कुन हो? | Diamond ~ हिरा, Rubber ~ रबर, Glass ~ सिसा | Its band gap is large. ~ यसको ऊर्जा अन्तर ठुलो छ।`,f:`
Adding phosphorus to silicon makes it... ~ सिलिकनमा फस्फोरस मिसाउँदा के बन्छ? || n-type ~ N प्रकार | p-type ~ P प्रकार | An insulator ~ कुचालक
Adding boron to silicon makes it... ~ सिलिकनमा बोरोन मिसाउँदा के बन्छ? || p-type ~ P प्रकार | n-type ~ N प्रकार | A metal ~ धातु
In p-type, most charges are carried by... ~ P प्रकारमा मुख्य वाहक के हो? || Holes ~ होल | Electrons ~ इलेक्ट्रोन | Protons ~ प्रोटोन
Heat a semiconductor. Its resistance... ~ अर्धचालक तताउँदा अवरोध... || Falls ~ घट्छ | Grows ~ बढ्छ | Never changes ~ कहिल्यै फेरिँदैन
A proton is made of... ~ प्रोटोन केले बनेको हुन्छ? |atom-symbol| Two up and one down quark ~ दुई अप, एक डाउन क्वार्क | One up and two down quarks ~ एक अप, दुई डाउन क्वार्क | Three electrons ~ तीन इलेक्ट्रोन
A neutron is made of... ~ न्युट्रोन केले बनेको हुन्छ? |atom-symbol| One up and two down quarks ~ एक अप, दुई डाउन क्वार्क | Two up and one down quark ~ दुई अप, एक डाउन क्वार्क | Two protons ~ दुई प्रोटोन
Hubble’s law: farther galaxies move away... ~ हबलको नियम: जति टाढाको आकाशगङ्गा, उति... |milky-way| Faster ~ छिटो टाढिन्छ | Slower ~ ढिलो टाढिन्छ | Not at all ~ टाढिँदैन
How old is the universe, about? ~ ब्रह्माण्ड करिब कति पुरानो छ? |milky-way| 13.8 billion years ~ 13.8 अर्ब वर्ष | 6,000 years ~ 6,000 वर्ष | 4.6 million years ~ 46 लाख वर्ष
Gravity from a black hole is so strong that even... cannot escape. ~ कृष्ण छिद्रबाट के पनि उम्किन सक्दैन? |hole| Light ~ प्रकाश | Only rocks ~ ढुङ्गा मात्र | Only air ~ हावा मात्र
Ripples in space from crashing black holes are... ~ कृष्ण छिद्र ठोक्किँदा अन्तरिक्षमा उठ्ने लहर के हुन्? |water-wave| Gravitational waves ~ गुरुत्वीय तरङ्ग | Sound waves ~ ध्वनि तरङ्ग | Sea waves ~ समुद्री लहर
We cannot see it, but its gravity holds galaxies. It is... ~ देखिँदैन तर यसको गुरुत्वले आकाशगङ्गा जोडिराख्छ। यो के हो? |milky-way| Dark matter ~ अँध्यारो पदार्थ | Smoke ~ धुवाँ | Paint ~ रङ
The antiparticle of the electron is the... ~ इलेक्ट्रोनको प्रतिकण कुन हो? || Positron ~ पोजिट्रोन | Proton ~ प्रोटोन | Photon ~ फोटोन`})
];
}
