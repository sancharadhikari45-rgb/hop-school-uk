/* NEPAL CLASS 8 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the eleven units of Nepal's Class 8 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(108,'science'), {R,pick,shuf,num,how} = KIT;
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

COURSE[108].science = [
/* ---- first term ---- */
wk('Scientific inquiry and surveys ~ वैज्ञानिक सिकाइ र सर्वेक्षण','Question, guess, test, result, conclusion, share. ~ प्रश्न, परिकल्पना, परीक्षण, नतिजा, निष्कर्ष, आदानप्रदान।','magnifying-glass-tilted-left',{m:[what([['Hypothesis','परिकल्पना',['A guess you can test','जाँच्न सकिने अनुमान']],['Variable','चर',['Something that can change','फेरिन सक्ने कुरा']],['Data','तथ्याङ्क',['Facts and numbers collected','सङ्कलित तथ्य र अङ्क']],['Conclusion','निष्कर्ष',['What the results tell you','नतिजाले बताएको कुरा']],['Survey','सर्वेक्षण',['Asking many people the same questions','धेरैलाई उही प्रश्न सोध्नु']]])],f:`
What comes first in an inquiry? ~ वैज्ञानिक खोजमा सबैभन्दा पहिले के आउँछ? || A question ~ प्रश्न | A conclusion ~ निष्कर्ष | A graph ~ रेखाचित्र
Why ask 100 people and not 3 in a survey? ~ सर्वेक्षणमा 3 होइन 100 जनालाई किन सोध्ने? || The answer is more reliable ~ नतिजा भरपर्दो हुन्छ | It is faster ~ छिटो हुन्छ | It is a rule of law ~ कानुनी नियम हो
A list of questions used in a survey is a... ~ सर्वेक्षणमा प्रयोग हुने प्रश्नको सूची के हो? |clipboard| Questionnaire ~ प्रश्नावली | Thermometer ~ थर्मोमिटर | Formula ~ सूत्र
Which question is fair in a survey? ~ सर्वेक्षणका लागि निष्पक्ष प्रश्न कुन हो? || How do you come to school? ~ विद्यालय कसरी आउनुहुन्छ? | Buses are bad, right? ~ बस नराम्रो हो नि? | Why are you lazy? ~ किन अल्छी हुनुहुन्छ?
You test light on plants. Which thing must stay the same? ~ बिरुवामा प्रकाशको असर जाँच्दा के उस्तै राख्ने? |potted-plant| The water ~ पानी | The light ~ प्रकाश | Nothing ~ केही पनि होइन
A pot with no change, used to compare, is the... ~ तुलनाका लागि केही नफेरी राखिने समूह के हो? || Control ~ नियन्त्रित समूह | Error ~ त्रुटि | Winner ~ विजेता
You use facts others wrote. This data is... ~ अरूले लेखेको तथ्य प्रयोग गर्नु कस्तो तथ्याङ्क हो? |books| Secondary ~ द्वितीयक | Primary ~ प्राथमिक | False ~ झुटो
You measure the river yourself. This data is... ~ आफैँले नदी नापेको तथ्याङ्क कस्तो हो? |water-wave| Primary ~ प्राथमिक | Secondary ~ द्वितीयक | Useless ~ बेकामे
Where do you name the books you used? ~ प्रयोग गरेका पुस्तकको नाम कहाँ लेखिन्छ? || References ~ सन्दर्भ सूची | Title ~ शीर्षक | Aim ~ उद्देश्य`}),
wk('ICT tools and online safety ~ सूचना प्रविधि र अनलाइन सुरक्षा','Strong password, two-step login, think before you click. ~ बलियो पासवर्ड, दुई चरणको प्रवेश, क्लिकअघि सोच।','locked',{m:[what([['Phishing','फिसिङ',['A trick to steal passwords','पासवर्ड चोर्ने छल']],['Firewall','फायरवाल',['A guard that blocks bad traffic','हानिकारक जडान रोक्ने पहरेदार']],['Router','राउटर',['A box that joins devices to a network','उपकरणलाई सञ्जालमा जोड्ने यन्त्र']],['Bandwidth','ब्यान्डविथ',['How much data can pass each second','प्रतिसेकेन्ड जाने तथ्याङ्कको मात्रा']],['Cookie','कुकी',['A small file a website saves','वेबसाइटले राख्ने सानो फाइल']]])],f:`
Which password is the strongest? ~ सबैभन्दा बलियो पासवर्ड कुन हो? |key| Rh1no!Tea_92 | 12345678 | PASSWORD
“You won a phone! Send your PIN.” What do you do? ~ “फोन जित्नुभयो! पिन पठाउनुहोस्।” के गर्ने? |warning| Delete it and tell an adult ~ मेटाएर ठुलालाई भन्ने | Send the PIN ~ पिन पठाउने | Share it with friends ~ साथीलाई पठाउने
Someone is cruel to you online again and again. This is... ~ अनलाइनमा कसैले बारम्बार दुःख दिनु के हो? || Cyberbullying ~ साइबर बुलिङ | Networking ~ नेटवर्किङ | Coding ~ कोडिङ
What should you do about cyberbullying? ~ साइबर बुलिङ भए के गर्ने? || Save proof, block and tell ~ प्रमाण राखी ब्लक गरी भन्ने | Be cruel back ~ उस्तै गर्ने | Hide it ~ लुकाउने
Which one is an input device? ~ इनपुट उपकरण कुन हो? |keyboard| Keyboard ~ किबोर्ड | Printer ~ प्रिन्टर | Speaker ~ स्पिकर
Which one is an output device? ~ आउटपुट उपकरण कुन हो? |printer| Printer ~ प्रिन्टर | Mouse ~ माउस | Microphone ~ माइक्रोफोन
A network inside one school is a... ~ एउटै विद्यालयभित्रको सञ्जाल के हो? |school| LAN | WAN | GPS
The traces you leave online are your... ~ अनलाइनमा छोडिने चिनोलाई के भनिन्छ? |footprints| Digital footprint ~ डिजिटल पदचिह्न | Homework ~ गृहकार्य | Shadow file ~ छायाँ फाइल
Which web address uses an encrypted link? ~ सङ्केतीकृत (सुरक्षित) जडान भएको ठेगाना कसरी सुरु हुन्छ? |locked| HTTPS:// | HTTP:// | WWW2.
Copying a song without the right to do so breaks... ~ अनुमतिविना गीत नक्कल गर्दा के उल्लङ्घन हुन्छ? |copyright| Copyright ~ प्रतिलिपि अधिकार | Gravity ~ गुरुत्वाकर्षण | Grammar ~ व्याकरण`}),
wk('Robots, AI and the cloud ~ रोबोट, कृत्रिम बौद्धिकता र क्लाउड','AI learns from examples. It can be wrong, so check. ~ एआईले उदाहरणबाट सिक्छ। गल्ती हुन सक्छ, त्यसैले जाँच।','robot',{m:[pairs([['Sensor','सेन्सर',['Feels light, heat or distance','प्रकाश, ताप वा दुरी थाहा पाउँछ']],['Motor','मोटर',['Makes the robot move','रोबोट चलाउँछ']],['Processor','प्रोसेसर',['Makes the decisions','निर्णय गर्छ']],['Battery','ब्याट्री',['Gives energy','शक्ति दिन्छ']]],e=>`What does the ${e.toLowerCase()} of a robot do?`,k=>`रोबोटको ${k}ले के गर्छ?`,'robot')],f:`
What is artificial intelligence? ~ कृत्रिम बौद्धिकता के हो? |robot| Machines doing tasks that need thinking ~ सोच्नुपर्ने काम मेसिनले गर्नु | A clever animal ~ चलाख जनावर | A kind of battery ~ एक किसिमको ब्याट्री
Cloud computing means... ~ क्लाउड कम्प्युटिङ भनेको के हो? |cloud| Using far-away computers online ~ इन्टरनेटबाट कम्प्युटर र भण्डार चलाउनु | Studying rain clouds ~ बादलको अध्ययन | Flying computers ~ उड्ने कम्प्युटर
Which one is cloud storage? ~ क्लाउड भण्डारण कुन हो? || Google Drive ~ गुगल ड्राइभ | A pen drive ~ पेनड्राइभ | A notebook ~ कापी
Which job suits a robot best? ~ रोबोटलाई सबैभन्दा मिल्ने काम कुन हो? |mechanical-arm| The same dangerous job all day ~ दिनभरि उही खतरनाक काम | Comforting a sad friend ~ दुःखी साथीलाई सम्झाउनु | Writing your diary ~ आफ्नो दैनिकी लेख्नु
An AI answer looks strange. What should you do? ~ एआईको उत्तर अनौठो छ। के गर्ने? || Check it in another source ~ अर्को स्रोतबाट जाँच्ने | Trust it fully ~ पूरै विश्वास गर्ने | Copy it at once ~ तुरुन्त सार्ने
Machines that learn from many examples use... ~ धेरै उदाहरणबाट सिक्ने मेसिनले के प्रयोग गर्छन्? || Machine learning ~ मेसिन लर्निङ | Photosynthesis ~ प्रकाश संश्लेषण | Magnetism ~ चुम्बकत्व
Daily things joined to the internet are called... ~ इन्टरनेटमा जोडिएका दैनिक सामानलाई के भनिन्छ? || Internet of Things ~ इन्टरनेट अफ थिङ्स | Local area ~ स्थानीय क्षेत्र | Input list ~ इनपुट सूची
Goggles that show a computer-made world give... ~ चस्माबाट कम्प्युटरले बनाएको संसार देखाउनु के हो? |goggles| Virtual reality ~ भर्चुअल रियालिटी | A mirror image ~ प्रतिबिम्ब | An eclipse ~ ग्रहण
A small flying robot that takes photos is a... ~ फोटो खिच्ने सानो उड्ने रोबोट के हो? || Drone ~ ड्रोन | Router ~ राउटर | Kite ~ चङ्गा
Which one is a worry about AI? ~ एआईबारे चिन्ताको विषय कुन हो? || Fake photos and lost privacy ~ नक्कली फोटो र गोपनीयता गुम्नु | It makes water wet ~ पानी भिजाउनु | It stops rain ~ पानी रोक्नु
Doctors use AI to... ~ डाक्टरले एआई केका लागि प्रयोग गर्छन्? |stethoscope| Spot illness in scans ~ स्क्यानमा रोग चिन्न | Grow taller ~ अग्लो हुन | Make rain ~ पानी पार्न
A 3D printer builds things... ~ थ्रीडी प्रिन्टरले वस्तु कसरी बनाउँछ? || Layer by layer ~ तहमाथि तह थपेर | From sound ~ ध्वनिबाट | By freezing air ~ हावा जमाएर`}),
wk('Plant and animal cells ~ वनस्पति र जन्तु कोष','Plant cells have a wall, chloroplasts and a big vacuole. ~ वनस्पति कोषमा भित्ता, हरितकण र ठुलो रिक्तिका हुन्छ।','microscope',{m:[pairs([['Nucleus','केन्द्रक',['Controls the cell','कोष नियन्त्रण गर्छ']],['Mitochondria','माइटोकोन्ड्रिया',['Release energy','शक्ति निकाल्छ']],['Ribosome','राइबोजोम',['Makes protein','प्रोटिन बनाउँछ']],['Cell membrane','कोष झिल्ली',['Chooses what goes in and out','भित्र बाहिर जाने छान्छ']],['Chloroplast','हरितकण',['Makes food with light','प्रकाशले खाना बनाउँछ']],['Vacuole','रिक्तिका',['Stores water and sap','पानी र रस राख्छ']]],e=>`What is the job of the ${e.toLowerCase()}?`,k=>`${k}को काम के हो?`,'microscope')],s:`
Which part is found in plant cells, not in animal cells? ~ वनस्पति कोषमा मात्र पाइने भाग कुन हो? | Cell wall ~ कोष भित्ता, Chloroplast ~ हरितकण, Large central vacuole ~ ठुलो केन्द्रीय रिक्तिका | It makes plants stiff, green and full of sap. ~ यसले बिरुवालाई कडा, हरियो र रसिलो बनाउँछ।
Which part is found in both plant and animal cells? ~ दुवै कोषमा पाइने भाग कुन हो? | Nucleus ~ केन्द्रक, Cytoplasm ~ कोषद्रव, Cell membrane ~ कोष झिल्ली, Mitochondria ~ माइटोकोन्ड्रिया | Every plant and animal cell needs it. ~ हरेक कोषलाई यो चाहिन्छ।`,f:`
Which part is in animal cells and helps them divide? ~ जन्तु कोषमा हुने र विभाजनमा सघाउने भाग कुन हो? || Centrosome ~ सेन्ट्रोजोम | Cell wall ~ कोष भित्ता | Chloroplast ~ हरितकण
The cell wall of a plant is made of... ~ वनस्पतिको कोष भित्ता केले बनेको हुन्छ? || Cellulose ~ सेलुलोज | Iron ~ फलाम | Sugar only ~ चिनी मात्र
Who first named the “cell”? ~ “कोष” नाम पहिलो पटक कसले दिए? || Robert Hooke ~ रोबर्ट हुक | Isaac Newton ~ आइज्याक न्युटन | Albert Einstein ~ अल्बर्ट आइन्सटाइन
Which stain shows onion cells well? ~ प्याजको कोष हेर्न कुन रङ प्रयोग हुन्छ? |onion| Iodine ~ आयोडिन | Milk ~ दूध | Oil ~ तेल`}),
wk('Classifying living things ~ जीवहरूको वर्गीकरण','Kingdom, phylum, class, order, family, genus, species. ~ जगत, सङ्घ, वर्ग, गण, कुल, जाति, प्रजाति।','card-index-dividers',{s:`
Which one is a monocot plant? ~ एकदलीय वनस्पति कुन हो? | Maize ~ मकै, Rice ~ धान, Wheat ~ गहुँ, Bamboo ~ बाँस | One seed leaf, parallel veins. ~ एउटा बीजपत्र, समानान्तर नसा।
Which one is a dicot plant? ~ दुईदलीय वनस्पति कुन हो? | Pea ~ केराउ, Mango ~ आँप, Mustard ~ तोरी, Gram ~ चना | Two seed leaves, net-like veins. ~ दुई बीजपत्र, जालीदार नसा।
Which one is a gymnosperm? ~ नग्नबीजी वनस्पति कुन हो? | Pine ~ सल्लो, Cycas ~ साइकस, Deodar ~ देवदार | Its seeds are naked, on cones. ~ यसको बीउ नाङ्गो, सिमटामा हुन्छ।
Which one is a flowerless plant? ~ फूल नफुल्ने वनस्पति कुन हो? | Fern ~ उनिउँ, Moss ~ लेउ, Algae ~ शैवाल | It has no flowers and no seeds. ~ यसको फूल र बीउ हुँदैन।`,m:[pairs([['Frog','भ्यागुतो',['Amphibian','उभयचर']],['Snake','सर्प',['Reptile','सरीसृप']],['Bat','चमेरो',['Mammal','स्तनधारी']],['Rohu','रहु',['Fish','माछा']],['Penguin','पेङ्गुइन',['Bird','पक्षी']]],e=>`Which class does the ${e.toLowerCase()} belong to?`,k=>`${k} कुन वर्गमा पर्छ?`)],f:`
Scientific names use two words. This is... ~ वैज्ञानिक नाममा दुई शब्द हुने पद्धति के हो? || Binomial naming ~ द्विपद नामकरण | Double spelling ~ दोहोरो हिज्जे | A code ~ सङ्केत
Who started the two-word naming system? ~ द्विपद नामकरण कसले सुरु गरे? || Carl Linnaeus ~ कार्ल लिनियस | Louis Pasteur ~ लुइ पास्चर | Isaac Newton ~ आइज्याक न्युटन
Which one is the scientific name of humans? ~ मानिसको वैज्ञानिक नाम कुन हो? || Homo sapiens ~ होमो सेपियन्स | Oryza sativa ~ ओराइजा सटाइभा | Felis catus ~ फेलिस क्याटस
Which kingdom do mushrooms belong to? ~ च्याउ कुन जगतमा पर्छ? |mushroom| Fungi ~ ढुसी जगत | Plants ~ वनस्पति जगत | Animals ~ जन्तु जगत`}),
wk('Microorganisms ~ सूक्ष्म जीव','Bacteria, viruses, fungi, protozoa: some help, some harm. ~ ब्याक्टेरिया, भाइरस, ढुसी, प्रोटोजोआ: कोही उपयोगी, कोही हानिकारक।','microbe',{s:`
Which disease is caused by bacteria? ~ ब्याक्टेरियाले हुने रोग कुन हो? | Tuberculosis ~ क्षयरोग, Cholera ~ हैजा, Typhoid ~ टाइफाइड | Antibiotics can treat it. ~ एन्टिबायोटिकले उपचार हुन सक्छ।
Which disease is caused by a virus? ~ भाइरसले हुने रोग कुन हो? | Influenza ~ रुघाखोकी (फ्लु), Measles ~ दादुरा, Rabies ~ रेबिज, COVID-19 ~ कोभिड | Antibiotics do not kill viruses. ~ एन्टिबायोटिकले भाइरस मर्दैन।
Which disease is caused by protozoa? ~ प्रोटोजोआले हुने रोग कुन हो? | Malaria ~ औलो, Amoebic dysentery ~ आउँ, Kala-azar ~ कालाजार | A one-celled parasite causes it. ~ एककोषीय परजीवीले गराउँछ।
Which disease is caused by a fungus? ~ ढुसीले हुने रोग कुन हो? | Ringworm ~ दाद, Athlete’s foot ~ खुट्टाको ढुसी रोग | Keep the skin clean and dry. ~ छाला सफा र सुख्खा राख।`,f:`
Which microbe turns milk into curd? ~ दूधलाई दही बनाउने सूक्ष्म जीव कुन हो? |glass-of-milk| Lactobacillus ~ ल्याक्टोब्यासिलस | Virus ~ भाइरस | Amoeba ~ अमिबा
Which microbe makes bread rise? ~ पाउरोटी फुलाउने सूक्ष्म जीव कुन हो? |bread| Yeast ~ यिस्ट | Virus ~ भाइरस | Algae ~ शैवाल
Penicillin was first got from a... ~ पेनिसिलिन पहिले केबाट पाइयो? |pill| Fungus ~ ढुसी | Virus ~ भाइरस | Fish ~ माछा
Which one can live only inside other living cells? ~ अर्को जीवित कोषभित्र मात्र बढ्ने कुन हो? || Virus ~ भाइरस | Yeast ~ यिस्ट | Mushroom ~ च्याउ
Bacteria in the roots of beans help by... ~ सिमीको जरामा बस्ने ब्याक्टेरियाले के गर्छ? |beans| Fixing nitrogen ~ नाइट्रोजन स्थिरीकरण | Eating roots ~ जरा खान्छ | Making salt ~ नुन बनाउँछ
You see microbes with a... ~ सूक्ष्म जीव केले देखिन्छ? |microscope| Microscope ~ सूक्ष्मदर्शक यन्त्र | Telescope ~ दुरबिन | Mirror ~ ऐना`}),
wk('Keeping food safe ~ खाद्यवस्तु संरक्षण','Take away water, warmth or air, and microbes cannot grow. ~ पानी, न्यानो वा हावा हटाए सूक्ष्म जीव बढ्दैनन्।','jar',{m:[pairs([['Drying','सुकाउने',['Water is taken away','पानी हटाइन्छ']],['Freezing','जमाउने',['It is too cold for microbes','सूक्ष्म जीवलाई धेरै चिसो हुन्छ']],['Canning','डिब्बाबन्दी',['Heated and sealed without air','तताएर हावाविना बन्द गरिन्छ']],['Salting','नुन लगाउने',['Salt pulls the water out','नुनले पानी तान्छ']],['Pasteurising','पास्चराइजेसन',['Heated and quickly cooled','तताएर तुरुन्त चिस्याइन्छ']]],e=>`${e}: how does it keep food safe?`,k=>`${k} विधिले खाना कसरी जोगाउँछ?`)],s:`
Which food is kept by drying? ~ सुकाएर राखिने खाना कुन हो? | Gundruk ~ गुन्द्रुक, Sukuti ~ सुकुटी, Dried chillies ~ सुकेको खुर्सानी | No water, no microbes. ~ पानी नभए सूक्ष्म जीव बढ्दैन।
Which food is kept with sugar? ~ चिनीले जोगाइने खाना कुन हो? | Jam ~ जाम, Jelly ~ जेली, Murabba ~ मुरब्बा | Lots of sugar pulls water out. ~ धेरै चिनीले पानी तान्छ।
Which food is kept with oil, salt or vinegar? ~ तेल, नुन वा सिर्काले जोगाइने खाना कुन हो? | Mango pickle ~ आँपको अचार, Lemon pickle ~ कागतीको अचार, Radish pickle ~ मुलाको अचार | Oil keeps the air out. ~ तेलले हावा छिर्न दिँदैन।`,f:`
What makes food go bad? ~ खाना किन बिग्रन्छ? || Microbes grow in it ~ सूक्ष्म जीव बढ्छन् | It gets bored ~ पट्यार लाग्छ | Too little salt in air ~ हावामा नुन कम
At what temperature is a fridge about right? ~ फ्रिजको ठिक तापक्रम करिब कति हो? |thermometer| 4°C | 25°C | 40°C
A can is swollen. What do you do? ~ डिब्बा फुलेको छ। के गर्ने? |canned-food| Throw it away ~ फाल्ने | Eat it fast ~ छिटो खाने | Shake it ~ हल्लाउने
What should you check on a food packet? ~ खानाको प्याकेटमा के हेर्ने? |label| Expiry date ~ म्याद सकिने मिति | The font ~ अक्षरको शैली | The colour ~ रङ
Why boil milk? ~ दूध किन उमाल्ने? |glass-of-milk| To kill germs ~ कीटाणु मार्न | To make it blue ~ नीलो बनाउन | To add salt ~ नुन थप्न`}),
wk('Biodiversity of Nepal ~ नेपालको जैविक विविधता','Many kinds of ecosystems, species and genes. ~ पारिस्थितिक प्रणाली, प्रजाति र वंशाणुको विविधता।','rhinoceros',{s:`
Which one is protected inside Chitwan National Park? ~ चितवन राष्ट्रिय निकुञ्जमा मुख्य रूपमा जोगाइने कुन हो? | One-horned rhino ~ एकसिङ्गे गैँडा, Royal Bengal tiger ~ पाटे बाघ, Gharial ~ घडियाल गोही | It lives in the warm Terai. ~ यो न्यानो तराईमा बस्छ।
Which animal lives in the high Himalaya? ~ उच्च हिमालमा बस्ने जनावर कुन हो? | Snow leopard ~ हिउँ चितुवा, Red panda ~ हाब्रे, Himalayan tahr ~ झारल | Thick fur keeps it warm. ~ बाक्लो भुत्लाले न्यानो राख्छ।`,m:[what([['Genetic diversity','वंशाणुगत विविधता',['Differences inside one species','एउटै प्रजातिभित्रको भिन्नता']],['Species diversity','प्रजातिगत विविधता',['Many kinds of living things','धेरै थरी जीव']],['Ecosystem diversity','पारिस्थितिक विविधता',['Many kinds of habitats','धेरै थरी वासस्थान']],['Endemic species','रैथाने प्रजाति',['Found in one place only','एक ठाउँमा मात्र पाइने']],['Extinct species','लोप प्रजाति',['None left alive','एउटा पनि बाँकी नभएको']]])],f:`
Why is Nepal so rich in kinds of life? ~ नेपालमा जैविक विविधता किन धेरै छ? |mountain| Big changes in height and climate ~ उचाइ र हावापानीको ठुलो भिन्नता | A long sea coast ~ लामो समुद्री किनार | No rivers ~ नदी नभएर
What is the biggest threat to biodiversity? ~ जैविक विविधताको ठुलो खतरा के हो? |axe| Loss of habitat ~ वासस्थान विनाश | Bird songs ~ चराको गीत | Rainbows ~ इन्द्रेणी
Saving animals in their own forest is... ~ आफ्नै वनमा जोगाउनु कस्तो संरक्षण हो? |national-park| In-situ ~ स्वस्थानीय | Ex-situ ~ परस्थानीय | Export ~ निर्यात
Saving plants in a seed bank or garden is... ~ बीउ बैङ्क वा उद्यानमा जोगाउनु कस्तो संरक्षण हो? |seedling| Ex-situ ~ परस्थानीय | In-situ ~ स्वस्थानीय | Hunting ~ सिकार
Which law or deal stops trade in rare animals? ~ दुर्लभ जीवको व्यापार रोक्ने सन्धि कुन हो? || CITES | SAARC | FIFA
Which plant from Nepal is worth a lot and is over-picked? ~ धेरै टिपिने नेपालको बहुमूल्य जडीबुटी कुन हो? |mountain| Yarsagumba ~ यार्सागुम्बा | Grass ~ घाँस | Mustard ~ तोरी
Which is Nepal’s only hunting reserve? ~ नेपालको एक मात्र सिकार आरक्ष कुन हो? |deer| Dhorpatan ~ ढोरपाटन | Koshi Tappu ~ कोशी टप्पु | Rara ~ रारा`}),
wk('Sustainable development ~ दिगो विकास','Use today, and leave enough for tomorrow. ~ आज प्रयोग गर, भोलिका लागि पनि छोड।','globe-with-meridians',{f:`
What is sustainable development? ~ दिगो विकास के हो? |seedling| Meeting needs without hurting the future ~ भविष्य नबिगारी आवश्यकता पूरा गर्नु | Building as fast as possible ~ सकेसम्म छिटो बनाउनु | Using up all oil ~ सबै तेल सक्नु
How many Sustainable Development Goals did the UN set? ~ संयुक्त राष्ट्रसङ्घले कति दिगो विकास लक्ष्य तोक्यो? || 17 | 7 | 77
By which year should the goals be reached? ~ ती लक्ष्य कुन सालसम्म पूरा गर्ने हो? |calendar| 2030 AD ~ सन् 2030 | 2010 AD ~ सन् 2010 | 1990 AD ~ सन् 1990
Which one is a renewable resource? ~ नवीकरणीय स्रोत कुन हो? |sun| Sunlight ~ सूर्यको प्रकाश | Coal ~ कोइला | Petrol ~ पेट्रोल
Which choice is the most sustainable? ~ सबैभन्दा दिगो छनोट कुन हो? |bicycle| Cycle to school ~ साइकलमा विद्यालय | A car for one child ~ एक जनाका लागि कार | A new bag weekly ~ हरेक हप्ता नयाँ झोला
Cut one tree, then... ~ एउटा रूख काटे के गर्ने? |deciduous-tree| Plant more than one ~ एकभन्दा बढी रोप्ने | Cut another ~ अर्को काट्ने | Do nothing ~ केही नगर्ने
A forest run by its village users is a... ~ गाउँका उपभोक्ताले चलाएको वन के हो? || Community forest ~ सामुदायिक वन | Private garden ~ निजी बगैँचा | Desert ~ मरुभूमि
Which farming keeps soil healthy longest? ~ माटोलाई धेरै समय स्वस्थ राख्ने खेती कुन हो? |sheaf-of-rice| Crop rotation with compost ~ घुम्ती बाली र कम्पोस्ट | One crop every year ~ सधैँ एउटै बाली | Only chemicals ~ रसायन मात्र
Which one harms people in the future most? ~ भविष्यका मान्छेलाई सबैभन्दा हानि कुनले गर्छ? |factory| Dirty air and water ~ दूषित हावा र पानी | Shade trees ~ छहारी दिने रूख | Libraries ~ पुस्तकालय
Biogas is made from... ~ गोबर ग्यास केबाट बन्छ? |cow| Dung and waste ~ गोबर र फोहोर | Plastic ~ प्लास्टिक | Sand ~ बालुवा
Which three must stay in balance? ~ कुन तीन कुरा सन्तुलनमा रहनुपर्छ? || Economy, society, nature ~ अर्थतन्त्र, समाज, प्रकृति | Red, blue, green ~ रातो, नीलो, हरियो | Rock, paper, scissors ~ ढुङ्गा, कागज, कैँची
Before a big road is built, experts study its... ~ ठुलो सडक बनाउनुअघि के अध्ययन गरिन्छ? |motorway| Effect on the environment ~ वातावरणमा पर्ने असर | Favourite colour ~ मनपर्ने रङ | Song ~ गीत`}),
wk('Reproduction with one parent ~ अलैङ्गिक र वानस्पतिक प्रजनन','No seeds or partner needed. The young are copies. ~ बीउ वा जोडी चाहिँदैन। सन्तान उस्तै हुन्छन्।','potato',{m:[pairs([['Amoeba','अमिबा',['Splitting in two','द्विविभाजन']],['Yeast','यिस्ट',['Budding','मुना लाग्नु (बडिङ)']],['Fern','उनिउँ',['Spores','बीजाणु']],['Spirogyra','स्पाइरोगाइरा',['Breaking into pieces','खण्डीकरण']],['Planaria','प्लानेरिया',['Regrowing from a cut piece','पुनरुत्पादन']]],e=>`How does ${e} make more of itself?`,k=>`${k}ले कसरी प्रजनन गर्छ?`),pairs([['Potato','आलु',['Stem','काण्ड']],['Sweet potato','सखरखण्ड',['Root','जरा']],['Bryophyllum','पत्थरचट्टा',['Leaf','पात']],['Ginger','अदुवा',['Stem','काण्ड']],['Dahlia','लाहुरे फूल',['Root','जरा']]].slice(0,3),e=>`Which part of ${e.toLowerCase()} grows into a new plant?`,k=>`${k}को कुन भागबाट नयाँ बिरुवा उम्रन्छ?`)],f:`
A twig is cut and planted to grow. This is... ~ हाँगा काटेर रोपी बिरुवा बनाउनु के हो? |rose| Cutting ~ कलम गर्नु (कटिङ) | Pollination ~ परागसेचन | Freezing ~ जमाउनु
A branch is bent into the soil until it roots. This is... ~ हाँगा माटोमा गाडेर जरा पलाउन दिनु के हो? || Layering ~ लेयरिङ (दाबकलमी) | Harvesting ~ बाली काट्नु | Budding of yeast ~ यिस्टको मुना
A branch of one plant is joined to another. This is... ~ एउटा बिरुवाको हाँगा अर्कोमा जोड्नु के हो? |mango| Grafting ~ ग्राफ्टिङ (कलमी) | Digestion ~ पाचन | Fertilising soil ~ मल हाल्नु
Why do farmers like vegetative methods? ~ किसानलाई वानस्पतिक प्रजनन किन मन पर्छ? |farmer| Fast, and fruit is the same quality ~ छिटो र उस्तै गुणस्तरको फल | Needs no soil or water ~ माटो पानी नचाहिने | Makes new kinds each time ~ हरेक पटक नयाँ जात
What is a weak side of having identical plants? ~ सबै बिरुवा उस्तै हुँदाको कमजोरी के हो? || One disease can kill them all ~ एउटै रोगले सबै मर्न सक्छ | They grow too many colours ~ धेरै रङ हुन्छ | They walk away ~ हिँड्छन्
Growing plants from tiny pieces in a lab is... ~ प्रयोगशालामा सानो टुक्राबाट बिरुवा उमार्नु के हो? |petri-dish| Tissue culture ~ तन्तु प्रजनन (टिस्यु कल्चर) | Composting ~ कम्पोस्ट | Migration ~ बसाइँसराइ`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Flowers: pollination and fertilisation ~ परागसेचन र गर्भाधान','Pollen lands on the stigma, then a tube grows to the ovule. ~ पराग वर्तिकाग्रमा पर्छ, अनि नली बीजाण्डसम्म पुग्छ।','hibiscus',{m:[pairs([['Anther','परागकोष',['Makes pollen','परागकण बनाउँछ']],['Stigma','वर्तिकाग्र',['Catches pollen','परागकण समात्छ']],['Ovary','अण्डाशय',['Holds the ovules','बीजाण्ड राख्छ']],['Petal','पुष्पदल',['Calls insects with colour','रङले किरा बोलाउँछ']],['Sepal','पुष्पपत्र',['Covers the bud','कोपिला ढाक्छ']]],e=>`What does the ${e.toLowerCase()} do?`,k=>`${k}ले के गर्छ?`,'hibiscus')],s:`
Which flower is pollinated by insects? ~ किराबाट परागसेचन हुने फूल कुन हो? | Mustard ~ तोरी, Sunflower ~ सूर्यमुखी, Rose ~ गुलाब | It has colour, scent or nectar. ~ यसमा रङ, वास्ना वा रस हुन्छ।
Which flower is pollinated by wind? ~ हावाबाट परागसेचन हुने फूल कुन हो? | Maize ~ मकै, Rice ~ धान, Wheat ~ गहुँ | It is small and dull, with light pollen. ~ यो सानो र फिक्का, पराग हलुका हुन्छ।`,f:`
Pollen moves to another plant’s flower. This is... ~ पराग अर्को बिरुवाको फूलमा पुग्नु के हो? |honeybee| Cross pollination ~ परसेचन | Self pollination ~ स्वसेचन | Germination ~ अङ्कुरण
Pollen stays on the same flower. This is... ~ पराग उही फूलमा पर्नु के हो? || Self pollination ~ स्वसेचन | Cross pollination ~ परसेचन | Digestion ~ पाचन
After fertilisation the ovary becomes the... ~ गर्भाधानपछि अण्डाशय के बन्छ? |mango| Fruit ~ फल | Root ~ जरा | Leaf ~ पात
After fertilisation the ovule becomes the... ~ गर्भाधानपछि बीजाण्ड के बन्छ? |chestnut| Seed ~ बीउ | Petal ~ पुष्पदल | Stem ~ काण्ड
Male and female cells join. This is... ~ भाले र पोथी कोष मिल्नु के हो? || Fertilisation ~ गर्भाधान | Pollination ~ परागसेचन | Evaporation ~ वाष्पीकरण
Why do we need bees for food? ~ खानाका लागि मौरी किन चाहिन्छ? |honeybee| They pollinate crops ~ बालीको परागसेचन गर्छन् | They water fields ~ खेत सिँच्छन् | They plough ~ जोत्छन्`}),
wk('Seeds, and how animals have young ~ बीउ र जन्तुको प्रजनन','A seed needs water, air and warmth to sprout. ~ अङ्कुरणलाई पानी, हावा र न्यानो चाहिन्छ।','seedling',{s:`
Which animal lays eggs? ~ अण्डा पार्ने जनावर कुन हो? | Hen ~ कुखुरा, Frog ~ भ्यागुतो, Turtle ~ कछुवा, Fish ~ माछा | It is oviparous. ~ यो अण्डज हो।
Which animal gives birth to its young? ~ बच्चा जन्माउने जनावर कुन हो? | Cow ~ गाई, Bat ~ चमेरो, Whale ~ ह्वेल, Dog ~ कुकुर | It is viviparous and feeds milk. ~ यो जरायुज हो र दूध खुवाउँछ।`,m:[pairs([['Plumule','मुना (प्लुम्युल)',['Grows into the shoot','डाँठ बन्छ']],['Radicle','मूल (र्‍याडिकल)',['Grows into the root','जरा बन्छ']],['Cotyledon','बीजपत्र',['Stores food','खाना राख्छ']],['Seed coat','बीउको बोक्रा',['Protects the seed','बीउ जोगाउँछ']]],e=>`What does the ${e.toLowerCase()} of a seed do?`,k=>`बीउको ${k}को काम के हो?`,'seedling')],f:`
Which three does a seed need to sprout? ~ बीउ उम्रन कुन तीन चाहिन्छ? |seedling| Water, air, warmth ~ पानी, हावा, न्यानो | Soil, salt, dark ~ माटो, नुन, अँध्यारो | Light, music, ice ~ प्रकाश, सङ्गीत, बरफ
Fish and frogs join eggs and sperm in water. This is... ~ माछा र भ्यागुतोको गर्भाधान पानीमा हुन्छ। यो के हो? |fish| External fertilisation ~ बाह्य गर्भाधान | Internal fertilisation ~ आन्तरिक गर्भाधान | Budding ~ मुना लाग्नु
In birds and mammals fertilisation is... ~ चरा र स्तनधारीमा गर्भाधान कस्तो हुन्छ? || Internal ~ आन्तरिक | External ~ बाह्य | Never needed ~ चाहिँदैन
A dandelion-like seed with fluff travels by... ~ भुवा भएको बीउ केले टाढा पुग्छ? |leaf-fluttering-in-wind| Wind ~ हावा | Fire ~ आगो | Sound ~ ध्वनि
Seeds with hooks travel on... ~ काँडा भएको बीउ केमा टाँसिएर जान्छ? |ewe| Animal fur ~ जनावरको भुत्ला | Light ~ प्रकाश | Clouds ~ बादल
Coconut seeds travel by... ~ नरिवलको बीउ केबाट टाढा पुग्छ? |coconut| Water ~ पानी | Wind ~ हावा | Insects ~ किरा`}),
wk('Speed, velocity and acceleration ~ चाल, वेग, प्रवेग र सापेक्ष वेग','a = (v − u) ÷ t. Same way: take away. Towards each other: add. ~ a = (v − u) ÷ t। उही दिशा: घटाऊ। विपरीत: जोड।','racing-car',{m:[
 ()=>{const [u,t,a]=[R(0,10),R(2,8),R(1,6)],v=u+a*t;return n([`A bike goes from ${u} m/s to ${v} m/s in ${t} s. What is its acceleration?`,`बाइकको वेग ${t} सेकेन्डमा ${u} बाट ${v} मि./से. भयो। प्रवेग कति?`],a,[1,2],[`(${v} − ${u}) ÷ ${t} = ${a}`],'motorcycle',x=>[`${x} m/s²`,`${x} मि./से.²`])},
 ()=>{const [v,t]=[R(3,25),R(4,20)];return n([`A runner covers ${v*t} m in ${t} s. What is the speed?`,`धावकले ${t} सेकेन्डमा ${v*t} मिटर पार गर्‍यो। चाल कति?`],v,[1,2],[`${v*t} ÷ ${t} = ${v}`],'person-running',mps)},
 ()=>{const [a,b]=[R(12,25),R(3,10)],s=R(0,1);return n(s?[`Two cars go the same way at ${a} and ${b} m/s. What is the relative velocity?`,`दुई कार उही दिशामा ${a} र ${b} मि./से. मा जान्छन्। सापेक्ष वेग कति?`]:[`Two cars come towards each other at ${a} and ${b} m/s. What is the relative velocity?`,`दुई कार आमनेसामने ${a} र ${b} मि./से. मा आउँछन्। सापेक्ष वेग कति?`],s?a-b:a+b,[1,b],[s?`${a} − ${b} = ${a-b}`:`${a} + ${b} = ${a+b}`],'automobile',mps)},
 ()=>{const k=pick([18,36,54,72,90,108]);return n([`Change ${k} km/h into m/s.`,`${k} किमी/घण्टालाई मि./से. मा लैजाऊ।`],k*5/18,[5,2],[`${k} × 5/18 = ${k*5/18}`],'bus',mps)},
 ()=>{const [t,a]=[R(2,6),R(2,5)],u=a*t;return n([`A car at ${u} m/s stops in ${t} s. How much speed is lost each second?`,`${u} मि./से. को कार ${t} सेकेन्डमा रोकियो। हरेक सेकेन्ड कति वेग घट्छ?`],a,[1,2],[`${u} ÷ ${t} = ${a}`],'stop-sign',mps)}],f:`
A bus passenger is at rest compared with... ~ बसको यात्रु केको तुलनामा स्थिर हुन्छ? |bus| The bus ~ बसको | The trees outside ~ बाहिरका रूखको | The road ~ बाटोको
Velocity is speed with a... ~ वेग भनेको चालसँगै के हो? || Direction ~ दिशा | Colour ~ रङ | Weight ~ तौल
Equal distance in equal time is... ~ बराबर समयमा बराबर दुरी काट्नु कस्तो गति हो? || Uniform motion ~ समान गति | Rest ~ विश्राम | Random motion ~ अनियमित गति
Going slower each second is called... ~ हरेक सेकेन्ड वेग घट्नुलाई के भनिन्छ? || Retardation ~ मन्दन | Rotation ~ परिभ्रमण | Reflection ~ परावर्तन`}),
wk('Levers and simple machines ~ उत्तोलक र सरल यन्त्र','Load × load arm = effort × effort arm. ~ लोड × लोड भुजा = इफोर्ट × इफोर्ट भुजा।','balance-scale',{s:`
Which one is a first-class lever? ~ पहिलो श्रेणीको उत्तोलक कुन हो? | Scissors ~ कैँची, See-saw ~ ढिकीच्याउँ, Beam balance ~ तराजु | The fulcrum is in the middle. ~ आलम्ब बिचमा हुन्छ।
Which one is a second-class lever? ~ दोस्रो श्रेणीको उत्तोलक कुन हो? | Wheelbarrow ~ एकपाङ्ग्रे ठेला, Nutcracker ~ सुपारी काट्ने सरौता, Bottle opener ~ बिर्को खोल्ने | The load is in the middle. ~ लोड बिचमा हुन्छ।
Which one is a third-class lever? ~ तेस्रो श्रेणीको उत्तोलक कुन हो? | Fire tongs ~ चिम्टा, Fishing rod ~ माछा मार्ने बल्छी, Shovel ~ बेल्चा | The effort is in the middle. ~ इफोर्ट बिचमा हुन्छ।`,m:[
 ()=>{const [d,k,e]=[R(1,4),R(2,5),R(5,20)*10];return n([`A load of ${e*k} N is ${d} m from the fulcrum. The effort is ${d*k} m away. How big is the effort?`,`${e*k} N को लोड आलम्बबाट ${d} मि. मा, इफोर्ट ${d*k} मि. मा छ। इफोर्ट कति?`],e,[10,20],[`${e*k} × ${d} = E × ${d*k}`,`E = ${e}`],'balance-scale',x=>`${x} N`)},
 ()=>{const [k,e]=[R(2,8),R(3,20)*10];return n([`An effort of ${e} N lifts ${e*k} N. What is the mechanical advantage?`,`${e} N इफोर्टले ${e*k} N लोड उठाउँछ। यान्त्रिक फाइदा कति?`],k,[1,2],[`${e*k} ÷ ${e} = ${k}`])},
 ()=>{const [vr,m]=pick([[5,4],[4,3],[10,8],[5,3],[2,1],[4,2],[10,7]]);return n([`MA is ${m} and VR is ${vr}. What is the efficiency?`,`यान्त्रिक फाइदा ${m} र गति अनुपात ${vr} छ। कार्यक्षमता कति?`],m/vr*100,[5,10],[`${m} ÷ ${vr} × 100 = ${m/vr*100}`],null,x=>`${x}%`)}],f:`
The point where a lever turns is the... ~ उत्तोलक घुम्ने बिन्दुलाई के भनिन्छ? || Fulcrum ~ आलम्ब | Load ~ लोड | Effort ~ इफोर्ट
Why is no machine 100% efficient? ~ कुनै पनि मेसिन 100% कार्यक्षम किन हुँदैन? |gear| Friction wastes energy ~ घर्षणले शक्ति खेर जान्छ | Machines are lazy ~ मेसिन अल्छी हुन्छ | Gravity stops ~ गुरुत्वाकर्षण रोकिन्छ
To lift a heavy rock with less effort, use a... ~ कम बलले गह्रौँ ढुङ्गा उठाउन कस्तो छड लिने? |rock| Longer effort arm ~ लामो इफोर्ट भुजा | Shorter effort arm ~ छोटो इफोर्ट भुजा | Softer bar ~ नरम छड`}),
wk('Pressure ~ चाप','P = F ÷ A. Small area, big pressure. ~ P = F ÷ A। सानो क्षेत्रफल, धेरै चाप।','pushpin',{m:[
 ()=>{const [a,p]=[R(2,9),R(3,30)*10];return n([`A force of ${a*p} N acts on ${a} m². What is the pressure?`,`${a} वर्ग मिटरमा ${a*p} N बल लाग्छ। चाप कति?`],p,[10,20],[`${a*p} ÷ ${a} = ${p}`],null,x=>[`${x} Pa`,`${x} पास्कल`])},
 ()=>{const [a,p]=[R(2,9),R(3,30)*10];return n([`The pressure is ${p} Pa on ${a} m². What is the force?`,`${a} वर्ग मिटरमा चाप ${p} पास्कल छ। बल कति?`],a*p,[10,p],[`${p} × ${a} = ${a*p}`],null,x=>`${x} N`)},
 ()=>{const [h,d]=[R(2,20),1000];return n([`What is the water pressure ${h} m deep? (d = 1000, g = 10)`,`पानीमुनि ${h} मिटरमा चाप कति? (d = 1000, g = 10)`],h*d*10,[10000,5000],[`${h} × 1000 × 10 = ${h*10000}`],'water-wave',x=>[`${x} Pa`,`${x} पास्कल`])}],f:`
Why is a needle sharp? ~ सियो किन तीखो हुन्छ? |sewing-needle| Small area gives big pressure ~ सानो क्षेत्रफलले धेरै चाप दिन्छ | To look nice ~ राम्रो देखिन | To be light ~ हलुका हुन
Why do heavy trucks have many tyres? ~ गह्रौँ ट्रकमा धेरै पाङ्ग्रा किन हुन्छन्? |articulated-lorry| To spread the weight ~ तौल फैलाउन | To go backwards ~ पछाडि जान | To save paint ~ रङ बचाउन
Why is a dam thicker at the bottom? ~ बाँधको फेद किन बाक्लो हुन्छ? |water-wave| Pressure grows with depth ~ गहिराइसँग चाप बढ्छ | It is cheaper ~ सस्तो हुन्छ | Fish live there ~ माछा बस्छन्
Wide straps on a school bag feel better because... ~ झोलाको फराकिलो फित्ता किन सजिलो हुन्छ? |backpack| They lower the pressure ~ चाप घटाउँछ | They add weight ~ तौल बढाउँछ | They are blue ~ नीला हुन्छन्
The unit of pressure is the... ~ चापको एकाइ के हो? || Pascal ~ पास्कल | Newton ~ न्युटन | Joule ~ जुल
Liquid pressure pushes... ~ तरलको चाप कता लाग्छ? || In all directions ~ सबै दिशामा | Only down ~ तल मात्र | Only up ~ माथि मात्र
A camel walks easily on sand because its feet are... ~ उँट बालुवामा सजिलै हिँड्छ किनभने खुट्टा... |camel| Wide ~ फराकिला छन् | Sharp ~ तीखा छन् | Wet ~ भिजेका छन्`}),
wk('Air pressure ~ वायुमण्डलीय चाप','Air has weight. The higher you go, the less it presses. ~ हावाको तौल हुन्छ। माथि जाँदा चाप घट्छ।','cloud',{f:`
What measures air pressure? ~ वायुमण्डलीय चाप केले नापिन्छ? || Barometer ~ ब्यारोमिटर | Thermometer ~ थर्मोमिटर | Ammeter ~ एमिटर
What is normal air pressure at sea level? ~ समुद्री सतहमा सामान्य वायुमण्डलीय चाप कति हो? || 760 mm of mercury ~ 760 मिमी पारो | 76 mm of mercury ~ 76 मिमी पारो | 7 mm of mercury ~ 7 मिमी पारो
On top of Sagarmatha the air pressure is... ~ सगरमाथाको टुप्पोमा वायुको चाप कस्तो हुन्छ? |snow-capped-mountain| Much lower ~ धेरै कम | Much higher ~ धेरै बढी | The same ~ उस्तै
Why do climbers carry oxygen? ~ आरोहीले अक्सिजन किन बोक्छन्? |snow-capped-mountain| The air is thin up there ~ माथि हावा पातलो हुन्छ | To warm tea ~ चिया तताउन | To float ~ उड्न
How does a straw work? ~ परालले कसरी जुस तानिन्छ? |cup-with-straw| Outside air pushes the drink up ~ बाहिरको हावाले धकेल्छ | The drink jumps ~ जुस उफ्रन्छ | Magnets pull it ~ चुम्बकले तान्छ
A syringe fills because the pressure inside... ~ सिरिन्ज भरिनुको कारण, भित्रको चाप... |syringe| Falls ~ घट्छ | Rises ~ बढ्छ | Turns to light ~ प्रकाश बन्छ
A hot tin is closed and cooled. It gets crushed. Why? ~ तातो टिन बन्द गरी सेलाउँदा किन कुच्चिन्छ? |canned-food| Outside air presses harder ~ बाहिरको चाप बढी हुन्छ | Tin melts ~ टिन पग्लन्छ | It is afraid ~ डराउँछ
Food cooks slowly on high hills because water boils... ~ उच्च पहाडमा खाना ढिलो पाक्छ किनभने पानी... |pot-of-food| At a lower temperature ~ कम तापक्रममा उम्लन्छ | At a higher temperature ~ बढी तापक्रममा उम्लन्छ | Never ~ उम्लँदैन
A pressure cooker cooks fast because water inside boils... ~ प्रेसर कुकरमा छिटो पाक्छ किनभने पानी... |pot-of-food| Above 100°C ~ 100°C भन्दा माथि उम्लन्छ | At 50°C ~ 50°C मा उम्लन्छ | At 0°C ~ 0°C मा उम्लन्छ
Falling air pressure often means... ~ वायुको चाप एक्कासि घट्नुले के जनाउँछ? |cloud-with-lightning-and-rain| A storm may come ~ आँधी आउन सक्छ | A dry clear day ~ सफा दिन | An eclipse ~ ग्रहण
Which liquid is used in a simple barometer? ~ सामान्य ब्यारोमिटरमा कुन तरल हुन्छ? || Mercury ~ पारो | Milk ~ दूध | Honey ~ मह
A tyre pump works by... ~ हावा भर्ने पम्पले कसरी काम गर्छ? |bicycle| Pressing air into less space ~ हावालाई सानो ठाउँमा थिचेर | Heating rubber ~ रबर तताएर | Adding water ~ पानी हालेर`}),
wk('How heat moves ~ ताप प्रसारण','Conduction: touch. Convection: flow. Radiation: no material needed. ~ सञ्चालन: छोएर। संवहन: बगेर। विकिरण: माध्यम नचाहिने।','fire',{s:`
Which one is conduction? ~ सञ्चालन कुन हो? | A spoon gets hot in tea ~ चियामा चम्चा तात्नु, An iron heats a shirt ~ इस्त्रीले सर्ट तताउनु | Heat passes from particle to particle. ~ ताप कणबाट कणमा सर्छ।
Which one is convection? ~ संवहन कुन हो? | Water going round in a hot pot ~ भाँडामा पानी घुम्नु, Hot smoke rising ~ तातो धुवाँ माथि जानु, Sea breeze ~ समुद्री हावा | The warm liquid or gas itself moves. ~ तातो तरल वा ग्यास आफैँ सर्छ।
Which one is radiation? ~ विकिरण कुन हो? | The Sun warming the Earth ~ सूर्यले पृथ्वी तताउनु, Feeling heat beside a fire ~ आगोछेउ तातो लाग्नु | It can cross empty space. ~ यो शून्यमा पनि जान्छ।
Which one is a good conductor of heat? ~ तापको सुचालक कुन हो? | Copper ~ तामा, Aluminium ~ आलुमिनियम, Silver ~ चाँदी | Metals pass heat quickly. ~ धातुमा ताप छिटो सर्छ।
Which one is a poor conductor of heat? ~ तापको कुचालक कुन हो? | Wood ~ काठ, Wool ~ ऊन, Plastic ~ प्लास्टिक | It keeps heat from passing. ~ यसले ताप सर्न दिँदैन।`,f:`
What is between the two walls of a thermos flask? ~ थर्मसका दुई भित्ताको बिचमा के हुन्छ? || Almost nothing (a vacuum) ~ लगभग शून्य (भ्याकुम) | Hot water ~ तातो पानी | Sand ~ बालुवा
Why are the walls of a thermos shiny? ~ थर्मसका भित्ता किन टल्कने हुन्छन्? || To send radiation back ~ विकिरण फर्काउन | To be a mirror ~ ऐना बनाउन | To add weight ~ तौल बढाउन
The vacuum in a thermos stops... ~ थर्मसको भ्याकुमले के रोक्छ? || Conduction and convection ~ सञ्चालन र संवहन | Only light ~ प्रकाश मात्र | Sound only ~ ध्वनि मात्र
Which clothes are cooler in the sun? ~ घाममा कुन लुगा शीतल हुन्छ? |t-shirt| White ~ सेतो | Black ~ कालो | Dark blue ~ गाढा नीलो
Why do two thin blankets warm more than one thick one? ~ एउटा बाक्लोभन्दा दुई पातलो कम्बल किन न्यानो? |bed| Air between them holds heat ~ बिचको हावाले ताप रोक्छ | They weigh less ~ हलुका हुन्छ | They are magnets ~ चुम्बक हुन्
Pan handles are made of plastic or wood because... ~ कराहीको बिँड प्लास्टिक वा काठको किन हुन्छ? |cooking| Heat does not pass easily ~ ताप सजिलै सर्दैन | They look shiny ~ टल्कन्छ | They melt fast ~ छिटो पग्लन्छ`}),
wk('Waves and the greenhouse effect ~ तरङ्ग र हरितगृह प्रभाव','v = f × λ. Greenhouse gases keep heat in. ~ v = f × λ। हरितगृह ग्यासले ताप रोक्छ।','water-wave',{m:[
 ()=>{const [f,l]=[R(2,20)*5,R(2,9)];return n([`A wave has frequency ${f} Hz and wavelength ${l} m. What is its speed?`,`तरङ्गको आवृत्ति ${f} Hz र तरङ्गलम्बाइ ${l} मि. छ। वेग कति?`],f*l,[5,l],[`${f} × ${l} = ${f*l}`],'water-wave',mps)},
 ()=>{const [f,t]=[R(3,30),R(2,9)];return n([`${f*t} waves pass in ${t} seconds. What is the frequency?`,`${t} सेकेन्डमा ${f*t} तरङ्ग जान्छन्। आवृत्ति कति?`],f,[1,2],[`${f*t} ÷ ${t} = ${f}`],null,x=>`${x} Hz`)},
 what([['Crest','शृङ्ग',['The highest point of a wave','तरङ्गको अग्लो बिन्दु']],['Trough','गर्त',['The lowest point of a wave','तरङ्गको होचो बिन्दु']],['Wavelength','तरङ्गलम्बाइ',['From one crest to the next','एक शृङ्गदेखि अर्को शृङ्गसम्म']],['Amplitude','आयाम',['How far it moves from rest','मध्यस्थानबाट अधिकतम दुरी']],['Frequency','आवृत्ति',['Waves in one second','एक सेकेन्डका तरङ्ग']]])],f:`
Which gas is a greenhouse gas? ~ हरितगृह ग्यास कुन हो? |factory| Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Nitrogen ~ नाइट्रोजन
Which gas from cows and rice fields also traps heat? ~ गाईवस्तु र धानखेतबाट निस्कने ताप रोक्ने ग्यास कुन हो? |cow| Methane ~ मिथेन | Helium ~ हिलियम | Oxygen ~ अक्सिजन
A glass house for plants is warm because... ~ काँचघरभित्र न्यानो किन हुन्छ? |potted-plant| Heat gets in but cannot leave easily ~ ताप छिर्छ तर सजिलै निस्कँदैन | Plants burn ~ बिरुवा बल्छ | Glass is hot ~ काँच आफैँ तातो हुन्छ
Too much greenhouse gas makes the Earth... ~ हरितगृह ग्यास बढे पृथ्वी के हुन्छ? |globe-showing-asia-australia| Warmer ~ झन् तातो | Flatter ~ झन् चेप्टो | Faster ~ झन् छिटो
Without any greenhouse effect, the Earth would be... ~ हरितगृह प्रभाव पटक्कै नभए पृथ्वी कस्तो हुन्थ्यो? |ice| Too cold for most life ~ धेरै चिसो | Perfect ~ ठिक्क | On fire ~ आगो लागेको
Which wave needs a material to travel? ~ कुन तरङ्गलाई माध्यम चाहिन्छ? || Sound ~ ध्वनि | Light ~ प्रकाश | Radio waves ~ रेडियो तरङ्ग`}),
wk('Mirrors and reflection ~ परावर्तन र ऐना','Angle in = angle out, measured from the normal. ~ आपतन कोण = परावर्तन कोण, अभिलम्बबाट नापिन्छ।','mirror',{s:`
Where is a concave mirror used? ~ अवतल ऐना कहाँ प्रयोग हुन्छ? | Torch reflector ~ टर्चलाइट, Shaving mirror ~ दाह्री काट्ने ऐना, Solar cooker ~ सोलार कुकर | It curves in and gathers light. ~ यो भित्र धसिएको र प्रकाश जम्मा गर्ने हुन्छ।
Where is a convex mirror used? ~ उत्तल ऐना कहाँ प्रयोग हुन्छ? | Side mirror of a bus ~ बसको साइड ऐना, Mirror at a road bend ~ मोडको ऐना, Shop security mirror ~ पसलको निगरानी ऐना | It bulges out and shows a wide view. ~ यो बाहिर उठेको र फराकिलो दृश्य देखाउने हुन्छ।`,m:[
 ()=>{const a=R(2,16)*5;return n([`Light hits a mirror at ${a}° to the normal. At what angle does it leave?`,`प्रकाश अभिलम्बसँग ${a}° मा ऐनामा पर्छ। कति कोणमा फर्कन्छ?`],a,[5,10],[['The two angles are equal.','दुवै कोण बराबर हुन्छन्।']],'mirror',x=>`${x}°`)},
 ()=>{const a=R(4,14)*5;return a===45?n(['A ray makes 45° with the mirror itself. What is the angle to the normal?','किरणले ऐनाको सतहसँग 45° बनाउँछ। अभिलम्बसँग कति?'],45,[5,10],['90 − 45 = 45'],'mirror',x=>`${x}°`):n([`A ray makes ${a}° with the mirror itself. What is the angle to the normal?`,`किरणले ऐनाको सतहसँग ${a}° बनाउँछ। अभिलम्बसँग कति?`],90-a,[5,10],[`90 − ${a} = ${90-a}`],'mirror',x=>`${x}°`)},
 ()=>{const d=R(2,40);return n([`You stand ${d} m from a flat mirror. How far are you from your image?`,`समतल ऐनाबाट ${d} मिटर टाढा छौ। आफ्नो प्रतिबिम्बबाट कति टाढा?`],2*d,[1,d],[`${d} + ${d} = ${2*d}`],'mirror',x=>[`${x} m`,`${x} मिटर`])}],f:`
The image in a flat mirror is... ~ समतल ऐनाको प्रतिबिम्ब कस्तो हुन्छ? |mirror| Same size, left and right swapped ~ उही नाप, दायाँ बायाँ साटिएको | Upside down ~ उल्टो | Much bigger ~ धेरै ठुलो
Reflection from rough paper is... ~ खस्रो कागजबाट हुने परावर्तन कस्तो हो? |page-facing-up| Irregular ~ अनियमित | Regular ~ नियमित | Zero ~ शून्य
AMBULANCE is written back to front so that... ~ एम्बुलेन्समा अक्षर उल्टो किन लेखिन्छ? |ambulance| Drivers read it in their mirror ~ चालकले ऐनामा सिधा पढ्न | It looks funny ~ रमाइलो देखिन | Painters erred ~ रङ्गकर्मी झुक्किएर
An image that can be caught on a screen is... ~ पर्दामा उतार्न सकिने प्रतिबिम्ब कस्तो हो? || Real ~ वास्तविक | Virtual ~ अवास्तविक | Silent ~ मौन`}),
wk('Sound ~ ध्वनि','Faster vibrations: higher pitch. Bigger vibrations: louder. ~ छिटो कम्पन: तीखो। ठुलो कम्पन: चर्को।','bell',{m:[
 ()=>{const t=R(2,10);return n([`You see lightning and hear thunder ${t} s later. How far is it? (330 m/s)`,`बिजुली चम्केको ${t} सेकेन्डपछि गर्जन सुनियो। कति टाढा? (330 मि./से.)`],330*t,[330,100],[`330 × ${t} = ${330*t}`],'cloud-with-lightning',x=>[`${x} m`,`${x} मिटर`])},
 ()=>{const t=pick([2,4,6,8]);return n([`An echo comes back after ${t} s. How far is the cliff? (330 m/s)`,`प्रतिध्वनि ${t} सेकेन्डमा फर्कियो। भीर कति टाढा? (330 मि./से.)`],165*t,[165,330],[`330 × ${t} ÷ 2 = ${165*t}`],'mountain',x=>[`${x} m`,`${x} मिटर`])},
 pairs([['a solid','ठोस',['Fastest','सबैभन्दा छिटो']],['a liquid','तरल',['In between','बिचको']],['a gas','ग्यास',['Slowest','सबैभन्दा ढिलो']]],e=>`How fast does sound travel in ${e}?`,k=>`${k}मा ध्वनि कत्तिको छिटो जान्छ?`)],f:`
Which sound can people hear? ~ मानिसले कुन ध्वनि सुन्छन्? |ear| 20 Hz to 20000 Hz ~ 20 देखि 20000 Hz | 1 Hz to 10 Hz ~ 1 देखि 10 Hz | Above 50000 Hz ~ 50000 Hz माथि
Sound above 20000 Hz is... ~ 20000 Hz भन्दा माथिको ध्वनि के हो? |bat| Ultrasound ~ पराश्रव्य ध्वनि | Infrasound ~ अवश्रव्य ध्वनि | Echo ~ प्रतिध्वनि
Which animal finds its way with ultrasound? ~ पराश्रव्य ध्वनिले बाटो पत्ता लगाउने जनावर कुन हो? |bat| Bat ~ चमेरो | Hen ~ कुखुरा | Snail ~ शङ्खेकिरा
Why is there no sound on the Moon? ~ चन्द्रमामा ध्वनि किन सुनिँदैन? |crescent-moon| There is no air ~ हावा छैन | It is too bright ~ धेरै उज्यालो छ | It is too small ~ धेरै सानो छ
Doctors use ultrasound to... ~ डाक्टरले पराश्रव्य ध्वनि केका लागि प्रयोग गर्छन्? |hospital| See a baby before birth ~ गर्भको शिशु हेर्न | Cool water ~ पानी चिस्याउन | Write letters ~ चिठी लेख्न
A cinema has soft walls to stop... ~ सिनेमा हलका नरम भित्ताले के रोक्छन्? |cinema| Echoes ~ प्रतिध्वनि | Light ~ प्रकाश | Smells ~ गन्ध
Loudness is measured in... ~ ध्वनिको चर्कोपन केमा नापिन्छ? |loudspeaker| Decibels ~ डेसिबल | Litres ~ लिटर | Metres ~ मिटर`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Magnets and the Earth ~ चुम्बक र भूचुम्बकत्व','Like poles push. Unlike poles pull. The Earth is a magnet too. ~ समान ध्रुव धकेल्छन्, असमान तान्छन्। पृथ्वी पनि चुम्बक हो।','magnet',{s:`
Which one does a magnet pull? ~ चुम्बकले कुन तान्छ? | Iron ~ फलाम, Nickel ~ निकेल, Cobalt ~ कोबाल्ट | It is a magnetic material. ~ यो चुम्बकीय पदार्थ हो।
Which one does a magnet not pull? ~ चुम्बकले कुन तान्दैन? | Copper ~ तामा, Wood ~ काठ, Rubber ~ रबर, Gold ~ सुन | It is not magnetic. ~ यो चुम्बकीय होइन।`,f:`
Where is a magnet strongest? ~ चुम्बकको शक्ति कहाँ सबैभन्दा बढी हुन्छ? |magnet| At its poles ~ ध्रुवमा | In the middle ~ बिचमा | Nowhere ~ कतै पनि होइन
A free magnet points... ~ स्वतन्त्र झुन्ड्याएको चुम्बक कता फर्कन्छ? |compass| North and south ~ उत्तर दक्षिण | East and west ~ पूर्व पश्चिम | Up and down ~ माथि तल
You cut a magnet in half. You get... ~ चुम्बक आधा काट्दा के हुन्छ? |magnet| Two magnets with two poles each ~ दुई ध्रुव भएका दुई चुम्बक | One north and one south piece ~ एउटा उत्तर र एउटा दक्षिण | No magnet ~ चुम्बक रहँदैन
What spoils a magnet? ~ चुम्बकको शक्ति केले नष्ट हुन्छ? |hammer| Heating and hammering ~ तताउनु र ठोक्नु | Looking at it ~ हेर्नु | Painting it ~ रङ लगाउनु
The space where a magnet’s pull is felt is its... ~ चुम्बकको असर हुने क्षेत्र के हो? || Magnetic field ~ चुम्बकीय क्षेत्र | Football field ~ फुटबल मैदान | Shadow ~ छायाँ
The angle between true north and compass north is... ~ भौगोलिक उत्तर र चुम्बकीय उत्तरबिचको कोण के हो? |compass| Declination ~ दिक्पात कोण | Reflection ~ परावर्तन | Rotation ~ परिभ्रमण
The angle a needle dips towards the ground is the... ~ सुई जमिनतिर ढल्कने कोण के हो? || Angle of dip ~ नमन कोण | Right angle ~ समकोण | Angle of sight ~ दृष्टि कोण
Lines of force outside a magnet go from... ~ चुम्बक बाहिर बल रेखा कताबाट कता जान्छन्? || North to south ~ उत्तरबाट दक्षिण | South to north ~ दक्षिणबाट उत्तर | Left to right ~ बायाँबाट दायाँ
At the Earth’s magnetic poles the angle of dip is... ~ पृथ्वीको चुम्बकीय ध्रुवमा नमन कोण कति हुन्छ? || 90° | 0° | 45°
How do you store bar magnets safely? ~ छड चुम्बक कसरी राख्ने? |magnet| In pairs with iron keepers ~ जोडीमा फलामको किपरसँग | In a fire ~ आगोमा | In vinegar ~ सिर्कामा`}),
wk('Electricity at home ~ घरेलु विद्युत्','Units = kilowatts × hours. Fuses and earthing keep you safe. ~ युनिट = किलोवाट × घण्टा। फ्युज र अर्थिङले सुरक्षा गर्छ।','electric-plug',{m:[
 ()=>{const [w,h]=[pick([500,1000,1500,2000]),R(1,5)*2];return n([`A ${w} W heater runs for ${h} hours. How many units does it use?`,`${w} वाटको हिटर ${h} घण्टा चल्यो। कति युनिट खपत भयो?`],w*h/1000,[1,2],[`${w} ÷ 1000 × ${h} = ${w*h/1000}`],'electric-plug',x=>[`${x} units`,`${x} युनिट`])},
 ()=>{const [u,r]=[R(20,90),pick([8,9,10,12])];return n([`A home uses ${u} units at Rs. ${r} each. How big is the bill?`,`घरमा ${u} युनिट खपत भयो, प्रतियुनिट रु. ${r}। बिल कति?`],u*r,[r,10],[`${u} × ${r} = ${u*r}`],'receipt',x=>[`Rs. ${x}`,`रु. ${x}`])},
 ()=>{const [b,w,h]=[R(2,6),pick([10,20,50]),pick([5,10])];return n([`${b} bulbs of ${w} W burn ${h} hours a day for 30 days. How many units?`,`${w} वाटका ${b} बत्ती दिनको ${h} घण्टा 30 दिन बल्छन्। कति युनिट?`],b*w*h*30/1000,[1,3],[`${b} × ${w} × ${h} × 30 ÷ 1000 = ${b*w*h*30/1000}`],'light-bulb',x=>[`${+x.toFixed(1)} units`,`${+x.toFixed(1)} युनिट`])}],f:`
What does a fuse do when the current is too big? ~ धेरै धारा बग्दा फ्युजले के गर्छ? || Melts and breaks the circuit ~ पग्लेर परिपथ काट्छ | Makes more light ~ उज्यालो बढाउँछ | Rings a bell ~ घण्टी बजाउँछ
Which wire carries the current to a device? ~ उपकरणमा धारा ल्याउने तार कुन हो? || Live wire ~ फेज तार | Earth wire ~ अर्थ तार | Fishing line ~ बल्छीको धागो
Why is a metal kettle earthed? ~ धातुको केतलीमा अर्थिङ किन गरिन्छ? |teapot| To stop electric shocks ~ झड्का लाग्न नदिन | To boil faster ~ छिटो उमाल्न | To make it shiny ~ टल्काउन
What is the usual home voltage in Nepal? ~ नेपालका घरमा सामान्यतया कति भोल्ट हुन्छ? || 220 V | 12 V | 5000 V
Someone touches a live wire. What do you do first? ~ कसैलाई करेन्ट लाग्यो। पहिले के गर्ने? |high-voltage| Switch off the main supply ~ मेन स्विच बन्द गर्ने | Hold their hand ~ हात समात्ने | Pour water ~ पानी खन्याउने
Which bulb uses the least energy? ~ सबैभन्दा कम बिजुली खाने बत्ती कुन हो? |light-bulb| LED ~ एलइडी | Filament ~ फिलामेन्ट | All the same ~ सबै बराबर
Too many plugs in one socket cause... ~ एउटै सकेटमा धेरै प्लग जोडे के हुन्छ? |electric-plug| Overloading ~ ओभरलोड | Earthing ~ अर्थिङ | Free power ~ सित्तैमा बिजुली`}),
wk('Electric circuits ~ विद्युत् परिपथ','V = I × R. Series: one path. Parallel: many paths. ~ V = I × R। श्रेणीक्रम: एउटा बाटो। समानान्तर: धेरै बाटा।','battery',{m:[
 ()=>{const [i,r]=[R(1,6),R(2,20)];return n([`A current of ${i} A flows through ${r} Ω. What is the voltage?`,`${r} Ω मा ${i} A धारा बग्छ। भोल्टेज कति?`],i*r,[1,i+1],[`${i} × ${r} = ${i*r}`],'battery',x=>`${x} V`)},
 ()=>{const [i,r]=[R(1,6),R(2,20)];return n([`${i*r} V drives a lamp of ${r} Ω. What is the current?`,`${r} Ω को बत्तीमा ${i*r} V दिइयो। धारा कति?`],i,[1,2],[`${i*r} ÷ ${r} = ${i}`],'light-bulb',x=>`${x} A`)},
 ()=>{const k=R(2,6);return n([`${k} cells of 1.5 V are joined in series. What is the total voltage?`,`1.5 V का ${k} सेल श्रेणीक्रममा जोडिए। जम्मा भोल्टेज कति?`],1.5*k,[1.5,3],[`1.5 × ${k} = ${1.5*k}`],'battery',x=>`${x} V`)},
 pairs([['Ammeter','एमिटर',['Current','धारा']],['Voltmeter','भोल्टमिटर',['Voltage','भोल्टेज']],['Thermometer','थर्मोमिटर',['Temperature','तापक्रम']],['Barometer','ब्यारोमिटर',['Air pressure','वायुको चाप']]],e=>`What does the ${e.toLowerCase()} measure?`,k=>`${k}ले के नाप्छ?`)],f:`
One bulb in a series circuit breaks. The others... ~ श्रेणीक्रमको एउटा बत्ती बिग्रियो। अरू... |light-bulb| All go out ~ सबै निभ्छन् | Stay on ~ बलिरहन्छन् | Get brighter ~ झन् चम्किन्छन्
House lights are joined in... ~ घरका बत्ती कसरी जोडिन्छन्? |house| Parallel ~ समानान्तर क्रम | Series ~ श्रेणीक्रम | No circuit ~ परिपथविना
How is an ammeter joined? ~ एमिटर कसरी जोडिन्छ? || In series ~ श्रेणीक्रममा | In parallel ~ समानान्तरमा | Outside ~ बाहिर
How is a voltmeter joined? ~ भोल्टमिटर कसरी जोडिन्छ? || In parallel ~ समानान्तरमा | In series ~ श्रेणीक्रममा | With glue ~ गमले
The unit of resistance is the... ~ अवरोधको एकाइ के हो? || Ohm ~ ओम | Volt ~ भोल्ट | Watt ~ वाट
A bulb lights only when the circuit is... ~ बत्ती बल्न परिपथ कस्तो हुनुपर्छ? || Closed ~ बन्द | Open ~ खुला | Wet ~ भिजेको`}),
wk('Inside the atom ~ परमाणुको बनावट','Protons + neutrons = atomic mass. Shells hold 2, 8, 8. ~ प्रोटोन + न्युट्रोन = परमाणु भार। सेलमा 2, 8, 8।','atom-symbol',{m:[
 ()=>{const [y,e,N,z]=pick(EL);return n([`${e} has atomic number ${z}. How many electrons has its atom?`,`${N}को परमाणु सङ्ख्या ${z} हो। यसमा कति इलेक्ट्रोन हुन्छन्?`],z,[1,2],[['Electrons = protons = atomic number.','इलेक्ट्रोन = प्रोटोन = परमाणु सङ्ख्या।']],'atom-symbol')},
 ()=>{const [y,e,N,z]=pick(EL.filter(x=>x[3]>2)),s=shells(z);return c([`What is the electron arrangement of ${e} (${z})?`,`${N} (${z}) को इलेक्ट्रोन विन्यास कुन हो?`],s.join(', '),[[...s.slice(0,-1),s[s.length-1]+1].join(', '),[1,...s.slice(1,-1),s[s.length-1]+1].join(', '),`${z-1}, 1`],[`${s.join(' + ')} = ${z}`],'atom-symbol')},
 ()=>{const [p,m]=pick([[6,12],[8,16],[11,23],[13,27],[17,35],[20,40],[15,31],[9,19]]);return n([`An atom has ${p} protons and atomic mass ${m}. How many neutrons?`,`परमाणुमा ${p} प्रोटोन र परमाणु भार ${m} छ। न्युट्रोन कति?`],m-p,[1,2],[`${m} − ${p} = ${m-p}`],'atom-symbol')},
 pairs([['Proton','प्रोटोन',['Positive','धन']],['Electron','इलेक्ट्रोन',['Negative','ऋण']],['Neutron','न्युट्रोन',['No charge','चार्ज हुँदैन']]],e=>`What charge has the ${e.toLowerCase()}?`,k=>`${k}को चार्ज कस्तो हुन्छ?`,'atom-symbol')],f:`
What is in the middle of an atom? ~ परमाणुको केन्द्रमा के हुन्छ? |atom-symbol| Protons and neutrons ~ प्रोटोन र न्युट्रोन | Only electrons ~ इलेक्ट्रोन मात्र | Air ~ हावा
How many electrons can the first shell hold? ~ पहिलो सेलमा बढीमा कति इलेक्ट्रोन अट्छन्? || 2 | 8 | 18
The rule for the most electrons in a shell is... ~ सेलमा अट्ने अधिकतम इलेक्ट्रोनको सूत्र कुन हो? || 2n² | n + 2 | n³
Which particle is the lightest? ~ सबैभन्दा हलुका कण कुन हो? || Electron ~ इलेक्ट्रोन | Proton ~ प्रोटोन | Neutron ~ न्युट्रोन`}),
wk('Periodic table and formulas ~ आवर्त तालिका र अणुसूत्र','Swap the valencies to write a formula: Al₂O₃. ~ संयोजकता साटेर सूत्र लेख: Al₂O₃।','test-tube',{m:[
 ()=>{const [a,x,y]=shuf(EL);return R(0,1)?q([`What is the symbol of ${a[1]}?`,`${a[2]}को सङ्केत कुन हो?`],a[0],[x[0],y[0]],[`${a[1]}: ${a[0]}`].map(t=>[t,`${a[2]}: ${a[0]}`])):q([`Which element is ${a[0]}?`,`${a[0]} कुन तत्त्व हो?`],[a[1],a[2]],[[x[1],x[2]],[y[1],y[2]]],[[`${a[0]}: ${a[1]}`,`${a[0]}: ${a[2]}`]])},
 ()=>{const L=[['Water','पानी','H₂O'],['Carbon dioxide','कार्बन डाइअक्साइड','CO₂'],['Common salt','नुन','NaCl'],['Ammonia','एमोनिया','NH₃'],['Hydrochloric acid','हाइड्रोक्लोरिक अम्ल','HCl'],['Magnesium oxide','म्याग्नेसियम अक्साइड','MgO'],['Calcium chloride','क्याल्सियम क्लोराइड','CaCl₂'],['Sulphuric acid','सल्फ्युरिक अम्ल','H₂SO₄'],['Methane','मिथेन','CH₄'],['Aluminium oxide','आलुमिनियम अक्साइड','Al₂O₃'],['Calcium carbonate','क्याल्सियम कार्बोनेट','CaCO₃']],[a,x,y]=shuf(L);return q([`What is the formula of ${a[0].toLowerCase()}?`,`${a[1]}को अणुसूत्र कुन हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2]}`,`${a[1]}: ${a[2]}`]],'test-tube')},
 ()=>{const [f,e,N,t]=pick([['H₂O','water','पानी',3],['CO₂','carbon dioxide','कार्बन डाइअक्साइड',3],['NH₃','ammonia','एमोनिया',4],['CH₄','methane','मिथेन',5],['H₂SO₄','sulphuric acid','सल्फ्युरिक अम्ल',7],['CaCO₃','calcium carbonate','क्याल्सियम कार्बोनेट',5],['NaCl','salt','नुन',2],['Al₂O₃','aluminium oxide','आलुमिनियम अक्साइड',5]]);return n([`How many atoms are in one ${f} (${e})?`,`एउटा ${f} (${N}) मा कति परमाणु छन्?`],t,[1,2],[['Add the small numbers. No number means 1.','साना अङ्क जोड। अङ्क नभए 1।']])},
 ()=>{const [f,m]=pick([['H₂O',18],['CO₂',44],['NH₃',17],['CH₄',16],['O₂',32],['MgO',40]]);return n([`Find the molecular weight of ${f}. (H 1, C 12, N 14, O 16, Mg 24)`,`${f} को अणुभार निकाल। (H 1, C 12, N 14, O 16, Mg 24)`],m,[1,2],[['Add the weight of every atom.','सबै परमाणुको भार जोड।']])}],f:`
