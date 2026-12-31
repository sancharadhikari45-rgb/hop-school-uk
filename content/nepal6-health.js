/* NEPAL CLASS 6 HEALTH, PHYSICAL AND CREATIVE ARTS, a whole school year: 32 weeks, five lessons in every week.
   No Class 6 unit list was found, so this covers the same areas as Classes 4 and 5, one step harder.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(106,'health'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[106].health = [
/* ---- first term ---- */
wk('Bones and muscles ~ हाड र मांसपेशी','Bones hold you up. Muscles pull bones to move you. ~ हाडले अड्याउँछ। मांसपेशीले तानेर चलाउँछ।','bone',{s:`
Which one is a hinge joint? ~ कब्जा जोर्नी कुन हो? | Knee ~ घुँडा, Elbow ~ कुहिनो | It opens and shuts like a door. ~ यो ढोका जस्तै खुल्छ र बन्द हुन्छ।
Which one is a ball and socket joint? ~ बल र सकेट जोर्नी कुन हो? | Shoulder ~ काँध, Hip ~ कम्मर | It moves all round. ~ यो चारैतिर घुम्छ।
Which one is a joint that does not move? ~ नचल्ने जोर्नी कुन हो? | Skull ~ खप्पर, Tooth in the jaw ~ बङ्गारामा गाडिएको दाँत | It is fixed. ~ यो स्थिर हुन्छ।`,f:`
Which bone protects the brain? ~ मस्तिष्कलाई जोगाउने हाड कुन हो? |skull| Skull ~ खप्पर | Rib ~ करङ | Thigh bone ~ फिलाको हाड
Which is the longest bone? ~ सबैभन्दा लामो हाड कुन हो? |bone| Thigh bone ~ फिलाको हाड | Finger bone ~ औँलाको हाड | Ear bone ~ कानको हाड
Where is the smallest bone? ~ सबैभन्दा सानो हाड कहाँ हुन्छ? |ear| Ear ~ कानमा | Nose ~ नाकमा | Foot ~ खुट्टामा
Which muscle works all your life without rest? ~ जीवनभर नरोकिई चल्ने मांसपेशी कुन हो? |anatomical-heart| Heart muscle ~ मुटुको | Arm muscle ~ पाखुराको | Leg muscle ~ खुट्टाको
What joins muscle to bone? ~ मांसपेशीलाई हाडसँग केले जोड्छ? || Tendon ~ टेन्डन | Nail ~ नङ | Hair ~ कपाल
What makes bones strong? ~ हाड केले बलियो बनाउँछ? |glass-of-milk| Calcium, sun and exercise ~ क्याल्सियम, घाम, व्यायाम | Sweets ~ मिठाई | Sitting ~ बसिरहनु
Where is new blood made? ~ नयाँ रगत कहाँ बन्छ? || Inside bones ~ हाडभित्र | In hair ~ कपालमा | In nails ~ नङमा`}),
wk('Nerves and senses ~ स्नायु र ज्ञानेन्द्रिय','Senses tell the brain. The brain decides. ~ ज्ञानेन्द्रियले मस्तिष्कलाई भन्छ, मस्तिष्कले निर्णय गर्छ।','brain',{m:[pairs([['Eye','आँखा',['Seeing','हेर्ने']],['Ear','कान',['Hearing and balance','सुन्ने र सन्तुलन']],['Nose','नाक',['Smelling','सुँघ्ने']],['Tongue','जिब्रो',['Tasting','स्वाद लिने']],['Skin','छाला',['Feeling touch and heat','स्पर्श र ताप थाहा पाउने']]],a=>`${a}: what is its job?`,a=>`${a}को काम के हो?`)],f:`
Which organ is the control centre? ~ शरीरको नियन्त्रण कक्ष कुन हो? |brain| Brain ~ मस्तिष्क | Liver ~ कलेजो | Kidney ~ मिर्गौला
What carries messages to the brain? ~ मस्तिष्कमा सन्देश केले लैजान्छ? || Nerves ~ स्नायु | Bones ~ हाड | Nails ~ नङ
You touch something hot and pull away at once. This is a... ~ तातो छुँदा हात तुरुन्तै हट्छ। यो के हो? |fire| Reflex ~ प्रतिक्षेप क्रिया | Habit ~ बानी | Dream ~ सपना
Which part of the eye lets light in? ~ आँखाको कुन भागबाट प्रकाश पस्छ? |eye| Pupil ~ नानी | Eyelash ~ परेला | Eyebrow ~ आँखीभौँ
Which part of the eye gives it colour? ~ आँखाको रङ कुन भागले दिन्छ? |eye| Iris ~ आइरिस | Lens ~ लेन्स | Tear ~ आँसु
Why do we blink? ~ आँखा किन झिम्क्याइन्छ? |eye| To wet and clean the eye ~ भिजाउन र सफा गर्न | To sleep ~ सुत्न | To see colours ~ रङ हेर्न
Which organ is the largest? ~ शरीरको सबैभन्दा ठुलो अङ्ग कुन हो? || Skin ~ छाला | Heart ~ मुटु | Eye ~ आँखा
What keeps the brain healthy? ~ मस्तिष्क केले स्वस्थ राख्छ? |bed| Sleep, food, exercise ~ निद्रा, खाना, व्यायाम | Loud noise ~ चर्को आवाज | Smoking ~ धूमपान`}),
wk('Growing up ~ किशोरावस्थाको परिवर्तन','Everyone grows at their own speed. That is normal. ~ सबै आफ्नै गतिमा बढ्छन्। यो सामान्य हो।','seedling',{f:`
The years from 10 to 19 are called... ~ 10 देखि 19 वर्षको उमेरलाई के भनिन्छ? || Adolescence ~ किशोरावस्था | Infancy ~ शैशवावस्था | Old age ~ वृद्धावस्था
Which change can happen to all adolescents? ~ सबै किशोरकिशोरीमा हुन सक्ने परिवर्तन कुन हो? || Growing taller fast ~ छिटो अग्लो हुनु | Losing bones ~ हाड हराउनु | Growing wings ~ पखेटा पलाउनु
Why do pimples often come at this age? ~ यो उमेरमा डन्डीफोर किन आउँछ? || Skin makes more oil ~ छालाले बढी चिल्लो निकाल्छ | Of bad luck ~ नराम्रो भाग्यले | Of reading ~ पढेर
What should you do with a pimple? ~ डन्डीफोर आउँदा के गर्ने? |soap| Wash gently, do not squeeze ~ बिस्तारै धुने, ननिचोर्ने | Scratch it ~ कोतर्ने | Cover with mud ~ हिलो लगाउने
A friend’s voice is changing. You should... ~ साथीको स्वर फेरिँदै छ। के गर्ने? || Treat it as normal ~ सामान्य रूपमा लिने | Laugh ~ हाँस्ने | Copy it ~ नक्कल गर्ने
Periods are... ~ महिनावारी के हो? || A healthy, natural process ~ स्वस्थ प्राकृतिक प्रक्रिया | A disease ~ रोग | Something shameful ~ लाजको कुरा
During a period, a girl can... ~ महिनावारीमा छात्राले के गर्न सक्छिन्? |school| Go to school and play ~ विद्यालय जान र खेल्न | Not eat ~ नखान | Not enter a house ~ घर नपस्न
How often should a pad be changed? ~ प्याड कति समयमा फेर्ने? || Every 4 to 6 hours ~ 4 देखि 6 घण्टामा | Once a week ~ हप्तामा एक पटक | Never ~ कहिल्यै होइन
Feelings may change quickly at this age. A good step is to... ~ यो उमेरमा मन छिटो बदलिन सक्छ। के गर्नु राम्रो? || Talk to someone you trust ~ विश्वासिलोसँग कुरा गर्ने | Keep it all inside ~ मनमै राख्ने | Break things ~ सामान फुटाउने
Who can answer questions about growing up? ~ शारीरिक परिवर्तनबारे कसलाई सोध्ने? || Parent, nurse or teacher ~ अभिभावक, नर्स वा शिक्षक | A stranger online ~ इन्टरनेटको अपरिचित | No one ~ कसैलाई होइन
Your body belongs to... ~ तिम्रो शरीर कसको हो? || You ~ आफ्नै | Your friends ~ साथीको | Everyone ~ सबैको
Someone pressures you to do what you do not want. Say... ~ मन नलागेको काम गर्न कर गरियो। के भन्ने? || No, and tell an adult ~ नाइँ, अनि ठुलालाई भन्ने | Yes ~ हुन्छ | Nothing ~ केही नभन्ने`}),
wk('Hygiene and posture ~ सरसफाइ र शारीरिक आसन','Back straight, screen at eye level, move every half hour. ~ ढाड सिधा, पर्दा आँखाको सिधामा, आधा घण्टामा चल।','person-standing',{s:`
Which one is good posture? ~ ठिक आसन कुन हो? | Sitting with a straight back ~ ढाड सिधा गरी बस्नु, Bending the knees to lift ~ घुँडा खुम्चाएर उठाउनु, Bag on both shoulders ~ झोला दुवै काँधमा | It protects the back. ~ यसले ढाडलाई जोगाउँछ।
Which one is bad posture? ~ गलत आसन कुन हो? | Reading while lying on one side ~ कोल्टे परेर पढ्नु, Bending over the phone ~ फोनमा झुकिरहनु, Heavy bag on one shoulder ~ एउटै काँधमा गह्रौँ झोला | It strains the neck or back. ~ यसले घाँटी वा ढाड दुखाउँछ।`,f:`
How heavy should a school bag be at most? ~ विद्यालयको झोला बढीमा कति गह्रौँ हुनुपर्छ? |backpack| A tenth of your weight ~ तौलको दश भागको एक भाग | Your own weight ~ आफू बराबर | Half your weight ~ तौलको आधा
How do you rest your eyes from a screen? ~ पर्दाबाट आँखालाई आराम कसरी दिने? |eye| Look far away every 20 minutes ~ 20 मिनेटमा टाढा हेर्ने | Move closer ~ नजिक सर्ने | Rub them ~ मिच्ने
What should you do before touching a wound? ~ घाउ छुनुअघि के गर्ने? |soap| Wash hands ~ हात धुने | Blow on it ~ फुक्ने | Use a leaf ~ पात लगाउने
How often should nails be cut? ~ नङ कति समयमा काट्ने? || Once a week ~ हप्तामा एक पटक | Once a year ~ वर्षमा एक पटक | Never ~ कहिल्यै होइन
Why should each person have their own towel? ~ हरेकको छुट्टै तौलिया किन चाहिन्छ? || To stop skin disease ~ छालाको रोग सर्न नदिन | To look rich ~ धनी देखिन | To save soap ~ साबुन जोगाउन
What is the right order after the toilet? ~ चर्पीपछिको ठिक क्रम कुन हो? |toilet| Flush, wash hands, dry ~ पानी हाल्ने, हात धुने, पुछ्ने | Eat, flush, sleep ~ खाने, पानी हाल्ने, सुत्ने | Dry, eat, wash ~ पुछ्ने, खाने, धुने`}),
wk('Community health and waste ~ सामुदायिक स्वास्थ्य र फोहोर','Refuse, reduce, reuse, recycle, rot. ~ नलिने, घटाउने, फेरि चलाउने, पुनः बनाउने, मल बनाउने।','recycling-symbol',{m:[pairs([['Vegetable peels','तरकारीका बोक्रा',['Compost pit','कम्पोस्ट खाडल']],['Glass bottles','काँचका बोतल',['Recycling','पुनः प्रयोग केन्द्र']],['Used needles','चलाएका सुई',['Puncture-proof box','नछेडिने बाकस']],['Old mobile batteries','पुराना मोबाइल ब्याट्री',['E-waste collection','विद्युतीय फोहोर सङ्कलन']]],a=>`Where should these go: ${a.toLowerCase()}?`,a=>`${a} कहाँ हाल्ने?`)],f:`
Which one spreads sickness in a village? ~ गाउँमा रोग फैलाउने कुन हो? |fly| Open waste and flies ~ खुला फोहोर र झिँगा | Trees ~ रूख | Libraries ~ पुस्तकालय
Who helps mothers and babies in the ward? ~ वडामा आमा र शिशुलाई सघाउने को हुन्? || Female health volunteers ~ महिला स्वास्थ्य स्वयंसेविका | Postmen ~ हुलाकी | Pilots ~ पाइलट
Which service is free at a health post? ~ स्वास्थ्य चौकीमा निःशुल्क पाइने सेवा कुन हो? |syringe| Child vaccines ~ बालबालिकाको खोप | Haircut ~ कपाल काट्ने | Bus tickets ~ बस टिकट
What makes a river unsafe? ~ नदी केले असुरक्षित हुन्छ? |water-wave| Sewage and factory waste ~ ढल र कारखानाको फोहोर | Fish ~ माछा | Stones ~ ढुङ्गा
Which one reduces waste the most? ~ फोहोर सबैभन्दा बढी केले घटाउँछ? |shopping-bags| Not taking plastic at all ~ प्लास्टिक लिँदै नलिनु | Burning it ~ जलाउनु | Hiding it ~ लुकाउनु
Noise pollution can harm... ~ ध्वनि प्रदूषणले के बिगार्छ? |ear| Hearing and sleep ~ सुनाइ र निद्रा | Teeth ~ दाँत | Nails ~ नङ
How far should a toilet be from a well, at least? ~ चर्पी इनारबाट कम्तीमा कति टाढा हुनुपर्छ? |toilet| 15 m or more ~ 15 मि. वा बढी | 1 m ~ 1 मि. | 2 m ~ 2 मि.
A clean-up day works best when... ~ सरसफाइ कार्यक्रम कहिले सफल हुन्छ? |broom| Everyone joins and it repeats ~ सबै मिली पटक पटक गर्दा | One person works ~ एक जनाले गर्दा | It is once in ten years ~ दश वर्षमा एक पटक गर्दा`}),
wk('Nutrition ~ पोषण','Carbohydrate, protein, fat, vitamins, minerals, water, fibre. ~ कार्बोहाइड्रेट, प्रोटिन, चिल्लो, भिटामिन, खनिज, पानी, रेसा।','bento-box',{s:`
Which food is rich in protein? ~ प्रोटिन धेरै पाइने खाना कुन हो? | Soybean ~ भटमास, Lentils ~ दाल, Egg ~ अन्डा, Meat ~ मासु | It builds the body. ~ यसले शरीर बनाउँछ।
Which food is rich in carbohydrate? ~ कार्बोहाइड्रेट धेरै पाइने खाना कुन हो? | Rice ~ भात, Potato ~ आलु, Maize ~ मकै | It gives energy. ~ यसले शक्ति दिन्छ।
Which food is rich in fat? ~ चिल्लो पदार्थ धेरै पाइने खाना कुन हो? | Ghee ~ घिउ, Mustard oil ~ तोरीको तेल, Butter ~ नौनी | It stores energy. ~ यसले शक्ति सञ्चय गर्छ।
Which food is rich in vitamins? ~ भिटामिन धेरै पाइने खाना कुन हो? | Guava ~ अम्बा, Spinach ~ पालुङ्गो, Ripe papaya ~ पाकेको मेवा | It protects from disease. ~ यसले रोगबाट जोगाउँछ।`,m:[()=>{const g=R(2,8)*5;return n([`1 g of carbohydrate gives 4 kcal. How many kcal in ${g} g?`,`1 ग्राम कार्बोहाइड्रेटले 4 किलोक्यालोरी दिन्छ। ${g} ग्रामले कति?`],4*g,[4,10],[`4 × ${g} = ${4*g}`],'cooked-rice')}],f:`
Which illness comes from too little protein and food? ~ प्रोटिन र खाना कम हुँदा कुन समस्या हुन्छ? || Malnutrition ~ कुपोषण | Dengue ~ डेङ्गु | Measles ~ दादुरा
Sarbottam pitho is made of... ~ सर्वोत्तम पिठो केबाट बन्छ? || Soybean, maize, wheat ~ भटमास, मकै, गहुँ | Sugar only ~ चिनी मात्र | Salt and oil ~ नुन र तेल`}),
wk('Safe food and healthy eating ~ सुरक्षित खाना र खानपान','Clean, separate, cook, chill. ~ सफा गर, छुट्ट्याऊ, पकाऊ, चिस्याऊ।','pot-of-food',{s:`
Which one makes food safer? ~ खाना सुरक्षित बनाउने काम कुन हो? | Reheating until steaming ~ बाफ आउने गरी तताउनु, Washing vegetables ~ तरकारी धुनु, Covering leftovers ~ बचेको खाना ढाक्नु | It keeps germs down. ~ यसले जीवाणु घटाउँछ।
Which one makes food unsafe? ~ खाना असुरक्षित बनाउने काम कुन हो? | One knife for raw meat and salad ~ काँचो मासु र सलादमा एउटै चक्कु, Leaving rice out all day ~ दिनभरि भात खुला राख्नु, Using expired milk ~ म्याद सकिएको दुध | Germs can grow or spread. ~ जीवाणु बढ्न वा सर्न सक्छन्।`,f:`
Old ways to keep food longer include... ~ खाना लामो समय राख्ने परम्परागत तरिका कुन हो? |sun| Drying and pickling ~ सुकाउने र अचार बनाउने | Washing twice ~ दुई पटक धुने | Painting ~ रङ लगाउने
Gundruk is made from... ~ गुन्द्रुक केबाट बन्छ? |leafy-green| Fermented green leaves ~ गुमाएको साग | Milk ~ दुध | Rice ~ चामल
Which part of the food label tells about sugar and salt? ~ चिनी र नुनको मात्रा लेबलमा कहाँ हुन्छ? || Nutrition table ~ पोषण तालिका | Brand name ~ ब्रान्डको नाम | Price ~ मूल्य
Colour that looks too bright on sweets may be... ~ मिठाईको अति चम्किलो रङ के हुन सक्छ? |candy| A harmful dye ~ हानिकारक रङ | Fresh fruit ~ ताजा फलफूल | Vitamin A ~ भिटामिन ए
Why eat breakfast? ~ बिहान किन खानुपर्छ? || Energy to learn and play ~ पढ्न र खेल्न शक्ति | To be late ~ ढिलो हुन | To sleep ~ सुत्न
Mixing cheap things into food to cheat is... ~ ठग्न खानामा सस्तो वस्तु मिसाउनु के हो? || Adulteration ~ मिसावट | Cooking ~ पकाउनु | Serving ~ पस्कनु
Which drink is best for thirst? ~ तिर्खामा सबैभन्दा राम्रो के हो? |droplet| Water ~ पानी | Cola ~ कोला | Energy drink ~ इनर्जी ड्रिङ्क
Too much salt can raise... ~ धेरै नुनले के बढाउँछ? |salt| Blood pressure ~ रक्तचाप | Height ~ उचाइ | Eyesight ~ दृष्टि`}),
wk('Diseases that spread ~ सरुवा रोग','Air, water, insects, blood, touch. ~ हावा, पानी, कीरा, रगत, स्पर्श।','microbe',{m:[pairs([['Tuberculosis','क्षयरोग',['Through air','हावाबाट']],['Cholera','हैजा',['Through dirty water','दूषित पानीबाट']],['Malaria','मलेरिया',['By mosquito bite','लामखुट्टेको टोकाइबाट']],['Rabies','रेबिज',['By a mad dog’s bite','बौलाहा कुकुरको टोकाइबाट']],['Scabies','लुतो',['By skin touch','छालाको स्पर्शबाट']]],a=>`${a}: how does it spread?`,a=>`${a} कसरी सर्छ?`)],f:`
Which one kills bacteria but not a virus? ~ ब्याक्टेरिया मार्ने तर भाइरस नमार्ने कुन हो? |pill| Antibiotic ~ एन्टिबायोटिक | Soap ~ साबुन | Vaccine ~ खोप
You feel better after two days of antibiotics. You should... ~ एन्टिबायोटिक खाएर दुई दिनमै सन्चो भयो। के गर्ने? |pill| Finish the full course ~ पूरा मात्रा खाने | Stop at once ~ तुरुन्तै छोड्ने | Give it away ~ अरूलाई दिने
HIV does not spread by... ~ एचआईभी केबाट सर्दैन? || Shaking hands ~ हात मिलाउँदा | Shared needles ~ एउटै सुई चलाउँदा | Infected blood ~ सङ्क्रमित रगतबाट
How do we stop dengue at home? ~ घरमा डेङ्गु कसरी रोक्ने? |mosquito| Empty standing water ~ जमेको पानी फालेर | Close the school ~ विद्यालय बन्द गरेर | Eat less ~ थोरै खाएर
TB can be... ~ क्षयरोग के गर्न सकिन्छ? || Cured with free medicine ~ निःशुल्क औषधीले निको हुन्छ | Never cured ~ कहिल्यै निको हुँदैन | Cured by magic ~ जादुले निको हुन्छ
A cough lasts more than two weeks. You should... ~ दुई हप्ताभन्दा बढी खोकी लाग्यो। के गर्ने? |hospital| Get a test ~ जाँच गराउने | Wait a year ~ वर्ष दिन कुर्ने | Hide it ~ लुकाउने
How should you cough? ~ कसरी खोक्ने? || Into your elbow or a tissue ~ कुहिनो वा टिस्युमा | Into your hands ~ हत्केलामा | At a friend ~ साथीतिर`}),
wk('Other diseases and tobacco ~ नसर्ने रोग र सुर्तीजन्य पदार्थ','Move, eat well, sleep, no tobacco, no alcohol. ~ चल, राम्रो खाऊ, सुत, सुर्ती र मदिरा होइन।','no-smoking',{s:`
Which illness does not spread? ~ नसर्ने रोग कुन हो? | Diabetes ~ मधुमेह, Cancer ~ क्यान्सर, Heart disease ~ मुटुरोग, Asthma ~ दम | You cannot catch it from a person. ~ यो मान्छेबाट सर्दैन।
Which illness can spread? ~ सर्न सक्ने रोग कुन हो? | Flu ~ फ्लु, Measles ~ दादुरा, Typhoid ~ टाइफाइड | Germs carry it. ~ यो जीवाणुले सार्छ।`,f:`
What in tobacco makes people addicted? ~ सुर्तीमा लत लगाउने पदार्थ कुन हो? |cigarette| Nicotine ~ निकोटिन | Iron ~ फलाम | Protein ~ प्रोटिन
Smoking harms which organ most? ~ धूमपानले सबैभन्दा बढी कुन अङ्ग बिगार्छ? |lungs| Lungs ~ फोक्सो | Nails ~ नङ | Knees ~ घुँडा
Too much alcohol harms which organ most? ~ धेरै मदिराले विशेष गरी कुन अङ्ग बिगार्छ? || Liver ~ कलेजो | Ear ~ कान | Hair ~ कपाल
Breathing in someone else’s smoke is... ~ अरूको चुरोटको धुवाँ सास लिनु के हो? || Passive smoking ~ परोक्ष धूमपान | Exercise ~ व्यायाम | Fresh air ~ ताजा हावा
Gutkha can cause cancer of the... ~ गुट्खाले कहाँको क्यान्सर गराउँछ? |mouth| Mouth ~ मुख | Foot ~ खुट्टा | Hair ~ कपाल
Friends call you a coward for not smoking. You... ~ चुरोट नखाँदा साथीले काँतर भने। के गर्ने? || Say no and leave ~ नाइँ भनी हिँड्ने | Try one ~ एउटा खाने | Buy some ~ किन्ने
Which habit lowers the risk of heart disease? ~ मुटुरोगको जोखिम घटाउने बानी कुन हो? |person-running| Daily exercise ~ दैनिक व्यायाम | More salt ~ धेरै नुन | Less sleep ~ थोरै निद्रा
Asthma attacks are often started by... ~ दम प्रायः केले बढाउँछ? || Dust and smoke ~ धुलो र धुवाँ | Books ~ किताब | Songs ~ गीत`}),
wk('A healthy mind ~ मानसिक स्वास्थ्य','Name it, share it, take one small step. ~ भावना चिन, सुनाऊ, सानो कदम चाल।','slightly-smiling-face',{s:`
Which one lowers stress? ~ तनाव घटाउने काम कुन हो? | A walk ~ हिँडडुल, Talking to a friend ~ साथीसँग कुरा, Music ~ सङ्गीत, Enough sleep ~ पर्याप्त निद्रा | It helps the mind rest. ~ यसले मनलाई आराम दिन्छ।
Which one raises stress? ~ तनाव बढाउने काम कुन हो? | Leaving all work to the last day ~ सबै काम अन्तिम दिनलाई छोड्नु, Phone all night ~ रातभरि फोन, Hiding every worry ~ सबै चिन्ता लुकाउनु | It gives the mind no rest. ~ यसले मनलाई आराम दिँदैन।`,f:`
Good health means being well in body, mind and... ~ स्वास्थ्य भनेको शरीर, मन र के राम्रो हुनु हो? || Life with others ~ सामाजिक जीवन | Money ~ पैसा | Clothes ~ लुगा
A strong feeling lasts for weeks and stops daily life. You should... ~ हप्तौँसम्म मन भारी भई काम गर्न सकिएन। के गर्ने? || See a counsellor or doctor ~ परामर्शदाता वा डाक्टर भेट्ने | Tell no one ~ कसैलाई नभन्ने | Stop eating ~ खान छोड्ने
Which sentence shows self-confidence? ~ आत्मविश्वास देखाउने वाक्य कुन हो? || I can learn this step by step. ~ म यो बिस्तारै सिक्न सक्छु। | I am no good. ~ म केही जान्दिनँ। | Others are bad. ~ अरू नराम्रा छन्।
A friend tells you they are being hurt. You... ~ साथीले आफूलाई कसैले दुःख दिएको सुनायो। के गर्ने? || Believe them and get adult help ~ विश्वास गरी ठुलाको मद्दत लिने | Tell everyone ~ सबैलाई सुनाउने | Laugh ~ हाँस्ने
How can a big task feel smaller? ~ ठुलो काम कसरी सजिलो लाग्छ? |calendar| Break it into parts ~ सानो भाग पारेर | Do it all at midnight ~ मध्यराति एकैचोटि गरेर | Forget it ~ बिर्सेर
Calling someone “mad” for a mental illness is... ~ मानसिक रोग लागेकालाई “पागल” भन्नु कस्तो हो? || Hurtful and wrong ~ दुःखदायी र गलत | Helpful ~ सहयोगी | Funny ~ रमाइलो
Which one is a sign of a good friend? ~ असल साथीको चिनो कुन हो? || Listens and keeps you safe ~ सुन्छ र सुरक्षित राख्छ | Forces you ~ कर गर्छ | Uses you ~ फाइदा उठाउँछ`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('First aid step by step ~ प्राथमिक उपचारका चरण','Check for danger, check the person, call for help, care. ~ खतरा हेर, बिरामी हेर, मद्दत बोलाऊ, हेरचाह गर।','adhesive-bandage',{f:`
What do you check first at an accident? ~ दुर्घटनास्थलमा पहिले के हेर्ने? |warning| Is it safe for me? ~ आफूलाई सुरक्षित छ? | The time ~ समय | Their shoes ~ जुत्ता
A deep cut bleeds hard. You... ~ गहिरो घाउबाट धेरै रगत बग्यो। के गर्ने? |drop-of-blood| Press firmly and raise it ~ बलियोसँग थिच्ने र उचाल्ने | Wash for an hour ~ एक घण्टा धुने | Leave it ~ छोड्ने
Something is stuck deep in a wound. You... ~ घाउमा गहिरो गरी वस्तु गाडिएको छ। के गर्ने? || Leave it and go to hospital ~ ननिकाली अस्पताल जाने | Pull it out ~ तान्ने | Push it in ~ भित्र धकेल्ने
A friend is choking and cannot speak. You... ~ साथीको घाँटीमा अड्कियो, बोल्न सक्दैन। के गर्ने? || Call help, give back blows ~ मद्दत बोलाउने, ढाडमा हान्ने | Give rice ~ भात दिने | Wait ~ कुर्ने
RICE for a sprain means Rest, Ice, Compress and... ~ मर्किँदा आराम, बरफ, पट्टी र चौथो के हो? |ice| Elevate ~ माथि उचाल्ने | Eat ~ खाने | Exercise ~ व्यायाम
A broken leg should be... ~ भाँचिएको खुट्टालाई के गर्ने? |bone| Held still with a splint ~ काँप्रोले नचल्ने बनाउने | Pulled ~ तान्ने | Rubbed ~ माड्ने
Someone feels hot, dizzy and weak in strong sun. You... ~ चर्को घाममा कोही रिङ्गटा लागी कमजोर भयो। के गर्ने? |sun| Move to shade, cool, give water ~ छहारीमा लगी चिस्याउने, पानी दिने | Give a blanket ~ कम्बल दिने | Make them run ~ दौडाउने
Someone has swallowed poison. You... ~ कसैले विष खायो। के गर्ने? |warning| Take them and the bottle to hospital ~ बोतलसहित अस्पताल लैजाने | Give more food ~ धेरै खुवाउने | Let them sleep ~ सुत्न दिने
What do you do with a burn after cooling? ~ पोलेको ठाउँ चिस्याएपछि के गर्ने? || Cover loosely with clean cloth ~ सफा कपडाले खुकुलो ढाक्ने | Put on butter ~ नौनी लगाउने | Pop blisters ~ फोका फुटाउने
In a snake bite, what must you not do? ~ सर्पले टोक्दा के गर्नु हुँदैन? |snake| Cut or suck the bite ~ घाउ काट्नु वा चुस्नु | Keep still ~ नहल्लिनु | Go to hospital ~ अस्पताल जानु
What do you tell an ambulance first? ~ एम्बुलेन्सलाई पहिले के भन्ने? |ambulance| Place and what happened ~ ठाउँ र के भयो | Your hobby ~ आफ्नो रुचि | The weather ~ मौसम
What number is the ambulance in Nepal? ~ नेपालमा एम्बुलेन्सको नम्बर कति हो? |ambulance| 102 | 100 | 1098`}),
wk('Safety all round ~ चारैतिर सुरक्षा','Look for the danger, then remove it. ~ जोखिम खोज, अनि हटाऊ।','warning',{s:`
Which one is a fire risk? ~ आगलागीको जोखिम कुन हो? | Many plugs in one socket ~ एउटै सकेटमा धेरै प्लग, A candle near a curtain ~ पर्दानजिक मैनबत्ती, Leaking gas ~ चुहिने ग्यास | It can start a fire. ~ यसले आगो लाग्न सक्छ।
Which one is a fall risk? ~ लड्ने जोखिम कुन हो? | A wet floor ~ भिजेको भुइँ, Toys on the stairs ~ भर्‍याङमा खेलौना, A roof with no wall ~ बार नभएको छत | Someone can slip or fall. ~ कोही चिप्लिन वा खस्न सक्छ।
Which one is a drowning risk? ~ डुब्ने जोखिम कुन हो? | An open well ~ खुला इनार, A river in monsoon ~ वर्षाको नदी, A deep pit full of rain ~ पानी भरिएको गहिरो खाडल | Water can trap a person. ~ पानीमा डुब्न सकिन्छ।`,f:`
An oil pan catches fire. You... ~ तेलको कराहीमा आगो लाग्यो। के गर्ने? |cooking| Cover it, turn off the gas ~ ढाक्ने, ग्यास बन्द गर्ने | Pour water ~ पानी हाल्ने | Carry it out ~ बोकेर बाहिर लैजाने
In a smoky room you should... ~ धुवाँ भरिएको कोठाबाट कसरी निस्कने? |fire| Crawl low to the door ~ घस्रेर ढोकातिर जाने | Stand tall ~ सिधा उभिने | Hide under the bed ~ खाटमुनि लुक्ने
Safe place in an earthquake outdoors is... ~ बाहिर हुँदा भूकम्प आए सुरक्षित ठाउँ कुन हो? || Open ground ~ खुला मैदान | Under a wall ~ पर्खालमुनि | Near wires ~ तारनजिक`}),
wk('Parts of fitness ~ तन्दुरुस्तीका तत्त्व','Strength, speed, endurance, flexibility, agility, balance. ~ बल, वेग, दम, लचकता, फुर्ती, सन्तुलन।','person-running',{m:[pairs([['Push-ups','पुस अप',['Strength','बल']],['50 m dash','50 मि. दौड',['Speed','वेग']],['Two km run','दुई किमी दौड',['Endurance','दम']],['Sit and reach','बसेर तन्कने',['Flexibility','लचकता']],['Zigzag run','बाङ्गोटिङ्गो दौड',['Agility','फुर्ती']],['Standing on one leg','एक खुट्टामा उभिने',['Balance','सन्तुलन']]],a=>`${a}: which part of fitness does it build?`,a=>`${a}ले के बढाउँछ?`),
 ()=>{const b=R(10,20);return n([`You count ${b} heartbeats in 10 seconds. How many in a minute?`,`10 सेकेन्डमा ${b} पटक मुटु धड्कियो। एक मिनेटमा कति?`],b*6,[6,10],[`${b} × 6 = ${b*6}`],'beating-heart')}],f:`
What comes first in exercise? ~ व्यायाममा पहिले के गर्ने? || Warm-up ~ शरीर तताउने | Cool-down ~ सेलाउने | Hardest part ~ सबैभन्दा गाह्रो भाग
To get stronger you should add load... ~ बलियो हुन भार कसरी थप्ने? || Little by little ~ बिस्तारै | All in one day ~ एकै दिन | Never ~ कहिल्यै नथप्ने
After hard exercise, muscles need... ~ कडा व्यायामपछि मांसपेशीलाई के चाहिन्छ? || Rest, water and protein ~ आराम, पानी, प्रोटिन | More salt only ~ नुन मात्र | Nothing ~ केही चाहिँदैन
A resting heart that beats slowly often shows... ~ आराममा मुटु बिस्तारै धड्किनु प्रायः केको चिनो हो? || A fit heart ~ तन्दुरुस्त मुटु | A lazy heart ~ अल्छी मुटु | Fear ~ डर`}),
wk('Drill and marching ~ कवाज','Word of warning, short pause, word of action. ~ सूचक शब्द, छोटो विराम, कार्य शब्द।','person-walking',{m:[
 ()=>{const D=[['north','उत्तर'],['east','पूर्व'],['south','दक्षिण'],['west','पश्चिम']],C=p=>[p[0][0].toUpperCase()+p[0].slice(1),p[1]],i=R(0,3),T=[[['Right turn','दाहिने फर्क'],1],[['Left turn','देब्रे फर्क'],3],[['About turn','पछाडि फर्क'],2]],a=pick(T),b=pick(T),z=D[(i+a[1]+b[1])%4];return q([`You face ${D[i][0]}. “${a[0][0]}!” then “${b[0][0]}!” Where do you face?`,`${D[i][1]}तिर फर्केका छौ। “${a[0][1]}!” अनि “${b[0][1]}!” अब कता?`],C(z),shuf(D.filter(x=>x!==z)).slice(0,2).map(C),[['Do one turn at a time: north, east, south, west.','एक एक गरी घुम: उत्तर, पूर्व, दक्षिण, पश्चिम।']],'compass')},
 ()=>{const r=R(3,6),f=R(5,12);return n([`A squad stands in ${r} rows with ${f} in each. How many are there?`,`टोली ${r} लाइनमा छ, हरेकमा ${f} जना। जम्मा कति?`],r*f,[r,f],[`${r} × ${f} = ${r*f}`],'person-standing')}],f:`
In “Forward, march!”, which word starts the move? ~ “अगाडि बढ” मा चल्न सुरु गराउने शब्द कुन हो? || March ~ बढ | Forward ~ अगाडि | Both ~ दुवै
Which foot goes first? ~ कुन खुट्टा पहिले चाल्ने? |footprints| Left ~ बायाँ | Right ~ दायाँ | Any ~ जुनसुकै
“Mark time” means... ~ “कदम ताल” भनेको के हो? || March on the spot ~ एकै ठाउँमा कदम चाल्ने | Look at a clock ~ घडी हेर्ने | Stop ~ रोकिने
“Eyes right” is given to... ~ “दाहिने हेर” किन भनिन्छ? || Salute a guest ~ अतिथिलाई सम्मान दिन | Find a coin ~ सिक्का खोज्न | Rest ~ आराम गर्न
“Fall out” means... ~ “विसर्जन” भनेको के हो? || Leave the line ~ लाइन छोड्ने | Fall down ~ लड्ने | Run ~ दौडने
At “Attention”, the feet make about... ~ “सावधान” मा पन्जाबिच करिब कति कोण हुन्छ? || 30° | 90° | 180°`}),
wk('Track events ~ दौड प्रतियोगिता','Sprint: crouch start. Long race: standing start. ~ छोटो दौड: झुकेर। लामो दौड: उभिएर।','chequered-flag',{s:`
Which one is a sprint? ~ छोटो दुरीको दौड कुन हो? | 100 m ~ 100 मि., 200 m ~ 200 मि., 400 m ~ 400 मि. | Run at full speed. ~ पूरा वेगले दौडिन्छ।
Which one is a middle distance race? ~ मध्यम दुरीको दौड कुन हो? | 800 m ~ 800 मि., 1500 m ~ 1500 मि. | Keep a steady speed. ~ वेग मिलाएर दौडिन्छ।
Which one is a long distance race? ~ लामो दुरीको दौड कुन हो? | 5000 m ~ 5000 मि., 10000 m ~ 10000 मि., Marathon ~ म्याराथन | Save your strength. ~ शक्ति जोगाएर दौडिन्छ।`,m:[()=>{const l=R(2,12);return n([`One lap of a standard track is 400 m. How far is ${l} laps?`,`मानक ट्र्याकको एक फन्को 400 मि. हुन्छ। ${l} फन्को कति मिटर?`],400*l,[400,100],[`400 × ${l} = ${400*l}`],'chequered-flag')}],f:`
How long is a marathon? ~ म्याराथन कति लामो हुन्छ? || 42.195 km ~ 42.195 किमी | 10 km ~ 10 किमी | 100 km ~ 100 किमी
Which part of the body decides who crosses the line first? ~ अन्तिम रेखामा कुन भाग पुगेको हेरिन्छ? || Chest (torso) ~ छाती | Hand ~ हात | Foot ~ खुट्टा
How many runners are in one relay team? ~ रिले टोलीमा कति जना हुन्छन्? || 4 | 2 | 6
A false start means you... ~ “फल्स स्टार्ट” भनेको के हो? || Moved before the signal ~ सङ्केतअघि दौडनु | Ran slowly ~ ढिलो दौडनु | Wore no shoes ~ जुत्ता नलगाउनु`}),
wk('Field events ~ मैदानका खेल','Approach, take-off, flight, landing. ~ दौड, उफ्राइ, उडान, अवतरण।','person-cartwheeling',{m:[()=>{const s=[0,1,2].map(()=>R(280,420)),b=Math.max(...s);return n([`Three long jumps: ${s.join(' cm, ')} cm. Which one counts?`,`तीन लामो उफ्राइ: ${s.join(' सेमी, ')} सेमी। कुन गनिन्छ?`],b,[5,10],[['The best jump counts.','सबैभन्दा राम्रो उफ्राइ गनिन्छ।']],null,x=>[`${x} cm`,`${x} सेमी`])}],s:`
Which one is thrown? ~ फ्याँकिने खेल सामग्री कुन हो? | Javelin ~ भाला, Discus ~ चक्का, Hammer ~ ह्यामर | It is judged by distance. ~ यसमा दुरी नापिन्छ।
Which one is a jump? ~ उफ्राइ कुन हो? | Triple jump ~ त्रिखुड्के उफ्राइ, High jump ~ अग्लो उफ्राइ, Pole vault ~ पोल भल्ट | The body goes through the air. ~ शरीर हावामा जान्छ।`,f:`
Which order is right in the triple jump? ~ त्रिखुड्के उफ्राइको क्रम कुन हो? || Hop, step, jump ~ हप, स्टेप, जम्प | Jump, hop, step ~ जम्प, हप, स्टेप | Step, jump, hop ~ स्टेप, जम्प, हप
The shot is pushed from the... ~ गोला कहाँबाट धकेलिन्छ? || Neck and shoulder ~ घाँटी र काँधबाट | Knee ~ घुँडाबाट | Behind the back ~ ढाडपछाडिबाट
You step over the take-off board. The jump is a... ~ उफ्रने रेखा नाघ्यौ। त्यो उफ्राइ के हुन्छ? || Foul ~ फाउल | Record ~ कीर्तिमान | Goal ~ गोल
How many tries are allowed at each height in high jump? ~ अग्लो उफ्राइमा एउटै उचाइमा कति मौका पाइन्छ? || 3 | 1 | 10
What is in the long jump pit? ~ लामो उफ्राइको खाडलमा के हुन्छ? || Soft sand ~ नरम बालुवा | Water ~ पानी | Stones ~ ढुङ्गा
Where must others stand during a throw? ~ फ्याँक्ने बेला अरू कहाँ उभिने? |warning| Behind the thrower ~ फ्याँक्नेको पछाडि | In front ~ अगाडि | In the landing area ~ खस्ने ठाउँमा`}),
wk('Gymnastics ~ जिम्नास्टिक','Tuck, roll, balance, land. Always with a helper. ~ खुम्चिने, गुड्ने, सन्तुलन, ओर्लने। सधैँ सहयोगीसँग।','person-cartwheeling',{s:`
Which one is done on the floor? ~ भुइँमा गरिने कुन हो? | Forward roll ~ अगाडि गुड्ने, Cartwheel ~ कार्टह्विल, Handstand ~ ह्यान्डस्ट्यान्ड | It needs only a mat. ~ यसलाई म्याट मात्र चाहिन्छ।
Which one is gymnastics equipment? ~ जिम्नास्टिकको उपकरण कुन हो? | Balance beam ~ ब्यालेन्स बिम, Parallel bars ~ प्यारालल बार, Vaulting horse ~ भल्टिङ हर्स | We move on it. ~ यसमा चढेर गरिन्छ।`,f:`
In a backward roll, hands go beside the... ~ पछाडि गुड्दा हात कहाँ राख्ने? || Ears ~ कानको छेउ | Knees ~ घुँडामा | Feet ~ खुट्टामा
A headstand needs which shape on the floor? ~ हेडस्ट्यान्डमा टाउको र हातले कस्तो आकार बनाउँछन्? || Triangle ~ त्रिभुज | Line ~ सिधा रेखा | Star ~ तारा
Which shape is a tuck? ~ “टक” आकार कस्तो हुन्छ? || Knees to chest ~ घुँडा छातीमा | Legs wide ~ खुट्टा फट्याएर | Arms up ~ हात माथि
In a pyramid, where should you never stand? ~ पिरामिडमा कहाँ उभिनु हुँदैन? || On someone’s neck or spine ~ घाँटी वा मेरुदण्डमा | On the mat ~ म्याटमा | At the side ~ छेउमा
What comes before a handstand is learnt? ~ ह्यान्डस्ट्यान्डअघि के सिक्ने? || Strong arms and wall practice ~ बलियो हात र भित्ताको अभ्यास | A long nap ~ लामो निद्रा | A race ~ दौड
Rhythmic gymnastics uses... ~ रिदमिक जिम्नास्टिकमा के चलाइन्छ? |ribbon| Ribbon, hoop and ball ~ फित्ता, हुप र बल | Bat ~ ब्याट | Net ~ जाल
A safe landing is on... ~ सुरक्षित अवतरण कसरी हुन्छ? || Both feet, knees bent ~ दुवै खुट्टा, घुँडा खुम्चाएर | One stiff leg ~ एक कडा खुट्टा | The hands only ~ हातले मात्र
You learn a new skill. First do it... ~ नयाँ सिप सिक्दा पहिले कसरी गर्ने? || Slowly with a helper ~ सहयोगीसँग बिस्तारै | Alone and fast ~ एक्लै छिटो | On concrete ~ ढलानमा`}),
wk('Volleyball ~ भलिबल','Serve, receive, set, spike. Three touches. ~ सर्भिस, रिसिभ, सेट, स्पाइक। तीन पटक छुने।','volleyball',{f:`
How many players of one side are on court? ~ एक पक्षका कति खेलाडी कोर्टमा हुन्छन्? |volleyball| 6 | 5 | 11
How many touches may one side take? ~ एक पक्षले बढीमा कति पटक छुन पाउँछ? |volleyball| 3 | 5 | 1
May one player touch the ball twice in a row? ~ एकै खेलाडीले लगातार दुई पटक छुन मिल्छ? || No, except after a block ~ मिल्दैन, ब्लकपछि बाहेक | Yes, always ~ सधैँ मिल्छ | Only at night ~ राति मात्र
How many points win a normal set? ~ सामान्य सेट जित्न कति अङ्क चाहिन्छ? || 25 | 15 | 50
How many points win the fifth set? ~ पाँचौँ सेट जित्न कति अङ्क चाहिन्छ? || 15 | 25 | 5
By how many points must you lead to win a set? ~ सेट जित्न कति अङ्कको अन्तर चाहिन्छ? || 2 | 1 | 5
Which pass is made with both forearms? ~ दुवै नाडीले गरिने पास कुन हो? || Dig (underarm pass) ~ अन्डरह्यान्ड पास | Spike ~ स्पाइक | Serve ~ सर्भिस
Hitting the ball hard down over the net is a... ~ जालमाथिबाट जोडले तल हान्नु के हो? || Spike ~ स्पाइक | Set ~ सेट | Dig ~ डिग
Jumping at the net to stop a spike is a... ~ जालमा उफ्रेर स्पाइक रोक्नु के हो? || Block ~ ब्लक | Serve ~ सर्भिस | Roll ~ रोल
Players rotate in which direction? ~ खेलाडी कुन दिशामा घुम्छन्? || Clockwise ~ घडीको दिशामा | Anticlockwise ~ घडीको उल्टो | They do not ~ घुम्दैनन्
How long is a volleyball court? ~ भलिबल कोर्ट कति लामो हुन्छ? || 18 m ~ 18 मि. | 9 m ~ 9 मि. | 100 m ~ 100 मि.
The ball lands on the line. It is... ~ बल रेखामा खस्यो। यो के हो? || In ~ भित्र | Out ~ बाहिर | A replay ~ फेरि खेल्ने
Who specialises in defence and wears another colour? ~ फरक रङ लगाएर रक्षा गर्ने खेलाडी को हो? || Libero ~ लिबेरो | Referee ~ रेफ्री | Captain ~ कप्तान`}),
wk('Football, basketball and cricket ~ फुटबल, बास्केटबल र क्रिकेट','Know the rule before you play. ~ खेल्नुअघि नियम जान।','soccer-ball',{s:`
Which word belongs to football? ~ फुटबलको शब्द कुन हो? | Offside ~ अफसाइड, Penalty kick ~ पेनाल्टी किक, Corner kick ~ कर्नर किक | It is played with the feet. ~ यो खुट्टाले खेलिन्छ।
Which word belongs to basketball? ~ बास्केटबलको शब्द कुन हो? | Free throw ~ फ्री थ्रो, Three-pointer ~ थ्री पोइन्टर, Rebound ~ रिबाउन्ड | The ball goes through a hoop. ~ बल रिङमा हालिन्छ।
Which word belongs to cricket? ~ क्रिकेटको शब्द कुन हो? | Wicket ~ विकेट, Over ~ ओभर, Innings ~ इनिङ्स | It is played with bat and ball. ~ यो ब्याट र बलले खेलिन्छ।`,m:[()=>{const f=R(2,9),s=R(1,5),o=R(5,30);return n([`A batter hits ${f} fours, ${s} sixes and ${o} singles. How many runs?`,`ब्याटरले ${f} चौका, ${s} छक्का र ${o} एक रन बनाए। जम्मा कति रन?`],4*f+6*s+o,[4,6],[`4 × ${f} = ${4*f}`,`6 × ${s} = ${6*s}`,`${4*f} + ${6*s} + ${o} = ${4*f+6*s+o}`],'cricket-game')}],f:`
How long is a football match? ~ फुटबल खेल कति समयको हुन्छ? |soccer-ball| 90 minutes ~ 90 मिनेट | 40 minutes ~ 40 मिनेट | 3 hours ~ 3 घण्टा
How many players of one side play basketball at a time? ~ बास्केटबलमा एक पक्षका कति खेलाडी खेल्छन्? |basketball| 5 | 6 | 11
How many balls are in one over? ~ एक ओभरमा कति बल हुन्छन्? |cricket-game| 6 | 4 | 10
Two yellow cards in one football match mean... ~ एउटै फुटबल खेलमा दुई पहेँलो कार्ड भए के हुन्छ? || A red card ~ रातो कार्ड | A goal ~ गोल | Nothing ~ केही हुँदैन`}),
wk('Kabaddi, kho-kho and indoor games ~ कबड्डी, खोखो र भित्री खेल','Play hard, play fair. ~ मन लगाएर, इमानदारीले खेल।','chess-pawn',{f:`
A kabaddi raider must hold... ~ कबड्डीको रेडरले के रोक्नुपर्छ? || Their breath, saying kabaddi ~ कबड्डी भन्दै सास | A stick ~ लट्ठी | A ball ~ बल
A raider touches two defenders and gets home. Points? ~ रेडरले दुई जनालाई छोएर फर्कियो। कति अङ्क? || 2 | 1 | 5
How long is one kabaddi raid? ~ कबड्डीको एक रेड कति समयको हुन्छ? |stopwatch| 30 seconds ~ 30 सेकेन्ड | 5 minutes ~ 5 मिनेट | 2 seconds ~ 2 सेकेन्ड
How many chasers sit in kho-kho? ~ खोखोमा लाइनमा कति जना बस्छन्? || 8 | 4 | 11
How many squares are on a chess board? ~ बुद्धिचालको बोर्डमा कति कोठा हुन्छन्? |chess-pawn| 64 | 36 | 100
Which chess piece moves in an L shape? ~ बुद्धिचालमा L आकारमा चल्ने गोटी कुन हो? |chess-pawn| Knight ~ घोडा | King ~ राजा | Pawn ~ सिपाही
The aim of chess is to... ~ बुद्धिचालको लक्ष्य के हो? |chess-pawn| Checkmate the king ~ राजालाई मात दिनु | Take every pawn ~ सबै सिपाही मार्नु | Be fast ~ छिटो हुनु
A table tennis game is played to... ~ टेबलटेनिसको एक गेम कति अङ्कको हुन्छ? |ping-pong| 11 | 25 | 50
A badminton game is played to... ~ ब्याडमिन्टनको एक गेम कति अङ्कको हुन्छ? |badminton| 21 | 11 | 100
What is hit in badminton? ~ ब्याडमिन्टनमा के हानिन्छ? |badminton| Shuttlecock ~ सटलकक | Puck ~ पक | Football ~ फुटबल
In Bagh Chal, how do the goats win? ~ बाघचालमा बाख्राले कसरी जित्छन्? |tiger| By trapping all the tigers ~ सबै बाघ थुनेर | By eating tigers ~ बाघ खाएर | By running ~ दौडेर
Why do we shake hands after a game? ~ खेलपछि हात किन मिलाइन्छ? |handshake| To show respect ~ सम्मान देखाउन | To rest ~ थकाइ मार्न | To count fingers ~ औँला गन्न`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Yoga and breathing ~ योग र प्राणायाम','Empty stomach, slow breath, no pain. ~ खाली पेट, बिस्तारै सास, दुखाइ होइन।','person-in-lotus-position',{m:[pairs([['Vrikshasana','वृक्षासन',['Tree','रूख']],['Bhujangasana','भुजङ्गासन',['Snake','सर्प']],['Dhanurasana','धनुरासन',['Bow','धनु']],['Matsyasana','मत्स्यासन',['Fish','माछा']],['Trikonasana','त्रिकोणासन',['Triangle','त्रिकोण']],['Tadasana','ताडासन',['Tall palm','ताडको रूख']],['Halasana','हलासन',['Plough','हलो']]],a=>`${a} looks like a...`,a=>`${a} के जस्तो देखिन्छ?`,'person-in-lotus-position')],f:`
Breathing through one nostril then the other is... ~ पालैपालो नाकका प्वालबाट सास फेर्नु के हो? |nose| Anulom Vilom ~ अनुलोम विलोम | Bhramari ~ भ्रामरी | Kabaddi ~ कबड्डी
Breathing out with a bee-like hum is... ~ भमरा जस्तै गुन्गुनाएर सास फाल्नु के हो? |honeybee| Bhramari ~ भ्रामरी | Anulom Vilom ~ अनुलोम विलोम | Sprint ~ छोटो दौड
Which pose ends a yoga session? ~ योगको अन्त्यमा कुन आसन गरिन्छ? || Shavasana ~ शवासन | Halasana ~ हलासन | Dhanurasana ~ धनुरासन
Who should avoid hard poses? ~ कठिन आसन कसले गर्नु हुँदैन? || Someone with a back injury ~ ढाडमा चोट लागेकाले | A rested person ~ आराम गरेकाले | A tall person ~ अग्लो मान्छेले
How long after a full meal can you do yoga? ~ पेटभरि खाएको कति समयपछि योग गर्ने? |alarm-clock| 3 to 4 hours ~ 3 देखि 4 घण्टा | 1 minute ~ 1 मिनेट | At once ~ तुरुन्तै
What does yoga help besides the body? ~ योगले शरीरबाहेक केलाई मद्दत गर्छ? |brain| Calm and focus ~ शान्ति र एकाग्रता | Handwriting only ~ अक्षर मात्र | Money ~ पैसा`}),
wk('Colour theory ~ रङको सिद्धान्त','Primary, secondary, tertiary. Opposites on the wheel stand out. ~ प्राथमिक, द्वितीयक, तृतीयक। चक्रका विपरीत रङ उठ्छन्।','artist-palette',{s:`
Which one is a primary colour in painting? ~ चित्रकलामा प्राथमिक रङ कुन हो? | Red ~ रातो, Yellow ~ पहेँलो, Blue ~ नीलो | You cannot mix it from others. ~ यो अरू रङ मिसाएर बन्दैन।
Which one is a secondary colour? ~ द्वितीयक रङ कुन हो? | Orange ~ सुन्तला रङ, Green ~ हरियो, Violet ~ बैजनी | It comes from two primaries. ~ यो दुई प्राथमिक रङ मिलेर बन्छ।
Which one is a neutral colour? ~ तटस्थ रङ कुन हो? | Black ~ कालो, White ~ सेतो, Grey ~ खरानी रङ | It has no hue. ~ यसको आफ्नै रङ हुँदैन।`,f:`
Yellow mixed with green makes a... ~ पहेँलो र हरियो मिसाउँदा कस्तो रङ बन्छ? || Tertiary colour ~ तृतीयक रङ | Primary colour ~ प्राथमिक रङ | Neutral colour ~ तटस्थ रङ
A colour plus white is a... ~ रङमा सेतो थप्दा के बन्छ? || Tint ~ हलुका रङ (टिन्ट) | Shade ~ गाढा रङ (सेड) | Line ~ रेखा
A colour plus black is a... ~ रङमा कालो थप्दा के बन्छ? || Shade ~ गाढा रङ (सेड) | Tint ~ हलुका रङ (टिन्ट) | Dot ~ थोप्ला
Which pair is complementary? ~ परिपूरक रङको जोडी कुन हो? || Red and green ~ रातो र हरियो | Red and orange ~ रातो र सुन्तला रङ | Blue and green ~ नीलो र हरियो
Which colours make a calm picture? ~ शान्त चित्रका लागि कुन रङ? || Blues and greens ~ नीलो र हरियो | Bright reds ~ चम्किलो रातो | Orange and red ~ सुन्तला रङ र रातो
Paint that you thin with water and see through is... ~ पानीले पातलो बनाई पारदर्शी हुने रङ कुन हो? || Watercolour ~ जलरङ | Oil paint ~ तेल रङ | Crayon ~ क्रेयोन`}),
wk('Drawing: line, tone, depth ~ चित्र: रेखा, छाया, गहिराइ','Overlap, make smaller, make paler: that is far. ~ छोप्ने, सानो पार्ने, हलुका पार्ने: त्यो टाढा हो।','pencil',{f:`
Parallel rails seem to meet at the... ~ समानान्तर लिग भेटिएझैँ देखिने बिन्दु के हो? |railway-track| Vanishing point ~ लोप बिन्दु | Corner ~ कुना | Centre of a circle ~ वृत्तको केन्द्र
The line at eye level is the... ~ आँखाको सिधामा पर्ने रेखा के हो? || Horizon line ~ क्षितिज रेखा | Border ~ किनारा | Diagonal ~ विकर्ण
Shading with crossing lines is... ~ काटिएका रेखाले छाया दिनु के हो? |pencil| Cross-hatching ~ क्रस ह्याचिङ | Tracing ~ ट्रेसिङ | Printing ~ छपाइ
Shading with many dots is... ~ थोप्लाले छाया दिनु के हो? || Stippling ~ थोप्ले छाया | Hatching ~ रेखे छाया | Cutting ~ कटाइ
The brightest spot on a ball is the... ~ बलको सबैभन्दा उज्यालो ठाउँ के हो? || Highlight ~ हाइलाइट | Shadow ~ छाया | Outline ~ बाहिरी रेखा
The shadow on the table is always... ~ टेबुलमा पर्ने छाया कता हुन्छ? |light-bulb| Away from the light ~ प्रकाशको विपरीत | Towards the light ~ प्रकाशतिर | Above ~ माथि
A tall body in a drawing is about how many heads high? ~ वयस्क शरीर टाउकोको करिब कति गुना हुन्छ? || 7 | 3 | 15
Which pencil is the darkest? ~ सबैभन्दा गाढा पेन्सिल कुन हो? |pencil| 8B | HB | 4H
A quick drawing to catch an idea is a... ~ विचार समात्न छिटो कोरिने चित्र के हो? || Sketch ~ स्केच | Sculpture ~ मूर्ति | Mosaic ~ मोजाइक
Which makes a thing look nearer? ~ वस्तु नजिक देखाउन के गर्ने? || Bigger with strong colour ~ ठुलो र गाढा रङ | Smaller and pale ~ सानो र हलुका | Higher and tiny ~ माथि र सानो
The empty part of a picture is... ~ चित्रको खाली भाग के हो? || Negative space ~ रिक्त स्थान | Mistake ~ गल्ती | Frame ~ फ्रेम
Drawing the same thing smaller with squares uses a... ~ कोठा बनाएर चित्र सानो वा ठुलो पार्ने तरिका के हो? || Grid ~ ग्रिड विधि | Compass ~ कम्पास | Stamp ~ छाप`}),
wk('Design, posters and folk art ~ डिजाइन, पोस्टर र लोककला','One message, big letters, few colours. ~ एउटा सन्देश, ठुला अक्षर, थोरै रङ।','framed-picture',{m:[pairs([['Thangka','थाङ्का',['Buddhist art on cloth','कपडामा बौद्ध चित्र']],['Mithila','मिथिला',['Janakpur wall art','जनकपुरको भित्ते चित्र']],['Paubha','पौभा',['Newar religious painting','नेवार धार्मिक चित्र']],['Aipan','ऐपन',['Rice paste patterns','चामलको लेदोको बुट्टा']],['Dhaka weaving','ढाका बुनाइ',['Palpa and Terhathum cloth','पाल्पा र तेह्रथुमको कपडा']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`,'framed-picture')],f:`
What is most important in a poster? ~ पोस्टरमा सबैभन्दा महत्त्वपूर्ण के हो? || A clear message ~ प्रस्ट सन्देश | Tiny writing ~ सानो लेखाइ | Ten fonts ~ दश थरी अक्षर
Which colours are easiest to read? ~ सबैभन्दा सजिलै पढिने रङ कुन हो? || Black on yellow ~ पहेँलोमा कालो | Yellow on white ~ सेतोमा पहेँलो | Grey on black ~ कालोमा खरानी
A small sign that stands for a school or group is a... ~ विद्यालय वा संस्था चिनाउने चिह्न के हो? || Logo ~ लोगो | Bill ~ बिल | Ruler ~ स्केल
Both halves of a design match. It has... ~ डिजाइनका दुवै आधा उस्तै छन्। यसमा के छ? |butterfly| Symmetry ~ सममिति | Shadow ~ छाया | Noise ~ हल्ला
A motif used again and again makes a... ~ एउटै बुट्टा दोहोर्‍याउँदा के बन्छ? || Pattern ~ ढाँचा | Portrait ~ व्यक्तिचित्र | Map ~ नक्सा
Beautiful handwriting as art is... ~ सुन्दर अक्षर लेखनको कला के हो? |fountain-pen| Calligraphy ~ सुलेखन | Geography ~ भूगोल | Photography ~ फोटोग्राफी
Old Nepali scripts include... ~ नेपालको पुरानो लिपि कुन हो? || Ranjana ~ रञ्जना | Roman ~ रोमन | Morse ~ मोर्स`}),
wk('Printing and collage ~ छपाइ र कोलाज','Raised parts take the ink. ~ उठेको भागले मसी लिन्छ।','scissors',{f:`
In a block print, which part prints? ~ ठप्पा छपाइमा कुन भाग छापिन्छ? || The raised part ~ उठेको भाग | The cut part ~ काटिएको भाग | The handle ~ समात्ने भाग
In a stencil, where does paint go? ~ स्टेन्सिलमा रङ कहाँ लाग्छ? || Through the holes ~ प्वालबाट | On the card only ~ पानामा मात्र | Under the table ~ टेबुलमुनि
A lino or wood block picture prints... ~ काठको ठप्पाको चित्र कसरी छापिन्छ? || Reversed ~ उल्टिएर | The same way round ~ उस्तै | In colour only ~ रङमा मात्र
A one-off print from a painted plate is a... ~ रङ लगाएको पाताबाट एक पटक मात्र आउने छाप के हो? || Monoprint ~ मोनोप्रिन्ट | Photocopy ~ फोटोकपी | Stamp ~ हुलाक टिकट
Nepal’s old prayer flags are made by... ~ लुङ्दरमा अक्षर कसरी छापिन्छ? || Wood block printing ~ काठको ठप्पाले | Typing ~ टाइप गरेर | Weaving ~ बुनेर
Lokta paper is good because it... ~ लोक्ता कागज किन राम्रो मानिन्छ? |scroll| Lasts for hundreds of years ~ सयौँ वर्ष टिक्छ | Is made of glass ~ काँचको हुन्छ | Melts ~ पग्लन्छ
A picture made of small coloured stones or tiles is a... ~ रङ्गीन ढुङ्गा वा टायलको चित्र के हो? || Mosaic ~ मोजाइक | Collage of songs ~ गीतको कोलाज | Sketch ~ स्केच
Which things suit a nature collage? ~ प्राकृतिक कोलाजमा के टाँस्ने? |fallen-leaf| Dry leaves and seeds ~ सुकेका पात र बिउ | Live insects ~ जिउँदा कीरा | Glass bits ~ काँचका टुक्रा
How do you cut safely with a craft knife? ~ कटर सुरक्षित कसरी चलाउने? |warning| Away from your fingers ~ औँलाबाट परतिर | Towards your hand ~ हाततिर | With eyes shut ~ आँखा चिम्लेर
Tie and dye makes patterns by... ~ टाइ एन्ड डाइमा बुट्टा कसरी बन्छ? |t-shirt| Tying cloth before colouring ~ रङ्गाउनुअघि कपडा बाँधेर | Cutting cloth ~ कपडा काटेर | Burning cloth ~ कपडा जलाएर
Too little ink makes a print... ~ मसी थोरै भए छाप कस्तो आउँछ? || Patchy and pale ~ फिका र टुटेको | Wet ~ भिजेको | Thick ~ बाक्लो
Making a second copy the same each time is an... ~ एउटै चित्रका धेरै समान छापलाई के भनिन्छ? || Edition ~ संस्करण | Accident ~ दुर्घटना | Echo ~ प्रतिध्वनि`}),
wk('Clay, sculpture and craft ~ माटो, मूर्ति र हस्तकला','Add clay, or carve away. ~ माटो थप, वा कुँदेर हटाऊ।','amphora',{f:`
Making a statue by adding clay is called... ~ माटो थप्दै मूर्ति बनाउनु के हो? || Modelling ~ मोडलिङ | Carving ~ कुँदाइ | Printing ~ छपाइ
Making a statue by cutting stone away is... ~ ढुङ्गा काट्दै मूर्ति बनाउनु के हो? |rock| Carving ~ कुँदाइ | Modelling ~ मोडलिङ | Weaving ~ बुनाइ
A picture that stands out a little from a flat wall is a... ~ समतल सतहबाट अलि उठेको आकृति के हो? || Relief ~ रिलिफ | Sketch ~ स्केच | Poster ~ पोस्टर
Patan is famous for statues of... ~ पाटन केका मूर्तिका लागि प्रसिद्ध छ? || Metal ~ धातु | Paper ~ कागज | Ice ~ बरफ
In lost-wax casting, what melts away? ~ मैन विधिमा के पग्लेर निस्कन्छ? |candle| Wax ~ मैन | Metal ~ धातु | Clay ~ माटो
Why should clay walls be even? ~ माटाको भाँडोको भित्ता किन बराबर हुनुपर्छ? || Uneven clay cracks ~ नमिले चर्किन्छ | It looks big ~ ठुलो देखिन्छ | It smells good ~ बास्ना आउँछ
Papier mache is made of... ~ पेपर माछे केले बन्छ? |newspaper| Paper and glue ~ कागज र गम | Stone ~ ढुङ्गा | Glass ~ काँच
Which town is known for wood carving? ~ काष्ठकलाका लागि प्रसिद्ध ठाउँ कुन हो? |window| Bungamati ~ बुङमती | Birgunj ~ वीरगन्ज | Dhangadhi ~ धनगढी
Which town is known for masks and pottery? ~ मुकुन्डो र माटाका भाँडाका लागि प्रसिद्ध ठाउँ कुन हो? || Thimi ~ ठिमी | Namche ~ नाम्चे | Lukla ~ लुक्ला
Which fibre is used for Himalayan cloth in the east? ~ पूर्वी पहाडमा कपडा बुन्न कुन रेसा चलाइन्छ? || Nettle (allo) ~ अल्लो | Plastic ~ प्लास्टिक | Straw ~ पराल
What do you do with a clay pot before firing? ~ पोल्नुअघि माटाको भाँडोलाई के गर्ने? || Let it dry fully ~ पूरै सुकाउने | Wet it ~ भिजाउने | Paint with water ~ पानीले रङ्गाउने
Making something useful from waste is... ~ फोहोरबाट उपयोगी वस्तु बनाउनु के हो? |recycling-symbol| Upcycling ~ पुनः सिर्जना | Littering ~ फोहोर फाल्नु | Casting ~ ढलाई`}),
wk('Notes and tala ~ स्वर र ताल','Khyali 4, jhyaure 6, dadra 6, kaharwa 8, teental 16. ~ ख्याली 4, झ्याउरे 6, दादरा 6, कहरवा 8, तीनताल 16।','musical-notes',{m:[
 ()=>{const [a,b]=pick([[['Khyali','ख्याली'],4],[['Dadra','दादरा'],6],[['Kaharwa','कहरवा'],8],[['Teental','तीनताल'],16]]);return q([`How many beats has ${a[0]} tala?`,`${a[1]} तालमा कति मात्रा हुन्छन्?`],b,shuf([4,6,8,16].filter(x=>x!==b)).slice(0,2),[[`${a[0]} has ${b} beats.`,`${a[1]}मा ${b} मात्रा हुन्छन्।`]],'drum')},
 ()=>{const b=pick([4,6,8,16]),k=R(2,6);return n([`A tala of ${b} beats is played ${k} times. How many beats in all?`,`${b} मात्राको ताल ${k} पटक बज्यो। जम्मा कति मात्रा?`],b*k,[b,2],[`${b} × ${k} = ${b*k}`],'drum')},
 ()=>{const S=[['Sa','सा'],['Re','रे'],['Ga','ग'],['Ma','म'],['Pa','प'],['Dha','ध'],['Ni','नि']],i=R(0,4),a=S[i+2];return q([`Aaroha: ${S[i][0]}, ${S[i+1][0]}, ... What comes next?`,`आरोह: ${S[i][1]}, ${S[i+1][1]}, ... अब के आउँछ?`],a,shuf(S.filter(x=>x!==a&&x!==S[i]&&x!==S[i+1])).slice(0,2),[['Sa Re Ga Ma Pa Dha Ni','सा रे ग म प ध नि']],'musical-notes')}],f:`
Which notes never change (are fixed)? ~ अचल स्वर कुन हुन्? || Sa and Pa ~ सा र प | Re and Ga ~ रे र ग | Dha and Ni ~ ध र नि
A flat, lowered note is called... ~ तल झारिएको स्वरलाई के भनिन्छ? || Komal ~ कोमल | Tivra ~ तीव्र | Shuddha ~ शुद्ध
Which note can be tivra, raised? ~ तीव्र हुन सक्ने स्वर कुन हो? || Ma ~ म | Sa ~ सा | Pa ~ प
The first beat of a tala is the... ~ तालको पहिलो मात्रालाई के भनिन्छ? |drum| Sam ~ सम | Khali ~ खाली | Pause ~ विराम
How many notes, counting the flat and sharp ones, are in an octave? ~ कोमल र तीव्रसहित एक सप्तकमा कति स्वर हुन्छन्? || 12 | 7 | 5`}),
wk('Songs and instruments ~ गीत र बाजा','Panche baja: five instruments for good occasions. ~ पञ्चे बाजा: शुभ कार्यका पाँच बाजा।','violin',{m:[pairs([['Sarangi','सारङ्गी',['Strings played with a bow','गजले रेट्ने तारे बाजा']],['Murchunga','मुर्चुङ्गा',['Held in the mouth','मुखमा राखी बजाउने']],['Damphu','डम्फु',['Round drum of the Tamang','तामाङको गोलो बाजा']],['Sanai','सनई',['Curved pipe you blow','फुकेर बजाउने बाङ्गो बाजा']],['Dhimay','धिमे',['Big drum of the Newar','नेवारको ठुलो बाजा']],['Tungna','टुङ्ना',['Small lute of the hills','हिमाली सानो तारे बाजा']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`)],f:`
Which one is part of panche baja? ~ पञ्चे बाजामा पर्ने कुन हो? || Narsingha ~ नरसिङ्गा | Guitar ~ गितार | Piano ~ पियानो
When is panche baja mostly played? ~ पञ्चे बाजा प्रायः कहिले बजाइन्छ? || Weddings ~ बिहेमा | Exams ~ परीक्षामा | Funerals only ~ मलामीमा मात्र
Which song belongs to Teej? ~ तीजमा गाइने गीत कुन हो? || Songs of women’s joys and sorrows ~ महिलाका सुखदुःखका गीत | Asare ~ असारे | Malshree ~ मालश्री
Who sang many modern Nepali songs and is called Swar Samrat? ~ स्वर सम्राट् भनेर कसलाई चिनिन्छ? |microphone| Narayan Gopal ~ नारायण गोपाल | Araniko ~ अरनिको | Balbhadra ~ बलभद्र
Who set the music for the national anthem? ~ राष्ट्रिय गानमा सङ्गीत कसले भरे? |flag-nepal| Ambar Gurung ~ अम्बर गुरुङ | Narayan Gopal ~ नारायण गोपाल | Byakul Maila ~ व्याकुल माइला
The part of a song that repeats is the... ~ गीतको दोहोरिने भाग के हो? || Sthayi ~ स्थायी | Antara ~ अन्तरा | Tala ~ ताल
The verse after the refrain is the... ~ स्थायीपछि आउने भाग के हो? || Antara ~ अन्तरा | Sthayi ~ स्थायी | Sam ~ सम`}),
wk('Dance ~ नृत्य','Folk dance belongs to people. Classical dance follows strict rules. ~ लोकनृत्य जनताको हो। शास्त्रीयमा कडा नियम हुन्छ।','woman-dancing',{s:`
Which one is a folk dance of Nepal? ~ नेपालको लोकनृत्य कुन हो? | Deuda ~ देउडा, Sakela ~ साकेला, Maruni ~ मारुनी, Kauda ~ कौडा | People dance it at festivals. ~ यो चाडपर्वमा नाचिन्छ।
Which one is a classical dance? ~ शास्त्रीय नृत्य कुन हो? | Charya ~ चर्या, Bharatanatyam ~ भरतनाट्यम्, Kathak ~ कथक | It has fixed signs and rules. ~ यसमा निश्चित मुद्रा र नियम हुन्छन्।
Which one is a mask dance? ~ मुकुन्डो नाच कुन हो? | Lakhe ~ लाखे, Mani Rimdu ~ मणि रिम्दु, Navadurga ~ नवदुर्गा | Dancers wear masks. ~ नर्तकले मुकुन्डो लगाउँछन्।`,f:`
Kauda dance belongs mostly to which people? ~ कौडा नाच विशेष गरी कुन समुदायको हो? || Magar ~ मगर | Sherpa ~ शेर्पा | Maithil ~ मैथिल
Sherpa people dance Syabru in a... ~ शेर्पा समुदायको स्याब्रु नाच कसरी नाचिन्छ? || Line, arms linked ~ हात जोडेर लाइनमा | Chair ~ मेचमा बसेर | Boat ~ डुङ्गामा
Showing feelings with the face in dance is... ~ नृत्यमा अनुहारले भाव देखाउनु के हो? || Abhinaya ~ अभिनय | Tala ~ ताल | Sam ~ सम
Bells tied to a dancer’s ankles are... ~ नर्तकको खुट्टामा बाँधिने साना घण्टी के हुन्? || Ghungroo ~ घुँघुरु | Dhimay ~ धिमे | Dhaka ~ ढाका
Before dancing you should... ~ नाच्नुअघि के गर्ने? || Stretch gently ~ बिस्तारै तन्कने | Eat a lot ~ धेरै खाने | Sleep ~ सुत्ने
In a group dance, who should you watch? ~ समूह नृत्यमा ध्यान केमा दिने? || The beat and your partners ~ ताल र साथीहरू | The clock ~ घडी | Your shoes only ~ जुत्ता मात्र`}),
wk('Theatre and film ~ नाटक र चलचित्र','Actor, director, stage, light, sound. ~ कलाकार, निर्देशक, मञ्च, प्रकाश, ध्वनि।','performing-arts',{m:[pairs([['Director','निर्देशक',['Guides the actors','कलाकारलाई निर्देशन दिने']],['Playwright','नाटककार',['Writes the play','नाटक लेख्ने']],['Make-up artist','रूपसज्जाकार',['Changes the actors’ look','कलाकारको रूप बदल्ने']],['Cameraperson','छायाकार',['Films the scenes','दृश्य खिच्ने']],['Editor','सम्पादक',['Joins the shots','दृश्य जोड्ने']],['Light designer','प्रकाश संयोजक',['Plans the stage light','मञ्चको बत्ती मिलाउने']]],a=>`What does this person do: ${a.toLowerCase()}?`,a=>`${a}ले के काम गर्छन्?`,'clapper-board')],f:`
Acting without a script on the spot is... ~ पटकथाविना तुरुन्तै गरिने अभिनय के हो? || Improvisation ~ आशु अभिनय | Rehearsal ~ पूर्वाभ्यास | Editing ~ सम्पादन
A play where the audience joins in to solve a problem is... ~ दर्शकले समाधान खोज्न भाग लिने नाटक कुन हो? || Forum theatre (kachahari) ~ कचहरी नाटक | Puppet show ~ कठपुतली | Opera ~ ओपेरा
One long talk by a single actor is a... ~ एकै कलाकारले लामो बोल्नु के हो? || Monologue ~ एकालाप | Duet ~ युगल गीत | Chorus ~ समूहगान
Things actors hold on stage are... ~ मञ्चमा कलाकारले चलाउने सामानलाई के भनिन्छ? || Props ~ मञ्च सामग्री | Tickets ~ टिकट | Crops ~ बाली
Loud and clear speaking for the back row is... ~ पछाडिसम्म सुनिने गरी बोल्नु के हो? || Voice projection ~ स्वर प्रक्षेपण | Whispering ~ कानेखुसी | Mime ~ मूक अभिनय
A film made of many still drawings is... ~ धेरै स्थिर चित्र जोडेर बनेको चलचित्र के हो? |film-frames| Animation ~ एनिमेसन | Radio play ~ रेडियो नाटक | Portrait ~ व्यक्तिचित्र`})
];
}
