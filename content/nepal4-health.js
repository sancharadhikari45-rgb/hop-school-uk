/* NEPAL CLASS 4 HEALTH, PHYSICAL AND CREATIVE ARTS, a whole school year: 32 weeks, five lessons in every week.
   Follows the units of Nepal's Class 4 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(104,'health'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});

COURSE[104].health = [
/* ---- first term ---- */
wk('Clean and fresh ~ व्यक्तिगत सरसफाइ','Wash hands with soap for 20 seconds. ~ साबुनले 20 सेकेन्डसम्म हात धोऊ।','soap',{s:`
What do we do every day to stay clean? ~ सफा रहन दिनदिनै के गर्ने? | Brush teeth ~ दाँत माझ्ने, Wash the face ~ मुख धुने, Comb hair ~ कपाल कोर्ने, Wear clean socks ~ सफा मोजा लगाउने | It keeps germs away. ~ यसले जीवाणु टाढा राख्छ।
Which habit spreads germs? ~ जीवाणु फैलाउने बानी कुन हो? | Biting nails ~ नङ टोक्नु, Sharing a toothbrush ~ एउटै ब्रस चलाउनु, Coughing in the open ~ खुला खोक्नु, Eating with dirty hands ~ फोहोर हातले खानु | Germs go into the body. ~ जीवाणु शरीरभित्र जान्छन्।`,f:`
When must you wash your hands? ~ हात कहिले धुनैपर्छ? |soap| After the toilet ~ शौचपछि | After sleeping only ~ सुतेपछि मात्र | Never ~ कहिल्यै पर्दैन
How often should you change your toothbrush? ~ दाँत माझ्ने ब्रस कति समयमा फेर्ने? |toothbrush| Every 3 months ~ 3 महिनामा | Every 3 years ~ 3 वर्षमा | Never ~ कहिल्यै फेर्दिनँ
Where should you cough? ~ कहाँ खोक्ने? |sneezing-face| Into your elbow ~ कुहिनोमा | On a friend ~ साथीतिर | On food ~ खानामा
Why do we cut our nails? ~ नङ किन काट्ने? |nail-polish| Dirt hides there ~ त्यहाँ फोहोर लुक्छ | They are heavy ~ गह्रौँ हुन्छ | They smell of roses ~ गुलाब जस्तो गनाउँछ`}),
wk('Care of eyes, ears, teeth and skin ~ आँखा, कान, दाँत र छालाको हेरचाह','Be gentle with your body. ~ शरीरको बिस्तारै र राम्ररी हेरचाह गर।','tooth',{s:`
What is good for the eyes? ~ आँखालाई फाइदा गर्ने के हो? | Reading in good light ~ उज्यालोमा पढ्नु, Eating carrots ~ गाजर खानु, Resting from screens ~ स्क्रिनबाट आराम लिनु | Eyes need light, food and rest. ~ आँखालाई उज्यालो, पोषण र आराम चाहिन्छ।
What is good for the teeth? ~ दाँतलाई फाइदा गर्ने के हो? | Brushing at night ~ राति दाँत माझ्नु, Drinking milk ~ दुध पिउनु, Eating fewer sweets ~ गुलियो कम खानु | Sweets make holes in teeth. ~ गुलियोले दाँतमा प्वाल पार्छ।
What is good for the skin? ~ छालालाई फाइदा गर्ने के हो? | A bath with soap ~ साबुनले नुहाउनु, Wearing clean clothes ~ सफा लुगा लगाउनु, A hat in strong sun ~ चर्को घाममा टोपी लगाउनु | Clean skin stays healthy. ~ सफा छाला स्वस्थ रहन्छ।`,f:`
What should you never put in your ear? ~ कानमा के कहिल्यै हाल्नु हुँदैन? |ear| A stick ~ सिन्को | Sound ~ आवाज | Air ~ हावा
How many times a day should you brush? ~ दिनमा कति पटक दाँत माझ्ने? |toothbrush| 2 | 0 | 9
You cannot see the board well. What do you do? ~ पाटी राम्ररी देखिँदैन। के गर्ने? |glasses| Get your eyes checked ~ आँखा जँचाउने | Rub your eyes ~ आँखा मल्ने | Say nothing ~ नभन्ने`}),
wk('Clean places ~ वातावरणको सरसफाइ','Reduce, reuse, recycle. ~ कम गर, फेरि चलाऊ, नयाँ बनाऊ।','wastebasket',{s:`
Which rubbish rots into compost? ~ कुहिएर मल बन्ने फोहोर कुन हो? | Banana peel ~ केराको बोक्रा, Vegetable scraps ~ तरकारीका बोक्रा, Dry leaves ~ सुकेका पात, Leftover rice ~ बचेको भात | It came from living things. ~ यो सजीवबाट आएको हो।
Which rubbish does not rot? ~ नकुहिने फोहोर कुन हो? | Plastic bag ~ प्लास्टिकको झोला, Glass bottle ~ काँचको सिसी, Tin can ~ टिनको बट्टा, Battery ~ ब्याट्री | It stays in the soil for years. ~ यो वर्षौँसम्म माटोमै रहन्छ।`,f:`
Where should rubbish go? ~ फोहोर कहाँ हाल्ने? |wastebasket| In a bin ~ फोहोर राख्ने भाँडोमा | On the road ~ सडकमा | In the river ~ नदीमा
Why is burning plastic bad? ~ प्लास्टिक बाल्नु किन नराम्रो हो? |fire| The smoke is poison ~ धुवाँ विषालु हुन्छ | It smells sweet ~ मिठो बास्ना आउँछ | It makes rain ~ पानी पर्छ
Where should people go to the toilet? ~ दिसापिसाब कहाँ गर्ने? |toilet| In a toilet ~ शौचालयमा | Near a well ~ इनार नजिक | In the field ~ खेतमा
What do you do after using a toilet? ~ शौचालय प्रयोग गरेपछि के गर्ने? |toilet| Pour water and wash hands ~ पानी हालेर हात धुने | Leave it dirty ~ फोहोर छोड्ने | Lock it ~ ताला लगाउने
What grows in dirty still water? ~ फोहोर जमेको पानीमा के बढ्छ? |mosquito| Mosquitoes ~ लामखुट्टे | Roses ~ गुलाब | Cows ~ गाई`}),
wk('Food groups ~ खानाका समूह','Eat from every group. Fill your plate with colours. ~ सबै समूहको खाना खाऊ। रङ्गीचङ्गी थाल बनाऊ।','green-salad',{s:`
Which food gives energy? ~ शक्ति दिने खाना कुन हो? | Rice ~ भात, Bread ~ रोटी, Potato ~ आलु, Maize ~ मकै | It helps us run and work. ~ यसले दौडन र काम गर्न शक्ति दिन्छ।
Which food builds the body? ~ शरीर बनाउने खाना कुन हो? | Lentils ~ दाल, Egg ~ अन्डा, Fish ~ माछा, Beans ~ सिमी | It has protein. ~ यसमा प्रोटिन हुन्छ।
Which food protects us from illness? ~ रोगबाट बचाउने खाना कुन हो? | Spinach ~ पालुङ्गो, Orange ~ सुन्तला, Carrot ~ गाजर, Guava ~ अम्बा | It has vitamins and minerals. ~ यसमा भिटामिन र खनिज हुन्छ।`,f:`
Which plate is the best? ~ सबैभन्दा राम्रो थाल कुन हो? || Rice, lentils, greens and curd ~ भात, दाल, साग र दही | Only noodles ~ चाउचाउ मात्र | Only sweets ~ मिठाई मात्र
Which salt keeps our neck gland healthy? ~ गलगाँड हुन नदिने नुन कुन हो? |salt| Iodised salt ~ आयोडिनयुक्त नुन | Black stone ~ कालो ढुङ्गा | Sugar ~ चिनी`}),
wk('Eating well ~ स्वस्थ खानपान','Wash it. Cook it. Cover it. Eat it fresh. ~ पखाल, पकाऊ, छोप र ताजै खाऊ।','cooked-rice',{s:`
Which one is a healthy snack? ~ स्वस्थ खाजा कुन हो? | Roasted maize ~ भुटेको मकै, Fruit ~ फलफूल, Boiled egg ~ उसिनेको अन्डा, Beaten rice and curd ~ चिउरा दही | It is fresh and good for you. ~ यो ताजा र पोसिलो हुन्छ।
Which one is junk food? ~ पत्रु खाना कुन हो? | Chips packet ~ चिप्सको प्याकेट, Fizzy drink ~ कोक जस्ता पेय, Packet noodles ~ चाउचाउ, Candy ~ चकलेट | It has much salt, sugar or oil. ~ यसमा नुन, चिनी वा तेल धेरै हुन्छ।`,f:`
Why do we cover food? ~ खाना किन छोप्ने? |fly| Flies bring germs ~ झिँगाले जीवाणु ल्याउँछ | Food runs away ~ खाना भाग्छ | It gets cold ~ चिसो हुन्छ
How much water should a child drink a day? ~ बच्चाले दिनमा कति पानी पिउने? || About 6 to 8 glasses ~ करिब 6 देखि 8 गिलास | One spoon ~ एक चम्चा | None ~ पिउँदै नपिउने
What do you do before you eat fruit? ~ फलफूल खानुअघि के गर्ने? |red-apple| Wash it ~ पखाल्ने | Drop it ~ खसाल्ने | Paint it ~ रङ लगाउने
A child who does not get enough good food becomes... ~ पोसिलो खाना नपाए बच्चा के हुन्छ? || Weak and ill ~ कमजोर र बिरामी | Very strong ~ धेरै बलियो | Invisible ~ अदृश्य`}),
wk('Diseases ~ रोग','Some diseases pass from one person to another. ~ केही रोग एकबाट अर्कोमा सर्छन्।','microbe',{s:`
Which one can pass from person to person? ~ सर्ने रोग कुन हो? | Common cold ~ रुघा, Measles ~ दादुरा, Tuberculosis ~ क्षयरोग, Chicken pox ~ ठेउला | Germs carry it. ~ यो जीवाणुले सार्छ।
Which one does not pass to others? ~ नसर्ने रोग कुन हो? | Asthma ~ दम, Diabetes ~ मधुमेह, High blood pressure ~ उच्च रक्तचाप, Cancer ~ क्यान्सर | You cannot catch it from a friend. ~ यो साथीबाट सर्दैन।`,f:`
Which one spreads by dirty water? ~ फोहोर पानीबाट सर्ने रोग कुन हो? |droplet| Cholera ~ हैजा | Diabetes ~ मधुमेह | Asthma ~ दम
Which one spreads by mosquitoes? ~ लामखुट्टेबाट सर्ने रोग कुन हो? |mosquito| Dengue ~ डेङ्गी | Cold ~ रुघा | Asthma ~ दम
What do vaccines do? ~ खोपले के गर्छ? |syringe| Protect us from disease ~ रोगबाट बचाउँछ | Make us sleepy ~ निद्रा लगाउँछ | Give us hair ~ कपाल उमार्छ
A friend has loose motions. What should they drink? ~ साथीलाई पखाला लाग्यो। के पिउने? || Oral rehydration water ~ जीवनजल | Fizzy drink ~ कोक | Nothing ~ केही नपिउने
How do you sleep safe from mosquitoes? ~ लामखुट्टेबाट जोगिएर कसरी सुत्ने? |mosquito| Under a net ~ झुलभित्र | By a pond ~ पोखरीछेउ | With windows open ~ झ्याल खोलेर
You have a fever. What do you do? ~ ज्वरो आयो। के गर्ने? |face-with-thermometer| Rest and tell a parent ~ आराम गर्ने र आमाबुबालाई भन्ने | Play football ~ फुटबल खेल्ने | Hide it ~ लुकाउने`}),
wk('Say no to harmful things ~ लागु पदार्थलाई नाइँ भनौँ','Tobacco, alcohol and drugs harm the body. ~ सुर्ती, मदिरा र लागु पदार्थले शरीर बिगार्छन्।','no-smoking',{f:`
Which part does smoking harm most? ~ धूमपानले सबैभन्दा बढी के बिगार्छ? |lungs| Lungs ~ फोक्सो | Hair ~ कपाल | Nails ~ नङ
Which part does alcohol harm most? ~ मदिराले सबैभन्दा बढी के बिगार्छ? || Liver ~ कलेजो | Nose ~ नाक | Knee ~ घुँडा
A friend says: Try this cigarette. What do you say? ~ साथीले चुरोट खाऊ भन्यो। के भन्ने? |no-smoking| No! ~ अहँ, खान्नँ! | One puff ~ एक सर्को | Give me more ~ अझै देऊ
Is smoke from others bad for you? ~ के अरूको चुरोटको धुवाँ पनि हानिकारक हो? |cigarette| Yes ~ हो | No ~ होइन | It is good ~ यो राम्रो हो
Who may give you medicine? ~ औषधी कसले दिन सक्छ? |pill| Parent or health worker ~ आमाबुबा वा स्वास्थ्यकर्मी | A stranger ~ अपरिचित | A baby ~ बच्चा
You find pills on the ground. What do you do? ~ भुइँमा औषधी भेट्यौ। के गर्ने? |pill| Do not eat, tell an adult ~ नखाने, ठुलालाई भन्ने | Eat one ~ एउटा खाने | Give to a friend ~ साथीलाई दिने
What does gutkha do? ~ गुट्खाले के गर्छ? || Can cause mouth cancer ~ मुखको क्यान्सर गराउन सक्छ | Makes teeth white ~ दाँत सेतो बनाउँछ | Makes you tall ~ अग्लो बनाउँछ
What can you do instead when bored? ~ दिक्क लाग्दा के गर्ने? |soccer-ball| Play or draw ~ खेल्ने वा चित्र बनाउने | Smoke ~ चुरोट खाने | Fight ~ झगडा गर्ने
What happens to a family when someone drinks a lot? ~ घरमा कसैले धेरै मदिरा खाए के हुन्छ? || Quarrels and money trouble ~ झगडा र पैसाको समस्या | More savings ~ धेरै बचत | Better health ~ राम्रो स्वास्थ्य
May shops sell cigarettes to children? ~ के पसलले बालबालिकालाई चुरोट बेच्न पाउँछ? || No ~ पाउँदैन | Yes ~ पाउँछ | At night only ~ राति मात्र
A person who cannot stop taking drugs needs... ~ लागु पदार्थ छोड्न नसक्नेलाई के चाहिन्छ? |hospital| Treatment and support ~ उपचार र साथ | Beating ~ कुटाइ | More drugs ~ थप लागु पदार्थ
Where can we see a no smoking sign? ~ धूमपान निषेधको सङ्केत कहाँ देखिन्छ? |no-smoking| Hospital and school ~ अस्पताल र विद्यालयमा | On the moon ~ चन्द्रमामा | In a pond ~ पोखरीमा`}),
wk('Staying safe ~ सुरक्षित रहौँ','Think first. Then play. ~ पहिले सोच। अनि खेल।','warning',{s:`
Which one is safe? ~ सुरक्षित काम कुन हो? | Wearing a helmet ~ हेल्मेट लगाउनु, Using the zebra crossing ~ जेब्रा क्रसिङ प्रयोग गर्नु, Swimming with an adult ~ ठुलासँग पौडनु, Holding the rail on stairs ~ भर्‍याङमा रेलिङ समाउनु | It stops accidents. ~ यसले दुर्घटना रोक्छ।
Which one is dangerous? ~ खतरनाक काम कुन हो? | Playing on the road ~ सडकमा खेल्नु, Climbing an electric pole ~ बिजुलीको पोल चढ्नु, Playing with a knife ~ चक्कुसँग खेल्नु, Hanging out of a bus ~ बसबाट झुन्डिनु | You can be badly hurt. ~ ठुलो चोट लाग्न सक्छ।`,f:`
What should be written on a poison bottle? ~ विषको सिसीमा के लेखिनुपर्छ? |skull-and-crossbones| Danger ~ खतरा | Sweet ~ मिठो | Juice ~ जुस
Where should medicines be kept? ~ औषधी कहाँ राख्ने? |pill| Away from children ~ बच्चाले नभेट्ने ठाउँमा | On the floor ~ भुइँमा | In a toy box ~ खेलौनाको बाकसमा
Your clothes catch fire. What do you do? ~ लुगामा आगो लाग्यो। के गर्ने? |fire| Stop, drop and roll ~ रोकिने, सुत्ने र लडीबुडी गर्ने | Run fast ~ छिटो दौडने | Blow on it ~ फुक्ने
Where should you fly a kite? ~ चङ्गा कहाँ उडाउने? |kite| Open ground ~ खुला चौरमा | Open roof ~ बार नभएको छतमा | Near wires ~ तार नजिक`}),
wk('First aid ~ प्राथमिक उपचार','Stay calm. Tell an adult. Then help. ~ नआत्तिऊ। ठुलालाई भन। अनि मद्दत गर।','adhesive-bandage',{f:`
What do you do first with a small cut? ~ सानो घाउ लाग्दा पहिले के गर्ने? |adhesive-bandage| Wash with clean water ~ सफा पानीले धुने | Put mud on it ~ हिलो लगाउने | Lick it ~ चाट्ने
A finger is burnt. What do you do? ~ औँला पोल्यो। के गर्ने? |fire| Hold it in cool water ~ सफा चिसो पानीमा राख्ने | Put toothpaste ~ दन्तमञ्जन लगाउने | Pop the blister ~ फोका फुटाउने
Your nose bleeds. How do you sit? ~ नाकबाट रगत आयो। कसरी बस्ने? |nose| Lean forward and pinch ~ अगाडि झुकी नाक थिचेर | Lie flat ~ उत्तानो सुतेर | Jump ~ उफ्रेर
A dog bites you. What do you do? ~ कुकुरले टोक्यो। के गर्ने? |dog| Wash with soap 15 minutes, see a doctor ~ 15 मिनेट साबुनले धुने, डाक्टरकहाँ जाने | Do nothing ~ केही नगर्ने | Bite the dog ~ कुकुरलाई टोक्ने
A snake bites someone. What do you do? ~ सर्पले टोक्यो। के गर्ने? |snake| Keep still, go to hospital fast ~ नचलाई छिटो अस्पताल लैजाने | Cut the bite ~ घाउ चिर्ने | Run about ~ दौडाउने
A friend twists an ankle. What helps? ~ साथीको गोलीगाँठो मर्कियो। के गर्ने? |ice| Rest and something cold ~ आराम र चिसो सेक | Running ~ दौडने | Hot oil ~ तातो तेल
What belongs in a first aid box? ~ प्राथमिक उपचार बाकसमा के राखिन्छ? || Bandage and cotton ~ पट्टी र कपास | Sweets ~ मिठाई | Toys ~ खेलौना
Something small is stuck in a friend’s throat. What do you do? ~ साथीको घाँटीमा केही अड्कियो। के गर्ने? || Call an adult at once ~ तुरुन्तै ठुलालाई बोलाउने | Give more food ~ थप खाना दिने | Wait an hour ~ एक घण्टा पर्खने
What is first aid? ~ प्राथमिक उपचार भनेको के हो? || Help before the doctor ~ डाक्टरअघि गरिने मद्दत | A prize ~ पुरस्कार | A game ~ खेल
Which number brings an ambulance? ~ एम्बुलेन्स बोलाउन कुन नम्बर? |ambulance| 102 | 100 | 555
A friend faints. What do you do? ~ साथी बेहोस भयो। के गर्ने? || Lay them down, give air, call help ~ सुताउने, हावा दिने, मद्दत बोलाउने | Pour food in ~ खाना खुवाउने | Shake hard ~ जोडले हल्लाउने
Why wear gloves when there is blood? ~ रगत छुँदा किन पन्जा लगाउने? |gloves| Germs can pass ~ रोग सर्न सक्छ | Hands get cold ~ हात चिसो हुन्छ | It looks smart ~ राम्रो देखिन्छ`}),
wk('Feelings ~ मनका भावना','Talk about your feelings. It helps. ~ मनका कुरा सुनाऊ। हलुका हुन्छ।','smiling-face-with-smiling-eyes',{s:`
Which one makes a sad friend feel better? ~ दुःखी साथीलाई राम्रो लाग्ने काम कुन हो? | Listening ~ कुरा सुन्नु, Playing together ~ सँगै खेल्नु, Kind words ~ मिठो बोल्नु | It shows you care. ~ यसले माया देखाउँछ।
Which one makes a friend feel worse? ~ साथीलाई झन् नराम्रो लाग्ने काम कुन हो? | Teasing ~ जिस्क्याउनु, Leaving them out ~ नखेलाउनु, Telling their secret ~ रहस्य भन्दिनु | It hurts feelings. ~ यसले मन दुखाउँछ।`,f:`
What does this face show? ~ यो अनुहारले के देखाउँछ? |angry-face| Anger ~ रिस | Joy ~ खुसी | Sleep ~ निद्रा
How does this face feel? ~ यो अनुहारलाई कस्तो लागेको छ? |crying-face| Sad ~ दुःखी | Happy ~ खुसी | Sleepy ~ निद्रा लागेको
What feeling is on this face? ~ यो अनुहारमा कुन भाव छ? |fearful-face| Fear ~ डर | Joy ~ खुसी | Pride ~ गर्व
You feel nervous before a test. What helps? ~ परीक्षाअघि आत्तियौ। के गर्दा राम्रो? || Deep slow breaths ~ गहिरो सास फेर्ने | Not sleeping ~ नसुत्ने | Skipping it ~ परीक्षा नदिने
How many hours should you sleep at your age? ~ तिम्रो उमेरमा कति घण्टा सुत्ने? |bed| 9 to 11 ~ 9 देखि 11 | 2 to 3 ~ 2 देखि 3 | 20
Who can you tell when you are worried? ~ चिन्ता लाग्दा कसलाई भन्ने? || Someone you trust ~ विश्वासिलो मान्छेलाई | No one ~ कसैलाई होइन | A stranger online ~ अनलाइन अपरिचितलाई`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Drill ~ कवाज','Listen for the order. Move together. ~ आदेश सुन। सँगै चल।','footprints',{m:[()=>{const C=[['Attention','सावधान','feet together, body straight','खुट्टा जोडी शरीर सिधा राख्ने'],['Stand at ease','आराम','feet apart, hands behind','खुट्टा फारी हात पछाडि राख्ने'],['Right turn','दायाँ घुम','turn to the right','दायाँतिर फर्कने'],['Left turn','बायाँ घुम','turn to the left','बायाँतिर फर्कने'],['About turn','पछाडि घुम','turn to face the back','पछाडितिर फर्कने'],['Mark time','कदमताल','march on the spot','एकै ठाउँमा खुट्टा चाल्ने'],['Forward march','अगाडि बढ','walk forward in step','ताल मिलाई अगाडि हिँड्ने'],['Halt','थाम','stop','रोकिने']],[a,x,y]=shuf(C),r=R(0,1);return r?q([`Which order means: ${a[2]}?`,`${a[3]} आदेश कुन हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]]):q([`You hear “${a[0]}”. What do you do?`,`“${a[1]}” सुन्यौ। के गर्ने?`],[a[2],a[3]].map(t=>t[0].toUpperCase()+t.slice(1)),[x,y].map(z=>[z[2][0].toUpperCase()+z[2].slice(1),z[3]]),[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}]}),
wk('PT and warming up ~ शारीरिक व्यायाम','Warm up first. Cool down last. ~ सुरुमा शरीर तताऊ। अन्त्यमा सेलाऊ।','person-running',{s:`
Which one is a warm-up? ~ शरीर तताउने काम कुन हो? | Slow jogging ~ बिस्तारै दौडनु, Turning the arms ~ हात घुमाउनु, Jumping on the spot ~ एकै ठाउँमा उफ्रनु | It gets muscles ready. ~ यसले मांसपेशी तयार पार्छ।
Which one is a cool-down? ~ शरीर सेलाउने काम कुन हो? | Slow walking ~ बिस्तारै हिँड्नु, Easy stretching ~ हलुका तन्काउनु, Deep breathing ~ गहिरो सास फेर्नु | It lets the heart slow down. ~ यसले मुटुको चाल बिस्तारै घटाउँछ।`,f:`
Why do we warm up? ~ शरीर किन तताउने? |person-running| To stop injuries ~ चोटबाट जोगिन | To get sleepy ~ निद्रा लाग्न | To get hungry ~ भोक लाग्न
What beats faster when you run? ~ दौडँदा के छिटो चल्छ? |anatomical-heart| Heart ~ मुटु | Ear ~ कान | Hair ~ कपाल
How long should children be active each day? ~ बालबालिका दिनमा कति समय सक्रिय हुने? |hourglass-not-done| 1 hour ~ 1 घण्टा | 1 minute ~ 1 मिनेट | 1 second ~ 1 सेकेन्ड
What should you wear for PT? ~ व्यायाम गर्दा के लगाउने? |running-shoe| Easy clothes and shoes ~ सजिलो लुगा र जुत्ता | High heels ~ अग्लो कुर्कुच्चाको जुत्ता | A heavy coat ~ गह्रौँ कोट
When should you not exercise? ~ व्यायाम कहिले नगर्ने? |cooked-rice| Right after a big meal ~ धेरै खाएलगत्तै | In the morning ~ बिहान | With friends ~ साथीसँग
What do you drink after exercise? ~ व्यायामपछि के पिउने? |droplet| Water ~ पानी | Oil ~ तेल | Ink ~ मसी`}),
wk('Running, jumping, throwing ~ दौड, उफ्राइ र फ्याँकाइ','Athletics has track and field events. ~ एथलेटिक्समा ट्र्याक र फिल्डका खेल हुन्छन्।','1st-place-medal',{s:`
Which one is a running event? ~ दौडको खेल कुन हो? | 100 metres ~ 100 मिटर, Relay ~ रिले, Marathon ~ म्याराथन | You run in it. ~ यसमा दौडिन्छ।
Which one is a jumping event? ~ उफ्रने खेल कुन हो? | Long jump ~ लङ जम्प, High jump ~ हाई जम्प, Triple jump ~ ट्रिपल जम्प | You jump far or high. ~ यसमा टाढा वा अग्लो उफ्रिन्छ।
Which one is a throwing event? ~ फ्याँक्ने खेल कुन हो? | Shot put ~ गोला फ्याँक्ने, Javelin ~ भाला फ्याँक्ने, Discus ~ चक्का फ्याँक्ने | You throw as far as you can. ~ यसमा सकेसम्म टाढा फ्याँकिन्छ।`,f:`
What do relay runners pass? ~ रिले दौडमा के हस्तान्तरण गरिन्छ? || Baton ~ ब्याटन | Ball ~ बल | Shoe ~ जुत्ता
How many runners are in one relay team? ~ एउटा रिले टोलीमा कति धावक हुन्छन्? || 4 | 11 | 1
What do you land on in the long jump? ~ लङ जम्पमा केमाथि ओर्लिन्छ? || Sand ~ बालुवा | Stones ~ ढुङ्गा | Water ~ पानी
How is a long jump measured? ~ लङ जम्प केले नापिन्छ? |straight-ruler| Measuring tape ~ नाप्ने फित्ता | Clock ~ घडी | Balance ~ तराजु
What is a race measured with? ~ दौड केले नापिन्छ? |stopwatch| Stopwatch ~ विराम घडी | Balance ~ तराजु | Ruler ~ स्केल`}),
wk('Gymnastics and balance ~ जिम्न्यास्टिक र सन्तुलन','Use a soft mat. Have a teacher near. ~ नरम गद्दा राख। शिक्षक नजिक हुनुपर्छ।','person-cartwheeling',{f:`
What do you use under you for a forward roll? ~ अगाडि गुल्टी मार्दा तल के राख्ने? || Soft mat ~ नरम गद्दा | Stones ~ ढुङ्गा | Glass ~ काँच
What do you tuck in for a forward roll? ~ अगाडि गुल्टी मार्दा के भित्र लैजाने? || Chin ~ चिउँडो | Nose ~ नाक | Ear ~ कान
Turning sideways on hands and feet is a... ~ हात र खुट्टामा छेउतिर घुम्ने खेल कुन हो? |person-cartwheeling| Cartwheel ~ कार्टह्विल | Long jump ~ लङ जम्प | Relay ~ रिले
Standing on one leg trains... ~ एक खुट्टामा उभिँदा के बढ्छ? || Balance ~ सन्तुलन | Hearing ~ सुन्ने शक्ति | Smell ~ सुँघ्ने शक्ति
How do you keep balance on a beam? ~ साँघुरो काठमाथि हिँड्दा सन्तुलन कसरी राख्ने? || Arms out ~ हात फैलाएर | Eyes shut ~ आँखा चिम्लेर | Running ~ दौडेर
Who should be near when you do a headstand? ~ शीर्षासन गर्दा को नजिक हुनुपर्छ? || Teacher ~ शिक्षक | Nobody ~ कोही हुनु पर्दैन | A dog ~ कुकुर
How do you land from a jump? ~ उफ्रेर कसरी टेक्ने? || Knees bent ~ घुँडा खुम्च्याएर | Legs stiff ~ खुट्टा सिधा कडा पारेर | On your head ~ टाउकोले
What makes your body bend easily? ~ शरीर लचिलो केले बनाउँछ? || Stretching ~ तन्काउने व्यायाम | Sitting all day ~ दिनभरि बस्नाले | Eating sweets ~ मिठाई खानाले
Friends stand on each other’s knees and shoulders. It is a... ~ साथीहरू मिलेर एकमाथि अर्को चढ्ने खेल कुन हो? || Pyramid ~ पिरामिड | Relay ~ रिले | Race ~ दौड
Your head hurts in gymnastics. What do you do? ~ जिम्न्यास्टिक गर्दा टाउको दुख्यो। के गर्ने? || Stop and tell the teacher ~ रोकिएर शिक्षकलाई भन्ने | Go on ~ गरिरहने | Hide ~ लुक्ने
What should you take off before you roll? ~ गुल्टी मार्नुअघि के फुकाल्ने? |glasses| Glasses and watch ~ चस्मा र घडी | Socks only ~ मोजा मात्र | Nothing ~ केही पनि होइन
Hanging from a bar makes these strong. ~ डन्डीमा झुन्डिँदा के बलियो हुन्छ? |flexed-biceps| Arms ~ पाखुरा | Ears ~ कान | Teeth ~ दाँत`}),
wk('Local games ~ स्थानीय खेल','Old games need little, but give much fun. ~ पुराना खेललाई थोरै सामान चाहिन्छ, रमाइलो धेरै हुन्छ।','kite',{m:[()=>{const G=[['Dandi biyo','डन्डीबियो','a long stick hits a small stick','लामो डन्डीले सानो बियो हानिने'],['Kabaddi','कबड्डी','you hold your breath, touch and run back','सास रोकेर छोई फर्किने'],['Marbles','गुच्चा','you flick small glass balls','काँचका साना गोली हानिने'],['Hide and seek','लुकामारी','one finds and the others hide','एउटाले खोज्ने, अरू लुक्ने'],['Tug of war','डोरी तान्ने खेल','two teams pull a rope','दुई टोलीले डोरी तान्ने'],['Blind man’s buff','आँखा छोपी खेल','you catch friends with your eyes covered','आँखा छोपेर साथी समात्ने'],['Hopscotch','पिल्लु','you hop on squares on the ground','भुइँका कोठामा एक खुट्टाले उफ्रने'],['Kho kho','खो खो','players sit in a line and take turns to chase','लाइनमा बसी पालैपालो लखेट्ने'],['Sack race','बोरा दौड','you hop in a sack','बोराभित्र पसी उफ्रने'],['Bagh chal','बाघचाल','4 tigers and 20 goats play on a board','4 बाघ र 20 बाख्राले पाटीमा खेलिने'],['Musical chairs','सङ्गीतमय कुर्सी दौड','you sit when the music stops','सङ्गीत रोकिँदा कुर्सीमा बस्ने']],[a,x,y]=shuf(G);return q([`Which game is it? In this game ${a[2]}.`,`${a[3]} खेल कुन हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
Why should we keep playing local games? ~ स्थानीय खेल किन खेलिरहने? || They are our culture ~ ती हाम्रो संस्कृति हुन् | They cost a lot ~ महँगा छन् | They need a computer ~ कम्प्युटर चाहिन्छ
Which local game is a board game from Nepal? ~ नेपालको पाटीमा खेलिने खेल कुन हो? |tiger| Bagh chal ~ बाघचाल | Relay ~ रिले | Kabaddi ~ कबड्डी`}),
wk('Football ~ फुटबल','Kick, pass, dribble. Only the goalkeeper uses hands. ~ हान, पास देऊ, गुडाऊ। गोलरक्षकले मात्र हात चलाउँछ।','soccer-ball',{f:`
How many players are in a football team on the field? ~ मैदानमा एउटा फुटबल टोलीका कति खेलाडी हुन्छन्? |soccer-ball| 11 | 6 | 5
Who can use hands in football? ~ फुटबलमा कसले हात प्रयोग गर्न पाउँछ? |goal-net| Goalkeeper ~ गोलरक्षक | Everyone ~ सबैले | No one ever ~ कहिल्यै कसैले पाउँदैन
Moving the ball with small kicks is... ~ सानो हानाइले बल गुडाउँदै लैजानु के हो? |soccer-ball| Dribbling ~ ड्रिब्लिङ | Serving ~ सर्भिस | Bowling ~ बलिङ
Giving the ball to a teammate is... ~ बल साथीलाई दिनु के हो? |soccer-ball| Passing ~ पास | Fouling ~ फाउल | Sleeping ~ सुताइ
What does a red card mean? ~ रातो कार्डको अर्थ के हो? |red-square| Leave the field ~ मैदानबाट बाहिर जाने | Well done ~ स्याबास | Goal ~ गोल
What does a yellow card mean? ~ पहेँलो कार्डको अर्थ के हो? |yellow-square| Warning ~ चेतावनी | Goal ~ गोल | Half time ~ मध्यान्तर
When is it a goal? ~ गोल कहिले हुन्छ? |goal-net| The whole ball crosses the goal line ~ पूरै बलले गोल रेखा काटेपछि | The ball hits a post ~ बल पोलमा लागेपछि | A player falls ~ खेलाडी लडेपछि
Which part of the foot passes best? ~ पास दिन खुट्टाको कुन भाग राम्रो? |foot| Inside ~ भित्री भाग | Toe nail ~ नङ | Heel only ~ कुर्कुच्चा मात्र
Who runs the game with a whistle? ~ सिठी बजाई खेल कसले खेलाउँछ? || Referee ~ रेफ्री | Goalkeeper ~ गोलरक्षक | Crowd ~ दर्शक
The other team wins. What do you do? ~ अर्को टोलीले जित्यो। के गर्ने? |handshake| Shake hands ~ हात मिलाउने | Shout at them ~ कराउने | Kick the ball away ~ बल फाल्ने
How long is a full football match? ~ पूरा फुटबल खेल कति मिनेटको हुन्छ? |stopwatch| 90 minutes ~ 90 मिनेट | 10 minutes ~ 10 मिनेट | 300 minutes ~ 300 मिनेट
What does a team need most? ~ टोलीलाई सबैभन्दा बढी के चाहिन्छ? || Working together ~ मिलेर खेल्नु | Costly shoes ~ महँगो जुत्ता | A loud voice ~ ठुलो आवाज`}),
wk('Volleyball and other ball games ~ भलिबल र अन्य बल खेल','Volleyball is the national game of Nepal. ~ भलिबल नेपालको राष्ट्रिय खेल हो।','volleyball',{s:`
Which one belongs to volleyball? ~ भलिबलसँग मिल्ने कुन हो? | Spike ~ स्पाइक, High net ~ अग्लो जाली, Serve over the net ~ जालीमाथिबाट सर्भिस | The ball flies over a net. ~ बल जालीमाथिबाट जान्छ।
Which one belongs to cricket? ~ क्रिकेटसँग मिल्ने कुन हो? | Bat ~ ब्याट, Wicket ~ विकेट, Six runs ~ छ रन | You hit, run and catch. ~ यसमा हानिन्छ, दौडिन्छ र समातिन्छ।
Which one belongs to basketball? ~ बास्केटबलसँग मिल्ने कुन हो? | Hoop ~ रिङ, Bouncing the ball ~ बल उफार्दै लैजानु | You throw the ball in a ring. ~ बल रिङमा हालिन्छ।`,f:`
What is the national game of Nepal? ~ नेपालको राष्ट्रिय खेल कुन हो? |volleyball| Volleyball ~ भलिबल | Cricket ~ क्रिकेट | Golf ~ गल्फ
How many players are in a volleyball team on court? ~ भलिबल कोर्टमा एउटा टोलीका कति खेलाडी हुन्छन्? |volleyball| 6 | 11 | 2
How many times can a volleyball team touch the ball? ~ भलिबलमा एक टोलीले बल कति पटक छुन पाउँछ? |volleyball| 3 | 10 | 1
How many balls are in one cricket over? ~ क्रिकेटको एक ओभरमा कति बल हुन्छ? |cricket-game| 6 | 11 | 3
Which game uses a shuttlecock? ~ कुन खेलमा शटलकक चाहिन्छ? |badminton| Badminton ~ ब्याडमिन्टन | Football ~ फुटबल | Kabaddi ~ कबड्डी`}),
wk('Strong, fast and bendy ~ बल, गति र लचकता','A fit body is strong, fast and bends well. ~ तन्दुरुस्त शरीर बलियो, छिटो र लचिलो हुन्छ।','flexed-biceps',{s:`
Which one builds strength? ~ बल बढाउने व्यायाम कुन हो? | Push-ups ~ पुस अप, Climbing a rope ~ डोरी चढ्नु, Pull-ups ~ पुल अप | Muscles work hard. ~ यसमा मांसपेशीले धेरै काम गर्छ।
Which one builds speed? ~ गति बढाउने व्यायाम कुन हो? | Short sprints ~ छोटो तेज दौड, Shuttle run ~ सटल रन | You move as fast as you can. ~ यसमा सकेसम्म छिटो दौडिन्छ।
Which one makes you bend better? ~ लचकता बढाउने व्यायाम कुन हो? | Touching your toes ~ खुट्टाका औँला छुनु, Side bends ~ छेउतिर झुक्नु, Butterfly stretch ~ पुतली आसन | It stretches the muscles. ~ यसले मांसपेशी तन्काउँछ।`,f:`
What makes bones strong? ~ हड्डी केले बलियो बनाउँछ? |bone| Milk and sunlight ~ दुध र घाम | Fizzy drinks ~ कोक जस्ता पेय | Sweets ~ मिठाई
What moves our bones? ~ हड्डीलाई केले चलाउँछ? |flexed-biceps| Muscles ~ मांसपेशी | Hair ~ कपाल | Nails ~ नङ
Where does the arm bend? ~ हात कहाँबाट खुम्चिन्छ? || Elbow ~ कुहिनो | Knee ~ घुँडा | Neck ~ घाँटी
Where does the leg bend? ~ खुट्टा कहाँबाट खुम्चिन्छ? |leg| Knee ~ घुँडा | Elbow ~ कुहिनो | Shoulder ~ काँध
Skipping with a rope is good for the... ~ डोरी खेल्नाले के बलियो हुन्छ? |anatomical-heart| Heart ~ मुटु | Ears ~ कान | Nails ~ नङ
Carrying a very heavy bag every day hurts the... ~ दिनदिनै धेरै गह्रौँ झोला बोक्दा के दुख्छ? |backpack| Back ~ ढाड | Nose ~ नाक | Tongue ~ जिब्रो`}),
wk('Yoga ~ योग','Breathe slowly. Never push hard. ~ बिस्तारै सास फेर। जबरजस्ती नगर।','person-in-lotus-position',{m:[()=>{const Y=[['Tadasana','ताडासन','mountain or palm tree','सिधा उभिने ताडको रूख'],['Vrikshasana','वृक्षासन','tree on one leg','एक खुट्टामा उभिने रूख'],['Bhujangasana','भुजङ्गासन','cobra','सर्प'],['Padmasana','पद्मासन','lotus','कमल'],['Dhanurasana','धनुरासन','bow','धनु'],['Vajrasana','वज्रासन','sitting on your heels','कुर्कुच्चामाथि बसाइ'],['Shavasana','शवासन','lying still to rest','नचली सुतेर आराम']],[a,x,y]=shuf(Y);return q([`Which yoga pose is like this: ${a[2]}?`,`“${a[3]}” जस्तो आसन कुन हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]],'person-in-lotus-position')}],f:`
What does yoga train? ~ योगले के राम्रो बनाउँछ? |person-in-lotus-position| Body and mind ~ शरीर र मन | Only hair ~ कपाल मात्र | Only shoes ~ जुत्ता मात्र
When is a good time for yoga? ~ योग गर्ने राम्रो समय कुन हो? |sunrise| Morning, empty stomach ~ बिहान खाली पेट | Right after lunch ~ खाना खाएलगत्तै | At midnight ~ मध्यरातमा
Slow deep breathing exercise is called... ~ गहिरो सास फेर्ने अभ्यासलाई के भनिन्छ? || Pranayama ~ प्राणायाम | Football ~ फुटबल | Relay ~ रिले
A pose hurts. What do you do? ~ आसन गर्दा दुख्यो। के गर्ने? || Stop gently ~ बिस्तारै रोकिने | Push harder ~ झन् जोड गर्ने | Hold your breath ~ सास थुन्ने
Where should you do yoga? ~ योग कहाँ गर्ने? || Quiet, airy place ~ शान्त र हावा चल्ने ठाउँमा | Busy road ~ व्यस्त सडकमा | Smoky room ~ धुवाँ भएको कोठामा
How does yoga help you study? ~ योगले पढाइमा कसरी मद्दत गर्छ? |brain| The mind stays calm ~ मन शान्त हुन्छ | It writes for you ~ लेखिदिन्छ | It adds noise ~ हल्ला थप्छ`}),
wk('Fair play ~ असल खेल भावना','Follow the rules. Win kindly. Lose bravely. ~ नियम मान। नम्र भई जित। हिम्मतले हार।','trophy',{s:`
Which one is fair play? ~ असल खेल भावना कुन हो? | Shaking hands ~ हात मिलाउनु, Following the rules ~ नियम मान्नु, Helping a fallen player ~ लडेको खेलाडीलाई उठाउनु, Saying well played ~ राम्रो खेल्यौ भन्नु | Respect makes games fun. ~ आदरले खेल रमाइलो बनाउँछ।
Which one is not fair play? ~ खराब खेल भावना कुन हो? | Pushing ~ धकेल्नु, Cheating ~ छल गर्नु, Shouting at the referee ~ रेफ्रीलाई कराउनु, Laughing at losers ~ हार्नेलाई हाँस्नु | It spoils the game. ~ यसले खेल बिगार्छ।`,f:`
You win a race. What do you do? ~ दौड जित्यौ। के गर्ने? |trophy| Thank the others ~ अरूलाई धन्यवाद भन्ने | Boast ~ धाक लगाउने | Tease them ~ जिस्क्याउने
You lose a game. What do you say? ~ खेल हार्‍यौ। के भन्ने? || Well done to the winner ~ जित्नेलाई बधाई | You cheated ~ तिमीले छल गर्‍यौ | I quit for ever ~ अब कहिल्यै खेल्दिनँ
A small child wants to play too. What do you do? ~ सानो बच्चा पनि खेल्न चाहन्छ। के गर्ने? || Let them join ~ खेल्न दिने | Send them away ~ पठाइदिने | Laugh ~ हाँस्ने`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Lines and shapes in drawing ~ चित्रमा रेखा र आकृति','Every drawing starts with lines and shapes. ~ हरेक चित्र रेखा र आकृतिबाट सुरु हुन्छ।','pencil',{s:`
Which thing is drawn from a circle? ~ वृत्तबाट बन्ने चित्र कुन हो? | Sun ~ सूर्य, Ball ~ बल, Full moon ~ पूर्णिमाको चन्द्रमा | It is round. ~ यो गोलो छ।
Which thing is drawn from a triangle? ~ त्रिभुजबाट बन्ने चित्र कुन हो? | Mountain ~ हिमाल, Slice of pizza ~ पिजाको टुक्रा, Tent ~ पाल | It has a pointed top. ~ यसको टुप्पो चुच्चो छ।
Which thing is drawn from a rectangle? ~ आयतबाट बन्ने चित्र कुन हो? | Door ~ ढोका, Book ~ किताब, Bus ~ बस | It has 4 corners. ~ यसका 4 कुना छन्।`,f:`
Which line looks like a sea wave? ~ समुद्रको छाल जस्तो रेखा कुन हो? |water-wave| Wavy ~ लहरिलो | Straight ~ सिधा | Dotted ~ थोप्ले
Which pencil is the softest and darkest? ~ सबैभन्दा नरम र गाढा पेन्सिल कुन हो? |pencil| 6B | 2H | HB
Things far away are drawn... ~ टाढाका वस्तु कसरी बनाउने? |snow-capped-mountain| Smaller ~ सानो | Bigger ~ ठुलो | Upside down ~ उल्टो
What makes a ball look round in a drawing? ~ चित्रमा बललाई गोलो केले देखाउँछ? || Shading ~ छाया | A title ~ शीर्षक | Glue ~ गम
What does symmetry mean? ~ सममिति भनेको के हो? |butterfly| Both halves match ~ दुवै आधा उस्तै | One half is empty ~ एउटा आधा खाली | No lines ~ रेखा नहुनु`}),
wk('Mixing colours ~ रङ मिसाऔँ','Red, yellow and blue are the first colours. ~ रातो, पहेँलो र निलो आधारभूत रङ हुन्।','artist-palette',{m:[()=>{const M=[['red and yellow','रातो र पहेँलो',['Orange','सुन्तला रङ']],['blue and yellow','निलो र पहेँलो',['Green','हरियो']],['red and blue','रातो र निलो',['Purple','बैजनी']],['red and white','रातो र सेतो',['Pink','गुलाबी']],['black and white','कालो र सेतो',['Grey','खरानी']]],[a,x,y]=shuf(M);return q([`What do you get when you mix ${a[0]}?`,`${a[1]} मिसाउँदा कुन रङ बन्छ?`],a[2],[x[2],y[2]],[[`${a[0][0].toUpperCase()+a[0].slice(1)} make ${a[2][0].toLowerCase()}.`,`${a[1]} मिसाउँदा ${a[2][1]} बन्छ।`]],'artist-palette')}],s:`
Which one is a primary colour? ~ आधारभूत रङ कुन हो? | Red ~ रातो, Yellow ~ पहेँलो, Blue ~ निलो | You cannot make it by mixing. ~ यो मिसाएर बनाउन सकिँदैन।
Which colour is made by mixing two? ~ दुई रङ मिसाएर बन्ने रङ कुन हो? | Green ~ हरियो, Orange ~ सुन्तला रङ, Purple ~ बैजनी | It is a secondary colour. ~ यो द्वितीय रङ हो।`,f:`
Which colours feel warm? ~ न्यानो लाग्ने रङ कुन हुन्? |sun| Red and orange ~ रातो र सुन्तला रङ | Blue and green ~ निलो र हरियो | Grey and blue ~ खरानी र निलो
Which colours feel cool? ~ शीतल लाग्ने रङ कुन हुन्? |snowflake| Blue and green ~ निलो र हरियो | Red and orange ~ रातो र सुन्तला रङ | Yellow and red ~ पहेँलो र रातो
How do you make a colour lighter? ~ रङलाई फिक्का कसरी बनाउने? || Add white ~ सेतो थपेर | Add black ~ कालो थपेर | Add salt ~ नुन थपेर
How do you make a colour darker? ~ रङलाई गाढा कसरी बनाउने? || Add a little black ~ अलिकति कालो थपेर | Add white ~ सेतो थपेर | Add milk ~ दुध थपेर`}),
wk('Painting ~ चित्र रङ्ग्याऔँ','Wash the brush before a new colour. ~ नयाँ रङ लिनुअघि ब्रस धोऊ।','paintbrush',{f:`
What do you do before using a new colour? ~ नयाँ रङ लिनुअघि के गर्ने? |paintbrush| Wash the brush ~ ब्रस धुने | Bend the brush ~ ब्रस बङ्ग्याउने | Eat lunch ~ खाजा खाने
Where do you mix paints? ~ रङ कहाँ मिसाउने? |artist-palette| On a palette ~ प्यालेटमा | On the floor ~ भुइँमा | On a book ~ किताबमा
What does more water do to water colour? ~ जलरङमा पानी थप्दा के हुन्छ? |droplet| Makes it lighter ~ फिक्का हुन्छ | Makes it hard ~ कडा हुन्छ | Burns it ~ जल्छ
Which part do you paint first in a landscape? ~ प्राकृतिक दृश्यमा पहिले के रङ्ग्याउने? |sunrise-over-mountains| The sky at the back ~ पछाडिको आकाश | Tiny flowers in front ~ अगाडिका साना फूल | Your name ~ आफ्नो नाम
A picture of hills, rivers and trees is a... ~ डाँडा, नदी र रूखको चित्र के हो? |national-park| Landscape ~ प्राकृतिक दृश्य | Portrait ~ व्यक्ति चित्र | Map ~ नक्सा
A picture of a person’s face is a... ~ मानिसको अनुहारको चित्र के हो? |framed-picture| Portrait ~ व्यक्ति चित्र | Landscape ~ प्राकृतिक दृश्य | Still life ~ वस्तु चित्र
A picture of fruit in a bowl is a... ~ कचौरामा राखेका फलफूलको चित्र के हो? |grapes| Still life ~ वस्तु चित्र | Portrait ~ व्यक्ति चित्र | Landscape ~ प्राकृतिक दृश्य
Which brush paints thin lines? ~ मसिनो रेखा कुन ब्रसले बन्छ? |paintbrush| Thin pointed one ~ मसिनो चुच्चो ब्रस | Wide flat one ~ फराकिलो ब्रस | A broom ~ कुचो
The painting is wet. What do you do? ~ चित्र भिजेको छ। के गर्ने? || Let it dry flat ~ समथर ठाउँमा सुकाउने | Fold it ~ पट्याउने | Rub it ~ रगड्ने
How do you talk about a friend’s picture? ~ साथीको चित्रबारे कसरी बोल्ने? |thumbs-up| Say what you like ~ मन परेको कुरा भन्ने | Say it is ugly ~ नराम्रो भन्ने | Tear it ~ च्यात्ने
Which area is famous for wall paintings made by women? ~ महिलाले भित्तामा बनाउने चित्रका लागि कुन क्षेत्र प्रसिद्ध छ? || Mithila ~ मिथिला | Everest ~ सगरमाथा | Rara Lake ~ रारा ताल
Painted cloth pictures of Buddhist stories are... ~ कपडामा बनाइने बौद्ध चित्रलाई के भनिन्छ? || Thangka ~ थाङ्का | Topi ~ टोपी | Diyo ~ दियो`}),
wk('Printing ~ छापा कला','Dip, press, lift. ~ रङमा चोब, थिच, उठाऊ।','leaf-fluttering-in-wind',{f:`
What do you do first to make a leaf print? ~ पातको छापा बनाउन पहिले के गर्ने? |leafy-green| Paint the leaf ~ पातमा रङ लगाउने | Frame it ~ फ्रेम गर्ने | Cook the leaf ~ पात पकाउने
After you paint the leaf, what do you do? ~ पातमा रङ लगाएपछि के गर्ने? |leafy-green| Press it on paper ~ कागजमा थिच्ने | Wash the paper ~ कागज धुने | Eat it ~ खाने
Which vegetable is easy to cut into a stamp? ~ छापा कुँद्न सजिलो तरकारी कुन हो? |potato| Potato ~ आलु | Spinach ~ पालुङ्गो | Pea ~ केराउ
Which cut vegetable makes a flower print? ~ काटेर छाप्दा फूल जस्तो देखिने तरकारी कुन हो? || Lady’s finger ~ रामतोरियाँ | Potato ~ आलु | Pea ~ केराउ
What part of your hand makes a tiny print? ~ हातको कुन भागले सानो छापा बन्छ? || Fingertip ~ औँलाको टुप्पो | Elbow ~ कुहिनो | Palm ~ हत्केला
Which one makes a dotted print? ~ थोप्ला थोप्ला छापा केले बन्छ? |sponge| Sponge ~ स्पन्ज | Ruler ~ स्केल | Glass ~ काँच
Your print is too wet and blotty. What do you do? ~ छापा लतपतियो। के गर्ने? || Use less paint ~ रङ कम लगाउने | Use more paint ~ रङ धेरै लगाउने | Add water ~ पानी थप्ने
Repeating one print again and again makes a... ~ एउटै छापा बारम्बार राख्दा के बन्छ? || Pattern ~ बुट्टा | Song ~ गीत | Story ~ कथा
Put paper on a coin and rub with a pencil. What do you see? ~ सिक्कामाथि कागज राखी पेन्सिलले रगड्दा के देखिन्छ? |coin| Marks of the coin ~ सिक्काको बुट्टा | A hole ~ प्वाल | A real coin ~ साँचो सिक्का
Where is block printing used? ~ ठप्पा छाप्ने कला केमा प्रयोग हुन्छ? || On cloth ~ कपडामा | On water ~ पानीमा | On air ~ हावामा
Which paper made in Nepal is good for printing? ~ छापाका लागि राम्रो नेपाली कागज कुन हो? |scroll| Lokta paper ~ लोक्ता कागज | Plastic sheet ~ प्लास्टिक | Glass ~ काँच
What do you do after printing? ~ छापा बनाइसकेपछि के गर्ने? |soap| Clean the table and hands ~ टेबुल र हात सफा गर्ने | Leave the mess ~ फोहोर छोड्ने | Hide the paint ~ रङ लुकाउने`}),
wk('Clay and models ~ माटाका कला','Knead, shape, smooth and dry. ~ मुछ, आकार देऊ, चिल्लो बनाऊ र सुकाऊ।','amphora',{f:`
What do you do first with clay? ~ माटोलाई पहिले के गर्ने? || Knead it soft ~ मुछेर नरम बनाउने | Paint it ~ रङ लगाउने | Fire it ~ पोल्ने
Clay is too dry and cracks. What do you add? ~ माटो सुक्खा भई चर्कियो। के थप्ने? |droplet| A little water ~ अलिकति पानी | Oil paint ~ तेल रङ | Stones ~ ढुङ्गा
Long clay ropes turned round make a... ~ माटाका लामा डोरी घुमाउँदै के बनाइन्छ? |amphora| Coil pot ~ डोरी विधिको भाँडो | Flat map ~ चेप्टो नक्सा | Paper boat ~ कागजको डुङ्गा
Pushing a thumb into a clay ball makes a... ~ माटाको डल्लोमा बुढी औँला गाडेर के बन्छ? || Pinch pot ~ चिम्टी विधिको भाँडो | Kite ~ चङ्गा | Book ~ किताब
What does a potter turn? ~ कुमालेले के घुमाउँछ? || Wheel ~ चक्र | Clock ~ घडी | Page ~ पाना
Which place is famous for pottery? ~ माटाका भाँडाका लागि प्रसिद्ध ठाउँ कुन हो? || Thimi in Bhaktapur ~ भक्तपुरको ठिमी | Namche ~ नाम्चे | Rara ~ रारा
Why are clay pots fired? ~ माटाका भाँडा किन पोलिन्छ? |fire| To make them hard ~ कडा बनाउन | To make them soft ~ नरम बनाउन | To make them sweet ~ गुलियो बनाउन
How do you join two clay parts? ~ माटाका दुई भाग कसरी जोड्ने? || Scratch and wet them ~ कोतरेर भिजाई | Tie with hair ~ कपालले बाँधेर | Blow on them ~ फुकेर
Which clay thing do we light at Tihar? ~ तिहारमा बालिने माटाको सामग्री कुन हो? |diya-lamp| Diyo ~ दियो | Plate ~ थाल | Brick ~ इँटा
What should you do with a model before you paint it? ~ रङ लगाउनुअघि नमुनालाई के गर्ने? || Let it dry ~ सुकाउने | Break it ~ फुटाउने | Wet it ~ भिजाउने
A model you can see from all sides is... ~ सबैतिरबाट हेर्न सकिने नमुना कस्तो हुन्छ? || Three-dimensional ~ त्रिआयामिक | Flat ~ समतल | A line ~ रेखा
What can you use when there is no clay? ~ माटो नभए केले नमुना बनाउने? || Flour dough ~ मुछेको पिठो | Water ~ पानी | Smoke ~ धुवाँ`}),
wk('Paper craft and collage ~ कागज कला र कोलाज','Cut, tear, fold and paste. ~ काट, च्यात, पट्याऊ र टाँस।','scissors',{s:`
Which one joins paper? ~ कागज जोड्न के चाहिन्छ? | Glue ~ गम, Tape ~ टेप, Stapler ~ स्टेपलर | It holds pieces together. ~ यसले टुक्रा जोड्छ।
Which one can cut or tear paper? ~ कागज काट्न वा च्यात्न के चाहिन्छ? | Scissors ~ कैँची, Your fingers ~ औँला | It makes small pieces. ~ यसले ससाना टुक्रा बनाउँछ।
Which old thing can become art? ~ कुन पुरानो वस्तुबाट कला बनाउन सकिन्छ? | Newspaper ~ पत्रिका, Egg tray ~ अन्डाको ट्रे, Bottle caps ~ बोतलका बिर्का | Waste can be made new. ~ फालिने वस्तुबाट नयाँ कुरा बन्छ।`,f:`
Pasting pieces of paper to make a picture is... ~ कागजका टुक्रा टाँसेर चित्र बनाउनु के हो? || Collage ~ कोलाज | Drill ~ कवाज | Yoga ~ योग
Folding paper into shapes is... ~ कागज पट्याएर आकृति बनाउने कला के हो? || Origami ~ ओरिगामी | Pottery ~ माटाको कला | Cooking ~ पाककला
How do you pass scissors to a friend? ~ साथीलाई कैँची कसरी दिने? |scissors| Handle first ~ बिँड साथीतिर पारेर | Blade first ~ धार साथीतिर पारेर | Throw them ~ फालेर
Which part do you paste first in a collage? ~ कोलाजमा पहिले के टाँस्ने? || Background ~ पछाडिको भाग | Tiny top piece ~ माथिको सानो टुक्रा | Your name ~ आफ्नो नाम
What is a mask for in a play? ~ नाटकमा मुखुण्डो केका लागि हो? || To show a character ~ पात्र देखाउन | To eat ~ खान | To sleep ~ सुत्न`}),
wk('Singing ~ गायन','Sa Re Ga Ma Pa Dha Ni Sa. ~ सा रे ग म प ध नि सा।','microphone',{m:[()=>{const S=[['Sa','सा'],['Re','रे'],['Ga','ग'],['Ma','म'],['Pa','प'],['Dha','ध'],['Ni','नि']],i=R(0,5),b=R(0,1),x=S[b?i+1:i],a=S[b?i:i+1];return q(b?[`Which note comes just before ${x[0]}?`,`${x[1]} भन्दा ठिक अघि कुन स्वर आउँछ?`]:[`Which note comes just after ${x[0]}?`,`${x[1]} पछि तुरुन्तै कुन स्वर आउँछ?`],a,shuf(S.filter(y=>y!==a&&y!==x)).slice(0,2),[['Sa, Re, Ga, Ma, Pa, Dha, Ni, Sa.','सा, रे, ग, म, प, ध, नि, सा।']],'musical-note')}],f:`
How many main notes are there in sargam? ~ सरगममा मुख्य स्वर कति ओटा हुन्छन्? |musical-notes| 7 | 3 | 12
What is our national anthem? ~ हाम्रो राष्ट्रिय गान कुन हो? |flag-nepal| Sayaun thunga phulka ~ सयौँ थुँगा फूलका | Resham firiri ~ रेसम फिरिरी | A birthday song ~ जन्मदिनको गीत
Who wrote our national anthem? ~ राष्ट्रिय गानका रचनाकार को हुन्? |flag-nepal| Byakul Maila ~ व्याकुल माइला | Araniko ~ अरनिको | Mahabir Pun ~ महावीर पुन
How do you stand for the national anthem? ~ राष्ट्रिय गान गाउँदा कसरी उभिने? |flag-nepal| Straight and still ~ सिधा र नचली | Dancing ~ नाचेर | Sitting on the ground ~ भुइँमा बसेर
The steady beat of a song is called... ~ गीतको बराबर चल्ने गतिलाई के भनिन्छ? |drum| Rhythm ~ ताल | Paint ~ रङ | Clay ~ माटो`}),
wk('Musical instruments ~ बाजा','Some are hit, some are blown, some have strings. ~ कुनै ठोकिन्छ, कुनै फुकिन्छ, कुनैमा तार हुन्छ।','long-drum',{s:`
Which one do you beat? ~ हात वा गजाले ठटाएर बजाउने बाजा कुन हो? | Madal ~ मादल, Damaha ~ दमाहा, Tabla ~ तबला | It has skin stretched on it. ~ यसमा छाला तन्काइएको हुन्छ।
Which one do you blow? ~ फुकेर बजाउने बाजा कुन हो? | Bansuri ~ बाँसुरी, Sanai ~ सनई, Narsingha ~ नरसिङ्गा | Air makes the sound. ~ हावाले आवाज निकाल्छ।
Which one has strings? ~ तार भएको बाजा कुन हो? | Sarangi ~ सारङ्गी, Guitar ~ गितार, Tungna ~ टुङ्ना | The strings shake and sing. ~ तार हल्लिँदा आवाज निस्कन्छ।`,f:`
Which one is two metal plates clashed together? ~ दुई धातुका पाता ठोकेर बजाउने बाजा कुन हो? || Jhyali ~ झ्याली | Madal ~ मादल | Sarangi ~ सारङ्गी
Which community is famous for playing the sarangi? ~ सारङ्गी बजाउन प्रसिद्ध समुदाय कुन हो? || Gandharva ~ गन्धर्व | Sherpa ~ शेर्पा | Tharu ~ थारु
What is a bansuri made of? ~ बाँसुरी केबाट बन्छ? |flute| Bamboo ~ बाँस | Stone ~ ढुङ्गा | Glass ~ काँच
Which traditional music is played at weddings? ~ बिहेमा बजाइने परम्परागत बाजा कुन हो? || Panche baja ~ पञ्चे बाजा | Piano ~ पियानो | Radio ~ रेडियो`}),
wk('Dance ~ नाच','Listen to the beat. Let your face tell the story. ~ ताल सुन। अनुहारले कथा सुनाऊ।','drum',{m:[()=>{const D=[['Maruni','मारुनी','Magar','मगर'],['Ghatu','घाटु','Gurung','गुरुङ'],['Tamang selo','सेलो','Tamang','तामाङ'],['Dhan nach','धान नाच','Limbu','लिम्बु'],['Sakela','साकेला','Rai','राई'],['Sakhiya','सखिया','Tharu','थारु'],['Lakhe','लाखे','Newar','नेवार'],['Jhijhiya','झिझिया','Maithil','मैथिल'],['Shebru','स्याब्रु','Sherpa','शेर्पा']],[a,x,y]=shuf(D);return q([`Which dance is well known in the ${a[2]} community?`,`${a[3]} समुदायको प्रसिद्ध नाच कुन हो?`],[a[0].replace('Tamang selo','Selo'),a[1]],[[x[0].replace('Tamang selo','Selo'),x[1]],[y[0].replace('Tamang selo','Selo'),y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
What do dancers follow? ~ नाच्नेले के पछ्याउँछन्? |drum| The beat ~ ताल | The clock ~ घडी | The map ~ नक्सा
What shows feelings in a dance? ~ नाचमा भाव केले देखिन्छ? |smiling-face-with-smiling-eyes| Face and hands ~ अनुहार र हात | Shoes ~ जुत्ता | Bag ~ झोला
Hand signs in classical dance are called... ~ शास्त्रीय नाचमा हातका इसारालाई के भनिन्छ? || Mudra ~ मुद्रा | Relay ~ रिले | Drill ~ कवाज
How should we see dances of other communities? ~ अरू समुदायका नाचलाई कसरी हेर्ने? || With respect ~ आदरले | With teasing ~ जिस्क्याएर | With anger ~ रिसाएर
What do friends need to dance in step? ~ साथीसँग एउटै चालमा नाच्न के चाहिन्छ? || Practice together ~ सँगै अभ्यास | A phone ~ फोन | Sweets ~ मिठाई`}),
wk('Acting ~ अभिनय','Speak loudly and clearly. Face the audience. ~ ठुलो र प्रस्ट बोल। दर्शकतिर फर्क।','clapper-board',{f:`
Acting without words is called... ~ नबोली गरिने अभिनयलाई के भनिन्छ? || Mime ~ मूक अभिनय | Song ~ गीत | Speech ~ भाषण
People who watch a play are the... ~ नाटक हेर्नेलाई के भनिन्छ? |ticket| Audience ~ दर्शक | Actors ~ कलाकार | Players ~ खेलाडी
Where do actors perform? ~ कलाकारले कहाँ अभिनय गर्छन्? || On a stage ~ मञ्चमा | On a roof ~ छानामा | In a well ~ इनारमा
The words an actor speaks are... ~ कलाकारले बोल्ने कुरालाई के भनिन्छ? |speech-balloon| Dialogue ~ संवाद | Price ~ मूल्य | Map ~ नक्सा
How do you act like a very old person? ~ वृद्धको अभिनय कसरी गर्ने? |old-man| Walk slowly with a stick ~ लौरो टेकी बिस्तारै हिँडेर | Run fast ~ छिटो दौडेर | Do a cartwheel ~ कार्टह्विल गरेर
How do you act as if you are scared? ~ डराएको अभिनय कसरी गर्ने? |fearful-face| Open eyes wide and shake ~ आँखा ठुलो पारी काँपेर | Yawn ~ हाई काढेर | Laugh ~ हाँसेर
How do you act as if you are tired? ~ थाकेको अभिनय कसरी गर्ने? || Slow steps, droopy shoulders ~ बिस्तारै हिँडी काँध झारेर | High jumps ~ अग्लो उफ्रेर | Loud song ~ ठुलो गीत गाएर
Clothes worn for a part are the... ~ पात्रअनुसार लगाइने लुगालाई के भनिन्छ? || Costume ~ वेशभूषा | Ticket ~ टिकट | Curtain ~ पर्दा
What do you do before the real show? ~ साँचो प्रदर्शनअघि के गर्ने? || Practise many times ~ धेरै पटक अभ्यास गर्ने | Forget the lines ~ संवाद बिर्सने | Sleep on stage ~ मञ्चमा सुत्ने
You forget a line. What do you do? ~ संवाद बिर्सियौ। के गर्ने? || Stay calm and carry on ~ नआत्ती अगाडि बढ्ने | Run away ~ भाग्ने | Leave the play ~ नाटक छोड्ने
What does the audience do at the end? ~ अन्त्यमा दर्शकले के गर्छन्? |clapping-hands| Clap ~ ताली बजाउँछन् | Throw things ~ सामान फाल्छन् | Sleep ~ सुत्छन्
A play on the street that teaches people is... ~ सडकमा देखाइने सिकाउने नाटक कुन हो? || Street drama ~ सडक नाटक | Olympics ~ ओलम्पिक | Picnic ~ वनभोज`})
];
}
