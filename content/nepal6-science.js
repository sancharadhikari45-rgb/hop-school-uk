/* NEPAL CLASS 6 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the eleven units of Nepal's Class 6 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(106,'science'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[106].science = [
/* ---- first term ---- */
wk('How scientists work ~ वैज्ञानिकले कसरी काम गर्छन्','Change one thing, measure one thing, keep the rest the same. ~ एउटा बदल, एउटा नाप, बाँकी उस्तै राख।','magnifying-glass-tilted-left',{s:`
Which one is an observation? ~ अवलोकन कुन हो? | The leaf is yellow ~ पात पहेँलो छ, The water is 40°C ~ पानी 40°C छ, The seed split open ~ बिउ फुट्यो | You can see or measure it. ~ यो देख्न वा नाप्न सकिन्छ।
Which one is a guess to test? ~ जाँच्नुपर्ने अनुमान कुन हो? | More light will make it taller ~ धेरै घामले अग्लो बनाउला, Salt may slow the melting ~ नुनले पग्लाइ फेर्ला, Warm yeast may rise faster ~ तातोमा मर्चा छिटो फुल्ला | It says what may happen. ~ यसले के होला भन्छ।`,f:`
A guess we can test is called a... ~ जाँच्न सकिने अनुमानलाई के भनिन्छ? || Hypothesis ~ परिकल्पना | Result ~ नतिजा | Table ~ तालिका
You give three plants 10, 50 and 100 ml of water. What do you change? ~ तीन बिरुवालाई 10, 50 र 100 मिलि पानी दियौ। के बदल्यौ? |potted-plant| Amount of water ~ पानीको मात्रा | Kind of plant ~ बिरुवाको जात | Light ~ घाम
You give three plants different water. What do you measure? ~ तीन बिरुवालाई फरक पानी दियौ। के नाप्ने? |potted-plant| Their height ~ उचाइ | The pot colour ~ गमलाको रङ | Your age ~ आफ्नो उमेर
A plant kept without the change, to compare, is the... ~ तुलना गर्न नबदली राखिएको बिरुवा के हो? || Control ~ नियन्त्रित नमुना | Winner ~ विजेता | Seed ~ बिउ
Your result does not match your guess. You... ~ नतिजा अनुमानसँग मिलेन। के गर्ने? || Report it honestly ~ इमानदारीले लेख्ने | Change the numbers ~ अङ्क फेर्ने | Throw it away ~ फाल्ने
Which steps are in the right order? ~ ठिक क्रम कुन हो? || Question, test, conclusion ~ प्रश्न, परीक्षण, निष्कर्ष | Conclusion, test, question ~ निष्कर्ष, परीक्षण, प्रश्न | Test, question, guess ~ परीक्षण, प्रश्न, अनुमान`}),
wk('Units: local and standard ~ स्थानीय र मानक एकाइ','SI: metre, kilogram, second, kelvin. ~ SI: मिटर, किलोग्राम, सेकेन्ड, केल्भिन।','straight-ruler',{s:`
Which one is a local unit? ~ स्थानीय एकाइ कुन हो? | Mana ~ माना, Pathi ~ पाथी, Cubit ~ हात, Dharni ~ धार्नी | It differs from place to place. ~ यो ठाउँअनुसार फरक हुन्छ।
Which one is a standard unit? ~ मानक एकाइ कुन हो? | Metre ~ मिटर, Kilogram ~ किलोग्राम, Second ~ सेकेन्ड | It is the same all over the world. ~ यो संसारभर एउटै हुन्छ।`,m:[
 ()=>{const [a,b,k]=pick([[['m','मि.'],['cm','सेमी'],100],[['km','किमी'],['m','मि.'],1000],[['kg','किलो'],['g','ग्राम'],1000],[['g','ग्राम'],['mg','मिग्रा'],1000],[['minutes','मिनेट'],['seconds','सेकेन्ड'],60],[['hours','घण्टा'],['minutes','मिनेट'],60]]),x=R(2,9);return n([`${x} ${a[0]} = how many ${b[0]}?`,`${x} ${a[1]} = कति ${b[1]}?`],x*k,[k,10],[`${x} × ${k} = ${x*k}`])}],f:`
What is the SI unit of length? ~ लम्बाइको SI एकाइ कुन हो? || Metre ~ मिटर | Foot ~ फिट | Mile ~ माइल
What is the SI unit of mass? ~ पिण्डको SI एकाइ कुन हो? || Kilogram ~ किलोग्राम | Pathi ~ पाथी | Litre ~ लिटर
How many mana make one pathi? ~ एक पाथीमा कति माना हुन्छ? || 8 | 4 | 10
Which tool measures mass? ~ पिण्ड नाप्ने साधन कुन हो? |balance-scale| Beam balance ~ तराजु | Stopwatch ~ स्टपवाच | Thermometer ~ थर्मोमिटर`}),
wk('Temperature, area and volume ~ तापक्रम, क्षेत्रफल र आयतन','Water freezes at 0°C and boils at 100°C. ~ पानी 0°C मा जम्छ र 100°C मा उम्लिन्छ।','thermometer',{m:[
 ()=>{const [a,b]=[R(3,15),R(2,9)];return n([`A table top is ${a} m by ${b} m. What is its area?`,`${a} मि. लामो र ${b} मि. चौडा सतहको क्षेत्रफल कति?`],a*b,[a,b],[`${a} × ${b} = ${a*b}`],null,x=>`${x} m²`)},
 ()=>{const a=R(4,14)*10,b=R(1,12)*5;return n([`A cylinder shows ${a} ml. A stone goes in and it shows ${a+b} ml. What is the stone’s volume?`,`सिलिन्डरमा ${a} मिलि थियो। ढुङ्गा हाल्दा ${a+b} मिलि भयो। ढुङ्गाको आयतन कति?`],b,[5,10],[`${a+b} − ${a} = ${b}`],'rock',x=>`${x} cm³`)}],f:`
What is normal human body temperature? ~ मानिसको सामान्य तापक्रम कति हो? |thermometer| 37°C | 27°C | 47°C
At what temperature does water boil at sea level? ~ समुद्र सतहमा पानी कतिमा उम्लिन्छ? || 100°C | 50°C | 0°C
At what temperature does ice melt? ~ बरफ कतिमा पग्लन्छ? |ice| 0°C | 10°C | 100°C
What is 0°C in Fahrenheit? ~ 0°C बराबर कति फरेनहाइट हुन्छ? || 32°F | 0°F | 100°F
Which liquid is used in many thermometers today? ~ आजकल धेरै थर्मोमिटरमा के राखिन्छ? |thermometer| Coloured alcohol ~ रङ्गीन अल्कोहल | Milk ~ दुध | Oil ~ तेल
Which tool measures liquid volume? ~ तरलको आयतन केले नापिन्छ? || Measuring cylinder ~ नाप्ने सिलिन्डर | Ruler ~ स्केल | Balance ~ तराजु
1 litre is the same as... ~ 1 लिटर कति हो? || 1000 cm³ | 100 cm³ | 10 cm³
How can you find the area of a leaf? ~ पातको क्षेत्रफल कसरी निकाल्ने? |leaf-fluttering-in-wind| Count squares on graph paper ~ ग्राफ कागजका कोठा गनेर | Weigh it ~ तौलेर | Smell it ~ सुँघेर`}),
wk('Technology and computer parts ~ प्रविधि र कम्प्युटरका भाग','Input, process, output, storage. ~ इनपुट, प्रशोधन, आउटपुट, भण्डारण।','desktop-computer',{s:`
Which one is an input device? ~ इनपुट साधन कुन हो? | Keyboard ~ किबोर्ड, Scanner ~ स्क्यानर, Microphone ~ माइक्रोफोन | It puts data in. ~ यसले सूचना भित्र पठाउँछ।
Which one is an output device? ~ आउटपुट साधन कुन हो? | Monitor ~ मनिटर, Printer ~ प्रिन्टर, Speaker ~ स्पिकर | It gives results out. ~ यसले नतिजा बाहिर दिन्छ।
Which one is a storage device? ~ भण्डारण साधन कुन हो? | Hard disk ~ हार्ड डिस्क, Pen drive ~ पेन ड्राइभ, Memory card ~ मेमोरी कार्ड | It keeps data. ~ यसले सूचना जोगाउँछ।`,f:`
What does CPU stand for? ~ CPU को पूरा रूप के हो? || Central Processing Unit ~ सेन्ट्रल प्रोसेसिङ युनिट | Computer Power Use ~ कम्प्युटर पावर युज | Copy Paste Undo ~ कपी पेस्ट अनडु
Which memory is lost when power goes off? ~ बिजुली जाँदा कुन मेमोरी मेटिन्छ? || RAM | ROM | DVD
Which one is older farm technology? ~ पुरानो कृषि प्रविधि कुन हो? |ox| Wooden plough ~ काठको हलो | Tractor ~ ट्र्याक्टर | Drone ~ ड्रोन
What is technology? ~ प्रविधि के हो? |gear| Using science to solve problems ~ विज्ञानको व्यावहारिक प्रयोग | Only computers ~ कम्प्युटर मात्र | A kind of food ~ एक किसिमको खाना`}),
wk('Word, Excel and PowerPoint ~ वर्ड, एक्सेल र पावरपोइन्ट','Word for writing, Excel for tables, PowerPoint for slides. ~ वर्ड लेख्न, एक्सेल तालिका, पावरपोइन्ट स्लाइड।','bar-chart',{s:`
Which job is best in a word processor? ~ वर्ड प्रोसेसरमा गर्ने काम कुन हो? | Writing a letter ~ चिठी लेख्नु, Typing an essay ~ निबन्ध टाइप गर्नु, Making a notice ~ सूचना बनाउनु | It is for text. ~ यो लेखाइका लागि हो।
Which job is best in a spreadsheet? ~ स्प्रेडसिटमा गर्ने काम कुन हो? | Adding up marks ~ प्राप्ताङ्क जोड्नु, Keeping shop accounts ~ पसलको हिसाब, Drawing a bar chart from data ~ तथ्याङ्कबाट चार्ट | It is for numbers. ~ यो अङ्कका लागि हो।
Which job is best in slides? ~ स्लाइडमा गर्ने काम कुन हो? | Showing a talk to a class ~ कक्षामा प्रस्तुति, Presenting photos with titles ~ शीर्षकसहित फोटो देखाउनु | It is for showing people. ~ यो देखाउनका लागि हो।`,f:`
A box in a spreadsheet is a... ~ स्प्रेडसिटको एउटा कोठालाई के भनिन्छ? || Cell ~ सेल | Slide ~ स्लाइड | Folder ~ फोल्डर
What is cell B3? ~ सेल B3 भनेको के हो? || Column B, row 3 ~ स्तम्भ B, लहर 3 | Row B, column 3 ~ लहर B, स्तम्भ 3 | Page 3 ~ पृष्ठ 3
Which sign starts a formula? ~ सूत्र कुन चिह्नबाट सुरु हुन्छ? || = | ? | #
What does =SUM(A1:A4) do? ~ =SUM(A1:A4) ले के गर्छ? || Adds A1 to A4 ~ A1 देखि A4 सम्म जोड्छ | Deletes A1 ~ A1 मेटाउँछ | Prints A4 ~ A4 छाप्छ
Which button makes letters slant? ~ अक्षर ढल्काउने बटन कुन हो? || I (italic) ~ I (इटालिक) | B (bold) ~ B (बोल्ड) | U (underline) ~ U (अन्डरलाइन)
A good slide has... ~ राम्रो स्लाइडमा के हुन्छ? || Few words and a picture ~ थोरै शब्द र चित्र | A full page of text ~ पूरै पाना लेखाइ | Tiny letters ~ ससाना अक्षर`}),
wk('Adaptation ~ अनुकूलन','The body suits the home. ~ शरीर बासस्थानअनुसार मिलेको हुन्छ।','camel',{s:`
Which feature helps life in water? ~ पानीमा बस्न मद्दत गर्ने विशेषता कुन हो? | Fins ~ पखेटा, Gills ~ फुलका, Webbed feet ~ झिल्लीयुक्त खुट्टा | It helps swimming or breathing there. ~ यसले पौडन वा सास फेर्न मद्दत गर्छ।
Which feature helps life in a desert? ~ मरुभूमिमा बस्न मद्दत गर्ने विशेषता कुन हो? | Spines for leaves ~ पातको सट्टा काँडा, Fat in a hump ~ जुरोमा बोसो, Thick juicy stem ~ मोटो रसिलो डाँठ | It saves water or food. ~ यसले पानी वा खाना जोगाउँछ।
Which feature helps life in cold mountains? ~ चिसो हिमालमा बस्न मद्दत गर्ने विशेषता कुन हो? | Thick fur ~ बाक्लो रौँ, Cone-shaped tree ~ सोली आकारको रूख, Fat under the skin ~ छालामुनि बोसो | It keeps warm or drops snow. ~ यसले न्यानो राख्छ वा हिउँ झार्छ।`,f:`
Why do lotus leaves float? ~ कमलको पात किन तैरिन्छ? |lotus| Air spaces inside ~ भित्र हावा भएकाले | Heavy roots ~ गह्रौँ जराले | Iron inside ~ भित्र फलाम भएर
Why does water hyacinth have a spongy stem? ~ जलकुम्भीको डाँठ किन स्पन्ज जस्तो हुन्छ? || To float ~ तैरिन | To bite ~ टोक्न | To fly ~ उड्न
A bird has hollow bones. This helps it... ~ चराका हाड खोक्रा हुन्छन्। यसले के गर्न सजिलो हुन्छ? |bird| Fly ~ उड्न | Dig ~ खन्न | Dive deep ~ गहिरो डुब्न
A plant that lives in water is a... ~ पानीमा हुर्कने बिरुवालाई के भनिन्छ? || Hydrophyte ~ जलीय वनस्पति | Xerophyte ~ मरुभूमीय वनस्पति | Fungus ~ ढुसी
A plant that lives in a dry place is a... ~ सुक्खा ठाउँमा हुर्कने बिरुवालाई के भनिन्छ? |cactus| Xerophyte ~ मरुभूमीय वनस्पति | Hydrophyte ~ जलीय वनस्पति | Moss ~ झ्याउ`}),
wk('Classes of vertebrates ~ मेरुदण्डीको वर्गीकरण','Check skin, breathing, eggs and blood. ~ छाला, श्वास, अन्डा र रगत हेर।','frog',{m:[()=>{const M=[[['wet scales, gills, fins','ओसिलो कत्ला, फुलका, पखेटा'],['Fish','माछा']],[['wet bare skin, eggs in water','ओसिलो नाङ्गो छाला, पानीमा अन्डा'],['Amphibian','उभयचर']],[['dry scales, eggs on land, lungs','सुक्खा कत्ला, जमिनमा अन्डा, फोक्सो'],['Reptile','सरीसृप']],[['feathers, beak, hollow bones','प्वाँख, चुच्चो, खोक्रा हाड'],['Bird','चरा']],[['hair, milk for the young','रौँ, बच्चालाई दुध'],['Mammal','स्तनधारी']]],[a,x,y]=shuf(M);return q([`Which class has ${a[0][0]}?`,`${a[0][1]} हुने वर्ग कुन हो?`],a[1],[x[1],y[1]],[[`${a[1][0]}: ${a[0][0]}.`,`${a[1][1]}: ${a[0][1]}।`]])}],s:`
Which one keeps the same body temperature? ~ शरीरको तापक्रम स्थिर रहने कुन हो? | Eagle ~ चिल, Dolphin ~ सोंस, Rabbit ~ खरायो | It is warm-blooded. ~ यो उष्ण रक्त हुने हो।
Which one’s body temperature changes with the place? ~ वातावरणअनुसार तापक्रम बदलिने कुन हो? | Crocodile ~ गोही, Toad ~ खस्रे भ्यागुतो, Trout ~ ट्राउट माछा | It is cold-blooded. ~ यो शीत रक्त हुने हो।
Which one has no backbone? ~ मेरुदण्ड नभएको कुन हो? | Snail ~ शङ्खेकीरा, Spider ~ माकुरा, Earthworm ~ गँड्यौला | It is an invertebrate. ~ यो अमेरुदण्डी हो।`,f:`
Which mammal lays eggs? ~ अन्डा पार्ने स्तनधारी कुन हो? || Platypus ~ प्लाटिपस | Bat ~ चमेरो | Whale ~ ह्वेल
How many chambers has a frog’s heart? ~ भ्यागुताको मुटुमा कति कोठा हुन्छन्? |frog| 3 | 2 | 4
How many chambers has a fish’s heart? ~ माछाको मुटुमा कति कोठा हुन्छन्? |fish| 2 | 3 | 4
A bat is a mammal because it... ~ चमेरो स्तनधारी हो किनभने... |bat| Feeds its young milk ~ बच्चालाई दुध खुवाउँछ | Flies ~ उड्छ | Lives in caves ~ गुफामा बस्छ`}),
wk('Flowering and non-flowering plants ~ फूल फुल्ने र नफुल्ने वनस्पति','Phanerogams have flowers or cones. Cryptogams have spores. ~ सपुष्पकमा फूल, अपुष्पकमा बीजाणु हुन्छ।','hibiscus',{s:`
Which one is a flowering plant? ~ फूल फुल्ने वनस्पति कुन हो? | Mustard ~ तोरी, Mango ~ आँप, Rhododendron ~ गुराँस, Rice ~ धान | It makes seeds in fruit. ~ यसको फलभित्र बिउ हुन्छ।
Which one is a non-flowering plant? ~ फूल नफुल्ने वनस्पति कुन हो? | Fern ~ उन्यु, Moss ~ झ्याउ, Algae ~ लेउ | It spreads by spores. ~ यो बीजाणुबाट फैलिन्छ।`,f:`
Cryptogams make new plants from... ~ अपुष्पक वनस्पति केबाट उम्रन्छन्? || Spores ~ बीजाणु | Fruits ~ फल | Flowers ~ फूल
Where are fern spores found? ~ उन्युका बीजाणु कहाँ हुन्छन्? |herb| Under the leaves ~ पातको तल्लो भागमा | In the root ~ जरामा | In a flower ~ फूलमा
Which plant has seeds in cones, not in fruit? ~ फलमा होइन, सिम्टामा बिउ हुने रूख कुन हो? |evergreen-tree| Pine ~ सल्लो | Mango ~ आँप | Moss ~ झ्याउ
Which plant has no true root, stem or leaf? ~ जरा, डाँठ र पात नछुट्टिएको कुन हो? || Algae ~ लेउ | Mustard ~ तोरी | Pine ~ सल्लो
Why are mushrooms not plants? ~ च्याउ किन वनस्पति होइन? |mushroom| They cannot make food ~ आफ्नो खाना बनाउँदैन | They are small ~ सानो हुन्छ | They are white ~ सेतो हुन्छ
What green matter do plants have? ~ वनस्पतिमा हुने हरियो पदार्थ के हो? |leafy-green| Chlorophyll ~ हरितकण | Paint ~ रङ | Blood ~ रगत
Which one is a monocot? ~ एकदलीय वनस्पति कुन हो? |ear-of-corn| Maize ~ मकै | Bean ~ सिमी | Pea ~ केराउ
Dicot leaves have veins like a... ~ दुईदलीय पातका नसा कस्ता हुन्छन्? |leaf-fluttering-in-wind| Net ~ जाली जस्ता | Ladder of straight lines ~ सिधा समानान्तर धर्का | Ring ~ औँठी जस्ता`}),
wk('Biodiversity ~ जैविक विविधता','Many kinds of life in one place. ~ एकै ठाउँमा धेरै किसिमका जीव।','national-park',{s:`
Which one harms biodiversity? ~ जैविक विविधतालाई हानि गर्ने कुन हो? | Hunting ~ सिकार, Forest fire ~ डढेलो, Building over wetlands ~ सिमसार मासेर घर बनाउनु | Homes or lives are lost. ~ बासस्थान वा जीवन नष्ट हुन्छ।
Which one protects biodiversity? ~ जैविक विविधता जोगाउने कुन हो? | National park ~ राष्ट्रिय निकुञ्ज, Seed bank ~ बिउ बैंक, Community forest ~ सामुदायिक वन | It keeps living things safe. ~ यसले जीवलाई सुरक्षित राख्छ।`,f:`
Which park is famous for one-horned rhinos? ~ एकसिङ्गे गैँडाका लागि प्रसिद्ध निकुञ्ज कुन हो? |rhinoceros| Chitwan ~ चितवन | Rara ~ रारा | Sagarmatha ~ सगरमाथा
Where is Nepal’s big reserve for wild water buffalo? ~ अर्नाका लागि प्रसिद्ध आरक्ष कुन हो? |water-buffalo| Koshi Tappu ~ कोशीटप्पु | Rara ~ रारा | Langtang ~ लाङटाङ
Where is the only hunting reserve of Nepal? ~ नेपालको एक मात्र सिकार आरक्ष कुन हो? || Dhorpatan ~ ढोरपाटन | Chitwan ~ चितवन | Bardiya ~ बर्दिया
A species with no living members left is... ~ एउटै पनि नबाँचेको प्रजाति के हो? |dodo| Extinct ~ लोप भइसकेको | Common ~ प्रशस्त | Pet ~ घरपालुवा
A species that may soon die out is... ~ छिट्टै लोप हुन सक्ने प्रजाति के हो? |tiger| Endangered ~ लोपोन्मुख | Extinct ~ लोप भइसकेको | Common ~ प्रशस्त
Why does Nepal have so many kinds of life? ~ नेपालमा धेरै किसिमका जीव किन छन्? |snow-capped-mountain| Land from very low to very high ~ धेरै होचोदेखि अग्लो भूभाग | It has a sea ~ समुद्र भएर | It is flat ~ समथर भएर
A plant or animal found only in one place is... ~ एउटै ठाउँमा मात्र पाइने जीवलाई के भनिन्छ? || Endemic ~ रैथाने | Extinct ~ लोप | Common ~ साझा
The spiny babbler is found only in... ~ काँडे भ्याकुर कहाँ मात्र पाइन्छ? |bird| Nepal ~ नेपाल | Japan ~ जापान | Brazil ~ ब्राजिल`}),
wk('Ecosystem and relationships ~ पारिस्थितिक प्रणाली र सम्बन्ध','Living and non-living parts work together. ~ जैविक र अजैविक भाग सँगै काम गर्छन्।','honeybee',{m:[pairs([['Bee and flower','मौरी र फूल',['Both gain','दुवैलाई फाइदा']],['Tick and dog','किर्ना र कुकुर',['One gains, one is harmed','एकलाई फाइदा, अर्कोलाई हानि']],['Orchid on a tree','रूखमा सुनाखरी',['One gains, no harm','एकलाई फाइदा, अर्कोलाई हानि छैन']],['Tiger and deer','बाघ र मृग',['One eats the other','एकले अर्कोलाई खान्छ']]],a=>`${a}: what kind of link is it?`,a=>`${a}: यो कस्तो सम्बन्ध हो?`)],f:`
Which gas do plants take that animals breathe out? ~ जनावरले फाल्ने कुन ग्यास वनस्पतिले लिन्छ? || Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Helium ~ हिलियम
What do microbes do with dead leaves? ~ सूक्ष्म जीवले मरेका पातलाई के गर्छन्? |fallen-leaf| Turn them into manure ~ मल बनाउँछन् | Paint them ~ रङ लगाउँछन् | Freeze them ~ जमाउँछन्
Which microbe turns milk into curd? ~ दुधलाई दही बनाउने सूक्ष्म जीव कुन हो? |glass-of-milk| Bacteria ~ ब्याक्टेरिया | Virus ~ भाइरस | Mosquito ~ लामखुट्टे
Which microbe makes bread rise? ~ पाउरोटी फुलाउने सूक्ष्म जीव कुन हो? |bread| Yeast ~ यिस्ट | Virus ~ भाइरस | Algae ~ लेउ
Which one is a water ecosystem? ~ जलीय पारिस्थितिक प्रणाली कुन हो? || Pond ~ पोखरी | Forest ~ वन | Desert ~ मरुभूमि
Bacteria in the roots of beans give the soil... ~ सिमीको जराका ब्याक्टेरियाले माटोलाई के दिन्छन्? |beans| Nitrogen ~ नाइट्रोजन | Salt ~ नुन | Plastic ~ प्लास्टिक
Which one is a producer in a pond? ~ पोखरीको उत्पादक कुन हो? || Algae ~ लेउ | Fish ~ माछा | Heron ~ बकुल्ला
Frogs vanish from a rice field. Insects will... ~ धानखेतबाट भ्यागुता हराए कीरा के हुन्छन्? |frog| Increase ~ बढ्छन् | Vanish ~ हराउँछन् | Stay the same ~ उस्तै रहन्छन्`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Photosynthesis ~ प्रकाश संश्लेषण','Carbon dioxide + water + light → food + oxygen. ~ कार्बन डाइअक्साइड + पानी + प्रकाश → खाना + अक्सिजन।','leafy-green',{s:`
Which one goes into photosynthesis? ~ प्रकाश संश्लेषणमा चाहिने कुन हो? | Carbon dioxide ~ कार्बन डाइअक्साइड, Water ~ पानी, Sunlight ~ सूर्यको प्रकाश | The leaf needs it. ~ पातलाई यो चाहिन्छ।
Which one comes out of photosynthesis? ~ प्रकाश संश्लेषणबाट बन्ने कुन हो? | Glucose ~ ग्लुकोज, Oxygen ~ अक्सिजन | The leaf makes it. ~ पातले यो बनाउँछ।
Which one plays no part in photosynthesis? ~ प्रकाश संश्लेषणमा काम नलाग्ने कुन हो? | Sound ~ आवाज, Smoke ~ धुवाँ, Sand ~ बालुवा | A leaf does not use it. ~ पातले यो प्रयोग गर्दैन।`,f:`
Which liquid tests a leaf for starch? ~ पातमा माड छ कि छैन केले जाँचिन्छ? || Iodine ~ आयोडिन | Milk ~ दुध | Vinegar ~ सिर्का
Starch with iodine turns... ~ माडमा आयोडिन हाल्दा कस्तो हुन्छ? || Blue-black ~ निलो कालो | Red ~ रातो | White ~ सेतो
A plant is kept in the dark for days. Its leaf has... ~ बिरुवा धेरै दिन अँध्यारोमा राखे पातमा के हुन्छ? |potted-plant| No starch ~ माड हुँदैन | More starch ~ धेरै माड | More oxygen ~ धेरै अक्सिजन
Through which holes do gases enter a leaf? ~ पातभित्र ग्यास कहाँबाट पस्छ? || Stomata ~ रन्ध्र | Roots ~ जरा | Petals ~ पत्रदल
Which part of a plant is the food factory? ~ वनस्पतिको खाना कारखाना कुन हो? |leafy-green| Leaf ~ पात | Root ~ जरा | Flower ~ फूल
Bubbles from a water plant in sunlight are... ~ घाममा जलीय वनस्पतिबाट निस्कने फोका के हुन्? || Oxygen ~ अक्सिजन | Steam ~ बाफ | Smoke ~ धुवाँ
Which colour is chlorophyll? ~ हरितकणको रङ कस्तो हुन्छ? || Green ~ हरियो | Red ~ रातो | Blue ~ नीलो`}),
wk('Digestive system ~ पाचन प्रणाली','Teeth crush. Juices break food down. The small intestine takes it in. ~ दाँतले पिस्छ, रसले पचाउँछ, सानो आन्द्राले सोस्छ।','tooth',{m:[pairs([['Mouth','मुख',['Chews and wets food','खाना चपाउने र भिजाउने']],['Food pipe','खानानली',['Pushes food down','खाना तल सार्ने']],['Stomach','पेट',['Mixes food with acid','अम्ल मिसाउने']],['Small intestine','सानो आन्द्रा',['Takes food into the blood','पोषण रगतमा सोस्ने']],['Large intestine','ठुलो आन्द्रा',['Takes back water','पानी सोस्ने']],['Rectum and anus','मलाशय र मलद्वार',['Pass out waste','दिसा बाहिर पठाउने']]],a=>`${a}: what does it do?`,a=>`${a}ले के काम गर्छ?`)],f:`
Which organ makes bile? ~ पित्त बनाउने अङ्ग कुन हो? || Liver ~ कलेजो | Heart ~ मुटु | Lungs ~ फोक्सो
Bile helps to digest... ~ पित्तले के पचाउन मद्दत गर्छ? || Fat ~ चिल्लो पदार्थ | Water ~ पानी | Salt ~ नुन
Which juice comes from the mouth? ~ मुखबाट निस्कने रस कुन हो? |mouth| Saliva ~ र्‍याल | Bile ~ पित्त | Blood ~ रगत
Saliva starts to digest... ~ र्‍यालले के पचाउन सुरु गर्छ? |cooked-rice| Starch ~ माड | Bone ~ हाड | Oil ~ तेल
What helps food move well in the gut? ~ आन्द्रामा खाना सजिलै सार्न केले मद्दत गर्छ? |leafy-green| Fibre ~ रेसादार खाना | Sweets ~ मिठाई | Ice ~ बरफ
Tiny fingers inside the small intestine are... ~ सानो आन्द्राभित्रका औँला जस्ता भाग के हुन्? || Villi ~ भिल्लाई | Teeth ~ दाँत | Ribs ~ करङ`}),
wk('Modes of nutrition ~ पोषणका तरिका','Autotrophs make food. Heterotrophs take food. ~ स्वपोषीले खाना बनाउँछ, परपोषीले अरूबाट लिन्छ।','mushroom',{s:`
Which one makes its own food? ~ आफ्नो खाना आफैँ बनाउने कुन हो? | Rice plant ~ धानको बोट, Algae ~ लेउ, Pine tree ~ सल्लो | It is an autotroph. ~ यो स्वपोषी हो।
Which one lives on dead things? ~ मरेका वस्तुबाट पोषण लिने कुन हो? | Mushroom ~ च्याउ, Bread mould ~ रोटीको ढुसी | It is a saprophyte. ~ यो मृतोपजीवी हो।
Which one lives on another living thing? ~ अर्को जीवमा बसेर पोषण लिने कुन हो? | Louse ~ जुम्रा, Tapeworm ~ फित्ते जुका, Dodder ~ आकाशबेली | It is a parasite. ~ यो परजीवी हो।
Which one takes in whole food and digests it? ~ खाना खाएर भित्र पचाउने कुन हो? | Goat ~ बाख्रा, Human ~ मानिस, Hen ~ कुखुरा | It eats, then digests inside. ~ यसले खाएर शरीरभित्र पचाउँछ।`,f:`
Which plant catches insects? ~ कीरा समात्ने वनस्पति कुन हो? || Pitcher plant ~ घडा वनस्पति | Rose ~ गुलाब | Bamboo ~ बाँस
Why does the pitcher plant catch insects? ~ घडा वनस्पतिले कीरा किन समात्छ? || To get nitrogen ~ नाइट्रोजन पाउन | For fun ~ रमाइलोका लागि | To drink ~ पानी पिउन`}),
wk('Rest and motion ~ स्थिरता र गति','Motion is judged against something near. ~ गति नजिकको वस्तुसँग तुलना गरेर थाहा हुन्छ।','bus',{s:`
Which one is motion in a straight line? ~ सरल रेखीय गति कुन हो? | A falling stone ~ खस्दै गरेको ढुङ्गा, A lift going up ~ माथि जाँदै गरेको लिफ्ट | It does not turn. ~ यो बाङ्गिँदैन।
Which one is circular motion? ~ वृत्ताकार गति कुन हो? | A turning fan ~ घुमिरहेको पङ्खा, The Earth round the sun ~ सूर्यलाई घुम्ने पृथ्वी, A rote ping ~ रोटे पिङ | It goes round. ~ यो घुम्छ।
Which one is to-and-fro motion? ~ दोलन गति कुन हो? | A swing ~ पिङ, A clock pendulum ~ घडीको पेन्डुलम | It goes and comes back. ~ यो जान्छ र फर्कन्छ।`,m:[
 ()=>{const s=R(2,12)*5,t=R(2,6);return n([`A bus goes ${s*t} km in ${t} hours. What is its speed in km per hour?`,`बस ${t} घण्टामा ${s*t} किमी जान्छ। प्रतिघण्टा कति किमी?`],s,[5,t],[`${s*t} ÷ ${t} = ${s}`],'bus')},
 ()=>{const s=R(2,9),t=R(3,12);return n([`You walk ${s} m each second. How far in ${t} seconds?`,`हरेक सेकेन्ड ${s} मि. हिँड्छौ। ${t} सेकेन्डमा कति मिटर?`],s*t,[s,t],[`${s} × ${t} = ${s*t}`],'person-walking')}],f:`
You sit in a moving bus. Next to the driver you are... ~ चलिरहेको बसमा बसेका छौ। चालकको तुलनामा तिमी के मा छौ? |bus| At rest ~ स्थिर | In motion ~ गतिमा | Flying ~ उडिरहेको
You sit in a moving bus. Next to a tree outside you are... ~ चलिरहेको बसमा छौ। बाहिरको रूखको तुलनामा तिमी के मा छौ? |bus| In motion ~ गतिमा | At rest ~ स्थिर | Asleep ~ निद्रामा
Speed equals... ~ गति कसरी निकालिन्छ? |stopwatch| Distance ÷ time ~ दुरी ÷ समय | Time ÷ distance ~ समय ÷ दुरी | Distance × time ~ दुरी × समय`}),
wk('Force ~ बल','A force is a push or a pull. It is measured in newtons. ~ बल भनेको धकेल्नु वा तान्नु हो। एकाइ न्युटन।','oncoming-fist',{s:`
Which one is a push? ~ धकेल्ने बल कुन हो? | Kicking a ball ~ बल हान्नु, Closing a drawer ~ घर्रा लगाउनु, Pressing a switch ~ स्विच थिच्नु | The force goes away from you. ~ बल आफूबाट पर जान्छ।
Which one is a pull? ~ तान्ने बल कुन हो? | Drawing water from a well ~ इनारबाट पानी तान्नु, Tug of war ~ डोरी तान्ने खेल, Opening a drawer ~ घर्रा खोल्नु | The force comes towards you. ~ बल आफूतिर आउँछ।`,f:`
Which force pulls everything down? ~ सबै वस्तुलाई तल तान्ने बल कुन हो? |red-apple| Gravity ~ गुरुत्वाकर्षण | Friction ~ घर्षण | Magnetism ~ चुम्बकत्व
Which force slows a sliding box? ~ घिस्रिरहेको बाकसलाई ढिलो पार्ने बल कुन हो? |package| Friction ~ घर्षण | Gravity ~ गुरुत्वाकर्षण | Light ~ प्रकाश
What is the unit of force? ~ बलको एकाइ के हो? || Newton ~ न्युटन | Metre ~ मिटर | Second ~ सेकेन्ड
Which floor has the least friction? ~ घर्षण सबैभन्दा कम कहाँ हुन्छ? |ice| Ice ~ बरफ | Carpet ~ कार्पेट | Gravel ~ गिटी
How do we cut friction in a machine? ~ यन्त्रमा घर्षण कसरी घटाउने? |gear| Add oil ~ तेल हालेर | Add sand ~ बालुवा हालेर | Add water and rust ~ खिया लगाएर
Why do shoes have rough soles? ~ जुत्ताको पैताला खस्रो किन हुन्छ? |running-shoe| For more grip ~ नचिप्लन | To look new ~ नयाँ देखिन | To be cheap ~ सस्तो हुन
A force can change a thing’s... ~ बलले वस्तुको के बदल्न सक्छ? || Speed, direction or shape ~ वेग, दिशा वा आकार | Name ~ नाम | Age ~ उमेर
Two teams pull equally in tug of war. The rope... ~ डोरी तान्दा दुवै पक्षको बल बराबर भए डोरी के हुन्छ? || Stays still ~ सर्दैन | Flies up ~ माथि उड्छ | Goes left ~ बायाँ सर्छ
Which force works without touching? ~ नछोई काम गर्ने बल कुन हो? |magnet| Magnetic force ~ चुम्बकीय बल | A kick ~ लात्ती | Friction ~ घर्षण`}),
wk('Simple machines ~ सरल यन्त्र','Lever, pulley, wheel and axle, slope, screw, wedge. ~ उत्तोलक, घिर्नी, पाङ्ग्रा, छड्के सतह, पेच, फेस।','hammer-and-wrench',{s:`
Which one is a lever? ~ उत्तोलक कुन हो? | Crowbar ~ गल, Dhiki ~ ढिकी, Nail clipper ~ नेलकटर | It turns on a fulcrum. ~ यो आलम्बमा घुम्छ।
Which one uses a pulley? ~ घिर्नी प्रयोग हुने कुन हो? | Well with a rope wheel ~ घिर्नी भएको इनार, Flagpole ~ झन्डाको डन्डी, Crane ~ क्रेन | A rope goes over a wheel. ~ डोरी पाङ्ग्रामाथि जान्छ।
Which one is a wheel and axle? ~ पाङ्ग्रा र अक्ष कुन हो? | Screwdriver handle ~ पेचकसको बिँड, Door knob ~ ढोकाको गोलो ह्यान्डल, Bicycle pedal ~ साइकलको पाउदान | A big part turns a small rod. ~ ठुलो भागले सानो डन्डी घुमाउँछ।
Which one is a slope? ~ छड्के सतह कुन हो? | Ramp for wheelchairs ~ ह्विलचेयरको र्‍याम्प, Plank to load a truck ~ ट्रकमा लोड गर्ने फल्याक, Hill road ~ पहाडी बाटो | It lifts little by little. ~ यसले बिस्तारै माथि पुर्‍याउँछ।
Which one is a wedge? ~ फेस कुन हो? | Axe ~ बन्चरो, Knife ~ चक्कु, Khukuri ~ खुकुरी | A thin edge splits things. ~ पातलो धारले चिर्छ।
Which one is a screw? ~ पेच कुन हो? | Bottle cap ~ बोतलको बिर्को, Water tap ~ पानीको धारा, Bolt ~ बोल्ट | It is a slope wound round. ~ यो बेरिएको छड्के सतह हो।`}),
wk('Levers and balance ~ उत्तोलक र सन्तुलन','Load × its distance = effort × its distance. ~ भार × भारभुजा = बल × बलभुजा।','balance-scale',{m:[
 ()=>{const [l,a,b]=pick([[10,2,4],[20,3,6],[30,2,6],[40,1,4],[12,4,6],[24,2,8],[50,2,10],[18,2,6]]),e=l*a/b;return n([`A ${l} N load is ${a} m from the fulcrum. The effort is ${b} m away. How big is the effort?`,`${l} N भार आलम्बबाट ${a} मि. टाढा छ। बल ${b} मि. टाढा भए कति बल चाहिन्छ?`],e,[1,2],[`${l} × ${a} = ${l*a}`,`${l*a} ÷ ${b} = ${e}`],null,x=>`${x} N`)},
 ()=>{const e=R(2,9)*5,k=R(2,6);return n([`A machine lifts ${e*k} N with ${e} N of effort. What is its mechanical advantage?`,`यन्त्रले ${e} N बलले ${e*k} N भार उठाउँछ। यान्त्रिक फाइदा कति?`],k,[1,2],[`${e*k} ÷ ${e} = ${k}`])}],s:`
Which lever has the fulcrum in the middle? ~ बिचमा आलम्ब हुने उत्तोलक कुन हो? | Seesaw ~ ढिकीच्याउँ, Scissors ~ कैँची, Pliers ~ पिन्सा | It is a first class lever. ~ यो पहिलो वर्गको हो।
Which lever has the load in the middle? ~ बिचमा भार हुने उत्तोलक कुन हो? | Wheelbarrow ~ एकपाङ्ग्रे गाडा, Nutcracker ~ सरौतो, Bottle opener ~ बोतल खोल्ने साधन | It is a second class lever. ~ यो दोस्रो वर्गको हो।
Which lever has the effort in the middle? ~ बिचमा बल हुने उत्तोलक कुन हो? | Tongs ~ चिम्टा, Broom ~ कुचो, Spade ~ साबेल | It is a third class lever. ~ यो तेस्रो वर्गको हो।`,f:`
The point where a lever turns is the... ~ उत्तोलक घुम्ने बिन्दु के हो? || Fulcrum ~ आलम्ब | Load ~ भार | Effort ~ बल`}),
wk('Energy and its changes ~ शक्ति र रूपान्तरण','Energy cannot be made or destroyed, only changed. ~ शक्ति बनाउन वा नष्ट गर्न सकिँदैन, रूप मात्र फेरिन्छ।','high-voltage',{m:[pairs([['Electric heater','विद्युतीय हिटर',['Electric to heat','विद्युत्बाट ताप']],['Motor','मोटर',['Electric to movement','विद्युत्बाट गति']],['Generator','जेनेरेटर',['Movement to electric','गतिबाट विद्युत्']],['Solar cell','सौर्य सेल',['Light to electric','प्रकाशबाट विद्युत्']],['Loudspeaker','लाउडस्पिकर',['Electric to sound','विद्युत्बाट ध्वनि']],['Microphone','माइक्रोफोन',['Sound to electric','ध्वनिबाट विद्युत्']],['Dry cell','ड्राइ सेल',['Chemical to electric','रासायनिकबाट विद्युत्']],['Green leaf','हरियो पात',['Light to chemical','प्रकाशबाट रासायनिक']]],a=>`${a}: how does energy change?`,a=>`${a}मा शक्ति कसरी बदलिन्छ?`)],f:`
Energy is the power to do... ~ शक्ति भनेको के गर्ने क्षमता हो? || Work ~ कार्य | Nothing ~ केही नगर्ने | Colour ~ रङ
What is the SI unit of energy? ~ शक्तिको SI एकाइ के हो? || Joule ~ जुल | Metre ~ मिटर | Newton ~ न्युटन
The main source of energy on Earth is the... ~ पृथ्वीमा शक्तिको मुख्य स्रोत के हो? |sun| Sun ~ सूर्य | Moon ~ चन्द्रमा | Sea ~ समुद्र
Which energy is stored in petrol? ~ पेट्रोलमा कुन शक्ति हुन्छ? |fuel-pump| Chemical ~ रासायनिक | Sound ~ ध्वनि | Light ~ प्रकाश`}),
wk('Kinetic and potential energy ~ गतिज र स्थितिज शक्ति','Moving: kinetic. Raised or stretched: potential. ~ चलिरहेको: गतिज। माथि वा तन्किएको: स्थितिज।','roller-coaster',{s:`
Which one has kinetic energy? ~ गतिज शक्ति भएको कुन हो? | A flying bird ~ उडिरहेको चरा, Flowing water ~ बगिरहेको पानी, A rolling ball ~ गुडिरहेको बल, Wind ~ बतास | It is moving. ~ यो चलिरहेको छ।
Which one has potential energy? ~ स्थितिज शक्ति भएको कुन हो? | A stretched catapult ~ तन्काएको गुलेली, Water behind a dam ~ बाँधको पानी, A wound-up spring ~ बेरिएको स्प्रिङ, A stone on a cliff ~ भीरमाथिको ढुङ्गा | It is ready to move. ~ यो चल्न तयार छ।`,f:`
A stone falls from a roof. Potential energy turns into... ~ छानाबाट ढुङ्गा खस्दा स्थितिज शक्ति केमा बदलिन्छ? || Kinetic ~ गतिज | Chemical ~ रासायनिक | Light ~ प्रकाश
Kinetic plus potential energy is... ~ गतिज र स्थितिज शक्तिको योग के हो? || Mechanical energy ~ यान्त्रिक शक्ति | Sound energy ~ ध्वनि शक्ति | Heat ~ ताप
A swing at its highest point has the most... ~ पिङ सबैभन्दा माथि हुँदा कुन शक्ति बढी हुन्छ? || Potential energy ~ स्थितिज शक्ति | Kinetic energy ~ गतिज शक्ति | No energy ~ शक्ति हुँदैन
A swing at its lowest point has the most... ~ पिङ सबैभन्दा तल हुँदा कुन शक्ति बढी हुन्छ? || Kinetic energy ~ गतिज शक्ति | Potential energy ~ स्थितिज शक्ति | No energy ~ शक्ति हुँदैन
Which moving thing has more kinetic energy? ~ गतिज शक्ति बढी केमा हुन्छ? |delivery-truck| A fast truck ~ छिटो गुडेको ट्रक | A slow truck ~ ढिलो गुडेको ट्रक | A parked truck ~ रोकिएको ट्रक`}),
wk('Heat ~ ताप','Conduction in solids, convection in liquids and air, radiation through space. ~ सञ्चालन ठोसमा, संवहन तरल र हावामा, विकिरण खाली ठाउँमा।','fire',{s:`
Which one is a good conductor of heat? ~ तापको सुचालक कुन हो? | Copper ~ तामा, Iron ~ फलाम, Aluminium ~ आलुमिनियम | Heat moves through it quickly. ~ ताप यसबाट छिटो सर्छ।
Which one is a bad conductor of heat? ~ तापको कुचालक कुन हो? | Wood ~ काठ, Wool ~ ऊन, Plastic ~ प्लास्टिक, Air ~ हावा | Heat moves through it slowly. ~ ताप यसबाट बिस्तारै सर्छ।`,f:`
A spoon in hot tea gets hot by... ~ तातो चियामा राखेको चम्चा कसरी तात्छ? |spoon| Conduction ~ सञ्चालन | Convection ~ संवहन | Radiation ~ विकिरण
Water in a pot heats up by... ~ भाँडोको पानी कसरी तात्छ? || Convection ~ संवहन | Radiation ~ विकिरण | Friction ~ घर्षण
The sun’s heat crosses space by... ~ सूर्यको ताप खाली ठाउँबाट कसरी आउँछ? |sun| Radiation ~ विकिरण | Conduction ~ सञ्चालन | Convection ~ संवहन
Most things get bigger when they are... ~ धेरैजसो वस्तु कहिले बढ्छन्? || Heated ~ तताउँदा | Cooled ~ चिस्याउँदा | Painted ~ रङ लगाउँदा
Why are gaps left between railway tracks? ~ रेलको लिगबिच खाली ठाउँ किन छोडिन्छ? |railway-track| Metal expands in heat ~ तापले फलाम बढ्ने भएर | To save metal ~ फलाम जोगाउन | For animals ~ जनावरका लागि
Why do woollen clothes keep us warm? ~ ऊनी लुगाले किन न्यानो राख्छ? |scarf| They trap air ~ हावा थुन्छ | They make heat ~ ताप बनाउँछ | They are heavy ~ गह्रौँ हुन्छ
Which colour takes in the most heat? ~ सबैभन्दा धेरै ताप सोस्ने रङ कुन हो? || Black ~ कालो | White ~ सेतो | Silver ~ चाँदी रङ`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Light ~ प्रकाश','Light travels in straight lines and bounces off mirrors. ~ प्रकाश सिधा जान्छ र ऐनामा परावर्तन हुन्छ।','flashlight',{s:`
Which one is luminous? ~ आफैँ बल्ने वस्तु कुन हो? | Sun ~ सूर्य, Candle flame ~ मैनबत्तीको ज्वाला, Firefly ~ जुनकीरी | It gives its own light. ~ यसको आफ्नै प्रकाश हुन्छ।
Which one is non-luminous? ~ आफैँ नबल्ने वस्तु कुन हो? | Moon ~ चन्द्रमा, Book ~ किताब, Mirror ~ ऐना | It only sends back light. ~ यसले अरूको प्रकाश फर्काउँछ मात्र।
Which one is transparent? ~ पारदर्शी वस्तु कुन हो? | Clear glass ~ सफा काँच, Clean water ~ सफा पानी, Air ~ हावा | You can see through it. ~ यसबाट पारि देखिन्छ।
Which one is translucent? ~ अर्धपारदर्शी वस्तु कुन हो? | Oiled paper ~ तेल लगाएको कागज, Frosted glass ~ धमिलो काँच | A little light passes. ~ यसबाट थोरै प्रकाश छिर्छ।
Which one is opaque? ~ अपारदर्शी वस्तु कुन हो? | Wood ~ काठ, Brick wall ~ इँटाको गारो, Metal plate ~ धातुको पाता | No light passes. ~ यसबाट प्रकाश छिर्दैन।`,f:`
Which one is faster? ~ सबैभन्दा छिटो कुन हो? || Light ~ प्रकाश | Sound ~ ध्वनि | A rocket ~ रकेट
We see lightning before thunder because... ~ चट्याङको उज्यालो आवाजभन्दा पहिले किन देखिन्छ? |cloud-with-lightning| Light is faster ~ प्रकाश छिटो हुन्छ | Thunder waits ~ आवाज कुर्छ | Eyes are above ears ~ आँखा माथि छ`}),
wk('Shadow and sundial ~ छाया र सूर्यघडी','A low sun makes long shadows. ~ सूर्य तल हुँदा छाया लामो हुन्छ।','sunrise',{f:`
What is needed for a shadow? ~ छाया बन्न के चाहिन्छ? || Light, an opaque thing, a screen ~ प्रकाश, अपारदर्शी वस्तु, पर्दा | Water only ~ पानी मात्र | Sound ~ ध्वनि
When is your shadow the shortest? ~ छाया सबैभन्दा छोटो कहिले हुन्छ? |sun| Noon ~ मध्याह्न | Early morning ~ बिहानै | Evening ~ साँझ
In the morning your shadow points to the... ~ बिहान छाया कता पर्छ? |sunrise| West ~ पश्चिम | East ~ पूर्व | Up ~ माथि
In the evening your shadow points to the... ~ साँझ छाया कता पर्छ? |sunset| East ~ पूर्व | West ~ पश्चिम | Down ~ तल
What does a sundial show? ~ सूर्यघडीले के देखाउँछ? || Time from a shadow ~ छायाबाट समय | Temperature ~ तापक्रम | Wind ~ हावा
Why can a sundial not work at night? ~ राति सूर्यघडी किन चल्दैन? |crescent-moon| No sunlight ~ घाम हुँदैन | It sleeps ~ सुत्छ | It is cold ~ चिसो हुन्छ
You move a toy nearer to the torch. Its shadow gets... ~ खेलौना टर्चको नजिक लैजाँदा छाया कस्तो हुन्छ? |flashlight| Bigger ~ ठुलो | Smaller ~ सानो | Red ~ रातो
The dark middle of a shadow is the... ~ छायाको गाढा बिचको भाग के हो? || Umbra ~ प्रच्छाया | Penumbra ~ उपच्छाया | Mirror ~ ऐना
The lighter edge of a shadow is the... ~ छायाको हलुका किनार के हो? || Penumbra ~ उपच्छाया | Umbra ~ प्रच्छाया | Lens ~ लेन्स
In a solar eclipse, whose shadow falls on Earth? ~ सूर्यग्रहणमा पृथ्वीमा कसको छाया पर्छ? || The moon’s ~ चन्द्रमाको | The sun’s ~ सूर्यको | Mars’s ~ मङ्गलको
In a lunar eclipse, what is in the middle? ~ चन्द्रग्रहणमा बिचमा के हुन्छ? |full-moon| Earth ~ पृथ्वी | Moon ~ चन्द्रमा | Sun ~ सूर्य
What does a pinhole camera prove? ~ पिनहोल क्यामेराले के प्रमाणित गर्छ? |camera| Light goes in straight lines ~ प्रकाश सिधा जान्छ | Light is heavy ~ प्रकाश गह्रौँ हुन्छ | Light is cold ~ प्रकाश चिसो हुन्छ`}),
wk('Sound ~ ध्वनि','Shaking makes sound. It needs something to travel through. ~ कम्पनले ध्वनि बन्छ। सर्न माध्यम चाहिन्छ।','bell',{s:`
Which one makes a high sound? ~ तीखो आवाज निकाल्ने कुन हो? | Small bell ~ सानो घण्टी, Mosquito ~ लामखुट्टे, Tight thin string ~ कसिएको पातलो तार | It shakes very fast. ~ यो धेरै छिटो कम्पन हुन्छ।
Which one makes a low sound? ~ मोटो आवाज निकाल्ने कुन हो? | Big drum ~ ठुलो नगरा, Loose thick string ~ खुकुलो मोटो तार, Bull ~ साँढे | It shakes slowly. ~ यो बिस्तारै कम्पन हुन्छ।`,f:`
How is sound made? ~ ध्वनि कसरी बन्छ? |drum| By shaking ~ कम्पनले | By colour ~ रङले | By sleeping ~ सुतेर
Where can sound not travel? ~ ध्वनि कहाँ सर्न सक्दैन? |astronaut| In empty space ~ शून्य अन्तरिक्षमा | In water ~ पानीमा | In wood ~ काठमा
In which does sound travel fastest? ~ ध्वनि सबैभन्दा छिटो केमा सर्छ? || Steel ~ स्टिल | Water ~ पानी | Air ~ हावा
Sound that bounces back is an... ~ फर्केर आउने ध्वनि के हो? |mountain| Echo ~ प्रतिध्वनि | Umbra ~ प्रच्छाया | Orbit ~ कक्ष
Which one soaks up sound? ~ ध्वनि सोस्ने वस्तु कुन हो? || Thick curtain ~ बाक्लो पर्दा | Tile wall ~ टायलको भित्ता | Glass ~ काँच
About how far does sound go in one second in air? ~ हावामा ध्वनि एक सेकेन्डमा करिब कति जान्छ? || 340 m | 3 m | 34 km
Which animal finds its way by echo? ~ प्रतिध्वनिले बाटो पत्ता लगाउने जनावर कुन हो? |bat| Bat ~ चमेरो | Cow ~ गाई | Hen ~ कुखुरा
Which part of the ear shakes first? ~ कानको कुन भाग पहिले कम्पन हुन्छ? |ear| Eardrum ~ कानको जाली | Ear lobe ~ कानको लोती | Hair ~ कपाल
Loudness is measured in... ~ आवाजको चर्कोपन केमा नापिन्छ? || Decibels ~ डेसिबल | Litres ~ लिटर | Metres ~ मिटर`}),
wk('Magnets ~ चुम्बक','Unlike poles pull. Like poles push. ~ फरक ध्रुव तान्छन्। उस्तै ध्रुव धकेल्छन्।','magnet',{s:`
Which one does a magnet pull? ~ चुम्बकले तान्ने वस्तु कुन हो? | Iron nail ~ फलामको किला, Steel pin ~ स्टिलको पिन, Nickel ~ निकेल | It is a magnetic material. ~ यो चुम्बकीय पदार्थ हो।
Which one does a magnet not pull? ~ चुम्बकले नतान्ने वस्तु कुन हो? | Copper wire ~ तामाको तार, Wooden stick ~ काठको लट्ठी, Gold ring ~ सुनको औँठी, Plastic comb ~ प्लास्टिकको काइँयो | It is not magnetic. ~ यो चुम्बकीय होइन।`,m:[()=>{const a=pick([['North','उत्तर'],['South','दक्षिण']]),b=pick([['North','उत्तर'],['South','दक्षिण']]),s=a[0]===b[0];return q([`${a[0]} pole meets ${b[0].toLowerCase()} pole. What happens?`,`${a[1]} ध्रुव र ${b[1]} ध्रुव नजिक ल्याउँदा के हुन्छ?`],s?['They push apart','एकअर्कालाई धकेल्छन्']:['They pull together','एकअर्कालाई तान्छन्'],[s?['They pull together','एकअर्कालाई तान्छन्']:['They push apart','एकअर्कालाई धकेल्छन्'],['Nothing','केही हुँदैन']],[['Unlike poles pull. Like poles push.','फरक ध्रुव तान्छन्। उस्तै ध्रुव धकेल्छन्।']],'magnet')}],f:`
Where is a bar magnet the strongest? ~ छड चुम्बकको शक्ति कहाँ बढी हुन्छ? |magnet| At the poles ~ ध्रुवमा | In the middle ~ बिचमा | Nowhere ~ कहीँ पनि होइन
A magnet hung freely points... ~ झुन्ड्याएको चुम्बक कतातिर फर्कन्छ? |compass| North and south ~ उत्तर र दक्षिण | East and west ~ पूर्व र पश्चिम | Up ~ माथि
You break a magnet in two. You get... ~ चुम्बक दुई टुक्रा पार्दा के हुन्छ? |magnet| Two magnets ~ दुई चुम्बक | One pole each ~ एक एक ध्रुव मात्र | No magnet ~ चुम्बक रहँदैन
What makes an electromagnet? ~ विद्युत् चुम्बक कसरी बन्छ? || Current in a coil round iron ~ फलाममा बेरेको तारमा विद्युत् | Water on iron ~ फलाममा पानी | Paint ~ रङ
How do you make an electromagnet stronger? ~ विद्युत् चुम्बक बलियो कसरी बनाउने? || More turns of wire ~ तारका फन्को बढाएर | Fewer turns ~ फन्को घटाएर | Switch off ~ बन्द गरेर
What weakens a magnet? ~ चुम्बकलाई के ले कमजोर बनाउँछ? |fire| Heating and hammering ~ तताउनु र ठोक्नु | Cleaning ~ पुछ्नु | Hanging ~ झुन्ड्याउनु`}),
wk('Electricity ~ विद्युत्','Current flows only in a closed circuit. ~ बन्द परिपथमा मात्र विद्युत् बग्छ।','electric-plug',{s:`
Which one lets current pass? ~ विद्युत्को सुचालक कुन हो? | Copper wire ~ तामाको तार, Iron key ~ फलामको साँचो, Salt water ~ नुनपानी | It is a conductor. ~ यो सुचालक हो।
Which one stops current? ~ विद्युत्को कुचालक कुन हो? | Rubber ~ रबर, Dry wood ~ सुक्खा काठ, Plastic ~ प्लास्टिक, Glass ~ काँच | It is an insulator. ~ यो कुचालक हो।`,f:`
When the switch is off, the circuit is... ~ स्विच बन्द हुँदा परिपथ कस्तो हुन्छ? || Open ~ खुला | Closed ~ बन्द | Round ~ गोलो
What does a fuse do when current is too high? ~ धेरै विद्युत् बग्दा फ्युजले के गर्छ? || Melts and cuts it ~ पग्लेर काट्छ | Makes more ~ अझ बढाउँछ | Rings ~ बज्छ
What does MCB do? ~ MCB ले के गर्छ? || Switches off by itself ~ आफैँ बन्द हुन्छ | Lights a room ~ कोठा उज्यालो पार्छ | Stores current ~ विद्युत् जम्मा गर्छ
MCB is better than a fuse because... ~ फ्युजभन्दा MCB किन राम्रो? || It can be switched on again ~ फेरि अन गर्न मिल्छ | It melts ~ पग्लन्छ | It is made of wood ~ काठको हुन्छ
Which part of a cell is marked +? ~ सेलको + चिह्न कहाँ हुन्छ? |battery| Metal cap ~ धातुको टोपी | Flat bottom ~ समतल पिँध | Middle ~ बिचमा
In a series circuit, one bulb fails. The others... ~ श्रेणी परिपथमा एक चिम बिग्रे अरू के हुन्छन्? |light-bulb| Go out ~ निभ्छन् | Get brighter ~ झन् बल्छन् | Turn blue ~ नीलो हुन्छन्
Why are houses wired in parallel? ~ घरमा समानान्तर जडान किन गरिन्छ? |house| Each light works alone ~ हरेक बत्ती छुट्टै बल्छ | It is shorter ~ छोटो हुन्छ | It uses no wire ~ तार चाहिँदैन
Someone is stuck to a live wire. First... ~ कोही करेन्टमा टाँसियो। पहिले के गर्ने? |warning| Switch off the main ~ मेन स्विच बन्द गर्ने | Pull by hand ~ हातले तान्ने | Pour water ~ पानी हाल्ने`}),
wk('Matter and mixtures ~ पदार्थ र मिश्रण','Elements and compounds are pure. A mixture is not. ~ तत्त्व र यौगिक शुद्ध हुन्छन्। मिश्रण हुँदैन।','gem-stone',{s:`
Which one is an element? ~ तत्त्व कुन हो? | Gold ~ सुन, Oxygen ~ अक्सिजन, Iron ~ फलाम, Carbon ~ कार्बन | It has only one kind of atom. ~ यसमा एकै किसिमको परमाणु हुन्छ।
Which one is a compound? ~ यौगिक कुन हो? | Pure water ~ शुद्ध पानी, Table salt ~ खाने नुन, Carbon dioxide ~ कार्बन डाइअक्साइड | Two or more elements joined. ~ दुई वा बढी तत्त्व जोडिएका हुन्छन्।
Which one is a mixture? ~ मिश्रण कुन हो? | Air ~ हावा, Soil ~ माटो, Lemonade ~ कागतीपानी | Its parts are not joined. ~ यसका भाग जोडिएका हुँदैनन्।`,m:[pairs([['Sand in water','पानीमा बालुवा',['Filtering','छान्ने']],['Salt in water','पानीमा नुन',['Evaporation','बाफ बनाउने']],['Iron dust in sand','बालुवामा फलामको धुलो',['A magnet','चुम्बक']],['Husk in rice','चामलमा भुस',['Winnowing','बत्ताउने']],['Camphor in salt','नुनमा कपुर',['Sublimation','ऊर्ध्वपातन']]],a=>`${a}: how do you separate it?`,a=>`${a}: कसरी छुट्ट्याउने?`)],f:`
Anything with mass that takes up space is... ~ पिण्ड हुने र ठाउँ ओगट्ने वस्तु के हो? || Matter ~ पदार्थ | Light ~ प्रकाश | A shadow ~ छाया
Ice, water and steam are three... ~ बरफ, पानी र बाफ पानीका के हुन्? |ice| States ~ अवस्था | Metals ~ धातु | Mixtures ~ मिश्रण
Changing straight from solid to gas is... ~ ठोसबाट सिधै ग्यास हुनु के हो? || Sublimation ~ ऊर्ध्वपातन | Melting ~ पग्लाइ | Freezing ~ जमाइ
A solution that can take no more salt is... ~ थप नुन घुल्न नसक्ने घोल के हो? |salt| Saturated ~ संतृप्त | Empty ~ खाली | Pure ~ शुद्ध`}),
wk('Useful chemicals and cleaners ~ उपयोगी रसायन र सरसफाइ','Acids turn blue litmus red. Bases turn red litmus blue. ~ अम्लले नीलो लिटमस रातो, क्षारले रातो लिटमस नीलो बनाउँछ।','test-tube',{s:`
Which one is an acid? ~ अम्लीय वस्तु कुन हो? | Lemon juice ~ कागतीको रस, Vinegar ~ सिर्का, Curd ~ दही, Tamarind ~ इमली | It tastes sour. ~ यो अमिलो हुन्छ।
Which one is a base? ~ क्षारीय वस्तु कुन हो? | Soap water ~ साबुनपानी, Baking soda ~ खाने सोडा, Ash water ~ खरानीपानी, Lime water ~ चुनपानी | It feels slippery. ~ यो चिप्लो हुन्छ।`,f:`
Acid turns blue litmus paper... ~ अम्लले नीलो लिटमसलाई के बनाउँछ? || Red ~ रातो | Green ~ हरियो | Black ~ कालो
Base turns red litmus paper... ~ क्षारले रातो लिटमसलाई के बनाउँछ? || Blue ~ नीलो | Yellow ~ पहेँलो | White ~ सेतो
What is the pH of pure water? ~ शुद्ध पानीको pH कति हुन्छ? |droplet| 7 | 1 | 14
What makes a cake rise? ~ केक फुलाउन के हालिन्छ? |shortcake| Baking soda ~ खाने सोडा | Salt ~ नुन | Sand ~ बालुवा
Which one cleans glass well at home? ~ घरमा काँच सफा गर्न के उपयोगी हुन्छ? || Vinegar and water ~ सिर्का र पानी | Oil ~ तेल | Mud ~ माटो
Never taste or smell an unknown chemical because... ~ नचिनेको रसायन चाख्न वा सुँघ्न किन नहुने? |warning| It may be poison ~ विष हुन सक्छ | It is dear ~ महँगो हुन्छ | It is old ~ पुरानो हुन्छ
Too much chemical fertiliser... ~ धेरै रासायनिक मलले के गर्छ? || Harms soil and water ~ माटो र पानी बिगार्छ | Cleans the river ~ नदी सफा गर्छ | Feeds birds ~ चरा पाल्छ`}),
wk('Metals and non-metals ~ धातु र अधातु','Metals shine, bend and carry heat and current. ~ धातु टल्किन्छ, पिटिन्छ, ताप र विद्युत् बोक्छ।','coin',{s:`
Which one is a metal? ~ धातु कुन हो? | Copper ~ तामा, Silver ~ चाँदी, Aluminium ~ आलुमिनियम, Zinc ~ जस्ता | It shines and conducts. ~ यो टल्किन्छ र सुचालक हुन्छ।
Which one is a non-metal? ~ अधातु कुन हो? | Sulphur ~ गन्धक, Carbon ~ कार्बन, Oxygen ~ अक्सिजन | It is dull or a gas. ~ यो नटल्किने वा ग्यास हुन्छ।`,m:[pairs([['Electric wire','विद्युतीय तार',['Copper','तामा']],['Jewellery','गहना',['Gold','सुन']],['Bridges and tools','पुल र औजार',['Iron and steel','फलाम र स्टिल']],['Aeroplane bodies','हवाईजहाजको बाहिरी भाग',['Aluminium','आलुमिनियम']],['Pencil lead','पेन्सिलको सिसा',['Graphite','ग्रेफाइट']]],a=>`What is best for this: ${a.toLowerCase()}?`,a=>`${a} केले बनाइन्छ?`)],f:`
Which metal is liquid at room temperature? ~ सामान्य तापक्रममा तरल हुने धातु कुन हो? || Mercury ~ पारो | Iron ~ फलाम | Gold ~ सुन
What does iron need to rust? ~ फलाममा खिया लाग्न के चाहिन्छ? || Air and water ~ हावा र पानी | Light only ~ प्रकाश मात्र | Oil ~ तेल
How do we stop rust? ~ खिया लाग्न कसरी रोक्ने? || Paint or oil it ~ रङ वा तेल लगाएर | Wet it ~ भिजाएर | Bury it ~ गाडेर
Metals can be beaten into sheets. This is... ~ धातुलाई पिटेर पाता बनाउन सकिने गुण के हो? || Malleability ~ पिट्न मिल्ने गुण | Rusting ~ खिया | Melting ~ पग्लाइ
Bronze is a mixture of copper and... ~ काँसो तामा र के मिलेर बन्छ? || Tin ~ टिन | Wood ~ काठ | Salt ~ नुन`}),
wk('Inside the Earth ~ पृथ्वीको भित्री बनोट','Crust, mantle, outer core, inner core. ~ भूपटल, म्यान्टल, बाहिरी केन्द्र, भित्री केन्द्र।','globe-showing-asia-australia',{m:[pairs([['Crust','भूपटल',['Thin and rocky, we live on it','पातलो चट्टानी तह, हामी बस्छौँ']],['Mantle','म्यान्टल',['The thickest layer','सबैभन्दा बाक्लो तह']],['Outer core','बाहिरी केन्द्र',['Liquid iron and nickel','तरल फलाम र निकेल']],['Inner core','भित्री केन्द्र',['Solid and hottest','ठोस र सबैभन्दा तातो']]],a=>`${a}: which one fits it?`,a=>`${a}: कुन कुरा मिल्छ?`)],s:`
Which rock forms from cooled magma? ~ म्याग्मा सेलाएर बन्ने चट्टान कुन हो? | Granite ~ ग्रेनाइट, Basalt ~ बेसाल्ट | It is igneous. ~ यो आग्नेय चट्टान हो।
Which rock forms in layers? ~ तह तह मिलेर बन्ने चट्टान कुन हो? | Sandstone ~ बलौटे ढुङ्गा, Limestone ~ चुनढुङ्गा | It is sedimentary. ~ यो पत्रे चट्टान हो।
Which rock forms by heat and pressure? ~ ताप र चापले बदलिएर बन्ने चट्टान कुन हो? | Marble ~ सङ्गमर्मर, Slate ~ स्लेट | It is metamorphic. ~ यो परिवर्तित चट्टान हो।`,f:`
Hot liquid rock under the ground is... ~ जमिनमुनिको तातो तरल चट्टान के हो? |volcano| Magma ~ म्याग्मा | Lava lamp ~ बत्ती | Snow ~ हिउँ
Magma that comes out of a volcano is... ~ ज्वालामुखीबाट निस्केको म्याग्मालाई के भनिन्छ? |volcano| Lava ~ लाभा | Rain ~ वर्षा | Dust only ~ धुलो मात्र
Fossils are mostly found in which rock? ~ जीवावशेष प्रायः कुन चट्टानमा पाइन्छ? |bone| Sedimentary ~ पत्रे | Igneous ~ आग्नेय | None ~ कुनैमा होइन
The layer of air around Earth is the... ~ पृथ्वीवरिपरिको हावाको तह के हो? || Atmosphere ~ वायुमण्डल | Crust ~ भूपटल | Core ~ केन्द्र`}),
wk('Earth and space ~ पृथ्वी र अन्तरिक्ष','Stars make light. Planets go round a star. ~ ताराको आफ्नै प्रकाश हुन्छ। ग्रहले तारालाई घुम्छ।','ringed-planet',{s:`
Which planet is rocky? ~ चट्टानी ग्रह कुन हो? | Mercury ~ बुध, Venus ~ शुक्र, Mars ~ मङ्गल | It is an inner planet. ~ यो भित्री ग्रह हो।
Which planet is a giant? ~ विशाल ग्रह कुन हो? | Jupiter ~ बृहस्पति, Saturn ~ शनि, Neptune ~ नेप्च्युन | It is an outer planet. ~ यो बाहिरी ग्रह हो।
Which one is not a planet? ~ ग्रह नभएको कुन हो? | Sun ~ सूर्य, Moon ~ चन्द्रमा, Pole star ~ ध्रुवतारा | It is a star or a moon. ~ यो तारा वा उपग्रह हो।`,f:`
How long does sunlight take to reach Earth? ~ सूर्यको प्रकाश पृथ्वीमा आइपुग्न कति लाग्छ? |sun| About 8 minutes ~ करिब 8 मिनेट | 8 days ~ 8 दिन | 8 seconds ~ 8 सेकेन्ड
Which planet has the most famous rings? ~ प्रसिद्ध वलय भएको ग्रह कुन हो? |ringed-planet| Saturn ~ शनि | Mars ~ मङ्गल | Earth ~ पृथ्वी
A burning rock streaking through our sky is a... ~ आकाशमा बल्दै झर्ने पिण्ड के हो? |shooting-star| Meteor ~ उल्का | Planet ~ ग्रह | Moon ~ चन्द्रमा
Which comet returns about every 76 years? ~ करिब 76 वर्षमा देखिने पुच्छ्रे तारा कुन हो? |comet| Halley ~ ह्याली | Apollo ~ अपोलो | Hubble ~ हबल
A huge group of stars is a... ~ अरबौँ ताराको समूहलाई के भनिन्छ? |milky-way| Galaxy ~ आकाशगङ्गा | Moon ~ उपग्रह | Comet ~ पुच्छ्रे तारा
A pattern of stars in the sky is a... ~ आकाशमा ताराको आकृतिलाई के भनिन्छ? |star| Constellation ~ तारामण्डल | Orbit ~ कक्ष | Crater ~ क्रेटर
How many planets go round the sun? ~ सूर्यलाई कति ग्रहले घुम्छन्? || 8 | 7 | 12
Pluto is now called a... ~ प्लुटोलाई अहिले के भनिन्छ? || Dwarf planet ~ बौना ग्रह | Star ~ तारा | Comet ~ पुच्छ्रे तारा
What keeps planets on their paths? ~ ग्रहलाई कक्षमा केले राख्छ? || Gravity ~ गुरुत्वाकर्षण | Wind ~ बतास | Friction ~ घर्षण`})
];
}