Which group are neon and argon in? ~ नियोन र आर्गन कुन समूहमा पर्छन्? || Noble gases ~ निष्क्रिय ग्यास | Metals ~ धातु | Acids ~ अम्ल
In the modern periodic table, elements are in order of... ~ आधुनिक आवर्त तालिकामा तत्त्व केको क्रममा छन्? || Atomic number ~ परमाणु सङ्ख्या | Colour ~ रङ | Price ~ मूल्य
The rows of the periodic table are called... ~ आवर्त तालिकाका तेर्सा लहरलाई के भनिन्छ? || Periods ~ आवर्त | Groups ~ समूह | Shells ~ सेल
The columns of the periodic table are called... ~ आवर्त तालिकाका ठाडा लहरलाई के भनिन्छ? || Groups ~ समूह | Periods ~ आवर्त | Atoms ~ परमाणु
What is the valency of oxygen? ~ अक्सिजनको संयोजकता कति हो? || 2 | 1 | 4`}),
wk('Chemical reactions ~ रासायनिक प्रतिक्रिया','Atoms are never lost: both sides must match. ~ परमाणु हराउँदैनन्: दुवैतिर बराबर हुनुपर्छ।','alembic',{s:`
Which one is a chemical change? ~ रासायनिक परिवर्तन कुन हो? | Iron rusting ~ फलाममा खिया, Paper burning ~ कागज बल्नु, Milk turning to curd ~ दूधबाट दही | A new substance is made. ~ नयाँ पदार्थ बन्छ।
Which one is a physical change? ~ भौतिक परिवर्तन कुन हो? | Ice melting ~ बरफ पग्लनु, Salt dissolving ~ नुन घुल्नु, Glass breaking ~ काँच फुट्नु | No new substance is made. ~ नयाँ पदार्थ बन्दैन।`,m:[pairs([['A + B → AB','A + B → AB',['Combination','संयोजन']],['AB → A + B','AB → A + B',['Decomposition','विच्छेदन']],['A + BC → AC + B','A + BC → AC + B',['Displacement','विस्थापन']],['AB + CD → AD + CB','AB + CD → AD + CB',['Double displacement','द्विविस्थापन']]],e=>`${e}. What type of reaction is it?`,k=>`${k}। यो कस्तो प्रतिक्रिया हो?`),
 ()=>{const [t,a,x,y,h]=pick([['2H₂ + O₂ → ?','2H₂O','H₂O','2H₂O₂','4 H, 2 O'],['C + O₂ → ?','CO₂','CO₃','2C','1 C, 2 O'],['2Mg + O₂ → ?','2MgO','MgO','MgO₂','2 Mg, 2 O'],['N₂ + 3H₂ → ?','2NH₃','NH₃','N₂H₃','2 N, 6 H'],['2Na + Cl₂ → ?','2NaCl','NaCl','Na₂Cl','2 Na, 2 Cl'],['HCl + NaOH → ? + H₂O','NaCl','NaH','HClO','1 Na, 1 Cl'],['CaCO₃ → CaO + ?','CO₂','O₂','C','1 C, 2 O']]);return q([`Finish it: ${t}`,`पूरा गर: ${t}`],a,[x,y],[[`Count each side: ${h}.`,`दुवैतिर गन: ${h}।`]],'alembic')}],f:`
