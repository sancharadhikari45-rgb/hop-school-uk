/* NEPAL CLASS 8 HEALTH, PHYSICAL AND CREATIVE ARTS, a whole school year: 32 weeks, five lessons in every week.
   The health and sport weeks follow the units of a Class 8 health and physical education book. The arts weeks go one step on from Class 7.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(108,'health'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[108].health = [
/* ---- first term ---- */
wk('Bones, joints and muscles ~ हाड, जोर्नी र मांसपेशी','206 bones hold you up. Muscles pull them. ~ 206 हाडले शरीर थाम्छन्, मांसपेशीले तान्छन्।','bone',{m:[pairs([['Knee','घुँडा',['Hinge joint','कब्जा जोर्नी']],['Shoulder','काँध',['Ball and socket joint','गोली र खोपिल्टो जोर्नी']],['Neck','घाँटी',['Pivot joint','धुरी जोर्नी']],['Skull bones','खप्परका हाड',['Fixed joint','अचल जोर्नी']]],e=>`Which kind of joint: ${e.toLowerCase()}?`,k=>`${k}मा कस्तो जोर्नी हुन्छ?`,'bone'),pairs([['Skull','खप्पर',['Brain','मस्तिष्क']],['Ribs','करङ',['Heart and lungs','मुटु र फोक्सो']],['Backbone','मेरुदण्ड',['Spinal cord','सुषुम्ना नाडी']]],e=>`What does the ${e.toLowerCase()} protect?`,k=>`${k}ले के जोगाउँछ?`)],f:`
How many bones has an adult? ~ वयस्कको शरीरमा कति हाड हुन्छन्? |bone| 206 | 300 | 106
Which is the longest bone? ~ सबैभन्दा लामो हाड कुन हो? |leg| Thigh bone ~ फिलाको हाड (फिमर) | Finger bone ~ औँलाको हाड | Ear bone ~ कानको हाड
Which muscle never rests? ~ कहिल्यै नथाक्ने मांसपेशी कुन हो? |anatomical-heart| Heart muscle ~ मुटुको मांसपेशी | Arm muscle ~ पाखुराको | Leg muscle ~ खुट्टाको
What joins muscle to bone? ~ मांसपेशीलाई हाडसँग केले जोड्छ? || Tendon ~ टेन्डन (नसा) | Nail ~ नङ | Hair ~ रौँ
What joins bone to bone? ~ हाडलाई हाडसँग केले जोड्छ? || Ligament ~ लिगामेन्ट | Skin ~ छाला | Blood ~ रगत
Where are blood cells made? ~ रक्तकोष कहाँ बन्छन्? |drop-of-blood| Bone marrow ~ हाडको मासी | Stomach ~ पेट | Nails ~ नङ
Which two help bones grow strong? ~ हाड बलियो बनाउन के चाहिन्छ? |glass-of-milk| Calcium and vitamin D ~ क्याल्सियम र भिटामिन डी | Sugar and salt ~ चिनी र नुन | Tea and coffee ~ चिया र कफी
When you bend your arm, the biceps... ~ पाखुरा खुम्च्याउँदा बाइसेप्स के हुन्छ? |flexed-biceps| Gets shorter ~ छोटो हुन्छ | Gets longer ~ लामो हुन्छ | Disappears ~ हराउँछ`}),
wk('Senses and glands ~ ज्ञानेन्द्रिय र ग्रन्थि','Eyes, ears, nose, tongue, skin. Glands send hormones. ~ आँखा, कान, नाक, जिब्रो, छाला। ग्रन्थिले हर्मोन पठाउँछ।','eye',{m:[pairs([['Cornea','कर्निया',['Clear front window','अगाडिको पारदर्शी भाग']],['Pupil','नानी',['Hole that lets in light','प्रकाश छिर्ने प्वाल']],['Lens','लेन्स',['Focuses the light','प्रकाश केन्द्रित गर्ने']],['Retina','दृष्टिपटल',['Where the picture falls','प्रतिबिम्ब बन्ने पर्दा']]],e=>`In the eye, what is the ${e.toLowerCase()}?`,k=>`आँखाको ${k} के हो?`,'eye'),pairs([['Pituitary','पिट्युटरी',['Controls growth','वृद्धि नियन्त्रण']],['Thyroid','थाइरोइड',['Controls how fast we use energy','शक्ति खपतको गति']],['Pancreas','प्यान्क्रियाज',['Makes insulin for sugar','चिनी मिलाउने इन्सुलिन']],['Adrenal','एड्रिनल',['Readies us in danger','खतरामा तयार पार्ने']]],e=>`What does the ${e.toLowerCase()} gland do?`,k=>`${k} ग्रन्थिको काम के हो?`)],f:`
Which part of the ear shakes when sound hits it? ~ ध्वनि ठोक्किँदा कानको कुन भाग कम्पन हुन्छ? |ear| Eardrum ~ कानको जाली | Ear lobe ~ कानको लोती | Hair ~ रौँ
Which is the largest organ? ~ शरीरको सबैभन्दा ठुलो अङ्ग कुन हो? || Skin ~ छाला | Heart ~ मुटु | Eye ~ आँखा
Sitting near a window with good light helps your... ~ राम्रो उज्यालोमा पढ्दा केलाई फाइदा हुन्छ? |glasses| Eyes ~ आँखालाई | Knees ~ घुँडालाई | Ears ~ कानलाई
Rest your eyes from a screen with the 20-20-20 rule: every 20 minutes look... ~ 20-20-20 नियम: हरेक 20 मिनेटमा के गर्ने? |laptop| Far away for 20 seconds ~ 20 सेकेन्ड टाढा हेर्ने | At the lamp ~ बत्ती हेर्ने | Closer to the screen ~ झन् नजिक हेर्ने
What should you never put in your ear? ~ कानमा के हाल्नु हुँदैन? |ear| Matchsticks or pins ~ सिन्का वा पिन | Sound ~ ध्वनि | Clean air ~ सफा हावा
A person who sees far things blurred is... ~ टाढाको वस्तु धमिलो देख्नु के हो? |glasses| Short-sighted ~ निकटदृष्टि | Long-sighted ~ दूरदृष्टि | Colour blind ~ रङ अन्धोपन`}),
wk('Personal health habits ~ व्यक्तिगत स्वास्थ्य','Sleep, wash, move, check up. ~ निद्रा, सफाइ, व्यायाम, जाँच।','toothbrush',{s:`
Which habit protects your health? ~ स्वास्थ्य जोगाउने बानी कुन हो? | Washing hands with soap ~ साबुनले हात धुनु, Sleeping 8 to 10 hours ~ 8 देखि 10 घण्टा सुत्नु, Brushing twice a day ~ दिनको दुई पटक दाँत माझ्नु | It keeps the body strong. ~ यसले शरीर बलियो राख्छ।
Which habit harms your health? ~ स्वास्थ्य बिगार्ने बानी कुन हो? | Skipping breakfast ~ बिहानको खाजा छाड्नु, Sharing a razor ~ एउटै रेजर बाँड्नु, Phone till midnight ~ मध्यरातसम्म फोन | It slowly weakens the body. ~ यसले बिस्तारै शरीर कमजोर बनाउँछ।`,f:`
For how long should you wash hands with soap? ~ साबुनले कति बेर हात धुने? |soap| At least 20 seconds ~ कम्तीमा 20 सेकेन्ड | 2 seconds ~ 2 सेकेन्ड | 20 minutes ~ 20 मिनेट
How often should you change your toothbrush? ~ दाँत माझ्ने ब्रस कति समयमा फेर्ने? |toothbrush| About every 3 months ~ करिब 3 महिनामा | Every 5 years ~ 5 वर्षमा | Never ~ कहिल्यै होइन
How often is a full health check wise? ~ नियमित स्वास्थ्य जाँच कति समयमा गराउने? |stethoscope| About once a year ~ करिब वर्षको एक पटक | Once in a life ~ जीवनमा एक पटक | Each hour ~ हरेक घण्टा
Good posture means you sit... ~ राम्रो आसन भनेको कसरी बस्नु हो? |chair| With a straight back ~ ढाड सिधा पारेर | Bent over the phone ~ फोनमा झुकेर | Lying on books ~ किताबमाथि सुतेर
Which helps you to sleep well? ~ राम्रो निद्राका लागि के गर्ने? |bed| Same bedtime, no screen ~ एउटै समय र पर्दाविना | Strong coffee ~ कडा कफी | Loud music ~ चर्को सङ्गीत
When do you cut your nails? ~ नङ कहिले काट्ने? || Each week ~ हरेक हप्ता | Each year ~ हरेक वर्ष | When they break ~ भाँचिएपछि
Why wear clean, dry socks? ~ सफा र सुख्खा मोजा किन लगाउने? |socks| To stop skin fungus ~ ढुसी लाग्न नदिन | To run louder ~ चर्को दौडन | To grow tall ~ अग्लो हुन
Which drink is best for daily thirst? ~ दैनिक तिर्खाका लागि राम्रो पेय कुन हो? |tumbler-glass| Water ~ पानी | Cola ~ कोला | Energy drink ~ इनर्जी ड्रिङ्क`}),
wk('Food, energy and BMI ~ खाना, शक्ति र BMI','BMI = weight in kg ÷ height in m squared. ~ BMI = तौल (केजी) ÷ उचाइ (मि.) को वर्ग।','fork-and-knife-with-plate',{m:[
 ()=>{const [h,b]=[pick([1.5,2,1.6]),R(18,26)],w=+(h*h*b).toFixed(1);return n([`Weight ${w} kg, height ${h} m. What is the BMI?`,`तौल ${w} केजी, उचाइ ${h} मिटर। BMI कति?`],b,[1,3],[`${h} × ${h} = ${+(h*h).toFixed(2)}`,`${w} ÷ ${+(h*h).toFixed(2)} = ${b}`],'balance-scale')},
 ()=>{const [c,p,f]=[R(2,8)*10,R(1,5)*5,R(1,5)*2];return n([`A meal has ${c} g carbohydrate, ${p} g protein, ${f} g fat. How many calories? (4, 4, 9)`,`खानामा ${c} ग्राम कार्बोहाइड्रेट, ${p} प्रोटिन, ${f} बोसो छ। कति क्यालोरी? (4, 4, 9)`],c*4+p*4+f*9,[10,20],[`${c} × 4 + ${p} × 4 + ${f} × 9 = ${c*4+p*4+f*9}`],'pot-of-food',x=>[`${x} kcal`,`${x} किलो क्यालोरी`])},
 pairs([['Carbohydrate','कार्बोहाइड्रेट',['Quick energy','छिटो शक्ति']],['Protein','प्रोटिन',['Growth and repair','वृद्धि र मर्मत']],['Fat','बोसो',['Stored energy','सञ्चित शक्ति']],['Fibre','रेसा',['Easy digestion','सजिलो पाचन']],['Water','पानी',['Carries things round the body','शरीरमा वस्तु ओसार्ने']]],e=>`What is ${e.toLowerCase()} mainly for?`,k=>`${k} मुख्यतः केका लागि हो?`)],f:`
Which plate is balanced? ~ सन्तुलित थाली कुन हो? |fork-and-knife-with-plate| Rice, dal, greens, fruit ~ भात, दाल, साग, फलफूल | Only noodles ~ चाउचाउ मात्र | Chips and cola ~ चिप्स र कोला
Which one is junk food? ~ पत्रु खाना कुन हो? |french-fries| Packet chips ~ प्याकेटका चिप्स | Roasted maize ~ पोलेको मकै | Boiled egg ~ उसिनेको अण्डा
Is BMI a good judge for a growing teenager on its own? ~ बढ्दो उमेरका लागि BMI मात्र हेरे पुग्छ? || No, age matters too ~ पुग्दैन, उमेर पनि हेर्नुपर्छ | Yes, always ~ सधैँ पुग्छ | Only for boys ~ केटालाई मात्र
Eat a “rainbow” means... ~ “इन्द्रेणी खाऊ” को अर्थ के हो? |rainbow| Many colours of fruit and vegetables ~ धेरै रङका फलफूल तरकारी | Coloured sweets ~ रङ्गीन मिठाई | Paint ~ रङ`}),
wk('Lack of nutrients ~ पोषक तत्त्वको कमी','Not enough, or too much, both harm. ~ कमी र बढी दुवैले हानि गर्छ।','leafy-green',{m:[pairs([['Vitamin A','भिटामिन ए',['Night blindness','रतन्धो']],['Vitamin C','भिटामिन सी',['Bleeding gums (scurvy)','गिजाबाट रगत (स्कर्भी)']],['Vitamin D','भिटामिन डी',['Soft bones (rickets)','नरम हाड (रिकेट्स)']],['Iron','आइरन',['Anaemia','रक्तअल्पता']],['Iodine','आयोडिन',['Goitre','गलगाँड']],['Protein','प्रोटिन',['Kwashiorkor','फुकेनास (क्वासियोर्कर)']]],e=>`What can too little ${e.replace('Vitamin','vitamin').replace(/^(Iron|Iodine|Protein)$/,x=>x.toLowerCase())} cause?`,k=>`${k}को कमीले के हुन्छ?`)],s:`
Which food gives plenty of vitamin C? ~ भिटामिन सी धेरै पाइने खाना कुन हो? | Amala ~ अमला, Orange ~ सुन्तला, Guava ~ अम्बा | Eat it fresh. ~ ताजै खाऊ।
Which food gives plenty of protein? ~ प्रोटिन धेरै पाइने खाना कुन हो? | Lentils ~ दाल, Eggs ~ अण्डा, Soybeans ~ भटमास | It builds the body. ~ यसले शरीर बनाउँछ।
Which food gives plenty of vitamin A? ~ भिटामिन ए धेरै पाइने खाना कुन हो? | Carrot ~ गाजर, Pumpkin ~ फर्सी, Ripe papaya ~ पाकेको मेवा | Orange foods help your eyes. ~ सुन्तला रङका खाना आँखालाई राम्रो।`,f:`
Which salt prevents goitre? ~ गलगाँडबाट जोगाउने नुन कुन हो? |salt| Iodised salt ~ आयोडिनयुक्त नुन | Black stone ~ कालो ढुङ्गा | Sugar ~ चिनी
Who needs more iron during the teens? ~ किशोरावस्थामा बढी आइरन कसलाई चाहिन्छ? || Girls who have started periods ~ महिनावारी सुरु भएका किशोरी | Only old men ~ वृद्ध पुरुष मात्र | Nobody ~ कसैलाई होइन
Lemon with greens helps you to take in... ~ सागसँग कागती खाँदा के राम्ररी सोसिन्छ? |lemon| Iron ~ आइरन | Fat ~ बोसो | Sand ~ बालुवा
Being very overweight raises the risk of... ~ धेरै मोटोपनले केको जोखिम बढाउँछ? || Diabetes and heart disease ~ मधुमेह र मुटुरोग | A cold ~ रुघा | Good sleep ~ राम्रो निद्रा
Sarbottam pitho is made from... ~ सर्वोत्तम पिठो केबाट बन्छ? |ear-of-corn| Grains and beans, roasted ~ भुटेका अन्न र गेडागुडी | Sugar and oil ~ चिनी र तेल | Ice and milk ~ बरफ र दूध`}),
wk('Diseases that spread ~ सर्ने रोग','Break the chain: wash, cover, vaccinate, treat. ~ चक्र तोड: हात धोऊ, मुख छोप, खोप लगाऊ, उपचार गर।','microbe',{m:[pairs([['Malaria','औलो',['Mosquito bite','लामखुट्टेको टोकाइ']],['Tuberculosis','क्षयरोग',['Droplets in the air','हावाका छिटा']],['Cholera','हैजा',['Dirty water','दूषित पानी']],['Rabies','रेबिज',['Bite of a sick dog','रोगी कुकुरको टोकाइ']],['HIV','एचआईभी',['Infected blood and unsafe contact','सङ्क्रमित रगत र असुरक्षित सम्पर्क']]],e=>`How does ${e==='HIV'?e:e.toLowerCase()} spread?`,k=>`${k} कसरी सर्छ?`)],s:`
Which one spreads by mosquitoes? ~ लामखुट्टेबाट सर्ने रोग कुन हो? | Dengue ~ डेङ्गु, Malaria ~ औलो, Japanese encephalitis ~ जापानिज इन्सेफलाइटिस | Clear still water and use nets. ~ जमेको पानी हटाऊ र झुल लगाऊ।
Which one spreads by dirty food or water? ~ दूषित खाना पानीबाट सर्ने रोग कुन हो? | Typhoid ~ टाइफाइड, Cholera ~ हैजा, Hepatitis A ~ हेपाटाइटिस ए | Boil water and wash hands. ~ पानी उमाल र हात धोऊ।`,f:`
Can you get HIV by shaking hands? ~ हात मिलाउँदा एचआईभी सर्छ? |handshake| No ~ सर्दैन | Yes ~ सर्छ | Only in winter ~ जाडोमा मात्र
Which vaccine is given for tuberculosis? ~ क्षयरोग विरुद्धको खोप कुन हो? |syringe| BCG ~ बिसिजी | Polio drops ~ पोलियो थोपा | None ~ कुनै होइन
How long must TB medicine be taken? ~ क्षयरोगको औषधी कति समय खानुपर्छ? |pill| The full course, months long ~ पूरा अवधि, महिनौँसम्म | One day ~ एक दिन | Till the cough stops ~ खोकी रोकिएसम्म
The time between catching a germ and feeling ill is the... ~ कीटाणु पसेदेखि लक्षण देखिएसम्मको समय के हो? || Incubation period ~ उद्भवन काल | Holiday ~ बिदा | Recovery ~ निको हुने समय
A dog bites you. What first? ~ कुकुरले टोक्यो। पहिले के गर्ने? |dog| Wash with soap for 15 minutes ~ साबुनपानीले 15 मिनेट धुने | Tie it and wait ~ बाँधेर पर्खने | Put chilli ~ खुर्सानी लगाउने
Antibiotics work on... ~ एन्टिबायोटिकले कसमाथि काम गर्छ? |pill| Bacteria ~ ब्याक्टेरिया | Viruses ~ भाइरस | Tiredness ~ थकाइ`}),
wk('Diseases that do not spread ~ नसर्ने रोग','Heart disease, diabetes, cancer: good habits lower the risk. ~ मुटुरोग, मधुमेह, क्यान्सर: राम्रो बानीले जोखिम घटाउँछ।','anatomical-heart',{m:[pairs([['Diabetes','मधुमेह',['Too much sugar in blood','रगतमा चिनी बढी']],['Asthma','दम',['Narrow air tubes','साँघुरिएको श्वासनली']],['High blood pressure','उच्च रक्तचाप',['Blood pushes too hard','रगतको चाप बढी']],['Cancer','क्यान्सर',['Cells grow out of control','कोष अनियन्त्रित बढ्ने']],['Arthritis','बाथ',['Painful swollen joints','जोर्नी दुख्ने र सुन्निने']]],e=>`What happens in ${e.toLowerCase()}?`,k=>`${k}मा के हुन्छ?`)],f:`
What is a normal adult blood pressure, about? ~ वयस्कको सामान्य रक्तचाप करिब कति हो? |stethoscope| 120/80 | 200/150 | 60/20
Which hormone keeps blood sugar right? ~ रगतको चिनी मिलाउने हर्मोन कुन हो? || Insulin ~ इन्सुलिन | Adrenaline ~ एड्रेनालिन | Vitamin C ~ भिटामिन सी
Which is a warning sign of a stroke? ~ मस्तिष्कघातको सङ्केत कुन हो? |warning| Face droops, arm weak, speech slurred ~ मुख बाङ्गिने, हात लुलो, बोली लर्बरिने | Itchy toe ~ औँला चिलाउने | Hunger ~ भोक
Sudden strong chest pain that spreads to the arm. You... ~ छाती बेस्सरी दुखी हातसम्म फैलियो। के गर्ने? |ambulance| Call an ambulance at once ~ तुरुन्त एम्बुलेन्स बोलाउने | Go for a run ~ दौडिने | Sleep it off ~ सुत्ने
Which habit lowers the risk of heart disease? ~ मुटुरोगको जोखिम घटाउने बानी कुन हो? |person-walking| A brisk walk each day ~ हरेक दिन छिटो हिँड्ने | Extra salt ~ थप नुन | Smoking ~ धूमपान
Smoking is the main cause of cancer of the... ~ धूमपान कुन अङ्गको क्यान्सरको मुख्य कारण हो? |lungs| Lungs ~ फोक्सो | Nails ~ नङ | Hair ~ कपाल
Which kidney habit is good? ~ मिर्गौलाका लागि राम्रो बानी कुन हो? |tumbler-glass| Drink enough water ~ प्रशस्त पानी पिउने | Hold urine long ~ पिसाब रोक्ने | Take pills for fun ~ बिनाकारण औषधी
A classmate with asthma struggles to breathe. You... ~ दमको साथीलाई सास फेर्न गाह्रो भयो। के गर्ने? || Sit them up, find the inhaler, call help ~ सिधा बसाई इन्हेलर दिने र बोलाउने | Lay them flat ~ उत्तानो सुताउने | Crowd round ~ घेर्ने
Finding cancer early means... ~ क्यान्सर छिटो पत्ता लागे के हुन्छ? || Treatment works better ~ उपचार राम्रो हुन्छ | Nothing can help ~ केही हुँदैन | It spreads to friends ~ साथीलाई सर्छ`}),
wk('Growing up: body and feelings ~ किशोरावस्था: शरीर र मन','Everyone changes at their own time. That is normal. ~ सबैको परिवर्तन आफ्नै समयमा हुन्छ। यो सामान्य हो।','seedling',{f:`
Adolescence is about which ages? ~ किशोरावस्था करिब कुन उमेर हो? || 10 to 19 years ~ 10 देखि 19 वर्ष | 1 to 5 years ~ 1 देखि 5 वर्ष | 40 to 50 years ~ 40 देखि 50 वर्ष
What starts the changes of puberty? ~ किशोरावस्थाका परिवर्तन केले सुरु गर्छ? || Hormones ~ हर्मोन | Homework ~ गृहकार्य | Weather ~ मौसम
Which change happens in both boys and girls? ~ केटा र केटी दुवैमा हुने परिवर्तन कुन हो? || Growing taller and body hair ~ उचाइ बढ्नु र रौँ आउनु | Periods ~ महिनावारी | A deep voice ~ स्वर धेरै धोद्रो
A boy’s voice cracks. This is... ~ केटाको स्वर फेरिनु के हो? |speaking-head| A normal change ~ सामान्य परिवर्तन | A disease ~ रोग | A joke to laugh at ~ हाँस्ने कुरा
Periods come about every... ~ महिनावारी करिब कति दिनमा आउँछ? |calendar| 28 days ~ 28 दिन | 3 days ~ 3 दिन | 300 days ~ 300 दिन
What should a girl do with a used pad? ~ प्रयोग गरेको प्याड के गर्ने? |wastebasket| Wrap it and put it in a bin ~ बेरेर फोहोर भाँडोमा हाल्ने | Flush it ~ शौचालयमा बगाउने | Leave it out ~ त्यत्तिकै छोड्ने
A cloth pad should be washed and dried... ~ कपडाको प्याड धोएर कहाँ सुकाउने? |sun| In the sun ~ घाममा | Hidden in the dark ~ अँध्यारोमा लुकाएर | Under a bed ~ खाटमुनि
Mood swings in the teens are... ~ किशोरावस्थामा मन छिटो फेरिनु के हो? || Common, and talking helps ~ सामान्य, कुरा गर्दा सजिलो | A sign of being bad ~ नराम्रो हुनुको चिह्न | Never seen ~ कहिल्यै नहुने
Pimples are best treated by... ~ डन्डीफोर आए के गर्ने? |soap| Gentle washing, no squeezing ~ बिस्तारै धुने, ननिचोर्ने | Hard scrubbing ~ बेस्सरी रगड्ने | Toothpaste ~ टुथपेस्ट लगाउने
A friend dares you to do something unsafe. You... ~ साथीले असुरक्षित काम गर्न उक्सायो। के गर्ने? || Say no firmly and leave ~ दृढ भई नाइँ भन्ने | Do it fast ~ छिटो गर्ने | Dare them back ~ उसलाई नै उक्साउने
Whom can you ask about body changes? ~ शरीरको परिवर्तनबारे कससँग सोध्ने? |health-worker| A parent, teacher or nurse ~ अभिभावक, शिक्षक वा नर्स | A stranger online ~ अनलाइनको अपरिचित | Nobody ~ कसैसँग होइन
Is it right to tease someone about their body? ~ अरूको शरीरबारे जिस्क्याउनु ठिक हो? || No, never ~ होइन, कहिल्यै | Yes ~ हो | Only friends ~ साथीलाई मात्र`}),
wk('Reproductive health and rights ~ प्रजनन स्वास्थ्य र अधिकार','Your body is yours. Consent, facts and care matter. ~ तिम्रो शरीर तिम्रै हो। सहमति, सही जानकारी र हेरचाह चाहिन्छ।','heart-with-ribbon',{f:`
Marriage before 20 is... ~ 20 वर्षअघिको विवाह के हो? || Against the law in Nepal ~ नेपालमा कानुनविपरीत | A duty ~ कर्तव्य | Healthy ~ स्वस्थकर
Early pregnancy is risky because... ~ सानै उमेरमा गर्भवती हुनु किन जोखिमपूर्ण छ? |hospital| The body is not ready ~ शरीर तयार हुँदैन | It is too slow ~ ढिलो हुन्छ | Food gets costly ~ खाना महँगो हुन्छ
In which organ does a baby grow? ~ शिशु कुन अङ्गमा हुर्कन्छ? |baby| Uterus ~ पाठेघर | Stomach ~ आमाशय | Liver ~ कलेजो
How long is a normal pregnancy, about? ~ सामान्य गर्भावस्था करिब कति समयको हुन्छ? |calendar| 9 months ~ 9 महिना | 3 months ~ 3 महिना | 18 months ~ 18 महिना
What is a check-up during pregnancy for? ~ गर्भावस्थामा जाँच किन गरिन्छ? |stethoscope| The health of mother and baby ~ आमा र शिशुको स्वास्थ्य | Choosing a name ~ नाम छान्न | A photo ~ फोटो खिच्न
Where is the safest place to give birth? ~ सबैभन्दा सुरक्षित प्रसूति कहाँ हुन्छ? |hospital| A health centre or hospital ~ स्वास्थ्य संस्था | A cowshed ~ गोठ | A bus ~ बस
Someone touches you and you do not like it. You... ~ कसैले मन नपर्ने गरी छोयो। के गर्ने? |raised-hand| Say no, leave, tell an adult ~ नाइँ भनी टाढिई भन्ने | Keep it secret ~ गोप्य राख्ने | Blame yourself ~ आफूलाई दोष दिने
If someone hurts a child, whose fault is it? ~ बालबालिकालाई कसैले हानि गरे दोष कसको हो? || The person who did it ~ हानि गर्नेको | The child’s ~ बालबालिकाको | Nobody’s ~ कसैको होइन
Consent means... ~ सहमति भनेको के हो? |thumbs-up| A free and clear yes ~ स्वतन्त्र र स्पष्ट हो | Staying silent ~ चुप बस्नु | Being forced ~ बाध्य हुनु
STI means an infection that spreads by... ~ यौनजन्य सङ्क्रमण कसरी सर्छ? || Unsafe sexual contact ~ असुरक्षित यौन सम्पर्कबाट | Sharing books ~ किताब बाँड्दा | Shaking hands ~ हात मिलाउँदा
Chhaupadi is harmful because... ~ छाउपडी किन हानिकारक छ? |hut| It puts girls in danger ~ किशोरीलाई जोखिममा पार्छ | It costs a lot ~ महँगो छ | It is noisy ~ हल्ला हुन्छ
Family planning helps a family to... ~ परिवार नियोजनले के गर्न सघाउँछ? |house-with-garden| Choose when to have children ~ सन्तान कहिले जन्माउने छान्न | Buy a car ~ गाडी किन्न | Move house ~ घर सर्न`}),
wk('Tobacco, alcohol and drugs ~ सुर्ती, मदिरा र लागुपदार्थ','The best choice is never to start. ~ सुरु नै नगर्नु सबैभन्दा राम्रो।','no-smoking',{m:[pairs([['Lungs','फोक्सो',['Smoking','धूमपान']],['Liver','कलेजो',['Alcohol','मदिरा']],['Mouth','मुख',['Chewing tobacco','सुर्ती चपाउनु']]],e=>`${e}: what harms this part most?`,k=>`${k}लाई सबैभन्दा बढी हानि केले गर्छ?`)],s:`
Which one is in cigarette smoke? ~ चुरोटको धुवाँमा के हुन्छ? | Nicotine ~ निकोटिन, Tar ~ अलकत्रा, Carbon monoxide ~ कार्बन मोनोअक्साइड | It poisons the body. ~ यसले शरीरलाई विषाक्त बनाउँछ।
Which one helps you to stay drug free? ~ लागुपदार्थबाट टाढा रहन केले सघाउँछ? | Sport ~ खेलकुद, Good friends ~ असल साथी, Talking to parents ~ अभिभावकसँग कुरा | It fills life with better things. ~ यसले जीवनलाई राम्रो कुराले भर्छ।`,f:`
Which substance makes tobacco addictive? ~ सुर्तीको लत लगाउने पदार्थ कुन हो? |cigarette| Nicotine ~ निकोटिन | Water ~ पानी | Oxygen ~ अक्सिजन
Breathing other people’s smoke is... ~ अरूको धुवाँ सास लिनु के हो? |cigarette| Passive smoking, also harmful ~ निष्क्रिय धूमपान, हानिकारक | Safe ~ सुरक्षित | Exercise ~ व्यायाम
Alcohol slows down your... ~ मदिराले के सुस्त बनाउँछ? |beer-mug| Brain and reactions ~ मस्तिष्क र प्रतिक्रिया | Hair ~ कपाल | Nails ~ नङ
Why must no one drink and drive? ~ मापसे गरी सवारी किन चलाउनु हुँदैन? |automobile| Reactions are too slow ~ प्रतिक्रिया ढिलो हुन्छ | Petrol runs out ~ तेल सकिन्छ | Music stops ~ सङ्गीत रोकिन्छ
Are e-cigarettes safe for teenagers? ~ के ई-चुरोट किशोरकिशोरीलाई सुरक्षित छ? || No ~ छैन | Yes ~ छ | Only sweet ones ~ गुलियो मात्र
Which day is World No Tobacco Day? ~ विश्व धूमपानरहित दिवस कहिले हो? |calendar| 31 May ~ मे 31 | 1 January ~ जनवरी 1 | 14 February ~ फेब्रुअरी 14
A person shakes and feels ill when they stop a drug. This is... ~ लागुपदार्थ छोड्दा काम्नु र बिरामी हुनु के हो? || Withdrawal ~ छोड्दाको लक्षण (विथड्रअल) | Fitness ~ तन्दुरुस्ती | A cold ~ रुघा
A smart way to say no is... ~ नाइँ भन्ने राम्रो तरिका कुन हो? || “No thanks, I have a match.” ~ “अहँ, मेरो खेल छ।” | “Maybe later.” ~ “पछि हेरौँला।” | “If you pay.” ~ “पैसा दिए।”`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Pollution and health ~ वातावरणीय स्वास्थ्य','Clean air, water and soil keep people well. ~ सफा हावा, पानी र माटोले स्वस्थ राख्छ।','factory',{m:[pairs([['Air pollution','वायु प्रदूषण',['Cough and asthma','खोकी र दम']],['Water pollution','जल प्रदूषण',['Diarrhoea and typhoid','झाडापखाला र टाइफाइड']],['Noise pollution','ध्वनि प्रदूषण',['Poor hearing and stress','कम सुन्नु र तनाव']],['Soil pollution','माटो प्रदूषण',['Poison in crops','बालीमा विष']]],e=>`What can ${e.toLowerCase()} cause?`,k=>`${k}ले के गराउँछ?`,'factory')],f:`
Which one makes indoor air dirty in many village homes? ~ गाउँका घरभित्रको हावा केले बिगार्छ? |fire| Smoke from firewood ~ दाउराको धुवाँ | Open windows ~ खुला झ्याल | Plants ~ बिरुवा
How can kitchen smoke be cut? ~ भान्साको धुवाँ कसरी घटाउने? |cooking| Improved stove and a chimney ~ सुधारिएको चुलो र चिम्नी | Shut all windows ~ झ्याल बन्द | Burn plastic ~ प्लास्टिक बाल्ने
What does a high air quality index mean? ~ वायु गुणस्तर सूचकाङ्क धेरै हुनुको अर्थ के हो? || Dirty air ~ फोहोर हावा | Very clean air ~ सफा हावा | Cold air ~ चिसो हावा
On a very smoky day you should... ~ धेरै प्रदूषित दिनमा के गर्ने? |face-with-medical-mask| Wear a good mask, stay in ~ राम्रो मास्क लगाई भित्र बस्ने | Run outside ~ बाहिर दौडिने | Burn rubbish ~ फोहोर बाल्ने
Burning plastic is bad because... ~ प्लास्टिक बाल्नु किन नराम्रो हो? |fire| It gives poisonous smoke ~ विषालु धुवाँ आउँछ | It is slow ~ ढिलो हुन्छ | It smells sweet ~ मिठो गन्ध आउँछ
Sound above about which level can harm ears over time? ~ लामो समय कति माथिको ध्वनिले कान बिगार्छ? |headphone| 85 decibels ~ 85 डेसिबल | 10 decibels ~ 10 डेसिबल | 30 decibels ~ 30 डेसिबल
How loud should earphones be? ~ इयरफोन कति चर्को राख्ने? |headphone| Under 60% ~ 60% भन्दा कम | Full ~ पूरा | It never matters ~ फरक पर्दैन
Too much pesticide on vegetables... ~ तरकारीमा धेरै विषादीले के गर्छ? |tomato| Can poison people ~ मान्छेलाई विष लाग्छ | Adds vitamins ~ भिटामिन थप्छ | Makes rain ~ पानी पार्छ
Before eating market vegetables... ~ बजारको तरकारी खानुअघि के गर्ने? |tomato| Soak and wash them well ~ भिजाई राम्ररी धुने | Eat at once ~ तुरुन्त खाने | Dry them ~ सुकाउने`}),
wk('Water, waste and toilets ~ पानी, फोहोर र शौचालय','Sort waste at home: rots or does not rot. ~ घरमै छुट्याऊ: कुहिने र नकुहिने।','wastebasket',{s:`
Which waste rots? ~ कुहिने फोहोर कुन हो? | Banana peel ~ केराको बोक्रा, Leftover rice ~ उब्रेको भात, Dry leaves ~ सुकेका पात | Turn it into compost. ~ यसबाट कम्पोस्ट बनाऊ।
Which waste does not rot? ~ नकुहिने फोहोर कुन हो? | Plastic bottle ~ प्लास्टिक बोतल, Glass ~ काँच, Tin can ~ टिनको डिब्बा | Reuse or recycle it. ~ पुनः प्रयोग वा पुनर्चक्रण गर।
Which waste is dangerous? ~ जोखिमपूर्ण फोहोर कुन हो? | Used needles ~ प्रयोग भएको सुई, Old batteries ~ पुराना ब्याट्री, Broken bulbs ~ फुटेका चिम | Give it to a special collector. ~ छुट्टै सङ्कलन गर।`,f:`
Which way makes water safe? ~ पानी सुरक्षित बनाउने तरिका कुन हो? |droplet| Boiling ~ उमाल्ने | Stirring ~ चलाउने | Colouring ~ रङ हाल्ने
How does SODIS clean water? ~ सोडिस विधिले पानी कसरी सफा गर्छ? |sun| Clear bottles in the sun ~ पारदर्शी बोतल घाममा राखेर | Ice ~ बरफले | Salt ~ नुनले
For how long do you leave SODIS bottles in full sun? ~ चर्को घाममा सोडिस बोतल कति समय राख्ने? |sun| About 6 hours ~ करिब 6 घण्टा | 5 minutes ~ 5 मिनेट | A month ~ एक महिना
How far should a toilet pit be from a well? ~ शौचालयको खाडल इनारबाट कति टाढा हुनुपर्छ? || At least 15 metres ~ कम्तीमा 15 मिटर | 1 metre ~ 1 मिटर | Right beside it ~ सँगै
An “open defecation free” village means... ~ “खुला दिसामुक्त” गाउँ भनेको के हो? |toilet| Everyone uses a toilet ~ सबैले शौचालय प्रयोग गर्छन् | No houses ~ घर छैन | No water ~ पानी छैन
How long does compost take, about? ~ कम्पोस्ट बन्न करिब कति समय लाग्छ? |potted-plant| 2 to 4 months ~ 2 देखि 4 महिना | 2 hours ~ 2 घण्टा | 20 years ~ 20 वर्ष
Which one shows “refuse” of the 5 Rs? ~ 5R मध्ये “अस्वीकार” कुन हो? |shopping-bags| Saying no to a plastic bag ~ प्लास्टिक झोला नलिने | Taking two bags ~ दुई झोला लिने | Burning bags ~ झोला बाल्ने`}),
wk('First aid that saves lives ~ प्राथमिक उपचार','Danger, response, call, airway, breathing. ~ खतरा, प्रतिक्रिया, फोन, श्वासमार्ग, श्वास।','adhesive-bandage',{m:[pairs([['Burn','पोलेको',['Cool running water for 20 minutes','चिसो बग्ने पानी 20 मिनेट']],['Nosebleed','नाथ्री फुटेको',['Lean forward and pinch the nose','अगाडि झुकी नाक थिच्ने']],['Broken arm','हात भाँचिएको',['Keep it still with a splint','काम्रो बाँधी नहल्लाउने']],['Fainting','बेहोस हुनु',['Lie flat and raise the legs','सुताएर खुट्टा उठाउने']],['Heavy bleeding','धेरै रगत बग्नु',['Press hard with clean cloth','सफा कपडाले थिच्ने']],['Bee sting','मौरीले चिल्नु',['Scrape out the sting, then cold','खिल निकाली चिसो लगाउने']]],e=>`First aid for ${e.toLowerCase()}?`,k=>`${k}मा प्राथमिक उपचार के हो?`,'adhesive-bandage')],f:`
What do you check first at an accident? ~ दुर्घटनास्थलमा पहिले के हेर्ने? |warning| That it is safe for you ~ आफू सुरक्षित छु कि छैन | The person’s bag ~ झोला | The time ~ समय
Which number calls an ambulance in Nepal? ~ नेपालमा एम्बुलेन्सको नम्बर कुन हो? |ambulance| 102 | 101 | 1098
In CPR, how many pushes come before 2 breaths? ~ सीपीआरमा 2 सास अघि कति पटक थिच्ने? |red-heart| 30 | 3 | 100
In CPR, how fast do you push? ~ सीपीआरमा कति छिटो थिच्ने? |red-heart| 100 to 120 a minute ~ मिनेटमा 100 देखि 120 | 10 a minute ~ मिनेटमा 10 | 300 a minute ~ मिनेटमा 300
A person chokes and cannot speak. You give... ~ घाँटीमा अड्किई बोल्न नसक्नेलाई के गर्ने? || Back blows, then belly thrusts ~ ढाडमा हान्ने, अनि पेट थिच्ने | A glass of water ~ पानी | A sweet ~ मिठाई
A snake bites. What must you not do? ~ सर्पले टोक्दा के गर्नु हुँदैन? |snake| Cut or suck the bite ~ काट्ने वा चुस्ने | Keep still ~ नचल्ने | Go to hospital ~ अस्पताल जाने
Someone is unconscious but breathing. You put them... ~ बेहोस तर सास फेरिरहेकालाई कसरी राख्ने? || On their side ~ कोल्टे पारेर | Sitting up ~ बसाएर | Head down ~ टाउको तल पारेर
RICE for a sprain means rest, ice, compression and... ~ मर्किँदा RICE: आराम, बरफ, पट्टी र... |ice| Elevation ~ उचालेर राख्ने | Exercise ~ व्यायाम | Eating ~ खाने`}),
wk('Family and community health ~ परिवार र सामुदायिक स्वास्थ्य','A small, caring, planned family is easier to keep well. ~ योजनाबद्ध र माया भएको परिवार स्वस्थ रहन्छ।','house-with-garden',{f:`
Who visits homes to help mothers and babies in villages? ~ गाउँमा आमा र शिशुलाई घरघर पुगी सघाउने को हुन्? |health-worker| Female community health volunteers ~ महिला सामुदायिक स्वास्थ्य स्वयंसेविका | Bankers ~ बैंकर | Pilots ~ पाइलट
Which place gives basic health care in a village? ~ गाउँमा आधारभूत स्वास्थ्य सेवा कहाँ पाइन्छ? |hospital| Health post ~ स्वास्थ्यचौकी | Police post ~ प्रहरी चौकी | Bank ~ बैंक
For how many months should a baby have only breast milk? ~ शिशुलाई कति महिनासम्म आमाको दूध मात्र दिने? |breast-feeding| 6 | 1 | 24
What is in jeevan jal (ORS)? ~ जीवनजलमा के हुन्छ? || Salts and sugar ~ लवण र चिनी | Oil and flour ~ तेल र पिठो | Milk and tea ~ दूध र चिया
Jeevan jal is given for... ~ जीवनजल केमा दिइन्छ? |droplet| Diarrhoea ~ झाडापखाला | Broken bones ~ हाड भाँचिँदा | Poor sight ~ कम देख्दा
How much clean water goes with one packet of jeevan jal? ~ एक प्याकेट जीवनजलमा कति पानी हाल्ने? |droplet| 1 litre ~ 1 लिटर | 1 spoon ~ 1 चम्चा | 10 litres ~ 10 लिटर
A gap of how long between births is healthier? ~ दुई सन्तानबिच कति अन्तर राम्रो हुन्छ? |baby| 3 years or more ~ 3 वर्ष वा बढी | 3 months ~ 3 महिना | No gap ~ अन्तर नराखी
Who should share housework? ~ घरको काम कसले गर्ने? |broom| Everyone in the family ~ परिवारका सबैले | Only mothers ~ आमाले मात्र | Only girls ~ छोरीले मात्र
Which one makes a happy family? ~ परिवारलाई खुसी केले राख्छ? |heart-with-ribbon| Listening and respect ~ सुन्नु र आदर गर्नु | Shouting ~ कराउनु | Secrets about safety ~ जोखिम लुकाउनु
A baby’s vaccines are... ~ शिशुको नियमित खोप कस्तो हुन्छ? |syringe| Free in Nepal ~ नेपालमा निःशुल्क | Only for the rich ~ धनीलाई मात्र | Given at age 20 ~ 20 वर्षमा दिइने
An old neighbour lives alone. You can... ~ छिमेकी वृद्ध एक्लै बस्नुहुन्छ। के गर्न सकिन्छ? |older-person| Visit and help with small jobs ~ भेटेर साना काम सघाउने | Make noise outside ~ बाहिर हल्ला गर्ने | Avoid them ~ टाढा बस्ने
Your friend has felt sad for weeks. You... ~ साथी हप्तौँदेखि उदास छ। के गर्ने? || Listen, and help them tell an adult ~ सुन्ने र ठुलालाई भन्न सघाउने | Say “cheer up” and go ~ “खुसी होऊ” भनी हिँड्ने | Post about it ~ अनलाइन लेख्ने`}),
wk('Fitness and exercise ~ तन्दुरुस्ती र व्यायाम','Warm up, work, cool down. Most teens need 60 minutes a day. ~ तताऊ, व्यायाम गर, सेलाऊ। दिनको 60 मिनेट।','person-running',{s:`
Which exercise builds endurance? ~ सहनशीलता बढाउने व्यायाम कुन हो? | Long run ~ लामो दौड, Cycling ~ साइकल चलाउने, Swimming ~ पौडी | The heart works for a long time. ~ मुटुले धेरै बेर काम गर्छ।
Which exercise builds strength? ~ शक्ति बढाउने व्यायाम कुन हो? | Push-up ~ पुसअप, Squat ~ उठबस, Pull-up ~ पुलअप | Muscles push against weight. ~ मांसपेशीले तौल धकेल्छ।
Which exercise builds flexibility? ~ लचकता बढाउने व्यायाम कुन हो? | Toe touch ~ खुट्टाको औँला छुने, Side bend ~ छेउ ढल्कने, Splits ~ खुट्टा फट्याउने | It stretches the muscles. ~ यसले मांसपेशी तन्काउँछ।`,m:[
 ()=>{const a=R(12,20);return n([`Highest safe heart rate is about 220 − age. What is it at age ${a}?`,`उच्चतम धड्कन करिब 220 − उमेर हो। ${a} वर्षमा कति?`],220-a,[5,10],[`220 − ${a} = ${220-a}`],'red-heart')},
 ()=>{const b=R(10,25);return n([`You count ${b} beats in 15 seconds. How many a minute?`,`15 सेकेन्डमा ${b} धड्कन गन्यौ। मिनेटमा कति?`],b*4,[4,8],[`${b} × 4 = ${b*4}`],'stopwatch')}],f:`
Why warm up first? ~ व्यायामअघि शरीर किन तताउने? || To avoid injury ~ चोटबाट जोगिन | To get sleepy ~ निद्रा लगाउन | To skip exercise ~ व्यायाम टार्न
What do you do after hard exercise? ~ कडा व्यायामपछि के गर्ने? || Walk slowly and stretch ~ बिस्तारै हिँड्ने र तन्काउने | Drop down at once ~ तुरुन्त पल्टने | Drink iced cola ~ चिसो कोला पिउने
To get fitter over time, you should... ~ बिस्तारै तन्दुरुस्त हुन के गर्ने? |chart-increasing| Add a little each week ~ हप्तैपिच्छे अलिअलि बढाउने | Do all in one day ~ एकै दिन सबै गर्ने | Never change ~ कहिल्यै नफेर्ने
A shuttle run mainly tests... ~ सटल रनले मुख्यतः के जाँच्छ? |running-shoe| Speed and agility ~ गति र फुर्ती | Eyesight ~ दृष्टि | Singing ~ गायन`}),
wk('Drill and marching ~ कवाज','Attention, stand at ease, march, salute, halt. ~ सावधान, विश्राम, अघि बढ, सलामी, थम।','flag-nepal',{m:[
 ()=>{const [r,k]=[R(3,12),R(3,10)];return n([`${r*k} pupils stand in ${r} equal rows. How many in each row?`,`${r*k} विद्यार्थी ${r} बराबर लहरमा छन्। हरेक लहरमा कति?`],k,[1,2],[`${r*k} ÷ ${r} = ${k}`],'busts-in-silhouette')},
 ()=>{const D=[['North','उत्तर'],['East','पूर्व'],['South','दक्षिण'],['West','पश्चिम']],i=R(0,3),T2=pick([['right turn','दायाँ फर्क',1],['left turn','बायाँ फर्क',3],['about turn','पछाडि फर्क',2]]),a=D[(i+T2[2])%4];return q([`You face ${D[i][0].toLowerCase()}. The order is “${T2[0]}”. Where do you face now?`,`${D[i][1]} फर्केका छौ। आदेश “${T2[1]}” आयो। अब कता फर्कन्छौ?`],a,shuf(D.filter(x=>x!==a)).slice(0,2),[['Right is one quarter turn clockwise.','दायाँ भनेको घडीको दिशामा चौथाइ फन्को हो।']],'compass')}],f:`
At “attention” your heels are... ~ “सावधान” मा कुर्कुच्चा कसरी राख्ने? || Together ~ जोडेर | Wide apart ~ धेरै फराकिलो | Crossed ~ क्रस पारेर
At “stand at ease” your hands are... ~ “विश्राम” मा हात कहाँ हुन्छन्? || Behind the back ~ पछाडि | On the head ~ टाउकोमा | In pockets ~ खल्तीमा
Which foot starts a march? ~ मार्च कुन खुट्टाबाट सुरु हुन्छ? |foot| Left ~ बायाँ | Right ~ दायाँ | Both ~ दुवै
“Mark time” means... ~ “कदम ताल” भनेको के हो? |footprints| March on the spot ~ एकै ठाउँमा कदम चाल्ने | Look at a watch ~ घडी हेर्ने | Run ~ दौडने
A command has a warning part and an... ~ आदेशमा सचेतक भाग र अर्को के हुन्छ? |megaphone| Action part ~ कार्यकारी भाग | Eating part ~ खाने भाग | End song ~ अन्तिम गीत
People standing side by side make a... ~ छेउछेउमा उभिनेको पङ्क्ति के हो? || Rank ~ र्‍याङ्क (तेर्सो लहर) | File ~ फाइल (ठाडो लहर) | Circle ~ गोलो
People standing one behind another make a... ~ एकपछि अर्को उभिने पङ्क्ति के हो? || File ~ फाइल (ठाडो लहर) | Rank ~ र्‍याङ्क (तेर्सो लहर) | Circle ~ गोलो
When the national anthem plays you... ~ राष्ट्रिय गान बज्दा के गर्ने? |flag-nepal| Stand still at attention ~ सावधानमा उभिने | Keep talking ~ बोलिरहने | Sit down ~ बस्ने
Drill mostly teaches... ~ कवाजले मुख्यतः के सिकाउँछ? || Discipline and teamwork ~ अनुशासन र एकता | Cooking ~ पकाउन | Painting ~ चित्र`}),
wk('PT, gymnastics and exercise with music ~ पीटी, जिम्नास्टिक र लय','Count of eight. Land with bent knees. ~ आठ गन्तीमा। घुँडा खुम्च्याई ओर्ल।','person-cartwheeling',{m:[
 ()=>{const [s,r]=[R(3,12),R(2,6)];return n([`An exercise has ${s} sets of 8 counts, done ${r} times. How many counts?`,`8 गन्तीका ${s} सेट ${r} पटक गरियो। जम्मा गन्ती कति?`],s*8*r,[8,16],[`${s} × 8 × ${r} = ${s*8*r}`],'musical-notes')}],s:`
Which one is a floor exercise? ~ भुइँमा गरिने जिम्नास्टिक कुन हो? | Forward roll ~ अगाडि गुल्टिने, Cartwheel ~ कार्टव्हिल, Headstand ~ शीर्षासनजस्तो उभिने | You need only a mat. ~ म्याट मात्र चाहिन्छ।
Which one is gymnastic equipment? ~ जिम्नास्टिकको सामान कुन हो? | Vaulting box ~ भल्टिङ बक्स, Balance beam ~ ब्यालेन्स बिम, Parallel bars ~ समानान्तर बार | You jump over it or hold it. ~ यसमा उफ्रिने वा समातिने हुन्छ।`,f:`
How do you land from a jump? ~ उफ्रेर कसरी ओर्लिने? || On toes, knees bent ~ औँलामा, घुँडा खुम्च्याएर | On stiff legs ~ खुट्टा ठाडो पारेर | On your back ~ ढाडमा
In a forward roll, tuck your... ~ अगाडि गुल्टिँदा के भित्र लाने? || Chin to your chest ~ चिउँडो छातीमा | Arms behind ~ हात पछाडि | Tongue out ~ जिब्रो बाहिर
Who helps you stay safe in a new skill? ~ नयाँ सीप गर्दा जोगाउने को हो? || A spotter ~ सहायक (स्पोटर) | A singer ~ गायक | A painter ~ चित्रकार
Exercise done to music is good for... ~ सङ्गीतसँग व्यायाम गर्दा के राम्रो हुन्छ? |musical-notes| Rhythm and heart ~ लय र मुटु | Spelling ~ हिज्जे | Eyesight ~ दृष्टि
Lezim is an exercise tool that... ~ लेजिम कस्तो सामान हो? || Jingles as you move ~ चलाउँदा छमछम बज्ने | Lifts cars ~ गाडी उठाउने | Heats water ~ पानी तताउने
A human pyramid must have the strongest people... ~ मानव पिरामिडमा बलिया मान्छे कहाँ हुन्छन्? || At the bottom ~ तल | At the top ~ माथि | Outside ~ बाहिर
In a jumping jack, when your feet go apart your arms go... ~ जम्पिङ ज्याकमा खुट्टा फैलँदा हात कता जान्छ? || Up ~ माथि | Behind ~ पछाडि | To the knees ~ घुँडामा
Stop a stunt at once if you feel... ~ कस्तो भए तुरुन्त रोक्ने? |warning| Pain or dizziness ~ दुखाइ वा रिङ्गटा | Happy ~ खुसी | Warm ~ न्यानो`}),
wk('Yoga and pranayama ~ योग र प्राणायाम','Empty stomach, slow breath, no pain. ~ खाली पेट, बिस्तारै सास, दुखाइ नहुने गरी।','person-in-lotus-position',{m:[pairs([['Tadasana','ताडासन',['Palm tree','ताडको रूख']],['Bhujangasana','भुजङ्गासन',['Cobra','सर्प']],['Vrikshasana','वृक्षासन',['Tree','रूख']],['Dhanurasana','धनुरासन',['Bow','धनु']],['Matsyasana','मत्स्यासन',['Fish','माछा']],['Gomukhasana','गोमुखासन',['Cow face','गाईको मुख']],['Halasana','हलासन',['Plough','हलो']]],e=>`${e} is named after what?`,k=>`${k}को नाम केबाट आएको हो?`,'person-in-lotus-position')],f:`
How many steps has one round of Surya Namaskar? ~ सूर्य नमस्कारको एक चक्रमा कति चरण हुन्छन्? |sunrise| 12 | 5 | 20
Which pose do you do at the end to rest? ~ अन्त्यमा आराम गर्ने आसन कुन हो? || Shavasana ~ शवासन | Halasana ~ हलासन | Dhanurasana ~ धनुरासन
Anulom Vilom is breathing through... ~ अनुलोम विलोममा सास कसरी फेरिन्छ? |nose| One nostril, then the other ~ पालैपालो एउटा नासिकाबाट | The mouth only ~ मुखबाट मात्र | The ears ~ कानबाट
In Bhramari you make a sound like a... ~ भ्रामरीमा कस्तो आवाज निकालिन्छ? |honeybee| Bee ~ मौरी | Lion ~ सिंह | Train ~ रेल
When is the best time for yoga? ~ योगको उत्तम समय कहिले हो? |sunrise| Morning, empty stomach ~ बिहान, खाली पेट | Right after lunch ~ खानालगत्तै | During a meal ~ खाँदाखाँदै
International Yoga Day is on... ~ अन्तर्राष्ट्रिय योग दिवस कहिले हो? |calendar| 21 June ~ जुन 21 | 21 March ~ मार्च 21 | 25 December ~ डिसेम्बर 25
Who wrote the Yoga Sutras? ~ योगसूत्र कसले लेखे? |scroll| Patanjali ~ पतञ्जलि | Valmiki ~ वाल्मीकि | Kalidas ~ कालिदास
How many limbs has Patanjali’s yoga? ~ पतञ्जलिको योगका कति अङ्ग छन्? || 8 | 3 | 12
Meditation mainly trains... ~ ध्यानले मुख्यतः केलाई तालिम दिन्छ? |brain| Attention and calm ~ ध्यान र शान्ति | Arm strength ~ हातको बल | Running speed ~ दौडने गति
Someone with a back injury should... ~ ढाडमा चोट लागेकाले के गर्ने? || Ask a doctor before yoga ~ योगअघि डाक्टरसँग सोध्ने | Bend harder ~ झन् बढी झुक्ने | Hurry ~ हतार गर्ने`}),
wk('Volleyball ~ भलिबल','Six players, three touches, 25 points. ~ छ खेलाडी, तीन छुवाइ, 25 अङ्क।','volleyball',{m:[pairs([['Serve','सर्भिस',['Starts the rally','खेल सुरु गर्ने']],['Dig','डिग',['Low pass with the forearms','नाडीले होचो बल उठाउने']],['Set','सेट',['Lifts the ball for the attacker','आक्रामकलाई बल उचाल्ने']],['Spike','स्म्यास',['Hard hit down over the net','जालीमाथिबाट कडा प्रहार']],['Block','ब्लक',['Stops a hit at the net','जालीमै बल रोक्ने']]],e=>`What does the ${e.toLowerCase()} do?`,k=>`${k} भनेको के हो?`,'volleyball')],f:`
How many players of one team are on court? ~ एउटा टोलीका कति खेलाडी मैदानमा हुन्छन्? |volleyball| 6 | 11 | 5
How many touches may a team have? ~ एउटा टोलीले बढीमा कति पटक छुन पाउँछ? |volleyball| 3 | 5 | 1
How many points win a set? ~ एक सेट कति अङ्कमा जितिन्छ? || 25 | 15 | 11
How many points is the deciding fifth set? ~ पाँचौँ निर्णायक सेट कति अङ्कको हुन्छ? || 15 | 25 | 30
You must win a set by at least... ~ सेट जित्न कम्तीमा कति अङ्कको फरक चाहिन्छ? || 2 points ~ 2 अङ्क | 1 point ~ 1 अङ्क | 5 points ~ 5 अङ्क
Which player wears a different shirt and only defends? ~ फरक जर्सी लगाई रक्षा मात्र गर्ने को हो? |t-shirt| Libero ~ लिबेरो | Captain ~ कप्तान | Setter ~ सेटर
In which direction do players rotate? ~ खेलाडी कुन दिशामा घुम्छन्? || Clockwise ~ घडीको दिशामा | Anticlockwise ~ घडीको उल्टो | They do not ~ घुम्दैनन्
How big is a volleyball court? ~ भलिबलको कोर्ट कत्रो हुन्छ? |straight-ruler| 18 m × 9 m ~ 18 × 9 मिटर | 28 m × 15 m ~ 28 × 15 मिटर | 10 m × 10 m ~ 10 × 10 मिटर
How high is the men’s net? ~ पुरुषको जाली कति अग्लो हुन्छ? || 2.43 m ~ 2.43 मिटर | 3.05 m ~ 3.05 मिटर | 1.55 m ~ 1.55 मिटर
How high is the women’s net? ~ महिलाको जाली कति अग्लो हुन्छ? || 2.24 m ~ 2.24 मिटर | 3.05 m ~ 3.05 मिटर | 1.07 m ~ 1.07 मिटर
Volleyball is Nepal’s... ~ भलिबल नेपालको के हो? |flag-nepal| National game ~ राष्ट्रिय खेल | National bird ~ राष्ट्रिय चरा | Newest game ~ नयाँ खेल`}),
wk('Football ~ फुटबल','Pass, move, support. Eleven players, 90 minutes. ~ पास, चाल, साथ। 11 खेलाडी, 90 मिनेट।','soccer-ball',{m:[pairs([['Yellow card','पहेँलो कार्ड',['A warning','चेतावनी']],['Red card','रातो कार्ड',['Sent off','मैदानबाट बाहिर']],['Penalty kick','पेनाल्टी किक',['Foul in the box','पेनाल्टी क्षेत्रभित्रको फाउल']],['Throw-in','थ्रो इन',['Ball crossed the side line','बल छेउको रेखा काटेको']],['Corner kick','कर्नर किक',['Defender put it over the goal line','रक्षकले गोल रेखा कटाएको']]],e=>`${e}: what does it follow or mean?`,k=>`${k} किन वा के हो?`,'soccer-ball')],f:`
How long is a full match? ~ पूरा खेल कति समयको हुन्छ? |stopwatch| 90 minutes ~ 90 मिनेट | 60 minutes ~ 60 मिनेट | 30 minutes ~ 30 मिनेट
How far is the penalty spot from goal? ~ पेनाल्टी बिन्दु गोलदेखि कति टाढा हुन्छ? |goal-net| 11 m ~ 11 मिटर | 5 m ~ 5 मिटर | 20 m ~ 20 मिटर
Who may use hands in the box? ~ पेनाल्टी क्षेत्रमा हात चलाउन को पाउँछ? |gloves| Goalkeeper ~ गोलरक्षक | Striker ~ फरवार्ड | Referee ~ रेफ्री
Offside is about where the attacker is when... ~ अफसाइड कुन बेलाको स्थिति हेरिन्छ? |triangular-flag| The ball is played to them ~ बल पास गर्दा | They shoot ~ प्रहार गर्दा | They fall ~ लड्दा
For a short, sure pass use the... ~ छोटो र पक्का पासका लागि के प्रयोग गर्ने? |foot| Inside of the foot ~ खुट्टाको भित्री भाग | Toe ~ औँलाको टुप्पो | Knee ~ घुँडा
You lose the ball. The first thing is to... ~ बल गुमाएपछि पहिले के गर्ने? || Press or drop back quickly ~ तुरुन्त दबाब वा फर्की रक्षा | Stand and watch ~ हेरेर बस्ने | Blame a friend ~ साथीलाई दोष दिने
A 4-4-2 formation has how many defenders? ~ 4-4-2 मा कति रक्षक हुन्छन्? || 4 | 2 | 8
Which stadium in Kathmandu hosts big matches? ~ काठमाडौँको ठुलो फुटबल रङ्गशाला कुन हो? |stadium| Dasharath Stadium ~ दशरथ रङ्गशाला | Lord’s ~ लर्ड्स | Eden Gardens ~ इडेन गार्डेन्स
Who runs world football? ~ विश्व फुटबल चलाउने संस्था कुन हो? || FIFA | ICC | SAARC`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Basketball and cricket ~ बास्केटबल र क्रिकेट','Basketball: 1, 2 or 3 points. Cricket: 4 or 6 at the rope. ~ बास्केटबल: 1, 2 वा 3। क्रिकेट: 4 वा 6।','basketball',{m:[
 ()=>{const [a,b,d]=[R(2,9),R(1,6),R(1,8)];return n([`A team scores ${a} two-pointers, ${b} three-pointers, ${d} free throws. How many points?`,`टोलीले ${a} पटक दुई, ${b} पटक तीन र ${d} फ्री थ्रो गर्‍यो। अङ्क कति?`],2*a+3*b+d,[1,2],[`${a} × 2 + ${b} × 3 + ${d} = ${2*a+3*b+d}`],'basketball')},
 ()=>{const [o,r]=[pick([5,10,20]),R(4,9)];return n([`A team makes ${o*r} runs in ${o} overs. What is the run rate?`,`टोलीले ${o} ओभरमा ${o*r} रन बनायो। रन औसत कति?`],r,[1,2],[`${o*r} ÷ ${o} = ${r}`],'cricket-game')},
 ()=>{const [f,s]=[R(2,12),R(1,6)];return n([`A batter hits ${f} fours and ${s} sixes. How many runs is that?`,`ब्याटरले ${f} चौका र ${s} छक्का हान्यो। कति रन?`],4*f+6*s,[4,6],[`${f} × 4 + ${s} × 6 = ${4*f+6*s}`],'cricket-game')}],f:`
How many balls are in one over? ~ एक ओभरमा कति बल हुन्छन्? |cricket-game| 6 | 10 | 4
How long is a cricket pitch? ~ क्रिकेट पिच कति लामो हुन्छ? || 22 yards ~ 22 गज | 11 yards ~ 11 गज | 100 yards ~ 100 गज
How high is the basketball ring? ~ बास्केटबलको रिङ कति अग्लो हुन्छ? |basketball| 3.05 m ~ 3.05 मिटर | 2.43 m ~ 2.43 मिटर | 5 m ~ 5 मिटर
Taking steps without bouncing the ball is... ~ बल नउफारी पाइला चाल्नु के हो? |basketball| Travelling ~ ट्राभलिङ | Dribbling ~ ड्रिब्लिङ | Blocking ~ ब्लकिङ
How many basketball players of one team are on court? ~ बास्केटबलमा एक टोलीका कति खेलाडी हुन्छन्? || 5 | 6 | 11
LBW is a way of being... ~ एलबीडब्लु के हो? |cricket-game| Out ~ आउट हुने तरिका | Paid ~ पैसा पाउने | Healed ~ निको हुने
Bouncing the ball as you move is... ~ बल उफार्दै हिँड्नु के हो? |basketball| Dribbling ~ ड्रिब्लिङ | Travelling ~ ट्राभलिङ | Shooting ~ सुटिङ`}),
wk('Kabaddi, kho-kho and badminton ~ कबड्डी, खोखो र ब्याडमिन्टन','Know the numbers, play fair, shake hands. ~ नियम जान, इमानदारीले खेल, हात मिलाऊ।','badminton',{m:[pairs([['Kabaddi','कबड्डी',['7 players','7 खेलाडी']],['Kho-kho','खोखो',['9 players','9 खेलाडी']],['Badminton singles','ब्याडमिन्टन एकल',['1 player','1 खेलाडी']],['Football','फुटबल',['11 players','11 खेलाडी']]],e=>`${e}: how many players has one side?`,k=>`${k}मा एक पक्षमा कति खेलाडी हुन्छन्?`),pairs([['Raider','रेडर',['Kabaddi','कबड्डी']],['Chaser','चेजर',['Kho-kho','खोखो']],['Shuttlecock','सटलकक',['Badminton','ब्याडमिन्टन']],['Wicketkeeper','विकेटकिपर',['Cricket','क्रिकेट']]],e=>`${e}: which game?`,k=>`${k} कुन खेलसँग सम्बन्धित छ?`)],f:`
How long is one raid in kabaddi? ~ कबड्डीमा एक रेड कति समयको हुन्छ? |stopwatch| 30 seconds ~ 30 सेकेन्ड | 5 minutes ~ 5 मिनेट | 3 seconds ~ 3 सेकेन्ड
What does a raider keep saying? ~ रेडरले के भनिरहनुपर्छ? || Kabaddi, kabaddi ~ कबड्डी, कबड्डी | Kho, kho ~ खो, खो | Out, out ~ आउट, आउट
How many points win a badminton game? ~ ब्याडमिन्टनको एक गेम कति अङ्कको हुन्छ? |badminton| 21 | 11 | 25
How do sitting players face in kho-kho? ~ खोखोमा बसेका खेलाडी कसरी फर्कन्छन्? || Turn by turn opposite ways ~ पालैपालो विपरीत दिशामा | All one way ~ सबै एकै दिशामा | Lying down ~ सुतेर
A super tackle in kabaddi is made with how many defenders or fewer? ~ कबड्डीमा सुपर ट्याकल कति वा कम रक्षकले गर्छन्? || 3 | 7 | 5
What helps you win a rally in badminton? ~ ब्याडमिन्टनमा र्‍याली जित्न के गर्ने? |badminton| Send it to empty space ~ खाली ठाउँमा पठाउने | Hit to the opponent ~ विपक्षीतिरै हान्ने | Close your eyes ~ आँखा चिम्लने
The referee is wrong, you think. You... ~ रेफ्री गलत जस्तो लाग्यो। के गर्ने? || Let the captain ask politely ~ कप्तानले नम्र भई सोध्ने | Shout ~ कराउने | Walk off ~ छोडेर जाने`}),
wk('Track events ~ दौड','400 m is one lap. Pass the baton inside the zone. ~ 400 मिटर एक फन्को। ब्याटन क्षेत्रभित्रै साट।','running-shoe',{m:[
 ()=>{const k=pick([2,3,4,5]);return n([`A track lap is 400 m. How many metres are ${k} laps?`,`ट्र्याकको एक फन्को 400 मिटर छ। ${k} फन्को कति मिटर?`],400*k,[400,200],[`400 × ${k} = ${400*k}`],'running-shoe',x=>[`${x} m`,`${x} मिटर`])},
 ()=>{const [t,v]=[pick([10,20,25,50]),pick([4,5,6,8])];return n([`A runner does ${t*v} m in ${t} s. How fast is that?`,`धावकले ${t} सेकेन्डमा ${t*v} मिटर दौडियो। चाल कति?`],v,[1,2],[`${t*v} ÷ ${t} = ${v}`],'stopwatch',x=>[`${x} m/s`,`${x} मि./से.`])}],s:`
Which one is a sprint? ~ छोटो दुरीको दौड कुन हो? | 100 m ~ 100 मिटर, 200 m ~ 200 मिटर, 400 m ~ 400 मिटर | Run it at full speed. ~ पूरा गतिमा दौड।
Which one is a middle-distance race? ~ मध्यम दुरीको दौड कुन हो? | 800 m ~ 800 मिटर, 1500 m ~ 1500 मिटर | Save some speed for the end. ~ अन्त्यका लागि गति जोगाऊ।
Which one is a long-distance race? ~ लामो दुरीको दौड कुन हो? | 5000 m ~ 5000 मिटर, 10000 m ~ 10000 मिटर, Marathon ~ म्याराथन | Keep a steady pace. ~ एकनास गतिमा दौड।`,f:`
Which start is used for sprints? ~ छोटो दौडमा कस्तो स्टार्ट हुन्छ? || Crouch start ~ झुकेर गरिने स्टार्ट | Standing on hands ~ हातमा उभिएर | Sitting start ~ बसेर
How long is a marathon? ~ म्याराथन कति लामो हुन्छ? || 42.195 km ~ 42.195 किमी | 10 km ~ 10 किमी | 100 km ~ 100 किमी
How many runners are in a relay team? ~ रिले टोलीमा कति धावक हुन्छन्? || 4 | 2 | 11
What are the starting orders for a sprint? ~ छोटो दौडको सुरुआती आदेश कुन हो? || On your marks, set, go ~ स्थान लेऊ, तयार, जाऊ | Attention, halt ~ सावधान, थम | Left, right ~ बायाँ, दायाँ
Which body part must cross the line first to count? ~ अन्तिम रेखामा कुन अङ्ग पुगेको हेरिन्छ? |chequered-flag| Chest (torso) ~ छाती (धड) | Hand ~ हात | Foot ~ खुट्टा
You drop the baton. Who may pick it up? ~ ब्याटन खस्यो। कसले टिप्ने? || The runner who dropped it ~ खसाल्ने धावकले | A friend outside ~ बाहिरको साथीले | The judge ~ निर्णायकले`}),
wk('Jumps and throws ~ उफ्राइ र फ्याँकाइ','Run up, take off, fly, land. ~ दौड, टेक, उडान, अवतरण।','person-running',{m:[
 ()=>{const v=shuf([R(300,349),R(350,399),R(400,460)]);const h=Math.max(...v);return n([`Three long jumps: ${v.join(' cm, ')} cm. Which one counts?`,`तीन लामो उफ्राइ: ${v.join(', ')} सेमी। कुन गनिन्छ?`],h,[5,10],[['The best of the three counts.','सबैभन्दा राम्रो गनिन्छ।']],null,x=>[`${x} cm`,`${x} सेमी`])}],s:`
Which one is a throwing event? ~ फ्याँक्ने खेल कुन हो? | Shot put ~ गोला फ्याँकाइ, Javelin ~ भाला फ्याँकाइ, Discus ~ चक्का फ्याँकाइ | You throw it for distance. ~ टाढा पुर्‍याउन फ्याँकिन्छ।
Which one is a jumping event? ~ उफ्रने खेल कुन हो? | Long jump ~ लामो उफ्राइ, High jump ~ उच्च उफ्राइ, Triple jump ~ ट्रिपल जम्प, Pole vault ~ पोल भल्ट | You jump for height or length. ~ उचाइ वा लम्बाइका लागि उफ्रिन्छ।`,f:`
What is the order in a triple jump? ~ ट्रिपल जम्पको क्रम कुन हो? || Hop, step, jump ~ हप, स्टेप, जम्प | Jump, sit, run ~ उफ्र, बस, दौड | Step, roll, hop ~ स्टेप, गुल्ट, हप
In long jump, a foul is when you... ~ लामो उफ्राइमा फाउल कहिले हुन्छ? || Step over the board ~ टेकपाटी नाघ्दा | Land on sand ~ बालुवामा ओर्लंदा | Run fast ~ छिटो दौडँदा
Which high jump style goes over backwards? ~ ढाड फर्काई नाघ्ने उच्च उफ्राइको शैली कुन हो? || Fosbury flop ~ फसबरी फ्लप | Scissors ~ कैँची शैली | Hop ~ हप
How do you push a shot? ~ गोला कसरी फ्याँकिन्छ? || From the neck, with one hand ~ घाँटीनजिकबाट, एक हातले | Like a cricket ball ~ क्रिकेट बलजस्तै | With both feet ~ दुवै खुट्टाले
How must a javelin land? ~ भाला कसरी खस्नुपर्छ? || Tip first ~ चुच्चो पहिले | Tail first ~ पुछार पहिले | Flat on water ~ पानीमा
Which angle throws furthest in simple cases? ~ सामान्यतया कति कोणमा फ्याँक्दा टाढा जान्छ? || About 45° ~ करिब 45° | 90° | 5°
How many tries in a row may you miss at one height in high jump? ~ उच्च उफ्राइमा लगातार कति पटक असफल भए बाहिर? || 3 | 10 | 1
Before anyone throws, you check that... ~ फ्याँक्नुअघि के हेर्ने? |warning| The area is empty ~ अगाडि कोही छैन | Music is on ~ सङ्गीत बजेको छ | It is raining ~ पानी परेको छ`}),
wk('Drawing: light, shade and landscape ~ चित्रकला: छायाँ र दृश्य','Decide where the light comes from first. ~ पहिले प्रकाश कताबाट आउँछ, तय गर।','artist-palette',{m:[what([['Hatching','ह्याचिङ',['Shading with close lines','नजिकका रेखाले छायाँ']],['Stippling','स्टिप्लिङ',['Shading with dots','थोप्लाले छायाँ']],['Horizon','क्षितिज',['Line where sky meets land','आकाश र जमिन भेटिने रेखा']],['Still life','स्थिर चित्र',['A picture of things that do not move','नचल्ने वस्तुको चित्र']],['Sketch','स्केच',['A quick first drawing','छिटो सुरुको चित्र']]]),pairs([['Red + yellow','रातो + पहेँलो',['Orange','सुन्तला']],['Blue + yellow','नीलो + पहेँलो',['Green','हरियो']],['Red + blue','रातो + नीलो',['Purple','बैजनी']],['Red + white','रातो + सेतो',['Pink','गुलाबी']]],e=>`${e} makes which colour?`,k=>`${k} मिसाउँदा कुन रङ बन्छ?`,'artist-palette')],f:`
Things far away are drawn... ~ टाढाका वस्तु कसरी बनाइन्छ? |mountain| Smaller and paler ~ साना र फिक्का | Bigger and darker ~ ठुला र गाढा | The same ~ उस्तै
The part of a ball facing the light is the... ~ बलको प्रकाश पर्ने भाग के हो? || Highlight ~ उज्यालो भाग | Shadow ~ छायाँ | Border ~ किनारा
The shadow falls... ~ छायाँ कता पर्छ? || Away from the light ~ प्रकाशको विपरीततिर | Towards the light ~ प्रकाशतिर | Nowhere ~ कतै पर्दैन
Which pencil is the darkest? ~ सबैभन्दा गाढा पेन्सिल कुन हो? |pencil| 6B | HB | 4H
For a wash of thin colour you need... ~ पातलो रङ फिँजाउन के चाहिन्छ? |paintbrush| Water colour and a wet brush ~ पानी रङ र भिजेको ब्रस | Wax ~ मैन | Clay ~ माटो
Opposite colours on the wheel, like red and green, are... ~ रातो र हरियोजस्ता विपरीत रङ के हुन्? || Complementary ~ पूरक रङ | The same ~ उही | Primary ~ प्राथमिक`}),
wk('Nepali art and design ~ नेपाली कला र डिजाइन','Paubha, Thangka, Mithila: art with a story. ~ पौभा, थाङ्का, मिथिला: कथा बोकेको कला।','framed-picture',{m:[pairs([['Mithila art','मिथिला कला',['Janakpur area','जनकपुर क्षेत्र']],['Paubha','पौभा',['Newars of the valley','उपत्यकाका नेवार']],['Thangka','थाङ्का',['Himalayan Buddhists','हिमाली बौद्ध']],['Dhaka weaving','ढाका बुनाइ',['Palpa and Tehrathum','पाल्पा र तेह्रथुम']]],e=>`${e} is best known from...`,k=>`${k} कहाँ वा कसबाट प्रसिद्ध छ?`)],f:`
Mithila pictures are often painted on... ~ मिथिला चित्र परम्परागत रूपमा कहाँ बनाइन्छ? |house| Mud walls ~ माटाका भित्ता | Car doors ~ गाडीका ढोका | Clouds ~ बादल
Lokta paper is made from... ~ लोक्ता कागज केबाट बन्छ? |page-with-curl| Bark of a bush ~ झाडीको बोक्रा | Plastic ~ प्लास्टिक | Wool ~ ऊन
Metal statues in Patan are made by the... ~ पाटनका धातुका मूर्ति कुन विधिले बन्छन्? || Lost-wax method ~ मैन ढलाइ विधि | Paper folding ~ कागज पट्याएर | 3D printing only ~ थ्रीडी प्रिन्ट मात्र
Potters’ Square is in which old town? ~ कुम्हाले टोल (पोटरी स्क्वायर) कुन पुरानो सहरमा छ? |amphora| Bhaktapur ~ भक्तपुर | Ilam ~ इलाम | Nepalgunj ~ नेपालगन्ज
The Peacock Window of Bhaktapur is carved in... ~ भक्तपुरको मयूर झ्याल केमा कुँदिएको छ? |peacock| Wood ~ काठ | Ice ~ बरफ | Glass ~ काँच
A good poster has... ~ राम्रो पोस्टरमा के हुन्छ? || Few words, big and clear ~ थोरै, ठुला र स्पष्ट शब्द | Tiny long text ~ साना लामा अक्षर | No picture or word ~ केही नहुने
A logo should be... ~ लोगो कस्तो हुनुपर्छ? || Simple and easy to remember ~ सरल र सम्झन सजिलो | Full of tiny lines ~ साना रेखाले भरिएको | Different each day ~ दिनैपिच्छे फरक
A pattern that repeats is a... ~ दोहोरिने बुट्टालाई के भनिन्छ? || Motif pattern ~ बुट्टा (प्याटर्न) | Portrait ~ मुखचित्र | Landscape ~ दृश्यचित्र
Making a picture from cut paper and cloth is... ~ काटेका कागज र कपडा टाँसी चित्र बनाउनु के हो? |scissors| Collage ~ कोलाज | Carving ~ कुँदाइ | Casting ~ ढलाइ
Digital drawings are often made in... ~ डिजिटल चित्र केमा बनाइन्छ? |laptop| Layers in an app ~ एपका तहमा | Clay ~ माटोमा | Stone ~ ढुङ्गामा`}),
wk('Sculpture and craft ~ मूर्तिकला र हस्तकला','Carving takes away. Modelling adds. Casting pours. ~ कुँदाइले हटाउँछ, मोडेलिङले थप्छ, ढलाइले खन्याउँछ।','amphora',{s:`
Which one do you make by carving? ~ कुँदेर बनाइने कुन हो? | Wooden window ~ काठको आँखीझ्याल, Stone spout ~ ढुङ्गेधारा, Wooden mask ~ काठको मुकुन्डो | You cut material away. ~ सामग्री काटेर हटाइन्छ।
Which one do you make by weaving? ~ बुनेर बनाइने कुन हो? | Doko ~ डोको, Carpet ~ गलैँचा, Gundri ~ गुन्द्री | Strands go over and under. ~ चोया वा धागो माथि तल जान्छ।
Which one do you make from clay? ~ माटोबाट बनाइने कुन हो? | Paala lamp ~ पाला, Water pot ~ गाग्री, Khuturke bank ~ खुत्रुके | Shape it wet and bake it. ~ भिजेको बेला आकार दिई पोलिन्छ।`,f:`
Why is clay baked in a kiln? ~ माटोका भाँडा भट्टीमा किन पोलिन्छ? |fire| To make it hard ~ कडा बनाउन | To make it wet ~ भिजाउन | To make it fly ~ उडाउन
Why press air bubbles out of clay? ~ माटोबाट हावाका फोका किन निकाल्ने? || So it does not crack in fire ~ पोल्दा नफुटोस् भनी | To make it smell ~ गन्ध आउन | To add colour ~ रङ थप्न
A sculpture you can walk all round is... ~ चारैतिरबाट हेर्न मिल्ने मूर्ति के हो? |moai| In the round ~ पूर्ण मूर्ति | A relief ~ अर्धकुँदे (रिलिफ) | A drawing ~ चित्र
Papier-mâché uses... ~ पेपर म्यासेमा के प्रयोग हुन्छ? |newspaper| Paper and paste ~ कागज र लेई | Iron and fire ~ फलाम र आगो | Ice and salt ~ बरफ र नुन
Which tool do you use to carve wood? ~ काठ कुँद्न के प्रयोग हुन्छ? |hammer| Chisel ~ छिनो | Spoon ~ चम्चा | Ruler ~ फुटरुल
The knife must move... ~ चक्कु कता चलाउने? |warning| Away from your body ~ शरीरबाट टाढातिर | Towards your hand ~ हाततिर | Any way ~ जता पनि
A plaster mould is used to... ~ प्लास्टरको साँचो केका लागि हो? || Make many copies ~ धेरै उस्तै बनाउन | Paint walls ~ भित्ता रङ्ग्याउन | Cook ~ पकाउन
Making new things from waste is... ~ फोहोरबाट नयाँ वस्तु बनाउनु के हो? |recycling-symbol| Upcycling ~ पुनर्सिर्जना (अपसाइक्लिङ) | Littering ~ फोहोर फाल्नु | Casting ~ ढलाइ`}),
wk('Notes, raga and tala ~ स्वर, राग र ताल','Sa Re Ga Ma Pa Dha Ni. Keep the beat with your hand. ~ सा रे ग म प ध नि। हातले ताल देऊ।','musical-notes',{m:[
 pairs([['Keherwa','कहरवा',['8 beats','8 मात्रा']],['Dadra','दादरा',['6 beats','6 मात्रा']],['Teental','तीनताल',['16 beats','16 मात्रा']],['Jhaptal','झपताल',['10 beats','10 मात्रा']],['Rupak','रूपक',['7 beats','7 मात्रा']]],e=>`How many beats has ${e}?`,k=>`${k} तालमा कति मात्रा हुन्छन्?`,'drum'),
 ()=>{const N=[['Sa','सा'],['Re','रे'],['Ga','ग'],['Ma','म'],['Pa','प'],['Dha','ध'],['Ni','नि']],i=R(0,5);return q([`Which note comes after ${N[i][0]}?`,`${N[i][1]} पछि कुन स्वर आउँछ?`],N[i+1],shuf(N.filter((x,j)=>j!==i&&j!==i+1)).slice(0,2),[['Sa Re Ga Ma Pa Dha Ni','सा रे ग म प ध नि']],'musical-notes')},
 ()=>{const [b,k]=[pick([6,7,8,10,16]),R(2,6)];return n([`A tala has ${b} beats. How many beats are ${k} rounds?`,`एउटा तालमा ${b} मात्रा छन्। ${k} आवर्तनमा कति?`],b*k,[b,1],[`${b} × ${k} = ${b*k}`],'drum')}],f:`
Notes going up are called... ~ स्वर माथि चढ्नुलाई के भनिन्छ? |musical-score| Aaroha ~ आरोह | Avaroha ~ अवरोह | Tala ~ ताल
Notes going down are called... ~ स्वर तल झर्नुलाई के भनिन्छ? |musical-score| Avaroha ~ अवरोह | Aaroha ~ आरोह | Laya ~ लय
Which two notes never change (achal)? ~ कहिल्यै नफेरिने (अचल) स्वर कुन हुन्? || Sa and Pa ~ सा र प | Re and Ga ~ रे र ग | Dha and Ni ~ ध र नि
Which raga is sung in the early morning? ~ बिहान सबेरै गाइने राग कुन हो? |sunrise| Bhairav ~ भैरव | Yaman ~ यमन | Malkauns ~ मालकौँस
Which raga is sung in the evening? ~ साँझमा गाइने राग कुन हो? |sunset| Yaman ~ यमन | Bhairav ~ भैरव | Bilawal ~ बिलावल
The first beat of a tala is the... ~ तालको पहिलो मात्रा के हो? |drum| Sam ~ सम | Khali ~ खाली | Raga ~ राग
Fast, middle and slow speed of music is called... ~ सङ्गीतको द्रुत, मध्य र विलम्बित गति के हो? || Laya ~ लय | Shruti ~ श्रुति | Swara ~ स्वर`}),
wk('Songs, instruments and dance ~ गीत, बाजा र नृत्य','Strings, wind, skin, metal: four families. ~ तार, हावा, छाला, धातु: चार परिवार।','drum',{s:`
Which one is a stringed instrument? ~ तार बाजा कुन हो? | Sarangi ~ सारङ्गी, Tungna ~ टुङ्ना, Sitar ~ सितार | The strings shake. ~ तार कम्पन हुन्छ।
Which one is a wind instrument? ~ फुकेर बजाउने बाजा कुन हो? | Bansuri ~ बाँसुरी, Sanai ~ सनाई, Narsingha ~ नरसिङ्गा | You blow air into it. ~ हावा फुकिन्छ।
Which one is a skin drum? ~ छालाको बाजा कुन हो? | Madal ~ मादल, Damaha ~ दमाहा, Dhimay ~ धिमे | You beat the skin. ~ छालामा ठोकिन्छ।
Which one is a metal instrument that you strike? ~ ठोकेर बजाउने धातुको बाजा कुन हो? | Jhyali ~ झ्याली, Jhurma ~ झुर्मा, Bell ~ घण्टी | Metal rings when hit. ~ धातु ठोक्दा बज्छ।`,m:[pairs([['Sorathi','सोरठी',['Gurung and Magar','गुरुङ र मगर']],['Sakela','साकेला',['Rai','राई']],['Lakhe','लाखे',['Newar','नेवार']],['Tamang Selo','तामाङ सेलो',['Tamang','तामाङ']],['Stick dance (Tharu)','लाठी नाच',['Tharu','थारू']],['Deuda','देउडा',['Far west','सुदूरपश्चिम']]],e=>`${e.replace(' (Tharu)','')}: whose tradition is it?`,k=>`${k} कसको परम्परा हो?`)],f:`
How many instruments are in panche baja by name? ~ पञ्चेबाजामा नामअनुसार कति बाजा हुन्छन्? || 5 | 9 | 2
In a dohori song, two sides... ~ दोहोरी गीतमा दुई पक्षले के गर्छन्? || Answer each other in verse ~ गीतमै सवालजवाफ | Fight ~ झगडा | Stay silent ~ चुप बस्छन्
Who wrote the words of Nepal’s national anthem? ~ नेपालको राष्ट्रिय गानका रचनाकार को हुन्? || Byakul Maila ~ ब्याकुल माइला | Araniko ~ अरनिको | Bhupi Sherchan ~ भूपि शेरचन
Who set the national anthem to music? ~ राष्ट्रिय गानको सङ्गीत कसले भरे? || Amber Gurung ~ अम्बर गुरुङ | Narayan Gopal ~ नारायणगोपाल | Aruna Lama ~ अरुणा लामा
Hand shapes in dance that tell a story are... ~ नृत्यमा कथा भन्ने हातको इसारा के हो? || Mudra ~ मुद्रा | Tala ~ ताल | Sur ~ सुर`}),
wk('Theatre, film and the year in review ~ नाटक, चलचित्र र वर्षको दोहोर्‍याइ','Script, rehearse, perform, review. ~ लेख, अभ्यास गर, देखाऊ, समीक्षा गर।','performing-arts',{m:[pairs([['Director','निर्देशक',['Guides the actors','कलाकारलाई निर्देशन']],['Playwright','नाटककार',['Writes the play','नाटक लेख्ने']],['Camera operator','छायाङ्कनकार',['Films the scenes','दृश्य खिच्ने']],['Editor','सम्पादक',['Joins the shots','दृश्य जोड्ने']],['Costume designer','पहिरन डिजाइनर',['Plans the clothes','पहिरन तयार पार्ने']]],e=>`What does the ${e.toLowerCase()} do?`,k=>`${k}को काम के हो?`,'clapper-board')],f:`
A play done in the street with people round it is... ~ सडकमा मान्छे घेरिएर हेर्ने नाटक के हो? |performing-arts| Street theatre ~ सडक नाटक | Opera ~ ओपेरा | Puppet film ~ पुतली चलचित्र
Acting with no words is... ~ नबोली गरिने अभिनय के हो? || Mime ~ मूकाभिनय | Dialogue ~ संवाद | Song ~ गीत
Which great poet wrote the play-poem Muna Madan? ~ मुनामदनका रचनाकार को हुन्? |open-book| Laxmi Prasad Devkota ~ लक्ष्मीप्रसाद देवकोटा | Balkrishna Sama ~ बालकृष्ण सम | Araniko ~ अरनिको
Who is honoured as the great dramatist of Nepal? ~ नेपालका नाट्यसम्राट् को हुन्? |performing-arts| Balkrishna Sama ~ बालकृष्ण सम | Bhupi Sherchan ~ भूपि शेरचन | Amber Gurung ~ अम्बर गुरुङ
To be heard at the back of a hall, an actor must... ~ हलको पछाडिसम्म सुनाउन कलाकारले के गर्ने? |speaking-head| Speak from the belly, clearly ~ पेटदेखि स्पष्ट बोल्ने | Whisper ~ खुसुक्क बोल्ने | Turn away ~ पछाडि फर्कने
A close-up shot shows... ~ क्लोजअप दृश्यमा के देखिन्छ? |movie-camera| A face or small detail ~ अनुहार वा सानो विवरण | A whole city ~ पूरा सहर | Nothing ~ केही होइन
Year review: which joint is in the shoulder? ~ वर्षको दोहोर्‍याइ: काँधमा कुन जोर्नी हुन्छ? || Ball and socket ~ गोली र खोपिल्टो | Hinge ~ कब्जा | Fixed ~ अचल
Year review: a volleyball set is won at... ~ वर्षको दोहोर्‍याइ: भलिबलको सेट कति अङ्कमा सकिन्छ? |volleyball| 25 | 11 | 40
Year review: CPR is 30 pushes and... ~ वर्षको दोहोर्‍याइ: सीपीआरमा 30 थिचाइ र कति सास? |red-heart| 2 breaths ~ 2 सास | 10 breaths ~ 10 सास | 0 breaths ~ 0 सास`})
];
}
