/* NEPAL CLASS 7 HEALTH, PHYSICAL AND CREATIVE ARTS, a whole school year: 32 weeks, five lessons in every week.
   The health and sport weeks follow the contents of Nepal's Class 7 book. The arts weeks go one step on from Class 6.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(107,'health'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[107].health = [
/* ---- first term ---- */
wk('Digestion and breathing ~ पाचन र श्वासप्रश्वास प्रणाली','Food goes down one tube, air down another. ~ खाना एउटा नलीबाट, हावा अर्को नलीबाट जान्छ।','lungs',{m:[pairs([['Stomach','आमाशय',['Churns food with acid','अम्लसँग खाना मथ्छ']],['Small intestine','सानो आन्द्रा',['Takes in nutrients','पोषक तत्त्व सोस्छ']],['Large intestine','ठुलो आन्द्रा',['Takes back water','पानी सोस्छ']],['Liver','कलेजो',['Makes bile','पित्त बनाउँछ']],['Trachea','श्वासनली',['Carries air to the lungs','फोक्सोमा हावा लान्छ']],['Alveoli','वायुकोष',['Swap oxygen and carbon dioxide','ग्यास साटासाट गर्छ']]],a=>`${a}: what does it do?`,a=>`${a}ले के काम गर्छ?`)],f:`
Which flap stops food from going into the windpipe? ~ खाना श्वासनलीमा जान नदिने ढक्कन के हो? || Epiglottis ~ एपिग्लोटिस | Eardrum ~ कानको जाली | Eyelid ~ आँखाको ढकनी
How long is the small intestine of an adult, about? ~ वयस्कको सानो आन्द्रा करिब कति लामो हुन्छ? || 6 m ~ 6 मि. | 60 cm ~ 60 सेमी | 60 m ~ 60 मि.
What keeps food moving well through the gut? ~ आन्द्रामा खाना राम्ररी सार्न के चाहिन्छ? |leafy-green| Fibre and water ~ रेसा र पानी | Sugar ~ चिनी | Salt ~ नुन
Eating slowly and chewing well... ~ बिस्तारै चपाएर खाँदा के हुन्छ? |tooth| Helps digestion ~ पाचन सजिलो हुन्छ | Hurts teeth ~ दाँत बिग्रन्छ | Stops hunger for ever ~ भोक कहिल्यै लाग्दैन
Which habit protects the lungs? ~ फोक्सो जोगाउने बानी कुन हो? |lungs| Staying away from smoke ~ धुवाँबाट टाढा रहनु | Sitting by a smoky fire ~ धुवाँ आउने चुलोमा बस्नु | Mouth breathing in dust ~ धुलोमा मुखले सास फेर्नु
Breathe in through the... ~ सास केबाट तान्नु राम्रो हो? |nose| Nose ~ नाक | Mouth ~ मुख | Ears ~ कान
A burning feeling after very spicy food is often... ~ धेरै पिरो खाएपछि छाती पोल्नु प्रायः के हो? |hot-pepper| Acidity ~ अम्लपित्त | Fever ~ ज्वरो | Hiccups ~ बाडुली`}),
wk('Heart and blood ~ मुटु र रक्तसञ्चार','Arteries carry blood away. Veins bring it back. ~ धमनीले लान्छ, शिराले ल्याउँछ।','anatomical-heart',{m:[
 ()=>{const b=R(15,24);return n([`You feel ${b} beats in 15 seconds. What is your pulse in a minute?`,`15 सेकेन्डमा ${b} धड्कन। एक मिनेटमा नाडी कति?`],b*4,[4,8],[`60 ÷ 15 = 4`,`${b} × 4 = ${b*4}`],'beating-heart')},
 pairs([['Red blood cells','रातो रक्तकोष',['Carry oxygen','अक्सिजन बोक्छ']],['White blood cells','सेतो रक्तकोष',['Fight germs','जीवाणुसँग लड्छ']],['Platelets','प्लेटलेट',['Stop bleeding','रगत जमाउँछ']],['Plasma','प्लाज्मा',['The liquid part','तरल भाग']]],a=>`${a}: what is the job?`,a=>`${a}को काम के हो?`,'drop-of-blood')],f:`
How many chambers has the human heart? ~ मानिसको मुटुमा कति कोठा हुन्छन्? |anatomical-heart| 4 | 2 | 3
Which vessels carry blood away from the heart? ~ मुटुबाट रगत बाहिर लाने नली कुन हो? || Arteries ~ धमनी | Veins ~ शिरा | Nerves ~ स्नायु
Which vessels bring blood back to the heart? ~ मुटुमा रगत फर्काउने नली कुन हो? || Veins ~ शिरा | Arteries ~ धमनी | Tendons ~ टेन्डन
The thinnest blood vessels are... ~ सबैभन्दा मसिना रक्तनली कुन हुन्? || Capillaries ~ केशिका | Arteries ~ धमनी | Veins ~ शिरा
Which blood group can be given to almost anyone? ~ लगभग सबैलाई दिन मिल्ने रक्तसमूह कुन हो? |drop-of-blood| O− | AB+ | A+
Who can give blood in Nepal? ~ रक्तदान कसले गर्न सक्छ? |drop-of-blood| Healthy adults ~ स्वस्थ वयस्क | Babies ~ शिशु | People with fever ~ ज्वरो आएका
What makes the heart strong? ~ मुटु बलियो के ले हुन्छ? |person-running| Regular exercise ~ नियमित व्यायाम | Smoking ~ धूमपान | Sitting all day ~ दिनभरि बसाइ`}),
wk('Brain, nerves and glands ~ मस्तिष्क, स्नायु र ग्रन्थि','Nerves are fast. Hormones are slow and last longer. ~ स्नायु छिटो, हर्मोन बिस्तारै र लामो समय।','brain',{m:[pairs([['Big brain (cerebrum)','ठुलो मस्तिष्क',['Thinking and memory','सोचाइ र सम्झना']],['Small brain (cerebellum)','सानो मस्तिष्क',['Balance','सन्तुलन']],['Spinal cord','सुषुम्ना',['Reflexes and messages','प्रतिक्षेप र सन्देश']],['Pancreas','प्यान्क्रियाज',['Insulin for blood sugar','रगतको चिनीका लागि इन्सुलिन']],['Thyroid','थाइराइड',['Controls growth and energy','वृद्धि र शक्ति नियन्त्रण']]],a=>`${a}: what does it look after?`,a=>`${a}ले के सम्हाल्छ?`,'brain')],f:`
Messages made by glands and carried in blood are... ~ ग्रन्थिले बनाई रगतले बोक्ने सन्देश के हो? || Hormones ~ हर्मोन | Vitamins ~ भिटामिन | Germs ~ जीवाणु
Which gland is called the master gland? ~ मुख्य ग्रन्थि कुनलाई भनिन्छ? || Pituitary ~ पिट्युटरी | Sweat gland ~ पसिना ग्रन्थि | Tear gland ~ आँसु ग्रन्थि
Your heart races when you are scared because of... ~ डराउँदा मुटु छिटो चल्नुको कारण के हो? || Adrenaline ~ एड्रेनालिन | Calcium ~ क्याल्सियम | Saliva ~ थुक
Too little iodine can cause... ~ आयोडिनको कमीले के हुन्छ? |salt| Goitre ~ गलगाँड | A cold ~ रुघा | A burn ~ पोलाइ
How much sleep does a 12-year-old need? ~ 12 वर्षकालाई कति निद्रा चाहिन्छ? |bed| 9 to 12 hours ~ 9 देखि 12 घण्टा | 4 hours ~ 4 घण्टा | 16 hours ~ 16 घण्टा
What protects the brain on a bicycle? ~ साइकलमा मस्तिष्क के ले जोगाउँछ? || Helmet ~ हेल्मेट | Gloves ~ पन्जा | Belt ~ पेटी
Which one harms nerves and memory? ~ स्नायु र सम्झनालाई के ले हानि गर्छ? || Alcohol ~ मदिरा | Water ~ पानी | Fruit ~ फलफूल`}),
wk('Adolescence and reproductive health ~ किशोरावस्था र प्रजनन स्वास्थ्य','Bodies change. Respect stays. ~ शरीर बदलिन्छ, सम्मान रहन्छ।','seedling',{f:`
What starts the changes of puberty? ~ यौवनका परिवर्तन के ले सुरु गर्छ? || Hormones ~ हर्मोन | Weather ~ मौसम | Food colour ~ खानाको रङ
Which change comes to boys? ~ केटामा आउने परिवर्तन कुन हो? || Voice gets deeper ~ स्वर धोद्रो हुनु | Periods start ~ महिनावारी सुरु हुनु | Height drops ~ उचाइ घट्नु
Which change comes to girls? ~ केटीमा आउने परिवर्तन कुन हो? || Periods start ~ महिनावारी सुरु हुनु | Beard grows ~ दाह्री आउनु | Bones vanish ~ हाड हराउनु
A period usually comes about every... ~ महिनावारी प्रायः कति दिनको अन्तरमा हुन्छ? |calendar| 28 days ~ 28 दिन | 7 days ~ 7 दिन | 100 days ~ 100 दिन
In the first years, periods may be... ~ सुरुका वर्षमा महिनावारी कस्तो हुन सक्छ? || Irregular, and that is common ~ अनियमित, यो सामान्य हो | Never seen ~ कहिल्यै नदेखिने | Dangerous always ~ सधैँ खतरनाक
Why is early pregnancy risky? ~ कम उमेरमा गर्भवती हुनु किन जोखिमपूर्ण छ? || The body is still growing ~ शरीर बढ्दै हुन्छ | Schools are far ~ विद्यालय टाढा हुन्छ | It is cold ~ जाडो हुन्छ
The legal age of marriage in Nepal is... ~ नेपालमा विवाहको कानुनी उमेर कति हो? || 20 | 15 | 18
Where can teenagers get private health advice? ~ किशोरकिशोरीले गोप्य स्वास्थ्य सल्लाह कहाँ पाउँछन्? |hospital| Youth-friendly health post ~ किशोरमैत्री स्वास्थ्य संस्था | A grocery ~ किराना पसल | A bus park ~ बसपार्क
A message makes you feel unsafe about your body. You... ~ शरीरबारेको सन्देशले असुरक्षित लाग्यो। के गर्ने? |mobile-phone| Save it and tell an adult ~ सुरक्षित राखी ठुलालाई भन्ने | Reply ~ जवाफ दिने | Send photos ~ फोटो पठाउने
Good touch and bad touch: who decides about your body? ~ तिम्रो शरीरबारे कसले निर्णय गर्छ? || You do ~ आफैँले | A stranger ~ अपरिचितले | A crowd ~ भिडले
Teasing someone about body changes is... ~ शारीरिक परिवर्तनलाई लिएर जिस्क्याउनु कस्तो हो? || Hurtful ~ दुःखदायी | Helpful ~ सहयोगी | Required ~ आवश्यक
Boys and girls in adolescence both need... ~ किशोर र किशोरी दुवैलाई के चाहिन्छ? || Good food and respect ~ राम्रो खाना र सम्मान | Less sleep ~ थोरै निद्रा | More tobacco ~ सुर्ती`}),
wk('Clean body, clean habits ~ व्यक्तिगत सरसफाइ','Hands, teeth, hair, skin, clothes, periods. ~ हात, दाँत, कपाल, छाला, लुगा, महिनावारी।','soap',{s:`
Which one should be your own only? ~ आफ्नै मात्र चलाउनुपर्ने कुन हो? | Toothbrush ~ दाँत माझ्ने ब्रस, Razor ~ रेजर, Towel ~ तौलिया, Comb ~ काँगियो | Sharing can spread disease. ~ साट्दा रोग सर्न सक्छ।
Which one is fine to share after washing? ~ धोएर साझा गर्न मिल्ने कुन हो? | Plate ~ थाल, Bucket ~ बाल्टिन, Spoon ~ चम्चा | Washing makes it safe. ~ धोएपछि सुरक्षित हुन्छ।`,f:`
How long should you rub hands with soap? ~ साबुनले हात कति समय मिच्ने? |soap| At least 20 seconds ~ कम्तीमा 20 सेकेन्ड | 2 seconds ~ 2 सेकेन्ड | 10 minutes ~ 10 मिनेट
How long should you brush your teeth? ~ दाँत कति समय माझ्ने? |toothbrush| 2 minutes ~ 2 मिनेट | 10 seconds ~ 10 सेकेन्ड | 20 minutes ~ 20 मिनेट
When should you change a toothbrush? ~ ब्रस कहिले फेर्ने? |toothbrush| Every 3 months ~ 3 महिनामा | Every 5 years ~ 5 वर्षमा | Never ~ कहिल्यै होइन
How should a reusable pad be dried? ~ फेरि चलाउने प्याड कसरी सुकाउने? |sun| Washed, in the sun ~ धोएर घाममा | Hidden while wet ~ भिजेकै लुकाएर | Under the bed ~ खाटमुनि
How should a used pad be thrown away? ~ चलाएको प्याड कसरी फाल्ने? |wastebasket| Wrapped, in a bin ~ बेरेर डस्टबिनमा | In the toilet pan ~ प्यानमा | In a river ~ नदीमा
Head lice spread by... ~ जुम्रा कसरी सर्छ? || Heads touching and shared combs ~ टाउको जोडिँदा र काँगियो साट्दा | Drinking milk ~ दुध खाँदा | Loud sound ~ चर्को आवाजले
Smelly feet are helped by... ~ खुट्टा गनाउनबाट के ले जोगाउँछ? |socks| Clean dry socks ~ सफा सुक्खा मोजा | Wet shoes ~ भिजेको जुत्ता | Same socks all week ~ हप्ताभरि एउटै मोजा
Why trim nails straight? ~ नङ सिधा काट्नु किन राम्रो हो? || Nails do not grow into skin ~ नङ छालाभित्र पस्दैन | It is a law ~ कानुन हो | To scratch better ~ कोतर्न`}),
wk('Community health and safe water ~ सामुदायिक स्वास्थ्य र सुरक्षित पानी','Boil, filter, chlorine or sunlight: four ways to clean water. ~ उमाल्ने, छान्ने, क्लोरिन, घाम: पानी शुद्ध गर्ने चार तरिका।','droplet',{f:`
Water in a clear bottle in strong sun for six hours is... ~ पारदर्शी बोतलमा पानी 6 घण्टा घाममा राख्नु के हो? |sun| SODIS, a way to kill germs ~ सोडिस, जीवाणु मार्ने तरिका | A way to add salt ~ नुन थप्ने तरिका | A game ~ खेल
Which one kills germs best at home? ~ घरमा जीवाणु मार्ने उत्तम तरिका कुन हो? |fire| Boiling ~ उमाल्नु | Stirring ~ चलाउनु | Cooling ~ चिस्याउनु
“Open defecation free” means... ~ “खुला दिसामुक्त क्षेत्र” को अर्थ के हो? |toilet| Everyone uses a toilet ~ सबैले चर्पी चलाउँछन् | Toilets are free of charge ~ चर्पी निःशुल्क छ | No water ~ पानी छैन
Who gives basic treatment nearest to a village? ~ गाउँनजिक आधारभूत उपचार कसले दिन्छ? |hospital| Health post ~ स्वास्थ्य चौकी | Airport ~ विमानस्थल | Court ~ अदालत
Traditional healers should... ~ धामीझाँक्रीले बिरामीलाई के गर्नुपर्छ? || Also send patients to hospital ~ अस्पताल पनि पठाउनुपर्छ | Stop all medicine ~ सबै औषधी रोक्नुपर्छ | Hide the illness ~ रोग लुकाउनुपर्छ
What is a health insurance card for? ~ स्वास्थ्य बिमा कार्ड केका लागि हो? || Paying for treatment ~ उपचार खर्चका लागि | Riding a bus ~ बस चढ्न | Voting ~ मत दिन
Which waste goes in a compost pit? ~ कम्पोस्ट खाडलमा कुन फोहोर हाल्ने? || Kitchen scraps ~ भान्छाको फोहोर | Batteries ~ ब्याट्री | Glass ~ काँच
Smoke in the kitchen is lowered by... ~ भान्छाको धुवाँ के ले घटाउँछ? |cooking| An improved stove and chimney ~ सुधारिएको चुलो र चिम्नी | Closing windows ~ झ्याल बन्द गर्नु | Wet wood ~ काँचो दाउरा
The World Health Day is on... ~ विश्व स्वास्थ्य दिवस कहिले हो? |calendar| 7 April ~ अप्रिल 7 | 5 June ~ जुन 5 | 1 December ~ डिसेम्बर 1
Why should wells have a wall round them? ~ इनारको वरिपरि पर्खाल किन चाहिन्छ? || Keeps dirt and children out ~ फोहोर र बालबालिकालाई जोगाउन | Looks tall ~ अग्लो देखिन | Keeps water hot ~ पानी तातो राख्न
A village decides to clean the tap weekly. This is... ~ गाउँले हप्तैपिच्छे धारा सफा गर्ने निर्णय गर्‍यो। यो के हो? || Community participation ~ सामुदायिक सहभागिता | Waste of time ~ समयको नाश | Punishment ~ सजाय
Which is a sign of unsafe water? ~ असुरक्षित पानीको चिनो कुन हो? || Smell, colour or floating bits ~ गन्ध, रङ वा तैरने कण | It is clear ~ सफा देखिनु | It is cool ~ चिसो हुनु`}),
wk('Nutrients and lack of them ~ पोषक तत्त्व र कमीका रोग','Lack of A: eyes. B1: nerves. C: gums. D: bones. Iron: blood. ~ ए: आँखा, बी: स्नायु, सी: गिजा, डी: हाड, फलाम: रगत।','bento-box',{m:[pairs([['Vitamin A','भिटामिन ए',['Night blindness','रतन्धो']],['Vitamin C','भिटामिन सी',['Bleeding gums (scurvy)','गिजाबाट रगत (स्कर्भी)']],['Vitamin D','भिटामिन डी',['Soft bones (rickets)','हाड कमलो (रिकेट्स)']],['Iron','फलाम तत्त्व',['Anaemia','रक्तअल्पता']],['Iodine','आयोडिन',['Goitre','गलगाँड']],['Vitamin B1','भिटामिन बी 1',['Beriberi','बेरीबेरी']]],a=>`Too little ${a[0]==='V'?a:a.toLowerCase()} can cause...`,a=>`${a}को कमीले के हुन्छ?`),pairs([['Carrot and papaya','गाजर र मेवा',['Vitamin A','भिटामिन ए']],['Amla and guava','अमला र अम्बा',['Vitamin C','भिटामिन सी']],['Milk and small fish','दुध र साना माछा',['Calcium','क्याल्सियम']],['Spinach and liver','पालुङ्गो र कलेजो',['Iron','फलाम तत्त्व']],['Beans and eggs','गेडागुडी र अन्डा',['Protein','प्रोटिन']]],a=>`${a}: what are they rich in?`,a=>`${a}मा के धेरै पाइन्छ?`)],f:`
How much energy does 1 g of fat give? ~ 1 ग्राम चिल्लोले कति शक्ति दिन्छ? || 9 kcal ~ 9 किलोक्यालोरी | 4 kcal ~ 4 किलोक्यालोरी | 1 kcal ~ 1 किलोक्यालोरी
Who needs extra iron most? ~ फलाम तत्त्व कसलाई बढी चाहिन्छ? || Girls who have periods ~ महिनावारी हुने किशोरी | Statues ~ मूर्ति | Toys ~ खेलौना
Which plate is the most balanced? ~ सबैभन्दा सन्तुलित थाल कुन हो? || Rice, lentils, greens, curd ~ भात, दाल, साग, दही | Rice only ~ भात मात्र | Chips and cola ~ चिप्स र कोला
Being far too heavy for your height is... ~ उचाइको तुलनामा तौल धेरै बढ्नु के हो? || Obesity ~ मोटोपना | Anaemia ~ रक्तअल्पता | Goitre ~ गलगाँड`}),
wk('Safe food and smart choices ~ सुरक्षित खाना र सही छनोट','Danger zone: 5°C to 60°C. ~ जोखिमको तापक्रम: 5°C देखि 60°C।','pot-of-food',{m:[()=>{const w=R(30,60),h=pick([1.4,1.5]),b=(w/h/h).toFixed(1),x=+b;return q([`BMI = kg ÷ m². An adult has a BMI of ${x+2}. Normal is 18.5 to 24.9. This is...`,`वयस्कको बीएमआई ${x+2} छ। सामान्य 18.5 देखि 24.9 हो। यो के हो?`],x+2<18.5?['Underweight','कम तौल']:x+2<25?['Normal','सामान्य']:['Above normal','सामान्यभन्दा बढी'],[['Underweight','कम तौल'],['Normal','सामान्य'],['Above normal','सामान्यभन्दा बढी']].filter(y=>y[0]!==(x+2<18.5?'Underweight':x+2<25?'Normal':'Above normal')),[['Look where the number falls.','अङ्क कुन दायरामा पर्छ, हेर।']],'balance-scale')}],s:`
Which food goes bad quickly? ~ छिटो बिग्रने खाना कुन हो? | Fresh milk ~ ताजा दुध, Meat ~ मासु, Cooked rice ~ भात | Germs grow fast in it. ~ यसमा जीवाणु छिटो बढ्छन्।
Which food keeps for months? ~ महिनौँ रहने खाना कुन हो? | Dry lentils ~ सुकेको दाल, Honey ~ मह, Gundruk ~ गुन्द्रुक | It is dry or very sweet or sour. ~ यो सुक्खा वा धेरै गुलियो वा अमिलो हुन्छ।`,f:`
How long can cooked food safely stay out in warm weather? ~ गर्मीमा पाकेको खाना बाहिर कति समय सुरक्षित रहन्छ? || Up to 2 hours ~ 2 घण्टासम्म | 2 days ~ 2 दिन | 1 week ~ 1 हप्ता
Which wild food can kill if you guess wrong? ~ नचिनी खाँदा ज्यान जान सक्ने जङ्गली खाना कुन हो? |mushroom| Wild mushrooms ~ जङ्गली च्याउ | Boiled rice ~ भात | Garden mint ~ बारीको पुदिना
Heating milk to kill germs without boiling long is... ~ दुधलाई तताएर जीवाणु मार्ने विधि के हो? |glass-of-milk| Pasteurisation ~ पास्चराइजेसन | Fermentation ~ किण्वन | Grinding ~ पिँध्नु
“Ingredients: sugar, palm oil, salt.” What is there most of? ~ “चिनी, पाम तेल, नुन” लेखिएको छ। सबैभन्दा धेरै के छ? |candy| Sugar ~ चिनी | Salt ~ नुन | Palm oil ~ पाम तेल
Raw and cooked food should be kept... ~ काँचो र पाकेको खाना कसरी राख्ने? || Apart ~ छुट्टाछुट्टै | Mixed ~ मिसाएर | On the floor ~ भुइँमा
After food poisoning with loose motions, drink... ~ खाना विषाक्त भई पखाला लागे के पिउने? || ORS (Jeevan Jal) ~ जीवनजल | Cola ~ कोला | Nothing ~ केही नपिउने`}),
wk('Diseases that spread and vaccines ~ सरुवा रोग र खोप','A vaccine trains the body before the germ comes. ~ खोपले रोग आउनुअघि शरीरलाई तयार पार्छ।','syringe',{m:[pairs([['Kala-azar','कालाजार',['Sandfly','भुसुना']],['Malaria','मलेरिया',['Anopheles mosquito','एनोफिलिस लामखुट्टे']],['Dengue','डेङ्गु',['Aedes mosquito','एडिस लामखुट्टे']],['Scrub typhus','स्क्रब टाइफस',['Mites','किर्ना जस्तो सानो कीरा']],['Plague','प्लेग',['Rat fleas','मुसाको उपियाँ']]],a=>`What carries ${a}?`,a=>`${a} के ले सार्छ?`,'mosquito'),pairs([['BCG','बीसीजी',['Tuberculosis','क्षयरोग']],['OPV','ओपीभी',['Polio','पोलियो']],['MR','एमआर',['Measles and rubella','दादुरा र रुबेला']],['HPV','एचपीभी',['Cervical cancer','पाठेघरको मुखको क्यान्सर']]],a=>`${a} vaccine protects from...`,a=>`${a} खोपले केबाट जोगाउँछ?`,'syringe')],f:`
Dengue mosquitoes bite mostly... ~ डेङ्गु सार्ने लामखुट्टेले प्रायः कहिले टोक्छ? |mosquito| In the day ~ दिउँसो | At midnight ~ मध्यराति | Never ~ टोक्दैन
Keeping a sick person apart from others is... ~ सरुवा रोगीलाई अलग राख्नु के हो? || Isolation ~ आइसोलेसन | Vaccination ~ खोप | Digestion ~ पाचन
Hepatitis B and C spread by... ~ हेपाटाइटिस बी र सी कसरी सर्छ? || Infected blood ~ सङ्क्रमित रगत | Handshakes ~ हात मिलाउँदा | Mosquitoes ~ लामखुट्टे
A person with HIV should be treated with... ~ एचआईभी भएको व्यक्तिलाई कस्तो व्यवहार गर्ने? || Care and respect ~ माया र सम्मान | Fear ~ डर | Hate ~ घृणा
A disease that spreads across the whole world is a... ~ संसारभर फैलिएको रोगलाई के भनिन्छ? |globe-showing-asia-australia| Pandemic ~ महामारी (विश्वव्यापी) | Picnic ~ वनभोज | Habit ~ बानी`}),
wk('Lifestyle diseases and drugs ~ नसर्ने रोग र लागुपदार्थ','Say no, give a reason, leave. ~ नाइँ भन, कारण देऊ, हिँड।','no-smoking',{f:`
Diabetes means there is too much ___ in the blood. ~ मधुमेहमा रगतमा के बढी हुन्छ? |candy| Sugar ~ चिनी | Iron ~ फलाम | Water ~ पानी
High blood pressure is often called silent because... ~ उच्च रक्तचापलाई “मौन” रोग किन भनिन्छ? || You may feel nothing ~ लक्षण नदेखिन सक्छ | It stops speech ~ बोली रोक्छ | It is quiet at night ~ राति शान्त हुन्छ
Which check finds high blood pressure? ~ उच्च रक्तचाप के ले पत्ता लाग्छ? || A cuff on the arm ~ पाखुरामा बाँध्ने यन्त्र | A ruler ~ स्केल | An eye chart ~ आँखा जाँच्ने चार्ट
Which one lowers the risk of cancer? ~ क्यान्सरको जोखिम के ले घटाउँछ? |no-smoking| No tobacco ~ सुर्ती नखानु | More smoke ~ धेरै धुवाँ | Burnt food ~ डढेको खाना
How much activity do children need each day? ~ बालबालिकालाई दिनमा कति शारीरिक क्रियाकलाप चाहिन्छ? |person-running| 60 minutes ~ 60 मिनेट | 5 minutes ~ 5 मिनेट | None ~ चाहिँदैन
Needing a drug more and more is... ~ लागुपदार्थ झन् झन् चाहिनु के हो? || Addiction ~ लत | Friendship ~ मित्रता | Fitness ~ तन्दुरुस्ती
Sniffing glue can... ~ गम सुँघ्दा के हुन सक्छ? |warning| Damage the brain ~ मस्तिष्क बिग्रन्छ | Make you clever ~ बाठो बनाउँछ | Fix a cold ~ रुघा निको हुन्छ
A friend offers you a tablet “for fun”. You... ~ साथीले “मज्जाका लागि” चक्की दियो। के गर्ने? |pill| Refuse and leave ~ नाइँ भनी हिँड्ने | Try half ~ आधा खाने | Keep it ~ राख्ने
Vaping devices usually contain... ~ भेपमा प्रायः के हुन्छ? || Nicotine ~ निकोटिन | Vitamins ~ भिटामिन | Fresh air ~ ताजा हावा
World No Tobacco Day is on... ~ विश्व धूमपानरहित दिवस कहिले हो? |calendar| 31 May ~ मे 31 | 1 January ~ जनवरी 1 | 8 March ~ मार्च 8
People recovering from drugs need... ~ लत छाड्दै गरेकालाई के चाहिन्छ? || Treatment and support ~ उपचार र साथ | Shame ~ लाज | More drugs ~ थप लागुपदार्थ
Asthma medicine is mostly taken by... ~ दमको औषधी प्रायः कसरी लिइन्छ? || Inhaler ~ इन्हेलर | Eye drops ~ आँखाको थोपा | Bandage ~ पट्टी`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Mental health ~ मानसिक स्वास्थ्य','Feelings are messages, not orders. ~ भावना सन्देश हो, आदेश होइन।','brain',{s:`
Which one is a healthy way to cope? ~ तनाव सम्हाल्ने स्वस्थ तरिका कुन हो? | Writing a diary ~ डायरी लेख्नु, Slow breathing ~ बिस्तारै सास फेर्नु, Playing outside ~ बाहिर खेल्नु, Asking for help ~ मद्दत माग्नु | It calms you without harm. ~ यसले हानि नगरी शान्त पार्छ।
Which one is a harmful way to cope? ~ तनाव सम्हाल्ने हानिकारक तरिका कुन हो? | Smoking ~ धूमपान, Hitting others ~ अरूलाई हान्नु, Skipping meals ~ खाना छाड्नु | It makes a new problem. ~ यसले नयाँ समस्या ल्याउँछ।`,f:`
Which is a sign that someone may need help? ~ कसैलाई मद्दत चाहिएको सङ्केत कुन हो? || Sad and alone for weeks ~ हप्तौँ दुःखी र एक्लो | Laughing at a joke ~ ठट्टामा हाँस्नु | Sleeping at night ~ राति सुत्नु
Being able to understand another’s feelings is... ~ अरूको भावना बुझ्न सक्नु के हो? || Empathy ~ समानुभूति | Envy ~ ईर्ष्या | Pride ~ घमण्ड
Your exam went badly. Which thought helps? ~ परीक्षा बिग्रियो। कुन सोचले मद्दत गर्छ? || I can plan better next time. ~ अर्को पटक राम्रो योजना गर्छु। | I am a failure. ~ म बेकार छु। | It is all their fault. ~ सबै अरूको दोष हो।
A trained person who listens and guides is a... ~ सुनेर बाटो देखाउने तालिमप्राप्त व्यक्ति को हो? || Counsellor ~ परामर्शदाता | Contractor ~ ठेकेदार | Conductor ~ सहचालक
Which number can children call for help? ~ बालबालिकाले मद्दतका लागि कुन नम्बरमा फोन गर्ने? |telephone-receiver| 1098 | 0000 | 1234
Too much social media often... ~ सामाजिक सञ्जाल धेरै चलाउँदा प्रायः के हुन्छ? |mobile-phone| Hurts sleep and mood ~ निद्रा र मन बिग्रन्छ | Makes you taller ~ अग्लो बनाउँछ | Cures sadness ~ दुःख निको हुन्छ
World Mental Health Day is on... ~ विश्व मानसिक स्वास्थ्य दिवस कहिले हो? |calendar| 10 October ~ अक्टोबर 10 | 7 April ~ अप्रिल 7 | 31 May ~ मे 31
Mental illness can... ~ मानसिक रोग के हुन सक्छ? || Be treated ~ उपचार हुन सक्छ | Spread by touch ~ छोएर सर्छ | Never change ~ कहिल्यै निको हुँदैन`}),
wk('First aid ~ प्राथमिक उपचार','Danger, response, airway, breathing, call 102. ~ खतरा, प्रतिक्रिया, श्वासमार्ग, सास, 102 मा फोन।','adhesive-bandage',{m:[pairs([['Nosebleed','नाकबाट रगत',['Lean forward and pinch','अगाडि झुकी नाक थिच्ने']],['Minor burn','सामान्य पोलाइ',['Cool water for 20 minutes','20 मिनेट चिसो पानी']],['Sprained ankle','मर्केको गोलीगाँठो',['Rest, ice and a bandage','आराम, बरफ र पट्टी']],['Fainting','बेहोस हुनु',['Lie down, legs raised','सुताई खुट्टा उचाल्ने']],['Dog bite','कुकुरको टोकाइ',['Wash 15 minutes, get vaccine','15 मिनेट धुने र खोप लगाउने']],['Something in the eye','आँखामा कसिङ्गर',['Rinse with clean water','सफा पानीले धुने']]],a=>`${a}: what do you do?`,a=>`${a}: के गर्ने?`,'adhesive-bandage')],f:`
A person does not answer but breathes. Put them... ~ मान्छे बोल्दैन तर सास छ। कसरी राख्ने? || On their side ~ कोल्टे पारेर | Standing ~ उभ्याएर | Face down in a pillow ~ सिरानीमा घोप्टो
A person is not breathing. You call 102 and start... ~ सास छैन। 102 मा फोन गरी के सुरु गर्ने? |ambulance| Chest compressions (CPR) ~ छाती थिच्ने (सीपीआर) | Dancing ~ नाच्ने | Feeding ~ खुवाउने
How fast should chest compressions be? ~ छाती थिच्ने गति कति हुनुपर्छ? || 100 to 120 a minute ~ मिनेटमा 100 देखि 120 | 10 a minute ~ मिनेटमा 10 | 300 a minute ~ मिनेटमा 300
Someone is having a fit. You should... ~ कसैलाई छारे रोगको दौरा पर्‍यो। के गर्ने? || Clear space, protect the head ~ ठाउँ खाली गरी टाउको जोगाउने | Put a spoon in the mouth ~ मुखमा चम्चा हाल्ने | Hold them down ~ थिचेर समात्ने
Which bandage makes a sling for an arm? ~ हात झुन्ड्याउन कुन पट्टी चाहिन्छ? || Triangular ~ त्रिकोणी पट्टी | Small round ~ सानो गोलो पट्टी | Paper tape ~ कागज टेप
What should always be in a first aid box? ~ प्राथमिक उपचार बाकसमा सधैँ के हुनुपर्छ? || Gauze, gloves, antiseptic ~ गज, पन्जा, एन्टिसेप्टिक | Sweets ~ मिठाई | Toys ~ खेलौना
In high mountains, headache and vomiting mean... ~ अग्लो हिमालमा टाउको दुखाइ र वान्ता भए के गर्ने? |snow-capped-mountain| Go down ~ तल झर्ने | Climb faster ~ छिटो चढ्ने | Sleep higher ~ अझ माथि सुत्ने`}),
wk('Safety on the road, online and in danger ~ सडक, अनलाइन र विपद्मा सुरक्षा','Stop, look, think. ~ रोक, हेर, सोच।','warning',{s:`
Which one keeps you safe on the road? ~ सडकमा सुरक्षित राख्ने कुन हो? | Zebra crossing ~ जेब्रा क्रसिङ, Seat belt ~ सिट बेल्ट, Bright clothes at night ~ राति चम्किलो लुगा | It lowers the risk of a crash. ~ यसले दुर्घटनाको जोखिम घटाउँछ।
Which one keeps you safe online? ~ अनलाइनमा सुरक्षित राख्ने कुन हो? | Strong password ~ बलियो पासवर्ड, Private account ~ निजी खाता, Blocking strangers ~ अपरिचितलाई ब्लक गर्नु | It guards your information. ~ यसले तिम्रो जानकारी जोगाउँछ।
Which one keeps you safe in the kitchen? ~ भान्छामा सुरक्षित राख्ने कुन हो? | Gas knob shut ~ ग्यासको नब बन्द, Pan handle turned in ~ कराहीको बिँड भित्रतिर, Knife in a rack ~ चक्कु र्‍याकमा | It stops burns and cuts. ~ यसले पोल्न र काट्नबाट जोगाउँछ।`,f:`
You smell gas at home. First you... ~ घरमा ग्यास गन्हायो। पहिले के गर्ने? |warning| Open windows, touch no switch ~ झ्याल खोल्ने, स्विच नछुने | Light a match ~ सलाई कोर्ने | Turn on the fan ~ पङ्खा चलाउने
Clothes catch fire. You... ~ लुगामा आगो लाग्यो। के गर्ने? |fire| Stop, drop and roll ~ रोकिने, भुइँमा सुतेर गुड्ने | Run ~ दौडने | Wave arms ~ हात हल्लाउने
Which extinguisher step comes first? ~ आगो निभाउने यन्त्रमा पहिले के गर्ने? || Pull the pin ~ पिन तान्ने | Throw it ~ फाल्ने | Shake hands ~ हात मिलाउने
A friend online asks for your home address. You... ~ अनलाइन साथीले घरको ठेगाना माग्यो। के गर्ने? |mobile-phone| Do not give it ~ नदिने | Send it ~ पठाउने | Send a map ~ नक्सा पठाउने`}),
wk('Training for fitness ~ तन्दुरुस्तीको तालिम','FITT: frequency, intensity, time, type. ~ कति पटक, कति कडा, कति समय, कुन किसिम।','person-running',{m:[
 ()=>{const a=R(11,16);return n([`Top heart rate is 220 − age. What is it at ${a}?`,`अधिकतम धड्कन = 220 − उमेर। ${a} वर्षमा कति?`],220-a,[5,10],[`220 − ${a} = ${220-a}`],'beating-heart')},
 ()=>{const s=R(2,5),r=R(8,15);return n([`${s} sets of ${r} squats. How many squats?`,`${s} सेट, हरेकमा ${r} स्क्वाट। जम्मा कति?`],s*r,[r,2],[`${s} × ${r} = ${s*r}`],'person-lifting-weights')},
 pairs([['Plank','प्ल्याङ्क',['Tummy and back','पेट र ढाड']],['Squat','स्क्वाट',['Legs','खुट्टा']],['Pull-up','पुल अप',['Arms and shoulders','पाखुरा र काँध']],['Skipping','डोरी खेल',['Heart and lungs','मुटु र फोक्सो']],['Sit and reach','बसेर तन्कने',['Flexibility','लचकता']]],a=>`${a}: what does it train most?`,a=>`${a}ले विशेष गरी के बलियो बनाउँछ?`)],f:`
“F” in FITT is about... ~ FITT मा F ले के जनाउँछ? || How often ~ कति पटक | How far ~ कति टाढा | Food ~ खाना
Exercise that uses oxygen for a long time is... ~ लामो समय अक्सिजन प्रयोग हुने व्यायाम के हो? |person-running| Aerobic ~ एरोबिक | Anaerobic ~ एनारोबिक | Static ~ स्थिर
A 50 m sprint is mostly... ~ 50 मि. को छोटो दौड विशेष गरी के हो? || Anaerobic ~ एनारोबिक | Aerobic ~ एरोबिक | Restful ~ आरामदायी
Moving stretches come... ~ चल्दै गरिने तन्काइ कहिले गर्ने? || Before exercise ~ व्यायामअघि | During sleep ~ सुत्दा | Never ~ कहिल्यै होइन
Holding stretches still is best... ~ स्थिर तन्काइ कहिले उत्तम हुन्छ? || After exercise ~ व्यायामपछि | Before waking ~ उठ्नुअघि | While eating ~ खाँदा
Sharp pain in training means... ~ तालिममा तिखो दुखाइ भए के गर्ने? || Stop ~ रोक्ने | Go harder ~ झन् कडा गर्ने | Hold breath ~ सास रोक्ने`}),
wk('Drill and parade ~ कवाज र परेड','Line, file, squad. Listen for the last word. ~ लाइन, फाइल, टोली। अन्तिम शब्द सुन।','person-walking',{m:[
 ()=>{const t=pick([90,100,110,120]),m=R(2,6);return n([`A squad marches ${t} steps a minute. How many steps in ${m} minutes?`,`टोली मिनेटमा ${t} कदम चल्छ। ${m} मिनेटमा कति?`],t*m,[t,10],[`${t} × ${m} = ${t*m}`],'footprints')},
 ()=>{const f=3,k=R(4,12);return n([`${f*k} cadets form three equal lines. How many in each?`,`${f*k} क्याडेट तीन बराबर लाइनमा बसे। हरेकमा कति?`],k,[1,2],[`${f*k} ÷ 3 = ${k}`],'person-standing')},
 ()=>{const D=[['north','उत्तर'],['east','पूर्व'],['south','दक्षिण'],['west','पश्चिम']],C=p=>[p[0][0].toUpperCase()+p[0].slice(1),p[1]],i=R(0,3),T=[[['Right turn','दाहिने फर्क'],1],[['Left turn','देब्रे फर्क'],3],[['About turn','पछाडि फर्क'],2]],a=pick(T),b=pick(T),d=pick(T),z=D[(i+a[1]+b[1]+d[1])%4];return q([`Facing ${D[i][0]}: “${a[0][0]}, ${b[0][0].toLowerCase()}, ${d[0][0].toLowerCase()}!” Where now?`,`${D[i][1]}तिर फर्केर: “${a[0][1]}, ${b[0][1]}, ${d[0][1]}!” अब कता?`],C(z),shuf(D.filter(x=>x!==z)).slice(0,2).map(C),[['Do one turn at a time.','एक एक गरी घुम।']],'compass')}],f:`
People standing side by side form a... ~ छेउछेउमा उभिएका मान्छेले के बनाउँछन्? || Rank (line) ~ लाइन | File ~ फाइल | Circle ~ गोलो
People standing one behind another form a... ~ एकपछि अर्को उभिएकाले के बनाउँछन्? || File ~ फाइल | Rank (line) ~ लाइन | Crowd ~ भिड
“Open order, march” makes the lines... ~ “खुला लाइन” मा लाइन के हुन्छ? || Move apart ~ फराकिलो | Join up ~ जोडिने | Sit ~ बस्ने
In a parade the person who gives commands is the... ~ परेडमा आदेश दिने को हो? || Commander ~ कमान्डर | Drummer ~ ढोलवादक | Guest ~ अतिथि
In quick march, arms swing... ~ छिटो कवाजमा हात कसरी हल्लाउने? || Straight, opposite to the legs ~ सिधा, खुट्टाको उल्टो | Not at all ~ नहल्लाउने | In circles ~ गोलो`}),
wk('Relay, hurdles and race tactics ~ रिले, बाधा दौड र रणनीति','Pass the baton inside the zone. ~ ब्याटन तोकिएको क्षेत्रभित्रै साट।','chequered-flag',{m:[
 ()=>{const k=pick([100,200,400]);return n([`A 4 × ${k} m relay. How far does the baton travel?`,`4 × ${k} मि. रिलेमा ब्याटन कति मिटर जान्छ?`],4*k,[k,100],[`4 × ${k} = ${4*k}`],'chequered-flag',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const a=R(115,139),b=a+R(2,15);return n([`Asha ran in ${(a/10).toFixed(1)} s, Bimal in ${(b/10).toFixed(1)} s. By how many tenths did Asha win?`,`आशा ${(a/10).toFixed(1)} से., विमल ${(b/10).toFixed(1)} से.। आशाले कति दशांश सेकेन्डले जितिन्?`],b-a,[1,2],[`${(b/10).toFixed(1)} − ${(a/10).toFixed(1)} = ${((b-a)/10).toFixed(1)}`],'stopwatch')}],f:`
How long is the baton changeover zone? ~ ब्याटन साट्ने क्षेत्र कति लामो हुन्छ? || 30 m ~ 30 मि. | 5 m ~ 5 मि. | 100 m ~ 100 मि.
You drop the baton. Who may pick it up? ~ ब्याटन खस्यो। कसले टिप्न पाउँछ? || The runner who dropped it ~ खसाल्ने धावकले | Any helper ~ जो कोहीले | The judge ~ निर्णायकले
How many hurdles are in each lane? ~ बाधा दौडमा एउटा लेनमा कति बाधा हुन्छन्? || 10 | 5 | 20
Knocking a hurdle down by accident means... ~ झुक्किएर बाधा लडे के हुन्छ? || You may go on ~ दौडन पाइन्छ | You are out ~ बाहिर | Start again ~ फेरि सुरु
In the last leg, a relay team puts its... ~ रिलेको अन्तिम चरणमा प्रायः कसलाई राखिन्छ? || Fastest finisher ~ सबैभन्दा छिटोलाई | Tired runner ~ थाकेकोलाई | Coach ~ प्रशिक्षकलाई
In a crouch start, the order is... ~ झुकेर सुरु गर्दा आदेशको क्रम कुन हो? || On your marks, set, go ~ आफ्नो ठाउँमा, तयार, जाऊ | Go, set, marks ~ जाऊ, तयार, ठाउँमा | Set, go, marks ~ तयार, जाऊ, ठाउँमा
In a 1500 m race, a good plan is... ~ 1500 मि. दौडमा राम्रो योजना कुन हो? || Steady, then a strong finish ~ एकनास, अन्त्यमा वेग | Full speed at once ~ सुरुमै पूरा वेग | Walk first ~ पहिले हिँड्ने
Which direction do runners go round a track? ~ ट्र्याकमा धावक कता घुम्छन्? || Anticlockwise ~ घडीको उल्टो | Clockwise ~ घडीको दिशामा | Either ~ जता पनि`}),
wk('Jumps and throws in detail ~ उफ्राइ र फ्याँकाइका सिप','Run-up, take-off, flight, landing. Grip, swing, release, follow. ~ दौड, उफ्राइ, उडान, अवतरण। समाइ, घुमाइ, छोडाइ।','person-cartwheeling',{m:[
 ()=>{const a=R(110,140),t=R(1,4);return n([`The bar is at ${a} cm. It rises ${t*3} cm for each of 2 rounds. How high is it then?`,`बार ${a} सेमीमा छ। दुई चरणमा ${t*3} सेमीका दरले बढ्छ। अब कति?`],a+t*6,[3,1],[`${a} + ${t*3} + ${t*3} = ${a+t*6}`],null,x=>[`${x} cm`,`${x} सेमी`])}],s:`
Which one belongs to the high jump? ~ अग्लो उफ्राइसँग मिल्ने कुन हो? | Fosbury flop ~ फस्बरी फ्लप, Crossbar ~ क्रस बार, Landing mat ~ अवतरण म्याट | You clear a bar. ~ बार नाघिन्छ।
Which one belongs to the long jump? ~ लामो उफ्राइसँग मिल्ने कुन हो? | Hitch kick ~ हिच किक, Sand pit ~ बालुवाको खाडल, Take-off board ~ उफ्रने फलेक | You jump for distance. ~ दुरीका लागि उफ्रिन्छ।
Which one belongs to the shot put? ~ गोला फ्याँकाइसँग मिल्ने कुन हो? | Glide ~ ग्लाइड, Heavy metal ball ~ गह्रौँ धातुको गोला, Throwing circle ~ फ्याँक्ने घेरा | You push it from the neck. ~ घाँटीबाट धकेलिन्छ।`,f:`
Which foot do you take off from in the high jump? ~ अग्लो उफ्राइमा कसरी उफ्रिनुपर्छ? || One foot ~ एउटै खुट्टाले | Both feet ~ दुवै खुट्टाले | Hands ~ हातले
A long jump is measured from the board to... ~ लामो उफ्राइ फलेकबाट कहाँसम्म नापिन्छ? || The nearest mark in the sand ~ बालुवाको सबैभन्दा नजिकको छापसम्म | The end of the pit ~ खाडलको अन्त्यसम्म | The head ~ टाउकोसम्म
A javelin throw counts only if... ~ भाला फ्याँकाइ कहिले मान्य हुन्छ? || The tip lands first ~ टुप्पो पहिले गाडिए | It lands flat ~ तेर्सो खसे | It spins ~ घुमे
The best angle to throw far is near... ~ टाढा फ्याँक्न करिब कति कोण उत्तम हुन्छ? || 40° | 5° | 90°
Two jumpers tie in the high jump. Who is placed first? ~ अग्लो उफ्राइमा बराबरी भए को अघि हुन्छ? || The one with fewer failures ~ कम असफल हुने | The taller one ~ अग्लो खेलाडी | The older one ~ जेठो खेलाडी`}),
wk('Volleyball tactics ~ भलिबलका सिप र रणनीति','Dig, set, spike. Rotate when you win back the serve. ~ डिग, सेट, स्पाइक। सर्भिस फिर्ता पाउँदा घुम।','volleyball',{m:[()=>{const a=R(20,24),d=R(1,5);return a<24?q([`A set is at ${a+1}–${a+1-d}. Is it over?`,`सेट ${a+1}–${a+1-d} मा छ। सकियो?`],a+1>=25&&d>=2?['Yes','सकियो']:['No, play on','सकिएको छैन'],[a+1>=25&&d>=2?['No, play on','सकिएको छैन']:['Yes','सकियो'],['It is a draw','बराबरी भयो']],[['25 points and 2 ahead.','25 अङ्क र 2 को अग्रता चाहिन्छ।']],'volleyball'):q([`A set is at 25–${25-d}. Is it over?`,`सेट 25–${25-d} मा छ। सकियो?`],d>=2?['Yes','सकियो']:['No, play on','सकिएको छैन'],[d>=2?['No, play on','सकिएको छैन']:['Yes','सकियो'],['It is a draw','बराबरी भयो']],[['25 points and 2 ahead.','25 अङ्क र 2 को अग्रता चाहिन्छ।']],'volleyball')}],f:`
When does a team rotate? ~ टोली कहिले घुम्छ? |volleyball| When it wins the serve back ~ सर्भिस फिर्ता पाउँदा | After every touch ~ हरेक छुवाइपछि | Never ~ कहिल्यै होइन
Who may not serve or block? ~ सर्भिस वा ब्लक गर्न नपाउने को हो? || Usually the libero ~ प्रायः लिबेरो | Captain ~ कप्तान | Setter ~ सेटर
Touching the net with the body while playing the ball is a... ~ बल खेल्दा शरीरले जाल छुनु के हो? || Fault ~ फल्ट | Point for you ~ आफ्नो अङ्क | Good block ~ राम्रो ब्लक
A serve that lands with no one touching it is an... ~ कसैले नछोई खस्ने सर्भिस के हो? || Ace ~ एस | Out ~ आउट | Spike ~ स्पाइक
Who usually plays the second touch? ~ दोस्रो पास प्रायः कसले दिन्छ? || Setter ~ सेटर | Libero only ~ लिबेरो मात्र | Referee ~ रेफ्री
How high is the men’s net? ~ पुरुषको भलिबल जाल कति अग्लो हुन्छ? || 2.43 m ~ 2.43 मि. | 1.5 m ~ 1.5 मि. | 4 m ~ 4 मि.
How high is the women’s net? ~ महिलाको भलिबल जाल कति अग्लो हुन्छ? || 2.24 m ~ 2.24 मि. | 1.24 m ~ 1.24 मि. | 3.5 m ~ 3.5 मि.
A back-row player may not spike from... ~ पछिल्लो लाइनको खेलाडीले कहाँबाट स्पाइक गर्न पाउँदैन? || In front of the 3 m line ~ 3 मि. रेखाअगाडिबाट | Behind the 3 m line ~ 3 मि. रेखापछाडिबाट | Anywhere ~ कतैबाट पनि
Volleyball has a special place in Nepal as the... ~ नेपालमा भलिबलको विशेष स्थान के हो? |flag-nepal| National game ~ राष्ट्रिय खेल | Oldest game ~ सबैभन्दा पुरानो खेल | Banned game ~ प्रतिबन्धित खेल
What do you do to receive a hard serve? ~ कडा सर्भिस रिसिभ गर्न के गर्ने? || Bend knees, flat forearms ~ घुँडा खुम्चाई नाडी सिधा | Stand stiff ~ ठाडो उभिने | Close eyes ~ आँखा चिम्लने
How many sets win a full match? ~ पूरा खेल जित्न कति सेट चाहिन्छ? || 3 | 2 | 5`}),
wk('Football ~ फुटबल','Pass, trap, dribble, shoot. ~ पास, ट्र्याप, ड्रिबल, सुट।','soccer-ball',{m:[pairs([['Goalkeeper','गोलरक्षक',['May use hands in the box','बाकसभित्र हात चलाउन पाउने']],['Defender','डिफेन्डर',['Stops attacks','आक्रमण रोक्ने']],['Midfielder','मिडफिल्डर',['Links defence and attack','रक्षा र आक्रमण जोड्ने']],['Striker','स्ट्राइकर',['Scores goals','गोल गर्ने']],['Referee','रेफ्री',['Runs the match','खेल सञ्चालन गर्ने']]],a=>`What does the ${a.toLowerCase()} do?`,a=>`${a}को काम के हो?`,'soccer-ball'),()=>{const w=R(1,6),d=R(1,5),l=R(0,4);return n([`Win 3 points, draw 1. A team won ${w}, drew ${d}, lost ${l}. How many points?`,`जित 3, बराबरी 1 अङ्क। ${w} जित, ${d} बराबरी, ${l} हार। जम्मा अङ्क कति?`],3*w+d,[1,3],[`3 × ${w} + ${d} = ${3*w+d}`],'trophy')}],f:`
The ball crosses the side line. What comes next? ~ बल छेउको रेखा काटेर बाहिर गयो। के हुन्छ? |soccer-ball| Throw-in ~ थ्रो इन | Goal kick ~ गोल किक | Penalty ~ पेनाल्टी
A defender last touches the ball over their own goal line. What comes next? ~ डिफेन्डरले छोएर बल गोल लाइनबाहिर गयो। के हुन्छ? |soccer-ball| Corner kick ~ कर्नर किक | Throw-in ~ थ्रो इन | Goal ~ गोल
How far is the penalty spot from the goal? ~ पेनाल्टी बिन्दु गोलबाट कति टाढा हुन्छ? || 11 m ~ 11 मि. | 5 m ~ 5 मि. | 30 m ~ 30 मि.
A foul inside the box by a defender gives a... ~ बाकसभित्र डिफेन्डरको फाउलले के दिन्छ? || Penalty kick ~ पेनाल्टी किक | Throw-in ~ थ्रो इन | Goal kick ~ गोल किक
For a throw-in, the feet must... ~ थ्रो इन गर्दा खुट्टा कस्तो हुनुपर्छ? || Both be on the ground ~ दुवै जमिनमा | Be in the air ~ हावामा | Kick ~ लात हान्ने
Stopping and controlling a ball is... ~ बल रोकेर नियन्त्रण गर्नु के हो? || Trapping ~ ट्र्यापिङ | Heading ~ हेडिङ | Diving ~ डाइभ
A red card means the player... ~ रातो कार्डको अर्थ के हो? || Must leave the game ~ खेल छोड्नुपर्छ | Scores ~ गोल गर्‍यो | Is captain ~ कप्तान हो`}),
wk('Basketball and cricket ~ बास्केटबल र क्रिकेट','Know the numbers and the signs. ~ अङ्क र सङ्केत जान।','basketball',{m:[
 ()=>{const [a,b,d]=[R(2,9),R(1,6),R(1,8)];return n([`${a} two-pointers, ${b} three-pointers, ${d} free throws. What is the score?`,`${a} दुई अङ्के, ${b} तीन अङ्के, ${d} फ्री थ्रो। जम्मा अङ्क कति?`],2*a+3*b+d,[1,2],[`2 × ${a} + 3 × ${b} + ${d} = ${2*a+3*b+d}`],'basketball')},
 ()=>{const o=R(4,20),r=R(4,9);return n([`${o*r} runs in ${o} overs. What is the run rate?`,`${o} ओभरमा ${o*r} रन। रन रेट कति?`],r,[1,2],[`${o*r} ÷ ${o} = ${r}`],'cricket-game')}],f:`
How many quarters are in a basketball game? ~ बास्केटबल खेलमा कति क्वार्टर हुन्छन्? |basketball| 4 | 2 | 3
How high is the basketball ring? ~ बास्केटबलको रिङ कति अग्लो हुन्छ? |basketball| 3.05 m ~ 3.05 मि. | 2 m ~ 2 मि. | 5 m ~ 5 मि.
Taking steps without bouncing the ball is... ~ बल नउफारी पाइला सार्नु के हो? |basketball| Travelling ~ ट्राभलिङ | Dunking ~ डङ्क | Blocking ~ ब्लक
Bouncing, stopping and bouncing again is... ~ बल उफारेर रोकी फेरि उफार्नु के हो? |basketball| Double dribble ~ डबल ड्रिबल | Rebound ~ रिबाउन्ड | Free throw ~ फ्री थ्रो
A pass off the floor is a... ~ भुइँमा ठोक्काएर दिने पास के हो? |basketball| Bounce pass ~ बाउन्स पास | Chest pass ~ चेस्ट पास | Lob ~ लब
In cricket LBW is about the ball hitting the... ~ क्रिकेटमा एलबीडब्लू बल कहाँ लागेपछि हुन्छ? |cricket-game| Leg in front of the wicket ~ विकेटअगाडिको खुट्टा | Bat ~ ब्याट | Boundary ~ सीमारेखा
Three wickets with three balls in a row is a... ~ लगातार तीन बलमा तीन विकेट के हो? |cricket-game| Hat-trick ~ ह्याट्रिक | Century ~ शतक | Maiden ~ मेडन
An over with no runs is a... ~ रन नदिएको ओभर के हो? |cricket-game| Maiden over ~ मेडन ओभर | Hat-trick ~ ह्याट्रिक | No ball ~ नो बल
How many players are in a cricket team? ~ क्रिकेट टोलीमा कति खेलाडी हुन्छन्? |cricket-game| 11 | 6 | 9`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Kabaddi, kho-kho, racket games ~ कबड्डी, खोखो र र्‍याकेट खेल','Quick feet, clear mind, fair play. ~ छिटो खुट्टा, सफा मन, इमानदार खेल।','badminton',{m:[()=>{const t=R(1,4),b=R(0,1),s=t+b;return n([`A raider touches ${t} defenders${b?' and takes the bonus':''}. How many points?`,`रेडरले ${t} जनालाई छोयो${b?' र बोनस लियो':''}। कति अङ्क?`],s,[1,2],[`${t}${b?' + 1':''} = ${s}`])}],f:`
How many players of a kabaddi team are on the mat? ~ कबड्डीमा एक टोलीका कति खेलाडी म्याटमा हुन्छन्? || 7 | 5 | 11
All seven kabaddi players are out. The other side gets a... ~ सातै जना आउट भए। अर्को टोलीले के पाउँछ? || Lona, 2 extra points ~ लोना, 2 थप अङ्क | Penalty kick ~ पेनाल्टी किक | Free throw ~ फ्री थ्रो
In kho-kho a chaser says “kho” to... ~ खोखोमा “खो” किन भनिन्छ? || Hand over the chase ~ लखेट्ने पालो दिन | Stop the game ~ खेल रोक्न | Greet ~ अभिवादन गर्न
How do kho-kho chasers sit? ~ खोखोमा लखेट्ने टोली कसरी बस्छ? || Facing opposite ways in turn ~ पालैपालो विपरीत दिशामा | All facing one way ~ सबै एकैतिर | Lying down ~ सुतेर
In badminton, who gets a point? ~ ब्याडमिन्टनमा अङ्क कसले पाउँछ? |badminton| Whoever wins the rally ~ र्‍याली जित्नेले | Only the server ~ सर्भिस गर्नेले मात्र | The taller one ~ अग्लोले
A badminton serve must be hit... ~ ब्याडमिन्टनको सर्भिस कसरी हान्ने? |badminton| From below waist level ~ कम्मरभन्दा तलबाट | Over the head ~ टाउकोमाथिबाट | With the hand ~ हातले
In table tennis, a player serves how many points in a row? ~ टेबलटेनिसमा एक खेलाडीले लगातार कति सर्भिस गर्छ? |ping-pong| 2 | 5 | 11
At 10–10 in table tennis you need... ~ टेबलटेनिसमा 10–10 भए जित्न के चाहिन्छ? |ping-pong| A lead of 2 ~ 2 को अग्रता | One point ~ एक अङ्क | A coin ~ सिक्का
“Smash” means... ~ “स्म्यास” को अर्थ के हो? |badminton| A hard downward hit ~ जोडले तल हान्नु | A soft drop ~ बिस्तारै खसाल्नु | A serve ~ सर्भिस
Which shot falls just over the net? ~ जालको ठिक पारि खस्ने सट कुन हो? |badminton| Drop shot ~ ड्रप सट | Clear ~ क्लियर | Smash ~ स्म्यास
You know the shuttle touched your racket but the judge missed it. You... ~ सटल तिम्रो र्‍याकेटमा लाग्यो तर निर्णायकले देखेनन्। के गर्ने? || Tell the truth ~ साँचो भन्ने | Stay silent ~ चुप बस्ने | Smile ~ मुस्कुराउने`}),
wk('Gymnastics and exercise with music ~ जिम्नास्टिक र पीटी','Tight tummy, pointed toes, soft landing. ~ पेट कसिलो, औँला तन्किएको, नरम अवतरण।','person-cartwheeling',{s:`
Which one is a balance? ~ सन्तुलन अभ्यास कुन हो? | Headstand ~ हेडस्ट्यान्ड, Frog stand ~ फ्रग स्ट्यान्ड, Arabesque ~ अराबेस्क | You hold it still. ~ स्थिर राखिन्छ।
Which one is a rolling or turning skill? ~ गुड्ने वा घुम्ने सिप कुन हो? | Dive roll ~ डाइभ रोल, Backward roll ~ पछाडि गुड्ने, Round-off ~ राउन्ड अफ | The body turns over. ~ शरीर घुम्छ।
Which one is a vault skill? ~ भल्टको सिप कुन हो? | Straddle vault ~ स्ट्र्याडल भल्ट, Through vault ~ थ्रु भल्ट | You go over a box or horse. ~ बाकस वा हर्समाथिबाट नाघिन्छ।`,f:`
Who stands beside a learner on a new skill? ~ नयाँ सिप सिक्दा छेउमा को उभिन्छ? || Spotter (helper) ~ सहयोगी (स्पटर) | Photographer ~ फोटोग्राफर | Goalkeeper ~ गोलरक्षक
PT exercises to music are counted in... ~ सङ्गीतसँगको पीटी कतिको गन्तीमा गरिन्छ? |musical-notes| 8 | 3 | 11
Which part must never take your weight in a roll? ~ गुड्दा शरीरको भार कहाँ पर्नु हुँदैन? || Neck ~ घाँटी | Shoulders ~ काँध | Back ~ ढाड
Lezim is an exercise with a... ~ लेजिम के लिएर गरिने अभ्यास हो? || Small frame with metal discs ~ झ्याली भएको सानो फ्रेम | Football ~ फुटबल | Racket ~ र्‍याकेट
Dumb-bells are held in the... ~ डम्बल केमा समातिन्छ? |person-lifting-weights| Hands ~ हातमा | Teeth ~ दाँतमा | Feet ~ खुट्टामा
In a pyramid the strongest go... ~ पिरामिडमा बलियो खेलाडी कहाँ बस्छन्? || At the bottom ~ तल | At the top ~ माथि | Outside ~ बाहिर`}),
wk('Yoga for body and mind ~ शरीर र मनका लागि योग','Asana for the body, pranayama for breath, dhyana for the mind. ~ शरीरलाई आसन, सासलाई प्राणायाम, मनलाई ध्यान।','person-in-lotus-position',{m:[pairs([['Surya Namaskar','सूर्य नमस्कार',['12 poses in a flow','12 चरणको अभ्यास']],['Vajrasana','वज्रासन',['Can be done after a meal','खानापछि गर्न मिल्ने']],['Sarvangasana','सर्वाङ्गासन',['Standing on the shoulders','काँधको बलमा उभिने']],['Paschimottanasana','पश्चिमोत्तानासन',['Bend forward to the toes','बसेर औँला छुने']],['Shavasana','शवासन',['Lying still to rest','सुतेर आराम गर्ने']],['Garudasana','गरुडासन',['Arms and legs wrapped','हातखुट्टा बेर्ने']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`,'person-in-lotus-position')],f:`
Quick strong out-breaths from the tummy are... ~ पेटबाट छिटो छिटो सास फाल्नु के हो? || Kapalbhati ~ कपालभाती | Bhramari ~ भ्रामरी | Shavasana ~ शवासन
Sitting quietly and watching the breath is... ~ शान्त बसी सासमा ध्यान दिनु के हो? || Meditation ~ ध्यान | Sprinting ~ दौड | Debating ~ वादविवाद
International Yoga Day is on... ~ अन्तर्राष्ट्रिय योग दिवस कहिले हो? |calendar| 21 June ~ जुन 21 | 7 April ~ अप्रिल 7 | 10 December ~ डिसेम्बर 10
Who first wrote the Yoga Sutras? ~ योगसूत्र कसले लेखे? |scroll| Patanjali ~ पतञ्जलि | Araniko ~ अरनिको | Newton ~ न्युटन
During a backward bend you usually... ~ पछाडि झुक्दा प्रायः सास के गर्ने? || Breathe in ~ तान्ने | Hold and push ~ रोकेर बल गर्ने | Shout ~ कराउने
A pose hurts your knee. You... ~ आसन गर्दा घुँडा दुख्यो। के गर्ने? || Come out slowly ~ बिस्तारै छोड्ने | Push harder ~ झन् बल गर्ने | Bounce ~ उफ्रने`}),
wk('Colour and composition ~ रङ र संयोजन','Balance, contrast, rhythm, focus. ~ सन्तुलन, विरोधाभास, लय, केन्द्रबिन्दु।','artist-palette',{m:[pairs([['Yellow and violet','पहेँलो र बैजनी',['Complementary colours','परिपूरक रङ']],['Blue, blue-green, green','नीलो, नीलो हरियो, हरियो',['Neighbour (analogous) colours','छिमेकी रङ']],['Light to dark blue only','हलुकादेखि गाढा नीलो मात्र',['One-colour (monochrome)','एकवर्णी रङ']],['Red, yellow and blue','रातो, पहेँलो र नीलो',['Primary colours','प्राथमिक रङ']]],a=>`${a}: what kind of set is this?`,a=>`${a}: यो कस्तो समूह हो?`,'artist-palette')],f:`
How bright or dull a colour is, is its... ~ रङ कति चम्किलो वा फिका छ भन्ने गुण के हो? || Intensity ~ तीव्रता | Weight ~ तौल | Pitch ~ तीक्ष्णता
How light or dark a colour is, is its... ~ रङ कति उज्यालो वा अँध्यारो छ भन्ने गुण के हो? || Value ~ मान (भ्यालु) | Length ~ लम्बाइ | Beat ~ मात्रा
The part of a picture you look at first is the... ~ चित्रमा सबैभन्दा पहिले आँखा जाने ठाउँ के हो? |framed-picture| Focal point ~ केन्द्रबिन्दु | Margin ~ किनारा | Signature ~ हस्ताक्षर
The rule of thirds places the subject... ~ तिहाइ नियममा मुख्य वस्तु कहाँ राखिन्छ? |camera| Off the centre ~ बिचबाट अलि छेउमा | Outside the frame ~ फ्रेमबाहिर | Upside down ~ उल्टो
A picture of fruit and pots is a... ~ फलफूल र भाँडाको चित्र के हो? |amphora| Still life ~ स्थिर चित्र | Portrait ~ व्यक्तिचित्र | Landscape ~ दृश्यचित्र
Letting wet colours run together is... ~ भिजेको रङ आपसमा मिसिन दिनु के हो? |droplet| Wet on wet ~ भिजेकोमा भिजेको विधि | Hatching ~ ह्याचिङ | Carving ~ कुँदाइ
Mixing both opposite colours gives a... ~ दुई विपरीत रङ मिसाउँदा कस्तो रङ आउँछ? || Brown or grey ~ खैरो वा खरानी | Bright pink ~ चम्किलो गुलाबी | Pure white ~ सेतो
Repeating shapes and gaps in a picture gives... ~ आकार र खाली ठाउँ दोहोरिँदा के आउँछ? || Rhythm ~ लय | Shadow ~ छाया | Noise ~ हल्ला`}),
wk('Perspective and people ~ परिप्रेक्ष्य र मानव चित्र','Eyes sit halfway down the head. ~ आँखा टाउकोको ठिक बिचमा पर्छन्।','pencil',{f:`
On a face, the eyes are placed... ~ अनुहारमा आँखा कहाँ पर्छन्? |eye| Halfway down the head ~ टाउकोको आधामा | At the very top ~ सबैभन्दा माथि | Near the chin ~ चिउँडोनजिक
The bottom of the nose is about... ~ नाकको फेद करिब कहाँ पर्छ? |nose| Halfway from eyes to chin ~ आँखा र चिउँडोको बिचमा | On the forehead ~ निधारमा | Below the mouth ~ मुखमुनि
The ears usually line up with... ~ कान प्रायः कहाँदेखि कहाँसम्म पर्छ? |ear| Eyes and nose ~ आँखादेखि नाकसम्म | Hair and hat ~ कपालदेखि टोपीसम्म | Chin and neck ~ चिउँडोदेखि घाँटीसम्म
A road that goes straight away has how many vanishing points? ~ सिधै टाढा जाने बाटोमा कति लोप बिन्दु हुन्छ? |motorway| 1 | 2 | 5
A house seen from its corner needs how many vanishing points? ~ कुनाबाट देखिने घरलाई कति लोप बिन्दु चाहिन्छ? |house| 2 | 1 | 0
A box seen from above shows its... ~ माथिबाट हेर्दा बाकसको के देखिन्छ? |package| Top ~ माथिल्लो भाग | Bottom ~ तल्लो भाग | Inside only ~ भित्र मात्र
A circle seen from the side looks like an... ~ छेउबाट हेर्दा वृत्त कस्तो देखिन्छ? |hot-beverage| Ellipse ~ दीर्घवृत्त | Square ~ वर्ग | Triangle ~ त्रिभुज
Far hills in a painting look... ~ चित्रमा टाढाका पहाड कस्ता हुन्छन्? |mountain| Paler and bluer ~ हलुका र नीला | Darker and sharper ~ गाढा र प्रस्ट | Bigger ~ ठुला
Shading that follows the round form shows... ~ गोलो आकारअनुसारको छायाले के देखाउँछ? || Volume ~ आयतन (ठोसपन) | Price ~ मूल्य | Speed ~ वेग
A funny drawing with big features is a... ~ अङ्ग ठुलो पारी हँसाउने चित्र के हो? || Caricature ~ व्यङ्ग्यचित्र | Blueprint ~ नक्सा | Still life ~ स्थिर चित्र
To show a running person, bend the... ~ दौडेको मान्छे देखाउन के खुम्च्याउने? |person-running| Elbows and knees ~ कुहिनो र घुँडा | Ears ~ कान | Neck only ~ घाँटी मात्र
A painting of the artist by the artist is a... ~ कलाकारले आफ्नै बनाएको चित्र के हो? |mirror| Self-portrait ~ आत्मचित्र | Landscape ~ दृश्यचित्र | Poster ~ पोस्टर`}),
wk('Design, letters and prints ~ डिजाइन, अक्षर र छपाइ','Plan small, test, then make big. ~ सानोमा योजना, जाँच, अनि ठुलो।','framed-picture',{f:`
Small quick plans of a design are... ~ डिजाइनका ससाना छिटा योजना के हुन्? |pencil| Thumbnails ~ थम्बनेल स्केच | Certificates ~ प्रमाणपत्र | Frames ~ फ्रेम
The style of the letters is the... ~ अक्षरको शैलीलाई के भनिन्छ? || Font ~ फन्ट | Fold ~ पट्याइ | Frame ~ फ्रेम
Which one is a good logo? ~ राम्रो लोगो कस्तो हुन्छ? || Simple and easy to remember ~ सरल र सम्झन सजिलो | Full of tiny text ~ साना अक्षर भरिएको | Different each day ~ दिनैपिच्छे फरक
Printing through a fine mesh is... ~ मसिनो जालीबाट छाप्नु के हो? |t-shirt| Screen printing ~ स्क्रिन प्रिन्ट | Weaving ~ बुनाइ | Casting ~ ढलाई
Batik keeps dye out with... ~ बाटिकमा रङ रोक्न के लगाइन्छ? |candle| Wax ~ मैन | Glue only ~ गम मात्र | Salt ~ नुन
In a two-colour print you need... ~ दुई रङको छापका लागि के चाहिन्छ? || Two blocks lined up well ~ मिलाएर राखेका दुई ठप्पा | One wet hand ~ एक भिजेको हात | No plan ~ योजना नचाहिने
Which script is written from the top line down? ~ माथिको रेखा (डिको) बाट झुन्डिने लिपि कुन हो? || Devanagari ~ देवनागरी | Roman ~ रोमन | Morse ~ मोर्स
Empty space round text makes it... ~ अक्षरवरिपरि खाली ठाउँले के गर्छ? || Easier to read ~ पढ्न सजिलो | Louder ~ चर्को | Heavier ~ गह्रौँ
A picture that needs no words, like a toilet sign, is a... ~ शब्दविना बुझिने चिह्न के हो? |restroom| Pictogram ~ चित्रसङ्केत | Paragraph ~ अनुच्छेद | Proverb ~ उखान
Copying another artist’s work and signing it is... ~ अरूको कला आफ्नो भन्नु के हो? || Wrong ~ गलत | Clever ~ बाठो काम | Practice ~ अभ्यास
A cover for a school magazine must show... ~ विद्यालयको पत्रिकाको आवरणमा के हुनुपर्छ? |newspaper| Name and issue date ~ नाम र प्रकाशन मिति | Exam answers ~ परीक्षाको उत्तर | A bill ~ बिल
Which pair is hardest to read? ~ पढ्न सबैभन्दा गाह्रो जोडी कुन हो? || Red on green ~ हरियोमा रातो | Black on white ~ सेतोमा कालो | White on blue ~ नीलोमा सेतो`}),
wk('Sculpture and handcraft ~ मूर्तिकला र हस्तकला','Wedge the clay, join with slip, dry slowly. ~ माटो मुछ, लेदोले जोड, बिस्तारै सुकाऊ।','amphora',{m:[pairs([['Coil pot','कोइल भाँडो',['Ropes of clay','माटाका लामा डोरी']],['Pinch pot','पिन्च भाँडो',['A ball pressed with the thumb','बुढी औँलाले थिचिएको डल्लो']],['Slab box','स्ल्याब बाकस',['Flat sheets of clay','माटाका चेप्टा पाता']],['Wheel pot','चक्रको भाँडो',['Spinning clay','घुमिरहेको माटो']]],a=>`${a}: what is it made from?`,a=>`${a} केबाट बनाइन्छ?`,'amphora')],f:`
Wet clay used as glue is... ~ माटो टाँस्ने पातलो माटोलाई के भनिन्छ? || Slip ~ स्लिप (लेदो) | Glaze ~ ग्लेज | Sand ~ बालुवा
Why press air out of clay? ~ माटोबाट हावा किन निकाल्ने? || Air can burst it in the kiln ~ भट्टीमा फुट्न सक्छ | Air is dirty ~ हावा फोहोर हुन्छ | To add colour ~ रङ थप्न
The oven for clay is a... ~ माटो पोल्ने भट्टीलाई के भनिन्छ? |fire| Kiln ~ भट्टी (किल्न) | Loom ~ तान | Lathe ~ खराद
The shiny coat on pots is... ~ भाँडाको चम्किलो लेपलाई के भनिन्छ? || Glaze ~ ग्लेज | Slip ~ स्लिप | Wax ~ मैन
A tool for weaving cloth is a... ~ कपडा बुन्ने साधन के हो? |thread| Loom (tan) ~ तान | Kiln ~ भट्टी | Chisel ~ छिनो
Threads that run lengthwise on a loom are the... ~ तानमा लामो दिशामा बस्ने धागो के हो? |thread| Warp ~ ताना | Weft ~ बाना | Wool ~ ऊन
Radi and pakhi are made from... ~ राडी पाखी केबाट बनाइन्छ? |ewe| Sheep’s wool ~ भेडाको ऊन | Bamboo ~ बाँस | Glass ~ काँच
Doko, nanglo and dalo are made from... ~ डोको, नाङ्लो र डालो केबाट बनाइन्छ? || Bamboo ~ बाँस | Clay ~ माटो | Metal ~ धातु`}),
wk('Notes, raga and tala ~ स्वर, राग र ताल','Teental 16, jhaptal 10, rupak 7, dadra 6. ~ तीनताल 16, झपताल 10, रूपक 7, दादरा 6।','musical-notes',{m:[
 ()=>{const L=[[['Teental','तीनताल'],16],[['Jhaptal','झपताल'],10],[['Rupak','रूपक'],7],[['Dadra','दादरा'],6],[['Kaharwa','कहरवा'],8],[['Ektal','एकताल'],12]],[a,b]=pick(L);return q([`How many beats has ${a[0]}?`,`${a[1]}मा कति मात्रा हुन्छन्?`],b,shuf(L.map(x=>x[1]).filter(x=>x!==b)).slice(0,2),[[`${a[0]}: ${b} beats.`,`${a[1]}: ${b} मात्रा।`]],'drum')},
 ()=>{const [b,p]=pick([[16,4],[10,4],[12,6],[8,2],[6,2]]),k=R(2,5);return n([`A tala has ${b} beats. You play ${k} rounds at double speed. How many strokes?`,`${b} मात्राको ताल दोब्बर लयमा ${k} आवर्तन बजाउँदा कति बोल?`],b*2*k,[b,2],[`${b} × 2 × ${k} = ${b*2*k}`],'drum')}],f:`
A set of notes with rules and a mood is a... ~ नियम र भाव भएको स्वरसमूह के हो? || Raga ~ राग | Tala ~ ताल | Mask ~ मुकुन्डो
How many notes at least does a raga need? ~ रागमा कम्तीमा कति स्वर चाहिन्छ? || 5 | 2 | 3
A raga with all seven notes is... ~ सातै स्वर भएको राग कुन जातिको हो? || Sampurna ~ सम्पूर्ण | Audav ~ औडव | Shadav ~ षाडव
A raga with five notes is... ~ पाँच स्वर भएको राग कुन जातिको हो? || Audav ~ औडव | Sampurna ~ सम्पूर्ण | Shadav ~ षाडव
Going up the notes is... ~ स्वर माथि चढ्दै जानु के हो? || Aaroha ~ आरोह | Avaroha ~ अवरोह | Sam ~ सम
Coming down the notes is... ~ स्वर तल झर्दै आउनु के हो? || Avaroha ~ अवरोह | Aaroha ~ आरोह | Tali ~ ताली
Slow speed in music is... ~ सङ्गीतमा ढिलो गतिलाई के भनिन्छ? || Vilambit laya ~ विलम्बित लय | Drut laya ~ द्रुत लय | Madhya laya ~ मध्य लय
Fast speed in music is... ~ सङ्गीतमा छिटो गतिलाई के भनिन्छ? || Drut laya ~ द्रुत लय | Vilambit laya ~ विलम्बित लय | Madhya laya ~ मध्य लय
The most important note of a raga is the... ~ रागको सबैभन्दा प्रमुख स्वर के हो? || Vadi ~ वादी | Vivadi ~ विवादी | Khali ~ खाली`}),
wk('Songs, instruments and dance ~ गीत, बाजा र नृत्य','String, wind, skin, solid: four families. ~ तत्, सुषिर, अवनद्ध, घन: चार परिवार।','woman-dancing',{s:`
Which one is a string instrument? ~ तार बाजा (तत्) कुन हो? | Sarangi ~ सारङ्गी, Sitar ~ सितार, Tungna ~ टुङ्ना | Strings make the sound. ~ तारले ध्वनि निकाल्छ।
Which one is a wind instrument? ~ फुकेर बजाउने (सुषिर) कुन हो? | Bansuri ~ बाँसुरी, Sanai ~ सनई, Narsingha ~ नरसिङ्गा | You blow it. ~ यो फुकेर बजाइन्छ।
Which one is a skin drum? ~ छाला मोरेको (अवनद्ध) कुन हो? | Madal ~ मादल, Damaha ~ दमाहा, Tabala ~ तबला | You hit a stretched skin. ~ तन्किएको छालामा हिर्काइन्छ।
Which one is a solid instrument? ~ ठोस धातु बाजा (घन) कुन हो? | Jhyali ~ झ्याली, Bell ~ घण्टी, Manjira ~ मुजुरा | The whole body rings. ~ पूरै शरीर बज्छ।`,m:[pairs([['Dhan nach','धान नाच',['Limbu','लिम्बु']],['Sorathi','सोरठी',['Gurung and Magar','गुरुङ र मगर']],['Tamang Selo','तामाङ सेलो',['Tamang','तामाङ']],['Jhijhiya','झिझिया',['Maithil','मैथिल']],['Sakhiya','सखिया',['Tharu','थारू']],['Dhimay dance','धिमे नाच',['Newar','नेवार']]],a=>`${a}: whose dance or song is it?`,a=>`${a} कुन समुदायको हो?`,'woman-dancing')],f:`
In Jhijhiya, dancers carry on their heads... ~ झिझिया नाच्दा टाउकोमा के राखिन्छ? || Pots with lamps ~ दियो बालेको घैँटो | Books ~ किताब | Umbrellas ~ छाता
Hand signs in classical dance are... ~ शास्त्रीय नृत्यमा हातका सङ्केतलाई के भनिन्छ? || Mudra ~ मुद्रा | Matra ~ मात्रा | Raga ~ राग`}),
wk('Theatre, film and voice ~ नाटक, चलचित्र र आवाज','Story, conflict, climax, end. ~ कथा, द्वन्द्व, चरमोत्कर्ष, अन्त्य।','performing-arts',{m:[pairs([['Tragedy','दुःखान्त',['Ends in sorrow','अन्त्यमा दुःख']],['Comedy','सुखान्त',['Ends happily and makes us laugh','हँसाउने र अन्त्यमा सुख']],['Mime','मूक नाटक',['No words at all','शब्द नहुने']],['Street play','सडक नाटक',['Shown in open public places','खुला सार्वजनिक ठाउँमा']],['Musical play','गीतिनाटक',['Told in songs','गीतमा भनिने']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`,'performing-arts')],f:`
The most exciting point of a play is the... ~ नाटकको सबैभन्दा रोमाञ्चक बिन्दु के हो? || Climax ~ चरमोत्कर्ष | Curtain ~ पर्दा | Ticket ~ टिकट
Which film shot shows only a face? ~ अनुहार मात्र देखाउने दृश्य कुन हो? |camera| Close-up ~ क्लोज अप | Long shot ~ लङ सट | Aerial shot ~ हवाई दृश्य
Which film shot shows a whole village? ~ पूरै गाउँ देखाउने दृश्य कुन हो? |camera| Long shot ~ लङ सट | Close-up ~ क्लोज अप | Insert ~ इन्सर्ट
A written film with scenes and talk is a... ~ दृश्य र संवाद लेखिएको चलचित्रको लेखाइ के हो? |clapper-board| Screenplay ~ पटकथा | Receipt ~ रसिद | Poster ~ पोस्टर
Which writer is called the king of Nepali drama? ~ नेपाली नाट्य सम्राट् कसलाई भनिन्छ? |performing-arts| Bal Krishna Sama ~ बालकृष्ण सम | Bhupi Sherchan ~ भूपि शेरचन | Ambar Gurung ~ अम्बर गुरुङ
What was the first Nepali feature film made in Nepal? ~ नेपालमा बनेको पहिलो कथानक चलचित्र कुन हो? |clapper-board| Aama ~ आमा | Saino ~ साइनो | Kagbeni ~ कागबेनी
Facing the audience while speaking helps them... ~ दर्शकतिर फर्केर बोल्दा के हुन्छ? || Hear and see you ~ प्रस्ट सुनिन्छ र देखिन्छ | Sleep ~ निद्रा लाग्छ | Leave ~ उठेर जान्छन्
A practice in full costume is a... ~ पहिरनसहितको अभ्यास के हो? || Dress rehearsal ~ वेशभूषासहित पूर्वाभ्यास | First reading ~ पहिलो वाचन | Audition ~ अडिसन
Someone forgets a line on stage. You... ~ मञ्चमा साथीले संवाद बिर्सियो। के गर्ने? || Help with a hint and go on ~ सङ्केत दिई अघि बढ्ने | Laugh ~ हाँस्ने | Stop the play ~ नाटक रोक्ने`})
];
}