The things you start with in a reaction are the... ~ प्रतिक्रियाको सुरुमा हुने पदार्थ के हुन्? || Reactants ~ प्रतिकारक | Products ~ उत्पादन | Labels ~ लेबल
The things made in a reaction are the... ~ प्रतिक्रियाबाट बन्ने पदार्थ के हुन्? || Products ~ उत्पादन | Reactants ~ प्रतिकारक | Atoms only ~ परमाणु मात्र
Which gas makes a glowing stick burst into flame? ~ झिल्का भएको सिन्का दन्काउने ग्यास कुन हो? |fire| Oxygen ~ अक्सिजन | Carbon dioxide ~ कार्बन डाइअक्साइड | Nitrogen ~ नाइट्रोजन
Which gas turns limewater milky? ~ चुनपानीलाई दूधजस्तो बनाउने ग्यास कुन हो? || Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Hydrogen ~ हाइड्रोजन
What speeds a reaction without being used up? ~ आफू नसकिई प्रतिक्रिया छिटो बनाउने के हो? || Catalyst ~ उत्प्रेरक | Product ~ उत्पादन | Ice ~ बरफ`}),
wk('Acids, bases, salts and acid rain ~ अम्ल, क्षार, लवण र अम्लीय वर्षा','pH below 7: acid. 7: neutral. Above 7: base. ~ pH 7 मुनि: अम्ल। 7: तटस्थ। 7 माथि: क्षार।','lemon',{s:`
Which one is an acid? ~ अम्ल कुन हो? | Lemon juice ~ कागतीको रस, Vinegar ~ सिर्का, Curd ~ दही, Car battery liquid ~ ब्याट्रीको झोल | It turns blue litmus red. ~ यसले नीलो लिटमस रातो बनाउँछ।
Which one is a base? ~ क्षार कुन हो? | Soap water ~ साबुनपानी, Baking soda ~ खाने सोडा, Limewater ~ चुनपानी, Ash water ~ खरानीपानी | It turns red litmus blue. ~ यसले रातो लिटमस नीलो बनाउँछ।
Which one is a salt? ~ लवण कुन हो? | Sodium chloride ~ सोडियम क्लोराइड, Copper sulphate ~ कपर सल्फेट, Potassium nitrate ~ पोटासियम नाइट्रेट | Acid and base make a salt and water. ~ अम्ल र क्षारबाट लवण र पानी बन्छ।`,m:[
 ()=>{const p=pick([1,2,3,4,5,6,7,8,9,10,11,12,13]),i=p<7?0:p===7?1:2,W=[['Acid','अम्ल'],['Neutral','तटस्थ'],['Base','क्षार']];return q([`A liquid has pH ${p}. What is it?`,`एउटा झोलको pH ${p} छ। यो के हो?`],W[i],W.filter((x,j)=>j!==i),[['Below 7 acid, 7 neutral, above 7 base.','7 मुनि अम्ल, 7 तटस्थ, 7 माथि क्षार।']],'test-tube')}],f:`
