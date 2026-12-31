/* NEPAL CLASS 4 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the eight units of Nepal's Class 4 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(104,'science'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});

COURSE[104].science = [
/* ---- first term ---- */
wk('Working like a scientist ~ वैज्ञानिक जस्तै काम गरौँ','Ask, guess, test, look and tell. ~ सोध, अनुमान गर, जाँच, हेर र सुनाऊ।','magnifying-glass-tilted-left',{s:`
Which one uses your senses to observe? ~ इन्द्रिय प्रयोग गरी अवलोकन गर्ने काम कुन हो? | Smelling a flower ~ फूल सुँघ्नु, Looking at an ant ~ कमिला हेर्नु, Listening to a bird ~ चराको आवाज सुन्नु, Touching a rock ~ ढुङ्गा छुनु | We observe with eyes, ears, nose, tongue and skin. ~ आँखा, कान, नाक, जिब्रो र छालाले अवलोकन गरिन्छ।
Which one is measuring? ~ नाप्ने काम कुन हो? | Using a ruler ~ स्केल प्रयोग गर्नु, Reading a thermometer ~ थर्मोमिटर पढ्नु, Weighing rice ~ चामल तौलनु | Measuring gives a number. ~ नाप्दा सङ्ख्या आउँछ।
Which one is keeping a record? ~ अभिलेख राख्ने काम कुन हो? | Writing in a notebook ~ कापीमा टिप्नु, Filling in a table ~ तालिका भर्नु, Drawing what you saw ~ देखेको चित्र बनाउनु | A record helps you remember. ~ अभिलेखले सम्झन मद्दत गर्छ।`,f:`
What do scientists do first? ~ वैज्ञानिकले सुरुमा के गर्छन्? |red-question-mark| Ask a question ~ प्रश्न सोध्छन् | Tell the answer ~ उत्तर भन्छन् | Go home ~ घर जान्छन्
Putting things into groups is called... ~ वस्तुलाई समूहमा राख्नुलाई के भनिन्छ? || Classifying ~ वर्गीकरण | Cooking ~ पकाउनु | Guessing ~ अनुमान
A guess you can test is a... ~ जाँच्न सकिने अनुमानलाई के भनिन्छ? |light-bulb| Hypothesis ~ परिकल्पना | Result ~ नतिजा | Rule ~ नियम
Your result is different from your guess. What do you do? ~ नतिजा अनुमानभन्दा फरक आयो। के गर्ने? || Write the real result ~ साँचो नतिजा लेख्ने | Change the result ~ नतिजा फेर्ने | Give up ~ छोडिदिने`}),
wk('Safe science ~ सुरक्षित प्रयोग','Listen, wear, and never taste. ~ सुन, लगाऊ र कहिल्यै नचाख।','goggles',{s:`
Which one is safe in a science lesson? ~ विज्ञान प्रयोग गर्दा सुरक्षित काम कुन हो? | Washing hands after ~ सकेपछि हात धुनु, Listening to the teacher ~ शिक्षकको कुरा सुन्नु, Wearing goggles ~ चस्मा लगाउनु, Wearing gloves ~ पन्जा लगाउनु | It keeps you safe. ~ यसले सुरक्षित राख्छ।
Which one is dangerous in a science lesson? ~ विज्ञान प्रयोग गर्दा खतरनाक काम कुन हो? | Tasting chemicals ~ रसायन चाख्नु, Running with glass ~ काँच बोकेर दौडनु, Touching a hot pan ~ तातो भाँडो छुनु, Playing with fire ~ आगोसँग खेल्नु | It can hurt you. ~ यसले चोट लाग्न सक्छ।`,f:`
Which tool makes small things look big? ~ साना वस्तु ठुलो देखाउने साधन कुन हो? |magnifying-glass-tilted-left| Hand lens ~ हाते लेन्स | Ruler ~ स्केल | Clock ~ घडी
Which tool shows very tiny germs? ~ धेरै साना जीवाणु देखाउने साधन कुन हो? |microscope| Microscope ~ सूक्ष्मदर्शक यन्त्र | Telescope ~ दुरबिन | Mirror ~ ऐना
Which tool shows the moon close up? ~ चन्द्रमा नजिक देखाउने साधन कुन हो? |telescope| Telescope ~ दुरबिन | Microscope ~ सूक्ष्मदर्शक यन्त्र | Torch ~ टर्च
A glass breaks. What do you do? ~ गिलास फुट्यो। के गर्ने? || Tell the teacher ~ शिक्षकलाई भन्ने | Pick it up by hand ~ हातले टिप्ने | Hide it ~ लुकाउने
You get something in your eye. What helps first? ~ आँखामा केही पर्‍यो। पहिले के गर्ने? |eye| Clean water ~ सफा पानीले धुने | Rubbing hard ~ जोडले मल्ने | Waiting ~ पर्खने
Why do we tie long hair near a flame? ~ आगो नजिक लामो कपाल किन बाँधिन्छ? |fire| It could burn ~ जल्न सक्छ | It looks nice ~ राम्रो देखिन्छ | It is cold ~ चिसो हुन्छ`}),
wk('Measuring in science ~ विज्ञानमा नापजाँच','Pick the right tool and the right unit. ~ ठिक साधन र ठिक एकाइ छान।','straight-ruler',{s:`
Which one measures length? ~ लम्बाइ नाप्ने कुन हो? | Ruler ~ स्केल, Measuring tape ~ नाप्ने फित्ता, Metre stick ~ मिटर छडी | Length is in cm and m. ~ लम्बाइ सेमी र मिटरमा नापिन्छ।
Which one measures mass? ~ पिण्ड नाप्ने कुन हो? | Beam balance ~ तराजु, Kitchen scale ~ भान्छाको तौल मेसिन | Mass is in g and kg. ~ पिण्ड ग्राम र किलोमा नापिन्छ।
Which one measures time? ~ समय नाप्ने कुन हो? | Clock ~ घडी, Stopwatch ~ विराम घडी | Time is in seconds and minutes. ~ समय सेकेन्ड र मिनेटमा नापिन्छ।
Which one is a unit of volume? ~ आयतनको एकाइ कुन हो? | Litre ~ लिटर, Millilitre ~ मिलिलिटर | Volume is the space it takes. ~ आयतन भनेको ओगटेको ठाउँ हो।`,f:`
Which tool measures how hot it is? ~ तातोपन केले नापिन्छ? |thermometer| Thermometer ~ थर्मोमिटर | Balance ~ तराजु | Ruler ~ स्केल
What is a healthy body temperature? ~ स्वस्थ शरीरको तापक्रम कति हुन्छ? |face-with-thermometer| 37°C | 10°C | 90°C
At what temperature does water boil? ~ पानी कति तापक्रममा उम्लन्छ? || 100°C | 37°C | 0°C
At what temperature does water freeze? ~ पानी कति तापक्रममा जम्छ? |ice| 0°C | 50°C | 100°C
What is the unit of mass? ~ पिण्डको एकाइ कुन हो? || Kilogram ~ किलोग्राम | Metre ~ मिटर | Second ~ सेकेन्ड
Which tool measures 200 ml of water? ~ 200 मिलि पानी केले नापिन्छ? || Measuring cylinder ~ नाप्ने सिलिन्डर | Ruler ~ स्केल | Clock ~ घडी`}),
wk('Parts of a computer ~ कम्प्युटरका भाग','Input goes in. Output comes out. ~ इनपुटले भित्र पठाउँछ। आउटपुटले बाहिर देखाउँछ।','desktop-computer',{s:`
Which one is an input device? ~ इनपुट साधन कुन हो? | Keyboard ~ किबोर्ड, Mouse ~ माउस, Microphone ~ माइक्रोफोन, Scanner ~ स्क्यानर | It sends things into the computer. ~ यसले कम्प्युटरभित्र कुरा पठाउँछ।
Which one is an output device? ~ आउटपुट साधन कुन हो? | Monitor ~ मनिटर, Printer ~ प्रिन्टर, Speaker ~ स्पिकर, Projector ~ प्रोजेक्टर | It shows or plays what the computer made. ~ यसले कम्प्युटरको नतिजा देखाउँछ वा सुनाउँछ।
Which one stores files? ~ फाइल जम्मा गर्ने कुन हो? | Hard disk ~ हार्ड डिस्क, Pen drive ~ पेन ड्राइभ, Memory card ~ मेमोरी कार्ड | It keeps files safe. ~ यसले फाइल सुरक्षित राख्छ।`,f:`
Which part is the brain of the computer? ~ कम्प्युटरको मस्तिष्क कुन भाग हो? |desktop-computer| CPU | Mouse ~ माउस | Monitor ~ मनिटर
Which part do you type with? ~ केले टाइप गरिन्छ? |keyboard| Keyboard ~ किबोर्ड | Speaker ~ स्पिकर | Monitor ~ मनिटर
Which part do you click with? ~ केले क्लिक गरिन्छ? |computer-mouse| Mouse ~ माउस | Printer ~ प्रिन्टर | Speaker ~ स्पिकर
How do you turn a computer off? ~ कम्प्युटर कसरी बन्द गर्ने? || Shut down from the menu ~ मेनुबाट सट डाउन गर्ने | Pull the plug ~ प्लग तान्ने | Hit it ~ हिर्काउने`}),
wk('Paint and typing ~ पेन्ट र टाइपिङ','Save your work before you close. ~ बन्द गर्नुअघि काम सेभ गर।','keyboard',{s:`
Which one is a tool in Paint? ~ पेन्टमा हुने साधन कुन हो? | Brush ~ ब्रस, Eraser ~ इरेजर, Fill colour ~ रङ भर्ने साधन, Shapes ~ आकृति | Paint is for drawing. ~ पेन्ट चित्र बनाउन हो।
Which one is a key on the keyboard? ~ किबोर्डको किला कुन हो? | Space bar ~ स्पेस बार, Enter ~ इन्टर, Shift ~ सिफ्ट, Backspace ~ ब्याकस्पेस | You press it to type. ~ टाइप गर्न यसलाई थिचिन्छ।`,f:`
Which key makes a space between words? ~ शब्दबिच खाली ठाउँ कुन किलाले बनाउँछ? |keyboard| Space bar ~ स्पेस बार | Enter ~ इन्टर | Shift ~ सिफ्ट
Which key starts a new line? ~ नयाँ लाइन कुन किलाले सुरु गर्छ? |keyboard| Enter ~ इन्टर | Space bar ~ स्पेस बार | Backspace ~ ब्याकस्पेस
Which key rubs out the last letter? ~ अघिल्लो अक्षर कुन किलाले मेटाउँछ? |keyboard| Backspace ~ ब्याकस्पेस | Enter ~ इन्टर | Shift ~ सिफ्ट
Which key helps to type a capital letter? ~ अङ्ग्रेजी ठुलो अक्षर टाइप गर्न कुन किला चाहिन्छ? |keyboard| Shift ~ सिफ्ट | Space bar ~ स्पेस बार | Backspace ~ ब्याकस्पेस
What does Save do? ~ सेभले के गर्छ? |floppy-disk| Keeps your work ~ काम जोगाएर राख्छ | Deletes your work ~ काम मेटाउँछ | Prints your work ~ काम छाप्छ
What does Undo do? ~ अन्डुले के गर्छ? || Takes back the last step ~ अघिल्लो काम फिर्ता गर्छ | Closes the computer ~ कम्प्युटर बन्द गर्छ | Adds a page ~ पाना थप्छ
How should you sit at a computer? ~ कम्प्युटरमा कसरी बस्ने? || With a straight back ~ ढाड सिधा पारेर | Lying down ~ सुतेर | Very close to the screen ~ पर्दाको धेरै नजिक`}),
wk('The internet, safely ~ सुरक्षित इन्टरनेट','Never share your password or address. ~ पासवर्ड र ठेगाना कसैलाई नदेऊ।','globe-with-meridians',{s:`
What can you share with no worry? ~ ढुक्क भएर के सुनाउन सकिन्छ? | Your favourite colour ~ मन पर्ने रङ, A joke ~ ठट्टा, Your favourite animal ~ मन पर्ने जनावर | It does not tell strangers who you are. ~ यसले अपरिचितलाई तिम्रो परिचय दिँदैन।
What must you keep private online? ~ इन्टरनेटमा के गोप्य राख्नुपर्छ? | Your password ~ पासवर्ड, Your home address ~ घरको ठेगाना, Your phone number ~ फोन नम्बर | Strangers must not know it. ~ अपरिचितलाई यो थाहा दिनु हुँदैन।
What is the internet good for? ~ इन्टरनेट केमा काम लाग्छ? | Finding facts ~ जानकारी खोज्न, Sending email ~ इमेल पठाउन, Learning online ~ अनलाइन पढ्न | It joins computers all over the world. ~ यसले संसारभरका कम्प्युटर जोड्छ।`,f:`
A stranger online asks to meet you. What do you do? ~ अनलाइनमा अपरिचितले भेट्न बोलायो। के गर्ने? || Tell a parent ~ आमाबुबालाई भन्ने | Go alone ~ एक्लै जाने | Send your address ~ ठेगाना पठाउने
Something online scares you. What do you do? ~ इन्टरनेटमा डर लाग्ने कुरा देखियो। के गर्ने? || Tell an adult you trust ~ विश्वासिलो ठुलालाई भन्ने | Keep it secret ~ लुकाउने | Share it ~ अरूलाई पठाउने
Is everything on the internet true? ~ के इन्टरनेटका सबै कुरा साँचो हुन्छन्? || No, check it ~ हुँदैनन्, जाँच्नुपर्छ | Yes, always ~ हुन्छन्, सधैँ | Only at night ~ राति मात्र
Which one is an email address? ~ इमेल ठेगाना कुन हो? |e-mail| A@B.NP | 9800 | Ward 4 ~ वडा 4
What is ICT about? ~ सूचना प्रविधि केसँग सम्बन्धित छ? || Information and communication ~ सूचना र सञ्चार | Cooking ~ खाना पकाउनु | Farming tools only ~ खेतीका औजार मात्र`}),
wk('Living and non-living ~ सजीव र निर्जीव','Living things grow, breathe and have babies. ~ सजीव बढ्छन्, सास फेर्छन् र सन्तान जन्माउँछन्।','seedling',{s:`
Which one is living? ~ सजीव कुन हो? | Tree ~ रूख, Mushroom ~ च्याउ, Ant ~ कमिला, Fish ~ माछा, Grass ~ घाँस | It grows and needs food. ~ यो बढ्छ र यसलाई खाना चाहिन्छ।
Which one is non-living? ~ निर्जीव कुन हो? | Rock ~ ढुङ्गा, Chair ~ मेच, Water ~ पानी, Car ~ गाडी, Air ~ हावा | It does not grow or breathe. ~ यो बढ्दैन र सास फेर्दैन।`,f:`
What do all living things need? ~ सबै सजीवलाई के चाहिन्छ? || Food, water and air ~ खाना, पानी र हावा | Shoes ~ जुत्ता | Phones ~ फोन
A car moves. Is it living? ~ गाडी गुड्छ। के यो सजीव हो? |automobile| No, it does not grow ~ होइन, यो बढ्दैन | Yes, it moves ~ हो, यो हिँड्छ | Yes, it eats ~ हो, यो खान्छ
Plants do not walk. Are they living? ~ बिरुवा हिँड्दैनन्। के ती सजीव हुन्? |potted-plant| Yes, they grow ~ हुन्, ती बढ्छन् | No ~ होइनन् | Only in the day ~ दिउँसो मात्र
What do plants give us to breathe? ~ सास फेर्न बिरुवाले के दिन्छन्? |deciduous-tree| Oxygen ~ अक्सिजन | Smoke ~ धुवाँ | Dust ~ धुलो`}),
wk('Homes in nature ~ जीवको बासस्थान','A habitat gives food, water and a safe home. ~ बासस्थानले खाना, पानी र सुरक्षित घर दिन्छ।','national-park',{s:`
Which one lives in water? ~ पानीमा बस्ने कुन हो? | Fish ~ माछा, Lotus ~ कमल, Dolphin ~ डल्फिन | It lives in ponds, rivers or seas. ~ यो पोखरी, नदी वा समुद्रमा बस्छ।
Which one lives in the desert? ~ मरुभूमिमा बस्ने कुन हो? | Camel ~ उँट, Cactus ~ सिउँडी | It can live with little water. ~ यो थोरै पानीमा बाँच्न सक्छ।
Which one lives in cold high mountains? ~ चिसो हिमाली भेगमा बस्ने कुन हो? | Yak ~ चौँरी, Snow leopard ~ हिउँचितुवा | Thick hair keeps it warm. ~ बाक्लो रौँले न्यानो राख्छ।
Which one lives in the forests of the Terai? ~ तराईको जङ्गलमा बस्ने कुन हो? | One-horned rhino ~ एकसिङ्गे गैँडा, Bengal tiger ~ पाटे बाघ, Sal tree ~ सालको रूख | It likes warm places. ~ यसलाई न्यानो ठाउँ मन पर्छ।`,f:`
A home place of a living thing is its... ~ जीव बस्ने ठाउँलाई के भनिन्छ? || Habitat ~ बासस्थान | Bedroom ~ सुत्ने कोठा | School ~ विद्यालय
How does a bee help a flower? ~ मौरीले फूललाई कसरी मद्दत गर्छ? |honeybee| It carries pollen ~ परागकण सार्छ | It paints it ~ रङ लगाउँछ | It waters it ~ पानी हाल्छ
How does a tree help a bird? ~ रूखले चरालाई कसरी मद्दत गर्छ? |bird| It gives a home ~ घर दिन्छ | It teaches it to fly ~ उड्न सिकाउँछ | It sings ~ गाउँछ
What happens to animals if the forest is cut? ~ जङ्गल मासिए जनावरलाई के हुन्छ? |axe| They lose their home ~ घर गुम्छ | They get more food ~ धेरै खाना पाउँछन् | Nothing ~ केही हुँदैन`}),
wk('Food chains ~ खाद्य शृङ्खला','Plants make food. Animals eat plants or other animals. ~ बिरुवाले खाना बनाउँछ। जनावरले बिरुवा वा अर्को जनावर खान्छन्।','leafy-green',{s:`
Which one makes its own food? ~ आफ्नो खाना आफैँ बनाउने कुन हो? | Grass ~ घाँस, Mango tree ~ आँपको रूख, Rice plant ~ धानको बोट | It is a producer. ~ यो उत्पादक हो।
Which one eats only plants? ~ बिरुवा मात्र खाने कुन हो? | Cow ~ गाई, Deer ~ मृग, Goat ~ बाख्रा, Rabbit ~ खरायो | It is a herbivore. ~ यो शाकाहारी हो।
Which one eats only meat? ~ मासु मात्र खाने कुन हो? | Tiger ~ बाघ, Lion ~ सिंह, Eagle ~ चिल | It is a carnivore. ~ यो मांसाहारी हो।
Which one eats both plants and meat? ~ बिरुवा र मासु दुवै खाने कुन हो? | Bear ~ भालु, Crow ~ काग, Human ~ मानिस | It is an omnivore. ~ यो सर्वाहारी हो।`,f:`
Which food chain is right? ~ कुन खाद्य शृङ्खला ठिक छ? || Grass, deer, tiger ~ घाँस, मृग, बाघ | Tiger, grass, deer ~ बाघ, घाँस, मृग | Deer, tiger, grass ~ मृग, बाघ, घाँस
Where does the energy in a food chain start? ~ खाद्य शृङ्खलाको शक्ति कहाँबाट सुरु हुन्छ? |sun| The sun ~ सूर्य | The moon ~ चन्द्रमा | The tiger ~ बाघ
What do mushrooms and germs do to dead leaves? ~ च्याउ र जीवाणुले मरेका पातलाई के गर्छन्? |fallen-leaf| Rot them into soil ~ कुहाएर माटो बनाउँछन् | Paint them ~ रङ लगाउँछन् | Make them grow ~ बढाउँछन्`}),
wk('Backbone or no backbone? ~ ढाडको हड्डी छ कि छैन?','Vertebrates have a backbone. Invertebrates do not. ~ मेरुदण्डीको ढाडमा हड्डी हुन्छ। अमेरुदण्डीको हुँदैन।','bone',{s:`
Which one is a vertebrate? ~ मेरुदण्डी जनावर कुन हो? | Dog ~ कुकुर, Frog ~ भ्यागुतो, Snake ~ सर्प, Hen ~ कुखुरा, Fish ~ माछा, Elephant ~ हात्ती | It has a backbone. ~ यसको ढाडमा हड्डी छ।
Which one is an invertebrate? ~ अमेरुदण्डी जनावर कुन हो? | Earthworm ~ गँड्यौला, Snail ~ शङ्खेकीरा, Butterfly ~ पुतली, Spider ~ माकुरा, Ant ~ कमिला, Leech ~ जुका | It has no backbone. ~ यसको ढाडमा हड्डी छैन।`,f:`
How many legs does an insect have? ~ कीराका कति ओटा खुट्टा हुन्छन्? |beetle| 6 | 8 | 4
How many legs does a spider have? ~ माकुराका कति ओटा खुट्टा हुन्छन्? |spider| 8 | 6 | 10
Is a snake a vertebrate? ~ के सर्प मेरुदण्डी हो? |snake| Yes, it has a backbone ~ हो, ढाडमा हड्डी छ | No, it has no legs ~ होइन, खुट्टा छैनन् | No, it is an insect ~ होइन, यो कीरा हो`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Animal groups ~ जनावरका समूह','Hair and milk: mammal. Feathers: bird. ~ रौँ र दुध: स्तनधारी। प्वाँख: चरा।','cow',{s:`
Which one is a mammal? ~ स्तनधारी कुन हो? | Cow ~ गाई, Bat ~ चमेरो, Dolphin ~ डल्फिन, Cat ~ बिरालो | It has hair and feeds babies milk. ~ यसको रौँ हुन्छ र बच्चालाई दुध खुवाउँछ।
Which one is a bird? ~ चरा समूहमा कुन पर्छ? | Hen ~ कुखुरा, Duck ~ हाँस, Danphe ~ डाँफे | It has feathers and a beak. ~ यसका प्वाँख र चुच्चो हुन्छन्।
Which one is a reptile? ~ सरीसृप कुन हो? | Snake ~ सर्प, Lizard ~ छेपारो, Turtle ~ कछुवा, Crocodile ~ गोही | It has dry scaly skin. ~ यसको सुक्खा कत्ले छाला हुन्छ।
Which one is an amphibian? ~ उभयचर कुन हो? | Frog ~ भ्यागुतो, Toad ~ खस्रे भ्यागुतो, Salamander ~ सालामान्डर | It lives in water and on land. ~ यो पानी र जमिन दुवैमा बस्छ।`,f:`
What does a fish breathe with? ~ माछाले केले सास फेर्छ? |fish| Gills ~ फुलका | Lungs ~ फोक्सो | Fins ~ पखेटा
What covers a bird’s body? ~ चराको शरीर केले ढाकिएको हुन्छ? |feather| Feathers ~ प्वाँख | Scales only ~ कत्ला मात्र | Wool ~ ऊन`}),
wk('Eggs or babies? ~ अन्डा कि बच्चा?','Most mammals give birth to babies. Birds lay eggs. ~ धेरैजसो स्तनधारीले बच्चा जन्माउँछन्। चराले अन्डा पार्छन्।','hatching-chick',{s:`
Which animal lays eggs? ~ अन्डा पार्ने जनावर कुन हो? | Hen ~ कुखुरा, Frog ~ भ्यागुतो, Crocodile ~ गोही, Butterfly ~ पुतली, Duck ~ हाँस, Turtle ~ कछुवा | The young come out of eggs. ~ बच्चा अन्डाबाट निस्कन्छ।
Which animal gives birth to babies? ~ बच्चा जन्माउने जनावर कुन हो? | Cow ~ गाई, Dog ~ कुकुर, Goat ~ बाख्रा, Bat ~ चमेरो, Elephant ~ हात्ती, Rabbit ~ खरायो | It is a mammal and gives milk. ~ यो स्तनधारी हो र दुध खुवाउँछ।`,f:`
What does a hen do to keep eggs warm? ~ अन्डा न्यानो राख्न कुखुराले के गर्छ? |chicken| Sits on them ~ ओथारो बस्छ | Cooks them ~ पकाउँछ | Hides in water ~ पानीमा लुक्छ
The baby of a cow is a... ~ गाईको बच्चालाई के भनिन्छ? |cow| Calf ~ बाच्छो | Puppy ~ छाउरो | Chick ~ चल्लो
The baby of a hen is a... ~ कुखुराको बच्चालाई के भनिन्छ? |chicken| Chick ~ चल्लो | Kid ~ पाठो | Calf ~ बाच्छो`}),
wk('Jobs of plant parts ~ बिरुवाका भागका काम','Roots drink. Stems carry. Leaves cook. ~ जराले पानी सोस्छ। डाँठले बोक्छ। पातले खाना बनाउँछ।','potted-plant',{s:`
Which one is a job of roots? ~ जराको काम कुन हो? | Hold the plant in soil ~ बिरुवालाई माटोमा अड्याउनु, Take in water ~ पानी सोस्नु | Roots grow under the soil. ~ जरा माटोमुनि हुन्छ।
Which one is a job of the stem? ~ डाँठको काम कुन हो? | Carry water up ~ पानी माथि पुर्‍याउनु, Hold up the leaves ~ पातलाई थाम्नु | The stem joins roots and leaves. ~ डाँठले जरा र पात जोड्छ।
Which one is a job of leaves? ~ पातको काम कुन हो? | Make food ~ खाना बनाउनु, Take in air ~ हावा लिनु | Leaves use sunlight. ~ पातले घाम प्रयोग गर्छ।
Which one is a job of flowers? ~ फूलको काम कुन हो? | Make seeds ~ बिउ बनाउनु, Call the bees ~ मौरी बोलाउनु | Flowers turn into fruit. ~ फूलबाट फल बन्छ।`,f:`
Which root do we eat? ~ हामी खाने जरा कुन हो? |carrot| Carrot ~ गाजर | Spinach ~ पालुङ्गो | Mango ~ आँप
Which leaf do we eat? ~ हामी खाने पात कुन हो? |leafy-green| Spinach ~ पालुङ्गो | Radish ~ मुला | Pea ~ केराउ
What is the green colour in leaves called? ~ पातको हरियो पदार्थलाई के भनिन्छ? || Chlorophyll ~ हरितकण | Sugar ~ चिनी | Soil ~ माटो
What do leaves need to make food? ~ खाना बनाउन पातलाई के चाहिन्छ? |sun| Sunlight, water and air ~ घाम, पानी र हावा | Milk ~ दुध | Darkness ~ अँध्यारो`}),
wk('Kinds of plants ~ बिरुवाका प्रकार','Herbs are small. Shrubs are bushy. Trees are tall. ~ झार साना, झाडी मध्यम र रूख अग्ला हुन्छन्।','evergreen-tree',{s:`
Which plant has flowers? ~ फूल फुल्ने बिरुवा कुन हो? | Rose ~ गुलाब, Mustard ~ तोरी, Mango ~ आँप, Rhododendron ~ लालीगुराँस | Flowers make seeds. ~ फूलले बिउ बनाउँछ।
Which plant never has flowers? ~ कहिल्यै फूल नफुल्ने बिरुवा कुन हो? | Fern ~ उन्यु, Moss ~ लेउ, Pine ~ सल्लो | It grows without flowers. ~ यो फूलविनै बढ्छ।`,f:`
Which one is a tall tree? ~ अग्लो रूख कुन हो? |deciduous-tree| Sal ~ साल | Mint ~ पुदिना | Grass ~ घाँस
Which one is a climber? ~ लहरा कुन हो? || Pumpkin ~ फर्सी | Sal ~ साल | Rose ~ गुलाब
Which one is a small herb? ~ झार जातको सानो बिरुवा कुन हो? |herb| Mint ~ पुदिना | Pine ~ सल्लो | Mango ~ आँप
Which plant grows in water? ~ पानीमा हुने बिरुवा कुन हो? |lotus| Lotus ~ कमल | Cactus ~ सिउँडी | Pine ~ सल्लो
How do pine trees stand the snow? ~ सल्लो हिउँमा कसरी टिक्छ? |evergreen-tree| Thin needle leaves ~ सियो जस्ता पात | Big soft leaves ~ ठुला नरम पात | No roots ~ जरा नभएर`}),
wk('What living things do ~ जीवन प्रक्रिया','All living things feed, breathe, grow, move and make young. ~ सबै जीवले खान्छन्, सास फेर्छन्, बढ्छन्, चल्छन् र सन्तान जन्माउँछन्।','lungs',{s:`
Which part helps us breathe? ~ सास फेर्न मद्दत गर्ने अङ्ग कुन हो? | Lungs ~ फोक्सो, Windpipe ~ श्वासनली | Air goes in and out. ~ हावा भित्र बाहिर गर्छ।
Which part helps us digest food? ~ खाना पचाउन मद्दत गर्ने अङ्ग कुन हो? | Stomach ~ पेट, Intestine ~ आन्द्रा | Food is broken into tiny parts. ~ खाना ससाना टुक्रा हुन्छ।
Which part moves blood around? ~ रगत घुमाउने अङ्ग कुन हो? | Heart ~ मुटु, Blood vessels ~ रक्तनली | Blood carries food and oxygen. ~ रगतले खाना र अक्सिजन बोक्छ।
Which part helps us think? ~ सोच्न मद्दत गर्ने अङ्ग कुन हो? | Brain ~ मस्तिष्क | It controls the body. ~ यसले शरीर चलाउँछ।`,f:`
Taking in food is called... ~ खाना लिनुलाई के भनिन्छ? |cooked-rice| Nutrition ~ पोषण | Growth ~ वृद्धि | Movement ~ चाल
Getting bigger is called... ~ ठुलो हुँदै जानुलाई के भनिन्छ? |seedling| Growth ~ वृद्धि | Breathing ~ श्वासप्रश्वास | Waste ~ विसर्जन
Making young ones is called... ~ सन्तान जन्माउनुलाई के भनिन्छ? |hatching-chick| Reproduction ~ प्रजनन | Digestion ~ पाचन | Movement ~ चाल
Throwing out body waste is called... ~ शरीरको फोहोर फाल्नुलाई के भनिन्छ? || Excretion ~ विसर्जन | Growth ~ वृद्धि | Nutrition ~ पोषण
A touch-me-not closes when touched. It shows... ~ लज्जावती छुँदा खुम्चिन्छ। यसले के देखाउँछ? |herb| Living things sense ~ जीवले महसुस गर्छन् | It is dead ~ यो मरेको छ | It is hungry ~ यो भोकाएको छ`}),
wk('Animal life cycles ~ जनावरको जीवनचक्र','Egg, caterpillar, pupa, butterfly. ~ अन्डा, झुसिल्कीरा, प्युपा, पुतली।','butterfly',{f:`
What comes out of a butterfly’s egg? ~ पुतलीको अन्डाबाट के निस्कन्छ? |bug| Caterpillar ~ झुसिल्कीरा | Butterfly ~ पुतली | Pupa ~ प्युपा
What does a caterpillar turn into next? ~ झुसिल्कीरापछि के बन्छ? |bug| Pupa ~ प्युपा | Egg ~ अन्डा | Tadpole ~ चेपागाँडा
What comes out of a pupa? ~ प्युपाबाट के निस्कन्छ? |butterfly| Butterfly ~ पुतली | Caterpillar ~ झुसिल्कीरा | Frog ~ भ्यागुतो
What hatches from a frog’s egg? ~ भ्यागुतोको अन्डाबाट के निस्कन्छ? |frog| Tadpole ~ चेपागाँडा | Small bird ~ सानो चरा | Pupa ~ प्युपा
What does a tadpole have that a frog does not? ~ चेपागाँडाको हुने तर भ्यागुतोको नहुने के हो? |frog| Tail ~ पुच्छर | Legs ~ खुट्टा | Eyes ~ आँखा
Where does a tadpole live? ~ चेपागाँडा कहाँ बस्छ? || In water ~ पानीमा | On a tree ~ रूखमा | In a nest ~ गुँडमा
What does a caterpillar eat most? ~ झुसिल्कीराले धेरै के खान्छ? |leafy-green| Leaves ~ पात | Meat ~ मासु | Rice ~ भात
Which comes first for a hen? ~ कुखुराको जीवनमा पहिले के आउँछ? |egg| Egg ~ अन्डा | Chick ~ चल्लो | Hen ~ पोथी कुखुरा
After the egg, a hen is a... ~ अन्डापछि कुखुरा के हुन्छ? |hatching-chick| Chick ~ चल्लो | Tadpole ~ चेपागाँडा | Pupa ~ प्युपा
What is a life cycle? ~ जीवनचक्र भनेको के हो? || Stages from birth to having young ~ जन्मदेखि सन्तान हुँदासम्मका चरण | A bicycle ~ साइकल | A race ~ दौड
How many stages does a butterfly have? ~ पुतलीका कति ओटा चरण हुन्छन्? |butterfly| 4 | 2 | 7
Mosquitoes lay eggs in... ~ लामखुट्टेले कहाँ अन्डा पार्छ? |mosquito| Still water ~ जमेको पानीमा | Fire ~ आगोमा | Dry stone ~ सुक्खा ढुङ्गामा
How can we stop mosquitoes? ~ लामखुट्टे कसरी घटाउने? |mosquito| Empty still water ~ जमेको पानी फालेर | Keep tyres full of water ~ टायरमा पानी राखेर | Leave windows open ~ झ्याल खुला राखेर`}),
wk('Plant life cycle ~ बिरुवाको जीवनचक्र','Seed, seedling, plant, flower, fruit, seed. ~ बिउ, बेर्ना, बोट, फूल, फल, बिउ।','sunflower',{m:[()=>{const L=[['Seed','बिउ'],['Seedling','बेर्ना'],['Grown plant','हुर्केको बोट'],['Flower','फूल'],['Fruit','फल']],i=R(0,3),af=R(0,1),x=L[af?i:i+1],a=L[af?i+1:i],w=shuf(L.filter(y=>y!==x&&y!==a)).slice(0,2);return q(af?[`What comes just after: ${x[0]}?`,`${x[1]}पछि तुरुन्तै के आउँछ?`]:[`What comes just before: ${x[0]}?`,`${x[1]}भन्दा ठिक अघि के आउँछ?`],a,w,[['Seed, seedling, plant, flower, fruit.','बिउ, बेर्ना, बोट, फूल, फल।']])}],s:`
Which seed flies with the wind? ~ हावाले उडाउने बिउ कुन हो? | Cotton ~ कपास, Dandelion ~ डन्डेलियन, Simal ~ सिमल | It is light and fluffy. ~ यो हलुका र भुवादार हुन्छ।
Which seed floats on water? ~ पानीले बगाउने बिउ कुन हो? | Coconut ~ नरिवल, Lotus ~ कमल | It can float far away. ~ यो तैरिएर टाढा जान्छ।
Which seed sticks to animals and clothes? ~ जनावर र लुगामा टाँसिने बिउ कुन हो? | Kuro grass ~ कुरो | It has tiny hooks. ~ यसमा स-साना अङ्कुसे हुन्छन्।`,f:`
What does a seed need to sprout? ~ बिउ उम्रन के चाहिन्छ? |seedling| Water, air and warmth ~ पानी, हावा र न्यानोपन | Paint ~ रङ | Ice ~ बरफ
A seed starting to grow is called... ~ बिउ उम्रनुलाई के भनिन्छ? |seedling| Germination ~ अङ्कुरण | Digestion ~ पाचन | Rusting ~ खिया लाग्नु
Which plant can grow from a stem cutting? ~ डाँठ काटेर सार्दा हुने बिरुवा कुन हो? |rose| Rose ~ गुलाब | Mustard ~ तोरी | Wheat ~ गहुँ`}),
wk('Solid, liquid, gas ~ ठोस, तरल, ग्यास','Solids keep their shape. Liquids flow. Gases spread. ~ ठोसको आकार हुन्छ। तरल बग्छ। ग्यास फैलिन्छ।','ice',{s:`
Which one is a solid? ~ ठोस पदार्थ कुन हो? | Ice ~ बरफ, Wood ~ काठ, Coin ~ सिक्का, Brick ~ इँटा | It keeps its own shape. ~ यसको आफ्नै आकार हुन्छ।
Which one is a liquid? ~ तरल पदार्थ कुन हो? | Milk ~ दुध, Oil ~ तेल, Juice ~ जुस, Petrol ~ पेट्रोल | It takes the shape of its cup. ~ यसले भाँडोको आकार लिन्छ।
Which one is a gas? ~ ग्यास कुन हो? | Steam ~ बाफ, Oxygen ~ अक्सिजन, Air ~ हावा | It spreads everywhere. ~ यो सबैतिर फैलिन्छ।`,f:`
Ice turning into water is called... ~ बरफ पानी बन्नुलाई के भनिन्छ? |ice| Melting ~ पग्लनु | Freezing ~ जम्नु | Boiling ~ उम्लनु
Water turning into ice is called... ~ पानी बरफ बन्नुलाई के भनिन्छ? |snowflake| Freezing ~ जम्नु | Melting ~ पग्लनु | Boiling ~ उम्लनु
What makes ice melt? ~ बरफ केले पग्लन्छ? |fire| Heat ~ ताप | Cold ~ चिसो | Sound ~ आवाज
Matter is anything that has mass and... ~ पदार्थ भनेको पिण्ड र के भएको वस्तु हो? || Takes up space ~ ठाउँ ओगट्ने | Makes noise ~ आवाज गर्ने | Has colour ~ रङ हुने`}),
wk('What things are made of ~ वस्तु केले बनेको छ?','Pick a material that fits the job. ~ कामअनुसार ठिक पदार्थ छान।','hammer-and-wrench',{s:`
Which one is made of metal? ~ धातुले बनेको कुन हो? | Nail ~ किला, Khukuri blade ~ खुकुरीको धार, Coin ~ सिक्का | Metal is hard and shiny. ~ धातु कडा र टल्कने हुन्छ।
Which one comes from plants? ~ बिरुवाबाट पाइने कुन हो? | Cotton cloth ~ सुती कपडा, Paper ~ कागज, Wooden door ~ काठको ढोका | It grew first. ~ यो पहिले बिरुवा थियो।
Which one comes from animals? ~ जनावरबाट पाइने कुन हो? | Wool ~ ऊन, Leather ~ छाला, Silk ~ रेशम | Sheep give wool. Silkworms give silk. ~ भेडाले ऊन र रेशम कीराले रेशम दिन्छ।`,f:`
Which one is see-through? ~ वारपार देखिने कुन हो? |window| Glass ~ काँच | Wood ~ काठ | Iron ~ फलाम
Which one soaks up water? ~ पानी सोस्ने कुन हो? |sponge| Sponge ~ स्पन्ज | Plastic ~ प्लास्टिक | Steel ~ स्टिल
Which one is waterproof? ~ पानी नछिर्ने कुन हो? |umbrella| Plastic raincoat ~ प्लास्टिकको रेनकोट | Cotton shirt ~ सुती कमिज | Paper hat ~ कागजको टोपी
Which one can you stretch? ~ तन्काउन सकिने कुन हो? || Rubber band ~ रबर | Glass ~ काँच | Stone ~ ढुङ्गा
Which one breaks easily? ~ सजिलै फुट्ने कुन हो? || Glass cup ~ काँचको गिलास | Steel plate ~ स्टिलको थाल | Rubber ball ~ रबरको बल
What happens to iron in wet air? ~ ओसिलो हावामा फलामलाई के हुन्छ? |nut-and-bolt| It rusts ~ खिया लाग्छ | It melts ~ पग्लन्छ | It grows ~ बढ्छ`}),
wk('Water ~ पानी','Sun heats water. It rises, makes clouds and falls as rain. ~ घामले पानी तताउँछ। त्यो माथि गई बादल बन्छ र पानी पर्छ।','droplet',{s:`
Which one is a source of water? ~ पानीको स्रोत कुन हो? | Spring ~ मूल, River ~ नदी, Well ~ इनार, Rain ~ वर्षा | We get water from it. ~ यसबाट पानी पाइन्छ।
Which one makes water dirty? ~ पानी फोहोर बनाउने कुन हो? | Rubbish ~ फोहोर, Sewage ~ ढल, Factory waste ~ कारखानाको फोहोर | Dirty water makes us ill. ~ फोहोर पानीले बिरामी बनाउँछ।
Which one makes water safe to drink? ~ पानी पिउन योग्य बनाउने उपाय कुन हो? | Boiling ~ उमाल्नु, Filtering ~ छान्नु, SODIS in the sun ~ घाममा सोडिस गर्नु | It helps to remove germs. ~ यसले जीवाणु हटाउन मद्दत गर्छ।`,f:`
Water turning into vapour is called... ~ पानी बाफ बन्नुलाई के भनिन्छ? |sun| Evaporation ~ वाष्पीकरण | Freezing ~ जम्नु | Melting ~ पग्लनु
Vapour turning into drops is called... ~ बाफ पानीका थोपा बन्नुलाई के भनिन्छ? |cloud| Condensation ~ सघनन | Evaporation ~ वाष्पीकरण | Melting ~ पग्लनु
How can you save water? ~ पानी कसरी जोगाउने? |potable-water| Close the tap ~ धारो बन्द गरेर | Leave it running ~ खुला छोडेर | Break the pipe ~ पाइप फुटाएर
What dissolves in water? ~ पानीमा के घुल्छ? |salt| Salt ~ नुन | Sand ~ बालुवा | Stone ~ ढुङ्गा`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Air ~ हावा','Air is all around us. It takes up space. ~ हावा सबैतिर छ। यसले ठाउँ ओगट्छ।','balloon',{s:`
Which one makes air dirty? ~ हावा दूषित बनाउने कुन हो? | Vehicle smoke ~ गाडीको धुवाँ, Burning plastic ~ प्लास्टिक बाल्नु, Brick kiln smoke ~ इँटा भट्टाको धुवाँ, Road dust ~ सडकको धुलो | It hurts our lungs. ~ यसले फोक्सोलाई हानि गर्छ।
Which one keeps air clean? ~ हावा सफा राख्ने कुन हो? | Planting trees ~ रूख रोप्नु, Riding a bicycle ~ साइकल चलाउनु, Walking to school ~ हिँडेर विद्यालय जानु, Using electric buses ~ विद्युतीय बस चढ्नु | It makes no smoke. ~ यसले धुवाँ गर्दैन।`,f:`
Which gas do we need to breathe in? ~ सास फेर्न हामीलाई कुन ग्यास चाहिन्छ? |lungs| Oxygen ~ अक्सिजन | Carbon dioxide ~ कार्बन डाइअक्साइड | Smoke ~ धुवाँ
Which gas is the most in air? ~ हावामा सबैभन्दा धेरै कुन ग्यास हुन्छ? || Nitrogen ~ नाइट्रोजन | Oxygen ~ अक्सिजन | Steam ~ बाफ
Which gas do plants use to make food? ~ खाना बनाउन बिरुवाले कुन ग्यास लिन्छ? |leafy-green| Carbon dioxide ~ कार्बन डाइअक्साइड | Helium ~ हिलियम | Steam ~ बाफ
Moving air is called... ~ बहने हावालाई के भनिन्छ? |leaf-fluttering-in-wind| Wind ~ बतास | Rain ~ वर्षा | Light ~ प्रकाश
You cover a candle with a glass. What happens? ~ बलेको मैनबत्तीलाई गिलासले छोप्दा के हुन्छ? |candle| It goes out ~ निभ्छ | It burns faster ~ झन् बल्छ | It melts the glass ~ गिलास पग्लन्छ
What does wind energy turn? ~ बतासको शक्तिले के घुमाउँछ? || Windmill ~ हावाघट्ट | Book ~ किताब | Rock ~ ढुङ्गा`}),
wk('Rocks and soil ~ चट्टान र माटो','Rocks slowly break into soil. ~ चट्टान बिस्तारै फुटेर माटो बन्छ।','rock',{s:`
What are rocks used for? ~ चट्टान केमा काम लाग्छ? | Building walls ~ पर्खाल बनाउन, Making roads ~ बाटो बनाउन, Carving statues ~ मूर्ति कुँद्न | Rocks are hard and strong. ~ चट्टान कडा र बलियो हुन्छ।
What is found in good soil? ~ मलिलो माटोमा के पाइन्छ? | Rotten leaves ~ कुहिएका पात, Earthworms ~ गँड्यौला, Tiny germs ~ स-साना जीवाणु | They make the soil rich. ~ यिनले माटोलाई मलिलो बनाउँछन्।`,f:`
Which soil is best for growing crops? ~ बाली लगाउन कुन माटो राम्रो हुन्छ? |seedling| Loam ~ दोमट माटो | Sand only ~ बालुवा मात्र | Gravel ~ गिटी
Which soil lets water pass fastest? ~ कुन माटोबाट पानी छिटो छिर्छ? || Sandy soil ~ बलौटे माटो | Clay ~ चिम्टे माटो | Rock ~ चट्टान
Which soil do potters use? ~ भाँडा बनाउन कुन माटो काम लाग्छ? |amphora| Clay ~ चिम्टे माटो | Sand ~ बालुवा | Gravel ~ गिटी
Which rock is made when hot lava cools? ~ तातो लाभा सेलाएर कुन चट्टान बन्छ? |volcano| Igneous ~ आग्नेय चट्टान | Sedimentary ~ पत्रे चट्टान | Chalk ~ चक
Which rock is made of layers of mud and sand? ~ माटो र बालुवाका पत्रबाट कुन चट्टान बन्छ? |rock| Sedimentary ~ पत्रे चट्टान | Igneous ~ आग्नेय चट्टान | Metal ~ धातु
What holds soil in place on a hill? ~ डाँडामा माटोलाई केले अड्याउँछ? |deciduous-tree| Roots of trees ~ रूखका जरा | Rain ~ वर्षा | Wind ~ बतास
What washes soil away? ~ माटोलाई केले बगाउँछ? |cloud-with-rain| Heavy rain ~ धेरै वर्षा | Tree roots ~ रूखका जरा | Grass ~ घाँस`}),
wk('Energy ~ शक्ति','Energy makes things move, heat up or light up. ~ शक्तिले वस्तु चलाउँछ, तताउँछ वा उज्यालो बनाउँछ।','high-voltage',{s:`
Which energy will not run out? ~ नसकिने शक्तिको स्रोत कुन हो? | Sunlight ~ घाम, Wind ~ बतास, Flowing water ~ बग्ने पानी | Nature gives it again and again. ~ प्रकृतिले यो बारम्बार दिन्छ।
Which energy source can run out? ~ सकिन सक्ने शक्तिको स्रोत कुन हो? | Petrol ~ पेट्रोल, Coal ~ कोइला, Kerosene ~ मट्टीतेल, Diesel ~ डिजेल | It took millions of years to form. ~ यो बन्न लाखौँ वर्ष लाग्यो।`,f:`
Where do our bodies get energy? ~ हाम्रो शरीरले शक्ति कहाँबाट पाउँछ? |cooked-rice| Food ~ खाना | Shoes ~ जुत्ता | Stones ~ ढुङ्गा
What gives most electricity in Nepal? ~ नेपालमा धेरैजसो बिजुली केबाट बन्छ? |water-wave| River water ~ नदीको पानी | Coal ~ कोइला | Wind ~ बतास
What is the biggest source of energy for Earth? ~ पृथ्वीका लागि शक्तिको सबैभन्दा ठुलो स्रोत के हो? |sun| The sun ~ सूर्य | The moon ~ चन्द्रमा | A candle ~ मैनबत्ती
A solar panel changes sunlight into... ~ सोलार प्यानलले घामलाई केमा बदल्छ? |sun| Electricity ~ बिजुली | Water ~ पानी | Food ~ खाना
How can you save energy? ~ शक्ति कसरी बचाउने? |light-bulb| Switch off lights ~ बत्ती निभाएर | Leave the fan on ~ पङ्खा खुला छोडेर | Open the fridge ~ फ्रिज खुला राखेर
A rolling ball has energy of... ~ गुडिरहेको बलमा कुन शक्ति हुन्छ? |soccer-ball| Movement ~ चालको शक्ति | Light ~ प्रकाश | Heat only ~ ताप मात्र`}),
wk('Light, heat and sound ~ प्रकाश, ताप र ध्वनि','Light goes straight. Sound comes from shaking. ~ प्रकाश सिधा जान्छ। ध्वनि कम्पनबाट निस्कन्छ।','light-bulb',{s:`
Which one gives its own light? ~ आफ्नै प्रकाश दिने कुन हो? | Sun ~ सूर्य, Candle flame ~ मैनबत्तीको ज्वाला, Firefly ~ जुनकीरी, Electric bulb ~ बिजुलीको चिम | It shines by itself. ~ यो आफैँ बल्छ।
Which one does not give its own light? ~ आफ्नै प्रकाश नभएको कुन हो? | Moon ~ चन्द्रमा, Mirror ~ ऐना, Book ~ किताब, Wall ~ भित्ता | We see it when light falls on it. ~ प्रकाश परेपछि मात्र यो देखिन्छ।`,f:`
Which one lets light pass through? ~ कुन वस्तुबाट प्रकाश छिर्छ? |window| Clear glass ~ सफा काँच | Wood ~ काठ | Brick ~ इँटा
How is a shadow made? ~ छाया कसरी बन्छ? || Something blocks light ~ केहीले प्रकाश छेक्छ | Light bends ~ प्रकाश बाङ्गिन्छ | Water falls ~ पानी झर्छ
What makes sound? ~ ध्वनि केबाट निस्कन्छ? |bell| Shaking things ~ कम्पन हुने वस्तु | Still things ~ नचलेका वस्तु | Light ~ प्रकाश
How does heat from the sun reach us? ~ घामको ताप हामीसम्म कसरी आउँछ? |sun| Through empty space ~ खाली ठाउँ हुँदै | By road ~ बाटोबाट | In water pipes ~ पाइपबाट
Rubbing your hands makes... ~ हात रगड्दा के निस्कन्छ? |clapping-hands| Heat ~ ताप | Ice ~ बरफ | Water ~ पानी
Which travels faster, light or sound? ~ प्रकाश र ध्वनिमा कुन छिटो जान्छ? |cloud-with-lightning| Light ~ प्रकाश | Sound ~ ध्वनि | Both the same ~ दुवै उस्तै`}),
wk('Electricity ~ बिजुली','A bulb lights only when the circuit is closed. ~ परिपथ जोडिएपछि मात्र बत्ती बल्छ।','electric-plug',{s:`
Which one is safe with electricity? ~ बिजुलीसँग सुरक्षित काम कुन हो? | Using dry hands ~ सुक्खा हातले चलाउनु, Telling an adult about bare wire ~ नाङ्गो तारबारे ठुलालाई भन्नु, Wearing dry shoes ~ सुक्खा जुत्ता लगाउनु | Dry things keep the current away. ~ सुक्खा वस्तुले करेन्टबाट बचाउँछ।
Which one is dangerous with electricity? ~ बिजुलीसँग खतरनाक काम कुन हो? | Touching with wet hands ~ भिजेको हातले छुनु, Flying kites near wires ~ तार नजिक चङ्गा उडाउनु, Poking a socket ~ सकेटमा कुरा घुसार्नु | You can get a shock. ~ करेन्ट लाग्न सक्छ।
Which one runs on electricity? ~ बिजुलीबाट चल्ने कुन हो? | Fridge ~ फ्रिज, Television ~ टेलिभिजन, Fan ~ पङ्खा | It needs a plug or a battery. ~ यसलाई प्लग वा ब्याट्री चाहिन्छ।`,f:`
What stores electricity for a torch? ~ टर्चका लागि बिजुली केले दिन्छ? |battery| Battery ~ ब्याट्री | Bulb ~ चिम | Glass ~ काँच
What opens and closes a circuit? ~ परिपथ जोड्ने र टुटाउने कुन हो? || Switch ~ स्विच | Bulb ~ चिम | Battery ~ ब्याट्री
A wire in the circuit is broken. The bulb... ~ परिपथको तार चुँडियो। बत्ती के हुन्छ? |light-bulb| Goes off ~ निभ्छ | Gets brighter ~ झन् बल्छ | Turns green ~ हरियो हुन्छ
Someone gets a shock. What do you do first? ~ कसैलाई करेन्ट लाग्यो। पहिले के गर्ने? |high-voltage| Turn off the main switch ~ मेन स्विच बन्द गर्ने | Hold their hand ~ हात समाउने | Pour water ~ पानी खन्याउने`}),
wk('Conductors and insulators ~ सुचालक र कुचालक','Metals let electricity pass. Rubber and plastic stop it. ~ धातुबाट बिजुली बग्छ। रबर र प्लास्टिकले रोक्छ।','high-voltage',{s:`
Which one is a conductor? ~ सुचालक कुन हो? | Copper wire ~ तामाको तार, Iron nail ~ फलामको किला, Silver ring ~ चाँदीको औँठी, Aluminium foil ~ आलुमिनियमको पाता, Steel spoon ~ स्टिलको चम्चा | It is metal, so electricity passes. ~ यो धातु हो, त्यसैले बिजुली बग्छ।
Which one is an insulator? ~ कुचालक कुन हो? | Rubber band ~ रबर, Dry wood ~ सुक्खा काठ, Plastic comb ~ प्लास्टिकको काइँयो, Glass ~ काँच, Paper ~ कागज | Electricity cannot pass easily. ~ यसबाट बिजुली सजिलै बग्दैन।`,f:`
Why are wires covered with plastic? ~ तारलाई प्लास्टिकले किन ढाकिन्छ? |electric-plug| To stop shocks ~ करेन्ट लाग्न नदिन | To look pretty ~ राम्रो देखिन | To make it heavy ~ गह्रौँ बनाउन
Why do pans have wooden handles? ~ ताप्केको बिँड किन काठको हुन्छ? |cooking| Wood does not get hot fast ~ काठ छिटो तात्दैन | Wood is tasty ~ काठ मिठो हुन्छ | Wood is a metal ~ काठ धातु हो
Is water safe near electricity? ~ के बिजुली नजिक पानी सुरक्षित हुन्छ? |droplet| No, current can pass ~ हुँदैन, करेन्ट बग्न सक्छ | Yes ~ हुन्छ | Only if cold ~ चिसो भए मात्र`}),
wk('Magnets ~ चुम्बक','Same poles push. Different poles pull. ~ उस्तै ध्रुव टाढा धकेल्छन्। फरक ध्रुव तान्छन्।','magnet',{s:`
What does a magnet pull? ~ चुम्बकले के तान्छ? | Iron nail ~ फलामको किला, Paper clip ~ कागजको क्लिप, Steel pin ~ स्टिलको पिन, Iron key ~ फलामको साँचो | It has iron or steel in it. ~ यसमा फलाम वा स्टिल छ।
What does a magnet not pull? ~ चुम्बकले के तान्दैन? | Wood ~ काठ, Plastic ~ प्लास्टिक, Rubber ~ रबर, Paper ~ कागज, Glass ~ काँच | It has no iron in it. ~ यसमा फलाम छैन।`,m:[()=>{const a=pick(['N','S']),b=pick(['N','S']);const y=['Pull together','एकअर्कालाई तान्छन्'],n=['Push apart','टाढा धकेल्छन्'];return q([`Two magnets: ${a} faces ${b}. What happens?`,`दुई चुम्बक: ${a} ध्रुवको अगाडि ${b} ध्रुव छ। के हुन्छ?`],a===b?n:y,[a===b?y:n,['Nothing at all','केही हुँदैन']],[['N and S pull. The same letters push.','N र S ले तान्छन्। उस्तै अक्षरले धकेल्छन्।']],'magnet')}],f:`
Where is a magnet the strongest? ~ चुम्बकको शक्ति सबैभन्दा धेरै कहाँ हुन्छ? |magnet| At its poles ~ ध्रुवमा | In the middle ~ बिचमा | Nowhere ~ कतै हुँदैन
Which tool uses a magnet to show north? ~ चुम्बकले उत्तर दिशा देखाउने साधन कुन हो? |compass| Compass ~ कम्पास | Clock ~ घडी | Ruler ~ स्केल
A magnet hangs on a thread. Which way does it point? ~ धागोमा झुन्ड्याएको चुम्बक कता फर्कन्छ? |magnet| North and south ~ उत्तर र दक्षिण | Up and down ~ माथि र तल | East only ~ पूर्व मात्र`}),
wk('The sun and planets ~ सूर्य र ग्रह','8 planets go round the sun. Earth is the third. ~ 8 ओटा ग्रहले सूर्यलाई घुम्छन्। पृथ्वी तेस्रो हो।','ringed-planet',{m:[()=>{const P=[['Mercury','बुध'],['Venus','शुक्र'],['Earth','पृथ्वी'],['Mars','मङ्गल'],['Jupiter','बृहस्पति'],['Saturn','शनि'],['Uranus','युरेनस'],['Neptune','नेप्च्युन']],i=R(0,6),w=shuf(P.filter((_,j)=>j!==i&&j!==i+1)).slice(0,2);return q([`Going away from the sun, which planet comes after ${P[i][0]}?`,`सूर्यबाट टाढिँदै जाँदा ${P[i][1]}पछि कुन ग्रह आउँछ?`],P[i+1],w,[[P.map(x=>x[0]).join(', '),P.map(x=>x[1]).join(', ')]])}],f:`
Which planet is the biggest? ~ सबैभन्दा ठुलो ग्रह कुन हो? || Jupiter ~ बृहस्पति | Earth ~ पृथ्वी | Mars ~ मङ्गल
Which planet is the smallest? ~ सबैभन्दा सानो ग्रह कुन हो? || Mercury ~ बुध | Saturn ~ शनि | Earth ~ पृथ्वी
Which planet has big bright rings? ~ ठुला चम्किला चक्का भएको ग्रह कुन हो? |ringed-planet| Saturn ~ शनि | Mars ~ मङ्गल | Venus ~ शुक्र
Which planet is called the red planet? ~ रातो ग्रह कुनलाई भनिन्छ? || Mars ~ मङ्गल | Neptune ~ नेप्च्युन | Venus ~ शुक्र
What is the sun? ~ सूर्य के हो? |sun| A star ~ तारा | A planet ~ ग्रह | A moon ~ उपग्रह
What goes round the Earth? ~ पृथ्वीलाई केले घुम्छ? |full-moon| The moon ~ चन्द्रमा | The sun ~ सूर्य | Mars ~ मङ्गल
Why do we have day and night? ~ दिन र रात किन हुन्छ? |globe-showing-asia-australia| Earth spins ~ पृथ्वी आफ्नै अक्षमा घुम्छ | The sun sleeps ~ सूर्य सुत्छ | Clouds hide the sun ~ बादलले सूर्य ढाक्छ
How long does Earth take to go round the sun? ~ सूर्यलाई एक फन्को मार्न पृथ्वीलाई कति समय लाग्छ? || 1 year ~ 1 वर्ष | 1 day ~ 1 दिन | 1 week ~ 1 हप्ता`}),
wk('Weather and seasons ~ मौसम र ऋतु','Weather changes day by day. Nepal has six seasons. ~ मौसम दिनदिनै बदलिन्छ। नेपालमा छ ऋतु हुन्छन्।','sun-behind-cloud',{m:[()=>{const S=[['Basanta (spring)','वसन्त'],['Grishma (summer)','ग्रीष्म'],['Barsha (rainy)','वर्षा'],['Sharad (autumn)','शरद्'],['Hemanta (early winter)','हेमन्त'],['Shishir (winter)','शिशिर']],i=R(0,5),j=(i+1)%6,w=shuf(S.filter((_,k)=>k!==i&&k!==j)).slice(0,2);return q([`Which season comes after ${S[i][0]}?`,`${S[i][1]} ऋतुपछि कुन ऋतु आउँछ?`],S[j],w,[['Basanta, Grishma, Barsha, Sharad, Hemanta, Shishir.','वसन्त, ग्रीष्म, वर्षा, शरद्, हेमन्त, शिशिर।']])}],f:`
The layer of air around Earth is the... ~ पृथ्वी वरिपरिको हावाको तहलाई के भनिन्छ? |globe-showing-asia-australia| Atmosphere ~ वायुमण्डल | Ocean ~ महासागर | Soil ~ माटो
Which one is a weather word? ~ मौसम जनाउने शब्द कुन हो? |cloud| Cloudy ~ बदली | Wooden ~ काठको | Sweet ~ गुलियो
What measures how much rain fell? ~ कति पानी पर्‍यो, केले नापिन्छ? |cloud-with-rain| Rain gauge ~ वर्षामापक | Ruler ~ स्केल | Compass ~ कम्पास
Which season brings heavy rain to Nepal? ~ नेपालमा धेरै पानी पर्ने ऋतु कुन हो? |umbrella-with-rain-drops| Barsha ~ वर्षा | Shishir ~ शिशिर | Basanta ~ वसन्त
What do you wear on a cold day? ~ चिसो दिनमा के लगाउने? |coat| Warm clothes ~ न्यानो लुगा | Thin shirt ~ पातलो कमिज | Swimsuit ~ पौडी लुगा
What makes the wind blow? ~ बतास किन चल्छ? |leaf-fluttering-in-wind| Warm air rises ~ तातो हावा माथि जान्छ | Trees wave ~ रूख हल्लिन्छ | Birds fly ~ चरा उड्छ
Why does a weather report help? ~ मौसमको जानकारीले के मद्दत गर्छ? || We can plan ahead ~ पहिल्यै तयारी गर्न सकिन्छ | It stops rain ~ पानी रोक्छ | It makes snow ~ हिउँ बनाउँछ`}),
wk('Natural disasters ~ प्राकृतिक प्रकोप','Stay calm. Go to a safe place. Listen to adults. ~ नआत्ती सुरक्षित ठाउँ जाऊ। ठुलाको कुरा सुन।','cloud-with-lightning-and-rain',{f:`
You drop, cover and hold on. Which disaster is it? ~ घुँडा टेकी ओत लागेर समाउने काम कहिले गरिन्छ? || Earthquake ~ भूकम्प | Flood ~ बाढी | Cold wave ~ शीतलहर
You go to high ground. Which disaster is it? ~ अग्लो ठाउँमा जाने काम कहिले गरिन्छ? |water-wave| Flood ~ बाढी | Lightning ~ चट्याङ | Cold wave ~ शीतलहर
You keep away from tall trees. Which danger is it? ~ अग्लो रूखबाट टाढा कहिले बस्नुपर्छ? |cloud-with-lightning| Lightning ~ चट्याङ | Cold wave ~ शीतलहर | Drought ~ खडेरी
You crawl low under smoke. Which disaster is it? ~ धुवाँमुनि घस्रेर कहिले निस्किने? |fire| Fire ~ आगलागी | Flood ~ बाढी | Earthquake ~ भूकम्प
A hillside slides down. What is it? ~ डाँडाको माटो भासिएर झर्‍यो। यो के हो? |mountain| Landslide ~ पहिरो | Drought ~ खडेरी | Storm ~ आँधी
A river covers the fields. What is it? ~ नदीले खेत डुबायो। यो के हो? |water-wave| Flood ~ बाढी | Fire ~ आगलागी | Earthquake ~ भूकम्प
No rain falls for a very long time. What is it? ~ धेरै समय पानी परेन। यो के हो? |desert| Drought ~ खडेरी | Flood ~ बाढी | Landslide ~ पहिरो
Whom do we call for a fire? ~ आगलागीमा कसलाई बोलाउने? |fire-engine| Fire service ~ दमकल | Bank ~ बैङ्क | Shop ~ पसल
When is it safe to go back after an earthquake? ~ भूकम्पपछि घरमा कहिले फर्कने? || When adults say it is safe ~ ठुलाले सुरक्षित भनेपछि | At once ~ तुरुन्तै | While it shakes ~ हल्लिँदै गर्दा
What causes most landslides in Nepal? ~ नेपालमा धेरैजसो पहिरो केले जान्छ? |mountain| Heavy rain on steep hills ~ भिरालो डाँडामा धेरै वर्षा | Sunshine ~ घाम | Snowmen ~ हिउँ मान्छे
How can we stop landslides? ~ पहिरो रोक्न के गर्ने? |seedling| Plant trees ~ रूख रोप्ने | Cut the forest ~ जङ्गल काट्ने | Dig the hill ~ डाँडा खन्ने
How do you stay well in a cold wave? ~ शीतलहरमा कसरी जोगिने? |cold-face| Wear warm clothes ~ न्यानो लुगा लगाएर | Swim in the river ~ नदीमा पौडेर | Sleep outside ~ बाहिर सुतेर
What goes in an emergency bag? ~ आपत्कालीन झोलामा के राख्ने? |backpack| Water, torch and medicine ~ पानी, टर्च र औषधी | Bricks ~ इँटा | Ice cream ~ आइसक्रिम`})
];
}
