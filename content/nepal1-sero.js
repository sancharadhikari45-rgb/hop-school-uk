/* NEPAL CLASS 1 HAMRO SEROFERO (science, health, society and the arts together), a whole school year: 32 weeks, five lessons in every week.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(101,'sero');
COURSE[101].sero = [
/* ---- first term ---- */
wk('This is me ~ यो म हुँ','I have a name, an age and things I like. ~ मेरो नाम, उमेर र मन पर्ने कुरा छन्।','child',{s:`
Which one tells about me? ~ मेरो बारेमा बताउने कुन हो? | My name ~ मेरो नाम, My age ~ मेरो उमेर, My birthday ~ मेरो जन्मदिन, My home ~ मेरो घर | It is about me. ~ यो मेरो बारेमा हो।
Which one is a feeling? ~ मनको भाव कुन हो? | Happy ~ खुसी, Sad ~ दुःखी, Angry ~ रिस, Afraid ~ डर | We feel it inside. ~ यो हामी मनमा थाहा पाउँछौँ।`,f:`
How does this face feel? ~ यो अनुहार कस्तो छ? |grinning-face| Happy ~ खुसी | Sad ~ दुःखी | Angry ~ रिसाएको
How does this face feel? ~ यो अनुहार कस्तो छ? |crying-face| Sad ~ दुःखी | Happy ~ खुसी | Sleepy ~ निद्रा लागेको
How does this face feel? ~ यो अनुहार कस्तो छ? |angry-face| Angry ~ रिसाएको | Happy ~ खुसी | Sleepy ~ निद्रा लागेको
I am lost in a shop. I tell... ~ म पसलमा हराएँ। म कसलाई भन्छु? || A shop worker or police ~ पसले वा प्रहरीलाई | Nobody ~ कसैलाई भन्दिनँ | A cat ~ बिरालोलाई
I am sad. I can... ~ म दुःखी छु। म... || Tell my family ~ परिवारलाई भन्छु | Hit a friend ~ साथीलाई पिट्छु | Break a toy ~ खेलौना फुटाउँछु
Are all children the same? ~ के सबै बच्चा उस्तै हुन्छन्? || No, and all are special ~ होइन, सबै खास छन् | Yes, in everything ~ हो, सबै कुरामा उस्तै | Only boys are special ~ केटा मात्र खास हुन्`}),
wk('My family ~ मेरो परिवार','We love and respect everyone at home. ~ घरमा सबैलाई माया र आदर गर्छौँ।','people-hugging',{s:`
Who is older than me? ~ मभन्दा जेठो को हो? | Mother ~ आमा, Father ~ बुबा, Grandmother ~ हजुरआमा, Grandfather ~ हजुरबुबा | They were born before me. ~ उहाँहरू मभन्दा पहिले जन्मनुभयो।
What shows love at home? ~ घरमा माया देखाउने काम कुन हो? | Hugging ~ अँगालो मार्नु, Sharing food ~ बाँडेर खानु, Helping ~ सघाउनु | It makes the family happy. ~ यसले परिवार खुसी हुन्छ।`,f:`
Who is this? ~ यो को हो? |baby| Baby ~ शिशु | Grandfather ~ हजुरबुबा | Uncle ~ काका
Who is this? ~ यो को हो? |old-woman| Grandmother ~ हजुरआमा | Baby ~ शिशु | Brother ~ भाइ
My mother’s mother is my... ~ मेरी आमाकी आमा मेरी को हुनुहुन्छ? |old-woman| Grandmother ~ हजुरआमा | Sister ~ बहिनी | Aunt ~ काकी
My father’s brother is my... ~ मेरो बुबाको भाइ मेरो को हुनुहुन्छ? || Uncle ~ काका | Grandfather ~ हजुरबुबा | Baby ~ शिशु
A baby is sleeping. We... ~ शिशु सुतेको छ। हामी... |baby| Stay quiet ~ चुप लाग्छौँ | Shout ~ कराउँछौँ | Beat a drum ~ ढोल बजाउँछौँ
Grandfather is speaking. We... ~ हजुरबुबा बोल्दै हुनुहुन्छ। हामी... |old-man| Listen ~ सुन्छौँ | Run away ~ भाग्छौँ | Close our ears ~ कान थुन्छौँ
Who works at home? ~ घरमा काम कसले गर्छ? |house| Everyone ~ सबैले | Only mother ~ आमाले मात्र | Nobody ~ कसैले गर्दैन`}),
wk('My things ~ मेरा सामान','Use it with care. Put it back. ~ जोगाएर चलाऊ। ठाउँमै राख।','backpack',{s:`
Which thing is for school? ~ विद्यालयमा चाहिने सामान कुन हो? | Book ~ किताब, Pencil ~ सिसाकलम, Bag ~ झोला, Eraser ~ इरेजर | We use it to learn. ~ यो पढ्न चाहिन्छ।
Which thing do we use to eat? ~ खाँदा चाहिने सामान कुन हो? | Plate ~ थाल, Spoon ~ चम्चा, Bowl ~ कचौरा | We eat with it. ~ यसमा खान्छौँ।
Which thing do we play with? ~ खेल्ने सामान कुन हो? | Ball ~ बल, Doll ~ पुतली, Kite ~ चङ्गा | It is for play. ~ यो खेल्नका लागि हो।`,f:`
After reading, I put my book... ~ पढेपछि किताब... |closed-book| On the shelf ~ दराजमा राख्छु | In water ~ पानीमा राख्छु | On the road ~ बाटोमा राख्छु
I want my friend’s pencil. First I... ~ मलाई साथीको सिसाकलम चाहियो। पहिले म... |pencil| Ask ~ सोध्छु | Take it ~ लिन्छु | Hide it ~ लुकाउँछु
I find a toy that is not mine. I... ~ अरूको खेलौना भेटेँ। म... |teddy-bear| Give it back ~ फिर्ता दिन्छु | Keep it ~ आफैँ राख्छु | Break it ~ फुटाउँछु
My shoes go... ~ जुत्ता कहाँ राख्छु? |running-shoe| By the door ~ ढोकानजिक | On the bed ~ ओछ्यानमा | On the plate ~ थालमा`}),
wk('Helping at home ~ घरमा सहयोग','Small hands can do small jobs. ~ साना हातले साना काम गर्न सक्छन्।','broom',{s:`
Which job can I do? ~ म गर्न सक्ने काम कुन हो? | Pick up my toys ~ खेलौना उठाउनु, Fold a towel ~ रुमाल पट्याउनु, Water a plant ~ बिरुवामा पानी हाल्नु, Bring a spoon ~ चम्चा ल्याउनु | It is safe and small. ~ यो सानो र सुरक्षित काम हो।
Which job is not for children? ~ बच्चाले गर्न नहुने काम कुन हो? | Light the stove ~ चुलो बाल्नु, Cut with a big knife ~ ठुलो चक्कुले काट्नु, Fix a wire ~ बिजुलीको तार बनाउनु | It can hurt us. ~ यसले चोट लाग्न सक्छ।`,f:`
We sweep with a... ~ हामी केले बढार्छौँ? |broom| Broom ~ कुचोले | Spoon ~ चम्चाले | Book ~ किताबले
Mother is tired. I... ~ आमा थाक्नुभयो। म... || Help her ~ सघाउँछु | Make noise ~ हल्ला गर्छु | Drop rubbish ~ फोहोर फाल्छु
Who picks up my toys? ~ मेरो खेलौना कसले उठाउँछ? |teddy-bear| I do ~ म आफैँ | The dog ~ कुकुरले | Nobody ~ कसैले उठाउँदैन
Water spilled. I... ~ पानी पोखियो। म... |droplet| Wipe it ~ पुछ्छु | Jump in it ~ त्यसमा उफ्रन्छु | Walk away ~ हिँड्छु
Boys and girls both... ~ केटा र केटी दुवैले... || Help at home ~ घरमा सघाउँछन् | Never help ~ कहिल्यै सघाउँदैनन् | Only sleep ~ सुत्छन् मात्र
Who needs help at home the most? ~ घरमा धेरै सहयोग कसलाई चाहिन्छ? || A sick or old person ~ बिरामी वा वृद्धलाई | A chair ~ कुर्सीलाई | A strong uncle ~ बलियो काकालाई`}),
wk('My body ~ मेरो शरीर','Head, hands, legs, eyes, ears, nose. ~ टाउको, हात, खुट्टा, आँखा, कान, नाक।','raised-hand',{f:`
What do we see with? ~ हामी केले हेर्छौँ? |eye| Eyes ~ आँखाले | Ears ~ कानले | Hands ~ हातले
What do we hear with? ~ हामी केले सुन्छौँ? |ear| Ears ~ कानले | Eyes ~ आँखाले | Feet ~ खुट्टाले
What do we smell with? ~ हामी केले सुँघ्छौँ? |nose| Nose ~ नाकले | Mouth ~ मुखले | Knee ~ घुँडाले
What do we taste with? ~ स्वाद केले लिन्छौँ? |tongue| Tongue ~ जिब्रोले | Hair ~ कपालले | Ears ~ कानले
What do we chew with? ~ हामी केले चपाउँछौँ? |tooth| Teeth ~ दाँतले | Nose ~ नाकले | Fingers ~ औँलाले
What do we walk with? ~ हामी केले हिँड्छौँ? |leg| Legs ~ खुट्टाले | Arms ~ पाखुराले | Head ~ टाउकोले
What do we write with? ~ लेख्न कुन अङ्ग चाहिन्छ? |pencil| Hand ~ हात | Foot ~ खुट्टा | Ear ~ कान
How many eyes do we have? ~ हाम्रा कति ओटा आँखा छन्? |eyes| 2 | 1 | 4
How many fingers are on one hand? ~ एउटा हातमा कति औँला छन्? |raised-hand| 5 | 10 | 3
How many noses do we have? ~ हाम्रो कति ओटा नाक छ? |nose| 1 | 2 | 5
What grows on the head? ~ टाउकोमा के उम्रन्छ? || Hair ~ कपाल | Teeth ~ दाँत | Leaves ~ पात
Which part is this? ~ यो कुन अङ्ग हो? |foot| Foot ~ खुट्टा | Hand ~ हात | Nose ~ नाक
Which part is this? ~ यो कुन अङ्ग हो? |ear| Ear ~ कान | Eye ~ आँखा | Mouth ~ मुख
What covers our whole body? ~ हाम्रो पुरै शरीर केले ढाक्छ? || Skin ~ छालाले | Nails ~ नङले | Teeth ~ दाँतले
Where is the knee? ~ घुँडा कहाँ हुन्छ? || On the leg ~ खुट्टामा | On the face ~ अनुहारमा | On the hand ~ हातमा`}),
wk('Clean and healthy ~ सफा र स्वस्थ','Wash your hands with soap. ~ साबुनले हात धोऊ।','soap',{s:`
Which one keeps us clean? ~ हामीलाई सफा राख्ने कुन हो? | Soap ~ साबुन, Toothbrush ~ दाँत माझ्ने ब्रुस, Comb ~ काइँयो, Nail cutter ~ नङ काट्ने | We use it to stay clean. ~ यो सफा रहन चाहिन्छ।
Which one makes us dirty? ~ हामीलाई फोहोर बनाउने कुन हो? | Mud ~ हिलो, Dust ~ धुलो, Smoke ~ धुवाँ | We wash it off. ~ यो धोएर हटाउँछौँ।`,f:`
When do we wash hands? ~ हात कहिले धुन्छौँ? |soap| Before eating ~ खानुअघि | Only in Dashain ~ दसैँमा मात्र | Never ~ कहिल्यै धुँदैनौँ
After the toilet we... ~ शौचालयपछि हामी... |toilet| Wash with soap ~ साबुनले हात धुन्छौँ | Eat at once ~ तुरुन्तै खान्छौँ | Sleep ~ सुत्छौँ
We brush our... ~ हामी के माझ्छौँ? |toothbrush| Teeth ~ दाँत | Hair ~ कपाल | Ears ~ कान
How many times a day do we brush? ~ दिनमा कति पटक दाँत माझ्छौँ? |toothbrush| 2 | 0 | 9
Long nails hold... ~ लामो नङमा के बस्छ? || Dirt ~ मयल | Milk ~ दुध | Books ~ किताब
My nose is running. I use a... ~ मेरो सिँगान बग्यो। म केले पुछ्छु? |nose| Clean cloth ~ सफा रुमालले | Friend’s shirt ~ साथीको कमिजले | Book ~ किताबले
After I blow my nose, I... ~ नाक सफा गरेपछि म... |nose| Wash my hands ~ हात धुन्छु | Eat rice ~ भात खान्छु | Touch a friend ~ साथीलाई छुन्छु`}),
wk('Sit, stand and move ~ बसौँ, उभिऔँ, चलौँ','Sit up straight. Run and play every day. ~ सिधा बस। दिनदिनै खेल।','person-running',{s:`
Which one moves the body a lot? ~ शरीर धेरै चल्ने काम कुन हो? | Running ~ दौडनु, Jumping ~ उफ्रनु, Dancing ~ नाच्नु, Climbing ~ चढ्नु | Our heart beats fast. ~ मुटु छिटो चल्छ।
Which one is quiet rest? ~ शान्त आराम कुन हो? | Sleeping ~ सुत्नु, Lying down ~ पल्टिनु, Sitting still ~ चुपचाप बस्नु | The body rests. ~ शरीरले आराम पाउँछ।`,f:`
How do we sit to read? ~ पढ्दा कसरी बस्छौँ? |open-book| Back straight ~ ढाड सिधा पारेर | Upside down ~ उल्टो भएर | On the book ~ किताबमाथि
When do we sleep? ~ हामी कहिले सुत्छौँ? |crescent-moon| At night ~ राति | At lunch ~ खाजा खाने बेला | In class ~ कक्षामा
We walk in a line... ~ लाइनमा कसरी हिँड्छौँ? || One behind another ~ एकपछि अर्को | All pushing ~ सबै धकेल्दै | Lying down ~ सुतेर
We stand on one leg for... ~ एउटा खुट्टाले उभिँदा के सिक्छौँ? || Balance ~ सन्तुलन | Cooking ~ पकाउन | Writing ~ लेख्न
We play running games in the... ~ दौडने खेल कहाँ खेल्छौँ? || Playground ~ मैदानमा | Road ~ सडकमा | Kitchen ~ भान्छामा`}),
wk('Food I eat ~ मेरो खाना','Eat fruit, vegetables, dal and rice. ~ फलफूल, तरकारी, दाल र भात खाऊ।','cooked-rice',{s:`
Which one is good for me every day? ~ दिनदिनै खान राम्रो कुन हो? | Dal and rice ~ दाल भात, Fruit ~ फलफूल, Green vegetables ~ हरियो तरकारी, Milk ~ दुध | It makes us strong. ~ यसले बलियो बनाउँछ।
Which one should I eat only a little? ~ थोरै मात्र खानुपर्ने कुन हो? | Sweets ~ मिठाई, Chips ~ चिप्स, Fizzy drink ~ कोक | Too much harms teeth and health. ~ धेरै खाँदा दाँत र स्वास्थ्य बिग्रन्छ।`,f:`
Which one can we eat raw? ~ काँचै खान मिल्ने कुन हो? |red-apple| Washed apple ~ धोएको स्याउ | Potato ~ आलु | Rice ~ चामल
Which one must be cooked? ~ पकाएर खानुपर्ने कुन हो? |cooking| Rice ~ चामल | Banana ~ केरा | Cucumber ~ काँक्रो
Before eating fruit we... ~ फलफूल खानुअघि हामी... |red-apple| Wash it ~ धुन्छौँ | Drop it ~ खसाल्छौँ | Paint it ~ रङ लगाउँछौँ
How do we eat? ~ कसरी खान्छौँ? |cooked-rice| Slowly, chewing well ~ बिस्तारै चपाएर | Running ~ दौडँदै | Without chewing ~ नचपाई
Which meal is in the morning? ~ बिहान के खान्छौँ? |sunrise| Breakfast ~ बिहानको खाजा | Dinner ~ बेलुकाको खाना | Midnight food ~ मध्यरातको खाना
Food left on the plate is... ~ थालमा खाना छोड्नु... || Waste ~ खेर फाल्नु हो | A game ~ खेल हो | Good ~ राम्रो हो`}),
wk('Clean water, clean toilet ~ सफा पानी, सफा शौचालय','Drink clean water. Always use the toilet. ~ सफा पानी पिऊ। सधैँ शौचालय जाऊ।','droplet',{s:`
Which water is safe to drink? ~ पिउन सुरक्षित पानी कुन हो? | Boiled water ~ उमालेको पानी, Filtered water ~ फिल्टरको पानी, Covered clean water ~ छोपेको सफा पानी | It has no germs. ~ यसमा कीटाणु हुँदैन।
Which water is not safe to drink? ~ पिउन नहुने पानी कुन हो? | Muddy water ~ धमिलो पानी, Drain water ~ नालीको पानी, Pond water ~ पोखरीको पानी | It can make us ill. ~ यसले बिरामी बनाउँछ।`,f:`
Where do we go for pee and poo? ~ दिसापिसाब कहाँ गर्छौँ? |toilet| Toilet ~ शौचालयमा | Field ~ खेतमा | Road ~ बाटोमा
After using the toilet we... ~ शौचालय गएपछि के गर्छौँ? |toilet| Pour water ~ पानी हाल्छौँ | Leave it dirty ~ फोहोरै छोड्छौँ | Lock a friend in ~ साथीलाई थुन्छौँ
We cover the water pot to... ~ पानीको भाँडो किन छोप्छौँ? || Keep out flies and dust ~ झिँगा र धुलो नपरोस् भनेर | Make it hot ~ तातो बनाउन | Hide it ~ लुकाउन
The tap is dripping. I... ~ धारो चुहिँदै छ। म... |droplet| Close it ~ बन्द गर्छु | Open it more ~ झन् खोल्छु | Go away ~ जान्छु
We need water to... ~ पानी केका लागि चाहिन्छ? |droplet| Drink and wash ~ पिउन र धुन | Read ~ पढ्न | Fly ~ उड्न
A thirsty plant needs... ~ तिर्खाएको बिरुवालाई के चाहिन्छ? |potted-plant| Water ~ पानी | Milk tea ~ दुध चिया | Soap ~ साबुन`}),
wk('My school and good manners ~ मेरो विद्यालय र असल बानी','Say Namaste, please, thank you and sorry. ~ नमस्ते, कृपया, धन्यवाद र माफ गर भन।','school',{s:`
Who is in a school? ~ विद्यालयमा को हुन्छ? | Teacher ~ शिक्षक, Students ~ विद्यार्थी, Head teacher ~ प्रधानाध्यापक | They learn or teach there. ~ उनीहरू त्यहाँ पढ्छन् वा पढाउँछन्।
Which one is good manners? ~ असल बानी कुन हो? | Waiting for my turn ~ पालो पर्खनु, Saying thank you ~ धन्यवाद भन्नु, Sharing a toy ~ खेलौना बाँड्नु, Listening ~ ध्यान दिएर सुन्नु | It is kind to others. ~ यसले अरू खुसी हुन्छन्।
Which one is bad manners? ~ नराम्रो बानी कुन हो? | Pushing ~ धकेल्नु, Teasing ~ जिस्काउनु, Taking without asking ~ नसोधी लिनु | It hurts others. ~ यसले अरूलाई दुःख लाग्छ।`,f:`
We meet the teacher. We say... ~ शिक्षकलाई भेट्दा के भन्छौँ? |folded-hands| Namaste ~ नमस्ते | Go away ~ जाऊ | Nothing ~ केही भन्दैनौँ
A friend falls down. I... ~ साथी लड्यो। म... || Help the friend up ~ उठ्न सघाउँछु | Laugh ~ हाँस्छु | Run away ~ भाग्छु
Paper is on the class floor. I... ~ कक्षामा कागज खसेको छ। म... |wastebasket| Put it in the bin ~ डस्टबिनमा फाल्छु | Kick it ~ लात हान्छु | Tear it ~ च्यात्छु
A friend cannot walk well. We... ~ साथीलाई हिँड्न गाह्रो छ। हामी... |wheelchair-symbol| Go together slowly ~ सँगै बिस्तारै जान्छौँ | Leave the friend ~ छोडेर जान्छौँ | Laugh ~ हाँस्छौँ`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Living and not living ~ सजीव र निर्जीव','Living things eat, grow and move. ~ सजीव खान्छन्, बढ्छन् र चल्छन्।','seedling',{s:`
Which one is living? ~ सजीव कुन हो? | Cow ~ गाई, Tree ~ रूख, Bird ~ चरा, Child ~ बच्चा, Ant ~ कमिला | It eats and grows. ~ यो खान्छ र बढ्छ।
Which one is not living? ~ निर्जीव कुन हो? | Stone ~ ढुङ्गा, Chair ~ कुर्सी, Ball ~ बल, Bus ~ बस, Pen ~ कलम | It does not eat or grow. ~ यो खाँदैन र बढ्दैन।`,f:`
A puppy eats and becomes... ~ छाउरो खाएर कस्तो हुन्छ? |dog-face| Bigger ~ ठुलो | A stone ~ ढुङ्गा | A pen ~ कलम
Does a chair get hungry? ~ के कुर्सीलाई भोक लाग्छ? |chair| No ~ लाग्दैन | Yes, at night ~ लाग्छ, राति | Yes, every day ~ लाग्छ, दिनदिनै
Is a tree living? ~ के रूख सजीव हो? |deciduous-tree| Yes, it grows ~ हो, यो बढ्छ | No, it is a toy ~ होइन, यो खेलौना हो | No, it is a stone ~ होइन, यो ढुङ्गा हो`}),
wk('Animals around me ~ मेरा वरपरका जनावर','Some live with us. Some live in the forest. ~ कोही हामीसँग बस्छन्। कोही जङ्गलमा बस्छन्।','cow',{s:`
Which animal lives at home? ~ घरपालुवा जनावर कुन हो? | Cow ~ गाई, Goat ~ बाख्रा, Hen ~ कुखुरा, Dog ~ कुकुर | People look after it. ~ मान्छेले यसलाई पाल्छन्।
Which animal lives in the forest? ~ जङ्गली जनावर कुन हो? | Tiger ~ बाघ, Bear ~ भालु, Rhino ~ गैँडा, Deer ~ मृग | It lives wild in the forest. ~ यो जङ्गलमा बस्छ।`,f:`
Which animal is this? ~ यो कुन जनावर हो? |elephant| Elephant ~ हात्ती | Goat ~ बाख्रा | Fish ~ माछा
Which animal is this? ~ यो कुन जनावर हो? |monkey| Monkey ~ बाँदर | Cow ~ गाई | Snake ~ सर्प
Which one has wings? ~ पखेटा कसको हुन्छ? |bird| Bird ~ चराको | Cat ~ बिरालोको | Cow ~ गाईको
Which one has a long trunk? ~ लामो सुँड कसको हुन्छ? |elephant| Elephant ~ हात्तीको | Dog ~ कुकुरको | Hen ~ कुखुराको
Which one lives in water? ~ पानीमा को बस्छ? |fish| Fish ~ माछा | Goat ~ बाख्रा | Monkey ~ बाँदर
We should be ___ to animals. ~ जनावरलाई हामी... |dog| Kind ~ माया गर्छौँ | Cruel ~ पिट्छौँ | Loud ~ तर्साउँछौँ`}),
wk('Baby animals ~ जनावरका बच्चा','A cow’s baby is a calf. A dog’s baby is a puppy. ~ गाईको बच्चा बाछो हो। कुकुरको बच्चा छाउरो हो।','hatching-chick',{f:`
A dog’s baby is a... ~ कुकुरको बच्चालाई के भन्छौँ? |dog| Puppy ~ छाउरो | Calf ~ बाछो | Chick ~ चल्लो
A cow’s baby is a... ~ गाईको बच्चालाई के भन्छौँ? |cow| Calf ~ बाछो | Puppy ~ छाउरो | Kid ~ पाठो
A hen’s baby is a... ~ कुखुराको बच्चालाई के भन्छौँ? |chicken| Chick ~ चल्लो | Kid ~ पाठो | Calf ~ बाछो
A goat’s baby is a... ~ बाख्राको बच्चालाई के भन्छौँ? |goat| Kid ~ पाठो | Chick ~ चल्लो | Puppy ~ छाउरो
Who is the mother of a puppy? ~ छाउरोकी आमा को हो? || Dog ~ कुकुर | Hen ~ कुखुरा | Cow ~ गाई
Who is the mother of a calf? ~ बाछोकी आमा को हो? || Cow ~ गाई | Goat ~ बाख्रा | Dog ~ कुकुर
Who is the mother of a chick? ~ चल्लाकी आमा को हो? |hatching-chick| Hen ~ कुखुरा | Cow ~ गाई | Cat ~ बिरालो
Who comes out of an egg? ~ अन्डाबाट को निस्कन्छ? |egg| Chick ~ चल्लो | Puppy ~ छाउरो | Calf ~ बाछो
A young calf drinks... ~ सानो बाछोले के पिउँछ? |cow| Milk ~ दुध | Tea ~ चिया | Oil ~ तेल
A mother bird brings her babies... ~ माउ चराले बच्चालाई के ल्याउँछ? |bird| Food ~ खाना | Books ~ किताब | Shoes ~ जुत्ता
Baby birds stay in a... ~ चराका बच्चा कहाँ बस्छन्? |nest-with-eggs| Nest ~ गुँडमा | Shoe ~ जुत्तामा | Pond ~ पोखरीमा
A baby frog lives in... ~ भ्यागुताको बच्चा कहाँ बस्छ? |frog| Water ~ पानीमा | Fire ~ आगोमा | A bag ~ झोलामा
A child grows into an... ~ बच्चा बढेर को बन्छ? |child| Adult ~ वयस्क मान्छे | Tree ~ रूख | Animal ~ जनावर
Which one does not lay eggs? ~ अन्डा नपार्ने कुन हो? || Goat ~ बाख्रा | Hen ~ कुखुरा | Duck ~ हाँस
Which one lays eggs? ~ अन्डा पार्ने कुन हो? || Duck ~ हाँस | Dog ~ कुकुर | Cow ~ गाई`}),
wk('What animals eat ~ जनावरले के खान्छन्','Cows eat grass. Tigers eat meat. ~ गाई घाँस खान्छ। बाघ मासु खान्छ।','carrot',{s:`
Which one eats grass and leaves? ~ घाँसपात खाने कुन हो? | Cow ~ गाई, Goat ~ बाख्रा, Rabbit ~ खरायो, Elephant ~ हात्ती | It eats plants. ~ यो बिरुवा खान्छ।
Which one eats meat? ~ मासु खाने कुन हो? | Tiger ~ बाघ, Lion ~ सिंह, Eagle ~ चिल | It eats other animals. ~ यो अरू जनावर खान्छ।`,f:`
What does a cow eat? ~ गाई के खान्छ? |cow| Grass ~ घाँस | Meat ~ मासु | Stones ~ ढुङ्गा
What does a cat like to drink? ~ बिरालो के पिउन मन पराउँछ? |cat| Milk ~ दुध | Tea ~ चिया | Paint ~ रङ
What does a hen pick up? ~ कुखुराले के टिप्छ? |chicken| Grains ~ अन्न | Shoes ~ जुत्ता | Wood ~ काठ
What does a monkey like? ~ बाँदरलाई के मन पर्छ? |monkey| Banana ~ केरा | Soap ~ साबुन | Paper ~ कागज
What does a bee drink from flowers? ~ मौरीले फूलबाट के चुस्छ? |honeybee| Nectar ~ रस | Milk ~ दुध | Tea ~ चिया
What does a parrot like? ~ सुगालाई के मन पर्छ? |parrot| Fruit and chilli ~ फलफूल र खुर्सानी | Soap ~ साबुन | Books ~ किताब`}),
wk('Plants ~ बिरुवा','Roots, stem, leaves, flowers, fruit. ~ जरा, काण्ड, पात, फूल, फल।','potted-plant',{f:`
Which part is under the ground? ~ जमिनमुनि कुन भाग हुन्छ? |potted-plant| Root ~ जरा | Flower ~ फूल | Leaf ~ पात
Which part is this? ~ यो कुन भाग हो? |leaf-fluttering-in-wind| Leaf ~ पात | Root ~ जरा | Fruit ~ फल
Which part is this? ~ यो कुन भाग हो? |hibiscus| Flower ~ फूल | Root ~ जरा | Stem ~ काण्ड
What do we plant to get a new plant? ~ नयाँ बिरुवा उमार्न के रोप्छौँ? |seedling| Seed ~ बीउ | Stone ~ ढुङ्गा | Coin ~ सिक्का
What does a plant need? ~ बिरुवालाई के चाहिन्छ? |potted-plant| Water and sunlight ~ पानी र घाम | Shoes ~ जुत्ता | Milk ~ दुध
What colour are most leaves? ~ धेरै पात कस्तो रङका हुन्छन्? |leaf-fluttering-in-wind| Green ~ हरियो | Blue ~ निलो | Black ~ कालो
A big plant with a thick stem is a... ~ मोटो काण्ड भएको ठुलो बिरुवा... |deciduous-tree| Tree ~ रूख हो | Grass ~ घाँस हो | Cloud ~ बादल हो
Which one is small and soft? ~ सानो र नरम कुन हो? || Grass ~ घाँस | Tree ~ रूख | Stone ~ ढुङ्गा
We get mangoes from a... ~ आँप केमा फल्छ? |mango| Tree ~ रूखमा | Cow ~ गाईमा | River ~ खोलामा
Should we break branches? ~ के हाँगा भाँच्नु हुन्छ? |deciduous-tree| No, it hurts the tree ~ हुँदैन, रूखलाई हानि हुन्छ | Yes, all of them ~ हुन्छ, सबै | Yes, for fun ~ हुन्छ, रमाइलोका लागि
Trees give us... ~ रूखले हामीलाई के दिन्छ? |deciduous-tree| Fruit and shade ~ फल र छहारी | Milk ~ दुध | Eggs ~ अन्डा
Carrot is which part of a plant? ~ गाजर बिरुवाको कुन भाग हो? |carrot| Root ~ जरा | Leaf ~ पात | Flower ~ फूल
Spinach is which part of a plant? ~ पालुङ्गोको कुन भाग खान्छौँ? |leafy-green| Leaf ~ पात | Seed ~ बीउ | Fruit ~ फल
Who likes to visit flowers? ~ फूलमा को घुम्न आउँछ? |butterfly| Butterfly ~ पुतली | Fish ~ माछा | Tiger ~ बाघ
A plant with no water will... ~ पानी नपाए बिरुवा... |fallen-leaf| Dry up ~ सुक्छ | Sing ~ गाउँछ | Fly ~ उड्छ`}),
wk('The weather ~ मौसम','Sunny, cloudy, windy, rainy, stormy. ~ घाम, बादल, हावा, पानी, हुरी।','sun-behind-cloud',{f:`
How is the weather? ~ मौसम कस्तो छ? |sun| Sunny ~ घाम लागेको | Rainy ~ पानी परेको | Snowy ~ हिउँ परेको
How is the weather? ~ मौसम कस्तो छ? |cloud-with-rain| Rainy ~ पानी परेको | Sunny ~ घाम लागेको | Snowy ~ हिउँ परेको
How is the weather? ~ मौसम कस्तो छ? |cloud| Cloudy ~ बादल लागेको | Sunny ~ घाम लागेको | Snowy ~ हिउँ परेको
How is the weather? ~ मौसम कस्तो छ? |wind-face| Windy ~ हावा चलेको | Sunny ~ घाम लागेको | Snowy ~ हिउँ परेको
How is the weather? ~ मौसम कस्तो छ? |cloud-with-lightning| Stormy ~ हुरी र चट्याङ | Sunny ~ घाम लागेको | Quiet ~ शान्त
What do we take on a rainy day? ~ पानी पर्दा के लिन्छौँ? |cloud-with-rain| Umbrella ~ छाता | Kite ~ चङ्गा | Fan ~ पङ्खा
What do we fly on a windy day? ~ हावा चल्दा के उडाउँछौँ? |wind-face| Kite ~ चङ्गा | Umbrella ~ छाता | Shoe ~ जुत्ता
What do we wear on a cold day? ~ जाडोमा के लगाउँछौँ? |cold-face| Warm coat ~ न्यानो कोट | Thin shirt ~ पातलो कमिज | Nothing ~ केही लगाउँदैनौँ
What do we wear on a hot day? ~ गर्मीमा के लगाउँछौँ? |hot-face| Thin clothes ~ पातला लुगा | Wool coat ~ ऊनी कोट | Two caps ~ दुई ओटा टोपी
Where does rain come from? ~ पानी कहाँबाट पर्छ? |cloud-with-rain| Clouds ~ बादलबाट | Stars ~ ताराबाट | Trees ~ रूखबाट
What comes after rain with sun? ~ घाम र पानी सँगै हुँदा के देखिन्छ? |rainbow| Rainbow ~ इन्द्रेणी | Moon ~ चन्द्रमा | Snow ~ हिउँ
In a storm we stay... ~ हुरी आउँदा हामी कहाँ बस्छौँ? |cloud-with-lightning| Inside ~ घरभित्र | Under a tree ~ रूखमुनि | In a pond ~ पोखरीमा
Wet clothes dry in the... ~ भिजेका लुगा केमा सुक्छन्? |t-shirt| Sun ~ घाममा | Rain ~ पानीमा | Bucket ~ बाल्टीमा
Snow is... ~ हिउँ कस्तो हुन्छ? |snowflake| Cold and white ~ चिसो र सेतो | Hot and red ~ तातो र रातो | Black ~ कालो
It rains a lot in... ~ धेरै पानी कहिले पर्छ? |cloud-with-rain| Asar and Saun ~ असार र साउनमा | Pus and Magh ~ पुस र माघमा | Mangsir ~ मङ्सिरमा`}),
wk('Sunlight, heat and fire ~ घाम, ताप र आगो','The sun gives light and heat. Fire helps, but it burns. ~ घामले उज्यालो र ताप दिन्छ। आगो काम लाग्छ, तर पोल्छ।','sun',{s:`
What does the sun help us do? ~ घामले के गर्न सघाउँछ? | Dry clothes ~ लुगा सुकाउन, See in the day ~ दिउँसो हेर्न, Warm the body ~ शरीर तताउन, Grow plants ~ बिरुवा बढाउन | The sun gives light and heat. ~ घामले उज्यालो र ताप दिन्छ।
What do we use fire for? ~ आगो केका लागि चाहिन्छ? | Cook rice ~ भात पकाउन, Boil water ~ पानी उमाल्न, Bake roti ~ रोटी पोल्न | Fire makes things very hot. ~ आगोले वस्तु धेरै तताउँछ।`,f:`
Which one is hot? ~ तातो कुन हो? || Fire ~ आगो | Ice ~ बरफ | Snow ~ हिउँ
Which one is cold? ~ चिसो कुन हो? || Ice ~ बरफ | Fire ~ आगो | Hot tea ~ तातो चिया
Which one gives light at night? ~ राति उज्यालो दिने कुन हो? |crescent-moon| Lamp ~ बत्ती | Stone ~ ढुङ्गा | Shoe ~ जुत्ता
May children play with matches? ~ के बच्चाले सलाई खेलाउनु हुन्छ? |fire| No, never ~ हुँदैन | Yes ~ हुन्छ | Only at night ~ राति मात्र
Ice in the sun will... ~ घाममा राखेको बरफ... |ice| Melt ~ पग्लिन्छ | Fly ~ उड्छ | Grow ~ बढ्छ`}),
wk('Day and night sky ~ दिन र रातको आकाश','We see the sun by day. We see the moon and stars by night. ~ दिउँसो सूर्य देखिन्छ। राति चन्द्रमा र तारा देखिन्छन्।','crescent-moon',{s:`
What do we do in the day? ~ दिउँसो के गर्छौँ? | Go to school ~ विद्यालय जान्छौँ, Play outside ~ बाहिर खेल्छौँ, Eat lunch ~ खाजा खान्छौँ | The sun is up. ~ घाम लागेको हुन्छ।
What do we see at night? ~ राति के देखिन्छ? | Stars ~ तारा, Moon ~ चन्द्रमा, Dark sky ~ अँध्यारो आकाश | The sun has gone. ~ घाम अस्ताएको हुन्छ।`,f:`
What do we see in the sky by day? ~ दिउँसो आकाशमा के देखिन्छ? |sunrise| Sun ~ सूर्य | Stars ~ तारा | Fireflies ~ जुनकिरी
When does the sun rise? ~ सूर्य कहिले उदाउँछ? |sunrise| Morning ~ बिहान | Night ~ राति | Noon ~ मध्याह्नमा
When does the sun set? ~ सूर्य कहिले अस्ताउँछ? |sunset| Evening ~ बेलुका | Morning ~ बिहान | Noon ~ मध्याह्नमा
What shape is the full moon? ~ पूर्णिमाको चन्द्रमा कस्तो हुन्छ? |full-moon| Round ~ गोलो | Square ~ वर्ग | Long ~ लामो
Who wakes up at night? ~ राति को जाग्छ? |owl| Owl ~ लाटोकोसेरो | Hen ~ कुखुरा | Cow ~ गाई
Is night dark or bright? ~ रात कस्तो हुन्छ? |crescent-moon| Dark ~ अँध्यारो | Bright ~ उज्यालो | Yellow ~ पहेँलो
How many suns are in our sky? ~ हाम्रो आकाशमा कति ओटा सूर्य छन्? |sun| 1 | 2 | 10`}),
wk('Around my home ~ मेरो घर वरपर','Hills, fields, rivers, roads and houses. ~ डाँडा, खेत, खोला, बाटो र घर।','house-with-garden',{s:`
Which one did people make? ~ मान्छेले बनाएको कुन हो? | House ~ घर, Road ~ बाटो, Bridge ~ पुल, School ~ विद्यालय | People built it. ~ यो मान्छेले बनाएका हुन्।
Which one is made by nature? ~ प्रकृतिमा आफैँ बनेको कुन हो? | River ~ नदी, Hill ~ पहाड, Forest ~ जङ्गल, Cloud ~ बादल | People did not make it. ~ यो मान्छेले बनाएको होइन।`,f:`
Which place is high? ~ अग्लो ठाउँ कुन हो? |mountain| Hill ~ डाँडा | Field ~ खेत | River ~ खोला
Where does a river flow? ~ खोला कता बग्छ? |water-wave| Down the hill ~ डाँडाबाट तल | Up the hill ~ डाँडामाथि | Into a house ~ घरभित्र
Rice grows in a... ~ धान कहाँ फल्छ? |sheaf-of-rice| Field ~ खेतमा | Road ~ बाटोमा | Bag ~ झोलामा
We cross a river on a... ~ खोला केबाट तर्छौँ? || Bridge ~ पुलबाट | Tree top ~ रूखको टुप्पोबाट | Cloud ~ बादलबाट
A drawing that shows where places are is a... ~ ठाउँ कहाँ छ देखाउने चित्रलाई के भन्छौँ? |world-map| Map ~ नक्सा | Song ~ गीत | Clock ~ घडी
Who lives next to my home? ~ मेरो घरको छेउमा को बस्छन्? |houses| Neighbours ~ छिमेकी | Tigers ~ बाघ | Fish ~ माछा`}),
wk('Clean surroundings ~ सफा वरपर','Rubbish goes in the bin. ~ फोहोर डस्टबिनमा फाल।','litter-in-bin-sign',{s:`
Which one keeps our place clean? ~ वरपर सफा राख्ने काम कुन हो? | Using a bin ~ डस्टबिनमा फाल्नु, Sweeping the yard ~ आँगन बढार्नु, Using the toilet ~ शौचालय जानु, Planting flowers ~ फूल रोप्नु | It makes our place nice. ~ यसले ठाउँ राम्रो बनाउँछ।
Which one makes our place dirty? ~ वरपर फोहोर बनाउने काम कुन हो? | Spitting ~ थुक्नु, Throwing plastic ~ प्लास्टिक फाल्नु, Burning rubbish ~ फोहोर जलाउनु | It makes a mess and smell. ~ यसले फोहोर र दुर्गन्ध हुन्छ।`,f:`
Where does a banana peel go? ~ केराको बोक्रा कहाँ फाल्छौँ? |banana| In the bin ~ डस्टबिनमा | On the stairs ~ भर्‍याङमा | On the road ~ बाटोमा
What does this sign say? ~ यो चिह्नले के भन्छ? |no-littering| Do not litter ~ फोहोर नफाल | Eat here ~ यहाँ खाऊ | Run ~ दौड
Flies sit on... ~ झिँगा कहाँ बस्छ? |fly| Dirty things ~ फोहोरमा | Clean soap ~ सफा साबुनमा | Stars ~ तारामा
Smoke makes the air... ~ धुवाँले हावालाई... |factory| Dirty ~ फोहोर बनाउँछ | Clean ~ सफा बनाउँछ | Sweet ~ गुलियो बनाउँछ
A clean place keeps us... ~ सफा ठाउँमा हामी... || Healthy ~ स्वस्थ हुन्छौँ | Ill ~ बिरामी हुन्छौँ | Hungry ~ भोकाउँछौँ`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Safe at home ~ घरमा सुरक्षित','Stay away from fire, wires and knives. ~ आगो, बिजुली र चक्कुबाट टाढा बस।','fire',{s:`
Which one can hurt me? ~ मलाई चोट लाग्न सक्ने कुन हो? | Fire ~ आगो, Knife ~ चक्कु, Electric wire ~ बिजुलीको तार, Hot water ~ तातो पानी | Leave it for grown-ups. ~ यो ठुलालाई छोड।
Which one is safe to play with? ~ खेल्न सुरक्षित कुन हो? | Ball ~ बल, Doll ~ पुतली, Paper boat ~ कागजको डुङ्गा | It does not hurt. ~ यसले चोट लाग्दैन।`,f:`
I see a broken wire. I... ~ चुँडिएको तार देखेँ। म... |high-voltage| Tell a grown-up ~ ठुलालाई भन्छु | Touch it ~ छुन्छु | Pull it ~ तान्छु
I see a pill on the floor. I... ~ भुइँमा औषधी देखेँ। म... |pill| Give it to a grown-up ~ ठुलालाई दिन्छु | Eat it ~ खान्छु | Give it to a baby ~ शिशुलाई दिन्छु
On the stairs we... ~ भर्‍याङमा हामी... || Walk slowly ~ बिस्तारै हिँड्छौँ | Run and push ~ दौडेर धकेल्छौँ | Jump down ~ उफ्रन्छौँ
Hands must be ___ to touch a switch. ~ स्विच छुँदा हात... |electric-plug| Dry ~ सुक्खा हुनुपर्छ | Wet ~ भिजेको हुनुपर्छ | Full of soap ~ साबुन लागेको हुनुपर्छ
I am hurt. First I... ~ मलाई चोट लाग्यो। पहिले म... |adhesive-bandage| Tell a grown-up ~ ठुलालाई भन्छु | Hide it ~ लुकाउँछु | Put mud ~ माटो लगाउँछु
A small cut is washed with... ~ सानो घाउ केले धुन्छौँ? |drop-of-blood| Clean water ~ सफा पानीले | Mud ~ हिलोले | Tea ~ चियाले
Should I open the door to a stranger? ~ अपरिचितलाई ढोका खोल्नु हुन्छ? |door| No, I call a grown-up ~ हुँदैन, ठुलालाई बोलाउँछु | Yes, always ~ हुन्छ, सधैँ | Yes, at night ~ हुन्छ, राति`}),
wk('Safe on the road ~ बाटोमा सुरक्षित','Stop. Look. Listen. Hold a grown-up’s hand. ~ रोक। हेर। सुन। ठुलाको हात समात।','horizontal-traffic-light',{f:`
Red light means... ~ रातो बत्तीको अर्थ के हो? |red-circle| Stop ~ रोक | Go ~ जाऊ | Dance ~ नाच
Green light means... ~ हरियो बत्तीको अर्थ के हो? |green-circle| Go ~ जाऊ | Stop ~ रोक | Sleep ~ सुत
Yellow light means... ~ पहेँलो बत्तीको अर्थ के हो? |yellow-circle| Get ready ~ तयार होऊ | Run ~ दौड | Play ~ खेल
Where do we cross? ~ बाटो कहाँबाट काट्छौँ? || Zebra crossing ~ जेब्रा क्रसिङबाट | Between moving cars ~ गुडिरहेका गाडीको बिचबाट | At a bend ~ घुम्तीबाट
Before crossing we... ~ बाटो काट्नुअघि हामी... || Look both ways ~ दुवैतिर हेर्छौँ | Close our eyes ~ आँखा चिम्लन्छौँ | Run ~ दौडन्छौँ
Who holds my hand on a big road? ~ ठुलो बाटोमा मेरो हात कसले समात्छ? || A grown-up ~ ठुलो मान्छेले | A dog ~ कुकुरले | Nobody ~ कसैले समात्दैन
May we play ball on the road? ~ के सडकमा बल खेल्नु हुन्छ? |soccer-ball| No ~ हुँदैन | Yes ~ हुन्छ | Only at noon ~ मध्याह्नमा मात्र
Our ball rolls onto the road. We... ~ बल सडकमा गयो। हामी... |soccer-ball| Ask a grown-up ~ ठुलालाई भन्छौँ | Run after it ~ पछि दौडन्छौँ | Jump out ~ उफ्रेर जान्छौँ
We walk on the... ~ हामी कहाँ हिँड्छौँ? |footprints| Footpath ~ पेटीमा | Middle of the road ~ सडकको बिचमा | Car roof ~ गाडीको छतमा
In a bus we... ~ बसमा हामी... |bus| Sit and hold on ~ बसेर समात्छौँ | Put our head out ~ टाउको बाहिर निकाल्छौँ | Jump ~ उफ्रन्छौँ
We get off the bus when it... ~ बसबाट कहिले ओर्लन्छौँ? |bus| Has stopped ~ रोकिएपछि | Is moving ~ गुड्दै गर्दा | Turns ~ मोडिँदा
On a motorbike we wear a... ~ मोटरसाइकलमा के लगाउँछौँ? |motorcycle| Helmet ~ हेल्मेट | Cap ~ टोपी | Scarf ~ गलबन्दी
Who helps cars and people on the road? ~ सडकमा गाडी र मान्छेलाई कसले सघाउँछ? |police-officer| Traffic police ~ ट्राफिक प्रहरीले | Cook ~ भान्सेले | Farmer ~ किसानले
Which one goes in the sky? ~ आकाशमा उड्ने कुन हो? |airplane| Plane ~ हवाईजहाज | Bus ~ बस | Bicycle ~ साइकल
Which one has two wheels? ~ दुई पाङ्ग्रा कसको हुन्छ? |bicycle| Bicycle ~ साइकलको | Bus ~ बसको | Boat ~ डुङ्गाको`}),
wk('When I am ill ~ बिरामी हुँदा','Rest, drink water and see a health worker. ~ आराम गर, पानी पिऊ र स्वास्थ्यकर्मीकहाँ जाऊ।','face-with-thermometer',{s:`
Which one is an illness? ~ रोग कुन हो? | Fever ~ ज्वरो, Cold and cough ~ रुघाखोकी, Stomach ache ~ पेट दुखाइ, Diarrhoea ~ झाडापखाला | It makes us feel bad. ~ यसले सन्चो हुँदैन।
Who can make me well? ~ मलाई निको पार्न कसले सघाउँछ? | Doctor ~ डाक्टर, Nurse ~ नर्स, Health worker ~ स्वास्थ्यकर्मी | They know about health. ~ उनीहरूलाई स्वास्थ्यको ज्ञान हुन्छ।`,f:`
Where do sick people go? ~ बिरामी कहाँ जान्छन्? |hospital| Hospital ~ अस्पताल | Cinema ~ सिनेमा घर | Playground ~ खेल मैदान
How does a healthy child feel? ~ स्वस्थ बच्चा कस्तो हुन्छ? |grinning-face| Happy and active ~ खुसी र फुर्तिलो | Tired all day ~ दिनभर थाकेको | With fever ~ ज्वरो आएको
When I cough, I... ~ खोक्दा म... |sneezing-face| Cover my mouth ~ मुख छोप्छु | Cough on a friend ~ साथीतिर खोक्छु | Shout ~ कराउँछु
Who gives me medicine? ~ मलाई औषधी कसले दिन्छ? |pill| Parents or doctor ~ आमाबुबा वा डाक्टरले | My friend ~ साथीले | I take it alone ~ म आफैँ खान्छु
A vaccine helps us... ~ खोपले हामीलाई... |syringe| Not get ill ~ रोगबाट जोगाउँछ | Grow wings ~ पखेटा उमार्छ | Sleep all day ~ दिनभर सुताउँछ
A friend is ill at home. I... ~ साथी घरमा बिरामी छ। म... || Wish the friend well ~ छिट्टै निको होस् भन्छु | Laugh ~ हाँस्छु | Take the toys ~ खेलौना लिन्छु`}),
wk('Clothes and food of Nepal ~ नेपालका लुगा र खाना','People wear and eat many different things. We respect all. ~ मान्छेका लुगा र खाना फरक फरक हुन्छन्। हामी सबैको आदर गर्छौँ।','billed-cap',{s:`
Which one do we wear in Nepal? ~ नेपालमा लगाउने पहिरन कुन हो? | Dhaka topi ~ ढाका टोपी, Sari ~ सारी, Daura suruwal ~ दौरा सुरुवाल, Bakkhu ~ बख्खु | It is worn on the body. ~ यो शरीरमा लगाइन्छ।
Which one do we eat in Nepal? ~ नेपालमा खाने परिकार कुन हो? | Dal bhat ~ दाल भात, Momo ~ मम, Selroti ~ सेलरोटी, Dhindo ~ ढिँडो | It is a food. ~ यो खानेकुरा हो।`,f:`
In winter we wear... ~ जाडोमा के लगाउँछौँ? |snowflake| Wool clothes ~ ऊनी लुगा | Thin clothes ~ पातला लुगा | Wet clothes ~ भिजेका लुगा
What do we wear in the rain? ~ पानीमा के ओढ्छौँ? |cloud-with-rain| Raincoat ~ बर्सादी | Wool cap ~ ऊनी टोपी | Paper hat ~ कागजको टोपी
Clean clothes make us... ~ सफा लुगाले हामीलाई... |t-shirt| Healthy ~ स्वस्थ राख्छ | Ill ~ बिरामी बनाउँछ | Hungry ~ भोकाउँछ
A friend’s food is not like mine. I... ~ साथीको खाना मेरोभन्दा फरक छ। म... || Respect it ~ आदर गर्छु | Laugh at it ~ हाँस्छु | Throw it ~ फाल्छु
Who sews clothes? ~ लुगा कसले सिलाउँछ? || Tailor ~ दर्जीले | Pilot ~ विमान चालकले | Farmer ~ किसानले
Home-made food is... ~ घरमा बनाएको खाना... |cooked-rice| Fresh and healthy ~ ताजा र स्वस्थकर हुन्छ | Always bad ~ सधैँ नराम्रो हुन्छ | Made of plastic ~ प्लास्टिकको हुन्छ`}),
wk('Festivals ~ चाडपर्व','We share food and joy in festivals. ~ चाडमा खाना र खुसी बाँड्छौँ।','diya-lamp',{f:`
In which festival do we get tika and jamara? ~ टीका र जमरा कुन चाडमा लगाउँछौँ? || Dashain ~ दसैँमा | Holi ~ होलीमा | Christmas ~ क्रिसमसमा
In which festival do we light lamps? ~ बत्ती बाल्ने चाड कुन हो? |diya-lamp| Tihar ~ तिहार | Holi ~ होली | Teej ~ तीज
In which festival do we play with colours? ~ रङ खेल्ने चाड कुन हो? |artist-palette| Holi ~ होली | Dashain ~ दसैँ | Lhosar ~ ल्होसार
In Tihar, sisters put tika on... ~ तिहारमा दिदीबहिनीले कसलाई टीका लगाउँछन्? || Brothers ~ दाजुभाइलाई | Trees ~ रूखलाई | Cars ~ गाडीलाई
In Dashain we fly... ~ दसैँमा के उडाउँछौँ? |kite| Kites ~ चङ्गा | Shoes ~ जुत्ता | Books ~ किताब
What do we play on in Dashain? ~ दसैँमा केमा मच्चिन्छौँ? || Ping swing ~ पिङमा | Bus ~ बसमा | Table ~ टेबुलमा
Which bird do we feed in Tihar? ~ तिहारमा कुन चरालाई खुवाउँछौँ? |blackbird| Crow ~ काग | Duck ~ हाँस | Eagle ~ चिल
Which animal gets a garland in Tihar? ~ तिहारमा कुन जनावरलाई माला लगाइन्छ? |dog| Dog ~ कुकुर | Tiger ~ बाघ | Fish ~ माछा
In Chhath we worship the... ~ छठमा कसको पूजा हुन्छ? |sun| Sun ~ सूर्यको | Wind ~ हावाको | Road ~ बाटोको
Eid is a festival of... ~ इद कसको मुख्य चाड हो? |crescent-moon| Muslims ~ मुसलमानको | Birds ~ चराको | Trees ~ रूखको
Christmas is on... ~ क्रिसमस कहिले हुन्छ? |christmas-tree| 25 December ~ डिसेम्बर 25 | 1 Baisakh ~ वैशाख 1 | Every Saturday ~ हरेक शनिबार
Nepali new year is on... ~ नेपाली नयाँ वर्ष कहिले हुन्छ? |calendar| 1 Baisakh ~ वैशाख 1 | 1 Magh ~ माघ 1 | 1 Asar ~ असार 1
At a festival we... ~ चाडमा हामी... || Share food ~ खाना बाँड्छौँ | Fight ~ झगडा गर्छौँ | Hide ~ लुक्छौँ
A friend has a different festival. We... ~ साथीको चाड फरक छ। हामी... || Wish the friend joy ~ शुभकामना दिन्छौँ | Laugh ~ हाँस्छौँ | Stop talking ~ बोल्दैनौँ
Firecrackers can... ~ पटकाले के गर्न सक्छ? |firecracker| Burn us ~ पोल्न सक्छ | Feed us ~ खुवाउन सक्छ | Teach us ~ पढाउन सक्छ`}),
wk('My country Nepal ~ मेरो देश नेपाल','Our flag, our bird, our animal, our flower. ~ हाम्रो झन्डा, चरा, जनावर र फूल।','flag-nepal',{f:`
What is our country’s name? ~ हाम्रो देशको नाम के हो? |flag-nepal| Nepal ~ नेपाल | India ~ भारत | Japan ~ जापान
Whose flag is this? ~ यो कुन देशको झन्डा हो? |flag-nepal| Nepal ~ नेपालको | China ~ चीनको | India ~ भारतको
What is the national animal of Nepal? ~ नेपालको राष्ट्रिय जनावर कुन हो? |cow| Cow ~ गाई | Tiger ~ बाघ | Dog ~ कुकुर
What is the national bird of Nepal? ~ नेपालको राष्ट्रिय चरा कुन हो? || Danphe ~ डाँफे | Crow ~ काग | Hen ~ कुखुरा
What is the national flower of Nepal? ~ नेपालको राष्ट्रिय फूल कुन हो? |hibiscus| Rhododendron ~ लालीगुराँस | Lotus ~ कमल | Rose ~ गुलाफ
What is the main colour of our flag? ~ हाम्रो झन्डाको मुख्य रङ कुन हो? |flag-nepal| Crimson red ~ सिम्रिक रातो | Green ~ हरियो | Yellow ~ पहेँलो
What is on our flag? ~ हाम्रो झन्डामा के छ? |flag-nepal| Moon and sun ~ चन्द्र र सूर्य | A tiger ~ बाघ | A tree ~ रूख
What is the capital of Nepal? ~ नेपालको राजधानी कुन हो? |flag-nepal| Kathmandu ~ काठमाडौँ | Pokhara ~ पोखरा | Ilam ~ इलाम
What is the highest mountain in the world? ~ संसारको सबैभन्दा अग्लो हिमाल कुन हो? |mountain| Mount Everest ~ सगरमाथा | A small hill ~ सानो डाँडा | Swayambhu ~ स्वयम्भू
Where was Buddha born? ~ बुद्ध कहाँ जन्मेका थिए? |lotus| Lumbini ~ लुम्बिनी | Pokhara ~ पोखरा | Ilam ~ इलाम
When the national anthem plays, we... ~ राष्ट्रिय गान बज्दा हामी... |musical-notes| Stand straight ~ सिधा उभिन्छौँ | Run ~ दौडन्छौँ | Eat ~ खान्छौँ
People of Nepal are called... ~ नेपालमा बस्ने मान्छेलाई के भन्छौँ? || Nepali ~ नेपाली | Japanese ~ जापानी | French ~ फ्रान्सेली
Our country has high... ~ हाम्रो देशमा अग्ला के छन्? |snow-capped-mountain| Mountains ~ हिमाल | Seas ~ समुद्र | Deserts ~ मरुभूमि
What do we call our money? ~ हाम्रो पैसालाई के भन्छौँ? |coin| Rupees ~ रुपियाँ | Dollars ~ डलर | Leaves ~ पात
We love our country, so we... ~ देशलाई माया गर्छौँ, त्यसैले... || Keep it clean ~ सफा राख्छौँ | Make it dirty ~ फोहोर गर्छौँ | Break things ~ सामान फुटाउँछौँ`}),
wk('People who help us ~ हामीलाई सघाउने मान्छे','Every job is important. ~ सबै काम महत्त्वपूर्ण छन्।','farmer',{f:`
Who grows our food? ~ हाम्रो अन्न कसले फलाउँछ? |farmer| Farmer ~ किसानले | Pilot ~ विमान चालकले | Singer ~ गायकले
Who teaches us? ~ हामीलाई कसले पढाउँछ? |teacher| Teacher ~ शिक्षकले | Driver ~ चालकले | Tailor ~ दर्जीले
Who drives the bus? ~ बस कसले चलाउँछ? |bus| Driver ~ चालकले | Doctor ~ डाक्टरले | Baby ~ शिशुले
Who puts out a fire? ~ आगो कसले निभाउँछ? |fire-engine| Firefighter ~ दमकलकर्मीले | Cook ~ भान्सेले | Farmer ~ किसानले
Who helps sick people? ~ बिरामीलाई कसले सघाउँछ? |health-worker| Doctor or nurse ~ डाक्टर वा नर्सले | Shopkeeper ~ पसलेले | Pilot ~ विमान चालकले
Who builds houses? ~ घर कसले बनाउँछ? |construction-worker| Builder ~ डकर्मीले | Teacher ~ शिक्षकले | Singer ~ गायकले
Who makes tables from wood? ~ काठको टेबुल कसले बनाउँछ? |wood| Carpenter ~ सिकर्मीले | Farmer ~ किसानले | Nurse ~ नर्सले
Who catches thieves? ~ चोर कसले समात्छ? |police-officer| Police ~ प्रहरीले | Cook ~ भान्सेले | Tailor ~ दर्जीले
Who sells things? ~ सामान कसले बेच्छ? |shopping-cart| Shopkeeper ~ पसलेले | Firefighter ~ दमकलकर्मीले | Pilot ~ विमान चालकले
Who cleans the road? ~ सडक कसले सफा गर्छ? |broom| Street cleaner ~ सफाइ कर्मचारीले | Pilot ~ विमान चालकले | Baby ~ शिशुले
Who flies a plane? ~ जहाज कसले उडाउँछ? |airplane| Pilot ~ विमान चालकले | Farmer ~ किसानले | Tailor ~ दर्जीले
I get Rs. 5. I can put it in a... ~ मैले रु. 5 पाएँ। म केमा जम्मा गर्छु? |coin| Money box ~ खुत्रुकेमा | Drain ~ नालीमा | Cup of tea ~ चियाको कपमा
We say ___ to people who help. ~ सघाउनेलाई के भन्छौँ? |folded-hands| Thank you ~ धन्यवाद | Go away ~ जाऊ | Nothing ~ केही भन्दैनौँ
Is a sweeper’s work important? ~ के बढार्नेको काम महत्त्वपूर्ण छ? |broom| Yes, very ~ छ, धेरै | No ~ छैन | Only on Sunday ~ आइतबार मात्र
We save things by... ~ सामान कसरी जोगाउँछौँ? || Not wasting ~ खेर नफालेर | Breaking them ~ फुटाएर | Losing them ~ हराएर`}),
wk('Games we play ~ हामी खेल्ने खेल','Play fair. Take turns. ~ मिलेर खेल। पालो पर्ख।','soccer-ball',{s:`
Which game uses a ball? ~ बलले खेल्ने खेल कुन हो? | Football ~ फुटबल, Volleyball ~ भलिबल, Cricket ~ क्रिकेट | It needs a ball. ~ यसमा बल चाहिन्छ।
Which game needs no ball? ~ बल नचाहिने खेल कुन हो? | Hide and seek ~ लुकामारी, Skipping ~ डोरी खेल्नु, Frog jump ~ भ्यागुते उफ्राइ | We play it without a ball. ~ यो बल नभई खेलिन्छ।`,f:`
How does a frog move? ~ भ्यागुतो कसरी हिँड्छ? |frog| It jumps ~ उफ्रन्छ | It flies ~ उड्छ | It drives ~ गाडी चलाउँछ
How does a snake move? ~ सर्प कसरी हिँड्छ? |snake| It slides ~ घस्रन्छ | It jumps ~ उफ्रन्छ | It flies ~ उड्छ
To catch a ball we use our... ~ बल केले समात्छौँ? |softball| Hands ~ हातले | Ears ~ कानले | Hair ~ कपालले
In football we use our... ~ फुटबल केले खेल्छौँ? |soccer-ball| Feet ~ खुट्टाले | Nose ~ नाकले | Teeth ~ दाँतले
A friend wins. I say... ~ साथीले जित्यो। म भन्छु... |trophy| Well done! ~ स्याबास! | Go away! ~ जाऊ! | Not fair, I cry ~ म रुन्छु
After playing we... ~ खेलेपछि हामी... || Wash our hands ~ हात धुन्छौँ | Eat with dirty hands ~ फोहोर हातले खान्छौँ | Sleep in shoes ~ जुत्ता लगाएर सुत्छौँ
“Attention” means... ~ “सावधान” भनेपछि... || Stand straight ~ सिधा उभिने | Sit down ~ बस्ने | Lie down ~ सुत्ने`}),
wk('Draw, paint and make ~ कोरौँ, रङ लगाऔँ, बनाऔँ','Use colours, clay and paper. ~ रङ, माटो र कागज चलाऊ।','crayon',{s:`
Which one gives colour? ~ रङ दिने वस्तु कुन हो? | Crayon ~ मैन रङ, Paint ~ रङ, Colour pencil ~ रङ्गीन सिसाकलम | We colour with it. ~ यसले रङ लगाइन्छ।
Which one can we make from clay? ~ माटोबाट के बनाउन सकिन्छ? | Small pot ~ सानो भाँडो, Clay ball ~ माटोको गोली, Clay animal ~ माटोको जनावर | Soft clay takes any shape. ~ नरम माटोले जुनसुकै आकार लिन्छ।
Which one can we make from paper? ~ कागजबाट के बनाउन सकिन्छ? | Paper boat ~ कागजको डुङ्गा, Paper plane ~ कागजको जहाज, Paper hat ~ कागजको टोपी | We fold the paper. ~ कागज पट्याएर बनाइन्छ।`,f:`
What colour is the sun in a picture? ~ चित्रमा घाम कस्तो रङको बनाउँछौँ? |sun| Yellow ~ पहेँलो | Black ~ कालो | Blue ~ निलो
What colour do we give leaves? ~ पातमा कुन रङ लगाउँछौँ? |leaf-fluttering-in-wind| Green ~ हरियो | Blue ~ निलो | Black ~ कालो
To make a finger print we need... ~ औँलाको छाप बनाउन के चाहिन्छ? |backhand-index-pointing-up| Paint and a finger ~ रङ र औँला | Tea ~ चिया | A shoe ~ जुत्ता
We stick paper with... ~ कागज केले टाँस्छौँ? || Glue ~ गमले | Water ~ पानीले | Oil ~ तेलले
Where do we draw? ~ चित्र केमा बनाउँछौँ? |crayon| On paper ~ कागजमा | On the wall ~ भित्तामा | On a friend ~ साथीमा
After painting we... ~ रङ लगाएपछि हामी... |artist-palette| Clean up ~ सफा गर्छौँ | Leave a mess ~ फोहोर छोड्छौँ | Eat the paint ~ रङ खान्छौँ`}),
wk('Sing, dance and act ~ गाऔँ, नाचौँ, अभिनय गरौँ','Clap to the beat. Move like an animal. ~ तालमा ताली बजाऊ। जनावरजस्तै चल।','long-drum',{s:`
Which one is a musical instrument? ~ बाजा कुन हो? | Madal ~ मादल, Flute ~ बाँसुरी, Sarangi ~ सारङ्गी, Bell ~ घण्टी | It makes music. ~ यसले सङ्गीत निकाल्छ।
Which one is an animal sound? ~ जनावरको आवाज कुन हो? | Meow ~ म्याउँ, Woof ~ भौ भौ, Moo ~ बाँ | An animal says it. ~ यो जनावरले निकाल्छ।`,f:`
How do we play a flute? ~ बाँसुरी कसरी बजाउँछौँ? |flute| We blow it ~ फुकेर | We kick it ~ लात हानेर | We eat it ~ खाएर
How do we play a madal? ~ मादल कसरी बजाउँछौँ? |long-drum| With our hands ~ हातले | With our nose ~ नाकले | With our hair ~ कपालले
Who says meow? ~ म्याउँ कसले भन्छ? |cat| Cat ~ बिरालोले | Dog ~ कुकुरले | Cow ~ गाईले
Who says woof? ~ भौ भौ कसले भन्छ? |dog| Dog ~ कुकुरले | Cat ~ बिरालोले | Duck ~ हाँसले
To act like a rabbit I... ~ खरायोको अभिनय गर्न म... |rabbit| Hop ~ उफ्रन्छु | Swim ~ पौडन्छु | Sleep ~ सुत्छु
To act like a bird I... ~ चराको अभिनय गर्न म... |bird| Flap my arms ~ हात फडफडाउँछु | Crawl ~ घस्रन्छु | Sit ~ बस्छु
We clap with our... ~ ताली केले बजाउँछौँ? |clapping-hands| Hands ~ हातले | Feet ~ खुट्टाले | Ears ~ कानले
We dance with our... ~ नाच्दा के चलाउँछौँ? || Hands and feet ~ हात र खुट्टा | Only hair ~ कपाल मात्र | A book ~ किताब`})
];
}