Acid + base makes... ~ अम्ल + क्षारबाट के बन्छ? || Salt + water ~ लवण + पानी | Only gas ~ ग्यास मात्र | Gold ~ सुन
Which gases cause acid rain? ~ अम्लीय वर्षा कुन ग्यासले गराउँछ? |cloud-with-rain| Sulphur and nitrogen oxides ~ सल्फर र नाइट्रोजनका अक्साइड | Oxygen and helium ~ अक्सिजन र हिलियम | Water vapour only ~ बाफ मात्र
Acid rain eats away... ~ अम्लीय वर्षाले केलाई खियाउँछ? |classical-building| Marble statues ~ सङ्गमर्मरका मूर्ति | Air ~ हावा | Sunlight ~ प्रकाश
A bee sting is acidic. What helps? ~ मौरीको खिल अम्लीय हुन्छ। के लगाउने? |honeybee| Baking soda paste ~ खाने सोडाको लेप | Vinegar ~ सिर्का | Lemon ~ कागती
Too much stomach acid is eased with an... ~ पेटको अम्ल बढी हुँदा के खाइन्छ? |pill| Antacid ~ एन्टासिड | Antenna ~ एन्टेना | Acid drink ~ अमिलो पेय
Which acid is in your stomach? ~ पेटमा कुन अम्ल हुन्छ? || Hydrochloric acid ~ हाइड्रोक्लोरिक अम्ल | Citric acid ~ साइट्रिक अम्ल | Lactic acid ~ ल्याक्टिक अम्ल`}),
wk('Hard water and alloys ~ कडा पानी र मिश्र धातु','Hard water wastes soap. An alloy mixes metals. ~ कडा पानीमा साबुन खेर जान्छ। मिश्र धातुमा धातु मिसिन्छन्।','gear',{m:[pairs([['Brass','पित्तल',['Copper and zinc','तामा र जस्ता']],['Bronze','काँसो',['Copper and tin','तामा र टिन']],['Steel','स्टिल',['Iron and carbon','फलाम र कार्बन']],['Solder','सोल्डर',['Tin and lead','टिन र सिसा']],['Stainless steel','स्टेनलेस स्टिल',['Iron, chromium and nickel','फलाम, क्रोमियम र निकेल']]],e=>`What is ${e.toLowerCase()} made of?`,k=>`${k} केले बनेको हुन्छ?`)],f:`
Hard water contains salts of... ~ कडा पानीमा केका लवण हुन्छन्? |droplet| Calcium and magnesium ~ क्याल्सियम र म्याग्नेसियम | Gold and silver ~ सुन र चाँदी | Sugar ~ चिनी
How do you know water is hard? ~ पानी कडा हो भनी कसरी थाहा हुन्छ? |soap| Soap makes little foam ~ साबुनको फिँज कम आउँछ | It is green ~ हरियो हुन्छ | It is hot ~ तातो हुन्छ
How is temporary hardness removed? ~ अस्थायी कडापन कसरी हटाइन्छ? |pot-of-food| By boiling ~ उमालेर | By freezing ~ जमाएर | By stirring ~ चलाएर
What removes permanent hardness? ~ स्थायी कडापन केले हटाइन्छ? || Washing soda ~ लुगा धुने सोडा | Table salt ~ नुन | Lemon ~ कागती
Hard water leaves a white crust in the... ~ कडा पानीले सेतो पत्र कहाँ जमाउँछ? |teapot| Kettle ~ केतली | Book ~ किताब | Shoe ~ जुत्ता
A good side of hard water is that it... ~ कडा पानीको फाइदा के हो? |bone| Gives calcium for bones ~ हड्डीलाई क्याल्सियम दिन्छ | Saves soap ~ साबुन बचाउँछ | Cleans pipes ~ पाइप सफा गर्छ
Why do we make alloys? ~ मिश्र धातु किन बनाइन्छ? || To get stronger, rust-proof metal ~ बलियो र खिया नलाग्ने बनाउन | To make them softer always ~ सधैँ नरम बनाउन | To waste metal ~ धातु खेर फाल्न
Which alloy are spoons and sinks often made of? ~ चम्चा र सिङ्क प्रायः कुन मिश्र धातुका हुन्छन्? |spoon| Stainless steel ~ स्टेनलेस स्टिल | Solder ~ सोल्डर | Bronze ~ काँसो
Which alloy are Nepali temple bells often made of? ~ मन्दिरका घण्टी प्रायः केले बन्छन्? |bell| Bronze ~ काँसो | Steel wool ~ स्टिलको ऊन | Plastic ~ प्लास्टिक
Which metal is mixed with gold to make it hard? ~ सुनलाई कडा बनाउन कुन धातु मिसाइन्छ? |ring| Copper ~ तामा | Sodium ~ सोडियम | Mercury ~ पारो
Rust forms when iron meets... ~ फलाममा खिया कहिले लाग्छ? |nut-and-bolt| Water and oxygen ~ पानी र अक्सिजन भेट्दा | Oil and paint ~ तेल र रङ लगाउँदा | Dry nitrogen ~ सुख्खा नाइट्रोजनमा`}),
wk('Minerals, the young Earth and first life ~ खनिज, पृथ्वी र जीवको उत्पत्ति','The Earth is about 4.6 billion years old. ~ पृथ्वी करिब 4.6 अर्ब वर्ष पुरानो हो।','rock',{m:[pairs([['Talc','टाल्क',['Softest mineral','सबैभन्दा नरम खनिज']],['Diamond','हीरा',['Hardest mineral','सबैभन्दा कडा खनिज']],['Limestone','चुनढुङ्गा',['Used to make cement','सिमेन्ट बनाउन प्रयोग']],['Quartz','क्वार्ज',['Used in clocks and glass','घडी र काँचमा प्रयोग']],['Graphite','ग्रेफाइट',['Used in pencils','सिसाकलममा प्रयोग']]],e=>`What is true of ${e.toLowerCase()}?`,k=>`${k}बारे सही कुरा कुन हो?`)],f:`
How old is the Earth, about? ~ पृथ्वी करिब कति वर्ष पुरानो हो? |globe-showing-asia-australia| 4.6 billion years ~ 4.6 अर्ब वर्ष | 4600 years ~ 4600 वर्ष | 46 million years ~ 4 करोड 60 लाख वर्ष
Where did the first life most likely begin? ~ पहिलो जीव सम्भवतः कहाँ सुरु भयो? |water-wave| In water ~ पानीमा | On the Moon ~ चन्द्रमामा | In trees ~ रूखमा
What were the first living things like? ~ पहिला जीव कस्ता थिए? |microbe| One tiny cell ~ एउटा सानो कोष | Big fish ~ ठुला माछा | Birds ~ चरा
How did oxygen fill the early air? ~ सुरुको हावामा अक्सिजन कसरी बढ्यो? |bubbles| Tiny green life made it ~ साना हरिया जीवले बनाए | From volcanoes only ~ ज्वालामुखीबाट मात्र | From the Moon ~ चन्द्रमाबाट
The solar system formed from a cloud of... ~ सौर्यमण्डल केको बादलबाट बन्यो? |ringed-planet| Gas and dust ~ ग्यास र धुलो | Water and salt ~ पानी र नुन | Smoke and ash ~ धुवाँ र खरानी
The oldest signs of life are found as... ~ पुराना जीवका प्रमाण केमा भेटिन्छन्? |bone| Fossils ~ जीवावशेष | Photos ~ फोटो | Letters ~ चिठी
Which one is an ore of iron? ~ फलामको धाउ कुन हो? || Haematite ~ हेमाटाइट | Bauxite ~ बक्साइट | Chalk ~ चक
Bauxite is the ore of... ~ बक्साइट कुन धातुको धाउ हो? || Aluminium ~ आलुमिनियम | Gold ~ सुन | Lead ~ सिसा
Which stone is found in Nepal and used as a jewel? ~ नेपालमा पाइने गहनामा जडिने पत्थर कुन हो? |gem-stone| Tourmaline ~ टुर्मलिन | Brick ~ इँटा | Coal ~ कोइला
Which fuel comes from plants buried long ago? ~ धेरै पहिले पुरिएका वनस्पतिबाट बनेको इन्धन कुन हो? || Coal ~ कोइला | Sunlight ~ प्रकाश | Biogas today ~ आजको गोबर ग्यास`}),
wk('The universe ~ ब्रह्माण्ड र आकाशीय पिण्ड','A light year is how far light goes in one year. ~ प्रकाशले एक वर्षमा काट्ने दुरी नै प्रकाश वर्ष हो।','milky-way',{s:`
Which one is a planet? ~ ग्रह कुन हो? | Mars ~ मङ्गल, Venus ~ शुक्र, Saturn ~ शनि, Neptune ~ नेप्च्युन | It goes round the Sun and clears its path. ~ यो सूर्यलाई घुम्छ र आफ्नो बाटो सफा राख्छ।
Which one is a star? ~ तारा कुन हो? | The Sun ~ सूर्य, Sirius ~ लुब्धक, Polaris ~ ध्रुवतारा | It makes its own light. ~ यसको आफ्नै प्रकाश हुन्छ।
Which one is a dwarf planet? ~ पुड्के ग्रह कुन हो? | Pluto ~ प्लुटो, Ceres ~ सेरेस, Eris ~ एरिस | It is round but shares its path with others. ~ यो गोलो छ तर बाटो अरूसँग बाँड्छ।`,m:[what([['Comet','पुच्छ्रे तारा',['Ice and dust with a bright tail','चम्किलो पुच्छर भएको बरफ र धुलो']],['Asteroid','क्षुद्रग्रह',['A rock going round the Sun','सूर्यलाई घुम्ने चट्टान']],['Meteor','उल्का',['A rock burning in our air','हावामा बल्ने चट्टान']],['Satellite','उपग्रह',['Goes round a planet','ग्रहलाई घुम्ने']],['Galaxy','आकाशगङ्गा',['Billions of stars together','अर्बौँ ताराको समूह']]])],f:`
What is the name of our galaxy? ~ हाम्रो आकाशगङ्गाको नाम के हो? |milky-way| Milky Way ~ मिल्की वे | Andromeda ~ एन्ड्रोमिडा | Orion ~ ओरायन
A light year measures... ~ प्रकाश वर्षले के नाप्छ? || Distance ~ दुरी | Time ~ समय | Heat ~ ताप
How long does sunlight take to reach us? ~ सूर्यको प्रकाश पृथ्वीमा आइपुग्न करिब कति लाग्छ? |sun| About 8 minutes ~ करिब 8 मिनेट | 8 seconds ~ 8 सेकेन्ड | 8 days ~ 8 दिन
The idea that the universe began from a tiny hot point is the... ~ ब्रह्माण्ड सानो तातो बिन्दुबाट सुरु भयो भन्ने सिद्धान्त कुन हो? |sparkles| Big Bang ~ महाविस्फोट सिद्धान्त | Cell theory ~ कोष सिद्धान्त | Law of levers ~ उत्तोलकको नियम
Which seven stars help you find north? ~ उत्तर पत्ता लगाउन सघाउने सात तारा कुन हुन्? |night-with-stars| The Plough (Saptarshi) ~ सप्तर्षि | The Sun’s spots ~ सूर्यका दाग | Saturn’s rings ~ शनिका औँठी
Halley’s comet comes back about every... ~ हेलीको पुच्छ्रे तारा करिब कति वर्षमा फर्कन्छ? |comet| 76 years ~ 76 वर्ष | 7 years ~ 7 वर्ष | 760 years ~ 760 वर्ष`})
];
}
