/* NEPAL CLASS 5 HEALTH, PHYSICAL AND CREATIVE ARTS, a whole school year: 32 weeks, five lessons in every week.
   No Class 5 unit list was found, so this follows the Class 4 areas one step harder.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(105,'health'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);

COURSE[105].health = [
/* ---- first term ---- */
wk('Body systems ~ शरीरका प्रणाली','Organs work in teams called systems. ~ अङ्गहरू प्रणालीमा मिलेर काम गर्छन्।','anatomical-heart',{s:`
Which organ helps digest food? ~ पाचन प्रणालीको अङ्ग कुन हो? | Stomach ~ पेट, Liver ~ कलेजो, Small intestine ~ सानो आन्द्रा | It breaks food down. ~ यसले खाना पचाउन मद्दत गर्छ।
Which organ helps us breathe? ~ श्वासप्रश्वास प्रणालीको अङ्ग कुन हो? | Lungs ~ फोक्सो, Windpipe ~ श्वासनली, Nose ~ नाक | Air goes through it. ~ यसबाट हावा जान्छ।
Which part moves or supports the body? ~ शरीर चलाउने र अड्याउने भाग कुन हो? | Bones ~ हाड, Muscles ~ मांसपेशी, Joints ~ जोर्नी | They work together to move us. ~ यी मिलेर शरीर चलाउँछन्।`,f:`
Which organ controls the whole body? ~ पूरै शरीर नियन्त्रण गर्ने अङ्ग कुन हो? |brain| Brain ~ मस्तिष्क | Knee ~ घुँडा | Ear ~ कान
What protects the brain? ~ मस्तिष्कलाई केले जोगाउँछ? |skull| Skull ~ खप्पर | Ribs ~ करङ | Hair only ~ कपाल मात्र
What protects the heart and lungs? ~ मुटु र फोक्सोलाई केले जोगाउँछ? |lungs| Ribs ~ करङ | Skull ~ खप्पर | Knee ~ घुँडा
How many bones does an adult have? ~ वयस्कको शरीरमा कति हाड हुन्छन्? |bone| 206 | 26 | 600
Which joint moves like a door? ~ ढोकाको कब्जा जस्तै चल्ने जोर्नी कुन हो? || Knee ~ घुँडा | Shoulder ~ काँध | Skull ~ खप्पर`}),
wk('Growing up clean ~ बढ्दो उमेर र सरसफाइ','As you grow you sweat more. Wash more. ~ बढ्दै जाँदा पसिना धेरै आउँछ। धेरै सफा गर।','soap',{s:`
Which habit keeps the body clean? ~ शरीर सफा राख्ने बानी कुन हो? | Bathing with soap ~ साबुनले नुहाउनु, Cutting nails ~ नङ काट्नु, Wearing clean socks ~ सफा मोजा लगाउनु | Germs cannot stay. ~ जीवाणु बस्न पाउँदैनन्।
Which habit spreads germs? ~ जीवाणु फैलाउने बानी कुन हो? | Sharing a towel ~ एउटै तौलिया चलाउनु, Sneezing on others ~ अरूतिर हाच्छ्युँ गर्नु, Eating with dirty hands ~ फोहोर हातले खानु | Germs move from one to another. ~ जीवाणु एकबाट अर्कोमा सर्छन्।`,f:`
How long should you wash your hands with soap? ~ साबुनले हात कति समय धुने? |soap| 20 seconds ~ 20 सेकेन्ड | 2 seconds ~ 2 सेकेन्ड | 1 hour ~ 1 घण्टा
How often should you change your underwear? ~ भित्री लुगा कति समयमा फेर्ने? || Every day ~ हरेक दिन | Every month ~ हरेक महिना | Every year ~ हरेक वर्ष
Growing changes come... ~ शरीरमा बढ्दो उमेरका परिवर्तन कहिले आउँछन्? || At different ages for each child ~ सबैलाई फरक उमेरमा | On the same day for all ~ सबैलाई एकै दिन | Never ~ कहिल्यै आउँदैनन्
You worry about a change in your body. Ask... ~ शरीरमा आएको परिवर्तनबारे चिन्ता लाग्यो। कसलाई सोध्ने? || A parent, nurse or teacher ~ अभिभावक, नर्स वा शिक्षक | A stranger online ~ इन्टरनेटको अपरिचित | No one ~ कसैलाई होइन
Whose comb should you use? ~ कसको काइँयो चलाउने? || My own ~ आफ्नै | Anyone’s ~ जोसुकैको | A stranger’s ~ अपरिचितको
When must you wash your hands? ~ हात कहिले धुनै पर्छ? |toilet| After the toilet ~ चर्पी गएपछि | After sleeping only ~ सुतेपछि मात्र | Once a week ~ हप्तामा एक पटक
What stops sweat from smelling? ~ पसिनाको गन्ध हटाउन के गर्ने? |shower| Washing and clean clothes ~ नुहाउने, सफा लुगा लगाउने | More perfume only ~ अत्तर मात्र थप्ने | Wearing it again ~ उही लुगा लगाउने`}),
wk('Teeth, eyes and ears ~ दाँत, आँखा र कान','Brush twice, rest your eyes, keep sticks out of ears. ~ दुई पटक माझ, आँखालाई आराम, कानमा सिन्का नहाल।','toothbrush',{f:`
How many teeth does an adult have in full? ~ वयस्कका पूरा दाँत कति हुन्छन्? |tooth| 32 | 20 | 52
How many milk teeth does a child have? ~ बच्चाका दुधे दाँत कति हुन्छन्? |tooth| 20 | 32 | 10
Which teeth cut food? ~ खाना काट्ने दाँत कुन हुन्? |tooth| Front teeth ~ अगाडिका दाँत | Back teeth ~ बङ्गारा | Gums ~ गिजा
Which teeth grind food? ~ खाना पिस्ने दाँत कुन हुन्? |tooth| Molars ~ बङ्गारा | Front teeth ~ अगाडिका दाँत | Canines only ~ कुकुर दाँत मात्र
What makes holes in teeth? ~ दाँतमा प्वाल केले पार्छ? |candy| Sugar and germs ~ गुलियो र जीवाणु | Milk and rest ~ दुध र आराम | Brushing ~ माझ्नु
How far should a book be from your eyes? ~ किताब आँखाबाट कति टाढा राख्ने? |open-book| About 30 cm ~ करिब 30 सेमी | 3 cm ~ 3 सेमी | 3 m ~ 3 मिटर
Dust goes into your eye. You... ~ आँखामा धुलो पर्‍यो। के गर्ने? |eye| Wash with clean water ~ सफा पानीले धुने | Rub hard ~ जोडले मिच्ने | Use a pin ~ पिन चलाउने
Why should you not put a matchstick in your ear? ~ कानमा सलाईको काँटी किन नहाल्ने? |ear| It can tear the eardrum ~ कानको जाली फुट्न सक्छ | It tickles ~ काउकुती लाग्छ | It is short ~ छोटो हुन्छ
Very loud music can... ~ धेरै चर्को सङ्गीतले के गर्छ? |headphone| Harm hearing ~ सुन्ने शक्ति बिगार्छ | Clean ears ~ कान सफा गर्छ | Grow hair ~ कपाल बढाउँछ
Which vitamin is good for the eyes? ~ आँखाका लागि राम्रो भिटामिन कुन हो? |carrot| A | D | K
You cannot see the board well. You... ~ पाटी राम्ररी देखिँदैन। के गर्ने? |glasses| Tell and get an eye test ~ भन्ने र आँखा जँचाउने | Hide it ~ लुकाउने | Sit at the back ~ पछाडि बस्ने
When should you change your toothbrush? ~ टुथब्रस कति समयमा फेर्ने? |toothbrush| Every 3 months ~ हरेक 3 महिनामा | Every 5 years ~ हरेक 5 वर्षमा | Never ~ कहिल्यै होइन`}),
wk('Waste and clean places ~ फोहोर व्यवस्थापन','Reduce, reuse, recycle. ~ घटाऊ, फेरि चलाऊ, पुनः बनाऊ।','recycling-symbol',{s:`
Which waste rots into compost? ~ कुहिएर मल बन्ने फोहोर कुन हो? | Vegetable peel ~ तरकारीको बोक्रा, Dry leaves ~ सुकेका पात, Leftover rice ~ बचेको भात | Germs turn it into soil. ~ जीवाणुले यसलाई मल बनाउँछन्।
Which waste does not rot? ~ नकुहिने फोहोर कुन हो? | Plastic bag ~ प्लास्टिकको झोला, Glass bottle ~ काँचको बोतल, Metal can ~ टिनको डिब्बा | It stays for many years. ~ यो धेरै वर्ष रहन्छ।
Which waste is dangerous? ~ जोखिमपूर्ण फोहोर कुन हो? | Used needle ~ चलाएको सुई, Old battery ~ पुरानो ब्याट्री, Broken bulb ~ फुटेको चिम | It needs a separate place. ~ यसलाई छुट्टै राख्नुपर्छ।`,f:`
Using a jam jar as a pencil holder is... ~ जामको सिसीलाई कलमदानी बनाउनु के हो? |jar| Reusing ~ पुनः प्रयोग | Burning ~ जलाउनु | Wasting ~ खेर फाल्नु
Carrying a cloth bag means you... ~ कपडाको झोला बोक्दा के हुन्छ? |shopping-bags| Reduce plastic ~ प्लास्टिक घट्छ | Add plastic ~ प्लास्टिक बढ्छ | Burn plastic ~ प्लास्टिक जल्छ
Why should we not burn plastic? ~ प्लास्टिक किन जलाउनु हुँदैन? |fire| Its smoke is poisonous ~ धुवाँ विषालु हुन्छ | It is too cold ~ चिसो हुन्छ | It smells sweet ~ बास्ना आउँछ`}),
wk('A healthy home and air ~ स्वस्थ घर र हावा','Open windows, clean toilet, no still water. ~ झ्याल खोल, चर्पी सफा राख, पानी नजमाऊ।','house',{f:`
Why do we open windows? ~ झ्याल किन खोल्ने? |window| To let fresh air in ~ ताजा हावा आउन | To let dust in ~ धुलो पस्न | To let thieves in ~ चोर पस्न
Where do mosquitoes lay eggs? ~ लामखुट्टेले अन्डा कहाँ पार्छ? |mosquito| Still water ~ जमेको पानीमा | Fast rivers ~ बेगले बग्ने नदीमा | Hot stoves ~ तातो चुलोमा
How do we stop flies on food? ~ खानामा झिँगा बस्न कसरी नदिने? |fly| Cover the food ~ खाना ढाकेर | Leave it open ~ खुला राखेर | Add sugar ~ चिनी थपेर
What cleans smoke out of a kitchen? ~ भान्छाको धुवाँ कसरी निस्कन्छ? || Chimney or window ~ चिम्नी वा झ्यालबाट | Closed doors ~ बन्द ढोकाबाट | Curtains ~ पर्दाबाट
How far should a toilet be from a well? ~ चर्पी र इनार कस्तो दूरीमा हुनुपर्छ? |toilet| Far apart ~ टाढा | Side by side ~ जोडिएको | In the same hole ~ एउटै खाल्डोमा
A place where everyone uses a toilet is called... ~ सबैले चर्पी प्रयोग गर्ने ठाउँलाई के भनिन्छ? |toilet| Open defecation free ~ खुला दिसामुक्त क्षेत्र | Park ~ पार्क | Bus stop ~ बस बिसौनी
Dirty air mostly harms the... ~ फोहोर हावाले सबैभन्दा बढी कसलाई हानि गर्छ? |lungs| Lungs ~ फोक्सो | Nails ~ नङ | Hair ~ कपाल
What do you wear on a very dusty road? ~ धेरै धुलो भएको बाटोमा के लगाउने? || A mask ~ मास्क | Slippers ~ चप्पल | A necklace ~ माला
Too much noise makes us... ~ धेरै हल्लाले के हुन्छ? || Tired and cross ~ थकाइ र झर्को लाग्छ | Taller ~ अग्लो भइन्छ | Rested ~ आराम मिल्छ
How should bedding be kept fresh? ~ ओछ्यान कसरी ताजा राख्ने? |bed| Wash it and sun it ~ धुने र घाममा सुकाउने | Never touch it ~ कहिल्यै नछुने | Keep it wet ~ भिजेको राख्ने
Who should keep the school toilet clean? ~ विद्यालयको चर्पी कसले सफा राख्ने? |school| Everyone who uses it ~ प्रयोग गर्ने सबैले | Only girls ~ छात्राले मात्र | No one ~ कसैले पनि होइन
What should a water tank have? ~ पानी ट्याङ्कीमा के हुनुपर्छ? || A lid and regular cleaning ~ ढकनी र नियमित सफाइ | Fish bones ~ माछाका काँडा | Paint inside ~ भित्र रङ`}),
wk('Food groups and balance ~ सन्तुलित भोजन','Energy, building, protecting. ~ शक्ति दिने, शरीर बनाउने, रोगबाट जोगाउने।','bento-box',{s:`
Which food gives energy? ~ शक्ति दिने खाना कुन हो? | Rice ~ भात, Potato ~ आलु, Bread ~ रोटी, Ghee ~ घिउ | It has carbohydrate or fat. ~ यसमा कार्बोहाइड्रेट वा चिल्लो हुन्छ।
Which food builds the body? ~ शरीर बनाउने खाना कुन हो? | Lentils ~ दाल, Egg ~ अन्डा, Fish ~ माछा, Soybean ~ भटमास | It has protein. ~ यसमा प्रोटिन हुन्छ।
Which food protects from illness? ~ रोगबाट जोगाउने खाना कुन हो? | Spinach ~ पालुङ्गो, Orange ~ सुन्तला, Carrot ~ गाजर, Guava ~ अम्बा | It has vitamins and minerals. ~ यसमा भिटामिन र खनिज हुन्छ।`}),
wk('Vitamins, minerals and lack of food ~ पोषणको कमी','Each missing food brings its own illness. ~ जुन तत्त्व कम हुन्छ, त्यसैको रोग लाग्छ।','tangerine',{m:[()=>{const M=[['vitamin A','भिटामिन ए',['Night blindness','रतन्धो']],['iodine','आयोडिन',['Goitre','गलगाँड']],['iron','फलाम तत्त्व',['Anaemia','रक्तअल्पता']],['vitamin C','भिटामिन सी',['Bleeding gums','गिजाबाट रगत आउने']],['vitamin D','भिटामिन डी',['Soft, bent bones','हाड नरम र बाङ्गो हुने']]],[a,x,y]=shuf(M);return R(0,1)?q([`What can happen without enough ${a[0]}?`,`${a[1]} कम हुँदा के हुन्छ?`],a[2],[x[2],y[2]],[[`Too little ${a[0]}: ${a[2][0].toLowerCase()}.`,`${a[1]} कम: ${a[2][1]}।`]]):q([`Which lack causes this: ${a[2][0].toLowerCase()}?`,`यो समस्या के कम हुँदा हुन्छ: ${a[2][1]}?`],[a[0][0].toUpperCase()+a[0].slice(1),a[1]],[x,y].map(z=>[z[0][0].toUpperCase()+z[0].slice(1),z[1]]),[[`Too little ${a[0]}: ${a[2][0].toLowerCase()}.`,`${a[1]} कम: ${a[2][1]}।`]])}],f:`
Which salt should we buy? ~ कुन नुन किन्ने? |salt| Salt with iodine ~ आयोडिनयुक्त नुन | Any stone ~ जुनसुकै ढुङ्गा | Salt without a label ~ नामपत्र नभएको नुन
Which food gives a lot of iron? ~ फलाम तत्त्व धेरै पाइने खाना कुन हो? |leafy-green| Green leaves ~ हरियो सागपात | Sweets ~ मिठाई | Cola ~ कोला
Which vitamin does morning sun help us make? ~ बिहानको घामले कुन भिटामिन बनाउन मद्दत गर्छ? |sun| D | C | A
Which food gives calcium for bones? ~ हाडका लागि क्याल्सियम केमा पाइन्छ? |glass-of-milk| Milk ~ दुध | Sugar ~ चिनी | Tea ~ चिया
What happens when a child gets too little food for long? ~ बालबालिकाले लामो समय थोरै खाना पाए के हुन्छ? || Malnutrition ~ कुपोषण | Fast growth ~ छिटो वृद्धि | Strong bones ~ बलियो हाड`}),
wk('Safe food and clever choices ~ सुरक्षित खाना','Wash, cook well, cover, check the date. ~ धोऊ, राम्ररी पकाऊ, ढाक, मिति हेर।','pot-of-food',{s:`
Which one is a healthy snack? ~ स्वस्थ खाजा कुन हो? | Roasted maize ~ भुटेको मकै, Fruit ~ फलफूल, Boiled egg ~ उसिनेको अन्डा, Beaten rice and yoghurt ~ दही चिउरा | It gives good food for the body. ~ यसले शरीरलाई पोषण दिन्छ।
Which one is junk food? ~ पत्रु खाना कुन हो? | Packet noodles ~ प्याकेटको चाउचाउ, Cola ~ कोला, Potato crisps ~ आलुको चिप्स | It has much salt, sugar or fat. ~ यसमा नुन, चिनी वा चिल्लो धेरै हुन्छ।`,f:`
What must we do before eating raw vegetables? ~ काँचो तरकारी खानुअघि के गर्ने? |cucumber| Wash them ~ धुने | Freeze them ~ जमाउने | Paint them ~ रङ लगाउने
Raw meat and salad should be cut... ~ काँचो मासु र सलाद कसरी काट्ने? |kitchen-knife| On separate boards ~ छुट्टाछुट्टै अचानोमा | On the same dirty board ~ एउटै फोहोर अचानोमा | On the floor ~ भुइँमा
A tin of food is swollen. You... ~ खानाको टिन फुलेको छ। के गर्ने? |canned-food| Do not eat it ~ नखाने | Eat it fast ~ छिटो खाने | Give it to a friend ~ साथीलाई दिने
Which rice is safe to eat? ~ खान सुरक्षित भात कुन हो? |cooked-rice| Fresh and covered ~ ताजा र ढाकेको | Left open for two days ~ दुई दिन खुला राखेको | With green mould ~ ढुसी परेको
How many glasses of water are good for a child in a day? ~ बालबालिकाले दिनमा करिब कति गिलास पानी पिउने? |droplet| 6 to 8 ~ 6 देखि 8 | 0 | 40`}),
wk('Diseases that spread ~ सर्ने र नसर्ने रोग','Break the path of the germ. ~ जीवाणु सर्ने बाटो रोक।','microbe',{s:`
Which illness spreads from person to person? ~ एकबाट अर्कोमा सर्ने रोग कुन हो? | Common cold ~ रुघाखोकी, Measles ~ दादुरा, Tuberculosis ~ क्षयरोग | Germs cause it. ~ यो जीवाणु वा भाइरसले लाग्छ।
Which illness does not spread? ~ नसर्ने रोग कुन हो? | Diabetes ~ मधुमेह, Asthma ~ दम, High blood pressure ~ उच्च रक्तचाप | You cannot catch it by touching. ~ यो छोएर सर्दैन।
Which illness comes from dirty water? ~ दूषित पानीबाट लाग्ने रोग कुन हो? | Typhoid ~ टाइफाइड, Cholera ~ हैजा, Diarrhoea ~ झाडापखाला | Boiled water prevents it. ~ उमालेको पानीले जोगाउँछ।`,f:`
Which insect spreads dengue? ~ डेङ्गु कुन कीराले सार्छ? |mosquito| Mosquito ~ लामखुट्टे | Bee ~ मौरी | Ant ~ कमिला
What do vaccines do? ~ खोपले के गर्छ? |syringe| Teach the body to fight germs ~ शरीरलाई रोगसँग लड्न सिकाउँछ | Make you sleepy ~ निद्रा लगाउँछ | Fill you up ~ पेट भर्छ
A child has diarrhoea. What do they need most? ~ झाडापखाला लागेको बच्चालाई सबैभन्दा बढी के चाहिन्छ? |droplet| Oral rehydration drink ~ जीवनजल | Cold cola ~ चिसो कोला | No water ~ पानी नदिने
How much clean water goes in one ORS packet? ~ एक पोका जीवनजल कति पानीमा घोल्ने? |droplet| 1 litre ~ 1 लिटर | 1 spoon ~ 1 चम्चा | 10 litres ~ 10 लिटर`}),
wk('Feelings and a healthy mind ~ भावना र मानसिक स्वास्थ्य','All feelings are all right. Talk about the big ones. ~ सबै भावना ठिक छन्। ठुला भावनाबारे कुरा गर।','slightly-smiling-face',{f:`
A friend forgot your birthday. How might you feel? ~ साथीले जन्मदिन बिर्सियो। कस्तो लाग्न सक्छ? |crying-face| Sad ~ दुःखी | Sleepy ~ निन्द्रालु | Hungry ~ भोको
Your face is hot and your fists are tight. You feel... ~ अनुहार तातो र मुठी कसिएको छ। कस्तो लाग्दै छ? |angry-face| Angry ~ रिस | Calm ~ शान्त | Sleepy ~ निन्द्रा
Your heart beats fast in the dark. You feel... ~ अँध्यारोमा मुटु छिटो धड्कियो। कस्तो लाग्दै छ? |fearful-face| Afraid ~ डर | Proud ~ गर्व | Bored ~ दिक्क
You finished a hard task by yourself. You feel... ~ गाह्रो काम आफैँ सक्यौ। कस्तो लाग्छ? |smiling-face-with-smiling-eyes| Proud ~ गर्व | Afraid ~ डर | Angry ~ रिस
Is it all right to cry when you are sad? ~ दुःख लाग्दा रुनु ठिक हो? |crying-face| Yes, for everyone ~ हो, सबैका लागि | No ~ होइन | Only for babies ~ बच्चालाई मात्र
A sad feeling stays for many weeks. You... ~ धेरै हप्तासम्म दुःख लागिरह्यो। के गर्ने? || Tell someone who can help ~ मद्दत गर्नेलाई भन्ने | Hide it ~ लुकाउने | Stop eating ~ खान छोड्ने
Which one calms an angry mind? ~ रिसाएको मन कसले शान्त पार्छ? || Counting slowly to ten ~ बिस्तारै दससम्म गन्नु | Shouting ~ कराउनु | Hitting a wall ~ भित्ता हान्नु
What is good before sleep? ~ सुत्नुअघि के गर्नु राम्रो? |bed| Quiet reading ~ शान्त भई पढ्नु | Long phone games ~ लामो फोन खेल | Loud music ~ चर्को सङ्गीत
You feel nervous before a test. What helps? ~ परीक्षाअघि डर लाग्यो। केले मद्दत गर्छ? || Slow, deep breaths ~ लामो सास फेर्नु | Not sleeping ~ नसुत्नु | Tearing the book ~ किताब च्यात्नु
A friend sits alone and looks sad. You... ~ साथी एक्लै दुःखी बसेको छ। के गर्ने? || Sit with them and listen ~ सँगै बसेर सुन्ने | Laugh ~ हाँस्ने | Walk away ~ हिँड्ने
How much sleep does a 10-year-old need? ~ 10 वर्षको बालबालिकालाई कति निद्रा चाहिन्छ? |bed| 9 to 12 hours ~ 9 देखि 12 घण्टा | 3 hours ~ 3 घण्टा | 20 hours ~ 20 घण्टा
Someone bullies you every day. You... ~ कसैले दिनदिनै हेप्छ। के गर्ने? || Tell a trusted adult ~ विश्वासिलो ठुलालाई भन्ने | Keep it secret ~ लुकाउने | Bully a smaller child ~ सानालाई हेप्ने`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('First aid ~ प्राथमिक उपचार','Stay safe, stay calm, get help. ~ सुरक्षित होऊ, शान्त होऊ, मद्दत बोलाऊ।','adhesive-bandage',{f:`
What is first aid? ~ प्राथमिक उपचार के हो? |adhesive-bandage| Help given before a doctor comes ~ डाक्टर आउनुअघिको मद्दत | An operation ~ शल्यक्रिया | A prize ~ पुरस्कार
A finger is bleeding. First... ~ औँलाबाट रगत बग्यो। पहिले के गर्ने? |drop-of-blood| Press with clean cloth ~ सफा कपडाले थिच्ने | Put mud on it ~ माटो लगाउने | Shake it ~ हल्लाउने
A hand is burnt. First... ~ हात पोल्यो। पहिले के गर्ने? |fire| Cool running water ~ चिसो बग्ने पानीमा राख्ने | Toothpaste ~ टुथपेस्ट लगाउने | Pop the blister ~ फोका फुटाउने
How long should you cool a burn? ~ पोलेको ठाउँ पानीमा कति समय राख्ने? |droplet| About 20 minutes ~ करिब 20 मिनेट | 2 seconds ~ 2 सेकेन्ड | All day ~ दिनभरि
A nose is bleeding. You... ~ नाकबाट रगत आयो। के गर्ने? |nose| Lean forward, pinch the nose ~ अगाडि झुकेर नाक थिच्ने | Lie flat ~ उत्तानो सुत्ने | Look up ~ माथि हेर्ने
An ankle is twisted. You... ~ गोलीगाँठो मर्कियो। के गर्ने? |ice| Rest it and put on ice ~ आराम गर्ने, बरफले सेक्ने | Run on it ~ दौडने | Pull hard ~ जोडले तान्ने
An arm may be broken. You... ~ हात भाँचिएको जस्तो छ। के गर्ने? |bone| Keep it still, get help ~ नहल्लाई मद्दत बोलाउने | Straighten it ~ तानेर सोझ्याउने | Massage it ~ मालिस गर्ने
A snake bites someone. What is right? ~ सर्पले टोक्यो। सही काम के हो? |snake| Keep still, go to hospital fast ~ नहल्लाई छिटो अस्पताल लैजाने | Cut the bite ~ घाउ काट्ने | Suck the poison ~ विष चुस्ने
A dog bites someone. First... ~ कुकुरले टोक्यो। पहिले के गर्ने? |dog| Wash with soap for 15 minutes ~ साबुनपानीले 15 मिनेट धुने | Cover with chilli ~ खुर्सानी लगाउने | Do nothing ~ केही नगर्ने
After a dog bite, which vaccine is needed? ~ कुकुरले टोकेपछि कुन खोप चाहिन्छ? |syringe| Rabies ~ रेबिज | Polio ~ पोलियो | Measles ~ दादुरा
A friend faints. You... ~ साथी बेहोस भयो। के गर्ने? || Lay them down, call an adult ~ सुताउने, ठुलालाई बोलाउने | Pour food in the mouth ~ मुखमा खाना हाल्ने | Leave them ~ छोडेर जाने
Which one belongs in a first aid box? ~ प्राथमिक उपचार बाकसमा के हुनुपर्छ? || Bandage ~ पट्टी | Chocolate ~ चकलेट | Marbles ~ गुच्चा`}),
wk('Safe at home, school and water ~ घर, विद्यालय र पानीमा सुरक्षा','Spot the danger before it hurts. ~ चोट लाग्नुअघि जोखिम चिन।','warning',{s:`
Which one is a danger at home? ~ घरमा जोखिम कुन हो? | A hot pot at the edge ~ किनारमा राखेको तातो भाँडो, Medicine within reach ~ भेट्ने ठाउँको औषधी, A bare wire ~ नाङ्गो तार, A wet floor ~ भिजेको भुइँ | It can hurt someone. ~ यसले चोट लाग्न सक्छ।
Which one is a safe habit? ~ सुरक्षित बानी कुन हो? | Turning off the gas ~ ग्यास बन्द गर्नु, Holding the stair rail ~ भर्‍याङको बार समात्नु, Putting knives away ~ चक्कु ठाउँमा राख्नु | It stops accidents. ~ यसले दुर्घटना रोक्छ।`,f:`
You smell cooking gas. You... ~ ग्यास गन्हायो। के गर्ने? |warning| Open windows, no switches ~ झ्याल खोल्ने, स्विच नछुने | Light a match ~ सलाई कोर्ने | Turn on a fan ~ पङ्खा चलाउने
Your clothes catch fire. You... ~ लुगामा आगो लाग्यो। के गर्ने? |fire| Stop, drop and roll ~ रोकिने, भुइँमा लड्ने, गुड्ने | Run fast ~ छिटो दौडने | Wave your arms ~ हात हल्लाउने
Someone is in deep water and shouts. You... ~ कोही गहिरो पानीमा करायो। के गर्ने? |water-wave| Throw a rope and call for help ~ डोरी फाल्ने र मद्दत बोलाउने | Jump in alone ~ एक्लै हाम फाल्ने | Watch ~ हेरेर बस्ने
Where is it safe to swim? ~ कहाँ पौडनु सुरक्षित हुन्छ? |person-swimming| With an adult watching ~ ठुलाको रेखदेखमा | In a flooded river ~ बाढी आएको नदीमा | Alone at night ~ राति एक्लै
How should you hold scissors when you pass them? ~ कैँची दिँदा कसरी दिने? |scissors| Handle first ~ समात्ने भाग अगाडि | Point first ~ चुच्चो अगाडि | Throw them ~ फालेर`}),
wk('Drill and marching ~ कवाज','Listen to the whole command, then move. ~ आदेश पूरा सुन, अनि चल।','person-standing',{f:`
At “Attention”, how do you stand? ~ “सावधान” मा कसरी उभिने? |person-standing| Heels together, body still ~ कुर्कुच्चा जोडी नहल्ली | Feet apart ~ खुट्टा फट्याएर | Sitting ~ बसेर
At “Stand at ease”, where do your hands go? ~ “विश्राम” मा हात कहाँ राख्ने? |person-standing| Behind the back ~ पछाडि | On the head ~ टाउकोमा | In pockets ~ खल्तीमा
Which foot moves first at “Forward march”? ~ “अगाडि बढ” मा कुन खुट्टा पहिले चाल्ने? |person-walking| Left ~ बायाँ | Right ~ दायाँ | Both ~ दुवै
What do you do at “Halt”? ~ “थाम” भन्दा के गर्ने? |raised-hand| Stop together ~ सँगै रोकिने | Run ~ दौडने | Turn round ~ घुम्ने
“Right turn” is how much of a full circle? ~ “दाहिने फर्क” पूरा फन्कोको कति हो? || A quarter ~ एक चौथाइ | A half ~ आधा | All of it ~ पूरै
“About turn” is how much of a full circle? ~ “पछाडि फर्क” पूरा फन्कोको कति हो? || A half ~ आधा | A quarter ~ एक चौथाइ | All of it ~ पूरै
In marching, which arm swings with the left leg? ~ कवाजमा बायाँ खुट्टासँग कुन हात अघि जान्छ? |person-walking| Right arm ~ दायाँ हात | Left arm ~ बायाँ हात | None ~ कुनै होइन
When do you move in a drill? ~ कवाजमा कहिले चल्ने? || After the whole command ~ आदेश पूरा भएपछि | Before it ~ आदेशअघि | Any time ~ जुनसुकै बेला
`,m:[()=>{const D=[['north','उत्तर'],['east','पूर्व'],['south','दक्षिण'],['west','पश्चिम']],C=p=>[p[0][0].toUpperCase()+p[0].slice(1),p[1]],i=R(0,3),[c,k]=pick([[['Right turn','दाहिने फर्क'],1],[['Left turn','देब्रे फर्क'],3],[['About turn','पछाडि फर्क'],2]]),a=D[(i+k)%4];return q([`You face ${D[i][0]}. “${c[0]}!” Where do you face now?`,`तिमी ${D[i][1]}तिर फर्केका छौ। “${c[1]}!” अब कता फर्कियौ?`],C(a),shuf(D.filter(x=>x!==a)).slice(0,2).map(C),[['Right turn order: north, east, south, west.','दायाँ घुम्ने क्रम: उत्तर, पूर्व, दक्षिण, पश्चिम।']],'compass')}]}),
wk('Fitness and exercise ~ शारीरिक तन्दुरुस्ती','Warm up, exercise, cool down. ~ तताऊ, व्यायाम गर, सेलाऊ।','person-running',{s:`
Which exercise builds strength? ~ बल बढाउने व्यायाम कुन हो? | Push-ups ~ पुस अप, Pull-ups ~ पुल अप, Climbing a rope ~ डोरी चढ्नु | Muscles push or pull hard. ~ मांसपेशीले बल लगाउँछन्।
Which exercise builds staying power? ~ दम बढाउने व्यायाम कुन हो? | Long running ~ लामो दौड, Skipping for ten minutes ~ दस मिनेट डोरी खेल्नु, Swimming lengths ~ लामो समय पौडनु | The heart works for a long time. ~ मुटुले लामो समय काम गर्छ।
Which exercise makes you bend well? ~ लचकता बढाउने व्यायाम कुन हो? | Touching your toes ~ खुट्टाका औँला छुनु, Side stretch ~ छेउतिर तन्कनु, Bridge pose ~ सेतु आसन | It stretches muscles slowly. ~ यसले मांसपेशी बिस्तारै तन्काउँछ।`,f:`
Why warm up first? ~ सुरुमा शरीर किन तताउने? || To stop injuries ~ चोटबाट जोगिन | To get sleepy ~ निद्रा लाग्न | To save food ~ खाना जोगाउन
How long should children be active each day? ~ बालबालिका दिनमा कति समय सक्रिय हुनुपर्छ? |alarm-clock| 60 minutes ~ 60 मिनेट | 1 minute ~ 1 मिनेट | 0 minutes ~ 0 मिनेट
After hard running you should... ~ बेस्सरी दौडेपछि के गर्ने? || Walk slowly to cool down ~ बिस्तारै हिँडेर सेलाउने | Sit down at once ~ तुरुन्तै बस्ने | Eat a big meal ~ धेरै खाने`}),
wk('Running races and relay ~ दौड र रिले','Lean at the finish. Pass the baton in the zone. ~ अन्त्यमा झुक। बेटन क्षेत्रभित्रै देऊ।','chequered-flag',{m:[()=>{const d=pick([100,200,400]),k=4;return n([`Four runners each run ${d} m in a relay. How long is the race in metres?`,`रिलेमा चार जनाले ${d}/${d} मिटर दौडन्छन्। दौड कति मिटरको हो?`],d*k,[100,200],[`4 × ${d} = ${d*k}`])},()=>{const a=R(13,16),b=a+R(1,4);return q([`Asha runs in ${a} seconds and Bikash in ${b} seconds. Who wins?`,`आशा ${a} सेकेन्डमा र विकास ${b} सेकेन्डमा दौडे। को जित्यो?`],['Asha','आशा'],[['Bikash','विकास'],['A tie','बराबर']],[['Less time means faster.','कम समय भनेको छिटो हो।']],'stopwatch')}],f:`
Which start do sprinters use? ~ छोटो दौडमा कस्तो सुरुवात गरिन्छ? || Crouch start ~ झुकेर | Lying down ~ सुतेर | Sitting ~ बसेर
What are the three start words? ~ दौड सुरु गर्ने तीन आदेश के हुन्? || On your marks, set, go ~ तयार, सेट, गो | One, stop, go ~ एक, रोक, जाऊ | Hello, set, bye ~ नमस्ते, सेट, बाई
What do relay runners pass? ~ रिलेमा एकले अर्कोलाई के दिन्छन्? || Baton ~ बेटन | Shoe ~ जुत्ता | Ball ~ बल
What if the baton falls? ~ बेटन खसे के गर्ने? || The same runner picks it up ~ खसाल्नेले नै टिप्ने | Stop the race ~ दौड रोक्ने | Kick it ~ लात्तीले हान्ने
Which one is a long race? ~ लामो दुरीको दौड कुन हो? || Marathon ~ म्याराथन | 100 m | 50 m
How should you run in a lane race? ~ लेनको दौडमा कसरी दौडने? || Stay in your own lane ~ आफ्नै लेनमा | Cross over ~ अर्काको लेनमा | Run backwards ~ पछाडि फर्केर`}),
wk('Jumping and throwing ~ उफ्राइ र फ्याँकाइ','Run up, take off, land softly. ~ दौड, उफ्र, बिस्तारै ओर्ल।','person-cartwheeling',{s:`
Which one is a jumping event? ~ उफ्राइ खेल कुन हो? | Long jump ~ लामो उफ्राइ, High jump ~ अग्लो उफ्राइ, Triple jump ~ त्रिखुड्के उफ्राइ | You leave the ground. ~ यसमा जमिन छोडिन्छ।
Which one is a throwing event? ~ फ्याँक्ने खेल कुन हो? | Shot put ~ गोला प्रहार, Javelin ~ भाला प्रहार, Discus ~ चक्का प्रहार | You send something far. ~ यसमा वस्तु टाढा पुर्‍याइन्छ।`,m:[()=>{const s=shuf([210,235,260,285,310,330]).slice(0,3),a=Math.max(...s);return q([`Long jumps: ${s.join(', ')} cm. Which is the best?`,`लामो उफ्राइ: ${s.join(', ')} सेमी। सबैभन्दा राम्रो कुन?`],[a+' cm',a+' सेमी'],s.filter(x=>x!==a).map(x=>[x+' cm',x+' सेमी']),[['The longest jump wins.','सबैभन्दा लामो उफ्राइले जित्छ।']])}],f:`
Where is a long jump measured from? ~ लामो उफ्राइको नाप कहाँबाट लिइन्छ? || The take-off line ~ उफ्रने रेखाबाट | The gate ~ ढोकाबाट | Your shoe size ~ जुत्ताको नापबाट
Which foot takes off in a long jump? ~ लामो उफ्राइमा कसरी उफ्रने? || One foot ~ एक खुट्टाले | Both hands ~ दुवै हातले | Knees ~ घुँडाले
Before someone throws, others should... ~ कसैले फ्याँक्नुअघि अरूले के गर्ने? |warning| Stand well back ~ टाढै बस्ने | Run across ~ बिचबाट दौडने | Catch it ~ समात्ने`}),
wk('Gymnastics ~ जिम्नास्टिक','Always use a mat and a helper. ~ सधैँ म्याट र सहयोगी राख।','person-cartwheeling',{f:`
In a forward roll, what goes to your chest? ~ अगाडि गुड्दा छातीमा के टाँस्ने? || Chin ~ चिउँडो | Foot ~ खुट्टा | Elbow ~ कुहिनो
Which part should not hit the mat hard in a roll? ~ गुड्दा म्याटमा कुन भाग जोडले ठोकिनु हुँदैन? || Head and neck ~ टाउको र घाँटी | Back ~ ढाड | Feet ~ खुट्टा
What do you need under you? ~ तल के हुनुपर्छ? || A soft mat ~ नरम म्याट | Bare stones ~ ढुङ्गा | Glass ~ काँच
Turning sideways on hands and feet is a... ~ हात र खुट्टाले छेउतिर पाङ्ग्रा जस्तै घुम्नु के हो? |person-cartwheeling| Cartwheel ~ कार्टह्विल | Sit-up ~ सिट अप | March ~ कवाज
Standing upside down on your hands is a... ~ हातले टेकेर उल्टो उभिनु के हो? || Handstand ~ ह्यान्डस्ट्यान्ड | Long jump ~ लामो उफ्राइ | Relay ~ रिले
What helps you balance on one leg? ~ एक खुट्टामा सन्तुलन राख्न के गर्ने? || Look at one still point ~ एउटै स्थिर बिन्दु हेर्ने | Close your eyes ~ आँखा चिम्लने | Shake ~ हल्लने
In a human pyramid, who stays at the bottom? ~ मानव पिरामिडमा तल को बस्ने? || The strongest ~ बलिया साथी | The smallest ~ सबैभन्दा सानो | No one ~ कोही होइन
What should a helper do? ~ सहयोगीले के गर्ने? || Support your back ~ ढाड थाम्ने | Push you ~ धकेल्ने | Look away ~ अर्कोतिर हेर्ने
What should you take off before gymnastics? ~ जिम्नास्टिकअघि के खोल्ने? |ring| Rings and necklaces ~ औँठी र माला | T-shirt ~ टिसर्ट | Smile ~ मुस्कान
How should you land from a jump? ~ उफ्रेर ओर्लँदा कसरी टेक्ने? || With bent knees ~ घुँडा खुम्चाएर | With stiff legs ~ खुट्टा कडा पारेर | On one ear ~ कानले
Which strength is used most in a handstand? ~ ह्यान्डस्ट्यान्डमा सबैभन्दा बढी के चाहिन्छ? || Arms and shoulders ~ हात र काँधको बल | Toes ~ औँलाको बल | Ears ~ कानको बल
Your friend feels dizzy. You should... ~ साथीलाई रिङ्गटा लाग्यो। के गर्ने? || Stop and rest ~ रोकेर आराम गराउने | Do more rolls ~ अझ गुड्ने | Spin them ~ घुमाउने`}),
wk('Football and volleyball ~ फुटबल र भलिबल','Volleyball is Nepal’s national sport. ~ भलिबल नेपालको राष्ट्रिय खेल हो।','volleyball',{s:`
Which one belongs to football? ~ फुटबलसँग सम्बन्धित कुन हो? | Dribbling with feet ~ खुट्टाले बल गुडाउनु, Goalkeeper ~ गोलकिपर, Throw-in ~ थ्रो इन | It is played mostly with the feet. ~ यो प्रायः खुट्टाले खेलिन्छ।
Which one belongs to volleyball? ~ भलिबलसँग सम्बन्धित कुन हो? | Serve over a net ~ जालमाथिबाट सर्भिस, Smash ~ स्म्यास, Three touches a side ~ एक पक्षले तीन पटक छुने | It is played with hands over a net. ~ यो जालमाथि हातले खेलिन्छ।`,f:`
How many players of one team are on a football field? ~ फुटबलमा एक टोलीका कति खेलाडी मैदानमा हुन्छन्? |soccer-ball| 11 | 6 | 7
How many players of one team are on a volleyball court? ~ भलिबलमा एक टोलीका कति खेलाडी कोर्टमा हुन्छन्? |volleyball| 6 | 11 | 5
Who may touch the ball with hands in football? ~ फुटबलमा हातले बल छुन को पाउँछ? |goal-net| Goalkeeper ~ गोलकिपर | Every player ~ सबै खेलाडी | The crowd ~ दर्शक
What does a red card mean? ~ रातो कार्डको अर्थ के हो? || Leave the game ~ खेलबाट बाहिर जाऊ | Well done ~ स्याबास | Half time ~ मध्यान्तर
What does a yellow card mean? ~ पहेँलो कार्डको अर्थ के हो? || A warning ~ चेतावनी | A goal ~ गोल | A prize ~ पुरस्कार
What is Nepal’s national sport? ~ नेपालको राष्ट्रिय खेल कुन हो? |flag-nepal| Volleyball ~ भलिबल | Football ~ फुटबल | Cricket ~ क्रिकेट`}),
wk('Kabaddi, kho-kho and local games ~ कबड्डी, खोखो र स्थानीय खेल','Play fair and keep old games alive. ~ इमानदारीले खेल, पुराना खेल जोगाऊ।','trophy',{f:`
What must a raider keep saying in kabaddi? ~ कबड्डीमा रेडरले के भनिरहनुपर्छ? || Kabaddi, kabaddi ~ कबड्डी, कबड्डी | One, two, three ~ एक, दुई, तीन | Kho ~ खो
How many players per side play on the mat in kabaddi? ~ कबड्डीमा एक पक्षका कति खेलाडी मैदानमा हुन्छन्? || 7 | 11 | 4
In kho-kho, how do chasers sit? ~ खोखोमा खेदाउने टोली कसरी बस्छ? || In a row, facing opposite ways ~ लाइनमा, आलोपालो विपरीत दिशा | In a circle asleep ~ गोलो घेरामा सुतेर | On chairs ~ मेचमा
In kho-kho, what do you shout as you touch a teammate? ~ खोखोमा साथीलाई छोएर के भन्ने? || Kho ~ खो | Goal ~ गोल | Out ~ आउट
Which local game uses small stones thrown up and caught? ~ ससाना ढुङ्गा उचालेर समात्ने खेल कुन हो? |rock| Gatta ~ गट्टा | Football ~ फुटबल | Chess ~ बुद्धिचाल
Which game is played with a small stick struck by a long one? ~ लामो लट्ठीले सानो लट्ठी हान्ने खेल कुन हो? || Dandi biyo ~ डन्डीबियो | Volleyball ~ भलिबल | Ludo ~ लुडो
In Bagh Chal, how many tigers are there? ~ बाघचालमा कति बाघ हुन्छन्? |tiger| 4 | 20 | 8
In Bagh Chal, how many goats are there? ~ बाघचालमा कति बाख्रा हुन्छन्? |goat| 20 | 4 | 16
Which festival is known for swings and kites? ~ पिङ र चङ्गाका लागि कुन चाड चिनिन्छ? |kite| Dashain ~ दसैँ | Teej ~ तीज | Losar ~ ल्होसार
The referee says you are out, but you disagree. You... ~ रेफ्रीले आउट भने, तिमी सहमत छैनौ। के गर्ने? || Accept it politely ~ नम्र भएर मान्ने | Shout ~ कराउने | Hit the referee ~ रेफ्रीलाई हान्ने
How do you choose teams fairly? ~ टोली कसरी निष्पक्ष बाँड्ने? || Draw lots ~ गोला हालेर | Pick only friends ~ साथी मात्र छानेर | Leave some out ~ केहीलाई छोडेर
What do good winners do? ~ असल विजेताले के गर्छन्? |handshake| Thank the other team ~ अर्को टोलीलाई धन्यवाद दिन्छन् | Tease them ~ जिस्क्याउँछन् | Leave quietly angry ~ रिसाएर जान्छन्`}),
wk('Yoga and calm breathing ~ योग र प्राणायाम','Move slowly. Never force a pose. ~ बिस्तारै गर। आसन जबरजस्ती नगर।','person-in-lotus-position',{f:`
In which pose do you stand on one leg like a tree? ~ रूख जस्तै एक खुट्टामा उभिने आसन कुन हो? |deciduous-tree| Vrikshasana ~ वृक्षासन | Bhujangasana ~ भुजङ्गासन | Shavasana ~ शवासन
In which pose do you lift your chest like a snake? ~ सर्प जस्तै छाती उठाउने आसन कुन हो? |snake| Bhujangasana ~ भुजङ्गासन | Tadasana ~ ताडासन | Padmasana ~ पद्मासन
In which pose do you lie still and rest? ~ उत्तानो परेर आराम गर्ने आसन कुन हो? || Shavasana ~ शवासन | Vrikshasana ~ वृक्षासन | Tadasana ~ ताडासन
In which pose do you sit with legs crossed like a lotus? ~ कमल जस्तै पलेँटी कसेर बस्ने आसन कुन हो? |lotus| Padmasana ~ पद्मासन | Shavasana ~ शवासन | Bhujangasana ~ भुजङ्गासन
In which pose do you stand tall and stretch up? ~ ताड जस्तै सिधा तन्किने आसन कुन हो? |palm-tree| Tadasana ~ ताडासन | Shavasana ~ शवासन | Padmasana ~ पद्मासन
When is the best time for yoga? ~ योग गर्ने उत्तम समय कुन हो? |sunrise| Morning, empty stomach ~ बिहान, खाली पेटमा | Just after a big meal ~ धेरै खाएपछि | While running ~ दौडँदै
How do you breathe in yoga? ~ योगमा सास कसरी फेर्ने? || Slowly through the nose ~ नाकबाट बिस्तारै | Fast through the mouth ~ मुखबाट छिटो | Not at all ~ नफेर्ने
What does breathing practice help? ~ प्राणायामले केलाई मद्दत गर्छ? |lungs| Lungs and calm mind ~ फोक्सो र शान्त मन | Teeth ~ दाँत | Hair ~ कपाल
A pose hurts. You... ~ आसन गर्दा दुख्यो। के गर्ने? || Stop gently ~ बिस्तारै रोक्ने | Push harder ~ अझ बल गर्ने | Cry and go on ~ रुँदै गर्ने
How many steps are there in one sun salutation? ~ एक सूर्य नमस्कारमा कति चरण हुन्छन्? |sun| 12 | 5 | 30
On which date is International Yoga Day? ~ अन्तर्राष्ट्रिय योग दिवस कहिले हो? |calendar| 21 June ~ 21 जुन | 1 January ~ 1 जनवरी | 25 December ~ 25 डिसेम्बर
What do you need for yoga? ~ योगका लागि के चाहिन्छ? || A clean flat place ~ सफा समथर ठाउँ | A big machine ~ ठुलो यन्त्र | Loud noise ~ चर्को आवाज`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Colour: mixing and mood ~ रङको मिश्रण र भाव','Add white for a tint, black for a shade. ~ सेतो थपे हलुका, कालो थपे गाढा।','artist-palette',{s:`
Which one is a warm colour? ~ न्यानो रङ कुन हो? | Red ~ रातो, Orange ~ सुन्तला रङ, Yellow ~ पहेँलो | Think of fire and sun. ~ आगो र घाम सम्झ।
Which one is a cool colour? ~ शीतल रङ कुन हो? | Blue ~ नीलो, Green ~ हरियो, Violet ~ बैजनी | Think of water and leaves. ~ पानी र पात सम्झ।`,f:`
Red and yellow make... ~ रातो र पहेँलो मिसाउँदा के बन्छ? |artist-palette| Orange ~ सुन्तला रङ | Green ~ हरियो | Violet ~ बैजनी
Blue and yellow make... ~ नीलो र पहेँलो मिसाउँदा के बन्छ? |artist-palette| Green ~ हरियो | Orange ~ सुन्तला रङ | Pink ~ गुलाबी
Red and blue make... ~ रातो र नीलो मिसाउँदा के बन्छ? |artist-palette| Violet ~ बैजनी | Green ~ हरियो | Orange ~ सुन्तला रङ
Red and white make... ~ रातो र सेतो मिसाउँदा के बन्छ? |artist-palette| Pink ~ गुलाबी | Black ~ कालो | Green ~ हरियो
Which colour is opposite red on the colour wheel? ~ रङ चक्रमा रातोको विपरीत रङ कुन हो? || Green ~ हरियो | Orange ~ सुन्तला रङ | Pink ~ गुलाबी
Which colour is opposite blue on the colour wheel? ~ रङ चक्रमा नीलोको विपरीत रङ कुन हो? || Orange ~ सुन्तला रङ | Green ~ हरियो | Violet ~ बैजनी
How do you make blue darker? ~ नीलोलाई गाढा कसरी बनाउने? || Add a little black ~ अलिकति कालो थपेर | Add white ~ सेतो थपेर | Add water ~ पानी थपेर`}),
wk('Drawing near and far ~ नजिक र टाढाको चित्र','Near things are big and low. Far things are small and high. ~ नजिकको ठुलो र तल, टाढाको सानो र माथि।','framed-picture',{f:`
Two same trees. Which one do you draw smaller? ~ उस्तै दुई रूखमा कुन सानो बनाउने? |evergreen-tree| The far one ~ टाढाको | The near one ~ नजिकको | Neither ~ कुनै पनि होइन
A straight road goes far away. Its sides seem to... ~ सिधा बाटो टाढा जाँदा दुवै छेउ कस्ता देखिन्छन्? |motorway| Meet ~ भेटिए जस्ता | Get wider ~ फराकिला | Turn red ~ राता
The line where sky meets land is the... ~ आकाश र जमिन भेटिने रेखा कुन हो? |sunrise| Horizon ~ क्षितिज | Margin ~ किनारा | Shadow ~ छाया
Light comes from the left. Where is the shadow? ~ उज्यालो बायाँबाट आउँछ। छाया कता पर्छ? |light-bulb| On the right ~ दायाँ | On the left ~ बायाँ | Above ~ माथि
How do you make a ball look round? ~ बललाई गोलो देखाउन के गर्ने? || Shade one side ~ एक छेउमा छाया दिने | Draw a square ~ वर्ग बनाउने | Leave it blank ~ खाली छोड्ने
Which pencil makes a soft dark line? ~ नरम गाढा रेखा कुन पेन्सिलले बन्छ? |pencil| 6B | 2H | 4H
Drawing objects on a table in front of you is... ~ टेबुलका वस्तु हेरेर बनाउने चित्र के हो? || Still life ~ वस्तुचित्र | Cartoon film ~ कार्टुन फिल्म | Map ~ नक्सा
A picture of hills, rivers and sky is a... ~ डाँडा, नदी र आकाशको चित्र के हो? |national-park| Landscape ~ दृश्यचित्र | Portrait ~ व्यक्तिचित्र | Pattern ~ बुट्टा
A picture of a person’s face is a... ~ मानिसको अनुहारको चित्र के हो? |framed-picture| Portrait ~ व्यक्तिचित्र | Landscape ~ दृश्यचित्र | Map ~ नक्सा
Where are the eyes on a face? ~ अनुहारमा आँखा कहाँ पर्छन्? |eyes| About half way down ~ झन्डै बिचमा | At the very top ~ सबैभन्दा माथि | At the chin ~ चिउँडोमा
Far hills are painted... ~ टाढाका डाँडा कस्तो रङले रङ्गाउने? |mountain| Pale and bluish ~ हलुका नीलो | Bright red ~ चम्किलो रातो | Jet black ~ गाढा कालो
First lines in a drawing should be... ~ चित्रको सुरुका रेखा कस्ता हुनुपर्छ? |pencil| Light ~ हलुका | Very dark ~ धेरै गाढा | Made with a pen ~ कलमले कोरेका`}),
wk('Patterns and folk art ~ बुट्टा र लोककला','A pattern repeats. Folk art tells stories. ~ बुट्टा दोहोरिन्छ। लोककलाले कथा भन्छ।','thread',{m:[()=>{const S=[['Red','रातो'],['Blue','नीलो'],['Green','हरियो'],['Yellow','पहेँलो']],[a,b,c]=shuf(S),t=pick([[a,b,b],[a,b,c],[a,a,b]]),k=R(5,7),s=Array.from({length:k},(_,i)=>t[i%3]),z=t[k%3];return q([`What comes next? ${s.map(x=>x[0].toLowerCase()).join(', ')}, ...`,`अब के आउँछ? ${s.map(x=>x[1]).join(', ')}, ...`],z,S.filter(x=>x!==z).slice(0,2),[[`The group ${t.map(x=>x[0].toLowerCase()).join(', ')} repeats.`,`${t.map(x=>x[1]).join(', ')} दोहोरिन्छ।`]],'thread')}],f:`
Women of Janakpur paint walls in which style? ~ जनकपुरका महिलाले भित्तामा कुन शैलीको चित्र बनाउँछन्? || Mithila ~ मिथिला | Thangka ~ थाङ्का | Cartoon ~ कार्टुन
A Buddhist scroll painting on cloth is a... ~ कपडामा बनाइने बौद्ध चित्र कुन हो? || Thangka ~ थाङ्का | Mandir ~ मन्दिर | Doko ~ डोको
Which round pattern is used in prayer art? ~ पूजाको कलामा बनाइने गोलो बुट्टा कुन हो? || Mandala ~ मण्डला | Ladder ~ भर्‍याङ | Arrow ~ वाण
What is rangoli made with? ~ रङ्गोली केले बनाइन्छ? || Coloured powder ~ रङ्गीन धुलो | Iron ~ फलाम | Ice ~ बरफ
What is Aipan? ~ ऐपन के हो? || Patterns made with rice paste ~ चामलको लेदोले बनाइने बुट्टा | A sport ~ खेल | A drum ~ बाजा
Which part of old Newar houses is richly carved? ~ पुराना नेवार घरको कुन भागमा बुट्टा कुँदिन्छ? |window| Wooden windows ~ काठका झ्याल | Water pipes ~ पानीका पाइप | Floor mats ~ गुन्द्री`}),
wk('Printing ~ छाप कला','Ink the block, press, lift. ~ रङ लगाऊ, थिच, उचाल।','leaf-fluttering-in-wind',{f:`
What can you print with from the kitchen? ~ भान्छाको कुन वस्तुले छाप्न सकिन्छ? |potato| A cut potato ~ काटेको आलु | Soup ~ झोल | Salt ~ नुन
In a leaf print, which side shows the veins best? ~ पातको छापमा नसा कुन पट्टिले राम्ररी देखिन्छ? |leaf-fluttering-in-wind| The back ~ पछाडिको भाग | The front ~ अगाडिको भाग | The stem ~ डाँठ
Too much paint on the block makes the print... ~ धेरै रङ लगाए छाप कस्तो आउँछ? |artist-palette| Smudged ~ लतपतिएको | Sharp ~ प्रस्ट | Invisible ~ नदेखिने
A word on a print block must be carved... ~ छाप्ने ठप्पामा अक्षर कसरी कुँदिन्छ? || Backwards ~ उल्टो | The normal way ~ सुल्टो | In the air ~ हावामा
A picture cut out so paint goes through holes is a... ~ प्वालबाट रङ लगाइने काटेको पाना के हो? |scissors| Stencil ~ स्टेन्सिल | Stamp book ~ टिकट पुस्तिका | Brush ~ ब्रस
Making a picture by pasting paper bits is... ~ कागजका टुक्रा टाँसेर चित्र बनाउनु के हो? || Collage ~ कोलाज | Carving ~ कुँदाइ | Weaving ~ बुनाइ
Rubbing a pencil on paper over a coin gives a... ~ सिक्कामाथि कागज राखी पेन्सिलले रगड्दा के आउँछ? |coin| Coin picture ~ सिक्काको आकृति | New coin ~ नयाँ सिक्का | Hole ~ प्वाल
Nepali handmade paper comes from which plant? ~ नेपाली कागज कुन बोटबाट बन्छ? |scroll| Lokta ~ लोक्ता | Rice ~ धान | Rose ~ गुलाब
What do you put on the table before printing? ~ छाप्नुअघि टेबुलमा के राख्ने? |newspaper| Old newspaper ~ पुरानो पत्रिका | Your homework ~ गृहकार्य | Food ~ खाना
How do you print the same pattern many times? ~ एउटै बुट्टा धेरै पटक कसरी छाप्ने? || Use the same block again ~ एउटै ठप्पा दोहोर्‍याएर | Draw a new one each time ~ हरेक पटक नयाँ कोरेर | Wash the paper ~ कागज धोएर
Which cloth craft uses wooden blocks? ~ काठको ठप्पा कुन काममा चलाइन्छ? || Cloth printing ~ कपडा छपाइ | Knitting ~ स्विटर बुनाइ | Pottery ~ माटाको काम
After printing, the paper should... ~ छापेपछि कागजलाई के गर्ने? || Dry flat ~ फिँजाएर सुकाउने | Be folded wet ~ भिजेकै पट्याउने | Go in water ~ पानीमा हाल्ने`}),
wk('Clay and craft ~ माटो र हस्तकला','Knead, shape, dry, fire. ~ मुछ, आकार देऊ, सुकाऊ, पोल।','amphora',{m:[()=>{const L=[['Knead the clay','माटो मुछ्ने'],['Shape it','आकार दिने'],['Dry it in shade','छहारीमा सुकाउने'],['Fire it','आगोमा पोल्ने'],['Paint it','रङ लगाउने']],i=R(0,3);return q([`Making a clay pot: what comes just after “${L[i][0].toLowerCase()}”?`,`माटाको भाँडो बनाउँदा “${L[i][1]}” पछि के आउँछ?`],L[i+1],shuf(L.filter((_,j)=>j!==i&&j!==i+1)).slice(0,2),[['Knead, shape, dry, fire, paint.','मुछ्ने, आकार दिने, सुकाउने, पोल्ने, रङ लगाउने।']],'amphora')}],f:`
Why do we knead clay? ~ माटो किन मुछिन्छ? || To push air bubbles out ~ हावाका फोका निकाल्न | To make it cold ~ चिसो पार्न | To add colour ~ रङ हाल्न
What joins two pieces of clay? ~ माटाका दुई टुक्रा केले जोडिन्छन्? || Wet clay paste ~ माटाको लेदो | Paper glue ~ कागजको गम | Thread ~ धागो
A pot made of long clay ropes is a... ~ माटाका लामा डोरी बेरेर बनाउने भाँडो कुन हो? || Coil pot ~ कुण्डली भाँडो | Steel pot ~ स्टिलको भाँडो | Glass ~ गिलास
Folding paper into shapes is called... ~ कागज पट्याएर आकार बनाउनु के हो? || Origami ~ ओरिगामी | Painting ~ चित्रकला | Printing ~ छपाइ
Which town has a famous potters’ square? ~ कुमालेका भाँडाका लागि प्रसिद्ध सहर कुन हो? || Bhaktapur ~ भक्तपुर | Namche ~ नाम्चे | Birgunj ~ वीरगन्ज
Which plant is used for making baskets? ~ डोको बुन्न केको चोया चलाइन्छ? |basket| Bamboo ~ बाँस | Rose ~ गुलाब | Mustard ~ तोरी
Where should new clay pots dry? ~ नयाँ माटाका भाँडा कहाँ सुकाउने? |amphora| Slowly in the shade ~ बिस्तारै छहारीमा | In the rain ~ पानीमा | In a fridge ~ फ्रिजमा
Which tool shapes round pots? ~ गोलो भाँडो बनाउन के चलाइन्छ? || Potter’s wheel ~ कुमालेको चक्र | Bicycle ~ साइकल | Fan ~ पङ्खा
What useful thing can you make from an old bottle? ~ पुरानो बोतलबाट के बनाउन सकिन्छ? |potted-plant| Plant pot ~ फूलको गमला | Rice ~ चामल | Milk ~ दुध`}),
wk('Notes and rhythm ~ स्वर र ताल','Sa Re Ga Ma Pa Dha Ni. ~ सा रे ग म प ध नि।','musical-notes',{m:[()=>{const S=[['Sa','सा'],['Re','रे'],['Ga','ग'],['Ma','म'],['Pa','प'],['Dha','ध'],['Ni','नि']],i=R(0,5),b=R(0,1),x=S[b?i+1:i],a=S[b?i:i+1];return q(b?[`Which note comes just before ${x[0]}?`,`“${x[1]}” भन्दा ठिक अघि कुन स्वर आउँछ?`]:[`Which note comes just after ${x[0]}?`,`“${x[1]}” पछि कुन स्वर आउँछ?`],a,shuf(S.filter(y=>y!==a&&y!==x)).slice(0,2),[['Sa Re Ga Ma Pa Dha Ni','सा रे ग म प ध नि']],'musical-notes')},()=>{const b=pick([4,6,8]),k=R(2,5);return n([`One round of a beat has ${b} counts. How many counts in ${k} rounds?`,`एक आवर्तनमा ${b} मात्रा छन्। ${k} आवर्तनमा कति मात्रा?`],b*k,[b,2],[`${b} × ${k} = ${b*k}`],'drum')}],f:`
How many main notes are there? ~ मुख्य स्वर कति हुन्छन्? |musical-note| 7 | 5 | 12
Khyali tala has how many counts? ~ ख्याली तालमा कति मात्रा हुन्छन्? |drum| 4 | 6 | 7
Jhyaure tala has how many counts? ~ झ्याउरे तालमा कति मात्रा हुन्छन्? |drum| 6 | 4 | 10
Going from low notes to high notes is... ~ तलको स्वरबाट माथिको स्वरमा जानु के हो? || Aaroha ~ आरोह | Avaroha ~ अवरोह | Tala ~ ताल
Coming from high notes to low notes is... ~ माथिको स्वरबाट तल आउनु के हो? || Avaroha ~ अवरोह | Aaroha ~ आरोह | Laya ~ लय
How fast or slow a song goes is its... ~ गीत कति छिटो वा ढिलो छ भन्ने के हो? || Speed, laya ~ लय | Colour ~ रङ | Dress ~ पोसाक`}),
wk('Folk songs and singing ~ लोकगीत र गायन','Stand tall, breathe deep, listen to others. ~ सिधा उभिऊ, गहिरो सास लेऊ, अरूलाई सुन।','microphone',{f:`
Which song is a singing contest of questions and answers? ~ सवालजबाफ गरेर गाइने गीत कुन हो? || Dohori ~ दोहोरी | National anthem ~ राष्ट्रिय गान | Lullaby ~ लोरी
Which songs are sung at rice planting? ~ धान रोप्दा गाइने गीत कुन हो? |sheaf-of-rice| Asare ~ असारे गीत | Deusi ~ देउसी | Malshree ~ मालश्री
Which songs are sung from house to house in Tihar? ~ तिहारमा घरघर गएर गाइने गीत कुन हो? |diya-lamp| Deusi Bhailo ~ देउसी भैलो | Asare ~ असारे | Dohori ~ दोहोरी
Which tune tells us Dashain is near? ~ दसैँ आएको कुन धुनले थाहा दिन्छ? |musical-notes| Malshree ~ मालश्री | Asare ~ असारे | Tamang Selo ~ तामाङ सेलो
Which song style belongs to Tamang people with damphu? ~ डम्फु बजाएर गाइने तामाङ गीत कुन हो? |drum| Tamang Selo ~ तामाङ सेलो | Dohori ~ दोहोरी | Malshree ~ मालश्री
Which song style tells stories of heroes in the west? ~ पश्चिम नेपालमा वीरको कथा गाइने गीत कुन हो? || Karkha and Deuda songs ~ कर्खा र देउडा | Pop ~ पप | Lullaby ~ लोरी
Who sings traditional songs with a sarangi? ~ सारङ्गी रेटेर परम्परागत गीत कसले गाउँछन्? |violin| Gandharva ~ गन्धर्व | Farmer ~ किसान | Potter ~ कुमाले
What should you do when the national anthem plays? ~ राष्ट्रिय गान बज्दा के गर्ने? |flag-nepal| Stand still with respect ~ सम्मानसाथ सिधा उभिने | Sit and eat ~ बसेर खाने | Run about ~ दौडने
Who wrote Nepal’s national anthem? ~ नेपालको राष्ट्रिय गान कसले लेखे? || Byakul Maila ~ व्याकुल माइला | Araniko ~ अरनिको | Bhanubhakta ~ भानुभक्त
Before singing, what helps the voice? ~ गाउनुअघि स्वरलाई केले मद्दत गर्छ? || Warm water and practice ~ मनतातो पानी र अभ्यास | Ice cream ~ आइसक्रिम | Shouting ~ कराउनु
In a group song you should... ~ समूहगीतमा के गर्नुपर्छ? || Keep the same beat ~ एउटै तालमा गाउने | Sing louder than all ~ सबैभन्दा चर्को गाउने | Stop often ~ बारम्बार रोक्ने
What is a refrain, or sthayi? ~ गीतको स्थायी के हो? || The part that repeats ~ दोहोरिने भाग | The first dancer ~ पहिलो नर्तक | A drum ~ बाजा`}),
wk('Kinds of instruments ~ बाजाका प्रकार','String, wind, skin and metal. ~ तार, हावा, छाला र धातु।','drum',{s:`
Which one is a string instrument? ~ तारे बाजा कुन हो? | Sarangi ~ सारङ्गी, Tungna ~ टुङ्ना, Guitar ~ गितार | Strings shake to make sound. ~ तार हल्लिएर आवाज आउँछ।
Which one is a wind instrument? ~ फुकेर बजाइने बाजा कुन हो? | Bansuri ~ बाँसुरी, Sanai ~ सनई, Narsingha ~ नरसिङ्गा | You blow into it. ~ यसमा हावा फुकिन्छ।
Which one is a skin instrument? ~ छालाको बाजा कुन हो? | Madal ~ मादल, Damphu ~ डम्फु, Dhimay ~ धिमे | You strike stretched skin. ~ तन्काएको छालामा हानिन्छ।
Which one is a metal instrument? ~ धातुको बाजा कुन हो? | Jhyali ~ झ्याली, Bell ~ घण्टी, Jhurma ~ झुर्मा | Metal pieces strike each other. ~ धातु ठोकिएर आवाज आउँछ।`}),
wk('Dances of Nepal ~ नेपालका नृत्य','Every dance has a home and a story. ~ हरेक नाचको थलो र कथा हुन्छ।','woman-dancing',{m:[()=>{const M=[['Lakhe','लाखे',['Newar','नेवार']],['Sakela','साकेला',['Rai','राई']],['Dhan Nach','धान नाच',['Limbu','लिम्बू']],['Tharu stick dance','लाठी नाच',['Tharu','थारू']],['Tamang Selo','तामाङ सेलो',['Tamang','तामाङ']],['Rodhi','रोधी',['Gurung','गुरुङ']]],[a,x,y]=shuf(M);return q([`Which people are known for this: ${a[0]}?`,`${a[1]} कुन समुदायसँग जोडिन्छ?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],'woman-dancing')}],f:`
Which dance uses a big wooden mask? ~ ठुलो काठको मुकुन्डो लगाइने नाच कुन हो? || Lakhe ~ लाखे | Rodhi ~ रोधी | Dhan Nach ~ धान नाच
Which bird does the mayur dance copy? ~ मयूर नाचले कुन चराको नक्कल गर्छ? |peacock| Peacock ~ मयूर | Crow ~ काग | Duck ~ हाँस
Hand signs in classical dance are called... ~ शास्त्रीय नृत्यमा हातको सङ्केतलाई के भनिन्छ? || Mudra ~ मुद्रा | Baton ~ बेटन | Medal ~ पदक
Which dance is an old Buddhist one of Kathmandu Valley? ~ उपत्यकाको पुरानो बौद्ध शास्त्रीय नृत्य कुन हो? || Charya ~ चर्या | Disco ~ डिस्को | Deuda ~ देउडा
In which dance do people hold hands in a ring in the far west? ~ सुदूरपश्चिममा हात समातेर घेरामा नाचिने नाच कुन हो? || Deuda ~ देउडा | Lakhe ~ लाखे | Charya ~ चर्या
What must dancers follow? ~ नाच्नेले के पछ्याउनुपर्छ? |drum| The beat ~ ताल | The clock on the wall ~ भित्ते घडी | The crowd’s shouts ~ दर्शकको हल्ला`}),
wk('Acting and drama ~ अभिनय र नाटक','Face, voice and body tell the story. ~ अनुहार, स्वर र शरीरले कथा भन्छ।','performing-arts',{f:`
Acting without any words is... ~ नबोली गरिने अभिनय के हो? || Mime ~ मूक अभिनय | Song ~ गीत | Speech ~ भाषण
The words an actor says are the... ~ कलाकारले बोल्ने कुरालाई के भनिन्छ? || Dialogue ~ संवाद | Curtain ~ पर्दा | Costume ~ पोसाक
Who guides all the actors? ~ सबै कलाकारलाई कसले निर्देशन दिन्छ? || Director ~ निर्देशक | Driver ~ चालक | Doctor ~ डाक्टर
The written story of a play is the... ~ नाटकको लिखित कथालाई के भनिन्छ? |scroll| Script ~ पटकथा | Bill ~ बिल | Ticket ~ टिकट
What do we call the clothes for a play? ~ नाटकमा लगाउने लुगालाई के भनिन्छ? || Costume ~ वेशभूषा | Uniform ~ विद्यालय पोसाक | Blanket ~ कम्बल
Practising before the show is a... ~ देखाउनुअघि गरिने अभ्यासलाई के भनिन्छ? || Rehearsal ~ पूर्वाभ्यास | Holiday ~ बिदा | Prize ~ पुरस्कार
To show an old person, you can... ~ वृद्धको अभिनय कसरी गर्ने? || Walk slowly and bend ~ झुकेर बिस्तारै हिँड्ने | Jump high ~ अग्लो उफ्रने | Run fast ~ छिटो दौडने
A drama on the road to teach people is... ~ मानिसलाई सचेत गराउन सडकमा गरिने नाटक के हो? || Street drama ~ सडक नाटक | Radio news ~ रेडियो समाचार | Circus ~ सर्कस
Which way should you face on stage? ~ मञ्चमा कतातिर फर्कने? || Towards the audience ~ दर्शकतिर | Towards the wall ~ भित्तातिर | Towards the floor ~ भुइँतिर
You forget your line. You... ~ संवाद बिर्सियौ। के गर्ने? || Stay calm and carry on ~ शान्त भई अगाडि बढ्ने | Cry and leave ~ रुँदै हिँड्ने | Stop the play ~ नाटक रोक्ने
How can a play show it is night? ~ नाटकमा राति कसरी देखाउने? |crescent-moon| Dim the lights ~ बत्ती मधुरो पारेर | Clap ~ ताली बजाएर | Open all windows ~ सबै झ्याल खोलेर
What should a good audience do? ~ असल दर्शकले के गर्छ? || Watch quietly, then clap ~ शान्त भई हेर्छ, अनि ताली बजाउँछ | Talk on the phone ~ फोनमा बोल्छ | Throw things ~ सामान फाल्छ`})
];
}
