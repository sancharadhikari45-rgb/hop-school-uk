/* NEPAL CLASS 5 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the eight units of Nepal's Class 5 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(105,'science'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);

COURSE[105].science = [
/* ---- first term ---- */
wk('Steps of science ~ वैज्ञानिक प्रक्रिया','Question, guess, test, result, conclusion. ~ प्रश्न, अनुमान, परीक्षण, नतिजा, निष्कर्ष।','magnifying-glass-tilted-left',{m:[()=>{const L=[['Ask a question','प्रश्न सोध्ने'],['Make a guess','अनुमान गर्ने'],['Test it','परीक्षण गर्ने'],['Write the result','नतिजा लेख्ने'],['Draw a conclusion','निष्कर्ष निकाल्ने']],i=R(0,3),w=shuf(L.filter((_,j)=>j!==i&&j!==i+1)).slice(0,2);return q([`Which step comes just after this: ${L[i][0].toLowerCase()}?`,`“${L[i][1]}” पछि तुरुन्तै कुन चरण आउँछ?`],L[i+1],w,[['Question, guess, test, result, conclusion.','प्रश्न, अनुमान, परीक्षण, नतिजा, निष्कर्ष।']])}],f:`
In a fair test, how many things do you change? ~ ठिक परीक्षणमा एक पटकमा कति कुरा बदल्ने? || One ~ एउटा | All ~ सबै | None ~ कुनै पनि होइन
You test if plants need light. What do you change? ~ बिरुवालाई घाम चाहिन्छ कि जाँच्दै छौ। के बदल्ने? |potted-plant| The light ~ घाम | The pot ~ गमला | The water ~ पानी
You test if plants need light. What stays the same? ~ बिरुवालाई घाम चाहिन्छ कि जाँच्दा के उस्तै राख्ने? |potted-plant| Water and soil ~ पानी र माटो | The light ~ घाम | Nothing ~ केही पनि होइन
Why do we repeat a test? ~ परीक्षण किन दोहोर्‍याउने? || To be sure ~ पक्का हुन | To waste time ~ समय फाल्न | To change the answer ~ उत्तर फेर्न
A result written in rows and columns is a... ~ लहर र स्तम्भमा लेखिएको नतिजा के हो? || Table ~ तालिका | Poem ~ कविता | Sketch ~ स्केच
A quick picture that explains how something works is a... ~ वस्तुले कसरी काम गर्छ देखाउने सरल चित्र के हो? || Schematic diagram ~ रेखाचित्र | Photo album ~ फोटो एल्बम | Painting ~ पेन्टिङ
What do you add to a diagram so others understand? ~ रेखाचित्र बुझाउन के थप्ने? || Labels ~ नामाङ्कन | Glitter ~ चम्किलो धुलो | Jokes ~ ठट्टा
Who should you tell before you use a flame? ~ आगो प्रयोग गर्नुअघि कसलाई भन्ने? |fire| A teacher ~ शिक्षकलाई | No one ~ कसैलाई होइन | A baby ~ बच्चालाई`}),
wk('Measuring ~ नापजाँच','Length m, mass kg, time s, temperature °C. ~ लम्बाइ मिटर, पिण्ड किलो, समय सेकेन्ड, तापक्रम °C।','thermometer',{s:`
Which one is a unit of length? ~ लम्बाइको एकाइ कुन हो? | Metre ~ मिटर, Kilometre ~ किलोमिटर, Centimetre ~ सेन्टिमिटर | We use a ruler or tape. ~ स्केल वा फित्ता चाहिन्छ।
Which one is a unit of mass? ~ पिण्डको एकाइ कुन हो? | Gram ~ ग्राम, Kilogram ~ किलोग्राम, Quintal ~ क्विन्टल | We use a balance. ~ तराजु चाहिन्छ।
Which one is a unit of time? ~ समयको एकाइ कुन हो? | Second ~ सेकेन्ड, Minute ~ मिनेट, Hour ~ घण्टा | We use a clock. ~ घडी चाहिन्छ।
Which one is a unit of liquid volume? ~ तरलको आयतन नाप्ने एकाइ कुन हो? | Litre ~ लिटर, Millilitre ~ मिलिलिटर | We use a measuring cylinder. ~ नाप्ने सिलिन्डर चाहिन्छ।`,f:`
What is the standard unit of mass? ~ पिण्डको मानक एकाइ कुन हो? || Kilogram ~ किलोग्राम | Pathi ~ पाथी | Hand span ~ बित्ता
Which one is not a standard unit? ~ मानक एकाइ कुन होइन? || Hand span ~ बित्ता | Metre ~ मिटर | Second ~ सेकेन्ड
Why do we need standard units? ~ मानक एकाइ किन चाहिन्छ? || Everyone gets the same answer ~ सबैको नाप एउटै आउँछ | They look nice ~ राम्रा देखिन्छन् | They are old ~ पुराना छन्`}),
wk('Measuring volume ~ आयतनको नाप','A stone pushes water up. The rise is its volume. ~ ढुङ्गाले पानी माथि सार्छ। बढेको जति नै आयतन हो।','droplet',{m:[
 ()=>{const a=R(3,12)*10,b=R(1,9)*5;return n([`Water is at ${a} ml. With a stone in it, it is at ${a+b} ml. What is the stone’s volume in ml?`,`पानी ${a} मिलिमा थियो। ढुङ्गा हाल्दा ${a+b} मिलि भयो। ढुङ्गाको आयतन कति मिलि?`],b,[5,10],[`${a+b} − ${a} = ${b}`])},
 ()=>{const [a,b,d]=[R(2,9),R(2,5),R(2,5)];return n([`A box is ${a} cm long, ${b} cm wide and ${d} cm high. What is its volume in cubic cm?`,`बाकस ${a} सेमी लामो, ${b} सेमी चौडा र ${d} सेमी अग्लो छ। आयतन कति घन सेमी?`],a*b*d,[a,b],[`${a} × ${b} × ${d} = ${a*b*d}`],'package')}],f:`
How do we find the volume of an odd-shaped stone? ~ अनियमित ढुङ्गाको आयतन कसरी नाप्ने? |rock| Put it in water ~ पानीमा डुबाएर | Use a clock ~ घडीले | Smell it ~ सुँघेर
Where do your eyes go when you read a cylinder? ~ सिलिन्डर पढ्दा आँखा कहाँ राख्ने? |eye| Level with the water ~ पानीको सतह बराबर | From above ~ माथिबाट | From below ~ तलबाट`}),
wk('Computer: hardware and software ~ हार्डवेयर र सफ्टवेयर','Hardware you can touch. Software you cannot. ~ हार्डवेयर छुन सकिन्छ। सफ्टवेयर छुन सकिँदैन।','desktop-computer',{s:`
Which one is hardware? ~ हार्डवेयर कुन हो? | Monitor ~ मनिटर, Keyboard ~ किबोर्ड, Mouse ~ माउस, Printer ~ प्रिन्टर | You can touch it. ~ यो छुन सकिन्छ।
Which one is software? ~ सफ्टवेयर कुन हो? | Paint program ~ पेन्ट प्रोग्राम, Web browser ~ वेब ब्राउजर, Word processor ~ वर्ड प्रोसेसर, Computer game ~ कम्प्युटर गेम | It is a set of instructions. ~ यो निर्देशनको समूह हो।`,f:`
Which part does the thinking work? ~ हिसाब र नियन्त्रणको काम कुन भागले गर्छ? || CPU | Speaker ~ स्पिकर | Monitor ~ मनिटर
What keeps your work after you switch off? ~ बन्द गरेपछि पनि काम कसले जोगाउँछ? || Hard disk ~ हार्ड डिस्क | Screen ~ पर्दा | Mouse ~ माउस
What happens if you do not save? ~ सेभ नगरे के हुन्छ? |floppy-disk| Work can be lost ~ काम हराउन सक्छ | It prints itself ~ आफैँ छापिन्छ | Nothing ever ~ केही हुँदैन
A place to keep files together is a... ~ फाइलहरू सँगै राख्ने ठाउँ के हो? |file-folder| Folder ~ फोल्डर | Cursor ~ कर्सर | Speaker ~ स्पिकर
What is a computer virus? ~ कम्प्युटर भाइरस के हो? || Harmful program ~ हानिकारक प्रोग्राम | An illness of people ~ मानिसको रोग | A cable ~ तार
Which device lets a computer hear your voice? ~ कम्प्युटरले आवाज कुन साधनबाट सुन्छ? |microphone| Microphone ~ माइक्रोफोन | Printer ~ प्रिन्टर | Monitor ~ मनिटर`}),
wk('Typing well ~ टाइपिङको अभ्यास','Rest your fingers on ASDF and JKL. ~ औँला ASDF र JKL मा राख।','keyboard',{f:`
Where do your left fingers rest on the keyboard? ~ किबोर्डमा देब्रे औँला कहाँ राख्ने? |keyboard| A S D F | Q W E R | 1 2 3 4
Which keys have small bumps to find them by touch? ~ छोएर चिन्न सानो धर्का कुन किलामा हुन्छ? |keyboard| F, J | A, Z | Q, P
Which finger presses the space bar? ~ स्पेस बार कुन औँलाले थिच्ने? |keyboard| Thumb ~ बुढी औँला | Little finger ~ कान्छी औँला | Middle finger ~ माझी औँला
Where should you look while you type? ~ टाइप गर्दा कहाँ हेर्ने? || At the screen ~ पर्दामा | At your feet ~ खुट्टामा | At the ceiling ~ छतमा
Which key turns all letters into capitals? ~ सबै अक्षर ठुलो बनाउने किला कुन हो? || Caps Lock ~ क्याप्स लक | Space bar ~ स्पेस बार | Enter ~ इन्टर
Which key removes the letter after the cursor? ~ कर्सरपछिको अक्षर कुन किलाले हटाउँछ? || Delete ~ डिलिट | Enter ~ इन्टर | Shift ~ सिफ्ट
Which keys copy a chosen word? ~ छानेको शब्द कपी गर्ने किला कुन हुन्? || Ctrl + C ~ कन्ट्रोल + C | Ctrl + P ~ कन्ट्रोल + P | Ctrl + Z ~ कन्ट्रोल + Z
Which keys paste a copied word? ~ कपी गरेको शब्द टाँस्ने किला कुन हुन्? || Ctrl + V ~ कन्ट्रोल + V | Ctrl + C ~ कन्ट्रोल + C | Ctrl + S ~ कन्ट्रोल + S
Which keys save your work? ~ काम सेभ गर्ने किला कुन हुन्? |floppy-disk| Ctrl + S ~ कन्ट्रोल + S | Ctrl + V ~ कन्ट्रोल + V | Ctrl + Z ~ कन्ट्रोल + Z
How do you make a word stand out? ~ शब्दलाई छुट्टै देखाउन के गर्ने? || Make it bold ~ बोल्ड बनाउने | Delete it ~ मेटाउने | Hide it ~ लुकाउने
How often should you rest your eyes? ~ आँखालाई कति समयमा आराम दिने? |eye| Every 20 minutes ~ हरेक 20 मिनेटमा | Every 5 hours ~ हरेक 5 घण्टामा | Never ~ कहिल्यै होइन
How do you become a fast typist? ~ छिटो टाइप गर्न के गर्ने? || Practise a little daily ~ दिनदिनै अभ्यास | Hit keys hard ~ जोडले हान्ने | Use one finger ~ एउटै औँला चलाउने`}),
wk('Sources of information ~ सूचनाका स्रोत','Check where the information comes from. ~ सूचना कहाँबाट आयो, जाँच।','newspaper',{s:`
Which one is a printed source? ~ छापिएको सूचनाको स्रोत कुन हो? | Newspaper ~ पत्रिका, Book ~ किताब, Poster ~ पोस्टर | It is on paper. ~ यो कागजमा हुन्छ।
Which one is an electronic source? ~ विद्युतीय सूचनाको स्रोत कुन हो? | Radio ~ रेडियो, Television ~ टेलिभिजन, Website ~ वेबसाइट | It needs power. ~ यसलाई बिजुली चाहिन्छ।`,f:`
Which one is the best source for tomorrow’s weather? ~ भोलिको मौसम कहाँबाट थाहा पाउने? |sun-behind-cloud| Weather office report ~ मौसम कार्यालयको सूचना | An old story ~ पुरानो कथा | A dream ~ सपना
What does a search engine do? ~ सर्च इन्जिनले के गर्छ? || Finds web pages ~ वेब पेज खोज्छ | Cooks food ~ खाना पकाउँछ | Cleans the screen ~ पर्दा पुछ्छ
You read something strange online. What do you do? ~ इन्टरनेटमा अनौठो कुरा पढ्यौ। के गर्ने? || Check another source ~ अर्को स्रोत जाँच्ने | Share at once ~ तुरुन्तै पठाउने | Believe it ~ पत्याउने
Which password is the strongest? ~ सबैभन्दा बलियो पासवर्ड कस्तो हुन्छ? |locked| Letters, numbers and signs ~ अक्षर, अङ्क र चिह्न | Your own name ~ आफ्नै नाम | 1234
May you copy someone’s work and say it is yours? ~ अर्काको काम सारेर आफ्नो भन्न मिल्छ? || No, name the source ~ मिल्दैन, स्रोत बताऊ | Yes ~ मिल्छ | Only at night ~ राति मात्र
Someone is mean to you online. What do you do? ~ अनलाइनमा कसैले हेप्यो। के गर्ने? || Save it and tell an adult ~ प्रमाण राखी ठुलालाई भन्ने | Be mean back ~ उस्तै गरी हेप्ने | Keep it secret ~ लुकाउने`}),
wk('Living things and surroundings ~ जीव र वातावरण','Living and non-living things depend on each other. ~ सजीव र निर्जीव एकअर्कामा भर पर्छन्।','national-park',{s:`
Which part of the environment is living? ~ वातावरणको जैविक भाग कुन हो? | Trees ~ रूख, Birds ~ चरा, Germs ~ जीवाणु, People ~ मानिस | It grows and breathes. ~ यो बढ्छ र सास फेर्छ।
Which part of the environment is non-living? ~ वातावरणको अजैविक भाग कुन हो? | Sunlight ~ घाम, Air ~ हावा, Water ~ पानी, Soil ~ माटो | Living things need it. ~ सजीवलाई यो चाहिन्छ।`,f:`
Which one helps the other: bee and flower? ~ मौरी र फूलमा कसले कसलाई मद्दत गर्छ? |honeybee| Both help each other ~ दुवैले एकअर्कालाई | Only the bee gains ~ मौरीलाई मात्र फाइदा | Neither ~ कसैलाई होइन
A tick on a cow is a... ~ गाईमा टाँसिने किर्ना के हो? |cow| Parasite ~ परजीवी | Producer ~ उत्पादक | Pet ~ घरपालुवा
All living and non-living things in one place make an... ~ एक ठाउँका सबै सजीव र निर्जीव मिलेर के बन्छ? || Ecosystem ~ पारिस्थितिक प्रणाली | Engine ~ इन्जिन | Album ~ एल्बम
A frog’s long back legs help it... ~ भ्यागुताका लामा पछिल्ला खुट्टाले के गर्न मद्दत गर्छ? |frog| Jump and swim ~ उफ्रन र पौडन | Fly ~ उड्न | Sing ~ गाउन
How does a camel live without water for days? ~ उँट धेरै दिन पानीविना कसरी बाँच्छ? |camel| Its body saves water ~ शरीरले पानी जोगाउँछ | It drinks sand ~ बालुवा पिउँछ | It never walks ~ कहिल्यै हिँड्दैन
What covers a snow leopard to keep it warm? ~ हिउँचितुवालाई न्यानो केले राख्छ? || Thick fur ~ बाक्लो रौँ | Feathers ~ प्वाँख | Scales ~ कत्ला`}),
wk('Food webs and balance ~ खाद्य जाल र सन्तुलन','Take one away and all the others change. ~ एउटा हराए अरू सबैमा असर पर्छ।','tiger',{s:`
Which one is a producer? ~ उत्पादक कुन हो? | Grass ~ घाँस, Tree ~ रूख, Algae ~ लेउ | It makes its own food. ~ यसले आफ्नो खाना बनाउँछ।
Which one is a consumer? ~ उपभोक्ता कुन हो? | Deer ~ मृग, Tiger ~ बाघ, Frog ~ भ्यागुतो | It eats other living things. ~ यसले अरू जीव खान्छ।
Which one is a decomposer? ~ विघटक कुन हो? | Mushroom ~ च्याउ, Bacteria ~ ब्याक्टेरिया | It rots dead things into soil. ~ यसले मरेका वस्तु कुहाएर माटो बनाउँछ।`,f:`
If all snakes die, what happens to mice? ~ सबै सर्प मरे मुसालाई के हुन्छ? |mouse| They increase ~ बढ्छन् | They vanish ~ हराउँछन् | They fly ~ उड्छन्
If all grass dies, what happens to deer? ~ सबै घाँस सुके मृगलाई के हुन्छ? |deer| They starve ~ भोकले मर्छन् | They increase ~ बढ्छन् | They eat tigers ~ बाघ खान्छन्
Many food chains joined together make a... ~ धेरै खाद्य शृङ्खला जोडिँदा के बन्छ? |spider-web| Food web ~ खाद्य जाल | Fishing net ~ माछा जाल | Wall ~ पर्खाल
What comes last: grass, grasshopper, frog, ...? ~ घाँस, फट्याङ्ग्रा, भ्यागुतो, अनि के? |frog| Snake ~ सर्प | Tree ~ रूख | Sun ~ सूर्य
Who gives energy to producers? ~ उत्पादकले शक्ति कहाँबाट पाउँछन्? |sun| The sun ~ सूर्यबाट | The tiger ~ बाघबाट | The moon ~ चन्द्रमाबाट`}),
wk('Five vertebrate groups ~ मेरुदण्डीका पाँच समूह','Fish, amphibians, reptiles, birds, mammals. ~ माछा, उभयचर, सरीसृप, चरा, स्तनधारी।','fish',{s:`
Which one belongs to the fish group? ~ माछा समूहमा कुन पर्छ? | Trout ~ ट्राउट, Rohu ~ रहु, Sahar ~ सहर माछा | It has gills and fins. ~ यसका फुलका र पखेटा हुन्छन्।
Which one is an amphibian? ~ उभयचर कुन हो? | Frog ~ भ्यागुतो, Toad ~ खस्रे भ्यागुतो, Salamander ~ सालामान्डर | It has wet skin and lives in two places. ~ यसको छाला ओसिलो हुन्छ र दुई ठाउँमा बस्छ।
Which one is a reptile? ~ सरीसृप कुन हो? | Gharial ~ घडियाल, Lizard ~ छेपारो, Tortoise ~ ठोटरी कछुवा | It has dry scales and lays eggs on land. ~ यसको सुक्खा कत्ला हुन्छ र जमिनमा अन्डा पार्छ।
Which one is a bird? ~ चरा समूहमा कुन पर्छ? | Vulture ~ गिद्ध, Penguin ~ पेन्गुइन, Danphe ~ डाँफे | It has feathers and a beak. ~ यसका प्वाँख र चुच्चो हुन्छन्।
Which one is a mammal? ~ स्तनधारी कुन हो? | Whale ~ ह्वेल, Bat ~ चमेरो, Red panda ~ हाब्रे | It feeds its young milk. ~ यसले बच्चालाई दुध खुवाउँछ।`}),
wk('Warm-blooded and cold-blooded ~ उष्ण र शीत रक्त','Birds and mammals keep their own heat. ~ चरा र स्तनधारीले आफ्नो शरीर न्यानो राख्छन्।','thermometer',{s:`
Which one is warm-blooded? ~ उष्ण रक्त हुने जनावर कुन हो? | Dog ~ कुकुर, Pigeon ~ परेवा, Cow ~ गाई, Human ~ मानिस | Its body stays the same warmth. ~ यसको शरीरको तापक्रम उस्तै रहन्छ।
Which one is cold-blooded? ~ शीत रक्त हुने जनावर कुन हो? | Snake ~ सर्प, Frog ~ भ्यागुतो, Fish ~ माछा, Lizard ~ छेपारो | Its body warms and cools with the place. ~ यसको तापक्रम वातावरणअनुसार बदलिन्छ।`,f:`
Why does a lizard sit in the sun? ~ छेपारो घाममा किन बस्छ? |lizard| To get warm ~ न्यानो हुन | To get a tan ~ कालो हुन | To dry its hair ~ रौँ सुकाउन
What do frogs do in winter? ~ जाडोमा भ्यागुताले के गर्छ? |frog| Sleep under the ground ~ माटोमुनि सुत्छ | Fly south ~ दक्षिण उड्छ | Grow fur ~ रौँ उमार्छ
How many chambers does a human heart have? ~ मानिसको मुटुमा कति कोठा हुन्छन्? |anatomical-heart| 4 | 2 | 1
Which mammal can really fly? ~ साँच्चै उड्न सक्ने स्तनधारी कुन हो? |bat| Bat ~ चमेरो | Hen ~ कुखुरा | Butterfly ~ पुतली`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Root, stem and leaf ~ जरा, डाँठ र पात','Some roots are one thick tap. Some are many thin threads. ~ कुनै जरा मुसली, कुनै झुप्पे हुन्छन्।','carrot',{s:`
Which plant has one main tap root? ~ मुसली जरा हुने बिरुवा कुन हो? | Carrot ~ गाजर, Radish ~ मुला, Mustard ~ तोरी | One thick root goes down. ~ एउटा मोटो जरा तल जान्छ।
Which plant has thread-like roots? ~ झुप्पे जरा हुने बिरुवा कुन हो? | Rice ~ धान, Maize ~ मकै, Wheat ~ गहुँ, Onion ~ प्याज | Many thin roots spread out. ~ धेरै मसिना जरा फैलिन्छन्।`,f:`
Potato is really a kind of... ~ आलु वास्तवमा के हो? |potato| Stem ~ डाँठ | Root ~ जरा | Fruit ~ फल
Ginger grows under the soil but it is a... ~ अदुवा माटोमुनि हुन्छ तर यो के हो? |ginger-root| Stem ~ डाँठ | Root ~ जरा | Flower ~ फूल
The tiny holes in a leaf are... ~ पातका ससाना प्वाललाई के भनिन्छ? || Stomata ~ रन्ध्र | Roots ~ जरा | Petals ~ पत्रदल
How does a leaf make food? ~ पातले खाना बनाउने क्रियालाई के भनिन्छ? |leafy-green| Photosynthesis ~ प्रकाश संश्लेषण | Digestion ~ पाचन | Rusting ~ खिया लाग्नु
What does a cactus have in place of leaves? ~ सिउँडीमा पातको सट्टा के हुन्छ? |cactus| Spines ~ काँडा | Petals ~ पत्रदल | Fur ~ रौँ
What gas do leaves give out in the day? ~ दिउँसो पातले कुन ग्यास फाल्छ? || Oxygen ~ अक्सिजन | Smoke ~ धुवाँ | Helium ~ हिलियम`}),
wk('Flower, fruit and seed ~ फूल, फल र बिउ','Pollen meets the ovary. Then fruit grows. ~ परागकण अण्डाशयमा पुगेपछि फल लाग्छ।','hibiscus',{f:`
Which part of a flower is bright and calls insects? ~ फूलको कुन रङ्गीन भागले कीरा बोलाउँछ? |hibiscus| Petal ~ पत्रदल | Root ~ जरा | Seed ~ बिउ
Which green part covers the bud? ~ कोपिलालाई ढाक्ने हरियो भाग कुन हो? || Sepal ~ पुष्पदल | Petal ~ पत्रदल | Stem ~ डाँठ
Which is the male part of a flower? ~ फूलको भाले भाग कुन हो? || Stamen ~ पुङ्केसर | Pistil ~ स्त्रीकेसर | Sepal ~ पुष्पदल
Which is the female part of a flower? ~ फूलको पोथी भाग कुन हो? || Pistil ~ स्त्रीकेसर | Stamen ~ पुङ्केसर | Petal ~ पत्रदल
Moving pollen from stamen to pistil is... ~ परागकण पुङ्केसरबाट स्त्रीकेसरमा पुग्नु के हो? |honeybee| Pollination ~ परागसेचन | Digestion ~ पाचन | Freezing ~ जम्नु
Which one carries pollen? ~ परागकण सार्ने कुन हो? |butterfly| Butterfly ~ पुतली | Stone ~ ढुङ्गा | Fish ~ माछा
What does the ovary become? ~ अण्डाशय के बन्छ? |red-apple| Fruit ~ फल | Leaf ~ पात | Root ~ जरा
What does a seed grow into? ~ बिउबाट के उम्रन्छ? |seedling| A new plant ~ नयाँ बिरुवा | A stone ~ ढुङ्गा | A bee ~ मौरी
Which seed has one part, not two halves? ~ एकदलीय बिउ कुन हो? |ear-of-corn| Maize ~ मकै | Bean ~ सिमी | Pea ~ केराउ
Which seed splits into two halves? ~ दुईदलीय बिउ कुन हो? |beans| Bean ~ सिमी | Rice ~ धान | Maize ~ मकै
Why do plants need seeds to spread far? ~ बिउ टाढा फैलिनु किन राम्रो? || To get space and light ~ ठाउँ र घाम पाउन | To hide ~ लुक्न | To get wet ~ भिज्न
What is the food store in a bean seed for? ~ सिमीको बिउमा भएको खाना कसका लागि हो? || The baby plant ~ साना बेर्नाका लागि | The soil ~ माटोका लागि | The rain ~ वर्षाका लागि`}),
wk('Nutrition: digesting food ~ पोषण र पाचन','Mouth, food pipe, stomach, small intestine, large intestine. ~ मुख, खानानली, पेट, सानो आन्द्रा, ठुलो आन्द्रा।','cooked-rice',{m:[()=>{const L=[['Mouth','मुख'],['Food pipe','खानानली'],['Stomach','पेट'],['Small intestine','सानो आन्द्रा'],['Large intestine','ठुलो आन्द्रा']],i=R(0,3),b=R(0,1),x=L[b?i+1:i],a=L[b?i:i+1];return q(b?[`Food reaches the ${x[0].toLowerCase()}. Where was it just before?`,`खाना ${x[1]}मा पुग्यो। ठिक अघि कहाँ थियो?`]:[`Food leaves the ${x[0].toLowerCase()}. Where does it go next?`,`खाना ${x[1]}बाट निस्केपछि कहाँ जान्छ?`],a,shuf(L.filter(y=>y!==a&&y!==x)).slice(0,2),[['Mouth, food pipe, stomach, small intestine, large intestine.','मुख, खानानली, पेट, सानो आन्द्रा, ठुलो आन्द्रा।']])}],f:`
Where does digestion start? ~ पाचन कहाँबाट सुरु हुन्छ? |mouth| Mouth ~ मुख | Stomach ~ पेट | Nose ~ नाक
Where does most food go into the blood? ~ धेरैजसो पोषण रगतमा कहाँबाट जान्छ? || Small intestine ~ सानो आन्द्रा | Mouth ~ मुख | Lungs ~ फोक्सो
What wets food in your mouth? ~ मुखमा खाना केले भिजाउँछ? || Saliva ~ र्‍याल | Sweat ~ पसिना | Blood ~ रगत
Why should you chew well? ~ खाना राम्ररी किन चपाउने? |tooth| It digests more easily ~ सजिलै पच्छ | It gets hotter ~ तातो हुन्छ | It grows ~ बढ्छ
Which food group repairs the body? ~ शरीर मर्मत गर्ने पोषक तत्त्व कुन हो? || Protein ~ प्रोटिन | Water only ~ पानी मात्र | Salt ~ नुन
Which food group gives quick energy? ~ छिटो शक्ति दिने पोषक तत्त्व कुन हो? || Carbohydrate ~ कार्बोहाइड्रेट | Vitamin ~ भिटामिन | Fibre ~ रेसा`}),
wk('Breathing ~ श्वासप्रश्वास','In: oxygen. Out: carbon dioxide. ~ भित्र: अक्सिजन। बाहिर: कार्बन डाइअक्साइड।','lungs',{s:`
Which animal breathes with lungs? ~ फोक्सोले सास फेर्ने कुन हो? | Cow ~ गाई, Whale ~ ह्वेल, Pigeon ~ परेवा | It breathes air. ~ यसले हावाबाट सास फेर्छ।
Which animal breathes with gills? ~ फुलकाले सास फेर्ने कुन हो? | Rohu fish ~ रहु माछा, Tadpole ~ चेपागाँडा, Shark ~ सार्क | It takes oxygen from water. ~ यसले पानीबाट अक्सिजन लिन्छ।`,f:`
Which way does air go first? ~ हावा सुरुमा कहाँबाट पस्छ? |nose| Nose ~ नाक | Stomach ~ पेट | Ear ~ कान
Which tube takes air to the lungs? ~ हावालाई फोक्सोमा पुर्‍याउने नली कुन हो? |lungs| Windpipe ~ श्वासनली | Food pipe ~ खानानली | Vein ~ शिरा
Why is it better to breathe through the nose? ~ नाकबाट सास फेर्नु किन राम्रो? |nose| Hair stops dust ~ रौँले धुलो रोक्छ | It is louder ~ आवाज आउँछ | It is slower only ~ ढिलो मात्र हुन्छ
What happens to breathing when you run? ~ दौडँदा श्वासप्रश्वास कस्तो हुन्छ? || Faster ~ छिटो | Slower ~ ढिलो | It stops ~ रोकिन्छ
How do insects breathe? ~ कीराले केबाट सास फेर्छन्? |ant| Tiny holes in the body ~ शरीरका ससाना प्वालबाट | Gills ~ फुलकाबाट | Beak ~ चुच्चोबाट
How does an earthworm breathe? ~ गँड्यौलाले केबाट सास फेर्छ? |worm| Wet skin ~ ओसिलो छालाबाट | Lungs ~ फोक्सोबाट | Feathers ~ प्वाँखबाट
What harms the lungs? ~ फोक्सोलाई के हानि गर्छ? |cigarette| Smoke ~ धुवाँ | Fresh air ~ ताजा हावा | Exercise ~ व्यायाम`}),
wk('Blood and transport ~ रक्तसञ्चार र परिवहन','The heart pumps blood to every part. ~ मुटुले रगत सबै भागमा पुर्‍याउँछ।','anatomical-heart',{f:`
What pumps blood? ~ रगत पम्प गर्ने अङ्ग कुन हो? |anatomical-heart| Heart ~ मुटु | Stomach ~ पेट | Kidney ~ मिर्गौला
Which vessels carry blood away from the heart? ~ मुटुबाट रगत लैजाने नली कुन हो? || Arteries ~ धमनी | Veins ~ शिरा | Windpipe ~ श्वासनली
Which vessels bring blood back to the heart? ~ मुटुमा रगत ल्याउने नली कुन हो? || Veins ~ शिरा | Arteries ~ धमनी | Food pipe ~ खानानली
What does blood carry? ~ रगतले के बोक्छ? |drop-of-blood| Food and oxygen ~ पोषण र अक्सिजन | Stones ~ ढुङ्गा | Light ~ प्रकाश
Which blood cells fight germs? ~ जीवाणुसँग लड्ने रक्तकोष कुन हुन्? || White cells ~ सेता रक्तकोष | Red cells ~ राता रक्तकोष | Skin cells ~ छालाका कोष
Which blood cells carry oxygen? ~ अक्सिजन बोक्ने रक्तकोष कुन हुन्? || Red cells ~ राता रक्तकोष | White cells ~ सेता रक्तकोष | Bone cells ~ हड्डीका कोष
Where can you feel your pulse? ~ नाडी कहाँ छाम्न सकिन्छ? || Wrist ~ हातको नाडीमा | Hair ~ कपालमा | Nail ~ नङमा
What goes up a plant’s stem? ~ बिरुवाको डाँठबाट माथि के जान्छ? |potted-plant| Water and minerals ~ पानी र खनिज | Blood ~ रगत | Sand ~ बालुवा
A white flower stands in red water. What happens? ~ सेतो फूलको डाँठ रातो पानीमा राख्दा के हुन्छ? || The petals turn red ~ पत्रदल रातो हुन्छ | It flies ~ उड्छ | Nothing ever ~ केही हुँदैन
What makes the heart strong? ~ मुटु केले बलियो बनाउँछ? |person-running| Exercise ~ व्यायाम | Smoking ~ धूमपान | Too much salt ~ धेरै नुन
What stops a small cut from bleeding? ~ सानो घाउको रगत कसरी रोकिन्छ? || Blood clots ~ रगत जम्छ | Hair grows ~ कपाल उम्रन्छ | Air leaks ~ हावा चुहिन्छ
A grown-up heart beats about how many times a minute? ~ वयस्कको मुटु एक मिनेटमा करिब कति पटक धड्किन्छ? || 72 | 7 | 720`}),
wk('Reproduction and excretion ~ प्रजनन र विसर्जन','Living things make young and throw out waste. ~ जीवले सन्तान जन्माउँछन् र फोहोर फाल्छन्।','hatching-chick',{s:`
Which plant grows from a stem or root, not a seed? ~ बिउबिना डाँठ वा जराबाट सार्ने बिरुवा कुन हो? | Potato ~ आलु, Sugar cane ~ उखु, Rose ~ गुलाब, Ginger ~ अदुवा | A part of the plant grows into a new one. ~ बिरुवाको भागबाटै नयाँ बोट बन्छ।
Which plant usually grows from a seed? ~ प्रायः बिउबाट उम्रने बिरुवा कुन हो? | Maize ~ मकै, Pumpkin ~ फर्सी, Mustard ~ तोरी, Bean ~ सिमी | We sow its seeds. ~ यसको बिउ छरिन्छ।`,f:`
Which organ makes urine? ~ पिसाब बनाउने अङ्ग कुन हो? || Kidney ~ मिर्गौला | Heart ~ मुटु | Brain ~ मस्तिष्क
Which organ throws out sweat? ~ पसिना फाल्ने अङ्ग कुन हो? || Skin ~ छाला | Stomach ~ पेट | Bone ~ हड्डी
Which organ throws out carbon dioxide? ~ कार्बन डाइअक्साइड फाल्ने अङ्ग कुन हो? |lungs| Lungs ~ फोक्सो | Kidney ~ मिर्गौला | Brain ~ मस्तिष्क
How do we help the kidneys? ~ मिर्गौलालाई कसरी मद्दत गर्ने? |droplet| Drink enough water ~ प्रशस्त पानी पिएर | Hold urine long ~ पिसाब रोकेर | Eat more salt ~ नुन धेरै खाएर
Yeast grows new ones by... ~ मर्चाको यिस्ट कसरी बढ्छ? || Budding ~ मुना पलाएर | Laying eggs ~ अन्डा पारेर | Flying ~ उडेर`}),
wk('Properties of matter ~ पदार्थका गुण','Tiny particles: tight in solids, loose in liquids, far apart in gases. ~ कण ठोसमा टाँसिएका, तरलमा खुकुला, ग्यासमा टाढा हुन्छन्।','ice',{s:`
Which one describes a solid? ~ ठोसको गुण कुन हो? | Fixed shape ~ निश्चित आकार, Particles packed tight ~ कण टाँसिएका | Like a brick. ~ इँटा जस्तै।
Which one describes a liquid? ~ तरलको गुण कुन हो? | It flows and fills the bottom ~ बग्छ र भाँडोको पिँध भर्छ, Fixed volume but no fixed shape ~ आयतन निश्चित तर आकार होइन | Like water. ~ पानी जस्तै।
Which one describes a gas? ~ ग्यासको गुण कुन हो? | It fills the whole room ~ पूरै कोठा भर्छ, Particles far apart ~ कण टाढा टाढा | Like air. ~ हावा जस्तै।`,f:`
Water boils and becomes... ~ पानी उम्लेर के बन्छ? |hot-beverage| Steam ~ बाफ | Ice ~ बरफ | Oil ~ तेल
Wax melts and then hardens. This change is... ~ मैन पग्लेर फेरि जम्छ। यो कस्तो परिवर्तन हो? |candle| Physical, it can go back ~ भौतिक, फर्कन सक्छ | Not a change ~ परिवर्तन होइन | Magic ~ जादु
Paper burns to ash. This change is... ~ कागज जलेर खरानी हुन्छ। यो कस्तो परिवर्तन हो? |fire| Chemical, it cannot go back ~ रासायनिक, फर्किँदैन | Physical ~ भौतिक | No change ~ परिवर्तन छैन
Which one is a chemical change? ~ रासायनिक परिवर्तन कुन हो? || Iron rusting ~ फलाममा खिया लाग्नु | Ice melting ~ बरफ पग्लनु | Paper tearing ~ कागज च्यातिनु
Which one is a physical change? ~ भौतिक परिवर्तन कुन हो? || Water freezing ~ पानी जम्नु | Milk turning sour ~ दुध फाट्नु | Wood burning ~ दाउरा बल्नु
How do you show that air has weight? ~ हावाको तौल हुन्छ भनी कसरी देखाउने? |balloon| Weigh a full and an empty balloon ~ फुलेको र नफुलेको बेलुन तौलेर | Shout at it ~ कराएर | Paint it ~ रङ लगाएर`}),
wk('Mixtures ~ मिश्रण','In a mixture each thing keeps its own nature. ~ मिश्रणमा हरेक वस्तुको आफ्नै गुण रहन्छ।','salt',{s:`
Which one dissolves in water? ~ पानीमा घुल्ने कुन हो? | Salt ~ नुन, Sugar ~ चिनी, Alum ~ फिटकिरी | It makes a solution. ~ यसले घोल बनाउँछ।
Which one does not dissolve in water? ~ पानीमा नघुल्ने कुन हो? | Sand ~ बालुवा, Oil ~ तेल, Sawdust ~ काठको धुलो, Stone ~ ढुङ्गा | You can still see it. ~ यो छुट्टै देखिन्छ।`,f:`
In salt water, salt is the... ~ नुनपानीमा नुन के हो? |salt| Solute ~ घुलित | Solvent ~ घोलक | Filter ~ फिल्टर
In salt water, water is the... ~ नुनपानीमा पानी के हो? |droplet| Solvent ~ घोलक | Solute ~ घुलित | Solid ~ ठोस
Which one makes sugar dissolve faster? ~ चिनी छिटो केले घुल्छ? || Hot water and stirring ~ तातो पानी र चलाउनाले | Ice ~ बरफले | Bigger lumps ~ ठुला डल्लाले
Which one is a mixture? ~ मिश्रण कुन हो? || Air ~ हावा | Pure gold ~ शुद्ध सुन | Pure water ~ शुद्ध पानी
Which one floats on water? ~ पानीमाथि तैरिने कुन हो? || Oil ~ तेल | Stone ~ ढुङ्गा | Iron nail ~ फलामको किला`}),
wk('Separating mixtures ~ मिश्रण छुट्ट्याउने','Pick, sieve, filter, settle, evaporate. ~ केलाउने, चाल्ने, छान्ने, थिग्र्याउने, बाफ बनाउने।','coin',{m:[()=>{const M=[['stones in rice','चामलका ढुङ्गा',['Picking by hand','हातले केलाएर']],['bran in flour','पिठोको चोकर',['Sieving','चालेर']],['tea leaves in tea','चियाका पात',['Straining','छानेर']],['salt in water','पानीमा घुलेको नुन',['Evaporation','पानी बाफ बनाएर']],['iron nails in sand','बालुवाका फलामका किला',['A magnet','चुम्बकले']],['husk in grain','अन्नको भुस',['Winnowing','बत्ताएर']],['mud in still water','पानीको माटो',['Letting it settle','थिग्र्याएर']]],[a,x,y]=shuf(M);return q([`How do you separate ${a[0]}?`,`${a[1]} कसरी छुट्ट्याउने?`],a[2],[x[2],y[2]],[[`${a[2][0]} works best.`,`${a[2][1]} छुट्ट्याउन सजिलो हुन्छ।`]])}],f:`
How do people get salt from the sea? ~ समुद्रबाट नुन कसरी निकालिन्छ? |sun| The sun dries the water ~ घामले पानी सुकाएर | They pick it from trees ~ रूखबाट टिपेर | They burn it ~ जलाएर
What passes through a filter paper? ~ फिल्टर पेपरबाट के छिर्छ? || Clear water ~ सफा पानी | Sand ~ बालुवा | Stones ~ ढुङ्गा
How do you get cream from milk at home? ~ दुधबाट तर कसरी निकालिन्छ? |glass-of-milk| Let it stand, take off the top ~ थन्काएर माथिको झिकेर | Freeze it ~ जमाएर | Use a magnet ~ चुम्बकले
Wind blows away the light husk. It is called... ~ हावाले हलुका भुस उडाउने तरिका कुन हो? |leaf-fluttering-in-wind| Winnowing ~ बत्ताउने | Boiling ~ उमाल्ने | Melting ~ पगाल्ने
Which tool strains tea? ~ चिया छान्ने साधन कुन हो? |hot-beverage| Strainer ~ छान्नी | Hammer ~ हथौडा | Ruler ~ स्केल`}),
wk('Clean and safe water ~ सफा र सुरक्षित पानी','Settle, filter, then boil or treat. ~ थिग्र्याऊ, छान, अनि उमाल वा औषधी हाल।','droplet',{s:`
Which one makes water dirty? ~ पानी फोहोर बनाउने कुन हो? | Drain water ~ ढलको पानी, Factory waste ~ कारखानाको फोहोर, Dead animals ~ मरेका जनावर | It adds germs and poison. ~ यसले जीवाणु र विष मिसाउँछ।
Which one makes water safe? ~ पानी सुरक्षित बनाउने उपाय कुन हो? | Boiling ~ उमाल्नु, Chlorine drops ~ क्लोरिन हाल्नु, Water filter ~ फिल्टर गर्नु | It removes or kills germs. ~ यसले जीवाणु हटाउँछ वा मार्छ।`,f:`
Water looks clear. Is it always safe? ~ पानी सङ्लो देखिन्छ। के सधैँ सुरक्षित हुन्छ? |droplet| No, germs are too small to see ~ हुँदैन, जीवाणु आँखाले देखिँदैनन् | Yes ~ हुन्छ | Only in glass ~ गिलासमा मात्र
What is done first to muddy water? ~ धमिलो पानीलाई पहिले के गर्ने? || Let it settle ~ थिग्र्याउने | Drink it ~ पिउने | Add sugar ~ चिनी हाल्ने
In a home sand filter, what cleans the water? ~ घरेलु फिल्टरमा पानी केले छानिन्छ? || Sand, gravel, charcoal ~ बालुवा, गिटी, कोइला | Salt and oil ~ नुन र तेल | Leaves only ~ पात मात्र
SODIS uses sunlight and a... ~ सोडिस विधिमा घाम र के चाहिन्छ? |sun| Clear bottle ~ पारदर्शी बोतल | Black bag ~ कालो झोला | Iron pot ~ फलामको भाँडो
How long must a SODIS bottle stay in strong sun? ~ सोडिस बोतल कडा घाममा कति समय राख्ने? |sun| About 6 hours ~ करिब 6 घण्टा | 6 minutes ~ 6 मिनेट | 6 seconds ~ 6 सेकेन्ड
Where should boiled water be kept? ~ उमालेको पानी कहाँ राख्ने? || In a clean covered pot ~ सफा ढाकेको भाँडोमा | In an open bucket ~ खुला बाल्टिनमा | On the floor ~ भुइँमा`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Sources of energy ~ शक्तिका स्रोत','Renewable comes back. Non-renewable runs out. ~ नवीकरणीय फेरि पाइन्छ। अनवीकरणीय सकिन्छ।','sun',{s:`
Which source is renewable? ~ नवीकरणीय स्रोत कुन हो? | Sun ~ सूर्य, Wind ~ बतास, Flowing water ~ बग्ने पानी, Biogas ~ गोबर ग्यास | Nature fills it again. ~ प्रकृतिले फेरि दिन्छ।
Which source is non-renewable? ~ अनवीकरणीय स्रोत कुन हो? | Coal ~ कोइला, Petrol ~ पेट्रोल, Natural gas ~ प्राकृतिक ग्यास, Kerosene ~ मट्टीतेल | Once burnt it is gone. ~ एक पटक बलेपछि सकिन्छ।`,f:`
What is biogas made from? ~ गोबर ग्यास केबाट बन्छ? |cow| Cow dung ~ गोबर | Stones ~ ढुङ्गा | Glass ~ काँच
What does a hydropower station use? ~ जलविद्युत् केन्द्रले के प्रयोग गर्छ? |water-wave| Falling water ~ माथिबाट झर्ने पानी | Snowballs ~ हिउँका डल्ला | Coal ~ कोइला
Why is solar power good in remote villages? ~ दुर्गम गाउँमा सौर्य शक्ति किन राम्रो? |sun| No long wires needed ~ लामो तार चाहिँदैन | It works on rain ~ पानीले चल्छ | It is loud ~ आवाज आउँछ
Which one makes the least smoke? ~ सबैभन्दा कम धुवाँ केले गर्छ? || Electric stove ~ विद्युतीय चुलो | Firewood ~ दाउरा | Coal stove ~ कोइलाको चुलो
Coal and oil are called... ~ कोइला र तेललाई के भनिन्छ? || Fossil fuels ~ जीवाश्म इन्धन | Fresh food ~ ताजा खाना | Metals ~ धातु`}),
wk('Kinds of energy ~ शक्तिका प्रकार','Heat, light, sound, electric, movement, chemical. ~ ताप, प्रकाश, ध्वनि, विद्युत्, गति, रासायनिक।','high-voltage',{s:`
Which one gives light energy? ~ प्रकाश शक्ति दिने कुन हो? | Bulb ~ चिम, Torch ~ टर्च, Firefly ~ जुनकीरी | It helps us see. ~ यसले देख्न मद्दत गर्छ।
Which one gives sound energy? ~ ध्वनि शक्ति दिने कुन हो? | Bell ~ घण्टी, Madal ~ मादल, Radio speaker ~ रेडियोको स्पिकर | Something shakes. ~ यसमा कम्पन हुन्छ।
Which one stores chemical energy? ~ रासायनिक शक्ति जम्मा हुने कुन हो? | Food ~ खाना, Battery ~ ब्याट्री, Firewood ~ दाउरा | It can be turned into other energy. ~ यो अर्को शक्तिमा बदलिन्छ।
Which one has movement energy? ~ गति शक्ति भएको कुन हो? | Rolling ball ~ गुडिरहेको बल, Running horse ~ दौडिरहेको घोडा, Flowing river ~ बगिरहेको नदी | It is moving. ~ यो चलिरहेको छ।`}),
wk('Energy changes ~ शक्तिको रूपान्तरण','Energy is not lost. It changes form. ~ शक्ति नष्ट हुँदैन। रूप मात्र बदलिन्छ।','light-bulb',{m:[()=>{const M=[['electric iron','विद्युतीय इस्त्री',['Electric to heat','विद्युत् बाट ताप']],['fan','पङ्खा',['Electric to movement','विद्युत् बाट गति']],['solar panel','सौर्य प्यानल',['Light to electric','प्रकाश बाट विद्युत्']],['radio','रेडियो',['Electric to sound','विद्युत् बाट ध्वनि']],['burning wood','बलेको दाउरा',['Chemical to heat and light','रासायनिक बाट ताप र प्रकाश']],['hydropower turbine','जलविद्युत् को टर्बाइन',['Movement to electric','गति बाट विद्युत्']],['bell being hit','ठोकिएको घण्टी',['Movement to sound','गति बाट ध्वनि']]].map(([a,b,[c,d]])=>[a,b.replace(' को','को'),[c,d.replace(' बाट','बाट')]]),[a,x,y]=shuf(M);return q([`How does energy change in this: ${a[0]}?`,`${a[1]}मा शक्ति कसरी बदलिन्छ?`],a[2],[x[2],y[2]],[[`${a[2][0]}.`,`${a[2][1]}।`]])}],f:`
A bulb gives light. What else does it give? ~ चिमले प्रकाशसँगै के दिन्छ? |light-bulb| Heat ~ ताप | Water ~ पानी | Salt ~ नुन
What does a plant change sunlight into? ~ बिरुवाले घामलाई केमा बदल्छ? |leafy-green| Food energy ~ खानामा रहने शक्ति | Sound ~ ध्वनि | Electricity ~ विद्युत्
Our body changes food into... ~ हाम्रो शरीरले खानालाई केमा बदल्छ? |person-running| Movement and heat ~ गति र ताप | Light ~ प्रकाश | Wind ~ बतास
What does a torch battery do? ~ टर्चको ब्याट्रीले के गर्छ? |battery| Chemical to electric ~ रासायनिकबाट विद्युत् | Sound to light ~ ध्वनिबाट प्रकाश | Heat to food ~ तापबाट खाना
Which one changes electricity to light with little waste? ~ थोरै बिजुलीमा धेरै उज्यालो दिने कुन हो? || LED bulb ~ LED चिम | Old bulb ~ पुरानो चिम | Heater ~ हिटर`}),
wk('Using energy well ~ शक्तिको सही प्रयोग','Switch off, share, walk, use sunlight. ~ निभाऊ, मिलेर चढ, हिँड, घाम प्रयोग गर।','electric-plug',{s:`
Which one saves energy? ~ शक्ति बचाउने काम कुन हो? | Switching off lights ~ बत्ती निभाउनु, Using LED bulbs ~ LED चिम चलाउनु, Drying clothes in the sun ~ घाममा लुगा सुकाउनु, Sharing a bus ~ बसमा सँगै जानु | Less is wasted. ~ खेर कम जान्छ।
Which one wastes energy? ~ शक्ति खेर फाल्ने काम कुन हो? | TV on with no one watching ~ कसैले नहेर्दा पनि टिभी खोल्नु, Leaving the fridge open ~ फ्रिज खुला राख्नु, Cooking without a lid ~ नढाकी पकाउनु | Energy is lost for nothing. ~ शक्ति त्यसै जान्छ।`,f:`
What does a pressure cooker save? ~ प्रेसर कुकरले के बचाउँछ? |cooking| Fuel and time ~ इन्धन र समय | Salt ~ नुन | Plates ~ थाल
Which one should children never do? ~ बालबालिकाले के कहिल्यै गर्नु हुँदैन? |high-voltage| Touch bare wires ~ नाङ्गो तार छुनु | Use a torch ~ टर्च चलाउनु | Close a window ~ झ्याल लगाउनु
Why does smoke in the kitchen harm us? ~ भान्छाको धुवाँले किन हानि गर्छ? |lungs| It hurts eyes and lungs ~ आँखा र फोक्सो बिगार्छ | It is tasty ~ मिठो हुन्छ | It cools food ~ खाना चिस्याउँछ
Heat moves through a metal spoon by... ~ धातुको चम्चाबाट ताप कसरी सर्छ? |spoon| Conduction ~ सञ्चालन | Radiation ~ विकिरण | Rain ~ वर्षा
Heat from the sun reaches us by... ~ सूर्यको ताप कसरी आउँछ? |sun| Radiation ~ विकिरण | Conduction ~ सञ्चालन | Wire ~ तार`}),
wk('The solar system ~ सौर्यमण्डल','Eight planets go round the sun. ~ आठ ग्रहले सूर्यलाई घुम्छन्।','ringed-planet',{m:[()=>{const P=[['Mercury','बुध'],['Venus','शुक्र'],['Earth','पृथ्वी'],['Mars','मङ्गल'],['Jupiter','बृहस्पति'],['Saturn','शनि'],['Uranus','युरेनस'],['Neptune','नेप्च्युन']],i=R(0,6),b=R(0,1),x=P[b?i+1:i],a=P[b?i:i+1];return q(b?[`Which planet is just nearer the sun than ${x[0]}?`,`${x[1]}भन्दा सूर्यको एक स्थान नजिक कुन ग्रह छ?`]:[`Which planet is just farther from the sun than ${x[0]}?`,`${x[1]}भन्दा सूर्यबाट एक स्थान टाढा कुन ग्रह छ?`],a,shuf(P.filter(y=>y!==a&&y!==x)).slice(0,2),[[P.map(y=>y[0]).join(', '),P.map(y=>y[1]).join(', ')]])}],f:`
Which planet is the hottest? ~ सबैभन्दा तातो ग्रह कुन हो? || Venus ~ शुक्र | Neptune ~ नेप्च्युन | Mars ~ मङ्गल
Which planet has life as we know it? ~ जीवन भएको ग्रह कुन हो? |globe-showing-asia-australia| Earth ~ पृथ्वी | Mars ~ मङ्गल | Saturn ~ शनि
What holds planets in their paths? ~ ग्रहलाई कक्षमा केले राख्छ? |sun| The sun’s gravity ~ सूर्यको गुरुत्वाकर्षण | Ropes ~ डोरी | Wind ~ बतास
A ball of ice and dust with a tail is a... ~ बरफ र धुलोको पुच्छर भएको पिण्ड के हो? |comet| Comet ~ पुच्छ्रे तारा | Planet ~ ग्रह | Star ~ तारा
Rocks between Mars and Jupiter are... ~ मङ्गल र बृहस्पतिबिचका चट्टान के हुन्? || Asteroids ~ क्षुद्रग्रह | Moons ~ उपग्रह | Clouds ~ बादल
What is a natural satellite? ~ प्राकृतिक उपग्रह के हो? |full-moon| The moon ~ चन्द्रमा | A TV satellite ~ टिभीको स्याटेलाइट | The sun ~ सूर्य`}),
wk('Earth’s two motions ~ पृथ्वीका दुई गति','Spinning makes day and night. Going round makes the year. ~ आफ्नै अक्षमा घुम्दा दिनरात, सूर्यलाई घुम्दा वर्ष हुन्छ।','globe-showing-asia-australia',{f:`
Which motion makes day and night? ~ दिन र रात कुन गतिले हुन्छ? || Rotation ~ दैनिक गति | Revolution ~ वार्षिक गति | Jumping ~ उफ्राइ
Which motion takes one year? ~ एक वर्ष लाग्ने गति कुन हो? || Revolution ~ वार्षिक गति | Rotation ~ दैनिक गति | Falling ~ झराइ
How long does one spin take? ~ पृथ्वी एक फन्को घुम्न कति समय लाग्छ? || About 24 hours ~ करिब 24 घण्टा | 365 hours ~ 365 घण्टा | 1 hour ~ 1 घण्टा
How many days does Earth take to go round the sun? ~ सूर्यलाई घुम्न पृथ्वीलाई कति दिन लाग्छ? || 365 | 30 | 24
Why do we have seasons? ~ ऋतु किन हुन्छ? || Earth is tilted as it goes round ~ पृथ्वी ढल्केर सूर्यलाई घुम्छ | The sun gets tired ~ सूर्य थाक्छ | The moon is cold ~ चन्द्रमा चिसो छ
Which way does Earth spin? ~ पृथ्वी कता घुम्छ? || West to east ~ पश्चिमबाट पूर्व | East to west ~ पूर्वबाट पश्चिम | It does not ~ घुम्दैन
It is noon in Nepal. What is it on the other side of Earth? ~ नेपालमा मध्याह्न छ। पृथ्वीको ठिक अर्को पट्टि के होला? || Around midnight ~ मध्यराततिर | Noon ~ मध्याह्न | Morning ~ बिहान
Why does the sun seem to move across the sky? ~ सूर्य आकाशमा हिँडे जस्तो किन देखिन्छ? |sun| Earth is turning ~ पृथ्वी घुमेर | The sun flies ~ सूर्य उडेर | Clouds push it ~ बादलले धकेलेर
The line Earth spins around is its... ~ पृथ्वी घुम्ने काल्पनिक रेखा के हो? || Axis ~ अक्ष | Equator ~ भूमध्यरेखा | Border ~ सिमाना
A leap year has how many days? ~ अधिक वर्षमा कति दिन हुन्छ? |calendar| 366 | 365 | 364
What gives Earth its light? ~ पृथ्वीलाई उज्यालो कसले दिन्छ? |sun| The sun ~ सूर्यले | The moon’s own light ~ चन्द्रमाको आफ्नै उज्यालोले | Mars ~ मङ्गलले
Which months are hot in Nepal? ~ नेपालमा गर्मी महिना कुन हुन्? || Jestha and Asar ~ जेठ र असार | Poush and Magh ~ पुस र माघ | Mangsir and Poush ~ मङ्सिर र पुस`}),
wk('The moon ~ चन्द्रमा','The moon has no light of its own. ~ चन्द्रमाको आफ्नै उज्यालो हुँदैन।','full-moon',{f:`
Where does moonlight come from? ~ जूनको उज्यालो कहाँबाट आउँछ? |full-moon| Sunlight bounces off it ~ सूर्यको प्रकाश परावर्तन भएर | It burns ~ चन्द्रमा बलेर | From Earth ~ पृथ्वीबाट
How long does the moon take to go round Earth? ~ चन्द्रमालाई पृथ्वी घुम्न करिब कति समय लाग्छ? || About 27 days ~ करिब 27 दिन | 1 day ~ 1 दिन | 1 year ~ 1 वर्ष
What do we call the whole round moon? ~ पूरै गोलो चन्द्रमा देखिने दिन कुन हो? |full-moon| Purnima ~ पूर्णिमा | Aunsi ~ औँसी | Ekadashi ~ एकादशी
What do we call the night with no moon? ~ चन्द्रमा नदेखिने रात कुन हो? |new-moon| Aunsi ~ औँसी | Purnima ~ पूर्णिमा | Astami ~ अष्टमी
Why does the moon’s shape seem to change? ~ चन्द्रमाको आकार बदलिए जस्तो किन देखिन्छ? |crescent-moon| We see different lit parts ~ उज्यालो भाग फरक देखिन्छ | It breaks ~ फुट्छ | It melts ~ पग्लन्छ
Who first walked on the moon? ~ चन्द्रमामा पहिलो पटक को हिँडे? |astronaut| Neil Armstrong ~ निल आर्मस्ट्रङ | Tenzing Norgay ~ तेन्जिङ नोर्गे | Araniko ~ अरनिको
Is there air to breathe on the moon? ~ के चन्द्रमामा सास फेर्ने हावा छ? |astronaut| No ~ छैन | Yes ~ छ | Only at night ~ राति मात्र
What are the round hollows on the moon? ~ चन्द्रमाका गोला खाल्डालाई के भनिन्छ? |full-moon| Craters ~ क्रेटर | Lakes ~ ताल | Wells ~ इनार
On the moon you can jump higher. Why? ~ चन्द्रमामा अझ अग्लो उफ्रन सकिन्छ। किन? |astronaut| Weaker gravity ~ गुरुत्वाकर्षण कम भएर | More air ~ हावा धेरै भएर | It is hot ~ तातो भएर
The moon comes between the sun and Earth. It is a... ~ सूर्य र पृथ्वीको बिचमा चन्द्रमा आउँदा के हुन्छ? || Solar eclipse ~ सूर्यग्रहण | Lunar eclipse ~ चन्द्रग्रहण | Rainbow ~ इन्द्रेणी
Earth’s shadow falls on the moon. It is a... ~ पृथ्वीको छाया चन्द्रमामा पर्दा के हुन्छ? || Lunar eclipse ~ चन्द्रग्रहण | Solar eclipse ~ सूर्यग्रहण | Storm ~ आँधी
How should you watch a solar eclipse? ~ सूर्यग्रहण कसरी हेर्ने? |sunglasses| With special eclipse glasses ~ ग्रहण हेर्ने विशेष चस्माले | With bare eyes ~ नाङ्गो आँखाले | With a telescope only ~ दुरबिनले मात्र`}),
wk('Exploring space ~ अन्तरिक्षको खोजी','Rockets push down to go up. ~ रकेटले तल धकेलेर माथि जान्छ।','rocket',{f:`
What carries people and satellites to space? ~ मानिस र उपग्रह अन्तरिक्षमा केले लैजान्छ? |rocket| Rocket ~ रकेट | Bus ~ बस | Kite ~ चङ्गा
What does a telescope do? ~ दुरबिनले के गर्छ? |telescope| Makes far things look near ~ टाढाको वस्तु नजिक देखाउँछ | Heats food ~ खाना तताउँछ | Weighs stars ~ तारा जोख्छ
What do we call a person who travels to space? ~ अन्तरिक्षमा जाने मानिसलाई के भनिन्छ? |astronaut| Astronaut ~ अन्तरिक्षयात्री | Pilot of a bus ~ बसचालक | Sailor ~ नाविक
Why does an astronaut wear a space suit? ~ अन्तरिक्षयात्रीले विशेष लुगा किन लगाउँछन्? |astronaut| For air and protection ~ हावा र सुरक्षाका लागि | To look smart ~ राम्रो देखिन | To swim ~ पौडन
Which one is an artificial satellite? ~ कृत्रिम उपग्रह कुन हो? |satellite| NepaliSat-1 ~ नेपाली स्याट-1 | The moon ~ चन्द्रमा | Venus ~ शुक्र
What can satellites help us do? ~ उपग्रहले के गर्न मद्दत गर्छ? |satellite| Forecast weather ~ मौसम अनुमान गर्न | Grow rice ~ धान उमार्न | Bake bread ~ रोटी पकाउन
Is the sun a planet or a star? ~ सूर्य ग्रह हो कि तारा? |sun| Star ~ तारा | Planet ~ ग्रह | Moon ~ उपग्रह
Why does the sun look bigger than other stars? ~ सूर्य अरू ताराभन्दा ठुलो किन देखिन्छ? |sun| It is much nearer ~ धेरै नजिक भएकाले | It is the biggest ~ सबैभन्दा ठुलो भएकाले | It is a planet ~ ग्रह भएकाले
The Great Bear stars are called in Nepali... ~ हलो जस्तो देखिने सात ताराको समूह कुन हो? |star| Saptarshi ~ सप्तर्षि | Mercury ~ बुध | Purnima ~ पूर्णिमा
Which star shows north? ~ उत्तर दिशा देखाउने तारा कुन हो? |star| Pole star ~ ध्रुवतारा | The sun ~ सूर्य | Venus ~ शुक्र
Our galaxy is called the... ~ हाम्रो आकाशगङ्गाको नाम के हो? |milky-way| Milky Way ~ मिल्की वे | Solar panel ~ सौर्य प्यानल | Everest ~ सगरमाथा
Why do things float inside a space station? ~ अन्तरिक्ष स्टेसनभित्र वस्तु किन तैरिन्छन्? |astronaut| They fall round Earth together ~ सबै सँगै पृथ्वी घुमिरहेकाले | Strong wind ~ बतासले | They are wet ~ भिजेकाले`}),
wk('Weather and climate change ~ मौसम र जलवायु परिवर्तन','Weather is today. Climate is over many years. ~ मौसम आजको कुरा हो। जलवायु धेरै वर्षको हो।','sun-behind-cloud',{s:`
Which one heats up the planet more? ~ पृथ्वीलाई झन् तताउने कुन हो? | Burning coal ~ कोइला बाल्नु, Cutting forests ~ वन काट्नु, Vehicle smoke ~ गाडीको धुवाँ | It adds carbon dioxide. ~ यसले कार्बन डाइअक्साइड थप्छ।
Which one helps the climate? ~ जलवायु जोगाउने काम कुन हो? | Planting trees ~ रूख रोप्नु, Riding a bicycle ~ साइकल चलाउनु, Using solar power ~ सौर्य शक्ति चलाउनु | It means less smoke. ~ यसले धुवाँ घटाउँछ।`,f:`
Which tool measures wind direction? ~ हावाको दिशा केले थाहा हुन्छ? || Wind vane ~ वायु दिशासूचक | Rain gauge ~ वर्षामापक | Ruler ~ स्केल
Water vapour in the air is called... ~ हावामा हुने पानीको बाफलाई के भनिन्छ? || Humidity ~ आर्द्रता | Gravity ~ गुरुत्व | Sound ~ ध्वनि
What is happening to Himalayan glaciers? ~ हिमालका हिमनदीलाई के हुँदै छ? |snow-capped-mountain| Melting faster ~ छिटो पग्लँदै छन् | Growing fast ~ छिटो बढ्दै छन् | Turning green ~ हरियो हुँदै छन्
A glacier lake can burst and cause a... ~ हिमताल फुट्दा के हुन्छ? |water-wave| Flood ~ बाढी | Drought ~ खडेरी | Fog ~ कुहिरो
Which clouds bring heavy rain? ~ धेरै पानी पार्ने बादल कस्तो हुन्छ? |cloud-with-lightning-and-rain| Tall dark clouds ~ अग्लो कालो बादल | Thin white wisps ~ पातलो सेतो बादल | No clouds ~ बादल नभएको आकाश
How is a rainbow made? ~ इन्द्रेणी कसरी बन्छ? |rainbow| Sunlight passes through drops ~ घाम पानीका थोपाबाट छिरेर | Paint falls ~ रङ झरेर | Birds draw it ~ चराले कोरेर`}),
wk('Everyday technology ~ दैनिक जीवनमा प्रविधि','A simple machine makes work easier. ~ सरल यन्त्रले काम सजिलो बनाउँछ।','gear',{s:`
Which one is a lever? ~ उत्तोलक कुन हो? | Seesaw ~ ढिकीच्याउँ, Scissors ~ कैँची, Crowbar ~ गल | It turns on a fixed point. ~ यो एउटा अड्को बिन्दुमा घुम्छ।
Which one is a sloping plane? ~ छड्के सतह कुन हो? | Ramp ~ र्‍याम्प, Winding hill road ~ घुमाउरो पहाडी बाटो, Slide ~ चिप्लेटी | It is easier than going straight up. ~ सिधै माथि जानुभन्दा सजिलो हुन्छ।
Which one uses a wheel? ~ पाङ्ग्रा प्रयोग हुने कुन हो? | Bicycle ~ साइकल, Wheelbarrow ~ एकपाङ्ग्रे गाडा, Cart ~ गाडा | Rolling is easier than dragging. ~ घिसार्नुभन्दा गुडाउन सजिलो हुन्छ।
Which one is a wedge? ~ फेस कुन हो? | Axe ~ बन्चरो, Knife ~ चक्कु, Nail tip ~ किलाको चुच्चो | A sharp edge splits things. ~ धारिलो भागले वस्तु चिर्छ।`})
];
}
