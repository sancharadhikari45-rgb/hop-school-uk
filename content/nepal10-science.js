/* NEPAL CLASS 10 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the nineteen units of Nepal's Class 10 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(110,'science'), {R,pick,shuf,num,how} = KIT;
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

COURSE[110].science = [
/* ---- first term ---- */
wk('Variables and units ~ चर र एकाइ','You change one thing, measure another, and keep the rest the same. ~ एउटा कुरा बदल, अर्को नाप, बाँकी उस्तै राख।','test-tube',{m:[
 what([['Independent variable','स्वतन्त्र चर',['What you change on purpose','जानाजान बदलिने कुरा']],['Dependent variable','आश्रित चर',['What you measure as the result','नतिजाका रूपमा नापिने कुरा']],['Controlled variable','नियन्त्रित चर',['What you keep the same','उस्तै राखिने कुरा']]]),
 pairs([['Speed','वेग',['m/s','मि./से.']],['Force','बल',['kg m/s²','किलो मि./से.²']],['Area','क्षेत्रफल',['m²','मि.²']],['Volume','आयतन',['m³','मि.³']],['Density','घनत्व',['kg/m³','किलो/मि.³']],['Acceleration','प्रवेग',['m/s²','मि./से.²']],['Pressure','चाप',['kg/(m s²)','किलो/(मि. से.²)']]],e=>`Which base units make up ${e.toLowerCase()}?`,k=>`${k}को एकाइ कुन आधारभूत एकाइबाट बन्छ?`)],s:`
Which one is a fundamental quantity? ~ आधारभूत परिमाण कुन हो? | Length ~ लम्बाइ, Mass ~ पिण्ड, Time ~ समय, Temperature ~ तापक्रम, Electric current ~ विद्युत् धारा | It does not depend on others. ~ यो अरू परिमाणमा भर पर्दैन।
Which one is a derived quantity? ~ तत्जन्य परिमाण कुन हो? | Force ~ बल, Area ~ क्षेत्रफल, Speed ~ वेग, Density ~ घनत्व, Pressure ~ चाप | It is made from base quantities. ~ यो आधारभूत परिमाण मिलेर बन्छ।`,f:`
You give plants different amounts of water and measure height. What is the independent variable? ~ बिरुवालाई फरक मात्रामा पानी दिई उचाइ नापियो। स्वतन्त्र चर कुन हो? |potted-plant| Amount of water ~ पानीको मात्रा | Height ~ उचाइ | Kind of soil ~ माटोको किसिम
In the same test, what is the dependent variable? ~ सोही परीक्षणमा (पानी बदल्ने, उचाइ नाप्ने) आश्रित चर कुन हो? |seedling| Height of the plant ~ बिरुवाको उचाइ | Water ~ पानी | The pot ~ गमला
Which equation can be true by its units? ~ एकाइ हेर्दा कुन सूत्र सही हुन सक्छ? || v = u + at | v = u + a | v = ut + a
How many fundamental units are in the SI system? ~ एसआई पद्धतिमा आधारभूत एकाइ कति छन्? || 7 | 3 | 20`}),
wk('The plant kingdom ~ वनस्पति जगत्','Ask: roots and stem? seeds? fruit around the seed? ~ सोध: जरा डाँठ छ? बीउ छ? फलले छोपेको छ?','herb',{m:[
 pairs([['Algae','लेउ',['Body not split into root and stem','जरा र डाँठ नछुट्टिएको']],['Bryophyta (moss)','ब्रायोफाइटा (मस)',['Small, root-like rhizoids, no vessels','मूलाङ्ग हुन्छ, नली हुँदैन']],['Pteridophyta (fern)','टेरिडोफाइटा (उन्यु)',['Has vessels but no seeds','नली हुन्छ, बीउ हुँदैन']],['Gymnosperm (pine)','नग्नबीजी (सल्ला)',['Naked seeds on cones','कोनमा नाङ्गो बीउ']],['Angiosperm (mango)','आवृतबीजी (आँप)',['Seeds inside a fruit','फलभित्र बीउ']]],e=>`What is special about ${e}?`,k=>`${k} को विशेषता के हो?`),
 back2([['Algae','लेउ',['Spirogyra','स्पाइरोगाइरा']],['Bryophyta','ब्रायोफाइटा',['Moss and marchantia','मस र मार्केन्सिया']],['Pteridophyta','टेरिडोफाइटा',['Fern','उन्यु']],['Gymnosperms','नग्नबीजी',['Pine and cycas','सल्ला र साइकस']],['Angiosperms','आवृतबीजी',['Rice and pea','धान र केराउ']]],a=>`Which group has this plant: ${a.toLowerCase()}?`,a=>`${a} कुन समूहमा पर्छ?`)],s:`
Which one is a monocot? ~ एकदलीय बिरुवा कुन हो? | Maize ~ मकै, Rice ~ धान, Bamboo ~ बाँस, Sugar cane ~ उखु | One seed leaf, thin side-by-side veins. ~ एउटा दल, समानान्तर नसा।
Which one is a dicot? ~ दुईदलीय बिरुवा कुन हो? | Pea ~ केराउ, Bean ~ सिमी, Mustard ~ तोरी, Mango ~ आँप | Two seed leaves, net-like veins. ~ दुई दल, जालीदार नसा।`,f:`
Monocot leaves have veins that are... ~ एकदलीय पातका नसा कस्ता हुन्छन्? |leaf-fluttering-in-wind| Parallel ~ समानान्तर | Like a net ~ जालीदार | Absent ~ हुँदैनन्
Dicot plants have which kind of root? ~ दुईदलीय बिरुवाको जरा कस्तो हुन्छ? |seedling| Tap root ~ मूल जरा | Fibrous root ~ रेशादार जरा | No root ~ जरा हुँदैन
The brown dots under a fern leaf hold... ~ उन्युको पातमुनिका खैरा थोप्लामा के हुन्छ? |herb| Spores ~ बीजाणु | Seeds ~ बीउ | Water ~ पानी`}),
wk('Animals without a backbone ~ मेरुदण्ड नभएका जनावर','Look at the body: pores, rings, joined legs, shell or spines. ~ शरीर हेर: प्वाल, खण्ड, जोर्नी भएका खुट्टा, खबटा वा काँडा।','snail',{m:[
 pairs([['Porifera','पोरिफेरा',['Body full of tiny holes','शरीरभरि स-साना प्वाल']],['Coelenterata','सिलेन्टेराटा',['Bag-like body with stinging arms','थैलो जस्तो शरीर, डस्ने हात']],['Platyhelminthes','प्लाटिहेल्मिन्थिस',['Flat, ribbon-like body','चेप्टो, फित्ता जस्तो शरीर']],['Nemathelminthes','नेमाथेल्मिन्थिस',['Round, thread-like body','गोलो, धागो जस्तो शरीर']],['Annelida','एनेलिडा',['Body made of rings','औँठी जस्ता खण्डले बनेको']],['Arthropoda','आर्थ्रोपोडा',['Jointed legs, hard outer cover','जोर्नी भएका खुट्टा, कडा खोल']],['Mollusca','मोलस्का',['Soft body, often in a shell','नरम शरीर, प्रायः खबटाभित्र']],['Echinodermata','इकाइनोडर्माटा',['Spiny skin, lives in the sea','काँडेदार छाला, समुद्रमा बस्ने']]],e=>`What is special about ${e}?`,k=>`${k} को विशेषता के हो?`),
 back2([['Porifera','पोरिफेरा',['Sponge','स्पन्ज']],['Coelenterata','सिलेन्टेराटा',['Hydra and jellyfish','हाइड्रा र जेलीफिस']],['Platyhelminthes','प्लाटिहेल्मिन्थिस',['Tapeworm','फित्ते जुका']],['Nemathelminthes','नेमाथेल्मिन्थिस',['Roundworm','गोलो जुका']],['Annelida','एनेलिडा',['Earthworm and leech','गँड्यौला र जुका']],['Arthropoda','आर्थ्रोपोडा',['Prawn, spider and butterfly','झिँगे माछा, माकुरा र पुतली']],['Mollusca','मोलस्का',['Snail and octopus','शङ्खेकिरा र अक्टोपस']],['Echinodermata','इकाइनोडर्माटा',['Starfish','तारामाछा']]],a=>`Which phylum has: ${a.toLowerCase()}?`,a=>`${a} कुन फाइलममा पर्छ?`)],f:`
Which phylum has the most kinds of animals? ~ सबैभन्दा धेरै जातका जनावर कुन फाइलममा छन्? |beetle| Arthropoda ~ आर्थ्रोपोडा | Porifera ~ पोरिफेरा | Annelida ~ एनेलिडा
How many legs does an insect have? ~ किराका कति खुट्टा हुन्छन्? |ant| 6 | 8 | 4
How many legs does a spider have? ~ माकुराका कति खुट्टा हुन्छन्? |spider| 8 | 6 | 10`}),
wk('Animals with a backbone ~ मेरुदण्ड भएका जनावर','Fish, amphibians, reptiles, birds, mammals. ~ माछा, उभयचर, सरीसृप, चरा, स्तनधारी।','lizard',{m:[
 pairs([['Pisces (fish)','माछा',['Gills and fins','फुल्का र पखेटा']],['Amphibia','उभयचर',['Moist skin, land and water','ओसिलो छाला, जमिन र पानी']],['Reptilia','सरीसृप',['Dry scales, eggs with leathery shell','सुक्खा कत्ला, छाला जस्तो खोलको अण्डा']],['Aves (birds)','चरा',['Feathers and hollow bones','प्वाँख र खोक्रा हाड']],['Mammalia','स्तनधारी',['Hair, and milk for the young','रौँ हुन्छ, बच्चालाई दुध खुवाउँछ']]],e=>`What is special about ${e}?`,k=>`${k} वर्गको विशेषता के हो?`)],s:`
Which one is an amphibian? ~ उभयचर कुन हो? | Frog ~ भ्यागुतो, Toad ~ खस्रे भ्यागुतो, Salamander ~ सालामान्डर | It lives in water when young. ~ सानो छँदा पानीमा बस्छ।
Which one is a reptile? ~ सरीसृप कुन हो? | Lizard ~ छेपारो, Snake ~ सर्प, Turtle ~ कछुवा, Crocodile ~ गोही | It has dry scales. ~ यसको सुक्खा कत्ला हुन्छ।
Which one is a mammal? ~ स्तनधारी कुन हो? | Bat ~ चमेरो, Whale ~ ह्वेल, Dolphin ~ डल्फिन, Rhinoceros ~ गैँडा | It feeds its young with milk. ~ बच्चालाई दुध खुवाउँछ।
Which one is a fish? ~ माछा कुन हो? | Seahorse ~ सामुद्रिक घोडा, Rohu ~ रहु, Shark ~ सार्क | It breathes with gills. ~ फुल्काले सास फेर्छ।`,f:`
A frog’s heart has how many chambers? ~ भ्यागुतोको मुटुमा कति कोठा हुन्छन्? |frog| 3 | 2 | 4
A fish’s heart has how many chambers? ~ माछाको मुटुमा कति कोठा हुन्छन्? |fish| 2 | 3 | 4
Which reptile has a four-chambered heart? ~ चार कोठे मुटु हुने सरीसृप कुन हो? |crocodile| Crocodile ~ गोही | Lizard ~ छेपारो | Snake ~ सर्प
Animals that keep the same body heat are called... ~ शरीरको तापक्रम एकनास राख्ने जनावरलाई के भनिन्छ? |penguin| Warm-blooded ~ तातो रगत भएका | Cold-blooded ~ चिसो रगत भएका | Spineless ~ मेरुदण्ड नभएका
All animals of phylum Chordata have at some time... ~ कर्डाटा फाइलमका सबै जनावरमा कुनै बेला के हुन्छ? || A notochord ~ नोटोकर्ड | Wings ~ पखेटा | A shell ~ खबटा`}),
wk('Honey bees ~ मौरी','One queen, some drones, thousands of workers. ~ एउटी रानी, केही भाले, हजारौँ कर्मी।','honeybee',{m:[
 pairs([['The queen','रानी मौरी',['Lays the eggs','फुल पार्छे']],['The drone','भाले मौरी',['Mates with the queen','रानीसँग समागम गर्छ']],['The worker','कर्मी मौरी',['Collects nectar and guards the hive','रस बटुल्छे, घार पाल्छे']]],e=>`${e}: what is the job?`,k=>`${k}को काम के हो?`,'honeybee'),
 pairs([['a queen','रानी',['16 days','16 दिन']],['a worker','कर्मी',['21 days','21 दिन']],['a drone','भाले',['24 days','24 दिन']]],e=>`About how long from egg to adult for ${e}?`,k=>`फुलदेखि वयस्क हुन ${k} मौरीलाई करिब कति दिन लाग्छ?`,'honeybee')],f:`
What is the right order of a bee’s life? ~ मौरीको जीवनचक्रको सही क्रम कुन हो? |honeybee| Egg, larva, pupa, adult ~ फुल, लार्भा, प्युपा, वयस्क | Egg, pupa, larva, adult ~ फुल, प्युपा, लार्भा, वयस्क | Larva, egg, adult, pupa ~ लार्भा, फुल, वयस्क, प्युपा
Unfertilised eggs grow into... ~ निषेचन नभएको फुलबाट के बन्छ? || Drones ~ भाले मौरी | Queens ~ रानी | Workers ~ कर्मी
What are queen larvae fed all the time? ~ रानी बन्ने लार्भालाई सधैँ के खुवाइन्छ? || Royal jelly ~ राजखाना (रोयल जेली) | Only water ~ पानी मात्र | Leaves ~ पात
How many legs does a honey bee have? ~ मौरीका कति खुट्टा हुन्छन्? || 6 | 8 | 4
A bee’s body has a head, a thorax and an... ~ मौरीको शरीरमा टाउको, छाती र के हुन्छ? || Abdomen ~ पेट | Antler ~ सिङ | Tail fin ~ पुच्छर पखेटा
How do bees help fruit farmers? ~ मौरीले फलफूल किसानलाई कसरी सघाउँछ? |cherry-blossom| They carry pollen ~ परागसेचन गर्छ | They dig soil ~ माटो खन्छ | They eat fruit ~ फल खान्छ
Bees tell others where flowers are by... ~ मौरीले फूल भएको ठाउँ अरूलाई कसरी बताउँछ? |sunflower| A dance ~ नाचेर | A song at night ~ राति गाएर | Writing ~ लेखेर
Bees make the comb from... ~ मौरीले चाका केले बनाउँछ? |honey-pot| Wax ~ मैन | Mud ~ माटो | Paper ~ कागज
Which bee is native to Nepal’s hills? ~ नेपालको पहाडमा पाइने रैथाने घारे मौरी कुन हो? || Apis cerana ~ एपिस सेराना | Apis mellifera ~ एपिस मेलिफेरा | Bombus ~ बम्बस
Phylum of the honey bee? ~ मौरी कुन फाइलममा पर्छ? || Arthropoda ~ आर्थ्रोपोडा | Mollusca ~ मोलस्का | Annelida ~ एनेलिडा
Which bee has no sting? ~ कुन मौरीको खिल हुँदैन? || The drone ~ भाले | The worker ~ कर्मी | Every bee has one ~ सबैको हुन्छ`}),
wk('How cells divide ~ कोष विभाजन','Mitosis: 2 same cells. Meiosis: 4 cells with half. ~ माइटोसिस: उस्तै 2 कोष। मियोसिस: आधा क्रोमोजोमका 4 कोष।','microscope',{m:[
 pairs([['Prophase','प्रोफेज',['Chromosomes become clear','क्रोमोजोम स्पष्ट देखिन्छ']],['Metaphase','मेटाफेज',['Chromosomes line up in the middle','क्रोमोजोम बिचमा लाम लाग्छ']],['Anaphase','एनाफेज',['Halves are pulled apart','आधा आधा तानिएर छुट्टिन्छ']],['Telophase','टेलोफेज',['Two new nuclei form','दुई नयाँ केन्द्रक बन्छ']]],e=>`What happens in ${e.toLowerCase()}?`,k=>`${k}मा के हुन्छ?`),
 ()=>{const k=R(2,24)*2;return n([`A cell with ${k} chromosomes divides by mitosis. How many in each new cell?`,`${k} क्रोमोजोम भएको कोष माइटोसिसले विभाजन भयो। हरेक नयाँ कोषमा कति?`],k,[k/2,k],[`${k} → ${k} + ${k}`])},
 ()=>{const k=R(2,24)*2;return n([`A cell with ${k} chromosomes divides by meiosis. How many in each new cell?`,`${k} क्रोमोजोम भएको कोष मियोसिसले विभाजन भयो। हरेक नयाँ कोषमा कति?`],k/2,[k/2,2,1],[`${k} ÷ 2 = ${k/2}`])},
 ()=>{const k=R(2,6);return n([`One cell divides by mitosis ${k} times over. How many cells?`,`एउटा कोष माइटोसिसले ${k} पटक विभाजन भयो। जम्मा कति कोष?`],2**k,[2,4],[`2${U(k)} = ${2**k}`],'microscope')}],s:`
Which is true of mitosis? ~ माइटोसिसबारे सही कुन हो? | Makes 2 cells ~ 2 कोष बन्छ, Happens in body cells ~ शारीरिक कोषमा हुन्छ, Helps growth and healing ~ वृद्धि र घाउ पुर्न सघाउँछ | It copies the cell. ~ यसले कोषको नक्कल बनाउँछ।
Which is true of meiosis? ~ मियोसिसबारे सही कुन हो? | Makes 4 cells ~ 4 कोष बन्छ, Makes sperm and egg cells ~ शुक्र र डिम्ब कोष बनाउँछ, Halves the chromosome number ~ क्रोमोजोम सङ्ख्या आधा हुन्छ | It is for reproduction. ~ यो प्रजननका लागि हो।`}),
wk('Mendel’s peas ~ मेन्डलका केराउ','T hides t. TT and Tt are tall, only tt is short. ~ T ले t लाई छोप्छ। TT र Tt अग्लो, tt मात्र होचो।','pea-pod',{m:[
 pairs([['TT × tt','TT × tt',['All tall','सबै अग्ला']],['Tt × Tt','Tt × Tt',['3 tall : 1 short','3 अग्ला : 1 होचो']],['Tt × tt','Tt × tt',['1 tall : 1 short','1 अग्लो : 1 होचो']],['tt × tt','tt × tt',['All short','सबै होचा']]],e=>`T is tall, t is short. What do you get from ${e}?`,k=>`T अग्लो, t होचो। ${k} बाट कस्ता बिरुवा आउँछन्?`,'pea-pod'),
 ()=>{const k=R(5,60)*4;return n([`Tt × Tt gives ${k} pea plants. About how many are tall?`,`Tt × Tt बाट ${k} केराउका बिरुवा आए। करिब कति अग्ला हुन्छन्?`],3*k/4,[k/4,k/2,4],[`${k} × 3/4 = ${3*k/4}`],'pea-pod')},
 ()=>{const k=R(5,60)*4;return n([`Tt × Tt gives ${k} plants. About how many are pure tall (TT)?`,`Tt × Tt बाट ${k} बिरुवा आए। करिब कति शुद्ध अग्ला (TT) हुन्छन्?`],k/4,[k/4,k/2,4],[`TT : Tt : tt = 1 : 2 : 1`,`${k} ÷ 4 = ${k/4}`],'pea-pod')},
 what([['Dominant trait','प्रबल गुण',['Shows up in the first generation','पहिलो पुस्तामा देखिने गुण']],['Recessive trait','लुप्त गुण',['Stays hidden in the first generation','पहिलो पुस्तामा लुक्ने गुण']],['Genotype','जिनोटाइप',['The gene letters, such as Tt','जिनको बनावट, जस्तै Tt']],['Phenotype','फिनोटाइप',['What you can see, such as tall','देखिने गुण, जस्तै अग्लो']],['Hybrid','वर्णसङ्कर',['A plant with two different genes','दुई फरक जिन भएको बिरुवा']]])],f:`
Which plant did Mendel study? ~ मेन्डलले कुन बिरुवामा अध्ययन गरे? |pea-pod| Pea ~ केराउ | Rice ~ धान | Rose ~ गुलाफ
Why were peas a good choice? ~ केराउ किन राम्रो छनोट थियो? || Short life and clear differences ~ छोटो जीवनचक्र र स्पष्ट फरक गुण | They are heavy ~ गह्रौँ हुन्छन् | They never flower ~ कहिल्यै फुल्दैनन्
The law of segregation says the two genes... ~ पृथकीकरणको नियमअनुसार दुई जिन के हुन्छन्? || Separate when sex cells form ~ लैङ्गिक कोष बन्दा छुट्टिन्छन् | Mix for ever ~ सधैँका लागि मिसिन्छन् | Disappear ~ हराउँछन्`}),
wk('Chromosomes and gene technology ~ क्रोमोजोम र आनुवंशिक प्रविधि','Humans have 46 chromosomes: XX girl, XY boy. ~ मान्छेका 46 क्रोमोजोम: XX छोरी, XY छोरा।','dna',{m:[
 pairs([['Selective breeding','छनोट प्रजनन',['Choosing the best parents each time','हरेक पटक उत्तम माउबाउ छान्नु']],['Cross breeding','अन्तर प्रजनन',['Mating two different breeds','दुई फरक नस्लबिच प्रजनन']],['Artificial insemination','कृत्रिम गर्भाधान',['Putting in sperm with a tool','औजारले शुक्रकोष राख्नु']],['In-vitro fertilisation','इन भिट्रो फर्टिलाइजेसन',['Joining egg and sperm outside the body','शरीरबाहिर डिम्ब र शुक्रकोष मिलाउनु']],['DNA testing','डिएनए परीक्षण',['Finding who is related to whom','नाता पत्ता लगाउनु']],['Genetic engineering','जेनेटिक इन्जिनियरिङ',['Changing genes in a lab','प्रयोगशालामा जिन बदल्नु']]],e=>`What is ${e[0]+(e.startsWith('DNA')?e.slice(1):e.slice(1).toLowerCase())}?`,k=>`${k} के हो?`,'dna')],f:`
How many chromosomes are in a human body cell? ~ मान्छेको शारीरिक कोषमा कति क्रोमोजोम हुन्छन्? |dna| 46 | 23 | 48
How many chromosomes are in a human egg cell? ~ मान्छेको डिम्ब कोषमा कति क्रोमोजोम हुन्छन्? |dna| 23 | 46 | 12
Which pair makes a girl? ~ कुन जोडीले छोरी बन्छ? |girl| XX | XY | YY
Which pair makes a boy? ~ कुन जोडीले छोरा बन्छ? |boy| XY | XX | YY
Whose sex cell decides if a baby is a boy or a girl? ~ छोरा वा छोरी हुने कुरा कसको लैङ्गिक कोषले तय गर्छ? |baby| The father’s ~ बुबाको | The mother’s ~ आमाको | The doctor’s ~ डाक्टरको
What is the chance of a baby being a girl? ~ छोरी हुने सम्भावना कति हुन्छ? |baby| 50% | 25% | 100%
Genes are small parts of... ~ जिन केको सानो भाग हो? |dna| DNA ~ डिएनए | Blood ~ रगत | Bone ~ हाड
Where in the cell are chromosomes found? ~ कोषमा क्रोमोजोम कहाँ हुन्छ? |microscope| In the nucleus ~ केन्द्रकमा | In the cell wall ~ कोषभित्तामा | Outside the cell ~ कोषबाहिर
The two halves of a chromosome are joined at the... ~ क्रोमोजोमका दुई भाग कहाँ जोडिन्छन्? |dna| Centromere ~ सेन्ट्रोमियर | Cell wall ~ कोषभित्ता | Vacuole ~ रिक्तिका
Who worked out the shape of DNA in 1953? ~ सन् 1953 मा डिएनएको बनावट कसले पत्ता लगाए? |dna| Watson and Crick ~ वाट्सन र क्रिक | Newton and Hooke ~ न्युटन र हुक | Bohr and Dalton ~ बोर र डाल्टन
A family blames a mother for having only girls. Science says... ~ छोरी मात्र जन्मेकोमा आमालाई दोष दिनु विज्ञानअनुसार के हो? || It is wrong ~ गलत हो | It is right ~ सही हो | It depends on food ~ खानामा भर पर्छ`}),
wk('Blood and its pipes ~ रगत र रक्तनली','Arteries carry away from the heart, veins carry back. ~ धमनीले मुटुबाट बाहिर, शिराले मुटुतिर रगत लैजान्छ।','drop-of-blood',{m:[
 pairs([['Red blood cells','रातो रक्तकोष',['Carry oxygen','अक्सिजन बोक्छ']],['White blood cells','सेतो रक्तकोष',['Fight germs','रोगका कीटाणुसँग लड्छ']],['Platelets','प्लेटलेट्स',['Help blood to clot','रगत जमाउन सघाउँछ']],['Plasma','प्लाज्मा',['Liquid that carries food and waste','खाना र फोहोर बोक्ने तरल भाग']]],e=>`What is the work of ${e.toLowerCase()}?`,k=>`${k}को काम के हो?`,'drop-of-blood')],s:`
Which is true of an artery? ~ धमनीबारे सही कुन हो? | Thick strong wall ~ बाक्लो बलियो भित्ता, Carries blood away from the heart ~ मुटुबाट रगत बाहिर लैजान्छ, Blood flows with high pressure ~ रगत उच्च चापमा बग्छ | It takes the push of the heart. ~ यसले मुटुको धक्का थाम्छ।
Which is true of a vein? ~ शिराबारे सही कुन हो? | Has valves inside ~ भित्र भल्भ हुन्छ, Carries blood to the heart ~ मुटुतिर रगत लैजान्छ, Thin wall ~ पातलो भित्ता | The valves stop back flow. ~ भल्भले रगत फर्किन दिँदैन।
Which is true of a capillary? ~ केशनलीबारे सही कुन हो? | Wall only one cell thick ~ एक कोष मोटो भित्ता, Lets food and oxygen pass to cells ~ कोषमा खाना र अक्सिजन पुग्छ | It joins arteries and veins. ~ यसले धमनी र शिरा जोड्छ।`,f:`
What makes blood red? ~ रगत किन रातो हुन्छ? |drop-of-blood| Haemoglobin ~ हेमोग्लोबिन | Chlorophyll ~ हरितकण | Iodine ~ आयोडिन
Which mineral is needed to make haemoglobin? ~ हेमोग्लोबिन बनाउन कुन खनिज चाहिन्छ? |leafy-green| Iron ~ फलाम | Gold ~ सुन | Iodine ~ आयोडिन
Where are red blood cells made? ~ रातो रक्तकोष कहाँ बन्छ? |bone| Bone marrow ~ हाडको मासी | Stomach ~ आमाशय | Lungs ~ फोक्सो
About how long does a red blood cell live? ~ रातो रक्तकोष करिब कति दिन बाँच्छ? |drop-of-blood| 120 days ~ 120 दिन | 2 days ~ 2 दिन | 10 years ~ 10 वर्ष
About how much blood does an adult have? ~ वयस्क मान्छेमा करिब कति रगत हुन्छ? |drop-of-blood| 5 litres ~ 5 लिटर | 50 litres ~ 50 लिटर | Half a litre ~ आधा लिटर
About how much of blood is plasma? ~ रगतमा प्लाज्मा करिब कति हुन्छ? |test-tube| 55% | 5% | 95%`}),
wk('The heart and healthy blood ~ मुटु र रक्तसञ्चार','Right side sends blood to the lungs, left side to the body. ~ दायाँ भागले फोक्सोमा, बायाँ भागले शरीरभरि रगत पठाउँछ।','anatomical-heart',{m:[
 pairs([['Right atrium','दायाँ अलिन्द',['Takes used blood from the body','शरीरबाट अशुद्ध रगत लिन्छ']],['Right ventricle','दायाँ निलय',['Pumps blood to the lungs','फोक्सोमा रगत पठाउँछ']],['Left atrium','बायाँ अलिन्द',['Takes fresh blood from the lungs','फोक्सोबाट शुद्ध रगत लिन्छ']],['Left ventricle','बायाँ निलय',['Pumps blood to the whole body','शरीरभरि रगत पठाउँछ']]],e=>`What does the ${e.toLowerCase()} do?`,k=>`${k}ले के गर्छ?`,'anatomical-heart'),
 pairs([['A','A',['A and O','A र O']],['B','B',['B and O','B र O']],['AB','AB',['A, B, AB and O','A, B, AB र O']],['O','O',['Only O','O मात्र']]],e=>`A person of blood group ${e} can take red cells from which groups?`,k=>`${k} समूहको मान्छेले कुन समूहको रगत लिन सक्छ?`,'drop-of-blood')],f:`
How many chambers does the human heart have? ~ मान्छेको मुटुमा कति कोठा हुन्छन्? |anatomical-heart| 4 | 2 | 3
Which wall of the heart is the thickest? ~ मुटुको कुन कोठाको भित्ता सबैभन्दा बाक्लो हुन्छ? |anatomical-heart| Left ventricle ~ बायाँ निलय | Right atrium ~ दायाँ अलिन्द | Left atrium ~ बायाँ अलिन्द
Which group is called the universal donor? ~ सर्वदाता रक्तसमूह कुन हो? |drop-of-blood| O | AB | A
Which group is called the universal receiver? ~ सर्वग्राही रक्तसमूह कुन हो? |drop-of-blood| AB | O | B
Normal blood pressure of an adult is about... ~ वयस्कको सामान्य रक्तचाप करिब कति हुन्छ? |stethoscope| 120/80 | 200/150 | 60/20
A heart attack happens when... ~ हृदयाघात कहिले हुन्छ? |hospital| Blood to the heart muscle is blocked ~ मुटुको मांसपेशीमा रगत रोकिँदा | You laugh a lot ~ धेरै हाँस्दा | You drink water ~ पानी पिउँदा
Which habit protects the heart? ~ कुन बानीले मुटु जोगाउँछ? |person-running| Daily exercise ~ दैनिक व्यायाम | Smoking ~ धूमपान | Very salty food ~ धेरै नुनिलो खाना
Someone has strong chest pain. What should you do? ~ कसैको छाती कडा दुख्यो। के गर्ने? |ambulance| Call an ambulance at once ~ तुरुन्त एम्बुलेन्स बोलाउने | Make them run ~ दौडाउने | Wait a week ~ एक हप्ता पर्खने`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Climate change and wild treasures ~ जलवायु परिवर्तन र दुर्लभ जीव','Less smoke, more trees, safe homes for wild life. ~ धुवाँ घटाऔँ, रुख बढाऔँ, जीवको बासस्थान जोगाऔँ।','globe-showing-asia-australia',{m:[
 pairs([['Rhinoceros','गैँडा',['Chitwan National Park','चितवन राष्ट्रिय निकुञ्ज']],['Wild water buffalo (arna)','अर्ना',['Koshi Tappu','कोशीटप्पु']],['Swamp deer','बाह्रसिङ्गे',['Shuklaphanta','शुक्लाफाँटा']],['Snow leopard','हिउँचितुवा',['Shey Phoksundo','शे फोक्सुन्डो']],['Blackbuck','कृष्णसार',['Bardiya, at Khairapur','बर्दियाको खैरापुर']]],e=>`Where is this animal best protected in Nepal: ${e.toLowerCase()}?`,k=>`नेपालमा ${k} कहाँ विशेष रूपमा जोगाइएको छ?`)],s:`
Which one is a medicinal plant of Nepal? ~ नेपालको जडीबुटी कुन हो? | Yarsagumba ~ यार्सागुम्बा, Jatamansi ~ जटामसी, Panchaule ~ पाँचऔँले, Kutki ~ कुट्की | Many grow in the high hills. ~ धेरै उच्च पहाडमा पाइन्छन्।
Which one is an endangered animal of Nepal? ~ नेपालको दुर्लभ जनावर कुन हो? | Red panda ~ रातो पान्डा, Bengal tiger ~ पाटे बाघ, Pangolin ~ सालक | Hunting and lost forests harm them. ~ सिकार र वन विनाशले यिनलाई हानि गर्छ।
Which one adds greenhouse gas? ~ हरितगृह ग्यास बढाउने कुन हो? | Burning coal ~ कोइला बाल्नु, Cutting forests ~ वन फँडानी, Diesel trucks ~ डिजेल ट्रक | They add carbon dioxide to the air. ~ यसले हावामा कार्बन डाइअक्साइड बढाउँछ।`,f:`
Climate change means a change in weather patterns over... ~ जलवायु परिवर्तन भनेको मौसमको ढाँचामा कति समयको परिवर्तन हो? || Many years ~ धेरै वर्ष | One day ~ एक दिन | One hour ~ एक घण्टा
What is happening to many Himalayan glaciers? ~ हिमालका धेरै हिमनदीलाई के भइरहेको छ? |snow-capped-mountain| They are shrinking ~ पग्लिँदै घट्दै छन् | They are turning green ~ हरिया हुँदै छन् | They are growing fast ~ छिटो बढ्दै छन्
A burst lake at a glacier can cause... ~ हिमताल फुट्दा के हुन्छ? |water-wave| A sudden flood ~ अचानक बाढी | An eclipse ~ ग्रहण | A rainbow ~ इन्द्रेणी
Which 2015 agreement asks countries to limit warming? ~ तापवृद्धि सीमित गर्ने सन् 2015 को सम्झौता कुन हो? || Paris Agreement ~ पेरिस सम्झौता | Sugauli Treaty ~ सुगौली सन्धि | Delhi Agreement ~ दिल्ली सम्झौता`}),
wk('The pull between all things ~ गुरुत्वाकर्षण','F = Gm₁m₂/d². Twice as far, one quarter of the pull. ~ F = Gm₁m₂/d²। दूरी दोब्बर, बल एक चौथाइ।','ringed-planet',{m:[
 ()=>{const k=R(2,6);return c([`The distance between two bodies becomes ${k} times. The pull becomes...`,`दुई वस्तुबिचको दूरी ${k} गुणा भयो। गुरुत्व बल कति हुन्छ?`],[`1/${k*k} of before`,`पहिलेको 1/${k*k}`],[[`${k} times`,`${k} गुणा`],[`1/${k*2+1} of before`,`पहिलेको 1/${k*2+1}`]],[`F ∝ 1/d²`,`1/${k}² = 1/${k*k}`],'ringed-planet')},
 ()=>{const a=R(2,5),b=R(2,5);return n([`One mass becomes ${a} times and the other ${b} times. The pull becomes how many times?`,`एउटा पिण्ड ${a} गुणा र अर्को ${b} गुणा भयो। बल कति गुणा हुन्छ?`],a*b,[a,1,b],[`${a} × ${b} = ${a*b}`],null,x=>[`${x} times`,`${x} गुणा`])},
 ()=>{const f=R(2,30)*4;return n([`Two bodies pull with ${f} N. The distance is made double. What is the new force?`,`दुई वस्तुबिच ${f} न्युटन बल छ। दूरी दोब्बर पार्दा बल कति?`],f/4,[f/4,1,2],[`${f} ÷ 4 = ${f/4}`],null,N)},
 ()=>{const f=R(2,30);return n([`Two bodies pull with ${f} N. The distance is made half. What is the new force?`,`दुई वस्तुबिच ${f} न्युटन बल छ। दूरी आधा पार्दा बल कति?`],4*f,[f,2*f],[`${f} × 4 = ${4*f}`],null,N)}],f:`
Who gave the law of universal gravitation? ~ गुरुत्वाकर्षणको विश्वव्यापी नियम कसले दिए? |red-apple| Isaac Newton ~ आइज्याक न्युटन | Archimedes ~ आर्किमिडिज | Pascal ~ पास्कल
What is the value of G? ~ G को मान कति हो? || 6.67 × 10⁻¹¹ N m²/kg² ~ 6.67 × 10⁻¹¹ न्युटन मि.²/किलो² | 9.8 m/s² ~ 9.8 मि./से.² | 3 × 10⁸ m/s ~ 3 × 10⁸ मि./से.
What mostly makes the sea rise and fall as tides? ~ समुद्रमा ज्वारभाटा मुख्य रूपमा केले आउँछ? |water-wave| The pull of the Moon ~ चन्द्रमाको आकर्षण | Fish ~ माछा | Ships ~ जहाज
What keeps planets going around the Sun? ~ ग्रहलाई सूर्यको वरिपरि केले घुमाइराख्छ? |sun| Gravitation ~ गुरुत्वाकर्षण | Wind ~ हावा | Magnets ~ चुम्बक
G is called universal because its value is... ~ G लाई विश्वव्यापी स्थिराङ्क किन भनिन्छ? || The same everywhere ~ जहाँ पनि उस्तै हुन्छ | Always changing ~ सधैँ बदलिन्छ | Only for the Moon ~ चन्द्रमाका लागि मात्र`}),
wk('Falling, mass and weight ~ पतन, पिण्ड र तौल','W = mg. Mass stays the same, weight changes with place. ~ W = mg। पिण्ड उस्तै रहन्छ, तौल ठाउँअनुसार फेरिन्छ।','parachute',{m:[
 ()=>{const m=R(2,60);return n([`What is the weight of ${m} kg on Earth? (g = 10 m/s²)`,`पृथ्वीमा ${m} किलो पिण्डको तौल कति? (g = 10 मि./से.²)`],m*10,[10,m],[`${m} × 10 = ${m*10}`],'balance-scale',N)},
 ()=>{const m=R(2,20)*6;return n([`Something weighs ${m*10} N on Earth. About how much on the Moon, where g is 1/6?`,`पृथ्वीमा ${m*10} न्युटन तौल छ। चन्द्रमामा (g 1/6) करिब कति?`],m*10/6,[10,5],[`${m*10} ÷ 6 = ${m*10/6}`],'full-moon',N)},
 ()=>{const m=R(2,60);return n([`A stone has mass ${m} kg on Earth. What is its mass on the Moon?`,`पृथ्वीमा ढुङ्गाको पिण्ड ${m} किलो छ। चन्द्रमामा कति?`],m,[1,2],[['Mass does not change.','पिण्ड फेरिँदैन।']],'full-moon',kg)},
 ()=>{const t=R(1,8);return n([`A stone is dropped. How fast after ${t} s? (g = 10 m/s²)`,`ढुङ्गा खसालियो। ${t} सेकेन्डपछि वेग कति? (g = 10 मि./से.²)`],10*t,[10,5],[`v = gt = 10 × ${t} = ${10*t}`],'rock',mps)},
 ()=>{const t=R(1,8);return n([`A stone falls freely for ${t} s. How far does it fall? (g = 10 m/s²)`,`ढुङ्गा ${t} सेकेन्ड स्वतन्त्र रूपमा खस्यो। कति दूरी? (g = 10 मि./से.²)`],5*t*t,[5,10],[`h = ½gt² = 5 × ${t*t} = ${5*t*t}`],'rock',x=>[`${x} m`,`${x} मि.`])}],f:`
In a vacuum, a feather and a coin dropped together... ~ हावा नभएको ठाउँमा प्वाँख र सिक्का सँगै खसाल्दा के हुन्छ? |feather| Land together ~ सँगै भुइँमा पुग्छन् | The coin lands first ~ सिक्का पहिले पुग्छ | The feather lands first ~ प्वाँख पहिले पुग्छ
Where is g the greatest? ~ g को मान सबैभन्दा बढी कहाँ हुन्छ? |globe-showing-europe-africa| At the poles ~ ध्रुवमा | At the equator ~ भूमध्यरेखामा | On a mountain top ~ हिमालको टुप्पोमा
What happens to g as you climb a mountain? ~ हिमाल चढ्दै जाँदा g को मान के हुन्छ? |snow-capped-mountain| It gets a little less ~ अलिकति घट्छ | It doubles ~ दोब्बर हुन्छ | It becomes zero ~ शून्य हुन्छ
Why does a parachute fall slowly? ~ प्यारासुट किन बिस्तारै झर्छ? |parachute| Air pushes up on it ~ हावाले माथि धकेल्छ | It has no mass ~ पिण्ड हुँदैन | It is painted ~ रङ लगाइएको हुन्छ
Astronauts circling the Earth feel weightless because they are... ~ पृथ्वी घुम्ने अन्तरिक्ष यात्रीलाई किन तौलविहीन लाग्छ? |rocket| Falling freely all the time ~ निरन्तर स्वतन्त्र पतनमा हुन्छन् | Very thin ~ दुब्ला हुन्छन् | Outside all gravity ~ गुरुत्व नै हुँदैन`}),
wk('Pascal’s law ~ पास्कलको नियम','A push on a closed liquid goes equally everywhere: F₁/A₁ = F₂/A₂. ~ बन्द तरलमा दिएको चाप सबैतिर बराबर फैलिन्छ: F₁/A₁ = F₂/A₂।','syringe',{m:[
 ()=>{const f=R(2,30)*10,a=R(1,5),k=R(2,20);return n([`${f} N pushes a piston of ${a} m². The big piston is ${a*k} m². What force lifts it?`,`${a} मि.² को पिस्टनमा ${f} न्युटन बल लगाइयो। ठुलो पिस्टन ${a*k} मि.² छ। त्यहाँ बल कति?`],f*k,[f,10],[`${f}/${a} = F/${a*k}`,`F = ${f*k}`],'syringe',N)},
 ()=>{const a=R(1,9),k=R(2,20),f=R(2,20)*10;return n([`${f} N on the small piston lifts ${f*k} N on the big one. The big piston is how many times larger?`,`सानो पिस्टनमा ${f} न्युटनले ठुलोमा ${f*k} न्युटन उचाल्छ। ठुलो पिस्टन कति गुणा ठुलो छ?`],k,[1,2],[`${f*k} ÷ ${f} = ${k}`],null,x=>[`${x} times`,`${x} गुणा`])},
 ()=>{const f=R(2,50)*10,a=R(2,10);return n([`${f*a} N acts on ${a} m². What is the pressure?`,`${a} मि.² मा ${f*a} न्युटन बल पर्छ। चाप कति?`],f,[10,a],[`P = F/A = ${f*a} ÷ ${a} = ${f}`],null,Pa)},
 ()=>{const h=R(1,20);return n([`What is the water pressure ${h} m deep? (density 1000, g = 10)`,`${h} मि. गहिराइमा पानीको चाप कति? (घनत्व 1000, g = 10)`],h*10000,[10000,5000],[`P = d × g × h = 1000 × 10 × ${h} = ${h*10000}`],'droplet',Pa)}],s:`
Which one works by Pascal’s law? ~ पास्कलको नियममा चल्ने कुन हो? | Hydraulic car jack ~ हाइड्रोलिक ज्याक, Hydraulic brake ~ हाइड्रोलिक ब्रेक, Hydraulic press ~ हाइड्रोलिक प्रेस | A closed liquid passes on the push. ~ बन्द तरलले चाप सार्छ।
Which one does not need Pascal’s law? ~ पास्कलको नियम नचाहिने कुन हो? | Magnetic compass ~ चुम्बकीय कम्पास, Pencil ~ सिसाकलम, Mirror ~ ऐना | There is no closed liquid in it. ~ यसमा बन्द तरल हुँदैन।`,f:`
Why is oil used in a hydraulic brake and not air? ~ हाइड्रोलिक ब्रेकमा हावा होइन, तेल किन राखिन्छ? || Liquids hardly squeeze smaller ~ तरल खाँदिएर सानो हुँदैन | Oil smells good ~ तेल बास्नादार हुन्छ | Air is costly ~ हावा महँगो छ
Pressure in a liquid grows with... ~ तरलको चाप केसँग बढ्छ? |water-wave| Depth ~ गहिराइ | Colour ~ रङ | The shape of the pot ~ भाँडाको आकार`}),
wk('Floating and Archimedes ~ उत्प्लावन र आर्किमिडिज','Upthrust = weight of the liquid pushed away. ~ उर्ध्वचाप = विस्थापित तरलको तौल।','ferry',{m:[
 ()=>{const a=R(10,60),u=R(2,9);return n([`A stone weighs ${a} N in air and ${a-u} N in water. What is the upthrust?`,`ढुङ्गाको तौल हावामा ${a} न्युटन, पानीमा ${a-u} न्युटन छ। उर्ध्वचाप कति?`],u,[1,2],[`${a} − ${a-u} = ${u}`],'rock',N)},
 ()=>{const w=R(10,90);return n([`A boat floats and weighs ${w*100} N. What is the weight of the water it pushes away?`,`तैरिरहेको डुङ्गाको तौल ${w*100} न्युटन छ। यसले हटाएको पानीको तौल कति?`],w*100,[100,500],[['Floating: the two are equal.','तैरिँदा दुवै बराबर हुन्छन्।']],'canoe',N)},
 ()=>{const d=pick([200,300,400,500,600,700,800,900]);return n([`Wood of density ${d} kg/m³ floats in water (1000). What percent is under water?`,`${d} किलो/मि.³ घनत्वको काठ पानी (1000) मा तैरिन्छ। कति प्रतिशत डुब्छ?`],d/10,[10,5],[`${d} ÷ 1000 × 100 = ${d/10}`],'wood',pct)},
 ()=>{const m=R(2,20),v=R(2,9);return n([`Mass ${m*v*100} kg, volume ${v} m³. What is the density?`,`पिण्ड ${m*v*100} किलो, आयतन ${v} मि.³। घनत्व कति?`],m*100,[100,50],[`${m*v*100} ÷ ${v} = ${m*100}`],null,x=>[`${x} kg/m³`,`${x} किलो/मि.³`])}],s:`
Which one floats in water? ~ पानीमा कुन तैरिन्छ? | Ice ~ बरफ, Dry wood ~ सुकेको काठ, Cork ~ कर्क | Its density is less than water. ~ यसको घनत्व पानीभन्दा कम छ।
Which one sinks in water? ~ पानीमा कुन डुब्छ? | Iron nail ~ फलामको किला, Stone ~ ढुङ्गा, Gold ring ~ सुनको औँठी | Its density is more than water. ~ यसको घनत्व पानीभन्दा बढी छ।`,f:`
Why does an iron ship float? ~ फलामको जहाज किन तैरिन्छ? |ship| It is hollow and pushes away much water ~ खोक्रो भएकाले धेरै पानी हटाउँछ | Iron is light ~ फलाम हलुको हुन्छ | The sea is sticky ~ समुद्र टाँसिने हुन्छ
It is easier to float in the sea than in a river because... ~ नदीभन्दा समुद्रमा तैरिन किन सजिलो हुन्छ? |person-swimming| Salt water is denser ~ नुनिलो पानीको घनत्व बढी हुन्छ | The sea is blue ~ समुद्र निलो हुन्छ | Fish help ~ माछाले सघाउँछ
Which tool measures the density of a liquid? ~ तरलको घनत्व नाप्ने साधन कुन हो? || Hydrometer ~ हाइड्रोमिटर | Thermometer ~ थर्मोमिटर | Ammeter ~ एमिटर`}),
wk('Heat and warming up ~ ताप र विशिष्ट ताप धारण क्षमता','Q = ms Δt. Water needs a lot of heat to warm up. ~ Q = ms Δt। पानी तताउन धेरै ताप चाहिन्छ।','thermometer',{m:[
 ()=>{const m=R(1,10),t=R(2,9)*10;return n([`How much heat warms ${m} kg of water by ${t} °C? (s = 4200)`,`${m} किलो पानीलाई ${t} °C तताउन कति ताप चाहिन्छ? (s = 4200)`],4200*m*t,[42000,4200],[`Q = ${m} × 4200 × ${t} = ${4200*m*t}`],'teapot',J)},
 ()=>{const m=R(1,9),s=pick([380,460,900,2000]),t=R(2,9)*10;return n([`${m} kg takes ${m*s*t} J and warms by ${t} °C. What is its specific heat capacity?`,`${m} किलो वस्तु ${m*s*t} जुलले ${t} °C तात्छ। विशिष्ट ताप धारण क्षमता कति?`],s,[100,50],[`s = ${m*s*t} ÷ (${m} × ${t}) = ${s}`],null,x=>[`${x} J/kg °C`,`${x} जुल/किलो °C`])},
 ()=>{const x=R(-3,40)*10;return n([`What is ${neg(x)} °C in kelvin?`,`${neg(x)} °C बराबर कति केल्भिन?`],x+273,[10,100],[`${neg(x)} + 273 = ${x+273}`],'thermometer',v=>`${v} K`)},
 ()=>{const x=R(1,20)*5;return n([`What is ${x} °C in °F?`,`${x} °C बराबर कति °F?`],x*9/5+32,[2,10,32],[`${x} × 9/5 + 32 = ${x*9/5+32}`],'thermometer',v=>`${v} °F`)}],f:`
Water is densest at... ~ पानीको घनत्व सबैभन्दा बढी कति तापक्रममा हुन्छ? |droplet| 4 °C | 0 °C | 100 °C
Fish live under a frozen lake because... ~ जमेको तालमुनि माछा किन बाँच्छन्? |fish| Water at the bottom stays near 4 °C ~ तल पानी करिब 4 °C मा रहन्छ | Ice is hot ~ बरफ तातो हुन्छ | Fish eat ice ~ माछाले बरफ खान्छ
When water is cooled from 4 °C to 0 °C, it... ~ पानी 4 °C बाट 0 °C मा चिसिँदा के हुन्छ? |ice| Gets bigger ~ फैलिन्छ | Gets smaller ~ खुम्चिन्छ | Stays the same size ~ उत्तिकै रहन्छ
Why is water used to cool engines? ~ इन्जिन चिस्याउन पानी किन प्रयोग हुन्छ? |automobile| It takes in much heat ~ धेरै ताप सोस्छ | It is wet ~ भिजेको हुन्छ | It is heavy ~ गह्रौँ हुन्छ
Heat flows from... ~ ताप कताबाट कता सर्छ? |fire| Hot to cold ~ तातोबाट चिसोतिर | Cold to hot ~ चिसोबाट तातोतिर | Down to up only ~ तलबाट माथि मात्र
Temperature tells us the average ___ of the particles. ~ तापक्रमले कणको औसत के बताउँछ? || Kinetic energy ~ गति शक्ति | Colour ~ रङ | Number ~ सङ्ख्या`}),
wk('Bending light ~ प्रकाशको आवर्तन','Into a denser material light bends towards the normal. ~ बाक्लो माध्यममा पस्दा प्रकाश अभिलम्बतिर मोडिन्छ।','magnifying-glass-tilted-left',{m:[
 ()=>{const k=pick([[1.5,2],[2,1.5],[1.2,2.5],[2.5,1.2]]);return n([`Light goes at 3 × 10⁸ m/s in air. In a material with refractive index ${k[0]}, it goes at how many × 10⁸ m/s?`,`हावामा प्रकाशको वेग 3 × 10⁸ मि./से. छ। आवर्तनाङ्क ${k[0]} भएको माध्यममा कति × 10⁸ मि./से.?`],k[1],[.5,.3],[`3 ÷ ${k[0]} = ${k[1]}`],'gem-stone',x=>String(+x.toFixed(1)))},
 ()=>{const d=R(2,12)*4;return n([`A pool is ${d} m deep. How deep does it look? (refractive index of water 4/3)`,`पोखरी ${d} मि. गहिरो छ। हेर्दा कति गहिरो देखिन्छ? (पानीको आवर्तनाङ्क 4/3)`],d*3/4,[1,2],[`${d} ÷ 4/3 = ${d*3/4}`],'water-wave',x=>[`${x} m`,`${x} मि.`])},
 pairs([['From air into glass','हावाबाट सिसामा',['It bends towards the normal','अभिलम्बतिर मोडिन्छ']],['From glass into air','सिसाबाट हावामा',['It bends away from the normal','अभिलम्बबाट टाढा मोडिन्छ']],['Straight along the normal','अभिलम्ब हुँदै सिधा',['It does not bend','मोडिँदैन']]],e=>`${e}: what does light do?`,k=>`${k} जाँदा प्रकाश के हुन्छ?`)],s:`
Which one is caused by refraction? ~ आवर्तनले हुने घटना कुन हो? | A pencil looks bent in water ~ पानीमा सिसाकलम बाङ्गो देखिनु, Stars twinkle ~ तारा टिलपिल गर्नु, A pool looks shallow ~ पोखरी कम गहिरो देखिनु | Light bends when its speed changes. ~ वेग फेरिँदा प्रकाश मोडिन्छ।
Which one uses total internal reflection? ~ पूर्ण आन्तरिक परावर्तन प्रयोग हुने कुन हो? | Optical fibre ~ अप्टिकल फाइबर, Sparkle of a diamond ~ हीराको चमक, Mirage on a hot road ~ तातो सडकको मृगतृष्णा, Endoscope ~ एन्डोस्कोप | Light stays inside the denser side. ~ प्रकाश बाक्लो माध्यमभित्रै फर्किन्छ।`,f:`
Total internal reflection needs light to go from... ~ पूर्ण आन्तरिक परावर्तन हुन प्रकाश कताबाट कता जानुपर्छ? || Denser to rarer ~ बाक्लोबाट पातलो माध्यममा | Rarer to denser ~ पातलोबाट बाक्लो माध्यममा | Vacuum to vacuum ~ शून्यबाट शून्यमा
At the critical angle, the angle of refraction is... ~ क्रान्तिक कोणमा आवर्तन कोण कति हुन्छ? || 90° | 45° | 0°
In which does light travel the fastest? ~ प्रकाश सबैभन्दा छिटो केमा जान्छ? || Vacuum ~ शून्य ठाउँ | Water ~ पानी | Glass ~ सिसा`}),
wk('Colours and lenses ~ वर्ण विच्छेदन र लेन्स','Convex brings light together. Concave spreads it. ~ उत्तल लेन्सले प्रकाश जम्मा गर्छ, अवतलले छर्छ।','rainbow',{m:[
 ()=>{const p=pick([1,2,4,5,10]);return n([`The focal length of a convex lens is ${100/p} cm. What is its power?`,`उत्तल लेन्सको फोकस दूरी ${100/p} सेमी छ। क्षमता कति?`],p,[1,2],[`P = 100 ÷ ${100/p} = ${p}`],'magnifying-glass-tilted-right',x=>[`+${x} D`,`+${x} डायोप्टर`])},
 ()=>{const k=R(2,6),o=R(2,9);return n([`An object ${o} cm tall makes an image ${o*k} cm tall. What is the magnification?`,`${o} सेमी अग्लो वस्तुको आकृति ${o*k} सेमी छ। म्याग्निफिकेसन कति?`],k,[1,2],[`${o*k} ÷ ${o} = ${k}`])},
 pairs([['far away','धेरै टाढा',['A tiny upside-down image at F','F मा सानो उल्टो आकृति']],['at 2F','2F मा',['Same size, upside down','उत्रै, उल्टो']],['between F and 2F','F र 2F बिचमा',['Bigger and upside down','ठुलो र उल्टो']],['between F and the lens','F र लेन्सबिचमा',['Bigger, upright, virtual','ठुलो, सुल्टो, अवास्तविक']]],e=>`Convex lens, object ${e}. What is the image like?`,k=>`उत्तल लेन्स, वस्तु ${k}। आकृति कस्तो बन्छ?`)],s:`
Which is true of a convex lens? ~ उत्तल लेन्सबारे सही कुन हो? | Thick in the middle ~ बिचमा बाक्लो, Brings light together ~ प्रकाश जम्मा गर्छ, Used as a magnifying glass ~ म्याग्निफाइङ ग्लासमा प्रयोग हुन्छ | It is a converging lens. ~ यो अभिसारी लेन्स हो।
Which is true of a concave lens? ~ अवतल लेन्सबारे सही कुन हो? | Thin in the middle ~ बिचमा पातलो, Spreads light out ~ प्रकाश छर्छ, Always makes a small upright image ~ सधैँ सानो सुल्टो आकृति बनाउँछ | It is a diverging lens. ~ यो अपसारी लेन्स हो।`,f:`
Splitting white light into seven colours is called... ~ सेतो प्रकाश सात रङमा छुट्टिनुलाई के भनिन्छ? |rainbow| Dispersion ~ वर्ण विच्छेदन | Reflection ~ परावर्तन | Absorption ~ शोषण
Which colour bends the least in a prism? ~ प्रिज्ममा सबैभन्दा कम मोडिने रङ कुन हो? |rainbow| Red ~ रातो | Violet ~ बैजनी | Green ~ हरियो
Which colour bends the most in a prism? ~ प्रिज्ममा सबैभन्दा बढी मोडिने रङ कुन हो? |rainbow| Violet ~ बैजनी | Red ~ रातो | Yellow ~ पहेँलो
What acts like tiny prisms to make a rainbow? ~ इन्द्रेणी बन्दा सानो प्रिज्म जस्तो काम केले गर्छ? |cloud-with-rain| Raindrops ~ पानीका थोपा | Dust ~ धुलो | Birds ~ चरा`}),
wk('The eye and its faults ~ आँखा र दृष्टिदोष','Short sight: concave lens. Long sight: convex lens. ~ निकटदृष्टि: अवतल। दूरदृष्टि: उत्तल लेन्स।','eye',{m:[
 pairs([['Cornea','कोर्निया',['Clear front that lets light in','प्रकाश छिर्ने पारदर्शी अगाडिको भाग']],['Iris','आइरिस',['Controls the size of the pupil','नानीको आकार घटाउँछ बढाउँछ']],['Lens','लेन्स',['Focuses light on the retina','दृष्टिपटलमा प्रकाश जम्मा गर्छ']],['Retina','दृष्टिपटल (रेटिना)',['Screen where the image forms','आकृति बन्ने पर्दा']],['Optic nerve','दृष्टि स्नायु',['Takes the message to the brain','मस्तिष्कमा सन्देश लैजान्छ']],['Ciliary muscles','सिलियरी मांसपेशी',['Change the shape of the lens','लेन्सको आकार फेर्छन्']]],e=>`What is the work of the ${e.toLowerCase()}?`,k=>`आँखाको ${k}को काम के हो?`,'eye')],s:`
Which is true of short sight (myopia)? ~ निकटदृष्टिबारे सही कुन हो? | Far things look blurred ~ टाढाको धमिलो देखिन्छ, Image forms before the retina ~ आकृति दृष्टिपटलको अगाडि बन्छ, Corrected by a concave lens ~ अवतल लेन्सले सच्याइन्छ | The eyeball is often too long. ~ आँखाको डल्लो प्रायः लामो हुन्छ।
Which is true of long sight (hypermetropia)? ~ दूरदृष्टिबारे सही कुन हो? | Near things look blurred ~ नजिकको धमिलो देखिन्छ, Image would form behind the retina ~ आकृति दृष्टिपटलको पछाडि बन्छ, Corrected by a convex lens ~ उत्तल लेन्सले सच्याइन्छ | The eyeball is often too short. ~ आँखाको डल्लो प्रायः छोटो हुन्छ।`,f:`
The nearest point a healthy eye sees clearly is about... ~ स्वस्थ आँखाले स्पष्ट देख्ने सबैभन्दा नजिकको दूरी करिब कति हो? |eye| 25 cm ~ 25 सेमी | 25 m ~ 25 मि. | 2 mm ~ 2 मिमी
The far point of a healthy eye is... ~ स्वस्थ आँखाको दूर बिन्दु कहाँ हुन्छ? |milky-way| Infinity ~ अनन्त | 1 metre ~ 1 मिटर | 25 cm ~ 25 सेमी
In bright light the pupil becomes... ~ चर्को उज्यालोमा आँखाको नानी के हुन्छ? |sun| Smaller ~ सानो | Bigger ~ ठुलो | Square ~ चारकुने
A cloudy lens in old age is called... ~ बुढेसकालमा लेन्स धमिलो हुनुलाई के भनिन्छ? |older-person| Cataract ~ मोतीबिन्दु | Night blindness ~ रतन्धो | Colour blindness ~ रङ अन्धोपन
Lack of which vitamin causes night blindness? ~ कुन भिटामिनको कमीले रतन्धो हुन्छ? |carrot| Vitamin A ~ भिटामिन A | Vitamin C ~ भिटामिन C | Vitamin K ~ भिटामिन K
Seen after death, eyes can be given so others see. What part is moved to them? ~ मृत्युपछि आँखा दान गर्दा प्रायः कुन भाग प्रत्यारोपण हुन्छ? |eyes| Cornea ~ कोर्निया | Eyelid ~ ढकनी | Eyebrow ~ आँखीभौँ`}),
wk('Current makes a magnet ~ विद्युत् धाराको चुम्बकीय असर','More turns, more current, iron inside: a stronger magnet. ~ धेरै फन्को, धेरै धारा, भित्र फलाम: बलियो चुम्बक।','magnet',{m:[
 pairs([['Electric motor','विद्युत् मोटर',['Electrical to mechanical','विद्युत् शक्तिलाई यान्त्रिकमा']],['Generator','जेनेरेटर',['Mechanical to electrical','यान्त्रिक शक्तिलाई विद्युत्मा']],['Electric bell','विद्युत् घण्टी',['Electrical to sound','विद्युत् शक्तिलाई ध्वनिमा']],['Light bulb','चिम',['Electrical to light','विद्युत् शक्तिलाई प्रकाशमा']],['Heater','हिटर',['Electrical to heat','विद्युत् शक्तिलाई तापमा']]],e=>`${e}: which energy change?`,k=>`${k}ले कुन शक्ति बदल्छ?`)],s:`
Which one makes an electromagnet stronger? ~ विद्युत् चुम्बकलाई बलियो बनाउने कुन हो? | More turns of wire ~ तारका धेरै फन्का, More current ~ धेरै धारा, A soft iron core ~ नरम फलामको कोर | The magnetic field grows. ~ चुम्बकीय क्षेत्र बढ्छ।
Which one uses an electric motor? ~ विद्युत् मोटर प्रयोग हुने कुन हो? | Fan ~ पङ्खा, Mixer ~ मिक्सर, Washing machine ~ लुगा धुने मेसिन | It needs something to spin. ~ यसमा घुम्ने भाग चाहिन्छ।`,f:`
Who first saw a compass needle move near a current? ~ धारा नजिक कम्पासको सुई हल्लिएको पहिले कसले देखे? |compass| Oersted ~ ओर्स्टेड | Darwin ~ डार्विन | Mendel ~ मेन्डल
The magnetic lines around a straight wire are... ~ सिधा तार वरिपरि चुम्बकीय रेखा कस्ता हुन्छन्? || Circles ~ वृत्ताकार | Squares ~ वर्गाकार | Straight lines ~ सिधा रेखा
Right-hand grip rule: the thumb shows the... ~ दायाँ हातको मुठी नियममा बुढी औँलाले के देखाउँछ? |thumbs-up| Direction of current ~ धाराको दिशा | Colour of the wire ~ तारको रङ | Weight ~ तौल
A long coil of wire that acts like a bar magnet is a... ~ छड चुम्बक जस्तो काम गर्ने तारको लामो कुण्डली के हो? |magnet| Solenoid ~ सोलेनोइड | Fuse ~ फ्युज | Switch ~ स्विच
Why is soft iron, not steel, used in an electric bell? ~ विद्युत् घण्टीमा स्टिल होइन, नरम फलाम किन राखिन्छ? |bell| It loses magnetism at once ~ तुरुन्तै चुम्बकत्व हराउँछ | It is prettier ~ राम्रो देखिन्छ | It is a liquid ~ तरल हुन्छ
How can a motor be made to spin the other way? ~ मोटरलाई उल्टो दिशामा कसरी घुमाउने? || Reverse the current ~ धाराको दिशा उल्टाएर | Paint it ~ रङ लगाएर | Use a longer wire ~ लामो तार राखेर
What does a commutator in a DC motor do? ~ डिसी मोटरमा कम्युटेटरले के गर्छ? || Turns the current around each half turn ~ हरेक आधा फन्कोमा धारा उल्टाउँछ | Cools the motor ~ मोटर चिस्याउँछ | Makes light ~ प्रकाश दिन्छ`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Making electricity and transformers ~ विद्युत् चुम्बकीय प्रेरण र ट्रान्सफर्मर','Vs/Vp = Ns/Np. More turns, more volts. ~ Vs/Vp = Ns/Np। धेरै फन्को, धेरै भोल्टेज।','high-voltage',{m:[
 ()=>{const k=R(2,10),np=R(2,20)*10,vp=R(2,22)*10;return n([`A transformer has ${np} turns in and ${np*k} turns out. The input is ${vp} V. What is the output?`,`ट्रान्सफर्मरको प्राथमिकमा ${np}, द्वितीयकमा ${np*k} फन्का छन्। इनपुट ${vp} भोल्ट। आउटपुट कति?`],vp*k,[vp,10],[`${vp} × ${np*k}/${np} = ${vp*k}`],'high-voltage',V)},
 ()=>{const k=pick([5,10,20]),ns=R(2,20)*10;return n([`220 V is changed to ${220/k} V. There are ${ns*k} turns in. How many turns out?`,`220 भोल्टलाई ${220/k} भोल्ट बनाइन्छ। प्राथमिकमा ${ns*k} फन्का छन्। द्वितीयकमा कति?`],ns,[10,5],[`${ns*k} × ${220/k}/220 = ${ns}`],null,x=>[`${x} turns`,`${x} फन्का`])},
 ()=>{const a=R(2,40)*10,b=a*R(2,6);return R(0,1)?c([`${a} turns in, ${b} turns out. What kind of transformer?`,`प्राथमिक ${a} फन्का, द्वितीयक ${b} फन्का। कस्तो ट्रान्सफर्मर?`],['Step-up','स्टेप अप'],[['Step-down','स्टेप डाउन'],['No change','उस्तै रहने']],[`${b} > ${a}`]):c([`${b} turns in, ${a} turns out. What kind of transformer?`,`प्राथमिक ${b} फन्का, द्वितीयक ${a} फन्का। कस्तो ट्रान्सफर्मर?`],['Step-down','स्टेप डाउन'],[['Step-up','स्टेप अप'],['No change','उस्तै रहने']],[`${a} < ${b}`])}],f:`
Who found electromagnetic induction in 1831? ~ सन् 1831 मा विद्युत् चुम्बकीय प्रेरण कसले पत्ता लगाए? |magnet| Michael Faraday ~ माइकल फराडे | Isaac Newton ~ आइज्याक न्युटन | Blaise Pascal ~ ब्लेज पास्कल
How do you get current from a coil and a magnet? ~ कुण्डली र चुम्बकबाट धारा कसरी निकालिन्छ? |magnet| Move one of them ~ कुनै एउटा हल्लाएर | Keep both still ~ दुवै स्थिर राखेर | Heat them ~ तताएर
Which one gives a bigger induced voltage? ~ प्रेरित भोल्टेज बढाउने कुन हो? || Moving the magnet faster ~ चुम्बक छिटो चलाउनु | Fewer turns ~ कम फन्का | A weaker magnet ~ कमजोर चुम्बक
A transformer works only with... ~ ट्रान्सफर्मर कुन धारामा मात्र काम गर्छ? |electric-plug| AC ~ एसी | DC ~ डिसी | No current ~ धारा नहुँदा
Why is power sent over long lines at high voltage? ~ लामो दूरीमा विद्युत् उच्च भोल्टेजमा किन पठाइन्छ? |high-voltage| Less energy is lost ~ कम शक्ति खेर जान्छ | It looks better ~ राम्रो देखिन्छ | It is safer to touch ~ छुन सुरक्षित हुन्छ
The core of a transformer is made of thin sheets to... ~ ट्रान्सफर्मरको कोर पातलो पाताले किन बनाइन्छ? || Lose less energy as heat ~ ताप भई शक्ति कम खेर जान | Save paint ~ रङ जोगाउन | Make a sound ~ आवाज निकाल्न`}),
wk('Where the universe came from ~ ब्रह्माण्डको उत्पत्ति र भविष्य','It began about 13.8 billion years ago and still grows. ~ करिब 13.8 अर्ब वर्षअघि सुरु भयो, अझै फैलिँदै छ।','milky-way',{m:[
 pairs([['Big Bang','बिग ब्याङ',['Everything began from one hot tiny point','सबै एउटा तातो सानो बिन्दुबाट सुरु भयो']],['Big Crunch','बिग क्रन्च',['The universe may fall back together','ब्रह्माण्ड फेरि खुम्चिन सक्छ']],['Big Freeze','बिग फ्रिज',['It grows for ever and gets cold','सधैँ फैलिई चिसो हुँदै जान्छ']],['Big Rip','बिग रिप',['It grows so fast that all is torn apart','छिटो फैलिई सबै च्यातिन्छ']]],e=>`What does the ${e} idea say?`,k=>`${k} सिद्धान्तले के भन्छ?`,'milky-way')],f:`
About how old is the universe? ~ ब्रह्माण्ड करिब कति पुरानो छ? |milky-way| 13.8 billion years ~ 13.8 अर्ब वर्ष | 2,000 years ~ 2,000 वर्ष | 1 million years ~ 10 लाख वर्ष
Light from far galaxies is shifted to red. This shows they are... ~ टाढाका आकाशगङ्गाको प्रकाश रातोतिर सर्छ। यसले के देखाउँछ? |shooting-star| Moving away ~ टाढिँदै छन् | Coming closer ~ नजिकिँदै छन् | Standing still ~ स्थिर छन्
Who showed that far galaxies are moving away faster? ~ टाढाका आकाशगङ्गा झन् छिटो टाढिन्छन् भनेर कसले देखाए? |telescope| Edwin Hubble ~ एडविन हबल | Charles Darwin ~ चार्ल्स डार्विन | Gregor Mendel ~ ग्रेगर मेन्डल
Our galaxy is called... ~ हाम्रो आकाशगङ्गाको नाम के हो? |milky-way| Milky Way ~ मिल्की वे | Andromeda ~ एन्ड्रोमेडा | Orion ~ ओरायन
A light year measures... ~ प्रकाश वर्षले के नाप्छ? |straight-ruler| Distance ~ दूरी | Time ~ समय | Weight ~ तौल
What pulled dust and gas together to make stars? ~ धुलो र ग्यासलाई तान्दै तारा केले बनायो? |star| Gravitation ~ गुरुत्वाकर्षण | Wind ~ हावा | Rain ~ वर्षा
Which gas was made first and is still the most common? ~ सबैभन्दा पहिले बनेको र अझै सबैभन्दा धेरै भएको तत्त्व कुन हो? || Hydrogen ~ हाइड्रोजन | Iron ~ फलाम | Oxygen ~ अक्सिजन
Dark matter is called dark because it... ~ डार्क म्याटरलाई डार्क किन भनिन्छ? |new-moon| Gives out no light ~ प्रकाश निकाल्दैन | Is painted black ~ कालो रङ लगाइएको छ | Is only seen at night ~ राति मात्र देखिन्छ
Big Crunch could happen if there is enough... ~ बिग क्रन्च हुन के पर्याप्त चाहिन्छ? || Matter to pull it back ~ फर्काएर तान्ने पदार्थ | Water ~ पानी | Sound ~ ध्वनि`}),
wk('Signals, bits and online manners ~ सङ्केत, बिट र नेटिजनसिप','8 bits = 1 byte. 1024 bytes = 1 KB. ~ 8 बिट = 1 बाइट। 1024 बाइट = 1 KB।','satellite-antenna',{m:[
 ()=>{const k=R(2,60);return n([`How many bits are in ${k} bytes?`,`${k} बाइटमा कति बिट हुन्छ?`],8*k,[8,k],[`${k} × 8 = ${8*k}`],'laptop',x=>[`${x} bits`,`${x} बिट`])},
 ()=>{const k=R(2,20);return n([`How many MB are in ${k} GB?`,`${k} GB मा कति MB हुन्छ?`],1024*k,[24*k,1024],[`${k} × 1024 = ${1024*k}`],'floppy-disk',x=>`${x} MB`)},
 ()=>{const s=R(2,20),t=R(2,30);return n([`A file of ${s*t} MB comes in at ${s} MB each second. How long does it take?`,`${s*t} MB को फाइल प्रति सेकेन्ड ${s} MB ले आउँछ। कति समय लाग्छ?`],t,[1,5],[`${s*t} ÷ ${s} = ${t}`],'down-arrow',x=>[`${x} s`,`${x} सेकेन्ड`])}],s:`
Which one is analog? ~ एनालग कुन हो? | A clock with moving hands ~ सुई भएको घडी, A mercury thermometer ~ पाराको थर्मोमिटर, The human voice ~ मान्छेको आवाज | It changes smoothly. ~ यो लगातार फेरिन्छ।
Which one is digital? ~ डिजिटल कुन हो? | A computer file ~ कम्प्युटर फाइल, An SMS ~ एसएमएस, Data on a memory card ~ मेमोरी कार्डको डाटा | It is made of 0s and 1s. ~ यो 0 र 1 ले बनेको हुन्छ।`,f:`
The device that turns digital signals into analog and back is a... ~ डिजिटल र एनालग सङ्केत एकअर्कामा बदल्ने साधन कुन हो? || Modem ~ मोडेम | Mouse ~ माउस | Printer ~ प्रिन्टर
Your online reputation comes from... ~ अनलाइन प्रतिष्ठा केबाट बन्छ? |mobile-phone| What you post and share ~ तिमीले राखेका र बाँडेका कुरा | Your shoe size ~ जुत्ताको नाप | The weather ~ मौसम
A good netizen... ~ असल नेटिजनले के गर्छ? |handshake| Is kind and checks facts ~ शिष्ट हुन्छ र तथ्य जाँच्छ | Spreads rumours ~ हल्ला फैलाउँछ | Copies others’ work ~ अरूको काम चोर्छ
A good slide should have... ~ राम्रो स्लाइड कस्तो हुन्छ? |bar-chart| Few words and a clear picture ~ थोरै शब्द र स्पष्ट चित्र | Tiny text all over ~ जताततै स-साना अक्षर | Ten moving pictures ~ दश ओटा चलिरहने चित्र`}),
wk('The periodic table ~ पर्यायिक तालिका','Groups go down, periods go across. ~ समूह ठाडो, पिरियड तेर्सो हुन्छ।','atom-symbol',{m:[
 ()=>{const e=pick(EL.filter(x=>x[3]!==2)),s=shells(e[3]);return n([`${e[1]} has shells ${s.join(', ')}. Which period is it in?`,`${e[2]}को इलेक्ट्रोन विन्यास ${s.join(', ')} छ। कुन पिरियडमा पर्छ?`],s.length,[1,2],[[`It has ${s.length} shell${s.length>1?'s':''}.`,`यसका ${s.length} ओटा सेल छन्।`]],'atom-symbol')},
 ()=>{const e=pick(EL.filter(x=>x[3]!==2)),s=shells(e[3]);return n([`How many valence electrons does ${e[1].toLowerCase()} (${e[3]}) have?`,`${e[2]} (${e[3]}) मा कति भ्यालेन्स इलेक्ट्रोन हुन्छन्?`],s.at(-1),[1,2],[`${s.join(', ')}`],'atom-symbol')},
 pairs([['Group 1','समूह 1',['Alkali metals','क्षारीय धातु']],['Group 2','समूह 2',['Alkaline earth metals','क्षारीय पार्थिव धातु']],['Group 17','समूह 17',['Halogens','ह्यालोजन']],['Group 18','समूह 18',['Noble gases','निष्क्रिय ग्यास']],['Groups 3 to 12','समूह 3 देखि 12',['Transition metals','सङ्क्रमण धातु']]],e=>`What is the family name: ${e}?`,k=>`${k} का तत्त्वलाई के भनिन्छ?`)],f:`
Mendeleev put elements in order of... ~ मेन्डेलिभले तत्त्वलाई केको क्रममा राखे? || Atomic weight ~ आणविक भार | Atomic number ~ आणविक सङ्ख्या | Colour ~ रङ
The modern table is in order of... ~ आधुनिक तालिका केको क्रममा छ? || Atomic number ~ आणविक सङ्ख्या | Atomic weight ~ आणविक भार | Name ~ नाम
Who gave the modern periodic law? ~ आधुनिक पर्यायिक नियम कसले दिए? || Henry Moseley ~ हेनरी मोस्ले | Isaac Newton ~ आइज्याक न्युटन | Marie Curie ~ मेरी क्युरी
How many periods does the modern table have? ~ आधुनिक तालिकामा कति पिरियड छन्? || 7 | 18 | 9
How many groups does the modern table have? ~ आधुनिक तालिकामा कति समूह छन्? || 18 | 7 | 8
Going down group 1, metals become... ~ समूह 1 मा तल जाँदा धातु कस्ता हुन्छन्? || More reactive ~ झन् सक्रिय | Less reactive ~ कम सक्रिय | Gases ~ ग्यास
Going down group 17, the elements become... ~ समूह 17 मा तल जाँदा तत्त्व कस्ता हुन्छन्? || Less reactive ~ कम सक्रिय | More reactive ~ झन् सक्रिय | Metals at once ~ तुरुन्तै धातु
Across a period, the size of atoms... ~ पिरियडमा बायाँबाट दायाँ जाँदा परमाणुको आकार के हुन्छ? || Gets smaller ~ घट्छ | Gets bigger ~ बढ्छ | Doubles ~ दोब्बर हुन्छ`}),
wk('Shells and sub-shells ~ सेल र सबसेल','Fill 1s, 2s, 2p, 3s, 3p, 4s in this order. ~ 1s, 2s, 2p, 3s, 3p, 4s यही क्रममा भर।','atom-symbol',{m:[
 ()=>{const e=pick(EL.slice(2)),z=e[3];return c([`What is the sub-shell arrangement of ${e[1].toLowerCase()} (${z})?`,`${e[2]} (${z}) को सबसेल विन्यास कुन हो?`],sub(z),[sub(z-1),z<20?sub(z+1):sub(z-2)],[[`The small numbers add to ${z}.`,`साना अङ्क जोड्दा ${z} हुन्छ।`]],'atom-symbol')},
 ()=>{const e=pick(EL.slice(2));return c([`${sub(e[3])} is which element?`,`${sub(e[3])} कुन तत्त्व हो?`],[e[1],e[2]],shuf(EL.filter(x=>x!==e)).slice(0,2).map(x=>[x[1],x[2]]),[[`The electrons add to ${e[3]}.`,`इलेक्ट्रोन जम्मा ${e[3]} छन्।`]])},
 pairs([['s','s',['2','2']],['p','p',['6','6']],['d','d',['10','10']],['f','f',['14','14']]],e=>`How many electrons can the ${e} sub-shell hold?`,k=>`${k} सबसेलमा बढीमा कति इलेक्ट्रोन अटाउँछ?`),
 ()=>{const k=R(1,4);return n([`Use 2n². How many electrons can shell n = ${k} hold?`,`2n² अनुसार n = ${k} सेलमा बढीमा कति इलेक्ट्रोन अटाउँछ?`],2*k*k,[2,4],[`2 × ${k}² = ${2*k*k}`])}],f:`
Which sub-shell is filled just after 3p? ~ 3p पछि कुन सबसेल भरिन्छ? || 4s | 3d | 4p
Which sub-shell is filled just after 2s? ~ 2s पछि कुन सबसेल भरिन्छ? || 2p | 3s | 1s
Sodium loses one electron and becomes... ~ सोडियमले एक इलेक्ट्रोन गुमाउँदा के बन्छ? || Na⁺ | Na⁻ | Na²⁺
Chlorine gains one electron and becomes... ~ क्लोरिनले एक इलेक्ट्रोन लिँदा के बन्छ? || Cl⁻ | Cl⁺ | Cl²⁻
Elements whose last electron goes into s are in the... ~ अन्तिम इलेक्ट्रोन s मा जाने तत्त्व कुन ब्लकमा पर्छन्? || s-block ~ s ब्लक | p-block ~ p ब्लक | f-block ~ f ब्लक`}),
wk('Chemical reactions ~ रासायनिक प्रतिक्रिया','Count atoms on both sides. They must match. ~ दुवैतिर परमाणु गन। बराबर हुनुपर्छ।','test-tube',{s:`
Which one is a combination reaction? ~ संयोजन प्रतिक्रिया कुन हो? | 2Mg + O₂ → 2MgO, N₂ + 3H₂ → 2NH₃, CaO + H₂O → Ca(OH)₂ | Two things make one. ~ दुई मिलेर एक बन्छ।
Which one is a decomposition reaction? ~ विच्छेदन प्रतिक्रिया कुन हो? | CaCO₃ → CaO + CO₂, 2H₂O₂ → 2H₂O + O₂, 2KClO₃ → 2KCl + 3O₂ | One thing splits up. ~ एक फुटेर धेरै बन्छ।
Which one is a displacement reaction? ~ विस्थापन प्रतिक्रिया कुन हो? | Zn + 2HCl → ZnCl₂ + H₂, Fe + CuSO₄ → FeSO₄ + Cu, 2Na + 2H₂O → 2NaOH + H₂ | One element takes the place of another. ~ एक तत्त्वले अर्कोको ठाउँ लिन्छ।
Which one is an acid and base reaction? ~ अम्ल र क्षारको प्रतिक्रिया कुन हो? | HCl + NaOH → NaCl + H₂O, HNO₃ + KOH → KNO₃ + H₂O | They make salt and water. ~ लवण र पानी बन्छ।
Which one makes a reaction faster? ~ प्रतिक्रियालाई छिटो बनाउने कुन हो? | More heat ~ बढी ताप, Powder and not lumps ~ डल्लो होइन धुलो, Stronger acid ~ बढी गाढा अम्ल, A catalyst ~ उत्प्रेरक | Particles hit each other more often. ~ कण बढी ठोक्किन्छन्।`,m:[
 ()=>{const [a,b,k]=pick([['_H₂ + O₂ → 2H₂O','2H₂ + O₂ → 2H₂O',2],['N₂ + _H₂ → 2NH₃','N₂ + 3H₂ → 2NH₃',3],['_Al + 3O₂ → 2Al₂O₃','4Al + 3O₂ → 2Al₂O₃',4],['CH₄ + _O₂ → CO₂ + 2H₂O','CH₄ + 2O₂ → CO₂ + 2H₂O',2],['2KClO₃ → 2KCl + _O₂','2KClO₃ → 2KCl + 3O₂',3],['Zn + _HCl → ZnCl₂ + H₂','Zn + 2HCl → ZnCl₂ + H₂',2]]);return n([`Which number balances it? ${a}`,`सन्तुलन गर्न खाली ठाउँमा कति? ${a}`],k,[1,2],[b])}],f:`
A reaction that gives out heat is... ~ ताप निकाल्ने प्रतिक्रियालाई के भनिन्छ? |fire| Exothermic ~ तापोत्सर्जक | Endothermic ~ तापशोषक | Frozen ~ जमेको
A reaction that takes in heat is... ~ ताप सोस्ने प्रतिक्रियालाई के भनिन्छ? |ice| Endothermic ~ तापशोषक | Exothermic ~ तापोत्सर्जक | Electric ~ विद्युतीय
What does a catalyst do at the end of a reaction? ~ प्रतिक्रियाको अन्त्यमा उत्प्रेरक के हुन्छ? || Stays unchanged ~ उस्तै रहन्छ | Is used up ~ सकिन्छ | Turns to gold ~ सुन बन्छ
Which gas turns lime water milky? ~ चुनपानीलाई दुध जस्तो बनाउने ग्यास कुन हो? || Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Hydrogen ~ हाइड्रोजन`}),
wk('Carbon dioxide, ammonia and acid rain ~ कार्बन डाइअक्साइड, अमोनिया र अम्ल वर्षा','CO₂ is a weak acid gas. NH₃ is a basic gas with a sharp smell. ~ CO₂ कमजोर अम्लीय, NH₃ तिखो गन्धको क्षारीय ग्यास।','fire-extinguisher',{s:`
Which is true of carbon dioxide? ~ कार्बन डाइअक्साइडबारे सही कुन हो? | Used in fire extinguishers ~ आगो निभाउने साधनमा प्रयोग हुन्छ, Makes soda water fizz ~ सोडा पानीमा फिँज निकाल्छ, Heavier than air ~ हावाभन्दा गह्रौँ छ, Plants use it for food ~ बिरुवाले खाना बनाउन लिन्छ | Its formula is CO₂. ~ यसको सूत्र CO₂ हो।
Which is true of ammonia? ~ अमोनियाबारे सही कुन हो? | Used in some cleaning liquids ~ सफा गर्ने केही झोलमा हुन्छ, Turns red litmus blue ~ रातो लिट्मस निलो बनाउँछ, Lighter than air ~ हावाभन्दा हलुको छ, Has a sharp smell ~ तिखो गन्ध हुन्छ | Its formula is NH₃. ~ यसको सूत्र NH₃ हो।
Which one is a greenhouse gas? ~ हरितगृह ग्यास कुन हो? | Methane ~ मिथेन, Water vapour ~ जलवाष्प, Nitrous oxide ~ नाइट्रस अक्साइड | It holds heat near the Earth. ~ यसले पृथ्वी नजिक ताप रोक्छ।
Which gas causes acid rain? ~ अम्ल वर्षा गराउने ग्यास कुन हो? | Sulphur dioxide ~ सल्फर डाइअक्साइड, Nitrogen dioxide ~ नाइट्रोजन डाइअक्साइड | It mixes with rain to make acid. ~ यो पानीमा मिसिई अम्ल बन्छ।`,f:`
Which two things make carbon dioxide in the lab? ~ प्रयोगशालामा कार्बन डाइअक्साइड केबाट बनाइन्छ? |test-tube| Marble and dilute hydrochloric acid ~ मार्बल र फिक्का हाइड्रोक्लोरिक अम्ल | Salt and sugar ~ नुन र चिनी | Iron and water ~ फलाम र पानी
The lab test for ammonia uses... ~ अमोनिया चिन्न के प्रयोग हुन्छ? || Moist red litmus paper ~ भिजेको रातो लिट्मस कागज | Lime water ~ चुनपानी | A burning match ~ बलेको सलाई
Making ammonia from nitrogen and hydrogen is called the... ~ नाइट्रोजन र हाइड्रोजनबाट अमोनिया बनाउने विधि कुन हो? |factory| Haber process ~ हेबर विधि | Solvay test ~ साल्भे परीक्षण | Bohr model ~ बोर मोडेल
Why is ammonia not collected over water? ~ अमोनिया पानीमाथि किन जम्मा गरिँदैन? |droplet| It dissolves very easily ~ पानीमा सजिलै घुल्छ | It burns water ~ पानी जलाउँछ | It is too heavy ~ धेरै गह्रौँ हुन्छ
Solid carbon dioxide is called... ~ ठोस कार्बन डाइअक्साइडलाई के भनिन्छ? |ice| Dry ice ~ सुक्खा बरफ | Rock salt ~ ढिके नुन | Chalk ~ चक
Acid rain harms marble statues because... ~ अम्ल वर्षाले मार्बलको मूर्तिलाई किन बिगार्छ? |classical-building| Acid reacts with marble ~ अम्लले मार्बलसँग प्रतिक्रिया गर्छ | Rain is cold ~ पानी चिसो हुन्छ | Marble is soft wax ~ मार्बल नरम मैन हो`}),
wk('Metals from rocks ~ खनिजबाट धातु','Crush, clean, heat, then take out the oxygen. ~ पिस, सफा गर, तताऊ, अनि अक्सिजन हटाऊ।','rock',{m:[
 pairs([['Iron','फलाम',['Haematite','हेमाटाइट']],['Copper','तामा',['Copper pyrite (chalcopyrite)','कपर पाइराइट (च्याल्कोपाइराइट)']],['Aluminium','आलुमिनियम',['Bauxite','बक्साइट']],['Mercury','पारो',['Cinnabar','सिनाबार']],['Silver','चाँदी',['Argentite','अर्जेन्टाइट']],['Zinc','जस्ता',['Zinc blende','जिङ्क ब्लेन्ड']]],e=>`Which ore gives ${e.toLowerCase()}?`,k=>`${k} कुन धाउबाट निकालिन्छ?`,'rock'),
 pairs([['Calcination','क्याल्सिनेसन',['Heating ore with little or no air','हावा नदिई धाउ तताउनु']],['Roasting','रोस्टिङ',['Heating ore in plenty of air','प्रशस्त हावामा धाउ तताउनु']],['Smelting','स्मेल्टिङ',['Melting ore with coke to free the metal','कोकसँग पगालेर धातु छुट्याउनु']],['Electrorefining','विद्युत् शोधन',['Cleaning metal with electricity','विद्युत्ले धातु शुद्ध पार्नु']]],e=>`What is ${e.toLowerCase()}?`,k=>`${k} के हो?`)],s:`
Ore is cleaned by a magnet. Which ore fits? ~ चुम्बकले छुट्याउन मिल्ने धाउ कुन हो? | Magnetite ~ म्याग्नेटाइट, Iron ore with sand ~ बालुवा मिसिएको फलामको धाउ | Iron is pulled by a magnet. ~ फलामलाई चुम्बकले तान्छ।
Which metal is found free in nature? ~ प्रकृतिमा स्वतन्त्र पाइने धातु कुन हो? | Gold ~ सुन, Platinum ~ प्लाटिनम | It hardly reacts. ~ यसले सजिलै प्रतिक्रिया गर्दैन।`,f:`
All ores are minerals. Are all minerals ores? ~ सबै धाउ खनिज हुन्। के सबै खनिज धाउ हुन्? |rock| No ~ होइनन् | Yes ~ हुन् | Only salt ~ नुन मात्र
Unwanted sand and clay in an ore is called... ~ धाउमा मिसिएको नचाहिने बालुवा माटोलाई के भनिन्छ? || Gangue ~ ग्याङ्ग | Alloy ~ मिश्र धातु | Flux ~ फ्लक्स
Froth floatation is used for ores of... ~ फ्रथ फ्लोटेसन विधि कुन धाउमा प्रयोग हुन्छ? |bubbles| Sulphides ~ सल्फाइड | Oxides only ~ अक्साइड मात्र | Gold rings ~ सुनको औँठी
Brass is an alloy of... ~ पित्तल केको मिश्र धातु हो? |bell| Copper and zinc ~ तामा र जस्ता | Iron and gold ~ फलाम र सुन | Tin and lead ~ टिन र सिसा
Steel is mostly iron with a little... ~ स्टिलमा फलामसँग थोरै के मिसिन्छ? |wrench| Carbon ~ कार्बन | Water ~ पानी | Chlorine ~ क्लोरिन
Rusting of iron needs water and... ~ फलाममा खिया लाग्न पानी र के चाहिन्छ? |chains| Oxygen ~ अक्सिजन | Sunlight ~ घाम | Sugar ~ चिनी`}),
wk('Hydrocarbons and alcohol ~ हाइड्रोकार्बन र अल्कोहल','Alkane CₙH₂ₙ₊₂, alkene CₙH₂ₙ, alkyne CₙH₂ₙ₋₂. ~ अल्केन CₙH₂ₙ₊₂, अल्किन CₙH₂ₙ, अल्काइन CₙH₂ₙ₋₂।','fuel-pump',{m:[
 ()=>{const k=R(3,9),t=pick([['alkane','अल्केन',2],['alkene','अल्किन',0],['alkyne','अल्काइन',-2]]);const d='₀₁₂₃₄₅₆₇₈₉',S=x=>String(x).split('').map(y=>d[y]).join(''),f=e=>`C${S(k)}H${S(2*k+e)}`;return c([`Which is the ${t[0]} with ${k} carbon atoms?`,`${k} कार्बन भएको ${t[1]} कुन हो?`],f(t[2]),[2,0,-2].filter(x=>x!==t[2]).map(f),[`H = 2 × ${k}${t[2]?sg(t[2]):''} = ${2*k+t[2]}`])},
 pairs([['1','1',['meth-','मिथ']],['2','2',['eth-','इथ']],['3','3',['prop-','प्रोप']],['4','4',['but-','ब्युट']],['5','5',['pent-','पेन्ट']]],e=>`Which name part means ${e} carbon atom${e==='1'?'':'s'}?`,k=>`${k} कार्बन जनाउने नामको अंश कुन हो?`),
 pairs([['Methane','मिथेन',['CH₄','CH₄']],['Ethane','इथेन',['C₂H₆','C₂H₆']],['Ethene','इथिन',['C₂H₄','C₂H₄']],['Ethyne','इथाइन',['C₂H₂','C₂H₂']],['Methanol','मिथानोल',['CH₃OH','CH₃OH']],['Ethanol','इथानोल',['C₂H₅OH','C₂H₅OH']]],e=>`What is the formula of ${e.toLowerCase()}?`,k=>`${k}को सूत्र कुन हो?`)],f:`
Which one has only single bonds? ~ एकल बन्धन मात्र हुने कुन हो? || Alkane ~ अल्केन | Alkene ~ अल्किन | Alkyne ~ अल्काइन
Biogas from cow dung is mostly... ~ गोबर ग्यासमा मुख्य के हुन्छ? |cow| Methane ~ मिथेन | Ethanol ~ इथानोल | Oxygen ~ अक्सिजन
LPG in cooking cylinders is mostly... ~ खाना पकाउने एलपी ग्यासमा मुख्य के हुन्छ? |cooking| Propane and butane ~ प्रोपेन र ब्युटेन | Carbon dioxide ~ कार्बन डाइअक्साइड | Neon ~ नियोन
Which gas helps fruit to ripen? ~ फल पाक्न सघाउने ग्यास कुन हो? |banana| Ethene ~ इथिन | Nitrogen ~ नाइट्रोजन | Helium ~ हिलियम
Which one is used in hand sanitiser? ~ हात सफा गर्ने सेनिटाइजरमा के प्रयोग हुन्छ? |lotion-bottle| Ethanol ~ इथानोल | Petrol ~ पेट्रोल | Methane ~ मिथेन
Which alcohol is a strong poison even in small amounts? ~ थोरै मात्रामा पनि कडा विष हुने अल्कोहल कुन हो? |warning| Methanol ~ मिथानोल | Glycerol ~ ग्लिसेरोल | Water ~ पानी
Glycerol is often used in... ~ ग्लिसेरोल प्रायः केमा प्रयोग हुन्छ? |soap| Creams and soaps ~ क्रिम र साबुन | Bricks ~ इँटा | Batteries ~ ब्याट्री`}),
wk('Chemicals in daily life ~ दैनिक जीवनका रसायन','Use the right amount, read the label, wash your hands. ~ ठिक मात्रा, लेबल पढ, हात धोऊ।','soap',{s:`
Which one is a natural food preservative? ~ प्राकृतिक खाद्य संरक्षक कुन हो? | Salt ~ नुन, Sugar ~ चिनी, Honey ~ मह | People have used it for ages. ~ मान्छेले धेरै पहिलेदेखि प्रयोग गर्दै आएका छन्।
Which one is a chemical food preservative? ~ रासायनिक खाद्य संरक्षक कुन हो? | Sodium benzoate ~ सोडियम बेन्जोएट, Sorbic acid ~ सोर्बिक अम्ल, Sulphur dioxide ~ सल्फर डाइअक्साइड | Small amounts stop germs. ~ थोरै मात्राले कीटाणु रोक्छ।
Which one is a cleaning substance? ~ सफा गर्ने पदार्थ कुन हो? | Soap ~ साबुन, Detergent ~ डिटर्जेन्ट, Bleaching powder ~ ब्लिचिङ पाउडर, Washing soda ~ लुगा धुने सोडा | It lifts dirt away. ~ यसले मैला हटाउँछ।
Which one is a pesticide? ~ विषादी कुन हो? | Insecticide ~ कीटनाशक, Fungicide ~ ढुसीनाशक, Weedkiller ~ झारनाशक | It kills pests or weeds. ~ यसले किरा वा झार मार्छ।`,f:`
Soap is made from fat or oil and... ~ साबुन चिल्लो पदार्थ र केबाट बन्छ? |soap| Sodium hydroxide ~ सोडियम हाइड्रोक्साइड | Table salt only ~ नुन मात्र | Vinegar ~ सिर्का
Soap does not foam well in... ~ साबुनले कस्तो पानीमा राम्रो फिँज दिँदैन? |bubbles| Hard water ~ कडा पानी | Rain water ~ वर्षाको पानी | Soft water ~ नरम पानी
What works well even in hard water? ~ कडा पानीमा पनि राम्रो काम गर्ने कुन हो? |shower| Detergent ~ डिटर्जेन्ट | Soap ~ साबुन | Sand ~ बालुवा
What should a farmer wear when spraying pesticide? ~ विषादी छर्दा किसानले के लगाउनुपर्छ? |farmer| Mask, gloves and boots ~ मास्क, पन्जा र बुट | Only a cap ~ टोपी मात्र | Slippers ~ चप्पल
Vegetables were sprayed yesterday. What is right? ~ हिजो विषादी छरेको तरकारी छ। के गर्ने? |leafy-green| Wait the days shown on the label ~ लेबलमा लेखिएको दिनसम्म पर्खने | Sell them today ~ आजै बेच्ने | Eat them raw ~ काँचै खाने
Farm chemicals washed into a lake cause... ~ खेतका रसायन तालमा पुग्दा के हुन्छ? |water-wave| Too much algae and dying fish ~ लेउ बढ्छ, माछा मर्छन् | Cleaner water ~ पानी सफा हुन्छ | More snow ~ हिउँ बढ्छ
Which one is better for the soil? ~ माटोका लागि कुन राम्रो हो? |seedling| Compost ~ कम्पोस्ट मल | Old batteries ~ पुराना ब्याट्री | Plastic bags ~ प्लास्टिक झोला`})
];
}
