/* NEPAL CLASS 11 BIOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the botany and zoology units of the government biology curriculum for Class 11. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(111,'biology'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

/* names and a line of meaning, asked both ways */
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* first two wrong answers that differ */
const c = (t,a,w,h,pic) => { const s = new Set([String(a)]); return q(t,a,w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),h,pic) };

const neg = x => x < 0 ? `−${-x}` : `${x}`;
const J2 = x => [`${x} J`,`${x} जुल`];

/* the same thing asked the other way: which name goes with this answer */
const back2 = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[2][0]),k(a[2][1])],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[111].biology = [
/* ---- first term ---- */
wk('Molecules of life ~ जैविक अणु','Small units join into big molecules. ~ साना एकाइ जोडिएर ठुला अणु बन्छन्।','dna',{m:[
 pairs([['Proteins','प्रोटिन',['Amino acids','एमिनो अम्ल']],['Starch','स्टार्च',['Glucose','ग्लुकोज']],['DNA','DNA',['Nucleotides','न्युक्लियोटाइड']],['Fats','चिल्लो पदार्थ',['Fatty acids and glycerol','फ्याटी अम्ल र ग्लिसेरोल']]],e=>`What are ${e === 'DNA' ? e : e.toLowerCase()} built from?`.replace('are starch','is starch').replace('are DNA','is DNA'),k=>`${k} केबाट बन्छ?`,'dna'),
 pairs([['Starch','स्टार्च',['Iodine turns blue-black','आयोडिनले निलो कालो बनाउँछ']],['Protein','प्रोटिन',['Biuret turns violet','बाइयुरेटले बैजनी बनाउँछ']],['Glucose','ग्लुकोज',['Benedict’s turns brick red','बेनेडिक्टले इँटा रातो बनाउँछ']],['Fat','चिल्लो',['Leaves a clear spot on paper','कागजमा पारदर्शी दाग पार्छ']]],e=>`How do you test for ${e.toLowerCase()}?`,k=>`${k} कसरी परीक्षण गरिन्छ?`,'test-tube')],s:`
Which sugar is a monosaccharide? ~ मोनोस्याकराइड कुन हो? | Glucose ~ ग्लुकोज, Fructose ~ फ्रुक्टोज, Ribose ~ राइबोज | It is a single sugar unit. ~ यो एउटै एकाइको चिनी हो।
Which sugar is a disaccharide? ~ डाइस्याकराइड कुन हो? | Sucrose ~ सुक्रोज, Lactose ~ ल्याक्टोज, Maltose ~ माल्टोज | Two units are joined. ~ दुई एकाइ जोडिएका हुन्छन्।
Which one is a polysaccharide? ~ पोलिस्याकराइड कुन हो? | Starch ~ स्टार्च, Cellulose ~ सेलुलोज, Glycogen ~ ग्लाइकोजन | Many units are joined. ~ धेरै एकाइ जोडिएका हुन्छन्।`,f:`
Which molecule makes up most of a living cell? ~ जीवित कोषमा सबैभन्दा बढी के हुन्छ? |droplet| Water ~ पानी | Protein ~ प्रोटिन | DNA
In DNA, A always pairs with... ~ DNA मा A सधैँ कोसँग जोडिन्छ? |dna| T | G | C
RNA has which base in place of T? ~ RNA मा T को सट्टा कुन बेस हुन्छ? || U | A | G
Enzymes are mostly... ~ इन्जाइम प्रायः के हुन्छन्? || Proteins ~ प्रोटिन | Fats ~ चिल्लो पदार्थ | Salts ~ लवण`}),
wk('Parts of a cell ~ कोषका अङ्ग','Nucleus controls, mitochondria give energy, ribosomes build protein. ~ न्युक्लियस नियन्त्रण, माइटोकोन्ड्रिया ऊर्जा, राइबोसोम प्रोटिन।','petri-dish',{m:[
 pairs([['Nucleus','न्युक्लियस',['Controls the cell','कोष नियन्त्रण गर्छ']],['Mitochondrion','माइटोकोन्ड्रिया',['Releases energy','ऊर्जा निकाल्छ']],['Ribosome','राइबोसोम',['Builds proteins','प्रोटिन बनाउँछ']],['Lysosome','लाइसोसोम',['Digests waste','फोहोर पचाउँछ']],['Chloroplast','क्लोरोप्लास्ट',['Makes food with light','प्रकाशले खाना बनाउँछ']],['Golgi body','गल्जी बडी',['Packs and sends things','सामान प्याक गरेर पठाउँछ']],['Centriole','सेन्ट्रियोल',['Helps animal cells divide','जनावर कोष विभाजनमा मद्दत']]],e=>`What does the ${e.toLowerCase().replace('golgi','Golgi')} do?`,k=>`${k}को काम के हो?`,'petri-dish'),
 back2([['Mitochondrion','माइटोकोन्ड्रिया',['powerhouse of the cell','कोषको शक्तिगृह']],['Lysosome','लाइसोसोम',['suicide bag of the cell','कोषको आत्मघाती थैली']],['Nucleus','न्युक्लियस',['brain of the cell','कोषको मस्तिष्क']],['Chloroplast','क्लोरोप्लास्ट',['kitchen of the cell','कोषको भान्सा']]],a=>`Which part is called the ${a}?`,a=>`${a} कसलाई भनिन्छ?`)],s:`
Which one is only in plant cells here? ~ यीमध्ये बिरुवाको कोषमा मात्र हुने कुन हो? | Cell wall ~ कोष भित्ता, Chloroplast ~ क्लोरोप्लास्ट, Big central vacuole ~ बीचको ठुलो भ्याकुओल | Plant cells have these extra parts. ~ बिरुवाका कोषमा यी थप हुन्छन्।
Which one is in both plant and animal cells? ~ बिरुवा र जनावर दुवैका कोषमा हुने कुन हो? | Nucleus ~ न्युक्लियस, Mitochondrion ~ माइटोकोन्ड्रिया, Ribosome ~ राइबोसोम, Cell membrane ~ कोष झिल्ली | Both kinds of cell need it. ~ दुवै कोषलाई चाहिन्छ।`,f:`
Who first saw and named cells? ~ कोष पहिलो पटक देखेर नाम दिने को हुन्? |microscope| Robert Hooke ~ रोबर्ट हुक | Darwin ~ डार्विन | Mendel ~ मेन्डल
The cell theory was given by... ~ कोष सिद्धान्त कसले दिए? || Schleiden and Schwann ~ स्लाइडेन र स्वान | Watson and Crick ~ वाट्सन र क्रिक | Oparin ~ ओपारिन
Which cells have no true nucleus? ~ वास्तविक न्युक्लियस नहुने कोष कुन हो? |microbe| Prokaryotic ~ प्रोक्यारियोटिक | Eukaryotic ~ युक्यारियोटिक | Animal ~ जनावरका
The plant cell wall is mainly... ~ बिरुवाको कोष भित्ता मुख्यतः केले बन्छ? |herb| Cellulose ~ सेलुलोज | Protein ~ प्रोटिन | Bone ~ हड्डी`}),
wk('Cell membrane and size ~ कोष झिल्ली र सूक्ष्मदर्शक','The membrane chooses what goes in and out. ~ झिल्लीले के भित्र जाने, के बाहिर आउने छान्छ।','microscope',{m:[
 what([['Diffusion','विसरण',['Spreading from more to less','बढीबाट कमतिर फैलिनु']],['Osmosis','परासरण',['Water moving through a membrane','झिल्लीबाट पानी सर्नु']],['Active transport','सक्रिय परिवहन',['Moving things using energy','ऊर्जा लगाएर सार्नु']],['Endocytosis','इन्डोसाइटोसिस',['Taking a big thing in','ठुलो वस्तु भित्र लिनु']]]),
 ()=>{const e=pick([5,10,15]),o=pick([4,10,40,100]);return n([`Eyepiece ×${e}, objective ×${o}. What is the total magnification?`,`नेत्र लेन्स ×${e}, वस्तु लेन्स ×${o}। जम्मा आवर्धन कति?`],e*o,[e,o,10],[`${e} × ${o} = ${e*o}`],'microscope',x=>`×${x}`)},
 ()=>{const k=R(2,90);return n([`How many micrometres are in ${k} mm?`,`${k} मिमिमा कति माइक्रोमिटर हुन्छ?`],k*1000,[1000,k*100,500],[`${k} × 1000 = ${k*1000}`],'straight-ruler',x=>`${x} µm`)}],f:`
The picture of the cell membrane by Singer and Nicolson is the... ~ सिङ्गर र निकल्सनको कोष झिल्लीको नमुनालाई के भन्छन्? || Fluid mosaic model ~ फ्लुइड मोजाइक नमुना | Plum pudding model ~ प्लम पुडिङ नमुना | Double helix ~ दोहोरो घुम्ती
The membrane is made mostly of proteins and... ~ झिल्ली प्रोटिन र अरू केले बनेको हुन्छ? || Phospholipids ~ फस्फोलिपिड | Starch ~ स्टार्च | Iron ~ फलाम
A raisin in plain water swells because of... ~ किसमिस पानीमा फुल्नुको कारण के हो? |grapes| Osmosis ~ परासरण | Magnetism ~ चुम्बकत्व | Digestion ~ पाचन
A plant cell in very salty water... ~ धेरै नुनिलो पानीमा बिरुवाको कोष... |salt| Shrinks inside its wall ~ भित्तामुनि खुम्चिन्छ | Bursts ~ फुट्छ | Turns to stone ~ ढुङ्गा हुन्छ
A red blood cell in pure water... ~ शुद्ध पानीमा रातो रक्तकोष... |drop-of-blood| Swells and bursts ~ फुलेर फुट्छ | Shrinks ~ खुम्चिन्छ | Stays the same ~ उस्तै रहन्छ`}),
wk('Mitosis and meiosis ~ माइटोसिस र मियोसिस','Mitosis: 2 same cells. Meiosis: 4 cells with half the chromosomes. ~ माइटोसिस: 2 उस्तै कोष। मियोसिस: आधा क्रोमोजोमका 4 कोष।','dna',{m:[
 pairs([['Prophase','प्रोफेज',['Chromosomes become visible','क्रोमोजोम देखिन थाल्छन्']],['Metaphase','मेटाफेज',['Line up in the middle','बीचमा लाम लाग्छन्']],['Anaphase','एनाफेज',['Pulled to the two ends','दुई छेउतिर तानिन्छन्']],['Telophase','टेलोफेज',['Two new nuclei form','दुई नयाँ न्युक्लियस बन्छन्']]],e=>`What happens in ${e.toLowerCase()}?`,k=>`${k}मा के हुन्छ?`,'dna'),
 ()=>{const k=R(2,24)*2;return n([`A cell with ${k} chromosomes does meiosis. How many are in each new cell?`,`${k} क्रोमोजोम भएको कोषमा मियोसिस भयो। हरेक नयाँ कोषमा कति?`],k/2,[1,2,k/2],[`${k} ÷ 2 = ${k/2}`],'dna')},
 ()=>{const k=R(2,24)*2;return n([`A cell with ${k} chromosomes does mitosis. How many are in each new cell?`,`${k} क्रोमोजोम भएको कोषमा माइटोसिस भयो। हरेक नयाँ कोषमा कति?`],k,[k/2,2,1],[['Mitosis keeps the number.','माइटोसिसमा संख्या उही रहन्छ।']],'dna')},
 ()=>{const k=R(2,7);return n([`One cell does mitosis ${k} times over. How many cells are there?`,`एउटा कोष ${k} पटक माइटोसिसले विभाजन भयो। कति कोष भए?`],2**k,[2,k,4],[`2${'⁰¹²³⁴⁵⁶⁷'[k]} = ${2**k}`],'petri-dish')}],s:`
Where does mitosis take place? ~ माइटोसिस हुने ठाउँ कुन हो? | A growing root tip ~ बढिरहेको जराको टुप्पो, Healing skin ~ निको हुँदै गरेको छाला, A growing baby ~ बढ्दो बच्चाको शरीर | Growth and repair need same cells. ~ वृद्धि र मर्मतलाई उस्तै कोष चाहिन्छ।
Where does meiosis take place? ~ मियोसिस हुने ठाउँ कुन हो? | Testis ~ अण्डकोष, Ovary ~ अण्डाशय, Anther of a flower ~ फूलको परागकोष | Sex cells need half the number. ~ प्रजनन कोषलाई आधा संख्या चाहिन्छ।`,f:`
In which phase is DNA copied? ~ DNA कुन चरणमा दोहोरिन्छ? || S phase ~ S चरण | M phase ~ M चरण | G₁ phase ~ G₁ चरण
Pieces are swapped between chromosomes in... ~ क्रोमोजोमबीच टुक्रा साटिने काम कहाँ हुन्छ? || Prophase I of meiosis ~ मियोसिसको प्रोफेज I | Mitosis metaphase ~ माइटोसिसको मेटाफेज | Telophase ~ टेलोफेज
Why is crossing over useful? ~ क्रसिङ ओभर किन उपयोगी छ? || It makes children differ ~ सन्तानमा विविधता ल्याउँछ | It makes cells big ~ कोष ठुलो बनाउँछ | It stops growth ~ वृद्धि रोक्छ`}),
wk('Naming and sorting life ~ वर्गीकरण र नामकरण','Kingdom, phylum, class, order, family, genus, species. ~ जगत्, फाइलम, वर्ग, गण, कुल, वंश, जाति।','card-index-dividers',{m:[
 pairs([['Human','मान्छे',['Homo sapiens','HOMO SAPIENS']],['Rice','धान',['Oryza sativa','ORYZA SATIVA']],['Pea','केराउ',['Pisum sativum','PISUM SATIVUM']],['Mustard','तोरी',['Brassica campestris','BRASSICA CAMPESTRIS']],['Common toad','खसखसे भ्यागुतो',['Bufo bufo','BUFO BUFO']]],e=>`What is the scientific name of ${e.toLowerCase()}?`,k=>`${k}को वैज्ञानिक नाम के हो?`),
 pairs([['Monera','मोनेरा',['Bacteria','जीवाणु']],['Protista','प्रोटिस्टा',['Amoeba','अमिबा']],['Mycota','माइकोटा',['Mushroom','च्याउ']],['Plantae','प्लान्टी',['Pine tree','सल्ला']],['Animalia','एनिमेलिया',['Tiger','बाघ']]],e=>`Which one belongs to kingdom ${e}?`,k=>`${k} जगत्मा पर्ने कुन हो?`),
 ()=>{const L=[['Kingdom','जगत्'],['Phylum','फाइलम'],['Class','वर्ग'],['Order','गण'],['Family','कुल'],['Genus','वंश'],['Species','जाति']],i=R(0,5);return q([`Which rank comes just below ${L[i][0].toLowerCase()}?`,`${L[i][1]}को ठिक तल कुन तह आउँछ?`],L[i+1],shuf(L.filter((_,j)=>j!==i&&j!==i+1)).slice(0,2),[[`${L[i][0]}, then ${L[i+1][0].toLowerCase()}.`,`${L[i][1]}, अनि ${L[i+1][1]}।`]],'card-index-dividers')}],f:`
Who started the two-part naming system? ~ दुई भागको नामकरण पद्धति कसले सुरु गरे? || Linnaeus ~ लिनियस | Darwin ~ डार्विन | Whittaker ~ ह्विटेकर
Who gave the five kingdom system? ~ पाँच जगत् वर्गीकरण कसले दिए? || Whittaker ~ ह्विटेकर | Linnaeus ~ लिनियस | Hooke ~ हुक
In Homo sapiens, “Homo” is the... ~ HOMO SAPIENS मा HOMO के हो? || Genus ~ वंश | Species ~ जाति | Family ~ कुल
Which way is right? ~ सही लेखाइ कुन हो? || Mangifera indica ~ MANGIFERA INDICA (ढल्केको अक्षर) | mangifera Indica ~ वंश सानो, जाति ठुलो अक्षरले | Indica only ~ जाति मात्र`}),
wk('Fungi ~ ढुसी जगत्','No chlorophyll. They feed on dead or living things. ~ क्लोरोफिल हुँदैन। मरेका वा जीवित वस्तुबाट खाना लिन्छन्।','mushroom',{m:[
 pairs([['Yeast','इस्ट',['Budding','मुना हालेर']],['Mucor','म्युकर',['Spores in a sporangium','स्पोरान्जियमका बीजाणु']],['Mushroom','च्याउ',['Spores on gills','गिलका बीजाणु']]],e=>`How does ${e.toLowerCase()} mainly make more of itself?`,k=>`${k} मुख्यतः कसरी बढ्छ?`,'mushroom'),
 pairs([['Penicillium','पेनिसिलियम',['Makes an antibiotic','एन्टिबायोटिक दिन्छ']],['Yeast','इस्ट',['Raises bread','पाउरोटी फुलाउँछ']],['Mucor','म्युकर',['Bread mould','पाउरोटीको ढुसी']],['Puccinia','पक्सिनिया',['Rust of wheat','गहुँको सिन्दुरे रोग']]],e=>`What is ${e} known for?`.replace('Yeast','yeast'),k=>`${k} केका लागि चिनिन्छ?`)],f:`
What is the fungal cell wall made of? ~ ढुसीको कोष भित्ता केले बनेको हुन्छ? |mushroom| Chitin ~ काइटिन | Cellulose ~ सेलुलोज | Bone ~ हड्डी
The thread-like body of a fungus is called... ~ ढुसीको धागोजस्तो शरीरलाई के भन्छन्? || Mycelium ~ माइसेलियम | Root ~ जरा | Stem ~ डाँठ
One single fungal thread is a... ~ ढुसीको एउटा धागोलाई के भन्छन्? || Hypha ~ हाइफा | Petal ~ पत्रदल | Vein ~ नसा
A fungus living on dead bread is a... ~ सडेको पाउरोटीमा बस्ने ढुसीलाई के भन्छन्? |bread| Saprophyte ~ मृतोपजीवी | Parasite ~ परजीवी | Producer ~ उत्पादक
Yeast turns sugar into alcohol and... ~ इस्टले चिनीलाई अल्कोहल र केमा बदल्छ? |bread| Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Salt ~ नुन
Who discovered penicillin? ~ पेनिसिलिन कसले पत्ता लगाए? |pill| Alexander Fleming ~ अलेक्जेन्डर फ्लेमिङ | Louis Pasteur ~ लुई पास्चर | Edward Jenner ~ एडवर्ड जेनर
Which fungal thing in Nepal’s high hills is sold as medicine? ~ नेपालको उच्च हिमालमा पाइने औषधीय ढुसी कुन हो? |snow-capped-mountain| Yarsagumba ~ यार्सागुम्बा | Marigold ~ सयपत्री | Titepati ~ तितेपाती
Why must you never eat an unknown wild mushroom? ~ नचिनेको जङ्गली च्याउ किन खानु हुँदैन? |skull| It may be deadly ~ ज्यान जान सक्छ | It is too sweet ~ धेरै गुलियो हुन्छ | It is noisy ~ आवाज आउँछ
The umbrella top of a mushroom is the... ~ च्याउको छातीजस्तो भागलाई के भन्छन्? |mushroom| Pileus (cap) ~ पाइलियस | Stipe ~ स्टाइप | Annulus ~ एनुलस
Fungi and tree roots helping each other is... ~ ढुसी र रुखको जराको साझेदारीलाई के भन्छन्? |deciduous-tree| Mycorrhiza ~ माइकोराइजा | Lichen ~ लाइकेन | Pollen ~ पराग`}),
wk('Lichens and algae ~ लाइकेन र लेउ','A lichen is a fungus and an alga living as one. ~ लाइकेन भनेको ढुसी र लेउ मिलेर बसेको जीव हो।','rock',{m:[
 pairs([['Crustose','क्रस्टोज',['Flat crust on rock','ढुङ्गामा टाँसिएको पाप्रा']],['Foliose','फोलिओज',['Like small leaves','स साना पातजस्तो']],['Fruticose','फ्रुटिकोज',['Like a little bush','सानो झाडीजस्तो']]],e=>`What does a ${e.toLowerCase()} lichen look like?`,k=>`${k} लाइकेन कस्तो देखिन्छ?`,'rock'),
 pairs([['Green algae','हरियो लेउ',['Spirogyra','स्पाइरोगाइरा']],['Brown algae','खैरो लेउ',['Sargassum','सार्गासम']],['Red algae','रातो लेउ',['Polysiphonia','पोलिसाइफोनिया']]],e=>`Which one is an example of ${e.toLowerCase()}?`,k=>`${k}को उदाहरण कुन हो?`)],f:`
In a lichen, who makes the food? ~ लाइकेनमा खाना कसले बनाउँछ? || The alga ~ लेउले | The fungus ~ ढुसीले | The rock ~ ढुङ्गाले
In a lichen, what does the fungus give? ~ लाइकेनमा ढुसीले के दिन्छ? || Shelter and water ~ आश्रय र पानी | Food from light ~ प्रकाशबाट खाना | Seeds ~ बीउ
Lichens growing well tell us the air is... ~ लाइकेन राम्ररी उम्रेको ठाउँको हावा कस्तो हुन्छ? |wind-face| Clean ~ सफा | Full of SO₂ ~ SO₂ ले भरिएको | Very dirty ~ धेरै फोहोर
First living things on bare rock are often... ~ नाङ्गो ढुङ्गामा सबैभन्दा पहिले प्रायः के उम्रन्छ? |rock| Lichens ~ लाइकेन | Mango trees ~ आँप | Grass ~ घाँस
The chloroplast of Spirogyra is shaped like a... ~ स्पाइरोगाइराको क्लोरोप्लास्ट कस्तो आकारको हुन्छ? |ribbon| Spiral ribbon ~ घुमेको फित्ता | Star ~ तारा | Ball ~ बल
Spirogyra feels slippery because of... ~ स्पाइरोगाइरा चिप्लो किन हुन्छ? || Mucilage around it ~ वरिपरिको म्युसिलेज | Oil ~ तेल | Soap ~ साबुन
Spirogyra joining side by side to reproduce is... ~ दुई स्पाइरोगाइरा जोडिएर प्रजनन गर्नुलाई के भन्छन्? || Conjugation ~ कन्जुगेसन | Budding ~ मुना हाल्ने | Grafting ~ कलमी
Spirogyra breaking into pieces that grow is... ~ स्पाइरोगाइरा टुक्रिएर नयाँ बन्नुलाई के भन्छन्? || Fragmentation ~ खण्डीकरण | Fertilisation ~ निषेचन | Pollination ~ परागसेचन
Agar, used for growing germs in labs, comes from... ~ प्रयोगशालामा प्रयोग हुने अगर केबाट आउँछ? |petri-dish| Red algae ~ रातो लेउ | Cow milk ~ गाईको दुध | Pine ~ सल्ला
Algae make a large part of the Earth’s... ~ लेउले पृथ्वीको ठुलो भाग के बनाउँछ? |globe-showing-asia-australia| Oxygen ~ अक्सिजन | Iron ~ फलाम | Sand ~ बालुवा
Litmus, used to test acids, comes from... ~ अम्ल जाँच्ने लिटमस केबाट आउँछ? || Lichens ~ लाइकेन | Coal ~ कोइला | Fish ~ माछा`}),
wk('Mosses and ferns ~ मस र उन्यु','Mosses have no vessels. Ferns have vessels but no seeds. ~ मसमा नली हुँदैन। उन्युमा नली हुन्छ, बीउ हुँदैन।','shamrock',{s:`
Which is true of mosses? ~ मसबारे सही कुन हो? | Rhizoids in place of roots ~ जराको सट्टा मूलाङ्ग, No vessels ~ नली हुँदैन, Main plant is the gametophyte ~ मुख्य बिरुवा गेमेटोफाइट | Mosses are bryophytes. ~ मस ब्रायोफाइटा हो।
Which is true of ferns? ~ उन्युबारे सही कुन हो? | True roots and stems ~ साँचो जरा र डाँठ, Vessels for water ~ पानी बोक्ने नली, Main plant is the sporophyte ~ मुख्य बिरुवा स्पोरोफाइट | Ferns are pteridophytes. ~ उन्यु टेरिडोफाइटा हो।`,f:`
Bryophytes are called the amphibians of plants because... ~ ब्रायोफाइटालाई वनस्पतिको उभयचर किन भनिन्छ? |frog| They need water to reproduce ~ प्रजननलाई पानी चाहिन्छ | They jump ~ उफ्रन्छन् | They eat insects ~ किरा खान्छन्
Brown dots under a fern leaf are... ~ उन्युको पातमुनिका खैरा थोप्ला के हुन्? || Sori with spores ~ बीजाणु भएका सोरस | Insect eggs ~ किराका फुल | Dirt ~ मैलो
Young fern leaves are coiled. This is... ~ उन्युका कलिला पात बेरिएका हुन्छन्। यसलाई के भन्छन्? || Circinate vernation ~ सर्सिनेट भर्नेसन | Rusting ~ खिया | Wilting ~ ओइलाउनु
The heart-shaped small stage of a fern is the... ~ उन्युको मुटु आकारको सानो अवस्थालाई के भन्छन्? |red-heart| Prothallus ~ प्रोथालस | Seed ~ बीउ | Cone ~ कोन
Which fern shoot do Nepali people cook as a vegetable? ~ नेपालमा तरकारी खाइने उन्युको मुना कुन हो? |green-salad| Niuro ~ निउरो | Isabgol ~ इसबगोल | Tea ~ चिया
In moss, the male part is the... ~ मसमा नर अङ्ग कुन हो? || Antheridium ~ एन्थेरिडियम | Archegonium ~ आर्केगोनियम | Stigma ~ स्टिग्मा
In moss, the female part is the... ~ मसमा पोथी अङ्ग कुन हो? || Archegonium ~ आर्केगोनियम | Antheridium ~ एन्थेरिडियम | Anther ~ परागकोष
A liverwort common on wet walls is... ~ ओसिलो भित्तामा पाइने लिभरवर्ट कुन हो? |droplet| Marchantia ~ मार्केन्सिया | Pinus ~ सल्ला | Yeast ~ इस्ट
Peat moss is good in gardens because it... ~ पिट मस बगैँचामा किन राम्रो हुन्छ? |potted-plant| Holds a lot of water ~ धेरै पानी राख्छ | Kills plants ~ बिरुवा मार्छ | Shines at night ~ राति चम्किन्छ
Swapping between two body forms in a life cycle is... ~ जीवनचक्रमा दुई रूप पालैपालो आउनुलाई के भन्छन्? |counterclockwise-arrows-button| Alternation of generations ~ पुस्ता एकान्तरण | Digestion ~ पाचन | Evolution ~ क्रमविकास`}),
wk('Pine and flowering plants ~ सल्ला र फूल फुल्ने बिरुवा','Pine has naked seeds. A flower hides its seeds in a fruit. ~ सल्लाको बीउ नाङ्गो हुन्छ। फूल फुल्नेको बीउ फलभित्र हुन्छ।','evergreen-tree',{m:[
 pairs([['Carrot','गाजर',['Root','जरा']],['Ginger','अदुवा',['Stem (rhizome)','डाँठ (राइजोम)']],['Potato','आलु',['Stem (tuber)','डाँठ (ट्युबर)']],['Onion','प्याज',['Leaf bases (bulb)','पातको फेद (बल्ब)']]],e=>`Which part of the plant is a ${e.toLowerCase()}?`.replace('a onion','an onion').replace('a ginger','ginger'),k=>`${k} बिरुवाको कुन भाग हो?`,'carrot'),
 pairs([['Calyx','क्यालिक्स',['Sepals that protect the bud','कोपिला जोगाउने हरियो पत्र']],['Corolla','कोरोला',['Bright petals','रङ्गीन पत्रदल']],['Androecium','एन्ड्रोसियम',['Male part','नर भाग']],['Gynoecium','गाइनोसियम',['Female part','पोथी भाग']]],e=>`What is the ${e.toLowerCase()} of a flower?`,k=>`फूलको ${k} के हो?`,'hibiscus')],s:`
Which is true of monocots? ~ एकदलीबारे सही कुन हो? | One seed leaf ~ एउटा बीजपत्र, Parallel veins ~ समानान्तर नसा, Fibrous roots ~ झुप्पे जरा | Rice and maize are monocots. ~ धान र मकै एकदली हुन्।
Which is true of dicots? ~ दुईदलीबारे सही कुन हो? | Two seed leaves ~ दुई बीजपत्र, Net-like veins ~ जालीदार नसा, A main tap root ~ मुख्य जरा | Pea and mustard are dicots. ~ केराउ र तोरी दुईदली हुन्।`,f:`
How is pine pollen carried? ~ सल्लाको पराग केले बोक्छ? |wind-face| By wind ~ हावाले | By bees ~ मौरीले | By fish ~ माछाले
Pine pollen can float far because it has... ~ सल्लाको पराग टाढा उड्न किन सक्छ? || Two air wings ~ दुई हावाका पखेटा | An engine ~ इन्जिन | Sticky legs ~ टाँसिने खुट्टा
Which living fossil is a gymnosperm? ~ जीवित जीवाश्म भनिने नग्नबीजी कुन हो? || Cycas ~ साइकस | Rose ~ गुलाफ | Rice ~ धान
Pine needles are thin so that they... ~ सल्लाका पात सियोजस्ता किन हुन्छन्? |evergreen-tree| Lose little water ~ पानी कम गुमाउन | Catch fish ~ माछा समात्न | Look sharp ~ तिखो देखिन`}),
wk('Plant families ~ बिरुवाका कुल','Look at petals, stamens and fruit. ~ पत्रदल, पुङ्केसर र फल हेर।','sunflower',{m:[
 pairs([['Mustard','तोरी',['Brassicaceae','ब्रासिकेसी']],['Pea','केराउ',['Fabaceae','फाबेसी']],['Potato','आलु',['Solanaceae','सोलानेसी']],['Onion','प्याज',['Liliaceae','लिलिएसी']]],e=>`Which family does ${e.toLowerCase()} belong to?`,k=>`${k} कुन कुलमा पर्छ?`),
 pairs([['Brassicaceae','ब्रासिकेसी',['Four petals in a cross','क्रसजस्तो चार पत्रदल']],['Fabaceae','फाबेसी',['Butterfly-like flower','पुतलीजस्तो फूल']],['Solanaceae','सोलानेसी',['Five joined petals, berry fruit','पाँच जोडिएका पत्रदल, बेरी फल']],['Liliaceae','लिलिएसी',['Six tepals, parallel veins','छ टेपल, समानान्तर नसा']]],e=>`What marks the family ${e}?`,k=>`${k} कुलको चिनारी के हो?`,'blossom'),
 pairs([['Brassicaceae','ब्रासिकेसी',['Siliqua','सिलिक्वा']],['Fabaceae','फाबेसी',['Pod (legume)','कोसा']],['Solanaceae','सोलानेसी',['Berry','बेरी']]],e=>`What fruit has the family ${e}?`,k=>`${k} कुलको फल कस्तो हुन्छ?`,'pea-pod')],s:`
Which one is in Solanaceae? ~ सोलानेसी कुलमा पर्ने कुन हो? | Tomato ~ गोलभेँडा, Chilli ~ खुर्सानी, Brinjal ~ भन्टा, Potato ~ आलु | They have joined petals and berries. ~ जोडिएका पत्रदल र बेरी फल हुन्छ।
Which one is in Fabaceae? ~ फाबेसी कुलमा पर्ने कुन हो? | Pea ~ केराउ, Bean ~ सिमी, Soybean ~ भटमास, Lentil ~ मुसुरो | They have pods. ~ कोसा हुन्छ।
Which one is in Brassicaceae? ~ ब्रासिकेसी कुलमा पर्ने कुन हो? | Mustard ~ तोरी, Radish ~ मुला, Cabbage ~ बन्दा, Cauliflower ~ काउली | They have four petals in a cross. ~ क्रसजस्तो चार पत्रदल हुन्छ।`,f:`
How many stamens has a mustard flower? ~ तोरीको फूलमा कति पुङ्केसर हुन्छन्? || 6 (2 short, 4 long) ~ 6 (2 छोटा, 4 लामा) | 3 | 20
Stamens in the pea flower are mostly in groups of... ~ केराउको फूलमा पुङ्केसर कसरी मिलेका हुन्छन्? || 9 + 1 | 5 + 5 | 3 + 3
In a floral formula, G with a line under it means the ovary is... ~ पुष्प सूत्रमा G मुनि धर्को भए अण्डाशय कस्तो हुन्छ? || Superior ~ माथिल्लो | Inferior ~ तल्लो | Not there ~ नभएको`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Bacteria ~ मोनेरा र जीवाणु','One cell, no true nucleus. Some harm, most help. ~ एक कोष, वास्तविक न्युक्लियस छैन। केही हानिकारक, धेरै उपयोगी।','microbe',{m:[
 pairs([['Coccus','कोकस',['Round','गोलो']],['Bacillus','बेसिलस',['Rod','लट्ठी']],['Spirillum','स्पिरिलम',['Spiral','घुमेको']],['Vibrio','भिब्रियो',['Comma','अल्पविराम']]],e=>`What shape is a ${e.toLowerCase()}?`,k=>`${k} जीवाणु कस्तो आकारको हुन्छ?`,'microbe')],s:`
Which illness is caused by bacteria? ~ जीवाणुले गराउने रोग कुन हो? | Tuberculosis ~ क्षयरोग, Cholera ~ हैजा, Typhoid ~ टाइफाइड, Tetanus ~ धनुष्टङ्कार | Antibiotics can fight it. ~ एन्टिबायोटिकले काम गर्छ।
Which illness is caused by a virus? ~ भाइरसले गराउने रोग कुन हो? | Measles ~ दादुरा, Rabies ~ रेबिज, Polio ~ पोलियो, Dengue ~ डेङ्गु | Antibiotics do not work on it. ~ एन्टिबायोटिकले काम गर्दैन।`,f:`
Bacteria that stay purple in the Gram test are... ~ ग्राम परीक्षणमा बैजनी रहने जीवाणु कुन हुन्? || Gram positive ~ ग्राम पोजिटिभ | Gram negative ~ ग्राम नेगेटिभ | Dead ~ मरेका
Bacteria that turn pink in the Gram test are... ~ ग्राम परीक्षणमा गुलाबी हुने जीवाणु कुन हुन्? || Gram negative ~ ग्राम नेगेटिभ | Gram positive ~ ग्राम पोजिटिभ | Fungi ~ ढुसी
Most bacteria multiply by... ~ धेरैजसो जीवाणु कसरी बढ्छन्? || Splitting in two ~ दुई भागमा टुक्रिएर | Seeds ~ बीउले | Eggs ~ फुलले
Which bacteria turn milk into curd? ~ दुधलाई दही बनाउने जीवाणु कुन हो? |glass-of-milk| Lactobacillus ~ ल्याक्टोबेसिलस | Vibrio ~ भिब्रियो | Rhizobium ~ राइजोबियम
Nostoc is a kind of... ~ नोस्टक के हो? || Cyanobacteria ~ साइनोब्याक्टेरिया | Fern ~ उन्यु | Virus ~ भाइरस
What does the heterocyst of Nostoc do? ~ नोस्टकको हेटेरोसिस्टले के गर्छ? || Fixes nitrogen ~ नाइट्रोजन स्थिर गर्छ | Makes flowers ~ फूल फुलाउँछ | Digests iron ~ फलाम पचाउँछ
The bacterial cell wall is made of... ~ जीवाणुको कोष भित्ता केले बन्छ? || Peptidoglycan ~ पेप्टिडोग्लाइकन | Chitin ~ काइटिन | Cellulose ~ सेलुलोज
A small ring of extra DNA in bacteria is a... ~ जीवाणुमा हुने थप सानो DNA घेरालाई के भन्छन्? |dna| Plasmid ~ प्लास्मिड | Petal ~ पत्रदल | Spore ~ बीजाणु
Why should you finish the full course of antibiotics? ~ एन्टिबायोटिक किन पूरा मात्रा खानुपर्छ? |pill| So no strong germs survive ~ बलिया किटाणु नबाँचून् भनेर | To taste it ~ स्वाद लिन | To waste none ~ खेर नफाल्न`}),
wk('Viruses ~ भाइरस','A bit of DNA or RNA in a protein coat. It comes alive only inside a cell. ~ प्रोटिनको खोलभित्र DNA वा RNA। कोषभित्र मात्र सक्रिय।','microbe',{f:`
A virus is made of a protein coat and... ~ भाइरस प्रोटिनको खोल र केले बनेको हुन्छ? |dna| DNA or RNA ~ DNA वा RNA | Bone ~ हड्डी | Chlorophyll ~ क्लोरोफिल
The protein coat of a virus is the... ~ भाइरसको प्रोटिन खोललाई के भन्छन्? || Capsid ~ क्याप्सिड | Calyx ~ क्यालिक्स | Capsule of moss ~ मसको क्याप्सुल
Where can a virus multiply? ~ भाइरस कहाँ मात्र बढ्न सक्छ? || Only inside a living cell ~ जीवित कोषभित्र मात्र | In dry sand ~ सुक्खा बालुवामा | In pure water ~ शुद्ध पानीमा
A virus that attacks bacteria is a... ~ जीवाणुलाई आक्रमण गर्ने भाइरसलाई के भन्छन्? || Bacteriophage ~ ब्याक्टेरियोफेज | Fungus ~ ढुसी | Lichen ~ लाइकेन
HIV attacks which part of us? ~ HIV ले हाम्रो के मा आक्रमण गर्छ? |ribbon| Immune cells ~ प्रतिरक्षा कोष | Hair ~ कपाल | Teeth ~ दाँत
How is HIV NOT passed on? ~ HIV कसरी सर्दैन? |handshake| By shaking hands ~ हात मिलाएर | By shared needles ~ साझा सुईबाट | From mother to baby ~ आमाबाट बच्चामा
Which plant virus was found first? ~ पहिलो पटक भेटिएको बिरुवाको भाइरस कुन हो? |leaf-fluttering-in-wind| Tobacco mosaic virus ~ टोबाको मोजाइक भाइरस | Polio virus ~ पोलियो भाइरस | Rabies virus ~ रेबिज भाइरस
What protects us best from many viruses? ~ धेरै भाइरसबाट सबैभन्दा राम्ररी के ले जोगाउँछ? |syringe| Vaccines ~ खोप | Antibiotics ~ एन्टिबायोटिक | Sugar ~ चिनी
A dog bites you. What should you do first? ~ कुकुरले टोक्यो। सबैभन्दा पहिले के गर्ने? |dog| Wash with soap, then see a doctor ~ साबुनपानीले धोएर डाक्टरकहाँ जाने | Wait a month ~ एक महिना पर्खने | Put chilli on it ~ खुर्सानी लगाउने
Dengue is spread by... ~ डेङ्गु केले सार्छ? |mosquito| Aedes mosquitoes ~ एडिस लामखुट्टे | Dirty shoes ~ फोहोर जुत्ता | Cold wind ~ चिसो हावा
Viruses seem non-living because outside a cell they... ~ कोषबाहिर भाइरस निर्जीवजस्तो किन हुन्छ? || Do nothing, like crystals ~ क्रिस्टलजस्तै निष्क्रिय हुन्छ | Eat a lot ~ धेरै खान्छ | Grow tall ~ अग्लिन्छ
In the lytic cycle, the host cell... ~ लाइटिक चक्रमा आश्रय कोष... || Bursts ~ फुट्छ | Grows wings ~ पखेटा पलाउँछ | Is healed ~ निको हुन्छ
COVID-19 is caused by a... ~ कोभिड 19 केले गराउँछ? |face-with-medical-mask| Coronavirus ~ कोरोना भाइरस | Bacterium ~ जीवाणु | Fungus ~ ढुसी`}),
wk('Biotechnology ~ जैविक प्रविधि','Use living things to make useful things. ~ जीव प्रयोग गरी उपयोगी चीज बनाउने काम।','test-tube',{m:[
 pairs([['Insulin','इन्सुलिन',['Bacteria with a human gene','मानव जिन राखिएको जीवाणु']],['Bread','पाउरोटी',['Yeast','इस्ट']],['Curd','दही',['Lactobacillus','ल्याक्टोबेसिलस']],['Penicillin','पेनिसिलिन',['A mould','ढुसी']]],e=>`What living helper makes ${e.toLowerCase()}?`,k=>`${k} बनाउन कुन जीवले मद्दत गर्छ?`),
 what([['Tissue culture','तन्तु प्रवर्धन',['Growing plants from a few cells','केही कोषबाट बिरुवा उमार्नु']],['Genetic engineering','आनुवंशिक इन्जिनियरिङ',['Moving a gene to another living thing','एक जीवको जिन अर्कोमा सार्नु']],['Vaccine','खोप',['Teaches the body to fight a germ','शरीरलाई किटाणुसँग लड्न सिकाउँछ']],['Fermentation','किण्वन',['Microbes change sugar to other things','सूक्ष्मजीवले चिनीलाई अरू चीजमा बदल्नु']]])],f:`
Which tool cuts DNA at a chosen place? ~ DNA लाई छानिएको ठाउँमा काट्ने साधन कुन हो? |scissors| Restriction enzyme ~ रेस्ट्रिक्सन इन्जाइम | Steel knife ~ स्टिलको चक्कु | Salt ~ नुन
Which tool joins pieces of DNA? ~ DNA का टुक्रा जोड्ने के हो? |link| Ligase ~ लाइगेज | Lipase ~ लाइपेज | Glue stick ~ ग्लु स्टिक
A vector in gene work is something that... ~ जिन प्रविधिमा भेक्टर भनेको के हो? || Carries the gene into a cell ~ जिन कोषसम्म बोक्ने वाहक | Has only size ~ मान मात्र हुने | Kills genes ~ जिन मार्ने
Which banana plants in Nepal come from labs? ~ नेपालमा प्रयोगशालाबाट आउने केराका बिरुवा कसरी बन्छन्? |banana| Tissue culture ~ तन्तु प्रवर्धनबाट | Painting ~ रङ लगाएर | Freezing ~ जमाएर
Biofertilisers help farmers by... ~ जैविक मलले किसानलाई कसरी मद्दत गर्छ? |farmer| Adding nitrogen naturally ~ प्राकृतिक रूपमा नाइट्रोजन थप्छ | Killing the soil ~ माटो मार्छ | Stopping rain ~ पानी रोक्छ
Sewage is cleaned with the help of... ~ ढलको पानी सफा गर्न केले मद्दत गर्छ? |potable-water| Microbes ~ सूक्ष्मजीव | Gold ~ सुन | Plastic ~ प्लास्टिक`}),
wk('Ecosystems and energy ~ पारिस्थितिक प्रणाली र ऊर्जा','Only about 10% of energy goes up to the next level. ~ माथिल्लो तहमा करिब 10% ऊर्जा मात्र पुग्छ।','sun',{m:[
 ()=>{const k=R(1,9),p=R(1,3);const e=k*10**p*10;return n([`Plants hold ${e*10} J. About how much reaches the animals that eat them?`,`बिरुवामा ${e*10} जुल ऊर्जा छ। शाकाहारीमा करिब कति पुग्छ?`],e,[e/10,e/2,e*2],[`${e*10} × 10% = ${e}`],'herb',J2)},
 ()=>{const k=R(1,9);return n([`Plants hold ${k*1000} J. About how much reaches a snake that eats frogs that eat insects that eat plants?`,`बिरुवामा ${k*1000} जुल छ। बिरुवा, किरा, भ्यागुतो, सर्प: सर्पमा करिब कति पुग्छ?`],k,[1,10,k],[`${k*1000} → ${k*100} → ${k*10} → ${k}`],'snake',J2)},
 ()=>{const L=[['Grass','घाँस'],['Grasshopper','फट्याङ्ग्रा'],['Frog','भ्यागुतो'],['Snake','सर्प'],['Eagle','चिल']],i=R(0,3);return q([`Grass, grasshopper, frog, snake, eagle. Who eats the ${L[i][0].toLowerCase()}?`,`घाँस, फट्याङ्ग्रा, भ्यागुतो, सर्प, चिल। ${L[i][1]}लाई कसले खान्छ?`],L[i+1],shuf(L.filter((_,j)=>j!==i+1&&j!==i)).slice(0,2),[[`${L[i][0]} → ${L[i+1][0].toLowerCase()}`,`${L[i][1]} → ${L[i+1][1]}`]],'eagle')}],s:`
Which one is a producer? ~ उत्पादक कुन हो? | Grass ~ घाँस, Algae ~ लेउ, Maize ~ मकै | It makes its own food. ~ आफ्नो खाना आफैँ बनाउँछ।
Which one is a decomposer? ~ विघटक कुन हो? | Bacteria ~ जीवाणु, Mushroom ~ च्याउ | It breaks down dead things. ~ मरेका वस्तु गलाउँछ।
Which one is a consumer? ~ उपभोक्ता कुन हो? | Deer ~ मृग, Tiger ~ बाघ, Goat ~ बाख्रा | It eats other living things. ~ अरू जीव खान्छ।`,f:`
The pyramid of energy is always... ~ ऊर्जाको पिरामिड सधैँ कस्तो हुन्छ? || Upright ~ सुल्टो | Upside down ~ उल्टो | Round ~ गोलो
Many food chains joined make a... ~ धेरै खाद्य शृङ्खला जोडिएर के बन्छ? |spider-web| Food web ~ खाद्य जाल | Pyramid ~ पिरामिड | Biome ~ बायोम
Who first used the word ecosystem? ~ इकोसिस्टम शब्द पहिले कसले प्रयोग गरे? || Tansley ~ ट्यान्सले | Darwin ~ डार्विन | Hooke ~ हुक`}),
wk('Cycles in nature ~ प्रकृतिका चक्र','Carbon and nitrogen are used again and again. ~ कार्बन र नाइट्रोजन बारम्बार प्रयोग हुन्छन्।','recycling-symbol',{m:[
 pairs([['Nitrogen fixation','नाइट्रोजन स्थिरीकरण',['N₂ becomes ammonia','N₂ बाट अमोनिया']],['Nitrification','नाइट्रिफिकेसन',['Ammonia becomes nitrate','अमोनियाबाट नाइट्रेट']],['Denitrification','डिनाइट्रिफिकेसन',['Nitrate becomes N₂','नाइट्रेटबाट N₂']],['Ammonification','अमोनिफिकेसन',['Dead matter becomes ammonia','मरेका वस्तुबाट अमोनिया']]],e=>`What happens in ${e.toLowerCase()}?`,k=>`${k}मा के हुन्छ?`,'counterclockwise-arrows-button'),
 pairs([['Rhizobium','राइजोबियम',['Fixes nitrogen in bean roots','कोसेबालीको जरामा नाइट्रोजन स्थिर']],['Nitrosomonas','नाइट्रोसोमोनास',['Ammonia to nitrite','अमोनियाबाट नाइट्राइट']],['Nitrobacter','नाइट्रोब्याक्टर',['Nitrite to nitrate','नाइट्राइटबाट नाइट्रेट']],['Pseudomonas','स्युडोमोनास',['Nitrate to nitrogen gas','नाइट्रेटबाट नाइट्रोजन ग्यास']]],e=>`What does ${e} do?`,k=>`${k}ले के गर्छ?`,'microbe')],s:`
Which one puts carbon dioxide into the air? ~ हावामा कार्बन डाइअक्साइड थप्ने कुन हो? | Breathing ~ श्वासप्रश्वास, Burning wood ~ दाउरा बाल्नु, Rotting leaves ~ पात कुहिनु, Cars ~ गाडी | Carbon joins oxygen and goes out. ~ कार्बन अक्सिजनसँग मिलेर निस्कन्छ।
Which one takes carbon dioxide out of the air? ~ हावाबाट कार्बन डाइअक्साइड घटाउने कुन हो? | Photosynthesis ~ प्रकाश संश्लेषण, Growing forests ~ बढ्दो वन, Sea water ~ समुद्रको पानी | Carbon is taken in and stored. ~ कार्बन सोसिएर जम्मा हुन्छ।`,f:`
Why do farmers grow lentils between rice crops? ~ किसानले धानपछि मुसुरो किन लगाउँछन्? |sheaf-of-rice| They add nitrogen to soil ~ माटोमा नाइट्रोजन थप्छ | They cool the soil ~ माटो चिसो पार्छ | They bring rain ~ पानी ल्याउँछ
How does lightning help plants? ~ चट्याङले बिरुवालाई कसरी मद्दत गर्छ? |cloud-with-lightning| It turns N₂ into nitrates ~ N₂ लाई नाइट्रेट बनाउँछ | It waters them ~ पानी हाल्छ | It kills weeds ~ झार मार्छ
Coal and oil hold carbon from... ~ कोइला र तेलको कार्बन कहाँबाट आएको हो? |oil-drum| Living things of long ago ~ धेरै पहिलेका जीवबाट | The Moon ~ चन्द्रमाबाट | Last year’s rain ~ गत वर्षको पानीबाट`}),
wk('Fitting the place, changing the place ~ अनुकूलन र अनुक्रमण','Water, desert and salt each shape plants. ~ पानी, मरुभूमि र नुनले बिरुवालाई फरक बनाउँछन्।','cactus',{s:`
Which one belongs to a water plant? ~ जलीय बिरुवाको विशेषता कुन हो? | Air spaces inside ~ भित्र हावाका कोठा, Weak roots ~ कमजोर जरा, Broad floating leaves ~ फराकिला तैरिने पात | Floating is easy with air inside. ~ भित्र हावा भए तैरिन सजिलो हुन्छ।
Which one belongs to a desert plant? ~ मरुभूमिको बिरुवाको विशेषता कुन हो? | Leaves changed to spines ~ पात काँडामा बदलिएको, Thick waxy skin ~ बाक्लो मैनदार छाला, Very deep roots ~ धेरै गहिरो जरा | It must save water. ~ पानी जोगाउनुपर्छ।
Which one belongs to a salt marsh plant? ~ नुनिलो दलदलको बिरुवाको विशेषता कुन हो? | Breathing roots above the mud ~ हिलोमाथि आउने सास फेर्ने जरा, Seeds that sprout on the tree ~ रुखमै उम्रने बीउ | Salty mud has little air. ~ नुनिलो हिलोमा हावा कम हुन्छ।`,m:[
 pairs([['Hydrophyte','जलोद्भिद',['Lotus','कमल']],['Xerophyte','मरुद्भिद',['Cactus','सिउँडी']],['Mesophyte','समोद्भिद',['Mango','आँप']],['Halophyte','लवणोद्भिद',['Mangrove','म्यान्ग्रोभ']]],e=>`Which plant is a ${e.toLowerCase()}?`,k=>`${k} कुन बिरुवा हो?`,'potted-plant')],f:`
Slow change from bare land to forest is... ~ नाङ्गो जमिन बिस्तारै वन बन्नुलाई के भन्छन्? |deciduous-tree| Succession ~ अनुक्रमण | Digestion ~ पाचन | Erosion ~ भूक्षय
The last steady community in succession is the... ~ अनुक्रमणको अन्तिम स्थिर समुदायलाई के भन्छन्? || Climax ~ चरम समुदाय | Pioneer ~ अग्रगामी | Seed ~ बीउ
The first settlers on bare land are... ~ नाङ्गो जमिनमा सबैभन्दा पहिले आउनेलाई के भन्छन्? || Pioneers ~ अग्रगामी | Climax ~ चरम समुदाय | Carnivores ~ मांसाहारी
A pond slowly fills and becomes forest. This is a... ~ पोखरी पुरिएर वन बन्नु कस्तो अनुक्रमण हो? |water-wave| Hydrosere ~ हाइड्रोसियर | Lithosere ~ लिथोसियर | Desert ~ मरुभूमि
On bare rock, succession starts with... ~ नाङ्गो ढुङ्गामा अनुक्रमण केबाट सुरु हुन्छ? |rock| Lichens ~ लाइकेन | Oak trees ~ बाँझ | Rice ~ धान`}),
wk('When nature is out of balance ~ पारिस्थितिक असन्तुलन','Extra CO₂ warms the Earth. ~ बढी CO₂ ले पृथ्वी तताउँछ।','globe-showing-asia-australia',{f:`
Which gas is the main cause of the greenhouse effect rising? ~ हरितगृह प्रभाव बढाउने मुख्य ग्यास कुन हो? |factory| CO₂ | N₂ | O₂
Which greenhouse gas comes from rice fields and cows? ~ धानखेत र गाईबाट निस्कने हरितगृह ग्यास कुन हो? |cow| Methane ~ मिथेन | Helium ~ हिलियम | Oxygen ~ अक्सिजन
What does warming do to Himalayan glaciers? ~ तापक्रम बढ्दा हिमनदीलाई के हुन्छ? |snow-capped-mountain| They melt back ~ पग्लेर खुम्चिन्छन् | They grow ~ बढ्छन् | Nothing ~ केही हुँदैन
A lake held by loose ice and rock may suddenly... ~ बरफ र ढुङ्गाले छेकेको हिमताल अचानक के हुन सक्छ? |mountain| Burst and flood below ~ फुटेर तल बाढी ल्याउँछ | Turn to salt ~ नुन बन्छ | Fly ~ उड्छ
Acid rain comes mostly from... ~ अम्लीय वर्षा मुख्यतः केले हुन्छ? |cloud-with-rain| SO₂ and NO₂ ~ SO₂ र NO₂ | O₂ and N₂ ~ O₂ र N₂ | Salt ~ नुन
Acid rain harms which one most? ~ अम्लीय वर्षाले सबैभन्दा बढी असर कसलाई गर्छ? |classical-building| Marble statues and lakes ~ सङ्गमर्मरका मूर्ति र ताल | Gold rings ~ सुनका औँठी | Plastic toys ~ प्लास्टिकका खेलौना
A thin ozone layer leads to more... ~ ओजोन तह पातलिँदा के बढ्छ? |sun| Skin cancer ~ छालाको क्यान्सर | Rainbows ~ इन्द्रेणी | Sweet fruit ~ गुलियो फल
World Ozone Day is on... ~ विश्व ओजोन दिवस कहिले मनाइन्छ? |calendar| 16 September ~ सेप्टेम्बर 16 | 1 January ~ जनवरी 1 | 5 June ~ जुन 5
World Environment Day is on... ~ विश्व वातावरण दिवस कहिले मनाइन्छ? |calendar| 5 June ~ जुन 5 | 16 September ~ सेप्टेम्बर 16 | 25 December ~ डिसेम्बर 25
Which act helps cool the planet? ~ पृथ्वी तात्न कम गर्ने काम कुन हो? |bicycle| Cycling to school ~ साइकलमा विद्यालय जानु | Burning tyres ~ टायर बाल्नु | Cutting forests ~ वन काट्नु
Which meeting made countries cut CFC gases? ~ CFC घटाउन देशहरूलाई बाँध्ने सम्झौता कुन हो? |handshake| Montreal Protocol ~ मोन्ट्रियल प्रोटोकल | Sugauli Treaty ~ सुगौली सन्धि | Paris Peace ~ पेरिस शान्ति सम्झौता
Water weeds cover a lake fed with fertiliser. This is... ~ मल बगेर तालमा लेउ छाप्नुलाई के भन्छन्? |fish| Eutrophication ~ युट्रोफिकेसन | Osmosis ~ परासरण | Evolution ~ क्रमविकास`}),
wk('Vegetation of Nepal ~ नेपालको वनस्पति','Go up and the forest changes. ~ जति माथि गयो, वन उति फेरिन्छ।','national-park',{m:[
 pairs([['Tropical belt (below 1,000 m)','उष्ण क्षेत्र (1,000 मि. मुनि)',['Sal','साल']],['Subtropical belt (1,000 to 2,000 m)','उपोष्ण क्षेत्र (1,000 देखि 2,000 मि.)',['Chilaune and Katus','चिलाउने र कटुस']],['Temperate belt (2,000 to 3,000 m)','समशीतोष्ण क्षेत्र (2,000 देखि 3,000 मि.)',['Oak and rhododendron','खर्सु र गुराँस']],['Subalpine belt (3,000 to 4,000 m)','उपलेकाली क्षेत्र (3,000 देखि 4,000 मि.)',['Fir and birch','गोब्रेसल्ला र भोजपत्र']],['Nival belt (above 5,000 m)','हिमाली क्षेत्र (5,000 मि. माथि)',['Snow, almost no plants','हिउँ, बिरुवा लगभग छैन']]],e=>`${e}: what grows there?`,k=>`${k}मा के पाइन्छ?`,'mountain')],f:`
Nepal has how much of the world’s flowering plant species, about? ~ संसारका फूल फुल्ने बिरुवामध्ये नेपालमा करिब कति पाइन्छ? |flag-nepal| About 3% ~ करिब 3% | About 50% ~ करिब 50% | None ~ छैन
A plant found only in one place on Earth is... ~ संसारको एक ठाउँमा मात्र पाइने बिरुवालाई के भन्छन्? || Endemic ~ रैथाने (स्थानिक) | Common ~ सामान्य | Fossil ~ जीवाश्म
Which plant gives the paper called Nepali kagaj? ~ नेपाली कागज केबाट बन्छ? |scroll| Lokta ~ लोक्ता | Sal ~ साल | Mustard ~ तोरी
Which Himalayan plant is a costly medicine root? ~ हिमाली महँगो औषधीय जरा कुन हो? |herb| Kutki ~ कुट्की | Tomato ~ गोलभेँडा | Maize ~ मकै
Forests looked after by local people are called... ~ स्थानीय बासिन्दाले जोगाएका वनलाई के भन्छन्? |national-park| Community forests ~ सामुदायिक वन | Private gardens ~ निजी बगैँचा | Deserts ~ मरुभूमि
Cutting forest on steep hills leads to... ~ भिरालो डाँडाको वन काट्दा के हुन्छ? |rock| Landslides ~ पहिरो | More birds ~ चरा बढ्ने | Cooler air ~ चिसो हावा
In-situ conservation keeps a plant... ~ स्वस्थाने संरक्षण भनेको के हो? |national-park| In its own home ~ आफ्नै वासस्थानमा जोगाउनु | In a freezer ~ फ्रिजमा राख्नु | In a book ~ किताबमा राख्नु
A botanical garden is conservation that is... ~ वनस्पति उद्यान कस्तो संरक्षण हो? |potted-plant| Ex-situ ~ परस्थाने | In-situ ~ स्वस्थाने | No conservation ~ संरक्षण होइन
Nepal’s national botanical garden is at... ~ राष्ट्रिय वनस्पति उद्यान कहाँ छ? |potted-plant| Godawari ~ गोदावरी | Birgunj ~ वीरगन्ज | Namche ~ नाम्चे
Which grass land in the Tarai feeds rhinos? ~ तराईमा गैँडाको आहारा हुने ठाउँ कुन हो? |rhinoceros| Tall elephant grass ~ अग्लो घाँसे मैदान | Snow field ~ हिउँको मैदान | Pine top ~ सल्लाको टुप्पो`}),
wk('How life began ~ जीवनको उत्पत्ति','Simple gases made simple food molecules, then the first cells. ~ सरल ग्यासबाट सरल अणु, अनि पहिलो कोष बन्यो।','volcano',{f:`
“Life comes only from life.” Who proved it with swan-neck flasks? ~ “जीवनबाट मात्र जीवन आउँछ।” हाँसको घाँटी जस्तो फ्लास्कले कसले प्रमाणित गरे? |alembic| Louis Pasteur ~ लुई पास्चर | Darwin ~ डार्विन | Linnaeus ~ लिनियस
Who put meat in open and covered jars to test for maggots? ~ खुला र छोपेको भाँडोमा मासु राखेर किरा जाँच्ने को हुन्? |jar| Francesco Redi ~ फ्रान्सेस्को रेडी | Newton ~ न्युटन | Mendel ~ मेन्डल
Who said life began from chemicals in the early sea? ~ सुरुको समुद्रका रसायनबाट जीवन सुरु भयो भन्ने को हुन्? |water-wave| Oparin and Haldane ~ ओपारिन र हाल्डेन | Watson and Crick ~ वाट्सन र क्रिक | Redi ~ रेडी
Which gas was almost not there in the early air? ~ सुरुको हावामा कुन ग्यास लगभग थिएन? |volcano| Free oxygen ~ स्वतन्त्र अक्सिजन | Methane ~ मिथेन | Ammonia ~ अमोनिया
Miller and Urey sent sparks through methane, ammonia, hydrogen and... ~ मिलर र उरेले मिथेन, अमोनिया, हाइड्रोजन र केमा विद्युत् पठाए? |high-voltage| Water vapour ~ पानीको बाफ | Gold dust ~ सुनको धुलो | Milk ~ दुध
What did Miller and Urey find in the flask? ~ मिलर र उरेले फ्लास्कमा के भेटे? |test-tube| Amino acids ~ एमिनो अम्ल | A fish ~ माछा | A seed ~ बीउ
What did the sparks stand for? ~ प्रयोगमा विद्युत् झिल्काले के जनाउँथ्यो? |cloud-with-lightning| Lightning ~ चट्याङ | Sunset ~ सूर्यास्त | Wind ~ हावा
The first cells most likely had... ~ सुरुका कोष सम्भवतः कस्ता थिए? |microbe| No nucleus ~ न्युक्लियस नभएका | Two legs ~ दुई खुट्टा भएका | Leaves ~ पात भएका
Who first added lots of oxygen to the air? ~ हावामा पहिलो पटक धेरै अक्सिजन कसले थप्यो? |bubbles| Cyanobacteria ~ साइनोब्याक्टेरिया | Dinosaurs ~ डाइनोसर | Humans ~ मान्छे
How old is the Earth, about? ~ पृथ्वी करिब कति पुरानो हो? |globe-showing-asia-australia| 4.6 billion years ~ 4.6 अर्ब वर्ष | 6,000 years ~ 6,000 वर्ष | 100 billion years ~ 100 अर्ब वर्ष
Which came first? ~ सबैभन्दा पहिले के आयो? || Single cells ~ एककोषीय जीव | Fish ~ माछा | Flowers ~ फूल
Tiny drops like cells in Oparin’s idea are called... ~ ओपारिनले भनेका कोषजस्ता थोपालाई के भन्छन्? || Coacervates ~ कोएसर्भेट | Vaccines ~ खोप | Pollen ~ पराग`}),
wk('Signs of evolution ~ क्रमविकासका प्रमाण','Same bones, different jobs: homologous. Same job, different bones: analogous. ~ बनोट उही, काम फरक: समजात। काम उही, बनोट फरक: समवृत्ति।','t-rex',{s:`
Which pair is homologous? ~ समजात अङ्गको जोडी कुन हो? | Human arm and whale flipper ~ मान्छेको हात र ह्वेलको पखेटा, Bat wing and horse leg ~ चमेराको पखेटा र घोडाको खुट्टा | Same bones and different work. ~ हड्डी उस्तै, काम फरक।
Which pair is analogous? ~ समवृत्ति अङ्गको जोडी कुन हो? | Bird wing and insect wing ~ चरा र किराको पखेटा, Fish fin and whale flipper ~ माछा र ह्वेलको पौडिने अङ्ग | Same work and different make. ~ काम उस्तै, बनोट फरक।
Which one is a leftover organ in humans? ~ मान्छेमा अवशेषी अङ्ग कुन हो? | Appendix ~ एपेन्डिक्स, Tail bone ~ पुच्छरको हड्डी, Wisdom teeth ~ बुद्धि बङ्गारा, Ear muscles ~ कान हल्लाउने मांसपेशी | It has little use now. ~ अहिले यसको काम कम छ।`,f:`
Archaeopteryx links reptiles and... ~ आर्कियोप्टेरिक्सले सरीसृपलाई कोसँग जोड्छ? |feather| Birds ~ चरा | Fish ~ माछा | Insects ~ किरा
Which one is a bird sign in Archaeopteryx? ~ आर्कियोप्टेरिक्समा चराको चिह्न कुन हो? |feather| Feathers ~ प्वाँख | Teeth ~ दाँत | Long bony tail ~ लामो हड्डीको पुच्छर
Which one is a reptile sign in Archaeopteryx? ~ आर्कियोप्टेरिक्समा सरीसृपको चिह्न कुन हो? |lizard| Teeth in the jaw ~ बङ्गारामा दाँत | Feathers ~ प्वाँख | Wings ~ पखेटा
The age of a fossil is found with... ~ जीवाश्मको उमेर केले पत्ता लाग्छ? |bone| Radioactive carbon ~ रेडियोधर्मी कार्बन | A thermometer ~ थर्मोमिटर | A ruler ~ स्केल
Early embryos of fish, birds and humans look... ~ माछा, चरा र मान्छेका सुरुका भ्रूण कस्ता देखिन्छन्? |egg| Much alike ~ धेरै मिल्दा | Totally different ~ पूरै फरक | Like plants ~ बिरुवाजस्ता
“Ontogeny repeats phylogeny” was said by... ~ “जीवको विकासले जातिको इतिहास दोहोर्‍याउँछ” कसले भने? || Haeckel ~ हेकल | Lamarck ~ लामार्क | Pasteur ~ पास्चर
Which animal lays eggs but feeds milk? ~ फुल पार्ने तर दुध खुवाउने जनावर कुन हो? |egg| Platypus ~ प्लाटिपस | Cow ~ गाई | Crow ~ काग
DNA of humans is closest to that of... ~ मान्छेको DNA सबैभन्दा बढी कोसँग मिल्छ? |monkey-face| Chimpanzees ~ चिम्पान्जी | Frogs ~ भ्यागुता | Bananas ~ केरा`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Lamarck and Darwin ~ लामार्क र डार्विन','Lamarck: use it and pass it on. Darwin: the best fitted live on. ~ लामार्क: प्रयोगले अङ्ग बढ्छ र सर्छ। डार्विन: सबैभन्दा मिल्ने बाँच्छ।','giraffe',{s:`
Which idea is Lamarck’s? ~ लामार्कको विचार कुन हो? | Used organs grow ~ प्रयोग भएको अङ्ग बढ्छ, Unused organs shrink ~ प्रयोग नभएको अङ्ग हराउँछ, Gains of life pass to children ~ जीवनमा पाएको गुण सन्तानमा सर्छ | It is about use and disuse. ~ यो प्रयोग र अप्रयोगको सिद्धान्त हो।
Which idea is Darwin’s? ~ डार्विनको विचार कुन हो? | Too many young are born ~ धेरै सन्तान जन्मन्छन्, All compete to live ~ बाँच्न सङ्घर्ष हुन्छ, The best fitted survive ~ सबैभन्दा मिल्ने बाँच्छन् | It is natural selection. ~ यो प्राकृतिक छनोट हो।`,f:`
Darwin sailed on a ship called... ~ डार्विन कुन जहाजमा यात्रा गरे? |sailboat| HMS Beagle ~ HMS बिगल | Titanic ~ टाइटानिक | Mayflower ~ मेफ्लावर
Which island birds helped Darwin think? ~ डार्विनलाई सोच्न सघाउने टापुका चरा कुन हुन्? |bird| Galápagos finches ~ ग्यालापागोसका फिन्च | Danphe of Nepal ~ नेपालका डाँफे | Penguins ~ पेन्गुइन
Darwin’s famous book came out in... ~ डार्विनको प्रसिद्ध पुस्तक कहिले निस्कियो? |books| 1859 | 1950 | 1500
Weismann cut the tails of mice for many generations. Their babies had... ~ वाइजम्यानले धेरै पुस्तासम्म मुसाको पुच्छर काटे। बच्चाको पुच्छर कस्तो भयो? |mouse| Full tails ~ पूरै पुच्छर | No tails ~ पुच्छर नभएको | Two tails ~ दुई पुच्छर
That mouse test went against... ~ मुसाको त्यो प्रयोगले कसको विचार काट्यो? |mouse| Lamarck ~ लामार्क | Darwin ~ डार्विन | Mendel ~ मेन्डल
Dark moths became common near sooty factories because... ~ धुवाँले कालो भएको ठाउँमा काला पुतली किन बढे? |factory| Birds could not see them ~ चराले देख्न सकेनन् | They were painted ~ रङ लगाइयो | They ate soot ~ धुवाँ खाए
Sudden change in a gene is a... ~ जिनमा अचानक हुने परिवर्तनलाई के भन्छन्? |dna| Mutation ~ उत्परिवर्तन | Vaccine ~ खोप | Habit ~ बानी
Who gave the mutation theory? ~ उत्परिवर्तन सिद्धान्त कसले दिए? || Hugo de Vries ~ ह्युगो डी भ्रिज | Lamarck ~ लामार्क | Redi ~ रेडी
Germs not killed by a medicine live on and multiply. This is... ~ औषधिले नमरेका किटाणु बाँचेर बढ्छन्। यो के हो? |pill| Natural selection ~ प्राकृतिक छनोट | Osmosis ~ परासरण | Photosynthesis ~ प्रकाश संश्लेषण
What did Darwin NOT know how to explain? ~ डार्विनले के बुझाउन सकेनन्? || How traits pass on ~ गुण कसरी सर्छ | That young are many ~ सन्तान धेरै हुन्छन् | That islands differ ~ टापु फरक हुन्छन्`}),
wk('Human evolution ~ मानव विकास','Walking on two legs came first, the big brain later. ~ पहिले दुई खुट्टाले हिँड्ने, पछि ठुलो मस्तिष्क।','footprints',{m:[
 ()=>{const L=[['Dryopithecus','ड्रायोपिथेकस'],['Australopithecus','अस्ट्रालोपिथेकस'],['Homo habilis','HOMO HABILIS'],['Homo erectus','HOMO ERECTUS'],['Neanderthal','नियान्डरथल']],i=shuf([0,1,2,3,4]).slice(0,3).sort((a,b)=>a-b);return q(['Which one lived the earliest?','सबैभन्दा पहिले बाँचेको कुन हो?'],L[i[0]],[L[i[1]],L[i[2]]],[i.map(j=>L[j][0]).join(' → ')].map((x,_)=>[x,i.map(j=>L[j][1]).join(' → ')]),'footprints')},
 pairs([['Homo habilis','HOMO HABILIS',['Handy man, first tools','सिपालु मानव, पहिलो औजार']],['Homo erectus','HOMO ERECTUS',['Upright, used fire','ठाडो, आगो प्रयोग']],['Neanderthal','नियान्डरथल',['Buried the dead','मृतकलाई गाड्थे']],['Cro-Magnon','क्रो म्याग्नन',['Painted caves','गुफामा चित्र कोर्थे']]],e=>`What is ${e} known for?`,k=>`${k} केका लागि चिनिन्छ?`,'fire')],f:`
On which continent did humans begin? ~ मान्छेको उत्पत्ति कुन महादेशमा भयो? |globe-showing-europe-africa| Africa ~ अफ्रिका | Australia ~ अस्ट्रेलिया | Antarctica ~ अन्टार्कटिका
Remains of Ramapithecus in Nepal were found in... ~ नेपालमा रामापिथेकसको अवशेष कहाँ भेटियो? |bone| Butwal (Tinau) ~ बुटवल (तिनाउ) | Namche ~ नाम्चे | Janakpur ~ जनकपुर
What part of Ramapithecus was found in Nepal? ~ नेपालमा रामापिथेकसको के भेटियो? |tooth| A tooth ~ दाँत | A shoe ~ जुत्ता | A whole body ~ पूरै शरीर
“Lucy” is a famous skeleton of... ~ “लुसी” कसको प्रसिद्ध कङ्काल हो? |bone| Australopithecus ~ अस्ट्रालोपिथेकस | A dinosaur ~ डाइनोसर | A whale ~ ह्वेल
Modern humans are... ~ आधुनिक मानव कुन हो? |person-walking| Homo sapiens sapiens ~ HOMO SAPIENS SAPIENS | Homo erectus ~ HOMO ERECTUS | Homo habilis ~ HOMO HABILIS
Which one do humans have and apes do not? ~ मान्छेमा हुने तर बाँदरमा नहुने कुन हो? |footprints| An S-shaped spine ~ S आकारको मेरुदण्ड | Hands ~ हात | Eyes ~ आँखा
Did humans come from today’s chimpanzees? ~ मान्छे आजको चिम्पान्जीबाट आएका हुन्? |monkey| No, we share an old ancestor ~ होइन, पुर्खा एउटै थियो | Yes, last century ~ हो, गत शताब्दीमा | Yes, from zoo ones ~ हो, चिडियाखानाकाबाट`}),
wk('Protists and malaria ~ प्रोटिस्टा र मलेरिया','Plasmodium needs a mosquito and a human. ~ प्लाज्मोडियमलाई लामखुट्टे र मान्छे दुवै चाहिन्छ।','mosquito',{m:[
 pairs([['Amoeba','अमिबा',['False feet','छद्मपाद']],['Paramecium','प्यारामेसियम',['Tiny hairs (cilia)','स साना रौँ (सिलिया)']],['Euglena','युग्लिना',['A whip (flagellum)','कोर्राजस्तो फ्लाजेला']]],e=>`How does ${e} move?`,k=>`${k} कसरी सर्छ?`,'microscope'),
 pairs([['Plasmodium','प्लाज्मोडियम',['Malaria','मलेरिया']],['Entamoeba','इन्टामिबा',['Dysentery','आउँ']],['Leishmania','लिस्मेनिया',['Kala-azar','कालाजार']],['Trypanosoma','ट्रिपानोसोमा',['Sleeping sickness','निद्रा रोग']]],e=>`Which illness does ${e} cause?`,k=>`${k}ले कुन रोग गराउँछ?`,'microbe')],f:`
Which mosquito spreads malaria? ~ मलेरिया कुन लामखुट्टेले सार्छ? |mosquito| Female Anopheles ~ पोथी एनोफिलिस | Male Anopheles ~ भाले एनोफिलिस | Aedes ~ एडिस
Why does only the female mosquito bite? ~ पोथी लामखुट्टेले मात्र किन टोक्छ? |mosquito| She needs blood for eggs ~ फुलका लागि रगत चाहिन्छ | She is angry ~ रिसाएकी हुन्छे | He has no wings ~ भालेको पखेटा हुँदैन
Which form enters us when a mosquito bites? ~ लामखुट्टेले टोक्दा शरीरमा कुन रूप पस्छ? |mosquito| Sporozoite ~ स्पोरोजोइट | Egg ~ फुल | Seed ~ बीउ
Where do malaria parasites grow first in humans? ~ मान्छेमा मलेरियाको परजीवी पहिले कहाँ बढ्छ? || Liver ~ कलेजो | Hair ~ कपाल | Bone ~ हड्डी
Then the parasites attack... ~ त्यसपछि परजीवीले कसलाई आक्रमण गर्छ? |drop-of-blood| Red blood cells ~ रातो रक्तकोष | Nails ~ नङ | Teeth ~ दाँत
The fever and chills come from a poison called... ~ ज्वरो र काम्ने केले हुन्छ? |thermometer| Haemozoin ~ हेमोजोइन | Insulin ~ इन्सुलिन | Chitin ~ काइटिन
Where does the sexual cycle of Plasmodium happen? ~ प्लाज्मोडियमको लैङ्गिक चक्र कहाँ हुन्छ? |mosquito| In the mosquito ~ लामखुट्टेमा | In soil ~ माटोमा | In water ~ पानीमा
Which species causes the most dangerous malaria? ~ सबैभन्दा खतरनाक मलेरिया कुनले गराउँछ? |warning| P. falciparum ~ फाल्सिपारम | P. vivax ~ भाइभाक्स | P. ovale ~ ओभाले
The best way to stop malaria at home is... ~ घरमा मलेरिया रोक्ने राम्रो उपाय कुन हो? |bed| A net and no standing water ~ झुल र पानी जम्न नदिने | Leaving water in pots ~ भाँडोमा पानी जमाउने | Open windows at night ~ राति झ्याल खोल्ने`}),
wk('Animals without backbones ~ मेरुदण्ड नभएका जनावर','Sponge, jellyfish, worms, insects, snails, starfish. ~ स्पन्ज, जेलिफिस, जुका, किरा, शङ्खे, तारामाछा।','butterfly',{m:[
 pairs([['Porifera','पोरिफेरा',['Body full of holes','शरीरभरि प्वाल']],['Coelenterata','सिलेन्टेराटा',['Stinging cells','चिल्ने कोष']],['Platyhelminthes','प्लाटिहेल्मिन्थिस',['Flat body','चेप्टो शरीर']],['Annelida','एनेलिडा',['Body in rings','औँठीजस्ता खण्ड']],['Arthropoda','आर्थ्रोपोडा',['Jointed legs','जोर्नी भएका खुट्टा']],['Mollusca','मोलस्का',['Soft body, often a shell','नरम शरीर, प्रायः खोल']],['Echinodermata','इकाइनोडर्माटा',['Spiny skin, tube feet','काँडेदार छाला, नलीखुट्टा']]],e=>`What marks the phylum ${e}?`,k=>`${k} फाइलमको चिनारी के हो?`),
 back2([['Porifera','पोरिफेरा',['Sycon','साइकन']],['Coelenterata','सिलेन्टेराटा',['Hydra','हाइड्रा']],['Platyhelminthes','प्लाटिहेल्मिन्थिस',['Tapeworm','फित्तेजुका']],['Aschelminthes','एस्केल्मिन्थिस',['Roundworm','गोलोजुका']],['Annelida','एनेलिडा',['Leech','जुका (रगत चुस्ने)']],['Arthropoda','आर्थ्रोपोडा',['Butterfly','पुतली']],['Mollusca','मोलस्का',['Snail','शङ्खे किरा']],['Echinodermata','इकाइनोडर्माटा',['Starfish','तारामाछा']]],a=>`Which phylum is this: ${a.toLowerCase().replace('sycon','Sycon').replace('hydra','Hydra')}?`,a=>`${a} कुन फाइलममा पर्छ?`)],f:`
Which phylum has the most species? ~ सबैभन्दा धेरै प्रजाति कुन फाइलममा छन्? |honeybee| Arthropoda ~ आर्थ्रोपोडा | Porifera ~ पोरिफेरा | Annelida ~ एनेलिडा
How many legs has an insect? ~ किराका कति खुट्टा हुन्छन्? |ant| 6 | 8 | 10
How many legs has a spider? ~ माकुराका कति खुट्टा हुन्छन्? |spider| 8 | 6 | 12
What is hydra’s way of growing a new one? ~ हाइड्राले नयाँ हाइड्रा कसरी बनाउँछ? || Budding ~ मुना हालेर | Laying seeds ~ बीउ राखेर | Building nests ~ गुँड बनाएर
Tapeworm can come from eating undercooked... ~ राम्ररी नपाकेको केबाट फित्तेजुका सर्न सक्छ? |cut-of-meat| Pork ~ सुँगुरको मासु | Rice ~ भात | Apple ~ स्याउ`}),
wk('Animals with backbones ~ मेरुदण्ड भएका जनावर','Fish 2 heart rooms, frog 3, bird and mammal 4. ~ माछाको मुटु 2 कोठे, भ्यागुताको 3, चरा र स्तनधारीको 4।','fish',{m:[
 pairs([['Fish','माछा',['2','2']],['Frog','भ्यागुतो',['3','3']],['Bird','चरा',['4','4']]],e=>`How many rooms has the heart of a ${e.toLowerCase()}?`,k=>`${k}को मुटुमा कति कोठा हुन्छन्?`,'anatomical-heart'),
 pairs([['Pisces','पिसेस',['Fins and gills','पखेटा र गिल']],['Amphibia','एम्फिबिया',['Moist skin, land and water','ओसिलो छाला, जल र थल']],['Reptilia','रेप्टिलिया',['Dry scaly skin','सुक्खा कत्लादार छाला']],['Aves','एभ्स',['Feathers and hollow bones','प्वाँख र खोक्रा हड्डी']],['Mammalia','म्यामालिया',['Hair and milk glands','रौँ र दुध ग्रन्थि']]],e=>`What marks the class ${e}?`,k=>`${k} वर्गको चिनारी के हो?`)],s:`
Which one is warm-blooded? ~ तातो रगत भएको कुन हो? | Sparrow ~ भँगेरा, Bat ~ चमेरा, Whale ~ ह्वेल, Tiger ~ बाघ | Its body heat stays the same. ~ शरीरको तापक्रम स्थिर रहन्छ।
Which one is cold-blooded? ~ चिसो रगत भएको कुन हो? | Trout ~ असला माछा, Frog ~ भ्यागुतो, Lizard ~ छेपारो, Cobra ~ गोमन | Its body heat changes with the place. ~ वातावरणसँगै तापक्रम फेरिन्छ।`,f:`
Which fish has a skeleton of cartilage? ~ नरम हड्डी (कार्टिलेज) को कङ्काल भएको माछा कुन हो? |shark| Shark ~ सार्क | Rohu ~ रहु | Trout ~ असला
Which snake is venomous? ~ विषालु सर्प कुन हो? |snake| Krait ~ करेत | Rat snake ~ धामन | Python ~ अजिङ्गर
Someone is bitten by a snake. What is right? ~ कसैलाई सर्पले टोक्यो। सही काम कुन हो? |ambulance| Keep still, go to hospital fast ~ नचलाई छिटो अस्पताल लैजाने | Cut and suck the bite ~ काटेर चुस्ने | Run around ~ दौडाउने
A chordate has at some time a... ~ कर्डेटामा कुनै समय के हुन्छ? || Notochord ~ नोटोकर्ड | Shell ~ खोल | Pollen ~ पराग
Birds can fly easily partly because their bones are... ~ चरा उड्न सक्नुको एउटा कारण के हो? |bird| Hollow and light ~ हड्डी खोक्रा र हलुका | Solid iron ~ हड्डी फलामका | Made of glass ~ हड्डी सिसाका`}),
wk('The earthworm ~ गँड्यौला','A ringed body, no lungs, and the farmer’s friend. ~ खण्ड खण्ड शरीर, फोक्सो हुँदैन, किसानको साथी।','worm',{f:`
Why is the earthworm called the farmer’s friend? ~ गँड्यौलालाई किसानको साथी किन भनिन्छ? |farmer| It loosens and feeds the soil ~ माटो खुकुलो र मलिलो बनाउँछ | It drives a tractor ~ ट्र्याक्टर चलाउँछ | It eats rats ~ मुसा खान्छ
How does an earthworm breathe? ~ गँड्यौलाले कसरी सास फेर्छ? |worm| Through moist skin ~ ओसिलो छालाबाट | With lungs ~ फोक्सोबाट | With gills ~ गिलबाट
The common earthworm of our region is... ~ हाम्रो क्षेत्रको सामान्य गँड्यौला कुन हो? |worm| Pheretima ~ फेरेटिमा | Plasmodium ~ प्लाज्मोडियम | Hydra ~ हाइड्रा
The clitellum of Pheretima covers segments... ~ फेरेटिमाको क्लाइटेलम कुन खण्डमा हुन्छ? |worm| 14 to 16 ~ 14 देखि 16 | 1 to 3 ~ 1 देखि 3 | 100 to 110 ~ 100 देखि 110
What does the clitellum make? ~ क्लाइटेलमले के बनाउँछ? |egg| A cocoon for eggs ~ फुलका लागि ककुन | Blood ~ रगत | Poison ~ विष
Tiny bristles that help an earthworm move are... ~ गँड्यौलालाई सर्न मद्दत गर्ने स साना रौँ के हुन्? || Setae ~ सिटी | Cilia ~ सिलिया | Feathers ~ प्वाँख
Earthworms have both male and female parts. They are... ~ गँड्यौलामा नर र पोथी दुवै अङ्ग हुन्छन्। यस्तो जीवलाई के भन्छन्? || Hermaphrodite ~ उभयलिङ्गी | Parasite ~ परजीवी | Mammal ~ स्तनधारी
Which part grinds the food of an earthworm? ~ गँड्यौलामा खाना पिस्ने अङ्ग कुन हो? || Gizzard ~ गिजार्ड | Lung ~ फोक्सो | Heart ~ मुटु
The waste-removing organs of an earthworm are... ~ गँड्यौलाको फोहोर फाल्ने अङ्ग कुन हो? || Nephridia ~ नेफ्रिडिया | Kidneys ~ मिर्गौला | Gills ~ गिल
Why is earthworm blood red? ~ गँड्यौलाको रगत किन रातो हुन्छ? |drop-of-blood| It has haemoglobin ~ हेमोग्लोबिन हुन्छ | It eats bricks ~ इँटा खान्छ | It is hot ~ तातो हुन्छ
Why do earthworms come up after heavy rain? ~ धेरै पानी परेपछि गँड्यौला किन माथि आउँछन्? |cloud-with-rain| Their holes fill with water ~ प्वालमा पानी भरिन्छ | To see the sun ~ घाम हेर्न | To drink tea ~ चिया पिउन
Making manure with earthworms is... ~ गँड्यौलाले मल बनाउनुलाई के भन्छन्? |seedling| Vermicomposting ~ गँड्यौला मल बनाउने काम | Distilling ~ आसवन | Welding ~ वेल्डिङ
The body space of an earthworm is a true... ~ गँड्यौलाको शरीरको खाली ठाउँलाई के भन्छन्? || Coelom ~ सिलोम | Vacuole ~ भ्याकुओल | Pore ~ प्वाल`}),
wk('The frog: outside and food ~ भ्यागुतो: बाहिरी बनोट र पाचन','Two lives: tadpole in water, adult on land. ~ दुई जीवन: पानीमा चेपागाँडा, थलमा भ्यागुतो।','frog',{f:`
The common frog studied in class is... ~ कक्षामा पढिने भ्यागुतो कुन हो? |frog| Rana tigrina ~ RANA TIGRINA | Bufo bufo ~ BUFO BUFO | Homo sapiens ~ HOMO SAPIENS
A baby frog is called a... ~ भ्यागुताको बच्चालाई के भन्छन्? |frog| Tadpole ~ चेपागाँडा | Chick ~ चल्ला | Calf ~ बाछो
How does a tadpole breathe? ~ चेपागाँडाले कसरी सास फेर्छ? |fish| With gills ~ गिलले | With lungs only ~ फोक्सोले मात्र | With its tail ~ पुच्छरले
The change from tadpole to frog is... ~ चेपागाँडाबाट भ्यागुतो बन्नुलाई के भन्छन्? |counterclockwise-arrows-button| Metamorphosis ~ रूपान्तरण | Photosynthesis ~ प्रकाश संश्लेषण | Osmosis ~ परासरण
Which hormone drives this change? ~ यो परिवर्तन कुन हर्मोनले गराउँछ? || Thyroxine ~ थाइरोक्सिन | Insulin ~ इन्सुलिन | Adrenaline ~ एड्रेनालिन
What is between the toes of a frog’s back feet? ~ भ्यागुताको पछाडिका औँलाबीच के हुन्छ? |frog| A web for swimming ~ पौडिने जाली | Feathers ~ प्वाँख | Hooves ~ खुर
How does a frog catch insects? ~ भ्यागुताले किरा कसरी समात्छ? |mosquito| With a long sticky tongue ~ लामो टाँसिने जिब्रोले | With a net ~ जालले | With its ears ~ कानले
The see-through eyelid of a frog is the... ~ भ्यागुताको पारदर्शी परेलालाई के भन्छन्? |eye| Nictitating membrane ~ निक्टिटेटिङ झिल्ली | Retina ~ रेटिना | Eyebrow ~ आँखीभौँ
How do you know a male frog in the rainy season? ~ वर्षामा भाले भ्यागुतो कसरी चिनिन्छ? |musical-notes| Vocal sacs that croak ~ कराउने स्वर थैली | A crown ~ श्रीपेच | Longer tail ~ लामो पुच्छर
Bile is made in a frog’s... ~ भ्यागुताको पित्त कहाँ बन्छ? || Liver ~ कलेजो | Stomach ~ पेट | Lung ~ फोक्सो
The shared opening for food waste, urine and eggs is the... ~ दिसा, पिसाब र फुल निस्कने साझा बाटोलाई के भन्छन्? || Cloaca ~ क्लोएका | Pharynx ~ फ्यारिन्क्स | Gizzard ~ गिजार्ड
Sleeping through the winter is... ~ जाडोभर सुत्नुलाई के भन्छन्? |snowflake| Hibernation ~ शीत निद्रा | Migration ~ बसाइँसराइ | Aestivation ~ ग्रीष्म निद्रा`,m:[
 ()=>{const L=[['Egg','फुल'],['Tadpole','चेपागाँडा'],['Froglet','पुच्छरे सानो भ्यागुतो'],['Adult frog','वयस्क भ्यागुतो']],i=R(0,2);return q([`What comes after ${L[i][0].toLowerCase()} in a frog’s life?`,`भ्यागुताको जीवनमा ${L[i][1]}पछि के आउँछ?`],L[i+1],shuf(L.filter((_,j)=>j!==i+1&&j!==i)).slice(0,2),[[L.map(x=>x[0]).join(' → '),L.map(x=>x[1]).join(' → ')]],'frog')}]}),
wk('The frog: heart, lungs and brain ~ भ्यागुतो: मुटु, फोक्सो र मस्तिष्क','Three heart rooms, so the blood mixes a little. ~ मुटुमा तीन कोठा, त्यसैले रगत अलि मिसिन्छ।','anatomical-heart',{m:[
 pairs([['Pulmonary vein','पल्मोनरी भेन',['Clean blood from lungs to heart','फोक्सोबाट मुटुमा शुद्ध रगत']],['Aorta','एओर्टा',['Blood out to the body','शरीरतिर रगत']],['Vena cava','भेना काभा',['Used blood back to the heart','अशुद्ध रगत मुटुमा फिर्ता']]],e=>`What does the ${e.toLowerCase()} carry?`,k=>`${k}ले के बोक्छ?`,'anatomical-heart'),
 pairs([['Cerebrum','सेरेब्रम',['Thinking and memory','सोच र सम्झना']],['Cerebellum','सेरेबेलम',['Balance','सन्तुलन']],['Medulla','मेडुला',['Heartbeat and breathing','मुटुको धड्कन र सास']],['Optic lobes','अप्टिक लोब',['Sight','दृष्टि']]],e=>`Which job has the ${e.toLowerCase()}?`,k=>`${k}को काम के हो?`,'brain')],f:`
How many ways can an adult frog breathe? ~ वयस्क भ्यागुताले कति तरिकाले सास फेर्छ? |frog| Three: skin, mouth, lungs ~ तीन: छाला, मुख, फोक्सो | One: gills ~ एक: गिल | None ~ एउटै पनि छैन
Under water or asleep in winter, a frog breathes by... ~ पानीमुनि वा शीत निद्रामा भ्यागुताले केले सास फेर्छ? |snowflake| Skin ~ छाला | Lungs ~ फोक्सो | Nose ~ नाक
How many upper rooms (auricles) has the frog’s heart? ~ भ्यागुताको मुटुमा अलिन्द कति हुन्छन्? |anatomical-heart| 2 | 1 | 4
How many lower rooms (ventricles) has the frog’s heart? ~ भ्यागुताको मुटुमा निलय कति हुन्छन्? |anatomical-heart| 1 | 2 | 3
Frog red blood cells, unlike ours, have a... ~ हाम्रोभन्दा फरक, भ्यागुताको रातो रक्तकोषमा के हुन्छ? |drop-of-blood| Nucleus ~ न्युक्लियस | Tail ~ पुच्छर | Wall ~ भित्ता
How many pairs of cranial nerves has a frog? ~ भ्यागुतामा कति जोडी क्रेनियल स्नायु हुन्छन्? |brain| 10 | 12 | 31
How many pairs of cranial nerves has a human? ~ मान्छेमा कति जोडी क्रेनियल स्नायु हुन्छन्? |brain| 12 | 10 | 5
The frog’s main waste in urine is... ~ भ्यागुताको पिसाबको मुख्य फोहोर के हो? || Urea ~ युरिया | Uric acid ~ युरिक अम्ल | Salt only ~ नुन मात्र
Where does fertilisation happen in frogs? ~ भ्यागुतामा निषेचन कहाँ हुन्छ? |droplet| Outside, in water ~ बाहिर, पानीमा | Inside the body ~ शरीरभित्र | In the nest ~ गुँडमा`}),
wk('Animal behaviour and homes ~ जनावरको व्यवहार र अनुकूलन','Animals move, sleep or change to stay alive. ~ बाँच्न जनावर सर्छन्, सुत्छन् वा बदलिन्छन्।','camel',{m:[
 what([['Migration','बसाइँसराइ',['Travelling far with the seasons','ऋतुसँगै टाढा जानु']],['Hibernation','शीत निद्रा',['Sleeping through the winter','जाडोभर सुत्नु']],['Camouflage','छद्म रूप',['Looking like the place around','वरिपरिजस्तै देखिनु']],['Mimicry','नक्कल',['Looking like another animal','अर्को जनावरजस्तो देखिनु']],['Reflex','प्रतिक्षेप',['Quick act without thinking','नसोची छिटो हुने काम']]]),
 pairs([['Camel','उँट',['Hump that stores fat','चिल्लो जम्मा हुने जुरो']],['Fish','माछा',['Streamlined body','पानी काट्ने आकारको शरीर']],['Bat','चमेरा',['Skin stretched into wings','छाला तन्किएर पखेटा']],['Monkey','बाँदर',['Gripping hands','समात्ने हात']],['Mole','छुचुन्द्रोजस्तो मोल',['Shovel-like front feet','साबेलजस्ता अघिल्ला खुट्टा']]],e=>`How is a ${e.toLowerCase()} fitted to its home?`,k=>`${k} आफ्नो वासस्थानमा कसरी मिल्छ?`)],s:`
Which movement is a taxis? ~ ट्याक्सिस (दिशातिर सर्ने) कुन हो? | A moth flying to a lamp ~ पुतली बत्तीतिर उड्नु, A cockroach running from light ~ साङ्लो उज्यालोबाट भाग्नु | The whole animal moves to or from something. ~ जनावर पूरै कतैतिर वा कतैबाट सर्छ।
Which one is learned behaviour? ~ सिकेको व्यवहार कुन हो? | A dog sitting on command ~ आदेशमा कुकुर बस्नु, A child riding a bicycle ~ बच्चाले साइकल चलाउनु, A parrot saying words ~ सुगा बोल्नु | It comes with practice. ~ अभ्यासले आउँछ।
Which one is inborn behaviour? ~ जन्मजात व्यवहार कुन हो? | A spider making its web ~ माकुराले जालो बुन्नु, A baby sucking milk ~ शिशुले दुध चुस्नु | No one teaches it. ~ कसैले सिकाउँदैन।`,f:`
Which birds fly over the Himalaya to winter in Nepal? ~ हिमाल पार गरेर जाडोमा नेपाल आउने चरा कुन हुन्? |bird| Bar-headed geese ~ बार हेडेड हाँस | Hens ~ कुखुरा | Ostriches ~ अस्ट्रिच
Where do many winter birds gather in Nepal? ~ नेपालमा जाडोका चरा धेरै कहाँ जम्मा हुन्छन्? |duck| Koshi Tappu ~ कोशी टप्पु | Everest top ~ सगरमाथाको टुप्पो | Kathmandu roads ~ काठमाडौँका सडक
Pavlov’s dogs drooled when they heard a... ~ पाभ्लोभका कुकुरले के सुन्दा र्‍याल काढ्थे? |bell| Bell ~ घण्टी | Train ~ रेल | Song ~ गीत`}),
wk('Pollution and wildlife ~ प्रदूषण र वन्यजन्तु संरक्षण','Parks, laws and local people save wild animals. ~ निकुञ्ज, कानुन र स्थानीय जनताले वन्यजन्तु जोगाउँछन्।','tiger',{m:[
 pairs([['Chitwan National Park','चितवन राष्ट्रिय निकुञ्ज',['One-horned rhino','एकसिङ्गे गैँडा']],['Bardiya National Park','बर्दिया राष्ट्रिय निकुञ्ज',['Tiger and wild elephant','बाघ र जङ्गली हात्ती']],['Koshi Tappu','कोशी टप्पु',['Wild water buffalo (arna)','अर्ना']],['Sagarmatha National Park','सगरमाथा राष्ट्रिय निकुञ्ज',['Snow leopard','हिउँ चितुवा']],['Shuklaphanta','शुक्लाफाँटा',['Swamp deer','बाह्रसिङ्गा']]],e=>`${e} is well known for...`,k=>`${k} केका लागि प्रसिद्ध छ?`,'national-park'),
 what([['Extinct','लोप भएको',['None left anywhere','कतै पनि बाँकी छैन']],['Endangered','सङ्कटापन्न',['Close to dying out','लोप हुने खतरामा']],['Vulnerable','जोखिममा',['May soon be in danger','चाँडै सङ्कटमा पर्न सक्ने']]])],f:`
Nepal’s first national park is... ~ नेपालको पहिलो राष्ट्रिय निकुञ्ज कुन हो? |rhinoceros| Chitwan ~ चितवन | Rara ~ रारा | Bardiya ~ बर्दिया
In 2022 Nepal had about how many wild tigers? ~ सन् 2022 मा नेपालमा करिब कति बाघ थिए? |tiger| 355 | 35 | 3,500
Which gharial breeding centre is in Nepal? ~ नेपालमा घडियाल प्रजनन केन्द्र कहाँ छ? |crocodile| Kasara, Chitwan ~ कसरा, चितवन | Namche ~ नाम्चे | Ilam ~ इलाम
Why did vultures in South Asia nearly die out? ~ दक्षिण एसियामा गिद्ध किन लगभग लोप भए? |eagle| Diclofenac in dead cattle ~ मरेका गाईभैँसीको डाइक्लोफेनेक | Too much snow ~ धेरै हिउँ | Loud music ~ चर्को सङ्गीत
CITES is an agreement to stop... ~ CITES सम्झौताले के रोक्छ? |elephant| Trade in endangered species ~ सङ्कटापन्न जीवको व्यापार | Farming ~ खेती | Flying kites ~ चङ्गा उडाउने
Noise is measured in... ~ ध्वनि प्रदूषण केमा नापिन्छ? |loudspeaker| Decibels ~ डेसिबेल | Litres ~ लिटर | Degrees ~ डिग्री
DDT builds up most in... ~ DDT सबैभन्दा बढी कसमा जम्मा हुन्छ? |eagle| The top of a food chain ~ खाद्य शृङ्खलाको टुप्पोमा | Grass ~ घाँसमा | Clean water ~ सफा पानीमा
This build-up of poison along a food chain is... ~ खाद्य शृङ्खलामा विष बढ्दै जानुलाई के भन्छन्? |skull| Biomagnification ~ जैविक आवर्धन | Pollination ~ परागसेचन | Succession ~ अनुक्रमण
Wildlife Week in Nepal is marked in... ~ नेपालमा वन्यजन्तु सप्ताह कहिले मनाइन्छ? |calendar| Baisakh ~ वैशाख | Ashad ~ असार | Mangsir ~ मङ्सिर`})
];
}
